# README localization policy

## Canonical source

**README.md** is the single canonical source for the repository's GitHub landing-page content. The six sibling files (README.fa.md, README.ar.md, README.zh-CN.md, README.es.md, README.hi.md, and README.fr.md) are complete localized renditions of that source. They are not independent summaries and must not omit sections simply because the content is long.

GitHub renders the default-branch README.md on the repository front page. GitHub does not provide an in-place language toggle for a README. The language selector therefore navigates to a sibling Markdown file. Each sibling must contain the same information architecture and substantive sections as the canonical README.

## Generation

scripts/translate-readme.mjs generates all six variants with Google Cloud Translation Basic v2. It processes the source line-by-line and preserves fenced code blocks, inline code, Markdown syntax, image markup, HTML tags, URLs, repository paths, product names, standards and common banking acronyms. It translates link labels but keeps their destinations intact, rewrites internal heading anchors to match translated headings, and changes website links from the English route to the corresponding locale route.

The script fails closed if a protected token is changed or the API returns an incomplete response. It writes each file only after that locale has been translated successfully. Do not manually edit generated locale files: correct the English source or update the generator, then regenerate all locales together.

## Credentials and workflow

1. In Google Cloud, create or select a project and enable the Cloud Translation API.
2. Create an API key restricted to the Cloud Translation API. Apply suitable API and application restrictions in Google Cloud.
3. In the GitHub repository, open **Settings → Secrets and variables → Actions → New repository secret**.
4. Name the secret **GOOGLE_TRANSLATE_API_KEY**. Never commit the key or place it in a workflow file.
5. In **Settings → Actions → General → Workflow permissions**, enable **Allow GitHub Actions to create and approve pull requests**. GitHub disables this capability by default for personal repositories, even when the workflow declares pull-request write permission.
6. Run **Actions → Generate localized README files → Run workflow**. The workflow also runs when README.md or the generator changes on main.
7. The workflow creates or updates a pull request. Review its diff and CI results before merging.

The generator uses the Google Cloud Translation Basic v2 REST endpoint. Google documents a maximum of 128 text strings per request and a recommended request size of about 5,000 characters; the generator batches below those limits. See the [translation API](https://cloud.google.com/translate/docs/reference/rest/v2/translate) and [quotas and limits](https://cloud.google.com/translate/quotas).

## Quality and review status

Machine translation is a first pass, not evidence of editorial approval. Every generated file carries a source SHA-256 marker and an explicit review-required status. Human reviewers should check banking terminology, regulatory names, legal disclaimers, numbers, tables, RTL readability, and link context before considering a locale reviewed.

The validator checks source freshness, heading parity, Markdown link/image counts, fenced-code parity, language-selector completeness, local file targets and translated heading anchors. It does not claim semantic translation quality. A reviewer must record any human approval separately; do not remove the review-required marker without an actual review process.

## Maintenance rule

Any change to the canonical README invalidates the source hash in every generated translation. The CI validator detects stale variants after generation has been completed. Keep all six translations in the same pull request so the repository landing page never intentionally publishes a mixed translation set.
