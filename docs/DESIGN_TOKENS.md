# Design Tokens

**Status:** Initial implementation specification  
**Applies to:** Awesome Banking website, repository graphics, documentation, and future digital publications  
**Canonical language:** English  
**Related standard:** [Brand Guidelines](./BRAND_GUIDELINES.md)

---

## 1. Purpose

This document defines the design-token layer for Awesome Banking. It translates the project's visual direction into named, reusable values that can be implemented consistently across pages, components, and supported languages.

The design direction is **Financial Intelligence × Editorial Design × Modern Technology**. The system should feel credible and precise without becoming austere, and contemporary without depending on short-lived visual effects.

Design tokens are the shared interface between design decisions and implementation. A component should refer to a token that describes the role of a value, rather than repeat an isolated color, spacing value, or shadow.

This specification is intentionally framework-independent. Astro and Tailwind CSS are the planned implementation stack, but the token names and meanings must remain portable.

### 1.1 Normative language

The words **MUST**, **MUST NOT**, **SHOULD**, **SHOULD NOT**, and **MAY** express implementation requirements:

- **MUST / MUST NOT**: required for conformance.
- **SHOULD / SHOULD NOT**: expected in normal circumstances; deviations need a clear reason.
- **MAY**: optional.

### 1.2 Design principles

1. **Semantic before cosmetic.** Name tokens by purpose, not by the component or color currently using them.
2. **One source of truth.** Shared values are defined centrally and reused.
3. **Accessible by construction.** Color, type, focus, motion, and sizing decisions must support the accessibility standard.
4. **Content first.** Visual treatment must not obstruct reading, comparison, or navigation.
5. **International by default.** Tokens and component rules must work with LTR and RTL scripts and with different text expansion patterns.
6. **Progressive complexity.** Introduce a new token only when a real design need exists.
7. **Portable implementation.** Avoid coupling the system to one CSS framework or component library.

---

## 2. Token architecture

Tokens are organized into three layers. The separation prevents raw values from spreading through the codebase and makes theme changes predictable.

### 2.1 Primitive tokens

Primitive tokens are the raw building blocks. They describe a value without prescribing where it is used.

Examples:

- `color.navy.950`
- `space.4`
- `font.size.16`
- `radius.2`

Primitive tokens MUST NOT be referenced directly by ordinary page or component styles unless the primitive itself is the intended public contract of a low-level utility.

### 2.2 Semantic tokens

Semantic tokens describe the role a value plays in the interface.

Examples:

- `color.surface.canvas`
- `color.text.primary`
- `color.border.subtle`
- `space.content.gap`
- `type.body.family`

Semantic tokens are the normal interface for page and component styling. Theme changes should primarily be implemented by remapping semantic tokens.

### 2.3 Component tokens

Component tokens describe a deliberate component-level decision.

Examples:

- `button.primary.background`
- `card.border.radius`
- `navigation.item.gap`

Create component tokens only when a component has a meaningful requirement that cannot be expressed cleanly with existing semantic tokens. Do not create a token for every CSS declaration.

### 2.4 Naming convention

Use lowercase, dot-separated names in design documentation and kebab-case CSS custom properties in implementation.

| Layer | Token name | CSS custom property |
|---|---|---|
| Primitive | `color.navy.950` | `--primitive-color-navy-950` |
| Semantic | `color.text.primary` | `--color-text-primary` |
| Component | `button.primary.background` | `--button-primary-background` |

Names MUST communicate role and hierarchy. Avoid names tied to a temporary page, person, or campaign.

---

## 3. Color system

### 3.1 Brand palette

The following values are inherited from the approved Brand Guidelines and form the initial primitive palette.

| Token | Value | Intended role |
|---|---|---|
| Ink Navy | `#0B1220` | Deep structural navy |
| Deep Slate | `#111C2E` | Secondary dark surface |
| Panel Slate | `#182538` | Elevated dark panel |
| Warm White | `#F5F7FA` | Main light canvas |
| Paper | `#FFFFFF` | Clean content surface |
| Muted Gold | `#D6B36A` | Restrained brand accent |
| Cool Gray | `#667085` | Secondary neutral |
| Border Gray | `#D9DEE7` | Light-theme boundary |
| Link Blue | `#356AE6` | Link and interactive accent |
| Success | `#237A57` | Positive status |
| Warning | `#A76516` | Caution status |
| Danger | `#B42318` | Error status |

