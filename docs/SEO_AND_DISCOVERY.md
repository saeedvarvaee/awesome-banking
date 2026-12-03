# Search Visibility and Project Discovery

**Project:** Awesome Banking  
**Review date:** 2026-12-04  
**Scope:** Technical SEO, multilingual indexing, GitHub repository discovery and sustainable community growth.

## 1. Positioning

Recommended primary description:

> Awesome Banking is a multilingual, curated knowledge hub for global banking, financial systems, regulation, risk management, financial technology, open banking, payments, research, data and open-source banking software.

Primary search intent:
- Global banking resources and reference library
- Banking research, data and regulatory sources
- Open banking and financial technology
- Banking software and open-source financial infrastructure
- Banking risk, treasury, ALM and compliance learning

The project should earn visibility by satisfying these intents with original, maintained and well-structured content. Repeating keywords or publishing thin pages is not a substitute for useful information.

## 2. GitHub repository metadata

GitHub Topics are repository metadata, not hashtags in the README. GitHub displays them in the repository's About area and uses them to help people discover repositories by subject. GitHub allows up to 20 topics. Topic names must be lowercase and use letters, numbers and hyphens.

Suggested description (keep within the GitHub description limit):

> Multilingual banking knowledge hub: global banking, fintech, regulation, risk, open banking, financial data, payments and open-source banking software.

Suggested homepage:

https://saeedvarvaee.github.io/awesome-banking/

Suggested topics, in priority order:

1. banking
2. banking-resources
3. banking-technology
4. fintech
5. financial-services
6. open-banking
7. financial-data
8. central-banking
9. banking-regulation
10. risk-management
11. payments
12. core-banking
13. financial-inclusion
14. aml
15. financial-research
16. blockchain
17. tokenization
18. open-source
19. astro
20. multilingual

Do not add unrelated trending topics, competitor names, misleading language tags or topics solely because they are popular. Revisit this list if the product scope changes.

### Apply repository metadata

Repository metadata is configured separately from tracked files. A maintainer with repository administration access should open the repository on GitHub, select the gear icon beside **About**, then set the description and website above and add the topics. Save the changes. The GitHub connector used for this repository can inspect repository metadata and edit tracked files, but does not expose a repository-metadata/topics write operation. Therefore these settings are documented here rather than represented as already changed.

## 3. Technical SEO implemented in the website

- XML sitemap generated from the actual locale and category registries.
- Sitemap includes the gateway, seven locale homepages, knowledge indexes, resource libraries, research desks and all localized category pages.
- Sitemap entries include reciprocal language alternates and an English x-default.
- Canonical URLs, page descriptions, Open Graph metadata and Twitter/X card metadata are emitted by the shared layout.
- Structured WebSite and WebPage JSON-LD describes the site without inventing ratings, reviews, organization credentials or other unsupported claims.
- The HTML document language and direction remain locale-aware.
- CI checks sitemap route coverage, canonical metadata, descriptions, social metadata and JSON-LD validity.

Google recommends distinct URLs for language versions, explicit alternate-language annotations, canonical URLs and sitemaps with absolute canonical URLs. The sitemap and HTML alternates are kept consistent to reduce ambiguity.

### GitHub Pages project-site constraint

This site is hosted at the project path `https://saeedvarvaee.github.io/awesome-banking/`. Search engines look for the controlling robots.txt at the origin root, `https://saeedvarvaee.github.io/robots.txt`, not at the project subpath `/awesome-banking/robots.txt`. A robots file inside this project would therefore give a false impression that it controls crawler access. It is intentionally not published from this repository.

Submit `https://saeedvarvaee.github.io/awesome-banking/sitemap.xml` directly in Google Search Console and Bing Webmaster Tools. To publish an effective robots.txt, add it to the separate GitHub Pages user-site repository that serves the origin root, or move this project to a custom domain where it can control the root path.

## 4. Content SEO: the work that compounds

Technical metadata helps crawlers understand a page. It does not make an empty or repetitive page useful. Each important category should progressively gain:

- A genuinely distinct introduction defining the banking problem and its boundaries.
- Subtopics grouped by practitioner task, not only keyword variants.
- Primary-source references with a short explanation of what each source provides.
- Dataset and standard identifiers where available.
- Practical use cases, formulas, limitations and worked examples where appropriate.
- Named authors or maintainers, review dates and correction history when verifiable.
- Internal links to closely related concepts and relevant learning paths.

