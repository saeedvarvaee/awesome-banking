# Content Model

**Project:** Awesome Banking  
**Document type:** Content architecture, metadata specification, and editorial data standard  
**Status:** Implemented baseline with documented future extensions  
**Reference language:** English  
**Supported locales:** English (en), Persian (fa), Arabic (ar), Simplified Chinese (zh-cn), Spanish (es), Hindi (hi), French (fr)  
**Current implementation:** Astro static pages with a TypeScript category and resource registry in `src/data/knowledge.ts`; Markdown documentation is maintained in `docs/`  
**Validation:** TypeScript checks, resource-registry validation, route checks, metadata checks, and internal-link checks in GitHub Actions

---

## 1. Purpose

This document defines the information model used by Awesome Banking. It specifies what the project stores, how records relate to one another, how multilingual content is represented, which metadata is required, how controlled vocabularies are governed, and how records move from submission to publication and eventual review or retirement.

Awesome Banking is a curated knowledge resource for banking and the wider financial system. Its content must help readers identify trustworthy material, understand its scope, assess its relevance, and return to it later. A resource record is not merely a hyperlink. It is a structured description of a source with a stable identity, provenance, classification, access information, editorial context, and lifecycle state.

This document is normative for content implementation and editorial data entry. **MUST** indicates a requirement. **SHOULD** indicates a strong default that may be changed with a documented reason. **MAY** indicates an optional capability.

The model is designed to be implemented incrementally. A field described here is not automatically implemented until it exists in the schema, validation logic, contributor guidance, and rendered interface where applicable.

## 2. Scope

This model covers five primary content domains:

1. **Resources:** reports, research papers, books, datasets, standards, regulatory publications, courses, tools, websites, and other useful material.
2. **Institutions:** central banks, supervisory authorities, international organizations, research institutes, universities, financial institutions, standards bodies, and relevant industry organizations.
3. **Guides:** original explanatory material authored or commissioned by the project.
4. **Taxonomies:** controlled categories, topics, resource types, regions, jurisdictions, languages, and access classifications.
5. **Relationships:** links among resources, institutions, topics, guides, translations, and related records.

The model also defines editorial metadata, provenance, review status, localization, and publication behavior.

### 2.1 Out of scope

The initial content model does not define user profiles, reader comments, financial transactions, live market feeds, a proprietary recommendation engine, legal interpretation services, or an unrestricted tag system. If any become product requirements, they require a separate design decision and an explicit review of data, privacy, security, and maintenance implications.

## 3. Content-model principles

### 3.1 Stable identity, localized representation

A real-world work or resource has one canonical project identity even when the project publishes multiple language representations of its description.

The model distinguishes:

- **Resource identity:** the underlying work, publication, dataset, tool, or other source.
- **Localized record:** the language-specific editorial representation of that resource.
- **Route slug:** the URL-friendly presentation identifier for a particular localized page.

These values are related but are not interchangeable.

### 3.2 Source facts and project judgments are separate

The model distinguishes publisher-supplied facts from project-authored editorial judgments.

A publisher's publication date is a source fact. The date an editor checked a link is a project fact. A resource's category is an editorial classification. A source's access terms are a factual observation that may change. A project's relevance description is editorial text.

The interface must not blur these distinctions.

### 3.3 Controlled vocabularies

Categories, resource types, access statuses, regions, and other important classification fields must use controlled values. Free-form tags may be used only where there is an explicit editorial policy and a mechanism to review them.

Controlled vocabularies improve navigation, search filters, translation consistency, duplicate detection, and reporting.

### 3.4 Editorial usefulness over metadata volume

Do not add fields simply because they might someday be useful. Each field should have a defined purpose, an owner, a validation rule, and a clear decision about whether it is public.

A concise, accurate record is better than a long record filled with guesses.

### 3.5 Unknown is a valid state

When a date, license, author, access condition, jurisdiction, or other fact cannot be verified, represent it as unknown or omit it according to the field contract. Do not invent a value to satisfy a form.

### 3.6 Machine validation does not replace editorial review

A record can be structurally valid and still be irrelevant, misleading, duplicated, outdated, or poorly described. Technical validation and editorial acceptance are separate gates.

### 3.7 Portable source format

Content must remain readable and editable outside the website framework. Markdown and YAML are preferred because they are version-controlled, diff-friendly, and portable.

## 4. Domain model overview

The model uses a small number of explicit entities.

| Entity | Represents | Primary identity |
|---|---|---|
| Resource | A source or work catalogued by the project | resourceId |
| Localized resource record | Language-specific editorial representation | recordId + locale |
| Institution | An organization responsible for or associated with sources | institutionId |
| Guide | Original project-authored editorial content | guideId |
| Taxonomy term | A controlled classification value | termId |
| Relationship | A typed connection between records | source ID + relationship type + target ID |
| Editorial review | A dated quality and currency check | review event ID or record review metadata |

A resource may have one or more localized records. A resource may be associated with one or more institutions and taxonomy terms. A guide may reference multiple resources. An institution may publish many resources.

The model must avoid copying an institution's name, description, and other maintained facts into every resource record when a stable institution reference is available.

### 4.1 Conceptual relationship map

    Institution 1 -------- * Resource
                            |
                            | 1
                            |
                            * Localized Resource Record
                            |
                            * -------- * Taxonomy Term
                            |
                            * -------- * Resource (related resources)

    Guide * -------------- * Resource
    Guide * -------------- * Institution
    Resource * ----------- * Institution

The diagram is conceptual. The actual content files may use references and arrays rather than a relational database.

### 4.2 Identity layers

Use three identity layers:

**resourceId**

A stable identifier for the underlying source. Shared by all localized records describing the same source.

**recordId**

A unique identifier for one locale-specific record. It must be unique across the content collection. It should be deterministic and should not change when the title or description is edited.

**slug**

A route-oriented identifier. It may be localized or adapted for readability, but it must remain stable after publication unless a redirect or compatibility route is created.

For example:

- resourceId: bis-annual-economic-report-2024
- recordId: bis-annual-economic-report-2024-en
- locale: en
- slug: bis-annual-economic-report-2024

The Persian record would use the same resourceId and a distinct recordId, with locale fa.

This distinction resolves the difference between a single real-world resource and multiple localized records. Do not use the translated title as the identity key.

## 5. Current implementation and file conventions

The current production registry is TypeScript-based. The examples below describe the repository as it exists, not a proposed future content-collection layout.

```text
src/
├── data/
│   ├── knowledge.ts
│   ├── locales.ts
│   ├── category-locales.ts
│   ├── resource-locales.ts
│   └── category-guides.ts
├── components/
├── layouts/
├── pages/
│   ├── [locale]/
│   │   ├── knowledge/
│   │   ├── resources/
│   │   └── research/
│   ├── en/
│   ├── fa/
│   ├── ar/
│   ├── es/
│   ├── fr/
│   ├── hi/
│   └── zh-cn/
└── styles/
```

### 5.1 Canonical source files

- `src/data/knowledge.ts` contains the canonical category and resource registries, including structured source provenance and review events.
- `src/data/institution-directories.ts` contains the curated, region- and jurisdiction-indexed official institution-register directory. Its schema, jurisdiction coverage, source dates, published update cadence and data-access modes are validated by `scripts/check-institution-directories.mjs`.
- `src/data/locales.ts` defines supported locale metadata and route-related configuration.
- `src/data/category-locales.ts` contains localized category titles and descriptions.
- `src/data/resource-locales.ts` contains localized resource summaries.
- `src/data/category-guides.ts` contains the practical category guides. These guides are currently authored in English.
- `docs/domains/01-35` contains the complete numbered domain reference documents. The website renders these source documents on their corresponding category routes: domains 01–27, 29–31 and 33 use an expandable Markdown reference; Careers (32), Glossaries (34) and Open Source (35) use dedicated structured renderers.
- The Books route (28) uses `src/content/bookshelf.md` and `src/content/bookshelf-resources.md` for its catalogue and supplementary resources, and links to the Domain 28 reference document.
- Domain reference prose is currently maintained in English. The seven locale routes localize the surrounding interface and category metadata while identifying English source content explicitly.
- `scripts/check-domain-docs.mjs` validates the 35-document sequence, category and locale ordering, all seven README indexes, and local links across Markdown files. `scripts/check-site.mjs` verifies that each locale/domain route includes its corresponding source reference and valid page metadata.
- `scripts/check-data.mjs` validates resource-registry structure, provenance fields and review-event scopes/outcomes. `scripts/check-institution-directories.mjs` validates official register entries, regions, jurisdictions, source dates, update cadence, data-access modes and HTTPS links. `npm run check` separately runs Astro and TypeScript diagnostics.

Do not edit generated files in `dist/`. Changes to canonical data belong in the source files above and must pass the repository validation workflow.

### 5.2 Future content-collection design

The resource and institution entities defined in this document are the target conceptual model. A future migration could introduce Astro Content Collections and files such as:

