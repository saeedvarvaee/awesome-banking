# Taxonomy and Classification Standard

**Project:** Awesome Banking  
**Document type:** Controlled vocabulary, classification, and taxonomy governance standard  
**Status:** Implemented taxonomy baseline  
**Repository:** saeedvarvaee/awesome-banking  
**Reference language:** English  
**Supported interface locales:** English, Persian, Arabic, Simplified Chinese, Spanish, Hindi, French  
**Current implementation location:** `src/data/knowledge.ts` and `src/data/category-locales.ts`

---

## 1. Purpose

This document defines how Awesome Banking classifies resources, institutions, and project-authored guides. It establishes the conceptual boundaries between categories, topics, resource types, geographic scope, legal jurisdictions, languages, formats, access conditions, and other metadata dimensions.

The taxonomy is part of the project's information architecture. It determines how readers browse the catalogue, how filters behave, how search results are enriched, how records are grouped, and how the editorial team maintains consistency as the collection grows.

The objective is not to create an exhaustive ontology of finance. It is to create a controlled, understandable classification system that can expand without becoming inconsistent, redundant, or difficult to maintain.

This document is normative for taxonomy design and editorial classification. It is intended to be implemented incrementally. A term appearing in a proposed registry below is not, by itself, evidence that the term has already been implemented in application code or is available as a live website filter.

## 2. Scope and authority

This standard applies to:

- Resource categories and subject topics.
- Resource types and source formats.
- Institution types and institutional roles.
- Geographic regions and legal jurisdictions.
- Source-language classification.
- Access and difficulty classifications.
- Search aliases and localized taxonomy labels.
- Taxonomy lifecycle, validation, migration, and governance.
- The relationship between controlled vocabularies and reader-facing navigation.

This document complements, rather than replaces, the content model and technical architecture.

When a conflict appears:

1. The content model remains authoritative for entity identity, required record fields, publication lifecycle, and relationship semantics.
2. This document is authoritative for taxonomy meaning, term boundaries, classification rules, and taxonomy governance.
3. The technical architecture is authoritative for implementation, build, validation, search indexing, and deployment.
4. Editorial and governance policies remain authoritative for source selection, approval authority, and contributor conduct.

A technical implementation must not silently reinterpret a term's meaning. A taxonomy change that alters the meaning of existing records requires editorial review and a documented migration.

## 3. Normative language

The terms **MUST**, **MUST NOT**, **SHOULD**, **SHOULD NOT**, and **MAY** indicate requirement strength.

- **MUST** and **MUST NOT** describe mandatory rules.
- **SHOULD** and **SHOULD NOT** describe strong defaults. An exception requires a clear reason.
- **MAY** describes an optional practice.

The taxonomy registry, rather than an individual contributor's interpretation, is the source of truth for approved identifiers and definitions.

## 4. Classification principles

### 4.1 Classify the subject, not the appearance of the source

A research paper published as a PDF is not categorized as a PDF. Its category describes the financial subject it addresses. Its resource type describes what kind of work it is. Its format describes how it is delivered.

### 4.2 Keep dimensions independent

Categories, topics, resource types, institution types, regions, jurisdictions, languages, formats, access conditions, and difficulty levels answer different questions. One dimension must not be used as a substitute for another.

### 4.3 Prefer a small controlled vocabulary

A short, well-defined vocabulary is more useful than hundreds of near-duplicate terms. Add a term only when it represents a real distinction that helps readers or editors.

### 4.4 Use stable identifiers

Machine identifiers must remain stable when labels are translated, wording is improved, or the interface is redesigned. A label change is not a reason to change an identifier.

### 4.5 Prefer explicit scope over implied meaning

Every public category and topic must have a definition. Terms that appear similar must have documented boundaries or be consolidated.

### 4.6 Support interdisciplinary material

A resource may belong to more than one broad category when its substantive scope genuinely crosses disciplines. A resource must not be forced into one narrow branch merely to preserve a rigid hierarchy.

### 4.7 Distinguish subject relevance from institutional authority

A publication by a central bank is not automatically about central banking. The publisher belongs in institutional metadata. Its subject classification must reflect the actual content.

### 4.8 Do not manufacture certainty

Use unknown or omitted values when evidence is insufficient. Do not infer jurisdiction from publisher headquarters, source language from the website interface, or global scope from worldwide availability.

### 4.9 Make classification explainable

An editor should be able to explain why a record has each category or topic. If the rationale cannot be stated in one or two precise sentences, the classification may be too broad, too narrow, or unnecessary.

### 4.10 Human approval remains necessary

Automated suggestions, keyword extraction, machine learning, and language models may assist discovery or propose candidate terms. They must not approve or publish classifications without the project's normal editorial review.

## 5. Taxonomy architecture

The project uses multiple classification dimensions. Each dimension has a distinct purpose and should be stored in its own registry or controlled field.

| Dimension | Question answered | Typical use |
|---|---|---|
| Category | Which broad area of banking or finance does this concern? | Primary browsing |
| Topic | Which specific concept, mechanism, instrument, or problem is addressed? | Cross-category discovery |
| Resource type | What kind of work or resource is this? | Search refinement |
| Institution type | What kind of organization is this? | Institution discovery |
| Institution role | What role does the organization perform in this context? | Institutional relationships |
| Region | Which broad geographic area is covered? | Regional browsing |
| Jurisdiction | Which legal or regulatory territory is covered? | Legal and regulatory filtering |
| Language | In which language is the source material available? | Language filtering |
| Format | In what medium or technical form is the source delivered? | Format filtering |
| Access | What access condition applies to the source? | Reader expectations |
| Difficulty | What prior knowledge does the material assume? | Learning discovery |
| Editorial status | At what stage is the project's record? | Publication control, not public subject filtering |
| Relationship type | How is one record connected to another? | Knowledge graph navigation |

These dimensions are not interchangeable. For example, a Basel Committee standard may have a banking-regulation category, bank-capital and liquidity-risk topics, a standard resource type, an international or global scope where justified, and one or more formats. The institution responsible for publishing it is represented separately.

## 6. Categories

### 6.1 Definition

Categories are broad, relatively durable areas of the banking and financial system. They form the primary browse structure and should be understandable to a reader who has not studied the project's internal classification model.

A category should represent a sustained field of interest rather than a single instrument, regulation, event, technology, publisher, or document type.

Categories are not a complete outline of academic disciplines. They are a practical navigation layer for a curated banking knowledge base.

### 6.2 Assignment rules

Every published resource and guide MUST have at least one valid category.

The first category in the record SHOULD be treated as the primary category for ordering and default presentation. Additional categories should be included only when they materially improve discovery. The first position is an editorial convention, not a separate identifier or a claim that the other categories are unimportant.

Use the narrowest broad category that accurately represents the work's central subject. Add a second category when another broad area is genuinely central, not merely mentioned.

A resource about AI-based credit underwriting may reasonably be classified under risk management and artificial intelligence. It should not automatically receive banking fundamentals, data and analytics, fintech, and digital banking merely because those concepts occur in its text.

### 6.3 Proposed category registry

The following identifiers preserve the initial category proposal in `docs/CONTENT_MODEL.md`. They are the baseline candidate set for implementation. Their inclusion here does not mean every category must appear as a top-level navigation item on the first release.

