# 19. AML, KYC and Financial Crime

> **Scope and use.** This handbook is an educational and operational reference for banks, payment firms, fintechs, virtual-asset service providers, supervisors, investigators and researchers. It explains how to prevent, identify, investigate and report financial crime. Typologies are described from a detection and control perspective, not as instructions for concealing proceeds or evading controls. A red flag is a reason to assess context, not proof of wrongdoing.

**Editorial baseline:** 4 December 2026. Laws, sanctions lists, regulatory interpretations and vendor capabilities change frequently. Always verify the current consolidated text and local implementation before relying on a legal conclusion.

## 1. The financial-crime control universe

AML is one part of a broader financial-crime compliance (FCC) programme. A mature programme brings together:

- **AML:** prevention and detection of money laundering and handling of criminal proceeds.
- **CFT/CTF:** countering terrorist financing, including the misuse of legitimate and illicit funds.
- **CPF:** countering proliferation financing and sanctions evasion connected with proliferation.
- **KYC / CDD / EDD:** knowing the customer, identifying beneficial owners, understanding purpose and expected activity, and applying enhanced measures where risk warrants.
- **Sanctions compliance:** screening customers, beneficial owners, counterparties, vessels, goods, banks, payment messages and transactions against applicable restrictive measures.
- **Fraud and scam controls:** payment fraud, account takeover, authorised push-payment scams, identity fraud, mule accounts and internal fraud.
- **ABC:** anti-bribery and corruption, including politically exposed persons, public procurement and third-party risk.
- **Tax crime and illicit finance:** tax evasion, concealment of taxable assets, false invoicing and abuse of corporate structures.
- **Market abuse and securities crime:** insider dealing, manipulation, market misconduct and misuse of confidential information.
- **Human trafficking, migrant smuggling, drug trafficking, wildlife crime, cybercrime and organised crime:** predicate offences whose proceeds may enter the financial system.
- **Trade-based financial crime:** trade-based money laundering (TBML), customs fraud, sanctions evasion, dual-use goods diversion and invoice manipulation.

These disciplines overlap but are not interchangeable. A sanctions hit, fraud alert, suspicious transaction report and confirmed criminal offence are different outcomes with different legal tests and escalation routes.

## 2. International standards and institutions

### FATF

The Financial Action Task Force (FATF) sets the global AML/CFT/CPF standards. Its 40 Recommendations cover risk assessment, national coordination, money-laundering offences, confiscation, terrorist financing, targeted financial sanctions, preventive measures, beneficial ownership, financial intelligence units, law-enforcement powers, international cooperation, supervision and virtual assets.

High-value recommendations to study include R.1 (risk-based approach), R.3 (money laundering offence), R.4 (confiscation), R.5 (terrorist financing), R.6–7 (targeted financial sanctions), R.10–12 (CDD, records and PEPs), R.15 (new technologies and virtual assets), R.16 (payment transparency), R.20–21 (suspicious transaction reporting and tipping-off), R.22–23 (DNFBPs), R.24–25 (beneficial ownership), R.26–28 (supervision), R.29 (FIUs), R.30–31 (law enforcement), R.32 (cash couriers), R.35 (sanctions), R.36–40 (international instruments and cooperation).

Use the current consolidated Recommendations and Interpretive Notes, not an old PDF copied into a training deck. FATF mutual evaluation reports, follow-up reports, country risk statements, typology reports and guidance explain how standards are assessed in practice.

### Other global bodies

- **UNODC:** organised crime, drug trafficking, corruption, asset recovery, illicit financial flows and the Stolen Asset Recovery (StAR) initiative.
- **Egmont Group:** cooperation and information exchange among financial intelligence units.
- **Basel Committee / BCBS:** sound management of ML/TF risks in banks and supervisory expectations.
- **Wolfsberg Group:** practical banking guidance on risk-based AML, correspondent banking, sanctions screening, transaction monitoring, payment transparency and effectiveness.
- **IMF and World Bank:** national risk assessments, financial-sector integrity, technical assistance and AML/CFT assessment methodology.
- **Interpol and Europol:** cross-border organised crime, financial intelligence, asset tracing and operational coordination.
- **OECD:** tax transparency, beneficial ownership, bribery, corruption and illicit financial flows.
- **IOSCO:** securities-market integrity and cooperation between securities regulators.
- **FATF-style regional bodies:** APG, MONEYVAL, MENAFATF, ESAAMLG, GAFILAT, GIABA, CFATF and EAG.

## 3. The end-to-end AML operating model

