# Testing Strategy

## Purpose

This document describes the test layers that exist in the repository and the additional contracts introduced by the engineering-baseline tranche. It distinguishes static checks, unit tests, production-output checks and real-browser checks.

## Existing test layers

| Layer | Current mechanism | What it can establish |
|---|---|---|
| Type/content analysis | `npm run check` | Astro and TypeScript diagnostics covered by the configured project |
| Unit tests | `node --test scripts/lib/*.test.mjs` | Isolated behavior in the tested Markdown and localization processors |
| Data/catalogue validation | Dedicated `scripts/check-*.mjs` commands | Structural integrity, required metadata and cross-file references |
| README/domain checks | `check:readmes`, `check:domains` | Structural language navigation and domain-document contracts |
| Static output | `npm run build`, `npm run test:site` | Generated routes, metadata, assets, internal links and static accessibility assertions |
| Workflow security | `check:action-pins`, CodeQL and workflow permissions | Selected supply-chain and source-analysis controls |
| Lighthouse | Existing Lighthouse workflows | Lab performance, accessibility, best-practice and SEO diagnostics |
| Browser E2E | Not present in the baseline `package.json`; overlapping full-route Playwright/axe implementations are open in PRs #263 and #258 (with older related work in #184, #197 and #250) | Real browser behavior, viewport checks and axe results only after one consolidated implementation is merged and passes on the target SHA |

## Regression principles

- Test behavior rather than merely checking that a file exists.
- Keep test inputs deterministic and avoid depending on live third-party services for unit tests.
- Validate the production base path, not only root-mounted development routes.
- Test localized route generation from canonical locale and taxonomy sources.
- Distinguish an unavailable third-party endpoint from a broken local route.
- Preserve failure artifacts for browser, link and Lighthouse jobs.
- Do not weaken assertions to make a workflow green. Change an assertion only when its original contract is incorrect and the replacement is documented.
- Avoid tests that require credentials or expose secrets to untrusted pull-request code.

## Commands

Use the repository's existing package scripts:

```bash
npm ci
npm run check
npm run test:unit
npm run check:action-pins
npm run check:readmes
npm run check:domains
npm run test:data
npm run check:catalogues
npm run check:governance
npm run check:topic-locales
npm run build
npm run test:site
```

Other catalogue-specific commands are listed in `package.json`. Run the relevant focused check after a targeted change, then run the full quality gate before release.

## Browser test coverage

The baseline branch does not declare a browser-test script in `package.json`. PR #263 contains a newer Playwright/axe implementation, while PR #258 also contains overlapping browser workflow and runner files. Older PRs #184, #197 and #250 overlap the same paths. Do not merge these independently: select one implementation, rebase it onto the current main SHA, reconcile its route and accessibility fixes with the other changes, then run it on the resulting commit. Until that work is merged and passes on the exact main revision, browser coverage must be described as pending rather than an existing main-branch guarantee.

A complete browser suite should include:

- All sitemap routes, with explicit handling for intentionally excluded routes
- Desktop and mobile viewport classes
- English LTR and Persian/Arabic RTL
- Direct navigation and refresh on nested GitHub Pages paths
- Navigation and language-switcher behavior
- Keyboard access and visible focus
- Axe WCAG checks, including contrast and target size
- Failed image and missing asset behavior

## Test evidence

CI results must be tied to the exact commit SHA. A successful workflow on an earlier commit does not validate a later revision. Preserve artifacts and record the workflow URL, conclusion, and any known skipped tests in release evidence.

A test result is not a legal, editorial, translation, or bibliographic certification unless the test explicitly validates that property.