| ID | Display concept | Scope and inclusion | Boundary and exclusion |
|---|---|---|---|
| `banking-fundamentals` | Banking fundamentals | Core banking concepts, bank business models, balance sheets, intermediation, deposits, lending, bank organization, and foundational operations | Do not use for every resource that happens to discuss a bank. Use a more specific category when the central subject is policy, regulation, risk, payments, or technology. |
| `central-banking` | Central banking | Central bank mandates, institutional design, governance, balance sheets, operating frameworks, lender-of-last-resort functions, and central bank operations | Monetary policy analysis may be better classified under monetary policy. Use both only when institutional design and policy mechanics are both central. |
| `monetary-policy` | Monetary policy | Policy objectives, frameworks, instruments, transmission mechanisms, forecasting, policy communication, and monetary analysis | Do not use solely because a central bank authored the work. Central bank organization without policy analysis belongs under central banking. |
| `banking-regulation` | Banking regulation | Prudential rules, supervisory frameworks, licensing, capital and liquidity standards, governance requirements, regulatory policy, and bank resolution frameworks | Operational compliance procedures and financial crime controls may belong under compliance and AML. A legal source is not automatically banking regulation if it covers another sector. |
| `financial-stability` | Financial stability | Systemic risk, macroprudential policy, systemic institutions, contagion, financial cycles, crisis prevention, and system-wide resilience | Institution-level risk management belongs under risk management unless the work explicitly addresses system-wide consequences. |
| `risk-management` | Risk management | Credit, market, liquidity, operational, model, concentration, conduct, enterprise, and integrated risk management | Use financial stability for system-wide risk. Do not use risk management as a generic label for every paper that mentions uncertainty. |
| `payments` | Payments | Payment instruments, payment systems, clearing, settlement, payment service providers, card networks, instant payments, remittances, and payment infrastructure | Broader market infrastructure may belong under financial infrastructure. Use both when payment services and shared infrastructure are central. |
| `digital-banking` | Digital banking | Digital channels, mobile and internet banking, core banking systems, banking platforms, branch transformation, digital operating models, and customer journeys | A technology vendor or software product is not automatically digital banking. Use fintech when the business model or financial technology market is central. |
| `fintech` | FinTech | Financial technology business models, technology-enabled financial services, platform models, innovation, industry structure, and FinTech ecosystems | Specific subjects such as payments, digital assets, or AI may receive their own categories when they are the principal subject. |
| `financial-markets` | Financial markets | Money markets, capital markets, securities, investment products, market structure, trading, market liquidity, and market participants | Bank-specific balance-sheet management belongs under banking fundamentals or risk management unless market structure is the central subject. |
| `financial-inclusion` | Financial inclusion | Access, affordability, availability, usage, consumer outcomes, underserved populations, inclusive finance, and barriers to financial participation | Do not equate digital delivery with inclusion. Use only where inclusion outcomes or access barriers are substantively examined. |
| `accounting-and-reporting` | Accounting and reporting | Accounting standards, bank financial statements, financial reporting, disclosures, audit, prudential reporting, and financial statement analysis | Prudential policy design belongs under banking regulation. Use this category when recognition, measurement, reporting, or disclosure is central. |
| `compliance-and-aml` | Compliance and AML | AML/CFT, sanctions, customer due diligence, financial crime controls, suspicious activity, fraud compliance, regulatory compliance programs, and related governance | Cybersecurity controls belong under cybersecurity unless the primary issue is financial crime compliance. General prudential rules belong under banking regulation. |
| `cybersecurity` | Cybersecurity | Information security, cyber threats, security architecture, incident response, data security, cyber governance, resilience, and third-party technology risk | Operational resilience without a cyber focus may belong under risk management or financial stability. |
| `data-and-analytics` | Data and analytics | Data management, data governance, statistics, business intelligence, analytical methods, data quality, financial datasets, and decision support | AI and machine learning belong under artificial intelligence when the model or learning method is central. Data engineering alone does not justify an AI category. |
| `artificial-intelligence` | Artificial intelligence | AI, machine learning, deep learning, natural language processing, generative AI, automation driven by AI, and model governance in finance | Conventional rule-based automation is not automatically AI. Data science without an AI or learning component belongs under data and analytics. |
| `blockchain-and-dlt` | Blockchain and distributed ledger technology | Distributed ledgers, consensus, blockchain infrastructure, permissioned networks, protocol design, cryptographic structures, and DLT interoperability | A digital asset market or tokenized financial instrument belongs under digital assets or tokenization when the asset or use case is central. |
| `digital-assets` | Digital assets | Crypto-assets, cryptocurrencies, stablecoins, digital asset markets, custody, exchanges, market structure, and policy relating to digital assets | Tokenization of conventional claims or real-world assets belongs under tokenization when issuance, representation, or lifecycle of the asset is central. |
| `tokenization` | Tokenization | Tokenized securities, tokenized deposits, tokenized funds, real-world asset tokenization, tokenized liabilities, issuance, ownership representation, transfer, settlement, and lifecycle governance | General blockchain infrastructure without a tokenization use case belongs under blockchain and DLT. Use digital assets when market or asset-class policy is the central focus. |
| `sustainable-finance` | Sustainable finance | Climate finance, climate-related financial risk, transition finance, environmental finance, sustainability-linked products, and ESG-related financial frameworks | General environmental policy without a financial mechanism or financial-sector consequence does not belong here. |
| `international-finance` | International finance | Cross-border financial flows, foreign exchange, international monetary and financial arrangements, global capital flows, external financing, and international financial institutions | A local regulatory instrument that happens to follow an international standard should be classified by its actual subject and jurisdiction. |
| `development-finance` | Development finance | Development banks, project finance for development, infrastructure finance, blended finance, development institutions, and finance for economic development | General corporate project finance without a development mandate may belong under financial markets or banking fundamentals. |
| `financial-infrastructure` | Financial infrastructure | Shared systems and utilities supporting financial activity, including messaging, identity, data exchange, settlement infrastructure, post-trade systems, and market utilities | Use payments when the service is specifically a payment product or payment system. Use blockchain and DLT when the underlying distributed ledger technology is the core subject. |
| `research-and-education` | Research and education | Research methods, academic and professional learning, teaching material, training resources, curricula, and research practice | This category describes the primary purpose of educational or methodological material, not every research paper. Subject categories should still be used for substantive research works. |

### 6.4 Category overlap and boundary decisions

Some categories are adjacent by design. Their boundaries must be maintained through the following tests:

- **Central banking versus monetary policy:** institutional mandate and operating model versus the formulation, transmission, and evaluation of monetary policy.
- **Banking regulation versus compliance and AML:** prudential and supervisory framework versus institution-level implementation of compliance and financial crime controls.
- **Financial stability versus risk management:** system-wide vulnerabilities and resilience versus risk exposures and controls within an institution, portfolio, or process.
- **Payments versus financial infrastructure:** payment services and payment-system activity versus shared technical or institutional utilities that support multiple financial services.
- **Digital banking versus FinTech:** digital transformation of banking institutions and services versus the wider technology-enabled financial-services industry and its business models.
- **Data and analytics versus artificial intelligence:** data governance and analytical use versus AI methods, learning systems, and their governance.
- **Blockchain and DLT versus digital assets versus tokenization:** underlying ledger technology versus digital asset classes and markets versus the representation and lifecycle of financial claims or real-world assets as tokens.
- **International finance versus development finance:** cross-border and global financial relationships versus finance explicitly directed toward development objectives.

When the boundary remains uncertain, assign the most central category and record the rationale in the editorial review. Do not create a new category to avoid making a difficult classification decision.

### 6.5 Category hierarchy

The initial category set SHOULD be flat. A parent-child structure may be introduced only when it improves navigation and can be maintained consistently.

Do not create a parent category solely to group a few visually related cards. Do not create deep navigation trees. A category hierarchy should generally have no more than two levels without a documented information-architecture reason.

Parent-child relationships must be represented by an explicit `parentId` field. Do not encode hierarchy in identifiers or infer it from naming patterns.

### 6.6 Category page eligibility

A category page or prominent navigation entry SHOULD be created only when it has a clear audience purpose and a useful body of reviewed content.

A category may remain in the controlled registry before it qualifies for prominent navigation. Do not expose empty category pages, thin landing pages, or categories with only one incidental resource merely to display the full registry.

Navigation prominence is a presentation decision. It does not change the category's canonical identity.

## 7. Topics

### 7.1 Definition

Topics are specific concepts, instruments, methods, standards, practices, problems, or areas of inquiry. They may cross category boundaries.

A topic should help a reader discover records that are related in substance even when those records belong to different broad categories.

Topics are narrower than categories but must remain meaningful beyond a single record. A topic is not a keyword dump, a sentence fragment, a publication title, or an arbitrary phrase copied from a source.

### 7.2 Topic assignment

Topics are optional unless the content model or a specific content type requires them. Use only topics that add meaningful discovery value.

A record SHOULD usually have a small, selective number of topics. As an editorial default, aim for approximately two to eight meaningful topics for a substantive resource. This is guidance, not a mechanical limit. A highly interdisciplinary guide may need more, while a narrow standard may need fewer.

Do not add a topic simply because a term appears once in the abstract, references, or bibliography. The record should substantively address the topic.

Do not create a unique topic for each acronym, methodology variant, institution, product name, or individual regulation unless there is a durable reader need.

### 7.3 Proposed topic seed set

The following list is a candidate seed vocabulary, not an instruction to activate every term immediately. Maintainers should prioritize terms based on real records, assign localized labels and definitions before public use, and merge overlapping concepts.

**Banking structure and balance sheets**

| ID | Scope |
|---|---|
| `bank-business-models` | Bank operating and revenue models, intermediation structures, and strategic positioning |
| `bank-balance-sheets` | Structure and composition of bank assets, liabilities, and equity |
| `bank-capital` | Capital structure, regulatory capital, capital adequacy, and loss-absorbing capacity |
| `bank-liquidity` | Funding liquidity, asset liquidity, liquidity management, and liquidity risk |
| `bank-funding` | Deposits, wholesale funding, market funding, and funding strategy |
| `bank-profitability` | Revenue, cost, margins, return measures, and drivers of bank performance |
| `net-interest-margin` | Net interest margin, spread income, and related measurement |
| `deposit-insurance` | Deposit protection schemes, coverage, funding, and depositor confidence |
| `bank-resolution` | Resolution planning, failure management, bail-in, and continuity of critical functions |
| `correspondent-banking` | Cross-border correspondent relationships and access to payment and banking networks |

**Central banking and monetary economics**

| ID | Scope |
|---|---|
| `monetary-economics` | Money, monetary aggregates, monetary institutions, and monetary theory |
| `monetary-transmission` | Channels through which monetary policy affects financial conditions and economic activity |
| `inflation-targeting` | Inflation-targeting frameworks, objectives, and operational practice |
| `central-bank-independence` | Legal, institutional, and operational independence of central banks |
| `central-bank-balance-sheet` | Assets, liabilities, income, and policy implications of central bank balance sheets |
| `open-market-operations` | Central bank market operations used to implement policy or manage liquidity |
| `lender-of-last-resort` | Emergency liquidity assistance and related central bank functions |
| `central-bank-digital-currency` | CBDC design, issuance, access, architecture, and policy implications |

**Prudential policy and financial stability**

