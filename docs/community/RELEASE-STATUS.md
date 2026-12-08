# Community Release and Capability Status

**Reference baseline:** main commit `7d54aa6e313edeb190233db9ee75e0cccb87986c`  
**Deployment model:** Astro static output on GitHub Pages  
**Locales:** en, fa, ar, zh-cn, es, hi, fr  
**Status:** Public informational foundation. No persistent member backend is deployed.

## Implemented public capabilities

- Seven-locale Community overview route.
- Professional topic taxonomy connected to existing knowledge domains.
- Six regional framework entries that do not claim active chapters or appointed representatives.
- Proposed research themes, explicitly distinguished from active projects.
- Empty event and member states that do not simulate live workflows.
- Contribution guidance, conduct standards, privacy and confidentiality disclosures.
- Community architecture, governance, role boundaries, security and privacy requirements.
- Product capability register at `docs/product/CAPABILITY_REGISTER.md`.

## Not implemented

- Registration, authentication, logout, account recovery or session management.
- Persistent member profiles, profile visibility, export or deletion service.
- Email, professional, academic or representative verification.
- Private groups, discussions, messaging, bookmarks or professional connections.
- Membership applications, decisions, renewals, suspension or appeals.
- Event registration, attendance, capacity management, calendar integration or payments.
- Research proposal intake, team formation, project management or member collaboration.
- Mentorship matching, private communications or session scheduling.
- Reporting, blocking, moderation queues, sanctions or appeals.
- Ambassador applications, identity review, appointment or chapter administration.
- A production API, database, identity provider, email sender, private storage, monitoring or backup service for member workflows.

## Required release checks

- [ ] Exact-head quality gate and Astro type check pass.
- [ ] Seven Community routes and seven Institute routes are generated.
- [ ] Topic links resolve to generated knowledge routes.
- [ ] Localized navigation and RTL checks pass.
- [ ] Keyboard and axe checks pass for all required routes.
- [ ] Responsive checks pass at mobile and desktop widths.
- [ ] Canonical URLs, hreflang and sitemap output are correct.
- [ ] Product capability register validator passes.
- [ ] Human review of Persian and Arabic content is recorded where required.
- [ ] Deployment workflow succeeds and post-deployment HTTP/browser checks verify the published routes.

## Release rule

An open pull request, source branch, passing local check or generated page is not a production release. A static information page is not a functioning member service. Backend-dependent criteria remain deferred until the operational gates in the architecture decision and security/privacy policy are approved.

The current static deployment must not collect member data or imply membership, partnership, active chapter, event registration or appointed community roles.
