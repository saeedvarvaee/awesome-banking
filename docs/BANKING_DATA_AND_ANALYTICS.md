# Banking Data and Analytics
## A technical, operating and security reference for financial institutions

**Editorial review:** 4 December 2026  
**Scope:** Banking data architecture, database platforms, data engineering, governance, analytics, AI, privacy, cybersecurity, resilience, regulatory reporting and implementation.

This handbook treats data as a controlled banking asset and an operational dependency. It distinguishes authoritative transaction records from analytical copies, statistical estimates from accounting facts, and a model output from an approved business decision. It is an educational engineering reference, not a substitute for jurisdiction-specific legal advice, a bank's security policy or a formal regulatory interpretation.

## 1. Why banking data is different

Banks combine high-volume transactional records, contractual obligations, identity information, sensitive personal data, risk measurements, market observations and legally significant accounting events. A data defect can therefore propagate beyond a dashboard: it can alter a credit decision, misstate liquidity, delay settlement, distort capital reporting, trigger an incorrect AML investigation or expose confidential customer information.

A mature banking data capability must answer five questions for every important data product:

1. **What is the authoritative source?** Which system or accountable process creates the record, and which system is permitted to correct it?
2. **What does the data mean?** What are its business definition, grain, currency, time basis, legal entity, product scope and measurement unit?
3. **Can the result be reproduced?** Are lineage, transformation logic, model version, source snapshot and approvals preserved?
4. **Who may use it and why?** Are purpose, lawful basis, role, consent where relevant, retention and disclosure controls explicit?
5. **What happens when it is wrong or unavailable?** Are reconciliations, escalation, rollback, recovery and customer remediation defined?

## 2. Banking data domains and canonical entities

A bank-wide data model should cover, at minimum:

- **Party and identity:** natural persons, legal entities, beneficial owners, households, counterparties, agents, directors, guarantors and authorised signatories.
- **Customer relationship:** onboarding, KYC, suitability, consent, communication preferences, complaints, vulnerability and relationship hierarchy.
- **Accounts and products:** deposit accounts, loans, cards, limits, fees, rates, collateral, mandates, product terms and lifecycle states.
- **Transactions and payments:** instructions, authorisations, postings, reversals, clearing, settlement, returns, disputes, chargebacks and reconciliation.
- **Credit and collateral:** applications, facilities, exposures, repayment schedules, arrears, guarantees, collateral valuations, covenants and collections.
- **Finance and accounting:** sub-ledgers, general ledger, chart of accounts, journals, accruals, provisions, suspense, consolidation and regulatory adjustments.
- **Risk and capital:** credit, market, liquidity, operational, concentration, model, counterparty and climate-risk exposures; limits, scenarios and capital calculations.
- **Treasury and markets:** positions, trades, market data, curves, valuations, funding, collateral, liquidity buffers and transfer pricing.
- **Financial crime:** alerts, cases, investigations, sanctions matches, suspicious activity decisions and audit evidence, subject to strict access controls.
- **Channels and operations:** branch, ATM, mobile, web, call centre, contact events, service requests, workflow and operational incidents.
- **External and reference data:** rates, prices, indices, legal entity identifiers, country codes, sanctions lists, calendars, ratings and macroeconomic statistics.

### 2.1 Grain, keys and time

Every dataset should declare its grain. A transaction event, a daily account balance, a customer-month snapshot and a facility-level exposure are not interchangeable. Common keys include party ID, customer ID, account ID, facility ID, transaction ID, legal-entity ID and product ID. Keys should be stable, scoped and governed; personally identifying values should not be used as convenient universal join keys.

Banking analytics is inherently temporal. Distinguish:
- **Event time:** when the business event occurred.
- **Processing time:** when the platform received or processed it.
- **Posting/value date:** when it affects accounting or interest calculations.
- **Effective time:** when a contractual or reference-data change becomes valid.
- **System/recorded time:** when the bank learned or stored the fact.

For restatable reporting and historical reconstruction, consider bitemporal patterns that preserve both business-valid time and system-recorded time. Do not silently overwrite history when the original state is material to audit, customer treatment or regulatory reporting.

## 3. Database and storage landscape

No single database is optimal for every banking workload. Selection follows consistency, latency, throughput, query shape, availability, recovery, residency, security, skills, licensing and total cost.

### 3.1 Relational OLTP databases

Relational systems remain common for high-integrity transactional workloads. They provide structured schemas, constraints, transactions, indexes, concurrency control and mature SQL tooling.