| ID | Scope |
|---|---|
| `basel-framework` | Basel Committee standards and the Basel regulatory framework |
| `capital-adequacy` | Capital ratios, capital requirements, buffers, and adequacy assessment |
| `liquidity-coverage-ratio` | Liquidity Coverage Ratio concepts, measurement, and implementation |
| `net-stable-funding-ratio` | Net Stable Funding Ratio concepts, measurement, and implementation |
| `leverage-ratio` | Prudential leverage measures and their design |
| `macroprudential-policy` | Policy tools designed to address system-wide financial vulnerabilities |
| `systemic-risk` | Risk to financial-system functioning from interconnected or correlated exposures |
| `stress-testing` | Scenario design, sensitivity analysis, stress loss estimation, and supervisory stress tests |
| `early-warning-indicators` | Indicators used to identify emerging financial or institutional vulnerabilities |
| `bank-governance` | Board oversight, internal control, accountability, and governance arrangements |

**Risk and control**

| ID | Scope |
|---|---|
| `credit-risk` | Risk of loss from borrower or counterparty failure |
| `market-risk` | Risk from changes in market prices, rates, spreads, and positions |
| `operational-risk` | Risk from failed processes, people, systems, or external events |
| `liquidity-risk` | Inability to meet obligations or fund positions without unacceptable loss |
| `model-risk` | Risk arising from model design, data, implementation, use, or limitations |
| `concentration-risk` | Risk from material exposure concentration across counterparties, sectors, or factors |
| `interest-rate-risk-in-the-banking-book` | Interest rate risk arising from banking-book positions |
| `counterparty-credit-risk` | Credit exposure arising from counterparty transactions |
| `risk-appetite` | Risk appetite statements, limits, and governance |
| `operational-resilience` | Ability to maintain critical operations through disruption |
| `third-party-risk` | Risk arising from outsourcing, service providers, and external dependencies |
| `business-continuity` | Continuity planning, recovery, and operational resumption |

**Payments and financial infrastructure**

| ID | Scope |
|---|---|
| `instant-payments` | Near-real-time payment schemes, processing, and service design |
| `cross-border-payments` | International transfers, remittances, cost, speed, transparency, and interoperability |
| `payment-systems` | Payment system design, operation, oversight, and participation |
| `clearing-and-settlement` | Clearing, settlement finality, netting, and settlement risk |
| `iso-20022` | ISO 20022 financial messaging standard and adoption |
| `payment-cards` | Card networks, issuing, acquiring, authorization, and card-based services |
| `merchant-payments` | Merchant acquiring, acceptance, and payment service integration |
| `financial-messaging` | Messaging standards and networks used in financial institutions |
| `digital-identity` | Digital identity, authentication, identity proofing, and trust frameworks |
| `financial-market-infrastructures` | FMIs, including payment systems, central securities depositories, and settlement systems |

**Digital banking and FinTech**

| ID | Scope |
|---|---|
| `core-banking-systems` | Core banking platforms, architecture, modernization, and operations |
| `open-banking` | Open banking frameworks, data sharing, consent, and API-based access |
| `open-finance` | Broader financial data portability and service access beyond banking |
| `embedded-finance` | Integration of financial services into non-financial customer journeys |
| `banking-as-a-service` | Banking capabilities exposed through platforms, APIs, and partner models |
| `digital-onboarding` | Remote customer acquisition, identity checks, and onboarding journeys |
| `financial-super-apps` | Integrated consumer platforms combining financial and non-financial services |
| `regtech` | Technology applied to regulatory compliance and reporting |
| `suptech` | Technology applied by supervisors and regulatory authorities |
| `financial-innovation` | New financial products, processes, operating models, and institutional innovation |

**Financial markets and accounting**

| ID | Scope |
|---|---|
| `money-markets` | Short-term wholesale funding and money market instruments |
| `capital-markets` | Markets for equity, debt, and other capital-raising instruments |
| `securities-financing` | Securities lending, repo, collateral, and related transactions |
| `market-liquidity` | Trading depth, immediacy, resilience, and market liquidity measurement |
| `asset-management` | Investment management, portfolio structures, and asset management operations |
| `financial-instruments` | Classification, valuation, and characteristics of financial instruments |
| `ifrs` | International Financial Reporting Standards and their application |
| `expected-credit-loss` | Expected credit loss measurement and impairment accounting |
| `bank-financial-analysis` | Financial statement analysis and assessment of bank performance and condition |
| `prudential-disclosure` | Public disclosures required or encouraged by prudential frameworks |

**Financial crime and consumer outcomes**

| ID | Scope |
|---|---|
| `anti-money-laundering` | AML policies, controls, risk assessment, and institutional programs |
| `counter-terrorist-financing` | CFT frameworks and controls |
| `customer-due-diligence` | Customer identification, verification, and due diligence |
| `sanctions-compliance` | Sanctions screening, controls, governance, and risk management |
| `fraud-detection` | Detection, prevention, and investigation of financial fraud |
| `transaction-monitoring` | Monitoring of transaction activity for risk and compliance purposes |
| `financial-consumer-protection` | Consumer rights, fair treatment, disclosure, complaints, and redress |
| `responsible-lending` | Lending practices designed to assess affordability and prevent harmful outcomes |
| `financial-literacy` | Knowledge and capability related to financial decisions |
| `financial-inclusion` | Access, use, quality, and outcomes of financial services |

**Cybersecurity and technology risk**

| ID | Scope |
|---|---|
| `cyber-resilience` | Prevention, response, recovery, and adaptation to cyber incidents |
| `information-security` | Confidentiality, integrity, availability, and security governance |
| `cloud-risk` | Security, resilience, concentration, and governance risks in cloud services |
| `cryptography` | Cryptographic techniques and their application in financial systems |
| `third-party-technology-risk` | Risk from critical technology suppliers and outsourced systems |
| `incident-response` | Detection, triage, containment, eradication, and recovery processes |
| `digital-operational-resilience` | Digital service resilience and technology-related operational continuity |

**Data and artificial intelligence**

| ID | Scope |
|---|---|
| `data-governance` | Data ownership, stewardship, quality, controls, and accountability |
| `data-quality` | Accuracy, completeness, consistency, timeliness, and fitness for use |
| `financial-data-standards` | Standards for financial data definitions, exchange, and representation |
| `machine-learning` | Statistical learning methods and their application |
| `generative-ai` | Generative models and applications in financial services |
| `natural-language-processing` | Computational analysis and generation of human language |
| `explainable-ai` | Methods for explaining or interpreting AI model behavior |
| `ai-governance` | Oversight, accountability, control, and lifecycle governance for AI |
| `algorithmic-bias` | Bias, fairness, and unequal outcomes in automated decision systems |
| `model-validation` | Independent assessment of model design, performance, and limitations |
| `process-automation` | Automation of workflows and business processes, whether rule-based or AI-enabled |

**Blockchain, digital assets, and tokenization**

| ID | Scope |
|---|---|
| `distributed-ledger-technology` | Distributed ledger concepts, systems, and design |
| `smart-contracts` | Programs deployed to execute or enforce logic on a distributed ledger |
| `stablecoins` | Digital tokens designed to maintain a reference value |
| `tokenised-deposits` | Deposit liabilities represented and transferred using token-based infrastructure |
| `asset-tokenization` | Representation of claims on real-world or financial assets through tokens |
| `real-world-assets` | Asset classes and claims considered for on-chain representation |
| `digital-asset-custody` | Safekeeping, control, and administration of digital assets |
| `digital-asset-regulation` | Legal and supervisory treatment of crypto-assets and digital asset service providers |
| `tokenized-securities` | Securities issued, represented, or transferred using token-based infrastructure |
| `tokenized-funds` | Fund units or interests represented through token-based systems |
| `tokenized-collateral` | Collateral represented or mobilized through token-based infrastructure |
| `interoperability` | Interoperation among ledgers, networks, platforms, and financial systems |
| `atomic-settlement` | Settlement in which linked asset and payment legs complete together or not at all |

**Sustainable and international finance**

| ID | Scope |
|---|---|
| `climate-risk` | Physical and transition risks arising from climate change |
| `transition-finance` | Financing activities that support transition to lower-emission or more sustainable systems |
| `sustainable-banking` | Banking policies, products, governance, and operations related to sustainability |
| `green-finance` | Financial products and mechanisms supporting environmental objectives |
| `foreign-exchange` | FX markets, exchange-rate mechanisms, and currency risk |
| `capital-flows` | Cross-border portfolio, direct investment, and other capital movements |
| `international-monetary-system` | Institutions, arrangements, and mechanisms governing international monetary relations |
| `sovereign-risk` | Credit, market, and policy risk related to sovereign borrowers |
| `development-banking` | Development bank mandates, instruments, governance, and performance |
| `blended-finance` | Use of concessional and commercial capital to support development outcomes |

### 7.4 Topic definitions and overlap

Each active topic MUST have a concise definition, inclusion guidance, and exclusion guidance where confusion is likely.

A topic may be associated with multiple categories. This association supports discovery; it does not mean that every resource tagged with the topic must carry every associated category.

Do not create duplicate topics for singular and plural forms, spelling variants, abbreviations, or translations. Select one canonical topic ID and represent accepted variants as aliases.

Where two topics overlap materially, choose one of the following:

1. Merge them into a single concept when they do not represent a useful distinction.
2. Keep both when they represent distinct concepts and document the boundary.
3. Keep a broader parent and specific child only when the hierarchy improves navigation or filtering.
4. Deprecate one term and map it to a replacement when its historical use must be preserved.

### 7.5 Topic hierarchy

Topics SHOULD remain flat during the initial implementation. A topic hierarchy is justified only when there is a stable conceptual relationship and the parent term is useful as a landing page or aggregate filter.

Parent-child links must be explicit. A child topic must still have a meaningful definition independent of its parent.