A bank-wide programme should be designed as a lifecycle rather than a collection of disconnected screening tools.

1. **Enterprise-wide risk assessment (EWRA):** assess customer, product, service, channel, geography, transaction, delivery, legal-entity and third-party risks. Document inherent risk, control strength and residual risk.
2. **Governance and risk appetite:** board-approved policy, accountable senior management, independent compliance oversight, clear escalation, three-lines responsibilities and sufficient resources.
3. **Customer identification and verification:** identify natural persons and legal entities, verify evidence, validate authority to act and establish beneficial ownership.
4. **Customer due diligence:** understand the purpose and intended nature of the relationship, expected activity, source of funds and, where proportionate, source of wealth.
5. **Risk classification:** apply a documented model with explainable factors and human review. Avoid treating nationality, occupation, sector or geography as proof of criminality.
6. **Screening:** PEP, sanctions, adverse media and internal watchlists at onboarding and on an ongoing basis, with event-driven rescreening after list changes or material profile changes.
7. **Transaction monitoring:** monitor activity against customer context, expected behaviour, typologies, counterparties, channels and network relationships.
8. **Alert triage and investigation:** enrich alerts with KYC, account history, linked entities, payment data, open-source information and prior cases. Record evidence and alternative explanations.
9. **Suspicious activity reporting:** submit STR/SAR or equivalent reports to the competent FIU where the applicable legal threshold is met. Do not confuse internal suspicion with a judicial finding.
10. **Restrictive action and exit:** hold, reject, freeze, block, restrict or terminate only where legal authority, sanctions requirements, contract and internal policy support the action.
11. **Recordkeeping and audit trail:** retain identity evidence, decisions, screening results, alerts, investigations, approvals and reports for the legally required period.
12. **Independent testing and remediation:** test design and operating effectiveness, validate models, measure backlogs, investigate root causes and track issues to closure.

### Three lines and accountability

The business owns customer and transaction risk. Operations and first-line control teams perform onboarding, screening and alert handling. The second line sets policy, challenges risk acceptance, monitors compliance and escalates material issues. Internal audit independently assesses governance and control effectiveness. Outsourcing a tool or process does not outsource the institution's accountability.

## 4. KYC, CDD and identity assurance

### Individual onboarding

A defensible identity process combines multiple independent signals rather than trusting a single document or biometric match:

- Capture the customer's legal name, date of birth, nationality or nationalities where legally relevant, residential address and identity-document details.
- Validate document authenticity, expiry, security features and consistency of fields.
- Verify that the person presenting the document is its legitimate holder using proportionate liveness and face comparison controls.
- Check address and contact-channel evidence using reliable, lawful sources.
- Verify phone or email possession through a challenge-response process. A verified phone number proves control of that channel at that moment; it does **not** prove legal identity or ownership of a national ID.
- Apply PEP, sanctions, adverse-media and internal-list screening.
- Assess device, session, IP, geolocation and behavioural signals as fraud indicators, subject to privacy and proportionality requirements.
- Record evidence provenance, verification method, confidence, exceptions and manual-review decisions.

### National ID and mobile-number matching

National-ID-to-mobile matching is jurisdiction-specific. In Iran, access to the relevant authoritative identity and telecom verification services depends on legal authority, approved integration and current rules. A bank should not infer that a mobile number belongs to an applicant merely because the applicant can receive an SMS. It should use an authorised source to establish the required relationship, minimise the returned attributes and retain a traceable verification result. Do not scrape, buy or repurpose personal data from unofficial sources.

### Face matching, liveness and biometrics

Separate four distinct questions: document authenticity, face similarity, liveness/presentation-attack detection and identity proofing. Measure false acceptance and false rejection by relevant demographic and operating conditions. Provide an accessible fallback for customers who cannot use biometrics. Biometrics are sensitive personal data in many jurisdictions; apply lawful basis, purpose limitation, data minimisation, retention limits, security and vendor oversight. A high face-match score alone is not proof of identity.

### Legal entities and beneficial ownership

Identify the entity, registration status, business purpose, directors, authorised signatories, ownership chain and persons exercising ultimate effective control. Trace ownership through intermediate entities until natural-person beneficial owners or the applicable control test is reached. Compare registry data, constitutional documents, shareholder registers, licences, financial statements and credible independent sources. Record the calculation, evidence date, unresolved gaps and rationale for any exception.

### Enhanced due diligence

