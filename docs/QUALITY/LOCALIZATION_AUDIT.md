# Localization Audit — Creator Profile Integration

Locales defined in src/data/locales.ts:

| Locale | Direction | Creator copy |
|---|---|---|
| en | LTR | Implemented |
| fa | RTL | Implemented |
| ar | RTL | Implemented |
| zh-cn | LTR | Implemented |
| es | LTR | Implemented |
| hi | LTR | Implemented |
| fr | LTR | Implemented |

The creator profile is rendered through the shared LocaleHome component and receives the active locale. This ensures the new homepage section is included in each locale build without duplicating page-specific markup.

The rest of the website's existing localized content was not rewritten in this change. Full route-by-route translation completeness remains subject to the existing localization and site checks plus manual review.
