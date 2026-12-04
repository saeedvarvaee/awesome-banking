import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const editions = [
  { code: 'en', file: 'README.md' },
  { code: 'fa', file: 'README.fa.md' },
  { code: 'ar', file: 'README.ar.md' },
  { code: 'zh', file: 'README.zh-CN.md' },
  { code: 'es', file: 'README.es.md' },
  { code: 'hi', file: 'README.hi.md' },
  { code: 'fr', file: 'README.fr.md' },
];
const domains = [
  '01-banking-fundamentals.md','02-central-banking.md','03-commercial-retail-banking.md',
  '04-corporate-investment-banking.md','05-islamic-banking.md','06-banking-accounting.md',
  '07-regulation-supervision.md','08-risk-management.md','09-treasury-alm.md',
  '10-financial-markets.md','11-payments-infrastructure.md','12-digital-banking.md',
  '13-fintech.md','14-open-banking.md','15-core-banking.md','16-ai-banking.md',
  '17-banking-data-analytics.md','18-blockchain-tokenization.md','19-aml-kyc.md',
  '20-cyber-resilience.md','21-trade-finance.md','22-sustainable-finance.md',
  '23-financial-inclusion.md','24-banking-research.md','25-banking-software.md',
  '26-financial-datasets.md','27-developer-resources.md','28-books.md','29-courses.md',
  '30-media.md','31-associations.md','32-careers.md','33-regional-banking.md',
  '34-glossaries.md','35-open-source.md'
];
const failures = [];
const expectedTargets = editions.map(({ file }) => file);

for (const edition of editions) {
  const source = await readFile(path.join(root, edition.file), 'utf8');
  if (!source.includes('# AWESOME BANKING')) failures.push(edition.file + ': missing project heading.');
  if (/translate\.google\.com/i.test(source)) failures.push(edition.file + ': language navigation still relies on machine-translation URLs.');
  if (!source.includes('social-preview.png')) failures.push(edition.file + ': missing linked project cover image.');
  if (!source.includes('src="public/favicon.svg"')) failures.push(edition.file + ': missing the vector A brand mark (public/favicon.svg).');
  const targets = [...source.matchAll(/\]\((README(?:\.[A-Za-z-]+)?\.md)\)/g)].map((match) => match[1]);
  for (const target of expectedTargets) {
    if (target === edition.file) continue;
    if (!targets.includes(target)) failures.push(edition.file + ': missing direct language link to ' + target + '.');
  }
  for (const target of targets) {
    if (!expectedTargets.includes(target)) failures.push(edition.file + ': unexpected README target ' + target + '.');
  }
  for (const domain of domains) {
    if (!source.includes('docs/domains/' + domain)) failures.push(edition.file + ': missing direct guide link to docs/domains/' + domain + '.');
  }
}
if (failures.length) {
  console.error('README language and domain navigation check failed:');
  for (const failure of failures) console.error('- ' + failure);
  process.exit(1);
}
console.log('README navigation passed: all seven editions link to all 35 domain guides, the linked cover image, and the other six language editions.');
