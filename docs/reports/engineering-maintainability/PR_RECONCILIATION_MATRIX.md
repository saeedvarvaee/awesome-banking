# Open Pull Request Reconciliation Matrix

**Snapshot date:** 2026-12-09  
**Main baseline:** `e6b8b52fa3c5621856fad4f3675dea19140bca2e`  
**Open PRs inspected:** 17

This matrix is based on GitHub's open-PR listing and changed-file lists. It is a path-overlap assessment, not a semantic review of every diff. No PR was changed by this workstream.

## PR inventory

| PR | Scope | Shared-file / overlap observation | Safe disposition |
|---:|---|---|---|
| #271 | Search localization and Phase 01 audit | Search route plus a unique audit report; limited overlap with other listed PRs | Review independently; ensure report baseline SHA is current |
| #263 | Full-route Playwright/axe QA | Overlaps #184, #197, #250, #258 on browser workflow/runner and shared UI | Preferred candidate for technical comparison, not pre-approved; reconcile unique fixes before choosing |
| #262 | Research/source-quality governance | Touches `ci.yml`; adds research workflow, docs and validator | Keep separate from browser and catalogue PRs; resolve CI workflow overlap deliberately |
| #258 | Release readiness, broad site and data work | Very broad 76-file change; overlaps #254, #250, #206 and book/career PRs; also browser workflows | Do not merge as a single unit without decomposition and dependency review |
| #257 | Book metadata governance | Same `quality-gate.yml`, `package.json`, governance docs as #251 and #246 | Consolidate into one canonical book-governance PR; compare commits and unique checks |
| #256 | Careers/localization rebuild | Overlaps #252, #190 and broad site PRs; same quality gate, package and locale/data files | Compare against #252 and #190; preserve unique validated changes only |
| #254 | External link remediation | Overlaps #258 and #250 on README, domain docs, link workflow and health scripts | Reconcile source data changes with the owning content workstream; do not mix engineering-only docs |
| #252 | Careers/localization rebuild | Near-duplicate file set with #256 and #190 | Compare with #256; select one implementation path after checking ancestry and diff |
| #251 | Book metadata governance | Same paths as #257 and #246 | Consolidate with #257; #246 is an earlier competing implementation |
| #250 | Accessibility and link repair | Overlaps #258, #254, #206 and browser QA PRs; wide UI and content footprint | Split accessibility runner/fixes from link/content remediation if needed |
| #246 | Book metadata governance | Same governance files, package and quality gate as #251/#257 | Treat as predecessor/duplicate candidate; do not discard without owner review |
| #225 | Lighthouse baseline | Touches Astro config, Lighthouse workflows, shared components and site checks | Review separately; ensure no conflict with deploy/base-path invariants |
| #206 | Open Banking and careers integration | Overlaps #258, #250 and #254 across domain docs, data, quality gate and UI | Decompose by unique scope; reconcile before integrating broad changes |
| #197 | Accessibility remediation | Overlaps #263, #184, #250, #258 on browser QA and shared components/styles | Compare fixes against #263 and keep one browser implementation |
| #190 | Careers directory | Overlaps #256/#252 on career data and localization; some overlap with #258 | Compare as candidate source for unique career records; avoid duplicate route/data implementations |
| #184 | Playwright/axe QA | Overlaps #263, #197, #250 and #258 on runner/workflow and route files | Treat as older browser-QA candidate; migrate unique tests only |
| #135 | Audit ledger and acceptance criteria | Adds audit/quality reports; no direct collision with this report folder | Keep as audit/governance ledger; align baseline references when next updated |

## Conflict clusters and integration order

### Cluster A — Browser QA
PRs #263, #258, #250, #197 and #184 share browser workflow/runner paths; #206 also touches the live-browser workflow. Compare route inventory, RTL coverage, viewport coverage, axe rules, failure artifacts, retry behavior and exact SHA evidence. Select one canonical runner. Port unique UI fixes separately. Run it on the final candidate SHA. Do not retain multiple workflows that scan the same route set without a clear reason.

### Cluster B — Book metadata governance
PRs #257, #251 and #246 modify the same governance documents, package scripts and quality gate. Compare ancestry and validator behavior. Select one authoritative implementation and preserve unique tests. Ensure the validator is non-destructive and distinguishes ISBN, edition, publisher, cover provenance and rights evidence.

### Cluster C — Careers/localization
PRs #256, #252 and #190 overlap on `quality-gate.yml`, `package.json`, career docs, locale data and generated translation files. Compare source data and generator output. Choose one source of truth and regenerate only through the declared generator. Avoid merging two generated JSON outputs blindly.

### Cluster D — External links and broad release
PRs #258, #254, #250 and #206 overlap across content, link scripts and workflows. These are broad mixed-scope PRs. Separate code/workflow changes from domain content where practical. Validate the final link remediation dataset and do not infer permanent failure from transient HTTP errors.

### Cluster E — CI orchestration
PRs #262, #257, #256, #258, #251, #250, #206, #190 and #246 touch the shared quality-gate or CI workflow. Workflow edits must be integrated sequentially and tested as a complete workflow, not merged from independent snapshots.

## Recommended sequence

1. Freeze creation of new duplicate browser-QA and book/career remediation branches.
2. Ask each PR owner to confirm intent and whether the branch remains active.
3. Compare each cluster against current `main`; identify unique commits and unique files.
4. Select one canonical PR per cluster; transfer unique changes with reviewed cherry-picks or manual conflict resolution.
5. Run the full quality gate and browser suite on the exact combined SHA.
6. Close or archive superseded PRs only with the relevant owner's explicit decision.
7. Update this matrix after every material merge.

## Scope of this workstream

The maintainability branch changes only files under `docs/reports/engineering-maintainability/`. None of the 17 inspected PR changed-file lists included those exact paths, so no exact-file collision was identified at snapshot time. PR #262 adds other files under `docs/reports/`, but not this dedicated subdirectory.