Do not use hierarchical IDs such as `risk-credit` or `payments-instant`. Use stable IDs such as `credit-risk` and `instant-payments` with a separate parent reference if hierarchy is later approved.

## 8. Resource types

### 8.1 Purpose

Resource type describes the nature of the work, not the subject, publisher, file format, or intended reader.

It answers the question: what kind of resource is this?

The content model requires one controlled `resourceType` value. A record should have one primary resource type even when the source is available in multiple formats.

### 8.2 Proposed baseline values

The content model's existing examples establish a starting point. The following controlled values are recommended for the resource registry:

| ID | Definition | Examples |
|---|---|---|
| `report` | A structured publication presenting findings, analysis, or institutional information | Financial stability report, annual report |
| `research-paper` | A research work presenting a question, method, analysis, or findings | Academic paper, working paper |
| `journal-article` | An article published in an academic or professional journal | Peer-reviewed journal article |
| `book` | A standalone long-form work | Textbook, monograph, handbook |
| `book-chapter` | A chapter within a larger authored or edited book | Edited-volume chapter |
| `standard` | A formal technical, accounting, professional, or regulatory standard | Messaging or accounting standard |
| `regulation` | A binding legal or regulatory instrument | Rule, directive, regulation |
| `regulatory-guidance` | Non-legislative guidance, policy statement, or supervisory interpretation | Supervisory guidance, circular |
| `policy-paper` | A policy-focused analysis or proposal | Discussion paper, consultation paper |
| `dataset` | A structured collection of data intended for analysis or reuse | Statistical dataset, downloadable data |
| `database` | A maintained system for querying or accessing structured records | Statistical database, indicator portal |
| `statistics` | Statistical tables, releases, or statistical publications | Statistical bulletin |
| `website` | A maintained site or resource portal whose value is the site itself | Official data portal, institutional knowledge hub |
| `tool` | A practical application or utility for analysis or financial work | Calculator, simulator |
| `software` | A software application, platform, package, or codebase | Open-source library, financial software |
| `api` | A documented programmatic interface to data or functionality | Data API, payments API documentation |
| `course` | A structured educational program | Online or in-person course |
| `training-material` | Learning material that is not itself a complete course | Slides, workbook, teaching notes |
| `case-study` | A structured examination of a specific case, organization, event, or implementation | Bank transformation case study |
| `framework` | A structured set of principles, controls, dimensions, or methods | Risk framework, assessment framework |
| `guide` | Practical instructions or explanatory material, usually designed to help a reader complete a task or understand a process | Implementation guide, technical guide |
| `working-paper` | A preliminary research paper circulated for discussion or review | Institutional working paper |
| `consultation` | A request for comments or formal consultation process | Regulatory consultation |
| `speech` | A formal speech or public address with substantive policy or institutional value | Central bank governor speech |
| `press-release` | An official announcement or release | Institutional announcement |
| `news-article` | A journalistic report with substantive relevance to the financial system | Industry or economic news analysis |
| `presentation` | A slide-based or presentation-led publication | Conference presentation |
| `video` | An audiovisual resource whose primary content is video | Lecture, recorded briefing |
| `podcast` | An episodic or standalone audio discussion | Interview, expert discussion |
| `other` | A genuine resource that cannot reasonably be represented by another approved type | Use sparingly and review periodically |

This list is a proposed baseline. Maintainers should consolidate or refine it against actual seed records before enforcing it in a production schema.

### 8.3 Resource type selection

Select the type that best describes the source's primary form and purpose.

A PDF is not a resource type. A report published as a PDF is `report` with `pdf` as its format.

A regulator's binding rule is `regulation`, not `report` merely because it is delivered as a PDF. A regulator's explanatory handbook may be `regulatory-guidance` or `guide` depending on its authority and intended function.

A dataset hosted on a website remains `dataset` or `database` depending on whether the source is a data collection or a maintained queryable system. The website is its delivery channel, not necessarily its resource type.

### 8.4 Guides and resources

The content model distinguishes project-authored guides from external resources as entities. The resource-type registry may contain `guide` for external guides or source documents, but it does not convert an external resource into an Awesome Banking guide entity.

The entity model determines ownership and lifecycle. Resource type describes source form. Do not use one to infer the other.

## 9. Institution types and roles

### 9.1 Institution type

Institution type describes what kind of organization an institution is. It does not describe the subject of every resource it publishes.

The institution model should maintain a controlled institution-type registry. The exact values must be aligned with the institution fields and examples in `docs/CONTENT_MODEL.md` before implementation.

Candidate institution types include:

- Central bank.
- Banking supervisor.
- Financial regulator.
- Ministry or government department.
- International financial institution.
- Multilateral development bank.
- Commercial bank.
- Cooperative or mutual financial institution.
- Investment bank.
- Asset manager.
- Insurance institution.
- Payment system operator.
- Financial market infrastructure operator.
- Standards-setting body.
- Research institute.
- University or educational institution.
- Professional association.
- Industry association.
- FinTech company.
- Financial data provider.
- Technology provider.
- Non-governmental organization.
- Other public or private institution.

Do not turn every organization name into an institution type. Institution types describe stable organizational classes.

### 9.2 Institutional roles

An institution may perform multiple roles. For example, an authority may set policy, supervise institutions, operate a payment system, publish statistics, or provide emergency liquidity.

Do not force all institutional responsibilities into one institution type. Keep the primary institution type stable and use explicit relationship roles or contextual metadata when an organization's function in a particular resource matters.

### 9.3 Organization identity versus jurisdiction

An institution's headquarters, legal domicile, operating footprint, and regulatory remit are different facts. Store them separately when the content model supports them.

Never infer the legal jurisdiction of a resource from the publisher's headquarters.

## 10. Geographic regions

### 10.1 Definition

Regions describe broad geographic scope. They do not define legal authority, institutional headquarters, or the language of a source.

Use regions when they help readers understand where a source's analysis, policy, data, or implementation applies.

### 10.2 Proposed region identifiers

The following identifiers preserve the initial proposal in the content model:

| ID | Intended scope |
|---|---|
| `global` | A source with genuinely global scope or an explicitly global framework |
| `africa` | African regional scope |
| `asia-pacific` | Broad Asia-Pacific scope |
| `central-asia` | Central Asian regional scope |
| `east-asia` | East Asian regional scope |
| `europe` | European regional scope |
| `latin-america` | Latin American regional scope |
| `middle-east` | Middle Eastern regional scope |
| `north-america` | North American regional scope |
| `south-asia` | South Asian regional scope |
| `southeast-asia` | Southeast Asian regional scope |
| `oceania` | Oceania regional scope |

These are navigation regions, not a legal or geopolitical ontology. Their boundaries may not align perfectly with every institution's regional grouping. A resource's jurisdictional coverage must be recorded separately.

### 10.3 Region assignment rules

A source may be assigned more than one region when its scope genuinely spans them.

Use `global` only when the content is designed to apply globally or has explicit worldwide coverage. A source is not global merely because it is accessible from the internet, written in English, published by an international institution, or cited in many countries.

A comparative study covering selected countries in Europe and Asia may receive both relevant regions if the geographic scope is central. Avoid tagging every region represented by one example or footnote.

When the source's geographic scope is unclear, leave the region unspecified rather than guessing.

## 11. Jurisdictions

### 11.1 Definition

A jurisdiction is a country, territory, supranational legal area, or other clearly defined regulatory scope relevant to the source.

Jurisdiction is particularly important for legislation, prudential requirements, supervisory expectations, licensing, consumer protection, resolution, data protection, and other rules whose application depends on legal authority.

### 11.2 Identifier policy

Use stable, recognizable identifiers. ISO 3166 country and territory codes are an appropriate starting point for countries and territories. Supranational or special regulatory areas may require additional project-defined identifiers.

The initial examples in the content model include:

| ID | Meaning |
|---|---|
| `US` | United States |
| `GB` | United Kingdom |
| `IR` | Iran |
| `EU` | European Union |
| `AE` | United Arab Emirates |
| `SG` | Singapore |

The registry must document the scheme used for each identifier. Do not mix country codes, informal abbreviations, and project-specific identifiers without an explicit namespace policy.

### 11.3 Jurisdiction assignment rules

A resource may cover multiple jurisdictions. Assign only the jurisdictions that are substantively within scope.

For legal and regulatory sources, distinguish whether the material is binding, supervisory, advisory, informational, comparative, or academic. The jurisdiction field alone does not establish legal status.

A comparative article about the EU and United States may include both jurisdictions. A global paper that merely cites a United States example should not automatically receive the US jurisdiction.

Do not confuse:

- The publisher's country.
- The author's country.
- The country where a dataset was collected.
- The countries to which a rule applies.
- The markets discussed as examples.
- The geographic region used for navigation.

These may differ and should not be collapsed into one field.

### 11.4 Supranational and overlapping jurisdictions

Some rules and institutions operate across multiple legal systems. Use a supranational identifier when the source addresses that legal framework directly. Add member jurisdictions only when the source's scope requires them.

Do not mechanically expand every EU-level source into every EU member state. Such expansion creates noisy filters and can become inaccurate when membership or legal applicability changes.

## 12. Languages

### 12.1 Source languages and interface locales are different

The project currently supports seven interface locales:

- `en` — English.
- `fa` — Persian.
- `ar` — Arabic.
- `zh-cn` — Simplified Chinese.
- `es` — Spanish.
- `hi` — Hindi.
- `fr` — French.

These values belong to the interface and localized editorial record model.

