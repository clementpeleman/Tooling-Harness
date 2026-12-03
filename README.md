# Tooling Harness

Een toolplatform voor bedrijven waar vakexperts (domeinexperts, geen ontwikkelaars) met AI-coding-agents tools bouwen en met collega's delen. De repo bevat nu discovery, besluiten en de voorbereiding van twee proeven. Er is nog geen platformcode.

Woordenschat: [GLOSSARY.md](GLOSSARY.md). Termen in **vet** komen daaruit.

## Probleem

Vakexperts bouwen met agents in een middag een werkende tool. Die tool blijft daarna steken op de laptop van de maker: collega's kunnen er niet bij, niemand weet dat hij bestaat, IT weet niet welke data hij raakt, en als de maker vertrekt sterft hij langzaam. Het bouwen is niet meer het knelpunt. Delen, eigenaarschap en onderhoud wel. Zie [vergelijkbare oplossingen en knelpunten](docs/discovery/vergelijkbare-oplossingen.md).

## Systeemgrens

Het **Toolplatform** is de flow van idee tot gedeelde tool, met eigenaarschap en signalen. Het bedrijf vult de infrastructuur zelf in via de **Bedrijfsinrichting**.

```mermaid
flowchart LR
    maker(["Maker<br/>eigen of begeleide werkwijze"])
    agent["Coding-agent"]
    gebruiker(["Gebruiker"])

    subgraph platform["Toolplatform"]
        direction LR
        concept["Conceptversie"]
        vrijgeven["Vrijgeven"]
        overzicht["Tooloverzicht"]
        eigenaarschap["Eigenaarschap<br/>toolverantwoordelijke + vervanger"]
        signalen["Signalen<br/>feedback, falende checks,<br/>ontbrekende eigenaar"]
    end

    subgraph inrichting["Bedrijfsinrichting: open plaatsen"]
        direction LR
        idp["Identiteit (SSO)"]
        git["Codeopslag"]
        ws["Werkruimte"]
        vendor["Agent"]
        run["Uitvoeromgeving"]
        data["Data en sleutels"]
    end

    maker --> agent
    agent -- "checks slagen" --> concept
    maker -- "bewuste handeling" --> vrijgeven
    concept --> vrijgeven
    vrijgeven -- "rechten" --> overzicht
    overzicht --> gebruiker
    gebruiker -- "feedback" --> signalen
    signalen --> eigenaarschap
    eigenaarschap -. "onderhoud" .-> maker

    platform --- inrichting
```

### Kern (eigendom van het platform)

| Onderdeel | Verantwoordelijkheid |
| --- | --- |
| Conceptversie | Een versie klaarzetten om uit te proberen, alleen als de checks slagen. Niet zichtbaar in het tooloverzicht. |
| Vrijgeven | Bewuste handeling van een bevoegde maker. Een agent geeft nooit vrij; dat wordt afgedwongen met rechten, niet met instructies. |
| Tooloverzicht | Vindbaarheid van bewust gedeelde tools: doel, gebruik, aanspreekpunt. Geen toolkerkhof. |
| Eigenaarschap | Elke gedeelde tool heeft een **Toolverantwoordelijke** met vervanger. Ontbreekt die, dan is dat een signaal. |
| Signalen | Feedback van gebruikers, falende checks, ontbrekende eigenaar. Onderhoud start vanuit signalen. |
| Toolrechten | Wie een tool mag gebruiken of eraan bijdragen, per persoon of team. |

### Open plaatsen (ingevuld door het bedrijf)

| Open plaats | Contract richting platform (voorstel) | Eerste invulling (voorstel) |
| --- | --- | --- |
| Identiteit | OIDC; groepen voor rechten | Eén OIDC-provider |
| Codeopslag | Git-host met branch protection en CI | GitHub |
| Werkruimte | Projectmap met afgescheiden omgeving, bereikbaar voor de agent | Nog te kiezen: lokaal of VM via SSH |
| Agent | Leest `AGENTS.md` en Agent Skills | Claude (eerste leverancier) |
| Uitvoeromgeving | Draait een webapp op een poort achter SSO | Nog te kiezen |
| Data en sleutels | Goedgekeurde koppelingen; sleutels onder een rol, nooit in de repo | Nog te kiezen |

Regel: eerst precies één ondersteunde invulling per open plaats. Elke extra invulling is integratiewerk, en het platform mag geen integratieproject worden.

### Vorm van een tool

- **Standaard: webapp**, centraal uitgevoerd achter SSO. Het framework is vrij; het platform kent alleen "proces op een poort".
- **Tweede vorm: opdrachtregeltool**, voor wat een webapp niet kan (bijvoorbeeld apparatuur op het lokale netwerk via SSH of SNMP). Verspreiding via `uv tool install` vanuit de codeopslag van het bedrijf.
- **Geen PWA** als vervanging: de browser kan geen SSH, SNMP of gewone TCP.

### Twee instaproutes, één set afspraken

- **Eigen werkwijze:** de maker houdt de eigen agent en tools en gebruikt het platform om volgens de afspraken te delen.
- **Begeleide werkwijze:** de maker werkt in een klaargezette omgeving en wordt vooral door de coding-agent begeleid. Het platform bewaakt wat een agent niet kan: wie aanspreekbaar is, welke tools bestaan, of iets stuk is.

Beide routes volgen dezelfde afspraken. De afspraken zijn agent-neutraal en zitten in drie lagen:

