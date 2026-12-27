# Portward — Volledige Projectpiramide & Uitvoeringsblauwdruk

> [!IMPORTANT]
> **Waarom een piramide?** Elke hogere trede rust op beslissingen uit de trede eronder. Je legt geen database-tabellen of Stripe-facturatie vast (Trap 4–5) voordat je manifest- en vrijgavecontracten sluiten (Trap 3), en die contracten vloeien rechtstreeks voort uit je harde beveiligingsgrenzen (Trap 2) en doelgroepkeuze (Trap 1).

**Statuslegende op elk hoofd- en sub-item:**
- `✅` **Vastgelegd** — Besloten en uitgewerkt in ADR's, woordenlijst, technisch onderzoek of het `web/`-prototype.
- `🟡` **Deels vast / Te valideren** — Ontwerprichting of hypothese ligt klaar, maar wacht op klantvalidatie (`#124`) of een laatste specificatieknoop (`#125`–`#128`).
- `⬜` **Nog vast te leggen / Te bouwen** — Moet nog gespecificeerd, juridisch ingericht of technisch gebouwd worden.

---

## 1. De 7 Trappen in één Oogopslag

```
                            ▲
                           /7\            TRAP 7 — FASE-2 EUROPESE MOAT & SCHALING (~5% vast)
                          /---\           7.1 Benelux ERP-adapters · 7.2 On-prem tunnel & HTTP MCP Gateway · 7.3 Git-sync, SIEM & BYOC
                         /  6  \
                        /-------\         TRAP 6 — GO-TO-MARKET, VALIDATIE & PILOT-OPERATIE (~15% vast)
                       /    5    \        6.1 Merkuitrol & site · 6.2 PLG-wig & CISO-dossier · 6.3 30-dgn pilots · 6.4 Onboarding & KPI's
                      /-----------\
                     /      4      \      TRAP 5 — JURIDISCH, COMPLIANCE, FINANCIËN & BEDRIJF (~20% vast)
                    /---------------\     5.1 EU-BV, domein & merk · 5.2 MSA, EU-DPA & PLD · 5.3 Eigen NIS2/CyFun · 5.4 Prijstiers & marge
                   /        3        \
                  /-------------------\   TRAP 4 — TECHNISCHE STACK, DATAMODEL & V1 BOUW (~15% vast)
                 /          2          \  4.1 Control Plane & DB (#128) · 4.2 `pw` CLI/MCP · 4.3 Gate-worker · 4.4 MicroVM/Proxy (#125) · 4.5 Prod-UI & tests
                /-----------------------\
               /            1            \ TRAP 3 — PRODUCT-, UX- & GOVERNANCE-CONTRACTEN (~65% vast)
              /---------------------------\ 3.1 Dual intake & `pw dev` · 3.2 `tool.toml` (#127) · 3.3 Gate-regels (#126) · 3.4 Vrijgeven/Rollback · 3.5 Hub/Signalen · 3.6 Register
             /                             \
            /-------------------------------\ TRAP 2 — BEVEILIGINGS-, ISOLATIE- & SOEVEREINITEITSARCHITECTUUR (~85% vast)
           /                                 \ 2.1 4 vertrouwenszones · 2.2 Niet-CLOUD Act EU · 2.3 MicroVM & scale-to-zero · 2.4 Edge SSO & `__Host-` · 2.5 Offline Gate · 2.6 Secretless & `/data`
          /___________________________________\
                                                TRAP 1 — FUNDAMENT: PROBLEEM, MARKT, DOELGROEP & DOMEINTAAL (~90% vast)
                                                1.1 Shadow Software probleem · 1.2 ICP 25–500 FTE · 1.3 Positionering · 1.4 GLOSSARY & non-goals · 1.5 Klantvalidatie (#124)
```

---

## 2. Uitputtende Uitwerking per Trap (Items & Sub-items)

### Trap 1 — Fundament: Probleem, Markt, Doelgroep & Domeintaal *(~90% vast)*

De vloerplaat van **Portward**. Als hier iets verandert, verschuift alles erboven.

#### 1.1 Probleemdefinitie & Marktdynamiek (*Van Shadow AI naar Shadow Software*)
- `✅` **Verschuiving van knelpunt:** Met coding-agents (Claude Code, Cursor, Codex, Antigravity) bouwt een domeinexpert in een middag een werkende webtool; bouwen zelf is geen bottleneck meer ([productonderzoek.md](discovery/productonderzoek.md)).
- `✅` **Distributie- & installatiebarrière:** Collega's kunnen niet bij `localhost` en willen of mogen geen Python, Node, `uv` of Git installeren.
- `✅` **Shadow-IT & secret-lekkage:** Bouwers zetten apps op persoonlijke cloudaccounts zonder bedrijfs-SSO en plakken live API-sleutels in `.env`-bestanden (ruim 2× meer gelekte secrets en stijgende kwetsbaarheden over AI-iteraties heen).
- `✅` **Governance- & auditblinde vlek:** IT/CISO heeft geen register van welke interne AI-tools draaien, wie eigenaar is en welke data of externe modellen ze raken (acuut onder NIS2, EU AI Act en PLD).
- `✅` **Continuïteitsbreuk ("toolkerkhof"):** Geen laagdrempelige plek voor collega-feedback en stille uitval zodra de oorspronkelijke bouwer van functie wisselt of uit dienst treedt.
- `✅` **Gedragsinzicht:** Verbieden werkt averechts (66% gebruikt niet-toegestane AI-tools door), terwijl een veilig, gesanctioneerd bedrijfsalternatief adoptie snel kanaliseert.

#### 1.2 Doelgroep (ICP), Buyer Persona's & Anti-ICP
- `✅` **Primaire ICP:** Europese KMO+- en mid-marketbedrijven (**25–500 FTE**) waar vakmensen en developers AI-tools bouwen, maar **geen dedicated platform-engineeringteam** bestaat ([ADR-0001](adr/0001-turnkey-tool-hub-over-open-slots.md)).
- `✅` **Economische koper (Buyer):** IT Manager, CISO, Head of IT/Security of Operations Director die verantwoordelijk is voor toegangsbeheer, security en compliance-audits.
- `✅` **Drie werkvloerrollen:**
  - *IT / Platformbeheerder* (risicogrenzen goedkeuren, register exporteren, noodrem beheren).
  - *Maker & Bijdragende maker* (domeinexpert in finance/ops/lab/HR/legal of developer met eigen coding-agent).
  - *Gebruiker / Collega* (opent tools via bedrijfslogin zonder technische setup, geeft *Suggesties* en meldt problemen).
