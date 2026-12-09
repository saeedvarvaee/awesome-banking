import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

const checks = [
  ['python3', ['--version'], /Python\s+3\./],
  ['java', ['-version'], /version\s+"/],
  ['javac', ['-version'], /javac\s+/],
  ['node', ['--version'], /^v\d+\./],
  ['npm', ['--version'], /^\d+\./],
  ['npx', ['--no-install', 'tsc', '--version'], /Version\s+\d+\./],
  ['go', ['version'], /go version go/],
  ['rustc', ['--version'], /rustc\s+/],
  ['cargo', ['--version'], /cargo\s+/],
  ['sqlite3', ['--version'], /^\d+\./],
  ['psql', ['--version'], /psql\s+\(PostgreSQL\)/],
];

const failures = [];
for (const [command, args, expected] of checks) {
  const result = spawnSync(command, args, { encoding: 'utf8', timeout: 20_000 });
  const output = [result.stdout, result.stderr].filter(Boolean).join('\n').trim();
  if (result.error || result.status !== 0 || !expected.test(output)) {
    failures.push({ command, output, error: result.error?.message ?? null, status: result.status });
    console.error('FAIL ' + command + ': ' + ((result.error?.message ?? output) || 'unexpected output'));
    continue;
  }
  console.log('PASS ' + command + ': ' + output.split('\n')[0]);
}

assert.deepEqual(failures, [], 'Developer toolchain verification failed.');
console.log('Developer toolchain contract passed: Python, Java/JDK, Node.js, TypeScript, Go, Rust, SQLite and PostgreSQL client.');
