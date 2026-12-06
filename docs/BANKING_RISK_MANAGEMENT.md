# Banking Risk Management
## A professional field guide for banks, risk teams, analysts and researchers

This guide is the detailed companion to Section 08 of Awesome Banking. It treats risk management as a bank-wide operating discipline that links strategy, governance, risk appetite, measurement, controls, capital, liquidity, resilience and recovery.

## How to use this guide

Start with governance and risk appetite, then study individual risk families. Do not treat risk categories as independent silos. Credit, market, liquidity, operational, cyber, model, third-party and reputational risks can reinforce one another.

For every analysis, document:
- Jurisdiction and applicable supervisory framework
- Institution type, business model and legal-entity perimeter
- Portfolio, product, process or critical service in scope
- Observation date, data quality and reporting frequency
- Metric definition, horizon, confidence level and scenario
- Model version, assumptions, limitations and validation status
- Risk owner, control owner, escalation route and action trigger

## 1. What bank risk management is

Risk management is the process of identifying uncertainty that can impair a bank’s objectives, assessing its likelihood and potential impact, deciding which exposures are acceptable, implementing controls and monitoring whether the residual exposure remains within appetite.

A bank does not aim to eliminate all risk. Lending, maturity transformation, payment services and market-making necessarily involve risk. The objective is to take risks that are understood, priced, funded, governed and supported by sufficient capital and operational capability.

Four distinctions matter:

**Risk capacity** is the maximum risk a bank can bear before breaching binding constraints or threatening viability.

**Risk appetite** is the amount and type of risk the bank is willing to accept in pursuit of its strategy.

**Risk tolerance** describes acceptable variation around appetite or specific thresholds.

**Risk limits** translate appetite into measurable constraints assigned to portfolios, desks, legal entities, products or activities.

A risk dashboard is not a risk-management framework. It becomes useful only when measures have owners, thresholds, escalation paths and actions.

## 2. Governance and the operating model

### Board and senior management
The board approves strategy, risk appetite and key policies, oversees the risk culture and challenges material exposures. Senior management implements the framework, allocates resources and ensures that risk decisions are reflected in business activity.

### Three lines model
- First line: business and operational functions own the risks created by their activities and operate controls.
- Second line: independent risk and compliance functions establish frameworks, monitor exposures and challenge first-line decisions.
- Third line: internal audit provides independent assurance over governance, risk management and controls.

This model clarifies accountability; it does not transfer ultimate responsibility away from the board or senior management.

### Risk committees
Typical structures include board risk committee, executive risk committee, credit committee, asset-liability committee (ALCO), operational risk committee, model risk committee and product or technology risk forums. The exact design should reflect the institution’s scale and complexity.

### Risk appetite statement
A usable statement combines qualitative boundaries with quantitative metrics. It should define:
- Risks the bank is willing to take, avoid or manage conservatively
- Capacity constraints from capital, liquidity, earnings and operational capability
- Quantitative limits and early-warning thresholds
- Delegated authorities and exception approval
- Breach escalation and remediation timelines
- Links to business strategy, capital planning and stress testing

## 3. Risk taxonomy and transmission

### Credit risk
The risk that a borrower, issuer or counterparty fails to meet contractual obligations. It spans retail, mortgage, SME, corporate, sovereign, interbank, trade-finance and off-balance-sheet exposures.

Typical transmission: default, downgrade, migration, collateral shortfall, concentration and recovery delay increase impairment, reduce earnings and consume capital.

### Market risk
Loss from changes in interest rates, foreign exchange, equity, commodity, credit-spread and volatility risk factors. It includes trading-book positions and relevant investment exposures.

Typical transmission: repricing and valuation changes affect P&L, OCI, collateral calls, hedging costs and capital. Basis and liquidity effects can amplify shocks.

### Liquidity and funding risk
The inability to meet obligations when due without unacceptable losses. Distinguish funding liquidity, market liquidity, intraday liquidity and contingent liquidity needs.

