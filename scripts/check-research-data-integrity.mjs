import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
const warnings = [];
const read = (relativePath) => readFile(path.join(root, relativePath), 'utf8');

function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value + 'T00:00:00Z');
  return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === value;
}
function validSourceDate(value) {
  if (typeof value !== 'string') return false;
  if (/^\d{4}$/.test(value)) return Number(value) >= 1800 && Number(value) <= new Date().getUTCFullYear() + 1;
  if (/^\d{4}-\d{2}$/.test(value)) {
    const [year, month] = value.split('-').map(Number);
    return year >= 1800 && year <= new Date().getUTCFullYear() + 1 && month >= 1 && month <= 12;
  }
  return validDate(value);
}
function validHttps(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && Boolean(url.hostname) && !url.username && !url.password;
  } catch { return false; }
}
function uniqueIds(items, label) {
  const ids = items.map((item) => item?.id).filter(Boolean);
  if (ids.length !== items.length) failures.push(label + ': every record must have a non-empty id.');
  if (new Set(ids).size !== ids.length) failures.push(label + ': duplicate identifiers detected.');
}
function parseAst(source, fileName) {
  const kind = fileName.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const ast = ts.createSourceFile(fileName, source, ts.ScriptTarget.Latest, true, kind);
  if (ast.parseDiagnostics.length) failures.push(fileName + ': TypeScript syntax errors prevent reliable validation.');
  return ast;
}
function unwrap(node) {
  while (node && (ts.isAsExpression(node) || ts.isTypeAssertionExpression(node) ||
    ts.isSatisfiesExpression(node) || ts.isParenthesizedExpression(node))) node = node.expression;
  return node;
}
function literal(node) {
  node = unwrap(node);
  if (!node) return undefined;
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isNumericLiteral(node)) return Number(node.text);
  if (node.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (node.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (node.kind === ts.SyntaxKind.NullKeyword) return null;
  if (ts.isArrayLiteralExpression(node)) return node.elements.map((entry) => literal(entry));
  if (ts.isObjectLiteralExpression(node)) {
    const result = {};
    for (const property of node.properties) {
      if (!ts.isPropertyAssignment(property)) continue;
      const name = ts.isIdentifier(property.name) || ts.isStringLiteral(property.name) ? property.name.text : null;
      if (name !== null) result[name] = literal(property.initializer);
    }
    return result;
  }
  return undefined;
}
function findArrayDeclaration(source, fileName, variableName) {
  const ast = parseAst(source, fileName);
  let result;
  function visit(node) {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === variableName) {
      const initializer = unwrap(node.initializer);
      if (initializer && ts.isArrayLiteralExpression(initializer)) result = literal(initializer);
    }
    ts.forEachChild(node, visit);
  }
  visit(ast);
  if (!Array.isArray(result)) failures.push(fileName + ': expected literal array declaration "' + variableName + '".');
  return Array.isArray(result) ? result : [];
}
function requiredText(value, label) {
  if (typeof value !== 'string' || !value.trim()) failures.push(label + ': required text is missing.');
}
function requiredHttps(value, label) {
  if (!validHttps(value)) failures.push(label + ': expected a valid HTTPS URL.');
}
function requiredDate(value, label) {
  if (!validDate(value)) failures.push(label + ': expected a real YYYY-MM-DD date.');
}

const publicationSource = await read('src/data/research-publications.json');
let publications = [];
try {
  publications = JSON.parse(publicationSource);
  if (!Array.isArray(publications)) throw new Error('Expected a JSON array.');
} catch (error) {
  failures.push('Publication catalogue: invalid JSON or non-array root (' + error.message + ').');
}
uniqueIds(publications, 'Publication catalogue');
for (const item of publications) {
  const label = 'Publication ' + (item?.id ?? '(missing id)');
  for (const field of ['title', 'publisher', 'venue', 'summary']) requiredText(item?.[field], label + ' ' + field);
  requiredHttps(item?.url, label + ' publisher URL');
  if (!Array.isArray(item?.authors) || item.authors.length === 0 || item.authors.some((author) => typeof author !== 'string' || !author.trim())) {
    failures.push(label + ': authors must be a non-empty list of names.');
  }
  if (!Number.isInteger(item?.year) || item.year < 1800 || item.year > new Date().getUTCFullYear() + 1) {
    failures.push(label + ': publication year is outside the accepted range.');
  }
  if (item?.doi && !/^10\.\d{4,9}\/\S+$/i.test(item.doi)) failures.push(label + ': malformed DOI value.');
  if (item?.metadataUrl) requiredHttps(item.metadataUrl, label + ' metadata URL');
}

const researchers = findArrayDeclaration(await read('src/data/researchers.ts'), 'src/data/researchers.ts', 'researchers');
uniqueIds(researchers, 'Researcher directory');
const researcherStatuses = new Set(['verified', 'partial', 'candidate']);
const roleTypes = new Set(['academic', 'institutional', 'industry', 'communicator']);
for (const person of researchers) {
  const label = 'Researcher ' + (person?.id ?? '(missing id)');
  for (const field of ['name', 'role', 'org', 'focus', 'bio', 'url', 'initials']) requiredText(person?.[field], label + ' ' + field);
  requiredHttps(person?.url, label + ' profile URL');
  if (!roleTypes.has(person?.roleType)) failures.push(label + ': unsupported roleType.');
  if (!researcherStatuses.has(person?.verificationStatus)) failures.push(label + ': unsupported verificationStatus.');
  requiredDate(person?.lastVerified, label + ' lastVerified');
  if (!Array.isArray(person?.domains) || person.domains.length === 0) failures.push(label + ': at least one research domain is required.');
  if (!Array.isArray(person?.sources) || person.sources.length === 0) failures.push(label + ': at least one field-level source is required.');
  else for (const [index, source] of person.sources.entries()) {
    const sourceLabel = label + ' source ' + (index + 1);
    requiredText(source?.name, sourceLabel + ' name');
    requiredHttps(source?.url, sourceLabel + ' URL');
    requiredDate(source?.verifiedAt, sourceLabel + ' verifiedAt');
    if (!Array.isArray(source?.fields) || source.fields.length === 0) failures.push(sourceLabel + ': supported fields must be explicit.');
  }
  if (person?.portrait) {
    requiredHttps(person.portrait.url, label + ' portrait URL');
    requiredHttps(person.portrait.sourceUrl, label + ' portrait attribution URL');
    requiredText(person.portrait.licence, label + ' portrait licence');
  }
  if (Array.isArray(person?.selectedPublications)) for (const [index, publication] of person.selectedPublications.entries()) {
    requiredText(publication?.title, label + ' selected publication ' + (index + 1));
    requiredHttps(publication?.url, label + ' selected publication URL');
    if (!Number.isInteger(publication?.year)) failures.push(label + ': selected publication year must be an integer.');
  }
}

