import { spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

const result = spawnSync('npm', ['audit', '--json'], {
  encoding: 'utf8',
  timeout: 120_000,
  maxBuffer: 10 * 1024 * 1024,
});

if (result.error) {
  console.error('npm audit could not run:', result.error.message);
  process.exit(1);
}

let report;
try {
  report = JSON.parse(result.stdout || '');
} catch {
  console.error('npm audit did not return valid JSON.');
  if (result.stderr) console.error(result.stderr.trim());
  process.exit(1);
}

mkdirSync('reports', { recursive: true });
writeFileSync('reports/npm-audit.json', JSON.stringify(report, null, 2) + '\\n');

if (report.error) {
  console.error('npm audit API error:', report.error.summary || report.error.code || 'unknown error');
  process.exit(1);
}

const counts = report.metadata?.vulnerabilities || {};
const levels = ['info', 'low', 'moderate', 'high', 'critical'];
const summary = Object.fromEntries(levels.map((level) => [level, Number(counts[level] || 0)]));
console.log('Dependency vulnerability summary:', JSON.stringify(summary));

if (summary.high > 0 || summary.critical > 0) {
  console.error('High or critical dependency vulnerabilities exceed the repository quality threshold.');
  process.exit(1);
}

if (summary.moderate > 0) {
  console.warn('Moderate dependency advisories are recorded in the uploaded audit report.');
}

if (result.status !== 0 && !Object.values(summary).some((count) => count > 0)) {
  console.error('npm audit exited unsuccessfully without a vulnerability summary.');
  process.exit(1);
}

console.log('npm dependency audit passed the high/critical severity threshold.');
