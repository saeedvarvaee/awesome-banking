# Accessibility Standard

**Status:** Initial implementation and review standard  
**Applies to:** Awesome Banking website, resource catalogue, documentation, search, navigation, forms, data tables, charts, and future interactive features  
**Target:** WCAG 2.2 Level AA  
**Canonical language:** English  
**Related documents:** [Brand Guidelines](./BRAND_GUIDELINES.md) · [Design Tokens](./DESIGN_TOKENS.md)

---

## 1. Purpose and commitment

Accessibility is a core quality requirement for Awesome Banking. The project is intended to serve readers with different abilities, devices, languages, levels of technical confidence, and methods of interacting with the web.

The site must support people who:

- Navigate with a keyboard or switch device rather than a mouse.
- Use screen readers, screen magnification, speech recognition, or other assistive technologies.
- Have low vision, color-vision deficiencies, hearing loss, motor limitations, cognitive disabilities, or temporary impairments.
- Need reduced motion or a simpler presentation.
- Read in English, Persian, Arabic, or Simplified Chinese.
- Use mobile devices, high zoom, constrained bandwidth, or older hardware.

Accessibility is not a final visual polish task. It must inform information architecture, content authoring, component design, implementation, testing, and release decisions.

The project adopts **Web Content Accessibility Guidelines (WCAG) 2.2 Level AA** as its primary technical target. This is a project target, not a claim that the current website or every third-party resource already conforms. Conformance can only be claimed after an appropriately scoped evaluation of the implemented product.

### 1.1 Scope

This standard applies to:

- Public website pages and shared interface components.
- Resource listings, filters, search results, and resource detail pages.
- Navigation, menus, dialogs, popovers, notifications, and theme controls.
- Forms used for search, resource submissions, feedback, or contact.
- Tables, charts, diagrams, maps, and other data presentations.
- English, Persian, Arabic, and Simplified Chinese content.
- Repository documentation where the project controls the rendered output.
- Build, testing, and publishing workflows.

The project cannot guarantee the accessibility of external websites, downloadable publications, embedded services, or third-party applications. Such resources should be described accurately, and known accessibility limitations should be disclosed when material.

### 1.2 Normative language

The terms **MUST**, **MUST NOT**, **SHOULD**, **SHOULD NOT**, and **MAY** indicate requirement strength:

- **MUST / MUST NOT:** required for project conformance.
- **SHOULD / SHOULD NOT:** expected unless a documented reason justifies a deviation.
- **MAY:** optional.

### 1.3 Conformance principle

A page or component must not be described as conforming solely because an automated scanner reports no errors. Evaluation must combine automated checks, manual keyboard testing, assistive-technology testing, visual inspection, and content review.

A conformance statement must identify the scope, date, standard version, level, and any known exclusions or limitations.

---

## 2. Standards and references

The implementation target is WCAG 2.2 Level AA. Relevant supporting standards and resources include:

- WCAG 2.2: normative success criteria and conformance requirements.
- WAI-ARIA 1.2: accessible roles, states, and properties where native HTML is insufficient.
- ARIA Authoring Practices Guide: interaction patterns for complex widgets.
- HTML Living Standard: native semantics and browser behavior.
- WAI guidance on accessible tables, forms, images, and page structure.
- WAI-ARIA in HTML: appropriate use of ARIA in HTML documents.
- Accessible Rich Internet Applications (ARIA) specifications, when custom interactive patterns are unavoidable.

Use native HTML elements before adding ARIA. A native button, link, input, heading, or table generally provides more reliable semantics and behavior than a custom element assembled from generic containers.

ARIA supplements HTML semantics. It does not automatically add keyboard interaction, focus management, validation, or expected browser behavior.

### 2.1 WCAG conformance model

WCAG conformance is evaluated at the page level and against the complete set of applicable success criteria. A page cannot be considered conformant if an essential part of the user journey fails, even when the landing page itself appears accessible.

The project should aim for WCAG 2.2 AA across all supported routes and states, including:

- Initial and scrolled page states.
- Open and closed navigation states.
- Search, filter, empty, loading, and error states.
- Dialogs, menus, and other overlays.
- Light and dark themes, if both are offered.
- LTR and RTL layouts.
- Responsive layouts and browser zoom.
- Validation and confirmation states.

---

## 3. Accessibility ownership in the design and development process

Accessibility must have an explicit place in each stage of delivery.

### 3.1 Planning

Before implementing a page or component:

1. Identify the user's task and expected interaction.
2. Identify the content structure and semantic HTML elements.
3. Identify keyboard operation and focus order.
4. Identify accessible names, descriptions, and status announcements.
5. Identify contrast, zoom, reflow, and responsive requirements.
6. Identify language, direction, and mixed-script behavior.
7. Define how the component will be tested.

### 3.2 Design

Design reviews must consider:

- Reading order and information hierarchy.
- Text and non-text contrast.
- Focus indicators and hover-independent affordances.
- Minimum target size and spacing.
- Text resizing and content expansion.
- Error, success, empty, and loading states.
- Reduced-motion behavior.
- LTR and RTL variants.
- Accessible chart and diagram alternatives.

A visual design is incomplete if it specifies only the default state.

### 3.3 Implementation

Developers must:

- Prefer native semantic HTML.
- Preserve logical source order.
- Ensure all functionality is keyboard operable.
- Provide accessible names and instructions.
- Manage focus for custom widgets and overlays.
- Avoid unnecessary ARIA and positive tabindex values.
- Support zoom, reflow, and user preferences.
- Test the actual rendered page, not only isolated source code.

### 3.4 Review and release

