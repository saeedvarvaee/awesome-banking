# Release evidence and repository protection

## Release evidence

Every successful invocation of the reusable quality gate produces
`reports/release-evidence.json` and uploads it as a GitHub Actions artifact.
The evidence records the exact commit, ref, event, workflow run, generated HTML
count, sitemap URL count, and the result of the checks that must pass before
the artifact is accepted. The quality-gate record includes the bookshelf
catalogue integrity check, which validates the canonical/mirror catalogue,
ISBN-13 metadata and local cover-fallback assets.

The evidence artifact is a run-scoped snapshot with a 90-day retention period,
not a permanent or tamper-proof archive. Preserve it separately when long-term
audit retention is required. It is not a substitute for workflow logs or a
claim that external websites remain reachable. External
resource availability is checked independently by the scheduled resource
monitor. A link monitor result must be interpreted using its outcome category:
confirmed 404/410, transient, inconclusive, or review.

## Required branch rules for `main`

### Observed repository state

The repository currently has an active ruleset named
`main-branch-protection` targeting `refs/heads/main`. Its observed rules
already require pull requests, block branch deletion and non-fast-forward
updates, and require linear history. Its bypass actor list is empty.

The ruleset is **not yet a complete quality gate**: its
`required_status_checks` list is empty, the required approval count is zero,
and required review-thread resolution is disabled. Therefore, a PR can satisfy
the branch rules without passing the repository's automated quality checks.

The connected GitHub integration can read this ruleset but does not expose a
ruleset mutation action. An import-ready configuration is committed at
[`docs/github-main-branch-ruleset.json`](github-main-branch-ruleset.json).
The owner can import that JSON from **Settings → Rules → Rulesets → Import a
ruleset**, then verify the target branch and required status-check contexts.
Alternatively, edit **Settings → Rules → Rulesets → main-branch-protection** and:

- Require `quality-gate / Quality gate` from the `Repository quality gate`
  workflow and `Validate CITATION.cff` as status checks. The JSON file contains
  these exact check contexts.
- Enable required review-thread resolution.
- Keep the pull-request requirement, deletion protection, non-fast-forward
  protection, linear-history requirement and empty bypass list.
- Set one required approval only if an independent maintainer is available;
  GitHub does not allow authors to approve their own PRs.
- Enable strict up-to-date checks if the additional CI cost is acceptable.

After saving the rule, inspect the ruleset evaluation and test it with a PR
whose quality-gate check is deliberately failing. Confirm that GitHub blocks
the merge. A ruleset marked `active` is not sufficient while its required
status-check list remains empty.

## Deployment contract

Pull requests run the same reusable quality gate as production deployments.
A push to `main` invokes that gate and only the verified artifact can reach
the GitHub Pages deployment job. The deploy job has no independent build path,
so it cannot publish a site that bypassed route, sitemap, content, localization,
and internal-link validation.

## Link-checking scope

- `npm run check:bookshelf` validates the canonical bookshelf against Domain 28, required bibliographic fields, ISBN-13 checksums and local cover fallbacks.
- `npm run check:domains` validates relative Markdown links across repository
  Markdown documents.
- `npm run test:site` validates generated local links, assets, route targets,
  required pages, and sitemap targets.
- The scheduled resource monitor checks curated external resource and
  provenance-evidence URLs. HTTP reachability is not proof of editorial quality.
