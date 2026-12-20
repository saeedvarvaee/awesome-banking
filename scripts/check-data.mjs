import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const sourcePath = new URL('../src/data/knowledge.ts', import.meta.url);
const categoryLocalePath = new URL('../src/data/category-locales.ts', import.meta.url);
const guidePath = new URL('../src/data/category-guides.ts', import.meta.url);
const resourceLocalePath = new URL('../src/data/resource-locales.ts', import.meta.url);
const source = await readFile(sourcePath, 'utf8');
const categoryLocaleSource = await readFile(categoryLocalePath, 'utf8');
const guideSource = await readFile(guidePath, 'utf8');
const resourceLocaleSource = await readFile(resourceLocalePath, 'utf8');
const failures = [];

function propertyName(name) {
  return ts.isIdentifier(name) || ts.isStringLiteral(name) ? name.text : null;
}

function readStaticValue(node) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isNumericLiteral(node)) return Number(node.text);
  if (node.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (node.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (node.kind === ts.SyntaxKind.NullKeyword) return null;
  if (ts.isArrayLiteralExpression(node)) return node.elements.map(readStaticValue);
  if (ts.isObjectLiteralExpression(node)) {
    const result = {};
    for (const property of node.properties) {
      if (!ts.isPropertyAssignment(property)) continue;
      const key = propertyName(property.name);
      if (key !== null) result[key] = readStaticValue(property.initializer);
    }
    return result;
  }
  return undefined;
}

function readExportedArray(variableName) {
  const ast = ts.createSourceFile(sourcePath.pathname, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  if (ast.parseDiagnostics.length) {
    failures.push('TypeScript parser reported syntax errors in knowledge.ts.');
    return [];
  }
  let value;
  function visit(node) {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === variableName && node.initializer && ts.isArrayLiteralExpression(node.initializer)) {
      value = readStaticValue(node.initializer);
    }
    ts.forEachChild(node, visit);
  }
  visit(ast);
  if (!Array.isArray(value)) failures.push('Could not read the canonical ' + variableName + ' array from knowledge.ts.');
  return Array.isArray(value) ? value : [];
}

const categories = readExportedArray('categories');
const resources = readExportedArray('resources');
const categoryIds = categories.map((category) => category.id);
const editorialReviewDates = resources.flatMap((resource) => [resource.lastEditorialReview, resource.lastVerified].filter(Boolean));

function isValidIsoDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

for (const date of editorialReviewDates) {
  if (!isValidIsoDate(date)) failures.push('Invalid editorial or verification date: ' + date + '. Use a real YYYY-MM-DD date.');
}
if (categoryIds.length !== 35) failures.push('Expected 35 banking categories; found ' + categoryIds.length + '.');

const localizedIdBlock = categoryLocaleSource.match(/const ids = \[([\s\S]*?)\] as const;/)?.[1] ?? '';
const localizedIds = [...localizedIdBlock.matchAll(/'([^']+)'/g)].map((match) => match[1]);
if (localizedIds.length !== categoryIds.length || localizedIds.some((id, index) => id !== categoryIds[index])) {
  failures.push('Localized category registry does not match the canonical category IDs and order.');
}

const localizedArrays = [...categoryLocaleSource.matchAll(/(titles|descriptions): \[([\s\S]*?)\n    \],/g)];
if (localizedArrays.length !== 12) failures.push('Expected title and description arrays for six non-English locales; found ' + localizedArrays.length + '.');
for (const match of localizedArrays) {
  const count = [...match[2].matchAll(/'[^'\n]*'/g)].length;
  if (count !== categoryIds.length) failures.push('Localized ' + match[1] + ' array has ' + count + ' entries; expected ' + categoryIds.length + '.');
}

const guideIds = [...guideSource.matchAll(/^  (?:'([^']+)'|([a-z0-9-]+)): \{/gm)].map((match) => match[1] ?? match[2]);
if (guideIds.length !== categoryIds.length || categoryIds.some((id) => !guideIds.includes(id))) {
  failures.push('Practical field-guide coverage must match all canonical categories.');
}

const localizedResourceBlocks = [...resourceLocaleSource.matchAll(/^  (?:'([^']+)'|([a-z0-9-]+)): \{([\s\S]*?)\n  \},/gm)];
// Resource pages fall back to the canonical English description when a translation
// has not yet been editorially supplied. Validate every translation block that exists,
// without making optional translations a production-build failure.
if (localizedResourceBlocks.length > resources.length) {
  failures.push('Localized resource summaries outnumber canonical resources.');
}
const localizedResourceIds = localizedResourceBlocks.map((match) => match[1] ?? match[2]);
for (const match of localizedResourceBlocks) {
  const id = match[1] ?? match[2];
  const block = match[3];
  for (const locale of ['fa', 'ar', 'zh-cn', 'es', 'hi', 'fr']) {
    if (!new RegExp("^    (?:'" + locale + "'|" + locale.replace('-', '\\-') + "):", 'm').test(block)) {
      failures.push('Missing ' + locale + ' resource summary for ' + id + '.');
    }
  }
}

if (resources.length < 60) failures.push('Expected at least 60 structured resources; found ' + resources.length + '.');
const unique = (values, label) => {
  const duplicates = values.filter((value, index) => values.indexOf(value) !== index);
  for (const value of [...new Set(duplicates)]) failures.push('Duplicate ' + label + ': ' + value);
};
unique(categoryIds, 'category id');
unique(resources.map((resource) => resource.id), 'resource id');
// Multiple entries may intentionally share an institutional homepage when the
// publisher does not expose a distinct landing page for each banking topic.
unique(localizedResourceIds, 'localized resource id');

const categorySet = new Set(categoryIds);
const fundamentals = resources.filter((resource) => resource.categories?.includes('banking-fundamentals'));
const requiredFundamentalsTypes = ['institution', 'standard', 'research', 'data', 'tool', 'learning'];
const missingFundamentalsTypes = requiredFundamentalsTypes.filter((type) => !fundamentals.some((resource) => resource.type === type));
if (fundamentals.length < 25) failures.push('Banking Fundamentals must have at least 25 curated resources; found ' + fundamentals.length + '.');
if (missingFundamentalsTypes.length) failures.push('Banking Fundamentals is missing resource types: ' + missingFundamentalsTypes.join(', '));
const expectedFundamentalsIds = [
  'imf-fsi-guide', 'imf-fsi-dataset', 'ecb-prudential-statistics', 'bis-locational-banking-statistics',
  'bis-consolidated-banking-statistics', 'fdic-quarterly-banking-profile', 'fdic-bankfind-api',
  'ffiec-uniform-bank-performance-report', 'ffiec-call-report-bulk-data', 'fred-api-documentation',
  'federal-reserve-h8', 'basel-core-principles-2024', 'ifrs-7-financial-instruments-disclosures',
  'ifrs-9-financial-instruments', 'oxford-handbook-banking-4e', 'wiley-principles-banking-2e',
  'aba-principles-banking-13e', 'openstax-financial-institutions', 'khan-money-banking', 'imf-fsi-course',
  'diamond-dybvig-bank-runs-1983', 'diamond-financial-intermediation-1984',
  'berger-bouwman-liquidity-creation-2009', 'bank-england-money-creation-modern-economy',
  'imf-financial-sector-assessment-program', 'bis-international-banking-statistics'
];
for (const id of expectedFundamentalsIds) {
  if (!fundamentals.some((resource) => resource.id === id)) failures.push('Missing Banking Fundamentals source: ' + id);
  if (!localizedResourceIds.includes(id)) failures.push('Missing six-locale resource summaries for Banking Fundamentals source: ' + id);
}
for (const resource of resources) {
  // Missing locale blocks use localizedResourceDescription's English fallback.
  if (!resource.id || !resource.title?.trim() || !resource.publisher?.trim()) failures.push('Missing ID, title or publisher: ' + (resource.id ?? '(unknown)'));
  if ((resource.description ?? '').trim().length < 45) failures.push('Description is too short: ' + resource.id);
  if (!/^https:\/\//.test(resource.url ?? '')) failures.push('Resource URL must use HTTPS: ' + resource.id);
  if (!Array.isArray(resource.categories) || !resource.categories.length) failures.push('Resource has no category: ' + resource.id);
  for (const category of resource.categories ?? []) if (!categorySet.has(category)) failures.push('Unknown category "' + category + '" in ' + resource.id);
  if (resource.lastEditorialReview && !isValidIsoDate(resource.lastEditorialReview)) failures.push('Invalid lastEditorialReview for ' + resource.id);
  if (resource.lastVerified && !isValidIsoDate(resource.lastVerified)) failures.push('Invalid lastVerified for ' + resource.id);
  if (resource.canonicalUrl && !/^https:\/\//.test(resource.canonicalUrl)) failures.push('canonicalUrl must use HTTPS: ' + resource.id);
  if (resource.difficulty && !['introductory', 'intermediate', 'advanced', 'reference'].includes(resource.difficulty)) failures.push('Invalid difficulty for ' + resource.id);
  if (resource.maintenanceStatus && !['active', 'stable', 'limited', 'archived', 'unknown'].includes(resource.maintenanceStatus)) failures.push('Invalid maintenanceStatus for ' + resource.id);
  if (!Array.isArray(resource.provenanceReviewHistory) || resource.provenanceReviewHistory.length === 0) failures.push('Missing provenance review history for ' + resource.id);
  for (const entry of resource.provenanceReviewHistory ?? []) {
    if (!isValidIsoDate(entry.date)) failures.push('Invalid provenance review-history date for ' + resource.id);
    if (!['metadata-added', 'metadata-rechecked', 'needs-primary-source', 'record-reviewed', 'link-checked', 'metadata-corrected', 'review-deferred'].includes(entry.action)) failures.push('Invalid provenance review-history action for ' + resource.id);
    if (typeof entry.note !== 'string' || entry.note.trim().length < 20) failures.push('Missing provenance review-history note for ' + resource.id);
    if (!['source-origin', 'primary-source-gap', 'resource-metadata', 'destination-link', 'editorial-content', 'jurisdiction', 'licence', 'translation'].includes(entry.scope)) failures.push('Invalid or missing provenance review-history scope for ' + resource.id);
    if (!['recorded', 'pending', 'confirmed', 'corrected', 'not-assessed', 'rechecked'].includes(entry.outcome)) failures.push('Invalid or missing provenance review-history outcome for ' + resource.id);
    if (entry.action === 'needs-primary-source' && (entry.scope !== 'primary-source-gap' || entry.outcome !== 'pending')) failures.push('Primary-source gap must be explicitly marked pending for ' + resource.id);
  }
  if (resource.provenance !== undefined) {
    const provenance = resource.provenance;
    const sourceKinds = ['official-institution', 'regulator', 'standards-body', 'official-data', 'professional-association', 'open-source-project', 'publisher', 'research-institution'];
    const evidenceBases = ['official-site', 'official-documentation', 'official-standard-page', 'official-data-portal', 'official-repository'];
    if (!provenance || typeof provenance !== 'object') failures.push('Invalid provenance object for ' + resource.id);
    else {
      if (!sourceKinds.includes(provenance.sourceKind)) failures.push('Invalid provenance sourceKind for ' + resource.id);
      if (!evidenceBases.includes(provenance.basis)) failures.push('Invalid provenance basis for ' + resource.id);
      const claimScopes = ['publisher-identity', 'institutional-role', 'regulatory-authority', 'standard-setting-authority', 'official-data-publication', 'professional-association-identity', 'repository-ownership'];
      if (!claimScopes.includes(provenance.claimScope)) failures.push('Missing or invalid provenance claimScope for ' + resource.id);
      if (typeof provenance.evidenceUrl !== 'string' || !/^https:\/\//.test(provenance.evidenceUrl)) failures.push('Provenance evidenceUrl must use HTTPS for ' + resource.id);
      else {
        try {
          const evidence = new URL(provenance.evidenceUrl);
          if (evidence.protocol !== 'https:' || !evidence.hostname || evidence.username || evidence.password) failures.push('Invalid first-party evidence URL for ' + resource.id);
        } catch {
          failures.push('Malformed provenance evidenceUrl for ' + resource.id);
        }
      }
    }
  }
  if (resource.provenance === undefined && !resource.provenanceReviewHistory?.some((entry) => entry.action === 'needs-primary-source')) failures.push('Missing provenance must have an explicit primary-source follow-up for ' + resource.id);
  if (resource.license !== undefined && !resource.license.trim()) failures.push('Blank license metadata for ' + resource.id);
  for (const field of ['jurisdiction', 'audience']) if (resource[field] !== undefined && (!Array.isArray(resource[field]) || resource[field].some((value) => typeof value !== 'string' || !value.trim()))) failures.push('Invalid ' + field + ' metadata for ' + resource.id);
}

if (failures.length) {
  console.error('Resource registry validation failed:');
  for (const failure of failures) console.error('- ' + failure);
  process.exit(1);
}
const provenanceCount = resources.filter((resource) => resource.provenance !== undefined).length;
const missingProvenanceCount = resources.length - provenanceCount;
const claimScopeCount = resources.filter((resource) => resource.provenance?.claimScope !== undefined).length;
const historyCount = resources.filter((resource) => Array.isArray(resource.provenanceReviewHistory) && resource.provenanceReviewHistory.length > 0).length;
const reviewEventCount = resources.reduce((total, resource) => total + (resource.provenanceReviewHistory?.length ?? 0), 0);
const primarySourcePendingCount = resources.filter((resource) => resource.provenanceReviewHistory?.some((entry) => entry.action === 'needs-primary-source')).length;
console.log('Resource registry validation passed: ' + categoryIds.length + ' canonical categories, ' + resources.length + ' resources, ' + provenanceCount + ' structured provenance records, ' + claimScopeCount + ' records with required claim scope, ' + missingProvenanceCount + ' records without first-party provenance, ' + historyCount + ' records with review history, ' + reviewEventCount + ' review events and ' + primarySourcePendingCount + ' records flagged for primary-source follow-up; metadata types, review scopes, outcomes, dates, URLs and taxonomy references checked.');
