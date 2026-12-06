import { readFile, readdir, mkdir, writeFile, appendFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const markdownFiles = [];
async function walk(directory) {
  let children = [];
  try { children = await readdir(directory, { withFileTypes: true }); } catch { return; }
  for (const child of children) {
    const fullPath = path.join(directory, child.name);
    if (child.isDirectory()) {
      if (!['node_modules', '.git', 'dist', 'reports'].includes(child.name)) await walk(fullPath);
    } else if (child.isFile() && child.name.toLowerCase().endsWith('.md')) {
      markdownFiles.push(fullPath);
    }
  }
}
for (const directory of ['docs', 'src/content']) await walk(path.join(root, directory));
for (const name of ['README.md', 'README.fa.md', 'README.ar.md', 'README.zh-CN.md', 'README.es.md', 'README.hi.md', 'README.fr.md', 'CHANGELOG.md', 'CONTRIBUTING.md']) {
  const fullPath = path.join(root, name);
  try { await readFile(fullPath, 'utf8'); markdownFiles.push(fullPath); } catch {}
}

const urls = new Map();
for (const file of [...new Set(markdownFiles)].sort()) {
  const source = await readFile(file, 'utf8');
  const withoutFences = source.replace(/^\s*```[\s\S]*?^\s*```\s*$/gm, '').replace(/`[^`\n]*`/g, '');
  const candidates = [];
  const markdownLink = /\]\(\s*(https?:\/\/[^\s)]+)/g;
  const angleLink = /<((?:https?:\/\/)[^>]+)>/g;
  for (const match of withoutFences.matchAll(markdownLink)) candidates.push({ url: match[1], index: match.index });
  for (const match of withoutFences.matchAll(angleLink)) candidates.push({ url: match[1], index: match.index });
  for (const candidate of candidates) {
    const raw = candidate.url.replaceAll('&amp;', '&').replace(/[.,;!?]+$/g, '');
    let parsed;
    try { parsed = new URL(raw); } catch { continue; }
    if (!['http:', 'https:'].includes(parsed.protocol)) continue;
    if (parsed.hostname === 'translate.google.com') continue;
    parsed.hash = '';
    const normalized = parsed.toString();
    const line = withoutFences.slice(0, candidate.index).split('\n').length;
    const relativePath = path.relative(root, file).split(path.sep).join('/');
    const sourceRef = relativePath + ':' + line;
    if (!urls.has(normalized)) urls.set(normalized, { id: 'markdown:' + urls.size, title: raw, publisher: parsed.hostname, url: normalized, linkType: 'markdown-reference', sourceRefs: [sourceRef] });
    else {
      const entry = urls.get(normalized);
      if (!entry.sourceRefs.includes(sourceRef)) entry.sourceRefs.push(sourceRef);
    }
  }
}

const queue = [...urls.values()];
const results = [];
const concurrency = 6;
async function check(entry) {
  const started = Date.now();
  try {
    let response = await fetch(entry.url, {
      method: 'HEAD',
      redirect: 'follow',
      signal: AbortSignal.timeout(18000),
      headers: { 'User-Agent': 'Awesome-Banking-Markdown-Link-Audit/1.0 (+https://github.com/saeedvarvaee/awesome-banking)', Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8' },
    });
    if ([400, 403, 404, 405, 410, 429].includes(response.status)) {
      response = await fetch(entry.url, {
        method: 'GET',
        redirect: 'follow',
        signal: AbortSignal.timeout(18000),
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; Awesome-Banking-Markdown-Link-Audit/1.0)', Range: 'bytes=0-0' },
      });
    }
    const status = response.status;
    const outcome = status >= 200 && status < 400 ? 'ok'
      : [404, 410].includes(status) ? 'broken'
      : status >= 500 ? 'transient'
      : [401, 403, 405, 408, 429].includes(status) ? 'inconclusive'
      : 'review';
    return { ...entry, status, outcome, finalUrl: response.url, elapsedMs: Date.now() - started };
  } catch (error) {
    return { ...entry, status: null, outcome: 'inconclusive', error: String(error?.message ?? error), elapsedMs: Date.now() - started };
  }
}
async function worker() {
  while (queue.length) {
    const entry = queue.shift();
    results.push(await check(entry));
  }
}
await Promise.all(Array.from({ length: Math.min(concurrency, queue.length) }, worker));
results.sort((a, b) => a.url.localeCompare(b.url));
const checkedAt = new Date().toISOString();
const report = {
  checkedAt,
  filesScanned: [...new Set(markdownFiles)].length,
  total: results.length,
  summary: Object.fromEntries(['ok', 'broken', 'transient', 'inconclusive', 'review'].map(key => [key, results.filter(item => item.outcome === key).length])),
  results: results.map(item => ({ ...item, checkedAt })),
};
const outDir = path.join(root, 'reports');
await mkdir(outDir, { recursive: true });
await writeFile(path.join(outDir, 'markdown-link-health.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ checkedAt, filesScanned: report.filesScanned, total: report.total, summary: report.summary }, null, 2));
if (process.env.GITHUB_STEP_SUMMARY) {
  const lines = [
    '## Markdown, README, books and data-source link audit', '',
    '- Checked at: ' + checkedAt,
    '- Markdown files scanned: ' + report.filesScanned,
    '- Unique external URLs checked: ' + report.total,
    '- Reachable: ' + report.summary.ok,
    '- Confirmed broken (404/410): ' + report.summary.broken,
    '- Transient server failures: ' + report.summary.transient,
    '- Inconclusive: ' + report.summary.inconclusive,
    '- Other responses requiring review: ' + report.summary.review,
    '',
    'The audit checks HTTP reachability, not source authority, factual accuracy, content freshness or legal validity. Google Translate convenience links are excluded. Each result retains the Markdown file and line references where the URL appears.',
  ];
  await appendFile(process.env.GITHUB_STEP_SUMMARY, lines.join('\n') + '\n');
}
if (report.summary.broken > 0) process.exitCode = 1;
