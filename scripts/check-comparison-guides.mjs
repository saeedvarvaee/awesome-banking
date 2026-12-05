import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const read = (path) => readFileSync(resolve(process.cwd(), path), 'utf8');
const checks = [];
const requireText = (path, fragments) => {
  const source = read(path);
  for (const fragment of fragments) {
    if (!source.includes(fragment)) checks.push(path + ': missing ' + fragment);
  }
};
const locales = ['en:', 'fa:', 'ar:', "'zh-cn':", 'es:', 'hi:', 'fr:'];

requireText('src/pages/[locale]/comparisons/index.astro', [
  ...locales,
  "https://api.worldbank.org/v2/country?format=json&per_page=400",
  "https://api.worldbank.org/v2/country/",
  "https://api.fdic.gov/banks/institutions?",
  'NAME:"',
  "https://api.fdic.gov/banks/financials?",
  'NY.GDP.MKTP.CD',
  'NY.GDP.MKTP.KD.ZG',
  'FP.CPI.TOTL.ZG',
  'FS.AST.PRVT.GD.ZS',
  'FB.CBK.BRCH.P5',
  'FX.OWN.TOTL.ZS',
  'CERT,NAME,REPDTE,ASSET,LIAB,DEP,EQTOT',
  'ACTIVE',
  'bankFinancialNoData',
  'bankPartialData',
  'textContent',
  'aria-live',
  'data-registers'
]);
requireText('src/pages/[locale]/api-guides/index.astro', [
  ...locales,
  'OpenAPI Specification',
  '3.2.1',
  'SDMX 3.1',
  'RFC 9700',
  'RFC 10017',
  'FAPI 2.0',
  'ISO 20022-1:2026',
  'ISO/TS 23029:2020',
  'Bank Data API Beta 0.1.0'
]);
requireText('docs/API_STANDARDS_IMPLEMENTATION_GUIDES.md', [
  'OpenAPI Specification 3.2.1',
  'SDMX-JSON',
  'RFC 9700',
  'RFC 10017',
  'FAPI 2.0',
  'ISO 20022-1:2026',
  'ISO/TS 23029:2020',
  'FDIC BankFind Suite API'
]);
requireText('docs/COUNTRY_INSTITUTION_COMPARISONS.md', [
  'NY.GDP.MKTP.CD',
  'FX.OWN.TOTL.ZS',
  'FDIC certificate number',
  'REPDTE',
  'not a consolidated register'
]);
requireText('src/components/SiteHeader.astro', [
  "'/comparisons/'",
  "'/api-guides/'"
]);
requireText('src/components/LocaleHome.astro', [
  "'/comparisons/'",
  "'/api-guides/'"
]);
requireText('src/styles/global.css', ['@import "./comparison.css";']);
requireText('src/styles/comparison.css', [
  '.terminology-section .terminology-table tbody td{color:#273449!important',
  '.terminology-section .terminology-table tbody th{color:#111827!important',
  '.comparison-table thead th{background:#eaf0f7;color:#1e3554'
]);
requireText('docs/domains/26-financial-datasets.md', [
  'country and institution comparison workspace',
  'https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/COUNTRY_INSTITUTION_COMPARISONS.md'
]);
requireText('docs/domains/27-developer-resources.md', [
  'API and standards guide',
  'https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/API_STANDARDS_IMPLEMENTATION_GUIDES.md'
]);

if (checks.length) {
  console.error('Comparison and API guide validation failed:');
  for (const issue of checks) console.error(' - ' + issue);
  process.exitCode = 1;
} else {
  console.log('Comparison views, public data endpoints, localized routes, versioned standards and terminology contrast checks passed.');
}
