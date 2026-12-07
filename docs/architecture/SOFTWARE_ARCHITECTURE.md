# Software Architecture

**Repository:** `saeedvarvaee/awesome-banking`  
**Baseline:** `c8c85aa169ed921fec8ce6c0b3c61e2f263e0427`

## System shape

Awesome Banking is a static, multilingual knowledge platform. Its current architecture favors build-time content processing and static HTML delivery through GitHub Pages. No runtime database or application server is part of the production path described by the checked-in configuration.

```mermaid
flowchart TD
  A["Editorial domain documents<br/>docs/domains/*.md"] --> D["Astro build and route composition"]
  B["Canonical taxonomy<br/>src/data/knowledge.ts"] --> D
  C["Localized data and catalogues<br/>src/data/*.ts, *.json"] --> D
  E["Astro components and layouts<br/>src/components, src/layouts"] --> D
  F["Styles<br/>src/styles"] --> D
  G["Validation scripts<br/>scripts/"] --> H["GitHub Actions quality gate"]
  D --> I["Static output: dist/"]
  H -->|successful gate| J["Pages artifact"]
  I --> J
  J --> K["GitHub Pages<br/>/awesome-banking/"]
```

## Technology and runtime

- Astro `7.4.14`
- TypeScript `5.9.3`
- Tailwind CSS `4.3.5` through the Vite integration
- Node.js `>=22.23.4`, with the CI version selected through `.nvmrc`
- npm with a committed `package-lock.json`
- Static output and GitHub Pages base path `/awesome-banking`

The checked-in configuration is authoritative. A framework migration or backend addition is not justified by the observed requirements.

## Main module responsibilities

| Area | Location | Responsibility |
|---|---|---|
| Taxonomy | `src/data/knowledge.ts` | Canonical banking-domain identifiers and metadata |
| Localization | `src/data/locales.ts`, `resource-locales.ts`, `category-locales.ts`, generated locale data | Locale labels and localized resource/topic content |
| Editorial source | `docs/domains/` and `src/content/` | Domain reference material and selected content |
| Other catalogues | `src/data/` | Institutions, datasets, research, software and related registries |
| Presentation | `src/components/` | Reusable navigation, headers, profiles and page components |
| Layout | `src/layouts/` | Shared page shell and metadata composition |
| Routes | `src/pages/` | Static localized pages and generated domain routes |
| Styles | `src/styles/` | Global tokens, layout and component styling |
| Automation | `scripts/` | Deterministic validation, reporting and maintenance tasks |
| Delivery | `.github/workflows/` | CI, security, monitoring, performance and Pages deployment |

## Build and routing flow

1. Astro reads the configured site origin and repository base path.
2. Route modules compose locale configuration, taxonomy and domain/catalogue data.
3. Markdown domain sources are loaded at build time where the route requires them.
4. Astro generates static output under `dist/`.
5. The quality gate validates generated routes, internal references, SEO metadata, accessibility assertions and content contracts.
6. The deploy workflow uploads the verified artifact and deploys it only for a push to `main` after the quality job succeeds.

The exact generated route inventory is derived from source data. Avoid maintaining a second manually curated list of domain identifiers when a validator can compare it against the canonical taxonomy.

## Architectural invariants

- Production remains static-first and GitHub Pages compatible.
- The repository base path remains explicit in production URLs.
- Taxonomy IDs remain unique and stable because they participate in generated URLs and cross-file references.
- Locale identifiers are canonical and consistently mapped across route generation, metadata and language switching.
- Content validation is non-destructive. A validator reports defects; it does not silently rewrite editorial records.
- Build-time code should not require secrets or paid external APIs.
- Browser JavaScript is added only where interaction requires it.
- External-resource failures are classified; a transient network response is not proof that a resource is permanently broken.

## Dependency direction

Prefer this dependency direction:

- Routes and components consume typed data and shared utilities.
- Data modules do not import presentation components.
- Validation scripts inspect source data and generated output but do not mutate canonical records by default.
- Workflow files orchestrate commands; the validation logic remains testable in repository scripts.

Avoid introducing service/repository layers that only forward data without adding validation, caching, or a meaningful boundary.

## Change review

Before changing a canonical data model, route identifier, locale mapping, Astro base path or deployment workflow, inspect all consumers and the generated output checks. Include a regression test for the invariant being changed. A change that passes a development server but fails under `/awesome-banking/` is not production-ready.
