# ADR 0001: Static Astro application on GitHub Pages

- **Status:** Accepted for the initial implementation
- **Date:** 2026-12-03
- **Decision owners:** Project maintainers

## Context

Awesome Banking is a multilingual, editorial knowledge platform. Its first release is primarily read-oriented and does not require user accounts, transactional writes, a database, or a continuously running application server. The repository needs a maintainable way to generate localized pages, validate content, and publish static output at low operational cost.

The project has approved Astro, TypeScript, Tailwind CSS, GitHub Actions, and GitHub Pages as its baseline technologies. The implementation must preserve the repository path when deployed as a project site.

## Decision

The initial website will use:

- Astro with static output.
- TypeScript with strict Astro configuration.
- Tailwind CSS v4 through its official Vite plugin.
- CSS custom properties as the semantic design-token layer.
- Four locale route prefixes: `/en/`, `/fa/`, `/ar/`, and `/zh-cn/`.
- English as the canonical editorial language.
- Persian and Arabic pages with right-to-left document direction.
- GitHub Actions for type checking and production builds.
- GitHub Pages as the intended static hosting target.

The GitHub Pages project-site configuration uses:

- Site origin: `https://saeedvarvaee.github.io`
- Base path: `/awesome-banking`

All internal links and generated asset references must respect Astro's configured base path. Canonical URLs must include the repository path.

## Consequences

### Positive

- The initial product can be served as static files without a database or application server.
- Editorial content and application code remain version-controlled.
- Localized routes share layouts and components rather than becoming separate applications.
- The build can detect many content and type errors before publication.
- Hosting and maintenance costs remain low.

### Trade-offs

- Content changes require a Git commit and review.
- GitHub Pages does not provide server-side rendering or runtime API routes.
- Locale completeness and translation quality remain editorial responsibilities.
- The project-site base path must be preserved in links, assets, canonical URLs, and deployment configuration.

## Delivery constraints

The first implementation milestone provides the application skeleton and CI build validation. Production deployment is a separate gate and must not be considered active until:

1. A generated npm lockfile is committed.
2. The GitHub Pages publishing source is configured to GitHub Actions.
3. A deployment workflow has been reviewed and added.
4. The deployed site is checked at the actual project URL.

CI currently installs the exact direct dependencies declared in `package.json`. A committed lockfile and `npm ci` are required before the first production deployment to make transitive dependency resolution reproducible.

## Reconsideration triggers

Revisit this decision if the product requires authenticated user actions, server-side personalization, transactional workflows, a database, or capabilities that cannot reasonably be delivered as static output. Any proposed change must compare operational cost, security, accessibility, localization, and migration impact.
