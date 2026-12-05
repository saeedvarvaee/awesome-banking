import { readFile } from 'node:fs/promises';

const failures = [];
const locales = ['en', 'fa', 'ar', 'zh-cn', 'es', 'hi', 'fr'];
const releases = JSON.parse(await readFile(new URL('../src/data/release-notes.json', import.meta.url), 'utf8'));
const datasetLog = JSON.parse(await readFile(new URL('../src/data/dataset-update-log.json', import.meta.url), 'utf8'));
const governancePage = await readFile(new URL('../src/pages/[locale]/governance/index.astro', import.meta.url), 'utf8');
const updatesPage = await readFile(new URL('../src/pages/[locale]/updates/index.astro', import.meta.url), 'utf8');
const roadmap = await readFile(new URL('../src/pages/[locale]/roadmap/index.astro', import.meta.url), 'utf8');
const editorialPolicy = await readFile(new URL('../docs/EDITORIAL_GOVERNANCE.md', import.meta.url), 'utf8');
const datasetPolicy = await readFile(new URL('../docs/DATASET_UPDATE_LOG.md', import.meta.url), 'utf8');
const prTemplate = await readFile(new URL('../.github/PULL_REQUEST_TEMPLATE.md', import.meta.url), 'utf8');
const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8');
const changelog = await readFile(new URL('../CHANGELOG.md', import.meta.url), 'utf8');
const editorialWorkflow = await readFile(new URL('../.github/workflows/editorial-review.yml', import.meta.url), 'utf8');

for (const [name, source] of [['governance', governancePage], ['updates', updatesPage]]) {
  if (!source.includes('getStaticPaths') || !source.includes('locales.map')) failures.push(name + ': route does not use the canonical locale registry.');
  for (const locale of locales) if (!source.includes(locale + ':') && !source.includes("'" + locale + "':")) failures.push(name + ': missing locale dictionary ' + locale + '.');
}
if (releases.length === 0) failures.push('Release notes must contain at least one entry.');
for (const entry of releases) {
  if (!entry.version || !entry.kind || !Array.isArray(entry.categories) || !Array.isArray(entry.links)) failures.push('Release note is missing version, kind, categories or links.');
  for (const locale of locales) if (!entry.title?.[locale] || !entry.summary?.[locale]) failures.push('Release note is missing localized title/summary: ' + locale + '.');
  if (entry.kind === 'unreleased' && entry.date !== null) failures.push('Unreleased entries must have a null date.');
  if (entry.kind !== 'unreleased' && (!entry.date || Number.isNaN(Date.parse(entry.date)))) failures.push('Published release entries require a valid ISO date.');
}
const logIds = new Set();
for (const entry of datasetLog) {
  if (!entry.id || logIds.has(entry.id)) failures.push('Dataset update ID missing or duplicated: ' + entry.id);
  logIds.add(entry.id);
  for (const field of ['date','retrievedAt','provider','dataset','scope','changeType','verification','analyticalImpact','limitations']) if (!entry[field]) failures.push((entry.id || 'Dataset log') + ': missing ' + field + '.');
  if (Number.isNaN(Date.parse(entry.date)) || Number.isNaN(Date.parse(entry.retrievedAt))) failures.push(entry.id + ': invalid date.');
  if (!Array.isArray(entry.identifiers) || entry.identifiers.length === 0) failures.push(entry.id + ': identifiers must be a non-empty array.');
  if (!Array.isArray(entry.evidenceUrls) || entry.evidenceUrls.length === 0 || entry.evidenceUrls.some((url) => !/^https:\/\//.test(url))) failures.push(entry.id + ': evidence URLs must be HTTPS.');
  if (typeof entry.observationsChanged !== 'boolean') failures.push(entry.id + ': observationsChanged must be an explicit boolean.');
  for (const locale of locales) if (!entry.summary?.[locale]) failures.push(entry.id + ': missing localized summary ' + locale + '.');
}
if (!/schedule:[\s\S]*cron:/.test(editorialWorkflow) || !editorialWorkflow.includes('workflow_dispatch') || !editorialWorkflow.includes('issues: write')) failures.push('Monthly editorial workflow must have a schedule, manual dispatch and issue-write permission.');
if (!readme.includes('[x] Establish a recurring editorial review cycle and contributor review process.') || !readme.includes('[x] Publish transparent release notes and dataset update logs.')) failures.push('README roadmap checkboxes are not marked complete.');
if (!changelog.includes('## [Unreleased]') || !changelog.toLowerCase().includes('editorial governance')) failures.push('CHANGELOG.md is missing the governance release-note entry.');
if (!roadmap.includes("title: 'Editorial review and contributor process'") || !roadmap.includes("title: 'Release notes and dataset update logs'") || (roadmap.match(/title: 'Editorial review and contributor process'[\\s\\S]{0,500}status: 'done'/) === null) || (roadmap.match(/title: 'Release notes and dataset update logs'[\\s\\S]{0,500}status: 'done'/) === null)) failures.push('Roadmap does not mark both governance deliverables as done.');
if (!editorialPolicy.includes('## 4. Pull-request review sequence') || !editorialPolicy.includes('Authors must not approve their own pull requests.')) failures.push('Editorial governance policy is missing core review controls.');
if (!datasetPolicy.includes('## Initial baseline — 2026-12-05') || !datasetPolicy.includes('observations')) failures.push('Dataset update policy is missing its dated baseline or observation-change boundary.');
if (!prTemplate.includes('Authors must not approve their own pull requests.') || !prTemplate.includes('First-party evidence:')) failures.push('Pull request template is missing reviewer controls or evidence fields.');
for (const [name, source] of [['governance', governancePage], ['updates', updatesPage]]) if (!source.includes('SiteHeader') || !source.includes('BaseLayout')) failures.push(name + ': route is missing the shared site layout.');
if (failures.length) {
  console.error('Governance validation failed:');
  for (const failure of failures) console.error('- ' + failure);
  process.exit(1);
}
console.log('Governance validation passed: ' + releases.length + ' release-note entries, ' + datasetLog.length + ' dataset-log entries and ' + locales.length + ' localized routes.');