Typical transmission: deposit outflows, wholesale-market closure, collateral haircuts and margin calls can force asset sales and produce a self-reinforcing liquidity spiral.

### IRRBB and CSRBB
Interest-rate risk in the banking book affects both economic value and earnings through repricing gaps, basis risk, yield-curve changes, customer optionality and behavioural assumptions. Credit spread risk in the banking book concerns spread movements in non-trading-book positions.

### Operational risk and resilience
Risk of loss from inadequate or failed processes, people, systems or external events. It includes execution, processing, fraud, conduct, legal and business continuity exposures.

Operational resilience asks whether critical operations can continue through disruption, within defined impact tolerances, and whether the bank can respond, recover and learn.

### Cyber, information and technology risk
Threats to confidentiality, integrity and availability of systems, data, identities, networks and digital services. Critical dependencies may include core banking, payments, cloud, telecoms, APIs and external data.

### Model, data and AI risk
Adverse consequences arising from model design, assumptions, data, implementation, misuse, vendor opacity or model drift. AI systems add concerns around bias, explainability, privacy, security, hallucination and human oversight.

### Counterparty, settlement and CVA risk
Potential loss before final settlement due to counterparty default, replacement cost, potential future exposure, collateral disputes, wrong-way risk and settlement failure.

### Concentration and interconnectedness
Excessive exposure to a borrower, connected group, sector, geography, collateral type, funding source, infrastructure or common risk driver. Individually diversified exposures can remain highly correlated.

### Sovereign, country and geopolitical risk
Government creditworthiness, transfer restrictions, convertibility, capital controls, sanctions, political instability and cross-border legal or operational disruption.

### Compliance, conduct and financial-crime risk
Legal and regulatory breaches, AML/CFT, sanctions, consumer protection, market conduct, privacy, conflicts of interest and contractual enforceability.

### Climate and environmental risk
Physical risk from acute and chronic hazards and transition risk from policy, technology, market and legal changes. These risks transmit through borrower cash flows, collateral, insurance, asset values and operational continuity. Long-horizon scenarios are conditional, not precise forecasts.

### Third-party and supply-chain risk
Dependencies on cloud, software, telecom, data, payment schemes, fintech partners and subcontractors. Evaluate criticality, substitutability, concentration, access rights, jurisdiction and exit feasibility across the full provider lifecycle.

### Strategic, reputational and systemic risk
Strategy failure, weak business-model economics, poor conduct, loss of trust and interconnectedness can impair franchise value and propagate shocks through funding, asset prices and financial infrastructure.

## 4. Measurement methods: purpose and limitations

### Expected loss
A simplified credit-risk expression is:

EL = PD × LGD × EAD

PD is probability of default, LGD is loss given default and EAD is exposure at default. This is a conceptual starting point. IFRS 9 ECL and Basel regulatory capital calculations have different definitions, horizons, discounting and rules.

### Value at Risk
VaR estimates a loss quantile over a stated horizon and confidence level. It does not show the severity of losses beyond the quantile and can understate tail risk.

### Expected Shortfall
ES estimates average loss conditional on losses exceeding a selected quantile. It captures tail severity better than VaR in many settings, but remains dependent on data, model assumptions and liquidity horizons.

### Stress testing
Stress testing applies severe but plausible shocks to portfolios or the bank as a whole. It can test correlated shocks, second-round effects, capital, liquidity and management actions.

### Reverse stress testing
Reverse stress testing starts with a failure condition, such as a capital breach, liquidity exhaustion or inability to deliver a critical service, and works backwards to identify combinations of events that could cause it.

### Monte Carlo simulation
Simulation generates distributions under specified stochastic processes and dependencies. It cannot fix poor assumptions, incomplete data, misspecified correlations or structural breaks.

### Sensitivity and duration analysis
Sensitivity measures approximate changes in value or earnings for movements in rates, spreads, FX, volatility or other factors. Simple first-order measures may omit convexity, optionality and nonlinear effects.

### Concentration and network analysis
HHI, top-N shares, connected exposures and network maps help reveal common dependencies and contagion channels. Data gaps and hidden relationships can make results incomplete.

