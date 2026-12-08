import { readFile } from 'node:fs/promises';
import ts from 'typescript';
import { loadLocaleRegistry } from './lib/locale-registry.mjs';

const sourcePath = new URL('../src/data/knowledge.ts', import.meta.url);
const localePath = new URL('../src/data/category-locales.ts', import.meta.url);
const source = await readFile(sourcePath, 'utf8');
const localeSource = await readFile(localePath, 'utf8');
const failures = [];
const localeRegistry = await loadLocaleRegistry();
const expectedLocales = localeRegistry.map(({ code }) => code).filter((code) => code !== 'en');
const expectedScripts = {
  fa: /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/u,
  ar: /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/u,
  'zh-cn': /\p{Script=Han}/u,
  es: /\p{Script=Latin}/u,
  hi: /\p{Script=Devanagari}/u,
  fr: /\p{Script=Latin}/u,
};
function scriptCount(value, pattern) {
  const flags = pattern.flags.includes('g') ? pattern.flags : pattern.flags + 'g';
  return [...value.matchAll(new RegExp(pattern.source, flags))].length;
}

function staticValue(node) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isArrayLiteralExpression(node)) return node.elements.map(staticValue);
  if (ts.isObjectLiteralExpression(node)) {
    const value = {};
    for (const item of node.properties) {
      if (!ts.isPropertyAssignment(item)) continue;
      const key = ts.isIdentifier(item.name) || ts.isStringLiteral(item.name) ? item.name.text : null;
      if (key) value[key] = staticValue(item.initializer);
    }
    return value;
  }
  return undefined;
}
function variable(sourceText, name, fileName) {
  const ast = ts.createSourceFile(fileName, sourceText, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  if (ast.parseDiagnostics.length) failures.push('TypeScript syntax error in ' + fileName);
  let result;
  const visit = (node) => {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === name && node.initializer) result = staticValue(node.initializer);
    ts.forEachChild(node, visit);
  };
  visit(ast);
  return result;
}
const categories = variable(source, 'categories', 'knowledge.ts');
const localized = variable(localeSource, 'content', 'category-locales.ts');
if (!Array.isArray(categories) || categories.length !== 35) failures.push('Canonical category registry must contain exactly 35 records.');
if (!expectedLocales.length) failures.push('The canonical locale registry must contain at least one non-English locale.');
const localizedLocales = Object.keys(localized ?? {}).sort();
const registeredLocales = [...expectedLocales].sort();
for (const locale of localizedLocales) {
  if (!registeredLocales.includes(locale)) failures.push('Localized category data exists for an unregistered locale: ' + locale);
}
for (const locale of expectedLocales) {
  const writingSystem = expectedScripts[locale];
  if (!writingSystem) failures.push('No writing-system validation pattern is configured for locale ' + locale + '.');
  const block = localized?.[locale];
  for (const field of ['titles', 'descriptions']) {
    if (!Array.isArray(block?.[field])) {
      failures.push('Missing ' + field + ' array for ' + locale);
      continue;
    }
    if (block[field].length !== categories.length) failures.push(locale + '/' + field + ': expected ' + categories.length + ' entries, found ' + block[field].length);
    block[field].forEach((value, index) => {
      const id = categories[index]?.id ?? index;
      if (typeof value !== 'string' || !value.trim()) failures.push('Blank final display value: ' + locale + '/' + field + '/' + id);
      else if (/^(todo|tbd|translation pending|lorem ipsum)$/i.test(value.trim())) failures.push('Placeholder content: ' + locale + '/' + field + '/' + id);
      if (field === 'titles' && typeof value === 'string' && value === categories[index]?.title) failures.push('Category title is identical to English source: ' + locale + '/' + id);
      if (field === 'descriptions' && typeof value === 'string') {
        if (value === categories[index]?.description) failures.push('Category description is identical to English source: ' + locale + '/' + id);
        if (writingSystem) {
          const count = scriptCount(value, writingSystem);
          if (count < 18) failures.push('Category description has too few characters in the expected writing system (' + count + '): ' + locale + '/' + id);
        }
      }
    });
  }
}
for (let index = 0; index < categories.length; index += 1) {
  const descriptions = expectedLocales.map((locale) => ({ locale, value: localized?.[locale]?.descriptions?.[index] }));
  for (let left = 0; left < descriptions.length; left += 1) {
    for (let right = left + 1; right < descriptions.length; right += 1) {
      const a = descriptions[left], b = descriptions[right];
      if (typeof a.value === 'string' && a.value.length > 60 && a.value === b.value) {
        failures.push('Localized category descriptions are duplicated across ' + a.locale + ' and ' + b.locale + ': ' + categories[index].id);
      }
    }
  }
}
if (failures.length) {
  console.error('Final category localization validation failed (' + failures.length + '):');
  for (const failure of failures) console.error('- ' + failure);
  process.exit(1);
}
console.log('Final category localization integrity passed: 35 categories × ' + expectedLocales.length + ' localized editions, with non-empty titles/descriptions, writing-system checks, English-source separation and cross-locale duplicate detection. This does not certify semantic accuracy or native-speaker quality.');