```text
src/content/
├── config.ts
├── resources/
│   ├── en/
│   ├── fa/
│   ├── ar/
│   ├── zh-cn/
│   ├── es/
│   ├── hi/
│   └── fr/
├── institutions/
└── guides/
```

This layout is not present in the current repository and must not be treated as an implemented feature. Before adopting it, maintainers must document the migration, define a single schema source, preserve stable IDs and routes, update validation and contributor guidance, and prove that the migration reduces maintenance cost or improves data integrity.

### 5.3 File and identity conventions

For any future file-backed content, use lowercase ASCII filenames with hyphens, stable identifiers, and explicit locale metadata. Do not use translated titles as identity keys or rename published routes without a redirect or compatibility plan.

## 6. Resource entity

### 6.1 Definition

A resource is an identifiable external source or work that the project believes is useful to readers.

Examples include a central bank research paper, banking supervision framework, annual report, financial stability review, public dataset, technical standard, book, academic journal article, course, software tool, official regulatory guidance page, working paper, or policy note.

A resource is not necessarily a downloadable file. It may be an official landing page, an online tool, a data portal, or a maintained collection.

### 6.2 Required resource fields

| Field | Type | Required | Public | Description |
|---|---|---:|---:|---|
| resourceId | string | Yes | Usually | Stable identity of the underlying source |
| recordId | string | Yes | No | Unique identity of this localized record |
| locale | enum | Yes | Yes | Locale of the editorial record |
| translationKey | string | Yes | Usually no | Connects localized representations |
| slug | string | Yes | Yes | Stable route identifier |
| title | string | Yes | Yes | Display title |
| description | string | Yes | Yes | Concise factual editorial description |
| canonicalUrl | URL | Yes, for external resources | Yes | Primary source URL |
| sourceName | string | Yes | Yes | Publisher or source name |
| resourceType | enum | Yes | Yes | Controlled resource type |
| categories | string array | Yes | Yes | One or more controlled categories |
| topics | string array | Yes | Yes | Controlled subject terms |
| languages | string array | Yes | Yes | Languages available in the original source |
| dateAdded | date | Yes | Optional | Date first accepted by the project |
| lastReviewedAt | date | Yes for published records | Yes | Date of the latest substantive editorial review |
| access | enum | Yes | Yes | Access condition |
| status | enum | Yes | No, except where translated to a public badge | Editorial lifecycle state |
| featured | boolean | Yes | Yes | Whether editors select it for featured placement |

### 6.3 Recommended optional resource fields

| Field | Type | Public | Description |
|---|---|---:|---|
| subtitle | string | Yes | Additional title context |
| originalTitle | string | Yes | Original title where the display title is translated |
| authors | string array | Yes | Authors or named creators |
| editors | string array | Yes | Editors where relevant |
| institutionIds | string array | Yes | References to publisher or associated institutions |
| publicationDate | date | Yes | Original publication date |
| sourceUpdatedAt | date | Yes | Publisher's update date, when explicitly known |
| publicationYear | integer | Yes | Useful when only the year is known |
| regions | string array | Yes | Geographic scope |
| jurisdictions | string array | Yes | Legal or regulatory jurisdictions |
| format | string array | Yes | PDF, HTML, dataset, video, software, and similar formats |
| license | string | Yes | License of the source, if verified |
| doi | string | Yes | DOI, where applicable |
| isbn | string | Yes | ISBN, where applicable |
| issn | string | Yes | ISSN, where applicable |
| version | string | Yes | Source version, edition, or release |
| accessDetails | string | Yes | Concise explanation of access conditions |
| readingTimeMinutes | integer | Optional | Estimated reading time for project-authored descriptions, not source duration |
| difficulty | enum | Yes | Introductory, intermediate, advanced, or specialist |
| relatedResourceIds | string array | Yes | Related resource identities |
| guideIds | string array | Yes | Related project guide identities |
| sourceLanguageTitle | string | Yes | Original title where useful |
| sourceArchivedUrl | URL | Yes | Stable archive URL, only when editorially appropriate |
| reviewIntervalDays | integer | No | Suggested review interval for internal maintenance |
| editorialNote | string | No | Internal note, never rendered publicly |
| submissionReference | string | No | Internal issue or pull request reference |

Optional does not mean unvalidated. If a value is present, it must conform to its type and constraints.

### 6.4 Resource identity rules

- resourceId MUST identify one underlying source or work.
- recordId MUST identify one localized representation.
- recordId MUST be globally unique across localized resource records.
- translationKey MUST connect only records describing the same underlying source.
- slug MUST be unique within its route namespace and locale.
- A resource's identity MUST NOT change because its publisher changes a URL.
- A new edition or materially different version MAY receive a new resourceId when it is a distinct work for discovery purposes.
- A corrected URL or changed landing page SHOULD retain the existing resourceId if the underlying work is unchanged.
- IDs MUST NOT contain personal information or unstable editorial classifications.

### 6.5 Resource types

Resource types must be controlled. The initial proposed registry is:

| ID | Display label | Definition | Typical examples |
|---|---|---|---|
| report | Report | Institutional or organizational report | Annual report, financial stability report |
| research-paper | Research paper | Formal academic or policy research | Journal article, working paper |
| book | Book | Published monograph or edited volume | Banking textbook, research monograph |
| chapter | Book chapter | A separately useful chapter in a larger work | Edited-book chapter |
| dataset | Dataset | Structured data or statistical collection | Central bank statistics |
| data-portal | Data portal | Interface for discovering or downloading data | Statistical database |
| regulation | Regulation | Binding legal or regulatory instrument | Act, regulation, rule |
| supervisory-guidance | Supervisory guidance | Non-legislative supervisory material | Supervisory statement, circular |
| standard | Standard | Formal technical or professional standard | ISO or financial messaging standard |
| framework | Framework | Methodology, policy framework, or reference model | Risk framework |
| policy-paper | Policy paper | Policy analysis or recommendation | Policy brief |
| working-paper | Working paper | Research distributed before final publication | Discussion paper |
| course | Course | Structured educational programme | Online course |
| lecture | Lecture | Recorded or published instructional session | University lecture |
| documentation | Documentation | Technical or product documentation | API documentation |
| software | Software | Application, library, or code repository | Open-source risk tool |
| tool | Tool | Interactive or practical utility | Calculator, simulator |
| website | Website | A maintained site or resource collection | Official institutional portal |
| standard-library | Reference collection | Curated set of standards or references | Official standards catalogue |
| news-analysis | News or analysis | Journalism or specialist commentary | Banking-sector analysis |
| presentation | Presentation | Slides or structured presentation | Conference slides |
| video | Video | Recorded audiovisual material | Conference recording |
| podcast | Podcast | Audio programme or episode | Banking research podcast |
| other | Other | A useful item not yet represented by a type | Requires editorial explanation |

The registry should be maintained in code, for example in src/data/taxonomies/resource-types.ts. Display labels must be localized separately from stable IDs.

Do not create a new type for every file format. PDF is a format, not a resource type.

### 6.6 Access classification

Use the following controlled access values:

| ID | Meaning | Editorial guidance |
|---|---|---|
| open | Available without payment or account under ordinary access conditions | Verify the landing page and any download restrictions |
| registration-required | Requires account creation or registration | State this clearly |
| paid | Requires payment, subscription, or purchase | Do not imply free access |
| restricted | Access is limited by institution, jurisdiction, membership, or other condition | Explain the known restriction |
| mixed | Some parts are open and other parts are restricted or paid | Describe the distinction |
| unknown | Access condition has not been verified | Do not infer open access from a visible abstract |

The interface may display localized labels, but stored values remain stable identifiers.

### 6.7 Difficulty classification

Difficulty is an editorial estimate of the background a reader may need. It is not a measure of quality.

| ID | Meaning |
|---|---|
| introductory | Suitable for readers new to the subject |
| intermediate | Assumes basic familiarity with the field |
| advanced | Requires substantial subject knowledge |
| specialist | Written for a narrow professional or technical audience |
| mixed | Material spans more than one difficulty level |

Use mixed only when the resource genuinely contains distinct levels. Do not label a source advanced merely because it is long or technical in appearance.

### 6.8 Description requirements

A resource description should normally answer:

1. What is this source?
2. Who publishes or maintains it?
3. What subject or problem does it address?
4. Why might it be useful to the intended reader?

Descriptions should be concise and factual. They should not repeat the title without adding information, make unsupported quality claims, claim a source is definitive without evidence, present project interpretation as the publisher's statement, promise currency without a verified date, use promotional language, or copy substantial text from the source.

A practical target is one to three short sentences. Longer descriptions require a clear reason.

## 7. Localized resource records

### 7.1 Localization model

The source itself may exist in one or more original languages. The project may publish editorial descriptions in seven interface locales. These are separate facts.

The languages field describes languages available in the underlying source. The locale field describes the language of the project's record.

An English editorial record may describe a source published only in Persian. Its locale is en, while languages contains fa.

