# Tooling Harness

A tool platform for companies where domain experts (not developers) build tools with AI coding agents and share them with colleagues. The repo currently holds discovery, decisions and the preparation of two trials. There is no platform code yet.

Discovery docs and the domain glossary are written in Dutch. This README uses English names; the table below maps them to the canonical terms in [GLOSSARY.md](GLOSSARY.md).

| English (this README) | Glossary term |
| --- | --- |
| Tool platform | Toolplatform |
| Maker | Maker |
| User | Gebruiker |
| Draft version | Conceptversie |
| Release | Vrijgeven |
| Tool catalog | Tooloverzicht |
| Tool owner | Toolverantwoordelijke |
| Tool permissions | Toolrechten |
| Company setup | Bedrijfsinrichting |
| Own workflow | Eigen werkwijze |
| Guided workflow | Begeleide werkwijze |
| Offline use | Offlinegebruik |

## Problem

With an agent, a domain expert builds a working tool in an afternoon. The tool then gets stuck on the maker's laptop: colleagues cannot reach it, nobody knows it exists, IT does not know what data it touches, and when the maker leaves it slowly dies. Building is no longer the bottleneck. Sharing, ownership and maintenance are. See [comparable solutions and pain points](docs/discovery/vergelijkbare-oplossingen.md) (Dutch).

## System boundary

The tool platform is the flow from idea to shared tool, plus ownership and signals. The company fills in the infrastructure itself through its company setup.

```mermaid
flowchart LR
    maker(["Maker<br/>own or guided workflow"])
    agent["Coding agent"]
    user(["User"])

    subgraph platform["Tool platform"]
        direction LR
        draft["Draft version"]
        release["Release"]
        catalog["Tool catalog"]
        ownership["Ownership<br/>tool owner + backup"]
        signals["Signals<br/>feedback, failing checks,<br/>missing owner"]
    end

    subgraph setup["Company setup: open slots"]
        direction LR
        idp["Identity (SSO)"]
        git["Code hosting"]
        ws["Workspace"]
        vendor["Agent"]
        run["Runtime"]
        data["Data and secrets"]
    end

    maker --> agent
    agent -- "checks pass" --> draft
    maker -- "deliberate action" --> release
    draft --> release
    release -- "permissions" --> catalog
    catalog --> user
    user -- "feedback" --> signals
    signals --> ownership
    ownership -. "maintenance" .-> maker

    platform --- setup
```

### Core (owned by the platform)

| Component | Responsibility |
| --- | --- |
| Draft version | Prepare a version to try out, only when checks pass. Not visible in the tool catalog. |
| Release | Deliberate action by an authorized maker. An agent never releases; this is enforced through permissions, not instructions. |
| Tool catalog | Discoverability of deliberately shared tools: purpose, usage, contact. Must not become a tool graveyard. |
| Ownership | Every shared tool has a tool owner and a backup. A missing owner is itself a signal. |
| Signals | User feedback, failing checks, missing owner. Maintenance is triggered by signals. |
| Tool permissions | Who may use or contribute to a tool, per person or team. |

### Open slots (filled by the company)

| Slot | Contract towards the platform (proposal) | First implementation (proposal) |
| --- | --- | --- |
| Identity | OIDC; groups for permissions | One OIDC provider |
| Code hosting | Git host with branch protection and CI | GitHub |
| Workspace | Project folder with an isolated environment, reachable by the agent | Undecided: local or VM over SSH |
| Agent | Reads `AGENTS.md` and Agent Skills | Claude (first vendor) |
| Runtime | Runs a web app on a port behind SSO | Undecided |
| Data and secrets | Approved connectors; secrets bound to a role, never in the repo | Undecided |

Rule: exactly one supported implementation per slot to start with. Every additional implementation is integration work, and the platform must not turn into an integration project.

### Tool shape

- **Default: web app**, run centrally behind SSO. The framework is free; the platform only knows "a process on a port".
- **Secondary: command-line tool**, for what a web app cannot do (for example talking to equipment on the local network over SSH or SNMP). Distributed with `uv tool install` from the company's code hosting.
- **No PWA** as a substitute: a browser cannot speak SSH, SNMP or raw TCP.

### Two entry routes, one set of rules

- **Own workflow:** the maker keeps their own agent and tools and uses the platform to share according to the company rules.
- **Guided workflow:** the maker works in a prepared environment and is guided mainly by the coding agent. The platform guards what an agent cannot: who is accountable, which tools exist, whether something is broken.

Both routes follow the same rules. The rules are agent-neutral and live in three layers:

| Layer | Mechanism | Nature |
| --- | --- | --- |
| Instructions | Short, hand-written `AGENTS.md` | Advisory |
| Procedures | Agent Skills (`SKILL.md`), loaded only when used | Advisory, repeatable |
| Enforcement | Checks in CI, branch protection, permissions, no secrets in the workspace | Hard |

