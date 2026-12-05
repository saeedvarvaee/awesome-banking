import { readFile, mkdir, writeFile, appendFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = await readFile(path.join(root, 'src/data/knowledge.ts'), 'utf8');
const entries = [...source.matchAll(/\{ id: '([^']+)', title: '([^']+)', publisher: '([^']+)', url: '([^']+)'([\s\S]*?)\}/g)]
  .flatMap((match) => {
    const resource = { id: match[1], title: match[2], publisher: match[3], url: match[4], linkType: 'resource' };
    const evidenceUrl = match[5].match(/evidenceUrl:\s*'([^']+)'/)?.[1];
    return evidenceUrl
      ? [resource, { id: match[1] + '::provenance-evidence', title: match[2] + ' — first-party evidence', publisher: match[3], url: evidenceUrl, linkType: 'provenance-evidence' }]
      : [resource];
  });
const unique = [...new Map(entries.map((entry) => [entry.id, entry])).values()];
const queue = [...unique];
const results = [];
const concurrency = 6;

async function check(entry) {
  const started = Date.now();
  try {
    let response = await fetch(entry.url, {
      method: 'HEAD',
      redirect: 'follow',
      signal: AbortSignal.timeout(18000),
      headers: { 'User-Agent': 'Awesome-Banking-Link-Monitor/1.0 (+https://github.com/saeedvarvaee/awesome-banking)', Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8' },
    });
    if ([400, 403, 404, 405, 410, 429].includes(response.status)) {
      response = await fetch(entry.url, {
        method: 'GET',
        redirect: 'follow',
        signal: AbortSignal.timeout(18000),
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; Awesome-Banking-Link-Monitor/1.0)',
          Range: 'bytes=0-0',
        },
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
results.sort((a,b) => a.id.localeCompare(b.id));
const checkedAt = new Date().toISOString();
const report = {
  checkedAt,
  total: results.length,
  summary: Object.fromEntries(['ok','broken','transient','inconclusive','review'].map((key) => [key, results.filter((item) => item.outcome === key).length])),
  results: results.map((item) => ({ ...item, checkedAt })),
};
const outDir = path.join(root, 'reports');
await mkdir(outDir, { recursive: true });
await writeFile(path.join(outDir, 'resource-link-health.json'), JSON.stringify(report, null, 2) + '\n');
const summary = { checkedAt: report.checkedAt, total: report.total, summary: report.summary };
console.log(JSON.stringify(summary, null, 2));
if (process.env.GITHUB_STEP_SUMMARY) {
  const lines = [
    '## Curated resource and provenance-evidence link health',
    '',
    '- Checked at: ' + report.checkedAt,
    '- Total URLs: ' + report.total,
    '- Reachable: ' + report.summary.ok,
    '- Confirmed broken (404/410): ' + report.summary.broken,
    '- Transient server failures: ' + report.summary.transient,
    '- Inconclusive: ' + report.summary.inconclusive,
    '- Other responses requiring review: ' + report.summary.review,
    '',
    'HTTP reachability is not an editorial review of source authority, content or freshness. Provenance evidence links are checked for reachability separately from the resource destination.',
  ];
  await appendFile(process.env.GITHUB_STEP_SUMMARY, lines.join('\n') + '\n');
}
if (report.summary.broken > 0) process.exitCode = 1;