| Laag | Mechanisme | Karakter |
| --- | --- | --- |
| Instructies | Korte, handgeschreven `AGENTS.md` | Advies |
| Procedures | Agent Skills (`SKILL.md`), laden pas bij gebruik | Advies, herhaalbaar |
| Afdwinging | Checks in CI, branch protection, rechten, geen sleutels in de werkruimte | Hard |

Wat ertoe doet, staat in de onderste laag. Instructies en hooks zijn hulp, geen garantie.

## Fasering

```mermaid
flowchart LR
    subgraph f1["Fase 1: proeven (nu)"]
        direction TB
        gedeeld["Demotool, checks, afspraken"] --> eigen["Eigen route lokaal"]
        eigen --> vm["VM-verkenning"]
        vm --> keuze["Keuze werkruimte<br/>begeleide proef"]
        keuze --> begeleid["Begeleide proef"]
    end
    subgraph f2["Fase 2: eerste platformversie"]
        kern["Kern van het platform<br/>met één invulling per open plaats"]
    end
    subgraph f3["Later"]
        extra["Open in Claude, feedbackkader,<br/>metrics, CLI-verspreiding"]
    end
    f1 --> f2 --> f3
```

### Fase 1: proeven (nu)

Geen platformcode. Doel: leren of beide routes dezelfde afspraken kunnen volgen, en of tools van vakexperts vooral webapps zijn. Spec: [issue #1](https://github.com/clementpeleman/Tooling-Harness/issues/1).

| Deliverable | Inhoud |
| --- | --- |
| Demotool | Streamlit-app voor meetbestanden: upload, samenvatting, grafiek, invulbare tabel, foutmeldingen in gewone taal. Gegenereerde voorbeelddata, geen code of data van een werkgever. |
| Checks | Tests op het gedrag van de hele app (Streamlit `AppTest`). Eén commando lokaal, hetzelfde in CI. Dit is de enige test-seam. |
| Afspraken | `AGENTS.md`, skill "conceptversie klaarzetten", branch protection, CI. |
| Proefmateriaal | Zes opdrachten met vaste beginstand, persona voor een gesimuleerde maker, observatieprotocol. |
| Mensenwerk | Eigen route lokaal, verkenning met één cloud-VM voor de begeleide route, gesprekken met vakexperts. |

Een **Conceptversie** is in de proeven: een branch `concept/<korte-naam>` met geslaagde checks, een samenvatting in gewone taal van de agent, en de draaiende app om uit te proberen.

Volgorde: gedeelde deel (demotool, checks, afspraken) → eigen route lokaal → VM-verkenning → keuze werkruimte voor de begeleide proef.

### Fase 2: eerste platformversie (na de proeven)

De kern uit de tabel hierboven, met één invulling per open plaats. Wat precies gedeeld wordt tussen de routes, volgt uit de proeven.

### Later

"Open in Claude"-knop met bedrijfsaccount, feedbackkader voor gebruikers, beperkte metrics, hulp bij vastlopen via een collega, verspreiding van CLI-tools, meer invullingen per open plaats.

## Besluiten die het ontwerp sturen

- Een agent geeft nooit zelf vrij. Afgedwongen met rechten.
- Agent-neutraal: `AGENTS.md`, Agent Skills, afdwinging buiten de agent. Alleen de knop om te openen verschilt per leverancier.
- De agent werkt standaard met voorbeeld- en testdata. Echte systemen alleen via de bedrijfsinrichting; geen productiesleutels in de werkruimte.
- Een afgesproken stack is aanvaardbaar. Het bedrijf kiest die zelf.
- Metrics dienen de werking van de begeleiding en van de tool, nooit het rangschikken van makers.

## Niet-doelen

- Een eigen coding-agent of een eigen low-code-bouwer.
- Een eigen governance-laag over agents heen via hooks; die bestaat al commercieel.
- Doorlopende services en geplande achtergrondtaken (voorlopig).
- Offline kunnen ontwikkelen. Offline gebruiken van sommige tools is wel in scope.

## Open vragen en hypotheses

- **Onderscheid tegenover bestaande producten** (RootCX, Superblocks, OutSystems, Retool): zijn tools van vakexperts vaak geen webapp, en blijft de code liever in eigen beheer? Als dat niet klopt, is een bestaand product voor veel bedrijven het eerlijke antwoord.
- Werkruimte voor de begeleide route: lokaal of beheerd (VM, Coder, container)?
- Uitvoeromgeving en koppeling met SSO: welke eerste invulling?
- Hoe vertaal je wijzigingen in de bedrijfsinrichting naar bestaande tools?

## Repo

| Pad | Inhoud |
| --- | --- |
| [GLOSSARY.md](GLOSSARY.md) | Domeintaal |
| [docs/discovery/personas.md](docs/discovery/personas.md) | Persona's en bevestigde vertrekpunten |
| [docs/discovery/bouwomgevingen-onderzoek.md](docs/discovery/bouwomgevingen-onderzoek.md) | Bouwomgevingen, afbakening van de proeven, plannen na de proeven |
| [docs/discovery/proeven-onderzoek.md](docs/discovery/proeven-onderzoek.md) | Onderzoek voor de proeven: gesimuleerde makers, beginners, Claude Desktop via SSH, accounts |
| [docs/discovery/vergelijkbare-oplossingen.md](docs/discovery/vergelijkbare-oplossingen.md) | Sturen van agents, vergelijkbare producten, knelpunten |
| [docs/agents/](docs/agents/) | Configuratie voor agent-skills: issue tracker, labels, domeindocs |

Werkwijze: idee scherpstellen met `/grill-with-docs`, spec met `/to-spec`, tickets met `/to-tickets`, bouwen per ticket met `/implement`. Issues en specs staan in GitHub Issues.