Representative platforms:
- **Oracle AI Database / Oracle Database:** enterprise relational workloads, high availability, partitioning, security controls, replication and integration with Oracle's data platform.
- **PostgreSQL:** open-source relational database with transactions, rich SQL, extensibility, replication options and row-level security.
- **Microsoft SQL Server:** relational and analytical capabilities, T-SQL, enterprise identity integration, availability groups and Microsoft ecosystem integration.
- **MySQL / MariaDB:** widely used relational platforms for application and service workloads.
- **IBM Db2:** enterprise and mainframe-oriented transaction and analytical deployments.

A bank should assess exact product edition, version, support lifecycle, patch status, licensing, high-availability topology and operational skills. Product-family names do not prove that two deployments have equivalent capabilities.

### 3.2 Analytical warehouses and columnar systems

Analytical platforms optimise scans, aggregations, joins and large-scale reporting rather than serving as the authoritative posting engine.

Examples include:
- Cloud warehouses: Snowflake, Google BigQuery, Amazon Redshift and Microsoft Fabric Warehouse.
- Enterprise and cloud data platforms: Databricks SQL and Oracle Autonomous AI Lakehouse.
- Columnar and analytical databases: ClickHouse, DuckDB and Apache Druid.
- Distributed SQL query engines: Trino and Presto.

Use them for portfolio analytics, customer segmentation, finance and risk reporting, historical trend analysis and governed data products. Establish controlled ingestion, freshness objectives, reconciliation to source systems and workload isolation.

### 3.3 NoSQL and specialised databases

- **Document databases:** MongoDB and Couchbase for flexible document-shaped workloads.
- **Key-value and in-memory stores:** Redis for caching, ephemeral state and low-latency lookups; it should not casually become the only durable record of financial obligations.
- **Wide-column stores:** Apache Cassandra and HBase for distributed, high-write or large-scale access patterns.
- **Graph databases:** Neo4j and JanusGraph for relationship analysis, entity resolution and network investigations.
- **Search engines:** OpenSearch and Elasticsearch for indexed search and operational observability; not a replacement for a controlled financial ledger.
- **Time-series databases:** TimescaleDB and InfluxDB for telemetry, market observations and operational metrics.
- **Vector databases and indexes:** pgvector, Milvus, Qdrant and managed vector services for retrieval workloads. Retrieval indexes require access control, deletion propagation, provenance and prompt-injection safeguards.

The choice of NoSQL does not remove the need for data modelling, consistency analysis, access controls, backup, retention or audit.

### 3.4 Data lake, lakehouse and open table formats

A data lake stores files and semi-structured data in object storage. A lakehouse adds table semantics, metadata, transaction or concurrency controls, schema evolution and query-engine interoperability.

Common components:
- Object storage: Amazon S3, Azure Data Lake Storage and Google Cloud Storage.
- File formats: Apache Parquet, ORC, Avro and JSON where appropriate.
- Table formats: Apache Iceberg, Delta Lake and Apache Hudi.
- Catalogs and governance: Unity Catalog, AWS Glue Data Catalog, Hive Metastore and project-specific catalog services.
- Query engines: Spark, Flink, Trino, Presto and DuckDB.

Open table formats are not interchangeable in every capability or engine/version combination. Validate concurrent writes, deletes, schema and partition evolution, time travel, catalog integration, encryption, access controls and interoperability against the bank's chosen versions.

### 3.5 Streaming, event and change-data-capture systems

Banking data increasingly moves as events rather than only as nightly files. Apache Kafka, Redpanda, Apache Pulsar, Apache Flink, Kafka Connect, Debezium and cloud-native streaming services can support event distribution, stream processing and change data capture.

Design for:
- At-least-once delivery and idempotent consumers.
- Explicit event schemas, compatibility rules and versioning.
- Ordering guarantees at the correct business key, not assumed global order.
- Replay, retention, dead-letter handling and poison-message isolation.
- Back-pressure, consumer lag, duplicate detection and reconciliation.
- PII minimisation, topic-level authorisation and encryption.
- Outbox or equivalent patterns where database commits and event publication must remain consistent.

A message broker is not automatically a system of record. Event sourcing is a deliberate design choice with requirements for event immutability, schema evolution, projections, replay governance and operational recovery.

## 4. Banking data architecture patterns

### 4.1 Operational versus analytical planes

Keep transactional systems and analytical workloads logically separated where necessary. Operational databases protect the correctness and latency of customer and financial transactions. Analytical stores serve read-heavy aggregation, exploration and model training. Replication does not remove the need to identify which copy is authoritative.

### 4.2 Reference architecture

A typical governed flow is:

