# Treasury, ALM and Liquidity Management
## A professional banking field guide

**Awesome Banking · Section 09**

This handbook is an educational and analytical reference for understanding how banks manage funding, cash, collateral, financial markets and the structural relationship between assets and liabilities. It is designed for banking students, treasury analysts, ALM practitioners, risk professionals, finance teams, technology architects and researchers.

It is not a substitute for current local law, supervisory instructions, market documentation, a bank's approved policies or professional advice. Regulatory definitions and implementation differ by jurisdiction. Always use the current rule text applicable to the institution.

---

## 1. The three disciplines and how they connect

### Treasury management

Treasury manages the institution's financial resources and market-facing execution. Depending on the bank, its mandate can include cash positioning, liquidity, funding, money markets, investment securities, FX, derivatives, collateral, settlement and internal funding prices.

### Asset-Liability Management (ALM)

ALM analyses and steers the structural relationship between assets, liabilities and off-balance-sheet positions. It asks how the balance sheet behaves as rates, spreads, volumes, customer behaviour and market access change. Its core lenses include maturity, repricing, basis, optionality, EVE, NII and structural funding.

### Liquidity management

Liquidity management ensures the bank can meet payment and settlement obligations when due, in the right currency and legal entity. It combines intraday cash positioning, short-term forecasts, structural funding, liquid-asset buffers, stress testing, collateral and contingency actions.

### The boundary matters

Treasury is often a first-line business and execution function. Independent risk management challenges exposures and limits. Finance owns accounting policy and financial control. Operations controls confirmation, settlement and reconciliation. ALCO connects balance-sheet decisions. A bank may combine some teams, but it should not collapse incompatible dealing and control responsibilities.

A bank can be profitable and solvent yet fail to pay on time. It can meet LCR and still face a severe intraday or currency-specific shortfall. It can have a positive repricing gap and still lose economic value when the curve twists or embedded options change behaviour.

---

## 2. Treasury operating model

| Function | Core responsibility | Typical outputs |
|---|---|---|
| ALCO and balance-sheet governance | Strategy, risk tolerance, structural positioning and decisions | Minutes, limits, action log, funding strategy |
| Liquidity and cash desk | Daily cash, reserves, intraday and short-term liquidity | Cash position, forecast, liquidity ladder |
| Funding and money markets | Diversified funding and marginal cost | Funding plan, maturity profile, counterparty usage |
| ALM | Structural maturity, repricing, basis and optionality | EVE/NII, gaps, behavioural assumptions |
| Markets and investments | Securities, FX, derivatives and hedging | Positions, trades, valuation, sensitivities |
| Collateral management | Availability, encumbrance, margin and mobilisation | Collateral inventory, margin forecast |
| Treasury operations | Confirmation, settlement, reconciliation and accounting interface | Confirmations, nostro breaks, settlement status |
| FTP and product economics | Internal funding and liquidity attribution | FTP curves, product charges and credits |

### Front, middle and back office

- **Front office:** executes authorised transactions, manages market relationships and monitors trading positions within mandate.
- **Middle office:** provides independent risk and limit monitoring, valuation challenge, P&L control and transaction oversight, according to the institution's model.
- **Back office:** confirms, settles, reconciles and records transactions, investigates fails and maintains operational evidence.

No single universal organisation chart fits every bank. What matters is clear accountability, appropriate segregation, independent control and reliable records.

### ALCO

A useful ALCO pack usually includes:
- Balance-sheet composition and growth against plan
- Funding mix, maturity and concentration
- Liquidity position by currency and legal entity
- LCR, NSFR and internal liquidity metrics
- Contractual and behavioural cash-flow gaps
- Deposit pricing, beta, decay and migration
- EVE/NII sensitivity and key assumptions
- Collateral encumbrance and mobilisation capacity
- Stress results, CFP readiness, limit breaches and actions
- Decisions required, owner, due date and follow-up status

