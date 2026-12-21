# DS-05 — 35-domain experience contract

**Status:** Implemented as a repository quality gate  
**Scope:** All 35 canonical knowledge domains  
**Supported locales:** en, fa, ar, zh-cn, es, hi, fr

## Purpose

DS-05 protects the integrity of the existing 35-domain knowledge experience. It does not replace the canonical taxonomy, rewrite editorial material, or duplicate the shared page template. The current domain pages already combine localized category metadata, curated resources, source Markdown, terminology extraction, and specialist learning content. The contract makes those relationships explicit and continuously testable.

## Canonical structure

The canonical order remains owned by `src/data/knowledge.ts`. The localization registry in `src/data/category-locales.ts` must preserve the same 35 IDs in exactly the same order. Each canonical domain must have one matching numbered source document under `docs/domains/`.

The 29 structured field guides remain owned by `src/data/category-guides.ts`. The remaining six domains use dedicated or document-led content strategies rather than placeholder guide records:

| Domain | Content strategy |
|---|---|
| Books | Dedicated books route and curated bookshelf |
| Courses | Dedicated courses route and learning catalogue |
| Media | Domain resources and source-document-led editorial content |
| Associations | Domain resources and source-document-led institutional references |
| Careers | Dedicated career guide and structured career tracks |
| Glossaries | Dedicated glossary parser and reference sections |

These are intentional architecture distinctions. The test must not force all 35 domains into one generic data shape.

## Experience invariants

- Preserve all 35 canonical IDs and their order.
- Preserve the seven supported locale routes and localized category titles, descriptions, topics, resource titles and descriptions.
- Preserve domain-to-resource relationships; a resource may be assigned to more than one domain.
- Preserve the source-document discovery mechanism and the English-source disclosure for machine-translated document links.
- Preserve dedicated books and courses routes so generic slug generation cannot create duplicate static routes.
- Preserve specialist rendering for careers, glossaries and open-source content.
- Keep the structured guide catalogue aligned with all domains that use it.
- Do not silently classify an unverified resource as authoritative, current, licensed, secure or production-ready.

## Design and engineering boundaries

DS-05 consumes the existing project-owned design system and shared domain page. It must not redefine global tokens, replace GlassKit, recreate shared components, change Home or Knowledge Hub, or introduce a second navigation system. Dense financial and technical content remains on readable light surfaces; dark navy and muted gold remain restrained accents. Layouts must continue to support RTL and LTR using logical CSS properties.

No remote fonts, paid services, API keys, backend, database, or new runtime dependency are required by this contract.

## Validation

Run:

```bash
npm run check:domain-experience
npm run check:domains
npm run check:category-locales
npm run check:responsive
npm run check
npm run build
npm run test:unit
```

The DS-05 check validates taxonomy parity, all 35 ordered source documents, the 29 structured guide records, the six dedicated content strategies, seven-locale registry coverage, localized page contracts, and duplicate-route safeguards.

A passing static contract does not certify external links, editorial accuracy, native-speaker translation quality, browser rendering, accessibility conformance, Lighthouse performance, or successful production deployment. Those remain separate quality gates and must be reported from their actual results.
