# Global directory geographic boundary data

The interactive directory globe uses a locally bundled, simplified-property GeoJSON copy of the Natural Earth Admin-0 country and area boundaries at 1:110m resolution.

- Upstream dataset: [datasets/geo-boundaries-world-110m](https://github.com/datasets/geo-boundaries-world-110m)
- Upstream file: [countries.geojson](https://github.com/datasets/geo-boundaries-world-110m/blob/main/countries.geojson)
- Underlying cartography: [Natural Earth](https://www.naturalearthdata.com/)
- Dataset licence: Open Data Commons Public Domain Dedication and Licence (PDDL 1.0); the underlying Natural Earth geometry is public domain.
- Local asset: `public/data/world-countries-110m.geojson`
- Geometry source commit/blob observed during import: `2fcecba48f66fb5d24ed0e9644e877a870f9c560`
- Feature count in imported asset: 177

Only the properties needed by the directory globe are retained: display name, administrative name, ISO alpha-2/alpha-3 attributes, continent, subregion and feature type. Polygon and multipolygon geometry is retained for rendering.

## Interpretation limits

This is a low-resolution geographic visualization layer, not a legal or authoritative register of sovereign status, borders, country names, ISO assignments, monetary arrangements or financial institutions. Natural Earth's boundaries represent de facto conditions under its own cartographic policy and may differ from legal or political claims. Features with `-99` ISO attributes are retained for map context but are not assigned invented ISO identifiers or profile routes.

The map contains 177 polygon features, 174 with valid ISO alpha-2 attributes. The 249-entry country label-point layer in [Country geography reference data](COUNTRY_GEOGRAPHY.md) fills the gaps for small countries and territories omitted from the 1:110m polygon layer. Seventy-five ISO entities are point-only at this polygon resolution. All 20 current banking-country profiles have a matching label point; Singapore is represented by a point rather than a 1:110m polygon. A visible polygon or point is not evidence that an institution record exists. Banking profiles continue to be maintained in the canonical registry at `src/data/global-banking-directory.ts`, with their own source and verification status.

No country flag artwork or institutional logo is embedded in this geographic dataset. The UI may use a Unicode regional-indicator flag as a compact identifier where a valid ISO alpha-2 code is present. Missing official logos are not replaced with invented emblems.