1. Source systems: core banking, cards, payments, CRM, treasury, finance, channels and external data.
2. Ingestion: APIs, secure file transfer, CDC, event streams and controlled batch pipelines.
3. Landing/raw zone: immutable or versioned source capture with source metadata and access restrictions.
4. Standardisation: schema validation, identity resolution, reference-data alignment, deduplication and data quality checks.
5. Curated domain layer: governed customer, account, transaction, credit, risk, finance and payment data products.
6. Semantic/metrics layer: approved KPI definitions, dimensional models, hierarchies, currencies and time conventions.
7. Consumption: dashboards, regulatory reports, analytics, ML features, APIs and approved data extracts.
8. Control plane: catalogue, lineage, identity, policy, quality, encryption, audit, retention and observability across all layers.

### 4.3 Medallion and dimensional modelling

Bronze/silver/gold or equivalent layers can organise raw, standardised and business-ready data. These labels are conventions, not a substitute for clear contracts. Define ownership, schema, freshness, retention, quality thresholds and permitted consumers for each layer.

Dimensional models often use fact tables and conformed dimensions. Banking facts may include transaction, daily balance, loan repayment, payment lifecycle, credit exposure and customer interaction. Dimensions may include customer, account, product, branch, legal entity, currency, geography and date. Choose slowly changing dimension treatment deliberately, especially where historical customer, product or risk attributes must be reconstructed.

## 5. Data governance, quality and lineage

### 5.1 Governance operating model

Establish:
- Board and executive oversight for material data risk.
- Chief Data Officer or equivalent coordination where appropriate.
- Business data owners accountable for definitions, use and quality.
- Data stewards responsible for operational standards and issue resolution.
- Technical custodians responsible for storage, pipelines and controls.
- Model owners and independent validators for decision systems.
- Privacy, security, records-management, compliance and legal functions.
- A data governance council with decision rights, escalation and change control.

Ownership must be attached to a domain and a decision, not merely a job title.

### 5.2 Data quality dimensions

Measure more than completeness:
- Accuracy: agreement with the real-world or authoritative fact.
- Completeness: required values are present.
- Validity: values conform to permitted formats and business rules.
- Consistency: equivalent facts agree across systems or are reconciled.
- Timeliness: available within the required decision/reporting window.
- Uniqueness: duplicate records are controlled.
- Integrity: relationships and constraints remain valid.
- Lineage/provenance: origin and transformations can be reconstructed.

Example measures:
- Critical-field completeness = populated required fields / expected required fields.
- Reconciliation break rate = unresolved material breaks / records or value in scope.
- Pipeline freshness = current time − latest successfully processed source event.
- Duplicate rate = duplicate records / records assessed.
- Lineage coverage = critical data elements with verified end-to-end lineage / total critical data elements.

Always define denominator, materiality, population, tolerance, time window and exclusions. A 99.9% completeness score may still conceal a missing high-value exposure.

### 5.3 Metadata and lineage

Maintain technical metadata (schemas, types, owners, jobs, dependencies), business metadata (definitions, glossary, classification, criticality), and operational metadata (freshness, incidents, quality results, run history). Lineage should connect source event to transformations, tables, semantic measures, models, reports and decisions. For critical regulatory figures, retain evidence of source snapshot, transformation version, adjustments, approvals and reconciliation.

### 5.4 Master and reference data

Customer identity, legal entities, products, currencies, countries, branches, counterparties, chart-of-account mappings, rating scales and calendars require controlled reference data. Master Data Management is a governance and matching capability, not a magical single database. Define survivorship rules, golden-record authority, merge/split handling, duplicate resolution and downstream propagation.

## 6. Regulatory data and risk aggregation

BCBS 239 sets principles for effective risk-data aggregation and risk reporting. Its themes include governance, data architecture, accuracy/integrity, completeness, timeliness, adaptability and clear reporting. Banks should read the standard in the context of applicable supervisory expectations and proportionality; not every bank is subject to identical legal obligations.

Build a traceable path from source exposure to risk aggregation and management report. Important design questions include:
- Can the bank aggregate by legal entity, business line, geography, counterparty, product and risk type?
- Can it produce accurate ad hoc reports under stress?
- Are common identifiers and taxonomies used across subsidiaries?
- Can data be reconciled where multiple systems or models remain?
- Are manual adjustments visible, approved and reversible?
- Are limitations disclosed rather than concealed by a polished dashboard?

Related requirements and frameworks may include IFRS 9 expected credit loss data, IFRS 7 disclosures, COREP/FINREP and AnaCredit in relevant EU contexts, US FFIEC reporting, local central-bank returns, privacy and records-retention rules, and DORA-related ICT risk and incident evidence. Applicability depends on entity, jurisdiction, product and reporting perimeter.

