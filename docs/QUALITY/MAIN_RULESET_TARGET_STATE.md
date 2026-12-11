# Main branch ruleset — live state and recommended target

Review date: 2026-12-11
Ruleset: `main-branch-protection`
Ruleset ID: `28683672`
Target: `refs/heads/main`
Enforcement: `Active`

## Live configuration observed

Read directly from the GitHub Rulesets API on 2026-12-11:

- Pull requests required before merging: enabled.
- Required approving reviews: **0**.
- Dismiss stale approvals when new commits are pushed: enabled.
- Require approval of the most recent reviewable push: **disabled**.
- Require conversation resolution before merging: enabled.
- Require branches to be up to date before merging: enabled.
- Required status checks, with strict up-to-date policy:
  - `quality-gate / Quality gate`
  - `Validate CITATION.cff`
  - `Analyze JavaScript and TypeScript`
- Block branch deletion: enabled.
- Block force pushes: enabled.
- Require linear history: enabled.
- Bypass actors: none.
- Current connected user can bypass: `never`.

The classic branch-protection endpoint reports classic protection as disabled. The active repository ruleset is the effective protection layer.

## Important policy gap

The live ruleset does **not** currently enforce an independent approval. It allows a pull request with zero approvals to merge, and it does not require approval of the latest reviewable push.

The recommended target remains:

- Required approving reviews: 1.
- Require approval of the most recent reviewable push: enabled.
- Keep stale-approval dismissal and conversation resolution enabled.
- Keep the three required status checks and strict up-to-date policy.
- Keep the bypass list empty.

This target has not been applied. The available GitHub connection in this workflow is read-only for ruleset administration, so this document must not be interpreted as evidence that the two settings were changed.

## Safe operational rule

Until the live ruleset is changed, obtain an independent review as repository policy even though GitHub does not enforce it. Do not self-approve, and do not claim that GitHub currently requires one approval.

After changing the ruleset in GitHub, re-read ruleset `28683672` and update this document only from the persisted API state.
