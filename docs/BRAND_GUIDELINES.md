# Brand Guidelines

## 1. Purpose

Awesome Banking is an independent, community-maintained knowledge project covering banking, financial systems, regulation, risk, financial technology, and the infrastructure shaping the future of finance.

Its visual identity must communicate four qualities:

- **Institutional credibility** — rigorous, dependable, and suitable for professional use.
- **Editorial clarity** — structured information, strong hierarchy, and deliberate use of space.
- **Technical fluency** — contemporary without relying on short-lived visual trends.
- **Global accessibility** — welcoming to readers and contributors across regions, disciplines, and languages.

The identity should feel closer to a respected financial research publication and a modern knowledge platform than to a bank, consultancy, startup landing page, or promotional campaign.

## 2. Brand principles

### Authority without distance
Use restrained typography, precise language, and consistent layouts. Avoid visual signals associated with exclusivity, luxury marketing, or institutional bureaucracy.

### Intelligence without visual noise
Every element must help readers identify, navigate, compare, or understand information. Decoration must never compete with the content.

### Technology without cliché
Do not rely on glowing circuit boards, generic AI imagery, cryptocurrency coins, neon gradients, or stock photographs of people in suits. Represent technology through diagrams, data, systems, and carefully designed abstractions.

### Consistency with room to evolve
Shared design tokens and reusable components should govern the website, documentation, repository graphics, and future publications. New formats may be introduced without changing the core identity.

## 3. Positioning and voice

**Project descriptor:** The Global Banking Knowledge and Technology Hub.

**Core promise:** A structured, carefully curated starting point for understanding banking and the systems transforming finance.

The project is educational and informational. It is not a bank, financial adviser, regulator, certification body, or provider of legal advice.

### Editorial voice

Write in a tone that is:
- Precise, informed, and neutral.
- Clear to readers entering a subject, while remaining useful to specialists.
- Evidence-led and explicit about uncertainty.
- International in outlook and careful with jurisdiction-specific claims.

Avoid:
- Hype, exaggerated claims, and unsupported superlatives.
- Investment recommendations or implied guarantees.
- Unexplained acronyms and unnecessary jargon.
- Promotional language, slogans repeated as filler, and claims of being the definitive authority.

Prefer specific descriptions over broad claims. Identify the jurisdiction, publication date, source, and scope whenever those details materially affect interpretation.

## 4. Visual identity

### Design direction

**Financial Intelligence × Editorial Design × Modern Technology**

The visual system combines the discipline of financial research publishing with the usability of a contemporary digital reference library.

Use:
- Deep navy as the principal structural color.
- Warm off-white for reading surfaces.
- Muted gold as a restrained accent.
- Cool neutral grays for secondary information.
- A clear, accessible blue for links and interactive states.

Do not use gold for long passages of text or low-contrast decorative details.

### Core color palette

| Token | Hex | Intended use |
|---|---|---|
| Ink Navy | `#0B1220` | Primary dark surfaces, footer, and strong headings |
| Deep Slate | `#111C2E` | Secondary dark surfaces and navigation |
| Panel Slate | `#182538` | Cards and elevated dark panels |
| Warm White | `#F5F7FA` | Primary light background |
| Paper | `#FFFFFF` | Content surfaces |
| Muted Gold | `#D6B36A` | Small accents, highlights, and selected markers |
| Cool Gray | `#667085` | Secondary text on light surfaces |
| Border Gray | `#D9DEE7` | Dividers and subtle boundaries |
| Link Blue | `#356AE6` | Links and primary interactive states |
| Success | `#237A57` | Positive status only |
| Warning | `#A76516` | Caution and review states |
| Danger | `#B42318` | Errors and security-critical states |

Color is a semantic system, not decoration. Components must use named design tokens rather than scattered, one-off values. Verify contrast for every text and interactive combination before release.

### Typography

Typography must prioritize readability across Latin, Persian, Arabic, and Simplified Chinese scripts.

