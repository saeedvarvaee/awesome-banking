# Banking Technology and Software

## Scope and editorial method

This handbook maps the technology stack used by banks, payment institutions, financial market infrastructures, fintech companies and technology suppliers. Banking technology is not synonymous with core banking. A production bank is a portfolio of transaction-processing systems, customer channels, accounting and control platforms, integration services, data infrastructure, security systems and operational tooling.

This is a discovery and learning directory, not a vendor endorsement, certification, product ranking or legal interpretation. Product names, ownership, cloud regions, licensing, availability and support lifecycles change. Verify the exact product, release, official documentation, local regulatory permissions and implementation references before procurement.

## 1. Banking reference architecture

A bank's technology landscape can be organised into eight logical planes:

1. **Experience:** mobile and web banking, branch and teller, ATM, contact centre, corporate portal, agent banking and relationship-manager desktop.
2. **Identity and access:** customer and workforce identity, authentication, authorisation, consent, device trust, fraud signals and privileged access.
3. **Business capabilities:** customer/party, product catalogue, accounts, deposits, lending, cards, payments, trade finance, treasury, wealth and servicing.
4. **Transaction and accounting:** transaction orchestration, limits, posting rules, sub-ledgers, general ledger, settlement, reconciliation and financial close.
5. **Integration:** APIs, event streams, message brokers, file exchange, service orchestration, partner connectivity and standards translation.
6. **Data and intelligence:** operational stores, data warehouse, lakehouse, master data, metadata, lineage, analytics, AI and regulatory reporting.
7. **Control:** risk, compliance, AML, sanctions, fraud, audit, model governance, cyber controls, resilience and supervisory reporting.
8. **Technology foundation:** compute, storage, network, cloud, mainframe, containers, secrets, cryptographic services, observability, backup and recovery.

These are logical boundaries, not necessarily separate applications. A suite may implement several capabilities. A microservice architecture may split one capability into many deployable units. Quality depends on clear ownership, contracts, failure handling and controls, not on the number of services or vendors.

### Critical distinctions

- **Core banking system:** implements bank products and account servicing, commonly deposits, loans, customer/account records, interest, fees and posting interfaces. Product scope varies.
- **Ledger:** records financial obligations and movements. It may be a core module, sub-ledger or separate service. A payment-status database is not automatically an accounting ledger.
- **Payment hub:** orchestrates initiation, validation, screening, routing, clearing/settlement connectivity, repair and reconciliation.
- **Digital banking platform:** delivers customer and staff journeys. It should not become an alternative source of truth for balances or posting.
- **Data warehouse/lakehouse:** supports analysis and AI. Analytical copies must not be confused with authoritative real-time balances.
- **Integration middleware:** translates and routes requests/events. It should not hide business ownership or become an ungoverned shadow core.

## 2. Core banking and account-processing platforms

Typical functions include party/customer master, account opening, product configuration, deposits, loans, pricing, interest accrual, fees, repayment schedules, collateral, limits, statements, collections, accounting entries, end-of-day and multi-entity operations.

