import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/data/knowledge.ts', import.meta.url), 'utf8');
const categoryBlock = source.split('export const categories: BankingCategory[] = [')[1]?.split('];')[0] ?? '';
const resourceBlock = source.split('export const resources: BankingResource[] = [')[1]?.split('];')[0] ?? '';
const failures = [];
const categoryIds = [...categoryBlock.matchAll(/\{ id: '([^']+)', title:/g)].map((match) => match[1]);
const resourcePattern = /\{ id: '([^']+)', title: '([^']+)', publisher: '([^']+)', url: '([^']+)', type: '(institution|standard|research|data|tool|learning)', description: '([^']+)', categories: \[([^\]]*)\], language: '(en|multilingual)', access: '(open|mixed)' \}/g;
const resources = [...resourceBlock.matchAll(resourcePattern)].map((match) => ({
  id: match[1], title: match[2], publisher: match[3], url: match[4],
  type: match[5], description: match[6],
  categories: [...match[7].matchAll(/'([^']+)'/g)].map((item) => item[1]),
}));
if (!categoryBlock || !resourceBlock) failures.push('Could not locate category or resource registry.');
if (categoryIds.length !== 35) failures.push('Expected 35 banking categories; found ' + categoryIds.length + '.');
if (resources.length < 60) failures.push('Expected at least 60 structured resources; found ' + resources.length + '.');
const unique = (values, label) => {
  const duplicates = values.filter((value, index) => values.indexOf(value) !== index);
  for (const value of [...new Set(duplicates)]) failures.push('Duplicate ' + label + ': ' + value);
};
unique(categoryIds, 'category id');
unique(resources.map((resource) => resource.id), 'resource id');
unique(resources.map((resource) => resource.url), 'resource URL');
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
