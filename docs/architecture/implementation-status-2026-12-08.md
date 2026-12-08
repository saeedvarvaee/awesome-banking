# Awesome Banking: Verified Implementation Baseline

**Snapshot date:** 2026-12-08  
**Base branch:** `main`  
**Base commit:** `d289f0c8bd2e02c242837713fda8c96e9a6ee6a5`  
**Purpose:** Separate shipped implementation from in-progress work and proposed capabilities.

This is a point-in-time engineering audit, not a certification of legal status, data accuracy, security, or production readiness.

## Executive status

The repository currently delivers a substantial static, multilingual banking knowledge platform. It is not yet a persistent multi-user banking community or a transactional institutional-management system.

| Product area | Verified implementation | Not established by current evidence |
|---|---|---|
| Knowledge Hub | Astro static pages, 35-domain taxonomy, typed resource registry, localized routes, research and catalogue pages, build-time validation | Complete human review of all translations, complete verification of every source, runtime editorial CMS |
| Research & Practice | Research and publication catalogue, research guide material, structured records and source-governance work in the repository | A peer-reviewed journal, formal research ethics board, active research teams or reproducible pipelines for every quantitative claim |
| Global Banking Directory | Structured country/institution data, institution-register index, generated directory routes and validation scripts | Exhaustive global coverage, continuous authoritative synchronization, verified ownership/partnership claims beyond recorded provenance |
| Global Banking Community | Seven-language public information page, topic taxonomy, proposed collaboration themes and explicit availability disclosures | Registration, authenticated profiles, member directory, private messaging, active groups, moderation queues, membership decisions or event registration |
| Global Banking Institute | Seven-language institutional information routes and proposed governance sections | Legal registration, accreditation, regulatory recognition, appointed committees, active chapters, approved institutional membership or formal partnerships |

## Verified technical baseline

- Frontend: Astro 7.4.14 with TypeScript.
- Rendering: static output; `astro.config.mjs` sets `output: 'static'`.
- Styling: Tailwind CSS v4 through Vite and project CSS.
- Runtime deployment: GitHub Pages under `/awesome-banking/`.
- Primary data: TypeScript registries under `src/data/`, including `knowledge.ts` and `global-banking-directory.ts`.
- Package management: npm with a committed lockfile and `npm ci` in CI.
- Backend: no production API service, transactional database, server-side identity service or backend deployment is evidenced by the inspected manifest and deployment workflow.
- Dependencies: Astro is the runtime dependency. The development dependency set includes `@axe-core/playwright` and `playwright-core`; their presence alone does not prove that every route is scanned in the required CI gate.
- The reusable quality gate runs Astro checks, data/catalogue/governance validations, static build checks, generated-route checks and the repository's HTML accessibility audit.
- `scripts/test-live-site.mjs` is a separate real-browser test using Playwright Core and axe. It obtains the published sitemap and can scan routes, but its presence and an npm script do not prove that it is a required check on every main deployment.

## CI and deployment evidence

For commit `d289f0c8bd2e02c242837713fda8c96e9a6ee6a5`, the GitHub Actions run lookup returned:

| Workflow | Observed state | Interpretation |
|---|---|---|
| Verify and deploy GitHub Pages | Completed successfully | Reusable quality gate and Pages deployment job both reported success |
| CodeQL security analysis | Completed successfully | CodeQL workflow reported success for this commit |
| Validate citation metadata | Completed successfully | Citation validation workflow reported success |
| Lighthouse pull-request audit | In progress at the time of inspection | No final Lighthouse result is claimed |

The successful Pages workflow is evidence that GitHub Actions published its verified artifact. It is not, by itself, an independent HTTP/browser verification of every public route. The live-site URL could not be independently retrieved through the available web inspection in this audit.

## Active pull-request reconciliation

**Snapshot captured:** 2026-12-08, after opening PRs #286–#289.  
**Main baseline:** `7d54aa6e313edeb190233db9ee75e0cccb87986c`.

### Current-main implementation candidates

