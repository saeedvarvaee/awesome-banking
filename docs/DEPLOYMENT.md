# Deployment and Release Operations

**Project:** Awesome Banking  
**Primary host:** GitHub Pages  
**Production URL:** https://saeedvarvaee.github.io/awesome-banking/  
**Production branch:** `main`  
**Build output:** `dist/`  
**Node.js version:** Defined by `.nvmrc`  
**Package manager:** npm, locked by `package-lock.json`

---

## 1. Deployment model

Awesome Banking is built as a static Astro website and published through GitHub Pages.

The repository uses two independent workflows:

- `.github/workflows/ci.yml` validates pull requests and pushes to `main`.
- `.github/workflows/deploy.yml` builds, verifies, and publishes the production artifact from `main`.

The deployment workflow does not publish pull-request builds. A production deployment is created only for the `main` branch.

The production build is generated from the exact dependency tree recorded in `package-lock.json`. CI and deployment use `npm ci`, not an unconstrained dependency installation.

## 2. First-time GitHub Pages setup

A repository administrator or maintainer must configure the publishing source once:

1. Open the repository on GitHub.
2. Go to **Settings**.
3. Open **Pages** in the sidebar.
4. Under **Build and deployment**, locate **Source**.
5. Select **GitHub Actions**.
6. Save the setting if GitHub presents a Save action.

Do not select **Deploy from a branch**. The project already has a custom Actions workflow that builds Astro and uploads the generated `dist/` directory as the Pages artifact.

After the source is configured, open **Actions**, select **Deploy to GitHub Pages**, and run the workflow on `main`. A normal push to `main` will also trigger a production deployment.

## 3. Local release commands

Use Node.js as specified in `.nvmrc`. From the repository root:

```bash
npm ci
npm run check
npm run build
npm run test:site
```

The commands have distinct responsibilities:

- `npm ci` installs the exact dependency versions and integrity records in the lockfile.
- `npm run check` runs Astro and TypeScript diagnostics.
- `npm run build` generates the static production site in `dist/`.
- `npm run test:site` validates the built HTML, localized routes, metadata, alternate-language links, and local HTML link targets.

Do not edit files in `dist/` manually. They are generated output and are recreated by every build.

## 4. Automated quality gates

The CI workflow runs on pull requests targeting `main`, pushes to `main`, and manual dispatches.

The required validation sequence is:

1. Install the exact dependency tree using `npm ci`.
2. Run Astro type checks.
3. Build the static site.
4. Validate the built output.

The output validation expects these routes:

| Route | Language | HTML language | Direction |
| --- | --- | --- | --- |
| `/` | English language selector | English | LTR |
| `/en/` | English | `en` | LTR |
| `/fa/` | Persian | `fa` | RTL |
| `/ar/` | Arabic | `ar` | RTL |
| `/zh-cn/` | Simplified Chinese | `zh-CN` | LTR |
| `/es/` | Spanish | `es` | LTR |
| `/hi/` | Hindi | `hi` | LTR |
| `/fr/` | French | `fr` | LTR |

The canonical source for route codes, HTML language tags, Open Graph locales and direction is `src/data/locales.ts`.

Each generated page must include a non-empty title and meta description, a correct canonical URL, alternate links for all supported locales, and an `x-default` alternate link. Internal links and local assets referenced by HTML attributes must resolve inside the GitHub Pages base path.

The CI job name used for branch protection is:

`Type check and production build`

## 5. Production URLs

After a successful deployment, verify the following URLs:

- Production language selector: https://saeedvarvaee.github.io/awesome-banking/
- Institution registers: https://saeedvarvaee.github.io/awesome-banking/en/institution-registers/
- English: https://saeedvarvaee.github.io/awesome-banking/en/
- Persian: https://saeedvarvaee.github.io/awesome-banking/fa/
- Arabic: https://saeedvarvaee.github.io/awesome-banking/ar/
- Simplified Chinese: https://saeedvarvaee.github.io/awesome-banking/zh-cn/

Check that the page title, description, canonical URL, `hreflang` declarations, favicon, stylesheets, text direction, and language switcher are correct on each route.

A successful static build proves that the files were generated. It does not, by itself, prove that GitHub Pages has published or is serving them. Confirm the deployment job and inspect the public URLs after publication.

## 6. Protecting the main branch

Create a branch ruleset or branch protection rule targeting `main`.

Recommended controls:

- Require a pull request before merging.
- Require the `Type check and production build` status check to pass.
- Block force pushes.
- Prevent deletion of the protected branch.
- Do not require an approving review while the repository is maintained by a single owner. Add a review requirement when the maintainer group grows.

The required check must use the job name exactly as displayed by GitHub Actions: `Type check and production build`.

A strict status-check policy can additionally require the pull-request branch to be up to date with `main` before merging. This provides a stronger integration guarantee but can require additional CI runs.

## 7. Troubleshooting

### Deployment fails with a 404 response

Confirm that **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**. The Pages deployment API returns a not-found response when Pages has not been enabled for the repository.

After correcting the setting, rerun **Deploy to GitHub Pages** from the Actions tab. A new source-code commit is not required merely to retry the deployment.

### The CI job fails during dependency installation

Confirm that `package.json` and `package-lock.json` are committed together. After changing dependencies, regenerate and commit the lockfile with the project Node.js version. Do not replace `npm ci` with `npm install` in CI to conceal a lockfile mismatch.

### Local links are broken on GitHub Pages

The project is deployed under the repository subpath `/awesome-banking/`, not the domain root. Keep the Astro `base` setting and generated links aligned with that subpath. Do not manually prepend the base path to a URL that Astro has already prefixed.

### The site builds but the public page is stale

Inspect the latest **Deploy to GitHub Pages** run, confirm that both the artifact build and deployment jobs succeeded, and then reload the public URL. A successful CI-only run does not publish a new site.

## 8. Release checklist

Before treating a release as production-ready, confirm:

- [ ] `package-lock.json` is committed and CI uses `npm ci`.
- [ ] The latest CI run passes on the commit being released.
- [ ] The localized output validation passes, including all seven institution-register routes.
- [ ] The official institution directory validator passes.
- [ ] GitHub Pages source is configured as **GitHub Actions**.
- [ ] The latest Pages deployment job succeeds.
- [ ] All five production routes respond successfully.
- [ ] CSS, favicon, and other local assets load from the repository base path.
- [ ] Language and direction metadata are correct on all localized pages.
- [ ] Canonical and `hreflang` URLs point to the intended production routes.
- [ ] The `main` branch requires the CI status check before pull requests can merge.

A release is not complete while the Pages deployment, production URL checks, or repository protection controls remain unverified.
