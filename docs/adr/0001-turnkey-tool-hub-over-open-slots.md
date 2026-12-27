---
status: accepted
---

# Turnkey tool hub over a box with six open slots

Earlier discovery framed the **Toolplatform** as a "box with open slots" where each company brings its own identity provider, code host, managed workspace, coding agent, runtime, and secret store. Our primary commercial target is companies **without** a dedicated platform team, who will not wire up six infrastructure slots just to share internal AI-built tools.

We therefore build V1 as a turnkey, opinionated internal tool hub (commercial, potentially open-core / self-hostable) with batteries-included hosting, scanning, SSO login, permissions, ownership, and workplace collaboration. Companies connect their login provider (Microsoft/Google/OIDC) and optionally their Git host; they do not configure runtimes, managed workspaces, or secret stores to get started.

## Considered options

- **Six open slots filled by the company:** Good fit for large organizations with a platform engineering team, but creates an integration project for companies without one—and clashes with existing internal platforms (Backstage, GitHub Actions, Kubernetes) where platform teams already exist.
- **Turnkey defaults (chosen):** Delivers immediate value to companies without a platform team while still letting IT or platform teams adopt the scanning and governance gate later.

## Consequences

- Managed build workspaces (cloud VMs, Coder, Eclipse Che) and vendor-specific launchers ("Open in Claude" SSH links) are parked for V1.
- The platform owns the runtime and access layer for web tools behind SSO, rather than delegating runtime setup to every customer.
- *Refined by [ADR-0004](0004-eu-sovereign-governance-and-secretless-v1.md):* V1 launches as an EU-sovereign hosted SaaS first (keeping the container architecture clean for later self-hosted / BYOC deployment rather than a day-one public open-core release).
