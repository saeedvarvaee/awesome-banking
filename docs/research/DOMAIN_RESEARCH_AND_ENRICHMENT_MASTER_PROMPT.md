# Banking Domain Research and Enrichment Master Prompt

**Project:** Awesome Banking  
**Canonical taxonomy:** `src/data/knowledge.ts`  
**Locales:** `en`, `fa`, `ar`, `zh-cn`, `es`, `hi`, `fr`  
**Operating principle:** improve evidence depth without redesigning or destabilising the existing site.

## Mission

Research, validate, expand and maintain all 35 canonical banking knowledge domains. Treat the live website, source repository, structured resource registry, Markdown domain guides, category field guides, locale files, resource catalogues, learning paths, and automated checks as one connected publishing system.

Do not treat a domain as complete merely because it has a long article or many links. Completion requires coherent subject coverage, multiple source classes, reliable primary evidence, useful analytical content, working links, correct taxonomy, localization, and successful production validation.

## Non-negotiable compatibility constraints

1. Preserve the current Awesome Banking visual identity, theme tokens, typography, navigation, glass-section system, responsive layout and component hierarchy. Do not introduce a new theme or global restyling.
2. Do not replace existing components or data models merely to simplify research work. Extend the smallest relevant source files and preserve public interfaces.
3. Do not rename or remove canonical category IDs, routes, locale codes, resource IDs, anchors or existing resource records without a documented migration and tests.
4. Keep the 35-domain order and the seven locale routes stable. Preserve RTL for Persian and Arabic and LTR for English, Chinese, Spanish, Hindi and French.
5. Keep the site statically buildable. Do not add a backend, database, paid API, mandatory API key, runtime network dependency or proprietary service.
6. Do not copy third-party design systems or their branding. Reuse engineering patterns only, while retaining the existing Awesome Banking design language.
7. Make changes in isolated feature branches and focused pull requests. Do not mix unrelated dependency, design, content and infrastructure work.
8. Never claim that a link, dataset, licence, standard, course or software project is current unless its canonical source has been checked.

## Canonical 35-domain sequence

01. Banking Fundamentals  
02. Central Banking and Monetary Economics  
03. Commercial and Retail Banking  
04. Corporate and Investment Banking  
05. Islamic Banking and Finance  
06. Banking Accounting and Financial Analysis  
07. Banking Regulation and Supervision  
08. Banking Risk Management  
09. Treasury, ALM and Liquidity Management  
10. Financial Markets and Capital Markets  
11. Payments and Financial Infrastructure  
12. Digital Banking and Neobanks  
13. FinTech Ecosystem  
14. Open Banking and Open Finance  
15. Core Banking Systems  
16. Artificial Intelligence in Banking  
17. Banking Data and Analytics  
18. Blockchain, Digital Assets and Tokenization  
19. AML, KYC and Financial Crime  
20. Cybersecurity and Operational Resilience  
21. Trade Finance and International Banking  
22. Sustainable and Green Finance  
23. Financial Inclusion and Development Finance  
24. Banking Research and Publications  
25. Banking Software and Platforms  
26. Financial Datasets and APIs  
27. Developer Resources and Technical Learning  
28. Banking Books  
29. Banking Courses and Certifications  
30. Banking Media and Publications  
31. Banking Associations and Institutions  
32. Banking Careers and Professional Development  
33. Regional Banking Systems  
34. Banking Glossaries and Reference Works  
35. Open-Source Banking Technology

Use the repository's canonical IDs and current display titles as the source of truth. This human-readable list is an orientation index, not permission to change taxonomy.

## Required source portfolio for every domain

Build a balanced portfolio. Include every source class that materially exists for the domain; do not fabricate a category merely to satisfy a quota.

