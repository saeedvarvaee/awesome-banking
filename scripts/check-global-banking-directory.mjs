import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadLocaleRegistry } from './lib/locale-registry.mjs';
import ts from 'typescript';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourcePath = path.join(root, 'src/data/global-banking-directory.ts');
const source = await readFile(sourcePath, 'utf8');
const ast = ts.createSourceFile(sourcePath, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
const failures = [];

function keyName(node) {
  return ts.isIdentifier(node) || ts.isStringLiteral(node) ? node.text : null;
}
function literal(node) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isNumericLiteral(node)) return Number(node.text);
  if (node.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (node.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (node.kind === ts.SyntaxKind.NullKeyword) return null;
  if (ts.isArrayLiteralExpression(node)) return node.elements.map(literal);
  if (ts.isObjectLiteralExpression(node)) {
    const value = {};
    for (const property of node.properties) {
      if (!ts.isPropertyAssignment(property)) continue;
      const key = keyName(property.name);
      if (key !== null) value[key] = literal(property.initializer);
    }
    return value;
  }
  return undefined;
}

const arrays = {};
function visit(node) {
  if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name)
    && node.initializer && ts.isArrayLiteralExpression(node.initializer)) {
    const name = node.name.text;
    if (['countries', 'bankSeeds', 'organizationSeeds', 'sources', 'relationships'].includes(name)) {
      arrays[name] = literal(node.initializer);
    }
  }
  ts.forEachChild(node, visit);
}
visit(ast);
if (ast.parseDiagnostics.length) failures.push('Directory registry has TypeScript syntax errors.');
for (const name of ['countries', 'bankSeeds', 'organizationSeeds', 'sources', 'relationships']) {
  if (!Array.isArray(arrays[name])) failures.push('Missing literal registry array: ' + name);
}

const countries = arrays.countries ?? [];
const banks = arrays.bankSeeds ?? [];
const organizations = arrays.organizationSeeds ?? [];
const sources = arrays.sources ?? [];
const relationships = arrays.relationships ?? [];
const validRegions = new Set([
  'Europe', 'North America', 'Asia-Pacific', 'Middle East',
  'Africa', 'Latin America & Caribbean', 'Global',
]);
const validStatuses = new Set(['verified', 'partially-verified', 'historical', 'needs-review', 'unverified']);
const validRelationshipTypes = new Set([
  'central-bank-of', 'headquartered-in', 'supervises', 'member-of',
  'partner-of', 'researches', 'provides-infrastructure',
]);
const sourceIds = new Set(sources.map(source => source.id));
const countryByCode = new Map(countries.map(country => [country.code, country]));
const bankById = new Map(banks.map(bank => [bank[0], bank]));
const entityIds = new Set([
  ...banks.map(bank => bank[0]),
  ...organizations.map(organization => organization[0]),
  ...countries.map(country => 'country-' + country.code),
]);

function unique(items, key, label) {
  const values = items.map(item => Array.isArray(item) ? item[0] : item[key]);
  if (new Set(values).size !== values.length) failures.push('Duplicate ' + label + ' identifiers.');
}
function validDate(value) {
  return typeof value === 'string'
    && /^\d{4}-\d{2}-\d{2}$/.test(value)
    && !Number.isNaN(Date.parse(value + 'T00:00:00Z'))
    && new Date(value + 'T00:00:00Z').toISOString().slice(0, 10) === value;
}
function validHttps(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && Boolean(url.hostname) && !url.username && !url.password;
  } catch {
    return false;
  }
}
function validateSourceReferences(ids, label) {
  if (!Array.isArray(ids) || ids.length === 0 || ids.some(id => !sourceIds.has(id))) {
    failures.push('Missing or unknown source references: ' + label);
  }
}

unique(countries, 'code', 'country codes');
unique(banks, 'id', 'institutions');
unique(organizations, 'id', 'organizations');
unique(sources, 'id', 'sources');
unique(relationships, 'id', 'relationships');

