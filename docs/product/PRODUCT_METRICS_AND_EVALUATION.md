# Product Metrics and Evaluation

**Status:** Measurement plan; no analytics implementation is implied  
**Review date:** 2026-12-07

## Measurement principles

Do not add tracking until a specific decision requires it. Respect privacy and prefer aggregate, privacy-preserving measurement. A metric is useful only when its definition, source, limitations and decision owner are clear.

## Proposed measures

| Dimension | Measure | Evidence source | Limitation |
|---|---|---|---|
| Discovery | Search sessions with a meaningful destination click | Privacy-preserving analytics, if later approved | Click does not prove task completion |
| Navigation | Entry-to-destination completion for key journeys | Usability testing or approved aggregate events | Requires event definitions |
| Learning | Learners completing an applied exercise | Voluntary feedback or structured testing | Reading time is not learning |
| Research | Visits from publication index to original source | Aggregate outbound click measurement | Cannot establish research use |
| Content quality | Records with complete metadata and current review evidence | Repository audit scripts | Completeness does not prove accuracy |
| Accessibility | Critical/serious automated findings and manual defects | Playwright, axe and manual audit | Automated checks are not WCAG certification |
| Community | Valid, accepted contributions and time to triage | GitHub issue/PR metadata | Volume alone does not measure value |

## Baseline status

At this workstream's start, no product analytics dataset was inspected or used. Therefore no user counts, conversion rates, retention figures, search success rates or engagement statistics are claimed.

The repository already contains automated validation and browser QA work in separate engineering pull requests. Their existence is not evidence that every check has passed on the current production release.

## Evaluation cadence

- Per release: regression checks for primary journeys.
- Monthly: review search and contribution friction where evidence is available.
- Quarterly: evaluate domain coverage, content maturity, accessibility debt and the usefulness of learning paths.
- Annually: reassess whether analytics is necessary and proportionate.

## Decision rule

Do not add a feature because a metric is easy to collect. Define the user problem, the decision the measure will inform, and the privacy/maintenance cost first.
