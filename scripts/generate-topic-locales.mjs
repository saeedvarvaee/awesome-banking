import { readFile, writeFile } from 'node:fs/promises';
import ts from 'typescript';

// Canonical resource titles and reviewed topic strings are reused from the generated registry when complete.

const sourcePath = new URL('../src/data/knowledge.ts', import.meta.url);
const source = await readFile(sourcePath, 'utf8');
const outputPath = new URL('../src/data/topic-locales.generated.json', import.meta.url);
const localeTargets = { fa: 'fa', ar: 'ar', 'zh-cn': 'zh-CN', es: 'es', hi: 'hi', fr: 'fr' };
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const marker = (index) => '@@@' + String(index).padStart(4, '0') + '@@@';
const fingerprint = (value) => { let hash = 0xcbf29ce484222325n; for (const character of JSON.stringify(value)) hash = BigInt.asUintN(64, (hash ^ BigInt(character.charCodeAt(0))) * 0x100000001b3n); return hash.toString(16).padStart(16, '0'); };

function propertyName(name) {
  return ts.isIdentifier(name) || ts.isStringLiteral(name) ? name.text : null;
}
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
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === name && node.initializer && ts.isArrayLiteralExpression(node.initializer)) {
      found = readStaticValue(node.initializer);
    }
    ts.forEachChild(node, visit);
  };
  visit(ast);
  if (!Array.isArray(found)) throw new Error('Cannot read canonical ' + name + ' array.');
  return found;
}
async function translate(text, target) {
  const url = new URL('https://translate.googleapis.com/translate_a/single');
  url.searchParams.set('client', 'gtx');
  url.searchParams.set('sl', 'en');
  url.searchParams.set('tl', target);
  url.searchParams.set('dt', 't');
  url.searchParams.set('q', text);
  let lastError;
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      const response = await fetch(url, {
        headers: { 'User-Agent': 'AwesomeBanking-localization-generator/2.0' },
        signal: AbortSignal.timeout(30000),
      });
      if (!response.ok) throw new Error('Translation endpoint returned HTTP ' + response.status);
      const payload = await response.json();
      const translated = Array.isArray(payload?.[0])
        ? payload[0].map((part) => part?.[0] ?? '').join('')
        : '';
      if (!translated.trim()) throw new Error('Translation endpoint returned an empty result.');
      return translated;
    } catch (error) {
      lastError = error;
      if (attempt < 4) await pause(Math.min(12000, 1000 * (2 ** attempt)));
    }
  }
  throw lastError ?? new Error('Translation failed.');
}
async function translateBatch(values, target, context) {
  const input = values.map((value, index) => value + ' ' + marker(index)).join('\n');
  try {
    const translated = await translate(input, target);
    const matches = [...translated.matchAll(/@@@(\d{4})@@@/g)];
    if (matches.length === values.length && matches.every((match, index) => Number(match[1]) === index)) {
      const output = [];
      let cursor = 0;
      for (const match of matches) {
        const part = translated.slice(cursor, match.index).trim().replace(/^[\s,;:|]+|[\s,;:|]+$/g, '');
        output.push(part);
        cursor = match.index + match[0].length;
      }
      if (output.every((value) => value.length > 0)) return output;
    }
    console.warn('Batch markers were altered for ' + context + '; switching to bounded phrase fallback.');
  } catch (error) {
    console.warn('Batch request failed for ' + context + ': ' + error.message + '; switching to bounded phrase fallback.');
  }

  const output = new Array(values.length);
  let next = 0;
  let completed = 0;
  const workers = Array.from({ length: Math.min(2, values.length) }, async () => {
    while (next < values.length) {
      const index = next++;
      output[index] = await translate(values[index], target);
      if (!output[index]?.trim()) throw new Error('Empty fallback translation for ' + context + '/' + index);
      completed++;
      if (completed % 10 === 0 || completed === values.length) console.log('Translated ' + completed + '/' + values.length + ' phrases for ' + context + '.');
      await pause(300);
    }
  });
  await Promise.all(workers);
  return output;
}
async function translateValues(values, target, context, batchSize = 10) {
  const output = [];
  for (let start = 0; start < values.length; start += batchSize) {
    const batch = values.slice(start, start + batchSize);
    const translated = await translateBatch(batch, target, context + ' batch ' + (Math.floor(start / batchSize) + 1));
    if (translated.length !== batch.length || translated.some((value) => typeof value !== 'string' || !value.trim())) {
      throw new Error('Incomplete translation response for ' + context);
    }
    output.push(...translated);
    await pause(100);
  }
  return output;
}