ALCO should make decisions. It should not be a presentation meeting with no documented challenge or accountable actions.

---

## 3. Balance-sheet structure and cash-flow mapping

A bank's assets may include central-bank reserves, interbank placements, securities, loans, derivative receivables and other assets. Liabilities may include current and savings deposits, term deposits, interbank borrowing, repo, debt securities and derivative payables. Equity absorbs losses but is not a substitute for day-to-day settlement cash.

For every material position, capture at least:
- Legal entity, branch, currency and booking location
- Product, counterparty/customer segment and contractual terms
- Principal, interest/profit, fees and contingent cash flows
- Contractual maturity, repricing/reset date and payment date
- Index, spread, floor/cap and day-count convention
- Collateral, encumbrance, eligibility and custodian location
- Behavioural model and scenario treatment, where relevant
- Source system, data timestamp, accounting and risk mapping

### Contractual versus behavioural cash flows

A contractual ladder follows legal due dates. A behavioural ladder estimates expected customer behaviour. A stressed ladder applies scenario-specific changes such as deposit withdrawals, early loan drawdowns, prepayments, non-renewal and collateral calls.

Do not overwrite contractual data with behavioural assumptions. Preserve both views, show the model overlays and explain the differences.

### Time buckets

A practical internal ladder may use intraday, overnight, 2–7 days, 8–30 days, 1–3 months, 3–6 months, 6–12 months, 1–2 years and longer horizons. The precise buckets should match the bank's payment cycle, risk profile, reporting rules and management needs.

---

## 4. Liquidity measurement

### Liquidity gap

For a defined time bucket:

`Liquidity gap = Cash inflows - Cash outflows`

A negative gap means expected outflows exceed inflows in that bucket. Cumulative gap sums the bucket gaps up to a selected horizon. State whether the data are contractual, behavioural or stressed.

A cumulative positive gap can hide a severe intraday shortfall, currency mismatch or trapped liquidity in another legal entity.

### Liquidity Coverage Ratio (LCR)

`LCR = Eligible HQLA / 30-day net cash outflows`

The LCR is a regulatory short-term resilience measure. Its calculation depends on HQLA levels, eligibility, haircuts, caps, inflow treatment, runoff assumptions and local implementation. A headline percentage does not establish that assets can be mobilised at the time and place required.

### Net Stable Funding Ratio (NSFR)

`NSFR = Available Stable Funding (ASF) / Required Stable Funding (RSF)`

The NSFR addresses structural funding over a one-year horizon. ASF and RSF are assigned under regulatory factors. They are not simply the ratio of long-dated liabilities to long-dated assets.

### Intraday liquidity

Intraday liquidity concerns the timing of gross payments and receipts, settlement account balances, available central-bank or correspondent credit, collateral and payment queues. An end-of-day positive cash balance can conceal a large peak net debit position during the day.

Monitor:
- Gross and net flows with timestamps
- Peak intraday liquidity usage
- Payment queues and critical settlement windows
- Available balances and remaining intraday credit
- Collateral that can be mobilised before cut-off
- Correspondent and settlement-system dependencies
- Expected receipts and contingency if they do not arrive

### Survival horizon

Survival horizon is the first point at which usable liquidity resources are exhausted under a defined scenario. Specify the scenario, currency, legal entity, cash-flow assumptions, collateral monetisation and feasible management actions. It is an internal risk lens, not a universal regulatory ratio.

---

## 5. Funding strategy

A funding strategy should assess stability, diversification, maturity, currency, price, market access, encumbrance and operational feasibility.

### Common sources

- Retail and corporate deposits
- Term deposits and certificates of deposit
- Interbank borrowing
- Commercial paper and short-term notes
- Senior unsecured debt and covered bonds, where applicable
- Repo and other secured funding
- Central-bank facilities, subject to eligibility and terms
- Securitisation and asset-backed funding
- Equity and capital instruments for loss-absorbing capacity, not ordinary cash management

### Funding concentration

