import type { APIRoute } from 'astro';
import { categories } from '../data/knowledge';
import { locales } from '../data/locales';

const site = 'https://saeedvarvaee.github.io';
const base = site + '/awesome-banking';
const localeRoutes = ['', 'knowledge/', 'resources/', 'research/', 'learning-paths/', 'datasets/', 'specialist-banking/', 'institution-registers/', 'governance/', 'updates/'];
const urls = [
  base + '/',
  ...locales.flatMap((locale) => localeRoutes.map((route) => base + '/' + locale.code + '/' + route)),
  ...locales.flatMap((locale) => categories.map((category) => base + '/' + locale.code + '/knowledge/' + category.id + '/')),
];

const escapeXml = (value: string) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&apos;');

export const GET: APIRoute = () => {
  const entries = urls.map((url) => {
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
