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

## Verified series-level examples

The following records are concrete examples, not claims that the entire provider catalogue has been exhaustively inventoried. Values were checked against the publisher pages and API documentation on 2026-12-05. A series record must be rechecked before reuse because providers revise observations, metadata and release schedules.

### BIS — United States commercial property prices

- Dataset / dataflow: Commercial property prices, `WS_CPP`, version `1.0`
- Series identifier: `Q.US.0.A.0.2.6.0`
- Coverage: United States; 1945-Q4 through 2026-Q2 on the checked publisher record
- Frequency: Quarterly
- Unit: Index, 2010 = 100
- Release cadence: No fixed calendar was stated on the series page. Check the current publisher record and revisions.
- Series record: https://data.bis.org/topics/CPP/BIS%2CWS_CPP%2C1.0/Q.US.0.A.0.2.6.0
- API documentation: https://stats.bis.org/api-doc/v2/
- Discovery and API guidance: https://data.bis.org/help/tools

### ECB — US dollar per euro reference exchange rate

- Dataset / dataflow: Exchange rates, `EXR`
- Series identifier: `EXR.D.USD.EUR.SP00.A`
- Coverage: USD against EUR reference exchange rate
- Frequency: Daily
- Unit: US dollars per euro
- Release cadence: ECB reference rates are published on working days; check the ECB release calendar and revision history.
- Series record: https://data.ecb.europa.eu/data/datasets/EXR/EXR.D.USD.EUR.SP00.A
- API documentation: https://data.ecb.europa.eu/help/getting-data-web-services-sdmx-0
- Series-key construction and observations: https://data.ecb.europa.eu/help/api/data

### World Bank — GDP (current US$)

- Dataset: World Development Indicators
- Indicator identifier: `NY.GDP.MKTP.CD`
- Coverage: Economies and aggregates with reported observations; availability varies by economy and period
- Frequency: Annual
- Unit: Current US dollars
- Release cadence: Source-dependent annual updates; revisions and coverage vary by indicator and economy.
- Indicator record: https://data.worldbank.org/indicator/NY.GDP.MKTP.CD
- API documentation: https://datahelpdesk.worldbank.org/knowledgebase/articles/889392-about-the-indicators-api-documentation
- Indicator metadata query: https://datahelpdesk.worldbank.org/knowledgebase/articles/898599-indicator-api-queries

### FRED — 10-year US Treasury constant-maturity yield

- Dataset / release: H.15 Selected Interest Rates
- Series identifier: `DGS10`
- Coverage: United States; observations begin in 1962. Confirm current endpoints on the live record.
- Frequency: Daily
- Unit: Percent, not seasonally adjusted
- Release cadence: Daily business-day observations under the H.15 release; observations may be revised.
- Series record: https://fred.stlouisfed.org/series/DGS10
- API documentation: https://fred.stlouisfed.org/docs/api/fred/
- Publisher methodology: https://www.federalreserve.gov/data/ddp-fred-user-guide.htm
- API access: Requires registration and an API key.

## Dataset-level records that still need series selection

### IMF Financial Soundness Indicators

- Dataset identifier: `IMF.STA:FSIC`
- Published frequencies: Annual, monthly and quarterly, depending on country and indicator
- Coverage: Participating economies; sector, indicator and period coverage varies
- Units: Indicator-specific; read the unit, scale and adjustment from the selected series metadata
- Series identifier: Not a single dataset-wide key. Resolve the exact key after selecting country, sector, indicator and frequency.
- Release cadence: Country reporting and IMF dissemination vary; no single dataset-wide release date applies.
- Dataset record: https://data.imf.org/en/datasets/IMF.STA%3AFSIC
- API documentation: https://data.imf.org/en/Resource-Pages/IMF-API

### FDIC BankFind Suite

- Dataset: Financial, summary, institution, location, history, failure and deposit datasets
- Coverage: US insured depository institutions; endpoint and reporting-period coverage vary
- Frequency: Call Report financials are generally quarterly; other endpoints have their own publication schedules.
- Units: Field-specific. Preserve the API field definition, scale and reporting period.
- Series identifier: No universal series key. Record the institution identifier, endpoint and item/field code for each selected observation.
- API access: Public API; consult endpoint-specific definitions. The documentation describes JSON and CSV output and API access requirements.
- API documentation: https://api.fdic.gov/banks/docs/
- Bulk data: https://banks.data.fdic.gov/bankfind-suite/bulkData

## Current coverage boundary

Four concrete series examples above have publisher-backed identifiers, units and observation frequencies. IMF FSI and FDIC are currently documented at dataset/API level, not as fully populated individual series records. Their series-level identifiers, units and release schedules must not be presented as complete until individual country/indicator or institution/field selections are recorded. The public website uses explicit partial status for these records.