Measure dependence by:
- Largest providers and connected groups
- Retail, SME, corporate, institutional and financial-sector segments
- Secured versus unsecured funding
- Instrument, tenor and maturity date
- Currency and geographical market
- Brokered or rate-sensitive balances
- Common investor base and correlated withdrawal drivers

A large number of providers does not necessarily mean diversification. Different providers can respond to the same shock.

### Marginal funding cost

Average historical cost explains what the bank paid on existing balances. Marginal funding cost estimates the price of raising the next unit of funding at a given tenor, currency and market condition. FTP and pricing decisions often need the marginal curve rather than the historical average.

---

## 6. Asset-Liability Management

### Repricing gap

`Repricing gap = Rate-sensitive assets - Rate-sensitive liabilities`

This simple measure identifies the net amount that reprices in a time bucket. It does not fully represent basis risk, customer options, curve shape, behavioural changes or present-value effects.

### Deposit behaviour

Non-maturity deposits have no fixed contractual maturity, but their balances and rates may be modelled using:
- Balance stability and decay
- Rate beta and pass-through
- Customer migration between products
- Rate floors and administered pricing
- Segment, channel and concentration
- Different behaviour in rising and falling cycles

A single bank-wide deposit beta can conceal important differences between retail current accounts, savings, affluent balances and corporate operating deposits.

### Loan behaviour

Model contractual amortisation separately from:
- Early repayment and refinancing
- Drawdown of committed but unused facilities
- Restructuring and payment holidays
- Rate floors, caps and reset lags
- Collateral and covenant triggers

### IRRBB: EVE and NII

**Economic Value of Equity (EVE)** estimates the change in present value of banking-book cash flows under interest-rate scenarios.

**Net Interest Income (NII)** estimates the change in interest income and expense over a defined forecast horizon.

EVE and NII can move in different directions. One is a present-value view; the other is a time-bound earnings view. Document whether the balance sheet is static or dynamic, how new business is treated, and which behavioural assumptions are applied.

### Duration and DV01

For a small yield change:

`Percentage price change approx -Modified Duration 	imes Yield change`

`DV01 approx Modified Duration 	imes Market Value 	imes 0.0001`

This is a first-order approximation. Convexity, curve shape, instrument optionality and basis risk matter for larger or non-parallel shocks.

### Structural hedging

Interest-rate swaps, futures and options may reshape repricing exposure. A hedge can introduce basis, counterparty, collateral, margin, accounting and liquidity risk. Hedge effectiveness must be evaluated against the actual exposure, not merely the notional amount.

---

## 7. Treasury instruments and market mechanics

| Instrument | Typical use | Important risk/control questions |
|---|---|---|
| Central-bank reserves | Settlement and reserve management | Eligibility, access, intraday timing |
| Interbank deposits | Short-term liquidity placement/borrowing | Counterparty and rollover |
| Government bills and bonds | Liquidity buffer and investment | Duration, market depth, haircut |
| Repo / reverse repo | Secured borrowing or lending | Collateral, haircut, margin and legal enforceability |
| FX spot and forwards | Currency conversion and hedging | Settlement, convertibility and counterparty |
| FX swaps | Currency funding and liquidity | Cross-currency basis and rollover |
| Interest-rate swaps / OIS | Repricing and duration management | Curve, basis, collateral and valuation |
| Futures and options | Hedge rate and bond exposure | Margin, basis, expiry and convexity |
| Securities lending | Obtain or provide securities | Recall, collateral and settlement |
| Sukuk and Islamic liquidity instruments | Shariah-compliant investment/funding | Tradability, ownership, market depth and Shariah rules |

### Repo mechanics in plain language

A bank transfers securities and receives cash, with an agreement to reverse the transaction later. The securities protect the cash provider. The haircut means collateral value exceeds the cash advanced. If collateral value falls, a margin call or collateral substitution may be required.

