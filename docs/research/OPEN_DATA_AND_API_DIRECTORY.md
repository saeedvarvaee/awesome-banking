# Open Financial Data and API Directory

**Reference date:** 2026-12-07  
**Scope:** Selected official data portals relevant to banking, monetary economics and financial stability.

## 1. Main official providers

| Provider | Relevant coverage | Official access point | Important limitation |
|---|---|---|---|
| IMF Data | International financial statistics, monetary/financial statistics, balance of payments, financial access and macroeconomic datasets | https://data.imf.org/ | Dataset definitions, reporting populations and revisions differ. |
| BIS Statistics | Banking, credit, debt securities, derivatives, property prices, exchange rates and central-bank statistics | https://data.bis.org/ | Check each series' metadata, country coverage and break history. |
| ECB Data Portal | Euro-area and EU monetary, financial, banking, payment and macroeconomic statistics | https://data.ecb.europa.eu/ | Statistical concepts and euro-area composition change over time. |
| Federal Reserve / FRED | US monetary, banking, rates, financial conditions and macroeconomic series | https://fred.stlouisfed.org/ | FRED is a distribution platform; identify the original source and series notes. |
| World Bank Data | Development, financial access, macroeconomic and country indicators | https://data.worldbank.org/ | Indicator definitions and update frequency vary by series. |
| OECD Data Explorer | Cross-country economic and financial statistics | https://data-explorer.oecd.org/ | Check methodology, country participation and revisions. |
| Eurostat | EU economic, monetary and financial statistics | https://ec.europa.eu/eurostat | Definitions, member coverage and release schedules are dataset-specific. |
| National central banks | National banking statistics, supervisory and monetary publications | Institution-specific | National definitions may not be directly comparable. |

## 2. API and access notes

- **IMF:** The official data portal provides SDMX 2.1 and SDMX 3.0 APIs. The legacy data portal was retired on 5 November 2025; use the current IMF Data portal.
  - Portal: https://www.imf.org/en/data
  - API information: https://data.imf.org/en/Resource-Pages/IMF-API
- **BIS:** Use the official statistics portal and the metadata supplied for each topic/series.
  - https://data.bis.org/
- **ECB:** Use the ECB Data Portal and its API/documentation pages; preserve dataset and series keys.
  - https://data.ecb.europa.eu/
- **Federal Reserve:** The Board's Data Download Program is being retired; the Federal Reserve directs users to expanded FRED functionality. Bookmarked DDP URLs are stated to stop working on 31 March 2027.
  - https://www.federalreserve.gov/data/data-download-fred-information.htm
  - https://fred.stlouisfed.org/docs/api/fred/
- **World Bank:** Use the official API and indicator metadata.
  - https://datahelpdesk.worldbank.org/knowledgebase/topics/125589-developer-information

## 3. Minimum dataset record

Record provider, exact dataset and series name, stable identifier, URL/API endpoint, geography, time coverage, frequency, units, definitions, methodology, seasonal adjustment, update cadence, latest observation checked, revision policy, download formats, licence/terms and limitations.

Do not infer that a provider-wide portal is a single dataset. A catalogue entry that points to a portal is a discovery record, not a fully specified series.

## 4. Comparability and statistical integrity

Before combining series, compare definitions, units, reference periods, institutional coverage, consolidation basis, seasonal adjustment, currency conversion, valuation basis, missing-value conventions and revisions. Distinguish stocks from flows and nominal from real measures. Preserve the original series identifier and metadata version.

A successful API response proves technical access at that time, not comparability, completeness, fitness for research or legal permission for redistribution.
