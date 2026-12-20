# Polyglot Engineering for the Awesome Banking Site

## Objective

Use the repository's programming-language ecosystem to improve the actual site's reliability and maintainability. This is build-time quality engineering, not another language catalogue and not an expansion of Developer Lab.

## Runtime boundary

The public site remains an Astro static site deployed to GitHub Pages. TypeScript, JavaScript, HTML and CSS are its production application stack. Python and SQLite run only in CI against generated files. No persistent server, database service, customer data or runtime dependency is introduced.

## Implemented quality pipeline

After Astro builds `dist/`, the Python audit parses the generated HTML documents and checks:

- all seven locale directories exist and contain valid pages;
- document language metadata matches the locale registry;
- every page has a title, exactly one canonical URL and a primary H1;
- each canonical URL matches the actual locale-relative output route and the GitHub Pages origin/base path;
- every generated route exists in all seven locales;
- route and canonical URL uniqueness are enforced by SQLite constraints;
- invalid schema values, duplicate route keys and duplicate canonical URLs fail the audit.

The CI run executes built-in Python unit tests for the parser, canonical path mapping and SQLite schema constraints. It then runs the audit and uploads `reports/polyglot-site-audit.json` as inspectable evidence. The report records page counts, route counts, per-locale counts, canonical URL counts, route-locale coverage and all failures.

## Language responsibilities

| Layer | Tool | Responsibility |
| --- | --- | --- |
| Site runtime | Astro, TypeScript, JavaScript, HTML, CSS | Static generation, accessible UI, navigation and client-side behavior |
| Generated-output QA | Python | Parse rendered HTML and produce deterministic audit evidence |
| Relational integrity QA | SQLite / SQL | Enforce uniqueness, locale membership and route coverage metrics |

Other languages in the repository's learning and research material remain separate. Go, Rust, Java, Kotlin, C#, Scala, R, Julia, COBOL, Solidity, Vyper, Move and Cairo are not added to the production runtime merely to claim polyglot support. A future CI tool must solve a demonstrated problem, have tests and controlled dependencies, and produce measurable quality value.

## Safety and reproducibility

- No production banking, account, customer, payment or credential data is read or written.
- The audit is offline and deterministic after the static build.
- SQLite is in-memory; no database file or service is required.
- The audit fails closed on invalid canonical metadata, missing locale routes and integrity violations.
- Existing browser accessibility, Lighthouse, security, route and link checks remain independent controls.

## Scope exclusions

This change does not alter Developer Lab, Advanced Language Ecosystem, public navigation, sitemap routes, page styling or the site's production runtime.
