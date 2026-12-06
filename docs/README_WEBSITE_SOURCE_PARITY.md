# README and Website Source-Quality Parity

**Snapshot date:** 2026-12-07

## 1. Canonical data ownership

The repository identifies \`src/data/knowledge.ts\` as the institutional and learning-resource registry. Other catalogues have separate canonical files, including research publications, open-source projects, software comparisons and the bookshelf. Domain Markdown files are maintained under \`docs/domains/\`. The README and website should be treated as views and indexes of those canonical sources, not independent evidence stores.

## 2. Claims that must remain synchronized

- Resource totals must be calculated from canonical source files and must identify which catalogues are included.
- Domain-tag counts must state that resources can be cross-listed.
- Book counts must distinguish the 418-row bookshelf from the 482 knowledge-resource registry.
- Open-source project counts must distinguish 140 catalogue entries from 132 unique GitHub repositories.
- Academic counts must distinguish the 20-record structured research catalogue from the broader set of research links in domain guides.
- Provenance coverage must not be described as complete scientific verification.
- Automated URL checks must not be described as full content, legal, licence or security audits.
- Machine-assisted translations must not be described as native-speaker reviewed unless such review is recorded.
- Historical link-monitor results must include their run date and must not be called live status.

## 3. Current baseline language

The following claims are supportable from the inspected main-branch data:

- The knowledge registry contains 482 unique resource IDs.
- 479 of those records contain a provenance object and first-party evidence URL.
- All 482 records have provenance review history, but that history records metadata actions and is not equivalent to a full content review.
- The separate bookshelf has 418 illustrated rows.
- The open-source discovery catalogue has 140 entries and 132 unique GitHub repositories.
- The structured research-publication JSON contains 20 records, 13 with DOI and none with a per-record \`lastVerified\` date.

## 4. Parity validation

The current quality gate includes README parity and domain checks. This document adds editorial rules for source-quality claims; it does not claim that every research directory is rendered as a dedicated website route. Any future route must be explicitly linked from navigation and tested across all seven locales.

## 5. Required publication discipline

When changing a canonical count or capability statement, update the README, relevant localized README editions, website page and report only after the underlying data and validation have changed. Do not manually hardcode a count that can be derived from the canonical source.
