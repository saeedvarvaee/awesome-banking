# Technical Architecture

**Project:** Awesome Banking  
**Document type:** Technical architecture and engineering standard  
**Status:** Proposed architecture baseline  
**Repository:** saeedvarvaee/awesome-banking  
**Primary deployment target:** GitHub Pages  
**Primary implementation language:** TypeScript  
**Reference language:** English  
**Supported content locales:** English, Persian, Arabic, Simplified Chinese, Spanish, Hindi, French

---

## 1. Purpose

This document defines the technical architecture, engineering constraints, delivery model, and quality requirements for Awesome Banking.

Awesome Banking is intended to be a durable, multilingual, curated knowledge resource for banking and the wider financial system. It is not simply a link collection, a personal portfolio, or a conventional marketing website. Its technical design must support careful editorial work, reliable resource discovery, multilingual publishing, transparent provenance, and gradual growth without introducing infrastructure that the project does not yet need.

The architecture is deliberately static-first. The initial product should be fast, secure, inexpensive to operate, straightforward to contribute to, and easy to maintain by a small team. A server, database, user-account system, or always-on application runtime is not part of the initial architecture.

This document defines the intended engineering constraints. Its status is a proposed architecture baseline, so a requirement is considered implemented only when repository code, workflows, settings or tests demonstrate it. Where a requirement is marked **MUST**, it is required for conformance to this architecture. **SHOULD** identifies a strong default that may be changed with a documented reason. **MAY** identifies an optional capability.

The architecture is a baseline, not a claim that every control has already been implemented. Actual implementation and conformance must be demonstrated by code, automated checks, and review.

## 2. Architectural objectives

The system is designed around the following objectives.

### 2.1 Product objectives

1. Make authoritative and useful banking knowledge discoverable across disciplines, regions, and levels of expertise.
2. Keep the distinction between an original source, an interpretation, a translation, and an editorial description clear.
3. Support seven locales without creating seven unrelated websites.
4. Make it possible to add, update, review, and retire resources through ordinary Git workflows.
5. Give readers useful navigation and search without requiring an account or collecting unnecessary personal information.
6. Preserve stable resource identities and links as the catalogue grows.
7. Make project maintenance feasible for a small, distributed contributor community.

### 2.2 Engineering objectives

- Static output wherever possible.
- Strong compile-time and build-time validation.
- Explicit content schemas and controlled taxonomies.
- Small, composable components with clear ownership.
- Accessible semantic HTML and progressive enhancement.
- Reproducible dependency installation and builds.
- Least-privilege CI/CD with no secrets exposed to untrusted pull requests.
- Automated checks that catch structural errors before publication.
- Measurable performance and accessibility requirements.
- Minimal vendor and platform coupling.
- Documentation for important decisions and operational procedures.

### 2.3 Non-goals for the initial release

The following capabilities are explicitly outside the first implementation unless a later decision record authorizes them:

- User registration, profiles, comments, or public editing accounts.
- A transactional database or server-side application API.
- A custom content-management system.
- Real-time personalization or recommendations.
- A proprietary analytics pipeline.
- A live financial-data terminal or market-data service.
- Paid subscriptions, payment processing, or advertising.
- Automated summaries presented as verified editorial analysis.
- A general-purpose discussion platform.
- A complex microservices, event-driven, or headless-backend architecture.

These exclusions are intentional. The project should establish content quality and reader value before introducing operational complexity.

## 3. Architectural principles

### 3.1 Static-first, dynamic only by evidence

The build process produces HTML, CSS, JavaScript, and static assets. Readers should be able to access the core catalogue without a live application server. Client-side JavaScript is an enhancement, not a prerequisite for reading the content.

A new dynamic service requires a written problem statement, an assessment of static alternatives, an operational owner, a security review, and an Architecture Decision Record (ADR).

### 3.2 Content is the product

The resource catalogue is the primary product asset. The interface exists to make it understandable and navigable. Content models, identifiers, provenance, taxonomy, and editorial quality therefore receive the same engineering attention as application code.

### 3.3 One canonical identity, multiple localized representations

A resource has one stable project identity. Its English, Persian, Arabic, and Simplified Chinese representations must refer to that same identity. Translations must not accidentally create duplicate resources or competing canonical records.

### 3.4 Validate at boundaries

Untrusted or loosely structured input must be validated when it enters the repository, when content is parsed, and when links or metadata are rendered. TypeScript types alone are not runtime validation.

### 3.5 Prefer explicitness over hidden behavior

Routes, locale fallbacks, external-link behavior, publication status, resource lifecycle, and deployment configuration must be visible and documented. Avoid implicit conventions that are difficult for a new maintainer to discover.

### 3.6 Progressive enhancement

Semantic HTML must provide the essential experience. Search enhancements, filtering interactions, theme controls, and other client-side behavior must preserve a useful baseline when JavaScript is unavailable or fails.

### 3.7 Accessibility is an architectural property

Accessibility is not a final visual polish phase. It affects document structure, routing, components, content authoring, language metadata, bidirectional text, forms, search, data visualization, and testing. The implementation target is WCAG 2.2 Level AA, subject to actual verification.

### 3.8 Small, reversible decisions

Prefer established tools, simple deployment, and limited dependencies. Introduce abstractions only when they remove demonstrated duplication or risk. Important irreversible or cross-cutting decisions must be recorded in ADRs.

### 3.9 No false precision

The interface must distinguish publication dates, last-reviewed dates, source update dates, and the date on which the project checked a resource. It must not imply that a link, institution, regulation, or dataset is current merely because it appears in the catalogue.

## 4. System context and high-level architecture

### 4.1 System context

The primary actors and external systems are:

- **Readers:** browse topics, institutions, resource types, regions, and languages.
- **Contributors:** propose new resources, corrections, translations, and documentation changes.
- **Editors and maintainers:** review provenance, quality, categorization, translations, and releases.
- **GitHub:** source control, pull requests, issue tracking, and repository automation.
- **Build system:** validates content and produces the static site.
- **GitHub Pages:** serves the published static output.
- **External publishers:** central banks, regulators, international organizations, universities, standards bodies, research publishers, financial institutions, and other resource owners.

The project does not control external publishers or guarantee the availability, accuracy, licensing, or permanence of their material. It records useful provenance and makes reasonable checks, while keeping responsibility boundaries explicit.

### 4.2 Logical architecture

The system consists of the following layers:

1. **Editorial source layer:** typed TypeScript category and resource registries, localized metadata, practical category guides, and project documentation stored in Git.
2. **Content validation layer:** schemas, cross-record checks, locale integrity checks, internal-link checks, and editorial rules.
3. **Presentation layer:** Astro layouts, pages, components, styles, and localized route handling.
4. **Build layer:** Astro static generation, asset processing, and generated-output validation.
5. **Delivery layer:** GitHub Actions build and verification jobs, followed by GitHub Pages deployment.
6. **Reader layer:** browser-delivered static documents, navigation, category guides, resource listings and research references.

