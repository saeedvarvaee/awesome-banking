# Core Banking Systems
## Architecture, accounting integrity, operations, modernization and platform selection

> Core banking is not a mobile app, a payment gateway or a database. It is the controlled transaction-processing and record-keeping foundation through which a bank administers customers, products, accounts, balances, financial events and the accounting consequences of those events.

This handbook is an educational and technical reference. Product capabilities, licensing, regulatory obligations and deployment availability vary by vendor, version, bank type and jurisdiction. Vendor descriptions below are based on public product material and are not independent performance ratings.

## 1. Scope and system boundary

A core banking system (CBS) is the operational system of record for a defined set of banking relationships and financial products. Depending on the institution, it may own customer and account records, product parameters, balances, transaction history, accruals, fees, loan schedules, repayment allocation and accounting events. Some banks keep parts of these functions in separate systems.

A CBS is not automatically:
- the bank's entire technology estate;
- the mobile or internet banking channel;
- the payment network, clearing house or settlement system;
- a CRM, loan-origination system, data warehouse or general-purpose ERP;
- a central bank's real-time gross settlement system;
- a complete regulatory, AML, fraud or risk-management platform;
- a banking licence, deposit guarantee or legal authorisation.

The system boundary is an architectural and governance decision. A bank must identify, for every critical data object and process, which platform is authoritative, which platform may initiate a change, and which platform only receives a copy or event.

### 1.1 Core, adjacent and external systems

| Layer | Typical responsibilities | Common examples |
|---|---|---|
| Customer channels | Mobile, web, branch, ATM, call centre, relationship-manager and partner journeys | Mobile banking, internet banking, branch teller |
| Identity and access | Customer authentication, staff identity, authorisation, consent and entitlements | IAM, CIAM, MFA, privileged access |
| Origination and servicing | Applications, underwriting workflow, collateral capture, document collection and case management | LOS, credit decisioning, onboarding |
| Core banking | Customer/account records, product rules, transaction processing, balances, schedules and accounting events | Universal banking core, deposit core, loan core |
| Ledger and accounting | Sub-ledgers, general ledger, chart of accounts, financial close and statutory reporting | Core sub-ledger, GL, ERP |
| Payments | Payment initiation, routing, validation, clearing connectivity, settlement status and reconciliation | Payment hub, switch, card processor |
| Risk and compliance | AML, sanctions, fraud, credit risk, limits, regulatory controls and case management | AML monitoring, fraud engine, risk data mart |
| Data and analytics | Operational reporting, warehouse, lakehouse, customer analytics, regulatory data and model features | DWH, lakehouse, BI, MDM |
| Infrastructure | Compute, database, network, secrets, observability, backup, recovery and security tooling | Private cloud, public cloud, mainframe, Kubernetes |

These boundaries are not universal. A vendor suite may bundle several layers, while a bank may source each layer from a different provider. A bundled suite does not remove the need to understand data ownership, service-level commitments and integration contracts.

## 2. What a core banking platform must do

### 2.1 Customer and party management
- Maintain customer, business, group, beneficial-owner and related-party records.
- Support individual and corporate customer profiles, identifiers, addresses, tax residency and contact preferences.
- Link multiple accounts, facilities, mandates, signatories, cards and relationships to a party.
- Preserve customer lifecycle states, restrictions, deceased or dormant status and legal holds where applicable.
- Integrate with KYC, sanctions, identity verification, CRM and master-data services.
- Apply data-quality, duplicate-detection, consent, privacy and retention controls.

A customer master record is not proof that KYC is complete. Identity evidence, risk assessment, beneficial ownership and ongoing monitoring may be held in specialist systems.

### 2.2 Product factory and parameterisation
A product factory allows authorised staff to define products without rewriting the transaction engine for every new offer. Configurable dimensions commonly include:
- currency, tenor, minimum and maximum balance or facility amount;
- interest or profit calculation method, day-count convention and rate index;
- fixed, floating, tiered, promotional and relationship pricing;
- fees, taxes, waivers, caps, floors and effective dates;
- repayment frequency, grace periods, amortisation and holiday calendars;
- eligibility, limits, collateral, covenants and approval rules;
- accounting events, posting templates and product-to-GL mappings;
- channels, customer segments, branch or legal-entity availability.

Configuration is executable business logic. It needs maker-checker approval, versioning, effective dating, impact analysis, regression testing and a controlled release process.

### 2.3 Deposit and account administration
A core may support current/checking accounts, savings, notice accounts, term deposits, certificates, recurring deposits, escrow or virtual accounts. Functions include opening and closure, holds, liens, dormancy, interest accrual, capitalisation, maturity, rollover, early withdrawal, statements, fees, limits and account restrictions.

Distinguish ledger balance, available balance, current balance, accrued interest, uncleared funds, holds and overdraft availability. Their definitions and customer display rules must be explicit.

### 2.4 Lending and credit servicing
Typical servicing functions include facility and tranche management, drawdowns, repayment schedules, interest accrual, principal allocation, fees, collateral links, guarantees, covenant dates, rescheduling, restructuring, prepayment, delinquency, collections, write-off and recovery.