These values are brand primitives, not a guarantee that every pair is accessible. A color MUST NOT be used for text, icons, focus indicators, or control boundaries until the actual foreground/background combination has been checked against the applicable WCAG 2.2 AA criterion.

### 3.2 Primitive CSS values

The initial primitive layer can be represented as follows:

```css
:root {
  color-scheme: light;

  /* Brand primitives */
  --primitive-color-ink-navy: #0B1220;
  --primitive-color-deep-slate: #111C2E;
  --primitive-color-panel-slate: #182538;
  --primitive-color-warm-white: #F5F7FA;
  --primitive-color-paper: #FFFFFF;
  --primitive-color-muted-gold: #D6B36A;
  --primitive-color-cool-gray: #667085;
  --primitive-color-border-gray: #D9DEE7;
  --primitive-color-link-blue: #356AE6;

  /* Status primitives */
  --primitive-color-success: #237A57;
  --primitive-color-warning: #A76516;
  --primitive-color-danger: #B42318;
}
```

If additional shades are needed, they MUST be introduced deliberately, named consistently, and documented with their intended role. Do not create arbitrary shades in component styles.

### 3.3 Semantic color roles

Components MUST consume semantic roles rather than brand primitives.

| Semantic role | Light theme intent | Dark theme intent |
|---|---|---|
| `color.surface.canvas` | Warm White | Ink Navy |
| `color.surface.primary` | Paper | Deep Slate |
| `color.surface.secondary` | Warm White or a tested neutral | Panel Slate |
| `color.surface.elevated` | Paper | Panel Slate |
| `color.text.primary` | Ink Navy | Warm White |
| `color.text.secondary` | Tested dark neutral | Tested light neutral |
| `color.text.muted` | Tested muted neutral | Tested muted neutral |
| `color.text.inverse` | Warm White | Ink Navy |
| `color.border.default` | Border Gray | Tested dark border |
| `color.border.strong` | Tested stronger neutral | Tested lighter border |
| `color.action.primary` | Accessible blue or tested dark brand tone | Accessible blue or tested light tone |
| `color.action.accent` | Muted Gold for non-text accents | Muted Gold for non-text accents |
| `color.status.success` | Accessible success tone | Accessible success tone |
| `color.status.warning` | Accessible warning tone | Accessible warning tone |
| `color.status.danger` | Accessible danger tone | Accessible danger tone |

The table defines roles, not permission to use the same raw value in every context. For example, the brand gold may work as a decorative marker but fail as small text on a light surface.

### 3.4 Light and dark themes

Light theme is the initial default. Dark theme MAY be enabled once its full set of text, border, status, focus, chart, and component combinations has been tested.

Theme selection MUST support:

1. A user-selected preference, when a theme control is provided.
2. The operating-system preference when the user has not selected a theme.
3. A stable default when neither preference is available.

A user choice MUST take precedence over the operating-system setting. Theme switching MUST NOT change content, route, or reading position.

Example semantic mapping:

```css
:root,
[data-theme="light"] {
  color-scheme: light;

  --color-surface-canvas: var(--primitive-color-warm-white);
  --color-surface-primary: var(--primitive-color-paper);
  --color-surface-secondary: var(--primitive-color-warm-white);
  --color-surface-elevated: var(--primitive-color-paper);

  --color-text-primary: var(--primitive-color-ink-navy);
  --color-text-inverse: var(--primitive-color-paper);

  --color-border-default: var(--primitive-color-border-gray);
  --color-action-accent: var(--primitive-color-muted-gold);

  /* Confirm these pairings with measured contrast before release. */
  --color-text-secondary: #475467;
  --color-text-muted: #475467;
  --color-action-primary: #2457C5;
  --color-focus-ring: #2457C5;
}

[data-theme="dark"] {
  color-scheme: dark;

  --color-surface-canvas: var(--primitive-color-ink-navy);
  --color-surface-primary: var(--primitive-color-deep-slate);
  --color-surface-secondary: var(--primitive-color-panel-slate);
  --color-surface-elevated: var(--primitive-color-panel-slate);

  --color-text-primary: var(--primitive-color-warm-white);
  --color-text-inverse: var(--primitive-color-ink-navy);

  /* Dark-theme neutral and interactive values require contrast validation. */
  --color-text-secondary: #C4CBD6;
  --color-text-muted: #AAB4C3;
  --color-border-default: #344256;
  --color-action-primary: #8FB0FF;
  --color-action-accent: #D6B36A;
  --color-focus-ring: #A9C2FF;
}
```

