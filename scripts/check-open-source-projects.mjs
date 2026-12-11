import { readFile, mkdir, writeFile, appendFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projects = JSON.parse(await readFile(new URL('../src/data/open-source-projects.json', import.meta.url), 'utf8'));
const repositories = [...new Set(projects.map((project) => project.repo).filter(Boolean))].sort();
const token = process.env.GITHUB_TOKEN;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
const warnings = [];
const results = [];
let cursor = 0;
const now = Date.now();
const day = 24 * 60 * 60 * 1000;

async function fetchRepository(repo) {
  const url = 'https://api.github.com/repos/' + repo;
  let response;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      response = await fetch(url, {
        headers: {
          Accept: 'application/vnd.github+json',
          'X-GitHub-Api-Version': '2022-11-28',
          'User-Agent': 'Awesome-Banking-Project-Maintenance/1.1',
          ...(token ? { Authorization: 'Bearer ' + token } : {}),
        },
        cache: 'no-store',
        signal: AbortSignal.timeout(20000),
      });
    } catch (error) {
      if (attempt === 2) throw error;
      await new Promise(resolve => setTimeout(resolve, 500 * (2 ** attempt)));
      continue;
    }
    if (response.status === 404) {
      if (attempt === 0) {
        await response.body?.cancel().catch(() => {});
        await new Promise(resolve => setTimeout(resolve, 750));
        continue;
      }
      // Confirm API 404 on the independent public repository HTML surface.
      const page = await fetch('https://github.com/' + repo, {
        method: 'GET',
        redirect: 'follow',
        cache: 'no-store',
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; Awesome-Banking-Project-Maintenance/1.1)',
          'Cache-Control': 'no-cache, no-store, max-age=0',
        },
        signal: AbortSignal.timeout(20000),
      });
      if (page.status === 404) return response;
      await page.body?.cancel().catch(() => {});
      await response.body?.cancel().catch(() => {});
      // API/HTML disagreement, access controls, or an unavailable confirmation
      // must remain inconclusive instead of becoming a false deletion finding.
      return new Response(null, { status: 503, statusText: 'Repository 404 could not be independently confirmed' });
    }
    if (![408, 429].includes(response.status) && response.status < 500) return response;
    if (attempt < 2) {
      await response.body?.cancel().catch(() => {});
      await new Promise(resolve => setTimeout(resolve, 500 * (2 ** attempt)));
    }
  }
  return response;
}

async function worker() {
  while (cursor < repositories.length) {
    const repo = repositories[cursor++];
    try {
      const response = await fetchRepository(repo);
      if (!response.ok) {
        const status = response.status;
        const message = repo + ': GitHub API returned HTTP ' + status;
        const isUnavailable = [401, 403, 429].includes(status) || status >= 500;
        if (isUnavailable) {
          warnings.push(message + '; upstream status could not be verified in this run.');
        } else {
          failures.push(message + '; verify whether the catalogue repository URL is still valid.');
        }
        results.push({
          repo,
          verification: isUnavailable ? 'inconclusive' : 'unavailable',
          httpStatus: status,
        });
        continue;
      }

      const data = await response.json();
      const linkedProjects = projects.filter((project) => project.repo === repo);
      const catalogueStatuses = [...new Set(linkedProjects.map((project) => project.status))];
      const lastPushAt = data.pushed_at ?? null;
      const daysSincePush = lastPushAt ? Math.max(0, Math.floor((now - Date.parse(lastPushAt)) / day)) : null;
      const maintenanceSignal = data.archived ? 'archived'
        : daysSincePush === null ? 'unknown'
        : daysSincePush > 365 ? 'no-push-in-12-months'
        : 'recent-activity';

      if (data.archived && linkedProjects.some((project) => project.status !== 'archived')) {
        failures.push(repo + ': upstream is archived but catalogue lifecycle status is not archived.');
      }
      if (!data.archived && linkedProjects.some((project) => project.status === 'archived')) {
        failures.push(repo + ': catalogue marks this repository archived, but GitHub does not.');
      }
      if (maintenanceSignal === 'no-push-in-12-months') {
        warnings.push(repo + ': no push activity for ' + daysSincePush + ' days; editorial review recommended.');
      }
      if (!data.license?.spdx_id || data.license.spdx_id === 'NOASSERTION') {
        warnings.push(repo + ': GitHub does not expose a clear SPDX licence identifier; review upstream licence terms.');
      }

      results.push({
        repo: data.full_name,
        verification: 'verified',
        archived: data.archived,
        maintenanceSignal,
        pushedAt: lastPushAt,
        daysSincePush,
        stars: data.stargazers_count,
        forks: data.forks_count,
        license: data.license?.spdx_id ?? null,
        catalogueStatuses,
        projectIds: linkedProjects.map((project) => project.id),
      });
    } catch (error) {
      const message = repo + ': ' + String(error?.message ?? error);
      warnings.push(message + '; network or timeout failure is treated as inconclusive, not as evidence of a broken repository.');
      results.push({ repo, verification: 'inconclusive', error: String(error?.message ?? error) });
    }
  }
}

