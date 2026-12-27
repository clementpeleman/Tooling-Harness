# Persona's voor het delen van interne tools

> [!NOTE]
> **Status (december 2026):** De vijf persona's blijven bruikbare achtergrondcontext. De productrichting in *Bevestigd vertrekpunt* is sindsdien aangescherpt: de splitsing in twee instaproutes (*eigen* vs. *begeleid*), de "doos met open plaatsen" en beheerde werkruimtes met SSH-links zijn geparkeerd voor V1 (gearchiveerd onder Git-tag [`archive/phase1-trials`](https://github.com/clementpeleman/Tooling-Harness/tree/archive/phase1-trials)). Zie [README.md](../../README.md) en [docs/adr/](../adr/) (`0001`–`0004`) voor de actuele koers.

Uitgewerkt op 27 november 2026; bijgewerkt op 28 november 2026. Werkdocument voor de verkenning van het productidee.

Deze persona's beschrijven mensen, hun werk en hun behoeften. Bevestigde productafspraken zijn afzonderlijk opgenomen; een concrete distributievorm, architectuur en eerste versie zijn nog niet gekozen. Een webapp, executable, CLI, gedeeld platform en stagingomgeving blijven mogelijke oplossingen. De genoemde tools zijn cases om het denken concreet te maken, geen verplichte productscope.

## Leeswijzer en onderbouwing

Dit zijn voorlopige persona's op basis van één ervaringsverhaal en zes aangeleverde toolbeschrijvingen. Er hebben geen interviews met ontvangende collega's, ontwikkelaars of security plaatsgevonden.

- **Bevestigd:** expliciet verteld of onderschreven door de gebruiker in dit gesprek.
- **Gedocumenteerd:** beschreven in de aangeleverde notities. Dit bewijst niet hoe de huidige productieversie werkt.
- **Hypothese:** beredeneerde invulling die later aan echte ervaringen getoetst moet worden.

Binnen elke persona is de onderbouwing apart vermeld. De verdere uitwerking van gedrag, beleving, behoeften en succesbeelden is een hypothese, tenzij expliciet anders aangegeven. De voorbeeldsituaties zijn geconstrueerd; het zijn geen observaties of letterlijke citaten van onderzochte personen.

Er zijn bewust geen fictieve leeftijden, functietitels, namen of persoonlijke achtergronden toegevoegd. Verschillen in vakkennis, technische ervaring, werkomgeving en verantwoordelijkheid zijn hier relevanter.

## Bevestigd vertrekpunt