EDD is appropriate where risk is higher, for example certain PEP relationships, complex ownership, high-risk geographies, unusual wealth profiles, correspondent banking, high-risk sectors, private banking, cross-border structures or unexplained activity. Measures can include senior approval, corroborated source of wealth/funds, deeper ownership analysis, more frequent reviews, tighter limits and enhanced monitoring. Apply current law and a documented risk rationale.

## 5. PEPs, sanctions and adverse media

**PEP screening** should cover the relevant domestic and foreign PEP categories, family members and close associates as defined by local law. PEP status is a risk factor, not evidence of corruption. Establish role, dates in office, relationship, jurisdiction, credible allegations, source of wealth/funds and approval requirements. Apply the legally required treatment after a person leaves public office.

**Sanctions screening** is not a single name-search exercise. Depending on the applicable regime, screen customers, beneficial owners, controllers, directors, counterparties, banks, payment messages, vessels, aircraft, goods and relevant ownership/control relationships. Distinguish list-based asset freezes from sectoral restrictions, trade restrictions, correspondent-account restrictions and other prohibitions. A name match must be resolved using identifiers and ownership/control rules, not name similarity alone.

**Adverse media** requires source quality, recency, allegation status, corroboration, relevance, identity resolution and a record of the analyst's conclusion. Distinguish conviction, charge, investigation, civil finding, credible reporting, allegation and unsubstantiated content. Do not turn adverse-media keywords into automatic guilt labels.

## 6. Money-laundering stages and typologies: a detection lens

The familiar placement, layering and integration model is useful for teaching but real cases rarely follow a neat three-stage sequence. Proceeds may move through several channels, jurisdictions and asset classes, and legitimate and illicit funds can be commingled.

### Cash-intensive businesses

Sectors such as restaurants, car washes, convenience stores, bars, salons, casinos, construction, transport and certain retail businesses can have substantial cash activity. The control question is not whether the business handles cash. It is whether declared turnover, staffing, premises, customer volume, inventory, margins, tax filings, deposits and payment mix are commercially coherent. Compare bank deposits with point-of-sale data, accounting records, invoices, payroll, tax information and sector benchmarks where lawful.

### Shell companies and opaque ownership

Companies with limited independent operations are not automatically illicit. Risk rises when ownership is opaque, directors are nominees without a credible explanation, addresses are shared across unrelated entities, business purpose is vague, activity is inconsistent with declared operations or funds move through entities without an economic rationale. Verify beneficial ownership and the commercial substance of transactions.

### Trade-based money laundering

TBML exploits the complexity of international trade and the difficulty of independently verifying goods, services, prices and counterparties. Typologies include mispricing, over- or under-invoicing, multiple invoicing, false descriptions, phantom shipments, unusual routing, inconsistent quantities and third-party payments without a clear rationale. Detection requires joined-up analysis of invoices, purchase orders, bills of lading, customs declarations, insurance, shipping data, commodity prices, counterparties and payment flows. A single price deviation is not conclusive because quality, Incoterms, freight, insurance, financing and market timing affect prices.

### Real estate, luxury goods and high-value assets

Property, art, jewellery, precious metals, vehicles, yachts and other high-value goods can store or transfer value. Review buyer and seller identity, beneficial ownership, financing source, valuation, intermediaries, transaction history, related parties and consistency with wealth. Use specialist valuation and provenance expertise where appropriate.

### Gold and precious metals

Gold is portable, globally traded and may be difficult to trace once melted or reprocessed. Risk indicators include inconsistent origin or assay documentation, unexplained intermediaries, unusual cross-border flows, mismatch between declared business and volume, and payments unrelated to the documented trade. Controls include supplier due diligence, chain-of-custody records, responsible-sourcing standards, customs and trade-document checks, and reconciliation of physical inventory with financial flows.

### Drug trafficking and organised crime

Financial investigation focuses on the proceeds and networks rather than operational details of predicate crimes. Indicators may include unexplained cash, rapid movement through multiple accounts, nominee ownership, links to known subjects, high-risk trade or transport activity and assets inconsistent with declared income. Use lawfully accessible intelligence, FIU channels and law-enforcement cooperation.

### Tax evasion and professional enablers

Potential indicators include false or circular invoices, unexplained offshore structures, concealed beneficial ownership, inconsistent tax and accounting records, sham services, undeclared income and unexplained cross-border transfers. Tax planning, offshore incorporation and complex structures are not automatically unlawful. Distinguish lawful avoidance, aggressive arrangements and criminal evasion under the relevant jurisdiction's law.

### Cryptocurrency and virtual assets

