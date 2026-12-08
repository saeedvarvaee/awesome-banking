# Platform Transformation Roadmap — V3.0

**Snapshot:** 2026-12-08  
**Baseline:** `d289f0c8bd2e02c242837713fda8c96e9a6ee6a5`  
**Canonical product roadmap:** [Public roadmap](https://saeedvarvaee.github.io/awesome-banking/en/roadmap/)  
**Scope:** Engineering transformation across all five product layers. This document supplements, and does not replace, the product-experience roadmap.

## Delivery principles

- Preserve the current Knowledge Hub and its 35-domain taxonomy.
- Keep public read-only knowledge static-first.
- Use evidence-driven, independently reviewable work packages.
- Do not introduce a database, authentication provider, paid service or backend without an approved ADR and explicit operational ownership.
- Keep machine-generated translations visibly disclosed until human review.
- Treat successful build, CI, merge, deploy and production verification as separate states.
- Do not weaken tests or merge old branches wholesale to accelerate delivery.

## Phase status

| Phase | Scope | Current state | Exit evidence |
|---|---|---|---|
| 0 — Audit and architecture | Repository, product, CI, PR graph, architecture, risks and work packages | Partially completed; this audit and debt register establish the current snapshot | Current SHA, documented evidence, owner decisions and reconciled high-priority PRs |
| 1 — Knowledge and research quality | Taxonomy, metadata, provenance, citations, freshness, duplicate candidates, methodology and search | Existing substantial baseline; continued improvements required | Schema/validator tests, source-review records, multilingual search evaluation set |
| 2 — Directory and data infrastructure | Stable identifiers, entity relationships, country metadata, provenance and temporal history | Static registries and integrity checks implemented; completeness varies by entity | Data contract, source-backed records, duplicate/relationship/date validation |
| 3 — Internationalization | Seven locale registry, translation status, RTL/LTR, SEO, parity and reviewed content | Route/UI infrastructure implemented; human review remains pending | Seven-locale route tests, source fingerprints, native-speaker review records |
| 4 — Backend foundation | Identity, database, API, storage, threat model, deployment and recovery | Not started; intentionally gated | Approved infrastructure ADR, owner, cost, data inventory, threat model, deployment and backup plan |
| 5 — Community core | Accounts, profiles, membership, groups, discussions and moderation | Public static framework only | Real identity/backend, server-side authorization, audit trail, tested user workflows |
| 6 — Events and networking | Registration, capacity, attendance, certificates and connections | Documentation/proposal stage | Transactional backend, event owner, privacy controls and exercised workflow |
| 7 — Institute operations | Governance, committees, publications, institutional membership and transparency | Public documented framework | Verified legal status where claimed, appointed owners, document approvals and audit history |
| 8 — Frontend integration | Unified UX, search, accessible flows and cross-layer navigation | Existing static UI; iterative improvement | Route-level usability, keyboard, screen-reader, RTL/LTR and responsive evidence |
| 9 — Quality and production | CI, security, accessibility, performance, deployment, monitoring and release evidence | Many automated gates exist; browser and manual verification still required | Green exact-SHA checks, manual review, deployed smoke test and complete release evidence |
| 10 — Continuous improvement | Metrics, editorial review, dependency lifecycle and user feedback | Ongoing | Measured outcomes, review cadence and transparent changelog |

## Immediate work packages

### WP-001 — Close the accessibility release loop
1. Read the final result and artifact from browser QA run 48072502807.
2. If it fails, inspect the exact route, selector, viewport and axe violation.
3. Fix the source cause in a dedicated branch; never suppress axe rules.
4. Run full-route Playwright/axe and Lighthouse on the resulting exact SHA.
5. Confirm the Pages deploy and perform a browser smoke test where browser access is available.

### WP-002 — Port safe dependency pin updates
1. Compare PR #269 with current main.
2. Verify every target SHA and version against the official action release.
3. Port only the still-applicable workflow pin changes.
4. Run action-pin contracts, full quality gate and workflow checks.

### WP-003 — Correct localized resource search
1. Compare PR #271's search-page patch with current main.
2. Reuse canonical localized-resource helpers if the defect remains.
3. Preserve English fallback and canonical metadata.
4. Add locale-aware assertions to existing tests; avoid introducing duplicate localization registries.

### WP-004 — Reconcile historical PRs
Review each open PR by feature and file overlap. Port only validated, still-missing work. Close superseded PRs only after documenting the reason. Preserve branches and history.

## Backend decision gate

The current public deployment does not require private member accounts or transactional data. Backend work remains blocked until the owner approves:
- the real user workflow and data inventory,
- jurisdiction and privacy analysis,
- threat model and security ownership,
- hosting, monthly/annual cost and support responsibility,
- export and exit strategy,
- backup/restore and incident process,
- an architecture decision record.

Until then, public Community and Institute pages must remain honest static frameworks.

## Release gate

A phase is complete only when its baseline, scope, acceptance criteria, tests, documentation, localization impact, security/accessibility review, rollback plan, deployment evidence and deferred work are recorded. A merged PR is not production verification. A Pages deployment does not make backend workflows operational.
