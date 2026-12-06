# Research Methodology

**Status:** Implemented editorial policy; record-level research coverage remains incomplete  
**Reference date:** 2026-12-07  
**Canonical source model:** \`src/data/knowledge.ts\`, \`src/data/research-publications.json\`, \`src/data/open-source-projects.json\`, \`src/data/software-comparison.json\`, and \`src/content/bookshelf.md\`

## 1. Purpose and scope

This methodology governs discovery, verification, classification and maintenance of resources in Awesome Banking. It is designed for a multilingual banking knowledge directory, not for issuing academic accreditation, legal opinions, investment advice or regulatory interpretations.

A resource is not considered verified merely because it appears in the catalogue, has an official-looking URL, responds with HTTP 200, or has provenance metadata. Verification is claim-specific and must identify what was checked, against which evidence, by what method and on what date.

## 2. Evidence hierarchy

Use the strongest evidence appropriate to the claim:

1. **Primary legal or regulatory text:** legislation, official gazettes, regulator decisions, final rules, binding technical standards and current consolidated regulatory texts.
2. **First-party institutional evidence:** official mandate pages, institutional registers, official statistics, official methodology, official standards catalogues and publisher records.
3. **Original scholarly record:** journal or publisher page, DOI registration metadata, institutional repository record, dissertation repository or conference proceedings.
4. **Original software evidence:** maintainer repository, release notes, signed tags where available, licence file, security advisories and official documentation.
5. **Independent secondary evidence:** peer-reviewed reviews, academic surveys, recognised research organisations and high-quality specialist reporting.
6. **Discovery-only evidence:** search indexes, aggregators, social posts, vendor directories and community lists.

A lower-level source may help discover an item but must not replace the primary record when the claim concerns legal status, publisher identity, publication metadata, official data or software licensing.

## 3. Research workflow

For each candidate:

1. Define the reader need and the banking domain.
2. Search the canonical registry by title, URL, DOI, ISBN, publisher and aliases.
3. Identify the original producer and canonical destination.
4. Determine the resource type and intended use.
5. Verify the facts material to that type.
6. Record evidence URLs and the narrow claim each URL supports.
7. Identify access restrictions, licence conditions and conflicts of interest.
8. Write a concise description faithful to the source.
9. Record unresolved questions as unknown, pending or inconclusive.
10. Submit the record to automated checks and human editorial review.

## 4. Separate the facts from editorial judgments

Store or describe separately:

- **Source facts:** title, author, publisher, publication date, version, DOI, ISBN, jurisdiction and document identifier.
- **Observed facts:** HTTP response, redirect target, release date, repository archived flag and date checked.
- **Editorial judgments:** relevance, audience, difficulty, quality tier, limitations and whether the resource belongs in a domain.
- **Unresolved claims:** peer-review status, legal effect, licence scope, currentness or provenance that has not been established.

Do not convert an editorial classification into a source fact. Do not use a verification date to imply that every field or claim was checked.

## 5. Version and jurisdiction control

Regulatory and standards records must identify issuing authority, jurisdiction, instrument type, publication date, effective date, current status and supersession history where applicable. International standards are not automatically directly enforceable law in every jurisdiction. National implementation and supervisory expectations must be checked separately.

For datasets, record the definition, unit, frequency, geography, time coverage, revision policy and release cadence before comparing series. For software, record the actual repository, licence, release and maintenance evidence. For academic material, distinguish published articles from preprints and working papers.

## 6. Reproducibility and review record

Every material verification event should state:

- Date in ISO 8601 format.
- Resource ID.
- Field or claim reviewed.
- Evidence URL or persistent identifier.
- Method used.
- Outcome: confirmed, corrected, pending, inconclusive or not assessed.
- Reviewer or automated process identity where available.
- Notes explaining any limitation.

Never backdate a review. Never infer that a scheduled job performed a human content review.

## 7. Known implementation boundary

The current model in \`src/data/knowledge.ts\` supports source-origin provenance, an evidence URL, claim scope, a last-verified date and provenance review history. Those fields do not yet provide a complete bibliographic, legal, regulatory, dataset or software record for every resource.

The existing catalogue quality check validates selected identifiers and metadata patterns. It does not independently establish the scientific validity of all descriptions, peer-review status, legal applicability, licensing rights or the visual match of every book cover.

## 8. Acceptance rule

A record may be listed with an explicit limitation when it is useful and its status is transparent. A record must not be presented as authoritative, current, peer-reviewed, legally binding, open access, open source, independently audited or rights-cleared unless the relevant claim has supporting evidence.
