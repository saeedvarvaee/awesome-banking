import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL('../' + path, import.meta.url), 'utf8');
const readJson = async (path) => JSON.parse(await read(path));

test('package declares a supported Node runtime and reproducible npm scripts', async () => {
  const pkg = await readJson('package.json');
  const lock = await readJson('package-lock.json');
  assert.match(pkg.engines?.node ?? '', />=22\.23\.4/);
  assert.equal(pkg.packageManager?.split('@')[0] ?? 'npm', 'npm');
  assert.equal(lock.name, pkg.name);
  assert.ok(lock.lockfileVersion >= 3);
  for (const script of ['check', 'build', 'test:unit', 'test:site', 'check:action-pins', 'security:audit']) {
    assert.ok(pkg.scripts?.[script], `Missing required package script: ${script}`);
  }
});

test('Astro production configuration remains static and GitHub Pages aware', async () => {
  const config = await read('astro.config.mjs');
  assert.match(config, /site:\s*['"]https:\/\/saeedvarvaee\.github\.io['"]/);
  assert.match(config, /base:\s*['"]\/awesome-banking['"]/);
  assert.match(config, /output:\s*['"]static['"]/);
  assert.match(config, /trailingSlash:\s*['"]always['"]/);
});

test('TypeScript configuration extends Astro strict mode', async () => {
  const tsconfig = await readJson('tsconfig.json');
  assert.equal(tsconfig.extends, 'astro/tsconfigs/strict');
  assert.equal(tsconfig.compilerOptions?.checkJs, true);
});

test('pull-request CI delegates to the reusable quality gate', async () => {
  const workflow = await read('.github/workflows/ci.yml');
  assert.match(workflow, /pull_request:/);
  assert.match(workflow, /uses:\s*\.\/\.github\/workflows\/quality-gate\.yml/);
  assert.match(workflow, /contents:\s*read/);
});

test('production deployment depends on quality gate and targets main only', async () => {
  const workflow = await read('.github/workflows/deploy.yml');
  assert.match(workflow, /push:\s*\n\s+branches:\s*\n\s+- main/);
  assert.match(workflow, /needs:\s*\[quality-gate,\s*lighthouse-release-audit,\s*browser-release-audit\]/);
  assert.match(workflow, /name: Required Lighthouse release audit[\s\S]*?uses:\s*\.\/\.github\/workflows\/lighthouse\.yml/);
  assert.match(workflow, /name: Required full-route browser release audit[\s\S]*?uses:\s*\.\/\.github\/workflows\/live-browser-qa\.yml/);
  assert.match(workflow, /if:\s*github\.ref == 'refs\/heads\/main'/);
  assert.match(workflow, /pages:\s*write/);
  assert.match(workflow, /id-token:\s*write/);
});

test('pull-request freshness and browser release audits validate the exact candidate revision', async () => {
  const ci = await read('.github/workflows/ci.yml');
  const browser = await read('.github/workflows/live-browser-qa.yml');
  assert.match(ci, /EXPECTED_BASE_SHA:[\\s\\S]*?git fetch --no-tags origin main[\\s\\S]*?CURRENT_BASE_SHA/);
  assert.match(ci, /merge-base --is-ancestor/);
  assert.match(browser, /workflow_call:/);
  assert.match(browser, /github.event_name == 'merge_group'/);
  assert.match(browser, /http:\/\/127\.0\.0\.1:4321\/awesome-banking\//);
});

test('deployment and localization writers are serialized without cancelling active releases', async () => {
  const deploy = await read('.github/workflows/deploy.yml');
  const localization = await read('.github/workflows/generate-topic-locales.yml');
  assert.match(deploy, /group:\s*github-pages[\s\S]*?cancel-in-progress:\s*false/);
  assert.match(localization, /group:\s*topic-localization-generator[\s\S]*?cancel-in-progress:\s*false/);
});

test('required GitHub Actions checks support merge queue candidates', async () => {
  for (const name of ['ci.yml', 'codeql.yml', 'validate-citation.yml', 'engineering-contracts.yml', 'community-contracts.yml', 'lighthouse.yml', 'live-browser-qa.yml']) {
    const workflow = await read('.github/workflows/' + name);
    assert.match(workflow, /merge_group:\s*\n\s+types:\s*\[checks_requested\]/, name + ' must report checks for merge_group commits');
  }
  const lighthouse = await read('.github/workflows/lighthouse.yml');
  assert.match(lighthouse, /workflow_call:/);
});

test('workflow sources avoid pull_request_target and broad write-all permissions', async () => {
  const workflows = [
    'ci.yml', 'deploy.yml', 'quality-gate.yml', 'codeql.yml',
    'editorial-review.yml', 'generate-topic-locales.yml',
    'lighthouse-performance.yml', 'lighthouse.yml', 'live-browser-qa.yml',
    'markdown-link-audit.yml', 'monitor-resources.yml', 'validate-citation.yml',
  ];
  for (const name of workflows) {
    const source = await read('.github/workflows/' + name);
    assert.doesNotMatch(source, /pull_request_target:/, name + ' must not execute untrusted PR code with privileged context');
    assert.doesNotMatch(source, /permissions:\s*write-all/, name + ' must not request write-all permissions');
  }
});

test('quality gate audits the exact lockfile dependency tree after npm ci', async () => {
  const pkg = await readJson('package.json');
  const workflow = await read('.github/workflows/quality-gate.yml');
  assert.equal(pkg.scripts?.['security:audit'], 'npm audit --audit-level=moderate');
  assert.match(workflow, /npm ci --no-audit --no-fund/);
  assert.match(workflow, /name: Audit the locked dependency tree for moderate and higher advisories[\s\S]*?run: npm run security:audit/);
});
