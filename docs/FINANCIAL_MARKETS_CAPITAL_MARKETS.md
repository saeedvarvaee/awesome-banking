# Financial Markets and Capital Markets
## Professional field guide — Awesome Banking, Section 10

This handbook explains how financial markets connect issuers, investors, intermediaries, trading venues, clearing houses, settlement systems, custodians, data providers and regulators. It is written for banking and finance students, analysts, treasury professionals, investment managers, researchers and financial-technology builders.

**Scope note:** This is an educational reference, not investment, legal, tax or regulatory advice. Market rules, product eligibility, investor classification, disclosure duties, trading hours, settlement cycles and clearing obligations vary by jurisdiction and change over time. Confirm the current local rulebook and instrument documentation before operational use.

---

## 1. The architecture of financial markets

A financial market is a system for issuing, transferring, pricing and managing claims. It connects entities that need capital with entities that have savings or risk capacity. The system includes more than an exchange screen: legal claims, intermediaries, data, collateral, cash settlement, custody, governance and supervision all matter.

**Primary market** means a new security or claim is issued and capital flows to the issuer. **Secondary market** means existing claims are transferred between investors. Secondary-market liquidity can reduce an issuer's future cost of capital, but trading between investors does not itself provide new funding to the issuer.

The buy-side includes asset managers, pension funds, insurers, sovereign funds, hedge funds, private-capital funds and other investors. The sell-side includes banks, broker-dealers, underwriters and market makers. Exchanges and alternative venues organise trading. CCPs, CSDs, custodians, payment systems and trade repositories support post-trade activity.

A useful market map follows six questions: Who owes the money or delivers the asset? What legal claim does the investor hold? Who intermediates the transaction? Where is the price discovered? Who clears and settles it? Which authority and rulebook govern it?

## 2. Market segments and what makes them different

### Money markets

Money markets handle short-term borrowing and investment. Instruments include Treasury bills, commercial paper, certificates of deposit, interbank deposits, central-bank bills and repo. Their pricing depends on reference rates, credit, collateral, maturity, day-count convention and liquidity. Short maturity does not mean no risk: rollover, run, counterparty and collateral risks can be material.

### Government and sovereign debt

Governments issue bills, notes, bonds, inflation-linked securities, floating-rate notes and sometimes sukuk. Auction mechanisms, primary-dealer systems, benchmark issuance, repo eligibility and central-bank holdings shape market functioning. Analysts distinguish nominal yield, real yield, inflation compensation, term premium and sovereign credit or redenomination spread.

### Corporate credit

Corporate debt includes investment-grade and high-yield bonds, secured notes, private placements, convertibles and structured credit. Credit analysis begins with the issuer's ability and willingness to pay. It then examines capital structure, seniority, collateral, covenants, liquidity, refinancing schedule, rating migration and recovery.

### Equity markets

Equities represent residual ownership claims. Share value depends on expected cash generation, growth, reinvestment, governance, capital structure and discount rates. Market structure includes IPOs, follow-on offerings, rights issues, depositary receipts, index inclusion, short selling, market making and corporate actions.

### Foreign exchange

FX markets include spot, forwards, swaps, options and non-deliverable forwards. Pair convention, settlement date, holiday calendars, fixing, deliverability and capital controls are essential. Covered interest parity provides a benchmark relationship, but cross-currency basis, credit, funding and balance-sheet constraints can affect observed prices.

### Derivatives

Derivatives transfer or reshape risk. Futures are standardised and exchange traded; forwards are typically bilateral. Options add asymmetric rights and nonlinear exposure. Swaps exchange cash-flow legs. Credit derivatives reference credit events or portfolio losses. Derivative analysis must include collateral, margin, netting, counterparty and close-out mechanics, not only the theoretical payoff.

### Commodities and private markets

Commodity markets connect physical production, transport, storage and financial hedging. Contract quality, delivery location, seasonality, storage and convenience yield affect prices. Private equity, venture capital, private credit, infrastructure and hedge funds have different valuation frequencies, redemption terms, leverage and governance structures from listed securities.

### Islamic capital markets

Sukuk and other Shariah-compliant investments require analysis of the underlying contractual structure, asset or usufruct rights, obligor, purchase undertaking, cash-flow source, tradability and Shariah governance. A label alone does not establish economic substance or legal ownership. Jurisdictional standards and scholarly interpretations can differ.

## 3. Instrument mechanics and contract reading

Before valuing an instrument, record issuer, obligor, guarantor, currency, nominal amount, seniority, collateral, coupon or distribution, maturity, reset dates, day-count convention, business-day calendar, settlement cycle, embedded options, governing law, identifiers and corporate-action terms.

