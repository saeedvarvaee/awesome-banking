import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { locales } from '../src/data/locales.ts';
import { developerTracks, getDeveloperLabCopy } from '../src/data/developer-lab.ts';

const expected = ['python', 'java', 'javascript', 'typescript', 'go', 'rust', 'sql'];
assert.deepEqual(developerTracks.map((track) => track.id), expected,
  'The developer lab must retain the seven requested language/database tracks.');

const approvedHosts = new Set([
  'python.org', 'www.python.org', 'docs.python.org',
  'dev.java', 'www.oracle.com',
  'nodejs.org', 'developer.mozilla.org',
  'typescriptlang.org', 'www.typescriptlang.org',
  'go.dev',
  'rust-lang.org', 'doc.rust-lang.org',
  'postgresql.org', 'www.postgresql.org',
  'sqlite.org', 'www.sqlite.org',
]);

for (const track of developerTracks) {
  assert.ok(track.name && track.prerequisite && track.install.length > 0, 'Track metadata incomplete: ' + track.id);
  assert.ok(track.verify && track.example && track.code, 'Track must include executable examples: ' + track.id);
  for (const rawUrl of [track.docsUrl, track.downloadUrl]) {
    const url = new URL(rawUrl);
    assert.equal(url.protocol, 'https:', 'Official references must use HTTPS.');
    assert.ok(approvedHosts.has(url.hostname), 'Unapproved developer reference host: ' + url.hostname);
  }
}
assert.match(developerTracks.find((track) => track.id === 'sql').prerequisite, /not a standalone runtime/,
  'SQL must be accurately described as a query language, not an installed runtime.');
assert.match(developerTracks.find((track) => track.id === 'typescript').prerequisite, /Node.js/,
  'TypeScript must declare its Node.js prerequisite.');

for (const locale of locales) {
  const copy = getDeveloperLabCopy(locale.code);
  assert.ok(copy.title && copy.description && copy.environmentsTitle && copy.tracksTitle,
    'Localized page metadata is incomplete: ' + locale.code);
  assert.equal(copy.trackSummaries.length, developerTracks.length,
    'Every track needs localized explanatory copy: ' + locale.code);
  assert.equal(copy.bankingUses.length, developerTracks.length,
    'Every track needs a localized banking use case: ' + locale.code);
  assert.equal(copy.trackPrerequisites.length, developerTracks.length,
    'Every track needs a localized prerequisite: ' + locale.code);
  assert.equal(copy.installSteps.length, developerTracks.length,
    'Every track needs localized installation guidance: ' + locale.code);
  assert.ok(copy.installSteps.every((steps) => steps.length >= 2),
    'Every track needs at least two localized installation steps: ' + locale.code);
  assert.ok(copy.workflowSteps.length >= 5, 'Learning path is incomplete: ' + locale.code);
}

const config = JSON.parse(await readFile(new URL('../.devcontainer/devcontainer.json', import.meta.url), 'utf8'));
const featureKeys = Object.keys(config.features);
for (const feature of ['python', 'node', 'java', 'go', 'rust']) {
  assert.ok(featureKeys.some((key) => key.endsWith('/' + feature + ':1') || key.endsWith('/' + feature + ':2')),
    'Dev Container feature is missing: ' + feature);
}
assert.equal(config.forwardPorts.includes(4321), true, 'Astro preview port must be forwarded.');
assert.match(config.postCreateCommand, /post-create\.sh/);

for (const [file, baseUrl] of [
  ['.lighthouserc.json', 'https://saeedvarvaee.github.io/awesome-banking/'],
  ['.lighthouserc-pr.json', 'http://localhost:8080/'],
]) {
  const lighthouse = JSON.parse(await readFile(new URL('../' + file, import.meta.url), 'utf8'));
  for (const locale of locales) {
    assert.ok(lighthouse.ci.collect.url.includes(baseUrl + locale.code + '/developer-lab/'),
      'Lighthouse collection is missing developer lab route: ' + file + ' / ' + locale.code);
  }
}

