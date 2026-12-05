# Banking Dataset Metadata Catalogue

This catalogue defines the metadata required to make financial datasets usable in research. Record fields at dataset or series level only when supported by the publisher. A portal-wide frequency or unit must never be copied to every series.

## Required metadata

| Field | Meaning | Rule |
|---|---|---|
| Provider | Publishing institution | Official publisher name |
| Dataset / dataflow | Named collection | Preserve formal title and identifier |
| Coverage | Geography, population, sectors and time span | State limits; avoid generic global claims |
| Frequency | Observation interval | Series-specific where it varies |
| Unit | Percent, currency, index, count, ratio, basis points, etc. | Preserve scale, currency and adjustment |
| Series identifier | Exact series key or indicator code | Copy from provider metadata |
| Update cadence | Release schedule and revision practice | Distinct from observation frequency |
| API access | Endpoint, protocol, format and authentication | Verify for the named dataset |
| Methodology | DSD, data dictionary, code list or methodology | Link first-party documentation |
| Retrieval / review date | When record was checked | Not the dataset publication date |

Unknown values must remain null or be marked "not stated by publisher". Never infer units, historical depth or cadence from a chart.

## Official sources

### BIS
Portal https://data.bis.org/ · API https://stats.bis.org/api-doc/v2/ · FAQ https://data.bis.org/faq  
Public SDMX REST access to data and metadata. Coverage includes international banking, credit, debt securities, liquidity and FX statistics. Frequency and geography vary by collection. BIS locational and consolidated banking statistics are quarterly; some collections are annual and market series may be more frequent. Series dimensions, units and exact keys must be read from each dataflow and DSD. Much reporting is jurisdiction-aggregated rather than individual-bank microdata.

### ECB
Portal https://data.ecb.europa.eu/ · API overview https://data.ecb.europa.eu/help/api/overview  
SDMX 2.1 REST services support discovery and retrieval. Coverage includes euro-area and EU monetary, banking, market, payment and macroeconomic statistics. Frequency is dataset- and series-dependent. Dimensions, attributes and series keys are defined in the relevant DSD. Inspect methodological breaks and country composition in long panels.

### IMF
Data https://data.imf.org/ · API https://data.imf.org/en/Resource-Pages/IMF-API · SDMX guide https://dsbb.imf.org/content/pdfs/IMFSDMXCentralWebServicesGuide.pdf  
SDMX web services expose dataset structures and supported data collections. Coverage includes macroeconomic, monetary, external, fiscal, financial-soundness and financial-access statistics. Frequency and release schedules are collection-specific. Preserve exact indicator codes, dimensions and units. FSI and FAS have distinct schemas and populations.

### World Bank
Data https://data.worldbank.org/ · Indicators API https://datahelpdesk.worldbank.org/knowledgebase/articles/889392-about-the-indicators-api-documentation  
Country, regional and global development indicators; financial development, inclusion, enterprise surveys and debt are separate products. Annual frequency is common but not universal. Preserve indicator code, unit, scale, country code and source note. Do not merge Global Findex household survey evidence with provider-side financial access statistics.

### FRED
Portal https://fred.stlouisfed.org/ · API https://fred.stlouisfed.org/docs/api/fred/  
US and international series from multiple source institutions. Daily, weekly, monthly, quarterly and annual frequencies exist. Series IDs are lookup keys, not substitutes for source definitions. API use requires an API key. Record source institution, seasonal adjustment, units and revisions.

### FDIC
Portal https://banks.data.fdic.gov/ · API docs https://banks.data.fdic.gov/docs/  
US insured depository institution financials, structure, branches and failures. Call Report financials are generally quarterly; structure and failure information follow event or publisher schedules. Preserve FDIC certificate number, RSSD ID where supplied, reporting period, item code and scale. US regulatory definitions are not automatically comparable internationally.

## Series record template

```yaml
provider:
dataset:
dataset_id:
series_id:
title:
coverage:
  geography:
  population:
  start_period:
  end_period:
frequency:
unit:
seasonal_adjustment:
update_cadence:
api:
  access:
  endpoint:
  protocol:
  formats:
  authentication:
metadata_url:
methodology_url:
license_url:
retrieved_at:
last_verified:
limitations:
```

## Validation rules
1. Copy series identifiers from publisher metadata.
2. Separate observation frequency from release cadence.
3. Include scale and currency in units. Percent and percentage points differ.
4. Reflect actual country coverage for the selected period.
5. Verify API support for the named dataset, not just its portal.
6. Record revisions, breaks, rebasing and methodology changes.
7. Follow attribution, reuse and licensing terms.
8. Keep retrieval, publication and verification dates separate.


## Implemented structured catalogue

The production registry is `src/data/datasets.json`. Its schema is versioned and validated by `scripts/check-datasets.mjs` as part of CI. The current snapshot contains twelve curated dataset or series records:

