import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
const geoPath = path.join(root, 'public/data/world-countries-110m.geojson');
const componentPath = path.join(root, 'src/components/DirectoryGlobe.astro');
const pagePath = path.join(root, 'src/pages/[locale]/directory/index.astro');
const registryPath = path.join(root, 'src/data/global-banking-directory.ts');
const attributionPath = path.join(root, 'docs/data-sources/GLOBAL_GEO_BOUNDARIES.md');

const [geoText, component, page, registry, attribution, fileStats] = await Promise.all([
  readFile(geoPath, 'utf8'),
  readFile(componentPath, 'utf8'),
  readFile(pagePath, 'utf8'),
  readFile(registryPath, 'utf8'),
  readFile(attributionPath, 'utf8'),
  stat(geoPath),
]);
let geo;
try { geo = JSON.parse(geoText); } catch { failures.push('World boundary asset is not valid JSON.'); }
if (geo?.type !== 'FeatureCollection' || !Array.isArray(geo.features)) failures.push('World boundary asset must be a GeoJSON FeatureCollection.');

const features = geo?.features ?? [];
if (features.length !== 177) failures.push('Expected the pinned Natural Earth 110m snapshot to contain 177 geographic features; found ' + features.length + '.');
if (fileStats.size > 1024 * 1024) failures.push('World boundary asset exceeds the 1 MiB performance budget.');

const alpha2 = new Map();
const alpha3 = new Map();
for (const [index, feature] of features.entries()) {
  const props = feature?.properties ?? {};
  if (!props.name || typeof props.name !== 'string') failures.push('Feature ' + index + ' has no display name.');
  if (!['Polygon', 'MultiPolygon'].includes(feature?.geometry?.type)) failures.push('Feature ' + index + ' has unsupported geometry.');
  if (props.iso_a2 && /^[A-Z]{2}$/.test(props.iso_a2)) {
    if (alpha2.has(props.iso_a2)) failures.push('Duplicate map ISO alpha-2 attribute: ' + props.iso_a2);
    alpha2.set(props.iso_a2, props.name);
  }
  if (props.iso_a3 && /^[A-Z]{3}$/.test(props.iso_a3)) {
    if (alpha3.has(props.iso_a3)) failures.push('Duplicate map ISO alpha-3 attribute: ' + props.iso_a3);
    alpha3.set(props.iso_a3, props.name);
  }
  const rings = feature.geometry.type === 'Polygon' ? feature.geometry.coordinates : feature.geometry.coordinates.flat();
  for (const ring of rings) {
    if (!Array.isArray(ring) || ring.length < 4) { failures.push('Feature ' + index + ' contains an invalid linear ring.'); break; }
    for (const point of ring) {
      if (!Array.isArray(point) || point.length < 2 || !Number.isFinite(point[0]) || !Number.isFinite(point[1]) || Math.abs(point[0]) > 180 || Math.abs(point[1]) > 90) {
        failures.push('Feature ' + index + ' contains an invalid longitude/latitude coordinate.');
        break;
      }
    }
  }
}

const profileCodes = [...registry.matchAll(/\{code:'([A-Z]{2})'/g)].map((match) => match[1]);
if (alpha2.size !== 174) failures.push('Expected 174 valid ISO alpha-2 attributes in the pinned map layer; found ' + alpha2.size + '.');
const alpha3Block = page.match(/const countryAlpha3:Record<string,string>=\\{([^}]*)\\}/);
const alpha3Aliases = alpha3Block ? Object.fromEntries([...alpha3Block[1].matchAll(/([A-Z]{2}):'([A-Z]{3})'/g)].map((match) => [match[1], match[2]])) : {};
for (const [code, alpha3Code] of Object.entries(alpha3Aliases)) {
  const feature = features.find((item) => item.properties?.iso_a2 === code);
  if (feature && feature.properties?.iso_a3 !== alpha3Code) failures.push('Alpha-3 alias does not match the geographic source for ' + code + '.');
}
if (Object.keys(alpha3Aliases).length !== 20) failures.push('Expected alpha-3 search aliases for all 20 structured country profiles.');
const missingGeometry = profileCodes.filter((code) => !alpha2.has(code));
if (missingGeometry.length !== 1 || missingGeometry[0] !== 'SG') failures.push('Unexpected profile-to-map geometry mismatch: ' + missingGeometry.join(', '));
if (!component.includes("getContext('webgl'") || !component.includes('directory-globe-overlay')) failures.push('Interactive globe must use WebGL with a geographic overlay.');
if (!component.includes('fallback.hidden = false') || !component.includes('createRadialGradient')) failures.push('A non-WebGL fallback is required.');
if (!component.includes('pointerdown') || !component.includes('wheel') || !component.includes('directory:country-focus')) failures.push('Globe rotation, zoom and country focus interactions are incomplete.');
if (!component.includes('targetYaw') || !component.includes('delta*.085')) failures.push('Animated camera focus transitions are missing.');
if (!component.includes('keydown') || !component.includes('tabindex="0"')) failures.push('Keyboard-accessible globe controls are missing.');
if (!component.includes('pagehide') || !component.includes('cancelAnimationFrame')) failures.push('Globe lifecycle cleanup is missing.');
if (!page.includes('<DirectoryGlobe locale={locale} base={base}/>')) failures.push('Directory landing route does not render the globe component.');
if (!page.includes('countrySearchAliases') || !page.includes('institutionSearchAliases') || !page.includes('const distance=')) failures.push('Multilingual aliases or typo-tolerant search implementation is missing.');
if (!page.includes('id="dir-clear"') || !page.includes('id="dir-active-filters"')) failures.push('Filter reset or active-filter feedback is missing.');
if (!attribution.includes('PDDL 1.0') || !attribution.includes('Natural Earth')) failures.push('Geographic data attribution and licence disclosure are incomplete.');

if (failures.length) {
  console.error('Directory globe validation failed:');
  for (const failure of failures) console.error('- ' + failure);
  process.exit(1);
}
console.log('Directory globe validation passed: ' + features.length + ' geographic features, ' + alpha2.size + ' valid ISO alpha-2 attributes, ' + profileCodes.length + ' structured country profiles (' + (profileCodes.length - missingGeometry.length) + ' with matching map geometry), ' + Math.round(fileStats.size / 1024) + ' KiB local GeoJSON, WebGL/fallback, map interactions, search aliases, lifecycle hooks and attribution checked. Singapore is explicitly excluded from the 110m boundary layer because its small geographic footprint is not represented at this scale.');
