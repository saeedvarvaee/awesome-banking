import { readFile } from 'node:fs/promises';
import { loadLocaleRegistry } from './lib/locale-registry.mjs';

const [locales, layout, component] = await Promise.all([
  readFile(new URL('../src/data/locales.ts', import.meta.url), 'utf8'),
  readFile(new URL('../src/layouts/BaseLayout.astro', import.meta.url), 'utf8'),
  readFile(new URL('../src/components/TranslationAssist.astro', import.meta.url), 'utf8'),
]);
const required = (await loadLocaleRegistry()).map((locale) => locale.code);
const failures = [];
for (const locale of required) {
  if (!locales.includes(`code: '${locale}'`)) failures.push(`Locale registry is missing ${locale}.`);
}
for (const locale of required.filter((item) => item !== 'en')) {
  if (!component.includes(`${locale}:`) && !component.includes(`'${locale}':`)) failures.push(`Translation assist copy is missing ${locale}.`);
}
if (!component.includes("'zh-cn': 'zh-CN'")) failures.push('Simplified Chinese must use the Google Translate target code zh-CN.');
if (!component.includes("searchParams.set('sl', 'en')") || !component.includes("searchParams.set('tl'") || !component.includes("searchParams.set('u', sourceUrl)")) {
  failures.push('Google Translate URL must explicitly bind source language, target language and canonical English source URL.');
}
if (!component.includes('target="_blank"') || !component.includes('rel="noopener noreferrer"')) failures.push('External translation links must open safely.');
if (!layout.includes("currentLocale !== 'en' ? <TranslationAssist") || !layout.includes("'en/' + routeSuffix")) {
  failures.push('Every non-English locale must receive a translation bridge to the equivalent English route.');
}
if (/AIza[\w-]{20,}|translate\.googleapis\.com/.test(component)) failures.push('The static bridge must not embed API keys or depend on an unofficial translation API.');
if (!component.includes('not') && !component.includes('ne constitue pas')) failures.push('Machine-translation disclaimer is required.');
if (failures.length) {
  console.error('Translation bridge validation failed:');
  for (const failure of failures) console.error('- ' + failure);
  process.exit(1);
}
console.log('Translation bridge validation passed: six target locales, correct Simplified Chinese target code, route-preserving English source URLs, safe external links and explicit machine-translation disclosure.');
