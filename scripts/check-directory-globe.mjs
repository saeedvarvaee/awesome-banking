import { readFile, stat, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
const geoPath = path.join(root, 'public/data/world-countries-110m.geojson');
const geographyPath = path.join(root, 'src/data/country-geography.ts');
const componentPath = path.join(root, 'src/components/DirectoryGlobe.astro');
const pagePath = path.join(root, 'src/pages/[locale]/directory/index.astro');
const countryPagePath = path.join(root, 'src/pages/[locale]/directory/countries/[code].astro');
const sitemapSourcePath = path.join(root, 'src/pages/sitemap.xml.ts');
const registryPath = path.join(root, 'src/data/global-banking-directory.ts');
const boundaryAttributionPath = path.join(root, 'docs/data-sources/GLOBAL_GEO_BOUNDARIES.md');
const geographyAttributionPath = path.join(root, 'docs/data-sources/COUNTRY_GEOGRAPHY.md');
const directoryDocsPath = path.join(root, 'docs/GLOBAL_BANKING_DIRECTORY.md');
const readmePath = path.join(root, 'README.md');

const [geoText, geographySource, component, page, countryPage, sitemapSource, registry, boundaryAttribution, geographyAttribution, directoryDocs, readme, fileStats] = await Promise.all([
  readFile(geoPath, 'utf8'),
  readFile(geographyPath, 'utf8'),
  readFile(componentPath, 'utf8'),
  readFile(pagePath, 'utf8'),
  readFile(countryPagePath, 'utf8'),
  readFile(sitemapSourcePath, 'utf8'),
  readFile(registryPath, 'utf8'),
  readFile(boundaryAttributionPath, 'utf8'),
  readFile(geographyAttributionPath, 'utf8'),
  readFile(directoryDocsPath, 'utf8'),
  readFile(readmePath, 'utf8'),
  stat(geoPath),
]);

let geo;
try { geo = JSON.parse(geoText); } catch { failures.push('World boundary asset is not valid JSON.'); }
if (geo?.type !== 'FeatureCollection' || !Array.isArray(geo.features)) failures.push('World boundary asset must be a GeoJSON FeatureCollection.');
const features = geo?.features ?? [];
if (features.length !== 177) failures.push('Expected 177 Natural Earth 1:110m geographic features; found ' + features.length + '.');
if (fileStats.size > 1024 * 1024) failures.push('World boundary asset exceeds the 1 MiB performance budget.');

const geographyAst = ts.createSourceFile(geographyPath, geographySource, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
let geographyNode;
function findGeography(node) {
  if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === 'countryGeography' && node.initializer && ts.isArrayLiteralExpression(node.initializer)) {
    geographyNode = node.initializer;
  }
  ts.forEachChild(node, findGeography);
}
findGeography(geographyAst);
if (geographyAst.parseDiagnostics.length) failures.push('Country geography source has TypeScript syntax errors.');
function literal(node) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isNumericLiteral(node)) return Number(node.text);
  if (node.kind === ts.SyntaxKind.NullKeyword) return null;
  if (ts.isArrayLiteralExpression(node)) return node.elements.map(literal);
  if (ts.isObjectLiteralExpression(node)) {
    const value = {};
    for (const property of node.properties) {
      if (!ts.isPropertyAssignment(property)) continue;
      const key = ts.isIdentifier(property.name) || ts.isStringLiteral(property.name) ? property.name.text : null;
      if (key !== null) value[key] = literal(property.initializer);
    }
    return value;
  }
  return undefined;
}
const geography = geographyNode ? geographyNode.elements.map(literal) : [];
if (!geographyNode) failures.push('Missing literal countryGeography array.');
if (geography.length !== 249) failures.push('Expected 249 country/territory reference records aligned to the May 2026 ISO 3166-1 snapshot; found ' + geography.length + '.');

