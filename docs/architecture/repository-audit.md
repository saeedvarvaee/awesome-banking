# Repository and Product Audit — V3.0

**Audit date:** 2026-12-08  
**Audited branch:** `main`  
**Baseline commit:** `d289f0c8bd2e02c242837713fda8c96e9a6ee6a5`  
**Production model:** Astro static output on GitHub Pages  
**Scope:** Repository source, workflows, pull-request graph, documented data model and deployment evidence. This is a point-in-time audit, not a security certification or a claim that every external destination has been manually reviewed.

## 1. Executive result

Awesome Banking is an established static-first banking knowledge platform, not an empty project or a transactional community application. The current source contains 35 domain documents, seven locale routes, a canonical banking taxonomy and resource registry, institutional and country datasets, research and software catalogues, editorial governance, localization tooling, accessibility standards, automated validation and a GitHub Pages release pipeline.

The V3.0 direction is compatible with the current implementation when treated as a staged product target. The evidence does not justify replacing Astro, introducing a production database, or deploying authentication and private community workflows now. The highest-value next steps are to complete real-browser verification, reconcile old PR work safely, refresh architecture evidence, and continue improving research/resource provenance and localization quality.

## 2. Environment and repository state

| Item | Observed state |
|---|---|
| Canonical repository | `saeedvarvaee/awesome-banking` |
| Default branch | `main` |
| Audit baseline | `d289f0c8bd2e02c242837713fda8c96e9a6ee6a5` |
| Site origin | `https://saeedvarvaee.github.io` |
| Project base path | `/awesome-banking` |
| Frontend | Astro 7.4.14, TypeScript 5.9.3, Tailwind CSS 4.3.5 |
| Runtime | Static output; no production application server or transactional database in the Pages path |
| Package manager | npm with committed lockfile and `npm ci` in CI |
| Node requirement | `>=22.23.4` |
| Locales | `en`, `fa`, `ar`, `zh-cn`, `es`, `hi`, `fr` |
| RTL locales | Persian and Arabic |

The repository uses the actual checked-in configuration as its source of truth. Existing architecture records were found with an older baseline SHA and require refresh; the audit does not silently treat those older snapshots as current.

## 3. Product capability inventory

| Product layer | Verified current form | Maturity assessment |
|---|---|---|
| Knowledge Hub | 35 domain documents, canonical taxonomy/resources, localized routes, editorial metadata and static search | M3 implemented; production deployment is evidenced by the current Pages workflow |
| Research & Practice | Research publications, datasets, comparison guides, methodology documents and source-governance checks | M3 implemented; individual research claims still require editorial verification |
| Global Banking Directory | Country, monetary-institution, institution-register and organization data with relationship and route checks | M3 implemented; coverage is intentionally bounded and does not imply exhaustive global coverage |
| Community | Public, localized information architecture, topic taxonomy, regional framework and contribution guidance | M3 public static foundation; no member accounts, private messaging or live groups |
| Institute / Association | Public institutional framework, governance documents, publication and membership policy material | M1–M2 documented framework; no legal status, active committee, membership service or accreditation is asserted |

Maturity follows the V3.0 model. A static explanatory page does not make an unavailable workflow operational.

## 4. Data and localization findings

- The canonical knowledge taxonomy contains 35 domains and is consumed by localized routes and generated data.
- The repository's translation-generation metadata explicitly identifies machine-generated translations and pending native-speaker review. This disclosure must remain until review is actually completed.
- Persian and Arabic use RTL configuration; all other listed locales use LTR.
- The resource model already distinguishes source provenance, evidence origin, editorial review and URL verification in several fields. These are separate concepts and must not be collapsed into one trust score.
- The public resource-link monitor's last documented snapshot (4 December 2026) checked 229 curated URLs: 206 returned 2xx/3xx, zero were confirmed 404/410, and 23 were inconclusive. This is a historical snapshot, not a statement about current reachability.
- The repository README reports 140 project entries and 132 unique repositories. These are catalogue counts, not quality or production-readiness endorsements.
- The bookshelf has a dedicated cover/metadata quality process; the current quality gate validates the canonical/mirror catalogue and local fallback assets.

## 5. Engineering and CI baseline

The reusable quality gate currently runs npm audit at high severity, unit tests for Markdown/localization processors, immutable GitHub Action reference checks, catalogue and bookshelf validation, governance checks, Astro type checking, responsive-contract validation, static build, institutional validation, seven-language README checks, domain and data checks, topic/category localization checks, institution and directory checks, open-source catalogue checks, generated-route and sitemap validation, and machine-readable release evidence.