Loan origination and credit decisioning may sit outside the core. The core should receive approved terms and enforce the contractual schedule and posting rules. A loan-management module is not automatically a complete credit-risk platform.

### 2.5 Transaction processing
The transaction engine validates authority, account status, product rules, limits, available funds, cut-off rules, duplicate requests and accounting mappings. It then records a durable financial event and exposes a traceable outcome to channels and downstream systems.

A robust transaction model defines:
- unique transaction and correlation identifiers;
- idempotency keys and duplicate-request behaviour;
- atomic debit/credit posting or an explicitly controlled multi-step workflow;
- value date, booking date, effective date and timestamp semantics;
- reversals, returns, cancellations, corrections and compensating entries;
- authorisation, posting, settlement and finality as distinct states;
- maker-checker and transaction limits;
- immutable audit history and evidence of who or what initiated the event.

### 2.6 Fees, interest, accruals and schedules
The platform should specify day-count conventions (for example ACT/365, ACT/360 or 30/360), rate reset rules, compounding, rounding, tax handling, calendars, holidays, accrual timing, capitalisation and backdated adjustments. The exact method is contractual and jurisdiction-specific. Small differences in rounding or effective dates can create material reconciliation differences at scale.

### 2.7 General ledger and financial accounting
The core may maintain a detailed sub-ledger and generate accounting events for a central general ledger, or it may own a larger portion of the ledger. The architecture must define:
- chart of accounts and account mapping;
- debit/credit rules and posting templates;
- product, branch, currency, legal entity and cost-centre dimensions;
- suspense and control accounts;
- accrual, fee, tax, impairment and write-off postings;
- inter-branch and intercompany entries;
- accounting periods, close, reopen and adjustment controls;
- reconciliation between customer sub-ledgers, control accounts and the GL.

A customer-facing balance is not a substitute for a balanced accounting record. Every financial event must be explainable from source event to journal entry to ledger balance.

## 3. Reference architecture

A typical logical flow is:

1. A channel or authorised system submits a command through an API gateway.
2. Identity, authentication, entitlement, consent, rate-limit and request validation are applied.
3. The core validates the customer, account, product, limits, funds and transaction state.
4. The transaction engine commits the financial event and balanced ledger postings.
5. The core returns a durable transaction reference and a defined status.
6. Business events are published for payment orchestration, notifications, fraud, data and reporting.
7. Reconciliation checks the core, payment processor, settlement account and general ledger.
8. Exceptions are investigated, resolved and evidenced under controlled workflows.

The diagram is logical, not a prescription that every bank must deploy separate microservices.

### 3.1 Architectural patterns

| Pattern | Characteristics | Benefits | Trade-offs |
|---|---|---|---|
| Mainframe / integrated monolith | Centralised transaction processing, tightly integrated modules, mature batch and online workloads | Predictable processing, mature controls, deep functional coverage | Specialist skills, change coupling, limited release flexibility, integration complexity |
| Modular monolith | One deployable platform with explicit internal modules and boundaries | Simpler operations than distributed microservices while improving domain separation | Shared runtime and release constraints remain |
| Service-oriented architecture | Business services exposed through controlled interfaces and integration middleware | Reuse, enterprise integration and staged decomposition | Governance and orchestration complexity |
| Microservices / cloud-native | Independently deployable services, APIs, event streams and elastic infrastructure | Independent scaling and release, composability, resilience options | Distributed consistency, observability, security and platform-engineering burden |
| Composable core | Product and capability modules assembled around defined contracts | Selective replacement and faster capability adoption | Integration, vendor coordination and end-to-end accountability |
| Coreless / thin-core | Ledger and transaction primitives separated from product, channel and workflow capabilities | Flexibility and domain-specific innovation | The bank must assemble and govern a larger set of critical components |
| Hybrid / coexistence | Legacy core runs alongside new products, channels or a new ledger during transition | Lower-risk incremental migration | Dual-running, data synchronisation and reconciliation complexity |

Do not treat microservices, containers or public cloud as automatic indicators of a modern or resilient bank. Architecture quality is measured by business continuity, accounting correctness, controlled change, recoverability and operational cost.

### 3.2 Synchronous APIs and asynchronous events
Use synchronous APIs when a caller needs a direct decision or durable command result. Use events for downstream notification, decoupled processing and data distribution. Define schema ownership, event versioning, ordering scope, replay, retention, dead-letter handling, consumer idempotency and delivery guarantees.

Do not assume end-to-end exactly-once processing simply because a broker advertises it. Design for duplicate delivery and safe retries. A transactional outbox or equivalent pattern can reduce the risk of committing a database change without publishing its event.

### 3.3 Data architecture
Separate the transactional store from analytical workloads. Use governed replication, change-data capture or event streams to feed reporting and analytics. Avoid uncontrolled direct writes to the core database. Define system-of-record ownership, data lineage, retention, encryption, masking, residency, quality rules and access logging.

## 4. The ledger: the non-negotiable control plane

### 4.1 Double-entry principles
Every posted journal must balance within its defined accounting scope and currency. A transfer between two customer accounts may create a debit to one customer liability and a credit to another, with additional settlement or interbank entries depending on the payment path.

A simplified illustration (not a universal posting template):

