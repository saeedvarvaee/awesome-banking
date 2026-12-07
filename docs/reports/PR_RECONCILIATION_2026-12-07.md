# Pull Request Reconciliation — 2026-12-07

**Snapshot:** open PRs observed against `main` at `24745c327739181d0a962888a3cec4554a0ac8fa`.

This register identifies overlapping work so maintainers can consolidate it deliberately. It does not close, merge, delete or rewrite any pull request.

## Overlapping workstreams

| Workstream | PRs | Overlap observed | Recommended handling |
|---|---|---|---|
| Full-route browser QA and accessibility | #263, #258, #250, #197, #184 | Multiple PRs add or modify `.github/workflows/live-browser-qa.yml`, `scripts/test-live-site.mjs`, and overlapping Astro/CSS accessibility fixes | Select one current implementation, rebase onto latest main, reconcile fixes and route coverage, then close superseded PRs only after maintainer review |
| External banking-resource link remediation | #258, #254, #250 | Shared domain and catalogue changes; #258 and #254 both add the split external-link remediation JSON files | Choose one canonical remediation dataset and preserve evidence for every changed URL; do not combine duplicate records blindly |
| Careers directory and localization | #256, #252, #206, #190 | Careers domain and localized catalogue expansion overlap | Keep the version with current-main ancestry and complete validation; compare unique records before superseding older work |
| Book metadata and rights governance | #257, #251, #246 | Similar metadata, cover provenance, rights and governance scope | Consolidate into one schema and one audit report; preserve provenance and manual review requirements |
| Lighthouse baseline policy | #225 | Performance thresholds and warning-only baseline policy | Review separately from browser accessibility; do not let informational performance baselines weaken blocking accessibility checks |
| Dependency updates | #269 | Dependabot action updates only | Review the pinned action revisions and run the complete workflow before merge |
| Research source governance | #262 | Distinct governance workstream | Keep separate unless a direct file conflict is demonstrated |
| Audit ledger | #135 | Documentation and acceptance criteria | Reconcile against final evidence after the implementation PRs are selected |

## Important Git state

At the snapshot, main was at `24745c327739181d0a962888a3cec4554a0ac8fa`. PR #263 and PR #258 had different base SHAs and were reported as not mergeable by GitHub at inspection time. Their displayed head commits therefore must not be treated as clean, current-main release candidates.

PR #269 was based on the observed main SHA and reported mergeable at inspection time.

## Safe reconciliation procedure

1. Freeze scope for each workstream and designate one owner PR.
2. Fetch the latest main SHA immediately before rebasing.
3. Rebase or recreate the selected change on that SHA without force-pushing over another contributor's work.
4. Inspect the complete diff against current main, especially shared workflow, package, localization and catalogue files.
5. Compare data additions by stable ID and canonical URL. Resolve conflicting metadata manually.
6. Run the exact required checks and retain workflow artifacts.
7. Only after a replacement PR is verified, ask maintainers to close superseded PRs with a clear cross-reference.

## Guardrails

- No automatic merge or closure.
- No deletion of branches.
- No force-push.
- No assumption that a PR marked open is current or conflict-free.
- No assumption that a successful workflow on an old head validates the current main revision.