For bonds, distinguish clean price from dirty price. Dirty price equals clean price plus accrued interest under the applicable convention. Yield to maturity is an internal rate of return under assumptions about contractual cash flows and reinvestment; it is not a guaranteed realised return.

For floating-rate instruments, examine the reference index, spread, reset frequency, observation shift, lookback, floor, cap and fallback language. For options, document exercise style, settlement, multiplier, expiry, strike and deliverable. For futures, inspect contract size, tick value, delivery rules, last trade date, margin and position limits.

For repo, identify whether the trade is open or term, the collateral basket, haircut, margin frequency, substitution rights, manufactured payments, legal agreement and close-out netting terms. Securities lending has related but distinct economics and legal mechanics.

## 4. Fixed-income valuation and risk

A bond is valued as the present value of its contractual cash flows. In a simple fixed-rate case:

[
P = sum_{t=1}^{n} rac{CF_t}{(1+y)^{t}}
]

Actual market valuation uses discount factors, curve construction, compounding, coupon frequency, day-count and settlement conventions. A single yield can conceal curve shape and spread risk.

Modified duration approximates percentage price sensitivity to a small yield move:

[
rac{Delta P}{P} approx -D_{mod}Delta y
]

Convexity adds a second-order correction:

[
rac{Delta P}{P} approx -D_{mod}Delta y + rac{1}{2}C(Delta y)^2
]

DV01 estimates the currency change for a one-basis-point move. Key-rate duration identifies sensitivity at selected curve tenors. Spread duration isolates sensitivity to credit or liquidity spread changes, while option-adjusted spread is used for securities with embedded options under a model framework.

**Illustration:** a 10 million bond position with modified duration 5 has approximate DV01 of 5,000 currency units. A 40 bp yield increase implies an approximate 200,000 loss before convexity, spread moves, carry, funding and transaction costs. The calculation is a sensitivity, not a prediction.

Common analytical errors include mixing clean and dirty prices, confusing yield change with percentage change, applying a parallel shift to a non-parallel curve move, ignoring accrued interest, using the wrong day-count basis and treating spread risk as identical to risk-free curve risk.

## 5. Equity valuation and company research

Equity research links business economics to financial statements and market valuation. Start with the issuer's products, customers, competitive position, regulation, capital intensity, operating leverage and governance. Normalise earnings for one-off items, accounting choices and cycle effects.

Methods include discounted cash flow, dividend discount, residual income, comparable-company multiples and precedent transactions. Enterprise value and equity value must not be mixed. A useful analysis explains how revenue growth, margins, reinvestment, working capital, tax, leverage and cost of capital drive the valuation range.

A price-to-earnings multiple is not a standalone conclusion. Compare growth, profitability, leverage, accounting quality, cyclicality, capital needs and risk. State the evidence that would disconfirm the investment thesis.

## 6. Derivatives, hedging and nonlinear risk

Futures and forwards create linear exposure to an underlying price or rate, subject to basis and contract conventions. Options create nonlinear exposure. Delta estimates first-order sensitivity, gamma describes delta sensitivity, theta estimates time decay, vega measures volatility sensitivity and rho captures rate sensitivity.

A hedge should be described in terms of the risk factor it offsets, its horizon, hedge ratio, rebalancing rule, basis and cash requirements. A delta hedge does not remove gamma, vega, gap or funding risk. Futures hedges introduce variation-margin liquidity requirements. OTC derivatives introduce legal documentation, collateral, counterparty and valuation disputes.

Stress scenarios should combine price moves, volatility shifts, correlation changes, liquidity deterioration, margin increases and counterparty deterioration. A hedge that works in a normal market may become expensive or difficult to maintain during stress.

## 7. Trading and market microstructure

Markets use different matching and execution mechanisms: continuous order books, opening and closing auctions, dealer quotes, RFQs, voice execution and bilateral negotiation. Market orders prioritise execution but expose the trader to price uncertainty. Limit orders constrain price but may not execute. Stop and conditional orders have venue-specific triggering rules.

The bid-ask spread is only one part of trading cost. Analysts examine effective spread, depth, market impact, adverse selection, latency, order imbalance, price improvement and implementation shortfall. VWAP and TWAP are benchmarks, not proof of best execution.

Market makers manage inventory and adverse-selection risk. Brokers route client orders. Exchanges set venue rules and monitor trading. Electronic execution can fragment liquidity across venues and create operational dependencies. Surveillance should address manipulation, insider dealing, spoofing, layering, wash trades and misuse of confidential information under applicable law.

