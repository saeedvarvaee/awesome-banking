# Phase 01 Audit — Content, Localization, Search and QA

**Audit date:** 2026-12-08  
**Audited branch:** `main`  
**Audit baseline commit:** `d9f0dbb27a9752514f3baf113f989fd94ecd374e`  
**Working branch:** `audit/phase-01-content-localization-qa`  
**Scope:** Repository source and documentation review. This report distinguishes source inspection, automated checks already present in the repository, and checks that could not be executed in this environment.

## Executive findings

The repository has a substantial static-first Astro foundation and a deliberately governed content model. The canonical taxonomy contains 35 domains, 659 topic records and 677 resource records. The generated topic-locale registry declares six target locales, 35 categories, 659 topics and 677 resource titles. Its own metadata explicitly identifies Google Translate as the generation method and native-speaker review as pending.

The most important editorial issue is therefore not missing language routing. It is the gap between localized interface/category metadata and the English source text used for many domain guides and resource records. The repository already discloses this through page banners and a translation-assistance component. This disclosure should be preserved until reviewed translations actually exist.

A concrete search defect was found and fixed on this branch: the seven-language search page rendered resource titles and descriptions directly from the English canonical resource record even when localized resource-title and resource-summary helpers were available. Search results now use those helpers, retaining the existing English fallback when a localized summary is unavailable.

No change has been made to the 35-domain taxonomy, source content, existing URLs, licensing, or deployment workflow.

## 1. Repository and content model

- Canonical category registry: `src/data/knowledge.ts`.
- Canonical locale registry: `src/data/locales.ts`.
- Localized category labels and descriptions: `src/data/category-locales.ts`.
- Generated topic and resource-title translations: `src/data/topic-locales.generated.json`.
- Curated localized resource summaries: `src/data/resource-locales.ts`.
- Search route: `src/pages/[locale]/search/index.astro`.
- All 35 domain documents are present under `docs/domains/`.
- Astro is configured for static output, with `/awesome-banking` as its base path and trailing slashes enabled.
- The package scripts and reusable GitHub Actions quality gate already cover TypeScript/Astro checks, unit tests, domain and catalogue checks, localization integrity, responsive source contracts, generated-HTML checks, link checks, and accessibility heuristics.

The repository uses seven locale codes: `en`, `fa`, `ar`, `zh-cn`, `es`, `hi`, and `fr`. Persian and Arabic are configured RTL. The HTML layout emits language and direction attributes, canonical URLs, alternate-language links, Open Graph metadata and JSON-LD.

## 2. Domain-by-domain editorial audit

This is a structural and editorial-scope audit of the canonical domain documents, not a claim that every external source URL has been manually revalidated or that every technical statement has undergone peer review.

