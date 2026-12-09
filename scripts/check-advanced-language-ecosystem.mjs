import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { locales } from '../src/data/locales.ts';
import { advancedLanguageTracks, getAdvancedLanguageCopy } from '../src/data/advanced-language-ecosystem.ts';
import { getNavigationCopy } from '../src/data/navigation.ts';

const expectedIds = ['kotlin', 'csharp', 'scala', 'cobol', 'r', 'julia', 'solidity', 'vyper', 'move', 'cairo'];
assert.deepEqual(advancedLanguageTracks.map((track) => track.id), expectedIds,
  'Advanced ecosystem must contain only the planned specialist tracks, with stable unique IDs.');

const coreLanguageIds = new Set(['python', 'java', 'javascript', 'typescript', 'go', 'rust', 'sql']);
for (const track of advancedLanguageTracks) {
  assert.ok(!coreLanguageIds.has(track.id), 'Do not duplicate a core Developer Lab track: ' + track.id);
  assert.ok(track.name && track.role && track.bankingFit && track.prerequisites && track.ecosystemNote,
    'Advanced track metadata is incomplete: ' + track.id);
  assert.ok(track.verifyCommand && track.starterCommand && track.example,
    'Advanced track must include a verification command, starter command and example: ' + track.id);
  for (const rawUrl of [track.documentationUrl, track.installationUrl, ...(track.additionalInstallationUrl ? [track.additionalInstallationUrl] : [])]) {
    const url = new URL(rawUrl);
    assert.equal(url.protocol, 'https:', 'Official references must use HTTPS.');
    assert.ok(url.hostname.length > 0, 'Reference URL must have a hostname.');
  }
}
assert.equal(new Set(advancedLanguageTracks.map((track) => track.id)).size, expectedIds.length,
  'Advanced track IDs must be unique.');
assert.ok(advancedLanguageTracks.filter((track) => track.group === 'enterprise').length >= 3);
assert.ok(advancedLanguageTracks.filter((track) => track.group === 'quantitative').length >= 2);
assert.ok(advancedLanguageTracks.filter((track) => track.group === 'digital-assets').length >= 3);

for (const locale of locales) {
  const copy = getAdvancedLanguageCopy(locale.code);
  assert.ok(copy.title && copy.description && copy.eyebrow && copy.noticeTitle && copy.notice,
    'Localized page copy is incomplete: ' + locale.code);
  for (const group of ['enterprise', 'quantitative', 'digital-assets']) {
    assert.ok(copy.groups[group], 'Missing localized category ' + group + ' for ' + locale.code);
  }
  for (const key of ['role', 'trackCount', 'alternativeInstall', 'bankingFit', 'prerequisites', 'docs', 'install', 'verify', 'starter', 'ecosystem', 'developerLab']) {
    assert.ok(copy[key], 'Missing localized interface label ' + key + ' for ' + locale.code);
  }
  const navigation = getNavigationCopy(locale.code);
  assert.ok(navigation.advancedLanguageEcosystem, 'Missing localized navigation entry: ' + locale.code);
}

const base = new URL('../dist/', import.meta.url);
for (const locale of locales) {
  const route = new URL(locale.code + '/advanced-language-ecosystem/index.html', base);
  const html = await readFile(route, 'utf8');
  for (const track of advancedLanguageTracks) {
    assert.ok(html.includes(track.name), 'Rendered route is missing ' + track.name + ' for ' + locale.code);
  }
  assert.ok(html.includes('scope-notice-title'), 'Scope and production boundary notice is missing for ' + locale.code);
  assert.ok(html.includes('developer-lab/'), 'Return link to core Developer Lab is missing for ' + locale.code);
}
const sitemap = await readFile(new URL('../dist/sitemap.xml', import.meta.url), 'utf8');
for (const locale of locales) {
  assert.ok(sitemap.includes('/' + locale.code + '/advanced-language-ecosystem/'),
    'Advanced ecosystem route is missing from sitemap: ' + locale.code);
}

console.log('Advanced language ecosystem contract passed: ten non-duplicated specialist tracks, three banking-oriented categories, official HTTPS references, seven localized routes, navigation and sitemap coverage.');
