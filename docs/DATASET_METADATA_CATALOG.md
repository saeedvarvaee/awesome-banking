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
