.headers on
.mode column

PRAGMA foreign_keys = ON;
DROP TABLE IF EXISTS loans; -- Demo-only schema; run with sqlite3 :memory: to avoid touching user databases.
DROP TABLE IF EXISTS interest_income;
DROP TABLE IF EXISTS interest_expense;
DROP TABLE IF EXISTS earning_assets;

CREATE TABLE loans (
  loan_id TEXT PRIMARY KEY,
  sector TEXT NOT NULL,
  outstanding_balance NUMERIC NOT NULL CHECK (outstanding_balance >= 0),
  status TEXT NOT NULL CHECK (status IN ('performing', 'non-performing'))
);
CREATE TABLE interest_income (period TEXT NOT NULL, amount NUMERIC NOT NULL CHECK (amount >= 0));
CREATE TABLE interest_expense (period TEXT NOT NULL, amount NUMERIC NOT NULL CHECK (amount >= 0));
CREATE TABLE earning_assets (period TEXT NOT NULL, average_balance NUMERIC NOT NULL CHECK (average_balance > 0));

INSERT INTO loans VALUES
 ('SYN-L001', 'manufacturing', 500000, 'performing'),
 ('SYN-L002', 'retail', 180000, 'non-performing'),
 ('SYN-L003', 'technology', 920000, 'performing'),
 ('SYN-L004', 'retail', 300000, 'performing');
INSERT INTO interest_income VALUES ('2026-Q1', 42000);
INSERT INTO interest_expense VALUES ('2026-Q1', 17000);
INSERT INTO earning_assets VALUES ('2026-Q1', 1250000);

SELECT 'Net interest margin (NIM)' AS metric,
       ROUND(100.0 * (income.amount - expense.amount) / assets.average_balance, 4) AS value_percent
FROM interest_income income
JOIN interest_expense expense USING (period)
JOIN earning_assets assets USING (period);

SELECT 'Non-performing loan ratio (NPL)' AS metric,
       ROUND(100.0 * SUM(CASE WHEN status = 'non-performing' THEN outstanding_balance ELSE 0 END)
       / NULLIF(SUM(outstanding_balance), 0), 4) AS value_percent
FROM loans;

SELECT sector,
       SUM(outstanding_balance) AS exposure,
       ROUND(100.0 * SUM(outstanding_balance) / (SELECT SUM(outstanding_balance) FROM loans), 2) AS portfolio_share_percent
FROM loans
GROUP BY sector
ORDER BY exposure DESC;
