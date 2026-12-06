import { access, readFile, readdir } from 'node:fs/promises';
import { constants } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distRoot = path.join(root, 'dist');
const failures = [];
let checkedFragments = 0;
let checkedPages = 0;

async function exists(target) {
  try {
    await access(target, constants.F_OK);
    return true;
  } catch (error) {
    if (error?.code === 'ENOENT') return false;
    throw error;
  }
}

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(absolute)));
    else if (entry.isFile() && entry.name.endsWith('.html')) files.push(absolute);
  }
  return files;
}

function hasNamedAnchor(html, fragment) {
  return html.includes('id="' + fragment + '"') ||
    html.includes("id='" + fragment + "'") ||
    html.includes('name="' + fragment + '"') ||
    html.includes("name='" + fragment + "'");
}

function decodeFragment(raw, sourceFile) {
  try {
    return decodeURIComponent(raw);
  } catch {
    failures.push('Invalid percent-encoding in same-page fragment "' + raw + '" in ' + sourceFile);
    return null;
  }
}

// Guard the validator itself against false positives and false negatives.
if (!hasNamedAnchor('<main id="main-content"></main>', 'main-content') ||
    !hasNamedAnchor('<a name="legacy-anchor"></a>', 'legacy-anchor') ||
    hasNamedAnchor('<main id="different-target"></main>', 'main-content')) {
  throw new Error('Same-page fragment validator self-test failed.');
}

if (!(await exists(distRoot))) {
  console.error('dist/ does not exist. Run npm run build first.');
  process.exit(1);
}

const htmlFiles = await walk(distRoot);
for (const filePath of htmlFiles) {
  const html = await readFile(filePath, 'utf8');
  const relative = path.relative(distRoot, filePath);
  checkedPages += 1;
  for (const match of html.matchAll(/\bhref=(["'])(.*?)\1/gi)) {
    const href = match[2].trim();
    if (!href.startsWith('#') || href.length === 1) continue;
    const fragment = decodeFragment(href.slice(1), relative);
    if (fragment === null) continue;
    checkedFragments += 1;
    if (!hasNamedAnchor(html, fragment)) {
      failures.push('Broken same-page fragment "' + href + '" in ' + relative);
    }
  }
}

if (failures.length) {
  console.error('Same-page fragment validation failed with ' + failures.length + ' issue(s):');
  for (const failure of failures) console.error('- ' + failure);
  process.exit(1);
}

console.log('Same-page fragment validation passed: ' + checkedFragments + ' fragment links across ' + checkedPages + ' generated HTML pages checked.');
