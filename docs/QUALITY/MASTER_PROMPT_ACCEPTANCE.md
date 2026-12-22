# Master Prompt Acceptance Register

Date: 2026-12-05
Repository: https://github.com/saeedvarvaee/awesome-banking
Assessment base: `main` at `fc019d1c8d1bdc413af6c28cd81685d78a8a0c2b`
Working branch: `audit/complete-master-prompt-2026-12-05`

## Purpose and evidence rules

This register maps the visible requirements in the supplied Master Prompt to the current repository state. It separates source-code evidence, automated test evidence, browser evidence and work that has not been performed. A feature is not marked complete merely because a CSS selector, translation string or route file exists.

Status vocabulary:
- **Implemented, CI-verified**: source exists and a relevant automated check passed on the assessed commit.
- **Implemented, source-inspected**: source evidence exists, but the relevant runtime/browser check is not recorded.
- **Partial**: some locales, page families or behaviors are covered, but the stated scope is broader.
- **Not verified**: no sufficient evidence was found.
- **Not implemented**: required functionality or artifact is absent.

## Release and preservation baseline

- Current production main includes merge commit `fc019d1c8d1bdc413af6c28cd81685d78a8a0c2b` from PR #134.
- The redesign backup branch is `backup/pre-liquid-glass-redesign-2026-12-05`.
- The original pre-redesign commit recorded in the preservation document is `0e36baa323212c7d53367071b171edd38581e5f6`.
- The redesign work was merged into main. The backup branch remains the recovery reference.
- The preservation document reports that the requested formal tag was not created. Do not treat the tag requirement as complete.
- The current audit work is isolated on `audit/complete-master-prompt-2026-12-05`.

## Requirement-by-requirement assessment

| Master Prompt area | Current evidence | Status | Remaining acceptance work |
|---|---|---|---|
| 0. Complete product transformation | PR #134 delivered a limited redesign tranche, not a complete transformation | Partial | Finish all page families, localization, QA and documentation before calling the mission complete |
| 1. Project identity and architecture preservation | Astro 7.4.14, TypeScript, Tailwind 4, static output, GitHub Pages base path and seven locales are present in source | Implemented, source-inspected | Reconfirm all route families and data registries after each change |
| 2. Preservation point | Backup branch and original SHA are recorded; preservation document says formal tag was not created | Partial | Create a non-conflicting immutable tag if permitted; verify remote branch/tag and recovery procedure |
| 2. Separate redesign branch | Original redesign branch was created and later merged through PR #134 | Implemented | Continue on isolated follow-up branch; never force-push main |
| 3. Repository audit | Architecture and some risks are documented in WEBSITE_AUDIT.md | Partial | Complete inventory of all routes, assets, components, workflows, scripts and generated pages |
| 3. Live visual audit | No browser screenshot evidence is recorded | Not verified | Inspect production routes and capture 360, 390, 768, 1024, 1440 and 1920 px screenshots |
| 3. Technical audit | CI has Astro check/build, route/metadata/internal-link, domain, data, institution, README and project checks | Implemented, CI-verified on the prior release commit | Add explicit broken external-link policy, accessibility and HTML validation where feasible; rerun on this branch |
| 3. Seven-locale audit | Seven locale codes and localized category/resource registries exist | Partial | Audit every visible label and every generated route in all seven locales, including page-specific metadata and fallbacks |
| 3. Audit deliverables | WEBSITE_AUDIT.md and ISSUE_REGISTER.md exist, but contain partial findings and pending checks | Partial | Expand issue-level reproduction, root cause, verification and status evidence |
| 4. Creative direction | Premium glass direction and selective glass treatment are documented | Partial | Verify cohesive product identity and hierarchy across every page family |
| 5. Glass materials and effects | CSS glass treatments exist for navigation, cards, controls and selected heroes | Partial | Consolidate tokens/materials, verify fallback, contrast, blur cost and browser rendering |
| 5. Motion and interaction | Hover/focus and reduced-motion CSS exists | Partial | Audit menus, filters, tabs, dialogs, loading/empty/error states and keyboard interactions |
| 6. Reusable design system | Shared stylesheet and design-system documentation exist | Partial | Establish reusable component APIs only where repeated UI justifies them; remove duplicated/overlapping CSS |
| 7. Homepage | Shared LocaleHome renders the homepage for all seven locale routes; creator profile was added | Partial | Verify every localized homepage, statistics provenance, responsive behavior and all primary actions |
| 7. Knowledge Hub and 35 domain pages | Canonical 35-category registry, localized category title/description arrays, generated domain pages and source checks exist | Partial | Audit all 245 locale/domain combinations, source-document rendering, navigation, related resources and RTL |
| 7. Resource Library | Search/filter/provenance metadata and localized descriptions exist in source | Partial | Verify every filter, sort, metadata field, empty state and all seven locale labels |
| 7. Research & Data | Research landing route and dataset catalogue infrastructure exist | Partial | Validate all dataset metadata field-by-field; do not infer missing series IDs, units, cadence or API support |
| 7. Books and financial history | Bookshelf route, source Markdown catalogue and localized controls exist | Partial | Full bibliographic quality and visual QA; catalogue body is not natively translated into six other languages |
| 7. Courses and certifications | Existing learning/resource catalogues and learning routes exist | Partial | Verify provider, duration, cost, certification and official-link provenance where displayed |
| 7. Media and podcasts | Existing resource taxonomy may include media records | Not verified | Confirm dedicated route/page family, coverage, metadata and locale behavior |
| 7. Associations and professional networks | Institution register route and validation script exist | Partial | Audit jurisdiction/region coverage, membership fields and source provenance |
| 7. Careers | Career domain and related content are present in the repository | Partial | Confirm dedicated careers route and audit roles, skills, pathways and all locale variants |
| 7. Regional Banking | Regional banking domain/content is present in the wider project | Partial | Confirm region-level routes, taxonomy, source links and locale parity |
| 7. Glossaries | Glossary/terminology UI selectors and domain terminology validation are present in source | Partial | Confirm dedicated route and verify term definitions, language equivalents and search across locales |
| 7. Open-source projects | Project catalogue synchronization and verification scripts exist | Implemented, CI-verified on prior release commit | Re-run current synchronization/verification and audit license/maintenance claims |
| 7. Roadmap | Roadmap route and status-oriented content exist | Partial | Verify completed/in-progress/planned distinctions against actual merged code |
| 7. About and footer | Shared layout/navigation and homepage about section exist | Partial | Verify footer navigation, contribution, license, language links and all destinations |

