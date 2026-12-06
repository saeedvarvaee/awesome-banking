import { readFile } from 'node:fs/promises';

const [guide, knowledge, categoryGuides, resourceLocales, generated, readme] = await Promise.all([
  readFile('docs/domains/32-careers.md', 'utf8'),
  readFile('src/data/knowledge.ts', 'utf8'),
  readFile('src/data/category-guides.ts', 'utf8'),
  readFile('src/data/resource-locales.ts', 'utf8'),
  readFile('src/data/topic-locales.generated.json', 'utf8').then(JSON.parse),
  readFile('README.md', 'utf8'),
]);
const failures = [];
const locales = ['fa', 'ar', 'zh-cn', 'es', 'hi', 'fr'];
const ids = [...knowledge.matchAll(/["']id["']\s*:\s*["'](career-[^"']+)["']/g)].map(match => match[1]);
const uniqueIds = [...new Set(ids)];
if (uniqueIds.length !== 24) failures.push('Expected 24 curated career resource records, found ' + uniqueIds.length + '.');
if (new Set(ids).size !== ids.length) failures.push('Duplicate career resource IDs found.');
for (const id of uniqueIds) {
  if (!resourceLocales.includes("'" + id + "': {")) failures.push('Missing localized summary record for ' + id + '.');
  for (const locale of locales) {
    const blockStart = resourceLocales.indexOf("'" + id + "': {");
    const blockEnd = resourceLocales.indexOf('\n  },', blockStart);
    const block = blockStart >= 0 && blockEnd > blockStart ? resourceLocales.slice(blockStart, blockEnd) : '';
    if (!block.includes("'" + locale + "':")) failures.push('Missing ' + locale + ' summary for ' + id + '.');
    if (!generated.resourceTitles?.[locale]?.[id]) failures.push('Missing canonical display title for ' + id + '/' + locale + '.');
  }
}
if (generated.sourceResourceCount !== 697) failures.push('Generated localization resource count should be 697.');
if (uniqueIds.length && !categoryGuides.includes('learningSequence:')) failures.push('Career learning sequence is missing.');
if (!categoryGuides.includes('learningResources:') || !categoryGuides.includes('practicalExercises:')) failures.push('Career learning resources or practical exercises are missing.');
if (!guide.includes('Employer listings do not imply an active vacancy')) failures.push('Career guide vacancy-status disclaimer is missing.');
if (!guide.includes('Verify every opening')) failures.push('Career guide verification disclaimer is missing.');
if (!readme.includes('docs/domains/32-careers.md')) failures.push('English README does not index Domain 32.');
if ((guide.match(/https:\/\/translate\.google\.com\/translate\?sl=en&tl=/g) ?? []).length !== 7) failures.push('Career guide must expose seven explicit English-source translation targets.');
if (/\p{Extended_Pictographic}/u.test(guide)) failures.push('Career guide contains emoji icons; remove decorative symbols from the reference document.');

if (failures.length) {
  console.error(failures.map(item => 'FAIL ' + item).join('\n'));
  process.exit(1);
}
console.log('Career directory integrity passed: 24 resources, 144 localized summaries, canonical titles, learning framework, editorial caveats and seven translation targets verified.');
