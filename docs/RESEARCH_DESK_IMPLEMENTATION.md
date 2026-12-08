# Research Desk implementation

**Implementation branch:** `feat/research-desk-platform-main-2026-12-08`  
**Route:** `src/pages/[locale]/research/index.astro`  
**UI component:** `src/components/ResearchDesk.astro`  
**Snapshot:** 2026-12-08

## Architecture

The localized Astro route remains the owner of static route generation, the shared site header, page metadata and the existing seven-locale URL structure. The research workspace is isolated in `ResearchDesk.astro`; all visual rules are scoped beneath `.research-desk` and do not modify global styles.

The component reads existing canonical repository data rather than creating a second catalogue:

- `src/data/knowledge.ts`: 35-domain taxonomy and curated resources.
- `src/data/research-publications.json`: structured publication records.
- `src/data/institution-directories.ts`: first-party institutional registers.
- `src/data/monetary-institutions.ts`: national monetary-authority directory.
- `src/data/researchers.ts`: typed researcher records, selected works, scholarly identifiers, optional portrait attribution and field-level source provenance. During CI link auditing, the Central Bank of Jordan's former `/EN/` landing URL returned 404; it was updated to the institution's current `/default/en` home page. This is a narrowly scoped release-blocker correction, not a redesign of the directory.

The research workspace presents 25 banking research domains selected from the existing 35-domain taxonomy. This is a view over the taxonomy, not a new domain system.

## Interaction model

The workspace is static-first and requires no runtime API or paid service. Search, type, domain and year filters operate on data embedded at build time. Tabs switch between domains, researcher profiles, institutional registers, publications, datasets and methods. The domain cards apply the matching domain filter.

The network illustration is explicitly illustrative. It does not encode real geographic locations, institutional relationships or researcher collaborations.

## Localization and accessibility

The existing Astro route continues to generate all seven locale paths. Interface copy is provided for English, Persian, Arabic, Simplified Chinese, Spanish, Hindi and French. Persian and Arabic use the route's existing RTL direction. Original researcher, institution and publication names are retained.

Controls are native HTML elements with labels, keyboard focus styles, tab-to-panel relationships, and arrow/Home/End keyboard navigation. Search normalization applies Unicode compatibility normalization and common Arabic/Persian character and diacritic normalization. The responsive layout collapses to fewer columns on narrow screens and honors reduced-motion preferences. The illustration is decorative and does not carry research data.

## Researcher selection and verification methodology

The current two records are a seed set, not a league table. Candidate discovery may use IDEAS/RePEc Banking rankings, OpenAlex, Semantic Scholar and institutional research pages. The IDEAS/RePEc banking ranking is explicitly experimental and sample-based: it measures only material catalogued in RePEc, uses parsed citations for some criteria, and covers registered RePEc authors and listed institutions. It is therefore a discovery signal, not a complete population or a direct measure of research quality.

A profile is eligible for the public verified set only after the identity and the displayed role have a first-party institutional or scholarly source. Selected works must be present on the issuing institution's or publisher's own record and the person's authorship must be visible there. Missing current affiliation, country, identifiers and portrait rights remain null or omitted. The directory does not publish a composite score or citation ranking.

## Researcher directory status

The researcher panel is a deliberately small, typed and source-linked seed set, not a claim to have completed the requested 100-person directory. The current records include Claudio Borio and Hyun Song Shin. Their institutional biographies and selected works were checked on 2026-12-08:

- Claudio Borio is labelled as former Head of the BIS Monetary and Economic Department.
- Hyun Song Shin is labelled as Governor of the Bank of Korea, not as a current BIS employee.

Portraits are not embedded. Initial-based placeholders avoid incorrect image attribution. No citation metrics, ORCID identifiers or OpenAlex IDs are fabricated. Expansion to approximately 100 profiles requires a separate structured dataset with per-field provenance, identity disambiguation, role dates, portrait rights and verification status.

## Known limitations

- The researcher directory is not yet near the 100-profile target.
- The typed researcher schema currently contains two verified seed records and is not yet a 100-person directory.
- Publication, dataset and institutional metadata are discovery metadata; users must check the issuing source before formal citation or reuse.
- The current filters are client-side and apply to the records rendered in each active tab. Domain metadata is available for the curated resource catalogue, datasets and the two seed researcher profiles; publication records currently support text and publication-year filtering. Filters are not a cross-catalogue search API.
- Geographic research coverage and collaboration networks are not visualized because reliable coordinates and relationship data have not been established.
- No production build, browser test, Lighthouse audit or screen-reader test is claimed by this document.

## Validation procedure

Before merging, run the repository's existing checks from the repository root:

```sh
npm ci
npm run check
npm run build
npm run test:site
npm run test:data
npm run test:institutions
npm run check:catalogues
```

Then test each route: `/en/research/`, `/fa/research/`, `/ar/research/`, `/zh-cn/research/`, `/es/research/`, `/hi/research/` and `/fr/research/`. Verify search, combined filters, reset, each tab, keyboard navigation, mobile layouts and RTL alignment. A passing static build alone is not evidence that these browser interactions work.
