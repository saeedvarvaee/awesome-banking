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
const semanticSections = {
  en: ['Explore the ecosystem','The 35 knowledge domains','Main project resources','CURATION METHODOLOGY','CONTRIBUTING','Research and software catalogues','LICENSE'],
  fa: ['درباره پروژه','نقشه دانش','کتابخانه منابع','روش گزینش','مشارکت','نمایه پژوهش','مجوز'],
  ar: ['نبذة عن المشروع','خريطة المعرفة','مكتبة المصادر','إرشادات اختيار المصادر','المساهمة','فهرس الأبحاث','الترخيص'],
  zh: ['项目简介','知识地图','资源库','资源筛选原则','如何参与','研究索引','许可证'],
  es: ['Acerca del proyecto','Mapa de conocimiento','Biblioteca de recursos','Criterios de selección','Cómo contribuir','Índice de investigación','Licencia'],
  hi: ['परियोजना के बारे में','ज्ञान मानचित्र','संसाधन पुस्तकालय','चयन के सिद्धांत','योगदान कैसे करें','शोध सूचकांक','लाइसेंस'],
  fr: ['À propos du projet','Cartographie des connaissances','Bibliothèque de ressources','Principes de sélection','Contribuer','Index de recherche','Licence'],
};

for (const edition of editions) {
  const source = await readFile(path.join(root, edition.file), 'utf8');
  if (!source.includes('# AWESOME BANKING')) failures.push(edition.file + ': missing project heading.');
  if (/translate\.google\.com/i.test(source)) failures.push(edition.file + ': language navigation still relies on machine-translation URLs.');
  const hasProjectCover = source.includes('repository-homepage-3d.svg') || source.includes('social-preview.png');
  if (!hasProjectCover) failures.push(edition.file + ': missing a committed project-cover image (3D repository hero or social preview).');
  if (!source.includes('src="public/favicon.svg"')) failures.push(edition.file + ': missing the vector A brand mark (public/favicon.svg).');
  for (const section of semanticSections[edition.code]) {
    if (!source.toLocaleLowerCase().includes(section.toLocaleLowerCase())) failures.push(edition.file + ': missing semantic section heading/content marker: ' + section + '.');
  }
  const domainLinks = [...source.matchAll(/\]\(docs\/domains\/\d{2}-[a-z0-9-]+\.md\)/g)].length;
  if (domainLinks !== 35) failures.push(edition.file + ': expected exactly 35 linked domain guides, found ' + domainLinks + '.');
  const localeSiteLink = source.includes('https://saeedvarvaee.github.io/awesome-banking/' + (edition.code === 'zh' ? 'zh-cn' : edition.code) + '/');
  if (!localeSiteLink) failures.push(edition.file + ': missing canonical localized website link.');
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
console.log('README semantic parity passed: seven editions, seven required editorial sections, exactly 35 domain links, canonical localized site links, linked cover image, and six language cross-links. This is structural validation, not native-speaker approval.');