const runnableProjects = [
  ['python/credit_risk.py', 'expected_loss', 'portfolio-risk-report.csv'],
  ['java/PaymentLedger.java', 'BigDecimal', 'debits.compareTo(credits)'],
  ['javascript/payments_dashboard.mjs', 'console.log(csv.trimEnd())', 'payments-operations-dashboard.csv'],
  ['typescript/open_banking.ts', 'validateAccount', 'interface Transaction'],
  ['go/reconciliation.go', 'reconciliation-exceptions.csv', 'amount-or-currency-mismatch'],
  ['rust/ledger_validator.rs', 'checked_add', 'ledger-validation-summary.json'],
  ['sql/bank_performance.sql', 'Non-performing loan ratio (NPL)', 'portfolio_share_percent'],
];
for (const [file, markerOne, markerTwo] of runnableProjects) {
  const source = await readFile(new URL('../examples/developer-lab/' + file, import.meta.url), 'utf8');
  assert.ok(source.includes(markerOne) && source.includes(markerTwo),
    'Runnable banking project starter is incomplete: ' + file);
}
const projectGuide = await readFile(new URL('../examples/developer-lab/README.md', import.meta.url), 'utf8');
assert.equal((projectGuide.match(/\| \[(?:credit_risk|PaymentLedger|payments_dashboard|open_banking|reconciliation|ledger_validator|bank_performance)/g) ?? []).length, 7,
  'The runnable project guide must document all seven starter files.');

const postCreate = await readFile(new URL('../.devcontainer/post-create.sh', import.meta.url), 'utf8');
assert.match(postCreate, /npm ci/);
assert.match(postCreate, /check:toolchain/);
assert.match(postCreate, /sqlite3/);
assert.match(postCreate, /postgresql-client/);

const toolchainCheck = await readFile(new URL('./check-developer-toolchain.mjs', import.meta.url), 'utf8');
for (const command of ['python3', 'java', 'javac', 'node', 'npm', './node_modules/.bin/tsc', 'go', 'rustc', 'cargo', 'sqlite3', 'psql']) {
  assert.ok(toolchainCheck.includes("'" + command + "'"), 'Toolchain verifier is missing ' + command);
}

const handbook = await readFile(new URL('../docs/PROGRAMMING_LANGUAGES_AND_TOOLCHAINS.md', import.meta.url), 'utf8');
for (const topic of ['Python', 'Java', 'JavaScript', 'TypeScript', 'Go', 'Rust', 'SQL', 'Pyodide', 'WebContainers', 'Codespaces']) {
  assert.ok(handbook.includes(topic), 'Toolchain handbook is missing: ' + topic);
}

const developerLabSource = await readFile(new URL('../src/components/DeveloperLab.astro', import.meta.url), 'utf8');
assert.match(developerLabSource, /--lab-ink:\s*#ffffff/i, 'Developer Lab source must define high-contrast white text.');
assert.match(developerLabSource, /background:\s*radial-gradient/i, 'Developer Lab must retain its dark visual workspace background.');

const base = new URL('../dist/', import.meta.url);
for (const locale of locales) {
  const route = new URL(locale.code + '/developer-lab/index.html', base);
  const html = await readFile(route, 'utf8');
  assert.ok(html.includes('Python') && html.includes('TypeScript') && html.includes('PostgreSQL'),
    'Expected toolchain content missing from ' + locale.code);
  assert.ok(html.includes('Codespaces'), 'Cloud development guidance missing from ' + locale.code);
  const projects = html.match(/data-project-id=/g) ?? [];
  const projectTasks = html.match(/data-project-task=/g) ?? [];
  assert.equal(projects.length, 7, 'Every developer track must have one practical banking project: ' + locale.code);
  assert.equal(projectTasks.length, 28, 'Every practical project must expose four acceptance tasks: ' + locale.code);
  assert.ok(html.includes('data-project-progress') && html.includes('data-copy-command'),
    'Project progress and command-copy controls are missing: ' + locale.code);
  assert.ok(html.includes('blob/main/examples/developer-lab/'),
    'Runnable starter source links are missing: ' + locale.code);
}
const sitemap = await readFile(new URL('../dist/sitemap.xml', import.meta.url), 'utf8');
for (const locale of locales) {
  assert.ok(sitemap.includes('/' + locale.code + '/developer-lab/'), 'Developer lab sitemap route missing: ' + locale.code);
}

console.log('Developer lab contract passed: seven tracks, official HTTPS sources, seven localized pages, Dev Container setup, toolchain verifier, handbook and sitemap.');