- `✅` **Geografische lancering:** Start in Benelux (Nederland & België — directe NIS2/Cbw/CyFun-urgentie en gedeelde ERP-stack), gebouwd voor heel Europa (Engelstalige product-UI).
- `✅` **Expliciete Anti-ICP (wie we niet bedienen in V1):**
  - Kleine teams (<15–20 FTE) zonder SSO-plicht of governance-pijn.
  - Grote enterprises (2.000+ FTE) met een bestaand intern developerplatform (Backstage, Kubernetes, eigen platformteam).

#### 1.3 Positionering, Categorie & Concurrentie-afbakening
- `✅` **Productcategorie:** *Turnkey, EU-Sovereign Internal Tool Hub* tussen elke coding-agent en de rest van het bedrijf (geen "doos met 6 open plaatsen" die de klant zelf moet bedraden).
- `✅` **Positionering t.o.v. US AI-runtimes (*WorkOS Atlas, Tray Helix*):** Geen US CLOUD Act-blootstelling, geen \$2.000/mnd SSO-drempel, en diepe Europese/Benelux ERP- en compliance-fit.
- `✅` **Positionering t.o.v. low-code (*Retool, Superblocks, Power Apps*):** Geen proprietary builder-lock-in (standaard Git-code uit elke agent) en **geen per-viewer seat-tax**.
- `✅` **Positionering t.o.v. dev-clouds & browser-builders (*Vercel, Netlify, Lovable, Bolt*):** Geen dubbele login of per-seat kosten, geen onvoorspelbare AI-creditburn, wél ingebouwde *Controlepoort*, secretless proxy en *Toolregister*.
- `✅` **Dubbel register in toon & merk:** Autoriteit en rust voor een CISO, maar kalm en begrijpelijk voor een labmedewerker of controller ([web/PRODUCT.md](../web/PRODUCT.md)).

#### 1.4 Canoniek Domeinmodel & Geparkeerde Non-Goals
- `✅` **Canoniek begrippenkader (`GLOSSARY.md`):** 19 scherp gedefinieerde domeinbegrippen (NL ↔ EN mapping in [README.md](../README.md)) zonder implementatieruis.
- `✅` **Verboden synoniemen bewaakt:** *Vrijgeven / Release* (nooit "deployen/publiceren"), *Conceptversie / Draft version* (nooit "staging/proefversie"), *Controlepoort / Gate* (nooit "CI-pipeline"), *Suggestie / Suggestion* (nooit "ticket/feature request"), *Signaal / Signal* (nooit "alert/incident").
- `✅` **Drie ononderhandelbare domeininvarianten:**
  1. *Een coding-agent geeft nooit zelf vrij* (technisch afgedwongen, niet via prompts).
  2. *Een Conceptversie raakt nooit live productiedata* (draait uitsluitend op schone/sample `/data`).
  3. *Metrieken dienen toolgezondheid en onderhoud, nooit het beoordelen of rangschikken van makers.*
- `✅` **Geparkeerde V1 non-goals ([ADR-0001](adr/0001-turnkey-tool-hub-over-open-slots.md), [ADR-0003](adr/0003-one-flow-over-two-maker-routes.md), [ADR-0004](adr/0004-eu-sovereign-governance-and-secretless-v1.md)):**
  - Geen eigen coding-agent, browser-IDE of visuele low-code editor bouwen.
  - Geen beheerde cloud-ontwikkelwerkruimtes (Coder, Eclipse Che) of vendor-SSH-deeplinks (*"Open in Claude"*).
  - Geen aparte "begeleide beginnersroute" of gesimuleerde prompt-repetities (gearchiveerd op Git-tag `archive/phase1-trials`).
  - Geen publieke open-core release of self-hosted packaging op dag 1.
  - Geen vrije Maker-Dockerfiles in V1 (latere beleidsoptie in *Bedrijfsinrichting*).
  - Geen netwerk-/endpoint Shadow-AI-scanners en geen langlopende achtergronddaemons of cron-pipelines in V1.

#### 1.5 Externe Probleem- & Koopvalidatie (Open Ticket `#124`)
- `⬜` **Werving gesprekspartners:** 3–5 doelbedrijven (25–500 FTE, Benelux) selecteren en uitnodigen, bij voorkeur telkens zowel de IT-/securitybeslisser als een actieve AI-maker.
- `⬜` **Interviewleidraad opstellen:** Niet-sturend gespreksscript rond huidige schaduwtools, incidenten/zorgen, goedkeuringsfrictie en doorloop van het klikbare `web/`-prototype.
- `🟡` **Hypothese 1 toetsen (Kooptrigger & prijs):** Wat opent het budget — NIS2/AI Act-auditdruk of veilig delen — en past €299–€499/mnd (Team, incl. SSO & onbeperkte gebruikers)?
- `🟡` **Hypothese 2 toetsen (Soevereiniteit):** Hoe scherp maken zij onderscheid tussen een US-cloud met EU-regio (AWS Frankfurt / Azure West-Europe) en een puur Europese host buiten de US CLOUD Act?
- `🟡` **Hypothese 3 toetsen (Goedkeuringsbalans):** Voelt eenmalige IT-goedkeuring bij een nieuwe tool, nieuw extern domein/connector of `/data`-opslag precies goed, te zwaar of te licht?
- `🟡` **Hypothese 4 toetsen (Connectoren & CLI-tools):** Welke eerste koppeling (EU-LLM, Exact, AFAS, Odoo, Teamleader, interne SQL) is direct na V1-kern onmisbaar, en hoe vaak komen lokale/offline CLI-tools nog voor?

---

### Trap 2 — Beveiligings-, Isolatie- & Soevereiniteitsarchitectuur *(~85% vast)*

Alle beveiligings- en vertrouwensgrenzen die **buiten** door AI gegenereerde app-code worden afgedwongen.

