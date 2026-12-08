# Master Platform Transformation — Execution Baseline

**Snapshot date:** 2026-12-09  
**Repository:** `saeedvarvaee/awesome-banking`  
**Base branch:** `main`  
**Base commit:** `1feda874280d92dc03914edf8fda11a55f0f3a5a`  
**Execution branch:** `engineering/master-platform-transformation-2026-12-09`  
**Status:** Phase 0 baseline established; implementation work is gated by evidence and regression checks.

This document is the current execution register for the repository-wide platform transformation. It supplements, rather than replaces, the dated audits and architecture documents. Historical snapshots remain immutable.

## 1. Verified starting point

The current repository is an existing static-first Astro platform. The transformation must extend its real architecture, not replace it with a parallel application.

| Concern | Evidence-backed current state |
|---|---|
| Application framework | Astro 7.4.14 |
| Language | TypeScript 5.9.3 |
| Styling | Tailwind CSS 4.3.5 via Vite plus project CSS |
| Runtime | Node.js >=22.23.4; npm lockfile |
| Rendering | Astro static output |
| Production host | GitHub Pages |
| Production base path | `/awesome-banking` |
| Canonical taxonomy | `src/data/knowledge.ts` |
| Locale registry | `src/data/locales.ts` |
| Editorial domain sources | `docs/domains/` |
| Browser QA | Playwright Core + axe Playwright integration and `scripts/test-live-site.mjs` |
| Automation | 14 workflows under `.github/workflows/` |
| Backend/database | No production backend or server-side database in the checked-in deployment architecture |

The repository contains 35 numbered domain documents and seven configured locales: `en`, `fa`, `ar`, `zh-cn`, `es`, `hi`, and `fr`. Persian and Arabic are configured RTL.

The current locale registry and translation-governance policy distinguish machine-generated translations from human-reviewed translations. The existence of localized routes is not evidence that all editorial content has passed native-speaker or specialist review.

## 2. Evidence corrections and audit reconciliation

This snapshot takes precedence over older statements when the checked-in `main` source has since changed.

1. Browser automation is already present in the current package manifest: `@axe-core/playwright`, `playwright-core`, `test:browser`, and the `.github/workflows/live-browser-qa.yml` workflow. An older Phase 01 audit statement that Playwright was not declared is stale relative to this base commit.
2. The browser workflow is configured to run for pull requests, manual dispatches, and after successful Pages deployment. Its existence does not establish that its latest run passed or that all manual accessibility criteria are satisfied.
3. The current deployment workflow and Astro configuration establish static GitHub Pages output under `/awesome-banking/`. This is the production invariant.
4. Three.js, D3.js and React are not current direct dependencies in the inspected package manifest. They are candidate tools, not acceptance requirements to install without a validated use case.
5. Python is used by at least one repository script, but a dedicated, reproducible Python engineering toolchain is not yet established by the inspected package and repository structure.
6. Existing architecture, data, localization, security and product-capability documents already cover substantial ground. New work must extend those sources and avoid duplicating them.

## 3. Non-negotiable invariants

- Preserve all 35 canonical domain IDs and existing public routes.
- Preserve all seven locale codes and the canonical locale registry.
- Keep `src/data/knowledge.ts` as the canonical taxonomy/resource registry unless a reviewed migration proves otherwise.
- Keep editorial source documents and generated localization data distinct and traceable.
- Preserve the GitHub Pages project base path in every generated internal URL.
- Keep the public platform static-first, with no required backend, database, authentication service, paid API or paid hosting.
- Do not silently rewrite, delete or downgrade content to satisfy checks.
- Do not treat HTTP reachability, machine translation, automated accessibility scans or a green build as proof of editorial correctness or full WCAG conformance.
- Do not merge unrelated open pull requests or resolve conflicts without inspecting both sides.
- Do not claim a capability is implemented, deployed or live-verified without corresponding evidence.

## 4. Execution workstreams

### W0 — Repository safety and change control
- Reconcile open pull requests against the current `main` SHA.
- Identify overlapping file ownership and stale base branches.
- Keep each implementation batch focused and independently reviewable.
- Preserve user work and use feature branches; no force pushes or history rewrites.

**Exit gate:** each candidate PR has a current base, known changed-file scope, conflict status and required checks.

### W1 — Architecture and data contracts
- Map actual Astro routes, layouts, components, content sources and generated artifacts.
- Document data ownership and dependency direction.
- Audit canonical taxonomy consumers before changing any schema.
- Add ADRs only for decisions with material cross-cutting consequences.

**Exit gate:** every canonical data source has one documented owner and every proposed schema change has a consumer/migration analysis.

### W2 — Domain integrity and content quality
- Reconcile the 35 domain documents with canonical taxonomy, README indexes and generated routes.
- Validate links, references, duplicate records and domain relationships as separate checks.
- Preserve the domain's actual scope and existing intellectual content.
- Report missing or weak evidence; never invent replacement references.

**Exit gate:** all 35 domain IDs are accounted for, with source-to-route traceability and explicit exceptions.

