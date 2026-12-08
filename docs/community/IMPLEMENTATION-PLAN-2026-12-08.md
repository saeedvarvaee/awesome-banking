# Global Community Platform — Implementation Plan

**Date:** 2026-12-08  
**Work branch:** `feat/community-platform-expansion-2026-12-08`  
**Base:** `main`  
**Scope:** Community-specific implementation only  
**Production status:** Existing static Community remains the only deployed experience until a reviewed merge and successful Pages deployment.

## 1. Repository audit snapshot

The repository is an Astro 7 / TypeScript static site deployed to GitHub Pages, with the existing `/awesome-banking` base path and seven locale routes: `en`, `fa`, `ar`, `zh-cn`, `es`, `hi`, and `fr`.

Existing Community implementation:
- Route: `src/pages/[locale]/community/index.astro`
- Topic, region, research and future typed contracts: `src/data/community.ts`
- Locale registry: `src/data/locales.ts`
- Canonical banking taxonomy: `categories` exported from `src/data/knowledge.ts`
- Machine-generated localized category titles/descriptions/topics: `src/data/topic-locales.generated.json`
- Existing policy and architecture: `docs/community/ARCHITECTURE.md`, `GOVERNANCE.md`, `AMBASSADOR-PROGRAMME.md`, and `RELEASE-STATUS.md`
- Existing contribution path: root `CONTRIBUTING.md` and localized Research routes.

The current Community topic list contains 15 manually curated topic records, whereas the authoritative catalogue contains 35 categories. The current regional catalogue contains six region frameworks. The Community page already discloses that accounts, messaging, live events, member directory and mentorship are unavailable on the static deployment.

The repository's canonical category validator reads `src/data/knowledge.ts` and expects exactly 35 category records. Community must consume that export directly. It must not maintain a second authoritative domain list. The existing localized category registry is machine-generated and explicitly pending native-speaker review; Community must preserve that provenance rather than imply professional translation review.

A recursive Git tree snapshot of `main` at the audit point contained 394 tracked paths, 35 files under `docs/domains/`, and 13 GitHub Actions workflows. The top-level structure includes `.github/`, `docs/`, `public/`, `scripts/` and `src/`, alongside package/build configuration and the seven README variants.

