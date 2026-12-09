import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL('../../' + path, import.meta.url), 'utf8');
const data = read('src/data/architecture-explorer.ts');
const component = read('src/components/BankingArchitectureExplorer.astro');
const page = read('src/pages/[locale]/architecture-explorer/index.astro');
const nav = read('src/data/navigation.ts');

test('architecture explorer provides all seven canonical locale definitions', () => {
  for (const locale of ['en', 'fa', 'ar', "'zh-cn'", 'es', 'hi', 'fr']) {
    assert.equal(data.includes(locale + ': {'), true, 'Missing locale definition: ' + locale);
  }
  assert.match(data, /satisfies Record<LocaleCode, ArchitectureExplorerCopy>/);
});

test('core banking reference model includes six distinct layers in all seven locales', () => {
  for (const id of ['channels', 'integration', 'core', 'payments', 'controls', 'data']) {
    assert.equal((data.match(new RegExp("id: '" + id + "'", 'g')) ?? []).length, 7, 'Expected one localized layer for ' + id + ' in every locale');
  }
  assert.match(component, /copy\.layers\.slice\(0, 4\)/);
  assert.match(component, /copy\.layers\.slice\(4\)/);
  assert.match(component, /role="group" aria-label=\{copy\.diagramTitle\}/);
  assert.match(component, /:global\(\[dir='rtl'\]\)/);
});

test('architecture explorer labels illustrative scope and keeps standards references', () => {
  assert.match(data, /illustrative logical reference model/);
  assert.match(data, /not a deployment blueprint/);
  assert.match(data, /https:\/\/www\.bis\.org\/cpmi\/publ\/d213\.htm/);
  assert.match(data, /https:\/\/www\.bis\.org\/bcbs\/publ\/d516\.htm/);
  assert.match(data, /https:\/\/www\.swift\.com\/standards\/iso-20022/);
});

test('explorer route is generated for every canonical locale and uses the existing base path', () => {
  assert.match(page, /locales\.map/);
  assert.match(page, /canonicalPath=\{import\.meta\.env\.BASE_URL \+ locale \+ '\/architecture-explorer\/'\}/);
  assert.match(page, /PageHero/);
  assert.match(page, /BankingArchitectureExplorer/);
});

test('primary navigation includes a localized architecture explorer destination', () => {
  assert.match(nav, /architectureExplorer: string/);
  assert.equal((nav.match(/architectureExplorer:/g) ?? []).length, 8);
  assert.match(read('src/components/SiteHeader.astro'), /\/architecture-explorer\//);
});
