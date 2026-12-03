# ADR 0001: Static Astro application on GitHub Pages

- **Status:** Accepted
- **Decision date:** 2026-12-03
- **Last verified:** 2026-12-04
- **Decision owners:** Project maintainers

## Context

Awesome Banking is a read-oriented, multilingual knowledge platform. Its initial requirements do not justify user accounts, transactional writes, a database or a continuously running application server. The project needs predictable localized routes, build-time validation and low-maintenance publication.

## Decision

The production site uses:

- Astro with static output.
- TypeScript for application and registry data.
- Tailwind CSS v4 through the Vite plugin.
- CSS custom properties for design tokens.
- GitHub Actions for validation and deployment.
- GitHub Pages for static hosting.
- npm with a committed `package-lock.json` and `npm ci` in automation.
- Seven locale routes: `/en/`, `/fa/`, `/ar/`, `/zh-cn/`, `/es/`, `/hi/` and `/fr/`.

The GitHub Pages project-site configuration is:

- Site origin: `https://saeedvarvaee.github.io`
- Base path: `/awesome-banking`
- Production URL: `https://saeedvarvaee.github.io/awesome-banking/`

All generated internal links, assets, canonical URLs, sitemap entries and alternate-language links must respect the configured base path.

The current canonical category and resource registries live in `src/data/knowledge.ts`. Locale metadata and localized category/resource copy live in the adjacent files under `src/data/`. Astro Content Collections are not part of the current implementation.

## Consequences

### Positive

- The site is served as static files without a runtime application server.
- Source content, application code and editorial changes are version-controlled.
- Locales share layouts and route patterns rather than becoming separate applications.
- Type, data, route, metadata and local-link checks run before publication.
- Hosting and maintenance remain comparatively simple.

### Trade-offs

- Content changes require a Git commit and review.
- GitHub Pages does not provide server-side rendering or runtime API routes.
- Translation completeness and editorial quality remain maintenance responsibilities.
- The project-site base path must be preserved in links, assets and metadata.
- Static publication cannot guarantee the availability or freshness of third-party resources.

## Delivery and verification

The repository contains separate workflows for pull-request validation and production deployment:

- `.github/workflows/ci.yml` runs on pull requests targeting `main`, pushes to `main` and manual dispatch.
- `.github/workflows/deploy.yml` builds and verifies the Pages artifact, then deploys it from `main`.
- `.github/workflows/validate-citation.yml` validates citation metadata.
- `.github/workflows/monitor-resources.yml` performs scheduled external-link and repository-health checks.

Both CI and deployment use `npm ci`, run Astro checks, build the static site and validate generated routes and metadata. CI additionally runs the resource-registry validator. The deployment workflow generates the social-preview image before the build and publishes the resulting static artifact.

A successful build proves that the artifact was generated. Production availability must be confirmed from the deployment workflow and public Pages URL. A resource-link monitor result is only an HTTP reachability signal, not an editorial review.

## Reconsideration triggers

Revisit this decision if the product requires authenticated user actions, server-side personalization, transactional workflows, a database or capabilities that cannot reasonably be delivered as static output. Any proposed change must compare operational cost, security, accessibility, localization, data integrity and migration impact.
