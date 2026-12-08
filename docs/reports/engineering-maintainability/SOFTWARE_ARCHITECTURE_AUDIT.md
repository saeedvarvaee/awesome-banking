# Software Architecture Audit

**Baseline:** `e6b8b52fa3c5621856fad4f3675dea19140bca2e`  
**Date:** 2026-12-09  
**Evidence:** repository tree, `package.json`, `tsconfig.json`, `astro.config.mjs`, architecture docs and workflow sources.

## System shape

Awesome Banking is a static-first Astro application. The checked-in configuration sets `output: 'static'`, the public origin to `https://saeedvarvaee.github.io`, and the repository base path to `/awesome-banking`. The deployment workflow publishes a Pages artifact after the reusable quality gate. No production database, application server or transactional API is evidenced by the inspected runtime configuration.

The architecture is appropriate for a multilingual public knowledge catalogue. A backend or microservice migration is not justified by this audit.

## Verified boundaries

| Boundary | Current source | Responsibility / contract |
|---|---|---|
| Taxonomy and resource registry | `src/data/knowledge.ts` | Stable category/resource identity and relationships |
| Locale configuration | `src/data/locales.ts` and locale data modules | Supported locale codes, direction and labels |
| Domain editorial content | `docs/domains/*.md` | Human-maintained domain knowledge |
| Specialized catalogues | `src/data/` and `src/content/` | Research, datasets, institutions, software and bookshelf inputs |
| Presentation | `src/components/`, `src/layouts/` | Reusable UI and page composition |
| Routes | `src/pages/` | Static localized route generation |
| Validation | `scripts/` | Deterministic integrity and output checks |
| Delivery | `.github/workflows/` | CI, security, monitoring, performance and Pages publication |

The current architecture documents `docs/architecture/SOFTWARE_ARCHITECTURE.md` and `DATA_ARCHITECTURE.md` already describe these boundaries. ADR 0001 records the static-public-core and conditional modular-backend decision. This audit supplements rather than replaces those canonical documents.

## Dependency direction

Expected direction:

1. Routes and components consume typed data and shared utilities.
2. Data modules do not depend on presentation components.
3. Validators inspect source data and generated output; they do not silently mutate canonical editorial records.
4. Workflows orchestrate scripts. Business validation logic remains testable outside YAML.
5. Generated data has a declared source and reproducible generation/check process.

No evidence in this snapshot supports introducing service layers that merely forward data, a database for static editorial content, microservices, GraphQL or a second framework.

## Configuration observations

- Node engine: `>=22.23.4`.
- Astro: `7.4.14`.
- TypeScript: `5.9.3`.
- Tailwind CSS: `4.3.5`.
- TypeScript extends `astro/tsconfigs/strict` and enables `checkJs`.
- The TypeScript project excludes `scripts/**`; script correctness is therefore enforced through Node syntax checks and tests, not TypeScript project diagnostics.
- npm and a committed `package-lock.json` are the reproducible install contract; CI uses `npm ci`.

## Architectural risks

| ID | Risk | Severity | Evidence and consequence |
|---|---|---|---|
| ARC-01 | Canonical data ownership is distributed across several registries | Medium | Expected for a broad catalogue, but changes need explicit source-of-truth and consumer review |
| ARC-02 | Scripts are outside the TypeScript compiler project | Medium | Syntax and behavioral tests exist, but there is no compiler-level type coverage for these scripts |
| ARC-03 | Large reusable quality gate is a broad serial validation chain | Medium | One workflow owns many checks; a failure can increase diagnosis time and queue duration |
| ARC-04 | Browser QA has several competing PR implementations | High | Multiple PRs touch the same workflow, runner and shared UI files; risk of duplicated or inconsistent test contracts |
| ARC-05 | Locale and generated data changes can affect many routes | High | A small data/schema change can have wide route and localization impact; generated-output tests are essential |

## Architecture recommendations

- Preserve static generation as the default deployment model.
- Keep taxonomy IDs, locale codes and generated route contracts stable.
- Treat changes to `src/data/knowledge.ts`, locale registries, Astro base path and deployment workflows as high-risk.
- Add a dedicated script type-checking project only after defining its module/runtime constraints and checking compatibility; do not broaden `tsconfig` blindly.
- Consolidate browser QA into one maintained implementation before adding more browser workflows.
- Record architecture changes as ADRs only when they change cross-cutting constraints.
- Keep historical implementation snapshots immutable; publish a new dated snapshot for new evidence.

## Audit limitations

This is a repository and configuration audit, not a full static-analysis run, profiling exercise, threat-model workshop or line-by-line review of all application code. Runtime coupling, cyclomatic complexity, module fan-in/fan-out, bundle composition and code duplication have not been measured.