### 7.2 Translation requirements

A localized record MUST:

- Refer to the same resourceId as its sibling translations.
- Have a unique recordId.
- Use the correct locale code.
- Have a stable slug.
- Include a localized title and description when translated.
- Preserve the source's factual meaning.
- Keep shared metadata consistent unless a documented locale-specific difference exists.
- Identify the original title where translation could obscure source identity.
- Avoid claiming editorial review that did not occur.

### 7.3 Translation states

Translation coverage should be represented explicitly. The initial model may use record presence plus validation, or a separate translation manifest if more detailed workflow is needed.

| State | Meaning |
|---|---|
| not-started | No translation record exists |
| in-progress | Translation work has started but is not ready to publish |
| machine-assisted-draft | Machine assistance was used and human editorial review is incomplete |
| review-needed | Translation is complete but awaiting review |
| reviewed | Translation has passed the project's editorial review |
| published | Translation is approved and publicly available |
| not-applicable | Translation is not appropriate or not planned, with a reason |

A record that is not reviewed must not be presented as a fully reviewed translation.

### 7.4 Locale-specific differences

Some content may legitimately differ by locale: localized description and title, regional context, local examples, access explanation, or approved locale-specific editorial notes.

The following should normally remain shared across translations: resource identity, canonical source URL, publisher identity, original publication date, original source languages, DOI, ISBN, ISSN, source version, and resource type.

If a shared fact differs, document why. Do not silently allow translations to drift.

### 7.5 Missing translations

A missing translation is not an error that should be concealed.

The language switcher should link to an existing localized record when available, clearly indicate when a translation is unavailable, avoid fabricated routes, avoid showing one language under another language's lang attribute, and preserve the user's ability to return to the current language.

## 8. Institution entity

### 8.1 Definition

An institution is an organization that publishes, maintains, regulates, researches, funds, or is otherwise materially associated with resources in the catalogue.

Examples include central banks, banking and financial regulators, international financial institutions, multilateral development banks, universities, research institutes, financial standard-setting bodies, banking associations, financial market infrastructures, banks, and financial service providers.

An institution record is not an endorsement. Inclusion means only that the organization is relevant to the catalogue.

### 8.2 Institution fields

| Field | Type | Required | Public | Description |
|---|---|---:|---:|---|
| institutionId | string | Yes | Usually | Stable organization identity |
| name | string | Yes | Yes | Official or commonly recognized name |
| shortName | string | No | Yes | Acronym or common short name |
| institutionType | enum | Yes | Yes | Controlled organization type |
| officialUrl | URL | Yes when available | Yes | Official website |
| description | string | Yes | Yes | Concise factual description |
| country | string | Conditional | Yes | Country of headquarters or primary jurisdiction |
| regions | string array | No | Yes | Geographic scope |
| jurisdictions | string array | No | Yes | Jurisdictions in which it has authority or relevance |
| foundedYear | integer | No | Yes | Year founded, if verified |
| parentInstitutionId | string | No | Yes | Parent organization, where meaningful |
| logo | asset reference | No | Yes | Approved local asset, with rights reviewed |
| status | enum | Yes | Usually no | active, inactive, merged, renamed, or archived |
| dateAdded | date | Yes | Optional | Date added to the catalogue |
| lastReviewedAt | date | Yes for published records | Yes | Last substantive review |
| aliases | string array | No | Yes | Former names, acronyms, or known variants |
| relatedInstitutionIds | string array | No | Yes | Related organizations |
| editorialNote | string | No | No | Internal note |

### 8.3 Institution types

Proposed controlled values:

- central-bank
- supervisory-authority
- regulatory-authority
- ministry-or-government-agency
- international-organization
- multilateral-development-bank
- commercial-bank
- investment-bank
- development-bank
- financial-market-infrastructure
- standard-setting-body
- industry-association
- university
- research-institute
- professional-body
- fintech-company
- technology-provider
- data-provider
- other

An organization may perform multiple roles. The primary institutionType should reflect the most useful classification for navigation. Additional roles may be represented through a separate role taxonomy if a real use case emerges.

### 8.4 Institution identity and naming

Use the official name where practical. Preserve widely recognized acronyms as shortName or aliases.

Do not create duplicate institution records because the name appears in another language, the organization uses an acronym, its website has changed, a translation uses a localized spelling, or it has a parent/subsidiary relationship.

A merger, legal succession, or major organizational restructuring may require a new record or a documented relationship. Editors must distinguish a renamed organization from a genuinely separate legal entity.

### 8.5 Institution relationships

Resources should reference institutions by institutionId, not by manually repeated display names.

The relationship may have a role:

- publisher
- authoring-organization
- regulator
- data-provider
- sponsor
- host
- standard-setter
- distributor
- contributor
- related-organization

Where a resource has multiple institutions, each relationship should identify its role when that information is known. Do not assume the first institution is always the publisher.

### 8.6 Institution-register directory metadata

The public institution-register directory is a curated discovery layer, not a consolidated licensing database. Each source record MUST preserve the authority's own scope and must not imply that inclusion confirms an institution's current legal status.

The implemented record contract in `src/data/institution-directories.ts` includes:

| Field | Type | Requirement | Meaning |
|---|---|---|---|
| id | stable string | Required | Unique source-record identifier |
| region | controlled enum | Required | One of the seven project regions |
| jurisdictions | string array | Required | Countries, territories or supranational jurisdictions actually covered |
| authority | string | Required | Publishing competent authority or official body |
| title | string | Required | Official register or directory title |
| url | HTTPS URL | Required | First-party source landing page or publication |
| registerType | controlled enum | Required | Licence register, supervised list, authority directory or systemic classification |
| institutionTypes | string array | Required | Institution classes included by the source |
| coverage | string | Required | What the source actually lists or measures |
| limitations | string | Required | Known exclusions, legal caveats, status caveats and snapshot constraints |
| lastChecked | date | Required | Date the project editor checked the source page |
| sourceDate | date or month | Conditional | As-of date of a downloadable or dated source snapshot |
| updateCadence | controlled enum | Required | Published refresh cadence, or `not-stated` when the authority does not document one |
| apiAccess | controlled enum | Required | Public API, downloadable data, searchable web register, static publication or undocumented access |
| apiUrl | HTTPS URL | Optional | Dedicated official API or data-download endpoint, only when verified |

The cadence vocabulary is daily, weekly, monthly, quarterly, annual, irregular, and not-stated. The data-access vocabulary distinguishes a documented public API from downloadable files, a searchable interface and static publications. Editors MUST NOT infer a cadence from the date a page was crawled or infer API access from the presence of a search form. When the authority does not document a cadence or API, use the explicit unknown value rather than guessing.

The directory is organized into global, Europe, North America, Asia-Pacific, Middle East, Africa, and Latin America/Caribbean groups. A regional or supranational register must not be presented as a replacement for a national register unless the authority explicitly establishes that legal scope. A register may include closed, inactive, exempt or historical entities; the source's status vocabulary and cut-off date must be retained in the coverage or limitations text.

The validation script checks stable unique IDs, controlled values, non-empty jurisdiction and institution classes, HTTPS source and API URLs, valid dates, required cadence and access metadata, and representation across all seven regions. The localized page displays the same scope, source date, last-checked date, cadence and access method in all seven supported languages.

## 9. Guide entity

### 9.1 Definition

A guide is original explanatory or analytical content published by Awesome Banking. It is not an external source record.

Examples include an introduction to central banking, a guide to bank capital requirements, a comparison of tokenised deposits and stablecoins, an explanation of financial market infrastructures, a technical overview of ISO 20022, or a guide to reading a bank's financial statements.

Guides must have a clear authoring and review process. They should be distinguishable from externally published material.

### 9.2 Guide fields

| Field | Type | Required | Public | Description |
|---|---|---:|---:|---|
| guideId | string | Yes | Usually | Stable identity of the guide |
| recordId | string | Yes | No | Unique localized guide record |
| locale | enum | Yes | Yes | Locale of this guide |
| translationKey | string | Yes | Usually no | Connects localized versions |
| slug | string | Yes | Yes | Stable route slug |
| title | string | Yes | Yes | Guide title |
| description | string | Yes | Yes | Short summary |
| author | string or author reference | Yes | Yes | Responsible author |
| contributors | string array | No | Yes | Additional contributors |
| categories | string array | Yes | Yes | Controlled categories |
| topics | string array | Yes | Yes | Controlled topics |
| difficulty | enum | Yes | Yes | Intended reader level |
| status | enum | Yes | No | Editorial lifecycle |
| datePublished | date | Conditional | Yes | First publication date |
| lastReviewedAt | date | Yes after publication | Yes | Latest substantive review |
| version | string | Yes after first release | Yes | Editorial version |
| relatedResourceIds | string array | No | Yes | Sources used or recommended |
| relatedInstitutionIds | string array | No | Yes | Institutions discussed |
| references | structured list | Conditional | Yes | Evidence and citations |
| editorialNote | string | No | No | Internal note |

