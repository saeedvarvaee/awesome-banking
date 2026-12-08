# Global Banking Content Excellence — Domain and Localization Inventory

**Snapshot date:** 2026-12-09  
**Audited ref:** `main`  
**Audited commit:** `e6b8b52fa3c5621856fad4f3675dea19140bca2e`  
**Scope:** Structural inventory of all 35 canonical domain guides, locale configuration, existing audit workstreams and their validation evidence.

## 1. Executive result

All 35 canonical domain documents are present under `docs/domains/`. A static inventory of those files found:

- 35 of 35 domain documents present.
- 35 of 35 contain the documented Google Translate bridge.
- 1,240,091 UTF-8 file bytes across the 35 documents.
- 4,312 Markdown link occurrences. This is a count of link instances, not unique URLs and not a claim that every destination is live or authoritative.
- 674 Markdown headings at levels 2–4.
- 444 occurrences of four-digit years in the 2000s. These are textual year mentions, not necessarily publication or verification dates.

The repository locale registry declares seven locales: English, Persian, Arabic, Simplified Chinese, Spanish, Hindi and French. Persian and Arabic are configured RTL. The domain-guide translation bridge points to Google Translate and explicitly states that English is authoritative and machine translation requires verification.

**Conclusion:** the repository has seven-language routing and machine-assisted discovery, but the inspected domain guides are not seven fully translated, independently reviewed editions. Native-speaker review remains an outstanding quality gate.

## 2. Domain inventory

The following measurements were obtained by fetching each canonical Markdown file from the audited `main` commit and counting UTF-8 bytes, Markdown link occurrences, Markdown headings (`##` through `####`) and textual year tokens (2000–2099).

| # | Domain document | Bytes | Link occurrences | H2–H4 headings | Year tokens |
|---:|---|---:|---:|---:|---:|
| 01 | Banking Fundamentals | 17,954 | 36 | 14 | 3 |
| 02 | Central Banking | 27,537 | 115 | 19 | 2 |
| 03 | Commercial and Retail Banking | 34,914 | 59 | 22 | 9 |
| 04 | Corporate and Investment Banking | 25,804 | 24 | 22 | 2 |
| 05 | Islamic Banking | 45,811 | 46 | 27 | 14 |
| 06 | Banking Accounting | 25,921 | 57 | 21 | 7 |
| 07 | Regulation and Supervision | 37,176 | 68 | 19 | 19 |
| 08 | Risk Management | 30,210 | 69 | 25 | 16 |
| 09 | Treasury and ALM | 32,189 | 48 | 18 | 11 |
| 10 | Financial Markets | 30,918 | 48 | 18 | 10 |
| 11 | Payments Infrastructure | 51,941 | 45 | 23 | 3 |
| 12 | Digital Banking | 13,091 | 41 | 11 | 6 |
| 13 | FinTech | 12,399 | 35 | 10 | 1 |
| 14 | Open Banking | 21,094 | 38 | 16 | 4 |
| 15 | Core Banking | 17,670 | 45 | 10 | 0 |
| 16 | AI in Banking | 38,501 | 86 | 12 | 8 |
| 17 | Banking Data and Analytics | 15,159 | 116 | 14 | 1 |
| 18 | Blockchain and Tokenization | 19,778 | 49 | 8 | 0 |
| 19 | AML and KYC | 11,163 | 29 | 6 | 0 |
| 20 | Cybersecurity and Resilience | 26,935 | 73 | 9 | 7 |
| 21 | Trade Finance | 25,963 | 48 | 20 | 1 |
| 22 | Sustainable Finance | 27,053 | 60 | 5 | 9 |
| 23 | Financial Inclusion | 18,997 | 86 | 12 | 1 |
| 24 | Banking Research | 16,118 | 174 | 15 | 0 |
| 25 | Banking Software | 42,969 | 324 | 24 | 0 |
| 26 | Financial Datasets | 28,408 | 202 | 17 | 1 |
| 27 | Developer Resources | 9,107 | 89 | 8 | 0 |
| 28 | Books | 215,463 | 482 | 49 | 166 |
| 29 | Courses | 52,057 | 225 | 21 | 1 |
| 30 | Media | 18,826 | 103 | 13 | 0 |
| 31 | Associations | 61,912 | 238 | 21 | 5 |
| 32 | Careers | 25,265 | 52 | 28 | 0 |
| 33 | Regional Banking | 74,366 | 464 | 56 | 135 |
| 34 | Glossaries | 41,466 | 266 | 25 | 1 |
| 35 | Open Source | 45,956 | 372 | 36 | 1 |
| **Total** | **35 documents** | **1,240,091** | **4,312** | **674** | **444** |

These figures are structural diagnostics only. High link volume, document length, heading count or year mentions do not establish completeness, accuracy, source quality or editorial maturity. In particular, the Books and Regional Banking guides are substantially larger than several other guides and merit proportional maintenance and metadata review.

## 3. Seven-locale coverage assessment

| Locale | Registry | Direction | Domain-guide delivery | Editorial status |
|---|---|---|---|---|
| English (`en`) | Present | LTR | Canonical source | Authoritative source |
| Persian (`fa`) | Present | RTL | Google Translate bridge | Native review not evidenced |
| Arabic (`ar`) | Present | RTL | Google Translate bridge | Native review not evidenced |
| Simplified Chinese (`zh-cn`) | Present | LTR | Google Translate bridge | Native review not evidenced |
| Spanish (`es`) | Present | LTR | Google Translate bridge | Native review not evidenced |
| Hindi (`hi`) | Present | LTR | Google Translate bridge | Native review not evidenced |
| French (`fr`) | Present | LTR | Google Translate bridge | Native review not evidenced |

