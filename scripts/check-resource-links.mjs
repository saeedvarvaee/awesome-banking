import { readFile, readdir, mkdir, writeFile, appendFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = await readFile(path.join(root, 'src/data/knowledge.ts'), 'utf8');
// Read the TypeScript literal registry without importing TypeScript. This
// workflow runs before dependency installation, so the parser stays Node-only.
const resourcesMarker = source.indexOf('export const resources');
const arrayOpen = source.indexOf('[', source.indexOf('=', resourcesMarker));
if (resourcesMarker < 0 || arrayOpen < 0) {
  throw new Error('Could not locate the canonical resources array in knowledge.ts.');
}

const resourceObjects = [];
let objectDepth = 0;
let nestedArrayDepth = 0;
let quote = null;
let escaped = false;
let lineComment = false;
let blockComment = false;
let objectStart = -1;

for (let index = arrayOpen + 1; index < source.length; index += 1) {
  const character = source[index];
  const next = source[index + 1];

  if (lineComment) {
    if (character.charCodeAt(0) === 10) lineComment = false;
    continue;
  }
  if (blockComment) {
    if (character === '*' && next === '/') {
      blockComment = false;
      index += 1;
    }
    continue;
  }
  if (quote) {
    if (escaped) {
      escaped = false;
      continue;
    }
    if (character === '\\') {
      escaped = true;
      continue;
    }
    if (character === quote) quote = null;
    continue;
  }
  if (character === '/' && next === '/') {
    lineComment = true;
    index += 1;
    continue;
  }
  if (character === '/' && next === '*') {
    blockComment = true;
    index += 1;
    continue;
  }
  if (character === "'" || character === '"' || character.charCodeAt(0) === 96) {
    quote = character;
    continue;
  }
  if (character === '[') {
    nestedArrayDepth += 1;
    continue;
  }
  if (character === ']') {
    if (nestedArrayDepth === 0 && objectDepth === 0) break;
    nestedArrayDepth -= 1;
    continue;
  }
  if (character === '{') {
    if (objectDepth === 0) objectStart = index;
    objectDepth += 1;
    continue;
  }
  if (character === '}') {
    objectDepth -= 1;
    if (objectDepth === 0 && objectStart >= 0) {
      resourceObjects.push(source.slice(objectStart, index + 1));
      objectStart = -1;
    }
  }
}

function readField(objectSource, name) {
  const pattern = new RegExp('(?:\\b' + name + '\\b|"' + name + '")\\s*:\\s*(?:\\x27((?:\\\\.|[^\\x27\\\\])*)\\x27|"((?:\\\\.|[^"\\\\])*)")');
  const match = objectSource.match(pattern);
  return match?.[1] ?? match?.[2];
}

const entries = resourceObjects.map((objectSource) => {
  const id = readField(objectSource, 'id');
  const title = readField(objectSource, 'title');
  const publisher = readField(objectSource, 'publisher');
  const url = readField(objectSource, 'url');
  if (!id || !title || !publisher || !url) {
    throw new Error('A resource registry record is missing id, title, publisher or URL.');
  }

  const evidenceUrl = readField(objectSource, 'evidenceUrl');
  if (evidenceUrl && (!readField(objectSource, 'sourceKind') || !readField(objectSource, 'basis'))) {
    throw new Error('A provenance evidence URL is missing sourceKind or basis for ' + id);
  }

  const resource = { id, title, publisher, url, linkType: 'resource' };
  return evidenceUrl
    ? [resource, { id: id + '::provenance-evidence', title: title + ' — first-party evidence', publisher, url: evidenceUrl, linkType: 'provenance-evidence' }]
    : [resource];
}).flat();

const domainMarkdownNames = await readdir(path.join(root, 'docs/domains'));
const editorialMarkdownPaths = [
  'docs/OPEN_BANKING_OPEN_FINANCE.md',
  ...domainMarkdownNames.filter((name) => name.endsWith('.md')).map((name) => 'docs/domains/' + name),
];
const knownResourceUrls = new Set(entries.map((entry) => entry.url));
const seenEditorialUrls = new Set();
for (const relativePath of editorialMarkdownPaths) {
  let markdown;
  try {
    markdown = await readFile(path.join(root, relativePath), 'utf8');
  } catch (error) {
    if (error?.code === 'ENOENT') continue;
    throw error;
  }
  const prose = markdown.replace(/\x60\x60\x60[\s\S]*?\x60\x60\x60/g, '');
  const urls = [...new Set(prose.match(/https?:\/\/[^\s)>\]]+/g) ?? [])]
    .map((url) => url.replace(/[.,;:]+$/, '').split('#')[0])
    .filter((url) => !url.includes('translate.google.com'));
  urls.forEach((url, index) => {
    if (knownResourceUrls.has(url) || seenEditorialUrls.has(url)) return;
    seenEditorialUrls.add(url);
    entries.push({
      id: 'editorial:' + relativePath + ':' + (index + 1),
      title: relativePath + ' external reference ' + (index + 1),
      publisher: 'Editorial reference',
      url,
      linkType: 'editorial-reference',
    });
  });
}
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
    '## Curated resource, editorial-reference and provenance-evidence link health',
    '',
    '- Checked at: ' + report.checkedAt,
    '- Total URLs: ' + report.total,
    '- Reachable: ' + report.summary.ok,
    '- Confirmed broken (404/410): ' + report.summary.broken,
    '- Transient server failures: ' + report.summary.transient,
    '- Inconclusive: ' + report.summary.inconclusive,
    '- Other responses requiring review: ' + report.summary.review,
    '',
    'The audit includes external references in the Open Banking field guide and the Banking Careers guide. HTTP reachability is not an editorial review of source authority, content or freshness. Provenance evidence links are checked for reachability separately from the resource destination.',
  ];
  await appendFile(process.env.GITHUB_STEP_SUMMARY, lines.join('\n') + '\n');
}
if (report.summary.broken > 0) process.exitCode = 1;