for (const country of countries) {
  if (!/^[A-Z]{2}$/.test(country.code ?? '')) failures.push('Invalid ISO alpha-2 country code: ' + country.code);
  if (!country.name?.trim() || !validRegions.has(country.region)) failures.push('Missing country name or invalid region: ' + country.code);
  validateSourceReferences(country.sourceReferences, 'country ' + country.code);
  if (country.centralBankId && !bankById.has(country.centralBankId)) failures.push('Broken central-bank reference for ' + country.code);
  if (country.centralBankId && country.coverageStatus !== 'selective') failures.push('Country with central-bank link must be marked selective: ' + country.code);
  if (!country.centralBankId && country.coverageStatus !== 'not-yet-profiled') failures.push('Country without central-bank link must be marked not-yet-profiled: ' + country.code);
  if (!validStatuses.has(country.verificationStatus)) failures.push('Invalid country verification status: ' + country.code);
  if (!Array.isArray(country.limitations) || country.limitations.length === 0) failures.push('Country limitations are required: ' + country.code);
}

for (const seed of banks) {
  const [id, name, countryCode, region, category, subtype, website, sourceId] = seed;
  const country = countryByCode.get(countryCode);
  if (!name || !country || !validRegions.has(region) || !subtype) failures.push('Invalid institution seed: ' + id);
  if (!['central-bank', 'monetary-authority'].includes(category)) failures.push('Invalid institution category: ' + id);
  if (!sourceIds.has(sourceId)) failures.push('Missing institution source reference: ' + id);
  if (country && country.region !== region) failures.push('Institution and country region mismatch: ' + id);
  if (!validHttps(website)) failures.push('Invalid institution website: ' + id);
}

for (const seed of organizations) {
  const [id, name, region, category, scope, description, website, sourceId] = seed;
  if (!name || !validRegions.has(region) || !description) failures.push('Invalid organization seed: ' + id);
  if (!['international-financial-institution', 'standard-setter', 'supervisory-organization', 'industry-association', 'financial-infrastructure', 'development-network'].includes(category)) failures.push('Invalid organization category: ' + id);
  if (!['regional', 'global'].includes(scope)) failures.push('Invalid organization scope: ' + id);
  if (!sourceIds.has(sourceId)) failures.push('Missing organization source reference: ' + id);
  if (!validHttps(website)) failures.push('Invalid organization website: ' + id);
}

for (const source of sources) {
  if (!source.title?.trim() || !source.organization?.trim() || !source.claimSupported?.trim()) {
    failures.push('Incomplete source metadata: ' + source.id);
  }
  if (!['official-website', 'official-register', 'official-publication', 'academic', 'reputable-secondary'].includes(source.sourceType)) {
    failures.push('Invalid source type: ' + source.id);
  }
  if (!validHttps(source.url)) failures.push('Invalid evidence URL: ' + source.id);
  for (const field of ['publicationDate', 'accessedAt']) {
    if (source[field] !== undefined && !validDate(source[field])) failures.push('Invalid ' + field + ' for source ' + source.id);
  }
}

