# Software Engineering Baseline Audit

**Snapshot date:** 2026-12-07  
**Repository:** `saeedvarvaee/awesome-banking`  
**Baseline branch:** `main`  
**Baseline commit:** `c8c85aa169ed921fec8ce6c0b3c61e2f263e0427`  
**Scope:** repository engineering infrastructure only. This report does not certify content accuracy, native-speaker translation quality, legal rights, or live production behavior beyond the cited CI evidence.

## Executive finding

The repository already has a substantial static-site engineering foundation. It uses Astro with TypeScript, a GitHub Pages base path, a reusable CI quality gate, static-output checks, catalogue and localization validators, pinned GitHub Actions, CodeQL, Dependabot, and automated deployment gated by the reusable quality workflow.

The main engineering risk is not a missing framework or a need for migration. It is the gap between a broad existing validation system and the remaining failed external, browser-accessibility, and telemetry checks. The right response is targeted remediation and stronger regression contracts, not a rewrite.

## Verified baseline

| Area | Evidence at baseline | Assessment |
|---|---|---|
| Runtime | `package.json` declares Node `>=22.23.4`; `.nvmrc` supplies the CI runtime | Explicit runtime contract |
| Framework | Astro `7.4.14`; TypeScript `5.9.3` | Current stack is suitable for a static knowledge hub |
| Rendering | `astro.config.mjs`: static output, site `https://saeedvarvaee.github.io`, base `/awesome-banking`, trailing slash | GitHub Pages subpath is explicitly configured |
| Type checking | `npm run check` invokes Astro check; strict Astro TypeScript config is extended | Existing type-check gate |
| Unit tests | `npm run test:unit` runs Node's test runner over `scripts/lib/*.test.mjs` | Two test files are present in the baseline tree |
| Site checks | `npm run test:site` runs generated-site, accessibility and fragment-link checks | Static output receives targeted validation |
| Data checks | Dedicated scripts validate data, catalogues, domains, institutions, bookshelf and localization | Broad deterministic validation |
| CI | `.github/workflows/ci.yml` calls reusable `quality-gate.yml` for pull requests | Centralized PR quality gate |
| Deployment | `deploy.yml` requires the quality-gate job and only deploys on `main` | Deployment is gated |
| Security automation | CodeQL workflow, Dependabot configuration and immutable-action pin check exist | Useful baseline controls |
| Production deployment | GitHub Actions run `47707951524` for baseline SHA completed successfully | Pages deployment job succeeded for this revision |

## Confirmed failures and risks

### 1. External Markdown links

Run [47707951325](https://github.com/saeedvarvaee/awesome-banking/actions/runs/47707951325) failed its confirmed-broken-link gate. Its machine-readable summary reported:

- 3,280 reachable
- 113 confirmed broken
- 12 transient
- 432 inconclusive
- 2 requiring review

A failed link check does not justify deleting a resource automatically. Confirmed 404/410 results must be separated from transient, blocked, rate-limited and inconclusive outcomes. The current open release candidate PR #258 contains a separate link-remediation workstream. This audit does not duplicate or overwrite it.

### 2. Repository-health telemetry

Run [47707951309](https://github.com/saeedvarvaee/awesome-banking/actions/runs/47707951309) failed after GitHub returned HTTP 403 with an installation API rate-limit message. The link-health summary in that same run showed zero confirmed broken links in its own sampled set. This is a telemetry failure, not evidence that the monitored repositories are broken.

The monitor must preserve an explicit inconclusive/rate-limited state and avoid turning quota exhaustion into a false resource-health conclusion. PR #258 already carries a dedicated monitor correction; it remains independently reviewable.

### 3. Browser accessibility

Run [47710030187](https://github.com/saeedvarvaee/awesome-banking/actions/runs/47710030187), on the current-main release candidate PR #258, failed with 14 axe findings. The log identifies text color `#98763a` on white, with a measured contrast ratio of 4.21:1 against the 4.5:1 requirement. The findings repeat on localized glossary routes.

This is a confirmed, narrowly scoped contrast defect. It must be fixed in the relevant UI workstream and rechecked across all affected locales. This engineering-baseline change deliberately does not edit the same UI files as the active accessibility/release PRs.

### 4. Lighthouse assertions

The main-branch mobile Lighthouse run [47708233917](https://github.com/saeedvarvaee/awesome-banking/actions/runs/47708233917) completed with failure after running 21 reports. Logs show repeated diagnostic warnings for cache lifetime, render-blocking resources, unused CSS and network dependency-tree insights. These findings are lab diagnostics and should not be represented as field-user metrics.

The PR #258 Lighthouse run [47710030175](https://github.com/saeedvarvaee/awesome-banking/actions/runs/47710030175) also failed its configured assertions. The report artifacts should be reviewed before changing thresholds. Do not weaken thresholds merely to turn the workflow green.

## Architecture and scope observations

- The platform is static-first and built with Astro. No database or application server is required by the current architecture.
- The canonical taxonomy is read from `src/data/knowledge.ts`; the generated-site checker parses that source and validates localized domain routes.
- Domain editorial material is stored under `docs/domains/`; route rendering joins the taxonomy, localized data and domain documents.
- Shared presentation is organized under `src/components/`, `src/layouts/` and `src/styles/`.
- Maintenance and validation automation is concentrated in `scripts/`.
- GitHub Actions orchestrates validation, security analysis, resource monitoring, Lighthouse and Pages deployment.

These observations are based on repository configuration and targeted source inspection, not a line-by-line manual review of every source file.

## Change-control boundaries

This engineering tranche is isolated on branch `engineering/architecture-quality-baseline-2026-12-07`, based on the exact baseline SHA above. It adds engineering documentation and an independent architecture-contract test. It does not merge, close, retarget, rebase or force-push any existing pull request. It does not alter the current UI, data catalogues, translations, book covers, resource URLs or deployment workflow.

## Baseline command record

The repository's GitHub Actions evidence was inspected. This execution did not run a local checkout, `npm ci`, Astro build, or local browser session. Therefore no local command is claimed as executed here. The exact CI evidence above is the basis for the findings.

## Prioritized backlog

| Priority | Work | Acceptance evidence |
|---|---|---|
| P0 | Preserve deployment gating and repository integrity | CI passes on exact candidate SHA; Pages deploy follows only after quality gate |
| P1 | Close the 113 confirmed broken Markdown links | Fresh link audit distinguishes confirmed failures from transient/inconclusive results |
| P1 | Fix 14 browser contrast findings | Full-route axe run passes on all affected locales and viewport classes |
| P1 | Make GitHub API rate-limit behavior non-fatal telemetry | Health monitor reports inconclusive and exits according to documented policy |
| P1 | Review Lighthouse reports and thresholds | Reports retained; thresholds remain evidence-based |
| P2 | Expand independent architecture and configuration regression tests | New architecture-contract workflow passes |
| P2 | Add focused tests for critical data transformations | Behavior tests cover normal, invalid and edge-case inputs |
| P2 | Keep architecture, testing and security documentation aligned with implementation | Docs reviewed alongside workflow/source changes |
| P3 | Consider a dedicated lint tool only if a concrete gap is demonstrated | Tool choice justified by measured findings and maintenance cost |

## Limitations

This snapshot is not a penetration test, full accessibility certification, native-speaker review, legal rights audit, full bibliographic verification, or complete manual review of all 300 Git tree entries. Production deployment success is evidenced by the named Actions run; it does not prove that every route and asset was manually browsed after deployment.
