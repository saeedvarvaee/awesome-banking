# Developer Lab — runnable banking engineering projects

These seven small projects turn the Developer Lab tracks into executable exercises. They use synthetic data only. They do not connect to a bank, process customer information or make production decisions.

Run each project from the repository root unless its command says otherwise.

| Track | Starter file | Run command | Deliverable |
|---|---|---|---|
| Python | [credit_risk.py](python/credit_risk.py) | `python examples/developer-lab/python/credit_risk.py` | `portfolio-risk-report.csv` |
| Java | [PaymentLedger.java](java/PaymentLedger.java) | `cd examples/developer-lab/java && javac PaymentLedger.java && java PaymentLedger` | Console ledger validation report |
| JavaScript | [payments_dashboard.mjs](javascript/payments_dashboard.mjs) | `node examples/developer-lab/javascript/payments_dashboard.mjs > payments-operations-dashboard.csv` | `payments-operations-dashboard.csv` |
| TypeScript | [open_banking.ts](typescript/open_banking.ts) | `npx --yes --package typescript tsc examples/developer-lab/typescript/open_banking.ts --target ES2022 --module commonjs --strict --outDir /tmp/awesome-banking-open-banking && node /tmp/awesome-banking-open-banking/open_banking.js > open-banking-api-contract.json` | `open-banking-api-contract.json` |
| Go | [reconciliation.go](go/reconciliation.go) | `go run examples/developer-lab/go/reconciliation.go` | `reconciliation-exceptions.csv` |
| Rust | [ledger_validator.rs](rust/ledger_validator.rs) | `rustc examples/developer-lab/rust/ledger_validator.rs -o /tmp/ledger-validator && /tmp/ledger-validator` | `ledger-validation-summary.json` |
| SQL | [bank_performance.sql](sql/bank_performance.sql) | `sqlite3 banking.db < examples/developer-lab/sql/bank_performance.sql` | Query output for NIM, NPL ratio and sector concentration |

## Suggested extension work

1. Replace the sample records with a larger synthetic dataset.
2. Add boundary and invalid-input tests.
3. Record assumptions, units, rounding and data lineage.
4. Add reconciliation, audit logging and reproducible output.
5. Explain why an educational proxy is not a regulatory or production model.

Never paste confidential bank, customer, account or counterparty data into these exercises.
