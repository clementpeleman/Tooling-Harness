# Tooling Harness — V1 UI Prototype (`web/`)

Clickable Vite + React + TypeScript prototype of the **Tooling Harness** V1 workplace hub and IT governance flow, built for validation conversations with European SMB+ and mid-market companies ([#123](https://github.com/clementpeleman/Tooling-Harness/issues/123), [#124](https://github.com/clementpeleman/Tooling-Harness/issues/124)).

## What it covers

Five primary screens in the **Cobalt Spine** design system, using canonical domain terms from [GLOSSARY.md](../GLOSSARY.md) and architecture rules from [ADR-0004](../docs/adr/0004-eu-sovereign-governance-and-secretless-v1.md):

1. **Tool catalog** (`ToolCatalogView.tsx`) — Discoverable internal tools behind company SSO, department/access filters, *"Request access"* for restricted tools, and hidden/archived visibility.
2. **Draft version review** (`DraftReviewView.tsx`) — Three governance states:
   - Everyday code update passing the **Gate** (releasable by the **Tool owner** or opted-in **Contributing maker**; an agent never releases).
   - Risk-boundary change (new tool, new external domain/connector, or persistent `/data` storage) requiring one-time **IT/admin approval**.
   - **Gate**-blocked submission with plain-language findings and a copyable fix prompt for coding agents.
3. **Tool page** (`ToolPageView.tsx`) — Running tool preview (`Measurement File Checker` fixture), **Tool owner** + backup continuity, colleague **Suggestions** flowing onto `draft/*` branches, and soft **Archive** vs. immediate **Disable** kill-switch.
4. **Signals** (`SignalsView.tsx`) — Maintenance attention queue: SCIM-deactivated missing **Tool owner**, colleague-reported problems, and **Gate** advisories.
5. **Tool register** (`ToolRegisterView.tsx`) — Exportable IT/compliance inventory (CSV export, purpose, owners, external connectors/LLMs, `/data` storage, personal-data/AI label, **Gate** status) and immutable **Audit log**.

Includes an interactive role switcher (**IT / Admin**, **Maker / Tool owner**, **User / Colleague**) and design-system reference views (`FoundationsView.tsx`, `ComponentsView.tsx`).

## Docs in this folder

- [PRODUCT.md](PRODUCT.md) — Target users, positioning, domain invariants, and demo evidence.
- [DESIGN.md](DESIGN.md) — *Cobalt Spine* color tokens, Public Sans + JetBrains Mono typography scale, and layout rules.

## Run locally

```bash
npm install
npm run dev
```

Type-check and verify a production bundle:

```bash
npm run build
```