#### 2.1 Vier Vertrouwenszones & Drie Handhavingslagen
- `✅` **Zone 1 — Onvertrouwde werkplek:** Lokale projectmap, coding-agent, `pw` binary en kortlopend submit-only token in OS Keychain.
- `✅` **Zone 2 — EU Control Plane & Offline Gate:** Platform-beheerde bare Git-opslag, netwerkloze Gate-worker, RBAC-beleidsmotor, *Toolregister* en *Audit log*.
- `✅` **Zone 3 — EU MicroVM Runtime & Edge Front Door:** Identity-Aware Edge SSO-proxy, geïsoleerde scale-to-zero microVM's, per-tool `/data` met snapshots en de *Secretless Credential Proxy*.
- `✅` **Zone 4 — Externe IdP & Bedrijfssystemen:** Klant-IdP (Entra ID / Google / Okta) en expliciet goedgekeurde externe API's, EU-LLM's en ERP's.
- `✅` **Drie-lagen handhavingsmodel:** Laag 1 (advies via korte `AGENTS.md` & templates) → Laag 2 (herhaalbare procedures via `SKILL.md`, `pw mcp` pre-flight & `pw dev`) → Laag 3 (harde, onomzeilbare platformhandhaving).

#### 2.2 Juridische EU-Soevereiniteit & Cloud-Infrastructuur (`#125`)
- `✅` **Buiten US CLOUD Act ([ADR-0004](adr/0004-eu-sovereign-governance-and-secretless-v1.md)):** Verfijnt onderzoek `#121` — Amerikaanse PaaS-lagen (Fly.io, Cloudflare Containers) vallen af als standaard V1-host.
- `✅` **Volledige stack-residentie:** Niet alleen compute en `/data`, maar óók Git-repositories, KMS/secrets-vault, container-registry, backups en observability-logs blijven binnen EU-soevereine infrastructuur.
- `⬜` **Definitieve keuze primaire EU-cloudleverancier (`#125`):** Afweging en beslissing tussen **Hetzner** (sterkste prijs/bare-metal KVM voor Firecracker/Kata), **OVHcloud** (SecNumCloud / EU enterprise-certificeringen) en **Scaleway** (sterke EU-managed S3/KMS & AI-endpoints).
- `⬜` **Netwerk- & DNS-topologie:** Strikte domeinscheiding tussen het Portward control-plane (`app.portward.eu` / `git.portward.eu`) en klant-toolsubdomeinen (`<tool>.<klant>.portward.run` of Public Suffix List-registratie).

#### 2.3 Runtime-Isolatie, Netwerkscheiding & Scale-to-Zero (`#121`, `#125`)
- `✅` **Isolatiegrens gekozen:** Gedeelde Linux-kernel (`runc` Docker) is onvoldoende voor multi-tenant AI-code; multi-tenant SaaS gebruikt hardware-/hypervisor-isolatie (**Firecracker** of **Kata Containers**), en een latere single-node self-hosted optie gebruikt **Docker + gVisor (`runsc`, `systrap`)** zonder `/dev/kvm`-vereiste ([runtime-isolation.md](research/runtime-isolation.md)).
- `✅` **Default-deny egress:** Elke tool-microVM heeft standaard géén uitgaand internet; enkel verkeer naar de interne *Secretless Credential Proxy* (voor goedgekeurde scopes) is toegestaan.
- `✅` **Geen oost-west verkeer:** Volledige netwerkscheiding tussen verschillende tools én tussen verschillende klanten (geen gedeelde container-bridge).
- `⬜` **Concrete V1 microVM-orchestrator & wake-proxy (`#125`):** Keuze en ontwerp van hoe microVM's binnen ~300–1.500 ms ontwaken bij een geldig SSO-verzoek (inclusief open WebSocket-afhandeling voor Streamlit) en na X minuten inactiviteit slapen.
- `⬜` **Harde cgroup/VM-limieten vastleggen (`#127`):** Exacte standaardplafonds per tool (bijv. 0,5–1 vCPU, 512 MB–1 GB RAM, max processen, geheugen-/disk-quotas en log-rate-limiting tegen DoS).

#### 2.4 Identity-Aware Edge SSO, RBAC & Cookie-Isolatie (`#121`, `#125`)
- `✅` **Geen commerciële SSO-inkoop ("SSO Margin Cliff" vermeden):** Zelf-gehoste open-source identiteitslaag houdt brutomarge op 78%–87% bij €299–€499/mnd abonnementen ([productonderzoek.md §6](discovery/productonderzoek.md)).
- `✅` **Cookie-tossing & header-spoofing afgedekt:** `__Host-` host-only sessiecookies, strippen van platformcookies richting de microVM, strippen van `Domain=` op `Set-Cookie`-responses, en pinnen van **Caddy `>= v2.11.2`** met expliciete header-sanitatie tegen `CVE-2026-30851`.
- `✅` **Zero-auth boilerplate voor makers:** Edge proxy controleert RBAC vóór wake-up en injecteert een kortlopende ondertekende `X-Platform-Identity` JWT (`sub`, `email`, `name`, `groups`, `tool_role`).
- `⬜` **Definitieve keuze Ory Polis (Jackson) vs. Casdoor (`#125`):** Beslissing op basis van SAML 2.0 + OIDC + SCIM 2.0 stabiliteit met Microsoft Entra ID, Google Workspace en Okta, operationele footprint en licentie (Apache-2.0).
- `⬜` **SCIM vs. Just-in-Time groepssync fallback:** Vastleggen hoe groepen en uitdiensttreding werken voor Team-klanten die wél OIDC/SAML SSO koppelen maar nog geen SCIM-provisioning hebben geactiveerd.

#### 2.5 Offline 4-Staps Controlepoort / Gate (`#120`, `#126`)
- `✅` **Licentie-veilige, 100% offline V1 scanner-stack ([gate-scanners.md](research/gate-scanners.md)):**
  - *Stage 1 (Secrets):* **Gitleaks CLI** (`MIT`).
  - *Stage 2 (Dependencies & Malware):* **OSV-Scanner v2** (`Apache-2.0`) tegen vooraf gesynchroniseerde offline PyPI/npm OSV-database (inclusief `MAL-*` slopsquatting-detectie).
  - *Stage 3 (SAST & Scope):* **Ruff** (`MIT`, gecureerde `flake8-bandit` `S`-regels) + **Opengrep** (`LGPL-2.1` losse binary via subprocess) met **first-party MIT/Apache-2.0 YAML-regels** (vermijdt `AGPL` TruffleHog, `Semgrep Rules License` en `Commons Clause` op `opengrep-rules`).
  - *Stage 4 (Smoke-check):* Egress-geblokkeerde externe HTTP-bootprobe + headless **Streamlit `AppTest`** (omdat `/_stcore/health` `app.py` niet uitvoert).
