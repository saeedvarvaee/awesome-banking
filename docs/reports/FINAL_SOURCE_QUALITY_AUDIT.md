# Final Source Quality Audit

**Audit date:** 2026-12-08  
**Baseline branch:** `main`  
**Baseline commit:** `7d54aa6e313edeb190233db9ee75e0cccb87986c`  
**Status:** Source-governance implementation prepared on a current-main branch; exact-head CI validation is pending.

## 1. Executive result

This workstream adds an evidence hierarchy, research methodology, type-specific source evaluation, editorial integrity rules, selected institutional and academic source directories, a 35-domain coverage baseline, source-quality reports and a deterministic parity validator.

It extends the existing knowledge and provenance model. It does not certify the factual accuracy, legal status, currentness, scientific quality or licensing of every catalogue entry.

## 2. Measured source baseline

Counts were recalculated from the current main-branch source files before preparing this implementation:

| Measure | Current count | Interpretation |
|---|---:|---|
| Canonical knowledge resources | 482 | Unique resource records |
| Records with provenance object and first-party evidence URL | 479 | Provenance metadata coverage, not full claim verification |
| Records with provenance review history | 482 | Review events may concern metadata or links only |
| Records with lastVerified date | 145 | A date does not imply every field was reviewed |
| Structured research publications | 20 | Separate publication catalogue |
| Publications with DOI | 13 | DOI metadata present |
| Publications with per-record lastVerified | 0 | Verification-date gap remains |
| Illustrated bookshelf rows | 418 | Separate from the knowledge-resource count |
| Open-source catalogue entries | 140 | Project entries |
| Unique GitHub repositories | 132 | Some catalogue entries refer to the same repository |
| Institution-register records with lastChecked | 37 | Dated register metadata |

Domain-tag counts are discovery counts. Records can be cross-listed, so the counts are not additive and must not be interpreted as domain maturity scores.

## 3. Implemented governance controls in this workstream

- Research methodology and evidence hierarchy.
- Type-specific source evaluation criteria.
- Editorial, copyright, conflict-of-interest and translation policies.
- Selected directories for institutional, academic, regulatory, standards, data/API and open-source sources.
- 35-domain coverage baseline.
- Resource verification, link-health and source-quality reports.
- README and website source-parity rules.
- A Node.js validator that checks document presence, unique resource IDs, all 35 domain counts, baseline report parity and scorecard limitations.
- A required research-governance job in the pull-request quality workflow.

## 4. Explicit unresolved gaps

- The 482 resources have not all undergone individual source-by-source factual verification.
- Provenance metadata is not a substitute for content review, legal analysis, licence review or peer review.
- The 20 research-publication records require record-level metadata and verification-date improvement.
- The 418 book records require publisher, edition, ISBN, rights and access verification where those facts are not yet established.
- The three Iranian legal records `iran-interest-free-law`, `iran-central-bank-law-2023` and `iran-late-payment-circular` remain without established first-party official provenance. No unsupported official source is substituted.
- The link-health report does not claim a current external scan unless a dated run and its result are attached.
- Native-speaker and professional translation review remains distinct from machine-assisted translation.
- No independent external reviewer has certified the overall research quality.

## 5. Scoring and publication boundary

No numerical platform-wide quality or maturity score is published. The current evidence supports source counts, metadata coverage and qualitative gaps, not a defensible composite score across all 35 domains.

A future score must disclose its rubric, sample, domain-specific applicability, source-level review coverage, uncertainty and critical gaps. A weighted average must not hide a failure in a critical domain.

## 6. Automation boundary

The validator checks repository structure and report parity. It does not fetch external websites, verify legal facts, establish source authenticity, determine peer-review status or review the substantive accuracy of research.

The automated job is a quality control for the repository, not a substitute for editorial judgment.

## 7. Release status

- Source files and reports: added to the current-main implementation branch.
- Exact-head repository quality gate: pending.
- Exact-head research-governance parity: pending.
- Exact-head CodeQL and citation checks: pending.
- Production deployment: not claimed.
- External factual verification: not claimed.
