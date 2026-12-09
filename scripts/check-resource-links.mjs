import { readFile, mkdir, writeFile, appendFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFile(path.join(root, file), 'utf8');
const knowledge = await read('src/data/knowledge.ts');
const additionalCourses = await read('src/data/additional-courses.ts');
const publications = JSON.parse(await read('src/data/research-publications.json'));
const software = JSON.parse(await read('src/data/software-comparison.json'));
const openSourceProjects = JSON.parse(await read('src/data/open-source-projects.json'));
const datasetsPage = await read('src/pages/[locale]/datasets/index.astro');
const bookshelf = await read('src/content/bookshelf.md');
const institutionDirectories = await read('src/data/institution-directories.ts');
const monetaryInstitutions = await read('src/data/monetary-institutions.ts');

function extractObjects(source, marker) {
  const markerIndex = source.indexOf(marker);
  const open = source.indexOf('[', source.indexOf('=', markerIndex));
  if (markerIndex < 0 || open < 0) throw new Error('Cannot locate registry: ' + marker);
  const result = []; let depth = 0; let nested = 0; let quote = null; let escaped = false; let line = false; let block = false; let start = -1;
  for (let i = open + 1; i < source.length; i++) {
    const c = source[i], n = source[i + 1];
    if (line) { if (c === '\n') line = false; continue; }
    if (block) { if (c === '*' && n === '/') { block = false; i++; } continue; }
    if (quote) { if (escaped) { escaped = false; continue; } if (c === '\\') { escaped = true; continue; } if (c === quote) quote = null; continue; }
    if (c === '/' && n === '/') { line = true; i++; continue; }
    if (c === '/' && n === '*') { block = true; i++; continue; }
    if (c === "'" || c === '"' || c === '`') { quote = c; continue; }
    if (c === '[') { nested++; continue; }
    if (c === ']') { if (nested === 0 && depth === 0) break; nested--; continue; }
    if (c === '{') { if (!depth) start = i; depth++; continue; }
    if (c === '}') { depth--; if (!depth && start >= 0) { result.push(source.slice(start, i + 1)); start = -1; } }
  }
  return result;
}
function field(object, name) {
  const m = object.match(new RegExp('(?:\\b' + name + '\\b)\\s*:\\s*(?:\\x27((?:\\\\.|[^\\x27\\\\])*)\\x27|"((?:\\\\.|[^"\\\\])*)")'));
  return m?.[1] ?? m?.[2] ?? null;
}
const entries = [];
const fallbackArtwork = (resourceUrl) => 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(new URL(resourceUrl).hostname) + '&sz=256';
let knowledgeIndex = 0;
for (const match of knowledge.matchAll(/\burl:\s*(['"])(https?:\/\/[^'"]+)\1/g)) {
  entries.push({ id: 'knowledge-resource-' + (++knowledgeIndex), title: 'Knowledge resource ' + knowledgeIndex, url: match[2], catalogue: 'knowledge-resources', linkType: 'resource' });
}
const knowledgeResourceSection = knowledge.match(/export const resources[\\s\\S]*?(?=\\n\\];)/)?.[0] ?? '';
for (const record of knowledgeResourceSection.split(/\\n\\s*\\{/).slice(1)) {
  if (!/\\btype:\\s*'learning'/.test(record) || !/\\bcategories:\\s*\\[[^\\]]*'courses'/.test(record) || /\\bcategories:\\s*\\[[^\\]]*'books'/.test(record)) continue;
  const id = record.match(/\\bid:\\s*'([^']+)'/)?.[1] ?? 'knowledge-learning-' + (++knowledgeIndex);
  const title = record.match(/\\btitle:\\s*'([^']+)'/)?.[1] ?? id;
  const url = record.match(/\\burl:\\s*'([^']+)'/)?.[1];
  if (!url || !/^https:\\/\\//.test(url)) continue;
  const image = record.match(/\\bimageUrl:\\s*'([^']+)'/);
  entries.push({ id: id + '::artwork', title: title + ' — provider artwork', url: image?.[1] ?? fallbackArtwork(url), catalogue: 'knowledge-learning-artwork', linkType: 'image' });
}
for (const match of additionalCourses.matchAll(/\{\s*id:\s*'([^']+)'[\s\S]*?title:\s*'([^']+)'[\s\S]*?url:\s*'([^']+)'[\s\S]*?\}/g)) {
  const [, id, title, url] = match;
  entries.push({ id, title, url, catalogue: 'additional-learning-resources', linkType: 'resource' });
  const image = match[0].match(/\bimageUrl:\s*'([^']+)'/);
  entries.push({ id: id + '::image', title: title + ' — artwork', url: image?.[1] ?? fallbackArtwork(url), catalogue: 'additional-learning-artwork', linkType: 'image' });
}
let evidenceIndex = 0;
for (const match of knowledge.matchAll(/\bevidenceUrl:\s*(['"])(https?:\/\/[^'"]+)\1/g)) {
  entries.push({ id: 'provenance-evidence-' + (++evidenceIndex), title: 'Provenance evidence ' + evidenceIndex, url: match[2], catalogue: 'knowledge-resources', linkType: 'provenance-evidence' });
}
for (const item of publications) {
  entries.push({ id: item.id + '::publisher', title: item.title, url: item.url, catalogue: 'research-publications', linkType: 'publication' });
  entries.push({ id: item.id + '::metadata', title: item.title + ' — metadata', url: item.metadataUrl, catalogue: 'research-publications', linkType: 'metadata' });
}
for (const item of software) {
  entries.push({ id: item.id + '::repository', title: item.name, url: item.url, catalogue: 'software-comparison', linkType: 'repository' });
  if (item.releaseUrl) entries.push({ id: item.id + '::release', title: item.name + ' — release', url: item.releaseUrl, catalogue: 'software-comparison', linkType: 'release' });
}
for (const item of openSourceProjects) {
  if (item.url) entries.push({ id: item.id, title: item.name, url: item.url, catalogue: 'open-source-projects', linkType: 'repository' });
}
let datasetIndex = 0;
for (const match of datasetsPage.matchAll(/\b(?:apiUrl|sourceUrl|methodUrl):\s*'([^']+)'/g)) {
  if (match[1].startsWith('https://')) entries.push({ id: 'dataset-source-' + (++datasetIndex), title: 'Dataset source ' + datasetIndex, url: match[1], catalogue: 'financial-datasets', linkType: 'dataset-source' });
}
let registerIndex = 0;
for (const match of institutionDirectories.matchAll(/\b(?:url|apiUrl):\s*(['"])(https?:\/\/[^'"]+)\1/g)) {
  entries.push({ id: 'institution-register-' + (++registerIndex), title: 'Institution register or API ' + registerIndex, url: match[2], catalogue: 'institution-registers', linkType: 'official-register' });
}
let monetaryIndex = 0;
for (const match of monetaryInstitutions.matchAll(/\burl:\s*(['"])(https?:\/\/[^'"]+)\1/g)) {
  entries.push({ id: 'monetary-institution-' + (++monetaryIndex), title: 'Monetary institution ' + monetaryIndex, url: match[2], catalogue: 'monetary-institutions', linkType: 'official-institution' });
}
for (const line of bookshelf.split('\n')) {
  if (!line.startsWith('| <img src=')) continue;
  const image = line.match(/<img\s+src="([^"]+)"/i);
  const title = line.match(/\*\*\[([^\]]+)\]\(([^)]+)\)\*\*/);
  if (image && title) entries.push({ id: 'book-cover-' + title[1].toLowerCase().replace(/[^a-z0-9]+/g, '-'), title: title[1] + ' — cover', url: image[1], catalogue: 'bookshelf-covers', linkType: 'image' });
}
const unique = [...new Map(entries.map((item) => [item.catalogue + '|' + item.url, item])).values()];
const queue = [...unique], results = []; const concurrency = 8;
async function check(entry) {
  const started = Date.now();
  try {
    let response = await fetch(entry.url, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(18000), headers: { 'User-Agent': 'Awesome-Banking-Link-Monitor/2.0 (+https://github.com/saeedvarvaee/awesome-banking)' } });
    if ([400,403,404,405,410,429].includes(response.status) || (entry.linkType === 'image' && !response.headers.get('content-type')?.startsWith('image/'))) {
      response = await fetch(entry.url, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(18000), headers: { 'User-Agent': 'Mozilla/5.0 (compatible; Awesome-Banking-Link-Monitor/2.0)', Range: 'bytes=0-1023' } });
    }
    const status = response.status, contentType = response.headers.get('content-type') ?? '';
    const outcome = status >= 200 && status < 400 && (entry.linkType !== 'image' || !contentType || contentType.startsWith('image/')) ? 'ok'
      : [404,410].includes(status) ? 'broken' : status >= 500 ? 'transient'
      : [401,403,405,408,429].includes(status) ? 'inconclusive' : 'review';
    return { ...entry, status, outcome, finalUrl: response.url, contentType, elapsedMs: Date.now() - started };
  } catch (error) { return { ...entry, status: null, outcome: 'inconclusive', error: String(error?.message ?? error), elapsedMs: Date.now() - started }; }
}
async function worker() { while (queue.length) results.push(await check(queue.shift())); }
await Promise.all(Array.from({ length: Math.min(concurrency, queue.length) }, worker));
results.sort((a,b) => (a.catalogue + a.id).localeCompare(b.catalogue + b.id));
const checkedAt = new Date().toISOString();
const catalogues = [...new Set(results.map((item) => item.catalogue))].sort();
const summary = Object.fromEntries(['ok','broken','transient','inconclusive','review'].map((key) => [key, results.filter((item) => item.outcome === key).length]));
const report = { schemaVersion: 2, checkedAt, total: results.length, catalogueCoverage: Object.fromEntries(catalogues.map((name) => [name, results.filter((item) => item.catalogue === name).length])), summary, results: results.map((item) => ({ ...item, checkedAt })) };
await mkdir(path.join(root, 'reports'), { recursive: true });
await writeFile(path.join(root, 'reports/resource-link-health.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ checkedAt, total: report.total, catalogueCoverage: report.catalogueCoverage, summary }, null, 2));
if (process.env.GITHUB_STEP_SUMMARY) {
  const lines = ['## Complete catalogue link and image health', '', '- Checked at: ' + checkedAt, '- Unique catalogue URLs: ' + report.total, ...catalogues.map((name) => '- ' + name + ': ' + report.catalogueCoverage[name]), '', ...Object.entries(summary).map(([key,value]) => '- ' + key + ': ' + value), '', 'HTTP reachability is not proof of source authority, bibliographic accuracy, image-to-edition matching, licence or legal access. 403/429 and network failures are inconclusive, not broken.'];
  await appendFile(process.env.GITHUB_STEP_SUMMARY, lines.join('\n') + '\n');
}
if (summary.broken > 0) process.exitCode = 1;