## 8. Primary issuance and capital raising

Issuance begins with the issuer's funding strategy and capital structure. The issuer, advisers and underwriters select an instrument, maturity, currency, ranking, covenants and investor base. Due diligence verifies financial, legal, tax, operational and governance disclosures.

The transaction may require registration, prospectus approval, listing admission, rating engagement, clearing eligibility and settlement arrangements. Bookbuilding collects investor indications and informs pricing and allocation. An auction uses specified bidding rules. The final transaction requires settlement, holder records, paying-agent instructions and ongoing disclosure.

For equity, analyse dilution, use of proceeds, lock-ups, greenshoe or stabilisation arrangements where permitted, governance and free float. For debt, analyse coupon, yield, maturity, covenant package, security, call options, ratings and refinancing risk.

## 9. Funds and portfolio management

Investment vehicles include mutual funds, UCITS-style funds, ETFs, closed-end funds, money-market funds, investment trusts, private equity, venture capital, hedge funds and pension or insurance portfolios.

A fund's legal form, dealing frequency, NAV methodology, custody, leverage, derivatives, securities lending, liquidity tools, fees and redemption terms determine its investor risk. ETF liquidity is not simply the screen volume of the ETF: underlying holdings, authorised participants, creation/redemption, spreads and market hours matter.

Portfolio management starts with objectives, liabilities, horizon, constraints, benchmark and risk budget. Asset allocation, security selection, factor exposure, rebalancing and performance attribution should be measured consistently. Historical diversification can fail under common funding or liquidity shocks.

## 10. Clearing, settlement, custody and market infrastructure

Execution does not complete a transaction. Trade capture and confirmation must be followed by clearing where applicable, settlement, custody and cash movement. A CCP may interpose itself between counterparties, calculate margin and manage a member default. A CSD maintains securities accounts and supports issue integrity and settlement. Custodians service investor holdings and corporate actions.

Delivery-versus-payment links securities delivery to cash payment. Payment-versus-payment links currency legs to reduce principal risk. Settlement finality depends on applicable law and system rules. Settlement fails can create replacement cost, liquidity strain and operational risk.

The CPMI-IOSCO Principles for Financial Market Infrastructures are a core international reference for payment systems, CSDs, securities settlement systems, CCPs and trade repositories. They address governance, credit, liquidity, settlement finality, collateral, default management, operational risk, access and disclosure.

## 11. Market risk, liquidity and conduct

Market risk includes rates, spreads, equity, FX, commodity, volatility and basis exposures. Liquidity risk includes the inability to trade a position without material price impact or to meet cash obligations when due. These are related but distinct.

VaR summarises a modelled loss quantile under assumptions; expected shortfall estimates average loss beyond a threshold. Neither replaces stress testing. Scenarios should include curve twists, spread gaps, currency convertibility, volatility shocks, market closure, collateral haircuts, margin calls and settlement disruption.

Conduct and regulatory topics include prospectus disclosure, market abuse, insider dealing, short selling, client assets, best execution, conflicts, product governance, investor classification, transaction reporting and market infrastructure oversight. IOSCO principles are a global reference, but applicable local legislation and regulator rules control actual obligations.

## 12. Market data and research infrastructure

Data types include trades, quotes, order books, reference data, corporate actions, issuer filings, yield curves, benchmark rates, positioning reports and macro-financial series. Each source has its own coverage, timestamp, revision policy, licensing, history and methodology.

Official portals useful for research include BIS Data, WFE Statistics, FRED, ECB Data, SEC EDGAR, CFTC Commitments of Traders and World Bank financial development datasets. Exchange feeds and commercial terminals may provide higher-frequency or instrument-level data but are subject to entitlement and redistribution restrictions.

A robust dataset should record source, retrieval timestamp, observation timestamp, instrument identifier, currency, unit, frequency, timezone, adjustment method, missing-value policy and revision history. Avoid look-ahead bias, survivorship bias, stale-price contamination and identifier mismatches.

## 13. Tools and quantitative workflow

**Spreadsheet layer:** Excel or LibreOffice for cash-flow schedules, bond pricing, scenario tables and portfolio reports. Use transparent formulas, checks and controlled versions.

**Python layer:** pandas, NumPy, SciPy, statsmodels and matplotlib for cleaning, time series, regression, risk analytics and reproducible research. Jupyter notebooks should record environment, source and assumptions.

**Quantitative finance:** QuantLib provides calendars, day-count conventions, yield curves, bonds and derivatives valuation. Validate conventions and models against independent calculations and market data.

