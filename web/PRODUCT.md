# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

1. **IT & Security Leaders / Platform Administrators** in European SMB+ and mid-market companies (25 to 500 FTE) without a dedicated platform engineering team. They need an authoritative inventory, default-deny network and secretless connector control, EU legal sovereignty, SSO/SCIM offboarding continuity, and an instant kill-switch for employee-built AI tools.
2. **Makers & Contributing Makers** (domain experts in operations, quality labs, finance, legal, HR, sales, alongside technical colleagues). They build web tools locally with their own AI coding agent (Claude Code, Cursor, Codex, Antigravity) or Git, inspect plain-language Gate results, preview on isolated sample data, and deliberately click Release in the UI.
3. **Users (Colleagues)** who discover shared internal tools behind company SSO in the browser without installing Python, Node, or Git, and submit plain-language Suggestions or problem reports without writing code.

## Product Purpose

Tooling Harness is an EU-sovereign, turnkey internal tool hub that governs, hosts, and sustains employee-built AI web tools between any coding agent and the rest of the company. Success means makers share tools safely in minutes behind company SSO without shadow-IT `.env` leaks or viewer-seat taxes, while IT gets automatic NIS2 / EU AI Act register and audit readiness.

## Positioning

Unlike US-centric developer runtimes (WorkOS Atlas, Tray Helix) or proprietary low-code builders (Retool, Superblocks, Lovable), Tooling Harness combines agent-neutral real Git repositories, two-step risk-based human Release (`An agent never releases`), default-deny egress with a secretless credential proxy and isolated per-tool `/data` snapshots, EU legal sovereignty without viewer-tax or SSO-tax, and a non-developer workplace loop (**Suggestions** flowing onto draft branches + maintenance **Signals**).

## Operating Context

- Used in daily European workplace operations across desktop browsers behind Microsoft Entra ID, Google Workspace, or Okta SSO.
- The `web/` app serves as the clickable 5-screen product prototype for validation conversations with target companies: **Tool catalog**, **Draft version review** (3 states: everyday update, one-time IT risk approval, Gate blocked), **Tool page** (embedded running tool + Suggestions + soft Archive vs. hard Disable), **Signals** (SCIM missing owner, user problems, Gate advisories), and **Tool register** (CSV export + immutable Audit log).

## Capabilities and Constraints

- **Canonical English domain terms** (mapped to `GLOSSARY.md`): `Tool platform`, `Maker`, `Contributing maker`, `User`, `Gate`, `Draft version`, `Release`, `Tool catalog`, `Tool register`, `Tool owner`, `Tool permissions`, `Suggestion`, `Signal`, `Company setup`, `Archive`, `Disable`.
- **Hard invariants:** Coding agents hold submit-only access and never Release; Draft previews run on clean sample `/data` and never touch live production data; soft **Archive** hides from catalog while preserving existing user access, whereas hard **Disable** blocks traffic immediately at the SSO edge proxy.
- **Undecided facts (under validation):** Final commercial product name (`Meridian Ops` in prototype is a replaceable working workspace name), exact pricing tiers (€299 to €499/mo Team hypothesis), and first post-V1 Benelux ERP connector priority (Exact Online, AFAS Profit, Odoo, Teamleader).

## Brand Commitments

- **Modern European B2B software register (Cobalt Spine):** Confirmed preference for a contemporary, high-trust software interface (deep cobalt-navy navigation spine paired with a bright, scannable white workspace) rather than retro hardware/paper metaphors or dark cybersecurity dashboards.

## Evidence on Hand

- Reference test-fixture tool: `Measurement File Checker` (`measurement-file-demo`, inspecting `valid.csv`, `semicolon.csv`, `missing-values.csv` for temperature, humidity, and air pressure).
- Synthetic demonstration tools in `web/src/data/tools.ts` (`Invoice PDF Batch Renamer`, `NDA Clause Checker`, `New Hire Checklist Generator`, `Quarterly Budget Splitter`, `Renewal Quote Calculator`, `Legacy CRM CSV Formatter`).
- Architecture decisions in `docs/adr/0001` through `docs/adr/0004` and market research in `docs/discovery/productonderzoek.md`.
- No real customer logos, testimonials, or production benchmarks exist yet and must never be fabricated.

## Product Principles

1. **Governance without a daily bottleneck:** IT approves new risk boundaries once (new tool, external connector, persistent `/data`); everyday code updates pass the automated Gate and release via the Tool owner.
2. **Serious European craft for both IT and domain makers:** Trustworthy and authoritative for a CISO/IT lead, yet calm and approachable for a lab technician or finance specialist.
3. **Agent-neutral, human-accountable:** Every tool has standard Git under the hood and a named human Tool owner + backup; agents submit drafts, humans release.
4. **Continuity over tool graveyards:** Signals surface user-reported problems, check advisories, and SCIM-deactivated owners before tools silently rot.
