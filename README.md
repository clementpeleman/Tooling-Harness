# Portward

An **EU-sovereign, turnkey internal tool hub** for European SMB+ and mid-market companies (25–500 FTE) without a dedicated platform team—where **IT/Security keeps governance and audit control over AI-built internal tools**, and **domain experts + colleagues effortlessly share, run, and improve them** using their own coding agents. The repo currently holds product discovery, architecture decisions, and the clickable UI prototype in `web/`; there is no production platform code yet.

The domain glossary is written in Dutch. This README uses English names; the table below maps them to the canonical terms in [GLOSSARY.md](GLOSSARY.md).

| English (this README) | Glossary term |
| --- | --- |
| Tool platform | Toolplatform |
| Maker | Maker |
| Contributing maker | Bijdragende maker |
| User | Gebruiker |
| Gate | Controlepoort |
| Draft version | Conceptversie |
| Release | Vrijgeven |
| Tool catalog | Tooloverzicht |
| Tool register | Toolregister |
| Tool owner | Toolverantwoordelijke |
| Tool permissions | Toolrechten |
| Suggestion | Suggestie |
| Signal | Signaal |
| Company setup | Bedrijfsinrichting |
| Archive | Archiveren |
| Disable | Uitschakelen |
| Handover | Overdracht |
| Offline use | Offlinegebruik |

## Problem

With an AI coding agent, a domain expert can build a working internal tool in an afternoon. Then it gets stuck—or turns into **shadow software**: colleagues cannot reach `localhost` or install Python/Node/Git, builders deploy to personal cloud accounts without SSO and paste API keys into `.env` files, IT has no register or visibility for NIS2 / EU AI Act / audits, colleagues have no clean way to suggest improvements, and when the maker leaves the tool quietly dies.

Building is no longer the bottleneck. **Governed sharing, scanning, secretless access, ownership, and workplace collaboration are.** See [product and market analysis (Dec 2026)](docs/discovery/productonderzoek.md) and [comparable solutions and pain points](docs/discovery/vergelijkbare-oplossingen.md) (Dutch).

## Product shape

Portward is **not** another AI app builder or low-code walled garden, and **not** a DIY framework of six infrastructure slots for companies to assemble themselves ([ADR-0001](docs/adr/0001-turnkey-tool-hub-over-open-slots.md)).

It is a **turnkey, EU-sovereign internal tool hub** that sits between any coding agent and the rest of the company:

```mermaid
flowchart LR
    maker(["Maker<br/>any coding agent"])
    it(["IT / Admin<br/>risk approval & audit"])
    user(["User<br/>colleague"])

    subgraph platform["Tool platform (EU-sovereign SaaS)"]
        direction LR
        intake["Git-backed intake<br/>CLI/MCP push or Git remote"]
        gate["Gate<br/>security scan + smoke check"]
        draft["Draft version<br/>isolated sample preview"]
        release["Release<br/>human approval in UI"]
        catalog["Tool catalog & hosting<br/>SSO + secretless proxy + /data"]
        collab["Ownership, signals<br/>& suggestions"]
        gov["Tool register<br/>audit log & kill-switch"]
    end

    maker --> intake
    intake --> gate
    gate -- "passes" --> draft
    it -. "new tool / domain / storage" .-> release
    maker -- "deliberate click" --> release
    draft --> release
    release --> catalog
    release --> gov
    catalog --> user
    user -- "feedback & suggestions" --> collab
    collab -. "draft branch" .-> maker
```

### Core components (V1)

