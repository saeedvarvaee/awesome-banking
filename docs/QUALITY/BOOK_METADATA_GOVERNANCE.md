# Book metadata governance standard

Status: policy baseline and audit contract
Effective review date: 2026-12-07
Canonical catalogue: `src/content/bookshelf.md`
Mirrored catalogue: `docs/domains/28-books.md`

## Purpose

The bookshelf is a discovery catalogue, not a rights registry or a claim that every displayed cover is edition-verified. Bibliographic completeness, edition identity, lawful access, provenance and verification freshness are separate properties. A record must not be described as fully verified merely because its ISBN checksum passes or its image URL returns HTTP 200.

## Required record fields

For every new or materially revised title, preserve the current three-column catalogue structure and include explicit, machine-readable labels in the bibliographic note:

- `ISBN-13: 978...` — the identifier for the exact edition being described. Do not copy an ISBN from a visually similar cover or another edition.
- `Publisher: ...` — the publisher/imprint shown by the authoritative edition record. Do not infer the publisher from a URL hostname.
- `Edition: ...` — edition/format statement, or `Edition: Not stated by source` where the publisher does not specify one.
- `Year: YYYY` — publication year for that edition, not the original work's first-publication year unless clearly labelled.
- `Access: ...` — one of `Open full text`, `Library / preview`, `Publisher / author`, or `Research record`.
- `Access basis: ...` — rights-holder, repository licence/terms, controlled lending, preview-only, purchase page, or other precise basis. Use `Not assessed` until reviewed.
- `Source: https://...` — a stable publisher, author, national-library, WorldCat, Google Books or other authoritative bibliographic record.
- `Verified: YYYY-MM-DD` — date a human or documented automated process checked the exact edition metadata and destination. This is not the book's publication date.

Example note (replace values only after checking the cited record):

`Publisher: Example Academic Press; Edition: 2nd edition; Year: 2024; ISBN-13: 9780000000000; Access: Publisher / author; Access basis: publisher catalogue and purchase/preview page; Source: https://publisher.example/book; Verified: 2026-12-07`

The example is illustrative and is not a real bibliographic record.

## Evidence hierarchy

1. Publisher's exact product/edition page or publisher catalogue.
2. National library authority/catalogue record or a major research-library catalogue.
3. WorldCat or Google Books record with matching title, author, publisher, year and ISBN.
4. Author's official bibliography or institutional repository.
5. Secondary booksellers only as corroboration, never as the sole authority when a primary record exists.

For ISBN checks, use the identifier of the edition actually linked. A valid ISBN-13 checksum establishes syntactic validity only. It does not prove title, author, publisher, edition, cover-image match or legal access.

## Access and copyright controls

- A publisher page, preview, abstract, catalogue entry or Google Books snippet is not open full text.
- A library catalogue record does not mean the user can borrow the item remotely.
- Controlled digital lending is not equivalent to unrestricted download.
- Open access must be supported by a rights-holder or repository statement and, where applicable, a licence or terms page.
- Do not link to unauthorized scans or mirror commercial ebooks.
- Cover availability and the right to reproduce cover artwork are distinct questions. Keep cover source and reuse basis separate.

## Verification and change control

- Re-verify links and edition metadata at least annually, and sooner when a publisher changes the page, an edition is replaced, or a reader reports a mismatch.
- Never refresh `Verified` dates in bulk without actually checking the records.
- Preserve the previous value in the pull-request diff when correcting an ISBN, publisher, edition or access claim.
- If evidence is unavailable, leave the field explicitly unknown or `Not assessed`; do not fill gaps by inference.
- Keep the canonical bookshelf and Domain 28 mirror byte-for-byte aligned for illustrated catalogue rows.
- Intentional cross-listing across subject sections is allowed. Duplicate title/author or ISBN detection must produce review candidates, not automatic deletion.

## Current baseline and known limitation

The 2026-12-06 bookshelf audit and cover audit report different catalogue totals (376 and 418 illustrated rows). The current main branch commit added 42 titles to Section 01, so the 376-row audit is stale relative to the 418-row cover audit and must be reconciled. The current validator checks row parity, basic structure, ISBN-13 checksums and cover-URL/ISBN consistency, but those checks do not prove edition identity or rights.

The audit script added with this policy reports explicit field coverage without inventing missing metadata. Missing publisher, edition, rights-basis, provenance or verification-date fields are warnings for editorial remediation, not fabricated defaults.

## Acceptance criteria

A book metadata tranche is complete only when:

1. Canonical and mirrored rows match exactly.
2. Every ISBN is valid and supported by the exact edition's authoritative evidence.
3. Publisher, edition/year and source are recorded or explicitly marked unavailable from the checked source.
4. Access classification and its legal basis are assessed separately.
5. Verification date reflects a real check.
6. Cover art is matched to the same edition or clearly treated as an unverified placeholder.
7. The audit report and PR evidence identify unresolved records without silently deleting or overstating them.

## Build-time cover provenance and rights status

The Section 01 resolver emits a separate `reports/book-cover-audit.json` artifact. The metadata governance check consumes that artifact and records:

- The number of catalogue covers processed.
- The number of external publisher/library/retailer cover records with source URLs.
- The number of original SVG placeholders generated by this repository.
- The number of local assets created for the static site.
- Whether an explicit republication-rights record exists.

A source label or source URL is provenance evidence, not a copyright licence. The current build-time cover audit distinguishes 44 third-party cover images from 6 original generated placeholders. The third-party cover images remain rights-unverified until a publisher licence, public-domain status, compatible open licence or other documented permission is recorded. Do not describe them as rights-cleared.

The generated SVG placeholders are identified as original project artwork and are not represented as publisher covers. The report must preserve this distinction.

## Current measured metadata gaps

The first governance report on the current catalogue found 345 of 418 records with an identifiable ISBN-13, 63 with an explicit publisher, 57 with an edition or explicit edition mention, and no explicit publication-year, access-classification, access-basis, provenance-source or verification-date fields across the complete catalogue. These are measured gaps, not values to be inferred.

| Metadata field | Records with explicit value | Coverage |
|---|---:|---:|
| ISBN-13 | 345 / 418 | 82.5% |
| Publisher | 63 / 418 | 15.1% |
| Edition or explicit edition mention | 57 / 418 | 13.6% |
| Publication year | 0 / 418 | 0% |
| Access classification | 0 / 418 | 0% |
| Access basis | 0 / 418 | 0% |
| Explicit bibliographic provenance source | 0 / 418 | 0% |
| Verification date | 0 / 418 | 0% |
| Third-party cover rights verified | 0 / 44 | 0% |

The 44 source-linked third-party cover records have asset provenance, but that does not constitute a redistribution licence. The 6 generated placeholders are project-created artwork. The governance gate currently warns on missing historical metadata and fails on malformed or contradictory data. It must not be described as a completed bibliographic or rights-clearance audit.

The quality gate reports these gaps as warnings while still failing on malformed ISBNs, inconsistent mirrored rows, missing required title/author/cover fields, invalid explicit source URLs and invalid explicit dates. Enrichment must use publisher, ISBN agency or library-catalogue evidence and preserve a source reference for every added fact.
