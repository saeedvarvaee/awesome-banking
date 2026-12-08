Phase 04 — Release Status and Acceptance Ledger

Branch: feature/phase-04-global-banking-community
Initial branch point: main at eae8498830eedcc56fecb06e4589edb651e706e3
Synchronized main: b26cb96add3e2733eb2fb25085c6af20ac027e8d (Phase 02 merged)
Production deployment: unchanged by this branch.

## Delivered in this branch
- [x] Seven-locale static community overview route.
- [x] Professional topic taxonomy linked to existing knowledge domains.
- [x] Six regional chapter framework entries without claiming active appointments.
- [x] Proposed research themes with explicit proposed status.
- [x] Empty event and member states that do not simulate live workflows.
- [x] Contribution, privacy, confidentiality and advice disclaimers.
- [x] Community architecture and capability boundary documentation.
- [x] Future roles and permission matrix.
- [x] Ambassador eligibility, approval, term, review and removal policy.
- [x] Security, privacy, data lifecycle and operational release requirements.

## Not delivered and not represented as operational
- [ ] Registration, login, logout or password recovery.
- [ ] Persistent member profiles or visibility controls.
- [ ] Email, professional, academic or representative verification.
- [ ] Private topic groups or messaging.
- [ ] Event registration, attendance or calendar integration.
- [ ] Research proposal intake, team formation or project updates.
- [ ] Mentorship matching, messaging or session planning.
- [ ] Reporting, blocking, moderation queue or appeals.
- [ ] Ambassador application, identity review or appointment.
- [ ] University or industry partnership workflow.
- [ ] Member analytics or behavioral tracking.
- [ ] Backend, database, identity provider or secrets.

## Required validation before merge
- [ ] Astro build and type check on final branch head.
- [ ] Seven generated community routes return HTTP 200 in preview.
- [ ] Topic links resolve to generated knowledge routes.
- [ ] Locale and RTL checks pass.
- [ ] Keyboard and axe checks pass for all seven routes.
- [ ] Responsive checks at 320px and desktop widths pass.
- [ ] Canonical, hreflang and sitemap output are correct.
- [ ] Existing full-site regression suite passes.
- [ ] GitHub Actions on the exact PR head complete successfully.
- [ ] Human review of Persian and Arabic content and navigation.
- [ ] Production deployment only after approved merge and successful deploy workflow.

## Release rule
A source branch or open pull request is not a production release. Do not mark Phase 04 complete until all applicable checks are green and live production routes have been verified after deployment. Backend-dependent criteria remain deferred until a separately approved backend phase.