| Component | Responsibility |
| --- | --- |
| Dual-track Git-backed intake | Standard Git under the hood with a protected `main` branch. Non-technical makers push via **CLI/MCP** without installing Git; developers can also use standard `git clone` / `git push` against a **platform-hosted Git remote** on `draft/*` branches. External GitHub/GitLab sync follows after V1 ([ADR-0002](docs/adr/0002-git-backed-intake-via-repo-or-push.md), [ADR-0004](docs/adr/0004-eu-sovereign-governance-and-secretless-v1.md)). |
| Gate | Automated security and quality scan on every submitted version: leaked secrets, risky dependencies, static security & declared network/storage access, and an egress-blocked smoke check. Explains failures in plain language with a copyable fix prompt for coding agents. |
| Draft version & two-step Release | A passing submission becomes a live preview that **never touches live data** and is hidden from the catalog. Everyday changes release via a deliberate click by the **Tool owner** (or an opted-in **Contributing maker**). A brand-new tool, new external domain/connector, or persistent storage requires one-time **IT/admin approval**. An agent **never** releases. |
| EU-sovereign hosting, proxy & storage | Runs Python and Node/TypeScript web tools on centrally patched, platform-managed base images in isolated scale-to-zero microVMs on **EU-sovereign infrastructure** (outside the US CLOUD Act). Default-deny egress; approved external APIs/LLMs run through a **secretless credential proxy** (read-only by default, no plaintext `.env` keys in apps). Optional small persistent `/data` volume (SQLite/files) per tool with continuous EU backups and pre-Release snapshots. |
| SSO, RBAC & Tool catalog | Self-hosted open-source SSO/SCIM layer (e.g., Ory Polis or Casdoor) keeps SSO and unlimited end-users included with no viewer-tax or SSO-tax. SSO provides identity, groups, and optional admin roles; the platform maps groups/people per tool to `use`, `contribute`, and **Tool owner**. Tools are discoverable with *"Request access"* by default, with a *"Hidden"* toggle for sensitive tools. |
| Governance & Tool register | Automatically maintained, exportable **Tool register** (CSV/PDF: purpose, owner + backup, external domains/LLMs, storage, optional personal-data/AI label, Gate status), **audit log** (releases, approvals, basic SSO usage), and an immediate **Disable** kill-switch alongside soft **Archive**. |
| Workplace collaboration & Signals | Colleagues submit **Suggestions** or report problems without coding. **Signals** (user problems, failing checks, missing owner) notify in-app, via email, or an optional Teams/Slack webhook. A **Maker** or **Contributing maker** pulls a Suggestion via MCP onto a draft branch and merges it on **Release**. |
| Light maker guidance | One unified platform flow ([ADR-0003](docs/adr/0003-one-flow-over-two-maker-routes.md)): starter templates, short agent-neutral `AGENTS.md` / plugin conventions, and clear plain-language feedback from the Gate—without trying to own the coding-agent experience. |

### Differentiation

- **Agent-neutral, real Git code:** Makers keep using Claude Code, Cursor, Codex, or Antigravity; companies own plain Git repositories instead of being locked into a proprietary builder (Lovable, Replit, Retool, Superblocks).
- **EU-sovereign & no viewer/SSO tax:** Built for European SMB+ / mid-market (25–500 FTE) outside the US CLOUD Act, with SSO and unlimited end-users included in predictable workspace/maker tiers—avoiding the \$2,000+/mo SSO cliff and per-viewer seat taxes.
- **Secretless proxy & Benelux ERP moat:** After the V1 core, deep read-only-first adapters for European/Benelux core systems (Exact Online, AFAS Profit, Odoo, Teamleader) plus an on-prem tunnel agent differentiate cleanly against US-centric runtimes (WorkOS Atlas, Tray Helix).
- **Workplace collaboration & continuity:** Built for colleagues to discover tools, submit **Suggestions** that flow straight back onto draft branches, and keep tools alive across handovers with **Signals**—not just raw app hosting.

### Rules and enforcement

Rules stay agent-neutral and live in three layers:

| Layer | Mechanism | Nature |
| --- | --- | --- |
| Light guidance | Starter templates and a short, hand-written `AGENTS.md` | Advisory |
| Optional procedures | Agent Skills (`SKILL.md`), MCP submit/read tool, and local `pw dev` proxy | Advisory, repeatable |
| Enforcement | The **Gate**, scoped submit-only credentials for agents, platform **Release** & IT-approval permissions, secretless credential proxy, default-deny egress, and Edge SSO/RBAC | Hard |

Anything that matters lives in the bottom layer. Prompts and skills help makers pass the Gate faster; they are never the security boundary.

## Decisions that drive the design

- **Turnkey over six open slots:** Target companies without a platform team with batteries-included defaults ([ADR-0001](docs/adr/0001-turnkey-tool-hub-over-open-slots.md)).
- **Git under the hood, dual intake:** CLI/MCP push alongside a platform-hosted Git remote (GitHub/GitLab sync later); releasing always in the platform UI ([ADR-0002](docs/adr/0002-git-backed-intake-via-repo-or-push.md)).
- **One flow over two maker routes:** Drop the separate guided-workflow track; keep guidance light via templates and Gate feedback ([ADR-0003](docs/adr/0003-one-flow-over-two-maker-routes.md)).
- **EU-sovereign SaaS, governance-anchored, secretless V1:** IT/Security governance as primary buyer trigger, EU-sovereign hosting (outside US CLOUD Act), self-hosted SSO/SCIM, secretless credential proxy, isolated per-tool `/data` with pre-Release snapshots, two-step approval, and exportable **Tool register** ([ADR-0004](docs/adr/0004-eu-sovereign-governance-and-secretless-v1.md)).
- **An agent never releases:** Enforced through platform permissions and scoped tokens, never by instructions.
- **Sample data in drafts:** Draft previews never touch live production `/data`; real credentials stay in the secretless proxy, bound to roles/apps, never to individuals or `.env` files.
- **Metrics serve tool quality, never maker ranking.**

## Non-goals and parked for V1

- Building our own coding agent, IDE, or low-code visual builder.
- Managing remote build workspaces (cloud VMs, Coder, Eclipse Che) or vendor-specific launchers ("Open in Claude" SSH links).
- A separate "guided workflow" product track or further simulated-maker prompt rehearsals.
- Public open-core release or self-hosted packaging on day one (kept possible in a later phase via clean container architecture).
- External GitHub/GitLab two-way sync (deferred until after V1; platform-hosted Git remote covers developer Git access in V1).
- Free Maker-supplied Dockerfiles in V1 (planned as an optional company-policy setting in **Company setup**).
- Endpoint/network Shadow AI discovery agents and long-running background services / scheduled jobs.

## Phases

```mermaid
flowchart LR
    subgraph p1["Now: validate & shape V1"]
        direction TB
        val["Interviews with 3–5 companies<br/>(IT/ops buyers + makers)"] --> spec["Thin V1 spec<br/>& clickable prototype (web/)"]
    end
    subgraph p2["V1 core: EU-sovereign tool hub"]
        v1["CLI/MCP + Git remote → Gate →<br/>Draft preview → 2-step Release →<br/>SSO Catalog + Secretless proxy + /data +<br/>Tool register, Audit log, Suggestions & Signals"]
    end
    subgraph p3["Phase 2: Benelux moat & scale"]
        later["Exact Online, AFAS, Odoo, Teamleader adapters,<br/>remote MCP Gateway, on-prem tunnel,<br/>GitHub/GitLab sync, SCIM & BYOC/self-hosted"]
    end
    p1 --> p2 --> p3
```

## Open questions to validate next