### Global and enterprise platforms
- [Temenos Core](https://www.temenos.com/products/core-banking/)
- [Oracle Financial Services / FLEXCUBE](https://www.oracle.com/financial-services/)
- [Infosys Finacle](https://www.edgeverve.com/finacle/)
- [TCS BaNCS](https://www.tcs.com/what-we-do/products-platforms/tcs-bancs)
- [FIS](https://www.fisglobal.com/)
- [Fiserv](https://www.fiserv.com/)
- [Finastra](https://www.finastra.com/) — verify product ownership, divestitures and roadmap at procurement time.
- [SBS](https://www.sbs-software.com/)
- [Intellect Design Arena](https://www.intellectdesign.com/)
- [SAP Fioneer](https://www.sapfioneer.com/)
- [Avaloq](https://www.avaloq.com/) — private banking and wealth.
- [ERI](https://www.eribancaire.com/) — OLYMPIC Banking System.
- [Profile Software](https://www.profilesw.com/)
- [Tietoevry Banking](https://www.tietoevry.com/en/banking/)

### Cloud-native, composable and API-first platforms
- [Thought Machine](https://www.thoughtmachine.net/) — Vault Core.
- [10x Banking](https://www.10xbanking.com/)
- [Mambu](https://mambu.com/)
- [Tuum](https://tuum.com/)
- [Skaleet](https://skaleet.com/)
- [Ohpen](https://www.ohpen.com/)
- [Finxact](https://www.fiserv.com/) — within the Fiserv portfolio.
- [Nymbus](https://nymbus.com/)
- [SDK.finance](https://sdk.finance/)
- [Fimple](https://fimple.co.uk/)

### Regional and specialist platforms
- [Jack Henry](https://www.jackhenry.com/) and [Q2](https://www.q2.com/) — US community banking and digital banking.
- [Nucleus Software](https://www.nucleussoftware.com/) — lending and transaction banking.
- [Silverlake Axis](https://www.silverlakeaxis.com/)
- [Yusys Technologies](https://www.yusys.com.cn/) and [Sunline](https://www.sunline.com/)
- [Bantotal](https://www.bantotal.com/)
- [Comarch Finance](https://www.comarch.com/finance/)
- [Azentio](https://www.azentio.com/)
- [Path Solutions](https://www.path-solutions.com/) — Islamic banking technology.
- [ICSFS](https://www.icsfs.com/)
- [CR2](https://www.cr2.com/) — digital banking and card/payment technology.

Do not compare these vendors as interchangeable products. Compare exact product, release, module coverage, target segment, deployment, jurisdiction, accounting behaviour, integration model, local implementation capacity, references and exit options. A digital engagement layer is not a core replacement. A lending platform is not a general ledger.

## 3. Digital channels, engagement and CRM

Digital banking serves mobile/web customers, business users, branch staff, contact-centre agents and relationship managers. Capabilities include onboarding, authentication, account views, transfers, bill payments, cards, personal finance management, alerts, service requests, complaints, document exchange, customer communications and consent.

Platforms:
- [Backbase](https://www.backbase.com/) — engagement banking and digital journeys.
- [Q2](https://www.q2.com/) and [Alkami](https://www.alkami.com/) — digital banking.
- [CR2](https://www.cr2.com/) — digital banking and card services.
- [Temenos Digital](https://www.temenos.com/), [Oracle Banking Digital Experience](https://www.oracle.com/financial-services/banking/digital-experience/) and [Finacle Digital Engagement](https://www.edgeverve.com/finacle/).
- [nCino](https://www.ncino.com/) — cloud banking and commercial lending workflows.
- [Salesforce Financial Services Cloud](https://www.salesforce.com/financial-services/) and [Microsoft Dynamics 365](https://www.microsoft.com/en-us/dynamics-365/) — CRM and relationship management.

Controls include accessibility, step-up authentication, session protection, consent evidence, transaction confirmation, device binding, fraud friction, secure messaging, complaint traceability, channel consistency and graceful degradation during core outages.

## 4. Payments, cards and financial-market connectivity

Payment technology covers initiation, validation, authentication, screening, routing, clearing, settlement, exception handling, reconciliation, returns, investigations and liquidity. Distinguish customer instruction, payment order, interbank message, clearing result, settlement event and final accounting posting.

### Payment hubs and orchestration
[SWIFT](https://www.swift.com/), [ACI Worldwide](https://www.aciworldwide.com/), [Volante Technologies](https://www.volantetech.com/), [Form3](https://www.form3.tech/), [Bottomline](https://www.bottomline.com/), [Finastra](https://www.finastra.com/), [FIS](https://www.fisglobal.com/), [Fiserv](https://www.fiserv.com/), [Moov](https://moov.io/), [Modern Treasury](https://www.moderntreasury.com/) and [Currencycloud](https://www.currencycloud.com/).

### Cards and processing
[Marqeta](https://www.marqeta.com/), [Thredd](https://www.thredd.com/), [Paymentology](https://paymentology.com/), [i2c](https://www.i2cinc.com/), [Enfuce](https://enfuce.com/), [Adyen](https://www.adyen.com/), [Worldline](https://worldline.com/), [Nexi](https://www.nexigroup.com/) and [Global Payments](https://www.globalpayments.com/).

### Standards and schemes
[ISO 20022](https://www.iso20022.org/), [SWIFT Standards](https://www.swift.com/standards), [EMVCo](https://www.emvco.com/), [PCI Security Standards Council](https://www.pcisecuritystandards.org/), [European Payments Council](https://www.europeanpaymentscouncil.eu/), [Nacha](https://www.nacha.org/) and [BIS CPMI](https://www.bis.org/committees/cpmi/overview).

ISO 20022 is a message standard, not a payment network or guarantee of interoperability by itself. Banks still need implementation guidelines, market-practice alignment, data mapping, validation, exception handling and counterparty testing. ISO 8583 remains relevant to card transaction messaging in many environments.

## 5. Lending, credit and collections

A lending architecture spans lead capture, application, identity and consent, document intake, bureau and bank-statement data, affordability, underwriting, pricing, approval authority, offer generation, collateral, disbursement, servicing, repayment, delinquency, collections, restructuring, write-off and recovery.

Platforms include [nCino](https://www.ncino.com/), [Provenir](https://www.provenir.com/), [Finastra](https://www.finastra.com/), [Temenos](https://www.temenos.com/), [Nucleus Software](https://www.nucleussoftware.com/), [TurnKey Lender](https://www.turnkey-lender.com/), [FICO](https://www.fico.com/), [Newgen](https://newgensoft.com/) and [FintechOS](https://www.fintechos.com/). Credit data providers include [Experian](https://www.experian.com/), [Equifax](https://www.equifax.com/) and [TransUnion](https://www.transunion.com/).

Design questions: explainability and reason codes, adverse-action rules where applicable, model monitoring, affordability, data permission, collateral valuation, IFRS 9/CECL feeds, collections conduct, hardship workflows and audit trail.

## 6. Treasury, ALM, markets, finance and risk

Treasury systems support cash positioning, liquidity forecasting, funding, FX, money markets, securities, derivatives, collateral, nostro reconciliation, intraday liquidity and regulatory liquidity metrics. ALM systems model interest-rate risk in the banking book, deposit behaviour, repricing gaps, optionality, basis risk, earnings sensitivity and economic value.

Platforms: [Kyriba](https://www.kyriba.com/), [FIS](https://www.fisglobal.com/), [ION](https://iongroup.com/), [Murex](https://www.murex.com/), [Nasdaq Calypso](https://www.nasdaq.com/solutions/financial-technology/calypso), [Numerix](https://www.numerix.com/), [Moody's](https://www.moodys.com/), [SAS](https://www.sas.com/en_us/industry/banking.html), [Wolters Kluwer](https://www.wolterskluwer.com/), [Regnology](https://www.regnology.net/), [QRM](https://www.qrm.com/) and [Oracle Financial Services](https://www.oracle.com/financial-services/).

## 7. AML, KYC, fraud, identity and compliance

Financial crime systems combine identity resolution, customer due diligence, beneficial ownership, sanctions and PEP screening, adverse media, transaction monitoring, behavioural analytics, device intelligence, fraud scoring, case management, investigation, suspicious activity reporting and audit evidence.

Platforms include [NICE Actimize](https://www.niceactimize.com/), [Feedzai](https://www.feedzai.com/), [Nasdaq Verafin](https://www.nasdaq.com/solutions/financial-crime-management), [ComplyAdvantage](https://complyadvantage.com/), [LSEG World-Check](https://www.lseg.com/en/risk-intelligence/screening-solutions/world-check), [LexisNexis Risk Solutions](https://risk.lexisnexis.com/), [Fenergo](https://www.fenergo.com/), [Quantexa](https://www.quantexa.com/), [Hawk](https://hawk.ai/), [Salv](https://salv.com/), [Onfido](https://onfido.com/), [Jumio](https://www.jumio.com/) and [Sumsub](https://sumsub.com/).

Measure detection quality, false positives, missed events, alert ageing, case conversion, investigation time, data coverage, explainability, sanctions-list update latency and audit completeness. Vendor claims about AI accuracy are not a substitute for institution-specific validation.

## 8. Data architecture, databases and analytics

### Data stores
- Relational: [PostgreSQL](https://www.postgresql.org/), [Oracle Database](https://www.oracle.com/database/), [Microsoft SQL Server](https://www.microsoft.com/en-us/sql-server), [MySQL](https://www.mysql.com/), [MariaDB](https://mariadb.org/) and [IBM Db2](https://www.ibm.com/products/db2).
- Distributed/NoSQL: [MongoDB](https://www.mongodb.com/), [CockroachDB](https://www.cockroachlabs.com/), [YugabyteDB](https://www.yugabyte.com/), [Redis](https://redis.io/) and [Apache Cassandra](https://cassandra.apache.org/).
- Analytical: [ClickHouse](https://clickhouse.com/), [Snowflake](https://www.snowflake.com/), [Databricks](https://www.databricks.com/), [BigQuery](https://cloud.google.com/bigquery), [Amazon Redshift](https://aws.amazon.com/redshift/), [Microsoft Fabric](https://www.microsoft.com/en-us/microsoft-fabric) and [Teradata](https://www.teradata.com/).

### Streaming, ingestion and transformation
[Apache Kafka](https://kafka.apache.org/), [Apache Pulsar](https://pulsar.apache.org/), [Redpanda](https://redpanda.com/), [RabbitMQ](https://www.rabbitmq.com/), [Apache Flink](https://flink.apache.org/), [Apache Spark](https://spark.apache.org/), [Debezium](https://debezium.io/), [Airbyte](https://airbyte.com/), [Fivetran](https://www.fivetran.com/), [dbt](https://www.getdbt.com/), [Airflow](https://airflow.apache.org/) and [Dagster](https://dagster.io/).

### BI, governance and quality
[Power BI](https://powerbi.microsoft.com/), [Tableau](https://www.tableau.com/), [Looker](https://cloud.google.com/looker), [Apache Superset](https://superset.apache.org/), [Metabase](https://www.metabase.com/), [Great Expectations](https://greatexpectations.io/), [Soda](https://www.soda.io/), [OpenMetadata](https://open-metadata.org/) and [DataHub](https://datahubproject.io/).

Define data domains, owners, canonical identifiers, master data, metadata, lineage, quality rules, retention, privacy, access policy, encryption, residency and reconciliation with source systems. BCBS 239 is relevant to risk-data aggregation and reporting in systemically important banking groups.

## 9. Cloud, infrastructure and platform engineering

### Cloud providers
[AWS Financial Services](https://aws.amazon.com/financial-services/), [Microsoft Cloud for Financial Services](https://www.microsoft.com/en-us/industry/financial-services), [Google Cloud Financial Services](https://cloud.google.com/solutions/financial-services), [IBM Cloud](https://www.ibm.com/cloud), [Oracle Cloud Infrastructure](https://www.oracle.com/cloud/), [Red Hat](https://www.redhat.com/), [VMware](https://www.vmware.com/), [Nutanix](https://www.nutanix.com/) and [OpenStack](https://www.openstack.org/).

Cloud adoption is an operating-model and risk decision, not a hosting-only decision. Assess data location, encryption, HSM, key ownership, resilience zones, privileged access, concentration risk, subcontractors, audit rights, incident notification, portability and exit strategy.

### Compute, containers and IaC
Mainframe and distributed systems may coexist: IBM z/OS, Linux, Unix, virtual machines, bare metal, containers and managed cloud services. Common tools include [Docker](https://www.docker.com/), [Kubernetes](https://kubernetes.io/), [OpenShift](https://www.redhat.com/en/technologies/cloud-computing/openshift), [Helm](https://helm.sh/), [Istio](https://istio.io/), [Linkerd](https://linkerd.io/), [Terraform](https://developer.hashicorp.com/terraform), [OpenTofu](https://opentofu.org/), [Ansible](https://www.ansible.com/), [Pulumi](https://www.pulumi.com/), [Argo CD](https://argo-cd.readthedocs.io/) and [GitHub Actions](https://github.com/features/actions).

### Network, storage and enterprise hardware
[Cisco](https://www.cisco.com/), [Juniper](https://www.juniper.net/), [Arista](https://www.arista.com/), [F5](https://www.f5.com/), [Cloudflare](https://www.cloudflare.com/), [Akamai](https://www.akamai.com/), [NetApp](https://www.netapp.com/), [Dell Technologies](https://www.dell.com/), [HPE](https://www.hpe.com/) and [Pure Storage](https://www.purestorage.com/).

## 10. Cybersecurity, identity, cryptography and resilience

Identity and privileged access: [Microsoft Entra](https://www.microsoft.com/en-us/security/business/identity-access/microsoft-entra), [Okta](https://www.okta.com/), [Keycloak](https://www.keycloak.org/), [CyberArk](https://www.cyberark.com/), [BeyondTrust](https://www.beyondtrust.com/) and [SailPoint](https://www.sailpoint.com/).

Key management and HSM: [HashiCorp Vault](https://www.hashicorp.com/products/vault), [Thales](https://cpl.thalesgroup.com/), [Utimaco](https://utimaco.com/), [Entrust](https://www.entrust.com/) and cloud KMS/HSM services. Map key lifecycle, dual control, separation of duties, rotation, backup, recovery, certificate expiry and compromise response.

Endpoint/network/cloud: [CrowdStrike](https://www.crowdstrike.com/), [Palo Alto Networks](https://www.paloaltonetworks.com/), [Fortinet](https://www.fortinet.com/), [Zscaler](https://www.zscaler.com/), [Wiz](https://www.wiz.io/) and [Microsoft Defender](https://www.microsoft.com/en-us/security/business/).

SIEM/SOAR: [Splunk](https://www.splunk.com/), [Microsoft Sentinel](https://www.microsoft.com/en-us/security/business/siem-and-xdr/microsoft-sentinel), [Elastic Security](https://www.elastic.co/security), [IBM QRadar](https://www.ibm.com/products/qradar-siem) and [Wazuh](https://wazuh.com/).

Application and supply-chain security: [Snyk](https://snyk.io/), [GitHub Advanced Security](https://github.com/security/advanced-security), [Semgrep](https://semgrep.dev/), [SonarQube](https://www.sonarsource.com/products/sonarqube/), [Trivy](https://trivy.dev/), [OWASP](https://owasp.org/) and [Sigstore](https://www.sigstore.dev/).

Backup and recovery: [Veeam](https://www.veeam.com/), [Rubrik](https://www.rubrik.com/) and [Commvault](https://www.commvault.com/).

Security engineering includes threat modelling, secure configuration, patching, penetration testing, source review, secrets management, encryption, network segmentation, privileged access, immutable logs, incident playbooks and independent control testing. A compliance certificate does not prove that a particular banking workload is secure.

## 11. AI, machine learning and process automation

ML frameworks: [PyTorch](https://pytorch.org/), [TensorFlow](https://www.tensorflow.org/), [scikit-learn](https://scikit-learn.org/), [XGBoost](https://xgboost.readthedocs.io/) and [Hugging Face](https://huggingface.co/).

Model lifecycle: [MLflow](https://mlflow.org/), [Kubeflow](https://www.kubeflow.org/), [Feast](https://feast.dev/), [BentoML](https://www.bentoml.com/) and [Weights & Biases](https://wandb.ai/).

Workflow and automation: [Camunda](https://camunda.com/), [Pega](https://www.pega.com/), [Appian](https://appian.com/), [UiPath](https://www.uipath.com/) and [Automation Anywhere](https://www.automationanywhere.com/).

GenAI infrastructure: [LangChain](https://www.langchain.com/), [LlamaIndex](https://www.llamaindex.ai/), [vLLM](https://vllm.ai/), [Ollama](https://ollama.com/) and [NVIDIA AI Enterprise](https://www.nvidia.com/en-us/ai/).

Banking use cases include fraud detection, AML alert triage, document processing, customer-service assistance, software engineering, collections prioritisation, forecasting and risk monitoring. Governance must cover approved use cases, model and prompt inventories, data access, privacy, explainability, bias, human oversight, prompt injection, retrieval permissions, evaluation, drift, fallback and incident handling. AI must not silently become the system of record or an unreviewed credit authority.

## 12. APIs, middleware and developer tooling

API management: [Kong](https://konghq.com/), [Apigee](https://cloud.google.com/apigee), [Azure API Management](https://azure.microsoft.com/en-us/products/api-management), [WSO2](https://wso2.com/) and [Gravitee](https://www.gravitee.io/).

Integration: [Apache Camel](https://camel.apache.org/), [MuleSoft](https://www.mulesoft.com/), [IBM App Connect](https://www.ibm.com/products/app-connect), [Red Hat Integration](https://www.redhat.com/en/technologies/cloud-computing/openshift/integration) and [RabbitMQ](https://www.rabbitmq.com/).

Workflow: [Camunda](https://camunda.com/), [Temporal](https://temporal.io/), [Conductor](https://conductor-oss.org/) and [Flowable](https://www.flowable.com/).

Developer ecosystem: [Git](https://git-scm.com/), [GitHub](https://github.com/), [GitLab](https://about.gitlab.com/), [Postman](https://www.postman.com/), [Insomnia](https://insomnia.rest/), [OpenAPI](https://www.openapis.org/), [AsyncAPI](https://www.asyncapi.com/) and [Backstage](https://backstage.io/).

Testing: [JUnit](https://junit.org/), [pytest](https://pytest.org/), [Playwright](https://playwright.dev/), [Cypress](https://www.cypress.io/), [WireMock](https://wiremock.org/), [Pact](https://pact.io/) and [k6](https://k6.io/).

Use OAuth 2.0 and OpenID Connect for delegated identity patterns, FAPI profiles where applicable to financial APIs, mTLS for service-to-service trust where required, WebAuthn/FIDO2 for phishing-resistant authentication, and strong certificate lifecycle management. Select protocols based on threat model, jurisdiction, counterparties and scheme requirements.

## 13. Open-source banking and financial infrastructure

Banking and ledger projects:
- [Apache Fineract](https://github.com/apache/fineract) — open-source core banking.
- [Mifos](https://github.com/openMF) — digital financial services ecosystem.
- [Moov](https://github.com/moov-io) — payment infrastructure components.
- [Formance](https://github.com/formancehq) — programmable financial ledger infrastructure.
- [Blnk](https://github.com/blnkfinance/blnk) — financial ledger infrastructure.
- [Hyperswitch](https://github.com/juspay/hyperswitch) — payment orchestration.
- [Kill Bill](https://github.com/killbill) — subscription billing and payments.

Supporting projects: [Apache Kafka](https://github.com/apache/kafka), [Apache Flink](https://github.com/apache/flink), [Apache Camel](https://github.com/apache/camel), [Debezium](https://github.com/debezium/debezium), [Airbyte](https://github.com/airbytehq/airbyte), [dbt Core](https://github.com/dbt-labs/dbt-core), [Apache Superset](https://github.com/apache/superset), [PostgreSQL](https://github.com/postgres/postgres), [Redis](https://github.com/redis/redis), [Keycloak](https://github.com/keycloak/keycloak), [OpenTelemetry](https://github.com/open-telemetry) and [Prometheus](https://github.com/prometheus/prometheus).

Distributed ledger and smart-contract tools: [Hyperledger Besu](https://github.com/hyperledger/besu), [Hyperledger Fabric](https://github.com/hyperledger/fabric) and [OpenZeppelin Contracts](https://github.com/OpenZeppelin/openzeppelin-contracts). These are infrastructure components, not substitutes for bank licensing, governance, custody, legal enforceability or settlement arrangements.

For each project inspect SPDX licence, contributor activity, release cadence, supported versions, security policy, SBOM, dependency provenance, test coverage, issue response, upgrade path, data migration, performance under realistic load, community governance and commercial support. A public repository is not automatically production-ready, compliant or free to operate.

## 14. Standards, protocols and regulatory controls

- **Financial messaging:** ISO 20022, SWIFT MT/MX, ISO 8583, ISO 15022 and market-practice guidelines.
- **Payments/cards:** PCI DSS, PCI PIN, PCI P2PE, EMV, EMV 3-D Secure, tokenisation and domestic scheme rules.
- **Identity/APIs:** OAuth 2.0, OpenID Connect, FAPI, SAML, SCIM, WebAuthn/FIDO2, PKI, X.509 and mTLS.
- **Security/continuity:** ISO/IEC 27001 and 27002, ISO 22301, ISO/IEC 20000, NIST CSF 2.0, NIST SP 800-53, CIS Controls, OWASP ASVS and OWASP Top 10.
- **Resilience/outsourcing:** DORA in the EU, relevant EBA outsourcing guidance, national operational resilience rules and supervisory guidance.
- **Data/reporting:** BCBS 239, XBRL, IFRS 9 data lineage, GDPR and local privacy, secrecy, retention and residency requirements.
- **Architecture/engineering:** TOGAF, ArchiMate, C4 model, BPMN, UML, OpenAPI, AsyncAPI, CloudEvents and SRE practices.

A standard is not a product and a framework is not a legal permission. Map each requirement to legal entity, jurisdiction, service, data class, control owner, current edition, implementation date and evidence.

## 15. Transaction-system engineering patterns

### Ledger integrity
Every financial movement should be traceable to a business event and a journal. Define account types, debit/credit rules, posting date, value date, currency, precision, status, reversal linkage, source event and audit metadata. Enforce balanced journal invariants. Never silently edit posted financial history; correct it through controlled reversal and replacement entries.

### Idempotency and duplicate prevention
External networks retry, clients resend and messages arrive late or more than once. Use a stable idempotency key scoped to the business operation, persist request fingerprint and final result, reject key reuse with a different payload, and define retention based on payment lifecycle and scheme rules. Idempotency does not mean discarding legitimate repeated payments with distinct instructions.

### Event-driven architecture
Use durable event publication, transactional outbox/inbox patterns, consumer idempotency, schema governance, ordering keys, replay controls, dead-letter queues, poison-message handling and reconciliation. Exactly-once claims must be interpreted within the actual transaction boundary; end-to-end financial correctness usually depends on idempotency and reconciliation.

### Microservices and modular systems
Split services around business capabilities, data ownership and independent operational needs. A modular monolith can be safer and cheaper than distributed services for a small team or tightly coupled domain. Microservices increase network, consistency, deployment, observability and incident-management complexity. Avoid distributed ownership of one ledger balance.

### Batch, real-time and end-of-day coexistence
Define cut-off, business date, holiday calendar, late-arriving events, restartability, partial completion, reconciliation and operational sign-off for online transactions, interest accrual, statements, settlement files and regulatory extracts.

### Resilience and graceful degradation
Define critical business services and dependencies. Establish SLOs, RTO, RPO, maximum tolerable outage and impact tolerances. Test failover, backup restore, cyber recovery, network partition, vendor outage, credential compromise and cloud-region loss. Degraded mode must not create uncontrolled duplicate postings or inconsistent balances.

## 16. Technology procurement and implementation

### Evaluation dimensions
1. Functional coverage and product fit.
2. Accounting and ledger integrity.
3. Architecture, modularity and configuration model.
4. Integration standards, API maturity and partner ecosystem.
5. Performance, scalability and capacity evidence.
6. Cybersecurity, privacy and cryptographic controls.
7. Regulatory and jurisdictional fit.
8. Resilience, business continuity and disaster recovery.
9. Data migration, lineage, retention and portability.
10. Vendor financial health, ownership, roadmap and support lifecycle.
11. Local implementation partners, skills and reference clients.
12. Commercial terms, total cost, exit rights and concentration risk.

### RFP workstreams
Prepare a business capability map, fit-gap matrix, architecture/deployment questionnaire, data migration plan, integration catalogue, security/resilience schedule, performance test plan, regulatory mapping, implementation workplan, operating model, SLA/support model, commercial model and exit/transition plan.

### Total cost of ownership
TCO = licence/subscription + implementation + integration + infrastructure + migration + testing + cyber controls + operations + upgrades + third-party dependencies + exit/transition.

Compare the same time horizon and include internal staffing, vendor management, downtime risk, parallel-run costs, data conversion and future change. Do not compare SaaS subscription with an on-premises licence without normalising implementation and operating costs.

### Implementation lifecycle
Discovery and target architecture → vendor due diligence → solution design → configuration and development → data cleansing and migration rehearsals → integration and security testing → performance and resilience testing → parallel run → controlled cutover → hypercare → continuous optimisation.

### Minimum acceptance tests
- Double-entry balance invariants and journal traceability.
- Duplicate, delayed, out-of-order and malformed message handling.
- Payment idempotency, return, reversal and dispute paths.
- End-of-day and intraday reconciliation.
- High-volume throughput and p95/p99 latency.
- Disaster recovery, backup restoration and failover.
- Privileged access, segregation of duties and audit evidence.
- Encryption, HSM integration, key rotation and certificate expiry.
- Data extraction, portability and exit rehearsal.
- Vulnerability remediation and dependency provenance.

## 17. Production metrics and operational controls

| Metric | Definition / use |
|---|---|
| Availability / SLO attainment | Availability of a critical business journey, not only a server or API |
| p95 / p99 latency | Tail latency for customer and interbank transaction flows |
| Payment success rate | Successful payments divided by eligible initiated payments, with exclusions documented |
| STP rate | Payments completed without manual repair divided by eligible payment volume |
| Reconciliation breaks | Count and value of unmatched or inconsistent records |
| Ledger imbalance | Count and value of journals or account states violating accounting invariants |
| Suspense ageing | Age and value of unresolved suspense items |
| Duplicate posting rate | Confirmed duplicate financial postings relative to posting volume |
| Batch completion | Completion against business cut-off and recovery window |
| RTO / RPO | Recovery time and recoverable data-loss objectives, tested not merely documented |
| Change failure rate | Production changes causing rollback, hotfix or incident divided by total changes |
| MTTR | Mean time to restore service after incidents |
| Vulnerability remediation time | Time from validated finding to verified remediation |
| Alert false-positive rate | Alerts assessed as non-actionable relative to total investigated alerts |
| Data freshness and quality | Timeliness, completeness, validity, consistency and lineage coverage |
| Cost per transaction | Allocated technology and processing cost divided by defined transaction population |

Metrics need precise denominators, event definitions, population, exclusions, source system and reporting period. Low average latency can hide severe p99 customer impact. A high STP rate can hide incorrect automated processing. Uptime does not prove ledger correctness.

## 18. Iran banking technology context

Iranian banking technology must be assessed against domestic legal, operational, network and vendor realities. Research the Central Bank of Iran, Shaparak, Shetab, Satna, Paya, national payment and settlement infrastructure, card switching, payment service providers, identity services, tax/e-invoicing interfaces, AML controls and data-residency obligations.

Starting points:
- [Central Bank of Iran](https://www.cbi.ir/) — regulations, payment systems, monetary and banking information.
- [Shaparak](https://www.shaparak.ir/) — payment-card and payment-service ecosystem.
- [Informatics Services Corporation](https://www.isc.co.ir/) — banking and payment infrastructure operator information.
- [Iranian Banking Institute](https://www.ibi.ac.ir/) — banking education and research.
- [Monetary and Banking Research Institute](https://www.mbri.ac.ir/) — research and banking publications; verify current portal and catalogue.
- [Iranian Association of FinTech](https://fintecha.ir/) — ecosystem and industry information.

Verify the current status of every named domestic system, service interface, circular and responsible operator. Do not infer public API availability, production connectivity, vendor approval or legal permission from a website mention. International sanctions, export controls, cloud availability, payment-network access and data-transfer restrictions require qualified legal and compliance review.

## 19. Learning path and practical labs

1. Learn accounting foundations, bank products, payment lifecycles and the distinction between core, ledger, payment hub and channels.
2. Build a local lab with Linux, Git, Docker, PostgreSQL, Redis and an API framework.
3. Study API design, OpenAPI, OAuth/OIDC, event-driven architecture, Kafka, idempotency and message ordering.
4. Run Apache Fineract or Mifos in a sandbox. Inspect customer, account, loan and posting workflows.
5. Build a double-entry ledger with journal entries, unique transaction IDs, reversals, balance checks and reconciliation.
6. Build a payment simulator with validation, routing, state transitions, retries, duplicate protection, settlement and exception queues.
7. Add identity, role-based access, secrets management, audit logging, monitoring, backup and recovery.
8. Build a data pipeline for operational events, reporting and risk analytics. Preserve source lineage and quality rules.
9. Threat-model the system and test network partition, duplicate event, database failover, compromised credential, delayed settlement and corrupted batch.
10. Document architecture decisions, service boundaries, controls, test evidence, deployment runbooks and total-cost assumptions.

### Portfolio project briefs
- Double-entry ledger and reconciliation engine.
- ISO 20022 payment message parser and validation workbench.
- Payment orchestration simulator with idempotency and retry policies.
- Core banking sandbox using Apache Fineract.
- KYC case-management workflow using synthetic identity data.
- AML transaction-monitoring lab with synthetic transactions.
- Loan origination and credit decisioning workflow.
- Banking lakehouse with lineage and data-quality controls.
- Treasury cash-position and liquidity forecasting dashboard.
- Bank-grade API gateway with OAuth/OIDC and mTLS.
- Resilience lab with chaos testing, backup restore and disaster recovery.
- Cloud cost and capacity model for a digital bank.

Use synthetic data and sandbox environments. Do not connect prototypes to real customer accounts, production payment rails or personal financial data without formal authorisation, security review and regulatory approval.

## 20. Research and vendor intelligence

- [Gartner Peer Insights — Core Banking Systems](https://www.gartner.com/reviews/market/core-banking-systems) — user reviews and market discovery; detailed analyst research may require subscription.
- [Forrester](https://www.forrester.com/) — digital banking processing and platform research.
- [Everest Group](https://www.everestgrp.com/) — core banking technology providers and service-provider research.
- [Celent](https://www.celent.com/) — banking technology, payments and digital banking research.
- [Omdia](https://omdia.tech.informa.com/) — digital banking and financial technology market analysis.
- [Aite-Novarica](https://aite-novarica.com/) — financial services technology and risk research.
- [FinTech Futures](https://www.fintechfutures.com/), [Finextra](https://www.finextra.com/), [The Financial Brand](https://thefinancialbrand.com/) and [Banking Technology](https://www.bankingtech.com/) — industry news and implementation coverage.

Separate vendor claims, customer references, analyst assessments, public procurement records, technical documentation and independently measured operational results. Record publication date and product version. Do not present a dated vendor league table as an objective current ranking.

## 21. Editorial maintenance rules

- Prefer first-party product documentation, standards bodies, regulators and official repositories for canonical links.
- Label commercial vendor claims as vendor descriptions, not independent performance evidence.
- Distinguish product, company, service, open-source project and industry standard.
- Verify current product ownership, mergers, divestitures, brand changes and support lifecycle.
- Check repository licence, release activity, security policy and dependency provenance.
- Do not publish unverified claims about Iranian production infrastructure, vendor approvals or APIs.
- Keep market rankings and analyst reports dated and explain methodology and access restrictions.
- Never describe a prototype or public repository as production-ready without evidence.
