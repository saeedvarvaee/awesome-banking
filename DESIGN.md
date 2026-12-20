# Awesome Banking — DESIGN.md

Version: 1.0
Status: Project-owned design contract
Reference method: informed by the structure of VoltAgent/awesome-design-md and Google Stitch DESIGN.md conventions. This is an original Awesome Banking system, not a reproduction of VoltAgent's visual identity.

## 1. Visual theme and atmosphere

Design an institutional-grade global banking knowledge platform. The visual language combines the editorial discipline of a financial research terminal, the clarity of a technical documentation system, and the restraint of a premium enterprise product.

The identity is navy, warm white, and muted gold. Use a dark navy canvas for high-level hero bands and a clean light canvas for dense reading, research, tables, directories, and learning content. Avoid making every page dark. Content density must remain comfortable for long-form financial and technical reading.

The experience should communicate provenance, analytical rigor, global coverage, and technical competence. It must not look like a crypto landing page, generic AI startup, or decorative dashboard.

## 2. Color palette and semantic roles

| Token | Value | Role |
|---|---|---|
| Brand navy 950 | #080F1C | Deep hero and footer background |
| Brand navy 900 | #0B1628 | Primary dark surface |
| Brand navy 800 | #14243A | Secondary dark surface |
| Brand navy 700 | #1D3554 | Elevated dark panel |
| Warm canvas | #F5F7FA | Main reading canvas |
| Paper | #FFFFFF | Cards and content surfaces |
| Muted gold | #C9A96B | Brand accent, key markers, restrained highlights |
| Gold soft | #DFC58E | Hover and dark-surface accent |
| Action blue | #2457C5 | Links, focus, primary interactive actions |
| Text primary | #0B1220 | Main text |
| Text secondary | #475467 | Supporting text |
| Text muted | #667085 | Metadata and captions |
| Border subtle | #D9DEE7 | Default separators |
| Success | #237A57 | Verified/success states |
| Warning | #A76516 | Caution and pending states |
| Danger | #B42318 | Errors and failed states |

Never use gold as the only signal for success, warning, or failure. Preserve WCAG contrast. Do not put small gold text on white.

## 3. Typography

Use system-first stacks to avoid unnecessary remote font requests and render-blocking font downloads.

- Latin: Inter, Segoe UI, Noto Sans, Arial, sans-serif.
- Persian/Arabic: Vazirmatn, Noto Sans Arabic, Tahoma, sans-serif.
- Simplified Chinese: Noto Sans SC, Microsoft YaHei, sans-serif.
- Hindi: Noto Sans Devanagari, Nirmala UI, sans-serif.
- Code: JetBrains Mono, SFMono-Regular, Consolas, monospace.

Use a readable hierarchy: display 48–76px desktop / 32–44px mobile; H1 36–56px; H2 28–40px; H3 20–26px; body 16–18px with 1.6–1.8 line height; metadata 12–14px. Keep paragraphs around 65–75 characters per line where possible. Avoid tightly tracked headings in RTL scripts and CJK.

## 4. Component styling

### Navigation
- Header height 64–76px depending on breakpoint.
- Use a dark glass-like header only on the homepage hero; interior reading pages use a clear, high-contrast surface.
- Desktop navigation must not overflow or wrap unpredictably.
- Mobile navigation must expose a visible, keyboard-operable summary control with a minimum 44px target.
- Language selector must preserve the current route suffix when a translation exists and provide a safe locale-home fallback otherwise.
- Brand link's accessible name must include its visible text.

### Buttons
- Primary: muted gold on deep navy for hero CTAs, or action blue on light surfaces.
- Secondary: transparent with a visible border.
- Minimum target size 44px; visible keyboard focus; clear hover, active, and disabled states.
- Do not use pill buttons everywhere. Use 6–10px radius.

### Cards
- White or translucent white surfaces on light canvas.
- 1px subtle border, 12–20px radius, restrained shadow.
- Hover elevation must not be required to discover content.
- Avoid excessive blur, glow, nested borders, or animations.

### Research tables and data
- Prioritize alignment, units, source, period, and definitions.
- Use tabular numerals for quantities.
- Tables must have semantic headers, caption/context, and a mobile overflow strategy.
- Distinguish observed data, estimates, forecasts, and editorial interpretation.

### Code and technical content
- Use monospace only for code, identifiers, API paths, and machine-readable values.
- Code blocks need horizontal scrolling and copy affordances where implemented.
- Never imply a code sample is executable unless its runtime and dependencies are available.

## 5. Layout and spacing

Use the existing four-pixel spacing scale. Standard page content max-width is 1160–1200px. Use logical CSS properties for RTL. Prefer 2–3 column grids on desktop, 2 columns on tablet where legible, and 1 column on narrow mobile. Maintain generous section separation but keep information-dense reference pages compact.

## 6. Depth and elevation

Use depth sparingly:
- Level 0: flat page bands.
- Level 1: subtle border for cards and controls.
- Level 2: restrained card shadow or slight hover elevation.
- Level 3: modal/dialog shadow with clear focus management.

No perpetual floating animation. Decorative SVGs must be aria-hidden and must not delay the primary content.

## 7. Do and don't

Do:
- Preserve the existing Awesome Banking navy/gold identity.
- Use semantic HTML and visible focus.
- Keep source provenance, last-reviewed dates, and confidence labels close to research content.
- Keep all seven locales functionally equivalent.
- Test RTL, LTR, CJK, and Devanagari line wrapping.
- Use responsive images with intrinsic dimensions.
- Respect prefers-reduced-motion.

Don't:
- Copy another brand's logo, exact page composition, proprietary copy, or distinctive visual identity.
- Add remote font dependencies solely for visual polish.
- use color alone to convey status.
- hide primary navigation or core information behind hover-only behavior.
- add large client-side libraries for static presentation.
- claim a route, dataset, runtime, or integration is live unless verified.

## 8. Responsive and accessibility behavior

Breakpoints: 560px mobile, 760px large mobile, 980px tablet/navigation collapse, 1100px compact desktop. Ensure 320px minimum viewport without horizontal page overflow. Keep controls at least 44px where practical. Respect safe-area insets. Use semantic landmarks, one clear H1, ordered headings, descriptive links, accessible names that contain visible labels, and adequate contrast. Validate with axe and real browser keyboard checks.

## 9. Agent implementation guide

Before changing a page:
1. Read this file and inspect the existing component, tokens, and page-specific styles.
2. Preserve route structure, content provenance, locale behavior, and existing functionality.
3. Prefer shared components and semantic tokens over duplicated page-specific CSS.
4. Do not bulk-rewrite translations or source datasets as part of a visual change.
5. Run formatting/type checks, Astro build, data and link checks, unit tests, and full-route browser QA.
6. Review desktop and mobile screenshots in all seven locales, including Persian/Arabic RTL and Chinese/Hindi typography.
7. Report verified results separately from pending or environment-dependent checks.

Quick prompt: "Improve the requested Awesome Banking page using the project-owned DESIGN.md. Preserve the navy/warm-white/muted-gold identity, financial research credibility, accessibility, RTL/LTR parity, and existing route/data contracts. Do not imitate VoltAgent's brand. Validate the actual build and browser behavior."
