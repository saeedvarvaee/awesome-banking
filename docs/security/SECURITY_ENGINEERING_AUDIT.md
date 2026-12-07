# Security Engineering Audit

**Snapshot:** 2026-12-07  
**Baseline SHA:** `24745c327739181d0a962888a3cec4554a0ac8fa`

## Threat model

The production application is a public static website hosted by GitHub Pages. Its primary risks are therefore content and build integrity, unsafe rendering of untrusted data, compromised dependencies or Actions, accidental publication of sensitive files, and integrity of the deployment workflow. The current architecture does not justify adding authentication, a database or a public application server.

## Existing controls observed

- A dedicated CodeQL workflow exists.
- Dependabot configuration exists.
- `scripts/check-action-pins.mjs` checks third-party workflow action references against full 40-character commit SHAs.
- The main quality/deploy workflows declare explicit permissions.
- The reusable quality gate uses `npm ci` and runs before Pages deployment.
- The deploy job requires the quality-gate job and is conditioned on the main branch.
- The repository has a `SECURITY.md` policy.

These controls reduce selected risks but do not prove that the entire application is secure.

## Findings and status

| Severity | Finding | Evidence/status |
|---|---|---|
| Medium | External link and Markdown processing requires safe URL and HTML handling | Existing scripts and Astro rendering require continued targeted review; no blanket security certification is claimed |
| Medium | CI depends on third-party Actions and npm packages | Immutable action pin checks and Dependabot exist; review alerts and lockfile advisories continuously |
| Medium | Public GitHub API monitoring is exposed to quota exhaustion | Run 47707951309 failed with HTTP 403 rate-limit response; monitor behavior is being corrected in a separate active PR |
| Low | Static hosting limits direct response-header control | Document hosting limitations; do not claim CSP or other headers are active unless verified at the edge |
| Informational | Browser-side source is public by design | Never place credentials or private operational data in client bundles or public build artifacts |

## Required controls

- Keep workflow permissions least-privilege and explicit.
- Avoid `pull_request_target` for workflows that execute untrusted pull-request code.
- Pin external Actions to full commit SHAs.
- Keep npm dependencies locked and review `npm audit`/Dependabot advisories. This engineering branch adds a blocking `npm audit --audit-level=high` check against the committed lockfile after `npm ci`; the result remains pending until the branch workflow executes.
- Avoid unsafe dynamic HTML. Escape or sanitize user-controlled content before HTML rendering.
- Validate URL schemes and destinations before generating links.
- Use `rel="noopener noreferrer"` for external links opened in a new tab.
- Ensure generated artifacts contain only intended public content.
- Keep deployment credentials and tokens in GitHub-managed secrets; never write them to logs or artifacts.
- Treat API rate-limit and 403 responses as inconclusive telemetry where appropriate.

## Out of scope

This report is not a penetration test, source-code security review of every file, dependency license opinion, secret-scanning attestation, or confirmation of active HTTP security headers. GitHub Pages does not provide arbitrary per-route response-header configuration through repository files alone.

## Verification

Re-run CodeQL and the repository quality workflow on the exact release candidate SHA. Inspect the generated site and workflow permissions after changes. Record any newly introduced findings with severity, affected path, evidence and remediation status.