Anything that matters lives in the bottom layer. Instructions and hooks help; they do not guarantee.

## Phases

```mermaid
flowchart LR
    subgraph p1["Phase 1: trials (now)"]
        direction TB
        shared["Demo tool, checks, rules"] --> own["Own route, local"]
        own --> vm["VM exploration"]
        vm --> choice["Choose workspace<br/>for guided trial"]
        choice --> guided["Guided trial"]
    end
    subgraph p2["Phase 2: first platform version"]
        core["Platform core<br/>one implementation per slot"]
    end
    subgraph p3["Later"]
        later["Open in Claude, feedback frame,<br/>metrics, CLI distribution"]
    end
    p1 --> p2 --> p3
```

### Phase 1: trials (now)

No platform code. Goal: learn whether both routes can follow the same rules, and whether domain experts' tools are mostly web apps. Spec: [issue #1](https://github.com/clementpeleman/Tooling-Harness/issues/1) (Dutch).

| Deliverable | Content |
| --- | --- |
| Demo tool | Streamlit app for measurement files: upload, summary, chart, editable table, plain-language errors. Generated sample data; no code or data from any employer. |
| Checks | Tests on the behaviour of the whole app (Streamlit `AppTest`). One command locally, the same in CI. This is the only test seam. |
| Rules | `AGENTS.md`, a "prepare draft version" skill, branch protection, CI. |
| Trial material | Six tasks with a fixed starting state, a persona for a simulated maker, an observation protocol. |
| Human work | Own route locally, exploration with one cloud VM for the guided route, interviews with domain experts. |

In the trials a draft version is: a `draft/<short-name>` branch with passing checks, a plain-language summary written by the agent, and the running app to try out.

### Phase 2: first platform version (after the trials)

The core above, with one implementation per slot. What exactly is shared between the two routes follows from the trials.

### Later

"Open in Claude" button with a company account, a feedback frame for users, limited metrics, help from a colleague when a maker is stuck, distribution of CLI tools, more implementations per slot.

## Decisions that drive the design

- An agent never releases. Enforced through permissions.
- Agent-neutral: `AGENTS.md`, Agent Skills, enforcement outside the agent. Only the "open" button differs per vendor.
- The agent works with sample and test data by default. Real systems only through the company setup; no production secrets in the workspace.
- An agreed stack is acceptable. The company chooses it.
- Metrics serve the quality of the guidance and of the tool, never the ranking of makers.

## Non-goals

- A coding agent or low-code builder of our own.
- A cross-agent governance layer built on hooks; that already exists commercially.
- Long-running services and scheduled background jobs (for now).
- Developing offline. Using some tools offline is in scope.

## Open questions and hypotheses

- **Differentiation from existing products** (RootCX, Superblocks, OutSystems, Retool): are domain experts' tools often not web apps, and do companies prefer to keep the code under their own control? If not, an existing product is the honest answer for many companies.
- Workspace for the guided route: local or managed (VM, Coder, container)?
- Runtime and SSO integration: which first implementation?
- How do changes to the company setup propagate to existing tools?

## Repo

| Path | Content (all in Dutch) |
| --- | --- |
| [GLOSSARY.md](GLOSSARY.md) | Domain language |
| [docs/discovery/personas.md](docs/discovery/personas.md) | Personas and confirmed starting points |
| [docs/discovery/bouwomgevingen-onderzoek.md](docs/discovery/bouwomgevingen-onderzoek.md) | Build environments, trial scope, plans after the trials |
| [docs/discovery/proeven-onderzoek.md](docs/discovery/proeven-onderzoek.md) | Research for the trials: simulated makers, beginners, Claude Desktop over SSH, accounts |
| [docs/discovery/vergelijkbare-oplossingen.md](docs/discovery/vergelijkbare-oplossingen.md) | Steering agents, comparable products, pain points |
| [docs/discovery/demo-tool-findings.md](docs/discovery/demo-tool-findings.md) | What building the demo tool taught us for the trials and the maker assignments |
| [docs/trials/maker-assignments.md](docs/trials/maker-assignments.md) | The six maker assignments, their starting states, and how to set up and reset a session (in English) |
| [docs/trials/simulated-maker.md](docs/trials/simulated-maker.md) | Dress rehearsal with a simulated maker: persona, script, limits (in English) |
| [docs/trials/observation-protocol.md](docs/trials/observation-protocol.md) | Template to fill in per session and per assignment (in English) |
| [docs/trials/sessions/](docs/trials/sessions/) | Filled-in protocols and transcripts of sessions and rehearsals (in English) |
| [docs/agents/](docs/agents/) | Agent-skill configuration: issue tracker, labels, domain docs |

Workflow: sharpen an idea with `/grill-with-docs`, write a spec with `/to-spec`, split it with `/to-tickets`, build ticket by ticket with `/implement`. Issues and specs live in GitHub Issues.