The example values are implementation starting points. They MUST be verified with a contrast checker against every surface on which they appear. A theme is not ready merely because the background and text colors have been swapped.

### 3.5 Color usage rules

- Do not use color as the only indicator of status, category, or selection.
- Links in body copy MUST be distinguishable without relying only on hue. Underlining is the default.
- Gold SHOULD be reserved for small accents, selected markers, and restrained emphasis.
- Status colors MUST be accompanied by text or an accessible label.
- Disabled controls MUST remain perceivable and understandable.
- Charts MUST use labels, patterns, line styles, or direct annotations in addition to color.
- Brand and partner logos MUST retain their permitted colors and proportions.

---

## 4. Typography

### 4.1 Font families

Typography must support Latin, Persian, Arabic, and Simplified Chinese without breaking shaping, punctuation, or line wrapping.

Recommended family stacks:

```css
:root {
  --font-family-latin:
    "Inter", "Segoe UI", Arial, sans-serif;

  --font-family-rtl:
    "Vazirmatn", "Noto Sans Arabic", Tahoma, sans-serif;

  --font-family-cjk:
    "Noto Sans SC", "Microsoft YaHei", sans-serif;

  --font-family-mono:
    "JetBrains Mono", "SFMono-Regular", Consolas, monospace;
}
```

The active font stack SHOULD be selected by locale or content language. A single fallback stack MUST NOT be assumed to render all scripts equally well.

Fonts MAY be self-hosted when licensing permits. Only required weights and character subsets SHOULD be loaded. Font loading must not block meaningful content from rendering.

### 4.2 Type roles

| Role | Token | Initial size | Typical line height |
|---|---|---:|---:|
| Display | `type.size.display` | 3rem | 1.1 |
| H1 | `type.size.h1` | 2.5rem | 1.2 |
| H2 | `type.size.h2` | 2rem | 1.25 |
| H3 | `type.size.h3` | 1.5rem | 1.3 |
| H4 | `type.size.h4` | 1.25rem | 1.4 |
| Lead | `type.size.lead` | 1.125rem | 1.65 |
| Body | `type.size.body` | 1rem | 1.65 |
| Small | `type.size.small` | 0.875rem | 1.5 |
| Caption | `type.size.caption` | 0.75rem | 1.45 |
| Code | `type.size.code` | 0.875rem | 1.55 |

These are starting values, not rigid constraints. Long-form reading should prioritize comfortable line length and line height over fitting more text above the fold.

### 4.3 CSS typography tokens

```css
:root {
  --type-size-display: 3rem;
  --type-size-h1: 2.5rem;
  --type-size-h2: 2rem;
  --type-size-h3: 1.5rem;
  --type-size-h4: 1.25rem;
  --type-size-lead: 1.125rem;
  --type-size-body: 1rem;
  --type-size-small: 0.875rem;
  --type-size-caption: 0.75rem;
  --type-size-code: 0.875rem;

  --type-line-tight: 1.2;
  --type-line-heading: 1.3;
  --type-line-body: 1.65;
  --type-line-compact: 1.45;

  --type-weight-regular: 400;
  --type-weight-medium: 500;
  --type-weight-semibold: 600;
  --type-weight-bold: 700;

  --type-measure-reading: 70ch;
  --type-measure-wide: 90ch;
}
```

### 4.4 Editorial rules

- Body text SHOULD use a measure of approximately 60–75 characters per line in Latin text, adjusted for script and font metrics.
- Paragraph line height SHOULD generally fall between 1.5 and 1.75.
- Heading levels MUST reflect document structure, not visual size.
- Do not skip heading levels solely to obtain a particular font size.
- Use bold weight for hierarchy, not for entire paragraphs.
- Use tabular numerals for aligned figures, rates, dates, and tables where supported.
- Avoid justified body text when it creates uneven word spacing.
- Do not use letter spacing intended for Latin headings on Persian or Arabic scripts.
- Long titles and translated strings MUST be allowed to wrap naturally.

