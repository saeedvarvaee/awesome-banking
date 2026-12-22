import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { loadLocaleRegistry } from './lib/locale-registry.mjs';

const dist = path.resolve('dist');
const locales = await loadLocaleRegistry();
const byCode = new Map(locales.map((locale) => [locale.code, locale]));
const failures = [];
const totals = { htmlDocuments: 0, localizedDocuments: 0, rtlDocuments: 0, ltrDocuments: 0, hreflangSets: 0, skipLinks: 0, mainLandmarks: 0 };

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(target));
    else if (entry.isFile() && entry.name.endsWith('.html')) files.push(target);
  }
  return files;
}

function attr(tag, name) {
  const matches = [...tag.matchAll(/([^\s=/>]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)];
  const found = matches.find((match) => match[1].toLowerCase() === name.toLowerCase());
  return found?.[2] ?? found?.[3] ?? '';
}

function report(file, message) {
  failures.push(path.relative(dist, file).split(path.sep).join('/') + ': ' + message);
}

const files = await walk(dist);
assert.ok(files.length > 0, 'No generated HTML files found.');

for (const file of files) {
  const html = await readFile(file, 'utf8');
  totals.htmlDocuments += 1;
  const relative = path.relative(dist, file).split(path.sep).join('/');
  const firstSegment = relative.split('/')[0];
  const localeCode = byCode.has(firstSegment) ? firstSegment : 'en';
  const expected = byCode.get(localeCode);
  const htmlTag = html.match(/<html\b[^>]*>/i)?.[0] ?? '';
  const lang = attr(htmlTag, 'lang');
  const dir = attr(htmlTag, 'dir');

  if (!htmlTag) report(file, 'missing html document element');
  if (lang !== expected.htmlLang) report(file, 'html lang mismatch: expected ' + expected.htmlLang + ', received ' + (lang || '(missing)'));
  if (dir !== expected.direction) report(file, 'html dir mismatch: expected ' + expected.direction + ', received ' + (dir || '(missing)'));

  const skip = html.match(/<a\b[^>]*class=["'][^"']*skip-link[^"']*["'][^>]*>/i)?.[0] ?? '';
  const skipHref = attr(skip, 'href');
  if (skipHref !== '#main-content') report(file, 'skip link must target #main-content');
  else {
    totals.skipLinks += 1;
    if (!/<main\b[^>]*id=["']main-content["']/i.test(html)) report(file, 'skip-link target #main-content does not exist');
  }
  if ((html.match(/<main\b/gi) ?? []).length !== 1) report(file, 'expected exactly one main landmark');
  else totals.mainLandmarks += 1;

  if (byCode.has(firstSegment)) {
    totals.localizedDocuments += 1;
    if (expected.direction === 'rtl') totals.rtlDocuments += 1;
    else totals.ltrDocuments += 1;

    const alternateTags = [...html.matchAll(/<link\b[^>]*rel=["']alternate["'][^>]*>/gi)].map((match) => match[0]);
    const alternateLangs = new Set(alternateTags.map((tag) => attr(tag, 'hreflang')).filter(Boolean));
    for (const locale of locales) {
      if (!alternateLangs.has(locale.htmlLang)) report(file, 'missing hreflang alternate for ' + locale.htmlLang);
    }
    if (!alternateLangs.has('x-default')) report(file, 'missing x-default hreflang alternate');
    else totals.hreflangSets += 1;
    if (!/<link\b[^>]*rel=["']canonical["'][^>]*href=["'][^"']+["']/i.test(html)) report(file, 'missing canonical URL');
  }
}

const globalCss = await readFile(new URL('../src/styles/global.css', import.meta.url), 'utf8');
const responsiveCss = await readFile(new URL('../src/styles/responsive.css', import.meta.url), 'utf8');
const requiredCss = [
  [globalCss, /:focus-visible/, 'visible keyboard focus treatment'],
  [globalCss, /prefers-reduced-motion:\s*reduce/, 'reduced-motion support'],
  [globalCss, /unicode-bidi:\s*isolate/, 'bidirectional text isolation'],
  [globalCss, /\.numeric-value/, 'numeric value isolation utility'],
  [responsiveCss, /inset-inline-(?:start|end)/, 'logical inline positioning'],
  [responsiveCss, /padding-inline/, 'logical inline spacing'],
  [responsiveCss, /prefers-contrast:\s*more/, 'high-contrast preference support'],
  [responsiveCss, /pointer:\s*coarse/, 'coarse-pointer support'],
];
for (const [source, pattern, label] of requiredCss) {
  if (!pattern.test(source)) failures.push('Source CSS is missing ' + label + '.');
}

console.log('DS-08 locale and accessibility contract');
console.log(JSON.stringify(totals, null, 2));
console.log('Failures: ' + failures.length);
for (const failure of failures.slice(0, 200)) console.error('FAIL ' + failure);
if (failures.length > 200) console.error('... ' + (failures.length - 200) + ' more failures omitted');
if (failures.length) process.exit(1);
console.log('DS-08 locale and accessibility contract passed. Runtime keyboard, screen-reader, contrast and layout checks remain covered by the browser/axe workflow.');