The language field on a resource describes the language or languages in which the original source is available. The source-language registry may therefore contain languages beyond the seven interface locales.

### 12.2 Standards

Use BCP 47 language tags where applicable. Use canonical casing for language and region subtags. Store identifiers, not display labels.

Examples include:

- `en`
- `fa`
- `ar`
- `zh-CN`
- `fr`
- `de`
- `es`
- `pt`
- `ja`
- `ko`
- `ru`
- `tr`

Do not use `zh-cn` as a substitute for the canonical BCP 47 language tag where the field represents a source language. The project route slug and a language tag may intentionally use different casing conventions.

### 12.3 Multiple languages

A source may be available in more than one language. Record only languages for which the source itself is available, not languages in which a third party has discussed or summarized it.

Distinguish source language from a project's translation language. A Persian Awesome Banking description does not mean the underlying English report is available in Persian.

### 12.4 Unknown language

When the source language cannot be verified, do not infer it from the publisher's location or the page's navigation controls. Use the schema's explicit unknown or omitted-value policy.

## 13. Formats

### 13.1 Definition

Format describes the medium or technical form in which a source is delivered. A resource may have more than one format.

Format is not resource type. A research paper is a resource type. PDF is a format.

### 13.2 Proposed format values

The initial format proposal in the content model is:

| ID | Meaning |
|---|---|
| `html` | Web page or browser-rendered document |
| `pdf` | Portable Document Format file |
| `epub` | EPUB electronic publication |
| `print` | Physical print publication |
| `csv` | Comma-separated values file |
| `xlsx` | Excel workbook |
| `json` | JSON data or document |
| `xml` | XML data or document |
| `api` | Programmatic interface |
| `dataset` | Downloadable or queryable data collection |
| `software` | Executable application or package |
| `repository` | Source-code or project repository |
| `video` | Video medium |
| `audio` | Audio medium |
| `slides` | Slide deck or presentation file |
| `interactive` | Interactive web-based resource |
| `archive` | Archive or compressed file collection |
| `other` | A verified format not represented by the existing values |

### 13.3 Format assignment rules

Only assign formats that have been observed or verified.

A website with a PDF download may have both `html` and `pdf`. Do not add `api` merely because a website has a search box. An API must be documented or otherwise verifiably exposed.

A source that is described as a dataset but has no downloadable or queryable dataset should not receive a dataset format solely because its content contains statistics.

## 14. Access classifications

### 14.1 Purpose

Access describes the reader's access conditions at the time of review. It does not describe the legal license, the quality of the source, or whether the source is authoritative.

The content model requires an access classification. The implementation must use one controlled vocabulary and must not mix access labels with license metadata.

### 14.2 Proposed values

The following values are recommended as a starting point. Final labels and edge cases must be checked against the access enum in the implemented content schema:

| ID | Meaning |
|---|---|
| `open` | The source is publicly accessible without payment or account restriction at the time checked |
| `registration-required` | Access requires account creation or registration, without a direct purchase requirement |
| `subscription-required` | Access requires a paid subscription or institutional subscription |
| `purchase-required` | The source is available through a one-time purchase or transaction |
| `restricted` | Access is limited to an authorized group or defined audience |
| `mixed` | Materially different parts of the source have different access conditions |
| `unknown` | The access condition could not be established reliably |

### 14.3 Access review

Access can change. Record the date of the latest substantive check through the resource review process.

A visible landing page does not mean the underlying report, dataset, or article is open. If only an abstract is available, do not classify the full source as open without explaining the limitation.

Do not infer access from file extensions or from the fact that a URL resolves.

### 14.4 Access versus license

Publicly accessible does not mean openly licensed. An open-access article may still have specific reuse conditions. A public dataset may have restrictions on redistribution or commercial use.

The access field describes practical availability. License metadata describes legal permissions. Keep them separate.

## 15. Difficulty classifications

### 15.1 Purpose

Difficulty describes the level of prior knowledge a reader is likely to need to use the resource effectively. It is an editorial estimate, not a measure of intellectual worth or source quality.

### 15.2 Proposed values

| ID | Meaning |
|---|---|
| `introductory` | Suitable for readers new to the subject; defines key terms and assumes limited prior knowledge |
| `intermediate` | Assumes familiarity with core concepts and may include applied frameworks, technical detail, or analytical methods |
| `advanced` | Assumes substantial subject knowledge, specialist methods, mathematical or legal detail, or professional experience |
| `expert` | Intended for specialists or practitioners working with highly technical, advanced, or research-level material |
| `all-levels` | Explicitly structured for multiple levels or designed as a reference without one predominant level |

### 15.3 Assignment rules

Judge difficulty from the source's prerequisites, terminology, methods, and intended audience.

Do not infer difficulty from page count, academic publisher, publication format, or institutional prestige.

When the level is genuinely unclear, use the content model's allowed unknown or omitted-value policy rather than assigning a convenient label.

## 16. Editorial lifecycle is not a taxonomy

Editorial status controls whether a record may be published. It is not a subject category or a reader-facing content filter.

Values such as draft, proposed, under-review, published, archived, rejected, and needs-review belong to the publication lifecycle defined in `docs/CONTENT_MODEL.md`.

Do not add lifecycle status to topic, category, or resource-type registries. A resource can be about payments and be under review. Its subject classification does not change because of its editorial state.

The public site must not expose internal moderation or workflow values unless a separate, approved public status has been defined.

## 17. Search aliases and synonyms

### 17.1 Purpose

Aliases improve discovery when readers search using abbreviations, alternate spellings, former names, transliterations, acronyms, or commonly used synonyms.

An alias is not a second canonical term. It maps a search expression to an existing term.

### 17.2 Alias policy

Aliases SHOULD be added when there is a credible discovery need and a clear relationship to the canonical term.

Examples:

| Canonical term | Possible aliases |
|---|---|
| central-bank-digital-currency | CBDC, central bank digital currency |
| distributed-ledger-technology | DLT, distributed ledger |
| anti-money-laundering | AML, anti money laundering |
| counter-terrorist-financing | CFT, combating the financing of terrorism |
| liquidity-coverage-ratio | LCR |
| net-stable-funding-ratio | NSFR |
| real-world-assets | RWA, real world assets |
| tokenised-deposits | tokenized deposits, tokenised bank deposits |
| machine-learning | ML |
| artificial-intelligence | AI |

Aliases must be unambiguous in the project's subject domain. A short acronym with many meanings should not be used as a global alias without context or a scoped search rule.

### 17.3 Language-aware aliases

Aliases may be localized, transliterated, or written in multiple scripts. Store their intended language or scope where the implementation supports it.

An alias must not replace the canonical identifier. Search normalization must not destroy distinctions between languages or convert a translated label into a new taxonomy term.

### 17.4 Historical names

Former institution names or deprecated subject labels may be retained as search aliases when they help readers find a current record. The current canonical term must remain clear.

Do not retain a historical label if it is misleading, offensive, legally sensitive, or likely to imply an institutional relationship that no longer exists.

## 18. Taxonomy term data model

### 18.1 Core term fields

The content model defines the initial taxonomy term model. The registry implementation should preserve these fields and may extend them in a backward-compatible manner.

| Field | Type | Requirement | Purpose |
|---|---|---|---|
| `id` | string | Required | Stable machine identifier |
| `label` | localized string map | Required | Reader-facing name in supported locales |
| `description` | localized string map | Recommended; required for public categories and active topics | Defines meaning and scope |
| `parentId` | string or null | Optional | Explicit parent for an approved hierarchy |
| `aliases` | string array or structured alias list | Optional | Search synonyms and historical labels |
| `status` | enum | Required | active, deprecated, or hidden |
| `sortOrder` | integer | Optional | Stable ordering where editorially meaningful |
| `relatedIds` | string array | Optional | Links to related terms in the same or another approved taxonomy |

### 18.2 Recommended governance metadata

The following fields may be introduced when the registry implementation supports them:

| Field | Type | Purpose |
|---|---|---|
| `scopeNote` | localized string map | Additional detailed scope guidance for editors |
| `includedConcepts` | string array or localized text | Illustrative concepts included in the term |
| `excludedConcepts` | string array or localized text | Common misclassifications to avoid |
| `replacedBy` | string or string array | Approved replacement when a term is deprecated |
| `createdAt` | date | Date the term entered the controlled registry |
| `deprecatedAt` | date | Date the term was deprecated |
| `changeNote` | string or localized text | Human-readable explanation of a material change |
| `owner` | string or role identifier | Editorial function responsible for review |
| `reviewedAt` | date | Date of the latest taxonomy review |

Do not add optional metadata simply to make the registry look comprehensive. Fields should be introduced when they support real governance, validation, or reader-facing behavior.

### 18.3 Identifier requirements

Taxonomy IDs MUST:

- Be lowercase and URL-safe.
- Use hyphens between words.
- Be stable across supported locales.
- Be unique within their taxonomy namespace.
- Avoid dates, release numbers, and mutable labels.
- Avoid publisher names unless the term is an institution identity.
- Avoid encoded hierarchy.
- Never be reused for a different concept.

IDs are case-sensitive in storage even though the canonical style is lowercase. Validation must reject noncanonical casing rather than silently normalizing IDs on publication.

### 18.4 Localized labels

Labels and descriptions are localized; canonical IDs are not.

The supported interface locale keys are `en`, `fa`, `ar`, and `zh-cn`. Use the exact locale keys defined by the project locale registry. The BCP 47 casing used in source-language metadata does not automatically dictate route or translation-key casing.

