# Product Strategy

**Status:** Implemented strategy baseline for the product-experience workstream  
**Review date:** 2026-12-07  
**Scope:** Product positioning, audience needs, discovery and experience. This document does not replace the technical architecture, editorial governance, translation engineering or source-verification workstreams.

## Product definition

Awesome Banking is an open, multilingual knowledge and discovery hub for the global banking and financial system. It connects a 35-domain knowledge taxonomy with curated resources, institutional sources, research, data, learning pathways, technical references and open-source projects.

It is a public knowledge product, not a regulator, accreditation body, financial adviser, official institutional register, job-placement service or guarantee that every listed source is current or suitable in every jurisdiction.

## Value proposition

A reader should be able to move from a question to a defensible next step:
- understand the concept and its boundaries;
- identify the relevant banking domain and adjacent subjects;
- locate original institutional, academic or technical sources;
- choose a learning or research route appropriate to their task;
- distinguish curated editorial material from primary evidence and machine translation.

The differentiator is the connection between domains, source types, practical learning and technology references, not the raw number of links.

## Audience priorities

| Audience | Primary job | Existing destination |
|---|---|---|
| Students | Build foundations and progress in sequence | `/[locale]/learning-paths/` |
| Researchers | Find papers, institutional publications and data | `/[locale]/research/publications/`, `/[locale]/datasets/` |
| Banking professionals | Reach specialist frameworks, operations and supervisory material | `/[locale]/specialist-banking/`, domain guides |
| Developers and technologists | Find APIs, standards, software and infrastructure references | `/[locale]/api-guides/`, `/[locale]/software/` |
| Executives and analysts | Compare institutions and understand system structure | `/[locale]/comparisons/`, `/[locale]/institution-registers/` |

The new audience pathways on the Knowledge Hub are an orientation layer over existing destinations. They do not create duplicate catalogues or parallel data sources.

## Product principles

1. **Canonical data first.** Reuse the current category, resource, locale and guide registries.
2. **Primary-source clarity.** Separate institutional identity, source evidence, editorial interpretation and translation status.
3. **Task-led discovery.** Help readers choose a next action instead of presenting undifferentiated links.
4. **Static-first delivery.** Do not introduce accounts, databases, paid APIs or tracking without a demonstrated requirement.
5. **Progressive depth.** Keep entry pages concise; link to detailed domain and research material.
6. **Honest status.** Planned, partially implemented, machine-generated and human-reviewed work must remain distinguishable.
7. **Locale parity.** New navigation and pathways must work in all seven supported locales and preserve RTL for Persian and Arabic.
8. **Maintainability.** Every feature must justify its long-term content and engineering cost.

## Product boundaries

Awesome Banking does not certify resources, provide legal or investment advice, promise professional outcomes, guarantee completeness of institution coverage, or imply endorsement or partnership from listed entities. Access and licensing conditions must be checked at the original publisher.

## Success definition

A successful visit ends with a useful task completed: a learner finds a sensible starting sequence, a researcher reaches an original publication, a professional locates a relevant framework, a developer finds technical documentation, or a contributor understands the review process. Traffic and page count alone are not product success.