| Provider | Dataset / series | Identifier | Frequency | Unit | Release cadence |
|---|---|---|---|---|---|
| BIS | Locational banking statistics | Topic `LBS`; series key is dimension-dependent | Quarterly | USD; verify series scale | Quarterly, calendar-based |
| BIS | Consolidated banking statistics | Topic `CBS`; series key is dimension-dependent | Quarterly | USD; verify series scale | Quarterly, calendar-based |
| ECB | USD/EUR spot reference rate | `EXR.D.USD.EUR.SP00.A` | Daily | USD per EUR; see unit caveat in registry | Daily publication days |
| FRED / Federal Reserve | 10-year Treasury constant-maturity yield | `DGS10` | Daily | Percent, NSA | Daily business days |
| FRED / Federal Reserve | Effective federal funds rate | `FEDFUNDS` | Monthly | Percent, NSA | Monthly |
| FRED / Federal Reserve | USD/EUR spot exchange rate | `DEXUSEU` | Daily | USD per EUR, NSA | Daily business days |
| World Bank | GDP, current US dollars | `NY.GDP.MKTP.CD` | Annual | Current US$; API unit attribute is empty | Annual observations; release varies |
| World Bank | Consumer-price inflation | `FP.CPI.TOTL.ZG` | Annual | Annual percent change | Annual observations; release varies |
| World Bank / IMF FSI | Bank capital to assets ratio | `FB.BNK.CAPA.ZS` | Annual | Percent | Annual observations; release varies |
| World Bank / IMF FSI | Bank nonperforming loans to gross loans | `FB.AST.NPER.ZS` | Annual | Percent | Annual observations; release varies |
| World Bank WDI | Domestic credit to private sector | `FS.AST.PRVT.GD.ZS` | Annual | Percent of GDP | Annual observations; release varies |
| World Bank / IMF FAS | Commercial bank branches per 100,000 adults | `FB.CBK.BRCH.P5` | Annual | Branches per 100,000 adults | Annual observations; release varies |

### Identifier and unit discipline

- BIS `LBS` and `CBS` are topic identifiers, not universal time-series keys. A valid series key requires the selected dimensions from the publisher's DSD. The registry therefore stores a null `seriesIdentifier` and a mandatory explanation rather than inventing a key.
- ECB's exact key is copied from the ECB Data Portal. The series dimensions describe USD against EUR, while the portal's displayed unit metadata has shown a base-period attribute (`99Q1=100`). The registry flags this as partial verification and preserves the caveat instead of silently asserting a clean unit field.
- The World Bank GDP indicator title states current US dollars, while the sample Indicator API response returns an empty `unit` field. The registry preserves both facts and flags the metadata discrepancy.
- FRED series identifiers, observation frequency and units are copied from their series pages. FRED API observation requests require a registered API key.
- World Bank indicator codes are exact publisher identifiers. Standard Indicators API requests support JSON and XML without an API key.

### Required registry contract

Each record MUST include provider, dataset identity, publisher URL, metadata URL, geographic and population coverage, observation frequency, unit and scale, dataset identifier, exact series identifier or an explicit dimension-dependent explanation, update cadence, API protocol, endpoint, authentication, supported formats, methodology URL, limitations, last verification date and translations for all six non-English locales. The following distinctions are mandatory:

1. Observation frequency is not release cadence.
2. Dataset/topic identifiers are not necessarily series identifiers.
3. An empty publisher unit field must not be silently filled from a title without preserving the discrepancy.
4. Coverage is series- and period-specific; do not imply complete country coverage.
5. API access must describe authentication and supported formats.
6. Retrieval date, publisher release date and editorial verification date are separate concepts.
7. A partial verification status is preferable to a fabricated value.

### Official technical references

- BIS LBS scope, quarterly frequency, USD units and reporting-country aggregation: https://data.bis.org/topics/LBS and https://data.bis.org/faq
- BIS CBS scope and quarterly metadata: https://data.bis.org/topics/CBS
- BIS SDMX REST API v2 documentation: https://stats.bis.org/api-doc/v2/
- BIS LBS data structure definition: https://www.bis.org/pages/statistics/lbs-data-structure-definition.pdf
- ECB exact USD/EUR series key: https://data.ecb.europa.eu/data/datasets/EXR/EXR.D.USD.EUR.SP00.A
- ECB SDMX API: https://data.ecb.europa.eu/help/api/overview
- FRED DGS10: https://fred.stlouisfed.org/series/DGS10
- FRED FEDFUNDS: https://fred.stlouisfed.org/series/FEDFUNDS
- FRED DEXUSEU: https://fred.stlouisfed.org/series/DEXUSEU
- FRED observations API: https://fred.stlouisfed.org/docs/api/fred/series_observations.html
- World Bank GDP indicator: https://data.worldbank.org/indicator/NY.GDP.MKTP.CD
- World Bank inflation indicator: https://data.worldbank.org/indicator/FP.CPI.TOTL.ZG
- World Bank / IMF FSI bank capital ratio: https://data.worldbank.org/indicator/FB.BNK.CAPA.ZS
- World Bank / IMF FSI nonperforming-loan ratio: https://data.worldbank.org/indicator/FB.AST.NPER.ZS
- World Bank domestic credit to private sector: https://data.worldbank.org/indicator/FS.AST.PRVT.GD.ZS
- World Bank / IMF Financial Access Survey bank branches: https://data.worldbank.org/indicator/FB.CBK.BRCH.P5
- World Bank Indicator API metadata: https://datahelpdesk.worldbank.org/knowledgebase/articles/898599-indicator-api-queries

The localized static catalogue is published at `/[locale]/datasets/`. It exposes provider and frequency filters, source links, exact identifiers where available, authentication notes, formats, metadata caveats and source methodology. The registry is a curated discovery catalogue; it does not mirror observations or promise live data freshness.
