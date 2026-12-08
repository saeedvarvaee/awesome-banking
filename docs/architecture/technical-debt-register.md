# Technical Debt and Risk Register — V3.0

**Snapshot:** 2026-12-08  
**Baseline:** `d289f0c8bd2e02c242837713fda8c96e9a6ee6a5`  
**Owner:** Repository maintainers  
**Status vocabulary:** Open · In progress · Verified fixed · Deferred · Blocked

This register records evidenced risks and missing capabilities. Priority reflects user impact, correctness, security, accessibility and dependency order, not visual prominence.

## Priority 0 — release integrity

| ID | Finding | Evidence / impact | Required action | Status |
|---|---|---|---|---|
| TD-001 | Full-route browser QA result not yet final for baseline | Run 48072502807 was still running. The prior baseline run found seven serious Community contrast defects. | Read final run, inspect report artifact, fix root causes and rerun on exact main SHA. | In progress |
| TD-002 | Live deployment visual verification unavailable through current web reader | Deploy run 48072152756 succeeded, but the live origin could not be independently opened by the available reader. | Perform browser smoke check on representative routes/locales after deployment. | Blocked by browser access |
| TD-003 | Old PR branches overlap current main and are divergent | 18 open PRs; all compared heads diverged from the current baseline. Wholesale merges risk reverting current content and workflows. | Reconcile by patch-level extraction and close only after documenting supersession. | Open |

## Priority 1 — knowledge and data quality

| ID | Finding | Evidence / impact | Required action | Status |
|---|---|---|---|---|
| TD-004 | Translation review is incomplete | Generated locale metadata identifies machine translation and pending native-speaker review. | Preserve disclosure; establish human review ownership and record per-locale/per-content review state before changing labels. | Open |
| TD-005 | Resource URL reachability and claim verification are separate | Last documented monitor snapshot had 23 inconclusive outcomes; a reachable URL does not prove its content supports the associated claim. | Keep link monitor and editorial claim verification as separate controls; review consequential regulatory and institutional claims against primary sources. | Open |
| TD-006 | Research metadata is not yet a fully governed evidence graph | Existing source provenance and metadata validators cover important fields, but not every suggested V3.0 field or human editorial workflow. | Extend schemas incrementally where a concrete record use case exists; do not fabricate unavailable author, DOI, date, license or reviewer metadata. | Open |
| TD-007 | Search relevance has no version-controlled multilingual evaluation set | Current static search is client-side substring/AND matching; no precision/recall benchmark was found in the reviewed test contracts. | Create representative queries and expected results for seven locales before claiming search relevance improvements. | Open |
| TD-008 | Directory temporal relationships and source provenance need continued coverage review | Country/institution registries and validation exist; full effective-date/history coverage is not proven for every entity. | Audit field coverage; add temporal/provenance fields only when supported by primary-source evidence. | Open |

## Priority 1 — accessibility and performance

| ID | Finding | Evidence / impact | Required action | Status |
|---|---|---|---|---|
| TD-009 | Automated accessibility checks are not a full conformance audit | Playwright/axe and Lighthouse exist; manual keyboard, zoom/reflow, screen-reader and assistive-tech review are not evidenced in this work package. | Document manual test scope and results; keep WCAG 2.2 AA as target, not a certification claim. | Open |
| TD-010 | Performance field data is not established | Lighthouse is lab evidence; no verified real-user Core Web Vitals dataset was identified. | Report lab results separately; do not claim field LCP/INP/CLS without an appropriate data source. | Open |
| TD-011 | Performance budgets are not yet demonstrated as enforced per route | Lighthouse workflows and targets exist, but a full budget contract was not verified in the reviewed files. | Define route-specific asset budgets from current measurements and enforce only stable, justified thresholds. | Open |

## Priority 2 — architecture and operations

| ID | Finding | Evidence / impact | Required action | Status |
|---|---|---|---|---|
| TD-012 | Architecture and security documents contain older baseline SHAs | Existing architecture/security records refer to earlier commits. | Refresh snapshot metadata whenever material architecture/security reviews occur. | In progress |
| TD-013 | Open-source reference evaluation is not centralized | ADR 0001 documents static hosting; no current comparative evaluation for Discourse, Zulip, CiviCRM and Gatewaze was found. | Record repository state, licenses, fit, integration cost and rejection criteria. | In progress |
| TD-014 | No backend service objectives or restore drills exist | No production backend/database is deployed. | Keep SLO/RPO/RTO undefined until a real service and operating owner exist. | Deferred by architecture decision |
| TD-015 | Community and Institute workflows are documented but not operational | Static Pages cannot provide secure identity, persistent private data or administrative workflows. | Keep public maturity labels accurate; require threat model, privacy inventory, legal review, hosting/cost approval and ADR before backend work. | Deferred by architecture decision |
| TD-016 | API contract is not a current production deliverable | No deployed application API is part of the static public path. | Do not add OpenAPI or API runtime spec speculatively; establish a canonical contract when a backend/API is approved. | Deferred by architecture decision |
| TD-017 | Release evidence retention is finite | `docs/RELEASE_EVIDENCE.md` states workflow artifacts have a 90-day retention period. | Export evidence externally only if long-term audit retention is required and an owner approves the storage process. | Open |
| TD-018 | GitHub repository ruleset configuration cannot be changed through the current connector action set | Read access is available; no supported in-chat ruleset mutation action is exposed. | Maintain the desired-state file and identify exact owner action separately; do not claim the live ruleset was changed. | Blocked by tool capability |

## Resolved in the current baseline

| ID | Finding | Evidence | Status |
|---|---|---|---|
| TD-019 | Community light-surface gold text failed WCAG AA contrast | PR #284 changed the affected source color from `#98763A` to `#765B2E`; merged as baseline commit `d289f0c8bd2e02c242837713fda8c96e9a6ee6a5`. Full-route post-merge verification remained in progress at audit time. | Implemented; CI verification pending |
| TD-020 | No full-route Playwright/axe workflow was available in the earlier test-strategy snapshot | Current `.github/workflows/live-browser-qa.yml` and `npm run test:browser` exist. | Implemented; latest run pending |

## Register maintenance

Every status change must include a dated evidence link or commit. A finding may be closed only when its acceptance criteria are satisfied on a specific commit. Deferred work must retain its reason and re-entry condition.