### 9.3 Guide evidence requirements

A guide that makes factual claims should cite appropriate sources. Claims about regulation, law, institutional policy, financial statistics, and technical standards should point to primary sources whenever practical.

Guides must distinguish established facts, a source's stated position, project analysis or interpretation, estimates and assumptions, and areas of uncertainty or disagreement.

A guide should not imply that it is legal, investment, or regulatory advice.

### 9.4 Guide lifecycle

Guides may use the following editorial states:

- draft
- editorial-review
- subject-review
- approved
- published
- needs-update
- archived

The guide must not appear in public navigation or search while it is a draft or awaiting approval.

## 10. Taxonomy architecture

### 10.1 Taxonomy purpose

Taxonomies provide a stable classification system for browsing, filtering, search, and editorial reporting.

The project should use a small number of meaningful dimensions rather than one large collection of ambiguous tags.

A resource may have one or more categories, multiple topics, one resource type, zero or more regions, zero or more jurisdictions, one or more source languages, one access classification, and one difficulty classification.

Not every dimension must be visible as a filter on every page.

### 10.2 Taxonomy term model

Each taxonomy term should have:

| Field | Type | Required | Description |
|---|---|---:|---|
| id | string | Yes | Stable machine identifier |
| label | localized string map | Yes | Display label per supported locale |
| description | localized string map | Recommended | Meaning and scope |
| parentId | string | Optional | Parent term for hierarchical taxonomies |
| aliases | string array | Optional | Search synonyms and historical labels |
| status | enum | Yes | active, deprecated, or hidden |
| sortOrder | integer | Optional | Stable display ordering |
| relatedIds | string array | Optional | Related taxonomy terms |

The canonical ID must not be translated. Labels and descriptions are localized.

### 10.3 Categories

Categories are broad, relatively stable areas of the banking and financial system. They should form the primary browse structure.

Proposed initial categories:

| ID | Scope |
|---|---|
| banking-fundamentals | Banking concepts, business models, balance sheets, and core operations |
| central-banking | Central bank mandates, policy, operations, and institutions |
| monetary-policy | Monetary policy frameworks, instruments, transmission, and analysis |
| banking-regulation | Banking law, prudential regulation, supervision, and compliance |
| financial-stability | Systemic risk, macroprudential policy, and financial resilience |
| risk-management | Credit, market, liquidity, operational, model, and enterprise risk |
| payments | Payment systems, clearing, settlement, and payment innovation |
| digital-banking | Digital channels, platforms, core banking, and operating models |
| fintech | Financial technology business models and infrastructure |
| financial-markets | Capital markets, money markets, securities, and market structure |
| financial-inclusion | Access, affordability, consumer outcomes, and inclusive finance |
| accounting-and-reporting | Financial reporting, accounting standards, disclosures, and bank analysis |
| compliance-and-aml | Financial crime controls, AML/CFT, sanctions, and compliance |
| cybersecurity | Cyber risk, information security, and operational resilience |
| data-and-analytics | Data governance, analytics, statistics, and financial intelligence |
| artificial-intelligence | AI, machine learning, automation, and model governance in finance |
| blockchain-and-dlt | Distributed ledger technology and blockchain infrastructure |
| digital-assets | Crypto-assets, stablecoins, tokenised assets, and digital asset markets |
| tokenization | Tokenisation of financial and real-world assets, claims, and liabilities |
| sustainable-finance | Climate risk, ESG-related finance, transition finance, and sustainability |
| international-finance | Cross-border finance, FX, global capital flows, and international institutions |
| development-finance | Development banking, project finance, and economic development |
| financial-infrastructure | Market infrastructure, messaging, identity, data, and settlement systems |
| research-and-education | Research methods, academic resources, and professional learning |

This is an initial proposal, not an immutable taxonomy. Before publication, maintainers should remove overlapping categories, confirm reader value, and ensure that every category has a clear boundary.

### 10.4 Category governance

A category should be added only when it represents a durable area of the subject, has enough current or planned material to justify a browse destination, is meaningfully distinct from existing categories, has a short scope definition, and can be translated consistently.

Do not create a new category for one resource. Use topics for narrower subject classification.

Categories should not represent file formats, publication years, difficulty, or geographic regions.

### 10.5 Topics

Topics provide more specific subject labels that may cross category boundaries.

Examples:

- bank-capital
- liquidity-coverage-ratio
- net-stable-funding-ratio
- credit-risk
- operational-risk
- model-risk
- stress-testing
- open-banking
- embedded-finance
- instant-payments
- correspondent-banking
- cross-border-payments
- iso-20022
- cbdc
- tokenised-deposits
- stablecoins
- rwa-tokenization
- smart-contracts
- custody
- digital-identity
- aml
- sanctions
- fraud-detection
- explainable-ai
- machine-learning
- cyber-resilience
- climate-risk
- bank-resolution
- deposit-insurance
- financial-consumer-protection

Topic IDs must be stable, lowercase, and hyphenated. A topic can be associated with multiple categories. Topic descriptions should explain scope and distinguish similar concepts.

### 10.6 Hierarchies

Use hierarchy only when it improves navigation or meaning.

A category hierarchy should generally remain shallow. Deep nesting creates difficult navigation and makes cross-disciplinary resources harder to classify.

Topics may be flat initially. Add parent-child relationships only when a clear conceptual hierarchy exists.

Do not encode hierarchy into IDs. Store parentId separately.

### 10.7 Deprecated taxonomy terms

Do not delete a taxonomy term that is still referenced by published records.

When a term becomes obsolete:

1. Mark it deprecated.
2. Define its replacement or explain why it has no replacement.
3. Update affected records in a reviewed change.
4. Preserve a compatibility mapping for validation or migration where useful.
5. Remove the old term only after no active records depend on it and historical traceability is preserved.

### 10.8 Regions

Regions describe geographic scope, not legal authority.

Proposed region IDs:

- global
- africa
- asia-pacific
- central-asia
- east-asia
- europe
- latin-america
- middle-east
- north-america
- south-asia
- southeast-asia
- oceania

A resource may be relevant to multiple regions. Use global only when the source genuinely has global scope, not merely because it is available online.

### 10.9 Jurisdictions

Jurisdictions identify a country, territory, or legal/regulatory scope relevant to a source.

Use stable identifiers from a maintained jurisdiction registry. ISO 3166 codes are a suitable starting point for countries and territories, but supranational and special regulatory jurisdictions may need separate identifiers.

Examples:

- US
- GB
- IR
- EU
- AE
- SG

Do not confuse an institution's headquarters country with the jurisdiction covered by a particular regulation or publication.

A source may have multiple jurisdictions. Where relevant, the record should explain whether the material is binding, supervisory, informational, or comparative.

### 10.10 Languages

Use BCP 47 language tags where applicable. The project locale registry is limited to the seven supported interface locales, but the original source language registry may contain additional languages.

Examples:

- en
- fa
- ar
- zh-CN
- fr
- de
- es
- pt
- ja
- ko
- ru
- tr

Use canonical casing for language tags where required. Do not use display labels as stored identifiers.

### 10.11 Formats

Format values describe how the source is delivered, not what kind of resource it is.

Proposed values:

- html
- pdf
- epub
- print
- csv
- xlsx
- json
- xml
- api
- dataset
- software
- repository
- video
- audio
- slides
- interactive
- archive
- other

A resource may have multiple formats. Only list formats that are actually available or verified.

## 11. Relationship model

### 11.1 Why relationships are explicit

Relationships help readers move through the knowledge graph without forcing every page into a rigid hierarchy.

A resource may cite, update, replace, implement, provide data for, contrast with, complement, belong to the same series as, or be a later edition or translation of another resource.

The relationship type matters. A generic related link is not sufficient when the nature of the connection is known.

### 11.2 Resource-to-resource relationship types

Proposed controlled values:

- cites
- cited-by
- updates
- supersedes
- superseded-by
- edition-of
- part-of
- has-part
- translated-from
- translation-of
- dataset-for
- documentation-for
- implements
- explains
- compares-with
- complements
- related-to

Use only relationships that can be supported. Do not infer citation relationships from topical similarity.

### 11.3 Relationship record

A relationship may be stored as a structured object:

    relationships:
      - type: updates
        targetResourceId: bis-financial-stability-review-2023
        note: The later edition updates the earlier statistical analysis.

Fields are type, targetResourceId, and an optional concise note. The implementation must validate that the target exists. If relationships are directional, the inverse label should be rendered deliberately rather than guessed.

### 11.4 Resource-to-institution relationships

Use a structured relationship when the role matters:

    institutions:
      - institutionId: bank-for-international-settlements
        role: publisher
      - institutionId: committee-on-payments-and-market-infrastructures
        role: authoring-organization

A simple institutionIds array may be acceptable for the first implementation if roles are not yet needed. The model should migrate to structured relationships before ambiguous multi-institution records become common.

