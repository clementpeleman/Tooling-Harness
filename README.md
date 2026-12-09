# Tooling Harness

A turnkey internal tool hub for companies—primarily those without a dedicated platform team—where domain experts build tools with AI coding agents and share them safely with colleagues. Intended as a commercial product (potentially with an open-core / self-hostable foundation). The repo currently holds product discovery, architecture decisions, and earlier trial work; there is no platform code yet.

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
| Tool owner | Toolverantwoordelijke |
| Tool permissions | Toolrechten |
| Suggestion | Suggestie |
| Company setup | Bedrijfsinrichting |
| Archive | Archiveren |
| Offline use | Offlinegebruik |

## Problem

With an AI coding agent, a domain expert can build a working tool in an afternoon. Then it gets stuck: colleagues cannot reach `localhost` or install Python/Node/Git, nobody knows which tools exist, IT has no visibility into what code or data a tool touches, colleagues have no easy way to suggest improvements, and when the maker leaves the tool quietly dies.

Building is no longer the bottleneck. **Controlled sharing, scanning and vetting employee-built tools, ownership, and workplace collaboration are.** See [comparable solutions and pain points](docs/discovery/vergelijkbare-oplossingen.md) (Dutch).

## Product shape

Tooling Harness is **not** another AI app builder or low-code walled garden, and **not** a DIY framework of six infrastructure slots for companies to assemble themselves ([ADR-0001](docs/adr/0001-turnkey-tool-hub-over-open-slots.md)).

It is a **turnkey internal tool hub** that sits between any coding agent and the rest of the company:

```mermaid
flowchart LR
    maker(["Maker<br/>any coding agent"])
    user(["User<br/>colleague"])

    subgraph platform["Tool platform (turnkey)"]
        direction LR
        intake["Git-backed intake<br/>repo connect or CLI/MCP push"]
        gate["Gate<br/>security scan + checks"]
        draft["Draft version<br/>live preview"]
        release["Release<br/>human approval in UI"]
        catalog["Tool catalog & hosting<br/>behind SSO + permissions"]
        collab["Ownership, signals<br/>& suggestions"]
    end

    maker --> intake
    intake --> gate
    gate -- "passes" --> draft
    maker -- "deliberate click" --> release
    draft --> release
    release --> catalog
    catalog --> user
    user -- "feedback & suggestions" --> collab
    collab -. "next version" .-> maker
```

### Core components

| Component | Responsibility |
| --- | --- |
| Git-backed intake | Standard Git under the hood so code stays portable and diffable. Two ways in: **connect an existing Git repo** (GitHub/GitLab), or **push via CLI/MCP** into platform-managed Git so non-technical makers never touch Git or pull request UIs ([ADR-0002](docs/adr/0002-git-backed-intake-via-repo-or-push.md)). |
| Gate | Automated security and quality scan on every submitted version: leaked secrets, risky dependencies, declared data/network access, and passing app checks. Explains failures in plain language so both makers and their agents can fix them. |
| Draft version & release | A passing submission becomes a live preview that is not visible in the catalog. **Releasing** is always a deliberate click by an authorized person in the platform UI—never by an agent, enforced through permissions. |
| Turnkey hosting & permissions | Runs web tools out of the box behind company SSO (Microsoft/Google/OIDC) with per-tool access and contribution rights. Companies connect login (and optionally Git) instead of wiring up runtimes and proxies themselves. |
| Tool catalog & ownership | Discoverable directory of deliberately shared tools: purpose, usage, health, and a named **tool owner + backup**. Signals (user reports, failing checks, missing owner) prevent a tool graveyard. |
| Workplace collaboration | Colleagues who do not code can report issues, submit **suggestions**, and try draft improvements. Any authorized **contributing maker** can pick up a suggestion with their agent and ship a safer next version. |
| Light maker guidance | One unified platform flow ([ADR-0003](docs/adr/0003-one-flow-over-two-maker-routes.md)): starter templates, short agent-neutral `AGENTS.md` conventions, and clear plain-language feedback from the gate—without trying to own the coding-agent experience. |

### Differentiation

- **Agent-neutral, standard code:** Makers keep using Claude Code, Cursor, Codex, or whatever comes next; the company owns plain Git repositories instead of being locked into a proprietary builder (Lovable, Replit, Retool, Superblocks).
- **Scanning & governance gate:** Addresses the main concern of IT, operations, and even platform teams—knowing what employee-built tools do and catching secrets or broken behaviour before colleagues rely on them.
- **Workplace collaboration & continuity:** Built for colleagues to discover tools, suggest improvements without coding, and keep tools alive across handovers—not just raw app hosting (Posit Connect, Railway, Streamlit Cloud).

### Tool shape

- **V1 default: web app**, run centrally behind company SSO. The platform treats a tool as a standard runnable web process rather than forcing one framework.
- **Later (if validated): command-line / offline tools** for tasks a browser cannot reach (e.g., local network equipment over SSH/SNMP).

### Rules and enforcement

Rules stay agent-neutral and live in three layers:

| Layer | Mechanism | Nature |
| --- | --- | --- |
| Light guidance | Starter templates and a short, hand-written `AGENTS.md` | Advisory |
| Optional procedures | Agent Skills (`SKILL.md`) or MCP submit tool | Advisory, repeatable |
| Enforcement | The **Gate** (scans + checks), scoped submit-only credentials for agents, platform release permissions, no production secrets in repos | Hard |

Anything that matters lives in the bottom layer. Prompts and skills help makers pass the gate faster; they are never the security boundary.

## Decisions that drive the design

- **Turnkey over six open slots:** Target companies without a platform team with batteries-included defaults ([ADR-0001](docs/adr/0001-turnkey-tool-hub-over-open-slots.md)).
- **Git under the hood, two intake paths:** Repo connection alongside CLI/MCP push; releasing always in the platform UI ([ADR-0002](docs/adr/0002-git-backed-intake-via-repo-or-push.md)).
- **One flow over two maker routes:** Drop the separate guided-workflow track; keep guidance light via templates and gate feedback ([ADR-0003](docs/adr/0003-one-flow-over-two-maker-routes.md)).
- **An agent never releases:** Enforced through platform permissions and scoped tokens, never by instructions.
- **Sample data by default:** Tools are built and checked with sample/test data; real company data and secrets are kept out of repos and bound to roles, not individuals.
- **Metrics serve tool quality, never maker ranking.**

## Non-goals and parked for V1

- Building our own coding agent, IDE, or low-code visual builder.
- Managing remote build workspaces (cloud VMs, Coder, Eclipse Che) or vendor-specific launchers ("Open in Claude" SSH links).
- A separate "guided workflow" product track or further simulated-maker prompt rehearsals.
- Requiring companies to wire up six open infrastructure slots before getting value.
- Long-running background services and scheduled jobs (for now).

## Phases

```mermaid
flowchart LR
    subgraph p1["Now: validate & shape V1"]
        direction TB
        val["Interviews with companies<br/>(makers + IT/ops buyers)"] --> intake["Pick first intake path<br/>(repo connect vs. CLI/MCP)"]
        intake --> spec["Thin V1 architecture<br/>& clickable prototype"]
    end
    subgraph p2["Next: V1 turnkey tool hub"]
        v1["Intake + Gate (scan & checks) +<br/>Draft preview + UI Release +<br/>SSO Catalog + Ownership & Suggestions"]
    end
    subgraph p3["Later"]
        later["Second intake path, CLI/offline tools,<br/>platform-team/IT scan integrations,<br/>deeper signals & rollbacks"]
    end
    p1 --> p2 --> p3
```

## Open questions to validate next

1. **First intake path for V1:** Among target early-adopter companies, do makers already work in GitHub/GitLab, or do most build locally without Git (favoring CLI/MCP push first)?
2. **Buyer & willingness to pay:** Who signs off on a commercial tool hub in a company without a platform team (operations lead, IT manager, founder/director), and what triggers the purchase—enabling sharing, or scanning/controlling shadow AI apps?
3. **Minimum credible Gate:** Which checks and scans make an IT/ops buyer trust an employee-built tool enough to put it behind company login without slowing makers down?
4. **Deployment model:** Hosted SaaS vs. single-command self-hosted (open-core) for companies sensitive about internal data?
5. **Non-web tools:** How frequent are CLI/offline tools in practice outside the initial discovery cases?

## Repo

| Path | Content | Status / Language |
| --- | --- | --- |
| [GLOSSARY.md](GLOSSARY.md) | Canonical domain terminology | Active (Dutch) |
| [docs/adr/](docs/adr/) | Architecture and product decisions | Active (English) |
| [docs/agents/](docs/agents/) | Agent-skill configuration: issue tracker, labels, domain docs | Active (English) |
| [docs/discovery/vergelijkbare-oplossingen.md](docs/discovery/vergelijkbare-oplossingen.md) | Comparable products, agent steering research, and real-world pain points | Reference; open-slots section superseded by ADR-0001 (Dutch) |
| [docs/discovery/personas.md](docs/discovery/personas.md) | Initial personas and early discovery notes | Reference; two-route and open-slots framing superseded (Dutch) |
| [docs/discovery/demo-tool-findings.md](docs/discovery/demo-tool-findings.md) | Lessons from building [measurement-file-demo](https://github.com/clementpeleman/measurement-file-demo) (now a starter-template / test fixture) | Reference (English) |
| [docs/discovery/bouwomgevingen-onderzoek.md](docs/discovery/bouwomgevingen-onderzoek.md) | Earlier exploration of build workspaces, Coder, and Claude SSH links | Parked for V1 — see ADR-0001 & ADR-0003 (Dutch) |
| [docs/discovery/proeven-onderzoek.md](docs/discovery/proeven-onderzoek.md) | Earlier research on simulated makers, beginner friction, and SSH trials | Parked for V1 — see ADR-0003 (Dutch) |
| [docs/trials/](docs/trials/) | Earlier Phase 1 guided-maker assignments, rehearsal harness (`rehearse.py`), and 22 rehearsal logs | Parked for V1 — kept as historical reference (English) |

Issues and specs live in GitHub Issues for `clementpeleman/Tooling-Harness`.
