# Hydor im Terminal

Der Befehl `hydor` erledigt im Terminal das, was du in den Seiten der App machst. Er nutzt dasselbe Hydor wie die App: Eine Sitzung, die du im Terminal startest, erscheint in der App, und eine Sitzung aus der App kannst du im Terminal fortführen.

Damit kannst du:

- mit einem Agenten sprechen und seine Arbeit live verfolgen.
- genehmigen, was er anfragt, und seine Fragen beantworten.
- eine einzelne Anfrage aus einem Skript ausführen und die Antwort zurückbekommen.
- alles verwalten, was die App speichert: deine Sitzungen, Projekte, Agenten, Memory, Skills, Plugins, Keys, Geplante Aufgaben, Nutzung und jede Einstellung.

Wo nur eine Seite etwas kann (eine Unterschrift zeichnen, die Editoren für Folien und Diagramme), gibt dir der Befehl die Adresse der Seite. Deine Shell vervollständigt sie beim Tippen.

![Der Befehl hydor: sein Willkommensfeld und das Menü, das sich beim Eingeben eines Schrägstrichs öffnet](images/terminal.webp)

## Den Befehl bekommen

- **Mit dem Installer installiert** (`./install.sh`): Der Installer verlinkt `hydor` nach `~/.local/bin`, wenn dieser Ordner in deinem PATH liegt, und sagt dir das.
  - Andernfalls sagt er dir, wo der Befehl liegt: `bin/hydor.mjs` im Ordner von Hydor. Du kannst ihn direkt ausführen oder dorthin verlinken, wo du deine Befehle ablegst.
- **Mit Docker**: Das Image enthält ihn. Mit `docker exec -it hydor hydor` sprichst du mit einem Agenten im Container.
- **Die Mac-App** legt ihn bei jedem Start selbst in deinen PATH.
  - Sie verlinkt `hydor` nach `~/.local/bin`, `~/bin`, `/usr/local/bin` oder `/opt/homebrew/bin` – in den ersten dieser Ordner, der in deinem PATH liegt und in den du schreiben darfst.
  - Gibt es keinen, nimmt sie `~/.local/bin` und fügt der Startdatei deiner Shell (`~/.zprofile` bei zsh) eine Zeile hinzu, die als von Hydor gekennzeichnet ist, damit dieser Ordner in deinem PATH liegt. Öffne danach ein neues Terminal-Fenster.
  - Der Befehl nutzt das App-eigene Node.js, und wenn die App geschlossen ist, öffnet `hydor` sie.
  - Vom Disk-Image aus oder bevor du die App in **Programme** verschoben hast, tut sie nichts.
  - Innerhalb der App sagen `hydor update`, `hydor service install` und `hydor serve` nur, dass die App das selbst erledigt.
