# Release evidence and repository protection

## Release evidence

Every successful invocation of the reusable quality gate produces
`reports/release-evidence.json` and uploads it as a GitHub Actions artifact.
The evidence records the exact commit, ref, event, workflow run, generated HTML
count, sitemap URL count, and the result of the checks that must pass before
the artifact is accepted.

The evidence artifact is an immutable run record, not a substitute for the
workflow logs or a claim that external websites remain reachable. External
resource availability is checked independently by the scheduled resource
monitor. A link monitor result must be interpreted using its outcome category:
confirmed 404/410, transient, inconclusive, or review.

## Required branch rules for `main`

The GitHub integration available to this workflow can read repository content
and workflow runs, but it does not have administration permission to read or
change branch protection. The owner must configure the following in
**Settings → Rules → Rulesets** (or **Settings → Branches**):

- Target branch: `main`.
- Require a pull request before merging.
- Require the `Quality gate / Quality gate` check from
  `Repository quality gate`.
- Require the citation validation workflow check.
- Require branch to be up to date before merging, if the team accepts the
  additional CI cost.
- Block force pushes and branch deletion.
- Do not allow bypass for routine contributors. Keep any administrator bypass
  explicit and limited to emergency recovery.
- Require conversation resolution.
- Require linear history if the repository's merge policy is squash/rebase.

After saving the rule, verify it by inspecting the ruleset evaluation and by
attempting a test PR with a deliberately failing check. A visible
`protected: true` branch flag alone is not proof that required status checks
are enforced.

## Deployment contract

Pull requests run the same reusable quality gate as production deployments.
A push to `main` invokes that gate and only the verified artifact can reach
the GitHub Pages deployment job. The deploy job has no independent build path,
so it cannot publish a site that bypassed route, sitemap, content, localization,
and internal-link validation.

## Link-checking scope

- `npm run check:domains` validates relative Markdown links across repository
  Markdown documents.
- `npm run test:site` validates generated local links, assets, route targets,
  required pages, and sitemap targets.
- The scheduled resource monitor checks curated external resource and
  provenance-evidence URLs. HTTP reachability is not proof of editorial quality.
