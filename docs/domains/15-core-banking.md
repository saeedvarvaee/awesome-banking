<!-- GOOGLE_TRANSLATE:START -->
> **Read this page in:** [English](https://translate.google.com/translate?sl=en&tl=en&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F15-core-banking.md) · [فارسی](https://translate.google.com/translate?sl=en&tl=fa&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F15-core-banking.md) · [العربية](https://translate.google.com/translate?sl=en&tl=ar&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F15-core-banking.md) · [简体中文](https://translate.google.com/translate?sl=en&tl=zh-CN&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F15-core-banking.md) · [Español](https://translate.google.com/translate?sl=en&tl=es&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F15-core-banking.md) · [हिन्दी](https://translate.google.com/translate?sl=en&tl=hi&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F15-core-banking.md) · [Français](https://translate.google.com/translate?sl=en&tl=fr&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F15-core-banking.md)
>
> *Machine translation by Google Translate. The English source remains authoritative. Verify technical, legal and regulatory terminology against the original.*
<!-- GOOGLE_TRANSLATE:END -->

[← Previous: Open Banking and Open Finance](https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/domains/14-open-banking.md) · [Next: Artificial Intelligence in Banking →](https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/domains/16-ai-banking.md)

## 15. Core Banking Systems

Core banking systems are the transaction-processing and record-keeping foundation of a bank. This domain covers the business functions, accounting controls, architecture, integration patterns, operational model and transformation programmes behind the systems that maintain customer accounts and financial records.

**Full handbook:** [Core Banking Systems — Architecture, Accounting Integrity, Operations and Modernization](https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/CORE_BANKING_SYSTEMS.md)

**Interactive knowledge page:** [Core Banking Systems on the seven-language website](https://saeedvarvaee.github.io/awesome-banking/en/knowledge/core-banking/). The handbook is the detailed technical reference; the website page connects the domain to curated resources, software projects and the guided learning sequence.

### Core banking scope and system boundaries

- Core banking system (CBS), system of record, customer and party master, account lifecycle and product factory
- Deposit products: current/checking, savings, term deposits, notice accounts, certificates, escrow and virtual accounts
- Lending: facilities, drawdowns, amortisation, repayments, interest accrual, delinquency, restructuring, collateral, covenants, write-off and recovery
- Transaction engine: validation, authorisation, posting, reversals, idempotency, value dates, audit trail and transaction status
- Fees, interest, day-count conventions, accruals, capitalisation, rounding, taxes and holiday calendars
- Sub-ledger, double-entry accounting, chart of accounts, general ledger, suspense accounts and financial close
- Distinction between core, digital channels, CRM, loan origination, payment hub, settlement infrastructure, risk systems, AML, fraud and data platforms

### Architecture and engineering

- Mainframe and integrated core architectures
- Modular monolith, service-oriented architecture, microservices and composable core
- Coreless banking, thin ledger, headless core and domain-oriented architecture
- Hybrid deployment, public/private cloud, SaaS, on-premises and multi-cloud considerations
- API gateway, OpenAPI, REST, event-driven architecture, Kafka, transactional outbox, event versioning and replay
- Data ownership, master data, data lineage, CDC, read replicas, analytical offloading and archival
- High availability, disaster recovery, RTO/RPO, cyber recovery, observability and capacity planning
- Security architecture: IAM, privileged access, maker-checker, segregation of duties, encryption, secrets, audit and supplier controls

### Banking operations and financial controls

- Online transaction processing, batch processing, end-of-day / close-of-business jobs
- Product configuration, versioning, effective dating, approval and release governance
- Customer and account restrictions, dormant accounts, holds, liens, mandates and signatories
- Payment initiation, routing, clearing, settlement, returns, chargebacks and reconciliation
- General-ledger mapping, inter-branch accounting, multi-currency and multi-entity controls
- Reconciliation across core, payment processors, settlement accounts and GL
- Exception management, suspense ageing, transaction monitoring and operational runbooks

### Modernization, migration and procurement

- Full core replacement, component replacement, augmentation and progressive coexistence
- Legacy mainframe modernization, greenfield digital banks and cloud-native core adoption
- Data profiling, cleansing, mapping, parallel run, cutover, rollback and historical-data strategy
- Reconciliation gates for customer records, accounts, balances, accrued amounts, schedules, pending items and trial balance
- Vendor due diligence, functional fit, architecture, security, migration risk, implementation model and reference checks
- Total cost of ownership: licence, implementation, cloud, integration, staffing, support, upgrades, security, migration and exit
- Contractual exit rights, data portability, service levels, subcontractor visibility and concentration risk

### Standards, reference architectures and official resources

- [Federal Reserve Bank of Kansas City — Core Banking Systems and Options for Modernization](https://www.kansascityfed.org/research/payments-system-research-briefings/core-banking-systems-and-options-for-modernization/) — independent comparison of modernization paths.
- [BIAN Service Landscape](https://bian.org/deliverables/service-landscape/) — banking service-domain reference architecture.
- [BIAN Coreless Banking and Deliverables](https://bian.org/deliverables/) — interoperability, APIs and modularization resources.
- [ISO 20022](https://www.iso20022.org/about-iso-20022) — financial messaging methodology and message repository.
- [Apache Fineract documentation](https://fineract.apache.org/docs/stable/) — open core architecture, APIs, events, data and integration.
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework) — cybersecurity risk governance and resilience.
- [Basel Framework](https://www.bis.org/basel_framework/) — prudential context for capital, liquidity and risk management.

### Global core banking platforms

- [Temenos Core](https://www.temenos.com/products/core-banking/) — modular core capabilities across retail, business, corporate, treasury and Islamic banking.
- [Oracle FLEXCUBE Universal Banking](https://www.oracle.com/financial-services/banking/flexcube/core-banking-software/) — universal banking platform and product configuration.
- [Oracle FLEXCUBE Documentation](https://docs.oracle.com/en/industries/financial-services/flexcube/index.html) — versioned official documentation libraries.
- [Infosys Finacle Core Banking](https://www.finacle.com/solution/core-banking-solution/) — product factory, real-time processing, APIs and componentised architecture.
- [TCS BaNCS](https://www.tcs.com/what-we-do/products-platforms/tcs-bancs) — banking and wider financial-services platform portfolio.
- [FIS Modern Banking Platform](https://www.fisglobal.com/products/fis-modern-banking-platform) — modular core modernization.
- [Fiserv Core Platforms](https://www.fiserv.com/en/solutions/core-platforms-for-banks.html) — DNA, Finxact and related core products.
- [Thought Machine Vault Core](https://www.thoughtmachine.net/vault-core) — programmable, cloud-native core platform.
- [Mambu Documentation](https://docs.mambu.com/docs/) — composable cloud banking, deposits, lending and APIs.
- [10x Banking](https://www.10xbanking.com/) and [SBS](https://sbs-software.com/) — additional core platform providers; assess geography and product scope directly.

### Open-source projects and practical tools

- [Apache Fineract](https://github.com/apache/fineract) — inspectable core engine for clients, accounts, deposits, loans, transactions, ledger and APIs.
- [Mifos X](https://github.com/openMF/mifos-x) and [Mifos Initiative](https://mifos.org/) — financial-inclusion platform and operational ecosystem around Fineract.
- [TigerBeetle](https://github.com/tigerbeetle/tigerbeetle) — high-integrity financial transaction database; not a complete core banking suite.
- [Adorsys Ledgers](https://github.com/adorsys/ledgers) — ledger and account services for open-banking-oriented scenarios.
- [Apache Fineract Backoffice UI](https://github.com/apache/fineract-backoffice-ui) — staff-facing interface for Fineract.
- [Apache Camel](https://github.com/apache/camel) — enterprise integration and routing patterns, not a banking ledger.

**Architecture rule:** a channel, payment rail, ledger database, loan-origination system and core banking suite solve different problems. Classify each resource by its actual role and do not infer a complete bank platform from a single feature or product label.

**Practical work:** design a deposit product, post and reverse a transfer, reconcile a sub-ledger to the GL, trace a payment to settlement, build a migration control matrix and compare enterprise, cloud-native and open-source cores using a five-to-ten-year TCO model.

### Core banking systems update — reference architecture and third-party resilience (9 December 2026)

The Banking Industry Architecture Network (BIAN) published Service Landscape 14.0 in February 2026. The release focuses on rationalising service-domain definitions, removing unnecessary service operations, strengthening links to ISO 20022 and revising service domains, particularly in the payments area. BIAN describes this as a reference landscape for organising banking capabilities and service boundaries. It is not a regulator-issued standard, a mandatory target architecture or a vendor product specification.

For core-modernisation programmes, the practical value is in using the reference model to make boundaries explicit. A bank should map business capabilities and service domains to its own legal entities, products, systems of record, APIs, events, data owners and control owners. A BIAN-aligned label does not prove that two implementations share the same semantics, data quality, service levels or security posture. Version the mapping and document local extensions.

The Basel Committee's 18 November 2026 discussion of banking-system vulnerabilities also reinforces the supervisory importance of operational resilience, information security and third-party dependencies. The Committee noted that digital channels, cloud services and AI can improve efficiency while increasing exposure to cyber attacks, operational incidents, digital fraud, technology failures and correlated dependencies. For a core-banking estate, these risks are not limited to the core vendor: they can arise across cloud hosting, identity, network, integration middleware, data platforms, model providers and managed operations.

**Core-modernisation control priorities**
- Maintain a capability-to-system map identifying the authoritative record for customer, account, product, transaction, balance, accounting entry and regulatory data.
- Use BIAN 14.0 as a versioned design reference. Record the release, service-domain mapping, local extensions and links to ISO 20022 or internal API/event contracts.
- Treat ledger correctness, customer-channel availability, payment settlement and analytical data freshness as distinct service outcomes with separate controls.
- Test event replay, idempotency, duplicate suppression, out-of-order delivery, schema evolution, reconciliation and compensating transactions across service boundaries.
- Inventory critical third parties and subcontractors by service dependency, data access, substitutability, concentration, recovery capability and exit feasibility.
- Exercise recovery scenarios that include loss of cloud region, identity provider, network connectivity, integration platform, core vendor support and privileged-access tooling.
- For replacement or migration, reconcile customer records, account balances, accrued interest, fees, pending transactions, suspense items and general-ledger control totals before and after cutover.
- Do not use a vendor's cloud-native, coreless or AI-enabled claims as evidence of resilience, accounting integrity or regulatory compliance.

**Primary sources**
- [BIAN — Service Landscape 14.0, February 2026](https://bian.org/deliverables/service-landscape/)
- [BIAN — announcement of Service Landscape 14.0 (13 March 2026)](https://bian.org/news-room/bian-unveils-new-service-landscape-14-0-to-accelerate-ai-ready-banking-architecture/)
- [Basel Committee — discussion of global banking risks and vulnerabilities (18 November 2026)](https://www.bis.org/media-releases/20261118-basel-committee-discusses-risks-and-vulnerabilities-faced-global-banking-system)

**Architecture boundary:** BIAN is an industry reference architecture. Basel Committee discussion of supervisory priorities is not, by itself, a new technical specification for core banking systems. Apply binding requirements through the relevant jurisdiction's laws, supervisory instruments and institution-specific decisions.


<!-- OPEN_SOURCE_PROJECTS:START -->

### Open-source projects and practical tools

<a id="project-036"></a>
<details>
<summary><strong>#036 · Adorsys Ledgers</strong> — A reference implementation of deposit-account and core-banking services for open-banking scenarios.</summary>

<p><a href="https://github.com/adorsys/ledgers"><img src="https://opengraph.githubassets.com/1/adorsys/ledgers" alt="GitHub repository preview for Adorsys Ledgers" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/adorsys/ledgers?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/adorsys/ledgers?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/adorsys/ledgers?style=flat-square" alt="Repository license" /></p>

**Repository:** [adorsys/ledgers](https://github.com/adorsys/ledgers)

**Practical banking use:** Use it to examine account lifecycle, balances and ledger interactions behind an account-information API.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-039"></a>
<details>
<summary><strong>#039 · Apache Fineract</strong> — An Apache-licensed core-banking platform for customer, account, deposit, loan and servicing workflows.</summary>

<p><a href="https://github.com/apache/fineract"><img src="https://opengraph.githubassets.com/1/apache/fineract" alt="GitHub repository preview for Apache Fineract" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/apache/fineract?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/apache/fineract?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/apache/fineract?style=flat-square" alt="Repository license" /></p>

**Repository:** [apache/fineract](https://github.com/apache/fineract)

**Practical banking use:** Use it to build a sandbox bank that opens accounts, originates loans, posts repayments and exposes operational APIs.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-040"></a>
<details>
<summary><strong>#040 · Mifos X</strong> — A digital financial-services stack and implementation ecosystem built around Fineract.</summary>

<p><a href="https://github.com/openMF/mifos-x"><img src="https://opengraph.githubassets.com/1/openMF/mifos-x" alt="GitHub repository preview for Mifos X" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/openMF/mifos-x?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/openMF/mifos-x?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/openMF/mifos-x?style=flat-square" alt="Repository license" /></p>

**Repository:** [openMF/mifos-x](https://github.com/openMF/mifos-x)

**Practical banking use:** Use it to explore the relationship between core banking, branch operations, staff workflows and customer-facing channels.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-041"></a>
<details>
<summary><strong>#041 · Apache Fineract Backoffice UI</strong> — An Angular back-office interface for the Apache Fineract core-banking platform.</summary>

<p><a href="https://github.com/apache/fineract-backoffice-ui"><img src="https://opengraph.githubassets.com/1/apache/fineract-backoffice-ui" alt="GitHub repository preview for Apache Fineract Backoffice UI" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/apache/fineract-backoffice-ui?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/apache/fineract-backoffice-ui?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/apache/fineract-backoffice-ui?style=flat-square" alt="Repository license" /></p>

**Repository:** [apache/fineract-backoffice-ui](https://github.com/apache/fineract-backoffice-ui)

**Practical banking use:** Use it to inspect how operational staff can manage customers and core workflows through a user interface.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-044"></a>
<details>
<summary><strong>#044 · Midaz</strong> — The supplied LerianStudio/midaz repository returned HTTP 404 during the automated GitHub API check; this link opens the organisation's repository directory for discovery.</summary>

**Repository:** [orgs/LerianStudio/repositories?q=midaz&type=all](https://github.com/orgs/LerianStudio/repositories?q=midaz&type=all)

**Practical banking use:** Use this entry only to locate the current official ledger repository. Confirm the repository's availability and Elastic License 2.0 terms before evaluation or adoption.

**Editorial status:** Repository URL not verified; discovery link only

</details>

<a id="project-045"></a>
<details>
<summary><strong>#045 · TigerBeetle</strong> — A high-performance database designed specifically for financial transaction recording and correctness.</summary>

<p><a href="https://github.com/tigerbeetle/tigerbeetle"><img src="https://opengraph.githubassets.com/1/tigerbeetle/tigerbeetle" alt="GitHub repository preview for TigerBeetle" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/tigerbeetle/tigerbeetle?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/tigerbeetle/tigerbeetle?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/tigerbeetle/tigerbeetle?style=flat-square" alt="Repository license" /></p>

**Repository:** [tigerbeetle/tigerbeetle](https://github.com/tigerbeetle/tigerbeetle)

**Practical banking use:** Use it to study idempotency, atomic transfers and ledger invariants that prevent inconsistent account balances.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-046"></a>
<details>
<summary><strong>#046 · FinAegis Core Banking Prototype</strong> — A Laravel-based prototype illustrating accounts, multi-asset balances, payments and lending workflows.</summary>

<p><a href="https://github.com/FinAegis/core-banking-prototype-laravel"><img src="https://opengraph.githubassets.com/1/FinAegis/core-banking-prototype-laravel" alt="GitHub repository preview for FinAegis Core Banking Prototype" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/FinAegis/core-banking-prototype-laravel?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/FinAegis/core-banking-prototype-laravel?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/FinAegis/core-banking-prototype-laravel?style=flat-square" alt="Repository license" /></p>

**Repository:** [FinAegis/core-banking-prototype-laravel](https://github.com/FinAegis/core-banking-prototype-laravel)

**Practical banking use:** Use it as a readable reference for domain modelling in a multi-product digital-bank prototype; assess maintenance before adopting it.

**Maintenance status:** Listing only; maintenance status not audited

</details>

### Related project cross-references

- [#090 · Apache Camel](#project-090)
- [#101 · Apache Fineract](#project-101)
- [#102 · Mifos X Web App](#project-102)
- [#105 · Mifos Community App (Deprecated)](#project-105)

<!-- OPEN_SOURCE_PROJECTS:END -->


---

---

[← Previous: Open Banking and Open Finance](https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/domains/14-open-banking.md) · [Next: Artificial Intelligence in Banking →](https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/domains/16-ai-banking.md)