Translations must preserve conceptual meaning, scope, and distinction from neighboring terms. They should use recognized financial terminology in the target language, not word-for-word translation when that would create a misleading term.

English is the reference language for taxonomy definitions and change proposals. A localized label may use a standard expression that is not a literal rendering of the English label, provided the concept remains equivalent and the choice is reviewed.

### 18.5 Fallback behavior

A missing translation must not be silently presented as if it were complete.

The site may use a documented fallback for an untranslated term, normally the English label, but it must preserve the correct language metadata and avoid marking the translation as complete.

For public-facing taxonomy labels, translation coverage should be completed before a new term is promoted to a prominent navigation item.

Arabic and Persian labels require correct right-to-left treatment. Mixed-direction identifiers, acronyms, and Latin abbreviations must remain readable and must not alter the canonical stored ID.

## 19. Classification rules by entity

### 19.1 Resources

A resource should be classified by its substantive content. Publisher identity, source format, and the geographical location of its author do not determine the subject classification.

Resource classification fields should follow the content model:

- One or more categories.
- Zero or more topics.
- One resource type.
- Zero or more regions.
- Zero or more jurisdictions.
- One or more source languages where known.
- One access classification.
- Difficulty where the schema and source type make it useful.

Not every field should become a visible filter on every page.

### 19.2 Institutions

Institutions should use institution-type values and, where necessary, explicit roles. Do not reuse resource categories as institution types.

A central bank may be associated with central banking, monetary policy, financial stability, payments, statistics, and other subjects through its resources. Its institution type remains central bank.

### 19.3 Guides

A guide should have categories and topics based on the subject it teaches. A guide's author, intended audience, and difficulty are separate metadata.

A guide about tokenized deposits may be classified under banking fundamentals, payments, blockchain and DLT, or tokenization only where those broad areas are substantively treated. Do not use every adjacent category simply because the guide compares them.

## 20. Multi-category and cross-topic classification

### 20.1 When multiple categories are appropriate

Multiple categories are appropriate when a record materially addresses two or more broad domains.

Examples:

- A report on climate-related credit losses in banks may belong to risk management and sustainable finance.
- A paper on the use of AI for fraud detection may belong to artificial intelligence and compliance and AML, with cybersecurity added only if cyber controls are a substantial focus.
- A policy paper on tokenized central bank money and payment settlement may belong to central banking, payments, and tokenization where all three are core to the analysis.

### 20.2 When multiple categories are not appropriate

Do not assign categories because:

- The source cites a concept.
- A concept appears only in the introduction or conclusion.
- The publisher is associated with that field.
- The resource is broadly relevant to the financial sector.
- A category has low catalogue volume and needs more records.
- An editor wants the record to appear in more search results.

### 20.3 Category order

The first category SHOULD represent the source's central subject. Remaining categories should be ordered by substantive relevance, not by popularity, visual preference, or alphabetic convenience unless the registry explicitly mandates ordering.

### 20.4 Topic selection

A topic may cross categories. Add it when it improves precision beyond the category selection.

Examples:

- A resource categorized as risk management and financial stability may use credit risk, stress testing, systemic risk, and macroprudential policy as topics if each is substantively covered.
- A resource categorized as payments and financial infrastructure may use instant payments, ISO 20022, clearing and settlement, or cross-border payments as topics where relevant.

## 21. Classification examples

These examples illustrate the decision process. They are not actual records and must not be copied as evidence that a source has been reviewed.

### 21.1 Prudential capital standard

A formal standard setting capital requirements for banks:

- Category: banking regulation.
- Topics: Basel framework, bank capital, capital adequacy.
- Resource type: standard.
- Region: global or the explicitly defined scope of the standard.
- Jurisdiction: only where the standard has a defined legal or supervisory application.
- Format: the verified available formats.

Do not classify it as financial stability merely because capital standards support system resilience. Add financial stability only when system-wide stability is a substantive subject.

### 21.2 Central bank monetary policy report

A report explaining inflation, policy decisions, transmission, and forecasts:

- Category: monetary policy.
- Secondary category: central banking only if institutional mandate or operations are a material part of the report.
- Topics: monetary economics, monetary transmission, inflation targeting where relevant.
- Resource type: report.
- Institution type of publisher: central bank.
- Region and jurisdiction: the actual economic or legal scope.

### 21.3 Open banking regulation

A legal or supervisory framework establishing data portability and API access:

- Category: banking regulation and digital banking or FinTech where both regulatory design and technology-enabled service models are central.
- Topics: open banking, digital identity, data governance where substantively treated.
- Resource type: regulation or regulatory guidance, depending on legal status.
- Jurisdiction: the jurisdiction to which the instrument applies.
- Format: verified formats.

Do not infer that every open banking document is a regulation. Some are market standards, policy reports, or technical specifications.

### 21.4 Bank cyber resilience report

An analysis of a bank's ability to maintain critical services through cyber disruption:

- Category: cybersecurity.
- Secondary category: risk management if enterprise operational risk is also central.
- Topics: cyber resilience, operational resilience, incident response, third-party risk where covered.
- Resource type: report or research paper, depending on source form.

### 21.5 Tokenized deposit research

A paper examining deposit liabilities represented on distributed ledger infrastructure:

- Categories: tokenization and banking fundamentals; payments or blockchain and DLT only when those aspects form a material part of the analysis.
- Topics: tokenised deposits, distributed ledger technology, settlement, interoperability where covered.
- Resource type: research paper or report.
- Region and jurisdiction: based on the paper's actual scope, not the location of the authors.

### 21.6 Financial inclusion dataset

A statistical dataset measuring account ownership, access, or usage:

- Category: financial inclusion.
- Topics: financial inclusion, financial literacy only if literacy is actually measured.
- Resource type: dataset or database.
- Format: actual available data formats.
- Region and jurisdiction: the countries or regions covered by the observations.

### 21.7 Bank annual report

An annual report containing audited statements, governance, risk disclosures, and business overview:

- Category: accounting and reporting.
- Additional categories: banking fundamentals or risk management only when the record's editorial description identifies those sections as a key reason for inclusion.
- Topics: bank profitability, bank balance sheets, bank governance, or other topics actually covered.
- Resource type: report.
- Institution type: the relevant bank.
- Jurisdiction: the reporting or legal scope where it is meaningful.

The publisher's identity alone does not make the report a central-banking resource.

## 22. Facets and filter design

### 22.1 Taxonomy registry versus user interface

Not every controlled dimension should appear as a public filter. The registry supports data integrity and future discovery; the interface should expose only dimensions that help readers make a meaningful choice.

A filter should be published only when:

- Its meaning is clear to the intended audience.
- Values are sufficiently consistent.
- The catalogue contains enough relevant records to make filtering useful.
- The filter does not duplicate another dimension.
- The selected values are localized and accessible.
- The filter can be maintained without disproportionate editorial work.

### 22.2 Recommended initial filters

For the initial public discovery experience, consider:

1. Category.
2. Topic, where the taxonomy has sufficient coverage.
3. Resource type.
4. Region or jurisdiction, on pages where geography matters.
5. Language.
6. Access, where access differences are useful to readers.

Difficulty may be useful for learning-oriented pages. Format may be more useful on data and tools pages than in the global catalogue.

### 22.3 Filter behavior

Filters should use canonical IDs internally and localized labels for display.

Multiple selected filters should have predictable semantics. Within one facet, selection may use OR logic where it means "any of these values". Across different facets, selection should normally use AND logic. The chosen behavior must be consistent and explained in the interface where ambiguity may arise.

A selected filter must be removable. Empty result states should explain which filters are active and provide a clear way to broaden the search.

The initial implementation should not introduce complex faceted-search behavior unless the catalogue size and reader needs justify it.

### 22.4 No taxonomy stuffing

Do not expose every metadata value as a filter simply because it exists in the schema. Excessive filters create cognitive load and imply distinctions that may not be meaningful to readers.

## 23. Navigation, search, and SEO

### 23.1 Navigation

Categories are the default subject-browsing structure. Topics may be surfaced through related-topic links, topic pages, or search suggestions when there is enough reviewed content.

The interface must not expose the full taxonomy registry as a huge navigation menu. Navigation should reflect user tasks and the shape of the catalogue.

### 23.2 Search indexing

Search should index approved labels, descriptions, aliases, and relevant public record fields. It must not index internal editorial notes, rejected records, private submissions, or hidden taxonomy terms.

Aliases should improve recall without making unrelated records appear relevant. Search matching should preserve useful distinctions between acronyms, terms, scripts, and locales.

### 23.3 Search facets

Search facets must be derived from the same authoritative taxonomy registries used by content validation. Do not maintain a separate list of filter labels that can drift away from canonical term definitions.

### 23.4 Taxonomy landing pages

A category or topic page should exist only when it offers a meaningful curated view. It should not be generated for every term automatically.

A landing page SHOULD contain a localized definition, a useful set of records, and links to genuinely related categories or topics. Empty, duplicated, or near-empty pages should not be indexed as standalone search-engine destinations.

### 23.5 Canonical routes

If category and topic pages are implemented, their route slugs should derive from stable canonical IDs or an explicit route mapping. Localized labels may change without changing the stable term ID.

Do not change established public URLs as a side effect of translating a label. If a route must change, use a redirect and update internal references.

## 24. Localization and multilingual governance

### 24.1 Translation quality

Taxonomy labels must be translated by people with sufficient familiarity with the subject and target-language terminology. A literal translation that is technically incorrect is worse than a reviewed, idiomatic equivalent.

