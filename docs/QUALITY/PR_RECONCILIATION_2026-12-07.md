# Pull request reconciliation register

Review date: 2026-12-07
Repository: `saeedvarvaee/awesome-banking`
Protected target: `main`
Current main commit reviewed: `4de84c1cfa51529a99d58ac20cbbed09bf6032d8`

## Safety rules

- Do not force-push, reset, close or merge a branch until its unique commits and changed paths have been compared with current `main`.
- Do not merge a stale branch merely because GitHub reports it as mergeable. A mergeable flag is not a content review.
- Preserve unique work by cherry-picking or rebuilding it on a fresh branch from current `main`, then rerun the full quality gate.
- Resolve conflicts by domain ownership: preserve current canonical source files, import unique content deliberately, and regenerate derived files rather than hand-merging generated output.
- Merge one coherent tranche at a time. Recheck the base SHA after every merge because the target moves.
- Prefer squash merges for reviewed feature tranches. Never force-update `main`.
- Do not close an older PR until its unique changes are either merged, deliberately rejected with rationale, or transferred and verified.

## Open pull requests observed

| PR | Scope | Observed base | Disposition |
|---|---|---|---|
| #244 | Repair confirmed broken resource links and duplicate references | Current main SHA | Keep active. Validate link-audit evidence and 50-title bookshelf preservation, then merge independently after required checks pass. |
| #242 | Full-route Playwright and axe accessibility QA | Parent of current main | Keep active. It has a successful quality gate, CodeQL and citation check in the observed run; browser and Lighthouse jobs were still running. Rebase/update only if needed, then wait for the full browser result. |
| #225 | Lighthouse baseline thresholds and retained warnings | Older main | Keep as an independent performance tranche. Confirm it does not weaken the critical/serious accessibility gate; compare and rebase before merge. |
| #206 | Open Banking integrity and careers-directory integration | Older main | Preserve the unique career and Open Banking work. Resolve divergence against current main and validate resource count, localization and restored checks before merge. |
| #197 | Accessibility remediations | Older main | Compare against #242 and #184. Transfer any unique, still-needed fixes; do not merge duplicate browser infrastructure blindly. |
| #190 | Careers directory | Older main | Treat as superseded by the consolidated #206 work unless comparison proves unique records or corrections remain. Preserve any unique content before closure. |
| #184 | Earlier full-route browser accessibility QA | Older main | Compare against #242. Transfer unique tests or fixes; avoid maintaining duplicate overlapping browser workflows. |
| #135 | Audit ledger / release evidence | Current main SHA at last observed update | Keep Draft. Update it only with evidence from completed runs and reviewed PR dispositions. Do not mark the audit complete while browser, native-language and bibliographic review remain open. |
| #246 | Book metadata governance, PR reconciliation and ruleset target | Current main SHA | This governance tranche. Keep Draft until its own quality gate, CodeQL and citation validation pass; then request an independent review when available. |

The initial snapshot contained eight pre-existing open PRs. PR #246 was then opened from the exact current main SHA, bringing the observed open total to nine. This register is a point-in-time record, not a substitute for rechecking GitHub immediately before each action.

## Legacy PRs referenced by the audit

GitHub API state was checked for all four legacy PRs: #21 closed unmerged on 2026-12-06, #54 closed unmerged on 2026-12-06, #90 closed unmerged on 2026-12-06, and #122 closed unmerged on 2026-12-06. The #135 audit ledger records their useful content as superseded or consolidated elsewhere. Compare their final diffs before any irreversible branch cleanup. Do not reopen or merge those stale heads by default.

## Recommended execution order

1. #244 — confirmed external-link corrections, provided the audit distinguishes 404/410 from transient 403/429/timeouts.
2. #242 — full-route browser QA, only after the browser and Lighthouse workflows finish successfully.
3. #206 — careers and Open Banking content after a fresh-main integration and all catalogue/localization checks pass.
4. #225 — performance baseline, retaining actionable warnings and independent accessibility blocking gates.
5. #197 and #184 — transfer only unique remediations into the accepted browser-QA implementation, then close with a clear supersession note.
6. #190 — transfer any unique career records into #206, then close with a clear supersession note.
7. #135 — update the evidence ledger after all relevant merges and deployed-revision verification.

This order is conditional on current checks and diffs. A failing or newly stale PR must be paused rather than merged to preserve the sequence.

## Evidence required for each merge

Record the PR URL, reviewed head SHA, current base SHA, changed-file summary, conflict-resolution notes, successful required-check names and run URLs, reviewer identity where available, merge commit SHA, deployment run and post-deployment smoke-test result. A green check from an earlier head SHA is not evidence for a later commit.
