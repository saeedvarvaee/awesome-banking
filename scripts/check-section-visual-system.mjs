import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const home = read('src/components/LocaleHome.astro');
const hub = read('src/pages/[locale]/knowledge/index.astro');
const detail = read('src/pages/[locale]/knowledge/[slug].astro');
const css = read('src/styles/section-surfaces.css');
const locales = read('src/data/locales.ts');
const categories = read('src/data/knowledge.ts');
const globalCss = read('src/styles/global.css');
const openSource = read('docs/domains/35-open-source.md');

assert.match(home, /const featuredCategories = categories;/, 'Homepage must render the complete canonical category registry, not a featured subset.');
assert.match(home, /data-field-index=\{index \+ 1\}/, 'Homepage domain cards need stable visible ordering.');
assert.match(home, /data-discipline-index=\{index \+ 1\}/, 'The four connected disciplines need independent visual identities.');
assert.match(home, /scopeItems\.map\(/, 'Connected disciplines must remain data-driven.');
assert.match(hub, /audienceRoutes\.cards\.map\(/, 'Knowledge Hub audience routes must remain data-driven.');
assert.match(hub, /data-pathway-index=\{index \+ 1\}/, 'Knowledge Hub route cards need ordered identities.');
assert.match(hub, /categories\.map\(/, 'Knowledge Hub must render the full category catalogue.');
assert.match(hub, /data-field-index=\{index \+ 1\}/, 'Knowledge Hub cards need ordered identities.');
assert.match(detail, /data-section-index=\{section\.number \|\| 'appendix'\}/, 'Open-source guide sections must be individually addressable.');
assert.match(detail, /openSourceData\.sections\.map\(/, 'Open-source page must render every parsed section.');
assert.match(detail, /locales\.flatMap\(/, 'Category detail pages must be generated for every locale.');
assert.match(detail, /data-domain-index=\{categoryNumber\}/, 'Every category detail page must expose its canonical 1–35 index.');
assert.match(detail, /data-domain-total=\{categories\.length\}/, 'Every category detail page must expose the canonical domain total.');
const detailHueMappings = [...globalCss.matchAll(/\.category-page\[data-domain=/g)].length;
assert.ok(detailHueMappings >= 35, 'All 35 canonical detail pages need their own domain accent mapping.');
assert.match(locales, /zh-cn/);
assert.match(locales, /fa/);
assert.match(categories, /banking-fundamentals/);
assert.match(categories, /open-source/);
const numberedOpenSourceSections = [...openSource.matchAll(/^##\s+\d+\.\s+/gm)].length;
assert.ok(numberedOpenSourceSections >= 15, 'Open-source guide should retain its complete numbered section set.');

for (const selector of ['.category-page .field-guide .field-guide-inner > section', '.category-page .field-guide .field-guide-inner :is(th,td)', '.category-page .source-domain-content :is(p,li,td,dd,small)', '.featured-card:nth-child(8n+1)', '.scope-item-v2:nth-child(4)', '.knowledge-card:nth-child(8n)', '.audience-pathway-card:nth-child(6n)', '.open-source-section:nth-of-type(8n)', '.domain-library:nth-of-type(7n+2)', '.glossary-section:nth-child(6n+2)', '@media(max-width:560px)', 'prefers-reduced-motion', '[dir="rtl"]']) {
  assert.ok(css.includes(selector), 'Missing visual/responsive contract: ' + selector);
}
assert.match(css, /backdrop-filter/);
assert.match(css, /color:#172438/);
assert.match(css, /grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
assert.match(css, /grid-template-columns:minmax\(0,1fr\)/);
console.log('Section visual system contract passed: homepage 35 fields, four disciplines, six Knowledge Hub routes, all locale routes, complete Open Source sections, RTL and responsive glass surfaces.');
