---
status: accepted
---

# Git-backed intake via repo connection or CLI/MCP push

Every **Tool** in the **Toolplatform** needs version history, clear diffs for the **Controlepoort** (security scan and automated checks), safe rollback, and the ability for a **Bijdragende maker** to continue another colleague's work without vendor lock-in. At the same time, requiring non-developers in companies without a platform team to manage GitHub accounts, branches, and pull requests creates unnecessary friction and misclick risk.

We therefore use **Git under the hood** for every tool, exposed through two intake paths that feed the same **Controlepoort**:

1. **Connect an existing Git repo** (e.g., GitHub/GitLab) for makers and teams who already work in Git.
2. **CLI or MCP push** into platform-managed Git storage for makers whose coding agent can submit a **Conceptversie** with one command, without the maker touching Git or pull request UIs.

In both paths, submitting only creates a **Conceptversie**. **Vrijgeven** always happens deliberately by an authorized person in the platform UI—never by an agent and never by asking a non-developer to avoid clicking "Merge pull request" in GitHub.

## Consequences

- Code always stays standard, exportable Git repositories with no proprietary lock-in.
- Agents only ever receive scoped credentials to submit a **Conceptversie**; release authority is enforced by the platform's own permissions and UI.
- For V1 implementation, we pick one primary intake path first based on early-adopter validation, while designing the internal model around Git so the second path plugs into the exact same gate.
- *Refined by [ADR-0004](0004-eu-sovereign-governance-and-secretless-v1.md):* V1 ships CLI/MCP push alongside a platform-hosted bare Git remote (`draft/*` branches, protected `main`), while external GitHub/GitLab two-way sync is deferred until after V1.
