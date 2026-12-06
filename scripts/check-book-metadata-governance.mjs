import { readFile, mkdir, writeFile, appendFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [canonical, mirror] = await Promise.all([
  readFile(path.join(root, 'src/content/bookshelf.md'), 'utf8'),
  readFile(path.join(root, 'docs/domains/28-books.md'), 'utf8'),
]);
const rows = (value) => value.split('\n').filter((line) => line.startsWith('| <img src='));
const canonicalRows = rows(canonical);
const mirrorRows = rows(mirror);
const failures = [];
const warnings = [];
const today = new Date();
const validDate = (value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value ?? '')) return false;
  const parsed = new Date(value + 'T00:00:00Z');
  return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === value && parsed <= today;
};
const validIsbn13 = (value) => /^97[89]\d{10}$/.test(value)
  && (10 - [...value.slice(0, 12)].reduce((sum, digit, index) => sum + Number(digit) * (index % 2 ? 3 : 1), 0) % 10) % 10 === Number(value[12]);
const extract = (line, index) => {
  const cells = line.split('|').slice(1, -1).map((cell) => cell.trim());
  const title = cells[1]?.match(/\*\*\[([^\]]+)\]\(([^)]+)\)\*\*/);
  const image = cells[0]?.match(/<img\s+src="([^"]+)"[^>]*alt="([^"]+)"/i);
  const note = cells[2] ?? '';
  const isbns = [...new Set([
    ...[...line.matchAll(/\bISBN(?:-13)?\s*:\s*(97[89]\d{10})/gi)].map((match) => match[1]),
    ...[...line.matchAll(/\/isbn\/(97[89]\d{10})/gi)].map((match) => match[1]),
  ])];
  const field = (name) => note.match(new RegExp('(?:^|[;,.]\\s*)' + name + '\\s*:\\s*([^;|]+)', 'i'))?.[1]?.trim() ?? null;
  const publisher = field('Publisher');
  const edition = field('Edition') ?? (/(?:\b\d+(?:st|nd|rd|th)\s+edition\b|\bedition\s+\d+\b)/i.test(line) ? 'mentioned in title or note; not normalized' : null);
  const year = field('Year');
  const access = field('Access');
  const accessBasis = field('Access basis');
  const source = field('Source');
  const verified = field('Verified');
  return {
    index: index + 1,
    title: title?.[1]?.trim() ?? null,
    bibliographicUrl: title?.[2] ?? null,
    author: cells[1]?.match(/<br\s*\/?>([^|]+)/i)?.[1]?.trim() ?? null,
    coverUrl: image?.[1] ?? null,
    isbns,
    publisher,
    edition,
    year,
    access,
    accessBasis,
    source,
    verified,
  };
};
const records = canonicalRows.map(extract);
if (canonicalRows.length !== mirrorRows.length || canonicalRows.some((row, index) => row !== mirrorRows[index])) {
  failures.push('Canonical bookshelf and Domain 28 illustrated rows do not match exactly.');
}
for (const record of records) {
  if (!record.title || !record.author || !record.bibliographicUrl || !record.coverUrl) {
    failures.push('Book row ' + record.index + ' has incomplete title, author, access link or cover fields.');
  }
  if (record.isbns.length > 1) failures.push('Book row ' + record.index + ' has conflicting ISBN identifiers.');
  for (const isbn of record.isbns) if (!validIsbn13(isbn)) failures.push('Book row ' + record.index + ' has an invalid ISBN-13: ' + isbn);
  if (record.publisher && record.publisher.length < 2) failures.push('Book row ' + record.index + ' has an invalid Publisher field.');
  if (record.year && !/^\d{4}$/.test(record.year)) failures.push('Book row ' + record.index + ' has an invalid Year field.');
  if (record.verified && !validDate(record.verified)) failures.push('Book row ' + record.index + ' has an invalid or future Verified date.');
  if (record.source) {
    try { if (new URL(record.source).protocol !== 'https:') failures.push('Book row ' + record.index + ' Source must use HTTPS.'); }
    catch { failures.push('Book row ' + record.index + ' has an invalid Source URL.'); }
  }
  if (record.access && !['Open full text', 'Library / preview', 'Publisher / author', 'Research record'].includes(record.access)) {
    failures.push('Book row ' + record.index + ' has an unsupported Access classification.');
  }
}
const count = (key) => records.filter((record) => Array.isArray(record[key]) ? record[key].length > 0 : Boolean(record[key])).length;

