import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const manifestPath = 'docs/EXTERNAL_LINK_REMEDIATION.json';
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
const staleUrls = Object.keys(manifest.replacements ?? {});
if (manifest.confirmedBrokenUrlCount !== 113 || staleUrls.length !== 113) {
  throw new Error('Expected exactly 113 audited URL remediations; found ' + staleUrls.length);
}
const roots = ['.'];
const files = [];
async function walk(target) {
  const entries = await readdir(target, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(target, entry.name);
    if (entry.isDirectory()) { if (!['.git', 'node_modules', 'dist', 'reports'].includes(entry.name)) await walk(full); }
    else if (entry.isFile() && /\.md$/i.test(entry.name) && full !== manifestPath) files.push(full);
  }
}
for (const root of roots) {
  try { if (root.endsWith('.md')) files.push(root); else await walk(root); }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
}
const stale = [];
const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\const stale = [];
for (const file of [...new Set(files)]) {
  const content = await readFile(file, 'utf8');
  for (const url of staleUrls) if (content.includes(url)) stale.push({ file, url });
}');
const exactUrlBoundary = '(?=$|[\\\\s)>\\\\]}\\\\x22\\\\x27\\\\x60.,;])';
for (const file of [...new Set(files)]) {
  const content = await readFile(file, 'utf8');
  for (const url of staleUrls) {
    if (new RegExp(escapeRegExp(url) + exactUrlBoundary).test(content)) stale.push({ file, url });
  }
}
if (stale.length) {
  console.error('Legacy broken URLs remain in resource documentation:');
  for (const item of stale.slice(0, 100)) console.error(item.file + ': ' + item.url);
  process.exit(1);
}
console.log('Resource remediation check passed: all 113 audited legacy URLs are absent from ' + new Set(files).size + ' Markdown files.');
