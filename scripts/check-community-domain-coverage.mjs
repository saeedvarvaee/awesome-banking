import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (relativePath) => readFile(path.join(root, relativePath), 'utf8');
const failures = [];

const [knowledge, community, categoryLocales, page, localeSource, domainPage, sitemap] = await Promise.all([
  read('src/data/knowledge.ts'),
  read('src/data/community.ts'),
  read('src/data/category-locales.ts'),
  read('src/pages/[locale]/community/index.astro'),
  read('src/data/locales.ts'),
  read('src/pages/[locale]/community/[domain].astro'),
  read('src/pages/sitemap.xml.ts'),
]);

const categoryBlock = knowledge.match(/export const categories: BankingCategory\[\] = \[([\s\S]*?)\n\];/)?.[1] ?? '';
const canonicalIds = [...categoryBlock.matchAll(/\{\s*id:\s*'([^']+)'/g)].map((match) => match[1]);

if (canonicalIds.length !== 35) {
  failures.push('Expected exactly 35 canonical categories from src/data/knowledge.ts; found ' + canonicalIds.length + '.');
}
if (new Set(canonicalIds).size !== canonicalIds.length) {
  failures.push('Canonical category IDs must be unique.');
}
const regionBlock = community.match(/export const communityRegions = \[([\s\S]*?)\n\] as const;/)?.[1] ?? '';
const regionRecords = [...regionBlock.matchAll(/\{ id: '([^']+)', names: \{([^}]+)\} \}/g)];
if (regionRecords.length !== 7) {
  failures.push('Expected seven regional discovery frameworks; found ' + regionRecords.length + '.');
}
for (const [, regionId, names] of regionRecords) {
  for (const locale of ['en', 'fa', 'ar', 'zh-cn', 'es', 'hi', 'fr']) {
    const key = locale === 'zh-cn' ? "'zh-cn':" : locale + ':';
    if (!names.includes(key)) {
      failures.push('Region ' + regionId + ' is missing localized name for ' + locale + '.');
    }
  }
}

if (!community.includes("import { categories } from './knowledge'")) {
  failures.push('Community must import the canonical categories export.');
}
if (!community.includes('return categories.map((category, index) =>')) {
  failures.push('Community domain projection must be derived from the canonical categories array.');
}
if (!community.includes('localizedCategoryTitle(category, locale)') ||
    !community.includes('localizedCategoryDescription(category, locale)') ||
    !community.includes('localizedCategoryTopics(category, locale)')) {
  failures.push('Community must use the shared localized category title, description and topic helpers.');
}
if (!community.includes('export const getCommunityResearchThemes = getCommunityDomains')) {
  failures.push('Research themes must share the canonical domain identity and ordering.');
}
const eventSourceBlock = community.match(/export const communityEventSources = \[([\\s\\S]*?)\\n\\] as const;/)?.[1] ?? '';
const eventSourceRecords = [...eventSourceBlock.matchAll(/\\{ id: '([^']+)', name: '([^']+)', scope: '(public|mixed)', url: '(https:\\/\\/[^']+)' \\}/g)];
const eventSourceIds = eventSourceRecords.map((match) => match[1]);
if (eventSourceRecords.length < 8) {
  failures.push('At least eight reviewed official event-discovery sources are required.');
}
if (new Set(eventSourceIds).size !== eventSourceIds.length) {
  failures.push('Official event-discovery source IDs must be unique.');
}
if (eventSourceRecords.some((match) => !match[4].startsWith('https://'))) {
  failures.push('Official event-discovery sources must use HTTPS URLs.');
}
if (!page.includes('communityEventSources.map((source)') ||
    !page.includes('target="_blank" rel="noopener noreferrer"')) {
  failures.push('Official event sources must be rendered as safe external links.');
}
const eventCopyBlock = page.match(/const eventSourceCopy = \\{([\\s\\S]*?)\\n\\}\\[locale\\];/)?.[1] ?? '';
const eventCopyLocales = [...eventCopyBlock.matchAll(/^\\s*['"]?([a-z-]+)['"]?\\s*:/gm)].map((match) => match[1]);
for (const locale of [...localeSource.matchAll(/code:\\s*'([^']+)'/g)].map((match) => match[1])) {
  if (!eventCopyLocales.includes(locale)) failures.push('Event source labels are missing locale: ' + locale + '.');
}
if (!categoryLocales.includes('export function localizedCategoryTitle') ||
    !categoryLocales.includes('export function localizedCategoryDescription') ||
    !categoryLocales.includes('export function localizedCategoryTopics')) {
  failures.push('Shared category localization helpers are missing.');
}
if (!page.includes('const topics = getCommunityDomains(locale);') ||
    !page.includes('const researchThemes = getCommunityResearchThemes(locale);')) {
  failures.push('The Community route must render both catalogues from canonical domain projections.');
}
if (!page.includes("import.meta.env.BASE_URL + locale + '/community/'")) {
  failures.push('Community domain cards must link to their dedicated community spaces.');
}
if (!domainPage.includes('params: { locale: locale.code, domain: category.id }') ||
    !domainPage.includes('localizedCategoryTitle(category, locale)') ||
    !domainPage.includes('localizedCategoryDescription(category, locale)')) {
  failures.push('Dedicated domain spaces must be generated from canonical categories with localized content.');
}
if (!sitemap.includes("categories.map((category) => base + '/' + locale.code + '/community/' + category.id + '/')")) {
  failures.push('Dedicated Community domain routes must be included in the multilingual sitemap.');
}
if (!page.includes('data-community-search') || !page.includes('data-community-filter-item')) {
  failures.push('The public domain and research catalogues must expose the accessible search/filter hooks.');
}
if (!page.includes('.replace(/[يى]/g, \'ی\')') ||
    !page.includes('.replace(/ك/g, \'ک\')')) {
  failures.push('Search normalization must cover common Persian/Arabic character variants.');
}

const localeCodes = [...localeSource.matchAll(/code:\s*'([^']+)'/g)].map((match) => match[1]);
const searchBlock = page.match(/const searchCopy = \{([\s\S]*?)\n\}\[locale\];/)?.[1] ?? '';
const searchLocales = [...searchBlock.matchAll(/^\s*['"]?([a-z-]+)['"]?\s*:/gm)].map((match) => match[1]);
for (const locale of localeCodes) {
  if (!searchLocales.includes(locale)) failures.push('Community search copy is missing locale: ' + locale + '.');
}
for (const locale of ['fa', 'ar']) {
  if (!localeCodes.includes(locale)) failures.push('Expected RTL locale ' + locale + ' in the canonical locale registry.');
}

if (failures.length) {
  console.error('Community domain coverage check failed:');
  for (const failure of failures) console.error('- ' + failure);
  process.exitCode = 1;
} else {
  console.log('Community domain coverage check passed: 35 canonical domain IDs, shared research taxonomy, localized helpers, seven search locales and base-path-safe links.');
}
