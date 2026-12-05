# Website Audit — Pre-Redesign Baseline

Date: 2026-12-05

Repository: https://github.com/saeedvarvaee/awesome-banking

Production branch: main

Baseline commit: 0e36baa323212c7d53367071b171edd38581e5f6

## Confirmed architecture

- Astro 7.4.14.
- TypeScript.
- Tailwind CSS 4 through the Vite plugin.
- Static output.
- GitHub Pages base path: /awesome-banking.
- Seven locale codes: en, fa, ar, zh-cn, es, hi, fr.
- Shared homepage component: src/components/LocaleHome.astro.
- Shared navigation: src/components/SiteHeader.astro.
- Shared layout: src/layouts/BaseLayout.astro.
- Existing centralized knowledge data and localized category/resource registries.
- Existing scripts for site, data, domain, README parity, institution, resource-link and open-source project checks.
- Existing CI and GitHub Pages workflows.

## Confirmed strengths

1. Shared LocaleHome architecture allows a common homepage feature to be delivered consistently across all locale routes.
2. Locale definitions already distinguish RTL Persian and Arabic from LTR locales.
3. Astro is configured for static deployment and the GitHub Pages subpath.
4. Existing resource, domain and institutional data are centralized and must remain the source of truth.
5. The repository already has substantial validation scripts and CI workflows.

## Confirmed risks to validate in CI/browser

1. Changes to shared homepage markup can affect all seven localized pages.
2. External avatar and social destinations require network availability; the site must remain usable if an image host is unavailable.
3. Clipboard access requires a secure context and must provide graceful failure feedback.
4. WhatsApp username deep links depend on account username activation and rollout/link resolution.
5. Visual glass effects must not reduce contrast or cause mobile performance regressions.
6. Existing routes and filter behavior must be regression-tested after styling changes.

## Execution limitations

The current execution environment could read and write repository files through the connected GitHub integration, but outbound DNS access from the local build container failed. Therefore npm installation, Astro type-check, production build and browser automation were not executed locally in this session. These checks must be completed by the repository CI workflow after the redesign pull request is opened.

## Not claimed

No Lighthouse score, browser test, production deployment, full seven-language content audit or full route crawl is claimed by this document. Those require executed test evidence.

## Redesign implementation update

The shared navigation now preserves the current route suffix when changing locale. The shared stylesheet now applies a consistent premium glass and responsive treatment to the main existing page families: knowledge, resources, research, datasets, institutional registers, learning paths, specialist banking, roadmap and books.

The dedicated bookshelf route has a separate implementation audit in `docs/QUALITY/BOOKSHELF_AUDIT.md`.

This is a partial implementation update, not a declaration that all page templates have been individually redesigned or that the full site has passed browser QA. Route-by-route visual review, seven-locale content review, responsive screenshot comparison, production build and Lighthouse remain outstanding.