Repo is secured funding, not risk-free funding. Legal enforceability, collateral valuation, settlement, margin timing and market liquidity all matter.

### FX swaps in plain language

An FX swap combines a currency exchange on one value date with a reverse exchange on a later date. Banks use it to obtain one currency against another for a period. It can solve a funding need but may expose the bank to cross-currency basis, rollover, counterparty and settlement risk.

---

## 8. Funds Transfer Pricing (FTP)

FTP is an internal mechanism for allocating funding and liquidity economics to products and business lines. It should reflect the marginal funding curve, tenor, liquidity value, behavioural maturity and optionality created by a product.

A simplified product contribution may be expressed as:

`FTP-adjusted margin = Customer yield - Matched-maturity funding charge - Liquidity/optionality costs`

This is not a universal accounting formula. Credit cost, capital consumption, operating expense and tax should be shown distinctly to avoid double counting.

A sound FTP framework needs:
- Curve ownership and approval
- Currency and tenor-specific marginal funding curves
- Treatment of non-maturity deposits
- Optionality and contingent liquidity costs
- Product-level charges and credits
- Exception approval and override records
- Back-testing and reconciliation to treasury results
- Independent review and transparent methodology

FTP allocates internal economics. It does not create funding, remove risk or replace regulatory liquidity measures.

---

## 9. Liquidity stress testing and contingency funding

A stress programme should combine institution-specific, market-wide and combined scenarios.

Examples:
- Sudden runoff of concentrated corporate and uninsured deposits
- Wholesale funding market closure or downgrade-triggered restrictions
- Collateral haircut increases and margin calls
- Failure or delay of major incoming payments
- FX swap rollover difficulty and currency-specific shortage
- Committed credit-line drawdowns
- Securities market depth deterioration
- Operational outage at a payment, custodian or critical technology provider
- Legal-entity ring-fencing or transfer restrictions

For each scenario:
1. Define the event and transmission channel.
2. Map all material on- and off-balance-sheet cash flows.
3. Apply documented runoff, inflow, haircut and market-access assumptions.
4. Identify available liquidity by currency, entity and settlement time.
5. Model management actions and their execution constraints.
6. Calculate gaps, survival horizon and limit breaches.
7. Assign decision rights, owners and escalation triggers.
8. Test the plan through tabletop or operational exercises.

### Contingency Funding Plan (CFP)

A CFP should identify triggers, responsibilities, funding options, collateral sources, approvals, communication, operational steps and fallback actions. Test the actual ability to execute. A list of hypothetical facilities is not proof of available funding.

---

## 10. Collateral and encumbrance

Collateral management connects liquidity, secured funding, derivatives, clearing and settlement. A collateral inventory should identify:
- Asset, issuer, currency and market value
- Eligibility by counterparty and facility
- Haircut and concentration limit
- Custodian and settlement location
- Encumbrance and existing pledge
- Substitution and mobilisation time
- Margin requirement and dispute status
- Operational cut-offs and legal documentation

Distinguish assets that are accounting-owned, legally unencumbered, eligible, operationally available and realistically monetisable. These are not the same state.

---

## 11. Treasury technology and data architecture

### Core system layers

1. **TMS / treasury platform:** trade capture, cash, funding, payment, confirmation and settlement workflows.
2. **ALM engine:** behavioural modelling, EVE/NII, cash-flow simulation and balance-sheet planning.
3. **Market data:** prices, curves, fixings, calendars and reference data.
4. **Payments and settlement:** SWIFT, RTGS, CLS, custodians, CSDs and correspondent networks.
5. **Data platform:** governed positions, cash flows, market data, reference data and model outputs.
6. **Reporting and workflow:** ALCO packs, liquidity dashboards, limit alerts, issue tracking and audit evidence.

### Tool categories