- [PR #286 — research and Community contrast remediation](https://github.com/saeedvarvaee/awesome-banking/pull/286): based on the current main SHA. The first browser/axe run found five serious contrast violations on the Community secondary link in light sections. The branch now contains a context-specific dark-text correction and a fresh exact-head browser run is queued. The first exact-head Quality Gate, CodeQL and citation checks passed; the first Lighthouse run passed.
- [PR #287 — institutional relationship provenance](https://github.com/saeedvarvaee/awesome-banking/pull/287): based on the current main SHA. The exact-head Quality Gate, CodeQL, citation validation, Lighthouse and external-link audit passed. Full-route browser/axe QA remained in progress at the snapshot. Eleven central-bank/country associations are explicitly marked `needs-review`, not verified.
- [PR #288 — research/source-quality governance](https://github.com/saeedvarvaee/awesome-banking/pull/288): based on the current main SHA. The dedicated research-governance parity check, architecture contracts, CodeQL, citation validation, Lighthouse and external-link audit passed. The first reusable Quality Gate attempt encountered a transient `ETIMEDOUT` during artifact upload before Node/build checks ran. Only that failed job was re-run; its outcome was pending at this snapshot.
- [PR #289 — capability register and canonical locale validation](https://github.com/saeedvarvaee/awesome-banking/pull/289): based on the current main SHA. Citation validation passed. Architecture, CodeQL, Lighthouse, external-link, browser and reusable quality checks were queued at the snapshot. This PR centralizes locale enumeration on `src/data/locales.ts` and adds route and capability-status validation.

No candidate is merged or deployed by this audit. A successful individual job is not a substitute for the complete required check set.

### Older and overlapping open candidates

- [PR #271](https://github.com/saeedvarvaee/awesome-banking/pull/271) is a localized-search change with an older base commit (`d9f0dbb...`). Its scope is narrower and separate, but it must be retested against current main before merge.
- [PR #263](https://github.com/saeedvarvaee/awesome-banking/pull/263) is an older full-route browser remediation candidate. It has a non-mergeable state and overlaps browser-test, workflow and global-style files. Do not merge it as a batch.
- [PR #262](https://github.com/saeedvarvaee/awesome-banking/pull/262) is the older research-governance candidate. Its content and CI changes were reconstructed on current main in PR #288. Treat #288 as the current integration candidate; do not merge #262 in parallel.
- [PR #258](https://github.com/saeedvarvaee/awesome-banking/pull/258), [PR #254](https://github.com/saeedvarvaee/awesome-banking/pull/254) and [PR #250](https://github.com/saeedvarvaee/awesome-banking/pull/250) overlap on broad link remediation, quality workflows, knowledge documents and browser tests. They have stale base commits and non-mergeable states. Reconcile their individual verified content changes against current source files before any replacement PR.
- [PR #257](https://github.com/saeedvarvaee/awesome-banking/pull/257), [PR #251](https://github.com/saeedvarvaee/awesome-banking/pull/251) and [PR #246](https://github.com/saeedvarvaee/awesome-banking/pull/246) overlap on book metadata, rights governance, package scripts and quality workflows. Select one canonical implementation after comparing exact patches and current catalogue schema.
- [PR #256](https://github.com/saeedvarvaee/awesome-banking/pull/256) and [PR #252](https://github.com/saeedvarvaee/awesome-banking/pull/252) overlap on careers, topic localization, package scripts and shared knowledge data. They are stale and non-mergeable; do not merge both.
- [PR #197](https://github.com/saeedvarvaee/awesome-banking/pull/197), [PR #190](https://github.com/saeedvarvaee/awesome-banking/pull/190) and [PR #184](https://github.com/saeedvarvaee/awesome-banking/pull/184) are older accessibility/careers/browser candidates with overlapping files and require patch-level reconciliation, not bulk merging.

### Reconciliation rule

Only the current-main candidates #286–#289 are being actively advanced in this workstream. Older PRs remain open and untouched pending patch review. No stale PR was force-pushed, closed, retargeted or merged. After a current-main candidate is merged, re-evaluate the remaining candidates against the new main SHA and rerun their required workflows.

## Material gaps against the Master Engineering Transformation

### P0 — Production truth and quality gates

1. Wire the existing full-route Playwright/axe test into a deterministic CI path, preferably after Pages deployment for live verification and against PR build artifacts for pre-merge regression. The test must fail on critical/serious findings and publish its report.
2. Keep Lighthouse results separate from axe results and distinguish lab data from field Core Web Vitals.
3. Add an explicit post-deployment smoke-test result for representative routes in all seven locales.
4. Reconcile overlapping PRs before integrating their changes.

### P1 — Architecture and operations

1. The public frontend is static. A backend cannot be deployed to GitHub Pages; it needs a separate runtime and deployment target.
2. No database, migrations, API contract, authentication provider, email sender, object storage, monitoring, backup or incident process is evidenced as configured for production.
3. Define an accountable operator, data classification, privacy jurisdiction, retention, deletion/export, hosting region, recovery objectives and support model before accepting member data.
4. Evaluate Discourse, Zulip and CiviCRM against concrete workflows and operating constraints before building custom community or CRM functionality.

### P2 — Knowledge, directory and internationalization

1. Keep resource provenance, editorial review, URL reachability, content accuracy and translation review as separate states.
2. Continue the seven-locale native-speaker review; generated translation keys or machine-produced labels are not human editorial approval.
3. Keep directory coverage explicitly bounded by verified sources and preserve temporal changes.
4. Build quality dashboards from actual registry and audit outputs, not hand-entered headline metrics.

## Immediate implementation sequence

1. Finish reconciliation of the active content, accessibility, research-governance and dependency PRs against the recorded main SHA.
2. Make the browser/axe suite a required quality control and produce durable artifacts.
3. Correct any documentation drift between package scripts, installed dependencies and workflows.
4. Complete and publish the knowledge and directory governance baselines.
5. Approve the backend operating model before implementing persistent identity or member workflows.
6. Build a separately deployable modular monolith only after the required operational gates are satisfied.

## Evidence links

- [Main commit](https://github.com/saeedvarvaee/awesome-banking/commit/d289f0c8bd2e02c242837713fda8c96e9a6ee6a5)
- [Package manifest](https://github.com/saeedvarvaee/awesome-banking/blob/main/package.json)
- [Astro configuration](https://github.com/saeedvarvaee/awesome-banking/blob/main/astro.config.mjs)
- [Reusable quality gate](https://github.com/saeedvarvaee/awesome-banking/blob/main/.github/workflows/quality-gate.yml)
- [Pages deployment workflow](https://github.com/saeedvarvaee/awesome-banking/blob/main/.github/workflows/deploy.yml)
- [Community route](https://github.com/saeedvarvaee/awesome-banking/blob/main/src/pages/%5Blocale%5D/community/index.astro)
- [Institute route](https://github.com/saeedvarvaee/awesome-banking/blob/main/src/pages/%5Blocale%5D/institute/index.astro)
- [Live browser test](https://github.com/saeedvarvaee/awesome-banking/blob/main/scripts/test-live-site.mjs)

## Status vocabulary

- **Implemented:** source code exists in the inspected branch.
- **CI-validated:** a named automated check passed for a specific commit or PR.
- **Deployed:** a deployment workflow completed successfully.
- **Live-verified:** an external request or browser test confirmed the deployed behavior.
- **Proposed:** documented intent without operational implementation.
- **Not configured:** required external service or production setting is not evidenced.

These states must not be collapsed into a single "complete" label.
