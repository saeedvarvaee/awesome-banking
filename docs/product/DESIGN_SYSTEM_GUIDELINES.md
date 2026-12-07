# Design System Guidelines

**Status:** Product-level guidance based on the existing visual system  
**Review date:** 2026-12-07  
**Implementation:** Existing Astro components and CSS tokens

## Design intent

The interface should feel editorial, calm, research-oriented and trustworthy. Visual hierarchy should make dense banking information easier to scan without turning the platform into a promotional landing page.

## Preserve before changing

Use the existing design tokens, typography, spacing, layout widths, header, cards and responsive styles as the starting point. Do not introduce a second design system or a new component library for isolated page improvements.

## Component rules

- Use semantic HTML before custom interaction.
- Use anchors for navigation and buttons for actions.
- Keep cards concise: title, user value, one clear action.
- Do not use color alone to communicate status.
- Ensure visible keyboard focus.
- Keep text measure readable on long pages.
- Tables should remain understandable on narrow screens and keyboard-scrollable when necessary.
- Use image dimensions/aspect ratios where known to avoid layout shift.
- Avoid decorative animation; honor `prefers-reduced-motion`.

## Responsive behavior

The new Knowledge Hub audience cards use five columns only on wide screens, three on medium screens, two on small screens and one on very narrow screens. Content order remains identical at every breakpoint. No information is hidden to fit the viewport.

## Localization and direction

- Use the existing locale registry.
- Preserve RTL for Persian and Arabic.
- Avoid hard-coded left/right alignment when logical CSS properties work.
- Test long labels and translated strings for wrapping.
- Keep locale links on equivalent routes only.

## Accessibility target

Target WCAG 2.2 AA as an engineering goal, not a certification claim. Validate heading order, landmark structure, contrast, keyboard focus, touch targets, link purpose, zoom/reflow and screen-reader behavior. Automated axe checks are necessary but not sufficient.

## Performance

Prefer static rendering, CSS over JavaScript for layout, no new runtime packages and no third-party calls for core navigation. New content must not delay the primary page content.
