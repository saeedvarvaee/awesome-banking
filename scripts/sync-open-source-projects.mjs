import { readFile, writeFile } from 'node:fs/promises';

const projects = JSON.parse(await readFile(new URL('../src/data/open-source-projects.json', import.meta.url), 'utf8'));
const categories = [["01","banking-fundamentals","Banking Fundamentals"],["02","central-banking","Central Banking and Monetary Economics"],["03","commercial-retail-banking","Commercial and Retail Banking"],["04","corporate-investment-banking","Corporate and Investment Banking"],["05","islamic-banking","Islamic Banking and Finance"],["06","banking-accounting","Banking Accounting and Financial Analysis"],["07","regulation-supervision","Banking Regulation and Supervision"],["08","risk-management","Banking Risk Management"],["09","treasury-alm","Treasury, ALM and Liquidity Management"],["10","financial-markets","Financial Markets and Capital Markets"],["11","payments-infrastructure","Payments and Financial Infrastructure"],["12","digital-banking","Digital Banking and Neobanks"],["13","fintech","FinTech Ecosystem"],["14","open-banking","Open Banking and Open Finance"],["15","core-banking","Core Banking Systems"],["16","ai-banking","Artificial Intelligence in Banking"],["17","banking-data-analytics","Banking Data and Analytics"],["18","blockchain-tokenization","Blockchain, Digital Assets and Tokenization"],["19","aml-kyc","AML, KYC and Financial Crime"],["20","cyber-resilience","Cybersecurity and Operational Resilience"],["21","trade-finance","Trade Finance and International Banking"],["22","sustainable-finance","Sustainable and Green Finance"],["23","financial-inclusion","Financial Inclusion and Development Finance"],["24","banking-research","Banking Research and Publications"],["25","banking-software","Banking Technology and Software"],["26","financial-datasets","Financial Data and Datasets"],["27","developer-resources","Developer Resources and APIs"],["28","books","Books, Biographies and Financial History"],["29","courses","Online Courses and Certifications"],["30","media","YouTube Channels and Podcasts"],["31","associations","Banking Associations and Professional Networks"],["32","careers","Banking Careers and Professional Development"],["33","regional-banking","Banking in Different Regions"],["34","glossaries","Glossaries and Reference Libraries"],["35","open-source","Open-Source Communities"]];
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
  const preview = project.preview && project.repo ? '\n\n<p><a href="' + project.url + '"><img src="https://opengraph.githubassets.com/1/' + project.repo + '" alt="GitHub repository preview for ' + esc(project.name) + '" width="640" /></a></p>' : '';
  const metrics = project.repo ? '\n\n<p><img src="https://img.shields.io/github/stars/' + project.repo + '?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/' + project.repo + '?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/' + project.repo + '?style=flat-square" alt="Repository license" /></p>' : '';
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
  return startMarker + '\n\n' + primaryBlock + relatedBlock + '\n\n' + endMarker + '\n\n';
};
const guidePaths = {
  early: new URL('../docs/KNOWLEDGE_HUB_DOMAINS_01_12.md', import.meta.url),
  core: new URL('../docs/KNOWLEDGE_HUB_DOMAINS_13_27.md', import.meta.url),
  additional: new URL('../docs/ADDITIONAL_KNOWLEDGE_DOMAINS_28_35.md', import.meta.url),
};
const guides = {
  early: await readFile(guidePaths.early, 'utf8'),
  core: await readFile(guidePaths.core, 'utf8'),
  additional: await readFile(guidePaths.additional, 'utf8'),
};
const originalGuides = { ...guides };

for (const category of categories) {
  const number = Number(category[0]);
  const guideKey = number <= 12 ? 'early' : number <= 27 ? 'core' : 'additional';
  const guide = guides[guideKey];
  const heading = '## ' + category[0] + '. ' + category[2];
  const start = guide.indexOf(heading);
  if (start < 0) { failures.push('Missing guide category heading: ' + heading); continue; }
  const next = categories.find((candidate) => {
    const candidateNumber = Number(candidate[0]);
    const candidateGuideKey = candidateNumber <= 12 ? 'early' : candidateNumber <= 27 ? 'core' : 'additional';
    return candidateGuideKey === guideKey &&
      guide.indexOf('## ' + candidate[0] + '. ' + candidate[2]) > start;
  });
  const end = next ? guide.indexOf('## ' + next[0] + '. ' + next[2], start + heading.length) : guide.length;
  if (end < 0) { failures.push('Could not find end boundary for ' + heading); continue; }
  let section = guide.slice(start, end);
  const block = renderSection(category);
  section = section.replace(new RegExp('\\n?' + startMarker + '[\\s\\S]*?' + endMarker + '\\n?', 'g'), '');
  if (block) {
    const separator = section.lastIndexOf('\n---');
    const insertion = separator >= 0 ? separator : section.length;
    section = section.slice(0, insertion).replace(/\s*$/, '\n\n') + block + section.slice(insertion);
  }
  guides[guideKey] = guide.slice(0, start) + section + guide.slice(end);
}

if (failures.length) { console.error(failures.join('\n')); process.exit(1); }
if (process.argv.includes('--check')) {
  const changed = Object.keys(guides).filter((key) => originalGuides[key] !== guides[key]);
  if (changed.length) {
    for (const key of changed) {
      let index = 0;
      while (index < originalGuides[key].length && originalGuides[key][index] === guides[key][index]) index += 1;
      console.error(key + ': mismatch at ' + index + ', current length ' + originalGuides[key].length + ', expected length ' + guides[key].length);
      console.error('CURRENT: ' + JSON.stringify(originalGuides[key].slice(Math.max(0, index - 80), index + 160)));
      console.error('EXPECTED: ' + JSON.stringify(guides[key].slice(Math.max(0, index - 80), index + 160)));
    }
    process.exit(1);
  }
  console.log('Open-source project registry validated: ' + projects.length + ' entries mapped to all 35 categories across the two knowledge guides.');
} else {
  await writeFile(guidePaths.core, guides.core);
  await writeFile(guidePaths.additional, guides.additional);
  console.log('Knowledge guides updated from the canonical ' + projects.length + '-entry project registry.');
}
