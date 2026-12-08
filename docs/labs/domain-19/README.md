# Domain 19 Financial Crime Investigation Lab

All scenarios and records in this directory are fictional and synthetically authored. Names, institutions, identifiers, dates and amounts do not refer to real customers, banks or investigations. The exercises teach detection, evidence assessment and control improvement, not evasion or criminal conduct.

## Lab protocol

Retain original inputs, document transformations and assumptions, distinguish facts from hypotheses, consider benign explanations, and state what additional evidence is required. An alert, anomaly score, network link or model output is a lead for human review, never proof of wrongdoing.

## Ten practical exercises

### 01 — Suspicious transaction analysis
**Objective:** assess whether synthetic payments merit enhanced review under a stated risk policy. **Scenario:** a fictional bank monitoring team receives payments with unusual timing, counterparties and stated purposes. **Dataset:** synthetic/transactions.csv. **Task:** profile activity, identify outliers, group related payments, compare activity with the limited customer profile and document alternative explanations. **Method:** data validation, descriptive statistics, peer grouping and time-window analysis. **Deliverable:** alert disposition table, evidence log and investigation memorandum. **Evaluation:** reproducibility, rationale, false-positive treatment and evidential limits. **Limitations:** no real customer baseline or external corroboration. **Ethics:** do not infer criminality from geography or one unusual payment.

### 02 — Related-party lending investigation
**Objective:** identify governance and concentration questions in a synthetic loan book. **Scenario:** an internal auditor reviews lending to entities that may share owners or directors. **Dataset:** synthetic/loans.csv and synthetic/ownership.csv. **Task:** map disclosed relationships, compare approval dates and terms, review collateral fields and identify missing approvals or potential concentration. **Method:** entity matching, relationship mapping and policy comparison. **Deliverable:** connected-party map, exception register and evidence request list. **Evaluation:** correct joins, transparent thresholds and distinction between a relationship and a policy breach. **Limitations:** the ownership register is incomplete. **Ethics:** related-party status is not itself misconduct.

### 03 — Beneficial ownership mapping
**Objective:** understand ownership chains and uncertainty in ultimate beneficial ownership analysis. **Scenario:** a fictional corporate customer has multiple direct and indirect shareholders. **Dataset:** synthetic/ownership.csv. **Task:** draw ownership paths, calculate illustrative indirect interests where possible, flag gaps and distinguish legal ownership from control indicators. **Method:** graph representation, path tracing and source-quality grading. **Deliverable:** ownership chart, calculation sheet and information request list. **Evaluation:** arithmetic accuracy, assumptions and uncertainty labels. **Limitations:** legal tests vary by jurisdiction and may include control beyond shareholding. **Ethics:** a name match alone cannot establish beneficial ownership.

### 04 — Corporate network analysis
**Objective:** use graph analysis to prioritize review of connected entities. **Scenario:** investigators examine relationships among companies, directors, accounts and counterparties. **Dataset:** synthetic/ownership.csv and synthetic/transactions.csv. **Task:** build a typed network, identify high-connectivity nodes, inspect paths and compare signals with documentary support. **Method:** heterogeneous graph modelling, component analysis, entity-resolution review and manual validation. **Deliverable:** annotated network diagram and ranked questions for investigators. **Evaluation:** correct edge semantics, explainable ranking and false-link review. **Limitations:** network proximity does not establish common control or intent. **Ethics:** avoid guilt by association.

### 05 — Procurement fraud indicators
**Objective:** test procurement controls and identify anomalies for audit follow-up. **Scenario:** a fictional bank reviews vendor awards and invoices. **Dataset:** synthetic/procurement.csv. **Task:** review repeated vendor identifiers, bid patterns, approval segregation, invoice duplication and price deviations against a fictional policy. **Method:** duplicate detection, exception sampling and control walkthrough questions. **Deliverable:** exception log, control-gap assessment and audit test plan. **Evaluation:** accurate matching, defensible thresholds and actionable recommendations. **Limitations:** a small sample cannot prove collusion or quantify loss. **Ethics:** preserve confidentiality and procedural fairness.

