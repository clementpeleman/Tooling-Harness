# Research: CLI and MCP Push Intake into Platform-Managed Git

- **Issue:** [#122 — Research CLI and MCP push intake into platform-managed Git](https://github.com/clementpeleman/Tooling-Harness/issues/122)
- **Parent:** [#119 — Wayfinder: V1 core spec for the Tool platform](https://github.com/clementpeleman/Tooling-Harness/issues/119)
- **Informs:** [#127 — Define the V1 intake contract, manifest (`tool.toml`), and supported runtimes](https://github.com/clementpeleman/Tooling-Harness/issues/127)
- **Domain terms:** Toolplatform, Maker, Contributing maker (Bijdragende maker), Gate (Controlepoort), Draft version (Conceptversie), Release (Vrijgeven) — see [GLOSSARY.md](../../GLOSSARY.md) and [ADR-0002](../adr/0002-git-backed-intake-via-repo-or-push.md).

---

## Executive Recommendation

For V1 CLI and MCP push intake into platform-managed Git, build **one thin, self-contained native CLI binary** (Go or Rust—zero local Git, Python, or Node runtime required) that serves both terminal users (`th submit`, `th login`, `th status`) and coding agents via a **local `stdio` MCP subcommand (`th mcp`)**:

1. **MCP transport — local `stdio`, not remote Streamable HTTP:** A remote MCP server cannot read files off the Maker's disk without forcing the LLM to copy the entire project into JSON tool arguments (blowing context limits, corrupting binaries, risking `.env` exposure to the model provider, and defeating deterministic ignore rules). All three target clients (**Claude Code**, **Cursor**, **OpenAI Codex**) have first-class local `stdio` support. Reserve remote Streamable HTTP MCP (with OAuth 2.1 + RFC 9728) for future cloud-only read/collab workflows (catalog search, reading Suggestions).
2. **Git ingestion — filtered archive upload → server-side `git fast-import` onto a bare repo, not client-side Git smart-HTTP:** Package the local folder as a deterministic `tar.zst` (or `tar.gz`) archive over HTTPS and stream validated entries directly into `git fast-import` on a platform-managed bare repository onto an isolated draft ref (`refs/drafts/<draft-id>` or `refs/heads/draft/<draft-id>`), parenting off the previous released/draft commit for clean diffs. This eliminates local Git installation/configuration friction for non-developers (especially macOS Xcode CLT prompts and Windows), prevents pushing leaked secrets from local `.git` history, and avoids extracting untrusted archives to a server working tree (structurally eliminating Zip Slip and symlink traversal).
3. **Auth & Release boundary — OS keychain + submit-only scoped token, never in MCP config files:** Authenticate once via `th login` using **OAuth 2.0 Loopback + PKCE (RFC 8252)** with automatic **Device Authorization Grant (RFC 8628)** fallback, storing a refreshable, short-lived token in the OS credential store (macOS Keychain / Windows Credential Manager / Linux Secret Service). Scope the token strictly to `draft:submit` and `draft:read`. Enforce **Release (Vrijgeven)** exclusively via an interactive human SSO browser session + RBAC in the platform UI; submit-only tokens are rejected by all release and permission endpoints at the API authorization layer.
4. **Secret & artifact exclusion — 3-layer defense-in-depth:** Evaluate a **mandatory, non-overridable client deny-list** (`.git/`, `.env*` except `.env.example`/`.env.sample`, private keys, `.venv/`, `node_modules/`, caches) *after* `.gitignore` / `.toolignore` so `!` negation rules can never re-include secrets; prune ignored directories during traversal using a Git-parity walker; drop symlinks/special files and enforce size/count caps; and re-validate on the server before `git fast-import`, leaving the **Gate** as the hard security boundary.
5. **Progress & failure feedback — SSE backend + bounded-wait MCP tools:** Stream Gate stages from `GET /v1/drafts/{id}/events` (SSE with `Last-Event-ID`). In the CLI, render live progress and return clear exit codes + preview URL + Release UI link. In MCP, expose 3 compact tools (`check_submission_files`, `submit_draft`, `get_draft_status`): `submit_draft` forwards SSE events as MCP `notifications/progress` while waiting up to a **bounded ~45s window** (safely under Codex's 60s default `tool_timeout_sec` and IDE bridge caps), returning a clean `running` handle for `get_draft_status` if the Gate takes longer, and returning both `structuredContent` (typed plain-language findings + preview/release URLs) and readable text `content`.

---

## 1. MCP Transport & Client Support Across Claude Code, Cursor, and Codex

### 1.1 Local `stdio` Wrapper vs. Remote Streamable HTTP

The MCP `2025-11-25` specification defines two standard transports: **`stdio`** (host spawns a local subprocess communicating via newline-delimited JSON-RPC 2.0 on stdin/stdout, logging to stderr) and **Streamable HTTP** (single remote HTTPS endpoint accepting JSON-RPC `POST` requests with JSON or SSE responses, protected by OAuth 2.1 + RFC 9728 Protected Resource Metadata + RFC 8707 Resource Indicators) [1][2].

| Criterion | Local `stdio` (`th mcp` subcommand in CLI) | Remote Streamable HTTP MCP |
| --- | --- | --- |
| **Local filesystem access** | Direct local read of the Maker's project folder; files stream directly from disk to platform HTTPS intake without entering the LLM context window. | **None.** Server runs in the cloud; the coding agent would have to read every file into LLM context and pass contents as JSON tool arguments. |
| **Token cost & binary files** | Zero file-content tokens sent to the LLM; handles arbitrary UTF-8 and binary assets (CSV/Excel sample fixtures, icons, fonts) natively. | High token cost, context-window exhaustion on medium projects, base64 bloat/corruption on binaries. |
| **Secret-leak surface (LLM provider)** | Deterministic local ignore engine filters `.env` and keys *before* reading; the agent never has to open secret files to upload a project. | High risk: an agent reading files to pass to a remote MCP tool can inadvertently read `.env` or keys into the LLM prompt/transcript. |
| **Authentication UX** | Reuses the single `th login` token in the OS keychain; works identically across CLI and all 3 agents with zero token duplication in config files. | Uses MCP OAuth 2.1 browser flow (`claude /mcp`, Cursor OAuth, `codex mcp login`) per client—great UX for cloud-only tools, but requires implementing DCR/CIMD/RFC 9728 per host quirk. |
| **Installation footprint** | Requires installing one thin binary (`th`), which non-developers also want for `th login` and manual `th submit`. | Zero local install, only a URL in client config. |
| **Verdict for V1 folder intake** | **Recommended (required for local folder upload).** | **Not viable for local folder upload.** Keep as an optional future surface for cloud-only tools (listing tools, reading Suggestions, inspecting Gate history from web agents). |

### 1.2 Client Capability & Configuration Matrix

Primary documentation for **Claude Code** [3], **Cursor** [4], and **OpenAI Codex** [5][6] shows uniform support for local `stdio` MCP servers, with important differences in config paths, timeouts, and tool limits:

| Capability / Detail | Claude Code | Cursor | OpenAI Codex (CLI / IDE) |
| --- | --- | --- | --- |
| **User-level config** | `~/.claude.json` (via `--scope user`) | `~/.cursor/mcp.json` | `~/.codex/config.toml` (`[mcp_servers.<name>]`) |
| **Project-level config** | `.mcp.json` (`--scope project`) | `.cursor/mcp.json` | `.codex/config.toml` (trusted projects only) |
| **CLI setup command** | `claude mcp add --transport stdio toolplatform -- th mcp` | Settings UI, `mcp.json`, or `vscode.cursor.mcp.registerServer` extension API | `codex mcp add toolplatform -- th mcp` |
| **Transports supported** | `stdio`, `http` (`streamable-http`), legacy `sse` | `stdio`, Streamable HTTP (`url`), legacy SSE | `stdio`, Streamable HTTP (`url`) |
| **Remote auth supported** | OAuth 2.0/2.1 via `/mcp`, static `--header` | OAuth (DCR/browser callback), static `headers` with `${env:VAR}` | OAuth 2.1 (DCR + CIMD) via `codex mcp login`, `bearer_token_env_var` |
| **Default tool timeout** | Long default; overridable via `MCP_TOOL_TIMEOUT` (ms) or per-server `"timeout"` in `.mcp.json` | Governed by IDE extension host timeout; long silent calls risk bridge drops | **`tool_timeout_sec = 60`** (default 60s), `startup_timeout_sec = 10` |
| **`notifications/progress` & timeout reset** | Supported in SDK/client; timeout reset behavior has had version-specific caveats | Supported at protocol layer; chat UI rendering and idle drops vary across versions | Supported; hard `tool_timeout_sec` still applies unless explicitly raised |
| **`roots/list` workspace scope** | Negotiates workspace roots during initialization | Passes workspace folder context (also supports `${workspaceFolder}` in `mcp.json`) | Scopes execution to trusted project directory |
| **Active tool count limit** | Practical context budget (keep small) | **~40 active tools cap** across all MCP servers | Supports `enabled_tools` / `disabled_tools` filtering |
| **Approval / safety model** | Per-tool permission prompts; project `.mcp.json` requires user trust approval | Prompts before MCP tool calls unless allowlisted | Configurable `default_tools_approval_mode` (`prompt`, `writes`, etc.) |

**Design implications from this matrix:**
- Keep the MCP server to **3 tools total** so it barely dents Cursor's ~40-tool active cap and minimizes prompt overhead across all three agents.
- **Never rely on raising `tool_timeout_sec` or `MCP_TOOL_TIMEOUT`** on a Maker's machine—design `submit_draft` to return well within Codex's **60-second default**.
- **Never rely exclusively on `roots/list`** to locate the project directory (MCP `roots` support varies and is shifting in newer stateless MCP directions [1]): accept an optional `directory` parameter, falling back to `roots/list` if advertised, then the process working directory (or `${workspaceFolder}`).
- Provide a one-command installer `th mcp install` (or explicit setup instructions) that registers `th mcp` in `~/.claude.json`, `~/.cursor/mcp.json`, and/or `~/.codex/config.toml` without embedding any credentials in those files.

---

## 2. Pushing into Platform-Managed Git: Archive Upload vs. Git Smart-HTTP

Per [ADR-0002](../adr/0002-git-backed-intake-via-repo-or-push.md), every tool lives in a standard Git repository under the hood so code stays diffable, auditable, portable, and shared cleanly with the GitHub/GitLab repo-connect path. The intake decision is **how bytes travel from the Maker's laptop into that bare Git repository**.

### 2.1 Comparison: Filtered Archive Upload vs. Git Smart-HTTP Push

| Dimension | Filtered Archive Upload → Server-Side Git Commit | Git Smart-HTTP Push (`git-http-backend` + `pre-receive`) |
| --- | --- | --- |
| **Requires local `git` binary?** | **No.** Works out of the box on clean Windows and macOS laptops (avoids macOS Xcode Command Line Tools popup and Windows Git install). | **Yes** (unless bundling a heavy embedded Git client in the CLI, which still needs a local repo/index). |
| **Requires local `.git` repo & Git config?** | **No.** Works on any plain local folder with zero `git init`, `user.name`, `user.email`, or branch management. | **Yes.** Must initialize/manage a local repo, staging index, commit identity, and remote—or shadow-manage a hidden repo on disk. |
| **Risk of pushing old secrets from `.git` history** | **Eliminated.** `.git/` is excluded; only the filtered current working tree is uploaded and committed. | **High.** `git push` transmits all reachable ancestor commits, including `.env` files or API keys committed and deleted earlier in the Maker's local session. |
| **Enforcing `draft/*`-only refs** | **Native in API handler.** Server always writes to `refs/drafts/<draft-id>` (or `refs/heads/draft/<draft-id>`); client cannot name or force-push `main`/release refs. | Requires configuring `http.receivepack`, authenticating `REMOTE_USER`, and maintaining an airtight `pre-receive` hook that rejects any ref outside `refs/heads/draft/*` and rejects deletions [7][8]. |
| **Commit author authenticity** | **Server-attested.** Platform sets Git `author`/`committer` directly from the verified submit-token user identity. | Client controls commit headers; server must validate or rewrite in hooks (rewriting breaks commit SHAs). |
| **Diffs & lineage for Gate / Contributing makers** | **Clean linear lineage.** Server sets `from <parent-sha>` (the tool's current released commit or previous draft commit), producing clean diffs of exactly what changed. | Preserves noisy agent WIP commits unless squashed server-side; diverges easily if another Contributing maker shipped a newer version. |
| **Server-side archive security** | **Zero disk extraction** when streamed straight from tar reader → `git fast-import` stdin, eliminating Zip Slip and symlink traversal [9][10]. | Relies on `git-receive-pack` + `GIT_QUARANTINE_PATH` + `receive.maxInputSize` / `http.maxRequestBuffer` limits [7][8]. |
| **Bandwidth for repeated edits** | Slightly higher than Git delta packfiles for huge repos, but negligible for internal tools (typically 10 KB – 2 MB compressed with `zstd`/`gzip` once `node_modules`/`.venv` are excluded). Optional future optimization: hash-manifest upload (upload only changed blobs). | Efficient packfile deltas for large existing Git histories. |
| **Structured Gate streaming** | **Native HTTP + SSE.** `POST /v1/tools/{slug}/drafts` returns structured JSON (`draft_id`, `events_url`, `status_url`); client streams typed Gate events immediately. | `git-receive-pack` only returns unstructured `remote:` stderr text lines over sideband; synchronous Gate runs block the HTTP push until timeout. |

**Recommendation:** Use **Filtered Archive Upload → Server-Side Git Commit** as the sole V1 CLI/MCP push mechanism. Keep standard Git read-only clone (`git-http-backend` with `http.receivepack = false`) as an optional Phase 2 convenience for Contributing makers who already use Git and want to `git clone` an existing platform-managed tool locally.

### 2.2 Server-Side Bare Repo Commit Architecture (`git fast-import`)

Platform-managed repositories should be stored as **standard bare Git repositories** (`git init --bare`, or backed by a Git storage service that supports plumbing commits). When the intake API receives a `tar.zst` / `tar.gz` upload:

1. **Stream-validate the archive in memory** (never call `tar -x` or `tarfile.extractall()` on the host filesystem):
   - Decompress with a strict **uncompressed byte cap** (e.g., 50 MB) and **file count cap** (e.g., 5,000 entries) to defeat decompression bombs.
   - Normalize and validate every entry path: reject absolute paths, `..` segments, NUL bytes, Windows drive prefixes, duplicate normalized paths, and paths matching the server's mandatory deny-list (`.git/`, `.env`, private keys, etc.).
   - Accept **only regular files** (`TypeReg`); reject symlinks (`TypeSymlink`), hardlinks (`TypeLink`), FIFOs, and device nodes—structurally preventing Zip Slip and symlink-chain traversal (CWE-22, PEP 706 bypass classes like CVE-2025-4330) [10].
   - Map file permissions strictly to `100755` (if owner-executable) or `100644` (otherwise).
2. **Pipe validated entries directly into `git fast-import` against the bare repository** [9]:
   - Target an immutable, unique per-submission ref such as `refs/drafts/<draft-id>` (or `refs/heads/draft/<draft-id>`), avoiding concurrent-push races between two Makers.
   - Set `from <parent-commit-sha>` (the tool's current released commit, or the base draft commit supplied by the client) followed by `deleteall` and one `M <mode> inline <path>` + `data <byte-length>\n<bytes>` per file [9].
   - Set `author` and `committer` from the platform's authenticated user record and server UTC timestamp.
   - Pass `--done` and verify exit code `0`, then read the resulting commit SHA via `git rev-parse refs/drafts/<draft-id>`.
3. **Trigger the Gate on that exact commit SHA**—the identical contract used by the future GitHub/GitLab repo-connect path.
4. **On human Release (Vrijgeven) in the UI:** Atomically update `refs/heads/main` (or `refs/releases/v<N>`) to the approved draft's commit SHA via `git update-ref` with old-value compare-and-swap, recording who released it in platform audit logs.

#### Why `git fast-import` over `libgit2` or `go-git`?

| Backend | Memory & Throughput | Security / Maintenance | Verdict for V1 |
| --- | --- | --- | --- |
| **`git fast-import` (core Git plumbing)** | Streaming packfile writer; minimal RAM, highest throughput; zero working tree/index touched [9]. | Uses upstream Git directly (always current on packfile/ref formats); requires strict path/header escaping when emitting the stream (use length-prefixed `data <N>`, never delimiter `<<EOF`, and C-quote paths). | **Recommended for V1.** Simplest, safest, lowest memory, language-agnostic. |
| **`libgit2` (C library via bindings)** | Very fast, low memory when ODB caches are bounded; in-process. | Manual C memory/CGO footprint; lags upstream Git ref-backend features; requires careful sandboxing if parsing untrusted objects. | Viable if backend is Rust (`git2-rs`), but unnecessary complexity vs `fast-import`. |
| **`go-git` (pure Go)** | Higher GC/memory pressure on large trees and packfile writes. | Pure Go (no CGO), easy in-memory unit testing, but slower on bulk object writes. | Good for small unit-test fixtures; prefer `git fast-import` for production ingestion. |

> **Critical implementation detail for `git fast-import`:** Always use **exact byte-count `data <count>\n<raw-bytes>`** rather than delimited `data <<EOF`, and quote paths per the `git-fast-import` C-style quoting specification (rejecting newlines in filenames altogether) so untrusted file contents or filenames can never inject `fast-import` commands [9].

---

## 3. Authentication, Token Scoping, and the Hard Release Boundary

Per the project's security model ([README.md](../../README.md), [ADR-0002](../adr/0002-git-backed-intake-via-repo-or-push.md)): **"An agent never releases — enforced through platform permissions and scoped tokens, never by instructions."**

### 3.1 CLI Login Flow (RFC 8252 + RFC 8628)

Non-technical Makers authenticate once with `th login` against the company's SSO-backed Toolplatform:

1. **Primary flow — OAuth 2.0 Loopback + PKCE (RFC 8252 / RFC 7636)** [11]:
   - CLI binds an ephemeral localhost port (`http://127.0.0.1:<port>/callback`), generates a PKCE `code_verifier`/`code_challenge`, and opens the system browser to the platform's SSO login + consent screen.
   - Consent screen explicitly tells the Maker: *"Grant CLI/Agent permission to **submit Draft versions** and **view Gate results**. This credential **cannot Release** tools to colleagues."*
   - Browser redirects to loopback with an authorization code; CLI exchanges code + verifier for a scoped token pair.
2. **Automatic fallback — OAuth 2.0 Device Authorization Grant (RFC 8628)** [12]:
   - Triggered automatically when no local browser/loopback is available (SSH, WSL, containers, locked-down corporate firewalls, or `--device` flag), matching the UX established by GitHub CLI (`gh auth login`).
   - CLI prints a short user code (e.g., `ABCD-EFGH`) and verification URL; Maker approves in any browser; CLI polls until issued.

### 3.2 Credential Storage & Config Hygiene

- **Store tokens in the OS credential store** (macOS Keychain, Windows Credential Manager, Linux Secret Service / D-Bus via `go-keyring` or `keyring-rs`), with a `0600` encrypted/restricted file fallback only on headless Linux without a keyring daemon.
- **Never store tokens in `.mcp.json`, `.cursor/mcp.json`, or `.codex/config.toml`.** Project MCP config files are routinely committed to repos or read by coding agents. Because `th mcp` runs as a local `stdio` child process, it reads the submit-only token directly from the OS keychain on demand—the agent never even sees the raw bearer token string in its context or environment.
- Support `TH_SUBMIT_TOKEN` as an opt-in environment variable strictly for headless CI/automation, never as the default Maker path.

### 3.3 Capability Separation: Submit-Only Token vs. Human Release Session

| Action | Scoped Submit Token (`th` CLI / `th mcp`) | Platform Web UI (Human SSO Session) |
| --- | --- | --- |
| Upload archive & create Draft (`POST /v1/tools/{slug}/drafts`) | **Allowed** (`draft:submit` + tool contribute permission) | Allowed |
| Stream Gate progress & read findings (`GET /v1/drafts/{id}*`) | **Allowed** (`draft:read`) | Allowed |
| Open Draft preview URL | **No** (preview requires colleague/Maker SSO cookie in browser) | **Allowed** (behind company SSO) |
| **Release Draft to Catalog (`POST /v1/tools/{slug}/releases`)** | **Hard 403 Forbidden** (token `aud`/scope/token-type rejected) | **Allowed** (authorized Maker + explicit UI click + CSRF) |
| Edit Tool permissions, Tool owner, or Archive | **Hard 403 Forbidden** | **Allowed** (per RBAC) |

**Why this holds even under prompt injection:** Even if untrusted code or a malicious prompt tricks Claude Code, Cursor, or Codex into calling every available MCP tool—or into shelling out to `curl` with `TH_SUBMIT_TOKEN`—the platform authorization middleware rejects any API token with `token_use=agent_submit` (or missing interactive SSO session claims) on all Release, permission, and catalog endpoints. Short access-token lifetimes (e.g., 15–60 min) paired with rotating, revocable refresh tokens (visible and one-click revocable in the Maker's Platform UI settings) contain blast radius if a laptop is lost.

---

## 4. Reliably Excluding Local Secrets & Build Artifacts

Non-developers building with AI coding agents routinely work in folders containing `.env`, local `.venv/` (500+ MB), `node_modules/` (30,000+ files), SQLite test DBs, `.DS_Store`, or half-baked `.git/` repos. Relying solely on a Maker's `.gitignore` fails when no `.gitignore` exists, when an agent omits `.env` from `.gitignore`, or when a user adds `!.env` negation rules.

### 4.1 Three-Layer Defense-in-Depth

| Layer | Responsibility | Can Maker override? |
| --- | --- | --- |
| **Layer 1: Mandatory client deny-list** | Blocks VCS dirs, secret files, private keys, dependency/build caches, and OS junk. Evaluated **after** `.gitignore` / `.toolignore` so `!` negation rules **cannot** rescue blocked secrets. | **No** (except explicit safe allowlist: `.env.example`, `.env.sample`, `.env.template`). |
| **Layer 2: `.gitignore` + `.toolignore` walker** | Respects nested `.gitignore` rules per the official Git ignore specification [13], plus an optional `.toolignore` (same syntax, higher precedence than `.gitignore`—modeled on `.vercelignore` / `.assetsignore` [14][15]) for files that belong in local Git but not in the uploaded tool. | Yes (standard project ignore files). |
| **Layer 3: Server pre-import check + Gate** | Re-enforces Layer 1 path/filename deny-list, archive size/count caps, and non-regular-file rejection before `git fast-import`, then runs the full **Gate** secret/dependency/policy scanners on the committed tree. | **No** (hard enforcement boundary). |

### 4.2 Default Mandatory Deny-List (V1 Baseline)

| Category | Always Excluded Patterns | Safe Exceptions |
| --- | --- | --- |
| **Version control** | `.git/`, `.hg/`, `.svn/` | None |
| **Environment & secret files** | `.env`, `.env.*`, `*.env`, `.dev.vars`, `.secrets`, `secrets.json`, `secrets.yaml`, `credentials.json`, `service-account*.json` | `.env.example`, `.env.sample`, `.env.template` |
| **Keys & certificates** | `*.pem`, `*.key`, `*.p12`, `*.pfx`, `*.jks`, `id_rsa*`, `id_ed25519*`, `.ssh/`, `.aws/`, `.kube/` | None |
| **Package/registry credentials** | `.npmrc`, `.pypirc`, `.netrc`, `.docker/config.json` | None |
| **Dependencies & virtualenvs** | `node_modules/`, `.venv/`, `venv/`, `env/`, `__pypackages__/`, `.pnpm-store/`, `vendor/` (when lockfile-managed) | None |
| **Build & language caches** | `__pycache__/`, `*.pyc`, `.pytest_cache/`, `.mypy_cache/`, `.ruff_cache/`, `.next/`, `.nuxt/`, `.svelte-kit/`, `dist/`, `build/`, `target/`, `.turbo/`, `.parcel-cache/`, `.cache/` | None |
| **OS & editor noise** | `.DS_Store`, `Thumbs.db`, `desktop.ini`, `.idea/`, `*.swp`, `*.swo` | None |
| **Local databases / dumps** | `*.sqlite`, `*.sqlite3`, `*.db`, `*.dump`, `*.bak` | Explicitly placed under `sample_data/` (subject to size cap & Gate PII/secret scan) |

### 4.3 Walker & Archive Implementation Rules

- **Use a Git-parity directory-pruning walker** (e.g., BurntSushi's Rust `ignore` crate [16], or an equivalent Go walker that evaluates directory patterns *before* `readdir`). Unlike flat string matchers (naive Python `pathspec` or npm `ignore` usage), pruning excluded directories at traversal time means `node_modules/` and `.venv/` are never descended into—making packaging sub-second even on huge folders and matching Git's exact rule that a child `!` pattern cannot re-include files under an ignored parent directory [13][16].
- **Strict archive hygiene:**
  - Do **not** follow symlinks; omit symlinks, hardlinks, sockets, FIFOs, and device files (warn in submission summary if any symlinks were skipped).
  - Sort paths lexicographically and normalize tar `mtime`/UID/GID so identical working trees produce identical archives and clean Git trees.
  - Enforce default caps client-side and server-side: e.g., **max 5,000 files**, **max 10 MB per file**, **max 50 MB uncompressed total** (configurable per company later).
- **Transparent preflight summary:** Before uploading (and on-demand via `th submit --dry-run` or MCP `check_submission_files`), report included file count, compressed/uncompressed size, and a grouped count of excluded items (e.g., *"Excluded: `.env` (secret), `.venv/` (virtualenv), `node_modules/` (dependencies)"*) plus a fast client-side warning if high-confidence secret patterns are spotted in included files—giving immediate feedback without replacing the server-side Gate.

---

## 5. Streaming Gate Progress, Plain-Language Failures, and Preview URLs

### 5.1 Platform HTTP Intake & Streaming Contract

Keep the CLI and MCP server completely thin by putting all state, streaming, and plain-language formatting on the platform API:

1. **`POST /v1/tools/{slug}/drafts`** (multipart or `application/zstd` + JSON headers, `Authorization: Bearer <submit-token>`):
   - Validates archive stream → runs `git fast-import` to `refs/drafts/<draft-id>` → enqueues Gate run.
   - Returns **`202 Accepted`**:
     ```json
     {
       "draft_id": "drf_01J...",
       "tool_slug": "measurement-converter",
       "commit_sha": "a1b2c3d...",
       "status": "running",
       "events_url": "/v1/drafts/drf_01J.../events",
       "status_url": "/v1/drafts/drf_01J..."
     }
     ```
2. **`GET /v1/drafts/{draft_id}/events`** (`Accept: text/event-stream`, supports `Last-Event-ID`):
   - Streams structured SSE events as Gate stages execute:
     - `stage_update`: `{ "step": 2, "total_steps": 5, "stage": "secret_scan", "message": "Scanning 42 files for leaked secrets..." }`
     - `completed`: full Gate verdict payload (passed/failed, checks array with plain-language explanations + file/line + suggested fix, `preview_url` if passed, `release_ui_url` pointing to the Platform UI).
3. **`GET /v1/drafts/{draft_id}`** (`application/json`):
   - Idempotent snapshot endpoint used on reconnect or MCP `get_draft_status` polling.

### 5.2 Terminal CLI Experience (`th submit`)

- Opens the SSE stream right after `202 Accepted` and renders incremental progress (spinner/stage checklist on TTY; clean line-by-line log when non-TTY; `--json` outputs the final structured payload).
- **On Gate pass (exit code `0`):** prints concise check summary, **Draft preview URL** (behind SSO), and **Review & Release URL** with explicit copy: *"Draft ready. Open the link above in your browser to preview and click Release when ready."*
- **On Gate failure (exit code `2`; distinct from auth/network error exit code `1`):** prints each failing check in plain language with file/line and concrete fix guidance (e.g., *"Found an AWS access key in `app.py:14`. Move it to a tool secret in the platform settings and use sample data locally."*).

### 5.3 MCP Agent Experience (Solving Cross-Client Timeout & Rendering Quirks)

Under MCP `2025-11-25`:
- Servers emit `notifications/progress` (`progressToken`, `progress`, `total`, `message`) when the client includes `_meta.progressToken` [1][17].
- **Crucial caveat:** Resetting request timeouts on progress notifications is **`MAY` (optional)** in the spec [17], Codex enforces a **60-second default `tool_timeout_sec`** [5][6], Cursor's IDE bridge can drop long idle tool calls [4], and MCP `tasks` (`tasks/get`, `notifications/tasks/status`) is still **experimental** in `2025-11-25` and not uniformly supported across Claude Code, Cursor, and Codex [17].

Therefore, expose **3 small, well-annotated MCP tools** using a **bounded-wait + status-poll pattern**:

| MCP Tool | Annotations | Behavior |
| --- | --- | --- |
| `check_submission_files` | `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false` | Dry-run of the local directory walker: returns included file count/size, grouped exclusions, and any local preflight warnings. |
| `submit_draft` | `readOnlyHint: false`, `destructiveHint: false`, `idempotentHint: false`, `openWorldHint: true` | Packages & uploads the local folder, opens the SSE stream, forwards each `stage_update` as `notifications/progress` (if `progressToken` present), and waits up to **`wait_seconds` (default `45`, max `50`)**. If the Gate finishes within 45s (common case for small tools), returns the full final verdict in one turn. If still running at 45s, returns `status: "running"` with `draft_id`, completed stages so far, and explicit instruction to call `get_draft_status`. |
| `get_draft_status` | `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true` | Resumes SSE streaming for up to `wait_seconds` (default `45`), emitting `notifications/progress`, and returns either the updated `running` state or the final Gate verdict + URLs. |

**Structured output & `isError` conventions (MCP `2025-06-18`+):**
- Define a strict `outputSchema` and return **both** `structuredContent` (typed JSON: `status`, `draft_id`, `commit_sha`, `preview_url`, `release_ui_url`, `can_agent_release: false`, `checks: [{ id, status, title, plain_explanation, file, line, suggested_fix }]`) **and** a concise human/agent-readable `content` text block for backwards compatibility with any client that ignores `structuredContent` [18].
- **Set `isError: false` when the Gate rejects a Draft.** A failed Gate check is a *normal, expected workflow outcome* with structured remediation instructions for the agent to fix and re-submit. Reserve `isError: true` strictly for execution failures (not logged in, invalid directory, network/5xx error) [18].

---

## 6. Open Caveats & Inputs for #127

1. **CLI implementation language (Go vs. Rust):** Both compile to a single zero-dependency static binary for macOS/Windows/Linux and have mature OS-keychain libraries (`go-keyring` / `keyring-rs`) and MCP SDKs. Rust gives BurntSushi's `ignore` crate (gold-standard `.gitignore` parity) out of the box; Go gives ultra-fast cross-compilation and simple `archive/tar` + `net/http` SSE handling (needs careful `.gitignore` directory-pruning library choice). Decide alongside the platform backend stack in #127.
2. **Tool identification (`tool.toml` vs. first-time submission):** Decide in #127 how `th submit` knows *which* tool slug a local folder maps to (e.g., `slug` in `tool.toml`, or interactive/flag creation of a new tool on first submit).
3. **Sample data vs. real data heuristics:** Blocking `*.sqlite`/`*.db` unconditionally is easy, but Makers legitimately bundle small `.csv`/`.xlsx` sample fixtures. #127 should define a clean convention (e.g., `sample_data/` folder + file-size cap) so the CLI warns on unexpectedly large data files without blocking legitimate test fixtures.
4. **Corporate TLS proxies & MDM distribution:** Companies without a platform team still often run corporate SSL inspection proxies or restrict unsigned executables on Windows/macOS. Plan for OS trust-store CA loading (`HTTP_PROXY`/`HTTPS_PROXY` + native root CAs) and signed macOS/Windows binaries (Homebrew/winget/direct installer).
5. **Re-submitting after a colleague's edit (optimistic conflict handling):** If Contributing maker B released v3 while Maker A was editing v2 locally, sending `base_commit_sha` (recorded in `.toolplatform/state.json`, excluded from upload) lets the platform warn Maker A in the Gate/UI before Release instead of silently overwriting v3.

---

## 7. Primary Sources

1. Model Context Protocol Specification (`2025-11-25`) — Transports (`stdio` and Streamable HTTP): https://modelcontextprotocol.io/specification/2025-11-25/basic/transports
2. Model Context Protocol Specification (`2025-11-25`) — Authorization (OAuth 2.1, RFC 9728 Protected Resource Metadata, RFC 8707 Resource Indicators): https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization
3. Claude Code Documentation — Connect Claude Code to tools via MCP (`claude mcp add`, `.mcp.json`, scopes, OAuth, timeouts): https://code.claude.com/docs/en/mcp
4. Cursor Documentation — Model Context Protocol (`mcp.json`, `stdio` / Streamable HTTP, OAuth, active tool limits): https://docs.cursor.com/context/model-context-protocol
5. OpenAI Codex Documentation — MCP servers (`config.toml`, `codex mcp add`, `codex mcp login`, `bearer_token_env_var`, `tool_timeout_sec`): https://developers.openai.com/codex/mcp
6. OpenAI Codex CLI Repository (`openai/codex`) — MCP configuration reference: https://github.com/openai/codex
7. Git Reference Manual — `git-http-backend` (`http.receivepack`, `REMOTE_USER`, Smart HTTP): https://git-scm.com/docs/git-http-backend
8. Git Reference Manual — `githooks` (`pre-receive`, `GIT_QUARANTINE_PATH`, ref update format): https://git-scm.com/docs/githooks
9. Git Reference Manual — `git-fast-import` (`commit`, `from`, `deleteall`, `filemodify inline`, `data`, bare repositories): https://git-scm.com/docs/git-fast-import
10. Python PEP 706 — Filter for `tarfile.extractall` (Zip Slip, symlink traversal, archive extraction threat model): https://peps.python.org/pep-0706/
11. IETF RFC 8252 — OAuth 2.0 for Native Apps (Loopback Interface Redirection + PKCE / RFC 7636): https://datatracker.ietf.org/doc/html/rfc8252
12. IETF RFC 8628 — OAuth 2.0 Device Authorization Grant: https://datatracker.ietf.org/doc/html/rfc8628
13. Git Reference Manual — `gitignore` pattern format and parent-directory exclusion semantics: https://git-scm.com/docs/gitignore
14. Vercel Documentation — `.vercelignore` upload filtering: https://vercel.com/docs/projects/project-configuration/vercel-ignore
15. Cloudflare Workers Documentation — `.assetsignore` static asset exclusion: https://developers.cloudflare.com/workers/static-assets/binding/#ignoring-assets
16. Rust `ignore` crate (`BurntSushi/ripgrep`) — Git-parity recursive directory walker: https://docs.rs/ignore/latest/ignore/
17. Model Context Protocol Specification (`2025-11-25`) — Utilities (`notifications/progress`, timeout reset rules) and experimental Tasks: https://modelcontextprotocol.io/specification/2025-11-25/basic/utilities/progress
18. Model Context Protocol Specification (`2025-11-25`) — Tools (`structuredContent`, `outputSchema`, `isError`, tool annotations): https://modelcontextprotocol.io/specification/2025-11-25/server/tools