### 4.5 Responsive type

Use fluid sizing only where it improves the reading hierarchy. Avoid aggressive scaling that makes headings too small on mobile or excessively large on wide screens.

Example:

```css
.page-title {
  font-size: clamp(2rem, 1.4rem + 2.2vw, 3rem);
  line-height: var(--type-line-tight);
}
```

Text MUST remain usable at browser zoom and with user text-size preferences.

---

## 5. Spacing and sizing

### 5.1 Base scale

Use a 4 px base scale. The scale below is the preferred vocabulary, not a requirement to use every step on every page.

| Token | Value | Typical use |
|---|---:|---|
| `space.0` | 0 | Reset |
| `space.1` | 4px | Tight icon/text gap |
| `space.2` | 8px | Compact control spacing |
| `space.3` | 12px | Small component padding |
| `space.4` | 16px | Standard component spacing |
| `space.5` | 20px | Medium grouping |
| `space.6` | 24px | Section and card spacing |
| `space.8` | 32px | Large component spacing |
| `space.10` | 40px | Section separation |
| `space.12` | 48px | Major section spacing |
| `space.16` | 64px | Page-level separation |
| `space.20` | 80px | Large editorial spacing |
| `space.24` | 96px | Hero or major page rhythm |

CSS implementation:

```css
:root {
  --space-0: 0;
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.25rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-10: 2.5rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-20: 5rem;
  --space-24: 6rem;
}
```

Use logical properties such as `margin-inline`, `padding-inline`, `inset-inline-start`, and `border-inline-start` so spacing works in both LTR and RTL layouts.

### 5.2 Layout widths

| Token | Initial value | Use |
|---|---:|---|
| `layout.content-reading` | 70ch | Long-form reading |
| `layout.content-standard` | 72rem | Main page content |
| `layout.content-wide` | 80rem | Dense reference pages |
| `layout.content-full` | 90rem | Data-heavy or broad layouts |
| `layout.sidebar` | 17rem | Optional desktop navigation |
| `layout.header-height` | 4.5rem | Desktop header starting point |

The main content width MUST be tested with actual resource titles, tables, translated labels, and long-form text. Do not force a sidebar on narrow viewports.

### 5.3 Breakpoints

The initial responsive breakpoints align with the familiar Tailwind defaults:

| Token | Width | Design intent |
|---|---:|---|
| `breakpoint.sm` | 640px | Larger phones and compact layouts |
| `breakpoint.md` | 768px | Tablet and expanded navigation |
| `breakpoint.lg` | 1024px | Desktop layout |
| `breakpoint.xl` | 1280px | Wide desktop content |
| `breakpoint.2xl` | 1536px | Large displays |

Breakpoints MUST be selected based on where the content needs to change, not on a specific device model. The site MUST remain usable below 320 CSS pixels where the content type permits, without two-dimensional scrolling except for content that inherently requires it, such as a complex data table.

---

## 6. Shape, borders, and elevation

### 6.1 Radius

The visual language is restrained. Prefer modest radii and consistent geometry.

```css
:root {
  --radius-none: 0;
  --radius-sm: 0.25rem;
  --radius-md: 0.375rem;
  --radius-lg: 0.5rem;
  --radius-xl: 0.75rem;
  --radius-pill: 999px;
}
```

Use pill shapes only for compact tags or status labels where the shape improves recognition. Avoid turning all cards and buttons into pills.

### 6.2 Borders

```css
:root {
  --border-width-hairline: 1px;
  --border-width-strong: 2px;
  --border-style-default: solid;
}
```

Borders should establish grouping and boundaries without creating visual noise. Do not rely on a subtle border as the only visible focus indicator.

### 6.3 Shadows

Shadows are optional and should be used sparingly. Prefer surface contrast and borders for most component separation.

```css
:root {
  --shadow-sm: 0 1px 2px rgb(11 18 32 / 0.06);
  --shadow-md: 0 4px 12px rgb(11 18 32 / 0.08);
  --shadow-lg: 0 12px 28px rgb(11 18 32 / 0.12);
}
```

