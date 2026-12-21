# Awesome Banking Design System — DS-01 Foundations

Status: additive foundation layer
Scope: design tokens and their contract only
Activation: intentionally deferred to DS-02

## Non-regression contract

DS-01 adds namespaced `--ab-ds-*` custom properties. It does not import GlassKit or add runtime dependencies; change existing selectors, element styles, templates, navigation, breakpoints, content, images or routes; load remote fonts/assets; change the light reading canvas; or enable a global dark theme.

`src/styles/foundations-v2.css` is deliberately not imported by `global.css`. It has no application effect until a later phase explicitly activates it.

## Source of truth

`DESIGN.md` and `src/styles/tokens.css` remain authoritative for current visual behavior. This namespace is an additive extension contract, not a replacement for existing tokens.

## Token groups

- Navy, muted gold and action-blue brand primitives.
- Semantic canvas, surface, text, border, link and focus roles.
- Opt-in light/dark glass materials, edge treatments, blur and elevation.
- System-first Latin, RTL, CJK, Devanagari and monospace font stacks.
- Four-pixel spacing rhythm, geometry, shadows and restrained motion.
- Content/reading widths, 44px touch target and existing responsive breakpoints.
- Eight domain accent families. Canonical domain-to-accent mapping remains owned by the domain registry.

## Integration rules for DS-02+

1. Do not bulk-replace existing `--color-*`, `--font-*`, `--space-*` or `--ab-*` tokens.
2. Prefer component-level aliases to the new namespace after compatibility review.
3. Keep research surfaces light with dark text. Never place dark text on dark glass.
4. Glass is a surface treatment, not a substitute for contrast, hierarchy or semantic structure.
5. Preserve image intrinsic dimensions, `width`/`height`, `srcset` and `sizes`.
6. Do not change navigation DOM, breakpoints or menu interaction in DS-01.
7. Use logical CSS properties for RTL.
8. Avoid blur on large scrolling surfaces and provide opaque fallbacks.
9. Avoid perpetual animation and respect `prefers-reduced-motion`.
10. Keep CSS dependency-free and locally hosted.

## Validation required before activation

- Run repository style checks, CSS parsing, Astro checks and production build.
- Confirm this file remains unimported during DS-01.
- Compare computed typography, colors, spacing and layout before/after; they must remain unchanged.
- Verify representative routes at 320, 375, 768, 980, 1024 and 1440px.
- Verify all seven locales, RTL/LTR, CJK and Devanagari line wrapping.
- Confirm no new network requests, fonts, images or JavaScript.
