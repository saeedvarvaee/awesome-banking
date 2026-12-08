# Engineering Ownership Matrix

**Date:** 2026-12-09  
**Governance basis:** Maintainer-led governance currently identifies the Founder / Project Lead as the accountable project authority.

## Current and proposed ownership

| Area | Accountable role | Responsible role | Required consultation | Current evidence |
|---|---|---|---|---|
| Architecture / ADRs | Project Lead | Engineering maintainer | Domain maintainer, when relevant | Architecture docs and ADR 0001 exist |
| Astro application | Engineering maintainer | Code contributor | Accessibility reviewer | No CODEOWNERS file observed in inspected tree |
| Canonical data schemas | Project Lead / data owner | Data maintainer | Editorial/domain reviewer | Data architecture defines canonical sources |
| CI/CD workflows | Engineering maintainer | DevOps contributor | Security reviewer | Workflow set and architecture contracts exist |
| Dependencies | Engineering maintainer | Dependency maintainer | Security reviewer for high-risk updates | Dependabot and npm audit configured |
| Security incidents | Project Lead | Security maintainer | Relevant platform/security specialist | SECURITY.md and CodeQL exist |
| Releases | Project Lead | Release manager | Engineering reviewer | Pages deployment and release evidence script exist |
| Browser/accessibility QA | Engineering maintainer | QA contributor | Accessibility specialist | Multiple overlapping PR implementations remain open |
| PR reconciliation | Project Lead | PR authors / assigned integrator | Owners of overlapping PRs | 17 open PRs in snapshot |

## Assignment constraints

- Do not invent additional maintainers or imply that specialist roles are staffed.
- A role may be held by the same person in a small project, but approval must still be independent of the author for the change under review.
- If no independent reviewer exists, label the PR as awaiting review or disclose the governance limitation. Do not self-approve.
- Assign an owner and a next action to every active high-risk debt item and shared-file conflict.
- Revisit ownership quarterly or when maintainers change.

## CODEOWNERS recommendation

Add `.github/CODEOWNERS` only after confirming actual maintainers and their GitHub handles. A file assigning every path to one author would document a bottleneck rather than solve it. Once at least one additional qualified reviewer is available, define ownership for `.github/workflows/`, `src/data/`, `src/pages/`, `scripts/`, `docs/architecture/` and `docs/security/`.

CODEOWNERS does not itself enforce approval. Pair it with repository rules requiring review and required checks.
