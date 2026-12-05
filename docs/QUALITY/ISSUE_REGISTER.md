# Issue Register — Awesome Banking Redesign and QA

Assessment base: production release `fc019d1c8d1bdc413af6c28cd81685d78a8a0c2b`
Pre-redesign baseline: `0e36baa323212c7d53367071b171edd38581e5f6`

| ID | Priority | Area | Finding / risk | Status |
|---|---|---|---|---|
| AB-001 | P1 | Preservation | Formal pre-redesign tag was not created | Open: backup branch and original SHA exist; tag remains outstanding |
| AB-002 | P1 | Localization | Full page-family and resource-content localization across seven locales is not verified | Open: category and resource registries exist; all-route audit outstanding |
| AB-003 | P2 | Contact links | WhatsApp username deep link depends on account username activation and link resolution | Implemented; live resolution unverified |
| AB-004 | P2 | Accessibility | Copy controls and interactive controls need keyboard/screen-reader audit | Source-level provisions exist; manual audit outstanding |
| AB-005 | P1 | Performance | Glass blur, image loading and CSS cost need runtime measurement | CSS implementation exists; Lighthouse/runtime measurement outstanding |
| AB-006 | P1 | Visual QA | No screenshot-based regression evidence at six requested viewport widths | Open |
| AB-007 | P1 | Regression | All route families and interactions need cross-locale regression testing | Partial: build/route validators exist; browser coverage outstanding |
| AB-008 | P1 | Language switching | Locale switch must preserve the route suffix and avoid linking to nonexistent translations | Route suffix preservation implemented; destination parity needs route-by-route verification |
| AB-009 | P2 | Bookshelf | Search/filter interface and subject headings were not fully localized | UI controls and subject display labels localized; catalogue body remains source-language content |
| AB-010 | P2 | Bookshelf images | Remote cover images may fail | Styled fallback implemented for book-card images; live host checks outstanding |
| AB-011 | P1 | Domain pages | All 35 domain pages across seven locales need route/content verification | Static route/data checks exist; browser and content parity review outstanding |
| AB-012 | P1 | Research and datasets | Dataset metadata completeness must not be inferred from catalogue presence | Open: verify coverage, frequency, units, series IDs, cadence, API access and verification dates per dataset |
| AB-013 | P2 | Media directory | Existence and completeness of a dedicated media/podcast experience is not verified | Open |
| AB-014 | P1 | Careers and regional banking | Dedicated route coverage and seven-locale parity require confirmation | Open |
| AB-015 | P1 | Glossary | Dedicated glossary route, multilingual equivalents and search behavior require confirmation | Open |
| AB-016 | P2 | Footer and contribution | Footer destinations, contribution path and language links require all-route verification | Open |
| AB-017 | P1 | Technical SEO | Canonical, hreflang, sitemap and metadata need generated-output validation for every route | Shared metadata and CI route checks exist; complete SEO audit outstanding |

## Severity policy

- P0: critical outage or destructive data loss.
- P1: major functionality, deployment, routing, data-integrity or localization failure.
- P2: significant usability, accessibility, performance or content-quality issue.
- P3: cosmetic or low-impact issue.

Do not mark an item resolved solely because source code exists. Record the exact test, route, viewport, tool/run and outcome that verifies the correction.

The evidence-based master requirement mapping is maintained in `docs/QUALITY/MASTER_PROMPT_ACCEPTANCE.md`.
