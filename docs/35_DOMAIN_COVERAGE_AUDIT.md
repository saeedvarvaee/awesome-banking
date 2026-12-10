# Awesome Banking — 35-Domain Coverage Baseline

**Snapshot date:** 2026-12-10  
**Release note:** The market-intelligence expansion was merged in PR #340; this baseline includes those additions.  
**Repository:** https://github.com/saeedvarvaee/awesome-banking  
**Purpose:** Establish a measurable baseline for the phased content expansion.

**Current registry snapshot:** 700 unique structured resources across 35 domains, with 919 domain assignments. Resources may be cross-listed, so assignments exceed unique records.

## Scope and interpretation

This inventory covers all 35 canonical domains in `src/data/knowledge.ts` and their corresponding `docs/domains/` pages.

- **Structured resource records** counts canonical resource records assigned to a domain in the website registry. A resource can be assigned to more than one domain, so these counts are not additive and do not represent unique resources.
- **Markdown links** counts external HTTPS Markdown links in the domain document at the time of this scan. It is not a quality score and may include grouped links, references and tools.
- **Initial priority** is a queue for deeper structured-resource review, not a judgment of the domain's overall quality or importance.
- A domain can contain substantial documentation and still have few structured cards. Conversely, a high card count does not prove that the resources are current, diverse or correctly classified.

## Baseline inventory

| # | Domain | Structured resource records | Markdown links | Initial priority |
|---:|---|---:|---:|---|
| 1 | Banking Fundamentals | 2 | 36 | P0 |
| 2 | Central Banking and Monetary Economics | 16 | 115 | P2 |
| 3 | Commercial and Retail Banking | 5 | 59 | P1 |
| 4 | Corporate and Investment Banking | 10 | 24 | P2 |
| 5 | Islamic Banking and Finance | 19 | 46 | P2 |
| 6 | Banking Accounting and Financial Analysis | 8 | 61 | P1 |
| 7 | Banking Regulation and Supervision | 44 | 68 | P3 |
| 8 | Banking Risk Management | 37 | 69 | P3 |
| 9 | Treasury, ALM and Liquidity Management | 6 | 48 | P1 |
| 10 | Financial Markets and Capital Markets | 28 | 59 | P3 |
| 11 | Payments and Financial Infrastructure | 21 | 50 | P3 |
| 12 | Digital Banking and Neobanks | 43 | 42 | P3 |
| 13 | FinTech Ecosystem | 37 | 37 | P3 |
| 14 | Open Banking and Open Finance | 9 | 41 | P1 |
| 15 | Core Banking Systems | 15 | 48 | P2 |
| 16 | Artificial Intelligence in Banking | 32 | 86 | P3 |
| 17 | Banking Data and Analytics | 35 | 124 | P3 |
| 18 | Blockchain, Digital Assets and Tokenization | 5 | 49 | P1 |
| 19 | Financial Crime, Banking Integrity and Anti-Corruption | 7 | 42 | P1 |
| 20 | Cybersecurity and Operational Resilience | 18 | 73 | P2 |
| 21 | Trade Finance and International Banking | 8 | 48 | P1 |
| 22 | Sustainable and Green Finance | 6 | 60 | P1 |
| 23 | Financial Inclusion and Development Finance | 15 | 86 | P2 |
| 24 | Banking Research and Publications | 36 | 174 | P3 |
| 25 | Banking Technology and Software | 60 | 324 | P3 |
| 26 | Financial Data and Datasets | 31 | 210 | P3 |
| 27 | Developer Resources and APIs | 62 | 91 | P3 |
| 28 | Books and Reading Lists | 9 | 482 | P1 |
| 29 | Online Courses and Certifications | 59 | 387 | P3 |
| 30 | YouTube Channels and Podcasts | 102 | 110 | P3 |
| 31 | Banking Associations and Professional Networks | 103 | 238 | P3 |
| 32 | Banking Careers and Professional Development | 3 | 52 | P0 |
| 33 | Global Banking Systems, Regulation and Country Directory | 18 | 464 | P2 |
| 34 | Glossaries and Reference Libraries | 1 | 266 | P0 |
| 35 | Open-Source Communities | 9 | 372 | P1 |

## Initial findings

1. The structured registry is uneven. Domains 1, 6, 9, 14, 18, 19, 21, 22, 28, 32, 34 and 35 have ten or fewer structured records.
2. Some domains with few structured records already have substantial Markdown reference material. The books, glossaries, open-source and regional-banking pages are examples. Their next review should focus on whether important entries are discoverable as structured website resources, not on duplicating every Markdown link.
3. The financial markets and financial datasets domains already contain Bloomberg Terminal, LSEG Workspace, FactSet, S&P Capital IQ, official data portals and other institutional resources. Their gap is broader market discovery, accessible research workspaces, public market news and clearly separated benchmark-provider resources.
4. Excel, Power BI, Python and SQL are mentioned in the data, accounting, risk and treasury domains, but their learning resources need a more coherent skill-to-course-to-project progression.
5. The learning centre already contains broad courses and professional simulations. The next expansion should add explicit tool-specific tracks, vetted books, specialist video educators and hands-on banking datasets rather than duplicate generic programming courses.

## Phased implementation queue

| Phase | Domains | Scope |
|---|---|---|
| A | 10, 26, 30 | Market intelligence, screeners, financial news, index providers and benchmark references |
| B | 6, 17, 28, 29, 30, 32 | Excel and Power BI resources, books, courses, specialist channels and financial dashboard learning path |
| C | 6, 17, 26, 27, 28, 29, 30, 32, 35 | Python, SQL, financial data science, data engineering, books, courses, media and portfolio projects |
| D | 1–9, 11–25 | Domain-specific banking, accounting, risk, regulation, operations, payments and technology gaps |
| E | 28–35 | Books, courses, media, associations, careers, regions, glossaries and open-source discoverability |
| F | All 35 | Seven-language parity, visual consistency, navigation, accessibility, link health and final production QA |

## Governance rules

- Keep the 35 canonical domain IDs stable unless a documented architecture issue requires a change.
- Add every resource to the canonical registry and its correct domain documentation.
- Use one primary classification and only meaningful secondary classifications.
- Verify official URLs, access conditions, publisher identity and source scope.
- Record verification dates and provenance evidence.
- Provide all six non-English resource summaries for new structured resources.
- Do not inflate counts with duplicates, low-quality links or empty categories.
- Update this baseline after substantial expansion phases and record the actual changes.

## Status

This is an initial inventory, not a completed editorial audit. Every P0 and P1 domain requires a deeper content-quality and source-verification review before being marked complete.
