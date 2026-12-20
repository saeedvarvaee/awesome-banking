# Repository contribution instructions

## Design contract
Before creating or changing any user-facing interface, read the root `DESIGN.md`. It is the project-owned visual and interaction contract. The design system is inspired by the structure of VoltAgent/awesome-design-md but must retain Awesome Banking's independent navy, warm-white, and muted-gold identity.

## Non-negotiable engineering rules
- Preserve the seven supported locales: en, fa, ar, zh-cn, es, hi, fr.
- Preserve locale route structure, canonical URLs, hreflang, sitemap parity, and RTL/LTR direction.
- Use semantic HTML, accessible names that contain visible labels, keyboard-operable controls, visible focus, and reduced-motion support.
- Use logical CSS properties for RTL and verify Persian/Arabic, Chinese, and Hindi typography.
- Do not introduce remote fonts, large client-side libraries, paid services, API keys, or backend requirements without explicit approval.
- Do not claim a feature, data source, runtime, integration, or route is live unless verified.
- Keep source provenance, review dates, version information, and limitations explicit for financial and technical resources.
- Avoid unrelated data, dependency, and route changes in design-only pull requests.

## Required validation
Run the relevant checks from `package.json`, including Astro check/build, unit tests, data/catalogue validation, and responsive checks. For interface changes, run full-route browser QA at mobile and desktop widths and inspect all seven locales. Run Lighthouse and review actual assertion failures; do not weaken thresholds merely to obtain a green workflow. Separate host-controlled GitHub Pages headers from application-owned performance issues.

## Pull request discipline
Use isolated branches, inspect the complete diff, and do not merge while required checks are pending or failing. Report exactly what was tested and what remains unverified.