## 7. Banking analytics disciplines and use cases

### 7.1 Descriptive and diagnostic analytics
Portfolio, customer, product, branch, channel and operations reporting. Explain what happened and investigate drivers, cohorts, segments and exceptions.

### 7.2 Credit analytics
Application scorecards, probability of default, loss given default, exposure at default, early-warning indicators, arrears roll rates, vintage analysis, collections prioritisation and IFRS 9 staging. Keep model outputs distinct from approved policy decisions and monitor calibration, drift, overrides and fairness.

### 7.3 Fraud and financial-crime analytics
Rules, anomaly detection, graph analytics, device and behavioural signals, entity resolution and case prioritisation. Measure typology coverage, alert quality, investigation workload, false negatives, latency and customer friction. An alert is not proof of wrongdoing.

### 7.4 Customer and commercial analytics
Customer lifetime value, churn, next-best-action, propensity, product holding, relationship profitability, pricing sensitivity, channel migration and service quality. Guard against proxy discrimination, intrusive profiling, consent misuse and over-optimisation of vulnerable customers.

### 7.5 Treasury, liquidity and market analytics
Cash-flow forecasting, deposit behaviour, funding concentration, interest-rate risk in the banking book, liquidity stress, collateral optimisation, market risk and scenario analysis. Preserve market-data timestamps, curve construction, valuation methodology and model assumptions.

### 7.6 Operational analytics
Payment failure, reconciliation breaks, queue ageing, branch productivity, contact-centre performance, batch completion, service availability, incidents, complaints and process bottlenecks.

### 7.7 Forecasting and causal analysis
Time-series models, panel data, survival analysis, segmentation, scenario analysis and causal inference. Forecast accuracy is not causal proof. Document the target, horizon, baseline, leakage controls, uncertainty, backtesting and decision cost.

## 8. Data science, machine learning and AI

The ML lifecycle includes problem framing, data sourcing, labels, feature engineering, training, validation, deployment, monitoring, challenge, retirement and evidence retention. Use point-in-time-correct features to prevent leakage. Separate training, validation and test populations by time and entity where appropriate. Track feature provenance, code, environment, hyperparameters, model artefacts and approval.

Monitor:
- Predictive performance and calibration by segment.
- Population and concept drift.
- Stability, missingness and feature availability.
- Fairness and disparate impact under applicable law.
- Explainability and decision traceability.
- Human override, appeal, complaints and customer outcomes.
- Vendor/model dependencies, prompt and retrieval changes.
- Fallback behaviour and ability to suspend the model.

For generative AI and retrieval systems, control confidential-data exposure, prompt injection, retrieval poisoning, access-control inheritance, hallucinations, citation quality, model-provider retention and output validation. Do not allow an LLM to directly execute financial postings or high-impact customer actions without deterministic authorisation, transaction limits, segregation of duties and human or policy-based controls.

## 9. Database and data-platform security

Security must cover the database engine, host, network, identity provider, application, pipeline, backups, logs, cloud control plane, administrators and third parties. Encryption alone is not a complete security architecture.

### 9.1 Identity, authentication and authorisation
- Use unique human and service identities; prohibit shared administrator accounts.
- Apply least privilege, role separation and time-bound privileged access.
- Enforce MFA for privileged and remote access.
- Separate database owner, security administrator, operator, developer, analyst and auditor roles.
- Use workload identities or managed secrets instead of embedded passwords.
- Review entitlements periodically and immediately revoke access when roles change.
- Apply row/column-level controls and purpose-based access where supported.
- Protect service-to-service credentials and rotate them through controlled workflows.

### 9.2 Encryption and key management
- Encrypt sensitive data in transit using current approved TLS configurations.
- Encrypt data at rest, including replicas, snapshots, exports, logs and backups where applicable.
- Separate key administration from data administration.
- Use managed KMS/HSM-backed keys, rotation, access logging and recovery procedures.
- Define key ownership, cryptoperiod, backup, revocation and compromise response.
- Consider tokenisation, format-preserving approaches only after cryptographic and legal review, and field-level encryption for highly sensitive fields.
- Test restore operations with the required keys; encrypted backups that cannot be decrypted are not recoverable.

### 9.3 Data masking and non-production environments
Never assume development, test, analytics or vendor support environments are low risk. Use synthetic data or irreversible masking where possible. If production-derived data is essential, apply documented approval, minimisation, masking, access expiry, monitoring and deletion. Check indirect identifiers and rare combinations that may re-identify individuals.

