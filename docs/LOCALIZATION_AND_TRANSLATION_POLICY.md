# Localization and Translation Governance

**Reference date:** 2026-12-08  
**Supported locales:** English, Persian, Arabic, Simplified Chinese, Spanish, Hindi and French  
**Canonical registry:** `src/data/locales.ts`

## 1. One locale registry

`src/data/locales.ts` is the single authoritative registry for route code, HTML language tag, Open Graph locale, display label, native label and text direction. Application components and repository validators must derive supported locale lists from this file rather than maintaining independent arrays.

Stable route codes are:

| Locale code | Language | HTML language | Open Graph locale | Direction |
|---|---|---|---|---|
| `en` | English | `en` | `en_US` | LTR |
| `fa` | Persian | `fa` | `fa_IR` | RTL |
| `ar` | Arabic | `ar` | `ar_SA` | RTL |
| `zh-cn` | Simplified Chinese | `zh-CN` | `zh_CN` | LTR |
| `es` | Spanish | `es` | `es_ES` | LTR |
| `hi` | Hindi | `hi` | `hi_IN` | LTR |
| `fr` | French | `fr` | `fr_FR` | LTR |

The public URL code `zh-cn` is intentionally distinct from the BCP-47-style HTML and translation target label `zh-CN`. Do not silently rename existing routes.

## 2. Translation provenance and review

Translation status is separate from content publication status. Use these states:

- Original — authored in the source language.
- Machine-generated — produced by a machine translation system.
- Human-reviewed — checked by a named reviewer for meaning and terminology.
- Professionally reviewed — reviewed by a qualified language professional.
- Native-speaker-reviewed — reviewed by a competent native speaker for naturalness and local context.
- Certified legal translation — only when a qualified provider has formally certified the translation.

The generated topic/resource locale dataset currently records machine-generated translations and pending native-speaker review. It must not be described as professionally reviewed, native-speaker-reviewed or certified without a review record.

For material regulatory, legal, prudential, privacy or safety content, the English source remains the authoritative editorial record until a qualified review is documented. Machine translation is a discovery aid, not a substitute for jurisdiction-specific legal interpretation.

## 3. Fallback behavior

- English is the canonical source language.
- Localized routes must exist intentionally for every supported locale.
- Missing required topic and resource translations fail the relevant validation gate.
- The translation-assistance link points to the corresponding English route and identifies the external machine-translation service.
- Do not silently serve English text under a Persian, Arabic or other non-English page language declaration.
- Where a page is intentionally English-only, mark the language of the detailed content and disclose the status in the localized introduction.

## 4. RTL requirements

Persian and Arabic routes use `dir="rtl"`. Layout and spacing must prefer logical CSS properties such as `margin-inline`, `padding-inline`, `inset-inline-start` and `border-inline-start`.

Review mixed-script content, numbers, currency, URLs, email addresses, code, tables, breadcrumbs, navigation, form controls, dialogs, icons and charts. Do not mirror brand marks, directional symbols or charts mechanically. Focus order must follow meaningful reading order.

The canonical registry declares direction. The shared `BaseLayout` resolves the rendered HTML `lang` and `dir` from this registry. Legacy page-level `dir` props remain accepted for compatibility but are not authoritative.

## 5. Metadata and route consistency

Every localized page must have a correct HTML `lang` and `dir`, self-referencing canonical URL, alternate `hreflang` links for existing equivalents, and an intentional `x-default`. Preserve the repository base path `/awesome-banking/`.

Localized navigation, titles, descriptions, taxonomy labels, date/number formatting and search normalization must use locale-aware data. A generated alternate URL is not proof that the destination exists; route checks must verify the actual build output.

## 6. Automated controls

The following checks are intended to use the canonical registry:

- `npm run test:unit` — includes locale-registry parser tests.
- `npm run check:topic-locales` — verifies localized category/topic/resource coverage and source fingerprints.
- `npm run check:translation-bridge` — verifies language mapping and safe English-source translation links.
- `npm run check:category-locales` — validates localized category content.
- `npm run check:institutional` — verifies institutional routes in all registered locales.
- `npm run check:capabilities` — verifies Community and Institute routes in all registered locales.
- `npm run test:site` — validates generated routes and static-site accessibility checks.
- Full-route Playwright/axe QA — checks rendered language and direction, keyboard behavior and accessibility in the deployed environment when its workflow completes.

Automated route and string checks cannot establish translation quality. Human review records must identify the locale, reviewer role, reviewed scope, date, source version and unresolved terminology.

## 7. Known limitations

- Native-speaker review of all seven language surfaces is not yet evidenced.
- Professional or certified legal translation is not claimed.
- Localized search normalization and locale-specific date/number behavior require further route-level product verification.
- The current policy and validation scripts establish consistency controls, not translation accuracy or legal equivalence.