- **Die Desktop-Apps für Linux und Windows** machen dasselbe bei jedem Start, ohne Passwort und ohne Rückfrage.
  - Unter **Linux** (AppImage oder .deb) ist der Befehl eine kleine Datei `hydor` in `~/.local/bin`, `~/bin` oder `/usr/local/bin` – im ersten dieser Ordner, der in deinem PATH liegt und in den du schreiben darfst.
    - Gibt es keinen, nimmt sie `~/.local/bin` und fügt der Startdatei deiner Shell eine Zeile hinzu, die als von Hydor gekennzeichnet ist.
    - Das `/usr/bin/hydor` der .deb öffnet das Fenster der App, deshalb muss der Befehl in deinem PATH davor stehen.
  - Unter **Windows** legt sie `hydor.cmd` in deinen WindowsApps-Ordner, den Windows ohnehin durchsucht; andernfalls nach `%LOCALAPPDATA%\Hydor\bin`, den sie deinem PATH hinzufügt. Öffne danach ein neues Terminal (Windows Terminal, PowerShell oder Eingabeaufforderung).
  - Wie beim Mac nutzt der Befehl das App-eigene Node.js, `hydor` öffnet die App, wenn sie geschlossen ist, und `hydor update`, `hydor service install` und `hydor serve` sagen nur, dass die App das selbst erledigt.
  - Liegt bereits ein anderes `hydor` in deinem PATH (der Link, den der Installer zu einer Kopie aus Git anlegt), lässt die App alles unverändert. Von einer Kopie von Hydor auf einem anderen Computer aus kannst du trotzdem dessen Hydor nutzen: siehe [Das Hydor eines anderen Computers nutzen](#use-another-computers-hydor).

### Hilfe

- `hydor help` listet alles auf, was er kann, in Gruppen mit je einer Zeile pro Befehl.
- `hydor help <command>` zeigt die Verwendung eines Befehls, seine Optionen und Beispiele, und `hydor help <command> <verb>` die eines Verbs.
- `hydor help options` listet alle Optionen auf.
- Die Wartungsbefehle funktionieren unter demselben Namen: `hydor service status`, `hydor setup-token`, `hydor update` und die übrigen (`node dist/server/cli.js …` funktioniert weiterhin).
- Vertippst du dich bei einem Befehl, einer Option oder einem Verb, fragt er „Meintest du …?“. Fehler erscheinen in Rot.

Eine Nachricht, die mit dem Namen eines Befehls beginnt, setzt du in Anführungszeichen (`hydor "find the bug in login"`) oder hinter `hydor chat`, damit sie nicht für den Befehl gehalten wird.

### Hydor starten

Du musst Hydor nicht zuerst starten. Antwortet auf diesem Computer nichts, startet der Befehl es im Hintergrund, sagt **Starting Hydor…** und lässt es am Ende weiterlaufen, damit deine Sitzungen weitergehen.

```mermaid
flowchart TD
  A[Du führst hydor aus] --> B{Antwortet ein Hydor auf diesem Computer?}
  B -->|Ja| C[Der Befehl nutzt es]
  B -->|Nein| D{Ist die Desktop-App installiert?}
  D -->|Ja| E[Die geschlossene App wird geöffnet]
  D -->|Nein| F[Hydor startet im Hintergrund]
  E --> C
  F --> C
```

`hydor status` sagt dir, welches Hydor er nutzt, seine Version, ob es als Dienst läuft und was gerade arbeitet. Auf einem Computer mit der Desktop-App wird stattdessen eine geschlossene App geöffnet: Der Befehl startet keinen eigenen Server.

## Tab-Vervollständigung in deiner Shell

Aktiviere sie einmalig:

```bash
hydor completion install
```

Sie wird für die Shell eingerichtet, die du nutzt (bash, zsh oder fish):

- Sie schreibt das Skript dorthin, wo die Shell danach sucht.
- Bei zsh und bei bash ohne bash-completion fügt sie deiner `.zshrc` oder `.bashrc` eine Zeile hinzu.
- Öffne danach ein neues Terminal. Wiederholtes Ausführen ändert nichts doppelt.
- `hydor completion bash` (oder `zsh`, `fish`) gibt stattdessen das Skript aus, damit du es ablegen kannst, wo du willst: `source <(hydor completion bash)`.

Dann vervollständigt die Tab-Taste, was du tippst: die Befehle, ihre Verben und Optionen und das, was sie annehmen. Die Tab-Vervollständigung funktioniert auch mit dem Bash von macOS. Führe nach einem Update erneut `hydor completion install` aus, um ein installiertes Skript zu aktualisieren.

- Nach `hydor show ` oder `hydor send ` listet sie die Keys deiner Sitzungen auf, jeweils mit ihrem Titel.
- Nach `--model` listet sie die Modelle, nach `--as` deine Agenten, nach `--cwd` Ordner.
- Auf dieselbe Weise vervollständigt sie Projekte, Skills, Plugins, Einstellungen, Themen der Anleitung und mehr, so wie sie in diesem Hydor vorhanden sind.

Antwortet Hydor nicht schnell, bietet die Vervollständigung an, was sie ohne es kann, und hält deine Shell nie auf.

## Mit einem Agenten sprechen

Führe in einem Ordner `hydor` aus, oder `hydor` gefolgt von deiner Nachricht (`hydor fix the failing test`). Die erste Nachricht startet eine Sitzung in diesem Ordner.

![Eine Unterhaltung, von hydor show im Terminal ausgegeben: deine Nachricht nach einem ›, die Arbeit in einer Zeile zusammengefasst, die Antwort des Agenten und das Ende des Durchlaufs](images/terminal-chat.webp)

Der Chat öffnet sich mit einem Begrüßungsfeld, einem Kasten mit **HYDΩR** und seiner Version im oberen Rand. Darin steht je eine Zeile für:

- Den Ordner „auf“ seinem Git-Branch (wenn Git keinen Branch nennen kann, wird keiner angezeigt).
- Das Programm, das dir antwortet (**Claude Code**, **Codex** oder **Custom**), das Modell (**Automatisch**, wenn das Modell nach der Aufgabe gewählt wird, bei einem Hydor mit Leistungsstufen) und den Berechtigungsmodus, getrennt durch ein ·. Der Modus erscheint rot, wenn der Agent ohne Nachfrage handelt, und in der Akzentfarbe für Plan.
- Eine Zeile mit Hinweisen: `/ commands · @ files · ! shell · ↑ history · Ctrl+R search · /help`.

Der Kasten hat immer dieselbe Breite, egal wie der Ordner heißt.

Was du siehst, bleibt im eigenen Verlauf des Terminals. So kannst du zurückscrollen und daraus kopieren, auch über SSH und in tmux:

- **Deine Nachrichten**, nach einem `›`.
- **Der Text des Agenten** Stück für Stück, mit Überschriften, Listen, Zitaten, Tabellen, Links (die Adresse steht hinter den Worten) und Code (nie neu umbrochen, damit das Kopierte läuft).
- **Jeder Schritt** in einer Zeile: was gelesen, durchsucht, bearbeitet (mit den hinzugefügten und entfernten Zeilen) und ausgeführt wurde (mit der benötigten Zeit und bei einem Fehler mit dem Exit-Code, darunter die erste Zeile der Fehlermeldung).
- **Gedanken** als eine blasse Zeile, etwa „Thought for 8 s“. Starte mit `--thinking`, um sie vollständig zu sehen, und mit `-v`, um die ersten Zeilen der Ausgabe jedes Schritts zu sehen.
- **Subagenten**: „Subagent started“, wenn der Agent einen Teil seiner Arbeit an einen [Hydor-Subagenten](/guide/research#let-an-agent-hand-work-to-subagents) übergibt, und „Subagent finished“ (oder „Subagent failed“), wenn dessen Antwort zurückkommt.
  - „Subagent carries on after a usage limit“ und „Subagent runs again on Best“ (seine Antwort fiel zu knapp aus) bedeuten, dass seine Antwort später kommt.
  - Claude Code kann auch eigene Subagenten im Hintergrund ausführen und seinen Durchlauf beenden, während sie arbeiten: Die untersten Zeilen zeigen, welche im Hintergrund arbeiten, „Finished in the background“ erscheint, sobald einer fertig ist, und der Agent macht von selbst weiter.
  - Ein Befehl, den er im Hintergrund laufen lässt, etwa ein Dev-Server, hält nichts auf.
  - `/subagents` listet alle auf, mit dem, was jeder gerade tut (und was ein Subagent gekostet hat).
- **Das Ende jedes Durchlaufs**: wie lange er gedauert hat, was er gekostet hat, das Modell und wie viele Subagenten gearbeitet haben („1 subagent“, „3 subagents“).

Unten ändern sich ein paar Zeilen, während der Agent arbeitet: der Text, der noch geschrieben wird, der laufende Schritt, die arbeitenden Subagenten, ein farbiger Spinner mit der bisherigen Zeit (über „Working“ läuft ein Schimmer) und deine Eingabezeile. Drücke Esc oder Strg+C, um den Durchlauf zu stoppen.

### Die Eingabezeile

Deine Eingabe steht zwischen zwei dünnen Linien, darunter eine Statuszeile: der Ordner auf seinem Branch, das Modell und der Modus sowie die bisherigen Kosten, rechts `/help`.

- **Ein grauer Vorschlag** aus deinen früheren Nachrichten erscheint hinter dem, was du tippst. **→** übernimmt ihn, **Alt+→** ein Wort davon. Unter **Einstellungen → App → Allgemein → Terminalvorschläge** schaltest du ihn aus und ein ([Einstellungen](/settings?s=general&find=Terminal%20suggestions)).
- **Strg+R** durchsucht deine früheren Nachrichten: Tippe einige ihrer Wörter, wechsle mit **↑** und **↓** zu einem Treffer, und mit der **Eingabetaste** landet er in der Zeile, ohne gesendet zu werden, sodass du ihn zuerst ändern kannst. **Esc** bricht ab.
- Eine Nachricht kann mehrere Zeilen haben, und Eingefügtes kommt als Ganzes an.

### Das Vervollständigungsmenü

Beim Tippen öffnet sich unter der Zeile ein Menü, das jeder Taste folgt:

| Eingabe | Das Menü listet |
| --- | --- |
| `/` | Die Befehle, jeweils mit ihrer Wirkung: zuerst die des Chats, dann die des Programms (zum Beispiel die Befehle und Skills von Claude Code). |
| `/model `, `/mode `, `/effort `, `/agent `, `/subagents `, `/open ` | Die Werte dieses Befehls: die Modelle, Modi, Aufwandsstufen, deine Agenten, die Subagenten, wo geöffnet wird. |
| `@` und ein paar Buchstaben | Die Dateien im Ordner der Sitzung, locker gefunden: `@clits` findet `src/cli.ts`. Mit `/` am Ende durchsuchst du diesen Ordner. |

- **↑** und **↓** bewegen, **Tab** vervollständigt die markierte Zeile, und die **Eingabetaste** vervollständigt sie und führt sie aus (ein Befehl, der einen Wert braucht, öffnet stattdessen die Werte dieses Befehls).
- **Esc** schließt das Menü.
- Die Suche ist locker, und die Buchstaben eines Befehls müssen nicht nebeneinander stehen: `mdl` findet `/model`.

### Auswahllisten

`/sessions`, `/resume`, `/model`, `/effort`, `/mode` und `/agent` öffnen ohne Wert eine Auswahlliste: eine Liste mit einer markierten Zeile.

- **↑** und **↓** bewegen, Tippen grenzt die Liste ein, die **Eingabetaste** wählt aus, **Esc** verlässt die Liste.
- Eine Ziffer wählt weiterhin aus, wenn die Liste höchstens neun Zeilen hat.
- `hydor resume` ohne Key öffnet dieselbe Auswahlliste deiner Sitzungen.

### Shell-Befehle mit `!`

Beginne eine Zeile mit `!`, und der Rest wird als Shell-Befehl im Ordner der Sitzung ausgeführt: `!git status`, `!npm test`.

- Der Chat übergibt das Terminal, solange der Befehl läuft, sodass auch interaktive Programme funktionieren (`!vim notes.md`, `!htop`), und übernimmt es wieder, wenn er endet.
- Der Prompt wird gelb, solange die Zeile mit `!` beginnt.
- Der Agent sieht weder den Befehl noch seine Ausgabe; wenn du ihm etwas zeigen willst, sag es in einer Nachricht.
- Das funktioniert nur mit dem Hydor dieses Computers.

### Antworten, wenn der Agent etwas fragt

Wenn der Agent deine Genehmigung braucht, erscheint die Anfrage mit dem, worum es geht (der Befehl, die Änderung an einer Datei, der Plan), und darunter seine Auswahlmöglichkeiten:

- Drücke **y** für die erste Möglichkeit, die es erlaubt, **n**, um es abzulehnen, oder die **Zahl** einer beliebigen Möglichkeit (etwa „Always allow“).
- Um es abzulehnen und dem Agenten zu sagen, was er stattdessen tun soll, tippe das und drücke die Eingabetaste.

Eine Frage zeigt ihre Möglichkeiten nummeriert:

- Drücke eine Zahl, um eine auszuwählen (bei einer Frage mit Mehrfachauswahl mehrere, dann die Eingabetaste), oder tippe eine eigene Antwort und drücke die Eingabetaste. Esc überspringt die Frage.
- Ein Formular fragt seine Felder nacheinander ab: Tippe jede Antwort und drücke die Eingabetaste, oder drücke die Eingabetaste, um zu behalten, was angezeigt wird.
- Eine Datei wird über ihren Pfad auf diesem Computer angegeben.

Manche Anfragen brauchen die App: etwa eine zu einer Signatur oder zu einem Key für eine deiner Apps. Das Terminal sagt das und nennt die Adresse der Sitzung in der App.

### Wenn der Browser des Agenten auf dich wartet

Worauf der Browser eines Agenten wartet, erscheint als Karte im Chat, nach einer eventuell davor liegenden Genehmigung, in den Worten der App (siehe [Der Browser der Agenten](/guide/web#the-browser-agents-use)):

- „Needs you in the browser: …“, für eine Anmeldung, eine Prüfung oder alles, bei dem sich der Agent unsicher ist, mit der Adresse der Seite darunter.
- „Stopped before paying or ordering: …. That is yours to do“.
- „Wants to open localhost:3000, on this machine or its network“.
- „Wants to press “Send” on mail.example.com“, für eine Schaltfläche, die auf einer Website, bei der der Browser angemeldet ist, sendet, veröffentlicht, löscht oder überweist (siehe [Schaltflächen, die senden, veröffentlichen oder löschen](/guide/web#buttons-that-send-post-or-delete)); die Karte ergänzt, dass er sie nur drückt, wenn du es erlaubst.
- Eine Pop-up-Frage einer Seite: Die Website meldet sich (oder fragt, ob man die Seite verlassen will), mit ihrer Nachricht.

Die Karte zeigt ihre Tasten, und ein Tastendruck beantwortet sie:

| Die Karte ist für | Drücke |
| --- | --- |
| Eine Adresse oder eine Schaltfläche | **y** erlaubt sie (eine Adresse für diese Sitzung), **n** nicht. |
| Eine Anmeldung, eine Prüfung oder eine Zahlung, die nur du auf der Seite erledigen kannst | **o** öffnet die Seite der Sitzung in der App in deinem Browser, damit du dort übernehmen kannst. **d** sagt, dass du fertig bist, **n**, dass du es nicht kannst (oder bei einer Zahlung: nicht jetzt). |
| Eine Pop-up-Frage | **y** ist OK (Verlassen bei „Leave this page?“), **n** ist Abbrechen (Bleiben). Ein Hinweis hat nur OK. Bei einer Texteingabe tippe deine Antwort und drücke die Eingabetaste, oder drücke **y**, um zu behalten, was angezeigt wird, oder **n**, um abzubrechen. |

Das Terminal kann die Seite selbst nicht anzeigen, also übernimm mit **o**. Sobald sie beantwortet ist, schrumpft die Karte auf eine Zeile: „Done in the browser“, „Skipped“, „Allowed“ oder „Not allowed“.

### Während der Agent arbeitet

Deine Eingabezeile bleibt dir. Was die Eingabetaste mit einer Nachricht macht, die du sendest, während der Agent arbeitet, legt **Senden, während ein Agent arbeitet** unter [Einstellungen → App → Allgemein](/settings?s=general&find=Sending%20while%20an%20agent%20works) fest:

- **In laufenden Durchlauf senden** (die Voreinstellung, wie in der App) schiebt sie in den laufenden Durchlauf.
- **Auf Ende warten** stellt sie in die Warteschlange, damit sie losgeht, wenn der Durchlauf endet (sie erscheint als **In der Warteschlange**).

Was auch eingestellt ist, zwei Befehle entscheiden für eine einzelne Nachricht:

- `/queue <message>` wartet immer, bis der Durchlauf endet.
- `/now <message>` kommt immer in den laufenden Durchlauf.

Die beiden Geräteeinstellungen, **Senden, während ein Agent arbeitet** und **Terminalvorschläge**, gehören dem Chat selbst: Stelle sie hier ein, mit `hydor settings set general.sending-while-an-agent-works wait`, oder bitte den Agenten, eine zu ändern (siehe [Einstellungen](#settings)), und der Chat folgt sofort.

### Keys

- Die **Eingabetaste** sendet. **Alt+Eingabetaste**, **Strg+J** oder ein `\` am Zeilenende vor der Eingabetaste fügt eine Zeile hinzu. Eingefügtes kommt als Ganzes an, mit seinen Zeilenumbrüchen.
- **↑** und **↓** gehen durch deine früheren Nachrichten (die letzten 500 werden behalten); in einer Nachricht mit mehreren Zeilen bewegen sie sich zuerst zwischen deren Zeilen. Bei geöffnetem Menü bewegen sie sich darin.
- **←**, **→**, **Startseite**, **Ende**, **Strg+A** und **Strg+E** bewegen; **Alt+←** und **Alt+→** bewegen wortweise.
- **Strg+W** löscht das Wort vor dem Cursor, **Strg+U** und **Strg+K** den Rest der Zeile davor und danach.
- **Tab** öffnet das Menü und übernimmt die markierte Zeile. **Strg+R** durchsucht frühere Nachrichten.
- **Esc** schließt das Menü oder stoppt den Durchlauf.
- **Strg+C** stoppt den Durchlauf, wenn einer läuft, leert die Zeile, wenn Text darin steht, und beendet sonst bei zweimaligem Drücken.
- **Strg+D** in einer leeren Zeile beendet. **Strg+L** leert den Bildschirm. **Strg+Z** hält den Chat an (`fg` holt ihn zurück).

`/keys` listet sie im Chat auf. Wenn du den Chat verlässt, läuft die Sitzung weiter: Das Terminal sagt dir, wie du zu ihr zurückkommst.

### Befehle

Gib sie in der Eingabezeile ein (`/` listet sie auf):

| Befehl | Was er macht |
| --- | --- |
| `/help` | Die Befehle, die Tasten und ein paar weitere Dinge (`@`, `!`), in Abschnitten: **Befehle**, **Keys**, **Auch**. |
| `/keys` | Nur die Tasten. |
| `/new` (und eine Nachricht) | Eine neue Sitzung im selben Ordner. |
| `/sessions` (oder `/resume`) | Eine andere Sitzung zum Weitermachen auswählen. |
| `/model`, `/effort`, `/mode` | Das Modell ändern, wie gründlich es nachdenkt und was es ohne Nachfrage tun darf. Ohne Namen öffnet jeder eine Auswahlliste. |
| `/agent` | Ab der nächsten Nachricht als einer [deiner Agenten](/guide/agents) arbeiten. |
| `/subagents` | Die Subagenten, auch die im Hintergrund, mit dem, was jeder gerade tut (und was ein Subagent gekostet hat); `/subagents 2` zeigt die Unterhaltung des zweiten Subagenten. |
| `/tiers`, `/usage`, `/cost` | Welches Modell jede Leistungsstufe bedeutet, die Nutzung und Limits deiner Tarife und was diese Sitzung und ihre Subagenten gekostet haben. |
| `/copy`, `/clear` | Die letzte Antwort des Agenten in die Zwischenablage kopieren (auch über SSH und in tmux) und den Bildschirm leeren. |
| `/queue`, `/now` | Eine Nachricht senden, damit sie wartet oder einsteigt, je nachdem, was eingestellt ist ([Während der Agent arbeitet](#while-it-works)). |
| `/stop` | Den Durchlauf und die Subagenten im Hintergrund stoppen. |
| `/rename`, `/open`, `/quit` | Die Sitzung umbenennen, ihre Adresse in der App zeigen, beenden. |
| `/hydor <command>` | Einen beliebigen Befehl der nächsten Abschnitte im Chat ausführen ([Im Chat](#inside-the-chat)). |

Jeder andere `/command` geht unverändert an den Agenten, für die eigenen Befehle und Skills des Programms.

Die Farben sind True Color, wo das Terminal sie hat. `NO_COLOR` und `--no-color` schalten sie aus, und eine Pipe tut das auch.

## Eine Sitzung fortsetzen

- `hydor -c` setzt die letzte Sitzung des Ordners fort, in dem du dich befindest.
- `hydor resume` öffnet eine Auswahlliste deiner letzten Sitzungen; `hydor resume 6f1e2a3b` setzt genau diese fort.

![Die Auswahlliste, die hydor resume öffnet: eine nummerierte Liste deiner letzten Sitzungen, jeweils mit ihrem Ordner, und eine Zeile zum Eintippen, um die Liste einzugrenzen](images/terminal-resume.webp)

Zuerst werden die letzten Durchläufe gezeigt, jeweils mit ihrer Arbeit in einer Zeile zusammengefasst („Ran 3 commands, read 4 files“); `hydor show` gibt alles aus.

## Wählen, wie eine Sitzung startet

Diese gehören zu `hydor`, `hydor run` und `hydor resume`:

| Option | Was sie festlegt |
| --- | --- |
| `--agent claude`, `codex`, `custom` oder der Name eines [anderen Agentenprogramms](/guide/agents-models) | Welches Programm antwortet. |
| `--model` | Der Name eines Modells oder `auto` für Automatisch. |
| `--effort` | Wie gründlich das Modell nachdenkt. |
| `--mode ask`, `edits`, `plan` oder `full` | Was der Agent ohne Nachfrage tun darf (oder der eigene Name des Programms für einen Modus). |
| `--as Researcher` | Als einer [deiner Agenten](/guide/agents) starten. |
| `--cwd` | Ein Ordner; der Ordner, in dem du dich befindest, wenn du es weglässt. |
| `--worktree` | Ein eigener Branch und Ordner. |
| `--cap 2` | Höchstens 2 $ ausgeben. |
| `--no-memory`, `--title` | Ohne Memory starten; der Sitzung einen Titel geben. |

Was du weglässt, kommt von dem, was die Startseite der App zuletzt gewählt hat, danach von den Voreinstellungen der App.

## Eine Anfrage aus einem Skript

`hydor run "…"` (oder `hydor -p "…"`) startet eine Sitzung mit deiner Nachricht, verfolgt sie, bis die Arbeit erledigt ist, gibt die letzte Antwort des Agents aus und beendet sich. Ohne weiteren Text liest der Befehl die Nachricht aus der Eingabe, die per Pipe übergeben wird: `git diff | hydor run "review this change"`.

Erledigt heißt:

- Die Runde ist beendet.
- Kein Subagent arbeitet noch oder schuldet noch eine Antwort (auch die eigenen Subagents von Claude Code im Hintergrund, die des Agents oder eines Subagents).
- Nichts wartet in der Warteschlange.

Ein Agent, der seine Runde beendet, um auf seine Subagents zu warten, wird durch deren Antworten oder deren Ende geweckt, und der Lauf wartet auch auf diese Runde. Ein Befehl, der im Hintergrund weiterläuft, etwa ein Dev-Server, hält den Lauf nicht auf. Bei `--timeout` oder Ctrl+C werden die Subagents im Hintergrund zusammen mit der Runde gestoppt.

Wenn ein Agent in einer Hydor-Sitzung `hydor run` ausführt, wird die neue Sitzung zum Hydor-Subagent dieser Sitzung:

- Sie erscheint in der Seitenleiste darunter und wird zusammen mit ihr archiviert und gelöscht.
- Sie arbeitet mit deren Berechtigungen und innerhalb deren Ausgabenlimits.
- Ihre erste Antwort ist die, die der Befehl ausgibt, deshalb bekommt der Agent sie nicht noch ein zweites Mal als Nachricht.

```mermaid
flowchart TD
  A[hydor run mit deiner Nachricht] --> B[Die Sitzung startet und der Befehl verfolgt sie]
  B --> C{Was beendet sie?}
  C -->|Die Arbeit ist erledigt| D[Exit 0 und die letzte Antwort wird ausgegeben]
  C -->|Eine Genehmigung oder eine Frage| E[Exit 3 und die Sitzung wartet auf dich]
  C -->|Ein Fehler oder ein Nutzungslimit| F[Exit 1]
  C -->|Mehr als --timeout| G[Exit 124]
  C -->|Ctrl+C| H[Die Runde wird zuerst gestoppt, dann Exit 130]
```

- In einem Terminal sagen kurze Zeilen am Rand, was gerade passiert (jeder Schritt, Subagents, die starten und enden); mit `-q` schaltest du sie aus.
- Niemand ist da, um zu antworten. Deshalb stoppt der Lauf bei einer Genehmigung oder einer Frage, nennt, was gefragt wurde, und die Sitzung wartet in der App oder mit `hydor resume` auf dich.
- Dasselbe passiert, wenn der Browser des Agents auf etwas wartet (eine Anmeldung, eine Zahlung, eine Adresse oder eine Schaltfläche, die erlaubt werden soll, eine Frage in einem Pop-up). Der Lauf sagt es: „Der Browser des Agents: Möchte auf mail.example.com „Delete“ drücken“.
- Mit `--mode full` (oder `-y`) fragt der Agent nichts.
- `--timeout 300` stoppt die Runde nach 300 Sekunden.
- `--json` gibt am Ende ein Objekt aus: `key`, `url`, `status`, `reply`, `model`, `costUsd` (einschließlich der Subagents), `tokens`, `durationMs`, `turns`, `children` und `error`, wenn es fehlgeschlagen ist. Jedes Child ist ein Hydor-Subagent mit seinem `title`, `label`, `tier`, `costUsd` und `status`.
- `--stream-json` gibt für jede Änderung sofort eine Zeile aus (`item`, `live`, `note`) und danach als letzte Zeile dieses Objekt.

Der Befehl endet mit einem Exit-Code, den ein Skript prüfen kann:

| Code | Was passiert ist |
| --- | --- |
| 0 | Erledigt |
| 1 | Die Sitzung ist fehlgeschlagen (ein Fehler oder das Nutzungslimit des Tarifs, das genannt wird) oder Hydor hat die Anfrage abgelehnt |
| 2 | Der Befehl wurde falsch verwendet |
| 3 | Er braucht eine Antwort von dir |
| 124 | Es hat länger als `--timeout` gedauert |
| 130 | Du hast Ctrl+C gedrückt (die Runde wurde zuerst gestoppt) |

## Alles, was die App kann, im Terminal

Jeder Teil der App hat einen eigenen Befehl, mit Verben für das, was seine Seite tut. Lässt du das Verb weg, listet er auf: `hydor projects` ist `hydor projects list`. `hydor help` zeigt sie wie unten gruppiert, und Tab vervollständigt die Verben, die Optionen und die Dinge, die sie annehmen.

So funktionieren alle:

| | |
| --- | --- |
| **Dinge benennen** | Überall, wo ein Befehl eines von etwas annimmt (eine Sitzung, ein Projekt, einen Agenten, einen Skill …), gib seine ID oder deren Anfang an, oder seinen Namen oder Titel (Groß- und Kleinschreibung egal, wenn nur einer passt). Bei zwei oder mehr Treffern listet er bis zu fünf auf. In einem Terminal kannst du den Namen weglassen, dann bietet der Befehl eine Liste zur Auswahl an. |
| **Dinge ändern** | Die Felder sind Optionen (`--description`, `--name`). Ein langer Text kommt aus `--file <path>`, aus dem, was du mit `-` hineinleitest, oder, in einem Terminal ohne beides, aus deinem Editor (`$VISUAL`, `$EDITOR`), der mit dem aktuellen Text geöffnet wird: Speicherst du ihn unverändert, ändert sich nichts. |
| **Dinge entfernen** | Er fragt `Remove “name”? [y/N]`. `-y` (oder `--yes`) antwortet mit Ja. Ohne Terminal und ohne `-y` verweigert er, statt zu raten. |
| **`--json`** | Gibt aus, was die API der App liefert, so wie sie es geliefert hat, für Skripte. |
| **Exit-Codes** | 0, wenn es erledigt ist, 1, wenn Hydor es abgelehnt hat oder es fehlgeschlagen ist (es sagt, warum), 2, wenn der Befehl falsch benutzt wurde (es sagt, was du eingeben sollst). |
| **Hydor auf einem anderen Computer** | Jeder Befehl funktioniert mit `--server` und `--token`. |
| **Nur eine Seite kann es** | Der Befehl sagt das und nennt die Adresse der Seite. `hydor open … --browser` öffnet sie. |

### Sitzungen

| Befehl | Was er tut |
| --- | --- |
| `hydor sessions` | Deine letzten Sitzungen, jede mit einer Markierung: ● arbeitet, ● braucht dich, ✓ fertig, ✗ Fehler. Seine Verben tun, was das Menü einer Sitzung tut (unten). |
| `hydor inbox` | Was auf dich wartet (Genehmigungen, Fragen, ein Key, den ein Agent angefordert hat, ein Skill zur Prüfung): `list` und `show` für einen Eintrag, mit dem Ort, an dem du ihn beantwortest. |
| `hydor outbox` | Aufrufe, die auf dein OK warten (die Tools eines verbundenen Kontos mit „Zuerst fragen“): `list`, `show` für einen Aufruf mit seiner Eingabe, `send` (unverändert oder mit `--set NAME=value`, um ein Feld zu ändern) und `drop`. |
| `hydor away` | Was seit deinem letzten Besuch passiert ist, so wie es **Während du weg warst** auf der Startseite zeigt: was auf dich wartet, Sitzungen, die fertig wurden oder fehlgeschlagen sind, was von selbst lief, mit seinen Kosten, und was heute als Nächstes läuft. `hydor away seen` markiert alles als gesehen. |

![Die Liste, die hydor sessions ausgibt: jede Sitzung mit Key, Titel, Programm und Modell, Ordner und Alter](images/terminal-sessions.webp)

`hydor show 6f1e2a3b` ist dasselbe wie `hydor sessions show 6f1e2a3b`, und so sind es auch `send` und `stop`: Die kurzen bleiben erhalten.

Die Verben von `hydor sessions`:

| Verb | Was es tut |
| --- | --- |
| `search` | Findet Sitzungen anhand ihrer Wörter. |
| `rename` | Gibt einer Sitzung einen neuen Titel. |
| `archive`, `unarchive` | Legen eine Sitzung weg und holen sie zurück. Die Hydor-Subagent-Sitzungen einer Sitzung gehen mit ihr und kommen mit ihr zurück. |
| `pin`, `unpin` | Heften eine Sitzung oben an die Seitenleiste an oder nehmen sie wieder ab. |
| `read`, `snooze` | Markieren eine Sitzung als gelesen oder stellen sie zurück. |
| `move` | Verschiebt sie in ein Projekt (`hydor sessions move 6f1e thesis`) oder auf `none`. Nur ihr Projekt ändert sich: Sie arbeitet weiter in ihrem Ordner und verlässt ihren Ordner in der Seitenleiste, und ihre Subagent-Sitzungen ziehen mit um. |
| `fork` | Verzweigt eine Sitzung in eine neue. |
| `goal` | Zeigt das Ziel einer Sitzung an oder steuert es (die Flags stehen unten). |
| `share` | Ein schreibgeschützter Link. |
| `changes` | Die Dateien, die sie geändert hat. |
| `commands` | Die Befehle, die sie ausgeführt hat. |
| `queue` | Die wartenden Nachrichten, sowie `queue clear` und `queue remove`. |
| `show`, `send`, `stop` | Die Unterhaltung ausgeben, eine Nachricht senden, die Runde stoppen. |
| `export` | Die Unterhaltung als Markdown-Datei, `-o -` zum Ausgeben, oder `--library` als Dokument im Projekt der Sitzung. |
| `delete` | Er fragt zuerst und nennt die Subagent-Sitzungen, die mit der Sitzung gelöscht werden, wenn sie welche hat. Sie lassen sich nicht wiederherstellen. |

`hydor sessions goal` ohne Wörter zeigt das Ziel an: seinen Zustand, die Runde, jede Prüfung, was es ausgegeben hat und eine etwaige Frage. Mit Wörtern setzt es eines, und der Agent schlägt die Prüfungen vor. Nichts beginnt, bevor du **Starten** drückst, hier oder in der App, und jeder Aufruf führt eine Aktion aus:

| Flag | Was es tut |
| --- | --- |
| `--start` | Drückt **Starten** bei den Prüfungen. |
| `--answer 1,3` | Beantwortet seine Frage mit den angezeigten Nummern (`--other "a way of your own"` und `--note` gehören dazu). |
| `--wait` | Hält die Frage zurück. |
| `--more rounds=8,usd=5,minutes=60` | Gibt ihm mehr. |
| `--rule "…"` | Fügt eine Regel hinzu. |
| `--pause`, `--resume`, `--clear` | Steuern es. |

```bash
hydor sessions search login          # sessions about login
hydor sessions rename 6f1e "Fix the login bug"
hydor sessions move 6f1e thesis        # put it in the Thesis project (none: out of its project)
hydor sessions fork 6f1e "try it with a cache instead"
hydor sessions export 6f1e -o notes.md  # the conversation as Markdown
hydor sessions goal 6f1e "all tests pass and the PR is open"  # set a goal: the agent proposes the checks
hydor sessions goal 6f1e                  # look: state, round, checks, spending, its question
hydor sessions goal 6f1e --start          # press Start: the rounds begin
hydor sessions goal 6f1e --answer 1,3    # answer its question: ways 1 and 3, in that order
hydor sessions goal 6f1e --more rounds=20,usd=10  # give it more, also at a limit
hydor inbox
hydor away                           # what happened while you were away
```

### Deine Arbeit

| Befehl | Was er tut |
| --- | --- |
| `hydor projects` | Deine Projekte (Verben unten). |
| `hydor tasks` | Deine [Geplanten Aufgaben](/guide/tasks) und die andere Arbeit, die von selbst startet (Verben und Startarten unten). |
| `hydor apps` | Deine [Apps](/guide/apps) und die vorgefertigten: `list`, `show`, `run`, `runs`, `run-show` (ein Lauf) und `remove`. `run` nimmt die Antworten des Formulars als `field=value` oder als `--input`-JSON entgegen und gibt die Antwort und ihre Kosten aus. |
| `hydor app` (ohne das s) | Erstellt Apps als Dateien: `new`, `folder`, `dev`, `try`, `export`, `import`. |
| `hydor files` (auch `hydor library`) | Was Agenten für dich erstellt haben und was du behalten hast, so wie es die **Dateien** der Projekte zeigen ([Seiten, Bilder, Videos und Sites](/guide/library)). |
| `hydor experiments` | Trainings- und Auswertungsläufe: `list` (ohne die archivierten, außer mit `--archived`), `show` und `stop`. Einen Lauf zu starten ist Sache der Agenten und der Seite. |

Die Verben von `hydor projects`:

| Verb | Was es tut |
| --- | --- |
| `list`, `show`, `new`, `rename`, `remove` | Ein Projekt ansehen, anlegen, umbenennen und entfernen. |
| `edit` | Ändert seine Beschreibung, seine Richtlinien, den Agenten, als der es startet, und seine Ordner. |
| `sessions` | Seine Sitzungen. |
| `files` | Die Dokumente, die es liest: `files add` und `files remove`. |

Die Verben von `hydor tasks`: `list`, `show`, `new`, `edit`, `pause`, `resume`, `run` (sofort, auch wenn pausiert), `runs` (die letzten Läufe, `--reply` für die letzte Antwort) und `remove`. `new` legt fest, wann sie läuft:

| Option | Wann die Aufgabe startet |
| --- | --- |
| `--every 2h` | Wiederholt. |
| `--at 09:00 --days weekdays` | Zu einer Uhrzeit, an den Tagen, die du angibst. |
| `--cron`, `--once` | Nach einer Cron-Zeile oder einmalig. |
| `--webhook` | Wenn etwas ihre Adresse aufruft. |
| `--watch-feed`, `--watch-page`, `--watch-folder` | Wenn sich ein Feed, eine Seite oder ein Ordner ändert. |
| `--watch-account` mit `--tool` | Bei neuen Einträgen in einer verbundenen App. |
| `--before 30m` | Eine Zeit vor jedem Termin in einem Kalender. |

Einen Befehl oder eine JSON-Adresse zu überwachen geht auf der Seite. Die Aktualisierungen einer Board-Karte werden als die des Boards aufgeführt („Shop · Sales by day: refresh“): `pause`, `resume` und `run` funktionieren bei ihnen, und `show` sagt, wo du sie ändern kannst, nämlich im Board.

Die Verben von `hydor files`:

| Verb | Was es tut |
| --- | --- |
| `list` | Was es gibt (`--kind`, `--project`). |
| `search`, `show` | Einen Eintrag finden; den Text eines Dokuments, die Karten eines Boards oder zeigen, was der Eintrag ist. |
| `export` | Speichert ihn als `--to pdf`, `docx`, `pptx` …, mit `-o file`. |
| `open` | Die Adresse seines Editors. |
| `remove` | Entfernt ihn. |
| `refreshes` | Was auf deinen Boards aktualisiert wird, wann und was es kostet. |
| `refresh` | Die Karte eines Boards oder alle jetzt aktualisieren. |

```bash
hydor projects new Thesis
hydor projects edit thesis --file guidelines.md
hydor tasks new --at 09:00 --days weekdays "Summarise my unread email"
hydor apps run trip-planner destination=Lisbon days=5
hydor files export "Q3 report" --to pdf -o q3.pdf
```

### Agenten und Modelle

| Befehl | Was er tut |
| --- | --- |
| `hydor models` | Die Modelle, die jedes Programm anbietet (die von Grok Build und Antigravity CLI, sobald sie eingerichtet sind). |
| `hydor tiers` | Welches Modell jede [Leistungsstufe](/guide/agents-models#tiers-a-model-for-each-kind-of-job) bedeutet (unten). |
| `hydor usage` | Die Nutzung und die Limits jedes Kontos und wann sie zurückgesetzt werden. Die von Antigravity CLI wird gelesen, wenn du es in einem Terminal ausführst; ein Skript bekommt die letzte Messung. |
| `hydor agents` | [Deine Agenten](/guide/agents): `list`, `show`, `new`, `edit`, `results`, `export`, `install` und `remove` (die integrierten können kopiert, aber nicht geändert werden). |
| `hydor accounts` | Die Konten von Claude Code, Codex und Grok Build (und das von Antigravity CLI), das eigene des Programms und die, die du hinzugefügt hast, alle gleichberechtigt (unten). |

`hydor tiers set claude best opus --effort high` legt das Modell einer Leistungsstufe fest, und `hydor tiers reset` setzt sie zurück. `hydor tiers team off` und `hydor tiers hard off` schalten **Subagenten koordinieren** und **Max für schwierige Probleme** aus, und `on` schaltet sie wieder ein.

**Agenten**: Wohin die Ergebnisse eines Agenten gehen, legt `--results-to` bei `new` und `edit` fest, einmal für jedes Ziel:

| Wert | Wohin die Ergebnisse gehen |
| --- | --- |
| `library` | Dieselbe Seite, aktualisiert. |
| `library:new` | Jedes Mal eine neue Seite. |
| `sheet` | Eine Zeile in einer eigenen Tabelle. |
| `sheet:<spreadsheet>#<tab>` | Eine Zeile in dieser Tabelle und diesem Tab. |
| `email:<addresses>` | Eine E-Mail. |
| `notify` | Eine Benachrichtigung. |
| `file:<path>` | Eine Datei. |
| `webhook:<url>` | Eine Webadresse. |
| `none` | Nirgendwohin. |

- Seine Ausgabefelder legst du auf seiner Seite fest (`hydor open agents`). `results` listet auf, was er zurückgegeben hat, eine Zeile für jedes Ergebnis.
- `export` speichert einen als `.hydor-agent`-Datei (`-o`, um sie zu benennen) und sagt, was weggelassen wurde.
- `install <file>` sagt, was eine Datei mitbringt und braucht, fragt dann nach und installiert sie neben deinem gleichnamigen, außer mit `--replace`. `--schedules` fügt die Zeitpläne hinzu, die sie vorschlägt, pausiert. Siehe [Einen Agenten als Datei teilen](/guide/agents#share-an-agent-as-a-file).

**Konten**:

| Verb | Was es tut |
| --- | --- |
| `list` | Die Konten. |
| `show` | Ein Konto: wer angemeldet ist und der Tarif, ob neue Sitzungen damit starten, seine Nutzung und Limits, ob ein API-Key hinterlegt ist (nie der Key selbst) und ob eine Sitzung bei einem Limit wechselt. |
| `add <program> <name>` | Ein weiteres Konto, sofort angemeldet. |
| `sign-in`, `sign-out`, `remove` | Ein Konto anmelden, abmelden oder entfernen. |
| `use <account>` | Wählt das Konto, mit dem neue Sitzungen starten. `use claude` wählt das eigene von Claude Code, und `use automatic [program]` lässt Hydor erneut wählen, nämlich das mit der meisten verbleibenden Nutzung. Sitzungen, die du im Terminal startest, folgen der Wahl. |

Der API-Key für API-Guthaben und die Umschalter bei einem Nutzungslimit sind Einstellungen (`accounts.*`).

```bash
hydor agents new Bookkeeper --tools read,edit --tier standard
hydor agents edit bookkeeper --results-to sheet --results-to email:sam@example.com
hydor agents export bookkeeper -o ~/Desktop/bookkeeper.hydor-agent
hydor agents install bookkeeper.hydor-agent --schedules
hydor tiers set claude best opus --effort high
hydor accounts add claude Work
hydor accounts use work
hydor accounts use automatic
```

### Was Agenten wissen und nutzen

| Befehl | Was er tut |
| --- | --- |
| `hydor memory` | Was Agenten über dich im Gedächtnis haben: `list`, `search`, `show`, `add`, `edit`, `forget` (30 Tage lang wiederherstellbar) und `restore`, sowie `profile` und `profile edit` für das, was jeder Agent zuerst liest. `--scope`, `--project` und `--session` legen fest, wessen Notizen. |
| `hydor guidelines` | `show` und `edit` für das, was jeder Agent befolgt: für jede Sitzung, für ein Projekt (`--project`) oder für eine Sitzung (`--session`). |
| `hydor skills` | Die Skills, die Agenten nutzen: `list`, `show`, `on`, `off`, `add` (aus einer `SKILL.md` oder einem Ordner) und `remove`. `--agent claude` oder `--agent codex` gilt für die Skills, die diese Programme selbst mitbringen. |
| `hydor plugins` | Add-ons mit Skills und Tools: `list`, `show`, `on`, `off`, `add` (integriert, eine Git-Adresse, eine .zip-Datei oder ein Ordner) und `remove`. Ein eigenes Plugin zu erstellen steht auf seiner Seite (`hydor open plugins`). |
| `hydor mcp` | Tool-Server (MCP) für Claude Code und Codex: `list`, `show`, `status` (startet jeden und sagt, welche funktionieren), `add`, `edit` und `remove`. `show` nennt Programm, Geltungsbereich, Befehl oder Adresse eines Servers, die Namen seiner Umgebungsvariablen und Header mit verborgenen Werten, ob er an oder aus ist, und mit `--tools`, wie viele Tools er hat. |
| `hydor connections` | Die [Verbundenen Apps](/guide/connections) (Notion, GitHub, Gmail …): `list`, `show`, `services` (was verbunden werden kann), `connect <service>` und `disconnect`. `connect` nimmt einen verdeckt eingegebenen Key entgegen oder eine Anmeldung in deinem Browser, auf die der Befehl wartet. Welche Tools einer Verbindung eingeschaltet sind, steht auf ihrer Seite. |
| `hydor keys` | Der [Tresor](/guide/connections): `list` die Namen deiner Keys und wohin jeder gehen darf, `set <NAME>` und `remove <NAME>`. |

Der Wert eines Keys wird abgefragt, wobei das, was du tippst, verborgen bleibt, oder aus dem gelesen, was du hineinleitest; er wird nie als Option eingegeben (deine Shell würde ihn behalten) und nie ausgegeben.

```bash
hydor memory add I prefer short answers
hydor memory forget 42
hydor skills off research
hydor mcp add github --env GITHUB_TOKEN -- npx -y gh-mcp
hydor keys set GITHUB_TOKEN --domain github.com
hydor guidelines edit --project thesis
hydor connections connect notion --browser
```

### Einstellungen

`hydor settings` erreicht jede Option der [Einstellungen](/settings), in ihren drei Gruppen (**App**, **Agenten**, **Funktionen**) und deren Abschnitten. Jede Option hat eine ID, etwa `general.resume-after-usage-limits`: ihren Abschnitt, dann ihre Wörter. Du kannst eine über diese ID benennen, über ihren Abschnitt und den Anfang ihrer Wörter (`general.resume`) oder nur über ihre Wörter, wenn nur eine passt; Tab vervollständigt sie.

In einem Terminal öffnet `hydor settings` allein einen Browser: Wähle einen Abschnitt, dann eine Option.

![Der Einstellungen-Browser, den hydor settings öffnet, im Abschnitt App → Allgemein: jede Option mit ihrem Wert und die Tasten unten](images/terminal-settings.webp)

- **↑** und **↓** sowie Tippen finden sie.
- **Eingabetaste** öffnet einen Abschnitt oder ändert eine Option: Ein Schalter wird umgelegt, eine Auswahl bietet ihre Werte an, eine Zahl oder ein Text wird eingetippt, bei einer Schaltfläche wird zuerst nachgefragt.
- **Esc** geht zurück.

Bei eingeleiteter Eingabe listet er jede Option auf. Für Skripte und schnelle Änderungen:

| Befehl | Was er tut |
| --- | --- |
| `hydor settings list [section]` | Jede Option mit ihrem Wert oder die eines Abschnitts. |
| `hydor settings get <option>` | Der Wert einer Option und was sie annimmt. |
| `hydor settings set <option> <value>` | Ändert sie: Ein Schalter nimmt `on` oder `off`, eine Auswahl einen ihrer Werte, eine Zahl eine ganze Zahl, eine Liste ihre Einträge mit Kommas (`none` leert sie). Ein Key oder Token wird verdeckt abgefragt oder aus dem gelesen, was du hineinleitest. Ein langer Text kommt aus `--file` oder deinem Editor. |
| `hydor settings run <option>` | Drückt eine Schaltfläche der Seite (**Testbenachrichtigung senden**, **Jetzt prüfen** …), nachdem es gefragt hat, wenn dabei etwas entfernt oder heruntergeladen wird. |
| `hydor settings open [section]` | Die Adresse eines Abschnitts oder einer Option in der App. |

```bash
hydor settings list memory
hydor settings get general.resume-after-usage-limits
hydor settings set general.resume-after-usage-limits on
hydor settings set search.providers duckduckgo,naget
hydor settings run notifications.send-a-test
```

Was die App in jedem Browser speichert (das Design, die Sprache, der Benachrichtigungston), lässt sich von hier aus nicht ändern: Eine solche Option sagt das und nennt die Adresse der Seite. Eine Option, die nur die Seite ändern kann, tut dasselbe. Die zwei Geräteeinstellungen, die zu einem Terminal gehören, **Senden, während ein Agent arbeitet** und **Terminalvorschläge**, gehören dem Chat selbst, und `hydor settings set` ändert sie.

### Find, guide, open und api

| Befehl | Was er tut |
| --- | --- |
| `hydor find rate limit` | Durchsucht alles, was auch das Suchfeld durchsucht (**Ctrl+K**): Seiten, Einstellungen und ihre Optionen, Sitzungen, Memory, Skills … `--in settings` sucht nur dort, `--urls` zeigt die Adresse jedes Ergebnisses darunter, und `--open 2` öffnet das zweite in deinem Browser. |
| `hydor guide` | Listet die Themen der Anleitung auf. `hydor guide projects` liest eines im Terminal, und `hydor guide projects "what a project is"` einen Abschnitt davon. `--sections` listet die Abschnitte eines Themas auf. |
| `hydor open` | Gibt die Adresse der App aus. `hydor open published`, `hydor open settings memory`, `hydor open project thesis`, `hydor open guide projects` oder `hydor open 6f1e2a3b` (eine Sitzung) geben die der jeweiligen Seite aus. `--browser` öffnet sie zusätzlich in deinem Browser. |
| `hydor api GET /api/projects` | Ruft einen beliebigen Endpunkt der API der App auf und gibt sein JSON aus (`hydor api POST /api/projects -d '{"name":"Thesis"}'`; der Body kann aus `@file` oder `-` kommen). Die Endpunkte stehen im [API-Thema](/guide/api). |

Mit `hydor open` erreichst du, was nur eine Seite kann: die Editoren für Folien, Tabellen, Bilder und Diagramme, eine Signatur, die Farben eines Designs, die Anmeldung bei einem Dienst.

### Im Chat

`/hydor <command>` führt jeden Befehl von oben aus, ohne die Unterhaltung zu verlassen: `/hydor sessions`, `/hydor memory search docker`, `/hydor settings get general.resume-after-usage-limits`. Es steht im `/`-Menü und im Teil **Also** von `/help`.

- Nach `/hydor ` listet sein Menü die Bereiche, dann ihre Verben, dann das, was jedes annimmt (deine Projekte, Sitzungen, Einstellungen, Ordner … so, wie Tab sie in einer Shell vervollständigt), und seine Optionen, wenn du ein `-` tippst.
- Was der Befehl ausgibt, erscheint über der Eingabezeile, und eine falsche Benutzung oder eine Antwort, die Hydor ablehnt, wird rot angezeigt; der Chat läuft weiter.
- Der Befehl fragt so nach wie in einer Shell, aber im Chat:
  - Eine Frage (ein Entfernen) öffnet eine Auswahl, deren erste Zeile **Nein** ist.
  - Ein Key oder ein Token wird in der Eingabezeile getippt, als Punkte angezeigt und nie in deinem Verlauf gespeichert.
  - Ein Editor, den er braucht, bekommt das Terminal, so wie bei `!`.
- Im Chat gibt es keine eingeleitete Eingabe, gib also einen langen Text mit `--file <path>` an (oder lass es weg, um ihn im Editor zu schreiben).
- Ein Befehl, der einen eigenen Slash-Befehl hat (`models` hat `/model`, `tiers` hat `/tiers`, `usage` hat `/usage`) oder für eine Shell gedacht ist (`run`, `serve`), sagt das und nennt, welchen du nehmen sollst.

## Dieses Hydor pflegen

- `hydor status` zeigt, ob Hydor läuft, welche Version und Adresse es hat, wo seine Daten liegen, ob es als Dienst läuft und welche Sitzungen arbeiten oder dich brauchen (mit denselben Markierungen wie bei `hydor sessions`).
- `hydor serve` startet Hydor hier im Vordergrund, bis du Strg+C drückst.
- `hydor service install` hält Hydor als Hintergrunddienst am Laufen, `hydor update` holt den neuesten Code, baut ihn und startet neu, und `hydor set-password`, `hydor setup-token` und `hydor access-token` tun, was ihre Namen sagen. In der Mac-App sagen `hydor update`, `hydor service install` und `hydor serve`, dass die App das selbst erledigt.
- `hydor open` gibt die Adresse der App aus; mit `--browser` wird sie geöffnet.
- `hydor machines phone` zeigt, ob Tailscale hier installiert und angemeldet ist, und unter welcher Adresse die App in deinem Tailnet bereitgestellt wird, samt QR-Code für die Kamera deines Smartphones.
  - `hydor machines phone serve` stellt die App auf deinen eigenen Geräten bereit (`--port 8443`, wenn unter der üblichen Adresse schon etwas anderes läuft), und `hydor machines phone stop` nimmt sie wieder offline, genau wie [Einstellungen → App → Auf dem Smartphone nutzen](/settings?s=phone).

## Das Hydor eines anderen Computers nutzen

Erstelle auf diesem Computer ein Access-Token (in dessen [Einstellungen → App → Computer](/settings?s=machines&find=Access%20from%20other%20machines) → **Neues Token**, oder dort mit `hydor access-token "mein Laptop"`) und gib dann seine Adresse an:

```bash
hydor --server https://hydor.example.com --token acm_… sessions
```

oder setze einmalig `HYDOR_URL` und `HYDOR_TOKEN`.

- Ordner gehören jenem Computer: Eine Sitzung startet in dessen Standardordner, außer du gibst `--cwd` mit einem Ordner dort an (bei einer Adresse auf diesem Computer selbst, etwa `http://localhost:8790`, bleibt der Ordner, in dem du dich befindest).
- `!`-Befehle funktionieren nur mit dem Hydor dieses Computers.
- Auf diesem Computer erstellt der Befehl beim ersten Mal ein eigenes Token, das [Einstellungen → App → Computer](/settings?s=machines&find=Access%20from%20other%20machines) als „This computer's command line“ auflistet.

Damit dieses Hydor die Sitzungen und Seiten eines anderen Computers anzeigt, füge ihn als Computer hinzu:

- `hydor machines` listet die Computer auf, die dieses Hydor nutzt, und zeigt, ob sie antworten.
- `hydor machines add Lab --url https://lab.example.com` fügt einen hinzu. Gib `--ssh <host>` statt `--url` an, um ihn über SSH zu erreichen; sein Access-Token wird verdeckt eingegeben oder kommt aus `--file -`.
- `hydor machines remove lab` beendet die Nutzung.

## Farben und Pipes

Farben sind in einem Terminal an (True Color, wo es verfügbar ist) und aus, wenn die Ausgabe in eine Datei oder ein anderes Programm geht, sowie wenn `NO_COLOR` gesetzt ist oder `--no-color` angegeben wird; `FORCE_COLOR` schaltet sie ein.

- Wenn das, was du tippst, hineingeleitet wird (`echo "…" | hydor`), funktioniert es wie `hydor run`.
- Wenn nur die Ausgabe weitergeleitet wird, wird die Unterhaltung ohne Farben und ohne die sich ändernden Zeilen ausgegeben, und jede Zeile, die du tippst, wird gesendet.
- Listen wie `hydor sessions` geben dann dieselben Spalten ohne Farben und ohne Kürzung langer Inhalte aus, damit Skripte sie lesen können.
- In einem schmalen Terminal lässt eine Liste ganze Spalten weg (zuerst eine Beschreibung, dann andere wie Adresse oder Alter), statt Namen und Titel zu kürzen.

Wo Symbole nicht dargestellt werden können (die Linux-Konsole, eine Locale ohne UTF-8 und die alte Windows-Konsole), zeichnet der Befehl mit einfachen Zeichen: `+-|` für den Rahmen, `>` für die Eingabeaufforderung, `*`, `+` und `x` für Markierungen und HYDOR für das Logo.

Lange Ordnerpfade werden im Begrüßungsfeld gekürzt, während der Git-Branch sichtbar bleibt; das Feld passt auch bei einfachen ASCII-Zeichen.

- `HYDOR_ASCII=1` schaltet das überall ein, `HYDOR_ASCII=0` schaltet es aus.
- Was in eine Datei oder ein anderes Programm geht, behält seine Symbole, sofern nicht `HYDOR_ASCII=1` gesetzt ist.

Agenten- und Terminalbefehle übernehmen `DATA_DIR`, `HYDOR_APPS_DIR`, `HOST` und `PORT` des Servers nicht. So erhalten Projektbefehle nicht dessen Datenordner oder Listen-Adresse. Deine Agentenprofile bleiben verfügbar; `HYDOR_DATA_DIR` und `HYDOR_SERVER_PORT` verweisen den Befehl `hydor` weiter auf das Backend deiner Sitzung.

## Einen Agenten fragen

- "Warum übernimmt mein Projektbefehl PORT oder DATA_DIR des Servers nicht?"

- „Wie spreche ich in meinem Terminal mit einem Agenten?“
- „Aktiviere die Tab-Vervollständigung für den Befehl hydor in meiner Shell.“
- „Gib mir ein Skript, das mit hydor run eine Prüfung meiner vorgemerkten Änderungen ausführt und den Commit abbricht, wenn es einen Fehler findet.“
- „Was bedeutet der Exit-Code 3 von hydor run?“
- „Der Browser des Agenten will auf einer Website auf „Senden“ klicken: Was drücke ich im Terminal?“
- „Mein hydor run wurde angehalten, weil der Browser des Agenten auf eine Anmeldung wartet: Wie mache ich weiter?“
- „Richte den Befehl hydor auf meinem Laptop so ein, dass er das Hydor dieses Computers nutzt.“
- „Welcher hydor-Befehl listet meine Geplanten Aufgaben auf, und wie schalte ich eine im Terminal aus?“
- „Welcher hydor-Befehl speichert die Unterhaltung einer Sitzung als Markdown-Datei?“
- „Lass das Terminal warten, bis ein Durchgang endet, bevor es meine Nachricht sendet.“
- „Schalte die grauen Vorschläge im Terminal aus.“
