# Gate Scanners & Smoke Checks for AI-Built Web Apps

*Research for Wayfinder ticket [#120](https://github.com/clementpeleman/Tooling-Harness/issues/120). Context: **Gate** (`Controlepoort`) in Tooling Harness — an automated security and quality scan run on every submitted **Draft version** (`Conceptversie`) of AI-built Python (`uv`/Streamlit/FastAPI) and Node web apps inside an ephemeral, network-restricted worker container.*

> [!NOTE]
> **Alignment with [ADR-0004](../adr/0004-eu-sovereign-governance-and-secretless-v1.md):** V1 launches as an EU-sovereign commercial SaaS first (making the SaaS/copyleft license findings below directly binding). Alongside these four code and smoke checks, the V1 Gate also inspects declared external domains/connectors and persistent storage (`storage = true`) to trigger one-time IT approval when risk boundaries change.

---

## Executive Recommendation (V1 Gate Stack)

For V1, run **four lightweight, fully offline checks** inside the ephemeral Gate worker container (single static Go/Rust/OCaml binaries where possible, zero runtime internet calls), normalize all findings into one internal schema (SARIF 2.1.0-compatible), and enforce **strict anti-bypass flags** so AI coding agents cannot silence findings via inline comments or repo config files.

| Gate Stage | Recommended V1 Tool | License | Offline? | Blocking Policy (V1) |
| --- | --- | --- | --- | --- |
| **1. Secret scanning** | **Gitleaks CLI** (`gitleaks dir` / `gitleaks git`) | **MIT** (CLI only; do *not* use paid `gitleaks-action`) | Yes (100% local regex + entropy) | **Block** on any finding (platform allowlist only; ignore `#gitleaks:allow` and repo `.gitleaksignore`). |
| **2. Dependency vulnerabilities** | **OSV-Scanner v2** (`osv-scanner scan --offline`) *(or **Trivy** `trivy fs` if V1 also scans built container images/Dockerfiles)* | **Apache-2.0** (both OSV-Scanner and Trivy + `trivy-db`) | Yes (pre-fetched OSV `PyPI` + `npm` `all.zip` cache, or `trivy.db`) | **Block** on `Critical` / `High` vulnerabilities **with a known fix** in production dependencies (plus `MAL-*` malware advisories). **Warn** on Medium/Low, dev-only, or unfixed CVEs. |
| **3. Static security (SAST)** | **Ruff** (`flake8-bandit` curated `S` subset + `E9`/`F821`) for Python + **Opengrep** (standalone binary, subprocess) with a **small first-party MIT/Apache-2.0 YAML rulepack (~15–25 rules)** for Node/JS/TS & cross-language hazards | **MIT** (Ruff) + **LGPL-2.1** (Opengrep engine via subprocess) + **First-party** rules | Yes (100% local) | **Block** on high-confidence RCE/injection/TLS-disable/syntax crashes. **Warn** on lower-confidence or advisory egress patterns. **Never bundle `semgrep-rules` or `opengrep-rules`** (license blockers; see below). |
| **4. Container smoke check** | **Gate-side external HTTP probe** over an egress-blocked container network + **Streamlit `AppTest` check** for Streamlit apps | First-party runner (no tool-side `curl` required) | Yes (`--network=none` / egress-blocked bridge) | **Block** if container crashes, fails to bind `0.0.0.0:$PORT`, returns HTTP `>= 500`, or (for Streamlit) raises an exception in `AppTest.from_file(...).run()`. |

### Key Non-Obvious Findings That Shaped This Stack

1. **Three major license traps eliminate common defaults for a commercial / open-core product:**
   - **TruffleHog** is **AGPL-3.0** (`trufflesecurity/trufflehog/LICENSE`) — copyleft trigger for network/SaaS services unless you buy a commercial license. It also loses its low-noise advantage when network-restricted because live secret verification cannot run.
   - **`semgrep/semgrep-rules`** uses the **Semgrep Rules License v1.0**, which restricts use to *internal business purposes* and explicitly prohibits distributing rules or offering them as a service.
   - **`opengrep/opengrep-rules`** (forked from pre-2025 `semgrep-rules`) carries **LGPL-2.1 + Commons Clause v1.0** (`opengrep/opengrep-rules/LICENSE`), which prohibits commercial products/services whose value derives substantially from the rules. Use the **Opengrep engine (LGPL-2.1)** as a subprocess with **first-party curated rules** instead.
2. **Streamlit `/_stcore/health` does NOT execute `app.py`:** It only confirms the Tornado server process is listening and returns HTTP `200 ok`. An AI-built Streamlit app with an `ImportError` or top-level crash passes `/_stcore/health`. V1 must pair `/_stcore/health` with Streamlit's headless `streamlit.testing.v1.AppTest` to execute the script without needing Playwright/Chromium.
3. **AI coding agents will silently bypass default scanners unless hardened:** Given a failing check, agents commonly insert `#gitleaks:allow`, `# noqa`, `// nosem`, or edit `pyproject.toml` / `.gitleaksignore` to "fix" the failure. The Gate must disable inline suppressions and repo-local scanner configs (`--ignore-gitleaks-allow`, `--isolated --ignore-noqa`, `--disable-nosem`, platform-owned `--config`).
4. **Default security rulepacks create severe false-positive noise on internal web apps:** Ruff/Bandit `S104` flags `0.0.0.0` (which containerized web apps *must* bind), `S101` flags `assert` in tests, `S311` flags non-crypto `random`, and `eslint-plugin-security`'s `detect-object-injection` flags virtually every `obj[key]` lookup. Curation and `Block` vs `Warning` tiering are essential to keep **Makers** moving.

---

## Evaluation Criteria

Every tool below was evaluated against the Gate's four operational constraints (from `README.md` and issue `#120`):

1. **Low false-positive noise** on typical employee-built internal tools (Streamlit dashboards, FastAPI CRUD/CSV utilities, small Node/Vite/Express apps using sample data).
2. **Speed and footprint** inside an ephemeral, **network-restricted** worker container (cold-start time, binary/DB size, zero outbound internet calls during scans).
3. **License compatibility** with a commercial / open-core product (both hosted SaaS and potential single-command self-hosted distribution).
4. **Structured output quality** (`JSON` / `SARIF 2.1.0`) for translating technical findings into plain-language guidance for a non-developer **Maker** and precise repair context for their coding agent.

---

## 1. Secret Scanners

| Tool | License | Offline / Air-Gapped | Noise Profile (Internal Web Apps) | Footprint & Speed | Output Formats | Anti-Bypass Support |
| --- | --- | --- | --- | --- | --- | --- |
| **Gitleaks CLI** (`gitleaks/gitleaks`) | **MIT** *(Note: `gitleaks-action` requires paid org license; CLI is MIT)* | **Native** (100% local regex + entropy) | **Low** with platform `gitleaks.toml` allowlist for sample/placeholder fixtures; scans both working tree (`gitleaks dir`) and history (`gitleaks git`) | Single static Go binary (~15–20 MB); scans typical app repo in <1s | `json`, `sarif`, `csv`, `junit`; supports `--redact` (100% default) | `--ignore-gitleaks-allow`, `--gitleaks-ignore-path`, `--config` |
| **TruffleHog** (`trufflesecurity/trufflehog`) | **AGPL-3.0** (commercial / SaaS blocker) | **Degraded** — core differentiator is live API verification across 800+ detectors; `--no-verification` disables it | **Low online (`--only-verified`), High offline** — without live verification, broad detector regexes flag many unverified tokens/hashes | Single Go binary (~50+ MB); slower if verification attempts time out | `--json` (NDJSON); no first-class SARIF without wrapper | Config-based exclusions |
| **Yelp `detect-secrets`** (`Yelp/detect-secrets`) | **Apache-2.0** | **Native** (local plugins + entropy) | **Medium–High** out of the box (entropy detectors frequently trip on base64 assets, lockfile hashes, UUIDs/SVGs) unless a `.secrets.baseline` workflow is maintained | Python package (requires Python runtime); slower than Go binary | JSON baseline format (no native SARIF) | Baseline-oriented (poor fit for zero-config Maker push) |
| **Trivy built-in secret scanner** (`trivy fs --scanners secret`) | **Apache-2.0** | **Native** (embedded rules) | **Low–Medium** (smaller rule set than Gitleaks, focused on cloud/SaaS tokens; fewer tuning ergonomics for git commit history) | Reuses Trivy Go binary (~80+ MB) | `json`, `sarif` | `--skip-files` / platform config |

### Recommendation: **Gitleaks CLI (MIT)**

- **Invocation (working tree / CLI-MCP push intake):**
  ```bash
  gitleaks dir --source /workspace \
    --config /gate/config/gitleaks.toml \
    --ignore-gitleaks-allow \
    --gitleaks-ignore-path /dev/null \
    --redact \
    --report-format json \
    --report-path /tmp/gitleaks.json \
    --exit-code 0
  ```
  *(For Git-repo intake, also run `gitleaks git` over the submitted commit range so a secret deleted in a later commit does not linger in Git history. Use `--exit-code 0` so the Gate runner collects all scanner reports before deciding pass/fail.)*
- **Why `--redact` is mandatory:** Gitleaks masks matched secret values (`REDACTED` at 100%) before writing JSON/SARIF, ensuring leaked credentials are never echoed into platform logs, UI cards, or coding-agent prompts.
- **Noise tuning for internal tools:** Extend Gitleaks' default config (`[extend] useDefault = true`) with a platform allowlist ignoring lockfiles (`uv.lock`, `package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`), compiled assets/SVGs, and obvious placeholder patterns (`YOUR_API_KEY`, `sk-test-placeholder`, `example.com`), while keeping real token prefixes (`sk-`, `ghp_`, `AKIA`, PEM private keys, connection strings with credentials) strictly blocking.
- **Structured fields:** Gitleaks JSON emits `RuleID`, `Description`, `File`, `StartLine`, `EndLine`, `StartColumn`, `Match` (redacted), `Secret` (redacted), and `Fingerprint` (`<File>:<RuleID>:<StartLine>` or `<Commit>:<File>:<RuleID>:<StartLine>`), mapping cleanly to both Maker explanations and agent file/line repair targets.

---

## 2. Dependency & Vulnerability Scanners

| Tool | License | Ecosystems & `uv.lock` | Offline Mode in Restricted Worker | Noise Control (Dev Deps & Unfixed CVEs) | Footprint & DB Strategy | Output Formats |
| --- | --- | --- | --- | --- | --- | --- |
| **OSV-Scanner v2** (`google/osv-scanner`) | **Apache-2.0** | **Python + Node + 10+ more** — natively parses `uv.lock`, `requirements.txt`, `poetry.lock`, `pylock.toml`, `package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`, `bun.lock` (via OSV-Scalibr) | **Native** via `--offline` using pre-fetched per-ecosystem `all.zip` archives from `osv-vulnerabilities.storage.googleapis.com/{ecosystem}/all.zip` | JSON exposes alias-deduplicated `groups` (`ids`, `aliases`, `max_severity`) and `vulnerabilities[].affected[].ranges[].events[].fixed`; Gate normalizer filters unfixed CVEs and severity thresholds cleanly (`--ignore-dev` currently lives on `osv-scanner fix`, not `scan`) | Single Go binary (~30–40 MB). Caching **only `PyPI` + `npm`** zips keeps offline DB compact (tens of MB rather than hundreds for all ecosystems); scans finish in <1–2s | `--format json` (stdout clean, logs to stderr), `--format sarif` (SARIF 2.1.0) |
| **Trivy** (`aquasecurity/trivy` + `trivy-db`) | **Apache-2.0** (both binary & DB) | **Python + Node + OS packages + IaC** — natively parses `uv.lock`, `requirements.txt`, `package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`; also scans built OCI images (`trivy image`) & Dockerfiles | **Native** via `--offline-scan --skip-db-update --skip-java-db-update --skip-check-update` using pre-downloaded `trivy.db` (`trivy image --download-db-only`) | **Lowest noise out of the box:** skips dev dependencies on `uv.lock` by default (`--include-dev-deps` to include) and supports `--ignore-unfixed` + `--severity HIGH,CRITICAL` natively | Single Go binary (~80–100 MB) + unified `trivy.db` (~50–80 MB compressed / ~400–600 MB extracted BoltDB covering OS + language ecosystems); scans in ~1–3s | `--format json`, `--format sarif` (`--limit-severities-for-sarif`) |
| **`pip-audit`** (`pypa/pip-audit`) | **Apache-2.0** | Python only; does **not** natively parse `uv.lock` (requires `uv export` to `requirements.txt` or an installed venv) | **No built-in offline DB** — queries PyPI or OSV HTTP APIs online | Moderate; requires extra tooling to separate dev vs prod and lacks Node coverage | Python package (requires Python runtime) | `-f json` (no native SARIF) |
| **`uv audit`** (`astral-sh/uv`) | **Apache-2.0 / MIT** | Python only (`uv.lock` native); also offers preview `UV_MALWARE_CHECK=1` against OpenSSF `MAL` advisories | **Preview & online-backed** — queries `api.osv.dev`; `--offline` only uses prior local cache, not a pre-staged full DB | Supports `--ignore` / `--ignore-until-fixed`, still marked unstable/preview (`audit-command`) | Built into `uv` Rust binary | `--output-format json` |
| **`npm audit`** (`npm/cli`) | **Artistic-2.0** | Node (`package-lock.json`) only; separate CLIs needed for `pnpm`/`yarn` | **Broken offline** — requires live POST to registry `/-/npm/v1/security/audits`; `--offline` errors with `ENOTCACHED` | **Notoriously noisy** (flags transitive `devDependencies` like build-time ReDoS unless `--omit=dev` is passed; no `--ignore-unfixed`) | Requires Node + npm runtime | `--json` (no native SARIF) |

### Recommendation: **OSV-Scanner v2 (Apache-2.0)** for V1 Lockfile Scanning — with **Trivy (Apache-2.0)** as the Consolidation Option if V1 Scans Container Images

- **Default V1 choice — OSV-Scanner v2:** Best fit if the Gate scans source/lockfiles only and the platform manages base container images centrally (as expected in a turnkey hub).
  - Pre-bake only the `PyPI` and `npm` OSV `all.zip` archives into a read-only cache layer refreshed daily on the host/CI (mounted into the network-restricted Gate worker via `OSV_SCANNER_LOCAL_DB_CACHE_DIRECTORY`).
  - **Invocation:**
    ```bash
    osv-scanner scan source \
      --offline \
      --config /gate/config/osv-scanner.toml \
      --format json \
      /workspace > /tmp/osv.json
    ```
  - **Gate filtering policy (to eliminate Maker noise):** Parse `/tmp/osv.json` and **block** only when:
    1. Advisory ID is an OpenSSF malware record (`MAL-*`), **or**
    2. `max_severity >= 7.0` (CVSS High/Critical) **and** at least one `affected[].ranges[].events` contains a `"fixed"` version (so the Maker/agent actually has an upgrade action to take!).
    3. Demote unfixed CVEs, `Medium`/`Low` CVEs, and dev/test-only dependencies to **Warning** (visible to IT/admins and surfaced softly without blocking the Maker).
- **When to pick Trivy instead:** If V1 lets Makers supply custom `Dockerfile`s and the Gate must scan OS packages inside the built container image (`trivy image`) plus Dockerfile misconfigurations (`trivy config`), **Trivy** replaces OSV-Scanner cleanly under the same **Apache-2.0** license, with native `--ignore-unfixed`, native dev-dependency exclusion on `uv.lock`, and one shared `trivy.db` cache. *(Caveat: Trivy does not natively parse license metadata from `uv.lock`, whereas OSV-Scanner supports `--licenses` via `deps.dev` when online; if offline dependency-license auditing is needed later, evaluate separately.)*

---

## 3. Static Security Scanners (SAST) & Security Linters

| Tool | License | Languages | Offline & Footprint | Noise Profile (Internal Web Apps) | Output Formats | Anti-Bypass Support |
| --- | --- | --- | --- | --- | --- | --- |
| **Ruff (`S` + `E9`/`F`)** (`astral-sh/ruff`) | **MIT** | Python | **100% offline**; single Rust binary (~30–40 MB); scans typical app in **<50 ms** | **Very low when curated** — implements `flake8-bandit` (`S`) rules; must explicitly exclude container/internal-app noise traps (`S101`, `S104`, `S311`, `S603`) | `--output-format sarif` / `json` | `--isolated --ignore-noqa` (ignores repo `pyproject.toml`/`ruff.toml` and `# noqa`) |
| **Bandit** (`PyCQA/bandit`) | **Apache-2.0** | Python | **100% offline**; requires Python runtime; slower than Ruff (0.5–3s) | **Low with `-ll -ii`** (medium/high severity + confidence); provides confidence ratings Ruff does not expose per finding | `-f json`, `-f sarif` (built-in) | Can ignore `# nosec` via `--ignore-nosec` |
| **Opengrep engine + First-party YAML rules** (`opengrep/opengrep`) | **LGPL-2.1** (engine, invoked as subprocess) + **MIT/Apache-2.0** (first-party rules) | Python, JS/TS, HTML, Dockerfile, YAML (30+ languages) | **100% offline**; single self-contained signed binary (no Python needed); scans small app in **~1–3s** with a focused 15–25 rule pack | **Very low** — because you own the 15–25 high-signal rules, false positives are bounded and messages are tailored to Makers | `--sarif`, `--json` | `--disable-nosem` (ignores `// nosem` & `# nosem`) |
| **Semgrep CE + `semgrep-rules`** (`semgrep/semgrep` + `semgrep/semgrep-rules`) | Engine: **LGPL-2.1**; Rules: **Semgrep Rules License v1.0** (**SaaS/redistribution blocker!**) | Multi-language | Offline with `--config <dir> --metrics=off`; heavier Python+OCaml install (~150–300 MB) | Medium–High with broad registry packs (`p/default` flags many style/framework idioms) | `--sarif`, `--json` | `--disable-nosem` |
| **Opengrep + `opengrep-rules`** (`opengrep/opengrep-rules`) | **LGPL-2.1 + Commons Clause v1.0** (**commercial product caveat!**) | Multi-language | Offline | Medium–High if run unfiltered | `--sarif`, `--json` | `--disable-nosem` |
| **ESLint + `eslint-plugin-security`** | ESLint: **MIT**; Plugin: **Apache-2.0** | JS / TS | Offline only if pre-bundled; requires Node + ESLint config resolution | **High noise** — `security/detect-object-injection` flags every `obj[key]` bracket access; requires heavy tuning | JSON / SARIF (via formatter) | `--no-inline-config --no-eslintrc` |
| **Oxlint** (`oxc-project/oxc`) | **MIT** | JS / TS | **100% offline**; single Rust binary (~20 MB); scans in **<50 ms** | **Very low** for correctness/bug rules (`no-eval`, `no-implied-eval`, `no-new-func`, syntax errors), but **not a full SAST engine** (no taint/security plugin parity) | `--format json` | `--ignore-disable-directives` (check per version) |

### Recommendation: **Ruff (MIT) for Python + Opengrep (LGPL-2.1 subprocess) with a First-Party Curated YAML Rulepack (~15–25 Rules) for Node/JS/TS & Cross-Language Hazards**

#### A. Python: Curated Ruff Security & Crash Profile (MIT)
Ruff replaces Bandit for V1: one 35 MB Rust binary with zero Python-environment conflicts, millisecond execution, native SARIF/JSON, and bulletproof `--isolated --ignore-noqa` enforcement.

- **Invocation:**
  ```bash
  ruff check \
    --isolated \
    --ignore-noqa \
    --select E9,F821,S102,S105,S106,S107,S201,S301,S306,S307,S324,S501,S506,S507,S602,S605,S608,S701 \
    --output-format sarif \
    --exit-zero \
    /workspace > /tmp/ruff.sarif
  ```
- **Why this exact subset?**
  - **Blocking crash checks (`E9`, `F821`):** Catches Python syntax errors and undefined variables before container startup.
  - **Blocking high-signal security checks:** `S102` (`exec`), `S105–S107` (hardcoded passwords in assignments/args), `S201` (Flask `debug=True`), `S301` (`pickle`), `S306` (`mktemp`), `S307` (`eval`), `S501` (unverified SSL/TLS `verify=False`), `S506` (unsafe `yaml.load`), `S507` (SSH missing host key policy), `S602` (`subprocess` with `shell=True`), `S605` (`os.system`/`popen` shell), `S608` (SQL string interpolation), `S701` (Jinja2 `autoescape=False`).
  - **Deliberately excluded noise traps:**
    - `S101` (`assert`): Breaks every `pytest` file and benign internal assertions.
    - `S104` (`hardcoded-bind-all-interfaces` / `0.0.0.0`): Containerized Streamlit/FastAPI apps **must** bind `0.0.0.0` to accept traffic from the platform reverse proxy — enabling `S104` produces a 100% false-positive rate!
    - `S311` (`random`): Flags every chart jitter, sample-data generator, or UI shuffle in internal analytics tools.
    - `S603` / `S607` (`subprocess` without `shell=True` / partial path): Flags legitimate `subprocess.run(["git", ...])` calls.
- *(Note on Bandit: Keep Bandit out of V1 to avoid running a second Python AST tool for overlapping rules. Only consider adding Bandit later if a specific security check not implemented in Ruff is required.)*

#### B. Node / JS / TS & Cross-Language: Opengrep Engine (LGPL-2.1) + First-Party Curated Rules
- **Why not `eslint-plugin-security`?** It needs Node and project-specific module/TS parser setup, and its flagship rule `detect-object-injection` creates overwhelming false positives on ordinary TypeScript/JS dictionary lookups.
- **Why Opengrep + ~15–25 first-party YAML rules?**
  1. **Clean licensing:** Opengrep's standalone binary is **LGPL-2.1** (invoking an unmodified LGPL-2.1 binary as an external OS subprocess with no linking is standard practice for commercial/open-core platforms; preserve the LGPL notice and source offer if redistributing the binary in self-hosted images). Authoring a small first-party rulepack avoids both **Semgrep Rules License v1.0** and **`opengrep-rules`'s Commons Clause v1.0** completely.
  2. **Zero-config multi-language coverage:** One binary scans `.js`, `.ts`, `.jsx`, `.tsx`, `.py`, and `Dockerfile` with no `node_modules` install required.
  3. **Ultra-low noise & tailor-made Maker messages:** Each first-party rule ships with a plain-language `message` and `metadata.maker_hint` already written for non-developers.
  4. **Initial first-party V1 rule targets (~15–20 rules):**
     - **Blocking (JS/TS):** `eval(...)` / `new Function(...)`, `child_process.exec`/`execSync` with template literal or variable interpolation, `NODE_TLS_REJECT_UNAUTHORIZED = '0'` or `rejectUnauthorized: false`, `dangerouslySetInnerHTML` / `innerHTML = ...` with non-literal, SQL template-string interpolation (`query(\`SELECT ... ${...}\`)`), Express/Fastify `cors({ origin: '*' })` combined with `credentials: true`, hardcoded `Authorization: Bearer ...` headers.
     - **Advisory / Declared-access inventory (Python + JS/TS — Warning/Info only):** Detect outbound HTTP clients (`requests`, `httpx`, `urllib`, `fetch`, `axios`), database drivers (`psycopg`, `sqlalchemy`, `pg`, `mysql2`), and filesystem writes outside `/tmp`. This feeds the **Gate's "declared data/network access"** summary for IT reviewers without blocking Makers!
- **Invocation:**
  ```bash
  opengrep scan \
    --config /gate/rules/v1/ \
    --disable-nosem \
    --metrics=off \
    --sarif \
    --output /tmp/opengrep.sarif \
    /workspace
  ```
- *(Optional companion: **Oxlint** (MIT, ~20 MB Rust binary) can run in <50 ms on JS/TS repos to catch syntax/import/undefined errors (`E` equivalents to Ruff's `E9`/`F821`) before building a Node container.)*

---

## 4. Container HTTP Smoke-Check Patterns

The smoke check verifies that the built **Draft version** (`Conceptversie`) actually starts, binds the platform port, serves a non-5xx response, and does not crash on load — **without letting untrusted code talk to the internet or internal company systems**.

### A. Ephemeral Isolation & Probing Architecture

1. **Zero internet egress during smoke check:** Attach the app container to an **internal-only container network** (no default gateway / no external DNS; e.g., Docker `--internal` bridge or rootless pod network with egress firewall) so the Gate worker can reach the container's HTTP port over the loopback/internal bridge while the app container cannot phone home, exfiltrate secrets, or hit production APIs.
2. **External Gate-side HTTP probe (do NOT rely on `HEALTHCHECK CMD curl` inside the app image):**
   - Official Docker `HEALTHCHECK` runs inside the container, which breaks on minimal/slim/distroless Python or Node images lacking `curl`/`wget` and forces boilerplate onto Makers.
   - Instead, the **Gate runner itself** polls `http://<container-ip>:$PORT<path>` from outside the app container, capturing container exit codes and `stdout`/`stderr` directly.
3. **Runtime guardrails during smoke test:**
   - Inject `PORT=8080` (and framework-standard env vars like `HOST=0.0.0.0`, `STREAMLIT_SERVER_ADDRESS=0.0.0.0`, `STREAMLIT_SERVER_PORT=8080`, `STREAMLIT_SERVER_HEADLESS=true`, `STREAMLIT_BROWSER_GATHER_USAGE_STATS=false`), **sample/mock env vars only** (never real company credentials).
   - Enforce tight caps: e.g., `--memory=512m`, `--cpus=1`, `--pids-limit=128`, non-root user, `--cap-drop=ALL`, `--security-opt=no-new-privileges`, startup timeout **20–30s**.

### B. Framework-Specific Smoke Checks

| Framework | What AI Agents Commonly Break | V1 Smoke-Check Sequence | Pass Condition |
| --- | --- | --- | --- |
| **Streamlit** (`uv` / Python) | Hardcoded port `8501` or `127.0.0.1`; missing packages; top-level `ImportError` / `FileNotFoundError` / `KeyError` on `st.secrets` | **Step 1 (Server bind):** Start container, poll `GET /_stcore/health` (max 20s).<br>**Step 2 (Script execution — critical!):** Run `streamlit.testing.v1.AppTest` inside the same egress-blocked container (`python -c "from streamlit.testing.v1 import AppTest; at = AppTest.from_file('<entry>', default_timeout=15).run(); assert not at.exception, at.exception"`). | `/_stcore/health` returns HTTP `200` (`ok`) **AND** `AppTest` finishes with `len(at.exception) == 0`. |
| **FastAPI / Uvicorn** (`uv` / Python) | Binding `127.0.0.1` instead of `0.0.0.0:$PORT`; broken imports; crashing inside `@asynccontextmanager lifespan` startup; missing `uvicorn` in deps | Start container, poll `GET /health` (or manifest-declared path) → fallback `GET /openapi.json` (built into FastAPI by default) → fallback `GET /`. Wait 2s and confirm process is still alive. | Container stays running (no `lifespan` crash), listens on `0.0.0.0:$PORT`, and target route returns HTTP `200–399` (non-5xx). |
| **Node Web Apps** (Express, Fastify, Next.js, Vite/static) | Binding `localhost` instead of `0.0.0.0`; ignoring `process.env.PORT`; missing build step (`next build` / `vite build`); unhandled promise rejection after first request | Start container, poll `GET /healthz` / `GET /health` (if declared) → fallback `GET /`. Send one `GET /` request, wait 3s, verify process did not exit or log `UnhandledPromiseRejection` / `ReferenceError`. | Listens on `0.0.0.0:$PORT`, `GET /` returns HTTP `200–399` (non-5xx), container remains alive post-request. |

> **Why the Streamlit `AppTest` step matters:** Per Streamlit's architecture, `/_stcore/health` is a lightweight server liveness route that returns `ok` **without executing the app's Python script** — script execution only happens when a browser connects over WebSocket (`/_stcore/stream`). Without `AppTest`, broken AI-generated Streamlit apps routinely pass HTTP healthchecks and crash in front of the first colleague who opens the preview. `AppTest` executes the script headlessly in ~1–4 seconds with zero browser/Chromium footprint. *(Caveat: if a Streamlit app requires an external API call on initial page load, `AppTest` under zero-egress will fail — which actively reinforces Tooling Harness's design rule **"Sample data by default"** in `README.md`!)*

### C. Lifecycle & Hygiene Assertions (Built into the Smoke Runner)
1. **Clean shutdown:** Send `SIGTERM`; warn (or block) if the process ignores `SIGTERM` and requires `SIGKILL` after 5s.
2. **Actionable crash logs:** On failure, capture the last ~40 lines of `stdout`/`stderr`, pass them through the secret redactor, and classify common root causes automatically:
   - `Connection refused` on container IP while `127.0.0.1:$PORT` is open inside container → *"Your app is listening on `localhost` (`127.0.0.1`) instead of `0.0.0.0`. Ask your coding agent to bind to `0.0.0.0` and read the `PORT` environment variable."*
   - `ModuleNotFoundError` / `Cannot find module` → *"A package (`<name>`) is imported by your code but missing from `pyproject.toml`/`uv.lock` or `package.json`."*
   - `OOMKilled` (exit code `137`) → *"The app exceeded the startup memory limit (512 MB)."*

---

## 5. Open-Source License Compatibility Matrix (Commercial / Open-Core)

Tooling Harness is intended as a **commercial product (potentially with an open-core / self-hostable foundation)** (`README.md`). License compliance must be clean for both hosted SaaS and redistributed self-hosted container images:

| Component | Exact License (Primary Source) | Hosted SaaS Safe? | Self-Hosted / Redistributed Safe? | Verdict & Notes |
| --- | --- | --- | --- | --- |
| **Gitleaks CLI** (`gitleaks/gitleaks`) | **MIT** | Yes | Yes | **Use CLI.** Do *not* embed `gitleaks-action` (commercial org license). |
| **OSV-Scanner** (`google/osv-scanner`) | **Apache-2.0** | Yes | Yes | **Clean.** OSV advisory data is CC-BY-4.0 (attribution notice). |
| **Trivy + `trivy-db`** (`aquasecurity/trivy`, `trivy-db`) | **Apache-2.0** | Yes | Yes | **Clean.** Preserve Apache-2.0 notice. |
| **Ruff** (`astral-sh/ruff`) | **MIT** | Yes | Yes | **Clean.** |
| **Oxlint** (`oxc-project/oxc`) | **MIT** | Yes | Yes | **Clean.** |
| **Bandit** (`PyCQA/bandit`) | **Apache-2.0** | Yes | Yes | **Clean.** |
| **Yelp `detect-secrets`** (`Yelp/detect-secrets`) | **Apache-2.0** | Yes | Yes | **Clean.** |
| **Opengrep engine** (`opengrep/opengrep`) | **LGPL-2.1** | Yes (subprocess) | Yes (subprocess + LGPL notice & source offer for unmodified binary) | **Acceptable with subprocess boundary.** Never link into proprietary code; keep as standalone CLI executable. |
| **Semgrep engine** (`semgrep/semgrep`) | **LGPL-2.1** | Yes (subprocess) | Yes (subprocess + LGPL notice) | Same LGPL-2.1 engine posture, but heavier footprint than Opengrep. |
| **`opengrep/opengrep-rules`** | **LGPL-2.1 + Commons Clause v1.0** | **Risk / Avoid** | **Risk / Avoid** | **Do NOT bundle.** Commons Clause restricts selling a product/service whose value derives substantially from the rules. |
| **`semgrep/semgrep-rules`** | **Semgrep Rules License v1.0** | **No (Prohibited)** | **No (Prohibited)** | **Do NOT bundle.** Restricts use to internal business purposes; forbids redistribution and SaaS/service use. |
| **TruffleHog** (`trufflesecurity/trufflehog`) | **AGPL-3.0** | **No** (without AGPL disclosure or paid license) | **No** (strong copyleft) | **Avoid.** Network-use copyleft + requires online verification anyway. |

---

## 6. Anti-Bypass Hardening for AI Coding Agents

Per `README.md`, **the Gate is the hard security boundary**; `AGENTS.md` and skills are advisory only. When an AI coding agent sees a Gate error, it optimizes to make the next push succeed — which creates a predictable bypass vector if scanners honor repo-controlled suppression mechanisms.

| Bypass Vector an Agent Might Try | Hardening Flag / Control in the Gate |
| --- | --- |
| Adding `#gitleaks:allow` inline on a leaked key | Pass `--ignore-gitleaks-allow` to `gitleaks` |
| Creating or editing `.gitleaksignore` in the repo | Pass `--gitleaks-ignore-path /dev/null` and load only platform-managed allowlists via `--config /gate/config/gitleaks.toml` |
| Adding `# noqa: S602` or disabling `S` rules in `pyproject.toml` / `ruff.toml` | Pass `--isolated --ignore-noqa` to `ruff check` |
| Adding `// nosem` or `# nosem` comments | Pass `--disable-nosem` to `opengrep scan` |
| Adding an `osv-scanner.toml` in the repo ignoring a critical CVE | Pass `--config /gate/config/osv-scanner.toml` (overrides local `osv-scanner.toml`) |
| Adding a fake `/health` route that returns `200` while app crashes | For Streamlit, run `AppTest` on the entrypoint; for FastAPI/Node, also probe `/` and assert non-5xx + surviving process |

Legitimate false-positive exceptions (e.g., an approved test fixture or accepted risk on a specific CVE) must be stored in the **Toolplatform's** own database (recorded with who approved it, why, and an optional expiry date) and applied at normalization time — never committed by an agent as a source comment.

---

## 7. Structured Outputs (JSON / SARIF 2.1.0) & Plain-Language Translation

Every tool in the recommended stack emits structured JSON and/or **OASIS SARIF 2.1.0** (`runs[].results[]` with `ruleId`, `level`, `message.text`, `locations[].physicalLocation.artifactLocation.uri`, and `region.startLine`).

### Normalization Architecture

1. **Ingest:** Parse scanner-native JSON where richer metadata exists (Gitleaks JSON for `Fingerprint` + redacted fields; OSV-Scanner JSON for `groups[].max_severity` + `fixed` version events; Smoke runner JSON for HTTP status + redacted stderr tail) and **SARIF 2.1.0** for SAST tools (Ruff `--output-format sarif`, Opengrep `--sarif`).
2. **Store raw SARIF 2.1.0 bundle** (optional export artifact for IT/security teams or GitHub Code Scanning later) alongside a compact internal **`GateFinding`** record:
   ```json
   {
     "id": "gate-2026-...",
     "stage": "secrets | dependencies | static_security | smoke_check",
     "blocking": true,
     "scanner": "gitleaks",
     "rule_id": "openai-api-key",
     "location": { "file": "app.py", "start_line": 14, "end_line": 14 },
     "maker_summary": {
       "title": "Possible OpenAI API key found in your code",
       "why_it_matters": "Keys stored in code files can be seen by anyone with access to the tool repository.",
       "next_step": "Remove the key from app.py (line 14), rotate it in OpenAI, and read it from an environment variable configured in Tooling Harness."
     },
     "agent_context": {
       "rule_id": "openai-api-key",
       "file": "app.py",
       "start_line": 14,
       "snippet_redacted": "client = OpenAI(api_key=\"REDACTED\")",
       "fix_hint": "Replace hardcoded key with os.environ['OPENAI_API_KEY'] and document the variable in .env.example."
     }
   }
   ```
3. **Dual-Audience Rendering:**
   - **Non-developer Maker (Platform UI):** Groups findings by plain-language category (*"Secrets found"*, *"Outdated package with known security fix"*, *"Unsafe code pattern"*, *"App didn't start"*), separates **Must fix before sharing** (`blocking: true`) from **Heads-up / Advisory** (`blocking: false`), hides raw CVSS/CWE codes behind a "Technical details" toggle, and provides a one-click **"Copy prompt for your coding agent"** button.
   - **Coding Agent (CLI / MCP response):** Returns compact structured JSON (`blocking`, `file`, `start_line`, `rule_id`, `snippet_redacted`, `fix_hint`) so Claude Code / Cursor / Codex can patch the exact line and re-submit in a single loop — without ever receiving unredacted secrets back.

---

## 8. Worker Container Footprint & Latency Budget

All static scanners run in parallel inside a single ephemeral Gate worker image (~160–220 MB total tooling + offline PyPI/npm OSV DB):

| Component | Footprint in Gate Worker | Typical Wall-Clock Time (Small/Medium Internal Tool) |
| --- | --- | --- |
| `gitleaks` binary + config | ~20 MB | 0.2–0.8 s |
| `osv-scanner` binary + `PyPI`/`npm` offline zips | ~60–90 MB | 0.3–1.5 s |
| `ruff` binary | ~35 MB | 0.05–0.2 s |
| `opengrep` binary + 20 first-party YAML rules | ~50–70 MB | 1.0–3.0 s |
| **Total static phase (parallel)** | **~165–215 MB** | **~2–4 s** |
| **Container smoke check (egress-blocked)** | App image (cached base layers) | **~5–15 s** (boot + probe + `AppTest` + `SIGTERM`) |
| **Total Gate turnaround (excluding fresh image build)** | — | **~7–19 s** |

Fast turnaround (<20s after build) is critical: if the Gate feels slow, Makers abandon the platform or stop iterating on Draft versions.

---

## 9. Open Caveats & Follow-Up Decisions

1. **Apps without lockfiles:** AI agents sometimes emit only `requirements.txt` (unpinned) or `package.json` without `uv.lock` / `package-lock.json`. OSV-Scanner requires pinned versions in lockfiles/requirements to match advisories accurately. **Decision needed:** Should the Gate warn/block when no lockfile is present, or generate a lockfile during the build step before running OSV-Scanner? (Generating/requiring a lockfile is strongly recommended for reproducible hosting anyway.)
2. **OSV-Scanner vs Trivy final call depends on V1 build architecture:** If Tooling Harness builds tool containers from platform-managed base images (e.g., buildpacks / standardized Python `uv` & Node Dockerfiles), **OSV-Scanner v2** is leaner and simpler. If V1 accepts arbitrary Maker-supplied `Dockerfile`s, switch to **Trivy** (`trivy fs` + `trivy image` + `trivy config`) to cover OS packages and Dockerfile misconfigurations with one Apache-2.0 binary.
3. **LGPL-2.1 subprocess compliance for self-hosted distribution:** Running unmodified **Opengrep** as a standalone CLI subprocess is widely accepted under LGPL-2.1, but before shipping a downloadable self-hosted container image, confirm standard LGPL-2.1 compliance hygiene (include license notice + written offer/link to exact Opengrep source revision). If zero-copyleft is an absolute requirement for V1, **Ruff (MIT) + Oxlint (MIT)** can serve as a strictly permissive baseline while deferring Opengrep until legal review.
4. **Declared data / network access ("what does this tool touch?"):** Static Opengrep advisory rules can inventory HTTP clients, DB libraries, and literal URLs/domains in code, but cannot catch dynamically constructed URLs. Runtime egress enforcement (proxy allowlist or DNS logging during Draft/Release hosting) belongs in the runtime isolation architecture (tracked separately).
5. **Streamlit `AppTest` side effects:** Even with zero internet egress, `AppTest` executes top-level Python code inside the app container; always run it inside the **same ephemeral, isolated, non-root, read-only-workspace (or throwaway) container** used for the smoke check, never directly on the Gate host.

---

## Primary Sources

- **Gitleaks** (MIT license, `dir`/`git` commands, `--redact`, `--ignore-gitleaks-allow`, `--gitleaks-ignore-path`, SARIF/JSON):
  - https://github.com/gitleaks/gitleaks
  - https://github.com/gitleaks/gitleaks/blob/master/LICENSE
  - https://github.com/gitleaks/gitleaks-action (commercial license note for organization repos)
- **TruffleHog** (AGPL-3.0 license, verification behavior, `--json`):
  - https://github.com/trufflesecurity/trufflehog
  - https://github.com/trufflesecurity/trufflehog/blob/main/LICENSE
- **Yelp `detect-secrets`** (Apache-2.0 license):
  - https://github.com/Yelp/detect-secrets
  - https://github.com/Yelp/detect-secrets/blob/master/LICENSE
- **OSV-Scanner** (Apache-2.0 license, v2 `uv.lock` support, `--offline` / `--download-offline-databases`, `osv-scanner.toml`, JSON & SARIF output):
  - https://github.com/google/osv-scanner
  - https://github.com/google/osv-scanner/blob/main/LICENSE
  - https://google.github.io/osv-scanner/
- **Trivy & `trivy-db`** (Apache-2.0 license, air-gapped `--offline-scan`, `uv.lock` support & license limitation, `--ignore-unfixed`, SARIF/JSON):
  - https://github.com/aquasecurity/trivy
  - https://github.com/aquasecurity/trivy/blob/main/LICENSE
  - https://github.com/aquasecurity/trivy-db/blob/main/LICENSE
  - https://trivy.dev/
- **`pip-audit`, `uv audit`, `npm audit`**:
  - https://github.com/pypa/pip-audit (Apache-2.0)
  - https://docs.astral.sh/uv/ (`uv audit` preview, `UV_MALWARE_CHECK`)
  - https://docs.npmjs.com/cli/commands/npm-audit (`npm audit` registry endpoint & offline behavior)
- **Ruff** (MIT license, `flake8-bandit` `S` rules including `S101`/`S104`/`S311`/`S602`/`S608`, `--isolated`, `--ignore-noqa`, SARIF/JSON):
  - https://github.com/astral-sh/ruff
  - https://github.com/astral-sh/ruff/blob/main/LICENSE
  - https://docs.astral.sh/ruff/rules/
  - https://docs.astral.sh/ruff/configuration/
- **Bandit** (Apache-2.0 license, severity/confidence filtering, JSON & SARIF):
  - https://github.com/PyCQA/bandit
  - https://github.com/PyCQA/bandit/blob/main/LICENSE
  - https://bandit.readthedocs.io/en/latest/
- **Semgrep & Opengrep** (LGPL-2.1 engines vs Semgrep Rules License v1.0 vs Commons Clause v1.0, `--disable-nosem`, SARIF/JSON):
  - https://github.com/semgrep/semgrep
  - https://github.com/semgrep/semgrep-rules/blob/develop/LICENSE
  - https://github.com/opengrep/opengrep
  - https://github.com/opengrep/opengrep-rules/blob/main/LICENSE
- **ESLint Security Plugin & Oxlint**:
  - https://github.com/eslint-community/eslint-plugin-security (Apache-2.0)
  - https://github.com/oxc-project/oxc (MIT)
  - https://oxc.rs/
- **Container Smoke Checks (Streamlit, FastAPI, Docker)**:
  - https://docs.streamlit.io/ (`/_stcore/health`, WebSocket `/_stcore/stream`, `streamlit.testing.v1.AppTest`)
  - https://fastapi.tiangolo.com/ (`lifespan`, `/openapi.json`)
  - https://docs.docker.com/reference/dockerfile/ (`HEALTHCHECK`)
- **SARIF 2.1.0 Specification**:
  - https://docs.oasis-open.org/sarif/sarif/v2.1.0/os/sarif-v2.1.0-os.html
  - https://docs.oasis-open.org/sarif/sarif/v2.1.0/errata01/os/schemas/sarif-schema-2.1.0.json
