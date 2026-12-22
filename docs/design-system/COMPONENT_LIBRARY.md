# DS-03 — Component Library

**Status:** Additive component foundation  
**Branch:** `design-system/ds-03-component-library`  
**Dependency:** DS-02 GlassKit branch; DS-01 semantic tokens are consumed when available, with safe existing-project fallbacks.

## Purpose

Provide a typed, reusable set of server-rendered Astro components for the Awesome Banking interface. DS-03 establishes stable component contracts without migrating existing pages or changing their rendered output.

## Package surface

Import components from `src/components/ui/index.ts` or import a component directly. All components are Astro-first and ship no client-side JavaScript.

| Component | Purpose | Key contract |
|---|---|---|
| Button | Form/action control | Native button semantics; disabled state |
| ButtonLink | Navigation styled as an action | Real anchor; optional safe external target |
| Card | General content surface | Article landmark with plain/glass/raised/outlined variants |
| Badge | Compact metadata/status | Text remains the status signal |
| Alert | Important contextual message | Status/alert role and four semantic tones |
| ResourceCard | Resource navigation card | One clear anchor target and localized action label |
| Stat | Metric display | Figure/figcaption and tabular numerals |
| Section | Editorial section wrapper | Optional heading, eyebrow and description |
| Breadcrumbs | Hierarchical location | Ordered list and localized landmark label |
| Tabs | Route-level section navigation | Native links; localized navigation label; no fake ARIA tab behavior |
| TableFrame | Responsive table viewport | Keyboard-scrollable region and slotted semantic table |
| EmptyState | No-results or unavailable state | Heading, explanation and optional action slot |
| CodePanel | Technical example | Scrollable, keyboard-focusable code block with localized accessible label |
| Field | Form field wrapper | Explicit label association and optional hint/error |
| Skeleton | Loading placeholder | Decorative only; never substitutes for status text |

## Styling and token contract

- Every component selector is prefixed with `ab-ui-`; no global element selectors are introduced.
- Components consume DS-01 `--ab-ds-*` tokens and DS-02 `--ab-gk-*` GlassKit tokens where appropriate.
- Existing Awesome Banking semantic variables remain safe fallbacks while the design-system branches are integrated.
- Styles are component-scoped. No global stylesheet, layout, navigation, route, or existing component is modified.
- Use logical CSS properties for direction-sensitive spacing and borders.
- The system font stacks remain in use. No remote font, icon, image, animation, or JavaScript dependency is added.
- All user-facing strings are passed by the consuming page through props or slots. No English UI copy is hard-coded as a required default.

## Accessibility and internationalization

- Native controls are used for actions and navigation.
- Interactive targets have a minimum 44px block size, including compact button variants.
- Focus indicators are visible.
- Text labels are not replaced with icons or color.
- Breadcrumbs, navigation, figures, tables and alerts use semantic structures.
- Persian and Arabic are supported through inherited document direction and logical properties. Latin, Chinese and Devanagari content is not hard-coded into a font download.
- Reduced motion, reduced transparency and forced-colors modes are respected where relevant.
- The table wrapper deliberately permits horizontal scrolling rather than compressing columns until the data becomes unreadable.

## Usage examples

```astro
---
import { Button, ButtonLink, Card, Badge, Alert, ResourceCard, Stat, Section, Breadcrumbs, Tabs, TableFrame, EmptyState, CodePanel, Field, Skeleton } from '../../components/ui';
---
<Section eyebrow="Research" title="Payment systems" id="payment-systems">
  <Card variant="glass">
    <Badge tone="success">Verified</Badge>
    <p>Preserve the existing localized source text.</p>
    <Button type="button">Open details</Button>
  </Card>
</Section>
```

For form fields, pass a control with a matching `id` to the default slot. If an error or hint is rendered, connect the control's `aria-describedby` to the generated `-error` or `-hint` ID. The wrapper does not invent validation behavior.

For tables, provide a real `table` with `caption`, `th`, and appropriate `scope` attributes. TableFrame provides the scroll viewport; it does not generate data or alter table semantics.

Tabs are route links, not an in-page tab widget. Use links with a current-page marker so keyboard and browser navigation remain native.

## Explicit non-goals

- No bulk migration of the 35 knowledge domains or seven locale routes.
- No edits to existing header, menu, footer, page templates, source registries, resource content, images, fonts or translations.
- No client-side tabs, modal, dropdown, tooltip, carousel, chart, or form-validation runtime.
- No replacement of `PageHero.astro` or `SectionHeading.astro`; those existing primitives remain supported.
- No change to DS-01 or DS-02 implementation files.

## Validation

The component-library unit contract verifies component inventory, scoped selector prefixes, native semantic elements, accessibility hooks, token consumption and absence of global imports. CI remains responsible for Astro type/build checks, existing site tests, responsive checks and the repository quality gate before integration.