### 4.3 Data flow

A typical publication flow is:

1. A contributor opens an issue or proposes a pull request.
2. The contributor adds or edits a resource record in the prescribed structure.
3. CI validates schemas, identifiers, locales, taxonomy values, and internal references.
4. An editor reviews the original source, provenance, suitability, metadata, licensing notes, and translation quality.
5. The pull request is approved and merged to the default branch.
6. CI builds the complete site and generates the search index.
7. Automated quality gates run against the generated output.
8. The deployment job publishes the validated artifact to GitHub Pages.
9. Scheduled or editorial reviews identify stale metadata, changed URLs, and resources that should be updated or retired.

No runtime write path exists in the initial system. Published content changes through reviewed repository commits.

### 4.4 Deployment topology

The initial deployment topology is intentionally simple:

    Contributor
        |
        v
    GitHub Pull Request
        |
        v
    Validation and Review
        |
        v
    Merge to main
        |
        v
    GitHub Actions
        |
        +--> Content validation
        +--> Type and build checks
        +--> Citation metadata validation
        +--> Static output validation
        |
        v
    GitHub Pages
        |
        v
    Reader browser

GitHub Pages is a static host. The site must not assume server-side rendering, server middleware, runtime filesystem access, or API routes are available in production.

## 5. Technology choices

### 5.1 Current technology baseline

The table records technologies verified in the current repository. It does not list aspirational tools as if they were installed or in production.

| Concern | Current implementation | Evidence / boundary |
|---|---|---|
| Static site framework | Astro 7.4.14 | `package.json`; static output in `astro.config.mjs` |
| Application language | TypeScript | Astro pages, components and data registries |
| Styling | Tailwind CSS v4 through Vite, plus CSS custom properties | `package.json`, `astro.config.mjs`, `src/styles/` |
| Canonical content data | Typed TypeScript registries | `src/data/knowledge.ts` and adjacent locale/guide files |
| Validation | Astro checks, registry checks, generated-site checks and citation validation | `npm run check`, `npm run test:data`, `npm run test:site`, GitHub Actions |
| Package management | npm with committed lockfile | `package-lock.json`; automation uses `npm ci` |
| CI/CD | GitHub Actions | `.github/workflows/ci.yml` and `deploy.yml` |
| Hosting | GitHub Pages | Static artifact deployed from `main` |
| External-link monitoring | Scheduled Node.js script | `scripts/check-resource-links.mjs`; HTTP reachability only |

The current package manifest declares `@axe-core/playwright` and `playwright-core` as development dependencies. `scripts/test-live-site.mjs` uses these packages for sitemap-driven live browser checks, including axe scans, and the `test:browser` script invokes it. However, the reusable `quality-gate.yml` workflow inspected on 2026-12-08 does not invoke `npm run test:browser`; its `test:site` command runs generated-output checks, including the static HTML audit in `scripts/check-accessibility.mjs`. A separate live-browser workflow is proposed in open PR #263 but is not present in the inspected main revision. Dependency presence and a runnable script therefore do not establish required CI coverage. Pagefind, Vitest, Prettier and ESLint are not declared in the current package manifest. Introduce additional tooling only when a concrete need justifies its maintenance cost and the repository is updated to use it.

### 5.2 Framework selection rules

Astro is the default for the public website because the product is predominantly editorial and read-oriented. It produces static pages without requiring a client-side application for every route.

Do not introduce a second frontend framework merely to implement isolated interactions. If a component needs client-side state, use a small, isolated island and hydrate only that component.

A move to another framework requires an ADR comparing:

- Content authoring and validation.
- Static output and hosting constraints.
- Accessibility and localization.
- Build performance and maintenance.
- Client JavaScript cost.
- Migration cost and URL preservation.
- Long-term contributor familiarity.

### 5.3 Styling rules

Tailwind CSS is the implementation utility layer. The project's design system remains the source of truth for colors, spacing, typography, focus indicators, borders, motion, and component behavior.

Design tokens must be consumed through semantic CSS variables or a clearly mapped Tailwind theme. Avoid duplicating raw color values throughout components. A new component-specific value must either use an existing token or be documented as a deliberate exception.

### 5.4 Dependency policy

- Use the package manager selected by the repository and commit its lockfile.
- CI MUST use the deterministic lockfile installation command, such as npm ci for an npm-managed project.
- Do not commit generated dependency directories.
- Avoid duplicate libraries that solve the same problem.
- Prefer maintained packages with clear ownership, a reasonable release history, and a license compatible with the project.
- Review transitive dependencies for material security or licensing concerns.
- Remove unused dependencies rather than allowing them to accumulate.
- Use automated dependency update proposals, but require normal review and CI before merging.
- Do not blindly merge automated updates or treat an automated vulnerability score as a complete risk assessment.

## 6. Repository and application structure