Translations should preserve distinctions among adjacent concepts. For example, risk, uncertainty, exposure, and loss must not collapse into one generic label if the source-language taxonomy distinguishes them.

### 24.2 Locale completeness

For a term to appear prominently in a localized navigation area, its label and concise description SHOULD be reviewed for that locale.

Where translation is incomplete, use the documented fallback policy and make no claim that the term is fully localized.

### 24.3 Right-to-left locales

Persian and Arabic taxonomy interfaces must use correct document direction and text alignment. Mixed-script labels should be tested with Latin acronyms, numbers, abbreviations, and technical identifiers.

Canonical IDs remain left-to-right machine strings. They must not be translated, transliterated, or stored in localized scripts.

### 24.4 Locale-specific concepts

Do not create separate category IDs simply because a concept has different names in different languages.

A locale-specific topic may be proposed only when the underlying concept is genuinely specific to a legal, institutional, or cultural context and cannot be represented accurately by an existing general term plus jurisdiction metadata.

## 25. Validation requirements

### 25.1 Registry validation

The validation pipeline MUST check:

- Every term has a unique, canonical ID within its registry.
- IDs follow the approved naming convention.
- Required labels exist.
- Public active categories and topics have definitions.
- Status values are valid.
- Parent references resolve.
- Parent-child structures do not contain cycles.
- Related-term references resolve or are explicitly external.
- Deprecated terms identify a replacement or explain why none exists.
- Replaced terms do not create circular replacement chains.
- Sort orders are valid and deterministic where used.
- Localized labels do not contain unintended empty values.
- Aliases do not create prohibited collisions.
- No active term duplicates another active term's meaning without an approved distinction.

### 25.2 Record validation

For every published resource and guide, the pipeline MUST check:

- At least one category exists where required by the content model.
- Every referenced category exists and is active.
- Every referenced topic exists and follows the approved lifecycle policy.
- Resource type is a valid controlled value.
- Region and jurisdiction identifiers resolve.
- Language tags are syntactically valid and follow the project's normalization policy.
- Formats, access, and difficulty values are valid.
- Deprecated terms are not used in newly submitted or materially revised records unless a migration exception exists.
- Duplicate values in arrays are rejected or normalized before publication.
- Taxonomy IDs are not supplied as localized display labels.
- Internal-only and hidden terms do not leak into public output or search facets.

### 25.3 Editorial validation

Automated validation cannot determine whether a category is semantically appropriate in every case.

An editor MUST review:

- Whether the source substantively addresses the assigned category and topics.
- Whether the primary category is appropriate.
- Whether the number of assigned values is proportionate.
- Whether jurisdiction and regional scope are supported.
- Whether source language and format are actually verified.
- Whether access labels reflect what a reader can open.
- Whether the classification is consistent with similar records.
- Whether an existing term should be used instead of proposing a new one.

### 25.4 Validation severity

Recommended severity levels:

| Severity | Meaning | Publication effect |
|---|---|---|
| Error | Invalid identifier, unresolved required reference, unknown controlled value, or integrity failure | Blocks publication |
| Warning | Potentially excessive classification, incomplete translation, suspicious alias, or unusual but valid combination | Requires review; may block depending on policy |
| Information | Non-blocking maintenance or consistency suggestion | Does not block by itself |

Warnings must be actionable. Avoid generic warnings that contributors cannot resolve.

## 26. Governance and change control

### 26.1 Who may propose terms

Contributors may propose new categories, topics, aliases, and taxonomy corrections through the repository's normal contribution process.

A proposal is not an approved taxonomy term until reviewed and merged by an authorized maintainer.

### 26.2 New category proposal

A category proposal MUST include:

1. Proposed stable ID.
2. English label.
3. Definition and intended scope.
4. Inclusion examples.
5. Exclusion examples.
6. Explanation of why existing categories are insufficient.
7. Expected reader benefit.
8. Initial records that justify the category.
9. Proposed relationships to existing categories.
10. Translation implications for supported locales.

A new category SHOULD be supported by multiple substantive records or a clearly documented strategic need. A single resource normally does not justify a new category.

### 26.3 New topic proposal

A topic proposal MUST include:

1. Proposed stable ID.
2. English preferred label.
3. Definition.
4. Inclusion and exclusion guidance where needed.
5. Related categories.
6. Synonyms and common aliases.
7. Evidence of reader or editorial need.
8. At least one real record that uses the concept meaningfully.
9. A check for existing terms with equivalent meaning.

Topics may be introduced more readily than categories, but uncontrolled creation is not acceptable.

### 26.4 Proposal review questions

Reviewers should ask:

- Does this concept already exist under another label?
- Is it a subject, a resource type, a format, a jurisdiction, or an institution attribute?
- Does it need a dedicated term or can it be represented as a topic?
- Is its scope distinguishable from adjacent terms?
- Will contributors consistently understand when to apply it?
- Does it improve reader discovery?
- Can it be translated accurately?
- Does it create a new filter or landing page that the project can maintain?
- What current records need migration?
- Does the change alter search, routes, or public metadata?

### 26.5 Approval and ownership

Maintainers approve changes according to `GOVERNANCE.md`. The project should assign an editorial owner for the taxonomy as it grows.

Taxonomy maintenance should include periodic review of term usage, empty terms, overloaded terms, near-duplicates, deprecated values, translation coverage, and categories whose boundaries are repeatedly misunderstood.

## 27. Term lifecycle

### 27.1 Status values

The content model defines the following baseline statuses:

| Status | Meaning | Public behavior |
|---|---|---|
| `active` | Approved for new and existing records | May be used in records and shown where appropriate |
| `deprecated` | Retained for historical compatibility but no longer recommended for new records | Hidden from normal selection and public filters; legacy records handled through migration policy |
| `hidden` | Maintained for internal or technical reasons but not exposed as a normal public taxonomy term | Must not appear in public navigation or filters |

A hidden term is not a convenient way to bypass approval. It must have an explicit maintenance reason.

### 27.2 Deprecation

A term may be deprecated when its meaning is obsolete, its scope has been merged into another term, terminology has materially changed, or it has become misleading.

Deprecation does not erase historical usage.

When deprecating a term:

1. Mark its status as deprecated.
2. Add a concise change note.
3. Set a replacement term where one exists.
4. Identify every resource, guide, institution, and relationship that references it.
5. Review and migrate affected records.
6. Preserve an alias or compatibility mapping where search or historical records need it.
7. Remove it from new-contribution choices and normal public filters.
8. Retain the deprecated definition until no active record depends on it and historical traceability is preserved.

### 27.3 Merge

When two terms are merged, choose one surviving canonical ID. The other term becomes deprecated and points to the surviving term.

Do not delete the losing ID immediately. Redirect old category or topic routes where they exist, and update any stored relationships that use the old identifier.

### 27.4 Split

A term should be split only when its existing scope represents multiple distinct concepts that readers need to distinguish.

A split requires a record-by-record review. Do not automatically replace one old term with every new child term. Each record must be assigned based on its content.

### 27.5 Renaming

A display-label change does not require an ID change when the concept is unchanged.

A change in conceptual meaning is not a simple rename. It requires a new term or a formally reviewed migration.

## 28. Versioning and migrations

### 28.1 Taxonomy versioning

Material taxonomy changes should be documented in the project's changelog or an appropriate decision record. If the registry later adopts an explicit taxonomy version, its versioning scheme must be consistent with the content-model version.

A change is material when it:

- Adds or removes a category.
- Changes a category's scope.
- Adds, merges, splits, or deprecates topics.
- Changes identifier semantics.
- Changes region or jurisdiction mappings.
- Changes resource-type meaning.
- Changes the interpretation of access or difficulty.
- Alters locale behavior or public routes.
- Requires existing records to be reclassified.

### 28.2 Migration plan

Every material migration SHOULD identify:

1. Reason for the change.
2. Terms affected.
3. Records affected, including each locale-specific representation.
4. Old-to-new identifier mapping where applicable.
5. Records requiring human judgment rather than mechanical transformation.
6. Route redirects, if public routes change.
7. Search-index effects.
8. Validation and acceptance criteria.
9. Rollback approach.
10. Review owner.

### 28.3 Safe migration order

A migration should generally follow this order:

1. Add new terms or mappings.
2. Update validation to recognize the transition safely.
3. Migrate records in a focused change.
4. Validate the complete catalogue.
5. Review representative and ambiguous records manually.
6. Update navigation, search facets, and localized labels.
7. Deprecate old terms.
8. Remove obsolete compatibility code only after no active record depends on it.

Do not combine a large content rewrite with an unrelated taxonomy redesign.

### 28.4 Route stability

Public routes must not break merely because taxonomy labels change. If a term ID or route must be retired, preserve a redirect where possible and update internal links.

A taxonomy migration is incomplete until both record references and reader-facing routes have been considered.

## 29. Registry implementation

### 29.1 Recommended files

The content model and technical architecture identify the following implementation locations:

