import { access, readdir, readFile } from 'node:fs/promises';
import { constants } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadLocaleRegistry } from './lib/locale-registry.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
const localeRegistry = await loadLocaleRegistry();
let checkedMarkdownFiles = 0;
let checkedLocalLinks = 0;
let checkedTranslationLinks = 0;

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === 'dist' || entry.name === '.astro') continue;
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(absolute)));
    else if (entry.isFile() && entry.name.toLowerCase().endsWith('.md')) files.push(absolute);
  }
  return files;
}

async function exists(target) {
  try { await access(target, constants.F_OK); return true; } catch { return false; }
}

function collectLocalTargets(source) {
  const tick = String.fromCharCode(96);
  const fence = tick.repeat(3);
  const prose = source.split(fence).filter((_part, index) => index % 2 === 0).join('')
    .replace(new RegExp(tick + '[^' + tick + ']*' + tick, 'g'), '');
  const targets = [];
  for (const match of prose.matchAll(/\]\((<[^>]+>|[^)\s]+)(?:\s+["'][^)]*["'])?\)/g)) {
    targets.push(match[1].replace(/^<|>$/g, ''));
  }
  for (const match of prose.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)) targets.push(match[1]);
  return targets;
}

async function validateLinks(filePath, source) {
  const relative = path.relative(root, filePath);
  for (const rawTarget of collectLocalTargets(source)) {
    const target = rawTarget.trim();
    if (!target || target.startsWith('#') || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(target)) continue;
    const pathname = target.split('#', 1)[0].split('?', 1)[0];
    if (!pathname) continue;
    let decoded;
    try { decoded = decodeURIComponent(pathname); }
    catch { failures.push('Invalid percent-encoding in link "' + target + '" in ' + relative); continue; }
    const absolute = decoded.startsWith('/')
      ? path.resolve(root, '.' + decoded)
      : path.resolve(path.dirname(filePath), decoded);
    checkedLocalLinks += 1;
    if (!(await exists(absolute))) failures.push('Broken local Markdown link "' + target + '" in ' + relative + ' (expected ' + path.relative(root, absolute) + ')');
  }
}

const domainDirectory = path.join(root, 'docs', 'domains');
const domainFiles = (await readdir(domainDirectory)).filter((name) => /^\d{2}-.+\.md$/.test(name)).sort();
if (domainFiles.length !== 35) failures.push('Expected exactly 35 numbered domain documents; found ' + domainFiles.length + '.');

const knowledgePath = path.join(root, 'src', 'data', 'knowledge.ts');
const knowledgeSource = await readFile(knowledgePath, 'utf8');
const categoryBlock = knowledgeSource.match(/export const categories: BankingCategory\[\] = \[([\s\S]*?)\n\];/)?.[1] ?? '';
const categoryIds = [...categoryBlock.matchAll(/\{\s*id:\s*'([^']+)'/g)].map((match) => match[1]);
if (categoryIds.length !== 35) failures.push('Expected 35 canonical category records; found ' + categoryIds.length + '.');

const categoryLocaleSource = await readFile(path.join(root, 'src', 'data', 'category-locales.ts'), 'utf8');
const localizedIdBlock = categoryLocaleSource.match(/const ids = \[([\s\S]*?)\] as const;/)?.[1] ?? '';
const localizedIds = [...localizedIdBlock.matchAll(/'([^']+)'/g)].map((match) => match[1]);
if (localizedIds.length !== categoryIds.length || localizedIds.some((id, index) => id !== categoryIds[index])) {
  failures.push('Localized category IDs must match the canonical category order exactly.');
}

for (let index = 0; index < 35; index += 1) {
  const number = String(index + 1).padStart(2, '0');
  const id = categoryIds[index];
  const expectedFile = number + '-' + id + '.md';
  if (!id || domainFiles[index] !== expectedFile) {
    failures.push('Domain ' + number + ' does not match canonical category order; expected ' + expectedFile + ', found ' + (domainFiles[index] ?? '(missing)') + '.');
    continue;
  }
  const filePath = path.join(domainDirectory, expectedFile);
  if (!(await exists(filePath))) {
    failures.push('Missing domain document: docs/domains/' + expectedFile);
    continue;
  }
  const source = await readFile(filePath, 'utf8');
  if (source.includes('<!-- AUTO-TRANSLATION:START -->') || source.includes('<!-- AUTO-TRANSLATION:END -->')) {
    failures.push('Legacy duplicate auto-detected translation block remains in docs/domains/' + expectedFile + '.');
  }
  const translationStart = '<!-- GOOGLE_TRANSLATE:START -->';
  const translationEnd = '<!-- GOOGLE_TRANSLATE:END -->';
  const translationStartIndex = source.indexOf(translationStart);
  const translationEndIndex = source.indexOf(translationEnd);
  const translationBlock = translationStartIndex === 0 && translationEndIndex > translationStartIndex
    ? source.slice(translationStartIndex, translationEndIndex + translationEnd.length)
    : '';
  const translationLocales = localeRegistry.map((locale) => [
    locale.nativeLabel,
    locale.code === 'zh-cn' ? 'zh-CN' : locale.code,
  ]);
  const canonicalSourceUrl = 'https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/domains/' + expectedFile;
  if (!translationBlock) {
    failures.push('Missing top-of-file Google Translate block in docs/domains/' + expectedFile + '.');
  } else {
    if (source.split(translationStart).length !== 2 || source.split(translationEnd).length !== 2) {
      failures.push('Duplicate Google Translate markers in docs/domains/' + expectedFile + '.');
    }
    const translationLinkCount = (translationBlock.match(/https:\/\/translate\.google\.com\/translate\?/g) ?? []).length;
    if (translationLinkCount !== 7) failures.push('Expected exactly seven translation links in docs/domains/' + expectedFile + '; found ' + translationLinkCount + '.');
    else checkedTranslationLinks += translationLinkCount;
    for (const [label, targetLocale] of translationLocales) {
      const expectedLink = '[' + label + '](https://translate.google.com/translate?sl=en&tl=' + targetLocale + '&u=' + encodeURIComponent(canonicalSourceUrl) + ')';
      if (!translationBlock.includes(expectedLink)) failures.push('Incorrect or missing ' + targetLocale + ' translation link in docs/domains/' + expectedFile + '.');
    }
    if (!translationBlock.includes('Machine translation by Google Translate') || !translationBlock.includes('English source remains authoritative')) {
      failures.push('Machine-translation disclosure is missing from docs/domains/' + expectedFile + '.');
    }
  }
  const hasNumberedHeading = source.split('\n').some((line) => { const match = line.match(/^#{1,2}\s+(0?\d+)\.\s+/); return match && Number(match[1]) === index + 1; });
  if (!hasNumberedHeading) failures.push('Domain document heading does not match its number: docs/domains/' + expectedFile);
}

const readmes = localeRegistry.map(({ code }) => [
  code,
  code === 'en' ? 'README.md' : code === 'zh-cn' ? 'README.zh-CN.md' : 'README.' + code + '.md',
]);
for (const [locale, filename] of readmes) {
  const source = await readFile(path.join(root, filename), 'utf8');
  const rows = source.split('\n').map((line) => {
    const match = line.match(/^\s*0?(\d{1,2})\.\s+\[[^\]]+\]\(docs\/domains\/([^)]+)\).*?\[[^\]]+\]\(https:\/\/saeedvarvaee\.github\.io\/awesome-banking\/([^/]+)\/knowledge\/([^/]+)\/\)/);
    return match ? { number: Number(match[1]), file: match[2], webLocale: match[3], slug: match[4] } : null;
  }).filter(Boolean);
  if (rows.length !== 35) failures.push(filename + ': expected 35 numbered domain index rows; found ' + rows.length + '.');
  rows.forEach((row, index) => {
    const expectedNumber = index + 1;
    const expectedFile = String(expectedNumber).padStart(2, '0') + '-' + categoryIds[index] + '.md';
    if (row.number !== expectedNumber || row.file !== expectedFile) failures.push(filename + ': domain index row ' + (index + 1) + ' is out of order or points to the wrong document.');
    if (row.webLocale !== locale || row.slug !== categoryIds[index]) failures.push(filename + ': website link for domain ' + String(expectedNumber).padStart(2, '0') + ' has the wrong locale or route.');
  });
}

const markdownFiles = await walk(root);
for (const filePath of markdownFiles) {
  const source = await readFile(filePath, 'utf8');
  checkedMarkdownFiles += 1;
  await validateLinks(filePath, source);
}

if (failures.length) {
  console.error('Domain and Markdown integrity check failed with ' + failures.length + ' issue(s):');
  for (const failure of failures) console.error('- ' + failure);
  process.exit(1);
}
console.log('Domain and Markdown integrity passed: 35 ordered domain documents, 7 complete README indexes, ' + checkedMarkdownFiles + ' Markdown files, ' + checkedLocalLinks + ' local links and ' + checkedTranslationLinks + ' explicit English-source translation targets checked.');