### 9.4 Audit and monitoring
Capture privileged actions, authentication failures, role grants, schema changes, bulk exports, unusual query patterns, policy changes, backup deletion, replication changes and sensitive-table access. Protect logs from tampering, restrict log readers, synchronise time, retain evidence under policy and alert on high-risk sequences. Avoid logging secrets, full credentials or unnecessary personal data.

### 9.5 Database-specific controls
- **Oracle:** assess Database Security Guide, Transparent Data Encryption, Database Vault, Data Safe, SQL Firewall, auditing, Key Vault and patch/security-alert lifecycle. Validate licence and edition requirements.
- **PostgreSQL:** review role design, pg_hba.conf, TLS, SCRAM authentication, row-level security, extension provenance, logging, backups and supported-version lifecycle.
- **SQL Server:** review Active Directory integration, contained users, Always Encrypted where appropriate, TDE, auditing, row-level security, SQL Agent credentials and patching.
- **MySQL/MariaDB:** review accounts and host restrictions, TLS, grants, audit capabilities, plugin provenance, replication credentials and backup encryption.
- **MongoDB:** enforce authentication and RBAC, TLS, network isolation, auditing, encryption, backup protection and safe configuration of replica sets and managed services.
- **Redis:** do not expose publicly; require authentication/ACLs, TLS, network isolation, command restrictions, protected mode and controlled persistence.
- **Kafka and streaming:** authenticate producers/consumers, authorise topics and consumer groups, encrypt transport, govern schema registry, protect connectors and restrict administrative APIs.
- **Object storage/lakehouse:** block public access, use scoped workload identities, apply bucket/table policies, encryption, versioning, retention locks where required, audit data access and scan for exposed secrets or sensitive data.

## 10. Threat model: how banking data platforms are attacked

This section is for defensive education, threat modelling and authorised testing in isolated environments. It does not provide instructions for breaking into real banks, bypassing controls or extracting customer data.

Common attack paths include:
1. Stolen credentials, phishing, session theft or compromised service accounts.
2. Excessive privileges, orphaned accounts and weak separation of duties.
3. Internet-exposed databases, storage buckets, management consoles or misconfigured network rules.
4. SQL/NoSQL injection caused by unsafe query construction or untrusted input.
5. Vulnerable database versions, extensions, drivers, connectors and supply-chain components.
6. Compromised ETL/ELT pipelines, notebooks, CI/CD secrets or orchestration identities.
7. Malicious insiders or misuse of legitimate privileged access.
8. Backup, snapshot, replica, log or export leakage.
9. Ransomware, destructive operations or deletion of recovery assets.
10. Data poisoning, schema manipulation, event replay or tampering with reference data.
11. API abuse, broken object-level authorisation and excessive data exposure.
12. Cloud IAM compromise, cross-account trust errors and exposed metadata/control planes.
13. Denial of service through expensive queries, resource exhaustion or event backlogs.
14. Analytics and AI-specific risks such as training-data leakage, retrieval poisoning and prompt injection.

### 10.1 Defensive attack-path analysis

For each scenario document: entry condition, required privilege, affected data, business impact, detection signal, preventive control, containment action, recovery path, evidence owner and residual risk. Prioritise paths that cross trust boundaries or can alter financial records, not only vulnerabilities with high technical scores.

### 10.2 Safe security testing

Use a written scope, authorisation, test window, data handling plan, emergency contact and stop conditions. Prefer isolated labs, synthetic datasets, intentionally vulnerable training applications and vendor-supported assessment tooling. Test:
- Configuration and exposure reviews.
- Access-control and privilege reviews.
- Authenticated vulnerability scans against approved assets.
- Secure code review and dependency scanning.
- SQL injection prevention using deliberately vulnerable local labs.
- Backup restoration and ransomware recovery exercises.
- Tabletop exercises for exfiltration, credential compromise and insider misuse.
- Purple-team detection validation using safe simulations and approved test events.

Never run destructive payloads, credential harvesting, data extraction or unapproved load tests against production or third-party systems.

## 11. Oracle and enterprise data platform reference

Oracle is a major banking data-platform ecosystem, but no product is automatically required or appropriate for every bank. Evaluate workload, architecture, operating model, support, licensing, deployment constraints, data residency and exit costs.

