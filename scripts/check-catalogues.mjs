import { readFile } from 'node:fs/promises';
import { loadLocaleRegistry } from './lib/locale-registry.mjs';

const publications = JSON.parse(await readFile(new URL('../src/data/research-publications.json', import.meta.url), 'utf8'));
const projects = JSON.parse(await readFile(new URL('../src/data/software-comparison.json', import.meta.url), 'utf8'));
const failures = [];
const locales = (await loadLocaleRegistry()).map((locale) => locale.code);
const doiPattern = /^10\.\d{4,9}\/[-._;()/:A-Z0-9]+$/i;
const allowedSubjects = new Set(['bank-liquidity','digital-banking','payments-cbdc','bank-capital-risk','data-integrity']);
const spdx = new Set(['Apache-2.0','MIT','AGPL-3.0','GPL-3.0-only','GPL-3.0-or-later','MPL-2.0','BSD-2-Clause','BSD-3-Clause','EPL-2.0','CDDL-1.0','LGPL-3.0-only','ISC']);
const ids = new Set();
const dois = new Set();
for (const item of publications) {
  if (!item.id || ids.has(item.id)) failures.push('Publication ID missing or duplicated: ' + item.id);
  ids.add(item.id);
  for (const field of ['title','authors','year','date','type','venue','publisher','subject','summary','url','metadataUrl','access']) {
    if (item[field] === undefined || item[field] === null || item[field] === '') failures.push(item.id + ': missing required field ' + field);
  }
  if (!Array.isArray(item.authors) || item.authors.length === 0 || item.authors.some((author) => !author || /authors listed/i.test(author))) failures.push(item.id + ': author list is not complete');
  if (!allowedSubjects.has(item.subject)) failures.push(item.id + ': unknown subject taxonomy ' + item.subject);
  if (item.date.length !== 10 || Number.isNaN(Date.parse(item.date))) failures.push(item.id + ': invalid publication date ' + item.date);
  if (item.doi) {
    if (!doiPattern.test(item.doi)) failures.push(item.id + ': malformed DOI ' + item.doi);
    if (dois.has(item.doi.toLowerCase())) failures.push('Duplicate DOI: ' + item.doi);
    dois.add(item.doi.toLowerCase());
    if (!item.url.includes(item.doi) && !item.metadataUrl.includes(item.doi)) failures.push(item.id + ': DOI not represented in publisher or metadata URL');
  } else if (!item.identifier) failures.push(item.id + ': DOI-less publication requires an institutional identifier');
  for (const field of ['url','metadataUrl']) if (!/^https:\/\//.test(item[field])) failures.push(item.id + ': invalid ' + field);
}
const projectIds = new Set();
const repos = new Set();
for (const item of projects) {
  if (!item.id || projectIds.has(item.id)) failures.push('Software ID missing or duplicated: ' + item.id);
  projectIds.add(item.id);
  if (!item.repo || repos.has(item.repo)) failures.push('Software repository missing or duplicated: ' + item.repo);
  repos.add(item.repo);
  for (const field of ['name','repo','url','license','language','role','deployment','lastPush','scope','caveat']) {
    if (!item[field]) failures.push(item.id + ': missing required field ' + field);
  }
  if (!spdx.has(item.license)) failures.push(item.id + ': unrecognized or unverified SPDX identifier ' + item.license);
  if (!/^https:\/\/github\.com\//.test(item.url)) failures.push(item.id + ': repository URL is not GitHub HTTPS');
  if (!/^\d{4}-\d{2}-\d{2}T/.test(item.lastPush)) failures.push(item.id + ': invalid lastPush timestamp');
  if (item.releaseDate && (item.releaseDate.length !== 10 || Number.isNaN(Date.parse(item.releaseDate)))) failures.push(item.id + ': invalid releaseDate');
  if (item.release && (!item.releaseDate || !item.releaseUrl)) failures.push(item.id + ': release tag requires date and URL');
  if (!item.release && (item.releaseDate || item.releaseUrl)) failures.push(item.id + ': null release must not have partial release metadata');
}
const localeRegistry = await readFile(new URL('../src/data/locales.ts', import.meta.url), 'utf8');
for (const locale of locales) if (!localeRegistry.includes("code: '" + locale + "'")) failures.push('Locale registry is missing ' + locale);
const publicationPage = await readFile(new URL('../src/pages/[locale]/research/publications/index.astro', import.meta.url), 'utf8');
const softwarePage = await readFile(new URL('../src/pages/[locale]/software/index.astro', import.meta.url), 'utf8');
for (const [name, source] of [['publication', publicationPage], ['software', softwarePage]]) {
  if (!source.includes('getStaticPaths') || !source.includes('locales.map')) failures.push(name + ': route does not generate from the canonical seven-locale registry');
  for (const locale of locales) if (!source.includes(locale + ':') && !source.includes("'" + locale + "':")) failures.push(name + ': missing localized interface dictionary for ' + locale);
}
for (const subject of allowedSubjects) if (!publicationPage.includes("'" + subject + "':")) failures.push('Publication page is missing localized subject label ' + subject);
if (publications.length < 20) failures.push('Research index unexpectedly contains fewer than 20 records.');
if (dois.size < 13) failures.push('Research index unexpectedly contains fewer than 13 DOI records.');
if (projects.length < 12) failures.push('Software comparison unexpectedly contains fewer than 12 records.');
if (failures.length) {
  console.error('Catalogue validation failed:');
  for (const failure of failures) console.error('- ' + failure);
  process.exit(1);
}
console.log('Catalogue validation passed: ' + publications.length + ' publications (' + dois.size + ' unique DOI records), ' + projects.length + ' software repositories, ' + locales.length + ' supported locales.');
