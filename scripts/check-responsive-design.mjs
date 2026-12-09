import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const [responsiveCss, globalCss, header, navigation, navigationCopy, layout] = await Promise.all([
  readFile(new URL('../src/styles/responsive.css', import.meta.url), 'utf8'),
  readFile(new URL('../src/styles/global.css', import.meta.url), 'utf8'),
  readFile(new URL('../src/components/SiteHeader.astro', import.meta.url), 'utf8'),
  readFile(new URL('../src/components/DomainNavigation.astro', import.meta.url), 'utf8'),
  readFile(new URL('../src/data/navigation.ts', import.meta.url), 'utf8'),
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
  /overflow-x:\s*clip/,
  /pointer:\s*coarse/,
  /touch-action:\s*manipulation/,
];
for (const rule of requiredResponsiveRules) {
  assert.match(responsiveCss, rule, `Missing responsive foundation: ${rule}`);
}

assert.match(layout, /import ['"]\.\.\/styles\/responsive\.css['"]/,
  'Every localized route must load the responsive layer after base styles.');
const requiredMobileMenuRules = [
  /@media\\s*\\(max-width:\\s*980px\\)[\\s\\S]*?\\.site-header \\.mobile-navigation \\{[\\s\\S]*?position:\\s*static/,
  /\\.site-header \\.mobile-nav-links[\\s\\S]*?inset-inline-end:\\s*0/,
  /\\.site-header \\.mobile-nav-links[\\s\\S]*?max-width:\\s*calc\\(100vw - 2rem\\)/,
  /\\.site-header \\.mobile-nav-links[\\s\\S]*?overflow-x:\\s*hidden/,
  /@media\\s*\\(max-width:\\s*560px\\)[\\s\\S]*?grid-template-columns:\\s*minmax\\(0, 1fr\\)/,
  /\\.site-header \\.mobile-nav-links a[\\s\\S]*?min-height:\\s*49px/,
];
for (const rule of requiredMobileMenuRules) {
  assert.match(globalCss, rule, `Missing mobile navigation containment/accessibility rule: ${rule}`);
}

assert.match(header, /<details class="mobile-navigation">/,
  'Header must expose a native, keyboard-operable mobile navigation disclosure.');
assert.match(header, /class="mobile-nav-links"/,
  'Mobile navigation links are missing.');
assert.match(header, /aria-label=\{copy\.menu\}/,
  'Mobile menu summary must use the centralized localized accessible name.');
assert.match(header, /standards-interoperability/,
  'Standards explorer must be reachable through the shared site navigation.');
assert.equal((navigationCopy.match(/standardsExplorer: '/g) ?? []).length, 7,
  'Standards explorer navigation labels must cover all seven locales.');
assert.match(header, /developer-lab/,
  'Developer lab must be reachable through the shared site navigation.');
assert.equal((navigationCopy.match(/developerLab: '/g) ?? []).length, 7,
  'Developer lab navigation labels must cover all seven locales.');
assert.match(header, /getNavigationCopy\(locale\)/,
  'Site header must consume the centralized localized navigation registry.');
assert.match(navigationCopy, /satisfies Record<LocaleCode, NavigationCopy>/,
  'Navigation copy must cover every canonical locale.');
assert.equal((navigationCopy.match(/menu: '/g) ?? []).length, 7,
  'Mobile menu labels must be defined for all seven locales.');
assert.equal((navigationCopy.match(/more: '/g) ?? []).length, 7,
  'Desktop overflow labels must be defined for all seven locales.');
assert.match(header, /class="more-navigation"/,
  'Desktop navigation must group secondary links in an accessible overflow disclosure.');
assert.match(header, /primaryNavigationItems/);
assert.match(header, /secondaryNavigationItems/);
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
