import { readFile } from 'node:fs/promises';
import { loadLocaleRegistry } from './lib/locale-registry.mjs';

const files = {
  guide: await readFile('docs/OPEN_BANKING_OPEN_FINANCE.md', 'utf8'),
  domain: await readFile('docs/domains/14-open-banking.md', 'utf8'),
  englishReadme: await readFile('README.md', 'utf8'),
  persianReadme: await readFile('README.fa.md', 'utf8'),
  page: await readFile('src/pages/[locale]/knowledge/[slug].astro', 'utf8'),
};

const failures = [];
const requireText = (source, text, label) => {
  if (!source.includes(text)) failures.push(label + ': missing "' + text + '"');
};

for (const [text, label] of [
  ['Review date:** 6 December 2026', 'review date'],
  ['EU legislative status snapshot — 6 December 2026', 'EU status snapshot'],
  ['intends to withdraw within six months', 'FiDA intended withdrawal'],
  ['not been formally withdrawn or enacted', 'FiDA legal-status caveat'],
  ['No trilogue has taken place since June 2025', 'FiDA negotiation history'],
  ['PSD3 procedure', 'PSD3 primary tracker'],
  ['PSR procedure', 'PSR primary tracker'],
  ['Commission Work Programme 2027', 'Commission work programme source'],
  ['Annex III — intended withdrawals', 'Commission withdrawal annex'],
  ['Project Aperta', 'BIS Project Aperta coverage'],
]) requireText(files.guide, text, label);

requireText(files.domain, 'https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/OPEN_BANKING_OPEN_FINANCE.md', 'Domain 14 cross-reference');
requireText(files.englishReadme, 'docs/OPEN_BANKING_OPEN_FINANCE.md', 'English README index');
requireText(files.persianReadme, 'docs/OPEN_BANKING_OPEN_FINANCE.md', 'Persian README index');
requireText(files.page, "category.id === 'open-banking'", 'localized knowledge page integration');
requireText(files.page, 'OPEN_BANKING_OPEN_FINANCE.md', 'specialist guide page link');

const expectedLocales = (await loadLocaleRegistry()).map((locale) => locale.code === 'zh-cn' ? 'zh-CN' : locale.code);
const links = [...files.guide.matchAll(/https:\/\/translate\.google\.com\/translate\?sl=en&tl=([^&]+)&u=/g)].map(match => match[1]);
for (const locale of expectedLocales) {
  if (!links.includes(locale)) failures.push('Specialist guide is missing explicit English-source translation target: ' + locale);
}
if (links.length !== 7) failures.push('Expected exactly seven translation links in specialist guide; found ' + links.length);

if (failures.length) {
  console.error(failures.map(item => 'FAIL ' + item).join('\n'));
  process.exit(1);
}
console.log('Open Banking specialist-guide integrity passed: legal-status snapshot, primary-source references, domain/site/README integration and seven explicit-source translation targets verified.');
