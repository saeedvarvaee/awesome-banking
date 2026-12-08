# Technical Debt Register

**Baseline:** `e6b8b52fa3c5621856fad4f3675dea19140bca2e`  
**Date:** 2026-12-09  
**Scoring:** P0 critical, P1 high, P2 medium, P3 low. Effort is a planning estimate, not measured elapsed time.

| ID | Priority | Location | Debt / root cause | Impact | Dependencies | Effort | Recommended resolution | Verification |
|---|---|---|---|---|---|---|---|---|
| TD-01 | P1 | Open PRs #184, #197, #250, #258, #263; `.github/workflows/live-browser-qa.yml`, `scripts/test-live-site.mjs` | Competing browser/axe implementations grew through parallel remediation branches | Duplicate checks, contradictory fixes, merge conflicts and uncertain accepted baseline | PR ownership and route coverage comparison | 1–3 days | Select one implementation, cherry-pick only unique fixes after review, close/rebase duplicates only by their owners | One maintained workflow, one runner, all required route/locale/viewports passing on exact SHA |
| TD-02 | P1 | `main` repository settings | Branch protection / required review enforcement not established by this audit | Direct or unreviewed changes may bypass documented lifecycle | Repository admin access and qualified reviewer availability | 1–2 hours | Inspect settings; require PR, required checks and at least one independent approval where feasible | Settings screenshot/API evidence and a test PR showing merge blocked until requirements pass |
| TD-03 | P1 | Branch inventory and open PR queue | Many stale and duplicated branches; several PRs touch the same broad files | Coordination overhead, integration drift, repeated work | PR reconciliation | 1–2 days | Assign an owner and disposition to each branch; archive only after owner confirmation | No duplicate active implementation; all open work has status, owner and next action |
| TD-04 | P2 | `scripts/**`, `tsconfig.json` | Scripts are excluded from TypeScript compiler checks | Type errors in scripts may escape compile-time detection | Node ESM constraints and TS project design | 0.5–1.5 days | Introduce a separate script tsconfig or targeted JSDoc checks only if useful | Script type-check passes without changing runtime behavior |
| TD-05 | P2 | `.github/workflows/quality-gate.yml` | Large serial gate couples many independent validations | Slower feedback and harder failure isolation | Runtime measurements and stable test boundaries | 1–2 days | Measure job timings first; split only independent, expensive groups into parallel jobs with artifacts | Same assertions, shorter measured feedback time, no duplicated installs |
| TD-06 | P2 | `docs/architecture/*`, `docs/testing/*`, `docs/security/*` | Some snapshots carry older SHAs and time-specific statements | Readers may mistake historical evidence for current state | Snapshot convention | 2–4 hours | Keep historical reports immutable; add dated superseding reports and explicit current-baseline index | Each snapshot states SHA, date, evidence class and supersession status |
| TD-07 | P2 | `package.json`, `package-lock.json`, Dependabot PRs | Dependency update groups can combine unrelated changes | Larger rollback and compatibility surface | Dependency review policy | 0.5–1 day | Keep grouped updates only where compatibility is validated; split security-critical or major updates | Lockfile diff, audit, build, tests and clear upgrade rationale |
| TD-08 | P3 | Engineering metrics | No reproducible baseline for coverage, complexity, duplication or review lead time | Prioritization becomes subjective | CI artifact and PR metadata collection | 1–2 days | Add low-maintenance periodic metrics only after agreeing definitions | Metrics have source, formula, time window and missing-data handling |

## Prioritization notes

TD-01 and TD-03 are the most immediate maintainability threats because they create repeated integration failures across the same shared files. TD-02 is a control-plane risk and should be checked by a repository administrator. TD-04 through TD-08 are improvements, not reasons for a broad rewrite.

No debt item is marked resolved by this report. Closure requires the verification evidence in the final column.