Shadow values MUST be reviewed in both themes. Do not use shadows to simulate a glass effect or to compensate for unclear hierarchy.

---

## 7. Motion and interaction timing

Motion should clarify a state change or spatial relationship. It must not be required to understand content or complete an action.

```css
:root {
  --motion-duration-fast: 120ms;
  --motion-duration-standard: 180ms;
  --motion-duration-slow: 240ms;

  --motion-easing-standard: cubic-bezier(0.2, 0, 0, 1);
  --motion-easing-emphasized: cubic-bezier(0.2, 0, 0, 1);
}
```

Rules:

- Prefer short transitions for hover, focus, and pressed states.
- Avoid parallax, autoplay motion, large entrance sequences, and decorative looping animation.
- Do not animate layout in a way that causes content to jump unexpectedly.
- Provide a reduced-motion mode.
- Essential state changes MUST remain perceivable when motion is disabled.

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

The reduced-motion implementation must be tested with actual components. Do not hide information or remove feedback when animation is disabled.

---

## 8. Focus, controls, and touch targets

### 8.1 Focus tokens

```css
:root {
  --focus-ring-width: 3px;
  --focus-ring-offset: 2px;
  --focus-ring-style: solid;
}
```

Every interactive control MUST have a clearly visible focus state. Focus indicators must contrast with adjacent colors and must not be clipped by containers.

Example:

```css
:where(a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])):focus-visible {
  outline: var(--focus-ring-width) var(--focus-ring-style) var(--color-focus-ring);
  outline-offset: var(--focus-ring-offset);
}
```

Do not remove the browser outline without providing a tested replacement.

### 8.2 Control sizing

Controls should be comfortable to operate by mouse, touch, keyboard, and assistive technology.

- Aim for at least 44 by 44 CSS pixels for primary touch targets.
- Where WCAG 2.2 minimum target-size exceptions apply, document the reason and preserve adequate spacing.
- Inputs MUST have visible labels.
- Placeholder text MUST NOT replace a label.
- Error states MUST include a textual explanation and programmatic association with the relevant field.

### 8.3 Component token examples

```css
:root {
  /* Buttons */
  --button-min-height: 2.75rem;
  --button-padding-inline: var(--space-4);
  --button-padding-block: var(--space-2);
  --button-radius: var(--radius-md);
  --button-font-weight: var(--type-weight-semibold);

  /* Cards */
  --card-padding: var(--space-6);
  --card-radius: var(--radius-lg);
  --card-border-width: var(--border-width-hairline);

  /* Form fields */
  --field-min-height: 2.75rem;
  --field-padding-inline: var(--space-3);
  --field-radius: var(--radius-md);
  --field-border-width: var(--border-width-hairline);

  /* Navigation */
  --navigation-item-gap: var(--space-2);
  --navigation-padding-inline: var(--space-3);
}
```

These component tokens are starting contracts. Components MAY use fewer tokens where semantic tokens are sufficient.

---

## 9. Layering and overlays

Use a small, documented stacking scale. Avoid arbitrary high `z-index` values.

```css
:root {
  --z-base: 0;
  --z-raised: 10;
  --z-sticky: 20;
  --z-dropdown: 30;
  --z-overlay: 40;
  --z-dialog: 50;
  --z-toast: 60;
}
```

A component MUST use the lowest layer that satisfies its interaction requirements. Overlays and dialogs must also manage focus, escape behavior, background interaction, and screen-reader context according to the accessibility specification.

---

## 10. Directionality and internationalization

The token system supports English, Persian, Arabic, and Simplified Chinese. English is the canonical editorial language.

### 10.1 Direction

- English and Simplified Chinese pages use `dir="ltr"`.
- Persian and Arabic pages use `dir="rtl"`.
- Set `lang` and `dir` correctly on the document root.
- Use CSS logical properties rather than left/right-specific spacing.
- Do not mirror icons whose meaning is not directional.
- Directional icons, such as back and forward, MUST reflect the reading direction.

### 10.2 Mixed-direction content

Banking content frequently combines RTL prose with Latin acronyms, identifiers, URLs, percentages, and numerical values.

Use `<bdi>` for isolated bidirectional text where needed. Use `<code dir="ltr">` for code, API names, and technical identifiers. Do not reverse numbers or punctuation manually.

