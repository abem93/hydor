# Custom, der eigene Agent der App

Custom ist der eigene Agent von Hydor: Er führt die Modelle deiner Claude-, ChatGPT- und Grok-Pläne aus sowie jedes Modell, das du hinzufügst, von OpenRouter, Ollama, vLLM oder einem anderen OpenAI-kompatiblen Server, mit denselben Tools, Skills und Verbindungen wie Claude Code und Codex. Dieses Thema behandelt, was Custom kann, seine Berechtigungsmodi und wie es Befehle prüft, den Auto-Modus, die Sandbox für Befehle, Ziele, wie es mit langer Arbeit und schwächeren Modellen zurechtkommt, und seine Einstellungen.

![Einstellungen → Modelle: das Hilfsmodell und Modelle auf diesem Computer](images/custom.webp)

## Was Custom ist und wann du es nutzt

Claude Code führt nur Modelle von Anthropic aus und Codex nur die von OpenAI. Custom führt auch die Modelle deiner Claude-, ChatGPT- und Grok-Pläne aus, über die Anmeldungen von Claude Code, Codex und Grok Build auf diesem Computer. Außerdem führt es jedes Modell aus, das du in [Einstellungen → Agenten → Modelle](/settings?s=models) einrichtest: offene Modelle auf deinem eigenen Computer, günstige oder kostenlose Modelle über OpenRouter oder einen eigenen Server.

Für die Modelle deiner Pläne musst du nichts einrichten. Sobald ein Programm angemeldet ist, bietet das Menü **Modell** von Custom dessen Modelle unter **Deine Abos** an:

| Auf diesem Computer angemeldet | Das Menü **Modell** von Custom bietet |
| --- | --- |
| Claude Code | Claude Opus, Fable, Sonnet und Haiku |
| Codex, mit ChatGPT | die Modelle, die dein ChatGPT-Plan auflistet |
| Grok Build, mit einem Grok-Plan | die Modelle, die Grok dafür auflistet |