const geographyByCode = new Map();
const alpha3Codes = new Set();
const numericCodes = new Set();
for (const [index, country] of geography.entries()) {
  if (!/^[A-Z]{2}$/.test(country.code ?? '')) failures.push('Invalid ISO alpha-2 attribute at geography row ' + index + '.');
  if (!/^[A-Z]{3}$/.test(country.alpha3 ?? '')) failures.push('Invalid alpha-3 attribute at geography row ' + index + '.');
  if (!/^\d{3}$/.test(country.numericCode ?? '')) failures.push('Invalid zero-padded numeric code at geography row ' + index + '.');
  if (!country.name?.trim()) failures.push('Missing Natural Earth display name at geography row ' + index + '.');
  for (const field of ['nameFa', 'nameAr', 'nameZh', 'nameEs', 'nameFr', 'nameHi']) if (!country[field]?.trim()) failures.push('Missing localized country display name (' + field + ') for ' + country.code + '.');
  if (!Number.isFinite(country.labelLat) || Math.abs(country.labelLat) > 90 || !Number.isFinite(country.labelLng) || Math.abs(country.labelLng) > 180) failures.push('Invalid country label point at geography row ' + index + '.');
  if (geographyByCode.has(country.code)) failures.push('Duplicate ISO alpha-2 geography code: ' + country.code);
  if (alpha3Codes.has(country.alpha3)) failures.push('Duplicate alpha-3 geography code: ' + country.alpha3);
  if (numericCodes.has(country.numericCode)) failures.push('Duplicate numeric geography code: ' + country.numericCode);
  geographyByCode.set(country.code, country);
  alpha3Codes.add(country.alpha3);
  numericCodes.add(country.numericCode);
}
if (geographyByCode.has('XK')) failures.push('Non-ISO Kosovo map alias XK must not be included in the ISO country index.');

const mapAlpha2 = new Map();
for (const [index, feature] of features.entries()) {
  const props = feature?.properties ?? {};
  if (!props.name || typeof props.name !== 'string') failures.push('Map feature ' + index + ' has no display name.');
  if (!['Polygon', 'MultiPolygon'].includes(feature?.geometry?.type)) failures.push('Map feature ' + index + ' has unsupported geometry.');
  if (props.iso_a2 && /^[A-Z]{2}$/.test(props.iso_a2)) {
    if (mapAlpha2.has(props.iso_a2)) failures.push('Duplicate map ISO alpha-2 attribute: ' + props.iso_a2);
    mapAlpha2.set(props.iso_a2, props.name);
  }
  const rings = feature.geometry.type === 'Polygon' ? feature.geometry.coordinates : feature.geometry.coordinates.flat();
  for (const ring of rings) {
    if (!Array.isArray(ring) || ring.length < 4) { failures.push('Map feature ' + index + ' contains an invalid linear ring.'); break; }
    for (const point of ring) {
      if (!Array.isArray(point) || point.length < 2 || !Number.isFinite(point[0]) || !Number.isFinite(point[1]) || Math.abs(point[0]) > 180 || Math.abs(point[1]) > 90) {
        failures.push('Map feature ' + index + ' contains an invalid longitude/latitude coordinate.');
        break;
      }
    }
  }
}
if (mapAlpha2.size !== 174) failures.push('Expected 174 valid ISO alpha-2 attributes in the 1:110m polygon layer; found ' + mapAlpha2.size + '.');
const pointOnlyCodes = geography.filter((country) => !mapAlpha2.has(country.code));
if (pointOnlyCodes.length !== 75) failures.push('Expected 75 point-only country/territory records at 1:110m resolution; found ' + pointOnlyCodes.length + '.');

