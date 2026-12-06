# Source Quality Scorecard

**Snapshot date:** 2026-12-07  
**Status:** Baseline established; numerical quality scores withheld where evidence is insufficient.

## 1. Platform evidence

| Control area | Observed evidence | Assessment |
|---|---|---|
| Canonical resource identity | 482 unique IDs in the knowledge registry | Implemented baseline |
| Source provenance | 479 records have provenance/evidence URL | 3 records need provenance follow-up |
| Review history | 482 records have provenance review history | History exists; scope is not full content verification |
| Last-verified dates | 145 of 482 knowledge records | Incomplete freshness coverage |
| Academic metadata | 20 records, 13 DOI records | Small curated sample |
| Academic verification dates | 0 of 20 have \`lastVerified\` | Material gap |
| Book catalogue | 418 illustrated rows | Bibliographic, edition, access and image-rights review incomplete |
| Software discovery | 140 entries / 132 unique GitHub repositories | Discovery baseline; not a security certification |
| Institution registers | 37 dated records | Curated index, not exhaustive global coverage |
| Automated quality controls | Identifier, parity, provenance and link checks in repository | Useful structural controls; editorial judgment remains manual |

## 2. Scoring policy

The universal 100-point model is defined in \`docs/research/SOURCE_EVALUATION_POLICY.md\`. A score is permitted only when the resource-type-specific mandatory evidence is available. If not, use **Not enough evidence**.

## 3. Platform score

**Overall score: Not enough evidence.**

A numerical score out of 10 is intentionally withheld. The baseline does not include a complete record-level review of 482 resources, all 35 domain collections, all external Markdown links, all 20 research records, the 418 book editions and rights, or independent review of translations and regulatory applicability. Assigning a weighted number now would create false precision.

## 4. Critical blockers to a defensible score

- Per-record verification dates and scope.
- Article-level academic publication status and correction/retraction checks.
- Regulatory version, effective date and jurisdiction coverage.
- Dataset series-level metadata and comparability review.
- Book edition identity, bibliographic metadata, lawful access and image-rights evidence.
- Software licence and security evidence at record level.
- Full domain maturity assessment with applicability-adjusted weights.
- Independent human review for semantic translation and substantive editorial claims.

## 5. Release rule

A high average cannot override a critical failure. The project must disclose coverage, unknowns, unresolved records and the exact commit/workflow evidence used for every release claim.
