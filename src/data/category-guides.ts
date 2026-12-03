export interface CategoryGuide {
  operatingFocus: string;
  metrics: string[];
  controlPoints: string[];
  analystQuestions: string[];
}

export const categoryGuides: Record<string, CategoryGuide> = {
  'banking-fundamentals': {
    operatingFocus: 'Trace how deposits, wholesale funding and equity support lending, liquidity provision and payment services. Read the balance sheet together with the income statement and cash-flow disclosures.',
    metrics: ['Net interest margin (NIM)', 'Return on assets (ROA) and return on equity (ROE)', 'Loan-to-deposit ratio', 'Cost-to-income ratio'],
    controlPoints: ['Separate interest income from fee and trading income', 'Distinguish gross loans, impairment allowances and net loans', 'Read capital and liquidity ratios with their regulatory definitions'],
    analystQuestions: ['Which balance-sheet activities generate recurring income?', 'How sensitive are earnings to funding costs and asset repricing?', 'What risks are concentrated by product, customer or geography?'],
  },
  'central-banking': {
    operatingFocus: 'Connect the policy objective to the operating framework: policy rates, reserve supply, standing facilities, collateral rules and the transmission of policy into bank funding and credit conditions.',
    metrics: ['Policy rate and money-market rates', 'Inflation expectations and real rates', 'Reserve balances and central-bank balance-sheet size', 'Credit growth and monetary aggregates'],
    controlPoints: ['Separate policy decisions from liquidity-management operations', 'Distinguish nominal rates from ex-ante and ex-post real rates', 'Check the monetary-policy regime and institutional mandate'],
    analystQuestions: ['Through which channel is policy transmitting to bank lending?', 'Is the central bank steering the price or quantity of reserves?', 'Which balance-sheet items explain changes in central-bank liquidity?'],
  },
  'commercial-retail-banking': {
    operatingFocus: 'Follow the customer lifecycle from acquisition and onboarding through deposits, payments, borrowing, servicing and retention. Segment economics by product and customer cohort.',
    metrics: ['Customer acquisition cost and lifetime value', 'Deposit beta and deposit retention', 'Delinquency and net charge-off rates', 'Digital active-user and product-per-customer rates'],
    controlPoints: ['Test affordability and responsible-lending safeguards', 'Monitor conduct, complaints, fees and vulnerable-customer outcomes', 'Reconcile channel-level sales with booked balances and credit performance'],
    analystQuestions: ['Which segments create durable relationship value?', 'How do branch, mobile and partner channels differ in cost and risk?', 'Are deposit balances stable or rate-sensitive?'],
  },
  'corporate-investment-banking': {
    operatingFocus: 'Map client coverage, origination, underwriting, syndication, advisory and post-deal exposure. Separate committed credit risk from fee-based mandates and market-making activity.',
    metrics: ['Risk-adjusted return on capital (RAROC)', 'Fee income by product and client', 'Underwriting pipeline and distribution risk', 'Large exposure and concentration measures'],
    controlPoints: ['Apply independent credit approval and limit monitoring', 'Manage conflicts of interest and information barriers', 'Assess underwriting, syndication and counterparty exposures through the full deal lifecycle'],
    analystQuestions: ['What proportion of a transaction is retained versus distributed?', 'How concentrated are revenues and exposures by client?', 'Are returns adequate after capital, liquidity and conduct costs?'],
  },
  'islamic-banking': {
    operatingFocus: 'Assess the legal contract, asset or service underlying each product, the allocation of risk and return, and the governance process that establishes Shariah compliance.',
    metrics: ['Financing mix by contract type', 'Profit-sharing investment account returns', 'Sukuk concentration and liquidity', 'Shariah non-compliance income and remediation'],
    controlPoints: ['Review contract substance rather than product labels', 'Document Shariah-board decisions and ongoing compliance testing', 'Assess displaced commercial risk and liquidity-management constraints'],
    analystQuestions: ['Who owns the underlying asset at each stage?', 'How are losses and returns allocated among the parties?', 'Which liquidity instruments are available and approved?'],
  },
  'banking-accounting': {
    operatingFocus: 'Reconcile accounting profit with regulatory capital and cash generation. Examine impairment staging, expected credit loss assumptions, interest recognition and disclosure notes.',
    metrics: ['Net interest margin and cost of risk', 'Stage 1/2/3 exposure mix under IFRS 9', 'Coverage ratio and impairment charge', 'ROA, ROE and tangible book value'],
    controlPoints: ['Challenge forward-looking ECL scenarios and overlays', 'Separate one-off gains from recurring operating performance', 'Reconcile accounting equity to prudential capital adjustments'],
    analystQuestions: ['Which assumptions drive expected credit losses?', 'How much earnings volatility comes from model changes?', 'Are reported returns supported by sustainable pre-provision earnings?'],
  },
  'regulation-supervision': {
    operatingFocus: 'Translate regulatory texts into obligations, accountable owners, reporting processes, controls and evidence. Track the rulemaking lifecycle from consultation to implementation and supervisory review.',
    metrics: ['CET1, Tier 1 and total capital ratios', 'Leverage ratio', 'Liquidity coverage ratio (LCR) and net stable funding ratio (NSFR)', 'Large exposures and supervisory findings'],
    controlPoints: ['Check jurisdiction, effective date and transitional arrangements', 'Distinguish binding rules from guidance and consultation papers', 'Maintain traceability from each requirement to control evidence'],
    analystQuestions: ['Which legal entity and activity fall within scope?', 'What data lineage supports each regulatory return?', 'How are findings remediated and independently validated?'],
  },
  'risk-management': {
    operatingFocus: 'Build a risk taxonomy linking exposure, measurement, appetite, limits, escalation and remediation. Combine quantitative models with expert judgement and scenario analysis.',
    metrics: ['Expected loss and unexpected loss', 'Value at Risk and stressed VaR where applicable', 'Risk-weighted assets and capital consumption', 'Limit utilisation and risk-adjusted return'],
    controlPoints: ['Validate model inputs, assumptions, back-testing and overrides', 'Aggregate risk across legal entities and business lines', 'Escalate limit breaches and emerging concentrations promptly'],
    analystQuestions: ['Which risk drivers explain the largest change in exposure?', 'How does the portfolio behave under correlated stress?', 'Are risk appetite limits aligned with strategy and capital capacity?'],
  },
  'treasury-alm': {
    operatingFocus: 'Manage funding structure, cash flows, collateral, liquidity buffers and structural interest-rate risk across currencies and maturities. Link treasury decisions to the bank-wide balance-sheet plan.',
    metrics: ['LCR and NSFR', 'Liquidity survival horizon and cash-flow gaps', 'Net interest income sensitivity and economic value of equity', 'Deposit concentration and wholesale funding reliance'],
    controlPoints: ['Run currency-specific and intraday liquidity analysis', 'Test collateral eligibility, encumbrance and operational mobilisation', 'Use behavioural assumptions for non-maturity deposits transparently'],
    analystQuestions: ['What happens if wholesale markets close for 30 days?', 'Which deposit cohorts reprice or leave first?', 'How do hedges change both earnings sensitivity and economic value?'],
  },
  'financial-markets': {
    operatingFocus: 'Understand instrument cash flows, market conventions, valuation, liquidity and counterparty exposure. Separate market price movements from carry, roll-down and realised trading effects.',
    metrics: ['Yield curves and credit spreads', 'Bid-ask spreads and market depth', 'Duration, convexity and DV01', 'Trading VaR, stress loss and counterparty exposure'],
    controlPoints: ['Use independently sourced prices and valuation adjustments', 'Monitor collateral, margin and settlement risk', 'Check market liquidity under stressed rather than normal conditions'],
    analystQuestions: ['Which curve or spread factor drives the valuation?', 'Can the position be exited without material market impact?', 'How do basis, optionality and funding affect the hedge?'],
  },
  'payments-infrastructure': {
    operatingFocus: 'Map the payment chain from initiation and authentication through routing, clearing, settlement, reconciliation and dispute handling. Identify scheme, operator and participant responsibilities.',
    metrics: ['Availability and end-to-end processing latency', 'Authorisation and straight-through-processing rates', 'Fraud and chargeback rates', 'Settlement failures and liquidity usage'],
    controlPoints: ['Reconcile message, clearing and settlement records', 'Protect critical interfaces and payment credentials', 'Test operational fallback, incident communications and recovery objectives'],
    analystQuestions: ['Where does a payment fail or become delayed?', 'Who bears settlement, fraud and operational risk at each step?', 'Can liquidity be recycled efficiently during peak periods?'],
  },
  'digital-banking': {
    operatingFocus: 'Evaluate the digital customer journey alongside the underlying regulated entity, balance-sheet provider, distribution partner and technology stack. Distinguish a licensed bank from a front-end brand or BaaS intermediary.',
    metrics: ['Monthly active customers and digital engagement', 'Onboarding completion and abandonment', 'Cost to serve and digital transaction share', 'Fraud losses and customer complaint rates'],
    controlPoints: ['Make deposit protection and legal counterparty clear to customers', 'Govern outsourced providers and cloud concentration', 'Test identity, authentication, accessibility and service recovery'],
    analystQuestions: ['Who legally holds customer funds and owes the customer?', 'Which journeys create friction or conduct risk?', 'Can the operating model scale without weakening controls?'],
  },
  fintech: {
    operatingFocus: 'Classify the business model, regulated activity, customer value proposition, revenue source and dependency on banks or payment networks. Assess whether innovation changes distribution, underwriting or infrastructure.',
    metrics: ['Customer acquisition and retention', 'Gross margin and contribution margin', 'Payment volume or assets under management where relevant', 'Fraud, credit loss and regulatory incident rates'],
    controlPoints: ['Map licenses and regulatory perimeter by jurisdiction', 'Assess partner-bank, processor and cloud dependencies', 'Review data consent, model governance and consumer outcomes'],
    analystQuestions: ['Which part of the financial value chain is being unbundled?', 'What prevents a bank or incumbent from replicating the proposition?', 'Does unit economics remain viable after compliance and fraud costs?'],
  },
  'open-banking': {
    operatingFocus: 'Follow the consent lifecycle and data flow between customer, account-servicing institution, third-party provider and API gateway. Evaluate standards, authentication and revocation as an end-to-end system.',
    metrics: ['API availability and latency', 'Consent grant, renewal and revocation rates', 'Successful account-information and payment-initiation calls', 'Third-party incident and fraud rates'],
    controlPoints: ['Use explicit, purpose-limited and revocable consent', 'Apply strong customer authentication and least-privilege scopes', 'Monitor third-party certificates, API versions and incident reporting'],
    analystQuestions: ['Which party is responsible for each data-processing step?', 'Can the customer revoke access and understand its scope?', 'Are API performance and error codes consistent across providers?'],
  },
  'core-banking': {
    operatingFocus: 'Trace the authoritative ledger, transaction lifecycle, product configuration, posting rules, end-of-day processing and integration boundaries. Modernisation should preserve accounting integrity and operational continuity.',
    metrics: ['Transaction throughput and p95/p99 latency', 'Availability and recovery time objective', 'Posting exceptions and reconciliation breaks', 'Change failure rate and release lead time'],
    controlPoints: ['Enforce idempotency, audit trails and balanced postings', 'Test migration reconciliation and rollback paths', 'Separate customer-facing availability from ledger correctness'],
    analystQuestions: ['Which system is the book of record for each balance?', 'How are duplicate, delayed or reversed events handled?', 'Can the platform recover without creating financial inconsistencies?'],
  },
  'ai-banking': {
    operatingFocus: 'Define the decision being augmented, the model owner, data provenance, human oversight and customer impact. Evaluate predictive performance alongside explainability, fairness, drift and operational resilience.',
    metrics: ['Precision, recall and false-positive rates', 'Population Stability Index and feature drift', 'Override and appeal rates', 'Model performance by relevant customer segment'],
    controlPoints: ['Maintain model inventory, validation and change approval', 'Test bias, explainability, privacy and data leakage', 'Provide human escalation for material customer-impacting decisions'],
    analystQuestions: ['What decision changes because the model exists?', 'Which errors are most costly for customers and the bank?', 'How will the bank detect drift and suspend a failing model?'],
  },
  'banking-data-analytics': {
    operatingFocus: 'Connect source systems to governed data products, business definitions, lineage, quality controls and decision use. Treat data ownership and semantic consistency as prerequisites for analytics.',
    metrics: ['Completeness, accuracy and timeliness', 'Critical data element defect rate', 'Data lineage coverage', 'Time from source event to decision-ready data'],
    controlPoints: ['Define accountable data owners and common metric definitions', 'Control access, retention, privacy and lineage', 'Reconcile analytical outputs to authoritative finance and risk systems'],
    analystQuestions: ['Can two teams reproduce the same KPI from the same definition?', 'Which upstream defect could materially change a credit or risk decision?', 'Is the data fit for its intended purpose and time horizon?'],
  },
  'blockchain-tokenization': {
    operatingFocus: 'Map the legal claim, issuer, custodian, transfer restrictions, settlement asset and redemption mechanism behind each token. Distinguish a tokenised claim from the underlying asset and from the ledger technology.',
    metrics: ['Outstanding tokenised value and holder concentration', 'Settlement finality and transaction failure rate', 'Redemption time and liquidity depth', 'Smart-contract incidents and reconciliation breaks'],
    controlPoints: ['Establish enforceable ownership, insolvency treatment and redemption rights', 'Govern keys, validators, smart contracts and upgrade controls', 'Assess AML, sanctions, privacy and cross-border legal requirements'],
    analystQuestions: ['What legal right does the token represent?', 'Can the holder redeem at par and under what conditions?', 'How do cash legs, asset legs and finality align?'],
  },
  'aml-kyc': {
    operatingFocus: 'Design risk-based customer due diligence from onboarding through ongoing monitoring, sanctions screening, suspicious activity escalation and record retention. Distinguish alert generation from investigation and filing decisions.',
    metrics: ['Alert-to-case conversion rate', 'False-positive and false-negative indicators', 'Time to investigate and close cases', 'KYC refresh completion and overdue high-risk reviews'],
    controlPoints: ['Maintain beneficial ownership and source-of-funds evidence', 'Test sanctions and watchlist data quality and update latency', 'Protect confidentiality and document escalation decisions'],
    analystQuestions: ['Does the control identify the typology it is designed for?', 'Are thresholds calibrated to customer and product risk?', 'Can investigators reconstruct why a decision was made?'],
  },
  'cyber-resilience': {
    operatingFocus: 'Identify important business services, map people, processes, technology and third parties, set impact tolerances and test the ability to remain within them during disruption.',
    metrics: ['Service availability and recovery time', 'Recovery point and data-loss exposure', 'Critical vulnerability remediation time', 'Third-party concentration and incident frequency'],
    controlPoints: ['Test backup restoration and immutable recovery copies', 'Exercise incident command, communications and regulator notification', 'Assess subcontractors and fourth-party dependencies'],
    analystQuestions: ['Which customer service would fail first under a severe disruption?', 'Can the bank recover cleanly from compromised credentials or systems?', 'Have impact tolerances been tested with realistic scenarios?'],
  },
  'trade-finance': {
    operatingFocus: 'Follow the commercial transaction, documents, payment undertaking, goods movement and bank obligations. Evaluate documentary compliance separately from the commercial quality and performance of the underlying trade.',
    metrics: ['Trade-finance utilisation and fee yield', 'Document discrepancy rate', 'Country, bank and counterparty concentration', 'Settlement time and trade-based money-laundering alerts'],
    controlPoints: ['Apply current ICC rules and documentary examination procedures', 'Screen parties, vessels, goods and jurisdictions', 'Reconcile shipping, invoice, insurance and payment documentation'],
    analystQuestions: ['Which party bears performance, country and payment risk?', 'Are discrepancies material under the governing instrument?', 'Does the trade make economic sense for the parties and route?'],
  },
  'sustainable-finance': {
    operatingFocus: 'Translate climate and sustainability commitments into portfolio classifications, risk assessment, client transition plans, financed-emissions measurement and credible disclosure.',
    metrics: ['Financed emissions and portfolio intensity', 'Sector and geography exposure to physical and transition risk', 'Green and transition finance allocation', 'Scenario-based capital and credit impacts'],
    controlPoints: ['Avoid unsupported green labels and double counting', 'Document taxonomy alignment, use of proceeds and impact methodology', 'Challenge scenario assumptions and data gaps'],
    analystQuestions: ['What evidence supports the environmental classification?', 'How does a transition pathway affect borrower cash flows?', 'Which exposures are material under multiple climate scenarios?'],
  },
  'financial-inclusion': {
    operatingFocus: 'Measure meaningful access and use, not account counts alone. Examine affordability, reliability, consumer outcomes, gender and geographic gaps, and the ability of small firms to obtain suitable finance.',
    metrics: ['Account ownership and active-use rates', 'Access-point coverage and travel distance', 'Cost of transactions relative to income', 'SME credit approval and rejection rates'],
    controlPoints: ['Monitor over-indebtedness, opaque fees and unsuitable products', 'Design for accessibility, language and low-connectivity contexts', 'Disaggregate outcomes to identify excluded groups'],
    analystQuestions: ['Does access translate into regular and beneficial use?', 'Which barriers are caused by price, identity, geography or trust?', 'Are digital channels excluding people without devices or connectivity?'],
  },
  'banking-research': {
    operatingFocus: 'Build a reproducible research trail: define the question, identify primary data, review methods, document assumptions and distinguish empirical results from policy interpretation.',
    metrics: ['Citation and replication availability', 'Sample coverage and observation period', 'Confidence intervals and sensitivity results', 'Data revision and publication dates'],
    controlPoints: ['Prefer primary publications and transparent methodology', 'Check whether data are revised, restricted or non-comparable', 'Separate correlation, causal identification and author interpretation'],
    analystQuestions: ['Can the result be reproduced from the cited data?', 'Which assumptions drive the conclusion?', 'Does the study generalise across countries, periods and bank types?'],
  },
  'banking-software': {
    operatingFocus: 'Evaluate software by the banking workload it supports, deployment model, architecture, security posture, licensing, maintenance and integration maturity. A repository is not production-ready merely because it is public.',
    metrics: ['Release cadence and maintainer activity', 'Open issues and time to resolution', 'Test coverage and security advisories', 'Performance under representative transaction workloads'],
    controlPoints: ['Verify license compatibility and dependency provenance', 'Review security policy, SBOM and vulnerability handling', 'Test ledger correctness, resilience and migration paths before adoption'],
    analystQuestions: ['Which production banking function does the software implement?', 'Who maintains it and how are breaking changes managed?', 'What evidence supports reliability, security and regulatory fit?'],
  },
  'financial-datasets': {
    operatingFocus: 'Assess each dataset's definition, unit, frequency, coverage, revision policy, identifiers and access method before combining it with other sources.',
    metrics: ['Coverage by country, institution and period', 'Missingness and revision frequency', 'Update latency and publication lag', 'Cross-source consistency and metadata completeness'],
    controlPoints: ['Preserve source, vintage, units and transformation history', 'Check breaks in methodology and reporting populations', 'Avoid comparing indicators with different denominators or definitions'],
    analystQuestions: ['What exactly is the observation unit?', 'Are values comparable across jurisdictions and time?', 'Can the series be downloaded and reproduced programmatically?'],
  },
  'developer-resources': {
    operatingFocus: 'Start with the API contract, authentication model, data schemas, error handling, rate limits, version policy and sandbox-to-production differences.',
    metrics: ['API uptime and p95 latency', 'Error and timeout rates', 'Breaking-change frequency', 'Sandbox-to-production parity'],
    controlPoints: ['Protect secrets and apply least-privilege credentials', 'Validate schemas, signatures, idempotency and replay protection', 'Document consent, data retention and rate-limit handling'],
    analystQuestions: ['Is the API authoritative or an aggregation layer?', 'What happens when the provider changes schema or availability?', 'Can a developer test realistic failure and reconciliation cases?'],
  },
  books: {
    operatingFocus: 'Select books by learning objective, edition, mathematical prerequisites, jurisdiction and the date of the underlying regulatory or market material.',
    metrics: ['Edition and publication year', 'Prerequisite level and topic coverage', 'Exercises, cases and supporting datasets', 'Relevance to current standards and regulation'],
    controlPoints: ['Check edition changes and errata', 'Use current primary sources for rules that may have changed', 'Distinguish foundational theory from current operating practice'],
    analystQuestions: ['Does the book teach a transferable framework or only describe one market?', 'Are examples and data still representative?', 'What should be read alongside it to verify current rules?'],
  },
  courses: {
    operatingFocus: 'Evaluate course outcomes, instructor credentials, curriculum depth, assessment quality, workload and recognition. Match the course to a specific capability gap rather than collecting certificates.',
    metrics: ['Syllabus coverage and learning hours', 'Assessment and completion requirements', 'Practical projects and feedback', 'Credential issuer and recognition conditions'],
    controlPoints: ['Verify the official provider and current course version', 'Check prerequisites, fees and access restrictions', 'Assess whether the credential is independently recognised'],
    analystQuestions: ['What task can the learner perform after completion?', 'Does assessment test application or only recall?', 'Is the curriculum current for the relevant jurisdiction and tools?'],
  },
  media: {
    operatingFocus: 'Use podcasts and video as discovery and explanation layers, then follow claims back to original papers, datasets, speeches or regulatory documents.',
    metrics: ['Publication frequency and date', 'Source links and transcript availability', 'Speaker expertise and disclosed interests', 'Correction and editorial policies'],
    controlPoints: ['Separate opinion, sponsored content and factual reporting', 'Check whether market commentary is time-sensitive', 'Verify statistics and policy claims against primary sources'],
    analystQuestions: ['What primary source supports the central claim?', 'Is the speaker describing evidence or offering a forecast?', 'Has the information become outdated since publication?'],
  },
  associations: {
    operatingFocus: 'Identify each organisation's mandate, membership model, geographic reach, technical committees, standard-setting role and public consultation process.',
    metrics: ['Membership scope and regional coverage', 'Standards and guidance publication cadence', 'Consultation participation and working groups', 'Public research and event access'],
    controlPoints: ['Distinguish trade advocacy from independent standard setting', 'Review governance, funding and conflict disclosures', 'Check whether publications are binding, voluntary or informational'],
    analystQuestions: ['Who does the organisation represent?', 'Does it issue standards, guidance, research or advocacy?', 'Which outputs are useful to practitioners and which to policymakers?'],
  },
  careers: {
    operatingFocus: 'Map roles to capabilities: accounting, credit, treasury, risk, compliance, data, product, technology and leadership. Build evidence of work through projects and measurable outcomes.',
    metrics: ['Role-specific competency coverage', 'Relevant project and portfolio evidence', 'Professional qualification requirements', 'Market and jurisdiction-specific experience'],
    controlPoints: ['Verify qualification prerequisites and exemptions', 'Distinguish mandatory licenses from optional credentials', 'Avoid presenting course completion as professional experience'],
    analystQuestions: ['Which job task can be demonstrated today?', 'What is the next capability bottleneck?', 'Which qualifications are recognised by target employers?'],
  },
  'regional-banking': {
    operatingFocus: 'Compare jurisdictions using consistent dimensions: market structure, central-bank mandate, deposit protection, prudential rules, payment infrastructure, financial inclusion and currency regime.',
    metrics: ['Bank assets and credit relative to GDP', 'Capital, liquidity and asset-quality indicators', 'Account ownership and digital-payment use', 'Market concentration and foreign-bank participation'],
    controlPoints: ['Use harmonised definitions and comparable periods', 'Account for exchange rates, inflation and reporting differences', 'Separate national rules from regional supranational frameworks'],
    analystQuestions: ['Which institutional differences explain the observed outcomes?', 'Are indicators comparable across the selected countries?', 'How do currency and legal regimes change bank incentives?'],
  },
  glossaries: {
    operatingFocus: 'Treat definitions as versioned reference data. Record the issuing body, source document, jurisdiction, effective date and context in which a term is used.',
    metrics: ['Definition source and publication date', 'Jurisdiction and scope coverage', 'Cross-reference completeness', 'Conflicting or superseded definitions'],
    controlPoints: ['Prefer regulator and standards-body definitions', 'Preserve the original term when translation is ambiguous', 'Flag terms whose meaning differs across accounting, legal and market contexts'],
    analystQuestions: ['Who defines the term and for what purpose?', 'Is the definition binding or explanatory?', 'Has the term changed across editions or jurisdictions?'],
  },
  'open-source': {
    operatingFocus: 'Assess the project community, governance, license, maintainers, release process, security practices and compatibility with banking control requirements.',
    metrics: ['Maintainer and contributor activity', 'Release and security-fix cadence', 'Issue response and pull-request review time', 'Dependency and license exposure'],
    controlPoints: ['Verify the exact license and third-party notices', 'Review contribution governance and bus-factor risk', 'Establish patching, support and incident ownership before production use'],
    analystQuestions: ['Is the project actively maintained by more than one person?', 'Can the organisation meet its support obligations?', 'What must be added for auditability, resilience and regulatory compliance?'],
  },

  fintech: {
    operatingFocus: 'Classify the business model, regulated activity, customer value proposition, revenue source and dependency on banks or payment networks. Assess whether innovation changes distribution, underwriting or infrastructure.',
    metrics: ['Customer acquisition and retention', 'Gross margin and contribution margin', 'Payment volume or assets under management where relevant', 'Fraud, credit loss and regulatory incident rates'],
    controlPoints: ['Map licenses and regulatory perimeter by jurisdiction', 'Assess partner-bank, processor and cloud dependencies', 'Review data consent, model governance and consumer outcomes'],
    analystQuestions: ['Which part of the financial value chain is being unbundled?', 'What prevents a bank or incumbent from replicating the proposition?', 'Does unit economics remain viable after compliance and fraud costs?'],
  },
  books: {
    operatingFocus: 'Select books by learning objective, edition, mathematical prerequisites, jurisdiction and the date of the underlying regulatory or market material.',
    metrics: ['Edition and publication year', 'Prerequisite level and topic coverage', 'Exercises, cases and supporting datasets', 'Relevance to current standards and regulation'],
    controlPoints: ['Check edition changes and errata', 'Use current primary sources for rules that may have changed', 'Distinguish foundational theory from current operating practice'],
    analystQuestions: ['Does the book teach a transferable framework or only describe one market?', 'Are examples and data still representative?', 'What should be read alongside it to verify current rules?'],
  },
  courses: {
    operatingFocus: 'Evaluate course outcomes, instructor credentials, curriculum depth, assessment quality, workload and recognition. Match the course to a specific capability gap rather than collecting certificates.',
    metrics: ['Syllabus coverage and learning hours', 'Assessment and completion requirements', 'Practical projects and feedback', 'Credential issuer and recognition conditions'],
    controlPoints: ['Verify the official provider and current course version', 'Check prerequisites, fees and access restrictions', 'Assess whether the credential is independently recognised'],
    analystQuestions: ['What task can the learner perform after completion?', 'Does assessment test application or only recall?', 'Is the curriculum current for the relevant jurisdiction and tools?'],
  },
  media: {
    operatingFocus: 'Use podcasts and video as discovery and explanation layers, then follow claims back to original papers, datasets, speeches or regulatory documents.',
    metrics: ['Publication frequency and date', 'Source links and transcript availability', 'Speaker expertise and disclosed interests', 'Correction and editorial policies'],
    controlPoints: ['Separate opinion, sponsored content and factual reporting', 'Check whether market commentary is time-sensitive', 'Verify statistics and policy claims against primary sources'],
    analystQuestions: ['What primary source supports the central claim?', 'Is the speaker describing evidence or offering a forecast?', 'Has the information become outdated since publication?'],
  },
  associations: {
    operatingFocus: 'Identify each organisation’s mandate, membership model, geographic reach, technical committees, standard-setting role and public consultation process.',
    metrics: ['Membership scope and regional coverage', 'Standards and guidance publication cadence', 'Consultation participation and working groups', 'Public research and event access'],
    controlPoints: ['Distinguish trade advocacy from independent standard setting', 'Review governance, funding and conflict disclosures', 'Check whether publications are binding, voluntary or informational'],
    analystQuestions: ['Who does the organisation represent?', 'Does it issue standards, guidance, research or advocacy?', 'Which outputs are useful to practitioners and which to policymakers?'],
  },
  careers: {
    operatingFocus: 'Map roles to capabilities: accounting, credit, treasury, risk, compliance, data, product, technology and leadership. Build evidence of work through projects and measurable outcomes.',
    metrics: ['Role-specific competency coverage', 'Relevant project and portfolio evidence', 'Professional qualification requirements', 'Market and jurisdiction-specific experience'],
    controlPoints: ['Verify qualification prerequisites and exemptions', 'Distinguish mandatory licenses from optional credentials', 'Avoid presenting course completion as professional experience'],
    analystQuestions: ['Which job task can be demonstrated today?', 'What is the next capability bottleneck?', 'Which qualifications are recognised by target employers?'],
  },
  glossaries: {
    operatingFocus: 'Treat definitions as versioned reference data. Record the issuing body, source document, jurisdiction, effective date and context in which a term is used.',
    metrics: ['Definition source and publication date', 'Jurisdiction and scope coverage', 'Cross-reference completeness', 'Conflicting or superseded definitions'],
    controlPoints: ['Prefer regulator and standards-body definitions', 'Preserve the original term when translation is ambiguous', 'Flag terms whose meaning differs across accounting, legal and market contexts'],
    analystQuestions: ['Who defines the term and for what purpose?', 'Is the definition binding or explanatory?', 'Has the term changed across editions or jurisdictions?'],
  },

};
