# Shared Astro component architecture

## Purpose

This document records the first reusable presentation primitives extracted from repeated page structures. The components are intentionally server-rendered Astro components and add no client-side JavaScript or runtime dependencies.

## Components

- `PageHero.astro`: semantic page-level heading, introduction, optional back link, optional status metadata, and optional definition-list metrics. It supports restrained navy and gradient treatments without coupling content to a page-specific stylesheet.
- `SectionHeading.astro`: consistent section eyebrow, heading, optional description, and stable heading ID.

## Initial adoption

- Institutional Institute landing page
- Specialist Banking landing page
- Global Banking Directory landing page
- Institute framework section
- Country comparison data section

## Contracts

1. A page has one primary `h1`; PageHero owns that heading.
2. Metrics are expressed as a definition list, with labels in `dt` and values in `dd`.
3. Optional links and metadata are omitted rather than rendered as empty placeholders.
4. Components remain Astro-first. They do not hydrate or ship browser JavaScript.
5. The components use existing CSS variables with safe fallbacks and preserve each page's existing content and locale strings.
6. Visual behavior must remain responsive, RTL-compatible, and respectful of reduced-motion preferences.

## Scope boundary

This is the first component extraction, not a claim that every page has been migrated. Page-specific cards, filters, charts, and complex research visualizations remain owned by their current components until a separate audit justifies further extraction.
