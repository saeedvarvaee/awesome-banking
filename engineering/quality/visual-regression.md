# DS-09 Visual Regression and Performance Engineering

## Scope

This layer adds screenshot comparison without replacing the existing repository quality gate, full-route browser QA, responsive checks, or Lighthouse workflows.

It is intentionally additive:
- Existing Astro routes, locale data, design tokens, content catalogues, and deployment configuration are not modified.
- No production dependency is added.
- The visual workflow has read-only repository permissions.
- The baseline is built from the pull request base revision and compared with the candidate build.
- The comparison uses the same runner, browser, viewport, locale, and reduced-motion preference for both revisions.

## Visual regression workflow

Workflow: `.github/workflows/visual-regression.yml`

Script: `scripts/visual-regression.mjs`

Pull requests use a representative smoke matrix:
- All seven localized homepages.
- Existing localized architecture, standards, developer-lab, advanced-language, books, and search routes.
- A deterministic sample of up to two knowledge-domain routes per locale across all seven languages.
- 390px mobile and 1440px desktop viewports.

Scheduled and manually dispatched full runs discover knowledge-domain routes in all seven locales from the generated sitemap and test five viewport widths: 320, 390, 768, 1024, and 1440 pixels.

The script waits for document fonts and image completion, disables animation during capture, compares decoded PNG pixels in Chromium, and writes JSON and Markdown reports. Failed screenshot pairs are retained as workflow artifacts.

The default changed-pixel tolerance is 0.3%. It is a starting point, not permission to ignore visible regressions. Large structural changes, different screenshot dimensions, navigation failures, and page errors must be reviewed. Baseline images are generated from the base revision during the workflow rather than committed to the repository, avoiding stale snapshots and merge conflicts.

## Performance budgets

`performance-budgets.json` records engineering targets separately from currently enforced Lighthouse assertions.

Field Core Web Vitals targets at the 75th percentile:
- LCP: 2.5 seconds or less.
- INP: 200 milliseconds or less.
- CLS: 0.1 or less.

Lighthouse is a laboratory signal. Its TBT metric is useful for diagnosing main-thread blocking but is not a substitute for field INP. The existing `.lighthouserc-pr.json` and `.lighthouserc.json` assertions are not weakened or silently rewritten by this change.

The target Lighthouse scores are 90 for Performance and 95 for Accessibility, Best Practices, and SEO. These are objectives for measured improvement, not claims about the current site score.

## Existing quality systems retained

- `quality-gate.yml`: repository-wide static, data, build, and governance checks.
- `live-browser-qa.yml`: sitemap-driven browser, responsive, and axe-core checks.
- `lighthouse.yml`: pull-request/release laboratory performance audit.
- `lighthouse-performance.yml`: published-site mobile monitoring.
- `check-responsive-design.mjs`: source-level responsive contract.

Do not create a second generic quality gate or duplicate the full-route browser suite. The visual workflow owns screenshot comparison only.

## Failure handling

A visual failure must not auto-update or approve its own baseline. Review the report and the baseline/candidate screenshot pair. If the change is intentional, the pull request description should explain the affected route, locale, viewport, and design reason.

Do not fix a screenshot failure by hiding content, reducing text size, disabling responsive behavior, changing locale direction, removing images, or weakening existing checks.

## Local execution

Build the base revision and candidate revision into separate working directories, start each with `astro preview` on different ports, install Chromium through the existing `playwright-core` dependency, and run:

```sh
VISUAL_BASE_URL=http://127.0.0.1:4321/awesome-banking/ \
VISUAL_CANDIDATE_URL=http://127.0.0.1:4322/awesome-banking/ \
node scripts/visual-regression.mjs
```

Set `VISUAL_FULL_MATRIX=true` for the full route and viewport matrix. Set `VISUAL_MAX_DIFF_RATIO` only when a reviewed project decision justifies a different tolerance.

## Acceptance

- The candidate and baseline builds both complete.
- Every selected route responds with HTTP 200 in both builds.
- Screenshot dimensions match.
- No comparison exceeds the approved changed-pixel ratio.
- Reports are uploaded even when the comparison fails.
- Existing quality, browser, responsive, and Lighthouse workflows remain unchanged.