### 11.5 Guide references

Guides should reference resources through stable resource IDs. A guide may also include conventional bibliographic references in its body, but structured references make it possible to connect the guide to the catalogue.

The content model should distinguish relatedResourceIds, which are resources recommended to readers, from references, which are sources directly used as evidence in the guide.

## 12. Provenance and source verification

### 12.1 Provenance fields

Every published resource must make it possible to identify who publishes or maintains the source, where it can be accessed, what the underlying work is, which language or languages the source provides, when the source was published if known, and when the project last substantively reviewed the record.

### 12.2 Structured editorial provenance

The TypeScript resource registry supports an optional `provenance` object. It records the editorial basis for identifying a source, not a quality endorsement and not proof that every statement on the destination is accurate.

The object contains:

- `sourceKind`: a controlled classification such as official institution, regulator, standards body, official data portal, professional association, open-source project, publisher or research institution.
- `basis`: the type of first-party evidence used, such as an official site, official documentation, official standards page, official data portal or official repository.
- `evidenceUrl`: an HTTPS first-party page that supports the source-origin classification.
- `claimScope`: the narrow claim the evidence supports, such as publisher identity, institutional role, regulatory authority, standard-setting authority, official data publication, professional-association identity or repository ownership. This prevents a homepage link from being treated as evidence for unrelated claims.

The evidence URL may be the same as the resource URL when the official landing page itself is the evidence. Do not use a search result, aggregator, badge, logo, or third-party description as first-party provenance evidence. Do not infer a license, endorsement, technical quality, regulatory approval or current maintenance status from this field.

Provenance is being populated incrementally. Missing provenance means that the editorial basis has not yet been recorded in the structured field; it does not automatically mean that the resource is unofficial or unreliable. Contributors MUST leave unknown values absent rather than guessing.

The current implementation requires every structured provenance record to carry a controlled source-origin classification, evidence basis, HTTPS first-party evidence URL and claim scope. A record without verified first-party provenance remains explicitly unclassified and must carry a primary-source follow-up event. The resource library displays the classification and first-party evidence, filters by provenance state and source-origin class, and exposes the dated provenance metadata log. The registry also distinguishes a recorded source-origin classification from a record explicitly awaiting a primary source. Coverage remains incremental and the checker reports counts for documented provenance, missing provenance, records with review history, review events and primary-source follow-up. A metadata event is not a substantive review of the resource's content, legal status, current availability or licence.

### 12.2.1 Review-event contract

A provenance review event is an append-only editorial log entry. It records the date, action, scope, outcome and a concise note. Supported scopes distinguish source-origin classification, a missing primary-source gap, general resource metadata, destination-link checks, editorial-content review, jurisdiction, licence and translation. Supported outcomes distinguish recorded metadata, pending work, confirmation, correction, non-assessment and recheck.

Use `metadata-added` only when source-origin metadata is entered. Use `metadata-rechecked` only when that metadata is checked again. Use `needs-primary-source` when the available evidence is secondary, incomplete or not sufficiently direct. Use `record-reviewed`, `link-checked`, `metadata-corrected` and `review-deferred` only for the scope stated in the event note.

A provenance event MUST NOT be used as a substitute for `lastEditorialReview`. A successful HTTP response MUST NOT be treated as confirmation that an institution remains licensed. A first-party homepage MUST NOT be treated as evidence of a particular product approval, licence class, legal claim or current regulatory status unless the cited page actually supports that claim. Review events should be appended rather than silently overwritten so that the change history remains inspectable.

### 12.3 Canonical URL

canonicalUrl should point to the most stable official landing page for the source.

Preferred order:

1. Official publisher landing page.
2. Official institutional repository.
3. DOI resolver or stable scholarly record.
4. Official dataset or software repository.
5. Trusted archive, only when the original source is unavailable or unstable.

Avoid temporary session URLs, tracking URLs, search-result pages, personal file shares, or unofficial mirrors when a stable official page exists.

### 12.4 URL normalization

Validation may normalize safe, non-semantic differences such as trailing slashes where appropriate, but must not silently change the target.

Do not strip query parameters when they are required to identify a specific document or dataset. Remove tracking parameters only when their removal is known not to change the resource.

### 12.5 Source verification status

The initial model may use the editorial lifecycle plus review dates. If more detailed verification is needed, add a separate verificationStatus field with controlled values such as unverified, publisher-confirmed, metadata-checked, link-checked, and needs-investigation.

These statuses must be defined carefully. A link check does not verify scholarly quality or factual accuracy.

### 12.6 Review dates

Use distinct fields:

- publicationDate: when the source was originally published.
- sourceUpdatedAt: when the publisher updated it, if known.
- dateAdded: when the project accepted the record.
- lastReviewedAt: when an editor last substantively reviewed the record.

A scheduled HTTP check must not automatically update lastReviewedAt.

### 12.7 Review cadence

Review frequency should reflect the volatility of the material.

| Resource class | Suggested review approach |
|---|---|
| Current regulation and supervisory guidance | Frequent review, especially after known policy changes |
| Live datasets and data portals | Check availability and update cadence regularly |
| Product and API documentation | Review when major versions or product changes occur |
| Institutional reports | Review when a new edition is released |
| Academic papers | Review metadata and link stability; content itself is usually stable |
| Books and foundational texts | Review edition and availability when changes are reported |
| Historical sources | Review provenance and archive stability, not for currency |

These are editorial planning defaults, not automatic guarantees.

## 13. Publication lifecycle

### 13.1 Resource statuses

Use these controlled statuses:

| Status | Meaning | Public behavior |
|---|---|---|
| draft | Record is being prepared | Never published |
| proposed | Submitted but not accepted | Never published |
| under-review | Editorial checks are in progress | Never published |
| published | Approved and available in the catalogue | Published and searchable |
| needs-review | A material question or change requires attention | May remain visible with an appropriate notice |
| archived | Retained for historical or reference value but not actively recommended | Hidden from default discovery or clearly labelled |
| rejected | Reviewed and not accepted | Never published |
| withdrawn | Removed from active recommendation following a source or editorial decision | Not in default discovery; retain an audit trail where appropriate |

A status must have one clear meaning. Do not use draft to mean both unpublished and outdated.

### 13.2 Status transitions

Typical resource flow:

    proposed
       |
       v
    under-review
       |
       +------> rejected
       |
       v
    published
       |
       +------> needs-review
       |             |
       |             +------> published
       |             |
       |             +------> archived
       |
       +------> archived
       |
       +------> withdrawn

A record may move from archived back to published after a new review. The change should be documented in the pull request.

### 13.3 Publication gate

A resource can be published only when required metadata is complete, source identity is clear, canonical URL has been checked, source and publisher are accurately named, type and taxonomy are appropriate, description is useful, access conditions are honest, licensing has been considered, duplicate checks are complete, schema and relationship validation pass, and an authorized editor approves the contribution.

### 13.4 Archived and withdrawn records

Archive a record when it is no longer actively recommended but still has historical or research value.

Withdraw a record when continued inclusion would be misleading, legally problematic, unsafe, or otherwise inappropriate.

When possible, preserve an internal reason and date. Public notices should be factual and should not expose private editorial discussion.

## 14. Editorial quality model

### 14.1 Quality dimensions

Editors should assess a proposed source across:

1. **Authority:** Is the publisher, author, or responsible organization identifiable and credible for this subject?
2. **Relevance:** Does the source materially contribute to the project's scope?
3. **Traceability:** Can readers identify and access the original source?
4. **Accuracy of metadata:** Are title, author, date, type, and access conditions correct?
5. **Usefulness:** Does the record explain why the source matters?
6. **Currency:** Is the source current enough for the purpose it serves?
7. **Scope clarity:** Are geography, jurisdiction, methodology, and limitations represented where relevant?
8. **Rights awareness:** Is linking, quoting, or distributing the material appropriate?
9. **Distinctiveness:** Does it add value beyond an existing record?
10. **Accessibility:** Is the source reasonably usable, or are access limitations clearly described?

### 14.2 Authority is contextual

Authority is not a universal ranking.

A central bank is an authoritative source for its own policy publications. It is not automatically the best source for every academic or technical question.

A peer-reviewed paper may be useful for empirical analysis but may not represent current supervisory requirements.

A vendor document may accurately describe its own product but should not be treated as independent evidence of market-wide performance.

Editors should assess authority relative to the claim and subject.

### 14.3 Editorial description rubric

A strong description identifies the source accurately, explains its scope, names the relevant audience or use where helpful, avoids unsupported superlatives, makes material limitations visible, and uses neutral, precise language.

A weak description says only that the source is useful or important, repeats a headline, uses promotional adjectives, confuses a publisher's claims with independently verified facts, implies a regulatory requirement without jurisdiction, or describes a source as current without checking its date.

### 14.4 Duplication policy

Before adding a record, search by canonical URL, DOI, ISBN or ISSN, resource title, publisher and publication date, existing resourceId, and aliases.