| Event | Debit | Credit |
|---|---|---|
| Customer deposits cash into a bank account | Cash / settlement asset | Customer deposit liability |
| Bank grants a loan and credits the borrower's deposit | Loan asset | Customer deposit liability |
| Customer pays a fee from a deposit account | Customer deposit liability | Fee income |
| Interest accrues on a customer deposit | Interest expense | Accrued interest payable / deposit liability |

Actual entries depend on the accounting policy, product contract, chart of accounts, tax rules and settlement arrangement.

### 4.2 Ledger invariants
- Debits equal credits for every balanced journal.
- Posted financial history is not silently overwritten.
- Reversals and corrections are explicit, linked and auditable.
- A transaction identifier cannot be applied twice where idempotency is required.
- Available balance follows documented holds, pending items and limit rules.
- Currency and legal-entity boundaries are respected.
- Reconciliation differences are visible, aged, owned and resolved.
- Time, value date and booking date are preserved consistently.

### 4.3 Ledger, sub-ledger and general ledger
A sub-ledger records detailed customer or product-level movements. The general ledger aggregates accounting balances by chart-of-account structure and dimensions. Reconciliation proves that the aggregated sub-ledger positions agree with the corresponding GL control accounts. A data warehouse is not a ledger and should not be used to repair an accounting source of truth.

### 4.4 Real-time, batch and end-of-day
Real-time posting does not eliminate scheduled processing. Interest accruals, maturity, delinquency, fees, statements, limits, regulatory snapshots and accounting close may still require scheduled jobs. A modern design makes job execution restartable, observable, partitionable and safe against duplicate execution.

## 5. Integrations and standards

| Standard / framework | Relevance to core banking | Important boundary |
|---|---|---|
| ISO 20022 | Financial business-message models and message definitions for payments, securities, cards, FX and other domains | It is not a core banking product or a guarantee of interoperability by itself |
| BIAN | Reference service landscape, business capability and semantic API model for banking architecture | It is a reference framework, not a turnkey implementation |
| OpenAPI | Machine-readable API contracts and developer tooling | A published API schema does not prove security or operational quality |
| OAuth 2.0 / OpenID Connect | Delegated authorisation and identity federation for API ecosystems | Token scope, client authentication, consent and threat model still require design |
| FIDO2 / WebAuthn | Phishing-resistant authentication patterns for customer and staff access | Authentication does not replace transaction authorisation or fraud controls |
| PCI DSS | Security requirements for environments that store, process or transmit payment-card data | Scope depends on card-data flows; it is not a general banking security certification |
| SWIFT messaging standards | Financial messaging and correspondent-banking connectivity | Messaging is distinct from settlement and legal finality |
| IFRS / local GAAP | Accounting treatment, recognition, measurement and disclosures | Product postings must map to the bank's approved accounting policies |
| Basel Framework | Prudential capital, liquidity, leverage and risk requirements | The CBS does not itself calculate or guarantee regulatory compliance |

## 6. Security, controls and operational resilience

A core banking platform is a critical service. Security and resilience must be designed across application, data, identity, infrastructure, supplier and operating processes.

### 6.1 Preventive and detective controls
- Role-based and attribute-based access, least privilege and privileged-access management.
- Maker-checker for sensitive customer, product, limit and accounting changes.
- Segregation of duties between development, deployment, operations and approval.
- Strong authentication, secure secrets, certificate lifecycle and key management.
- Encryption in transit and at rest, tokenisation or masking for sensitive data.
- Secure software development, code review, dependency and vulnerability management.
- Tamper-evident audit logs, time synchronisation and transaction traceability.
- Transaction velocity, anomaly, fraud and sanctions controls at the correct point in the flow.
- Database activity monitoring, backup protection and controlled emergency access.
- Supplier due diligence, subcontractor visibility, exit plans and data portability.

### 6.2 Resilience engineering
Define business service impact tolerances, recovery time objective (RTO), recovery point objective (RPO), maximum tolerable downtime and recovery dependencies. Test restoration, failover, regional loss, cyber recovery, data corruption, network partition and supplier failure. A successful infrastructure failover is not sufficient if ledger balances, payment status or downstream events become inconsistent.

Operational dashboards should cover both technical and financial health: latency and availability, posting failures, unbalanced journals, queue lag, reconciliation breaks, stale data, batch completion, settlement exceptions and customer-impacting incidents.

### 6.3 Third-party and cloud risk
Assess data location, subcontractors, concentration, privileged access, portability, audit rights, incident notification, resilience testing, service-level definitions, change management, termination assistance and tested exit. SaaS shifts some operating responsibilities to a provider; it does not transfer the bank's accountability for regulated services.

## 7. Core modernization and migration

The Federal Reserve Bank of Kansas City identifies three broad approaches: full replacement, component-based replacement and augmentation of the existing core. Each has different cost, time, coordination and execution risks.

