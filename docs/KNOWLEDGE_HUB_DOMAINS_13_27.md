# Knowledge Hub Domains 13–27

Complete reference content for domains 13 through 27, including the Developer Resources and APIs section added in PR #77.

## Contents

- [13. FinTech Ecosystem](#13-fintech-ecosystem)
- [14. Open Banking and Open Finance](#14-open-banking-and-open-finance)
- [15. Core Banking Systems](#15-core-banking-systems)
- [16. Artificial Intelligence in Banking](#16-artificial-intelligence-in-banking)
- [17. Banking Data and Analytics](#17-banking-data-and-analytics)
- [18. Blockchain, Digital Assets and Tokenization](#18-blockchain-digital-assets-and-tokenization)
- [19. AML, KYC and Financial Crime](#19-aml-kyc-and-financial-crime)
- [20. Cybersecurity and Operational Resilience](#20-cybersecurity-and-operational-resilience)
- [21. Trade Finance and International Banking](#21-trade-finance-and-international-banking)
- [22. Sustainable and Green Finance](#22-sustainable-and-green-finance)
- [23. Financial Inclusion and Development Finance](#23-financial-inclusion-and-development-finance)
- [24. Banking Research and Publications](#24-banking-research-and-publications)
- [25. Banking Technology and Software](#25-banking-technology-and-software)
- [26. Financial Data and Datasets](#26-financial-data-and-datasets)
- [27. Developer Resources and APIs](#27-developer-resources-and-apis)

---

## 13. FinTech Ecosystem

FinTech is the technology-enabled redesign of financial products, infrastructure, distribution and control functions. This domain covers customer-facing services and the institutional plumbing behind them. It is deliberately broader than digital banking, payments or crypto.

**Professional field guide:** [FinTech Ecosystem — Global Industry, Business Models and Technology Reference](FINTECH_ECOSYSTEM.md)

### Industry map

- **PayTech:** acquiring, gateways, processors, card issuing, wallets, account-to-account and instant payments, remittances, cross-border payments, merchant services, orchestration and reconciliation.
- **LendTech / CreditTech:** digital origination, underwriting, alternative data, SME finance, marketplace lending, embedded credit, BNPL, servicing and collections.
- **Banking technology and BaaS:** core banking, ledger engines, sponsor-bank programmes, account issuance, card infrastructure, banking APIs and white-label finance.
- **WealthTech and Capital Markets Tech:** brokerage, robo-advice, portfolio analytics, custody, fund administration, private markets and post-trade technology.
- **InsurTech:** digital distribution, underwriting analytics, claims automation, usage-based insurance, embedded cover and policy administration.
- **RegTech:** KYC/KYB, AML/CFT, sanctions, transaction monitoring, regulatory reporting, conduct surveillance and compliance automation.
- **SupTech:** supervisory data, prudential analytics, automated reporting, risk monitoring and supervisory case management.
- **Open Finance and Financial Data:** account connectivity, consent, data enrichment, payment initiation, portability and cash-flow analytics.
- **Digital Assets:** custody, exchanges, stablecoins, tokenised deposits, tokenised securities, real-world assets, DeFi and on-chain compliance.
- **Embedded Finance and Vertical SaaS:** financial products distributed through commerce, payroll, travel, mobility, healthcare, property and enterprise software.
- **Islamic, Sustainable and Inclusive FinTech:** Islamic crowdfunding, takaful distribution, digital zakat/waqf, green finance, microfinance and mobile money.

### Global companies and infrastructure

| Domain | Illustrative companies and platforms |
|---|---|
| Payments and acquiring | Stripe, Adyen, PayPal, Braintree, Block, Checkout.com, Worldline, Nexi, Fiserv, FIS, Global Payments, Mollie, GoCardless, Rapyd, Airwallex |
| Digital finance | Revolut, Nubank, Chime, Monzo, Starling, N26, bunq, SoFi, Qonto, WeBank, KakaoBank, Toss Bank, Tyme |
| Payment infrastructure | Marqeta, Galileo, Thredd, Enfuce, Lithic, Visa, Mastercard, UnionPay |
| Open finance and data | Plaid, Tink, TrueLayer, Yapily, Salt Edge, Finicity |
| Core and banking platforms | Mambu, Thought Machine, 10x Banking, Temenos, Finacle, Finastra, Apache Fineract |
| Identity and fraud | Alloy, Persona, Sumsub, Veriff, Entrust, Trulioo, Feedzai, Sardine, Featurespace, BioCatch |
| Lending and credit | Affirm, Klarna, Afterpay, Zip, Upstart, LendingClub, Funding Circle, Tala, Branch |
| Wealth and markets | Robinhood, Wealthsimple, Trade Republic, eToro, Betterment, Wealthfront, Carta, Addepar, FNZ, Broadridge |
| InsurTech | Lemonade, Root, Hippo, Coalition, Zego, Alan, Oscar |
| RegTech and AML | ComplyAdvantage, NICE Actimize, Nasdaq Verafin, Quantexa, Fenergo, Regnology, Chainalysis, TRM Labs, Elliptic |
| Digital assets | Coinbase, Kraken, Fireblocks, Anchorage Digital, BitGo, Circle, Paxos, Ripple, Securitize, Tokeny, Taurus |

These are discovery examples, not rankings or endorsements. Legal entity, licence, product availability and operating status differ by jurisdiction. See the field guide for regional coverage and classification cautions.

### Business models and revenue pools

- Transaction fees, merchant discount, acquiring margin, processing and orchestration fees.
- SaaS subscriptions, platform licences, API usage and implementation fees.
- Net interest income, lending spreads, origination and servicing fees.
- Interchange and card programme economics, subject to scheme rules and jurisdictional caps.
- FX spread, remittance fees, cross-border payout and treasury services.
- Brokerage commissions, custody, subscription and assets-based fees.
- Insurance commissions, administration, underwriting and profit-sharing.
- Data enrichment, identity verification, fraud intelligence and compliance workflow fees.
- Embedded distribution and revenue-sharing with banks, insurers, merchants and vertical software providers.

### Technology and infrastructure

- **Channels and identity:** web/mobile, passkeys, FIDO2, KYC/KYB, biometrics and consent management.
- **Financial core:** double-entry ledger, account and product engines, reconciliation, payments and custody.
- **Integration:** REST APIs, OAuth 2.0, OpenID Connect, webhooks, event streaming and API gateways.
- **Data and AI:** Python, SQL, Kafka, Spark, dbt, MLflow, feature stores, model monitoring and explainability.
- **Cloud and security:** Kubernetes, Terraform, encryption, HSM, secrets management, observability, backup and disaster recovery.
- **Open-source infrastructure:** Apache Fineract, Mifos, Mojaloop, Open Bank Project, FINOS, QuantLib and OpenBB.

### Regulation, standards and governance

Relevant authorities and frameworks include BIS, FSB, FATF, IOSCO, CPMI, IAIS, Federal Reserve, OCC, FDIC, CFPB, FinCEN, SEC, FCA, PRA, ECB, EBA, ESMA, MAS, HKMA, RBI, Banco Central do Brasil, APRA, ASIC, SAMA, UAE Central Bank and the relevant Iranian authorities.

Important standards and regimes include ISO 20022, ISO 8583, EMV, PCI DSS, OAuth 2.0, OpenID Connect, FIDO2, SWIFT/CBPR+, SEPA, DORA, Basel frameworks, FATF recommendations and jurisdiction-specific payment, lending, securities, insurance, privacy and consumer-protection laws.

A technology provider is not automatically a regulated financial institution. Verify who holds the licence, owes the customer money, safeguards funds, makes credit decisions, executes transactions and owns complaint handling.

### Research, data and industry intelligence

- [BIS FinTech](https://www.bis.org/topic/fintech.htm) · [BIS Innovation Hub](https://www.bis.org/about/innovation-hub/overviewtopics.htm) · [FSB](https://www.fsb.org/)
- [World Bank FinTech](https://www.worldbank.org/en/topic/fintech) · [IMF FinTech](https://www.imf.org/en/Topics/fintech) · [FATF](https://www.fatf-gafi.org/)
- [BCG](https://www.bcg.com/industries/financial-institutions/fintech) · [McKinsey Financial Services](https://www.mckinsey.com/industries/financial-services) · [KPMG Pulse of Fintech](https://assets.kpmg.com/content/dam/kpmgsites/be/pdf/industries/BA-Pulse-of-Fintech-H1-2026-Report.pdf.coredownload.inline.pdf)
- [FT Partners](https://ftpartners.com/) · [CB Insights](https://www.cbinsights.com/) · [PitchBook](https://pitchbook.com/) · [Dealroom](https://dealroom.co/)
- [Finextra](https://www.finextra.com/) · [FinTech Futures](https://www.fintechfutures.com/) · [The Paypers](https://thepaypers.com/) · [American Banker](https://www.americanbanker.com/)
- [SEC EDGAR](https://www.sec.gov/edgar/search/) · [Companies House](https://find-and-update.company-information.service.gov.uk/) · [BIS Statistics](https://www.bis.org/statistics/) · [World Bank Data](https://data.worldbank.org/)

### Research questions and practical projects

- Build a global map of 50 FinTech companies by segment, legal entity, licence, customer, geography and revenue model.
- Calculate net take rate, contribution per transaction, fraud cost and break-even volume for a payment processor.
- Map a BaaS programme's funds flow, sponsor bank, ledger, customer contract, safeguarding/deposit structure and complaint ownership.
- Build a digital lender cohort model with funding costs, vintage losses, recoveries and capital consumption.
- Compare open-finance APIs on coverage, consent, authentication, data quality, uptime, pricing and permitted use.
- Evaluate an InsurTech's premium, commission, loss ratio, reinsurance and retention.
- Assess a RegTech platform's false positives, auditability, data residency, model governance and exit plan.
- Compare FinTech valuations without mixing TPV, GMV, ARR, AUM, deposits and revenue.
- Conduct an Iran market-entry and regulatory-perimeter study using current primary sources.

**Analytical rule:** distinguish funding from revenue, private valuation from public market capitalisation, transaction volume from net revenue, and a technology brand from its regulated legal entity. Date all market figures and use audited filings or primary disclosures for company metrics.

<!-- OPEN_SOURCE_PROJECTS:START -->

### Open-source projects and practical tools

<a id="project-077"></a>
<details>
<summary><strong>#077 · Lago</strong> — Open-source billing and metering infrastructure for subscription and usage-based products.</summary>

<p><a href="https://github.com/getlago/lago"><img src="https://opengraph.githubassets.com/1/getlago/lago" alt="GitHub repository preview for Lago" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/getlago/lago?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/getlago/lago?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/getlago/lago?style=flat-square" alt="Repository license" /></p>

**Repository:** [getlago/lago](https://github.com/getlago/lago)

**Practical banking use:** Use it to model fee schedules, usage-based pricing and recurring revenue for a digital financial service.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-100"></a>
<details>
<summary><strong>#100 · FinTech GitHub Topic</strong> — A live GitHub topic directory covering a broad range of fintech repositories.</summary>

**Repository:** [topics/fintech](https://github.com/topics/fintech)

**Practical banking use:** Use it to discover adjacent payment, lending, digital banking and financial infrastructure projects.

**Editorial status:** GitHub topic directory; not a software project

</details>

### Related project cross-references

- [#026 · Hyperswitch](#project-026)
- [#033 · Stripe CLI](#project-033)
- [#037 · Ballerine](#project-037)

<!-- OPEN_SOURCE_PROJECTS:END -->


---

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

## 15. Core Banking Systems

Core banking systems are the transaction-processing and record-keeping foundation of a bank. This domain covers the business functions, accounting controls, architecture, integration patterns, operational model and transformation programmes behind the systems that maintain customer accounts and financial records.

**Full handbook:** [Core Banking Systems — Architecture, Accounting Integrity, Operations and Modernization](CORE_BANKING_SYSTEMS.md)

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

## 16. Artificial Intelligence in Banking

**Full field guide:** [Artificial Intelligence in Banking — architecture, models, banking chatbots, RAG, agentic AI, implementation blueprints, evaluation, governance, datasets, repositories, books and courses](ARTIFICIAL_INTELLIGENCE_IN_BANKING.md). The [AI Banking knowledge page](https://saeedvarvaee.github.io/awesome-banking/en/knowledge/ai-banking/) brings together the curated resources and topic map.

### Banking AI: scope and system design

AI in banking spans more than chatbots. The domain includes credit risk and underwriting, fraud and AML, customer analytics, document intelligence, forecasting, treasury, cybersecurity, regulatory intelligence, employee copilots and customer-facing assistants. It includes classical statistical models, gradient boosting, graph learning, NLP, deep learning, foundation models and bounded AI agents.

A bank-grade reference architecture connects authenticated channels to API and policy gateways, workflow orchestration, deterministic decision services, ML inference, an LLM/agent gateway, approved retrieval and tools, governed data platforms, model registries, evaluation, monitoring and immutable audit. The model must not become the authority for customer identity, account entitlements, policy interpretation or transaction execution.

### Core engineering and learning tracks

- **Predictive banking models:** logistic regression, scorecards, random forests, XGBoost, LightGBM, calibration, PD/LGD/EAD, fraud detection, anomaly detection and graph analytics.
- **Generative AI:** foundation models, prompt design, structured outputs, embeddings, retrieval-augmented generation (RAG), fine-tuning, LoRA, model routing and evaluation.
- **Banking assistants:** authenticated customer chatbots, employee knowledge copilots, policy search, document intelligence, voice analytics and human escalation.
- **Agentic workflows:** tool calling, stateful orchestration, least-privilege access, approval gates, idempotency, audit trails, sandboxing and kill switches.
- **MLOps / LLMOps:** data and feature pipelines, experiment tracking, model registry, CI/CD, canary release, drift monitoring, prompt and retrieval versioning, observability and rollback.
- **Responsible AI:** model inventory, independent validation, explainability, fairness, privacy, cybersecurity, third-party risk, operational resilience and change control.

### Selected authoritative references

- [Bank of England and FCA — Artificial intelligence in UK financial services 2026](https://www.bankofengland.co.uk/report/2026/artificial-intelligence-in-uk-financial-services-2026) — current survey of adoption, generative AI, use cases, materiality and risk.
- [Financial Stability Board — The Financial Stability Implications of Artificial Intelligence](https://www.fsb.org/2024/11/the-financial-stability-implications-of-artificial-intelligence/) — financial stability, concentration, cyber and model risk.
- [OCC Bulletin 2026-13 — Revised Model Risk Management Guidance](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-13.html) — current US interagency model-risk guidance; it supersedes prior guidance identified in the bulletin and excludes generative and agentic AI models from its scope.
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) and [Generative AI Profile](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf).
- [EU AI Act](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng) and [ISO/IEC 42001](https://www.iso.org/standard/81230.html).

### Models, datasets and developer projects

- **Finance language models:** [FinBERT](https://github.com/ProsusAI/finBERT), [FinGPT](https://github.com/AI4Finance-Foundation/FinGPT), [FinRobot](https://github.com/AI4Finance-Foundation/FinRobot).
- **Finance ML companion code:** [ML Finance Codes](https://github.com/mfrdixon/ML_Finance_Codes), the authors' companion notebooks for *Machine Learning in Finance*.
- **Financial QA and benchmarks:** [FinanceBench](https://github.com/patronus-ai/financebench), [FinQA](https://github.com/czyssrs/FinQA), TAT-QA and ConvFinQA.
- **AML research:** [IBM AMLSim](https://github.com/IBM/AMLSim) for synthetic transaction networks; synthetic results must not be treated as production evidence.
- **Fairness, explanation and monitoring:** [Fairlearn](https://github.com/fairlearn/fairlearn), [AI Fairness 360](https://github.com/Trusted-AI/AIF360), [SHAP](https://github.com/shap/shap), [Evidently](https://github.com/evidentlyai/evidently).
- **RAG and LLM operations:** [Langfuse](https://github.com/langfuse/langfuse), [Ragas](https://github.com/explodinggradients/ragas), [Presidio](https://github.com/microsoft/presidio), [LangGraph](https://github.com/langchain-ai/langgraph).

### Courses, books and practical learning

Free learning starts include [Google Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course), [Kaggle Learn](https://www.kaggle.com/learn), [fast.ai](https://course.fast.ai/), [Hugging Face Course](https://huggingface.co/learn), [Microsoft Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners), [Full Stack Deep Learning](https://fullstackdeeplearning.com/) and [scikit-learn MOOC](https://inria.github.io/scikit-learn-mooc/). Recommended books include *An Introduction to Statistical Learning*, *Machine Learning in Finance*, *Designing Machine Learning Systems* and *AI Engineering: Building Applications with Foundation Models*. The field guide provides a structured reading sequence and practical project blueprints.

### Public banking examples

Study [Bank of America Erica](https://promotions.bankofamerica.com/digitalbanking/mobilebanking/erica), JPMorganChase COiN, Morgan Stanley's advisor knowledge assistant, DBS's AI-led digital banking work, NatWest Cora, Capital One Eno and Mastercard Decision Intelligence. Erica is an important counterexample: Bank of America's service agreement describes its language understanding as AI/NLP with predefined responses and says it does not use generative AI or LLMs. These public examples illustrate different patterns; they are not independently verified performance benchmarks or proof that a design can be copied without controls.


### AI Applications

- AI in Banking
- Machine Learning
- Deep Learning
- Generative AI
- Large Language Models
- Agentic AI
- Intelligent Automation
- Credit Scoring
- Fraud Detection
- AML Monitoring
- Customer Segmentation
- Predictive Analytics
- Personalized Banking
- Customer Service Automation
- AI-Powered Underwriting
- Document Intelligence
- Regulatory Intelligence
- Risk Forecasting
- Algorithmic Decision-Making
- AI Governance
- Explainable AI
- Model Risk Management

### AI Frameworks and Tools

- [Python](https://www.python.org/)
- [PyTorch](https://pytorch.org/)
- [TensorFlow](https://www.tensorflow.org/)
- [Scikit-learn](https://scikit-learn.org/)
- [Hugging Face](https://huggingface.co/)
- [LangChain](https://www.langchain.com/)
- [LlamaIndex](https://www.llamaindex.ai/)
- [MLflow](https://mlflow.org/)
- [Weights & Biases](https://wandb.ai/)
- [Jupyter](https://jupyter.org/)
- [Apache Spark](https://spark.apache.org/)
- [NVIDIA](https://www.nvidia.com/)

### AI Governance and Research

- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [OECD AI](https://oecd.ai/)
- [European Commission AI Act](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)
- [BIS](https://www.bis.org/)
- [Financial Stability Board](https://www.fsb.org/)

<!-- OPEN_SOURCE_PROJECTS:START -->

### Open-source projects and practical tools

<a id="project-001"></a>
<details>
<summary><strong>#001 · TradingAgents</strong> — A multi-agent framework that separates financial research into analyst roles such as fundamentals, sentiment, technical analysis and risk.</summary>

<p><a href="https://github.com/TauricResearch/TradingAgents"><img src="https://opengraph.githubassets.com/1/TauricResearch/TradingAgents" alt="GitHub repository preview for TradingAgents" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/TauricResearch/TradingAgents?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/TauricResearch/TradingAgents?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/TauricResearch/TradingAgents?style=flat-square" alt="Repository license" /></p>

**Repository:** [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents)

**Practical banking use:** Use it to model an investment committee workflow and compare how specialist agents justify a portfolio decision.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-002"></a>
<details>
<summary><strong>#002 · AI Hedge Fund</strong> — An educational multi-agent investment research and portfolio simulation project.</summary>

<p><a href="https://github.com/virattt/ai-hedge-fund"><img src="https://opengraph.githubassets.com/1/virattt/ai-hedge-fund" alt="GitHub repository preview for AI Hedge Fund" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/virattt/ai-hedge-fund?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/virattt/ai-hedge-fund?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/virattt/ai-hedge-fund?style=flat-square" alt="Repository license" /></p>

**Repository:** [virattt/ai-hedge-fund](https://github.com/virattt/ai-hedge-fund)

**Practical banking use:** Use it to study analyst roles, investment theses and portfolio-level decision support. It is not a licensed hedge fund or a validated trading system.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-003"></a>
<details>
<summary><strong>#003 · Vibe-Trading</strong> — A natural-language-oriented trading agent that helps translate investment ideas into strategy workflows.</summary>

<p><a href="https://github.com/HKUDS/Vibe-Trading"><img src="https://opengraph.githubassets.com/1/HKUDS/Vibe-Trading" alt="GitHub repository preview for Vibe-Trading" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/HKUDS/Vibe-Trading?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/HKUDS/Vibe-Trading?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/HKUDS/Vibe-Trading?style=flat-square" alt="Repository license" /></p>

**Repository:** [HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)

**Practical banking use:** Use it to prototype an analyst interface that turns a research question into a testable trading hypothesis.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-004"></a>
<details>
<summary><strong>#004 · Dexter</strong> — An autonomous agent for deep financial research and multi-step company analysis.</summary>

<p><a href="https://github.com/virattt/dexter"><img src="https://opengraph.githubassets.com/1/virattt/dexter" alt="GitHub repository preview for Dexter" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/virattt/dexter?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/virattt/dexter?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/virattt/dexter?style=flat-square" alt="Repository license" /></p>

**Repository:** [virattt/dexter](https://github.com/virattt/dexter)

**Practical banking use:** Use it to assemble a first-pass company research brief before a corporate credit or investment review.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-005"></a>
<details>
<summary><strong>#005 · FinRobot</strong> — An AI-agent platform for financial analysis, equity research, valuation and investment workflows.</summary>

<p><a href="https://github.com/AI4Finance-Foundation/FinRobot"><img src="https://opengraph.githubassets.com/1/AI4Finance-Foundation/FinRobot" alt="GitHub repository preview for FinRobot" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/AI4Finance-Foundation/FinRobot?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/AI4Finance-Foundation/FinRobot?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/AI4Finance-Foundation/FinRobot?style=flat-square" alt="Repository license" /></p>

**Repository:** [AI4Finance-Foundation/FinRobot](https://github.com/AI4Finance-Foundation/FinRobot)

**Practical banking use:** Use it to prototype an analyst assistant that drafts a company profile, valuation inputs and investment memo for human review.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-006"></a>
<details>
<summary><strong>#006 · Fincept Terminal</strong> — A desktop-oriented financial terminal combining market data, macroeconomic research and analytical tools.</summary>

<p><a href="https://github.com/Fincept-Corporation/FinceptTerminal"><img src="https://opengraph.githubassets.com/1/Fincept-Corporation/FinceptTerminal" alt="GitHub repository preview for Fincept Terminal" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/Fincept-Corporation/FinceptTerminal?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/Fincept-Corporation/FinceptTerminal?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/Fincept-Corporation/FinceptTerminal?style=flat-square" alt="Repository license" /></p>

**Repository:** [Fincept-Corporation/FinceptTerminal](https://github.com/Fincept-Corporation/FinceptTerminal)

**Practical banking use:** Use it as a learning environment for market monitoring and macro-financial research. Check AGPL and edition boundaries before redistribution.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-008"></a>
<details>
<summary><strong>#008 · FinGPT</strong> — Open financial language-model research covering financial sentiment, news and domain adaptation.</summary>

<p><a href="https://github.com/AI4Finance-Foundation/FinGPT"><img src="https://opengraph.githubassets.com/1/AI4Finance-Foundation/FinGPT" alt="GitHub repository preview for FinGPT" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/AI4Finance-Foundation/FinGPT?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/AI4Finance-Foundation/FinGPT?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/AI4Finance-Foundation/FinGPT?style=flat-square" alt="Repository license" /></p>

**Repository:** [AI4Finance-Foundation/FinGPT](https://github.com/AI4Finance-Foundation/FinGPT)

**Practical banking use:** Use it to test sentiment extraction from earnings releases, central-bank statements and financial news.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-009"></a>
<details>
<summary><strong>#009 · FinRL</strong> — A research framework for financial reinforcement learning and portfolio or trading experiments.</summary>

<p><a href="https://github.com/AI4Finance-Foundation/FinRL"><img src="https://opengraph.githubassets.com/1/AI4Finance-Foundation/FinRL" alt="GitHub repository preview for FinRL" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/AI4Finance-Foundation/FinRL?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/AI4Finance-Foundation/FinRL?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/AI4Finance-Foundation/FinRL?style=flat-square" alt="Repository license" /></p>

**Repository:** [AI4Finance-Foundation/FinRL](https://github.com/AI4Finance-Foundation/FinRL)

**Practical banking use:** Use it to compare reinforcement-learning policies in controlled historical-market experiments, with careful out-of-sample testing.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-010"></a>
<details>
<summary><strong>#010 · FinRL-Trading / FinRL-X</strong> — A modular AI-native quantitative-trading stack connecting data, strategy composition, backtesting and broker execution.</summary>

<p><a href="https://github.com/AI4Finance-Foundation/FinRL-Trading"><img src="https://opengraph.githubassets.com/1/AI4Finance-Foundation/FinRL-Trading" alt="GitHub repository preview for FinRL-Trading / FinRL-X" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/AI4Finance-Foundation/FinRL-Trading?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/AI4Finance-Foundation/FinRL-Trading?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/AI4Finance-Foundation/FinRL-Trading?style=flat-square" alt="Repository license" /></p>

**Repository:** [AI4Finance-Foundation/FinRL-Trading](https://github.com/AI4Finance-Foundation/FinRL-Trading)

**Practical banking use:** Use it to study a deployment-consistent research pipeline from portfolio weights to paper-trading execution.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-011"></a>
<details>
<summary><strong>#011 · FinRL-Meta</strong> — Dynamic datasets and market environments for training and evaluating financial reinforcement-learning agents.</summary>

<p><a href="https://github.com/AI4Finance-Foundation/FinRL-Meta"><img src="https://opengraph.githubassets.com/1/AI4Finance-Foundation/FinRL-Meta" alt="GitHub repository preview for FinRL-Meta" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/AI4Finance-Foundation/FinRL-Meta?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/AI4Finance-Foundation/FinRL-Meta?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/AI4Finance-Foundation/FinRL-Meta?style=flat-square" alt="Repository license" /></p>

**Repository:** [AI4Finance-Foundation/FinRL-Meta](https://github.com/AI4Finance-Foundation/FinRL-Meta)

**Practical banking use:** Use it to test how market regimes and environment design affect the robustness of trading agents.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-012"></a>
<details>
<summary><strong>#012 · FinNLP</strong> — Tools and datasets for collecting and processing internet-scale financial text and market-related information.</summary>

<p><a href="https://github.com/AI4Finance-Foundation/FinNLP"><img src="https://opengraph.githubassets.com/1/AI4Finance-Foundation/FinNLP" alt="GitHub repository preview for FinNLP" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/AI4Finance-Foundation/FinNLP?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/AI4Finance-Foundation/FinNLP?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/AI4Finance-Foundation/FinNLP?style=flat-square" alt="Repository license" /></p>

**Repository:** [AI4Finance-Foundation/FinNLP](https://github.com/AI4Finance-Foundation/FinNLP)

**Practical banking use:** Use it to build reproducible datasets for news analytics, investor sentiment and financial text research.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-013"></a>
<details>
<summary><strong>#013 · FinBERT</strong> — A BERT-based language model adapted to financial text and sentiment classification.</summary>

<p><a href="https://github.com/ProsusAI/finBERT"><img src="https://opengraph.githubassets.com/1/ProsusAI/finBERT" alt="GitHub repository preview for FinBERT" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/ProsusAI/finBERT?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/ProsusAI/finBERT?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/ProsusAI/finBERT?style=flat-square" alt="Repository license" /></p>

**Repository:** [ProsusAI/finBERT](https://github.com/ProsusAI/finBERT)

**Practical banking use:** Use it to classify earnings-call statements and financial headlines as positive, negative or neutral, then validate against human labels.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-014"></a>
<details>
<summary><strong>#014 · ElegantRL</strong> — A lightweight deep reinforcement-learning library with algorithms that can be applied to financial decision problems.</summary>

<p><a href="https://github.com/AI4Finance-Foundation/ElegantRL"><img src="https://opengraph.githubassets.com/1/AI4Finance-Foundation/ElegantRL" alt="GitHub repository preview for ElegantRL" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/AI4Finance-Foundation/ElegantRL?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/AI4Finance-Foundation/ElegantRL?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/AI4Finance-Foundation/ElegantRL?style=flat-square" alt="Repository license" /></p>

**Repository:** [AI4Finance-Foundation/ElegantRL](https://github.com/AI4Finance-Foundation/ElegantRL)

**Practical banking use:** Use it to understand and benchmark RL algorithms before applying them to portfolio allocation or execution research.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-015"></a>
<details>
<summary><strong>#015 · Agentic Trading Lab</strong> — A research environment for designing and evaluating LLM-based trading agents.</summary>

<p><a href="https://github.com/Open-Finance-Lab/AgenticTrading"><img src="https://opengraph.githubassets.com/1/Open-Finance-Lab/AgenticTrading" alt="GitHub repository preview for Agentic Trading Lab" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/Open-Finance-Lab/AgenticTrading?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/Open-Finance-Lab/AgenticTrading?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/Open-Finance-Lab/AgenticTrading?style=flat-square" alt="Repository license" /></p>

**Repository:** [Open-Finance-Lab/AgenticTrading](https://github.com/Open-Finance-Lab/AgenticTrading)

**Practical banking use:** Use it to compare agent behaviour under different market scenarios and evaluate whether apparent backtest gains survive realistic constraints.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-018"></a>
<details>
<summary><strong>#018 · PyOD</strong> — A Python toolkit for detecting outliers and anomalous observations across many algorithms.</summary>

<p><a href="https://github.com/yzhao062/pyod"><img src="https://opengraph.githubassets.com/1/yzhao062/pyod" alt="GitHub repository preview for PyOD" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/yzhao062/pyod?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/yzhao062/pyod?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/yzhao062/pyod?style=flat-square" alt="Repository license" /></p>

**Repository:** [yzhao062/pyod](https://github.com/yzhao062/pyod)

**Practical banking use:** Use it to flag unusual transaction patterns or abnormal account behaviour for investigation, not as an autonomous fraud verdict.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-019"></a>
<details>
<summary><strong>#019 · XGBoost</strong> — A high-performance gradient-boosting library for classification and prediction.</summary>

<p><a href="https://github.com/dmlc/xgboost"><img src="https://opengraph.githubassets.com/1/dmlc/xgboost" alt="GitHub repository preview for XGBoost" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/dmlc/xgboost?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/dmlc/xgboost?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/dmlc/xgboost?style=flat-square" alt="Repository license" /></p>

**Repository:** [dmlc/xgboost](https://github.com/dmlc/xgboost)

**Practical banking use:** Use it to build a baseline probability-of-default model from a properly governed, de-identified credit dataset.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-020"></a>
<details>
<summary><strong>#020 · LightGBM</strong> — A gradient-boosting framework designed for efficient learning on large structured datasets.</summary>

<p><a href="https://github.com/microsoft/LightGBM"><img src="https://opengraph.githubassets.com/1/microsoft/LightGBM" alt="GitHub repository preview for LightGBM" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/microsoft/LightGBM?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/microsoft/LightGBM?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/microsoft/LightGBM?style=flat-square" alt="Repository license" /></p>

**Repository:** [microsoft/LightGBM](https://github.com/microsoft/LightGBM)

**Practical banking use:** Use it to compare credit-risk and fraud models against simpler baselines while monitoring bias and model drift.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-021"></a>
<details>
<summary><strong>#021 · SHAP</strong> — A model-explanation toolkit that attributes predictions to input features.</summary>

<p><a href="https://github.com/shap/shap"><img src="https://opengraph.githubassets.com/1/shap/shap" alt="GitHub repository preview for SHAP" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/shap/shap?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/shap/shap?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/shap/shap?style=flat-square" alt="Repository license" /></p>

**Repository:** [shap/shap](https://github.com/shap/shap)

**Practical banking use:** Use it to explain which variables drive a credit-risk model score and support model-risk review. Explanations do not establish causal relationships.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-022"></a>
<details>
<summary><strong>#022 · River</strong> — A library for online machine learning on continuously arriving data streams.</summary>

<p><a href="https://github.com/online-ml/river"><img src="https://opengraph.githubassets.com/1/online-ml/river" alt="GitHub repository preview for River" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/online-ml/river?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/online-ml/river?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/online-ml/river?style=flat-square" alt="Repository license" /></p>

**Repository:** [online-ml/river](https://github.com/online-ml/river)

**Practical banking use:** Use it to study incremental fraud detection and concept drift as customer transaction patterns evolve.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-023"></a>
<details>
<summary><strong>#023 · Cleanlab</strong> — Tools for identifying label errors and quality problems in machine-learning datasets.</summary>

<p><a href="https://github.com/cleanlab/cleanlab"><img src="https://opengraph.githubassets.com/1/cleanlab/cleanlab" alt="GitHub repository preview for Cleanlab" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/cleanlab/cleanlab?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/cleanlab/cleanlab?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/cleanlab/cleanlab?style=flat-square" alt="Repository license" /></p>

**Repository:** [cleanlab/cleanlab](https://github.com/cleanlab/cleanlab)

**Practical banking use:** Use it to audit historical loan-performance labels before training a default prediction model.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-024"></a>
<details>
<summary><strong>#024 · MLflow</strong> — An open platform for tracking experiments, packaging models and managing machine-learning lifecycles.</summary>

<p><a href="https://github.com/mlflow/mlflow"><img src="https://opengraph.githubassets.com/1/mlflow/mlflow" alt="GitHub repository preview for MLflow" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/mlflow/mlflow?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/mlflow/mlflow?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/mlflow/mlflow?style=flat-square" alt="Repository license" /></p>

**Repository:** [mlflow/mlflow](https://github.com/mlflow/mlflow)

**Practical banking use:** Use it to record model versions, training data references and validation results for a bank credit-scoring prototype.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-025"></a>
<details>
<summary><strong>#025 · Langfuse</strong> — Observability and evaluation infrastructure for LLM applications and AI agents.</summary>

<p><a href="https://github.com/langfuse/langfuse"><img src="https://opengraph.githubassets.com/1/langfuse/langfuse" alt="GitHub repository preview for Langfuse" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/langfuse/langfuse?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/langfuse/langfuse?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/langfuse/langfuse?style=flat-square" alt="Repository license" /></p>

**Repository:** [langfuse/langfuse](https://github.com/langfuse/langfuse)

**Practical banking use:** Use it to trace a banking assistant's prompts, tool calls, latency and evaluation scores during controlled testing.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-094"></a>
<details>
<summary><strong>#094 · Awesome AI4Finance</strong> — A curated index of AI-for-finance repositories, research and learning resources.</summary>

<p><a href="https://github.com/AI4Finance-Foundation/Awesome_AI4Finance"><img src="https://opengraph.githubassets.com/1/AI4Finance-Foundation/Awesome_AI4Finance" alt="GitHub repository preview for Awesome AI4Finance" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/AI4Finance-Foundation/Awesome_AI4Finance?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/AI4Finance-Foundation/Awesome_AI4Finance?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/AI4Finance-Foundation/Awesome_AI4Finance?style=flat-square" alt="Repository license" /></p>

**Repository:** [AI4Finance-Foundation/Awesome_AI4Finance](https://github.com/AI4Finance-Foundation/Awesome_AI4Finance)

**Practical banking use:** Use it to discover related projects in financial NLP, reinforcement learning, quantitative research and portfolio optimisation.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-096"></a>
<details>
<summary><strong>#096 · Awesome Trading Agents</strong> — A collection of LLM-based trading agents, MCP integrations and related research tools.</summary>

<p><a href="https://github.com/LLMQuant/awesome-trading-agents"><img src="https://opengraph.githubassets.com/1/LLMQuant/awesome-trading-agents" alt="GitHub repository preview for Awesome Trading Agents" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/LLMQuant/awesome-trading-agents?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/LLMQuant/awesome-trading-agents?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/LLMQuant/awesome-trading-agents?style=flat-square" alt="Repository license" /></p>

**Repository:** [LLMQuant/awesome-trading-agents](https://github.com/LLMQuant/awesome-trading-agents)

**Practical banking use:** Use it to survey agent architectures and identify projects for controlled evaluation rather than assuming trading performance.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-097"></a>
<details>
<summary><strong>#097 · Awesome Finance Agents</strong> — A directory of AI agents for financial research, operations, risk, compliance and accounting.</summary>

<p><a href="https://github.com/aowang-ai/awesome-finance-agents"><img src="https://opengraph.githubassets.com/1/aowang-ai/awesome-finance-agents" alt="GitHub repository preview for Awesome Finance Agents" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/aowang-ai/awesome-finance-agents?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/aowang-ai/awesome-finance-agents?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/aowang-ai/awesome-finance-agents?style=flat-square" alt="Repository license" /></p>

**Repository:** [aowang-ai/awesome-finance-agents](https://github.com/aowang-ai/awesome-finance-agents)

**Practical banking use:** Use it to discover agent patterns for internal bank workflows and compare their maturity and evidence.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-098"></a>
<details>
<summary><strong>#098 · Awesome LLM Finance</strong> — A curated collection of research, models and tools applying large language models to financial services.</summary>

<p><a href="https://github.com/simonpierreboucher02/awesome-llm-finance"><img src="https://opengraph.githubassets.com/1/simonpierreboucher02/awesome-llm-finance" alt="GitHub repository preview for Awesome LLM Finance" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/simonpierreboucher02/awesome-llm-finance?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/simonpierreboucher02/awesome-llm-finance?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/simonpierreboucher02/awesome-llm-finance?style=flat-square" alt="Repository license" /></p>

**Repository:** [simonpierreboucher02/awesome-llm-finance](https://github.com/simonpierreboucher02/awesome-llm-finance)

**Practical banking use:** Use it as a literature and tooling discovery index for finance-specific language-model research.

**Maintenance status:** Listing only; maintenance status not audited

</details>

### Related project cross-references

- [#016 · OpenSanctions](#project-016)
- [#017 · Microsoft Presidio](#project-017)

<!-- OPEN_SOURCE_PROJECTS:END -->


---

## 17. Banking Data and Analytics

Banking data is a control-critical asset. This domain covers the lifecycle from source systems and databases to governed data products, risk reporting, analytics, AI and customer decisions. It distinguishes authoritative financial records from analytical copies and treats lineage, reconciliation, privacy, security and recovery as core design requirements.

**Full technical handbook:** [Banking Data and Analytics — Databases, Oracle, Data Engineering, Governance, Analytics and Security](BANKING_DATA_AND_ANALYTICS.md)

**Interactive knowledge page:** [Banking Data and Analytics on the seven-language website](https://saeedvarvaee.github.io/awesome-banking/en/knowledge/banking-data-analytics/)

### 17.1 Banking Data Domains
- Party, customer, beneficial owner and counterparty data
- Accounts, deposits, products, facilities, loans and collateral
- Transactions, payment instructions, postings, reversals and settlement
- Finance, sub-ledgers, general ledger, accruals and provisions
- Credit, market, liquidity, operational and model-risk data
- Treasury, positions, market data, curves and funding
- AML, sanctions, fraud alerts, investigations and case data
- Channels, customer interactions, complaints and service operations
- Reference data, legal entity identifiers, calendars, currencies and rates

### 17.2 Database Types and Platforms

**Relational and transactional:** [Oracle AI Database 26ai](https://docs.oracle.com/en/database/oracle/oracle-database/26/) · [PostgreSQL](https://www.postgresql.org/docs/) · [Microsoft SQL Server](https://learn.microsoft.com/en-us/sql/sql-server/) · [IBM Db2](https://www.ibm.com/products/db2) · [MySQL](https://dev.mysql.com/doc/) · [MariaDB](https://mariadb.com/kb/en/documentation/)

**NoSQL and specialised:** [MongoDB](https://www.mongodb.com/docs/) · [Apache Cassandra](https://cassandra.apache.org/doc/latest/) · [Redis](https://redis.io/docs/latest/) · [Neo4j](https://neo4j.com/docs/) · [OpenSearch](https://opensearch.org/docs/latest/) · [Milvus](https://milvus.io/docs) · [Qdrant](https://qdrant.tech/documentation/)

**Analytical and cloud platforms:** [Snowflake](https://docs.snowflake.com/) · [Google BigQuery](https://cloud.google.com/bigquery/docs) · [Amazon Redshift](https://docs.aws.amazon.com/redshift/) · [Databricks](https://docs.databricks.com/) · [Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/) · [ClickHouse](https://clickhouse.com/docs) · [DuckDB](https://duckdb.org/docs/) · [Trino](https://trino.io/docs/current/)

**Lakehouse and storage:** [Apache Iceberg](https://iceberg.apache.org/docs/latest/) · [Delta Lake](https://docs.delta.io/) · [Apache Hudi](https://hudi.apache.org/docs/overview/) · [Apache Parquet](https://parquet.apache.org/docs/) · [Apache ORC](https://orc.apache.org/docs/)

### 17.3 Oracle and Enterprise Data Stack
- [Oracle AI Database](https://www.oracle.com/database/) and [Oracle Exadata](https://www.oracle.com/engineered-systems/exadata/)
- [Oracle Autonomous AI Database](https://www.oracle.com/autonomous-database/) and Autonomous AI Lakehouse
- [Oracle GoldenGate](https://docs.oracle.com/en/database/goldengate/) for replication and change data capture
- [Oracle Data Integrator](https://www.oracle.com/middleware/technologies/data-integrator.html) for data integration
- [Oracle Analytics](https://www.oracle.com/business-analytics/)
- [Oracle Data Safe](https://www.oracle.com/security/database-security/data-safe/)
- [Oracle Database Vault](https://www.oracle.com/security/database-security/database-vault/)
- [Oracle Key Vault](https://www.oracle.com/security/database-security/key-vault/)
- [Oracle Audit Vault and Database Firewall](https://www.oracle.com/security/database-security/audit-vault-database-firewall/)
- [Oracle Database Security Guide](https://docs.oracle.com/en/database/oracle/oracle-database/26/dbseg/introduction-to-oracle-database-security.html)

Feature availability, deployment options, licensing and security controls are version- and edition-specific. Vendor documentation is not independent proof of compliance or suitability.

### 17.4 Data Engineering and Integration
- **Ingestion and CDC:** [Oracle GoldenGate](https://docs.oracle.com/en/database/goldengate/), [Debezium](https://debezium.io/documentation/), [Kafka Connect](https://kafka.apache.org/documentation/)
- **Streaming:** [Apache Kafka](https://kafka.apache.org/documentation/), [Apache Flink](https://flink.apache.org/), [Apache Pulsar](https://pulsar.apache.org/docs/)
- **Distributed processing:** [Apache Spark](https://spark.apache.org/docs/latest/), [Ray](https://docs.ray.io/)
- **Orchestration:** [Apache Airflow](https://airflow.apache.org/docs/), [Dagster](https://docs.dagster.io/), [Prefect](https://docs.prefect.io/)
- **Transformation:** [dbt](https://docs.getdbt.com/), [SQLMesh](https://sqlmesh.readthedocs.io/)
- **Quality and testing:** [Great Expectations](https://docs.greatexpectations.io/), [Soda](https://docs.soda.io/), [Pandera](https://pandera.readthedocs.io/)
- **Catalogue and lineage:** [DataHub](https://datahubproject.io/docs/), [OpenMetadata](https://docs.open-metadata.org/), [OpenLineage](https://openlineage.io/docs/)
- **Observability:** [OpenTelemetry](https://opentelemetry.io/docs/), [Prometheus](https://prometheus.io/docs/), [Grafana](https://grafana.com/docs/)

### 17.5 Analytics, BI and Data Science
**Programming and analysis:** [Python](https://www.python.org/) · [R](https://www.r-project.org/) · [SQL](https://www.postgresql.org/docs/) · [Julia](https://julialang.org/) · [Pandas](https://pandas.pydata.org/) · [NumPy](https://numpy.org/) · [Polars](https://pola.rs/) · [scikit-learn](https://scikit-learn.org/)

**Business intelligence:** [Power BI](https://learn.microsoft.com/en-us/power-bi/) · [Tableau](https://www.tableau.com/) · [Looker](https://cloud.google.com/looker) · [Apache Superset](https://superset.apache.org/) · [Metabase](https://www.metabase.com/) · [Plotly](https://plotly.com/) · [Grafana](https://grafana.com/)

**Machine learning and MLOps:** [MLflow](https://mlflow.org/docs/latest/) · [Feast](https://docs.feast.dev/) · [Kubeflow](https://www.kubeflow.org/docs/) · [Evidently AI](https://docs.evidentlyai.com/) · [XGBoost](https://xgboost.readthedocs.io/) · [LightGBM](https://lightgbm.readthedocs.io/)

### 17.6 Governance, Quality and Regulatory Data
- [BCBS 239 — Risk Data Aggregation and Risk Reporting](https://www.bis.org/committees/bcbs/publicationsd239.htm)
- [BCBS 239 implementation update, January 2026](https://www.bis.org/publications/implementation-principles-effective-risk-data-aggregation-and-risk-reporting-bcbs-239-principles)
- [Basel Framework](https://www.bis.org/basel_framework/)
- [NIST Cybersecurity Framework 2.0](https://www.nist.gov/cyberframework)
- [NIST SP 800-53 Rev. 5](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final)
- [ISO/IEC 27001](https://www.iso.org/standard/27001) · [DAMA International](https://www.dama.org/) · [EDM Council](https://edmcouncil.org/)

### 17.7 Database Security, Privacy and Defensive Testing
**Security engineering:** [Oracle AI Database 26ai Security](https://docs.oracle.com/en/database/oracle/oracle-database/26/security.html) · [PostgreSQL client authentication](https://www.postgresql.org/docs/17/client-authentication.html) · [OWASP Database Security](https://cheatsheetseries.owasp.org/cheatsheets/Database_Security_Cheat_Sheet.html) · [OWASP SQL Injection Prevention](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html) · [OWASP API Security Top 10](https://owasp.org/API-Security/) · [MITRE ATT&CK](https://attack.mitre.org/) · [NIST SP 800-53](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final)

Key controls include least privilege, MFA, privileged access management, network segmentation, secure configuration, parameterised queries, encryption in transit and at rest, HSM/KMS key custody, audit integrity, data masking, secrets management, patch management, immutable backups, recovery testing and third-party risk.

Threat scenarios to understand defensively include stolen credentials, excessive privileges, exposed databases and object stores, SQL/NoSQL injection, vulnerable drivers and extensions, compromised ETL identities, malicious insiders, backup leakage, ransomware, event tampering, cloud IAM compromise, API abuse, data poisoning and AI retrieval leakage.

Security testing must be authorised and scoped. Use synthetic data, isolated labs and vendor-supported assessment tooling. Do not test against live bank systems or access customer data without explicit written permission.

### 17.8 Banking Analytics Use Cases
- Credit risk: PD, LGD, EAD, vintage analysis, early warning and collections.
- Fraud: anomaly detection, behavioural analytics, graph analysis and case prioritisation.
- AML: transaction monitoring, entity resolution, typology coverage and investigation analytics.
- Customer: churn, lifetime value, segmentation, product holding and channel migration.
- Treasury: liquidity forecasting, deposit behaviour, funding concentration and IRRBB.
- Finance: profitability, cost allocation, reconciliation, close and regulatory returns.
- Payments: straight-through processing, failure rates, settlement and exception analytics.
- Operations: service levels, queue ageing, complaints, batch performance and incident trends.
- AI: model monitoring, explainability, drift, fairness, feature governance and human fallback.

### 17.9 Books and Academic References
- Martin Kleppmann — *Designing Data-Intensive Applications*
- Joe Reis and Matt Housley — *Fundamentals of Data Engineering*
- Alex Petrov — *Database Internals*
- Ralph Kimball and Margy Ross — *The Data Warehouse Toolkit*
- Bill Inmon — *Building the Data Warehouse*
- Thomas H. Davenport and Jeanne G. Harris — *Competing on Analytics*
- Foster Provost and Tom Fawcett — *Data Science for Business*
- Foued Saâdaoui, Yichuan Zhao and Hana Rabbouch (eds.) — *Data Analytics for Management, Banking and Finance*

### 17.10 Courses, Tutorials and Media
[Oracle University](https://education.oracle.com/) · [Microsoft Learn](https://learn.microsoft.com/training/) · [Databricks Academy](https://www.databricks.com/learn/training) · [Confluent Developer](https://developer.confluent.io/) · [dbt Learn](https://learn.getdbt.com/) · [MIT OpenCourseWare](https://ocw.mit.edu/) · [Data Engineering Podcast](https://www.dataengineeringpodcast.com/) · [The Analytics Engineering Podcast](https://roundup.getdbt.com/s/the-analytics-engineering-podcast/archive?sort=top)

### 17.11 Practical Banking Data Projects
1. Build a synthetic bank data warehouse with customer, account, transaction, facility and balance facts.
2. Develop a reconciliation pipeline for payment instructions and ledger postings.
3. Produce an end-to-end BCBS 239 lineage map for a credit-risk exposure report.
4. Create an Oracle database security control matrix using official documentation.
5. Secure a local PostgreSQL lab with least-privilege roles, TLS, row-level security and backup recovery.
6. Build a Kafka/Flink event pipeline with schema validation, idempotent consumers and replay.
7. Create a data-quality suite for accuracy, completeness, validity, uniqueness and freshness.
8. Build synthetic credit vintage and fraud analytics with leakage controls and documented model limitations.
9. Compare Iceberg, Delta Lake and Hudi for a chosen bank workload and exact engine versions.
10. Threat-model a fictional bank data estate and document detection, containment and clean recovery.

### 17.12 Learning Sequence
SQL and relational modelling → banking data domains and accounting events → Oracle/PostgreSQL and database administration → Python and statistics → warehousing and dimensional modelling → ETL/ELT, CDC and streaming → governance, BCBS 239 and lineage → database security and privacy → banking analytics and machine learning → resilience, architecture and platform economics.

<!-- OPEN_SOURCE_PROJECTS:START -->

### Related project cross-references

- [#007 · OpenBB](#project-007)
- [#008 · FinGPT](#project-008)
- [#011 · FinRL-Meta](#project-011)
- [#012 · FinNLP](#project-012)
- [#013 · FinBERT](#project-013)
- [#017 · Microsoft Presidio](#project-017)
- [#018 · PyOD](#project-018)
- [#019 · XGBoost](#project-019)
- [#020 · LightGBM](#project-020)
- [#022 · River](#project-022)
- [#023 · Cleanlab](#project-023)
- [#072 · vectorbt](#project-072)
- [#079 · Backtrader](#project-079)
- [#084 · CLIMADA Petals](#project-084)
- [#086 · OS-Climate physrisk](#project-086)
- [#088 · Apache Kafka](#project-088)
- [#106 · yente](#project-106)
- [#107 · FollowTheMoney](#project-107)
- [#108 · Aleph](#project-108)
- [#109 · AML Platform (community project)](#project-109)
- [#131 · OS-Climate hazard](#project-131)
- [#136 · pyam IAMC](#project-136)
- [#140 · Cloud Energy](#project-140)

<!-- OPEN_SOURCE_PROJECTS:END -->


---

## 18. Blockchain, Digital Assets and Tokenization

### Core Topics

- Blockchain in Banking
- Distributed Ledger Technology
- Smart Contracts
- Digital Assets
- Tokenized Deposits
- Stablecoins
- Central Bank Digital Currencies
- Real-World Asset Tokenization
- Tokenized Securities
- Digital Bonds
- Tokenized Money Market Funds
- Digital Custody
- Digital Asset Settlement
- Programmable Payments
- Interoperability
- Permissioned Blockchains
- Decentralized Finance
- Institutional DeFi
- Unified Ledger
- Wholesale CBDC
- Cross-Border Settlement

### Complete field guide

Read the [Blockchain, Digital Assets and Tokenization field guide](BLOCKCHAIN_DIGITAL_ASSETS_TOKENIZATION.md) for a full learning sequence, protocol architecture, cryptography, consensus, tokenization lifecycle, bank case studies, regulation, open-source engineering stack, books, free courses, video learning and practical labs.

### International Research

- [BIS Innovation Hub](https://www.bis.org/about/innovation-hub/overview)
- [BIS Annual Economic Reports](https://www.bis.org/publ/arpdf/ar2023e.htm)
- [BIS Papers](https://www.bis.org/publications/research)
- [IMF FinTech Research](https://www.imf.org/en/Topics/fintech)
- [European Central Bank - Digital Euro](https://www.ecb.europa.eu/euro/digital_euro/html/index.en.html)
- [Federal Reserve - CBDC](https://www.federalreserve.gov/central-bank-digital-currency.htm)
- [World Economic Forum](https://www.weforum.org/)
- [Project Agorá](https://www.bis.org/about/innovation-hub/overviewtopics/fmis/agora.htm)

### Blockchain Infrastructure

- [Ethereum](https://ethereum.org/)
- [Hyperledger Foundation](https://www.hyperledger.org/)
- [Hyperledger Besu](https://github.com/hyperledger/besu)
- [Corda](https://www.r3.com/)
- [Solidity](https://soliditylang.org/)
- [OpenZeppelin](https://www.openzeppelin.com/)
- [Chainlink](https://chain.link/)
- [Polygon](https://polygon.technology/)
- [Avalanche](https://www.avax.network/)

### Smart Contract Development

- [Foundry](https://getfoundry.sh/)
- [Hardhat](https://hardhat.org/)
- [Remix IDE](https://remix.ethereum.org/)
- [OpenZeppelin Contracts](https://github.com/OpenZeppelin/openzeppelin-contracts)
- [Ethers.js](https://docs.ethers.org/)
- [Web3.py](https://web3py.readthedocs.io/)

<!-- OPEN_SOURCE_PROJECTS:START -->

### Open-source projects and practical tools

<a id="project-048"></a>
<details>
<summary><strong>#048 · Hyperledger Besu</strong> — An Ethereum client suitable for public networks and permissioned enterprise blockchain deployments.</summary>

<p><a href="https://github.com/hyperledger/besu"><img src="https://opengraph.githubassets.com/1/hyperledger/besu" alt="GitHub repository preview for Hyperledger Besu" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/hyperledger/besu?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/hyperledger/besu?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/hyperledger/besu?style=flat-square" alt="Repository license" /></p>

**Repository:** [hyperledger/besu](https://github.com/hyperledger/besu)

**Practical banking use:** Use it to create a controlled network for testing tokenised deposits, settlement assets and smart-contract workflows.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-049"></a>
<details>
<summary><strong>#049 · Hyperledger Fabric</strong> — A permissioned distributed-ledger framework designed for enterprise networks with known participants.</summary>

<p><a href="https://github.com/hyperledger/fabric"><img src="https://opengraph.githubassets.com/1/hyperledger/fabric" alt="GitHub repository preview for Hyperledger Fabric" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/hyperledger/fabric?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/hyperledger/fabric?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/hyperledger/fabric?style=flat-square" alt="Repository license" /></p>

**Repository:** [hyperledger/fabric](https://github.com/hyperledger/fabric)

**Practical banking use:** Use it to model shared records among banks for guarantees, document exchange or multi-party settlement.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-050"></a>
<details>
<summary><strong>#050 · Go Ethereum (Geth)</strong> — The Go implementation of the Ethereum protocol and execution client.</summary>

<p><a href="https://github.com/ethereum/go-ethereum"><img src="https://opengraph.githubassets.com/1/ethereum/go-ethereum" alt="GitHub repository preview for Go Ethereum (Geth)" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/ethereum/go-ethereum?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/ethereum/go-ethereum?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/ethereum/go-ethereum?style=flat-square" alt="Repository license" /></p>

**Repository:** [ethereum/go-ethereum](https://github.com/ethereum/go-ethereum)

**Practical banking use:** Use it to understand node operation, transaction validation and smart-contract execution in an Ethereum-compatible test network.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-051"></a>
<details>
<summary><strong>#051 · Solidity</strong> — The primary high-level programming language for Ethereum smart contracts.</summary>

<p><a href="https://github.com/ethereum/solidity"><img src="https://opengraph.githubassets.com/1/ethereum/solidity" alt="GitHub repository preview for Solidity" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/ethereum/solidity?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/ethereum/solidity?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/ethereum/solidity?style=flat-square" alt="Repository license" /></p>

**Repository:** [ethereum/solidity](https://github.com/ethereum/solidity)

**Practical banking use:** Use it to inspect how token transfers, access controls and settlement conditions are expressed in programmable financial instruments.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-052"></a>
<details>
<summary><strong>#052 · Bitcoin Core</strong> — The reference implementation of the Bitcoin peer-to-peer protocol and node software.</summary>

<p><a href="https://github.com/bitcoin/bitcoin"><img src="https://opengraph.githubassets.com/1/bitcoin/bitcoin" alt="GitHub repository preview for Bitcoin Core" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/bitcoin/bitcoin?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/bitcoin/bitcoin?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/bitcoin/bitcoin?style=flat-square" alt="Repository license" /></p>

**Repository:** [bitcoin/bitcoin](https://github.com/bitcoin/bitcoin)

**Practical banking use:** Use it to compare a decentralised cryptoasset network with bank deposits and central-bank money.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-053"></a>
<details>
<summary><strong>#053 · Hyperledger Cacti</strong> — An interoperability framework for connecting heterogeneous distributed-ledger networks.</summary>

<p><a href="https://github.com/hyperledger-cacti/cacti"><img src="https://opengraph.githubassets.com/1/hyperledger-cacti/cacti" alt="GitHub repository preview for Hyperledger Cacti" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/hyperledger-cacti/cacti?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/hyperledger-cacti/cacti?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/hyperledger-cacti/cacti?style=flat-square" alt="Repository license" /></p>

**Repository:** [hyperledger-cacti/cacti](https://github.com/hyperledger-cacti/cacti)

**Practical banking use:** Use it to study cross-ledger messaging and asset transfer between otherwise separate permissioned networks.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-054"></a>
<details>
<summary><strong>#054 · Chainlink</strong> — Decentralised oracle infrastructure connecting smart contracts with external data and services.</summary>

<p><a href="https://github.com/smartcontractkit/chainlink"><img src="https://opengraph.githubassets.com/1/smartcontractkit/chainlink" alt="GitHub repository preview for Chainlink" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/smartcontractkit/chainlink?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/smartcontractkit/chainlink?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/smartcontractkit/chainlink?style=flat-square" alt="Repository license" /></p>

**Repository:** [smartcontractkit/chainlink](https://github.com/smartcontractkit/chainlink)

**Practical banking use:** Use it to examine how tokenised financial contracts consume verified prices, rates or reference data from outside a blockchain.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-055"></a>
<details>
<summary><strong>#055 · ERC-3643</strong> — A token standard for permissioned assets with identity, eligibility and transfer-compliance controls.</summary>

<p><a href="https://github.com/ERC-3643/ERC-3643"><img src="https://opengraph.githubassets.com/1/ERC-3643/ERC-3643" alt="GitHub repository preview for ERC-3643" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/ERC-3643/ERC-3643?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/ERC-3643/ERC-3643?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/ERC-3643/ERC-3643?style=flat-square" alt="Repository license" /></p>

**Repository:** [ERC-3643/ERC-3643](https://github.com/ERC-3643/ERC-3643)

**Practical banking use:** Use it to model a security token that can move only between verified and eligible investors under defined transfer rules.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-056"></a>
<details>
<summary><strong>#056 · ONCHAINID</strong> — A digital-identity framework used in the ERC-3643 ecosystem.</summary>

<p><a href="https://github.com/ERC-3643/ONCHAINID"><img src="https://opengraph.githubassets.com/1/ERC-3643/ONCHAINID" alt="GitHub repository preview for ONCHAINID" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/ERC-3643/ONCHAINID?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/ERC-3643/ONCHAINID?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/ERC-3643/ONCHAINID?style=flat-square" alt="Repository license" /></p>

**Repository:** [ERC-3643/ONCHAINID](https://github.com/ERC-3643/ONCHAINID)

**Practical banking use:** Use it to explore how investor identity claims and eligibility checks can be linked to token-transfer permissions.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-057"></a>
<details>
<summary><strong>#057 · T-REX by Tokeny</strong> — A legacy implementation of tokenised securities with identity and transfer-restriction features.</summary>

<p><a href="https://github.com/TokenySolutions/T-REX"><img src="https://opengraph.githubassets.com/1/TokenySolutions/T-REX" alt="GitHub repository preview for T-REX by Tokeny" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/TokenySolutions/T-REX?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/TokenySolutions/T-REX?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/TokenySolutions/T-REX?style=flat-square" alt="Repository license" /></p>

**Repository:** [TokenySolutions/T-REX](https://github.com/TokenySolutions/T-REX)

**Practical banking use:** Use it as an architectural reference for compliant security-token issuance, but do not assume the repository is the current development path.

**Editorial status:** Archived

</details>

<a id="project-058"></a>
<details>
<summary><strong>#058 · OpenZeppelin Contracts</strong> — A widely used library of reusable smart-contract components, access controls and token standards.</summary>

<p><a href="https://github.com/OpenZeppelin/openzeppelin-contracts"><img src="https://opengraph.githubassets.com/1/OpenZeppelin/openzeppelin-contracts" alt="GitHub repository preview for OpenZeppelin Contracts" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/OpenZeppelin/openzeppelin-contracts?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/OpenZeppelin/openzeppelin-contracts?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/OpenZeppelin/openzeppelin-contracts?style=flat-square" alt="Repository license" /></p>

**Repository:** [OpenZeppelin/openzeppelin-contracts](https://github.com/OpenZeppelin/openzeppelin-contracts)

**Practical banking use:** Use it to understand secure contract patterns and the role of audited libraries in financial smart-contract development.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-059"></a>
<details>
<summary><strong>#059 · Aave V3 / V3 Origin</strong> — Aave's current V3 Origin codebase for decentralised liquidity markets; the older aave-v3-core repository is archived.</summary>

<p><a href="https://github.com/aave/aave-v3-origin"><img src="https://opengraph.githubassets.com/1/aave/aave-v3-origin" alt="GitHub repository preview for Aave V3 / V3 Origin" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/aave/aave-v3-origin?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/aave/aave-v3-origin?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/aave/aave-v3-origin?style=flat-square" alt="Repository license" /></p>

**Repository:** [aave/aave-v3-origin](https://github.com/aave/aave-v3-origin)

**Practical banking use:** Use it to compare collateralised lending, liquidation thresholds, interest-rate models and liquidity risk with conventional bank lending.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-060"></a>
<details>
<summary><strong>#060 · Uniswap V4 Core</strong> — The core smart contracts for Uniswap V4 automated market-making infrastructure.</summary>

<p><a href="https://github.com/Uniswap/v4-core"><img src="https://opengraph.githubassets.com/1/Uniswap/v4-core" alt="GitHub repository preview for Uniswap V4 Core" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/Uniswap/v4-core?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/Uniswap/v4-core?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/Uniswap/v4-core?style=flat-square" alt="Repository license" /></p>

**Repository:** [Uniswap/v4-core](https://github.com/Uniswap/v4-core)

**Practical banking use:** Use it to study liquidity pools, pricing, market-making mechanics and the design of programmable trading venues.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-061"></a>
<details>
<summary><strong>#061 · Compound Protocol</strong> — A smart-contract lending protocol that illustrates pooled liquidity and algorithmic interest-rate mechanisms.</summary>

<p><a href="https://github.com/compound-finance/compound-protocol"><img src="https://opengraph.githubassets.com/1/compound-finance/compound-protocol" alt="GitHub repository preview for Compound Protocol" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/compound-finance/compound-protocol?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/compound-finance/compound-protocol?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/compound-finance/compound-protocol?style=flat-square" alt="Repository license" /></p>

**Repository:** [compound-finance/compound-protocol](https://github.com/compound-finance/compound-protocol)

**Practical banking use:** Use it to compare collateral factors, utilisation-based rates and liquidation risk with bank credit products. Check whether this legacy repository is the intended version before implementation.

**Maintenance status:** Listing only; maintenance status not audited

</details>

### Related project cross-references

- [#047 · MIT OpenCBDC](#project-047)

<!-- OPEN_SOURCE_PROJECTS:END -->


---

## 19. AML, KYC and Financial Crime

### Core Topics

- Anti-Money Laundering
- Counter-Terrorist Financing
- Know Your Customer
- Customer Due Diligence
- Enhanced Due Diligence
- Beneficial Ownership
- Sanctions Screening
- Transaction Monitoring
- Suspicious Activity Reporting
- Fraud Detection
- Financial Crime Risk
- Trade-Based Money Laundering
- Correspondent Banking Risk
- Politically Exposed Persons
- Digital Identity
- RegTech
- Financial Intelligence Units

### Institutions

- [Financial Action Task Force](https://www.fatf-gafi.org/)
- [Wolfsberg Group](https://wolfsberg-group.org/)
- [Egmont Group](https://egmontgroup.org/)
- [UN Office on Drugs and Crime](https://www.unodc.org/)
- [FinCEN](https://www.fincen.gov/)
- [European Banking Authority](https://www.eba.europa.eu/)
- [Interpol](https://www.interpol.int/)

### Technical Resources

- [OpenSanctions](https://www.opensanctions.org/)
- [GLEIF](https://www.gleif.org/)
- [LEI Search](https://search.gleif.org/)
- [Open Ownership](https://www.openownership.org/)

<!-- OPEN_SOURCE_PROJECTS:START -->

### Open-source projects and practical tools

<a id="project-016"></a>
<details>
<summary><strong>#016 · OpenSanctions</strong> — Open data and tooling for identifying sanctioned, politically exposed and otherwise high-risk people and entities.</summary>

<p><a href="https://github.com/opensanctions/opensanctions"><img src="https://opengraph.githubassets.com/1/opensanctions/opensanctions" alt="GitHub repository preview for OpenSanctions" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/opensanctions/opensanctions?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/opensanctions/opensanctions?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/opensanctions/opensanctions?style=flat-square" alt="Repository license" /></p>

**Repository:** [opensanctions/opensanctions](https://github.com/opensanctions/opensanctions)

**Practical banking use:** Use it to prototype name screening and entity-resolution workflows for KYC and AML research. It does not replace licensed screening or legal review.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-031"></a>
<details>
<summary><strong>#031 · Moov Watchman</strong> — A watchlist and sanctions-screening service for AML, CTF, KYC and OFAC-related checks.</summary>

<p><a href="https://github.com/moov-io/watchman"><img src="https://opengraph.githubassets.com/1/moov-io/watchman" alt="GitHub repository preview for Moov Watchman" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/moov-io/watchman?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/moov-io/watchman?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/moov-io/watchman?style=flat-square" alt="Repository license" /></p>

**Repository:** [moov-io/watchman](https://github.com/moov-io/watchman)

**Practical banking use:** Use it to prototype screening of counterparties before a payment is released, with human review of potential matches.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-037"></a>
<details>
<summary><strong>#037 · Ballerine</strong> — An open-source workflow platform for onboarding, identity verification and business-risk operations.</summary>

<p><a href="https://github.com/ballerine-io/ballerine"><img src="https://opengraph.githubassets.com/1/ballerine-io/ballerine" alt="GitHub repository preview for Ballerine" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/ballerine-io/ballerine?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/ballerine-io/ballerine?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/ballerine-io/ballerine?style=flat-square" alt="Repository license" /></p>

**Repository:** [ballerine-io/ballerine](https://github.com/ballerine-io/ballerine)

**Practical banking use:** Use it to map a KYB onboarding journey for a small-business banking customer, including evidence collection and review stages.

**Editorial status:** Archived

</details>

<a id="project-106"></a>
<details>
<summary><strong>#106 · yente</strong> — An entity-resolution and screening API designed to query OpenSanctions datasets and return ranked candidate matches.</summary>

<p><a href="https://github.com/opensanctions/yente"><img src="https://opengraph.githubassets.com/1/opensanctions/yente" alt="GitHub repository preview for yente" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/opensanctions/yente?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/opensanctions/yente?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/opensanctions/yente?style=flat-square" alt="Repository license" /></p>

**Repository:** [opensanctions/yente](https://github.com/opensanctions/yente)

**Practical banking use:** Prototype name screening, transliteration tests, entity resolution and analyst review using synthetic identities; do not treat a score as a confirmed match.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-107"></a>
<details>
<summary><strong>#107 · FollowTheMoney</strong> — A data model and tooling for representing people, companies, assets and relationships in structured investigative datasets.</summary>

<p><a href="https://github.com/opensanctions/followthemoney"><img src="https://opengraph.githubassets.com/1/opensanctions/followthemoney" alt="GitHub repository preview for FollowTheMoney" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/opensanctions/followthemoney?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/opensanctions/followthemoney?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/opensanctions/followthemoney?style=flat-square" alt="Repository license" /></p>

**Repository:** [opensanctions/followthemoney](https://github.com/opensanctions/followthemoney)

**Practical banking use:** Model beneficial-ownership chains, connected entities and asset relationships in a synthetic financial-investigation graph.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-108"></a>
<details>
<summary><strong>#108 · Aleph</strong> — An open-source platform for searching, linking and analysing large collections of documents and structured investigative data.</summary>

<p><a href="https://github.com/alephdata/aleph"><img src="https://opengraph.githubassets.com/1/alephdata/aleph" alt="GitHub repository preview for Aleph" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/alephdata/aleph?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/alephdata/aleph?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/alephdata/aleph?style=flat-square" alt="Repository license" /></p>

**Repository:** [alephdata/aleph](https://github.com/alephdata/aleph)

**Practical banking use:** Explore document search, entity linking and evidence discovery for controlled research collections with lawful data access.

**Editorial status:** Legacy reference; verify before adoption

</details>

<a id="project-109"></a>
<details>
<summary><strong>#109 · AML Platform (community project)</strong> — A community-built AML application combining sanctions screening, local watchlists, transaction monitoring, case management and analyst workflows.</summary>

<p><a href="https://github.com/intuon-technologies/AML"><img src="https://opengraph.githubassets.com/1/intuon-technologies/AML" alt="GitHub repository preview for AML Platform (community project)" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/intuon-technologies/AML?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/intuon-technologies/AML?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/intuon-technologies/AML?style=flat-square" alt="Repository license" /></p>

**Repository:** [intuon-technologies/AML](https://github.com/intuon-technologies/AML)

**Practical banking use:** Use as a code-reading and architecture reference only. Review its documented maturity, licensing, security hardening, data rights and known limitations before any deployment.

**Maintenance status:** Listing only; maintenance status not audited

</details>

### Related project cross-references

- [#056 · ONCHAINID](#project-056)
- [#115 · MISP](#project-115)

<!-- OPEN_SOURCE_PROJECTS:END -->


---

## 20. Cybersecurity and Operational Resilience

A banking-first reference to cyber defence, information security, fraud and payment security, ICT risk, incident response, critical-service mapping, business continuity, disaster recovery, cyber recovery, third-party concentration and financial-sector regulation.

### Core Topics

- Cybersecurity governance, board accountability and cyber risk appetite
- Banking threat landscape: ransomware, credential theft, payment fraud, DDoS, insider and supply-chain threats
- Zero Trust, defence in depth, secure-by-design and security architecture
- IAM, MFA, PAM, privileged access, service identities and segregation of duties
- Network, endpoint, mainframe, server, database, cloud and Kubernetes security
- Application security, secure SDLC, API security and mobile banking
- Cryptography, PKI, HSM, key lifecycle, secrets and crypto-agility
- Data security, privacy, encryption, integrity, DLP and retention
- SWIFT, cards, ATM, POS, instant payments and payment-switch security
- Vulnerability management, threat intelligence, attack-surface management and patch governance
- SOC, SIEM, SOAR, EDR/XDR, NDR, detection engineering and threat hunting
- Incident response, digital forensics, ransomware and crisis communications
- Operational resilience, important business services and impact tolerances
- BIA, RTO, RPO, MTPD, BCP, disaster recovery and cyber recovery
- Cloud and ICT third-party risk, outsourcing, subcontractors, concentration and exit planning
- AI security, agentic systems, prompt injection and human approval controls
- Penetration testing, red teaming, purple teaming, TIBER-EU, CBEST and TLPT
- Banking infrastructure: IBM Z, Linux, Windows, databases, cloud, HSM and payment gateways
- Basel, DORA, NIS2, GDPR, PCI DSS, NIST CSF, ISO 27001 and local supervisory rules
- Sanctions-related cyber risk, ransomware payments, screening and financial crime controls
- Open-source security platforms, defensive AI agents, ethical testing labs and DFIR
- Certifications, audit, professional skills, books, free courses and practical labs

### Banking Cybersecurity and Resilience Frameworks

- [Basel Committee — Operational Risk and Resilience](https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/orr)
- [Basel Core Principles — Principle 25](https://www.bis.org/committees/bcbs/basel-framework/standard/bcp/40/inforce/2024-04-25/published/2024-04-25)
- [DORA — Regulation (EU) 2022/2554](https://eur-lex.europa.eu/eli/reg/2022/2554/oj)
- [European Banking Authority — DORA](https://www.eba.europa.eu/activities/direct-supervision-and-oversight/digital-operational-resilience-act)
- [NIST Cybersecurity Framework 2.0](https://www.nist.gov/cyberframework)
- [ISO/IEC 27001](https://www.iso.org/standard/27001)
- [ISO 22301 — Business Continuity](https://www.iso.org/standard/75106.html)
- [PCI Security Standards Council](https://www.pcisecuritystandards.org/)
- [SWIFT Customer Security Programme](https://www.swift.com/myswift/customer-security-programme)
- [CPMI-IOSCO Cyber Resilience Guidance](https://www.bis.org/committees/cpmi/overviewpubl/d146.htm)
- [FS-ISAC](https://www.fsisac.com/)
- [Banca d’Italia — Cybersecurity framework](https://www.bancaditalia.it/focus/cybersicurezza/norme-cyber/index.html)

### Open-source Security Engineering

- [Wazuh](https://github.com/wazuh/wazuh) — endpoint monitoring, log analysis and security operations.
- [Security Onion](https://github.com/Security-Onion-Solutions/securityonion) — network security monitoring and threat hunting.
- [Zeek](https://github.com/zeek/zeek) and [Suricata](https://github.com/OISF/suricata) — network telemetry, IDS/IPS and detection.
- [osquery](https://github.com/osquery/osquery) and [Velociraptor](https://github.com/Velocidex/velociraptor) — endpoint visibility and digital forensics.
- [MISP](https://github.com/MISP/MISP) and [OpenCTI](https://github.com/OpenCTI-Platform/opencti) — threat intelligence.
- [Shuffle](https://github.com/Shuffle/Shuffle) — SOAR and security workflow automation.
- [MITRE CALDERA](https://github.com/mitre/caldera) and [Atomic Red Team](https://github.com/redcanaryco/atomic-red-team) — controlled adversary emulation.
- [OWASP ZAP](https://github.com/zaproxy/zaproxy), [Semgrep](https://github.com/semgrep/semgrep), [Trivy](https://github.com/aquasecurity/trivy) and [Gitleaks](https://github.com/gitleaks/gitleaks) — application and supply-chain security.
- [garak](https://github.com/NVIDIA/garak), [promptfoo](https://github.com/promptfoo/promptfoo) and [PyRIT](https://github.com/Azure/PyRIT) — AI security evaluation.

### Bank Programmes and Case Studies

- [DBS Tech Future Town / R.I.S.E.](https://www.dbs.com/annualreports/2025/cio-statement.html) — a public three-year technology blueprint spanning resilience, security, governance, observability and recovery.
- [OCBC Cybersecurity Programme](https://www.ocbc.com/group/sustainability/responsible-business/our-cybersecurity-programme) — a disclosed approach covering security reviews, monitoring, adversarial simulations and disaster-recovery tests.
- [JPMorgan Chase Annual Reports](https://www.jpmorganchase.com/ir/annual-report) — disclosures on global cyber operations, incident response, technology governance and third-party risk.
- [Italy financial-sector cyber risk assessment](https://www.elibrary.imf.org/view/journals/002/2026/240/article-A001-en.xml) — IMF analysis of DORA supervision, national coordination and CERTFin.

### Threat Intelligence and Cybersecurity News

- [ENISA Finance Threat Landscape](https://www.enisa.europa.eu/topics/cybersecurity-of-critical-sectors/finance)
- [OCC Cybersecurity and Financial System Resilience Report](https://www.occ.gov/publications-and-resources/publications/cybersecurity-and-financial-system-resilience/files/pub-2026-cybersecurity-report.pdf)
- [FS-ISAC Threat Intelligence](https://www.fsisac.com/what-we-do/intelligence)
- [CISA Advisories and KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [The Record](https://therecord.media/) · [KrebsOnSecurity](https://krebsonsecurity.com/) · [BleepingComputer](https://www.bleepingcomputer.com/) · [Dark Reading](https://www.darkreading.com/)

Explore the [English cybersecurity and operational resilience page](https://saeedvarvaee.github.io/awesome-banking/en/knowledge/cyber-resilience/) or the [Persian category page](https://saeedvarvaee.github.io/awesome-banking/fa/knowledge/cyber-resilience/). These routes are generated from the existing multilingual category taxonomy; specialist long-form resources currently link to the English field guide.

### Complete Field Guide

The [Cybersecurity and Operational Resilience field guide](CYBERSECURITY_OPERATIONAL_RESILIENCE.md) contains the detailed architecture, threat taxonomy, server-security model, regulatory map, open-source catalogue, financial-sector programmes, sanctions controls, metrics, certifications, books, free courses, video learning, practical labs and implementation blueprint.

**Scope note:** dual-use testing tools are for explicitly authorised and safely scoped environments only. Sanctions obligations depend on jurisdiction, entity and transaction nexus; use official lists and legal review. Repository listings are not security audits or production endorsements.

<!-- OPEN_SOURCE_PROJECTS:START -->

### Open-source projects and practical tools

<a id="project-017"></a>
<details>
<summary><strong>#017 · Microsoft Presidio</strong> — A framework for detecting and anonymising personal and sensitive information in text and data.</summary>

<p><a href="https://github.com/microsoft/presidio"><img src="https://opengraph.githubassets.com/1/microsoft/presidio" alt="GitHub repository preview for Microsoft Presidio" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/microsoft/presidio?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/microsoft/presidio?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/microsoft/presidio?style=flat-square" alt="Repository license" /></p>

**Repository:** [microsoft/presidio](https://github.com/microsoft/presidio)

**Practical banking use:** Use it to redact customer identifiers from sample statements and support safer testing of AI assistants with synthetic or approved data.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-089"></a>
<details>
<summary><strong>#089 · Keycloak</strong> — An open identity and access-management platform supporting authentication and authorisation workflows.</summary>

<p><a href="https://github.com/keycloak/keycloak"><img src="https://opengraph.githubassets.com/1/keycloak/keycloak" alt="GitHub repository preview for Keycloak" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/keycloak/keycloak?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/keycloak/keycloak?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/keycloak/keycloak?style=flat-square" alt="Repository license" /></p>

**Repository:** [keycloak/keycloak](https://github.com/keycloak/keycloak)

**Practical banking use:** Use it to prototype staff and customer access controls, single sign-on and role-based permissions in a banking application.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-110"></a>
<details>
<summary><strong>#110 · Wazuh</strong> — Open-source security monitoring platform for endpoint telemetry, log analysis, configuration assessment and security operations.</summary>

<p><a href="https://github.com/wazuh/wazuh"><img src="https://opengraph.githubassets.com/1/wazuh/wazuh" alt="GitHub repository preview for Wazuh" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/wazuh/wazuh?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/wazuh/wazuh?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/wazuh/wazuh?style=flat-square" alt="Repository license" /></p>

**Repository:** [wazuh/wazuh](https://github.com/wazuh/wazuh)

**Practical banking use:** Use it to build a controlled SOC learning environment and evaluate endpoint coverage, detections and response workflows.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-111"></a>
<details>
<summary><strong>#111 · Security Onion</strong> — Integrated platform for network security monitoring, threat hunting and log analysis.</summary>

<p><a href="https://github.com/Security-Onion-Solutions/securityonion"><img src="https://opengraph.githubassets.com/1/Security-Onion-Solutions/securityonion" alt="GitHub repository preview for Security Onion" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/Security-Onion-Solutions/securityonion?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/Security-Onion-Solutions/securityonion?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/Security-Onion-Solutions/securityonion?style=flat-square" alt="Repository license" /></p>

**Repository:** [Security-Onion-Solutions/securityonion](https://github.com/Security-Onion-Solutions/securityonion)

**Practical banking use:** Use it to study network telemetry and defensive investigation workflows in a lab.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-112"></a>
<details>
<summary><strong>#112 · Zeek</strong> — Network security monitoring framework that produces rich protocol-aware telemetry.</summary>

<p><a href="https://github.com/zeek/zeek"><img src="https://opengraph.githubassets.com/1/zeek/zeek" alt="GitHub repository preview for Zeek" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/zeek/zeek?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/zeek/zeek?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/zeek/zeek?style=flat-square" alt="Repository license" /></p>

**Repository:** [zeek/zeek](https://github.com/zeek/zeek)

**Practical banking use:** Use it to analyse network metadata and build detections for authorised network environments.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-113"></a>
<details>
<summary><strong>#113 · Suricata</strong> — Open-source network IDS, IPS and network security monitoring engine.</summary>

<p><a href="https://github.com/OISF/suricata"><img src="https://opengraph.githubassets.com/1/OISF/suricata" alt="GitHub repository preview for Suricata" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/OISF/suricata?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/OISF/suricata?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/OISF/suricata?style=flat-square" alt="Repository license" /></p>

**Repository:** [OISF/suricata](https://github.com/OISF/suricata)

**Practical banking use:** Use it to learn signature-based network detection and inspect alerts in a controlled lab.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-114"></a>
<details>
<summary><strong>#114 · Velociraptor</strong> — Endpoint visibility, digital forensics and incident-response collection platform.</summary>

<p><a href="https://github.com/Velocidex/velociraptor"><img src="https://opengraph.githubassets.com/1/Velocidex/velociraptor" alt="GitHub repository preview for Velociraptor" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/Velocidex/velociraptor?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/Velocidex/velociraptor?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/Velocidex/velociraptor?style=flat-square" alt="Repository license" /></p>

**Repository:** [Velocidex/velociraptor](https://github.com/Velocidex/velociraptor)

**Practical banking use:** Use it to practise forensic collection and endpoint investigation with synthetic lab endpoints.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-115"></a>
<details>
<summary><strong>#115 · MISP</strong> — Threat-intelligence sharing platform for structured indicators and collaborative analysis.</summary>

<p><a href="https://github.com/MISP/MISP"><img src="https://opengraph.githubassets.com/1/MISP/MISP" alt="GitHub repository preview for MISP" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/MISP/MISP?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/MISP/MISP?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/MISP/MISP?style=flat-square" alt="Repository license" /></p>

**Repository:** [MISP/MISP](https://github.com/MISP/MISP)

**Practical banking use:** Use it to model threat-intelligence ingestion, enrichment and sharing workflows.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-116"></a>
<details>
<summary><strong>#116 · OpenCTI</strong> — Cyber threat-intelligence knowledge platform for connecting actors, campaigns, observables and reports.</summary>

<p><a href="https://github.com/OpenCTI-Platform/opencti"><img src="https://opengraph.githubassets.com/1/OpenCTI-Platform/opencti" alt="GitHub repository preview for OpenCTI" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/OpenCTI-Platform/opencti?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/OpenCTI-Platform/opencti?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/OpenCTI-Platform/opencti?style=flat-square" alt="Repository license" /></p>

**Repository:** [OpenCTI-Platform/opencti](https://github.com/OpenCTI-Platform/opencti)

**Practical banking use:** Use it to organise threat intelligence and relate adversary activity to banking assets.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-117"></a>
<details>
<summary><strong>#117 · Shuffle</strong> — Security workflow automation and SOAR platform.</summary>

<p><a href="https://github.com/Shuffle/Shuffle"><img src="https://opengraph.githubassets.com/1/Shuffle/Shuffle" alt="GitHub repository preview for Shuffle" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/Shuffle/Shuffle?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/Shuffle/Shuffle?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/Shuffle/Shuffle?style=flat-square" alt="Repository license" /></p>

**Repository:** [Shuffle/Shuffle](https://github.com/Shuffle/Shuffle)

**Practical banking use:** Use it to prototype alert enrichment and analyst approval workflows without autonomous production actions.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-118"></a>
<details>
<summary><strong>#118 · MITRE CALDERA</strong> — Adversary-emulation platform for controlled security validation.</summary>

<p><a href="https://github.com/mitre/caldera"><img src="https://opengraph.githubassets.com/1/mitre/caldera" alt="GitHub repository preview for MITRE CALDERA" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/mitre/caldera?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/mitre/caldera?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/mitre/caldera?style=flat-square" alt="Repository license" /></p>

**Repository:** [mitre/caldera](https://github.com/mitre/caldera)

**Practical banking use:** Use it to validate defensive detections in an isolated lab with explicit rules of engagement.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-119"></a>
<details>
<summary><strong>#119 · Atomic Red Team</strong> — Library of small, ATT&amp;CK-mapped tests for security-control validation.</summary>

<p><a href="https://github.com/redcanaryco/atomic-red-team"><img src="https://opengraph.githubassets.com/1/redcanaryco/atomic-red-team" alt="GitHub repository preview for Atomic Red Team" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/redcanaryco/atomic-red-team?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/redcanaryco/atomic-red-team?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/redcanaryco/atomic-red-team?style=flat-square" alt="Repository license" /></p>

**Repository:** [redcanaryco/atomic-red-team](https://github.com/redcanaryco/atomic-red-team)

**Practical banking use:** Use it to test whether approved defensive telemetry and detections observe known techniques.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-120"></a>
<details>
<summary><strong>#120 · OWASP ZAP</strong> — Open-source web application security testing proxy and scanner.</summary>

<p><a href="https://github.com/zaproxy/zaproxy"><img src="https://opengraph.githubassets.com/1/zaproxy/zaproxy" alt="GitHub repository preview for OWASP ZAP" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/zaproxy/zaproxy?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/zaproxy/zaproxy?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/zaproxy/zaproxy?style=flat-square" alt="Repository license" /></p>

**Repository:** [zaproxy/zaproxy](https://github.com/zaproxy/zaproxy)

**Practical banking use:** Use it to assess deliberately vulnerable applications and authorised test environments.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-121"></a>
<details>
<summary><strong>#121 · Trivy</strong> — Scanner for vulnerabilities, misconfigurations, secrets and software components.</summary>

<p><a href="https://github.com/aquasecurity/trivy"><img src="https://opengraph.githubassets.com/1/aquasecurity/trivy" alt="GitHub repository preview for Trivy" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/aquasecurity/trivy?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/aquasecurity/trivy?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/aquasecurity/trivy?style=flat-square" alt="Repository license" /></p>

**Repository:** [aquasecurity/trivy](https://github.com/aquasecurity/trivy)

**Practical banking use:** Use it to add image, repository and infrastructure scanning to a secure software pipeline.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-122"></a>
<details>
<summary><strong>#122 · Gitleaks</strong> — Secret-scanning tool for detecting exposed credentials in repositories and files.</summary>

<p><a href="https://github.com/gitleaks/gitleaks"><img src="https://opengraph.githubassets.com/1/gitleaks/gitleaks" alt="GitHub repository preview for Gitleaks" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/gitleaks/gitleaks?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/gitleaks/gitleaks?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/gitleaks/gitleaks?style=flat-square" alt="Repository license" /></p>

**Repository:** [gitleaks/gitleaks](https://github.com/gitleaks/gitleaks)

**Practical banking use:** Use it to prevent accidental credential commits and test repository hygiene.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-123"></a>
<details>
<summary><strong>#123 · Falco</strong> — Runtime threat-detection engine for hosts, containers and Kubernetes.</summary>

<p><a href="https://github.com/falcosecurity/falco"><img src="https://opengraph.githubassets.com/1/falcosecurity/falco" alt="GitHub repository preview for Falco" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/falcosecurity/falco?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/falcosecurity/falco?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/falcosecurity/falco?style=flat-square" alt="Repository license" /></p>

**Repository:** [falcosecurity/falco](https://github.com/falcosecurity/falco)

**Practical banking use:** Use it to study runtime detections and suspicious workload behaviour.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-124"></a>
<details>
<summary><strong>#124 · OpenSSF Scorecard</strong> — Automated security-health checks for open-source software repositories.</summary>

<p><a href="https://github.com/ossf/scorecard"><img src="https://opengraph.githubassets.com/1/ossf/scorecard" alt="GitHub repository preview for OpenSSF Scorecard" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/ossf/scorecard?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/ossf/scorecard?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/ossf/scorecard?style=flat-square" alt="Repository license" /></p>

**Repository:** [ossf/scorecard](https://github.com/ossf/scorecard)

**Practical banking use:** Use it to assess software supply-chain signals before selecting dependencies.

**Maintenance status:** Listing only; maintenance status not audited

</details>

### Related project cross-references

- [#025 · Langfuse](#project-025)
- [#035 · Adorsys Open Banking Gateway](#project-035)
- [#058 · OpenZeppelin Contracts](#project-058)

<!-- OPEN_SOURCE_PROJECTS:END -->


---

## 21. Trade Finance and International Banking

> **Complete field guide:** [Trade Finance and International Banking](TRADE_FINANCE_INTERNATIONAL_BANKING.md) · [Website category](https://saeedvarvaee.github.io/awesome-banking/en/knowledge/trade-finance/)

### Core Topics

- International Trade Finance
- Letters of Credit
- Documentary Collections
- Bank Guarantees
- Supply Chain Finance
- Export Finance
- Import Finance
- Trade Credit
- Trade-Based Money Laundering
- Correspondent Banking
- Cross-Border Payments
- Foreign Exchange Risk
- Trade Settlement
- Structured Trade Finance
- Commodity Finance
- Export Credit Agencies
- International Financial Messaging

### Institutions and Standards

- [International Chamber of Commerce](https://iccwbo.org/)
- [ICC Banking Commission](https://iccwbo.org/commission/banking-commission/)
- [SWIFT](https://www.swift.com/)
- [International Trade Centre](https://intracen.org/)
- [World Trade Organization](https://www.wto.org/)
- [International Finance Corporation](https://www.ifc.org/)
- [Berne Union](https://www.berneunion.org/)
- [International Union of Credit and Investment Insurers](https://www.berneunion.org/)

<!-- OPEN_SOURCE_PROJECTS:START -->

### Open-source projects and practical tools

<a id="project-125"></a>
<details>
<summary><strong>#125 · Trade Finance and Logistics Demo</strong> — An educational Hyperledger-based demonstration of letter-of-credit and proof-of-shipment workflows.</summary>

<p><a href="https://github.com/HyperledgerHandsOn/trade-finance-logistics"><img src="https://opengraph.githubassets.com/1/HyperledgerHandsOn/trade-finance-logistics" alt="GitHub repository preview for Trade Finance and Logistics Demo" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/HyperledgerHandsOn/trade-finance-logistics?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/HyperledgerHandsOn/trade-finance-logistics?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/HyperledgerHandsOn/trade-finance-logistics?style=flat-square" alt="Repository license" /></p>

**Repository:** [HyperledgerHandsOn/trade-finance-logistics](https://github.com/HyperledgerHandsOn/trade-finance-logistics)

**Practical banking use:** Study the transaction model, chaincode, document flow and participant roles. Treat as a historical learning prototype and verify compatibility with current framework releases.

**Editorial status:** Research project; not a production banking system

</details>

<a id="project-126"></a>
<details>
<summary><strong>#126 · Optima Payment ERPNext App</strong> — Community ERPNext extension listing bank-guarantee and letter-of-credit workflows alongside payment operations.</summary>

<p><a href="https://github.com/itsystematic/optima_payment"><img src="https://opengraph.githubassets.com/1/itsystematic/optima_payment" alt="GitHub repository preview for Optima Payment ERPNext App" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/itsystematic/optima_payment?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/itsystematic/optima_payment?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/itsystematic/optima_payment?style=flat-square" alt="Repository license" /></p>

**Repository:** [itsystematic/optima_payment](https://github.com/itsystematic/optima_payment)

**Practical banking use:** Review the code and release history for a Saudi business context; validate legal wording, accounting, security and bank connectivity before any use.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-127"></a>
<details>
<summary><strong>#127 · Export LC for ERPNext</strong> — ERPNext application for export-LC and back-to-back-LC tracking in an exporter workflow.</summary>

<p><a href="https://github.com/invento-software-limited/export-lc"><img src="https://opengraph.githubassets.com/1/invento-software-limited/export-lc" alt="GitHub repository preview for Export LC for ERPNext" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/invento-software-limited/export-lc?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/invento-software-limited/export-lc?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/invento-software-limited/export-lc?style=flat-square" alt="Repository license" /></p>

**Repository:** [invento-software-limited/export-lc](https://github.com/invento-software-limited/export-lc)

**Practical banking use:** Study export document tracking and supplier-credit workflow; do not assume bank message or legal-rule compliance without verification.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-128"></a>
<details>
<summary><strong>#128 · Import LC for ERPNext</strong> — ERPNext application for import-LC tracking from purchase order and pro forma through invoice and utilisation.</summary>

<p><a href="https://github.com/invento-software-limited/import-lc"><img src="https://opengraph.githubassets.com/1/invento-software-limited/import-lc" alt="GitHub repository preview for Import LC for ERPNext" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/invento-software-limited/import-lc?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/invento-software-limited/import-lc?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/invento-software-limited/import-lc?style=flat-square" alt="Repository license" /></p>

**Repository:** [invento-software-limited/import-lc](https://github.com/invento-software-limited/import-lc)

**Practical banking use:** Use for workflow exploration and synthetic testing; verify accounting treatment, security and jurisdiction-specific bank requirements.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-129"></a>
<details>
<summary><strong>#129 · OpenBoxes</strong> — Open-source inventory and supply-chain management platform designed for procurement, stock and distribution workflows.</summary>

<p><a href="https://github.com/openboxes/openboxes"><img src="https://opengraph.githubassets.com/1/openboxes/openboxes" alt="GitHub repository preview for OpenBoxes" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/openboxes/openboxes?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/openboxes/openboxes?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/openboxes/openboxes?style=flat-square" alt="Repository license" /></p>

**Repository:** [openboxes/openboxes](https://github.com/openboxes/openboxes)

**Practical banking use:** Explore inventory traceability, procurement and warehouse operations that can feed collateral and supply-chain finance controls.

**Maintenance status:** Listing only; maintenance status not audited

</details>

### Related project cross-references

- [#042 · ERPNext](#project-042)

<!-- OPEN_SOURCE_PROJECTS:END -->


---

## 22. Sustainable and Green Finance
> **Complete field guide:** [Sustainable and Green Finance](SUSTAINABLE_AND_GREEN_FINANCE.md) · [English website category](https://saeedvarvaee.github.io/awesome-banking/en/knowledge/sustainable-finance/) · [Persian website category](https://saeedvarvaee.github.io/awesome-banking/fa/knowledge/sustainable-finance/)


### Core Topics

- Sustainable Finance
- Green Banking
- Climate Risk
- Climate Stress Testing
- ESG Investing
- Green Bonds
- Social Bonds
- Sustainability-Linked Loans
- Transition Finance
- Climate Disclosure
- Carbon Markets
- Sustainable Banking Principles
- Environmental Risk Management

### Resources

- [Network for Greening the Financial System](https://www.ngfs.net/)
- [UN Environment Programme Finance Initiative](https://www.unepfi.org/)
- [Climate Bonds Initiative](https://www.climatebonds.net/)
- [International Sustainability Standards Board](https://www.ifrs.org/groups/international-sustainability-standards-board/)
- [Principles for Responsible Banking](https://www.unepfi.org/banking/bankingprinciples/)
- [Global Reporting Initiative](https://www.globalreporting.org/)

### Banking, climate-risk and commercial blueprint

The field guide treats sustainability as both a financial-risk discipline and a capital-allocation business. It distinguishes financial materiality from impact materiality, green from transition finance, eligibility from alignment, financed emissions from portfolio alignment, and voluntary market principles from binding law.

**Bank risk and analytics:** physical hazards (flood, wildfire, heat, drought and storm), transition drivers (policy, carbon prices, technology, litigation and demand), nature and biodiversity dependencies, geospatial exposure, borrower vulnerability, collateral valuation, insurance gaps, credit migration, concentration risk, operational resilience, climate scenario analysis, stress testing, model risk and data lineage.

**Products and capital markets:** green, social, sustainability, blue and climate-transition bonds; green and social loans; sustainability-linked loans and bonds; transition loans; project finance; blended finance; green mortgages; SME retrofit and adaptation finance; sustainable deposits; guarantees and risk-sharing facilities. Product design includes eligibility, exclusions, KPI materiality, target ambition, proceeds tracking, external review, allocation reporting, impact measurement and contractual remedies.

**Business models and unit economics:** lending margin and fees, capital-markets underwriting, project-finance structuring, advisory, investment management, climate data services, guarantees and blended-finance administration. Evaluate revenue after FTP, expected loss, capital, liquidity, data, legal, verification, monitoring and operational costs. A sustainability label does not automatically lower credit risk, funding costs or regulatory capital.

**Methods and data:** GHG Protocol, PCAF asset-class methods, PACTA, SBTi, NGFS scenarios, IFRS S1/S2, EU Taxonomy, TNFD LEAP, GRI, ICMA Principles, LMA loan principles, geospatial hazard data, Copernicus, World Bank Climate Change Knowledge Portal, WRI Aqueduct, Global Forest Watch and Climate TRACE.

**2026 regulatory and market updates:** EBA ESG Risk Management Guidelines became applicable in 2026; Directive (EU) 2026/470 amended CSRD/CSDDD scope and timing; EU Taxonomy reporting was simplified; the EBA published updated draft Pillar 3 ESG ITS; ISSB amendments to IFRS S2 are effective from 2027; ICMA issued its 2026 Guidance Handbook; and LMA published Transition Loan Principles in November 2026. Each source is classified by legal status, jurisdiction and effective date in the guide. Do not treat a proposal or voluntary market principle as binding legislation.

**Public bank and market cases:** Standard Chartered's EUR 1bn inaugural green bond (January 2026), Intesa Sanpaolo's EUR 1.25bn green bond (June 2026), BBVA green-bond allocation and impact reporting, Garanti BBVA's sustainable subordinated bond, BIDV's domestic sustainable-bond market development, and World Bank / SBFN / UNEP FI cases from emerging markets.

**Open-source and analytical tools:** [PACTA for Banks](https://pacta.rmi.org/pacta-for-banks-2020/software/) (MIT-licensed R packages), [OS-Climate physrisk](https://github.com/os-climate/physrisk), [CLIMADA](https://github.com/CLIMADA-project/climada_python), [SBTi Finance Tool](https://github.com/ScienceBasedTargets/SBTi-finance-tool), [Equinox](https://github.com/open-risk/equinox), [PyPSA](https://github.com/PyPSA/PyPSA), [pyam](https://github.com/IAMconsortium/pyam) and [Green Metrics Tool](https://github.com/green-coding-solutions/green-metrics-tool). The [UNEP FI Sustainability Risk Tools Dashboard](https://www.unepfi.org/risk-centre/risk-dashboard/) provides an open-access comparison of more than 100 tools. Check repository activity, licences, data rights, validation and production readiness before adoption.

**Learning and research:** [UN CC:Learn](https://unccelearn.org/course/view.php?id=59&page=overview), [UNDP Sustainable Finance Hub](https://sdgfinance.undp.org/courses/introduction-sustainable-finance-climate-and-energy), [Erasmus Principles of Sustainable Finance](https://www.eur.nl/en/programme/mooc-principles-sustainable-finance), [NGFS](https://www.ngfs.net/), [UNEP FI](https://www.unepfi.org/), [ICMA](https://www.icmagroup.org/sustainable-finance/), [PCAF](https://carbonaccountingfinancials.com/), [World Bank Sustainable Finance Advisory](https://documents.worldbank.org/en/about/unit/treasury/client-services/sustainable-finance-advisory) and [SBFN case studies](https://data.sbfnetwork.org/case-studies). Books include *Principles of Sustainable Finance* by Dirk Schoenmaker and Willem Schramade, *Green and Sustainable Finance* by Simon Thompson, and *The Economics of Climate Change: The Stern Review* by Nicholas Stern.

**Core analytical warning:** taxonomy eligibility is not taxonomy alignment; green bond proceeds are not proof that the issuer is sustainable; financed emissions are not the same as avoided emissions or portfolio temperature alignment; carbon-credit retirement is not automatic compensation for financed emissions; and climate scenarios are conditional pathways, not precise forecasts.

**Key learning and research sources:** [NGFS climate scenarios](https://www.ngfs.net/ngfs-scenarios-portal/) · [PCAF financed-emissions standard](https://carbonaccountingfinancials.com/en/standard) · [IFRS S1/S2](https://www.ifrs.org/sustainability/knowledge-hub/introduction-to-issb-and-ifrs-sustainability-disclosure-standards/) · [ICMA Principles](https://www.icmagroup.org/sustainable-finance/the-principles-guidelines-and-handbooks/) · [EU Taxonomy](https://finance.ec.europa.eu/sustainable-finance/tools-and-standards/eu-taxonomy-sustainable-activities_en) · [TNFD](https://tnfd.global/recommendations/) · [UNEP FI](https://www.unepfi.org/).

<!-- OPEN_SOURCE_PROJECTS:START -->

### Open-source projects and practical tools

<a id="project-083"></a>
<details>
<summary><strong>#083 · CLIMADA</strong> — An open-source framework for modelling climate-related hazards, exposure and impact.</summary>

<p><a href="https://github.com/CLIMADA-project/climada_python"><img src="https://opengraph.githubassets.com/1/CLIMADA-project/climada_python" alt="GitHub repository preview for CLIMADA" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/CLIMADA-project/climada_python?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/CLIMADA-project/climada_python?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/CLIMADA-project/climada_python?style=flat-square" alt="Repository license" /></p>

**Repository:** [CLIMADA-project/climada_python](https://github.com/CLIMADA-project/climada_python)

**Practical banking use:** Use it to estimate how flood, heat or other physical hazards could affect collateral values and borrower cash flows in a bank portfolio.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-084"></a>
<details>
<summary><strong>#084 · CLIMADA Petals</strong> — An extension package adding specialised hazard and impact modules to CLIMADA.</summary>

<p><a href="https://github.com/CLIMADA-project/climada_petals"><img src="https://opengraph.githubassets.com/1/CLIMADA-project/climada_petals" alt="GitHub repository preview for CLIMADA Petals" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/CLIMADA-project/climada_petals?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/CLIMADA-project/climada_petals?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/CLIMADA-project/climada_petals?style=flat-square" alt="Repository license" /></p>

**Repository:** [CLIMADA-project/climada_petals](https://github.com/CLIMADA-project/climada_petals)

**Practical banking use:** Use it to expand physical-risk scenarios for geographic concentrations in a loan or investment portfolio.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-085"></a>
<details>
<summary><strong>#085 · PACTA Analysis</strong> — The R-based PACTA analysis code for assessing equity and corporate-bond portfolios against climate transition pathways; this repository is archived.</summary>

<p><a href="https://github.com/RMI-PACTA/PACTA_analysis"><img src="https://opengraph.githubassets.com/1/RMI-PACTA/PACTA_analysis" alt="GitHub repository preview for PACTA Analysis" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/RMI-PACTA/PACTA_analysis?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/RMI-PACTA/PACTA_analysis?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/RMI-PACTA/PACTA_analysis?style=flat-square" alt="Repository license" /></p>

**Repository:** [RMI-PACTA/PACTA_analysis](https://github.com/RMI-PACTA/PACTA_analysis)

**Practical banking use:** Use it as a research reference for portfolio alignment analysis. Data licensing and the archived status limit direct reuse.

**Editorial status:** Archived

</details>

<a id="project-086"></a>
<details>
<summary><strong>#086 · OS-Climate physrisk</strong> — An open-source engine for bottom-up physical climate-risk assessment of individual assets and operations.</summary>

<p><a href="https://github.com/os-climate/physrisk"><img src="https://opengraph.githubassets.com/1/os-climate/physrisk" alt="GitHub repository preview for OS-Climate physrisk" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/os-climate/physrisk?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/os-climate/physrisk?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/os-climate/physrisk?style=flat-square" alt="Repository license" /></p>

**Repository:** [os-climate/physrisk](https://github.com/os-climate/physrisk)

**Practical banking use:** Map borrower sites, collateral and financed assets to climate hazards and vulnerability models, then translate physical impacts into financial-risk analysis.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-130"></a>
<details>
<summary><strong>#130 · OS-Climate physical-risk financial valuation</strong> — A companion project exploring the financial valuation of physical climate risk.</summary>

<p><a href="https://github.com/os-climate/osc-physrisk-financial"><img src="https://opengraph.githubassets.com/1/os-climate/osc-physrisk-financial" alt="GitHub repository preview for OS-Climate physical-risk financial valuation" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/os-climate/osc-physrisk-financial?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/os-climate/osc-physrisk-financial?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/os-climate/osc-physrisk-financial?style=flat-square" alt="Repository license" /></p>

**Repository:** [os-climate/osc-physrisk-financial](https://github.com/os-climate/osc-physrisk-financial)

**Practical banking use:** Use as a research and engineering reference for translating physical climate hazard and vulnerability outputs into financial valuation. Check model assumptions and current project status.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-131"></a>
<details>
<summary><strong>#131 · OS-Climate hazard</strong> — Open-source tooling for onboarding, creating and transforming climate hazard models.</summary>

<p><a href="https://github.com/os-climate/hazard"><img src="https://opengraph.githubassets.com/1/os-climate/hazard" alt="GitHub repository preview for OS-Climate hazard" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/os-climate/hazard?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/os-climate/hazard?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/os-climate/hazard?style=flat-square" alt="Repository license" /></p>

**Repository:** [os-climate/hazard](https://github.com/os-climate/hazard)

**Practical banking use:** Explore hazard-data processing and model pipelines that can support asset-level climate-risk assessment; validate source coverage and scientific assumptions.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-132"></a>
<details>
<summary><strong>#132 · OS-Climate physrisk API</strong> — An API project for exposing physical climate-risk calculations as a service.</summary>

<p><a href="https://github.com/os-climate/physrisk-api"><img src="https://opengraph.githubassets.com/1/os-climate/physrisk-api" alt="GitHub repository preview for OS-Climate physrisk API" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/os-climate/physrisk-api?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/os-climate/physrisk-api?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/os-climate/physrisk-api?style=flat-square" alt="Repository license" /></p>

**Repository:** [os-climate/physrisk-api](https://github.com/os-climate/physrisk-api)

**Practical banking use:** Use as an architectural reference for integrating physical climate-risk calculations into a bank's risk-data platform; assess deployment maturity and controls.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-133"></a>
<details>
<summary><strong>#133 · SBTi Finance Tool</strong> — A Python toolkit for assessing temperature alignment of financial-institution targets and investment or lending portfolios; methodology version must be checked.</summary>

<p><a href="https://github.com/ScienceBasedTargets/SBTi-finance-tool"><img src="https://opengraph.githubassets.com/1/ScienceBasedTargets/SBTi-finance-tool" alt="GitHub repository preview for SBTi Finance Tool" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/ScienceBasedTargets/SBTi-finance-tool?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/ScienceBasedTargets/SBTi-finance-tool?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/ScienceBasedTargets/SBTi-finance-tool?style=flat-square" alt="Repository license" /></p>

**Repository:** [ScienceBasedTargets/SBTi-finance-tool](https://github.com/ScienceBasedTargets/SBTi-finance-tool)

**Practical banking use:** Use as a research implementation for portfolio temperature-rating and target-alignment analysis, while checking the methodology version and current SBTi rules.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-134"></a>
<details>
<summary><strong>#134 · Equinox Sustainable Finance Platform</strong> — An open-source platform for sustainable project-finance and portfolio-risk management, including geospatial, GHG and Equator Principles concepts.</summary>

<p><a href="https://github.com/open-risk/equinox"><img src="https://opengraph.githubassets.com/1/open-risk/equinox" alt="GitHub repository preview for Equinox Sustainable Finance Platform" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/open-risk/equinox?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/open-risk/equinox?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/open-risk/equinox?style=flat-square" alt="Repository license" /></p>

**Repository:** [open-risk/equinox](https://github.com/open-risk/equinox)

**Practical banking use:** Study project-level data schemas, geospatial features, environmental and social risk workflows and portfolio reporting. Project documentation warns that it is not production-ready.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-135"></a>
<details>
<summary><strong>#135 · PyPSA</strong> — An open-source framework for optimisation and simulation of electricity and integrated energy systems.</summary>

<p><a href="https://github.com/PyPSA/PyPSA"><img src="https://opengraph.githubassets.com/1/PyPSA/PyPSA" alt="GitHub repository preview for PyPSA" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/PyPSA/PyPSA?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/PyPSA/PyPSA?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/PyPSA/PyPSA?style=flat-square" alt="Repository license" /></p>

**Repository:** [PyPSA/PyPSA](https://github.com/PyPSA/PyPSA)

**Practical banking use:** Use energy-system pathways and infrastructure investment scenarios to inform bank analysis of power, renewables, storage, grids and transition-finance pipelines.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-136"></a>
<details>
<summary><strong>#136 · pyam IAMC</strong> — A Python package for analysis and visualisation of integrated-assessment and energy-climate scenarios.</summary>

<p><a href="https://github.com/IAMconsortium/pyam"><img src="https://opengraph.githubassets.com/1/IAMconsortium/pyam" alt="GitHub repository preview for pyam IAMC" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/IAMconsortium/pyam?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/IAMconsortium/pyam?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/IAMconsortium/pyam?style=flat-square" alt="Repository license" /></p>

**Repository:** [IAMconsortium/pyam](https://github.com/IAMconsortium/pyam)

**Practical banking use:** Inspect and compare scenario datasets, sector pathways and model outputs used in transition-risk and portfolio-alignment analysis.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-137"></a>
<details>
<summary><strong>#137 · Green Metrics Tool</strong> — Measures energy use and carbon emissions of software workloads across development and operations; AGPL-3.0-or-later with commercial licensing options stated upstream.</summary>

<p><a href="https://github.com/green-coding-solutions/green-metrics-tool"><img src="https://opengraph.githubassets.com/1/green-coding-solutions/green-metrics-tool" alt="GitHub repository preview for Green Metrics Tool" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/green-coding-solutions/green-metrics-tool?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/green-coding-solutions/green-metrics-tool?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/green-coding-solutions/green-metrics-tool?style=flat-square" alt="Repository license" /></p>

**Repository:** [green-coding-solutions/green-metrics-tool](https://github.com/green-coding-solutions/green-metrics-tool)

**Practical banking use:** Measure the operational footprint of banking applications, batch jobs, cloud workloads and AI pipelines. Review AGPL obligations, commercial terms and measurement boundaries.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-138"></a>
<details>
<summary><strong>#138 · Open Climate Investing</strong> — A research-oriented application and data project for climate-aware investment and portfolio analysis; activity and data freshness should be checked.</summary>

<p><a href="https://github.com/opentaps/open-climate-investing"><img src="https://opengraph.githubassets.com/1/opentaps/open-climate-investing" alt="GitHub repository preview for Open Climate Investing" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/opentaps/open-climate-investing?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/opentaps/open-climate-investing?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/opentaps/open-climate-investing?style=flat-square" alt="Repository license" /></p>

**Repository:** [opentaps/open-climate-investing](https://github.com/opentaps/open-climate-investing)

**Practical banking use:** Explore carbon-risk factors, portfolio optimisation and climate-aware investment research. Do not treat historical research outputs as a current production signal.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-139"></a>
<details>
<summary><strong>#139 · Awesome Sustainable Finance</strong> — A curated directory of sustainable-finance software, open data, climate-finance models and research resources.</summary>

<p><a href="https://github.com/open-risk/awesome-sustainable-finance"><img src="https://opengraph.githubassets.com/1/open-risk/awesome-sustainable-finance" alt="GitHub repository preview for Awesome Sustainable Finance" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/open-risk/awesome-sustainable-finance?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/open-risk/awesome-sustainable-finance?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/open-risk/awesome-sustainable-finance?style=flat-square" alt="Repository license" /></p>

**Repository:** [open-risk/awesome-sustainable-finance](https://github.com/open-risk/awesome-sustainable-finance)

**Practical banking use:** Use as a discovery index for additional software and datasets, then verify each upstream project, licence, maintenance status and data rights independently.

**Editorial status:** GitHub topic directory; not a software project

</details>

<a id="project-140"></a>
<details>
<summary><strong>#140 · Cloud Energy</strong> — An open-source model estimating cloud-server power consumption from workload and infrastructure characteristics.</summary>

<p><a href="https://github.com/green-coding-solutions/cloud-energy"><img src="https://opengraph.githubassets.com/1/green-coding-solutions/cloud-energy" alt="GitHub repository preview for Cloud Energy" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/green-coding-solutions/cloud-energy?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/green-coding-solutions/cloud-energy?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/green-coding-solutions/cloud-energy?style=flat-square" alt="Repository license" /></p>

**Repository:** [green-coding-solutions/cloud-energy](https://github.com/green-coding-solutions/cloud-energy)

**Practical banking use:** Use as an exploratory input for estimating data-centre and cloud energy demand; validate its assumptions against measured bank infrastructure.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<!-- OPEN_SOURCE_PROJECTS:END -->


---

## 23. Financial Inclusion and Development Finance

**Field guide:** [Financial Inclusion and Development Finance](https://saeedvarvaee.github.io/awesome-banking/en/knowledge/financial-inclusion/) · [Full implementation and reference handbook](FINANCIAL_INCLUSION_DEVELOPMENT_FINANCE.md)

Financial inclusion is the effective, affordable and responsible use of suitable financial services by households and firms. It is not measured by account openings alone. This domain connects retail and community banking, digital public infrastructure, microfinance, MSME finance, development banks, guarantees, blended finance, social finance, impact measurement and consumer protection.

### Core Topics

- **Foundations and measurement:** access, usage, quality, outcomes, financial health, resilience, exclusion, underserved populations, supply-side and demand-side barriers, sex-disaggregated and geographic indicators.
- **Inclusive banking:** basic and low-cost accounts, savings, payments, cash-in/cash-out, agent and correspondent banking, postal banking, community banking, cooperative and mutual institutions.
- **Digital financial inclusion:** mobile money, wallets, instant payments, interoperability, digital identity, e-KYC, consent-based data sharing, open finance, digital public infrastructure and assisted digital channels.
- **Microfinance and community finance:** microcredit, microsavings, microinsurance, group lending, solidarity lending, village savings groups, credit unions, cooperatives, responsible collections and client protection.
- **MSME and productive finance:** microenterprise and SME lending, working capital, cash-flow underwriting, purchase-order finance, factoring, leasing, supply-chain finance, movable collateral and credit guarantees.
- **Inclusive segments:** women, youth, rural households, farmers, informal workers, migrants, refugees, older people, people with disabilities, low-income households and thin-file or new-to-credit customers.
- **Development finance:** national development banks, multilateral development banks, development finance institutions, public development banks, export-credit agencies, local-currency finance, concessional capital and project preparation.
- **Risk-sharing and capital mobilisation:** guarantees, first-loss capital, subordinated debt, technical assistance, blended finance, co-investment, syndication, securitisation and catalytic capital.
- **Social and Islamic finance:** zakat, waqf, qard hasan, sadaqah, social sukuk, social impact bonds and links between social protection and formal financial services.
- **Inclusive insurance and resilience:** microinsurance, agricultural and livestock insurance, parametric cover, catastrophe risk pools, climate adaptation finance and emergency savings.
- **Consumer outcomes:** affordability, suitability, transparency, privacy, fair treatment, complaints, redress, fraud prevention, over-indebtedness and responsible digital credit.
- **Impact and accountability:** theory of change, additionality, financial health, client outcomes, gender outcomes, jobs, income, resilience, portfolio quality and cost-effectiveness.

### Global Institutions and Networks

- [World Bank — Financial Inclusion](https://www.worldbank.org/en/topic/financialinclusion) — country diagnostics, policy support, financial access and inclusion research.
- [Global Findex](https://www.worldbank.org/en/publication/globalfindex) — household-level evidence on account ownership, payments, savings, borrowing and financial resilience.
- [CGAP](https://www.cgap.org/) — research and practical guidance on inclusive finance, digital finance, microfinance and customer outcomes.
- [Alliance for Financial Inclusion (AFI)](https://www.afi-global.org/) — network of financial policymakers and regulators; includes the Maya Declaration.
- [G20 Global Partnership for Financial Inclusion](https://www.gpfi.org/) — G20 coordination and policy work on inclusive finance.
- [International Finance Corporation (IFC)](https://www.ifc.org/) — private-sector development, MSME finance and investment mobilisation.
- [UN Capital Development Fund (UNCDF)](https://www.uncdf.org/) — local development finance, digital economies and inclusive investment.
- [UNDP](https://www.undp.org/) — inclusive development, livelihoods and public-sector innovation.
- [IFAD](https://www.ifad.org/) — rural finance, smallholder agriculture and rural development.
- [Women's World Banking](https://www.womensworldbanking.org/) — financial inclusion and market access for women.
- [Center for Financial Inclusion](https://www.centerforfinancialinclusion.org/) — research on responsible and inclusive financial systems.
- [SME Finance Forum](https://www.smefinanceforum.org/) — knowledge, data and networks focused on MSME finance.
- [Better Than Cash Alliance](https://www.betterthancash.org/) — responsible digitisation of payments.
- [GSMA Mobile Money](https://www.gsma.com/mobilemoney/) — mobile money industry research, data and policy.
- [Microfinance Gateway](https://www.microfinancegateway.org/) — practitioner knowledge and research archive.

### Development Finance Institutions and Capital Providers

- [World Bank Group](https://www.worldbank.org/) and [International Development Association (IDA)](https://ida.worldbank.org/) — sovereign and concessional development finance.
- [International Finance Corporation (IFC)](https://www.ifc.org/) — private-sector investment and advisory services.
- [Multilateral Investment Guarantee Agency (MIGA)](https://www.miga.org/) — political-risk insurance and credit enhancement.
- [European Bank for Reconstruction and Development (EBRD)](https://www.ebrd.com/) — transition finance, SME programmes and financial-sector investment.
- [European Investment Bank (EIB)](https://www.eib.org/) and [European Investment Fund (EIF)](https://www.eif.org/) — lending, guarantees and SME risk-sharing in their eligible markets.
- [Asian Development Bank (ADB)](https://www.adb.org/) — development lending, guarantees and trade-finance programmes in Asia and the Pacific.
- [African Development Bank (AfDB)](https://www.afdb.org/) — African development finance and financial-sector programmes.
- [Inter-American Development Bank (IDB)](https://www.iadb.org/) and [IDB Invest](https://idbinvest.org/) — public and private-sector development finance in Latin America and the Caribbean.
- [Islamic Development Bank (IsDB)](https://www.isdb.org/) — Shariah-compliant development finance and technical cooperation.
- [FMO](https://www.fmo.nl/), [British International Investment](https://www.bii.co.uk/), [Proparco](https://www.proparco.fr/) and [DEG](https://www.deginvest.de/) — bilateral development finance institutions.
- [U.S. International Development Finance Corporation](https://www.dfc.gov/) and [FinDev Canada](https://www.findevcanada.ca/) — development-oriented investment, guarantees and mobilisation.
- [Green Climate Fund](https://www.greenclimate.fund/), [Climate Investment Funds](https://www.cif.org/) and [Global Environment Facility](https://www.thegef.org/) — climate and environmental finance, including inclusive adaptation.

### Data, Research and Measurement

- [Global Findex Database](https://www.worldbank.org/en/publication/globalfindex) — demand-side inclusion indicators and microdata.
- [IMF Financial Access Survey](https://data.imf.org/en/datasets/IMF.STA:FAS) — supply-side indicators on access points, accounts, deposits and loans.
- [World Bank Enterprise Surveys](https://www.enterprisesurveys.org/) — firm-level evidence on access to finance and business constraints.
- [World Bank Remittance Prices Worldwide](https://remittanceprices.worldbank.org/) — cost of sending remittances across corridors.
- [World Bank DataBank](https://databank.worldbank.org/) — development and financial-sector indicators.
- [OECD Data Explorer](https://data-explorer.oecd.org/) — development finance, aid and policy statistics.
- [GSMA Mobile Money](https://www.gsma.com/mobilemoney/) — mobile money adoption and ecosystem research.
- [GIIN IRIS+](https://iris.thegiin.org/) — impact measurement and management metrics.
- [Impact Frontiers](https://impactfrontiers.org/) — impact measurement norms and practice.
- [Convergence](https://www.convergence.finance/) — blended-finance market data, case studies and research.
- [OECD Blended Finance](https://www.oecd.org/en/topics/sub-issues/blended-finance.html) — principles and policy guidance.
- [CERISE+SPTF](https://cerise-sptf.org/) — Universal Standards for Social and Environmental Performance Management and client protection.

### Technology and Open-Source Projects

- [Mojaloop](https://github.com/mojaloop/mojaloop) — interoperable instant-payment infrastructure.
- [Apache Fineract](https://github.com/apache/fineract) — core-banking platform supporting savings, loans, accounting and APIs.
- [Mifos X](https://github.com/openMF/mifos-x) — digital financial-services ecosystem built around Fineract.
- [Mifos Web App](https://github.com/openMF/web-app) — staff-facing client, savings and loan operations.
- [Mifos Mobile](https://github.com/openMF/mifos-mobile) — customer-facing mobile banking journeys.
- [Apache Fineract Backoffice UI](https://github.com/apache/fineract-backoffice-ui) — operational interface for Fineract deployments.

These entries are cross-references to the maintained [open-source project catalogue](https://github.com/saeedvarvaee/awesome-banking/blob/main/src/data/open-source-projects.json). A public repository is not automatically production-ready, secure, licensed for every use or compliant with local banking rules.

### Regulation, Standards and Consumer Protection

- [G20/OECD High-Level Principles on Financial Consumer Protection](https://www.oecd.org/finance/financial-consumer-protection.htm) — policy principles for fair treatment, disclosure, conduct and redress.
- [FATF Guidance on AML/CFT Measures and Financial Inclusion](https://www.fatf-gafi.org/) — risk-based controls and proportionate customer due diligence; consult the current official edition.
- [World Bank — Payment Aspects of Financial Inclusion (PAFI)](https://www.worldbank.org/en/topic/financialinclusion) — payment-system design and inclusion policy.
- [CPMI](https://www.bis.org/committees/cpmi/overview) — payment and market-infrastructure standards and policy analysis.
- [Basel Committee](https://www.bis.org/bcbs/) — prudential standards relevant to banks serving underserved segments.
- [IFC Performance Standards](https://www.ifc.org/en/insights-reports/2012/ifc-performance-standards) — environmental and social risk management for relevant IFC-financed activities.
- [UN Principles for Responsible Digital Payments](https://www.betterthancash.org/) — responsible digitisation and consumer outcomes.

**Legal interpretation:** international principles, model laws, voluntary standards and programme eligibility rules are not interchangeable. The applicable national law, regulator rulebook, licence perimeter, data-protection regime, consumer-credit law, AML/CFT obligations, insolvency rules and payment-system rules must be checked for each jurisdiction and product. The directory is a research starting point, not legal advice.

### Selected Books and Research

- **Portfolios of the Poor** — Daryl Collins, Jonathan Morduch, Stuart Rutherford and Orlanda Ruthven. Household cash-flow management and informal financial tools.
- **The Economics of Microfinance** — Beatriz Armendáriz and Jonathan Morduch. Economic foundations and institutional design of microfinance.
- **The New Microfinance Handbook** — Joanna Ledgerwood, Julie Earne and Candace Nelson, editors. Practitioner reference on inclusive financial services.
- **The Poor and Their Money** — Stuart Rutherford. Household financial management and small-value financial services.
- **Poor Economics** — Abhijit V. Banerjee and Esther Duflo. Evidence-based analysis of poverty and development interventions.
- **Development as Freedom** — Amartya Sen. Capabilities and substantive economic freedom.
- **Banker to the Poor** — Muhammad Yunus. Grameen Bank and the microcredit movement; read alongside critical empirical research.
- **Microfinance and Its Discontents** — Milford Bateman. Critical examination of microfinance claims and development outcomes.
- **The Blue Sweater** — Jacqueline Novogratz. Social investment and institution-building.
- **The Lean Impact** — Ann Mei Chang. Iterative design and measurement for social-impact ventures.

Use publisher or library records to confirm edition, publication details and legitimate access. A book's advocacy position should not be treated as settled causal evidence.

### Practical Analysis and Implementation

1. Build a country inclusion diagnostic using Global Findex, IMF FAS, regulator data and household/enterprise surveys. Record denominators, survey year and supply-versus-demand measurement.
2. Map a low-cost account journey from eligibility and onboarding through funding, recurring use, cash-out, complaints and account dormancy.
3. Model a microfinance or SME loan using effective annual cost, expected loss, operating cost, funding cost, capital consumption and affordability.
4. Compare agent banking, branches, mobile money and instant-payment access using geographic coverage, transaction reliability, cash availability and cost-to-serve.
5. Evaluate a credit-guarantee programme by additional lending, eligible borrowers, guarantee coverage, claims, recoveries, fiscal exposure and deadweight.
6. Build a blended-finance waterfall and identify concessionality, subsidy rationale, private-capital mobilisation, additionality and exit conditions.
7. Design an impact framework with a theory of change, baseline, target population, outcome indicators, disaggregation and a credible evaluation strategy.
8. Conduct a consumer-protection review of digital credit, including pricing disclosure, affordability, automated decisions, data permissions, collections and redress.

### Analytical Guardrails

- Distinguish access, active usage, quality, welfare outcomes and resilience.
- Report unique people and active accounts separately; do not equate registrations with inclusion.
- Disaggregate by gender, income, age, disability, rurality, firm size and other relevant characteristics where lawful and statistically sound.
- Assess affordability using total cost, not headline interest rates alone.
- Measure responsible lending and over-indebtedness alongside credit growth.
- Treat alternative data and AI scoring as sources of model, privacy, proxy-discrimination and contestability risk.
- Separate a pilot, announced programme, deployed infrastructure and independently evaluated impact.
- Distinguish financial return, development outcome, additionality and private capital mobilised.
- Report negative outcomes, exclusions, complaints and unintended consequences, not only beneficiaries reached.

### Related Knowledge Domains

[03. Commercial and Retail Banking](#03-commercial-and-retail-banking) · [07. Banking Regulation and Supervision](#07-banking-regulation-and-supervision) · [08. Banking Risk Management](#08-banking-risk-management) · [11. Payments and Financial Infrastructure](#11-payments-and-financial-infrastructure) · [12. Digital Banking and Neobanks](#12-digital-banking-and-neobanks) · [13. FinTech Ecosystem](#13-fintech-ecosystem) · [14. Open Banking and Open Finance](#14-open-banking-and-open-finance) · [16. Artificial Intelligence in Banking](#16-artificial-intelligence-in-banking) · [17. Banking Data and Analytics](#17-banking-data-and-analytics) · [19. AML, KYC and Financial Crime](#19-aml-kyc-and-financial-crime) · [22. Sustainable and Green Finance](#22-sustainable-and-green-finance)

<!-- OPEN_SOURCE_PROJECTS:START -->

### Related project cross-references

- [#038 · Mojaloop](#project-038)
- [#039 · Apache Fineract](#project-039)
- [#040 · Mifos X](#project-040)
- [#101 · Apache Fineract](#project-101)
- [#102 · Mifos X Web App](#project-102)
- [#103 · Mifos Mobile Banking App](#project-103)
- [#105 · Mifos Community App (Deprecated)](#project-105)

<!-- OPEN_SOURCE_PROJECTS:END -->

## 24. Banking Research and Publications

A global research directory for banking, monetary economics, financial institutions, financial stability, regulation, payments, FinTech and development finance. It connects academic discovery, peer-reviewed journals, working papers, central-bank research, policy institutions, books, libraries, research tools and expert profiles.

**Full research handbook:** [Banking Research and Publications](BANKING_RESEARCH_PUBLICATIONS.md)

### International Research Institutions

- [Bank for International Settlements (BIS)](https://www.bis.org/) — central-bank cooperation, banking research, monetary and financial stability.
- [BIS Publications](https://www.bis.org/publications/) and [BIS research portal](https://www.bis.org/research/index.htm) — global working papers and central-bank research series.
- [International Monetary Fund](https://www.imf.org/) — [Publications](https://www.imf.org/en/Publications), [Working Papers](https://www.imf.org/en/Publications/WP), country reports and financial-sector research.
- [World Bank Research](https://www.worldbank.org/en/research) — [Policy Research Working Papers](https://www.worldbank.org/en/research/brief/policy-research-working-papers) and [Open Knowledge Repository](https://openknowledge.worldbank.org/).
- [Financial Stability Board](https://www.fsb.org/) — systemic risk, NBFI, resolution and financial innovation.
- [OECD](https://www.oecd.org/finance/) and [OECD iLibrary](https://www.oecd-ilibrary.org/).
- [European Banking Authority](https://www.eba.europa.eu/).
- [European Investment Bank](https://www.eib.org/en/publications).
- [Asian Development Bank](https://www.adb.org/publications).
- [EBRD Economic Research](https://www.ebrd.com/what-we-do/economic-research-and-data.html).
- [IsDB Institute](https://isdbinstitute.org/) — Islamic economics, finance and development.

### Central Bank Research and Publications

- [Federal Reserve Research](https://www.federalreserve.gov/econres.htm) and [FRED](https://fred.stlouisfed.org/).
- [European Central Bank Research](https://www.ecb.europa.eu/pub/research/html/index.en.html) and [ECB Data Portal](https://data.ecb.europa.eu/).
- [Bank of England Research](https://www.bankofengland.co.uk/research).
- [Bank of Canada Research](https://www.bankofcanada.ca/research/).
- [Deutsche Bundesbank Research](https://www.bundesbank.de/en/publications/research).
- [Banque de France](https://www.banque-france.fr/en/publications-and-statistics/publications).
- [Banca d'Italia](https://www.bancaditalia.it/pubblicazioni/index.html).
- [Bank of Japan Research](https://www.boj.or.jp/en/research/).
- [Reserve Bank of India](https://www.rbi.org.in/) and [Database on Indian Economy](https://data.rbi.org.in/).
- [Reserve Bank of Australia](https://www.rba.gov.au/publications/rdp/) and [Statistical Tables](https://www.rba.gov.au/statistics/tables/).
- [Monetary Authority of Singapore](https://www.mas.gov.sg/publications).
- [Bank of Korea](https://www.bok.or.kr/eng/main/contents.do?menuNo=400197) and [ECOS](https://ecos.bok.or.kr/).
- [Central Bank of Brazil](https://www.bcb.gov.br/en/publications).
- [Central Bank of Türkiye](https://www.tcmb.gov.tr/).

### Academic Search Engines and Working-Paper Repositories

- [Google Scholar](https://scholar.google.com/) · [OpenAlex](https://openalex.org/) · [Semantic Scholar](https://www.semanticscholar.org/).
- [Crossref](https://search.crossref.org/) · [Dimensions](https://www.dimensions.ai/) · [The Lens](https://www.lens.org/).
- [RePEc](https://repec.org/) · [IDEAS](https://ideas.repec.org/) · [EconPapers](https://econpapers.repec.org/) · [NEP](https://nep.repec.org/).
- [SSRN](https://www.ssrn.com/) · [NBER Working Papers](https://www.nber.org/papers) · [CEPR](https://cepr.org/publications).
- [CORE](https://core.ac.uk/) · [BASE](https://www.base-search.net/) · [OpenAIRE](https://explore.openaire.eu/).
- [DOAJ](https://doaj.org/) · [Unpaywall](https://unpaywall.org/) · [Open Access Button](https://openaccessbutton.org/).

### Important Academic Journals

**Banking and intermediation**
- [Journal of Banking & Finance](https://www.sciencedirect.com/journal/journal-of-banking-and-finance)
- [Journal of Financial Intermediation](https://www.sciencedirect.com/journal/journal-of-financial-intermediation)
- [Journal of Financial Stability](https://www.sciencedirect.com/journal/journal-of-financial-stability)
- [Journal of Financial Services Research](https://link.springer.com/journal/10693)
- [Journal of Money, Credit and Banking](https://onlinelibrary.wiley.com/journal/15384616)
- [International Journal of Central Banking](https://www.ijcb.org/)

**Finance and monetary economics**
- [Journal of Finance](https://onlinelibrary.wiley.com/journal/15406261)
- [Journal of Financial Economics](https://www.sciencedirect.com/journal/journal-of-financial-economics)
- [Review of Financial Studies](https://academic.oup.com/rfs)
- [Review of Finance](https://academic.oup.com/rof)
- [Journal of Monetary Economics](https://www.sciencedirect.com/journal/journal-of-monetary-economics)
- [Journal of International Money and Finance](https://www.sciencedirect.com/journal/journal-of-international-money-and-finance)

**Regulation, risk and digital finance**
- [Journal of Financial Regulation](https://academic.oup.com/jfr)
- [Journal of Risk and Insurance](https://onlinelibrary.wiley.com/journal/15396975)
- [Financial Innovation](https://jfin-swufe.springeropen.com/)
- [Journal of Payments Strategy & Systems](https://www.henrystewartpublications.com/jpss)
- [Journal of Digital Banking](https://www.henrystewartpublications.com/jdb)

### Research Centres and Think Tanks

- [NBER](https://www.nber.org/) · [CEPR](https://cepr.org/) · [SAFE](https://safe-frankfurt.de/).
- [Yale Program on Financial Stability](https://ypfs.yale.edu/) · [Wharton Financial Institutions Center](https://fic.wharton.upenn.edu/).
- [Cambridge Centre for Alternative Finance](https://www.jbs.cam.ac.uk/faculty-research/centres/alternative-finance/).
- [Oxford Sustainable Finance Group](https://www.smithschool.ox.ac.uk/research/sustainable-finance).
- [ABFER](https://www.abfer.org/) · [Korea Institute of Finance](https://www.kif.re.kr/kif_eng/).
- [Bruegel](https://www.bruegel.org/) · [Peterson Institute](https://www.piie.com/) · [CEPS](https://www.ceps.eu/).

### Iran: Banking Research and Economic Statistics

- [Central Bank of Iran](https://www.cbi.ir/) — official monetary and banking statistics, releases and regulations.
- [Monetary and Banking Research Institute](https://www.mbri.ac.ir/) — specialist research institute associated with the CBI.
- [Journal of Monetary and Banking Research](https://ideas.repec.org/s/mbr/jmbres.html).
- [Journal of Money and Economy](https://jme.mbri.ac.ir/).
- [Iranian Parliament Research Center](https://rc.majlis.ir/).
- [Statistical Center of Iran](https://www.amar.org.ir/).
- [SID](https://sid.ir/) · [Magiran](https://www.magiran.com/) · [Noormags](https://www.noormags.ir/).
- [IranDoc](https://irandoc.ac.ir/) — theses and dissertations.
- [IDEAS/RePEc: Iranian serials](https://ideas.repec.org/i/riran.html).
- [University of Tehran](https://ut.ac.ir/) · [Sharif University](https://www.sharif.ir/) · [Allameh Tabataba'i University](https://atu.ac.ir/) · [Tarbiat Modares University](https://www.modares.ac.ir/).

### Free and Open-Access Books

- [World Bank Open Knowledge Repository](https://openknowledge.worldbank.org/).
- [IMF eLibrary](https://www.elibrary.imf.org/).
- [BIS Publications](https://www.bis.org/publications).
- [DOAB](https://www.doabooks.org/) · [OAPEN](https://www.oapen.org/).
- [Open Textbook Library](https://open.umn.edu/opentextbooks) · [OpenStax](https://openstax.org/).
- [FRASER](https://fraser.stlouisfed.org/) — Federal Reserve historical archive.
- [Project Gutenberg](https://www.gutenberg.org/) · [Internet Archive](https://archive.org/) · [HathiTrust](https://www.hathitrust.org/).
- [Open Library](https://openlibrary.org/) · [WorldCat](https://search.worldcat.org/).

### Academic Publishers and Bookstores

- [Oxford University Press](https://global.oup.com/academic/) · [Cambridge University Press](https://www.cambridge.org/).
- [Princeton University Press](https://press.princeton.edu/) · [MIT Press](https://mitpress.mit.edu/) · [Yale University Press](https://yalebooks.yale.edu/).
- [Edward Elgar](https://www.e-elgar.com/) · [Routledge](https://www.routledge.com/) · [Wiley](https://www.wiley.com/).
- [Springer Nature](https://link.springer.com/) · [Elsevier](https://www.elsevier.com/) · [SAGE](https://us.sagepub.com/).
- [Blackwell's](https://blackwells.co.uk/) · [Bookshop.org](https://bookshop.org/) · [Waterstones](https://www.waterstones.com/) · [AbeBooks](https://www.abebooks.com/).

### Selected Banking and Financial Economics Scholars

Profiles and portraits should be verified through the linked university or institutional page. This is a discovery list, not a ranking.

- [Xavier Freixas](https://www.upf.edu/web/xavier-freixas) — banking theory and financial intermediation.
- [Allen N. Berger](https://www.american.edu/kogod/faculty/aberger.cfm) — bank efficiency, competition and stability.
- [Arnoud W. A. Boot](https://www.uva.nl/en/profile/b/o/a.w.a.boot/a.w.a.boot.html) — bank strategy and financial intermediation.
- [Anjan V. Thakor](https://olin.wustl.edu/EN-US/Faculty-Research/Faculty/Pages/FacultyDetail.aspx?username=thakor) — banking and financial institutions.
- [Thorsten Beck](https://www.thorstenbeck.com/) — banking, development and financial inclusion.
- [Claudio Borio](https://www.bis.org/author/claudio_borio.htm) — financial cycles and macroprudential policy.
- [Hyun Song Shin](https://www.bis.org/author/hyun_song_shin.htm) — global liquidity and international banking.
- [Michael Woodford](https://www.columbia.edu/~mw2230/) — monetary theory and central banking.
- [Lars E. O. Svensson](https://larseosvensson.se/) — inflation targeting and monetary policy.
- [Markus K. Brunnermeier](https://markus.scholar.princeton.edu/) — financial crises and systemic risk.
- [Gary Gorton](https://som.yale.edu/faculty-research/faculty-directory/gary-b-gorton) — banking panics and shadow banking.
- [Raghuram G. Rajan](https://www.chicagobooth.edu/faculty/directory/r/raghuram-g-rajan) — banking and financial development.
- [Douglas W. Arner](https://www.law.hku.hk/faculty/douglas-w-arner/) — FinTech and financial regulation.
- [Ross P. Buckley](https://www.unsw.edu.au/staff/ross-buckley) — digital finance and regulation.

### Research Tools and Reproducibility

- [Zotero](https://www.zotero.org/) · [JabRef](https://www.jabref.org/) · [Mendeley](https://www.mendeley.com/).
- [Connected Papers](https://www.connectedpapers.com/) · [ResearchRabbit](https://www.researchrabbit.ai/) · [Litmaps](https://www.litmaps.com/).
- [Elicit](https://elicit.com/) · [Consensus](https://consensus.app/) · [Scite](https://scite.ai/).
- [R](https://www.r-project.org/) · [Python](https://www.python.org/) · [Stata](https://www.stata.com/) · [EViews](https://www.eviews.com/) · [Gretl](https://gretl.sourceforge.net/).
- [Jupyter](https://jupyter.org/) · [Quarto](https://quarto.org/) · [OSF](https://osf.io/) · [Zenodo](https://zenodo.org/).

### Research Quality and Access Principles

- Distinguish peer-reviewed articles, working papers, policy reports, institutional data and commentary.
- Verify DOI, version, publication date, methodology, sample and data provenance.
- Do not treat journal metrics, citation counts or social-media reach as proof of individual-paper quality.
- Record units, frequency, revisions, reporting population and consolidation basis for financial datasets.
- Preserve search strategies, inclusion criteria, code and lawful research artefacts.
- Use legal open-access repositories, author manuscripts, libraries and interlibrary loan. This project does not link to unauthorised copies or paywall circumvention services.
- The requested name “SkyHub” could not be verified as a specific academic resource. If Sci-Hub was intended, use the legal open-access alternatives above.

### Full Research Handbook

The complete handbook includes research methods, empirical design, Iran-specific sources, book catalogues, researcher identifiers, academic events, citation standards, reproducibility checklists and applied banking research projects: [docs/BANKING_RESEARCH_PUBLICATIONS.md](BANKING_RESEARCH_PUBLICATIONS.md).

<!-- OPEN_SOURCE_PROJECTS:START -->

### Related project cross-references

- [#004 · Dexter](#project-004)
- [#005 · FinRobot](#project-005)
- [#008 · FinGPT](#project-008)
- [#012 · FinNLP](#project-012)
- [#015 · Agentic Trading Lab](#project-015)
- [#071 · yfinance](#project-071)
- [#082 · VectorBT (quant research cross-reference)](#project-082)
- [#083 · CLIMADA](#project-083)
- [#085 · PACTA Analysis](#project-085)
- [#094 · Awesome AI4Finance](#project-094)
- [#095 · Awesome Open Source Trading](#project-095)
- [#098 · Awesome LLM Finance](#project-098)
- [#133 · SBTi Finance Tool](#project-133)
- [#135 · PyPSA](#project-135)
- [#136 · pyam IAMC](#project-136)
- [#138 · Open Climate Investing](#project-138)
- [#139 · Awesome Sustainable Finance](#project-139)

<!-- OPEN_SOURCE_PROJECTS:END -->


---

## 25. Banking Technology and Software

A technology map of the systems, infrastructure, platforms, standards, vendors and engineering disciplines used to design, operate, secure and modernise banks. This domain covers the full stack from transaction ledgers and core banking to customer channels, payment networks, cloud platforms, data engineering, cyber defence and production operations.

**Full technical handbook:** [Banking Technology and Software](BANKING_TECHNOLOGY_SOFTWARE.md) — architecture, vendors, platforms, standards, open-source infrastructure, procurement, implementation, engineering patterns and practical labs.

> **Selection principle:** classify each product by the workload it performs, the system of record it owns, its integration boundary, deployment model and evidence of production suitability. A vendor catalogue, open-source repository or cloud reference architecture is not proof of regulatory approval or operational fitness.

### Banking technology architecture — the complete stack

1. **Core banking and product engines:** customer and party master, accounts, deposits, lending, limits, collateral, interest and fee accrual, schedules, servicing, collections, general-ledger posting, end-of-day and multi-entity processing.
2. **Ledger, accounting and transaction integrity:** double-entry accounting, sub-ledgers, general ledger, journal and posting rules, chart of accounts, suspense accounts, reversals, idempotency, transaction state machines, balance reservations, reconciliation and audit trails.
3. **Digital engagement and channels:** internet and mobile banking, corporate portals, branch and teller, contact centre, ATM, agent banking, relationship-manager desktop, customer onboarding, authentication, consent, accessibility and omnichannel journey orchestration.
4. **Payments and financial-market connectivity:** domestic and instant payments, ACH, RTGS, card acquiring and issuing, SWIFT, ISO 20022, SEPA, cross-border payments, payment hubs, routing, clearing, settlement, liquidity and reconciliation.
5. **Cards and account access:** card management, issuing, acquiring, authorisation, switching, tokenisation, 3-D Secure, PIN, EMV, ATM/POS, chargebacks, disputes, scheme compliance and PCI DSS scope management.
6. **Lending and credit lifecycle:** loan origination, decision engines, underwriting, pricing, collateral, covenants, disbursement, servicing, arrears, collections, restructuring, credit bureau connectivity and IFRS 9 / CECL data feeds.
7. **Corporate, trade and transaction banking:** cash management, virtual accounts, host-to-host connectivity, liquidity sweeping, trade finance, documentary credits, guarantees, supply-chain finance, receivables, payables and corporate ERP integration.
8. **Treasury, markets and balance-sheet systems:** treasury management systems, dealing, FX, money markets, securities, derivatives, collateral, market data, ALM, FTP, liquidity forecasting, hedge accounting and regulatory capital.
9. **Financial crime, identity and compliance:** KYC, KYB, customer due diligence, beneficial ownership, sanctions, PEP screening, transaction monitoring, case management, fraud detection, device intelligence, identity verification and regulatory reporting.
10. **Risk, finance and regulatory platforms:** credit, market, liquidity and operational risk engines, limits, stress testing, capital calculations, IFRS 9, finance consolidation, XBRL, prudential returns, model governance and supervisory data exchange.
11. **Data, analytics and AI:** operational data stores, enterprise data platforms, lakehouse, warehouse, streaming, CDC, MDM, metadata, lineage, quality, BI, feature stores, model serving, MLOps, GenAI governance and decision intelligence.
12. **Integration and developer platforms:** API management, service mesh, event streaming, message brokers, ESB, workflow, orchestration, file transfer, partner gateways, developer portals, SDKs, sandbox environments and contract testing.
13. **Infrastructure and platform engineering:** mainframe, distributed compute, Linux, virtualisation, containers, Kubernetes, private/public/hybrid cloud, storage, backup, network, DNS, IAM, secrets, HSM, PKI, observability and disaster recovery.
14. **Cybersecurity and operational resilience:** zero trust, secure SDLC, application security, endpoint security, network detection, SIEM, SOAR, vulnerability management, penetration testing, threat intelligence, DDoS, ransomware defence, BCP, crisis management and third-party risk.
15. **IT operations and enterprise architecture:** ITSM, CMDB, asset management, configuration, change and release management, SRE, incident/problem management, capacity, FinOps, architecture governance, vendor management and technology portfolio management.

### Core banking platforms and vendors

**Global enterprise and universal-bank platforms**
- [Temenos Core](https://www.temenos.com/products/core-banking/) — core banking and universal banking capabilities.
- [Oracle Financial Services / FLEXCUBE](https://www.oracle.com/financial-services/) — core banking, digital banking and financial-services applications.
- [Infosys Finacle](https://www.finacle.com/) — core, digital engagement, payments and ecosystem services.
- [TCS BaNCS](https://www.tcs.com/what-we-do/products-platforms/tcs-bancs) — banking, payments, securities and financial-market platforms.
- [FIS](https://www.fisglobal.com/) — banking, payments, processing and financial technology.
- [Fiserv](https://www.fiserv.com/) — account processing, payments, cards and merchant services.
- [Finastra](https://www.finastra.com/) — lending, payments, treasury and banking software portfolio. Verify current product ownership and roadmap at procurement time.
- [SBS](https://www.sbs-software.com/) — banking platforms and digital banking.
- [Intellect Design Arena](https://www.intellectdesign.com/) — retail, corporate, transaction banking and digital platforms.
- [SAP Fioneer](https://www.sapfioneer.com/) — financial-services core, finance and insurance software.
- [Avaloq](https://www.avaloq.com/) and [ERI](https://www.eribancaire.com/) — private banking, wealth and core platforms.
- [Profile Software](https://www.profilesw.com/) — banking, lending, treasury and wealth software.
- [Tietoevry Banking](https://www.tietoevry.com/en/banking/) — financial-services technology and processing.

**Cloud-native, composable and API-first cores**
- [Thought Machine — Vault Core](https://www.thoughtmachine.net/) — programmable cloud-native core.
- [10x Banking](https://www.10xbanking.com/) — cloud-native banking platform.
- [Mambu](https://mambu.com/) — composable SaaS banking and lending platform.
- [Tuum](https://tuum.com/) — modular core banking.
- [Skaleet](https://skaleet.com/) — cloud-native core banking.
- [Ohpen](https://www.ohpen.com/) — cloud-native core for savings, investments and lending.
- [Finxact](https://www.fiserv.com/) — cloud-native core banking within the Fiserv portfolio.
- [Nymbus](https://nymbus.com/) — digital banking and core platform services.
- [SDK.finance](https://sdk.finance/) — financial software platform and ledger-oriented infrastructure.
- [Fimple](https://fimple.co.uk/) — modular core banking and financial-services platform.

**Regional and specialist providers**
- [Jack Henry](https://www.jackhenry.com/) and [Q2](https://www.q2.com/) — US community banking and digital banking technology.
- [Nucleus Software](https://www.nucleussoftware.com/) — lending and transaction banking.
- [Silverlake Axis](https://www.silverlakeaxis.com/) — banking and financial-services technology in Asia.
- [Yusys Technologies](https://www.yusys.com.cn/) and [Sunline](https://www.sunline.com/) — Chinese and regional financial technology ecosystems.
- [Bantotal](https://www.bantotal.com/) — banking software with Latin American presence.
- [Comarch](https://www.comarch.com/finance/) — financial-services and banking platforms.
- [Azentio](https://www.azentio.com/) — banking and financial software.
- [Path Solutions](https://www.path-solutions.com/) — Islamic banking technology.
- [ICSFS](https://www.icsfs.com/) — banking and financial software.
- [CR2](https://www.cr2.com/) — digital banking and card/payment technology.

Vendor names are a discovery list, not a quality ranking. Product portfolios, ownership, cloud regions, supported countries and licensing change. Confirm the exact product, legal entity, version, support lifecycle and local references.

### Digital banking, customer experience and channel software

- [Backbase](https://www.backbase.com/) — engagement banking and digital journeys.
- [Q2](https://www.q2.com/) — digital banking for financial institutions.
- [Alkami](https://www.alkami.com/) — digital banking platform.
- [CR2](https://www.cr2.com/) — digital banking and card services.
- [Temenos Digital](https://www.temenos.com/) — digital engagement capabilities.
- [Oracle Banking Digital Experience](https://www.oracle.com/financial-services/banking/digital-experience/) — digital banking channels.
- [Finacle Digital Engagement](https://www.finacle.com/) — omnichannel digital banking.
- [Comarch Finance](https://www.comarch.com/finance/) — digital financial services.
- [nCino](https://www.ncino.com/) — cloud banking, commercial lending and relationship workflows.
- [Salesforce Financial Services Cloud](https://www.salesforce.com/financial-services/) and [Microsoft Dynamics 365](https://www.microsoft.com/en-us/dynamics-365) — CRM and relationship management platforms.

### Payments, cards and financial messaging

**Payment infrastructure and orchestration**
- [SWIFT](https://www.swift.com/) — secure financial messaging and standards.
- [ACI Worldwide](https://www.aciworldwide.com/) — payment processing and fraud management.
- [Volante Technologies](https://www.volantetech.com/) — payments and ISO 20022 infrastructure.
- [Form3](https://www.form3.tech/) — cloud-native payment technology.
- [Bottomline](https://www.bottomline.com/) — business payments and financial messaging.
- [Finastra Payments](https://www.finastra.com/) — payment hubs and processing.
- [FIS](https://www.fisglobal.com/) and [Fiserv](https://www.fiserv.com/) — payment processing and banking rails.
- [Moov](https://moov.io/) — developer-oriented payment infrastructure.
- [Modern Treasury](https://www.moderntreasury.com/) — payment operations and ledger workflows.
- [Currencycloud](https://www.currencycloud.com/) — cross-border payment infrastructure.

**Card issuing, acquiring and processing**
- [Marqeta](https://www.marqeta.com/), [Thredd](https://www.thredd.com/), [Paymentology](https://paymentology.com/), [i2c](https://www.i2cinc.com/), [Enfuce](https://enfuce.com/), [Adyen](https://www.adyen.com/), [Worldline](https://worldline.com/), [Nexi](https://www.nexigroup.com/) and [Global Payments](https://www.globalpayments.com/).

**Standards and schemes**
- [ISO 20022](https://www.iso20022.org/), [SWIFT Standards](https://www.swift.com/standards), [EMVCo](https://www.emvco.com/), [PCI Security Standards Council](https://www.pcisecuritystandards.org/), [The Clearing House](https://www.theclearinghouse.org/), [EPC](https://www.europeanpaymentscouncil.eu/), [Nachа](https://www.nacha.org/) and [BIS CPMI](https://www.bis.org/committees/cpmi/overview).

### Lending, mortgage, credit and collections technology

- [nCino](https://www.ncino.com/) — commercial lending and loan lifecycle.
- [Provenir](https://www.provenir.com/) — decisioning and risk orchestration.
- [Finastra](https://www.finastra.com/) — lending and mortgage software.
- [Temenos](https://www.temenos.com/) — lending origination and servicing capabilities.
- [Nucleus Software](https://www.nucleussoftware.com/) — lending and transaction banking.
- [TurnKey Lender](https://www.turnkey-lender.com/) — digital lending automation.
- [FICO](https://www.fico.com/) — decision management and credit scoring.
- [Experian](https://www.experian.com/), [Equifax](https://www.equifax.com/) and [TransUnion](https://www.transunion.com/) — credit information and analytics.
- [Newgen](https://newgensoft.com/) — workflow, document and lending process automation.
- [FintechOS](https://www.fintechos.com/) — financial product and process orchestration.

### Treasury, ALM, capital markets and financial risk software

- [Kyriba](https://www.kyriba.com/) — treasury and liquidity management.
- [FIS Treasury](https://www.fisglobal.com/) — treasury, risk and financial markets.
- [ION](https://iongroup.com/) — trading, treasury and capital markets technology.
- [Murex](https://www.murex.com/) — trading, risk and post-trade platform.
- [Calypso](https://www.nasdaq.com/solutions/financial-technology/calypso) — capital markets and risk technology.
- [Numerix](https://www.numerix.com/) — derivatives analytics and risk.
- [Moody's](https://www.moodys.com/) — credit risk, analytics and decision solutions.
- [SAS](https://www.sas.com/en_us/industry/banking.html) — risk, fraud and analytics.
- [Wolters Kluwer](https://www.wolterskluwer.com/) — finance, risk and regulatory reporting.
- [Regnology](https://www.regnology.net/) — regulatory reporting and compliance.
- [QRM](https://www.qrm.com/) — asset-liability management and interest-rate risk.
- [Oracle Financial Services Analytical Applications](https://www.oracle.com/financial-services/) — risk, finance and compliance analytics.

### AML, KYC, identity, fraud and RegTech

- [NICE Actimize](https://www.niceactimize.com/) — financial crime, fraud and compliance.
- [Feedzai](https://www.feedzai.com/) — AI-driven financial crime and fraud prevention.
- [Nasdaq Verafin](https://www.nasdaq.com/solutions/financial-crime-management) — financial crime management.
- [ComplyAdvantage](https://complyadvantage.com/) — sanctions, adverse media and AML intelligence.
- [LSEG World-Check](https://www.lseg.com/en/risk-intelligence/screening-solutions) — risk intelligence and screening.
- [LexisNexis Risk Solutions](https://risk.lexisnexis.com/) — identity, fraud and risk data.
- [Fenergo](https://www.fenergo.com/) — client lifecycle management and KYC.
- [SAS AML](https://www.sas.com/en_us/industry/banking.html) — AML analytics and monitoring.
- [Quantexa](https://www.quantexa.com/) — entity resolution and contextual intelligence.
- [Onfido](https://onfido.com/), [Jumio](https://www.jumio.com/) and [Sumsub](https://sumsub.com/) — digital identity verification.
- [Hawk](https://hawk.ai/) and [Salv](https://salv.com/) — financial crime technology.

### Data platforms, databases, streaming and analytics

**Relational, distributed and analytical databases**
- [PostgreSQL](https://www.postgresql.org/), [Oracle Database](https://www.oracle.com/database/), [Microsoft SQL Server](https://www.microsoft.com/en-us/sql-server), [MySQL](https://www.mysql.com/), [MariaDB](https://mariadb.org/), [IBM Db2](https://www.ibm.com/products/db2), [MongoDB](https://www.mongodb.com/), [CockroachDB](https://www.cockroachlabs.com/), [YugabyteDB](https://www.yugabyte.com/), [Redis](https://redis.io/), [Cassandra](https://cassandra.apache.org/), [ClickHouse](https://clickhouse.com/) and [Snowflake](https://www.snowflake.com/).
- [Databricks](https://www.databricks.com/), [Google BigQuery](https://cloud.google.com/bigquery), [Amazon Redshift](https://aws.amazon.com/redshift/), [Microsoft Fabric](https://www.microsoft.com/en-us/microsoft-fabric) and [Teradata](https://www.teradata.com/).

**Data integration and streaming**
- [Apache Kafka](https://kafka.apache.org/), [Apache Pulsar](https://pulsar.apache.org/), [Redpanda](https://redpanda.com/), [RabbitMQ](https://www.rabbitmq.com/), [Apache Flink](https://flink.apache.org/), [Apache Spark](https://spark.apache.org/), [Debezium](https://debezium.io/), [Airbyte](https://airbyte.com/), [Fivetran](https://www.fivetran.com/), [dbt](https://www.getdbt.com/), [Airflow](https://airflow.apache.org/) and [Dagster](https://dagster.io/).

**BI, observability and data quality**
- [Power BI](https://powerbi.microsoft.com/), [Tableau](https://www.tableau.com/), [Looker](https://cloud.google.com/looker), [Apache Superset](https://superset.apache.org/), [Metabase](https://www.metabase.com/), [Great Expectations](https://greatexpectations.io/), [Soda](https://www.soda.io/), [OpenMetadata](https://open-metadata.org/) and [DataHub](https://datahubproject.io/).

### Cloud, infrastructure and platform engineering

**Cloud and financial-services infrastructure**
- [AWS Financial Services](https://aws.amazon.com/financial-services/), [Microsoft Cloud for Financial Services](https://www.microsoft.com/en-us/industry/financial-services), [Google Cloud Financial Services](https://cloud.google.com/solutions/financial-services) and [IBM Cloud](https://www.ibm.com/cloud).
- [Oracle Cloud Infrastructure](https://www.oracle.com/cloud/), [Red Hat](https://www.redhat.com/), [VMware](https://www.vmware.com/), [Nutanix](https://www.nutanix.com/) and [OpenStack](https://www.openstack.org/).

**Compute, containers and orchestration**
- Linux, Unix, IBM z/OS and mainframe environments.
- [Docker](https://www.docker.com/), [Kubernetes](https://kubernetes.io/), [OpenShift](https://www.redhat.com/en/technologies/cloud-computing/openshift), [Helm](https://helm.sh/), [Istio](https://istio.io/) and [Linkerd](https://linkerd.io/).
- Infrastructure as Code: [Terraform](https://developer.hashicorp.com/terraform), [OpenTofu](https://opentofu.org/), [Ansible](https://www.ansible.com/) and [Pulumi](https://www.pulumi.com/).
- CI/CD: [GitHub Actions](https://github.com/features/actions), [GitLab CI](https://about.gitlab.com/), [Jenkins](https://www.jenkins.io/), [Argo CD](https://argo-cd.readthedocs.io/) and [Tekton](https://tekton.dev/).

**Network, storage and enterprise compute**
- [Cisco](https://www.cisco.com/), [Juniper](https://www.juniper.net/), [Arista](https://www.arista.com/), [F5](https://www.f5.com/), [Cloudflare](https://www.cloudflare.com/), [Akamai](https://www.akamai.com/), [NetApp](https://www.netapp.com/), [Dell Technologies](https://www.dell.com/), [HPE](https://www.hpe.com/) and [Pure Storage](https://www.purestorage.com/).

### Cybersecurity, identity, cryptography and resilience

- **Identity and privileged access:** [Microsoft Entra](https://www.microsoft.com/en-us/security/business/identity-access/microsoft-entra-id), [Okta](https://www.okta.com/), [Keycloak](https://www.keycloak.org/), [CyberArk](https://www.cyberark.com/), [BeyondTrust](https://www.beyondtrust.com/) and [SailPoint](https://www.sailpoint.com/).
- **Secrets, keys and hardware security:** [HashiCorp Vault](https://www.hashicorp.com/products/vault), [Thales](https://cpl.thalesgroup.com/), [Utimaco](https://utimaco.com/), [Entrust](https://www.entrust.com/) and cloud HSM/KMS services.
- **Endpoint, network and cloud defence:** [CrowdStrike](https://www.crowdstrike.com/), [Palo Alto Networks](https://www.paloaltonetworks.com/), [Fortinet](https://www.fortinet.com/), [Zscaler](https://www.zscaler.com/), [Wiz](https://www.wiz.io/) and [Microsoft Defender](https://www.microsoft.com/en-us/security/business).
- **SIEM, SOAR and detection:** [Splunk](https://www.splunk.com/), [Microsoft Sentinel](https://www.microsoft.com/en-us/security/business/siem-and-xdr/microsoft-sentinel), [Elastic Security](https://www.elastic.co/security), [IBM QRadar](https://www.ibm.com/products/qradar-siem) and [Wazuh](https://wazuh.com/).
- **Application security and software supply chain:** [Snyk](https://snyk.io/), [GitHub Advanced Security](https://github.com/security/advanced-security), [Semgrep](https://semgrep.dev/), [SonarQube](https://www.sonarsource.com/products/sonarqube/), [Trivy](https://trivy.dev/), [OWASP](https://owasp.org/) and [Sigstore](https://www.sigstore.dev/).
- **Resilience and backup:** [Veeam](https://www.veeam.com/), [Rubrik](https://www.rubrik.com/), [Commvault](https://www.commvault.com/) and cloud-native backup and recovery services.

### AI, machine learning and intelligent automation

- **ML frameworks:** [PyTorch](https://pytorch.org/), [TensorFlow](https://www.tensorflow.org/), [scikit-learn](https://scikit-learn.org/), [XGBoost](https://xgboost.readthedocs.io/) and [Hugging Face](https://huggingface.co/).
- **Model lifecycle and feature platforms:** [MLflow](https://mlflow.org/), [Kubeflow](https://www.kubeflow.org/), [Feast](https://feast.dev/), [BentoML](https://www.bentoml.com/) and [Weights & Biases](https://wandb.ai/).
- **Process automation and workflow:** [Camunda](https://camunda.com/), [Pega](https://www.pega.com/), [Appian](https://appian.com/), [UiPath](https://www.uipath.com/) and [Automation Anywhere](https://www.automationanywhere.com/).
- **GenAI infrastructure:** [LangChain](https://www.langchain.com/), [LlamaIndex](https://www.llamaindex.ai/), [vLLM](https://vllm.ai/), [Ollama](https://ollama.com/) and [NVIDIA AI Enterprise](https://www.nvidia.com/en-us/ai/).
- **Banking use cases:** fraud and scam detection, AML alert triage, credit underwriting support, document extraction, customer-service assistance, software engineering copilots, collections prioritisation, forecasting and risk monitoring.
- **Controls:** model inventory, approved use cases, data lineage, privacy, explainability, bias testing, human oversight, prompt-injection defence, retrieval permissions, model evaluation, drift monitoring and incident response. AI must not silently become the system of record or bypass accountable credit/compliance decisions.

### Integration, APIs, middleware and developer tooling

- API gateways and management: [Kong](https://konghq.com/), [Apigee](https://cloud.google.com/apigee), [Azure API Management](https://azure.microsoft.com/en-us/products/api-management), [WSO2](https://wso2.com/) and [Gravitee](https://www.gravitee.io/).
- Integration and messaging: [Apache Camel](https://camel.apache.org/), [MuleSoft](https://www.mulesoft.com/), [IBM App Connect](https://www.ibm.com/products/app-connect), [Red Hat Integration](https://catalog.redhat.com/en/platform/red-hat-openshift) and [RabbitMQ](https://www.rabbitmq.com/).
- Workflow and business process: [Camunda](https://camunda.com/), [Temporal](https://temporal.io/), [Netflix Conductor](https://conductor-oss.org/) and [Flowable](https://www.flowable.com/).
- Developer tools: [Git](https://git-scm.com/), [GitHub](https://github.com/), [GitLab](https://about.gitlab.com/), [Postman](https://www.postman.com/), [Insomnia](https://insomnia.rest/), [OpenAPI](https://www.openapis.org/), [AsyncAPI](https://www.asyncapi.com/) and [Backstage](https://backstage.io/).
- Testing: [JUnit](https://junit.org/), [pytest](https://pytest.org/), [Playwright](https://playwright.dev/), [Cypress](https://www.cypress.io/), [WireMock](https://wiremock.org/), [Pact](https://pact.io/) and [k6](https://k6.io/).

### Open-source banking software and engineering projects

**Banking cores, ledgers and financial infrastructure**
- [Apache Fineract](https://github.com/apache/fineract) — open-source core banking and financial inclusion platform.
- [Mifos](https://github.com/openMF) — open-source digital financial services ecosystem.
- [Moov](https://github.com/moov-io) — payment infrastructure components.
- [Formance](https://github.com/formancehq) — programmable financial ledger and infrastructure.
- [Blnk](https://github.com/blnkfinance/blnk) — financial ledger infrastructure.
- [Hyperswitch](https://github.com/juspay/hyperswitch) — open-source payment orchestration.
- [Kill Bill](https://github.com/killbill) — subscription billing and payment platform.
- [Medusa](https://github.com/medusajs/medusa) — commerce infrastructure, useful for embedded-finance integrations rather than a bank core.
- [Apache Fineract CN](https://github.com/apache) — explore Apache community projects and status; do not assume all legacy Fineract CN modules are actively maintained.

**Data, integration and platform**
- [Apache Kafka](https://github.com/apache/kafka), [Apache Flink](https://github.com/apache/flink), [Apache Camel](https://github.com/apache/camel), [Debezium](https://github.com/debezium/debezium), [Airbyte](https://github.com/airbytehq/airbyte), [dbt Core](https://github.com/dbt-labs/dbt-core), [Apache Superset](https://github.com/apache/superset), [PostgreSQL](https://github.com/postgres/postgres), [Redis](https://github.com/redis/redis), [Keycloak](https://github.com/keycloak/keycloak), [OpenTelemetry](https://github.com/open-telemetry) and [Prometheus](https://github.com/prometheus/prometheus).

**Security, identity and financial smart contracts**
- [OpenZeppelin Contracts](https://github.com/OpenZeppelin/openzeppelin-contracts), [Hyperledger Besu](https://github.com/hyperledger/besu), [Hyperledger Fabric](https://github.com/hyperledger/fabric), [Open Policy Agent](https://github.com/open-policy-agent/opa), [OWASP Juice Shop](https://github.com/juice-shop/juice-shop) and [Sigstore](https://github.com/sigstore).

Before adopting any repository, verify the current maintainer, license, release cadence, supported version, security policy, SBOM, dependency health, issue response, test strategy, migration tooling and production references. Open source means source availability, not free operation or regulatory approval.

### Banking technology standards, protocols and control frameworks

- **Financial messaging:** ISO 20022, SWIFT MT/MX, ISO 8583, ISO 20022 APIs and market-practice implementation guidelines.
- **Payments and cards:** PCI DSS, PCI PIN, PCI P2PE, EMV, EMV 3-D Secure, tokenisation and relevant domestic scheme rules.
- **Identity and APIs:** OAuth 2.0, OpenID Connect, FAPI, SAML, SCIM, WebAuthn/FIDO2, PKI, X.509, mTLS and certificate lifecycle management.
- **Security and controls:** ISO/IEC 27001, ISO/IEC 27002, ISO 22301, ISO 20000, NIST CSF 2.0, NIST SP 800-53, CIS Controls, OWASP ASVS and OWASP Top 10.
- **Operational resilience and outsourcing:** DORA in the EU, EBA outsourcing guidance, PRA/FCA operational resilience requirements, FFIEC guidance and relevant national supervisory rules.
- **Data and reporting:** BCBS 239, XBRL, IFRS 9 data lineage, GDPR and local privacy/data-residency obligations.
- **Architecture and engineering:** TOGAF, ArchiMate, C4 model, BPMN, UML, OpenAPI, AsyncAPI, CloudEvents and SRE practices.

Standards are not interchangeable. Map each requirement to the legal entity, jurisdiction, service, data class and control owner. Use the current official edition and local implementation date.

### Banking technology architecture patterns

- **System of record:** establish authoritative ownership for customer, account, product, payment, loan, collateral and general-ledger data.
- **Ledger-first design:** keep immutable or auditable journal records, enforce double-entry invariants, use deterministic posting rules and make reversals explicit.
- **API-led integration:** version contracts, authenticate service identities, apply quotas, validate payloads and publish deprecation policies.
- **Event-driven processing:** use durable events, idempotent consumers, outbox/inbox patterns, replay controls, dead-letter queues and schema evolution.
- **Microservices and modular monoliths:** split by bounded business domains and operational ownership, not fashion. Distributed transactions add latency, failure modes and reconciliation burden.
- **Batch and real-time coexistence:** design cut-off windows, end-of-day controls, late-arriving events, settlement finality and intraday liquidity.
- **Cloud and hybrid:** evaluate data residency, encryption, HSM, network isolation, exit strategy, portability, resilience zones and concentration risk.
- **Zero-trust security:** verify users, devices, workloads and context continuously; minimise standing privilege and segment critical systems.
- **Resilience by design:** define service tiers, RTO/RPO, dependency maps, graceful degradation, failover, backup immutability and tested recovery.
- **Data governance:** classify sensitive data, assign owners, preserve lineage, monitor quality, control retention and prove deletion or legal holds.
- **AI governance:** maintain model and prompt inventories, evaluation datasets, approval gates, human override, audit evidence and post-deployment monitoring.

### Technology procurement and implementation

A bank technology selection should assess functional coverage, accounting integrity, architecture, integration, scalability, security, regulatory fit, implementation capacity, vendor financial health, product roadmap, support model, data portability, exit rights and total cost of ownership.

**Core RFP workstreams:** business capability map; fit-gap matrix; architecture and deployment; data migration; API and integration catalogue; security and resilience; performance and capacity; regulatory mapping; implementation plan; operating model; SLA and support; commercial terms; exit and transition.

**Total cost of ownership:** licence/subscription + implementation + integration + infrastructure + migration + testing + cyber controls + operations + upgrades + third-party dependencies + exit/transition. Compare over a consistent horizon and include internal staffing and downtime risk.

**Implementation lifecycle:** discovery and target architecture → vendor due diligence → solution design → configuration and development → data cleansing and migration rehearsals → integration and security testing → parallel run → controlled cutover → hypercare → continuous optimisation.

**Non-negotiable acceptance tests:** double-entry balance invariants; duplicate and out-of-order transaction handling; payment idempotency; reversals and chargebacks; end-of-day reconciliation; high-volume performance; disaster recovery; privileged access; encryption and key rotation; audit evidence; data extraction and exit rehearsal.

### Production engineering metrics for banking systems

- Availability and SLO compliance by critical customer journey.
- End-to-end transaction latency, p95/p99 and timeout rate.
- Payment success, rejection, repair, return and straight-through-processing rates.
- Ledger imbalance count and value, suspense ageing and reconciliation breaks.
- Duplicate posting rate, idempotency conflict rate and reversal rate.
- Batch completion time, missed cut-off events and end-of-day recovery.
- Recovery time (RTO), recovery point (RPO), failover success and backup restore test results.
- Change failure rate, deployment frequency, mean time to restore and vulnerability remediation time.
- Fraud loss, false-positive rate, alert-to-case conversion and investigation backlog.
- Data freshness, completeness, lineage coverage and quality-rule failure rate.
- Cloud cost per transaction, cost per active account and capacity utilisation.

### Iran-focused banking technology and infrastructure

For research on Iran, map technology to the domestic legal and operational environment rather than assuming foreign products or payment rails can be deployed directly. Study the Central Bank of Iran, Shaparak, Shetab, Satna, Paya, SANA, NIMA where relevant to the specific period and legal context, national payment infrastructure, interbank settlement, card switching, payment service providers, electronic payment gateways, identity services, tax and e-invoicing interfaces, AML controls and data-residency requirements.

Relevant institutions and discovery portals:
- [Central Bank of Iran](https://www.cbi.ir/) — regulations, payment systems, monetary and banking information.
- [Shaparak](https://www.shaparak.ir/) — payment-card and payment-service ecosystem.
- [Informatics Services Corporation](https://www.isc.co.ir/) — banking and payment infrastructure operator information.
- [Iranian Banking Institute](https://www.ibi.ac.ir/) — banking education and research.
- [Iranian Banking Institute / Monetary and Banking Research Institute](https://www.mbri.ac.ir/) — research and banking publications; verify current institutional portal and publication catalogue.
- [Iranian Association of FinTech](https://fintecha.ir/) — ecosystem and industry information.

The availability and official status of named systems, service interfaces and regulatory requirements must be checked against current CBI circulars and the responsible operator. Never infer live access, API availability or legal permission from a website mention.

### Further reading and market intelligence

- [Gartner — Core Banking Systems](https://www.gartner.com/reviews/market/core-banking-systems) — product market and user reviews; full analyst reports may require subscription.
- [Forrester — Digital Banking Processing Platforms](https://www.forrester.com/) — digital processing platform research.
- [Everest Group](https://www.everestgrp.com/) — core banking technology provider and services research.
- [Celent](https://www.celent.com/) — banking technology, payments and digital banking research.
- [Omdia](https://omdia.tech.informa.com/) — digital banking and financial technology market analysis.
- [Aite-Novarica](https://aite-novarica.com/) — financial services technology and risk research.
- [FinTech Futures](https://www.fintechfutures.com/), [The Financial Brand](https://thefinancialbrand.com/), [Banking Technology](https://www.bankingtech.com/) and [Finextra](https://www.finextra.com/) — industry news and implementation coverage.

### Practical engineering and architecture learning path

1. Learn accounting foundations, double-entry bookkeeping, bank products, payment lifecycles and the difference between ledger, core and channel systems.
2. Build a local development environment with Linux, Git, Docker, PostgreSQL, Redis and an API framework.
3. Study API design, OpenAPI, OAuth/OIDC, event-driven architecture, Kafka, message ordering and idempotency.
4. Explore Apache Fineract and Mifos. Run a sandbox, inspect the data model, create test customers, accounts and loans, and trace postings.
5. Implement a small double-entry ledger with journal entries, immutable transaction IDs, reversals, balance checks and reconciliation.
6. Add a payment simulator with validation, routing, state transitions, retries, duplicate protection, settlement and exception queues.
7. Add identity, access control, secrets management, audit logging, monitoring, backup and recovery.
8. Add a data pipeline for operational events, reporting and risk analytics. Preserve lineage and source-of-truth definitions.
9. Threat-model the system and test failure scenarios: network partition, duplicate event, database failover, compromised credential, delayed settlement and corrupted batch.
10. Document architecture decisions, service boundaries, controls, test evidence, deployment runbooks and a realistic total-cost model.

### Curated project ideas

- Double-entry ledger and reconciliation engine.
- ISO 20022 payment message parser and validation workbench.
- Payment orchestration simulator with idempotency and retry policies.
- Core banking sandbox using Apache Fineract.
- KYC case-management workflow with mock identity provider.
- AML transaction-monitoring lab using synthetic data.
- Loan origination and credit decisioning workflow.
- Banking data lakehouse with lineage and data-quality controls.
- Treasury cash-position and liquidity forecasting dashboard.
- Bank-grade API gateway with OAuth/OIDC and mTLS.
- Resilience lab with chaos testing, backup restore and disaster recovery.
- Cloud cost and capacity model for a digital bank.

Use synthetic data and sandbox environments. Do not connect prototypes to real customer accounts, production payment rails or personal financial data without formal authorisation, security review and regulatory approval.

<!-- OPEN_SOURCE_PROJECTS:START -->

### Open-source projects and practical tools

<a id="project-088"></a>
<details>
<summary><strong>#088 · Apache Kafka</strong> — A distributed event-streaming platform for high-throughput data pipelines and event-driven systems.</summary>

<p><a href="https://github.com/apache/kafka"><img src="https://opengraph.githubassets.com/1/apache/kafka" alt="GitHub repository preview for Apache Kafka" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/apache/kafka?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/apache/kafka?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/apache/kafka?style=flat-square" alt="Repository license" /></p>

**Repository:** [apache/kafka](https://github.com/apache/kafka)

**Practical banking use:** Use it to model real-time transaction events feeding fraud monitoring, payment reconciliation and operational dashboards.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-090"></a>
<details>
<summary><strong>#090 · Apache Camel</strong> — An integration framework with components and routing patterns for connecting software systems.</summary>

<p><a href="https://github.com/apache/camel"><img src="https://opengraph.githubassets.com/1/apache/camel" alt="GitHub repository preview for Apache Camel" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/apache/camel?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/apache/camel?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/apache/camel?style=flat-square" alt="Repository license" /></p>

**Repository:** [apache/camel](https://github.com/apache/camel)

**Practical banking use:** Use it to model data and process integration between core banking, payments, CRM and reporting services.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-093"></a>
<details>
<summary><strong>#093 · Apache Fineract (software-stack cross-reference)</strong> — A cross-reference to Apache Fineract for software architecture and implementation discovery; the canonical core-banking entry is in section 15.</summary>

<p><a href="https://github.com/apache/fineract"><img src="https://opengraph.githubassets.com/1/apache/fineract" alt="GitHub repository preview for Apache Fineract (software-stack cross-reference)" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/apache/fineract?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/apache/fineract?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/apache/fineract?style=flat-square" alt="Repository license" /></p>

**Repository:** [apache/fineract](https://github.com/apache/fineract)

**Practical banking use:** Use this reference when mapping core-banking APIs and integration patterns in the wider banking software stack.

**Editorial status:** Cross-reference to a canonical entry

</details>

### Related project cross-references

- [#024 · MLflow](#project-024)
- [#025 · Langfuse](#project-025)
- [#026 · Hyperswitch](#project-026)
- [#027 · Moov ACH](#project-027)
- [#028 · Moov ISO 8583](#project-028)
- [#029 · Moov Fedwire ISO 20022](#project-029)
- [#030 · Moov ACH Gateway](#project-030)
- [#031 · Moov Watchman](#project-031)
- [#032 · Moov Image Cash Letter](#project-032)
- [#036 · Adorsys Ledgers](#project-036)
- [#039 · Apache Fineract](#project-039)
- [#040 · Mifos X](#project-040)
- [#041 · Apache Fineract Backoffice UI](#project-041)
- [#042 · ERPNext](#project-042)
- [#043 · Odoo](#project-043)
- [#044 · Midaz](#project-044)
- [#045 · TigerBeetle](#project-045)
- [#046 · FinAegis Core Banking Prototype](#project-046)
- [#048 · Hyperledger Besu](#project-048)
- [#049 · Hyperledger Fabric](#project-049)
- [#053 · Hyperledger Cacti](#project-053)
- [#062 · Hummingbot](#project-062)
- [#064 · Freqtrade](#project-064)
- [#069 · QuantLib](#project-069)
- [#073 · Beancount](#project-073)
- [#074 · Fava](#project-074)
- [#075 · Actual Budget](#project-075)
- [#076 · Firefly III](#project-076)
- [#077 · Lago](#project-077)
- [#078 · QuantConnect LEAN](#project-078)
- [#080 · NautilusTrader](#project-080)
- [#081 · Jesse](#project-081)
- [#087 · Hyperledger Fabric (payments cross-reference)](#project-087)
- [#089 · Keycloak](#project-089)
- [#091 · Moov Wire](#project-091)
- [#092 · Moov Wire20022](#project-092)
- [#097 · Awesome Finance Agents](#project-097)
- [#125 · Trade Finance and Logistics Demo](#project-125)
- [#126 · Optima Payment ERPNext App](#project-126)
- [#127 · Export LC for ERPNext](#project-127)
- [#128 · Import LC for ERPNext](#project-128)
- [#129 · OpenBoxes](#project-129)
- [#137 · Green Metrics Tool](#project-137)

<!-- OPEN_SOURCE_PROJECTS:END -->


---

## 26. Financial Data and Datasets

A global directory of financial, banking, economic, market, company, research and alternative datasets, together with APIs, discovery platforms and analytical tools. Data sources are classified by origin and access model. Official statistics, regulatory filings, exchange feeds, licensed terminals and community datasets are not interchangeable.

### 26.1 Official macroeconomic and financial statistics

- [IMF Data](https://data.imf.org/) — IFS, BOP/IIP, government finance, monetary statistics, COFER, WEO and other international datasets.
- [IMF Data API](https://data.imf.org/en/Resource-Pages/IMF-API) — SDMX 2.1 and 3.0 access, including Python, R, MATLAB and Stata.
- [IMF DataMapper](https://www.imf.org/external/datamapper/datasets) — explore and compare indicators from IMF flagship datasets.
- [IMF Financial Access Survey](https://data.imf.org/en/datasets/IMF.STA%3AFAS) — financial-service access and usage indicators, including provider, customer and gender dimensions.
- [IMF Financial Soundness Indicators](https://data.imf.org/) — bank capital, asset quality, profitability and liquidity indicators.
- [BIS Statistics](https://www.bis.org/statistics/) and [BIS Data Portal](https://data.bis.org/) — global liquidity, credit, debt securities, derivatives, banking, exchange rates and property prices.
- [World Bank Open Data](https://data.worldbank.org/) and [Data Catalog](https://datacatalog.worldbank.org/) — macro, development, debt, poverty and financial indicators.
- [World Bank Global Financial Development Database](https://www.worldbank.org/en/publication/gfdr/data/global-financial-development-database) — financial depth, access, efficiency and stability.
- [World Bank Global Findex](https://www.worldbank.org/en/publication/globalfindex) — household access, payments, savings, borrowing and financial resilience.
- [World Bank Enterprise Surveys](https://www.enterprisesurveys.org/) — firm-level finance access, constraints, performance and business environment.
- [World Bank Remittance Prices Worldwide](https://remittanceprices.worldbank.org/) — remittance costs by corridor and provider.
- [OECD Data Explorer](https://data-explorer.oecd.org/) and [OECD SDMX](https://sdmx.oecd.org/) — national accounts, finance, pensions, taxation and structural indicators.
- [UNData](https://data.un.org/) — economic, social and financial statistics from UN agencies.
- [UNCTAD Data Hub](https://unctadstat.unctad.org/) — trade, investment, debt, commodities and maritime transport.
- [FRED](https://fred.stlouisfed.org/) and [FRED API](https://fred.stlouisfed.org/docs/api/fred/) — US and international macro-financial time series.
- [Federal Reserve Financial Accounts (Z.1)](https://www.federalreserve.gov/releases/z1/) — sectoral balance sheets, financial flows and debt.
- [ECB Data Portal](https://data.ecb.europa.eu/) — euro-area monetary, banking, payments, securities, rates and balance-of-payments data.
- [Eurostat](https://ec.europa.eu/eurostat) and [data.europa.eu](https://data.europa.eu/) — EU economic, government-finance and public-sector datasets.
- [Bank of England Database](https://www.bankofengland.co.uk/boeapps/database/) — UK rates, lending, deposits and monetary statistics.
- [ONS](https://www.ons.gov.uk/) — UK national accounts, prices, household and business statistics.
- [Bank of Canada Valet API](https://www.bankofcanada.ca/valet/docs) — central-bank rates and macro-financial series.
- [Statistics Canada](https://www.statcan.gc.ca/) — Canadian national accounts, credit, household and financial statistics.
- [Reserve Bank of Australia Statistics](https://www.rba.gov.au/statistics/) — Australian banking, credit, payments and rates.
- [Reserve Bank of India DBIE](https://dbie.rbi.org.in/) — Indian banking, monetary, market and external-sector statistics.
- [PBOC](http://www.pbc.gov.cn/en/3688006/index.html) and [China NBS](https://www.stats.gov.cn/english/) — Chinese monetary, banking and economic data.
- [Central Bank of Brazil](https://www.bcb.gov.br/en/statistics) — monetary, credit and financial-system series.
- [Central Bank of Türkiye EVDS](https://evds2.tcmb.gov.tr/) — Turkish macroeconomic and financial time series.
- [Central Bank of Iran](https://www.cbi.ir/) and [Statistical Center of Iran](https://www.amar.org.ir/) — Iranian monetary, banking, national-account and household statistics.

### 26.2 Banking, financial inclusion, credit and supervisory data

- [IMF FAS](https://data.imf.org/en/datasets/IMF.STA%3AFAS) — supply-side financial access and usage.
- [IMF FSI](https://data.imf.org/) — financial soundness and bank-system stability.
- [Global Findex](https://www.worldbank.org/en/publication/globalfindex) — demand-side household financial inclusion.
- [World Bank Enterprise Surveys](https://www.enterprisesurveys.org/) — firm finance constraints and access.
- [GPFI Data](https://www.gpfi.org/data) — G20 financial inclusion indicators and country comparisons.
- [FDIC Statistics on Depository Institutions](https://banks.data.fdic.gov/) — US bank balance sheets, income, performance and structure.
- [FDIC BankFind](https://banks.data.fdic.gov/bankfind-suite/) — US bank profiles, branches and ownership.
- [FDIC Quarterly Banking Profile](https://www.fdic.gov/quarterly-banking-profile) — US banking industry performance.
- [FFIEC Call Reports](https://cdr.ffiec.gov/) — US bank regulatory reports and institution-level data.
- [Federal Reserve National Information Center](https://www.ffiec.gov/npw) — US financial institution structure and relationships.
- [NCUA Call Report Data](https://ncua.gov/analysis/credit-union-corporate-call-report-data) — US credit union financials.
- [EBA Risk Analysis and Data](https://eba.europa.eu/risk-and-data-analysis) — EU bank risk, transparency and supervisory datasets.
- [EBA Transparency Exercise](https://eba.europa.eu/risk-and-data-analysis/eu-wide-transparency-exercise) — harmonised bank-level capital, exposures and asset-quality information.
- [ECB Supervisory Banking Statistics](https://www.bankingsupervision.europa.eu/banking/statistics/html/index.en.html) — capital, NPL, profitability and liquidity indicators.
- [Bank of England Statistics](https://www.bankofengland.co.uk/statistics) — UK banking, deposits, lending and monetary aggregates.
- [World Bank Global Payment Systems Survey](https://www.worldbank.org/en/topic/financialinclusion) — national payment-system information and policy resources.

### 26.3 Securities, exchanges, prices and reference data

- [Nasdaq Data Link](https://data.nasdaq.com/) — financial, economic and alternative datasets with API delivery.
- [Nasdaq Market Data](https://www.nasdaq.com/solutions/data) — exchange prices, quotes, trades and historical products.
- [NYSE Market Data](https://www.nyse.com/market-data) — US exchange data products.
- [Cboe DataShop](https://datashop.cboe.com/) — options, volatility, equities and historical market data.
- [FINRA Data](https://www.finra.org/finra-data) — TRACE fixed-income, OTC transparency and market activity.
- [SEC EDGAR](https://www.sec.gov/edgar/search/) — primary company filings and issuer disclosures.
- [SEC EDGAR APIs](https://www.sec.gov/search-filings/edgar-application-programming-interfaces) — submissions and XBRL company facts in JSON, plus bulk archives.
- [SEC Financial Statement Data Sets](https://www.sec.gov/data-research/sec-markets-data/financial-statement-data-sets) — structured XBRL-derived primary financial statement data, updated quarterly; reconcile with filings.
- [US Treasury Fiscal Data](https://fiscaldata.treasury.gov/) — public debt, Treasury securities, receipts, spending and cash.
- [CFTC Commitments of Traders](https://www.cftc.gov/MarketReports/CommitmentsofTraders/index.htm) — futures and options positioning.
- [OCC Quarterly Bank Trading and Derivatives Report](https://www.occ.treas.gov/publications-and-resources/publications/quarterly-report-on-bank-trading-and-derivatives-activities/index-quarterly-report-on-bank-trading-and-derivatives-activities.html) — US bank derivatives and trading activity.
- [OpenFIGI](https://www.openfigi.com/) — instrument identifier mapping.
- [GLEIF LEI API](https://www.gleif.org/en/lei-data/gleif-api) — global legal-entity identifiers and reference data.
- [ESMA Data](https://www.esma.europa.eu/esmas-activities/data/statistical-information) — EU securities, funds, derivatives and supervisory datasets.
- [Euronext Market Data](https://www.euronext.com/en/market-data), [Deutsche Börse](https://www.deutsche-boerse.com/), [JPX](https://www.jpx.co.jp/english/), [HKEX](https://www.hkex.com.hk/Market-Data) and [B3](https://www.b3.com.br/en_us/market-data-and-indices/) — regional exchange data and statistics.

### 26.4 Company financials, filings, ownership and private markets

- [Companies House](https://www.gov.uk/government/organisations/companies-house) and [API](https://developer.company-information.service.gov.uk/) — UK company registry, officers and filings.
- [EDINET](https://disclosure2.edinet-fsa.go.jp/) — Japan issuer and securities disclosures.
- [DART](https://englishdart.fss.or.kr/) — South Korean corporate filings and financial statements.
- [SEDAR+](https://www.sedarplus.ca/) — Canadian public-company and fund disclosures.
- [ASX Announcements](https://www.asx.com.au/markets/trade-our-cash-market/announcements) — Australian listed-company disclosures.
- [OpenCorporates](https://opencorporates.com/) — cross-jurisdiction company registry discovery; verify attribution and reuse terms.
- [Orbis](https://www.moodys.com/web/en/us/capabilities/company-reference-data/orbis.html) — commercial global company financials, private-company coverage and ownership links.
- [Bloomberg Terminal](https://www.bloomberg.com/professional/solution/bloomberg-terminal/) — institutional market, security, company, estimates and news data.
- [LSEG Workspace](https://www.lseg.com/en/data-analytics/products/workspace) — company financials, filings, estimates, deals, ownership and Datastream.
- [S&P Capital IQ Pro](https://www.spglobal.com/marketintelligence/en/solutions/sp-capital-iq-platform) — public/private company financials, transactions and ownership.
- [FactSet](https://www.factset.com/) — company, market, estimate, ownership and transaction data.
- [Morningstar](https://www.morningstar.com/business) — fund, equity, portfolio and performance data.
- [PitchBook](https://pitchbook.com/) — venture capital, private equity, M&A, investors and deal data.
- [Preqin](https://www.preqin.com/) — private capital, funds, fundraising and alternative assets.
- [WRDS](https://wrds.wharton.upenn.edu/) — academic access to licensed datasets including CRSP, Compustat, TAQ, TRACE and OptionMetrics, depending on subscription.
- [CRSP](https://www.crsp.org/) — historical US security prices, returns, corporate actions and indexes.
- [Compustat](https://www.spglobal.com/marketintelligence/en/solutions/compustat) — standardised historical company financial statements and fundamentals.
- [Audit Analytics](https://www.auditanalytics.com/) — audit, accounting, restatement and governance datasets.
- [BoardEx](https://www.boardex.com/) — board and executive data.
- [Mergent](https://www.marketplace.spglobal.com/) — company and fixed-income reference data.

### 26.5 Financial APIs and data services

- [Alpha Vantage](https://www.alphavantage.co/documentation/) — equities, FX, crypto, commodities and technical indicators.
- [Financial Modeling Prep](https://site.financialmodelingprep.com/developer/docs) — company profiles, statements, ratios, estimates and market prices.
- [Massive](https://massive.com/) — stocks, options, indices, FX and crypto APIs.
- [Twelve Data](https://twelvedata.com/docs) — equities, ETFs, FX, crypto and time-series APIs.
- [Finnhub](https://finnhub.io/docs/api) — market data, fundamentals, filings, earnings and news.
- [Tiingo](https://www.tiingo.com/) — equities, ETFs, crypto, fundamentals and news.
- [EODHD](https://eodhd.com/financial-apis/) — historical prices, fundamentals, exchange symbols and macro data.
- [Intrinio](https://intrinio.com/) — market, fundamentals, options and alternative datasets.
- [Marketstack](https://marketstack.com/) — end-of-day and intraday stock data.
- [Trading Economics API](https://docs.tradingeconomics.com/) — indicators, forecasts, calendars, bonds, stocks and commodities.
- [FRED API](https://fred.stlouisfed.org/docs/api/fred/), [World Bank API](https://datahelpdesk.worldbank.org/knowledgebase/articles/889392), [Eurostat API](https://ec.europa.eu/eurostat/web/user-guides/data-browser/api-data-access/api-introduction), [ECB API](https://data.ecb.europa.eu/help/api/overview) and [IMF SDMX API](https://data.imf.org/en/Resource-Pages/IMF-API) — official statistical APIs.
- [OpenBB](https://openbb.co/) — open-source investment research and data access environment; provider availability and licenses differ.
- [yfinance](https://github.com/ranaroussi/yfinance) — community Python interface to Yahoo Finance, not an official Yahoo API.
- [pandas-datareader](https://pandas-datareader.readthedocs.io/) — Python access to supported macro and financial sources.
- [Nasdaq Data Link Python Client](https://github.com/Nasdaq/data-link-python) — official Python client.

### 26.6 Dataset discovery, open repositories and ML data

- [Kaggle Datasets](https://www.kaggle.com/datasets) — community datasets, notebooks and competitions. Check uploader, provenance, license, collection date and leakage.
- [Hugging Face Datasets](https://huggingface.co/datasets) — versioned ML datasets and dataset cards, including financial NLP and tabular corpora.
- [Google Dataset Search](https://datasetsearch.research.google.com/) — dataset discovery across the web.
- [Data.gov](https://data.gov/) and [data.europa.eu](https://data.europa.eu/) — US and European public-sector catalogs.
- [AWS Registry of Open Data](https://registry.opendata.aws/) and [Google Cloud Public Datasets](https://cloud.google.com/bigquery/public-data) — cloud-hosted public datasets.
- [Zenodo](https://zenodo.org/), [Harvard Dataverse](https://dataverse.harvard.edu/), [ICPSR](https://www.icpsr.umich.edu/), [OSF](https://osf.io/), [Figshare](https://figshare.com/) and [Dryad](https://datadryad.org/) — research data repositories with varying preservation and citation features.
- [UCI Machine Learning Repository](https://archive.ics.uci.edu/), [OpenML](https://www.openml.org/) and [Papers with Code Datasets](https://paperswithcode.com/datasets) — benchmark and ML research datasets.
- [BigQuery Public Datasets](https://cloud.google.com/bigquery/public-data) — SQL access to public datasets.
- [Awesome Public Datasets](https://github.com/awesomedata/awesome-public-datasets) — curated discovery index.
- [Awesome Financial Data APIs](https://github.com/jeff3388/awesome-financial-data-apis) — community directory; verify current API status and terms independently.

### 26.7 Academic finance and economic research data

- [Fama/French Data Library](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html) — factor returns and portfolio datasets for asset pricing.
- [AQR Data Sets](https://www.aqr.com/Insights/Datasets) — datasets accompanying quantitative research.
- [NBER Data](https://www.nber.org/research/data) — economic and financial research datasets.
- [AEA Data and Code Repository](https://aeadataeditor.github.io/) — replication data and code for AEA publications.
- [Jordà-Schularick-Taylor Macrohistory Database](https://www.macrohistory.net/database/) — long-run macro-financial history, credit and crises.
- [Global Financial Data](https://www.globalfinancialdata.com/) — commercial long-run historical financial series.
- [World Inequality Database](https://wid.world/) — income and wealth distribution.
- [Our World in Data](https://ourworldindata.org/) — documented development, economic and social datasets.
- [GDELT](https://www.gdeltproject.org/) — global news and event data for research.

### 26.8 Alternative data and real-economy signals

- [Similarweb](https://www.similarweb.com/) — web traffic and digital engagement estimates.
- [YipitData](https://www.yipitdata.com/) and [M Science](https://www.mscience.com/) — commercial alternative data and investment research.
- [Thinknum](https://www.thinknum.com/) — web-derived company, job-posting and operational indicators.
- [Bright Data Datasets](https://brightdata.com/products/datasets) and [Apify Store](https://apify.com/store) — web datasets and collection infrastructure; respect source terms and law.
- [AltData.wiki](https://altdata.wiki/) and [AltData Atlas](https://www.altdataatlas.com/) — alternative-data provider directories.
- [UN Comtrade](https://comtradeplus.un.org/) — international trade flows.
- [MarineTraffic](https://www.marinetraffic.com/), [Kpler](https://www.kpler.com/), [Vortexa](https://www.vortexa.com/) and [Spire Maritime](https://spire.com/maritime/) — shipping, vessel and commodity-flow intelligence.
- [NASA Earthdata](https://www.earthdata.nasa.gov/) and [Copernicus Data Space](https://dataspace.copernicus.eu/) — satellite and geospatial data.
- [Google Trends](https://trends.google.com/) — relative search interest, not direct sales or demand.

### 26.9 Digital assets and on-chain data

- [CoinGecko API](https://docs.coingecko.com/) and [CoinMarketCap API](https://coinmarketcap.com/api/) — crypto prices, market capitalisation, volume and metadata.
- [DefiLlama](https://defillama.com/docs/api) — DeFi TVL, protocol, chain, stablecoin and yield metrics.
- [Dune](https://dune.com/), [Flipside](https://flipsidecrypto.xyz/) and [The Graph](https://thegraph.com/) — SQL and indexed blockchain analytics.
- [Glassnode](https://glassnode.com/), [Kaiko](https://www.kaiko.com/) and [Coin Metrics](https://coinmetrics.io/) — institutional on-chain, network and crypto market data.
- [CryptoCompare](https://www.cryptocompare.com/) — digital-asset market data.
- [Etherscan API](https://docs.etherscan.io/) and [Blockchain.com API](https://www.blockchain.com/explorer/api) — blockchain explorer and network data.

### 26.10 Data standards, engineering and quality tools

- [SDMX](https://sdmx.org/) — statistical data and metadata exchange standard.
- [XBRL](https://www.xbrl.org/) and [IFRS Accounting Taxonomy](https://www.ifrs.org/issued-standards/ifrs-taxonomy/) — structured digital financial reporting.
- [FIBO](https://spec.edmcouncil.org/fibo/) — Financial Industry Business Ontology.
- [OpenRefine](https://openrefine.org/) — data cleaning and reconciliation.
- [DuckDB](https://duckdb.org/), [Polars](https://pola.rs/) and [pandas](https://pandas.pydata.org/) — analytical data processing.
- [Apache Spark](https://spark.apache.org/) — distributed data processing.
- [dbt](https://www.getdbt.com/) — data transformation, testing and documentation.
- [Great Expectations](https://greatexpectations.io/) and [Pandera](https://pandera.readthedocs.io/) — data validation.
- [Frictionless Data](https://frictionlessdata.io/) — dataset specifications and validation.
- [CKAN](https://ckan.org/) — open-source data portal software.
- [Apache Arrow](https://arrow.apache.org/) and [Apache Parquet](https://parquet.apache.org/) — columnar data formats.
- [Jupyter](https://jupyter.org/) and [R](https://www.r-project.org/) — reproducible statistical analysis.
- [CRAN Finance Task View](https://cran.r-project.org/web/views/Finance.html) — R finance packages.

### 26.11 Data governance, quality and licensing

A downloadable dataset is not automatically authoritative, complete, current or reusable. Record the publisher, upstream source, observation grain, population, unit, currency, frequency, period, publication date, ingestion timestamp, vintage, revision policy, country and institutional coverage, missingness, identifiers, methodology changes, license and permitted use.

For bank and market data, preserve raw immutable snapshots, source URLs, checksums, query parameters and transformation code. Distinguish publication date from observation date. Check whether a value was actually available at the historical decision date. Explicitly test survivorship bias, look-ahead bias, delisted entities, corporate actions, restatements, target leakage and non-random missingness.

Licensing must be evaluated at dataset level. Open access, free API access, commercial use, caching, display rights and redistribution are separate permissions. Customer-level and transaction-level information also requires privacy, security, retention and lawful-basis controls.

### 26.12 Practical research workflows

- **Bank peer benchmarking:** FDIC Call Reports and SDI for US banks, EBA transparency data for EU banks, and audited reports or supervisory disclosures elsewhere. Harmonise ROA, ROE, NIM, cost-to-income, NPL and capital ratios.
- **Financial inclusion:** IMF FAS for supply-side access, Global Findex for household demand, Enterprise Surveys for firms and GPFI for country comparison.
- **Company analysis:** begin with issuer filings and XBRL, then use Compustat, Capital IQ, Orbis or FactSet for standardisation and global coverage.
- **Quantitative finance:** combine exchange-native prices or CRSP with Compustat and Fama/French factors. Handle corporate actions, delistings and point-in-time data.
- **Financial machine learning:** use Kaggle and Hugging Face for discovery and prototyping, then validate provenance, licensing, temporal splits, leakage and out-of-sample performance.
- **Iran banking research:** prioritise CBI, Statistical Center of Iran, Codal, TSE disclosures, bank reports and regulator publications. Document inflation adjustment, currency changes, reporting gaps and methodology breaks.

### 26.13 Books and technical references

- *The Econometrics of Financial Markets* — John Y. Campbell, Andrew W. Lo and A. Craig MacKinlay.
- *Analysis of Financial Time Series* — Ruey S. Tsay.
- *Advances in Financial Machine Learning* — Marcos López de Prado.
- *Machine Learning for Asset Managers* — Marcos López de Prado.
- *Financial Statement Analysis and Security Valuation* — Stephen H. Penman.
- *Financial Statement Analysis* — K. R. Subramanyam.
- *Data Management for Researchers* — Kristin Briney.

**Editorial rule:** every resource should be labelled by source type, access model and intended use. A community dataset, a licensed terminal, a regulator's filing and a central-bank statistical series must never be presented as if they carry the same authority.

<!-- OPEN_SOURCE_PROJECTS:START -->

### Open-source projects and practical tools

<a id="project-007"></a>
<details>
<summary><strong>#007 · OpenBB</strong> — An open financial data and research platform for accessing and analysing market, economic and alternative datasets.</summary>

<p><a href="https://github.com/OpenBB-finance/OpenBB"><img src="https://opengraph.githubassets.com/1/OpenBB-finance/OpenBB" alt="GitHub repository preview for OpenBB" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/OpenBB-finance/OpenBB?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/OpenBB-finance/OpenBB?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/OpenBB-finance/OpenBB?style=flat-square" alt="Repository license" /></p>

**Repository:** [OpenBB-finance/OpenBB](https://github.com/OpenBB-finance/OpenBB)

**Practical banking use:** Build a research workspace that compares macro indicators, asset prices and company data for treasury or investment analysis.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-071"></a>
<details>
<summary><strong>#071 · yfinance</strong> — A Python interface for retrieving publicly available Yahoo Finance market data.</summary>

<p><a href="https://github.com/ranaroussi/yfinance"><img src="https://opengraph.githubassets.com/1/ranaroussi/yfinance" alt="GitHub repository preview for yfinance" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/ranaroussi/yfinance?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/ranaroussi/yfinance?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/ranaroussi/yfinance?style=flat-square" alt="Repository license" /></p>

**Repository:** [ranaroussi/yfinance](https://github.com/ranaroussi/yfinance)

**Practical banking use:** Use it to collect historical prices for classroom analysis of volatility and correlation. It is not an exchange-authoritative data feed.

**Maintenance status:** Listing only; maintenance status not audited

</details>

### Related project cross-references

- [#006 · Fincept Terminal](#project-006)

<!-- OPEN_SOURCE_PROJECTS:END -->

## 27. Developer Resources and APIs

A source-backed map of banking APIs, open banking and open finance standards, payment and data providers, SDKs, API design tools, sandboxes, security controls and production engineering practices.

**Full technical handbook:** [Developer Resources and APIs](DEVELOPER_RESOURCES_APIS.md) — API architecture, banking domains, standards, provider portals, test tools, SDKs, data APIs, security, reliability, governance, Iran-specific integration boundaries and practical labs.

### Banking and Open Finance API Standards
- [UK Open Banking Standards](https://standards.openbanking.org.uk/) — Read/Write APIs, Open Data, Directory and security profiles.
- [Berlin Group openFinance](https://berlin-group.org/standard/open-finance/) — Open finance API framework and implementation artefacts.
- [Financial Data Exchange (FDX)](https://financialdataexchange.org/) — Consumer-permissioned financial data standards.
- [OpenAPI](https://spec.openapis.org/oas/latest.html) · [JSON Schema](https://json-schema.org/) · [AsyncAPI](https://www.asyncapi.com/)
- [ISO 20022](https://www.iso20022.org/) · [ISO 8583](https://www.iso.org/standard/31628.html) · [FIX](https://www.fixtrading.org/) · [BIAN](https://bian.org/) · [EMVCo](https://www.emvco.com/)

### Identity, Authorisation and API Security
- [OAuth 2.0](https://oauth.net/2/) · [OAuth Security BCP (RFC 9700)](https://www.rfc-editor.org/rfc/rfc9700) · [OpenID Connect](https://openid.net/)
- [FAPI 2.0](https://openid.net/specs/fapi-security-profile-2_0.html) · [PKCE](https://www.rfc-editor.org/rfc/rfc7636) · [mTLS](https://www.rfc-editor.org/rfc/rfc8705) · [DPoP](https://www.rfc-editor.org/rfc/rfc9449)
- [OWASP API Security Top 10](https://owasp.org/www-project-api-security/) · [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) · [NIST CSF](https://www.nist.gov/cyberframework)

### Payment, Banking and Financial Data API Portals
- [Stripe](https://docs.stripe.com/api) · [Adyen](https://developer.adyen.com/) · [PayPal](https://developer.paypal.com/) · [Checkout.com](https://www.checkout.com/docs)
- [Plaid](https://plaid.com/docs/) · [TrueLayer](https://docs.truelayer.com/) · [Tink](https://docs.tink.com/) · [Yapily](https://docs.yapily.com/) · [GoCardless Bank Account Data](https://docs.gocardless.com/docs/bank-account-data)
- [Visa Developer](https://developer.visa.com/) · [Mastercard Developers](https://developer.mastercard.com/) · [SWIFT Developer Portal](https://developer.swift.com/)
- [Wise Platform](https://docs.wise.com/) · [Currencycloud](https://developer.currencycloud.com/) · [OpenFIGI](https://www.openfigi.com/api)
- [GLEIF API](https://www.gleif.org/en/lei-data/gleif-api) · [SEC EDGAR APIs](https://www.sec.gov/edgar/sec-api-documentation) · [ECB Data Portal](https://data.ecb.europa.eu/) · [FRED API](https://fred.stlouisfed.org/docs/api/fred/)

### API Design, Testing and Documentation
- [Postman](https://www.postman.com/) · [Insomnia](https://insomnia.rest/) · [Bruno](https://www.usebruno.com/) · [Hoppscotch](https://hoppscotch.io/) · [HTTPie](https://httpie.io/)
- [Swagger Editor](https://editor.swagger.io/) · [Redocly](https://redocly.com/) · [Scalar](https://scalar.com/) · [Backstage](https://backstage.io/)
- [WireMock](https://wiremock.org/) · [Pact](https://pact.io/) · [Schemathesis](https://schemathesis.readthedocs.io/) · [OpenAPI Generator](https://openapi-generator.tech/)
- [k6](https://k6.io/) · [Apache JMeter](https://jmeter.apache.org/) · [OWASP ZAP](https://www.zaproxy.org/)

### Developer Platforms and Open-Source Financial Infrastructure
- [Python](https://docs.python.org/3/) · [Java](https://dev.java/) · [TypeScript](https://www.typescriptlang.org/docs/) · [Go](https://go.dev/doc/) · [Rust](https://doc.rust-lang.org/)
- [Docker](https://docs.docker.com/) · [Kubernetes](https://kubernetes.io/docs/) · [Terraform](https://developer.hashicorp.com/terraform/docs) · [OpenTelemetry](https://opentelemetry.io/docs/)
- [Open Bank Project](https://www.openbankproject.com/) · [Apache Fineract](https://github.com/apache/fineract) · [Moov](https://github.com/moov-io) · [Formance](https://github.com/formancehq/ledger) · [Midaz](https://github.com/lerianstudio/midaz) · [TigerBeetle](https://github.com/tigerbeetle/tigerbeetle) · [Hyperswitch](https://github.com/juspay/hyperswitch)

**Implementation note:** Public documentation, a standard or a sandbox does not grant production access or regulatory permission. Confirm jurisdiction, provider onboarding, customer consent, contracts, scheme rules, security requirements and data rights before any live integration.

<!-- OPEN_SOURCE_PROJECTS:START -->

### Related project cross-references

- [#007 · OpenBB](#project-007)
- [#028 · Moov ISO 8583](#project-028)
- [#029 · Moov Fedwire ISO 20022](#project-029)
- [#033 · Stripe CLI](#project-033)
- [#034 · Open Bank Project API](#project-034)
- [#035 · Adorsys Open Banking Gateway](#project-035)
- [#044 · Midaz](#project-044)
- [#045 · TigerBeetle](#project-045)
- [#050 · Go Ethereum (Geth)](#project-050)
- [#051 · Solidity](#project-051)
- [#053 · Hyperledger Cacti](#project-053)
- [#054 · Chainlink](#project-054)
- [#056 · ONCHAINID](#project-056)
- [#058 · OpenZeppelin Contracts](#project-058)
- [#063 · CCXT](#project-063)
- [#078 · QuantConnect LEAN](#project-078)
- [#089 · Keycloak](#project-089)
- [#090 · Apache Camel](#project-090)
- [#092 · Moov Wire20022](#project-092)
- [#093 · Apache Fineract (software-stack cross-reference)](#project-093)
- [#099 · Open Banking GitHub Topic](#project-099)
- [#100 · FinTech GitHub Topic](#project-100)
- [#101 · Apache Fineract](#project-101)
- [#104 · Open Bank Project API](#project-104)
- [#120 · OWASP ZAP](#project-120)
- [#121 · Trivy](#project-121)
- [#122 · Gitleaks](#project-122)
- [#124 · OpenSSF Scorecard](#project-124)
- [#132 · OS-Climate physrisk API](#project-132)

<!-- OPEN_SOURCE_PROJECTS:END -->


---
