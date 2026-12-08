# Open-source Reference Evaluation — V3.0

**Review date:** 2026-12-08  
**Purpose:** Evaluate the four reference projects named in the V3.0 specification. This is an architecture-fit review, not a security audit, legal opinion or recommendation to deploy any of them.

## Method and evidence

Repository metadata and README files were inspected through the public GitHub repository API on 8 December 2026. Repository activity fields are point-in-time metadata and can change. License identifiers below are the GitHub repository metadata values; verify the exact license text and all dependency/content licenses before any integration or code reuse.

| Project | Repository | License metadata | Repository state observed | Primary product fit |
|---|---|---|---|---|
| Discourse | [discourse/discourse](https://github.com/discourse/discourse) | GPL-2.0 | Not archived; pushed 2026-12-08 | Mature discussion/community platform, topics, chat, themes and plugins |
| Zulip | [zulip/zulip](https://github.com/zulip/zulip) | Apache-2.0 | Not archived; pushed 2026-12-08 | Topic-threaded team communication and asynchronous collaboration |
| CiviCRM | [civicrm/civicrm-core](https://github.com/civicrm/civicrm-core) | AGPL-3.0 | Not archived; pushed 2026-12-08 | Constituent/relationship management for advocacy, nonprofit and NGO use cases |
| Gatewaze | [gatewaze/gatewaze](https://github.com/gatewaze/gatewaze) | Apache-2.0 | Not archived; pushed 2026-11-12; repository created 2026-03-08 | Modular community platform for members, events, content, newsletters and communications |

## Findings by candidate

### Discourse

The upstream README describes a self-hostable, open-source community platform with discussion topics, real-time chat, themes and plugins. It is the strongest direct reference for a future discussion and moderation layer. It would not replace the existing static knowledge catalogue, taxonomy, research governance or institutional legal framework. Its GPL-2.0 license requires a specific compliance review before distributing modified/combined software. Operational fit still requires a hosting, email, identity/SSO, backup, moderation and maintenance plan.

**Preliminary fit:** strongest candidate for a discussion-first community pilot, subject to a deployment and license decision.

### Zulip

The upstream README describes an open-source team chat system centered on topic-based threaded conversations and asynchronous communication. It is a better fit for structured working-group communication than for the full membership, public knowledge, directory or Institute workflows. It should be evaluated as a possible communication integration, not assumed to be the community system of record.

**Preliminary fit:** potential later integration for research teams or committees, not a replacement for the Knowledge Hub.

### CiviCRM

The upstream README describes a constituent relationship management system for advocacy, nonprofit and non-governmental groups, distributed as a PHP application and CMS integration. Its domain model may be relevant if a legally established association later needs contacts, membership and events. It is materially broader than the current static project and has an AGPL-3.0 license requiring careful deployment and modification review.

**Preliminary fit:** revisit only after legal status, institutional operator, membership policy and operational requirements are established.

### Gatewaze

The upstream README describes a modular community platform with member management, events, content, newsletters, sites and communications. GitHub metadata showed the repository was created in March 2026 and last pushed in November 2026. Its recent origin makes long-term maintenance, security response, migration stability and production references more important to validate before adoption.

**Preliminary fit:** monitor as an emerging candidate; do not select as a critical system of record without deeper technical and operational due diligence.

## Decision matrix

| Criterion | Discourse | Zulip | CiviCRM | Gatewaze |
|---|---|---|---|---|
| Discussion/community | Strong | Team chat focus | Not primary | Broad modular community |
| Membership/CRM | Partial / extensions | Not core | Strong | Claimed module capability |
| Events | Extensions/integrations | Not core | Strong | Claimed module capability |
| Research collaboration | Discussions and groups | Strong topic threads | Contact/program workflows | Depends on module maturity |
| Operational maturity evidence in this review | Long-running project; further security review needed | Long-running project; further security review needed | Long-running project; PHP/CMS operations required | Newer repository; deeper validation required |
| License review needed | Yes — GPL-2.0 | Yes — Apache-2.0 | Yes — AGPL-3.0 | Yes — Apache-2.0 |
| Current adoption decision | Not approved | Not approved | Not approved | Not approved |

## Recommendation

Do not integrate a candidate in the current release. The public static Knowledge Hub has no demonstrated need for a new runtime, and the V3.0 decision gate requires a concrete user problem, cost model, data inventory, security/privacy analysis, operational owner, backup/export plan and exit strategy.

If a future pilot is approved:
1. Evaluate Discourse first for a discussion-first community.
2. Evaluate CiviCRM only for a legally operated membership organization with real CRM requirements.
3. Evaluate Zulip as a collaboration channel rather than a canonical identity or membership store.
4. Keep Gatewaze under observation until its release, security, migration and production-maturity evidence is stronger.

No source code has been copied from these projects. Their presence in this evaluation does not imply endorsement, partnership or certification.
