# Plugins

Ein Plugin bringt Agenten alles auf einmal mit, was sie für eine bestimmte Art von Arbeit brauchen: Skills, Werkzeuge, ein paar Zeilen Anweisungen, eigene Dateien und alles, was dafür installiert sein muss. Jeder Agent, den die App startet, bekommt die Plugins, die du aktivierst: Claude Code, Codex, Custom und alle anderen gleichermaßen.

Dieses Thema behandelt die Plugins, die mit der App geliefert werden, das Hinzufügen weiterer Plugins über einen Link, eine Datei oder einen Ordner, das Erstellen und Teilen eigener Plugins sowie die eigenen Plugins von Claude Code und Codex.

![Einstellungen → Plugins: deine Plugins und die, die mit der App geliefert werden](images/plugins.webp)

## Was ein Plugin ist

Ein Plugin ist ein Ordner, der Folgendes enthalten kann:

- **Skills**: schriftlich festgehaltene Methoden, die Agenten laden, wenn eine Aufgabe eine braucht. Sie gehören zur [Skill-Bibliothek](/guide/skills), solange das Plugin aktiviert ist.
- **Werkzeuge**: Toolserver (MCP-Server), die Agenten neue Fähigkeiten geben, etwa Text in Bildern zu lesen oder eine Datenbank abzufragen. Ein Server läuft auf diesem Computer oder ist ein Dienst unter einer Adresse.
- **Anweisungen**: ein paar Zeilen, die den eigenen Anweisungen jedes Agenten hinzugefügt werden, solange das Plugin aktiviert ist.
- **Eigene Dateien**: Daten, Vorlagen, Bilder oder Skripte, die seine Skills und Werkzeuge verwenden.
- **Benötigte Komponenten**: andere Plugins, Python- oder Node-Pakete, Programme auf diesem Computer, herunterzuladende Dateien und Keys aus deinem Tresor.

Plugins liegen im offenen Agent-Plugins-Format, das auch andere Tools (VS Code, Cursor, Codex, OpenHands …) lesen. Für Claude Code gemachte Plugins lassen sich hier ebenfalls hinzufügen: Ihre Skills und Werkzeuge stehen jedem Agenten zur Verfügung.

## Die Seite „Plugins“ öffnen

Gehe zu **Einstellungen → Agenten → Plugins** ([öffnen](/settings?s=plugins)). Öffne auf dem Smartphone die Einstellungen und tippe unter „Agenten“ auf **Plugins**.

![Das Menü „Hinzufügen“ auf der Seite „Plugins“: Plugin erstellen, Mit einem Agenten erstellen, Von einem Link, Aus einer ZIP-Datei und Aus einem Ordner](images/plugins-add.webp)

Oben findest du drei Tabs:

- **Alle Agenten**: die Plugins dieser App, für jeden Agenten.
- **Claude Code** und **Codex**: die eigenen Plugins des jeweiligen Agenten (siehe [Die eigenen Plugins von Claude Code und Codex](#claude-codes-and-codexs-own-plugins)).

Unter **Alle Agenten**:

- Ein Suchfeld und die Schaltfläche **Hinzufügen** neben dem Titel des Abschnitts, mit **Plugin erstellen**, **Mit einem Agenten erstellen**, **Von einem Link**, **Aus einer ZIP-Datei** und **Aus einem Ordner**.
- Während ein Plugin hinzugefügt oder eingerichtet wird, siehst du seine Schritte, während sie ablaufen.
- **Deine Plugins**: die, die du hinzugefügt hast, jeweils mit Schalter und einem **⋯**-Menü (**Details**, und **Ändern** für ein Plugin, das du erstellt hast oder aus einem Ordner verwendest).
  - Das (i) neben dem Titel sagt, dass diese mit jedem Agenten funktionieren.
  - Ein selbst erstelltes Plugin zeigt **Eigene**; eines, das du über einen Link, eine Datei oder den Ordner von jemand anderem hinzugefügt hast, zeigt **Von dir hinzugefügt**.
- **Mitgelieferte Plugins**: die eingebauten Plugins, die noch nicht hinzugefügt sind, jeweils mit **Hinzufügen**.

Jedes Plugin zeigt seinen Namen und seine Version, wofür es gedacht ist, was es mitbringt („1 Skill · 1 Toolserver“) und alles, was verhindert, dass es voll funktioniert: Die Einrichtung ist fehlgeschlagen, ein benötigtes Programm fehlt, ein Key ist nicht gespeichert. Klicke auf den Namen eines Plugins (oder auf **⋯ → Details**), um es zu öffnen.

Plugins findest du auch über das Suchfeld (Ctrl+K, ⌘K auf dem Mac): Sie erscheinen unter **Plugins**.

## Ein mitgeliefertes Plugin hinzufügen

1. Klicke unter **Mitgelieferte Plugins** in der Zeile des Plugins auf **Hinzufügen**, oder öffne es und klicke dort auf **Hinzufügen**.
2. Seine Schritte erscheinen oben auf der Seite: erst das Hinzufügen, dann die Einrichtung (seine Pakete und Downloads). Es ist aktiviert, sobald es bereit ist.

Ein Plugin, das andere Plugins braucht, bringt sie mit: Sie werden zuerst hinzugefügt, und die Seite des Plugins nennt sie, bevor du es hinzufügst.

## Die mitgelieferten Plugins

| Plugin | Was es macht | Was es braucht oder einrichtet |
| --- | --- | --- |
| **Audio und Video** | Konvertiert, schneidet, verbindet, komprimiert und untersucht Audio und Video, extrahiert den Ton, gleicht die Lautstärke eines Podcasts an, kürzt lange Pausen, schneidet eine Aufnahme anhand einer Liste der zu behaltenden Teile, erstellt Hochformat-Clips, GIFs und Vorschaubilder, fügt Untertitel hinzu und lädt Medien herunter, für die du die Rechte hast. | ffmpeg auf diesem Computer (die Seite des Plugins sagt, wie du es bekommst). Es installiert yt-dlp in einer eigenen Umgebung. |
| **E-Books** | Liest Details, Inhaltsverzeichnis und Text eines EPUB, erstellt aus einem Manuskript in Markdown oder HTML ein gültiges EPUB mit Cover und Inhaltsverzeichnis und prüft oder repariert eines, bevor es zu Kindle, Apple Books oder Kobo geht. | Es installiert die benötigten Python-Pakete in einer eigenen Umgebung. Mit EPUBCheck auf diesem Computer führt es auch die Prüfung aus, die die Stores verwenden, und mit pandoc verarbeitet es auch Word-Dateien. |
| **Game development** | Prüft, testet und baut lokale Spielprojekte. Exportiert Sprite-Sheets mit Aseprite und Karten mit Tiled. | Python ab Version 3.9. Zum Ausführen nativer Werkzeuge brauchst du Linux oder macOS und den Befehl für das jeweilige Werkzeug. |
| **Bibliotheksdokumentation** | Aktuelle Dokumentation und Codebeispiele für Programmierbibliotheken und Frameworks aus dem Dienst von Context7, damit Agenten Code für die Version schreiben, die du verwendest. | Es wird nichts installiert; die Anfragen gehen an Context7. |
| **Besprechungsaufnahmen** | Verwandelt die Aufnahme einer Besprechung, eines Anrufs oder eines Interviews in Notizen: eine Zusammenfassung, Entscheidungen, Aufgaben mit Verantwortlichen und Terminen, offene Fragen und eine Follow-up-E-Mail, jeweils mit dem Zeitpunkt, zu dem es gesagt wurde. | Es bringt **Sprache zu Text** mit. |
| **Python für Daten** | Ein eigenes Python mit pandas, NumPy, SciPy, Matplotlib, openpyxl und PyArrow, um Tabellen zu analysieren und Diagramme zu erstellen, ohne etwas in dein eigenes Python zu installieren. | Eine eigene Python-Umgebung. |
| **Sprache zu Text** | Wandelt Aufnahmen, Sprachnotizen und Videos mit Whisper auf diesem Computer in Text und Untertitel um, in etwa 100 Sprachen. | Es bringt **Audio und Video** mit; seine Modelle werden einmalig beim ersten Gebrauch heruntergeladen. Zur Grafikkarte siehe unten. |
| **SQLite-Datenbanken** | Werkzeuge, um in SQLite-Datenbanken hineinzusehen, sie sicher abzufragen, in einem Zug zu ändern und Daten aus und in CSV-Dateien zu übertragen. | Nur Python 3. |
| **Text aus Bildern** | Liest den Text in Bildern, Fotos von Dokumenten, Screenshots, Belegen und gescannten PDFs auf diesem Computer. | Zur Grafikkarte siehe unten. |

Das Plugin **Game development** ist standardmäßig eingeschaltet. Seine Skills stehen Agenten automatisch zur Verfügung. Hydor lädt die MCP-Werkzeuge des Plugins beim Start des Agenten, wenn du ihn bittest, ein Spiel zu entwickeln, oder wenn Hydor das aktuelle Projekt als Spielprojekt erkennt. Wenn du das Plugin unter **Plugins** ausschaltest oder entfernst, merkt sich Hydor deine Wahl. Ob du einen Editor oder einen kostenpflichtigen Dienst verbindest, entscheidest du separat.

**Sprache zu Text** und **Text aus Bildern** nutzen die Grafikkarte, wenn es eine gibt, sonst die CPU:

- **Sprache zu Text**: Bei einer NVIDIA-Grafikkarte fügt die Einrichtung die CUDA-Bibliotheken von NVIDIA hinzu (etwa 1,3 GB). Ein Mac transkribiert auf der CPU: Dieses Whisper unterstützt die Apple-GPU nicht.
- **Text aus Bildern**: Bei einer NVIDIA-Karte fügt die Einrichtung die GPU-Version von ONNX Runtime mit den CUDA-Bibliotheken von NVIDIA hinzu (etwa 2 GB), oder es nutzt die Karte eines Macs über Core ML.
- Beide laufen auch auf der CPU, wenn die Karte ausfällt, und nennen den Grund.

## Ein Plugin öffnen

Klicke auf ein Plugin. Sein Fenster zeigt:

![Das Fenster eines Plugins: woher es kommt, wofür es gedacht ist, was es Agenten bereitstellt und was es braucht](images/plugins-window.webp)

- woher es kommt (**Mit der App geliefert**, ein Link, eine Datei, **Hier erstellt** oder ein Ordner), seinen Autor, die Lizenz und die Website;
- seinen Schalter, sobald es hinzugefügt ist: **Für jeden Agenten aktiviert** oder **Aus**;
- wofür es gedacht ist;
- **Für Agenten bereitgestellte Inhalte**: seine Skills (mit der Angabe, wann jeder verwendet wird), seine Toolserver (was jeder ausführt oder wo er liegt) und seine Anweisungen; und welche Agenten es bekommen;
- **Benötigte Komponenten**, jeweils mit Häkchen oder Kreuz: andere Plugins, Python- und Node-Pakete, herunterzuladende Dateien, Programme auf diesem Computer (mit Hinweis, wie du ein fehlendes bekommst) und Keys (mit **Hinzufügen** für einen, der noch nicht gespeichert ist);
- seine eigenen Dateien, gegebenenfalls Probleme in seinem Ordner und **Informationen**: seine eigene Beschreibung;
- bei einem hinzugefügten Plugin seinen Ordner und seinen Datenordner.

Ein hinzugefügtes Plugin hat unten ein **⋯**-Menü:

- **Ändern**, für Plugins, die du erstellt hast oder aus einem Ordner verwendest.
- **Neueste Version herunterladen**, für eines von einem Link.
- **Erneut einrichten**.
- **In eine ZIP-Datei packen**.
- **Ordner anzeigen**, **Im Finder anzeigen**, **Im Datei-Explorer anzeigen** oder **Im Ordner anzeigen** (in der Desktop-App; siehe [Mit Dateien und Ordnern arbeiten](/guide/files-git#work-with-files-and-folders)).
- **Entfernen**.

## Was ein Plugin braucht, und seine Einrichtung

Wenn ein Plugin Pakete oder Downloads braucht, richtet das Hinzufügen sie in einem eigenen Datenordner ein, nie für den ganzen Computer:

- **Python-Pakete** kommen in eine eigene Python-Umgebung (mit uv erstellt, wenn dieser Computer es hat, sonst mit den eigenen Werkzeugen von Python). Auf einem Computer mit NVIDIA-GPU kann ein Plugin die Pakete hinzufügen, die es braucht, um dort zu laufen, etwa die CUDA-Bibliotheken von NVIDIA; schlägt deren Installation fehl, läuft es auf der CPU.
- **Node-Pakete** kommen in einen eigenen Ordner und werden installiert, ohne ihre Installationsskripte auszuführen.
- **Dateien** werden in seinen Datenordner heruntergeladen und anhand ihres Fingerabdrucks geprüft, wenn das Plugin einen angibt.

Agenten erfahren, wo sein Python, seine Pakete und seine Dateien liegen, und seine Toolserver finden sie zuerst. Die Werkzeuge eines Plugins erreichen Agenten erst, wenn seine Einrichtung abgeschlossen ist.

```mermaid
flowchart TD
  A[Du fügst das Plugin hinzu] --> B[Die Plugins, die es braucht, werden zuerst hinzugefügt]
  B --> C[Seine Pakete und Downloads werden in seinem eigenen Datenordner eingerichtet]
  C -- es hat geklappt --> D[Aktiviert: seine Skills und Werkzeuge erreichen Agenten]
  C -- es ist fehlgeschlagen --> E[Die Zeile sagt es, und das Fenster hat „Erneut versuchen“]
  E --> C
  D -- die App oder das Plugin ändert, was es braucht --> F[Erneut einrichten]
  F --> C
```

Wenn die Einrichtung fehlschlägt, sagt das die Zeile des Plugins. Sein Fenster zeigt den Grund mit **Erneut versuchen**, und **Konsolenausgabe anzeigen** zeigt die vollständige Ausgabe.

Wenn sich die Anforderungen eines Plugins ändern (durch ein Update der App oder des Plugins), wird es erneut eingerichtet: die eingebauten von selbst, die anderen, wenn du auf **Erneut einrichten** klickst.

Programme, die es braucht (etwa ffmpeg), werden nicht für dich installiert: Ein fehlendes wird mit dem Hinweis angezeigt, wie du es bekommst. Ein benötigter Key kommt aus deinem Tresor, über seinen Namen: Füge ihn unter [Apps → Verbundene Apps → Keys](/apps/connected?tab=keys) hinzu. Seine Toolserver bekommen den Key; Agenten sehen ihn nie.

## Ein Plugin ein- oder ausschalten

Verwende den Schalter in seiner Zeile oder in seinem Fenster. Ist es aus, bekommen Agenten ab ihrer nächsten Sitzung seine Skills, Werkzeuge und Anweisungen nicht mehr; es bleibt mit seiner Einrichtung hinzugefügt und kann wieder eingeschaltet werden.

- Wenn du ein Plugin ausschaltest, das andere brauchen, werden diese ebenfalls ausgeschaltet: Die App fragt vorher nach und nennt sie.
- Wenn du ein Plugin einschaltest, werden die Plugins eingeschaltet, die es braucht.

## Ein Plugin von einem Link, aus einer Datei oder aus einem Ordner hinzufügen

Plugins von anderswo kommen über das Menü **Hinzufügen** herein. Du siehst, was ein Plugin bereitstellt und braucht, bevor etwas installiert wird.

![Der Dialog „Plugin hinzufügen“ auf dem Tab „Von einem Link“, mit einem eingetippten Repository und dem Feld für einen Branch oder einen Ordner](images/plugins-link.webp)

1. Klicke auf **Hinzufügen**, dann auf **Von einem Link**, **Aus einer ZIP-Datei** oder **Aus einem Ordner**.
2. Gib es an:
   - **Von einem Link**: ein Git-Repository mit einem Plugin, als owner/repo (für GitHub) oder mit seiner Adresse, oder ein Link auf den Ordner des Plugins auf GitHub. Bei **Ein Branch oder ein Ordner im Repository…** gibst du einen Branch oder Tag und einen Ordner an.
   - **Aus einer ZIP-Datei**: ein Plugin, das in eine ZIP-Datei gepackt ist, hier oder anderswo. Wähle sie aus oder ziehe sie auf das Feld.
   - **Aus einem Ordner**: ein Ordner auf diesem Computer. Das Plugin wird dort verwendet, wo es liegt: Änderungen in seinem Ordner erreichen neue Sitzungen, was zu einem Plugin passt, das du gerade erstellst.
3. Klicke auf **Ansehen**. Du siehst, was das Plugin Agenten bereitstellt und was es braucht, welche eingebauten Plugins es mitbringt und welche es braucht, die die App nicht hat (dann kann es nicht hinzugefügt werden, bis du diese hinzufügst).
4. Klicke auf **Hinzufügen** (oder **Ersetzen**, wenn schon ein Plugin mit diesem Namen vorhanden ist; seine Daten bleiben erhalten).

Seine Schritte werden während der Einrichtung angezeigt. Ein Plugin mit dem Namen eines eingebauten kann nicht hinzugefügt werden: Benenne es in seiner plugin.json um.

## Ein eigenes Plugin erstellen

Ein eigenes Plugin erstellst du in der App, in ein paar Tabs, ohne Dateien von Hand zu schreiben.

![Der Editor eines hier erstellten Plugins auf dem Tab „Skills“: ein Skill und die Schaltflächen „Skill schreiben“ und „Einen deiner eigenen kopieren“](images/plugins-make.webp)

1. Klicke auf **Hinzufügen**, dann auf **Plugin erstellen**.
2. Gib ihm einen **Name** und sage, wofür es gedacht ist, und klicke auf **Erstellen**. Es wird hinzugefügt und aktiviert, und sein Editor öffnet sich.
3. Fülle seine Tabs aus und klicke dann auf **Speichern**:
   - **Über**: der Name, den die Leute sehen, seine Version (erhöhe sie, wenn du eine neue teilst), wofür es gedacht ist, seine Gruppe und sein Bild.
   - **Skills**: **Skill schreiben** (sein Name, die Gruppe, wann er zu verwenden ist, und seine Anweisungen) oder **Einen deiner eigenen kopieren** aus deinen Skills. Klicke auf einen Skill, um ihn zu ändern.
   - **Werkzeuge**: **Toolserver hinzufügen**, entweder **Ein lokales Programm** oder **Eine Adresse**.
     - **Ein lokales Programm**: das Programm, das gestartet werden soll, seine Argumente eines pro Zeile und seine Umgebung als Zeilen der Form NAME=Wert.
     - **Eine Adresse**: die Adresse eines MCP-Servers und Header.
     - Verwende `${PLUGIN_ROOT}` für den Ordner des Plugins und `${PLUGIN_DATA}` für seinen Datenordner: Die Argumente eines Servers werden zum Beispiel zu `${PLUGIN_ROOT}/files/server.py`.
   - **Voraussetzungen**: Python-Pakete, Node-Pakete, Programme, Keys, andere Plugins und herunterzuladende Dateien, eines pro Zeile.
   - **Dateien**: **Dateien hinzufügen** legt Dateien darin ab (jede bis zu 50 MB, zusammen 200 MB); der Papierkorb entfernt eine. Dateien werden sofort hinzugefügt und entfernt, ohne **Speichern**.
   - **Anweisungen**: ein paar Zeilen, die jeder Agent bekommt, solange das Plugin aktiviert ist.

Beim Speichern wird zuerst alles geprüft: Ein Skill muss sagen, wann er zu verwenden ist, das Programm eines Toolservers ist ein einzelnes Programm (keine Shell-Zeile) und so weiter; die App sagt, was zu korrigieren ist. Wenn sich seine Pakete geändert haben, wird es erneut eingerichtet.

Von dir erstellte Plugins werden im Datenordner der App gespeichert (plugins/mine). Um eines später zu ändern, öffne es und wähle in seinem **⋯**-Menü **Ändern**.

**Mit einem Agenten erstellen** öffnet eine neue Sitzung mit dem Anfang einer Anfrage („Hilf mir, ein Plugin für Hydor zu erstellen, das …“): Sag, was es tun soll, und der Agent schreibt es, prüft es und fügt es mit deinem Ja aus seinem Ordner hinzu.

## Ein Plugin teilen

- **Als Datei**: Öffne das Plugin und wähle dann **⋯ → In eine ZIP-Datei packen** (oder **In eine ZIP-Datei packen** in seinem Editor). Jeder kann es mit **Hinzufügen → Aus einer ZIP-Datei** hinzufügen. Die Einrichtung wird nicht mit eingepackt: Sie wird dort erneut durchgeführt, wo das Plugin hinzugefügt wird.
- **Als Link**: Lege den Ordner des Plugins in einem Git-Repository ab (zum Beispiel auf GitHub). Jeder kann es mit **Hinzufügen → Von einem Link** hinzufügen und erhält deine neuen Versionen mit **Neueste Version herunterladen**.
- **Auf deine anderen Computer**: Die Plugins, die du auswählst, werden auf einem anderen Computer aus [Einstellungen → Computer](/settings?s=machines) gleich gehalten. Ob jedes eingeschaltet ist und wie es eingerichtet ist, bleibt auf jedem Computer für sich (siehe [Skills, Plugins und Verbindungen abgleichen](/guide/devices#keep-skills-plugins-and-connections-in-step)).

Andere Tools, die das Format „Agent Plugins“ lesen, können dessen Skills und Tool-Server ebenfalls nutzen. Die Teile, die nur diese App liest (was es braucht, seine Anweisungen), liegen in seinem Teil `com.naget.agent`, den die anderen Tools überspringen.

## Ein Plugin aktualisieren oder entfernen

| Plugin aus | So wird es aktualisiert |
| --- | --- |
| Der App | Die eingebauten Plugins werden mit der App aktualisiert. |
| Einem Link | **⋯ → Neueste Version herunterladen** lädt es erneut herunter und richtet es neu ein, wenn sich seine Anforderungen geändert haben. |
| Einer ZIP-Datei | Füge die neuere Datei hinzu; sie ersetzt die alte. |
| Einem Ordner | Änderungen im Ordner erreichen neue Sitzungen von selbst. |

Zum Entfernen: **⋯ → Entfernen** und dann bestätigen.

- Plugins, die es brauchen, werden mit entfernt (die App nennt sie vorher).
- Seine Pakete und Downloads werden gelöscht.
- Ein Plugin, das du hier erstellt hast, wird mit seinem Ordner gelöscht: Packe es vorher in eine ZIP-Datei, um eine Kopie zu behalten.
- Ein Plugin, das aus einem Ordner von dir verwendet wird, bleibt in diesem Ordner.

## Welche Agenten ein Plugin bekommen

Jede Sitzung, die die App startet, bekommt die Plugins, die eingeschaltet und eingerichtet sind und deren benötigte Plugins ebenfalls eingeschaltet sind:

- ihre **Skills** über die Skill-Bibliothek, wie die anderen auch (siehe [Welche Agenten welche Skills erhalten](/guide/skills#which-agents-get-which-skills)). Ein Skill, dessen Name in der Bibliothek schon vorhanden ist, wird weggelassen: Im Fenster des Plugins steht, welchen Skill die Agenten stattdessen bekommen;
- ihre **Tool-Server** als MCP-Server, gestartet im Ordner des Plugins mit seinen eigenen Paketen;
- ihre **Anweisungen**, mit einer Zeile dazu, wo ihre Pakete und Dateien liegen.

Ein Plugin kann nur für bestimmte Agenten gelten; sein Fenster zeigt, für welche. Bereits laufende Sitzungen bekommen die Änderungen eines Plugins ab ihrem nächsten Start.

Eine [App](/guide/apps#what-an-app-needs-on-this-computer) kann ein Plugin brauchen: Sie läuft nur, solange dieses Plugin eingeschaltet ist, ihre Agenten bekommen die Skills und Tools des Plugins, und ihre Schritte können die Tools des Plugins aufrufen.

## Die eigenen Plugins von Claude Code und Codex

Claude Code und Codex haben eigene Plugins aus ihren Marktplätzen, die nur sie selbst nutzen. Jedes hat einen Tab auf der Seite „Plugins“:

- **Claude Code**:
  - **Installiert**: jedes mit seinem Schalter und **Deinstallieren**.
  - **Durchsuchen**: Durchsuche die Marktplätze, die am häufigsten installierten zuerst, und wähle **Installieren**.
  - **Marktplätze**: Füge einen per Eigentümer/Repo, einer Git-Adresse oder einem Ordner hinzu; entferne einen.
- **Codex**:
  - **Zu Codex hinzugefügt**: jedes mit **Entfernen**.
  - **Mehr finden**: Durchsuche die Marktplätze von Codex und wähle **Hinzufügen**.
  - **Marktplätze**: Füge einen hinzu, wähle **Aktualisieren** oder entferne einen.

Ihre Skills erscheinen auf der Seite „Skills“ unter den eigenen Skills des Agenten. Um ein Claude-Code-Plugin mit jedem Agenten zu nutzen, füge es mit **Hinzufügen → Von einem Link** zu den Plugins dieser App hinzu.

## Plugins und Sicherheit

Die Tool-Server eines Plugins führen Programme auf diesem Computer als du aus, und jeder Agent bekommt seine Anweisungen. Füge nur Plugins von Menschen hinzu, denen du vertraust.

Sieh dir an, was ein Plugin bietet und braucht, bevor du es hinzufügst: Die App zeigt es an, bevor etwas installiert wird. Die Plugins, die mit der App kommen, werden zusammen mit ihr erstellt und geprüft.

Keys gehören nie in ein Plugin: Ein Plugin nennt die Keys, die es braucht, und seine Server bekommen sie aus deinem Tresor, solange sie laufen.

## Einen Agenten fragen

- „Starte mit Game development die Hauptszene meines Godot-Projekts und sag mir, ob sie läuft.“
- „Welche Plugins habe ich, und was bietet jedes davon den Agenten?“
- „Füge das Plugin Speech to text hinzu und transkribiere ~/Recordings/standup.m4a.“
- „Schalte das Plugin Library docs aus.“
- „Erstelle ein Plugin mit den drei Schreib-Skills unseres Teams und packe es in eine ZIP-Datei.“
- „Füge das Plugin unter github.com/acme/agent-tools/tree/main/plugins/invoices hinzu.“
- „Warum sagt das Plugin Text from pictures, dass seine Einrichtung fehlgeschlagen ist?“
