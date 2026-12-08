# Global Banking Directory — Phase 03

**Status:** Initial structured discovery release, pending CI and editorial source review  
**Canonical implementation:** `src/data/global-banking-directory.ts`  
**Localized route namespace:** `/[locale]/directory/`  
**Locales:** `en`, `fa`, `ar`, `zh-cn`, `es`, `hi`, `fr`

## Purpose and boundary

The directory is a static-first, evidence-aware index of institutions, financial organizations and country-level banking context. It is additive to the existing knowledge hub, research layer and official institution-register index. It does not replace national licensing registers, the existing institution-register discovery catalogue, or any regulator's own legal records.

The initial batch contains 11 institutional profiles, 8 organization profiles and 20 country profiles. Country coverage is explicitly selective. Eleven country profiles have a central-bank relationship; the remaining nine are marked not yet profiled. No commercial-bank census, digital-bank census, executive directory or researcher directory is claimed.

No personal profiles are published in this initial release. A typed person-profile contract exists with mandatory human review and a publication approval gate. A public source URL alone is never sufficient to publish a person or assert a current position.

## Routes

- `/[locale]/directory/` — searchable and filterable index.
- `/[locale]/directory/[slug]/` — institution and organization profiles.
- `/[locale]/directory/countries/[code]/` — country profiles using ISO 3166-1 alpha-2 codes.

All seven locale route sets are statically generated. The global navigation and XML sitemap include the directory and its profile routes. Canonical entity IDs do not change with locale. Persian and Arabic use the existing RTL layout behavior.

## Entity and relationship model

The registry separates:
- `CountryProfile`
- `InstitutionProfile`
- `OrganizationProfile`
- `PersonProfile`
- `DirectorySource`
- `DirectoryRelationship`

Institution and organization profiles have distinct categories and typed fields. Country-to-institution relationships use stable IDs and a typed `central-bank-of` relation. They are not inferred from display-name matching. Sources are referenced by stable source IDs.

The initial country code evidence points to ISO's official country-code reference. Institution and organization evidence points to each entity's official website. Each source record states the narrow claim it supports. The current official-site references are discovery evidence only; they do not substantiate every profile statement.

## Verification semantics

- **Verified:** the material claims in the published record have been checked against current authoritative evidence and the scope of that review is recorded.
- **Partially Verified:** only explicitly identified claims have been checked; unreviewed fields remain clearly distinguished.
- **Historical:** the record describes a former entity, role or status with a dated historical scope.
- **Needs Review:** a record is structurally complete enough to display but has not passed substantive editorial source review.
- **Unverified:** evidence is absent, inadequate or contradictory.

The initial batch is marked **Needs Review**. It has no fabricated `lastVerified` dates. A URL passing an HTTP check does not promote a record to Verified. Editorial review must inspect the page, establish what each source supports, record a review date, and update the status only for claims actually checked.

## Relationship provenance and temporal history

Every relationship is a first-class record with a stable ID, source entity, target entity, relation type, source-reference IDs, verification state, registry recording date and an editorial note. A relationship is not verified merely because both endpoint entities exist.

Temporal fields have distinct meanings:

- `recordedAt` is when this relationship record entered the repository registry. It is not the date the legal or institutional relationship began.
- `validFrom` is the evidence-backed start of the relationship's effective period, when known.
- `validTo` is the evidence-backed end of the effective period, when known. Validity intervals use the half-open convention `[validFrom, validTo)`.
- `lastVerified` is the date an editor checked the relationship claim against the cited evidence. It is not a legal effective date.
- `supersededBy` points to a successor relationship record when a prior relationship has been replaced.

Do not infer `validFrom` or `validTo` from a website's publication date, a registry ingestion date, a current institution name or an unverified secondary source. A historical relationship requires a supported end date. Superseded records remain in the registry rather than being silently overwritten.

For a given source, target and relation type, temporal versions must not overlap. A successor reference must resolve to an existing relationship with the same relation type and target. Supersession cycles are invalid. Historical records do not count as active relationships when reconciling the current country registry.

The initial 11 candidate central-bank associations have `recordedAt: 2026-12-08`, no inferred validity dates and no `lastVerified` date. Their verification state remains `Needs Review` until claim-specific primary evidence establishes the mandate and jurisdiction.

## Privacy and editorial controls

Only role-relevant, publicly documented professional information may be considered for a person profile. The directory must not collect private contact details, home addresses, sensitive personal data, personal phone numbers or private email addresses. Professional photographs require a documented reuse licence or clear permission; otherwise no image is published.

Person records require:
1. An authoritative institutional biography, official appointment notice or equivalent primary evidence.
2. Exact identity disambiguation.
3. Dated evidence for every current title and institutional affiliation.
4. Human editorial review and explicit approval before publication.
5. A correction and removal route.

No automated scraping of restricted services or personal profiles is permitted. No unmoderated public submission system is provided. Inclusion is not endorsement, certification, a judgement of influence or a recommendation.

## Corrections and removal

