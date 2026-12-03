# Open-Source Banking and Financial Infrastructure Map

**Review date:** 2026-12-03  
**Purpose:** Technical discovery and architecture orientation, not a production-readiness certification.

## 1. Architecture layers

| Layer | Representative projects | What the layer does |
|---|---|---|
| Core banking | [Apache Fineract](https://github.com/apache/fineract), [Mifos](https://mifos.org/) | Customer accounts, savings, lending, servicing and core financial workflows |
| Ledger and transaction recording | [Formance Ledger](https://github.com/formancehq/ledger), [TigerBeetle](https://github.com/tigerbeetle/tigerbeetle) | Posting, transaction integrity and high-volume financial record keeping |
| Payment orchestration | [Hyperswitch](https://github.com/juspay/hyperswitch) | Routing and coordinating payment processors and payment operations |
| Payment infrastructure and interoperability | [Mojaloop](https://mojaloop.io/), [Moov](https://github.com/moov-io) | Payment-network interoperability, ACH and financial messaging components |
| Open banking and API architecture | [Open Bank Project](https://www.openbankproject.com/), [BIAN](https://bian.org/), [FDX](https://financialdataexchange.org/) | Bank API ecosystems, service-domain architecture and permissioned financial-data sharing |
| Financial data and research | [OpenBB](https://github.com/OpenBB-finance/OpenBB) | Accessing, standardizing and analyzing market and economic data |
| Financial software collaboration | [FINOS](https://www.finos.org/) | Open-source collaboration, shared tooling and standards for financial services |

## 2. Do not confuse these product types

- A core banking engine is not a payment switch.
- A ledger database is not automatically a complete general ledger or bank core.
- A payment orchestrator does not itself provide every payment rail.
- An open banking API layer normally connects to an existing bank system; it does not replace the core.
- A developer library is not a complete deployable banking platform.
- A repository being public does not prove that every component is open source or suitable for commercial deployment.

## 3. Project qualification checklist

Before selecting a project for a prototype or production architecture, inspect:

1. **License:** Read the repository's current LICENSE file and component-level notices. Check whether hosted use, redistribution, modifications or commercial deployment have additional conditions.
2. **Maintenance:** Review recent releases, commits, issue response, security advisories and the number of active maintainers.
3. **Architecture:** Identify the system boundary, data ownership, ledger semantics, APIs, event model and supported deployment topology.
4. **Correctness:** Look for accounting invariants, idempotency, concurrency controls, audit trails, reconciliation and failure recovery.
5. **Security:** Review authentication, authorization, key management, secrets handling, dependency scanning and security disclosure practices.
6. **Interoperability:** Check ISO 20022, ISO 8583, ACH, SEPA, SWIFT, local payment schemes and API standards only where relevant.
7. **Operations:** Evaluate observability, backup and restore, disaster recovery, upgrades, capacity planning and support model.
8. **Regulatory fit:** Confirm whether the implementation supports the controls required in the target jurisdiction. Software alone does not confer regulatory compliance.

## 4. Practical evaluation scenarios

### Student or research prototype
Use a sandbox or local deployment, synthetic data and a narrow workflow. Document assumptions and avoid presenting the result as a regulated banking system.

### FinTech product prototype
Define the ledger boundary, customer identity model, consent, reconciliation, payment partners and data-protection obligations before selecting components.

### Financial institution modernization
Run architecture, security, procurement, legal, risk and operational due diligence. A proof of concept is not evidence of production readiness.

## 5. Licensing and status policy

This map does not make a blanket claim that all listed projects are OSI-approved open source, actively maintained or production-ready. Licenses and product boundaries can change. Verify the upstream repository and release metadata at the time of adoption. In particular, review component-level licensing for projects with multiple engines or enterprise editions.

## 6. Primary project links

- [Apache Fineract repository](https://github.com/apache/fineract)
- [Fineract documentation](https://fineract.apache.org/docs/stable/)
- [Mifos documentation](https://mifos.org/resources/docs/)
- [Mojaloop](https://mojaloop.io/)
- [Hyperswitch repository](https://github.com/juspay/hyperswitch)
- [Moov repositories](https://github.com/moov-io)
- [Formance Ledger repository](https://github.com/formancehq/ledger)
- [TigerBeetle repository](https://github.com/tigerbeetle/tigerbeetle)
- [OpenBB repository](https://github.com/OpenBB-finance/OpenBB)
- [BIAN](https://bian.org/)
- [Financial Data Exchange](https://financialdataexchange.org/)
- [FINOS](https://www.finos.org/)