Accessibility checks must be part of pull-request review and release readiness. Critical failures block release. Lower-severity issues must be recorded with an owner and remediation plan.

---

## 4. Semantic HTML and document structure

### 4.1 Document metadata

Every page MUST include:

- A meaningful, unique document title.
- The correct document language.
- The correct base text direction.
- A valid character encoding.
- A responsive viewport declaration.
- A logical page heading and landmark structure.

Example for an English page:

```html
<html lang="en" dir="ltr">
```

Example for a Persian page:

```html
<html lang="fa" dir="rtl">
```

Example for an Arabic page:

```html
<html lang="ar" dir="rtl">
```

Example for a Simplified Chinese page:

```html
<html lang="zh-CN" dir="ltr">
```

Do not set the entire document to RTL merely because one component or quotation contains Persian or Arabic. Direction must follow the primary language of the page.

### 4.2 Landmarks

Use semantic landmarks to identify major regions:

- `<header>` for the relevant page or section header.
- `<nav>` for navigation groups, with an accessible label when more than one exists.
- `<main>` for the page's primary content.
- `<aside>` for complementary material.
- `<footer>` for footer content.
- `<section>` for a thematic section, normally with a heading.
- `<article>` for a self-contained resource or editorial item where appropriate.

A page SHOULD have one primary `<main>` landmark. Avoid unnecessary nested or duplicate landmarks.

### 4.3 Heading hierarchy

- Use headings to represent document structure, not to achieve a visual style.
- Provide one clear page-level `<h1>` in the main content in normal page designs.
- Nest headings in a logical order.
- Do not select a heading level because its default font size looks appropriate.
- Do not use bold paragraphs as substitutes for headings.
- Do not create empty headings for spacing.

Headings must describe the content that follows. A resource listing should have a heading that identifies the topic or collection.

### 4.4 Lists and links

Use ordered lists for sequences and unordered lists for collections. Use description lists for genuine term-definition relationships.

Links MUST describe their destination or purpose. Avoid repeated labels such as "Read more" when they cannot be distinguished in context. If a repeated label is necessary, provide additional context through visible text or a carefully implemented accessible name.

A link navigates. A button performs an action. Do not use one in place of the other.

### 4.5 Source order

The DOM order should match the logical reading and interaction order. CSS visual reordering MUST NOT create a confusing mismatch between visual presentation, keyboard navigation, and screen-reader output.

---

## 5. Keyboard accessibility

All functionality MUST be operable with a keyboard without requiring precise timing or a pointer.

### 5.1 Required behavior

- Interactive elements are reachable using the keyboard.
- Focus order follows the meaningful reading and task sequence.
- Focus is always visible.
- Focus is not hidden behind sticky headers, overlays, or other content.
- Users can move away from every component without becoming trapped, except while a modal dialog is active and correctly managed.
- No keyboard interaction requires a complex key combination unless it is a standard browser or assistive-technology command.
- Hover-only content is not the sole way to reveal information or controls.

### 5.2 Native interaction

Use:

- `<a href="...">` for navigation.
- `<button type="button">` for actions.
- `<button type="submit">` for form submission.
- Native form controls where possible.
- Native disclosure elements when their behavior meets the design requirement.

Do not use clickable `<div>` or `<span>` elements as substitutes for buttons or links.

### 5.3 Tab order

- Do not use positive `tabindex` values.
- Use `tabindex="0"` only when a non-native element genuinely needs to enter the normal tab sequence.
- Use `tabindex="-1"` for programmatic focus targets where appropriate.
- Do not make static text or every container focusable.
- Do not remove focus outlines without a visible, tested replacement.

### 5.4 Focus visibility and obscuration

The focus indicator must be visually distinct from surrounding content in both themes. It must not depend solely on a subtle color change.

Sticky headers, cookie notices, banners, and floating controls must not obscure the currently focused item. Test focus behavior at high zoom and on narrow screens.

### 5.5 Keyboard testing sequence

A basic manual test should include:

1. Reload the page and do not use a pointer.
2. Press Tab repeatedly and inspect each focus stop.
3. Use Shift+Tab to move backward.
4. Activate links and buttons with Enter or Space as appropriate.
5. Operate menus, search controls, filters, and dialogs.
6. Confirm that focus is not lost or unexpectedly moved.
7. Close overlays and verify focus returns to the invoking control.
8. Complete a representative user journey without a mouse.

---

## 6. Focus management and interactive patterns

Custom widgets require a defined keyboard model, visible state, and focus-management behavior. Use the WAI-ARIA Authoring Practices Guide as a design reference when implementing complex patterns.

### 6.1 Navigation menus

For ordinary site navigation, prefer a list of links inside a `<nav>`. Do not apply ARIA menu roles to ordinary website navigation merely because it is visually called a menu. ARIA menu and menubar roles imply a more complex desktop-application keyboard model.

If a compact navigation panel is used on mobile:

- The trigger must be a button.
- Its accessible name must describe the action.
- Its expanded state must be exposed with `aria-expanded`.
- Its relationship to the controlled region should be clear, using `aria-controls` where appropriate.
- The panel must be operable with a keyboard.
- Escape should close the panel when it behaves as a dismissible overlay.
- Focus should return to the trigger when closing if the interaction moved focus into the panel.
- The panel must not obscure the focused content.

### 6.2 Search suggestions

If search suggestions are implemented:

- The input must have a persistent label.
- Suggestions must be announced and operable without a pointer.
- The active suggestion must be distinguishable visually and programmatically.
- Arrow-key behavior must be documented and consistent.
- Escape must dismiss suggestions without unexpectedly clearing the query.
- Enter must have a predictable outcome.
- The user must be able to submit a search without selecting a suggestion.