The locale registry establishes routing and language metadata. It does not establish full translation coverage. The domain Markdown files inspected in this audit expose machine translation rather than maintained native-language editions.

The Phase 01 audit in PR #271 separately records generated topic/resource localization and localized search behavior. It reports 35 categories, 659 topics and 677 resource titles in the generated locale registry, while explicitly identifying Google Translate as the generation method and native-speaker review as pending. Those figures describe generated localization records, not fully translated domain-guide prose.

## 4. Existing workstreams and overlap controls

Two open pull requests already cover material parts of the requested transformation:

### PR #271 — Phase 01 content, localization, search and QA

- Branch: `audit/phase-01-content-localization-qa`
- Head at inspection: `f6e1c1cffa5fca26f3bf502f3907e44667b97a65`
- Includes a domain-by-domain structural/editorial assessment of all 35 canonical guides.
- Fixes search results to use existing localized resource titles and summaries.
- The external Markdown/book/data link audit and CodeQL completed successfully on the inspected head.
- The repository quality gate and Lighthouse run on that head were cancelled. A previous head had successful runs, but those do not replace exact-head validation.
- The report explicitly leaves native-speaker review, representative seven-locale browser QA and live Pages verification outstanding.

### PR #262 — Research governance and source quality

- Branch: `research/source-quality-engine-2026-12-07`
- Head at inspection: `f01670d77f6169ef9db09bd7b264538eda0a8d70`
- Adds evidence hierarchy, type-specific source evaluation, research and editorial policy, a 35-domain tag-coverage baseline, audit reports and a deterministic parity validator.
- Reports 482 unique knowledge resources, 479 provenance/evidence records, 145 last-verified dates, 20 structured research records, 13 DOI records, 418 bookshelf rows and 140 open-source catalogue entries representing 132 unique GitHub repositories.
- The report explicitly says these are source-file counts, not proof that every item was independently verified.
- On the inspected head, the research-governance parity workflow, repository quality gate, CodeQL, Lighthouse and citation metadata checks completed successfully.
- The PR was open and reported as not mergeable at inspection. Its base SHA predates the audited `main` commit.

These pull requests must be reconciled before overlapping files are changed. This workstream does not duplicate their research-governance implementation, modify their branches, merge them or claim their results apply to the current `main` head.

## 5. Resource validation — what is and is not established

The repository contains provenance and catalogue validation mechanisms. PR #262 adds a deterministic source-to-report parity check and documents the limitations of that check. PR #271 records a successful external Markdown/book/data link audit on its own branch head.

The following claims are **not** established by the current audit:

- That all 4,312 Markdown link occurrences resolve successfully on the current `main` head.
- That every destination is a first-party, authoritative or current source.
- That every legal, regulatory or standards statement has been checked against the applicable jurisdiction and effective date.
- That every research item has been checked for DOI correctness, peer-review status, correction or retraction.
- That all 418 bookshelf entries have publisher, edition, ISBN, rights and legitimate-access metadata independently verified.
- That a reachable URL proves the accuracy or continuing maintenance of the linked resource.

A link checker is necessary but insufficient. URL availability, source authenticity, authority, relevance, currency, licence/access and factual accuracy must remain separate review dimensions.

## 6. Required completion gates

1. Reconcile PR #262 and PR #271 against the current `main` head, resolving stale-base and overlapping-file risks without force-pushing or modifying unrelated branches.
2. Run the full repository quality gate and external-link audit against the exact candidate commit.
3. Review all resource records using the type-specific evidence policy, prioritizing missing provenance, old verification dates, legal/regulatory sources and high-impact banking standards.
4. Review the 35 domain guides for factual currency and domain-specific coverage, preserving jurisdiction, publication date, effective date and source-type distinctions.
5. Establish native-speaker review records for Persian, Arabic, Simplified Chinese, Spanish, Hindi and French. Record reviewer, date, locale, domain, terminology decisions and review status.
6. Run browser-based checks for all seven locale routes, including RTL, keyboard navigation, mobile and desktop layouts, canonical/alternate links and search behavior.
7. Re-run every required check on the exact final PR head. Do not treat earlier branch runs as evidence for a newer commit.
8. Keep deployment and merge separate from PR validation. No production release is implied by this report.

## 7. Audit method and limitations

The 35-file inventory was obtained from the GitHub repository contents at the audited commit. Counts were computed from the Markdown source text using simple pattern matching. They are reproducible inventory indicators, not semantic analysis. The audit did not fetch or classify every external destination and did not independently verify every statement.

The PR and workflow statuses above are snapshots from the time of inspection. GitHub status can change after this report is written. Re-check the exact PR head and required checks before merge.

## 8. Completion status

- [x] Inventory all 35 canonical domain documents.
- [x] Measure document size, link occurrences, headings and year-token distribution.
- [x] Inspect the seven-locale registry and the domain-guide translation bridge.
- [x] Identify overlapping content/localization and research-governance workstreams.
- [x] Record validation evidence and distinguish exact-head passes from cancelled or historical runs.
- [ ] Complete source-by-source verification across all catalogs.
- [ ] Complete native-speaker review for all six non-English locales.
- [ ] Complete seven-locale browser QA on the candidate build.
- [ ] Reconcile and validate the final integrated PR head.
- [ ] Obtain human review and approval before merge or deployment.
