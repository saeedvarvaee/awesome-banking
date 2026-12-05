# Dataset Update Log

This log records changes to the dataset catalogue and to publisher-backed dataset metadata. It is not a mirror of every observation published by external providers, and it does not imply that Awesome Banking republishes or stores the underlying datasets.

The structured, site-rendered record is maintained in src/data/dataset-update-log.json. This Markdown document defines the policy and scope. Each material catalogue change must update the structured record and this log in the same pull request.

## What must be recorded

Each entry must include:

- Change date and the date the publisher record was retrieved.
- Provider and exact dataset/dataflow name.
- Exact series, indicator, institution field or API endpoint affected. Use an explicit dataset-level scope if no individual series has been selected.
- Change type: initial baseline, metadata correction, new series, series removal, methodology/revision notice, API change, cadence change or coverage change.
- Before/after description where a value or metadata field changed.
- First-party evidence and methodology/API URLs.
- Verification method and outcome.
- Expected analytical impact and known limitations.
- Whether source observations were imported, transformed or not touched.

## Rules

1. Observation frequency and publisher release cadence are different fields.
2. Preserve exact provider identifiers, units, scale, currency, seasonal adjustment and geographic coverage.
3. Distinguish provider revisions from changes made to this catalogue.
4. Do not report a data refresh when only a page or URL was checked.
5. Do not invent a historical value, release date, series key or provider schedule.
6. If an upstream source is unavailable or ambiguous, log the uncertainty and leave the record partial.
7. A correction to a catalogue description does not imply that historical observations were recalculated.
8. Retain prior log entries. Corrections should be appended with a link to the superseded entry rather than silently rewriting history.

## Initial baseline — 2026-12-05

The initial public log records the catalogue state documented in DATASET_METADATA_CATALOG.md: four series-level examples with publisher-backed identifiers (BIS Q.US.0.A.0.2.6.0, ECB EXR.D.USD.EUR.SP00.A, World Bank NY.GDP.MKTP.CD, and FRED DGS10), plus two explicitly partial dataset-level records (IMF Financial Soundness Indicators and FDIC BankFind Suite).

This is a catalogue-baseline entry, not a claim that provider observations were downloaded, modified, recalculated or refreshed on this date. The IMF and FDIC records remain partial until specific series or institution fields are selected and verified.

## Entry template

    date: YYYY-MM-DD
    retrieved_at: YYYY-MM-DD
    provider:
    dataset:
    scope: series | dataset | endpoint
    identifiers: []
    change_type:
    previous_state:
    new_state:
    evidence_urls: []
    methodology_url:
    verification:
    analytical_impact:
    limitations:
    observations_changed: false

## Related records

- [Structured dataset update log](../src/data/dataset-update-log.json)
- [Dataset metadata catalogue](DATASET_METADATA_CATALOG.md)
- [Localized update log](https://saeedvarvaee.github.io/awesome-banking/en/updates/)
