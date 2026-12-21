import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const read = (path) => readFileSync(new URL('../../' + path, import.meta.url), 'utf8');
const directory = new URL('../../src/components/ui/', import.meta.url);
const expected = [
  'Alert.astro', 'Badge.astro', 'Breadcrumbs.astro', 'Button.astro',
  'ButtonLink.astro', 'Card.astro', 'CodePanel.astro', 'EmptyState.astro',
  'Field.astro', 'ResourceCard.astro', 'Section.astro', 'Skeleton.astro',
  'Stat.astro', 'TableFrame.astro', 'Tabs.astro'
];

test('DS-03 component inventory is complete and exported', () => {
  const actual = readdirSync(directory).filter((name) => name.endsWith('.astro')).sort();
  assert.deepEqual(actual, [...expected].sort());
  const barrel = read('src/components/ui/index.ts');
  for (const name of expected) assert.ok(barrel.includes(name.replace('.astro', '')), 'Missing export: ' + name);
});

test('all components keep styles local and consume the shared design contract', () => {
  for (const name of expected) {
    const source = read('src/components/ui/' + name);
    assert.match(source, /<style>/, name + ' must own scoped component styles');
    assert.match(source, /ab-ui-/, name + ' must use the DS-03 namespace');
    assert.doesNotMatch(source, /@import|global\.css|responsive\.css/, name + ' must not import or alter global styles');
    assert.doesNotMatch(source, /(^|\n)\s*(?:html|body|main|nav|img|h1|h2|p|button|a)\s*\{/m, name + ' must not define global element selectors');
  }
});

test('actions and navigation preserve native semantics and accessible focus', () => {
  const button = read('src/components/ui/Button.astro');
  const link = read('src/components/ui/ButtonLink.astro');
  const crumbs = read('src/components/ui/Breadcrumbs.astro');
  const tabs = read('src/components/ui/Tabs.astro');
  const table = read('src/components/ui/TableFrame.astro');
  const alert = read('src/components/ui/Alert.astro');
  assert.match(button, /<button/);
  assert.match(button, /disabled=\{disabled\}/);
  assert.match(button, /:focus-visible/);
  assert.match(button, /ab-ui-button--sm\{min-height:44px/);
  assert.match(link, /<a href=\{href\}/);
  assert.match(link, /noopener noreferrer/);
  assert.match(crumbs, /aria-current/);
  assert.match(tabs, /aria-current/);
  assert.match(table, /role="region"/);
  assert.match(table, /tabindex="0"/);
  assert.match(alert, /role=\{role\}/);
});

test('all user-facing navigation and action copy is supplied by the consuming locale', () => {
  const resource = read('src/components/ui/ResourceCard.astro');
  const crumbs = read('src/components/ui/Breadcrumbs.astro');
  const tabs = read('src/components/ui/Tabs.astro');
  const code = read('src/components/ui/CodePanel.astro');
  assert.match(resource, /actionLabel: string/);
  assert.match(crumbs, /label: string/);
  assert.match(tabs, /label: string/);
  assert.match(code, /label: string/);
  assert.doesNotMatch(resource, /Open resource/);
  assert.doesNotMatch(crumbs, /Breadcrumb'/);
  assert.doesNotMatch(tabs, /Section navigation'/);
  assert.doesNotMatch(code, /Code example'/);
});

test('multilingual and reduced-preference support is built into the library', () => {
  const all = expected.map((name) => read('src/components/ui/' + name)).join('\n');
  assert.match(all, /\[dir=['"]rtl['"]\]/);
  assert.match(all, /prefers-reduced-motion/);
  assert.match(all, /prefers-reduced-transparency/);
  assert.match(all, /forced-colors/);
  assert.match(all, /--ab-ds-/);
  assert.match(all, /--ab-gk-/);
});

test('documentation records the integration boundary and non-goals', () => {
  const docs = read('docs/design-system/COMPONENT_LIBRARY.md');
  for (const phrase of ['seven locale routes', '35 knowledge domains', 'No bulk migration', 'PageHero.astro', 'SectionHeading.astro', 'no client-side JavaScript']) {
    assert.ok(docs.includes(phrase), 'Missing component-library contract: ' + phrase);
  }
});
