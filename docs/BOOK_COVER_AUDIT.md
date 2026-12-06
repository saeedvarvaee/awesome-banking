# Book cover and bibliographic metadata audit

Audit date: 2026-12-07

## Scope and source of truth

This audit covers the 418 illustrated catalogue rows in:

- `src/content/bookshelf.md` — canonical bookshelf source.
- `docs/domains/28-books.md` — mirrored public domain document.

The two files contain the same 418 illustrated rows in the same order. The book route also presents eight featured titles separately, so its current rendered catalogue consists of 418 grouped catalogue entries plus eight featured cards.

## Current measured coverage

| Metric | Count |
|---|---:|
| Canonical catalogue entries | 418 |
| Unique normalized book titles | 403 |
| Unique title-author pairs | 404 |
| Entries with a cover-image URL | 418 |
| Unique cover-image URLs | 399 |
| Entries with an identifiable ISBN-13 | 345 |
| Unique ISBN-13 identifiers | 326 |
| ISBN-13 identifiers repeated across entries | 16 |
| ISBN-13 checksum failures | 0 |
| Section 01 catalogue entries | 50 |
| Section 01 unique titles | 50 |
| Section 01 new ISBN-13 identifiers | 42 |
| Section 01 unique new ISBN-13 identifiers | 42 |
| Section 04 catalogue entries | 50 |
| Section 04 unique titles | 50 |
| Section 04 unique ISBN-13 identifiers | 50 |
| Rows with missing title, author, publisher/access link, or cover URL | 0 |

Repeated titles and ISBNs are not automatically treated as duplicate records. The same work can legitimately appear in multiple subject sections, and edition-specific records can have distinct ISBNs and cover URLs. The quality check therefore preserves cross-listing while detecting malformed ISBNs and disagreements between an ISBN in the bibliographic note and an ISBN-keyed cover URL.

Seventy-three catalogue rows do not currently expose an ISBN-13 in either the bibliographic note or an ISBN-keyed cover URL. They remain valid catalogue entries, but their bibliographic metadata is less complete and should be enriched from publisher or library catalogue evidence before an ISBN is added.

## Focused validation of Section 01

The **Banking fundamentals and bank management** collection contains exactly 50 entries and 50 distinct titles. The 42 additions each carry one checksum-valid ISBN-13 identifier, with no ISBN repeated among the additions. One previously existing entry, *An Introduction to Banking*, was also enriched with a verified third-edition ISBN. Section 01 now exposes 44 distinct ISBN-13 identifiers. The list combines international textbooks and specialist handbooks with explicitly identified India-focused titles. Those jurisdiction-specific examples should not be read as universal regulatory guidance.

## Focused validation of Section 04

The **Bank executives, founders and financial leadership biographies** collection contains 50 entries, 50 unique titles and 50 unique ISBN-13 identifiers. All 50 ISBN check digits pass validation, and each row has a title link, author, publisher/access destination and ISBN-keyed cover URL. This is a subset of the 418-row catalogue, not an additional 50 rows.

## Corrections made in this audit

Four record-level corrections were applied to both source files:

1. **Investment Banking: Valuation, LBOs, M&A, and IPOs, 3rd Edition** — corrected the ISBN to `9781119706182`, matching the publisher's third-edition record and the cover URL. [Wiley publisher record](https://www.wiley.com/en-us/investment-banking-valuation-lbos-m-a-and-ipos-3rd-edition-p-9781119706182).
2. **The Millionaire Real Estate Investor** — corrected the ISBN to `9780071446372`, matching the bibliographic record and cover identifier. [Google Books record](https://books.google.com/books/about/The_Millionaire_Real_Estate_Investor.html?id=YLnyvQAACAAJ).
3. **Nudge: The Final Edition** — corrected the ISBN to `9780300262285`, matching the library catalogue record and cover identifier. [National Institute of Informatics catalogue](https://ci.nii.ac.jp/ncid/BC08670901).
4. **Lords of Finance: The Bankers Who Broke the World** — replaced the incorrectly reused *The Alchemists* cover identifier with `9780143116806` and linked the exact Penguin Random House edition. [Penguin Random House publisher record](https://www.penguinrandomhouse.com/books/297027/lords-of-finance-by-liaquat-ahamed/9780143116806/).

## Interpretation and limitations

- The counts above are deterministic metadata measurements from the current source files, not a visual review of 418 physical cover images.
- A syntactically valid ISBN does not prove that the linked image depicts the exact edition. Edition matching still requires publisher or library evidence.
- A unique URL does not prove that a third-party image host is available at the time a reader opens the page.
- Cover artwork is displayed as bibliographic identification. This audit does not make a blanket claim that every third-party image is licensed for republication.
- Remote image availability and image-content matching remain separate review tasks.

The automated bookshelf check verifies source parity, row structure, ISBN-13 checksum validity, per-row ISBN/cover consistency, and the existence and correct base-path construction of local fallback assets.


## Section 01 image-resolution pipeline

The Section 01 page uses a build-time Python resolver, `scripts/resolve-book-covers.py`, rather than assuming that a syntactically present remote image URL is a working book cover.

For each of the 50 books, the resolver:

1. Uses ISBN-13 metadata from the row, including explicit identifiers when the image URL itself is not ISBN-based.
2. Prefers manually verified publisher, library, and retailer cover sources for known editions.
3. Falls back to Google Books and Open Library catalogue or ISBN endpoints.
4. Uses Pillow to decode each candidate, reject tiny or malformed images, and require a portrait-oriented image of usable dimensions.
5. Hashes normalized image pixels to reject repeated generic `image not available` cards and uses a low-entropy/near-white test to reject full-size blank placeholders that otherwise pass image decoding.
6. Stores verified images under `public/images/book-covers/banking-fundamentals/`.
7. Creates title-specific, clearly labelled original SVG catalogue artwork only when no usable public edition cover can be retrieved.

The Astro bookshelf consumes the generated `src/data/book-cover-manifest.json`. Both the repository quality gate and the dedicated Lighthouse workflow run the resolver before the Astro build. A local build should first run `npm run resolve:book-covers`; use `npm run resolve:book-covers -- --force` for a deliberate refresh. The resolver is not a hidden network-dependent npm prebuild hook. This keeps deployed cover images local to the static site and avoids depending on third-party image hosts at reader page-load time.

Each build emits `reports/book-cover-audit.json` and a five-column `reports/book-cover-contact-sheet.jpg`. The machine-readable report records one row per book, selected source, local asset path, and a distinction between `publisher-cover` and `generated-placeholder`. The contact sheet makes visual edition mismatches and fallback artwork inspectable. CI uploads both files together with the generated local image assets and manifest.

The resolver uses Python 3 and Pillow. It requires no API key or paid service. If a catalogue endpoint is unavailable, the build still produces a complete set of 50 local images using clearly labelled original artwork, while the audit records the reduced real-cover coverage. This preserves a complete, stable visual layout without making a false claim that every image is an authentic publisher cover.
