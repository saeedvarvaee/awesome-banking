# Pull request reconciliation register

Review date: 2026-12-07
Repository: `saeedvarvaee/awesome-banking`
Protected branch: `main`
Main commit reviewed: `78cefcea2eb1c6eb5d3e1827e3297c389fd2550b`

## Operating rules

- Compare every PR head against the current main SHA before updating, merging or closing it.
- Never force-push or reset main.
- Preserve unique work by rebuilding it on a fresh branch from current main and importing only reviewed file-level changes.
- Regenerate derived data after canonical-source changes. Do not hand-merge generated output.
- A green check applies only to the exact SHA on which it ran.
- Do not merge a PR with a failed required check, unresolved conflict, stale base or unresolved review thread.
- Do not close a PR until its unique changes are transferred, deliberately rejected with rationale, or proven redundant.
- Keep one coherent feature tranche per PR and record the deployed commit after merge.

## Current PR disposition

| PR | Scope | Current disposition |
|---|---|---|
| #249 | Full-route Playwright and axe browser QA, image geometry and contrast fixes | Active replacement implementation. Quality Gate, CodeQL, CITATION and Lighthouse passed on head `7c927f7e9546fffec08ba0e05ac127c44aeaf506`; Browser QA was still running at review time. Do not merge until it completes successfully and receives independent approval. |
| #244 | Repair broken external banking resource links and duplicate references | Active. Rebased onto current main with a two-parent merge commit, then updated with official replacement links. The latest link audit and CI runs are pending; require a clean final audit before merge. |
| #248 | Recover and verify 50 banking fundamentals book covers | Explicitly excluded from this reconciliation task at the repository owner's request. Do not modify, close, merge or rebase it here. |
| #246 | Book metadata governance and PR reconciliation | Superseded by the rebuilt governance branch in this tranche. Transfer its policy, audit script, workflow integration and updated catalogue audit before closing it. |
| #242 | Earlier full-route browser QA implementation | Candidate for supersession by #249. Compare unique accessibility fixes before closure; do not merge its failed browser/Lighthouse head. |
| #184 | Earlier Playwright and axe QA implementation | Overlaps with #242 and #249. Transfer any unique test coverage before closure; its observed Browser QA run failed. |
| #197 | Seven-locale accessibility remediations | Compare file-by-file with #249 and transfer only unique, still-valid fixes. Its observed Browser QA run failed. |
| #225 | Lighthouse baseline and non-blocking findings | Do not merge as-is. Its observed Quality Gate failed at Astro type checks and its Lighthouse run failed. Preserve useful thresholds or reporting only if the rebuilt workflow demonstrates them safely. |
| #206 | Open Banking integrity and careers-directory integration | Requires a fresh-main rebuild. Preserve unique career records and Open Banking checks; do not merge the divergent branch directly. |
| #190 | Careers directory | Overlaps with #206. Compare unique records and corrections, transfer them to the rebuilt careers tranche, then close only when verified. Its observed workflows returned `action_required`. |
| #135 | Audit ledger and release evidence | Keep Draft until all accepted PRs are reviewed, merged and deployed. Update the ledger with exact SHAs and run URLs; do not claim release completion early. |

Legacy PRs #21, #54, #90 and #122 were previously verified closed without merging. Do not reopen their old heads by default.

## Evidence snapshot

### Main

The deployed main revision `78cefcea2eb1c6eb5d3e1827e3297c389fd2550b` passed GitHub Pages deployment, CodeQL, CITATION validation and Lighthouse. The external Markdown link audit was still running at the time of this snapshot.

### Browser QA replacement

PR #249 head `7c927f7e9546fffec08ba0e05ac127c44aeaf506`:
- Repository quality gate: success.
- CodeQL: success.
- CITATION validation: success.
- Lighthouse: success.
- Full-route Browser QA: in progress at review time.

### External-link remediation

PR #244 head `c1b2d130ce55253e887339b1297b4f7db295e802` includes the current main revision and subsequent verified URL repairs. Its latest Quality Gate, CodeQL, CITATION, Lighthouse and link-audit runs were pending at review time.

## Merge and release acceptance

For each PR, record the reviewed head SHA, current base SHA, changed-file summary, conflict-resolution notes, successful required-check names and run URLs, independent reviewer, merge commit SHA, Pages deployment run and post-deployment smoke-test result.

No release should be cut until the accepted changes are merged into main, all required checks pass on the final main SHA, GitHub Pages deploys that exact SHA, and the live routes pass the post-deployment smoke test.
