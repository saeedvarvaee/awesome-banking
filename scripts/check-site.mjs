import { access, readFile, readdir } from 'node:fs/promises';
import { constants } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distRoot = path.join(projectRoot, 'dist');
const siteOrigin = new URL('https://saeedvarvaee.github.io');
const basePath = '/awesome-banking';
const failures = [];
let checkedLinks = 0;\nlet checkedSeoDocuments = 0;

const locales = ['en', 'fa', 'ar', 'zh-cn', 'es', 'hi', 'fr'];
const requiredReadmes = ['README.md', 'README.fa.md', 'README.ar.md', 'README.zh-CN.md', 'README.es.md', 'README.hi.md', 'README.fr.md'];
for (const requiredFile of ['sitemap.xml', 'robots.txt']) if (!(await exists(path.join(distRoot, requiredFile)))) failures.push('Missing SEO asset: dist/' + requiredFile);
for (const readme of requiredReadmes) if (!(await exists(path.join(projectRoot, readme)))) failures.push('Missing language README: ' + readme);
const requiredPages = [
  'index.html',
  ...locales.map((locale) => locale + '/index.html'),
  ...locales.map((locale) => locale + '/knowledge/index.html'),
  ...locales.map((locale) => locale + '/resources/index.html'),
  ...locales.map((locale) => locale + '/research/index.html'),
];
const categoryIds = [
  'banking-fundamentals','central-banking','commercial-retail-banking','corporate-investment-banking','islamic-banking',
  'banking-accounting','regulation-supervision','risk-management','treasury-alm','financial-markets','payments-infrastructure',
  'digital-banking','fintech','open-banking','core-banking','ai-banking','banking-data-analytics','blockchain-tokenization',
  'aml-kyc','cyber-resilience','trade-finance','sustainable-finance','financial-inclusion','banking-research','banking-software',
  'financial-datasets','developer-resources','books','courses','media','associations','careers','regional-banking','glossaries','open-source',
];
for (const locale of locales) for (const id of categoryIds) requiredPages.push(locale + '/knowledge/' + id + '/index.html');

