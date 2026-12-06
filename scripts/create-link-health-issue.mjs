import { readFile } from 'node:fs/promises';

async function readReport(name) {
  try { return JSON.parse(await readFile(new URL('../reports/' + name, import.meta.url), 'utf8')); }
  catch { return null; }
}
const reports = (await Promise.all([
  readReport('resource-link-health.json'),
  readReport('markdown-link-health.json'),
])).filter(Boolean);
const broken = reports.flatMap(report => report.results.filter(item => item.outcome === 'broken').map(item => ({ ...item, reportCheckedAt: report.checkedAt })));
if (!broken.length) process.exit(0);
const total = reports.reduce((sum, report) => sum + report.total, 0);
const checkedAt = reports.map(report => report.checkedAt).sort().at(-1);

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
const title = '[Resource monitoring] Broken resource or documentation links detected';
const lines = broken.map((item) => '- [' + item.title + '](' + item.url + ') — HTTP ' + item.status + ' (' + item.id + ')' + (item.sourceRefs?.length ? '\n  - Found in: ' + item.sourceRefs.slice(0, 8).join(', ') : ''));
const runUrl = (process.env.GITHUB_SERVER_URL ?? 'https://github.com') + '/' + repository + '/actions/runs/' + process.env.GITHUB_RUN_ID;
const bodyHeader = [
  'The scheduled link monitor found URLs returning HTTP 404 or 410 in the canonical resource registry or Markdown documentation, README files, books and data references.',
  '',
  'Checked at: ' + checkedAt,
  'Broken links: ' + broken.length + ' / ' + total,
  '',
];
const bodyFooter = [
  '',
  'Verify the publisher URL and update the resource registry. A failed automated check is a review signal, not permission to replace a source with an unverified mirror.',
  '',
  'The complete machine-readable result is retained in the workflow artifact.',
  'Workflow run: ' + runUrl
];
const maximumBodyLength = 60000;
const selectedLines = [];
for (const line of lines) {
  const candidate = [...bodyHeader, ...selectedLines, line, ...bodyFooter].join('\\n');
  if (candidate.length > maximumBodyLength) break;
  selectedLines.push(line);
}
const omitted = broken.length - selectedLines.length;
const body = [
  ...bodyHeader,
  ...selectedLines,
  ...(omitted > 0 ? ['', omitted + ' additional broken-link records omitted from this issue body. See the workflow artifact for the complete list.'] : []),
  ...bodyFooter
].join('\\n');
if (body.length > maximumBodyLength) throw new Error('Truncated monitoring issue body still exceeds GitHub limit: ' + body.length);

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