- Use a highly legible sans-serif family for interface text and body copy.
- Use a restrained display treatment for the main project title and major page headings.
- Use tabular numerals for statistics, dates, and financial figures where alignment matters.
- Use a dedicated monospace family for code, identifiers, and technical values.
- Use script-appropriate font fallbacks. Never force a Latin typeface onto Persian, Arabic, or Chinese text if it damages shaping or readability.

Suggested implementation:
- Latin: Inter or a comparable open, well-supported sans-serif.
- Persian and Arabic: Vazirmatn or a comparable font with complete shaping support.
- Simplified Chinese: Noto Sans SC or a comparable CJK family.
- Code: JetBrains Mono or a comparable monospace family.

Fonts should be self-hosted only when licensing permits and performance remains acceptable. Otherwise use reliable system fallbacks. Do not load unnecessary font weights.

### Layout and spacing

- Use a consistent spacing scale based on 4 px increments.
- Establish a readable content width for long-form material.
- Keep navigation and page controls visually distinct from editorial content.
- Use generous whitespace to separate concepts, not to inflate page length.
- Align cards, headings, metadata, and content edges to a shared grid.
- On small screens, prioritize content and navigation over decorative elements.

Avoid excessive rounded corners, heavy shadows, glass effects, and nested cards. Borders and subtle surface differences are usually sufficient.

### Shape and iconography

Use a consistent icon family with a restrained stroke weight. Icons must have clear meaning and must not be the only carrier of information.

Prefer simple geometric forms, line diagrams, institutional marks used with permission, and data visualizations. Do not reproduce third-party logos in a way that implies endorsement or partnership.

## 5. Logo and project mark

The project name **Awesome Banking** is the primary wordmark.

A standalone mark may be developed from a simple geometric motif associated with connected financial systems, knowledge architecture, or institutional networks. It must remain legible at small sizes and work in monochrome.

Requirements:
- Provide light, dark, and single-color variants.
- Preserve clear space around the mark.
- Do not stretch, rotate, add effects to, or alter the proportions of the mark.
- Do not place the mark on visually busy backgrounds.
- Do not incorporate currency symbols, banknotes, coins, or national flags as the central mark.
- Do not imply affiliation with any bank, regulator, university, company, or public institution.

Until a final logo is approved, use a typographic wordmark rather than an improvised symbol.

## 6. Information architecture and interface patterns

The interface should make a large body of material feel navigable rather than overwhelming.

### Global navigation
Keep primary navigation short and stable. It should provide access to the main knowledge areas, search, language selection, and project information.

### Resource listings
Each resource entry should expose enough information to support evaluation:
- Resource title.
- Publisher, institution, or author.
- Resource type.
- Relevant topic or category.
- Language.
- Jurisdiction or geographic scope, when applicable.
- Publication or last-updated date, when known.
- Access link.
- A concise editorial note explaining its relevance.

Do not invent ratings, endorsements, or quality scores. Clearly distinguish official primary sources from commentary, commercial material, and community contributions.

### Cards
Use cards only when they improve scanning or comparison. Keep card anatomy consistent and avoid turning every paragraph into a card.

### Search and filters
Search should be prominent and usable with a keyboard. Filters should use clear labels and expose active selections. Empty states should explain how to broaden a search.

### Tables and data
Tables must have descriptive headers, readable labels, and responsive behavior. Do not encode meaning through color alone. Cite the source and date for time-sensitive data.

### Diagrams
Use diagrams to explain relationships, flows, architectures, and processes. Include a text explanation or accessible equivalent.

## 7. Multilingual design

English is the canonical editorial language. Persian, Arabic, and Simplified Chinese editions should preserve the meaning, structure, and metadata of the English source.

- Support correct right-to-left layout for Persian and Arabic.
- Set language and text direction at the document or component level.
- Do not reverse numbers, dates, URLs, code, or Latin technical identifiers incorrectly.
- Keep navigation, terminology, and category names consistent across languages.
- Allow translated text to expand without breaking layouts.
- Use locale-appropriate punctuation, date formats, and typography.
- Do not machine-publish unreviewed translations as authoritative content.

