import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const sourcePath = new URL('../src/data/institution-directories.ts', import.meta.url);
const source = await readFile(sourcePath, 'utf8');
const failures = [];
const ast = ts.createSourceFile(sourcePath.pathname, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);

function keyName(name) {
  return ts.isIdentifier(name) || ts.isStringLiteral(name) ? name.text : null;
}
function readValue(node) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isNumericLiteral(node)) return Number(node.text);
  if (node.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (node.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (ts.isArrayLiteralExpression(node)) return node.elements.map(readValue);
  if (ts.isObjectLiteralExpression(node)) {
    const value = {};
    for (const property of node.properties) {
      if (!ts.isPropertyAssignment(property)) continue;
      const key = keyName(property.name);
      if (key !== null) value[key] = readValue(property.initializer);
    }
    return value;
  }
  return undefined;
}
let entries;
function visit(node) {
  if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === 'institutionDirectories' && node.initializer && ts.isArrayLiteralExpression(node.initializer)) {
    entries = readValue(node.initializer);
  }
  ts.forEachChild(node, visit);
}
if (ast.parseDiagnostics.length) failures.push('TypeScript parser reported syntax errors in institution-directories.ts.');
visit(ast);
if (!Array.isArray(entries)) failures.push('Could not read the institutionDirectories array.');
const regions = ['global', 'europe', 'north-america', 'asia-pacific', 'middle-east', 'africa', 'latin-america-caribbean'];
const kinds = ['licensed-entity-register', 'supervised-entity-list', 'authority-directory', 'systemic-classification'];
const cadences = ['daily', 'weekly', 'monthly', 'quarterly', 'annual', 'irregular', 'not-stated'];
const accessModes = ['public-api', 'download', 'web-register', 'static-publication', 'not-documented'];
const ids = (entries ?? []).map((entry) => entry.id);
if (new Set(ids).size !== ids.length) failures.push('Duplicate institution directory ID.');
for (const entry of entries ?? []) {
  for (const field of ['id', 'authority', 'title', 'url', 'coverage', 'limitations', 'lastChecked']) {
    if (typeof entry[field] !== 'string' || !entry[field].trim()) failures.push('Missing ' + field + ' for ' + (entry.id ?? '(unknown)'));
  }
  if (!regions.includes(entry.region)) failures.push('Invalid region for ' + entry.id);
  if (!kinds.includes(entry.registerType)) failures.push('Invalid registerType for ' + entry.id);
  if (!cadences.includes(entry.updateCadence)) failures.push('Invalid or missing updateCadence for ' + entry.id);
  if (!accessModes.includes(entry.apiAccess)) failures.push('Invalid or missing apiAccess for ' + entry.id);
  if (entry.apiUrl !== undefined) {
    try { const api = new URL(entry.apiUrl); if (api.protocol !== 'https:' || !api.hostname || api.username || api.password) failures.push('Invalid apiUrl for ' + entry.id); }
    catch { failures.push('Malformed apiUrl for ' + entry.id); }
  }
  if (!Array.isArray(entry.jurisdictions) || entry.jurisdictions.length === 0 || entry.jurisdictions.some((value) => typeof value !== 'string' || !value.trim())) failures.push('Invalid jurisdictions for ' + entry.id);
  if (!Array.isArray(entry.institutionTypes) || entry.institutionTypes.length === 0 || entry.institutionTypes.some((value) => typeof value !== 'string' || !value.trim())) failures.push('Invalid institutionTypes for ' + entry.id);
  if (!/^https:\/\//.test(entry.url ?? '')) failures.push('Register URL must use HTTPS for ' + entry.id);
  else {
    try {
      const url = new URL(entry.url);
      if (url.protocol !== 'https:' || !url.hostname || url.username || url.password) failures.push('Invalid official source URL for ' + entry.id);
    } catch { failures.push('Malformed URL for ' + entry.id); }
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.lastChecked ?? '')) failures.push('lastChecked must be YYYY-MM-DD for ' + entry.id);
  if (entry.sourceDate !== undefined && !/^\d{4}-\d{2}(?:-\d{2})?$/.test(entry.sourceDate)) failures.push('sourceDate must be YYYY-MM or YYYY-MM-DD for ' + entry.id);
}
if ((entries ?? []).length < 30) failures.push('Expected at least 30 official register entries; found ' + (entries ?? []).length + '.');
for (const region of regions) if (!(entries ?? []).some((entry) => entry.region === region)) failures.push('No institution register coverage for region ' + region + '.');
if (failures.length) {
  console.error('Institution directory validation failed:');
  for (const failure of failures) console.error('- ' + failure);
  process.exit(1);
}
const summary = Object.fromEntries(regions.map((region) => [region, entries.filter((entry) => entry.region === region).length]));
console.log('Institution directory validation passed: ' + entries.length + ' official-source entries across ' + regions.length + ' regions. Coverage by region: ' + Object.entries(summary).map(([region, count]) => region + '=' + count).join(', ') + '. HTTPS URLs, dates, types, jurisdictions, update cadence, data-access modes, scope notes and unique IDs checked.');
