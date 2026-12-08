# Engineering Change Management Standard

**Status:** Proposed operating standard for maintainer adoption  
**Effective date:** After approval and publication  
**Applies to:** Application code, scripts, workflows, architecture, dependencies and repository governance

## Lifecycle

Issue / proposal → scope definition → branch → implementation → automated validation → independent human review → merge → deployment → post-deployment verification.

No stage is considered complete merely because a document or workflow exists.

## Change categories

| Category | Examples | Minimum validation |
|---|---|---|
| C0 Documentation-only | Engineering docs, comments, runbooks | Markdown/link check where available; reviewer checks factual claims |
| C1 Low-risk maintenance | Isolated script fix, non-contractual refactor | Focused tests, syntax checks, build if app behavior can be affected |
| C2 Product behavior | UI, route, localization, search, data rendering | Relevant unit/data checks, Astro check, production build, generated-route checks |
| C3 Architecture / delivery | Data schema, locale registry, Astro config, shared workflows, deployment | ADR or rationale, full quality gate, integration evidence, independent reviewer |
| C4 Security / dependency | Dependency upgrades, Actions permissions, secrets, sanitization | Security review, lockfile/audit, CodeQL where applicable, full relevant tests |

## Risk classification

Assess impact, blast radius, reversibility, data integrity, security/privacy exposure and operational coupling.

- **Low:** isolated, reversible, no public contract change.
- **Medium:** affects a route family, catalogue, shared component or build behavior.
- **High:** affects canonical IDs, locale registry, public URLs, deployment, permissions, dependencies with runtime impact or generated data contracts.
- **Critical:** may expose credentials/private data, corrupt canonical data, bypass release controls or cause sustained production outage.

High and critical changes require an explicit rollback plan and a reviewer independent of the author. If a qualified second reviewer is unavailable, the limitation must be stated; it must not be represented as approval.

## Branch and commit conventions

Use short-lived branches:

- `docs/<topic>`
- `fix/<topic>`
- `feat/<topic>`
- `refactor/<topic>`
- `test/<topic>`
- `chore/<topic>`
- `security/<topic>`
- `release/<version-or-date>`

Use conventional commit messages: `type(scope): imperative summary`. Keep commits atomic and avoid mixing editorial data with infrastructure changes.

## Pull request requirements

Every PR must state:

1. Problem and intended outcome.
2. In-scope and explicitly out-of-scope paths.
3. Change category and risk level.
4. Files and interfaces affected.
5. Tests executed, exact commands and outcomes.
6. Relevant workflow run links tied to the PR head SHA.
7. Security, dependency, accessibility, localization and data implications.
8. Rollback or recovery approach for C3/C4.
9. Known limitations and unverified claims.

The author must not approve their own PR. A reviewer should inspect the actual diff, not only the PR description. Reviewers must request changes when evidence is missing for a high-risk claim.

## Merge conditions

- All required checks pass on the current PR head SHA.
- No unresolved blocking review threads.
- At least one independent approval for code changes; two specialist reviews for critical/security or canonical data changes where qualified reviewers exist.
- Branch is current with target or merge queue has validated the merge group.
- No unresolved shared-file ownership conflict.
- No failing test is hidden with `continue-on-error`, `|| true`, skipped assertions or reduced coverage.
- Release-impacting changes have a rollback note.

The current repository settings have not been verified to enforce all these conditions. This document does not imply enforcement until settings are inspected and tested.

## Conflict resolution

1. Identify the canonical owner of each shared file.
2. Compare the conflicting hunks and intent; do not choose by branch age alone.
3. Rebase only the branch owner's work, with their consent.
4. Never force-push shared history or overwrite another contributor's branch.
5. Preserve unique changes in reviewed commits.
6. Run focused tests and the complete quality gate after resolution.
7. Record the decision in the PR thread.

## Post-merge

Record the merge commit, checks, release evidence and deployment status. Verify the public site after deployment. If verification fails, stop further releases, assess rollback/revert options and record the incident and recovery evidence.