Recent mainline history relevant to this work:
- `d25451b` — Phase 04 public Community foundation (#279).
- `1213b37` — Phase 05 institutional framework and validation (#283).
- `d289f0c` — Community/research contrast remediation (#284).
- `7d54aa6` — accepted static-public-core/backend-boundary ADR (#285).
- `6403449` — latest mainline Community/research contrast improvement.

The remote GitHub API does not expose the owner's local uncommitted working tree. No local filesystem status is claimed. The branch and pull-request audit is therefore a remote-repository audit only.

## 2. Non-interference and Git safety

- All work is isolated on this branch, created from `main`.
- Do not merge, close, retarget or push to any existing pull request.
- Open PRs #287, #288 and #289 are based on the older main SHA `7d54aa6e313edeb190233db9ee75e0cccb87986c` and also touch `src/pages/[locale]/community/index.astro`. Their current diffs share a small contribution-link contrast hunk; the newer main baseline used by this branch (`6403449e6b5c589daadf1f5ea7e1bf3001965aaa`) already contains that hunk. PR #289 additionally changes shared validation/configuration files and `docs/community/RELEASE-STATUS.md`. Do not edit their branches or assume their changes are present. Keep this PR draft until all overlapping branches are reconciled against current main and the final diff is checked.
- Keep edits within `src/pages/[locale]/community/`, `src/components/community/`, `src/data/community.ts` only when required for compatibility, `src/styles/community.css` or another Community-scoped stylesheet, `docs/community/`, and `supabase/migrations/community/`.
- Avoid shared layouts, global CSS, locale registries, global package configuration, site-wide navigation, domain content, and other feature routes unless a documented interface dependency makes a change unavoidable.
- Before any shared-file change, inspect its current main version and all overlapping open PRs.
- No force pushes, destructive operations, or production changes.

The GitHub integration exposes remote repository state and file operations; it does not expose a local working-tree status. Therefore no claim is made about uncommitted local files on the owner's machine.

## 3. Product and technical sequence

### Phase A — public static experience
1. Replace the manually curated Community topic list with a projection of the canonical 35 `categories`.
2. Reuse the existing `category-locales.ts` title, description and topic helpers, which already combine curated locale content with the generated registry fallback. Preserve the repository's documented translation provenance and review status.
3. Generate topic and research-theme directories and 35 × 7 dedicated static domain-community routes from the same category IDs.
4. Add search, category filtering, accessible empty states, dedicated domain routes and multilingual sitemap coverage without adding a client-side application framework.
5. Preserve regional discovery as geography, not as evidence of an appointed chapter. Use verified country-boundary data only after source/licence and bundle-size review. A map must distinguish country/institution discovery from actual chapter status.
6. Publish no event, speaker, member, organization, partnership, metric or active research record without evidence and a verification timestamp.

The public Community page now exposes an eight-source official event-discovery directory, checked on 2026-12-08. These are primary-source entry points, not an event ingestion service:
- BIS events: https://www.bis.org/media/events
- IMF Live: https://www.imf.org/en/live
- World Bank Group events: https://www.worldbank.org/en/events/all
- ECB conferences and seminars: https://www.ecb.europa.eu/press/conferences/html/index.en.html
- Bank of England upcoming events: https://www.bankofengland.co.uk/events/upcoming-events
- Federal Reserve calendar: https://www.federalreserve.gov/newsevents/calendar.htm
- FATF event calendar: https://www.fatf-gafi.org/en/calendars/events.html (many meetings are restricted to delegations)
- OECD events: https://www.oecd.org/en/events.html

Automated ingestion, event normalization, time-zone conversion, duplicate detection, event verification workflow, ICS export and event calendar/map views remain future work. The directory distinguishes public listings from mixed-access sources and does not imply that every source event is open to the public.

### Phase B — backend decision gate
The existing accepted ADR 0001 says not to introduce a production backend until there is a named operational owner, approved data-processing boundary, privacy jurisdiction, identity/email configuration, security review, backup/restore plan and deployment target. This work must respect that decision. A schema prototype or client SDK is not a deployed backend.

Current options:
- **Supabase:** best fit for a future pilot because PostgreSQL, Auth, Storage, Realtime, RLS and Edge Functions reduce integration work. Its Free plan currently documents two active projects, 500 MB database per project, 50,000 MAU, 1 GB storage, 5 GB egress and automatic pausing after one week of low activity. The billing documentation also lists 2 million Realtime messages and 200 peak connections on Free. Free has no automatic backups, only one day of API/database log retention and no uptime SLA. That makes it a candidate for a controlled pilot, not a critical production service without independently tested exports, backups and recovery. No production continuity or permanent zero-cost guarantee is implied.
- **Appwrite Cloud:** credible alternative with Auth, database, storage, functions and realtime. Its Free plan allows two projects; reaching quotas can disable API access, account creation, function execution, realtime subscriptions or uploads until limits reset. This creates abrupt feature-degradation risk.
- **Cloudflare Workers + D1:** strongest cost-control and static-site alignment for a custom API. Current Free limits include 100,000 Worker requests/day, 10 ms CPU per invocation, 5 million D1 rows read/day, 100,000 rows written/day and 5 GB D1 storage. Exceeding daily D1 limits causes query failures until reset. It requires custom implementation of authentication, sessions, authorization, email workflows, uploads and moderation.
- **PocketBase:** exclude from the shortlist for now. The former `pocketbase/pocketbase` GitHub repository was archived on 2026-10-26 and its README says the project moved. The documentation also warns that backward compatibility is not guaranteed before v1.0 and does not recommend it for production-critical applications. Reconsider only after the successor repository, release process, security policy and migration path have been independently verified.
- **Self-hosted Appwrite:** offers control but introduces server, database, upgrades, backups, monitoring and security operations. It is not a realistic zero-budget production assumption without an already available host and operator.
- **Matrix/Element or Zulip:** mature open-source communication systems, but neither is a GitHub Pages add-on. Matrix requires a homeserver, PostgreSQL, TLS/reverse proxy and ongoing operations; Zulip requires its own server deployment. Element's ecosystem includes AGPL components. These are deferred until community scale and operations justify a separate service.

**Provisional direction:** retain the static public site. For a small, controlled pilot, evaluate Supabase first if the owner accepts its data-processing and operational terms and configures the required account, email provider and secrets. Evaluate Workers + D1 as the lower-vendor-coupling alternative if a custom TypeScript API is preferred. Do not deploy either without the ADR gate. Do not add credentials, paid resources or external accounts in this branch.

### Phase C — schema and security design
A future migration must use normalized tables and foreign keys, but should not duplicate the 35-domain taxonomy. Domain references must use the exact IDs from `src/data/knowledge.ts`. Public profile output must be allowlisted. Private email and message content must never enter public JSON, GitHub Issues, Discussions, commits or static assets.

Required controls include RLS, deny-by-default authorization, server-side input validation, constrained uploads, rate limits, role assignment only by administrators, audit trails, account export/deletion, retention policy, abuse reports, moderation appeals, backup/restore tests and incident response. A migration alone does not prove these controls work.

### Phase D — functional rollout
Roll out independently gated capabilities: email authentication; private-by-default profile creation; domain membership; public posts/comments; research submissions; verified event intake; notifications; private messaging; moderation/admin. Each capability stays unavailable until its backend, authorization tests, abuse controls, localization, privacy notice and operational owner are ready.

For private messaging, prefer a narrowly scoped native module on the approved backend for the initial pilot. Do not expose messages through public APIs. Revisit Matrix or Zulip only if independent chat requirements justify separate hosting and governance.

### Phase E — quality and release
Run existing repository checks plus Community-specific tests for all seven routes, all 35 domain IDs, translations/provenance, RTL, keyboard navigation, reduced motion, responsive widths, route/base-path correctness, link validity and no invented records. If backend code is added later, run RLS and cross-user authorization tests against a disposable test project. Do not claim a production deployment until the exact merged SHA is confirmed in the Pages deployment and live routes are checked.

## 4. Release-state vocabulary

- **Implemented:** code or content exists in the branch.
- **Locally tested:** the named command or test was actually executed.
- **CI passed:** the exact branch-head workflow completed successfully.
- **Deployed:** the exact commit was published by GitHub Pages.
- **Live-verified:** production routes and relevant workflows were exercised after deployment.
- **Blocked by owner setup:** requires credentials, account creation, domain/DNS, legal/privacy decision or manual dashboard action.
- **Unavailable:** not implemented or not safe to activate.

## 5. External references reviewed

- Supabase billing: https://supabase.com/docs/guides/platform/billing-on-supabase
- Supabase pricing: https://supabase.com/pricing
- Supabase free-project pausing: https://supabase.com/docs/guides/platform/free-project-pausing
- Supabase billing and quota documentation: https://supabase.com/docs/guides/platform/billing-on-supabase
- Appwrite Cloud Free plan and quota behavior: https://appwrite.io/docs/advanced/billing/free
- Appwrite Free plan: https://appwrite.io/docs/advanced/billing/free
- Appwrite pricing: https://appwrite.io/pricing
- Cloudflare Workers limits: https://developers.cloudflare.com/workers/platform/limits/
- Cloudflare D1 pricing: https://developers.cloudflare.com/d1/platform/pricing/
- Cloudflare D1 quota behavior: https://developers.cloudflare.com/d1/reference/faq/
- PocketBase production guidance: https://pocketbase.io/docs/
- PocketBase backup and production guidance: https://pocketbase.io/docs/going-to-production/
- Matrix deployment overview: https://matrixdocs.github.io/docs/deployment/overview
- Zulip source and Apache-2.0 license: https://github.com/zulip/zulip
- Element open-source/licensing overview: https://github.com/element-hq/

## 6. Geography and calendar technology decisions

- **3D globe:** `globe.gl` is a suitable candidate for the requested 3D globe. It is MIT-licensed and uses Three.js/WebGL. It should be dynamically imported only when the regional section enters view, with a static accessible country/region list and a non-WebGL fallback. It is a visualization layer, not a source of geographic truth.
- **Country boundaries:** Natural Earth Admin 0 data is public domain. Use a simplified, version-pinned country-boundary dataset and retain its source/version metadata. Natural Earth documents de facto boundaries and disputed areas; a map must not be presented as a legal determination of sovereignty, jurisdiction or membership.
- **2D map alternative:** MapLibre GL JS is BSD-3-Clause and actively maintained. It is preferable if the product later needs pan/zoom maps, many geographic layers or vector tiles. MapLibre itself does not supply a free tile service; tile-provider terms, availability, attribution and usage limits must be assessed separately.
- **Event calendar:** FullCalendar Standard is MIT-licensed. Use only Standard features in the initial implementation. Premium Scheduler functionality has separate licensing terms and must not be pulled into the project without a license review.
- **Event ingestion:** use a source registry with official API/RSS/ICS feeds where available. Where no structured feed exists, use human-reviewed event submissions with source URL, organizer, time zone, last-verified timestamp and lifecycle status. Do not publish unverified events or scrape pages contrary to their terms.

## 7. Immediate implementation slice

The first code slice is intentionally narrow: make the existing public Community topic and research catalogue derive from the authoritative 35-domain source, retain seven-language display data and accurate capability disclosures, and add deterministic checks. No backend, private data, messaging, event scraping, global design-system change or production deployment is included in this slice.
