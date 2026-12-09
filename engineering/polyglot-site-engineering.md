# Polyglot Engineering for the Awesome Banking Site

## Objective

Use the repository's programming-language ecosystem to improve the quality, reliability, maintainability and growth of the actual Awesome Banking website. This is an engineering architecture, not a new Developer Lab page and not a catalogue of languages.

## Runtime boundary

The public site is an Astro static site deployed to GitHub Pages. Astro, TypeScript, JavaScript, HTML and CSS are therefore the production application stack. GitHub Pages does not run persistent Python, JVM, .NET, Go, Rust, database-server or smart-contract processes for visitors. Adding server runtimes to the browser or pretending that a static host executes them would be misleading and would increase attack surface.

Additional languages are used where they provide a real engineering advantage:

| Layer | Language/tool | Intended responsibility |
| --- | --- | --- |
| Site runtime | TypeScript, JavaScript, HTML, CSS | Accessible pages, navigation, search, client interactions and static generation |
| Content engineering | Python | Deterministic content, locale, metadata and generated-output audits |
| Structured data QA | SQL / SQLite | Uniqueness, referential integrity, route and locale coverage checks |
| Service/tooling candidates | Go, Rust, Java, Kotlin, C#, Scala | Only introduce as independently tested build-time tools or WebAssembly modules when a measured bottleneck or concrete capability justifies them |
| Quantitative research content | R, Julia, Python | Reproducible calculations and validation for research datasets and educational examples |
| Mainframe and legacy research | COBOL | Verified examples and documentation for banking modernization content |
| Digital-asset research | Solidity, Vyper, Move, Cairo | Static examples and isolated local test fixtures; never production keys, live assets or deployment from the public site |

## First implemented integration: generated-site quality audit

The Python audit runs after Astro has generated `dist/`. It parses actual rendered HTML rather than source strings, checks locale and canonical metadata, and loads every localized page into an in-memory SQLite database. SQL constraints and queries detect duplicate canonical URLs and missing locale coverage. A machine-readable report is written to `reports/polyglot-site-audit.json`.

This audit complements, rather than replaces, Astro type checks, the existing route checks, accessibility checks, link checks, security scanning and browser QA.

## Adoption rules

1. A language is added to the production build only when it solves a demonstrated problem better than the existing TypeScript/Node toolchain.
2. Every added tool must have a pinned or controlled version, deterministic inputs, bounded execution time, tests, clear ownership and a documented failure mode.
3. Build-time tools must not introduce a runtime service dependency into GitHub Pages.
4. Generated data must have one canonical source. Do not maintain parallel hand-edited copies.
5. Never add real customer, payment, account, credential, private-key or production banking data to examples, test fixtures or reports.
6. Measure bundle size, build time, accessibility, route coverage, content integrity and maintenance cost before adopting another runtime.
7. Do not add a language merely to claim that the site uses it. COBOL, quantitative languages and smart-contract languages belong in the site only where they materially improve banking knowledge, research or tested engineering utilities.

## Next engineering stages

- Expand the generated-output audit to validate structured metadata and internal asset references.
- Add a reproducible data pipeline only for catalogues with a defined source, provenance and update policy.
- Evaluate WebAssembly for a concrete browser-side capability only after measuring bundle size, cold-start time, memory use and accessibility impact.
- Introduce additional compiled-language tools only as isolated, tested utilities with a measurable quality benefit.