Do not create separate resource identities for language versions of the same work. Do not merge two genuinely different editions solely because their titles are similar.

## 15. Example resource records

The examples illustrate structure only. They are not a declaration that source metadata, dates, links, or publication status have been independently verified for production.

### 15.1 English resource record

    ---
    resourceId: bis-annual-economic-report-2024
    recordId: bis-annual-economic-report-2024-en
    translationKey: bis-annual-economic-report-2024
    locale: en
    slug: bis-annual-economic-report-2024
    title: Annual Economic Report 2024
    originalTitle: Annual Economic Report 2024
    description: An annual analysis of global monetary, financial, and economic developments published by the Bank for International Settlements.
    canonicalUrl: https://www.bis.org/
    sourceName: Bank for International Settlements
    institutionIds:
      - bank-for-international-settlements
    resourceType: report
    categories:
      - central-banking
      - monetary-policy
      - financial-stability
    topics:
      - monetary-economics
      - financial-stability
    languages:
      - en
    regions:
      - global
    publicationDate: 2024-06-30
    dateAdded: 2026-01-15
    lastReviewedAt: 2026-01-15
    access: open
    format:
      - html
      - pdf
    difficulty: intermediate
    status: draft
    featured: false
    relatedResourceIds: []
    editorialNote: Example structure only. Verify the exact report landing page and metadata before publication.
    ---

    The body should contain the localized editorial description and any additional reader context.

### 15.2 Persian localized record

    ---
    resourceId: bis-annual-economic-report-2024
    recordId: bis-annual-economic-report-2024-fa
    translationKey: bis-annual-economic-report-2024
    locale: fa
    slug: bis-annual-economic-report-2024
    title: گزارش اقتصادی سالانه ۲۰۲۴
    originalTitle: Annual Economic Report 2024
    description: گزارشی سالانه از بانک تسویه‌های بین‌المللی درباره تحولات پولی، مالی و اقتصادی جهان.
    canonicalUrl: https://www.bis.org/
    sourceName: Bank for International Settlements
    institutionIds:
      - bank-for-international-settlements
    resourceType: report
    categories:
      - central-banking
      - monetary-policy
      - financial-stability
    topics:
      - monetary-economics
      - financial-stability
    languages:
      - en
    regions:
      - global
    publicationDate: 2024-06-30
    dateAdded: 2026-01-15
    lastReviewedAt: 2026-01-15
    access: open
    format:
      - html
      - pdf
    difficulty: intermediate
    status: draft
    featured: false
    translationStatus: review-needed
    ---

    این متن نمونه‌ای از توضیح فارسی است و پیش از انتشار باید با محتوای منبع تطبیق داده شود.

The Persian record shares the same resource identity but has a distinct record identity and locale. The example remains a draft and must not be published without source verification.

### 15.3 Relationship example

    relationships:
      - type: updates
        targetResourceId: bis-financial-stability-review-2023
        note: The later edition updates the earlier statistical analysis.

### 15.4 Institution reference example

    institutions:
      - institutionId: bank-for-international-settlements
        role: publisher

## 16. Example institution record

    ---
    institutionId: bank-for-international-settlements
    name: Bank for International Settlements
    shortName: BIS
    institutionType: international-organization
    officialUrl: https://www.bis.org/
    description: An international financial institution that supports central banks in their pursuit of monetary and financial stability and serves as a forum for cooperation.
    country: CH
    regions:
      - global
      - europe
    jurisdictions: []
    aliases:
      - BIS
    status: active
    dateAdded: 2026-01-15
    lastReviewedAt: 2026-01-15
    ---

    Institution profile content may include mandate, history, key publications, and links to resources published by the organization.

This is an illustrative structure. Confirm the organization's official description and other metadata before publication.

## 17. Example guide record

    ---
    guideId: tokenised-deposits
    recordId: tokenised-deposits-en
    translationKey: tokenised-deposits
    locale: en
    slug: tokenised-deposits
    title: Tokenised Deposits: Concepts and Banking Implications
    description: An introduction to tokenised deposits, their relationship to commercial bank money, and the implications for banking infrastructure.
    author: Awesome Banking Editorial Team
    contributors: []
    categories:
      - banking-fundamentals
      - payments
      - blockchain-and-dlt
      - tokenization
    topics:
      - tokenised-deposits
      - settlement
      - distributed-ledger-technology
    difficulty: intermediate
    status: draft
    datePublished: null
    lastReviewedAt: null
    version: 0.1.0
    relatedResourceIds: []
    relatedInstitutionIds: []
    references: []
    ---

    Guide body begins here. Claims that depend on external evidence should cite the relevant primary source.

The example is a template, not an approved article. The author field should identify a real responsible author or an approved editorial identity.

## 18. Future Astro collection and schema design

### 18.1 Schema ownership

If Astro Content Collections are adopted in a future migration, their authoritative runtime schema should live in src/content/config.ts or the configuration location supported by the installed Astro version. This is not the current runtime schema.

Do not maintain separate, manually duplicated definitions for content collection validation, contributor documentation, search facets, taxonomy labels, or cross-record scripts.

Where possible, derive TypeScript types from the schema and import taxonomy registries into validation logic.

### 18.2 Schema responsibilities

The schema should validate individual record shape and basic field constraints.

Separate validation scripts should handle cross-record rules that require access to the full collection:

- Duplicate resourceId/recordId combinations.
- Duplicate recordId values.
- Duplicate slugs within a locale.
- Translation groups with inconsistent shared metadata.
- Missing institution references.
- Missing related resource references.
- Unknown taxonomy terms.
- Invalid locale-to-directory mapping.
- Publication states that should not enter the public build.
- Broken or unsafe canonical URLs.

### 18.3 Illustrative TypeScript schema

The following is a conceptual implementation example. It must be adapted to the installed Astro and schema-library versions. It is not a substitute for checking current framework APIs.

    import { defineCollection, z } from "astro:content";

    const localeValues = ["en", "fa", "ar", "zh-cn", "es", "hi", "fr"] as const;

    const resourceCollection = defineCollection({
      type: "content",
      schema: z.object({
        resourceId: z.string().min(3),
        recordId: z.string().min(3),
        translationKey: z.string().min(3),
        locale: z.enum(localeValues),
        slug: z.string().min(1),
        title: z.string().min(2).max(240),
        originalTitle: z.string().optional(),
        description: z.string().min(20).max(700),
        canonicalUrl: z.string().url(),
        sourceName: z.string().min(2),
        institutionIds: z.array(z.string()).default([]),
        resourceType: z.string(),
        categories: z.array(z.string()).min(1),
        topics: z.array(z.string()).default([]),
        languages: z.array(z.string()).min(1),
        regions: z.array(z.string()).default([]),
        jurisdictions: z.array(z.string()).default([]),
        authors: z.array(z.string()).default([]),
        publicationDate: z.coerce.date().optional(),
        sourceUpdatedAt: z.coerce.date().optional(),
        dateAdded: z.coerce.date(),
        lastReviewedAt: z.coerce.date().optional(),
        access: z.enum([
          "open",
          "registration-required",
          "paid",
          "restricted",
          "mixed",
          "unknown"
        ]),
        format: z.array(z.string()).default([]),
        difficulty: z.enum([
          "introductory",
          "intermediate",
          "advanced",
          "specialist",
          "mixed"
        ]).default("intermediate"),
        status: z.enum([
          "draft",
          "proposed",
          "under-review",
          "published",
          "needs-review",
          "archived",
          "rejected",
          "withdrawn"
        ]),
        featured: z.boolean().default(false),
        relatedResourceIds: z.array(z.string()).default([]),
        translationStatus: z.enum([
          "not-started",
          "in-progress",
          "machine-assisted-draft",
          "review-needed",
          "reviewed",
          "published",
          "not-applicable"
        ]).optional(),
        editorialNote: z.string().optional()
      })
    });

    export const collections = {
      resources: resourceCollection
    };

The exact schema must be refined as implementation proceeds. In particular, taxonomy IDs should be validated against actual registries rather than accepting arbitrary strings.

### 18.4 Validation layers

Use three validation layers:

**Layer 1 — Schema validation**

Checks whether each record has the correct shape and field types.

**Layer 2 — Catalogue integrity**

Checks uniqueness, references, translation groups, taxonomy membership, and lifecycle rules across records.

**Layer 3 — Editorial review**

Checks authority, relevance, provenance, description quality, licensing, currency, and translation accuracy.

A record must pass all required layers before publication.

## 19. Cross-record integrity rules

The following rules should be implemented in scripts/validate-content.ts and related validation scripts.

### 19.1 Identity

- Every resourceId must be syntactically valid.
- Every recordId must be unique.
- Every slug must be unique within its locale and route namespace.
- All records sharing a translationKey must refer to the same resourceId.
- One resourceId must not be used for unrelated works.
- One translationKey must not connect different resource identities.

### 19.2 Translation groups

