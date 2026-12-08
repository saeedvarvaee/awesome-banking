# Maintainability Assessment

**Baseline:** `e6b8b52fa3c5621856fad4f3675dea19140bca2e`  
**Date:** 2026-12-09

## Assessment

The project has strong foundational maintainability controls for a small static-site repository. The dominant maintainability risk is coordination complexity: numerous open PRs and branches have accumulated around shared files and repeated remediation efforts. This creates a higher risk than the choice of Astro or TypeScript.

| Dimension | Evidence | Assessment | Remaining gap |
|---|---|---|---|
| Separation of concerns | Architecture and data architecture docs; clear src/data, components, pages, scripts and workflows | Strong | Validate dependency graph and avoid circular imports continuously |
| Type safety | Astro strict config, `checkJs: true` | Strong for Astro app | `scripts/**` excluded from TS project |
| Static generation | Explicit Astro static output and Pages base path | Strong | Keep base-path regression coverage |
| Data integrity | Numerous focused validators and unit tests | Strong but broad | Verify every validator's negative cases and non-destructive behavior |
| CI reuse | `ci.yml` calls reusable `quality-gate.yml` | Good | Large serial gate and broad responsibilities can increase feedback latency |
| Security | CodeQL, npm audit, Dependabot, action pin validator, least-privilege workflow permissions | Good | Open advisory count and branch-level policy not verified in this snapshot |
| Browser regression | Playwright/axe implementation exists in multiple open PRs | In transition | No single accepted, merged implementation evidenced on baseline |
| Change isolation | Dedicated branches exist | Weak | Many stale/overlapping branches and PRs |
| Ownership | Governance identifies project lead; no CODEOWNERS file appeared in inspected tree | Weak | Path ownership and independent review assignment not operationally explicit |
| Release traceability | Release evidence script and Pages artifact workflow exist | Good | Confirm every release record is generated for exact SHA and post-deploy smoke check is required |

## Maintainability anti-patterns to prevent

- Copying a workflow or test runner into a second PR instead of consolidating the existing implementation.
- Updating the same package manifest or lockfile from multiple independent branches.
- Adding duplicate validators for the same invariant.
- Encoding repository business logic in workflow YAML.
- Using a green check from a prior SHA as evidence for a new SHA.
- Treating file presence as proof of route coverage or production operation.
- Broad refactors that mix editorial data, UI and infrastructure in one PR.

## Current measured baseline

| Metric | Baseline |
|---|---:|
| Open PRs returned by GitHub API | 17 |
| Main SHA | `e6b8b52fa3c5621856fad4f3675dea19140bca2e` |
| Node engine minimum | `>=22.23.4` |
| Runtime dependencies | 1 |
| Development dependencies | 5 |
| Existing engineering architecture contract tests | 7 |
| Workflow files in repository tree | 14 |
| Main branch protection | Not verified by this audit |
| Open Dependabot alerts | Not measured |
| Unit test count | Not measured |
| Code coverage | Not measured |
| Duplication / complexity | Not measured |
| Median PR review time | Not measured |
| Merge conflict rate | Not measured |
| Mean time to recovery | Not measured |

The dependency counts refer to direct manifest entries, not transitive packages.

## Improvement priorities

1. Establish one owner and one integration path per shared workflow/manifest/route file.
2. Reduce the open-PR queue by reconciling duplicate efforts, not by force-closing or discarding them.
3. Make branch protection and required review policy verifiable.
4. Keep test layers distinct: static contract, unit, build, generated-output, browser and production smoke.
5. Track actual lead time, rework and release reliability only after collecting enough timestamped data.