- `✅` **Anti-bypass hardening tegen coding-agents:** Alle inline suppressies en repo-eigen scannerconfigs worden genegeerd (`--ignore-gitleaks-allow`, `--isolated --ignore-noqa`, `--disable-nosem`, platform-owned `--config`).
- `⬜` **Eerste first-party Opengrep-regelset (~15–25 regels) schrijven (`#126`):** Concrete Node/TS & Python regels voor command/SQL-injectie, SSRF/hardcoded externe fetches buiten proxy, uitgeschakelde TLS-verificatie en onveilige deserialisatie.
- `⬜` **Veilige dependency-installatie vóór offline scan (`#126`/`#127`):** Ontwerp van de gescheiden build-stap die gelockte packages (`uv.lock` / `package-lock.json`) uit een gecontroleerde cache haalt zonder willekeurige `postinstall`-exfiltratie toe te staan.

#### 2.6 Secretless Credential Proxy & Persistente `/data`-Opslag (`#119`, `#127`)
- `✅` **Secretless grondprincipe ([ADR-0004](adr/0004-eu-sovereign-governance-and-secretless-v1.md)):** Geen API-sleutels in `.env` op laptops of in microVM-omgevingsvariabelen; apps authentiseren met een 60s Workload JWT bij `http://proxy.internal/connectors/...` waar de proxy just-in-time credentials uit de EU-Vault injecteert en logt.
- `✅` **Read-only by default:** Alleen leesverzoeken zijn standaard toegestaan; schrijfmethodes (`POST`/`PUT`/`PATCH`/`DELETE`) vereisen expliciete IT-goedkeuring.
- `✅` **Drie harde `/data`-regels:** (1) *Conceptversie* raakt nooit live `/data`; (2) automatische pre-Release snapshot vóór elke *Vrijgeven*; (3) `storage = true` vereist eenmalige IT-goedkeuring en staat in het *Toolregister*.
- `🟡` **Minimale V1-connectorscope afbakenen (`#119`/`#127`):** Precies vastleggen welke connectorvormen al in V1 zitten: (a) EU-gepinde LLM-gateway (Claude/Mistral/OpenAI EU), (b) generieke REST API-key / Bearer header-injectie op ge-allowliste domeinen, en/of (c) generieke OAuth2 client-credentials / OBO — vóórdat de Fase-2 ERP-adapters komen.
- `⬜` **SQLite WAL-consistentie & snapshot-mechaniek (`#125`/`#128`):** Technisch vastleggen hoe Litestream / pre-Release snapshots een consistente SQLite-kopie pakken tijdens of vlak vóór *Vrijgeven* en hoe `restore` bij rollback exact verloopt.

---

### Trap 3 — Product-, UX- & Governance-Contracten (V1 Specificatie) *(~65% vast)*

De exacte afspraken en schermen waarmee **IT**, **Makers** en **Gebruikers** dagelijks werken.

#### 3.1 Dual-Track Intake & Lokale Developer-Ervaring (`#122`, `#127`)
- `✅` **Track A — `pw` CLI & lokale `stdio` MCP ([cli-mcp-intake.md](research/cli-mcp-intake.md)):**
  - Één zelfstandige native binary zonder lokale Git/Python/Node-vereiste.
  - `pw login` via OAuth 2.0 Loopback + PKCE (met RFC 8628 Device Flow fallback) → kortlopend token met enkel `draft:submit` en `draft:read` in OS Keychain (macOS Keychain / Windows Credential Manager / Linux Secret Service).
  - Verplichte client- én server-denylist ná `.gitignore`/`.toolignore` (stript `.git/`, `.env*` behalve `.env.example`, privésleutels, `node_modules/`, `.venv/`).
  - Deterministische `tar.zst`-upload rechtstreeks naar server-side `git fast-import` op `refs/drafts/<draft-id>` (0 file-tokens door het LLM-contextvenster, geen Zip Slip op server).
  - Drie compacte MCP-tools (`check_submission_files`, `submit_draft` met ~45s SSE progress-forwarding binnen Codex/IDE 60s timeouts, `get_draft_status`).
- `✅` **Track B — Platform-gehoste Git-remote:** Developers pushen met standaard Git naar `draft/*`-branches; rechtstreekse pushes naar `main` worden voor iedereen geweigerd.
- `🟡` **Exact contract van `pw dev` en `pw init` (`#119`/`#127`):** Vastleggen hoe `pw init` het framework herkent en `tool.toml` + `AGENTS.md` plaatst, en hoe de lokale `pw dev` toolbar rollen (`IT Admin`, `Maker`, `Colleague`) emuleert en read-only connectoren tunnelt.
- `⬜` **Kleine `@portward/sdk` / Python helper (optioneel, 20 regels):** Specificeren van het exacte JSON/JWT-formaat van `X-Platform-Identity` en eventuele mini-helper om de ingelogde collega en proxy-URL zonder boilerplate uit te lezen.

#### 3.2 Tool-Manifest (`tool.toml`) & Managed Runtimes (`#127`)
- `🟡` **Definitief `tool.toml` v1-schema sluiten (`#127`):**
  - Verplichte vs. optionele velden (`name`, `slug`, `purpose`, `department`, `owner`, `backup_owner`, `runtime.stack`, `runtime.entrypoint`, `capabilities.storage`, `capabilities.connectors`, `capabilities.domains`, `classification`).
  - Validatieregels en duidelijke foutmeldingen bij ontbrekende of ongeldige waarden.
- `⬜` **Ondersteunde V1 runtime-stacks precies pinnen (`#127`):**
  - Python managed stacks (bijv. `python-streamlit`, `python-fastapi`/`asgi` met `uv.lock` of `requirements.txt`, Python 3.12/3.13).
  - Node/TypeScript managed stacks (bijv. `node-web` / statische Vite-build + server of Express/Hono/Next met `package-lock.json` / `pnpm-lock.yaml`, Node 22 LTS).
  - Afspraken rond `$PORT`, `0.0.0.0` binding, `/data`-pad en `samples/`-map voor *Conceptversies*.
- `⬜` **Harde archief- & bestandsgrenzen (`#127`):** Maximale gecomprimeerde/uitgepakte uploadgrootte, maximaal aantal bestanden en beleid voor grote sample-datasets.

#### 3.3 Gate-Beleid, Uitleg in Gewone Taal & Fix-Prompts (`#126`)
- `🟡` **Definitieve Block- vs. Warning-matrix (`#126`):** Exacte drempelwaarden per scanner (bijv. Gitleaks altijd Block; OSV Critical/High *met beschikbare fix* + `MAL-*` = Block, zonder fix/dev-only = Warn; welke Ruff `S`-codes Block vs. Warn zijn).
- `⬜` **JSON/SARIF-normalisatieschema (`#126`):** Uniform intern formaat (`stage`, `rule_id`, `severity`, `blocking`, `file`, `line`, `plain_title`, `plain_explanation`, `agent_fix_instruction`).
- `⬜` **Plain-language & fix-prompt catalogus (`#126`):** Schrijven van heldere, niet-intimiderende uitlegsjablonen voor domeinmakers + deterministische instructieprompts die agents niet aanzetten tot workarounds.

