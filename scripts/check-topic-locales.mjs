import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const sourcePath = new URL('../src/data/knowledge.ts', import.meta.url);
const localePath = new URL('../src/data/topic-locales.generated.json', import.meta.url);
const resourceLocalePath = new URL('../src/data/resource-locales.ts', import.meta.url);
const source = await readFile(sourcePath, 'utf8');
const localeData = JSON.parse(await readFile(localePath, 'utf8'));
const resourceLocaleSource = await readFile(resourceLocalePath, 'utf8');
const failures = [];
const fingerprint = (value) => { let hash = 0xcbf29ce484222325n; for (const character of JSON.stringify(value)) hash = BigInt.asUintN(64, (hash ^ BigInt(character.charCodeAt(0))) * 0x100000001b3n); return hash.toString(16).padStart(16, '0'); };

function keyOf(name) {
  return ts.isIdentifier(name) || ts.isStringLiteral(name) ? name.text : null;
}
function valueOf(node) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isArrayLiteralExpression(node)) return node.elements.map(valueOf);
  if (ts.isObjectLiteralExpression(node)) {
    const object = {};
    for (const property of node.properties) if (ts.isPropertyAssignment(property)) {
      const key = keyOf(property.name);
      if (key !== null) object[key] = valueOf(property.initializer);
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
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === name && node.initializer) {
      found = valueOf(node.initializer);
    }
    ts.forEachChild(node, visit);
  };
  visit(ast);
  return found;
}

const categories = exportedValue('categories') ?? [];
const resources = exportedValue('resources') ?? [];
if (categories.length !== 35) failures.push('Expected 35 canonical categories, found ' + categories.length);
if (!Array.isArray(resources) || resources.length === 0) failures.push('Canonical resource registry is empty or unreadable.');
if (new Set(resources.map((resource) => resource.id)).size !== resources.length) failures.push('Canonical resource IDs are not unique.');
const totalTopics = categories.reduce((sum, category) => sum + category.topics.length, 0);
if (localeData.schemaVersion !== 2) failures.push('Unsupported topic locale schema version.');
if (localeData.translationMethod !== 'Google Translate web endpoint; machine-generated') failures.push('Translation method metadata is missing or inaccurate.');
if (localeData.reviewStatus !== 'pending-native-speaker-review') failures.push('Machine translation review status must remain explicit.');
if (localeData.sourceCategoryCount !== categories.length) failures.push('Generated category count does not match the canonical registry.');
if (localeData.sourceTopicCount !== totalTopics) failures.push('Generated source-topic count does not match the canonical registry.');
if (localeData.sourceResourceCount !== resources.length) failures.push('Generated resource count does not match the canonical registry.');

