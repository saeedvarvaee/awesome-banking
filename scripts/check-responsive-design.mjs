import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const [globalCss, responsiveCss, header, navigation, layout] = await Promise.all([
  readFile(new URL('../src/styles/global.css', import.meta.url), 'utf8'),
  readFile(new URL('../src/styles/responsive.css', import.meta.url), 'utf8'),
  readFile(new URL('../src/components/SiteHeader.astro', import.meta.url), 'utf8'),
  readFile(new URL('../src/components/DomainNavigation.astro', import.meta.url), 'utf8'),
  readFile(new URL('../src/layouts/BaseLayout.astro', import.meta.url), 'utf8'),
]);

const requiredResponsiveRules = [
  /@media\s*\(max-width:\s*980px\)/,
  /@media\s*\(max-width:\s*760px\)/,
  /@media\s*\(max-width:\s*560px\)/,
  /@media\s*\(max-width:\s*380px\)/,
  /orientation:\s*landscape/,
  /prefers-reduced-motion:\s*reduce/,
  /prefers-contrast:\s*more/,
  /env\(safe-area-inset-bottom\)/,
  /overflow-x:\s*clip/,
  /pointer:\s*coarse/,
  /touch-action:\s*manipulation/,
];
for (const rule of requiredResponsiveRules) {
  assert.match(responsiveCss, rule, `Missing responsive foundation: ${rule}`);
}

assert.match(layout, /import ['"]\.\.\/styles\/responsive\.css['"]/,
  'Every localized route must load the responsive layer after base styles.');
assert.match(header, /<details class="mobile-navigation">/,
  'Header must expose a native, keyboard-operable mobile navigation disclosure.');
assert.match(header, /class="mobile-nav-links"/,
  'Mobile navigation links are missing.');
assert.match(header, /aria-label=\{menuLabel\}/,
  'Mobile menu summary must have a localized accessible name.');
assert.match(header, /class="language-menu"/,
  'Language switching must remain available in the compact header.');
assert.match(navigation, /<select data-domain-jump aria-label=\{labels\.jump\}>/,
  'Domain navigation must retain the direct jump selector.');
assert.match(navigation, /categories\.map\(/,
  'Domain selector must be generated from the canonical category catalogue.');
assert.match(navigation, /data-domain-prev/);
assert.match(navigation, /data-domain-next/);
assert.match(navigation, /role="progressbar"/);
assert.match(navigation, /env\(safe-area-inset-bottom\)/,
  'Fixed domain navigation must account for device safe areas.');

const menuLinks = (header.match(/class="mobile-nav-links"/g) ?? []).length;
assert.equal(menuLinks, 1, 'Exactly one mobile navigation landmark is expected.');

console.log('Responsive design contract passed: shared breakpoints, touch/keyboard access, reduced motion, safe areas, localized mobile navigation and all-catalogue domain jump controls.');
