# Vergelijkbare oplossingen en knelpunten

> [!NOTE]
> **Status (9 december 2026):** Het onderzoek naar vergelijkbare producten, het sturen van agents en knelpunten in de praktijk blijft actueel. De sectie *Bevestigde richting* onderaan ("doos met open plaatsen") is vervangen door een kant-en-klare aanpak voor bedrijven zonder platformteam; zie [README.md](../../README.md) en [ADR-0001](../adr/0001-turnkey-tool-hub-over-open-slots.md).

Verkenning van 1 tot 3 december 2026. Dit document verzamelt drie dingen: wat bekend is over het sturen en begrenzen van coding-agents, welke bestaande producten dicht bij het **Toolplatform** liggen, en waar het in de praktijk misloopt met tools die niet-ontwikkelaars met AI bouwen. Het is een gerichte verkenning, geen volledige marktstudie. Productclaims komen meestal van de leveranciers zelf.

## Samenvatting

- Een handgeschreven `AGENTS.md` helpt een beetje, een gegenereerde maakt het slechter. Hou het kort en beperk het tot kritieke afspraken.
- Procedures passen beter in skills (de open Agent Skills-standaard), omdat die pas laden wanneer ze nodig zijn.
- Echte afdwinging zit buiten de agent: rechten, sleutels die het ergste niet kunnen, en controles in de codeopslag. Instructies en hooks zijn hulp, geen garantie.
- "Vakmensen bouwen met AI, IT houdt de controle" bestaat al als product, onder meer bij Superblocks, RootCX en OutSystems. Dat is geen onderscheid meer.
- De meeste knelpunten in de praktijk gaan over **wie** en **wanneer**, niet over **hoe**: waar een tool draait, wie aanspreekbaar is, welke tools bestaan en of iemand merkt dat er een stuk is.

## Sturen en begrenzen van coding-agents

### AGENTS.md: kort en met de hand geschreven

