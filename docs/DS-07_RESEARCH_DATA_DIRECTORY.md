# DS-07 — Research, Data and Global Directory

**Status:** additive governance and integrity layer  
**Branch:** `ds-07/research-data-directory-2026-12-21`  
**Scope:** research publications, researcher profiles, financial dataset records, institutional registers and the existing global banking directory.

## Objective

Strengthen the existing Research, Data and Directory capabilities without introducing a second catalogue, a backend, a paid API, a new runtime dependency or a parallel route hierarchy. DS-07 treats the current repository datasets and pages as canonical and adds explicit quality controls around them.

This document is an implementation contract, not a claim that the directory is exhaustive or that every record has been independently re-verified.

## Canonical ownership map

| Capability | Canonical source | Existing route / component |
|---|---|---|
| Research discovery and domain resources | `src/data/knowledge.ts` | `src/pages/[locale]/research/`, `ResearchDesk.astro` |
| Structured publications | `src/data/research-publications.json` | `src/pages/[locale]/research/publications/` |
| Researcher profiles | `src/data/researchers.ts` | Research Desk researcher tab |
| Dataset examples | Dataset route frontmatter in `src/pages/[locale]/datasets/index.astro` | `/[locale]/datasets/` |
| Official institutional registers | `src/data/institution-directories.ts` | Research Desk and `/[locale]/institution-registers/` |
| Country and institution entities | `src/data/global-banking-directory.ts` | `/[locale]/directory/` |
| Country indicators and comparison experience | `src/components/GlobalCountryPlatform.astro` | `/[locale]/comparisons/` |

The ownership map is deliberate. Do not copy records from one catalogue into another simply to make a page appear fuller. A page may present a filtered view of a canonical dataset, but it must not become a competing source of truth.

## Evidence and status semantics

### Publications

- Keep the publication title and author attribution in the source language.
- Preserve the publisher record URL and DOI exactly as published.
- A DOI is an identifier, not proof that the linked full text is open access.
- Do not infer peer-review status from a publisher, journal name or document type.
- Do not describe a publisher-linked metadata record as an independent quality assessment.
- Record summaries as editorial descriptions and keep them distinguishable from publisher abstracts.

### Researchers

- Use a stable, language-independent identifier for each person.
- Verify identity and each displayed role against a first-party institutional or scholarly source.
- Role dates matter. Former roles must not be rendered as current appointments.
- Keep source provenance at field level through the `sources[].fields` array.
- Do not infer missing country, affiliation, identifiers, citation counts or portrait rights.
- A portrait requires an attributable source and explicit licence information.
- The researcher set is evidence-gated. A small verified set is preferable to a larger speculative list.
- Do not rank researchers or imply that the current seed set represents global coverage.

### Datasets and indicators

A series-level record should expose, when the publisher supplies them:

- Provider and formal dataset/dataflow name
- Exact series or indicator identifier
- Geographic and population coverage
- Observation frequency
- Unit, scale, currency and seasonal adjustment
- Release cadence, separately from observation frequency
- API protocol, endpoint and authentication requirements
- Metadata, methodology and licence links
- Retrieval date, last verification date and known limitations

Unknown values must remain unknown. Never infer a series unit, update schedule, historical coverage or API capability from a portal landing page or chart.

Use `verified` only for records with a publisher-backed series identifier and sufficiently specific series metadata. Use `partial` for dataset-level records where the exact series key or series-specific metadata still requires selection. Do not upgrade a record solely because its portal is official.

### Institution registers and directory entities

- A register is a discovery source, not a consolidated live licensing database.
- Distinguish a central-bank membership list, systemic classification, supervisor directory and legal authorisation register.
- A record in a directory is not evidence that an institution currently holds a particular licence.
- Current authorisation, legal entity, permitted activities and status must be checked with the competent authority.
- Preserve jurisdiction, source date, last checked date, update cadence and limitations separately.
- Country coverage is selective until a documented completeness methodology proves otherwise.
- Do not infer bank count, market share, systemic importance or active status from a partial directory.

## Automated integrity gate

Run:

```sh
node scripts/check-research-data-integrity.mjs
node scripts/check-institution-directories.mjs
node scripts/check-global-banking-directory.mjs
node scripts/check-global-country-platform.mjs
```

The DS-07 checker validates:

1. JSON parseability and unique publication IDs.
2. Required publication metadata, author lists, year bounds, DOI shape and HTTPS publisher links.
3. Researcher identity fields, verification status, dates, source links, field-level evidence and selected-publication links.
4. Unique institutional-register IDs, jurisdiction, scope, limitations, supported register types, update cadence, access type and dates.
5. Dataset IDs, provider metadata, exact/partial series semantics and source/API/methodology links.
6. Canonical localized route generation and the seven supported locale codes.

The existing institution, global-directory and country-platform checkers remain authoritative for their deeper registry-specific contracts. This DS-07 checker does not replace them.

## Route and design constraints

- Preserve all seven locale codes: `en`, `fa`, `ar`, `zh-cn`, `es`, `hi`, `fr`.
- Preserve current route paths, canonical metadata, sitemap behavior and the existing navigation registry.
- Preserve RTL direction for Persian and Arabic. Use logical CSS properties for any future page styling.
- Follow root `DESIGN.md`: navy, warm white and muted gold; light reading surfaces for dense data; visible focus; semantic tables; reduced motion.
- Do not add a globe dependency or map tiles solely for decoration. A geographic visualization requires verified coordinates or a documented country-code join and a list/table alternative.
- Do not add remote fonts, paid services, API keys, a backend or a client-side framework for static catalogues.
- Keep large catalogues static-first and lazy-load any optional visualization.

## Change isolation

This DS-07 slice adds the integrity contract, checker and focused workflow, and adds one explicit checker invocation to the existing reusable quality gate. The quality-gate change is a single additive step; it does not change application code or shared UI.

It does not rewrite shared navigation, global CSS, the 35-domain taxonomy, the Research Desk component, existing datasets, locale files, package manifests or other design-system workstreams. Follow-up UI changes must be scoped to the existing owner component and reviewed against concurrent DS branches before editing.

## Acceptance and evidence

A passing integrity checker proves structural contracts only. It does not prove that a source URL is currently reachable, that every source statement is true, that a licence is current, or that a translation is editorially verified.

Before a release, additionally run:

```sh
npm ci
npm run check
npm run build
npm run test:site
npm run test:data
npm run test:institutions
npm run test:directory
npm run check:global-country-platform
npm run check:catalogues
npm run check:responsive
npm run test:unit
```

For user-facing changes, run browser QA for all seven locales at mobile and desktop widths. Report the actual workflow results and keep pending or unavailable checks explicit.
