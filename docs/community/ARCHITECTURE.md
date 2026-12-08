Phase 04 — Global Banking Community Architecture

Status: Public static foundation; member backend not deployed.
Hosting: Astro static output on GitHub Pages. Locales: en, fa, ar, zh-cn, es, hi, fr.

## Product boundary
The community is a professional knowledge and collaboration layer, not a generic social network. The public surface connects the existing knowledge taxonomy to topic areas, regional chapter frameworks, proposed research themes, events policy and contribution guidance.

The first release is static and deliberately does not accept personal data. It does not implement registration, login, profiles, private groups, messaging, event registration, research submissions, mentorship matching or moderator queues. No UI may imply those workflows are live.

## Canonical identity
- Existing knowledge domains remain authoritative for topic classification.
- Existing institution records remain authoritative for public organizations.
- Do not copy person or organization records into a second community identity store.
- Topic IDs are taxonomy references, not user-generated group IDs.
- Regional entries are geographic frameworks, not appointed country chapters.

## Static architecture
The source of community taxonomy is src/data/community.ts. The localized route is src/pages/[locale]/community/index.astro. It is generated at build time and has no write endpoint or member data store. Route pattern: /awesome-banking/{locale}/community/.

## Backend decision
GitHub Pages cannot safely provide user authentication, server-side authorization, private data storage or persistent user-generated content. Do not use browser-only password storage, localStorage role flags, client-side access checks or public JSON files as substitutes.

Candidate for a separately approved pilot: Cloudflare Workers for API enforcement, D1 for relational records, and a maintained OIDC identity provider. Supabase is an alternative. Self-hosted OIDC and Postgres are not justified at initial scale. This selection is provisional. Compare data regions, subprocessors, deletion/export, backup recovery and total cost before processing member data. No external account, database or credentials are created by this phase.

## Future data model
member; profile; profile_visibility; canonical organization reference; affiliation_claim; topic_membership; chapter; chapter_application; event; research_project; moderation_case; audit_event. Use opaque IDs, explicit lifecycle states and field-level visibility. Public rendering must use explicit allowlists, never object spreading or omission-based redaction.

## Roles and permissions
Roles are granted by authorized administrators, never self-selected during registration. Enforce permissions server-side on every request and deny by default.

| Capability | Visitor | Member | Verified professional | Contributor | Moderator | Research editor | Ambassador | Administrator |
|---|---|---|---|---|---|---|---|---|
| Read public pages | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| Edit own profile | No | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| Submit contribution | No | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| Review submissions | No | No | No | Scoped | Scoped | Research scope | No | Yes |
| Moderate content | No | No | No | No | Assigned scope | No | No | Yes |
| Approve research publication | No | No | No | No | No | Assigned scope | No | Yes |
| Manage chapter | No | No | No | No | No | No | Assigned chapter | Yes |
| Assign roles | No | No | No | No | No | No | No | Yes |

The matrix defines future policy; it does not mean roles are staffed or granted.

## Verification semantics
Email verified means control of an email address only. Professional and academic affiliation require reviewed evidence against canonical organization records. Organization representative status requires written authorization. Every claim needs issuer, evidence, scope, decision date, review date and revocation state. No badges are issued in the static release.

## Security and privacy requirements
OIDC Authorization Code with PKCE; secure HttpOnly SameSite cookies; CSRF protection; server-side authorization; strict input schemas; output encoding; CSP; safe URL validation; rate limits; abuse monitoring; MFA for privileged roles; encryption in transit and at rest; managed secrets; tested backups; audit logs; correction/export/deletion; retention schedules; incident response; DPIA screening and jurisdiction-specific review. Do not accept member data until controls are implemented and tested.

## Events, research and mentorship
Events require verified organizer, source, UTC timestamp, IANA time-zone identifier, language, format and registration destination. Research lifecycle: proposed, accepting contributors, active, review, published, completed, paused or withdrawn. Only approved, source-backed records may be active. Mentorship requires opt-in consent, safeguarding, private communications, clear boundaries, reporting and termination procedures.

## Analytics
Use aggregate counts only after a real backend exists and lawful basis, notice, retention and access controls are documented. Avoid individual behavioral profiles and suppress small cohorts where re-identification is possible.

## Release boundary
The public static route is publishable only after build, route, locale, link and accessibility checks pass. Backend capabilities remain unavailable until separately implemented, security-reviewed and deployed.