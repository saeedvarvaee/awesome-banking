# Stage 3 — source quality and catalogue integrity

This control set separates machine-verifiable facts from editorial judgments.

## Automated coverage

- `scripts/check-resource-links.mjs` checks canonical knowledge resources, first-party provenance evidence URLs, research publication destinations and metadata endpoints, software repositories and release pages, the 140-entry open-source project catalogue, financial dataset source/API/methodology URLs, institution-register URLs, monetary-authority homepages, and every illustrated book-cover URL in Domain 28's canonical bookshelf.
- `scripts/check-catalogue-quality.mjs` validates DOI syntax and DOI/URL consistency, ISBN-13 check digits, ISBN-to-cover identifier consistency, canonical/mirror parity, repeated title-author pairs, duplicate DOI values, required software licence metadata, institution-register review dates, and provenance/verification coverage.
- The scheduled link monitor records per-catalogue coverage and per-URL outcomes in `reports/resource-link-health.json`.
- The required quality gate writes `reports/catalogue-quality-audit.json` as an inspectable audit artifact.

## Interpretation rules

HTTP 200 is reachability evidence only. It does not establish that a page is authoritative, current, accurate, open access, or legally reusable. HTTP 403, 429, timeouts and server errors are inconclusive rather than confirmed broken links. Only confirmed 404/410 responses fail the link monitor.

DOI syntax validation is not DOI registration validation. The quality audit resolves Crossref API records for DOI entries and compares the registered title with the catalogue title. A 404 is treated as an unregistered DOI; rate limits and server/network failures are inconclusive. Title mismatches are flagged for editorial review, not silently overwritten. DataCite records require the corresponding DataCite endpoint when a catalogue uses that registration agency. ISBN checksums validate identifier structure, not edition identity. A cover URL keyed by ISBN is a useful matching signal but is not a visual proof that the image depicts the correct edition.

A primary-source classification requires an appropriate first-party publisher, regulator, standards body, official data portal, author or institutional archive. Secondary commentary may be useful context but must not be represented as primary evidence. Legal access labels must distinguish open full text, library lending, publisher preview, abstract/metadata, and subscription-only access.

Repeated title-author pairs can be deliberate cross-listings across subject groups. They are reported for editorial review and must not be automatically deleted. Repeated ISBNs and image URLs are likewise flagged for context-sensitive review.

Licence metadata is not legal advice and must not be inferred from public availability. Repository SPDX labels do not cover every dependency, bundled asset, hosted service, or third-party dataset. The 140-entry open-source discovery catalogue does not yet store per-record licence or access fields; upstream repository licence metadata is checked separately by the GitHub maintenance workflow. The 376-book catalogue has a general copyright/access policy but does not yet classify lawful access status on every individual title. These are explicit editorial follow-up gaps, not completed rights clearances. Book-cover display does not grant republication rights.

## Human review still required

The following cannot be honestly certified by an HTTP checker or a checksum:

1. Whether each book image visually matches the precise edition and format listed.
2. Whether every research item is the strongest available primary source rather than a review, abstract or secondary account.
3. Whether every description accurately reflects the cited source.
4. Whether copyright, database rights, image licences, publisher terms and jurisdiction-specific access restrictions permit each proposed use.
5. Whether a metadata change on a publisher page represents a substantive edition change.

Record these judgments with a dated review event and a supporting first-party source. Never backfill a verification date merely because an automated job ran.
