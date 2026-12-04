# Resource coverage snapshot

**Snapshot date:** 2026-12-04  
**Canonical registry:** `src/data/knowledge.ts`  
**Records:** 112 unique resource records across 35 canonical domains  
**Localized summaries:** 112 records × 6 non-English locales

This report measures direct taxonomy references, not resource quality, depth, independence or completeness. A single record may be tagged to several domains, so the category counts do not sum to the total number of resources. The counts cover only canonical records in `src/data/knowledge.ts`; category-specific learning sequences, curated reading links and practical exercises in `src/data/category-guides.ts` are a separate editorial layer and are not included in these counts.

| Domain ID | Resource references |
|---|---:|
| banking-fundamentals | 3 |
| central-banking | 33 |
| commercial-retail-banking | 28 |
| corporate-investment-banking | 2 |
| islamic-banking | 2 |
| banking-accounting | 4 |
| regulation-supervision | 27 |
| risk-management | 21 |
| treasury-alm | 2 |
| financial-markets | 13 |
| payments-infrastructure | 13 |
| digital-banking | 6 |
| fintech | 4 |
| open-banking | 5 |
| core-banking | 7 |
| ai-banking | 2 |
| banking-data-analytics | 2 |
| blockchain-tokenization | 5 |
| aml-kyc | 5 |
| cyber-resilience | 6 |
| trade-finance | 5 |
| sustainable-finance | 3 |
| financial-inclusion | 12 |
| banking-research | 31 |
| banking-software | 11 |
| financial-datasets | 22 |
| developer-resources | 15 |
| books | 4 |
| courses | 9 |
| media | 3 |
| associations | 3 |
| careers | 2 |
| regional-banking | 9 |
| glossaries | 1 |
| open-source | 8 |

## Priority gaps

- **Books and reading lists:** central banking now includes publisher-verified monetary economics textbooks; the broader books domain still needs an edition-aware reading catalogue across all banking subjects.
- **Glossaries and reference libraries (1):** needs a dedicated, maintained terminology source with definitions and clear institutional provenance.
- **Treasury and ALM (2):** now has Basel liquidity principles and the Reserve Bank of India’s 2025 ALM directions. Further work should add authoritative material on IRRBB, funds transfer pricing, behavioural modelling and contingency funding.
- **Media (2):** now includes BIS and IMF podcast directories. Coverage should be expanded only with consistently maintained institutional or expert channels.
- **Associations (3):** now includes IIF, IBFed and EBF. Regional banking associations and specialist treasury, risk and payments bodies remain underrepresented.
- **Banking data analytics and AI (2 each):** BCBS 239 and NIST AI RMF improve the foundational coverage, but applied banking case studies, model governance and implementation material remain thin.

## Editorial acceptance rule

Do not add records merely to raise a category count. A proposed source must be relevant to the category, attributable to an identifiable publisher, reachable at its canonical destination, described without marketing claims, and tagged only where it adds substantive value. Preserve uncertainty: unknown license, jurisdiction, maintenance status or review date must remain unset.

## Reproducibility

The counts above are derived from the `categories` and `resources` arrays in `src/data/knowledge.ts`. The data validator checks unique IDs and URLs, localized summaries, category references, optional metadata and date formats. Update this snapshot whenever the canonical registry changes materially.
