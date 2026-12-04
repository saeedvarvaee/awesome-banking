import { readFile } from 'node:fs/promises';

const projects = JSON.parse(await readFile(new URL('../src/data/open-source-projects.json', import.meta.url), 'utf8'));
const repositories = [...new Set(projects.map((project) => project.repo).filter(Boolean))];
const token = process.env.GITHUB_TOKEN;
const failures = [];
const warnings = [];
let cursor = 0;
const results = [];

async function worker() {
  while (cursor < repositories.length) {
    const repo = repositories[cursor++];
    const response = await fetch('https://api.github.com/repos/' + repo, {
      headers: {
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        ...(token ? { Authorization: 'Bearer ' + token } : {}),
      },
    });
    if (!response.ok) {
      failures.push(repo + ': GitHub API returned HTTP ' + response.status);
      continue;
    }
    const data = await response.json();
    const linkedProjects = projects.filter((project) => project.repo === repo);
    if (linkedProjects.some((project) => project.status === 'archived') && !data.archived) {
      failures.push(repo + ': catalogue marks this repository archived, but GitHub does not.');
    }
    if (data.archived && linkedProjects.some((project) => project.status === 'listed')) {
      warnings.push(repo + ': repository is archived; review the catalogue lifecycle label.');
    }
    results.push({ repo: data.full_name, archived: data.archived, stars: data.stargazers_count, pushed_at: data.pushed_at, license: data.license?.spdx_id ?? null });
  }
}
await Promise.all(Array.from({ length: 8 }, () => worker()));
if (failures.length) {
  console.error('Open-source repository verification failed:');
  for (const failure of failures) console.error('- ' + failure);
  process.exit(1);
}
for (const warning of warnings) console.warn('WARNING: ' + warning);
console.log('Verified ' + results.length + ' unique public GitHub repositories referenced by ' + projects.length + ' catalogue entries.');
console.log('Repository metadata checked: existence, archive state, current stars, last push and declared license.');