Risks include unhosted wallets, peer-to-peer transfers, cross-chain movement, privacy-enhancing services, mixers, high-risk exchange exposure, ransomware proceeds, scams, stolen assets and sanctions evasion. Do not infer criminality from a particular asset or wallet alone. Combine customer due diligence, blockchain analytics, counterparty attribution, wallet-risk context, Travel Rule data, exchange records and lawful off-chain evidence. Blockchain analytics produces leads and risk scores, not courtroom proof.

### Money mules and account networks

Mule accounts may be controlled by the account holder, recruited through employment or investment scams, or compromised by criminals. Detect unusual inbound/outbound velocity, many unrelated counterparties, rapid pass-through, account dormancy followed by activity, inconsistent device and beneficiary patterns, and customer explanations that do not fit the flow. Coordinate AML, fraud, scams, customer protection and law enforcement.

## 7. Red flags and detection logic

Red flags should be combined with customer context and a plausible economic explanation. Examples include:

- Activity materially inconsistent with the customer's occupation, business model, known income or expected account use.
- Sudden changes in volume, geography, counterparties, cash intensity or transaction purpose without a credible trigger.
- Repeated activity with no apparent economic purpose, circular flows or rapid pass-through to unrelated parties.
- Unexplained third-party funding, payments by unrelated entities or frequent changes in counterparties.
- Complex ownership or control arrangements that are disproportionate to the business.
- Trade documents that conflict with each other, with payment instructions or with the known goods and services.
- High-risk wallet exposure or virtual-asset transfers with no coherent source-of-funds explanation.
- Repeated sanctions alerts involving similar counterparties, identifiers or ownership networks.
- A customer unwilling or unable to explain activity, or providing inconsistent evidence.

Avoid simplistic threshold-only rules. A rule can be useful as one component of a typology but can also create high false-positive rates, miss activity below thresholds and encourage poor investigative practice. Use segmentation, peer groups, temporal features, linked-account analysis, explainable scenarios and feedback from case outcomes.

## 8. Transaction monitoring and analytics

A bank's monitoring architecture typically combines:

- **Rules and scenarios:** thresholds, velocity, cash patterns, geography, product usage, counterparties and typology combinations.
- **Customer and account profiling:** expected activity, peer-group deviation, lifecycle changes and risk-based baselines.
- **Network analytics:** shared identifiers, common ownership, devices, addresses, beneficiaries, counterparties and graph communities.
- **Entity resolution:** fuzzy name matching, transliteration, aliases, date-of-birth and address matching, with explainable match evidence.
- **Machine learning:** anomaly detection, supervised ranking, graph models and alert prioritisation, with robust validation and human accountability.
- **Payment and trade analytics:** ISO 20022 fields, free-text remittance data, originator/beneficiary data, trade documents and cross-border routes.
- **Case management:** evidence capture, task allocation, four-eyes review, decision rationale, SAR/STR workflow and immutable audit trail.

### Model governance

Document purpose, target outcome, data lineage, training labels, feature definitions, population coverage, limitations, thresholds, validation, drift, explainability, human overrides and change control. Test precision, recall, false-positive rate, alert conversion, case quality and outcome stability by relevant segment. Do not optimise solely for fewer alerts: a low alert count can reflect missed risk.

### Operational metrics

Track alert volumes, backlog age, time to triage, time to close, escalation rate, confirmed suspicious activity rate, SAR/STR filing timeliness, quality assurance defects, sanctions false positives, true-match handling time, rescreening latency, KYC refresh completion, beneficial-ownership completeness, model drift, control exceptions and repeat findings. Define numerator, denominator, population and reporting period for every KPI.

## 9. Sanctions, restrictions and cross-border exposure

Sanctions regimes may be imposed by the UN Security Council, EU, United States, United Kingdom and national authorities. They differ in legal reach, prohibited conduct, ownership/control tests, licensing, reporting, sectoral restrictions and enforcement. A global bank must map each legal entity, branch, currency, clearing route, service, counterparty and transaction to the laws that actually apply. Do not assume that one country's sanctions list automatically applies everywhere, or that a non-listed entity is necessarily unrestricted.

Core controls include list ingestion and versioning, data-quality checks, name and alias matching, ownership/control analysis, payment-message screening at an actionable point, alert disposition, licence validation, escalation, blocking/rejection where legally required, regulatory reporting and audit evidence. Avoid treating IP geolocation or nationality as a substitute for legal analysis.

## 10. Virtual assets, stablecoins and Travel Rule

