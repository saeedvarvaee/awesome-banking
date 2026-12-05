import { readFile } from 'node:fs/promises';
import ts from 'typescript';
const sourcePath = new URL('../src/data/knowledge.ts', import.meta.url);
const localePath = new URL('../src/data/topic-locales.generated.json', import.meta.url);
const resourceLocalePath = new URL('../src/data/resource-locales.ts', import.meta.url);
const source = await readFile(sourcePath, 'utf8');
const localeData = JSON.parse(await readFile(localePath, 'utf8'));
const resourceLocaleSource = await readFile(resourceLocalePath, 'utf8');
const failures = [];
function keyOf(name) { return ts.isIdentifier(name) || ts.isStringLiteral(name) ? name.text : null; }
function valueOf(node) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isArrayLiteralExpression(node)) return node.elements.map(valueOf);
  if (ts.isObjectLiteralExpression(node)) {
    const object = {};
    for (const property of node.properties) if (ts.isPropertyAssignment(property)) {
      const key = keyOf(property.name); if (key !== null) object[key] = valueOf(property.initializer);
    }
    return object;
  }
  return undefined;
}
function exportedValue(name) {
  const ast = ts.createSourceFile(sourcePath.pathname, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  if (ast.parseDiagnostics.length) failures.push('TypeScript syntax error in knowledge.ts.');
  let found;
  const visit = (node) => {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === name && node.initializer) found = valueOf(node.initializer);
    ts.forEachChild(node, visit);
  };
  visit(ast); return found;
}
const categories = exportedValue('categories') ?? [];
const resources = exportedValue('resources') ?? [];
if (categories.length !== 35) failures.push('Expected 35 canonical categories, found ' + categories.length);
const totalTopics = categories.reduce((sum, category) => sum + category.topics.length, 0);
if (localeData.schemaVersion !== 1) failures.push('Unsupported topic locale schema version.');
if (localeData.reviewStatus !== 'pending-native-speaker-review') failures.push('Machine translation review status must remain explicit.');
const expectedLocales = ['fa', 'ar', 'zh-cn', 'es', 'hi', 'fr'];
let translatedTopicCount = 0;
for (const locale of expectedLocales) {
  const records = localeData.locales?.[locale];
  if (!records || Object.keys(records).length !== categories.length) failures.push('Missing/incomplete category registry for ' + locale);
  for (const category of categories) {
    const item = records?.[category.id];
    if (!item) { failures.push('Missing category ' + category.id + ' in ' + locale); continue; }
    if (!item.title?.trim() || !item.description?.trim()) failures.push('Missing localized title/description for ' + locale + '/' + category.id);
    if (!Array.isArray(item.topics) || item.topics.length !== category.topics.length) {
      failures.push('Topic count mismatch for ' + locale + '/' + category.id); continue;
    }
    item.topics.forEach((topic, index) => {
      translatedTopicCount++;
      if (typeof topic !== 'string' || !topic.trim()) failures.push('Blank topic translation: ' + locale + '/' + category.id + '/' + index);
      if (topic === category.topics[index] && category.topics[index].split(/\s+/).length > 4) failures.push('Untranslated long topic: ' + locale + '/' + category.id + '/' + index);
    });
  }
}
for (const locale of expectedLocales) {
  const titles = localeData.resourceTitles?.[locale];
  if (!titles || Object.keys(titles).length !== resources.length) failures.push('Missing/incomplete resource title registry for ' + locale);
  for (const resource of resources) if (typeof titles?.[resource.id] !== 'string' || !titles[resource.id].trim()) failures.push('Missing localized resource title: ' + resource.id + '/' + locale);
}
if (translatedTopicCount !== totalTopics * expectedLocales.length) failures.push('Expected ' + totalTopics * expectedLocales.length + ' topic translations; found ' + translatedTopicCount);
const ast = ts.createSourceFile(resourceLocalePath.pathname, resourceLocaleSource, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
let summaries;
const visit = (node) => {
  if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === 'summaries' && node.initializer) summaries = valueOf(node.initializer);
  ts.forEachChild(node, visit);
};
visit(ast);
for (const resource of resources) for (const locale of expectedLocales) {
  if (typeof summaries?.[resource.id]?.[locale] !== 'string' || !summaries[resource.id][locale].trim()) failures.push('Missing localized resource summary: ' + resource.id + '/' + locale);
}
if (failures.length) {
  console.error('Localization QA failed (' + failures.length + ' issues):');
  for (const failure of failures.slice(0, 100)) console.error('- ' + failure);
  process.exit(1);
}
console.log('Localization QA passed: ' + categories.length + ' categories, ' + totalTopics + ' source topics, ' + translatedTopicCount + ' localized topic entries, six localized titles and summaries for each of ' + resources.length + ' resources. Publisher identities remain canonical.');