| # | Canonical domain document | Editorial assessment and follow-up |
|---:|---|---|
| 01 | `01-banking-fundamentals.md` | Broad foundation spanning bank economics, balance sheets, intermediation, money creation and performance. Retain the distinction between introductory education and bank-management references. |
| 02 | `02-central-banking.md` | Strong policy and institutional coverage, including monetary operations, transmission, crisis facilities and CBDCs. Keep institutional directories explicitly non-exhaustive and jurisdiction-aware. |
| 03 | `03-commercial-retail-banking.md` | Wide coverage of customer segments, deposits, lending, distribution and product economics. Maintain separation between retail, SME and commercial banking use cases. |
| 04 | `04-corporate-investment-banking.md` | Covers corporate credit, syndication, structured/project finance and capital-markets activities. Continue distinguishing lending, advisory, underwriting and securities services by economic function. |
| 05 | `05-islamic-banking.md` | Strong treatment of contracts, jurisprudential concepts, product engineering, governance and economic substance. Keep country-specific legal implementation separate from global standards and scholarly interpretation. |
| 06 | `06-banking-accounting.md` | Covers bookkeeping, bank statements, IFRS/US GAAP, instruments and impairment. Review standard versions and effective dates whenever standards change. |
| 07 | `07-regulation-supervision.md` | Correctly distinguishes legislation, binding rules, supervisory materials and international standards. Jurisdiction, legal entity and effective date must remain mandatory context for legal claims. |
| 08 | `08-risk-management.md` | Strong bank-wide risk taxonomy and links to a dedicated risk field guide. Preserve distinctions among accounting expected loss, regulatory capital and internal risk measures. |
| 09 | `09-treasury-alm.md` | Substantial treasury, ALM, funding, liquidity and market-risk material. Review regulatory liquidity references and market conventions against current primary sources. |
| 10 | `10-financial-markets.md` | Covers market structure and instruments with cross-references to analytical tools. Ensure that educational trading projects are not presented as validated investment systems. |
| 11 | `11-payments-infrastructure.md` | Broad payments infrastructure and standards coverage. The document explicitly distinguishes deprecated ISO 20022 resources from current implementations; retain those caveats. |
| 12 | `12-digital-banking.md` | Covers digital-only banks, challenger models, embedded finance and operating models. Keep licensed-bank, e-money and non-bank provider distinctions explicit. |
| 13 | `13-fintech.md` | Broad fintech ecosystem coverage across business models and infrastructure. Avoid treating every adjacent technology vendor or GitHub topic page as a verified financial service. |
| 14 | `14-open-banking.md` | Links to an extended guide on consent, API security, regulation and commercial models. Regulatory status notes must remain dated and jurisdiction-specific. |
| 15 | `15-core-banking.md` | Covers transaction processing, ledgers, integration and modernization. Clearly distinguish production core systems from educational prototypes and sample applications. |
| 16 | `16-ai-banking.md` | Extensive coverage of AI, model use, RAG, agentic systems and governance. Strengthen lifecycle controls, model-risk boundaries, data protection and human accountability in future revisions. |
| 17 | `17-banking-data-analytics.md` | Covers data governance, analytics and banking data infrastructure. Preserve provenance, permitted-use and data-quality caveats for datasets and tools. |
| 18 | `18-blockchain-tokenization.md` | Covers DLT, digital assets and tokenization. Separate token representation from legal ownership, settlement finality, custody and enforceable rights. |
| 19 | `19-aml-kyc.md` | Covers AML, CTF, KYC, due diligence, sanctions and monitoring. Keep FATF recommendations distinct from directly applicable domestic law. |
| 20 | `20-cyber-resilience.md` | Banking-focused cyber defence, ICT risk, incident response and operational resilience. Map guidance to the applicable regulatory jurisdiction and publication date. |
| 21 | `21-trade-finance.md` | Links to a full trade-finance guide and includes international banking topics. Preserve the distinction between ICC rules, local law, bank practice and technical standards. |
| 22 | `22-sustainable-finance.md` | Links to an extended sustainable-finance guide. Keep taxonomies, disclosure standards, prudential guidance and voluntary frameworks distinct. |
| 23 | `23-financial-inclusion.md` | Connects inclusion, development finance and country-level implementation. Data definitions, survey years and population coverage require explicit dates. |
| 24 | `24-banking-research.md` | Large research discovery directory. Continue validating DOI/identifier metadata and distinguish working papers, preprints, peer-reviewed articles and institutional research. |
| 25 | `25-banking-software.md` | Extensive technology and software map. Repository presence is not a security, production-readiness or maintenance endorsement; keep lifecycle labels visible. |
| 26 | `26-financial-datasets.md` | Broad data catalogue. Access terms, update cadence, geographic coverage and licensing should be checked independently from URL availability. |
| 27 | `27-developer-resources.md` | Covers banking APIs, standards, SDKs and engineering resources. Keep sandbox/demo credentials and production integration guidance clearly separated. |
| 28 | `28-books.md` | Very large bookshelf with a canonical mirror and a dedicated cover/ISBN quality gate. Metadata completeness, ISBN correctness and legitimate access labels are automated; publisher-edition accuracy still benefits from periodic editorial review. |
| 29 | `29-courses.md` | Large course and certification directory. Preserve the distinction between free content, paid certificates, audit access and credentials that require assessment or fees. |
| 30 | `30-media.md` | International media and podcast directory. Distinguish official institutional channels from independent commentary and commercial content. |
| 31 | `31-associations.md` | Extensive professional and industry association directory. Membership pages and organisation status can change; verify active status and geographic remit before describing an organisation as current. |
| 32 | `32-careers.md` | Career tracks and professional development guidance. Keep role requirements illustrative rather than universal; requirements vary by employer and jurisdiction. |
| 33 | `33-regional-banking.md` | Country-by-country institutional and regulatory directory. It correctly distinguishes central banks from supervisors and describes coverage boundaries. Legal links and authority mandates need dated jurisdictional verification. |
| 34 | `34-glossaries.md` | Broad terminology and reference-library directory. Record the defining authority, context, jurisdiction and edition; a glossary is not automatically a binding legal definition. |
| 35 | `35-open-source.md` | Software comparison catalogue linked to canonical structured data and a methodology document. Repository metadata is a discovery signal, not a legal or security assessment. |

