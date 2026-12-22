import { access, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { constants } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { loadLocaleRegistry } from './lib/locale-registry.mjs';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distRoot = path.join(projectRoot, 'dist');
const siteOrigin = new URL('https://saeedvarvaee.github.io');
const basePath = '/awesome-banking';
const failures = [];
let checkedLinks = 0;
let checkedSeoDocuments = 0;
let sitemapLocations = new Set();

const localeRegistry = await loadLocaleRegistry();
const locales = localeRegistry.map((locale) => locale.code);
const amlFieldGuideTitles = {
  en: 'AML, KYC and Financial Crime: Professional Field Guide',
  fa: 'راهنمای تخصصی مبارزه با پول‌شویی، احراز هویت و جرایم مالی',
  ar: 'مكافحة غسل الأموال واعرف عميلك والجرائم المالية: دليل مهني',
  'zh-cn': '反洗钱、了解你的客户与金融犯罪专业指南',
  es: 'Prevención del blanqueo, KYC y delitos financieros: guía profesional',
  hi: 'धन शोधन-रोधी, ग्राहक पहचान और वित्तीय अपराध: पेशेवर मार्गदर्शिका',
  fr: 'Lutte contre le blanchiment, KYC et criminalité financière : guide professionnel',
};
const requiredReadmes = localeRegistry.map(({ code }) => code === 'en' ? 'README.md' : code === 'zh-cn' ? 'README.zh-CN.md' : 'README.' + code + '.md');
if (!(await exists(path.join(distRoot, 'sitemap.xml')))) failures.push('Missing SEO asset: dist/sitemap.xml');
for (const readme of requiredReadmes) if (!(await exists(path.join(projectRoot, readme)))) failures.push('Missing language README: ' + readme);

const requiredPages = [
  'index.html',
  '404.html',
  ...locales.map((locale) => locale + '/index.html'),
  ...locales.map((locale) => locale + '/knowledge/index.html'),
  ...locales.map((locale) => locale + '/knowledge/standards/index.html'),
  ...locales.map((locale) => locale + '/search/index.html'),
  ...locales.map((locale) => locale + '/knowledge/aml-kyc/field-guide/index.html'),
  ...locales.map((locale) => locale + '/resources/index.html'),
  ...locales.map((locale) => locale + '/research/index.html'),
  ...locales.map((locale) => locale + '/research/publications/index.html'),
  ...locales.map((locale) => locale + '/community/index.html'),
  ...locales.map((locale) => locale + '/api-guides/index.html'),
  ...locales.map((locale) => locale + '/architecture-explorer/index.html'),
  ...locales.map((locale) => locale + '/architecture-explorer/reference-models/index.html'),
  ...locales.map((locale) => locale + '/developer-lab/engineering-blueprint/index.html'),
  ...locales.map((locale) => locale + '/books/index.html'),
  ...locales.map((locale) => locale + '/comparisons/index.html'),
  ...locales.map((locale) => locale + '/roadmap/index.html'),
  ...locales.map((locale) => locale + '/software/index.html'),
  ...locales.map((locale) => locale + '/learning-paths/index.html'),
  ...locales.map((locale) => locale + '/localization-review/index.html'),
  ...locales.map((locale) => locale + '/datasets/index.html'),
  ...locales.map((locale) => locale + '/specialist-banking/index.html'),
  ...locales.map((locale) => locale + '/institution-registers/index.html'),
  ...locales.map((locale) => locale + '/directory/index.html'),
  ...locales.map((locale) => locale + '/governance/index.html'),
  ...locales.map((locale) => locale + '/updates/index.html'),
  ...locales.map((locale) => locale + '/risk-lab/index.html'),
  ...locales.map((locale) => locale + '/institute/index.html'),
  ...locales.flatMap((locale) => ['about','governance','research-council','research-agenda','publications','professional-development','cooperation','country-chapters','events','membership','ethics','transparency','legal-readiness','funding','contact'].map((section) => locale + '/institute/' + section + '/index.html')),
];
const knowledgePath = path.join(projectRoot, 'src/data/knowledge.ts');
const knowledgeText = await readFile(knowledgePath, 'utf8');
const knowledgeAst = ts.createSourceFile(knowledgePath, knowledgeText, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
let categoryArray;
function findCategoryArray(node) {
  if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === 'categories' && node.initializer && ts.isArrayLiteralExpression(node.initializer)) {
    categoryArray = node.initializer;
  }
  ts.forEachChild(node, findCategoryArray);
}
findCategoryArray(knowledgeAst);
if (!categoryArray) {
  console.error('Could not read the canonical categories array from src/data/knowledge.ts.');
  process.exit(1);
}
const categoryIds = categoryArray.elements.map((element) => {
  if (!ts.isObjectLiteralExpression(element)) return null;
  const id = element.properties.find((property) => ts.isPropertyAssignment(property) && property.name && (ts.isIdentifier(property.name) || ts.isStringLiteral(property.name)) && property.name.text === 'id');
  return id && ts.isPropertyAssignment(id) && ts.isStringLiteral(id.initializer) ? id.initializer.text : null;
});
const researchPath = path.join(projectRoot, 'src/data/research-practice.ts');
const researchText = await readFile(researchPath, 'utf8');
const researchAst = ts.createSourceFile(researchPath, researchText, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
let researchArray;
function findResearchArray(node) {
  if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === 'rawResearchSections' && node.initializer && ts.isArrayLiteralExpression(node.initializer)) researchArray = node.initializer;
  ts.forEachChild(node, findResearchArray);
}
findResearchArray(researchAst);
if (!researchArray || researchArray.elements.length < 8) {
  console.error('Research & Practice must define at least eight substantive sections.');
  process.exit(1);
}
const property = (node, name) => ts.isObjectLiteralExpression(node) ? node.properties.find((item) => ts.isPropertyAssignment(item) && item.name && (ts.isIdentifier(item.name) || ts.isStringLiteral(item.name)) && item.name.text === name)?.initializer : undefined;
const stringValue = (node) => node && ts.isStringLiteral(node) ? node.text : null;

const directoryPath = path.join(projectRoot, 'src/data/global-banking-directory.ts');
const directoryText = await readFile(directoryPath, 'utf8');
const directoryAst = ts.createSourceFile(directoryPath, directoryText, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
const findDirectoryArray = (name) => {
  let result;
  function visit(node) {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === name && node.initializer && ts.isArrayLiteralExpression(node.initializer)) result = node.initializer;
    ts.forEachChild(node, visit);
  }
  visit(directoryAst);
  if (!result) throw new Error('Could not read ' + name + ' array from src/data/global-banking-directory.ts.');
  return result;
};
const directoryCountryCodes = findDirectoryArray('countries').elements
  .map((element) => stringValue(property(element, 'code')))
  .filter(Boolean);
const directoryProfileIds = ['bankSeeds', 'organizationSeeds'].flatMap((name) =>
  findDirectoryArray(name).elements
    .map((element) => ts.isArrayLiteralExpression(element) ? stringValue(element.elements[0]) : null)
    .filter(Boolean),
);
const sectionSlugs = [];
const researchRecordCounts = new Map();
const researchIds = [];
let researchSourceCount = 0;
for (const sectionNode of researchArray.elements) {
  const slug = stringValue(property(sectionNode, 'slug'));
  const title = stringValue(property(sectionNode, 'title'));
  const itemsNode = property(sectionNode, 'items');
  if (!slug || !title || !itemsNode || !ts.isArrayLiteralExpression(itemsNode) || itemsNode.elements.length === 0) {
    console.error('Every research section must have a slug, title and at least one substantive record.');
    process.exit(1);
  }
  sectionSlugs.push(slug);
  researchRecordCounts.set(slug, itemsNode.elements.length);
  for (const itemNode of itemsNode.elements) {
    const id = stringValue(property(itemNode, 'id'));
    const question = stringValue(property(itemNode, 'question'));
    const context = stringValue(property(itemNode, 'context'));
    const sourcesNode = property(itemNode, 'sources');
    if (!id || !question || !context || !sourcesNode || !ts.isArrayLiteralExpression(sourcesNode) || sourcesNode.elements.length === 0) {
      console.error('Research record is missing its stable ID, question, context or primary references.');
      process.exit(1);
    }
    researchIds.push(id);
    for (const sourceNode of sourcesNode.elements) {
      const url = stringValue(property(sourceNode, 'url'));
      const evidence = stringValue(property(sourceNode, 'evidence'));
      const publisher = stringValue(property(sourceNode, 'publisher'));
      const published = stringValue(property(sourceNode, 'published'));
      if (!url?.startsWith('https://') || !['A','B','C','D','E'].includes(evidence) || !publisher || !published) {
        console.error('Research source must have an HTTPS URL, evidence class, publisher and publication date.');
        process.exit(1);
      }
      researchSourceCount += 1;
    }
  }
}
if (!researchText.includes("author: 'Awesome Banking Research Desk'") || !researchText.includes("publicationDate: '2026-12-08'") || !researchText.includes("lastUpdated: '2026-12-08'") || !researchText.includes("reviewStatus: 'Editorially curated; not peer-reviewed'")) {
  console.error('Research records must inherit explicit authorship, publication/update dates and review status.');
  process.exit(1);
}
if (new Set(sectionSlugs).size !== sectionSlugs.length || new Set(researchIds).size !== researchIds.length) {
  console.error('Research section slugs and record IDs must be unique.');
  process.exit(1);
}
requiredPages.push(...locales.flatMap((locale) => [
  locale + '/research-practice/index.html',
  ...sectionSlugs.map((slug) => locale + '/research-practice/' + slug + '/index.html')
]));
const sitemapSourcePath = path.join(projectRoot, 'src/pages/sitemap.xml.ts');
const sitemapSource = await readFile(sitemapSourcePath, 'utf8');
const sitemapAst = ts.createSourceFile(sitemapSourcePath, sitemapSource, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
let sitemapRouteArray;
function findSitemapRoutes(node) {
  if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === 'localizedRoutePaths' && node.initializer) {
    let initializer = node.initializer;
    if (ts.isAsExpression(initializer) || ts.isSatisfiesExpression(initializer)) initializer = initializer.expression;
    if (ts.isArrayLiteralExpression(initializer)) sitemapRouteArray = initializer;
  }
  ts.forEachChild(node, findSitemapRoutes);
}
findSitemapRoutes(sitemapAst);
if (!sitemapRouteArray) {
  console.error('Could not read canonical localizedRoutePaths from src/pages/sitemap.xml.ts.');
  process.exit(1);
}
const sitemapRouteSpreads = sitemapRouteArray.elements.filter(ts.isSpreadElement);
if (sitemapRouteSpreads.length !== 1 ||
    !sitemapRouteSpreads[0].expression.getText(sitemapAst).startsWith('researchSections.map')) {
  console.error('Sitemap localizedRoutePaths must contain exactly one canonical research-section expansion.');
  process.exit(1);
}
const sitemapRoutePaths = sitemapRouteArray.elements.flatMap((element) => {
  if (ts.isStringLiteral(element)) return [element.text];
  if (ts.isSpreadElement(element)) return sectionSlugs.map((slug) => 'research-practice/' + slug + '/');
  console.error('Sitemap localizedRoutePaths contains an unsupported expression.');
  process.exit(1);
});
const requiredArchitectureExplorerRoute = 'architecture-explorer/';
if (!sitemapRoutePaths.includes(requiredArchitectureExplorerRoute)) {
  console.error('Canonical sitemap is missing the required architecture explorer route: ' + requiredArchitectureExplorerRoute);
  process.exit(1);
}
if (new Set(sitemapRoutePaths).size !== sitemapRoutePaths.length ||
    sitemapRoutePaths.some((route) => route !== '' && (!route.endsWith('/') || route.startsWith('/')))) {
  console.error('Canonical sitemap routes must be unique relative paths with trailing slashes.');
  process.exit(1);
}
requiredPages.push(...locales.flatMap((locale) =>
  sitemapRoutePaths.map((route) => locale + '/' + route + 'index.html'),
));

if (categoryIds.some((id) => !id) || new Set(categoryIds).size !== categoryIds.length) {
  console.error('Canonical taxonomy contains a missing or duplicate category ID.');
  process.exit(1);
}
for (const locale of locales) {
  for (const id of categoryIds) {
    requiredPages.push(locale + '/knowledge/' + id + '/index.html');
    requiredPages.push(locale + '/community/' + id + '/index.html');
  }
}

let checkedDomainNavigationPages = 0;
let checkedLearningCentrePages = 0;
let learningCentreRecords = 0;
const domainLocaleCoverage = [];
const domainLocaleCoverageByKey = new Map();
for (const locale of locales) {
  for (const [index, id] of categoryIds.entries()) {
    const pagePath = path.join(distRoot, locale, 'knowledge', id, 'index.html');
    const localeDefinition = localeRegistry.find((item) => item.code === locale);
    const coverage = {
      locale,
      domainId: id,
      domainNumber: index + 1,
      route: '/' + locale + '/knowledge/' + id + '/',
      expectedHtmlLang: localeDefinition?.htmlLang ?? 'en',
      expectedDirection: localeDefinition?.direction ?? 'ltr',
      generated: false,
      actualHtmlLang: null,
      actualDirection: null,
      domainNavigation: false,
      navigationIndex: null,
      navigationTotal: null,
      domainSource: false,
      terminologySection: false,
      terminologyRows: 0,
      resourceFilter: false,
      bookFilter: false,
    };
    domainLocaleCoverage.push(coverage);
    domainLocaleCoverageByKey.set(locale + '/' + id, coverage);
    if (!(await exists(pagePath))) continue;
    coverage.generated = true;
    const html = await readFile(pagePath, 'utf8');
    coverage.actualHtmlLang = html.match(/<html\b[^>]*\blang="([^"]+)"/i)?.[1] ?? null;
    coverage.actualDirection = html.match(/<html\b[^>]*\bdir="([^"]+)"/i)?.[1] ?? null;
    if (id === 'courses') {
      const controls = ['data-search', 'data-topic', 'data-provider', 'data-certificate', 'data-access', 'data-format', 'data-reset'];
      const missing = controls.filter((attribute) => !html.includes(attribute));
      if (missing.length) failures.push('Learning-centre controls are missing on ' + locale + ': ' + missing.join(', '));
      const cards = html.match(/<article\b[^>]*\bdata-card\b/g) ?? [];
      learningCentreRecords = Math.max(learningCentreRecords, cards.length);
      if (cards.length < 200) failures.push('Learning centre has fewer than 200 records on ' + locale + ': ' + cards.length);
      const formatStats = html.match(/class="format-stat"/g) ?? [];
      if (formatStats.length !== 4) failures.push('Learning centre does not separate all four resource formats on ' + locale + '.');
      if (!html.includes('docs/domains/29-courses.md')) failures.push('Learning centre is missing its Domain 29 source-document link on ' + locale + '.');
      checkedLearningCentrePages += 1;
    }
    const nav = html.match(/<nav\b[^>]*data-domain-navigation[^>]*>/i)?.[0];
    coverage.domainNavigation = Boolean(nav);
    if (!nav) failures.push('Domain navigation is missing on ' + locale + '/knowledge/' + id + '/.');
    else {
      const current = Number(nav.match(/data-domain-index="(\d+)"/)?.[1] ?? 0);
      const total = Number(nav.match(/data-domain-total="(\d+)"/)?.[1] ?? 0);
      coverage.navigationIndex = current;
      coverage.navigationTotal = total;
      if (current !== index + 1 || total !== categoryIds.length) failures.push('Incorrect domain navigation position on ' + locale + '/knowledge/' + id + '/.');
      const select = html.match(/<select\b[^>]*data-domain-jump[^>]*>([\s\S]*?)<\/select>/i)?.[1] ?? '';
      if ((select.match(/<option\b/g) ?? []).length !== categoryIds.length + 1) failures.push('Domain selector on ' + locale + '/knowledge/' + id + '/ does not list all 35 domains.');
      if (index > 0 && !html.includes('data-domain-prev href="' + basePath + '/' + locale + '/knowledge/' + categoryIds[index - 1] + '/"')) failures.push('Incorrect or missing previous-domain link on ' + locale + '/knowledge/' + id + '/.');
      if (index < categoryIds.length - 1 && !html.includes('data-domain-next href="' + basePath + '/' + locale + '/knowledge/' + categoryIds[index + 1] + '/"')) failures.push('Incorrect or missing next-domain link on ' + locale + '/knowledge/' + id + '/.');
      if (index === 0 && html.includes('data-domain-prev')) failures.push('First domain must not expose a previous-domain link.');
      if (index === categoryIds.length - 1 && html.includes('data-domain-next')) failures.push('Last domain must not expose a next-domain link.');
    }
    checkedDomainNavigationPages += 1;
  }
}
let checkedDomainSourcePages = 0;
for (const locale of locales) {
  for (const [index, id] of categoryIds.entries()) {
    const number = String(index + 1).padStart(2, '0');
    const pagePath = path.join(distRoot, locale, 'knowledge', id, 'index.html');
    if (!(await exists(pagePath))) continue;
    const html = await readFile(pagePath, 'utf8');
    const coverage = domainLocaleCoverageByKey.get(locale + '/' + id);
    coverage.domainSource = html.includes('data-domain-source="' + number + '"');
    if (id === 'courses') {
      coverage.terminologySection = /class="[^"]*\\bterminology-section\\b[^"]*"/.test(html);
      coverage.terminologyRows = (html.match(/class="term-index"/g) ?? []).length;
      coverage.resourceFilter = ['data-search', 'data-topic', 'data-provider', 'data-certificate', 'data-access', 'data-format', 'data-reset'].every((attribute) => html.includes(attribute));
      if (!coverage.domainSource) failures.push('Domain 29 source document is not represented on ' + locale + '/knowledge/courses/.');
      if (!coverage.terminologySection || coverage.terminologyRows < 4) failures.push('Learning centre terminology table is incomplete on ' + locale + '.');
      if (!coverage.resourceFilter) failures.push('Learning centre filters are incomplete on ' + locale + '.');
      checkedDomainSourcePages += 1;
      continue;
    }
    coverage.terminologySection = /class="[^"]*\\bterminology-section\\b[^"]*"/.test(html);
    coverage.terminologyRows = (html.match(/class="term-index"/g) ?? []).length;
    coverage.resourceFilter = html.includes('data-resource-filter=');
    coverage.bookFilter = html.includes('data-book-filter=');
    if (!coverage.domainSource) failures.push('Domain ' + number + ' source document is not represented on ' + locale + '/knowledge/' + id + '/.');
    if (!coverage.terminologySection) failures.push('Domain ' + number + ' is missing its terminology table on ' + locale + '/knowledge/' + id + '/.');
    const terminologyRows = coverage.terminologyRows;
    if (terminologyRows < 4) failures.push('Domain ' + number + ' has fewer than four terminology rows on ' + locale + '/knowledge/' + id + '.');
    if (id !== 'books' && !html.includes('data-resource-filter=')) failures.push('Domain ' + number + ' is missing working resource filters on ' + locale + '/knowledge/' + id + '/.');
    if (id === 'books' && !html.includes('data-book-filter=')) failures.push('Domain ' + number + ' is missing book subject filters on ' + locale + '/knowledge/' + id + '/.');
    checkedDomainSourcePages += 1;
  }
}