async function exists(filePath) {
  try { await access(filePath, constants.F_OK); return true; } catch { return false; }
}
function attribute(html, name) {
  const match = html.match(new RegExp("\\b" + name + "=\"([^\"]*)\"", "i"));
  return match?.[1] ?? null;
}
function metaContent(html, key, attributeName) {
  for (const tag of html.match(/<meta\\b[^>]*>/gi) ?? []) {
    const attribute = tag.match(new RegExp('\\\\b' + attributeName + '="([^"]*)"', 'i'))?.[1];
    if (attribute === key) return tag.match(/\\bcontent="([^"]*)"/i)?.[1] ?? null;
  }
  return null;
}
function allAttributes(html, name) {') + '")[^>]*\\\\bcontent="([^"]*)"[^>]*>', 'i');
  return html.match(expression)?.[1] ?? null;
}
function allAttributes(html, name) {
  const expression = new RegExp("\\b" + name + "=\"([^\"]*)\"", "gi");
  return [...html.matchAll(expression)].map((match) => match[1]);
}
async function resolveLocalTarget(rawValue, sourceFile) {
  let target;
  try { target = new URL(rawValue, siteOrigin); } catch { failures.push('Invalid URL "' + rawValue + '" in ' + sourceFile); return; }
  if (target.origin !== siteOrigin.origin) return;
  checkedLinks += 1;
  if (target.pathname !== basePath && !target.pathname.startsWith(basePath + '/')) {
    failures.push('Internal URL is missing the GitHub Pages base path: ' + rawValue + ' in ' + sourceFile); return;
  }
  let relativePath = decodeURIComponent(target.pathname.slice(basePath.length));
  let targetPath = path.join(distRoot, relativePath.replace(/^\//, ''));
  if (!relativePath || target.pathname.endsWith('/') || !path.extname(targetPath)) targetPath = path.join(targetPath, 'index.html');
  if (!(await exists(targetPath))) failures.push('Broken internal target "' + rawValue + '" in ' + sourceFile + ' (expected ' + path.relative(projectRoot, targetPath) + ')');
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
if (!(await exists(distRoot))) { console.error('dist/ does not exist. Run npm run build first.'); process.exit(1); }
for (const page of requiredPages) if (!(await exists(path.join(distRoot, page)))) failures.push('Missing required route: dist/' + page);
const htmlFiles = (await walk(distRoot)).filter((file) => file.endsWith('.html'));
const sitemapPath = path.join(distRoot, 'sitemap.xml');
if (await exists(sitemapPath)) {
  const sitemap = await readFile(sitemapPath, 'utf8');
  const locations = [...sitemap.matchAll(/<loc>([^<]+)<\\/loc>/g)].map((match) => match[1]);
  const expectedSitemapUrls = 1 + locales.length * (3 + categoryIds.length);
  if (locations.length !== expectedSitemapUrls) failures.push('Sitemap URL count mismatch: expected ' + expectedSitemapUrls + ', found ' + locations.length + '.');
  if (!sitemap.includes('hreflang="x-default"')) failures.push('Sitemap is missing x-default language alternates.');
  for (const locale of locales) if (!locations.some((url) => url.includes('/' + locale + '/'))) failures.push('Sitemap is missing locale: ' + locale);
}
const robotsPath = path.join(distRoot, 'robots.txt');
if (await exists(robotsPath)) {
  const robots = await readFile(robotsPath, 'utf8');
  if (!robots.includes('Sitemap: https://saeedvarvaee.github.io/awesome-banking/sitemap.xml')) failures.push('robots.txt is missing the canonical sitemap URL.');
}
for (const filePath of htmlFiles) {
  const html = await readFile(filePath, 'utf8');
  const relative = path.relative(distRoot, filePath);
  const title = html.match(/<title>\s*[^<]+\s*<\/title>/i);
  if (!title) failures.push('Missing title in ' + relative);
  const description = metaContent(html, 'description', 'name');
  const canonical = html.match(/<link\\b[^>]*rel="canonical"[^>]*href="([^"]+)"[^>]*>/i)?.[1];
  const ogTitle = metaContent(html, 'og:title', 'property');
  const ogDescription = metaContent(html, 'og:description', 'property');
  const ogUrl = metaContent(html, 'og:url', 'property');
  const twitterCard = metaContent(html, 'twitter:card', 'name');
  const alternates = [...html.matchAll(/<link\\b[^>]*rel="alternate"[^>]*hreflang="([^"]+)"[^>]*>/gi)].map((match) => match[1]);
  const jsonLd = [...html.matchAll(/<script\\b[^>]*type="application\\/ld\\+json"[^>]*>([\\s\\S]*?)<\\/script>/gi)];
  if (!description) failures.push('Missing meta description in ' + relative);
  if (!canonical) failures.push('Missing canonical URL in ' + relative);
  if (!ogTitle || !ogDescription || !ogUrl) failures.push('Incomplete Open Graph metadata in ' + relative);
  if (!twitterCard) failures.push('Missing Twitter/X card metadata in ' + relative);
  if (!alternates.includes('x-default') || locales.some((locale) => !alternates.includes(locale === 'zh-cn' ? 'zh-CN' : locale))) failures.push('Incomplete hreflang alternates in ' + relative);
  if (jsonLd.length !== 1) failures.push('Expected one JSON-LD graph in ' + relative);
  else {
    try {
      const parsed = JSON.parse(jsonLd[0][1]);
      if (parsed['@context'] !== 'https://schema.org' || !Array.isArray(parsed['@graph']) || !parsed['@graph'].some((item) => item['@type'] === 'WebSite') || !parsed['@graph'].some((item) => item['@type'] === 'WebPage')) failures.push('Invalid WebSite/WebPage JSON-LD graph in ' + relative);
    } catch { failures.push('Malformed JSON-LD in ' + relative); }
  }
  checkedSeoDocuments += 1;
  for (const href of allAttributes(html, 'href')) {
    if (!href || href.startsWith('#') || /^(mailto:|tel:|data:|javascript:)/i.test(href)) continue;
    await resolveLocalTarget(href, relative);
  }
  for (const src of allAttributes(html, 'src')) {
    if (!src || /^(data:|blob:)/i.test(src)) continue;
    await resolveLocalTarget(src, relative);
  }
}
if (failures.length) {
  console.error('Site output validation failed with ' + failures.length + ' issue(s):');
  for (const failure of failures) console.error('- ' + failure);
  process.exit(1);
}
console.log('Site output validation passed: ' + requiredPages.length + ' required routes, ' + htmlFiles.length + ' HTML documents, ' + checkedLinks + ' local URL references, and SEO metadata on ' + checkedSeoDocuments + ' pages checked.');
