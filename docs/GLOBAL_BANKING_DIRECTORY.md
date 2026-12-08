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

The directory landing page includes an interactive WebGL globe backed by a local Natural Earth 1:110m polygon asset and a 249-entry Natural Earth 1:10m country label-point layer. The browser WebGL API renders the shaded sphere; a synchronized 2D canvas renders country and area outlines and label points. No new UI framework, third-party runtime CDN, paid map API or map-tile service is required.

The globe supports pointer/touch rotation, wheel zoom, keyboard rotation and selection, animated camera focus, country selection, country-level profile indicators, a selected-geography panel and synchronization with the country filter. It falls back to a lightweight 2D sphere when WebGL is unavailable. Animation frames, event listeners and WebGL resources are released on page navigation.

The geography layer contains 249 country/territory reference records aligned to the May 2026 ISO 3166-1 alpha-2 snapshot, each with a generated localized country-profile route in all seven site languages. The snapshot is not a live ISO register and must be revalidated against the current ISO Online Browsing Platform before its identifiers are described as current. These are not 249 researched banking profiles. The canonical registry contains 20 country records, 11 of which have a central-bank association and 9 of which remain marked for research, plus 11 institution profiles and 8 organization profiles. The other 229 country pages are explicitly labelled **geographic record only** and **banking research pending**. Their presence must not be interpreted as evidence of an independent central bank, financial regulator or sovereign status.

The polygon layer contains 177 Natural Earth 1:110m features, 174 with valid alpha-2 attributes. The 249 Natural Earth 1:10m label points provide selectable reference points for small territories and countries omitted from the low-resolution polygon layer. Seventy-five ISO entities are therefore represented by a label point without a 1:110m polygon. Singapore is selectable through its label point even though its small geographic footprint is not represented as a polygon at this scale.

A gold ring indicates that the canonical registry contains a country-level central-bank association. A blue ring indicates the currently selected country. Neither marker represents the physical location of an institution, a verified legal mandate or an exact office coordinate. Subtle neutral points indicate geographic label points, not institutional locations. No institutional connection arcs are drawn while relationship claims remain under substantive review. Map features without ISO assignments remain contextual geography and are not given invented country routes.

The search index covers all 249 geographic records by English display name, alpha-2, alpha-3 and numeric code, plus native and localized Persian, Arabic, Simplified Chinese, Spanish, French and Hindi display names. Common central-bank abbreviations and researched institutional aliases are also indexed. Search uses Unicode normalization and bounded edit-distance matching for practical typo tolerance. Filters combine entity type, institution category, region, subregion, country and whether a country-level central-bank association is recorded in the researched registry, with visible active-filter feedback and a reset control. The central-bank filter distinguishes a recorded association from an unresearched record; it does not classify an unresearched entity as having no central bank. The current 11 institutional records are national central banks or monetary authorities; no regional central-bank profile is included yet. Currency, monetary-union, membership, national-versus-regional institution and country-versus-territory filters remain unavailable until the corresponding attributes are researched and classified.

The map does not contain institutional logos or official flag image assets. Where an ISO alpha-2 attribute exists, the interface uses a Unicode regional-indicator flag as a compact identifier. A missing official logo is not replaced by a fabricated emblem.

## Geographic sources and limitations

See [Global geographic boundary data provenance](data-sources/GLOBAL_GEO_BOUNDARIES.md) for the 1:110m polygon asset and [Country geography reference data](data-sources/COUNTRY_GEOGRAPHY.md) for the 249-entry ISO geography baseline, Natural Earth provenance, snapshot and licensing notes.

Natural Earth names, ISO attributes, regional labels and label points are discovery metadata, not legal determinations of sovereignty, official national nomenclature or current institutional mandates. The ISO Online Browsing Platform and relevant national institutions remain the authoritative sources for current country-code assignments and official institutional information. Capital cities, currencies, monetary arrangements and financial institutions are not inferred from map geometry.

The geographic checker is `scripts/check-directory-globe.mjs` and is included in `npm run test:directory`. It validates the 249-entry geography baseline, unique identifiers, numeric codes and label-point coordinates, the 177-feature polygon asset, profile overlays, point-only map coverage, WebGL/fallback controls, keyboard and pointer interactions, camera transitions, lifecycle cleanup, localized route generation, sitemap inclusion and attribution. These checks establish structural consistency only. They do not verify legal borders, sovereignty, official national names, capital/currency data or the completeness of the banking directory.

## Remaining coverage work

The directory now has a 249-entry geographic baseline, but its banking and regulatory research remains selective. The country registry has 20 entries, with 11 central-bank association records and 9 country entries still awaiting research. The other 229 pages are geography-only. The 238 records without a central-bank association do not yet have researched central-bank, monetary-authority, banking-supervisor, deposit-insurance, FIU, securities, insurance or payment-infrastructure relationships.

Further work is required to verify official country names and localized nomenclature, country/territory status, capitals, currency and monetary arrangements, international memberships, institutional logos, legal mandates, source dates and regional institution relationships. National and regional institutions must be researched from their own official sources. The current 11 institution and 8 organization records must not be presented as comprehensive global coverage.
