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
  'User-Agent': 'Awesome-Banking-Repository-Health/1.1',
};

function isRateLimit(error) {
  return error?.status === 403 && /API rate limit exceeded|rate limit/i.test(String(error?.body ?? error?.message ?? ''));
}

async function get(endpoint) {
  const response = await fetch('https://api.github.com/repos/' + repository + endpoint, {
    headers,
    signal: AbortSignal.timeout(20000),
  });
  const body = await response.text();
  if (!response.ok) {
    const error = new Error(endpoint + ' returned HTTP ' + response.status + ': ' + body);
    error.status = response.status;
    error.body = body;
    throw error;
  }
  return body ? JSON.parse(body) : {};
}

async function safeGet(endpoint) {
  try {
    return await get(endpoint);
  } catch (error) {
    if (isRateLimit(error)) {
      return { unavailable: 'rate-limited', endpoint, reason: String(error.body ?? error.message) };
    }
    throw error;
  }
}

async function optionalGet(endpoint) {
  try { return await safeGet(endpoint); }
  catch (error) { return { unavailable: String(error?.message ?? error) }; }
}

const repoInfoResult = await safeGet('');
const repoInfoRateLimited = repoInfoResult.unavailable === 'rate-limited';
const repoInfo = repoInfoRateLimited ? {
  default_branch: process.env.GITHUB_REF_NAME || 'main',
  archived: null,
  pushed_at: null,
  stargazers_count: null,
  forks_count: null,
  subscribers_count: null,
} : repoInfoResult;

const [commitsResult, releasesResult, issuesResult, pullsResult, runsResult, trafficViews, trafficClones] = await Promise.all([
  safeGet('/commits?per_page=1'),
  safeGet('/releases?per_page=1'),
  safeGet('/issues?state=open&per_page=100'),
  safeGet('/pulls?state=open&per_page=100'),
  safeGet('/actions/runs?branch=' + encodeURIComponent(repoInfo.default_branch) + '&per_page=10'),
  optionalGet('/traffic/views'),
  optionalGet('/traffic/clones'),
]);

const commits = Array.isArray(commitsResult) ? commitsResult : [];
const releases = Array.isArray(releasesResult) ? releasesResult : [];
const issues = Array.isArray(issuesResult) ? issuesResult : [];
const pulls = Array.isArray(pullsResult) ? pullsResult : [];
const runs = runsResult?.workflow_runs ?? [];
const apiRateLimited = [repoInfoResult, commitsResult, releasesResult, issuesResult, pullsResult, runsResult, trafficViews, trafficClones].some((item) => item?.unavailable === 'rate-limited' || /API rate limit exceeded/i.test(String(item?.reason ?? item?.unavailable ?? '')));
const rateLimitSource = [repoInfoResult, commitsResult, releasesResult, issuesResult, pullsResult, runsResult, trafficViews, trafficClones].find((item) => item?.unavailable === 'rate-limited' || /API rate limit exceeded/i.test(String(item?.reason ?? item?.unavailable ?? '')));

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
const recentRuns = runs.map((run) => ({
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
if (apiRateLimited) attentionFlags.push('GitHub API rate limit prevented repository activity metrics from being read; this run is inconclusive, not evidence of repository failure.');
if (daysSincePush !== null && daysSincePush > 90) attentionFlags.push('No repository push activity in the last 90 days.');
if (recentRuns.some((run) => run.status === 'completed' && run.conclusion === 'failure')) attentionFlags.push('At least one of the ten most recent default-branch workflow runs failed.');

const report = {
  checkedAt,
  repository,
  apiStatus: apiRateLimited ? 'inconclusive-rate-limited' : 'available',
  apiUnavailableReason: apiRateLimited ? (rateLimitSource?.reason ?? rateLimitSource?.unavailable ?? 'GitHub API rate limit') : null,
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
    '- GitHub API status: ' + report.apiStatus,
    '- Latest push: ' + (repoInfo.pushed_at ?? 'not available') + (daysSincePush === null ? '' : ' (' + daysSincePush + ' days ago)'),
    '- Latest commit: ' + (latestCommit ? latestCommit.message + ' — ' + latestCommit.committedAt : 'not available'),
    '- Latest release: ' + (latestRelease ? latestRelease.tag + ' — ' + latestRelease.publishedAt : 'no published release or API unavailable'),
    '- Stars / forks / watchers: ' + [repoInfo.stargazers_count ?? 'unavailable', repoInfo.forks_count ?? 'unavailable', repoInfo.subscribers_count ?? 'unavailable'].join(' / '),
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
