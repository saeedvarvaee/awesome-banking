import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/data/knowledge.ts', import.meta.url), 'utf8');
const categoryLocaleSource = await readFile(new URL('../src/data/category-locales.ts', import.meta.url), 'utf8');
const guideSource = await readFile(new URL('../src/data/category-guides.ts', import.meta.url), 'utf8');
const resourceLocaleSource = await readFile(new URL('../src/data/resource-locales.ts', import.meta.url), 'utf8');
const categoryBlock = source.split('export const categories: BankingCategory[] = [')[1]?.split('];')[0] ?? '';
const resourceBlock = source.split('export const resources: BankingResource[] = [')[1]?.split('];')[0] ?? '';
const failures = [];
const categoryIds = [...categoryBlock.matchAll(/\{ id: '([^']+)', title:/g)].map((match) => match[1]);
const editorialReviewDates = [...source.matchAll(/lastEditorialReview: '([^']+)'/g)].map((match) => match[1]);
for (const date of editorialReviewDates) if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) failures.push('Invalid editorial review date: ' + date + '. Use YYYY-MM-DD.');

const resourcePattern = /\{ id: '([^']+)', title: '([^']+)', publisher: '([^']+)', url: '([^']+)', type: '(institution|standard|research|data|tool|learning)', description: '([^']+)', categories: \[([^\]]*)\], language: '(en|multilingual)', access: '(open|mixed)' \}/g;
const resources = [...resourceBlock.matchAll(resourcePattern)].map((match) => ({
  id: match[1], title: match[2], publisher: match[3], url: match[4],
  type: match[5], description: match[6],
  categories: [...match[7].matchAll(/'([^']+)'/g)].map((item) => item[1]),
}));
if (!categoryBlock || !resourceBlock) failures.push('Could not locate category or resource registry.');
if (categoryIds.length !== 35) failures.push('Expected 35 banking categories; found ' + categoryIds.length + '.');
const localizedIdBlock = categoryLocaleSource.match(/const ids = \[([\s\S]*?)\] as const;/)?.[1] ?? '';
const localizedIds = [...localizedIdBlock.matchAll(/'([^']+)'/g)].map((match) => match[1]);
if (localizedIds.length !== categoryIds.length || categoryIds.some((id) => !localizedIds.includes(id))) failures.push('Localized category registry does not match the 35 canonical category IDs.');
const localizedArrays = [...categoryLocaleSource.matchAll(/(titles|descriptions): \[([\s\S]*?)\n    \],/g)];
if (localizedArrays.length !== 12) failures.push('Expected title and description arrays for six non-English locales; found ' + localizedArrays.length + '.');
for (const match of localizedArrays) {
  const count = [...match[2].matchAll(/'[^'\n]*'/g)].length;
  if (count !== categoryIds.length) failures.push('Localized ' + match[1] + ' array has ' + count + ' entries; expected ' + categoryIds.length + '.');
}
const guideIds = [...guideSource.matchAll(/^  (?:'([^']+)'|([a-z0-9-]+)): \{/gm)].map((match) => match[1] ?? match[2]);
if (guideIds.length !== categoryIds.length || categoryIds.some((id) => !guideIds.includes(id))) failures.push('Practical field-guide coverage must match all 35 categories.');
const localizedResourceBlocks = [...resourceLocaleSource.matchAll(/^  (?:'([^']+)'|([a-z0-9-]+)): \{([\s\S]*?)\n  \},/gm)];
if (localizedResourceBlocks.length !== resources.length) failures.push('Expected localized summaries for all ' + resources.length + ' resources; found ' + localizedResourceBlocks.length + '.');
const localizedResourceIds = localizedResourceBlocks.map((match) => match[1] ?? match[2]);
for (const match of localizedResourceBlocks) for (const locale of ['fa', 'ar', 'zh-cn', 'es', 'hi', 'fr']) {
  const id = match[1] ?? match[2];
  const block = match[3];
  if (!new RegExp("^    (?:'" + locale + "'|" + locale.replace('-', '\\-') + "):", 'm').test(block)) failures.push('Missing ' + locale + ' resource summary for ' + id + '.');
}
if (resources.length < 60) failures.push('Expected at least 60 structured resources; found ' + resources.length + '.');
const unique = (values, label) => {
  const duplicates = values.filter((value, index) => values.indexOf(value) !== index);
  for (const value of [...new Set(duplicates)]) failures.push('Duplicate ' + label + ': ' + value);
};
unique(categoryIds, 'category id');
unique(resources.map((resource) => resource.id), 'resource id');
unique(resources.map((resource) => resource.url), 'resource URL');
unique(localizedResourceIds, 'localized resource id');
for (const resource of resources) if (!localizedResourceIds.includes(resource.id)) failures.push('Missing localized resource summary: ' + resource.id);
const categorySet = new Set(categoryIds);
for (const resource of resources) {
  if (!resource.title.trim() || !resource.publisher.trim()) failures.push('Missing title or publisher: ' + resource.id);
  if (resource.description.trim().length < 45) failures.push('Description is too short: ' + resource.id);
  if (!/^https:\/\//.test(resource.url)) failures.push('Resource URL must use HTTPS: ' + resource.id);
  if (!resource.categories.length) failures.push('Resource has no category: ' + resource.id);
  for (const category of resource.categories) if (!categorySet.has(category)) failures.push('Unknown category "' + category + '" in ' + resource.id);
}
if (failures.length) {
  console.error('Resource registry validation failed:');
  for (const failure of failures) console.error('- ' + failure);
  process.exit(1);
}
console.log('Resource registry validation passed: ' + categoryIds.length + ' categories and ' + resources.length + ' resources; IDs, URLs, descriptions and category references checked.');