Where a translation is incomplete, label it clearly rather than presenting it as equivalent to the canonical edition.

## 8. Accessibility and interaction

Accessibility is a baseline requirement, not a visual enhancement.

- Maintain WCAG 2.2 AA contrast targets for text and interface components.
- Provide visible keyboard focus.
- Ensure all functionality is keyboard accessible.
- Use semantic headings and landmarks in logical order.
- Give informative images meaningful alternative text; mark purely decorative images accordingly.
- Label form controls and communicate validation errors in text.
- Respect reduced-motion preferences.
- Do not use color as the sole way to communicate status.
- Ensure controls have practical touch targets.
- Test layouts at narrow widths and with browser zoom.

Animations should be brief, purposeful, and non-essential to understanding or operating the site.

## 9. Imagery and data visualization

Use original diagrams, properly licensed illustrations, and charts that explain a specific point.

Charts must:
- State what is measured and the relevant unit.
- Identify the source and date.
- Use honest scales and disclose material limitations.
- Remain understandable without relying on color alone.
- Provide labels or a text summary where practical.

Avoid decorative charts, fabricated metrics, misleading axes, and screenshots of data when the underlying information can be presented accessibly.

## 10. Repository and website presentation

The GitHub repository and the website are two expressions of the same project.

### GitHub
- Keep the README focused on orientation, navigation, project scope, and contribution entry points.
- Use a restrained repository social-preview image with the wordmark and concise descriptor.
- Keep badges limited to meaningful, automatically maintained project status.
- Prefer readable Markdown and predictable heading structure.
- Avoid decorative banners that make the repository harder to scan.

### Website
- Use a responsive, content-first layout.
- Support dark and light themes only when both can be maintained to the same quality.
- Keep page titles, metadata, canonical URLs, and language alternates consistent.
- Make search and category navigation available without requiring an account.
- Optimize for fast loading and progressive enhancement.

## 11. Governance of the design system

The design system should evolve through documented changes rather than ad hoc overrides.

A change to core colors, typography, navigation, logo usage, or shared components should:
1. Explain the problem being solved.
2. Identify affected pages, languages, and components.
3. Include before-and-after evidence where visual behavior changes.
4. Be checked for accessibility and responsive behavior.
5. Update the relevant design tokens or documentation.
6. Be reviewed before becoming the new project standard.

Small content-level improvements do not require a design-system change.

## 12. Implementation principles

The initial website should favor maintainability, performance, and low operating cost.

- Prefer static generation for public reference content.
- Keep content separate from presentation.
- Use reusable components and centralized design tokens.
- Minimize client-side JavaScript.
- Avoid introducing a database or server unless a demonstrated requirement justifies it.
- Pin and review dependencies.
- Keep build and deployment steps reproducible.
- Do not commit credentials, private keys, access tokens, or other secrets.

The design system must remain portable. Avoid coupling the brand identity to a single framework or hosting provider.

## 13. Brand review checklist

Before publishing a new page, graphic, or major interface change, confirm:

- Does it communicate credibility and clarity?
- Is the hierarchy obvious without decorative effects?
- Are colors and typography consistent with the system?
- Is the content readable on mobile and desktop?
- Does it work in English, Persian, Arabic, and Simplified Chinese where translated?
- Are right-to-left layouts correct?
- Are contrast, keyboard access, and focus states acceptable?
- Are images, logos, and data properly sourced and licensed?
- Does the design avoid implying endorsement or institutional affiliation?
- Can the component be reused without introducing unnecessary complexity?

## 14. Scope and status

This document defines the initial visual and editorial direction for Awesome Banking. It is a living standard and may be refined as the website, content model, and contributor community mature.

Changes should preserve the project's central qualities: independence, editorial integrity, accessibility, international reach, and long-term maintainability.
