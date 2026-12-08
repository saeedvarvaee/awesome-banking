<!-- GOOGLE_TRANSLATE:START -->
> **Read this page in:** [English](https://translate.google.com/translate?sl=en&tl=en&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F14-open-banking.md) · [فارسی](https://translate.google.com/translate?sl=en&tl=fa&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F14-open-banking.md) · [العربية](https://translate.google.com/translate?sl=en&tl=ar&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F14-open-banking.md) · [简体中文](https://translate.google.com/translate?sl=en&tl=zh-CN&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F14-open-banking.md) · [Español](https://translate.google.com/translate?sl=en&tl=es&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F14-open-banking.md) · [हिन्दी](https://translate.google.com/translate?sl=en&tl=hi&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F14-open-banking.md) · [Français](https://translate.google.com/translate?sl=en&tl=fr&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F14-open-banking.md)
>
> *Machine translation by Google Translate. The English source remains authoritative. Verify technical, legal and regulatory terminology against the original.*
<!-- GOOGLE_TRANSLATE:END -->

> **Extended reference:** [Open Banking and Open Finance global field guide](https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/OPEN_BANKING_OPEN_FINANCE.md) — consent architecture, global regulation, API security, commercial models and cross-border interoperability. The guide includes a dated EU legislative-status note and identifies machine translation as a convenience, not a native review.

[← Previous: FinTech Ecosystem](https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/domains/13-fintech.md) · [Next: Core Banking Systems →](https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/domains/15-core-banking.md)

## 14. Open Banking and Open Finance

### Core Topics

- Open Banking
- Open Finance
- Open Data
- Banking APIs
- Account Information Services
- Payment Initiation Services
- Consent Management
- Customer Data Portability
- API Security
- Financial Data Sharing
- Embedded Finance
- Financial Data Infrastructure
- API Monetization
- Banking-as-a-Service

### Standards and Institutions

- [Open Banking Limited - UK](https://www.openbanking.org.uk/)
- [Open Finance - Brazil](https://www.bcb.gov.br/en/financialstability/openfinance)
- [Berlin Group](https://www.berlin-group.org/)
- [Financial Data Exchange](https://financialdataexchange.org/)
- [OpenID Foundation](https://openid.net/)
- [OpenAPI Initiative](https://www.openapis.org/)
- [FAPI Working Group](https://openid.net/wg/fapi/)
- [Consumer Financial Protection Bureau - Personal Financial Data Rights](https://www.consumerfinance.gov/personal-financial-data-rights/)


## Operating model and participant responsibilities

Open banking is a governed framework for customer-permissioned access to financial data and, in some regimes, payment initiation. It is not simply a public API catalogue. The customer instruction, legal basis, regulated status of participants, technical authorisation and contractual permissions must be mapped separately.

| Participant | Responsibility | Core control question |
|---|---|---|
| Account-servicing institution (ASPSP) | Maintains the account and exposes permitted interfaces | Which data and services are in scope, and how are availability and incident duties met? |
| Account information provider (AISP) | Retrieves and consolidates permitted account information | Is access authorised, purpose-limited, minimised and revocable? |
| Payment initiation provider (PISP) | Initiates a payment at the customer's request | Who authenticates, confirms the payee, handles status and manages disputes? |
| Customer / data subject | Grants, reviews and revokes access | Is the purpose clear, specific and easy to withdraw? |
| API platform / gateway | Routes, authenticates, throttles and monitors traffic | Are identity, consent, certificates, versioning and audit logs consistent? |
| Technical service provider | Supplies connectivity, identity, analytics or infrastructure | Who is controller, processor, subcontractor and incident owner? |
| Regulator / scheme operator | Sets or oversees participation and technical rules | Which obligations arise from law, scheme rules, standards or contract? |

A consent screen alone does not establish every legal requirement. Identify the applicable legal basis, customer instruction, authentication, authorisation and contractual permission. These roles and labels differ across jurisdictions.

## Open banking, open finance and open data

Open banking usually begins with payment accounts and related payment services. Open finance extends permissioned access to additional financial data and services, potentially including savings, investments, pensions, insurance, mortgages, consumer credit and business finance. Open data is broader and may connect finance with utilities, telecoms, commerce or public-sector datasets.

A wider data perimeter increases the importance of data quality, confidentiality, correction rights, purpose limitation, liability allocation, suitability, professional secrecy and governance of derived or inferred data. Broader access is not a reason to make every data item available to every participant.

## Reference architecture and API lifecycle

A robust implementation makes these layers explicit:

1. **Customer and channel:** clear disclosure, authentication, account selection, purpose, duration and revocation.
2. **Identity and trust:** participant registration, certificates, client authentication, signing and key lifecycle.
3. **Consent and authorisation:** consent receipt, scopes, resources, status, expiry, renewal, revocation and evidence of instruction.
4. **API gateway:** routing, schema validation, rate limiting, threat protection, version negotiation and developer access.
5. **Domain services:** account, balance, transaction, beneficiary, payment-initiation and status resources with defined semantics.
6. **Core and payment integration:** mapping to core banking, payment hubs, fraud systems, ledger, settlement and reconciliation.
7. **Control and observability:** audit events, trace IDs, service-level monitoring, anomaly detection, incident response and reporting.

Test the complete lifecycle: participant onboarding, customer authentication, consent creation, token issuance, API call, data minimisation, payment authorisation where relevant, status update, token expiry, renewal or revocation, and downstream retention or deletion under applicable law.

### API design and interoperability

- Publish versioned OpenAPI specifications, stable resource identifiers, consistent error models and machine-readable examples.
- Define pagination, filtering, idempotency, time zones, currency precision, transaction status and retry behaviour.
- Use common business semantics and reference data. ISO 20022 can align financial meaning, but is not a substitute for an API contract or security profile.
- Treat Berlin Group NextGenPSD2, UK Open Banking standards, FDX and local schemes as distinct specifications. Conformance to one does not imply interoperability with another.
- Provide a developer portal, sandbox, test data, certification process, change calendar, deprecation policy and service-status page.
- Test backward compatibility, schema evolution, partial outages, duplicate requests, delayed events and consent changes during an in-flight journey.

## Security, privacy and operational controls

- Verify participant identity and regulatory status at onboarding and periodically thereafter.
- Use audience-restricted, short-lived and appropriately scoped access tokens. Protect against replay and token leakage.
- Apply strong customer authentication and dynamic linking where the relevant regime and payment use case require them.
- Make consent records tamper-evident and traceable to customer, purpose, accounts, data categories, recipient, time and disclosure version.
- Propagate revocation to active tokens, caches and downstream processors within a defined and tested time.
- Manage secrets and keys securely, rotate them and exclude them from source code and logs.
- Test for broken object-level authorisation, excessive data exposure, injection, enumeration, denial of service and insecure dependencies.
- Minimise personal data, encrypt it in transit and at rest, define retention, and govern processors and cross-border transfers.
- Test incident notification, customer communication, evidence preservation, recovery objectives and third-party escalation.
- Assess supplier concentration, subcontracting, data location, audit rights, resilience and exit arrangements.

OAuth 2.0, OpenID Connect, FAPI, mutual TLS and certificates address specific parts of the trust architecture. None is a complete security programme. Threat modelling, secure implementation, governance and ongoing assurance remain necessary.

## Business models and value creation

| Model | Customer value | Economic logic | Main dependency |
|---|---|---|---|
| Account aggregation / personal finance | Consolidated balances, cash-flow view and budgeting | Subscription or premium features | Data quality, trust and consent persistence |
| SME cash-flow connectivity | Reconciliation, cash visibility and lending data | SaaS, business-account fees or lender partnerships | Categorisation quality and SME adoption |
| Payment initiation | Embedded payment journey | Merchant or service fees where permitted | Conversion, fraud controls and payment reach |
| Credit decisioning | Better-informed affordability and underwriting | Lender subscription or per-decision pricing | Coverage, explainability, fairness and model governance |
| Embedded finance | Financial products in non-bank journeys | Revenue share, interchange or service fees subject to local rules | Partner governance and regulated-perimeter clarity |
| API infrastructure | Connectivity, enrichment, consent and developer tooling | Platform, usage or enterprise licence fees | Scale, uptime, integration cost and scheme coverage |

Assess both defensive and offensive economics. APIs may improve retention, distribution and data quality, but can also disintermediate the customer relationship and create third-party, fraud and operational costs.

## Regulatory and market models

Regulatory approaches are not interchangeable. Compare legal basis, mandatory or voluntary participation, data perimeter, eligible participants, authentication, liability, API standards, pricing, supervision and enforcement.

- **United Kingdom:** Open Banking standards and ecosystem arrangements developed through competition remedies and regulatory coordination. FCA Smart Data work is relevant to the wider direction; check current publications for scope and implementation status.
- **European Union / EEA:** PSD2 established payment-account access and payment-initiation requirements. Check enacted legislation and implementation dates for subsequent payments and financial-data frameworks. Do not present legislative proposals as current obligations.
- **Brazil:** Banco Central do Brasil's Open Finance framework is a broad phased ecosystem covering financial data and services, with participation requirements set by the regulator.
- **United States:** market-led aggregation and contractual access have historically been important. Check current CFPB rulemaking, litigation and official implementation notices before relying on a compliance date.
- **Australia:** the Consumer Data Right provides a cross-sector data-sharing framework, with banking as an early sector. Check current accreditation and standards.
- **Singapore, Hong Kong, India, Bahrain and Saudi Arabia:** different combinations of API guidance, payment regulation, data-sharing rules and open-finance initiatives apply. Use each regulator's current instruments rather than assuming one global model.

## Implementation roadmap

1. Define the customer problem, target segment, minimum data, payment function and measurable outcome.
2. Map regulated activities, participant permissions, data-protection roles, outsourcing and cross-border constraints.
3. Design identity, authentication, consent evidence, scopes, revocation and liability.
4. Specify resource models, schemas, error codes, versioning, service levels and test cases.
5. Integrate core banking, payments, fraud, CRM, data platforms and reconciliation with clear system-of-record ownership.
6. Complete threat modelling, penetration testing, privacy assessment, supplier due diligence and resilience testing.
7. Pilot with controlled participants and synthetic or authorised data. Measure customer outcomes, not just API traffic.
8. Scale with governance for performance, complaints, fraud, consent quality, third-party concentration and change adoption.

## Performance measures and analytical formulas

- **API availability** = eligible minutes meeting the defined service test ÷ eligible service minutes.
- **API success rate** = successful valid responses ÷ valid requests. Segment by endpoint, participant and error class.
- **p95 / p99 latency** = response time below which 95% / 99% of measured requests complete. Do not rely on averages alone.
- **Consent conversion** = completed valid consents ÷ consent journeys started.
- **Revocation completion time** = elapsed time from valid revocation until access is blocked across relevant systems.
- **Payment completion rate** = successfully completed eligible payment instructions ÷ eligible instructions initiated.
- **Data freshness** = time between source event and availability to the authorised recipient.
- **Cost per API call / active customer** = attributable platform and operating cost ÷ defined call volume or active-customer population.

Every metric needs stable denominator rules, time windows, endpoint scope and ownership. A high API success rate can coexist with poor customer outcomes if data is stale, consent is confusing or downstream payments fail.

## Practical projects

1. **Consent ledger:** build a synthetic register with customer, participant, purpose, scope, account, creation time, expiry, status and revocation event. Demonstrate token invalidation.
2. **API contract review:** compare UK Open Banking, Berlin Group and FDX resource models, authentication assumptions, pagination, errors and versioning.
3. **SME cash-flow prototype:** use synthetic transactions to calculate runway, recurring inflows, concentration and volatility. Document missing-data limits.
4. **Payment-initiation threat model:** map customer, merchant, PISP, ASPSP and payment rail. Test payee substitution, replay, fraud, timeout and dispute scenarios.
5. **Bank business case:** estimate integration and support costs, traffic, partner adoption, retention and incremental revenue using low/base/high scenarios.
6. **Regulatory comparison:** compare two jurisdictions using primary legal texts. Separate enacted law, standards, supervisory guidance and proposals.
7. **Operational dashboard:** report availability, latency percentiles, error classes, consent revocation, complaints, fraud and third-party incidents using synthetic data.

## Selected authoritative references

- [BIS CPMI: API harmonisation recommendations and toolkit (2024)](https://www.bis.org/publications/promoting-harmonisation-application-programming-interfaces-enhance-cross-border-payments-recommendations-and-toolkit) — global recommendations on harmonisation, API design, developer experience and pre-validation.
- [BIS CPMI: Interlinking payment systems and the role of APIs (2022)](https://www.bis.org/publications/interlinking-payment-systems-and-role-application-programming-interfaces-framework-cross-border-payments) — framework for API-enabled cross-border payment interlinking.
- [ISO: APIs and ISO 20022](https://www.iso20022.org/about-iso-20022/apis-and-iso-20022) — financial semantics and standardised API resources.
- [ISO/TS 23029:2020](https://www.iso.org/standard/74353.html) — technical specification for web-service APIs in financial services; confirmed current in 2024.
- [OpenID Foundation: FAPI Working Group](https://openid.net/wg/fapi/) and [FAPI 2.0 Security Profile](https://openid.net/specs/fapi-security-profile-2_0-final.html) — financial-grade API security profiles.
- [UK Open Banking Standards](https://standards.openbanking.org.uk/) — technical, operational and security specifications.
- [Berlin Group](https://www.berlin-group.org/) — NextGenPSD2 and related API standardisation.
- [Financial Data Exchange](https://financialdataexchange.org/) — financial data-sharing standards and certification resources.
- [Banco Central do Brasil: Open Finance](https://www.bcb.gov.br/en/financialstability/openfinance) — official Brazilian framework.
- [CFPB: Personal Financial Data Rights](https://www.consumerfinance.gov/personal-financial-data-rights/) — official US rulemaking information; verify current litigation and effective dates.
- [FCA: Open Finance](https://www.fca.org.uk/publications/corporate-documents/open-finance-roadmap) — UK policy and regulatory material.
- [European Banking Authority](https://www.eba.europa.eu/) — PSD2, payments, security and supervisory material.
- [OWASP API Security Top 10](https://owasp.org/www-project-api-security/) — practical API threat taxonomy.
- [Open Bank Project](https://www.openbankproject.com/) — open API platform and ecosystem resources.

### Open Banking and Open Finance update — United States rule status and implementation discipline (9 December 2026)

The US Consumer Financial Protection Bureau's Section 1033 framework requires especially careful status tracking. The CFPB's current Personal Financial Data Rights materials state that the compliance dates for the 2024 Personal Financial Data Rights Rule were stayed by a court on 29 October 2025 in *Forcht Bank, N.A. et al. v. CFPB*. The Bureau also issued an Advance Notice of Proposed Rulemaking on 22 August 2025 to reconsider aspects of the rule and announced plans to propose an extension of compliance dates.

This status does not justify either of two shortcuts: describing the original compliance timetable as fully operative, or claiming that the rule has simply disappeared. The final rule remains part of the published regulatory record, while its compliance dates have been stayed and the Bureau's reconsideration process affects the implementation outlook. Institutions should monitor the court docket, CFPB rulemaking notices and the current text of 12 CFR Part 1033 before setting delivery commitments or legal conclusions.

**Implementation implications**
- Separate the statutory data-access right, the final rule text, the stayed compliance dates, subsequent agency proposals and any later judicial or regulatory action.
- Maintain a jurisdiction-and-date register for data-access obligations. A US Section 1033 requirement should not be projected onto UK, EU, Brazilian or Australian frameworks.
- Preserve the complete consent lifecycle: purpose, data categories, recipient identity, duration, renewal, revocation, downstream sharing and deletion/retention rules.
- Record the legal entity and permission of each data provider, data recipient, aggregator and payment-initiation provider.
- Test revocation propagation, token expiry, refresh-token handling, third-party subcontractors, API outages and data deletion evidence.
- Distinguish account-information access from payment initiation. An API response, payment acceptance and final settlement are separate events.
- Keep API security, customer authentication, authorisation, data minimisation and complaint ownership in the same control model rather than treating consent as a standalone checkbox.

**Primary sources**
- [CFPB — Personal Financial Data Rights: current implementation resources and status](https://www.consumerfinance.gov/compliance/compliance-resources/other-applicable-requirements/personal-financial-data-rights/)
- [CFPB — 12 CFR Part 1033: Personal Financial Data Rights; Industry Standard-Setting](https://www.consumerfinance.gov/rules-policy/regulations/1033/)
- [CFPB — Required Rulemaking on Personal Financial Data Rights](https://www.consumerfinance.gov/personal-financial-data-rights/)

**Status discipline:** This update records the CFPB's published position available on 9 December 2026. A court stay of compliance dates is not the same as a final judgment on every substantive provision. Re-check the docket and current agency notices before relying on the timetable for a legal or compliance decision.


<!-- OPEN_SOURCE_PROJECTS:START -->

### Open-source projects and practical tools

<a id="project-034"></a>
<details>
<summary><strong>#034 · Open Bank Project API</strong> — An open REST API platform for bank accounts, transactions, payments, counterparties and permissioned financial services.</summary>

<p><a href="https://github.com/OpenBankProject/OBP-API"><img src="https://opengraph.githubassets.com/1/OpenBankProject/OBP-API" alt="GitHub repository preview for Open Bank Project API" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/OpenBankProject/OBP-API?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/OpenBankProject/OBP-API?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/OpenBankProject/OBP-API?style=flat-square" alt="Repository license" /></p>

**Repository:** [OpenBankProject/OBP-API](https://github.com/OpenBankProject/OBP-API)

**Practical banking use:** Use it to prototype a personal-finance app that accesses sandbox account data through explicit consent and scoped permissions.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-035"></a>
<details>
<summary><strong>#035 · Adorsys Open Banking Gateway</strong> — An API gateway implementation supporting open-banking connectivity and PSD2-oriented integration patterns.</summary>

<p><a href="https://github.com/adorsys/open-banking-gateway"><img src="https://opengraph.githubassets.com/1/adorsys/open-banking-gateway" alt="GitHub repository preview for Adorsys Open Banking Gateway" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/adorsys/open-banking-gateway?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/adorsys/open-banking-gateway?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/adorsys/open-banking-gateway?style=flat-square" alt="Repository license" /></p>

**Repository:** [adorsys/open-banking-gateway](https://github.com/adorsys/open-banking-gateway)

**Practical banking use:** Use it to study the roles of an ASPSP, account-information provider and payment-initiation provider in an API ecosystem.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-099"></a>
<details>
<summary><strong>#099 · Open Banking GitHub Topic</strong> — A live GitHub topic directory rather than a single software project.</summary>

**Repository:** [topics/open-banking](https://github.com/topics/open-banking)

**Practical banking use:** Use it to discover additional open-banking APIs, standards implementations and consent-management repositories.

**Editorial status:** GitHub topic directory; not a software project

</details>

### Related project cross-references

- [#036 · Adorsys Ledgers](#project-036)
- [#037 · Ballerine](#project-037)
- [#104 · Open Bank Project API](#project-104)

<!-- OPEN_SOURCE_PROJECTS:END -->


---

---

[← Previous: FinTech Ecosystem](https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/domains/13-fintech.md) · [Next: Core Banking Systems →](https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/domains/15-core-banking.md)
