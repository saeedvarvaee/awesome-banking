# ADR 0002: Retain static-first delivery and defer backend services

- **Status:** Accepted
- **Decision date:** 2026-12-08
- **Decision owners:** Project maintainers
- **Supersedes:** None
- **Related:** [ADR 0001](../adr/0001-static-astro-github-pages.md), [Community architecture](../../community/ARCHITECTURE.md), [Security and privacy operations](../../community/SECURITY-PRIVACY-AND-OPERATIONS.md)

## Context

The V3.0 target architecture includes identity, profiles, membership, discussions, events, committees and administration. The current production system is a read-oriented, seven-locale Astro static website deployed to GitHub Pages. Its public Community and Institute pages are explicitly documented as informational frameworks; they do not accept personal data or provide private interactions.

GitHub Pages cannot provide server-side authentication, authorization, transactional writes, private records, durable user-generated content or secure administrative workflows. Introducing a database or backend without an approved operating owner, data inventory, threat model, cost model, privacy review and recovery plan would create material risk without a demonstrated current user requirement.

## Decision

1. Retain Astro static generation and GitHub Pages for public knowledge, research, directory and institutional information.
2. Continue to improve static search, structured registries, editorial workflows, source provenance, localization, accessibility and build-time quality gates.
3. Do not implement browser-only authentication, localStorage role flags, public JSON write paths or decorative forms that imply operational workflows.
4. Do not deploy a database, identity provider, email service, community platform, queue, analytics platform or paid API until a concrete user workflow passes the V3.0 infrastructure decision gate and the owner approves the resulting ADR.
5. If backend capabilities are later approved, prefer a separately deployable modular monolith or mature platform integration while keeping public Knowledge Hub pages independently available.
6. Require threat modeling, privacy/data inventory, server-side authorization, data export, backup/restore, incident ownership, cost and exit strategy before implementation.

## Alternatives considered

### Build a custom backend now

Rejected. No current production user workflow requires private transactional data, and no approved hosting/operational owner is established.

### Integrate a community platform now

Rejected for this release. Discourse, Zulip, CiviCRM and Gatewaze have distinct domain fit and license/operational implications. Their presence does not justify immediate integration.

### Keep the static site but fake private workflows in the browser

Rejected. Client-side state is not secure authorization or persistent membership and would misrepresent product capability.

## Consequences

### Positive

- The public Knowledge Hub remains low-cost, portable and independent of community-service availability.
- No personal data is collected by a speculative feature.
- Existing static routes and build-time quality controls remain the production source of truth.
- Backend complexity is introduced only when operational need is evidenced.

### Trade-offs

- Accounts, member profiles, private discussions, event registration and administrative workflows remain unavailable.
- The public Community and Institute experiences must continue to disclose their maturity and limitations.

## Reconsideration triggers

Reopen this ADR only when the project has:
- an approved real user workflow and accountable product owner,
- a documented data inventory and jurisdiction/privacy assessment,
- an approved hosting and cost model,
- a threat model and security owner,
- a tested export and recovery strategy,
- an operational support and incident plan,
- a reviewed integration/license decision.

## Verification

The decision is reflected in the static deployment architecture, current Community/Institute source and their security/operations documentation. This ADR does not claim that any future backend has been deployed.
