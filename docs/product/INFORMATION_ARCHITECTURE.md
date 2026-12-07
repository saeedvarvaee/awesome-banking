# Information Architecture

**Status:** Current-state model and product guidance  
**Review date:** 2026-12-07

## Canonical structure

The platform's primary knowledge model remains the 35-domain taxonomy in `src/data/knowledge.ts`. Domain long-form guides live under `docs/domains/`; localized category titles, descriptions and topic labels are supplied by the existing locale registries. The product layer must consume these sources rather than create a competing taxonomy.

## Five layers

1. **Platform destinations:** Knowledge Hub, resources, research, learning paths, datasets, institutional registers, comparisons, API guides, software and governance.
2. **Domains:** the 35 established banking and financial-system fields.
3. **Topics:** domain-level subject branches from the canonical category records and guides.
4. **Concepts and mechanisms:** terms and processes explained within editorial/domain content.
5. **Evidence and application:** primary sources, standards, papers, datasets, software, practical exercises and case studies.

A resource is not a concept. A publisher is not a publication. An institution directory is not a legal register. A translation is not an independent source. These distinctions should remain visible in labels and metadata.

## Discovery relationships

- Domain → related domains, learning path, institutional source, standard, publication, dataset and software.
- Research record → publisher, DOI or canonical source, document type, access note and related domains.
- Learning module → prerequisite, learning objective, relevant domain and evidence-backed resource.
- Institution → jurisdiction, mandate, authority type and official register/source.
- Software/API → maintainer, implementation purpose, documentation and maintenance caveat.

Only render relationships supported by existing records. Do not infer jurisdiction, legal status, endorsement or active maintenance from a name alone.

## Navigation rules

- Keep global navigation compact and consistent.
- Use breadcrumbs for genuinely nested pages.
- Make the Knowledge Hub an orientation and domain-discovery layer.
- Keep specialized directories as destinations rather than duplicating their records on the homepage.
- Preserve locale route suffixes only where the equivalent localized route exists.
- Use clear link text and avoid icon-only navigation.

## Content placement

| Content | Canonical home |
|---|---|
| Domain taxonomy and category metadata | `src/data/knowledge.ts` |
| Long-form domain guide | `docs/domains/` |
| Learning curriculum | `docs/LEARNING_PATHS.md` and localized learning-path route |
| Research publication records | `src/data/research-publications.json` |
| General curated resources | `src/data/knowledge.ts` |
| Locale definitions | `src/data/locales.ts` and locale registries |
| Editorial review process | `docs/EDITORIAL_GOVERNANCE.md` |
| Technical architecture | `docs/TECHNICAL_ARCHITECTURE.md` |

## Change control

A taxonomy change requires a documented reason, impact analysis for category IDs and URLs, updates to affected registries and translations, and relevant tests. Do not rename or reorder domains merely for visual symmetry.