Do not implement an ARIA combobox unless the full expected interaction pattern can be supported and tested.

### 6.3 Filters and disclosure controls

- Use native checkboxes, radio buttons, and select elements where appropriate.
- Associate every control with a visible label.
- Group related controls with `<fieldset>` and `<legend>` when that improves comprehension.
- Expose expanded/collapsed state for disclosure controls.
- Preserve selected filter state in a way that is visible and understandable.
- Provide a clear method to remove an individual filter and to clear all filters when those functions exist.

### 6.4 Dialogs and modal interfaces

A modal dialog MUST:

- Have an accessible name.
- Expose dialog semantics.
- Move focus into the dialog when opened.
- Keep keyboard focus within the modal while it is active.
- Prevent background interaction while modal behavior is active.
- Support Escape to close unless there is a documented, essential reason not to.
- Include a visible close or cancel control.
- Return focus to the invoking control when closed, unless the workflow has moved to a new context.

Prefer the native `<dialog>` element where its behavior meets requirements and has been tested in supported browsers. A custom dialog must implement equivalent focus and interaction behavior.

### 6.5 Popovers and tooltips

- Do not put essential information only in a hover tooltip.
- A tooltip must not receive focus as though it were an interactive panel.
- Interactive content should use a dialog or disclosure pattern, not a tooltip.
- Content shown on hover should also be available on keyboard focus.
- Users must have enough time to read content.
- Dismissal must not require pointer precision.

### 6.6 Toasts and status messages

Non-blocking status messages should be announced without moving focus. Use an appropriate live region, such as `role="status"`, for routine updates. Use assertive announcements only for urgent information that genuinely requires immediate attention.

Do not repeatedly announce the same unchanged message. Avoid making a live region so broad that every page update is spoken.

---

## 7. Screen readers and accessible names

### 7.1 Accessible names

Every interactive control must have a programmatically determinable name. The name should describe the action or purpose, not its visual appearance.

Preferred order:

1. Visible text inside a native control.
2. A visible associated `<label>` for form controls.
3. `aria-labelledby` referencing visible text when needed.
4. `aria-label` when no suitable visible label exists.

Do not use title attributes as the primary naming mechanism.

### 7.2 Accessible descriptions

Use `aria-describedby` to associate supplementary instructions, hints, or error messages with a control. Do not place an entire page of instructions into an accessible description.

### 7.3 Icon-only controls

Icon-only buttons MUST have an accessible name. The icon itself should normally be hidden from assistive technology when the button's name already communicates its purpose.

Example:

```html
<button type="button" aria-label="Open search">
  <svg aria-hidden="true" focusable="false"><!-- icon --></svg>
</button>
```

Do not use an icon whose meaning is ambiguous without a label.

### 7.4 ARIA rules

- Prefer native HTML semantics.
- Do not add ARIA roles that conflict with native element roles.
- Do not use `aria-hidden="true"` on focusable elements or ancestors of focusable elements.
- Do not use `aria-hidden` to conceal content that remains visually available and meaningful.
- Ensure every ID referenced by ARIA attributes exists and is unique.
- Ensure state attributes such as `aria-expanded`, `aria-selected`, and `aria-checked` accurately reflect the current UI state.
- Do not add ARIA attributes without understanding their expected user-agent and assistive-technology behavior.

### 7.5 Screen-reader-only content

Visually hidden text MAY be used to provide context that is necessary for assistive-technology users. It must remain available to screen readers and must not be used to hide essential information from sighted users.

Do not use CSS clipping or off-screen positioning as a way to conceal content that should be visible.

---

## 8. Color, contrast, and visual presentation

Color decisions must follow [Design Tokens](./DESIGN_TOKENS.md). The brand palette is not automatically an accessible contrast palette.

### 8.1 Text contrast

For WCAG 2.2 AA, the general minimum contrast ratios are:

- **4.5:1** for normal text.
- **3:1** for large text, generally at least 18 pt regular or 14 pt bold.

Logotypes and incidental text have specific WCAG exceptions, but should remain readable wherever practical. Do not use exceptions as a design shortcut.

### 8.2 Non-text contrast

Meaningful visual information required to identify user-interface components, states, and graphical objects generally requires at least **3:1** contrast against adjacent colors under the applicable WCAG criteria.

Examples include:

- Input boundaries where the boundary is needed to identify the control.
- Focus indicators.
- Selected and active control states.
- Meaningful chart lines, markers, and diagram elements.

Decorative elements that do not convey information may be exempt, but should not be confused with functional boundaries.

### 8.3 Link identification

Links in body content SHOULD be underlined by default. If another visual treatment is used, links must remain distinguishable without relying only on color, including in surrounding text and high-contrast conditions.

### 8.4 Status and categories

Do not communicate success, warning, error, positive performance, negative performance, or selection by color alone. Add text, icons with accessible names, patterns, labels, or other redundant cues.

### 8.5 Themes

If light and dark themes are offered, test both independently. Each theme must preserve:

- Text contrast.
- Link distinction.
- Focus visibility.
- Control boundaries.
- Status clarity.
- Chart and diagram interpretation.
- Disabled and selected state clarity.

A dark theme is not accessible merely because it uses light text on a dark background.

### 8.6 Forced colors and high contrast

The interface SHOULD remain usable when users enable operating-system forced-colors or high-contrast modes. Avoid relying on background images or box shadows to communicate essential state. Use system colors where appropriate and test controls in forced-colors mode.

---

## 9. Images, icons, and non-text content

### 9.1 Informative images

