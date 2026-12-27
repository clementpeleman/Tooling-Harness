---
status: accepted
---

# EU-sovereign governance, secretless access, and V1 product boundaries

Following the December 2026 market and product analysis ([productonderzoek.md](../discovery/productonderzoek.md)) and product-definition grilling (Q1–Q14), this ADR locks the V1 product boundaries of the **Toolplatform** for European SMB+ and mid-market companies (25–500 FTE) without a dedicated platform team.

## Decisions

1. **Governance-anchored positioning with calm enablement:** IT/Security governance is the primary purchase trigger (NIS2 / CyFun / Cbw, EU AI Act, EU Product Liability Directive), paired with a calm workplace hub where **Makers** keep their own coding agent and colleagues easily find, run, and improve **Tools** via **Suggesties** and **Signalen**.
2. **EU-sovereign SaaS first (refines ADR-0001):** V1 ships as a hosted SaaS on legally **EU-sovereign infrastructure** (outside the US CLOUD Act, e.g., Hetzner, OVHcloud, or Scaleway with Kata/Firecracker, or EU BYOC), keeping the container architecture clean for a later self-hosted / BYOC track. No public open-core release on day one.
3. **Self-hosted open-source SSO/SCIM + hybrid RBAC:** SSO (Microsoft Entra ID, Google Workspace, Okta) and unlimited end-users are always included with no viewer-tax or SSO-tax (priced on workspace tier / active Makers + governance). To avoid the commercial SSO margin cliff, identity and directory sync use a self-hosted open-source layer (e.g., Ory Polis or Casdoor). SSO supplies identity, **groups**, and optional platform-admin roles; the **Toolplatform** maps those groups (and individuals) per **Tool** to `use`, `contribute`, and **Toolverantwoordelijke**.
4. **Default-deny egress + secretless credential proxy:** Every **Tool** runs with default-deny outbound internet. External APIs/LLMs and credentials are never passed as plain `.env` files on laptops or plaintext runtime secrets that agents can leak; instead, V1 builds around a **secretless credential proxy** (just-in-time auth injection, read-only by default, explicit domain allowlist). Deep Benelux ERP adapters (Exact Online, AFAS Profit, Odoo, Teamleader) form the primary post-V1-core moat, paired with a `platform dev` local proxy.
5. **Per-tool persistent storage with strict isolation:** Each **Tool** may declare a small isolated persistent `/data` volume (SQLite/files) with continuous EU-region backup (e.g., Litestream) under three hard rules:
   - A **Conceptversie** preview never touches live production data (always clean/sample `/data`).
   - An automatic snapshot is taken before every **Vrijgeven** so code and data can be rolled back safely.
   - Enabling storage (`storage = true`) is recorded in the **Toolregister** and requires the same one-time IT approval as a new external domain.
6. **Two-step approval & minimal V1 governance package:**
   - Everyday code changes within already-approved domains/storage release after a green **Controlepoort** via a deliberate click by the **Toolverantwoordelijke** (with per-tool opt-in for a **Bijdragende maker** to release directly). An agent never releases.
   - A brand-new **Tool**, or a new external domain, connector/secret, or persistent storage flag, requires one-time IT/admin approval.
   - V1 includes an exportable **Toolregister** (CSV/PDF, plus an optional personal-data/AI label), an **audit log** (releases, approvals, basic SSO usage), and an immediate **Uitschakelen** kill-switch alongside soft **Archiveren**.
7. **Dual-track Git intake (refines ADR-0002):** Every **Tool** lives in a standard bare Git repository with a protected `main` branch. Non-technical **Makers** push via local CLI/MCP without installing Git; developers can also use standard `git clone` / `git push` against a **platform-hosted Git remote** on `draft/*` branches. External GitHub/GitLab sync follows after V1. **Suggesties** flow back to a **Maker** or **Bijdragende maker** via MCP/copy-prompt onto a draft branch and merge on **Vrijgeven**.
8. **Managed runtimes, visibility, and notifications:** V1 supports **Python** and **Node/TypeScript** on platform-managed, centrally patched base images (allowing custom Dockerfiles remains a future company policy choice in **Bedrijfsinrichting**, not a permanent prohibition). **Tools** in the **Tooloverzicht** are discoverable with *"Request access"* by default, with a per-tool *"Hidden"* toggle for sensitive tools. Notifications (approvals, **Signalen**, access requests) deliver in-app and via email, plus one optional Microsoft Teams / Slack webhook per organization.

## Consequences

- Runtime isolation research from issue #121 remains valid for microVM/egress concepts, but Fly.io is no longer the default SaaS host where EU legal sovereignty (non-US CLOUD Act) is required.
- Local `stdio` MCP (#122) remains responsible for local file upload (and the `platform dev` proxy); approved business-system connectors move behind a remote Streamable HTTP MCP Gateway (OAuth 2.1 + EMA) as the connector layer grows.
- Commercial pricing hypotheses center on predictable flat/per-maker EU SaaS tiers (no viewer-tax, no SSO-tax), to be validated in the 3–5 target company interviews.
