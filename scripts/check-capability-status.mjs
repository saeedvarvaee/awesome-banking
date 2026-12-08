import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadLocaleRegistry } from './lib/locale-registry.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFile(path.join(root, file), 'utf8');
const failures = [];
const locales = (await loadLocaleRegistry()).map((locale) => locale.code);
const allowedStatuses = new Set([
  'implemented-static',
  'implemented-git-review',
  'proposed',
  'not-claimed',
  'deferred',
  'production-operational',
]);
const manifest = JSON.parse(await read('docs/product/capability-status.json'));
const packageJson = JSON.parse(await read('package.json'));
const astroConfig = await read('astro.config.mjs');
const communityPage = await read('src/pages/[locale]/community/index.astro');
const institutePage = await read('src/pages/[locale]/institute/index.astro');
const instituteData = await read('src/data/institute.ts');
const communityArchitecture = await read('docs/community/ARCHITECTURE.md');
const communitySecurity = await read('docs/community/SECURITY-PRIVACY-AND-OPERATIONS.md');
const institutionalReadme = await read('docs/institutional/README.md');

if (manifest.schemaVersion !== 1) failures.push('Unsupported capability register schema version.');
if (manifest.deploymentModel !== 'static-first') failures.push('Public deployment model must remain explicitly static-first.');
if (manifest.productionBackend?.status !== 'not-configured') failures.push('Backend status must reflect the inspected unconfigured baseline.');
for (const key of ['runtime', 'database', 'identityProvider', 'emailProvider', 'objectStorage', 'monitoring']) {
  if (manifest.productionBackend?.[key] !== null) failures.push('Unverified backend dependency must remain null: ' + key);
}
if (!Array.isArray(manifest.capabilities) || manifest.capabilities.length === 0) {
  failures.push('Capability list is missing or empty.');
}
const ids = new Set();
for (const capability of manifest.capabilities ?? []) {
  if (!capability.id || ids.has(capability.id)) failures.push('Missing or duplicate capability ID: ' + capability.id);
  ids.add(capability.id);
  if (!allowedStatuses.has(capability.status)) failures.push('Invalid capability status: ' + capability.id);
  if (!capability.area || !capability.description?.trim()) failures.push('Incomplete capability metadata: ' + capability.id);
  if (!Array.isArray(capability.evidence) || capability.evidence.length === 0) {
    failures.push('Capability requires repository evidence: ' + capability.id);
    continue;
  }
  for (const file of capability.evidence) {
    try { await access(path.join(root, file)); }
    catch { failures.push('Capability evidence path does not exist: ' + capability.id + ' -> ' + file); }
  }
  if (capability.status === 'production-operational') {
    failures.push('Production-operational status requires a separate service verification workflow and cannot be asserted by this static register: ' + capability.id);
  }
}
if (!astroConfig.includes("output: 'static'") && !astroConfig.includes('output: "static"')) {
  failures.push('Astro output is no longer explicitly static; review this register and deployment architecture.');
}
if (packageJson.scripts?.['check:capabilities'] !== 'node scripts/check-capability-status.mjs') {
  failures.push('package.json must expose the capability status validator.');
}
if (!communityPage.toLowerCase().includes('member accounts and private interactions are not enabled') ||
    !communityPage.includes('حساب کاربری و تعامل خصوصی در وب‌سایت ایستا فعال نیست')) {
  failures.push('Community page must explicitly disclose unavailable identity and private interaction in English and Persian.');
}
if (!communityPage.includes('No verified public community events are currently listed') ||
    !communityPage.includes('رویداد عمومی تأییدشده‌ای ثبت نشده')) {
  failures.push('Community page must not imply an active event programme.');
}
if (!instituteData.includes('PROPOSED · NOT YET OPERATIONAL') ||
    !instituteData.includes('پیشنهادی · هنوز عملیاتی نشده') ||
    !instituteData.includes('مقترح · غير تشغيلي بعد')) {
  failures.push('Institute localized status disclosures are missing.');
}
if (!instituteData.includes('No accreditation, regulatory authority, official partnership') ||
    !instituteData.includes('ادعایی درباره ثبت مؤسسه یا انجمن مستقل')) {
  failures.push('Institute must disclose that legal registration, accreditation and official partnerships are not claimed.');
}
if (!communityArchitecture.includes('member backend not deployed') ||
    !communitySecurity.includes('no member backend is deployed')) {
  failures.push('Community architecture and security documents must disclose the absent backend.');
}
if (!institutionalReadme.includes('Not a legal entity or operating institute')) {
  failures.push('Institutional README must preserve the legal-status boundary.');
}
for (const locale of locales) {
  for (const section of ['community', 'institute']) {
    const route = path.join(root, 'dist', locale, section, 'index.html');
    try {
      await access(route);
    } catch {
      failures.push('Missing generated ' + locale + ' ' + section + ' route.');
    }
  }
}
if (failures.length) {
  console.error('Capability status validation failed:');
  for (const failure of failures) console.error('- ' + failure);
  process.exit(1);
}
console.log(
  'Capability status validation passed: '
  + manifest.capabilities.length + ' capability records, '
  + ids.size + ' unique IDs, repository evidence paths, static deployment boundary, '
  + 'Community and Institute disclosure controls, and '
  + locales.length + ' localized route pairs verified.',
);
