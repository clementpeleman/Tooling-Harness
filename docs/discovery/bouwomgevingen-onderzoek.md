# Bouwomgevingen en twee instaproutes

> [!NOTE]
> **Geparkeerd voor V1 (9 december 2026):** De splitsing in twee instaproutes, zelfgehoste bouwomgevingen (VM's, Coder, Eclipse Che), "Open in Claude" SSH-links en de bijbehorende Fase 1-proef zijn geparkeerd. Dit document blijft bewaard als achtergrondonderzoek; zie [ADR-0001](../adr/0001-turnkey-tool-hub-over-open-slots.md) en [ADR-0003](../adr/0003-one-flow-over-two-maker-routes.md).

Onderzocht op 28 november 2026. Gebaseerd op primaire documentatie en de bevestigde behoeften in [de persona's](personas.md). Dit is een verkenning, geen architectuurbesluit of implementatieplan. Sindsdien is alleen Claude gekozen als eerste agentleverancier voor de begeleide route; voor de werkruimtes is geen leverancier gekozen. Er is niets geïnstalleerd of op de bedrijfsomgeving getest.

## Uitkomst

De productrichting vraagt twee instaproutes: een maker behoudt de eigen AI-codingwerkwijze, of kiest meer begeleiding bij het ontwikkelen van een tool. De plek waar de code draait is een afzonderlijke keuze. Een eigen werkwijze kan lokaal of op afstand draaien; begeleiding kan op verschillende soorten omgevingen worden aangeboden.

**Aanbeveling op basis van de behoeften:** ontwerp een gezamenlijke aansluiting voor controleren, uitproberen, vrijgeven en delen. Laat beide routes daarop aansluiten. Onderzoek een beheerde omgeving als mogelijke ondersteuning van de begeleide route, zonder een verhuizing daarnaartoe verplicht te maken voor makers met een bestaande werkwijze.

Voorstel voor de samenhang, niet voor de technische architectuur:

```mermaid
flowchart LR
  A[Eigen AI-codingwerkwijze] --> C[Tool aansluiten op bedrijfsafspraken]
  B[Begeleide ontwikkeling] --> C
  C --> D[Controleren en uitproberen]
  D --> E[Vrijgegeven versie]
  E --> F[Tooloverzicht en gebruik]
```

Dezelfde productafspraken kunnen voor beide routes gelden zonder dezelfde editor, agent of manier van bouwen voor te schrijven. De eerdere afspraak over een ondersteunde stack en structuur blijft een afzonderlijke grens. Hoe bestaande projecten daaraan moeten aansluiten, is nog niet uitgewerkt.

## Twee routes, verschillende waarde

| Aspect | Eigen werkwijze | Begeleide werkwijze |
| --- | --- | --- |
| Vertrekpunt | Een maker heeft al een AI-codingaanpak en bouwt daarin nieuwe of bestaande tools. | Een maker wil meer ondersteuning bij het maken van een tool. |
| Beoogde waarde | Eenvoudiger volgens bedrijfsafspraken deployen, delen en blijven verbeteren. | Minder zelf hoeven uitzoeken hoe een idee een werkende, deelbare tool wordt. |
| Wat behouden moet kunnen blijven | Vertrouwde agent, editor, skills en ontwikkelproces, binnen de toepasselijke bedrijfsafspraken. | De eigen vakkennis en beoordeling van het resultaat. |
| Nog open | Hoe een project aangesloten wordt; welke aanpassingen nodig zijn bij afwijkingen. | Welke stappen begeleid worden en hoe de interactie eruitziet. |
| Mogelijke toets | Een maker deelt een bestaande tool zonder van persoonlijke werkwijze te wisselen. | Een minder ervaren maker maakt en beoordeelt een kleine verandering met passende hulp. |

Deze tabel vertaalt het gesprek naar onderzoekscriteria. Het is geen onderbouwing dat een bestaand product al aan alle criteria voldoet.

## Vergelijking van de bouwomgeving

De beoordelingen hieronder zijn onze afweging, gebaseerd op de gedocumenteerde mogelijkheden en de genoemde cases. Er zijn geen gebruikerstests uitgevoerd.

| Vorm | Waar wordt gebouwd? | Sterke kant voor deze behoefte | Werk dat blijft | Plaats in het concept |
| --- | --- | --- | --- | --- |
| Eigen bestaande omgeving | Op de werkplek of in een omgeving die de maker al gebruikt. | De maker behoudt een werkende aanpak. | Aansluiting op bedrijfscontroles en deployment; feedback bij afwijkingen. | Volwaardige route voor makers met een eigen werkwijze. |
| Voorbereide lokale omgeving | Op de werkplek, met een afgesproken installatie of omgevingsbeschrijving. | Kan verschillen tussen projecten verminderen en lokale toegang behouden. | Basisinstallatie en compatibiliteit met beheerde laptops. | Mogelijke optie wanneer lokale ontwikkeling een concrete reden heeft. |
| Centraal beheerde werkruimte | Code, runtimes en eventueel de coding-agent draaien op bedrijfsinfrastructuur. | De maker kan een vooraf ingerichte omgeving openen. | Beheer van infrastructuur, toegang, opslag, kosten en aansluiting op systemen. | Kandidaat voor de begeleide route en optioneel voor andere makers. |

Bij de centrale vorm kan de bediening een browser, remote desktop of lokale editor zijn. Een lokale editor met een remote werkruimte betekent niet dat de volledige ontwikkelomgeving ook lokaal geïnstalleerd moet worden. Dat onderscheid is concreet gedocumenteerd door [VS Code Remote SSH](https://code.visualstudio.com/docs/remote/ssh): opdrachten en een deel van de extensies draaien op de remote machine; lokaal zijn wel de editor, extensie en een SSH-client nodig.

Een combinatie van eigen en beheerde werkruimtes is een andere betekenis van hybride: het platform ondersteunt verschillende instaproutes. Dat impliceert niet dat elk project verplicht tussen twee uitvoeringsomgevingen wordt gesynchroniseerd.

## Wat de primaire bronnen aantonen

### 1. Een eigen workflow kan herbruikbare controles aanroepen

GitHub Actions ondersteunt herbruikbare workflows die door andere workflows worden aangeroepen en invoerparameters ontvangen. Dit biedt een bouwsteen om dezelfde stappen vanuit meerdere projecten te gebruiken. [GitHub: reuse workflows](https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows).

GitLab biedt versieerbare CI/CD-componenten met parameters die in pipelines kunnen worden opgenomen. Ook dit is een bouwsteen voor herbruikbare bedrijfsstappen. [GitLab: CI/CD components](https://docs.gitlab.com/ci/components/).

**Afleiding voor dit project:** een maker hoeft niet noodzakelijk de editor of coding-agent te vervangen om dezelfde controles en deploymentstappen te gebruiken. Hoe die stappen verplicht en betrouwbaar onderdeel van vrijgave worden, is aanvullend ontwerpwerk; alleen een herbruikbaar configuratiebestand bewijst dat niet. GitHub, GitLab en Git zijn hiermee niet als verplichte infrastructuur gekozen.

### 2. Een voorbereide lokale omgeving houdt een installatievoorwaarde

VS Code Dev Containers kan de tools en runtimes van een project beschrijven en in een container uitvoeren. De gebruikte host moet daarvoor een passende containeromgeving hebben; bij een volledig lokale route blijft dus een lokale basisinstallatie nodig. [VS Code: developing inside a container](https://code.visualstudio.com/docs/devcontainers/containers).

**Afweging:** dit kan een bestaande werkwijze ondersteunen, maar is geen bewijs dat een beginnende maker zonder installatiehulp kan starten. De lokale ervaringen met VPN-, container- en beheerde-laptopproblemen in cases D en A uit [de persona's](personas.md#bronnen-en-beperkingen) moeten in een eventuele proef meegenomen worden. Dat zijn aangeleverde ervaringen, geen test van de huidige bedrijfssituatie.

### 3. Centrale werkruimtes met verschillende toegangen bestaan al

Coder beschrijft zichzelf als een zelfgehost platform voor ontwikkelomgevingen op eigen infrastructuur. [Coder-overzicht](https://coder.com/docs). De infrastructuur en inhoud van werkruimtes worden via templates beschreven; die kunnen onder meer images, parameters en ontwikkeltools bevatten. [Coder-templates](https://coder.com/docs/admin/templates).

De documentatie beschrijft toegang via browser, lokale IDE en SSH. [Coder: workspace access](https://coder.com/docs/user-guides/workspace-access). Remote desktops, waaronder RDP-toegang, zijn eveneens gedocumenteerd. [Coder: remote desktops](https://coder.com/docs/user-guides/workspace-access/remote-desktops/).

Coding-agents zoals Claude Code kunnen in een workspace-template worden geïnstalleerd. Dat zegt nog niet hoe credentials, projectinstructies en begeleiding voor deze organisatie moeten worden ingericht. [Coder: AI coding agents](https://coder.com/docs/ai-coder/).

**Afweging:** dit maakt het sandboxidee concreet genoeg om te onderzoeken. Het is een kandidaat voor een deel van het systeem, geen aangetoonde complete invulling van het gewenste toolplatform. Een ontwikkelomgeving aanbieden bewijst bovendien niet dat de begeleide persona het bouwproces begrijpt.

### 4. SSO en beheerfuncties moeten per product worden gecontroleerd

Coder documenteert aansluiting op een OpenID Connect-provider. [Coder: OIDC](https://coder.com/docs/admin/users/oidc-auth). Groepen om toegang tot templates te regelen vereisen volgens de geraadpleegde documentatie een Premium-licentie. De beschreven rollen gaan over Coder-resources; ze zijn niet automatisch gelijk aan onze toolrechten voor eindgebruikers. [Coder: groups and roles](https://coder.com/docs/admin/users/groups-roles).

Coder ondersteunt templateversies; de optie om updates voor werkruimtes af te dwingen is eveneens als Premium-functie beschreven. [Coder: template management](https://coder.com/docs/admin/templates/managing-templates/).

**Afweging:** de gewenste instelbaarheid per afdeling en wijzigingen in de bedrijfsinrichting vragen dus een concrete toets van functionaliteit en licentievoorwaarden. Er is geen prijsinschatting gemaakt. Een nieuwe werkruimtetemplate is bovendien iets anders dan een nieuwe vrijgegeven versie van een gebruikerstool.

### 5. Eclipse Che is een tweede centrale richting

Eclipse Che biedt ontwikkelomgevingen op Kubernetes of OpenShift, beschreven met devfiles. Het ondersteunt browsergebaseerde ontwikkeling. [Che: introduction](https://eclipse.dev/che/docs/stable/overview/introduction-to-eclipse-che/). De gebruikersroute kan met browser en netwerktoegang werken zonder lokale ontwikkeltools; de clusterinfrastructuur blijft wel nodig. [Che: when to use Che](https://eclipse.dev/che/docs/stable/discover/when-to-use-che/).

**Afweging:** relevant als de organisatie al een passende clusteromgeving en beheercapaciteit heeft. We weten nog niet of dat zo is. Er is geen grond om alleen voor dit idee Kubernetes als uitgangspunt te kiezen.

### 6. Een project openen in Claude via een link

Aanleiding: de gebruiker wil dat een maker vanuit het platform met een knop zoals "Open in Claude" meteen in een correct ingerichte omgeving terechtkomt. Onderzocht op 28 november 2026.

Claude Desktop documenteert een link die een Claude Code-sessie op een remote machine via SSH opent, met een remote map en een vooraf ingevulde opdracht. [Claude Code Desktop: open an SSH session from a link](https://code.claude.com/docs/en/desktop).

```text
claude://code/new?ssh_host=<user@host>&ssh_port=<poort>&ssh_folder=<pad>&q=<opdracht>
```

Daarnaast bestaan een lokale Desktop-variant (`claude://code/new` met `q` en `folder`) en een variant voor Claude Code in de terminal (`claude-cli://open` met `q`, `cwd` of `repo`). [Claude Desktop met een link openen](https://support.claude.com/en/articles/14729294-open-claude-desktop-with-a-link), [Claude Code deep links](https://code.claude.com/docs/en/deep-links).

**Wat de link wel en niet doet, volgens de documentatie:**

- De opdracht wordt alleen ingevuld, nooit automatisch verstuurd. De maker drukt zelf op verzenden.
- Desktop vraagt altijd om bevestiging voordat het de host of map uit een link gebruikt. Een map uit een link geldt als niet-vertrouwd.
- Een link bevat geen sleutel, wachtwoord of commando. Toegang tot de host moet dus al geregeld zijn.
- Een beheerder kan via managed settings toegestane hosts beperken (`sshHostAllowlist`); een link omzeilt dat niet.
- De SSH-parameters vereisen Desktop v2.110.0 of later.
- Er is geen documentatie gevonden voor een link die een cloudsessie (Claude Code op het web) opent met een repository en opdracht.
- De pagina's noemen geen abonnementsvereiste voor links. Voor Team- en Enterprise-organisaties bestaan managed settings die ook plugins en marketplaces centraal kunnen inschakelen. [Claude Code: plugins voor organisaties](https://code.claude.com/docs/en/plugins/org).

**Afleiding voor dit project:** de knop is technisch een dunne laag. Het werk zit in wat erachter klaar moet staan: een werkruimte per maker of project (bijvoorbeeld uit sectie 3), SSH-toegang, de projectmap met bedrijfsinstructies, en Claude-accounts met de juiste instellingen. "Alles staat direct goed" is dus een eigenschap van de voorbereide werkruimte en de bedrijfsinrichting, niet van de link. Een combinatie van een zelfgehoste werkruimte en een link die Claude Desktop opent, is een concrete kandidaat voor de begeleide route. Ze is niet getest. Ook is niet nagegaan of een begeleide maker de bevestigingsdialogen en de Desktop-interface begrijpt.

**Afweging persoonlijk of bedrijfsaccount:** met een bedrijfsorganisatie (Team of Enterprise) kunnen hosts, plugins en instellingen centraal worden opgelegd. Bij persoonlijke accounts moet de juiste inrichting uit de werkruimte zelf komen, en is er geen centraal beheer van wat Claude mag. Welke accounts het bedrijf heeft of wil, is niet onderzocht.

## Bouwruimte, proefgebruik en beschikbaar stellen zijn verschillende zaken

Coder kan poorten van een werkruimte delen met bepaalde doelgroepen. De gedocumenteerde niveaus omvatten onder andere de eigenaar, een organisatie, ingelogde gebruikers en publieke toegang. [Coder: workspace ports](https://coder.com/docs/user-guides/workspace-access/port-forwarding/).

Werkruimtes kunnen stoppen of worden verwijderd. De documentatie maakt onderscheid tussen tijdelijke en blijvende resources; verwijderen ruimt beide op. [Coder: workspace lifecycle](https://coder.com/docs/user-guides/workspace-lifecycle).

**Afleiding voor het productontwerp:** een gedeelde preview-URL is niet voldoende bewijs voor onze afspraken over stabiele versies, toolrechten, continuïteit en archivering. Een gebruikersversie moet kunnen blijven functioneren volgens de beloofde gebruiksvorm terwijl de maker experimenteert of de bouwsessie stopt. Ook moet het bewaren van code en geschiedenis bij archivering los beoordeeld worden van het opruimen van een werkruimte. De concrete oplossing daarvoor is nog niet gekozen.

Voor sommige tools is offlinegebruik bevestigd. Een centrale bouwomgeving beantwoordt nog niet hoe een vrijgegeven tool lokaal beschikbaar komt en welke gegevens daarbij nodig zijn. Dat blijft een afzonderlijk onderzoek naar de gebruiksvorm.

## Volgende proeven

De twee proeven hieronder zijn bevestigd en gebruiken dezelfde eigen demotool: een kleine analyse-app voor meetbestanden met publieke of zelf gegenereerde voorbeelddata, zonder code of gegevens van de vorige werkgever. Ze zijn nog geen gekozen eerste release.

1. **Eigen route (bevestigd):** de gebruiker is zelf de maker, sluit de demotool met de eigen AI-werkwijze aan op het platform en legt vast hoeveel handwerk en projectspecifieke aanpassing nodig zijn.
2. **Begeleide route (bevestigd):** 2 à 3 vakexperts uit het netwerk van de gebruiker die nauwelijks code schrijven en nog niet met een agent in een projectmap werkten. Per persoon: één met de hand ingerichte werkruimte, een knop die Claude Desktop via een SSH-link opent, en één kleine wijziging aan de demotool tot een **Conceptversie**, zonder dat de maker zelf code schrijft. De gebruiker observeert. De proef toetst vooral of de maker de bevestigingsdialogen, de Desktop-interface en het beoordelen van het resultaat begrijpt. Vrijgeven en het tooloverzicht vallen erbuiten.
3. **Gedeelde uitkomst:** beoordeel of beide routes dezelfde afspraken kunnen volgen rond proefgebruik, vrijgave, rechten, vindbaarheid en versies. Kies pas daarna welke onderdelen gedeeld of afzonderlijk worden geïmplementeerd.

### Bevestigde afbakening van de proeven

- **Geen platformcode in deze fase.** De proeven bouwen alleen wat ze nodig hebben: de demotool, de AGENTS.md-instructies, de werkruimte-inrichting en een observatieprotocol. **Conceptversie** en **Vrijgeven** blijven in de proeven afspraken die mensen en de agent volgen, geen platformfunctie.
- **Werkruimte, nog niet beslist:** de eigen route werkt lokaal in een projectmap met `uv`. Voor de begeleide route is één cloud-VM via SSH het voorstel, omdat die de vorm van een beheerde werkruimte heeft. Het platform moet dan de link naar de conceptversie en de vingerafdruk van de host zelf aanbieden; in de proef gebeurt dat met de hand. De keuze valt pas na een korte verkenning met één VM; valt die tegen, dan werkt ook de begeleide proef lokaal.
- **Volgorde:** eerst het gedeelde deel (demotool, tests, AGENTS.md, afspraak voor de conceptversie), dan de eigen route lokaal, dan de VM-verkenning, en pas daarna de keuze van werkruimte voor de begeleide proef.
- **Demotool met diepgang:** klein in onderwerp (één soort meetbestand, samenvatting, grafiek, duidelijke fout bij een kapot bestand), maar opgebouwd zodat verschillende manieren van een tool maken aan bod komen: een functie toevoegen, een fout herstellen, een extra bestandsvariant ondersteunen, een instelling wijzigen, een falende check oplossen en om hulp vragen.
- **Opdracht voor beginners:** iedereen krijgt dezelfde vooraf gekozen opdracht, zodat sessies vergelijkbaar zijn. Daarna mag de maker optioneel iets eigens proberen.
- **Accounts:** de gebruiker gebruikt het eigen persoonlijke Claude-account. Een account delen mag niet volgens de consumentenvoorwaarden (zie [proeven-onderzoek](./proeven-onderzoek.md)). Daarom is de gebruiker zelf de belangrijkste tester, ook van de begeleide route. Testers uit het netwerk doen alleen mee als ze al een eigen betaald Claude-plan hebben, met alleen gegenereerde voorbeelddata. Dit wijkt bewust af van het bedrijfsaccount dat de begeleide route later vraagt, omdat er in deze fase geen bedrijf achter de proef staat.
- **Beperking:** de gebruiker is geen beginner. Bevindingen over begrip van dialogen, interface en resultaat zijn daardoor zwakker en worden aangevuld met gesimuleerde makers en eventuele netwerktesters.
- **Generale repetitie in twee lagen:** eerst een agent die een beginnende maker speelt en via tekst de coding-agent aanstuurt, om gaten in opdracht, AGENTS.md en checks te vinden. Daarna loopt de gebruiker de volledige Desktop-route door vanaf een schone machine of een nieuw gebruikersprofiel, alsof die de route voor het eerst ziet. Pas daarna volgen eventuele echte beginners.
- **Conceptversie in de proef:** een git-branch `draft/<korte-naam>` waarop de checks slagen, een korte samenvatting in gewone taal van de agent (wat veranderde, uitkomst van de checks) en de draaiende app in de werkruimte met een link om uit te proberen. Dezelfde samenvatting is later de basis voor hulp bij vastlopen.
- **Nog te onderzoeken:** of gesimuleerde makers (agents met een persona) nuttig zijn als generale repetitie vóór de sessies met echte beginners. Ze vervangen die sessies niet.

### Plannen na de proeven

Dit zijn bewust uitgestelde onderdelen. Ze worden pas gespecificeerd als de proeven tonen wat beide routes delen.

1. **Conceptversie als platformfunctie:** één handeling die checks draait en alleen bij geslaagde checks een conceptversie klaarzet om uit te proberen.
2. **"Open in Claude"-knop:** het platform maakt per werkruimte de link die Claude Desktop via SSH opent; werkt voor de begeleide route met een bedrijfsaccount.
3. **Vrijgeven en Tooloverzicht:** een bevoegde maker geeft bewust vrij; pas dan verschijnt de tool voor gebruikers.
4. **Feedback van gebruikers:** een kader rond webtools met een niet-storende vraag en een vaste feedbackknop; andere tools via het tooloverzicht.
5. **Beperkte meetgegevens:** begeleidingsmetrics voor de maker zelf en toolmetrics voor de toolverantwoordelijke, bijdragende makers en platformbeheerders.
6. **Hulp bij vastlopen:** een collega krijgt de codewijzigingen en een samenvatting die de maker eerst goedkeurt.
7. **GitHub als feedbackkanaal** voor makers met eigen werkwijze.
8. **Keuze van een beheerde werkruimte** (bijvoorbeeld Coder of Eclipse Che) in plaats van met de hand ingerichte VM's.

## Open vragen na dit onderzoek

- Welke minimale informatie en handelingen moet een maker met eigen werkwijze aanleveren voor aansluiting?
- Welke hulp heeft de begeleide maker nodig naast een werkende omgeving, en welke beslissingen wil die zelf kunnen nemen?
- Welke infrastructuur, identiteit, repositories en licenties zijn in de beoogde bedrijfsomgeving beschikbaar? Dit zijn nog te onderzoeken feiten, geen aannames.
- Welke werkruimtes kunnen bij de benodigde interne systemen en welke lokale cases vragen een andere route?
- Hoe worden wijzigingen in bedrijfsafspraken vertaald naar bestaande projecten, werkruimtes en vrijgegeven tools? Dat zijn verschillende soorten verandering.
- Welke Claude-accounts heeft het bedrijf (persoonlijk, Team, Enterprise), en kan een "Open in Claude"-knop rekenen op centraal beheerde instellingen?
- Hoe werkt de brug tussen makerrechten, werkruimterechten en toolrechten? Geen van de onderzochte producten is tegen dit volledige model getest.

## Grenzen van de verkenning

Dit is een gerichte vergelijking van mogelijkheden, geen volledige marktselectie. Er is geen platform uitgerold, geen integratie met het huidige opsplatform onderzocht en geen compatibiliteit van bestaande toolcode aangetoond. De Coder-documentatie verwijst op het moment van raadplegen naar Mainline; concrete mogelijkheden en licentiegrenzen moeten tegen een gekozen release opnieuw gecontroleerd worden. Documentatie ondersteunt de haalbaarheid van bouwstenen, niet de bruikbaarheid van de uiteindelijke begeleide flow.
