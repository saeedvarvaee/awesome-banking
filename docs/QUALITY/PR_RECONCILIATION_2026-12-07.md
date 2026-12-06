# Pull request reconciliation register

Review date: 2026-12-07
Repository: `saeedvarvaee/awesome-banking`
Protected branch: `main`
Main baseline: `c8c85aa169ed921fec8ce6c0b3c61e2f263e0427`
Consolidated release candidate: PR #258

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

PR #248 was merged into main during this reconciliation window. It was explicitly excluded from the requested work and was not modified by this reconciliation. Its current book-cover catalogue and resolver are preserved in the release candidate.

## Consolidated release candidate

| PR | Scope | Disposition |
|---|---|---|
| #258 | External link remediation, Browser QA, careers/localization, book metadata and rights governance | Consolidated current-main release candidate. It combines the rebuilt workstreams from #254, #255, #256 and #257. All checks must pass on the exact head before merge. |

## Component PRs

PRs #254, #255, #256 and #257 were used as source branches for #258. Once #258 passes the complete CI suite, close these component PRs as superseded to avoid parallel merge paths.

- #254: external banking resource link remediation and rate-limit-aware maintenance telemetry.
- #255: full-route Playwright + axe Browser QA, seven locales, image geometry, contrast, keyboard scrolling and target sizing.
- #256: careers directory and seven-language localization checks.
- #257: ISBN and book metadata audit, cover provenance/rights status, live ruleset documentation and reconciliation register.

## Legacy PR disposition

| PR | Scope | Disposition |
|---|---|---|
| #248 | 50 banking fundamentals book covers | Already merged into main during this window. No action taken in this tranche. |
| #244 | External link remediation | Superseded by #254 and consolidated into #258. |
| #249 and #253 | Earlier Browser QA attempts | Superseded by #255 and consolidated into #258. |
| #251 | Book metadata governance | Superseded by #257 and consolidated into #258. |
| #252 | Careers and localization rebuild | Superseded by #256 and consolidated into #258. |
| #242 | Earlier Browser QA implementation | Superseded by #258. Its previous Browser QA and Lighthouse runs failed; do not merge. |
| #184 | Earlier Playwright and axe implementation | The resource page is already present on main. Remaining QA work is superseded by #258. |
| #197 | Seven-locale accessibility fixes | Unique datasets, governance, institution-register and localization pages were carried into #258. |
| #225 | Lighthouse baseline and non-blocking findings | Do not merge as-is. Its observed Quality Gate and Lighthouse runs failed. #258 retains the current Lighthouse gate. |
| #190 | Careers directory | Career content, generator and localization checks were carried into #258. |
| #206 | Open Banking integrity and broad domain expansion | Partially superseded by #258. Keep open until any remaining unique domain content is compared and either transferred or explicitly rejected. Do not merge the divergent branch directly. |
| #246 | Book metadata governance and PR reconciliation | Superseded by #257 and consolidated into #258. |
| #135 | Audit ledger and release evidence | Keep Draft until PR #258 is independently reviewed, merged and deployed. Update with exact SHAs and run URLs before release. |

Legacy PRs #21, #54, #90 and #122 were previously verified closed without merging. Do not reopen their old heads by default.

## Live ruleset status

Ruleset `main-branch-protection` (`28683672`) is Active and targets `main`. The live API currently reports:
- Pull requests required.
- Zero required approving reviews.
- Stale approvals dismissed on new commits.
- Latest reviewable push approval disabled.
- Conversation resolution required.
- Branches must be up to date.
- Required checks: `quality-gate / Quality gate`, `Validate CITATION.cff`, `Analyze JavaScript and TypeScript`.
- Deletion and force pushes blocked; linear history required.
- No bypass actors.

The live ruleset therefore does not enforce independent review. The recommended target is one approval plus approval of the latest reviewable push. That change has not been applied and must be made in GitHub's Ruleset UI.

## Evidence snapshot

The current main revision `c8c85aa169ed921fec8ce6c0b3c61e2f263e0427` passed GitHub Pages deployment, CodeQL, CITATION validation and Lighthouse. Its external link audit failed, and the repository-health monitor failed because the GitHub App API rate limit was exhausted. The monitor failure is being changed to an explicit inconclusive state for rate-limited telemetry, not hidden.

PR #258 is the only intended merge path for the consolidated work. Its check results must be re-read after completion; earlier component-branch successes do not substitute for checks on the final #258 head.

## Merge and release acceptance

For PR #258, record the reviewed head SHA, current base SHA, changed-file summary, conflict-resolution notes, successful required-check names and run URLs, independent reviewer if available, merge commit SHA, Pages deployment run and post-deployment smoke-test result.

No release should be cut until PR #258 is merged, all required checks pass on the final main SHA, GitHub Pages deploys that exact SHA, and the live routes pass the post-deployment smoke test.
