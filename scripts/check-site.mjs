import { access, readFile, readdir } from 'node:fs/promises';
import { constants } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distRoot = path.join(projectRoot, 'dist');
const siteOrigin = new URL('https://saeedvarvaee.github.io');
const basePath = '/awesome-banking';
const failures = [];
let checkedLinks = 0;

const requiredPages = [
  { file: 'index.html', lang: 'en', dir: 'ltr', canonical: '/' },
  { file: 'en/index.html', lang: 'en', dir: 'ltr', canonical: '/en/' },
  { file: 'fa/index.html', lang: 'fa', dir: 'rtl', canonical: '/fa/' },
  { file: 'ar/index.html', lang: 'ar', dir: 'rtl', canonical: '/ar/' },
  { file: 'zh-cn/index.html', lang: 'zh-CN', dir: 'ltr', canonical: '/zh-cn/' },
];

const locales = [
  ['en', 'en'],
  ['fa', 'fa'],
  ['ar', 'ar'],
  ['zh-CN', 'zh-cn'],
];

async function exists(filePath) {
  try {
    await access(filePath, constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

function attribute(html, name) {
  const match = html.match(new RegExp('\\b' + name + '=["\\']([^"\\']*)["\\']', 'i'));
  return match?.[1] ?? null;
}

function allAttributes(html, name) {
  const expression = new RegExp('\\b' + name + '=["\\']([^"\\']*)["\\']', 'gi');
  return [...html.matchAll(expression)].map((match) => match[1]);
}

async function resolveLocalTarget(rawValue, sourceFile) {
  let target;
  try {
    target = new URL(rawValue, siteOrigin);
  } catch {
    failures.push('Invalid URL "' + rawValue + '" found in ' + sourceFile);
    return;
  }

  if (target.origin !== siteOrigin.origin) return;
  checkedLinks += 1;

  if (target.pathname !== basePath && !target.pathname.startsWith(basePath + '/')) {
    failures.push('Internal URL is missing the GitHub Pages base path: ' + rawValue + ' in ' + sourceFile);
    return;
  }

  let relativePath = decodeURIComponent(target.pathname.slice(basePath.length));
  if (!relativePath || relativePath === '/') relativePath = '/';
  let targetPath = path.join(distRoot, relativePath.replace(/^\//, ''));

  if (target.pathname.endsWith('/') || !path.extname(targetPath)) {
    targetPath = path.join(targetPath, 'index.html');
  }

  if (!(await exists(targetPath))) {
    failures.push('Broken internal target "' + rawValue + '" in ' + sourceFile
      + ' (expected ' + path.relative(projectRoot, targetPath) + ')');
  }
}

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(absolute)));
    else if (entry.isFile()) files.push(absolute);
  }
  return files;
}

if (!(await exists(distRoot))) {
  console.error('The dist/ directory does not exist. Run "npm run build" first.');
  process.exit(1);
}

for (const page of requiredPages) {
  const filePath = path.join(distRoot, page.file);
  if (!(await exists(filePath))) {
    failures.push('Missing localized page: dist/' + page.file);
    continue;
  }

  const html = await readFile(filePath, 'utf8');
  const relativeFile = path.relative(distRoot, filePath);
  const htmlTag = html.match(/<html\b[^>]*>/i)?.[0] ?? '';
  const lang = attribute(htmlTag, 'lang');
  const dir = attribute(htmlTag, 'dir');
  const canonical = html.match(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i)?.[0] ?? '';
  const canonicalHref = attribute(canonical, 'href');
  const expectedCanonical = new URL(basePath + page.canonical, siteOrigin).href;

  if (lang !== page.lang) failures.push('Wrong html lang in ' + relativeFile
    + ': expected "' + page.lang + '", received "' + lang + '"');
  if (dir !== page.dir) failures.push('Wrong html dir in ' + relativeFile
    + ': expected "' + page.dir + '", received "' + dir + '"');
  if (!/<title>\s*[^<]+\s*<\/title>/i.test(html)) failures.push('Missing or empty title in ' + relativeFile);
  if (!/<meta\b(?=[^>]*\bname=["']description["'])(?=[^>]*\bcontent=["'][^"']+["'])[^>]*>/i.test(html)) {
    failures.push('Missing or empty meta description in ' + relativeFile);
  }
  if (canonicalHref !== expectedCanonical) {
    failures.push('Wrong canonical URL in ' + relativeFile + ': expected "' + expectedCanonical
      + '", received "' + canonicalHref + '"');
  }

  const alternateTags = [...html.matchAll(/<link\b(?=[^>]*\brel=["']alternate["'])[^>]*>/gi)].map((match) => match[0]);
  for (const [hreflang, locale] of locales) {
    const expectedHref = new URL(basePath + '/' + locale + '/', siteOrigin).href;
    const found = alternateTags.some((tag) => attribute(tag, 'hreflang') === hreflang
      && attribute(tag, 'href') === expectedHref);
    if (!found) failures.push('Missing or incorrect hreflang="' + hreflang + '" in ' + relativeFile);
  }

  const expectedDefault = new URL(basePath + '/en/', siteOrigin).href;
  const xDefault = alternateTags.some((tag) => attribute(tag, 'hreflang') === 'x-default'
    && attribute(tag, 'href') === expectedDefault);
  if (!xDefault) failures.push('Missing or incorrect hreflang="x-default" in ' + relativeFile);

  for (const href of allAttributes(html, 'href')) {
    if (!href || href.startsWith('#') || /^(mailto:|tel:|data:|javascript:)/i.test(href)) continue;
    await resolveLocalTarget(href, relativeFile);
  }
  for (const src of allAttributes(html, 'src')) {
    if (!src || /^(data:|blob:)/i.test(src)) continue;
    await resolveLocalTarget(src, relativeFile);
  }
}

const builtHtmlFiles = (await walk(distRoot)).filter((file) => file.endsWith('.html'));
if (builtHtmlFiles.length < requiredPages.length) {
  failures.push('Expected at least ' + requiredPages.length + ' HTML pages, found ' + builtHtmlFiles.length);
}

if (failures.length) {
  console.error('Site output validation failed with ' + failures.length + ' issue(s):');
  for (const failure of failures) console.error('- ' + failure);
  process.exit(1);
}

console.log('Site output validation passed: ' + requiredPages.length + ' required routes, '
  + builtHtmlFiles.length + ' HTML documents, and ' + checkedLinks + ' local URL references checked.');