Relevant Oracle components and concepts include:
- **Oracle AI Database / Oracle Database:** relational database engine and enterprise workload platform.
- **Oracle Exadata:** engineered database infrastructure, on-premises and cloud deployment options.
- **Oracle Autonomous AI Database:** managed database service options for transaction processing and analytics; validate service controls and regional availability.
- **Oracle Autonomous AI Lakehouse:** analytical data platform positioning and supported interoperability.
- **Oracle GoldenGate:** replication and change data capture for operational continuity, migration and analytics integration.
- **Oracle Data Integrator (ODI):** data integration and transformation.
- **Oracle Analytics Cloud:** analytics, dashboards and governed reporting.
- **Oracle Data Safe:** security assessment, sensitive-data discovery, masking and activity monitoring capabilities for supported Oracle database environments.
- **Oracle Database Vault:** controls around privileged access to protected data.
- **Transparent Data Encryption (TDE):** encryption of data at rest with external key management integration.
- **Oracle Key Vault:** centralised key and credential management.
- **Oracle Audit Vault and Database Firewall:** audit collection, monitoring and database activity controls.
- **Oracle SQL Firewall:** database-side controls against unauthorised SQL activity; validate availability and configuration for the chosen release.

Map these capabilities to actual requirements. A bank may use Oracle for core OLTP and a different cloud or open-source stack for analytics. Avoid assuming that a product name guarantees a particular control, licence entitlement, performance level or regulatory approval.

## 12. Data engineering, integration and orchestration tools

| Capability | Representative tools | Banking control questions |
|---|---|---|
| Ingestion and CDC | GoldenGate, Debezium, Kafka Connect, Fivetran | Are changes complete, ordered, replayable and reconciled? |
| Streaming | Kafka, Flink, Pulsar, Redpanda | Who can publish/consume, and how are schemas and replay governed? |
| Batch orchestration | Airflow, Dagster, Prefect | Are retries idempotent, dependencies visible and secrets protected? |
| Transformation | dbt, Spark SQL, SQLMesh | Are models tested, reviewed, versioned and lineage-aware? |
| Distributed compute | Spark, Flink, Ray | Are workloads isolated and resource limits enforced? |
| Query federation | Trino, Presto | Do federated queries preserve source-level security and audit? |
| Data quality | Great Expectations, Soda, Deequ, Pandera | Are checks tied to materiality and actionable ownership? |
| Catalogue and lineage | DataHub, OpenMetadata, OpenLineage, Apache Atlas | Is lineage complete, current and trusted? |
| BI and semantic layer | Power BI, Tableau, Superset, Looker, Metabase | Are KPI definitions consistent and access filtered? |
| Observability | OpenTelemetry, Prometheus, Grafana, Monte Carlo | Can failures be tied to source, transformation and business impact? |
| Feature and model operations | Feast, MLflow, Kubeflow | Are feature timestamps, model versions and approvals reproducible? |

Open-source projects should be evaluated for governance, maintainers, release cadence, security advisories, licence, support model, dependency chain and compatibility. Popularity is not a control.

## 13. Analytics KPIs and formulas

Use formulas only with an explicit grain, population, currency, time basis and owner.

- **Net interest margin:** net interest income / average interest-earning assets.
- **Cost-to-income ratio:** operating expenses / operating income, using the institution's documented definition.
- **Customer attrition rate:** customers lost during period / eligible opening customer base, adjusted for acquisition and cohort policy.
- **Digital active-use rate:** customers meeting a defined meaningful digital activity threshold / eligible digital customers.
- **Credit approval rate:** approved applications / completed applications in the defined decision population.
- **Delinquency rate:** balance or accounts past due by a specified threshold / corresponding portfolio balance or accounts.
- **Fraud loss rate:** confirmed fraud loss / defined transaction value or volume.
- **Payment straight-through-processing rate:** payments processed without manual repair / eligible payments.
- **Data freshness lag:** current timestamp − latest successfully ingested source event timestamp.
- **Pipeline success rate:** successful scheduled runs / total scheduled runs, with retries and partial success separately disclosed.
- **Reconciliation break rate:** unresolved breaks / records or value in scope.
- **Model drift indicator:** documented change in input distribution or model performance against a baseline, not a universal single formula.

A dashboard should disclose definition, source, refresh timestamp, owner, filters, exclusions, confidence or uncertainty and known limitations.

## 14. Data privacy, residency and responsible use

Classify data by sensitivity and business criticality. Map collection purpose, lawful basis, consent where applicable, use, sharing, cross-border transfer, retention and deletion. Privacy controls should include minimisation, access limitation, masking, pseudonymisation where appropriate, data-subject request handling, breach response and third-party oversight.

Data residency is not only the physical database location. Assess replicas, backups, telemetry, support access, logs, disaster-recovery regions, subprocessors, model providers and remote administration. Legal requirements differ by jurisdiction; obtain local legal and compliance review before cross-border transfer or secondary use.

## 15. Resilience, backup and recovery