Use the repository's **Directory correction / removal** issue form. Include the exact profile URL, the disputed field, a public source supporting the correction, and whether the request concerns inaccurate, outdated or personal information. Do not include private or sensitive personal data in an issue. A maintainer reviews the request before changing or removing a record. Security-sensitive or personal-data removal requests should avoid unnecessary public disclosure and be escalated to repository maintainers.

## Contribution and quality gate

Use the **Directory entry proposal** issue form for new institutional and organizational records. Every proposal must include an official website, a stable entity identifier proposal, category, jurisdiction or geographic scope, a concise neutral description, limitations and first-party source evidence. Duplicate IDs and broken relationships are rejected by the automated checker.

Person proposals are not published by automation. They require human review and the evidence standard above. Contributions retain Git attribution and are reviewed through pull requests.

Run locally:

```sh
npm run test:directory
npm run check
npm run build
npm run test:site
```

The directory validator checks unique IDs, country-code shape, country-to-central-bank references, typed categories, HTTPS URLs, source-reference integrity, conservative verification states, relationship validity intervals and supersession chains, person-review guardrails, generated routes, search controls and sitemap coverage. The repository's existing quality gate continues to run its broader regression, accessibility, localization, browser and security checks.

## Coverage and known limitations

This is a curated initial sample, not a comprehensive global directory. Commercial banks, digital banks, investment banks, development banks, non-bank financial institutions, most national regulators, professional associations, universities, research centers, technology vendors, executives, researchers and experts remain to be researched and added.

Descriptions are currently maintained in English. Interface labels are localized across seven languages. The UI explicitly discloses this boundary; machine-translated biographies are not treated as verified translations. Country coverage and institutional mandates are not inferred beyond the source scope.

The current initial batch is intentionally conservative. It should grow through reviewed, source-backed contributions rather than by importing large unverified name lists.


## Interactive geographic discovery

The directory landing page includes an interactive WebGL globe backed by the locally bundled `public/data/world-countries-110m.geojson` asset. The globe uses the browser WebGL API directly for its shaded sphere and a synchronized 2D canvas overlay for Natural Earth country and area outlines. This avoids a new UI framework, a third-party runtime CDN, a paid map API or a mandatory network call for map tiles.

The globe supports pointer/touch rotation, wheel zoom, country selection, country-level profile indicators, a selected-geography panel, and synchronization with the country filter. It falls back to a lightweight 2D sphere when WebGL is unavailable. Animation frames, event listeners and WebGL resources are released on page navigation.

The bundled geographic snapshot contains 177 Natural Earth 1:110m features and is approximately 417 KiB. It is a low-resolution cartographic layer, not a country census. It contains 174 valid alpha-2 attributes. The structured registry currently contains 20 country profiles, 11 institutional profiles and 8 organization profiles. Nineteen of the twenty current country profiles have a matching polygon in this low-resolution layer. Singapore is not represented at this scale because of its small geographic footprint. The Singapore profile remains searchable and directly accessible from the country index.

A hollow map marker indicates that the canonical registry contains a country-level central-bank association. It does not represent the physical location of the institution, a verified legal mandate, or an exact office coordinate. No institutional connection arcs are drawn while relationship claims remain under substantive review. The map retains Natural Earth features with no assigned ISO code for geographic context, but does not invent identifiers or country profile routes for them.

The search index includes English, Persian and Arabic aliases for the current country sample, common central-bank abbreviations, alpha-2/alpha-3 search tokens, Unicode normalization and bounded edit-distance matching for practical typo tolerance. Filters combine entity type, region and country. The search and map remain static-first and use no external search API.

The map does not contain institutional logos or official flag image assets. Where an ISO alpha-2 value exists, the interface uses a Unicode regional-indicator flag as a compact identifier. A missing official logo is not replaced by a fabricated emblem.

## Geographic source and limitations

See [Global geographic boundary data provenance](data-sources/GLOBAL_GEO_BOUNDARIES.md) for the imported dataset, licence and attribution. Natural Earth geometry represents de facto cartographic boundaries and is not a legal statement about sovereignty or disputed borders. The Natural Earth map attributes are not a substitute for the ISO Maintenance Agency's current country-code register.

The geographic checker is `scripts/check-directory-globe.mjs` and is included in `npm run test:directory`. It validates the pinned feature count, geometry types and coordinates, duplicate map identifiers, profile-to-map matching, WebGL/fallback controls, interaction hooks, cleanup hooks and attribution. These checks establish structural consistency only. They do not verify political boundaries, institutional mandates, official logos, country currencies or the completeness of the banking directory.

## Remaining coverage work

The current release remains a selective institutional directory. It does not yet provide all ISO 3166-1 countries and territories as fully researched country profiles, complete localized official names, capitals, currency and monetary arrangements, or complete national/regional regulator, deposit-insurance, FIU, securities, insurance and payment-infrastructure profiles. These records require a separately reviewed authoritative data-enrichment process. A map polygon or a country name is not evidence of a central bank or regulator. The current country sample must not be presented as comprehensive global coverage.
