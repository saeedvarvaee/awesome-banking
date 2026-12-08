# Community Platform — Branch Status

**Snapshot:** 2026-12-08  
**Branch:** `feat/community-platform-expansion-2026-12-08`  
**Production:** unchanged  
**Backend:** not configured

## Implemented in this branch

- Added an isolated implementation plan after inspecting the existing Community route, data, governance, release boundary, canonical taxonomy and open PR context.
- Replaced the manually curated 15-item Community topic list with a projection of the 35 canonical `categories` exported by `src/data/knowledge.ts`.
- Connected localized category names, descriptions and topics to the existing `src/data/category-locales.ts` helpers. The repository's translation provenance remains authoritative.
- Derived the research collaboration theme catalogue from the same 35 canonical domain IDs and ordering. Every theme is labelled proposed; this does not create or imply an active research project.
- Added 245 localized static domain-community routes (35 canonical domains × seven locales) with domain overview, subtopics, proposed research context, discussion/event unavailable states and governance guidance.
- Added all 245 domain-community routes to the multilingual sitemap.
- Added a multilingual directory of eight official event-discovery sources (BIS, IMF, World Bank Group, ECB, Bank of England, Federal Reserve, FATF and OECD), each linked to its primary event page and checked on 2026-12-08. This is a source directory, not an automated event aggregator; no individual event records are fabricated.
- Added localized search copy in all seven existing locales.
- Added client-side search across domain names, descriptions and topic labels, including Unicode normalization and common Persian/Arabic character normalization.
- Preserved GitHub Pages base-path-safe knowledge links.
- Expanded regional discovery frameworks to seven requested macro-regions, with labels in all seven locales. These are geographic frameworks, not established chapters.
- Added `scripts/check-community-domain-coverage.mjs` as a focused deterministic source-contract check and an isolated `.github/workflows/community-contracts.yml` workflow to run it on relevant pull requests and main-branch changes.
- Applied a Community-local dark navy/gold visual layer, glass-like cards, visible focus treatment and reduced-motion handling without changing global CSS or shared layouts.

## Not implemented or operational

- No member registration, login, email verification, password reset or account deletion.
- No persistent profiles, profile image storage, member directory or membership workflow.
- No public posts, comments, reactions, bookmarks or user-generated research submissions.
- No private messaging or chat.
- No live event ingestion, calendar sync, verified event records or registration.
- No country-boundary globe, geographic markers or map-based institution discovery.
- No active regional chapters, appointed ambassadors, verified representatives or institutional partnerships.
- No mentorship matching.
- No production database, backend API, storage bucket, email provider, analytics or secrets.
- No production deployment or change to GitHub Pages.

## Validation evidence

The remote source contract was inspected after the edits:
- Canonical category source contains 35 category IDs.
- All 35 IDs are unique.
- The Community module imports the canonical categories export and shared localization helpers.
- All seven locale codes have Community search labels.
- Domain and research views use the same canonical category identity.
- Search/filter hooks, dedicated domain routes and multilingual sitemap route generation are present.

This is source inspection, not execution of the Node test script, Astro build, TypeScript checks, browser tests, axe, security tests or GitHub Actions. Those remain pending until CI is run on the exact branch head. The Community-specific workflow has been added but no successful run has yet been observed. No local working tree is available through the GitHub API, so local uncommitted changes on the owner's machine were not inspected.

## Pull-request coordination

PR #293 is based on current `main` at `6403449e6b5c589daadf1f5ea7e1bf3001965aaa`. Open PRs #287, #288 and #289 were based on the older `7d54aa6e313edeb190233db9ee75e0cccb87986c` and also modify the Community route. Their currently observed overlap is a contribution-link contrast CSS hunk already present in this branch's base. PR #289 also changes shared validation/configuration files and the Community release-status document, none of which this branch edits. Keep #293 in draft and re-check the final diff after those candidates are reconciled. No existing PR was changed.

## Backend gate

The accepted repository ADR 0001 explicitly defers production backend deployment until an operational owner, privacy/data-processing decision, identity and email configuration, security review, backup/restore plan and independent deployment target are approved. This branch does not silently override that decision. Supabase is the provisional pilot candidate documented in `IMPLEMENTATION-PLAN-2026-12-08.md`; no project has been created and no service is connected.

## Next implementation gate

1. Run `node scripts/check-community-domain-coverage.mjs`.
2. Run the existing domain, category-localization, topic-localization, site and Astro checks.
3. Run all seven Community routes through the browser/axe workflow and inspect RTL and mobile layouts.
4. Review the 35-domain and seven-region presentation visually.
5. Only after those checks pass, proceed to the verified geography and event-source layer.
6. Obtain explicit owner approval for the backend/data-processing gate before implementing or accepting member data.
