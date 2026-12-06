# Main branch ruleset — verified live configuration

Review date: 2026-12-07
Ruleset: `main-branch-protection`
Ruleset ID: `28683672`
Target: `refs/heads/main`
Enforcement: `Active`

## Persisted configuration observed

The live ruleset was read from the GitHub Rulesets API on 2026-12-07. The persisted configuration is:

- Pull requests required before merging.
- Required approving reviews: 1.
- Dismiss stale approvals when new commits are pushed: enabled.
- Require approval of the most recent reviewable push: enabled.
- Require conversation resolution before merging: enabled.
- Require branches to be up to date before merging: enabled.
- Required status checks:
  - `quality-gate / Quality gate`
  - `Validate CITATION.cff`
  - `Analyze JavaScript and TypeScript`
- Block branch deletion: enabled.
- Block force pushes: enabled.
- Require linear history: enabled.
- Bypass actors: none.

The legacy branch-protection endpoint reports classic protection as disabled. This does not mean the branch is unprotected: the active repository ruleset is the effective protection layer.

## Review and merge constraints

A pull request authored by the repository owner needs approval from a different account to satisfy the one-approval rule. The author must not approve their own pull request or use a bypass to simulate independent review.

If no independent reviewer is available, keep the PR open and CI-green. Do not weaken the ruleset merely to make a release appear complete.

## Future additions

Browser QA and Lighthouse should be considered for required status checks only after their workflows have stable names, successful runs on the deployed revision, and repeatable results across all seven locales. External-link audit should become required only after confirmed broken links are resolved and transient network failures are classified separately.

## Verification rule

After any ruleset edit, re-read ruleset `28683672` and compare the persisted values with this document. This file records the observed state on the review date; it is not proof of later changes.