### 10.3 Translation expansion

Layouts MUST tolerate translated text that is longer or shorter than the English source. Avoid fixed heights for text-bearing cards, buttons, navigation items, and headings. Test the longest known labels in all supported languages.

### 10.4 Locale-aware values

Dates, currencies, percentages, and numbers SHOULD be formatted with locale-aware APIs and explicit locale context. Preserve the source unit and reporting period for financial data. Do not silently convert or localize a value in a way that changes its meaning.

---

## 11. Data visualization tokens

Charts and financial data displays require a separate semantic layer because color meaning must remain stable across chart types and themes.

Suggested roles:

- `chart.series.primary`
- `chart.series.secondary`
- `chart.series.tertiary`
- `chart.series.comparison`
- `chart.reference-line`
- `chart.grid-line`
- `chart.axis-label`
- `chart.annotation`
- `chart.positive`
- `chart.negative`
- `chart.neutral`

Do not assign final series colors until a palette has been tested for contrast, color-vision accessibility, and legibility in both themes. Series MUST also be distinguishable through labels, line patterns, markers, or direct annotations.

Every chart SHOULD state:

- What is measured.
- Unit and scale.
- Time period and geographic scope.
- Source and retrieval or publication date.
- Any material caveat or transformation.

Where practical, provide a data table or concise text summary as an accessible alternative. Never fabricate sample metrics in production content.

---

## 12. CSS implementation contract

### 12.1 Global semantic layer

A central stylesheet SHOULD define primitive values, semantic mappings, and component tokens in a predictable order:

1. Primitive tokens.
2. Semantic tokens for the default theme.
3. Semantic overrides for alternate themes.
4. Component tokens.
5. Component styles.

Example structure:

```text
website/src/styles/
  tokens/
    primitives.css
    semantic.css
    themes.css
    components.css
  global.css
```

This is a suggested structure. The final implementation MAY consolidate files if the project remains small, but the separation of token layers must remain clear.

### 12.2 Usage example

Correct:

```css
.resource-card {
  color: var(--color-text-primary);
  background: var(--color-surface-primary);
  border: var(--border-width-hairline) solid var(--color-border-default);
  border-radius: var(--card-radius);
  padding: var(--card-padding);
}
```

Avoid:

```css
.resource-card {
  color: #0B1220;
  background: #FFFFFF;
  border: 1px solid #D9DEE7;
  border-radius: 8px;
  padding: 24px;
}
```

The second example hard-codes brand decisions into a component and makes themes and global refinements harder to maintain.

### 12.3 Tailwind integration

Tailwind utilities MAY be used for layout and composition, but theme-sensitive colors and shared design decisions SHOULD resolve to the CSS custom properties defined here.

Do not maintain competing values in Tailwind configuration and CSS. If a value is added to the Tailwind theme, it must reference the canonical token or be generated from the same source.

### 12.4 Avoid token misuse

- Do not use a semantic text token for a background.
- Do not use status colors as decorative brand accents.
- Do not use component tokens outside their component contract without a documented reason.
- Do not introduce near-duplicate tokens for a one-off visual adjustment.
- Do not bypass tokens with inline styles for routine presentation.
- Do not use `!important` to resolve token conflicts.

---

## 13. Quality assurance

A token change can affect every page. It must be treated as a system-level change.

Before merging a token or theme change, verify:

### Visual consistency
- The change is documented and has a clear purpose.
- Light and dark themes remain coherent.
- Shared components use the semantic layer.
- No unexplained one-off values have been introduced.
- Long titles, dense tables, and resource metadata still fit.

### Accessibility
- Text contrast meets WCAG 2.2 AA for the actual foreground/background pairing.
- Non-text controls and meaningful graphical boundaries meet applicable non-text contrast requirements.
- Keyboard focus is visible and not obscured.
- Text remains usable at 200% zoom and reflow conditions.
- Reduced-motion preferences are respected.
- Status is not communicated through color alone.

### Internationalization
- LTR and RTL layouts are both reviewed.
- Mixed-direction values remain readable.
- Long translated strings do not clip or overlap.
- Font fallbacks correctly render all supported scripts.

