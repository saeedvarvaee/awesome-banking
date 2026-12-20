# Banking Risk & Prudential Simulation Lab

## Scope and status

The Risk Lab is a static, browser-side educational calculator. It accepts synthetic assumptions and computes deterministic ratios and scenario deltas. It does not send inputs to a server, persist user data, classify regulatory exposures, generate regulatory returns or represent a bank's actual risk position.

## Calculation catalogue

- CET1 ratio = CET1 capital / risk-weighted assets.
- Tier 1 ratio = (CET1 + Additional Tier 1) / risk-weighted assets.
- Total capital ratio = (Tier 1 + Tier 2) / risk-weighted assets.
- Educational comparison targets use Basel minimums of 4.5%, 6% and 8%, with a separately configurable capital conservation buffer added to each target. Jurisdictional buffers, systemic surcharges, transitional arrangements, deductions and capital instrument eligibility are not modelled.
- Simplified LCR = eligible HQLA / (gross 30-day outflows − eligible inflows), with inflows capped at 75% of gross outflows. HQLA must be supplied after haircuts and composition caps. Asset eligibility and Level 1/2 limits are not calculated.
- Simplified NSFR = user-supplied available stable funding / user-supplied required stable funding. Both inputs must already reflect applicable regulatory factors; asset and liability classifications are not implemented.
- One-period undiscounted expected loss = PD × LGD × EAD. This is not an IFRS 9 allowance calculation and does not model staging, lifetime term structures, scenario weighting, cash-flow timing, effective-interest-rate discounting or collateral cash flows.
- Stress scenarios expose editable adverse and severe PD multipliers, RWA shocks and deposit-runoff assumptions. The engine also accepts deterministic scenario overrides for reproducible tests. Fixed LGD, EAD, inflow-retention and HQLA-loss multipliers are disclosed in the implementation. Scenario overrides validate all multipliers as finite values between 0 and 10, RWA increases and deposit runoff between 0 and 5, and liquidity-loss share and inflow retention between 0 and 1. These shocks are illustrative, not calibrated macroeconomic scenarios or supervisory tests.
- Reverse-stress proxy: the capital-loss amount that exhausts the configured CET1 target headroom is exposed as a threshold. This is not a full reverse stress methodology. Scenario outputs are deterministic sensitivities, not calibrated macroeconomic scenarios or supervisory tests.

## Regulatory and methodological references

- Basel Committee on Banking Supervision, Basel Framework: https://www.bis.org/committees/bcbs/basel-framework
- Risk-based capital requirements: https://www.bis.org/committees/bcbs/basel-framework/standard/rbc
- Liquidity Coverage Ratio: https://www.bis.org/committees/bcbs/basel-framework/standard/lcr
- Net Stable Funding Ratio: https://www.bis.org/committees/bcbs/basel-framework/standard/nsf
- IMF, IFRS 9 Implementation from the Perspective of Banking Supervisors (2026): https://www.imf.org/-/media/files/publications/tnm/2026/english/tnmea2026004.pdf

The Basel Framework is maintained and may change. Users must consult the effective standard and their local supervisor before applying a requirement to an institution.

## Input and data model

All monetary amounts use one user-consistent unit within each calculation. The interface does not convert currencies. PD and LGD are decimal probabilities from 0 to 1. HQLA, ASF and RSF are aggregate values supplied after relevant regulatory adjustments. Sample inputs are synthetic.

## Precision, validation and edge cases

Pure functions reject non-finite, negative and out-of-range values. Zero denominators return null rather than infinity or a fabricated ratio. Missing, negative, out-of-range and non-finite inputs are rejected. Arithmetic overflow is rejected rather than displayed as Infinity or NaN. Results are rounded to six decimal places internally. CSV exports use the current calculated results.

## Limitations and non-claims

The Risk Lab is not a regulatory calculator, bank capital planning platform, liquidity risk engine, IFRS 9 model, credit decisioning system, audited model, supervisory stress test or production risk management system. It does not implement jurisdiction-specific requirements, regulatory reporting templates, model governance, backtesting, validation, independent review or institutional data lineage. Do not enter confidential customer, counterparty or bank data.

## Verification

Run \`node --test scripts/lib/risk-engine.test.mjs\`, \`npm run check\`, \`npm run test:site\` and \`npm run build\`. Tests cover threshold arithmetic, inflow caps, zero denominators, invalid probabilities and scenario determinism.
