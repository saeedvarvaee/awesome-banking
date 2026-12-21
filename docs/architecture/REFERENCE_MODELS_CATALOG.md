# Architecture reference models catalogue

Status: Educational reference material  
Implementation: Static Astro pages, generated for all seven canonical locales  
Last reviewed: 2026-12-21

## Scope

The Reference Architecture Library adds twelve logical models under the existing Architecture Explorer route:

- Universal Banking
- Core Banking
- FinTech Platform
- Multi-tenant SaaS
- AI-enabled Application
- Backend Services
- Mobile Application
- Data Platform
- Cloud-native Platform
- Blockchain and Tokenization
- Payments and Settlement
- Open Banking and API Ecosystem

Each model describes purpose, a typical flow, core responsibilities, cross-cutting security and operational controls, trade-offs, scope limitations and selected further reading.

## Architecture principles

1. Models are logical reference views, not vendor blueprints or production deployment specifications.
2. A financial posting, payment authorization, clearing and settlement are distinct events.
3. A client application is untrusted. Authorization and financial invariants must be enforced by trusted services.
4. A token representation does not independently establish legal title or regulatory treatment.
5. AI model output is probabilistic. High-impact financial actions require deterministic controls, traceability and appropriate human oversight.
6. Tenant isolation must cover APIs, caches, jobs, exports, support tools and data stores, not only a tenant identifier.
7. Kubernetes, microservices, blockchain and agents are options, not default requirements.

## Source boundaries

The linked standards and institutional references provide background for the named subject areas. They do not certify the complete architecture model or imply endorsement by the referenced organization. Jurisdiction-specific legal, regulatory, accounting and scheme requirements must be assessed separately.

## Implementation boundary

The route is static and uses native HTML disclosure controls. No runtime API, backend, database, external font, paid service or client-side framework is introduced. Locale route generation uses the existing locale registry.
