# Banking Software Comparison Catalogue

**Canonical data:** `src/data/software-comparison.json`  
**Website routes:** `/{locale}/software/` for en, fa, ar, zh-cn, es, hi and fr  
**Snapshot reviewed:** 5 December 2026  
**Initial comparison set:** 12 upstream repositories

## Purpose and boundary

This catalogue compares software components that can appear in banking, payments, financial data, ledger, identity, policy, workflow and observability architectures. It is not a vendor ranking, procurement recommendation, security audit, legal opinion or production-readiness certification.

The catalogue separates four signals that are often confused:

1. **License metadata:** SPDX identifier returned by GitHub repository metadata.
2. **Repository activity:** upstream `pushed_at` timestamp. A push is an activity signal, not proof of maintenance quality.
3. **Release activity:** latest record returned by the GitHub Releases endpoint at review time. A missing Release record does not prove that no tags, packages or official release artifacts exist.
4. **Architecture role:** the bounded responsibility of the project, not a claim that it is a complete banking system.

## Record contract

- Stable project-local ID and canonical upstream repository name.
- Repository URL, SPDX license identifier and primary language.
- Controlled architecture role.
- Deployment model as described by upstream project information or its normal deployment shape.
- Last repository push timestamp from GitHub repository metadata.
- Latest GitHub Release tag, publication date and release URL when the Releases endpoint returns a record.
- Functional scope and explicit architecture caveat.
- Snapshot review date in page copy and this document.

## Initial role taxonomy

| Role | Architectural responsibility | Not a substitute for |
|---|---|---|
| Core banking | Customer, account, savings and lending workflows | A complete bank operating model, regulatory configuration or integration estate |
| Payment orchestration | Routing and coordinating payment providers | Payment rails, scheme membership or acquiring authorization |
| Ledger | Double-entry posting and financial transaction recording | Every general-ledger, accounting and reconciliation control |
| Financial transaction database | Durable, high-integrity transaction records | Product servicing or a complete ledger policy |
| Payment-rail component | Parsing, validating or generating rail-specific messages/files | Direct network access or global rail coverage |
| Open-banking API | Permissioned bank data and payment APIs | A replacement for the bank core or legal permission to access data |
| Policy engine | Centralized policy decisions and authorization | Correct policy design, trusted inputs or control governance |
| Observability | Collection and processing of telemetry | A monitoring backend or security control by itself |
| Workflow orchestration | Durable long-running business processes | Ledger invariants, idempotency or reconciliation |
| Permissioned ledger | Shared state and governed distributed execution | Legal settlement finality or bank governance |
| Event streaming | Durable event transport and replay | Exactly-once business outcomes across external systems |
| Change data capture | Capture of committed database changes | A system of record or a replacement for domain events |

## License verification policy

The `license` value is the SPDX identifier returned by the GitHub repository metadata API at review time. It is not a legal review of:

- Every file or subdirectory in a repository.
- Dependencies, plugins, container images, documentation, model weights or datasets.
- Commercial editions, hosted services, trademarks, patents or separately licensed components.
- Network-use obligations, attribution, notices, source-disclosure or redistribution conditions in a deployment's actual configuration.

Readers must inspect the repository's current LICENSE file and all relevant third-party notices. For example, AGPL-3.0 can create source-availability obligations when modified software is made available over a network. Apache-2.0 and MIT also have notice, attribution and other conditions. A repository's SPDX field must not be interpreted as legal clearance.

## Release and maintenance policy

The last-push date is taken from the repository metadata snapshot. The latest release tag and date are taken from the GitHub Releases endpoint. If that endpoint returned an empty list, the record leaves release fields null and the site says that no GitHub Release record was returned. It does not infer a version from a tag or package registry.

A current push timestamp does not prove that maintainers respond to issues, that vulnerabilities are fixed, or that a release is supported. Before adoption, also inspect security advisories, open and closed issues, contributor concentration, release notes, supported versions, dependency health, CI status and the project's support policy.

## Selection and implementation checklist

1. Map the business capability and architecture boundary before selecting a repository.
2. Confirm current license terms and component-level notices with legal review.
3. Pin a supported release or immutable commit; avoid deploying a moving branch.
4. Inspect security policy, advisories, dependency scanning, signed artifacts and provenance.
5. Test accounting invariants, idempotency, concurrency, retries, reversals, reconciliation and auditability where money movement is involved.
6. Verify data residency, encryption, key management, identity, authorization, privacy and operational access.
7. Test failure modes, backups, restore procedures, disaster recovery, observability and upgrade/rollback paths.
8. Validate performance with realistic workloads and end-to-end integration tests.
9. Define an exit plan, data export and replacement strategy before production adoption.

## Initial catalogue snapshot

The initial comparison includes Apache Fineract, Hyperswitch, Formance Ledger, TigerBeetle, Moov ACH, Open Bank Project API, Open Policy Agent, OpenTelemetry Collector, Temporal, Hyperledger Fabric, Apache Kafka and Debezium.

The data is maintained in `src/data/software-comparison.json`. The broader 140-entry project discovery catalogue remains in `src/data/open-source-projects.json`; this comparison is a smaller, deeper set with explicit architecture, license and release fields. Do not merge the two registries or imply that all discovery entries have undergone the same verification.

## Localization and validation

All seven website routes share one canonical JSON registry. UI labels, architecture roles, filters, empty states and editorial caveats are translated. Project names, repository paths, SPDX identifiers, language names and version tags remain canonical.

Run `npm run check:catalogues`, `npm run check`, `npm run build` and `npm run test:site` before merging. Review all seven routes, including RTL layout in Persian and Arabic. Recheck the upstream metadata snapshot before each scheduled editorial refresh.
