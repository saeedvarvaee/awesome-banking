import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const page = read('src/pages/[locale]/comparisons/index.astro');
const header = read('src/components/SiteHeader.astro');
const navigation = read('src/data/navigation.ts');
const component = read('src/components/GlobalCountryPlatform.astro');
const docs = read('docs/GLOBAL_COUNTRY_INDICATORS_PLATFORM.md');
const required = [
  ['page', page, "import GlobalCountryPlatform from '../../../components/GlobalCountryPlatform.astro'"],
  ['page', page, '<GlobalCountryPlatform locale={locale} />'],
  ['component', component, "api+'/country?format=json&per_page=400'"],
  ['component', component, "per_page=1000&page=' + nextPage"],
  ['component', component, 'data-load-globe'],
  ['component', component, 'data-indicator-more'],
  ['component', component, "api+'/country?format=json&per_page=400'"],
  ['component', component, "region?.id!=='NA'"],
  ['component', component, "mrnev=1"],
  ['component', component, "ISO3166-1-Alpha-3"],
  ['component', component, 'https://api.frankfurter.dev/v2/rate/'],
  ['component', component, 'https://api.frankfurter.dev/v2/currencies'],
  ['component', component, 'data-global-country-platform'],
  ['component', component, 'data-export-csv'],
  ['component', component, 'polygonLabel'],
  ['docs', docs, 'not a complete ISO 3166 country-and-territory registry'],
  ['docs', docs, 'Null observations are rendered as missing'],
  ['docs', docs, 'Frankfurter v2 blends reference rates from multiple central banks and official institutions'],
];
for (const [file, source, value] of required) {
  if (!source.includes(value)) throw new Error(file + ': missing required contract: ' + value);
}
const titles = [
  'Country Indicators Comparison',
  'مقایسه شاخص‌های کشورها',
  'مقارنة مؤشرات الدول',
  '国家指标比较',
  'Comparación de indicadores por país',
  'देशों के संकेतकों की तुलना',
  'Comparaison des indicateurs des pays',
];
for (const title of titles) {
  if (!page.includes("title: '" + title + "'")) throw new Error('Missing localized page title: ' + title);
  if (!navigation.includes("'" + title + "'")) throw new Error('Missing localized navigation label: ' + title);
}
if (component.includes('deldesierto/geo-countries') || component.includes('ISO_A3||')) {
  throw new Error('Globe boundary source or ISO property contract is inconsistent.');
}
if (!header.includes("getNavigationCopy(locale)")) throw new Error('Site header must consume the centralized localized navigation registry.');
console.log('Global country platform contracts passed: seven page titles and centralized navigation labels, World Bank metadata/catalogue, aggregate exclusion, GeoJSON join, Frankfurter conversion, CSV export and documented coverage limits.');