let coverAudit = null;
try {
  coverAudit = JSON.parse(await readFile(path.join(root, 'reports/book-cover-audit.json'), 'utf8'));
} catch {
  failures.push('The build-time book cover audit report is missing or invalid.');
}
const coverRecords = Array.isArray(coverAudit?.records) ? coverAudit.records : [];
const externalCoverRecords = coverRecords.filter((record) => record.kind === 'publisher-cover');
const generatedArtworkRecords = coverRecords.filter((record) => record.kind === 'generated-placeholder');
const coverSourceUrlCount = externalCoverRecords.filter((record) => Boolean(record.source_url)).length;
const coverLocalAssetCount = coverRecords.filter((record) => Boolean(record.local_path)).length;
const verifiedRightsCount = externalCoverRecords.filter((record) => record.rights_status === 'verified' || record.rightsStatus === 'verified').length;
if (coverRecords.length !== 50) failures.push('The Section 01 cover audit must contain exactly 50 records.');
if (coverLocalAssetCount !== coverRecords.length) failures.push('Every cover-audit record must resolve to a local asset.');
if (externalCoverRecords.some((record) => !record.source)) failures.push('Every third-party cover record must retain a source label.');
if (generatedArtworkRecords.some((record) => record.source !== 'Awesome Banking original artwork')) failures.push('Generated placeholders must be identified as original project artwork.');
if (externalCoverRecords.length !== coverSourceUrlCount) warnings.push((externalCoverRecords.length - coverSourceUrlCount) + ' third-party cover records have no direct source URL.');
if (externalCoverRecords.length > verifiedRightsCount) warnings.push((externalCoverRecords.length - verifiedRightsCount) + ' third-party cover images have no verified republication-rights record. A source URL is not a licence.');
const coverAuditSummary = {
  expectedBooks: coverAudit?.expectedBooks ?? 50,
  processedBooks: coverRecords.length,
  publisherCoverRecords: externalCoverRecords.length,
  publisherCoverSourceUrls: coverSourceUrlCount,
  generatedOriginalArtwork: generatedArtworkRecords.length,
  localAssets: coverLocalAssetCount,
  thirdPartyRightsVerified: verifiedRightsCount,
  thirdPartyRightsUnverified: externalCoverRecords.length - verifiedRightsCount,
  rightsNote: 'Third-party source attribution does not establish permission to redistribute cover artwork.'
};
const report = {
  schemaVersion: 1,
  auditedAt: today.toISOString(),
  catalogue: {
    canonicalRows: canonicalRows.length,
    mirroredRows: mirrorRows.length,
    exactMirrorParity: failures.every((failure) => !failure.includes('do not match')),
  },
  coverAudit: coverAuditSummary,
  coverage: {
    isbn: count('isbns'),
    publisher: count('publisher'),
    editionOrExplicitEditionMention: count('edition'),
    publicationYear: count('year'),
    accessClassification: count('access'),
    accessBasis: count('accessBasis'),
    explicitProvenanceSource: count('source'),
    verificationDate: count('verified'),
  },
  gaps: {
    isbn: records.filter((record) => !record.isbns.length).map((record) => record.index),
    publisher: records.filter((record) => !record.publisher).map((record) => record.index),
    edition: records.filter((record) => !record.edition).map((record) => record.index),
    year: records.filter((record) => !record.year).map((record) => record.index),
    accessClassification: records.filter((record) => !record.access).map((record) => record.index),
    accessBasis: records.filter((record) => !record.accessBasis).map((record) => record.index),
    provenance: records.filter((record) => !record.source).map((record) => record.index),
    verificationDate: records.filter((record) => !record.verified).map((record) => record.index),
  },
  warnings,
  failures,
};
for (const [field, missing] of Object.entries(report.gaps)) {
  if (missing.length) warnings.push(field + ': ' + missing.length + ' records need explicit editorial review.');
}
report.warnings = warnings;
report.failures = failures;
await mkdir(path.join(root, 'reports'), { recursive: true });
await writeFile(path.join(root, 'reports/book-metadata-governance.json'), JSON.stringify(report, null, 2) + '\n');
const summary = [
  '## Book metadata governance audit',
  '',
  '- Illustrated rows: ' + canonicalRows.length + '; mirror rows: ' + mirrorRows.length,
  '- Explicit ISBN: ' + report.coverage.isbn + '/' + records.length,
  '- Publisher: ' + report.coverage.publisher + '/' + records.length,
  '- Edition or edition mention: ' + report.coverage.editionOrExplicitEditionMention + '/' + records.length,
  '- Publication year: ' + report.coverage.publicationYear + '/' + records.length,
  '- Access classification: ' + report.coverage.accessClassification + '/' + records.length,
  '- Access basis: ' + report.coverage.accessBasis + '/' + records.length,
  '- Explicit provenance source: ' + report.coverage.explicitProvenanceSource + '/' + records.length,
  '- Verification date: ' + report.coverage.verificationDate + '/' + records.length,
  '- Section 01 cover audit: ' + report.coverAudit.processedBooks + '/50 local assets; ' + report.coverAudit.publisherCoverRecords + ' third-party covers; ' + report.coverAudit.generatedOriginalArtwork + ' original placeholders.',
  '- Third-party cover rights verified: ' + report.coverAudit.thirdPartyRightsVerified + '/' + report.coverAudit.publisherCoverRecords,
  '',
  'Missing fields are reported, not silently inferred. This audit does not make legal determinations or verify remote URLs.',
  '',
  '### Warnings',
  ...warnings.map((warning) => '- ' + warning),
  '',
  '### Failures',
  ...failures.map((failure) => '- ' + failure),
];
if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, summary.join('\n') + '\n');
console.log(JSON.stringify(report, null, 2));
if (failures.length) process.exitCode = 1;