The FATF standards extend relevant AML/CFT requirements to virtual asset service providers (VASPs). Key subjects include licensing or registration, risk assessment, customer due diligence, suspicious transaction reporting, recordkeeping, targeted financial sanctions and the Travel Rule. The FATF Travel Rule requires covered originator and beneficiary information to accompany qualifying transfers, subject to local implementation and thresholds.

For stablecoins and tokenised deposits, analyse issuer and redemption controls, reserve and custody arrangements, wallet governance, transfer restrictions, smart-contract permissions, intermediary roles, cross-border distribution and the legal character of the instrument. A public blockchain's transparency does not remove the need for identity, ownership, off-chain records and due process.

## 11. Laws and regulatory frameworks to map

### Global instruments

- FATF Recommendations and Interpretive Notes.
- UN Convention against Illicit Traffic in Narcotic Drugs (1988 Vienna Convention).
- UN Convention against Transnational Organized Crime (Palermo Convention, 2000).
- UN Convention against Corruption (UNCAC, 2003).
- International Convention for the Suppression of the Financing of Terrorism (1999).
- UN Security Council targeted financial sanctions and relevant resolutions.
- Basel Committee guidance on sound management of ML/TF risks.
- Wolfsberg principles, statements and practical guidance.

### European Union

- Regulation (EU) 2024/1624 (AMLR), the directly applicable single rulebook, with general application from 10 July 2027.
- Directive (EU) 2024/1640 (AMLD6), including national implementation and institutional cooperation.
- Regulation (EU) 2024/1620 establishing the Anti-Money Laundering Authority (AMLA).
- Regulation (EU) 2023/1113 on information accompanying transfers of funds and certain crypto-assets (recast Transfer of Funds Regulation / Travel Rule).
- Regulation (EU) 2023/1114 (MiCA), relevant to crypto-asset service providers alongside AML requirements.
- GDPR, DORA, relevant national criminal law, sanctions regulations and data-protection rules.

AMLA began operations in 2025; direct supervision of selected obliged entities is planned to begin in 2028. Check AMLA's current rulemaking, selection criteria and supervisory publications.

### United States

- Bank Secrecy Act (BSA) and implementing regulations.
- USA PATRIOT Act, including relevant customer-identification and correspondent-banking provisions.
- Anti-Money Laundering Act of 2020.
- FinCEN regulations and guidance, including customer due diligence and beneficial ownership requirements as amended or litigated.
- OFAC sanctions regulations and programmes.
- Applicable federal and state rules for banks, money services businesses, broker-dealers, insurers and other covered entities.

U.S. beneficial-ownership reporting and CDD requirements have been subject to significant regulatory and legal changes. Do not reuse a pre-2025 summary without checking current FinCEN and court/regulatory updates.

### United Kingdom

- Proceeds of Crime Act 2002.
- Terrorism Act 2000 and Terrorist Asset-Freezing etc. Act 2010.
- Money Laundering, Terrorist Financing and Transfer of Funds (Information on the Payer) Regulations 2017, as amended.
- Sanctions and Anti-Money Laundering Act 2018 and applicable regulations.
- FCA, HM Treasury, OFSI, Companies House and National Crime Agency guidance and reporting channels.

### Iran and other jurisdictions

For Iran, map the current Anti-Money Laundering Law and its amendments, the Combating the Financing of Terrorism Law and amendments, executive regulations, Central Bank of Iran circulars and supervisory instructions, FIU requirements, national identity and company registries, tax and customs rules, and current domestic obligations. Verify the current official Persian text and the applicable authority before relying on any provision. FATF public statements and countermeasures are not a substitute for reading domestic law or the legal requirements of the jurisdictions in which a bank operates.

For every jurisdiction, maintain a legal inventory with instrument, article, regulated entity, control obligation, reporting authority, effective date, amendment date, owner, evidence and next review date.

## 12. Financial intelligence, investigations and asset recovery

A financial investigation reconstructs who controlled value, where it originated, how it moved, who benefited and which assets may be recoverable. Typical evidence includes account statements, payment messages, KYC records, company registries, beneficial-ownership data, invoices, customs records, property records, tax information, blockchain data, device evidence and communications obtained through lawful process.

FIUs receive and analyse STR/SARs and other disclosures, disseminate financial intelligence under their legal mandate and cooperate through secure channels. Law enforcement and prosecutors obtain evidence and use statutory powers. Banks should preserve records, respond to lawful requests, protect confidentiality and avoid tipping off customers where prohibited. Asset freezing, confiscation and non-conviction-based recovery depend on local legal authority and due process.

