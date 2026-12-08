# Branch and Release Strategy

**Baseline:** `e6b8b52fa3c5621856fad4f3675dea19140bca2e`

## Branch model

Use `main` as the only protected integration branch and the source of production releases. Prefer short-lived task branches. Avoid permanent development branches unless an explicitly maintained release line exists.

Do not create long-lived parallel branches from stale snapshots. Rebase or update a task branch only with its owner's consent and never rewrite shared history.

## Main branch controls to verify

Repository branch protection was not confirmed in the evidence available to this audit. A branch listing is not proof of ruleset enforcement. A repository administrator should verify and enable, as supported by plan and permissions:

- Pull requests required for changes to main.
- At least one approval from someone other than the author.
- Dismiss stale approvals when new commits change the reviewed diff.
- Required status checks from the canonical CI workflows.
- Conversation resolution before merge.
- Restrict force pushes and branch deletion.
- Require linear history or a consistent squash policy, chosen deliberately.
- Require deployments/checks only when they are stable and actually report on the intended event.

Do not mark a check as required until it reliably runs for every applicable PR and has a stable name.

## Release flow

1. Merge an approved PR to main.
2. CI validates the merge commit.
3. The deployment workflow builds and uploads the Pages artifact.
4. Deploy only after the quality-gate dependency succeeds.
5. Verify the public origin and representative localized routes after deployment.
6. Record exact SHA, workflow run IDs, test/security outcomes, deployment URL, smoke-check result and known limitations.
7. If verification fails, stop subsequent release work and decide whether to revert the merge or correct forward.

## Release evidence minimum

| Field | Required value |
|---|---|
| Release identifier | Tag/version or dated release record |
| Commit | Full 40-character SHA |
| Included changes | PR numbers and merge commits |
| Build | Workflow run URL and conclusion |
| Tests | Commands/workflows and results |
| Security | CodeQL and dependency audit status |
| Artifact | Workflow artifact or deployment reference |
| Deployment | Pages deployment run and result |
| Verification | Timestamp, URLs/routes and HTTP/browser outcome |
| Limitations | Known skipped, unavailable or non-verified checks |
| Recovery | Revert commit or documented corrective procedure |

A green CI run does not prove that the deployed site is reachable. A successful deployment action does not prove every route renders correctly. Keep post-deployment smoke verification separate.

## Rollback

For static-site regressions, identify the offending merge commit and prefer a reviewed revert PR. Do not reset main or force-push. If a workflow/security change creates immediate exposure, disable the affected workflow or revoke exposed credentials through the appropriate administrator controls while preparing the revert. Document incident timeline, impact, fix and verification.

## Tags

Use annotated, immutable version tags for intentional releases. Do not move an existing release tag. If the project does not use semantic versioning, a dated release identifier is acceptable if the policy is consistent.
