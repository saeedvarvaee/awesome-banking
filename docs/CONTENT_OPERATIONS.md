# Editorial Content and Resource Operations

**Project:** Awesome Banking  
**Editorial review:** 2026-12-04

## Editorial model

Awesome Banking is a curated reference, not a link dump. Every entry should help a reader understand what a source is, who publishes it, what it is useful for, which banking field it supports, and what limitations apply.

### Resource inclusion criteria

Accept a resource only when it has:
- A clearly identifiable publisher or maintainer.
- A stable canonical URL or an official repository.
- Direct relevance to at least one banking knowledge area.
- A verifiable purpose, dataset, standard, publication series, software capability or learning outcome.
- A clear access classification: open, mixed, registration-required or paid.

Prefer primary sources: central banks, supervisory authorities, standards bodies, international organizations, official datasets, academic publishers and upstream software repositories. Secondary directories can be useful discovery aids but should not replace primary documentation.

### Resource record requirements

Each resource record should contain:
- Stable ID, title, publisher and canonical URL.
- Resource type and the category IDs it supports.
- A concise, factual description of the actual resource.
- Language and access notes.
- A human editorial review date when a maintainer has actually checked the source.
- A note about version, jurisdiction, coverage or licensing when relevant.

Do not set a human review date merely because an automated HTTP request succeeded. Link availability and editorial validity are different checks.

## Category guide structure

A strong category page should answer:
1. What does the field cover and what does it exclude?
2. Which decisions or workflows does it support in a bank?
3. Which metrics, standards, datasets or controls are useful?
4. Which primary sources should a reader consult first?
5. What are common analytical mistakes or implementation risks?
6. Which adjacent banking fields should the reader explore?

Pages should include a field-specific operating model, a useful formula or analytical measure, a clearly labeled illustrative calculation, key metrics, controls, practitioner questions and links to primary sources. Numeric examples must be identified as illustrative and must never be presented as reported observations. Avoid thin pages that repeat a keyword with slightly different wording.

## Localization policy

The seven locale routes are English, Persian, Arabic, Simplified Chinese, Spanish, Hindi and French.

Current localization coverage:
- All 35 category titles and editorial descriptions are localized in the six non-English languages.
- All 62 resource summaries have localized versions in Persian, Arabic, Simplified Chinese, Spanish, Hindi and French. Institutional names, official standard titles and product names remain in their publisher's form.
- The 35 practical analyst guides are currently authored in English. Non-English category pages link to the English guide and identify this limitation rather than presenting English guide copy as translated content.
- The 175 category topic labels remain standardized English technical terms at this stage. The localization glossary establishes consistent equivalents for high-frequency banking terminology, but the topic-label layer still needs to be connected to the UI.
- Human editorial review dates have not been fabricated. The scheduled monitor records HTTP reachability separately; it does not certify the authority, accuracy or freshness of a resource.

- Translate the actual category description and visible editorial copy, not only navigation.
- Preserve internationally standardized names and acronyms where translating them would reduce precision.
- Use the same technical glossary across the site.
- Do not claim a page is fully localized while substantial visible content remains in English.
- Keep institutional names, official standard names and dataset identifiers intact when those are the names used by their publishers.
- Review RTL layout, punctuation, numerals and mixed-script acronyms separately for Persian and Arabic.

## Link monitoring

The scheduled workflow checks the external URLs in the resource registry every Monday, on manual dispatch, and after changes to the monitor or resource registry on the default branch. It also records repository activity signals including the latest commit and release, push recency, stars, forks, GitHub views and clones over the trailing 14 days when API access permits, open issues, open pull requests and the ten most recent workflow runs.

Interpretation:
- HTTP 2xx/3xx: reachable at the time of check, not editorially verified.
- HTTP 404/410: confirmed broken-link signal; opens or updates an issue.
- HTTP 5xx: transient publisher/server failure; review before changing the record.
- HTTP 401/403/405/408/429 and network timeouts: inconclusive; many publishers block automated requests.
- A successful HEAD/GET check does not validate the resource's content, authority, freshness or licensing.

The workflow writes timestamped summaries to the GitHub Actions run summary and retains 30-day JSON reports for both resource-link health and repository activity. When confirmed 404/410 links exist, it opens or updates a tracking issue containing the affected records. Each resource record supports an optional `lastEditorialReview` date. The site displays `Not recorded` until a maintainer has checked the publisher page and confirmed that the resource still matches its description. Automated link checks never populate this human-review field.

## Editorial cadence

The operational review cycle, roles, triage decisions, evidence standards and recordkeeping requirements are defined in [EDITORIAL_GOVERNANCE.md](EDITORIAL_GOVERNANCE.md).

- Weekly: automated link-health report plus human triage of new issues, pull requests and confirmed alerts.
- Monthly: a scheduled GitHub Actions workflow opens one editorial review issue on the first day of the month. A maintainer reviews priority institutional, regulatory, research, dataset and software sources, records the reviewer and evidence, and tracks deferred actions. The workflow is a prompt, not proof that the review occurred.
- Quarterly: review all 35 category scopes, source coverage, duplicate risk, material claims, dataset metadata, software maintenance signals and seven-locale translation/route quality.
- Annually: review governance policies, permissions, reviewer capacity and this calendar.
- On every material dataset change: update the structured [dataset update log](../src/data/dataset-update-log.json) and [policy/history](DATASET_UPDATE_LOG.md) in the same pull request.
- On every material product or editorial release: update [CHANGELOG.md](../CHANGELOG.md) and the structured release-note registry. Keep entries under Unreleased until a version is actually tagged.
- On every material code or data change: run the relevant validators, Astro checks, production build, route checks and internal-link checks.

Review outcomes must distinguish verified, corrected, replaced, removed, deferred and not checked. Do not backdate reviews or treat automation as human verification.

## Quality gates

A pull request that adds or changes a resource should explain:
- Why the source is authoritative or useful.
- Which category IDs it supports and why.
- Whether it is primary or secondary.
- Whether access is open, mixed, registration-required or paid.
- Any relevant jurisdiction, data coverage, version or license limitations.

No fabricated endorsements, review counts, popularity claims, update dates or traffic metrics.
