import { readFile, readdir, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadLocaleRegistry } from './lib/locale-registry.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
const fail = (message) => failures.push(message);
const read = (relative) => readFile(path.join(root, relative), 'utf8');

const [knowledge, categoryLocales, guides, domainPage, locales] = await Promise.all([
  read('src/data/knowledge.ts'),
  read('src/data/category-locales.ts'),
  read('src/data/category-guides.ts'),
  read('src/pages/[locale]/knowledge/[slug].astro'),
  loadLocaleRegistry(),
]);

const categoryBlock = knowledge.match(/export const categories: BankingCategory\\[\\] = \\[([\\s\\S]*?)\\n\\];/)?.[1] ?? '';
const ids = [...categoryBlock.matchAll(/\\{\\s*id:\\s*'([^']+)'/g)].map((match) => match[1]);
if (ids.length !== 35) fail('Expected 35 canonical knowledge domains; found ' + ids.length + '.');
if (new Set(ids).size !== ids.length) fail('Canonical knowledge domain IDs must be unique.');

const localizedBlock = categoryLocales.match(/const ids = \\[([\\s\\S]*?)\\] as const;/)?.[1] ?? '';
const localizedIds = [...localizedBlock.matchAll(/'([^']+)'/g)].map((match) => match[1]);
if (ids.length !== localizedIds.length || ids.some((id, index) => id !== localizedIds[index])) {
  fail('Localized category IDs must match the canonical 35-domain order.');
}

const guideIds = [...guides.matchAll(/^  '([^']+)': \\{/gm)].map((match) => match[1]);
const dedicatedIds = new Set(['books', 'courses', 'media', 'associations', 'careers', 'glossaries']);
const expectedGuideIds = ids.filter((id) => !dedicatedIds.has(id));
if (guideIds.length !== expectedGuideIds.length || expectedGuideIds.some((id) => !guideIds.includes(id))) {
  fail('Every domain must have either a structured field guide or an explicitly declared dedicated content strategy. Structured guides: ' + expectedGuideIds.length + '; found ' + guideIds.length + '.');
}
for (const id of dedicatedIds) {
  if (!ids.includes(id)) fail('Dedicated content strategy references an unknown domain: ' + id + '.');
}

const domainDirectory = path.join(root, 'docs', 'domains');
const files = (await readdir(domainDirectory)).filter((name) => /^\\d{2}-.+\\.md$/.test(name)).sort();
if (files.length !== 35) fail('Expected 35 numbered domain source documents; found ' + files.length + '.');

for (let index = 0; index < ids.length; index += 1) {
  const number = String(index + 1).padStart(2, '0');
  const expected = number + '-' + ids[index] + '.md';
  if (files[index] !== expected) {
    fail('Domain ' + number + ' document mismatch: expected ' + expected + ', found ' + (files[index] ?? '(missing)') + '.');
    continue;
  }
  const content = await readFile(path.join(domainDirectory, expected), 'utf8');
  if (content.trim().length < 1000) fail(expected + ' is too short to function as a substantive domain reference.');
  if (!new RegExp('^#{1,2}\\s+' + number + '\\\\.\\s+', 'm').test(content)) {
    fail(expected + ' must contain its matching numbered domain heading.');
  }
  if (!content.includes('GOOGLE_TRANSLATE:START') || !content.includes('English source remains authoritative')) {
    fail(expected + ' must disclose that the English source is authoritative for machine translation.');
  }
}

const requiredPageContracts = [
  ['localized category titles', 'localizedCategoryTitle'],
  ['localized category descriptions', 'localizedCategoryDescription'],
  ['localized topic summaries', 'localizedCategoryTopics'],
  ['localized resource titles and descriptions', 'localizedResourceTitle'],
  ['related resource filtering', 'resources.filter((resource) => resource.categories.includes(category.id))'],
  ['domain-document discovery', "import.meta.glob('../../../../docs/domains/*.md'"],
  ['structured field-guide lookup', 'categoryGuides[category.id]'],
  ['dedicated careers rendering', "category.id === 'careers'"],
  ['dedicated glossary rendering', "category.id === 'glossaries'"],
  ['dedicated open-source rendering', "category.id === 'open-source'"],
];
for (const [label, marker] of requiredPageContracts) {
  if (!domainPage.includes(marker)) fail('Knowledge domain page is missing its ' + label + ' contract.');
}

const localeCodes = locales.map((locale) => locale.code);
const expectedLocales = ['en', 'fa', 'ar', 'zh-cn', 'es', 'hi', 'fr'];
if (localeCodes.length !== expectedLocales.length || expectedLocales.some((code) => !localeCodes.includes(code))) {
  fail('Domain experience must preserve all seven supported locales: ' + expectedLocales.join(', ') + '.');
}
for (const id of ['books', 'courses']) {
  const route = id === 'books' ? 'src/pages/[locale]/knowledge/books/index.astro' : 'src/pages/[locale]/knowledge/courses/index.astro';
  try { await access(path.join(root, route)); }
  catch { fail('Dedicated ' + id + ' route is missing: ' + route + '.'); }
}
if (!domainPage.includes("!['books', 'courses'].includes(category.id)")) {
  fail('Books and courses must remain excluded from generic slug generation to prevent duplicate routes.');
}

if (failures.length) {
  console.error('DS-05 domain experience contract failed with ' + failures.length + ' issue(s):');
  for (const failure of failures) console.error('- ' + failure);
  process.exit(1);
}

console.log('DS-05 domain experience contract passed: 35 canonical domains, 35 ordered source documents, 29 structured field guides, 6 dedicated content strategies, seven locales, localized resource contracts and duplicate-route safeguards.');