The deploy workflow requires the quality-gate job and publishes the verified Pages artifact. On the audit baseline SHA:
- GitHub Pages deployment run [48072152756](https://github.com/saeedvarvaee/awesome-banking/actions/runs/48072152756) completed successfully.
- CodeQL run [48072152843](https://github.com/saeedvarvaee/awesome-banking/actions/runs/48072152843) completed successfully.
- Citation validation run [48072152727](https://github.com/saeedvarvaee/awesome-banking/actions/runs/48072152727) completed successfully.
- The post-deployment full-route browser QA run [48072502807](https://github.com/saeedvarvaee/awesome-banking/actions/runs/48072502807) was still in progress when this audit was recorded.
- The post-deployment Lighthouse run [48072502750](https://github.com/saeedvarvaee/awesome-banking/actions/runs/48072502750) was still in progress when this audit was recorded.

A successful deploy is therefore evidenced for the baseline SHA, but the latest browser and Lighthouse results must be read from their final run states before declaring the release fully verified.

## 6. Accessibility finding and remediation

The previous deployed baseline browser run [48066514168](https://github.com/saeedvarvaee/awesome-banking/actions/runs/48066514168) reported seven serious color-contrast violations on the seven localized Community routes. The low-contrast light-surface gold was replaced in the Community page with `#765B2E`. PR [#284](https://github.com/saeedvarvaee/awesome-banking/pull/284) was merged as commit `d289f0c8bd2e02c242837713fda8c96e9a6ee6a5`; Lighthouse, repository quality, CodeQL and citation validation passed on the PR revision. The subsequent full-route run on the merged revision was still running at audit time. Automated axe and Lighthouse results do not establish WCAG conformance by themselves; keyboard, zoom/reflow, screen-reader and RTL/LTR manual checks remain necessary.

## 7. Open pull-request reconciliation

At the audit snapshot, 18 PRs were open. Their heads were compared with the current audit baseline, not merely judged by the GitHub mergeable flag. All 18 comparisons reported divergence. This is expected for older long-running branches and is not itself proof that their work is invalid.

Highest-value observations:
- PR #269 contains a narrow GitHub Actions pin update in two workflows. It is one commit ahead and one commit behind the audit baseline; its exact patch is suitable for a small, independently reviewed port.
- PR #271 contains a narrow localized-search correction and an audit document, but its head is three commits ahead and ten behind. Port the behavioral change only after comparing the current search implementation.
- PRs #262 and #254 contain substantial research-governance and resource-link changes across many files. Do not merge them wholesale. Extract still-missing, independently verifiable improvements.
- PRs #263, #258, #250, #197 and #184 overlap browser QA, content, workflows and/or shared styles. The current main branch already contains a full-route browser workflow; compare current scripts and actual run results before transplanting anything.
- PRs #257, #251 and #246 overlap book metadata governance. Current main already runs catalogue-quality and bookshelf checks; retain only gaps proven to remain.
- PRs #256, #252, #190 and #206 overlap careers/localization/data work. Current canonical data and route checks must be treated as authoritative.
- PR #225 changes Lighthouse policy and shared configuration. Do not import any change that weakens a release-critical gate without an evidence-backed ADR.

No old PR is authorized for blind merge. Preserve branches and history; use scoped ports and new PRs when the underlying improvement remains valid.

## 8. Security, privacy and institutional boundaries

The public deployment is static. The current Community documentation explicitly states that it does not accept personal data and does not implement registration, profiles, private groups, messaging, event registration, mentorship matching or moderator queues. The Institute pages are a documented framework, not evidence of a registered legal entity or accredited institution.

The primary current security boundary is the repository/build/deployment supply chain, safe content rendering, dependency health, immutable Actions references, least-privilege workflow permissions and publication integrity. Do not introduce identity, personal-data collection, payment, KYC/AML decisions or financial transactions as part of this static release.

## 9. Checks not performed by this audit

- No local clone or working tree was available in this execution environment; repository inspection was performed through GitHub source/API access.
- The live GitHub Pages origin could not be independently opened by the available public web reader. Deployment completion is evidenced by GitHub Actions, but the final live visual result must be checked through a browser-capable environment.
- Browser QA and Lighthouse runs were still active at the audit timestamp.
- No authenticated or private backend exists to test.
- No human native-speaker review or independent legal review was performed.
- No manual screen-reader or keyboard conformance audit was performed in this work package.

## 10. Audit conclusion

Continue with the existing Astro/static architecture. Close the browser QA evidence loop first. Then port the narrow Action pin and localized-search improvements as separate changes, reconcile the remaining PRs by feature rather than branch, and maintain a visible distinction between implemented public pages and operational services that do not yet exist.
