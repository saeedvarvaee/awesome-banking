# Translation delivery for the seven-language site

## Chosen delivery model

Awesome Banking uses a hybrid model:

1. **Native site localization remains the source-controlled product.** Interface strings, category labels, topics, resource descriptions and any approved long-form translations live in the repository and are built into static Astro routes. Changes therefore travel through GitHub review and the normal GitHub Pages deployment.
2. **Google Translate is the free, immediate reading aid for English canonical material.** Every non-English page now has a shared translation strip. It opens the equivalent English route in Google Translate with the current locale selected, and separately links to the English original.
3. **Machine output is never written back into the repository automatically.** Google Translate is an external service and its output can change. Keeping it outside the static build avoids API keys, paid usage, fragile unofficial endpoints, build-time network calls, and unreviewed translations becoming indexed as authoritative content.

## Supported target locales

| Site route | Google Translate target |
|---|---|
| `/fa/` | `fa` |
| `/ar/` | `ar` |
| `/zh-cn/` | `zh-CN` |
| `/es/` | `es` |
| `/hi/` | `hi` |
| `/fr/` | `fr` |

English is the canonical source language and does not display a redundant translation action.

## User experience

On any non-English route, the shared page layout builds the equivalent English URL using the same route suffix. The translation link passes that URL to Google Translate. The source link opens the original English page. This also covers the 35 dynamic knowledge-domain routes and future pages that use the shared `BaseLayout`.

The notice explicitly identifies the output as machine translation. It must not be described as native-speaker reviewed, domain-approved, or publication-ready.

## Cost, speed and reliability

- No paid translation API.
- No API key or secret.
- No third-party JavaScript loaded into the site.
- No client-side network request or added build-time request.
- No additional runtime dependency.
- Static site performance is unchanged apart from a small server-rendered notice.
- The translation action depends on Google Translate availability and may behave differently by browser, region, or future Google product changes. The English source link remains available independently.

## Permanent, GitHub-synchronized translations

For content that needs to be searchable, citable, stable, and indexed as an official language edition, add an editorially reviewed translation to the repository rather than copying Google output automatically. The change must:

1. retain the canonical source ID and source revision;
2. preserve figures, equations, citations, institutional names and legal qualifications;
3. record locale, translator/reviewer evidence, review scope and date;
4. pass terminology, route, link, metadata, RTL/LTR and regression checks;
5. be merged through a pull request and published by the existing GitHub Pages workflow.

The current generated topic and resource-title registries are machine-generated and already carry an explicit pending-native-review status. This bridge does not upgrade their review status.

## Known limitation

The bridge translates the canonical English page, not the partially localized page currently being viewed. This avoids translating Persian/Arabic/Chinese interface labels a second time. It does not create a permanent translated Markdown file and does not make Google-generated text part of the site's search index.

## Validation

Run:

```bash
npm run check:translation-bridge
npm run check
npm run build
npm run test:site
```

The bridge check verifies the seven-locale registry, six target-language mappings, route-preserving source URL construction, safe external-link attributes, and the explicit machine-translation disclaimer. It does not test Google's external service or certify linguistic quality.
