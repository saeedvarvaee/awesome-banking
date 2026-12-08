# Country and Institution Comparison Methodology

Review date: 2026-12-05

The comparison pages are static Astro routes with browser-side retrieval from public publisher APIs. No credentials, customer data or server-side proxy are required for the current public-data use cases.

## 1. Global country indicators workspace\n\nThe expanded seven-language country directory, interactive Globe.gl view, searchable World Bank indicator catalogue and Frankfurter reference-rate calculator are documented in [Global Country Indicators Platform](GLOBAL_COUNTRY_INDICATORS_PLATFORM.md). That document distinguishes the shipped browser-side capabilities from the remaining analytical roadmap and records source coverage limits.\n\n## 2. Country comparison

### Source and endpoint

- Publisher: World Bank.
- Product: World Bank Indicators API v2.
- Documentation: https://datahelpdesk.worldbank.org/knowledgebase/articles/889392-about-the-indicators-api-documentation
- Country discovery: `GET https://api.worldbank.org/v2/country?format=json&per_page=400`.
- Observation retrieval: `GET https://api.worldbank.org/v2/country/{country-code}/indicator/{indicator-code}?date={year}&format=json&per_page=100`.

The country selector is populated from the World Bank's own country response. Aggregate regions are excluded. The comparison supports two to eight economies and requests the same indicator and observation year for every selected economy.

### Curated indicators

| Indicator | Code | Unit | Observation convention |
|---|---|---|---|
| GDP (current US$) | `NY.GDP.MKTP.CD` | Current US dollars | Annual; nominal current-price aggregate |
| GDP growth (annual %) | `NY.GDP.MKTP.KD.ZG` | Percent | Annual real GDP growth |
| Inflation, consumer prices (annual %) | `FP.CPI.TOTL.ZG` | Percent | Annual CPI inflation |
| Domestic credit to private sector by banks (% of GDP) | `FS.AST.PRVT.GD.ZS` | Percent of GDP | Annual; bank-credit measure |
| Commercial bank branches (per 100,000 adults) | `FB.CBK.BRCH.P5` | Branches per 100,000 adults | Annual; availability varies |
| Account ownership (% ages 15+) | `FX.OWN.TOTL.ZS` | Percent of population aged 15+ | Periodic Global Findex survey, not an annual time series |

The indicator code and unit are visible in the result. The user selects one observation year so values are not silently mixed across different years. If an indicator has no observation for the selected country and year, the result remains missing and is displayed as unavailable. It is never converted to zero or interpolated.

GDP in current US dollars is not PPP-adjusted and is not a measure of household welfare. GDP growth, inflation, credit-to-GDP, branch density and account ownership measure different constructs and must not be combined into an unqualified score.

## 3. Institution-level financial comparison

### Source and endpoint

- Publisher: Federal Deposit Insurance Corporation (FDIC), United States.
- Product: BankFind Suite Bank Data API Beta 0.1.0, OpenAPI 3.0.
- Documentation: https://api.fdic.gov/banks/docs/
- Institution discovery: `GET https://api.fdic.gov/banks/institutions`.
- Financial data: `GET https://api.fdic.gov/banks/financials`.

The user searches by institution name. Results are identified by FDIC certificate number (`CERT`). The institution's `ACTIVE` flag is shown in search results and comparison headings so historical/inactive institutions are not silently presented as current operating banks. For each selected institution, the tool retrieves the latest available financial record and requests only:

- `CERT`
- `NAME`
- `REPDTE`
- `ASSET`
- `LIAB`
- `DEP`
- `EQTOT`

The institution-period key is the FDIC certificate number and reporting date. Amounts are displayed as reported by FDIC in thousands of US dollars. The record date is displayed for each bank. If selected banks have different reporting dates, the page marks the result as non-synchronous and warns against treating the columns as a same-period peer comparison.

The page is deliberately limited to FDIC-insured US institutions. It does not claim global institution coverage. FDIC fields are subject to Call Report definitions, reporting instructions, amendments and regulatory accounting conventions. Review the FDIC data dictionary before analytical or regulatory use.

The FDIC API documentation currently states that users are not required to register for a key for every query, while also offering key registration. This page sends no API key. Recheck current access policy and rate limits before production or high-volume use.

## 4. Global institutional register comparison

The page also compares the repository's curated official institution-register directory. It uses records from `src/data/institution-directories.ts` and displays:

- Publishing authority and official source URL.
- Region and jurisdiction.
- Register type and institution classes.
- Documented coverage and stated limitations.
- Data access mode.
- Publisher-stated update cadence.
- Source check date and source snapshot date, where available.

This view compares directory records and access characteristics. It is not a consolidated register of licensed entities and does not certify an institution's current licence, legal status or permitted activities. Confirm those facts directly with the competent authority.

## 5. Runtime behavior and failure handling

- All requests are HTTPS GET requests to the named publishers.
- User selections are bounded: 2–8 economies, up to 4 FDIC banks, and up to 3 institution registers.
- User-provided search strings are passed through URLSearchParams.
- API responses are checked for HTTP success and expected response shapes.
- Null or absent observations are rendered as unavailable.
- The UI uses textContent and DOM node creation for external API values; it does not inject response strings as HTML.
- API failure leaves the page usable and presents an explicit status message.
- No API credentials, user accounts or sensitive data are stored in the repository.
- The pages do not claim that an API is always available. Publisher uptime, CORS policy, rate limits and response schemas can change.

## 6. Analytical limitations

- Country indicators differ in definition, source, coverage and revision schedule.
- A country-year value is only comparable after checking the provider's metadata and methodology.
- The FDIC comparison is US-only and cannot be extrapolated to banks in other jurisdictions.
- Balance-sheet values do not by themselves establish profitability, solvency, risk or management quality.
- Official register directory metadata does not substitute for checking the legal entity's current status at the competent authority.
- These tools are descriptive research aids, not credit ratings, investment advice, legal opinions or supervisory assessments.

## 7. Primary references

- World Bank Indicators API: https://datahelpdesk.worldbank.org/knowledgebase/articles/889392-about-the-indicators-api-documentation
- World Bank indicator metadata: https://datahelpdesk.worldbank.org/knowledgebase/articles/898599-indicator-api-queries
- FDIC BankFind API: https://api.fdic.gov/banks/docs/
- FDIC BankFind help and data definitions: https://banks.data.fdic.gov/bankfind-suite/help
- FDIC BankFind API examples: https://banks.data.fdic.gov/bankfind-suite/bulkData/api101
- Repository institution-register directory: https://github.com/saeedvarvaee/awesome-banking/blob/main/src/data/institution-directories.ts
