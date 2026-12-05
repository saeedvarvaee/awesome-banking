# Localization Audit — Redesign Branch

Configured locales: `en`, `fa`, `ar`, `zh-cn`, `es`, `hi`, `fr`.

## Verified in source

| Area | en | fa | ar | zh-CN | es | hi | fr |
|---|---|---|---|---|---|---|---|
| Creator profile copy | Present | Present | Present | Present | Present | Present | Present |
| Bookshelf controls and section labels | Present | Present | Present | Present | Present | Present | Present |
| Bookshelf subject-group display labels | Source labels | Translated | Translated | Translated | Translated | Translated | Translated |
| Bookshelf empty-state copy | Present | Present | Present | Present | Present | Present | Present |
| Bookshelf copyright guidance | Present | Present | Present | Present | Present | Present | Present |
| RTL document direction | LTR | RTL | RTL | LTR | LTR | LTR | LTR |

## Route switching

The shared navigation now preserves the current route suffix when changing locale. This corrects the prior behavior that sent every language selection to the locale homepage.

## Important content limitation

The underlying bookshelf catalogue remains a single English Markdown source. Book titles, author names and source bibliographic notes are intentionally preserved in their original/source language. A Google Translate link is available on non-English bookshelf routes as an optional convenience for translating the full English catalogue. It is not a substitute for professionally reviewed native translations.

The rest of the website has not yet received a complete route-by-route localization audit. The table above reports source-level implementation for the creator profile and bookshelf route only.

## Verification limitations

These checks establish that locale-specific source strings and RTL configuration are present. They do not prove visual correctness in a browser. Production build, all-locale route crawl, screenshot review, keyboard testing and language-switch browser testing remain pending.