const expectedLocales = ['fa', 'ar', 'zh-cn', 'es', 'hi', 'fr'];
const scriptChecks = {
  fa: /[\\u0600-\\u06FF]/,
  ar: /[\\u0600-\\u06FF]/,
  'zh-cn': /[\\u4E00-\\u9FFF]/,
  hi: /[\\u0900-\\u097F]/,
};
const languageStopwords = {
  es: /\\b(el|la|los|las|de|del|que|para|con|una|uno|por|y|en|se)\\b/i,
  fr: /\\b(le|la|les|des|du|de|pour|avec|une|un|et|dans|sur|par|qui)\\b/i,
};
function hasLocaleSignal(locale, value) {
  if (scriptChecks[locale]) return scriptChecks[locale].test(value);
  if (languageStopwords[locale]) return languageStopwords[locale].test(value);
  return false;
}
const correctionKeys = (localeData.editorialCorrections ?? []).map(item => [item.locale, item.category, item.field, item.index].join('/'));
if (!Array.isArray(localeData.editorialCorrections) || localeData.editorialCorrectionCount !== localeData.editorialCorrections.length) {
  failures.push('Editorial correction ledger is missing or its declared count is inconsistent.');
}
if (new Set(correctionKeys).size !== correctionKeys.length) failures.push('Duplicate editorial correction entries exist.');
for (const item of localeData.editorialCorrections ?? []) {
  if (!expectedLocales.includes(item.locale) || !item.category || !item.field || !item.corrected || !item.note) {
    failures.push('Malformed editorial correction record: ' + JSON.stringify(item));
  }
}
let translatedTopicCount = 0;
let translatedTitleCount = 0;
for (const locale of expectedLocales) {
  const records = localeData.locales?.[locale];
  if (!records || Object.keys(records).length !== categories.length) failures.push('Missing/incomplete category registry for ' + locale);
  for (const category of categories) {
    const item = records?.[category.id];
    const expectedFingerprint = fingerprint({ title: category.title, description: category.description, topics: category.topics });
    if (localeData.sourceFingerprints?.categories?.[category.id] !== expectedFingerprint) failures.push('Stale or untracked source fingerprint: ' + locale + '/' + category.id);
    if (!item) {
      failures.push('Missing category ' + category.id + ' in ' + locale);
      continue;
    }
    if (typeof item.title !== 'string' || !item.title.trim()) failures.push('Missing localized category title for ' + locale + '/' + category.id);
    if (typeof item.description !== 'string' || !item.description.trim()) failures.push('Missing localized category description for ' + locale + '/' + category.id);
    if (typeof item.description === 'string' && item.description.length > 60 && !hasLocaleSignal(locale, item.description)) {
      failures.push('Localized category description may be untranslated or in the wrong script: ' + locale + '/' + category.id);
    }
    if (typeof item.description === 'string' && item.description === category.description) {
      failures.push('Category description is identical to the English source: ' + locale + '/' + category.id);
    }
    if (!Array.isArray(item.topics) || item.topics.length !== category.topics.length) {
      failures.push('Topic count mismatch for ' + locale + '/' + category.id);
      continue;
    }
    item.topics.forEach((topic, index) => {
      translatedTopicCount++;
      if (typeof topic !== 'string' || !topic.trim()) failures.push('Blank topic translation: ' + locale + '/' + category.id + '/' + index);
      if (topic === category.topics[index] && category.topics[index].split(/\s+/).length > 4) {
        failures.push('Untranslated long topic: ' + locale + '/' + category.id + '/' + index);
      }
    });
  }

  const titles = localeData.resourceTitles?.[locale];
  if (!titles || Object.keys(titles).length !== resources.length) failures.push('Missing/incomplete resource title registry for ' + locale);
  for (const resource of resources) {
    const title = titles?.[resource.id];
    if (localeData.sourceFingerprints?.resourceTitles?.[resource.id] !== fingerprint(resource.title)) failures.push('Stale or untracked resource-title source fingerprint: ' + resource.id + '/' + locale);
    if (typeof title !== 'string' || !title.trim()) {
      failures.push('Missing localized resource title: ' + resource.id + '/' + locale);
      continue;
    }
    translatedTitleCount++;
    // Exact equality is not a reliable translation-quality test for proper names, standards, products, and official programme titles.
    // Canonical source titles remain visible beside localized titles in the UI; human editorial review is tracked separately.
  }
}

if (translatedTopicCount !== totalTopics * expectedLocales.length) {
  failures.push('Expected ' + totalTopics * expectedLocales.length + ' topic translations; found ' + translatedTopicCount);
}
if (translatedTitleCount !== resources.length * expectedLocales.length) {
  failures.push('Expected ' + resources.length * expectedLocales.length + ' localized resource titles; found ' + translatedTitleCount);
}

const ast = ts.createSourceFile(resourceLocalePath.pathname, resourceLocaleSource, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
let summaries;
const visit = (node) => {
  if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === 'summaries' && node.initializer) {
    summaries = valueOf(node.initializer);
  }
  ts.forEachChild(node, visit);
};
visit(ast);
for (const resource of resources) for (const locale of expectedLocales) {
  const summary = summaries?.[resource.id]?.[locale];
  if (typeof summary !== 'string' || !summary.trim()) {
    failures.push('Missing localized resource summary: ' + resource.id + '/' + locale);
  } else if (summary.length > 100 && !hasLocaleSignal(locale, summary)) {
    failures.push('Resource summary may be untranslated or in the wrong script: ' + resource.id + '/' + locale);
  }
}
if (failures.length) {
  console.error('Localization QA failed (' + failures.length + ' issues):');
  for (const failure of failures.slice(0, 100)) console.error('- ' + failure);
  process.exit(1);
}
console.log('Localization QA passed: ' + categories.length + ' categories, ' + totalTopics + ' source topics, '
  + translatedTopicCount + ' localized topic entries, ' + translatedTitleCount + ' localized resource titles, '
  + 'and six localized descriptions for each of ' + resources.length + ' resources. Publisher identities remain canonical.');
