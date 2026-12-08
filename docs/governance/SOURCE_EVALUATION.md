# Source Evaluation Policy

**Status:** Proposed for maintainer approval  
**Owner:** Project Lead and domain editors  
**Last reviewed:** 2026-12-09

## Evaluation dimensions

Evaluate each source for the specific claim, not on reputation alone.

1. **Authority:** Is the publisher competent and accountable for this subject?
2. **Proximity:** Is it the original issuer, dataset owner, author or software maintainer?
3. **Method:** Are definitions, methods, assumptions and data provenance disclosed?
4. **Specificity:** Does it support the exact claim, jurisdiction, period and population?
5. **Currency:** Is the version or observation period appropriate?
6. **Integrity:** Is the record complete, authentic and free of material conflicts?
7. **Access and rights:** Are access conditions and reuse permissions understood?
8. **Stability:** Is there a canonical URL, DOI, release tag, series identifier or archived snapshot?

A strong institution can still publish a source unsuitable for a particular claim. Authority does not remove the need to check scope and method.

## Evidence hierarchy

- **Tier 1 — Primary authoritative evidence:** legislation and official gazettes; regulator and central-bank publications; standards issued by the responsible body; official statistical releases and dataset documentation; audited issuer disclosures; publisher version-of-record pages; upstream software repositories and release artifacts.
- **Tier 2 — Primary research and institutional analysis:** original academic papers, working papers, official technical reports, institutional research and documented methodology papers.
- **Tier 3 — Reputable secondary analysis:** established academic books, specialist financial journalism, professional bodies and research providers with identifiable authors and methods.
- **Tier 4 — Discovery and context:** directories, aggregators, general media, blogs, forums and community discussions.

Tier 4 may help discover a candidate but should not be the sole support for material factual, regulatory, quantitative or technical claims when stronger evidence exists. Vendor documentation is primary evidence for the vendor's own product specifications, not independent evidence of effectiveness or comparative superiority.

## Domain-specific rules

### Law, regulation and standards
Identify issuing authority, instrument title/identifier, jurisdiction, publication date, legal status, effective date, amendments and transition provisions. Separate law from supervisory guidance, consultation, speeches and explanatory commentary. A global standard is not automatically domestic law.

### Statistics and datasets
Record provider, dataset and series identifier, unit, scale, geography, population, period, frequency, seasonal adjustment, methodology, revision status, retrieval date and release cadence where available. Distinguish observation date from publication and retrieval dates. Do not compare incompatible series without explaining the adjustment.

### Research
Verify title, authors and order, date, document type, publisher or venue, DOI or stable series identifier and access status against the publisher or issuing institution. Distinguish peer-reviewed articles, preprints, working papers, reports and theses. A DOI does not prove open access or peer review.

### Software and APIs
Use upstream documentation and repository metadata. Verify the licence identifier separately from the actual licence text and third-party notices. Distinguish push activity, releases, support status, security posture and production suitability. Do not infer maintenance from a recent commit or infer a release from a tag if the stated source is the Releases endpoint.

### Institutions and providers
Prefer official registers and legal-entity disclosures. State whether a register is exhaustive, partial, searchable, downloadable or merely a directory. Do not infer licensing or regulatory status from a brand page or commercial directory.

## Acceptance and evidence record

Accept when the source is relevant, identifiable, sufficiently authoritative for its intended use, accurately described, legally usable as linked/referenced, and not materially duplicative. Defer when key evidence is missing but obtainable. Reject when unverifiable, materially misleading, unlawfully shared, promotional without independent value or outside scope.

For substantive additions or corrections, provide the canonical URL and publisher, claim or record supported, source tier and rationale, publication/version/observation date, jurisdiction where relevant, access and licensing notes, human review date and reviewer, and known limitations or conflicting evidence.

A source tier is a review aid, not a numerical quality score or certification.
