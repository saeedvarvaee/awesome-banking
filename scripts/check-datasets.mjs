import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const registryPath = new URL('../src/data/datasets.json', import.meta.url);
const knowledgePath = new URL('../src/data/knowledge.ts', import.meta.url);
const registry = JSON.parse(await readFile(registryPath, 'utf8'));
const knowledge = await readFile(knowledgePath, 'utf8');
const failures = [];
const locales = ['fa', 'ar', 'zh-cn', 'es', 'hi', 'fr'];
const ids = new Set();

function requireText(record, field, label = record.id) {
  if (typeof record[field] !== 'string' || !record[field].trim()) failures.push(label + ': missing ' + field);
}
function requireHttps(record, field) {
  try {
    const url = new URL(record[field]);
    if (url.protocol !== 'https:') failures.push(record.id + ': ' + field + ' must use HTTPS');
  } catch {
    failures.push(record.id + ': invalid ' + field);
  }
}

if (registry.schemaVersion !== 1) failures.push('Unsupported dataset registry schemaVersion');
if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(registry.lastReviewed ?? '')) failures.push('Registry lastReviewed must be an ISO date');
if (!Array.isArray(registry.datasets) || registry.datasets.length < 1) failures.push('Dataset registry must contain records');

for (const record of registry.datasets ?? []) {
  if (!record.id || ids.has(record.id)) failures.push('Missing or duplicate dataset id: ' + (record.id ?? '(blank)'));
  ids.add(record.id);
  for (const field of ['provider', 'providerShort', 'title', 'description', 'datasetIdentifier', 'identifierNote', 'coverage', 'frequency', 'unit', 'updateCadence', 'apiAccess', 'apiEndpoint', 'apiProtocol', 'apiAuthentication', 'lastVerified', 'verification', 'limitations']) requireText(record, field);
  for (const field of ['sourceUrl', 'metadataUrl', 'apiEndpoint', 'methodologyUrl']) requireHttps(record, field);
  if (record.releaseCalendarUrl) requireHttps(record, 'releaseCalendarUrl');
  if (record.seriesIdentifier === null && !record.identifierNote?.trim()) failures.push(record.id + ': a missing universal series identifier needs an explanatory note');
  if (record.seriesIdentifier !== null && (typeof record.seriesIdentifier !== 'string' || !record.seriesIdentifier.trim())) failures.push(record.id + ': seriesIdentifier must be a non-empty string or null');
  if (!Array.isArray(record.formats) || !record.formats.length) failures.push(record.id + ': formats must be a non-empty array');
  if (!Array.isArray(record.categories) || !record.categories.length) failures.push(record.id + ': categories must be a non-empty array');
  if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(record.lastVerified ?? '')) failures.push(record.id + ': lastVerified must be an ISO date');
  if (!['verified', 'partial', 'pending'].includes(record.verification)) failures.push(record.id + ': invalid verification state');
  for (const locale of locales) {
    if (!record.localizedTitle?.[locale]?.trim()) failures.push(record.id + ': missing localizedTitle[' + locale + ']');
    if (!record.localizedDescription?.[locale]?.trim()) failures.push(record.id + ': missing localizedDescription[' + locale + ']');
  }
  for (const category of record.categories ?? []) {
    if (!knowledge.includes("id: '" + category + "'") && !knowledge.includes('id: "' + category + '"')) failures.push(record.id + ': unknown category ' + category);
  }
}

if (failures.length) {
  console.error('Dataset metadata validation failed (' + failures.length + ' issue(s)):');
  for (const failure of failures) console.error(' - ' + failure);
  process.exitCode = 1;
} else {
  const withSeries = registry.datasets.filter((record) => record.seriesIdentifier !== null).length;
  const dimensioned = registry.datasets.length - withSeries;
  console.log('Dataset metadata validation passed: ' + registry.datasets.length + ' records; ' + withSeries + ' exact series identifiers; ' + dimensioned + ' dimension-dependent dataset identifiers; all 6 non-English locales complete; metadata fields, HTTPS links, category references, formats and review dates checked.');
}
