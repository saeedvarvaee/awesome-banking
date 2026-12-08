# Dependency and Security Maintenance Policy

**Date:** 2026-12-09  
**Runtime contract:** Node `>=22.23.4`, npm lockfile, Astro static output.

## Current controls observed

- Direct runtime dependency: Astro `7.4.14`.
- Direct development dependencies: `@astrojs/check` `0.9.6`, `@tailwindcss/vite` `4.3.5`, Tailwind CSS `4.3.5`, TypeScript `5.9.3`, `@axe-core/playwright` `4.10.2`, `playwright-core` `1.56.1`.
- A committed `package-lock.json` is used with `npm ci`.
- `npm run security:audit` runs `npm audit --audit-level=high`.
- Dependabot checks npm and GitHub Actions weekly, with grouped updates and a limit of five open PRs per ecosystem.
- Action pin validation checks immutable full-SHA references.
- CodeQL runs on push, PR and weekly schedule.

These are direct dependency entries, not a complete transitive inventory. This report does not claim that no vulnerabilities exist.

## Policy

### Ownership
Every dependency change must have a reviewer responsible for compatibility and a stated reason. Runtime dependencies receive higher scrutiny than development-only dependencies. A package is not justified solely because it is fashionable or convenient.

### Update cadence
- Review Dependabot PRs weekly.
- Review critical/high security advisories promptly after notification.
- Review supported Node and Astro release lines monthly.
- Perform a quarterly direct-dependency and unused-package review.
- Avoid bulk upgrades that combine unrelated major-version migrations.

### Vulnerability triage
For each advisory record package, affected range, dependency path, severity, exploitability in this static build context, available patched version, compatibility risk and remediation date. Prioritize reachable production/build-time exposure and compromised supply-chain packages. Do not dismiss an alert merely because the package is development-only; build tooling can still affect published artifacts.

### Upgrade validation
1. Inspect release notes and breaking changes.
2. Update the manifest and lockfile using the repository's declared package manager.
3. Run `npm ci`.
4. Run `npm run security:audit`.
5. Run unit tests, Astro check, build, relevant catalogue checks and site tests.
6. Review generated output and bundle changes where relevant.
7. Record exact versions, rationale and CI evidence in the PR.

### GitHub Actions
Pin third-party Actions to full commit SHAs. Review action ownership, permissions and token exposure. Keep `GITHUB_TOKEN` permissions minimal. Never use privileged pull-request target execution for untrusted code without a reviewed security design.

### Licenses and provenance
Review license changes and transitive license obligations before adopting a new package. Preserve upstream notices and do not infer license compatibility from repository visibility. Record source and license evidence for new tools.

### Lockfile integrity
Commit the lockfile with manifest changes. Use `npm ci` in CI. Do not hand-edit lockfile dependency resolutions. Reject a PR when package and lockfile disagree.

## Unverified items

Open Dependabot alert count, npm audit output at the audit timestamp, complete transitive package count, license inventory and branch-protection state were not independently verified in this snapshot. No clean bill of health is claimed.