#### 3.4 Twee-Staps Vrijgeven, Rollback & Versiebeheer
- `✅` **Twee-staps goedkeuringslogica ([ADR-0004](adr/0004-eu-sovereign-governance-and-secretless-v1.md)):** Risicowijziging (nieuwe tool, nieuw domein/connector, `storage = true`) vereist eenmalig IT-akkoord; gewone updates binnen goedgekeurde scope worden direct vrijgegeven door *Toolverantwoordelijke* (of opt-in *Bijdragende maker*).
- `⬜` **Samenloop & merge-gedrag op `draft/*` (`#119`):** Vastleggen wat er gebeurt als Maker A `draft-042` vrijgeeft terwijl Bijdragende maker B op een oudere basis `draft-043` klaar heeft staan (fast-forward check, her-run van Gate op nieuwe `main`, of duidelijke melding aan B om via agent bij te werken).
- `⬜` **Exacte Rollback-state-machine (`#119`):** Stap-voor-stap definitie van terugdraaien naar `v1.x`: verkeer pauzeren → huidige `/data` veiligstellen als nood-snapshot → gekoppelde pre-Release `/data`-snapshot terugzetten → oude image/commit activeren → *Audit log* schrijven.

#### 3.5 Werkvloer-Hub: Tooloverzicht, Toolpagina, Suggesties & Signalen
- `✅` **Visueel ontwerp & 5 schermen (*Cobalt Spine*):** Volledig uitgewerkt en klikbaar in [web/](../web/) (`ToolCatalogView`, `DraftReviewView`, `ToolPageView`, `SignalsView`, `ToolRegisterView`) en gedocumenteerd in [web/DESIGN.md](../web/DESIGN.md).
- `✅` **Vindbaarheid & toegangsverzoeken:** *Discoverable + Request access* als standaard voor gedeelde tools; *Hidden* toggle voor gevoelige tools; duidelijk verschil tussen zacht *Archiveren* en hard *Uitschakelen*.
- `⬜` **Technische architectuur van de Portward-balk rond een draaiende tool (`#119`):** Kiezen tussen (a) Portward parent-shell met gesandboxte cross-origin `<iframe>` naar het tool-subdomein of (b) een subtiele drijvende/inklapbare balk, zodat WebSockets, downloads, clipboard en responsive layout vlekkeloos werken zonder CSS-conflicten.
- `⬜` **Suggestie-bijlagen & terugkoppeling (`#119`):** Vastleggen hoe een collega veilig een voorbeeldbestand (bijv. een kapotte CSV die crashte — gemarkeerd als sample of gevoelig!) bij een *Suggestie* voegt en hoe `pw mcp` die ophaalt.
- `⬜` **Signalen-levenscyclus & SCIM-overdracht (`#119`):** Exacte transities voor *Overdracht* (*Handover*) wanneer een *Toolverantwoordelijke* vertrekt (wat als ook de vervanger ontbreekt → escalatie naar IT Admin), en periodieke CVE-herscan van reeds vrijgegeven lockfiles.

#### 3.6 IT-Governance: Toolregister & Onveranderlijk Auditlog
- `✅` **Register- & Auditvelden gedefinieerd:** Doel, eigenaar + vervanger, toegestane groepen, externe domeinen/LLM's, `/data`, GDPR/AI-label, Gate-status en append-only gebeurtenissen ([mintlify/governance/register-and-compliance.mdx](../mintlify/governance/register-and-compliance.mdx)).
- `⬜` **Formeel CSV- & PDF-exportformaat:** Vaste kolomspecificatie en ondertekende PDF-samenvatting zodat een CISO het bestand direct aan een externe NIS2/CyFun- of AI Act-auditor kan overhandigen.
- `⬜` **Notificatie- & Webhook-payloads:** Sjabloon voor e-mailmeldingen en het JSON-formaat van de optionele Microsoft Teams / Slack organisatie-webhook bij openstaande IT-goedkeuringen en urgente *Signalen*.

---

### Trap 4 — Technische Stack, Datamodel & V1 Engineering (Bouw) *(~15% vast)*

Het echte software-engineeringwerk zodra Trap 1 t/m 3 gesloten zijn.

