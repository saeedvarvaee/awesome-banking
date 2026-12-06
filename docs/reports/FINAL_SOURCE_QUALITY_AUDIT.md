# Final Source Quality Audit — Research Governance Workstream

**Audit date:** 2026-12-07  
**Branch:** `research/source-quality-engine-2026-12-07`  
**Status:** Implementation delivered to an isolated branch; CI and production publication remain pending.

## 1. Executive result

The research-governance workstream adds a documented methodology, type-specific evaluation policy, editorial integrity rules, selected primary-source directories, a 35-domain coverage baseline, a source-quality scorecard and a deterministic parity validator.

It builds on existing repository controls rather than duplicating the current provenance and catalogue-quality systems. It does not claim that every resource has been independently verified or that the platform is research-complete.

## 2. Baseline

The measured baseline is documented in [INITIAL_SOURCE_QUALITY_AUDIT.md](INITIAL_SOURCE_QUALITY_AUDIT.md). It records 482 unique knowledge resources, 479 provenance/evidence records, 145 last-verified dates, 20 structured research records, 13 DOI records, 418 bookshelf rows, 140 open-source catalogue entries, 132 unique GitHub repositories and 37 dated institution-register records.

## 3. Implemented in this branch

- Research methodology and evidence hierarchy.
- Type-specific source evaluation and scoring policy.
- Editorial research, copyright, conflict-of-interest and translation policy.
- Selected directory of international institutions, central banks, supervisors and standards bodies.
- Regulatory and standards reference guide with version and jurisdiction caveats.
- Academic research discovery and DOI verification directory.
- Official open-data and API directory.
- Open-source software assessment policy and catalogue baseline.
- Domain-tag coverage across all 35 domains.
- Initial audit, verification report, scorecard, link-health boundary and README/website parity rules.
- Identified three legal-resource provenance gaps and deliberately left them unfilled: `iran-interest-free-law`, `iran-central-bank-law-2023` and `iran-late-payment-circular`. Their current destinations are secondary legal databases/aggregators; first-party official records were not established.
- Deterministic Node.js validator and a dedicated, action-SHA-pinned GitHub Actions workflow.

## 4. Five-audit status

| Audit | Status | Evidence boundary |
|---|---|---|
| Authenticity and provenance | Partial | Registry provenance measured; every underlying item not independently re-authenticated. |
| Scientific and methodological quality | Pending | No article-by-article methodology review of all research resources. |
| Banking-domain relevance | Partial | Domain tags counted; full editorial relevance review remains open. |
| Currency and regulatory accuracy | Partial | Selected official current pages reviewed; all regulatory instruments and jurisdictions not exhaustively audited. |
| Adversarial independent review | Pending | No independent external reviewer participated in this workstream. |

## 5. Automation

Added `scripts/check-research-governance.mjs`, which checks the presence of the research documents, unique resource IDs, all 35 domain-tag counts, baseline report parity and the rule that an unsupported platform score must be withheld.

Added `.github/workflows/research-governance.yml`, a separate pull-request and manual workflow. It uses pinned action SHAs and uploads a machine-readable audit artifact. It validates documentation/data parity; it does not fetch external websites or independently verify factual claims.

## 6. Test results

- Research-governance workflow run #3 on commit `06d5dda98a6b3400a4caa6d16b84c1a0d8e0b208`: **failed** on three report-parity regexes. The run output confirmed all source metrics, unique IDs and 35 domain rows were calculated correctly. The failures were caused by literal inline-code delimiters in three report labels not being matched by the validator.
- Remediation: corrected Markdown inline-code escaping in the reports and changed the validator to match the literal `lastVerified` and `lastChecked` field labels.
- Post-remediation source inspection on current branch head `2fe3a3f167a72b7b36c1894b0e822bc10a0ed22e`: **11/11 baseline label patterns match**, all 35 domain-tag counts match the canonical source, and 482 resource IDs are unique. This is a deterministic parity recheck, not a rerun of the GitHub Actions workflow.
- Citation metadata workflow run #1113 on the earlier PR head: passed.
- CodeQL workflow run #197 on the earlier PR head: passed.
- Repository quality gate run #1064: cancelled before a completed result.
- Lighthouse PR audit run #188: cancelled before a completed result.
- Research-governance workflow run #13: the dedicated **Research governance parity** job completed successfully, reported `failures: []`, validated all 35 domain rows and 15 required documents, and uploaded the `research-governance-audit` artifact. The enclosing workflow was later marked cancelled after subsequent PR updates, but the audit job and artifact completed successfully.
- Citation metadata workflow run #1124: passed.
- Repository quality gate run #1075: in progress at the last check; no completed result is claimed.
- CodeQL run #208: in progress at the last check; no completed result is claimed.
- Lighthouse run #199: cancelled before a completed result.
- These runs were associated with the previous branch head `8b59036e16776951d37bcec47ff5c1abebb080a`. A fresh run is required for the current documentation-only head before merge.
- External full-Markdown link audit: not run.
- Live website deployment: not performed by this branch.
- Native-speaker translation review: not performed.
- Human book-edition and image-rights review: not performed.

No unexecuted test is reported as passed. The latest exact PR head still requires a fresh CI run before merge.

## 7. Remaining critical work

1. Confirm research-governance run #13 passes on the exact branch head. Repair any remaining failures.
2. Run the complete repository quality gate and browser suite on the exact candidate commit.
3. Perform article-level verification for all research records, including Crossref/DataCite agency selection and correction/retraction status.
4. Review the 418 book records for edition, publisher, ISBN, lawful access and image rights.
5. Review high-impact regulatory instruments by jurisdiction and effective date.
6. Expand series-level dataset metadata and comparability notes.
7. Complete record-level software licence and security review.
8. Conduct native-speaker semantic review and independent editorial review.
9. Re-run the source and domain audits after those reviews, then update README and website claims.

## 8. Release decision

**Not approved for a scientific-maturity or production-release claim.**

The branch delivers a research-governance foundation and transparent baseline. Merge, production deployment and a final platform score require successful CI, current evidence and completion or explicit acceptance of the outstanding review work.