Een studie van februari 2026 (Gloaguen et al., ETH Zürich) testte vier agents, waaronder Claude Code en Codex, op echte GitHub-taken ([DAIR.AI](https://academy.dair.ai/papers/evaluating-agents-md); [InfoQ](https://www.infoq.com/news/2026/03/agents-context-file-value-review)):

- Handgeschreven contextbestanden gaven gemiddeld ongeveer 4% meer succes.
- Door een LLM gegenereerde bestanden gaven 2 tot 3% minder succes.
- Beide kostten meer dan 20% extra rekenwerk. Agents volgen de instructies wel, maar testen en zoeken daardoor meer zonder vaker te slagen.
- Een overzicht van de architectuur hielp niet om sneller de juiste bestanden te vinden.

Kanttekening: de studie meet of ontwikkeltaken slagen, niet of een agent beter uitlegt aan een beginner. Dat laatste moet de generale repetitie van de begeleide proef tonen.

Claude Code leest `AGENTS.md` rechtstreeks wanneer er geen `CLAUDE.md` is (vanaf v2.1.277). Een `CLAUDE.md` kan het ook importeren met `@AGENTS.md` ([Claude Code docs](https://code.claude.com/docs/en/memory)).

### Skills voor procedures

Agent Skills (`SKILL.md`) is sinds december 2025 een open standaard (agentskills.io), ondersteund door ongeveer 40 producten, waaronder Codex, Copilot, Cursor en Gemini CLI ([Creeta](https://news.creeta.com/en/agent-skills-skill-md-open-standard-2026); [AgentsCamp](https://agentscamp.com/guides/skills/agent-skills-open-standard)). Eerst laden alleen naam en beschrijving; de volledige tekst pas bij gebruik.

Kanttekening: de map verschilt per agent. Claude Code gebruikt `.claude/skills`; de meeste andere lezen `.agents/skills`. Velden zoals `allowed-tools` zijn niet overdraagbaar ([The Companion](https://thecompanion.sh/blog/agent-skills-open-standard-vs-vendor-folders)).

### Afdwinging buiten de agent

- Regels in een prompt of instructiebestand zijn vrijblijvend; wat standhoudt is een controle buiten de context van de agent, sleutels met beperkte rechten en een log ([Failproof AI](https://befailproof.ai/ai-coding-agent-admin/how-companies-control-ai-coding-agents)).
- Hooks werken per agent, en dezelfde gebruiker kan ze aanpassen of uitzetten ([NHIMG](https://nhimg.org/faq/how-should-security-teams-govern-coding-agents-when-hooks-can-be-edited-or-disab)).
- Managed settings in Claude Code kan een gebruiker niet overschrijven, maar ze vragen een organisatie en gelden alleen voor Claude ([Claude Code docs](https://code.claude.com/docs/en/best-practices)).
- Er bestaan commerciële producten die over meerdere agents heen via hooks afdwingen, zoals Akto, Endor Labs en Noma ([Akto](https://www.akto.io/blog/best-ai-coding-agent-security-tools); [Endor Labs](https://www.endorlabs.com/learn/when-the-guardrails-slip-the-case-for-hook-based-governance-across-agent-platforms)). Die laag hoeft het Toolplatform niet zelf te bouwen.

### Gevolg voor de proeven

1. Een korte, handgeschreven `AGENTS.md` in de demotool, zonder `CLAUDE.md`.
2. Eén skill "conceptversie klaarzetten".
3. Branch protection en CI die de tests draait, zodat de agent technisch niet kan **vrijgeven**.
4. Geen sleutels in de werkruimte.
5. Hooks en managed settings komen pas later, in de begeleide route met een bedrijfsaccount.

## Bestaande producten die dicht bij het Toolplatform liggen

### Eigen coding-agent, beheerde uitvoeromgeving

| Product | Wat het belooft |
| --- | --- |
| RootCX | Bouwen met Claude Code, Cursor of een andere AI-tool; elke app draait op dezelfde database, met rollen, audit en SSO ([RootCX](https://rootcx.com)) |
| OutSystems Agent Experience | Elke coding-agent op het OutSystems-platform, met goedkeuringen en audit door de hele levenscyclus ([OutSystems](https://www.outsystems.com/low-code-platform/agent-experience)) |
| Superblocks | Een eigen agent (Clark) binnen IT-regels; importeert ook apps uit andere AI-bouwers en controleert ze ([Superblocks docs](https://docs.superblocks.com); [Tray.ai](https://tray.ai/blog/deploy-vibe-coded-apps)) |
| Retool | Sinds juni 2026 kunnen coding-agents via MCP Retool-apps bouwen; ontwikkelaars maken goedgekeurde bouwstenen voor niet-ontwikkelaars ([Helix](https://helix.tray.ai/blog/superblocks-alternatives); [The New Stack](https://thenewstack.io/retools-new-ai-powered-app-builder-lets-non-developers-build-enterprise-apps)) |
| Major | "Deploy, audit and collaborate on the apps and workflows your team builds with AI" ([Major](https://www.major.build)); alleen eigen site gevonden |

Superblocks heeft een opbouw die sterk op de onze lijkt: instructies voor de agent (*Knowledge*), vaste controles bij publiceren (Semgrep, CVE-scan) en AI-beoordelaars vóór publicatie (*Policy Agents*) ([Policy Agents](https://docs.superblocks.com/admin/lifecycle-hooks)).

### Gehoste AI-bouwers met bedrijfscontroles

Replit Enterprise en Lovable Business/Enterprise bieden SSO, rollen, audit, beveiligingsscans en verplicht privé publiceren ([Replit docs](https://docs.replit.com/billing/plans/replit-enterprise); [Helix](https://helix.tray.ai/blog/replit-alternatives)). Ze lijken op de begeleide route omdat er niets te installeren valt, maar binden aan hun eigen stack en hosting ([ibl.ai](https://ibl.ai/blog/enterprise-alternative-lovable-replit-internal-tools)).

### Dataplatformen en publicatieplatformen

- Databricks kondigde App Spaces en Genie App Builder aan ([Databricks](https://www.databricks.com/blog/enabling-governed-vibe-coding-enterprise-apps-databricks)).
- Streamlit in Snowflake bouwt met de agent CoCo en deelt via Snowflake-rollen ([Snowflake](https://www.snowflake.com/en/product/features/streamlit-in-snowflake)).
- Posit Connect publiceert Streamlit-, Shiny- en Dash-apps met rechten. Het bouwt niet met AI, maar is een bestaand voorbeeld van **Tooloverzicht** en **Vrijgeven** voor Python-analysetools ([Snowflake Marketplace](https://app.snowflake.com/marketplace/listing/GZTSZ4NH3GK2/posit-pbc-posit-connect-connected-app)).
- Backstage (open source) is een ontwikkelaarsportaal met een catalogus en plugins. Het is het bekijken waard als bouwsteen of voorbeeld voor de doos met open plaatsen, voordat er een eigen catalogus komt.

## Knelpunten in de praktijk

Bron: zoekresultaten op Reddit (juni tot oktober 2026). De threads zelf konden niet geopend worden (login vereist); alleen openingsposts en een deel van de topreacties zijn gelezen. Dit zijn praktijkverslagen, geen metingen.

| Knelpunt | Bron |
| --- | --- |
| Collega's kunnen niet aan een app op de laptop van de maker ("localhost:8006") | [r/sysadmin](https://www.reddit.com/r/sysadmin/comments/1u3uub1/vibe_coded_apps_how_are_you_dealing_with_them/) |
| Steeds dezelfde vragen: waar draait het, wie mag inloggen, waar staat de data, weet IT ervan | [r/ClaudeAI](https://www.reddit.com/r/ClaudeAI/comments/1xci77z/when_nondev_colleagues_build_internal_apps_with/) |
| Tools breken bij veranderende datastructuren; niemand weet welke tools bestaan en wie ze gebruikt | [r/devops](https://www.reddit.com/r/devops/comments/1xb0b5k/too_many_internal_tools_are_becoming_hard_to/) |
| De maker vertrekt en de tool sterft langzaam | [r/SaasDevelopers](https://www.reddit.com/r/SaasDevelopers/comments/1ssus5c/anyone_replaced_saas_tools_with_internal_ai/); [r/nocode](https://www.reddit.com/r/nocode/comments/1wkdx7m/before_an_aibuilt_internal_tool_goes_live_who/) |
| Onderhoud belandt bij DevOps terwijl de maker op papier eigenaar blijft | [r/devops](https://www.reddit.com/r/devops/comments/1ur4nwc/additional_burden_of_hosing_ai_apps/) |
| IT houdt tegen met vragen over compliance, patches, SLA en een onderdelenlijst | [r/sysadmin](https://www.reddit.com/r/sysadmin/comments/1w6m00l/what_do_you_do_with_an_internal_tool_after/) |

Wat beheerders aanraden: een benoemde eigenaar en een vervanger met een datum voor nazicht, sleutels onder een rol in plaats van een persoon, elk kwartaal uitzetten wat geen eigenaar heeft, en SSO zodra er bedrijfsdata in zit ([r/CIO](https://www.reddit.com/r/CIO/comments/1wuynkh/who_owns_an_ai_agent_six_months_after_the_person/); [r/sysadmin](https://www.reddit.com/r/sysadmin/comments/1x70edq/are_coworkers_sharing_aibuilt_apps_at_your/)).

## Bevestigde richting

- **Taakverdeling.** De coding-agent doet zoveel mogelijk van de begeleiding: uitleggen, herstellen, documentatie bijhouden. Het platform bewaakt wat een agent niet kan: toolverantwoordelijke met vervanger, een overzicht van tools met gebruik, signalen dat een tool stuk is, en sleutels die aan een rol hangen.
- **Een doos met open plaatsen.** Het platform levert de afspraken en de flow; het bedrijf kiest via de **Bedrijfsinrichting** wat in elke open plaats komt. Eerst één ondersteunde invulling per open plaats, om te vermijden dat het platform een integratieproject wordt.

  | Open plaats | Voorbeelden |
  | --- | --- |
  | Identiteit | Entra ID, Google, Okta |
  | Codeopslag | GitHub, GitLab |
  | Werkruimte | VM, Coder, lokaal |
  | Agent | Claude, Codex, Copilot |
  | Uitvoeromgeving | Eigen server, Kubernetes, PaaS |
  | Data en sleutels | Goedgekeurde koppelingen, secret-store |

- **Vorm van een tool.** Een webapp die het platform centraal laat draaien achter SSO is de standaard; dat lost het grootste praktijkknelpunt op. Een opdrachtregeltool blijft een tweede vorm, bijvoorbeeld verspreid met `uv tool install` vanuit de codeopslag van het bedrijf, voor taken die een webapp niet kan, zoals rechtstreeks met apparatuur op het lokale netwerk praten. Een PWA vervangt dat niet: vanuit de browser kan die geen SSH, SNMP of gewone TCP gebruiken.

## Hypotheses over het onderscheid

Niet bewezen; te toetsen in gesprekken en proeven.

1. **Ook tools die geen webapp zijn.** De producten hierboven zijn omgevingen om webapps te draaien. Meerdere eigen cases zijn dat niet: een configuratiegenerator, een monitoring-exporter, een uitbreiding van een teamcodebase en lokaal gebruik met apparatuur. Interviewvraag: "Welke van je tools zijn geen webapp, en waar draaien ze?"
2. **Geen opgelegde uitvoeromgeving.** De code blijft in de codeopslag van het bedrijf, het bedrijf kiest de open plaatsen, en de afspraken zijn agent-neutraal.
3. **Eigenaarschap en signalen.** De producten hierboven richten zich op rechten en audit, niet op wie een tool blijft onderhouden en of iemand merkt dat die stuk is.

Als hypothese 1 niet klopt, is een bestaand product zoals RootCX of Superblocks voor veel bedrijven het eerlijke antwoord.
