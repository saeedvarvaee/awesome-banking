# Final Source Quality Audit — Research Governance Workstream

**Audit date:** 2026-12-07  
**Branch:** \`research/source-quality-engine-2026-12-07\`  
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

Added \`scripts/check-research-governance.mjs\`, which checks the presence of the research documents, unique resource IDs, all 35 domain-tag counts, baseline report parity and the rule that an unsupported platform score must be withheld.

Added \`.github/workflows/research-governance.yml\`, a separate pull-request and manual workflow. It uses pinned action SHAs and uploads a machine-readable audit artifact. It validates documentation/data parity; it does not fetch external websites or independently verify factual claims.

## 6. Test results

- Repository-wide quality gate: not run in this authoring environment.
- New research-governance workflow: pending execution on the pull request.
- Local Node.js execution: not available against the complete repository checkout in this environment.
- External full-Markdown link audit: not run.
- Live website deployment: not performed by this branch.
- Native-speaker translation review: not performed.
- Human book-edition and image-rights review: not performed.

No unexecuted test is reported as passed.

## 7. Remaining critical work

1. Run the new workflow on the exact branch head and repair any failures.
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