#### 4.1 Control Plane Tech-Stack & Datamodel (`#128`)
- `✅` **Gouden referentie-fixture klaar:** [`measurement-file-demo`](https://github.com/clementpeleman/measurement-file-demo) met `valid.csv`, `semicolon.csv` en `missing-values.csv` ([demo-tool-findings.md](discovery/demo-tool-findings.md)).
- `⬜` **Keuze Control Plane taal, framework & monorepo-opzet (`#128`):** Beslissing (bijv. Go of TypeScript backend naast de React/Vite *Cobalt Spine* frontend) en mapstructuur.
- `⬜` **Multi-tenant Postgres-datamodel (`#128`):** Volledig relationeel schema met strikte `organization_id` tenant-isolatie (Row-Level Security / tenant-scoped queries) voor `organizations`, `users`, `idp_groups`, `tools`, `tool_permissions`, `drafts`, `gate_runs`, `gate_findings`, `releases`, `data_snapshots`, `approved_scopes`, `suggestions`, `signals` en append-only `audit_events`.
- `⬜` **Bare-Git service & hooks (`#128`):** Server-side Git-laag die zowel `git fast-import` vanuit `pw submit` als authenticated Smart HTTP (`git clone` / `git push origin draft/*`) afhandelt, met een harde `pre-receive` blokkade op `refs/heads/main`.
- `⬜` **Job-queue & SSE-eventstream (`#128`):** Betrouwbare wachtrij voor Gate-runs en container-builds met live Server-Sent Events (`/v1/drafts/{id}/events` met `Last-Event-ID`).

#### 4.2 Bouw van `pw` CLI, Lokale `stdio` MCP & `pw dev`
- `⬜` **CLI-fundament (Go of Rust):** Subcommando's `pw login`, `pw logout`, `pw init`, `pw check`, `pw submit`, `pw status`, `pw dev` en `pw mcp`.
- `⬜` **OS Keychain & OAuth PKCE-client:** Veilige tokenopslag en automatische token-refresh op macOS, Windows en Linux.
- `⬜` **Ignore-engine & `tar.zst` streamer:** Git-compatibele directory-walker + harde post-filter secret-denylist + symlink/grootte-controles.
- `⬜` **`stdio` MCP-server:** Volledige MCP-protocolimplementatie inclusief `notifications/progress`, `structuredContent` en foutafhandeling getest in Claude Code, Cursor, Codex en Antigravity.
- `⬜` **Lokale `pw dev` proxy:** Lokale HTTP/WebSocket-proxy die `X-Platform-Identity` injecteert (met browser-switcher voor rollen) en goedgekeurde read-only connectoren tunnelt.
- `⬜` **Release- & distributiepijplijn:** Geautomatiseerde ondertekende (notarized macOS / signed Windows) builds via GitHub Releases, Homebrew tap, `curl | sh` installer en `winget`.

#### 4.3 Bouw van Offline Gate-Worker & Managed Base-Images
- `⬜` **Managed Base-Images pipeline:** Gepinde, minimale Python (`uv` + Streamlit/FastAPI) en Node 22 LTS container-images met SBOM-generatie en wekelijkse geautomatiseerde OS/runtime-patching.
- `⬜` **Geïsoleerde image-builder:** Veilige bouwstap die een ingezonden Git-boom omzet naar een uitvoerbaar app-artefact zonder netwerktoegang tijdens code-executie.
- `⬜` **Offline Gate-runner:** Uitvoering van Gitleaks, offline OSV-Scanner (met aparte cron die de OSV-DB ververst buiten de worker), Ruff, Opengrep + eigen YAML-regelset, `tool.toml` scope-differ en de HTTP + Streamlit `AppTest` smoke-probe binnen strikte timeouts (~30–45s).

#### 4.4 Bouw van MicroVM-Orchestrator, Edge SSO & Secretless Proxy
- `⬜` **Infrastructuur-as-Code op EU-host:** Geautomatiseerde opzet van hosts, privé-netwerken, firewallregels (`default-deny`), EU-objectstorage en versleutelde KMS/Vault.
- `⬜` **Zelf-gehoste SSO/SCIM-broker & Edge Proxy:** Productie-opzet van Ory Polis / Casdoor + Caddy `>= v2.11.2` wildcard TLS, `__Host-` sessiebeheer, SCIM-endpoints en de *Uitschakelen* edge-blokkadelijst (sub-seconde effectief).
- `⬜` **MicroVM Lifecycle & `/data` Snapshot Manager:** Scale-to-zero wake-proxy, sample-data seeding voor *Conceptversies*, Litestream replicatie voor productie-`/data` en atomische snapshot/restore bij *Vrijgeven* en *Rollback*.
- `⬜` **V1 Secretless Credential Proxy:** Verificatie van 60s Workload JWT's, controle op door IT goedgekeurde scopes, just-in-time injectie van API-keys/OAuth-tokens, read-only handhaving en auditlogging.

#### 4.5 Productie-UI, Observability & Security-Verificatie
- `⬜` **Productie-integratie van `web/` (*Cobalt Spine*):** Vervangen van de in-memory prototype-state door echte Control Plane endpoints, live SSE Gate-voortgang, rolgebaseerde schermen en echte CSV/PDF-downloads.
- `⬜` **EU-soevereine observability & alerting:** Gestructureerde applicatielogs, uptime-/foutmonitoring, backup-verificatie en kostenbewaking zonder Amerikaanse SaaS-telemetrie.
- `⬜` **End-to-end & penetratietests:** Geautomatiseerde E2E-suite op `measurement-file-demo` + gerichte security-tests op de 5 kritieke aanvalsvlakken (cookie-tossing tussen tools, egress-ontsnapping vanuit microVM, inline scanner-bypass, Zip Slip / pad-traversie bij `pw submit`, en poging tot *Vrijgeven* met een submit-only agenttoken).

---

### Trap 5 — Juridisch, Compliance, Financiën & Bedrijfsopzet *(~20% vast)*

Het juridische en financiële fundament dat een Europese CISO nodig heeft om "ja" te mogen zeggen.

#### 5.1 Vennootschap, Merkbescherming & Financiële Operatie
- `🟡` **Merknaam gekozen (*Portward*):** Vastgelegd in deze sessie; visuele huisstijl (*Cobalt Spine*) staat.
- `⬜` **Domeinen & handles vastleggen:** Direct registreren van `portward.eu`, `portward.dev`, `portward.app` (en bijv. `portward.io` / GitHub org).
- `⬜` **Merkenrecht:** Controle en depot van woordmerk **Portward** bij BOIP (Benelux) / EUIPO (klassen 9 en 42).
- `⬜` **Europese rechtspersoon:** Oprichting / inrichting BV zonder Amerikaanse moederentiteit (harde voorwaarde voor niet-US CLOUD Act geloofwaardigheid).
- `⬜` **Facturatie, btw & Peppol:** Inrichting B2B SaaS-abonnementsfacturatie (bijv. Stripe Billing EU / Mollie) met automatische EU btw-verlegging (VIES-check) en Belgische/Europese **Peppol e-invoicing** gereedheid.

#### 5.2 Contracten, GDPR & EU Product Liability Directive (`2024/2853`)
- `⬜` **B2B Master Subscription Agreement (MSA) / Algemene Voorwaarden:** Heldere SLA, gebruiksregels, offboarding-exportgarantie (klant krijgt altijd standaard Git-repo's + `/data`-exports mee) en aansprakelijkheidsplafonds voor zuivere B2B-vermogensschade.
- `⬜` **Scherpe PLD-afbakening (Richtlijn `2024/2853`, van kracht sinds 9 dec 2026):**
  - Contractueel én technisch vastleggen dat Portward producent/beheerder is van het **platform, de gepatchte basis-images, de poort en de proxy**, terwijl de klant zelf maker en deployer blijft van de **eigen bedrijfsspecifieke tool-logica**.
  - B2B-vrijwarings- en regresclausules + aantoonbare automatische security-update cadans en SBOM-archivering (omdat ontbrekende security-updates onder Art. 11(2) als productgebrek gelden).
- `⬜` **Standaard GDPR Verwerkersovereenkomst (EU-DPA):** Kant-en-klaar ondertekenbaar document met technische en organisatorische maatregelen (TOMs), verwerkingslocaties in de EU en volledige lijst van EU-sub-processors.
- `⬜` **Verzekering:** Afsluiten B2B Tech E&O / Beroeps- én Productaansprakelijkheidsverzekering die expliciet SaaS onder de nieuwe EU PLD dekt.

#### 5.3 Eigen Security Posture & Klant-Compliance Bewijslast
- `⬜` **Interne Portward security-baseline:** Phishing-resistente MFA op alle infra/Git/domeinen, gescheiden prod/staging-omgevingen, versleutelde backups met kwartaal-hersteltest, en eigen vulnerability-management.
- `⬜` **24-uurs Incident Response Draaiboek:** Proces om klanten binnen hun wettelijke **24-uurs NIS2-vroegmeldplicht** (CCB/CERT.be in België, MijnNCSC in Nederland) van feiten en auditlogs te voorzien bij een platformincident.
- `⬜` **Klant-Compliance Mapping Document:** Concrete kruistabel die laat zien welke artikelen uit **NIS2 / CyFun / Cbw** en **EU AI Act (Art. 26 deployer-plicht & Art. 50 transparantie)** door Portward worden ingevuld.
- `⬜` **Certificeringspad:** Voorbereiding op CyFun Basic/Important zelfevaluatie / verificatie en ( richting maand 9–12) ISO 27001 / SOC 2 Type II.

#### 5.4 Prijsmodel, Quotas & Unit-Economics Bewaking
- `🟡` **Vier-laags prijshypothese zonder viewer- of SSO-tax ([productonderzoek.md §6](discovery/productonderzoek.md)):**
  - *Starter (€0/mnd):* Sandbox voor 1–2 makers, max. 3 tools, 5 gebruikers.
  - *Team / KMO (€299–€499/mnd):* 5 makers (+€25/extra), **onbeperkte interne gebruikers**, **volledige SAML/OIDC SSO**, 15–25 tools, *Toolregister* & 30 dgn logs.
  - *Business / Mid-Market (€1.290/mnd):* 20 makers (+€30/extra), onbeperkte gebruikers, 60+ tools, SCIM-offboarding *Signalen*, ERP-adapters, on-prem tunnels & 180 dgn compliance-exportpakket.
  - *Enterprise (€3.500+/mnd):* 50+ makers, 99,99% SLA, EU BYOC / dedicated VPC.
- `⬜` **Fair-use compute- & opslagplafonds vastleggen:** Exacte vCPU-uren en `/data`-GB's per plan + vriendelijke spend-caps zodat de gemodelleerde **78%–87% brutomarge** nooit onderuitgaat door één zware altijd-aan tool.

---

### Trap 6 — Go-to-Market, Validatie, Onboarding & Pilot-Operatie *(~15% vast)*

Hoe Portward van een sterk product naar betalende Europese klanten groeit.

#### 6.1 Merkuitrol, Publieke Website & Productdocumentatie
- `✅` **Visueel Mintlify-productboek:** Staat live in de repo onder [mintlify/](../mintlify/) met 13 visuele pagina's, architectuurdiagrammen en echte UI-screenshots.
- `✅` **Consistente Portward (`pw`) rebrand in repo, prototype & docs:** Doorgevoerd over `README.md`, `web/` en `mintlify/`.
- `⬜` **Publieke marketing- & landingspagina (`portward.eu`):** Helder B2B-verhaal met interactieve product-tour, EU-soevereiniteit & NIS2/AI Act-sectie, transparante prijscalculator ("vergelijk met \$2.000/mnd SSO- en viewer-tax") en directe pilot-/sandbox-aanmelding.

#### 6.2 Bottom-Up PLG-Wig & "Vraag IT om Goedkeuring"-Dossier
- `⬜` **3 open-source Starter Templates + `AGENTS.md` / Skills:** Publiceer direct bruikbare, herkenbare interne tools (bijv. *Measurement/CSV Validator*, *Invoice PDF Renamer*, *Budget/Quote Helper*) waarmee een maker in 5 minuten zijn eerste *Conceptversie* indient.
- `⬜` **"Vraag IT om Goedkeuring"-generator (PQL → CISO conversie):** Zodra een maker op Starter meer collega's wil uitnodigen, `/data`-opslag aanzet of bedrijfs-SSO wil activeren, genereert Portward één deelbaar PDF/link-dossier voor de IT-manager (architectuur, default-deny & secretless-garantie, EU-DPA en kostenoverzicht).

#### 6.3 Design-Partner Programma & 30-Dagen Pilot-Playbook
- `⬜` **Selectie 3–5 Design Partners:** Converteer de warmste bedrijven uit validatieticket `#124` naar een afgebakende pilot (met vroegboekkorting in ruil voor wekelijkse feedback en een referentiecase).
- `⬜` **30-Dagen Read-Only Pilotprotocol:** Bewezen lage-drempel start voor CISO's: 1 team/afdeling, Entra ID / Google SSO gekoppeld, enkel geïsoleerde of strikt *read-only* tools, en realtime inzage in het *Toolregister* en *Audit log*.
- `⬜` **Eerste geverifieerde Benelux klantcases:** Pas na echte pilots toevoegen aan site en salesmateriaal (nooit verzonnen logo's of cijfers).

#### 6.4 Klant-Onboarding, Support & Gezonde Product-KPI's
- `⬜` **30-minuten *Bedrijfsinrichting*-flow voor IT:** Stap-voor-stap wizard om OIDC/SAML SSO te testen, groepen te koppelen, een standaard backup-eigenaar/escalatiegroep te kiezen en de optionele Teams/Slack-webhook in te stellen.
- `⬜` **Interne product-KPI's (in lijn met domeinregels):** Tijd tot eerste geslaagde *Vrijgeven*, % tools met geldige *Toolverantwoordelijke* + vervanger, ratio geslaagde eerste Gate-runs, en doorlooptijd van collega-*Suggesties* (zonder individuele maker-scores).

---

### Trap 7 (Top / Apex) — Fase-2 Europese Moat & Schaling *(~5% vast, bewust na V1)*

De diepe concurrentievoorsprong zodra de V1-kern bij de eerste klanten draait — nu al voorbereid in de proxy-architectuur, maar bewust buiten de V1-bouw gehouden.

#### 7.1 Eerstelijns Benelux ERP-Adapters (Eigen Kern-IP in Secretless Proxy)
- `⬜` **Exact Online adapter:** Centrale OAuth 2.0 10-minuten token-lock (voorkomt `Itgenoda494` race-conditions), divisie-ratelimiter (60/min, 5.000/dag), Sync-API response-caching en automatische land-host routering (`.nl`, `.be`, `.de`).
- `⬜` **AFAS Profit adapter:** Volledige OAuth/DPoP-afhandeling ruim vóór de **mei/augustus 2027 Classic Token-einddatum** (en als modern alternatief na het stoppen van AFAS-Qlik), strikte scheiding tussen read-only `GetConnectors` en goedgekeurde `UpdateConnectors`, metainfo-schema-ontdekking, plus opstarten **formeel AFAS-partnertraject**.
- `⬜` **Odoo adapter:** Uniforme REST-laag die per klantversie automatisch schakelt tussen XML-RPC/JSON-RPC en de nieuwe Odoo 19+ JSON-2 API, inclusief 1 req/s pacing en automatische 3-maands API-key rotatie.
- `⬜` **Teamleader adapter + Long-tail SaaS:** Gedeelde sliding-window wachtrij (200 req/min) voor Teamleader v2, aangevuld met zelf-gehoste **Nango** (en optioneel **Chift**) voor 50+ standaard SaaS-tools zonder per-klant iPaaS-margeverlies.

#### 7.2 On-Premise Connectiviteit & Remote Enterprise MCP Gateway
- `⬜` **On-Premise Tunnel Agent:** Lichtgewicht container bij de klant die uitsluitend **uitgaand over TLS poort 443** verbindt met de Portward EU-edge, zodat tools veilig lokale SQL-databases en on-prem ERP's kunnen lezen zonder open inkomende firewallpoorten of zware site-to-site VPN's.
- `⬜` **Remote Streamable HTTP MCP Gateway:** Gecentraliseerde bedrijfs-MCP-gateway met OAuth 2.1 + PKCE, Client ID Metadata Documents (**CIMD**), **Enterprise-Managed Authorization (EMA)** via de bedrijfs-IdP, dynamische rolgefilterde toolselectie (voorkomt 50k–130k context-token bloat) en cryptografische schema-pinning tegen MCP *rug pulls*.

#### 7.3 Enterprise Governance, GitHub/GitLab Sync & EU BYOC
- `⬜` **Tweerichtings GitHub / GitLab / Bitbucket-sync:** Zodat grotere engineeringteams in hun eigen bestaande repo en CI werken terwijl elke PR/branch automatisch door de Portward *Controlepoort*, preview en *Vrijgeven*-governance loopt.
- `⬜` **Ingebouwde EU AI Gateway:** Per-tool modelrouteringsbeleid dat garandeert dat prompts uitsluitend naar EU-gepinde endpoints (AWS Bedrock EU / GCP Vertex EU) of volledig EU-gehoste modellen (Mistral / Scaleway / OVHcloud) gaan op basis van het dataklassificatielabel.
- `⬜` **SIEM-streaming & Compliance Export Packs:** OpenTelemetry-streaming van audit- en proxylogs naar Microsoft Sentinel / Splunk / Datadog + kant-en-klaar **NIS2/CyFun & EU AI Act Annex III** bewijsdossier (ruim vóór de **2 december 2027** High-Risk AI Act deadline).
- `⬜` **EU BYOC / Self-Hosted & Partnerkanaal:** Installatie in de eigen Europese VPC/server van gereguleerde 500+ FTE klanten + commercieel partnerprogramma met AFAS/Exact-consultants en NIS2/CyFun-adviesbureaus.

---

## 3. Chronologisch Uitvoeringsplan: Gedaan vs. Wat Komt

```mermaid
flowchart LR
    subgraph f0["FASE 0: AFGEROND"]
        a1["Fundament, GLOSSARY & ADR 0001-0004"] --> a2["Onderzoek: #120 Gate, #121 Runtime, #122 MCP"]
        a2 --> a3["5-schermen Prototype (web/), Mintlify & Portward"]
    end

    subgraph f1["FASE 1: NU AAN ZET (Validatie & V1-Spec)"]
        b1["Domein + interviewscript & 3-5 gesprekken (#124)"] --> b2["Sluit #127 tool.toml, #126 Gate, #125 Host/SSO, #128 Stack"]
        b2 --> b3["Map #119 compleet -> V1 Core Spec & bouw-issues"]
    end

    subgraph f2["FASE 2: V1 CORE BOUW (3 Slices)"]
        c1["Slice 1: Bare Git + pw CLI/MCP + Offline Gate"] --> c2["Slice 2: EU MicroVM + Edge SSO + 2-staps Vrijgeven"]
        c2 --> c3["Slice 3: Secretless Proxy + /data + Register & Signalen"]
    end

    subgraph f3["FASE 3-4: PILOT-LAUNCH & MOAT"]
        d1["EU-BV, EU-DPA, PLD + CISO-dossier & 5 Pilots"] --> d2["Exact & AFAS adapters, On-prem tunnel & MCP Gateway"]
    end

    f0 --> f1 --> f2 --> f3
```

### Samenvattende Voortgangsbalans

| Trap | Onderwerp | Status vandaag | Eerstvolgende concrete actie |
| --- | --- | --- | --- |
| **Trap 1** | Fundament, Markt, ICP & Domeintaal | **~90% vast** | Interviewscript maken en 3–5 doelbedrijven spreken (`#124`). |
| **Trap 2** | Security-, Isolatie- & Soevereiniteitsarchitectuur | **~85% vast** | EU-host + Ory/Casdoor kiezen (`#125`) en V1 proxy-scope begrenzen. |
| **Trap 3** | Product-, UX- & Governance-Contracten | **~65% vast** | `tool.toml` & runtimes (`#127`), Gate-regels (`#126`) en UX-randgevallen (`#119`) sluiten. |
| **Trap 4** | Tech-Stack, Datamodel & V1 Engineering | **~15% vast** | Control Plane stack & Postgres-schema vastleggen (`#128`), daarna bouwen in 3 slices. |
| **Trap 5** | Juridisch, Compliance, Prijs & Bedrijfsopzet | **~20% vast** | `portward.eu`/`.dev`/`.app` registreren; vóór eerste pilot EU-DPA & PLD-voorwaarden opstellen. |
| **Trap 6** | Go-to-Market, PLG-Wig & Pilot-Operatie | **~15% vast** | Landingspagina + 1-pagina CISO-goedkeuringsdossier maken voor eerste 3–5 pilots. |
| **Trap 7** | Fase-2 Europese Moat & Schaling | **~5% vast** | Bewust geparkeerd houden tot V1-kern draait; start daarna met Exact Online & AFAS Profit. |