| Need | Tools | Boundary |
|---|---|---|
| Spreadsheet prototype | Excel, Power Query | Must be controlled, reconciled and versioned |
| Data analysis | Python, pandas, NumPy, Jupyter | Not a substitute for governed production systems |
| Pricing analytics | QuantLib, rateslib | Validate conventions, curves, market data and models |
| Storage/query | PostgreSQL, DuckDB | Apply access, lineage and retention controls |
| Dashboards | Power BI, Tableau, Superset | Reconcile metrics to governed sources |
| Market data | Bloomberg, LSEG and official portals | Commercial licences and redistribution rights apply |
| TMS | Murex, FIS, Finastra, SAP Treasury, Kyriba | Verify exact modules, integration and control evidence |
| ALM | QRM, Empyrean and specialist ALM platforms | Validate behavioural assumptions and model governance |

Vendor names are examples of market categories, not endorsements or evidence of product suitability. Obtain current product documentation, references, security evidence, implementation scope, service levels, exit provisions and total-cost estimates.

### Data controls

- Position and cash-flow reconciliation to finance and risk
- Timestamp, currency, entity and account completeness
- Market-data source, freshness and stale-price checks
- Curve and fixing governance
- Model version, parameter and override logs
- Access controls and maker-checker approval
- Reproducible calculations and controlled releases
- Audit trails for trade changes, payments and manual adjustments

---

## 12. Practical learning path

| Stage | Study | Deliverable |
|---|---|---|
| 1 | Bank balance sheet and funding | Annotated bank balance sheet |
| 2 | Treasury desks and instruments | Instrument cash-flow map |
| 3 | Liquidity ladder and cash forecasting | Contractual/behavioural gap workbook |
| 4 | LCR, NSFR and intraday liquidity | Regulatory metric worksheet |
| 5 | ALM and IRRBB | Repricing, EVE and NII model |
| 6 | Funding and FTP | Matched-maturity FTP curve |
| 7 | Repo, FX and derivatives | Collateral and sensitivity analysis |
| 8 | Stress testing and CFP | Executable contingency funding plan |
| 9 | Systems and controls | Treasury architecture and control map |
| 10 | ALCO decision-making | Integrated management pack |

---

## 13. Practical analyst projects

1. **Liquidity ladder:** create timestamped and maturity-bucketed cash flows, calculate gaps and reconcile totals.
2. **LCR/NSFR worksheet:** use synthetic data, document every classification and distinguish regulatory factors from internal assumptions.
3. **Deposit behaviour:** estimate beta, decay and migration by product and customer segment.
4. **IRRBB model:** compare repricing gap, EVE and NII under parallel and non-parallel shocks.
5. **Bond analytics:** calculate price, yield, duration, convexity and DV01, then compare approximations with full repricing.
6. **Repo collateral:** calculate cash proceeds, haircut, margin and collateral shortfall under price shocks.
7. **FTP design:** build a marginal curve and allocate liquidity and optionality costs.
8. **Intraday liquidity:** calculate peak net debit and settlement-account funding needs from timestamped payment data.
9. **Stress test:** combine deposit runoff, funding closure, collateral calls and committed drawdowns.
10. **ALCO pack:** summarise position, metrics, assumptions, breaches, decisions and action owners.
11. **CFP tabletop:** test triggers, approvals, funding options, collateral and communication.
12. **Technology selection:** compare TMS and ALM platforms by capability, control, integration, resilience and exit risk.

Use synthetic or public data for learning. Do not upload confidential bank positions, customer information, account identifiers or non-public trading data into public tools.

---

## 14. Books, standards, data, tools and video learning

### Official standards and supervisory material

