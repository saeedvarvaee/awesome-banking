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

The following workstreams were observed open during the audit. Their existence is not evidence of merge or deployment.

- [PR #271 — localized search results and Phase 01 audit](https://github.com/saeedvarvaee/awesome-banking/pull/271): changes the localized search page and adds the Phase 01 audit. Its scope is distinct from backend implementation.
- [PR #262 — research and source-quality governance](https://github.com/saeedvarvaee/awesome-banking/pull/262): adds research policy, source directories, coverage reports and a dedicated validator/workflow.
- [PR #263 — full-route browser and axe remediation](https://github.com/saeedvarvaee/awesome-banking/pull/263): adds a live browser QA workflow and updates overlapping page/style files. It is not part of the inspected main commit.
- [PR #269 — GitHub Actions dependency updates](https://github.com/saeedvarvaee/awesome-banking/pull/269): changes the topic-locales and Lighthouse workflow files.
- [PR #258 — consolidated release-readiness candidate](https://github.com/saeedvarvaee/awesome-banking/pull/258), [PR #250](https://github.com/saeedvarvaee/awesome-banking/pull/250), [PR #254](https://github.com/saeedvarvaee/awesome-banking/pull/254), [PR #197](https://github.com/saeedvarvaee/awesome-banking/pull/197) and [PR #184](https://github.com/saeedvarvaee/awesome-banking/pull/184) contain overlapping link, browser-QA, content and style workstreams. Changed-file inspection confirms overlap in `scripts/test-live-site.mjs`, `.github/workflows/live-browser-qa.yml`, `src/styles/global.css` and several localized routes. They must be reconciled against the current main commit, not merged as a batch.
- [PR #257](https://github.com/saeedvarvaee/awesome-banking/pull/257), [PR #251](https://github.com/saeedvarvaee/awesome-banking/pull/251) and [PR #246](https://github.com/saeedvarvaee/awesome-banking/pull/246) share book-governance files and require one canonical implementation decision before integration.
- [PR #256](https://github.com/saeedvarvaee/awesome-banking/pull/256), [PR #252](https://github.com/saeedvarvaee/awesome-banking/pull/252), [PR #206](https://github.com/saeedvarvaee/awesome-banking/pull/206) and [PR #190](https://github.com/saeedvarvaee/awesome-banking/pull/190) overlap on careers, topic localization, category guides and validation.

No open pull request was merged, closed, force-pushed or retargeted as part of this audit.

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
