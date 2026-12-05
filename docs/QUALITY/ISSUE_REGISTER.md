# Issue Register — Liquid Glass Redesign

Baseline: 0e36baa323212c7d53367071b171edd38581e5f6

| ID | Priority | Area | Finding / risk | Status |
|---|---|---|---|---|
| AB-001 | P1 | Preservation | Production branch must remain unchanged during redesign | Mitigated: independent backup and redesign branches created |
| AB-002 | P1 | Localization | Shared homepage component must render creator details consistently in all seven locales | Implemented; CI verification pending |
| AB-003 | P1 | Contact links | WhatsApp username deep link may depend on username activation and regional rollout | Implemented with visible handle; live resolution unverified |
| AB-004 | P2 | Accessibility | Copy controls need accessible names and feedback | Implemented; automated/manual audit pending |
| AB-005 | P2 | Performance | Glass blur and profile avatar are external/visual enhancements | CSS effects limited; runtime testing pending |
| AB-006 | P1 | Build | Astro type-check and production build must pass after changes | Pending CI |
| AB-007 | P1 | Regression | Existing routes, filters, data and language switching must remain functional | Partial: books route filters and locale path switching updated; full-site regression pending |
| AB-008 | P1 | Bookshelf | Locale switch previously reset the reader to the locale homepage | Fixed in redesign branch; browser verification pending |
| AB-009 | P2 | Bookshelf | Search/filter interface contained English-only labels and no empty result state | Fixed for seven locales; browser verification pending |
| AB-010 | P2 | Bookshelf | Remote book-cover failures could leave broken image elements | Fallback implemented for book-card images; live host verification pending |
| AB-011 | P2 | Bookshelf | Subject headings were not localized | Display labels localized for seven locales; source taxonomy preserved |

## Severity policy

P0 = critical outage or destructive data loss.
P1 = major functionality, deployment, routing or localization failure.
P2 = significant usability, accessibility or performance issue.
P3 = cosmetic or low-impact issue.

Do not mark an item resolved without an executed verification step.
