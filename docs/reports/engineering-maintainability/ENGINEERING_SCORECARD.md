# Engineering Scorecard

**Snapshot:** 2026-12-09  
**Main SHA:** `e6b8b52fa3c5621856fad4f3675dea19140bca2e`

## Scoring model

This scorecard rates evidence maturity, not aspiration. A 10/10 requires operational enforcement and repeated evidence. Documentation alone cannot earn full marks.

| Dimension | Score / 10 | Evidence | Gap preventing 10 |
|---|---:|---|---|
| Architecture clarity | 8.0 | Architecture/data docs, ADR 0001, static-first config | No automated dependency graph or complexity baseline |
| Type safety | 8.0 | Astro strict config, checkJs | Scripts excluded from TS compilation |
| Test design | 7.5 | Unit tests, data contracts, build and route validators | Coverage not measured; browser suite in transition |
| CI reliability | 7.0 | Reusable quality gate and exact-SHA successful runs | Browser-QA failures/in-progress runs and no consolidated runner |
| Security controls | 7.5 | CodeQL, Dependabot, npm audit, action pins, least privilege | Alert inventory and branch rules not verified |
| Dependency governance | 7.5 | Lockfile, npm ci, weekly Dependabot | No measured upgrade lead time or license inventory |
| Change management | 5.5 | PR template, documented lifecycle, active PR metadata | Independent approval and required checks enforcement not verified |
| PR coordination | 4.5 | 17 open PRs inventoried and conflict clusters mapped | Repeated overlapping PRs and many parallel branches |
| Release traceability | 7.5 | Pages deployment gated by quality gate; release evidence script | Post-deployment verification not confirmed as required |
| Ownership | 4.5 | Maintainer-led governance and project lead named | No CODEOWNERS observed; independent reviewer pool not evidenced |

**Indicative evidence-maturity average: 6.75/10.** This is an arithmetic summary of the ten displayed dimension scores, not an externally validated industry benchmark. It should not be presented as a certification.

## Operational baseline

- Open PRs: 17.
- Workflows in repository tree: 14.
- Existing architecture contract tests: 7.
- Successful Pages deployment observed for baseline SHA: yes.
- Successful CodeQL run observed for baseline SHA: yes.
- Browser QA for baseline SHA: in progress at snapshot.
- Browser QA on immediately preceding main SHA: failure observed.
- Code coverage: not measured.
- Dependency advisory count: not measured.
- PR review lead time: not measured.
- Merge conflict rate: not measured.
- Release failure rate: not measured.

## 10/10 exit criteria

A future 10/10 claim requires all of the following:

1. Architecture decisions and ownership are current and linked to source.
2. Stable module boundaries have automated contracts.
3. Type checks cover application and maintenance scripts.
4. Test coverage and test duration have reproducible baselines.
5. One browser suite covers all intended localized routes and viewports.
6. Required checks and independent review are enforced by repository rules.
7. No unresolved duplicate implementation clusters remain.
8. Dependency alerts, lockfile and license review are recorded.
9. Release records link exact commit, checks, artifact, deployment and live smoke result.
10. Metrics are collected over multiple releases and PR cycles.

## Decision

Current evidence supports a strong engineering foundation but not a 10/10 operational maturity claim. The highest-return work is PR consolidation, independent review enforcement, browser-QA stabilization and measurement of real delivery performance.
