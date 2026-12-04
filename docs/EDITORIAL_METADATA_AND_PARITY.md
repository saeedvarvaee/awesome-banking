# Editorial metadata and resource lifecycle

The resource registry in `src/data/knowledge.ts` is a curated index, not a claim that every external destination has been independently audited on every build.

## Metadata contract

The resource interface supports the following optional fields. Add a value only when it is supported by a primary publisher page, a license file, a formal release record, or an explicit editorial decision documented in the pull request.

| Field | Meaning | Editorial rule |
|---|---|---|
| `lastEditorialReview` | Date an editor reviewed the record's relevance and description | ISO date; do not infer from the publisher's page update |
| `lastVerified` | Date the canonical destination and key record facts were checked | ISO date; record only after an actual check |
| `jurisdiction` | Country or regional scope | Use ISO country codes or documented region names |
| `audience` | Intended user groups | Use concise controlled labels |
| `difficulty` | Editorial learning depth | Introductory, intermediate, advanced or reference |
| `license` | SPDX identifier or explicit access/licensing note | Never infer an open-source license from public availability |
| `canonicalUrl` | Preferred canonical destination when different from `url` | Must resolve to the publisher's canonical record |
| `maintenanceStatus` | Editorial lifecycle state | Active, stable, limited, archived or unknown; not a live uptime signal |

Optional means unknown is represented by omission, not by a guessed value. `access: 'open'` describes the availability classification used by this project and does not grant redistribution rights.

## Lifecycle definitions

- **active**: evidence of current maintenance, publication or active institutional operation.
- **stable**: a durable standard, reference or institutional resource that may not have frequent releases.
- **limited**: maintenance or scope is constrained, unclear or only partially supported.
- **archived**: the publisher or maintainer explicitly marks the resource as archived or discontinued.
- **unknown**: the evidence is insufficient to assign a defensible lifecycle state.

Do not equate an HTTP 200 response with active maintenance. Do not equate a failed request with an archived project.

## Editorial review workflow

1. Open the publisher's canonical page, not only a search result or third-party directory.
2. Confirm title, publisher, scope, intended audience and access conditions.
3. For software, inspect the upstream repository, license, release history and archive status.
4. For datasets, record jurisdiction, coverage, frequency, units and access method when the source explicitly documents them.
5. For standards and regulations, record edition/version and effective date in the description or a future dedicated version field only when verified.
6. Set `lastVerified` and `lastEditorialReview` independently. They represent different activities.
7. Preserve missing data as missing. Never fabricate review dates, licenses, release states or jurisdiction.

## Localization status

The seven README editions are maintained as separate repository files. Website category titles and descriptions and resource summaries have locale data, but the long-form field guides are not yet fully translated into all six non-English locales. A localized route must not be presented as proof that every paragraph on that route is translated. Until editorial translations are reviewed, the source-language label should remain visible.

## Coverage and parity

The canonical taxonomy is `src/data/knowledge.ts`. Scripts that need category routes should read IDs from that registry rather than maintain another handwritten list. README language links must target the maintained README files directly. The `check:readmes` CI check enforces this navigation contract.

## Source and framework references

Astro's content collection guidance recommends schemas for consistent data shape, editor validation and TypeScript support. This repository currently uses a TypeScript registry rather than migrating to content collections; the optional metadata contract above is additive and does not require an architecture migration.
