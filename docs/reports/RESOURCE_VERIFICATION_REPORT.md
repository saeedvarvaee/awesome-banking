# Resource Verification Report

**Snapshot date:** 2026-12-07  
**Baseline:** main branch source files inspected directly.

## 1. What is automated today

The repository currently has automated controls for selected resource IDs, metadata formats, DOI syntax and configured DOI metadata lookups, ISBN-13 checksum structure, book catalogue mirror parity, duplicate identifiers, provenance coverage, review-date freshness, configured external URLs, software repository health and institutional-register dates.

The exact implementation is visible in:
- \`scripts/check-catalogue-quality.mjs\`
- \`scripts/check-resource-links.mjs\`
- \`scripts/check-open-source-projects.mjs\`
- \`scripts/check-repository-health.mjs\`
- \`scripts/check-bookshelf.mjs\`
- \`docs/QUALITY/SOURCE_QUALITY_STAGE3.md\`
- \`.github/workflows/quality-gate.yml\`

## 2. What automated checks establish

- An ISBN-13 checksum is structurally valid.
- A DOI matches the expected syntax.
- A configured Crossref endpoint returns metadata and its title can be compared with the catalogue title.
- A canonical and mirrored bookshelf have the same rows and order.
- A URL returned a particular HTTP status at a particular time.
- A GitHub repository reports an archived flag or push timestamp.
- A required metadata field is present in the source record.

## 3. What they do not establish

- That the ISBN identifies the precise edition shown or described.
- That the DOI is registered with the correct agency unless that agency was queried.
- That an article is peer reviewed or methodologically sound.
- That a regulator's page is the latest applicable law in every jurisdiction.
- That a dataset is comparable with another dataset.
- That a public software repository is secure, production-ready or lawfully reusable in every deployment.
- That a book cover matches the exact edition or that image rights are cleared.
- That a description accurately represents every statement in the linked source.
- That an HTTP 200 page is authoritative or that a 403 page is broken.

## 4. Link-check interpretation

Use verified, redirected, restricted, authentication-required, paywalled, temporarily unavailable, rate-limited, access-denied, domain-unavailable, broken, inconclusive and not-checked statuses. Confirm 404/410 before removal. Treat 401/403/429/timeouts and transient 5xx conservatively. Inspect redirect destinations rather than relying on status alone.

## 5. Pending human review

Prioritise the three records without provenance, the 337 knowledge records without a \`lastVerified\` date, all 20 research records for article-level metadata/status, the 418-row bookshelf for edition and rights review, and all high-impact regulatory and dataset entries. These are counts of missing fields or review scope, not claims that those records are false.