## Confirmed technical architecture

- Astro 7.4.14, TypeScript 5.9.3 and Tailwind CSS 4.3.5.
- Static site output with GitHub Pages base `/awesome-banking`.
- Seven locales: `en`, `fa`, `ar`, `zh-cn`, `es`, `hi`, `fr`.
- Persian and Arabic are configured RTL.
- Shared layout emits canonical, Open Graph, JSON-LD and alternate-language links.
- CI runs type checks, production build, README parity, domain document checks, data checks, institution checks, open-source project checks and route/metadata/internal-link validation.

## Explicitly unverified

- Browser console and runtime errors on production.
- Screenshot-based visual regression at the six requested viewport widths.
- Full route crawl across every locale.
- Keyboard-only navigation and screen-reader review.
- Automated accessibility score and manual contrast audit.
- Lighthouse performance, accessibility, SEO and best-practices scores.
- External link availability beyond the existing checks.
- Full native translation of every resource record and page-specific content.
- Live visual confirmation of the deployed website.

## Acceptance gate

The project must not be described as fully complete until:
1. Every generated route is inventoried and checked in all seven locales.
2. All P0/P1 defects are fixed or explicitly accepted with rationale.
3. Build, data, route, citation and project validation pass on the final candidate commit.
4. Browser screenshots exist for all six viewport widths on representative page families.
5. RTL, keyboard, reduced-motion and contrast checks pass.
6. Remaining non-native translations and unavailable source metadata are explicitly labeled.
7. A final release record links the exact commit, CI runs and deployed version.

## Scope boundary

The user-provided prompt visible in the conversation ends at the heading for Phase Six, with its body cut off. This register covers only requirements actually visible through the supplied Phase Seven text. No unseen continuation is assumed.