- Each locale may have at most one active record for a resourceId.
- A translation group may contain fewer than seven locales.
- All records in a group must agree on shared source facts.
- Locale-specific editorial text may differ.
- Missing locale records must not produce broken switcher links.
- A record's locale must match its directory or collection metadata.

### 19.3 Taxonomy

- Every category ID must exist and be active.
- Every topic ID must exist or follow the approved controlled-topic process.
- Deprecated terms must not be used for new records.
- A hidden term must not appear as a public filter.
- A resource must have at least one valid category.
- Taxonomy labels must exist for all locales that render them, or use an explicit reviewed fallback policy.

### 19.4 References

- Every institutionId must resolve to an institution record.
- Every relatedResourceId must resolve to a resource identity.
- Every guide reference must resolve to an existing resource or institution.
- Self-referential relationships must be rejected unless a relationship type explicitly permits them, which is not expected for the initial model.
- Duplicate relationships must be removed.
- Inverse relationships must be consistent where the relationship type requires symmetry.

### 19.5 Lifecycle

- Draft, proposed, under-review, and rejected records must not enter the public build.
- Published records must have all publication-gate fields.
- Published records must have a substantive review date.
- Archived records must not appear in default discovery unless intentionally surfaced.
- featured true must not override an unpublished status.
- A needs-review record may remain visible only under the project's documented display policy.

### 19.6 Date logic

- A publication date must not be later than a verified source update date unless the source semantics explain the difference.
- dateAdded must not be in the future.
- lastReviewedAt must not be in the future.
- A source update date must not be invented from a crawl timestamp.
- Partial dates should use an explicitly supported precision model rather than fabricated month or day values.

If the implementation supports only full dates initially, use a nullable date and preserve year-only information in a separate field until a richer date-precision model is adopted.

## 20. Public and internal metadata

### 20.1 Public fields

Public metadata is intended for readers and may be rendered in pages, search results, structured data, and feeds.

Examples include title, description, publisher, canonical URL, publication date, source languages, categories and topics, access condition, last substantive review date, public relationships, and license information where verified.

### 20.2 Internal fields

Internal fields support editorial operations and must not be rendered or indexed.

Examples include editorial notes, private submission references, reviewer discussion, unpublished rejection rationale where confidential, internal moderation notes, personal contact information, and security-related notes.

Do not rely on CSS to hide internal metadata. The build pipeline should exclude it from public output entirely.

### 20.3 Separate internal editorial records

If internal notes become substantial, move them into a separate private system rather than storing them beside public content. Public repositories are public even when a field is not rendered.

Never place confidential information in a public Git repository.

## 21. Search and discovery metadata

The content model should make search useful without adding fields that merely duplicate existing information.

### 21.1 Searchable fields

Recommended indexed fields:

- Title.
- Original title.
- Description.
- Publisher or institution name.
- Authors.
- Category labels.
- Topic labels.
- Resource type.
- Relevant guide body text.
- Institution profile text.

### 21.2 Filterable fields

Potential filters include locale, category, topic, resource type, access, region, jurisdiction, difficulty, and publication year.

Only expose a filter when values are sufficiently consistent and users can understand what it means.

### 21.3 Search aliases

Aliases may improve discovery for common acronyms, former institution names, alternative spellings, transliteration variants, and common technical terms.

Aliases must be reviewed. Do not use aliases to stuff records with unrelated keywords.

### 21.4 Search result summary

Search results should display enough information for a reader to judge relevance: title, publisher, short description, resource type, locale, access condition where useful, and publication or review date where relevant.

Do not display internal fields.

## 22. Rendering and presentation contract

### 22.1 Resource card

A resource card should use validated public metadata and normally display title, publisher or institution, concise description, resource type, one or two relevant categories or topics, access label where known, and publication date or review date when useful.

Avoid placing every metadata field on the card. Detailed metadata belongs on the resource page.

### 22.2 Resource detail page

A resource detail page should present:

1. Title and original title where relevant.
2. Description.
3. Publisher and institution relationship.
4. Primary source link.
5. Resource type and classification.
6. Publication date and update date when known.
7. Original source languages.
8. Access condition.
9. Source format.
10. Jurisdiction or regional scope where relevant.
11. Last substantive project review date.
12. Related resources and guides.
13. A clear distinction between source information and project commentary.

### 22.3 Institution page

An institution page may present official name and acronym, organization type, official website, concise mandate or description, jurisdiction and geographic scope, related institutions, resources published or maintained by the institution, and relevant guides.

The page should not imply that the institution has approved or partnered with Awesome Banking unless that relationship is separately verified and authorized.

### 22.4 Guide page

A guide page should present title and description, author or responsible editorial identity, publication and review dates, version, main body, citations and references, related resources, and relevant caveats and scope.

## 23. Licensing, attribution, and rights metadata

### 23.1 Project license versus source license

The license of the Awesome Banking repository does not automatically apply to external material linked from the catalogue.

Each source retains its own rights and terms. A resource record must not imply that readers may redistribute or reproduce a source merely because it is listed.

### 23.2 License field

Use a license identifier only when it has been verified from a reliable source. Where possible, use a recognized identifier such as an SPDX expression, while retaining a human-readable explanation when necessary.

If the license is not known, omit it or use an explicit unknown state according to the implementation schema. Do not assume that publicly accessible means openly licensed.

### 23.3 Attribution

Where the project reproduces an image, excerpt, dataset, or other material, record attribution requirements and confirm that the intended use is permitted.

The safest default for external material is to link to the publisher rather than copy the material into the repository.

### 23.4 Takedown and correction

A rights or attribution concern should be reviewed promptly. The project should be able to remove a public reference or asset without losing the audit trail needed to understand the change.

## 24. Data quality and maintenance

### 24.1 Quality checks

The catalogue should be checked for missing required metadata, duplicate identities, duplicate canonical URLs, broken or redirected links, inconsistent publisher naming, unknown taxonomy values, missing translations, invalid or stale dates, missing institution references, unresolved related-resource references, misleading access classifications, and records not substantively reviewed within the expected interval.

### 24.2 Duplicate URL handling

Two records may legitimately point to the same landing page if the page contains distinct resources or editions. Do not automatically merge records based only on URL equality.

When a duplicate is suspected, compare title, publisher, work identity, edition, date, DOI, and source content.

### 24.3 Staleness

A record can become stale because its source URL changes, a newer edition supersedes it, a regulation is amended or repealed, a dataset changes methodology, a software project is abandoned, an institution changes its mandate or name, access conditions change, or a translation becomes inaccurate.

The system should flag review needs, not make unsupported editorial decisions automatically.

### 24.4 Data-quality reporting

A validation report should identify record ID, locale, field or relationship affected, severity, action required, and whether the issue blocks publication.

Do not expose private editorial details in public build logs or pages.

## 25. Content submission contract

### 25.1 Submission minimum

A contributor proposing a resource should provide resource title, canonical source URL, publisher or institution, resource type, at least one category, relevant topics where known, original source language, access condition, concise description of scope and value, publication date where available, and known licensing or access limitations.

If a field cannot be verified, the contributor should say so rather than guess.

### 25.2 Submission quality

A contribution should be independently understandable by a reviewer. Avoid submissions that contain only a URL and an unsupported claim that the source is important.

The reviewer should not need to reconstruct the entire contribution from unrelated messages.

### 25.3 Editorial ownership

A submission is not published merely because it passes automated validation. An authorized maintainer must approve the editorial content.

### 25.4 Change proposals

Corrections to an existing record should identify the exact record and field being corrected. The contributor should provide evidence for changes to source dates, publisher identity, access status, licensing, or regulatory status.

## 26. Versioning and migrations

### 26.1 Content-model version

The project should track material changes to the content schema. A schema version may be maintained in a central configuration file or documented through migration records.

A change is material when it renames or removes a field, changes a field's meaning, changes identity semantics, changes allowed status or taxonomy values, alters locale mapping, changes relationship semantics, or requires existing records to be transformed.

### 26.2 Migration process

A content migration should:

1. Define the reason for the change.
2. Identify affected records.
3. Provide a deterministic transformation where possible.
4. Preserve resource identities and public routes.
5. Run validation before and after migration.
6. Review a representative sample manually.
7. Document the change in the changelog or an ADR when appropriate.
8. Avoid mixing a broad content rewrite with an unrelated schema migration.

### 26.3 Backward compatibility

Do not remove a field or taxonomy value in the same change that introduces a replacement unless the migration is complete and verified.

If a field is deprecated, document its replacement and remove it only after all active records have migrated.

## 27. Proposed future implementation files

This table is a proposed target for a future migration. It is not a map of files currently present in the repository. The current source files are documented in Section 5.

