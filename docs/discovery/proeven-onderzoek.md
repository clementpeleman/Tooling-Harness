# Voorbereiding van de twee proeven

> [!NOTE]
> **Geparkeerd voor V1 (9 december 2026):** De begeleide SSH-proef en de generale repetities met gesimuleerde makers zijn stopgezet ten gunste van een kant-en-klaar deel-, scan- en samenwerkingsplatform. Dit onderzoek blijft bewaard als referentie; zie [ADR-0003](../adr/0003-one-flow-over-two-maker-routes.md).

Onderzocht op 29 november 2026, als voorbereiding op de proeven in [Bouwomgevingen en twee instaproutes](bouwomgevingen-onderzoek.md#volgende-proeven). Begrippen volgen de [woordenlijst](../../GLOSSARY.md). Er is niets geïnstalleerd of getest. Claude Desktop en de bijbehorende documentatie veranderen snel, dus versienummers en voorwaarden moeten vlak voor de proef opnieuw gecontroleerd worden.

Elke bewering heeft een bron. **Feit** betekent een primaire bron: officiële documentatie, voorwaarden, een paper of een issue in de officiële repository. **Praktijk** betekent een anekdote uit een openbaar verslag (Reddit, YouTube, blog); dat zijn losse ervaringen, geen metingen. **Afweging** is onze eigen inschatting.

## Samenvatting

1. **Gesimuleerde makers** zijn bruikbaar als generale repetitie voor de opdracht, de AGENTS.md-instructies en kapotte stappen. Ze voorspellen niet hoe echte beginners dialogen, vertrouwen en de Desktop-interface ervaren. Onderzoek laat zien dat ze te coöperatief en te bekwaam zijn en ander gedrag vertonen dan mensen.
2. **Beginners met coding-agents** lopen vooral vast op installatie, een stroom onbegrepen toestemmingsvragen, het controleren van het resultaat en het kwijtraken van overzicht. Sessies die Anthropic als "beginner" inschat, worden ongeveer drie keer zo vaak opgegeven (19% tegenover 5-7%).
3. **Claude Desktop over SSH** werkt met een deeplink (vanaf v2.110.0), maar zonder Browser-paneel. Om de Streamlit-app te zien moet de maker zelf een poort doorsturen via de terminal. Dat strookt niet met een proef zonder terminal. Zet daarom een gewone, afgeschermde URL per werkruimte klaar.
4. **Accounts:** voor de Code-tab is een betaald abonnement nodig (Pro, Max, Ultra, Team of Enterprise) of een aanmelding met de Claude API. Eén persoonlijk account delen is volgens de consumentenvoorwaarden niet toegestaan. Er zijn twee nette opties: gastpassen (7 dagen Pro, met voorwaarden) of een Team-abonnement voor één maand (vanaf 2 plaatsen).
5. **Conceptversies:** platforms tonen een voorlopige versie als eigen link naast de huidige versie, met een duidelijke status en een feedbackmogelijkheid. Bied de beginner hetzelfde aan: huidige versie en conceptversie naast elkaar, plus een korte uitleg in gewone taal van wat er veranderde.

## 1. Gesimuleerde makers als generale repetitie

### Bevindingen

**Onderzoek (feit)**

- **Gesimuleerde gebruikers zijn onbetrouwbaar als vervanging voor mensen bij agent-evaluaties.** In een gebruikersstudie met τ-Bench-taken varieerde het slagingspercentage van de agent tot 9 procentpunten, afhankelijk van welk model de gebruiker speelde. Gesimuleerde gebruikers onderschatten de agent bij moeilijke taken en overschatten hem bij middelmatige. Ze voegden ook gespreksartefacten toe en faalden op andere manieren dan echte gebruikers ([Seshadri e.a., "Lost in Simulation", jan. 2026](https://arxiv.org/abs/2601.17087); ook opgenomen in de [ACL Anthology 2026](https://aclanthology.org/2026.acl-long.2192/)).
- **Vertrouwen en afhankelijkheid zijn bijzonder slecht te simuleren.** Een replicatie van een studie naar hoe sterk mensen op AI-antwoorden leunen, met LLM-proxy's in plaats van mensen, vond een fout van 22,5 procentpunten in het absolute niveau. De resultaten wisselden bovendien per model en zelfs per technische opzet van de inferentie ([Wang en Hu, okt. 2026](https://arxiv.org/abs/2610.25788)).
- **Synthetische gebruikers zijn te positief en te oppervlakkig.** De Nielsen Norman Group vergeleek AI-"deelnemers" met drie eerdere studies met echte gebruikers. De synthetische deelnemers zeiden alle cursussen af te maken (echte deelnemers deden dat vaak niet) en vonden forums waardevol (echte deelnemers meden ze). De NN/g raadt synthetische gebruikers aan voor deskresearch, hypotheses en het **pilot-testen van een onderzoeksopzet**, en ontraadt ze voor beslissingen, conceptvalidatie en niche-doelgroepen ([Rosala en Moran, NN/g, 21 juni 2024](https://www.nngroup.com/articles/synthetic-users/)).
- **Persona's vlakken af.** LLM's die een identiteitsgroep moeten spelen, geven vaker weer wat buitenstaanders over die groep denken, en negeren verschillen binnen de groep ([Wang, Morgenstern en Dickerson, Nature Machine Intelligence; arXiv 2402.01908](https://arxiv.org/abs/2402.01908)). Een "vakexpert die nauwelijks code schrijft" is zo'n groep.
- **Gesimuleerd pilot-testen van een usability-opzet bestaat als onderzoeksrichting.** UXAgent laat LLM-agents met persona's een website testen, zodat onderzoekers hun opzet kunnen bijschaven vóór ze echte deelnemers werven. De evaluatie bestond uit een heuristische beoordeling door 16 UX-onderzoekers, niet uit een vergelijking met echte deelnemers ([Lu e.a., UXAgent, arXiv 2504.09407](https://arxiv.org/abs/2504.09407); [CHI EA 2025-versie](https://arxiv.org/abs/2502.12561)). Een studie die meet of agents onduidelijke instructies even goed vinden als een menselijke pilot, is niet gevonden.
- **Beginners simuleren is moeilijk.** Gewoon prompten levert juist correcte code op, zonder de fouten die echte beginners maken ([Simulating Students' Java Programming Errors, EDM 2026; arXiv 2606.14113](https://arxiv.org/html/2606.14113)). Realistisch beginnersgedrag vroeg in [ParaStudent](https://arxiv.org/html/2507.12674v2) om fine-tuning op echte studentencode.
- **Een gesimuleerde gebruiker die de volledige opdracht kent, helpt een agent wel om onduidelijkheden te ontdekken.** In Ambig-SWE konden agents vragen stellen aan een gesimuleerde gebruiker met de volledige specificatie. Dat verbeterde de resultaten bij onvolledige opdrachten met tot 74% ([Vijayvargiya e.a., ICLR 2026; arXiv 2502.13069](https://arxiv.org/abs/2502.13069)). Dit meet de agent, niet de beleving van de gebruiker.

**Praktijk (anekdotes)**

- **"Botfooding":** Tessl liet Claude Code als gebruiker met hun eigen toolkit iets bouwen en een logboek bijhouden. Dat leverde UX-blinde vlekken op die interne tests hadden gemist. Wel moest de auteur de feedback op relevantie filteren, kritiek expliciet vragen om vleierij te voorkomen, en verwachtte de agent dat de tool zich naar hem voegde ([Tessl-blog, 18 aug. 2025](https://tessl.io/blog/botfooding-can-an-llm-give-good-user-feedback/)).
- **Gokken laten benoemen:** een maker liet Claude 13 interne tools bouwen vanuit geschreven specificaties en eindigde elke stap met "noem wat je moest interpreteren". Alle checks slaagden, maar er kwamen 126 plekken naar boven waar de agent moest gokken, zoals tegenstrijdige secties ([r/ClaudeAI, 17 okt. 2026](https://www.reddit.com/r/ClaudeAI/comments/1x7zfzs/i_had_claude_build_13_internal_tools_from_written/); alleen het zoekfragment gelezen).

**Wat ze wel en niet vangen (afweging op basis van het bovenstaande)**

| Vangen gesimuleerde makers waarschijnlijk wel | Vangen ze waarschijnlijk niet |
| --- | --- |
| Kapotte stappen in de werkruimte-inrichting: ontbrekende pakketten, een app die niet start, een kapotte voorbeelddataset | Of iemand een toestemmingsvraag, de host-key-vraag of een bevestigingsdialoog begrijpt |
| Gaten en tegenstrijdigheden in de opdracht en in de AGENTS.md-instructies | Verwarring door de Desktop-interface: waar de knop zit, welk paneel open is, wat een foutkaart betekent |
| Of de agent zich aan de afspraken houdt: alleen een **Conceptversie** klaarzetten en nooit **vrijgeven**, uitleg in gewone taal, om hulp vragen bij twijfel | Vertrouwen of wantrouwen, en blind goedkeuren uit vermoeidheid |
| Hoe de agent reageert op vage, korte of verkeerd geformuleerde verzoeken (als de persona die bewust gebruikt) | Of de maker het resultaat zelf kan beoordelen |
| Een ruwe tijdsinschatting en de vraag of één sessie genoeg is | Echte foutpatronen van beginners; een LLM-persona is te bekwaam en te coöperatief |

### Wat dit betekent voor de proeven

1. **Gebruik gesimuleerde makers alleen als generale repetitie van de opzet**, niet als bewijs. Label de uitkomsten als hypotheses en houd ze gescheiden van de observaties met echte beginners, zoals de NN/g aanraadt.
2. **Splits de repetitie in twee lagen:**
   - *Tekstlaag (agent tegen agent):* een persona-agent stuurt Claude Code aan in een kopie van een ingerichte werkruimte, via de CLI of de Agent SDK. De persona ziet alleen wat een beginner ziet, dus de chatantwoorden en niet de code. Ze krijgt de vooraf gekozen opdracht en de instructie om onzeker, kort en soms onnauwkeurig te formuleren. Laat de persona en de werkende agent na afloop elk opschrijven waar ze moesten gokken.
   - *Interfacelaag (mens):* loop de Desktop-route zelf door op een schone machine met een nieuw account: deeplink, eerste verbinding, host-key-vraag, toestemmingsvragen, de app bekijken. Doe dat het liefst ook met één technisch iemand die de opzet niet kent. Deze laag kan een agent niet geloofwaardig vervangen.
3. **Varieer de persona's** en baseer ze op [de persona's](personas.md), niet op de verbeelding van de agent: een voorzichtige maker, een ongeduldige maker die alles goedkeurt, en een maker die de opdracht anders begrijpt. Probeer ook een ander model voor de persona dan voor de werkende agent, zodat ze minder dezelfde blinde vlekken delen.
4. **Laat de repetitie de afspraken toetsen, niet de beleving.** Concrete toetsen: zet de agent een Conceptversie klaar zonder vrij te geven? Legt hij uit wat hij deed? Stopt hij bij een kapot meetbestand met een begrijpelijke fout? Vraagt hij om hulp wanneer de opdracht onduidelijk is?

### Open punten

- Of de persona realistisch "vastloopt", is niet te meten zonder echte sessies. Vergelijk achteraf de transcripten van de repetitie met de echte sessies om te zien wat de simulatie miste.
- Computer use (Claude die het scherm bedient) zou de Desktop-interface deels kunnen doorlopen. Het is beschikbaar op Pro, Max en Ultra, niet op Team of Enterprise ([Desktop-docs](https://code.claude.com/docs/en/desktop#let-claude-use-your-computer)). Of dat genoeg oplevert voor deze vragen, is niet onderzocht.

## 2. Waar beginners met coding-agents vastlopen en wat helpt

### Bevindingen

**Eerste partij en onderzoek (feit)**

- **Begrip van het probleem telt meer dan programmeerkennis, maar beginners geven vaker op.** Anthropic analyseerde ongeveer 400.000 interactieve Claude Code-sessies van ongeveer 235.000 mensen (oktober 2025 tot april 2026, inclusief de Desktop-app). Sessies die als "beginner" werden ingeschat, eindigden in 15% met een geverifieerd succes en in 77% met minstens gedeeltelijk succes. Bij gemiddelde of hogere expertise was dat 28-33% en 91-92%. 19% van de beginnerssessies werd opgegeven, tegenover 5-7% bij de rest. Mensen buiten softwareberoepen scoorden bijna even goed als software-engineers (26% tegenover 30% geverifieerd succes). Expertise werd per taak ingeschat, onder meer aan de hand van hoe precies iemand de opdracht formuleert, wat iemand laat controleren en wie wie corrigeert ([Anthropic, "Agentic coding and persistent returns to expertise", 16 juni 2026](https://www.anthropic.com/research/claude-code-expertise)).
- **Controleren is het knelpunt.** In interviews over hoe mensen Claudes werk controleren, was gebrek aan domein- of technische kennis de vaakst genoemde belemmering (23%). Daarna kwamen gebruikslimieten (19%) en gaten in context of prompt (13%). Niet-technische deelnemers lieten zich door softwareoplossingen leiden en "couldn't tell good code or architecture decisions from bad ones". De steekproef was zelfgeselecteerd en eerder technisch ([Anthropic Education Report, 10 sept. 2026](https://academy.claude.com/tutorials/discernment-toolkit)).
- **Kwaliteitscontrole schiet erbij in.** Een review van 101 praktijkbronnen ziet een spanning tussen snelheid en kwaliteit. Testen wordt vaak overgeslagen of aan de AI teruggegeven, en de auteurs waarschuwen voor makers die iets kunnen bouwen maar niet herstellen ([Fawzy, Tahir en Blincoe, arXiv 2510.00328, sept. 2025](https://arxiv.org/abs/2510.00328)).
- **Herstellen voelt als "dobbelen".** In een analyse van 16 uur livestreams (254 prompts) beschrijven makers debuggen en bijsturen vaak als "rolling the dice". Hun mentale model van de AI bepaalt hoe ze prompten, beoordelen en vertrouwen ([Chou e.a., ESEC/FSE 2026; arXiv 2512.22418](https://arxiv.org/abs/2512.22418)).
- **Wat bij Anthropic zelf hielp voor niet-ontwikkelaars** ([How Anthropic teams use Claude Code, PDF](https://assets.claude.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf); [samenvatting, juli 2025](https://claude.com/blog/how-anthropic-teams-use-claude-code)):
  - Product Design: laat engineers de repository en de rechten inrichten, omdat "the technical onboarding is challenging for non-developers".
  - Product Design: zet in een geheugenbestand (CLAUDE.md) dat de gebruiker weinig codeervaring heeft en uitleg en kleine stappen nodig heeft. Dat maakt de antwoorden beter en minder intimiderend.
  - Legal: plan eerst in een gesprek, vraag Claude dan om stap voor stap te werken, en gebruik schermafbeeldingen om te tonen wat je wilt.
  - RL Engineering (wel ontwikkelaars): sla vaak tussenstanden op om terug te kunnen. De eerste poging werkt ongeveer een derde van de tijd.
- **Controle geven helpt het meest.** De officiële tips noemen het belangrijkste advies: "giving Claude a way to check its own output" ([Claude Code power user tips, bijgewerkt 30 okt. 2026](https://support.claude.com/en/articles/14554000-claude-code-power-user-tips)). Begin met een echte maar afgebakende taak en laat eerst een plan maken (plan mode), zodat wijzigingen pas komen na goedkeuring ([Champion kit](https://code.claude.com/docs/en/champion-kit); bedoeld voor engineers).

**Praktijk (anekdotes; Reddit-zoekfragmenten, de draden zelf waren niet leesbaar)**

- **Een stroom toestemmingsvragen.** Een nieuwe gebruiker noemt de "cryptic 'approve or deny these commands' messages" overweldigend en voelt zich buitenspel gezet terwijl de agent zijn eigen pad kiest ([r/ClaudeCode, 7 okt. 2026](https://www.reddit.com/r/ClaudeCode/comments/1x01z5x/new_user_of_claude_code_and_i_feel_like_i_am/)). Een vibe coder kan de opdrachten niet beoordelen maar wil ook niet alles toestaan ([r/vibecoding, 22 juni 2026](https://www.reddit.com/r/vibecoding/comments/1ucc902/claude_code_asks_permission_for_everything/)). Een ander klikt na ongeveer een uur "op de automatische piloot" op goedkeuren ([r/ClaudeAI, 28 sept. 2026](https://www.reddit.com/r/ClaudeAI/comments/1wshclh/be_honest_how_many_permission_prompts_does_your/)). In Desktop (in bypass-modus) verscheen recent een vraagkaart met alleen goedkeuren of weigeren, zonder ruimte om eerst iets te vragen ([r/ClaudeCode, 19 okt. 2026](https://www.reddit.com/r/ClaudeCode/comments/1xa1xtm/claude_code_on_desktop_in_bypass_permissions_now/)).
- **Overzicht kwijt.** Een niet-ontwikkelaar verloor na een herstart of update de geschiedenis van de Code-tab in de Windows-app. Voor deze gebruiker was dat de hele kaart van het project ([r/ClaudeCode, 20 juni 2026](https://www.reddit.com/r/ClaudeCode/comments/1uati3w/claude_code_in_the_windows_app_is_a_nightmare_for/)). Anderen beschrijven dat ze bij een nieuwe sessie lang context moeten reconstrueren ([r/ClaudeCode, 28 maart 2026](https://www.reddit.com/r/ClaudeCode/comments/1s6243q/im_not_a_software_engineer_ive_built_real_apps/)).
- **Hangende sessies.** Er zijn terugkerende meldingen dat de agent blijft "denken" zonder uitvoer, ook bij iemand die Claude Code voor een collega installeerde ([r/ClaudeCode, 8 juni 2026](https://www.reddit.com/r/ClaudeCode/comments/1u0iseh/what_should_i_do_claude_stuck/); [r/ClaudeCode, 8 apr. 2026](https://www.reddit.com/r/ClaudeCode/comments/1sg27eu/current_version_of_claude_code_keeps_getting_stuck/)).
- **Terminal en installatie.** Een beginnerstutorial in de Desktop-app moet toch naar de terminal om Homebrew en Git te installeren ("scary stuff"). De tutorial raadt aan één wijziging tegelijk te vragen en noemt de vijfuurs- en weeklimieten verwarrend ([Futurepedia, YouTube, 30 apr. 2026](https://www.youtube.com/watch?v=bqJzIWAEn40)).

### Wat dit betekent voor de proeven

1. **Neem de installatie volledig weg.** De met de hand ingerichte VM doet dit al. Controleer ook dat Git, Python en de demotool klaarstaan en dat de agent niets hoeft te installeren.
2. **Beperk en verklaar toestemmingsvragen.** Kies bewust een permissiemodus: Manual, Accept edits, Plan of Auto ([Desktop-docs](https://code.claude.com/docs/en/desktop#choose-a-permission-mode)). Leg vooraf toegestane commando's vast in de projectinstellingen van de werkruimte, zodat alleen echt nieuwe acties een vraag opleveren. Leg in de AGENTS.md vast dat de agent elke vraag vooraf in één zin gewone taal aankondigt. Observeer of de maker leest of blind goedkeurt; dat is een van de kernvragen van de proef.
3. **Zet in de AGENTS.md wie de maker is**, naar het voorbeeld van het Product Design-team: weinig codeervaring, wil uitleg zonder jargon, één kleine stap tegelijk, eerst een plan in gewone taal, en eindig met "wat is er veranderd en hoe probeer ik het uit".
4. **Geef de agent een manier om zichzelf te controleren**: een check die de maker niet hoeft te begrijpen, zoals tests op de voorbeeldbestanden en een kapot bestand dat een duidelijke fout moet geven. In een SSH-sessie kan de agent de app niet zelf in het Browser-paneel bekijken (zie vraag 3). Tests zijn daar dus de enige zelfcontrole; Streamlit heeft daarvoor [AppTest](https://docs.streamlit.io/develop/api-reference/app-testing).
5. **Laat de agent na elke stap een tussenstand vastleggen** (commit), zodat terugzetten één verzoek is en de onderzoeker achteraf kan zien wat er gebeurde.
6. **Observatieprotocol:** noteer per sessie het aantal toestemmingsvragen en hoe lang de maker erover deed, momenten van "wat gebeurt er nu?", of de maker het resultaat zelf kon beoordelen, en of de maker wilde opgeven. Het opgavepercentage bij beginners van 19% in de Anthropic-data is een realistische waarschuwing.

### Open punten

- De Anthropic-cijfers zijn afgeleid uit transcripten en meten geen echte uitkomsten. Hoe vakexperts met een vooraf ingerichte werkruimte presteren, is niet bekend.
- Welke permissiemodus beginners het best begrijpen, is niet onderzocht. Dat is een kandidaat-variabele voor een volgende ronde, niet voor deze kleine proef.

## 3. Claude Desktop, SSH-werkruimtes en accounts

Gecontroleerd tegen de [Desktop-documentatie](https://code.claude.com/docs/en/desktop) op 29 november 2026. Die documentatie noemt versienummers, geen datums.

### Bevindingen: verbinding en deeplink (feit)

- **SSH-sessies:** Desktop draait Claude Code op de externe machine. Bij de eerste verbinding installeert Desktop Claude Code daar automatisch, onder `~/.claude/remote/` (ongeveer 1 GB per gebruiker). Vereist zijn een x86_64- of arm64-processor, een SSH-server met SFTP, een gewone shell en netwerktoegang vanaf de machine ([SSH sessions](https://code.claude.com/docs/en/desktop#ssh-sessions); [vereisten](https://code.claude.com/docs/en/desktop#remote-machine-requirements-for-ssh-sessions)).
- **Deeplink:** vereist Desktop v2.110.0 of later. Een voorbeeld: `claude://code/new?ssh_host=user%40host&ssh_port=22&ssh_folder=~/demotool&q=...`. Alleen `ssh_host` is verplicht ([Open an SSH session from a link](https://code.claude.com/docs/en/desktop#open-an-ssh-session-from-a-link)). Wat de maker ziet:
  - Bij een nieuwe verbinding opent Desktop het dialoogvenster om een SSH-verbinding toe te voegen en vraagt dan of het moet verbinden. Tot die bevestiging bewaart of kiest Desktop niets.
  - De prompt uit `q` komt in het invoervak en wordt **nooit automatisch verstuurd**. De maker moet zelf op Enter drukken.
  - Een link kan geen sleutelbestand, wachtwoord of commando meegeven.
  - Een alias uit `~/.ssh/config` werkt alleen voor wie die regel heeft. Gebruik dus `gebruiker@adres` in de link.
  - Gebeurt er niets, dan kan de maker zijn afgemeld, kan er een ander dialoogvenster openstaan of is Desktop ouder dan v2.110.0.
- **Waar de knop staat:** sommige Markdown-weergaven, waaronder GitHub, verwijderen links met een eigen schema zoals `claude://`. De link wordt dan platte tekst ([Deep links: troubleshooting](https://code.claude.com/docs/en/deep-links#the-link-renders-as-plain-text-instead-of-being-clickable)). Zet de knop dus op een eigen eenvoudige webpagina of geef de link als te kopiëren tekst.
- **Eerste verbinding:** Desktop vraagt `Connect to <host> for the first time?` met een vingerafdruk van de host-sleutel. De docs vragen die te vergelijken met de vingerafdruk die de machine zelf toont ([Check a remote machine's host key](https://code.claude.com/docs/en/desktop#check-a-remote-machines-host-key)). Een beginner kan dat niet zonder hulp.
- **Inloggen:** een sleutel in de SSH-agent of een door Desktop onthouden wachtwoord werkt zonder extra vraag ([Reconnect after sleep](https://code.claude.com/docs/en/desktop#reconnect-after-sleep-or-a-network-loss)). Een versleutelde standaardsleutel brak het verbindingsvenster; dat issue is in augustus 2026 gesloten ([issue #26997](https://github.com/anthropics/claude-code/issues/26997)).
- **Windows:** Desktop gebruikt `~/.ssh/config` alleen via Microsofts OpenSSH 9.4 of later, met Desktop v2.2553.0 of later via de downloadknop (niet de Microsoft Store). Anders gebruikt Desktop een ingebouwde client ([Use your SSH configuration](https://code.claude.com/docs/en/desktop#use-your-ssh-configuration)).
- **Worktrees staan standaard uit.** Claude werkt dan in de projectmap zelf ([Run a session in its own worktree](https://code.claude.com/docs/en/desktop#run-a-session-in-its-own-worktree)). Dat is belangrijk: een draaiende app in de projectmap ziet de wijzigingen dan echt.

### Bevindingen: de draaiende app bekijken (feit)

- **Geen Browser-paneel in SSH-sessies.** Letterlijk: "In an SSH session, Claude doesn't have the Browser pane's tools, so it can't open your app in the pane or auto-verify its changes." Ook het menu **Dev servers** en de geconfigureerde preview-servers ontbreken ([Preview your app](https://code.claude.com/docs/en/desktop#preview-your-app)).
- **Poorten doorsturen doet de maker zelf.** In een terminal op de eigen computer draait de maker `ssh -N -L 8501:localhost:8501 <host>` (8501 is de standaardpoort van Streamlit), laat dat openstaan en opent `http://localhost:8501`. Desktop stuurt zelf geen poorten door en schakelt `LocalForward` uit de SSH-config uit op zijn eigen verbinding ([Reach a port on the remote machine](https://code.claude.com/docs/en/desktop#reach-a-port-on-the-remote-machine); [Forwarding settings](https://code.claude.com/docs/en/desktop#forwarding-settings-that-desktop-leaves-off)).
- **Wel mogelijk: HTML-bestanden bekijken.** De maker klikt in de chat op het pad van een HTML-bestand en ziet het in het Browser-paneel. Scripts in het bestand draaien vanaf v4.23118.0; inhoud van het web laadt niet ([Preview HTML files in SSH and WSL sessions](https://code.claude.com/docs/en/desktop#preview-html-files-in-ssh-and-wsl-sessions)). Voor een Streamlit-app is dat geen vervanging, wel voor een statisch overzicht of rapport.
- **Streamlit herlaadt niet automatisch.** Na een wijziging in het bronbestand vraagt de app of hij opnieuw moet draaien, met de keuze "Always rerun" rechtsboven ([Streamlit main concepts](https://docs.streamlit.io/get-started/fundamentals/main-concepts)). `server.runOnSave` staat standaard op `false` ([config.toml](https://docs.streamlit.io/develop/api-reference/configuration/config.toml)).

### Bevindingen: bekende struikelpunten (feit, uit docs en issues)

- **Aanmelding verloopt los van de SSH-verbinding.** Met een Claude-account verlengt Desktop de aanmelding van de taak alleen zolang Desktop draait, verbonden is en aangemeld is. Na het verbreken kan dat al binnen enkele minuten verlopen. Een bericht sturen laat de taak verdergaan ([Keep a task running while Desktop is disconnected](https://code.claude.com/docs/en/desktop#keep-a-task-running-while-desktop-is-disconnected)).
- **Foutkaarten:** de docs geven een tabel met kaarten zoals `Session was interrupted`, `Sign in again to continue` en `Folder not found on <host>`, elk met wat te doen ([SSH session stops or fails to start](https://code.claude.com/docs/en/desktop#ssh-session-stops-or-fails-to-start)). Dat is bruikbaar als spiekbrief voor de onderzoeker.
- **Account wisselen op dezelfde host:** bestaande SSH-sessies houden het account waarmee ze startten, ook na een accountwissel in de app ([issue #107230, open, nov. 2026](https://github.com/anthropics/claude-code/issues/107230)). Een Desktop-SSH-sessie overschrijft ook het account in `~/.claude.json` op de host ([issue #111612, open, nov. 2026](https://github.com/anthropics/claude-code/issues/111612)). Meerdere gelijktijdige sessies op één host lieten in april 2026 alles hangen; dat issue is in augustus 2026 gesloten ([issue #54179](https://github.com/anthropics/claude-code/issues/54179)).
- **Na een netwerkwissel** bleef een Windows-sessie op "Connecting" hangen tot een herstart van de app ([issue #112997, open, 29 nov. 2026](https://github.com/anthropics/claude-code/issues/112997)).

### Bevindingen: accounts en voorwaarden (feit)

- **Voor de Code-tab is betaling nodig.** De Desktop-docs noemen bij authenticatiefouten "an active paid subscription: Pro, Max, Ultra, Team, or Enterprise" ([403 or authentication errors](https://code.claude.com/docs/en/desktop#403-or-authentication-errors-in-the-code-tab)). Free bevat geen Claude Code ([prijzen](https://claude.com/pricing)). De prijzen op 29 november 2026:

  | Plan | Prijs |
  | --- | --- |
  | Pro | $20 per maand (maandelijks) of $17 per maand (jaarlijks) |
  | Max | $100 per maand |
  | Ultra | $200 per maand |
  | Team | vanaf 2 plaatsen; standaardplaats $25 (maandelijks) of $20 (jaarlijks), inclusief Claude Code ([Team plan](https://support.claude.com/en/articles/9266767-what-is-the-team-plan)) |
  | Enterprise | minimaal 20 plaatsen |

- **Aanmelden met de Claude API:** vanaf Desktop 3.1623.1 linkt het aanmeldscherm naar **Use your Claude API account**. Daar kan iemand zich aanmelden met een Claude Console-organisatie of een API-sleutel invullen, en het verbruik gaat naar die Console-organisatie ([Claude Desktop met de Claude API](https://claude.com/docs/third-party/claude-desktop/claude-api#which-devices-offer-the-claude-api-account-sign-in)). Een Console-beheerder kan leden uitnodigen en per werkruimte een uitgavenlimiet zetten ([Invite members](https://support.claude.com/en/articles/13443764-invite-members-to-the-claude-console); [Workspaces](https://support.claude.com/en/articles/9796807-create-and-manage-workspaces-in-the-claude-console)). **Maar:** in die modus staan SSH-sessies uit totdat `sshHostAllowlist` is ingesteld, "because the app forwards the session's inference credential to the host" ([Code in Claude Desktop on 3P](https://claude.com/docs/third-party/claude-desktop/code)). Zonder MDM kan dat in het configuratievenster van de app, onder het onderdeel voor Code (gemarkeerd als bèta) ([SSH remote sessions on 3P](https://claude.com/docs/third-party/claude-desktop/ssh-remote-sessions)). Of de SSH-deeplink in die modus werkt, staat niet in de docs.
- **Een account delen is verboden.** De consumentenvoorwaarden zeggen: "You may not share your Account login information, Anthropic API key, or Account credentials with anyone else or make your Account available to anyone else." ([Consumer Terms, ingang 8 okt. 2025](https://www.anthropic.com/legal/consumer-terms)). Dezelfde versie zegt dat gebruik voor evaluatiedoeleinden alleen "personal, non-commercial" is. Ze bevat ook een bepaling "Non-commercial use only" voor consumenten in de EER. API- en Console-gebruik vallen onder de Commercial Terms.
- **Gastpassen:** in aanmerking komende Pro-, Max- en Ultra-abonnees kunnen een beperkt aantal gastpassen delen. Een gastpas geeft zeven dagen gratis Pro, inclusief Claude Code. De ontvanger moet nieuw zijn bij betaalde Claude-abonnementen en betaalgegevens invullen. Zonder opzegging loopt de pas over in een betaald Pro-abonnement ([Guest passes, bijgewerkt 30 okt. 2026](https://support.claude.com/en/articles/13456702-claude-code-claude-cowork-and-claude-design-guest-passes)). Volgens [een gebruikersmelding](https://www.mydealz.de/deals/claude-gastepass-teilen-3-stuck-je-user-1-woche-claude-pro-verschenken-2873675) (praktijk) zijn ze niet voor elk account beschikbaar; `/passes` in Claude Code toont het aantal.

### Wat dit betekent voor de proeven

1. **Geen terminal voor de beginner, dus geen zelf doorgestuurde poort.** Afweging: laat de demotool op elke VM als achtergronddienst draaien, achter een gewone HTTPS-URL met eenvoudige toegangscontrole, zoals een reverse proxy met een wachtwoord of een tunnel. Zet `server.runOnSave = true`, zodat de "Rerun"-vraag niet verwart. De maker krijgt dan twee knoppen op één pagina: "Open in Claude" (de deeplink) en "Bekijk de tool" (de URL).
2. **Maak de deeplink zo eenvoudig mogelijk:** gebruik `gebruiker@IP-adres` in plaats van een alias, zet `ssh_folder` naar de projectmap, en geef in `q` een korte startzin. Zeg de maker dat hij zelf op Enter moet drukken.
3. **Neem de host-key-vraag niet als leermoment.** Geef de vingerafdruk op de knoppagina met de zin "klopt deze code, kies dan Trust and connect". Of zet de sleutel vooraf in `known_hosts` op de laptop van de maker, als die tijdens de voorbereiding toch al ingericht wordt.
4. **Inloggen zonder vragen:** maak per VM een eigen gebruiker. Voor een proef van één sessie is een wachtwoord dat Desktop onthoudt het eenvoudigst. Een sleutel is veiliger, maar dan moet de maker een bestand op zijn laptop krijgen. Ruim de VM na de proef op, zoals al gepland.
5. **Verbind vooraf één keer met het account van de proef**, zodat de installatie van ongeveer 1 GB niet tijdens de sessie gebeurt. Laat de maker daarna een **nieuwe** sessie starten. Gebruik niet je eigen account op de VM van de maker, vanwege issues #107230 en #111612.
6. **Accounts:**
   - **Deel je eigen account niet**, ook niet "even" op de laptop van de maker.
   - *Optie A, gastpassen:* goedkoop en elk een eigen account. Nadelen: betaalgegevens invullen, nieuw zijn bij betaalde abonnementen, zelf opzeggen, en de bepaling dat evaluatiegebruik persoonlijk en niet-commercieel is. Daarover is twijfel bij een proef voor een productidee.
   - *Optie B, een Team-abonnement voor één maand:* bijvoorbeeld 4 standaardplaatsen voor ongeveer $100. Iedereen heeft een eigen account onder zakelijke voorwaarden. De beheerder kan instellingen centraal zetten, zoals de permissiemodus en de SSH-allowlist ([managed settings](https://code.claude.com/docs/en/desktop#managed-settings)). Dat sluit aan bij de latere "Open in Claude"-knop met een bedrijfsaccount. Dit is een organisatie-account van de onderzoeker, niet van een werkgever.
   - *Optie C, Console met Claude API-aanmelding:* betalen per gebruik met uitgavenlimieten. Voor beginners is dit het minst geschikt, omdat SSH eerst in een bètavenster aangezet moet worden en de deeplink in deze modus niet gedocumenteerd is.
   - *Afweging:* kies B als het budget het toelaat; anders A, met de voorwaarden expliciet aan de deelnemers voorgelegd.
7. **Versies:** laat elke maker vooraf Desktop installeren of bijwerken via de officiële download (niet de Microsoft Store) en noteer het versienummer. Op Windows moet ook de OpenSSH-client aanwezig zijn.

### Open punten

- Werkt de SSH-deeplink bij aanmelding met de Claude API (3P-modus)? Niet gedocumenteerd; zelf testen.
- Gelden de bepalingen over evaluatiegebruik en "Non-commercial use only" voor deelname aan een proef rond een productidee? Dit is juridisch niet beoordeeld. Een Team-abonnement omzeilt de vraag.
- Hoe het Team-beheer precies een standaard permissiemodus en een allowlist naar Desktop-SSH-sessies doorgeeft, is niet getest.

## 4. Conceptversies tonen aan iemand die geen code leest

### Bevindingen (feit)

- **Vercel** maakt bij elke push naar een andere branch dan productie, en bij elke pull request, een preview deployment met een eigen URL. Er is een URL die altijd de laatste stand van de branch toont en een URL per commit ([Environments](https://vercel.com/docs/deployments/environments)). Op die versies kunnen reviewers via de Vercel Toolbar commentaar op een plek in de pagina zetten. Ze hebben daarvoor een Vercel-account nodig, en een melding verschijnt wanneer er een nieuwere versie klaarstaat ([Comments](https://vercel.com/docs/comments)).
- **Streamlit Community Cloud** zet een app neer vanuit een gekozen repository, branch en bestand, met een eigen subdomein ([Deploy your app](https://docs.streamlit.io/deploy/streamlit-community-cloud/deploy-your-app/deploy)). Een tweede app vanuit een conceptbranch geeft dus een tweede link. Automatische versies per pull request worden op die pagina niet genoemd.
- **Replit** legt bij de agent checkpoints vast (code, gesprekscontext en eventueel de ontwikkeldatabase), zodat de gebruiker kan terugzetten. Sommige interfaces tonen een checkpoint voordat je terugzet ([Checkpoints and Rollbacks](https://docs.replit.com/features/version-control/checkpoints-and-rollbacks)).

### Wat het beoordelen makkelijk maakt (afweging)

- **Naast elkaar:** de huidige versie en de Conceptversie elk op een eigen link, met een duidelijk label ("Concept, nog niet vrijgegeven").
- **Wat er veranderde, in gewone taal, en hoe je het uitprobeert:** de agent eindigt met een paar zinnen en concrete stappen, bijvoorbeeld "open voorbeeldbestand B en kijk naar de grafiek".
- **Voorbeeldbestanden binnen handbereik**, inclusief een kapot bestand om de foutmelding te zien.
- **Eén plek voor feedback** en één duidelijke beslissing (goed, niet goed, of nog aanpassen), zonder iets te hoeven vrijgeven.

### Wat dit betekent voor de proeven

- Laat per VM twee exemplaren van de demotool draaien: de huidige versie en de Conceptversie, elk met een eigen URL op de knoppagina. "Conceptversie klaarzetten" betekent in de proef dan: checks slagen, de agent legt een commit vast op een conceptbranch, en het concept-exemplaar draait die stand. Dit blijft een afspraak in de AGENTS.md, geen platformfunctie, zoals [afgebakend](bouwomgevingen-onderzoek.md#bevestigde-afbakening-van-de-proeven).
- Laat de agent een kort HTML-overzicht maken van "wat is er veranderd en hoe probeer ik het uit". De maker kan dat met één klik in het Browser-paneel openen, want HTML-bestanden zijn ook in SSH-sessies te bekijken.

### Open punten

- Of beginners twee links naast elkaar begrijpen, of liever één link met een schakelaar willen, is iets om in de proef te observeren.

## Bronnen die niet werkten

- **Reddit:** zoeken werkte via een openbare zoekmachine, maar de draden zelf lezen werd geblokkeerd ("blocked by network security", aanmelden vereist). Alleen de zoekfragmenten zijn gebruikt; reacties zijn niet gelezen.
- **X/Twitter:** `NEED_LOGIN`; dit kanaal is niet gebruikt.
- **GitHub-zoeken via agent-reach** gaf geen resultaten. GitHub-issues zijn rechtstreeks via `gh` gelezen.