| Path | Responsibility |
|---|---|
| `src/data/taxonomies/categories.ts` | Category registry |
| `src/data/taxonomies/topics.ts` | Topic registry |
| `src/data/taxonomies/resource-types.ts` | Resource-type registry |
| `src/data/taxonomies/regions.ts` | Region registry |
| `src/data/taxonomies/jurisdictions.ts` | Jurisdiction registry |
| `src/data/taxonomies/languages.ts` | Source-language registry, if a dedicated registry is needed |
| `src/data/taxonomies/formats.ts` | Source-format registry |
| `src/data/taxonomies/access.ts` | Access classification |
| `src/data/taxonomies/difficulty.ts` | Difficulty classification |
| `src/data/taxonomies/institution-types.ts` | Institution-type registry, aligned with the content model |
| `src/data/taxonomies/index.ts` | Central exports and registry composition, if useful |
| `scripts/validate-content.ts` | Record-level controlled-value validation |
| `scripts/validate-locales.ts` | Localized label and record checks |
| `tests/fixtures/` | Valid and invalid taxonomy and record examples |

This is a target organization, not a claim that every file already exists. Add only the files needed by the actual implementation.

### 29.2 Single source of truth

There must be one authoritative definition for each controlled vocabulary.

Do not separately hand-maintain taxonomy values in:

- Content schemas.
- Contributor documentation.
- Search facet configuration.
- Category navigation.
- Topic pages.
- Validation scripts.
- Translation files.
- Example records.

Where practical, derive types, validation options, navigation data, and filter labels from the registry. Avoid duplicated lists that can drift.

### 29.3 Schema validation

Content schemas should validate taxonomy references against canonical registries rather than accepting arbitrary strings.

A TypeScript type alone does not validate parsed Markdown or runtime content. Registry membership must be checked during the build or through a dedicated validation script.

### 29.4 Registry organization

Keep registries easy to review in pull requests. A maintainer should be able to identify a term's ID, labels, definition, status, and relationships without chasing multiple unrelated files.

If a registry becomes too large, it may be split by domain or maintained as data files, provided there remains one authoritative validation path.

### 29.5 No premature ontology tooling

The initial project does not require a graph database, RDF store, external ontology service, or taxonomy-management platform.

Use plain, reviewable TypeScript or structured data files until there is an evidenced requirement for a more complex system. Any move to a specialized ontology or graph platform requires an ADR and a maintenance-cost assessment.

## 30. Search normalization and language handling

Search normalization should improve recall without changing stored taxonomy identities.

Potential normalization operations include:

- Case-insensitive matching where appropriate.
- Whitespace normalization.
- Matching approved aliases.
- Handling common punctuation variants.
- Supporting approved transliteration variants.
- Matching localized labels in their own scripts.
- Recognizing accepted acronym expansions.

Normalization MUST NOT:

- Rewrite canonical IDs.
- Collapse distinct technical concepts into one term.
- Treat all Latin and non-Latin strings as interchangeable.
- Remove meaningful diacritics or characters without a language-aware rule.
- expose hidden or deprecated terms as active choices.
- Infer a taxonomy term solely from a broad word match.

Search results should preserve the term's canonical label and definition where possible so readers understand why a result matched.

## 31. Analytics and taxonomy quality indicators

Taxonomy quality should be evaluated by reader value and editorial consistency, not by the number of terms.

The project MAY monitor:

- Number of active categories and topics.
- Records per category and topic.
- Unused or rarely used terms.
- Percentage of published records with valid classifications.
- Percentage of taxonomy terms with reviewed labels in each locale.
- Number of records using deprecated terms.
- Number of ambiguous or duplicate aliases.
- Search queries that return no useful results.
- Filters that are rarely selected or routinely produce empty results.
- Categories that contain many unrelated records.
- Topics that are repeatedly confused by contributors.
- Median number of categories and topics per record.

Metrics must be interpreted carefully. A rarely used term may still be important for a specialized subject. A highly used category may be too broad rather than successful.

Do not optimize the taxonomy for vanity metrics such as the number of category pages or the total number of tags.

## 32. Common classification errors

The following mistakes should be treated as editorial defects:

| Error | Why it is wrong | Correct approach |
|---|---|---|
| Using PDF as a category | Confuses subject with format | Assign a subject category and a PDF format |
| Using a publisher as a topic | Confuses source identity with subject | Reference the institution separately |
| Using a country as a category | Confuses geography with subject | Use region or jurisdiction |
| Using English as a category | Confuses language with subject | Use source-language metadata |
| Adding AI because a report mentions an algorithm once | Overstates the report's subject | Add AI only when it is substantively addressed |
| Marking every international institution report as global | Confuses publisher identity with geographic scope | Classify the source's actual coverage |
| Treating regulation and guidance as the same resource type | Erases legal status and source function | Choose the resource type that matches the actual instrument |
| Creating one topic per regulation or publication title | Creates a brittle, source-specific vocabulary | Use concepts and record-level metadata |
| Assigning every adjacent category | Reduces the precision of filters | Use the central category and only materially relevant secondary categories |
| Creating separate IDs for translations | Fragments one concept across locales | Keep one canonical ID and localize the label |
| Deleting deprecated IDs immediately | Breaks old records and history | Deprecate, migrate, preserve mappings, then retire safely |
| Treating an AI-generated classification as approved | Removes editorial accountability | Require human review |

## 33. Operational checklists

### 33.1 Before adding a category

- [ ] The concept represents a durable, broad area.
- [ ] Existing categories do not already cover it.
- [ ] Its boundary with adjacent categories is explicit.
- [ ] It improves reader navigation.
- [ ] More than one current or planned record can justify it, or a strategic reason is documented.
- [ ] It has an English label and definition.
- [ ] Translation requirements are understood.
- [ ] Migration and navigation effects have been reviewed.
- [ ] An authorized maintainer has approved the proposal.

### 33.2 Before adding a topic

- [ ] The concept is substantively distinct.
- [ ] It is not merely an acronym, alias, title, or spelling variant.
- [ ] Its definition and scope are clear.
- [ ] Related categories are identified.
- [ ] Similar existing topics have been checked.
- [ ] At least one real record supports its use.
- [ ] The term improves discovery.
- [ ] Aliases and localization needs are documented.
- [ ] An authorized maintainer has approved the proposal.

### 33.3 Before publishing a classified record

- [ ] At least one category is assigned where required.
- [ ] The first category represents the central subject.
- [ ] Additional categories are justified.
- [ ] Every topic represents substantive coverage.
- [ ] Resource type describes the source itself.
- [ ] Region describes geographic scope.
- [ ] Jurisdiction describes legal or regulatory scope.
- [ ] Source languages are verified.
- [ ] Formats are actually available.
- [ ] Access condition is accurate.
- [ ] Difficulty is suitable for the material, where used.
- [ ] No deprecated or hidden term is used incorrectly.
- [ ] All IDs resolve against the authoritative registries.
- [ ] Classification has received editorial review.

### 33.4 Before releasing a taxonomy change

- [ ] The change is documented.
- [ ] Existing records have been identified.
- [ ] Record and translation migrations are complete.
- [ ] Validation passes across the full catalogue.
- [ ] Search facets use the updated registry.
- [ ] Navigation and landing pages are coherent.
- [ ] Localized labels are reviewed or use the documented fallback.
- [ ] Public routes and redirects have been considered.
- [ ] Deprecated terms are handled correctly.
- [ ] The changelog or ADR has been updated where appropriate.

## 34. Relationship to other project standards

This document must be read alongside:

- `docs/CONTENT_MODEL.md` — entity definitions, record fields, identity, lifecycle, localization, and relationship model.
- `docs/TECHNICAL_ARCHITECTURE.md` — registry implementation, validation, build, search, and deployment.
- `docs/ACCESSIBILITY.md` — accessible navigation, filter behavior, language metadata, and right-to-left presentation.
- `docs/BRAND_GUIDELINES.md` — editorial voice, labels, and information architecture principles.
- `docs/DESIGN_TOKENS.md` — visual tokens used by taxonomy navigation and filter components.
- `CONTRIBUTING.md` — contributor workflow and proposed changes.
- `GOVERNANCE.md` — approval authority and project decision-making.
- `CHANGELOG.md` — notable taxonomy and content-model changes.

The content model defines which fields and entities exist. This document defines the meaning and governance of classification values. The technical architecture defines how the values are validated and delivered. These layers should remain aligned but should not be duplicated.

## 35. Ownership and review cadence

**Taxonomy owner:** Project maintainers or a designated editorial maintainer  
**Reference language:** English  
**Supported interface locales:** en, fa, ar, zh-cn  
**Primary registries:** Categories, topics, resource types, regions, jurisdictions, languages, formats, access, difficulty, and institution types  
**Review triggers:** New terms, repeated classification errors, material changes in financial terminology, regulatory changes affecting taxonomy meaning, new locales, major content-model revisions, and navigation redesigns

The taxonomy SHOULD receive a periodic review at least annually once the catalogue is actively maintained. It should also be reviewed when a material pattern of ambiguity emerges. A scheduled review does not justify changing stable terms without evidence.

A review should focus on meaning, usage, translation quality, reader discovery, and maintenance cost. It should not create churn for the sake of appearing active.

## 36. Final standard

A sound taxonomy makes the catalogue easier to understand without pretending that the financial system can be reduced to a perfect tree.

Categories should provide a stable map of the broad subject areas. Topics should add precision across those areas. Resource types should describe the source itself. Geographic and legal facets should represent scope accurately. Languages, formats, access, and difficulty should answer their own distinct questions.

The project should prefer a small number of well-defined terms, applied consistently and reviewed by people, over a large uncontrolled tag collection. Every active term should have a clear meaning, every classification should have a defensible reason, and every material change should preserve the integrity of existing records and public routes.

The purpose of taxonomy is not to maximize labels. It is to help a reader find the right financial knowledge, understand why it is relevant, and move confidently from one related source to another.
