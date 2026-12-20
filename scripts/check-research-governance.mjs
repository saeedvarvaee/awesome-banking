import { readFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFile(path.join(root, file), 'utf8');
const requiredFiles = [
  'docs/research/RESEARCH_METHODOLOGY.md','docs/research/SOURCE_EVALUATION_POLICY.md',
  'docs/research/EDITORIAL_RESEARCH_POLICY.md','docs/research/INSTITUTIONAL_SOURCE_DIRECTORY.md',
  'docs/research/STANDARDS_AND_REGULATORY_FRAMEWORKS.md','docs/research/ACADEMIC_RESEARCH_DIRECTORY.md',
  'docs/research/OPEN_DATA_AND_API_DIRECTORY.md','docs/research/OPEN_SOURCE_BANKING_DIRECTORY.md',
  'docs/research/RESOURCE_DISCOVERY_REPORT.md','docs/reports/INITIAL_SOURCE_QUALITY_AUDIT.md',
  'docs/reports/DOMAIN_RESEARCH_COVERAGE.md','docs/reports/SOURCE_QUALITY_SCORECARD.md',
  'docs/reports/RESOURCE_VERIFICATION_REPORT.md','docs/reports/SOURCE_LINK_HEALTH_REPORT.md',
  'docs/README_WEBSITE_SOURCE_PARITY.md'
];
const domains = [
  ['01','Banking Fundamentals','banking-fundamentals'],['02','Central Banking and Monetary Economics','central-banking'],
  ['03','Commercial and Retail Banking','commercial-retail-banking'],['04','Corporate and Investment Banking','corporate-investment-banking'],
  ['05','Islamic Banking and Finance','islamic-banking'],['06','Banking Accounting and Financial Analysis','banking-accounting'],
  ['07','Banking Regulation and Supervision','regulation-supervision'],['08','Banking Risk Management','risk-management'],
  ['09','Treasury, ALM and Liquidity Management','treasury-alm'],['10','Financial Markets and Capital Markets','financial-markets'],
  ['11','Payments and Financial Infrastructure','payments-infrastructure'],['12','Digital Banking and Neobanks','digital-banking'],
  ['13','FinTech Ecosystem','fintech'],['14','Open Banking and Open Finance','open-banking'],
  ['15','Core Banking Systems','core-banking'],['16','Artificial Intelligence in Banking','ai-banking'],
  ['17','Banking Data and Analytics','banking-data-analytics'],['18','Blockchain, Digital Assets and Tokenization','blockchain-tokenization'],
  ['19','AML, KYC and Financial Crime','aml-kyc'],['20','Cybersecurity and Operational Resilience','cyber-resilience'],
  ['21','Trade Finance and International Banking','trade-finance'],['22','Sustainable and Green Finance','sustainable-finance'],
  ['23','Financial Inclusion and Development Finance','financial-inclusion'],['24','Banking Research and Publications','banking-research'],
  ['25','Banking Technology and Software','banking-software'],['26','Financial Data and Datasets','financial-datasets'],
  ['27','Developer Resources and APIs','developer-resources'],['28','Books and Reading Lists','books'],
  ['29','Online Courses and Certifications','courses'],['30','YouTube Channels and Podcasts','media'],
  ['31','Banking Associations and Professional Networks','associations'],['32','Banking Careers and Professional Development','careers'],
  ['33','Banking in Different Regions','regional-banking'],['34','Glossaries and Reference Libraries','glossaries'],
  ['35','Open-Source Communities','open-source']
];
const [knowledge, publicationsText, projectsText, institutions, bookshelf, coverage, scorecard, initial, linkHealth] = await Promise.all([
  read('src/data/knowledge.ts'),read('src/data/research-publications.json'),read('src/data/open-source-projects.json'),
  read('src/data/institution-directories.ts'),read('src/content/bookshelf.md'),
  read('docs/reports/DOMAIN_RESEARCH_COVERAGE.md'),read('docs/reports/SOURCE_QUALITY_SCORECARD.md'),
  read('docs/reports/INITIAL_SOURCE_QUALITY_AUDIT.md'),read('docs/reports/SOURCE_LINK_HEALTH_REPORT.md')
]);
const knowledgeAst = ts.createSourceFile('knowledge.ts', knowledge, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
if (knowledgeAst.parseDiagnostics.length) throw new Error('TypeScript parser reported syntax errors in knowledge.ts.');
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
      const key = ts.isIdentifier(property.name) || ts.isStringLiteral(property.name) ? property.name.text : null;
      if (key !== null) result[key] = readStaticValue(property.initializer);
    }
    return result;
  }
  return undefined;
}
let resources;
function visit(node) {
  if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === 'resources' && node.initializer && ts.isArrayLiteralExpression(node.initializer)) {
    resources = readStaticValue(node.initializer);
  }
  ts.forEachChild(node, visit);
}
visit(knowledgeAst);
if (!Array.isArray(resources)) throw new Error('Cannot parse the canonical resources array from src/data/knowledge.ts.');
const records = resources;
const ids = records.map((record) => record.id).filter(Boolean);
const categoryCounts = {};
for (const record of records) {
  for (const category of record.categories ?? []) categoryCounts[category] = (categoryCounts[category] ?? 0) + 1;
}
const publications = JSON.parse(publicationsText);
const projects = JSON.parse(projectsText);
const bookRows = bookshelf.split('\n').filter((line) => line.startsWith('| <img src='));
const repoNames = projects.map((item) => item.repo).filter(Boolean);
const metrics = {
  resourceRecords: records.length,
  uniqueResourceIds: new Set(ids).size,
  resourcesWithProvenanceAndEvidence: records.filter((r) => r.provenance && r.provenance.evidenceUrl).length,
  resourcesWithReviewHistory: records.filter((r) => Array.isArray(r.provenanceReviewHistory) && r.provenanceReviewHistory.length > 0).length,
  resourcesWithLastVerified: records.filter((r) => /\blastVerified:/.test(r)).length,
  researchPublications: publications.length,
  researchWithDoi: publications.filter((x) => x.doi).length,
  researchWithLastVerified: publications.filter((x) => x.lastVerified).length,
  bookshelfRows: bookRows.length,
  openSourceEntries: projects.length,
  uniqueGithubRepositories: new Set(repoNames).size,
  institutionRegistersWithLastChecked: [...institutions.matchAll(/lastChecked:\s*'([^']+)'/g)].length,
  categoryCounts
};
const failures = [];
for (const file of requiredFiles) { try { await read(file); } catch { failures.push('Missing required research document: ' + file); } }
if (metrics.resourceRecords !== metrics.uniqueResourceIds) failures.push('Knowledge resource IDs are not unique.');
if (domains.length !== 35) failures.push('Expected exactly 35 domain definitions.');
for (const [id, name, category] of domains) {
  const actual = metrics.categoryCounts[category] ?? 0;
  const row = new RegExp('\\|\\s*' + id + '\\s*\\|\\s*' + name + '\\s*\\|\\s*(\\d+)\\s*\\|');
  const reported = coverage.match(row)?.[1];
  if (reported === undefined) failures.push('Domain coverage report is missing row ' + id + ' (' + name + ').');
  else if (Number(reported) !== actual) failures.push('Domain ' + id + ' count mismatch: report=' + reported + ', source=' + actual + '.');
}
const expectedMetrics = [
  [metrics.resourceRecords,/Unique knowledge-resource IDs\s*\|\s*482/],
  [metrics.resourcesWithProvenanceAndEvidence,/provenance object and first-party evidence URL\s*\|\s*479/],
  [metrics.resourcesWithReviewHistory,/provenance review history\s*\|\s*482/],
  [metrics.resourcesWithLastVerified,/resources with a `lastVerified` date\s*\|\s*145/i],
  [metrics.researchPublications,/Structured research publications\s*\|\s*20/],
  [metrics.researchWithDoi,/Research publications with DOI\s*\|\s*13/],
  [metrics.researchWithLastVerified,/Research publications with `lastVerified` field\s*\|\s*0/],
  [metrics.bookshelfRows,/Illustrated bookshelf rows\s*\|\s*418/],
  [metrics.openSourceEntries,/Open-source discovery entries\s*\|\s*140/],
  [metrics.uniqueGithubRepositories,/Unique GitHub repositories in that catalogue\s*\|\s*132/],
  [metrics.institutionRegistersWithLastChecked,/Institution-register records with `lastChecked`\s*\|\s*37/]
];
for (const [actual, pattern] of expectedMetrics) if (!pattern.test(initial) || !Number.isInteger(actual)) failures.push('Initial audit baseline metric does not match expected snapshot: ' + pattern);
if (!/Overall score: Not enough evidence/.test(scorecard)) failures.push('Scorecard must withhold an unsupported numerical platform score.');
if (!/Current run not executed in this authoring environment/.test(linkHealth)) failures.push('Link-health report must disclose that no current run was executed.');
const report = {
  schemaVersion: 1, generatedAt: new Date().toISOString(),
  sourceFiles: ['src/data/knowledge.ts','src/data/research-publications.json','src/data/open-source-projects.json','src/content/bookshelf.md','src/data/institution-directories.ts'],
  metrics, domainRowsValidated: domains.length, requiredDocuments: requiredFiles.length,
  limitations: ['This script validates source-file structure and report parity; it does not verify external facts or URLs.','A provenance record is not proof of content accuracy, legal status, peer review or licence rights.','Domain-tag counts are overlapping discovery counts, not domain maturity scores.'],
  failures
};
await mkdir(path.join(root,'reports'),{recursive:true});
await writeFile(path.join(root,'reports/research-governance-audit.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
if (failures.length) process.exitCode = 1;