await Promise.all(Array.from({ length: 8 }, worker));
results.sort((a, b) => a.repo.localeCompare(b.repo));
const checkedAt = new Date().toISOString();
const summary = {
  total: results.length,
  verified: results.filter((item) => item.verification === 'verified').length,
  unavailable: results.filter((item) => item.verification === 'unavailable').length,
  inconclusive: results.filter((item) => item.verification === 'inconclusive').length,
  archived: results.filter((item) => item.maintenanceSignal === 'archived').length,
  recentActivity: results.filter((item) => item.maintenanceSignal === 'recent-activity').length,
  noPushIn12Months: results.filter((item) => item.maintenanceSignal === 'no-push-in-12-months').length,
  unknown: results.filter((item) => item.maintenanceSignal === 'unknown').length,
  licenseKnown: results.filter((item) => item.verification === 'verified' && item.license && item.license !== 'NOASSERTION').length,
  licenseMissingOrUnclear: results.filter((item) => item.verification === 'verified' && (!item.license || item.license === 'NOASSERTION')).length,
};
const report = { checkedAt, catalogueEntries: projects.length, uniqueRepositories: repositories.length, summary, warnings, failures, results };
const outDir = path.join(root, 'reports');
await mkdir(outDir, { recursive: true });
await writeFile(path.join(outDir, 'project-repository-health.json'), JSON.stringify(report, null, 2) + '\n');

console.log(JSON.stringify({ checkedAt, catalogueEntries: projects.length, uniqueRepositories: repositories.length, summary, warnings, failures }, null, 2));
if (process.env.GITHUB_STEP_SUMMARY) {
  const lines = [
    '## Upstream project maintenance signals',
    '',
    '- Checked at: ' + checkedAt,
    '- Catalogue entries: ' + projects.length,
    '- Unique repositories checked: ' + repositories.length,
    '- Verified: ' + summary.verified,
    '- Unavailable: ' + summary.unavailable,
    '- Inconclusive (rate limit, server or network response): ' + summary.inconclusive,
    '- Archived: ' + summary.archived,
    '- Recent push activity (12 months): ' + summary.recentActivity,
    '- No push in 12 months: ' + summary.noPushIn12Months,
    '- Unknown activity: ' + summary.unknown,
    '- SPDX licence identifier present: ' + summary.licenseKnown,
    '- Licence missing or unclear: ' + summary.licenseMissingOrUnclear,
    '',
    'Recent push activity is not proof of active maintenance, security or production readiness.',
    '',
    ...warnings.map((item) => '- Review: ' + item),
  ];
  await appendFile(process.env.GITHUB_STEP_SUMMARY, lines.join('\n') + '\n');
}
if (failures.length) {
  console.error('Open-source project verification failed:');
  for (const failure of failures) console.error('- ' + failure);
  process.exitCode = 1;
}
