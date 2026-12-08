import { readFile } from 'node:fs/promises';
import ts from 'typescript';

function propertyName(name) {
  return ts.isIdentifier(name) || ts.isStringLiteral(name) ? name.text : null;
}

function unwrap(node) {
  let current = node;
  while (ts.isAsExpression(current) || ts.isSatisfiesExpression(current) || ts.isParenthesizedExpression(current)) {
    current = current.expression;
  }
  return current;
}

function literal(node) {
  const value = unwrap(node);
  if (ts.isStringLiteral(value) || ts.isNoSubstitutionTemplateLiteral(value)) return value.text;
  if (ts.isArrayLiteralExpression(value)) return value.elements.map(literal);
  if (ts.isObjectLiteralExpression(value)) {
    const result = {};
    for (const member of value.properties) {
      if (!ts.isPropertyAssignment(member)) continue;
      const key = propertyName(member.name);
      if (key !== null) result[key] = literal(member.initializer);
    }
    return result;
  }
  return undefined;
}

export function parseLocaleRegistry(source, fileName = 'src/data/locales.ts') {
  const ast = ts.createSourceFile(fileName, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  if (ast.parseDiagnostics.length) throw new Error('Locale registry contains TypeScript syntax errors.');
  let declaration;
  const visit = (node) => {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === 'locales') {
      declaration = node.initializer;
    }
    ts.forEachChild(node, visit);
  };
  visit(ast);
  const value = declaration ? literal(declaration) : undefined;
  if (!Array.isArray(value) || value.length === 0) throw new Error('Canonical locale registry must export a non-empty literal locales array.');
  const codes = new Set();
  for (const locale of value) {
    if (!locale || typeof locale.code !== 'string' || !/^[a-z]{2}(?:-[a-z]{2})?$/.test(locale.code)) {
      throw new Error('Locale registry contains an invalid locale code.');
    }
    if (codes.has(locale.code)) throw new Error('Locale registry contains duplicate code: ' + locale.code);
    codes.add(locale.code);
    if (typeof locale.label !== 'string' || !locale.label.trim()) throw new Error('Missing locale label: ' + locale.code);
    if (typeof locale.nativeLabel !== 'string' || !locale.nativeLabel.trim()) throw new Error('Missing native locale label: ' + locale.code);
    if (typeof locale.htmlLang !== 'string' || !/^[a-z]{2}(?:-[A-Z]{2})?$/.test(locale.htmlLang)) throw new Error('Invalid HTML language tag: ' + locale.code);
    if (typeof locale.openGraphLocale !== 'string' || !/^[a-z]{2}_[A-Z]{2}$/.test(locale.openGraphLocale)) throw new Error('Invalid Open Graph locale: ' + locale.code);
    if (!['ltr', 'rtl'].includes(locale.direction)) throw new Error('Invalid text direction for locale: ' + locale.code);
  }
  if (!codes.has('en')) throw new Error('Canonical locale registry must include English (en).');
  const requiredCodes = ['en', 'fa', 'ar', 'zh-cn', 'es', 'hi', 'fr'];
  if (requiredCodes.some((code) => !codes.has(code)) || codes.size !== requiredCodes.length) {
    throw new Error('Canonical locale registry must contain exactly the seven supported locale codes: ' + requiredCodes.join(', '));
  }
  if (value.filter((locale) => locale.direction === 'rtl').map((locale) => locale.code).sort().join(',') !== 'ar,fa') {
    throw new Error('RTL locale direction must explicitly cover Persian (fa) and Arabic (ar).');
  }
  return value;
}

export async function loadLocaleRegistry() {
  const sourceUrl = new URL('../../src/data/locales.ts', import.meta.url);
  return parseLocaleRegistry(await readFile(sourceUrl, 'utf8'), sourceUrl.pathname);
}