### 7.1 Modernization options
1. **Full replacement:** migrate products, customers, accounts, balances, history and operational processes to a new platform. This can simplify the estate but concentrates delivery and migration risk.
2. **Component replacement:** replace a bounded domain such as deposits, lending or payments while retaining other core capabilities. Requires explicit ownership and reconciliation across systems.
3. **Augmentation / wrap-and-extend:** retain the core as the authoritative book while adding APIs, event distribution, digital channels, workflow or data services around it. Faster in some cases, but may preserve underlying constraints.
4. **Greenfield launch:** create a new bank, legal entity, product set or digital proposition on a new platform. It avoids some legacy migration but still requires integration, regulatory readiness and operating controls.
5. **Progressive coexistence:** run old and new cores in parallel by product, customer cohort, legal entity or geography with defined cutover and retirement gates.

### 7.2 Migration workstreams
- Current-state architecture, application inventory and dependency mapping.
- Product and contract inventory, including exceptions and localisations.
- Data profiling, cleansing, deduplication and ownership resolution.
- Customer, account, balance, transaction and reference-data mapping.
- Historical data strategy: migrate, archive, expose read-only or retain in a regulated repository.
- Chart-of-accounts and journal mapping.
- Payment, card, ATM, branch, treasury, AML, risk, reporting and third-party interface changes.
- Parallel run, balance reconciliation and business sign-off.
- Cutover rehearsal, freeze windows, rollback criteria and contingency operations.
- Training, operational readiness, customer communications and post-go-live hypercare.

### 7.3 Reconciliation gates
Do not sign off migration using record counts alone. Reconcile:
- customer and account population by status, product, currency and legal entity;
- opening and closing balances at account and control-account level;
- accrued interest, fees, taxes, arrears and maturity schedules;
- transaction history totals and selected transaction-level samples;
- loan principal, repayment schedule, delinquency and collateral relationships;
- suspense, transit, settlement and inter-branch accounts;
- GL trial balance and financial-statement mapping;
- payment instructions, pending items, returns and unresolved exceptions.

A migration should have quantified tolerances, named owners, evidence retention and formal acceptance. Unexplained differences must not be hidden in generic suspense balances.

## 8. Vendor and platform landscape

The list is a structured market map, not a league table. Confirm product name, current ownership, version, geography, deployment model, support lifecycle and reference clients during procurement.

| Provider / platform | Publicly described position | Evaluation questions |
|---|---|---|
| Temenos Core / Transact | Broad retail, business, corporate, treasury and Islamic banking capabilities; modular and SaaS options | Which modules and country models are included in the proposed scope? How are upgrades and customisations governed? |
| Oracle FLEXCUBE Universal Banking | Real-time universal banking platform with retail, corporate, investment and Islamic banking capabilities | Which release, local cluster, database and integration components are supported? What is the upgrade path? |
| Infosys Finacle Core Banking | Product factory, parameterisation, real-time processing, APIs and componentised architecture | What capabilities are native versus separately licensed? What is the migration and integration responsibility split? |
| TCS BaNCS for Banking | Banking platform with deposits, lending, payments, treasury, reconciliation and related services | Which BaNCS modules are in scope? How are service boundaries, cloud operations and implementation responsibilities divided? |
| FIS Modern Banking Platform | Cloud-enabled, modular and API-accessible core-modernisation platform | Which bank segments and products are supported in the target jurisdiction? What is the operating and exit model? |
| Fiserv DNA / Finxact / other cores | Portfolio of core platforms; Finxact is described as API-first, real-time and cloud-native | Do not treat all Fiserv cores as one architecture. Match product to bank size, geography and processing needs. |
| Thought Machine Vault Core | Cloud-native core with programmable product logic, ledger and event-driven capabilities | How are smart-contract changes tested, governed and rolled back? Which operational components remain bank-owned? |
| Mambu | Composable cloud banking platform with deposit, lending, ledger and API capabilities | Is the required functionality native, partner-provided or custom? What are tenant, data and service-level constraints? |
| 10x Banking | Cloud-native core platform for banks and financial institutions | Validate geography, product coverage, implementation references and service responsibility in the proposed deployment. |
| SBS | Banking software provider with core and lending capabilities across selected markets | Confirm regional fit, product version, local regulatory coverage and migration references. |
| Avaloq | Integrated banking and wealth-management technology, especially relevant to private banking and wealth contexts | Is the scope a full deposit-taking core or a wealth/front-to-back platform? |
| Jack Henry | Core and technology platforms serving U.S. banks and credit unions | Assess U.S.-specific scheme, regulatory, integration and institution-size fit. |
| Apache Fineract | Open-source core engine for client, product, account, loan, savings, transaction and ledger functions | Assess implementation, security hardening, hosting, support, localisation and integration effort. |

### 8.1 Do not confuse core platforms with adjacent tools
- **Digital engagement:** Backbase and similar platforms provide customer-facing digital experiences; they do not automatically replace the core ledger.
- **Origination and loan workflow:** nCino and LOS platforms may originate and manage workflows while the core services the booked account.
- **Payment orchestration:** payment hubs and switches connect rails and route payments; they are not necessarily the authoritative customer-account ledger.
- **Ledger infrastructure:** TigerBeetle is a financial transactions database; it is not a full universal banking suite.
- **Open-source financial inclusion stack:** Mifos and Apache Fineract provide core and surrounding capabilities, but implementation and operational readiness remain the institution's responsibility.

## 9. Open-source and practical engineering projects

