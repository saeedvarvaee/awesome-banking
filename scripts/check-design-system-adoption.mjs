import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { loadLocaleRegistry } from './lib/locale-registry.mjs';

const root = path.resolve('.');
const dist = path.join(root, 'dist');
const failures = [];
const locales = await loadLocaleRegistry();
const knowledge = await readFile(path.join(root, 'src/data/knowledge.ts'), 'utf8');
const categoryBlock = knowledge.match(/export const categories: BankingCategory\\[\\] = \\[([\\s\\S]*?)\\n\\];/)?.[1] ?? '';
const ids = [...categoryBlock.matchAll(/\\{\\s*id:\\s*'([^']+)'/g)].map((match) => match[1]);
if (ids.length !== 35 || new Set(ids).size !== 35) {
  throw new Error('DS-03 adoption audit requires 35 unique canonical domain IDs; found ' + ids.length + '.');
}

const totals = { expectedRoutes: ids.length * locales.length, auditedRoutes: 0, genericRoutes: 0, dedicatedRoutes: 0, resourceCardRoutes: 0, componentMarkers: {} };
const requiredGenericMarkers = ['ab-ui-breadcrumbs', 'ab-ui-badge', 'ab-ui-section', 'ab-ui-table-frame'];
for (const locale of locales) {
  for (const id of ids) {
    const file = path.join(dist, locale.code, 'knowledge', id, 'index.html');
    try { await stat(file); }
    catch { failures.push('Missing generated domain route: ' + locale.code + '/knowledge/' + id + '/'); continue; }
    const html = await readFile(file, 'utf8');
    totals.auditedRoutes += 1;
    if (id === 'books' || id === 'courses') {
      totals.dedicatedRoutes += 1;
      if (!html.includes('ab-ui-badge')) failures.push(locale.code + '/knowledge/' + id + '/ is missing the DS-03 Badge component.');
      continue;
    }
    totals.genericRoutes += 1;
    for (const marker of requiredGenericMarkers) {
      totals.componentMarkers[marker] = (totals.componentMarkers[marker] ?? 0) + (html.includes(marker) ? 1 : 0);
      if (!html.includes(marker)) failures.push(locale.code + '/knowledge/' + id + '/ is missing ' + marker + '.');
    }
    if (html.includes('ab-ui-resource-card')) totals.resourceCardRoutes += 1;
  }
}
const genericExpected = totals.genericRoutes;
if (totals.resourceCardRoutes < Math.floor(genericExpected * 0.9)) {
  failures.push('DS-03 ResourceCard adoption is too narrow: ' + totals.resourceCardRoutes + '/' + genericExpected + ' domain routes.');
}
await mkdir(path.join(root, 'reports'), { recursive: true });
const report = { generatedAt: new Date().toISOString(), totals, failures };
await writeFile(path.join(root, 'reports/design-system-adoption.json'), JSON.stringify(report, null, 2) + '\\n');
console.log('DS-03 adoption audit: ' + totals.auditedRoutes + '/' + totals.expectedRoutes + ' domain routes; ' + totals.resourceCardRoutes + ' routes render reusable ResourceCard components.');
if (failures.length) {
  for (const failure of failures.slice(0, 100)) console.error('FAIL ' + failure);
  if (failures.length > 100) console.error('... ' + (failures.length - 100) + ' more failures');
  process.exit(1);
}