### Technical validation
- The production build succeeds.
- No missing CSS custom properties are introduced.
- Theme switching does not cause a flash of the wrong theme where a preference is implemented.
- No component depends on an undocumented raw value.
- Representative pages are checked at mobile, tablet, and desktop widths.

Automated tools can identify many issues but do not replace manual keyboard, screen-reader, and visual review.

---

## 14. Governance and change control

### 14.1 Adding a token

A proposed token MUST include:

1. The design problem it solves.
2. Its layer: primitive, semantic, or component.
3. Its intended use and prohibited uses, where relevant.
4. Its value in each supported theme, if theme-dependent.
5. Contrast and responsive implications.
6. The components and pages affected.

### 14.2 Changing or removing a token

Before changing or removing an existing token:

- Search for all references.
- Identify affected themes and components.
- Provide a migration path when the token is used broadly.
- Update examples and documentation.
- Run the quality checks in this document.
- Record material changes in the project changelog.

Do not silently change the meaning of an existing semantic token. If its role changes, introduce a replacement and deprecate the old token.

### 14.3 Deprecation

A deprecated token SHOULD remain available for a documented transition period when practical. Mark it clearly in code comments and documentation. Remove it only after references have been migrated.

### 14.4 Review responsibility

Changes to core brand primitives, semantic colors, typography, directionality, and global layout require project maintainer review. Component-level refinements may follow normal contribution review, provided they do not undermine shared standards.

---

## 15. Initial implementation checklist

The first website implementation is ready to use this specification when:

- [ ] Primitive brand colors are centralized.
- [ ] Semantic color roles are defined for the light theme.
- [ ] Dark theme is either fully contrast-tested or intentionally deferred.
- [ ] Typography stacks support Latin, Persian, Arabic, and Simplified Chinese.
- [ ] Type sizes and line heights use shared tokens.
- [ ] Spacing, radii, borders, and shadows use a documented scale.
- [ ] Layout widths and responsive breakpoints are centralized.
- [ ] Focus, motion, and layering tokens are defined.
- [ ] Shared components consume semantic and component tokens.
- [ ] RTL layouts use logical CSS properties.
- [ ] Charts have a documented semantic color strategy.
- [ ] Automated and manual quality checks are included in the release process.

---

## 16. Scope and status

This document establishes the initial design-token contract for Awesome Banking. It does not claim that every example value has already passed contrast testing or that every component has been implemented.

The Brand Guidelines define the identity and editorial principles. This document defines how those principles become reusable implementation values. The Accessibility specification defines the conformance and testing requirements that those values and components must satisfy.

As the website develops, implementation details may be refined. Changes must preserve the system's core requirements: clarity, institutional credibility, accessibility, multilingual support, consistency, and long-term maintainability.


---

## 17. Repository implementation snapshot — 2026-12-09

The first shared token foundation is implemented in `src/styles/tokens.css`. It includes:

- Brand primitive colors and semantic surface, text, border, action, focus, and status roles.
- Locale-aware font-family roles for Latin, RTL, and CJK content, plus a monospace stack.
- Shared type sizes, line heights, weights, and reading measures.
- A 4 px spacing scale, radius scale, border widths, shadows, motion timings, z-index roles, and layout primitives.
- A Tailwind v4 `@theme` bridge for the existing public color and font utility names.
- Backward-compatible aliases for the CSS variables already consumed by the existing stylesheets.

The implementation deliberately preserves the existing light appearance and the previous `--color-link` value. The token foundation is additive. The global document and header foundation now consumes semantic surface, text, typography, and accent tokens; existing page-family CSS has not been mass-rewritten to new names in this change.

### Explicitly not yet complete

- A dark theme is not enabled. The semantic structure makes future theme mapping possible, but dark-surface combinations have not been comprehensively implemented or contrast-tested.
- Local font files and subset loading are not added by this change. The font stacks provide fallbacks only.
- Existing component styles still contain raw color, spacing, and typography values. Migration must be incremental and evidence-led.
- A full foreground/background contrast matrix and manual assistive-technology review remain release tasks.
- Component-specific tokens should be added only when repeated, verified component needs justify them.

The token contract has automated regression tests in `scripts/lib/design-tokens.test.mjs`, executed by the repository's existing `npm run test:unit` command. Passing those tests verifies token presence and compatibility contracts, not full visual conformance or WCAG compliance.