Useful open-source intelligence and organised-crime research sources include UNODC, Europol SOCTA and IOCTA, Interpol notices and reports, FATF typology publications, OCCRP investigations, ICIJ investigations, Global Initiative Against Transnational Organized Crime, OpenSanctions and public corporate registries. Investigative journalism and commercial risk databases are leads, not conclusive evidence.

## 13. Technology and vendor landscape

### Identity and onboarding

Examples include Jumio, Onfido (Entrust), Veriff, Sumsub, Trulioo, Persona, Socure and regional identity providers. Evaluate document coverage, liveness, spoof resistance, demographic performance, data residency, privacy, auditability, manual review, uptime, subcontractors and integration controls.

### Sanctions, PEP and adverse media

Examples include LSEG World-Check, Dow Jones Risk & Compliance, LexisNexis Risk Solutions, ComplyAdvantage, Moody's Grid, OpenSanctions and proprietary national lists. Compare source provenance, update latency, entity resolution, ownership data, transliteration, explainability, licensing and false-positive handling.

### Transaction monitoring and fraud

Examples include NICE Actimize, Oracle FCCM, SAS AML, Feedzai, Featurespace, Nasdaq Verafin, FICO, Hawk AI, Quantexa, BioCatch and Sift. Product scope varies: fraud prevention, AML monitoring, network intelligence and case management are not equivalent products.

### Blockchain analytics

Examples include Chainalysis, TRM Labs, Elliptic and Crystal Blockchain. Assess chain coverage, attribution methodology, risk typologies, confidence levels, data provenance, update frequency, legal admissibility and the distinction between exposure indicators and proof.

### Data and case infrastructure

Common building blocks include PostgreSQL, Elasticsearch/OpenSearch, Apache Kafka, Spark, Flink, dbt, Airflow, Neo4j, TigerGraph, JanusGraph, OpenSearch dashboards, Metabase and secure case-management systems. Architecture must address encryption, access segregation, retention, audit logs, data residency, resilience, model governance and secure software development.

A vendor name is not an endorsement. Run proof-of-concept tests against representative, lawfully obtained data and compare performance with a documented baseline.

## 14. Open-source repositories and practical building blocks

The following projects are useful for learning, prototyping and research. Verify current maintenance, dependencies, licences, data rights and security posture before use. None is automatically production-ready or a substitute for a regulated institution's control framework.

