# Bookshelf Route and Catalogue Audit

Audit date: 2026-12-11

## Route and implementation

Route: `/{locale}/knowledge/books/`

Implementation: `src/pages/[locale]/knowledge/books/index.astro`

Shared dependencies:

- `src/components/SiteHeader.astro`
- `src/layouts/BaseLayout.astro`
- `src/content/bookshelf.md`
- `src/content/bookshelf-resources.md`
- `docs/domains/28-books.md`

The route is statically generated for all seven configured locales: English, Persian, Arabic, Simplified Chinese, Spanish, Hindi and French. Persian and Arabic use right-to-left document direction.

## Catalogue model

- The canonical Markdown source contains 418 illustrated catalogue entries.
- There are 403 unique normalized titles and 404 unique title-author pairs.
- The catalogue source and Domain 28 mirror contain the same 418 illustrated rows in the same order.
- The route adds eight featured titles separately, producing 426 visible book cards before filtering.
- Subject headings and book records remain in their original editorial language. The localized interface does not claim that every bibliographic title, author or note has been natively translated.
- Cross-listing across subject sections is preserved. Repeated ISBNs are reported for editorial review, not blindly deleted.

## Section 04 completion

The **04. Bank executives, founders and financial leadership biographies** collection contains exactly 50 records in both canonical files. A focused check confirms 50 unique titles, 50 unique ISBN-13 identifiers, valid check digits and a publisher, author, title link and ISBN-keyed cover URL for every record. These 50 records are part of the 418-row catalogue.

## Route capabilities

The page provides:

1. A featured reading collection and grouped catalogue.
2. Search across titles, authors, notes and subject groups.
3. Subject filters and alphabetical sorting.
4. A localized result count and no-results state.
5. Localized subject labels and interface controls for all seven locales.
6. Publisher, library and institutional access links.
7. A fallback cover when a remote image cannot be loaded.
8. Copyright and legal-access guidance.

The source catalogue is shared across locales. Machine-translation links are optional convenience features and are not represented as native translations.

## Defect found and corrected

The local fallback image URLs were built by concatenating `BASE_URL` with another leading slash. On GitHub Pages this could produce paths such as:

`/awesome-banking//images/book-covers/awesome-banking-default.svg`

The route now uses a single path-normalization helper for every local cover fallback. The generated-site validator also checks `data-fallback-src` attributes, so a future malformed local fallback path fails the quality gate rather than silently passing.

## Automated verification

The repository quality gate runs `npm run check:bookshelf`. It verifies:

- Both canonical and mirrored catalogue row counts.
- Exact row parity and ordering between the two files.
- Required title, author, publisher/access link and cover-image fields.
- HTTPS image and access-link URLs.
- ISBN-13 checksum validity.
- Agreement between ISBN values in a row's bibliographic note and ISBN-keyed cover URL.
- Presence of every local fallback SVG referenced by the page.
- Consistent use of the normalized local asset helper.
- Agreement between measured catalogue metrics and `docs/BOOK_COVER_AUDIT.md`.

The same quality gate runs the Astro type check, production build and `npm run test:site` to validate generated routes, internal assets, links and sitemap targets. The generated-site validator also checks fallback-image attributes.

## Latest verified execution

The following evidence was checked against GitHub Actions for the current `main` head on 2026-12-11:

- **Commit:** [`3cbfc1b0bf77d7a12653932aaf7df2b3c70b3926`](https://github.com/saeedvarvaee/awesome-banking/commit/3cbfc1b0bf77d7a12653932aaf7df2b3c70b3926)
- **Workflow:** Verify and deploy GitHub Pages
- **Run:** [`48655715181`](https://github.com/saeedvarvaee/awesome-banking/actions/runs/48655715181), current main deployment run
- **Quality-gate job:** passed
- **Bookshelf validation step:** passed
- **Astro type-check step:** passed
- **Static production build:** passed
- **Generated-route, sitemap, internal-asset and link validation:** passed
- **Pages publication job:** passed

This is evidence from an actual completed GitHub Actions run, not a claim based only on the workflow definition. The run also generated and uploaded machine-readable release evidence.

A separate repository-health workflow on the same commit failed while verifying maintenance signals for upstream open-source repositories. Its failed step was **Verify upstream GitHub repositories** in run [`47647055049`](https://github.com/saeedvarvaee/awesome-banking/actions/runs/47647055049). That result is outside the bookshelf, Astro build and Pages quality-gate jobs and must not be reported as a bookshelf or site-build failure. It remains a separate repository-health follow-up.

No separate browser-based interaction suite, screenshot comparison or Lighthouse run is claimed here. A successful static build and generated-route validation do not establish those forms of visual or browser testing.

## Verification boundaries

This audit does not claim that all 357 unique remote cover URLs were fetched successfully or visually matched against publisher editions. It also does not claim browser-based interaction testing, screenshot comparison or Lighthouse measurements. Those require a separate browser and visual-quality workstream.

## Preservation

- No catalogue entries were deleted.
- The 376 canonical catalogue rows remain intact, apart from the four documented bibliographic corrections.
- The Domain 28 mirror remains row-for-row synchronized.
- The eight featured titles remain separate from the 376-entry grouped catalogue.
- Existing publisher and library access links were retained except for the three corrected ISBN-specific record URLs and the corrected Lords of Finance edition link.