const countryRegistryStart = registry.indexOf('export const countries:CountryProfile[]=');
const countryRegistryEnd = registry.indexOf('type BankSeed', countryRegistryStart);
const countryRegistryBlock = registry.slice(countryRegistryStart, countryRegistryEnd);
const profileCodes = [...countryRegistryBlock.matchAll(/\{code:'([A-Z]{2})'/g)].map((match) => match[1]);
const centralBankAssociationCount = [...countryRegistryBlock.matchAll(/centralBankId:'institution-/g)].length;
const pendingCountryCount = [...countryRegistryBlock.matchAll(/coverageStatus:'not-yet-profiled'/g)].length;
if (profileCodes.length !== 20) failures.push('Expected 20 country registry entries; found ' + profileCodes.length + '.');
if (centralBankAssociationCount !== 11) failures.push('Expected 11 country-level central-bank association records; found ' + centralBankAssociationCount + '.');
if (pendingCountryCount !== 9) failures.push('Expected 9 country registry entries awaiting research; found ' + pendingCountryCount + '.');
const geographyOnlyCount = geography.length - profileCodes.length;
const withoutCentralBankAssociationCount = geography.length - centralBankAssociationCount;
if (geographyOnlyCount !== 229) failures.push('Expected 229 geography-only country records; found ' + geographyOnlyCount + '.');
if (withoutCentralBankAssociationCount !== 238) failures.push('Expected 238 records without a central-bank association entry; found ' + withoutCentralBankAssociationCount + '.');
for (const code of profileCodes) if (!geographyByCode.has(code)) failures.push('Banking country profile has no geography record: ' + code);
const alpha3Block = page.match(/const countryAlpha3:Record<string,string>=\{([^}]*)\}/);
const alpha3Aliases = alpha3Block ? Object.fromEntries([...alpha3Block[1].matchAll(/([A-Z]{2}):'([A-Z]{3})'/g)].map((match) => [match[1], match[2]])) : {};
if (Object.keys(alpha3Aliases).length !== 20) failures.push('Expected alpha-3 search aliases for all 20 enriched country profiles.');
for (const [code, alpha3] of Object.entries(alpha3Aliases)) {
  if (geographyByCode.get(code)?.alpha3 !== alpha3) failures.push('Search alpha-3 alias does not match geography data for ' + code + '.');
}

if (!component.includes("getContext('webgl'") || !component.includes('directory-globe-overlay')) failures.push('Interactive globe must use WebGL with a geographic overlay.');
if (!component.includes('countryGeography.map') || !component.includes('profile.lng') || !component.includes('profile.lat')) failures.push('All 249 country label points must be connected to the globe.');
if (!component.includes('nameFa: geo.nameFa') || !component.includes('nameAr: geo.nameAr') || !component.includes('nameZh: geo.nameZh')) failures.push('Localized country names are not connected to the globe profile panel.');
if (!component.includes('fallback.hidden = false') || !component.includes('createRadialGradient')) failures.push('A non-WebGL fallback is required.');
if (!component.includes('pointerdown') || !component.includes('wheel') || !component.includes('directory:country-focus')) failures.push('Globe rotation, zoom and country focus interactions are incomplete.');
if (!component.includes('targetYaw') || !component.includes('delta*.085')) failures.push('Animated camera focus transitions are missing.');
if (!component.includes('keydown') || !component.includes('tabindex="0"')) failures.push('Keyboard-accessible globe controls are missing.');
if (!component.includes('new IntersectionObserver') || !component.includes('loadGeography')) failures.push('Geographic geometry is not lazy-loaded near the viewport.');
if (!component.includes('data-labels={JSON.stringify(labels)}')) failures.push('Globe localization labels are not shared with the client script.');
if (!component.includes('best<13')) failures.push('Point-only country marker selection is missing.');
if (!component.includes("strokeStyle='#e8c17c'") || !component.includes("strokeStyle='#4d9de0'") || !component.includes('{labels.selected}')) failures.push('Central-bank, selected-country and geographic marker semantics are not distinguishable.');
if (!component.includes('pagehide') || !component.includes('cancelAnimationFrame')) failures.push('Globe lifecycle cleanup is missing.');
if (!page.includes("countryGeography, getDirectoryRegion") || !page.includes('directoryCountries.map')) failures.push('Directory index does not render all geography records.');
if (!page.includes('countrySearchAliases') || !page.includes('institutionSearchAliases') || !page.includes('const distance=')) failures.push('Multilingual aliases or typo-tolerant search implementation is missing.');
if (!page.includes('country.nameFa') || !page.includes('country.nameAr') || !page.includes('country.nameZh') || !page.includes('country.nameEs') || !page.includes('country.nameFr') || !page.includes('country.nameHi')) failures.push('Country search does not index all localized name fields.');
if (!page.includes('id="dir-clear"') || !page.includes('id="dir-active-filters"')) failures.push('Filter reset or active-filter feedback is missing.');
if (!page.includes('id="dir-subregion"') || !page.includes('card.dataset.subregion===sr.value')) failures.push('Combined subregion filtering is missing.');
if (!page.includes('id="dir-institution-category"') || !page.includes('card.dataset.category===ic.value')) failures.push('Institution category filtering is missing.');
if (!page.includes('id="dir-central-bank"') || !page.includes('card.dataset.centralBank===cb.value')) failures.push('Central-bank association record filtering is missing.');
if (!countryPage.includes('countryGeography.map') || !countryPage.includes('source-natural-earth-country-geography') || !countryPage.includes('source-localized-country-names') || !countryPage.includes('source-iso3166-country-list-crosscheck')) failures.push('Country profile routes do not cover geography-only entities with source attribution.');
if (!countryPage.includes('geography.nameFa') || !countryPage.includes('geography.nameAr') || !countryPage.includes('geography.nameZh') || !countryPage.includes('geography.nameEs') || !countryPage.includes('geography.nameFr') || !countryPage.includes('geography.nameHi')) failures.push('Country profiles do not expose the localized country names.');
if (!sitemapSource.includes('countryGeography.map')) failures.push('Sitemap does not include all geography country routes.');
if (!registry.includes('source-natural-earth-country-geography')) failures.push('Natural Earth geography source is not registered in the canonical directory sources.');
if (!registry.includes('source-localized-country-names')) failures.push('Localized country-name source is not registered in the canonical directory sources.');
if (!registry.includes('source-iso3166-country-list-crosscheck')) failures.push('ISO alpha-2 cross-check source is not registered in the canonical directory sources.');
if (!registry.includes('blob/f8b9a39befe10f13477422b5ee14a961e8e107ea/world/countries.json') || !registry.includes('tree/83a474d1f506931b1a7012813cafdec098e8e3ca/data') || !registry.includes('blob/d0fa82f93a758e937658d0766b79fa037b66730b/data.csv')) failures.push('Reference source URLs must be pinned to immutable commits.');
if (!boundaryAttribution.includes('PDDL 1.0') || !boundaryAttribution.includes('Natural Earth')) failures.push('Polygon data attribution and licence disclosure are incomplete.');
if (!geographyAttribution.includes('249 country/territory reference records') || !geographyAttribution.includes('CC0 1.0') || !geographyAttribution.includes('ISC') || !geographyAttribution.includes('XK') || !geographyAttribution.includes('d0fa82f93a758e937658d0766b79fa037b66730b')) failures.push('Country geography and localized-name provenance, licence or Kosovo exclusion is undocumented.');
if (!directoryDocs.includes('249 country/territory reference records') || !directoryDocs.includes('229 geography-only')) failures.push('Directory methodology does not disclose geography and banking-profile coverage separately.');
if (!readme.includes('249 country and territory reference records') || !readme.includes('229 country pages') || !readme.includes('English, Persian, Arabic, Simplified Chinese, Spanish, French and Hindi')) failures.push('README directory summary is out of sync with the geography baseline or search locales.');

const locales = ['en', 'fa', 'ar', 'zh-cn', 'es', 'hi', 'fr'];
const distRoot = path.join(root, 'dist');
let routeChecks = 0;
for (const locale of locales) {
  for (const country of geography) {
    const route = path.join(distRoot, locale, 'directory', 'countries', country.code, 'index.html');
    try { await access(route); routeChecks++; }
    catch { failures.push('Missing generated country profile route: ' + locale + '/directory/countries/' + country.code + '/'); }
  }
}
if (routeChecks !== 249 * locales.length) failures.push('Expected 1,743 localized country routes; checked ' + routeChecks + '.');

try {
  const sitemap = await readFile(path.join(distRoot, 'sitemap.xml'), 'utf8');
  const countryLocs = sitemap.match(/<loc>[^<]*\/directory\/countries\/[^<]*<\/loc>/g) ?? [];
  if (countryLocs.length !== 249 * locales.length) failures.push('Sitemap country URL count must be 1,743; found ' + countryLocs.length + '.');
} catch {
  failures.push('Generated sitemap.xml is missing or unreadable.');
}

if (failures.length) {
  console.error('Directory globe and geography validation failed:');
  for (const failure of failures) console.error('- ' + failure);
  process.exit(1);
}
console.log('Directory globe validation passed: ' + geography.length + ' country/territory reference records, ' + profileCodes.length + ' country registry entries (' + centralBankAssociationCount + ' central-bank association records, ' + pendingCountryCount + ' awaiting research), ' + geographyOnlyCount + ' geography-only, ' + withoutCentralBankAssociationCount + ' without a central-bank association, ' + pointOnlyCodes.length + ' point-only country/territory records, ' + features.length + ' polygon features (' + mapAlpha2.size + ' valid polygon ISO attributes), ' + routeChecks + ' localized country routes, sitemap parity, WebGL/fallback, keyboard/pointer interaction, camera transitions, cleanup and provenance checked.');
