export type ResearchSource = {
  label: string;
  url: string;
  publisher: string;
  published: string;
  evidence: 'A' | 'B' | 'C' | 'D' | 'E';
};

export type ResearchEntry = {
  id: string;
  title: string;
  author?: string;
  publicationDate?: string;
  lastUpdated?: string;
  geographicScope?: string;
  methodology?: string;
  reviewStatus?: string;
  category: string;
  status: string;
  period: string;
  question: string;
  context: string;
  analysis: string[];
  outcomes: string[];
  limitations: string[];
  lessons: string[];
  sources: ResearchSource[];
};

export type ResearchSection = {
  slug: string;
  title: string;
  description: string;
  items: ResearchEntry[];
};

export const evidenceGuide = [
  { code: 'A', label: 'Official primary documentation', detail: 'Regulatory decisions, official annual reports, audited disclosures and project documentation.' },
  { code: 'B', label: 'Peer-reviewed academic research', detail: 'Journal articles and academic work that has undergone a documented review process.' },
  { code: 'C', label: 'Independent institutional research', detail: 'Research by central banks, international organisations and independent public institutions.' },
  { code: 'D', label: 'Credible industry analysis', detail: 'Named professional research with disclosed methods and identifiable authorship.' },
  { code: 'E', label: 'Secondary commentary', detail: 'News, opinion and other secondary material. Context only unless independently corroborated.' },
] as const;

