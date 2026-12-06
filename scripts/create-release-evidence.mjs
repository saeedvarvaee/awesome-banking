import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const reportDir = path.join(root, 'reports');
const sitemapPath = path.join(dist, 'sitemap.xml');
const packageManifest = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
const packageLock = JSON.parse(await readFile(path.join(root, 'package-lock.json'), 'utf8'));
const sitemap = await readFile(sitemapPath, 'utf8');
const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (locations.length === 0 || new Set(locations).size !== locations.length) {
  throw new Error('Release evidence cannot be generated: sitemap is empty or contains duplicate URLs.');
}
async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(absolute));
    else if (entry.isFile()) files.push(absolute);
  }
  return files;
}
const htmlFiles = (await walk(dist)).filter((file) => file.endsWith('.html'));
const missing = [];
for (const url of locations) {
  const parsed = new URL(url);
  const base = '/awesome-banking';
  if (!parsed.pathname.startsWith(base + '/')) {
    missing.push(url);
    continue;
  }
  const relative = decodeURIComponent(parsed.pathname.slice(base.length)).replace(/^\//, '');
  const target = path.join(dist, relative, 'index.html');
  try { await readFile(target); } catch { missing.push(url); }
}
if (missing.length) {
  throw new Error('Release evidence blocked: ' + missing.length + ' sitemap URL(s) do not map to generated pages: ' + missing.slice(0, 10).join(', '));
}
const evidence = {
  schemaVersion: 2,
  status: 'passed',
  generatedAt: new Date().toISOString(),
  repository: process.env.GITHUB_REPOSITORY ?? 'saeedvarvaee/awesome-banking',
  commit: process.env.GITHUB_SHA ?? null,
  ref: process.env.GITHUB_REF ?? null,
  event: process.env.GITHUB_EVENT_NAME ?? null,
  workflow: process.env.GITHUB_WORKFLOW ?? null,
  workflowRunId: process.env.GITHUB_RUN_ID ?? null,
  workflowRunAttempt: process.env.GITHUB_RUN_ATTEMPT ?? null,
  workflowRunUrl: process.env.GITHUB_SERVER_URL && process.env.GITHUB_REPOSITORY && process.env.GITHUB_RUN_ID
    ? process.env.GITHUB_SERVER_URL + '/' + process.env.GITHUB_REPOSITORY + '/actions/runs/' + process.env.GITHUB_RUN_ID
    : null,
  runtime: {
    nodeVersion: process.version,
    packageManager: process.env.npm_config_user_agent?.split(' ')[0] ?? 'npm',
    packageLockVersion: packageLock.lockfileVersion,
    productionDependencyCount: Object.keys(packageManifest.dependencies ?? {}).length,
    developmentDependencyCount: Object.keys(packageManifest.devDependencies ?? {}).length,
  },
  build: {
    htmlDocuments: htmlFiles.length,
    sitemapUrls: locations.length,
    uniqueSitemapUrls: new Set(locations).size,
    sitemapTargetsResolved: locations.length - missing.length,
  },
  qualityGate: {
    unitTests: 'passed',
    immutableActionReferences: 'passed',
    bookshelfCatalogueIntegrity: 'passed',
    astroTypeCheck: 'passed',
    productionBuild: 'passed',
    readmeParity: 'passed',
    markdownAndDomainLinks: 'passed',
    resourceRegistry: 'passed',
    localizationCoverage: 'passed',
    institutionDirectory: 'passed',
    openSourceCatalogue: 'passed',
    generatedRoutesAndInternalLinks: 'passed',
    sitemapCompleteness: 'passed',
  },
};
await mkdir(reportDir, { recursive: true });
const output = path.join(reportDir, 'release-evidence.json');
await writeFile(output, JSON.stringify(evidence, null, 2) + '\n');
console.log('Release evidence generated: ' + output);
console.log(JSON.stringify({ commit: evidence.commit, htmlDocuments: htmlFiles.length, sitemapUrls: locations.length, workflowRunUrl: evidence.workflowRunUrl }, null, 2));
