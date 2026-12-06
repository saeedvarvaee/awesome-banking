# Engineering Quality Scorecard

**Snapshot:** 2026-12-07  
**Baseline SHA:** `c8c85aa169ed921fec8ce6c0b3c61e2f263e0427`  
**Status:** provisional evidence-based baseline, not a certification

## Weighted baseline

| Dimension | Weight | Baseline points | Evidence and limitation |
|---|---:|---:|---|
| Architecture and maintainability | 15 | 12 | Static Astro architecture, explicit base path, typed data modules; full source review not completed |
| TypeScript and code quality | 12 | 8 | Strict Astro TypeScript configuration and Astro check in CI; scripts are excluded from tsconfig and no repository-wide lint gate is declared |
| Data architecture and integrity | 12 | 10 | Canonical taxonomy and extensive catalogue/localization validators; editorial truth and legal rights still require human review |
| Testing and regression quality | 15 | 9 | Unit and generated-site checks exist; baseline main does not declare Playwright E2E; PR #258 browser suite failed with 14 contrast findings |
| CI/CD reliability | 12 | 10 | Reusable quality gate, explicit deployment dependency and successful Pages run; specialized link/monitor checks have failures |
| Security and dependencies | 12 | 9 | CodeQL, Dependabot and immutable-action checks exist; this is not a penetration test or full dependency-license review |
| Performance and build efficiency | 8 | 5 | Lighthouse reports are generated; baseline mobile Lighthouse assertions failed and require report-led tuning |
| Accessibility and compatibility | 6 | 3 | Static accessibility checks exist; browser axe run on PR #258 found 14 contrast failures; browser matrix not fully verified |
| Documentation and developer experience | 5 | 3 | Contribution/security/governance documentation exists; architecture/testing/automation docs were missing at baseline |
| Monitoring and maintenance automation | 3 | 2 | Link and repository-health monitors exist; rate-limit handling and link remediation remain active |
| **Total** | **100** | **71** | **Provisional baseline: 7.1/10** |

## Interpretation

The score reflects the repository configuration and observed CI evidence at one commit. It is intentionally not a score for the overall quality of banking content or the website's visual design. The score cannot override failed critical gates.

## Critical gates

The baseline cannot be called release-clean while confirmed broken links, unresolved serious accessibility findings, or misleading monitoring failures remain. A successful Pages deployment does not cancel those failures.

## Re-scoring requirements

Recalculate only after:

1. A fresh quality-gate run on the final candidate SHA.
2. A full-route browser and axe run on that same SHA.
3. A fresh external-link audit with transient and inconclusive outcomes separated.
4. Review of Lighthouse reports, not just summary scores.
5. A post-deployment smoke test of representative routes under `/awesome-banking/`.
6. A review of security workflow results and the exact source SHA.

Do not award points for a planned feature or a documentation claim without implementation evidence.
