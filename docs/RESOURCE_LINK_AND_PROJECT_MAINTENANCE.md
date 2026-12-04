# Resource link and project maintenance monitoring

This repository runs two different checks. They answer different questions and must not be conflated.

## Curated resource links

The scheduled monitor checks the canonical URLs in `src/data/knowledge.ts`. It follows redirects and retries selected HEAD failures with a small ranged GET request.

| Outcome | Meaning | Editorial action |
|---|---|---|
| `ok` | HTTP 2xx or 3xx | Destination responded; content still needs editorial review |
| `broken` | HTTP 404 or 410 | Confirm the publisher's replacement URL, then update or remove the record |
| `transient` | HTTP 5xx | Retry on a later run; do not remove the source based on one failure |
| `inconclusive` | HTTP 401, 403, 405, 408, 429 or request timeout | The automated client could not establish availability; check manually |
| `review` | Other HTTP response | Inspect the response and destination before changing the record |

A 403 is not evidence that a source is deleted. Institutional sites may block automated clients while remaining available to ordinary visitors.

### Latest health check

The post-merge monitor run on 4 December 2026 at 20:21 UTC checked 229 curated resource URLs:

- 206 responded successfully with HTTP 2xx or 3xx.
- 0 were confirmed broken (404 or 410).
- 0 returned transient 5xx errors.
- 23 were inconclusive, mostly HTTP 403 or 401 responses, plus two request failures. These are not confirmed broken links.

The same run verified all 132 unique GitHub repositories in the current catalogue: 132 verified, 0 unavailable, 5 explicitly archived, 120 with a push in the previous 12 months and 7 with no push in the previous 12 months. The seven repositories without a push in 12 months are flagged for editorial review, not automatically marked abandoned:

- `AI4Finance-Foundation/FinNLP` — 886 days
- `adorsys/ledgers` — 490 days
- `compound-finance/compound-protocol` — 907 days
- `mementum/backtrader` — 837 days
- `mit-dci/opencbdc-tx` — 624 days
- `mojaloop/mojaloop` — 632 days
- `opentaps/open-climate-investing` — 1,505 days

The machine-readable reports are available in the [maintenance health workflow artifact](https://github.com/saeedvarvaee/awesome-banking/actions/runs/47417683005).

### Historical checked snapshot

The recorded post-merge check on 4 December 2026 at 09:14 UTC checked 71 curated URLs. This is a historical snapshot, not a live status report:

- 64 responded with HTTP 2xx or 3xx.
- 0 were confirmed broken (404 or 410).
- 0 returned transient 5xx errors.
- 7 were inconclusive because the server returned HTTP 403.

The seven inconclusive destinations in that run were:

- FATF Recommendations — `https://www.fatf-gafi.org/en/topics/fatf-recommendations.html`
- FATF Guidance and Best Practices — `https://www.fatf-gafi.org/en/publications.html`
- Islamic Financial Services Board — `https://www.ifsb.org/`
- IMF Online Learning — `https://www.imf.org/en/capacity-development/online-learning`
- IMF Podcasts — `https://www.imf.org/en/news/podcasts`
- World Bank Data — `https://data.worldbank.org/`
- World Bank Financial Development Data — `https://data.worldbank.org/collections/findata`

These sources remain listed. Their 403 responses require human/browser verification, not deletion. The number of inconclusive responses varies between runs because institutional publishers may rate-limit or block automated clients. A 403 must not be treated as a confirmed broken link.

## Open-source repository maintenance

The monitor checks each distinct upstream GitHub repository referenced by the current 140-entry catalogue. The registry currently contains 132 unique GitHub repositories; the historical snapshot below predates the latest catalogue expansion. The generated `project-repository-health.json` report records:

- Repository existence and canonical name.
- Archived state.
- Last push timestamp and elapsed days.
- Stars, forks and declared SPDX license.
- The catalogue entries that reference each repository.

The report uses conservative signals:

- `archived`: GitHub explicitly marks the repository as archived.
- `recent-activity`: the repository has a push within the last 12 months. This does not prove active support.
- `no-push-in-12-months`: no push was recorded during the previous 12 months. This triggers editorial review, not an automatic abandoned label.
- `unknown`: the last push date is unavailable.

An archived upstream repository must have the catalogue lifecycle status `archived`. CI fails if the two disagree. A repository with recent commits is not automatically considered secure, production-ready or maintained by a responsive team. Workflow-failure attention signals are scoped to completed runs on the default branch; failed pull-request experiments are not treated as production repository failures.

The historical 4 December 2026 post-merge check verified 93 unique upstream repositories from the then-current catalogue. It does not describe the current 132-repository registry. At that time, four were archived and correctly labelled. Six had no push activity for more than 12 months and were flagged for editorial review: `AI4Finance-Foundation/FinNLP`, `adorsys/ledgers`, `compound-finance/compound-protocol`, `mementum/backtrader`, `mit-dci/opencbdc-tx` and `mojaloop/mojaloop`. None was automatically labelled abandoned.

## Coverage boundary

The scheduled HTTP monitor probes the 229 canonical URLs in the curated resource registry. It does not probe every external link embedded in the 35 domain Markdown documents. Those documents contain more than 3,600 Markdown link occurrences, including internal GitHub source links and repeated external sources. The repository-wide `check:domains` test verifies local Markdown paths, the 35-domain order and the seven README indexes, but it does not claim that every external publisher URL is reachable. A separate, rate-limited external-link audit is still needed before the project can claim full remote-link coverage.

## Schedule and report retention

The monitor runs weekly on Monday at 06:17 UTC, after relevant source, workflow or catalogue changes, and on manual dispatch. The JSON reports are uploaded as the `awesome-banking-maintenance-health` GitHub Actions artifact and retained for 30 days.

HTTP reachability, GitHub activity and editorial quality are separate dimensions. A successful automated check is not a security audit, legal review, endorsement or production-readiness certification.
