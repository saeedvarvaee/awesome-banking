import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { locales } from '../src/data/locales.ts';
import { standardsFrameworks, getStandardsExplorerCopy } from '../src/data/standards-interoperability.ts';

const ids = standardsFrameworks.map((item) => item.id);
assert.equal(new Set(ids).size, ids.length, 'Framework IDs must be unique.');
assert.deepEqual(ids, ['bian-14', 'iso-20022', 'cpmi-api', 'project-aperta']);
for (const item of standardsFrameworks) {
  assert.ok(item.owner && item.role && item.scope && item.contribution && item.boundary && item.status, 'Framework metadata must be complete: ' + item.id);
  assert.ok(item.sources.length > 0, 'Every framework needs a primary source: ' + item.id);
  for (const source of item.sources) {
    const url = new URL(source.url);
    assert.equal(url.protocol, 'https:', 'Sources must use HTTPS.');
    assert.ok(['bian.org', 'www.bian.org', 'iso20022.org', 'www.iso20022.org', 'swift.com', 'www.swift.com', 'bis.org', 'www.bis.org'].includes(url.hostname), 'Unexpected source host: ' + url.hostname);
  }
}
for (const locale of locales) {
  const copy = getStandardsExplorerCopy(locale.code);
  assert.ok(copy.title && copy.description && copy.kicker, 'Page metadata missing for ' + locale.code);
  assert.ok(copy.concernLabel && copy.referenceLabel && copy.statusLabel, 'Crosswalk labels missing for ' + locale.code);
  assert.equal(copy.rows.length, 4, 'Crosswalk rows missing for ' + locale.code);
  assert.equal(copy.steps.length, 6, 'Implementation sequence missing for ' + locale.code);
}
const source = await readFile(new URL('../src/data/standards-interoperability.ts', import.meta.url), 'utf8');
assert.match(source, /322 service domains/);
assert.match(source, /242 semantic APIs/);
assert.match(source, /not prescribe one universal API standard/);
assert.match(source, /experimental prototype/);
const base = new URL('../dist/', import.meta.url);
for (const locale of locales) {
  const route = new URL(locale.code + '/standards-interoperability/index.html', base);
  await access(route);
  const html = await readFile(route, 'utf8');
  assert.ok(html.includes('ISO 20022') && html.includes('BIAN 14.0'), 'Framework content missing from ' + locale.code);
  assert.ok(html.includes('Project Aperta'), 'Aperta content missing from ' + locale.code);
}
const sitemap = await readFile(new URL('../dist/sitemap.xml', import.meta.url), 'utf8');
for (const locale of locales) {
  assert.ok(sitemap.includes('/' + locale.code + '/standards-interoperability/'), 'Sitemap route missing for ' + locale.code);
}
console.log('Standards interoperability contract passed: four sourced frameworks, seven localized routes, six implementation steps and sitemap coverage.');
