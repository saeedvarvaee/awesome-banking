# Banking Architecture Explorer — initial scope

## Objective

Provide an open, static-first educational view of how a bank's logical technology responsibilities connect. The first release covers a generic core-banking transaction path and the cross-cutting control and data capabilities around it.

## Logical layers

1. Customer channels — branch, web, mobile, contact centre, relationship and business channels.
2. Integration and API — identity, API gateway, orchestration, validation, routing and event interfaces.
3. Core banking platform — customer/account records, product rules, transaction processing, limits, fees, interest and ledger posting.
4. Payment and external networks — card processing, domestic schemes, instant payments, correspondent banking and financial messaging.
5. Risk and control plane — access, segregation of duties, fraud, AML, sanctions, limits, monitoring and audit.
6. Data and reporting — operational data, event streams, reconciliation, analytics, management information and regulatory reporting.

The primary path is channels → integration → core platform → payment networks. Risk and control, and data/reporting, are cross-cutting rather than sequential processing stages.

## Important distinctions

- A core-ledger posting is not equivalent to clearing or settlement on an external payment network.
- The model is illustrative and logical. It is not a vendor architecture, implementation specification, or representation of any particular institution.
- Actual topologies differ by product, legal entity, jurisdiction, risk appetite, outsourcing model and technology estate.
- The page is an educational map, not a production banking design or operational-risk assessment.

## Evidence references

- CPMI, Harmonised ISO 20022 data requirements for enhancing cross-border payments: https://www.bis.org/publications/harmonised-iso-20022-data-requirements-enhancing-cross-border-payments-updated-report
- Basel Committee, Principles for operational resilience: https://www.bis.org/publications/202103-guidelines-principles-operational-resilience
- SWIFT, ISO 20022: https://www.swift.com/standards/iso-20022

These sources provide context for payment messaging and operational resilience. They do not certify the full logical architecture shown.

## Implementation

- Astro static route generated for all seven canonical locales.
- Native HTML `details/summary` controls provide progressive disclosure without client-side JavaScript.
- The diagram has a responsive CSS layout and an accessible text explanation.
- No backend, database, React hydration, Three.js runtime or paid API is required.
- The first version uses a two-dimensional logical model. Three-dimensional rendering is deferred until it adds measurable explanatory value.

## Transaction lifecycle boundaries

A simplified payment journey may involve several distinct events:

1. A customer channel captures an instruction and the integration layer authenticates, validates and routes it.
2. The core banking platform evaluates account state, product rules, limits and available funds, then records the bank-side transaction according to its posting model.
3. A payment message or instruction is sent to the relevant internal processor, domestic scheme, card network, correspondent or other external rail.
4. The external arrangement performs its own acceptance, clearing and settlement steps. Timing, finality and failure handling depend on the scheme, instrument, jurisdiction and participant roles.
5. The bank reconciles external confirmations and settlement positions against its own transaction and ledger records.

This sequence is deliberately simplified. Not every product follows the same order, and some systems use asynchronous events, pending states, reversals, holds or separate ledgers. The explorer does not model those product-specific state machines.