### Cross-domain content risks

1. **Time-sensitive material:** regulations, supervisory statements, standards, courses, software maintenance, institutional directories and market data can become stale. A working URL does not establish that the referenced content is current.
2. **Resource classification:** official institutional origin, publisher identity, repository ownership, editorial quality and legal authority are different claims. The existing provenance model correctly separates several of these; future editorial work should not collapse them into one trust score.
3. **Cross-domain duplication:** cross-references are useful when they clarify relationships, but duplicated resource records should remain canonicalized in the structured registry.
4. **Open-source project status:** a repository may be archived, experimental, educational, commercially restricted or unrelated to regulated production banking. Listing status must not imply endorsement.

## 3. Localization audit

### Verified source-level facts

- The generated translation registry records `translationMethod: "Google Translate web endpoint; machine-generated"`.
- Its review status is `pending-native-speaker-review`.
- It records 35 categories, 659 topics and 677 resource titles.
- The 35 domain Markdown files contain an explicit machine-translation disclosure and identify English as the authoritative source.
- The translation-assistance component explicitly tells users that the page translation is machine-generated and not an editorially approved translation.
- Category-locales include manually authored localized category labels/descriptions. Their automated validator checks completeness, expected scripts and duplicate values; it does not certify semantic accuracy.
- Resource summaries are localized for a subset of canonical resources. The helper deliberately falls back to the English description when no localized summary exists.
- Resource titles may fall back to the canonical English title when no generated localized title exists.

### Locale status

| Locale | Route registry | Direction | Topic/title translation status | Editorial status |
|---|---|---|---|---|
| English (`en`) | Present | LTR | Authoritative source | Source language |
| Persian (`fa`) | Present | RTL | Machine-generated topic/title layer; curated category labels and some resource summaries | Native review pending |
| Arabic (`ar`) | Present | RTL | Machine-generated topic/title layer; curated category labels and some resource summaries | Native review pending |
| Simplified Chinese (`zh-cn`) | Present | LTR | Machine-generated topic/title layer; curated category labels and some resource summaries | Native review pending |
| Spanish (`es`) | Present | LTR | Machine-generated topic/title layer; curated category labels and some resource summaries | Native review pending |
| Hindi (`hi`) | Present | LTR | Machine-generated topic/title layer; curated category labels and some resource summaries | Native review pending |
| French (`fr`) | Present | LTR | Machine-generated topic/title layer; curated category labels and some resource summaries | Native review pending |

**Editorial conclusion:** route generation and interface localization are not evidence of full content translation. The project currently has six localized discovery layers and a translation bridge, not six fully editorially translated copies of all 35 domain guides. Do not mark the six target locales as fully translated until human linguistic and banking-domain review has been completed.

## 4. Search and discovery

The search page is statically generated for all seven locales and searches categories plus canonical resources in the browser. It normalizes Unicode, Arabic/Persian character variants, diacritics and zero-width joiners. It uses no paid external search service.

### Defect fixed on this branch

Previously, resource result cards used `resource.title` and `resource.description` directly. This meant that non-English search pages could show localized categories while displaying English resource titles and descriptions, even where localized resource fields existed.

The search page now imports and uses:

- `localizedResourceTitle(resource, locale)`
- `localizedResourceDescription(resource, locale)`

The existing fallback behavior is preserved. Search still uses the canonical publisher, type and category identifiers as additional keywords. This is a targeted localization improvement, not a claim that every resource has a human-reviewed translation.

### Remaining search limitations

- Search is a client-side substring/AND matcher, not a relevance-ranked search engine.
- It does not provide facets for resource type, publisher, jurisdiction or difficulty.
- Resource result links open the external canonical resource, while category results remain internal.
- English fallback text remains possible when no localized resource summary exists.
- Browser-level interaction and keyboard tests have not been executed in this audit environment.

