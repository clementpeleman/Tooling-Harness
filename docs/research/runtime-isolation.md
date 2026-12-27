# Isolated Web-App Container Runtimes & SSO Reverse-Proxy Options

> [!IMPORTANT]
> **Refined by [ADR-0004](../adr/0004-eu-sovereign-governance-and-secretless-v1.md) (Dec 2026):** The isolation, subdomain cookie-boundary (`__Host-`), Caddy `forward_auth` (CVE-2026-30851), and default-deny egress findings below remain active, while V1 SaaS hosting now targets **EU-sovereign infrastructure outside the US CLOUD Act** (e.g., Hetzner, OVHcloud, or Scaleway with Kata/Firecracker, or EU BYOC) rather than Fly.io as the default SaaS host. Public open-core / self-hosted packaging is deferred past day one.

> **Context:** Wayfinder research for [#121](https://github.com/clementpeleman/Tooling-Harness/issues/121). Evaluates lightweight runtime, isolation, SSO reverse-proxy, and scale-to-zero architectures for running untrusted employee-built web tools behind company OIDC SSO with per-tool subdomains, strict network isolation, resource limits, and auto-sleep—for both **single-node self-hosted (open-core)** and **managed multi-tenant SaaS** deployments.

---

## Executive Summary

Tooling Harness targets companies without a dedicated platform team ([ADR-0001](../adr/0001-turnkey-tool-hub-over-open-slots.md)), so the runtime must provide **strong default isolation with minimal operational ceremony** and support both a turnkey hosted SaaS and an optional single-server self-hosted install.

### Recommended Architectures

| Deployment model | Recommended stack | Why |
| --- | --- | --- |
| **Single-node self-hosted** (open-core / on-prem VPS) | **Docker Engine + gVisor (`runsc`, `systrap` platform)** + **Caddy (≥ v2.11.2) `forward_auth`** + **isolated per-app bridge networks / `enable_icc=false` + `DOCKER-USER` firewall** + **control-plane wake proxy** (or **Sablier**) | Runs on any commodity Linux VM without requiring nested virtualization (`/dev/kvm`), removes direct host-kernel syscall exposure, keeps operational footprint to a single host, and pairs cleanly with Caddy's Admin API and automatic wildcard TLS. Fall back to rootless **Podman + `pasta`** only if a strict no-root-daemon policy is mandated. |
| **Hosted multi-tenant SaaS** (commercial control plane) | **Fly.io Machines** (Firecracker microVMs, **custom 6PN network per tool/tenant**, Flycast private ingress, **`fly-replay`** behind a central OIDC SSO auth router, `auto_stop_machines = "suspend"` / `"stop"`) | Hardware-virtualized KVM isolation per tool, native per-tenant private network segmentation without managing VPCs or load balancers, sub-second wake-ups via memory suspend (≤ 4 GiB RAM), and per-second compute billing with no fixed load-balancer or plan floor. |

### Key Trade-Offs & Surprises

1. **Avoid Kata Containers / Firecracker as a self-hosted default:** Hardware-virtualized microVMs require `/dev/kvm` (bare metal or nested virtualization), which is disabled on most standard cloud VMs and entry-level VPS instances. **gVisor (`runsc`) with `systrap`** provides user-space syscall interception on any Linux VM.
2. **Subdomain SSO has a subtle browser-isolation trap ("cookie tossing" & same-site cookies):** Per-tool subdomains (`tool-a.apps.example.com`, `tool-b.apps.example.com`) provide **origin** isolation (SOP, `localStorage`, `IndexedDB`), but they share the same registrable domain (**same-site** for `SameSite` cookies) and any tool can set a `Domain=.apps.example.com` cookie. The control plane must live on a **separate origin/domain** (or register the tool wildcard domain on the Public Suffix List for SaaS), issue `__Host-` host-only cookies, and strip platform cookies and `Domain=` `Set-Cookie` attributes at the reverse proxy.
3. **Caddy `forward_auth` header-spoofing CVE:** Caddy versions `v2.10.0`–`v2.11.1` are vulnerable to **CVE-2026-30851** (`GHSA-7r4p-vjf4-gxv4`), where client-supplied headers matching `copy_headers` were not stripped before forwarding. Pin **Caddy ≥ v2.11.2** and defensively strip identity headers (`request_header -Remote-User`, etc.) before `forward_auth`.
4. **Cloud Run is strong on GCP but has wildcard & WebSocket friction:** Cloud Run's built-in domain mapping is in preview and does **not** support wildcards—per-tool subdomains require a Global External Application Load Balancer (~$18.25/mo per forwarding rule) or a custom proxy, default quotas cap at **1,000 services per region**, and Streamlit/Gradio apps that hold open WebSockets keep request-based billing running continuously.
5. **Modal is optimized for ephemeral code/AI sandboxes, not general web-app SaaS:** Modal Sandboxes provide crisp gVisor/KVM isolation and built-in `block_network` / `cidr_allowlist`, but Sandbox compute carries a **3× non-preemptible multiplier** and **custom domains require the $250/mo Team plan**.

---

## Comparison Matrix

### Container Runtimes & Managed Platforms

| Option | Isolation boundary | Shared host kernel? | Network isolation primitives | Resource limits | Scale-to-zero mechanism | Typical cold-start latency | Infra / host requirements | Ops complexity (small team) | Rough cost (50 tools, 22 active hrs/mo each) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Docker (`runc`) + `userns-remap` + hardening** | Linux namespaces, seccomp, cap-drop, UID/GID remap | **Yes** (direct host syscalls) | Per-app bridge / `--internal`, `enable_icc=false`, `DOCKER-USER` iptables | `--memory`, `--cpus`, `--pids-limit` | External (Sablier or custom wake proxy) | ~0.2–0.5s container start + app boot | Any Linux host | Low | ~$15–$50/mo fixed VPS |
| **Podman Rootless (`crun` + `pasta`)** | Unprivileged userns, no root daemon, seccomp | **Yes** (direct host syscalls) | `netavark` isolated bridges, `pasta` user-space net, `nftables` | cgroup v2 delegation (`--memory`, `--cpus`, `--pids-limit`) | External (Sablier Podman provider or systemd socket/proxy) | ~0.2–0.5s container start + app boot | Linux with cgroup v2 + systemd user delegation | Medium (port <1024, rootless firewall rules) | ~$15–$50/mo fixed VPS |
| **Docker + gVisor (`runsc`)** | User-space Go application kernel (Sentry + Gofer) | **Intercepted** (narrow host syscall surface) | Same as Docker + gVisor user-space netstack | Standard Docker cgroup limits (+ ~50 MiB Sentry overhead) | External (Sablier or custom wake proxy) | ~0.3–0.8s sandbox start + app boot | Any Linux host (`systrap`); optional `/dev/kvm` | Low–Medium (flag `--runtime=runsc`; rare syscall gaps) | ~$20–$60/mo fixed VPS |
| **Kata Containers + Firecracker** | Hardware KVM microVM + dedicated guest Linux kernel | **No** (separate guest kernel) | Per-VM virtio-net + host firewall / CNI | VM vCPU + RAM caps (+ ~50–150 MiB guest kernel overhead) | External (containerd / custom wake orchestrator) | ~100–300ms microVM boot + app boot | **Bare metal or nested virtualization (`/dev/kvm`)** | High (KVM host constraint, containerd/CRI wiring) | ~$50–$120+/mo (bare-metal / nested-virt VM) |
| **Fly.io Machines** | Hardware Firecracker microVM per Machine | **No** (separate guest kernel) | **Custom 6PN WireGuard network per app/tenant** + Flycast | Per-Machine vCPU/RAM presets (`shared-cpu-1x`, etc.) | Built-in Fly Proxy `auto_stop_machines` (`suspend` or `stop`) | **~100–250ms** (`suspend`, ≤ 4 GiB) / ~1–3s (`stop`) | Fully managed (Machines REST API) | Low–Medium (central auth router + `fly-replay`) | **~$17–$20/mo** (compute + rootfs + router) |
| **Google Cloud Run** | Gen1: **gVisor**; Gen2: **Linux microVM** (≥ 512 MiB) | Gen1: intercepted; Gen2: **No** | `--ingress=internal-and-cloud-load-balancing`, Direct VPC Egress, dedicated least-privilege SA | Per-service vCPU, memory, concurrency, max instances | Built-in (`min-instances=0`) | ~0.5–2s (Gen1 faster than Gen2) + app boot | Fully managed GCP (+ External ALB for wildcards) | Medium (ALB + URL mask, IAM/SA hygiene, 1k svc quota) | **~$25–$40/mo** typical; ~$115+/mo w/ always-open WebSockets |
| **Modal Sandboxes** | **gVisor** (default) or **KVM VMs** (beta) | Intercepted (gVisor) / No (VM) | Built-in `block_network=True`, `cidr_allowlist`, domain allowlists | Elastic burst billing (`max(request, actual)`), min 0.125 core / 128 MiB | Built-in idle timeout + memory snapshots | **< 1s** (sub-second container/sandbox start) | Fully managed (Python SDK / API; Team plan for custom domains) | Medium (Python-centric; custom routing for arbitrary web apps) | **~$250+/mo floor** (Team plan w/ $100 credits + 3× sandbox rate) |

### Self-Hosted Reverse Proxy & Scale-to-Zero Layer

| Component | Options compared | Primary differentiator for Tooling Harness |
| --- | --- | --- |
| **Reverse proxy & SSO enforcement** | **Caddy (`forward_auth`)** vs **Traefik (`ForwardAuth`)** | **Caddy** wins for turnkey single-node installs: zero-reload JSON Admin API (bindable to Unix socket, no Docker socket needed), built-in `on_demand_tls` with `ask` endpoint (or DNS-01 wildcard TLS), and simple `forward_auth`. **Traefik** relies heavily on Docker label discovery—requiring `/var/run/docker.sock` (which must be fronted by a read-only socket proxy)—and uses static/dynamic YAML splits. |
| **Scale-to-zero controller** | **Sablier** vs **Custom control-plane wake proxy** | **Sablier** ships ready-made Caddy/Traefik plugins, Docker/Podman providers, dynamic waiting pages, blocking wait mode, and "Scale, Don't Stop" throttling—great for fast V1 prototyping, though it requires container-engine socket access. A **thin wake handler inside the control plane** (or Caddy calling control-plane `/wake`) avoids a second privileged daemon and unifies OIDC RBAC, audit logging, and wake-up in one place. |

---

## Deep Dive: Single-Node Self-Hosted Stacks

### 1. Container Runtime & Kernel Isolation

Standard containers (`runc`) share the host Linux kernel directly; a kernel syscall vulnerability inside an employee-built (or AI-generated) web app with untrusted dependencies can lead to host escape.

* **Docker Engine (`runc`) + `userns-remap` + hardening** ([Docker userns-remap docs](https://docs.docker.com/engine/security/userns-remap/)):
  * Maps container UID `0` to an unprivileged host UID/GID range via `/etc/subuid` and `/etc/subgid`, so a container breakout lands as an unprivileged host user.
  * Must be paired with defense-in-depth flags: `--cap-drop=ALL`, `--security-opt=no-new-privileges:true`, `--read-only` (with bounded `--tmpfs /tmp:rw,noexec,nosuid,size=64m`), `--pids-limit=128`, `--memory`, `--cpus`, and Docker's default seccomp profile.
  * **Limitation:** The Docker daemon itself still runs as `root`, and apps still talk directly to the host kernel syscall interface.
* **Docker Rootless Mode** ([Docker Rootless docs](https://docs.docker.com/engine/security/rootless/)):
  * Runs both the daemon and containers as an unprivileged user using user namespaces and `RootlessKit` (`slirp4netns` / `pasta`).
  * **Documented limitations:** `overlay2` requires Linux kernel ≥ 5.11; cgroup resource limits (`--cpus`, `--memory`, `--pids-limit`) **only work with cgroup v2 + systemd** (otherwise silently ignored); **AppArmor and overlay networks are unsupported**; binding ports `< 1024` requires `CAP_NET_BIND_SERVICE` on `rootlesskit` or lowering `net.ipv4.ip_unprivileged_port_start`.
* **Podman Rootless (`crun` + `pasta` + `netavark`)** ([Podman docs](https://docs.podman.io/), [Netavark](https://github.com/containers/netavark)):
  * Daemonless and rootless by default; avoids a persistent root daemon entirely.
  * Podman 5+ defaults to **`pasta`** for user-space rootless networking and **`netavark`** + `aardvark-dns` for isolated multi-container bridges. With **cgroup v2** systemd user delegation, `--memory`, `--cpus`, and `--pids-limit` enforce cleanly without root.
  * **Trade-off:** Still shares the host kernel directly, and single-server ops (host-level firewall rules blocking RFC1918/metadata from rootless namespaces) are slightly subtler than rootful Docker + `DOCKER-USER` + gVisor.
* **gVisor (`runsc`) with Docker** ([gVisor Docker Quick Start](https://gvisor.dev/docs/user_guide/quick_start/docker/)):
  * Adds an OCI-compliant user-space application kernel (**Sentry**, written in memory-safe Go) and an isolated filesystem proxy (**Gofer**). Instead of exposing ~350+ host Linux syscalls to untrusted apps, Sentry implements the Linux ABI in user space and makes a narrow, seccomp-filtered set of calls to the host kernel.
  * **Platforms:** Supports **`systrap`** (default on modern Linux; works on **any** standard cloud VM with no `/dev/kvm`) and **`kvm`** (hardware-backed address space when `/dev/kvm` is available).
  * **Overhead & caveats:** ~50 MiB baseline RAM per sandbox for Sentry; syscall-heavy I/O and high-throughput networking are slower than native `runc`, though typical internal CRUD/dashboard/form web apps see negligible user-facing impact. A small fraction of obscure Linux syscalls/ioctls are unimplemented. Still requires defense-in-depth (historical bugs like virtual device escapes show no single layer is infallible).
* **Kata Containers + Firecracker** ([Kata Containers](https://katacontainers.io/), [Firecracker docs](https://github.com/firecracker-microvm/firecracker/tree/main/docs)):
  * Runs each container/pod inside a hardware-virtualized KVM microVM with its own minimal guest Linux kernel and `kata-agent` over `vsock`.
  * Boot overhead is ~100–300ms; RAM overhead is ~50–150 MiB per microVM for the guest kernel and agent.
  * **Self-hosted blocker:** Requires Intel VT-x / AMD-V exposed as `/dev/kvm`. Standard VMs on AWS EC2 (non-`.metal`), DigitalOcean, Hetzner Cloud, and most corporate VMs do **not** enable nested virtualization by default—making Kata unsuitable as a turnkey single-server open-core default.

### 2. Network Isolation on a Single Host

Untrusted tools must not reach (a) sibling tools, (b) the control plane, database, or Docker socket, or (c) host services and cloud instance metadata (`169.254.169.254`).

1. **Block sibling tools (east-west isolation):**
   * **Never** attach multiple untrusted tools to a standard shared Docker bridge (`enable_icc=true` by default allows direct container-to-container TCP/UDP).
   * Use either **one dedicated bridge network per tool** (connecting only the reverse proxy and that tool—with `--internal` if the tool needs zero internet egress) OR a shared tool bridge with `--opt com.docker.network.bridge.enable_icc=false` ([Docker packet filtering & firewalls](https://docs.docker.com/network/packet-filtering-firewalls/)). Note: if using per-app bridges at scale (> ~100 tools), configure `default-address-pools` in Docker and detach stopped networks or prefer `enable_icc=false` + explicit container IP routing to avoid Linux bridge/subnet exhaustion.
2. **Block host services, control plane, and cloud metadata:**
   * Docker bypasses standard `UFW`/host `FORWARD` rules; all egress filtering **must** live in the **`DOCKER-USER`** iptables chain ([Docker firewall docs](https://docs.docker.com/network/packet-filtering-firewalls/)).
   * In `DOCKER-USER`, drop traffic originating from the tool subnet CIDR destined to:
     * `169.254.0.0/16` (AWS/GCP/Azure link-local metadata service) and `fd00:ec2::254/128` (IPv6 IMDS).
     * Private/internal host & control-plane CIDRs (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `100.64.0.0/10`, `127.0.0.0/8`), allowing only `ESTABLISHED,RELATED` return traffic to the reverse proxy.
   * On AWS EC2 hosts, also enforce **IMDSv2 with `HttpPutResponseHopLimit=1`** ([AWS EC2 IMDS docs](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html)). Because bridged container packets cross a virtual router hop, a hop limit of `1` causes IMDSv2 token responses to be dropped before reaching containers—giving defense-in-depth at the cloud hypervisor layer.
   * **Zero-trust egress option:** Attach tool containers exclusively to Docker `--internal` networks (zero direct routing to the internet or host) and route declared outbound API calls through an explicit HTTP/HTTPS allowlist proxy (e.g., Squid/Envoy) configured from the tool's **Gate** manifest.
3. **Protect the container socket:**
   * Never mount `/var/run/docker.sock` into any tool container—or even directly into an internet-facing reverse proxy. If a component only reads container metadata (e.g., Traefik), mediate access through a read-only socket proxy; better yet, have the control plane push routes to **Caddy's Admin API** over a local Unix domain socket (never exposed on `0.0.0.0:2019`).

### 3. SSO Reverse Proxy: Caddy vs. Traefik

```mermaid
flowchart LR
    browser["Employee Browser<br/>https://tool-a.apps.company.com"] --> proxy["Caddy (>= v2.11.2)<br/>TLS + header/cookie strip"]
    proxy -- "1. forward_auth<br/>(Host, URI, session cookie)" --> cp["Control Plane Auth & RBAC<br/>(OIDC session + Toolrechten)"]
    cp -- "200 + X-Remote-User<br/>or 302 to IdP / 403" --> proxy
    proxy -- "2. Wake if sleeping" --> wake["Wake Controller / Sablier"]
    proxy -- "3. Reverse proxy<br/>(platform cookies stripped)" --> app["Tool A Sandbox<br/>(gVisor runsc, isolated net)"]
```

* **Caddy (`forward_auth`)** ([Caddy reverse_proxy / forward_auth docs](https://caddyserver.com/docs/caddyfile/directives/reverse_proxy)):
  * Sends a subrequest to the control plane's `/auth/verify` endpoint with original `X-Forwarded-Host` and `X-Forwarded-Uri`. The control plane validates the company OIDC session, checks per-tool permissions (`Toolrechten`), and returns `200` with identity headers (`copy_headers Remote-User Remote-Email`) or `302` to OIDC login / `403` Forbidden.
  * **Wildcard TLS:** Supports automatic ACME **DNS-01** wildcard certificates (`*.apps.company.com`) or **`on_demand_tls`** gated by an internal `ask` endpoint (`http://control-plane/internal/tls-ask?domain=...`) to prevent ACME rate-limit abuse when onboarding custom company domains.
  * **Security requirement (CVE-2026-30851):** Versions `v2.10.0`–`v2.11.1` failed to sanitize client-supplied headers matching `copy_headers` ([GHSA-7r4p-vjf4-gxv4](https://github.com/caddyserver/caddy/security/advisories/GHSA-7r4p-vjf4-gxv4)). Always deploy **Caddy ≥ v2.11.2**, explicitly strip incoming identity headers (`request_header -Remote-User`, etc.), and strip platform SSO cookies before proxying upstream so untrusted tools never see the user's hub session cookie.
* **Traefik (`ForwardAuth`)** ([Traefik ForwardAuth docs](https://doc.traefik.io/traefik/middlewares/http/forwardauth/)):
  * Equivalent `ForwardAuth` middleware (`authResponseHeaders`, `trustForwardHeader`) and ACME DNS-01 wildcard support.
  * **Operational drawback for Tooling Harness:** Traefik's flagship workflow discovers routes via Docker container labels, which requires Docker socket access (`:ro` or socket proxy) and couples routing state to container lifecycle—meaning stopped containers need extra configuration (`allowEmptyServices` / Sablier) to stay routable when scaled to zero.

### 4. Scale-to-Zero Auto-Sleep (Self-Hosted)

* **Sablier** ([Sablier docs](https://sablierapp.dev/)):
  * Open-source scale-to-zero controller supporting Docker, Podman, Swarm, Kubernetes, and Systemd, with native plugins for **Caddy** (`sablier-caddy-plugin`) and **Traefik**.
  * Offers three UX modes:
    1. **Dynamic strategy:** Serves a themed auto-refreshing HTML "Waking up tool…" waiting page until the container passes readiness checks.
    2. **Blocking strategy:** Holds the HTTP request open (up to timeout) until the container boots, then proxies seamlessly—ideal for API/XHR/asset calls.
    3. **"Scale, Don't Stop" mode:** Throttles idle containers' CPU/memory/IO instead of stopping them, trading small idle RAM for near-zero wake latency.
  * Idle timeout is controlled via `sessionDuration` (e.g., `15m` or `30m` after last request).
* **Custom control-plane wake proxy:**
  * Because the Tooling Harness control plane already manages container creation, OIDC RBAC, and health checks, embedding wake-on-request directly into the control plane (e.g., Caddy routes sleeping tools to a control-plane `/wake` upstream or a lightweight Go reverse proxy handles both auth + container start + readiness polling + reverse proxy) eliminates Sablier's extra Docker-socket dependency and gives first-class UI feedback (tool name, owner, cold-start progress).
* **Cold-start reality:** Starting an already-created stopped container (`start`) takes ~200–500ms (+ ~100–300ms for gVisor Sentry init), plus application startup (~0.3–1s for Go/Node static apps, ~1.5–4s for Python/Streamlit/FastAPI). Total cold start is typically **1–4 seconds**—acceptable for internal workplace tools when accompanied by a clean loading screen.

---

## Deep Dive: Managed Multi-Tenant Container Platforms

### 1. Fly.io Machines (Recommended for Hosted SaaS)

* **Isolation boundary:** Every Fly Machine runs inside a dedicated **Firecracker KVM microVM** with its own Linux kernel ([Run User Code on Fly Machines](https://fly.io/docs/machines/guides/run-user-code/)).
* **Network isolation:** By default, all apps inside a single Fly organization share one WireGuard IPv6 mesh (**6PN**) and can reach each other via `.internal` DNS. **Critical requirement:** To isolate untrusted tools from each other and from the control plane, create each tool (or tenant) app on a **custom private network** (`POST /v1/apps` with a unique `network` parameter / `fly apps create --network <id>`) ([Custom Private Networks](https://fly.io/docs/networking/custom-private-networks/)). Apps on separate custom 6PN networks cannot communicate at L3/L4.
* **SSO & per-tool subdomain routing:** Run a central **Auth Router** app behind wildcard TLS (`*.apps.toolingharness.com`) that terminates OIDC SSO, verifies per-tool RBAC, strips platform cookies/spoofed headers, attaches an HMAC-signed identity header, and responds with `fly-replay: app=<tool-app>` ([Dynamic Request Routing / `fly-replay`](https://fly.io/docs/networking/dynamic-request-routing/)). Assign each tool a private **Flycast** address (no public IPv4/IPv6) so it is reachable *only* through Fly Proxy via the Auth Router.
* **Scale-to-zero & cold start:** Fly Proxy natively supports `auto_stop_machines` with two modes:
  * `"stop"`: Shuts down the microVM completely; cold boot takes ~1–3s + app startup.
  * `"suspend"`: Snapshots microVM memory and resumes in **~100–250ms**.
  * **Documented `suspend` caveats:** Limited to Machines with **≤ 4 GiB RAM**; no swap; **not durable** (host maintenance/migration falls back to a full cold boot, so apps must tolerate fresh starts); internal VM clock may drift briefly until NTP resyncs after resume.
* **Pricing:** Per-second billing while running (~$2.19/mo always-on for `shared-cpu-1x` 256 MiB, ~$3.69/mo for 512 MiB, ~$6.70/mo for 1 GiB in low-cost regions). **Zero compute charge when stopped or suspended**—only rootfs storage at **$0.15/GB/month** ([Fly.io Pricing](https://fly.io/docs/about/pricing/)).

### 2. Google Cloud Run (Strong Runner-Up for GCP-Native Teams)

* **Isolation boundary:** Offers two execution environments at identical pricing ([Execution Environments](https://cloud.google.com/run/docs/configuring/execution-environments)):
  * **First generation (gVisor):** Fast cold starts, supports < 512 MiB RAM, emulates most Linux syscalls.
  * **Second generation (Linux microVM):** Full Linux compatibility, higher CPU/network performance, NFS support, requires **≥ 512 MiB RAM**, slightly slower cold starts.
* **Network & metadata isolation:**
  * Every Cloud Run service has a metadata server (`169.254.169.254` / `metadata.google.internal`) tied to its assigned **Service Account**. Never use the default Compute Engine service account (which often holds broad Editor roles); assign a **dedicated zero-IAM-permission service account** to untrusted tool services.
  * Set `--ingress=internal-and-cloud-load-balancing` so tools cannot be hit directly on their `*.run.app` URLs bypassing SSO. Use **Direct VPC Egress** + Cloud Firewall / VPC Service Controls if outbound egress must be filtered.
* **Wildcard subdomains & quotas:**
  * Built-in Cloud Run domain mappings are in Preview and **do not support wildcard domains** ([Map Custom Domains](https://cloud.google.com/run/docs/mapping-custom-domains)). Serving `<tool>.apps.example.com` requires either a **Global External Application Load Balancer** with URL masks (adding ~$18.25/mo per forwarding rule + data processing) or a custom edge proxy (e.g., Cloudflare Workers / Caddy) invoking private Cloud Run services with OIDC identity tokens.
  * Default quota is **1,000 Cloud Run services per region per project** ([Cloud Run Quotas](https://cloud.google.com/run/docs/quotas))—sufficient for early SaaS, requires quota increases or multi-project sharding at scale.
* **Billing nuance:** Tier 1 request-based billing charges `$0.00002400/vCPU-s`, `$0.00000250/GiB-s`, `$0.40/million requests`, with a monthly free tier (`180k vCPU-s`, `360k GiB-s`, `2M requests`) ([Cloud Run Pricing](https://cloud.google.com/run/pricing)). Under request-based billing, CPU is throttled between requests—**except** for open WebSockets/SSE (common in Streamlit, Gradio, NiceGUI), which count as active requests for the entire connection lifetime and can inflate bills significantly.

### 3. Modal (Best for Ephemeral Sandboxes, Poor Fit as General Web-App PaaS)

* **Isolation boundary:** Modal Sandboxes default to **gVisor** (`runsc`) with a **KVM VM** runtime in beta, and are strictly isolated from other workspace resources ([Modal Sandboxes](https://modal.com/docs/guide/sandbox)).
* **Network isolation:** Best-in-class declarative egress controls (`block_network=True`, `cidr_allowlist`, and domain allowlists directly in the Sandbox API).
* **Cold start & snapshots:** Sub-second cold starts with memory snapshot support; supports HTTP/WebSocket tunnels and web servers (`@modal.web_server`, `@modal.asgi_app`).
* **Why it's a weaker fit for Tooling Harness V1:**
  * **Cost model:** Non-preemptible compute (including CPU Sandboxes) carries a **3× multiplier** over base serverless rates (~$0.141/physical-core-hr CPU, ~$0.024/GiB-hr RAM), billed on `max(request, actual)` with elastic bursting ([Modal Pricing](https://modal.com/pricing)).
  * **Custom domains gate:** Mapping custom/wildcard domains requires the **Team plan ($250/month base, includes $100 credits)**.
  * **Ecosystem fit:** Strongly Python-SDK-driven; running arbitrary employee-built Node/Go/Rust/PHP Dockerfiles behind a turnkey multi-tenant SSO proxy adds friction compared to Fly Machines or Cloud Run.

---

## Cross-Cutting Security Boundary Analysis

Regardless of runtime choice, an employee-built internal tool hub must enforce **seven concrete boundaries**:

| Threat vector | Concrete attack | Mandatory control |
| --- | --- | --- |
| **1. Kernel / container escape** | Malicious or vulnerable npm/PyPI package exploits host Linux kernel syscall. | Use **Firecracker microVMs** (Fly Machines) or **gVisor `runsc`** (self-hosted / Cloud Run Gen1). Never run untrusted tools as privileged `runc` containers. |
| **2. Sibling-tool lateral movement** | Compromised Tool A scans RFC1918 / bridge subnet and hits Tool B's unauthenticated internal HTTP port. | Self-hosted: per-app bridge or `enable_icc=false` + `DOCKER-USER` drop. Fly.io: **custom 6PN network per app/tenant**. Cloud Run: `--ingress=internal-and-cloud-load-balancing` + per-service IAM. |
| **3. Control-plane & socket compromise** | Tool reaches control-plane DB, Caddy Admin API (`:2019`), or `/var/run/docker.sock`. | Never mount Docker socket into apps; bind Caddy Admin API to local Unix socket; block host gateway & control-plane CIDRs in `DOCKER-USER`; separate control-plane network. |
| **4. Cloud metadata SSRF** | Tool fetches `http://169.254.169.254/...` to steal host IAM credentials. | Drop `169.254.0.0/16` & `fd00:ec2::254/128` in `DOCKER-USER`; enforce **AWS IMDSv2 hop limit = 1**; on Cloud Run, bind a **zero-permission Service Account** to tool services. |
| **5. Browser cookie tossing & `SameSite` leak** | Tool A on `a.apps.company.com` sets `Domain=.apps.company.com` cookie or triggers authenticated cross-origin requests to `hub.apps.company.com` (same registrable domain = **same-site**). | Host the control plane on a **separate registrable domain** (or submit the SaaS tool wildcard domain to the **Public Suffix List**). Use **`__Host-`** host-only cookies ([MDN Cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies)). At the reverse proxy, **strip platform session cookies** on incoming requests to tools and reject/strip `Domain=` attributes on upstream `Set-Cookie` responses. |
| **6. Identity header spoofing** | Client sends forged `Remote-User: ceo@company.com` header past `forward_auth`. | Pin **Caddy ≥ v2.11.2** (fixes **CVE-2026-30851** / [GHSA-7r4p-vjf4-gxv4](https://github.com/caddyserver/caddy/security/advisories/GHSA-7r4p-vjf4-gxv4)); unconditionally delete all trusted identity headers (`request_header -Remote-*`) before auth runs; optionally pass a short-lived HMAC/JWT assertion instead of plain headers. |
| **7. Resource exhaustion (noisy neighbor)** | Infinite loop, memory leak, fork bomb, or disk fill crashes sibling tools or the host. | Enforce hard cgroup v2 / VM limits per tool: CPU quota (`0.5`–`1` vCPU), memory cap (`256`–`512 MiB`, swap disabled), `--pids-limit=128`, read-only rootfs with bounded `tmpfs`, and per-tool log rotation limits (`max-size`, `max-file`). |

---

## Rough Cost Model

**Benchmark workload:** One mid-sized company running **50 employee-built web tools** (each sized at 512 MiB RAM, 1 vCPU / `shared-cpu-1x`, ~500 MB rootfs/image), each actively used **1 hour per business day** (22 active hours/month per tool = **1,100 active tool-hours/month** = 3,960,000 active seconds/month; peak ~5–10 tools awake concurrently).

| Deployment option | Compute & storage math (published unit rates) | Fixed platform / proxy overhead | Estimated monthly cost | Scaling shape |
| --- | --- | --- | --- | --- |
| **Self-hosted VPS** (Docker + gVisor + Caddy) | 4 vCPU / 8–16 GB RAM Linux VM (~5–10 concurrent tools × ~580 MiB incl. Sentry + control plane) | $0 software license | **~$15–$50/mo** | Flat step-function; marginal sleeping tool ≈ $0 (disk only) |
| **Fly.io Machines** (`shared-cpu-1x`, 512 MiB) | 1,100 hrs × ~$0.005125/hr = **$5.64** compute; 25 GB rootfs × $0.15/GB = **$3.75** | 1 always-on auth router/control plane (~$7–$10/mo) | **~$17–$20/mo** | Linear per active second + $0.075/mo per sleeping 500 MB tool |
| **Google Cloud Run** (Tier 1, 1 vCPU / 0.5 GiB, request-based) | Bursty HTTP (10% active request time = 396k s): (396k − 180k free) × $0.000024 = **$5.18** CPU, $0 RAM (in free tier). *Always-open WebSockets (3.96M s): ~$95/mo.* | Global External ALB forwarding rule: **$18.25/mo** (+ data processing + control plane) | **~$25–$40/mo** *(bursty)*; **~$115+/mo** *(WebSocket apps)* | Very cheap for stateless HTTP; expensive for persistent WebSocket/SSE apps |
| **Modal Sandboxes** (0.5 physical core = 1 vCPU, 0.5 GiB, 3× multiplier) | 1,100 hrs × (0.5 × $0.141 + 0.5 × $0.024) = **$90.75** (covered by Team $100 credit) | **Team plan required for custom domains: $250/mo** | **~$250/mo floor** | High entry floor; best economics only for short-lived burst compute |

---

## Primary Sources

### Self-Hosted Runtimes & Isolation
* Docker — Isolate containers with a user namespace (`userns-remap`): <https://docs.docker.com/engine/security/userns-remap/>
* Docker — Run the Docker daemon as a non-root user (Rootless mode & Known Limitations): <https://docs.docker.com/engine/security/rootless/>
* Docker — Packet filtering and firewalls (`DOCKER-USER`, `enable_icc`): <https://docs.docker.com/network/packet-filtering-firewalls/>
* gVisor — Docker Quick Start (`runsc`, Sentry/Gofer, `systrap`/`kvm`): <https://gvisor.dev/docs/user_guide/quick_start/docker/>
* Podman — Official Documentation (`pasta`, rootless cgroup v2): <https://docs.podman.io/>
* Netavark — Container network stack repository: <https://github.com/containers/netavark>
* Kata Containers — Architecture & Documentation: <https://katacontainers.io/>
* AWS Firecracker — MicroVM Documentation: <https://github.com/firecracker-microvm/firecracker/tree/main/docs>

### Reverse Proxies, Scale-to-Zero & Web/Cloud Security
* Caddy — `reverse_proxy` & `forward_auth` directive documentation: <https://caddyserver.com/docs/caddyfile/directives/reverse_proxy>
* Caddy Security Advisory — CVE-2026-30851 (`forward_auth` `copy_headers` sanitization): <https://github.com/caddyserver/caddy/security/advisories/GHSA-7r4p-vjf4-gxv4>
* Traefik — `ForwardAuth` middleware reference: <https://doc.traefik.io/traefik/middlewares/http/forwardauth/>
* Sablier — Scale-to-zero documentation (Docker/Podman providers, Caddy/Traefik plugins): <https://sablierapp.dev/>
* MDN Web Docs — Using HTTP cookies (`Domain`, host-only cookies, `__Host-` prefix, `SameSite`): <https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies>
* AWS EC2 — Configure Instance Metadata Service options (IMDSv2 hop limit): <https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html>

### Managed Container Platforms
* Fly.io — Run User Code on Fly Machines: <https://fly.io/docs/machines/guides/run-user-code/>
* Fly.io — Custom Private Networks (6PN tenant isolation): <https://fly.io/docs/networking/custom-private-networks/>
* Fly.io — Dynamic Request Routing (`fly-replay`): <https://fly.io/docs/networking/dynamic-request-routing/>
* Fly.io — Pricing (Machines, rootfs, volumes): <https://fly.io/docs/about/pricing/>
* Google Cloud Run — Execution environments (Gen1 gVisor vs Gen2 microVM): <https://cloud.google.com/run/docs/configuring/execution-environments>
* Google Cloud Run — Map custom domains (wildcard limitation & Global External ALB): <https://cloud.google.com/run/docs/mapping-custom-domains>
* Google Cloud Run — Quotas and limits: <https://cloud.google.com/run/docs/quotas>
* Google Cloud Run — Pricing: <https://cloud.google.com/run/pricing>
* Modal — Sandboxes guide (gVisor/KVM, networking, snapshots): <https://modal.com/docs/guide/sandbox>
* Modal — Pricing (per-second billing, 3× non-preemptible multiplier, Team plan): <https://modal.com/pricing>
