# Open-Source Banking and Financial Software Directory

**Reference date:** 2026-12-07  
**Canonical project catalogue:** \`src/data/open-source-projects.json\`  
**Related comparison catalogue:** \`src/data/software-comparison.json\`

## 1. Current catalogue baseline

The current main-branch snapshot contains 140 catalogue entries referencing 132 unique GitHub repositories. This is a discovery catalogue, not a claim that every project is production-ready, secure, actively maintained or suitable for regulated-bank deployment.

## 2. Software assessment

For each project, verify:

- Canonical repository and maintainer identity.
- Licence file and SPDX identifier where available.
- Release history and latest stable release.
- Archived state and last-push date.
- Documentation and supported versions.
- Runtime dependencies and deployment model.
- Security policy, advisories and vulnerability disclosure route.
- Open issues and maintainer responsiveness.
- Supported jurisdictions, data sources and integration assumptions.
- Actual banking use case and known limitations.

## 3. Maintenance vocabulary

- **Actively maintained:** recent release or meaningful maintenance evidence and responsive project activity.
- **Maintained:** current maintenance evidence, but no claim about support service levels.
- **Limited maintenance:** activity or release cadence is constrained.
- **Dormant:** no meaningful activity for a defined period; requires editorial confirmation.
- **Archived:** upstream repository explicitly marked archived.
- **Discontinued:** authoritative maintainer statement confirms discontinuation.
- **Unknown:** evidence is insufficient.

No-push activity over 12 months is a review signal, not proof of abandonment. GitHub stars, forks and downloads are not evidence of security or operational resilience.

## 4. Licence and security

Public source code is not automatically open source. Verify the actual licence and distinguish open source, source available, proprietary, commercial, dual licensed, no licence identified and uncertain. An SPDX label may not cover dependencies, bundled assets, datasets, hosted services or all deployment obligations.

Do not call software secure based on repository activity. Separate published security policy, automated dependency scanning, advisories, independent audit, penetration test and formal certification.

## 5. Operational suitability

A bank must separately assess threat model, secure development, vulnerability response, dependency provenance, data residency, third-party risk, resiliency, business continuity, auditability, support, exit strategy, legal rights and regulatory outsourcing obligations. A catalogue listing is not vendor due diligence.

## 6. Automation already present

The repository includes a scheduled maintenance workflow and a project verification script. These provide repository-level signals and should be interpreted according to their recorded coverage and outcome. They do not replace security review, licence analysis or deployment testing.
