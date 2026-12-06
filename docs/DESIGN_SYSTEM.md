# Awesome Banking Design System

## Direction

Global Financial Intelligence: a premium, multilingual banking knowledge interface combining a restrained dark-glass navigation layer, high-contrast editorial content, subtle 3D depth and colorful ambient lighting.

## Principles

- Content clarity before decoration.
- Static-first and GitHub Pages compatible.
- Shared components and tokens across all seven locales.
- Genuine RTL behavior for Persian and Arabic.
- Respect reduced-motion preferences.
- No mandatory paid APIs, animation services or hosted 3D platforms.
- Preserve existing filters, data registries, resource provenance and routes.

## Visual foundations

Core surfaces use deep navy, slate, white and muted neutral content backgrounds. Accent colors are semantic: gold for editorial emphasis, electric blue for navigation and focus, cyan for data/technology, violet for exploratory accents, emerald for verified/success states and coral for warnings.

Glass is used selectively for the global navigation, profile card, dropdowns and elevated surfaces. Large reading surfaces remain opaque enough to preserve contrast.

## Implemented in this change

- Shared translucent sticky navigation.
- Glass-like language dropdown.
- Elevated brand mark.
- Refined hover and focus surfaces for homepage domain cards.
- Translucent learning-path cards.
- Shared glass styling for knowledge and resource cards.
- Multilingual creator profile panel.
- 3D-styled social identity tiles with direct URLs and copy-link controls.
- Responsive layout and reduced-motion fallbacks.

## Creator identity

Name: Saeed Varvaee

Email: saeedvarvaee@gmail.com

LinkedIn: https://www.linkedin.com/in/saeedvarvaee/

GitHub: https://github.com/saeedvarvaee

Instagram: https://www.instagram.com/saeed_varvaee/

WhatsApp username link: https://wa.me/Saeedvarvaee

The WhatsApp username URL depends on the username being active and link resolution being available for the account/region. The visible username is retained even if a link cannot be resolved.

## Free/open resources policy

Prefer local CSS/SVG and existing Astro capabilities. Potential additions must be checked for current license, maintenance, bundle cost and static-export compatibility before adoption.

- Astro: retain existing project framework and static output.
- CSS transforms and gradients: native browser features, no dependency.
- Three.js: optional MIT-licensed 3D engine; use only for a justified lightweight scene and lazy-load it.
- GSAP: optional animation engine; verify current license and project terms before adding.
- Lucide: ISC-licensed icon set; use only if an icon package is actually needed.
- Open Library Covers API: use only for verified ISBN/OLID/cover IDs, preserve attribution and avoid bulk crawling. See https://openlibrary.org/dev/docs/api/covers.

No external stock image, 3D scene, animation or book-cover asset should be copied without confirming its license and source.

## Accessibility and performance

- All links have meaningful labels.
- Copy controls expose accessible names and live feedback.
- Glass surfaces must maintain text contrast.
- Reduced-motion preferences are respected.
- Avoid full-screen WebGL backgrounds and always-running animation.
- Lazy-load non-critical imagery.
- No essential content may depend on JavaScript.

## Shared page-family treatment

The shared stylesheet now applies the same visual language to the existing static page families:

- Knowledge Hub and individual knowledge-domain pages.
- Resource Library and Research & Data.
- Dataset directory and institutional registers.
- Learning paths and specialist banking.
- Roadmap.
- Bookshelf and book catalogue.

Page-family treatments include ambient navy hero surfaces, restrained cyan/blue/violet lighting, translucent control panels, consistent card surfaces, focus and hover states, responsive grids, readable tables and reduced-motion fallbacks.

## Bookshelf interaction and localization

The bookshelf route includes localized search, sort and subject filters, locale-specific display labels for all 25 subject groups, result counts, empty-state feedback and copyright guidance. The original catalogue headings and Markdown content remain unchanged as the source of truth. Non-English routes expose an optional Google Translate link for the long English bibliography; this is clearly a machine-translation convenience rather than native translation.

## Implementation constraints

- No paid animation, image, 3D or translation service is required.
- The hero globe and social identity marks use CSS and inline SVG.
- Existing remote cover sources are retained; missing cover responses degrade to a designed placeholder.
- Avoid introducing a full-screen WebGL scene or mandatory client-side runtime for decorative effects.
- Keep content surfaces readable and use glass selectively for navigation, controls and elevated cards.

WhatsApp username links use the official `wa.me/YourUsername` format. WhatsApp states that username availability is rolling out gradually, so the public link depends on the account having an active username. See the [WhatsApp Help Center](https://faq.whatsapp.com/1561101675623754/).
