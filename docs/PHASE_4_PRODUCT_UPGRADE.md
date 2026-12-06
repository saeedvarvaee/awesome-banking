# Phase 4 — Product upgrade

**Status:** Implementation in progress  
**Branch:** `feat/phase-4-product-upgrade`

This record separates code changes from validation evidence. A feature is not complete merely because its source files exist.

## Implemented in this branch

### Global search
- Adds a static search route at `/[locale]/search/` for all seven supported locales.
- Builds a page-local index from the canonical 35-category registry and canonical resource registry.
- Searches localized category titles, descriptions and topics, plus resource titles, descriptions, publishers, types and category tags.
- Normalizes Unicode, Persian/Arabic Yeh and Kaf variants, Arabic diacritics, tatweel, zero-width marks and whitespace.
- Restores the query from the URL, supports native keyboard-operable search controls, provides an empty state and announces result counts through a polite live region.
- Adds the search route to desktop and mobile primary navigation.

**Scope boundary:** this first version indexes the category and resource registries. It does not yet index every paragraph in long-form domain guides, glossary entries, books, courses and other generated catalogues. It also does not implement typo tolerance, stemming or relevance ranking. Search coverage and index size must be expanded based on measured user needs and build output.

### Mobile navigation
- Keeps native `details/summary` disclosure behavior rather than assigning application-menu ARIA roles to ordinary site navigation.
- Localizes the primary navigation landmark name in all seven locales.
- Retains the responsive navigation layout, focus treatment and touch-sized links already present in the shared responsive stylesheet.

### 404
- Adds an Astro-generated branded `404.html` fallback.
- Offers recovery links to the English homepage, Knowledge Hub and all seven language homepages.
- Uses semantic landmarks and visible keyboard focus.

**GitHub Pages boundary:** the static host serves one fallback 404 document. The current fallback is English-first and exposes explicit locale links rather than guessing the reader's preferred language.

### Lighthouse
- Extends the existing Lighthouse route set to include the new search route in all seven locales.
- Adds a pull-request workflow that builds the proposed branch and audits that build, rather than auditing only the currently deployed production site.
- Retains Lighthouse reports as workflow artifacts.
- Uses warning thresholds while collecting a stable baseline. Thresholds must not be described as achieved scores until reports are reviewed.

## Remaining work and acceptance criteria

### Search
- Expand indexing to long-form guides, glossaries, books, courses, institutional directories and all intended localized catalogues.
- Add deterministic search fixtures for English, Persian, Arabic, Simplified Chinese, Spanish, Hindi and French.
- Measure index payload, first-interaction latency and search latency on a low-end mobile profile.
- Evaluate Pagefind against the current static index using measured payload and quality, not preference alone.
- Add explicit relevance ordering and keyboard interaction review.

### Local typography
- The inspected repository paths did not expose committed local WOFF2 assets. No font URL should be referenced until the actual binary, licence and script coverage are verified.
- Select appropriately licensed families, commit WOFF2 subsets, document provenance and licence, then define local `@font-face` rules with accurate unicode ranges and `font-display: swap`.
- Test Persian and Arabic shaping, Devanagari, CJK glyph coverage, fallback behavior and layout shift.

### Mobile and assistive technology
- Run browser tests across every published route and locale.
- Manually test keyboard-only operation and screen-reader output with NVDA and VoiceOver where available.
- Verify 320px reflow, 200% zoom, reduced motion, visible focus, RTL reading order and menu dismissal behavior.
- Verify the actual deployed GitHub Pages 404 response and repository base-path behavior.

### Performance
- Inspect Lighthouse HTML/JSON reports and compare route-level results.
- Establish budgets from reproducible mobile and desktop baselines.
- Investigate LCP, CLS, render-blocking CSS, font loading, image dimensions and JavaScript payload.
- Do not claim a Lighthouse score before a successful run and report review.

### Architecture and release evidence
- Update the architecture baseline only after the actual build and route output confirm the implementation.
- Record CI run IDs, test scope, route count, Lighthouse artifacts, manual review date and known exclusions.
- Keep this branch separate from concurrent content and accessibility PRs until conflicts and regression risk are reviewed.

## Exit criteria

Phase 4 is complete only after the full quality gate and browser suite pass on the final branch head, search coverage is accepted, licensed local fonts are verified, Lighthouse reports are reviewed, manual assistive-technology review is recorded, and the deployed Pages site is checked after publication.