### W3 — Localization integrity
- Derive locale lists from `src/data/locales.ts`.
- Validate routes, metadata, language tags, direction, navigation and language-switch destinations.
- Measure translation coverage by content type and translation provenance.
- Keep machine-generated translations visibly disclosed until qualified review is recorded.

**Exit gate:** a reproducible 35 × 7 coverage matrix exists, and missing translations are reported rather than silently replaced.

### W4 — Design system and experience
- Audit shared components and existing styles before changing them.
- Consolidate tokens and shared interaction patterns where duplication is demonstrated.
- Test responsive navigation, search, domain discovery and content reading flows.
- Prefer semantic HTML, keyboard support and reduced-motion behavior.

**Exit gate:** changes are validated at representative viewports and locales, with no regressions in existing routes.

### W5 — Interactive and analytical modules
- Keep content pages Astro-first.
- Introduce React only for a demonstrably complex interactive island.
- Use D3 for data relationships that need custom graph/flow interaction; use simpler native SVG/CSS for static diagrams.
- Use Three.js only for a meaningful 3D educational model with a non-WebGL fallback.
- Establish Python scripts as reproducible offline tooling only where analytical or data-processing value is demonstrated.
- Label simulated and illustrative data explicitly.

**Exit gate:** every added runtime dependency has a documented use case, license, bundle/runtime impact, fallback and test.

### W6 — Reliability, security and release
- Run the existing quality gates before adding new ones.
- Keep browser QA and Lighthouse evidence separate from static source checks.
- Review workflow permissions, action pinning, dependency audit and artifact provenance.
- Verify the exact deployed commit and independently test live routes after deployment.

**Exit gate:** required CI checks pass on the proposed commit, Pages deployment succeeds, and live verification is tied to the same SHA.

## 5. Baseline acceptance ledger

| Acceptance area | Baseline status | Required evidence before completion |
|---|---|---|
| Astro static core | Implemented | Build and deployment checks |
| TypeScript | Implemented | Type/Astro diagnostics |
| GitHub Pages | Configured and previously deployed | Successful deployment for target SHA and live HTTP checks |
| 35 domains | Source inventory present | Taxonomy/document/route reconciliation |
| Seven locales | Locale registry present | Route, metadata and coverage matrix |
| Translation quality | Mixed; machine-generated records disclosed | Human review evidence by content and locale |
| React | Not installed as a direct dependency | Approved use case and tested island, or documented exclusion |
| Three.js | Not installed as a direct dependency | Approved 3D use case, fallback and performance evidence, or documented exclusion |
| D3.js | Not installed as a direct dependency | Approved data-visualization use case and accessibility alternative, or documented exclusion |
| Python | Partial script usage | Reproducible environment, tests and documented inputs/outputs |
| Search | Existing implementation | Behavior tests for locale, normalization, filters and keyboard use |
| Accessibility | Static checks and browser QA infrastructure exist | Latest passing browser evidence plus manual review record |
| Performance | Lighthouse workflows exist | Comparable measured baseline and post-change results |
| Security | Existing CodeQL/dependency/workflow controls | Current scan evidence and reviewed findings |
| Backend/database | Explicitly out of scope | Confirmed absence from production path |

## 6. Current known risks

- Multiple open pull requests contain overlapping work and several were created against earlier base commits. They must be reconciled before merging.
- A successful deployment workflow does not independently prove every live route renders correctly.
- Machine-generated locale data is not equivalent to professional translation.
- Resource-link availability does not prove authority, accuracy, currentness, licensing or editorial relevance.
- The large canonical resource registry makes schema changes high-risk; all consumers and validators must be inventoried first.
- Adding React, Three.js or D3.js indiscriminately would increase dependency and maintenance cost without necessarily improving the platform.

## 7. Execution protocol

For every implementation batch:

1. Record the base commit and exact files in scope.
2. Inspect current source and all affected consumers.
3. Make the smallest coherent change.
4. Add or update a regression test for the changed contract.
5. Run relevant checks and record exact command outcomes.
6. Inspect the diff for unrelated edits, generated-file drift and accidental content loss.
7. Open a PR with evidence, limitations and rollback notes.
8. Do not merge or deploy until required checks and review conditions are satisfied.

## 8. Immediate next engineering actions

1. Reconcile the open PR set against base commit `1feda874280d92dc03914edf8fda11a55f0f3a5a`, prioritizing overlapping accessibility, localization and audit changes.
2. Produce a machine-generated source-to-route inventory for all 35 domains and seven locales using existing registries and validators.
3. Reconcile dated audit statements with current source so that the engineering record does not contradict the code.
4. Establish a reproducible local/CI validation run and capture the exact failing checks before changing implementation.
5. Select the first implementation batch from verified defects, not from the aspirational technology list.


## 9. Open pull-request overlap analysis — 2026-12-09

A filename-level review was performed for the 17 open pull requests visible at the time of this snapshot.

