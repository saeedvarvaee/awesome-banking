import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL('../../' + path, import.meta.url), 'utf8');
const models = read('src/data/architecture-reference-models.ts');
const component = read('src/components/ArchitectureReferenceModels.astro');
const referencePage = read('src/pages/[locale]/architecture-explorer/reference-models/index.astro');
const blueprintPage = read('src/pages/[locale]/developer-lab/engineering-blueprint/index.astro');
const sitemap = read('src/pages/sitemap.xml.ts');
const siteCheck = read('scripts/check-site.mjs');
const lighthouseLive = JSON.parse(read('.lighthouserc.json'));
const lighthousePr = JSON.parse(read('.lighthouserc-pr.json'));

test('reference architecture library defines twelve unique models', () => {
  const ids = [...models.matchAll(/\{ id:'([^']+)'/g)].map((match) => match[1]);
  assert.equal(ids.length, 12);
  assert.equal(new Set(ids).size, 12);
  for (const id of ['banking','core-banking','fintech','saas','ai','backend','mobile','data','cloud-native','blockchain','payments','open-banking']) {
    assert.ok(ids.includes(id), 'Missing architecture model: ' + id);
  }
});

test('each model includes responsibilities, controls, trade-offs, scope and HTTPS references', () => {
  assert.equal((models.match(/, responsibilities:/g) ?? []).length, 12);
  assert.equal((models.match(/, controls:/g) ?? []).length, 12);
  assert.equal((models.match(/, tradeoffs:/g) ?? []).length, 12);
  assert.equal((models.match(/, boundary:/g) ?? []).length, 12);
  assert.equal((models.match(/, references:/g) ?? []).length, 12);
  assert.doesNotMatch(models, /http:\/\//);
});

test('reference library has localized interface labels for all canonical locales', () => {
  for (const locale of ['en','fa','ar',"'zh-cn'",'es','hi','fr']) assert.ok(models.includes(locale + ':{'));
  assert.match(component, /<details>/);
  assert.match(component, /summary:focus-visible/);
  assert.match(component, /@media\(max-width:760px\)/);
  assert.match(referencePage, /locales\.map/);
});

test('engineering blueprint is localized and documents decision and agent governance boundaries', () => {
  for (const locale of ['en','fa','ar',"'zh-cn'",'es','hi','fr']) assert.ok(blueprintPage.includes(locale + ':'));
  assert.match(blueprintPage, /navigator\.clipboard\.writeText/);
  assert.match(blueprintPage, /prefers-reduced-motion|@media\(max-width:700px\)/);
  assert.match(blueprintPage, /least privilege|Least privilege|صلاحیات گسترده|صلاحيات واسعة|broad shell/);
  assert.match(blueprintPage, /cost|هزینه/);
});

test('both routes are included in sitemap, route integrity and Lighthouse PR/live collections', () => {
  for (const route of ['architecture-explorer/reference-models/','developer-lab/engineering-blueprint/']) {
    assert.ok(sitemap.includes("'" + route + "'"));
    assert.ok(siteCheck.includes(route + 'index.html'));
    for (const locale of ['en','fa','ar','zh-cn','es','hi','fr']) {
      assert.ok(lighthouseLive.ci.collect.url.includes('https://saeedvarvaee.github.io/awesome-banking/' + locale + '/' + route));
      assert.ok(lighthousePr.ci.collect.url.includes('http://localhost:8080/' + locale + '/' + route));
    }
  }
});
