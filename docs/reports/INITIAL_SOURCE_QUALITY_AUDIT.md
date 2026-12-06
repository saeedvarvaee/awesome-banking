# Initial Source Quality Audit

**Audit date:** 2026-12-07  
**Baseline:** `main` at the branch point used for `research/source-quality-engine-2026-12-07`  
**Method:** Direct inspection of canonical source files and deterministic counts. This is an initial baseline, not a final scientific certification.

## 1. Inventory

| Measure | Observed count | Canonical source |
|---|---:|---|
| Unique knowledge-resource IDs | 482 | `src/data/knowledge.ts` |
| Resources with provenance object and first-party evidence URL | 479 | `src/data/knowledge.ts` |
| Resources with provenance review history | 482 | `src/data/knowledge.ts` |
| Resources with a `lastVerified` date | 145 | `src/data/knowledge.ts` |
| Structured research publications | 20 | `src/data/research-publications.json` |
| Research publications with DOI | 13 | `src/data/research-publications.json` |
| Research publications with `lastVerified` field | 0 | `src/data/research-publications.json` |
| Illustrated bookshelf rows | 418 | `src/content/bookshelf.md` |
| Software comparison records | 12 | `src/data/software-comparison.json` |
| Open-source discovery entries | 140 | `src/data/open-source-projects.json` |
| Unique GitHub repositories in that catalogue | 132 | `src/data/open-source-projects.json` |
| Institution-register records with `lastChecked` | 37 | `src/data/institution-directories.ts` |

Counts are source-file counts, not counts of individually validated or scientifically reviewed records. Provenance review history records metadata actions; it does not mean the underlying content, licence, legal status or every description was reviewed.

## 2. Existing controls observed

- `scripts/check-catalogue-quality.mjs` validates ISBN-13 checksum structure, selected book mirror parity, DOI syntax and DOI/URL consistency, duplicate DOI values, Crossref metadata for configured Crossref endpoints, selected software licence fields, register review dates and provenance coverage.
- `scripts/check-resource-links.mjs` checks configured canonical resource and evidence destinations, with conservative treatment of 403, 429 and transient responses.
- `scripts/check-open-source-projects.mjs` and `scripts/sync-open-source-projects.mjs` support repository catalogue validation and synchronization.
- `docs/QUALITY/SOURCE_QUALITY_STAGE3.md` explicitly records the difference between automated checks and human review.
- `.github/workflows/quality-gate.yml` runs the catalogue quality audit and uploads its JSON artifact.

## 3. Main deficiencies

1. 3 of 482 knowledge resources do not have a provenance object/evidence URL. They are:
   - `iran-interest-free-law` — `law-ir.ir` legal database; the official Persian gazette or government-hosted source was not established.
   - `iran-central-bank-law-2023` — `irancodify.com` legal-content aggregator; a first-party Majlis or official-gazette record was not established.
   - `iran-late-payment-circular` — `hoghogh.ai` legal-content aggregator; the original Central Bank circular was not established.
   These records remain without provenance rather than assigning a third-party mirror as first-party evidence.
2. Only 145 of 482 knowledge resources carry a `lastVerified` date. The existence of review history is not equivalent to a current destination or content verification.
3. None of the 20 structured research records carries a per-record `lastVerified` date. The catalogue does not currently establish peer-review status for every item.
4. The research-publication catalogue is a small selection and should not be presented as comprehensive coverage of banking scholarship.
5. The 418-row bookshelf requires record-level bibliographic, edition, access and image-rights review. The separate bookshelf audit documents that cover availability is not proof of edition match or republication permission.
6. The 140-entry open-source catalogue has 132 unique repositories; catalogue-level licence and security assurance must not be inferred from repository visibility or activity.
7. The 35-domain tag distribution is highly uneven. The discovery report records counts and gaps, but maturity scores are withheld until the rubric can be applied with evidence.
8. Existing automated checks do not verify every external URL in every domain Markdown file, nor do they establish scientific validity, legal applicability, native-language translation quality or independent expert review.

## 4. Historical link-monitor evidence

The repository's maintenance documentation records a historical 4 December 2026 run that checked 229 canonical resource URLs: 206 responded successfully, 0 were confirmed 404/410, and 23 were inconclusive. This is a dated historical snapshot, not a live 7 December result and not coverage of all external links in all 35 domain guides.

## 5. Baseline decision

The platform has meaningful provenance, identifier, link-monitoring and CI foundations. It is not yet defensible to describe all resources as scientifically verified or the full collection as research-complete. Continue with record-level verification, domain-specific discovery, regulatory version control, rights review and a reproducible final audit.
