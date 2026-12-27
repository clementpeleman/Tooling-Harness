# Interne tools delen

Werknemers van een bedrijf bouwen tools met AI voor hun werk en willen die gecontroleerd delen met collega's. Het **Toolplatform** is de gedeelde bedrijfsomgeving voor het scannen, uitproberen, vrijgeven, vinden, onderhouden en samen verbeteren van die **Tools**. Centraal aangeboden tools en lokaal offlinegebruik zijn gebruiksvormen die het platform kan ondersteunen.

## Language

**Tool**:
Een toepassing die een concrete werktaak van een werknemer ondersteunt. Een tool kan een commandoregelinterface of een grafische interface hebben.
_Avoid_: Script als algemene naam voor alle tools

**Toolplatform**:
De gedeelde bedrijfsomgeving die **Makers** en **Gebruikers** ondersteunt bij het bouwen, delen, gebruiken en verbeteren van **Tools**. Deze werkterm legt niet vast waar een tool wordt gebouwd of uitgevoerd.

**Tooloverzicht**:
De gezamenlijke ingang waar collega's bewust voor gebruik gedeelde **Tools** kunnen vinden en begrijpen waarvoor ze dienen en hoe ze gebruikt kunnen worden. Een tool in ontwikkeling verschijnt hier niet automatisch.

**Archiveren**:
Een **Tool** uit het actieve **Tooloverzicht** halen met behoud van code, documentatie en geschiedenis. Dit blokkeert op zichzelf niet het uitvoeren van de tool door bestaande **Gebruikers**.

**Uitschakelen**:
De directe noodrem waarmee een beheerder een **Tool** of versie onmiddellijk ontoegankelijk maakt voor alle **Gebruikers** (bijvoorbeeld bij een beveiligingsincident of kritieke fout), met behoud van code en logboek. Onderscheiden van zacht **Archiveren**.

**Toolregister**:
Het automatisch bijgehouden, exporteerbare overzicht voor IT en compliance van alle gedeelde **Tools**, inclusief doel, **Toolverantwoordelijke** en vervanger, gebruikte externe domeinen of connectoren, persistente opslag, AI-/persoonsgegevenslabel en laatste status van de **Controlepoort**.

**Maker**:
Een werknemer die vanuit kennis van het werkprobleem een **Tool** bouwt of aanpast, bijvoorbeeld met hulp van een AI-coding-agent, om die met collega's te delen.

**Gebruiker**:
Een collega die een **Tool** gebruikt voor het werk, problemen meldt of een **Suggestie** doet. Dezelfde persoon kan voor een andere tool **Maker** zijn.

**Bijdragende maker**:
Een **Maker** die een bestaande **Tool** van een collega uitbreidt of aanpast. Een bijdrage betekent niet automatisch dat die persoon het onderhoud overneemt.

**Bedrijfsinrichting**:
De afspraken en koppelingen van een organisatie binnen het **Toolplatform**, zoals bedrijfslogin, toegangsbeleid, scanregels en een eventuele koppeling met eigen codeopslag.

**Controlepoort**:
Het geheel van automatische controles en beveiligingsscans waaraan een **Conceptversie** moet voldoen voordat een bevoegde **Maker** die kan **vrijgeven**.
_Avoid_: Pipeline, CI-check (als naam voor de hele poort)

**Toolverantwoordelijke**:
De persoon of het team dat aanspreekbaar is voor de continuïteit van een gedeelde **Tool** en zo nodig opvolging organiseert. Deze rol is niet hetzelfde als de **Maker** van iedere wijziging en houdt geen exclusief recht op vrijgave in.

**Toolrechten**:
De bevoegdheden die een persoon of team voor een specifieke **Tool** heeft, zoals gebruiken of bijdragen. Een **Maker** kan daardoor bij een andere tool alleen **Gebruiker** zijn.

**Conceptversie**:
Een versie van een **Tool** die een **Maker** of coding-agent aanlevert om via de **Controlepoort** te controleren en uit te proberen. Ze is nog niet **vrijgegeven** en staat niet in het **Tooloverzicht**. Kort: concept.
_Avoid_: Proefversie, staging, preview

**Vrijgeven**:
De bewuste handeling waarmee een bevoegde **Maker** een goedgekeurde **Conceptversie** van een **Tool** beschikbaar stelt aan **Gebruikers**. Een coding-agent geeft nooit zelf vrij.
_Avoid_: Publiceren, deployen (als naam voor deze handeling)

**Suggestie**:
Een verbetervoorstel of melding van een **Gebruiker** bij een gedeelde **Tool**, dat een **Maker** of **Bijdragende maker** kan oppakken voor een volgende versie.
_Avoid_: Ticket, feature request

**Signaal**:
Een melding bij een gedeelde **Tool** die wijst op aandacht voor onderhoud, zoals een gemeld probleem door een **Gebruiker**, een falende controle of een ontbrekende **Toolverantwoordelijke**.
_Avoid_: Alert, incident

**Offlinegebruik**:
Het gebruiken van een lokaal beschikbare **Tool** zonder internetverbinding. Een verbinding met apparatuur op het lokale netwerk kan daarbij wel beschikbaar zijn.

**Overdracht**:
Het overdragen van het onderhoud van een **Tool** aan een andere persoon of een ander team, inclusief de benodigde kennis en afspraken over verantwoordelijkheid.
