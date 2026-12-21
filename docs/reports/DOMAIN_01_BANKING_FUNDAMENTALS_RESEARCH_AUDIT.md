# Domain 01 — Banking Fundamentals: Research and Coverage Audit

**Editorial review date:** 2026-12-21  
**Canonical domain ID:** `banking-fundamentals`  
**Status:** Expanded source portfolio implemented; automated validation pending.

## Baseline and result

The 2026-12-07 repository coverage snapshot identified Banking Fundamentals as a critical gap with only two tagged canonical resources. The updated registry now contains **34 resources** tagged to this domain.

| Resource type | Records |
|---|---:|
| Institutions | 2 |
| Standards | 4 |
| Research | 4 |
| Data | 8 |
| Tools | 3 |
| Learning, books and courses | 13 |
| **Total** | **34** |

Counts describe catalogue coverage, not source quality, completeness of the discipline or endorsement of a publisher.

## What was added

The new structured resource set adds:

- Cross-country financial development data and IMF financial soundness methodology and datasets.
- ECB supervisory and prudential statistics.
- BIS locational and consolidated banking statistics, with their different reporting perspectives explicitly distinguished.
- FDIC quarterly industry evidence, the BankFind API, FFIEC UBPR and Call Report bulk downloads.
- Federal Reserve H.8 aggregates and FRED/ALFRED API documentation.
- The 2024 Basel Core Principles and IFRS 7 / IFRS 9 first-party standard pages.
- The 2025 fourth edition of the Oxford Handbook of Banking, the 2022 second edition of The Principles of Banking, the ABA Principles of Banking 13th edition, OpenStax and Khan Academy learning materials, and the IMF FSI course.
- Foundational research by Diamond and Dybvig, Diamond's delegated-monitoring paper, Berger and Bouwman's bank-liquidity-creation study, and the Bank of England's modern money-creation article.
- The IMF Financial Sector Assessment Program and BIS international banking statistics programme.

## Content and analytical expansion

The category field guide now contains additional structured sections for:

- Banking institution archetypes, including retail, SME/commercial, wholesale, universal, cooperative, digital-first and development banks.
- Business-model economics and platform/partner-bank boundaries.
- Bank balance-sheet line items and the analytical questions attached to each.
- Income-statement components and their drivers.
- Eight bank-level metrics with formulas and interpretation caveats.
- International supervisory and accounting frameworks with explicit distinctions between standards, domestic law and accounting requirements.
- Practical work on peer comparison, international exposures, earnings bridges and ratio-source audit.

The canonical Markdown guide now includes a structured source catalogue and an evidence-use protocol. It explicitly warns against comparing incompatible reporting perimeters, jurisdictions, accounting bases, frequencies and consolidation levels.

## Localization and taxonomy

- The six non-English resource-summary locales have entries for every newly added canonical resource: Persian, Arabic, Simplified Chinese, Spanish, Hindi and French.
- Official source titles and URLs remain intact; localized summaries explain the resource without pretending that the source itself has been translated.
- The existing resource filters are reused. The page now classifies records tagged in the canonical `books` category as books, including handbooks and textbooks.
- No category ID, public route, locale code, global design token or site theme was changed.

## Evidence boundaries and known limitations

- The World Bank FinData portal, IMF FSI guide and dataset, ECB supervisory statistics, BIS LBS/CBS, FDIC, FFIEC, Federal Reserve, Basel and IFRS source pages were researched from their issuing institutions.
- U.S. datasets and supervisory tools are explicitly labelled as U.S.-specific. ECB supervisory statistics have a defined reporting perimeter. IMF and BIS datasets require metadata-aware use.
- Basel standards are not automatically domestic law. IFRS requirements apply where the relevant reporting framework has been adopted.
- Publisher access for commercial textbooks and journal articles may be paid or institution-dependent.
- The source catalogue is not a substitute for local legal advice, bank due diligence, regulatory capital calculations or a full audit of any institution.
- The current content does not claim that every external URL has passed the repository's automated HTTP link audit. That check, plus the full build and browser QA, remains a merge gate.

## Files changed

- `src/data/knowledge.ts` — 25 new structured resources plus the existing Basel Core Principles record's domain tag, with source type, provenance, audience, jurisdiction and editorial metadata.
- `src/data/resource-locales.ts` — six-locale summaries for all 25 new records; the existing Basel record retains its established translations.
- `src/data/category-guides.ts` — expanded structured field guide and exercises.
- `docs/domains/01-banking-fundamentals.md` — expanded source catalogue, methodology and evidence-use guidance.
- `src/pages/[locale]/knowledge/[slug].astro` — book-filter classification based on the canonical taxonomy and accurate heading for domain archetypes.
- `scripts/check-data.mjs` — enforce minimum domain coverage, all six resource types, expected source IDs and six-locale summaries.
- `docs/research/DOMAIN_RESEARCH_AND_ENRICHMENT_MASTER_PROMPT.md` — reusable 35-domain research and compatibility protocol.
- `docs/reports/DOMAIN_RESEARCH_COVERAGE.md` — historical baseline explicitly labelled as stale outside Domain 01.

## Validation required before merge

Run the repository's full existing validation suite, especially:

```bash
npm run check
npm run test:data
npm run check:domains
npm run check:catalogues
npm run check:category-locales
npm run check:resource-links
npm run check:responsive
npm run test:unit
npm run build
```

Also require full-route browser accessibility QA, mobile and desktop checks, Lighthouse, CodeQL and repository quality gates. Resolve any failing test or invalid external URL before merge. Do not treat a successful build as proof that the external source links are healthy.

## Next sequence

Proceed to Domain 02 only after Domain 01's data, link, localization, build and browser checks are green. Then repeat the same audit discipline in canonical order. The remaining 34 domains have not been marked complete by this change.