Informative images MUST have alternative text that communicates their relevant purpose or information. Alternative text should be concise and contextual.

Do not describe every visual detail when only one aspect matters to the page's task.

### 9.2 Decorative images

Decorative images MUST be ignored by assistive technology, typically using an empty alt attribute for HTML images:

```html
<img src="/images/decoration.svg" alt="">
```

Do not omit the alt attribute entirely from an HTML image.

### 9.3 Functional images

When an image is the only content of a link or button, its alternative text must communicate the function or destination. If visible text already provides the same accessible name, the image can be decorative.

### 9.4 Complex images

Complex diagrams, system architecture images, financial charts, and infographics require a text alternative that communicates the essential relationships or data. A short alt attribute alone may not be sufficient.

Provide a nearby explanation, structured data table, or dedicated long description when the image contains substantial information.

### 9.5 Icons

Icons MUST be consistent and recognizable. Do not use an icon as the sole indicator of an unfamiliar action. Decorative icons should be hidden from assistive technology. Functional icons require an accessible name through their containing control.

### 9.6 Third-party logos

Logos must not imply endorsement or partnership. Their alternative text should identify the organization when identification is relevant. Do not repeat the same organization name in both the logo alt text and adjacent visible text if that creates redundant announcements.

---

## 10. Forms, validation, and user input

Forms used for search, submissions, feedback, and future contribution workflows must be understandable without relying on visual layout alone.

### 10.1 Labels and instructions

- Every input must have a persistent visible label.
- Required status must be communicated in text and programmatically.
- Format requirements must be provided before submission.
- Placeholder text must not replace a label or essential instruction.
- Related controls should be grouped semantically.
- Instructions must remain available after the user begins entering data.

### 10.2 Validation

When an error occurs:

- Identify the field with the error.
- Explain the problem in plain language.
- Explain how to correct it where possible.
- Associate the message with the control using `aria-describedby`.
- Set `aria-invalid="true"` when the field is invalid.
- Do not communicate the error only through color or an icon.
- Preserve valid user input when correcting a different field.

Example:

```html
<label for="resource-url">Resource URL</label>
<input
  id="resource-url"
  name="url"
  type="url"
  aria-invalid="true"
  aria-describedby="resource-url-hint resource-url-error"
>
<p id="resource-url-hint">Enter the public URL of the resource.</p>
<p id="resource-url-error">Enter a valid URL, including its scheme.</p>
```

### 10.3 Error summary

For long or multi-field forms, provide an error summary near the beginning of the form. The summary should:

- State that the submission contains errors.
- List the affected fields.
- Link to each invalid field.
- Receive focus or be announced appropriately after an unsuccessful submission.
- Avoid replacing the inline error message.

### 10.4 Submission feedback

After a successful submission, provide a clear confirmation. If the operation is asynchronous, communicate progress and completion without repeatedly announcing the same state.

Do not clear a form until the submission outcome is known and the user has received confirmation.

### 10.5 Search forms

Search must work without autocomplete. Provide a clear label, a predictable submit action, and a comprehensible no-results state. Search suggestions must not prevent users from submitting their own query.

---

## 11. Tables and structured financial data

Financial reference material often requires dense tables. Tables must preserve relationships between headings and values while remaining usable at narrow widths and with assistive technology.

### 11.1 Semantic tables

Use a real HTML table for tabular data. Do not use CSS grids or generic containers to imitate a data table when the content has row and column relationships.

Use:

- `<caption>` for a concise table title or purpose.
- `<thead>` for column headings.
- `<tbody>` for data rows.
- `<th scope="col">` for column headers.
- `<th scope="row">` for row headers where appropriate.
- `<tfoot>` for summary rows when relevant.

Example:

```html
<table>
  <caption>Selected policy rates by central bank, as of the stated date</caption>
  <thead>
    <tr>
      <th scope="col">Central bank</th>
      <th scope="col">Policy rate</th>
      <th scope="col">Effective date</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Example Central Bank</th>
      <td>4.25%</td>
      <td>2026-01-15</td>
    </tr>
  </tbody>
</table>
```

The example is illustrative and does not represent actual financial data.

### 11.2 Complex tables

For tables with multi-level headers or merged cells:

- Use appropriate `scope`, `id`, and `headers` associations.
- Keep the header hierarchy understandable.
- Avoid excessive merged cells.
- Consider splitting a complex table into smaller, logically related tables.
- Provide explanatory notes for abbreviations and units.

### 11.3 Responsive behavior

Do not simply shrink dense tables until their contents become unreadable.

Where horizontal scrolling is necessary:

- Keep the table itself semantically intact.
- Provide a visible indication that additional columns are available.
- Ensure the scrollable region can be reached and operated by keyboard.
- Give the region an accessible name when necessary.
- Do not create page-wide horizontal scrolling.
- Preserve row and column headers.

For simple comparisons, a stacked presentation may be appropriate on mobile if labels and data relationships remain clear to all users.

### 11.4 Financial data integrity

Accessibility also depends on accurate interpretation. Tables must identify:

- Currency and unit.
- Reporting period.
- Geographic or institutional scope.
- Source and publication or retrieval date.
- Whether a value is nominal, real, adjusted, estimated, or forecast where relevant.
- Any material caveat or methodology.

Do not use color alone to distinguish positive and negative values. Use explicit signs, labels, or explanatory text.

---

## 12. Charts, diagrams, and data visualization

Charts are common in banking and financial research, but a visual chart alone is not an adequate representation for every user.

### 12.1 Minimum chart requirements

Every chart MUST provide:

- A descriptive title.
- A clear statement of what is measured.
- Axis labels and units where applicable.
- A meaningful time range or category scope.
- Source and date information.
- A legend when multiple series are present.
- A text alternative or equivalent structured data where the chart contains material information.

### 12.2 Color and series distinction

Do not rely only on hue to distinguish series. Use a combination of:

- Direct labels.
- Different line patterns.
- Marker shapes.
- Patterns or textures where appropriate.
- Clear legends and annotations.

Check chart contrast in both themes and under common color-vision deficiencies.

### 12.3 Accessible implementation

For simple charts, an adjacent data table may be the clearest equivalent. For complex visualizations, provide a concise textual interpretation and access to the underlying data when feasible.

If SVG is used:

- Give the chart an accessible title and description where appropriate.
- Ensure decorative SVG elements are hidden from assistive technology.
- Avoid exposing dozens of meaningless path elements to screen readers.
- Do not make a chart keyboard-focusable unless it has a meaningful interactive keyboard model.

Canvas-based charts require a separate accessible equivalent because their visual content is not inherently exposed as structured text.

### 12.4 Avoid misleading visual encoding

- Do not truncate axes in a way that exaggerates differences without clear disclosure.
- Identify logarithmic scales.
- Distinguish zero values from missing values.
- Explain estimates and forecasts.
- Do not imply causal relationships from correlation alone.
- Provide exact values where approximate visual reading could materially mislead.

---

## 13. Language, localization, and bidirectional content

Awesome Banking supports English, Persian, Arabic, Simplified Chinese, Spanish, Hindi and French. Internationalization is an accessibility requirement because language and direction affect pronunciation, reading order, navigation, and comprehension. The canonical locale registry defines each route code, HTML language tag, Open Graph locale and text direction.

### 13.1 Language metadata

Set the correct language on the document root and on passages that use a different language from the surrounding text.

Examples:

```html
<p lang="fa" dir="rtl">متن فارسی</p>
<p lang="ar" dir="rtl">نص عربي</p>
<p lang="zh-CN" dir="ltr">简体中文内容</p>
```

Do not set a language attribute based only on the user's assumed identity or geographic location. It must describe the actual content language.

### 13.2 Directionality

- English: LTR.
- Simplified Chinese: LTR.
- Persian: RTL.
- Arabic: RTL.

Use CSS logical properties rather than hard-coded left/right properties for shared layouts.

Examples:

```css
.resource-card {
  padding-inline: var(--space-4);
  margin-inline-start: var(--space-2);
  border-inline-start: 2px solid var(--color-border-default);
  text-align: start;
}
```

### 13.3 Mixed-direction text

Banking content frequently combines Persian or Arabic prose with English acronyms, identifiers, currencies, percentages, dates, and URLs.

Use:

- `<bdi>` to isolate bidirectional text whose direction is not known in advance.
- `<bdo>` only when deliberately overriding the Unicode bidirectional algorithm.
- `dir="ltr"` for code, technical identifiers, and URL strings when necessary.
- `dir="auto"` for user-provided text whose direction is unknown, where appropriate.

Do not insert arbitrary Unicode directional marks as a substitute for correct markup. If invisible directionality characters are unavoidable, document their purpose and test copy/paste behavior.

### 13.4 Numerals, dates, and financial notation

- Preserve the meaning and precision of source values.
- Do not reverse numbers manually in RTL text.
- Use locale-aware formatting where appropriate.
- Keep currency codes and units unambiguous.
- Ensure negative signs, decimal separators, percentage signs, and ranges are read in the intended order.
- Test copy and paste from rendered values.
- Do not silently convert between currencies or calendar systems.

### 13.5 Translation quality

- English is the canonical editorial language.
- Translations must preserve the meaning, warnings, units, and source metadata of the canonical entry.
- Machine-generated translations must not be published as reviewed translations without human review.
- Incomplete translations must be clearly identified.
- Avoid text embedded in images where translated text cannot be provided.
- Navigation and terminology must remain consistent across supported languages.

### 13.6 Language switching

Language controls must:

- Have a clear accessible name.
- Identify the language using its accepted native name where practical.
- Be keyboard operable.
- Indicate the current language.
- Link to the corresponding page when a translation exists.
- Explain or handle the absence of an equivalent translation without silently redirecting to unrelated content.

Do not use flags as the sole representation of language. Language is not equivalent to nationality.

---

## 14. Responsive design, zoom, and reflow

The site must remain usable across different screen sizes, orientations, zoom levels, and text settings.

### 14.1 Reflow

At a viewport equivalent to 320 CSS pixels wide, content should reflow without loss of information or functionality and without requiring two-dimensional scrolling, except for content that inherently requires a two-dimensional layout, such as certain data tables.

Do not treat a desktop page compressed into a narrow viewport as a responsive implementation.

### 14.2 Zoom and text resizing

- Content must remain usable at 200% text resizing.
- The page must remain usable at 400% browser zoom in a 1280 CSS pixel wide viewport, subject to WCAG reflow requirements.
- Text must not be clipped by fixed-height containers.
- Buttons and navigation items must accommodate enlarged text.
- Avoid fixed pixel heights for content-bearing regions.
- Do not disable browser zoom through viewport settings.

### 14.3 Orientation

Do not restrict display orientation unless a specific orientation is essential to the function. The Awesome Banking reference site should work in both portrait and landscape layouts.

### 14.4 Responsive navigation

At small widths:

- Navigation must remain discoverable and operable.
- Search must not become inaccessible behind a pointer-only interaction.
- Focus order must remain logical.
- Open panels must not cover the only route to close them.
- Content must not be hidden solely to preserve a visual composition.