1. **Buyer trigger & pricing:** Among European SMB+ / mid-market companies (25–500 FTE), does the €299–€499/mo Team tier (unlimited viewers, SSO included) match willingness to pay, and what triggers the first purchase—NIS2/EU AI Act/audit readiness or safe sharing?
2. **First ERP/API connectors:** Which external connections (LLM APIs, Exact Online, AFAS Profit, Odoo, Teamleader, or internal SQL) are essential right after V1 core?
3. **EU legal sovereignty vs. pragmatic EU hosting:** How strongly do target buyers distinguish between US-owned EU regions and EU-sovereign hosts (Hetzner/OVHcloud/Scaleway)?
4. **Two-step approval friction:** Does requiring one-time IT approval for a new tool, new domain, or persistent storage feel right—or too heavy/light?
5. **Non-web tools:** How frequent are CLI/offline tools in practice outside the initial discovery cases?

## Repo

| Path | Content | Status / Language |
| --- | --- | --- |
| [GLOSSARY.md](GLOSSARY.md) | Canonical domain terminology | Active (Dutch) |
| [docs/adr/](docs/adr/) | Architecture and product decisions (`0001`–`0004`) | Active (English) |
| [docs/project-piramide.md](docs/project-piramide.md) | Exhaustive 6-layer Portward project pyramid, multi-domain checklist (items + subitems), and chronological execution plan | Active blueprint (Dutch) |
| [docs/agents/](docs/agents/) | Agent-skill configuration: issue tracker, labels, domain docs | Active (English) |
| [mintlify/](mintlify/) | Visual Mintlify product book (`npx mint dev`): Product tour with prototype screenshots, EU-sovereign architecture & Gate, Maker CLI/MCP flow, glossary & ADRs | Active product docs (English) |
| [web/](web/) | Clickable Vite/React UI prototype in the *Cobalt Spine* design system: Tool catalog, Draft version review (3 governance states), Tool page, Signals, and Tool register + audit log | Active prototype (English) |
| [docs/discovery/productonderzoek.md](docs/discovery/productonderzoek.md) | Dec 2026 product & market analysis: competitors (WorkOS Atlas, Tray Helix), Benelux ERP moat, EU sovereignty, NIS2/AI Act/PLD, unit economics & SSO margin cliff | Active reference (Dutch) |
| [docs/research/gate-scanners.md](docs/research/gate-scanners.md) | V1 Gate scanner & smoke-check selection (Gitleaks, OSV-Scanner, Ruff, Opengrep, Streamlit `AppTest`), license traps, and anti-bypass flags (#120) | Active research (English) |
| [docs/research/runtime-isolation.md](docs/research/runtime-isolation.md) | MicroVM/container isolation, subdomain SSO cookie boundaries, Caddy `forward_auth`, and scale-to-zero hosting options (#121; SaaS host refined by ADR-0004) | Active research (English) |
| [docs/research/cli-mcp-intake.md](docs/research/cli-mcp-intake.md) | Local `stdio` MCP + single-binary CLI archive push into platform-managed bare Git, OS keychain PKCE auth, and 3-layer secret exclusion (#122) | Active research (English) |
| [docs/discovery/vergelijkbare-oplossingen.md](docs/discovery/vergelijkbare-oplossingen.md) | Earlier comparable products, agent steering research (`AGENTS.md`), and real-world pain points | Reference; open-slots section superseded by ADR-0001 (Dutch) |
| [docs/discovery/personas.md](docs/discovery/personas.md) | Initial personas and early discovery notes | Reference; two-route and open-slots framing superseded (Dutch) |
| [docs/discovery/demo-tool-findings.md](docs/discovery/demo-tool-findings.md) | Enforcement and Streamlit `AppTest` lessons from building [measurement-file-demo](https://github.com/clementpeleman/measurement-file-demo) (starter template / test fixture) | Reference (English) |

Earlier Phase 1 guided-maker trial documents and 22 simulated-maker rehearsal logs (parked by [ADR-0003](docs/adr/0003-one-flow-over-two-maker-routes.md)) are archived in Git at tag [`archive/phase1-trials`](https://github.com/clementpeleman/Tooling-Harness/tree/archive/phase1-trials).

Issues and specs live in GitHub Issues for `clementpeleman/Tooling-Harness`.
