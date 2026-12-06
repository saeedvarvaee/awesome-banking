import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const sourcePath = new URL('../src/data/knowledge.ts', import.meta.url);
const localePath = new URL('../src/data/category-locales.ts', import.meta.url);
const source = await readFile(sourcePath, 'utf8');
const localeSource = await readFile(localePath, 'utf8');
const failures = [];
const expectedLocales = ['fa', 'ar', 'zh-cn', 'es', 'hi', 'fr'];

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
for (const locale of expectedLocales) {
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
    });
  }
}
if (failures.length) {
  console.error('Final category localization validation failed (' + failures.length + '):');
  for (const failure of failures) console.error('- ' + failure);
  process.exit(1);
}
console.log('Final category display-data validation passed: 35 categories × six localized editions × title and description fields. This validates presence and source separation, not linguistic quality.');
