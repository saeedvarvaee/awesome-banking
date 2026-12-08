# Academic Research and Publication Directory

**Reference date:** 2026-12-07  
**Purpose:** Discovery and metadata verification; no database listing guarantees the quality or peer-review status of an individual item.

## 1. Discovery and bibliographic services

| Service | Function | What it does not prove |
|---|---|---|
| RePEc / IDEAS | Economics working-paper and publication metadata distributed across participating archives | That every item is peer reviewed or available in full text |
| Crossref | DOI registration metadata for participating publishers and registrants | That metadata is error-free or that a DOI record establishes methodological quality |
| DataCite | DOI metadata and discovery for research outputs, datasets and other registered objects | That all records are journal articles or peer reviewed |
| OpenAlex | Open scholarly metadata graph for works, authors, sources, institutions and topics | That every work is peer reviewed or that all metadata is publisher-verified |
| EconLit | Economics literature indexing | That indexing itself validates every research conclusion |
| Scopus | Abstract and citation database | That inclusion is a substitute for article-level critical appraisal |
| Web of Science | Citation indexes and research discovery | That journal-level metrics establish the validity of an individual paper |
| JSTOR | Scholarly archive and research platform | That every hosted item is a current research article |
| Semantic Scholar | Scholarly search and paper metadata | That ranking or recommendation is a peer-review determination |
| Google Scholar | Broad scholarly discovery | That all results are scholarly, peer reviewed or correctly deduplicated |
| SSRN | Working-paper and preprint distribution | That a posted paper has passed journal peer review |
| NBER | Working-paper research distribution | That a working paper is a final peer-reviewed journal version |
| CEPR | Discussion-paper and policy research distribution | That a discussion paper is equivalent to a final journal publication |
| arXiv | Preprint repository | That a preprint has undergone journal peer review |

Official entry points:
- IDEAS/RePEc: https://ideas.repec.org/
- Crossref REST API: https://api.crossref.org/
- Crossref documentation: https://www.crossref.org/documentation/retrieve-metadata/rest-api/
- DataCite REST API: https://support.datacite.org/docs/rest-api
- OpenAlex API: https://help.openalex.org/api/
- EconLit: https://www.aeaweb.org/econlit
- JSTOR: https://www.jstor.org/
- Scopus: https://www.scopus.com/
- Web of Science: https://www.webofscience.com/
- Semantic Scholar: https://www.semanticscholar.org/
- Google Scholar: https://scholar.google.com/
- SSRN: https://www.ssrn.com/
- NBER: https://www.nber.org/
- CEPR: https://cepr.org/
- arXiv: https://arxiv.org/

IDEAS describes itself as a free economics bibliographic service based on RePEc. Crossref and DataCite provide distinct DOI metadata services. OpenAlex exposes a public API and graph of scholarly entities. These services are complementary, not interchangeable.

## 2. Selected banking and finance journals

The following are discovery targets, not a ranked list or an assertion that every article in them is methodologically sound:

- Journal of Banking & Finance
- Journal of Financial Intermediation
- Journal of Financial Stability
- Journal of Money, Credit and Banking
- Journal of Financial Economics
- Review of Finance
- Journal of Financial Services Research
- Journal of International Money and Finance
- European Financial Management
- International Journal of Central Banking
- Journal of Financial Regulation
- Journal of Financial Regulation and Compliance
- Journal of Financial Markets
- Journal of Corporate Finance

For each article, verify the journal's official record, exact title, author list, year, volume/issue/pages or article number, DOI, version and corrections/retractions. Journal identity and article-level peer-review status must not be inferred from a search result alone.

## 3. Publication-type vocabulary

Use explicit values such as peer-reviewed journal article, review article, book chapter, academic monograph, working paper, discussion paper, preprint, conference paper, dissertation, thesis, institutional research report, policy paper, technical report, editorial, commentary or book review.

A working paper may later become a journal article. Keep the version history and cite the published version when it is confirmed.

## 4. DOI verification protocol

1. Validate DOI syntax.
2. Resolve the DOI.
3. Query the correct registration agency (Crossref or DataCite, where applicable).
4. Compare registered title, creators, publisher, publication year and resource type with the catalogue.
5. Flag mismatches for human review; do not overwrite source records automatically.
6. Record the date, endpoint, response and outcome.

Crossref endpoint documentation: https://api.crossref.org/swagger-ui/index.html  
DataCite metadata retrieval: https://support.datacite.org/docs/retrieve-metadata-with-an-api

A syntactically valid DOI is not necessarily registered. A registered DOI does not prove peer review, methodological quality or current availability.
