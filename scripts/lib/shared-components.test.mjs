import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL('../../' + path, import.meta.url), 'utf8');
const hero = read('src/components/primitives/PageHero.astro');
const heading = read('src/components/primitives/SectionHeading.astro');
const institute = read('src/pages/[locale]/institute/index.astro');
const specialist = read('src/pages/[locale]/specialist-banking/index.astro');
const directory = read('src/pages/[locale]/directory/index.astro');
const comparisons = read('src/pages/[locale]/comparisons/index.astro');

test('shared page hero exposes typed, semantic content and optional metadata', () => {
  assert.match(hero, /interface Metric/);
  assert.match(hero, /tone\?: 'navy' \| 'gradient'/);
  assert.match(hero, /<header class:list=/);
  assert.match(hero, /<h1>\{title\}<\/h1>/);
  assert.match(hero, /<dl class="ab-page-hero__metrics">/);
  assert.match(hero, /<dt>\{metric.label\}<\/dt>/);
  assert.match(hero, /<dd>\{metric.value\}<\/dd>/);
  assert.match(hero, /prefers-reduced-motion/);
  assert.match(hero, /:global\\(\\[dir='rtl'\\]\\)/);
  assert.match(hero, /var\(--color-text-inverse/);
  assert.match(hero, /var\(--color-accent-gold/);
  assert.match(heading, /var\(--color-text-primary/);
});

test('shared section heading preserves heading IDs and optional descriptions', () => {
  assert.match(heading, /<h2 id=\{id\}>\{title\}<\/h2>/);
  assert.match(heading, /description \? <p/);
});

test('institution, specialist banking and directory pages consume the shared hero', () => {
  for (const [source, name] of [[institute, 'institute'], [specialist, 'specialist banking'], [directory, 'directory']]) {
    assert.match(source, /components\/primitives\/PageHero\.astro/, name + ' must import PageHero');
    assert.match(source, /<PageHero/, name + ' must render PageHero');
  }
});

test('institution and country comparison pages consume the shared section heading', () => {
  assert.match(institute, /components\/primitives\/SectionHeading\.astro/);
  assert.match(institute, /<SectionHeading/);
  assert.match(comparisons, /components\/primitives\/SectionHeading\.astro/);
  assert.match(comparisons, /<SectionHeading/);
});