---

## 15. Motion, animation, and automatic content

Motion can cause discomfort or interfere with concentration. It must be restrained and controllable.

### 15.1 Reduced motion

Respect the operating-system preference:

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

This example must be tested with actual components. Essential feedback and state changes must remain understandable when motion is reduced.

### 15.2 Animation rules

- Do not use motion as the only indication that an action succeeded or failed.
- Avoid decorative looping animations.
- Avoid unnecessary parallax and large entrance effects.
- Do not flash content in a way that could trigger seizures.
- Do not animate large areas of the page without a clear user benefit.
- Avoid unexpected movement that shifts content while a user is reading.

### 15.3 Auto-updating content

If content updates automatically:

- Provide a way to pause, stop, hide, or control updates where required by WCAG.
- Do not move focus when new data arrives.
- Announce updates only when they are relevant to the user's task.
- Avoid repeated live-region announcements.
- Display the timestamp and source for changing financial data.

The initial site is a static reference platform. Live market data and auto-refreshing dashboards are not part of the initial scope and should not be introduced without a separate accessibility review.

---

## 16. Audio, video, and embedded material

The initial website is primarily editorial and reference-based. If audio or video is introduced:

- Prerecorded video with meaningful audio must have synchronized captions.
- Prerecorded audio-only content must have an equivalent transcript.
- Important visual information in video must be available through audio description or an equivalent descriptive alternative when required.
- Live synchronized media must meet the applicable live-captioning requirements.
- Media controls must be keyboard accessible and have accessible names.
- Autoplay with sound must not be used.
- Embedded players must be tested with keyboard and screen readers.
- Provide a clear link to the original source when embedding third-party material.

Do not assume that captions generated automatically are accurate enough for publication without review.

---

## 17. Search, filtering, and resource discovery

Search and filtering are central to a reference library. They must be accessible as complete workflows.

### 17.1 Search

- Provide a visible label for the search field.
- Make the search action available by keyboard.
- Do not require autocomplete.
- Preserve the query when returning from a result where practical.
- Provide a clear way to edit or clear the query.
- Announce result counts or meaningful status changes without moving focus.
- Provide a useful no-results message and suggestions for broadening the search.
- Do not identify results only through visual highlighting.

### 17.2 Filters

- Use native controls when possible.
- Group related filters semantically.
- Clearly indicate selected filters.
- Provide a way to clear filters.
- Ensure filter changes do not unexpectedly move focus.
- Communicate result updates.
- Keep filter labels and values understandable in all supported languages.

### 17.3 Search results

Each result should expose a meaningful title and relevant metadata in a predictable order. Avoid making an entire card a single ambiguous link if it contains several independent actions.

The result title should be the primary link. Supplementary actions, if present, must have distinct accessible names.

### 17.4 Pagination and load-more behavior

Pagination controls must identify the current page and available navigation. If a load-more pattern is used, the button must remain keyboard operable and newly loaded content must be announced appropriately without disrupting reading position.

---

## 18. Content authoring and editorial accessibility

Accessibility is also a content quality responsibility.

### 18.1 Plain and precise language

- Use clear sentence structure.
- Define specialized terms when they first become relevant.
- Expand acronyms where readers may not know them.
- Use descriptive headings.
- Avoid unexplained abbreviations in tables.
- Avoid relying on visual position alone, such as "the item on the right".
- Provide meaningful link text.

The subject matter may be technically complex. The goal is not to remove technical precision, but to make the structure and meaning understandable.

### 18.2 Abbreviations and technical terms

Use the full term at first use when appropriate, followed by the abbreviation. Provide a glossary entry for recurring specialist terminology where it improves navigation.

Do not use the HTML `<abbr>` element mechanically for every acronym. Use it when the expansion is useful and supported consistently by the target browsers and assistive technologies.

### 18.3 Dates, units, and references

- Include units with numerical values.
- Identify the date and scope of time-sensitive information.
- Do not use ambiguous date formats.
- Provide source links with meaningful labels.
- Distinguish official publications, research papers, commercial materials, and commentary.
- Preserve important caveats in translated content.

### 18.4 PDF and downloadable documents

A link to a PDF should identify the document and, where useful, its file type and size. When the project controls a downloadable document, it SHOULD be tagged, have a logical reading order, selectable text, document language, headings, and accessible tables.

If an external PDF is known to be inaccessible, disclose that limitation when it materially affects the reader's ability to use the resource. Do not claim that a third-party document is accessible without evidence.

---

## 19. Authentication, privacy, and security-related interaction

The initial public reference site should not require an account to browse public content. If account-based functionality is introduced later:

- Authentication must be keyboard accessible.
- Input labels and error messages must be clear.
- Users must be able to review and correct information before important submissions.
- Password requirements must be communicated before entry.
- Password managers and paste functionality should not be blocked without a compelling, documented reason.
- Authentication must not rely solely on cognitive puzzles.
- Any multi-factor authentication process must provide accessible alternatives where possible.
- Session expiration warnings and recovery behavior must be understandable and operable.

Do not expose private information through accessible names, status messages, URLs, or client-side announcements.

---

## 20. Third-party resources and external links

Awesome Banking curates links to banks, central banks, regulators, universities, standards bodies, technology providers, research institutions, and other external publishers.

The project controls its own link presentation, but not the destination's implementation.

### 20.1 External link labeling

Links should communicate the destination and purpose. Indicate when a link opens a new tab or window if that behavior is used. Do not force new tabs by default.

### 20.2 External accessibility status

Do not label an external website or document as WCAG conformant unless reliable evidence supports that statement. If a user reports an accessibility issue in an external resource, record the report and review the link's description or continued inclusion.