- [Basel Consolidated Guidelines — Liquidity](https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/lqy/10)
- [Basel Framework — LCR](https://www.bis.org/basel_framework/standard/LCR.htm)
- [Basel Framework — NSFR](https://www.bis.org/basel_framework/standard/NSF.htm)
- [BCBS Monitoring Tools for Intraday Liquidity](https://www.bis.org/publications/201304-standards-monitoring-tools-intraday-liquidity-management)
- [Federal Reserve Interagency Funding and Liquidity Policy](https://www.federalreserve.gov/frrs/guidance/interagency-policy-statement-on-funding-and-liquidity-risk-management.htm)
- [OCC Comptroller's Handbook — Liquidity](https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/liquidity/index-liquidity.html)
- [EBA IRRBB and CSRBB Guidelines](https://www.eba.europa.eu/activities/single-rulebook/regulatory-activities/supervisory-review-and-evaluation-process-srep-0)

### Books

- Moorad Choudhry — *Bank Asset and Liability Management*
- Moorad Choudhry — *The Principles of Banking*
- Moorad Choudhry — *The Repo Handbook*
- Moorad Choudhry — *The Bond and Money Markets: Strategy, Trading, Analysis*
- Frank J. Fabozzi — *Bond Markets, Analysis, and Strategies*
- John C. Hull — *Options, Futures, and Other Derivatives*
- Timothy W. Koch and S. Scott MacDonald — *Bank Management*

### Data and market infrastructure

- [FRED](https://fred.stlouisfed.org/)
- [ECB Data Portal](https://data.ecb.europa.eu/)
- [BIS Data Portal](https://data.bis.org/)
- [IMF Data](https://www.imf.org/en/Data)
- [New York Fed Markets](https://www.newyorkfed.org/markets)
- [ICMA Repo and Collateral](https://www.icmagroup.org/market-practice-and-regulatory-policy/repo-and-collateral-markets/)
- [ISDA](https://www.isda.org/)
- [SWIFT](https://www.swift.com/)

### Tools

- [QuantLib](https://www.quantlib.org/)
- [rateslib](https://rateslib.com/)
- [Python](https://www.python.org/)
- [pandas](https://pandas.pydata.org/)
- [DuckDB](https://duckdb.org/)
- [PostgreSQL](https://www.postgresql.org/)
- [Power BI](https://www.microsoft.com/power-platform/products/power-bi)
- [Apache Superset](https://superset.apache.org/)

### Video and professional learning

- [BIS Financial Stability Institute](https://www.bis.org/about/fsi/overview)
- [ECB video library](https://www.youtube.com/user/europeancentralbank)
- [Federal Reserve video library](https://www.youtube.com/user/federalreserve)
- [CFA Institute](https://www.youtube.com/user/CFAInstitute)
- [Association for Financial Professionals](https://www.afponline.org/)
- [Association of Corporate Treasurers](https://www.treasurers.org/)

Course and video catalogues change. Confirm the current syllabus, instructor, edition and access conditions before relying on a course listing.

---

## 15. Source hierarchy and analytical discipline

Use this hierarchy when researching a treasury question:
1. Current legislation, binding prudential rules and central-bank operating terms in the relevant jurisdiction.
2. Basel, EBA and other applicable supervisory standards and guidance.
3. Official market infrastructure and documentation from ICMA, ISDA, SWIFT, payment systems and custodians.
4. Central-bank, BIS, ECB, IMF and official statistical data.
5. Audited bank disclosures, Pillar 3 reports and documented investor material.
6. Academic research and specialist textbooks.
7. Vendor documentation, professional courses and practitioner commentary.

For each important source, record publisher, title, date, jurisdiction, version, URL, access conditions and the precise claim it supports.

Do not treat:
- LCR as a complete liquidity risk framework.
- NSFR as a substitute for short-term cash-flow management.
- Accounting cash as automatically available settlement liquidity.
- A positive maturity gap as proof of resilience.
- A deposit beta as constant across customers and rate cycles.
- Repricing gap as a full EVE or NII model.
- A derivative notional as a measure of hedge effectiveness.
- FTP as a regulatory ratio or a source of actual cash.
- A vendor's product description as independent evidence of suitability.

**The central analytical question is not simply how much liquidity a bank reports. It is whether the bank can access the right amount, in the right currency, at the right legal entity and settlement time, under conditions in which counterparties, markets and operational infrastructure may all be impaired.**
