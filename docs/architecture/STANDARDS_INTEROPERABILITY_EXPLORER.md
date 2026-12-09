# Banking Standards and Interoperability Explorer

**Route:** `/[locale]/standards-interoperability/`  
**Locales:** `en`, `fa`, `ar`, `zh-cn`, `es`, `hi`, `fr`  
**Rendering:** Astro static output; no client runtime, backend, database or paid API.

## Purpose

This module explains how four related but non-equivalent references fit into a banking architecture:

1. **BIAN Service Landscape 14.0** — business capability and service-domain reference architecture.
2. **ISO 20022** — structured financial business messages and data semantics.
3. **CPMI API harmonisation recommendations** — API design and interoperability guidance for cross-border payments.
4. **BIS Project Aperta** — an experimental network-of-networks approach to cross-border open-finance interoperability.

The module complements the logical Banking Architecture Explorer. It does not duplicate its six system layers or present these four initiatives as one integrated technical standard.

## Responsibility boundaries

| Reference | Primary concern | Does not define |
|---|---|---|
| BIAN | Banking capabilities, service domains, service operations and relationships | A vendor product, mandatory microservice topology or regulator-issued compliance standard |
| ISO 20022 | Financial message models and reusable business-data components | Internal bank service decomposition, API gateway security or settlement finality |
| CPMI API toolkit | API harmonisation processes, design principles, developer experience and pre-validation | One universal mandatory API specification |
| Project Aperta | Experimental interconnection of domestic open-finance networks | A production global utility or replacement for domestic law, consent, identity and privacy controls |

These boundaries are essential. An API may expose a BIAN-aligned service and exchange ISO 20022 data, but BIAN, an API contract and an ISO 20022 message are different artefacts with different owners and conformance questions.

## Suggested implementation sequence

1. Define the business capability, product boundary, customer or operational outcome and accountable owner.
2. Use BIAN as a reference to identify candidate service domains and responsibility boundaries.
3. Design the API contract, including resource semantics, lifecycle, authentication, consent, versioning, errors and operational limits.
4. Map financial data to ISO 20022 where the use case and market practice require it.
5. Define participant trust, legal basis, consent, data minimisation, liability and jurisdictional controls.
6. Verify interoperability with contract, schema, security, negative-case, resilience and end-to-end tests.

This is a reasoning sequence, not a prescribed BIAN or CPMI implementation method.

## Source and version notes

- BIAN's official Service Landscape page identifies version 14.0 in February 2026. Its release notes report 322 service domains, 586 business capabilities and 242 semantic APIs. The figures describe the published BIAN model, not the number of services deployed by banks.
- ISO 20022 is presented as a financial messaging and data-semantics standard. It should not be described as a REST API standard or a bank architecture.
- The CPMI API report was published on 15 October 2024. Its recommendations do not mandate one universal API standard.
- The BIS Project Aperta report was published on 29 May 2026. The work describes a prototype tested with domestic open-finance networks in the United Kingdom, United Arab Emirates, Brazil, Hong Kong SAR and India. This is not evidence of a live global production network.

Primary sources:

- https://bian.org/deliverables/service-landscape/
- https://bian.org/wp-content/uploads/2026/02/BIAN-v14.0-Release-Notes-v1.0_-Final-Version.pdf
- https://www.iso20022.org/
- https://www.swift.com/standards/iso-20022
- https://www.bis.org/publications/promoting-harmonisation-application-programming-interfaces-enhance-cross-border-payments-recommendations-and-toolkit
- https://www.bis.org/publications/project-aperta-enabling-cross-border-interconnectivity-through-open-finance-interoperability
- https://www.bis.org/project/aperta

## Validation contract

`scripts/check-standards-interoperability.mjs` verifies:

- stable and unique framework identifiers;
- required descriptive fields and HTTPS primary sources on approved institutional domains;
- complete seven-locale page metadata, four crosswalk rows and six implementation steps;
- all seven generated HTML routes after the static build;
- all seven canonical sitemap entries.

The shared responsive-design contract also verifies that the page is reachable through the localized navigation and that all seven labels exist. Lighthouse collection includes the new route in every locale for both local pull-request builds and the published-site baseline.

Automated structural checks do not certify legal compliance, formal BIAN conformance, ISO certification, editorial translation quality or live interoperability.
