import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const home = readFileSync(new URL('../../src/components/LocaleHome.astro', import.meta.url), 'utf8');
const hub = readFileSync(new URL('../../src/pages/[locale]/knowledge/index.astro', import.meta.url), 'utf8');
const searchPage = readFileSync(new URL('../../src/pages/[locale]/search/index.astro', import.meta.url), 'utf8');

test('DS-04 homepage exposes a localized, semantic GET search without replacing existing routes', () => {
  for (const locale of ['en', 'fa', 'ar', 'zh-cn', 'es', 'hi', 'fr']) assert.ok(home.includes(locale + ':') || home.includes("'" + locale + "':"));
  assert.match(home, /class="home-discovery"/);
  assert.match(home, /name="q"/);
  assert.match(home, /action=\{base \+ locale \+ '\/search\/'\}/);
  assert.match(home, /class="button-primary" href=\{base \+ locale \+ '\/knowledge\/'\}/);
  assert.match(home, /class="button-secondary" href=\{base \+ locale \+ '\/resources\/'\}/);
});

test('DS-04 Knowledge Hub links to the full search and restores shared q parameters', () => {
  assert.match(hub, /knowledge-global-search/);
  assert.match(hub, /new URLSearchParams\(window\.location\.search\)\.get\('q'\)/);
  assert.match(hub, /data-search=/);
  assert.match(searchPage, /name="q"/);
  assert.match(searchPage, /search-type-filter/);
  assert.match(searchPage, /search-domain-filter/);
});

test('DS-04 keeps the seven-locale Knowledge Hub route generation intact', () => {
  assert.match(hub, /return locales\.map\(\(locale\) => \(\{ params: \{ locale: locale\.code \} \}\)\)/);
  assert.match(hub, /localizedCategoryTitle\(category, locale\)/);
  assert.match(hub, /localizedCategoryDescription\(category, locale\)/);
});
