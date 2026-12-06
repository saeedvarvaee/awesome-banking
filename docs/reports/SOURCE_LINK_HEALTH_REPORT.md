# Source Link Health Report

**Snapshot date:** 2026-12-07  
**Status:** Current run not executed in this authoring environment.

## 1. Existing monitor

The repository's \`scripts/check-resource-links.mjs\` and \`.github/workflows/monitor-resources.yml\` implement scheduled external-resource checks for configured canonical resource and evidence URLs and selected other catalogues.

The monitor distinguishes confirmed 404/410 from inconclusive responses such as 401, 403, 405, 408, 429 and timeouts. It follows redirects and retries selected failures conservatively.

## 2. Historical evidence

\`docs/RESOURCE_LINK_AND_PROJECT_MAINTENANCE.md\` records a 4 December 2026 run covering 229 curated resource URLs: 206 successful responses, 0 confirmed 404/410 and 23 inconclusive. This is historical evidence only. It must not be presented as the 7 December live state.

The same documentation states that the scheduled monitor does not cover every external Markdown link in all 35 domain guides. The full domain guides contain more than 3,600 Markdown link occurrences, and a separate comprehensive external-link audit remains necessary.

## 3. Required next run

Run the repository's link-monitor workflow against the exact target commit. Archive the machine-readable report and record:

- Commit SHA and workflow run URL.
- Number of unique URLs attempted.
- Number of successful responses.
- Confirmed 404/410.
- Redirects and final destinations.
- Restricted, rate-limited and inconclusive outcomes.
- Retry counts and timestamp.
- Coverage exclusions.

Do not delete or replace a source solely because one automated request failed.
