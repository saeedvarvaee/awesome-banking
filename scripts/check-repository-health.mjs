import { mkdir, writeFile, appendFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repository = process.env.GITHUB_REPOSITORY;
const token = process.env.GITHUB_TOKEN;
if (!repository || !token) throw new Error('GITHUB_REPOSITORY and GITHUB_TOKEN are required.');
const [owner, repo] = repository.split('/');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const headers = {
  Authorization: 'Bearer ' + token,
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'User-Agent': 'Awesome-Banking-Repository-Health/1.0',
};
async function get(endpoint) {
  const response = await fetch('https://api.github.com/repos/' + repository + endpoint, {
    headers,
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error(endpoint + ' returned HTTP ' + response.status + ': ' + await response.text());
  return response.json();
}
async function optionalGet(endpoint) {
  try { return await get(endpoint); }
  catch (error) { return { unavailable: String(error?.message ?? error) }; }
}
const repoInfo = await get('');
const [commits, releases, issues, pulls, runs, trafficViews, trafficClones] = await Promise.all([
  get('/commits?per_page=1'),
  get('/releases?per_page=1'),
  get('/issues?state=open&per_page=100'),
  get('/pulls?state=open&per_page=100'),
  get('/actions/runs?branch=' + encodeURIComponent(repoInfo.default_branch) + '&per_page=10'),
  optionalGet('/traffic/views'),
  optionalGet('/traffic/clones'),
]);
const latestCommit = commits[0] ? {
  sha: commits[0].sha,
  message: commits[0].commit.message.split('\n')[0],
  committedAt: commits[0].commit.committer?.date ?? commits[0].commit.author?.date ?? null,
  url: commits[0].html_url,
} : null;
const latestRelease = releases[0] ? {
  tag: releases[0].tag_name,
  name: releases[0].name,
  publishedAt: releases[0].published_at,
  url: releases[0].html_url,
  draft: releases[0].draft,
  prerelease: releases[0].prerelease,
} : null;
const recentRuns = runs.workflow_runs.map((run) => ({
  name: run.name,
  event: run.event,
  branch: run.head_branch,
  status: run.status,
  conclusion: run.conclusion,
  createdAt: run.created_at,
  url: run.html_url,
}));
const openIssues = issues.filter((item) => !item.pull_request);
const checkedAt = new Date().toISOString();
const daysSincePush = repoInfo.pushed_at ? Math.floor((Date.now() - Date.parse(repoInfo.pushed_at)) / 86400000) : null;
const attentionFlags = [];
if (daysSincePush !== null && daysSincePush > 90) attentionFlags.push('No repository push activity in the last 90 days.');
if (recentRuns.some((run) => run.status === 'completed' && run.conclusion === 'failure')) attentionFlags.push('At least one of the ten most recent default-branch workflow runs failed.');
const report = {
  checkedAt,
  repository,
  defaultBranch: repoInfo.default_branch,
  archived: repoInfo.archived,
  pushedAt: repoInfo.pushed_at,
  daysSincePush,
  latestCommit,
  latestRelease,
  stars: repoInfo.stargazers_count,
  forks: repoInfo.forks_count,
  watchers: repoInfo.subscribers_count,
  traffic14d: {
    views: trafficViews.count ?? null,
    uniqueVisitors: trafficViews.uniques ?? null,
    clones: trafficClones.count ?? null,
    uniqueCloners: trafficClones.uniques ?? null,
    unavailableReason: trafficViews.unavailable ?? trafficClones.unavailable ?? null,
  },
  openIssues: openIssues.length,
  openPullRequests: pulls.length,
  recentWorkflowRuns: recentRuns,
  attentionFlags,
};
const outDir = path.join(root, 'reports');
await mkdir(outDir, { recursive: true });
await writeFile(path.join(outDir, 'repository-health.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify(report, null, 2));
if (process.env.GITHUB_STEP_SUMMARY) {
  const lines = [
    '## Repository activity and maintenance',
    '',
    '- Checked at: ' + checkedAt,
    '- Latest push: ' + (repoInfo.pushed_at ?? 'not available') + (daysSincePush === null ? '' : ' (' + daysSincePush + ' days ago)'),
    '- Latest commit: ' + (latestCommit ? latestCommit.message + ' — ' + latestCommit.committedAt : 'not available'),
    '- Latest release: ' + (latestRelease ? latestRelease.tag + ' — ' + latestRelease.publishedAt : 'no published release'),
    '- Stars / forks / watchers: ' + repoInfo.stargazers_count + ' / ' + repoInfo.forks_count + ' / ' + repoInfo.subscribers_count,
    '- GitHub traffic, trailing 14 days (views / unique visitors / clones / unique cloners): ' + [trafficViews.count ?? 'unavailable', trafficViews.uniques ?? 'unavailable', trafficClones.count ?? 'unavailable', trafficClones.uniques ?? 'unavailable'].join(' / '),
    '- Open issues / pull requests: ' + openIssues.length + ' / ' + pulls.length,
    '- Recent workflow runs: ' + recentRuns.length,
    '',
    attentionFlags.length ? '### Attention flags\n' + attentionFlags.map((flag) => '- ' + flag).join('\n') : 'No activity flags from the configured checks.',
    '',
    'These signals describe repository maintenance activity; they are not quality or popularity scores.',
  ];
  await appendFile(process.env.GITHUB_STEP_SUMMARY, lines.join('\n') + '\n');
}
