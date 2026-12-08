# Content Lifecycle Policy

**Status:** Proposed for maintainer approval  
**Owner:** Project Lead and maintainers  
**Last reviewed:** 2026-12-09

## Lifecycle states

Proposed → Under Review → Verified → Published → Periodically Reviewed → Updated / Deprecated / Archived.

These are editorial states. They do not imply a technical workflow engine or automated enforcement.

| State | Entry condition | Exit condition |
|---|---|---|
| Proposed | Issue or PR identifies scope, purpose and source | Triage accepts, requests information or rejects |
| Under Review | Required evidence and metadata are available | Reviewer records checks and decision |
| Verified | Evidence, rights, accuracy and scope pass review | Authorized maintainer publishes |
| Published | Change merged and visible in canonical source | Review trigger, correction or deprecation |
| Periodically Reviewed | Human reviewer checks defined scope and records evidence | Retain, update, deprecate or archive |
| Updated | Corrected version merged with provenance preserved | Returns to published state |
| Deprecated | Content is no longer recommended/current but remains useful | Replacement, removal or archive decision |
| Archived | Retained for historical context and marked non-current | Reopen only through documented review |

## Publication gate

Confirm relevance, source authority, accuracy, attribution, licence/access conditions, duplication, stable identifiers, metadata, limitations, internal links and applicable validation. Material claims must be supported. Unknown values remain unknown. The author cannot approve their own contribution.

## Review intervals and triggers

The operational schedule in EDITORIAL_GOVERNANCE.md is the baseline: weekly triage, monthly priority-source review, quarterly domain and localization review, annual policy review, and event-driven review for material changes.

Review sooner when a law or standard changes; a publisher corrects, versions or withdraws material; a dataset revises definitions, series, coverage, units or methodology; software changes licence, security status, support policy or release line; a canonical URL moves or a confirmed 404/410 is reported; a credible challenge identifies an error or rights concern; or a translation materially changes meaning.

These intervals are operational targets, not a guarantee that every record is checked on schedule. A review date is recorded only after a human has checked the specified facts.

## Update procedure

Preserve stable record IDs unless identity genuinely changes. Verify against the canonical source, describe what changed, update the review record and dependent indexes, translations or methodology documents. For research and data, preserve publication/observation dates and retrieval dates separately. Add a changelog entry only when the change is material to users or project operation.

## Deprecation and archival

Deprecate when a resource is superseded, discontinued, materially out of date, unsupported, or misleading without context. Archive when historical value justifies retention and a current replacement or status explanation is provided. Remove rather than archive content that is infringing, unsafe, unlawfully disclosed, privacy-invasive or materially deceptive where retention creates risk.

A deprecation record states stable ID/path and previous title, date and responsible reviewer, reason and evidence, current status and known effective/supersession date, replacement if verified, and whether links, translations, indexes and cross-references were updated.

Never silently replace a citation target where historical traceability matters. Never describe deprecated content as current.

## Audit trail

Record substantive actions in the relevant issue/PR and, where a structured register exists, update it in the same change. A review record identifies reviewer, date, scope, action, evidence and remaining uncertainty. Do not backdate or infer human review from automated monitoring.
