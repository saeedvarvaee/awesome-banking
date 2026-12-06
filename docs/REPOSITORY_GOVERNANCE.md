# Repository Governance and Maintenance

## Pull request consolidation

- Compare every pull request against the current `main` branch before consolidation.
- When a newer request contains earlier work, verify that the complete earlier patch is represented before closing it as superseded.
- Rebase or recreate divergent work on current `main`. Do not merge a branch with unresolved divergence.
- Preserve unique work and record the superseding request and reason in the older request before closure.

## Protected branch policy

The `main` branch ruleset should prevent deletion and force pushes, require pull requests, require review where independent reviewers are available, require approval of the latest push, resolve review conversations, and require successful status checks from the current default branch. Configure required check names only after observing successful runs. If a single-maintainer workflow prevents independent approval, document that limitation rather than presenting zero approvals as independent review.

## Required quality gates

Every pull request must run unit tests for Markdown and localization processing, immutable Action reference validation, Astro checks, production build, catalogue and localization validation, accessibility and internal-link checks, and release-evidence generation. Browser tests must run against the exact pull-request or deployed commit. Static build success is not evidence of browser or accessibility success.

## GitHub Actions and dependencies

- Pin external Actions to full 40-character commit SHAs and retain the release tag in a YAML comment.
- Review upstream release notes and permission changes before updating a pin.
- Grant minimum workflow permissions and scope write access to the job that needs it.
- Use `npm ci` with committed lockfiles. Do not install browser-test dependencies into an ephemeral directory without a committed lockfile.

## Release evidence

Retain repository, commit, ref, workflow run ID, attempt and run URL; build counts and sitemap completeness; explicit quality-gate outcomes; browser summary and screenshots when run; and runtime/dependency versions where available. Never mark a test passed unless its command completed successfully in that run. Keep browser QA and static quality results distinguishable.

## Unit-test scope

Markdown tests cover fenced and inline code exclusion, Markdown and angle-bracket URL extraction, URL normalization, and conservative HTTP classification. Localization tests cover TypeScript AST extraction, deterministic source fingerprints, translation-marker order, empty values, and stale fingerprints.

## PR consolidation ledger

| PR | Disposition requirement |
| --- | --- |
| #206 | Integration candidate, but its branch diverged from current `main`; rebase or recreate before merge. |
| #204 | Careers work overlaps #206; compare the complete patch before marking superseded. |
| #190 | Earlier careers work; preserve unique changes before closure. |
| #197 | Accessibility remediation; preserve changes not present in the integration candidate. |
| #184 | Browser QA; preserve coverage and require a committed browser dependency lockfile before merge. |
| #135 | Retain unique governance and release-evidence requirements. |

This ledger is not authorization to close or merge any pull request. Re-check live diffs and checks at disposition time.
