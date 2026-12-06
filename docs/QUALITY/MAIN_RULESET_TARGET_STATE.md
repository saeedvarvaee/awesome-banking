# Main branch ruleset — verified state and target

Review date: 2026-12-07
Ruleset: `main-branch-protection`
Ruleset ID: `28683672`
Target: `refs/heads/main`

## Observed GitHub configuration

The repository ruleset exists and its enforcement is `active`. It currently contains:

- Block branch deletion.
- Block non-fast-forward updates.
- Require linear history.
- Require pull requests before merging.
- Allow merge, squash and rebase merge methods.
- Required approving reviews: 0.
- Dismiss stale approvals: disabled.
- Require approval of most recent push: disabled.
- Require conversation resolution: disabled.
- Required status checks: empty.
- Bypass actors: none.

The legacy branch-protection endpoint reports `protected: true` for `main`, while classic required-status-check protection is disabled. The active repository ruleset is the effective protection configuration to maintain.

## CI check names verified from a successful PR run

The successful #242 run exposed these exact job/check names:

- `quality-gate / Quality gate`
- `Analyze JavaScript and TypeScript`
- `Validate CITATION.cff`

These names were observed on completed successful jobs. The full-route browser QA and Lighthouse jobs were still in progress at the time of review and must not be marked required until their final behavior and naming are confirmed stable.

## Recommended target configuration

For `main`:

1. Keep enforcement active.
2. Keep pull requests required.
3. Keep deletion and non-fast-forward protection.
4. Keep linear history.
5. Require `quality-gate / Quality gate`.
6. Require `Analyze JavaScript and TypeScript`.
7. Require `Validate CITATION.cff`.
8. Require strict up-to-date status checks.
9. Keep bypass list empty.
10. Require conversation resolution once review threads are used consistently.
11. Prefer squash merging for coherent, auditable change units.

### Independent review constraint

The repository is user-owned and the observed PRs are authored by the owner. A one-approval rule cannot be meaningfully satisfied by approving one's own pull request. Do not enable a mandatory independent approval count until at least one trusted collaborator with write access is available and can review changes independently.

Until then, retain the pull-request requirement and required CI checks, keep approval count at zero, and record a manual review checklist in each PR. This is an explicit governance limitation, not a claim that independent review is enforced.

When an independent reviewer becomes available, set one approving review, dismiss stale approvals on new commits, require approval of the most recent reviewable push, and restrict review dismissal where the repository's collaboration model supports it.

## Application limitation

The connected GitHub operations used for this audit expose ruleset reads but do not expose a ruleset mutation operation. This document records the verified target and exact UI values; it does not claim that the live ruleset has been changed. Apply the target in GitHub Settings → Rules → Rulesets → `main-branch-protection`, then re-fetch the ruleset and verify its persisted JSON before treating the work as complete.
