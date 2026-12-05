# Research & Publication Index

**Canonical data:** `src/data/research-publications.json`  
**Website routes:** `/{locale}/research/publications/` for en, fa, ar, zh-cn, es and hi, fr  
**Snapshot reviewed:** 5 December 2026  
**Initial curated records:** 20 (13 DOI-linked journal articles and 7 official BIS working papers)

## Purpose

This catalogue makes selected banking and financial research discoverable through stable bibliographic identifiers and publisher-origin metadata. It is an editorial discovery layer, not a citation-count service, journal ranking, systematic review, or certification of peer-review quality.

## Record contract

Each record contains:

- `id`: stable project-local identifier; do not derive it from a mutable title.
- `title`: canonical publication title in its original publication language.
- `authors`: author names as displayed by the publisher or authoritative institutional record.
- `year` and `date`: publication year and best-available publication date.
- `type`: journal article, systematic review, research article or institutional working paper.
- `venue`, `publisher`, and optional volume, issue, pages or article number.
- `doi`: DOI where the publisher or authoritative record provides one. It is optional for institutional publications with a stable series identifier.
- `identifier`: official series identifier when DOI is not available.
- `subject`: controlled taxonomy used by localized filters: bank liquidity, digital banking, payments/CBDC, bank capital/credit risk, and data integrity/blockchain.
- `summary`: concise editorial description, not a substitute for the abstract.
- `url`: publisher or originating institution record.
- `metadataUrl`: Crossref metadata endpoint for DOI records, or the official institutional record for series publications.
- `access`: explicit access note. A DOI link is not evidence of open access.

## Editorial verification

1. Resolve the DOI at `https://doi.org/{DOI}` and compare the title, author list, venue and publication date.
2. Prefer the publisher's version-of-record page for journal articles. For working papers, prefer the issuing institution's canonical series record.
3. Keep the publication's original title and author spellings. Do not silently normalize author order or invent missing names.
4. Distinguish publication date from online-first, acceptance, issue and revision dates when the publisher exposes them.
5. Distinguish article, working paper, preprint, report, book chapter and systematic review. Do not imply that every working paper is peer reviewed.
6. State access status conservatively. Publisher page availability, DOI resolution and open-access status are separate properties.
7. Do not copy full abstracts or full text into this repository. Summaries are short editorial descriptions and links lead to the source.
8. Add a new record only after metadata can be checked against the publisher or issuing institution. If a field cannot be verified, omit it or state that the publisher does not provide it.

## Search and locale behavior

All seven locale routes use the same canonical JSON registry. Interface text, subject labels, search controls, empty states and editorial caveats are translated. Publication titles, journal names, publisher names, author names and DOI strings remain in their authoritative bibliographic form. This avoids corrupting citation metadata through machine translation.

The search is static and runs in the browser. No external API request is needed to render or filter the index. DOI resolution and Crossref metadata links are opened only when the reader requests them.

## Known limitations

- The initial 20 records are a curated seed set, not an exhaustive banking bibliography.
- Citation counts, impact factors and journal quartiles are intentionally not shown. They require separate source, date and methodology controls.
- Metadata can change after the snapshot. Recheck the publisher record before citing.
- Seven BIS working papers are identified by their official BIS working-paper numbers because a DOI was not established in the verified record used for this snapshot.
- Titles and summaries remain in the publication language. The interface itself is localized into seven languages.

## Adding and reviewing records

Edit the canonical JSON file, preserve stable IDs, run `npm run check:catalogues`, `npm run check` and `npm run build`, then review the rendered page in all seven locales. The validator checks DOI syntax and uniqueness, required metadata, URLs, stable IDs and taxonomy values. It cannot replace human comparison with the publisher record.

## Source and rights

The catalogue stores bibliographic facts, short editorial summaries and links. Third-party publication text, figures and PDFs remain subject to publisher and author rights. Inclusion does not grant redistribution rights.
