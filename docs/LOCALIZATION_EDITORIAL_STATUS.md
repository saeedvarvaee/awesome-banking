# Localization editorial status

This document distinguishes translated interface data from canonical English reference material. A populated translation field is not evidence of native-speaker approval.

## Seven-edition coverage

| Content layer | English | Persian, Arabic, Chinese, Spanish, Hindi, French | Editorial status |
|---|---|---|---|
| Navigation and shared interface copy | Canonical | Localized interface dictionaries | Structural checks only; native review not recorded |
| Category titles and descriptions | Canonical | Hand-maintained localized arrays | Structural checks only; native review not recorded |
| Topic labels | Canonical | Generated machine translations | Machine-generated; native review pending |
| Resource display titles | Canonical title retained | Generated display translations where available | Machine-generated; canonical publisher title remains authoritative |
| Resource summaries | Canonical | Hand-maintained localized summaries with English fallback where absent | Mixed coverage; native review pending |
| Full domain reference documents in `docs/domains/` | English canonical source | English source is rendered within localized domain pages, with a localized notice and optional machine-translation link | Not a fully translated long-form corpus |
| Specialist content for careers, glossaries and open source | English canonical source and/or custom page content | Coverage varies by page and component | Must be assessed at page/component level; do not infer full translation from localized navigation |
| README editions | English canonical edition | Six separately authored localized editions | Structural parity can be tested; linguistic review remains unrecorded |

## Source-language disclosure

Localized domain pages may display English canonical reference documents. The localized page template explains that the complete source is retained in English to preserve exact standard names, source references and specialist terminology, and provides a machine-translation link. Machine translation is a convenience layer, not an approved translation.

The following content must remain visibly identified as English when shown on a non-English page:
- Complete canonical domain documents loaded from `docs/domains/*.md`.
- English terminology definitions extracted from those documents.
- Long-form career, glossary and open-source material when the page uses the canonical English source.
- Official publication titles, legal names, standards identifiers, product names and version strings. These are canonical proper names, not missing translations.

## Native editorial review

No locale is approved merely because automated checks pass. Until a qualified reviewer records a review, the editorial state for all six non-English editions remains **pending native-speaker review**.

A valid approval record must include:
- Locale and reviewer identity, with evidence of language competence.
- Exact page, category, topic or resource IDs reviewed.
- Review date and source revision.
- Terminology, meaning, grammar, regional usage, script and accessibility findings.
- Corrections made and links to the relevant pull request or review issue.
- Explicit scope. A sample review must not approve an entire locale.

## Quality gates

Automated checks cover source synchronization, required fields, route coverage, language metadata, README structure and sitemap parity. They cannot certify semantic equivalence, natural phrasing, cultural appropriateness or professional banking terminology. Those require qualified human review.