const rawResearchSections: ResearchSection[] = [
  {
    slug: 'case-studies',
    title: 'Global Banking Case Studies',
    description: 'Institution-level analysis that separates published facts, management claims, measurable outcomes and editorial interpretation.',
    items: [
      {
        id: 'bbva-digital-distribution-2025',
        title: 'BBVA: digital distribution at group scale',
        category: 'Digital transformation · Retail banking',
        status: 'Operating model in production; outcomes reported by the institution',
        period: 'FY2025; report published March 2026',
        question: 'How far can digital acquisition and distribution become a core operating channel for a diversified universal bank?',
        context: 'BBVA is a Spanish-headquartered international financial group with retail, wholesale banking and asset-management activities. Its 2025 annual reporting describes digital distribution as part of a strategy developed over more than a decade. The evidence covers group-level customer acquisition and product sales, not a controlled experiment isolating the causal effect of a particular technology.',
        analysis: [
          'The model combines a broad universal-bank balance sheet and multi-country distribution with digital onboarding, mobile channels and product journeys. Digital channels therefore complement a regulated banking franchise rather than replacing the bank with a standalone app.',
          'The distribution mechanism matters economically: a digital acquisition channel can reduce dependence on physical acquisition journeys and increase reach, but it still requires identity controls, fraud prevention, servicing capacity, data governance and human escalation.',
          'The annual report states that digital channels accounted for 66.2% of new customer acquisitions in 2025. It also reports approximately 79% of product sales by units and 57% by total product relative value through digital channels. These are channel-mix indicators, not direct measures of cost savings or incremental profitability.'
        ],
        outcomes: [
          'BBVA reported 11.5 million new customers in 2025, of which 7.6 million were acquired through digital channels.',
          'Digital channels represented 66.2% of new customer acquisitions in the 2025 reporting period.',
          'The institution reported approximately 79% of product sales by units and 57% by total product relative value through digital channels.'
        ],
        limitations: [
          'These are institution-reported group metrics. They do not establish that digital channels alone caused customer growth or improved risk-adjusted returns.',
          'The reported percentages use BBVA definitions and may not be directly comparable with other banks’ channel metrics.',
          'The cited disclosures do not provide a complete digital-channel unit-cost bridge, cohort lifetime value analysis or a counterfactual branch-channel comparison.'
        ],
        lessons: [
          'Assess digital transformation through customer acquisition, activation, product usage, service quality, unit economics and risk outcomes together.',
          'Do not treat the share of digital sales as proof that the bank has become more profitable or operationally resilient.',
          'For cross-bank benchmarking, harmonise the definition of a new customer, the reporting perimeter and whether sales are measured by count, value or revenue.'
        ],
        sources: [
          { label: 'BBVA Annual Report 2025', url: 'https://shareholdersandinvestors.bbva.com/wp-content/uploads/2026/03/Annual-Report-BBVA-2025_ENG.pdf', publisher: 'BBVA', published: '2026-03', evidence: 'A' },
          { label: 'BBVA in 2025: record customer growth driven by digital', url: 'https://shareholdersandinvestors.bbva.com/wp-content/uploads/2026/03/BBVA-in-2025_ENG.pdf', publisher: 'BBVA', published: '2026-03', evidence: 'A' }
        ]
      },
      {
        id: 'dbs-genai-service-2025',
        title: 'DBS: generative AI in customer and relationship workflows',
        category: 'AI in banking · Institutional and consumer banking',
        status: 'Selected capabilities reported as deployed; metrics are institution-reported',
        period: 'FY2025; DBS Annual Report 2025',
        question: 'Where can generative AI improve banking service workflows without removing human accountability?',
        context: 'DBS is a Singapore-headquartered banking group operating consumer, wealth and institutional banking businesses. Its 2025 annual report describes AI-enabled service and relationship-management tools within an established banking operating model.',
        analysis: [
          'The reported applications are workflow-specific rather than evidence of an autonomous bank. A digital co-pilot supports customer-service officers, while the DBS Joy virtual agent provides conversational assistance and can route more complex work toward relationship managers.',
          'The operating value proposition is a combination of shorter handling time, always-available first-line assistance and more capacity for higher-value human engagement. Realisation depends on answer quality, escalation design, data permissions, model monitoring and staff adoption.',
          'The annual report reports up to a 20% reduction in call-handling time for a digital co-pilot. For DBS Joy, it reports more than 20,000 unique users, an average of 15,000 monthly chat sessions and a 23% improvement in customer-satisfaction scores over a six-month period.'
        ],
        outcomes: [
          'DBS reported that its digital co-pilot reduced customer-service officers’ call-handling time by up to 20%.',
          'DBS Joy exceeded 20,000 unique users and averaged 15,000 monthly chat sessions after launch.',
          'DBS reported a 23% improvement in customer-satisfaction scores over six months for the DBS Joy service.'
        ],
        limitations: [
          'The figures are published by DBS and are not an independent causal evaluation.',
          'The phrase up to 20% is a maximum reported outcome, not an average across all service operations.',
          'The public disclosure does not provide model-level error rates, complaint rates, escalation rates, cost per resolved case or a full breakdown of human review.'
        ],
        lessons: [
          'Start with a bounded workflow and a measurable operational bottleneck, not a general objective to deploy AI.',
          'Measure resolution quality and customer harm alongside speed. Lower handling time is not a success if repeat contacts or incorrect answers increase.',
          'Keep clear human escalation, access controls, audit trails and model-change governance for customer-impacting use cases.'
        ],
        sources: [
          { label: 'DBS Annual Report 2025', url: 'https://www.dbs.com/annualreports/2025/index.html', publisher: 'DBS Group', published: '2026', evidence: 'A' },
          { label: 'DBS Institutional Banking, Annual Report 2025', url: 'https://www.dbs.com/annualreports/2025/institutional-banking.html', publisher: 'DBS Group', published: '2026', evidence: 'A' }
        ]
      },
      {
        id: 'tsb-platform-migration-2018',
        title: 'TSB: the 2018 core-platform migration failure',
        category: 'Operational resilience · Technology risk · Governance',
        status: 'Historical incident; regulatory findings published',
        period: 'Migration in April 2018; regulatory enforcement in December 2022',
        question: 'Why can a technically completed data migration still produce a prolonged failure of critical banking services?',
        context: 'TSB migrated customer and corporate services from an inherited legacy platform to a new platform in April 2018. The FCA and PRA later found operational risk management, governance and outsourcing-control failures. The regulators reported that the data migrated successfully but the new platform experienced immediate technical failures.',
        analysis: [
          'The incident demonstrates the distinction between data migration success and end-to-end service readiness. A migration can move records correctly while the target platform, infrastructure configuration, capacity, access paths or downstream dependencies fail under production conditions.',
          'The regulators identified inadequate organisation and control of the programme and insufficient management of risks arising from outsourcing to a critical third party. TSB’s own public account also discussed inconsistent data-centre configuration, coding and capacity issues. The bank’s account is a management perspective and should not be substituted for the regulators’ findings.',
          'The failure propagated across branch, telephone, online and mobile channels. Customer demand shifted toward assisted channels while digital access was disrupted, adding pressure to contingency arrangements.'
        ],
        outcomes: [
          'The FCA and PRA imposed a combined financial penalty of £48.65 million in December 2022.',
          'The regulators stated that all TSB branches and a significant proportion of its 5.2 million customers were affected by initial issues.',
          'The regulators reported that some issues persisted until December 2018 and that TSB paid £32.7 million in customer redress.'
        ],
        limitations: [
          'The regulatory notice establishes supervisory findings and enforcement outcomes; it is not a complete technical post-mortem of every system defect.',
          'TSB published its own account and noted that it disagreed with aspects of the independent review. Its statements should be read as the bank’s account, not as neutral adjudication.',
          'The public record does not justify reducing the incident to one software defect or one supplier decision.'
        ],
        lessons: [
          'Treat migration readiness as a service-level and critical-function decision, not merely a successful data-transfer milestone.',
          'Require independent evidence for supplier readiness, configuration parity, performance under realistic load, rollback feasibility and operational recovery.',
          'Board and senior-management assurance should be based on evidence the bank has independently validated, not only supplier attestations.',
          'Test the resilience of fallback channels against correlated demand. A contingency channel that cannot absorb displaced customers is not an effective fallback.'
        ],
        sources: [
          { label: 'FCA: TSB fined £48.65m for operational resilience failings', url: 'https://www.fca.org.uk/news/press-releases/tsb-fined-48m-operational-resilience-failings', publisher: 'Financial Conduct Authority and Prudential Regulation Authority', published: '2022-12-20', evidence: 'A' },
          { label: 'PRA: enforcement action against former TSB CIO', url: 'https://www.bankofengland.co.uk/news/2023/april/pra-fines-former-cio-of-tsb-bank-plc-for-breach-of-pra-senior-manager-conduct-rules', publisher: 'Prudential Regulation Authority', published: '2023-04-13', evidence: 'A' },
          { label: 'TSB Board statement on the independent migration review', url: 'https://www.tsb.co.uk/news-releases/slaughter-and-may.html', publisher: 'TSB Bank', published: '2019-11-19', evidence: 'A' }
        ]
      }
    ]
  },
  {
    slug: 'business-models',
    title: 'Banking Business Models',
    description: 'A structured view of customer value, balance-sheet economics, funding, distribution, operating costs and risk.',
    items: [
      {
        id: 'retail-commercial-banking-model',
        title: 'Retail and commercial banking',
        category: 'Deposit-taking and lending',
        status: 'Established banking model; economics vary by jurisdiction and institution',
        period: 'Model analysis; not a forecast',
        question: 'How does a deposit-taking bank convert customer relationships and balance-sheet capacity into sustainable risk-adjusted earnings?',
        context: 'The bank serves households, small businesses and sometimes mid-market companies through deposits, payments, credit, cards and related services. It combines maturity transformation with payment and liquidity services, under capital, liquidity, conduct and prudential constraints.',
        analysis: [
          'Value proposition: safe access to payments and deposits, liquidity services, credit availability and financial administration.',
          'Revenue: net interest income, payment and account fees, card-related income and selected distribution or service fees. Net interest income is interest income minus interest expense; it is not total revenue or accounting profit.',
          'Funding: customer deposits, wholesale funding and equity. Deposit stability, concentration, pricing and insurance arrangements affect funding resilience.',
          'Costs: staff, branches and digital channels, processing, technology, fraud, compliance, funding operations, depreciation and third-party services.',
          'Core risk: credit, liquidity, interest-rate risk in the banking book, operational resilience, conduct, cyber, model and concentration risk.',
          'A simplified profitability bridge is net interest income + non-interest income - operating expenses - impairment charges - taxes and other items. Definitions and accounting presentation must be checked before comparing institutions.'
        ],
        outcomes: [
          'The model can benefit from relationship depth, stable transaction balances and economies of scope across payments, deposits and lending.',
          'Scalability is constrained by capital, liquidity, risk appetite, servicing capacity and the quality of underwriting rather than customer acquisition alone.'
        ],
        limitations: [
          'The category includes materially different institutions: community banks, universal banks, digital-first banks and specialist lenders have different funding and cost structures.',
          'A high net interest margin does not by itself imply superior profitability; credit losses, operating costs, capital intensity and funding risk also matter.'
        ],
        lessons: [
          'Analyse profitability by product, customer segment and risk-adjusted return, not only by headline revenue.',
          'Separate accounting profit, operating income, net interest income and cash flow in every model comparison.',
          'Treat deposit quality and liquidity behaviour as strategic assets, not just a low-cost funding line.'
        ],
        sources: [
          { label: 'Basel Framework', url: 'https://www.bis.org/basel_framework/', publisher: 'Basel Committee on Banking Supervision', published: 'Living framework', evidence: 'A' },
          { label: 'IMF Financial Soundness Indicators', url: 'https://data.imf.org/en/Data-Explorer', publisher: 'International Monetary Fund', published: 'Living dataset', evidence: 'C' }
        ]
      },
      {
        id: 'corporate-transaction-banking-model',
        title: 'Corporate and transaction banking',
        category: 'Corporate banking · Cash management · Trade finance',
        status: 'Established model',
        period: 'Model analysis',
        question: 'Why do banks combine corporate lending with payments, liquidity management, trade services and capital-markets access?',
        context: 'Corporate banking serves companies, financial institutions and public-sector entities. The relationship may span credit facilities, deposits, cash management, trade finance, foreign exchange, guarantees, custody and debt or equity capital markets.',
        analysis: [
          'Value proposition: working-capital finance, liquidity visibility, payment execution, risk transfer and access to domestic and international financial networks.',
          'Revenue: lending spreads and fees, commitment and arrangement fees, transaction fees, foreign-exchange services and selected capital-markets revenues.',
          'Funding and capital: corporate deposits and wholesale funding support assets, while committed credit facilities consume liquidity and capital capacity even before drawdown.',
          'Distribution: relationship managers, specialist product teams, digital corporate portals, host-to-host connectivity, APIs and correspondent-bank networks.',
          'Economics depend on wallet share, utilisation, transaction volume, credit quality, collateral, capital consumption and the cost of maintaining complex service operations.'
        ],
        outcomes: [
          'Transaction flows can deepen customer relationships and generate fee income alongside lending.',
          'A broad product suite may increase relationship resilience but also creates interconnected operational, conduct, market and counterparty risks.'
        ],
        limitations: [
          'Corporate banking is not a single uniform business. Large multinational coverage, SME banking, project finance and transaction banking have distinct risk and cost profiles.',
          'Public disclosures often aggregate product revenues, limiting external reconstruction of client-level economics.'
        ],
        lessons: [
          'Assess corporate relationships on a risk-adjusted, multi-product basis while avoiding the assumption that cross-selling is automatically beneficial.',
          'Model committed liquidity, intraday exposure, collateral and concentration as part of transaction economics.',
          'Digital channels must interoperate with enterprise resource planning, treasury and payment systems while retaining strong entitlements and fraud controls.'
        ],
        sources: [
          { label: 'Basel Committee: Principles for the management of credit risk', url: 'https://www.bis.org/bcbs/publ/d595.htm', publisher: 'Bank for International Settlements', published: '2025', evidence: 'A' },
          { label: 'BIS international banking statistics', url: 'https://www.bis.org/statistics/bankstats.htm', publisher: 'Bank for International Settlements', published: 'Living statistics', evidence: 'C' }
        ]
      },
      {
        id: 'digital-only-neobank-model',
        title: 'Digital-only banks and challenger banks',
        category: 'Digital banking · Retail and SME',
        status: 'Operating model; licence and balance-sheet structures differ',
        period: 'Model analysis',
        question: 'What must a digital-only bank prove beyond app adoption to become economically sustainable?',
        context: 'Digital-only banks distribute most services through mobile and web channels. Some hold a full banking licence and their own balance sheet; others operate through partners, e-money permissions or a narrower regulated structure. These are not interchangeable legal or economic models.',
        analysis: [
          'Value proposition: convenient onboarding, transparent product journeys, lower-friction payments and often a focused customer experience.',
          'Revenue: net interest income where the institution holds loans and deposits, interchange or payment income where permitted, subscription fees, foreign-exchange margins and partner commissions.',
          'Cost structure: technology and cloud operations, customer acquisition, fraud and disputes, customer support, compliance, financial-crime controls and partner costs. Low branch cost does not mean low total cost.',
          'Funding: deposits may provide a scalable funding base for a licensed bank, while non-bank models may rely on safeguarded customer funds and partner-bank arrangements.',
          'Key sustainability tests include contribution margin by cohort, customer activity, deposit retention, cost to serve, fraud losses, credit losses and capital requirements.'
        ],
        outcomes: [
          'Digital distribution can widen reach and reduce reliance on physical branches.',
          'A digital interface alone is not a defensible business model; funding access, trust, product economics, risk controls and regulatory permissions remain decisive.'
        ],
        limitations: [
          'The term neobank is used inconsistently and does not identify a single licence type or balance-sheet model.',
          'Interchange caps, deposit-protection rules, partner pricing and customer-acquisition costs vary substantially across markets.'
        ],
        lessons: [
          'Classify the legal entity and funds flow before analysing the product or brand.',
          'Use cohort contribution economics and funding stability rather than downloads or registered users as primary sustainability indicators.',
          'Do not compare a licensed deposit-taking bank with an e-money distributor without adjusting for balance-sheet and regulatory differences.'
        ],
        sources: [
          { label: 'EBA: payment institutions and electronic money institutions', url: 'https://www.eba.europa.eu/regulation-and-policy/payment-services-and-electronic-money', publisher: 'European Banking Authority', published: 'Living regulatory materials', evidence: 'A' },
          { label: 'FCA: payment services and electronic money', url: 'https://www.fca.org.uk/firms/payment-services-regulations-e-money-regulations', publisher: 'Financial Conduct Authority', published: 'Living regulatory materials', evidence: 'A' }
        ]
      },
      {
        id: 'baas-embedded-finance-model',
        title: 'Banking-as-a-Service and embedded finance',
        category: 'Platform banking · Partner distribution',
        status: 'Commercial model; regulatory allocation is jurisdiction-specific',
        period: 'Model analysis',
        question: 'How can regulated banking capabilities be distributed through non-bank customer journeys without obscuring accountability?',
        context: 'A licensed institution provides some combination of accounts, payments, cards, safeguarding, lending or compliance infrastructure to a platform or brand that owns the customer interface. Contractual labels do not determine the actual regulatory responsibilities.',
        analysis: [
          'Value proposition: the platform embeds a financial service at the point of need; the regulated provider supplies infrastructure, permissions and control functions.',
          'Revenue: platform fees, per-account or per-transaction charges, programme management fees, interchange sharing and lending economics where the provider carries credit risk.',
          'Cost structure: integration, compliance oversight, fraud operations, customer support allocation, reconciliation, programme management, audits and third-party risk controls.',
          'Critical architecture includes clear legal-entity boundaries, customer and funds ledgers, consent, identity, transaction monitoring, complaints handling, dispute management and operational incident escalation.',
          'The bank must retain effective oversight of outsourced and distributed activities. A partner cannot contract away the bank’s regulatory obligations.'
        ],
        outcomes: [
          'The model can extend distribution and reach customer segments that do not originate from a bank’s own channels.',
          'It can also create concentrated third-party dependencies and fragmented customer accountability.'
        ],
        limitations: [
          'The regulatory perimeter differs by product, legal entity and jurisdiction.',
          'Public revenue-sharing terms and unit economics are often confidential, so generic margin assumptions are not defensible.'
        ],
        lessons: [
          'Map every customer promise, funds movement, data transfer and complaint path to the responsible legal entity.',
          'Design reconciliation, incident response, audit rights, data portability and exit arrangements before launch.',
          'Treat partner concentration and sub-outsourcing as material operational risks.'
        ],
        sources: [
          { label: 'EBA Guidelines on outsourcing arrangements', url: 'https://www.eba.europa.eu/regulation-and-policy/internal-governance/guidelines-outsourcing-arrangements', publisher: 'European Banking Authority', published: '2019', evidence: 'A' },
          { label: 'FCA: operational resilience', url: 'https://www.fca.org.uk/firms/operational-resilience', publisher: 'Financial Conduct Authority', published: 'Living regulatory materials', evidence: 'A' }
        ]
      }
    ]
  },
  {
    slug: 'digital-transformation',
    title: 'Digital Banking Transformation',
    description: 'Business-led analysis of core modernisation, APIs, cloud, data, automation and operational resilience.',
    items: [
      {
        id: 'core-banking-modernisation',
        title: 'Core banking modernisation without a big-bang assumption',
        category: 'Architecture · Operating model',
        status: 'Implementation pattern; not a claim about a named bank',
        period: 'Architecture assessment',
        question: 'How can a bank reduce legacy-system constraints while preserving service continuity and ledger integrity?',
        context: 'Core banking platforms often combine account servicing, product configuration, posting, interest calculation, limits and interfaces accumulated over long periods. Replacing them is a business transformation with significant data, process, control and organisational dependencies.',
        analysis: [
          'Begin with capability mapping and critical-function dependencies. Identify which system owns customer identity, account state, product terms, posting rules, balances, limits and regulatory reporting.',
          'A target architecture may separate channels, orchestration, domain services, product systems and the authoritative ledger. The target must preserve deterministic posting, idempotency, traceability, reconciliation and controlled reversals.',
          'Migration patterns include strangler migration, product-by-product migration, parallel run and bounded platform replacement. Each pattern shifts rather than eliminates risk.',
          'The business case should include run costs, integration costs, data remediation, dual-running, vendor exit, resilience and the cost of delayed change. Cloud or microservices adoption is not itself evidence of lower total cost.'
        ],
        outcomes: [
          'A staged approach can limit the scope of each migration event and produce evidence before additional products or customers move.',
          'Success should be measured through service availability, reconciliation breaks, processing latency, change failure rate, recovery time, cost to change and customer impact.'
        ],
        limitations: [
          'There is no universal target architecture. Scale, product complexity, regulatory requirements, existing vendor contracts and internal engineering capability change the design.',
          'A modular architecture can increase distributed-systems complexity, observability requirements and operational overhead.'
        ],
        lessons: [
          'Define the system of record for every financial state before decomposing the core.',
          'Do not migrate customer populations until rollback, reconciliation, capacity and support-channel readiness have been demonstrated.',
          'Treat data quality and process redesign as first-class workstreams, not a final migration task.'
        ],
        sources: [
          { label: 'Bank of England and FCA: operational resilience policy materials', url: 'https://www.bankofengland.co.uk/prudential-regulation/publication/2021/march/operational-resilience-impact-tolerances-for-important-business-services', publisher: 'Bank of England and Financial Conduct Authority', published: '2021', evidence: 'A' },
          { label: 'TSB enforcement findings as a migration-risk case', url: 'https://www.fca.org.uk/news/press-releases/tsb-fined-48m-operational-resilience-failings', publisher: 'FCA and PRA', published: '2022', evidence: 'A' }
        ]
      },
      {
        id: 'bank-api-open-finance',
        title: 'API architecture and open banking',
        category: 'Interoperability · Data access',
        status: 'Production use in regulated markets; implementation varies',
        period: 'Architecture and regulatory assessment',
        question: 'What turns an API catalogue into a safe, commercially useful banking capability?',
        context: 'APIs expose selected banking functions or data to authorised internal and external consumers. Open-banking regimes add consent, authentication, security, liability and standardisation requirements that differ by jurisdiction.',
        analysis: [
          'A robust design includes API lifecycle management, identity federation, strong customer authentication where required, consent records, scoped authorisation, rate limiting, monitoring, versioning and incident response.',
          'The bank must distinguish customer-permissioned data access from payment initiation and from internal service-to-service APIs. Each has different risk and control implications.',
          'Commercial value may arise from reduced integration friction, improved customer journeys, ecosystem distribution and new service propositions. API count or traffic is not a business-value measure.',
          'Operational measures should include successful completion rate, latency, availability, consent conversion, fraud and dispute rates, partner concentration and cost per supported integration.'
        ],
        outcomes: [
          'Standardised APIs can reduce bespoke integration work and improve interoperability where adoption and governance are sufficiently mature.',
          'The value depends on stable semantics, reliable identity and consent, clear liability and useful customer journeys.'
        ],
        limitations: [
          'Open-banking coverage, mandatory interfaces and liability regimes are not uniform across countries.',
          'API availability does not establish data quality, consumer benefit or sustainable commercial demand.'
        ],
        lessons: [
          'Define the customer outcome and liability model before publishing endpoints.',
          'Use conformance testing, version policy, developer support and transparent service-level reporting.',
          'Measure completed customer journeys and risk outcomes rather than API calls alone.'
        ],
        sources: [
          { label: 'UK Open Banking Standards', url: 'https://standards.openbanking.org.uk/', publisher: 'Open Banking Limited', published: 'Living standard', evidence: 'A' },
          { label: 'European Commission: revised payment services framework', url: 'https://finance.ec.europa.eu/consumer-finance-and-payments/payment-services/payment-services_en', publisher: 'European Commission', published: 'Living policy materials', evidence: 'A' }
        ]
      },
      {
        id: 'bank-cloud-adoption',
        title: 'Cloud adoption and third-party concentration',
        category: 'Infrastructure · Outsourcing · Resilience',
        status: 'Production adoption across the sector; supervisory expectations remain jurisdiction-specific',
        period: 'Risk and architecture assessment',
        question: 'How should a bank evaluate cloud economics without underestimating concentration and exit risk?',
        context: 'Banks use public, private and hybrid cloud services for infrastructure, data platforms and selected workloads. Criticality, data classification, jurisdiction, subcontracting and service concentration determine the risk profile.',
        analysis: [
          'The decision is workload-specific. Latency, data residency, resilience, encryption, key control, recovery design, portability and operational skill requirements should be assessed before selecting a deployment model.',
          'Total cost includes consumption, data egress, observability, security tooling, licences, support, resilience duplication, skills and exit preparation. Comparing cloud compute prices with legacy hardware alone is incomplete.',
          'Concentration can arise across a bank’s own workloads, the wider financial sector and common subcontractors. Multi-region deployment does not automatically provide provider independence.',
          'Exit planning needs tested data export, alternative operating capability, contractual rights, transition support and evidence that critical services can continue during provider disruption.'
        ],
        outcomes: [
          'Cloud services can improve elasticity and access to managed capabilities, but benefits depend on architecture, workload design and operating discipline.',
          'Resilience must be demonstrated through tested recovery and exit scenarios, not inferred from provider certifications.'
        ],
        limitations: [
          'Cloud architectures and supervisory regimes evolve; this guide does not prescribe a single provider or deployment topology.',
          'Provider service-level commitments do not replace the bank’s own responsibility for critical-function outcomes.'
        ],
        lessons: [
          'Maintain a service and subcontractor inventory linked to critical business services.',
          'Model correlated provider failure and concentration, not only individual availability-zone failure.',
          'Include exit and portability exercises in the initial business case and recurring assurance cycle.'
        ],
        sources: [
          { label: 'EBA Guidelines on outsourcing arrangements', url: 'https://www.eba.europa.eu/regulation-and-policy/internal-governance/guidelines-outsourcing-arrangements', publisher: 'European Banking Authority', published: '2019', evidence: 'A' },
          { label: 'FCA operational resilience', url: 'https://www.fca.org.uk/firms/operational-resilience', publisher: 'Financial Conduct Authority', published: 'Living regulatory materials', evidence: 'A' }
        ]
      },
      {
        id: 'bank-data-automation',
        title: 'Data architecture and process automation',
        category: 'Data governance · Workflow automation',
        status: 'Implementation pattern',
        period: 'Operating-model assessment',
        question: 'How can a bank automate work while preserving lineage, control ownership and decision explainability?',
        context: 'Bank processes frequently span core systems, document repositories, customer channels, risk engines and external data providers. Automation without clear data ownership can accelerate errors and weaken control evidence.',
        analysis: [
          'Define authoritative data sources, ownership, quality rules, lineage, retention, access permissions and correction workflows for every material data element.',
          'Separate deterministic workflow automation from statistical models and generative systems. Their testing, change control and failure modes are different.',
          'For high-impact decisions, retain decision inputs, policy versions, human overrides, model versions and outcome monitoring so that a decision can be reconstructed.',
          'Measure end-to-end process time, rework, exception rates, error severity, control breaks, customer outcomes and cost per completed case.'
        ],
        outcomes: [
          'Well-governed automation can reduce manual hand-offs and improve process consistency.',
          'Poor data quality or poorly designed exception handling can scale operational errors rather than remove them.'
        ],
        limitations: [
          'Automation potential depends on process standardisation, document quality, system integration and exception volume.',
          'Efficiency gains should be net of control, monitoring, remediation and ongoing maintenance costs.'
        ],
        lessons: [
          'Redesign the process before automating the existing sequence of manual tasks.',
          'Make exceptions visible and owned; do not route them into unmonitored queues.',
          'Use outcome and control metrics together when evaluating automation.'
        ],
        sources: [
          { label: 'BCBS 239: Principles for effective risk data aggregation and risk reporting', url: 'https://www.bis.org/publ/bcbs239.htm', publisher: 'Basel Committee on Banking Supervision', published: '2013', evidence: 'A' },
          { label: 'NIST AI Risk Management Framework', url: 'https://www.nist.gov/itl/ai-risk-management-framework', publisher: 'National Institute of Standards and Technology', published: '2023; maintained', evidence: 'C' }
        ]
      }
    ]
  },
  {
    slug: 'emerging-technology',
    title: 'Emerging Banking Technology Research',
    description: 'Technology assessments that distinguish live production, limited deployment, pilots, proofs of concept and research.',
    items: [
      {
        id: 'genai-banking-service',
        title: 'Generative AI in customer service and banker workflows',
        category: 'Artificial intelligence',
        status: 'Production deployments exist; use-case maturity and controls vary',
        period: 'Evidence reviewed through 2026',
        question: 'Where does generative AI create measurable banking value, and what controls are needed for customer-impacting use?',
        context: 'Banks are deploying generative AI in bounded customer-service, employee-assistance, software-development and knowledge-retrieval workflows. Public disclosures are uneven and often report adoption or productivity indicators rather than independently evaluated outcomes.',
        analysis: [
          'Suitable early use cases include retrieval over approved knowledge, agent assistance, summarisation and drafting with human review. Autonomous credit, complaints or account actions require substantially stronger governance.',
          'The risk surface includes hallucination, prompt injection, sensitive-data leakage, model drift, third-party dependency, bias, explainability and weak source provenance.',
          'A production control stack should include approved data sources, access control, retrieval traceability, redaction, output evaluation, human escalation, logging, incident handling and model-change approval.',
          'Measure task completion quality, grounded-answer rate, escalation accuracy, repeat contacts, customer harm, time saved and total cost per resolved case.'
        ],
        outcomes: [
          'DBS publicly reports deployed AI-assisted service workflows and selected operational indicators in its 2025 annual report.',
          'This demonstrates a named production use case, not universal readiness for autonomous decision-making across banking.'
        ],
        limitations: [
          'Vendor benchmarks and institution-reported productivity figures are not directly comparable.',
          'A reduction in handling time can coexist with higher repeat contacts or unresolved customer needs if quality is not measured.'
        ],
        lessons: [
          'Classify each use case by decision impact and autonomy before selecting a model.',
          'Use approved, traceable information and keep human accountability for material customer outcomes.',
          'Treat model evaluation and monitoring as ongoing operating costs.'
        ],
        sources: [
          { label: 'DBS Annual Report 2025', url: 'https://www.dbs.com/annualreports/2025/index.html', publisher: 'DBS Group', published: '2026', evidence: 'A' },
          { label: 'NIST AI Risk Management Framework', url: 'https://www.nist.gov/itl/ai-risk-management-framework', publisher: 'NIST', published: '2023; maintained', evidence: 'C' }
        ]
      },
      {
        id: 'tokenised-deposits-dlt',
        title: 'Tokenised deposits and distributed ledger settlement',
        category: 'Blockchain · Payments · Settlement',
        status: 'Pilots and limited production deployments; not a universal replacement for existing rails',
        period: 'Evidence reviewed through 2026',
        question: 'What changes when a bank deposit is represented and transferred through a programmable ledger?',
        context: 'Tokenised deposits are claims on a commercial bank represented in digital token form under a defined legal and operational framework. They are distinct from stablecoins and wholesale central-bank money, even when all are used in tokenised financial-market experiments.',
        analysis: [
          'The potential proposition includes programmable transfers, atomic settlement, improved reconciliation and integration with tokenised securities or collateral workflows.',
          'The design must specify the issuer, legal claim, redemption rights, settlement finality, ledger governance, identity model, privacy, custody, operational resilience and insolvency treatment.',
          'Interoperability is a central constraint. A token on one ledger is not automatically transferable or legally recognised on another ledger or within existing payment systems.',
          'The business case must include integration with core deposits, liquidity management, intraday funding, compliance, custody and the cost of maintaining parallel infrastructure.'
        ],
        outcomes: [
          'Institutional experiments and pilots demonstrate technical exploration and selected transaction flows.',
          'A pilot transaction does not prove scalable liquidity, legal finality across jurisdictions or broad commercial adoption.'
        ],
        limitations: [
          'Legal treatment and settlement finality depend on the instrument, governing law and system designation.',
          'Public announcements often describe project scope without publishing independently verified operating economics.'
        ],
        lessons: [
          'Start with the legal claim and settlement asset, not the token format.',
          'Distinguish commercial-bank money, central-bank money and privately issued stablecoins.',
          'Require clear redemption, liquidity, governance and recovery arrangements before treating a prototype as production infrastructure.'
        ],
        sources: [
          { label: 'BIS: Project Agorá', url: 'https://www.bis.org/about/bisih/topics/fmis/agora.htm', publisher: 'Bank for International Settlements', published: 'Project materials', evidence: 'C' },
          { label: 'BIS: tokenisation and the future of the monetary system', url: 'https://www.bis.org/publ/arpdf/ar2023e3.htm', publisher: 'Bank for International Settlements', published: '2023', evidence: 'C' }
        ]
      },
      {
        id: 'rwa-tokenisation-banking',
        title: 'Real-world asset tokenisation and bank infrastructure',
        category: 'Tokenisation · Custody · Collateral',
        status: 'Mixed maturity: live issuance in selected markets, pilots and limited distribution',
        period: 'Evidence reviewed through 2026',
        question: 'What must be true for a tokenised real-world asset to function as a legally enforceable and operationally useful financial asset?',
        context: 'Tokenisation represents rights to an asset or financial claim in digital form. The token alone does not establish ownership, enforceability, transfer restrictions, investor rights or priority in insolvency.',
        analysis: [
          'The asset lifecycle includes origination, legal structuring, eligibility, issuance, investor onboarding, transfer controls, custody, servicing, corporate actions, valuation, collateral treatment and redemption or maturity.',
          'The legal wrapper must identify the issuer, underlying asset, beneficial or legal ownership, governing law, insolvency remoteness where relevant, transfer restrictions and dispute resolution.',
          'Operational design must connect token records with authoritative registries, cash legs, identity, sanctions screening, custody and reconciliation. Orphaned on-chain records can diverge from off-chain legal rights.',
          'Bank participation may include custody, cash management, settlement, collateral services, distribution or financing. Each role has a distinct risk and revenue profile.'
        ],
        outcomes: [
          'Selected tokenised funds, securities and private-market instruments have reached issuance or limited distribution in some jurisdictions.',
          'Market-wide liquidity, secondary-market depth and cross-border legal interoperability remain uneven.'
        ],
        limitations: [
          'The label RWA covers heterogeneous legal instruments and asset classes; it is not a single regulated product category.',
          'A public blockchain transaction record does not by itself prove enforceable title to an underlying physical asset.'
        ],
        lessons: [
          'Map the legal claim and authoritative ownership record before evaluating technology.',
          'Separate issuance volume from secondary liquidity, redemption reliability and investor protection.',
          'Model custody, transfer restrictions, valuation and insolvency scenarios explicitly.'
        ],
        sources: [
          { label: 'BIS Annual Economic Report 2023, Chapter III', url: 'https://www.bis.org/publ/arpdf/ar2023e3.htm', publisher: 'Bank for International Settlements', published: '2023', evidence: 'C' },
          { label: 'IOSCO policy recommendations for crypto and digital asset markets', url: 'https://www.iosco.org/library/pubdocs/pdf/IOSCOPD747.pdf', publisher: 'International Organization of Securities Commissions', published: '2023', evidence: 'C' }
        ]
      },
      {
        id: 'instant-payments-iso20022',
        title: 'Instant payments and ISO 20022 data standards',
        category: 'Payments infrastructure',
        status: 'Production infrastructure in multiple jurisdictions',
        period: 'Infrastructure assessment',
        question: 'Why do instant payment systems require more than faster message transmission?',
        context: 'Instant-payment systems aim to make funds available rapidly, often continuously. Their design includes scheme rules, participant access, settlement arrangements, liquidity, fraud controls, dispute handling and operational resilience.',
        analysis: [
          'The end-to-end process spans initiation, authentication, screening, routing, clearing, settlement, confirmation, posting and exception handling. A fast front-end response does not guarantee final settlement.',
          'ISO 20022 provides a structured financial messaging framework. Implementation quality depends on consistent data definitions, market-practice rules, validation and interoperability, not simply adopting an XML or JSON payload.',
          'Fraud controls must operate at payment speed. Confirmation of payee, transaction monitoring, velocity controls, beneficiary risk signals and rapid dispute processes may be needed.',
          'Measure end-to-end completion time, availability, reachability, failure and return rates, fraud losses, false positives, liquidity usage and customer outcomes.'
        ],
        outcomes: [
          'Instant payment infrastructures are live in several markets, but participation rules, reachability and settlement arrangements differ.',
          'ISO 20022 can enrich structured payment data, but inconsistent implementation can preserve fragmentation.'
        ],
        limitations: [
          'Payment-system metrics are not comparable unless they use the same transaction perimeter, time definition and treatment of failed or returned payments.',
          'Scheme adoption does not by itself demonstrate universal account reachability or low fraud.'
        ],
        lessons: [
          'Assess the complete payment chain and settlement asset, not only the customer interface.',
          'Treat fraud and operational resilience as core design requirements.',
          'Publish metric definitions and data periods when comparing national payment systems.'
        ],
        sources: [
          { label: 'ISO 20022 official site', url: 'https://www.iso20022.org/', publisher: 'ISO 20022 Registration Management Group', published: 'Living standard', evidence: 'A' },
          { label: 'BIS CPMI: fast payments', url: 'https://www.bis.org/cpmi/publ/d154.htm', publisher: 'Committee on Payments and Market Infrastructures', published: '2016', evidence: 'C' }
        ]
      },
      {
        id: 'digital-identity-bank-onboarding',
        title: 'Digital identity and remote customer onboarding',
        category: 'Identity · AML · Customer experience',
        status: 'Production deployment; assurance frameworks vary by jurisdiction',
        period: 'Control and implementation assessment',
        question: 'How can remote onboarding reduce friction without weakening identity assurance or financial-crime controls?',
        context: 'Digital onboarding combines identity evidence, verification, authentication, risk assessment and account-opening decisions. The legal standard for customer due diligence and acceptable identity evidence depends on jurisdiction and customer risk.',
        analysis: [
          'A robust flow separates identity proofing, identity verification, authentication, customer due diligence and ongoing monitoring. Passing one stage does not automatically satisfy the others.',
          'Controls may include document authenticity checks, liveness, biometric comparison, authoritative data sources, device intelligence and manual review. Each introduces false acceptance, false rejection, privacy and accessibility trade-offs.',
          'Measure successful completion, abandonment, time to decision, manual-review rate, fraud loss, false rejection, demographic disparities and post-onboarding alerts.',
          'Data minimisation, retention limits, consent or other lawful basis, vendor oversight and secure deletion should be designed into the workflow.'
        ],
        outcomes: [
          'Remote onboarding can improve access and reduce manual processing where trusted identity sources and proportionate controls exist.',
          'The quality of identity evidence and exception handling is more important than the number of automated checks.'
        ],
        limitations: [
          'Identity frameworks and electronic-signature laws are jurisdiction-specific.',
          'Biometric and device signals are probabilistic and should not be treated as infallible proof.'
        ],
        lessons: [
          'Map onboarding controls to local AML, privacy and electronic-identity requirements.',
          'Provide accessible fallback routes for customers who cannot pass automated checks.',
          'Monitor fraud and exclusion outcomes together.'
        ],
        sources: [
          { label: 'FATF Guidance on Digital Identity', url: 'https://www.fatf-gafi.org/en/publications/Financialinclusionandnpoissues/Digital-identity-guidance.html', publisher: 'Financial Action Task Force', published: '2020', evidence: 'C' },
          { label: 'NIST Digital Identity Guidelines', url: 'https://pages.nist.gov/800-63-4/', publisher: 'National Institute of Standards and Technology', published: '2025', evidence: 'A' }
        ]
      }
    ]
  },
  {
    slug: 'failure-lessons',
    title: 'Banking Failure & Lessons Learned',
    description: 'Evidence-led analysis of operational breakdowns, failed programmes and governance weaknesses.',
    items: [
      {
        id: 'tsb-2018-migration-failure',
        title: 'TSB 2018: migration, supplier oversight and service continuity',
        category: 'Technology failure · Operational resilience',
        status: 'Regulatory findings established; technical attribution remains bounded by published evidence',
        period: 'April–December 2018; enforcement December 2022',
        question: 'Which governance and resilience controls failed around a critical banking migration?',
        context: 'TSB’s April 2018 migration moved customer and corporate services to a new platform. The FCA and PRA later found failures in programme organisation, control and management of outsourcing risks. TSB also published its own account of technical issues and its disagreement with parts of the independent review.',
        analysis: [
          'Confirmed regulatory findings: inadequate organisation and control of the migration programme and inadequate management of operational risks arising from critical outsourcing arrangements.',
          'Bank-published technical account: inconsistent configuration between two data centres, coding and capacity issues, and a surge in customer enquiries that exceeded contingency capacity. These details are attributed to TSB and should not be presented as the regulator’s complete causal finding.',
          'The incident exposed a dependency chain between technology, branch operations, telephony, online services, customer support and supplier governance. Failure in one critical service increased load on the others.',
          'The supervisory lesson is that resilience assurance must cover the service outcome and its dependencies, including the bank’s ability to challenge suppliers and independently verify readiness.'
        ],
        outcomes: [
          'Combined FCA and PRA penalty: £48.65 million.',
          'Customer redress reported by the regulators: £32.7 million.',
          'The regulators reported disruption across all branches and a significant proportion of 5.2 million customers, with some issues persisting until December 2018.'
        ],
        limitations: [
          'No single root cause should be inferred from the public summary. The incident involved technical, organisational, supplier and capacity dimensions.',
          'The bank’s account and regulator’s enforcement findings have different purposes and evidentiary status.',
          'This case is not a basis for estimating the failure probability of all core migrations.'
        ],
        lessons: [
          'Use independent go/no-go assurance and challenge supplier readiness evidence.',
          'Test data-centre and environment parity, production-like load, failover, rollback and customer-support capacity.',
          'Define impact tolerances for critical services and verify that fallback channels can absorb displaced demand.',
          'Escalate unresolved high-severity defects to accountable executives and the board before migration.'
        ],
        sources: [
          { label: 'FCA and PRA enforcement announcement', url: 'https://www.fca.org.uk/news/press-releases/tsb-fined-48m-operational-resilience-failings', publisher: 'FCA and PRA', published: '2022-12-20', evidence: 'A' },
          { label: 'PRA action against former CIO', url: 'https://www.bankofengland.co.uk/news/2023/april/pra-fines-former-cio-of-tsb-bank-plc-for-breach-of-pra-senior-manager-conduct-rules', publisher: 'PRA', published: '2023-04-13', evidence: 'A' },
          { label: 'TSB Board statement on independent review', url: 'https://www.tsb.co.uk/news-releases/slaughter-and-may.html', publisher: 'TSB', published: '2019-11-19', evidence: 'A' }
        ]
      }
    ]
  },
  {
    slug: 'benchmarking',
    title: 'Banking Benchmarking',
    description: 'A defensible comparison method with explicit metric definitions, reporting periods and comparability limits.',
    items: [
      {
        id: 'bank-benchmarking-method',
        title: 'A methodology for comparing banks without arbitrary league tables',
        category: 'Comparative banking analysis',
        status: 'Methodology specification; no composite ranking published',
        period: 'Method version 1.0 · 2026-12',
        question: 'What minimum conditions must be met before comparing institutions or countries?',
        context: 'Banks differ by business model, accounting perimeter, legal structure, geography, reporting currency and regulatory regime. A single composite score can conceal these differences and create false precision.',
        analysis: [
          'Define the comparison question first: profitability, resilience, access, efficiency, customer experience or technology capability are different constructs.',
          'For each metric record numerator, denominator, unit, reporting period, consolidation perimeter, currency treatment, source, restatement policy and missing-data treatment.',
          'Use peer groups with comparable business models and scale. Separate universal banks, retail banks, investment banks, cooperative institutions and digital-only banks where the data supports the distinction.',
          'Normalise only when the economic meaning is preserved. For example, cost-to-income ratios require consistent treatment of income and operating costs; they should not be mixed with cost per customer without a separate analytical rationale.',
          'Do not aggregate qualitative maturity judgements into a numerical score unless dimensions, weights, evidence rules, inter-rater process and sensitivity analysis are published.'
        ],
        outcomes: [
          'The initial platform will publish indicator definitions and source links before attempting any cross-bank league table.',
          'Where data is incomplete or definitions differ, comparisons should remain descriptive and explicitly qualified.'
        ],
        limitations: [
          'Public bank disclosures may not provide identical segment or channel data.',
          'Cross-country regulatory and accounting differences can remain material even after normalisation.',
          'Qualitative assessments contain judgement and should be labelled as such.'
        ],
        lessons: [
          'Never rank banks on an undocumented composite index.',
          'Show source period and denominator beside every comparative number.',
          'Report missingness and sensitivity, not only the final chart.'
        ],
        sources: [
          { label: 'IMF Financial Soundness Indicators Compilation Guide', url: 'https://www.imf.org/external/pubs/ft/fsi/guide/2019/pdf/2019-fsi-guide.pdf', publisher: 'International Monetary Fund', published: '2019', evidence: 'C' },
          { label: 'World Bank Global Financial Development Database', url: 'https://www.worldbank.org/en/publication/gfdr/data/global-financial-development-database', publisher: 'World Bank', published: 'Dataset documentation', evidence: 'C' },
          { label: 'BIS statistics', url: 'https://www.bis.org/statistics/', publisher: 'Bank for International Settlements', published: 'Living statistics', evidence: 'C' }
        ]
      }
    ]
  },
  {
    slug: 'country-profiles',
    title: 'Country Banking Analysis',
    description: 'Jurisdiction-specific profiles of institutions, regulation and payment infrastructure, with primary-source entry points.',
    items: [
      {
        id: 'united-kingdom-banking-system',
        title: 'United Kingdom',
        category: 'Country profile · Advanced financial centre',
        status: 'Initial profile; regulatory and payment-source links provided',
        period: 'Institutional framework checked 2026-12; individual source pages may update',
        question: 'How is the UK banking system organised and which institutions shape prudential supervision, conduct and payment infrastructure?',
        context: 'The UK has a central bank, a prudential supervisor, a conduct regulator and multiple payment-system operators. The Bank of England is responsible for monetary and financial stability; the PRA supervises the safety and soundness of banks and certain other firms; the FCA regulates conduct and relevant market activity.',
        analysis: [
          'Core institutional map: Bank of England and Financial Policy Committee for central-bank and macroprudential functions; PRA for prudential supervision; FCA for conduct and consumer-market regulation.',
          'Payment infrastructure includes CHAPS, Faster Payments, Bacs and card schemes. These systems have different settlement, access, operating-hour and use-case characteristics.',
          'Open banking has a formal standards and ecosystem structure. Its scope and commercial evolution should be analysed separately from the general payments and prudential frameworks.',
          'Research priorities include operational resilience, wholesale and retail payment modernisation, deposit competition, fintech supervision, digital identity and the UK’s evolving open-finance agenda.'
        ],
        outcomes: [
          'The profile identifies primary institutional sources rather than assigning a synthetic digital-banking maturity score.',
          'A full country comparison requires a common reporting period and harmonised indicators.'
        ],
        limitations: [
          'This is a structured entry profile, not a complete legal opinion or exhaustive map of every UK banking licence and payment scheme.',
          'Regulatory and scheme rules change; users should consult the linked current source documents before relying on a requirement.'
        ],
        lessons: [
          'Separate prudential supervision, conduct regulation, monetary policy and payment-system oversight in country comparisons.',
          'Compare payment systems by settlement model, availability, reachability and transaction perimeter.',
          'Use primary regulator and operator publications for current legal and operational requirements.'
        ],
        sources: [
          { label: 'Bank of England', url: 'https://www.bankofengland.co.uk/', publisher: 'Bank of England', published: 'Official portal', evidence: 'A' },
          { label: 'Prudential Regulation Authority', url: 'https://www.bankofengland.co.uk/prudential-regulation', publisher: 'Bank of England / PRA', published: 'Official portal', evidence: 'A' },
          { label: 'Financial Conduct Authority', url: 'https://www.fca.org.uk/', publisher: 'FCA', published: 'Official portal', evidence: 'A' },
          { label: 'Pay.UK payment systems', url: 'https://www.wearepay.uk/what-we-do/payment-systems/', publisher: 'Pay.UK', published: 'Official portal', evidence: 'A' }
        ]
      },
      {
        id: 'singapore-banking-system',
        title: 'Singapore',
        category: 'Country profile · International financial centre',
        status: 'Initial profile; primary institutional sources provided',
        period: 'Institutional framework checked 2026-12',
        question: 'How does Singapore combine integrated financial supervision with national payment infrastructure and a cross-border financial-centre strategy?',
        context: 'The Monetary Authority of Singapore (MAS) is the central bank and integrated financial regulator. The banking sector serves domestic customers and a substantial regional and international financial-services market.',
        analysis: [
          'MAS combines monetary, financial-stability, prudential and conduct responsibilities within an integrated institutional structure.',
          'The domestic payment ecosystem includes FAST for near-real-time transfers and PayNow as a proxy-based payment service. The exact participant and transaction scope should be checked against current operator rules.',
          'Singapore’s financial-technology agenda includes digital banking licences, payment services regulation, cross-border payment connectivity and institutional digital-asset experimentation.',
          'Research priorities include digital-bank economics, regional transaction banking, cross-border interoperability, tokenised financial assets and technology-risk supervision.'
        ],
        outcomes: [
          'The profile maps the main regulator and payment infrastructure but does not assign a maturity score.',
          'FAST and PayNow should be analysed as distinct but related parts of the domestic payments ecosystem.'
        ],
        limitations: [
          'The presence of a digital-bank licence framework does not establish that all licensees have reached sustainable profitability.',
          'Cross-border initiatives may be pilots, bilateral arrangements or live services; each needs a separate status check.'
        ],
        lessons: [
          'Distinguish the regulator’s policy objectives from the commercial performance of individual banks.',
          'Track domestic payment rails and cross-border linkages separately.',
          'For digital-bank analysis, examine licence conditions, funding access, customer acquisition and risk-adjusted economics.'
        ],
        sources: [
          { label: 'Monetary Authority of Singapore', url: 'https://www.mas.gov.sg/', publisher: 'MAS', published: 'Official portal', evidence: 'A' },
          { label: 'MAS Financial Institutions Directory', url: 'https://eservices.mas.gov.sg/fid', publisher: 'MAS', published: 'Official register', evidence: 'A' },
          { label: 'Association of Banks in Singapore: FAST', url: 'https://www.abs.org.sg/consumer-banking/fast', publisher: 'Association of Banks in Singapore', published: 'Official scheme information', evidence: 'A' },
          { label: 'PayNow', url: 'https://www.abs.org.sg/consumer-banking/paynow', publisher: 'Association of Banks in Singapore', published: 'Official scheme information', evidence: 'A' }
        ]
      },
      {
        id: 'spain-banking-system',
        title: 'Spain',
        category: 'Country profile · Euro-area banking system',
        status: 'Initial profile; primary institutional sources provided',
        period: 'Institutional framework checked 2026-12',
        question: 'How does Spain’s banking system operate within the euro-area supervisory and payment framework?',
        context: 'Spain is part of the euro area and the EU banking union. The European Central Bank directly supervises significant institutions under the Single Supervisory Mechanism, while Banco de España participates in supervision and performs national central-bank functions.',
        analysis: [
          'The institutional framework combines ECB-level euro-area supervision, Banco de España’s national responsibilities and EU-wide prudential and conduct rules.',
          'Payment infrastructure includes access to Eurosystem settlement services and SEPA payment schemes. Instant euro payments are shaped by EU regulation and scheme-level implementation.',
          'Domestic banks operate across retail, corporate, international and digital channels. Group-level metrics must be separated from Spain-only results when assessing market structure.',
          'Research priorities include banking consolidation, digital distribution, instant payments, SME finance, consumer protection and the interaction between national institutions and EU regulation.'
        ],
        outcomes: [
          'The profile establishes the euro-area regulatory context and identifies primary supervisory sources.',
          'No country ranking is published because comparable, harmonised indicators have not yet been assembled.'
        ],
        limitations: [
          'The ECB’s direct supervisory perimeter covers significant institutions; other institutions are supervised through the national framework within the SSM.',
          'Group reporting for international banks may not isolate Spanish activity.'
        ],
        lessons: [
          'Do not treat Spain as a stand-alone monetary jurisdiction; euro-area policy and EU rules materially shape the system.',
          'Distinguish consolidated bank-group metrics from domestic-market metrics.',
          'Use ECB, Banco de España and EBA materials for supervisory and statistical definitions.'
        ],
        sources: [
          { label: 'Banco de España', url: 'https://www.bde.es/wbe/en/', publisher: 'Banco de España', published: 'Official portal', evidence: 'A' },
          { label: 'ECB Banking Supervision', url: 'https://www.bankingsupervision.europa.eu/', publisher: 'European Central Bank', published: 'Official portal', evidence: 'A' },
          { label: 'European Banking Authority', url: 'https://www.eba.europa.eu/', publisher: 'EBA', published: 'Official portal', evidence: 'A' },
          { label: 'European Central Bank Data Portal', url: 'https://data.ecb.europa.eu/', publisher: 'ECB', published: 'Official data portal', evidence: 'A' }
        ]
      }
    ]
  },
  {
    slug: 'practice-guides',
    title: 'Banking Practice Guides',
    description: 'Practical workflows for understanding banking decisions, controls and technology investments.',
    items: [
      {
        id: 'corporate-credit-assessment-guide',
        title: 'How a bank evaluates a corporate credit request',
        category: 'Credit risk · Corporate banking',
        status: 'Educational workflow; not a bank-specific credit policy',
        period: 'Practice guide · Version 1.0',
        question: 'What evidence and analysis commonly support a corporate lending decision?',
        context: 'A corporate credit assessment evaluates the borrower’s capacity and willingness to repay, the structure and purpose of the facility, the source of repayment, the downside case and the bank’s risk appetite. Actual approval processes differ by institution and jurisdiction.',
        analysis: [
          'Understand the borrower, ownership, group structure, sector, facility purpose, amount, tenor, currency, repayment profile and proposed security.',
          'Analyse historical financial statements and cash conversion. Reconcile EBITDA, operating cash flow, working-capital movements, capital expenditure, debt service and contingent liabilities rather than relying on one earnings metric.',
          'Build a base case and downside case. Test revenue, margins, working capital, interest rates, foreign exchange and refinancing assumptions.',
          'Assess leverage, interest coverage, debt-service capacity, liquidity headroom, covenant structure, collateral enforceability and guarantor support.',
          'Review management quality, governance, legal and regulatory exposure, environmental and social risks where relevant, sanctions and financial-crime controls.',
          'Structure the facility with appropriate tenor, amortisation, covenants, reporting requirements, collateral and monitoring triggers.'
        ],
        outcomes: [
          'A credit memorandum should make the repayment source, key risks, mitigants, downside sensitivity and residual risk explicit.',
          'Approval is a risk decision within delegated authority, not a mechanical output of a ratio or credit score.'
        ],
        limitations: [
          'The guide is educational and does not reproduce a specific bank’s underwriting policy.',
          'Accounting standards, collateral law, insolvency regimes and prudential requirements differ across jurisdictions.'
        ],
        lessons: [
          'Cash generation and debt-service capacity matter more than accounting profit in isolation.',
          'Security is a secondary repayment source and should not replace analysis of primary cash flow.',
          'Document assumptions, exceptions and monitoring responsibilities.'
        ],
        sources: [
          { label: 'Basel Committee: Principles for the management of credit risk', url: 'https://www.bis.org/bcbs/publ/d595.htm', publisher: 'BCBS', published: '2025', evidence: 'A' },
          { label: 'IFRS Accounting Standards', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ifrs-9-financial-instruments/', publisher: 'IFRS Foundation', published: 'Standard materials', evidence: 'A' }
        ]
      },
      {
        id: 'bank-liquidity-management-guide',
        title: 'How banks manage liquidity risk',
        category: 'Treasury · ALM · Prudential risk',
        status: 'Educational workflow based on public supervisory frameworks',
        period: 'Practice guide · Version 1.0',
        question: 'How does a bank assess whether it can meet obligations under normal and stressed conditions?',
        context: 'Liquidity risk is the risk that a bank cannot meet expected and unexpected cash flows and collateral needs without unacceptable losses. It is distinct from solvency, although liquidity stress can become a solvency problem.',
        analysis: [
          'Map contractual and behavioural cash flows across assets, liabilities, commitments, collateral and off-balance-sheet exposures.',
          'Segment funding by product, counterparty, currency, maturity, concentration and behavioural stability. Do not assume all deposits are equally stable.',
          'Forecast intraday and short-term liquidity as well as structural funding needs. Include payment-system obligations and collateral calls.',
          'Run institution-specific and market-wide stress scenarios, including deposit outflows, wholesale-market closure, rating triggers, collateral haircuts and operational disruption.',
          'Identify available unencumbered liquid assets, operational monetisation constraints, central-bank facility eligibility and currency mismatches.',
          'Maintain a contingency funding plan with clear triggers, decision rights, communications and tested execution steps.'
        ],
        outcomes: [
          'A sound liquidity framework links daily cash management, stress testing, funding strategy, asset encumbrance and board risk appetite.',
          'Regulatory ratios are important but do not replace granular cash-flow forecasting and contingency planning.'
        ],
        limitations: [
          'LCR and NSFR rules have jurisdiction-specific implementation and reporting details.',
          'Behavioural assumptions can change rapidly during stress and should be challenged through sensitivity analysis.'
        ],
        lessons: [
          'Liquidity is time-, currency- and entity-specific; consolidated surplus may not be transferable when needed.',
          'Test the operational ability to monetise liquid assets, not only their accounting classification.',
          'Keep early-warning indicators linked to executable actions.'
        ],
        sources: [
          { label: 'Basel Framework: liquidity coverage ratio', url: 'https://www.bis.org/basel_framework/chapter/LCR/10.htm', publisher: 'BCBS', published: 'Living framework', evidence: 'A' },
          { label: 'BCBS Principles for Sound Liquidity Risk Management', url: 'https://www.bis.org/publ/bcbs144.htm', publisher: 'BCBS', published: '2008', evidence: 'A' }
        ]
      },
      {
        id: 'bank-ai-investment-assessment-guide',
        title: 'How a bank should evaluate an AI investment',
        category: 'Technology strategy · Model risk',
        status: 'Educational decision framework',
        period: 'Practice guide · Version 1.0',
        question: 'How can a bank distinguish a technology demonstration from an investment that produces controlled business value?',
        context: 'AI proposals often begin with a compelling demonstration but lack a defined baseline, operating owner, risk assessment or sustainable cost model. Investment evaluation should cover the full lifecycle rather than model performance alone.',
        analysis: [
          'Define the business problem, affected customer or employee journey, decision rights and measurable baseline before selecting a model.',
          'Compare build, buy and partner options. Include data preparation, licences, inference, integration, security, human review, monitoring, retraining, audit and exit costs.',
          'Classify the use case by materiality and autonomy. Credit, AML, fraud, complaints and customer eligibility require controls proportionate to the potential harm.',
          'Test accuracy and robustness on representative data, including edge cases, drift, bias, prompt injection and adversarial behaviour where relevant.',
          'Design human escalation, override, appeal, traceability, record retention, incident response and vendor oversight.',
          'Set a controlled pilot with pre-agreed success and stop criteria. Scale only after independent validation and operational ownership are established.'
        ],
        outcomes: [
          'A defensible investment case includes expected benefits, total cost of ownership, risk-adjusted value, control costs and measurable acceptance criteria.',
          'A pilot is evidence of experimentation, not proof of production readiness or sustained economic return.'
        ],
        limitations: [
          'The appropriate validation method depends on the model, use case, jurisdiction and customer impact.',
          'The framework is educational and does not replace local supervisory rules or institution-specific model-risk policy.'
        ],
        lessons: [
          'Do not approve an AI investment on a demo or vendor benchmark alone.',
          'Measure customer and control outcomes alongside productivity.',
          'Assign an accountable business owner and a model-risk owner before production use.'
        ],
        sources: [
          { label: 'NIST AI Risk Management Framework', url: 'https://www.nist.gov/itl/ai-risk-management-framework', publisher: 'NIST', published: '2023; maintained', evidence: 'C' },
          { label: 'Federal Reserve SR 11-7: model risk management', url: 'https://www.federalreserve.gov/supervisionreg/srletters/sr1107.htm', publisher: 'Board of Governors of the Federal Reserve System', published: '2011', evidence: 'A' }
        ]
      }
    ]
  }
];
export const researchSections: ResearchSection[] = rawResearchSections.map((section) => ({
  ...section,
  items: section.items.map((item) => ({
    author: 'Awesome Banking Research Desk',
    publicationDate: '2026-12-08',
    lastUpdated: '2026-12-08',
    geographicScope: section.slug === 'country-profiles' ? item.title : section.slug === 'failure-lessons' ? 'United Kingdom' : 'Cross-jurisdictional; local applicability must be assessed',
    methodology: 'Qualitative synthesis of cited primary and institutional sources; no causal inference unless explicitly documented.',
    reviewStatus: 'Editorially curated; not peer-reviewed',
    ...item,
  })),
}));

export const researchNavigation = [
  { slug: 'case-studies', short: 'Case studies', title: 'Global Banking Case Studies' },
  { slug: 'business-models', short: 'Business models', title: 'Banking Business Models' },
  { slug: 'digital-transformation', short: 'Digital transformation', title: 'Digital Banking Transformation' },
  { slug: 'emerging-technology', short: 'Emerging technology', title: 'Emerging Banking Technology Research' },
  { slug: 'failure-lessons', short: 'Failure & lessons', title: 'Banking Failure & Lessons Learned' },
  { slug: 'benchmarking', short: 'Benchmarking', title: 'Banking Benchmarking' },
  { slug: 'country-profiles', short: 'Country profiles', title: 'Country Banking Analysis' },
  { slug: 'practice-guides', short: 'Practice guides', title: 'Banking Practice Guides' }
] as const;