Avoid generating dozens of pages that only replace a keyword in the same paragraph. Do not invent search volume, backlinks, authority scores, traffic or institutional endorsements.

## 5. Multilingual indexing policy

The website currently exposes English, Persian, Arabic, Simplified Chinese, Spanish, Hindi and French URL families.

- Keep one stable URL per locale and page.
- Keep the page's visible main content in the language declared by its HTML lang attribute.
- Do not label an English resource description as translated merely because the navigation is localized.
- Ensure every alternate page points back to the full alternate set.
- Keep canonical URLs self-referential and in the same language.
- Use x-default for the English equivalent, not a language-selection page with unrelated content.
- Translate category descriptions, topic labels, source summaries and metadata before claiming full localization.

## 6. Open Graph and social sharing

The shared layout references a generated 1200×630 PNG social preview through absolute Open Graph and Twitter/X image URLs. The build renders the artwork from `scripts/render-social-preview.py`, checks its dimensions and file size, and publishes it with the Pages artifact. The deployment workflow also uploads a 30-day artifact named `awesome-banking-social-preview-1200x630` for the repository-level Social Preview setting. Do not use the 64×64 favicon as a substitute for a full social preview image.

For a local production build, install the pinned renderer dependency and generate the asset before building:

```bash
python -m pip install -r requirements-build.txt
python scripts/render-social-preview.py
npm ci
npm run build
```

GitHub's repository Social Preview is a separate setting from the website's og:image. It must be uploaded in repository Settings → General → Social preview. The current connector cannot upload a binary social-preview image or set this repository setting.

## 7. GitHub community growth

Stars and forks are user decisions, not SEO settings. Sustainable discovery comes from a clear scope, a useful first screen, trustworthy links, visible contribution rules and repeatable maintenance.

Recommended actions:
- Keep the README's first screen focused on the project's purpose, audience and strongest entry points.
- Make the website and language versions easy to find.
- Publish meaningful releases when the product has changed materially.
- Use issue templates for broken links, missing sources and new resource proposals.
- Keep pull requests reviewable and run automated validation.
- Invite relevant banking, research, data and open-source communities to review specific gaps.
- Share useful additions and research notes in relevant communities without mass-posting or asking for artificial stars.
- Respond to issues and contributions consistently.
- Track GitHub traffic, clones, referrers and popular content in the Insights tab; track search impressions, clicks and indexing in Google Search Console.

Never buy stars, use engagement exchanges, automate fake accounts, keyword-stuff metadata or spam unrelated communities. These tactics damage credibility and can violate platform rules.

## 8. Measurement

Establish a baseline before setting numerical growth targets.

| Metric | Where to measure | What it tells us |
|---|---|---|
| Search impressions and clicks | Google Search Console | Whether pages are being discovered and selected in search |
| Indexed canonical pages | Search Console Page indexing | Whether technical discovery and canonicalization work |
| Search queries and landing pages | Search Console Performance | Which needs the content actually satisfies |
| Visits and referral sources | Privacy-conscious web analytics, if installed | Which channels bring readers |
| Repository views and unique visitors | GitHub Insights → Traffic | Whether GitHub discovery is increasing |
| Clones and referrers | GitHub Insights → Traffic | Whether visitors inspect or reuse the repository |
| Stars, forks and contributors | GitHub repository insights | Community adoption, not search ranking |
| Broken external links | Scheduled link checker | Editorial reliability |

Record a baseline and compare rolling 28-day periods. Do not infer causation from a single traffic spike.

## 9. External references

- [GitHub: Classifying your repository with topics](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/classifying-your-repository-with-topics)
- [GitHub: Customizing your repository's social media preview](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview)
- [Google Search: Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google Search: SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google Search: Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google Search: Canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Google Search: Localized versions of pages](https://developers.google.com/search/docs/specialty/international/localized-versions)
- [Google Search: Managing multilingual and multi-regional sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)
- [Google Search Console](https://search.google.com/search-console)
- [GitHub repository traffic](https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/viewing-traffic-to-a-repository)