### 06 — Financial statement and journal-entry anomalies
**Objective:** identify accounting entries that merit corroboration. **Scenario:** a finance control team reviews a synthetic general-ledger extract. **Dataset:** synthetic/journal_entries.csv. **Task:** test unusual posting times, manual entries, round amounts, account combinations and reversals near a reporting date. **Method:** stratified testing, rule-based exceptions and corroboration against source documents. **Deliverable:** tested-entry schedule, evidence request list and control observations. **Evaluation:** reproducible selection and balanced alternative explanations. **Limitations:** unusual entries may be legitimate; supporting documents are omitted. **Ethics:** preserve the audit trail.

### 07 — Trade finance discrepancy analysis
**Objective:** compare synthetic trade records for inconsistencies requiring documentary review. **Scenario:** a trade-finance team reviews applications, invoices and shipping summaries. **Dataset:** synthetic/trade_documents.csv. **Task:** compare invoice, shipment and payment fields, identify inconsistent descriptions, values, dates and counterparties. **Method:** field reconciliation, reference matching and independent source confirmation. **Deliverable:** discrepancy matrix and verification checklist. **Evaluation:** completeness and separation of mismatch from intent. **Limitations:** original transport and customs documents are not included. **Ethics:** comply with trade, privacy, sanctions and recordkeeping rules.

### 08 — AML alert investigation
**Objective:** practice consistent, evidence-led alert triage and disposition. **Scenario:** an analyst receives a fictional alert with customer context and transaction history. **Dataset:** synthetic/transactions.csv and this guide's fictional policy assumptions. **Task:** verify data integrity, reconstruct activity, identify missing context, record plausible explanations and propose escalation or closure with reasons. **Method:** structured case review, source logging and four-eyes review. **Deliverable:** alert worksheet and escalation rationale. **Evaluation:** completeness, proportionality and auditability. **Limitations:** this does not reproduce any jurisdiction's reporting threshold. **Ethics:** actual reporting decisions belong to authorized personnel under applicable law.

### 09 — Funds-flow reconstruction
**Objective:** reconstruct a bounded synthetic flow and show evidential limits. **Scenario:** an investigator reconciles movements across a small set of fictional accounts. **Dataset:** synthetic/transactions.csv. **Task:** build a time-ordered flow, reconcile amounts, identify unmatched movements and distinguish observation from inference. **Method:** transaction graph, balance reconciliation and sensitivity checks. **Deliverable:** funds-flow chart, reconciliation schedule and limitations statement. **Evaluation:** arithmetic accuracy, traceability and treatment of missing records. **Limitations:** the dataset does not establish beneficial ownership or purpose. **Ethics:** use authorized records and preserve chain of custody.

### 10 — Internal control assessment
**Objective:** assess design and operating effectiveness of controls in a fictional bank process. **Scenario:** auditors review access, approvals, reconciliation and exception handling. **Dataset:** control matrix and exception records described in this guide, with the other synthetic files as examples. **Task:** map risks to controls, distinguish design gaps from operating failures, assess segregation of duties and propose remediation. **Method:** walkthrough, control mapping, sample testing and root-cause analysis. **Deliverable:** risk-control matrix, test results, findings and remediation proposal. **Evaluation:** linkage between risk and control, test evidence and measurable remediation. **Limitations:** this is not an assurance opinion on a real institution. **Ethics:** maintain independence and report through authorized governance channels.

## Dataset dictionary

| File | Main fields | Exercises |
|---|---|---|
| synthetic/transactions.csv | transaction_id, customer_id, counterparty_id, timestamp, amount, currency, channel, country, reference | 1, 4, 8, 9 |
| synthetic/loans.csv | loan_id, borrower_id, approval_date, amount, rate, collateral_value, approver_id, status | 2 |
| synthetic/ownership.csv | entity_id, related_entity_id, relationship_type, ownership_percent, effective_date | 2, 3, 4 |
| synthetic/procurement.csv | tender_id, vendor_id, bid_amount, award_amount, approver_id, invoice_id, invoice_date | 5 |
| synthetic/journal_entries.csv | entry_id, account_code, debit, credit, posting_date, user_role, description | 6 |
| synthetic/trade_documents.csv | trade_id, invoice_value, shipment_value, currency, goods_description, origin, destination, document_date | 7 |

## Common assessment rubric

Score each dimension from 0 to 4: data integrity; method reproducibility; evidence traceability; alternative explanations; legal and ethical handling; communication and limitations. A high score requires a defensible process, not a high number of alerts.

## Synthetic-data notice

These records are invented and intentionally small. They are not statistically representative, do not encode a real institution's typologies and must not be used to train production models or make customer decisions.