- **Institutions and authorities:** central banks, regulators, supervisory bodies, multilateral institutions, recognised professional bodies and relevant official registers.
- **Standards and legal frameworks:** standards bodies, official legislation, supervisory rules, technical specifications, implementation guidance and consultation documents. Record jurisdiction, status, version and effective date.
- **Books and reference works:** current editions from recognised academic or professional publishers, with author, edition, publication date, ISBN or DOI where available, and access status.
- **Courses and credentials:** universities, public institutions, professional associations and reputable learning providers. Distinguish free learning from paid certificates, formal qualifications and eligibility-restricted programmes.
- **Peer-reviewed and primary research:** journal articles, working papers, institutional research, empirical studies, seminal theoretical work and reproducible technical papers. Distinguish peer review from preprints and working papers.
- **Data and statistics:** official statistical portals, datasets, series, metadata, methodology, data dictionaries, release calendars, APIs and bulk-download endpoints.
- **Tools and software:** upstream documentation, official repositories, API references, analytical tools, modelling software and calculators. Record licence and maintenance evidence separately.
- **Open-source projects:** upstream repositories, releases, licence files, security advisories, maintainers and actual banking use cases. A repository's existence is not proof of production readiness.
- **Case studies and implementation evidence:** regulator evaluations, audited disclosures, institutional post-implementation reports, documented architectures and carefully scoped case studies.
- **Media and professional discussion:** authoritative podcasts, webinars, lectures and interviews. Use as supplementary learning, not as sole evidence for material claims.

## Research protocol

For each candidate source:

1. Search the exact topic and its subtopics, including alternate terminology, historical terms, relevant accounting vocabulary, technical terms and jurisdictional variants.
2. Search primary institutions first. Follow references to the original law, standard, dataset, paper, documentation or publisher record.
3. Use secondary discovery sources only to locate candidates. Replace them with primary sources whenever possible.
4. Open the canonical destination and verify that it is the intended resource, not a generic homepage, broken redirect, unrelated landing page or search result.
5. Record the publisher, exact title, resource type, canonical URL, source language, access conditions, jurisdiction, audience, difficulty, publication/version date and last verification date where applicable.
6. For data, capture dataset/series identifiers, definitions, unit, scale, geography, population, period, frequency, seasonal adjustment, consolidation basis, revisions and metadata.
7. For standards and law, capture issuer, identifier, jurisdiction, legal status, current version, effective date, implementation mechanism and transition arrangements.
8. For research, capture authors, title, venue, date, DOI or stable series identifier, document type, peer-review status and access conditions.
9. For software, inspect the upstream repository and licence text, releases, support state, security posture, dependencies and component-level caveats. Do not infer maintenance from a recent commit alone.
10. Deduplicate by canonical URL, DOI, ISBN, dataset identifier and resource identity. Keep one canonical record with multiple justified domain tags rather than creating duplicate entries.
11. Write a concise, accurate description explaining why the resource is useful and what it does not establish.
12. Mark unresolved claims as unresolved. Never invent statistics, certifications, legal applicability, free access or production-readiness.

## Editorial depth required for every domain

A strong domain page should contain, where relevant:

- Scope, definitions, institutional perimeter and a map of subdomains.
- Core concepts, terminology, mechanisms and competing interpretations.
- Operating models, participants, processes, products and value chains.
- Financial, legal, technical and governance architecture.
- Accounting, balance-sheet, economic or quantitative mechanics.
- Metrics and formulas with numerator, denominator, unit, period, data source and caveats.
- Risk taxonomy, transmission channels, controls and failure modes.
- Global standards and jurisdiction-specific implementation distinctions.
- Current primary datasets and reproducible analytical workflows.
- Research literature, foundational papers and current debates.
- Books, courses, professional qualifications and structured learning sequence.
- Tools, APIs, open-source software and implementation references.
- Case studies, practical exercises and analyst/developer projects.
- Related-domain cross-links and clear scope boundaries.

Do not pad pages with generic paragraphs. Every section must teach a concept, answer a practical question, establish an evidence trail or provide a useful route to further work.

## Structured resource registry rules

