import { access, readFile } from 'node:fs/promises';
import path from 'node:path';
import { loadLocaleRegistry } from './lib/locale-registry.mjs';

const root = path.resolve('.');
const locales = (await loadLocaleRegistry()).map((locale) => locale.code);
const slugs = ['about','governance','research-council','research-agenda','publications','professional-development','cooperation','country-chapters','events','membership','ethics','transparency','legal-readiness','funding','contact'];
const failures = [];
const requiredDocs = ['README.md','INSTITUTIONAL_CHARTER.md','GOVERNANCE_FRAMEWORK.md','RESEARCH_AND_PUBLICATIONS.md','PUBLICATION_STANDARD.md','PROFESSIONAL_DEVELOPMENT.md','INTERNATIONAL_COOPERATION.md','MEMBERSHIP_AND_EVENTS.md','LEGAL_AND_FINANCIAL_READINESS.md','ETHICS_AND_TRANSPARENCY.md'];
for (const file of requiredDocs) {
  try { await access(path.join(root,'docs/institutional',file)); }
  catch { failures.push('Missing institutional source document: '+file); }
}
const source = await readFile(path.join(root,'src/data/institute.ts'),'utf8');
for (const slug of slugs) if (!source.includes("slug:'"+slug+"'")) failures.push('Missing institutional route definition: '+slug);
for (const locale of locales) if (!source.includes(locale+':{') && !source.includes("'"+locale+"':{")) failures.push('Missing localized institutional dictionary: '+locale);
const docs = await Promise.all(requiredDocs.map(file=>readFile(path.join(root,'docs/institutional',file),'utf8')));
const combined = docs.join('\n').toLowerCase();
for (const term of ['conflicts of interest','peer review','correction','retraction','fundraising','cross-border','membership','country chapter','sponsorship','public benefit']) {
  if (!combined.includes(term)) failures.push('Institutional documents do not cover: '+term);
}
const dist = path.join(root,'dist');
for (const locale of locales) {
  try { await readFile(path.join(dist,locale,'institute','index.html'),'utf8'); }
  catch { failures.push('Missing generated institutional landing page: '+locale+'/institute/'); }
  for (const slug of slugs) {
    const file = path.join(dist,locale,'institute',slug,'index.html');
    try {
      const html = await readFile(file,'utf8');
      if (!html.includes('<main id="main-content"')) failures.push(locale+'/'+slug+': missing main content landmark.');
      if (!html.includes('PROPOSED') && !html.includes('پیشنهادی') && !html.includes('مقترح') && !html.includes('拟议') && !html.includes('PROPUESTO') && !html.includes('प्रस्तावित') && !html.includes('PROPOSÉ')) failures.push(locale+'/'+slug+': missing proposed-status disclosure.');
      if (!html.includes('lang="en"')) failures.push(locale+'/'+slug+': detailed policy language must be explicitly marked English.');
    } catch { failures.push('Missing generated institutional section: '+locale+'/institute/'+slug+'/'); }
  }
}
if (failures.length) {
  console.error('Institutional framework validation failed:');
  for (const failure of failures) console.error('- '+failure);
  process.exit(1);
}
console.log('Institutional framework validation passed: '+requiredDocs.length+' documents, '+slugs.length+' sections and '+locales.length+' locales ('+(slugs.length*locales.length)+' section routes plus 7 landing routes).');
