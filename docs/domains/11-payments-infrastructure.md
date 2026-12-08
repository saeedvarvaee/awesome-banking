<!-- GOOGLE_TRANSLATE:START -->
> **Read this page in:** [English](https://translate.google.com/translate?sl=en&tl=en&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F11-payments-infrastructure.md) · [فارسی](https://translate.google.com/translate?sl=en&tl=fa&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F11-payments-infrastructure.md) · [العربية](https://translate.google.com/translate?sl=en&tl=ar&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F11-payments-infrastructure.md) · [简体中文](https://translate.google.com/translate?sl=en&tl=zh-CN&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F11-payments-infrastructure.md) · [Español](https://translate.google.com/translate?sl=en&tl=es&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F11-payments-infrastructure.md) · [हिन्दी](https://translate.google.com/translate?sl=en&tl=hi&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F11-payments-infrastructure.md) · [Français](https://translate.google.com/translate?sl=en&tl=fr&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F11-payments-infrastructure.md)
>
> *Machine translation by Google Translate. The English source remains authoritative. Verify technical, legal and regulatory terminology against the original.*
<!-- GOOGLE_TRANSLATE:END -->

[← Previous: Financial Markets and Capital Markets](https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/domains/10-financial-markets.md) · [Next: Digital Banking and Neobanks →](https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/domains/12-digital-banking.md)

## 11. Payments and Financial Infrastructure

Payments are not a single technology or a synonym for digital wallets. They are legally and operationally coordinated arrangements that discharge obligations by combining customer interfaces, payment instruments, regulated providers, schemes, messaging networks, clearing mechanisms, settlement assets, liquidity facilities, reconciliation and dispute rules. A payment message can travel without funds moving at that moment; an authorisation can approve a transaction without final interbank settlement; and a customer-facing confirmation may precede the legally final settlement event.

This section studies the full payment value chain, the economics of payment networks, the architecture of national and cross-border infrastructure, the legal and supervisory perimeter, operational resilience and the specific structure of Iran's payment ecosystem. It distinguishes official standards from local implementation rules and treats transaction limits, cut-off times and fees as time-sensitive regulatory data.

### 11.1. National payment system architecture and institutional map

A national payment system is an ecosystem, not a single switch. Map the roles and legal responsibilities of:

- Central bank: operator, settlement agent, overseer, rule-maker or liquidity provider, depending on jurisdiction.
- Payment system operator: owns or operates the technical and rule infrastructure of a rail.
- Scheme owner: defines participation, message, pricing, dispute, risk and brand rules.
- Direct participant: connects to the system and settles obligations in its own account.
- Indirect participant or sponsor: reaches the system through a direct participant or service provider.
- Issuer and account-servicing institution: maintains the payer's account or payment credential and authorises transactions.
- Acquirer: contracts with merchants, routes card acceptance and receives settlement on their behalf.
- Payment processor: performs technical processing, message routing, reconciliation or related services.
- Payment gateway and orchestration provider: connects merchant systems to multiple processors, acquirers and alternative methods.
- Payment facilitator: aggregates and underwrites sub-merchants under a sponsor/acquirer model.
- E-money issuer and wallet provider: issues or records stored value and must meet local safeguarding and redemption rules.
- Settlement bank, correspondent and liquidity provider: provides the account, currency access or intraday funding needed to complete settlement.
- End users: consumers, merchants, corporates, governments and financial institutions.

For each actor, record the legal entity, licence or authorisation, customer contract, data controller/processor role, safeguarding obligation, scheme membership, settlement account, service-level commitments and liability for error, fraud or default. Do not infer the legal provider from an app brand or front-end.

### 11.2. Payment instruments and rails

| Rail or instrument | Main use | Processing and settlement logic | Main analytical issues |
|---|---|---|---|
| Cash | In-person final payment | Physical transfer of central-bank-issued currency | Cash logistics, counterfeiting, acceptance, access and cash-cycle costs |
| Cheques and image clearing | Business and legacy account payments | Presentment, image/data exchange, clearing cycles, returns and bank settlement | Funds availability, duplicate presentment, fraud, return windows and legal validity |
| ACH / batch credit and debit | Payroll, pensions, bills, direct debit and bulk transfers | Files or batches are validated, cleared and settled in scheduled cycles | Mandates, returns, cut-offs, batch risk and deferred settlement exposure |
| RTGS | High-value and time-critical interbank transfers | Individual gross settlement, usually in central-bank money | Intraday liquidity, queues, gridlock, participant default and finality |
| Instant A2A | P2P, merchant, biller and government transfers | Individual payment routing with immediate or near-immediate availability; settlement design varies | 24/7 liquidity, irrevocability, fraud, reachability and resilience |
| Cards | POS, e-commerce, recurring and ATM | Authorisation, clearing/presentment, net settlement and customer posting are distinct | Issuer/acquirer economics, interchange, scheme fees, fraud and chargebacks |
| Mobile money and e-money | Wallet transfers, cash-in/out and low-value payments | Value is recorded on an issuer/platform ledger and backed or safeguarded under local law | Float, redemption, agent liquidity, safeguarding and interoperability |
| QR and request-to-pay | Merchant checkout, invoices and bill collection | QR or request message initiates a payment on an underlying account, card or wallet rail | Wrong-payee risk, consent, QR substitution and confusing request with completed payment |
| Cross-border correspondent transfer | Remittances, trade and corporate payments | Instructions traverse banks and messaging networks; funds move through nostro/vostro and settlement accounts | FX spread, intermediary fees, cut-offs, sanctions, repair and trapped liquidity |
| Tokenised payment arrangements | Wholesale settlement and programmable payments | A ledger records token transfer; legal claim and settlement asset depend on design | Redemption, finality, governance, custody, liquidity fragmentation and legal status |

A payment channel (mobile app, browser, POS terminal or API) is not a rail. A QR code is a data carrier, not a settlement system. A wallet can initiate or store value but may rely on a bank, card network, ACH or instant payment system to move funds.

### 11.3. Payment lifecycle: from instruction to finality

1. **Initiation:** capture payer, payee, amount, currency, purpose, requested date, channel and unique instruction identifier.
2. **Identity and consent:** authenticate the user, confirm authority, validate mandate and record consent where a third party initiates or accesses data.
3. **Fraud and compliance controls:** apply risk-based fraud, sanctions, AML/CFT and transaction-monitoring controls at the legally appropriate stage.
4. **Authorisation:** check balance, credit line, account status, limits, merchant data and scheme rules. Card authorisation may reserve funds; it is not the same as settlement.
5. **Routing and acceptance:** select a rail, scheme, processor or correspondent, validate participant reachability and message syntax, and receive technical acknowledgement.
6. **Clearing:** exchange, validate, match and aggregate instructions; calculate bilateral or multilateral obligations, fees, returns and net positions.
7. **Settlement:** discharge interparticipant obligations by debiting and crediting settlement accounts. Identify whether settlement is gross or net, deferred or immediate, prefunded or collateralised, and in central-bank or commercial-bank money.
8. **Posting and reconciliation:** post customer and general-ledger entries; reconcile initiation, authorisation, clearing, settlement, safeguarding and bank statements.
9. **Exceptions and redress:** process rejects, returns, reversals, refunds, chargebacks, disputes, unauthorised transactions and customer complaints.
10. **Monitoring and recovery:** monitor capacity, latency, participant health, liquidity, fraud, cyber threats and third-party services; test incident response and recovery.

Every lifecycle transition should have a defined state, owner, timestamp, unique identifier, control, audit record and failure path. The most useful operational design is a canonical payment state machine that distinguishes accepted, pending, authorised, cleared, settled, posted, returned, reversed, refunded and disputed. Never collapse these states into a single ambiguous label such as successful.

### 11.4. Clearing, settlement and settlement finality

**Clearing** is the process of transmitting, validating, matching and, where applicable, calculating obligations. **Settlement** is the discharge of those obligations through the transfer of funds or assets. The two can be tightly integrated, but they are not interchangeable.

- Gross settlement: each payment is settled individually. It reduces bilateral or multilateral credit exposures but can require more intraday liquidity.
- Deferred net settlement (DNS): obligations are accumulated and netted, then settled at defined times. It reduces liquidity demand but creates exposures between cycles.
- Hybrid settlement: combines queueing, offsetting, liquidity-saving algorithms and gross settlement.
- Prefunded settlement: participants place funds or collateral before payment execution to reduce settlement exposure.
- Central-bank money settlement: settlement occurs in central-bank accounts and generally avoids commercial settlement-bank credit exposure.
- Commercial-bank money settlement: settlement occurs through a commercial bank; the FMI must manage the resulting credit and liquidity risk.
- Delivery-versus-payment (DvP): securities delivery is conditional on the corresponding cash leg settling.
- Payment-versus-payment (PvP): one currency leg settles if and only if the other currency leg settles, reducing principal risk in FX transactions.

Settlement finality is a legal and system-rule question. Identify the point at which a transfer becomes irrevocable and unconditional, the treatment of participant insolvency, the applicable law and the interaction with netting and insolvency rules. Technical acknowledgement, customer notification and ledger posting do not independently establish legal finality.

### 11.5. Financial market infrastructures and the PFMI framework

The CPMI-IOSCO Principles for Financial Market Infrastructures (PFMI) are the core international standard for systemically important payment systems, central securities depositories, securities settlement systems, central counterparties and trade repositories. They address legal basis, governance, comprehensive risk management, credit and liquidity risk, collateral, settlement finality, money settlement, delivery-versus-payment, participant default, business risk, custody, investment, operational risk, access, efficiency and transparency.

A practical FMI assessment should ask:

- Is the legal basis clear, enforceable and valid in every relevant jurisdiction?
- Does governance identify public-interest objectives, accountable decision-makers and conflicts?
- Are credit, liquidity, legal, custody, investment, operational and business risks measured together?
- Are financial resources, collateral and liquidity facilities adequate under extreme but plausible stress?
- Is the point of final settlement legally certain?
- Is settlement conducted in central-bank money where practical, or are commercial-bank exposures controlled?
- Are default procedures, recovery plans and orderly wind-down arrangements credible?
- Are access criteria risk-based, transparent and proportionate?
- Are operational capacity, cyber resilience, data integrity and third-party dependencies tested?
- Are rules, quantitative disclosures and participant obligations transparent?

Not every payment product is automatically a systemically important FMI. Applicability of PFMI depends on the system, its legal status, designation and the jurisdiction's implementation.

### 11.6. Card payment economics and the four-party model

In a common four-party card model, the cardholder pays the merchant; the issuer serves the cardholder; the acquirer serves the merchant; and the scheme coordinates network rules and message exchange. Three-party and domestic models allocate roles differently.

Separate these events:

- Authorisation: the issuer or its processor approves or declines the request.
- Clearing/presentment: the acquirer submits the financial transaction and associated data.
- Interparticipant settlement: net obligations between issuers and acquirers are discharged.
- Merchant funding: the acquirer pays the merchant under the merchant agreement and settlement timetable.
- Cardholder posting: the issuer posts the transaction to the customer's account.

Typical economic components include merchant service charge, interchange, scheme assessment, processor and gateway fees, terminal costs, fraud losses, chargebacks, refunds, reserves and value-added services. Interchange is generally a transfer between acquiring and issuing sides under scheme rules; it is not synonymous with the acquirer's net profit. Gross payment volume is not revenue.

Analyse card economics by merchant category, ticket size, domestic/cross-border mix, card-present/card-not-present, debit/credit/prepaid, authentication method, dispute reason, routing and issuer/acquirer concentration. Consider regulation of interchange and routing, competition law, scheme governance and the risk that fee changes alter merchant acceptance or cardholder incentives.

### 11.7. Payment business models and revenue pools

| Business model | Revenue pools | Main cost and risk drivers |
|---|---|---|
| Issuer / account-servicing bank | Account relationship, payment fees, FX, card economics and cross-sell | Authorisation, fraud, scheme costs, servicing, liquidity and regulatory obligations |
| Merchant acquirer | Merchant service charge, terminal, gateway and value-added services | Interchange, scheme assessments, processor cost, chargebacks, reserves and merchant risk |
| Gateway / orchestration provider | Subscription, per-transaction fee, routing, reconciliation and fraud services | Cloud, integrations, certification, tokenisation, support and third-party processor cost |
| Payment facilitator | Sub-merchant processing margin, platform subscription and embedded services | KYB, underwriting, sponsor-bank costs, fraud, disputes, reserves and sub-merchant default |
| Card scheme / network | Network assessments, processing, licensing and data services | Network resilience, security, rule governance, innovation and regulatory intervention |
| Instant payment operator | Participant access, transaction and ancillary fees, or public/consortium funding | 24/7 operations, liquidity, directory, fraud infrastructure, participant support and cyber resilience |
| Remittance / cross-border PSP | Transfer fee, FX spread, payout and cash-in/out fees, business APIs | Correspondents, prefunding, FX, compliance, local payout and corridor concentration |
| Wallet / e-money issuer | Merchant fees, transfer fees, interchange share where applicable and premium services | Safeguarding, redemption, agents, fraud, KYC, liquidity and customer acquisition |
| Bank-led utility / consortium | Participant contributions, access fees and shared services | Governance, integration, common standards, security and collective decision-making |

A payment company can process enormous value and still earn a small net margin. Evaluate revenue after pass-through fees and variable costs. Separate gross merchandise value, gross payment volume, processed value, net revenue, contribution margin, operating profit and cash conversion. A float balance is not automatically free funding: legal safeguarding, liquidity and redemption requirements can restrict its use.

### 11.8. Payment unit economics and performance metrics

| Metric | Formula or definition | Interpretation |
|---|---|---|
| Net take rate | Net payment revenue ÷ processed payment value × 10,000 | Expressed in basis points; define gross/net and pass-through fees |
| Revenue per transaction | Net payment revenue ÷ successful transactions | Segment by rail, channel, merchant and geography |
| Contribution per transaction | Net revenue − variable network, processing, fraud, dispute and service cost | Core unit economics before fixed costs |
| Cost per transaction | Attributable operating cost ÷ completed transactions | Include exception handling and support consistently |
| Authorisation approval rate | Approved valid requests ÷ valid authorisation requests | Review with fraud, false declines and issuer availability |
| STP rate | Eligible transactions completed without manual repair ÷ eligible transactions | Define the start and end points of the denominator |
| End-to-end latency | Funds-available time − accepted-instruction time | Report median, p95 and p99, not only average |
| Settlement fail rate | Failed or unsettled obligations ÷ obligations due | Segment by system, currency, participant and cause |
| Fraud loss rate | Net fraud losses ÷ transaction value or count | Report both value- and count-based measures |
| Chargeback ratio | Chargebacks ÷ settled card transactions | Use scheme-specific definitions and time windows |
| Merchant retention | Active merchants retained ÷ active merchants at period start | Use cohorts by size, vertical and acquisition channel |
| Intraday liquidity utilisation | Peak settlement funding used ÷ available intraday liquidity | Measure peak and stressed needs, not daily averages |

**Illustrative unit-economics example:** a PSP processes 2 million transactions per month. Net revenue averages 0.18 currency units per transaction; processing, scheme and variable servicing costs total 0.09; fraud and dispute losses average 0.015. Monthly contribution before fixed technology, compliance, sales and capital costs is:

`2,000,000 × (0.18 − 0.09 − 0.015) = 150,000`

A 10% increase in volume does not guarantee a 10% increase in profit. Routing mix, fraud, refunds, scheme pricing, support intensity and merchant concentration can change the contribution margin.

### 11.9. Cross-border payments and correspondent banking

A cross-border transfer may involve the payer's bank or PSP, one or more correspondent banks, a messaging network, FX liquidity providers, a clearing or settlement system, a beneficiary bank and a local payout provider. Messaging and settlement are different layers. SWIFT is primarily a secure financial messaging network; it is not itself a bank account or a universal settlement ledger.

Analyse:
- Correspondent and respondent bank roles, nostro/vostro accounts and account reconciliation.
- Serial and cover payment structures, payment transparency and data completeness.
- Currency conversion, spread, quote validity, cut-offs, holidays and liquidity by currency.
- Intermediary deductions, lifting fees, return charges and beneficiary amount certainty.
- Sanctions screening, AML/CFT, payment transparency and data retention.
- Repair rates, straight-through processing, rejected payments and trapped funds.
- De-risking and loss of correspondent relationships, especially for smaller banks and high-risk corridors.
- Remittances, payout networks, cash agents and the economics of last-mile distribution.

The G20 roadmap aims to improve speed, cost, transparency and access. Technology alone is not enough: legal frameworks, operating hours, data requirements, competition, FX markets and domestic payment-system design also matter. Project Nexus is a useful blueprint for interlinking instant payment systems, not a claim that every domestic rail is already connected.

### 11.10. Financial messaging and technical standards

- **ISO 20022:** a modelling methodology, business dictionary and message repository. It is not simply an XML file format. Message families commonly encountered in payments include pain (payment initiation), pacs (payments clearing and settlement), camt (cash management and account reporting), and selected admi messages. Exact usage depends on scheme and market practice.
- **ISO 8583:** widely used card transaction message standard. Field definitions, private extensions and processing rules vary by network and implementation.
- **SWIFT FIN / MT and CBPR+:** understand legacy message categories, migration scope and the transition to ISO 20022. The cross-border payment instruction coexistence period ended on 22 November 2025; reporting and other message categories may follow different migration paths.
- **EMV:** specifications for chip, contactless, QR and related payment interactions. EMV does not replace issuer authorisation, clearing or settlement.
- **PCI DSS:** security requirements for environments that store, process or transmit payment account data. Scope and service-provider responsibility must be established, not assumed.
- **3-D Secure:** an authentication protocol for card-not-present transactions. Authentication results affect liability and risk but do not guarantee that a transaction is fraud-free.
- **Tokenisation:** replaces sensitive account data with a constrained payment token. Token lifecycle, domain controls, cryptographic key management and token assurance matter.
- **APIs and open banking:** enable payment initiation and data access under consent, authentication, liability and security rules. An API call is not a settlement event.

ISO 20022 migration creates data-quality and operational work: party identification, address structure, purpose codes, remittance information, regulatory reporting, sanctions screening, reconciliation and downstream data mapping all need to be reviewed. Translating rich structured data into truncated legacy fields can destroy information needed for compliance and straight-through processing.

### 11.11. Fraud, consumer protection and payment integrity

Payment fraud is not one risk category. Separate:
- Unauthorised account access and account takeover.
- Card-not-present fraud, counterfeit or lost/stolen card fraud and merchant collusion.
- Authorised push-payment scams where the customer is manipulated into authorising a transfer.
- Mule accounts, synthetic identities, merchant laundering and triangulation.
- QR substitution, phishing, social engineering and fake payment confirmations.
- Refund abuse, chargeback fraud, friendly fraud and first-party misuse.
- Insider fraud, privileged-access abuse, data theft and payment-file manipulation.

Design controls across onboarding, device and session risk, beneficiary creation, transaction velocity, behavioural analytics, payee verification, confirmation of payee, sanctions screening, transaction monitoring, step-up authentication, cooling-off periods where lawful, limits, anomaly detection and post-payment recovery. Avoid indiscriminate friction: measure false positives, customer abandonment, accessibility and fraud displacement.

Consumer protection must define unauthorised-payment liability, reimbursement rules, error resolution, complaints, disclosures, execution time, fees, safeguarding, data use and the treatment of mistaken payments. Scheme rules and national law may allocate liability differently. A technically valid authentication event does not, by itself, settle every question of customer authorisation or legal responsibility.

### 11.12. Operational resilience, cyber security and third-party dependencies

Payment services are time-critical and increasingly continuous. Resilience must be measured at end-to-end service level, not only at the data-centre level. Map dependencies on:
- Core banking, ledger, payment hub, fraud engine and sanctions screening.
- Network links, DNS, telecom operators, certificates, HSMs and cryptographic key services.
- Cloud regions, managed service providers, data centres and software supply chains.
- Card schemes, processors, acquirers, settlement banks and liquidity providers.
- Identity providers, device intelligence, directory services and API gateways.
- Power, cooling, physical access, staffing and incident communication channels.

Set impact tolerances, recovery time and recovery point objectives, capacity thresholds, failover criteria, data integrity checks, manual fallback, participant communications and post-incident remediation. Test correlated failures and cyber scenarios, not only isolated component outages. A payment system can be technically available while a critical participant, settlement bank or directory is not reachable.

### 11.13. Iran's national payment infrastructure

Iran should be analysed as an interconnected national ecosystem with different layers. The names below describe functions at a high level; current operational schedules, transaction ceilings, fees and access requirements must be verified against current Central Bank of Iran notices and system operators.

| System | Functional layer | What it does | What it should not be confused with |
|---|---|---|---|
| شتاب (Shetab) | Interbank card switching | Connects participating card networks and routes interbank card transactions | شاپرک and merchant acquiring |
| شاپرک (Shaparak) | Card acceptance ecosystem | Organises the card-payment acceptance infrastructure and PSP ecosystem | The central-bank settlement account or the entire national payment system |
| ساتنا (SATNA) | RTGS / interbank settlement | Gross settlement of eligible interbank payment instructions under CBI rules | A card switch or a financial messaging service |
| پایا (Paya) | ACH / batch clearing | Processes bulk and account-to-account transfers in scheduled cycles | Individual real-time gross settlement |
| پل (Pell) | Instant retail transfer rail | Supports immediate account-to-account transfers within current system rules | A universal substitute for every payment rail |
| سپام (SEPAM) | Financial messaging | Supports electronic exchange of financial messages between participating institutions | Movement or final settlement of funds |
| چکاوک | Cheque clearing | Electronic cheque presentment and clearing workflow | Cheque issuance and lifecycle records |
| صیاد | Cheque lifecycle and registry controls | Supports registration, confirmation and transfer-related cheque controls | A payment settlement rail |
| Merchant settlement arrangements | Acquiring settlement | Reconciles card acceptance and transfers merchant receivables through banking rails | The authorisation switch itself |

The Iranian case study should cover the Central Bank of Iran's statutory role, payment-system oversight, operator and PSP licensing, payment-system circulars, transaction transparency and AML/CFT requirements, card acceptance economics, cheque law and the separation between messaging, clearing and settlement. The Anti-Money Laundering Law and its amendments refer to national payment systems including SATNA, Shetab, Paya and Shaparak; consult the current consolidated legal text rather than relying on an old summary.

Useful primary entry points:
- [Central Bank of the Islamic Republic of Iran](https://www.cbi.ir/)
- [Shaparak](https://www.shaparak.ir/)
- [World Bank: Iran Economic Monitor, financial infrastructure annex](https://documents1.worldbank.org/curated/en/413411481911682611/pdf/105714-FARSI-PUBLIC-Iran-Economic-Monitor-Seizing-The-Opportunity-Spring-2016.pdf)
- [Iran AML/CFT legal framework](https://www.cbi.ir/) — verify the current consolidated statute and subsequent amendments through official legal publication channels.

Do not publish a permanent table of transfer ceilings, exact cut-off times or fees unless the table is date-stamped, linked to the applicable circular and regularly revalidated. These are operational rules, not timeless properties of a rail.

### 11.14. International payment architectures: comparative cases

| Jurisdiction | Important rails and operators | Regulatory and design questions |
|---|---|---|
| United States | Fedwire Funds, FedNow, ACH, The Clearing House RTP, card networks and correspondent wires | Federal Reserve, OCC, FDIC, CFPB, FinCEN and state authorities have different mandates; compare public and private rails, consumer error resolution and access |
| Euro area / EU | T2, TIPS, SEPA Credit Transfer, SEPA Instant Credit Transfer and card schemes | ECB and national central banks, EBA and national authorities; examine Instant Payments Regulation, payee verification and settlement in central-bank money |
| United Kingdom | CHAPS, Faster Payments, Bacs, card schemes and Open Banking payment initiation | Bank of England, PSR and FCA; distinguish systemic oversight, competition, safeguarding and consumer protection |
| India | UPI, IMPS, NEFT, RTGS, NACH and RuPay | RBI is the central bank and regulator; NPCI operates multiple retail payment systems. Analyse interoperability, scale, fraud and governance |
| Brazil | Pix, STR, boleto, card schemes and Open Finance | Banco Central do Brasil's scheme and oversight design; study access, pricing, fraud and platform interoperability |
| Singapore | FAST, PayNow, MEPS+, GIRO and cross-border linkages | MAS licensing and technology-risk expectations; study participant classes, safeguarding and regional interlinking |
| China | CNAPS, high-value and bulk payment systems, UnionPay and non-bank payment platforms | PBOC and other authorities; study platform concentration, data governance, clearing access and changing rules |
| Iran | Shetab, Shaparak, SATNA, Paya, Pell, Sepam and cheque-related systems | CBI rules, national interoperability, card acceptance, transaction traceability, PSP oversight and current operating circulars |

These systems are not directly comparable by transaction count alone. Compare population, cash usage, payment mix, average ticket size, business-to-business share, operating hours, settlement asset, participation model, pricing, fraud reimbursement, interoperability and legal finality.

### 11.15. Governance, regulation and oversight

Payment activities may be regulated through central-bank statutes, payment-system laws, payment-services and e-money laws, banking rules, consumer-protection law, AML/CFT, sanctions, privacy and cybersecurity requirements, competition law, securities law and insolvency law. The regulated perimeter depends on the activity and jurisdiction.

For each provider and rail, assess:
- Licensing, authorisation, registration and change-of-control requirements.
- Safeguarding, segregation, redemption and protection of customer funds.
- Capital, liquidity, settlement and prefunding requirements.
- Direct and indirect participation, access criteria and sponsor arrangements.
- Scheme rulebooks, governance, fee setting, transparency and dispute allocation.
- Operational resilience, incident reporting, cyber security and outsourcing.
- Consumer disclosures, execution time, refunds, complaints and reimbursement.
- AML/CFT, sanctions, payment transparency, recordkeeping and suspicious activity reporting.
- Data protection, localisation, cross-border transfers and retention.
- Competition, interoperability, portability and fair access.

The PFMI, CPMI work programme, G20 cross-border payments roadmap and local payment-system oversight policies are complementary but not interchangeable. International principles do not automatically become domestic law without adoption or implementation.

### 11.16. Data, observability and operational reporting

A useful payments data model should link instruction ID, end-to-end ID, message ID, scheme reference, authorisation code, clearing reference, settlement reference, customer account, merchant, participant, currency, amount, timestamps, status transitions, reason codes, fees, fraud outcomes and ledger postings.

Build dashboards that separate:
- Volume, value, average ticket size and payment mix.
- Acceptance, authorisation, completion and rejection rates.
- Latency distribution, availability and participant reachability.
- Clearing exceptions, returns, settlement fails and suspense balances.
- Fraud losses, scam claims, chargebacks and recovery.
- Merchant onboarding, active merchants, churn and concentration.
- Revenue, pass-through costs, take rate, contribution and customer support cost.
- Intraday liquidity, peak funding, collateral, queue age and gridlock.
- Incident count, impact duration, recovery time and repeat findings.

Do not aggregate unlike rails or mix transaction initiation counts with settled transaction counts. Define the denominator, time zone, currency conversion, treatment of reversals and late-arriving records before comparing metrics.

### 11.17. Learning sequence

1. Learn the difference between payment instrument, channel, scheme, rail, clearing, settlement and messaging.
2. Draw a national payment-system map and identify the legal entity behind each function.
3. Trace one card payment and one account-to-account transfer from initiation to final settlement.
4. Compare RTGS, ACH/DNS, instant payment and card settlement models.
5. Learn ISO 20022 message families, ISO 8583, EMV and PCI DSS.
6. Study correspondent banking, FX, remittances and cross-border payment transparency.
7. Read PFMI and assess legal basis, governance, liquidity, finality and resilience.
8. Build payment business-model and unit-economics models.
9. Analyse fraud, disputes, safeguarding, consumer protection and cyber resilience.
10. Compare the US, EU, UK, India, Brazil, Singapore, China and Iran.
11. Build a full payment-system assessment and stress-test a major participant outage.
12. Revisit current laws, scheme rules and operational notices before making implementation decisions.

### 11.18. Practical analyst and engineering projects

- **National system map:** create a participant and legal-entity map for one country, including operator, scheme, regulator, settlement bank and end users.
- **Payment sequence diagram:** map a card purchase, instant transfer and cross-border remittance with all messages, state transitions and fund movements.
- **RTGS versus DNS simulator:** create 10 participants, calculate gross and net obligations, model liquidity-saving queues and simulate one participant failing to settle.
- **ISO 20022 message mapping:** map a customer credit transfer across pain, pacs and camt messages; document data lineage and repair cases.
- **Card acquiring P&L:** calculate merchant service charge, interchange, scheme fees, processor costs, gateway fees, fraud, chargebacks, reserves and contribution.
- **PSP unit economics:** build a cohort model for payment volume, net take rate, variable costs, fraud, active merchants, churn and break-even scale.
- **Instant-payment resilience test:** model participant outage, fraud spike, directory failure and liquidity shortage; define fallback and recovery.
- **Cross-border corridor study:** compare fees, FX spread, speed, transparency, rejection rate and prefunding needs across a remittance corridor.
- **Iran payment-rail matrix:** compare Shetab, Shaparak, SATNA, Paya, Pell, Sepam, Chakavak and Sayad by layer and current official legal source.
- **PFMI self-assessment:** score governance, legal basis, credit, liquidity, settlement finality, money settlement, operational risk, access and disclosure.
- **Payment incident post-mortem:** reconstruct a duplicate debit or delayed merchant payout and quantify customer, liquidity and financial impact.
- **Instant cross-border design:** propose scheme governance, FX, liquidity, directories, ISO 20022 data, sanctions, dispute and customer pricing for two linked instant systems.

### 11.19. Books, courses and video resources

**Books**
- [The Pay Off: How Changing the Way We Pay Changes Everything — Gottfried Leibbrandt and Natasha de Terán](https://www.ipgbook.com/the-pay-off-products-9781783966073.php). A broad account of the payment industry, cross-border infrastructure, business models, fraud, technology and regulation.
- [Paying with Plastic: The Digital Revolution in Buying and Borrowing — David S. Evans and Richard Schmalensee](https://mitpress.mit.edu/9780262250528/paying-with-plastic/). A foundational study of card networks as two-sided platforms, interchange, competition, pricing and the card ecosystem.

**Video and online learning**
- [How the FedNow Service Works — Federal Reserve Financial Services](https://www.youtube.com/watch?v=le8Me8AfK8k). A visual introduction to instant payment flows.
- [FedNow Service — official system education and documentation](https://www.frbservices.org/financial-services/fednow-service/about-fednow-service/).
- [BIS Project Nexus](https://www.bis.org/project/nexus). Reports, architecture material and an explanatory video on interlinking instant payment systems.
- [ECB TIPS](https://www.ecb.europa.eu/paym/target/tips/html/index.en.html). Official system explanation and technical information.
- [PaymentsFirst: FedNow and ISO 20022 learning](https://learning.paymentsfirst.org/). Specialist training; some courses are paid and require registration.

**Primary sources and technical libraries**
- [BIS / CPMI — Principles for Financial Market Infrastructures](https://www.bis.org/committees/cpmi/pfmi/overview)
- [BIS / CPMI — Cross-border Payments Programme](https://www.bis.org/committees/cpmi/cross-border-payments/overview)
- [ISO 20022](https://www.iso20022.org/)
- [Swift ISO 20022](https://www.swift.com/standards/iso-20022)
- [World Bank — Payment Systems](https://www.worldbank.org/en/brief/2026/05/15/payment-systems)
- [Federal Reserve — Payment Systems](https://www.federalreserve.gov/paymentsystems.htm)
- [European Central Bank — TARGET Services](https://www.ecb.europa.eu/paym/target/html/index.en.html)
- [NPCI — UPI Statistics](https://www.npci.org.in/product/upi/product-statistics)
- [Nacha](https://www.nacha.org/)
- [The Clearing House — RTP Network](https://www.theclearinghouse.org/payment-systems/rtp)
- [EMVCo](https://www.emvco.com/)
- [PCI Security Standards Council](https://www.pcisecuritystandards.org/)

### 11.20. Editorial and legal boundaries

This guide is an educational and analytical reference, not a substitute for legal advice, scheme certification, security assessment or regulatory approval. Payment-system rules are jurisdiction-specific and change frequently. A resource listing does not imply endorsement, certification or current production readiness. Confirm the latest official law, regulator notice, scheme rulebook, technical specification and contract before implementing or operating a payment service.

### Payments infrastructure update — 9 December 2026

The latest CPMI work reinforces a distinction that should remain central to payment-system design: private innovation and public settlement infrastructure are complementary, not interchangeable. In its 29 October 2026 report, the CPMI examines how fast-payment systems, non-bank payment providers, tokenised deposits, stablecoins and programmable platforms affect the role of central banks and central-bank money. It highlights the continuing importance of a trusted settlement asset and par convertibility, while recognising that new arrangements can create additional credit, liquidity, operational and cyber interdependencies.

**FMI risk governance has also moved beyond a narrow operational-risk lens.** The CPMI's 14 October 2026 final report provides further guidance on financial market infrastructures' management of general business risks and general business losses under the PFMI. Payment operators should connect business-risk scenarios, financial resources, loss allocation, recovery and orderly wind-down to their existing participant-default and operational-resilience arrangements. This is FMI-specific guidance, not a universal rule for every payment service provider.

A separate CPMI-IOSCO cyber-resilience toolkit was published on 8 September 2026 as a consultative report. It is useful for reviewing cyber governance, incident response, recovery and FMI dependencies, but its consultative status must remain explicit until finalised.

**EU instant-payment implementation watchlist.** The European Central Bank's published timeline records further deadlines under the Instant Payments Regulation for non-euro-area Member States and non-bank payment institutions. Key dates include 9 January 2027 for receiving instant euro credit transfers and equal-charge requirements in non-euro-area Member States, and 9 July 2027 for sending instant euro credit transfers and verification of payee in those Member States. Separate dates apply to electronic-money and payment institutions. These dates must be applied to the relevant provider category, currency, Member State and legal provision; they are not a global instant-payment deadline.

**Agentic payment initiation is an emerging control problem, not yet a mature operating assumption.** The EBA's December 2026 innovation factsheet reports that 14% of EU/EEA banks are working on agentic-AI payment solutions, comprising 5% in use, 8% in pilot and 1% in development. Payment design should therefore distinguish a user-authorised instruction from an agent's delegated action. Controls need to bind the agent identity, mandate, transaction purpose, amount and payee; enforce limits and step-up approval; preserve a human override; and record a tamper-evident audit trail. The figures describe the EBA's EU/EEA survey, not global adoption.

**Implementation checks**
- Reassess the settlement asset, redemption path, convertibility and legal claim for each tokenised or privately issued payment instrument.
- Map dependencies among central-bank money, commercial-bank money, e-money, tokenised deposits and stablecoins without treating them as legally equivalent.
- Update FMI business-risk and loss-allocation scenarios, including cyber disruption, critical-provider failure and prolonged service unavailability.
- For EU providers, maintain an obligation-by-obligation Instant Payments Regulation tracker with provider type, currency, jurisdiction, legal article, effective date and evidence of readiness.
- For AI-assisted payments, define delegated authority, transaction ceilings, beneficiary controls, confirmation thresholds, dispute ownership and emergency suspension.

**Primary sources**
- [CPMI — The roles of central banks and central bank money in the evolving payment system (29 October 2026)](https://www.bis.org/publications/roles-central-banks-and-central-bank-money-evolving-payment-system)
- [CPMI — FMIs' management of general business risks and general business losses: further guidance to the PFMI (14 October 2026)](https://www.bis.org/publications/final-report-fmis-management-general-business-risks-and-general-business-losses-further-guidance-pfmi)
- [CPMI-IOSCO — Cyber resilience toolkit: practical considerations for FMIs (consultative report, 8 September 2026)](https://www.bis.org/publications/cpmi-iosco-cyber-resilience-toolkit-practical-considerations-fmis)
- [ECB — Instant Payments Regulation and implementation deadlines](https://www.ecb.europa.eu/paym/retail/instant_payments/html/instant_payments_regulation.en.html)
- [EBA — Innovation Trends Factsheet 2026](https://www.eba.europa.eu/publications-and-media/press-releases/nearly-all-eu-banks-use-ai-tokenisation-gaining-momentum-and-preparations-quantum-related-security)

**Status discipline:** The CPMI-IOSCO cyber toolkit is consultative. The ECB timeline is an EU legal implementation schedule, not a substitute for checking the regulation and the national competent authority's application to a specific provider. EBA survey figures are descriptive indicators, not forecasts or universal market statistics.


<!-- OPEN_SOURCE_PROJECTS:START -->

### Open-source projects and practical tools

<a id="project-026"></a>
<details>
<summary><strong>#026 · Hyperswitch</strong> — Open payment orchestration software for routing transactions across payment processors and managing payment operations.</summary>

<p><a href="https://github.com/juspay/hyperswitch"><img src="https://opengraph.githubassets.com/1/juspay/hyperswitch" alt="GitHub repository preview for Hyperswitch" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/juspay/hyperswitch?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/juspay/hyperswitch?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/juspay/hyperswitch?style=flat-square" alt="Repository license" /></p>

**Repository:** [juspay/hyperswitch](https://github.com/juspay/hyperswitch)

**Practical banking use:** Use it to model smart routing, processor failover and payment-success analytics in a sandbox. Review component licensing before commercial use.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-027"></a>
<details>
<summary><strong>#027 · Moov ACH</strong> — A Go library and service for creating, reading and validating ACH files used in US bank transfers.</summary>

<p><a href="https://github.com/moov-io/ach"><img src="https://opengraph.githubassets.com/1/moov-io/ach" alt="GitHub repository preview for Moov ACH" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/moov-io/ach?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/moov-io/ach?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/moov-io/ach?style=flat-square" alt="Repository license" /></p>

**Repository:** [moov-io/ach](https://github.com/moov-io/ach)

**Practical banking use:** Use it to study batch payments, payroll files, direct debit and payment-file validation. ACH is a US rail, not an Iranian payment format.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-028"></a>
<details>
<summary><strong>#028 · Moov ISO 8583</strong> — A library for encoding and decoding ISO 8583 financial transaction messages.</summary>

<p><a href="https://github.com/moov-io/iso8583"><img src="https://opengraph.githubassets.com/1/moov-io/iso8583" alt="GitHub repository preview for Moov ISO 8583" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/moov-io/iso8583?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/moov-io/iso8583?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/moov-io/iso8583?style=flat-square" alt="Repository license" /></p>

**Repository:** [moov-io/iso8583](https://github.com/moov-io/iso8583)

**Practical banking use:** Use it to inspect card purchase, reversal and authorisation message structures in a simulated card-switch workflow.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-029"></a>
<details>
<summary><strong>#029 · Moov Fedwire ISO 20022</strong> — Tools and message structures for ISO 20022 payments in the US Fedwire context.</summary>

<p><a href="https://github.com/moov-io/fedwire20022"><img src="https://opengraph.githubassets.com/1/moov-io/fedwire20022" alt="GitHub repository preview for Moov Fedwire ISO 20022" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/moov-io/fedwire20022?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/moov-io/fedwire20022?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/moov-io/fedwire20022?style=flat-square" alt="Repository license" /></p>

**Repository:** [moov-io/fedwire20022](https://github.com/moov-io/fedwire20022)

**Practical banking use:** Use it to examine structured interbank payment messages and map data fields in a payment integration prototype.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-030"></a>
<details>
<summary><strong>#030 · Moov ACH Gateway</strong> — A fault-tolerant gateway for automating ACH operations across distributed services.</summary>

<p><a href="https://github.com/moov-io/achgateway"><img src="https://opengraph.githubassets.com/1/moov-io/achgateway" alt="GitHub repository preview for Moov ACH Gateway" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/moov-io/achgateway?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/moov-io/achgateway?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/moov-io/achgateway?style=flat-square" alt="Repository license" /></p>

**Repository:** [moov-io/achgateway](https://github.com/moov-io/achgateway)

**Practical banking use:** Use it to study the operational workflow for submitting, receiving and monitoring batch payment files.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-032"></a>
<details>
<summary><strong>#032 · Moov Image Cash Letter</strong> — A toolkit for processing US Check 21 Image Cash Letter files and related check-clearing workflows.</summary>

<p><a href="https://github.com/moov-io/imagecashletter"><img src="https://opengraph.githubassets.com/1/moov-io/imagecashletter" alt="GitHub repository preview for Moov Image Cash Letter" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/moov-io/imagecashletter?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/moov-io/imagecashletter?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/moov-io/imagecashletter?style=flat-square" alt="Repository license" /></p>

**Repository:** [moov-io/imagecashletter](https://github.com/moov-io/imagecashletter)

**Practical banking use:** Use it to understand electronic check presentment and the data exchanged during cheque clearing.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-033"></a>
<details>
<summary><strong>#033 · Stripe CLI</strong> — A command-line tool for developing and testing Stripe integrations, webhooks and payment events.</summary>

<p><a href="https://github.com/stripe/stripe-cli"><img src="https://opengraph.githubassets.com/1/stripe/stripe-cli" alt="GitHub repository preview for Stripe CLI" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/stripe/stripe-cli?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/stripe/stripe-cli?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/stripe/stripe-cli?style=flat-square" alt="Repository license" /></p>

**Repository:** [stripe/stripe-cli](https://github.com/stripe/stripe-cli)

**Practical banking use:** Use it to simulate payment lifecycle events and test a fintech application's webhook handling without relying on live customer transactions.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-038"></a>
<details>
<summary><strong>#038 · Mojaloop</strong> — Open-source infrastructure and specifications for interoperable real-time payment ecosystems.</summary>

<p><a href="https://github.com/mojaloop/mojaloop"><img src="https://opengraph.githubassets.com/1/mojaloop/mojaloop" alt="GitHub repository preview for Mojaloop" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/mojaloop/mojaloop?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/mojaloop/mojaloop?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/mojaloop/mojaloop?style=flat-square" alt="Repository license" /></p>

**Repository:** [mojaloop/mojaloop](https://github.com/mojaloop/mojaloop)

**Practical banking use:** Use it to study how banks, wallets and payment providers can exchange value across a multi-provider instant-payment network.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-087"></a>
<details>
<summary><strong>#087 · Hyperledger Fabric (payments cross-reference)</strong> — A cross-reference to Hyperledger Fabric for permissioned payment and settlement-network research; the canonical entry is in the digital-assets section.</summary>

<p><a href="https://github.com/hyperledger/fabric"><img src="https://opengraph.githubassets.com/1/hyperledger/fabric" alt="GitHub repository preview for Hyperledger Fabric (payments cross-reference)" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/hyperledger/fabric?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/hyperledger/fabric?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/hyperledger/fabric?style=flat-square" alt="Repository license" /></p>

**Repository:** [hyperledger/fabric](https://github.com/hyperledger/fabric)

**Practical banking use:** Use this reference when studying shared settlement records and multi-bank workflow interoperability.

**Editorial status:** Cross-reference to a canonical entry

</details>

<a id="project-091"></a>
<details>
<summary><strong>#091 · Moov Wire</strong> — A library for legacy US Fedwire message formats and wire-transfer workflows.</summary>

<p><a href="https://github.com/moov-io/wire"><img src="https://opengraph.githubassets.com/1/moov-io/wire" alt="GitHub repository preview for Moov Wire" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/moov-io/wire?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/moov-io/wire?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/moov-io/wire?style=flat-square" alt="Repository license" /></p>

**Repository:** [moov-io/wire](https://github.com/moov-io/wire)

**Practical banking use:** Use it to understand legacy payment-message structures during a migration study. Confirm maintenance and compatibility before adoption.

**Editorial status:** Archived

</details>

<a id="project-092"></a>
<details>
<summary><strong>#092 · Moov Wire20022</strong> — A deprecated Moov library for Fedwire ISO 20022 XML; its own repository directs users to fedwire20022.</summary>

<p><a href="https://github.com/moov-io/wire20022"><img src="https://opengraph.githubassets.com/1/moov-io/wire20022" alt="GitHub repository preview for Moov Wire20022" width="640" /></a></p>

<p><img src="https://img.shields.io/github/stars/moov-io/wire20022?style=flat-square&label=stars" alt="GitHub stars" /> <img src="https://img.shields.io/github/last-commit/moov-io/wire20022?style=flat-square&label=last%20commit" alt="Last commit" /> <img src="https://img.shields.io/github/license/moov-io/wire20022?style=flat-square" alt="Repository license" /></p>

**Repository:** [moov-io/wire20022](https://github.com/moov-io/wire20022)

**Practical banking use:** Use it only to understand migration history. For current Fedwire ISO 20022 work, prefer the fedwire20022 repository listed as item 29.

**Editorial status:** Deprecated by upstream maintainer

</details>

### Related project cross-references

- [#031 · Moov Watchman](#project-031)
- [#047 · MIT OpenCBDC](#project-047)
- [#049 · Hyperledger Fabric](#project-049)
- [#088 · Apache Kafka](#project-088)

<!-- OPEN_SOURCE_PROJECTS:END -->


---

---

[← Previous: Financial Markets and Capital Markets](https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/domains/10-financial-markets.md) · [Next: Digital Banking and Neobanks →](https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/domains/12-digital-banking.md)