- Het doel is de drempel voor custom tooling door werknemers te verlagen.
- De maker is een inhoudelijke expert die met AI tools bouwt of daarmee begint, maar niet zelf alle kennis van hosting, distributie en bedrijfsintegratie wil moeten opbouwen.
- De grootste gemiste waarde zit bij tools die collega's niet bereiken en tools die collega's moeilijk werkend krijgen.
- Git, Node of Python installeren, de juiste versie kiezen en PATH configureren zijn ervaren obstakels.
- Sommige gebruikssituaties vragen lokaal werken, bijvoorbeeld omdat er onsite niet altijd internet is. Dit betekent niet dat elke tool offline moet werken.
- Securityvoorwaarden, verschillende stacks, onderhoudbaarheid, overdracht en verantwoordelijkheid zijn belangrijke drempels.
- Een afgesproken stack en structuur zijn aanvaardbaar; de concrete invulling staat open.
- Delen en wijzigen moeten zo automatisch en onafhankelijk mogelijk kunnen. De haalbare grenzen zijn nog onbekend.
- Een collega heeft al een omgeving met onder andere SSO en RBAC gerealiseerd waarin tools toegevoegd kunnen worden.
- Het eigen bedrijf is de eerste concrete onderzoekscontext, geen besluit over de uiteindelijke markt. Op 28 november 2026 gaf de gebruiker aan dat die op het punt staat dat bedrijf te verlaten. Bestaande tools daar nabootsen en collega's daar laten meewerken wordt daardoor moeilijk; er volgt geen proef meer bij dat bedrijf. De productrichting is een toolplatform voor elk bedrijf waar vakexperts met AI tools bouwen. Het huidige bedrijf is de oorspronkelijke case; de cases in deze docs zijn geanonimiseerd. De nieuwe onderzoekscontext bestaat uit gesprekken met vakexperts die met AI tools bouwen bij enkele andere bedrijven uit het netwerk van de gebruiker, en een begeleide proef waarin beginners uit dat netwerk werken aan een eigen demotool. Die demotool is een kleine analyse-app voor meetbestanden met publieke of zelf gegenereerde voorbeelddata, zonder code of gegevens van de vorige werkgever. Een nieuwe werkgever kan later als context bijkomen. GitHub wordt later het feedbackkanaal voor makers in de eigen route, zodra er een werkende versie is; voor vakexperts en gebruikers blijven gesprekken en de feedback in het platform de bron. Proeven stonden in het geparkeerde onderzoek *Bouwomgevingen en twee instaproutes* (gearchiveerd onder [`archive/phase1-trials`](https://github.com/clementpeleman/Tooling-Harness/blob/archive/phase1-trials/docs/discovery/bouwomgevingen-onderzoek.md)).
- Er zijn twee gewenste instaproutes: makers die hun bestaande AI-codingwerkwijze behouden en vooral eenvoudiger volgens bedrijfsafspraken willen deployen en delen, en makers die meer begeleiding krijgen bij het ontwikkelen van tools. De vorm van die begeleiding staat open. Dit is een onderscheid in de productrichting, geen besluit over de planning van de eerste versie.
- Ondersteuning vanaf het bouwen is beschikbaar in de begeleide richting. Makers met een eigen werkwijze hoeven die route niet verplicht te doorlopen. Die eigen route geldt ook voor nieuwe tools en volgende wijzigingen, niet alleen voor het eenmalig importeren van bestaande tools.
- Ook andere vakexperts moeten met AI op een bestaande tool kunnen voortbouwen, bijvoorbeeld door features toe te voegen. Dit legt nog geen formele onderhoudsverantwoordelijkheid vast.
- Een technische verantwoordelijke mag samen met security vooraf een ondersteunde werkwijze inrichten. Makers kunnen daarna binnen die afspraken zelfstandig werken.
- Die bedrijfsinrichting moet later waar mogelijk gewijzigd en bijgewerkt kunnen worden. Ook bestaande tools moeten kunnen meegroeien; de impact moet begrijpelijk worden en aanpassingen moeten gecontroleerd kunnen gebeuren. Welke stappen automatisch kunnen, is nog open.
- Git is door de gebruiker genoemd als mogelijke uitvoering voor makers die bijdragen; er is geen keuze voor Git of een specifieke workflow gemaakt.
- Samen één gedeelde tool verbeteren is de normale route. De gebruiker heeft verduidelijkt dat een werkende versie blijven gebruiken de gewenste uitzondering is wanneer nieuwe wijzigingen niet gewenst zijn. Zelfstandig een afwijkende variant doorontwikkelen is hiermee niet gekozen. De gebruiker verwacht de uitzondering weinig nodig te hebben.
- De gebruiker zag bij twee collega's die Claude Code net ontdekken dat het concept van een agent die in een lokale projectmap/codebase werkt nog nieuw is. Dit geldt niet voor alle collega's; de gebruiker benadrukt verschillen per branche. De omvang en verdeling van deze groepen zijn onbekend.
- Gerichte begeleiding voor beginnende makers is bevestigd als mogelijkheid: van een werkprobleem naar een eerste kleine wijziging die zij kunnen uitproberen. Dit is geen verplichte route voor alle makers; ervaren makers moeten verder kunnen zonder die begeleiding te doorlopen.
- In de begeleide route moet een maker een eenvoudige tool kunnen maken zonder zelf code te schrijven. De maker beschrijft het probleem, geeft voorbeelden en beoordeelt de uitkomst. Technische uitleg kan helpen, maar zelf code schrijven is geen voorwaarde voor het normale pad. De interface en de agent zijn nog niet gekozen.
- Binnen de ontwikkelomgeving mag een coding-agent zelfstandig code aanpassen, controles uitvoeren en een conceptversie klaarzetten. Een versie beschikbaar stellen aan gebruikers blijft een bewuste actie van een bevoegde maker. Dit plaatst de agent vóór de bestaande vrijgaveafspraak; de agent geeft zelf niets vrij.
- De gebruiker wil dat een maker vanuit het platform met één handeling, bijvoorbeeld een knop "Open in Claude", in een correct ingerichte omgeving terechtkomt. De begeleide route gaat uit van een bedrijfsaccount bij de agentleverancier, zodat werkruimtes, instructies, plugins en toegang centraal ingesteld kunnen worden; persoonlijke accounts worden in die route niet ondersteund. Claude (Team of Enterprise) is de eerste leverancier; de route hoeft niet Claude-specifiek te blijven. De eigen werkwijze blijft vrij in de keuze van agent; de eerdere verkenning van SSH-deeplinks is gearchiveerd onder [`archive/phase1-trials`](https://github.com/clementpeleman/Tooling-Harness/blob/archive/phase1-trials/docs/discovery/bouwomgevingen-onderzoek.md).
- Agent-neutraal blijft: projectinstructies in een neutraal formaat zoals `AGENTS.md`, en controles, conceptversies en vrijgeven in het platform in plaats van in de agent. Per leverancier mogen alleen de knop om het project te openen en extra's zoals plugins, skills en instellingen verschillen; de flow moet ook zonder die extra's werken.
- Een helpende collega werkt in een eigen werkruimte op dezelfde **Conceptversie**, niet in de werkruimte van de maker. Live meekijken kan buiten het platform, bijvoorbeeld via een gesprek of schermdeling.
- De agent werkt standaard met voorbeeldbestanden en testgegevens die de maker aanlevert. Echte bedrijfsgegevens en systemen zijn alleen bereikbaar via koppelingen die de bedrijfsinrichting toestaat; sleutels van productiesystemen staan nooit zomaar in de werkruimte. Het bedrijfsaccount bij de agentleverancier regelt de gegevensverwerking door die leverancier, niet wat de agent in de werkruimte kan aanraken.
- Wanneer de begeleiding vastloopt, kan de maker een meer ervaren collega laten aansluiten op hetzelfde project, binnen de toegangsrechten. Die collega ziet de codewijzigingen en een samenvatting van de bedoeling, de pogingen en wat faalde. De agent stelt die samenvatting op; de maker ziet en keurt ze goed voordat de collega ze krijgt. Het volledige gesprek tussen maker en agent wordt niet automatisch gedeeld. Daarna gaat de oorspronkelijke maker zelf verder; hulp vragen draagt het eigenaarschap niet over.
- Performance metrics hebben twee bevestigde doelen. Ten eerste de werking van de begeleiding: hoe vaak de agent vastloopt, hoeveel pogingen nodig zijn, de tijd tot een conceptversie en hoe vaak een collega moet aansluiten. Ten tweede de werking van de tool: snelheid, fouten bij gebruikers en slagende of falende controles. Die toolmetrics kunnen dienen als signalen voor onderhoud. Individuele makers beoordelen of rangschikken is geen doel. Welke metrics technisch beschikbaar zijn, staat nog open.
- Zichtbaarheid van metrics is bevestigd. Een maker ziet de begeleidingsmetrics van de eigen projecten; platformbeheer ziet die alleen samengeteld over makers heen. Toolmetrics zijn zichtbaar voor de toolverantwoordelijke, de bijdragende makers van die tool en platformbeheer. Gebruikers zien geen ruwe metrics, wel wat voor hen relevant is, zoals een melding dat een tool problemen heeft. Doel: hulp vragen blijft veilig, terwijl het platform leert waar de begeleiding tekortschiet. Een samengeteld overzicht van begeleidingsmetrics voor platformbeheer wordt voorlopig niet gebouwd.
- Voorlopig telt als vastlopen: de maker vraagt zelf hulp, of dezelfde controle faalt meerdere keren na elkaar. Een afgebroken of herstarte poging kan later meetellen als dat betrouwbaar blijkt. Een AI-inschatting van frustratie uit het gesprek wordt niet gebruikt. Makers krijgen geen aparte vraag over hoe het met de agent gaat.
- Tussentijdse feedback is gericht op **Gebruikers** van een tool. Voor webtools die via het platform draaien, toont het platform de vraag in een eigen rand rond de tool; makers hoeven niets in te bouwen. Voor andere tools, zoals een CLI of lokale tool, geeft de gebruiker feedback via het tooloverzicht. De vraag is niet storend: ze blokkeert het werk nooit, verschijnt hoogstens één keer per sessie en is met één klik weg te klikken. Daarnaast is er altijd een kleine, vaste feedbackknop om zelf iets te melden.
- Metrics blijven voorlopig beperkt, voor alle tools. De belangrijkste toolmetric is feedback van gebruikers: na gebruik kan een gebruiker met één klik aangeven of de tool werkte voor de taak, met een optionele opmerking. Daarnaast tellen alleen signalen die al bestaan, zoals falende controles. Snelheid, foutlogs en andere technische telemetrie komen later.
- Ook gebruikers die geen code aanpassen moeten kunnen bijdragen aan verbeteringen: een behoefte beschrijven, voorbeelden of steun toevoegen en een door een maker uitgewerkte uitbreiding uitproberen. Chat en stemmen zijn mogelijke vormen, geen gekozen interface.
- Iedere bijdragende maker mag een nieuwe gedeelde versie vrijgeven zodra aan de afgesproken controles is voldaan. De normale route bestaat uit automatische controles en zelf uitproberen door de maker. Andere gebruikers laten testen is mogelijk, maar niet bij iedere wijziging verplicht. De concrete automatische controles staan nog open.
- Gebruikers volgen normaal de nieuwste vrijgegeven versie op een passend moment, zonder lopend werk te onderbreken. Bewust een bestaande werkende versie blijven gebruiken is de uitzondering, zolang die binnen de geldende bedrijfsafspraken past. Het bedrijf kan bepalen dat bepaalde versies niet meer gebruikt mogen worden. Technische uitvoering, overgangstermijnen en offlinegevallen staan nog open.
- Een maker moet een problematische vrijgegeven versie kunnen intrekken, zodat een eerdere werkende versie opnieuw de standaard wordt. Dit gaat over de toolversie; herstel van eventueel gewijzigde gegevens is een afzonderlijk, nog open vraagstuk.
- We werken eerst de route uit voor tools die een medewerker actief gebruikt om een taak uit te voeren. Doorlopende services en geplande achtergrondtaken blijven een afzonderlijke categorie om daarna te beoordelen. Dit kiest nog geen interface, uitvoeringsvorm of concrete eerste tool.
- Een gedeelde tool heeft een verantwoordelijk team of persoon als aanspreekpunt voor continuïteit en opvolging. Dit is geen verplichte goedkeurder van iedere wijziging; iedere bijdragende maker mag binnen de afgesproken controles blijven vrijgeven.
- Een gezamenlijk overzicht om tools te vinden en te gebruiken is gewenst. De gebruiker ziet een platform als waarschijnlijke productrichting en vraagt om advies over starten vanuit dat overzicht.
- SSO en RBAC zijn expliciet genoemd als gewenste voorzieningen van het toekomstige platform. Rechten kunnen per tool aan personen of teams worden toegekend; platformbeheer is een afzonderlijke bevoegdheid. Identityprovider, de volledige set rechten en de technische integratie zijn nog niet gekozen.
- De passende gebruiksvorm mag per tool verschillen. Niet iedere tool hoeft zowel centraal als lokaal te draaien. De parameters waarmee die gebruiksvorm bepaald of beschreven wordt, worden later onderzocht.
- Medewerkers mogen in beginsel zelfstandig een nieuwe tool starten binnen de bedrijfsafspraken. Het bedrijf moet dit kunnen instellen, bijvoorbeeld per afdeling. De precieze niveaus en regels zijn nog niet bepaald.
- De toolverantwoordelijke mag in beginsel zelf personen of teams gebruiks- of bijdragerechten geven binnen de bedrijfsafspraken. Ook dit moet instelbaar zijn; afwijkende bedrijfsregels zijn nog niet uitgewerkt.
- Het gezamenlijke overzicht mag geen toolkerkhof worden: verlaten of defecte tools, overlappende oplossingen en onaffe experimenten zijn alle drie ongewenst. Verlaten of defecte tools en onaffe experimenten krijgen eerst aandacht; overlap blijft relevant.
- Vrij experimenteren aan een nieuwe tool staat los van beschikbaar stellen in het gezamenlijke overzicht. Werk in uitvoering blijft bij de maker en eventuele projectmedewerkers. De tool verschijnt pas in het overzicht wanneer de maker die bewust voor gebruik deelt en aan de afgesproken voorwaarden voldoet.
- Onderhoud wordt in de normale route aangezwengeld door signalen, zoals gemelde problemen, falende controles of een ontbrekende verantwoordelijke. Het platform brengt mogelijke problemen onder de aandacht van de toolverantwoordelijke, die kan herstellen, opvolging regelen of aangeven dat ondersteuning stopt. Leeftijd van de code en weinig gebruik zijn op zichzelf geen reden om een tool af te voeren.
- Een vervangen of niet meer ondersteunde tool kan gearchiveerd worden: uit het actieve overzicht, met behoud van code, documentatie en geschiedenis. Archiveren betekent niet automatisch dat bestaande gebruikers de tool niet meer mogen uitvoeren; blokkeren van gebruik valt onder afzonderlijke bedrijfsafspraken of het intrekken van versies.
- Een collega mag een bewust gedeelde, actieve tool zonder gebruiksrecht ontdekken en toegang aanvragen wanneer de toolverantwoordelijke de tool vindbaar maakt. Naam, doel en aanspreekpunt kunnen zichtbaar zijn; uitvoeren en gegevens bekijken blijven afhankelijk van de rechten.
- Offlinegebruik is relevant voor sommige tools. Bouwen en publiceren mogen een verbinding vereisen; offline kunnen ontwikkelen is geen huidige eis. Dit kiest nog niet voor een centrale bouwomgeving.
- Taakverdeling tussen agent en platform (bevestigd op 3 december 2026): de coding-agent doet zoveel mogelijk van de begeleiding, zoals uitleggen, herstellen en documentatie bijhouden. Het platform bewaakt wat een agent niet kan: wie aanspreekbaar is (toolverantwoordelijke met een vervanger), welke tools bestaan en wie ze gebruikt, signalen dat een tool stuk is, en sleutels die aan een rol hangen in plaats van aan een persoon. Zie [Vergelijkbare oplossingen en knelpunten](vergelijkbare-oplossingen.md).
- Het platform is een doos met open plaatsen (bevestigd als richting): het levert de afspraken en de flow (conceptversie, vrijgeven, tooloverzicht, eigenaarschap), en het bedrijf kiest via de **Bedrijfsinrichting** wat in elke open plaats komt, zoals identiteit, codeopslag, werkruimte, agent, uitvoeromgeving en data-koppelingen. Eerst komt er per open plaats één ondersteunde invulling.
- Een webapp is de standaardvorm van een gedeelde tool. Een opdrachtregeltool blijft een tweede vorm voor taken die een webapp niet kan, zoals rechtstreeks met apparatuur op het lokale netwerk praten. Een PWA is geen vervanging daarvoor.

### Platform als productrichting

De werkterm is toolplatform: één herkenbare bedrijfsomgeving voor tools vinden en gebruiken, bouwen en verbeteren, en het beheren van gedeelde afspraken. Het tooloverzicht is daarin de ingang voor collega's. De betekenis van platform is hier een productrichting, geen besluit over een monolithische applicatie, hosting, de bouwomgeving of de uitvoering van alle tools op één plek.

Een mogelijke ordening, als voorstel en nog geen schermontwerp:

- Voor gebruikers: tools vinden, het doel begrijpen, starten en feedback geven.
- Voor makers: een tool beginnen of uitbreiden, uitproberen en een versie vrijgeven.
- Voor bedrijfsbeheerders: gedeelde afspraken, toegang en ondersteunde voorzieningen beheren.

SSO en toegangsrechten zijn samenhangende maar afzonderlijke onderwerpen: authenticatie stelt de identiteit vast; autorisatie bepaalt wat iemand mag doen. Aansluiten op de identityprovider van het bedrijf is een integratierichting om te onderzoeken. [Primaire uitleg over authenticatie, autorisatie en SSO](https://learn.microsoft.com/en-us/entra/identity-platform/authentication-vs-authorization). Het specifieke product van deze bron is niet als leverancier gekozen.

Rechten per tool zijn bevestigd: iemand kan de ene tool alleen gebruiken en aan een andere bijdragen. Personen of teams kunnen die rechten krijgen. Platformbeheer is een afzonderlijke bevoegdheid. De afspraak over zelfstandig vrijgeven geldt voor bijdragende makers bij de tools waaraan zij mogen bijdragen.

Zelfstandig een tool beginnen is de gewenste normale route, met instelbaar bedrijfsbeleid, bijvoorbeeld per afdeling. De toolverantwoordelijke kan in beginsel zelf rechten geven, eveneens binnen instelbare bedrijfsafspraken. De concrete beleidsniveaus, uitzonderingen en toewijzingshandelingen staan nog open.

Vindbaarheid zonder gebruiksrecht is bevestigd voor bewust gedeelde, actieve tools die de toolverantwoordelijke vindbaar maakt. Een collega kan naam, doel en aanspreekpunt zien en toegang aanvragen. Uitvoeren en gegevens bekijken blijven afhankelijk van de rechten. Hoe toegang bij het daadwerkelijke gebruik van centraal en lokaal uitgevoerde tools werkt, moet nog onderzocht worden; alleen een item in het overzicht tonen of verbergen beschrijft dat nog niet.

### Bruikbaarheid van het tooloverzicht

De gebruiker wil alle drie de genoemde vormen van een toolkerkhof voorkomen: verlaten of niet-werkende tools, veel overlappende oplossingen en onaffe experimenten tussen de bruikbare gedeelde tools. De eerste prioriteit ligt bij verlaten of defecte tools en bij onaffe experimenten. Overlappende oplossingen zijn daarmee niet buiten scope geplaatst.

Als eerste onderscheid is bevestigd dat een nieuwe tool in ontwikkeling niet automatisch in het gezamenlijke overzicht verschijnt. De maker en eventuele projectmedewerkers kunnen eraan werken. Opname in het overzicht volgt pas na bewust beschikbaar stellen voor gebruik en voldoen aan de afgesproken voorwaarden. Dit stelt geen extra centrale goedkeuringsstap in.

Als onderhoudsaanpak is gekozen om beschikbare signalen aanleiding te laten geven tot actie. Voorbeelden zijn gemelde problemen, falende controles of een ontbrekende verantwoordelijke. Het platform brengt een mogelijk probleem onder de aandacht; de toolverantwoordelijke kan herstellen, opvolging regelen of aangeven dat ondersteuning stopt. Er is geen standaard periodieke bevestigingsplicht gekozen. Welke signalen technisch beschikbaar zijn, hoe ze geïnterpreteerd worden en hoe opvolging werkt, zijn nog open.

Een vervangen of niet meer ondersteunde tool kan worden gearchiveerd. Dat haalt de tool uit het actieve overzicht en behoudt code, documentatie en geschiedenis voor eventueel later voortbouwen. Het is geen automatische blokkade van bestaand gebruik. Wie mag archiveren, hoe een tool terugkeert en wanneer uitvoering eventueel wordt geblokkeerd, moeten nog worden uitgewerkt.

Leeftijd van de code of weinig gebruik is op zichzelf geen reden om een tool af te voeren. Een incidenteel benodigde tool kan nog bruikbaar zijn. Er is geen keuze gemaakt voor gebruiksmetingen, automatische archivering of vaste opruimtermijnen.

Voorstel voor een eerste werkende proef, nog niet bevestigd: bedrijfslogin, een overzicht met toegang tot één echte tool, en die tool door een collega zelfstandig laten gebruiken. Daarmee toetsen we de route van vinden naar bruikbaar gebruik. De eerste tool, gebruiksvorm en concrete bouwvolgorde staan nog open.

### Open richting voor de bouwomgeving

De keuze tussen de eigen bouwomgeving van de maker en een aangeboden bouwomgeving is expliciet opengehouden. Een zelfgehoste instantie met meerdere sandboxes, toegankelijk via bijvoorbeeld RDP of SSH, is door de gebruiker als mogelijkheid genoemd, niet als gekozen architectuur.

Het onderscheid tussen eigen en begeleide werkwijze staat los van de locatie van de bouwomgeving. Een maker met een eigen aanpak kan lokaal of op afstand werken. Een begeleide route hoeft geen volledige IDE of remote desktop te zijn; de concrete vorm is nog open. Een centrale bouwomgeving is daarom geen verplichte overstap voor makers met een eigen AI-codingaanpak.

De plek waar een maker bouwt en de plek waar een gebruiker de uiteindelijke tool uitvoert zijn afzonderlijke aspecten om te onderzoeken. Het sandboxidee bepaalt dus nog niet of de tool centraal, lokaal of offline gebruikt wordt. Als behoefte is bevestigd dat een maker direct een werkende omgeving volgens bedrijfsafspraken krijgt, zonder eerst zelf dependencies, versies en configuratie uit te zoeken. Hoe dit geleverd wordt, blijft open.

Bouwen en publiceren mogen een verbinding vereisen. De offlinebehoefte betreft het gebruiken van sommige tools; offline kunnen ontwikkelen is geen huidige eis. Daarmee blijft een centrale bouwomgeving een mogelijke richting, zonder dat die al gekozen is.

De eerste vergelijking op basis van primaire documentatie stond in *Bouwomgevingen en twee instaproutes* (gearchiveerd onder [`archive/phase1-trials`](https://github.com/clementpeleman/Tooling-Harness/blob/archive/phase1-trials/docs/discovery/bouwomgevingen-onderzoek.md)). Daarin werden bestaande eigen omgevingen, voorbereide lokale omgevingen en centraal beheerde werkruimtes naast elkaar gezet. De aanbevelingen in dat onderzoek zijn nog geen gekozen architectuur of uitgewerkte begeleide flow.

### Open richting voor samenwerking aan features

Als gewenste samenwerking is bevestigd: een gebruiker beschrijft een behoefte, collega's vullen aan met voorbeelden of geven steun, een maker werkt met een agent een uitbreiding uit en betrokken collega's kunnen die uitproberen. Ook gebruikers die geen code aanpassen kunnen zo bijdragen.

Chat en stemmen zijn genoemde mogelijke vormen. De concrete interface en manier van prioriteren zijn nog niet gekozen. Stemmen worden niet automatisch als opdracht aan een agent geïnterpreteerd.

Voor vrijgave is inmiddels gekozen dat iedere bijdragende maker dit mag doen zodra de afgesproken controles slagen. De normale route is automatische controles plus zelf uitproberen door de maker; een andere gebruiker laten testen is mogelijk maar niet standaard verplicht. Het eerdere voorstel om vrijgave aan een kleine groep verantwoordelijke makers voor te behouden is niet gekozen. Wel krijgt een gedeelde tool een verantwoordelijk team of persoon voor continuïteit en opvolging. De concrete controles en invulling van ondersteuning en onderhoud staan nog open.

## Overzicht van de vijf persona's

| Persona | Centrale behoefte | Wat deze persoon inbrengt | Afhankelijk van |
| --- | --- | --- | --- |
| [Maker](#1-maker--de-vakexpert-die-een-werkprobleem-oplost) | Van eigen oplossing naar bruikbare tool voor collega's | Vakkennis, probleembegrip, werkende software met hulp van AI | Begrijpelijke afspraken, feedback van gebruikers en een haalbare route naar delen |
| [Gebruiker](#2-gebruiker--de-collega-die-een-taak-wil-afronden) | De werktaak uitvoeren zonder technische installatiepuzzel | Praktijkkennis, echte invoer en feedback over bruikbaarheid | Een werkende tool, passende toegang, uitleg en hulp bij fouten |
| [Bijdragende of opvolgende maker](#3-bijdragende-of-opvolgende-maker--de-collega-die-op-een-bestaande-tool-voortbouwt) | Een bestaande tool begrijpen, uitbreiden of voortzetten | Vakkennis en bouwen met AI, eventueel aangevuld met ontwikkelvaardigheid | Begrijpelijke context, controleerbare werking en duidelijkheid over de bijdrage of overname |
| [Platformbeheerder](#4-platformbeheerder--degene-die-gedeelde-voorzieningen-werkbaar-houdt) | Meer tools ondersteunen zonder telkens maatwerk | Kennis van bedrijfsomgeving en gedeelde voorzieningen | Tools die bij afspraken passen en helderheid over verantwoordelijkheden |
| [Securitybeoordelaar](#5-securitybeoordelaar--degene-die-gebruik-binnen-bedrijfsvoorwaarden-mogelijk-maakt) | Kunnen bepalen onder welke voorwaarden gebruik passend is | Kennis van bedrijfsbeleid en beoordelingskaders | Begrijpelijke informatie over de tool en inzicht in veranderingen |

Dit zijn perspectieven, geen vijf verplichte functies of afdelingen. Eén persoon kan meerdere rollen hebben. Een maker kan bijvoorbeeld ook platformbeheerder zijn, maar heeft in die rollen andere zorgen. Persona's beschrijven behoeften; ze vormen niet automatisch een één-op-één schema van rechtenrollen.

## 1. Maker — de vakexpert die een werkprobleem oplost

### Onderbouwing

**Bevestigd:** deze primaire doelgroep is expliciet onderschreven. De oorspronkelijke ervaring betreft een maker die met AI nuttige tools bouwt en vervolgens moeite heeft met delen. Daarnaast zijn twee beginnende collega's genoemd voor wie werken met een agent in een projectmap nog nieuw is. Er is geen basis om alle makers als beginners of juist als ervaren AI-gebruikers te behandelen.

**Gedocumenteerd:** de voorbeelden omvatten analyses, configuratie, planning en monitoring. Sommige tools zijn aangepast aan teamconventies of opgenomen in bestaande software. Eén notitie beschrijft een overstap naar de bedrijfsstandaard (case D); een andere beschrijft integratie in een bestaande teamcodebase (case F).

### Werkcontext en motivatie

De maker ziet tijdens het eigen werk een probleem dat bestaande middelen niet goed oplossen. Die kan vaak precies uitleggen welke berekening, omzetting of handeling nodig is. Met AI wordt het haalbaar om die kennis zelf in software om te zetten.

Het eerste bewijs van waarde is persoonlijk: de tool helpt bij een echte taak. Delen komt bijvoorbeeld in beeld wanneer een collega hetzelfde probleem heeft of de uitkomst ziet. Dan verandert de opdracht. De maker moet niet alleen de taak oplossen, maar ook uitleggen hoe iemand anders de oplossing kan gebruiken en hoe die binnen het bedrijf past.

De vermoedelijke motivatie is zelfstandigheid en zichtbaar nut voor collega's. Een mogelijke frustratie is dat het bouwen relatief snel ging, terwijl het beschikbaar maken een onvoorspelbaar traject wordt. Dat maakt deze persoon niet automatisch onverschillig voor kwaliteit; de benodigde stappen en de verhouding tussen inspanning en waarde kunnen onduidelijk zijn.

### Vaardigheden en grenzen

| Dimensie | Werkhypothese |
| --- | --- |
| Vakkennis | Kan veel relevante situaties en uitzonderingen herkennen; dit is de voornaamste kracht. |
| Bouwen met AI | Kan een probleem beschrijven, resultaten proberen en itereren. Ervaring met code lezen verschilt. |
| Softwarebeheer | Kennis van dependencies, releases en onderhoud kan fragmentarisch zijn. |
| Bedrijfsomgeving | Kent het eigen werkproces beter dan alle hosting- en securityafspraken. |
| Resultaten beoordelen | Kan inhoudelijke fouten herkennen, maar heeft mogelijk niet alle controles expliciet gemaakt. |
| Beschikbare tijd | Toolontwikkeling kan naast de eigenlijke functie gebeuren; dit is nog niet bevestigd. |

Vakkennis, ontwikkelvaardigheid en beheervaardigheid moeten afzonderlijk bekeken worden. Een technisch ervaren maker kan nog steeds vastlopen op bedrijfsintegratie. Een minder ervaren maker kan zeer waardevolle domeinkennis inbrengen.

### Maker met een eigen AI-codingwerkwijze

**Bevestigd profiel en gewenste route.** Deze maker volgt al een eigen structuur om met AI tools te bouwen. De belangrijkste waarde van het platform ligt bij eenvoudig beschikbaar maken en delen volgens de bedrijfsafspraken. De maker moet de eigen manier van werken kunnen behouden.

**Hypotheses over de bestaande aanpak:** een vertrouwde coding-agent of editor, eigen instructies of skills, een projectstructuur en een manier om veranderingen te proberen. Welke onderdelen aanwezig zijn verschilt per maker; geen specifieke tool, repositoryhost of Git-workflow is hiermee gekozen.

**Werkmomenten:** een bestaande tool aansluiten; een nieuwe tool op de eigen manier bouwen en later delen; een volgende versie aanleveren; een fout in de aansluiting op de bedrijfsomgeving oplossen. Deze route is daarmee geen eenmalige importfunctie.

**Behoeften om te toetsen:** vroeg kunnen zien waaraan het resultaat moet voldoen; alleen de ontbrekende aansluiting hoeven toevoegen; concrete feedback op afwijkingen krijgen; een wijziging vanuit de eigen werkwijze opnieuw beschikbaar kunnen maken. De eerdere bereidheid tot een afgesproken stack en structuur blijft relevant. Eigen werkwijze behouden betekent niet dat vrijstelling van alle bedrijfsafspraken is afgesproken.

**Belangrijk mogelijk afhaakmoment:** verplicht van agent, editor of ontwikkelproces moeten wisselen voordat de bestaande tool gedeeld kan worden.

**Succesbeeld:** de maker kan een zelf ontwikkelde tool aanbieden en vervolgens blijven verbeteren zonder de persoonlijke AI-codingaanpak opnieuw op te bouwen binnen het platform.

### Maker die meer begeleiding wil

**Bevestigd profiel en gewenste route.** Deze maker heeft minder codingervaring en moet meer ondersteuning kunnen krijgen. Bij twee collega's was zelfs het concept van een agent die aan een lokale projectmap werkt nieuw. Dat is een concrete observatie, niet een eigenschap van alle collega's of alle branches.

**Bevestigde gewenste zelfstandigheid:** deze maker moet een eenvoudige tool kunnen maken zonder zelf code te schrijven, door het probleem te beschrijven, voorbeelden te geven en resultaten te beoordelen. Technische uitleg kan beschikbaar zijn wanneer die helpt.

**Bevestigde rol van de agent:** binnen de ontwikkelomgeving werkt de agent zelfstandig door: code aanpassen, controles uitvoeren en een conceptversie klaarzetten. De maker beoordeelt die versie en beslist bewust of die beschikbaar wordt voor gebruikers.

**Bevestigde route bij vastlopen:** op initiatief van de maker kan een meer ervaren collega aansluiten, met de codewijzigingen en een door de maker goedgekeurde samenvatting van bedoeling, pogingen en fouten beschikbaar. De collega helpt gericht; de oorspronkelijke maker gaat daarna verder en blijft eigenaar van het werk.

**Mogelijke ondersteuningsbehoeften:** het werkprobleem concreet maken, begrijpen aan welke tool gewerkt wordt, een kleine wijziging proberen, resultaten beoordelen en herkennen wanneer iets klaar is om te delen. De precieze begeleiding bij die stappen staat open.

**Werkmomenten als hypotheses:** beginnen vanuit een probleem of voorbeeld; in kleine stappen iets laten aanpassen; het resultaat bekijken; bij een fout begrijpen wat de volgende stap is; hulp inschakelen; de tool beschikbaar stellen aan collega's.

**Belangrijk mogelijk afhaakmoment:** wel een voorbereide omgeving krijgen maar vervolgens zelfstandig een onbekende editor, terminal, projectmap en releaseproces moeten doorgronden. Dependencies vooraf installeren neemt die begripsdrempel niet vanzelf weg.

**Succesbeeld:** deze maker kan een eenvoudige tool of een eerste bruikbare wijziging laten maken zonder zelf code te schrijven, de uitkomst beoordelen en begrijpen hoe die met collega's gedeeld wordt, met ondersteuning die past bij de eigen ervaring.

Een chat, wizard, voorbeeldproject, begeleide editor of remote desktop zijn nog geen gekozen vorm. Ook is niet besloten dat het platform een eigen coding-agent bouwt.

### Samenhang tussen de twee routes

De routes zijn gebaseerd op de gewenste ondersteuning en bestaande werkwijze. Ze zijn geen vaste rangorde of permanente labels voor personen. Dezelfde maker kan mogelijk per project andere ondersteuning wensen; wisselen tussen routes is nog niet uitgewerkt.

Voorstel voor het productmodel: beide routes sluiten aan op dezelfde afspraken voor controles, proefgebruik, vrijgave, toolrechten, versies en continuïteit. De precieze aansluiting tussen ontwikkelwerk en deployment moet nog worden ontworpen. Dit voorstel is geen technische interface of besluit om alle code in dezelfde omgeving te laten draaien.

### Taken en beslismomenten

Een illustratief verloop is: een werkprobleem herkennen, iets werkends bouwen, het met eigen invoer controleren, een collega laten proberen, problemen oplossen en daarna wijzigingen blijven aanbrengen. Niet iedere maker begint met een lege repository; een bestaande tool kan het vertrekpunt zijn.

Bij delen ontstaan vragen die tijdens persoonlijk gebruik minder zichtbaar waren: wat moet een ontvanger hebben, welke gegevens heeft die nodig, wat mag gedeeld worden, wie helpt bij problemen en wat betekent een wijziging voor bestaande gebruikers?

### Drempels en gevolgen

- **De ontwikkelomgeving wordt onbedoeld onderdeel van de overdracht.** Een repo delen betekent dan ook uitleg geven over software installeren en configureren.
- **Afspraken worden laat zichtbaar.** Een nuttige tool moet alsnog aangepast worden aan een bedrijfsstack of bestaande omgeving.
- **Iedere technische tussenpersoon kan wachttijd toevoegen.** De maker verliest het snelle ritme van proberen en verbeteren.
- **Succes kan meer ondersteuning opleveren dan verwacht.** Meer gebruikers betekent mogelijk meer vragen, zonder afgesproken tijd of hulp.
- **De werking zit deels in het hoofd van de maker.** Waarom een berekening zo is opgebouwd of een uitzonderingsgeval zo behandeld wordt, is mogelijk niet terug te vinden.

### Behoeften en voorwaarden voor gebruik van een oplossing

De maker heeft vermoedelijk behoefte aan een begrijpelijke weg naar delen, zichtbare afspraken en concrete feedback bij problemen. Instructies moeten zowel voor de maker als voor de gebruikte coding-agent bruikbaar kunnen zijn. Hoe dat wordt aangeboden, ligt nog open.

De oplossing moet genoeg werk wegnemen om de aansluiting erop aantrekkelijk te maken. Als de maker een groot deel van de tool moet herschrijven voordat een eerste collega iets kan proberen, kan die terugvallen op persoonlijk gebruik. Omgekeerd kan een beperkt aantal duidelijke conventies juist rust geven: de maker hoeft niet telkens zelf de volledige stack en distributie uit te vinden.

De maker moet kunnen begrijpen welk deel van een probleem inhoudelijk is en welk deel de gedeelde omgeving betreft. Ook moet duidelijk kunnen worden wat delen betekent voor de eigen rol na publicatie.

### Concreet scenario en succesbeeld

Een maker heeft een analysetool die met eigen meetbestanden werkt. Een collega wil dezelfde analyse uitvoeren. In de huidige pijnlijke situatie stuurt de maker code en installatie-instructies, waarna een gesprek ontstaat over versies en foutmeldingen.

Een gunstige ervaring is dat de collega de analyse zelfstandig kan uitvoeren en gerichte inhoudelijke feedback geeft. De maker besteedt tijd aan betere analyses in plaats van aan het reconstrueren van zijn laptopomgeving bij iedere ontvanger.

**Observeerbare signalen, zonder vastgelegde targets:** tijd tussen willen delen en eerste geslaagde gebruik; aantal handmatige hulpinterventies per ontvanger; wachttijd bij een gewone wijziging; mate waarin iemand anders de tool kan uitleggen.

### Variaties en onzekerheden

Er is verschil tussen een eerste maker, een ervaren maker met meerdere tools en iemand die al professioneel ontwikkelt. Begeleiding vanaf het bouwen is inmiddels bevestigd als onderdeel van de richting. Hoe die begeleiding eruitziet, hoeveel onderhoud de maker wil blijven doen en welke ondersteuning bestaande tools nodig hebben, staat nog open.

## 2. Gebruiker — de collega die een taak wil afronden

### Onderbouwing

**Bevestigd:** tools bereiken collega's soms niet of zijn moeilijk werkend te krijgen door installatie- en configuratiehandelingen. Gebrek aan internet onsite is een genoemde gebruikssituatie.

**Gedocumenteerd:** de tools werken onder andere met meetbestanden, plattegronden, configuratiebestanden, bedrijfsgegevens en netwerkapparatuur. Dit laat verschillende soorten werk zien; het zegt nog niet welke doelgroep of situatie prioriteit heeft.

**Onbekend:** de technische ervaring, gebruiksfrequentie en beschikbare rechten van de daadwerkelijke ontvangers.

### Werkcontext en motivatie

De gebruiker wil een analyse, configuratie, rapport of andere werkuitkomst bereiken. De tool is een middel. Deze persoon kan veel van het vak begrijpen en toch weinig ervaring hebben met softwareomgevingen inrichten.

Een aanbeveling van een vertrouwde collega kan voldoende zijn om te willen proberen. De daadwerkelijke ervaring bepaalt vervolgens of de gebruiker terugkomt. Een installatieprobleem kan de tool onbruikbaar maken vóórdat de inhoudelijke waarde zichtbaar wordt.

De vermoedelijke behoefte is zelfstandigheid: de taak kunnen afronden zonder de maker telkens te onderbreken. Vertrouwen gaat daarbij zowel over starten als over de betekenis van de uitkomst. Een tool die opent maar een onverklaarbaar resultaat geeft, lost het werkprobleem nog niet op.

### Twee contextvarianten, geen verplichte productmodi

| Aspect | Werkplek met verbinding | Werk onsite |
| --- | --- | --- |
| Situatie | Werkt vanuit een vaste werkplek met beschikbare bedrijfsvoorzieningen. | Werkt op een locatie waar verbindingen of hulpmiddelen anders kunnen zijn. |
| Mogelijke invoer | Bestanden, exports of informatie uit bedrijfssystemen. | Lokale meetbestanden, plattegronden of bereikbare apparatuur. |
| Onderbreking | Kan mogelijk een collega of support inschakelen; snelheid is onbekend. | Hulp of downloads kunnen tijdens de taak niet bereikbaar zijn. |
| Voorbereiding | Kan vaak tijdens het werk plaatsvinden. | Benodigde software en gegevens kunnen vooraf geregeld moeten worden. |
| Illustratief pijnmoment | De ontvangen instructies veronderstellen een andere softwareversie. | De tool is aanwezig, maar een benodigd bestand of online onderdeel ontbreekt. |

Onsite is niet hetzelfde als volledig zonder netwerk: internet kan ontbreken terwijl lokale apparatuur wel bereikbaar is. Ook is een kantooromgeving niet automatisch onbeperkt; beheerde werkcomputers kunnen installatie of verbindingen beperken. Welke beperkingen werkelijk gelden, is nog onbekend.

### Taken en beslismomenten

De gebruiker moet eerst begrijpen waarvoor een tool dient en of die bij de taak past. Daarna volgen toegang of installatie, de eerste uitvoering, beoordeling van het resultaat en eventueel hergebruik. Bij problemen moet duidelijk worden wat de gebruiker zelf kan doen en wanneer hulp nodig is.

Incidenteel gebruik verschilt van dagelijks gebruik. Iemand die een tool na enkele maanden opnieuw opent, heeft mogelijk meer behoefte aan herkenning en uitleg dan iemand die de bediening gisteren nog gebruikte.

### Drempels en gevolgen

- **Technische voorbereiding vóór zichtbare waarde:** Git, een runtime, versies of PATH worden een toegangsdrempel tot de werktaak.
- **Onduidelijke foutmeldingen:** de gebruiker kan niet bepalen of het aan de invoer, toegang, installatie of tool ligt.
- **Afhankelijkheid van de maker:** zelfs een kleine vraag kan werk stilleggen als alleen de maker de context kent.
- **Onduidelijkheid over versies:** het is mogelijk niet zichtbaar of de ontvangen tool dezelfde is als die van de collega.
- **Onvoldoende uitleg over resultaten:** een output kan er overtuigend uitzien zonder dat de gebruiker de beperkingen begrijpt.

De laatste vier punten zijn hypotheses; hun belang moet met ontvangende collega's getoetst worden.

### Behoeften en voorwaarden voor vertrouwen

De gebruiker heeft vermoedelijk behoefte aan een herkenbare ingang, begrijpelijke instructies, weinig technische handelingen en hulp die past bij het werkprobleem. Er moet zichtbaar kunnen worden welke invoer nodig is en wat een geslaagde uitvoering oplevert.

Voor een lokaal scenario is de vraag welke voorbereiding acceptabel is, niet vooraf beantwoord. Een eenmalige installatie kan voor de ene groep prima werken en voor een andere groep onhaalbaar zijn. Dat bepaalt nog niet of de oplossing een website, download of andere vorm wordt.

Bij een verandering wil de gebruiker waarschijnlijk vooral weten wat die betekent voor het eigen werk. De onderliggende technische wijzigingen zijn alleen relevant als ze een beslissing of handeling van de gebruiker vragen.

### Concreet scenario en succesbeeld

Een collega ontvangt een tool om meetbestanden te analyseren. Die heeft kennis van de meting, maar hoeft de Python-omgeving van de maker niet te begrijpen. Het eerste succesvolle moment is een echte analyse uitvoeren en de uitkomst kunnen interpreteren.

Voor de onsitevariant is een bruikbare toets dat diezelfde collega vóór vertrek kan vaststellen of alles voor de beoogde taak beschikbaar is. Dit is een onderzoeksscenario, geen eis dat iedere tool die variant moet ondersteunen.

**Observeerbare signalen:** eerste taak zelfstandig afgerond; aantal technische stappen en hulpvragen; hergebruik na een onderbreking; vermogen om fouten en resultaten in werktermen uit te leggen.

### Tijdelijke rol als tester

De gebruiker kan ook een nieuwe versie uitproberen, zoals in het stagingidee. Die brengt echte werkgevallen en inhoudelijke ervaring mee. Dat maakt de gebruiker niet automatisch verantwoordelijk voor softwarekwaliteit of alle technische controles. Testen door een andere gebruiker is bevestigd als mogelijkheid, niet als verplichte stap bij elke wijziging. De normale vrijgaveroute omvat automatische controles en zelf uitproberen door de maker.

### Bijdragen zonder code te wijzigen

Als gewenste samenwerking is bevestigd dat gebruikers een behoefte kunnen beschrijven, voorstellen van collega's kunnen aanvullen of steunen en een uitbreiding kunnen uitproberen. Dit is een andere bijdrage dan zelf code aanpassen. Hoe voorstellen besproken worden en hoe prioriteiten ontstaan, staat nog open. Vrijgave mag door iedere bijdragende maker gebeuren na de afgesproken controles; een gebruikersstemming is geen gekozen algemene vrijgavevoorwaarde.

### Nieuwe versies gebruiken

Als normaal gedrag is bevestigd dat gebruikers de nieuwste vrijgegeven versie volgen op een passend moment, zonder lopend werk te onderbreken. Een bestaande werkende versie blijven gebruiken is een bewuste uitzondering zolang die binnen de geldende bedrijfsafspraken past. Het bedrijf kan bepalen dat bepaalde versies niet meer gebruikt mogen worden; overgangstermijnen en offlinegevallen zijn nog open.

Een maker moet een problematische versie kunnen intrekken, waarna een eerdere werkende versie opnieuw de standaard wordt. Hoe gebruikers dit merken en hoe dit bij verschillende uitvoeringsvormen werkt, is nog niet bepaald. Het terugzetten van een toolversie belooft geen automatisch herstel van gegevens die al gewijzigd zijn.

### Variaties en onzekerheden

Technisch ervaren gebruikers kunnen juist een CLI prettig vinden; anderen willen een visuele bediening. Ook verschillen taken in frequentie, tijdsdruk en gevolgen van fouten. De persona veronderstelt daarom geen universele voorkeur voor een interface of installatievorm.

## 3. Bijdragende of opvolgende maker — de collega die op een bestaande tool voortbouwt

### Onderbouwing

**Bevestigd:** overdracht, verantwoordelijkheid en uiteenlopende stacks vormen een grote drempel. Een afgestemde stack en goede documentatie worden door de gebruiker gezien als mogelijke hulp.

**Bevestigd:** ook een andere vakexpert moet met AI de tool kunnen aanpassen en uitbreiden. Het gaat dus naast onderhoud ook om nieuwe functionaliteit toevoegen. Een bijdrage hoeft geen volledige overname te zijn.

**Bevestigd over vrijgave:** iedere bijdragende maker mag een nieuwe gedeelde versie vrijgeven zodra de afgesproken controles slagen.

**Bevestigd over continuïteit:** een gedeelde tool heeft een verantwoordelijk team of persoon. Dat aanspreekpunt organiseert zo nodig opvolging, zonder iedere wijziging verplicht te moeten goedkeuren.

**Nog open:** de precieze verdeling van het onderhoudswerk, hoe bijdragen technisch verlopen en welke controles nodig zijn. Een professionele ontwikkelaar kan eveneens bijdragen; de werkwijze mag niet uitsluitend voor dat profiel geschikt zijn.

### Werkcontext en motivatie

Deze persoon komt binnen bij software die al bestaat en mogelijk al gebruikt wordt. Een collega wil bijvoorbeeld een functie toevoegen voor een eigen werktaak, de oorspronkelijke maker heeft hulp nodig of iemand moet de tool voortzetten. De bijdragende of opvolgende maker heeft niet vanzelf de kennis die tijdens het bouwen is opgebouwd.

De uitdaging is dubbel: begrijpen hoe de software werkt én begrijpen waarom de uitkomsten inhoudelijk kloppen. Een ontwikkelaar kan de code goed lezen zonder te weten welke meetregel of berekening juist is. Een volgende vakexpert kan de berekening begrijpen maar moeite hebben met de technische opzet.

De vermoedelijke behoefte is voldoende houvast om een verandering verantwoord te kunnen maken en om te weten welke opdracht wordt overgenomen. Onduidelijke verantwoordelijkheid kan zelfs bij begrijpelijke code een reden zijn om het onderhoud niet op te pakken.

### Twee relevante vaardigheidsprofielen

- **Een volgende maker met AI:** heeft mogelijk goede domeinkennis en gebruikt een agent om wijzigingen te doen. Heeft expliciete voorbeelden, begrippen en controleerbaar gedrag nodig om de agent te kunnen sturen.
- **Een professionele ontwikkelaar:** heeft mogelijk sterke softwarevaardigheden, maar mist de operationele context. Heeft toegang nodig tot inhoudelijke uitleg en iemand die de bedoelde werking kan beoordelen.

Voortbouwen door een andere vakexpert met AI is expliciet gewenst. De professionele ontwikkelaar blijft een relevant aanvullend profiel. Of een specifieke bijdrage of overdracht samenwerking tussen beide vraagt, is nog onbekend.

### Taken en beslismomenten

De opvolger moet het doel en huidige gebruik begrijpen, de tool kunnen uitvoeren, de gewenste wijziging afbakenen en vaststellen hoe de uitkomst gecontroleerd wordt. Daarna volgt het beschikbaar maken van de wijziging en de vraag wie ondersteuning blijft bieden.

Onderhoud bestaat niet alleen uit nieuwe functies. Een veranderd invoerformaat, een gewijzigde bedrijfsomgeving of een fout in een berekening kan werk opleveren terwijl de oorspronkelijke wens gelijk blijft.

Bij een bijdrage terwijl de oorspronkelijke maker nog actief is, spelen daarnaast afstemming over de bedoeling en de gevolgen voor bestaande gebruikers. Eén gezamenlijke tool verbeteren is bevestigd als normale route. Een werkende versie blijven gebruiken wanneer nieuwe wijzigingen niet gewenst zijn, is als uitzondering bevestigd. Dit is geen keuze voor afzonderlijke varianten die verder uiteen ontwikkelen. Iedere bijdragende maker mag vrijgeven na de afgesproken controles; de manier om wijzigingen samen te brengen en de invulling van die controles zijn nog open.

### Drempels en gevolgen

- **Code zonder betekenis:** namen en functies zijn leesbaar, maar de onderliggende werkafspraken ontbreken.
- **Documentatie zonder bruikbare voorbeelden:** er is uitleg, maar geen manier om te zien of een wijziging de bedoelde uitkomst behoudt.
- **Verschillende stacks en conventies:** iedere overname begint met uitzoeken hoe deze specifieke tool in elkaar zit.
- **Onbekende afhankelijkheden:** bestanden, toegang of configuratie blijken alleen bij de maker beschikbaar.
- **Onbegrensde onderhoudsverwachting:** een kleine hulpvraag kan ongemerkt veranderen in blijvende verantwoordelijkheid.

### Behoeften en voorwaarden voor overdracht

De opvolger heeft vermoedelijk uitleg nodig over het werkprobleem, de belangrijkste begrippen, de grenzen van de tool en de redenen voor betekenisvolle keuzes. Voorbeelden van invoer en verwachte uitkomsten helpen bij het beoordelen van veranderingen. Een herkenbare structuur kan de zoektijd verkorten.

Documentatie is in dit perspectief geslaagd wanneer iemand ermee kan handelen. Het bestaan van een README zegt nog niet of de volgende persoon de tool kan starten, een afwijking begrijpen en een wijziging controleren.

Daarnaast zijn afspraken nodig over wie inhoudelijke vragen beantwoordt en wat de overname omvat. Die afspraken moeten nog worden onderzocht; het product kan ze zichtbaar helpen maken, maar er is nog niet besloten wie ze vaststelt.

### Concreet scenario en succesbeeld

Een vakexpert gebruikt een tool van een collega en wil een extra rapport toevoegen. Die moet de bestaande betekenis en werking voldoende kunnen begrijpen om met AI een uitbreiding te bouwen en de uitkomst te beoordelen. De originele maker blijft mogelijk betrokken. De bijdragende maker mag zelf vrijgeven na de afgesproken controles; welke technische samenwerking daarvoor nodig is, staat nog open.

Een gebruikt analysebestand krijgt een extra kolom en de oorspronkelijke maker is niet beschikbaar. De opvolger moet kunnen vaststellen hoe het bestand wordt verwerkt, welke uitkomsten gelijk moeten blijven en wie kan beoordelen of de aanpassing passend is.

Een gunstige ervaring is dat een beperkte wijziging lukt op basis van aanwezige uitleg en voorbeelden, zonder een volledige herontdekking van de tool. Dat bewijst niet dat iedere wijziging eenvoudig wordt; het laat zien dat de oorspronkelijke context overdraagbaar is.

**Observeerbare signalen:** tijd tot een eerste begrepen uitvoering; hoeveelheid ontbrekende context die alsnog opgehaald moet worden; mogelijkheid om een kleine wijziging te controleren; duidelijkheid over de aangenomen onderhoudsrol.

### Variaties en onzekerheden

Incidenteel bijdragen is anders dan structureel overnemen. Andere vakexperts moeten kunnen bijdragen, terwijl een persoon of team als toolverantwoordelijke aanspreekbaar blijft voor continuïteit. Hoe inhoudelijke en technische onderhoudstaken verdeeld worden, staat nog open. Git is genoemd als mogelijkheid, niet gekozen als vereiste of samenwerkingsmodel.

## 4. Platformbeheerder — degene die gedeelde voorzieningen werkbaar houdt

### Onderbouwing

**Bevestigd:** een collega heeft een omgeving met SSO en RBAC gerealiseerd waarin tools kunnen worden toegevoegd. Het devteam heeft zorgen over stack en onderhoudbaarheid.

**Gedocumenteerd:** cases D en F laten zien dat aansluiting op bestaande bedrijfsconventies een rol speelt. Andere notities tonen verschillen tussen lokale processen, containers en verbindingen met apparatuur.

**Onbekend:** de inrichting en grenzen van het productieplatform, de beschikbare capaciteit en de formele taakverdeling.

**Bevestigd voor de gewenste richting:** een technische verantwoordelijke mag samen met security de ondersteunde werkwijze vooraf inrichten. Die bedrijfsinrichting moet later waar mogelijk aangepast en bijgewerkt kunnen worden. Ook bestaande tools moeten meegenomen kunnen worden, met begrijpelijke impact en gecontroleerde aanpassingen. De concrete werking en mate van automatisering staan open.

### Werkcontext en motivatie

De platformbeheerder kijkt over meerdere tools heen. Een maker ziet één oplossing voor één werkprobleem; deze persoon ziet ook de gedeelde omgeving, de consistentie tussen tools en het werk dat iedere toevoeging veroorzaakt.

De bestaande collega laat zien dat gedeelde voorzieningen het toevoegen van tools al kunnen vereenvoudigen. De onderzoeksvraag is hoeveel daarvan herhaalbaar is en hoeveel kennis nog bij die collega zit.

De vermoedelijke motivatie is meer nuttige toepassingen mogelijk maken met een omgeving die begrijpelijk en beheersbaar blijft. Standaardisatie kan daarbij helpen. De persona is niet bij voorbaat iemand die makers wil afremmen: onduidelijke ondersteuning of steeds nieuw maatwerk kan de werkelijke bron van terughoudendheid zijn.

### Vaardigheden, taken en invloed

Deze persoon heeft vermoedelijk meer overzicht over hosting, toegang, bedrijfsintegraties en teamconventies dan de individuele maker. Die kennis impliceert niet dat alle toolinhoud beoordeeld kan worden.

Mogelijke taken zijn gedeelde voorzieningen inrichten, aansluiting van tools begeleiden, afwijkingen onderzoeken en de omgeving aanpassen wanneer bedrijfsvoorzieningen veranderen. De feitelijke bevoegdheid om standaarden op te leggen, tools toe te laten of wijzigingen terug te draaien is onbekend.

### Drempels en gevolgen

- **Iedere tool vraagt uitzonderingen:** toevoegen blijft maatwerk en automatisering levert weinig op.
- **Tool en platform zijn moeilijk te scheiden:** bij een storing is niet duidelijk wie welk onderdeel begrijpt.
- **De beheerder wordt de vaste tussenpersoon:** alle verbeteringen wachten op dezelfde persoon.
- **Onderhoud wordt impliciet overgenomen:** een tool hosten wordt opgevat als verantwoordelijkheid voor alle toekomstige fouten en inhoudelijke wijzigingen.
- **Veranderingen hebben een breder bereik:** aanpassen van een gedeelde voorziening kan relevant zijn voor meerdere tools tegelijk.

Deze drempels zijn hypotheses, geen vastgestelde problemen van het bestaande platform.

### Behoeften en voorwaarden voor aansluiting

De beheerder heeft vermoedelijk behoefte aan herkenbare afspraken over wat een tool aanlevert, wat gedeelde voorzieningen verzorgen en welke delen zelfstandig kunnen veranderen. Een overzicht van tools, versies en aanspreekpunten kan daarbij helpen.

Bij fouten moet relevante context beschikbaar zijn zonder dat de beheerder elke tool eerst inhoudelijk moet reconstrueren. Voor een uitzondering moet zichtbaar zijn wat afwijkt en waarom; het is nog open of en hoe uitzonderingen ondersteund worden.

Een gunstige oplossing maakt deze persoon minder vaak nodig voor routinematig werk, terwijl inzicht in de gedeelde omgeving behouden blijft. Dat is iets anders dan veronderstellen dat het platform zonder beheer kan bestaan.

### Concreet scenario en succesbeeld

Een tweede maker wil een tool toevoegen die grotendeels aansluit bij de bestaande afspraken. De beheerder moet kunnen begrijpen wat de tool nodig heeft en waar die afwijkt, zonder opnieuw een volledig traject voor gedeelde toegang en hosting te doorlopen.

Het mogelijke succes is dat volgende toevoegingen voorspelbaarder worden. De beheerder houdt tijd over voor gedeelde verbeteringen in plaats van dezelfde integratiestappen te herhalen.

**Observeerbare signalen:** handmatige beheerinterventies per toevoeging of wijziging; terugkerende versus unieke problemen; tijd om te bepalen waar een fout zit; duidelijkheid over verantwoordelijkheden voor gedeelde en toolspecifieke onderdelen.

### Variaties en onzekerheden

De rol kan bij één behulpzame collega, een devteam of een apart platformteam liggen. Lokaal verspreide tools kunnen daarnaast werkplekbeheer raken. Er is nog niet besloten dat dezelfde omgeving centrale en lokale uitvoering moet verzorgen, of dat deze persona die allebei beheert.

## 5. Securitybeoordelaar — degene die gebruik binnen bedrijfsvoorwaarden mogelijk maakt

### Onderbouwing

**Bevestigd:** security stelt voorwaarden aan hosting en dat draagt bij aan de drempel om tools te delen.

**Onbekend:** de werkelijke eisen, het beoordelingsproces en de bevoegdheden. Deze persona heeft daarom de zwakste onderbouwing en moet het meest terughoudend geïnterpreteerd worden. Onderstaande behoeften zijn hypotheses, geen nieuwe compliance-eisen.

### Werkcontext en motivatie

De beoordelaar krijgt een verzoek om software in een bedrijfscontext te gebruiken. Die ziet mogelijk een beschrijving of repository, maar heeft niet de volledige ontstaansgeschiedenis of het dagelijkse werk van de maker meegemaakt.

De vermoedelijke taak is kunnen vaststellen wat passend is binnen de bedrijfsvoorwaarden en wat aanvullende afstemming vraagt. De maker wil snel delen; de beoordelaar moet de relevante context kunnen begrijpen. Wachttijd kan daardoor zowel uit beleid als uit ontbrekende of slecht gestructureerde informatie ontstaan. Wat hier daadwerkelijk speelt, is nog niet onderzocht.

Deze persona wordt niet neergezet als iemand die alle zelfgebouwde tools afwijst. Evenmin nemen we aan dat een eerder goedgekeurde omgeving iedere nieuwe tool automatisch voldoende afdekt.

### Mogelijke taken en informatiebehoefte

De beoordelaar kan behoefte hebben aan begrijpelijke informatie over het doel van de tool, de gebruikers, de gegevens, de betrokken systemen en de manier waarop de tool beschikbaar komt. Welke informatie werkelijk nodig is, hangt af van het bestaande bedrijfsproces.

Bij een verandering kan relevant zijn wat inhoudelijk verandert ten opzichte van een eerdere beoordeling. Een wijziging in presentatie en een nieuwe systeemkoppeling hoeven niet dezelfde vragen op te roepen; de concrete beoordelingsgrenzen zijn nog onbekend.

### Drempels en gevolgen

- **Een repository zonder context:** code alleen maakt niet direct duidelijk hoe de tool gebruikt gaat worden.
- **Informatie versnipperd over personen:** relevante antwoorden moeten telkens opnieuw worden opgehaald.
- **Gedeelde en toolspecifieke aspecten lopen door elkaar:** wat al beoordeeld is, kan niet eenvoudig onderscheiden worden van wat nieuw is.
- **Onduidelijk aanspreekpunt:** er is niemand herkenbaar beschikbaar voor vervolgvragen of veranderingen.

Dit zijn plausibele onderzoekshypotheses, geen bevindingen over het securityteam van de gebruiker.

### Voorwaarden voor vertrouwen en zelfstandigheid van makers

Een mogelijke behoefte is een herhaalbare manier om afspraken toe te passen en veranderingen te begrijpen. Sommige informatie of controles kan mogelijk automatisch aangeleverd worden; andere beoordeling kan context en menselijk oordeel blijven vragen.

De gebruiker wil zo veel mogelijk onafhankelijkheid voor makers. De gekozen normale vrijgaveroute is automatische controles en zelf uitproberen, zonder verplichte tweede tester. Voor deze persona blijven de concrete bedrijfsvoorwaarden en de vertaling daarvan naar controles onderwerp van onderzoek. Een oude versie behouden mag alleen zolang die binnen de geldende bedrijfsafspraken past.

### Concreet scenario en succesbeeld

Een maker wil een volgende tool aanbieden via een al gebruikte omgeving. Een gunstige ervaring is dat de beoordelaar kan zien welke afspraken opnieuw gelden en welke nieuwe aspecten aandacht vragen, zonder alle context van nul te verzamelen.

**Observeerbare signalen:** aantal verduidelijkingsrondes; herhaald opvragen van dezelfde informatie; onderscheid tussen wachten op informatie en daadwerkelijke beoordeling; begrijpelijkheid van de terugkoppeling voor de maker. Minder beoordelingen is op zichzelf geen bewijs van een goede ervaring.

### Variaties en onzekerheden

De rol kan adviseren, voorwaarden stellen of formeel beslissen. Er kunnen andere verantwoordelijken betrokken zijn. Er is nog geen onderbouwing om specifieke normen, verplichte controles of doorlooptijden aan deze persona toe te schrijven.

## Onderlinge overdrachten

Onderstaande tabel beschrijft informatiebehoeften als hypotheses. Het is geen toewijzing van verantwoordelijkheid.

| Overgang | Wat moet begrijpelijk worden? | Wat kan nu misgaan? |
| --- | --- | --- |
| Maker → gebruiker | Doel, geschikte invoer, starten, uitkomst en hulp | Code is gedeeld, maar de gebruiker kan de werktaak nog niet uitvoeren. |
| Gebruiker → maker | Wat gebeurde er, met welke situatie en welke verwachting? | Alleen “het werkt niet” komt terug; de maker moet de context reconstrueren. |
| Maker → opvolger | Bedoelde werking, begrippen, keuzes, voorbeelden en afhankelijkheden | De code is beschikbaar, maar de kennis om die te wijzigen niet. |
| Maker ↔ platformbeheerder | Wat de tool nodig heeft en wat de gedeelde omgeving biedt | Iedere toevoeging wordt een afzonderlijk integratieproject. |
| Maker/platformbeheerder ↔ security | Gebruikssituatie, relevante veranderingen en toepasselijke afspraken | Dezelfde basisvragen worden herhaald of toolspecifieke vragen blijven onduidelijk. |

## Aanvullende rollen om zichtbaar te houden

Deze rollen zijn nog geen uitgewerkte persona's: er is onvoldoende onderbouwing om ze gelijk te stellen aan de vijf bovenstaande perspectieven.

- **Werkplekbeheer of IT-support:** mogelijk relevant voor beheerde laptops, installatierechten en ondersteuning. Niet automatisch dezelfde rol als platformbeheer.
- **Toolverantwoordelijke:** een persoon of team als aanspreekpunt voor continuïteit en opvolging is bevestigd. Dit kan samenvallen met een bestaande persona. De precieze verdeling van tijd, prioriteit en onderhoudswerk staat nog open.
- **Tester of pilotgebruiker:** een tijdelijke rol van een maker, gebruiker of ontwikkelaar. De staginggedachte maakt dit perspectief relevant, maar bepaalt nog geen goedkeuringsproces.

Een coding-agent kan verschillende personen ondersteunen. De agent is hier een hulpmiddel en krijgt niet automatisch de menselijke verantwoordelijkheid voor inhoud, publicatie of onderhoud.

## Gezamenlijke succesbeelden om later aan cases te toetsen

1. **Van persoonlijk nut naar gedeeld nut:** een andere collega kan een echte taak uitvoeren zonder dat de maker diens ontwikkelomgeving moet nabouwen.
2. **Van eenmalig proberen naar hergebruik:** de gebruiker kan later opnieuw beginnen en begrijpt wat er eventueel veranderd is.
3. **Van afhankelijkheid van één maker naar overdraagbaarheid:** een andere persoon kan een beperkte wijziging begrijpen en controleren.
4. **Van telkens integreren naar herhaalbaar aansluiten:** gedeelde afspraken en voorzieningen nemen terugkerend werk weg.
5. **Van onduidelijke beoordeling naar begrijpelijke voorwaarden:** betrokkenen weten welke informatie of verandering aandacht vraagt.

Dit zijn kwalitatieve onderzoeksdoelen. Er zijn geen responstijden, installatievormen of acceptatiecriteria vastgesteld.

## Wat uit de persona's nog niet volgt

Ondersteuning vanaf het bouwen, optionele begeleiding voor beginners, bijdragen door andere vakexperts met AI, gezamenlijk één tool verbeteren en een vooraf ingerichte maar later aanpasbare bedrijfswerkwijze zijn inmiddels bevestigd. Bestaande tools moeten met die bedrijfsinrichting kunnen meegroeien. Iedere bijdragende maker mag vrijgeven na afgesproken controles. Gebruikers volgen normaal de nieuwste vrijgegeven versie zonder lopend werk te onderbreken; een werkende versie behouden is de bewuste uitzondering.

De hoofdroute die we eerst uitwerken betreft actief gebruikte tools. Een persoon of team is aanspreekbaar voor continuïteit en opvolging; de precieze verdeling van onderhoudswerk staat nog open. Ook de stack, bouwomgeving, vorm van begeleiding, concrete automatische controles en technische uitvoering van bijdragen en publicatie zijn nog niet gekozen. De normale vrijgaveroute is automatische controles plus zelf uitproberen; testen door anderen is optioneel. Oude versies behouden is ondergeschikt aan geldende bedrijfsafspraken. Intrekken van een problematische versie en een eerdere werkende versie opnieuw als standaard gebruiken zijn bevestigd. Overgangstermijnen, offlinegevallen en herstel van gewijzigde gegevens blijven open.

Ook blijven centrale hosting, een downloadbare webapp, een executable, CLI-gebruik, staging, een zelfgehoste bouwomgeving met sandboxes en chat of stemmen rond features oplossingsrichtingen. Geen daarvan is nodig verklaard alleen omdat een beschreven persona er mogelijk baat bij heeft.

## Bronnen en beperkingen

**Gesprek:** ervaringen, doelen en correcties van de gebruiker in deze chat op 26–28 november 2026. Bevestigingen uit dat gesprek zijn hierboven afzonderlijk opgenomen.

**Aangeleverde notities:**

- **Case A**, lokaal dashboard voor netwerkmetingen: lokale analyse, archief en toegang tot apparatuur.
- **Case B**, configuratiegenerator met vakinhoudelijke validatieregels: vakinhoudelijke regels en een beheerde werkomgeving.
- **Case C**, monitoring-exporter met eigen dashboard: monitoring, analyses en inhoudelijke interpretatie.
- **Case D**, planningswebapp: aansluiting op bedrijfsconventies en lokale uitvoeringsproblemen.
- **Case E**, analyse-app voor meetbestanden: bestandsanalyse, kaarten en rapporten.
- **Case F**, uitbreiding van een bestaande teamcodebase: integratie van functionaliteit volgens de teamconventies.

De broncode, huidige productieomgeving, actuele bedrijfsregels en ervaringen van andere betrokkenen zijn niet onderzocht. De gebruiker heeft aangegeven dat de tools inmiddels verder ontwikkeld zijn. De cases zijn geanonimiseerd: namen, bedrijf en bronlocaties zijn bewust weggelaten. De oorspronkelijke notities zijn niet in deze repository opgenomen.
