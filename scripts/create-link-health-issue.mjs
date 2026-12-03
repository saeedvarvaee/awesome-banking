import { readFile } from 'node:fs/promises';

const report = JSON.parse(await readFile(new URL('../reports/resource-link-health.json', import.meta.url), 'utf8'));
const broken = report.results.filter((item) => item.outcome === 'broken');
if (!broken.length) process.exit(0);

const repository = process.env.GITHUB_REPOSITORY;
const token = process.env.GITHUB_TOKEN;
if (!repository || !token) throw new Error('GITHUB_REPOSITORY and GITHUB_TOKEN are required.');
const [owner, repo] = repository.split('/');
const api = 'https://api.github.com/repos/' + owner + '/' + repo;
const headers = {
  Authorization: 'Bearer ' + token,
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'Content-Type': 'application/json',
};
const title = '[Resource monitoring] Broken curated links detected';
const lines = broken.map((item) => '- [' + item.title + '](' + item.url + ') — HTTP ' + item.status + ' (' + item.id + ')');
const runUrl = (process.env.GITHUB_SERVER_URL ?? 'https://github.com') + '/' + repository + '/actions/runs/' + process.env.GITHUB_RUN_ID;
const body = [
  'The scheduled resource monitor found URLs returning HTTP 404 or 410.',
  '',
  'Checked at: ' + report.checkedAt,
  'Broken links: ' + broken.length + ' / ' + report.total,
  '',
  ...lines,
  '',
  'Verify the publisher URL and update the resource registry. A failed automated check is a review signal, not permission to replace a source with an unverified mirror.',
  '',
  'Workflow run: ' + runUrl
].join('\n');

const response = await fetch(api + '/issues?state=open&per_page=100', { headers, signal: AbortSignal.timeout(20000) });
if (!response.ok) throw new Error('Unable to list issues: HTTP ' + response.status + ' ' + await response.text());
const issues = await response.json();
const existing = issues.find((issue) => issue.title === title && !issue.pull_request);
const endpoint = existing ? api + '/issues/' + existing.number + '/comments' : api + '/issues';
const write = await fetch(endpoint, {
  method: 'POST',
  headers,
  body: JSON.stringify(existing ? { body } : { title, body }),
  signal: AbortSignal.timeout(20000),
});
if (!write.ok) throw new Error('Unable to create or update issue: HTTP ' + write.status + ' ' + await write.text());
console.log((existing ? 'Updated' : 'Created') + ' resource-monitoring issue: ' + title);
