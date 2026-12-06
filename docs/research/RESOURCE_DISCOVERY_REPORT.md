# Resource Discovery Report

**Snapshot date:** 2026-12-07  
**Baseline branch:** \`main\`  
**Purpose:** Identify coverage strengths and evidence gaps before further expansion.

## 1. Discovery approach

The existing 35-domain taxonomy was preserved. The canonical resource registry was counted by domain tags; the separate software and book catalogues were counted independently. Tag counts overlap because a resource can belong to several domains. They must not be added to obtain a unique-resource total.

## 2. Coverage counts from the canonical resource registry

| # | Domain | Tagged records |
|---:|---|---:|
| 01 | Banking Fundamentals | 2 |
| 02 | Central Banking and Monetary Economics | 37 |
| 03 | Commercial and Retail Banking | 5 |
| 04 | Corporate and Investment Banking | 10 |
| 05 | Islamic Banking and Finance | 24 |
| 06 | Banking Accounting and Financial Analysis | 4 |
| 07 | Banking Regulation and Supervision | 80 |
| 08 | Banking Risk Management | 38 |
| 09 | Treasury, ALM and Liquidity Management | 6 |
| 10 | Financial Markets and Capital Markets | 16 |
| 11 | Payments and Financial Infrastructure | 18 |
| 12 | Digital Banking and Neobanks | 43 |
| 13 | FinTech Ecosystem | 37 |
| 14 | Open Banking and Open Finance | 5 |
| 15 | Core Banking Systems | 15 |
| 16 | Artificial Intelligence in Banking | 32 |
| 17 | Banking Data and Analytics | 23 |
| 18 | Blockchain, Digital Assets and Tokenization | 5 |
| 19 | AML, KYC and Financial Crime | 8 |
| 20 | Cybersecurity and Operational Resilience | 18 |
| 21 | Trade Finance and International Banking | 7 |
| 22 | Sustainable and Green Finance | 5 |
| 23 | Financial Inclusion and Development Finance | 15 |
| 24 | Banking Research and Publications | 36 |
| 25 | Banking Technology and Software | 60 |
| 26 | Financial Data and Datasets | 25 |
| 27 | Developer Resources and APIs | 61 |
| 28 | Books and Reading Lists | 9 |
| 29 | Online Courses and Certifications | 53 |
| 30 | YouTube Channels and Podcasts | 95 |
| 31 | Banking Associations and Professional Networks | 103 |
| 32 | Banking Careers and Professional Development | 3 |
| 33 | Banking in Different Regions | 61 |
| 34 | Glossaries and Reference Libraries | 1 |
| 35 | Open-Source Communities | 9 |

The table measures only the 482 records in \`src/data/knowledge.ts\` with their category tags. It does not include every Markdown link in domain guides, the 418-row bookshelf, the 140-entry open-source catalogue or all software-comparison records. A low count is a discovery signal, not by itself a quality score.

## 3. Priority gaps

1. **Foundational banking:** very low tagged-record count. Expand core banking concepts, bank financial statements, intermediation, funding, lending and business models using authoritative textbooks and central-bank material.
2. **Open banking and payments:** strengthen jurisdiction-specific legal frameworks, scheme rules, API standards, consent, liability, payment initiation and operational controls.
3. **Regulation and Basel:** record individual module/version/effective-date status rather than relying on broad Basel labels.
4. **Academic research:** increase the structured publication directory and add article-level DOI, version, peer-review and correction verification. The current 20-record research JSON is a small curated sample, not a comprehensive bibliography.
5. **Financial data:** add series-level identifiers, definitions, units, frequency, revisions and API access. Provider portals alone are not series metadata.
6. **Software:** enrich per-record licence and maintenance evidence, security advisories and bank-deployment limitations.
7. **Books:** complete record-level bibliographic and lawful-access review. A cover URL does not verify edition identity or image rights.
8. **Regional coverage:** expand national regulator, deposit-insurance and financial-intelligence-unit coverage with jurisdiction-specific sources.
9. **Glossaries:** add specialist terminology sources and clearly distinguish official definitions, standards glossaries and editorial definitions.
10. **Careers:** separate employer career portals, job boards, professional qualifications, educational credentials and live vacancies.

## 4. Research priorities by domain

The highest-value expansion is not simply to add more links. It is to strengthen the evidence and coverage of the lower-count core domains, then verify high-impact regulatory, dataset, software and academic records. Preserve historical material where it remains useful, but label historical status accurately.

## 5. Limits

This is a repository-data discovery snapshot. It is not an exhaustive web search of all 35 domains, a peer review of every listed publication, a legal review, a live-link crawl of every Markdown URL or a native-speaker translation audit. Those workstreams must have separate evidence and completion records.