Design for availability and recoverability separately. Replication can copy corruption or malicious deletion. A complete recovery strategy includes:
- Tested, encrypted and access-restricted backups.
- Offline or immutable recovery copies where appropriate.
- Separate backup administration and credentials.
- Point-in-time recovery and transaction-log continuity.
- Documented RPO and RTO by business service and data domain.
- Recovery of keys, certificates, schemas, catalogues, orchestration and dependencies.
- Clean-room recovery procedures after compromise.
- Reconciliation and integrity checks before restored services resume customer activity.
- Evidence of restore tests, failover exercises and lessons learned.

A successful backup job is not proof of recoverability. Test restoration and business reconciliation.

## 16. Vendor selection and total cost of ownership

Evaluate functional fit, workload performance, data portability, skills, integration, support, deployment, regional availability, security controls, auditability, resilience, regulatory compatibility, licensing and exit strategy. Model total cost across compute, storage, network egress, replicas, backups, observability, support, engineering, migration, training, licences, upgrades and operational staffing.

Questions for procurement:
- What exact product, edition, version and modules are included?
- Who controls encryption keys and privileged access?
- Can the bank export data, metadata, lineage and audit evidence in usable formats?
- How are subcontractors, support access and data residency governed?
- What are the incident notification, recovery and service-level commitments?
- How are vulnerabilities patched and end-of-life changes communicated?
- Can the bank test a complete exit with realistic data volumes and timelines?

## 17. Implementation roadmap

1. **Inventory:** map systems, datasets, owners, interfaces, sensitive fields and critical reports.
2. **Prioritise:** identify critical data elements and high-impact business services.
3. **Define architecture:** select operational, analytical, streaming and storage patterns by workload.
4. **Govern:** establish domain owners, definitions, classifications, access policies and quality rules.
5. **Secure:** implement identity, network segmentation, encryption, key management, audit and backup controls.
6. **Build pipelines:** add schema contracts, idempotency, lineage, data tests and observability.
7. **Deliver data products:** begin with high-value domains such as customer, account, transaction, credit and finance.
8. **Validate:** reconcile totals, test edge cases, challenge model outputs and independently review controls.
9. **Operate:** set SLOs, incident ownership, runbooks, cost monitoring and change governance.
10. **Improve:** review defects, control effectiveness, user outcomes, cost and emerging threats.

## 18. Practical labs and portfolio projects

All exercises should use synthetic, public or explicitly authorised data.

1. **Banking data warehouse:** design customer, account, transaction, loan and date dimensions; explain grain and slowly changing dimensions.
2. **Reconciliation engine:** compare a synthetic payment file with ledger postings, identify missing, duplicate and amount-mismatch events, and produce an exception queue.
3. **BCBS 239 lineage map:** trace a synthetic credit-risk exposure from source system to consolidated risk report, including transformations and manual adjustments.
4. **Oracle security review:** create a control matrix for authentication, privileged access, TDE, key management, auditing, masking and patching using vendor documentation.
5. **PostgreSQL secure lab:** use a local database with synthetic records to demonstrate roles, grants, row-level security, TLS and backup restoration.
6. **Streaming pipeline:** publish synthetic account events to Kafka, validate schemas, process with Flink or Spark and reconcile consumer totals.
7. **Data quality suite:** implement completeness, validity, uniqueness, referential integrity, freshness and reconciliation checks.
8. **Fraud analytics:** build a synthetic transaction dataset, create explainable anomaly features and evaluate precision/recall with class imbalance.
9. **Credit vintage analysis:** create cohorts and compare delinquency curves without leaking future information.
10. **Dashboard governance:** build a KPI dashboard with metric definitions, lineage, refresh timestamp, access filters and owner.
11. **Database threat model:** map a fictional bank's data assets, trust boundaries, threat paths, controls and incident response.
12. **Recovery exercise:** restore a synthetic database from backup, verify record counts and financial invariants, and document achieved RPO/RTO.

## 19. Learning sequence

| Stage | Focus | Evidence of competence |
|---|---|---|
| 1 | SQL, relational modelling and basic statistics | Query, explain joins and define data grain |
| 2 | Banking products, ledgers and transaction lifecycle | Reconcile account and payment events |
| 3 | Python/R, data wrangling and visualisation | Reproducible notebook and documented assumptions |
| 4 | Warehousing, dimensional modelling and ETL/ELT | Governed analytical model with tests |
| 5 | Streaming, CDC and distributed systems | Idempotent event pipeline and replay strategy |
| 6 | Governance, metadata, quality and BCBS 239 | Lineage, ownership and quality control pack |
| 7 | Database security, privacy and resilience | Threat model, access matrix and restore evidence |
| 8 | Credit, fraud, risk and customer analytics | Validated model or analysis with limitations |
| 9 | MLOps, model risk and responsible AI | Monitoring, validation and human fallback |
| 10 | Architecture and executive decision-making | Bank-specific architecture and TCO proposal |

