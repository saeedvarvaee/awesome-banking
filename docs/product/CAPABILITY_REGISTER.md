# Product Capability Register

**Reference date:** 2026-12-08  
**Architecture:** Static-first public platform  
**Authority:** This register describes repository-backed capability state. It is not a claim of legal, regulatory or institutional status.

## Status definitions

| Status | Meaning |
|---|---|
| Implemented — static | Public, read-only content or navigation exists in the generated website |
| Implemented — Git review | A contribution or editorial process exists through repository pull requests |
| Proposed | A design or policy exists, but the persistent workflow is not implemented |
| Not claimed | The project makes no assertion that the legal or institutional status exists |
| Deferred | Implementation is intentionally blocked pending operating requirements and approval |
| Production operational | Reserved for a deployed, configured and verified service. No capability in this register currently has this status |

## Current capability boundaries

The public Knowledge Hub, research catalogue, directory, Community overview and Institute framework are static website capabilities. They must not be described as proof of an interactive membership platform, a staffed professional network, an event-registration service or a legally constituted institute.

Community account creation, member profiles, private groups, messaging, membership review, event registration, moderation, appeals and mentorship are not available in the current static deployment.

The Institute pages publish a proposed framework. They do not establish incorporation, accreditation, regulatory authority, appointed committees, membership rights or formal partnerships.

The backend is deferred. The project does not currently evidence a production API runtime, transactional database, identity provider, email delivery service, private object storage, monitoring, backup/restore operation or incident-response service for member workflows.

## Operating rules

1. Every public product claim must map to a capability ID in `capability-status.json`.
2. Static publication must not be labelled as an operational workflow.
3. Proposed policy documents do not prove that a process is staffed, approved or active.
4. A production-operational status requires a deployed endpoint, configured dependencies, owner, privacy and retention controls, authorization tests, monitoring, recovery evidence and post-deployment verification.
5. External service outages must not make public static knowledge pages unavailable.
6. Changes to status require a reviewed code change and updated evidence paths.
7. Never publish member counts, active chapters, appointed roles, event attendance, institutional partners or service-level claims without auditable source evidence.

## Machine validation

Run `npm run check:capabilities` after the static build. The validator checks manifest structure, unique IDs, evidence paths, static output mode, seven-locale Community and Institute routes, and the explicit unavailable/proposed status disclosures.

This is a repository consistency control. It does not independently establish legal status, verify external services or replace security, privacy or human editorial review.


## Banking Risk & Prudential Simulation Lab

The Risk Lab is an educational static capability. It calculates simplified capital ratios, liquidity and stable-funding ratios, one-period expected credit loss and deterministic synthetic stress scenarios in the browser. Inputs are not transmitted or persisted.

Its calculations require user-supplied aggregate values after relevant regulatory adjustments. It does not classify HQLA, ASF or RSF, implement jurisdiction-specific requirements, measure IFRS 9 allowances, or provide supervisory stress testing. It must not be described as a production risk system or regulatory calculator. See [the methodology and limitations](../architecture/RISK_SIMULATION_LAB.md).
