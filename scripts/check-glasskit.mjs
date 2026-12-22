import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const entry = read('src/styles/glasskit/glasskit.css');
const surfaces = read('src/styles/glasskit/surfaces.css');
const components = read('src/styles/glasskit/components.css');
const effects = read('src/styles/glasskit/effects.css');
const responsive = read('src/styles/glasskit/responsive.css');
const layout = read('src/layouts/BaseLayout.astro');
const locales = read('src/data/locales.ts');
const existingResponsive = read('src/styles/responsive.css');
const header = read('src/components/SiteHeader.astro');

for (const file of ['./surfaces.css', './components.css', './effects.css', './responsive.css']) {
  assert.ok(entry.includes(file), `GlassKit entry point must import ${file}`);
}
assert.match(layout, /foundations-v2\.css/, 'DS-01 foundations must load before GlassKit.');
assert.match(layout, /glasskit\/glasskit\.css/, 'Every BaseLayout route must load the GlassKit entry point.');
assert.ok(layout.indexOf('responsive.css') < layout.indexOf('foundations-v2.css'));
assert.ok(layout.indexOf('foundations-v2.css') < layout.indexOf('glasskit/glasskit.css'));

for (const selector of [
  '.knowledge-card', '.featured-card', '.resource-card', '.dataset',
  '.directory-card', '.book-card', '.project-card', '.learning-resource-card',
  '.compare-tool-card', '.library-card', '.resource-type-grid a'
]) {
  assert.ok(surfaces.includes(selector), `Missing glass surface coverage: ${selector}`);
}
for (const token of [
  '--ab-ds-glass-light-bg', '--ab-ds-glass-dark-bg',
  '--ab-ds-glass-blur-md', '--ab-ds-glass-shadow'
]) {
  assert.ok(surfaces.includes(token), `GlassKit must consume the DS-01 token: ${token}`);
}
assert.ok(surfaces.includes(':is(\n  .knowledge-card,'), 'Component selectors must retain class-level cascade specificity.');
assert.doesNotMatch(surfaces, /background-image/, 'GlassKit must not replace existing card or media backgrounds.');
assert.match(components, /:focus-within/);
assert.match(components, /terminology-table-shell/);
assert.match(effects, /prefers-reduced-motion/);
assert.match(responsive, /prefers-reduced-transparency/);
assert.match(responsive, /forced-colors/);
assert.match(responsive, /@supports not/);
assert.match(existingResponsive, /max-width:\s*980px/);
assert.match(existingResponsive, /max-width:\s*560px/);
assert.match(existingResponsive, /overflow-x:\s*clip/);
assert.match(header, /class="mobile-navigation"/);
assert.match(header, /class="language-menu"/);
assert.match(locales, /code: 'fa'[^}]*direction: 'rtl'/, 'Persian must remain RTL.');
assert.match(locales, /code: 'ar'[^}]*direction: 'rtl'/, 'Arabic must remain RTL.');
assert.doesNotMatch(surfaces + components + effects + responsive, /font-family|font-size|line-height/, 'GlassKit must not alter existing typography or font readability.');
for (const locale of ['en', 'fa', 'ar', 'zh-cn', 'es', 'hi', 'fr']) {
  assert.match(locales, new RegExp(`code: ['"]${locale}['"]`), `Missing locale: ${locale}`);
}
assert.doesNotMatch(surfaces + components + effects + responsive, /(^|\n)\s*(?:html|body|main|nav|img|h1|h2|p)\s*\{/,
  'GlassKit must not redefine global typography, media, or page layout selectors.');

console.log('DS-02 GlassKit contract passed: DS-01 token consumption, shared route loading, component coverage, seven locales, navigation preservation, fallbacks, reduced transparency/motion and forced-colors support.');
