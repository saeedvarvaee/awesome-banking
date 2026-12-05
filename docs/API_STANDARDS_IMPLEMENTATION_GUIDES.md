# Banking API and Standards Implementation Guides

Reference review date: 2026-12-05

This guide records versioned primary references and practical implementation controls for banking and financial APIs. It is an engineering reference, not a substitute for the publisher's current documentation, scheme rules, legal advice or regulatory approval.

## 1. Specification versions and runtime API versions

A standards document can remain stable while a provider changes its runtime API, endpoint, authentication requirements or data model. Record the standard version and provider API version separately. Also record the provider documentation revision, dataflow or schema, authentication profile, terms of use and deprecation status.

The ISO 20022 Registration Management Group's 10 June 2025 white paper recommends semantic versioning for API specifications and distinguishes specification version from runtime API version. It describes URL-based major-versioning as a recommended pattern. This is implementation guidance, not a normative ISO standard.

Reference: [ISO 20022 and Web APIs: Implementation Best Practices, 10 June 2025](https://www.iso20022.org/sites/default/files/media/file/ISO_20022_and_Web_APIs_An_Implementation_Best_Practices_White_Paper_10June2025.pdf).

## 2. OpenAPI and JSON Schema

### Versioned references

- [OpenAPI Specification 3.2.1](https://spec.openapis.org/oas/v3.2.1.html), published 10 September 2026. The [official version index](https://spec.openapis.org/oas/) lists 3.2.1 as the latest version at the review date.
- [OpenAPI Specification 3.1.1](https://spec.openapis.org/oas/v3.1.1.html), a fixed version still encountered in provider contracts and tooling.
- [JSON Schema Draft 2020-12](https://json-schema.org/draft/2020-12).
- [AsyncAPI](https://www.asyncapi.com/), for event-driven interfaces. Pin the exact version used by each contract.

### Implementation sequence

1. Define resources, operations, parameters, request bodies and response status codes before coding.
2. Define reusable schemas for identifiers, money, currency, dates, timestamps, pagination and error objects.
3. Specify authentication schemes and operation-level scopes. Never put a client secret in a browser bundle or public repository.
4. Distinguish a missing value, explicit null, zero and an unavailable observation.
5. Describe pagination, filtering, sorting, rate limits, idempotency and retry behavior.
6. Validate the contract with a linter and schema validator in CI. Generate clients only from a reviewed contract.
7. Review breaking changes with an API diff and publish migration guidance.

Banking-specific controls: define whether money is transaction, account or reporting currency; specify decimal precision and timezone/business-date rules; model consent and entitlements separately from HTTP success; and expose customer or risk identifiers only when authorised and necessary.

## 3. SDMX for statistical data and metadata

The official SDMX technical documentation lists these version relationships:

| Information Model | REST API | SDMX-ML | SDMX-JSON | SDMX-CSV |
|---|---|---|---|---|
| 3.1 | 2.2 | 3.1 | 2.1 | 2.1 |
| 3.0 | 2.0 | 3.0 | 2.0 | 2.0 |
| 2.1 | 1.5 | 2.1 | 1.0 | 1.0 |

Reference: [Official SDMX technical documentation](https://docs.sdmx.org/latest/).

The information model, REST API and transmission formats are versioned independently. Do not call an implementation “SDMX 3.1 API” if it actually uses REST API 2.2 or a different format.

### Implementation sequence

1. Discover the dataflow and its agency, identifier and version.
2. Retrieve the Data Structure Definition (DSD), concept schemes and code lists.
3. Identify the exact dimension order and construct a valid series key.
4. Request data for bounded periods and controlled dimensions.
5. Preserve observation attributes, status flags, confidentiality markers and annotations.
6. Record units, multipliers, frequency, seasonal adjustment, reference area, time period and source metadata.
7. Handle 404, no-data, partial availability and provider-specific response formats explicitly.
8. Store the original query and retrieval timestamp alongside transformed data.

### Provider profiles

- **BIS:** [SDMX REST API v2](https://stats.bis.org/api-doc/v2/). Published specification 2.1.0, a subset of the official SDMX REST API 2.1. BIS data queries return SDMX 2.1 data. The BIS subset does not implement every optional SDMX resource.
- **SDMX REST API release:** [v2.2.2](https://github.com/sdmx-twg/sdmx-rest/releases/tag/v2.2.2), published August 2025, is the latest tagged REST API 2.2 patch release in the official SDMX TWG repository at the review date. The SDMX 3.1 technical documentation separately lists REST API 2.2 and the SDMX-ML/JSON/CSV format versions.
- **IMF:** [IMF Data APIs](https://data.imf.org/en/Resource-Pages/IMF-API). The IMF documents SDMX 2.1 and SDMX 3.0 APIs. Access and available collections depend on the portal and dataset.
- **OECD:** [OECD data via API](https://www.oecd.org/en/data/insights/data-explainers/2024/09/api.html), updated 22 October 2026. The current [SDMX REST API v2.0.0](https://sdmx.oecd.org/public/swagger/index.html?urls.primaryName=v2) is published as OAS 3.0 and implements SDMX 3.0. Follow the Data Explorer query builder and each dataset's own structure.

## 4. OAuth 2.0, browser applications and FAPI

### Versioned references

- [RFC 9700 — OAuth 2.0 Security Best Current Practice](https://www.rfc-editor.org/rfc/rfc9700), January 2025.
- [RFC 10017 — OAuth 2.0 for Browser-Based Applications](https://www.rfc-editor.org/rfc/rfc10017), August 2026.
- [FAPI 2.0 Security Profile — Final](https://openid.net/specs/fapi-security-profile-2_0-final.html).
- [PKCE, RFC 7636](https://www.rfc-editor.org/rfc/rfc7636), [Mutual TLS, RFC 8705](https://www.rfc-editor.org/rfc/rfc8705), [DPoP, RFC 9449](https://www.rfc-editor.org/rfc/rfc9449), [Pushed Authorization Requests, RFC 9126](https://www.rfc-editor.org/rfc/rfc9126).

### Implementation sequence

1. Use a maintained OAuth/OIDC implementation rather than writing cryptographic protocol logic from scratch.
2. Use Authorization Code with PKCE for public clients and apply current RFC 9700 redirect and token-handling guidance.
3. For sensitive financial access, assess a backend-for-frontend or confidential-client architecture. A static site cannot keep a client secret.
4. Use exact redirect URI registration, issuer and audience validation, transaction-bound state/nonce where required, and short-lived access tokens.
5. Define consent, scopes, resource-server authorisation, revocation and audit evidence independently.
6. Where FAPI 2.0 applies, implement the complete selected profile. Do not remove mandatory controls and still claim conformance.
7. Test wrong issuer, wrong audience, expired token, replay, missing proof, invalid redirect, revoked consent and insufficient scope.

A browser application must not store a reusable client secret in JavaScript. The public-data tools in this repository do not require OAuth credentials.

## 5. ISO 20022 and financial web APIs

### Versioned references

- [ISO 20022-1:2026, Edition 3](https://www.iso.org/standard/20022-1), published April 2026. This is Part 1, the metamodel; it does not mean every message set or market practice uses one release.
- [ISO/TS 23029:2020](https://www.iso.org/standard/74353.html), Web-service-based API in financial services. ISO records it was reviewed and confirmed in 2024 and remains current.
- [ISO 20022 Whitepapers](https://www.iso20022.org/iso-20022-whitepapers).
- [ISO 20022 and Web APIs: Implementation Best Practices](https://www.iso20022.org/sites/default/files/media/file/ISO_20022_and_Web_APIs_An_Implementation_Best_Practices_White_Paper_10June2025.pdf), approved 10 June 2025.

### Implementation sequence

1. Start from the business process and business component, not a guessed JSON payload.
2. Identify the message definition, message version, business application header and market-practice profile.
3. Preserve message identifiers, references, parties, agents, accounts, amounts, currencies, dates and code sets.
4. Define transformations between ISO 20022 messages and API resources. Make semantic loss explicit.
5. Validate instances against the correct release artefacts and market practice.
6. Version API contracts and runtime endpoints independently.
7. Test duplicate messages, replay, ordering, settlement status, rejects, returns, investigations and reconciliation.

ISO 20022 is a semantic framework and message scheme. Its use does not itself provide access to SWIFT, a clearing system, a payment scheme or a bank.

## 6. Public data APIs used by the comparison tools

### World Bank Indicators API

- Product version: Indicators API v2.
- Documentation: [World Bank Indicators API](https://datahelpdesk.worldbank.org/knowledgebase/articles/889392-about-the-indicators-api-documentation).
- Endpoint pattern: `https://api.worldbank.org/v2/country/{country-code}/indicator/{indicator-code}?date={year}&format=json`.
- The API provides thousands of time series and currently does not require an API key.
- Store the publisher country code, indicator code, observation year, unit and source note. Preserve null observations.

### FDIC BankFind Suite API

- Product version: Bank Data API Beta 0.1.0, OpenAPI 3.0.
- Documentation: [FDIC BankFind API](https://api.fdic.gov/banks/docs/).
- Institution endpoint: `/banks/institutions`.
- Financial endpoint: `/banks/financials`.
- FDIC documentation currently says a key is not required for every query, while also offering key registration. Recheck policy before production use.
- Preserve the FDIC certificate number (`CERT`) and reporting date (`REPDTE`). Request only required fields and consult official field definitions and Call Report instructions.
- The comparison view in this repository is limited to US FDIC-insured institutions, not a global bank ranking.

### Comparison and data-quality rules

- Do not merge country indicators and institution-level bank data as though they shared a statistical unit.
- Do not compare different reporting dates without displaying dates and warning about the mismatch.
- Do not infer missing data, units, cadence or series identifiers.
- HTTP 200 does not prove every requested observation exists.
- Keep provider metadata, retrieval time and methodology links visible.
- Follow publisher licensing, attribution, usage and redistribution terms.

## 7. API lifecycle and production readiness checklist

- [ ] Business owner, data owner, jurisdiction and lawful purpose recorded.
- [ ] Exact standard edition, provider API version and release artefacts recorded.
- [ ] API contract reviewed and versioned.
- [ ] Data dictionary, identifiers, units, currencies, frequency and null semantics documented.
- [ ] Authentication, authorisation, consent and secret management threat-modelled.
- [ ] Pagination, rate limits, idempotency, retries, timeouts and error handling defined.
- [ ] Contract, schema, security, interoperability and regression tests pass.
- [ ] Audit logging, lineage, monitoring, alerting and incident procedures are in place.
- [ ] Backward compatibility, deprecation and migration policy is published.
- [ ] Legal terms, licensing, privacy and regulatory permissions confirmed.

## 8. Primary source register

- OpenAPI Initiative: https://spec.openapis.org/oas/
- SDMX Technical Working Group: https://docs.sdmx.org/latest/
- IETF: https://www.rfc-editor.org/rfc/rfc9700 and https://www.rfc-editor.org/rfc/rfc10017
- OpenID Foundation: https://openid.net/specs/fapi-security-profile-2_0-final.html
- ISO: https://www.iso.org/standard/20022-1 and https://www.iso.org/standard/74353.html
- ISO 20022 RMG: https://www.iso20022.org/iso-20022-whitepapers
- World Bank: https://datahelpdesk.worldbank.org/knowledgebase/articles/889392-about-the-indicators-api-documentation
- FDIC: https://api.fdic.gov/banks/docs/
- BIS: https://stats.bis.org/api-doc/v2/
- IMF: https://data.imf.org/en/Resource-Pages/IMF-API
- OECD: https://www.oecd.org/en/data/insights/data-explainers/2024/09/api.html

Recheck primary references before adopting a version in production. Pin the exact document and artefacts used at implementation time.
