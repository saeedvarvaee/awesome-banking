# Data Architecture

**Repository:** `saeedvarvaee/awesome-banking`  
**Baseline:** `24745c327739181d0a962888a3cec4554a0ac8fa`  
**Runtime model:** build-time data processing and static delivery

## 1. Data architecture principles

Awesome Banking is an editorial knowledge catalogue, not a transactional banking application. Its data architecture should optimize for stable identifiers, inspectable provenance, multilingual presentation, deterministic static generation and safe human review.

- Keep canonical editorial records in version-controlled source files.
- Keep generated data explicitly marked and reproducible from its declared inputs.
- Validate relationships before build and validate the generated routes after build.
- Do not silently rewrite, delete or infer editorial facts during validation.
- Treat source provenance, URL availability, content quality and translation quality as separate dimensions.
- Avoid introducing a database or remote API dependency for content that can be compiled into the static site.

## 2. Current data ownership

| Data concern | Current source | Contract / responsibility |
|---|---|---|
| Banking taxonomy | `src/data/knowledge.ts` | `BankingCategory`, `BankingResource`, category IDs and resource-to-category relationships |
| Locale registry | `src/data/locales.ts` | Canonical locale codes, display labels and text direction |
| Resource translations | `src/data/resource-locales.ts` and `src/data/topic-locales.generated.json` | Localized resource titles/descriptions and generated topic-title records |
| Category translations | `src/data/category-locales.ts` | Localized category labels, descriptions and topic presentation |
| Editorial domain content | `docs/domains/*.md` | Human-maintained domain knowledge and supporting references |
| Bookshelf | `src/content/bookshelf.md`, `src/content/bookshelf-resources.md`, `src/data/book-cover-manifest.json` | Book catalogue inputs, resource references and cover provenance/fallback metadata |
| Institutional directories | `src/data/institution-directories.ts`, `src/data/monetary-institutions.ts` | Institution and supervisory-authority records |
| Research catalogue | `src/data/research-publications.json` | Research publication metadata |
| Open-source catalogue | `src/data/open-source-projects.json` | Project identity, repository URL, category references and editorial use cases |
| Other registries | Other files under `src/data/` | Domain-specific datasets, comparisons, release notes and generated metadata |

This table describes the observed source layout. It does not imply that every registry shares one universal schema.

## 3. Entity and relationship model

### Banking category

A category has a stable `id`, display title, description and topic list. The category ID is a durable key: it participates in internal references and generated localized knowledge routes. Renaming a title is editorial; changing an ID is a migration and requires a consumer audit.

### Banking resource

A resource has a stable `id`, title, publisher, destination URL, resource type, description, category references, language and access classification. Optional metadata records editorial review, verification date, jurisdiction, audience, difficulty, licence, canonical URL, maintenance status, image URL and provenance.

The `categories` array is a many-to-many relationship from a resource to the taxonomy. Every referenced category must exist. Resource IDs must be unique. External URL reachability is not a substitute for record validity.

### Locale

The locale registry defines the supported route code, HTML language tag, Open Graph locale, user-facing and native labels, and text direction. Shared layout metadata and route validators derive their values from this registry. The current canonical codes are `en`, `fa`, `ar`, `zh-cn`, `es`, `hi` and `fr`. Persian and Arabic are RTL; the other configured locales are LTR. Locale identifiers used in generated filenames, URL segments, metadata and translation maps must agree with this registry.

### Provenance and review history

Resource provenance records the source's institutional/editorial origin and the narrow claim supported by first-party evidence. It is not a quality score or endorsement. Review-history entries record a dated action and its scope/outcome. URL checks, publisher identity checks, editorial review, jurisdiction review and translation review must not be conflated.

## 4. Data flow

```mermaid
flowchart TD
  A[Canonical taxonomy and resource records] --> D[Astro build]
  B[Locale registry and translation records] --> D
  C[Editorial Markdown and specialized catalogues] --> D
  E[Validation scripts] --> F[Quality gate]
  A --> E
  B --> E
  C --> E
  D --> G[Static HTML, assets and sitemap]
  G --> F
  F --> H[Verified Pages artifact]
```

The build consumes version-controlled source records and produces static pages. Validation is read-only by default. A generator may write only its explicitly designated generated output and must have a deterministic check mode where practical.

## 5. Integrity invariants

The following are release-critical contracts:

1. Category IDs are unique and stable.
2. Resource IDs are unique.
3. Every resource category reference resolves to a canonical category.
4. Every configured locale has a valid route mapping and direction.
5. Generated translation data identifies its source inputs and is checked for staleness where fingerprints are available.
6. Generated route IDs and locale segments are valid and unique.
7. Dates use the documented ISO format.
8. URLs use allowed web schemes; internal URLs resolve against the configured GitHub Pages base path.
9. Optional fields are validated only where relevant to the resource type.
10. Provenance metadata is not interpreted as editorial or scientific validation.
11. Missing translations and human-review gaps are reported, not silently filled with fabricated content.
12. Validation scripts do not delete or rewrite canonical records.

## 6. Validation and maintenance

The current package scripts provide focused checks for taxonomy/resource data, institution directories, category and topic localization, catalogue quality, governance, bookshelf parity, README parity, domain documents, open-source project synchronization and generated-site integrity.

Run the relevant checks after changing a data owner, then run the full quality gate:

```bash
npm ci
npm run test:unit
npm run check:action-pins
npm run check:catalogues
npm run check:bookshelf
npm run check:catalogue-quality
npm run check:governance
npm run check:comparison
npm run check
npm run build
npm run check:readmes
npm run check:domains
npm run test:data
npm run check:category-locales
npm run check:translation-bridge
npm run check:topic-locales
npm run test:institutions
npm run check:projects
npm run test:site
```

The quality gate additionally verifies upstream open-source repositories using the workflow token. That network-dependent check should not be confused with deterministic unit tests.

## 7. Change-control rules

- Add a new field only with a documented meaning, allowed values and validation rule.
- Prefer resource-specific optional fields over a universal schema that requires irrelevant metadata.
- Preserve unknown values rather than inventing replacements.
- Treat category-ID changes as route/data migrations.
- Treat locale-code changes as coordinated routing, metadata and translation migrations.
- Keep generated files out of manual editing unless the generator contract explicitly permits it.
- Include a regression test for every new cross-file invariant.
- Record the exact commit SHA and workflow evidence for release claims.

## 8. Known boundaries

This repository's editorial data is not a live financial market feed and does not provide transactional banking data. A structurally valid resource may still be outdated, inaccessible in a particular jurisdiction, academically weak or poorly translated. Those judgements require separate source review and, where appropriate, subject-matter expertise.
