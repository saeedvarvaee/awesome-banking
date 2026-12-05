import { readFile, writeFile } from 'node:fs/promises';
import ts from 'typescript';

const sourcePath = new URL('../src/data/knowledge.ts', import.meta.url);
const outputPath = new URL('../src/data/topic-locales.generated.json', import.meta.url);
const source = await readFile(sourcePath, 'utf8');
const localeTargets = { fa: 'fa', ar: 'ar', 'zh-cn': 'zh-CN', es: 'es', hi: 'hi', fr: 'fr' };
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
function propertyName(name) { return ts.isIdentifier(name) || ts.isStringLiteral(name) ? name.text : null; }
function readStaticValue(node) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isArrayLiteralExpression(node)) return node.elements.map(readStaticValue);
  if (ts.isObjectLiteralExpression(node)) {
    const value = {};
    for (const property of node.properties) if (ts.isPropertyAssignment(property)) {
      const key = propertyName(property.name);
      if (key !== null) value[key] = readStaticValue(property.initializer);
    }
    return value;
  }
  return undefined;
}
function readArray(name) {
  const ast = ts.createSourceFile(sourcePath.pathname, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  if (ast.parseDiagnostics.length) throw new Error('knowledge.ts contains TypeScript syntax errors.');
  let found;
  const visit = (node) => {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === name && node.initializer && ts.isArrayLiteralExpression(node.initializer)) found = readStaticValue(node.initializer);
    ts.forEachChild(node, visit);
  };
  visit(ast);
  if (!Array.isArray(found)) throw new Error('Cannot read canonical ' + name + ' array.');
  return found;
}
const categories = readArray('categories');
if (categories.length !== 35) throw new Error('Expected 35 categories, found ' + categories.length);
const totalTopics = categories.reduce((sum, item) => sum + item.topics.length, 0);
const marker = (index) => '@@@' + String(index).padStart(4, '0') + '@@@';
async function translate(text, target) {
  const url = new URL('https://translate.googleapis.com/translate_a/single');
  url.searchParams.set('client', 'gtx'); url.searchParams.set('sl', 'en');
  url.searchParams.set('tl', target); url.searchParams.set('dt', 't'); url.searchParams.set('q', text);
  let lastError;
  for (let attempt = 0; attempt < 6; attempt++) {
    try {
      const response = await fetch(url, { headers: { 'User-Agent': 'AwesomeBanking-localization-generator/1.0' } });
      if (!response.ok) throw new Error('Translation endpoint returned HTTP ' + response.status);
      const payload = await response.json();
      const translated = Array.isArray(payload?.[0]) ? payload[0].map((part) => part?.[0] ?? '').join('') : '';
      if (!translated.trim()) throw new Error('Translation endpoint returned an empty result.');
      return translated;
    } catch (error) {
      lastError = error;
      await pause(Math.min(15000, 800 * (2 ** attempt)));
    }
  }
  throw lastError ?? new Error('Translation failed.');
}
async function translateBatch(values, target) {
  const sourceText = values.map((value, index) => value + ' ' + marker(index)).join(' ');
  try {
    const translated = await translate(sourceText, target);
    const pieces = translated.split(/@@@\d{4}@@@/);
    const candidates = pieces.slice(0, -1).map((part) => part.trim());
    if (pieces.length === values.length + 1 && candidates.length === values.length && candidates.every((part) => part.length > 0)) return candidates;
    console.warn('Batch markers changed by translation service; using phrase-level fallback.');
  } catch (error) {
    console.warn('Batch translation fallback:', error.message);
  }
  const output = [];
  for (const value of values) {
    output.push(await translate(value, target));
    await pause(120);
  }
  return output;
}
const result = {
  schemaVersion: 1,
  translationMethod: 'Google Translate web endpoint; machine-generated',
  reviewStatus: 'pending-native-speaker-review',
  sourceCategoryCount: categories.length,
  sourceTopicCount: totalTopics,
  locales: {},
};
for (const [locale, target] of Object.entries(localeTargets)) {
  console.log('Translating ' + totalTopics + ' topics for ' + locale + '...');
  const localized = {};
  for (const category of categories) {
    const values = [category.title, category.description, ...category.topics];
    const translated = await translateBatch(values, target);
    if (translated.length !== values.length || translated.some((value) => !value || !value.trim())) {
      throw new Error('Incomplete translation for ' + locale + '/' + category.id);
    }
    localized[category.id] = { title: translated[0], description: translated[1], topics: translated.slice(2) };
    await pause(180);
  }
  result.locales[locale] = localized;
  console.log('Completed ' + locale + ': ' + Object.values(localized).reduce((sum, item) => sum + item.topics.length, 0) + ' topics.');
}
for (const locale of Object.keys(localeTargets)) {
  const entries = result.locales[locale];
  if (Object.keys(entries).length !== categories.length) throw new Error('Category coverage mismatch for ' + locale);
  for (const category of categories) if (entries[category.id]?.topics?.length !== category.topics.length) {
    throw new Error('Topic count mismatch for ' + locale + '/' + category.id);
  }
}
await writeFile(outputPath, JSON.stringify(result, null, 2) + '\n', 'utf8');
console.log('Wrote ' + totalTopics * Object.keys(localeTargets).length + ' localized topic strings across six locales.');
