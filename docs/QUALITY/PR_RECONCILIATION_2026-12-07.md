# Pull request reconciliation register

Review date: 2026-12-07
Repository: `saeedvarvaee/awesome-banking`
Protected branch: `main`
Main commit reviewed: `c8c85aa169ed921fec8ce6c0b3c61e2f263e0427`

## Operating rules

- Compare every PR head against the current main SHA before updating, merging or closing it.
- Never force-push or reset main.
- Preserve unique work by rebuilding it on a fresh branch from current main and importing only reviewed file-level changes.
- Regenerate derived data after canonical-source changes. Do not hand-merge generated output.
- A green check applies only to the exact SHA on which it ran.
- Do not merge a PR with a failed required check, unresolved conflict, stale base or unresolved review thread.
- Do not close a PR until its unique changes are transferred, deliberately rejected with rationale, or proven redundant.
- Keep one coherent feature tranche per PR and record the deployed commit after merge.

## Current-main event

PR #248 was merged into main during this reconciliation window. It was explicitly excluded from the requested work and was not modified by this reconciliation. Its current book-cover catalogue and resolver are preserved as the baseline for the rebuilt PRs.

## Current replacement PRs

| PR | Scope | Current disposition |
|---|---|---|
| #254 | External banking resource link remediation | Current-main rebuild of #244. 42 reviewed files. Quality Gate, CodeQL and CITATION passed; Lighthouse and the external link audit were running at the snapshot. Link audit is the acceptance gate. |
| #255 | Full-route Playwright and axe accessibility QA | Current-main rebuild of #249. Preserves the merged book-cover implementation. Quality Gate, CodeQL and CITATION passed; Lighthouse and full-route Browser QA were running at the snapshot. The preceding axe report had 210 contrast nodes; the current branch includes the second-round selector corrections. |
| #256 | Careers directory and seven-language localization | Current-main rebuild of the non-conflicting careers/localization tranche from #190 and #206. CITATION passed; Quality Gate, CodeQL, resource-health and Lighthouse were running at the snapshot. |
| #257 | Book metadata, cover provenance and rights governance | Current-main rebuild of #251. Adds ISBN checks, measured metadata coverage, cover-source provenance and explicit rights status. All CI checks were running at the snapshot. |

## Legacy PR disposition

| PR | Scope | Disposition |
|---|---|---|
| #248 | 50 banking fundamentals book covers | Already merged into main during this window. No action taken in this tranche. |
| #244 | External link remediation | Superseded by current-main PR #254. Close only after #254's final link audit and required checks pass. |
| #249 and #253 | Earlier Browser QA attempts | Superseded by current-main PR #255. Keep until #255's Browser QA passes, then close as superseded. |
| #251 | Book metadata governance | Superseded by current-main PR #257. Close after #257 passes. |
| #252 | Careers and localization rebuild | Superseded by current-main PR #256. Close after #256 passes. |
| #242 | Earlier Browser QA implementation | Superseded by #255. Its previous Browser QA and Lighthouse runs failed; do not merge. |
| #184 | Earlier Playwright and axe implementation | Its resource page is already present on main. Remaining QA work is superseded by #255; close after #255 passes. |
| #197 | Seven-locale accessibility fixes | Unique datasets, governance, institution-register and localization pages were transferred into #256. Remaining QA work is superseded by #255; close after both replacements pass. |
| #225 | Lighthouse baseline and non-blocking findings | Do not merge as-is. Its observed Quality Gate and Lighthouse runs failed. Reassess only if #255 reveals a missing capability. |
| #190 | Careers directory | Its career content, generator and localization checks were transferred into #256. Close after #256 passes. |
| #206 | Open Banking integrity and broad domain expansion | Partially superseded by #254 and #256. Keep open until the remaining unique Open Banking and domain changes receive file-level review and a separate current-main rebuild. Do not merge the divergent branch directly. |
| #246 | Book metadata governance and PR reconciliation | Superseded by #257. Close after #257 passes. |
| #135 | Audit ledger and release evidence | Keep Draft until accepted PRs are independently reviewed, merged and deployed. Update with exact SHAs and run URLs before release. |

Legacy PRs #21, #54, #90 and #122 were previously verified closed without merging. Do not reopen their old heads by default.

## Evidence snapshot

### Main

The current main revision is `c8c85aa169ed921fec8ce6c0b3c61e2f263e0427`. It includes the merged book-cover work. The exact current-main workflow results must be checked before release; older green checks on `78cefcea2eb1c6eb5d3e1827e3297c389fd2550b` do not substitute for checks on the current SHA.

### Independent review requirement

The live ruleset requires pull requests, stale-approval dismissal, conversation resolution and up-to-date branches, but it currently requires zero approving reviews and does not require approval of the latest reviewable push. Obtain an independent review as repository policy until the ruleset is updated. Do not self-approve or claim GitHub enforces an approval that the live ruleset does not require.

## Merge and release acceptance

For each PR, record the reviewed head SHA, current base SHA, changed-file summary, conflict-resolution notes, successful required-check names and run URLs, independent reviewer, merge commit SHA, Pages deployment run and post-deployment smoke-test result.

No release should be cut until accepted changes are merged into main, all required checks pass on the final main SHA, GitHub Pages deploys that exact SHA, and the live routes pass the post-deployment smoke test.