## 5. Accessibility, responsive design and browser QA

The repository already has:
- generated-HTML accessibility heuristics;
- checks for document language and direction, viewport, unique IDs, named controls/links/images and main landmarks;
- responsive CSS and component contract checks;
- route, navigation and internal-link checks;
- static build validation across all seven locales.

These checks are useful but are not equivalent to a real browser test. The inspected dependency manifest does not declare Playwright, Puppeteer or axe-core, and the reusable quality-gate workflow does not run a Playwright interaction suite. A separate Lighthouse pull-request workflow does launch Chromium against a locally built static site, and a scheduled/deployment-triggered Lighthouse workflow measures published pages. These are useful browser-based audits, but they do not replace scripted interaction coverage or axe-core checks. The latest published mobile baseline run on the audited main commit (run 47916876355) failed at its Lighthouse execution step. The GitHub connector exposed the failing step but not its detailed log output, so the exact failure cause is unresolved. The current PR also has a Lighthouse run in progress. Therefore this audit does **not** claim browser-level verification of all mobile interactions, focus order, all runtime states or WCAG conformance.

The live GitHub Pages host could not be fetched through the available browsing connectors during this audit. This is an environment limitation, not evidence that the site is down. Live HTTP status and rendered-page verification remain unconfirmed in this report.

## 6. Existing automated quality controls

The package scripts and reusable workflow already define checks for:
- Astro type checking and static production build;
- unit tests for Markdown/localization processors;
- dependency security audit;
- immutable GitHub Actions references;
- resource and data registry integrity;
- publication and software catalogue metadata;
- ISBN and bookshelf parity;
- domain documents and Markdown links;
- README parity;
- localized category content;
- generated topic locale completeness and source fingerprints;
- translation bridge behavior;
- institutional directories;
- open-source project synchronization;
- responsive source contracts;
- generated HTML accessibility and route checks;
- fragment links and resource-link health.

The workflow definition was inspected. A passing historical workflow run is evidence of that run only; it is not a substitute for executing the same checks against this branch's new commit.

## 7. Changes made in this audit branch

- Updated `src/pages/[locale]/search/index.astro` to use localized resource titles and summaries through the existing canonical helper functions.
- No category IDs, resource IDs, route conventions, source documents, licensing terms, main-branch refs or deployment settings were changed.
- No claim is made that the branch has passed CI until GitHub Actions reports the result.

## 8. Required follow-up before Phase 01 can be called complete

1. Run the full repository quality gate against this branch and resolve any regression.
2. Add real browser automation for representative routes in all seven locales, with RTL coverage and mobile/desktop viewports.
3. Add axe-based accessibility checks in a browser context; retain the current static checks as a complementary layer.
4. Verify the live Pages host and critical routes from a network environment that can reach it.
5. Establish a native-speaker review workflow with reviewer identity, date, locale, domain and terminology decisions. Do not silently relabel machine output as reviewed.
6. Review the most consequential banking terminology first: regulation, prudential standards, AML/sanctions, accounting, payments, Islamic finance, tokenization and risk.
7. Prioritize resource records with old verification dates, unclear legal status, deprecated upstream projects or weak primary-source provenance.
8. Add faceted search only after defining the canonical metadata needed for reliable filtering.

## 9. Evidence and limitations

Primary repository evidence:
- `src/data/knowledge.ts`
- `src/data/locales.ts`
- `src/data/category-locales.ts`
- `src/data/resource-locales.ts`
- `src/data/topic-locales.generated.json`
- `src/pages/[locale]/search/index.astro`
- `src/pages/[locale]/knowledge/[slug].astro`
- `src/components/TranslationAssist.astro`
- `src/layouts/BaseLayout.astro`
- `scripts/check-site.mjs`
- `scripts/check-accessibility.mjs`
- `scripts/check-responsive-design.mjs`
- `scripts/check-topic-locales.mjs`
- `scripts/check-category-locales.mjs`
- `.github/workflows/quality-gate.yml`

This report records source-level inspection. It does not certify every external link, every legal statement, native-speaker translation quality, live website availability, runtime behavior in all browsers or formal WCAG conformance.