## 20. Books, courses, media and reference material

### Books
- Martin Kleppmann — *Designing Data-Intensive Applications* (distributed systems, replication, consistency and stream processing).
- Joe Reis and Matt Housley — *Fundamentals of Data Engineering* (data lifecycle, architecture and operating models).
- Alex Petrov — *Database Internals* (storage engines, indexes, distributed databases and internals).
- Bill Inmon — *Building the Data Warehouse* (enterprise data warehouse concepts; compare its approach with modern lakehouse designs).
- Ralph Kimball and Margy Ross — *The Data Warehouse Toolkit* (dimensional modelling).
- Thomas H. Davenport and Jeanne G. Harris — *Competing on Analytics* (analytics as an organisational capability).
- Foster Provost and Tom Fawcett — *Data Science for Business* (analytical reasoning and decision framing).
- Saâdaoui, Zhao and Rabbouch (eds.) — *Data Analytics for Management, Banking and Finance* (banking and financial analytics applications).

### Standards, regulators and public research
- Basel Committee — BCBS 239 and implementation material.
- NIST — Cybersecurity Framework 2.0 and SP 800-53 Rev. 5.
- OWASP — Database Security, SQL Injection Prevention and API Security guidance.
- EBA, ECB, OCC, Federal Reserve and national regulators — supervisory risk, ICT and cyber publications.
- Oracle, PostgreSQL, Microsoft, MongoDB and Apache project documentation — use the exact deployed version.

### Courses and media
- Oracle University — database administration, SQL, cloud and security learning paths.
- PostgreSQL official documentation and tutorials.
- Microsoft Learn — SQL Server, Fabric, Power BI and data engineering.
- Databricks Academy — lakehouse and data engineering learning.
- Confluent Developer — Kafka and event streaming education.
- dbt Learn — analytics engineering and transformation testing.
- MIT OpenCourseWare — database systems and data science courses.
- Data Engineering Podcast and The Analytics Engineering Podcast — practitioner discussions; verify episode dates and vendor claims.

## 21. Research and resource register

The website's structured resource library links to official documentation and standards. Start with:
- [BCBS 239 implementation principles and supervisory themes](https://www.bis.org/publications/implementation-principles-effective-risk-data-aggregation-and-risk-reporting-bcbs-239-principles)
- [Basel Framework — risk data aggregation and reporting](https://www.bis.org/basel_framework/chapter/SRP/36.htm)
- [Oracle AI Database 26ai Security](https://docs.oracle.com/en/database/oracle/oracle-database/26/security.html)
- [Oracle Database Security Guide](https://docs.oracle.com/en/database/oracle/oracle-database/26/dbseg/introduction-to-oracle-database-security.html)
- [Oracle GoldenGate documentation](https://docs.oracle.com/en/database/goldengate/)
- [PostgreSQL 17 client authentication](https://www.postgresql.org/docs/17/client-authentication.html)
- [OWASP Database Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Database_Security_Cheat_Sheet.html)
- [OWASP SQL Injection Prevention](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)
- [NIST SP 800-53 Rev. 5](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final)
- [Apache Iceberg documentation](https://iceberg.apache.org/docs/latest/)

## 22. Glossary

- **OLTP:** online transaction processing for operational workloads.
- **OLAP:** analytical processing for complex queries and aggregation.
- **CDC:** change data capture, extracting committed source changes.
- **ETL/ELT:** extract-transform-load / extract-load-transform.
- **MDM:** master data management.
- **DWH:** data warehouse.
- **Lakehouse:** analytical architecture combining data-lake storage with table and governance capabilities.
- **RDA:** risk data aggregation.
- **CDE:** critical data element.
- **DLP:** data loss prevention.
- **TDE:** transparent data encryption.
- **HSM:** hardware security module.
- **KMS:** key management service.
- **RLS:** row-level security.
- **RBAC/ABAC:** role-based / attribute-based access control.
- **RPO/RTO:** recovery point / recovery time objective.
- **SCD:** slowly changing dimension.
- **PII:** personally identifiable information.
- **DPIA:** data protection impact assessment.
- **MLOps:** practices for deploying, monitoring and governing machine-learning systems.

## Editorial and security caveats

Vendor pages describe vendor capabilities and should not be treated as independent proof of performance, compliance or suitability. Confirm licensing, release-specific functionality, regional availability and contractual terms. Standards and regulations change; verify the current version and jurisdictional applicability before implementation. Security testing must be explicitly authorised and conducted within a controlled scope.