**Research platform:** OpenBB can connect research workflows to selected providers. Provider terms, rate limits, point-in-time history and coverage must be verified.

**Institutional systems:** OMS and EMS manage orders and execution; market-data platforms distribute quotes and reference data; portfolio systems calculate holdings and performance; risk engines calculate exposures; post-trade platforms handle confirmation, clearing and settlement. Bloomberg, LSEG Workspace, FactSet and S&P Capital IQ are examples of commercial services, not endorsements.

## 14. Books, courses and primary resources

### Core books

- John C. Hull — *Options, Futures, and Other Derivatives*
- Bruce Tuckman and Angel Serrat — *Fixed Income Securities*
- Zvi Bodie, Alex Kane and Alan J. Marcus — *Investments*
- Larry Harris — *Trading and Exchanges*
- Maureen O’Hara — *Market Microstructure Theory*
- Burton G. Malkiel — *A Random Walk Down Wall Street*
- Frank J. Fabozzi — fixed-income and portfolio references
- Moorad Choudhry — fixed-income and financial-market references

### Official resources and courses

- IOSCO securities regulation principles: https://www.iosco.org/library/index.cfm?section=pubdocspubdocs/pdf/IOSCOPD154.pdf
- BIS CPMI-IOSCO PFMI: https://www.bis.org/committees/cpmi/pfmi/overview
- WFE statistics: https://www.world-exchanges.org/our-work/statistics
- CME Institute courses: https://www.cmegroup.com/education
- CME Introduction to Options: https://www.cmegroup.com/education/courses/introduction-to-options
- SEC Investor.gov: https://www.investor.gov/introduction-investing
- FINRA investor education: https://www.finra.org/investors
- ICMA repo and collateral markets: https://www.icmagroup.org/market-practice-and-regulatory-policy/repo-and-collateral-markets/
- ISDA: https://www.isda.org/
- Cboe Options Institute: https://www.cboe.com/optionsinstitute/
- FRED: https://fred.stlouisfed.org/
- BIS Data: https://data.bis.org/
- ECB Data: https://data.ecb.europa.eu/
- SEC EDGAR: https://www.sec.gov/edgar/search/
- CFTC COT: https://www.cftc.gov/MarketReports/CommitmentsofTraders/index.htm

### Video and webinar strategy

Prioritise official exchange and standards-body video libraries: CME Institute for futures and options, Cboe Options Institute for volatility and listed options, SEC and FINRA for investor and market mechanics, and ICMA/ISDA webinars for repo, collateral and OTC derivatives. Treat market commentary as opinion; verify claims against filings, contracts, data and official rulebooks.

## 15. Applied project portfolio

1. **Issuer financing map:** compare bank loan, bond, equity, private placement and sukuk funding routes for one issuer.
2. **Bond analytics workbook:** calculate cash flows, accrued interest, price, yield, duration, convexity and DV01.
3. **Yield-curve dashboard:** use official series, align tenors, calculate slopes and document data revisions.
4. **Equity research note:** build an issuer model, DCF, peer comparison and scenario range with disconfirming evidence.
5. **IPO or bond issue reconstruction:** analyse the prospectus, syndicate, bookbuilding, pricing, allocation and settlement.
6. **Execution-cost study:** calculate spread, depth, market impact and implementation shortfall from sample or licensed data.
7. **FX forward case:** calculate forward points with correct conventions and explain basis and settlement.
8. **Futures hedge:** estimate hedge ratio, contract count, basis and margin cash needs.
9. **Options risk lab:** calculate payoff and Greeks and stress volatility, time and underlying price.
10. **Repo collateral study:** calculate haircut-adjusted cash, margin and collateral price-gap sensitivity.
11. **ETF due diligence:** compare NAV, premium/discount, spread, tracking and underlying liquidity.
12. **FMI dependency map:** trace execution, CCP, CSD, custodian and payment-system dependencies under a default or outage scenario.

For each project, submit the question, source inventory, methodology, calculations, assumptions, results, limitations and a short decision memo. Do not present simulated results as live executable prices or investment recommendations.

---

## 16. A disciplined way to read markets

A professional market note should identify the instrument and legal claim, quote convention, source and timestamp, market regime, liquidity, key risk factors, valuation method, scenario range, transaction costs and relevant rulebook. Separate observed facts from estimates and hypotheses.

A quoted price is not necessarily executable. Market value is not necessarily liquidation value. A hedge is not the elimination of risk. Exchange listing does not guarantee liquidity. A backtest does not establish future performance. These distinctions are the foundation of sound market analysis.
