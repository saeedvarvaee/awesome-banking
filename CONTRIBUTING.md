
# Contributing to Awesome Banking

Thank you for your interest in contributing to Awesome Banking.

Awesome Banking is a community-driven, open-source knowledge hub dedicated to global banking, financial services, financial technology, regulation, research, and emerging financial infrastructure.

Our goal is to build a reliable, well-organized, multilingual resource for students, researchers, banking professionals, developers, and financial institutions.

Every meaningful contribution helps improve the quality and usefulness of this project.

## 1. Ways to Contribute

You can contribute in several ways:

- Add high-quality banking and financial resources.
- Suggest useful books, academic papers, and research reports.
- Recommend online courses and professional certifications.
- Add open-source banking and FinTech projects.
- Introduce useful datasets, APIs, and developer tools.
- Improve existing descriptions and documentation.
- Report broken, outdated, or misleading links.
- Translate and improve documentation.
- Suggest new categories and research areas.

## 2. Quality Standards

All contributions should meet the following standards:

- Resources must be relevant to banking, finance, financial technology, or related disciplines.
- Links must lead to legitimate and accessible sources.
- Official sources should be preferred whenever available.
- Each resource must include a concise and informative description.
- Duplicate entries should be avoided.
- Promotional content and affiliate links are not accepted.
- Unverified claims and misleading descriptions should not be included.
- Commercial products may be listed when they provide genuine educational or professional value.

## 3. Resource Submission Format

Use the following format when adding a resource:

```markdown
- [Resource Name](https://example.com) - A short and objective description of the resource.
```

Each entry should explain what the resource offers and why it is useful.

For structured resource records in `src/data/knowledge.ts`, add provenance only when the first-party basis can be identified. Use the controlled `provenance` object:

- `sourceKind`: classify the origin (for example, official institution, regulator, standards body, official data portal, professional association, open-source project, publisher or research institution).
- `basis`: identify the first-party evidence type (official site, official documentation, official standards page, official data portal or official repository).
- `evidenceUrl`: provide an HTTPS URL on the publisher's or maintainer's own domain.

The provenance field records why the listing is attributed to that source. It is not an endorsement, license confirmation, quality rating or maintenance guarantee. Do not guess missing values. If the evidence is not clear, leave provenance absent and explain the uncertainty in the pull request.

## 4. Recommended Sources

Whenever possible, prioritize:

- Central banks and financial regulators.
- International financial institutions.
- Academic journals and research institutions.
- Official standards organizations.
- Established professional associations.
- Reputable universities and educational platforms.
- Maintained open-source repositories.
- Recognized financial technology organizations.

## 5. Open-Source Project Requirements

When suggesting software or GitHub repositories, provide:

- Project name and official repository.
- Main purpose and functionality.
- Primary programming language, if relevant.
- License information, when available.
- Current maintenance status, if known.
- Relevant banking or financial use cases.

Do not describe a project as production-ready unless reliable evidence supports that claim.

## 6. Books and Academic Publications

Book recommendations should include:

- Full title.
- Author or authors.
- Publisher or official reference, when available.
- A short explanation of the subject and intended audience.

Academic publications should include a DOI, publisher page, or official research link whenever possible.

Do not submit pirated books or unauthorized copies.

## 7. Multilingual Contributions

Awesome Banking currently publishes seven interface and README languages:

- English
- Persian
- Arabic
- Simplified Chinese
- Spanish
- Hindi
- French

English is the primary reference language. The English edition is the editorial source of truth. A translated interface does not imply that every resource description, technical term, or external publication has been translated.

Translations should preserve the original meaning, terminology, and structure.

If you update a section in English, consider whether its translations also need updating.

## 8. Reporting Issues

Use GitHub Issues to report:

- Broken links.
- Outdated information.
- Incorrect descriptions.
- Missing resources.
- Duplicate entries.
- Suggested improvements.
- New categories or structural changes.

Please provide enough detail for maintainers to understand and reproduce the issue.

## 9. Pull Request Guidelines

Before submitting a pull request:

1. Check whether the resource already exists.
2. Verify the destination URL.
3. Write a clear and neutral description.
4. Follow the existing Markdown format.
5. Keep changes focused and relevant.
6. Review spelling, formatting, and language consistency.

Use a descriptive pull request title.

Examples:

- `Add central banking research resources`
- `Add open-source core banking projects`
- `Improve AI in banking section`
- `Fix broken regulatory links`
- `Add Persian translation`

## 10. Code of Conduct

All contributors are expected to communicate respectfully and professionally.

Harassment, discrimination, personal attacks, spam, and deliberate misinformation are not acceptable.

Constructive criticism and evidence-based disagreement are welcome.

## 11. Editorial Independence

Awesome Banking aims to remain an independent educational and research resource.

Inclusion does not imply endorsement.

Resources should be selected based on relevance, quality, credibility, and usefulness rather than commercial relationships or institutional affiliation.

