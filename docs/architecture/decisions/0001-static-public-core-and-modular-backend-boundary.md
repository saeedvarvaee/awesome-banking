# ADR 0001: Static Public Core and Modular Backend Boundary

- **Status:** Accepted
- **Date:** 2026-12-08
- **Decision owners:** Repository maintainers
- **Scope:** Public website, future persistent community and institutional workflows

## Context

Awesome Banking currently uses Astro with `output: "static"` and GitHub Pages. Its public knowledge, research, directory, community-information and institute-information routes are generated at build time. The repository has typed TypeScript registries, seven locale routes and extensive build-time validation.

The public Community page explicitly states that member accounts and private interactions are not enabled on the static deployment. The Institute pages describe an institutional framework and governance material; their existence does not establish legal registration, accreditation, regulatory approval, active committees or partnerships.

GitHub Pages does not provide a server runtime, transactional database, server-side authentication or private API execution. Adding a database schema or a client-side form would not make those capabilities operational.

## Decision

1. **Keep the public knowledge platform static-first.** Public reading, search-index delivery, research catalogues, institutional reference data and localized editorial pages must remain available without a backend.
2. **Do not introduce a production backend in this change.** No verified production requirement, operational owner, deployment target, identity provider, email service, data-retention policy or privacy jurisdiction has yet been established by repository evidence.
3. **When persistent workflows become a funded and owned requirement, prefer a modular monolith over microservices.** Keep identity, membership, directory editorial workflows, community, events and institute governance as bounded modules with explicit interfaces and one transactional data boundary.
4. **Use PostgreSQL for relational transactional data** if and when the backend is approved. Require versioned migrations, foreign keys, unique constraints, transaction boundaries, audit events and documented deletion/retention behavior.
5. **Use versioned REST APIs described by OpenAPI 3.1** for the first integration boundary. Do not introduce GraphQL, event streaming or a dedicated search service without measured requirements.
6. **Prefer TypeScript for the first custom backend evaluation**, because the current maintained application and data model are TypeScript-based and a small team benefits from a shared language and validation ecosystem. Re-evaluate Go if measured throughput, concurrency, memory or operational constraints justify a separate service. Keep Python for analytical pipelines and research tooling unless a specific transactional use case justifies otherwise. Rust is not a default choice.
7. **Keep the backend deployable independently from GitHub Pages.** A backend outage must not prevent the public knowledge site from rendering. The frontend may consume public, cacheable API data progressively, with a useful static fallback for core content.

## Options considered

| Option | Decision | Reason |
|---|---|---|
| Keep all functionality in GitHub Pages | Retain for public editorial content only | Reliable and inexpensive, but cannot provide persistent authenticated workflows |
| Add a custom backend immediately | Defer | No evidenced operational owner, service configuration or approved data-processing boundary |
| Adopt Discourse or Zulip | Evaluate at the community procurement gate | Mature discussion products may reduce custom moderation and messaging work, but integration, hosting, identity and data-location requirements must be assessed |
| Adopt CiviCRM | Evaluate for membership and constituent workflows | Potentially reduces custom CRM work; operational fit and localization must be proven |
| Build microservices now | Reject | No demonstrated scale, team or independent deployment needs |
| Build a modular monolith later | Preferred conditional path | Keeps domain boundaries explicit while minimizing operational overhead |

## Required gates before backend implementation

A backend implementation proposal must include all of the following before production data is accepted:

- Named technical and operational owner, support expectations and incident contact.
- Product requirements and workflow acceptance criteria for each persistent feature.
- Data inventory and classification, including whether sensitive personal or institutional data is collected.
- Applicable privacy jurisdiction, lawful basis, retention schedule, deletion and export process.
- Hosting region, availability target, backup and restore objectives, recovery tests and monitoring.
- Authentication, account recovery, MFA policy where appropriate, authorization matrix and administrator separation.
- Email delivery and identity-provider configuration, including verified sending domains.
- Threat model, OWASP ASVS control selection, abuse prevention and security review.
- Database migration, backup, restore, audit and rollback procedures.
- Staging environment and a production deployment process with explicit approval.
- Cost estimate and a sustainable maintenance plan.

If these gates are not met, keep the affected capability clearly marked as proposed or unavailable.

## Consequences

### Positive

- Public knowledge remains independent of backend availability and vendor credentials.
- No fictional membership, discussion, event or institutional activity is implied by static pages.
- Backend complexity is introduced only when there is an accountable operating model.
- A future modular monolith can share domain contracts without coupling the public site to a server runtime.

### Trade-offs

- Authenticated community, private messaging, membership decisions and administrative workflows remain unavailable until a backend is deployed and verified.
- Static content changes continue through reviewed Git commits.
- Integration with an external community platform may require separate identity, moderation and data-governance decisions.

## Verification

The decision is reflected in the current Astro static-output configuration, the Community page's explicit capability disclosure, and the GitHub Pages deployment workflow. Revisit this ADR when a named product owner and an approved persistent-workflow requirement exist.
