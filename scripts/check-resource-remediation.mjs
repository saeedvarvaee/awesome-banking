import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const manifestPath = 'docs/EXTERNAL_LINK_REMEDIATION.json';
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
const primaryStaleUrls = Object.keys(manifest.replacements ?? {});
const secondaryStaleUrls = Object.keys(manifest.secondaryCorrections ?? {});
const staleUrls = [...primaryStaleUrls, ...secondaryStaleUrls];
if (manifest.confirmedBrokenUrlCount !== 113 || primaryStaleUrls.length !== 113 || manifest.secondaryBrokenUrlCount !== 20 || secondaryStaleUrls.length !== 20) {
  throw new Error('Expected 113 primary remediations and 20 secondary malformed-link corrections; found ' + primaryStaleUrls.length + ' and ' + secondaryStaleUrls.length);
}

const files = [];
const ignoredDirectories = new Set(['.git', 'node_modules', 'dist', 'reports', '.astro']);
async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (!ignoredDirectories.has(entry.name)) await walk(full);
    } else if (entry.isFile() && /\.md$/i.test(entry.name)) {
      files.push(full);
    }
  }
}
await walk('.');

const boundaries = new Set([' ', '\n', '\r', '\t', ')', ']', '}', '>', '"', "'", '.', ',', ';']);
function containsExactUrl(content, url) {
  let index = content.indexOf(url);
  while (index !== -1) {
    const next = content[index + url.length];
    if (next === undefined || boundaries.has(next)) return true;
    index = content.indexOf(url, index + 1);
  }
  return false;
}

const stale = [];
for (const file of files) {
  const content = await readFile(file, 'utf8');
  for (const url of staleUrls) if (containsExactUrl(content, url)) stale.push({ file, url });
}
if (stale.length) {
  console.error('Legacy broken URLs remain in resource documentation:');
  for (const item of stale.slice(0, 100)) console.error(path.relative('.', item.file) + ': ' + item.url);
  process.exit(1);
}
console.log('Resource remediation check passed: all 113 audited legacy URLs and 20 secondary malformed URLs are absent from ' + files.length + ' Markdown files.');