## 12. Questions and Contact

For questions, suggestions, or collaboration opportunities, please open a GitHub Issue or submit a Pull Request.

Thank you for helping build Awesome Banking.

## Research and software catalogue records

- Add research records only with publisher- or institution-verified title, author order, publication date, document type, publisher and DOI or stable institutional series identifier. Never invent a DOI or infer open-access status from a working link.
- Add software comparison records only after checking the upstream repository metadata. Record the SPDX identifier returned by GitHub, the repository push timestamp, and the latest GitHub Release response separately. A missing Release response must remain null rather than being inferred from a tag.
- Preserve the original language of publication titles, software names, author names, SPDX identifiers and release tags. Translate interface text and controlled taxonomy labels, not bibliographic identity fields.
- Run `npm run check:catalogues`, `npm run check` and `npm run build` before submitting changes. Review all seven localized routes, including Persian and Arabic RTL layouts.
- Read [Research Publication Index methodology](docs/RESEARCH_PUBLICATION_INDEX.md) and [Software Comparison Catalogue methodology](docs/SOFTWARE_COMPARISON_CATALOG.md).


## Editorial review and publication records

All contributions follow the [Editorial Review and Contributor Governance policy](docs/EDITORIAL_GOVERNANCE.md). New issues and pull requests are triaged for relevance, completeness, duplication and risk. Pull requests must provide first-party evidence, state affected records and categories, disclose relevant conflicts, and complete the applicable automated checks. Maintainers review source authority, accuracy, licensing, access conditions, scope, limitations and localization. Authors must not approve their own pull requests. Material data, legal, security, licensing or methodology changes should receive an independent specialist review when a qualified reviewer is available; any inability to obtain that review must be disclosed.

The operational targets are initial triage within seven calendar days and a substantive first review within fourteen days. These are targets, not guaranteed service levels. The monthly scheduled review workflow creates a tracking issue, but a scheduled run is not itself evidence of a completed human review.

Material product changes are recorded in [CHANGELOG.md](CHANGELOG.md) and the structured release registry. Dataset catalogue changes are recorded in [docs/DATASET_UPDATE_LOG.md](docs/DATASET_UPDATE_LOG.md) and src/data/dataset-update-log.json. Never describe a catalogue metadata check as a refresh of provider observations. Preserve unknown values and publisher limitations.

See the public [editorial governance page](https://saeedvarvaee.github.io/awesome-banking/en/governance/) and [release/data updates page](https://saeedvarvaee.github.io/awesome-banking/en/updates/).


## 13. Governance policies and evidence requirements

The canonical policy index is [docs/governance/README.md](docs/governance/README.md). Contributors should consult the relevant policy before submitting material changes:

- [Editorial handbook](docs/governance/EDITORIAL_HANDBOOK.md) for claim classification, neutrality and conflicts.
- [Source evaluation](docs/governance/SOURCE_EVALUATION.md) for evidence hierarchy and acceptance.
- [Citation and attribution](docs/governance/CITATION_ATTRIBUTION.md) for citations, data, quotations and third-party material.
- [Content lifecycle](docs/governance/CONTENT_LIFECYCLE.md) for publication, review, deprecation and archival.
- [Documentation standard](docs/governance/DOCUMENTATION_STANDARD.md) for policy and methodology documents.
- [Compliance checklist](docs/governance/COMPLIANCE_CHECKLIST.md) for review and publication checks.

### Minimum information by contribution type

| Contribution | Minimum submission information |
|---|---|
| New resource | Canonical URL, publisher, resource type, banking relevance, concise neutral description, access conditions and source evidence |
| Correction/update | Affected record ID or path, corrected value, authoritative evidence and reason for change |
| Broken link | Affected URL/record, observed status or error, date checked and replacement only if verified |
| Research publication | Canonical title, author order, publication date, document type, publisher/venue, DOI or stable series ID, access note |
| Dataset | Provider, dataset/series ID, geography, period, frequency, unit, methodology and retrieval date where available |
| Software/API | Upstream repository/docs, scope, SPDX metadata source, release evidence and known limitations |
| Translation | Locale, source section, terminology decisions, changed strings and reviewer status |
| New topic/category | Reader need, proposed scope, exclusions, overlap analysis and authoritative seed sources |
| Licensing concern | Affected material, source/rights holder, relevant licence or permission evidence and requested action |

### Proportionate review

Typographical corrections and clearly evidenced link fixes can use a lightweight review. New resources require source and rights checks. Changes involving law, prudential requirements, quantitative analysis, dataset methodology, security, licensing, or a new taxonomy/domain require deeper review and a second qualified reviewer where available. If specialist review is unavailable, state that limitation in the pull request.

### Pull request decision

A maintainer may accept, request changes, defer or reject a contribution. A submission is not approved merely because automated checks pass. Authors must not approve their own pull requests. The current maintainer-led approval model and its limitations are described in [GOVERNANCE.md](GOVERNANCE.md).