| Path | Proposed responsibility |
|---|---|
| src/content/config.ts | Astro collection definitions and record schemas |
| src/content/resources/en/ | English resource records |
| src/content/resources/fa/ | Persian resource records |
| src/content/resources/ar/ | Arabic resource records |
| src/content/resources/zh-cn/ | Simplified Chinese resource records |
| src/content/resources/es/ | Spanish resource records |
| src/content/resources/hi/ | Hindi resource records |
| src/content/resources/fr/ | French resource records |
| src/content/institutions/ | Institution records |
| src/content/guides/ | Project-authored guides |
| src/data/locales.ts | Locale registry and direction metadata |
| src/data/taxonomies/categories.ts | Category registry |
| src/data/taxonomies/topics.ts | Topic registry |
| src/data/taxonomies/resource-types.ts | Resource type registry |
| src/data/taxonomies/regions.ts | Region registry |
| src/data/taxonomies/jurisdictions.ts | Jurisdiction registry |
| src/data/taxonomies/access.ts | Access classification |
| src/data/taxonomies/formats.ts | Format registry |
| scripts/validate-content.ts | Record and cross-record integrity validation |
| scripts/validate-locales.ts | Translation and locale validation |
| scripts/validate-links.ts | URL syntax and internal/external link checks |
| tests/fixtures/ | Representative valid and invalid records |
| docs/editorial/ | Editorial instructions and review procedures |

The exact Astro configuration API must match the installed Astro release. This document defines the data contract, not a frozen framework implementation.

## 28. Validation and acceptance checklist

### 28.1 Resource acceptance

- [ ] Stable resourceId assigned.
- [ ] Unique recordId assigned.
- [ ] Translation key is correct.
- [ ] Locale matches the content directory.
- [ ] Slug is stable and unique.
- [ ] Title and description are accurate.
- [ ] Canonical URL points to the appropriate source.
- [ ] Publisher is identified correctly.
- [ ] Institution references resolve.
- [ ] Resource type is appropriate.
- [ ] Categories are controlled and meaningful.
- [ ] Topics are valid and useful.
- [ ] Source languages are accurate.
- [ ] Publication date is verified or omitted.
- [ ] Access condition is checked.
- [ ] License is verified or omitted.
- [ ] Last substantive review date is recorded.
- [ ] Related resources resolve.
- [ ] No duplicate record exists.
- [ ] Editorial description is original and factual.
- [ ] Rights and attribution concerns have been considered.
- [ ] Record passes schema and cross-record validation.
- [ ] Authorized editor approves publication.

### 28.2 Institution acceptance

- [ ] Stable institutionId assigned.
- [ ] Official or commonly recognized name verified.
- [ ] Acronym and aliases are accurate.
- [ ] Institution type is appropriate.
- [ ] Official URL is checked.
- [ ] Description is factual and scoped.
- [ ] Country, regions, and jurisdictions are not conflated.
- [ ] Parent and related institution references resolve.
- [ ] Logo rights and usage have been reviewed if an asset is included.
- [ ] Last substantive review date is recorded.

### 28.3 Guide acceptance

- [ ] Stable guideId and recordId assigned.
- [ ] Locale and translation key are correct.
- [ ] Responsible author is identified.
- [ ] Scope and intended audience are clear.
- [ ] Claims are supported by appropriate sources.
- [ ] Facts, interpretation, and uncertainty are distinguished.
- [ ] References resolve where they use catalogue IDs.
- [ ] Publication and review dates are accurate.
- [ ] Version is recorded.
- [ ] Translation is reviewed where applicable.
- [ ] Editorial approval is complete.

### 28.4 Release acceptance

- [ ] Draft and rejected records are excluded.
- [ ] Taxonomy references are valid.
- [ ] Translation groups are consistent.
- [ ] Institution and resource relationships resolve.
- [ ] Search indexes only public content.
- [ ] Public output contains no internal editorial notes.
- [ ] Locale and direction metadata are correct.
- [ ] Resource pages expose accurate provenance.
- [ ] Sitemap includes only intended canonical pages.
- [ ] Production build passes.

## 29. Open design decisions

The following decisions should be resolved through implementation evidence and, where material, an ADR:

1. Whether institution profiles require localized records in the first public release.
2. Whether source-level identity and localized record identity should be represented in one Astro collection or separate collections with a shared registry.
3. Whether resource relationships should be stored inline or in a dedicated relationship collection.
4. Whether author identities need a first-class entity or can remain strings for the initial catalogue.
5. Whether partial dates need a structured precision model from the first release.
6. Whether resource review history requires a dedicated event log rather than a single lastReviewedAt field.
7. Whether a separate public source-verification badge adds meaningful value without overstating what was checked.
8. Which taxonomy terms should be included in the first release after reviewing actual seed content.
9. Whether translation workflow status belongs in public content records or a separate editorial manifest.
10. Whether guides need a separate reference collection for citations with page numbers, DOIs, and source excerpts.

Until these decisions are resolved, use the simplest implementation that preserves identity, traceability, validation, and future migration options.

## 30. Governance and ownership

**Content-model owner:** Project maintainers  
**Editorial authority:** Maintainers and designated editors under GOVERNANCE.md  
**Technical authority:** Maintainers responsible for the content schema and validation pipeline  
**Reference language:** English  
**Current interface locales:** en, fa, ar, zh-cn, es, hi, fr  
**Review triggers:** Schema changes, new content entities, new locales, taxonomy restructuring, changes to publication lifecycle, and recurring data-quality defects.

Changes to the model should be reviewed for reader value, editorial burden, migration impact, translation implications, search and navigation behavior, accessibility, data integrity, security and privacy, and long-term maintenance.

The model should evolve in response to real catalogue needs. It should not become an academic ontology that is difficult for contributors to use.

## 31. Relationship to other project standards

This document must be read alongside:

- docs/TECHNICAL_ARCHITECTURE.md — application architecture, build, validation, and deployment.
- docs/EDITORIAL_METADATA_AND_PARITY.md — resource provenance, lifecycle metadata, and localization boundaries.
- docs/RESOURCE_COVERAGE.md — category-level resource coverage and editorial priorities.
- docs/ACCESSIBILITY.md — accessible content and interface requirements.
- docs/BRAND_GUIDELINES.md — editorial voice and visual identity.
- docs/DESIGN_TOKENS.md — visual implementation tokens.
- CONTRIBUTING.md — contribution workflow.
- GOVERNANCE.md — editorial and project decision-making.
- SECURITY.md — security reporting and response.
- CODE_OF_CONDUCT.md — community expectations.
- CHANGELOG.md — notable project changes.

The content model defines the shape and meaning of the catalogue. The technical architecture defines how that catalogue is validated, built, searched, and delivered. The editorial policies define which sources deserve inclusion. These responsibilities are related but must not be collapsed into one document.

## 32. Final standard

A high-quality Awesome Banking record should be identifiable, traceable, accurately classified, useful to a reader, honest about access and currency, and maintainable by another editor.

The catalogue should favor a smaller number of well-described and well-reviewed records over a large collection of weakly classified links. Stable identities and explicit relationships should make the knowledge base more useful as it grows, while controlled vocabularies and validation should prevent the content model from dissolving into inconsistent metadata.

The purpose of this model is not to capture every possible fact about every source. It is to capture the facts that help readers discover, evaluate, understand, and revisit reliable financial knowledge.


## 33. Resource provenance and lifecycle metadata

The `BankingResource` interface now supports optional `lastVerified`, `jurisdiction`, `audience`, `difficulty`, `license`, `canonicalUrl`, and `maintenanceStatus` fields in addition to `lastEditorialReview`.

These fields are deliberately optional. Contributors must not populate them from assumptions or from a resource's mere public availability. In particular, a publicly reachable page is not evidence of an open-source license, and an HTTP response is not evidence that a software project is actively maintained.

See [EDITORIAL_METADATA_AND_PARITY.md](EDITORIAL_METADATA_AND_PARITY.md) for field definitions, controlled values, review workflow and current localization boundaries.


## 34. Research publication and software comparison registries

The research index is maintained in `src/data/research-publications.json`. Records use a stable local ID, canonical title, authors, publication date, document type, venue, publisher, DOI or institutional identifier, subject classification, publisher URL, metadata URL, access note and a concise editorial summary. DOI is optional because some institutional working papers are identified by an official series number instead. A missing DOI must never be fabricated.

The software comparison snapshot is maintained in `src/data/software-comparison.json`. Records include the upstream repository, SPDX license identifier as returned by GitHub repository metadata, primary language, architecture role, deployment model, last-push timestamp, latest GitHub Release where returned, release date, repository URL, functional scope and architecture caveat. A null release field means that the GitHub Releases endpoint returned no release record at the review time; it does not mean the project has no tagged versions. The license field is not a legal conclusion about every file, dependency, model or hosted edition.

Both catalogues are rendered from a single canonical data source across all seven interface locales. Proper publication titles, repository names, SPDX identifiers and release tags remain unchanged. Interface controls, taxonomy labels, caveats and editorial notes are localized. Automated validation checks record identity, DOI syntax and uniqueness, URLs, required metadata, SPDX values, timestamps, route coverage and locale coverage.
