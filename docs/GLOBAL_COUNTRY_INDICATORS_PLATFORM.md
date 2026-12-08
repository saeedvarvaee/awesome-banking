# Global Country Indicators Platform

Review date: 2026-12-08

## Delivery boundary

The comparison route is extended with a browser-side global country and indicator workspace. It reuses the existing Astro localized route and preserves `/[locale]/comparisons/`. The new component is isolated in `src/components/GlobalCountryPlatform.astro`; it does not replace the existing World Bank country comparison, FDIC bank comparison, or institution-register comparison.

The implementation is static-first: the Astro page is generated at build time and all public data requests happen in the visitor's browser. No credentials, server runtime, paid API or Python runtime is required on GitHub Pages.

## Sources and data contracts

### World Bank country metadata

- Endpoint: `https://api.worldbank.org/v2/country?format=json&per_page=400`
- Publisher: World Bank.
- Fields used: World Bank economy identifier (ISO alpha-3 where supplied), ISO alpha-2, name, capital city, region, administrative region, income level, lending type and coordinates.
- Aggregate records are excluded when `region.id === "NA"`.
- The selector is a World Bank economy directory, not a complete ISO 3166 country-and-territory registry. The World Bank's coverage is the source-of-record for this view; territories and special administrative economies are present only where the publisher provides a country/economy record.
- Country names first use REST Countries translations for the selected interface language, then the browser's `Intl.DisplayNames` implementation when an ISO alpha-2 code is available. The World Bank's official English name remains the fallback. This is interface localization, not a publisher-certified official translation.
- The World Bank directory is rendered before optional enrichment. One REST Countries request then adds localized common names, subregions, currency metadata and the provider's independent-status field, cached in the current page session. The profile retrieves the latest non-empty population observation using `mrnev=1`. Missing metadata remains unavailable.

### World Bank indicator catalogue and observations

- Catalogue endpoint: `https://api.worldbank.org/v2/indicator?format=json&per_page=20000&page=1`
- Observation endpoint: `https://api.worldbank.org/v2/country/{ISO3;ISO3}/indicator/{indicator-code}?date={year}&format=json&per_page=1000`
- The API documentation describes nearly 16,000 time series across more than 45 databases. The catalogue response is loaded on demand in the browser and searched locally by indicator name, code and source note.
- Metadata shown includes official code, name, unit, source and source note when supplied. Frequency is not consistently exposed by the indicator catalogue and is not inferred.
- Comparisons request one common observation year and one indicator for all selected World Bank economies. Null observations are rendered as missing, never as zero or an interpolated value.
- The current workspace caps selection at eight economies and returns at most 300 directory rows per filtered view for browser responsiveness. The full filtered count is shown.
- The initial implementation does not yet implement a historical multi-year chart, regional ranking engine, GDP-normalized transformations, or a downloadable full time-series bundle. These remain explicit follow-on work rather than implied capabilities.

### Geographic boundaries and globe

- Boundary source: Natural Earth country polygons distributed by the `datasets/geo-countries` project at `https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson`.
- The globe is loaded lazily from Globe.gl via an external ESM CDN only after country metadata is available.
- The GeoJSON country key is `ISO3166-1-Alpha-3`; it is joined to World Bank ISO alpha-3 identifiers. Records without a matching ISO key can still appear as polygons but cannot be selected into a World Bank comparison.
- Region colors are keyed to World Bank region identifiers. Selected economies receive a separate highlight.
- The globe is an optional enhancement. If the CDN, GeoJSON source, WebGL or browser capability is unavailable, the directory and comparison controls remain usable.
- Natural Earth geometry is not a legal boundary or a definitive statement on sovereignty or disputed status.

### Exchange rates

- Provider: Frankfurter v2, `https://api.frankfurter.dev/v2/`.
- Currency list: `/currencies`, using ISO 4217 currency identifiers.
- Latest pair rate: `/rate/{BASE}/{QUOTE}`.
- The calculator multiplies the returned `rate` by the entered amount. It displays the provider observation date and identifies the result as a Frankfurter blended reference rate.
- Frankfurter v2 blends reference rates from multiple central banks and official institutions. The blended rate is not an executable bid/ask quote. The provider can also pin a specific authority through its provider parameter, but provider selection is not yet exposed in this interface.
- Unsupported pairs and provider errors are reported without substituting another source.
- Historical rates and time-series endpoints are available from the provider but are not yet wired into this interface.

## Localization and navigation

The page title and the primary desktop/mobile navigation label are localized as follows:

| Locale | Label |
|---|---|
| English | Country Indicators Comparison |
| Persian | مقایسه شاخص‌های کشورها |
| Arabic | مقارنة مؤشرات الدول |
| Simplified Chinese | 国家指标比较 |
| Spanish | Comparación de indicadores por país |
| Hindi | देशों के संकेतकों की तुलना |
| French | Comparaison des indicateurs des pays |

The existing localized route paths and canonical URL structure are preserved. Persian and Arabic continue to use the existing RTL page direction. The new component uses isolated class names and does not modify global CSS tokens.

## Quality and analytical limitations

- API requests are anonymous HTTPS GET requests. There is no server-side cache in this browser-only phase.
- Provider outages, CORS changes, CDN availability, browser locale support and rate limits can affect the interactive layer.
- A country-year value is not comparable merely because it is numeric. Definitions, units, source databases, methodology and revisions must be checked before interpretation.
- No composite country score or causal interpretation is produced.
- The country directory's coverage follows World Bank country/economy metadata and must not be described as every ISO territory.
- The existing FDIC comparison remains limited to US FDIC-insured institutions. It is not a global bank balance-sheet dataset.

## Primary references

- World Bank Indicators API: https://datahelpdesk.worldbank.org/knowledgebase/articles/889392
- World Bank indicator queries: https://datahelpdesk.worldbank.org/knowledgebase/articles/898599
- World Bank country metadata and V2 improvements: https://datahelpdesk.worldbank.org/knowledgebase/articles/1886674
- Natural Earth country polygons: https://github.com/datasets/geo-countries
- Globe.gl: https://globe.gl/
- Frankfurter API v2: https://frankfurter.dev/
- Frankfurter methodology: https://frankfurter.dev/methodology/
- REST Countries: https://restcountries.com/
