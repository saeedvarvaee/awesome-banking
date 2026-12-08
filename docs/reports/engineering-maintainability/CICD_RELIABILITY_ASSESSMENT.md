# CI/CD Reliability Assessment

**Baseline:** `e6b8b52fa3c5621856fad4f3675dea19140bca2e`  
**Date:** 2026-12-09

## Existing workflow inventory

The inspected tree contains 14 workflow files:

- `ci.yml` — pull-request quality orchestration through reusable workflow.
- `quality-gate.yml` — reusable validation/build gate.
- `deploy.yml` — Pages deployment after the quality gate.
- `codeql.yml` — scheduled, push and PR CodeQL analysis.
- `engineering-contracts.yml` — architecture/delivery invariant tests.
- `community-contracts.yml` — community contracts.
- `editorial-review.yml` — editorial review automation.
- `generate-topic-locales.yml` — locale generation.
- `lighthouse.yml` and `lighthouse-performance.yml` — performance checks.
- `live-browser-qa.yml` — browser QA.
- `markdown-link-audit.yml` and `monitor-resources.yml` — link/resource monitoring.
- `validate-citation.yml` — citation metadata checks.

The reusable quality gate includes npm ci, npm audit, unit tests, pinned Actions checks, catalogue and governance validators, Astro checks, static build, route checks and release-evidence generation. Deployment is gated by this reusable workflow. This is a strong foundation.

## Observed exact-SHA evidence

For main SHA `e6b8b52fa3c5621856fad4f3675dea19140bca2e`, the latest observed workflow snapshot included:

| Workflow | Run | Observed state |
|---|---:|---|
| Verify and deploy GitHub Pages | 48165078705 | Completed successfully |
| CodeQL security analysis | 48165078693 | Completed successfully |
| Validate citation metadata | 48165078664 | Completed successfully |
| Audit external Markdown, book and data links | 48165078695 | Completed successfully |
| Full-route browser accessibility QA | 48165595898 | In progress at inspection |
| Lighthouse mobile performance baseline | 48165595672 | In progress at inspection |

These are timestamped observations, not a guarantee of current state after the audit. The successful deploy run proves the workflow completed; it does not independently prove every deployed route is healthy.

For the immediately preceding main SHA `6e04fd7a5734f47cb0e4032165cb82e1f648e323`, the full-route browser QA run 48163715857 failed while the Lighthouse performance run 48163715950 succeeded. A later PR run for `content/batch-02-domains-06-10-2026-12-09` also showed a browser-QA failure (run 48164494442) while the repository quality gate, CodeQL and citation validation succeeded. The failure must be diagnosed from its job logs before classification; this report does not infer a root cause.

## Reliability findings

| ID | Finding | Severity | Recommendation |
|---|---|---|---|
| CI-01 | Browser QA has overlapping implementations in open PRs | High | Consolidate to one runner and one canonical workflow |
| CI-02 | Browser workflow can fail while core quality gate succeeds | High | Keep browser QA as an independent required check after stabilizing it; investigate failures, do not mask them |
| CI-03 | Quality gate is extensive and largely serial | Medium | Measure step duration and failure frequency before splitting |
| CI-04 | Deployment success and post-deployment health are distinct | Medium | Add or retain a separately reported smoke check against published URLs |
| CI-05 | Engineering contracts workflow validates repository invariants | Positive | Expand only for stable, high-value contracts; avoid duplicating tests in multiple workflows |
| CI-06 | Required-check and branch protection state not verified | High | Inspect rulesets and perform a test PR to confirm enforcement |

## Testing pyramid

1. Unit tests for deterministic parsing and utility behavior.
2. Data-contract tests for schemas, IDs, relationships and localization.
3. Astro type/check and static build.
4. Generated-output and route/link checks under the production base path.
5. Browser E2E and axe checks across locale direction and viewport classes.
6. Post-deployment smoke tests against the live Pages origin.

Do not run live external-service checks as a prerequisite for deterministic unit tests. Distinguish provider outage/rate limiting from local regression. Preserve logs and artifacts.

## CI hygiene

- Keep `permissions` least-privilege.
- Pin third-party Actions to full commit SHAs.
- Use `npm ci` with the committed lockfile.
- Set bounded timeouts and concurrency groups.
- Avoid duplicate installs and duplicate route scans.
- Do not use `continue-on-error` to hide required failures.
- Do not report skipped tests as passed.
- Use exact head SHA and run URL in PR review evidence.