| Project | What it is useful for | What it is not |
|---|---|---|
| [Apache Fineract](https://github.com/apache/fineract) | Studying a real core engine, customer and account domains, loan and deposit products, APIs, accounting and events | A fully operated bank-in-a-box |
| [Mifos X](https://github.com/openMF/mifos-x) and [Mifos Initiative](https://mifos.org/) | Exploring a financial-inclusion platform and operational workflows built around Fineract | A substitute for local licensing, security and implementation controls |
| [TigerBeetle](https://github.com/tigerbeetle/tigerbeetle) | Studying high-integrity financial transaction storage and ledger invariants | A universal banking product suite |
| [Adorsys Ledgers](https://github.com/adorsys/ledgers) | Examining account and ledger services in open-banking-oriented scenarios | A complete deposit-taking core |
| [Apache Fineract Backoffice UI](https://github.com/apache/fineract-backoffice-ui) | Exploring staff-facing workflows around Fineract | The Fineract transaction engine itself |
| [Apache Camel](https://github.com/apache/camel) | Integration patterns, routing and transformation between enterprise systems | A banking ledger or core |

Check each project's current release, security advisories, maintainers, licence and production-readiness before adoption. A repository's existence or a successful demo is not evidence that it is secure or fit for a regulated production environment.

## 10. Procurement and platform selection

### 10.1 Requirements before vendor demos
Create a requirements catalogue covering:
- bank type, legal entities, countries, currencies and customer segments;
- deposit, lending, corporate, Islamic, treasury and payment products;
- transaction volumes, peak concurrency, latency and availability;
- real-time, batch, intraday and end-of-day requirements;
- accounting, regulatory reporting and audit evidence;
- APIs, events, ISO 20022, payment rails and ecosystem integrations;
- deployment, data residency, encryption and operational model;
- configuration, customisation, upgrade and release governance;
- migration, archival, coexistence and exit requirements;
- service support, incident response, RTO/RPO and resilience testing.

### 10.2 Weighted evaluation model
Set weights with business, operations, finance, risk, security, architecture and procurement. A useful starting scorecard is:
- Functional and product coverage: 20%
- Ledger, accounting and transaction integrity: 15%
- Architecture, APIs and integration: 15%
- Security, resilience and regulatory controls: 15%
- Migration and implementation risk: 10%
- Total cost of ownership: 10%
- Vendor viability, support and ecosystem: 10%
- Usability, configuration and change agility: 5%

These are illustrative weights, not a universal benchmark. A bank with a complex ledger or high systemic importance should increase the weight on integrity, resilience and migration risk.

### 10.3 Total cost of ownership
Model the full lifecycle, not only licence or subscription price:
- software licence, subscription, modules and usage charges;
- implementation partner, configuration and custom development;
- data migration, cleansing, archive and reconciliation;
- cloud, compute, database, network, storage and observability;
- security tooling, audit, penetration tests and resilience exercises;
- integration, API gateway, event broker and third-party licences;
- internal engineering, operations, product, risk and control staff;
- testing environments, release management and training;
- upgrades, regulatory changes, support and incident costs;
- exit, data extraction, transition and decommissioning.

A low initial quote can conceal high integration, customisation and operating costs. Compare five-to-ten-year scenarios, including volume growth, inflation, FX, vendor price changes and a credible exit path.

## 11. Implementation lifecycle

1. **Strategy and target operating model:** define outcomes, scope, accountability, product strategy and risk appetite.
2. **Discovery and architecture:** map current processes, systems, data, interfaces, controls and constraints.
3. **Requirements and procurement:** produce traceable requirements, demonstrations, reference checks and commercial terms.
4. **Solution design:** approve product, data, accounting, integration, security and operational designs.
5. **Configuration and build:** configure products, workflows, interfaces, reports and controls with versioned changes.
6. **Testing:** execute unit, integration, contract, performance, security, resilience, migration, accounting and user-acceptance tests.
7. **Migration rehearsal:** run repeated data conversion, parallel processing and reconciliation with quantified acceptance criteria.
8. **Operational readiness:** train staff, approve runbooks, service levels, access, monitoring, recovery and incident procedures.
9. **Cutover and hypercare:** execute controlled migration, monitor customer and financial outcomes, resolve exceptions and maintain rollback contingencies.
10. **Continuous improvement:** manage releases, product changes, technical debt, cost, controls, resilience and vendor performance.

## 12. Performance and control metrics

| Metric | Definition / interpretation | Why it matters |
|---|---|---|
| Posting success rate | Valid financial commands posted successfully ÷ valid commands received | Measures transaction-engine reliability |
| Posting latency p95/p99 | 95th / 99th percentile end-to-end posting time | Reveals tail latency hidden by averages |
| Reconciliation break rate | Unmatched or unbalanced records ÷ records expected to reconcile | Measures financial-control quality |
| Aged reconciliation breaks | Count and value of open breaks by age bucket | Highlights unresolved financial exposure |
| Duplicate-posting rate | Confirmed duplicate financial postings ÷ total postings | Tests idempotency and retry safety |
| Batch completion rate | Scheduled jobs completed within the agreed window ÷ scheduled jobs | Measures close and operational readiness |
| Straight-through processing | Eligible transactions completed without manual intervention ÷ eligible transactions | Measures automation and exception burden |
| Change failure rate | Production changes causing incident, rollback or hotfix ÷ production changes | Measures release quality |
| Mean time to restore | Average time to restore a service after an incident | Measures operational recovery |
| RTO / RPO attainment | Actual recovery time and data loss compared with approved objectives | Tests recoverability against business needs |
| Cost per account / transaction | Allocated platform cost ÷ active accounts or processed transactions | Supports efficiency and TCO analysis |
| Product launch lead time | Approved product concept to production availability | Measures product agility |
| Availability | Time the defined business service is usable ÷ agreed service window | Must be defined at service level, not only infrastructure level |

Always publish numerator, denominator, scope, exclusions, reporting window and source system. A low exception percentage can still represent a material monetary exposure.

## 13. Applied case studies and practical labs

### Lab A — Design a minimal bank core
Model customer, product, account, transaction, journal, schedule and GL entities. Define primary keys, lifecycle states, currency, value date, audit fields and invariants. Build test cases for deposit, withdrawal, transfer, loan drawdown, repayment, interest accrual, fee, reversal and failed transaction.

### Lab B — Trace one payment end to end
Follow a customer transfer from channel request through authentication, core posting, payment hub, clearing, settlement, beneficiary posting, notification and reconciliation. Mark where the payment is authorised, booked, settled, returned and final.

### Lab C — Reconciliation and exception management
Generate deliberately mismatched records across core, payment processor and GL. Classify timing differences, duplicate events, missing messages, rejected payments, wrong amounts and mapping errors. Build ageing, ownership, escalation and closure evidence.

### Lab D — Core migration strategy
Choose a product domain and compare full replacement, component replacement and augmentation. Build a dependency map, migration ledger, parallel-run plan, customer communication plan and rollback trigger.

### Lab E — Vendor selection
Score two enterprise suites and one cloud-native platform against a documented target bank. Use a weighted scorecard, proof-of-concept scenarios, reference checks, contract clauses and five-year TCO. Explain why the highest score is not automatically the lowest-risk choice.

### Lab F — Resilience tabletop
Simulate a regional outage, corrupted ledger data, compromised privileged account, payment-processor outage and cloud-provider disruption. Define decision rights, customer impact, transaction recovery, reconciliation, communications and regulatory escalation.

## 14. Research and learning resources

### Independent and institutional references
- [Federal Reserve Bank of Kansas City — Core Banking Systems and Options for Modernization](https://www.kansascityfed.org/research/payments-system-research-briefings/core-banking-systems-and-options-for-modernization/) — clear comparison of full replacement, component replacement and augmentation.
- [BIAN Service Landscape](https://bian.org/deliverables/service-landscape/) — reference service domains and banking interoperability architecture.
- [BIAN Deliverables](https://bian.org/deliverables/) — API portal, Coreless Banking and adoption resources.
- [ISO 20022](https://www.iso20022.org/about-iso-20022) — official explanation of the financial messaging standard and repository.
- [ISO 20022 Message Catalogue](https://www.iso20022.org/catalogue-messages) — approved message definitions and related documentation.
- [BIS Financial Market Infrastructures](https://www.bis.org/committees/cpmi/overview) — policy and standards context for payment, clearing and settlement infrastructure.
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework) — cybersecurity governance and risk-management reference.
- [Basel Framework](https://www.bis.org/basel_framework/) — prudential standards relevant to the bank's operating and risk environment.

### Official platform documentation
- [Apache Fineract documentation](https://fineract.apache.org/docs/stable/) — architecture, APIs, deployment, events, data model and integration boundaries.
- [Apache Fineract project](https://fineract.apache.org/) — project overview, downloads and security guidance.
- [Temenos Core](https://www.temenos.com/products/core-banking/) — official product capabilities and modernization material.
- [Oracle FLEXCUBE documentation](https://docs.oracle.com/en/industries/financial-services/flexcube/index.html) — versioned product documentation libraries.
- [Oracle FLEXCUBE Universal Banking](https://www.oracle.com/financial-services/banking/flexcube/core-banking-software/) — official product scope and feature descriptions.
- [Infosys Finacle Core Banking](https://www.finacle.com/solution/core-banking-solution/) — official platform overview and architecture positioning.
- [TCS BaNCS](https://www.tcs.com/what-we-do/products-platforms/tcs-bancs) — banking, capital-markets and insurance platform overview.
- [FIS Modern Banking Platform](https://www.fisglobal.com/products/fis-modern-banking-platform) — modular core-modernization offering.
- [Fiserv Core Platforms](https://www.fiserv.com/en/solutions/core-platforms-for-banks.html) — DNA, Finxact and other core platform positioning.
- [Thought Machine Vault Core](https://www.thoughtmachine.net/vault-core) — cloud-native programmable core platform.
- [Mambu Documentation](https://docs.mambu.com/docs/) — cloud banking, deposits, lending, APIs and integrations.

### Technical foundations
- [Designing Data-Intensive Applications](https://dataintensive.net/) — distributed systems, data consistency, event processing and reliability.
- [Martin Fowler — Patterns of Distributed Systems](https://martinfowler.com/articles/patterns-of-distributed-systems/) — practical patterns for distributed-system design.
- [OWASP API Security](https://owasp.org/www-project-api-security/) — API threat and control reference.
- [FIDO Alliance](https://fidoalliance.org/passkeys/) — phishing-resistant authentication concepts.

## 15. Glossary

| Term | Meaning |
|---|---|
| CBS | Core Banking System |
| System of record | Authoritative system responsible for a defined data object or transaction record |
| Sub-ledger | Detailed ledger supporting a product, customer or operational domain |
| GL | General ledger |
| Posting | Recording a financial event and its accounting entries |
| Value date | Date used to determine financial value, interest or settlement treatment |
| Booking date | Accounting date on which an entry is recorded |
| Idempotency | Property that repeating the same authorised request does not create unintended duplicate effects |
| Reconciliation | Comparing independent records and resolving differences |
| STP | Straight-through processing |
| EOD / COB | End of day / close of business processing |
| RTO | Recovery time objective |
| RPO | Recovery point objective |
| TCO | Total cost of ownership |
| LOS | Loan origination system |
| Payment hub | Platform for payment validation, routing, orchestration and connectivity |
| Coreless banking | Architectural approach that decomposes traditional core capabilities into interoperable services |



## 16. Core banking operating model and accountability

A core is not operated by technology teams alone. Its control environment spans product owners, operations, finance, risk, compliance, security, architecture, data governance, procurement and third-party management. Define a service owner for each critical banking service and an accountable owner for each authoritative data domain.

| Operating domain | Accountable outcomes | Minimum evidence |
|---|---|---|
| Product and parameter governance | Contract terms, eligibility, pricing, accruals and product lifecycle are correct | Approved product specification, version history, test evidence and effective-date record |
| Transaction operations | Valid transactions are processed once, traceably and within agreed service levels | Transaction journal, exception queue, operator log and service dashboard |
| Finance and accounting | Sub-ledgers reconcile to control accounts and the general ledger | Reconciliation results, trial balance, suspense ageing and signed close |
| Technology operations | Capacity, availability, change and recovery remain controlled | SLO reports, deployment records, capacity tests and recovery evidence |
| Security and access | Only authorised identities can perform approved actions | Access recertification, privileged-session logs, SoD matrix and security testing |
| Data governance | Critical data is accurate, traceable, protected and fit for use | Data ownership map, lineage, quality controls, retention and access logs |
| Supplier management | Outsourced components remain observable, recoverable and replaceable | Due diligence, subcontractor register, exit plan, audit rights and tested portability |

### 16.1 Separate technical and financial service health

A green infrastructure dashboard does not prove that the bank is financially correct. Monitor at least four distinct layers:

1. **Technical availability:** whether a service endpoint, database, queue or runtime is reachable.
2. **Transaction integrity:** whether authorised commands produce the intended durable and non-duplicated postings.
3. **Financial reconciliation:** whether internal records agree with sub-ledgers, GL, payment processors and settlement accounts.
4. **Customer outcome:** whether customers see accurate balances, transaction status, statements, fees and payment outcomes.

Service objectives should include business measures such as successful account servicing, timely payment status and completion of critical close jobs, not only server uptime.

## 17. Product configuration, accounting and lifecycle edge cases

Product configuration is a high-risk control surface because a single parameter can affect thousands or millions of accounts. The product specification should state the contractual rule, accounting treatment, customer disclosure, operational owner, effective date and test cases.

Test boundary conditions explicitly:

- Leap years, month-end, year-end, public holidays and non-business-day maturity.
- Rate changes effective before, on or after a payment date.
- Negative, zero, tiered, capped and floored rates where legally and contractually permitted.
- Day-count conventions, compounding frequency, rounding precision and currency minor units.
- Partial repayment, overpayment, prepayment, missed instalment, grace period and restructuring.
- Dormant accounts, deceased customers, legal holds, garnishments and sanctions restrictions.
- Backdated corrections, reversals, returned payments and duplicate inbound messages.
- Product migration where legacy contracts contain exceptions not represented in the target product factory.

For every material parameter, retain a before-and-after value, approver, reason, effective timestamp, impacted population and regression-test result. Avoid undocumented database updates as a substitute for controlled product configuration.

### 17.1 Islamic banking product support

A core used by an Islamic bank must support the actual contract and its lifecycle, not merely rename interest fields. Depending on the product and jurisdiction, configuration may need to represent Murabaha cost and profit, Ijarah rental schedules and asset events, Musharakah or Mudarabah profit allocation, agency arrangements, purchase and sale sequence, ownership or possession evidence, late-payment treatment and Shariah approval references.

The system should preserve contract version, asset linkage where relevant, event sequence, profit calculation, accounting mapping, customer disclosure and exception approval. Shariah compliance remains a matter of legal documentation, governance and actual execution. A software label or vendor feature statement is not proof of compliance.

## 18. Performance engineering and production assurance

Capacity planning must be based on workload shape, not a single headline transactions-per-second figure. Model normal, peak, seasonal, end-of-month, payroll, campaign, market-stress and recovery workloads. Distinguish read traffic, balance inquiries, authorisations, financial postings, batch jobs, event consumers and reconciliation workloads.

A representative non-production test programme should include:

- **Load testing:** expected sustained workload and service-level objectives.
- **Stress testing:** behaviour beyond expected peak and identification of saturation points.
- **Soak testing:** memory, connection, queue and storage behaviour over extended periods.
- **Spike testing:** abrupt surges and recovery after burst traffic.
- **Failover testing:** database, application, network, region and dependency loss.
- **Data-volume testing:** realistic account, transaction-history, index and archive sizes.
- **Batch-window testing:** simultaneous online traffic and close-of-business workloads.
- **Correctness testing:** ledger invariants, idempotency, ordering, reversals and reconciliation under failure.

Report p50, p95 and p99 latency by transaction type. Averages conceal tail latency. Report throughput together with error rate, retry rate, queue lag, database contention and reconciliation outcomes. A fast system that posts duplicates or loses accounting events is not a successful system.

### 18.1 Production-readiness gates

Before go-live, require signed evidence for functional completeness, financial reconciliation, security testing, resilience, performance, data migration, operational staffing, customer communication, regulatory approval where required, supplier readiness and rollback feasibility. A successful demonstration or proof of concept is not production-readiness evidence.

## 19. Procurement, contracts and exit strategy

A vendor evaluation should identify the exact legal contracting entity, product name, release, modules, deployment model, hosting region, subcontractors and support boundaries. Obtain a written responsibility matrix for the bank, software vendor, cloud provider, systems integrator and payment partners.

Contract review should address:

- Data ownership, export formats, portability, retention and verified deletion.
- Service levels, maintenance windows, incident severity and notification deadlines.
- Recovery commitments, recovery-test participation and evidence access.
- Security assurance, penetration-test summaries, vulnerability remediation and audit rights.
- Subcontractor approval, location changes and fourth-party dependencies.
- Upgrade policy, backward compatibility, customisation support and end-of-life notice.
- Intellectual property, escrow or continuity arrangements where appropriate.
- Termination assistance, transition support, data extraction and exit testing.
- Pricing indexation, usage metrics, minimum commitments and change-request rates.

A credible exit plan is not a paragraph in a contract. It is an executable process that the bank has tested against realistic data volumes, time limits, staffing and alternative-provider capacity.

## 20. Core banking research and market comparison

Vendor landscapes change through product renaming, acquisitions, divestitures, cloud partnerships and changes in geographic focus. Maintain a dated evidence register rather than a static league table. For each platform record the official product page, current documentation, release or lifecycle information, deployment options, supported jurisdictions, reference customers, implementation partners and unresolved due-diligence questions.

Use analyst research as a shortlist input, not a substitute for a bank-specific fit assessment. Gartner's 2026 European retail core banking critical-capabilities abstract identifies composability, cloud nativeness, functional granularity, interoperability, roadmap viability, value for money and experience across bank sizes as comparison dimensions. Its vendor inclusion list is not a universal ranking and does not establish suitability for a different jurisdiction or operating model.

A useful market map distinguishes at least:
- Enterprise universal-bank suites and large-bank core platforms.
- U.S. community-bank and credit-union processing platforms.
- Cloud-native and composable cores for digital banks and new propositions.
- Specialist private-banking, wealth and securities platforms.
- Open-source core engines and implementation ecosystems.
- Adjacent ledgers, payment hubs, digital-engagement layers and API platforms.

Do not compare unlike products as if they were interchangeable. Record whether a platform is a complete deposit-taking core, a lending engine, a ledger primitive, a digital channel, a payment processor or a specialist wealth system.

### Additional market and technical references

- [Gartner — Critical Capabilities for Retail Core Banking Systems, Europe (13 August 2026)](https://www.gartner.com/en/documents/8261357) — analyst comparison dimensions and product inclusion; full research may require a subscription.
- [Federal Reserve Bank of Kansas City — Core Banking Systems and Options for Modernization](https://www.kansascityfed.org/research/payments-system-research-briefings/core-banking-systems-and-options-for-modernization/) — independent modernization options and implementation trade-offs.
- [Apache Fineract stable documentation](https://fineract.apache.org/docs/stable/) — versioned architecture and deployment reference; consult the selected release and its security guidance.
- [Temenos Core](https://www.temenos.com/products/core-banking/) — official product scope, modular capabilities and SaaS positioning.
- [Infosys Finacle Core Banking](https://www.finacle.com/solution/core-banking-solution/) — official product overview and core-modernization positioning.
- [Oracle FLEXCUBE](https://www.oracle.com/financial-services/banking/flexcube/) — official universal-banking product overview.
- [TCS BaNCS](https://www.tcs.com/what-we-do/products-platforms/tcs-bancs) — official banking and financial-services platform portfolio.

## Editorial and implementation caveats

- A vendor feature claim is not independent proof of performance, resilience or regulatory suitability.
- Product names, ownership, version numbers and commercial availability can change. Recheck official vendor sources during procurement.
- Regulatory requirements must be mapped to the bank's actual legal entities and jurisdictions.
- ISO 20022, BIAN and API standards improve common language and interoperability but do not by themselves guarantee secure or correct implementations.
- Open-source code requires security review, implementation capability, operational ownership and a support strategy.
- This handbook distinguishes a platform's technical capability from a bank's legal authority to accept deposits, lend, issue payment instruments or hold customer assets.
