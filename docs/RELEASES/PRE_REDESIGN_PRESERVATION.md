# Pre-Redesign Preservation Record

Preservation date: 2026-12-05
Repository: https://github.com/saeedvarvaee/awesome-banking

## Original production snapshot

- Original production branch: `main`
- Original production commit: `0e36baa323212c7d53367071b171edd38581e5f6`
- Backup branch: `backup/pre-liquid-glass-redesign-2026-12-05`
- Original redesign branch: `redesign/liquid-glass-global-hub`

The backup and redesign branches were created from the original production snapshot. The redesign was subsequently merged through PR #134. Current production main therefore contains the redesign tranche; it is no longer accurate to describe main as untouched.

## Current release reference

- PR #134: https://github.com/saeedvarvaee/awesome-banking/pull/134
- Merge commit: `fc019d1c8d1bdc413af6c28cd81685d78a8a0c2b`
- Follow-up audit branch: `audit/complete-master-prompt-2026-12-05`

## Recovery

The original source snapshot remains available at:

https://github.com/saeedvarvaee/awesome-banking/tree/backup/pre-liquid-glass-redesign-2026-12-05

The original commit is also immutable and can be checked out directly in a separate working copy. To recover, create a new branch from the backup branch or original commit. Do not force-push or reset the shared production branch.

## Tag status

The requested tag `v1.0-pre-liquid-glass-redesign` was not created during the original redesign workflow. The previous record explicitly documented this limitation. No claim is made here that a Git tag exists. The backup branch and original commit SHA are the currently verified recovery references.

## Preserved capabilities

The redesign retained the Astro static-site architecture, GitHub Pages configuration, seven locale definitions, source Markdown domain documents, knowledge/resource registries, README translations, data and institution directories, learning routes, project catalogue, roadmap and existing validation workflows.

## Scope of the merged redesign

PR #134 delivered a limited visual and interaction tranche: shared glass styling, homepage creator profile, social/contact links, route-suffix-preserving locale switching and bookshelf UI localization. It did not complete bespoke redesign or browser QA for every route/page family, nor full native translation of every content record.

## Recovery rule

Keep the backup branch unchanged. All further implementation should use a new branch from the latest main commit. Never force-push main or rewrite the preserved original commit.