const relationshipTuples = new Map();
for (const relationship of relationships) {
  if (typeof relationship.id !== 'string' || !relationship.id || typeof relationship.sourceId !== 'string' || !relationship.sourceId || typeof relationship.targetId !== 'string' || !relationship.targetId || typeof relationship.note !== 'string' || !relationship.note.trim()) {
    failures.push('Incomplete relationship record: ' + (relationship.id ?? '(unknown)'));
  }
  if (!entityIds.has(relationship.sourceId)) failures.push('Unknown relationship source entity: ' + relationship.id);
  if (!entityIds.has(relationship.targetId)) failures.push('Unknown relationship target entity: ' + relationship.id);
  if (relationship.sourceId === relationship.targetId) failures.push('Self-referencing relationship: ' + relationship.id);
  if (!validRelationshipTypes.has(relationship.type)) failures.push('Invalid relationship type: ' + relationship.id);
  if (!validStatuses.has(relationship.verificationStatus)) failures.push('Invalid or missing relationship verification status: ' + relationship.id);
  if (!validDate(relationship.recordedAt)) failures.push('Relationship requires a valid registry-recorded date: ' + relationship.id);
  for (const field of ['validFrom', 'validTo', 'lastVerified']) {
    if (relationship[field] !== undefined && !validDate(relationship[field])) {
      failures.push('Invalid relationship ' + field + ' date: ' + relationship.id);
    }
  }
  if (relationship.validFrom && relationship.validTo && relationship.validFrom >= relationship.validTo) {
    failures.push('Relationship validity interval must have validTo after validFrom: ' + relationship.id);
  }
  if (relationship.verificationStatus === 'historical' && !relationship.validTo) {
    failures.push('Historical relationship requires an end date: ' + relationship.id);
  }
  if (relationship.supersededBy !== undefined && (typeof relationship.supersededBy !== 'string' || relationship.supersededBy === relationship.id)) {
    failures.push('Invalid relationship supersession reference: ' + relationship.id);
  }
  if (relationship.supersededBy && relationship.verificationStatus !== 'historical') {
    failures.push('A superseded relationship must be marked historical: ' + relationship.id);
  }
  if (relationship.verificationStatus === 'verified' && !relationship.lastVerified) {
    failures.push('Verified relationship requires a dated verification event: ' + relationship.id);
  }
  validateSourceReferences(relationship.sourceReferenceIds, 'relationship ' + relationship.id);

  const tuple = [relationship.sourceId, relationship.targetId, relationship.type].join('|');
  const versions = relationshipTuples.get(tuple) ?? [];
  for (const previous of versions) {
    const previousStart = previous.validFrom ?? '0000-01-01';
    const previousEnd = previous.validTo ?? '9999-12-31';
    const currentStart = relationship.validFrom ?? '0000-01-01';
    const currentEnd = relationship.validTo ?? '9999-12-31';
    if (currentStart < previousEnd && previousStart < currentEnd) {
      failures.push('Overlapping temporal versions for relationship tuple: ' + tuple);
    }
  }
  versions.push(relationship);
  relationshipTuples.set(tuple, versions);

  if (relationship.type === 'central-bank-of') {
    const bank = bankById.get(relationship.sourceId);
    const targetId = typeof relationship.targetId === 'string' ? relationship.targetId : '';
    const countryCode = targetId.startsWith('country-')
      ? targetId.slice('country-'.length)
      : '';
    const country = countryByCode.get(countryCode);
    if (!bank || !country) {
      failures.push('Central-bank relationship must connect a known institution to a known country: ' + relationship.id);
    } else {
      if (bank[2] !== countryCode) failures.push('Central-bank relationship jurisdiction mismatch: ' + relationship.id);
      if (!relationship.validTo && relationship.verificationStatus !== 'historical' && country.centralBankId !== relationship.sourceId) failures.push('Current central-bank relationship disagrees with country registry: ' + relationship.id);
    }
  }

  if (relationship.verificationStatus === 'verified') {
    const evidenceIds = Array.isArray(relationship.sourceReferenceIds) ? relationship.sourceReferenceIds : [];
    const evidence = evidenceIds
      .map(id => sources.find(source => source.id === id))
      .filter(Boolean);
    if (!evidence.some(source => /mandate|jurisdiction|supervis|legal authority|statutory/i.test(source.claimSupported))) {
      failures.push('Verified relationship lacks source evidence for legal mandate or jurisdiction: ' + relationship.id);
    }
  }
}

const relationshipById = new Map(relationships.map(relationship => [relationship.id, relationship]));
for (const relationship of relationships) {
  if (relationship.supersededBy) {
    const successor = relationshipById.get(relationship.supersededBy);
    if (!successor) failures.push('Unknown superseding relationship ID: ' + relationship.id);
    else {
      if (!relationship.validTo) failures.push('Superseded relationship requires validTo: ' + relationship.id);
      if (successor.type !== relationship.type || successor.targetId !== relationship.targetId) {
        failures.push('Superseding relationship must preserve relationship type and target: ' + relationship.id);
      }
      if (relationship.validTo && successor.validFrom && successor.validFrom < relationship.validTo) {
        failures.push('Successor relationship starts before its predecessor ends: ' + relationship.id);
      }
    }
  }
  const visited = new Set([relationship.id]);
  let cursor = relationship;
  while (cursor.supersededBy && relationshipById.has(cursor.supersededBy)) {
    cursor = relationshipById.get(cursor.supersededBy);
    if (visited.has(cursor.id)) {
      failures.push('Relationship supersession cycle detected: ' + relationship.id);
      break;
    }
    visited.add(cursor.id);
  }
}

