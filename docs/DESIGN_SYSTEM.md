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

Instagram: https://www.instagram.com/seed_varvaee/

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
