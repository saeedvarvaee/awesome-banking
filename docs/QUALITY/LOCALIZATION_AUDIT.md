# Localization Audit — Seven-Language Coverage

Configured locale codes:
- `en` — English
- `fa` — Persian
- `ar` — Arabic
- `zh-cn` — Simplified Chinese
- `es` — Spanish
- `hi` — Hindi
- `fr` — French

Persian and Arabic are configured with RTL document direction. The remaining locales use LTR.

## Source-level evidence currently confirmed

| Area | en | fa | ar | zh-CN | es | hi | fr |
|---|---|---|---|---|---|---|---|
| Locale configuration | Present | Present | Present | Present | Present | Present | Present |
| Homepage route/component | Present | Present | Present | Present | Present | Present | Present |
| Knowledge Hub page labels | Present | Present | Present | Present | Present | Present | Present |
| Category titles/descriptions | Source | Localized registry | Localized registry | Localized registry | Localized registry | Localized registry | Localized registry |
| Resource descriptions | Source | Localized registry, coverage varies | Localized registry, coverage varies | Localized registry, coverage varies | Localized registry, coverage varies | Localized registry, coverage varies | Localized registry, coverage varies |
| Bookshelf controls and section labels | Present | Present | Present | Present | Present | Present | Present |
| Bookshelf subject display labels | Source labels | Translated | Translated | Translated | Translated | Translated | Translated |
| Bookshelf empty-state copy | Present | Present | Present | Present | Present | Present | Present |
| RTL/LTR direction | LTR | RTL | RTL | LTR | LTR | LTR | LTR |
| Route-preserving language switcher | Present | Present | Present | Present | Present | Present | Present |

## Important limitations

- The bookshelf catalogue is still a shared English Markdown source. Its controls and subject display labels are localized, but its full book descriptions and editorial body are not natively translated into six additional languages.
- The existence of a localized registry does not prove that every resource has a reviewed, natural translation in every locale. Coverage and quality must be measured per record.
- A Google Translate link is only an optional machine-translation convenience. It is not native localization and must not be reported as such.
- A route generated for a locale does not prove that all page-specific content on that route is translated.
- A language switcher preserving a suffix does not prove the target route exists. Each target URL must be checked against the generated route inventory.

## Required completion audit

For every generated route and every locale, verify:
1. Page title and description.
2. Navigation, breadcrumbs and footer.
3. Category/resource names and summaries.
4. Search, sort, filter and pagination labels.
5. Empty, error and status messages.
6. Metadata, canonical URL and hreflang.
7. Language switch target existence.
8. Correct font rendering, direction, alignment and mixed-script handling.
9. Keyboard focus order and mobile navigation.

The current state is **partial localization**, not complete seven-language synchronization. See `docs/QUALITY/MASTER_PROMPT_ACCEPTANCE.md` for the route-family acceptance matrix.