const currentRegistryCentralBankRelationships = relationships.filter(relationship =>
  relationship.type === 'central-bank-of' && !relationship.validTo && relationship.verificationStatus !== 'historical',
);
for (const country of countries) {
  if (country.centralBankId) {
    const matches = currentRegistryCentralBankRelationships.filter(relationship =>
      relationship.sourceId === country.centralBankId
      && relationship.targetId === 'country-' + country.code,
    );
    if (matches.length !== 1) failures.push('Country must have exactly one active matching central-bank relationship: ' + country.code);
  } else if (currentRegistryCentralBankRelationships.some(relationship =>
    relationship.targetId === 'country-' + country.code,
  )) {
    failures.push('Country without centralBankId cannot have an active central-bank relationship: ' + country.code);
  }
}

if (countries.length !== 20) failures.push('Expected 20 country profiles; found ' + countries.length + '.');
if (banks.length < 10) failures.push('Institution seed coverage unexpectedly small: ' + banks.length + '.');
if (organizations.length < 6) failures.push('Organization seed coverage unexpectedly small: ' + organizations.length + '.');
if (currentRegistryCentralBankRelationships.length !== countries.filter(country => country.centralBankId).length) {
  failures.push('Relationship registry must account for every country with a central-bank reference.');
}
if (!source.includes('humanReviewRequired:true') || !source.includes('publicationApproved:false')) {
  failures.push('Person profile model must enforce human review before publication.');
}

const locales = (await loadLocaleRegistry()).map((locale) => locale.code);
const profiles = [...banks.map(seed => seed[0]), ...organizations.map(seed => seed[0])];
const base = '/awesome-banking';
for (const locale of locales) {
  const routes = [
    path.join(root, 'dist', locale, 'directory', 'index.html'),
    ...profiles.map(id => path.join(root, 'dist', locale, 'directory', id, 'index.html')),
    ...countries.map(country => path.join(root, 'dist', locale, 'directory', 'countries', country.code, 'index.html')),
  ];
  for (const route of routes) {
    try {
      await access(route);
    } catch {
      failures.push('Missing generated route: ' + path.relative(path.join(root, 'dist'), route));
    }
  }
  const landing = await readFile(path.join(root, 'dist', locale, 'directory', 'index.html'), 'utf8').catch(() => '');
  for (const marker of ['dir-query', 'dir-type', 'dir-region', 'dir-country', 'aria-live', 'data-search']) {
    if (!landing.includes(marker)) failures.push('Directory search/filter control missing ' + marker + ' on ' + locale + '.');
  }
}

const sitemap = await readFile(path.join(root, 'dist', 'sitemap.xml'), 'utf8').catch(() => '');
for (const locale of locales) {
  if (!sitemap.includes(base + '/' + locale + '/directory/')) failures.push('Directory landing route missing from sitemap: ' + locale);
  for (const id of profiles) {
    if (!sitemap.includes(base + '/' + locale + '/directory/' + id + '/')) failures.push('Profile route missing from sitemap: ' + locale + '/' + id);
  }
  for (const country of countries) {
    if (!sitemap.includes(base + '/' + locale + '/directory/countries/' + country.code + '/')) {
      failures.push('Country route missing from sitemap: ' + locale + '/' + country.code);
    }
  }
}

if (failures.length) {
  console.error('Global Banking Directory validation failed:');
  for (const failure of failures) console.error('- ' + failure);
  process.exit(1);
}

console.log(
  'Global Banking Directory validation passed: '
  + banks.length + ' institutions, '
  + organizations.length + ' organizations, '
  + countries.length + ' country profiles, '
  + sources.length + ' source records, '
  + relationships.length + ' relationship records (' + currentRegistryCentralBankRelationships.length + ' current registry links), '
  + profiles.length + ' entity profiles and '
  + locales.length + ' localized route sets. '
  + 'Unique IDs, ISO alpha-2 syntax, entity references, relationship provenance and verification states, '
  + 'HTTPS sources, country-to-central-bank consistency, person-review guardrails, search controls, '
  + 'generated routes and sitemap entries checked.',
);
