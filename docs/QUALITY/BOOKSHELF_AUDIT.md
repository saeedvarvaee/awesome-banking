# Bookshelf Route Audit

Date: 2026-12-06

Route under review: `/{locale}/knowledge/books/`

Implementation: `src/pages/[locale]/knowledge/books/index.astro`

Canonical catalogue source: `src/content/bookshelf.md`

Domain reference: `docs/domains/28-books.md`

Supplementary resources: `src/content/bookshelf-resources.md`

## Confirmed architecture

- The route is generated for all seven configured locales.
- Persian and Arabic use RTL document direction.
- The page renders featured books, grouped catalogue records, bibliographic reference material, legal open-access collections and copyright guidance.
- The route parses the shared Markdown bookshelf for grouped catalogue cards. Domain 28 remains the public GitHub reference.
- Remote cover failures in the grouped book cards trigger a group-specific fallback cover.

## Section 04 completion

The section **04. Bank executives, founders and financial leadership biographies** now contains 50 individual book records in both the website source and Domain 28 reference.

Each record includes:
- A specific publication format or edition label.
- Publisher and publication year.
- ISBN-13.
- A title link to a publisher, author, library or ISBN-specific bibliographic record.
- An ISBN-keyed Open Library cover URL, rather than a generic category image.

Three entries from the earlier list with inadequate or mismatched bibliographic identification were replaced with identifiable works: *The Patriarch*, *Power Failure* and *Black Edge*.

## Automated verification

The following checks were performed against both canonical files after the update:

- Exactly 50 section-04 rows in each file.
- 50 unique titles and 50 unique ISBN-13 values.
- All 50 ISBN-13 check digits pass validation.
- All 50 rows contain a title link, a three-column table structure and an ISBN-keyed cover URL.
- No generic section-04 SVG covers or broad Google Books search links remain.
- Astro type checks and static production build passed.
- Domain-document, Markdown-link, locale, route, metadata and internal-link checks passed.
- The GitHub Pages production deployment workflow completed successfully after the merge.

## External-image and visual-review boundary

The cover URLs are resolved by ISBN through the Open Library Covers service. The repository stores the ISBN-keyed URLs, not 50 independent image binaries. Availability of a particular cover at the third-party host can change or be absent. The site has a fallback image for failed remote covers.

A manual visual comparison of all 50 remote images against publisher cover scans, a screenshot review in a real browser, and a live availability test of every third-party cover URL were not performed. Passing ISBN checksum validation does not by itself prove that every ISBN-to-title association or every remote cover image is visually correct. Those checks remain a distinct final quality-control task.

## Release evidence

- Pull request: [#146](https://github.com/saeedvarvaee/awesome-banking/pull/146)
- Merge commit: `96d876de64e003e65c9ac44545770264d530397c`
- Pull-request build and validation: successful.
- Main-branch build and validation: successful.
- GitHub Pages deployment run: `47625034631`, successful.

## Preservation

- The 50 section-04 records are synchronized between `src/content/bookshelf.md` and `docs/domains/28-books.md`.
- `src/content/bookshelf-resources.md` remains the supplementary reference-resource source.
- No generated `dist/` files were edited manually.
