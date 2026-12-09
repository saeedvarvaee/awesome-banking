import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../../src/pages/[locale]/search/index.astro', import.meta.url), 'utf8');

test('search filters are localized for all seven canonical locales', () => {
  for (const key of ['en:', 'fa:', 'ar:', "'zh-cn':", 'es:', 'hi:', 'fr:']) {
    assert.equal(page.includes(key), true, 'Missing locale filter copy: ' + key);
  }
  assert.equal((page.match(/allTypes:/g) ?? []).length, 7);
  assert.equal((page.match(/allDomains:/g) ?? []).length, 7);
});

test('static search results expose content type and canonical domain identifiers', () => {
  assert.match(page, /const categoryItems = categories\.map/);
  assert.match(page, /const resourceItems = resources\.map/);
  assert.match(page, /domains: \[category\.id\]/);
  assert.match(page, /domains: resource\.categories \?\? \[\]/);
  assert.match(page, /data-kind=\{item\.kind\}/);
  assert.match(page, /data-domains=\{item\.domains\.join\(' '\)\}/);
});

test('search combines text, content-type and domain filters without hiding result counts', () => {
  assert.match(page, /const matchesText = terms\.every/);
  assert.match(page, /const matchesType = selectedType === 'all'/);
  assert.match(page, /const domains = \(result\.dataset\.domains \?\? ''\)\.split\(\/\\s\+\//);
  assert.match(page, /const matchesDomain = selectedDomain === 'all'/);
  assert.match(page, /const matches = matchesText && matchesType && matchesDomain/);
  assert.match(page, /typeFilter\?\.addEventListener\('change', runSearch\)/);
  assert.match(page, /domainFilter\?\.addEventListener\('change', runSearch\)/);
  assert.match(page, /if \(count\) count\.textContent = visible/);
  assert.match(page, /if \(empty\) empty\.hidden = visible !== 0/);
});

test('filter controls remain labelled and keyboard-operable native selects', () => {
  assert.match(page, /<label for="search-type-filter">/);
  assert.match(page, /<select id="search-type-filter">/);
  assert.match(page, /<label for="search-domain-filter">/);
  assert.match(page, /<select id="search-domain-filter">/);
});