- 17 open PRs reviewed.
- 398 changed-file occurrences across those PRs.
- 132 distinct file paths.
- 81 paths are modified by more than one open PR.
- 347 changed-file occurrences belong to those overlapping paths.

These figures measure changed-file overlap, not line-level merge conflicts. They demonstrate that merging broad PRs independently would carry substantial regression and overwrite risk.

### Main overlap clusters

| Workstream | PRs | Shared high-risk files |
|---|---|---|
| Browser accessibility | #263, #258, #250, #206, #197, #184 | `.github/workflows/live-browser-qa.yml`, `scripts/test-live-site.mjs`, `src/pages/[locale]/knowledge/[slug].astro`, `src/styles/global.css` |
| Release and external-link remediation | #258, #254, #250, #206 | `.github/workflows/markdown-link-audit.yml`, `.github/workflows/monitor-resources.yml`, README and many domain documents |
| Careers and localization | #258, #256, #252, #206, #190 | `src/data/knowledge.ts`, `src/data/category-guides.ts`, `src/data/resource-locales.ts`, `src/data/topic-locales.generated.json`, career domain and guide |
| Book metadata governance | #258, #257, #251, #246 | `package.json`, `.github/workflows/quality-gate.yml`, bookshelf governance documents and checker |
| Search localization | #271 | `src/pages/[locale]/search/index.astro` and its audit document; no filename overlap with the other 16 PRs in this snapshot |

### Highest-concentration paths

- `package.json`: 10 PRs.
- `.github/workflows/quality-gate.yml`: 9 PRs.
- `src/pages/[locale]/datasets/index.astro`: 7 PRs.
- `src/pages/[locale]/institution-registers/index.astro`: 7 PRs.
- Browser QA workflow, browser test script, knowledge domain route, books route and global stylesheet: 6 PRs each.

### Reconciliation decision

Do not merge PRs #258, #250, #206 or other broad overlapping branches as independent releases. Do not close or discard them merely because they overlap. For each cluster:

1. Compare the PR's base SHA with current `main`.
2. Read the full patch and review comments.
3. Identify the latest valid implementation of each file-level change.
4. Rebase or reconstruct one focused integration branch from current `main`.
5. Run the exact relevant quality gates and browser checks.
6. Close superseded PRs only after their non-duplicated work has been accounted for.

PR #271 is a smaller, distinct search-localization change by changed-file inventory, but its behavior and base-branch freshness still require review before merge.



## 10. Execution update — 2026-12-09, after PR #313 merge

The baseline branch was merged into `main` as PR #313. The resulting current main commit at the start of the next engineering batch is:

- Main SHA: `fab1fc75b16940734212d41487ad602b5a1da0b6`
- Merge commit message: `docs(architecture): establish master platform transformation execution baseline (#313)`
- PR #313: merged.
- Repository quality gate on the PR head `cc7f3d379a3e97e8a4dd4c2981a9d0208fb214ed`: passed.
- Architecture contracts on that PR head: passed.
- Citation validation and CodeQL on that PR head: passed.
- Browser accessibility, Lighthouse and external-link audits were still running in the observed snapshot; no pass is inferred for those checks.

### Current open-PR freshness

A fresh metadata read of the 17 open PRs found that none uses the current main SHA `fab1fc75b16940734212d41487ad602b5a1da0b6` as its base SHA. Their base commits range from `2eda9b8d821e686d7ed29b31257ed3e8aaf7a47c` through `d9f0dbb27a9752514f3baf113f989fd94ecd374e`. Treat all 17 as requiring a current-main reconciliation check before merge; a different base SHA alone does not prove a code conflict.

PR #271 received an additional focused comparison: its only application-code change, `src/pages/[locale]/search/index.astro`, is byte-for-byte identical to the current main version. Its audit document remains a separate contribution and has not been declared redundant or discarded. This is a concrete example of why PR reconciliation must compare current file content and preserve useful documentation rather than simply close stale branches.

### New evidence batch

PR #314 is based directly on the current main SHA above. It extends the existing post-build `test:site` validator to emit one record per canonical domain/locale route and archives the result as a 90-day workflow artifact.

The report's expected matrix is 35 × 7 = 245. A combination is marked complete only when the generated route exists and the HTML language, direction, domain navigation, source-document marker, terminology section/row count and domain-specific filter are present. This is structural route evidence only; it does not certify translation accuracy, editorial completeness, accessibility conformance or live deployment.

### Updated execution order

1. Complete PR #314 CI and inspect the generated coverage artifact.
2. Reconcile the 17 older PRs against current main, beginning with their unique non-overlapping work and checking the full patch plus comments.
3. Rebuild accepted changes as small current-main integration branches; close superseded PRs only after preserving any unique content.
4. Use the resulting stable source to plan the next design-system and component-architecture batch.


---

**Evidence boundary:** This document records repository-source inspection and GitHub metadata at the stated base commit. It does not claim that a local production build, complete test suite, all browser journeys, manual accessibility review or independent live-site verification has been executed in this session.
