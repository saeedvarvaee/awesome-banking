# Documentation Architecture and Quality Standard

**Status:** Proposed for maintainer approval  
**Owner:** Project Lead; each document has an accountable owner  
**Audience:** Authors, reviewers and maintainers  
**Last reviewed:** 2026-12-09

## Documentation hierarchy

1. **Project entry points:** README files explain purpose, audience, navigation and contribution entry points.
2. **Governance and community:** GOVERNANCE.md, CODE_OF_CONDUCT.md, SECURITY.md and CONTRIBUTING.md define authority, conduct, security reporting and participation.
3. **Architecture and design:** technical architecture and decision records describe implementation boundaries and durable design choices.
4. **Editorial policy:** docs/governance/ defines source, citation, lifecycle and documentation rules.
5. **Data and metadata:** content model and catalogue methodology documents define record schemas and domain-specific evidence.
6. **Operations and validation:** procedures explain how to review, test, release and maintain.
7. **Reports and history:** dated reports record findings at a point in time. They do not silently override policy.

The most specific domain methodology governs its catalogue only where it does not conflict with higher-level policy.

## Required document header

Durable policy, methodology and operational documents include purpose or document type, status (Draft, Proposed, Active, Deprecated or Archived), accountable owner role, audience where not obvious, scope and exclusions, last-reviewed date only after actual review, and related authoritative documents.

Reports include review date, scope, method, evidence boundary, author/reviewer role, findings and limitations. A created date is not a reviewed date.

## Writing standard

Use direct, specific and actionable language. Define specialist terms and acronyms where needed. Separate requirements (must), recommendations (should) and optional practices (may). Avoid duplicate policy text; link to the canonical rule instead. Avoid unsupported promises, invented service levels, vague ownership and claims that automation provides human assurance.

## Links and references

Prefer relative links for repository files and canonical external URLs for official sources. Check case-sensitive paths. Do not link to a branch or generated route that does not exist. Where a public route is locale-specific, identify supported locales accurately. Cite material external claims close to the claim.

## Change control and acceptance

Before editing, identify the canonical owner document. Update dependent indexes and cross-references in the same PR where practical. Search for duplicate instructions and conflicting wording. Explain policy changes and migration requirements. Mark superseded guidance as deprecated and link to its replacement. Do not delete historical reports merely because a newer report exists.

A document is acceptable when a reader can identify its purpose, authority, scope, owner, required action, evidence basis, dependencies and current status without relying on informal knowledge. Internal links must resolve on the proposed branch. State known gaps rather than hiding them.
