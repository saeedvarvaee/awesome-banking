# Full-route browser accessibility QA

The browser QA workflow runs against the exact pull-request revision before merge and against the exact deployed commit after a successful Pages deployment.

## Reproducibility

- Browser tooling is a development dependency, pinned in `package.json` and `package-lock.json`.
- CI installs dependencies only with `npm ci`.
- Playwright Core installs the Chromium browser binary in the runner. Browser binaries are runner-managed and are not committed.
- GitHub Actions are pinned to immutable commit SHAs.

## Automated coverage

- Every unique URL in the generated sitemap is visited.
- axe-core checks WCAG 2.0/2.1/2.2 A and AA rules. Critical and serious violations fail the job.
- The suite checks page language and direction, viewport metadata, one H1, one main landmark, seven locale links, horizontal overflow, browser exceptions and image intrinsic dimensions or CSS aspect ratios.
- Representative page families are additionally checked at 320, 390, 768, 1024, 1440 and 1920 CSS pixels.
- Root and locale homepages exercise skip links and language selectors.
- Reports and responsive screenshots are retained as workflow artifacts.

Automated axe results do not certify WCAG conformance. Manual keyboard, screen-reader, zoom/reflow, focus visibility, motion and assistive-technology review remains necessary.