### Economic capital and RAROC
Economic capital estimates capital required for unexpected loss under a chosen confidence level and model. RAROC relates risk-adjusted returns to that capital. Both are model-dependent and are not the same as regulatory capital.

## 5. Risk appetite, limits and escalation

For each material risk, define:
1. Risk owner and accountable executive
2. Risk measure and calculation methodology
3. Portfolio or legal-entity scope
4. Appetite, limit, threshold and breach trigger
5. Monitoring frequency and data source
6. Escalation recipient and response deadline
7. Permitted mitigation and exception authority
8. Evidence of closure and residual risk acceptance

Avoid limits that cannot be measured reliably or that have no decision attached. A threshold without an action is only a number.

## 6. Stress testing as an integrated discipline

A useful bank-wide scenario connects the macroeconomic narrative to actual exposures and second-round effects.

Example scenario sequence:
- Economic slowdown and unemployment increase
- Borrower cash flows weaken and defaults rise
- Collateral values fall and recovery periods lengthen
- Credit spreads widen and securities valuations decline
- Depositors become more price-sensitive or withdraw funds
- Wholesale funding becomes more expensive or unavailable
- Collateral haircuts and margin calls increase
- A technology or third-party incident interrupts a critical service
- Earnings, capital, liquidity and customer confidence deteriorate together

For each scenario, document assumptions, data, model scope, management actions, execution constraints and uncertainty. Do not present a scenario as a forecast or attach probabilities unless the methodology supports them.

## 7. Risk metrics and interpretation

| Metric | Simplified expression | Interpretation and caution |
|---|---|---|
| Expected loss | PD × LGD × EAD | Conceptual credit-loss estimate; not full ECL or regulatory capital |
| HHI | Sum of squared exposure shares | Concentration measure; define the exposure unit |
| VaR | Loss quantile at stated horizon/confidence | Not maximum loss or tail severity |
| Expected Shortfall | Average loss beyond a VaR quantile | Tail measure; model and liquidity dependent |
| DV01 / PV01 | Approximate value change for a 1 bp move | First-order rate sensitivity |
| EVE sensitivity | Change in economic value under rate scenarios | Longer-term banking-book exposure |
| NII sensitivity | Change in net interest income under rate scenarios | Earnings exposure over stated horizon |
| LCR | HQLA / 30-day net cash outflows | Regulatory short-term liquidity measure |
| NSFR | Available stable funding / required stable funding | Structural funding measure |
| Survival horizon | Time until liquidity resources are exhausted | Scenario and assumptions dependent |
| RTO / RPO | Recovery time / recovery point objectives | Targets, not evidence of achieved recovery |
| RAROC | Risk-adjusted return / economic capital | Depends on capital allocation and model assumptions |

## 8. Data, models and reporting

A risk metric is only as reliable as its data lineage and definition. Maintain:
- Metric dictionary and accountable data owner
- Source-system lineage and transformation documentation
- Reconciliation to finance, risk and regulatory records
- Missingness, timeliness, outlier and consistency checks
- Model inventory, intended use and materiality tier
- Independent validation, benchmarking and outcomes analysis
- Override, limitation, change and remediation logs
- Version-controlled assumptions and reproducible reporting

Model governance should be proportionate to model materiality, exposure and use. Read current supervisory guidance: US interagency guidance issued in April 2026 superseded the earlier SR 11-7 guidance. Do not cite SR 11-7 as the current US model-risk standard.

## 9. Technology toolkit

- Python and pandas: portfolio analysis, stress testing and reproducible risk reporting.
- R and RStudio/Posit: statistical modelling and time-series analysis.
- Jupyter: transparent analytical notebooks.
- QuantLib: yield curves, fixed income, derivatives and valuation.
- Riskfolio-Lib and PyPortfolioOpt: portfolio risk and optimisation experiments; not bank-wide risk platforms.
- scikit-learn, XGBoost and LightGBM: predictive modelling, with appropriate validation and governance.
- SHAP: model explanation, not proof of causal validity.
- MLflow: experiment tracking and model lifecycle management.
- Evidently AI and Great Expectations: model/data monitoring and quality checks.
- Power BI and Apache Superset: risk dashboards.
- PostgreSQL and DuckDB: analytical data storage and querying.
- NIST Cybersecurity Framework: cyber-risk governance and control mapping.

