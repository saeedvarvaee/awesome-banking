Phase 04 — Security, Privacy and Operations

Status: Design requirements; no member backend is deployed.

## Current processing boundary
The public page is build-time content: taxonomy labels, regional frameworks, proposed themes and policy text. It does not collect names, emails, profiles, applications, messages, analytics identifiers or user-generated content. No authentication provider, database, API, analytics tracker or external form processor is configured.

## Data minimization
Collect only fields needed for a declared purpose. Country, organization, job title, biography, expertise, research interests, languages and public links should be optional unless a workflow demonstrates necessity. Do not collect date of birth, home address, government identity numbers, personal phone numbers or sensitive personal data for ordinary professional membership. Profile visibility must be field-specific and optional fields private by default. Users must preview, correct, export and request deletion of their public profile.

## Identity and authorization
Use maintained OIDC or managed identity. Prefer Authorization Code with PKCE, secure HttpOnly SameSite cookies, CSRF protection, session rotation and short session lifetimes. Never store bearer tokens in localStorage. Require MFA for privileged roles. Enforce authorization server-side for every object and action; deny by default; prevent IDOR through ownership and scope checks.

## Application security
Strict schemas and size limits; output encoding; maintained rich-text sanitizer; safe URL allowlist; rate limits; bot mitigation; abuse detection; anti-enumeration; restrictive CORS; CSP and security headers; dependency scanning; signed and replay-protected webhooks.

## Storage and operations
Encryption at rest and TLS in transit; least-privilege database credentials; hosting secret manager; no credentials or production exports in source control; encrypted and tested backups; documented RPO/RTO; audit privileged actions without logging passwords, tokens or unnecessary message contents.

## Privacy and jurisdiction
Before collecting member data, publish a privacy notice identifying controller, purposes, lawful bases, data categories, recipients/processors, international transfers, retention, rights and contact route. Map data flows and subprocessors. Screen for DPIA where processing is likely high risk. Assess UK GDPR, EU GDPR where applicable, and local laws in countries targeted or where data is processed. Determine transfer mechanisms and data residency from actual provider configuration. This is not legal advice or a completed compliance assessment.

## Retention and deletion
Set separate retention periods for accounts, verification evidence, moderation records, audit logs and backups. Delete or anonymize data when purpose ends, subject to documented legal holds. Propagate deletion to processors and backups according to a published schedule.

## Incident response
Designate an accountable security owner. Establish triage, containment, evidence preservation, notification assessment, remediation, recovery and post-incident review. Define contacts and escalation coverage; test the process.

## Launch checklist
- [ ] Identity provider and processor reviewed and authorized.
- [ ] Data-flow map, privacy notice and retention schedule approved.
- [ ] DPIA screening and transfer assessment completed where applicable.
- [ ] Threat model and abuse cases reviewed.
- [ ] Server-side authorization and row-level policies tested.
- [ ] Session, CSRF, XSS, injection, IDOR and rate-limit tests pass.
- [ ] MFA and privileged-role lifecycle tested.
- [ ] Export, correction and deletion verified.
- [ ] Backups restored in a recovery exercise.
- [ ] Audit log access and retention verified.
- [ ] Incident response owner and escalation path confirmed.
- [ ] Seven-locale accessibility review completed.
- [ ] Production configuration reviewed without exposing secrets.

No member data may be collected until this checklist is completed and the backend independently approved.