# Phase 02 — Banking Research & Practice

**Status:** Initial research foundation  
**Version:** 1.0  
**Prepared:** 2026-12-08  
**Scope:** Research content architecture and first evidence-backed records  
**Relationship to Phase 01:** Additive. The 35-domain knowledge hub remains the foundation and is not replaced.

## 1. Purpose

Phase 02 connects the existing knowledge catalogue and research-publication index to applied analysis of banks, business models, technology programmes, failures, payment infrastructure and national banking systems.

The governing standard is:

> A research record must make its question, evidence, reporting period, analytical interpretation and limitations inspectable.

The existence of a route, template or source link is not evidence that a research topic has been completed.

## 2. Content architecture

The initial content model is maintained in `src/data/research-practice.ts`. It separates reusable records from Astro presentation.

Initial sections:

- Global Banking Case Studies
- Banking Business Models
- Digital Banking Transformation
- Emerging Banking Technology Research
- Banking Failure & Lessons Learned
- Banking Benchmarking
- Country Banking Analysis
- Banking Practice Guides

The existing `/research/` and `/research/publications/` routes remain intact. Phase 02 has its own route namespace under `/[locale]/research-practice/` and is linked from the existing Research & Data desk.

## 3. Evidence classification

| Class | Evidence type | Typical material |
|---|---|---|
| A | Official primary documentation | Regulator decisions, official annual reports, audited disclosures, official project records |
| B | Peer-reviewed academic research | Journal articles and peer-reviewed academic publications |
| C | Independent institutional research | Central banks, international organisations and independent public institutions |
| D | Credible industry analysis | Named professional research with disclosed methods |
| E | Secondary commentary | News, opinion and commentary |

The class describes source type, not quality, truth or endorsement. A source may support only a narrow claim. Institution-reported results are attributed to the institution and are not presented as independent causal evidence.

## 4. Required record fields

Each record should include:

1. Stable identifier and title.
2. Research category.
3. Publication or review status.
4. Reporting or observation period.
5. Research question.
6. Institutional, market or technical context.
7. Analysis separated from reported facts.
8. Documented outcomes, where available.
9. Limitations and comparability constraints.
10. Transferable lessons.
11. Primary references with publisher and publication date.
12. Evidence class for each source.

For a case study, the institutional profile and strategic context must be supported by sources. For a failure analysis, confirmed regulatory findings must be distinguished from management statements and editorial interpretation.

## 5. Quantitative evidence rules

- Never invent missing values, dates, denominators or causal relationships.
- Record the reporting period and the entity perimeter.
- Distinguish group-level metrics from country, subsidiary, segment or product metrics.
- Distinguish gross customer acquisition from net customer growth.
- Distinguish the share of digital transactions or sales from profitability, cost savings or customer welfare.
- Do not combine revenue, net interest income, operating income, accounting profit and cash flow.
- Preserve source units and definitions. Convert currencies only when the exchange-rate date and method are disclosed.
- Where a metric is not published, state that it is not publicly disclosed in the reviewed sources.

## 6. Technology maturity labels

Use one of the following labels and cite the evidence:

- **Production:** available in a live operational environment for a defined scope.
- **Limited production:** live for a restricted product, customer segment, geography or participant group.
- **Pilot:** controlled live or near-live test with limited scope.
- **Proof of concept:** technical feasibility demonstration without routine customer or production operation.
- **Research:** proposal, laboratory work or analytical exploration.
- **Discontinued:** formally stopped or no longer maintained.
- **Unverified:** public evidence is insufficient to classify maturity.

A project announcement does not establish production deployment. A pilot does not establish scalability or commercial sustainability.

## 7. Benchmarking protocol

Before comparing institutions, define:

- The comparison question and peer group.
- Indicator definition, numerator and denominator.
- Reporting period and consolidation perimeter.
- Currency, unit and inflation treatment where relevant.
- Primary data source and collection date.
- Missing-data and restatement treatment.
- Known regulatory, accounting and market differences.

No composite score or ranking should be published until its dimensions, weights, evidence rules, sensitivity and limitations are documented. Qualitative comparison is preferable to false precision.

## 8. Country profile protocol

Country profiles must identify the central bank, prudential supervisor, conduct regulator, major payment systems, major institutions and the applicable legal framework. Distinguish national rules from regional regimes such as the EU banking union and euro-area monetary policy.

Every profile must show its review date. Current legal requirements must be checked against the regulator’s live materials before operational use.

## 9. Editorial workflow

1. **Draft:** contributor supplies the question, scope, sources and methodology.
2. **Source review:** reviewer checks primary references, dates and claim-to-source alignment.
3. **Analytical review:** reviewer checks definitions, calculations, assumptions and causal language.
4. **Risk and jurisdiction review:** specialist checks regulatory and operational claims where relevant.
5. **Language review:** translation is reviewed separately from factual review.
6. **Publication:** only approved records are labelled reviewed. Unreviewed submissions remain clearly marked.
7. **Maintenance:** sources, dates, broken links and changed institutional rules are rechecked.

The current Phase 02 records are editorially curated initial publications. They should not be described as peer-reviewed academic research or externally audited.

## 10. Known coverage at initial release

The initial implementation contains three institution case studies, four business-model analyses, four digital-transformation assessments, five emerging-technology assessments, one failure analysis, one benchmarking methodology, three country profiles and three practice guides.

This is a coherent foundation, not comprehensive global coverage. No country ranking, universal technology maturity score or causal estimate is claimed.

## 11. Contribution requirements

Contributors should submit a research question, defined scope, source list, evidence classification, reporting period, analytical method, limitations and author details. Claims must be traceable to the cited source. Sponsored content and conflicts of interest must be disclosed.

Reusable templates are maintained in `docs/templates/`:
- `CASE_STUDY.md`
- `BUSINESS_MODEL_ANALYSIS.md`
- `TECHNOLOGY_ASSESSMENT.md`
- `COUNTRY_PROFILE.md`
- `RESEARCH_REPORT.md`
- `PRACTICE_GUIDE.md`

Suggested templates:

- Case study: institution, strategic context, initiative, economics, outcomes, limitations and lessons.
- Business model: value proposition, customer segments, revenue, costs, funding, distribution, operations, technology, regulation, risks and scalability.
- Technology assessment: problem, architecture, maturity, controls, implementation cost, outcomes and failure modes.
- Country profile: institutions, regulation, payments, market structure, reforms, data and jurisdictional limitations.
- Research report: question, scope, methodology, evidence, analysis, findings, limitations and references.

## 12. Next research priorities

1. Expand country profiles using central-bank and regulator datasets.
2. Add bank-level business-model economics using audited segment disclosures.
3. Develop reproducible benchmarking datasets with explicit definitions.
4. Add further verified failure cases and independent post-implementation reviews.
5. Extend coverage of AI governance, tokenised deposits, RWA custody and payment-system interoperability.
6. Add a native-language review workflow before describing translated content as complete.
