# Architecture Documentation

This directory contains architecture decisions and dated implementation evidence.

- [Technical architecture baseline](../TECHNICAL_ARCHITECTURE.md) — system context, static-first design, technology baseline and engineering constraints.
- [Standards and Interoperability Explorer](STANDARDS_INTEROPERABILITY_EXPLORER.md) — a source-backed crosswalk between BIAN 14.0, ISO 20022, CPMI API harmonisation and BIS Project Aperta, including their distinct scopes and implementation boundaries.
- [ADR 0001: Static public core and modular backend boundary](decisions/0001-static-public-core-and-modular-backend-boundary.md) — why the public knowledge platform remains static and the gates for a future persistent backend.
- [Verified implementation baseline — 2026-12-08](implementation-status-2026-12-08.md) — evidence-based distinction between implemented, validated, deployed, live-verified, proposed and unconfigured capabilities.
- [Product Capability Register](../product/CAPABILITY_REGISTER.md) — canonical status boundaries for Knowledge, Research, Directory, Community, Events and Institute, backed by a machine-readable manifest and CI validator.
- [Localization and Translation Governance](../LOCALIZATION_AND_TRANSLATION_POLICY.md) — canonical locale registry, translation provenance, RTL requirements and route-validation policy.

## Maintenance rules

- Add an ADR when a decision changes a cross-cutting architectural constraint or has material long-term consequences.
- Do not edit a historical implementation snapshot to imply later progress. Create a new dated snapshot.
- Link every claim about production operation to code, configuration, workflow evidence or a reproducible verification result.
- Keep proposed capabilities distinct from implemented and deployed capabilities.
