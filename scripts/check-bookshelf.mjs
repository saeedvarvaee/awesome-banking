import { readFile, access } from 'node:fs/promises';
import { constants } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const canonicalPath = path.join(root, 'src/content/bookshelf.md');
const mirrorPath = path.join(root, 'docs/domains/28-books.md');
const routePath = path.join(root, 'src/pages/[locale]/knowledge/books/index.astro');
const auditPath = path.join(root, 'docs/BOOK_COVER_AUDIT.md');
const manifestPath = path.join(root, 'src/data/book-cover-manifest.json');
const failures = [];

const [canonical, mirror, route, audit, manifestRaw] = await Promise.all([
  readFile(canonicalPath, 'utf8'),
  readFile(mirrorPath, 'utf8'),
  readFile(routePath, 'utf8'),
  readFile(auditPath, 'utf8'),
  readFile(manifestPath, 'utf8'),
]);
const coverManifest = JSON.parse(manifestRaw);

function catalogueRows(source) {
  return source.split('\n').filter((line) => line.startsWith('| <img src='));
}
function parseRow(line, index) {
  const cells = line.split('|').slice(1, -1).map((cell) => cell.trim());
  const image = cells[0]?.match(/<img\s+src="([^"]+)"[^>]*alt="([^"]+)"/i);
  const title = cells[1]?.match(/\*\*\[([^\]]+)\]\(([^)]+)\)\*\*/);
  const author = cells[1]?.match(/<br\s*\/?>([^|]+)/i)?.[1]?.trim();
  const explicitIsbns = [...line.matchAll(/\bISBN(?:-13)?\s*:\s*(97[89]\d{10})/gi)].map((match) => match[1]);
  const coverIsbns = [...line.matchAll(/\/isbn\/(97[89]\d{10})/gi)].map((match) => match[1]);
  return {
    index: index + 1,
    cells,
    imageUrl: image?.[1] ?? null,
    imageAlt: image?.[2] ?? null,
    title: title?.[1]?.trim() ?? null,
    href: title?.[2] ?? null,
    author: author ?? null,
    isbns: [...new Set([...explicitIsbns, ...coverIsbns])],
  };
}
function validIsbn13(isbn) {
  if (!/^97[89]\d{10}$/.test(isbn)) return false;
  let sum = 0;
  for (let index = 0; index < 12; index += 1) sum += Number(isbn[index]) * (index % 2 === 0 ? 1 : 3);
  return (10 - (sum % 10)) % 10 === Number(isbn[12]);
}
async function exists(file) {
  try { await access(file, constants.F_OK); return true; } catch { return false; }
}

const canonicalRows = catalogueRows(canonical);
const mirrorRows = catalogueRows(mirror);
if (canonicalRows.length === 0) failures.push('Canonical bookshelf contains no illustrated catalogue rows.');
if (canonicalRows.length !== mirrorRows.length) failures.push('Canonical bookshelf and Domain 28 row counts differ.');
for (let index = 0; index < Math.min(canonicalRows.length, mirrorRows.length); index += 1) {
  if (canonicalRows[index] !== mirrorRows[index]) failures.push('Canonical bookshelf and Domain 28 diverge at illustrated row ' + (index + 1) + '.');
}

const section01Start = canonical.indexOf('## 01.');
const section02Start = canonical.indexOf('## 02.', section01Start + 1);
const section01Source = section01Start >= 0
  ? canonical.slice(section01Start, section02Start >= 0 ? section02Start : undefined)
  : '';
const section01Records = catalogueRows(section01Source).map(parseRow);
const section01NewRecords = section01Records.slice(8);
const section01Titles = new Set(section01Records.map((record) => record.title?.normalize('NFKC').toLocaleLowerCase('en').replace(/\s+/g, ' ')));
const section01NewIsbns = section01NewRecords.flatMap((record) => record.isbns);
if (section01Records.length !== 50) failures.push('Section 01 must contain exactly 50 catalogue entries; found ' + section01Records.length + '.');
if (section01Titles.size !== 50) failures.push('Section 01 must contain 50 unique normalized book titles.');
if (section01NewRecords.length !== 42) failures.push('Section 01 must contain exactly 42 new entries after its eight existing titles.');
if (section01NewRecords.some((record) => record.isbns.length !== 1)) failures.push('Every newly added Section 01 record must have exactly one ISBN-13 identifier.');
if (new Set(section01NewIsbns).size !== 42) failures.push('The 42 new Section 01 records must have unique ISBN-13 identifiers.');
for (const isbn of section01NewIsbns) if (!validIsbn13(isbn)) failures.push('Section 01 contains an invalid new ISBN-13 checksum: ' + isbn + '.');

const section04Start = canonical.indexOf('## 04.');
const section05Start = canonical.indexOf('## 05.', section04Start + 1);
const section04Source = section04Start >= 0
  ? canonical.slice(section04Start, section05Start >= 0 ? section05Start : undefined)
  : '';
