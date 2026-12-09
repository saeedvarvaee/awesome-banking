import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL('../../' + path, import.meta.url), 'utf8');
const data = read('src/data/architecture-explorer.ts');
const component = read('src/components/BankingArchitectureExplorer.astro');
const page = read('src/pages/[locale]/architecture-explorer/index.astro');
const nav = read('src/data/navigation.ts');
const sitemap = read('src/pages/sitemap.xml.ts');
const siteIntegrity = read('scripts/check-site.mjs');
const browserQa = read('scripts/test-live-site.mjs');
const lighthousePr = read('.lighthouserc-pr.json');
const lighthouseLive = read('.lighthouserc.json');

test('architecture explorer provides all seven canonical locale definitions', () => {
  for (const locale of ['en', 'fa', 'ar', "'zh-cn'", 'es', 'hi', 'fr']) {
    assert.equal(data.includes(locale + ': {'), true, 'Missing locale definition: ' + locale);
  }
  assert.match(data, /satisfies Record<LocaleCode, ArchitectureExplorerCopy>/);
});

test('core banking reference model includes six distinct layers in all seven locales', () => {
  for (const id of ['channels', 'integration', 'core', 'payments', 'controls', 'data']) {
    assert.equal(data.split("id: '" + id + "'").length - 1, 7, 'Expected one localized layer for ' + id + ' in every locale');
  }
  assert.match(component, /copy\.layers\.slice\(0, 4\)/);
  assert.match(component, /copy\.layers\.slice\(4\)/);
  assert.match(component, /role="group" aria-label=\{copy\.diagramTitle\}/);
  assert.match(component, /:global\(\[dir='rtl'\]\)/);
  assert.match(component, /var\(--color-surface-primary/);
  assert.match(component, /var\(--color-accent-gold/);
  assert.match(component, /architecture-node__index \{ color: var\(--color-text-secondary/);
  assert.match(component, /architecture-sources a \{ color: var\(--color-action-primary/);
});

test('architecture explorer labels illustrative scope and keeps standards references', () => {
  assert.match(data, /illustrative logical reference model/);
  assert.match(data, /not a deployment blueprint/);
  const expectedReferences = [
    ['www.bis.org', 'publications', 'harmonised-iso-20022-data-requirements-enhancing-cross-border-payments-updated-report'],
    ['www.bis.org', 'publications', '202103-guidelines-principles-operational-resilience'],
    ['www.swift.com', 'standards', 'iso-20022'],
  ].map(([host, ...path]) => ['https:', '', host, ...path].join('/'));
  for (const reference of expectedReferences) {
    assert.ok(data.includes(reference), 'Missing standards reference: ' + reference);
  }
});

test('explorer route is generated for every canonical locale and uses the existing base path', () => {
  assert.match(page, /locales\.map/);
  assert.match(page, /canonicalPath=\{import\.meta\.env\.BASE_URL \+ locale \+ '\/architecture-explorer\/'\}/);
  assert.match(page, /PageHero/);
  assert.match(page, /BankingArchitectureExplorer/);
  assert.match(sitemap, /'architecture-explorer\//);
  assert.match(siteIntegrity, /architecture-explorer\/index\.html/);
  assert.match(siteIntegrity, /'architecture-explorer\//);
});

test('all seven Explorer routes are included in browser and Lighthouse QA', () => {
  for (const locale of ['en', 'fa', 'ar', 'zh-cn', 'es', 'hi', 'fr']) {
    assert.equal(lighthousePr.includes('http://localhost:8080/' + locale + '/architecture-explorer/'), true);
    assert.equal(lighthouseLive.includes('https://saeedvarvaee.github.io/awesome-banking/' + locale + '/architecture-explorer/'), true);
  }
  assert.match(browserQa, /architecture-explorer\//);
  assert.match(browserQa, /\/en\/architecture-explorer\//);
});

test('primary navigation includes a localized architecture explorer destination', () => {
  assert.match(nav, /architectureExplorer: string/);
  assert.equal((nav.match(/architectureExplorer:/g) ?? []).length, 8);
  assert.equal((nav.match(/more: '/g) ?? []).length, 7);
  assert.match(read('src/components/SiteHeader.astro'), /class="more-navigation"/);
  assert.match(read('src/components/SiteHeader.astro'), /\/architecture-explorer\//);
});
