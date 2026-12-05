# Bookshelf Route Audit

Date: 2026-12-05

Route under review: `/{locale}/knowledge/books/`

Implementation: `src/pages/[locale]/knowledge/books/index.astro`

Shared dependencies: `src/components/SiteHeader.astro`, `src/layouts/BaseLayout.astro`, `src/content/bookshelf.md`, `src/content/bookshelf-resources.md`.

## Confirmed architecture

- The route is generated for all seven configured locales.
- Persian and Arabic use RTL document direction.
- The page renders a featured bookshelf, grouped catalogue records, bibliographic reference material, legal open-access collections and copyright guidance.
- Catalogue records are sourced from the existing Markdown bookshelf and are preserved.
- The source catalogue and book cover audit were not replaced or deleted.

## Findings and changes on the redesign branch

1. **Language switching discarded the current route.** The shared header previously linked every locale to its homepage. It now carries the current route suffix into the selected locale URL.
2. **Book discovery controls were inconsistently localized.** Search labels, placeholders, sorting labels, filter labels, result counts, empty-state copy, publisher/library links and section labels now have locale-specific strings for English, Persian, Arabic, Simplified Chinese, Spanish, Hindi and French.
3. **Subject group labels were English-only.** The 25 subject headings now have locale-specific display labels. Original source headings remain unchanged for data integrity and filtering.
4. **No-results feedback was absent.** A localized empty state is shown when a search or filter returns no records.
5. **Empty subject groups remained visible after filtering.** Groups without visible cards are now hidden during filtering.
6. **Unavailable remote cover images could render as broken images.** Book-card cover images now fall back to a styled cover placeholder when the remote image fails.
7. **The catalogue body is a shared English Markdown source.** Book titles and author names remain in their bibliographic language. An optional Google Translate link is provided on non-English routes for readers who want machine translation of the full English catalogue. This is a convenience link, not a claim that the source Markdown has been natively translated.

## Preservation

- No book records were deleted.
- `src/content/bookshelf.md` remains the catalogue source.
- `src/content/bookshelf-resources.md` remains the reference-resource source.
- Existing publisher, library and institutional URLs remain intact.
- Existing Open Library and publisher cover URLs remain intact.
- The main production branch has not been changed by these commits.

## Verification status

Source-level checks confirmed that the locale dictionary, localized category helper, filter empty state, image fallback and route-preserving language links are present in the redesign branch.

A production Astro build, automated browser test, visual screenshot comparison, live cover-host check and Lighthouse run have **not** been executed in this session. GitHub Actions has not reported a workflow run for the latest branch head. These checks remain required before merging or deployment.
