import type { APIRoute } from 'astro';
import { categories } from '../data/knowledge';
import { locales } from '../data/locales';
import { researchSections } from '../data/research-practice';
import { directoryProfiles, countries } from '../data/global-banking-directory';

const site = 'https://saeedvarvaee.github.io';
const base = site + '/awesome-banking';

// Keep this list aligned with the canonical localized route directories under
// src/pages/[locale]. Route validation checks every generated locale/route pair.
export const localizedRoutePaths = [
  '',
  'api-guides/',
  'architecture-explorer/',
  'architecture-explorer/reference-models/',
  'developer-lab/engineering-blueprint/',
  'standards-interoperability/',
  'developer-lab/',
  'advanced-language-ecosystem/',
  'books/',
  'comparisons/',
  'community/',
  'datasets/',
  'directory/',
  'governance/',
  'institution-registers/',
  'knowledge/',
  'knowledge/standards/',
  'knowledge/aml-kyc/field-guide/',
  'learning-paths/',
  'localization-review/',
  'research/',
  'research/publications/',
  'research-practice/',
  ...researchSections.map((section) => 'research-practice/' + section.slug + '/'),
  'resources/',
  'roadmap/',
  'software/',
  'specialist-banking/',
  'updates/',
  'risk-lab/',
] as const;

const urls = [
  base + '/',
  ...locales.flatMap((locale) =>
    localizedRoutePaths.map((route) => base + '/' + locale.code + '/' + route),
  ),
  ...locales.flatMap((locale) => [
    ...categories.map((category) => base + '/' + locale.code + '/knowledge/' + category.id + '/'),
    ...categories.map((category) => base + '/' + locale.code + '/community/' + category.id + '/'),
  ]),
  ...locales.flatMap((locale) => directoryProfiles.map((entry) => base + '/' + locale.code + '/directory/' + entry.id + '/')),
  ...locales.flatMap((locale) => countries.map((country) => base + '/' + locale.code + '/directory/countries/' + country.code + '/')),
];

const uniqueUrls = [...new Set(urls)];

if (uniqueUrls.length !== urls.length) {
  throw new Error('Sitemap contains duplicate canonical URLs.');
}

const escapeXml = (value: string) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&apos;');

export const GET: APIRoute = () => {
  const entries = uniqueUrls.map((url) => {
    const route = url.slice(base.length);
    const isLocalized = /^\/(en|fa|ar|zh-cn|es|hi|fr)\//.test(route);
    const suffix = isLocalized ? route.replace(/^\/(en|fa|ar|zh-cn|es|hi|fr)\//, '') : null;
    const alternates = suffix === null ? '' : [
      ...locales.map((locale) => {
        const lang = locale.code === 'zh-cn' ? 'zh-CN' : locale.code;
        const href = base + '/' + locale.code + '/' + suffix;
        return '<xhtml:link rel="alternate" hreflang="' + lang + '" href="' + escapeXml(href) + '" />';
      }),
      '<xhtml:link rel="alternate" hreflang="x-default" href="' + escapeXml(base + '/en/' + suffix) + '" />',
    ].join('');
    return '<url><loc>' + escapeXml(url) + '</loc>' + alternates + '</url>';
  }).join('');

  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?>' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' +
    entries +
    '</urlset>',
    { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } },
  );
};