const registers = findArrayDeclaration(await read('src/data/institution-directories.ts'), 'src/data/institution-directories.ts', 'institutionDirectories');
uniqueIds(registers, 'Institution register directory');
const registerTypes = new Set(['licensed-entity-register', 'supervised-entity-list', 'authority-directory', 'systemic-classification']);
const updateCadences = new Set(['daily', 'weekly', 'monthly', 'quarterly', 'annual', 'irregular', 'not-stated']);
const apiAccessTypes = new Set(['public-api', 'download', 'web-register', 'static-publication', 'not-documented']);
for (const entry of registers) {
  const label = 'Institution register ' + (entry?.id ?? '(missing id)');
  for (const field of ['authority', 'title', 'coverage', 'limitations']) requiredText(entry?.[field], label + ' ' + field);
  requiredHttps(entry?.url, label + ' official register URL');
  requiredDate(entry?.lastChecked, label + ' lastChecked');
  if (!Array.isArray(entry?.jurisdictions) || entry.jurisdictions.length === 0) failures.push(label + ': jurisdictions are required.');
  if (!Array.isArray(entry?.institutionTypes) || entry.institutionTypes.length === 0) failures.push(label + ': institution types are required.');
  if (!registerTypes.has(entry?.registerType)) failures.push(label + ': unsupported registerType.');
  if (!updateCadences.has(entry?.updateCadence)) failures.push(label + ': unsupported updateCadence.');
  if (!apiAccessTypes.has(entry?.apiAccess)) failures.push(label + ': unsupported apiAccess.');
  if (entry?.sourceDate && !validSourceDate(entry.sourceDate)) failures.push(label + ' sourceDate: expected YYYY, YYYY-MM or a real YYYY-MM-DD publication date.');
  if (entry?.apiUrl) requiredHttps(entry.apiUrl, label + ' API URL');
}

const datasetPage = await read('src/pages/[locale]/datasets/index.astro');
const frontmatter = datasetPage.match(/^---\s*\n([\s\S]*?)\n---/);
if (!frontmatter) failures.push('Dataset catalogue: Astro frontmatter could not be located.');
const datasets = frontmatter ? findArrayDeclaration(frontmatter[1], 'src/pages/[locale]/datasets/index.astro', 'records') : [];
uniqueIds(datasets, 'Dataset catalogue');
const datasetStatuses = new Set(['verified', 'partial']);
for (const item of datasets) {
  const label = 'Dataset ' + (item?.id ?? '(missing id)');
  for (const field of ['provider', 'dataset', 'title', 'coverage', 'frequency', 'unit', 'series', 'cadence', 'api', 'status']) requiredText(item?.[field], label + ' ' + field);
  for (const field of ['apiUrl', 'sourceUrl', 'methodUrl']) requiredHttps(item?.[field], label + ' ' + field);
  if (!datasetStatuses.has(item?.status)) failures.push(label + ': status must be verified or partial.');
  if (item?.status === 'partial' && !/exact series key|no universal series key|exact series key requires|series key must be resolved/i.test(item?.series ?? '')) {
    warnings.push(label + ': partial status should explain why a series-level identifier is not available.');
  }
  if (item?.status === 'verified' && /not available|not stated|requires .* selection/i.test(item?.series ?? '')) {
    failures.push(label + ': verified status conflicts with an unresolved series identifier.');
  }
}

const localesSource = await read('src/data/locales.ts');
for (const [label, source] of [
  ['Research route', await read('src/pages/[locale]/research/index.astro')],
  ['Dataset route', datasetPage]
]) {
  if (!source.includes('getStaticPaths') || !source.includes('locales.map')) failures.push(label + ': canonical localized static route generation is missing.');
}
for (const locale of ['en', 'fa', 'ar', 'zh-cn', 'es', 'hi', 'fr']) {
  if (!localesSource.includes("'" + locale + "'") && !localesSource.includes('"' + locale + '"')) failures.push('Canonical locale registry is missing ' + locale + '.');
}

const counts = {
  publications: publications.length,
  researchers: researchers.length,
  institutionRegisters: registers.length,
  datasetRecords: datasets.length,
  verifiedDatasetRecords: datasets.filter((item) => item.status === 'verified').length,
  partialDatasetRecords: datasets.filter((item) => item.status === 'partial').length
};
if (failures.length) {
  console.error('Research/Data/Directory integrity checks failed:');
  for (const failure of failures) console.error(' - ' + failure);
  process.exitCode = 1;
} else console.log('Research/Data/Directory integrity checks passed.');
console.log('Catalogue counts:', JSON.stringify(counts));
for (const warning of warnings) console.warn('Warning: ' + warning);