### 20.3 Embedded services

Avoid embedding third-party widgets when a direct link provides the same value with less complexity. If an embed is necessary, provide a descriptive title, keyboard access, and an alternative route to the original resource.

---

## 21. Browser and assistive-technology support

The site should prioritize standards-based behavior in current stable browsers and common assistive-technology combinations.

The initial test matrix SHOULD include:

- Chrome or Chromium-based browser with NVDA on Windows.
- Firefox with NVDA on Windows.
- Safari with VoiceOver on macOS.
- Safari with VoiceOver on iOS.
- Chrome with TalkBack on Android.
- Keyboard-only operation on desktop.
- Browser zoom and text resizing.
- Operating-system high-contrast or forced-colors settings.
- Reduced-motion preference.

The exact matrix may evolve as usage data and contributor capacity become available. A browser not listed here must not be assumed inaccessible, and passing one combination does not establish universal compatibility.

Use current stable browser and assistive-technology versions where practical. Record the version and test environment when reporting a reproducible defect.

---

## 22. Testing strategy

No single tool can establish accessibility. Awesome Banking uses layered testing.

### 22.1 Automated checks

Automated tools SHOULD be integrated into local development and continuous integration. They can identify many common issues, including:

- Missing accessible names.
- Invalid or suspicious ARIA usage.
- Some color-contrast failures.
- Invalid heading and landmark patterns.
- Duplicate IDs.
- Missing image alternatives.
- Some form-label issues.
- Certain structural and language metadata problems.

Potential tools include:

- axe-core or axe DevTools.
- Lighthouse accessibility audits.
- W3C Nu HTML Checker.
- Accessibility Insights.
- Playwright-based automated checks.
- Pa11y, where suitable for the project's workflow.

Tool choice may change. The project should avoid unnecessary overlap and keep the test process reproducible.

Automated tests MUST NOT be treated as proof of WCAG conformance.

### 22.2 Manual checks

Manual review MUST include:

- Keyboard-only navigation.
- Visible focus and focus order.
- Screen-reader reading and interaction.
- Zoom and reflow.
- Contrast verification for actual combinations.
- Reduced-motion behavior.
- Form instructions and error recovery.
- Dialog and menu behavior.
- RTL and mixed-direction content.
- Table and chart alternatives.
- Mobile touch operation.

### 22.3 Screen-reader review

At minimum, test representative pages with a screen reader. Review:

- Page title and language.
- Landmark navigation.
- Heading navigation.
- Link and button names.
- Form labels, instructions, and errors.
- Dynamic result updates.
- Dialog entry, containment, and exit.
- Table headers and relationships.
- Chart descriptions or alternatives.

A page that sounds confusing when read linearly may have an information-architecture problem even if its individual elements have labels.

### 22.4 Test real content

Use realistic examples from the banking domain:

- Long institutional names.
- Multi-line resource titles.
- Acronyms such as AML, BIS, IFRS, and RWA.
- Dates and percentages.
- Negative and positive financial values.
- Multi-level tables.
- Persian text containing Latin identifiers.
- Arabic text containing URLs and numerals.
- Long translated navigation labels.

Placeholder content often hides accessibility defects. Tests must include real or representative content.

---

## 23. Definition of done

A page, component, or feature is not ready for release until the applicable items below are satisfied.

### Structure and semantics

- [ ] Correct document language and direction are set.
- [ ] Title and headings are meaningful and hierarchical.
- [ ] Landmarks and native HTML semantics are used correctly.
- [ ] Links and buttons have distinct, appropriate purposes.
- [ ] Accessible names and descriptions are present where required.

### Keyboard and focus

- [ ] All functionality is keyboard operable.
- [ ] Focus order follows the logical task sequence.
- [ ] Focus is visible and not obscured.
- [ ] No unintended keyboard traps exist.
- [ ] Overlays and dialogs manage focus correctly.
- [ ] Hover-only functionality has an accessible alternative.

### Visual accessibility

- [ ] Text contrast meets applicable WCAG 2.2 AA requirements.
- [ ] Non-text contrast is sufficient for meaningful controls and graphics.
- [ ] Information is not conveyed by color alone.
- [ ] Text can resize and the page reflows appropriately.
- [ ] Reduced motion is respected.
- [ ] The interface remains usable in forced-colors mode where applicable.

### Content and media

- [ ] Images have appropriate alternatives.
- [ ] Complex diagrams and charts have equivalent information.
- [ ] Tables use semantic headers and captions.
- [ ] Video and audio meet applicable media requirements.
- [ ] Links and references have descriptive labels.
- [ ] Units, dates, and source information are clear.

### Forms and dynamic behavior

- [ ] Controls have visible labels and instructions.
- [ ] Errors are identified in text and associated with fields.
- [ ] Success and status messages are communicated.
- [ ] Dynamic updates do not unexpectedly move focus.
- [ ] Search and filters work without a pointer.

### Internationalization

- [ ] English, Persian, Arabic, and Simplified Chinese layouts are reviewed where available.
- [ ] RTL and LTR behavior is correct.
- [ ] Mixed-direction content is readable and copyable.
- [ ] Translated strings do not clip or overlap.
- [ ] Language changes are identifiable and operable.

### Testing and evidence

- [ ] Automated checks have been run.
- [ ] Manual keyboard checks have been completed.
- [ ] Representative assistive-technology checks have been completed.
- [ ] Responsive and zoom checks have been completed.
- [ ] Known issues are documented with severity and ownership.
- [ ] No unresolved critical accessibility defect remains.

