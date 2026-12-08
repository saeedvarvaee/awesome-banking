# Knowledge Batch 01 — Domains 01–05

**Branch:** `content/batch-01-domains-01-05-2026-12-08`  
**Base:** `main` at `6403449e6b5c589daadf1f5ea7e1bf3001965aaa`  
**Date:** 2026-12-08  
**Status:** Content implementation in progress; automated validation and native-language editorial review remain pending.

## Domains

- [x] 01 — Banking Fundamentals: institutional perimeter, balance-sheet mechanics, bank economics, frameworks, evidence and cross-domain relationships expanded.
- [x] 02 — Central Banking and Monetary Economics: mandates, operating frameworks, transmission, balance-sheet analysis, comparative models and primary-source cases expanded.
- [x] 03 — Commercial and Retail Banking: customer lifecycle, product economics, terminology, technology/control architecture and supervisory evidence expanded.
- [x] 04 — Corporate and Investment Banking: corporate-vs-investment banking distinction, transaction lifecycle, product mechanics, deal analytics and case-study evidence boundaries expanded.
- [x] 05 — Islamic Banking and Finance: contract taxonomy, terminology, standards adoption, jurisdiction comparison and transaction-level case-study method expanded.

## Source-of-truth and website parity

The five files under `docs/domains/` are imported as raw Markdown by the shared route `src/pages/[locale]/knowledge/[slug].astro`. The changes therefore update the source material rendered by the existing seven locale routes without creating a parallel content system or changing route identities.

The site currently exposes the English domain source with a Google Translate hand-off for non-English page bodies. The locale-specific titles, descriptions and topic labels are generated separately, and the topic translation registry identifies itself as machine-generated and pending native-speaker review. This batch does not claim native-speaker approval or complete human translation in six non-English languages.

## Validation status

- [x] Repository baseline and recent main-branch commits inspected.
- [x] Active pull requests inspected; the premium Knowledge Hub design work in PR #295 is left untouched.
- [x] Five canonical domain documents inspected before editing.
- [x] Shared Astro route and content-import mechanism inspected.
- [ ] Markdown/link validation on the completed branch (CI link audit is queued).
- [ ] Astro production build and TypeScript checks (quality-gate workflow is queued).
- [ ] Seven-locale route and RTL browser verification (browser accessibility workflow is queued).
- [ ] Native-speaker review of Persian, Arabic, Simplified Chinese, Spanish, Hindi and French.
- [ ] Final diff and pull-request review.

No test or deployment success is claimed in this record until the corresponding check has run on this exact branch head.


## Editorial correction during QA

A review of the central-banking document found an unrelated digital-assets/tokenisation section embedded in Domain 02. That block was removed in a follow-up commit so Domain 02 remains focused on central banking and monetary economics. This is a content-scope correction, not a claim that the full batch has passed QA.

The PR base advanced after the branch was created. The only intervening `main` changes are in the shared Astro domain route and the learning-path page; neither overlaps the six files in this batch. GitHub currently reports the pull request as mergeable, but the queued checks must finish before merge.
