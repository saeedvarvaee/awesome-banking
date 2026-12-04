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
const failures = [];
const expectedTargets = editions.map(({ file }) => file);

for (const edition of editions) {
  const source = await readFile(path.join(root, edition.file), 'utf8');
  if (!source.includes('# AWESOME BANKING')) failures.push(edition.file + ': missing project heading.');
  if (/translate\.google\.com/i.test(source)) failures.push(edition.file + ': language navigation still relies on machine-translation URLs.');
  const targets = [...source.matchAll(/\]\((README(?:\.[A-Za-z-]+)?\.md)\)/g)].map((match) => match[1]);
  for (const target of expectedTargets) {
    if (target === edition.file) continue;
    if (!targets.includes(target)) failures.push(edition.file + ': missing direct language link to ' + target + '.');
  }
  for (const target of targets) {
    if (!expectedTargets.includes(target)) failures.push(edition.file + ': unexpected README target ' + target + '.');
  }
}

if (failures.length) {
  console.error('README language parity check failed:');
  for (const failure of failures) console.error('- ' + failure);
  process.exit(1);
}
console.log('README language parity passed: all seven editions link directly to the other six maintained files; no Google Translate redirects remain.');
