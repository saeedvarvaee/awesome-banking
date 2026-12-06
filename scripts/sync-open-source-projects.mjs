import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projects = JSON.parse(await readFile(new URL('../src/data/open-source-projects.json', import.meta.url), 'utf8'));
const categories = [
  ["01","banking-fundamentals","Banking Fundamentals","01-banking-fundamentals.md"],
  ["02","central-banking","Central Banking and Monetary Economics","02-central-banking.md"],
  ["03","commercial-retail-banking","Commercial and Retail Banking","03-commercial-retail-banking.md"],
  ["04","corporate-investment-banking","Corporate and Investment Banking","04-corporate-investment-banking.md"],
  ["05","islamic-banking","Islamic Banking and Finance","05-islamic-banking.md"],
  ["06","banking-accounting","Banking Accounting and Financial Analysis","06-banking-accounting.md"],
  ["07","regulation-supervision","Banking Regulation and Supervision","07-regulation-supervision.md"],
  ["08","risk-management","Banking Risk Management","08-risk-management.md"],
  ["09","treasury-alm","Treasury, ALM and Liquidity Management","09-treasury-alm.md"],
  ["10","financial-markets","Financial Markets and Capital Markets","10-financial-markets.md"],
  ["11","payments-infrastructure","Payments and Financial Infrastructure","11-payments-infrastructure.md"],
  ["12","digital-banking","Digital Banking and Neobanks","12-digital-banking.md"],
  ["13","fintech","FinTech Ecosystem","13-fintech.md"],
  ["14","open-banking","Open Banking and Open Finance","14-open-banking.md"],
  ["15","core-banking","Core Banking Systems","15-core-banking.md"],
  ["16","ai-banking","Artificial Intelligence in Banking","16-ai-banking.md"],
  ["17","banking-data-analytics","Banking Data and Analytics","17-banking-data-analytics.md"],
  ["18","blockchain-tokenization","Blockchain, Digital Assets and Tokenization","18-blockchain-tokenization.md"],
  ["19","aml-kyc","AML, KYC and Financial Crime","19-aml-kyc.md"],
  ["20","cyber-resilience","Cybersecurity and Operational Resilience","20-cyber-resilience.md"],
  ["21","trade-finance","Trade Finance and International Banking","21-trade-finance.md"],
  ["22","sustainable-finance","Sustainable and Green Finance","22-sustainable-finance.md"],
  ["23","financial-inclusion","Financial Inclusion and Development Finance","23-financial-inclusion.md"],
  ["24","banking-research","Banking Research and Publications","24-banking-research.md"],
  ["25","banking-software","Banking Technology and Software","25-banking-software.md"],
  ["26","financial-datasets","Financial Data and Datasets","26-financial-datasets.md"],
  ["27","developer-resources","Developer Resources and APIs","27-developer-resources.md"],
  ["28","books","Books, Biographies and Financial History","28-books.md"],
  ["29","courses","Online Courses and Certifications","29-courses.md"],
  ["30","media","YouTube Channels and Podcasts","30-media.md"],
  ["31","associations","Banking Associations and Professional Networks","31-associations.md"],
  ["32","careers","Banking Careers and Professional Development","32-careers.md"],
  ["33","regional-banking","Global Banking Systems, Regulation and Country Directory","33-regional-banking.md"],
  ["34","glossaries","Glossaries and Reference Libraries","34-glossaries.md"],
  ["35","open-source","Open-Source Banking, Financial Software and Developer Communities","35-open-source.md"]
];
const startMarker = '<!-- OPEN_SOURCE_PROJECTS:START -->';
const endMarker = '<!-- OPEN_SOURCE_PROJECTS:END -->';
const failures = [];
if (!projects.length) failures.push('The curated project registry must not be empty.');
const ids = projects.map((project) => project.id);
if (new Set(ids).size !== ids.length) failures.push('Project IDs must be unique.');
const numbers = projects.map((project) => project.number).sort((a, b) => a - b);
if (numbers.some((number, index) => number !== index + 1)) failures.push('Project numbers must cover 1 through ' + projects.length + ' exactly once.');
const categoryIds = new Set(categories.map((category) => category[1]));
for (const project of projects) {
  if (!project.name || !project.summary || !project.useCase || !project.summaryFa || !project.useCaseFa || !project.url) failures.push('Incomplete bilingual project record: ' + project.id);
  if (!Array.isArray(project.categories) || !project.categories.length) failures.push('Missing category mapping: ' + project.id);
  for (const id of project.categories ?? []) if (!categoryIds.has(id)) failures.push('Unknown category ' + id + ' in ' + project.id);
  if (!/^https:\/\//.test(project.url)) failures.push('Non-HTTPS project URL: ' + project.id);
  if (project.repo && project.url !== 'https://github.com/' + project.repo) failures.push('Repository URL mismatch: ' + project.id);
  if (project.preview && !project.repo) failures.push('Preview requires a verified repository slug: ' + project.id);
  if (!['listed', 'archived', 'deprecated', 'legacy', 'unverified', 'cross-reference', 'research', 'directory'].includes(project.status)) failures.push('Unknown lifecycle status: ' + project.id);
}
if (failures.length) { console.error(failures.join('\n')); process.exit(1); }

const esc = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const renderProject = (project) => {
  const repo = project.repo ? '[' + project.repo + '](' + project.url + ')' : '[' + project.url.replace('https://github.com/', '') + '](' + project.url + ')';
  const preview = project.preview && project.repo ? '\n\n<p><a href="' + project.url + '"><img height="336" src="https://opengraph.githubassets.com/1/' + project.repo + '" alt="GitHub repository preview for ' + esc(project.name) + '" width="640" /></a></p>' : '';
  const metrics = project.repo ? '\n\n<p><img height="24" width="120" src="https://img.shields.io/github/stars/' + project.repo + '?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/' + project.repo + '?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/' + project.repo + '?style=flat-square" alt="Repository license" /></p>' : '';
  const statusLabels = { listed: 'Listing only; maintenance status not audited', archived: 'Archived', deprecated: 'Deprecated by upstream maintainer', legacy: 'Legacy reference; verify before adoption', unverified: 'Repository URL not verified; discovery link only', 'cross-reference': 'Cross-reference to a canonical entry', research: 'Research project; not a production banking system', directory: 'GitHub topic directory; not a software project' };
  const status = project.status === 'listed' ? '\n\n**Maintenance status:** ' + statusLabels.listed : '\n\n**Editorial status:** ' + esc(statusLabels[project.status] ?? project.status);
  return '<a id="' + project.id + '"></a>\n<details>\n<summary><strong>#' + String(project.number).padStart(3, '0') + ' · ' + esc(project.name) + '</strong> — ' + esc(project.summary) + '</summary>' + preview + metrics + '\n\n**Repository:** ' + repo + '\n\n**Practical banking use:** ' + esc(project.useCase) + status + '\n\n</details>';
};
const renderSection = (category) => {
  const primary = projects.filter((project) => project.categories[0] === category[1]);
  const related = projects.filter((project) => project.categories.slice(1).includes(category[1]));
  if (!primary.length && !related.length) return '';
  const primaryBlock = primary.length ? '### Open-source projects and practical tools\n\n' + primary.map(renderProject).join('\n\n') : '';
  const relatedBlock = related.length ? (primaryBlock ? '\n\n' : '') + '### Related project cross-references\n\n' + related.map((project) => '- [#' + String(project.number).padStart(3, '0') + ' · ' + esc(project.name) + '](#' + project.id + ')').join('\n') : '';
  return startMarker + '\n\n' + primaryBlock + relatedBlock + '\n\n' + endMarker;
};

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const checkOnly = process.argv.includes('--check');
for (const category of categories) {
  const filePath = path.join(root, 'docs', 'domains', category[3]);
  let source;
  try { source = await readFile(filePath, 'utf8'); }
  catch { failures.push('Missing domain guide: docs/domains/' + category[3]); continue; }
  const heading = (category[0] === '33' ? '# ' : '## ') + category[0] + '. ' + category[2];
  if (!source.includes(heading)) { failures.push('Missing domain heading in ' + category[3] + ': ' + heading); continue; }
  const block = renderSection(category);
  const markerPattern = new RegExp(startMarker + '[\\s\\S]*?' + endMarker);
  let updated = source;
  if (markerPattern.test(source)) {
    updated = source.replace(markerPattern, block);
  } else if (block) {
    const footer = source.lastIndexOf('\n---\n\n[←');
    if (footer >= 0) updated = source.slice(0, footer) + '\n\n' + block + source.slice(footer);
    else updated = source.trimEnd() + '\n\n' + block + '\n';
  }
  if (checkOnly) {
    if (updated !== source) failures.push('Open-source project block is out of sync in docs/domains/' + category[3] + '.');
  } else if (updated !== source) {
    await writeFile(filePath, updated);
  }
}
if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log((checkOnly ? 'Open-source project blocks validated across ' : 'Open-source project blocks synchronized across ') + categories.length + ' domain guides and ' + projects.length + ' catalogue entries.');
