# Product Requirements Document

**Status:** Baseline requirements  
**Review date:** 2026-12-07  
**Product:** Awesome Banking

## Problem

The repository already contains extensive domain, resource, research and learning material. The product risk is not only missing content. Readers can encounter a large catalogue without knowing which route best matches their task, how sources relate, or what to do next.

## Goals

- Make the platform's purpose and boundaries understandable.
- Provide task-oriented entry points for the five primary audiences.
- Preserve the 35-domain taxonomy and canonical resource registry.
- Connect domains to relevant research, learning and technical destinations.
- Maintain coherent seven-locale and RTL/LTR experiences.
- Keep claims about verification, editorial review and product capability evidence-based.

## Non-goals

- Rebuilding search, translation, source verification or CI infrastructure.
- Creating user accounts, saved progress, a backend, a recommendation engine or analytics tracker.
- Replacing the canonical resource dataset with page-local content.
- Claiming comprehensive global regulatory or institutional coverage.
- Duplicating the existing public roadmap or editorial governance policy.

## Functional requirements

| ID | Requirement | Acceptance evidence |
|---|---|---|
| PR-01 | Identify audience-specific starting routes | Five visible pathways on the Knowledge Hub |
| PR-02 | Preserve all 35 knowledge domains | Existing category registry remains the source |
| PR-03 | Keep pathways localized | Seven locale dictionaries and route generation |
| PR-04 | Preserve correct directionality | Persian and Arabic use RTL; other locales LTR |
| PR-05 | Link only to existing destinations | Route targets checked against repository routes |
| PR-06 | Provide useful no-JavaScript content | Links render as ordinary anchors in static HTML |
| PR-07 | Support keyboard and reduced motion | Focus-visible styles and reduced-motion override |
| PR-08 | Avoid duplicate data ownership | Pathway copy is navigation metadata, not a new resource registry |

## Non-functional requirements

- Static output and GitHub Pages compatibility.
- No new runtime dependency or external API.
- Semantic headings, links and main landmark.
- Responsive layout at narrow and wide viewports.
- No horizontal overflow introduced by the new section.
- Existing search, filters, language switching and route generation remain intact.
- Build and repository quality gates must pass before merge.

## Dependencies and ownership

The product experience consumes canonical data and infrastructure maintained by the other workstreams. It must not change their schemas or claim their work as part of this PR. Technical implementation remains in Astro and the existing CSS system.

## Acceptance and release

A pull request is the integration boundary. Merge only after required checks pass, route targets are confirmed, the seven-locale build succeeds, and full-route browser/accessibility QA is green. This branch is not itself a production release.