- [OpenSanctions](https://github.com/opensanctions/opensanctions) — structured sanctions, PEP and related public-interest datasets; review data-source terms and the distinction between free and commercial use.
- [yente](https://github.com/opensanctions/yente) — entity matching and screening API for OpenSanctions data.
- [FollowTheMoney](https://github.com/opensanctions/followthemoney) — data model and tooling for structured records about people, companies and assets.
- [Aleph (legacy repository)](https://github.com/alephdata/aleph) — investigative data integration and search platform; core-repository maintenance ended on 31 December 2025.
- [OpenSanctions datasets](https://www.opensanctions.org/datasets/) — dataset catalogue and provenance documentation.
- [Apache Fineract](https://github.com/apache/fineract) — open-source core banking platform; useful for understanding customer/account/transaction data and control integration points.
- [Mifos](https://github.com/openMF) — open financial inclusion and core-banking ecosystem.
- [Moov](https://github.com/moov-io) — payment infrastructure components and financial messaging tools.
- [Apache Superset](https://github.com/apache/superset) — analytics and dashboarding for synthetic or appropriately governed datasets.
- [Neo4j](https://github.com/neo4j/neo4j) — graph database for modelling relationships and network investigations; check edition and licence terms.
- [OpenSearch](https://github.com/opensearch-project/OpenSearch) — search and analytics infrastructure for case evidence and screening prototypes.
- [OpenTelemetry](https://github.com/open-telemetry/opentelemetry-collector) — telemetry collection and observability for controlled AML platform services.

### Safe project ideas

1. Build a synthetic KYC onboarding workflow with document-state tracking, beneficial-owner declarations, risk rationale and audit events.
2. Create a sanctions-screening benchmark with synthetic names, aliases, transliterations and known non-matches; measure precision and recall.
3. Build a graph of synthetic accounts and counterparties to visualise suspicious-flow indicators and explain why an alert was raised.
4. Create a transaction-monitoring model on synthetic data and compare rules, anomaly detection and graph features.
5. Design a case-management workflow with maker-checker approval, evidence provenance, immutable audit history and STR decision documentation.
6. Build a trade-finance consistency checker using synthetic invoices, shipping records and customs declarations.

Never place real customer KYC records, account data, personal identifiers or suspicious-activity reports in a public repository or an unapproved cloud service.

## 15. Bank and industry programmes to study

Use public annual reports, regulatory enforcement releases, supervisory publications and official case studies to understand programme design. Useful examples include:

- **HSBC:** historical U.S. enforcement actions and subsequent remediation provide material on correspondent banking, governance, monitoring and independent oversight.
- **Danske Bank Estonia:** a major case study in non-resident customer risk, correspondent flows, governance, escalation and cross-border supervision.
- **Deutsche Bank:** enforcement and remediation material concerning AML controls and transaction-monitoring weaknesses.
- **Standard Chartered:** public enforcement material on sanctions compliance, correspondent banking and control remediation.
- **ING:** public settlements and remediation material concerning customer due diligence and transaction monitoring.
- **JPMorgan Chase, Citi, Barclays, BNP Paribas, Santander and other global banks:** review public annual reports, Pillar 3 disclosures, enforcement releases and governance disclosures; do not infer that a named programme or vendor is used unless the bank has disclosed it.
- **Project Aurora (BIS Innovation Hub):** explores how advanced analytics and collaborative approaches can improve detection of complex financial crime while addressing data and privacy constraints.
- **Project Hertha (BIS Innovation Hub):** examines how payment-system data analytics can identify patterns associated with financial crime.
- **Europol Financial Intelligence Public-Private Partnership (EFIPPP):** a model for structured public-private information sharing, subject to legal safeguards.
- **UK Joint Money Laundering Intelligence Taskforce (JMLIT):** a public-private partnership case study for typology sharing and coordinated analysis.

A case study should capture the timeline, control failures, institutional responsibilities, supervisory findings, remediation, legal outcome and lessons. Avoid sensational summaries that reduce a complex failure to a single employee or one missing software product.

## 16. Data, registries and research portals

- [FATF publications and country assessments](https://www.fatf-gafi.org/en/publications.html)
- [FATF Recommendations](https://www.fatf-gafi.org/en/publications/Fatfrecommendations/Fatf-recommendations.html)
- [FATF virtual-asset red flags](https://www.fatf-gafi.org/en/publications/Methodsandtrends/Virtual-assets-red-flag-indicators.html)
- [UNODC](https://www.unodc.org/)
- [UNODC SHERLOC](https://sherloc.unodc.org/)
- [Egmont Group](https://egmontgroup.org/)
- [Basel Committee](https://www.bis.org/bcbs/)
- [Wolfsberg Group](https://wolfsberg-group.org/)
- [AMLA](https://www.amla.europa.eu/)
- [European Commission AML/CFT](https://finance.ec.europa.eu/financial-crime/anti-money-laundering-and-countering-financing-terrorism-eu-level_en)
- [EUR-Lex](https://eur-lex.europa.eu/)
- [FinCEN](https://www.fincen.gov/)
- [OFAC Sanctions List Search](https://sanctionssearch.ofac.treas.gov/)
- [UK OFSI](https://www.gov.uk/government/organisations/office-of-financial-sanctions-implementation)
- [UK National Crime Agency](https://www.nationalcrimeagency.gov.uk/)
- [Europol](https://www.europol.europa.eu/)
- [Interpol](https://www.interpol.int/)
- [OECD tax transparency](https://www.oecd.org/tax/transparency/)
- [OpenSanctions](https://www.opensanctions.org/)
- [OCCRP](https://www.occrp.org/)
- [ICIJ](https://www.icij.org/)

## 17. Books and authoritative reading

- *The Laundering Machine* — Jeffrey Robinson. A journalistic account of offshore finance and money laundering; read critically and alongside current primary sources.
- *Money Laundering: A Guide for Criminal Investigators* — John Madinger. Investigative perspective on financial evidence and proceeds.
- *The Prevention of Money Laundering and the Financing of Terrorism* — a specialist legal and compliance field with multiple editions and jurisdictional texts; verify edition and author before purchase.
- *Financial Investigation and Forensic Accounting* — practical forensic-accounting texts covering reconstruction of funds, evidence and asset tracing.
- *Trade-Based Money Laundering: Risk and Detection* — use FATF, APG and regional typology reports as primary reading; commercial books should be checked for edition and jurisdiction.
- FATF's *Money Laundering and Terrorist Financing Typologies* reports and virtual-asset red-flag publications.
- Wolfsberg Group guidance on effective monitoring, sanctions screening, correspondent banking and source of wealth/source of funds.
- Basel Committee's *Sound management of risks related to money laundering and financing of terrorism*.

Prefer current official guidance and legal texts over an older textbook where the rules have changed.

## 18. Free learning and professional development

- [FATF e-learning and publications](https://www.fatf-gafi.org/)
- [IMF Institute for Capacity Development / Online Learning](https://www.imf.org/en/capacity-development/online-learning)
- [UNODC education and SHERLOC resources](https://sherloc.unodc.org/)
- [Basel FSI Connect and public FSI material](https://www.bis.org/about/fsi/overview)
- [Wolfsberg Group guidance library](https://wolfsberg-group.org/resources)
- [ACAMS](https://www.acams.org/) — professional training and certification; many offerings are paid.
- [ICA](https://www.int-comp.org/) — compliance and financial-crime qualifications; generally paid.
- [CFA Institute / GARP](https://www.garp.org/) — adjacent risk and ethics learning, not AML substitutes.
- [Europol publications](https://www.europol.europa.eu/publications-events/publications)
- [OpenSanctions documentation](https://www.opensanctions.org/docs/)

Suggested sequence: banking and payment fundamentals → FATF Recommendations → customer due diligence and beneficial ownership → sanctions and PEP controls → transaction monitoring → investigations and FIU reporting → virtual assets and TBML → model governance and independent testing.

## 19. A practical 12-week learning blueprint

| Weeks | Focus | Deliverable |
|---|---|---|
| 1–2 | AML concepts, FATF standards, risk-based approach | Map FATF Recommendations to a bank control inventory |
| 3–4 | KYC, CDD, EDD, PEPs and beneficial ownership | Synthetic onboarding file and risk rationale |
| 5–6 | Sanctions screening and payment transparency | Synthetic name-matching test set and escalation workflow |
| 7–8 | Transaction monitoring and typologies | Synthetic scenarios, alert logic and false-positive review |
| 9 | TBML, cash-intensive sectors and trade documents | Invoice/shipping/customs consistency case |
| 10 | Virtual assets, stablecoins and Travel Rule | Wallet-risk assessment using synthetic addresses |
| 11 | Investigations, STR/SAR and case management | Evidence-led case narrative and decision log |
| 12 | Governance, audit, metrics and model validation | AML programme assessment and board-level dashboard |

### Capstone

Design a fictional mid-sized bank's AML operating model. Include an EWRA, risk appetite, customer risk methodology, KYC standard, beneficial-ownership procedure, sanctions-screening design, transaction-monitoring inventory, alert triage, case workflow, FIU reporting procedure, data architecture, model governance, KPI dictionary, independent testing plan and 12-month remediation roadmap. Use only synthetic data.

## 20. Glossary

- **AML:** Anti-Money Laundering.
- **CFT / CTF:** Countering the Financing of Terrorism.
- **CPF:** Countering Proliferation Financing.
- **KYC:** Know Your Customer.
- **CDD:** Customer Due Diligence.
- **EDD:** Enhanced Due Diligence.
- **SDD:** Simplified Due Diligence, where permitted by law and risk.
- **UBO / BO:** Ultimate / Beneficial Owner.
- **PEP:** Politically Exposed Person.
- **SoF:** Source of Funds.
- **SoW:** Source of Wealth.
- **STR / SAR:** Suspicious Transaction / Activity Report, terminology varies by jurisdiction.
- **FIU:** Financial Intelligence Unit.
- **EWRA:** Enterprise-Wide Risk Assessment.
- **TM:** Transaction Monitoring.
- **TBML:** Trade-Based Money Laundering.
- **VASP:** Virtual Asset Service Provider.
- **Travel Rule:** Requirements for originator and beneficiary information accompanying covered transfers.
- **DNFBP:** Designated Non-Financial Business or Profession.
- **TFS:** Targeted Financial Sanctions.
- **FATF:** Financial Action Task Force.
- **AMLA:** Authority for Anti-Money Laundering and Countering the Financing of Terrorism.

## 21. Editorial and implementation checklist

Before adding any resource or operational claim, verify the publisher, canonical URL, jurisdiction, publication date, legal status, access conditions and maintenance status. For software, record repository owner, licence, release activity, security posture, data dependencies and production limitations. For laws, distinguish enacted, effective, transposed, proposed, stayed and repealed provisions. For typologies, distinguish observed cases from hypothetical examples. For vendor comparisons, disclose whether the information comes from official documentation, independent testing or marketing material.

**Core principle:** effective AML is not the maximum number of alerts. It is a proportionate, risk-based system that identifies meaningful risk, investigates it with evidence, protects legitimate customers, meets legal duties and can demonstrate that its controls work.