const categories = readArray('categories');
const resources = readArray('resources');
if (categories.length !== 35) throw new Error('Expected 35 categories, found ' + categories.length);
if (resources.length === 0) throw new Error('Canonical resource registry is empty.');
if (new Set(resources.map((resource) => resource.id)).size !== resources.length) throw new Error('Canonical resource IDs are not unique.');
const totalTopics = categories.reduce((sum, item) => sum + item.topics.length, 0);
const localeKeys = Object.keys(localeTargets);
let existing = {};
try {
  existing = JSON.parse(await readFile(outputPath, 'utf8'));
} catch {
  // A missing or malformed generated file is rebuilt from the canonical registry.
}
const result = {
  schemaVersion: 2,
  translationMethod: 'Google Translate web endpoint; machine-generated',
  reviewStatus: 'pending-native-speaker-review',
  sourceCategoryCount: categories.length,
  sourceTopicCount: totalTopics,
  sourceResourceCount: resources.length,
  locales: existing.locales && typeof existing.locales === 'object' ? existing.locales : {},
  resourceTitles: existing.resourceTitles && typeof existing.resourceTitles === 'object' ? existing.resourceTitles : {},
  sourceFingerprints: { categories: {}, resourceTitles: {} },
};
for (const [locale, target] of Object.entries(localeTargets)) {
  const existingCategories = result.locales[locale] ?? {};
  const existingTitles = result.resourceTitles[locale] ?? {};
  const categoryComplete = categories.every((category) => {
    const item = existingCategories[category.id];
    return existing.sourceFingerprints?.categories?.[category.id] === fingerprint({ title: category.title, description: category.description, topics: category.topics })
      && item?.title?.trim() && item?.description?.trim()
      && Array.isArray(item.topics) && item.topics.length === category.topics.length
      && item.topics.every((topic) => typeof topic === 'string' && topic.trim());
  });
  const titlesComplete = resources.every((resource) => existing.sourceFingerprints?.resourceTitles?.[resource.id] === fingerprint(resource.title) && typeof existingTitles[resource.id] === 'string' && existingTitles[resource.id].trim());
  if (categoryComplete && titlesComplete) {
    console.log('Skipping complete locale ' + locale + ' (validated existing output).');
    continue;
  }

  const localized = { ...existingCategories };
  for (const category of categories) {
    const previous = localized[category.id];
    const sourceFingerprint = fingerprint({ title: category.title, description: category.description, topics: category.topics });
    if (existing.sourceFingerprints?.categories?.[category.id] === sourceFingerprint && previous?.title?.trim() && previous?.description?.trim()
      && Array.isArray(previous.topics) && previous.topics.length === category.topics.length
      && previous.topics.every((topic) => typeof topic === 'string' && topic.trim())) continue;
    const values = [category.title, category.description, ...category.topics];
    const translated = await translateValues(values, target, locale + '/' + category.id, 10);
    localized[category.id] = { title: translated[0], description: translated[1], topics: translated.slice(2) };
    result.sourceFingerprints.categories[category.id] = sourceFingerprint;
    for (const category of categories) {
    const expected = fingerprint({ title: category.title, description: category.description, topics: category.topics });
    if (existing.sourceFingerprints?.categories?.[category.id] === expected) result.sourceFingerprints.categories[category.id] = expected;
  }
  for (const resource of resources) {
    const expected = fingerprint(resource.title);
    if (existing.sourceFingerprints?.resourceTitles?.[resource.id] === expected) result.sourceFingerprints.resourceTitles[resource.id] = expected;
  }
  result.locales[locale] = localized;
    await writeFile(outputPath, JSON.stringify(result, null, 2) + '\n', 'utf8');
    console.log('Saved category ' + locale + '/' + category.id + ' (' + category.topics.length + ' topics).');
  }

  const titles = { ...existingTitles };
  const missingResources = resources.filter((resource) => existing.sourceFingerprints?.resourceTitles?.[resource.id] !== fingerprint(resource.title) || !(typeof titles[resource.id] === 'string' && titles[resource.id].trim()));
  for (let start = 0; start < missingResources.length; start += 10) {
    const batch = missingResources.slice(start, start + 10);
    const translated = await translateValues(batch.map((resource) => resource.title), target, locale + '/resource-titles', 10);
    batch.forEach((resource, index) => { titles[resource.id] = translated[index]; result.sourceFingerprints.resourceTitles[resource.id] = fingerprint(resource.title); });
    result.resourceTitles[locale] = titles;
    await writeFile(outputPath, JSON.stringify(result, null, 2) + '\n', 'utf8');
    console.log('Saved ' + Math.min(start + batch.length, missingResources.length) + '/' + missingResources.length + ' resource titles for ' + locale + '.');
  }
  result.locales[locale] = localized;
  result.resourceTitles[locale] = titles;
  await writeFile(outputPath, JSON.stringify(result, null, 2) + '\n', 'utf8');
  console.log('Completed locale ' + locale + ': ' + totalTopics + ' topics and ' + resources.length + ' resource titles.');
}
console.log('Generated registry: ' + categories.length + ' categories, ' + totalTopics + ' source topics, ' + resources.length + ' resources, and ' + localeKeys.length + ' non-English locales.');