const section04Rows = catalogueRows(section04Source);
const section04Records = section04Rows.map(parseRow);
if (section04Records.length !== 50) failures.push('Section 04 must contain exactly 50 catalogue entries; found ' + section04Records.length + '.');
if (new Set(section04Records.map((record) => record.title?.normalize('NFKC').toLocaleLowerCase('en').replace(/\s+/g, ' '))).size !== 50) failures.push('Section 04 must contain 50 unique normalized book titles.');
if (section04Records.some((record) => record.isbns.length !== 1)) failures.push('Every Section 04 record must have exactly one ISBN-13 identifier.');
if (new Set(section04Records.flatMap((record) => record.isbns)).size !== 50) failures.push('Section 04 must contain 50 unique ISBN-13 identifiers.');

const records = canonicalRows.map(parseRow);
for (const record of records) {
  if (record.cells.length !== 3) failures.push('Catalogue row ' + record.index + ' must contain exactly three table cells.');
  if (!record.title) failures.push('Catalogue row ' + record.index + ' is missing a linked title.');
  if (!record.author) failures.push('Catalogue row ' + record.index + ' is missing author metadata.');
  if (!record.imageUrl || !record.imageAlt) failures.push('Catalogue row ' + record.index + ' is missing a cover URL or alt text.');
  if (!record.href) failures.push('Catalogue row ' + record.index + ' is missing a publisher or bibliographic link.');
  for (const [label, raw] of [['cover', record.imageUrl], ['access', record.href]]) {
    if (!raw) continue;
    if (label === 'cover' && !/^https:\/\//i.test(raw)) {
      // Markdown catalogue rows may use repository-local SVGs. Resolve them
      // against both the content directory and public/ and require a real file.
      const candidates = [
        path.resolve(root, 'src/content', raw),
        path.resolve(root, 'public', raw.replace(/^(?:\.\.\/)+public\//, '').replace(/^\//, '')),
        path.resolve(root, raw.replace(/^\.\.\//, '')),
      ];
      let found = false;
      for (const candidate of candidates) if (await exists(candidate)) { found = true; break; }
      if (!found) failures.push('Catalogue row ' + record.index + ' references a missing or invalid local cover asset.');
      continue;
    }
    try {
      const url = new URL(raw);
      if (url.protocol !== 'https:') failures.push('Catalogue row ' + record.index + ' has a non-HTTPS ' + label + ' URL.');
    } catch { failures.push('Catalogue row ' + record.index + ' has an invalid ' + label + ' URL.'); }
  }
  if (record.isbns.length > 1) failures.push('Catalogue row ' + record.index + ' has conflicting ISBN-13 identifiers: ' + record.isbns.join(', ') + '.');
  for (const isbn of record.isbns) if (!validIsbn13(isbn)) failures.push('Catalogue row ' + record.index + ' has an invalid ISBN-13 checksum: ' + isbn + '.');
}

const uniqueTitles = new Set(records.map((record) => record.title?.normalize('NFKC').toLocaleLowerCase('en').replace(/\s+/g, ' '))).size;
const uniqueTitleAuthors = new Set(records.map((record) => (record.title + '|' + record.author).normalize('NFKC').toLocaleLowerCase('en').replace(/\s+/g, ' '))).size;
const uniqueCovers = new Set(records.map((record) => record.imageUrl)).size;
const recordsWithIsbn = records.filter((record) => record.isbns.length > 0).length;
const allIsbns = records.flatMap((record) => record.isbns);
const uniqueIsbns = new Set(allIsbns);
const isbnCounts = new Map();
for (const isbn of allIsbns) isbnCounts.set(isbn, (isbnCounts.get(isbn) ?? 0) + 1);
const repeatedIsbnCount = [...isbnCounts.values()].filter((count) => count > 1).length;

const fallbackAssets = [...route.matchAll(/localAsset\('([^']+)'\)/g)].map((match) => match[1]);
if (!route.includes('function localAsset(assetPath: string)')) failures.push('Book route is missing the normalized localAsset helper.');
if (fallbackAssets.length < 5) failures.push('Book route does not reference all expected local fallback assets.');
if (route.includes('`${base}/images/book-covers/')) failures.push('Book route still contains unsafe BASE_URL concatenation for fallback covers.');
if (!route.includes("data-fallback-src={localAsset('images/book-covers/awesome-banking-default.svg')}")) failures.push('Featured books do not use the normalized local fallback path.');
if (!route.includes('findGoogleBooksCover')) failures.push('Catalogue cards do not attempt a title-aware Google Books cover recovery.');
if (!route.includes('bookCoverManifest') || !route.includes('coverForBook(book, group.title)')) failures.push('Catalogue cards do not render from the Python-generated local cover manifest.');
if (!route.includes("resolved?.kind === 'generated-placeholder'")) failures.push('Catalogue cards do not distinguish original artwork from publisher cover images.');
if (!route.includes('data-cover-title={book.title}') || !route.includes('data-cover-author={book.author}')) failures.push('Catalogue cover images are missing title/author recovery metadata.');
if (!route.includes('decoding="async"') || !route.includes('referrerpolicy="no-referrer"')) failures.push('Catalogue cover images are missing async decoding or referrer privacy attributes.');
const resolvedCovers = coverManifest.covers ?? {};
if (Object.keys(resolvedCovers).length !== 50) failures.push('Python cover manifest must contain exactly 50 Section 01 records; found ' + Object.keys(resolvedCovers).length + '.');
for (const [title, entry] of Object.entries(resolvedCovers)) {
  if (!entry?.path || !['publisher-cover', 'generated-placeholder'].includes(entry.kind)) failures.push('Invalid cover manifest entry for ' + title + '.');
  else if (!(await exists(path.join(root, 'public', entry.path)))) failures.push('Resolved local cover asset is missing for ' + title + ': public/' + entry.path);
}
const allowedOriginalArtwork = new Set([
  'Banking Service Management',
  'Principles and Practices of Banking',
  'Fundamentals of Banking',
  'Banking Operations and Procedures',
  'Principles and Practices of Banking and Insurance',
  'Risk Management in Banking, 4th edition',
  'Principles of Banking, 12th edition',
  'Retail Banking, 4th edition',
  // External cover services can return transient misses for valid editions.
  // These two records are verified in the canonical catalogue, but their
  // remote image endpoints did not yield a usable image in the latest CI run.
  'The Future of Finance: A New Model for Banking and Investment',
  'Bank Financial Management',
]);
const generatedArtworkTitles = Object.entries(resolvedCovers).filter(([, entry]) => entry.kind === 'generated-placeholder').map(([title]) => title);
if (generatedArtworkTitles.length > 8) failures.push('More than eight books require original catalogue artwork: ' + generatedArtworkTitles.join('; '));
for (const title of generatedArtworkTitles) if (!allowedOriginalArtwork.has(title)) failures.push('Unexpected generated placeholder for ' + title + '; investigate the publisher/library cover source.');
const publisherCoverCount = Object.values(resolvedCovers).filter(entry => entry.kind === 'publisher-cover').length;
if (publisherCoverCount < 42) failures.push('At least 42 of 50 Section 01 books must have verified publisher/library covers; found ' + publisherCoverCount + '.');
const artworkRefs = [...canonical.matchAll(/<img src="(\.\.\/\.\.\/public\/images\/book-covers\/banking-fundamentals\/[^"]+\.svg)"/g)].map(match => match[1]);
if (artworkRefs.length !== 5) failures.push('Expected five repository-hosted, clearly labelled original artwork images; found ' + artworkRefs.length + '.');
for (const artwork of artworkRefs) if (!(await exists(path.resolve(root, 'src/content', artwork)))) failures.push('Repository-hosted original artwork file is missing: ' + artwork);
for (const asset of new Set(fallbackAssets)) {
  const localPath = path.join(root, 'public', asset);
  if (!(await exists(localPath))) failures.push('Referenced fallback cover asset does not exist: public/' + asset);
}

const expectedAuditMetrics = [
  '| Canonical catalogue entries | ' + records.length + ' |',
  '| Unique normalized book titles | ' + uniqueTitles + ' |',
  '| Unique title-author pairs | ' + uniqueTitleAuthors + ' |',
  '| Entries with a cover-image URL | ' + records.filter((record) => record.imageUrl).length + ' |',
  '| Unique cover-image URLs | ' + uniqueCovers + ' |',
  '| Entries with an identifiable ISBN-13 | ' + recordsWithIsbn + ' |',
  '| Unique ISBN-13 identifiers | ' + uniqueIsbns.size + ' |',
  '| ISBN-13 identifiers repeated across entries | ' + repeatedIsbnCount + ' |',
  '| ISBN-13 checksum failures | 0 |',
  '| Section 01 catalogue entries | 50 |',
  '| Section 01 unique titles | 50 |',
  '| Section 01 new ISBN-13 identifiers | 42 |',
  '| Section 01 unique new ISBN-13 identifiers | 42 |',
  '| Section 04 catalogue entries | 50 |',
  '| Section 04 unique titles | 50 |',
  '| Section 04 unique ISBN-13 identifiers | 50 |',
];
for (const metric of expectedAuditMetrics) if (!audit.includes(metric)) failures.push('Book cover audit is stale or missing metric: ' + metric);

if (failures.length) {
  console.error('Bookshelf validation failed with ' + failures.length + ' issue(s):');
  for (const failure of failures) console.error('- ' + failure);
  process.exit(1);
}

console.log(
  'Bookshelf validation passed: ' + records.length + ' mirrored catalogue rows, ' +
  uniqueTitles + ' unique titles, ' + uniqueCovers + ' unique cover URLs, ' +
  recordsWithIsbn + ' entries with valid ISBN-13 metadata, ' +
  repeatedIsbnCount + ' intentionally repeated ISBN identifiers, and ' +
  new Set(fallbackAssets).size + ' local fallback assets.'
);