The directory map below reflects the current repository. It is intentionally smaller than a conventional full-stack application because the site is statically generated and maintained through Git.

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/
│   └── workflows/
├── docs/
│   ├── adr/
│   └── assets/
├── public/
├── scripts/
├── src/
│   ├── components/
│   ├── data/
│   ├── layouts/
│   ├── pages/
│   │   └── [locale]/
│   └── styles/
├── README*.md
├── package.json
├── package-lock.json
├── astro.config.mjs
└── tsconfig.json
```

### 6.1 Directory ownership

- **src/components:** reusable Astro presentation components. Components should not become hidden owners of the canonical resource registry.
- **src/data:** current source of truth for banking categories, resource records, locale metadata, localized category labels, localized resource summaries and practical category guides.
- **src/layouts:** shared page shells and document-level structure.
- **src/pages:** static route definitions and localized page composition, including the [locale] knowledge, resource and research routes.
- **src/styles:** global styles and design tokens.
- **scripts:** repository validation, social-preview generation and maintenance tasks that do not belong in the browser bundle.
- **docs/adr:** architecture decisions and their supersession history.
- **.github/workflows:** CI, citation validation, Pages deployment and scheduled resource monitoring.

The current implementation does not contain an Astro Content Collections directory, a database, a server-side API, or a separate test framework. Do not document these as shipped components. A future migration to Content Collections or a dedicated test suite requires a concrete benefit, a migration plan and an updated architecture decision.

## 7. Content architecture and data model

### 7.1 Content is structured data

Every resource must be represented by a validated record. A resource must not be added as an unstructured link buried in a long page.

The current content registry is implemented as typed TypeScript data in src/data/knowledge.ts, with supporting locale and guide data in adjacent files under src/data/. Build-time checks in scripts/check-data.mjs validate category IDs, resource IDs and URLs, category references, localized coverage and guide coverage. Astro and TypeScript diagnostics run separately through npm run check. Astro Content Collections are not currently used. Their adoption is a possible future refactor, not a description of the shipped system.

### 7.2 Resource identity

Every work or resource receives a stable, project-controlled identifier.

Requirements:

- IDs MUST be unique across the full catalogue, not merely within one locale.
- IDs MUST remain stable when titles, descriptions, URLs, or translations change.
- IDs SHOULD be lowercase and URL-safe.
- IDs MUST NOT encode a mutable category or language.
- A translated record MUST retain the same canonical resource identity.
- Retired IDs MUST NOT be reused for a different resource.

Use a separate slug for route presentation if the title or route naming requires it. Identity and presentation are different concerns.

### 7.3 Recommended resource fields

The first schema should be intentionally strict about identity and provenance, while allowing optional descriptive fields.

| Field | Type | Requirement | Meaning |
|---|---|---|---|
| id | string | Required | Stable project-wide resource identity |
| locale | enum | Required | en, fa, ar, zh-cn, es, hi, or fr |
| translationKey | string | Required | Connects localized representations |
| title | string | Required | Localized display title where appropriate |
| description | string | Required | Concise, factual explanation of the resource |
| canonicalUrl | URL | Required for external resources | Primary source location |
| sourceName | string | Required | Publisher, institution, journal, or organization |
| resourceType | enum | Required | Controlled type such as report, paper, dataset, standard, course, tool, or website |
| categories | string array | Required | One or more controlled top-level categories |
| topics | string array | Required | Controlled or reviewed subject tags |
| languages | string array | Required | Languages available in the original resource |
| regions | string array | Optional | Geographic or jurisdictional relevance |
| authors | string array | Optional | Named authors where known |
| publicationDate | date | Optional | Original publication date, when known |
| sourceUpdatedAt | date | Optional | Publisher's update date, when explicitly available |
| dateAdded | date | Required | Date first accepted into the project |
| lastReviewedAt | date | Required after editorial review | Date the project last checked the record |
| access | enum | Required | open, registration-required, paid, restricted, or unknown |
| format | string array | Optional | PDF, HTML, dataset, video, software, and similar formats |
| status | enum | Required | draft, published, needs-review, or archived |
| featured | boolean | Required | Editorial selection flag, default false |
| license | string | Optional | License for the original material, when known |
| notes | string | Optional | Internal editorial note, not necessarily public |
| relatedIds | string array | Optional | IDs of related catalogue records |

This is a conceptual contract. The final field names and types must be encoded in the actual schema and documented for contributors. Public and internal fields must be separated deliberately. Internal editorial notes must never be rendered into public pages.

### 7.4 Example resource record

A record should be readable in a pull request and easy to audit. An illustrative YAML frontmatter record follows:

    ---
    id: bis-annual-economic-report
    locale: en
    translationKey: bis-annual-economic-report
    title: Annual Economic Report
    description: The Bank for International Settlements' annual analysis of global monetary, financial, and economic developments.
    canonicalUrl: https://www.bis.org/publ/arpdf/ar2024e.htm
    sourceName: Bank for International Settlements
    resourceType: report
    categories:
      - central-banking
      - monetary-policy
    topics:
      - financial-stability
      - monetary-economics
    languages:
      - en
    regions:
      - global
    publicationDate: 2024-06-30
    dateAdded: 2026-01-15
    lastReviewedAt: 2026-01-15
    access: open
    format:
      - html
      - pdf
    status: published
    featured: false
    ---

    The body contains a concise editorial description, scope, and practical relevance.
    It should not reproduce substantial portions of the original report.

The example demonstrates format only. Dates, availability, titles, and URLs must be verified before an actual record is published.

### 7.5 Schema validation

The content schema MUST validate:

- Required fields and non-empty strings.
- Locale membership in the approved locale registry.
- Valid URL syntax for external links.
- Valid ISO-style dates and sensible date relationships.
- Allowed resource types, access values, and statuses.
- Non-empty and valid taxonomy references where required.
- Unique IDs and valid translation keys.
- Allowed values for arrays and boolean fields.
- Maximum lengths for titles and descriptions where the interface requires limits.
- Explicit status handling so draft or archived records are not accidentally published.

Cross-record validation MUST run separately where a single-record schema is insufficient. Examples include duplicate IDs, missing translations, inconsistent shared metadata, invalid related IDs, and taxonomy references to unknown values.

A schema-valid record is not automatically editorially approved. Technical validity and editorial suitability are separate gates.

### 7.6 Content body rules

Resource descriptions should help readers decide whether a source is relevant. They should state what the source covers, who publishes it, and why it may be useful.

The project SHOULD distinguish:

- **Publisher metadata:** facts supplied by the source publisher.
- **Project metadata:** category, topic, review date, and editorial classification.
- **Editorial description:** the project's own concise explanation.
- **Translation:** a localized version of the project's editorial text.
- **Analysis:** a separately authored interpretation, with its own author and evidence.

Do not present editorial descriptions as quotations from the publisher. Use quotation marks and attribution only when reproducing a short, clearly attributed quotation is necessary and permitted.

### 7.7 Resource lifecycle

A resource follows an explicit lifecycle:

1. **Proposed:** submitted but not yet reviewed.
2. **Under review:** provenance, relevance, metadata, and link are being checked.
3. **Published:** approved and visible in the public catalogue.
4. **Needs review:** a meaningful change or uncertainty requires a fresh check.
5. **Archived:** no longer recommended for ordinary discovery, but retained when historical or research value justifies it.
6. **Removed:** deleted only when there is a clear reason, such as an invalid record, legal concern, duplicate, or security issue.

Draft and proposed content MUST NOT leak into public builds. Archival should be preferred over silent deletion when preserving history is useful and lawful.

A broken external link does not automatically prove that a resource is invalid. The editor should look for a publisher-maintained replacement, an official archive, or a stable landing page before changing the record.

### 7.8 Provenance and review dates

A publication date is not a project review date. A publisher update date is not a publication date. The interface and content model must keep these concepts separate.

The project SHOULD show a review date only when a real editorial check occurred. Automated link checks must not be represented as substantive content review.

For changing material such as regulations, supervisory guidance, statistics, and live datasets, the resource record should explain the jurisdiction and time scope where relevant. A static catalogue entry must never imply real-time regulatory or market status.

## 8. Multilingual architecture

### 8.1 Locale registry

The current site publishes seven locale routes:

| Locale | Language | Direction |
|---|---|---|
| en | English | LTR |
| fa | Persian | RTL |
| ar | Arabic | RTL |
| zh-cn | Simplified Chinese | LTR |
| es | Spanish | LTR |
| hi | Hindi | LTR |
| fr | French | LTR |

Locale identifiers must be used consistently in routes, metadata, language attributes, localized records, alternate-language links and validation checks. Translation completeness is content-specific and must not be inferred from the existence of a locale route.

### 8.2 Route convention

Localized pages should use an explicit language prefix:

- /en/ for English
- /fa/ for Persian
- /ar/ for Arabic
- /zh-cn/ for Simplified Chinese
- /es/ for Spanish
- /hi/ for Hindi
- /fr/ for French

The root route should provide a deliberate language-selection or default-language experience. Do not rely solely on browser-language detection or a JavaScript redirect. A reader must be able to reach a language edition predictably.

Route generation must respect Astro's configured base path. A project hosted at a GitHub Pages repository URL lives below a path prefix. All internal links, assets, canonical URLs, sitemap entries, and search routes must work under that prefix.

### 8.3 Translation model

English is the reference language for editorial consistency. This does not mean every resource must have all seven localized representations before it can be published.

The project MUST:

- Mark the locale of every content record.
- Link translations through a stable translation key.
- Preserve the canonical resource ID across localized representations.
- Avoid machine-translated text being presented as editor-reviewed translation.
- Make missing translations explicit in the language switcher.
- Keep factual metadata aligned across translations unless a locale-specific difference is documented.
- Support language-specific titles and descriptions where translation is appropriate.
- Preserve source titles in their original language when translation would make identification harder.

A missing translation should link to the corresponding available edition or to a clear message. It must never silently show Persian text under an English language declaration, or vice versa.

### 8.4 Directionality and typography

The document root must expose the correct language and direction. RTL pages must use logical CSS properties such as margin-inline-start, padding-inline-end, and text-align: start rather than hard-coded left/right assumptions.

The visual system should use:

- Inter for appropriate Latin-script interface text.
- Vazirmatn for Persian.
- Noto Sans Arabic or an equivalent reviewed Arabic typeface.
- Noto Sans SC for Simplified Chinese.
- JetBrains Mono for code and technical identifiers where suitable.

Font loading should be local where licensing permits and performance justifies it. Use appropriate subsets and weights. Avoid loading every weight and script on every page.

Mixed-direction content requires explicit handling. URLs, identifiers, account-like strings, formulas, dates, and financial notation may need isolated directional spans. Do not reverse text manually or use visual-order hacks.

### 8.5 Translation completeness

Translation completeness should be measured at page and content level. A language edition can be published before it is fully translated, but the interface must not imply completeness.

CI SHOULD report:

- Missing translated records.
- Missing localized navigation labels.
- Missing page titles and descriptions.
- Missing language metadata.
- Orphaned translations.
- Conflicting shared metadata.
- Broken language-switcher destinations.

Hard failure should be reserved for structural errors. A documented policy may allow incomplete coverage while the project grows.

### 8.6 Search and locale boundaries

A future search index must be generated from the built site and expose the correct locale-specific documents. Search results must identify the language of the result and must not present one locale as another.

Search can offer a language filter or separate locale-aware interfaces. Cross-language search should not be claimed unless a tested implementation actually supports it.

## 9. Information architecture and routing

### 9.1 Route design

Routes should be stable, descriptive, and independent of mutable taxonomy labels where practical.

Recommended route families:

- Locale home page.
- Category landing page.
- Topic landing page.
- Resource detail page.
- Institution profile page.
- Editorial guide page.
- Search page.
- About, methodology, contribution, and governance pages.

A resource route should be based on its stable slug or ID, not on its current category path. This prevents a category reorganization from breaking saved links.

### 9.2 Navigation model

Primary navigation should prioritize the reader's main discovery tasks rather than expose every taxonomy term at once.

Use a restrained hierarchy:

- Discover or explore.
- Categories and topics.
- Institutions.
- Research and data.
- Guides.
- About the project.

Navigation labels must be localized. The active locale, active section, and current page should be programmatically identifiable, not conveyed only through color.

### 9.3 Internal links

Internal links MUST be generated through a base-path-aware route helper or equivalent centralized mechanism. Components must not hard-code root-relative URLs that fail when the site is deployed under a repository prefix.

Internal links should be checked for:

- Existing destinations.
- Correct locale.
- Correct route casing.
- No accidental double base path.
- No references to unpublished records.

### 9.4 Redirects and URL changes

GitHub Pages does not provide general-purpose server redirect rules in the same way as a configurable application server. When a published route must change, use a static redirect page or a documented compatibility page where feasible.

Before changing a public URL:

1. Confirm the old route and its incoming references.
2. Add a compatibility route where practical.
3. Update internal links and sitemap data.
4. Document the change when it materially affects users.
5. Keep canonical metadata consistent.

Do not casually rename IDs or route slugs after publication.

## 10. Presentation architecture

### 10.1 Component boundaries

Components should be organized around a clear responsibility and stable interface.

Examples:

- SiteHeader: global navigation and locale access.
- SiteFooter: project information and policy links.
- Breadcrumbs: structured location context.
- ResourceCard: compact summary of a resource.
- ResourceMetadata: source, type, access, date, and language.
- ResourceList: repeated resource summaries.
- CategoryNavigation: taxonomy navigation.
- SearchForm: accessible search input and submission.
- SearchResults: result presentation and empty states.
- LanguageSwitcher: locale-aware navigation.
- ExternalLink: consistent external-link treatment.
- Pagination: where a page genuinely needs pagination.

A component should not become a dumping ground for unrelated page logic. Avoid components with many Boolean props that create ambiguous combinations. Prefer clear variants or separate components when behaviors are meaningfully different.

### 10.2 Server-rendered defaults

Astro components should render useful HTML at build time. Use client hydration only for interactive behavior that cannot be handled with ordinary links, forms, or native browser capabilities.

A component must not require JavaScript merely to display the title, description, source, or core navigation of a resource.

### 10.3 Design system integration

Implementation must conform to:

- docs/BRAND_GUIDELINES.md
- docs/DESIGN_TOKENS.md
- docs/ACCESSIBILITY.md

The design system defines the intended visual language. This architecture defines how that language is implemented and tested.

Use semantic token names in components. Keep component styles close to the component or in a clearly owned style module. Avoid global selectors that unintentionally change unrelated content.

### 10.4 Theme behavior

A light and dark theme may be supported, but theme selection must not compromise contrast, focus visibility, chart legibility, or content hierarchy.

A theme preference should not require an account. If stored locally, it must fail safely when storage is unavailable. The default must remain readable without JavaScript.

### 10.5 Images and media

Use images only when they add editorial or explanatory value. Decorative assets must not create unnecessary page weight.

- Provide meaningful alternative text for informative images.
- Use empty alternative text for purely decorative images.
- Define intrinsic dimensions to reduce layout shift.
- Prefer responsive formats and sizes.
- Use lazy loading for below-the-fold content where appropriate.
- Do not hotlink unstable third-party images as a default content strategy.
- Record licensing and attribution where required.
- Do not imply endorsement by an institution because its logo appears in a directory.

## 11. Future search architecture (not currently shipped)

### 11.1 Static search model

A dedicated search engine is not currently included in the production dependency manifest. If full-text search becomes a demonstrated reader need, Pagefind is one candidate because it can index generated HTML without a separate database or continuously running service. It must not be described as shipped until it is integrated and tested.

Search is a discovery feature, not a guarantee of exhaustive semantic retrieval. The interface should describe its scope honestly.

### 11.2 Indexed content

The index should include public, published pages and resource records. It should exclude:

- Draft content.
- Internal editorial notes.
- Hidden test fixtures.
- Administrative or private documentation.
- Pages intentionally excluded from discovery.

If Pagefind is adopted, use its indexing attributes and build configuration deliberately. Do not rely on CSS visibility alone to hide private or irrelevant material from an index.

### 11.3 Search behavior

The initial search experience should support:

- Full-text search over published material.
- Clear result titles and descriptions.
- Visible locale information.
- A useful no-results state.
- Keyboard operation.
- Screen-reader labels and status announcements.
- Clear query reset behavior.
- Stable result links.

Filters should be added only when the underlying metadata is reliable. Useful candidates include locale, category, resource type, access model, and region.

### 11.4 Search performance and failure behavior

The search index should be loaded only when the search feature is used or when its presence is necessary for the page. Avoid loading a large index on every page.

If search initialization fails, the page must display a comprehensible error state and preserve access to ordinary navigation. Search failure must not make the rest of the site unusable.

### 11.5 Search validation

CI should verify that:

- A Pagefind index is produced, if Pagefind has been adopted.
- Published content is searchable.
- Draft and private content are absent.
- Localized pages are indexed with the expected language context.
- Search assets are included in the deploy artifact.
- Result URLs work under the configured base path.

## 12. SEO, metadata, and machine-readable structure

### 12.1 Page metadata

Every indexable page should have:

- A unique, meaningful title.
- A concise, page-specific description.
- A canonical URL.
- A correct language declaration.
- An appropriate robots directive.
- Social preview metadata where useful.

Do not generate identical descriptions for every route. Do not stuff metadata with repetitive keywords.

### 12.2 Canonical URLs and localization

Canonical URLs must use the actual public origin and the correct path prefix. Alternate-language links must point only to real localized pages.

Do not emit an alternate-language link merely because a translation key exists. The corresponding route must be built and published.

### 12.3 Sitemap and robots policy

Generate a sitemap from public routes. Exclude drafts, archived material that is intentionally hidden, private documents, and non-canonical duplicates according to the publishing policy.

The robots file must reflect the actual deployment environment. Preview builds must not accidentally advertise themselves as the canonical public site.

### 12.4 Structured data

Structured data MAY be used where it accurately describes a page, such as a CreativeWork or Article where applicable. It must not invent ratings, endorsements, authorship, publication dates, or institutional relationships.

JSON-LD values must come from validated page data. Avoid generating schema markup simply to increase search-engine decoration.

### 12.5 Social previews

Social preview images should be consistent with the brand system and legible when displayed at small sizes. They should not contain misleading claims or imply that an external institution endorses the project.

## 13. Performance and resilience

### 13.1 Performance strategy

The site should prioritize:

- Small HTML and CSS payloads.
- Minimal client-side JavaScript.
- Limited font weights and subsets.
- Optimized, correctly sized images.
- No unnecessary third-party scripts.
- Predictable layout dimensions.
- Efficient list and detail-page rendering.
- On-demand search loading.

Static generation reduces runtime complexity, but it does not automatically make a site fast. Output size, asset loading, fonts, and interaction code still require measurement.

### 13.2 Core Web Vitals

Measure user-facing performance using appropriate lab and, when available, field data. Treat current Core Web Vitals thresholds as external standards that may evolve.

The engineering team should establish a baseline and track regressions rather than make unverified performance claims.

### 13.3 Initial performance budgets

The following are proposed engineering budgets, not measured current results:

| Metric | Initial target |
|---|---|
| JavaScript on a typical content page | No unnecessary framework runtime; keep page-specific client code minimal |
| Layout shift | Aim for CLS at or below 0.1 |
| Largest Contentful Paint | Aim for 2.5 seconds or less under representative conditions |
| Interaction to Next Paint | Aim for 200 ms or less under representative conditions |
| Font loading | Load only the scripts and weights required by the page |
| Images | Responsive dimensions and modern formats where supported |
| Third-party scripts | Zero by default |

Budgets should be reviewed against real device profiles, network conditions, and the actual content mix.

### 13.4 Resilience

The site should remain useful when:

- JavaScript is disabled.
- A search asset fails to load.
- A third-party publisher is unavailable.
- A font fails to load.
- A browser blocks optional storage.
- A remote image is unavailable.

Core text and navigation must not depend on third-party runtime services.

### 13.5 Caching and asset naming

Use content-hashed build assets where the framework provides them. Avoid manually versioning every asset unless required. Ensure that HTML and search-index updates are deployed as one coherent artifact.

## 14. Accessibility engineering

Accessibility requirements are defined in detail in docs/ACCESSIBILITY.md. The following architecture-level requirements are mandatory:

- Semantic landmarks and a logical heading hierarchy.
- Keyboard access to all interactive controls.
- Visible focus indicators.
- Correct accessible names and form labels.
- Correct language and text direction for each localized page.
- Sufficient contrast in every supported theme.
- Reflow and zoom support.
- Accessible search, filters, validation, and empty states.
- Meaningful alternatives for informative images.
- Tables with appropriate headers and captions when needed.
- Text alternatives or data tables for meaningful charts.
- Reduced-motion support.
- No information conveyed by color alone.

Automated tools are necessary but insufficient. Releases require manual keyboard checks and representative screen-reader checks. Conformance must not be claimed solely because an automated scanner reports no violations.

## 15. Security architecture

### 15.1 Threat model

The initial threat model includes:

- Malicious or compromised dependencies.
- Compromised GitHub Actions or third-party actions.
- Malicious pull requests and untrusted workflow input.
- Accidental publication of internal editorial data.
- Unsafe or misleading external URLs.
- Script injection through content or MDX.
- Unauthorized changes to the default branch.
- Exposed repository, deployment, or personal credentials.
- Supply-chain compromise of generated assets.
- Misleading content that appears to be an official statement from a regulator or institution.

The static architecture reduces the attack surface by avoiding a public application server and database, but it does not remove source-control, dependency, workflow, or content risks.

### 15.2 Content security

Markdown content is data, not a trusted instruction to the browser. The implementation must sanitize or safely render any content path that could emit raw HTML.

MDX should be used sparingly because it can execute imported components and expressions at build time. Contributions must not be allowed to import arbitrary components, execute code, or access secrets through content files.

External URLs must be validated. Reject dangerous schemes such as javascript: and data: for ordinary resource links. Render external links with safe browser attributes where a new tab is used.

Never inject contributor-controlled strings through unsafe HTML APIs. If raw HTML is unavoidable, document its use and add a security review.

### 15.3 Secrets

A static website build should not require production secrets. Do not place API keys, personal access tokens, passwords, private contact details, or sensitive contributor data in the repository.

If a future integration requires a secret:

1. Document its purpose and owner.
2. Use GitHub Actions secrets or an appropriate external secret manager.
3. Scope access to the smallest possible workflow and environment.
4. Never expose the secret to fork pull-request code.
5. Rotate it when exposure is suspected.
6. Remove the integration if it no longer has a clear owner.

A public frontend key is still public. It must never be treated as a secret merely because it is stored in a build variable.

### 15.4 Branch protection and review

The default branch should be protected where repository settings permit:

- Pull requests required for routine changes.
- Required CI checks.
- No force pushes.
- No deletion of the protected branch.
- Review by an authorized maintainer.
- Restricted bypass privileges.
- CODEOWNERS for security-sensitive workflow and architecture files when ownership is established.

Repository settings are not enforced by a Markdown document. Maintainers must configure and periodically verify the actual GitHub controls.

### 15.5 Dependency and action security

- Commit the package lockfile.
- Keep dependencies reasonably current.
- Pin GitHub Actions to reviewed full commit SHAs, not mutable version tags, for production workflows.
- Review action permissions and transitive action behavior.
- Use the minimum workflow token permissions.
- Prefer GitHub-hosted and official actions where suitable.
- Do not execute untrusted pull-request code in a privileged workflow.
- Review dependency update pull requests before merge.
- Enable available repository security features where the project and plan support them.

### 15.6 External resources and trust boundaries

An entry in the catalogue is not an endorsement, guarantee, or certification. The interface should make the source publisher clear and distinguish project-authored commentary from external material.

For resources that concern regulation, compliance, or legal duties, clearly identify the relevant jurisdiction and the source's date where known. The catalogue is educational and informational. It is not legal, investment, or regulatory advice.

### 15.7 Incident handling

Security reports should follow SECURITY.md. Do not ask a reporter to publish exploit details in a public issue when private reporting is available.

A security incident should be triaged, contained, documented, and resolved with a clear record of affected versions or deployment states where relevant.

## 16. CI/CD and release engineering

### 16.1 Workflow model

At minimum, the repository should have distinct workflows or clearly separated jobs for:

1. Pull-request validation.
2. Default-branch build and deployment.
3. Scheduled maintenance checks where useful.

The exact workflow split may change, but validation and deployment permissions must remain separated.

### 16.2 Pull-request checks

The following is the target quality-gate set, not a claim that every item is already configured. The implemented CI baseline is stated at the end of this section.

A pull request should run the relevant checks:

- Lockfile-based dependency installation.
- Formatting verification.
- Linting.
- Type checking.
- Content schema validation.
- Cross-record and translation validation.
- Unit tests.
- Astro production build.
- Pagefind indexing.
- Internal-link verification.
- Accessibility checks against representative output.
- Bundle or output-size reporting where configured.

A check may be warning-only when the underlying external system is inherently unreliable, but the reason and owner must be documented. Structural defects and unsafe content must fail the build.

### 16.3 Deployment rules

Only the approved default branch should deploy to the production GitHub Pages environment.

The deploy job should:

- Depend on successful validation and build jobs.
- Use the official GitHub Pages artifact and deployment flow.
- Declare only the permissions it needs, normally Pages write and OIDC token write for the deployment job.
- Use the GitHub Pages environment.
- Deploy the exact artifact produced by the validated build, rather than rebuilding with potentially different inputs.
- Avoid exposing deployment permissions to pull-request code.

Use read-only repository permissions by default at workflow or job level, then grant narrowly scoped permissions to the deployment job.

### 16.4 Build reproducibility

A release build should use:

- A supported Node.js LTS release.
- The package manager and lockfile committed by the project.
- Deterministic installation.
- Explicit build scripts.
- A controlled environment.
- Recorded workflow and dependency versions.

Do not rely on globally installed packages or undocumented local machine configuration.

### 16.5 GitHub Pages base path

The public site currently targets the repository path under GitHub Pages. Astro's site and base configuration must account for that path.

The build configuration must not assume that the site is hosted at the origin root. Internal links, static assets, sitemap entries, canonical URLs, search configuration, and browser tests must be validated against the actual deployment base.

If a custom domain is introduced later, the site origin and base-path configuration must be changed deliberately and tested in a production-like build. Do not scatter the repository name or domain across source files.

### 16.6 Preview builds

Pull-request preview deployments MAY be introduced when they provide clear review value. They must be isolated from production, must not receive production secrets, and must not be indexed as canonical public pages.

A preview URL must not be mistaken for a production release.

### 16.7 Rollback

A static deployment can usually be rolled back by redeploying a known-good commit or artifact. Keep release history and workflow run references available.

For a failed release:

1. Identify the last known-good commit or artifact.
2. Restore that version through the approved deployment workflow.
3. Preserve logs and the failing commit for diagnosis.
4. Correct the underlying issue.
5. Add a regression test when appropriate.

Do not modify published content directly outside source control.

## 17. Quality engineering and testing strategy

### 17.1 Test pyramid

Use a test strategy weighted toward fast, deterministic checks:

- **Schema and unit tests:** validate records, route helpers, formatters, and pure functions.
- **Integration tests:** validate content-to-page behavior, locale mapping, and search configuration.
- **Build tests:** produce the full static site and inspect output.
- **Browser tests:** verify representative reader journeys and interactive features.
- **Manual reviews:** inspect accessibility, visual consistency, editorial quality, and localization.

Do not build an elaborate test platform before the product has meaningful complexity. Start with high-value checks and expand when a recurring defect or critical user journey justifies it.

### 17.2 Minimum test coverage by risk

High-risk boundaries require explicit tests:

| Boundary | Required verification |
|---|---|
| Content ingestion | Schema and cross-record validation |
| Resource identity | Duplicate and mutation checks |
| Locale routing | Correct language, direction, and base path |
| Translation links | Only existing localized destinations are exposed |
| External links | Safe schemes and valid URL parsing |
| Search | Index generation and representative query checks |
| SEO | Canonical, language, sitemap, and robots output |
| Static deployment | Correct paths under GitHub Pages base |
| Accessibility | Keyboard, names, focus, contrast, language, and direction |
| Security | No unsafe raw content rendering or secret exposure |

### 17.3 Representative browser journeys

Browser tests SHOULD cover at least:

1. Open a locale home page and navigate to a category.
2. Open a resource and inspect its publisher, access, and date metadata.
3. Switch locale when a translation exists.
4. Handle a missing translation clearly.
5. Search for a known resource and open a result.
6. Use keyboard navigation without a pointer.
7. Load a nested route under the deployment base path.
8. Navigate with JavaScript disabled for core content pages.

### 17.4 Test data

Use fixtures that represent:

- A complete English resource.
- A resource with a Persian translation.
- A resource with only one available locale.
- A record with optional metadata absent.
- An archived resource.
- Invalid dates and URLs.
- Duplicate IDs.
- Missing translation targets.
- Unknown taxonomy values.
- RTL content containing Latin identifiers and URLs.

Fixtures must be clearly marked as test data and must not appear in production content.

### 17.5 Visual regression

Visual regression testing MAY be added after stable page templates and representative content exist. It should cover the supported directionality, language scripts, themes, and viewport sizes.

Do not treat screenshot matching as a substitute for semantic and accessibility testing.

### 17.6 Failure policy

A failed test must be investigated. Do not weaken or remove a meaningful test merely to make a workflow green.

When a check is flaky because of an external dependency, isolate the unreliable portion, record the limitation, and retain deterministic local validation wherever possible.

## 18. Content governance and editorial operations

Technical publication and editorial approval are separate.

A valid build can still contain poor or misleading material. Editors should use the project's contribution and governance policies to decide whether a resource belongs in the catalogue.

Each proposed resource should be reviewed for:

- Source identity and publisher authenticity.
- Relevance to banking or the wider financial system.
- Provenance and stable source URL.
- Publication and update dates where known.
- Access requirements.
- Geographic and regulatory scope where applicable.
- Resource type and taxonomy accuracy.
- Duplication with an existing record.
- Licensing and attribution concerns.
- Description quality and translation accuracy.

For fast-changing sources, an editor should set a realistic review expectation. Not every foundational book or historical paper requires the same review frequency as a regulatory circular or current dataset.

The project should not promise that every external source is continuously monitored.

## 19. Observability and maintenance

### 19.1 Static-site observability

The initial architecture does not require a backend observability stack. Operational visibility comes primarily from:

- GitHub Actions run status and logs.
- Deployment history.
- Build and test results.
- Issue reports.
- Scheduled link and content checks.
- Optional privacy-preserving site metrics, only after a separate decision.

Do not add tracking by default. Any analytics system must have a documented purpose, privacy assessment, minimal data collection, and a clear disclosure.

### 19.2 Scheduled checks

A scheduled workflow MAY check:

- External URL availability.
- Redirect chains.
- Expiring or stale source links.
- Dependency advisories.
- Supported runtime versions.
- Translation completeness.
- Search-index build health.

External link checks should be treated as signals, not unquestionable facts. Rate limits, bot protection, temporary outages, and publisher changes can create false positives. A link check must never silently rewrite a canonical URL.

### 19.3 Maintenance ownership

Every recurring workflow and integration must have an identified maintainer role. An automated job without an owner becomes operational debt.

Remove or simplify jobs that no longer provide a measurable benefit.

## 20. Privacy and data minimization

The public website should not require a reader account. The initial architecture should avoid collecting personal data.

Requirements:

- Do not add cookies unless a defined feature requires them.
- Do not add third-party analytics by default.
- Do not embed remote widgets without reviewing their network and privacy behavior.
- Do not expose private contributor information in public content.
- Do not store reader queries or browsing histories in the project repository.
- Document any future data collection and retention policy before implementation.

A static website can still disclose information through external embeds, fonts, analytics, or third-party scripts. Static hosting alone is not a privacy guarantee.

## 21. Licensing and intellectual property

The project's repository license and the license of each external resource are different matters.

The project must not imply that its repository license grants rights to redistribute linked books, reports, datasets, images, courses, or software.

For external material:

- Link to the authorized publisher or distribution location where possible.
- Record the original license when it is known and relevant.
- Preserve required attribution.
- Do not mirror copyrighted files without permission or a clear legal basis.
- Respect takedown requests and applicable rights.
- Keep project-authored summaries distinct from copied source material.

The repository's LICENSE, content contribution rules, and any separate website content policy must remain consistent.

## 22. Architecture decisions and change control

### 22.1 Architecture Decision Records

Create an ADR for decisions that materially affect the architecture, security, cost, data model, deployment, or long-term maintenance.

Each ADR should contain:

- Title and date.
- Status: proposed, accepted, superseded, or rejected.
- Context and problem.
- Decision.
- Alternatives considered.
- Trade-offs and consequences.
- Migration or rollback implications.
- Related decisions.

ADRs should be concise enough to review but detailed enough to preserve the reasoning. Do not use an ADR for every minor styling choice.

### 22.2 Decisions that require an ADR

Examples include:

- Replacing Astro or changing the rendering model.
- Introducing a database or server-side service.
- Replacing Pagefind or adding hosted search.
- Changing the resource identity model.
- Adding user accounts or contributions outside GitHub.
- Adding analytics or third-party tracking.
- Introducing a CMS.
- Changing the hosting provider or public URL strategy.
- Adding a new content locale with material layout or operational implications.
- Introducing a major dependency that affects security or bundle size.

### 22.3 Change review

A technical change should include an explanation of the problem it solves, the files or systems affected, tests performed, and any migration implications.

Prefer small pull requests with one coherent purpose. Large changes should be divided where that does not make the work harder to review.

## 23. Scalability and evolution

### 23.1 Scale without premature infrastructure

The static architecture can support a substantial catalogue because resource records are validated at build time and pages are generated ahead of delivery.

As the catalogue grows, likely pressure points are:

- Build duration.
- Search index size.
- Translation completeness.
- Taxonomy consistency.
- Editorial review capacity.
- Navigation complexity.
- Duplicate or near-duplicate records.

Address these issues first through content modeling, validation, incremental build analysis, and better editorial tooling. Do not assume a database is the first solution.

### 23.2 Evolution triggers

Consider a new service only when evidence demonstrates a real limitation.

| Potential change | Evidence that may justify it |
|---|---|
| CMS | Editors cannot maintain content efficiently through reviewed Git changes |
| Hosted search | Static search quality or index performance is inadequate at measured catalogue scale |
| Database | Product requirements need transactional or frequently changing data |
| API | Multiple first-party clients need a stable machine interface |
| User accounts | A user-owned feature cannot be delivered safely without identity |
| Analytics | A specific product decision cannot be evaluated with less invasive methods |
| Alternative hosting | Availability, deployment, cost, or compliance requirements are not met |

Any evolution must preserve stable resource identities and public URLs where practical.

### 23.3 Avoid premature microservices

The initial system is a content platform, not a distributed transaction system. Microservices, message queues, orchestration clusters, and separate API gateways would add deployment and security costs without a demonstrated benefit.

A modular monolith is the default if a server-side component is ever justified.

## 24. Engineering standards

### 24.1 TypeScript

- Enable strict type checking.
- Avoid any unless a narrow, documented boundary requires it.
- Treat external and parsed data as unknown until validated.
- Prefer discriminated unions for finite state models.
- Keep shared types close to the domain that owns them.
- Avoid duplicating schema definitions and TypeScript interfaces when they can be derived safely from one schema.

### 24.2 Code organization

- Keep functions focused and predictable.
- Prefer pure functions for validation, mapping, and formatting.
- Separate content rules from presentation rules.
- Avoid hidden global state.
- Avoid unnecessary client-side state.
- Use dependency injection only where it meaningfully improves testability or boundaries.
- Keep components small enough to understand without navigating unrelated modules.
- Delete dead code and unused abstractions.

### 24.3 Error handling

Build-time failures should identify the file, record, field, or route responsible. Avoid generic messages such as "content failed".

Errors must be actionable and must not reveal secrets or sensitive environment details.

Expected empty states should be modeled explicitly rather than handled as exceptions.

### 24.4 Naming

Use consistent English identifiers for code, schema fields, route names, and technical documentation. Localized text belongs in locale-aware content or translation dictionaries.

File and route naming should be stable, lowercase, and consistent.

### 24.5 Formatting and review

Formatting should be automated. Reviewers should focus on correctness, data quality, accessibility, security, and maintainability rather than personal formatting preferences.

## 25. Build and implementation sequence

Implementation should proceed in vertical slices so that each stage results in a working, verifiable product.

### Phase 1 — Repository foundation

- Confirm the current repository structure.
- Add the application package and lockfile.
- Configure Astro and TypeScript.
- Configure the GitHub Pages site origin and base path.
- Add formatting and linting.
- Add a minimal production build.
- Add a basic CI workflow.

**Exit criteria:** a clean checkout can install dependencies and produce a static build in CI.

### Phase 2 — Content foundation

- Define the locale registry.
- Define resource schemas.
- Add controlled taxonomy registries.
- Add resource identity and translation integrity checks.
- Add a small set of reviewed sample records.
- Separate public and internal content fields.

**Exit criteria:** valid records build; invalid records fail with actionable messages; draft material cannot appear publicly.

### Phase 3 — Design system implementation

- Integrate design tokens.
- Implement global typography and directionality.
- Implement accessible layouts and navigation.
- Implement resource cards and detail metadata.
- Verify representative light and dark theme behavior if both are released.

**Exit criteria:** core pages follow the brand and accessibility specifications in all supported scripts and directions.

### Phase 4 — Information architecture

- Implement locale home pages.
- Implement category and topic routes.
- Implement institution and resource detail routes.
- Implement locale switching and missing-translation behavior.
- Implement breadcrumbs and stable internal links.

**Exit criteria:** readers can discover and open resources in each available locale without broken paths.

### Phase 5 — Search and discovery

- Integrate Pagefind into the build.
- Add an accessible search interface.
- Add useful filters supported by reliable metadata.
- Verify locale-aware indexing and base-path handling.

**Exit criteria:** once this phase is implemented, published records can be found through search and search failure does not block ordinary browsing. This capability is not part of the current production baseline.

### Phase 6 — Release hardening

- Complete metadata, canonical, sitemap, and robots handling.
- Add internal-link and accessibility checks.
- Add representative browser tests.
- Review workflow permissions and dependency security.
- Verify a production-like GitHub Pages build.
- Document rollback and maintenance procedures.

**Exit criteria:** all required release gates pass and the deployed artifact matches the validated build.

### Phase 7 — Controlled expansion

- Add more content and translations.
- Improve taxonomy and editorial tooling based on observed use.
- Establish content review operations.
- Add optional features only when supported by reader needs and maintenance capacity.

**Exit criteria:** every new capability has an owner, a test strategy, and a documented maintenance cost.

## 26. Definition of done

A change is not complete merely because it works on one developer's machine.

A production-bound change is done when applicable conditions are met:

- The change solves a defined problem.
- The implementation follows the repository's architecture and design system.
- Content and metadata pass schema validation.
- IDs, locale relationships, and internal links remain valid.
- No private editorial data is exposed.
- Accessibility requirements are addressed.
- Responsive behavior is checked for relevant page types.
- Tests and production build pass.
- Search and SEO output remain correct where affected.
- Security and dependency implications are reviewed.
- Documentation is updated when behavior or operations change.
- The pull request is reviewed and merged under repository policy.
- The deployed artifact is generated from the reviewed commit.

Not every change affects every item. The pull request should make the relevant checks explicit rather than claiming blanket compliance.

## 27. Risks and mitigations

| Risk | Likely impact | Mitigation |
|---|---|---|
| Inconsistent resource metadata | Poor search, duplicate entries, weak trust | Central schemas, controlled taxonomies, cross-record validation |
| Translation drift | Contradictory or misleading localized pages | Stable translation keys, reference-language policy, review dates |
| Stale external sources | Broken or outdated reader paths | Scheduled signals, editorial review, archive and replacement policy |
| GitHub Pages path errors | Broken assets and navigation | Central base-path configuration and production-like tests |
| Dependency compromise | Build or publication compromise | Lockfile, reviewed updates, SHA-pinned actions, least privilege |
| Unsafe content rendering | Script injection or build-time code execution | Markdown-first policy, restricted MDX, safe rendering, review |
| Search index growth | Slower search and larger artifacts | Measure index size, scope indexed content, defer heavy loading |
| Editorial bottleneck | Slow catalogue growth | Clear submission model, structured records, narrow review criteria |
| Unmaintained automation | False failures and operational noise | Named owner, failure triage, remove low-value jobs |
| Misleading currency claims | Readers rely on outdated regulatory or financial material | Separate dates, jurisdiction metadata, explicit review status |

## 28. Open questions to resolve during implementation

These questions should be resolved through implementation evidence or ADRs rather than hidden assumptions:

1. Whether all resource detail pages should be indexed individually or whether some low-value records should be grouped.
2. Whether institution profiles need their own collection in the first public release.
3. How much translation completeness is required before a locale receives a prominent navigation entry.
4. Whether a custom domain is justified after the first stable release.
5. Whether visual regression testing provides enough value once page templates stabilize.
6. Which scheduled external-link checking service or script provides the most reliable signal without excessive false positives.
7. Whether any privacy-preserving analytics is necessary for a specific product decision.

Until these questions are resolved, use the simplest approach consistent with the requirements in this document.

## 29. Related project standards

This document must be read alongside:

- README.md — project purpose, scope, and entry point.
- CONTRIBUTING.md — contribution workflow and submission expectations.
- GOVERNANCE.md — project authority and decision-making.
- CODE_OF_CONDUCT.md — community expectations.
- SECURITY.md — security reporting and response.
- docs/BRAND_GUIDELINES.md — visual and editorial identity.
- docs/DESIGN_TOKENS.md — implementation tokens.
- docs/ACCESSIBILITY.md — accessibility requirements.
- CHANGELOG.md — notable project changes.
- CITATION.cff — citation metadata.

If two documents conflict, do not silently choose whichever is convenient. Record the inconsistency, identify the authoritative policy owner, and update the documents together.

## 30. Document governance

**Document owner:** Project maintainers  
**Review triggers:** Framework or hosting changes, content-model changes, new runtime services, security incidents, material localization changes, and major release milestones.  
**Review cadence:** At least once per major architectural milestone, and sooner when a trigger occurs.  
**Status:** Proposed architecture baseline. Requirements become implemented controls only when reflected in code, repository settings, workflows, and tests.

The purpose of this architecture is to keep Awesome Banking technically modest where modesty is an advantage, and rigorous where reader trust, data integrity, security, accessibility, and long-term maintenance depend on rigor.
