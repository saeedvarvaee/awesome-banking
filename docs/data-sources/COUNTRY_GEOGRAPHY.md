# Country geography reference data

The directory's baseline country and territory index is stored in `src/data/country-geography.ts`. It contains 249 country/territory reference records aligned to the May 2026 ISO 3166-1 alpha-2 snapshot, with a small geographic record for each entry. This is a pinned reference baseline, not a live or current-as-of-today ISO export.

## Source and licence

- Source repository: [benyki/geo-data](https://github.com/benyki/geo-data)
- Source file: [world/countries.json](https://github.com/benyki/geo-data/blob/f8b9a39befe10f13477422b5ee14a961e8e107ea/world/countries.json)
- Source provenance: [PROVENANCE.md](https://github.com/benyki/geo-data/blob/f8b9a39befe10f13477422b5ee14a961e8e107ea/PROVENANCE.md)
- Source licence: the upstream repository documents its Natural Earth country geometry, names, label points and area data as public domain. Its own contributions are placed under CC0 1.0. See the upstream [LICENSE](https://github.com/benyki/geo-data/blob/f8b9a39befe10f13477422b5ee14a961e8e107ea/LICENSE).
- Imported source commit: `f8b9a39befe10f13477422b5ee14a961e8e107ea`
- Retrieved for this repository: 2026-12-08
- Localized display-name source: [marcbachmann/localized-countries](https://github.com/marcbachmann/localized-countries/tree/83a474d1f506931b1a7012813cafdec098e8e3ca/data), package version 1.0.2 at commit `83a474d1f506931b1a7012813cafdec098e8e3ca`. The package declares the ISC licence in its [package.json](https://github.com/marcbachmann/localized-countries/blob/83a474d1f506931b1a7012813cafdec098e8e3ca/package.json). The imported locale files are `fa_IR.json`, `ar.json`, `zh_CN.json`, `es_ES.json`, `fr_FR.json` and `hi_IN.json`.
- Local source of truth: `src/data/country-geography.ts`

The upstream file contains 250 records. The `XK` / `XKX` Kosovo map alias is excluded because it is not an ISO 3166-1 assignment. The remaining 249 alpha-2 codes were cross-checked against the [datasets/country-list](https://github.com/datasets/country-list/blob/d0fa82f93a758e937658d0766b79fa037b66730b/data.csv) ISO 3166-1 snapshot at commit `d0fa82f93a758e937658d0766b79fa037b66730b`, which lists 249 entities as of May 2026. That cross-check dataset is not copied into this repository and is registered as a secondary source for traceability. ISO's [official ISO 3166 page](https://www.iso.org/iso-3166-country-codes.html) and Online Browsing Platform remain authoritative for current code assignments and updates. ISO also explains that country names are drawn from United Nations terminology sources rather than being defined by ISO itself. Accordingly, the Natural Earth names and community-maintained localized labels in this dataset are not represented as official legal country names.

## Imported fields

Each record contains:

- ISO alpha-2, alpha-3 and zero-padded numeric code attributes carried by the Natural Earth reference dataset
- Natural Earth display name
- Native/local display name where available
- Persian, Arabic, Simplified Chinese, Spanish, French and Hindi display names from the localized-countries reference package
- French and Spanish labels are sourced from the localized-countries package rather than the original Natural Earth fields
- Continent and subregion labels
- Natural Earth country label-point latitude and longitude

The source attributes and localized labels are used as discovery metadata and are not promoted to fully verified official nomenclature. The localized-countries translations are community-maintained display labels for search and localization, not certified legal names or official translations issued by national authorities. Natural Earth labels, ISO code attributes and regional groupings must be checked against the current ISO Maintenance Agency register and relevant national sources before being treated as authoritative legal or administrative data.

Capital cities, currencies, currency symbols, telephone codes, time zones, population values and national monetary arrangements are deliberately not imported from this source. Those fields need separately documented, field-specific sources and verification dates. A country label point is not a capital, central-bank office or regulator location.

## Relationship to the banking registry

The geography dataset and the banking registry serve different purposes:

- `country-geography.ts` is the single source for the 249-entry country/territory discovery index, ISO attributes, regional labels and map label points.
- `global-banking-directory.ts` remains the canonical source for researched banking country profiles, institution profiles, organization profiles, source records and institutional relationships.
- The banking registry has 20 country records. Eleven have a recorded central-bank association; nine are registry entries still awaiting banking research. The other 229 pages are explicitly marked **geographic record only** and **banking research pending**.
- Absence of a central-bank or regulator record is not evidence that an institution does not exist.
- All 249 geography records receive localized country-profile routes in each of the seven supported site languages. The profile content is not represented as a full translation of official national information.

## Map coverage

The globe uses two compatible Natural Earth layers:

- 177 low-resolution 1:110m polygon features in `public/data/world-countries-110m.geojson`, 174 of which carry valid alpha-2 attributes.
- 249 1:10m country label points from `country-geography.ts`.

The point layer allows small territories and countries omitted from the low-resolution polygon layer, including Singapore, to remain discoverable and selectable. A point-only marker means the globe uses a country label point because a suitable polygon is absent at 1:110m resolution. It does not imply that the country has no geographic boundary.

The map's country label points are cartographic reference points. They must never be interpreted as institution coordinates or legal boundary evidence.

## Update and validation policy

The imported data is a pinned snapshot, not a live ISO feed. A future refresh must:

1. Check current ISO 3166-1 assignments and change notices through the official ISO Online Browsing Platform.
2. Reconcile additions, deletions, name changes and reserved or exceptional code elements without inventing codes.
3. Confirm Natural Earth source version and public-domain provenance.
4. Review region/subregion changes and country label points.
5. Preserve the distinction between geographic records and researched banking profiles.
6. Update the source commit, retrieval date and validation evidence.

The directory globe checker validates 249 unique geography records, ISO-shaped identifiers, numeric codes, label-point coordinates, 20 banking-profile overlays, polygon coverage, point-only coverage, localized route generation and sitemap inclusion. These checks prove structural integrity, not legal sovereignty, current official naming or the existence and mandate of a financial institution.