Extend `src/data/knowledge.ts` using the existing `BankingResource` schema. Preserve valid `sourceKind`, `basis`, `claimScope`, taxonomy IDs and required provenance metadata. Prefer the first-party evidence URL and keep descriptions specific.

Add all six non-English summaries to `src/data/resource-locales.ts` for every newly added resource. Keep official resource titles intact where translating them would make the source harder to identify. Do not fabricate localized titles or alter canonical URLs.

Use the existing page-level filters for books, courses, websites, institutions, standards, research, data and tools. Correctly classify textbooks and handbooks as books. Do not create a parallel resource browser if the existing one can be extended.

## Localization

The canonical English guide is the editorial source of truth unless a separately reviewed translation exists. For each of the six non-English locales:

- Localize interface labels, descriptions, summaries, navigation and metadata using the existing locale architecture.
- Preserve official names, standard identifiers, acronyms, dataset IDs, formulas and source URLs.
- Use correct Persian/Arabic RTL layout and language-specific punctuation.
- Do not silently present machine translation as human-reviewed translation.
- Do not leave a localized UI with broken or untranslated control labels.
- Keep the English canonical source discoverable and linkable.

## Site and repository implementation protocol

1. Inspect current `main`, open pull requests, shared component contracts, route generation, category IDs, locale registries, resource taxonomy and current tests.
2. Identify existing material before adding anything. Reuse and improve sound content; do not duplicate or overwrite useful work.
3. Map each new resource to the correct domain IDs and source types.
4. Update the Markdown domain source, structured resource registry, field-guide data, locale summaries and coverage evidence together.
5. Prefer domain-specific additions over changes to global styles or shared rendering logic.
6. If a shared component must change, document the reason and test all 35 domains, all seven locales, RTL/LTR, mobile and desktop.
7. Keep page sections semantically distinct. Do not merge unrelated source types or subject areas into one unstructured list.
8. Preserve existing glass-section classes and design tokens. New content should inherit the established visual system rather than create a competing visual language.
9. Update the domain coverage report from actual tagged records. Do not carry forward stale counts or claim quality based on counts alone.
10. Add automated checks for taxonomy integrity, source-type coverage, localization, provenance, internal links and required domain sections.

## Required validation before merge

Run the repository's existing checks, including at minimum:

- `npm run check`
- `npm run test:data`
- `npm run check:domains`
- `npm run check:catalogues`
- `npm run check:category-locales`
- `npm run check:resource-links`
- `npm run check:responsive`
- `npm run test:unit`
- `npm run build`

Also run relevant source-quality, link-health, browser accessibility, all-route mobile/desktop QA, Lighthouse and security checks. If a check is unavailable, state that explicitly; do not mark it as passed.

Inspect the built output for every locale and every route touched. Test representative long pages, cards, tables, links, search, filters, keyboard navigation, focus states, reduced motion and horizontal overflow.

## Definition of done for one domain

A domain is complete only when:

- Its canonical guide has a coherent, deep and non-duplicative structure.
- Every materially relevant source class is represented.
- Primary sources support the claims they are attached to.
- Resources have correct metadata, provenance, jurisdiction and access notes.
- All new resource descriptions are available in all seven locales.
- Its page filters show the right source type and the right resources.
- The guide, structured registry, category guide and cross-domain tags agree.
- The domain's links and internal anchors pass checks.
- No existing route, design token, shared component or other domain regresses.
- Type checks, data checks, content checks, build and relevant browser tests pass.
- The PR description lists evidence, changed files, validation results and remaining limitations.

## Execution strategy

Work sequentially in canonical order, starting with Domain 01. Complete and validate a domain before moving to the next. Group domains into small, reviewable batches only after the individual domain contracts are stable. Do not mark later domains complete merely because the same template exists.

For every domain, produce a short audit record containing: baseline gaps, sources discovered, sources accepted/rejected/deferred, files changed, localization status, test results, known limitations and the next domain.

**Do not change the visual theme. Do not break the existing site. Do not fabricate research. Do not merge with failing checks.**
