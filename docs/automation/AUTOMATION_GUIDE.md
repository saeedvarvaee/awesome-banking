# Automation Guide

## Design goals

Repository automation should be deterministic, non-destructive, observable and reproducible. The current platform already uses Node.js scripts and GitHub Actions for data, catalogue, localization, link, security and deployment checks.

## Existing automation groups

| Group | Examples | Expected behavior |
|---|---|---|
| Source/data validation | `check-data.mjs`, `check-catalogues.mjs`, `check-domain-docs.mjs` | Fail with actionable source references |
| Localization | `check-topic-locales.mjs`, `check-category-locales.mjs`, `generate-topic-locales.mjs` | Separate generated coverage from semantic/native review |
| Books and catalogues | `check-bookshelf.mjs`, `check-catalogue-quality.mjs` | Validate identifiers, parity and metadata without inventing missing fields |
| Website output | `check-site.mjs`, `check-accessibility.mjs`, `check-fragment-links.mjs` | Validate generated static output |
| External resources | `check-markdown-links.mjs`, `check-resource-links.mjs` | Classify confirmed, transient and inconclusive outcomes |
| Governance/security | `check-governance.mjs`, `check-action-pins.mjs` | Enforce repository policy and immutable action references |
| Release evidence | `create-release-evidence.mjs` | Produce machine-readable evidence for a specific CI run |

## Workflow structure

- `ci.yml` invokes the reusable `quality-gate.yml` workflow on pull requests to `main`.
- `deploy.yml` invokes the same quality gate and deploys the Pages artifact only for `main` after the quality job succeeds.
- Dedicated workflows handle CodeQL, Lighthouse, citation metadata, resource monitoring, external Markdown links and other specialized checks.

A dedicated workflow should have one clear responsibility. Avoid duplicate builds when an artifact can be safely shared, but do not couple unrelated audits so tightly that a transient third-party outage hides source-quality results.

## Failure classification

Automation should report at least:

- **Pass:** the check completed and the contract was satisfied.
- **Fail:** deterministic evidence proves a repository defect.
- **Transient:** retryable network or service behavior.
- **Inconclusive:** the result cannot support a reliable conclusion, including API quota exhaustion or access restrictions.
- **Review:** human judgment is required.

Only confirmed failures should trigger destructive or editorial actions, and this repository's link monitors should never delete resource records automatically.

## Safe maintenance rules

1. Use the committed lockfile and `npm ci` for CI.
2. Pin third-party GitHub Actions to immutable full commit SHAs.
3. Grant only the permissions needed by each workflow/job.
4. Do not interpolate untrusted pull-request values into shell commands.
5. Keep secrets out of untrusted pull-request execution.
6. Retain machine-readable evidence for important audits.
7. Make scripts exit non-zero only for the documented failure conditions.
8. Keep automatic content generation separate from production builds unless the generation is deterministic, reviewed and explicitly intended.
9. Never auto-correct ambiguous editorial, translation, legal or bibliographic fields.

## Local reproduction

Run the exact package script used by the relevant workflow. Inspect the workflow YAML for environment variables and artifact paths. When reproducing a CI failure locally, use the same Node version from `.nvmrc`, the committed lockfile and the production base path.

## Rate limits and external services

GitHub API quota exhaustion is not a repository-health failure. The monitor must report rate-limit telemetry as inconclusive and avoid repeated immediate retries. Use bounded backoff only where retrying is meaningful. Never convert an empty or malformed API response into a healthy status.