---

## 24. Issue severity and remediation

Accessibility defects should be prioritized according to their effect on a person's ability to access information or complete a task.

### Critical

A core task or essential content is unavailable to a user group, with no reasonable workaround. Examples include an inaccessible primary navigation, keyboard trap, or essential form that cannot be submitted with assistive technology.

**Release rule:** MUST block release until fixed or until a documented, approved exception establishes a safe alternative.

### High

A substantial task is difficult or unreliable, or important information is missing for assistive-technology users. Examples include inaccessible filters, missing table relationships, or serious focus-management failures.

**Release rule:** SHOULD block release for affected functionality. Any exception requires maintainer approval, a documented workaround, and a remediation owner.

### Moderate

A defect creates meaningful friction but does not prevent the primary task. Examples include ambiguous repeated link names or inconsistent heading structure on a secondary section.

**Release rule:** Record and schedule remediation. Fix before the next relevant release where practical.

### Low

A minor usability or consistency issue with limited impact. Examples include redundant announcements or a non-essential label that could be clearer.

**Release rule:** Record for normal maintenance.

Severity must be assigned based on user impact, not merely the number of affected elements.

---

## 25. Accessibility feedback and reporting

Users and contributors should be able to report accessibility problems without needing specialist terminology.

A report should include, where possible:

- Page URL or affected component.
- The task the person was trying to complete.
- Browser and operating system.
- Assistive technology or input method, if relevant.
- Steps to reproduce the issue.
- Expected behavior and actual behavior.
- Screenshot, recording, or other evidence only when the reporter is comfortable sharing it.

Do not require a person to disclose a disability or medical information to report an accessibility issue.

Reports should be handled respectfully and without asking the reporter to prove the legitimacy of their experience. Do not publish personal or sensitive details in a public issue.

Security vulnerabilities must be reported through the process in [SECURITY.md](../SECURITY.md), not through a public accessibility issue.

---

## 26. Exceptions and third-party limitations

An exception is not a permanent exemption from accessibility.

When a requirement cannot be met immediately:

1. Identify the affected page, component, and user task.
2. Describe the barrier and its impact.
3. Explain why the requirement cannot currently be met.
4. Provide an accessible alternative where possible.
5. Assign an owner and target review date.
6. Record the exception in the relevant issue or pull request.
7. Reassess it when the affected component changes.

Do not claim full WCAG 2.2 AA conformance while a known failure within the claimed scope remains unresolved.

External resources may have limitations outside project control. The project should avoid overstating their accessibility and should consider whether a better source or alternative format exists.

---

## 27. Governance and maintenance

This document is a maintained project standard.

Changes to the accessibility standard should:

- Identify the affected requirements and components.
- Explain the reason for the change.
- Preserve or improve the WCAG 2.2 AA target.
- Include implementation and testing implications.
- Be reviewed alongside the Brand Guidelines and Design Tokens.
- Be reflected in contributor guidance where necessary.

A new component pattern must include its keyboard behavior, accessible naming strategy, state model, and test expectations. A visual mockup alone is not sufficient implementation guidance.

The project SHOULD review this document when:

- WCAG or relevant supporting standards are updated.
- A new interactive pattern is introduced.
- A new language is added.
- The website moves to a materially different framework or architecture.
- User feedback reveals a recurring accessibility barrier.

---

## 28. Initial implementation priorities

The initial Astro website should implement accessibility in the shared foundation before expanding the resource catalogue.

Recommended order:

1. Set document language, direction, title, and metadata correctly.
2. Build semantic page layouts and a skip link.
3. Implement keyboard-accessible global navigation.
4. Establish accessible typography, color, focus, and responsive tokens.
5. Implement search and resource listings with semantic structure.
6. Add accessible filters and result announcements.
7. Define patterns for tables, charts, and diagrams.
8. Add automated accessibility checks to the build workflow.
9. Test representative English and RTL pages manually.
10. Expand testing to all supported languages and page types.

The initial public reference experience should remain usable without authentication, client-side JavaScript, or pointer-only interaction wherever the feature permits.

---

## 29. Implementation reference: skip link

A skip link allows keyboard and screen-reader users to bypass repeated navigation and reach the main content.

Example:

```html
<a class="skip-link" href="#main-content">Skip to main content</a>

<header>
  <!-- Site navigation -->
</header>

<main id="main-content" tabindex="-1">
  <!-- Page content -->
</main>
```

Example styling:

```css
.skip-link {
  position: absolute;
  inset-block-start: var(--space-2);
  inset-inline-start: var(--space-2);
  z-index: var(--z-toast);
  padding: var(--space-3) var(--space-4);
  color: var(--color-text-inverse);
  background: var(--color-text-primary);
  border-radius: var(--radius-md);
  transform: translateY(-200%);
}

.skip-link:focus {
  transform: translateY(0);
}
```

The final colors and focus behavior must be validated against the active theme. The skip link must become visible when focused and must move focus to the main content target.

---

## 30. Scope and status

This document establishes the initial accessibility standard for Awesome Banking. It defines requirements and review practices for implementation; it does not certify the current repository or a future website as conformant.

The Brand Guidelines define the project's identity and editorial principles. Design Tokens define the reusable visual values. This document defines the accessibility requirements those values, components, content, and interactions must satisfy.

The target is WCAG 2.2 Level AA. Conformance must be evaluated against the implemented website and its relevant states using automated and manual methods. Known gaps must be documented honestly and addressed according to their impact.

The project's accessibility commitment is practical and ongoing: remove barriers where the project has control, disclose limitations where it does not, and treat feedback as evidence for continuous improvement.