## 10. Professional learning and research sources

### Primary standards and supervisory material
- Basel Committee on Banking Supervision: https://www.bis.org/bcbs/
- Basel Framework: https://www.bis.org/basel_framework/
- Basel Consolidated Guidelines: https://www.bis.org/committees/bcbs/basel-consolidated-guidelines
- BIS Financial Stability Institute: https://www.bis.org/about/fsi/overview
- European Banking Authority risk analysis: https://eba.europa.eu/risk-and-data-analysis
- Federal Reserve supervision and regulation: https://www.federalreserve.gov/supervisionreg.htm
- OCC Comptroller’s Handbook: https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/index-comptrollers-handbook.html
- Financial Stability Board: https://www.fsb.org/
- NGFS: https://www.ngfs.net/
- NIST Cybersecurity Framework: https://www.nist.gov/cyberframework

### Professional associations and learning
- GARP and FRM: https://www.garp.org/frm
- PRMIA: https://prmia.org/
- CFA Institute: https://www.cfainstitute.org/
- IMF Online Learning: https://www.imf.org/en/capacity-development/online-learning
- BIS Financial Stability Institute: https://www.bis.org/about/fsi/overview

### Books
- Michel Crouhy, Dan Galai and Robert Mark, *The Essentials of Risk Management*.
- John C. Hull, *Risk Management and Financial Institutions*.
- Michael P. Choudhry, *The Basel Handbook*.
- Timothy W. Koch and S. Scott MacDonald, *Bank Management*.
- Philippe Jorion, *Financial Risk Manager Handbook*.
- Philippa X. Girling, *Operational Risk Management*.

Check edition and publication date. Textbooks provide conceptual depth; they do not replace current standards, supervisory guidance or local law.

## 11. Practical analyst projects

1. Build an enterprise risk taxonomy and risk register for a fictional universal bank.
2. Design a board-level Risk Appetite Statement with limits, thresholds and escalation.
3. Develop a credit-risk calculator using mock PD, LGD and EAD data.
4. Analyse borrower, sector, geography and collateral concentration.
5. Calculate historical VaR, expected shortfall and backtesting exceptions.
6. Build a liquidity ladder and run deposit-runoff and funding-closure stress tests.
7. Model EVE and NII sensitivity under parallel and non-parallel yield-curve shocks.
8. Complete an RCSA for payments, lending operations and customer onboarding.
9. Map a critical banking service and run a cyber/provider-outage tabletop exercise.
10. Write an independent model-validation memo for a mock scorecard.
11. Assess a critical third party and draft a tested exit strategy.
12. Run an integrated macro-financial stress test across credit, market, liquidity, capital and operations.
13. Build a Power BI risk dashboard showing appetite, limits, breaches, trends, owners and actions.
14. Write a board risk-committee paper that separates observed data, model estimates, assumptions and judgement.

## 12. Source hierarchy and analytical discipline

Prefer sources in this order:
1. Current law, binding regulation and official standards applicable to the jurisdiction.
2. Supervisory guidance and central-bank publications.
3. Bank disclosures, Pillar 3 reports and audited financial statements.
4. Official datasets and documented APIs.
5. Peer-reviewed research and professional associations.
6. Established textbooks and specialist training.
7. Vendor material and third-party commentary, clearly labelled.

Risk measures are not interchangeable. Accounting ECL, regulatory expected loss, economic capital, VaR, expected shortfall and stress loss have different purposes and assumptions. Always record jurisdiction, portfolio scope, data date, horizon, confidence level, model version and limitations. Educational material only; not a substitute for applicable law, supervisory instructions or professional risk judgement.