Sie nutzen das Kontingent deines Plans, keinen API-Key. Unter [Agenten, Konten und Modelle](/guide/agents-models#where-customs-models-come-from) erfährst du, woher die Modelle von Custom kommen und wie du weitere hinzufügst.

Nutze Custom, wenn du Folgendes möchtest:

- ein Modell, das deinen Computer nie verlässt (Ollama oder vLLM), oder eine ganze Sitzung, die ihn nicht verlässt:
  - eine [vertrauliche Sitzung](/guide/sessions#keep-a-session-confidential) läuft immer auf Custom;
  - sie nutzt nur Modelle auf diesem Computer oder in deinem eigenen Netzwerk, nie die Modelle deiner Pläne, die auf den Servern von Anthropic, OpenAI oder xAI laufen;
- ein bestimmtes Modell, etwa DeepSeek, Qwen, GLM oder Kimi;
- die eigenen Tools und Regeln von Custom mit einem Modell deines Claude-, ChatGPT- oder Grok-Plans, oder um Kosten zu sparen, oder um weiterzuarbeiten, wenn einer deiner Pläne aufgebraucht ist (mit einem Modell von anderswo).

Es hilft bei allem: Recherche, Schreiben, Dokumenten und alltäglichen Aufgaben. In einem Code-Projekt (ein Ordner mit einer `package.json`, `Cargo.toml`, einem Git-Repository und Ähnlichem) arbeitet es wie ein sorgfältiger Entwickler: Es liest, bevor es etwas ändert, befolgt die eigenen Anweisungen des Projekts und führt die Tests und Prüfungen des Projekts aus, bevor es sagt, dass es fertig ist.

Custom liest die Dateien `AGENTS.md` oder `CLAUDE.md` des Projekts und befolgt deine [Agentenrichtlinien](/guide/guidelines), wie die anderen Agenten auch.

## Eine Custom-Sitzung starten

Du wählst Custom im Menü **Optionen → Ausführungsumgebung** auf der Startseite und dann unter **Modell** ein Modell.

![Das Menü „Agent“ der Startseite: Claude Code, Codex und Custom („Jedes Modell: OpenRouter, Ollama, vLLM“), wo es läuft, und Modelle für Custom](images/custom-agent.webp)

1. Klicke auf der Startseite auf **Optionen → Ausführungsumgebung** und wähle **Custom** („Jedes Modell: OpenRouter, Ollama, vLLM“).
2. Klicke auf **Modell** und wähle eines deiner Modelle, oder **Automatisch**, wenn das Menü es anbietet.
   - Die Leistungsstufen von Custom füllen sich selbst aus den Modellen, die es hat: zuerst die deines Claude-Plans, dann die deines ChatGPT-Plans, dann die deines Grok-Plans, dann die von dir hinzugefügten, die nicht auf diesem Computer liegen.
   - Sobald die Stufe „Am besten“ ein Modell nennt, startet eine Sitzung mit Automatisch darauf und leitet Subagents an (siehe [Leistungsstufen: ein Modell für jede Art von Aufgabe](/guide/agents-models#tiers-a-model-for-each-kind-of-job)).
   - Wenn die Liste leer ist, füge zuerst ein Modell hinzu: **Optionen → Ausführungsumgebung** → **Modelle für Custom**.
3. Wähle unter **Optionen** die **Berechtigungen** (siehe [Festlegen, was Custom ohne Nachfrage tun darf](#choose-what-custom-may-do-without-asking)). **Aufwand** wird für ein Modell angeboten, das nachdenkt; für die anderen Modelle hat Custom keine Aufwand-Einstellung. Was angeboten wird, hängt vom Modell ab:
   - ein Modell deines Claude-, ChatGPT- oder Grok-Plans: die Aufwandsstufen, die das Programm dafür auflistet (solange **Standard** gewählt ist, die des Programms selbst);
   - ein [OpenRouter-Modell](/guide/agents-models#effort-for-openrouter-models): die Aufwandsstufen, die OpenRouter dafür auflistet (mittel, solange **Standard** gewählt ist);
   - das Modell eines [Endpunkts](/guide/agents-models#other-openai-compatible-endpoints): seine **Aufwandsstufen**, wenn der Endpunkt angibt, dass es nachdenkt, oder du seinen **Denkaufwand** auf **Ja** setzt.
4. Tippe die Aufgabe ein und drücke die Eingabetaste.

Ein Modell auf diesem Computer, das über vLLM bereitgestellt wird, startet beim ersten Mal, wenn eine Sitzung es nutzt; die Sitzung meldet „Starting … with vLLM (the first time takes a minute or two)…“.

Während Custom arbeitet:

- Eine Nachricht, die du sendest, schließt sich im nächsten Modellschritt dem laufenden Durchgang an, sobald laufende Tools fertig sind. **Jetzt senden** bei einer eingereihten Nachricht bewirkt dasselbe.
- Du kannst Nachrichten auch einreihen, damit sie warten, bis der Durchgang endet.
- Du kannst das Modell über das Menü unter dem Nachrichtenfeld wechseln. Custom nutzt das neue Modell ab seinem nächsten Schritt, auch mitten in einem Durchgang.

## Was Custom kann

- **Dateien**: lesen (Text mit Zeilennummern, jeweils einen Teil einer langen Datei, den Inhalt eines Ordners), erstellen, neu schreiben und bearbeiten, Ordner auflisten und Dateien nach Name oder Inhalt finden.
  - Bevor es eine ganze Datei neu schreibt, die es in dieser Sitzung nicht gelesen hat, wird es aufgefordert, sie zuerst zu lesen.
- **Dokumente**: PDF-, Word-, Excel-, PowerPoint-, OpenDocument-, RTF- und EPUB-Dateien werden als Text gelesen.
- **Bilder**: Bilder, die du anhängst, Bilddateien, die es öffnet, und Bilder von Webseiten oder aus Tools.
  - Ein Modell, das Bilder verarbeitet, bekommt das Bild (bei dem Modell eines Endpunkts, wenn der Endpunkt es angibt oder du **Verarbeitet Bilder** auf **Ja** setzt).
  - Bei einem Modell, das das nicht kann, beschreibt das Hilfsmodell das Bild (siehe [Bilder für Modelle, die nicht sehen](#images-for-models-that-dont-see)).
- **Befehle**: Shell-Befehle im Ordner der Sitzung ausführen, standardmäßig bis zu zwei Minuten und höchstens zehn.
  - Server, Watcher und andere Befehle, die weiterlaufen, gehen in den Hintergrund: Custom liest ihre Ausgabe, wenn es sie braucht, und kann sie stoppen.
  - Sie enden auch, wenn Custom beendet wird, und sein nächster Durchgang erfährt, welche noch laufen.
- **Webseiten**: eine Seite als sauberen Text mit Überschriften, Links, Listen und Tabellen abrufen; PDFs und Office-Dateien im Netz werden als Text gelesen.
  - Es erreicht nur öffentliche Adressen; für diesen Computer oder sein Netzwerk nutzt es einen Befehl wie `curl`.
- **Einen Plan**: Bei Arbeit mit mehreren Schritten führt es eine Checkliste, die in der Sitzung angezeigt wird, und hakt Punkte ab.
- **Skills**: Es lädt die Skills, die zur Aufgabe passen: die des Projekts, deine (aus den Skill-Ordnern von Claude Code und Codex) und die der [Skill-Bibliothek](/guide/skills) der App.
  - Es kennt sie nach Gruppe und Name und kann auch mit ein paar Worten nach einem suchen, passend zur Arbeit.
- **MCP-Server**: die eigenen von Custom, hinzugefügt unter [Einstellungen → MCP-Server](/settings?s=mcp) (siehe [Einen Server hinzufügen](/guide/connections#add-a-server)), und die für Claude Code eingerichteten (für alle Ordner und für diesen Ordner), in der `.mcp.json` des Projekts und in Codex.
  - Ein für Custom vergebener Name hat Vorrang.
  - Bei einem, der eine Anmeldung im Browser verlangt, meldest du dich dort an (siehe [Bei einem Server anmelden](/guide/connections#sign-in-to-a-server)).
- **Die eigenen Tools der App**: Websuche, der Browser, Memory, Seiten, deine [Verbindungen](/guide/connections) und der Rest, wie sie jeder Agent hier bekommt.

Jeder Schritt erscheint in der Sitzung mit einem einfachen Namen („Read index.ts“, „Edit README.md“, „Fetch https://…“), mit seinem Diff oder seiner Ausgabe einen Klick entfernt.

## Festlegen, was Custom ohne Nachfrage tun darf

Die Einstellung **Berechtigungen** (unter **Optionen** auf der Startseite oder im Menü unter dem Nachrichtenfeld einer Sitzung) bestimmt, was Custom von sich aus tut. Mit Shift+Tab im Nachrichtenfeld wechselst du zum nächsten Modus.

![Das Menü „Berechtigungen“: Fragen, Änderungen akzeptieren, Automatisch, Voller Zugriff und Plan](images/custom-permissions.webp)

| Modus | Macht von sich aus weiter | Fragt vorher |
| --- | --- | --- |
| **Fragen** (der Standard) | Befehle, die sich nur umsehen (`ls`, `cat`, `git status` und Ähnliches) | Dateien bearbeiten und Befehle ausführen |
| **Änderungen akzeptieren** | Änderungen an Dateien im Ordner der Sitzung und Befehle, die sich nur umsehen | Befehle ausführen und alles außerhalb des Ordners |
| **Automatisch** | Routineschritte | Riskante, nach einer schnellen Prüfung: siehe [Auto-Modus](#auto-mode) |
| **Voller Zugriff** | Alles: keine Genehmigungsabfragen und keine [Sandbox](#the-sandbox-for-commands) für Befehle | Nichts |
| **Plan** | Nur Lesen und Planen | Nichts: Es kann keine Dateien bearbeiten oder Befehle ausführen und nutzt nur Tools, die lesen |

- **Voller Zugriff** umfasst Administratorbefehle und Änderungen außerhalb des Ordners. Sie nutzen die Berechtigungen deines Computerkontos: Das gewährt keinen Administratorzugriff, den dein Konto nicht hat. Vertrauliche Sitzungen behalten weiterhin ihre Netzwerkbeschränkungen.
- **Plan** endet mit einem nummerierten Plan. Um ihn auszuführen, wechsle in einen anderen Modus und sage, dass es loslegen soll.
- Außerhalb von Voller Zugriff fragen einige Befehle immer: siehe [Befehle, die immer fragen](#commands-that-always-ask).

## Genehmigen oder ablehnen, was Custom tun möchte

Wenn Custom dein OK braucht, erscheint eine Karte in der Sitzung (und im [Posteingang](/guide/inbox)). Ihr Titel sagt, was der Schritt tut und warum er fragt, zum Beispiel „Edit /home/you/notes/plan.md — it changes files outside the session folder“. Bei einem Befehl zeigt die Karte den ganzen Befehl.

![Eine Karte, die darum bittet, einen Befehl auszuführen, mit Erlauben, Immer erlauben: npm run build und Ablehnen](images/custom-approval.webp)

- **Erlauben** lässt diesen einen Schritt laufen.
- **Immer erlauben …** lässt ihn und ähnliche Schritte ab jetzt in dieser Sitzung ohne Nachfrage laufen. Die Schaltfläche sagt, was sie abdeckt: „Always allow npm run build …“, „Allow all edits“, „Always allow reading in ~/data“, „Always allow changes in ~/site“.
- **Ablehnen** stoppt diesen Schritt. Custom wird mitgeteilt, dass du abgelehnt hast und es das nicht noch einmal versuchen soll.

So funktioniert **Immer erlauben** bei Befehlen:

- Custom zerlegt einen Befehl in seine Teile (bei `&&`, `;`, `|` und so weiter) und prüft jeden einzeln.
- Eine Regel deckt den Befehl ab, für den sie erstellt wurde, anhand seiner ersten Wörter (`git status`, `npm run build`, `docker compose up`), sodass nach `&&` nichts mitlaufen kann.
- Befehle, die sich nur umsehen, brauchen nie eine Regel.

**Immer erlauben** wird nicht angeboten, wenn es nicht sicher sein kann:

- bei Code, der direkt im Befehl steht (etwa `python -c "…"`);
- bei einer Datei, deren Name nicht vorher bekannt sein kann;
- bei einem Befehl, der nicht sicher gelesen werden kann;
- bei riskanten Befehlen, die jedes Mal fragen.

## Befehle, die immer fragen

Außerhalb von Voller Zugriff fragen diese Schritte jedes Mal, auch im Automatisch-Modus, egal was du vorher erlaubt hast:

- als Administrator ausführen (`sudo` und Ähnliches);
- Dateien außerhalb des Sitzungsordners löschen, den Sitzungsordner selbst löschen oder Dateien löschen, die es nicht im Voraus benennen kann;
- einen Download direkt in eine Shell leiten oder einen Download sofort ausführen;
- Rohdaten auf einen Datenträger schreiben, einen Datenträger formatieren oder neu partitionieren;
- den Computer herunterfahren oder neu starten;
- geplante Jobs ändern (`crontab`);
- Berechtigungen oder Besitzer eines ganzen Ordnerbaums ändern;
- SSH-Keys oder Einstellungen und Startdateien in deinem Home-Ordner ändern (wie `.bashrc` oder `~/.config`), es sei denn, die Sitzung arbeitet in diesem Ordner.

## Dateien außerhalb des Ordners und Dateien mit Keys

In den Modi Fragen, Änderungen akzeptieren und Plan fragt Custom, bevor es Dateien außerhalb des Sitzungsordners liest oder ändert (der temporäre Ordner zählt nicht). **Immer erlauben** deckt dann diesen Ordner ab, zum Lesen oder für Änderungen.

Dateien, die Keys oder Passwörter enthalten, fragen vor dem Lesen oder Ändern, auch innerhalb des Ordners:

- `.env`-Dateien (keine Beispiele), SSH- und andere private Keys, `.netrc`, `.npmrc` und Dateien mit Zugangsdaten;
- deine Cloud- und Passwortspeicher-Ordner, die Anmeldungen der Agenten selbst und die eigenen Daten der App;
- Änderungen an den eigenen Einstellungen und Hooks von Git.

**Immer erlauben** deckt dann nur diese eine Datei ab.

Dateien, die du an deine Nachrichten anhängst, sind die Ausnahme: Die App bewahrt sie bei ihren eigenen Daten auf, aber Custom liest sie ohne Nachfrage. Eine Datei, die in einer anderen Unterhaltung angehängt wurde, fragt weiterhin.

Im Auto-Modus entscheiden stattdessen die Regeln von Auto und seine schnelle Prüfung darüber. Bei Voller Zugriff fragen sie nicht.

## Auto-Modus

Der **Auto-Modus** lässt Routinearbeit ohne Unterbrechung weiterlaufen und fragt bei allem anderen nach. Wähle **Automatisch** unter **Berechtigungen**.

Jeder Schritt, der fragen würde, durchläuft diese Prüfungen der Reihe nach:

```mermaid
flowchart TD
  A[Ein Schritt, der fragen würde] --> B[Feste Regeln]
  B -- Routine --> G[Der Schritt wird ausgeführt]
  B -- auf der Fragen-Liste --> Q[Du entscheidest]
  B -- alles andere --> C[Schnelle Prüfung durch das Hilfsmodell]
  C -- allow --> G
  C -- ask --> Q
  C -- schlägt fehl oder dauert über 45 Sekunden --> Q
  C -- deny --> D[Der Schritt wird nicht ausgeführt und Custom erfährt den Grund]
```

1. **Feste Regeln**, die kein Modell brauchen:
   - Weitermachen: Änderungen im Ordner der Sitzung; neue Hilfsdateien im temporären Ordner; Befehle, die nur im Ordner lesen; die eigenen Tests, Builds, Linter und Typprüfungen des Projekts.
   - Dich fragen: eine Datei außerhalb des Ordners überschreiben; alles auf der [Liste der Befehle, die immer fragen](#commands-that-always-ask); Force-Push mit Git; Dateien außerhalb des Ordners schreiben, verschieben oder löschen; Befehle, die einen Zahlungsdienst aufrufen; Tools eines verbundenen Kontos oder MCP-Servers, die etwas senden oder posten oder Geld ausgeben.
2. **Eine schnelle Prüfung** für alles andere, durch das [Hilfsmodell](/guide/agents-models#choose-the-helper-model). Sie antwortet auf eine von drei Arten:
   - **Erlauben**: Der Schritt dient offensichtlich dem, was du verlangt hast, bleibt in deinem Ordner (oder liest nur) und lässt sich leicht rückgängig machen;
   - **Fragen**: Er könnte bleibenden Schaden anrichten oder reicht weiter (Daten löschen, Software für das ganze System installieren, Einstellungen ändern, Passwörter oder Keys verwenden, etwas senden oder veröffentlichen, Geld ausgeben oder etwas, worum du nicht gebeten hast);
   - **Ablehnen**: Er ist eindeutig schädlich oder widerspricht dem, was du willst. Der Schritt wird nicht ausgeführt; Custom erfährt den Grund und muss einen anderen Weg finden.

Was die schnelle Prüfung sieht und wie sie sich verhält:

- Sie sieht nur deine eigenen Nachrichten in der Sitzung (die erste und die letzten zehn), das Ziel, falls du eines gesetzt hast, den Ordner und den Schritt selbst (bei einer Änderung den Anfang des neuen Textes).
- Sie sieht nie, was Custom gelesen hat, sodass eine Webseite oder eine Datei sie zu nichts überreden kann.
- Wenn die Prüfung fehlschlägt oder länger als 45 Sekunden dauert, entscheidest du. Innerhalb eines Durchgangs bekommt derselbe Schritt dieselbe Antwort.
- In einer [vertraulichen Sitzung](/guide/sessions#keep-a-session-confidential) bleibt die Prüfung auf diesem Computer: Das Hilfsmodell übernimmt sie, wenn es hier läuft, sonst das eigene Modell der Sitzung.

In der Sitzung trägt ein Schritt, den Auto durchgelassen hat, ein kleines Label **Automatisch**; fahre mit der Maus darüber, um den Grund zu sehen. Ein Schritt, den Auto gestoppt hat, zeigt das Label in Rot; fahre darüber, um „Auto stopped this: …“ und den Grund zu sehen. Eine Karte, die Auto an dich weiterleitet, beginnt mit „Auto:“ und dem Grund.

[Einstellungen → Funktionen → Custom](/settings?s=custom&find=Auto%20mode) hat eine Zeile **Auto-Modus**, deren (i) den Auto-Modus mit denselben Worten beschreibt; dort gibt es nichts umzuschalten.

Auto in der Antigravity CLI (wo es kein eigenes hat) folgt denselben Regeln und derselben Prüfung: siehe [Was jeder Berechtigungsmodus bedeutet](/guide/sessions#what-each-permissions-mode-means).

## Die Sandbox für Befehle

Im Modus „Automatisch“ können die Befehle von Custom in einer Sandbox laufen: Sie dürfen Dateien nur im Ordner der Sitzung und in temporären Ordnern ändern, alles andere auf dem Computer ist schreibgeschützt. Das Netzwerk können sie weiterhin nutzen.

- Arbeitet die Sitzung in einem Git-Worktree oder in einem Unterordner eines Repositorys, bleibt auch der eigene Ordner des Repositorys beschreibbar, damit Git Commits anlegen kann.
- Die Caches von Paketmanagern wandern in einen temporären Ordner.

Wie die Sandbox aufgebaut wird, hängt von deinem Computer ab:

| Computer | Aufgebaut mit | Befehle dürfen Dateien ändern in |
| --- | --- | --- |
| **Linux** | bubblewrap | dem Ordner der Sitzung, dem temporären Ordner (`/tmp`) und dem eigenen Ordner des Repositorys |
| **Mac** | Seatbelt, die Sandbox, die zu macOS gehört | dem Ordner der Sitzung, den temporären Ordnern und dem eigenen Ordner des Repositorys |
| **Windows** | Low Integrity, ein Schutz von Windows | Ordnern, die dafür markiert sind (siehe unten) |

Unter Windows laufen Befehle mit niedriger Integrität (Low Integrity): Sie können alles lesen, aber Dateien nur in Ordnern ändern, die dafür markiert sind.

- Beim ersten Mal markiert Hydor den Ordner der Sitzung (und den eigenen Ordner des Repositorys), und die Markierung bleibt bestehen.
- Befehle bekommen einen eigenen temporären Ordner in `AppData\LocalLow\Hydor` für temporäre Dateien und Paket-Caches.
- Dein Home-Ordner, ein ganzes Laufwerk, Windows, Program Files und die Ordner für App-Daten werden nie markiert: In einem solchen Ordner laufen Befehle ohne die Sandbox.
- Die Git-Bash kann ihre Arbeitsdaten bei niedriger Integrität nicht mit deinen gewöhnlichen Bash-Fenstern teilen. Deshalb legt Hydor beim ersten Mal auch eine Kopie der Git-Programme für Befehle in der Sandbox an, in `AppData\Local\Hydor\sandbox`. Sie besteht aus Verknüpfungen auf dieselben Dateien und braucht daher keinen Platz, wenn Git auf demselben Laufwerk liegt.

Stößt ein Befehl an die Grenzen der Sandbox, wird Custom mitgeteilt, dass er in einer Sandbox lief. Custom arbeitet dann innerhalb dieser Grenzen oder sagt dir, was an anderer Stelle getan werden muss.

### Sandbox ein- oder ausschalten

Öffne [Einstellungen → Funktionen → Custom](/settings?s=custom&find=Sandbox%20for%20commands) und benutze den Schalter bei **Sandbox für Befehle**. Er ist standardmäßig an. Schalte ihn aus, wenn ein Werkzeug an anderer Stelle schreiben muss, zum Beispiel um etwas für das ganze System zu installieren. Die Änderung gilt für laufende Sitzungen nach etwa 15 Sekunden.

Kann die Sandbox nicht laufen, ist der Schalter ausgegraut und die Zeile nennt den Grund. Befehle laufen dann ohne Sandbox:

- **Linux**: bubblewrap ist nicht installiert oder kann nicht laufen (wie in manchen Containern).
- **Mac**: Seatbelt konnte nicht starten.
- **Windows**: Beim ersten Mal baut Hydor mit dem .NET Framework, das zu Windows gehört, ein kleines Hilfsprogramm. Außerdem braucht es Git für Windows (das Befehle ohnehin brauchen). Die Zeile sagt es, wenn eines von beiden fehlt oder das Hilfsprogramm nicht starten kann.

In den Modi „Fragen“ und „Änderungen akzeptieren“ nutzen Befehle die Sandbox nicht: Dort wartet jeder Befehl, der mehr tut als nur nachzusehen, auf dein OK oder auf eine Regel, die du mit **Immer erlauben** gespeichert hast.

### Vertrauliche Sitzungen

In einer [vertraulichen Sitzung](/guide/sessions#keep-a-session-confidential) läuft jeder Befehl ohne Netzwerk, in jedem Modus und unabhängig von diesem Schalter. So kann er weder das Internet noch deine anderen Computer noch die Server dieses Computers erreichen. Die Dateien bleiben so, wie der Modus sie vorsieht.

- Das funktioniert unter Linux (bubblewrap) und auf einem Mac (Seatbelt).
- Windows kann das Netzwerk auf diese Weise nicht kappen. Dort und überall, wo die Sandbox nicht laufen kann, fragt jeder Befehl vorher bei dir nach, in jedem Modus und ohne **Immer erlauben**.
- Custom wird informiert, und ein Befehl, der das Netzwerk zu nutzen versucht, erfährt, warum er fehlgeschlagen ist.

Unter Linux können netzwerkisolierte Befehle auch keine lokalen Unix-Sockets verbinden, die Anfragen über ein anderes Programm weiterleiten könnten. Private Pipes zwischen dem Befehl und seinen Kindprozessen funktionieren weiterhin. Die Dateirechte des gewählten Modus gelten weiterhin: Eine Netzwerksperre verhindert nicht, dass ein anderes Programm auf Dateien reagiert, die der Befehl schreiben kann.

## Custom ein Ziel geben

Custom hat dieselben Ziele wie jeder andere Agent: Die eigene Schleife der App treibt es Runde für Runde an, bis Prüfungen, denen du zugestimmt hast, erfüllt sind. Öffne das Menü der Sitzung (⋯) → **Ziel setzen** oder schalte auf der Startseite **Optionen** → **Ziel** ein, dann schlägt der Agent die Prüfungen vor, denen du zustimmen kannst.

In jeder Runde führt die App die Prüfungen selbst aus, behält die Runde oder macht sie rückgängig (in einem Worktree) und fragt dich an Wendepunkten, welchen Weg es gehen soll. Sie stoppt, wenn alle Prüfungen erfüllt sind, du sie stoppst oder ein Limit erreicht ist. Die ganze Geschichte mit den Bildschirmen steht in [Ziele](/guide/goals).

Für jeden Agenten gleich ist jetzt: die Vereinbarungskarte, die Prüfungen, die Rundenliste, die Fragen, deine Regeln und **Deine Entscheidung** sowie der Bericht. Die Eingabe von `/goal` in einer Custom-Sitzung bewirkt nichts Besonderes mehr: Es ist normaler Text. Zwei Dinge betreffen Custom:

- Eine **Gutachter**-Prüfung und die abschließende Prüfung beurteilt ein Modell, das an der Arbeit nicht beteiligt war. In einer [vertraulichen Sitzung](/guide/sessions#keep-a-session-confidential) ist das ein Modell auf diesem Computer. Gibt es keines, kann die Prüfung nicht laufen.
- Prüfbefehle laufen so wie die eigenen Befehle von Custom:
  - im Modus „Automatisch“ mit eingeschalteter **Sandbox für Befehle** innerhalb der Sandbox, beschränkt auf den Ordner der Sitzung;
  - in den anderen Modi so, wie seine eigenen Befehle laufen;
  - in einer vertraulichen Sitzung immer innerhalb der Sandbox ohne Netzwerk.
- Die Runden, die ein neues Ziel bekommt, stammen aus **Runden, die ein Ziel laufen darf** unter [Einstellungen → Funktionen → Ziele](/settings?s=goals). Das gilt für die Ziele aller Agenten, nicht nur für die von Custom.

Ziele, die Custom vor dieser Version laufen hatte, werden nicht übernommen: Setze ein neues.

Um zu ändern, wie viele Runden ein neues Ziel bekommt, öffne [Einstellungen → Funktionen → Ziele](/settings?s=goals&find=Rounds%20a%20goal%20may%20run) und wähle in der Zeile **Runden, die ein Ziel laufen darf** **10**, **30** oder **100**. Auf der Vereinbarungskarte kannst du eine andere Zahl festlegen, und der Agent kann ebenfalls eine vorschlagen.

## Lange Unterhaltungen und lange Ausgaben

Jedes Modell kann nur begrenzt viel auf einmal lesen (seinen Kontext). Custom verdichtet den Kontext selbstständig und behält dabei den vollständigen Verlauf der Unterhaltung, deshalb gibt es für Custom-Sitzungen keinen Button „Verdichten“:

```mermaid
flowchart TD
  A[Die Unterhaltung nähert sich der Grenze des Modells] --> B[Alte Werkzeugausgaben werden gelöscht]
  B --> C{Jetzt genug Platz?}
  C -- ja --> W[Die Arbeit geht weiter]
  C -- nein --> D[Das Modell fasst den früheren Teil in Notizen zusammen]
  D --> W
  W --> A
```

1. Nähert sich die Unterhaltung der Grenze (mit Platz für die Antwort), löscht Custom zuerst alte Werkzeugausgaben. Die Sitzung vermerkt: „Cleared old tool output to keep within the model's context.“
2. Reicht das nicht, fasst das Modell den früheren Teil in Notizen zusammen, mit denen die Arbeit weitergeht („Summarizing the earlier conversation to keep within the model's context…“). Beim nächsten Mal aktualisiert es diese Notizen, statt von vorn anzufangen. Dein Plan und die verwendeten Skills bleiben in beiden Fällen erhalten.

Meldet der Server eines Modells, dass die Unterhaltung zu lang ist, erfährt Custom die tatsächliche Grenze dieses Modells und verdichtet sofort. Nur die letzten paar Bilder gehen mit jeder Anfrage mit.

Was Memory Custom zu Beginn mitgegeben hat, bleibt während der Arbeit gleich, damit der Server des Modells wiederverwenden kann, was er von der Unterhaltung behalten hat. Das ist schneller und kostet weniger. Bei jedem Verdichten liest Custom das Memory für deine neueste Nachricht erneut (siehe [Womit ein Agent startet](/guide/memory#what-an-agent-starts-with)).

### Die Kontextanzeige

Der Ring neben dem Nachrichtenfeld zeigt in Prozent, wie voll der Kontext des Modells ist. Zeige darauf, um die Tokens und ihre Verwendung zu sehen. Ein Klick auf den Ring bewirkt in einer Custom-Sitzung nichts, da Custom selbstständig verdichtet. Sitzungen mit Claude Code und Codex behalten ihren Ring und **Verdichten** (siehe [Die Anzeigen lesen](/guide/sessions#read-the-meters-context-cache-and-speed)).

Unter **Optionen** (dem Chip unter dem Nachrichtenfeld) steht in der Zeile **Kontext** „42 % in Verwendung“ mit einem kleinen Pfeil. Mit einem Klick darauf blendest du die Aufschlüsselung ein oder aus; zunächst ist sie eingeklappt. Sie listet:

- **Anweisungen**, **Projektanweisungen**, **Memory**, **App-Funktionen**, **Skills**, **Werkzeuge** und **Unterhaltung**, jeweils mit ihren Tokens und einem schmalen Balken für ihren Anteil;
- ein Teil ohne Inhalt wird weggelassen.

Die Zahlen werden aus dem Text geschätzt und auf das skaliert, was der Server des Modells gezählt hat.

### Lange Ausgaben

Auch lange Ausgaben füllen die Unterhaltung nicht. Gibt ein Befehl, eine Seite oder ein Werkzeug mehr zurück als einen bestimmten Anteil des Kontexts des Modells, behält Custom alles in einer Datei im eigenen Ordner der Sitzung.

- Das Modell bekommt den Anfang und das Ende (bei einem Befehl überwiegend das Ende, wo Fehler auftauchen) und den Speicherort der Datei. Den Rest liest es in Teilen oder durchsucht ihn.
- Diese Dateien werden nach einer Woche gelöscht.

## Was das Modell liest

Vor deiner Nachricht bekommt das Modell in dieser Reihenfolge:

- die eigenen Regeln von Custom (wie es arbeitet, der Modus, der Ordner), die Anweisungen des Agenten und deine Agentenrichtlinien: **Anweisungen** in der Aufschlüsselung;
- die Anweisungen des Projekts, seine `AGENTS.md` oder `CLAUDE.md`: **Projektanweisungen**;
- was das [Memory](/guide/memory#what-an-agent-starts-with) für deine Anfrage bereithält: **Memory**;
- was die Funktionen der App sagen: wie Antworten aussehen, wie Keys und Passwörter aus dem Chat herausgehalten werden, wie aufgeräumt wird und wie die vollständig vorhandenen Werkzeuge zu benutzen sind (Bilder, Apps, der Browser, Dokumente und so weiter): **App-Funktionen**;
- seine Skills (**Skills**), nach Gruppen benannt: die des Projekts, deine, dann die Gruppen der Bibliothek wie Programmieren oder Dokumente;
  - Custom kann einen Skill über seinen Namen laden oder anhand der Arbeit nach einem suchen;
  - es übernimmt bis zu 200 Skills, davon höchstens 40 aus dem Projekt und von dir;
  - die Skills, die zu deiner ersten Nachricht passen, kommen mit ihrem jeweiligen Zweck;
- seine Werkzeuge, die vollständig vorhandenen und eine kurze Liste der übrigen: **Werkzeuge**.

Die Anweisungen einer Funktion zu ihren eigenen Werkzeugen kommen mit diesen Werkzeugen. Solange ein Werkzeug in der kurzen Werkzeugliste von Custom wartet, warten auch seine Anweisungen. Sie werden hinzugefügt, wenn das Modell das Werkzeug nachschlägt oder benutzt. Die Regeln, die unabhängig von den verwendeten Werkzeugen gelten, bleiben immer erhalten. Claude Code und Codex bekommen wie bisher alle Anweisungen der App zu Beginn.

Eine erste Nachricht an ein Modell mit kleinem Kontext ist daher kürzer als früher. Was jeder Teil braucht, steht in der Aufschlüsselung unter **Optionen**: siehe [Lange Unterhaltungen und lange Ausgaben](#long-conversations-and-long-output).

### Memory richtet sich nach dem Kontext des Modells

Ein Modell mit kleinem Kontext könnte seine Arbeit nicht erledigen, wenn das Memory einen festen Anteil beanspruchte. Deshalb schrumpft der Anteil des Memorys mit dem Fenster (die Zeile **Memory** der Aufschlüsselung zeigt, was es belegt):

| Kontext | Block des Memorys | Dein Profil | Notizen und Index | Mit deinen Nachrichten und Dateiänderungen |
| --- | --- | --- | --- | --- |
| Unter 12.000 Tokens | Höchstens 6 % des Kontexts | Die ersten 120 Wörter (es steht dabei, dass es nur der Anfang ist) | Höchstens drei Notizen, kein Index, keine Zeilen zu Wiki-Artikeln oder Plänen | Nichts hinzugefügt; dem Modell wird gesagt, dass es Notizen mit dem Memory-Werkzeug nachschlagen kann |
| Bis etwa 33.000 Tokens (nicht über OpenRouter) | Höchstens 6 % des Kontexts | Die ersten 400 Wörter | Höchstens fünf Notizen, ein kurzer Index, eine Zeile zu einem Wiki-Artikel und eine Planzeile | Höchstens eine Notiz zu einer Nachricht (600 Zeichen) und eine, wenn eine Datei gelesen oder geändert wird (350) |
| Größere Modelle | Alles, was [das Memory einem Agenten mitgibt](/guide/memory#what-an-agent-starts-with), ein kleiner Anteil ihres Kontexts | Alles | Alles | Alles |

- Als Richtwert: Der Block des Memorys umfasst etwa 1.700 Zeichen bei einem Modell mit 8.000 Tokens, 3.800 bei 32.000 und 7.300 bei 200.000.
- Eine Sitzung, die nur den Anfang deines Profils bekommen hat, kann es nicht neu schreiben: Das Modell sagt dir, was du ergänzen sollst, oder du bearbeitest es in [Einstellungen → Memory](/settings?s=memory&find=Your%20profile).
- Auch die Anweisungen des Wikis werden gekürzt: Custom bekommt immer einen kurzen Absatz zum Wiki-Memory, und wie man Quellen pflegt, das Wiki prüft und Pläne übernimmt, kommt nur, solange die Werkzeuge dafür angeboten werden.
- Nachdem Custom seine Unterhaltung verdichtet hat, wird der Checkpoint der Sitzung (siehe [Checkpoints](/guide/wiki-memory#checkpoints)) auf 8 % des Kontexts gekürzt, höchstens 16.000 Zeichen, mit Hinweis, wo der Rest zu lesen ist.

## Wie Custom mit schwächeren Modellen umgeht

Nicht jedes Modell ist im Umgang mit Tools so geübt wie Claude oder GPT. Custom fängt die häufigsten Ausrutscher ab und bringt das Modell wieder auf Kurs. Wenn es einen Durchgang aus einem dieser Gründe beendet, endet die Antwort mit „(Stopped: …)“.

### Ausrutscher, die abgefangen werden

- **Wiederholungen**: Derselbe Schritt, an dem sich seitdem nichts geändert hat, wird kein drittes Mal ausgeführt (das Modell erhält den Hinweis, das frühere Ergebnis zu verwenden); beim fünften Mal wird der Durchgang beendet.
- **Fehlschlagende Schritte**: Nach vier fehlgeschlagenen Schritten in Folge wird dem Modell gesagt, es solle innehalten und neu nachdenken; nach acht wird der Durchgang beendet.
- **Kreisläufe**: Schritte, die sich im Kreis drehen, bekommen den Hinweis, etwas anderes zu versuchen.
- **Unfertige Arbeit**: Ein Modell, das „Lass mich …“ sagt, ohne es zu tun, oder aufhört, obwohl Punkte seines Plans noch offen sind, wird jeweils einmal an die Arbeit zurückgeschickt. Hat es Code geändert, ohne die Prüfungen des Projekts auszuführen, wird es gebeten, sie auszuführen, bevor es fertig ist.
- **Länge**: Ein Durchgang umfasst höchstens 200 Schritte; bei 150 wird dem Modell gesagt, es solle den wichtigsten Teil abschließen. Eine Antwort, die durch das Längenlimit des Modells abgeschnitten wurde, wird in kürzeren Schritten fortgesetzt.
- **Aussetzer**: Bricht die Verbindung mitten in der Antwort ab oder ist der Server ausgelastet, wartet Custom und versucht es noch einige Male.
  - Startet die App neu (bei einem Update), während ein Schritt auf ein Modell deines Abos wartet, wird der Schritt nach der Rückkehr der App noch einmal angefragt.
  - Ein Durchgang, der wegen des Neustarts endete, sagt das, und eine Nachricht führt ihn weiter.

### Fehlerhafte Tool-Aufrufe

- **Defekte Tool-Aufrufe**: Als Text geschriebene Aufrufe werden gelesen und ausgeführt, Aufrufe mit fast richtigen Argumenten werden repariert, und ein falsch geschriebener Tool-Name wird dem richtigen zugeordnet oder mit der Liste der Tools beantwortet.
  - Eine Antwort, die ihre Aufrufe als Text schreibt, endet dort, wo ihre Aufrufe enden: Was ein Modell danach schreibt (erfundene Ergebnisse, weitere Aufrufe obendrauf, derselbe Aufruf noch einmal), wird weder ausgeführt noch behalten.
  - Aus einer Antwort werden höchstens sechs Aufrufe ausgeführt.
- **Modelle ohne Tool-Aufrufe**: Nimmt der Server eines Modells keine Tools entgegen, beschreibt Custom sie in den Anweisungen und liest die Aufrufe des Modells aus dem, was es schreibt.
- **Viele Tools**: Sind es viele (aus MCP-Servern und Verbindungen), sieht das Modell eine kurze Liste und schlägt die vollständige Beschreibung der Tools nach, die es braucht; die Anweisungen einer Funktion zu einem Tool kommen mit, wenn das Modell es nachschlägt oder verwendet (siehe [Was das Modell liest](#what-the-model-reads)).
- **Jede Modellfamilie** bekommt die vom Hersteller empfohlenen Einstellungen, das Bearbeitungsformat, mit dem sie trainiert wurde, und einen Denkaufwand, wo es einen gibt. Schritte, die nur lesen, laufen gleichzeitig, um Wartezeit zu sparen.

### Modelle mit kleinem Kontext

Ein Modell mit kurzem Kontext (etwa 32.000 Tokens oder weniger, nicht über OpenRouter) bekommt ein schlankeres Paket:

- keine Anleitung zu Antwort-UIs;
- eine Liste der Tools nur mit Namen und weniger Tools in voller Form (auch das Tool, das eine HTML-Seite anzeigt, wartet in der Liste);
- außerdem wird es gebeten, kleine Schritte zu machen.

### Claude und Grok über ihre Programme

Abo-Modelle von Claude und Grok antworten über ihre eigenen Programme, Schritt für Schritt. Die Modelle von Codex sind anders: Sie werden direkt über dein ChatGPT-Abo angefragt, mit den Tools von Custom als echten Tools.

- **Claude über Claude Code**: Anthropic erlaubt nur den eigenen Programmen, die Anmeldung eines Abos zu nutzen, daher antwortet ein Claude-Modell deines Abos über Claude Code selbst.
  - Die Tools von Custom werden in den Anweisungen beschrieben und Claude schreibt seine Tool-Aufrufe als Text, wie bei einem Modell ohne Tool-Aufrufe; jeder Schritt nutzt den Cache des vorigen weiter.
  - Claude Code kann eine Antwort nicht an ihren Tool-Aufrufen beenden, daher beendet Custom sie dort selbst und stoppt das Programm, bevor Claude erfundene Ergebnisse schreiben kann.
- **Grok über Grok Build**: xAI dokumentiert, Grok Build aus anderen Apps heraus zu betreiben, daher antwortet ein Grok-Modell deines Abos darüber, wie bei Claude: Die Tools von Custom werden in den Anweisungen beschrieben, Grok schreibt seine Tool-Aufrufe als Text, und Custom beendet die Antwort dort, wo ihre Aufrufe enden, und stoppt das Programm.
  - Grok Build macht mit jedem Schritt einen kleinen eigenen Aufruf für einen Titel, der ebenfalls dein Abo nutzt.
  - Bilder werden nicht mitgeschickt: Das Hilfsmodell beschreibt sie für Grok.
  - Ein xAI-API-Key stellt hier keine Modelle bereit, nur ein Grok-Abo.
  - Google-KI-Abos werden nie auf diese Weise bereitgestellt: Google erlaubt es nicht, dass sein Programm als Modell hinter einem anderen Agenten dient. Nutze daher die Antigravity CLI in einer eigenen Sitzung.

## Bilder für Modelle, die nicht sehen

Ein Modell, das Bilder verarbeitet, bekommt deine Bilder direkt. Das Modell eines Endpunkts gilt als eines, das das nicht kann, es sei denn, der Endpunkt gibt an, dass es Bilder verarbeitet, oder du stellst **Verarbeitet Bilder** in seiner [Zeile](/guide/agents-models#other-openai-compatible-endpoints) auf **Ja**. Bilder werden zuvor verkleinert, wenn dieser Computer ffmpeg oder ImageMagick hat.

Für ein Modell, das keine Bilder sieht, beschreibt das Hilfsmodell jedes Bild in Worten: was es zeigt, wo sich was befindet und jeden Text darin, genau abgeschrieben. Ein Screenshot deines Bildschirms, wenn Custom [deinen Computer benutzt](/guide/web#let-agents-use-your-computer), kommt außerdem mit der Angabe, wo sich jeder Button, jedes Feld, jeder Link und jedes Menü darauf befindet, damit das Modell weiß, wohin es klicken muss.

So richtest du es ein:

1. Öffne [Einstellungen → Agents → Modelle](/settings?s=models&find=Helper%20model).
2. Wähle in der Gruppe **Hilfsmodell** im Menü **Modell** eines, das mit „sees images“ markiert ist. „Automatisch“ geht nicht.

Ohne eines sagt Custom dem Modell, dass es ein Bild gibt, das es nicht sehen kann. In einer vertraulichen Sitzung beschreibt nur ein Hilfsmodell auf diesem Computer Bilder (ein Modell deiner Abos tut das nie).

## Verzweigen und Von hier aus bearbeiten

Custom-Sitzungen lassen sich wie Sitzungen von Claude Code und Codex verzweigen: Menü der Sitzung (⋯) → **Verzweigen**. Du kannst auch eine frühere Nachricht von dir mit **Von hier aus bearbeiten** ändern: Die Unterhaltung wird in einer Kopie von kurz vor dieser Nachricht fortgesetzt, und die bisherige wird archiviert.

Setze einen Haken bei **Dateien auf den Stand vor dieser Nachricht zurücksetzen**, um die Dateiänderungen seitdem rückgängig zu machen. Bei Custom betrifft das die Dateien, die seine eigenen Bearbeitungen geändert haben; was Befehle geändert haben, bleibt, wie es ist.

Custom speichert jede Unterhaltung auf der Festplatte, sodass sie nach einem Neustart der App weitergeht.

## Was Custom kostet

| Modelle | Was sie kosten |
| --- | --- |
| Über OpenRouter | OpenRouter meldet, was jeder Aufruf gekostet hat, und die Ausgaben der Sitzung beruhen darauf |
| Aus deinem Claude-, ChatGPT- oder Grok-Abo (unter **Deine Abos**) | Die Nutzung deines Abos, nicht Geld pro Token, daher zeigt eine Sitzung für diese Schritte 0 $ an |
| Auf diesem Computer (Ollama, vLLM) | Nichts |
| Andere Endpunkte | Die Tokens werden wie bei den anderen Agenten berechnet (siehe [Nutzung, Limits und Kosten](/guide/usage)) |

- **OpenRouter**: Claude-Modelle dort werden gebeten, die Unterhaltung in ihrem Cache zu halten, wie es die anderen von selbst tun, sodass jeder Schritt sie für etwa ein Zehntel des Preises wieder einliest.
  - Die Tools, die Custom angeboten werden, ändern sich höchstens einmal in einer Sitzung (die Tools für im Hintergrund laufende Befehle bleiben, sobald einer gelaufen ist), damit dieser Cache erhalten bleibt.
- **Deine Abos**: Deine angemeldeten Konten dieses Programms mit verbleibender Nutzung werden zuerst angefragt; eines, das sein Limit erreicht oder sich als abgemeldet erweist, gibt den Schritt an das nächste weiter (wenn **Bei erreichtem Limit das Konto wechseln** eingeschaltet ist).

Die Sitzung zeigt über dem Nachrichtenfeld die API-Kosten sowie Input-, Cache- und Output-Tokens an, auch ohne Ausgabenlimit. Die Kosten stammen aus der Antwort von OpenRouter oder aus dessen Generierungsdatensatz, falls die gestreamten Kosten fehlen; die eigenen Katalogpreise sind der Ersatz. Manuelle Preise sind nicht nötig.

Ein [Ausgabenlimit](/guide/usage#cap-what-a-session-spends) funktioniert auch für Custom-Sitzungen.

## Einstellungen → Funktionen → Custom

[Einstellungen → Funktionen → Custom](/settings?s=custom) („Auto-Modus und eine Sandbox für Befehle“) hat zwei Zeilen:

![Einstellungen → Funktionen → Custom: die Zeile Auto-Modus und der Schalter Sandbox für Befehle](images/custom-settings.webp)

- **Auto-Modus** (einer der Modi von Custom, neben Fragen, Änderungen akzeptieren, Voller Zugriff und Plan): Sein (i) sagt, was Auto durchlässt, was immer nachfragt und dass das Hilfsmodell die Prüfung übernimmt. Es gibt nichts zu schalten: Du wählst Auto pro Sitzung unter **Berechtigungen**.
- **Sandbox für Befehle** (im Auto-Modus ändern Befehle Dateien nur im Ordner der Sitzung und in /tmp unter Linux, in den temporären Ordnern auf einem Mac oder in einem eigenen temporären Ordner unter Windows; Voller Zugriff läuft ohne diese Sandbox und ohne Rückfragen zur Genehmigung): ein Schalter, standardmäßig eingeschaltet.
  - Ausgegraut, wenn die Sandbox hier nicht laufen kann (bubblewrap unter Linux, Seatbelt auf einem Mac, Git for Windows und das .NET Framework unter Windows), und die Zeile sagt, warum.

Die Modelle von Custom findest du unter [Einstellungen → Agents → Modelle](/settings?s=models), und das Modell, das die Prüfungen übernimmt, ist dort das **Hilfsmodell**.

## Einen Agenten fragen

- „Schalte die Sandbox für die Befehle im Auto-Modus von Custom aus.“
- „Gib neuen Zielen bis zu 100 Runden.“
- „Setze für meine Custom-Sitzung ‚Upload-Seite‘ ein Ziel: npm test läuft durch und Uploads von 2 GB funktionieren, und frag mich nur, wenn du nicht weiterkommst.“
- „Welches Hilfsmodell nutzt der Auto-Modus, und kann es Bilder sehen?“
- „Kann dieser Computer die Befehle meiner vertraulichen Sitzungen ohne Netzwerk ausführen?“
- „Füge Qwen3 Coder von OpenRouter hinzu, damit ich es mit Custom nutzen kann.“ (sobald dein OpenRouter-Key eingerichtet ist)
- „Zeige meine OpenRouter-Nutzung und -Kosten, ohne dass ich Modellpreise eingebe.“
- „Warum ist meine erste Nachricht an Custom bei einem lokalen Modell so lang?“
- „Wie voll ist der Kontext meiner Custom-Sitzung, und was nimmt am meisten Platz ein?“
- „Lass meine Custom-Sitzung auf Sonnet aus meinem Claude-Abo laufen statt über OpenRouter.“
- „Welches Modell ist für Custom Am besten, und können meine Custom-Sitzungen mit Automatisch starten?“