async function exists(filePath) {
  try { await access(filePath, constants.F_OK); return true; } catch { return false; }
}
function metaContent(html, key, attributeName) {
  for (const tag of html.match(/<meta\b[^>]*>/gi) ?? []) {
    const attribute = tag.match(new RegExp('\\b' + attributeName + '="([^"]*)"', 'i'))?.[1];
    if (attribute === key) return tag.match(/\bcontent="([^"]*)"/i)?.[1] ?? null;
  }
  return null;
}
function allAttributes(html, name) {
  const expression = new RegExp('\\b' + name + '="([^"]*)"', 'gi');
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
  let relativePath;
  try { relativePath = decodeURIComponent(target.pathname.slice(basePath.length)); }
  catch { failures.push('Invalid percent-encoding in internal URL "' + rawValue + '" in ' + sourceFile); return; }
  let targetPath = path.join(distRoot, relativePath.replace(/^\//, ''));
  if (!relativePath || target.pathname.endsWith('/') || !path.extname(targetPath)) targetPath = path.join(targetPath, 'index.html');
  if (!(await exists(targetPath))) {
    failures.push('Broken internal target "' + rawValue + '" in ' + sourceFile + ' (expected ' + path.relative(projectRoot, targetPath) + ')');
    return;
  }
  if (target.hash && targetPath.endsWith('.html')) {
    let fragment;
    try { fragment = decodeURIComponent(target.hash.slice(1)); }
    catch { failures.push('Invalid URL fragment "' + target.hash + '" in ' + sourceFile); return; }
    const targetHtml = await readFile(targetPath, 'utf8');
    if (!targetHtml.includes('id="' + fragment + '"') && !targetHtml.includes("id='" + fragment + "'") &&
        !targetHtml.includes('name="' + fragment + '"') && !targetHtml.includes("name='" + fragment + "'")) {
      failures.push('Broken internal fragment "' + target.hash + '" in ' + sourceFile + ' (target ' + rawValue + ')');
    }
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

if (!(await exists(distRoot))) { console.error('dist/ does not exist. Run npm run build first.'); process.exit(1); }
for (const page of requiredPages) if (!(await exists(path.join(distRoot, page)))) failures.push('Missing required route: dist/' + page);

let checkedResearchPages = 0;
for (const locale of locales) {
  for (const slug of sectionSlugs) {
    const page = path.join(distRoot, locale, 'research-practice', slug, 'index.html');
    if (!(await exists(page))) continue;
    const html = await readFile(page, 'utf8');
    if (!html.includes('id="rp-search"') || !html.includes('id="rp-category"')) failures.push('Research search and category filters are missing on ' + locale + '/research-practice/' + slug + '/.');
    const renderedRecords = (html.match(/<article\b[^>]*\bdata-rp-record\b/g) ?? []).length;
    if (renderedRecords !== researchRecordCounts.get(slug)) failures.push('Research record count mismatch on ' + locale + '/research-practice/' + slug + '/: expected ' + researchRecordCounts.get(slug) + ', found ' + renderedRecords + '.');
    if (!html.includes('class="rp-related"')) failures.push('Related Phase 01 knowledge links are missing on ' + locale + '/research-practice/' + slug + '/.');
    checkedResearchPages += 1;
  }
}

const sitemapPath = path.join(distRoot, 'sitemap.xml');
if (await exists(sitemapPath)) {
  const sitemap = await readFile(sitemapPath, 'utf8');
  const locations = sitemap.split('<loc>').slice(1).map((entry) => entry.split('</loc>')[0]);
  sitemapLocations = new Set(locations);
  const sitemapEntries = sitemap.split('<url>').slice(1).map((entry) => entry.split('</url>')[0]);
  const expectedUrls = new Set([
    siteOrigin.origin + basePath + '/',
    ...locales.flatMap((locale) => [
      ...sitemapRoutePaths.map((route) => siteOrigin.origin + basePath + '/' + locale + '/' + route),
      ...categoryIds.map((id) => siteOrigin.origin + basePath + '/' + locale + '/knowledge/' + id + '/'),
      ...categoryIds.map((id) => siteOrigin.origin + basePath + '/' + locale + '/community/' + id + '/'),
      ...directoryProfileIds.map((id) => siteOrigin.origin + basePath + '/' + locale + '/directory/' + id + '/'),
      ...directoryCountryCodes.map((code) => siteOrigin.origin + basePath + '/' + locale + '/directory/countries/' + code + '/'),
    ]),
  ]);
  const actualUrls = new Set(locations);
  if (actualUrls.size !== locations.length) failures.push('Sitemap contains duplicate <loc> entries.');
  for (const url of expectedUrls) if (!actualUrls.has(url)) failures.push('Sitemap is missing required route: ' + url);
  for (const url of actualUrls) if (!expectedUrls.has(url)) failures.push('Sitemap contains an unexpected route: ' + url);
  if (sitemapEntries.length !== locations.length) failures.push('Sitemap <url> entry count does not match its <loc> count.');
  if (!sitemap.includes('hreflang="x-default"')) failures.push('Sitemap is missing x-default language alternates.');
  for (const entry of sitemapEntries) {
    const loc = entry.split('<loc>')[1]?.split('</loc>')[0];
    if (!loc) continue;
    const parsedLoc = new URL(loc);
    const routeParts = parsedLoc.pathname.slice(basePath.length).split('/').filter(Boolean);
    const locale = routeParts[0];
    if (!locales.includes(locale)) continue;
    const suffix = routeParts.slice(1).join('/') + (routeParts.length > 1 ? '/' : '');
    for (const alternateLocale of locales) {
      const language = alternateLocale === 'zh-cn' ? 'zh-CN' : alternateLocale;
      const expectedHref = siteOrigin.origin + basePath + '/' + alternateLocale + '/' + suffix;
      if (!entry.includes('hreflang="' + language + '" href="' + expectedHref + '"')) {
        failures.push('Sitemap entry is missing or misdirects hreflang ' + language + ' for ' + loc);
      }
    }
    const expectedDefault = siteOrigin.origin + basePath + '/en/' + suffix;
    if (!entry.includes('hreflang="x-default" href="' + expectedDefault + '"')) {
      failures.push('Sitemap entry has an incorrect x-default target for ' + loc);
    }
  }
  for (const url of locations) {
    try {
      const parsed = new URL(url);
      if (parsed.origin !== siteOrigin.origin || !parsed.pathname.startsWith(basePath + '/')) {
        failures.push('Sitemap contains a URL outside the canonical site: ' + url);
        continue;
      }
      const relative = decodeURIComponent(parsed.pathname.slice(basePath.length)).replace(/^\//, '');
      const target = path.join(distRoot, relative, 'index.html');
      if (!(await exists(target))) failures.push('Sitemap URL has no generated page: ' + url);
    } catch {
      failures.push('Sitemap contains an invalid URL: ' + url);
    }
  }
  for (const locale of locales) if (!locations.some((url) => url.includes('/' + locale + '/'))) failures.push('Sitemap is missing locale: ' + locale);
}
const faviconPath = path.join(distRoot, 'favicon.svg');
if (!(await exists(faviconPath))) failures.push('Missing generated SVG favicon: dist/favicon.svg');
else {
  const favicon = await readFile(faviconPath, 'utf8');
  if (!/<svg\b/i.test(favicon) || !/viewBox=/.test(favicon)) failures.push('Generated favicon is not a valid SVG document.');
}
const socialPreviewPath = path.join(distRoot, 'social-preview.png');
if (!(await exists(socialPreviewPath))) failures.push('Missing generated social preview: dist/social-preview.png');
else {
  const png = await readFile(socialPreviewPath);
  const isPng = png.length >= 24 && png.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]));
  if (!isPng) failures.push('Social preview is not a valid PNG.');
  else {
    const width = png.readUInt32BE(16);
    const height = png.readUInt32BE(20);
    if (width !== 1200 || height !== 630) failures.push('Social preview dimensions must be 1200x630; found ' + width + 'x' + height + '.');
    if (png.length >= 1_000_000) failures.push('Social preview must remain below GitHub\'s 1 MB upload limit.');
  }
}
const htmlFiles = (await walk(distRoot)).filter((file) => file.endsWith('.html'));
for (const filePath of htmlFiles) {
  const html = await readFile(filePath, 'utf8');
  const relative = path.relative(distRoot, filePath);
  const routeLocale = locales.includes(relative.split(path.sep)[0]) ? relative.split(path.sep)[0] : 'en';
  const localeDefinition = localeRegistry.find((locale) => locale.code === routeLocale);
  const expectedHtmlLang = localeDefinition?.htmlLang ?? 'en';
  const htmlLang = html.match(/<html\b[^>]*\blang="([^"]+)"/i)?.[1];
  const htmlDir = html.match(/<html\b[^>]*\bdir="([^"]+)"/i)?.[1];
  const expectedDir = localeDefinition?.direction ?? 'ltr';
  if (htmlLang !== expectedHtmlLang) failures.push('Incorrect HTML language tag in ' + relative + ': expected ' + expectedHtmlLang + ', found ' + (htmlLang ?? '(missing)') + '.');
  if (htmlDir !== expectedDir) failures.push('Incorrect document direction in ' + relative + ': expected ' + expectedDir + ', found ' + (htmlDir ?? '(missing)') + '.');
  if (relative.endsWith(path.join('knowledge', 'aml-kyc', 'field-guide', 'index.html')) && !html.includes(amlFieldGuideTitles[routeLocale])) failures.push('AML/KYC field-guide heading is not localized for ' + routeLocale + ' in ' + relative + '.');
  const localizedDomainMatch = relative.replaceAll(path.sep, '/').match(/^(fa|ar|zh-cn|es|hi|fr)\/knowledge\/([^/]+)\/index\.html$/);
  if (localizedDomainMatch && localizedDomainMatch[2] !== 'books' && categoryIds.includes(localizedDomainMatch[2])) {
    const link = html.match(/<a\b[^>]*class="[^"]*\bauto-translate-link\b[^"]*"[^>]*href="([^"]+)"/i)?.[1]?.replace(/&amp;/g, '&');
    if (!link) failures.push('Missing English-source translation link in ' + relative + '.');
    else {
      try {
        const translation = new URL(link);
        const source = new URL(translation.searchParams.get('u') ?? '');
        const expectedPath = basePath + '/en/knowledge/' + localizedDomainMatch[2] + '/';
        if (translation.hostname !== 'translate.google.com' || translation.searchParams.get('sl') !== 'en' ||
            translation.searchParams.get('tl') !== localizedDomainMatch[1] ||
            source.origin !== siteOrigin.origin || source.pathname !== expectedPath) {
          failures.push('Incorrect machine-translation source or target locale in ' + relative + '.');
        }
      } catch {
        failures.push('Malformed machine-translation URL in ' + relative + '.');
      }
    }
  }
  const h1Count = (html.match(/<h1\b/gi) ?? []).length;
  if (h1Count !== 1) failures.push('Expected exactly one h1 in ' + relative + '; found ' + h1Count + '.');
  const title = html.match(/<title>\s*[^<]+\s*<\/title>/i);
  if (!title) failures.push('Missing title in ' + relative);
  const description = metaContent(html, 'description', 'name');
  const canonical = html.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"[^>]*>/i)?.[1];
  const robots = metaContent(html, 'robots', 'name') ?? '';
  const isNoindex = /\bnoindex\b/i.test(robots);
  const canonicalIsLocal = canonical?.startsWith(siteOrigin.origin + basePath + '/');
  if (canonicalIsLocal && relative !== '404.html') {
    if (isNoindex && sitemapLocations.has(canonical)) failures.push('Noindex page must not appear in sitemap: ' + canonical);
    if (!isNoindex && !sitemapLocations.has(canonical)) failures.push('Indexable canonical page is missing from sitemap: ' + canonical);
  }
  if (relative === '404.html') {
    if (canonical !== 'https://saeedvarvaee.github.io/awesome-banking/404.html') failures.push('404 fallback must use its real static-file canonical URL.');
    if (!/\bnoindex\b/i.test(metaContent(html, 'robots', 'name') ?? '')) failures.push('404 fallback must be excluded from search indexing.');
  }
  const ogTitle = metaContent(html, 'og:title', 'property');
  const ogDescription = metaContent(html, 'og:description', 'property');
  const ogUrl = metaContent(html, 'og:url', 'property');
  const twitterCard = metaContent(html, 'twitter:card', 'name');
  const ogImage = metaContent(html, 'og:image', 'property');
  const twitterImage = metaContent(html, 'twitter:image', 'name');
  const alternates = [...html.matchAll(/<link\b[^>]*rel="alternate"[^>]*hreflang="([^"]+)"[^>]*>/gi)].map((match) => match[1]);
  const jsonLd = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  if (!description) failures.push('Missing meta description in ' + relative);
  if (!canonical) failures.push('Missing canonical URL in ' + relative);
  if (!ogTitle || !ogDescription || !ogUrl) failures.push('Incomplete Open Graph metadata in ' + relative);
  if (twitterCard !== 'summary_large_image' || !ogImage || !twitterImage || ogImage !== twitterImage) failures.push('Missing or inconsistent large social preview metadata in ' + relative);
  if (ogImage && !ogImage.endsWith('/awesome-banking/social-preview.png')) failures.push('Unexpected social preview URL in ' + relative);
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
  for (const attribute of ['src', 'poster', 'action', 'data-fallback-src']) {
    for (const value of allAttributes(html, attribute)) {
      if (!value || /^(data:|blob:)/i.test(value)) continue;
      await resolveLocalTarget(value, relative);
    }
  }
  for (const srcset of allAttributes(html, 'srcset')) {
    for (const candidate of srcset.split(',')) {
      const value = candidate.trim().split(/\s+/)[0];
      if (value && !/^(data:|blob:)/i.test(value)) await resolveLocalTarget(value, relative);
    }
  }
}
const domainLocaleCoverageReport = {
  schemaVersion: 1,
  repository: 'saeedvarvaee/awesome-banking',
  commit: process.env.GITHUB_SHA ?? null,
  basePath,
  expectedDomains: categoryIds.length,
  expectedLocales: locales.length,
  expectedCombinations: categoryIds.length * locales.length,
  generatedCombinations: domainLocaleCoverage.filter((item) => item.generated).length,
  completeCombinations: domainLocaleCoverage.filter((item) =>
    item.generated &&
    item.actualHtmlLang === item.expectedHtmlLang &&
    item.actualDirection === item.expectedDirection &&
    item.domainNavigation &&
    item.navigationIndex === item.domainNumber &&
    item.navigationTotal === categoryIds.length &&
    item.domainSource &&
    item.terminologySection &&
    item.terminologyRows >= 4 &&
    (item.domainId === 'books' ? item.bookFilter : item.resourceFilter)
  ).length,
  summaryByLocale: locales.map((locale) => {
    const entries = domainLocaleCoverage.filter((item) => item.locale === locale);
    return {
      locale,
      expected: entries.length,
      generated: entries.filter((item) => item.generated).length,
      complete: entries.filter((item) =>
        item.generated &&
        item.actualHtmlLang === item.expectedHtmlLang &&
        item.actualDirection === item.expectedDirection &&
        item.domainNavigation &&
        item.navigationIndex === item.domainNumber &&
        item.navigationTotal === categoryIds.length &&
        item.domainSource &&
        item.terminologySection &&
        item.terminologyRows >= 4 &&
        (item.domainId === 'books' ? item.bookFilter : item.resourceFilter)
      ).length,
    };
  }),
  entries: domainLocaleCoverage,
};
domainLocaleCoverageReport.status =
  domainLocaleCoverageReport.completeCombinations === domainLocaleCoverageReport.expectedCombinations
    ? 'complete'
    : 'incomplete';
await mkdir(path.join(projectRoot, 'reports'), { recursive: true });
await writeFile(
  path.join(projectRoot, 'reports', 'domain-locale-coverage.json'),
  JSON.stringify(domainLocaleCoverageReport, null, 2) + '\n',
  'utf8',
);

if (failures.length) {
  console.error('Site output validation failed with ' + failures.length + ' issue(s):');
  for (const failure of failures) console.error('- ' + failure);
  process.exit(1);
}
console.log('Research & Practice integrity passed: ' + sectionSlugs.length + ' sections, ' + researchIds.length + ' records, ' + researchSourceCount + ' source references and ' + checkedResearchPages + ' localized research pages with filters and related links.');
console.log('Site output validation passed: ' + requiredPages.length + ' required routes, ' + htmlFiles.length + ' HTML documents, ' + checkedLinks + ' local URL references, ' + checkedDomainSourcePages + ' domain-source pages, ' + checkedDomainNavigationPages + ' domain-navigation pages, and SEO metadata on ' + checkedSeoDocuments + ' pages checked; ' + checkedLearningCentrePages + ' learning-centre pages with ' + learningCentreRecords + ' records per locale validated.');
