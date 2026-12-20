<!-- GOOGLE_TRANSLATE:START -->
> **Read this page in:** [English](https://translate.google.com/translate?sl=en&tl=en&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F17-banking-data-analytics.md) · [فارسی](https://translate.google.com/translate?sl=en&tl=fa&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F17-banking-data-analytics.md) · [العربية](https://translate.google.com/translate?sl=en&tl=ar&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F17-banking-data-analytics.md) · [简体中文](https://translate.google.com/translate?sl=en&tl=zh-CN&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F17-banking-data-analytics.md) · [Español](https://translate.google.com/translate?sl=en&tl=es&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F17-banking-data-analytics.md) · [हिन्दी](https://translate.google.com/translate?sl=en&tl=hi&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F17-banking-data-analytics.md) · [Français](https://translate.google.com/translate?sl=en&tl=fr&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F17-banking-data-analytics.md)
>
> *Machine translation by Google Translate. The English source remains authoritative. Verify technical, legal and regulatory terminology against the original.*
<!-- GOOGLE_TRANSLATE:END -->

[← Previous: Artificial Intelligence in Banking](https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/domains/16-ai-banking.md) · [Next: Blockchain, Digital Assets and Tokenization →](https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/domains/18-blockchain-tokenization.md)

## 17. Banking Data and Analytics

Banking data is a control-critical asset. This domain covers the lifecycle from source systems and databases to governed data products, risk reporting, analytics, AI and customer decisions. It distinguishes authoritative financial records from analytical copies and treats lineage, reconciliation, privacy, security and recovery as core design requirements.

**Full technical handbook:** [Banking Data and Analytics — Databases, Oracle, Data Engineering, Governance, Analytics and Security](https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/BANKING_DATA_AND_ANALYTICS.md)

**Interactive knowledge page:** [Banking Data and Analytics on the seven-language website](https://saeedvarvaee.github.io/awesome-banking/en/knowledge/banking-data-analytics/)

### 17.1 Banking Data Domains
- Party, customer, beneficial owner and counterparty data
- Accounts, deposits, products, facilities, loans and collateral
- Transactions, payment instructions, postings, reversals and settlement
- Finance, sub-ledgers, general ledger, accruals and provisions
- Credit, market, liquidity, operational and model-risk data
- Treasury, positions, market data, curves and funding
- AML, sanctions, fraud alerts, investigations and case data
- Channels, customer interactions, complaints and service operations
- Reference data, legal entity identifiers, calendars, currencies and rates

### 17.2 Database Types and Platforms

**Relational and transactional:** [Oracle AI Database 26ai](https://docs.oracle.com/en/database/oracle/oracle-database/26/) · [PostgreSQL](https://www.postgresql.org/docs/) · [Microsoft SQL Server](https://learn.microsoft.com/en-us/sql/sql-server/) · [IBM Db2](https://www.ibm.com/products/db2) · [MySQL](https://dev.mysql.com/doc/) · [MariaDB](https://mariadb.com/kb/en/documentation/)

**NoSQL and specialised:** [MongoDB](https://www.mongodb.com/docs/) · [Apache Cassandra](https://cassandra.apache.org/doc/latest/) · [Redis](https://redis.io/docs/latest/) · [Neo4j](https://neo4j.com/docs/) · [OpenSearch](https://opensearch.org/docs/latest/) · [Milvus](https://milvus.io/docs) · [Qdrant](https://qdrant.tech/documentation/)

**Analytical and cloud platforms:** [Snowflake](https://docs.snowflake.com/) · [Google BigQuery](https://cloud.google.com/bigquery/docs) · [Amazon Redshift](https://docs.aws.amazon.com/redshift/) · [Databricks](https://docs.databricks.com/) · [Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/) · [ClickHouse](https://clickhouse.com/docs) · [DuckDB](https://duckdb.org/docs/) · [Trino](https://trino.io/docs/current/)

**Lakehouse and storage:** [Apache Iceberg](https://iceberg.apache.org/docs/latest/) · [Delta Lake](https://docs.delta.io/) · [Apache Hudi](https://hudi.apache.org/docs/overview/) · [Apache Parquet](https://parquet.apache.org/docs/) · [Apache ORC](https://orc.apache.org/docs/)

### 17.3 Oracle and Enterprise Data Stack
- [Oracle AI Database](https://www.oracle.com/database/) and [Oracle Exadata](https://www.oracle.com/engineered-systems/exadata/)
- [Oracle Autonomous AI Database](https://www.oracle.com/autonomous-database/) and Autonomous AI Lakehouse
- [Oracle GoldenGate](https://docs.oracle.com/en/database/goldengate/) for replication and change data capture
- [Oracle Data Integrator](https://www.oracle.com/middleware/technologies/data-integrator.html) for data integration
- [Oracle Analytics](https://www.oracle.com/business-analytics/)
- [Oracle Data Safe](https://www.oracle.com/security/database-security/data-safe/)
- [Oracle Database Vault](https://www.oracle.com/security/database-security/database-vault/)
- [Oracle Key Vault](https://www.oracle.com/security/database-security/key-vault/)
- [Oracle Audit Vault and Database Firewall](https://www.oracle.com/security/database-security/audit-vault-database-firewall/)
- [Oracle Database Security Guide](https://docs.oracle.com/en/database/oracle/oracle-database/26/dbseg/introduction-to-oracle-database-security.html)

Feature availability, deployment options, licensing and security controls are version- and edition-specific. Vendor documentation is not independent proof of compliance or suitability.

### 17.4 Data Engineering and Integration
- **Ingestion and CDC:** [Oracle GoldenGate](https://docs.oracle.com/en/database/goldengate/), [Debezium](https://debezium.io/documentation/), [Kafka Connect](https://kafka.apache.org/documentation/)
- **Streaming:** [Apache Kafka](https://kafka.apache.org/documentation/), [Apache Flink](https://flink.apache.org/), [Apache Pulsar](https://pulsar.apache.org/docs/)
- **Distributed processing:** [Apache Spark](https://spark.apache.org/docs/latest/), [Ray](https://docs.ray.io/)
- **Orchestration:** [Apache Airflow](https://airflow.apache.org/docs/), [Dagster](https://docs.dagster.io/), [Prefect](https://docs.prefect.io/)
- **Transformation:** [dbt](https://docs.getdbt.com/), [SQLMesh](https://sqlmesh.readthedocs.io/)
- **Quality and testing:** [Great Expectations](https://docs.greatexpectations.io/), [Soda](https://docs.soda.io/), [Pandera](https://pandera.readthedocs.io/)
- **Catalogue and lineage:** [DataHub](https://datahubproject.io/docs/), [OpenMetadata](https://docs.open-metadata.org/), [OpenLineage](https://openlineage.io/docs/)
- **Observability:** [OpenTelemetry](https://opentelemetry.io/docs/), [Prometheus](https://prometheus.io/docs/), [Grafana](https://grafana.com/docs/)

### 17.5 Analytics, BI and Data Science
**Programming and analysis:** [Python](https://www.python.org/) · [R](https://www.r-project.org/) · [SQL](https://www.postgresql.org/docs/) · [Julia](https://julialang.org/) · [Pandas](https://pandas.pydata.org/) · [NumPy](https://numpy.org/) · [Polars](https://pola.rs/) · [scikit-learn](https://scikit-learn.org/)

**Business intelligence:** [Power BI](https://learn.microsoft.com/en-us/power-bi/) · [Tableau](https://www.tableau.com/) · [Looker](https://cloud.google.com/looker) · [Apache Superset](https://superset.apache.org/) · [Metabase](https://www.metabase.com/) · [Plotly](https://plotly.com/) · [Grafana](https://grafana.com/)

**Machine learning and MLOps:** [MLflow](https://mlflow.org/docs/latest/) · [Feast](https://docs.feast.dev/) · [Kubeflow](https://www.kubeflow.org/docs/) · [Evidently AI](https://docs.evidentlyai.com/) · [XGBoost](https://xgboost.readthedocs.io/) · [LightGBM](https://lightgbm.readthedocs.io/)

### 17.6 Governance, Quality and Regulatory Data

#### Excel and Power BI for banking analytics

- [Microsoft Excel training](https://support.microsoft.com/en-us/excel) — formulas, PivotTables, charts and spreadsheet workflows.
- [Power Query and Power Pivot in Excel](https://support.microsoft.com/en-us/excel/learn-to-use-power-query-and-power-pivot-in-excel) — repeatable ingestion, transformation and dimensional data models.
- [ExcelJet](https://exceljet.net/functions) — function reference and examples for financial and analytical formulas.
- [Excel Campus](https://www.excelcampus.com/free-training/) — advanced spreadsheet workflows, Power Query, PivotTables and VBA.
- [Microsoft Learn — Power BI](https://learn.microsoft.com/en-us/training/powerplatform/power-bi) — official training for data preparation, semantic models, DAX, reports and service deployment.
- [Power BI learning path directory](https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-learning-path-directory) — role-based progression from fundamentals to modelling, reporting and administration.
- [DAX Guide](https://dax.guide/) — independent function reference for DAX; verify complex behaviour against Microsoft documentation.
- [SQLBI training](https://www.sqlbi.com/training/) — deeper courses on DAX, data modelling and analytical engine behaviour.

**Banking dashboard design priorities**

Use a governed star schema with clearly defined fact grain and conformed dimensions. Separate actuals, budgets, forecasts and regulatory measures. Document KPI definitions such as net interest margin, cost-to-income ratio, non-performing loan ratio, liquidity coverage and deposit concentration. Apply row-level security, certified semantic models, refresh monitoring and data lineage. Never load identifiable customer or account data into public workspaces or personal accounts.


- [BCBS 239 — Risk Data Aggregation and Risk Reporting](https://www.bis.org/committees/bcbs/publications)
- [BCBS 239 implementation update, January 2026](https://www.bis.org/publications/implementation-principles-effective-risk-data-aggregation-and-risk-reporting-bcbs-239-principles)
- [Basel Framework](https://www.bis.org/basel_framework/)
- [NIST Cybersecurity Framework 2.0](https://www.nist.gov/cyberframework)
- [NIST SP 800-53 Rev. 5](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final)
- [ISO/IEC 27001](https://www.iso.org/standard/27001) · [DAMA International](https://www.dama.org/) · [EDM Council](https://edmcouncil.org/)

### 17.7 Database Security, Privacy and Defensive Testing
**Security engineering:** [Oracle AI Database 26ai Security](https://docs.oracle.com/en/database/oracle/oracle-database/26/security.html) · [PostgreSQL client authentication](https://www.postgresql.org/docs/17/client-authentication.html) · [OWASP Database Security](https://cheatsheetseries.owasp.org/cheatsheets/Database_Security_Cheat_Sheet.html) · [OWASP SQL Injection Prevention](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html) · [OWASP API Security Top 10](https://owasp.org/API-Security/) · [MITRE ATT&CK](https://attack.mitre.org/) · [NIST SP 800-53](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final)

Key controls include least privilege, MFA, privileged access management, network segmentation, secure configuration, parameterised queries, encryption in transit and at rest, HSM/KMS key custody, audit integrity, data masking, secrets management, patch management, immutable backups, recovery testing and third-party risk.

Threat scenarios to understand defensively include stolen credentials, excessive privileges, exposed databases and object stores, SQL/NoSQL injection, vulnerable drivers and extensions, compromised ETL identities, malicious insiders, backup leakage, ransomware, event tampering, cloud IAM compromise, API abuse, data poisoning and AI retrieval leakage.

Security testing must be authorised and scoped. Use synthetic data, isolated labs and vendor-supported assessment tooling. Do not test against live bank systems or access customer data without explicit written permission.

### 17.8 Banking Analytics Use Cases
- Credit risk: PD, LGD, EAD, vintage analysis, early warning and collections.
- Fraud: anomaly detection, behavioural analytics, graph analysis and case prioritisation.
- AML: transaction monitoring, entity resolution, typology coverage and investigation analytics.
- Customer: churn, lifetime value, segmentation, product holding and channel migration.
- Treasury: liquidity forecasting, deposit behaviour, funding concentration and IRRBB.
- Finance: profitability, cost allocation, reconciliation, close and regulatory returns.
- Payments: straight-through processing, failure rates, settlement and exception analytics.
- Operations: service levels, queue ageing, complaints, batch performance and incident trends.
- AI: model monitoring, explainability, drift, fairness, feature governance and human fallback.

### 17.9 Books and Academic References
- Martin Kleppmann — *Designing Data-Intensive Applications*
- Joe Reis and Matt Housley — *Fundamentals of Data Engineering*
- Alex Petrov — *Database Internals*
- Ralph Kimball and Margy Ross — *The Data Warehouse Toolkit*
- Bill Inmon — *Building the Data Warehouse*
- Thomas H. Davenport and Jeanne G. Harris — *Competing on Analytics*
- Foster Provost and Tom Fawcett — *Data Science for Business*
- Foued Saâdaoui, Yichuan Zhao and Hana Rabbouch (eds.) — *Data Analytics for Management, Banking and Finance*

### 17.10 Courses, Tutorials and Media
[Oracle University](https://education.oracle.com/) · [Microsoft Learn](https://learn.microsoft.com/training/) · [Databricks Academy](https://www.databricks.com/learn/training) · [Confluent Developer](https://developer.confluent.io/) · [dbt Learn](https://learn.getdbt.com/) · [MIT OpenCourseWare](https://ocw.mit.edu/) · [Data Engineering Podcast](https://www.dataengineeringpodcast.com/) · [The Analytics Engineering Podcast](https://podcasts.apple.com/us/podcast/the-analytics-engineering-podcast/id1574755368)

### 17.11 Practical Banking Data Projects
1. Build a synthetic bank data warehouse with customer, account, transaction, facility and balance facts.
2. Develop a reconciliation pipeline for payment instructions and ledger postings.
3. Produce an end-to-end BCBS 239 lineage map for a credit-risk exposure report.
4. Create an Oracle database security control matrix using official documentation.
5. Secure a local PostgreSQL lab with least-privilege roles, TLS, row-level security and backup recovery.
6. Build a Kafka/Flink event pipeline with schema validation, idempotent consumers and replay.
7. Create a data-quality suite for accuracy, completeness, validity, uniqueness and freshness.
8. Build synthetic credit vintage and fraud analytics with leakage controls and documented model limitations.
9. Compare Iceberg, Delta Lake and Hudi for a chosen bank workload and exact engine versions.
10. Threat-model a fictional bank data estate and document detection, containment and clean recovery.

### 17.12 Learning Sequence
SQL and relational modelling → banking data domains and accounting events → Oracle/PostgreSQL and database administration → Python and statistics → warehousing and dimensional modelling → ETL/ELT, CDC and streaming → governance, BCBS 239 and lineage → database security and privacy → banking analytics and machine learning → resilience, architecture and platform economics.

<!-- OPEN_SOURCE_PROJECTS:START -->

### Related project cross-references

- [#007 · OpenBB](#project-007)
- [#008 · FinGPT](#project-008)
- [#011 · FinRL-Meta](#project-011)
- [#012 · FinNLP](#project-012)
- [#013 · FinBERT](#project-013)
- [#017 · Microsoft Presidio](#project-017)
- [#018 · PyOD](#project-018)
- [#019 · XGBoost](#project-019)
- [#020 · LightGBM](#project-020)
- [#022 · River](#project-022)
- [#023 · Cleanlab](#project-023)
- [#072 · vectorbt](#project-072)
- [#079 · Backtrader](#project-079)
- [#084 · CLIMADA Petals](#project-084)
- [#086 · OS-Climate physrisk](#project-086)
- [#088 · Apache Kafka](#project-088)
- [#106 · yente](#project-106)
- [#107 · FollowTheMoney](#project-107)
- [#108 · Aleph](#project-108)
- [#109 · AML Platform (community project)](#project-109)
- [#131 · OS-Climate hazard](#project-131)
- [#136 · pyam IAMC](#project-136)
- [#140 · Cloud Energy](#project-140)

<!-- OPEN_SOURCE_PROJECTS:END -->


---

---

[← Previous: Artificial Intelligence in Banking](https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/domains/16-ai-banking.md) · [Next: Blockchain, Digital Assets and Tokenization →](https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/domains/18-blockchain-tokenization.md)
