# International Reference Benchmark

**Review date:** 2026-12-04  
**Purpose:** Compare the role of Awesome Banking with established international financial-services knowledge and open-source projects.

Awesome Banking is a curated discovery and learning layer. It is not a replacement for institutional standards, specialist communities, or production software platforms. The benchmark therefore focuses on practices that can be adopted without copying another project's scope.

## Reference projects and practices

### FINOS

- Project landscape: https://www.finos.org/projects
- GitHub organization: https://github.com/finos
- Community and governance: https://community.finos.org/
- Collaborative principles: https://community.finos.org/docs/governance/collaborative-principles/

FINOS demonstrates how a financial-services ecosystem can connect projects, standards, working groups, governance, contributor pathways and community communication. Its value is not just the list of repositories. The surrounding governance and collaboration model is part of the product.

**What Awesome Banking should adopt**
- Distinguish software projects, open standards, datasets and community resources.
- Make contribution paths and editorial ownership explicit.
- Link every technical project to its upstream documentation, license and issue tracker.
- Keep a visible process for corrections and source proposals.

### Apache Fineract

- Official documentation: https://fineract.apache.org/docs/stable/
- Project: https://github.com/apache/fineract

Fineract is a maintained core-banking platform with versioned documentation, architecture guidance, API contracts and practical deployment considerations. It illustrates the depth expected when a resource is a software platform rather than a general article.

**What Awesome Banking should adopt**
- Link to versioned, official documentation rather than only a repository homepage.
- Explain the banking workload a project supports and what it does not provide.
- Surface API, architecture, security and deployment documentation when available.
- Distinguish a maintained production-oriented platform from a tutorial, prototype or abandoned repository.

### Mojaloop

- Official technical documentation: https://docs.mojaloop.io/
- Technical overview: https://docs.mojaloop.io/technical/
- Project: https://github.com/mojaloop/mojaloop

Mojaloop connects payment-system concepts to architecture, participant roles, clearing, settlement, implementation documentation and financial-inclusion use cases. This is a useful model for turning an abstract topic into an operational learning path.

**What Awesome Banking should adopt**
- Explain the real financial workflow behind a technology.
- Identify participants, responsibilities, settlement assets and risk allocation.
- Connect standards, architecture documents, implementation references and use cases.
- Avoid describing a technology as a solution without explaining the operating model.

### BIS, Basel Committee and IMF

- BIS: https://www.bis.org/
- Basel Framework: https://www.bis.org/basel_framework/
- IMF: https://www.imf.org/
- IMF data: https://data.imf.org/

These institutions provide primary research, policy material, supervisory standards and comparable datasets. They are the reference point for claims about prudential rules, financial stability, monetary systems and cross-country financial indicators.

**What Awesome Banking should adopt**
- Prefer primary institutional sources over commentary for standards and regulatory claims.
- Record jurisdiction, effective date, methodology, data vintage and coverage where relevant.
- Separate a binding standard from a consultation, working paper, speech or explanatory note.
- Never turn an institution's name into an implied endorsement of this repository.

## Positioning comparison

| Dimension | Specialist global projects | Awesome Banking's intended role |
|---|---|---|
| Scope | Deep focus on one platform, standard, institution or problem | Cross-domain map of banking knowledge and resources |
| Authority | Upstream project maintainers or issuing institution | Curates and explains sources; does not replace them |
| Technical depth | Implementation, API, architecture and governance detail | Directs readers to the correct depth and adds field-level context |
| Learning | Project-specific onboarding and documentation | Cross-field learning paths for banking students and practitioners |
| Maintenance | Maintains its own product, standards or community | Maintains source quality, metadata, translations and discovery paths |
| Community | Project contributors, members and implementers | Readers, researchers, educators and maintainers proposing useful sources |

## Gaps and implementation priorities

1. **Source provenance:** each resource should expose publisher, canonical URL, resource type, language, access conditions and supported knowledge areas.
2. **Editorial accountability:** maintainers should record a human review date only after checking the actual publisher page and confirming the summary.
3. **Operational usefulness:** each field guide should connect concepts to bank workflows, metrics, controls and practitioner questions.
4. **Primary-source hierarchy:** regulatory and statistical claims should lead to the issuing institution or dataset, not a secondary summary.
5. **Contribution governance:** resource proposals should explain relevance, authority, jurisdiction, access and category fit.
6. **Localization integrity:** translated descriptions must preserve technical meaning; official names and acronyms should remain searchable.
7. **Software maturity:** distinguish maintained software, reference implementations, SDKs, research prototypes and archived projects.

## Current implementation status

- 35 banking categories have localized titles and descriptions in six non-English languages.
- 62 curated resource summaries have translations in all six non-English languages.
- 35 analyst field guides cover operating focus, a formula or analytical measure, clearly labeled illustrative examples, metrics, controls and practitioner questions in English.
- Related-category links are generated from shared resource relationships.
- A weekly external-link monitor detects confirmed 404/410 responses and opens or updates an issue.
- Editorial review dates are not fabricated; HTTP reachability is kept separate from human content verification.
- Category topic labels remain in standardized English terminology and are not yet fully localized.

## Sources

- FINOS project landscape and collaboration practices: https://www.finos.org/projects and https://community.finos.org/docs/governance/collaborative-principles/
- Apache Fineract stable documentation: https://fineract.apache.org/docs/stable/
- Mojaloop technical overview: https://docs.mojaloop.io/technical/
- Google people-first content guidance: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google localized page guidance: https://developers.google.com/search/docs/specialty/international/localized-versions
