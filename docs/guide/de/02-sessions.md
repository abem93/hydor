# Sitzungen

Codex zeigt einen aktiven Zug weiter als laufend an, wenn ein älterer Leerlaufstatus oder Abschluss eintrifft. Eine Startantwort, die erst nach einem schnellen Abschluss eintrifft, öffnet den beendeten Zug nicht erneut. So erscheint der Leerlaufstatus nicht zu früh, während der aktuelle Zug noch läuft.

Wenn das Protokoll eines abgeschlossenen Durchgangs verspätet eintrifft, erscheinen die Antwort und der abgeschlossene Zustand trotzdem zusammen. Ein neuer Durchgang hebt diesen Zustand für die neue Arbeit auf.

Eine Sitzung ist eine Unterhaltung mit einem Agenten in einem Ordner: Du sagst, was du möchtest, der Agent arbeitet, und du verfolgst mit, genehmigst, was er tun will, und steuerst ihn. Dieses Thema behandelt alles rund um Sitzungen: die Startseite und ihre Optionen, was du siehst, während ein Agent arbeitet, Nachrichten mitten in einer Runde und alles im Menü einer Sitzung, vom Forken und von Zielen bis zu Worktrees und zum Teilen.

Hydor hält laufende Sitzungen auch dann erreichbar, wenn dein Datenordner einen langen Pfad hat. Der Verlauf deiner Unterhaltung bleibt in diesem Ordner. Bei solchen langen Pfaden braucht der Start einer Sitzung unter macOS und Linux eine private temporäre Verbindung. Kann Hydor sie nicht anlegen, meldet die Sitzung einen Fehler, bevor die Arbeit beginnt.

![Eine Sitzung bei der Arbeit: die Schritte und Antworten des Agenten und eine Karte, die darum bittet, einen Befehl auszuführen](images/sessions.webp)

## Eine Sitzung starten

**Neue Sitzung** oben in der Seitenleiste öffnet die Startseite. Schreibe in das Nachrichtenfeld, was erledigt werden soll, prüfe die Einstellungen darin und drücke die Eingabetaste (oder **Starten**; auf dem Smartphone den runden Pfeil). Die Seite der Sitzung öffnet sich sofort, mit deiner Nachricht und dem Agenten bei der Arbeit daran (**Arbeitet**).

![Die Startseite mit Modell, Ordner und Optionen im Nachrichtenfeld](images/sessions-start.webp)

Wenn die Sitzung nicht starten kann, steht auf ihrer Seite der Grund, und **Zurück zur Startseite** legt deine Nachricht (und alles, was du angehängt hast) wieder ins Feld.

Wenn die Verbindung abbricht, bevor die App antwortet (dein Smartphone ist in den Ruhezustand gegangen oder das Netzwerk hat gewechselt), zeigt die Seite **Verbindung wird wiederhergestellt…** und fragt, sobald es geht, die App, was aus deiner Nachricht geworden ist: Die Sitzung öffnet sich, wenn sie gestartet wurde, und eine Sitzung startet nie zweimal. Bleibt die App etwa eine Minute lang unerreichbar, steht auf der Seite **Die App konnte nicht erreicht werden**; **Erneut versuchen** fragt noch einmal nach.

Kurz nach dem Start bekommt die Sitzung ihren Titel: ein paar Worte dazu, worum du gebeten hast („Wochenendreise nach Lissabon“, „Checkout-Tests reparieren“). Das Hilfsmodell ([Einstellungen → Agenten → Modelle](/settings?s=models&find=Helper%20model)) schreibt ihn nebenbei, ohne dass in der Unterhaltung etwas davon zu sehen ist.

- **Wo er erscheint**: in der Seitenleiste, in der Kopfzeile der Sitzung und im Suchfeld (in der Seitenleiste erscheinen seine Wörter nacheinander anstelle derer deiner Nachricht). Auch Claude Code und Codex erhalten ihn für ihre eigenen Listen.
- **Bis er da ist**, und wenn das Hilfsmodell nicht antworten kann, steht der Anfang deiner Nachricht an seiner Stelle.
- **Dein eigener Titel**: Einen Titel, den du der Sitzung selbst mit **Umbenennen** gibst, wird nie ersetzt.
- **Eine vage erste Nachricht** (nur ein Link, „hi“, „weiter“, ein eingefügter Fehler ohne eigene Worte von dir oder weniger als vier Wörter) bekommt einmal eine zweite Benennung, nach der ersten Antwort des Agenten, aus deiner Nachricht und dieser Antwort.
  - Das ist eine weitere kurze Frage an das Hilfsmodell, und es gibt keinen zweiten Versuch.
  - Ein Titel, den du oder der Agent dazwischen gesetzt hast, bleibt bestehen.
- **Regeln für Titel**: In den [**Titelregeln**](/settings?s=general&find=Title%20rules) kannst du dem Hilfsmodell in Worten sagen, wie es Sitzungen benennen soll (ein Datum davor, eine Ticketnummer, eine Sprache), und ein Projekt kann eigene Regeln hinzufügen (siehe [Einstellungen](/guide/projects#settings)). Sie gelten für die erste und die zweite Frage.
- **Vertrauliche Sitzungen**: Eine [vertrauliche Sitzung](#keep-a-session-confidential) wird nur aus ihren ersten Wörtern oder von einem Hilfsmodell auf diesem Computer benannt, und nie ein zweites Mal.
- **In der Seitenleiste** steht die Sitzung ab dem Moment, in dem du sie sendest, ganz oben unter **Aktiv** (**Wird gestartet**).

Während die Sitzung startet, kannst du eine weitere Nachricht schreiben und sie senden, sobald du bereit bist.

Im Nachrichtenfeld wählst du **Modell** und **Ordner** oder **Projekt**. Am Desktop steht die Programmauswahl **Ausführungsumgebung** direkt vor **Modell**. Dieselbe Auswahl findest du auf allen Geräten auch unter **Optionen → Ausführungsumgebung**. Auf dem Smartphone öffnen sich diese Menüs vom unteren Bildschirmrand. Unter **Optionen** findest du außerdem **Agent**, **Aufwand**, **Berechtigungen** und die weiteren Einstellungen.

### Den Agenten und sein Modell wählen

Unter **Optionen → Ausführungsumgebung** findest du die Programme, die du nutzen kannst, und wählst, wo sie laufen.

- **Claude Code**: der Agent von Anthropic, mit einem Claude-Tarif oder einem API-Key.
- **Codex**: der Agent von OpenAI, mit einem ChatGPT-Tarif oder einem API-Key.
- **Custom**: der eigene Agent der App, für jedes Modell: von OpenRouter, Ollama oder vLLM. Siehe [Custom, der eigene Agent der App](/guide/custom).
- Jeder andere Agent, den du hinzugefügt hast und der ACP spricht (Gemini CLI, OpenCode, Qwen Code, Goose …), mit seinem Befehl unter dem Namen.

Ein Claude Code oder Codex, bei dem du nicht angemeldet bist, wird so behandelt:

- Er steht ausgegraut da, mit **Nicht eingerichtet**: Er lässt sich nicht auswählen, und **Einrichten** daneben öffnet [Einstellungen → Agenten → Konten](/settings?s=accounts), wo du dich anmeldest.
- Wenn an einer Stelle schon er ausgewählt war, bleibt die Auswahl bestehen: **Ausführungsumgebung** zeigt ihn mit einem gelben Punkt (**Nicht eingerichtet**, wenn du darauf zeigst), eine Zeile unter dem Feld nennt den Grund, und nichts startet, bis du dich anmeldest oder etwas anderes wählst. Hydor tauscht nie von selbst ein anderes Programm ein.
- Beim ersten Mal, bevor du etwas gewählt hast, ist **Ausführungsumgebung** Claude Code, wenn du dort angemeldet bist, sonst Codex, sonst Custom.

Wenn **Ausführungsumgebung** auf Custom steht und Custom noch kein Modell hat (keines hinzugefügt und kein Claude-, ChatGPT- oder Grok-Tarif angemeldet), sagt das eine Zeile unter dem Feld, und die Nachricht lässt sich nicht senden: **Modell hinzufügen** öffnet [Einstellungen → Agenten → Modelle](/settings?s=models), und **Claude Code oder Codex einrichten** öffnet [Einstellungen → Agenten → Konten](/settings?s=accounts).

Ganz unten öffnet **Modelle für Custom** die [Einstellungen → Modelle](/settings?s=models) und **Agenten hinzufügen oder verwalten** die [Einstellungen → Weitere Agenten](/settings?s=agents). Siehe [Agenten, Konten und Modelle](/guide/agents-models).

**Modell** steht zunächst auf **Automatisch**: Die Sitzung startet mit dem Modell der Leistungsstufe „Am besten“, ihr Haupt-Agent übergibt klar abgegrenzte Teile an Subagents auf günstigeren Leistungsstufen und kann selbst auf das Modell von Max wechseln, wenn sich ein Problem als zu schwer erweist (siehe [Leistungsstufen: ein Modell für jede Art von Aufgabe](/guide/agents-models#tiers-a-model-for-each-kind-of-job)). Darunter listet das Menü nur die eigenen Modelle des gewählten Agenten, die aller seiner angemeldeten Konten zusammen:

- Der Standard des Agenten ist mit „default“ markiert.
- Ältere Versionen eines Modells warten hinter „2 ältere Modelle“.
- Eine lange Liste hat ein Feld **Modelle suchen** (die Eingabetaste wählt den ersten Treffer).
- Custom listet die Modelle, die du in Einstellungen → Modelle hinzugefügt hast. Ein anderer ACP-Agent listet die Modelle, die er beim letzten Start angeboten hat, und der Chip erscheint, sobald er gelaufen ist.

### Einen Ordner, ein Projekt oder einen neuen Aufgabenordner wählen

Der Chip **Ordner** zeigt, wo der Agent arbeitet. Sein Menü („Projekt oder Ordner zum Arbeiten“) hat ein Feld, **Projekt oder Ordner suchen oder Pfad eingeben**, über zwei kurzen Listen, jede Zeile mit ihrem Ort:

- **Projekte**: deine Projekte nach Namen, die fünf zuletzt bearbeiteten (und das gewählte), jeweils mit ihrem Ordner.
  - Wählst du eines, werden der Ordner des Projekts, sein Agent und seine Richtlinien für die Sitzung übernommen; der Chip zeigt dann **Projekt** und den Namen des Projekts.
  - Eine Gruppe von Projekten funktioniert genauso, mit allen ihren Projekten.
  - **Neu** am Ende der Überschrift erstellt ein Projekt (Sitzungen, Dateien und Memory zusammen) und wählt es aus. Siehe [Projekte und Wissen](/guide/projects) und [Agentenrichtlinien](/guide/guidelines).
- **Ordner**: der verwendete Ordner und die drei zuletzt gewählten Ordner, jeweils mit dem Ordner, in dem sie liegen. **Durchsuchen** am Ende der Überschrift listet die Ordner in deinem Home-Ordner.
- **Neuer Aufgabenordner** („ein frischer in ~/Hydor“): ein frischer Ordner für diese Aufgabe, benannt nach dem Tag und ein paar Wörtern deiner Nachricht (etwa `2026-11-01-plan-trip-lisbon`), in `~/Hydor`, sofern du in den [Aufgabenordnern](/settings?s=assistants&find=Task%20folders) (Einstellungen → Funktionen → Deine Agenten) keinen anderen Ort festgelegt hast.

Der eigene Ordner eines Projekts ist das Projekt: Das Menü listet ihn nur als Projekt, und eine Sitzung, die darin gestartet wird, arbeitet im Projekt, auch wenn auf der Startseite der Ordner statt des Projekts gewählt war.

Das Menü öffnet sich über oder unter dem Chip, dort, wo mehr Platz ist, und passt ohne Scrollen hinein: In einem kleinen Fenster zeigt es weniger Ordner, dann weniger Projekte, und eine Zeile wie „2 weitere“ unter den Projekten bringt den Rest zurück.

Tippe in das Feld, um mehr zu finden:

- Ein Name findet passende Projekte sowie Ordner unter den zuletzt verwendeten, im verwendeten Ordner und in deinem Home-Ordner. Der Ordner eines Projekts, der über seinen Namen gefunden wird, erscheint als das Projekt.
- Ein Pfad (`~/code/` oder `code/` ab deinem Home-Ordner) listet die Ordner dort auf, wie es **Durchsuchen** tut. Der Pfeil am Ende des Felds geht einen Ordner nach oben; das Kreuz oder die Escape-Taste führt zurück zu den Listen.
- ↑ ↓ und die Eingabetaste wählen aus. Die Tabulatortaste oder der Pfeil am Ende einer Zeile listet die Ordner darin auf.

Liegt der Ordner in einem Git-Repository (und du hast keinen neuen Aufgabenordner gewählt), endet das Menü mit einem Schalter: **Neuer Worktree von main** (oder welcher Branch gerade ausgecheckt ist), „Ein neuer Branch, in einer Kopie von“ dem Repository. Ist er eingeschaltet, arbeitet die Sitzung in einer eigenen Kopie auf einem neuen Branch; der Chip zeigt „· neuer Worktree“. Siehe [In einem Worktree arbeiten](#work-in-a-worktree).

Ob eine Sitzung standardmäßig einen neuen Aufgabenordner bekommt, hängt vom Agenten ab: Die meisten starten in einem, außer du wählst einen Ordner; der Programmierer arbeitet in dem Ordner, den du wählst, und ein Agent eines Projekts in diesem Projekt.

### Einen Agenten wählen

Unter **Optionen → Agent** legst du fest, als wer die Sitzung arbeitet:

- **Allgemein** (bis du einen anderen wählst; in einem Projekt mit eigenem Agenten dieser Agent).
- **Forscher**, **Schriftsteller**, **Programmierer**, **Nachhilfelehrer**, **Planer**, **Analyst** oder **App builder**.
- Einer von deinen, unter **Eigene** (die, die überall funktionieren, und die des gewählten Projekts).

Zeige auf einen, um zu lesen, was er tut und welches Programm und Modell er verwendet. Wenn du einen wählst, können auch das Programm, das Modell und die Berechtigungen übernommen werden, die er vorschlägt (das Modell seiner Leistungsstufe, wenn er mit einer denkt), und seine verbundenen Konten eingeschaltet werden. **Agenten erstellen oder ändern** öffnet die [Agentenseite](/agents). Siehe [Agenten](/guide/agents).

### Optionen: Aufwand, Berechtigungen und mehr

**Optionen** enthält den Rest. Der zugehörige Chip zeigt „Optionen“ oder nennt, was du abweichend vom Üblichen eingestellt hast, etwa „Hoch Aufwand · Plan · $5.00 Limit“. Auf einem Computer endet das Menü mit einem Hinweis: Mit Shift+Tab im Nachrichtenfeld wechselst du die Berechtigungen.

![Das Menü „Optionen“ auf der Startseite mit Ausführungsumgebung, Agent, Aufwand, Berechtigungen und weiteren Einstellungen](images/sessions-options.webp)

- **Aufwand**: wie intensiv das Modell nachdenkt.
  - **Standard** verwendet den Wert des Modells selbst, danach folgen die Stufen, die das Modell anbietet: **Niedrig** (schnelles, leichtes Nachdenken), **Mittel** (ausgewogen), **Hoch** (tieferes Nachdenken), **Xhigh** (besonders tiefes Nachdenken), **Max** (maximales Nachdenken) und bei einigen Modellen **Minimal**, **Keine** oder **Ultra**.
  - Custom bietet ihn für ein Modell deines Claude-, ChatGPT- oder Grok-Tarifs an (die Aufwandsstufen, die das zugehörige Programm dafür auflistet), für ein [OpenRouter-Modell](/guide/agents-models#effort-for-openrouter-models), das nachdenkt (dort ist **Standard** gleich Mittel), und für das [Modell eines Endpunkts](/guide/agents-models#other-openai-compatible-endpoints), das nachdenkt (Niedrig, Mittel und Hoch oder die Stufen, die du dafür festlegst).
  - Andere ACP-Agenten bieten ihn an, wenn sie Stufen auflisten; Modelle ohne Stufen haben keinen.
- **Berechtigungen**: was der Agent tun darf, ohne vorher bei dir nachzufragen. Jeder Agent hat eigene Modi; siehe [Was die einzelnen Berechtigungsmodi bedeuten](#what-each-permissions-mode-means).
  - Mit Shift+Tab im Nachrichtenfeld wechselst du zum nächsten.
  - Der Wechsel gilt sofort – offene Genehmigungskarten werden fortgesetzt, wenn der neue Modus sie erlaubt – und betrifft auch die aktuellen und künftigen Hydor-Subagenten der Sitzung.
- **Konto**: erst wenn dem Agenten zwei oder mehr Konten zur Auswahl stehen (Claude Code, Codex oder Grok Build, mit einem weiteren Konto aus [Einstellungen → Agenten → Konten](/settings?s=accounts&find=Accounts)).
  - **Automatisch** („Das mit der meisten verbleibenden Nutzung“), die erste Zeile und der Standard, startet die Sitzung auf einem angemeldeten Konto mit verbleibender Nutzung, zuerst auf dem am wenigsten genutzten.
  - Wähle stattdessen ein Konto aus, starten neue Sitzungen darauf, solange es sie aufnehmen kann; jedes hat eine Zeile, die zeigt, wie viel davon genutzt ist.
  - **Konten verwalten** öffnet die Einstellungen.
- **Vertraulich**, ein Schalter mit Schloss („Nur Modelle auf diesem Computer. Nichts verlässt ihn.“): für ein Paper, das du begutachtest, Patientendaten oder den Code eines Kunden. **Ausführungsumgebung** wird zu **Custom** und **Modell** zum besten hier installierten Modell. Siehe [Eine Sitzung vertraulich halten](#keep-a-session-confidential).
- **Memory**: nur solange Memory in den Einstellungen aktiviert ist. **Ein** nutzt und ergänzt, was Agenten sich merken; **Für diese Sitzung deaktiviert** startet frisch und behält nichts davon. Siehe [Memory](/guide/memory).
- **Ausgabenlimit**: das Meiste, was diese Sitzung ausgeben darf, zu API-Preisen.
  - Gib einen Betrag ein und drücke **Set**, oder wähle $1, $5, $10 oder $25; **Keine Obergrenze** hebt es auf.
  - Die Sitzung hält am Limit an, bis du es erhöhst, und fragt unterwegs bei 50 % und 80 % davon nach, sofern du das nicht änderst. Siehe [Nutzung, Limits und Kosten](/guide/usage#cap-what-a-session-spends).
- **Regeln**: wie viele Regeln die Sitzung erreichen („2 Regeln“ oder **Keine**) und ob dieser Agent manche davon hier nicht durchsetzen kann. Es öffnet die Regeln der Sitzung, in denen du eigene hinzufügst und einen Schritt testest. Siehe [Regeln: was Agenten dürfen](#rules-what-agents-may-do).
- **Schwarm**: **Aus**, **Schwarm** oder **Kampagne**.
  - **Schwarm**: Ein leitender Agent teilt die Aufgabe in Lösungsansätze auf und startet für jeden ein Mitglied, wobei so viele gleichzeitig arbeiten, wie **Schwarm-Größe** erlaubt ([Einstellungen → Funktionen → Subagenten](/settings?s=children&find=Swarm%20size)). Die Mitglieder teilen ihre Funde auf einem Board und schreiben einander. Für schwierige Probleme; er kostet ein Mehrfaches dessen, was ein einzelner Agent kostet.
  - **Kampagne** („Eine große Änderung in Teilen, jeweils in einem Worktree“): Der leitende Agent teilt eine große Änderung in Teile auf, die Mitglieder setzen jeweils einen Teil mit seinen Tests auf einem eigenen Branch um, und der leitende Agent führt sie zusammen. Der Ordner muss ein Git-Repository sein (siehe [Kampagnen](/guide/engineering#campaigns-a-big-change-in-many-parts)).
- **Forschung**: **Aus** oder **Tiefgehende Recherche**: Der Agent plant die Suchen, schickt Forscher los, die je einen Teil übernehmen, prüft wichtige Aussagen anhand von zwei Quellen und liefert einen Bericht mit Quellenangaben.
  - Lege **Gleichzeitig aktive Forscher** (1 bis 8), **Runden** (1 bis 5), **Suchanfragen insgesamt** (10 bis 500) und **Der Bericht** (**Seite** oder **Word**) fest.
- **Ziel**: **Aus** („Der Agent arbeitet, bis er glaubt, fertig zu sein“) oder **Bis es fertig ist** („Er arbeitet Runde um Runde, bis Prüfungen, denen du zustimmst, erfüllt sind“); der Chip „Optionen“ zeigt dann „Zielmodus“.
  - Deine erste Nachricht ist das Ziel, der Agent überlegt zuerst, wie es sich prüfen lässt, und zeigt es dir, und nichts startet, bevor du zustimmst.
  - Unter **Wie oft es dich fragt** wählst du, wie oft er nachfragt, welchen Weg er nehmen soll.
  - Es funktioniert mit jedem Agenten, kostet viele Durchgänge und hält an den Limits an, denen du zustimmst (Runden, Geld, Zeit). Siehe [Ziele](/guide/goals).
- **Arena**: **Aus** oder **Modelle vergleichen**: Dieselbe Nachricht geht auch an ein oder zwei weitere Modelle, die du ankreuzt (ein Feld **Modell suchen** hilft in einer langen Liste), jeweils in einer eigenen Sitzung im selben Ordner.
  - Du vergleichst die Antworten und behältst die beste; die anderen werden archiviert.
  - In einem Git-Repository aktivierst du im Ordnermenü **Neuer Worktree**, damit jedes Modell an einer eigenen Kopie arbeitet.

Manche Optionen schließen sich gegenseitig aus:

- Schwarm (oder eine Kampagne) und tiefgehende Recherche leiten beide Hydor-Subagenten an, daher schaltet das Einschalten der einen die andere aus.
- **Ziel** passt zu einem Schwarm (sein leitender Agent hat das Ziel: [Ein Ziel für einen Schwarm](/guide/goals#a-goal-for-a-swarm)), aber nicht zu einer Kampagne, tiefgehender Recherche oder der Arena. Wenn du **Ziel** einschaltest, werden diese ausgeschaltet; schaltest du eine davon ein, wird das Ziel ausgeschaltet; und eine Sitzung, die eine davon leitet, kann kein Ziel haben (ihr Menü enthält kein **Ziel setzen**).
- **Vertraulich** schaltet Schwarm, tiefgehende Recherche und die Arena aus, und das Einschalten einer davon schaltet „Vertraulich“ aus (ein Ziel kann in einer vertraulichen Sitzung laufen).

Schwarm, tiefgehende Recherche, die Arena und ein Ziel werden nicht für die nächste Sitzung übernommen, da sie mehr kosten; die Forschungswerte und Arena-Modelle, die du gewählt hast, bleiben in diesem Browser erhalten, falls du sie wieder einschaltest. Siehe [Tiefgehende Recherche, zweite Meinungen und mehrere Agenten](/guide/research).

### Was die einzelnen Berechtigungsmodi bedeuten

Jedes Programm hat eigene Modi. Wähle einen unter **Optionen → Berechtigungen** oder wechsle mit Shift+Tab zum nächsten.

**Claude Code**

| Modus | Was der Agent tun darf |
| --- | --- |
| Fragen (Standard) | Fragt vor Änderungen und Befehlen, die in seinen Einstellungen nicht erlaubt sind |
| Änderungen akzeptieren | Bearbeitet Dateien frei, fragt vor anderen Befehlen |
| Automatisch | Eine Sicherheitsprüfung genehmigt Routineaktionen und fragt dich bei riskanten |
| Plan | Liest und plant nur und schlägt dann einen Plan vor, den du genehmigst |
| Bypass | Fragt nie (voller Zugriff) |

**Codex**

| Modus | Was der Agent tun darf |
| --- | --- |
| Plan | Bespricht und plant zuerst; kann dir Rückfragen stellen |
| Nur lesen | Liest Dateien und antwortet; fragt, bevor er etwas ändert |
| Automatisch (Standard) | Bearbeitet Dateien und führt Befehle in seinem Ordner aus; fragt, bevor er darüber hinausgeht |
| Automatische Prüfung | Wie Automatisch, aber ein Prüfer-Agent beantwortet seine Genehmigungsanfragen |
| Voller Zugriff | Keine Sandbox und keine Genehmigungen |

In Docker kann die eigene Sandbox von Codex nicht starten, daher ist dort **Voller Zugriff** der Standard, und das Menü nennt den Grund.

**Custom**

| Modus | Was der Agent tun darf |
| --- | --- |
| Fragen (Standard) | Fragt vor dem Bearbeiten von Dateien und vor dem Ausführen von Befehlen; Umsehen läuft frei |
| Änderungen akzeptieren | Bearbeitet Dateien im Ordner frei, fragt vor dem Ausführen von Befehlen |
| Automatisch | Routineschritte laufen weiter; eine schnelle Prüfung fragt dich bei riskanten |
| Voller Zugriff | Führt Werkzeuge und Befehle ohne Genehmigungsabfragen und ohne die Befehls-Sandbox aus, mit den Berechtigungen deines Computerkontos |
| Plan | Liest und plant nur: keine Änderungen, keine Befehle |

Außerhalb von „Voller Zugriff“ fragt Custom dich vor riskanten Befehlen. In „Fragen“, „Änderungen akzeptieren“ und „Plan“ fragt es auch, bevor es Dateien außerhalb des Ordners oder Dateien mit Keys oder Passwörtern liest oder ändert; in „Automatisch“ beurteilt die schnelle Prüfung diese zuerst. Siehe [Custom, der eigene Agent der App](/guide/custom).

**Antigravity CLI**

| Modus | Was der Agent tun darf |
| --- | --- |
| Fragen (Standard) | Fragt vor Änderungen und Befehlen sowie vor dem Lesen außerhalb des Ordners, wie es seine eigenen Einstellungen vorsehen |
| Änderungen akzeptieren | Bearbeitet Dateien im Ordner frei, fragt vor dem Ausführen von Befehlen |
| Automatisch | Routineschritte laufen weiter; eine schnelle Prüfung fragt dich bei riskanten |
| Plan | Plant zuerst und wartet auf dein Okay |
| Bypass | Fragt nie (voller Zugriff) |

**Grok Build** hat dieselben Modi **Fragen**, **Änderungen akzeptieren** und **Bypass**. Es plant von selbst, wenn es das für nötig hält, daher gibt es keinen **Plan** zur Auswahl, und es hat kein **Automatisch**.

**Andere ACP-Agenten** bieten ihre eigenen Modi an, die aufgelistet werden, sobald der Agent gelaufen ist.

Einige Dinge gelten für jedes Programm:

- **Wechseln**: Du kannst jederzeit wechseln, auch mitten in einem Durchgang. **Bypass** lässt einen Schritt, der auf eine Karte wartet, weiterlaufen; bei jedem anderen Modus fragt der nächste erneut.
- **Bypass in Antigravity CLI und Grok Build**: Keines der beiden Programme bietet anderen Apps einen Modus, der nie fragt, daher beantwortet Hydor in **Bypass** ihre Anfragen selbst, jeweils mit Ja. Eine Frage an dich wird weiterhin angezeigt.
- **Automatisch außerhalb von Custom**: Es ist das eigene von Antigravity CLI, wo es eines anbietet (dafür muss seine Terminal-Sandbox auf diesem Computer laufen). Anderswo ist es das von Hydor: Es richtet sich nach [den Regeln und der schnellen Prüfung des Automatisch-Modus von Custom](/guide/custom#auto-mode), und was diese rundweg stoppen würde, wird zu einer Karte für dich.

### Eine Sitzung vertraulich halten

Manche Arbeit darf deinen Computer nicht verlassen: ein Paper, das du zur Begutachtung bekommen hast (die meisten Konferenzen und Fachzeitschriften verbieten, eine Einreichung an eine Online-KI zu geben), Patienten- oder Kundendaten oder der Code eines Unternehmens, an dem du unter Vertraulichkeitsvereinbarung arbeitest. Eine vertrauliche Sitzung läuft auf einem Modell auf diesem Computer, und nichts davon wird irgendwohin gesendet.

1. Öffne auf der Startseite **Optionen** und schalte **Vertraulich** ein („Nur Modelle auf diesem Computer. Nichts verlässt ihn.“). Der Chip zeigt dann „Vertraulich“.
2. **Ausführungsumgebung** wird zu **Custom** und **Modell** zum besten hier installierten Modell; solange der Schalter an ist, bieten ihre Menüs nur diese an. Gibt es noch keines, steht das dort: Unter [Einstellungen → Agenten → Modelle](/settings?s=models) installierst du die für diesen Computer vorgeschlagenen mit einem Klick.
3. Schreibe, was du möchtest, hänge das Paper an oder wähle seinen Ordner und drücke Enter. Zum Beispiel: „Begutachte die angehängte Einreichung als NeurIPS-Gutachter: Zusammenfassung, Stärken, Schwächen, Fragen an die Autoren und eine Bewertung.“

Modelle auf diesem Computer sind die von Ollama und vLLM hier sowie Endpunkte, deren Adresse dieser Computer oder dein privates Netzwerk ist: `localhost`, `127.0.0.1`, `::1`, `10.…`, `192.168.…`, `172.16.…` bis `172.31.…` oder ein Name, der auf `.local` endet (siehe [Ollama, vLLM oder einen anderen Endpunkt verbinden](/guide/agents-models#connect-ollama-vllm-or-another-endpoint)). Die Cloud-Modelle von Ollama, deren Namen auf „cloud“ enden, laufen auf ollama.com und zählen nicht. Die Startseite lässt den Schalter für deine nächsten Sitzungen eingeschaltet, bis du ihn ausschaltest.

Eine vertrauliche Sitzung hat ein Schloss neben ihrem Titel, in ihrer Kopfzeile und in der Seitenleiste, und ihr Nachrichtenfeld hat einen ruhigen grünen Rand; eine Zeile über dem Feld erklärt, was das bedeutet, bis du sie schließt. Klicke auf das Schloss, um zu sehen, was ein- und ausgeschaltet ist.

- **Aus**:
  - Websuche und Webseiten, der Browser und dein Bildschirm;
  - Verbundene Apps sowie deine Keys, Apps, Veröffentlichung und Geplante Aufgaben;
  - Erstellen, Finden oder Bearbeiten von Bildern, Zeichnungen, Plots, Videos oder Audio;
  - Modelle anderswo (tiefgehende Recherche, Schwarm und die Arena; eine [zweite Meinung](/guide/research) kommt nur von einem Modell eines anderen Herstellers auf diesem Computer);
  - die Übergabe der Unterhaltung an einen anderen Agenten und das Speichern von allem im Memory;
  - das Exportieren einer Seite als Datei (exportiere sie selbst aus der Seite).
- **Befehle ohne Netzwerk**: Die Befehle des Agenten laufen in jedem Berechtigungsmodus vom Netzwerk abgeschnitten, sodass nichts heruntergeladen, aus dem Internet installiert, gepusht oder gesendet werden kann.
  - Wenn das System das Anlegen einer Netzwerkverbindung verweigert, erinnert das Befehlsergebnis den Agenten auch daran, dass diese Sitzung keinen Netzwerkzugriff hat.
  - Wo das nicht möglich ist (Windows, einige Container), fragt jeder Befehl vorher bei dir nach, egal welcher Modus, und der Hinweis am Schloss sagt das.
  - Unter Linux können netzwerkisolierte Befehle auch keine lokalen Unix-Sockets verbinden, die Anfragen über ein anderes Programm weiterleiten könnten. Private Pipes zwischen dem Befehl und seinen Kindprozessen funktionieren weiterhin. Die Dateirechte des gewählten Modus gelten weiterhin: Eine Netzwerksperre verhindert nicht, dass ein anderes Programm auf Dateien reagiert, die der Befehl schreiben kann.
- **Weiterhin ein**:
  - die Dateien im Ordner und Dokumente (auf diesem Computer gelesen);
  - die Seiten, Bilder und Dateien, die du behalten hast, und die Suche in den [KI-Chats, die du aufbewahrst](/guide/web#ai-chat-sites);
  - Screenshots, die er dir aus Dateien zeigt, und Gemeinsames Wissen;
  - deine Memory-Notizen und dein Profil (gelesen, nie ergänzt);
  - Hydor-Subagenten, die ebenfalls vertraulich sind;
  - Antwort-UIs (ohne Bilder oder Karten aus dem Web).
- **Nichts darüber wird nach außen gesendet**:
  - Ihr Titel stammt vom Hilfsmodell, wenn es auf diesem Computer läuft, sonst aus den ersten Worten deiner Nachricht;
  - Benachrichtigungen sagen nur „Eine vertrauliche Sitzung“ und ob sie fertig ist, dich braucht oder fehlgeschlagen ist;
  - es gibt keinen schreibgeschützten Link, keinen Pull-Request aus ihrem Menü und keine Automatisierung oder App, die daraus entsteht;
  - Agenten in anderen Sitzungen und Agenten anderswo können sie nicht lesen;
  - ihre Antworten zeigen keine Bilder aus dem Web, und die Seiten, die sie zeigt, laden nichts von irgendwoher (ein Diagramm, das eine Bibliothek aus dem Web braucht, wird also nicht gezeichnet);
  - Diktieren funktioniert nur mit Spracherkennung auf diesem Computer ([Einstellungen → Funktionen → Stimme](/settings?s=voice)), und Antworten werden nur mit einer Stimme auf deinem Gerät vorgelesen.
- **Sie bleibt vertraulich**: Forks und **Von hier aus bearbeiten** sind ebenfalls vertraulich, und sie lässt sich nicht ausschalten, damit das Gesagte dort bleibt, wo es ist. Starte für Arbeit, die den Computer verlassen darf, eine neue Sitzung.

Was sie nicht versprechen kann: Hydor prüft, wo der Server eines Modells steht, nicht, was dieser Server tut. Ein Endpunkt, den du in deinem Netzwerk einrichtest und der Anfragen an einen Online-Dienst weiterreicht, ist deshalb trotzdem online.

Was du aus der Sitzung kopierst oder von anderswo selbst öffnest oder sendest (ein Link in einer Antwort, eine von ihr erstellte Seite, die du aus den Dateien des Projekts öffnest, ein Push von der Git-Seite), liegt in deiner Verantwortung. Das gilt auch für das, was du davon auf einem anderen Gerät liest: Die Seiten der App gelangen dorthin wie immer (durch deinen Tunnel, falls du einen nutzt).

### Dateien anhängen, auf Dateien verweisen, Befehle nutzen

- Wähle **Dateien anhängen** im Menü **+** links im Nachrichtenfeld. Ist keine Bildschirmaufnahme möglich, öffnet die Schaltfläche direkt die Dateiauswahl. Du kannst Dateien auch in das Nachrichtenfeld ziehen oder einfügen.
  - Eine Nachricht kann bis zu 25 MB an Dateien enthalten.
  - Bilder (PNG, JPEG, GIF, WebP) gehen als Bilder an das Modell, bis zu 8 pro Nachricht; andere Dateien (bis zu 20) werden auf diesem Computer gespeichert und am Ende deiner Nachricht aufgelistet, damit der Agent sie öffnet.
  - Entferne eine Datei vor dem Senden mit dem ×.
  - Angehängte Dateien warten im Feld, bis du sie sendest, auch wenn du zu einer anderen Seite wechselst (beim Neuladen der Seite werden sie entfernt).
- **Screenshot anhängen** findest du im Menü **+**, wenn Bildschirmaufnahmen möglich sind. Wähle einen Bildschirm, ein Fenster oder einen Tab, wenn der Browser danach fragt.
- **@**: Tippe @ und einen Teil eines Dateinamens, um passende Dateien im Ordner aufzulisten; mit ↑ ↓ wechselst du die Auswahl, mit Enter oder Tab fügst du die Datei ein, mit Esc schließt du die Liste.
- **/**: Ganz am Anfang der Nachricht listet / die Befehle und Skills des Agenten (von Claude Code) auf, jeweils mit einer Erklärung.
- **&**: Tippe & und einen Teil des Titels einer Sitzung, um die Nachricht auch an andere Sitzungen zu richten; siehe [Mit & andere Sitzungen ansprechen](#address-other-sessions-with-).
- Das Mikrofon (Nachricht diktieren) und die Kopfhörer (freihändiger Sprachmodus) sitzen neben dem Senden-Button, wenn dein Browser oder dieser Computer Sprache erkennen kann. Siehe [Dokumente, Bilder, Videos und Sprache](/guide/documents-voice).

### Was die Startseite sich merkt

Die Startseite merkt sich ihre Auswahl für jeden Ort, an dem du arbeitest: jedes Projekt, jeden Ordner und **Neuer Aufgabenordner**, auf jedem Gerät.

- Ein Ort merkt sich seine **Ausführungsumgebung** (das Programm) und das **Modell** für jedes Programm.
- Unter **Optionen** merkt er sich **Aufwand** und **Berechtigungen**, **Memory**, das **Ausgabenlimit**, **Vertraulich** und den Schalter **Neuer Worktree**. Auch den **Agent** merkt er sich.
- Das Konto (**Optionen → Konto**) wird nicht pro Ort gemerkt: Es bleibt überall **Automatisch** oder das, das du gewählt hast.
- Wenn du an einem Ort ein Programm auswählst, kommt zurück, was du dort zuletzt damit verwendet hast.

Wann die Auswahl eines Orts gemerkt und verwendet wird:

- Ein Ort merkt sich seine Auswahl, sobald du dort etwas änderst oder eine Sitzung startest; bloßes Ansehen eines Orts merkt nichts.
- Wähle einen Ort im Chip **Ordner** (ein Projekt, ein Ordner oder **Neuer Aufgabenordner**), und das Feld öffnet sich mit der Auswahl dieses Orts, während das, was du geschrieben und angehängt hast, erhalten bleibt.
- Wenn du von einem Projekt aus startest (**Neue Sitzung** auf seiner Karte oder Seite oder das Projekt in der Seitenleiste), öffnet sich die Startseite mit der Auswahl dieses Projekts. **Neue Sitzung in diesem Ordner** bei einem Ordner (in Dateien oder in der Seitenleiste) öffnet sie mit der Auswahl dieses Ordners.
- Die Seite öffnet sich an dem Ort, den du zuletzt gewählt hast.

Ein Ort, an dem du noch nichts gewählt oder gestartet hast, öffnet sich mit den Standardwerten:

- Der Agent ist **Allgemein** oder der eigene Agent des Projekts, wenn das Projekt einen hat (und was dieser Agent vorschlägt, gilt wie bei der Auswahl: sein Programm, das Modell seiner Leistungsstufe und seine Berechtigungen).
- Das **Modell** ist **Automatisch**, wo es angeboten wird, sonst der Standard des Programms.
- **Aufwand** und **Berechtigungen** sind die üblichen des Programms.
- Memory ist an, es gibt kein Ausgabenlimit, und **Vertraulich** und **Neuer Worktree** sind aus.
- **Ausführungsumgebung** bleibt das Programm, das du zuletzt verwendet hast (beim ersten Mal: Claude Code, wenn du dort angemeldet bist, sonst Codex, sonst Custom).

Der Ort, den du vor dieser Ergänzung zuletzt gewählt hattest, behält die Auswahl, die du hattest.

Ein Link zur Startseite kann sie ausfüllen, zum Beispiel `/?prompt=Summarize%20my%20notes&agent=codex`. Er füllt nur das Feld und die Auswahl aus; er startet nie von selbst etwas. Unsichtbare Zeichen werden aus einer verlinkten Nachricht entfernt, mit einem Hinweis. Du kannst hinzufügen:

- `model=`
- `cwd=` (der Pfad eines Ordners)
- `assistant=` (die ID eines Agenten, etwa `app-builder`, die auch das Programm, das Modell und die Berechtigungen wählt, die er vorschlägt, es sei denn, der Link nennt ein Programm oder ein Modell)
- `confidential=1` (Vertraulich an)

Was du in das Feld schreibst, bleibt dort, während du zu anderen Seiten gehst:

- die Nachricht und die Dateien, die du anhängst;
- die Optionen nur für diese Aufgabe (**Schwarm**, **Tiefgehende Recherche**, **Arena**, **Richtlinien** für diese Sitzung);
- der Ordner, in dem ein Link oder **New agent session here** es geöffnet hat.

Das Feld leert sich, wenn die Sitzung startet: Während der Agent loslegt, läuft der Pfeil auf **Starten** weiter nach oben; dann wird die Startseite zur Sitzung, das Feld wandert nach unten an seinen Platz und das, was du geschrieben hast, nach oben als deine erste Nachricht. Die Nachricht und diese Optionen werden in diesem Browser gespeichert, sodass sie nach dem Neuladen noch da sind; angehängte Dateien nicht.

## Der Arbeit in einer Sitzung folgen

Wähle in der Seitenleiste eine Sitzung aus, um die Unterhaltung zu öffnen. Auf dem Handy öffnest du zuerst **Menü**. Du kannst zwischen Sitzungen wechseln, während ein Agent arbeitet. Jede Unterhaltung behält ihren eigenen Entwurf.

Um eine Sitzung zu finden, klappe ihr Projekt in der Seitenleiste auf oder wähle **Sitzungen filtern und gruppieren**. Anfragen aus mehreren Sitzungen beantwortest du im **Posteingang**.

### Die Kopfzeile

Die Kopfzeile zeigt Symbol, Titel, Status und Ordner der Sitzung. Dort steht auch der Name des Programms, in dem die Sitzung läuft, etwa Claude Code oder Codex.

![Die Kopfzeile einer abgeschlossenen Sitzung: ihr Status mit den geänderten Dateien, der Ordner, der Branch und das Modell, Fortsetzen, Details mit den hinzugefügten und entfernten Zeilen und das Menü](images/sessions-header.webp)

- **Das Symbol des Agenten und der Titel** (Doppelklick zum Umbenennen) und ein Schloss für eine [vertrauliche Sitzung](#keep-a-session-confidential).
- **Ein Status**: **Arbeitet**, **Braucht dich**, **Bereit**, **Wird gestartet**, **Memory wird erstellt**, **Anhalten** oder „In VS Code öffnen“ bei einer Sitzung, die anderswo läuft. Zeige darauf, um zu sehen, was als Nächstes zu tun ist.
  - **Bereit** erscheint erst, wenn der Agent, seine Befehle und Hintergrundjobs fertig sind. Solange Hydor Antworten von Subagenten zustellt oder der Agent Nachrichten aus der Warteschlange bearbeitet, bleibt die Sitzung aktiv. Zurückgehaltene Nachrichten und Jobs unter **Server** zählen dabei nicht mit.
  - Sobald ihr Agent nicht mehr läuft, sagt der Status, wie die Arbeit geendet hat.
  - **Fertig**: Ihre letzte Runde wurde abgeschlossen (mit „· 2 Dateien erstellt“ oder „· 3 Dateien geändert“, wenn Dateien erstellt oder geändert wurden).
  - **Angehalten**: Du hast sie gestoppt, oder sie wurde unterbrochen, bevor sie fertig war.
  - **Fehlgeschlagen**: Sie wurde mit einem Fehler beendet.
- **Der Ordner** (klicke darauf, um ihn in Dateien zu durchsuchen), ein Pull-Request-Badge, das Konto, wenn die Sitzung mit einem hinzugefügten Konto läuft, und auf breiteren Bildschirmen der Git-Branch und das Modell.
- **Ein Button für das, was du jetzt tun kannst**:
  - **Stoppen**, solange eine Runde läuft.
  - **Fortsetzen**, wenn der Agent nicht läuft (nach **Angehalten** oder **Fehlgeschlagen**; dezenter nach **Fertig**, da eine Nachricht im Feld die Sitzung ohnehin fortsetzt).
  - **Hier fortsetzen** für eine Claude-Code-Sitzung, die in VS Code oder einem Terminal geöffnet ist.
- **Details** (mit den hinzugefügten und entfernten Zeilen, sobald Dateien geändert wurden), das [das Detailfenster](#the-details-panel-changes-commands-and-info) öffnet.
- **Zoom**: Während die Unterhaltung [gezoomt](#zoom-in-and-full-screen) ist, **− 125 % +** mit der aktuellen Stufe.
- **Das Menü der Sitzung** (⋯): siehe [Alles im Menü der Sitzung](#everything-in-the-sessions-menu).

### Durchgänge, Schritte und Antworten

Die Unterhaltung liest sich wie ein Chat. Jeder Durchgang besteht aus deiner Nachricht, der Arbeit des Agenten und der Antwort, mit der er endet.

![Ein abgeschlossener Durchgang: deine Nachricht, die Gliederung der Arbeit des Agenten in vier Teilen, seine Antwort und der Chip „Dateien geändert“, geöffnet auf die beiden Dateien](images/sessions-turn.webp)

- **Deine Nachricht** erscheint rechts, mit ihren Bildern und angehängten Dateien, sobald du sie sendest, noch bevor der Agent sie hat: Darunter wird der Agent bei der Arbeit angezeigt, und das Nachrichtenfeld ist frei für deine nächste.
  - Geht sie nicht durch (keine Verbindung, ein Ausgabenlimit erreicht), verschwindet sie wieder und kommt zurück ins Nachrichtenfeld, mit einem Hinweis, warum.
  - Eine lange Nachricht wird auf ihre ersten Zeilen eingeklappt; **Mehr anzeigen** öffnet sie.
- **Die Arbeit** steht unter einer Zeile, die sie zusammenfasst: „Gearbeitet für 2m 10s · 3 Befehle“, „Nachgedacht“, „Gestoppt nach 40s“ oder „Fehlgeschlagen nach 5s“, rechts mit den Kosten des Durchgangs („≈ 0,12 $“).
  - Klicke auf die Kosten, um [Zeit und Kosten](/guide/sessions#a-turns-time-and-cost) des Durchgangs zu sehen.
  - Bei einem Tarif (Claude Code, Codex) sind das die Kosten, die seine Token zu API-Preisen hätten, nicht das, was du zahlst; ist für das Modell kein Preis bekannt, werden dort stattdessen die Token angezeigt.
  - Während der Durchgang läuft, steht in der Zeile „Arbeitet · 1m 2s“ (oder „Wartet auf dich“), und die Gliederung der Arbeit wächst mit. Nach früheren Durchgängen steht dort zusätzlich, wie lange die Sitzung insgesamt gearbeitet hat, alle Durchgänge zusammen: „Arbeitet · 1m 2s (47m)“.
  - Ein abgeschlossener Durchgang klappt seine Arbeit ein; klicke auf die Zeile, um sie zu öffnen.
- **Die Gliederung der Arbeit**: Jede kurze Notiz, die der Agent zwischen seinen Schritten schreibt (was er gefunden hat, was er als Nächstes tut), beginnt einen Abschnitt, und die Schritte, die er danach unternimmt, gehören dazu.
  - Ein abgeschlossener Abschnitt ist eine Zeile mit einem Häkchen: die Notiz in wenigen Worten („Zuerst die Checkout-Tests ausführen, um zu sehen, was fehlschlägt“, „Zuerst den Rabatt anwenden und nur einmal runden“), wie viele Schritte er umfasste und die geänderten Zeilen. Klicke darauf für die ganze Notiz und jeden Schritt.
  - Der laufende Abschnitt zeigt die Notiz des Agenten vollständig und darunter den Schritt, der gerade ausgeführt wird, etwa „total.ts bearbeiten · 4 s“; klicke auf diese Zeile, um die bisherigen Schritte des Abschnitts zu sehen.
  - Schritte vor der ersten Notiz des Agenten bilden einen Abschnitt, der nach dem benannt ist, was sie getan haben („3 Befehle ausgeführt, 2 Dateien gelesen“).
  - Ein langer Durchgang zeigt seine neuesten Abschnitte; **12 frühere Abschnitte anzeigen** zeigt den Rest.
- **Schritte** werden in einfachen Worten benannt: „Die Tests ausführen“, „index.ts lesen“, „Im Web gesucht“, mit dem Befehl selbst in dezenterer Schrift. Klicke auf einen, um zu sehen, was er getan hat.
  - Ein Befehl, der die Arbeit prüft, zeigt in einer eigenen Zeile, wie es ausgegangen ist. Die Zeile wird aus dem gelesen, was er ausgegeben hat, und kostet keine Tokens: „214 bestanden“ oder „2 fehlgeschlagen · 212 bestanden“ bei Tests, „Keine Fehler“ oder „3 Fehler“ bei einer Typprüfung oder einem Linter, „Erstellt“ oder „Build fehlgeschlagen“ bei einem Build. Gelesen wird die Ausgabe des Test-Runners von node, von Hydors eigenem `npm test` und `npm run check`, von vitest, jest, pytest, cargo, go, tsc, eslint, ruff, mypy, pyright, clippy, vite und webpack; jede andere Prüfung wird an ihrem Exit-Code erkannt. Auf einem Smartphone wird nur die erste Zahl angezeigt.
  - Claude Code führt einen Befehl oder einen anderen Schritt, der etwas verändert, selbst aus. Die Schritte von Hydor selbst, die der Agent in derselben Nachricht danach angefordert hat (Websuchen, Seiten lesen …), warten, bis er fertig ist.
  - Ein solcher Schritt zeigt dezent **Warten** anstelle seiner Uhr, bis er wirklich beginnt; dann läuft seine Uhr ab diesem Moment, und ein abgeschlossener Schritt zeigt die Zeit, die er wirklich gebraucht hat.
  - Die Zeile der Gliederung für den laufenden Schritt nennt den Schritt, der wirklich gerade läuft.
- **Gedanken** erscheinen als „Nachgedacht für 12s“ mit ihrer ersten Überschrift; klicke darauf, um sie zu lesen.
- **Die Antwort** ist das, was der Agent nach seinem letzten Schritt geschrieben hat. Seiten, die der Agent gezeigt hat, stehen dabei.
  - Während der Agent arbeitet, erscheint eine kurze Notiz, die er nach seinem letzten Schritt schreibt, als laufender Abschnitt in der Gliederung; endet der Durchgang dort, wird sie zur Antwort.
- **Was nicht funktioniert hat**: Wenn ein Agent versucht, dir etwas zu zeigen (Screenshots, Dateien, eine Seite, ein Dokument, das er speichert) und das nicht klappt, liest er, woran es lag, und versucht es meistens erneut.
  - Der Versuch ist einer seiner Schritte, rot markiert, etwa „Screenshots konnten nicht angezeigt werden“; klicke darauf, um zu sehen, was er angefragt hat und was zurückkam. Nur wenn der Durchgang endet, ohne dass es geklappt hat, erscheint diese Zeile bei der Antwort.
  - Ein Agent, der Hydor etwas in leicht anderen Worten fragt, als Hydor erwartet, wird trotzdem verstanden, sodass die meisten dieser Fälle gar nicht erst fehlschlagen.
- **Antworten zwischen Schritten**: Was der Agent zwischen seinen Schritten schreibt und wie eine Antwort wirkt (seine Antwort auf eine Nachricht, die du während der Arbeit gesendet hast, oder das, was er gefunden hat, bevor er weitermachte, in mehreren Absätzen, als Liste oder Tabelle), wird ebenfalls als Antwort an seiner Stelle angezeigt, nicht in die Arbeit eingeklappt.
  - Die Arbeit davor und danach steht jeweils unter einer eigenen Zeile, etwa „Gearbeitet für 20s · 2 Befehle“.
- **Dateien geändert**: Unter der Antwort zeigt ein Chip, wie viele Dateien der Durchgang geändert hat, mit den hinzugefügten und entfernten Zeilen.
  - Klicke darauf für die Liste, dann auf eine Datei für ihren Diff (bei nur einer Datei öffnet sich ihr Diff sofort); **Datei öffnen** öffnet sie.
  - Mehr als fünf werden hinter „3 weitere Dateien anzeigen“ eingeklappt.
  - Die Chips für den Commit und das Memory des Durchgangs stehen in derselben Zeile daneben, und jeder öffnet sich unterhalb dieser Zeile.
- **Prüfungen und git**: daneben zeigt ein Chip, wie die Prüfungen des Durchgangs (Tests, Typprüfung, Lint, Build) ausgegangen sind. Gezählt werden nur die, die nach der letzten Bearbeitung liefen: **Prüfungen bestanden**, „2 Tests schlagen fehl“, „3 Typfehler“ oder **Nach der letzten Bearbeitung nicht erneut ausgeführt**, wenn der Agent nach seiner letzten Prüfung noch Dateien geändert hat.
  - Klicke ihn an, um zu diesem Befehl zu springen: Die Arbeit öffnet sich, und der Schritt dazu, bei dem, der als Erstes fehlgeschlagen ist.
  - Beim letzten Durchgang der Sitzung zeigt ein zweiter Chip, wo die Änderungen in git stehen. Das wird bei git erfragt, wenn der Durchgang endet, und nur für die Dateien, die der Durchgang geändert hat (eine andere Sitzung kann im selben Repository arbeiten): **Nicht committet**, „2 Commits · nicht gepusht“, **Commit erstellt** oder **Gepusht**. Er erscheint, wenn die Sitzung in einem git-Repository liegt und der Durchgang Dateien geändert oder einen Commit erstellt hat.
- **Pull-Requests, Issues und Sitzungen in Worten**: Ein Link zu einem Pull-Request oder Issue auf GitHub oder Gitea in einer Antwort oder in deiner eigenen Nachricht wird als kleiner Chip angezeigt: das Symbol und die Farbe des Status (offen, Entwurf, gemergt oder geschlossen), der Titel, die Nummer und ein Punkt für die Prüfungen (grün, rot oder laufend). Er öffnet die Seite auf ihrem Host. Ein `#123` (oder `owner/repo#123` für dasselbe Repository) in einer Antwort oder in deiner Nachricht wird genauso angezeigt, wenn der Ordner der Sitzung ein Git-Repository ist, dessen Remote bei einem deiner Konten liegt. Ein Link zu einer anderen Sitzung der App (`/s/…`) wird als Chip mit dem Titel dieser Sitzung angezeigt, mit einem pulsierenden Punkt, solange sie arbeitet; er öffnet diese Sitzung hier.
  - Dafür brauchst du ein Konto für diesen Server unter [Einstellungen → Quellcodeverwaltung](/settings?s=scm) (oder die angemeldete GitHub CLI). Die App fragt den Host selbst ab und behält die Antwort einige Minuten; dein Token gelangt nie in den Browser.
  - Links, zu denen der Autor Worte geschrieben hat (`[the dark mode change](…)`), behalten ihre Worte, mit dem Symbol des Status davor.
  - Ohne Konto, bei einem unbekannten Server oder ohne Antwort bleibt der Link oder das `#123` genau so stehen, wie es geschrieben wurde. In einer [vertraulichen Sitzung](#keep-a-session-confidential) wird kein Host abgefragt.
- **Erstellte Dokumente**: Unter der Antwort erscheinen die Dokumente, die der Agent im Durchgang erstellt oder geändert hat (PDF, Word, Excel, PowerPoint, LaTeX, Notebooks, Markdown und mehr), als Karten mit der Markierung **Neu** oder **Aktualisiert**, egal ob er sie übergeben hat oder nicht.
  - Dateinamen und Pfade in der Antwort sind Links, die die Datei in einem Fenster über der Unterhaltung öffnen ([Dokumente, die er erstellt oder geändert hat](/guide/documents-voice#documents-it-made-or-changed-and-file-names-in-its-reply)).
  - Auf einem breiten Bildschirm öffnet sich außerdem neben der Unterhaltung das Dokument, wenn der Durchgang nur eines erstellt oder geändert hat.
- **Commits**: Wenn der Agent im Durchgang Commits erstellt hat, zeigt ein Chip unter der Antwort das an: **Commit erstellt** · der Titel des Commits, oder „3 Commits“ mit den Branches, und die hinzugefügten und entfernten Zeilen.
  - Klicke darauf (bei mehreren dann auf einen Commit), um die ganze Nachricht zu lesen, wer ihn erstellt hat und wann, seinen Hash (zum Kopieren anklicken) und jede Datei, die er geändert hat, mit ihrem Diff.
  - **In Git öffnen** öffnet ihn im Repository der Sitzung auf der [Git-Seite](/git).
  - Ein Commit, den der Agent im selben Durchgang überarbeitet oder durch ein Rebase entfernt hat, wird weggelassen.

Weitere Dinge, die du in einer Unterhaltung sehen kannst:

- Der Agent kann außerdem eine Checkliste führen (**Plan** oder **Aufgaben**, mit der Anzahl der erledigten), die sich während der Arbeit abhakt.
- Hinweise der App folgen dem Durchgang, um den es geht: was Memory behalten hat, eine zweite Meinung, ein erreichtes Ausgabenlimit oder ein passierter Kontrollpunkt, ein Wechsel auf ein günstigeres Modell, die Karte der Subagenten, die ein Durchgang gestartet hat.
- Nachrichten aus anderen Sitzungen erscheinen als „Von …“, die Antwort eines Subagenten (eines Hydor-, Claude-Code- oder Codex-Subagenten) als „Antwort von …“ (klicke darauf, um die Antwort zu lesen).
- Der Lauf einer geplanten Aufgabe beginnt mit einer Zeile, die die Aufgabe nennt.

Sich in der Unterhaltung bewegen:

- Tageszeilen („Gestern“, „Heute“) trennen die Tage; eine Unterhaltung, die ganz von heute ist, hat keine.
- Ältere Nachrichten werden beim Hochscrollen geladen oder mit **Frühere Nachrichten anzeigen**.
- Neue Nachrichten und Antworten erscheinen am Ende der Unterhaltung, ohne dass darunter leerer Platz bleibt.
- Sobald eine Antwort so lang ist, dass sie den Bildschirm füllt, hält die Ansicht an ihrer ersten Zeile an und bleibt dort, während die Antwort wächst, sodass du eine lange Antwort von Anfang an liest; eine kurze steht einfach unter dem, was davor kam.
- Wenn du hochscrollst, während der Agent arbeitet, bleibt die Ansicht, wo du bist. **Neueste** bringt dich zurück ans Ende und erscheint auch, während unterhalb des Bildschirms eine Antwort weiterläuft.

Unter jeder Nachricht:

- Unter jeder abgeschlossenen Antwort stehen **Nachricht kopieren**, **Ab dieser Antwort verzweigen** und **Vorlesen**. **Ab dieser Antwort verzweigen** funktioniert bei jeder Antwort von Claude Code und bei der letzten Antwort eines abgeschlossenen Durchgangs für Codex und Custom, da diese einen ganzen Durchgang verzweigen.
- Unter der letzten Antwort eines Durchgangs, in dem der Agent ein Tool benutzt oder eine Karte gezeigt hat, lässt **Das noch einmal tun…** (die kreisenden Pfeile) diese Arbeit erneut erledigen, ohne sie noch einmal anzufordern (nicht in einer vertraulichen Sitzung):
  - **Zur App machen** entwirft aus dem Durchgang eine App, wobei deine Korrekturen unterwegs in ihrer Aufgabe erhalten bleiben und ihre Karten als ihre Antwort dienen ([Aus einer Sitzung, die gut lief](/guide/apps#make-your-own-app)).
  - **Ausführen alle…** öffnet eine neue [Geplante Aufgabe](/guide/tasks) mit dem, was du gefragt hast.
- Unter jeder deiner eigenen Nachrichten werden **Nachricht kopieren**, **Von hier aus bearbeiten** und die Sendezeit immer angezeigt, nicht nur beim Darüberfahren.

### Zeit und Kosten eines Durchgangs

Die Kosten rechts in der Zeile eines abgeschlossenen Durchgangs („≈ 0,12 $“, oder die Token, wenn für das Modell kein Preis bekannt ist) öffnen **Zeit und Kosten**, damit du siehst, warum ein Durchgang lange gedauert oder viel gekostet hat.

![Das Fenster „Zeit und Kosten“ eines Durchgangs: ein Balken, wohin die Zeit ging, die gelesenen, zwischengespeicherten und geschriebenen Token und die Kosten mit dem, was der Cache gespart hat](images/sessions-cost.webp)

- **Dauer**: ein Balken, wohin die Zeit des Durchgangs ging, jeder Teil mit seinem Anteil und seiner Länge:
  - **Das Modell** (Lesen dessen, was es bekommen hat, Nachdenken und Schreiben);
  - **Befehle**;
  - **Dateien lesen und bearbeiten**;
  - **Das Web**;
  - **Weitere Schritte** (Subagenten, Tools verbundener Apps);
  - **Wartet auf dich** (Genehmigungen, Fragen und Formulare, von dem Moment, in dem die jeweilige Karte kam, bis du geantwortet hast);
  - **Der Rest** (Start und zwischen den Schritten).
  - Schritte, die parallel liefen, zählen einmal.
  - Unter dem Balken sagt „Erste Antwort oder erster Schritt nach 3 s“, wie schnell der Agent begonnen hat.
- **Token**:
  - **Neu eingelesen**;
  - **In den Cache geschrieben** (neu eingelesen und vom Anbieter des Modells behalten, sodass die nächste Anfrage es günstiger liest);
  - **Aus dem Cache gelesen**, mit seinem Anteil an allem Gelesenen;
  - **Generierter Text** (Antworten, Gedanken und Schritte).
- **Kosten**: die Kosten des Durchgangs und, wenn der Preis des Modells bekannt ist, die jeder Art, mit „Der Cache hat etwa 0,80 $ gespart.“
  - Bei einem Tarif (Claude Code und Codex, es sei denn, eine Sitzung läuft mit API-Guthaben) steht dort „Zu API-Preisen: Mit einem Tarif zahlst du die Gebühr deines Tarifs“.
  - Ist für das Modell kein Preis bekannt, steht dort, dass seine Kosten nicht gezählt werden.

Die Durchgänge von Claude Code geben die eigene Zeit des Modells und die erste Antwort an; bei anderen Agenten ist der Anteil des Modells sein Nachdenken. Die Kosten und dieses Fenster werden auf breiteren Bildschirmen angezeigt.

### Mathematik, Diagramme, Abbildungen und Bilder in Antworten

Agenten schreiben ihre Antworten für diese App, nicht für ein Terminal, daher kann eine Antwort mehr als Text enthalten. Jeder Agent beherrscht das und setzt es von selbst ein, wo es eine Antwort klarer macht:

- **Formatierung**: Überschriften, Listen, Tabellen, Fettdruck und Code, übersichtlich angeordnet.
  - Ein Codeblock hat in seiner Leiste **Zeilen umbrechen** (neben **Vollbild** und **Kopieren**): Ist es an, brechen lange Zeilen am Rand um, statt seitlich hinauszulaufen. Das gilt pro Block und wird beim Neuladen zurückgesetzt.
- **Mathematik**: Gleichungen, gezeichnet wie in einem Lehrbuch, innerhalb eines Satzes oder abgesetzt in einer eigenen Zeile, und chemische Gleichungen (2H₂ + O₂ → 2H₂O).
  - Zahlen zwischen paarigen Dollarzeichen (`$1$`, `$0$`) sind ebenfalls Mathematik; gewöhnliche Preise wie 4,70 $ bleiben Geld.
- **Diagramme**: Flussdiagramme, Sequenz- und Zustandsdiagramme, Zeitleisten, Mindmaps, Gantt- und Kreisdiagramme, gezeichnet in den Farben der App, hell oder dunkel.
  - Die Leiste über einem Diagramm hat **Code anzeigen** (was der Agent geschrieben hat; dieselbe Schaltfläche zeigt das Diagramm wieder an), **Als Bild speichern (SVG)**, **Vollbild** und eine Schaltfläche, die seinen Code kopiert.
  - Ein Diagramm, das sich nicht zeichnen lässt, zeigt seinen Code mit dem Grund.
- **Abbildungen und kleine Werkzeuge**: Ein Diagramm, eine beschriftete Abbildung, ein Taschenrechner, eine Simulation mit Reglern oder ein kurzes Quiz läuft innerhalb der Antwort, abgeschottet von der App und deinen Dateien wie die Seiten, die Agenten zeigen.
  - Es übernimmt das Aussehen der App und wächst passend mit (**Alles anzeigen** öffnet ein hohes).
  - Seine Leiste hat **Code anzeigen** (mit **Anzeigen** geht es zurück), **Als Datei speichern** und **Vollbild**.
  - Auswahlen, die du darin anklickst, gehen in dein Nachrichtenfeld.
  - Solange die Antwort noch geschrieben wird, baut es sich an Ort und Stelle auf („Schreibt …“, bis es etwas zu zeigen hat), und es wird lebendig, sobald es vollständig ist.
- **Bilder**: Fotos aus dem Web (ein Ort, ein Produkt, eine Pflanze, ein Kunstwerk) und Bilder auf diesem Computer, passend in die Antwort eingefügt.
  - Klicke auf eines, um es groß zu sehen; dort öffnet **Bearbeiten** es im Bildeditor ([Bilder und Videos bearbeiten](/guide/library#edit-pictures-and-videos)).
  - Wähle in einer Unterhaltung **Markieren**, um auf dem Bild zu zeichnen. **Zur Nachricht hinzufügen** legt eine markierte Kopie und Notizen in deinen Entwurf. Prüfe ihn vor dem Senden. Das Original bleibt unverändert.
  - Mehrere Bilder in einer Reihe werden als Raster angezeigt, jedes mit seiner Beschreibung darunter: zwei nebeneinander, vier zwei mal zwei, mehr drei pro Reihe (zwei auf einem Smartphone). Klicke auf eines der Bilder einer Antwort, und der Viewer enthält alle, mit Pfeilen, um von einem zum nächsten zu gehen.
  - Screenshots einer App oder einer Seite kommen stattdessen als eine einzige Karte, die du neben der Unterhaltung prüfst ([Änderungen eines Agenten an einer Web-App prüfen](/guide/files-git#review-an-agents-changes-to-a-web-app)).
  - Bilder aus dem Web laufen über den Server dieser App, sodass die Website, die sie hat, deinen Browser nie sieht. Ein Bild, das sich nicht laden lässt, wird als Link darauf angezeigt.

Um stattdessen reinen Text zu bekommen, sag es in deinen [Agentenrichtlinien](/guide/guidelines) („Antworte in reinem Text, ohne Diagramme oder Bilder“) oder in deiner Nachricht. Du kannst auch in einfachen Worten nach alldem fragen: „Zeichne die Schritte als Flussdiagramm“, „Zeig mir ein Bild davon“, „Gib mir einen Regler, um andere Werte auszuprobieren“.

### Antwort-UIs: Karten, Diagramme und Karten (Maps) in Antworten

Wenn ein Teil einer Antwort etwas ist, das du ansehen, vergleichen, auswählen, verfolgen, ausprobieren oder üben möchtest, statt es zu lesen, zeigt der Agent ihn in einer der Antwort-UIs der App: mehr als 230 fertige Karten, Tabellen, Diagramme, Landkarten, Galerien, Zeitleisten und kleine Werkzeuge, gefüllt mit dem eigenen Inhalt der Antwort. Die meisten Antworten mit mehr als ein paar Zeilen haben einen solchen Teil, du siehst sie also in den meisten davon.

Einige Beispiele dafür, was zu einer Karte wird:

- Optionen zum Vergleichen werden zu einer Tabelle, in der der beste Wert in jeder Zeile markiert ist.
- Ein Rezept wird zu einer Karte, deren Portionen die Mengen skalieren.
- Eine Vorhersage wird zu den kommenden Stunden und Tagen.
- Orte werden zu einer Landkarte mit nummerierten Pins.
- Ein Quiz oder Übungsaufgaben werden zu Fragen, die du direkt dort beantwortest.

Jede baut sich auf, während die Antwort eintrifft, im Look der App, hell oder dunkel. Auf einem Smartphone passt sich jede dem schmalen Bildschirm an:

- Namen und Beschriftungen laufen über mehrere Zeilen, statt abgeschnitten zu werden.
- Eine Tabelle, die überwiegend aus Text besteht, zeigt jede Zeile als eigenen Block (mit **Sortieren nach** ordnest du sie).
- Eine breite Tabelle mit Zahlen scrollt seitwärts, wobei die erste Spalte sichtbar bleibt.
- Ein Tippen auf ein Diagramm zeigt die Werte, die auf einem Computer beim Zeigen darauf erscheinen.

Was du damit tun kannst und wie sie funktionieren:

- **Was du in einer Karte tun kannst**: eine Tabelle sortieren und filtern, ein Diagramm auf seine Zahlen umschalten, eine Checkliste abhaken, die Timer eines Rezepts starten, Karteikarten umdrehen, Paare zuordnen oder Lücken füllen, die Fragen einer Fehlerbehebung beantworten, ein Glücksrad drehen, das für dich auswählt, die Regler eines Rechners oder eines Funktionsgraphen verschieben, ein Video abspielen.
  - Was du abhakst oder beantwortest, ist noch da, wenn du auf diesem Gerät zur Unterhaltung zurückkehrst (auch Antworten auf Übungsaufgaben).
  - Eine Schaltfläche mit **Senden** (**Meine Auswahl senden**, **Meine Punktzahl senden**, **Mein Ergebnis senden**, **Senden** und ähnliche) sendet sofort das, was sie nennt, als deine nächste Nachricht, als hättest du es getippt und die Eingabetaste gedrückt: die gewählte Option, deine Quiz-Punktzahl, die Stelle, an der das Glücksrad stehen geblieben ist. **Gesendet** daneben zeigt, dass es abgeschickt wurde.
  - Was du gerade schreibst, bleibt im Nachrichtenfeld; wenn die Sitzung gerade keine Nachricht annehmen kann (eine andere ist noch unterwegs), landen die Worte stattdessen im Feld, damit du sie senden kannst.
  - Manche gehen weiter:
    - **Übungsaufgaben**, die du mit eigenen Worten oder Zahlen beantwortest, werden sofort überprüft (eine Zahl innerhalb einer Toleranz, Wörter ohne Rücksicht auf Groß- und Kleinschreibung; eine richtige Antwort, deren einziger Fehler ein Akzent ist, wird so benannt).
      - **Zeige einen Hinweis** gibt Hinweise einzeln; die ausgearbeitete Lösung erscheint nach einem Versuch oder sobald alle Hinweise gezeigt wurden.
      - Du erhältst eine Punktzahl, und **Meine Ergebnisse senden** schickt sie an den Agenten.
      - Deine Antwort auf eine offene Frage geht mit **Zur Prüfung senden** an den Agenten, damit er sie prüft.
    - **Code, den du ausführen und ändern kannst**: Ein Playground führt JavaScript, Python oder eine kleine Webseite direkt aus, von der App abgeschottet, mit seiner Ausgabe (und den Python-Plots) darunter.
      - **Ausführen**, **Zurücksetzen**, **Kopieren** und **Meinen Code senden** (er geht an den Agenten, damit er ihn ansieht) sind dort vorhanden, und es kann Aufgaben zum Ausprobieren stellen.
      - Python wird beim ersten Mal aus dem Web geladen und läuft deshalb nicht in einer [vertraulichen Sitzung](/guide/sessions#keep-a-session-confidential).
    - **Eine Code-Erklärung** erläutert Code als geführte Tour: nummerierte Schritte neben dem Code, jeder hebt die Zeilen hervor, die er erklärt, während der Rest verblasst.
      - Geh sie mit den Pfeilen (oder den Tasten **←** und **→**) durch, oder tippe auf eine Zeile, um den Schritt zu öffnen, der sie erklärt.
      - **Zu diesem Schritt fragen** legt eine Frage dazu in dein Nachrichtenfeld.
    - **Ein Programm, Schritt für Schritt ausgeführt** zeigt, wo ein Programm bei jedem Schritt steht: die aktuelle Zeile, seine Variablen (was sich gerade geändert hat, ist markiert), die laufenden Aufrufe und was bisher ausgegeben wurde.
      - Geh vor und zurück, zieh den Schieberegler oder drück auf Abspielen.
      - Wenn du zuerst die Ausgabe vorhersagen sollst, tippe deine Vermutung ein und drücke **Überprüfen**.
      - **Zu diesem Schritt fragen** funktioniert auch hier.
    - **Ein Netzwerkdiagramm** zeigt, wie Dinge zusammenhängen (eine Concept Map, die Figuren eines Romans, was wovon abhängt): tippe auf einen Knoten, um seine Verbindungen hervorzuheben und seine Notiz zu lesen, zieh Knoten umher, lies die Legende oder wechsle zur Ansicht **Liste**.
    - **Kommentierter Text** markiert Passagen in einem Text: Tippe auf eine, um ihre Notiz zu lesen (eine Korrektur, einen Kommentar, eine Bedeutung) und die Änderung, die sie vorschlägt, oder auf **Dazu fragen**. Filtere die Notizen nach Art, wechsle zwischen **Original** und **Korrigiert**, nutze **Korrigierten Text kopieren** oder lass dir den Text vorlesen.
    - **Ein Faktencheck** geht Behauptungen einzeln durch, jede mit ihrem Urteil, der Begründung, wie sicher der Agent ist, und den Belegen dafür und dagegen, mit Quellen. Die Übersicht der Urteile oben filtert die Behauptungen, wenn du darauf tippst.
    - **Nachverfolgungen** sind zwei bis fünf Schaltflächen mit nächsten Fragen oder Schritten am Ende einer Antwort: Tippe auf eine, um sie als deine nächste Nachricht zu senden, wenn dein Nachrichtenfeld leer ist, oder um sie zu dem hinzuzufügen, was du gerade schreibst. Eine Schaltfläche, die du benutzt hast, bekommt einen Haken.
    - **Listen, die du umordnest und zurückschickst**: Verschiebe Einträge zwischen Stufen in einer Tier-Liste, wähle jeweils eins von zwei, bis dein Favorit feststeht, ändere die Wirkung oder den Aufwand einer Idee und sieh zu, wie sich die Prioritäten neu sortieren, oder markiere die Ideen auf einem Brainstorming-Board mit einem Stern.
      - **Meine Tier-Liste senden**, **Meine Rangliste senden**, **Meine Prioritäten senden** und **Diese weiterentwickeln** senden das Ergebnis an den Agenten.
    - **Karten, die du immer wieder benutzt**: Hake die heutigen Medikamente, eine Packliste oder eine Einkaufsliste im Laufe des Tages ab, führe Punkte Runde für Runde oder markiere eine Wartungsarbeit als **Heute erledigt**. Was du abhakst oder hinzufügst, bleibt auf diesem Gerät erhalten, wenn du zurückkommst.
    - **Zahlen, die die Karte selbst berechnet**: Eine Schuldentilgung, ein Rentenplan, Jobangebote, ein Gehaltsscheck, ein Lauftempo, Schlafzeiten, eine Stichprobengröße, die Vergrößerungen eines Teleskops, ein Kontrastverhältnis oder eine Wahrheitstabelle werden in der Karte selbst aus dem berechnet, was du änderst, sodass die Zahlen stimmen, was auch immer der Agent geschrieben hat.
- **Bilder**: Ein Eintrag ohne Bild oder mit einem Bild, das nicht geladen werden kann, wird ohne Bild gezeigt, sein Text nimmt den Platz ein, sodass kein leeres Feld bleibt.
- **Links**: Alles, was eine Antwort nennt und du vielleicht öffnen möchtest (ein Ort, ein Produkt, ein Paper, ein Buch, ein Film, eine Veranstaltung, eine Seite), verlinkt auf seine eigene Seite, in den Worten des Agenten und in seinen Karten, sodass du nie wieder danach suchen musst.
  - In einer Karte ist ein verlinkter Name unterstrichen und hat ein kleines ↗ dahinter, sodass du auch auf einem Smartphone erkennst, dass es ein Link ist: Tippe oder klicke darauf, um die Seite in einem neuen Tab zu öffnen (auf einer Karte, aus der du auswählst, öffnet sich die Seite, ohne die Option auszuwählen).
  - Die Adresse eines Ortes öffnet ihn in Google Maps, und eine Tabelle kann eine Spalte mit Namen zu Links machen.
- **Zahlen aus einer Tabelle oder einer Datei**: Eine Tabelle, ein Diagramm, Kennzahlen, eine Rangliste, ein Histogramm oder Werte auf einer Landkarte können ihre Zahlen aus einer deiner Tabellen (siehe [Tabellen](/guide/library#spreadsheets)) oder aus einer CSV-, TSV-, JSON- oder JSONL-Datei im Ordner der Unterhaltung oder ihres Projekts lesen, statt sie selbst zu enthalten.
  - Agenten tun das, wenn die Zahlen dort liegen, wenn es mehr als ein paar Dutzend Zeilen sind oder bei einer Karte, die du vielleicht behalten möchtest: Die Karte summiert, zählt, gruppiert, filtert und sortiert sie selbst, sodass nichts noch einmal abgetippt wird.
  - Sie zeigt jedes Mal die neuesten Zahlen, wenn sie angezeigt wird (auch Zeilen, die du später hinzufügst, es sei denn, sie nennt einen festen Zellbereich).
  - Eine Zeile darunter sagt, woher sie stammen (**Datenquelle** *Shop numbers · Sales*, ein Link, der die Tabelle oder die Datei öffnet), wann sie gelesen wurden und, wenn nur ein Teil gezeigt wird, wie viel („1.000 von 12.400 angezeigt“). **Erneut lesen** liest sie noch einmal, und wenn du die Tabelle speicherst, zeichnet sich die Karte von selbst neu.
  - Wenn die Tabelle, ihr Tab, eine Spalte oder die Datei nicht mehr da ist, sagt die Karte das in einfachen Worten, mit **Erneut versuchen**.
  - Eine Karte liest nur Dateien in den Ordnern ihrer Unterhaltung, nicht anderswo auf deinem Computer, bis zu 50 MB (eine JSON-Datei 20 MB) und ihre ersten 1.000.000 Zeilen.
  - Eine Tabelle, die in einer [vertraulichen Sitzung](/guide/sessions#keep-a-session-confidential) erstellt wurde, wird nur von Karten in dieser Sitzung gelesen.
- **Anders geschriebene Daten**: Ein Agent schreibt die Daten einer Karte manchmal in einer anderen Form, als die Karte sie erwartet, zum Beispiel die Zeilen einer Tabelle als einfache Listen oder die Vor- und Nachteile jeder Option unter der Option statt in Zeilen.
  - Die Karte zeigt trotzdem alles: Die App setzt jedes Ding dorthin, wo die Karte einen Platz dafür hat, und zeigt Daten, aus denen sie keine Karte machen kann, als einfache Beschriftungen und Werte, sodass nichts von der Antwort verloren geht.
  - Der Agent erfährt davon mit deiner nächsten Nachricht, damit die nächste Karte von Anfang an stimmt.
- **Beim Darüberfahren** (oder wenn du sie mit der Tastatur erreichst) erscheint oben rechts eine kleine Leiste:
  - **Daten anzeigen** zeigt, was der Agent geschrieben hat (bei einer Karte, die eine Tabelle oder eine Datei liest, woher sie liest und was sie davon zeigt; mit **Anzeigen** kommst du zurück).
  - **Als Text kopieren** kopiert sie als einfachen Text.
  - **Vollbild** zeigt die Karte allein über der Seite, so breit wie dein Fenster (auf einem Smartphone der ganze Bildschirm), und scrollt, wenn sie hoch ist; **Esc**, **Schließen** oder ein Klick daneben bringt dich zurück.
  - Unter **Mehr** (…): **An Board anpinnen** behält eine Kopie der Karte auf einem deiner Boards, einem, das du auswählst, oder einem **Neues Board…**, das du dort benennst, damit du sie neben anderen Karten wiederfindest (siehe [Boards](/guide/library#boards)).
  - Ebenfalls unter **Mehr**: **Als Bild speichern** speichert ein PNG der Karte, wie sie aussieht, in dem Design, in dem du sie siehst, und in doppelter Größe, damit sie scharf bleibt, benannt nach ihrem Titel.
  - **Als Bild kopieren** legt dasselbe Bild in die Zwischenablage, damit du es in eine Nachricht oder ein Dokument einfügen kannst (sofern dein Browser das Seiten erlaubt). Das Vollbild hat dieselben beiden oben.
  - Eine Karte mit einer Landkarte, einem Plot, der von einer Diagramm-Bibliothek gezeichnet wird, einem Videoplayer oder der Ausgabe eines Code-Playgrounds darin hat keine Bild-Schaltflächen (sie kann trotzdem angepinnt werden): Diese Teile lassen sich nicht in ein Bild zeichnen.
- **Wann Agenten sie verwenden**: Agenten sind angewiesen, für jeden Teil einer Antwort eine zu verwenden, der etwas zum Ansehen, Vergleichen, Auswählen, Verfolgen, Ausprobieren, Üben oder Behalten ist, was bei einer Antwort mit mehr als ein paar Zeilen meistens der Fall ist.
  - Diese Teile sind: Optionen zum Abwägen, Dinge mit Bildern und Details (Orte, Produkte, Filme, Bücher, Personen, Papers, Nachrichten), Zahlen, Zeit und Pläne, Dinge zu tun, Dinge zu lernen, Texte zum Prüfen, Behauptungen zum Überprüfen und nächste Schritte, die du vielleicht gehen möchtest. Sie füllen die Bilder und spielen ein Video ab, wo Zuschauen mehr hilft als ein Foto.
  - Was eine Karte nicht sagen kann (die Überlegungen, der Rat, die Vorbehalte), bleibt in den Worten des Agenten. Einfache Unterhaltung, eine kurze Antwort auf eine kurze Frage und Code-Änderungen bleiben Text.
  - Jede Antwort, die erste und jede weitere, kann mehrere enthalten, eine für jeden ihrer Teile (die Reiseroute einer Reise, ihr Wetter und eine Packliste), sodass eine Unterhaltung so viele sammelt, wie ihre Antworten brauchen; eine spätere Antwort kann eine erneut zeigen, mit aktualisierten Daten.
  - Der Agent findet die passenden mit einer einzigen Suche: nach Namen bei denen, die er schon kennt, und mit ein paar Worten dazu, was jeder andere Teil zeigt (nach Wörtern und, wenn **Bedeutungssuche** in [Einstellungen → Memory](/settings?s=memory) aktiviert ist, auch nach Bedeutung), sodass ihm nie alle auf einmal vorgelegt werden.
  - Die [eingebauten Agenten](/guide/agents#the-built-in-agents) stützen sich jeweils auf die, die zu ihrer Arbeit passen.
- **In deinen Apps**: Die Antwort einer App kann ebenfalls so eine Karte sein, die der Agent der App bei jeder Ausführung füllt (siehe [Die Antwort](/guide/apps#the-answer)), und **Das noch einmal tun…** unter einer Antwort, die Karten gezeigt hat, erstellt eine App, deren Antwort diese Karten sind.
- **Alle ansehen**: [Antwort-UIs](/answers) zeigt jede mit einem Beispiel, nach Gruppen: Zusammenfassungen, Vergleiche, Einkaufen, Orte und Reisen, Essen, Pläne, Arbeit und Business, Zahlen und Diagramme, Geld, Lernen, Wissenschaft, Medien, Menschen und Sport, Schreiben und Code. **Schon während des Streamings abspielen** zeigt eine, wie sie mit einer Antwort eintreffen würde.

Bitte auch mit einfachen Worten um eine: „Vergleiche sie in einer Tabelle“, „Zeig sie auf einer Karte“, „Frag mich dazu ab“, „Gib mir Übungsaufgaben dazu“, „Markiere in meinem Aufsatz, was verbessert werden muss“. Deine [Agentenrichtlinien](/guide/guidelines) („Antworte in einfachem Text, ohne Karten oder Diagramme“) oder deine Nachricht können stattdessen um einfachen Text bitten.

### Zoomen und Vollbild

Eine Unterhaltung lässt sich für sich allein größer oder kleiner darstellen, während die Seitenleiste, die Kopfzeile und das Nachrichtenfeld unverändert bleiben. Alles darin wird größer oder kleiner (Text, Code, Karten und Bilder), und die Zeilen werden neu umbrochen. Die Stufen sind 67, 80, 90, 100, 110, 125, 150, 175 und 200 %; jedes Gerät merkt sich seine eigene Stufe für alle seine Sitzungen.

- **Keys**: **Strg** (**⌘** auf dem Mac) mit **+** oder **=** vergrößert, mit **−** verkleinert, und mit **0** geht es zurück auf 100 %.
  - In der Desktop-App gibt es dafür auch **Ansicht → Vergrößern**, **Verkleinern** und **Tatsächliche Größe**; außerhalb einer Sitzung zoomen sie das ganze Fenster.
  - Ist die Unterhaltung schon bei 100 %, setzt **0** den Zoom des Browsers oder des Fensters zurück.
- **Maus und Trackpad**: **Strg** gedrückt halten und scrollen, oder auf dem Trackpad zwei Finger zusammen- bzw. auseinanderziehen. In Safari funktioniert das Auseinanderziehen ebenfalls.
- **Die Kopfzeile**: Solange die Stufe nicht 100 % ist, erscheint **− 125 % +** neben **Details**; klicke auf den Prozentwert, um zu 100 % zurückzukehren.
- **Das Menü**: Das ⋯-Menü der Sitzung enthält immer eine Zeile **Zoom**, auch auf dem Smartphone.

Die Stelle, die du oben auf dem Bildschirm gelesen hast, bleibt beim Ändern der Stufe dort. Ein Terminal oder ein Code-Editor behält diese Tasten für sich.

Zoom ist nicht dasselbe wie [Einstellungen → App → Allgemein → Darstellung → Textgröße](/settings?s=general&find=Text%20size). Die **Textgröße** macht den Lesetext in der ganzen App größer (Nachrichten, die Hilfeseiten und das Eingabefeld) und lässt Karten und Bilder unverändert; der Zoom vergrößert die gesamte Unterhaltung einer Sitzung und nichts außerhalb davon.

**Tabellen, Code und Diagramme im Vollbild**: Eine Tabelle hat oben rechts eine kleine Schaltfläche, ein Codeblock hat eine neben **Kopieren** (daneben steht **Zeilen umbrechen**, um lange Zeilen umzubrechen, statt seitlich zu scrollen; die Vollbildansicht übernimmt diese Einstellung), und ein Diagramm hat **Vollbild** in seiner Leiste. Jedes öffnet sich über der Seite, und dort gilt:

- **− 100 % +** oben zoomt das Gezeigte, und ein Klick auf den Prozentwert führt zurück zu 100 %;
- **Strg** oder **⌘** mit **+**, **−** und **0** tun dasselbe, und **Strg** mit Scrollen oder ein Pinch-Zoom zoomen um den Mauszeiger;
- ist hineingezoomt, kannst du mit der Maus ziehen, um dich zu bewegen (Scrollen funktioniert auch);
- **Esc**, **Schließen** oder ein Klick daneben bringt dich zurück.

Bilder öffnen sich schon beim Anklicken groß.

### Einen Schritt öffnen, um seine Ausgabe zu sehen

Klicke auf einen beliebigen Schritt, um ihn zu öffnen. Was du siehst, hängt vom Schritt ab:

- **Ein Befehl**: der Befehl, der Ordner, in dem er lief, sein Exit-Code und wie lange er gedauert hat, eine Kopieren-Schaltfläche und seine Ausgabe (**Vollständige Ausgabe laden**, wenn sie gekürzt wurde).
  - Eine fehlgeschlagene Prüfung listet zuerst auf, was fehlgeschlagen ist, bis zu acht Einträge und dann „3 mehr“ (Tests nach Namen, Typ- und Lint-Fehler nach Datei und Zeile). Klicke einen an, um die Ausgabe zu seiner Zeile zu scrollen und sie kurz zu markieren.
- **Eine Dateiänderung**: der Diff (**Vollständigen Diff laden**, wenn er gekürzt wurde).
- **Eine gelesene Datei**: ein Link zur Datei und das, was gelesen wurde. Öffnest du einen Leseschritt für ein Bild, siehst du die Datei in ihrem jetzigen Zustand. Klicke auf das Bild, um es zu vergrößern.
- **Eine Webseite**: ihre Adresse und das, was von ihr gelesen wurde.
- **Eine an einen Subagent erteilte Aufgabe**: **Aufgabe erteilt** und das, was zurückkam.
- **Alles andere**: was der Agent gesendet hat und was zurückkam.

Ein Schritt kann mit **Hintergrund** (er läuft weiter) oder **Automatisch** (der Automatik-Modus von Custom hat entschieden, der Grund erscheint beim Darüberfahren) markiert sein oder einen roten Exit-Code zeigen.

Manche Arbeit läuft neben der Unterhaltung und wird zusammen mit den Subagenten der Sitzung über dem Nachrichtenfeld aufgelistet:

- **Hintergrundaufgaben** (ein weiterlaufender Befehl, ein Monitor, ein Workflow): Öffne eine Aufgabe, um ihre Ausgabe zu sehen (Claude Code), und **Stoppen** sie; dabei wird vorher nachgefragt.
- **Subagenten**: Ein Subagent öffnet sich als eigene Sitzung. Siehe [Subagenten](/guide/sessions#subagents).
- **Jobs, die die Sitzung gestartet hat** und die warten oder laufen (der Befehl `job`, abgeschickte SLURM-Jobs, Ausführungen von Experimente), werden ebenfalls dort aufgelistet, und zwar vor beendeter Arbeit, da sie in „N im Hintergrund“ mitzählen. Öffne einen Job, um sein Panel und seine Ausgabe zu sehen.

### Der Plan

Eine Sitzung kann einen **Plan** haben: die Schritte der Arbeit, jeweils mit einem Status (**Zu tun**, **Arbeitet**, **Fertig**, **Braucht dich** oder **Fehlgeschlagen**), einer Notiz, wo sie hilft, und den früheren Versionen des Plans. Er erscheint über der Unterhaltung, auf eine Zeile eingeklappt („Plan · 3 von 7 erledigt“, mit dem Schritt, an dem der Agent gerade arbeitet), und öffnet sich mit einem Klick auf seine Schritte. Öffne ihn über das Menü (⋯) der Sitzung → **Plan hinzufügen** oder **Plan anzeigen**.

Öffne **Plan**, um zu sehen, woran der Agent gerade arbeitet, welche Schritte deine Aufmerksamkeit brauchen und was als Nächstes ansteht. Unter **Abgeschlossen** siehst du alle Schritte in ihrer ursprünglichen Reihenfolge. Unter **Notizen** findest du die Notizen zum Plan, die neuesten zuerst. Beide Bereiche sind anfangs eingeklappt, damit Platz für die Unterhaltung bleibt.

![Der geöffnete Plan mit dem hervorgehobenen aktuellen Schritt, den nächsten Schritten und der Anzahl der abgeschlossenen Schritte](images/sessions-plan.webp)

Der Agent muss dafür nichts Neues tun. Die To-do-Liste von Claude Code und die Plan-Updates von Codex und Antigravity CLI werden in den Plan übernommen, während der Agent sie schreibt, und jeder Agent kann ihn außerdem mit seinen eigenen Werkzeugen lesen und schreiben (`plan_get`, `plan_set`, `plan_step` und `plan_note`).

Die App speichert den Plan in ihrer eigenen Datenbank, außerhalb der Unterhaltung. So übersteht er eine Komprimierung, einen Neustart und den Wechsel zu einem anderen Konto, und ein [Fork](#fork-a-session) erhält eine Kopie davon.

Du kannst ihn auch selbst ändern:

- **Die Schritte bearbeiten**: Gib unter **Schritt hinzufügen** einen Schritt ein und drücke die Eingabetaste.
  - Klicke auf den Text eines Schritts, um ihn zu ändern, oder auf die runde Markierung, um einen anderen Status zu wählen.
  - Öffne neben dem Schritt **Weitere Aktionen** (⋯), um eine Notiz hinzuzufügen oder zu bearbeiten, den Schritt zu verschieben oder ihn zu entfernen. Wenn du einen Schritt verschiebst, siehst du den ganzen Plan und damit auch die neue Position des Schritts.
- **Frühere Versionen**: Die Uhr-Schaltfläche listet auf, was sich geändert hat, wer es geändert hat und wann; mit **Dorthin zurückgehen** stellst du eine Version wieder her (als neue Version). Jede Änderung von dir oder vom Agenten erzeugt eine, und die letzten 60 werden behalten. Die Papierkorb-Schaltfläche leert den Plan.
- **Den Agenten erreichen**: Was du änderst, erreicht den Agenten mit deiner nächsten Nachricht, als kurze Notiz, die sagt, was sich geändert hat und was der Plan jetzt enthält; bis dahin steht im Plan „Deine Änderungen erreichen den Agenten mit deiner nächsten Nachricht“.
  - Schreibt der Agent seine To-do-Liste aus der Zeit vor deiner Änderung, bleiben deine Änderungen bestehen, und `plan_set` zeigt ihm zuerst deine Version, statt sie zu überschreiben.

Wann der Plan an den Agenten zurückgeht:

- Nach dem Komprimieren der Unterhaltung geht der Plan in einer kurzen Notiz an den Agenten zurück, mit deiner nächsten Nachricht oder mit dem nächsten Aufruf der eigenen Werkzeuge der App.
- Eine Sitzung, die neu startet, bekommt ihn mit ihrer ersten Nachricht, solange noch ein Schritt offen ist.
- Die Nachrichten, die du [angeheftet](#pin-messages) hast, gehen mit ihm zurück, auch wenn kein Schritt mehr offen ist.
- Der nächste Lauf einer [Geplanten Aufgabe](/guide/tasks) erhält den Plan und die Notizen des letzten Laufs, sodass sie dort weitermacht, wo sie aufgehört hat, und die Runden eines [Ziels](/guide/goals#rounds-kept-or-undone) erscheinen unter den Schritten (das Ziel behält sie: Du kannst sie nicht bearbeiten).
- Der Agent einer [vertraulichen Sitzung](#keep-a-session-confidential) hat keine Plan-Werkzeuge, und seine eigene To-do-Liste wird nicht in den Plan übernommen; Schritte, die du hinzufügst, erreichen ihn trotzdem.

## Das Memory eines Projekts aufbauen, bevor der Agent startet

Wenn du auf der Startseite eine Sitzung in einem Projekt startest, dessen [Wiki-Memory](/guide/wiki-memory) noch neu ist (weniger als 10 Artikel, noch kein Aufbau aus dem Verlauf), und das Projekt etwas hat, woraus sich eines aufbauen lässt (Unterhaltungen, Commit-Nachrichten, Dokumente, Notizen, eine README oder ein docs/-Ordner), fragt die Sitzung zuerst nach.

Eine Karte unter deiner Nachricht fragt **Memory von <Projekt> zuerst erstellen?**, mit dem, was gelesen würde, und der ungefähren Dauer, bevor der Agent startet. Die Sitzung zeigt **Braucht dich** (und du bekommst die Benachrichtigung), bis du dich entscheidest:

- **Memory erstellen, dann starten**: Das Memory wird erstellt, die Karte wird zur Fortschrittsanzeige, und die Sitzung zeigt **Memory wird erstellt**.
  - Deine Nachricht wartet („Wird an den Agenten gesendet, wenn das Memory bereit ist“) und geht an den Agenten, sobald der wichtigste Teil geschrieben ist: eine Übersicht über das Projekt aus seinen Dateien, seinen Notizen und den Unterhaltungen mit dem meisten Inhalt.
  - Der Rest wird im Hintergrund weitergebaut, und Agenten finden ihn, sobald er fertig ist.
  - **Jetzt starten** sendet deine Nachricht sofort und lässt den Aufbau weiterlaufen; **Erstellen stoppen** stoppt ihn (was geschrieben wurde, bleibt) und startet den Agenten.
  - Du kannst die App schließen: Der Agent startet von selbst.
  - Schlägt der Aufbau vor diesem Punkt fehl, sagt die Karte das, mit **Erneut versuchen** und **Trotzdem starten**.
  - Wenn der Agent beendet wurde, bevor er deine Nachricht je bekam (er ist abgestürzt, oder der Computer wurde während des Wartens neu gestartet) und nicht erneut gestartet werden kann, bietet die Karte **In neuer Sitzung starten** an: Eine neue Sitzung mit denselben Einstellungen erhält deine Nachricht, übernimmt, was du in der Zwischenzeit gesendet hast, und die leere wird archiviert.
- **Ohne Memory starten**: Der Agent startet jetzt, und dieses Projekt fragt eine Woche lang nicht erneut.
- **Für dieses Projekt nicht fragen**: Es fragt für dieses Projekt nie wieder. **Wiki aus dem Verlauf aufbauen…** bleibt im **⋯**-Menü des Tabs **Memory** in den Details des Projekts.

Alles, was du sendest, während es wartet, geht nach deiner ersten Nachricht an den Agenten. Es fragt nur, wenn du selbst auf der Startseite eine Sitzung startest, nie bei Geplanten Aufgaben, Apps, Subagenten oder Sitzungen, die ein Agent startet, und nicht bei einem Projekt, für das schon ein Aufbau lief.

## Genehmigen oder Ablehnen, was der Agent tun möchte

Wenn der Agent etwas tun möchte, was seine Berechtigungen ihm nicht allein erlauben, wartet er und fragt mit einer Karte am Ende der Unterhaltung: was er ausführen möchte, eine Dateiänderung mit ihrem Diff oder ein anderes Werkzeug und seine Details, dazu, wie lange er schon wartet.

![Eine Genehmigungskarte: der Befehl, den der Agent ausführen möchte, mit den Schaltflächen Erlauben, Diesen Befehl immer erlauben Bash npm test und Ablehnen](images/sessions-approval.webp)

Der Punkt der Sitzung wird gelb, der Posteingang zählt sie mit, und du bekommst eine Benachrichtigung, wenn du sie eingeschaltet hast. Du kannst auf der Karte, im [Posteingang](/guide/inbox) oder, bei einem einfachen Ja oder Nein, direkt in der Benachrichtigung antworten, wo der Browser Schaltflächen anzeigt.

Die Schaltflächen kommen vom Agenten:

- **Claude Code**: **Erlauben**, **Ablehnen** und oft eine Regel wie „Bash npm test immer erlauben“ oder „Alle Änderungen in dieser Sitzung erlauben“.
- **Codex**:
  - **Erlauben**, **Für diese Sitzung erlauben**, **Diesen Befehl immer erlauben**, **Ablehnen**, **Ablehnen und stoppen**.
  - Bei Dateiänderungen: **Änderungen in dieser Sitzung erlauben**.
  - Bei weitergehenden Berechtigungen: **Für diesen Durchlauf erlauben** und **Für diese Sitzung erlauben**.
- **Custom**: **Erlauben**, **Immer erlauben** gefolgt von genau dem, was es abdeckt (nur der Befehl, den du genehmigt hast, sodass nichts danach mitlaufen kann), und **Ablehnen**.
- Andere Agenten: die Auswahl, die sie anbieten.

**Ablehnen** öffnet zuerst ein Feld „Optional: Sag dem Agenten, was er stattdessen tun soll“; drücke noch einmal **Ablehnen**, um mit oder ohne Notiz zu senden. (**Ablehnen** bei Custom und **Ablehnen und stoppen** bei Codex antworten sofort.)

Ein Werkzeug eines verbundenen Kontos, das du auf **Vorher fragen** gestellt hast, fragt nicht in der Sitzung: Der Aufruf wird im Postausgang zurückgehalten, und der Agent macht weiter. Eine Zeile in der Unterhaltung sagt **Wartet im Postausgang auf deine Freigabe** und später, ob er gesendet oder verworfen wurde ([Der Postausgang](/guide/inbox#the-outbox-calls-held-for-your-ok)).

Im Modus **Automatisch** von Claude Code kann die Sicherheitsprüfung einen Befehl direkt verweigern, statt zu fragen. Eine Karte über dem Nachrichtenfeld sagt dann „Claude hat einen Befehl blockiert“ und warum. **Genehmigen und erneut versuchen** stellt die Sitzung auf Fragen um und lässt den Agenten den Befehl erneut ausführen, sodass er als normale Genehmigung zu dir zurückkommt; **Schließen** lässt es dabei.

## Regeln: Was Agenten tun dürfen

Regeln legen fest, was Agenten tun dürfen, unabhängig von ihrem Berechtigungsmodus: **Erlauben** (der Schritt läuft ohne Nachfrage), **Fragen** (er wartet auf dein OK auf einer Karte) oder **Block** (er wird nie ausgeführt). Du schreibst eine Regel in deinen eigenen Worten, zum Beispiel „nie auf main in algoprog/hydor pushen“, „vor dem Senden jeder E-Mail fragen“ oder „Drive: nur Dateien ändern, die der Agent erstellt hat“.

![Einstellungen → Funktionen → Regeln: drei Regeln, jeweils mit Block oder Fragen, dem, was sie abdecken, und einem Schalter, sowie das Feld unter Neue Regel](images/sessions-rules.webp)

Hydor prüft jeden Schritt vor der Ausführung anhand deiner Regeln, und zwar für Claude Code, Codex, Custom und die Agenten, die ACP sprechen.

Eine Regel deckt eines oder mehrere der folgenden Dinge ab:

- **Befehle**: ein Programm und das, was es tut, so gelesen, wie die Shell den Befehl liest. Anführungszeichen, Pipes, `&&`, ein vorangestelltes `sudo` oder `env` verbergen ihn also nicht: `git push` auf einen Branch oder ein Repository oder mit `--force`; `rm` auf Dateien außerhalb des Ordners der Sitzung; `curl` auf eine Website.
- **Dateien**: Dateien lesen, ändern oder löschen, nach Pfad (`~/.ssh/**`, `*.env`) oder innerhalb bzw. außerhalb des Ordners der Sitzung. Ein Link wird dorthin verfolgt, wo die Datei wirklich liegt.
- **Tools verbundener Apps**: ein Tool einer [verbundenen App](/guide/connections), mit Bedingungen dafür, was ihm übergeben wird: die Tools von Gmail, die senden, aber nicht die, die Entwürfe erstellen; GitHub nur in den Repositorys, die du nennst; Drive nur auf den Dateien, die diese Sitzung erstellt hat.
- **Das Web**: die Websites, von denen Agenten Seiten abrufen oder an die sie etwas senden.

### Eine Regel schreiben

1. Öffne [Einstellungen → Funktionen → Regeln](/settings?s=rules&find=New%20rule).
2. Schreibe die Regel unter **Neue Regel** und drücke **Regel erstellen**.
3. Das Hilfsmodell liest deine Worte, und Hydor zeigt dir die Regel zurück: was passiert (**Erlauben**, **Fragen** oder **Block**, was du dort ändern kannst), jedes Element dessen, was sie abdeckt, und ein paar Schritte, die sie **Würde passen** und **Würde nicht passen**.
   - Hydor prüft diese Beispiele selbst, sie zeigen also, was die Regel wirklich tut.
   - Waren deine Worte nicht klar genug, sagt eine Zeile, was nicht in die Regel übernommen werden konnte.
4. Drücke **Regel speichern**, wenn sie richtig klingt, oder **Wörter ändern**, um es noch einmal zu versuchen.

Eine Regel gilt sofort, auch in laufenden Sitzungen. Mit ihrem Schalter schaltest du sie aus, ohne sie zu löschen.

### Für alle Sitzungen, ein Agent, ein Projekt oder eine Sitzung

Regeln werden auf vier Ebenen gespeichert, und jede Ebene, die eine Sitzung erreicht, zählt:

- **Für alle Sitzungen**: in [Einstellungen → Funktionen → Regeln](/settings?s=rules).
- **Ein Agent**: der Bereich **Regeln** in den Einstellungen des Agenten ([Agenten](/guide/agents#change-an-agent)). Seine Sitzungen halten sich daran.
- **Ein Projekt**: der Tab **Regeln** des Projekts ([Projekte](/guide/projects#rules)). Jede Sitzung im Projekt hält sich daran.
- **Eine Sitzung**: **Optionen** → **Regeln** unter dem Nachrichtenfeld oder das Menü der Sitzung → **Sitzungseinstellungen** → **Regeln**. Der Dialog listet auch jede Regel auf, die die Sitzung erreicht.

Wenn mehrere Regeln auf einen Schritt zutreffen, gewinnt die strengste: **Block** vor **Fragen** vor **Erlauben**, egal auf welcher Ebene.

- Ein **Erlauben** lässt einen Schritt nur dann durch, wenn er vollständig abgedeckt ist: `npm test && rm -rf build` braucht eine Regel für beide Teile.
- Einen Schritt, den Hydor nicht sicher lesen kann (ein in einer Variablen gespeicherter Befehl, inline ausgeführter Code, ein Branch, den es nicht ermitteln kann), lässt keine Regel durch, und wo ein **Block** gelten könnte, fragt Hydor stattdessen dich.

### Eine Regel testen

Gib unter **Regel testen** einen Schritt so ein, wie ein Agent ihn ausführen könnte, und drücke **Testen**: einen Befehl (`git push origin main`), `read ~/.ssh/config` oder `write ~/notes.txt`, einen Tool-Aufruf (`gmail: send_email {"to": "someone@example.com"}`) oder eine Webadresse. Du siehst, was deine Regeln damit tun würden (**Blockiert**, **Fragt zuerst**, **Ohne Nachfrage erlaubt** oder dass keine Regel zutrifft), und die Regel dahinter. In den **Regeln** einer Sitzung wird mit allen Regeln getestet, die diese Sitzung erreichen.

### Wenn eine Regel blockiert oder fragt

- Ein Schritt, den eine Regel blockiert, wird nicht ausgeführt: Der Agent erfährt, welche Regel ihn gestoppt hat, und eine dezente Zeile unter dem Durchlauf sagt **Von deiner Regel blockiert** und nennt sie.
- Ein Schritt, nach dem eine Regel fragt, wartet wie jede andere Genehmigung auf einer Karte, mit der Regel darauf genannt, und die Zeile lautet **Durch deine Regel wird zuerst gefragt**. Karten, bei denen eine Regel fragt, warten in jedem Berechtigungsmodus auf dich, auch bei **Bypass** und **Voller Zugriff**.

Nachdem du dieselbe Art von Schritt dreimal erlaubt hast, bietet seine Karte an, eine Regel daraus zu machen: Wähle, wo sie gilt (alle Sitzungen, der Agent, das Projekt oder diese Sitzung), und drücke **Erlauben und als Regel speichern** oder **Nicht noch einmal anbieten**.

### Hier nicht durchgesetzt

Die meisten Agenten lassen Hydor jeden Schritt vorab prüfen. Manche können das in bestimmten Setups nicht, und dann steht bei der Regel **Hier nicht durchgesetzt** samt Begründung:

- **Claude Code** mit in den eigenen Einstellungen ausgeschalteten Hooks: Hydor prüft nur die Schritte, nach denen Claude Code dich fragt (bei **Bypass** keine).
- **Codex**, dessen Version Hydor nicht jeden Schritt vorab prüfen lassen kann, oder mit ausgeschalteten Hooks: nur die Schritte, nach denen es fragt, also die, die seine Sandbox verlassen (bei **Voller Zugriff** keine).
- **Antigravity CLI**, **Grok Build** und andere Agenten, die ACP sprechen: nur die Schritte, nach denen sie dich zuerst fragen.

Regeln für [Tools verbundener Apps](/guide/connections) und für die eigenen Tools von Hydor gelten überall, da diese Aufrufe über Hydor laufen. Custom prüft jeden Schritt.

## Fragen beantworten und Pläne genehmigen

Wenn der Agent dich etwas fragt, zeigt eine Karte mit gelbem Rand die Fragen und ihre Auswahlmöglichkeiten.

![Eine Fragekarte: die Frage Where would you like to stay? mit drei Optionen und Andere, Dateien anhängen, Antworten senden und Überspringen](images/sessions-question.webp)

- Wähle eine Option oder mehrere, wo „Pick any“ steht. Mit **Andere – eigene Antwort eingeben** gibst du deine eigenen Worte ein.
- Mit **Dateien anhängen** fügst du einer Antwort Dateien hinzu.
- Die Tasten 1 bis 9 wählen eine Option der ersten noch unbeantworteten Frage.
- **Antwort senden** schickt sie als deine nächste Nachricht.
  - Wenn die Sitzung beim Fragen angehalten hat, startet **Fortsetzen und antworten** sie mit deiner Antwort neu.
  - Bei einer Claude-Code-Sitzung, die in VS Code oder einem Terminal wartet, beendet **Hier antworten** sie dort und setzt sie hier mit deiner Antwort fort; eine Codex-Sitzung dort muss auch dort beantwortet werden.

Wenn Antigravity CLI eine einzelne Frage mit nummerierten Auswahlmöglichkeiten stellt, wähle auf der Karte eine aus, um ihre Nummer zu senden und deine Wahl im Verlauf zu sehen. Du kannst auch im Nachrichtenfeld antworten.

Kommt die Frage stattdessen als Genehmigungskarte, sind ihre Schaltflächen **Antworten senden** und, für Claude Code, **Überspringen**.

**Pläne.** Der Plan des Agenten wird auf einer Karte genehmigt, und wie, hängt vom Agenten ab:

- **Claude Code**: Im Modus **Plan** liest und plant der Agent und zeigt seinen Plan dann auf einer Karte.
  - **Änderungen genehmigen und automatisch akzeptieren**: Es geht los, und er ändert ohne Nachfrage.
  - **Genehmigen, vor Änderungen fragen**.
  - **Weiter planen**: Er bleibt im Plan-Modus; sag ihm, was er ändern soll.
- **Codex**: In seinem Plan-Modus bespricht und plant Codex zuerst und kann dir Klärungsfragen stellen.
- **Custom**: Sein Plan-Modus endet mit einem nummerierten Plan; wechsle die Berechtigungen (Shift+Tab) und antworte, damit er ausgeführt wird.

## Formulare ausfüllen, die ein Dienst anfordert

Wenn ein verbundener Dienst mitten in einer Aufgabe etwas von dir braucht (ein Datum, eine Auswahl, eine Seite zum Genehmigen), erscheint sein Formular als Karte, egal welcher Agent gerade arbeitet: „Linear bittet dich, ein Formular auszufüllen“, „… bittet dich, eine Seite zu öffnen“ oder „… bittet um Erlaubnis fortzufahren“.

- Fülle die Felder aus und drücke **Senden** (oder **Öffnen**, wodurch die Seite geöffnet wird, oder **Erlauben**).
- Oder drücke **Ablehnen** oder **Nicht jetzt**.

Die eigenen Tool-Server von Codex fragen auf dieselbe Weise. Siehe [Verbundene Apps, Keys und Tools](/guide/connections).

## Wenn ein Durchgang hängen könnte

Die Seitenleiste zeigt, was jede laufende Sitzung gerade tut (siehe [Was eine Zeile zeigt](/guide/start#what-a-row-shows)): „Testet · 2m 10s · npm run check“. Zwei Dinge färben die Zeile bernsteinfarben und setzen einen kleinen Hinweis ans Ende des laufenden Durchgangs in der Unterhaltung:

- **Keine Ausgabe**: Ein Befehl, der seine Ausgabe während des Laufs zeigt (bei Codex ist das so), hat fünf Minuten lang nichts Neues gemeldet: „Seit 7 Min. keine Ausgabe von npm run build“. Befehle, die nur warten (`waitfor`, `job wait`, `sleep`), zählen nie, ebenso wenig ein Programm, das erst am Ende etwas ausgibt.
- **Schlägt erneut fehl**: Derselbe Befehl ist in diesem Durchgang dreimal hintereinander mit einem Fehler beendet worden: „npm test ist 3-mal in Folge fehlgeschlagen“. Die Warnung bleibt, solange er erneut läuft oder solange sein letzter Lauf der fehlgeschlagene ist.

Der Hinweis ist kein Stopp. Die Sitzung arbeitet weiter, wartet nicht auf dich, ihr Punkt pulsiert weiter (bernsteinfarben), und an dein Smartphone oder deinen Desktop wird nichts gesendet. Er hat drei Schaltflächen:

- **Hinweis senden** setzt den Cursor ins Nachrichtenfeld: Eine Nachricht, die du sendest, lenkt den laufenden Durchgang (siehe [Dem Agenten schreiben, während er arbeitet](#message-the-agent-while-it-works)).
- **Stoppen** stoppt den Durchgang, wie „Stoppen“ in der Kopfzeile.
- **Weiterlaufen** blendet den Hinweis für diesen Befehl in diesem Durchgang aus. Er kommt bei einem anderen Befehl und im nächsten Durchgang wieder.

Der Hinweis verschwindet von selbst, sobald der Befehl erfolgreich endet oder der Durchgang zu Ende ist.

## Dem Agenten schreiben, während er arbeitet

Du kannst tippen, während ein Durchlauf läuft. Was die Eingabetaste dann bewirkt, legt **Senden, während ein Agent arbeitet** in [Einstellungen → App → Allgemein](/settings?s=general&find=Sending%20while%20an%20agent%20works) fest, und zwar für jeden Browser:

- **In laufenden Durchlauf senden** (Standard): Die Eingabetaste fügt deine Nachricht dem laufenden Durchlauf hinzu, sodass der Agent sie sofort berücksichtigt. Mit Strg+Eingabe (⌘Eingabe auf dem Mac) kommt sie stattdessen in die Warteschlange.
- **Auf Ende warten**: Die Eingabetaste stellt deine Nachricht in die Warteschlange, damit sie am Ende des Durchlaufs rausgeht. Mit Strg+Eingabe wird sie stattdessen dem Durchlauf hinzugefügt.

Im Nachrichtenfeld steht „Nachricht jetzt senden“ oder „Nachricht vormerken“. Auf einem Touchscreen tut die Senden-Schaltfläche, was die Eingabetaste täte.

Jeder Agent unterstützt es, sich einem laufenden Durchlauf anzuschließen, sowohl bei Nachfragen, die während der Arbeit gesendet werden, als auch bei **Jetzt senden** für eine Nachricht in der Warteschlange:

- Claude Code, Codex, Custom, Antigravity CLI, Grok Build und Hermes nehmen deine Nachricht in den laufenden Durchlauf auf, ohne ihn abzubrechen.
  - Custom nimmt sie beim nächsten Modellschritt auf, nachdem laufende Tools fertig sind.
  - Wenn eine ältere Custom-Sitzung, die über ein App-Update hinweg erhalten blieb, noch keine Live-Nachfragen annehmen kann, oder Antigravity CLI auf eine Berechtigungskarte wartet, bleibt die Nachricht in der Warteschlange, bis es so weit ist.
- Andere ACP-Agenten, die nur jeweils einen Prompt annehmen, stoppen ihren aktuellen Schritt und machen sofort mit deiner Nachricht weiter.

Eine Nachricht, die während der Arbeit des Agenten hineinging, zeigt darunter „sent while working“. Die Antwort des Agenten darauf erscheint als Antwort unter deiner Nachricht, auch wenn der Agent danach mit seiner Arbeit weitermacht.

## Die Warteschlange verwalten

Die **Nachrichtenwarteschlange** über dem Nachrichtenfeld ist zunächst eingeklappt. Die Kopfzeile zeigt, wie viele Nachrichten warten und wann sie gesendet werden. Du siehst auch eine Vorschau der nächsten Nachricht. Tippe darauf, um alle Nachrichten zu sehen. Öffnest du die Warteschlange, klappt **Hintergrundarbeit** zu und umgekehrt.

Bei einer Nachricht aus einer anderen Sitzung siehst du den Absender und eine Vorschau. Wähle die Vorschau aus, um die ganze Nachricht zu lesen. Du kannst eine Nachricht von einem anderen Agenten senden oder aus der Warteschlange entfernen. Bearbeiten kannst du nur deine eigenen Nachrichten.

![Die Nachrichtenwarteschlange über dem Nachrichtenfeld zeigt, wie viele Nachrichten warten und welche als Nächstes gesendet wird](images/sessions-queue.webp)

- Wenn die Warteschlange nicht pausiert ist, wird die nächste Nachricht am Ende des Durchlaufs automatisch gesendet. Warten mehrere, zeigen die Nummern die Reihenfolge an. Ziehe eine Nachricht am Griff, um die Reihenfolge zu ändern.
- **Jetzt senden** sendet nur diese Nachricht. Arbeitet der Agent gerade, erhält er sie im aktuellen Durchlauf. Ist die Warteschlange pausiert, bleiben die übrigen Nachrichten pausiert.
- Wähle in der Zeile deiner Nachricht **⋯ → Bearbeiten**, um den Text zu ändern oder Anhänge zu entfernen. Neue Dateien kannst du über **Anhängen** hinzufügen, einfügen oder ins Feld ziehen. Die Eingabetaste speichert, Esc bricht ab.
- **⋯ → Entfernen** nimmt die Nachricht aus der Warteschlange und löscht ihre Anhänge.
- Die Antwort eines Hydor-Subagenten wartet nicht auf das Ende des Durchlaufs, wenn der Agent sie während der Arbeit aufnehmen kann ([So kommen Antworten zurück](/guide/research#how-replies-come-back)).
  - Sie erscheint mit „goes in at the next step“, bis der Agent sie hat, und mit **Entfernen** holst du sie zurück (Codex gibt sie nicht zurück).
  - Antworten, die auf das Ende des Durchlaufs warten, gehen gemeinsam in einer Nachricht hinaus.
- Wenn du den Agenten stoppst oder die App neu startet, steht in der Kopfzeile **Pausiert**. Mit **Warteschlange fortsetzen** werden die Nachrichten der Reihe nach gesendet, sobald der Agent wieder frei ist.
  - Nachrichten, die Agenten einander senden (die Nachrichten einer Sitzung an ihre Hydor-Subagenten und deren Antworten), pausieren bei einem Neustart nicht: Arbeitet der Agent, auf den sie warten, noch, geht eine Antwort in seinen Durchlauf, und die anderen gehen hinaus, wenn der Durchlauf endet.
  - Auch ein erreichtes **Ausgabenlimit** hält die Warteschlange an; wenn du das Limit erhöhst, geht es weiter.

## Später senden und wiederholen

Nicht jetzt, sondern später: Der Pfeil neben der Senden-Schaltfläche (**Später senden**; auf dem Smartphone öffnet ihn auch langes Drücken auf die Senden-Schaltfläche) hält fest, was du geschrieben hast, und sendet es zu einer Zeit, die du wählst. Der Text bleibt im Feld, bis du eine Zeit auswählst.

- **In einer Stunde**, **Heute Abend** (18:00), **Morgen früh** (09:00) und **Nächsten Montagmorgen** (09:00). Eine Zeit, die schon vorbei ist (**Heute Abend** um 20:00), wird nicht angeboten.
- **Zeit wählen …**: ein Datum und eine Uhrzeit in deiner Zeitzone.
- **Wiederholen …**: jeden Tag, jeden Werktag, jede Woche an einem Tag deiner Wahl oder jeden Monat an einem bestimmten Datum, zur eingestellten Uhrzeit, mit einem optionalen Datum bei **Endet am**. Der Dialog nennt, wann die erste Nachricht gesendet wird („Erster Versand: Mo 09:00“). Ein Monat ohne dieses Datum (den 31.) wird übersprungen.

![Zwei Nachrichten, die unter der Warteschlange und über dem Nachrichtenfeld auf späteres Senden warten: eine für morgen früh und eine, die jeden Werktag wiederholt wird, jeweils mit Jetzt senden, Bearbeiten und Abbrechen](images/sessions-later.webp)

Jede Nachricht wartet unter der Warteschlange, über dem Nachrichtenfeld, auf jedem Gerät, das du benutzt:

- Ihr Text (zwei Zeilen, dann **mehr**) und wann sie gesendet wird: „Wird Mo 09:00 gesendet“, oder bei einer Wiederholung „Jeden Werktag um 09:00 · nächste Mo 09:00 · bis 21. Jan. 2027“.
- **Jetzt senden** sendet sie sofort. Eine Nachricht, die sich wiederholt, läuft wie bisher weiter, eine einmalige ist damit erledigt.
- **Bearbeiten** ändert ihren Text und ihre Zeit oder macht aus einer einmaligen Nachricht eine Wiederholung.
- **Abbrechen** entfernt sie.

Wenn die Zeit gekommen ist, geht die Nachricht als deine eigene Nachricht Wort für Wort in die Sitzung: Es wird nichts hinzugefügt, und der Agent arbeitet mit dem Modell und den Berechtigungen der Sitzung, wie bei jeder Nachricht, die du sendest. Arbeitet der Agent dann gerade, kommt sie in die Warteschlange wie eine Nachricht, die du eingereiht hast. Eine einmalige Nachricht verschwindet, sobald sie gesendet wurde, eine Wiederholung nach ihrem Enddatum. Die Sitzung darf in der Zwischenzeit gestoppt sein: Die Nachricht weckt sie auf.

Ein paar Limits halten es übersichtlich:

- Anhänge gehen nur mit **Jetzt senden**: Liegen Dateien im Feld, weist das Menü darauf hin.
- Eine Sitzung hält bis zu 20 wartende Nachrichten.
- Eine Nachricht an eine Sitzung, die du löschst, wird mit einem Hinweis verworfen. Eine, die dreimal hintereinander nicht gesendet werden kann, stoppt und zeigt den Grund; mit **Bearbeiten** wird sie erneut gesendet.

Diese Nachrichten stehen auch unter [Einstellungen → Geplante Aufgaben](/settings?s=tasks) mit einer Markierung **Nachricht** und dem Namen ihrer Sitzung. Dort kann jede sofort gesendet, pausiert oder abgebrochen werden ([Später gesendete Nachrichten](/guide/tasks#messages-sent-later)). Bitte einen Agenten in der Unterhaltung, eine einzurichten („Sende mir das am Montag um 9“): Er zeigt eine Karte zur Bestätigung, wie bei jeder geplanten Aufgabe.

## Agent, Modell, Aufwand oder Berechtigungen ändern

Das Nachrichtenfeld einer Sitzung hat den **Agent** der Startseite und seine drei Auswahlen **Modell**, **Aufwand** und **Berechtigungen** in einem Chip neben dem **+** (es öffnet **Optionen**, auf dem Handy ein Sheet von unten). Der Chip nennt den Agenten und das Modell sowie Aufwand und Berechtigungen, wenn sie vom Üblichen abweichen; er wird gelb, solange der Agent alles ohne Nachfrage tun darf (**Bypass** oder **Voller Zugriff** bei Codex).

Darunter findest du weitere Einstellungen für die Sitzung.

- **Konto**: Ein anderes Konto übernimmt die Sitzung ab deiner nächsten Nachricht; wird angezeigt, wenn der Agent zwei oder mehr Konten hat.
- **Vertraulich** und **Arena**: werden so angezeigt, wie sie sind. Beide werden beim Start einer Sitzung gewählt, und ein Klick sagt, wie du die andere Variante bekommst.
- **Memory** und **Ausgabenlimit**.
- **Schwarm**, **Forschung** und **Richtlinien**: dieselben Auswahlen und Dialoge wie unter [Sitzungseinstellungen](/guide/research#turn-it-on) im Sitzungsmenü. Schwarm und Forschung ändern sich ab deiner nächsten Nachricht.

Was eine Änderung bewirkt:

- Ein anderer Agent gilt ab deiner nächsten Nachricht (siehe [Den Agenten in einer Sitzung wechseln](/guide/agents#switch-agents-in-a-session)).
- Eine Änderung von Modell, Aufwand oder Berechtigungen gilt sofort für den laufenden Agenten und bleibt bei der Sitzung. Mit Shift+Tab wechselst du zum nächsten Berechtigungsmodus.
- Im Menü **Modell** kannst du auch ein Modell eines anderen Programms wählen – Claude Code, Codex, Antigravity CLI, Grok Build, Custom oder einen anderen hinzugefügten Agenten –, über die Tabs oben oder per Suche in allen. Wenn du eines wählst, wird die Unterhaltung mit deiner nächsten Nachricht in diesem Programm fortgesetzt (siehe [In einem anderen Agenten fortfahren](#continue-in-another-agent)).

## Einen Teil einer Antwort zitieren

Markiere Text in einer Antwort des Agenten oder in einer deiner eigenen Nachrichten: Über dem Text erscheint eine Schaltfläche **Zitat** (auf einem Touchscreen darunter). Sie setzt den Text als Zitat ins Nachrichtenfeld, mit dem Cursor dahinter, damit du auf diesen Teil antworten oder etwas zurückholen kannst, das du früher gesagt hast.

## Nachrichten anheften

Hefte eine Nachricht an, die wichtig ist (eine Regel von dir, eine Entscheidung, die Aufgabenstellung), damit der Agent sie auch dann behält, wenn die Unterhaltung verdichtet wird.

1. Klicke unter einer beliebigen Nachricht auf **Anheften**: unter deiner eigenen oder unter der Antwort des Agenten. Die Schaltfläche steht neben **Nachricht kopieren** und wird zu **Lösen**, sobald die Nachricht angeheftet ist.
2. Über der Unterhaltung erscheint unter dem Plan eine Zeile **Angeheftet · 2** (auch auf dem Smartphone, unter dem Titel). Sie ist wie der Plan eingeklappt; ein Klick zeigt die ersten Zeilen jeder angehefteten Nachricht.
3. **Dorthin springen** scrollt zur Nachricht und hebt sie hervor; liegt sie weit zurück, werden dafür ältere Teile der Unterhaltung geladen. **Lösen** entfernt die Anheftung.

Die App behält eine Kopie des Textes der Nachricht (bis zu 4.000 Zeichen) mit ihrer Stelle in der Unterhaltung. So bleibt eine Anheftung bestehen, wenn sich die Unterhaltung darunter ändert: nach einer Verdichtung oder wenn du [in einem anderen Agenten fortsetzt](#continue-in-another-agent). In einer Sitzung lassen sich bis zu 20 Nachrichten anheften. Eine [vertrauliche Sitzung](#keep-a-session-confidential) behält nichts, also hat sie keine Anheftungen.

Was der Agent davon erfährt:

- **Wenn du anheftest, während er arbeitet**, sagt ihm die App es mit deiner nächsten Nachricht („The user pinned a message in this session, so it matters to them: …“), damit er weiß, dass die Nachricht wichtig ist.
- **Nach einer Verdichtung** und wenn eine Sitzung wieder startet, gehen die angehefteten Nachrichten zusammen mit dem Plan an ihn zurück, unter „Messages the user pinned in this session:“. Lange werden dort gekürzt; `plan_get` listet sie vollständig auf.
- **Eine [Verzweigung](#fork-a-session)** erhält eine Kopie der angehefteten Nachrichten, so wie sie eine Kopie des Plans erhält.
- Agenten können nichts anheften oder lösen: Anheften ist deine Sache. Wenn du den Plan leerst, bleiben die angehefteten Nachrichten.

## Text in einer Sitzung suchen

Drücke Strg+F (⌘F) in einer Sitzung. **In dieser Sitzung suchen** durchsucht deine Nachrichten und die des Agenten, auch die noch nicht geladenen Teile (nicht die Ausgabe von Befehlen). Gib mindestens zwei Buchstaben ein; es springt zum neuesten Treffer, hebt die Wörter hervor und zeigt „3 of 12“.

- Mit Eingabe geht es zum älteren Treffer, mit Shift+Eingabe zum neueren (oder nutze die Pfeile), und Esc schließt die Suche.
- Eine eingeklappte lange Nachricht öffnet sich an der Fundstelle.
- Eine Nachricht, die im Suchfeld (Strg+K) gewählt wird, öffnet ihre Sitzung mit dieser bereits ausgefüllten Leiste.

## Mehr im Nachrichtenfeld

- ↑ in einem leeren Feld holt deine früheren Nachrichten in dieser Sitzung zurück, die neueste zuerst; ↓ geht wieder vorwärts.
- Was du tippst, wird in diesem Browser für jede Sitzung als Entwurf behalten, sodass es noch da ist, wenn du zurückkommst.
- Strg+S (⌘S) legt den Entwurf beiseite und leert das Feld; Strg+S in einem leeren Feld holt ihn zurück.
- Ein sehr langer eingefügter Text (32.000 Zeichen oder mehr) wird als Textdatei angehängt, statt das Feld zu füllen.
- Der Platzhalter sagt dir, was das Senden bewirkt: „Message Claude…“ oder „Message to continue…“, wenn der Agent nicht läuft: Das Senden startet ihn dann mit der ganzen Unterhaltung neu.

## Das Details-Panel: Änderungen, Befehle und Infos

Mit **Details** in der Kopfzeile öffnest du ein Panel mit fünf Tabs. Auf einem breiten Bildschirm liegt es neben der Unterhaltung und bleibt offen, wenn du zwischen Sitzungen wechselst. Auf einem schmaleren Bildschirm schiebt es sich über die Seite. Auf dem Smartphone öffnet es sich nur, wenn du es aufrufst.

![Der Tab „Infos“ des Details-Panels: der Agent, Status, Ordner, Branch und Modell, wann die Sitzung gestartet wurde, ihre Aktivität, Tokens, Ausgabegeschwindigkeit und wo sie gestartet wurde](images/sessions-details.webp)

- Unter **Ausgabe** kannst du Dateien und Seiten aus der Sitzung öffnen.
- **Aktivität** zeigt die letzten Nachrichten und Aktionen, die neuesten zuerst.
- **Änderungen**: jede Datei, die die Sitzung geändert hat, die am stärksten geänderten zuerst, mit hinzugefügten und entfernten Zeilen. Klicke auf eine Datei, um den Diff jeder Bearbeitung zu sehen; mit **Öffnen** öffnest du die Datei.
- **Befehle**: jeder Shell-Befehl, den der Agent ausgeführt hat, die neuesten zuerst, mit den Filtern **Alle**, **Fehlgeschlagen** und **Hintergrund**. Klicke auf einen Befehl, um seine Ausgabe zu sehen.
- **Infos**: die Fakten zur Sitzung.
  - Der Agent, der Status (wie in der Kopfzeile: **Fertig**, **Angehalten**, **Fehlgeschlagen** oder was er gerade tut), Ordner, Branch, Modell und Aufwand sowie wie viel vom Kontext belegt ist.
  - Wann sie gestartet wurde und wann sie zuletzt aktiv war, ihre Aktivität (Prompts, Turns, Tool-Aufrufe, Befehle), Tokens (eingehend, gecacht, ausgehend), die API-Kosten (was dieselbe Arbeit zu API-Preisen kosten würde) und die Ausgabegeschwindigkeit.
  - Wo sie gestartet wurde (Hydor, VS Code, ein Terminal, die Desktop-App von Claude …).
  - Solange ihr Agent läuft, **Zugehörige Programme**: was sie gerade verbrauchen (CPU, Arbeitsspeicher und wie viele es sind), mit den [Limits](/guide/app#limit-each-session), unter denen sie laufen.
  - Darunter: ihre Hintergrundaufgaben (öffne eine, um zu sehen, was sie getan hat, oder **Stoppen** sie) und **Im Terminal fortsetzen**: der Befehl, der die Sitzung in einem Terminal fortsetzt, und die Sitzungs-ID, jeweils mit einer Kopieren-Schaltfläche (Claude Code und Codex).

## Die Anzeigen lesen: Kontext, Cache und Geschwindigkeit

In schmalen Nachrichtenfeldern zeigt **Optionen** gegebenenfalls nur das Schieberegler-Symbol. Die Kontextanzeige bleibt separat.

Ein kleiner Ring mit einer Prozentzahl neben dem Mikrofon füllt sich, je mehr die Unterhaltung vom Kontextfenster des Modells belegt; der Rest steht am Ende des Menüs des Chips „Optionen“:

- **Kontext**: der Ring und die Zeile **Kontext** in den Optionen („42 % belegt“). Zeige auf den Ring, um die genaue Anzahl der Tokens zu sehen. Über 85 % wird er bernsteinfarben.
  - Klicke auf den Ring oder auf **Verdichten** in den Optionen, um die Unterhaltung zu verdichten (nicht, während ein Turn läuft).
  - In einer Custom-Sitzung zeigst du auf den Ring, um die Tokens und eine Aufschlüsselung zu sehen, wofür sie verwendet werden; die Aufschlüsselung findest du unter dem Pfeil der Zeile **Kontext**. Custom verdichtet von selbst, deshalb gibt es kein **Verdichten**, und ein Klick auf den Ring bewirkt nichts (siehe [Lange Unterhaltungen und lange Ausgaben](/guide/custom#long-conversations-and-long-output)).
- **cache 4m** (Claude Code): Der Prompt-Cache hält die Unterhaltung eine Weile bereit (5 Minuten oder eine Stunde), sodass die nächste Nachricht günstiger und schneller ist.
  - Er zählt herunter, solange du nichts sendest; eine Nachricht davor nutzt ihn weiter und startet die Zählung neu.
  - **Cache kalt** bedeutet, dass die nächste Nachricht ihn neu aufbaut.
- **85 tok/s**: wie schnell die letzte Antwort geschrieben wurde, in Tokens pro Sekunde.

## Einen Turn stoppen, den Agenten beenden oder fortsetzen

Die Schaltfläche **Stoppen** neben dem Nachrichtenfeld hat einen rotierenden Ring, während der Agent startet oder arbeitet. Der Ring pausiert, wenn der Agent dich braucht, und steht still, wenn dein Gerät reduzierte Bewegung verlangt.

So wechselt eine Sitzung zwischen den Zuständen, die ihre Kopfzeile zeigt:

```mermaid
flowchart TD
  A[Du schickst eine Nachricht] --> B[Arbeitet]
  B <-- eine Freigabe oder eine Frage, dann deine Antwort --> C[Braucht dich]
  B --> D{Wie endet der Durchlauf?}
  D -- er ist fertig --> E[Fertig]
  D -- du drückst Stoppen --> F[Angehalten]
  D -- er endet mit einem Fehler --> G[Fehlgeschlagen]
  E & F & G --> H[Eine Nachricht oder Fortsetzen startet ihn erneut]
  H --> B
```

Nachdem der Turn vorbei ist, bleibt die Schaltfläche „Stoppen“ mit ihrem Ring bestehen, solange Hintergrundaufgaben oder Subagents, die der Agent gestartet hat, noch laufen, etwa ein Hydor-Subagent, ein Claude-Code-Subagent, ein weiterlaufender Befehl oder ein Monitor. Die Senden-Schaltfläche liegt daneben, und das Feld nimmt deine Nachrichten wie gewohnt entgegen.

Zeige auf „Stoppen“, um zu sehen, was es stoppt: „Stoppt diesen Turn, 2 Subagents und 1 Hintergrundaufgabe“ oder „Stoppt 2 Subagents“. Es stoppt all das auf einmal: den Turn, jeden laufenden Subagent und jede laufende Hintergrundaufgabe sowie die, die diese wiederum gestartet haben.

- Ein so gestoppter Hydor-Subagent meldet sich nicht bei seinem übergeordneten Agenten zurück. Ein Bericht, der schon unterwegs war, wartet in dessen pausierter Warteschlange, statt ihn aufzuwecken. Mit **Warteschlange fortsetzen** gibst du ihn frei.
- Jobs, die die Sitzung gestartet hat (mit dem Befehl `job` oder durch Läufe von Experimenten), und Arbeit, die ihr Agent von selbst weiterlaufen ließ (Hydor findet sie selbst), halten sie bei der Arbeit, bis sie enden: Ihre Zeile in der Seitenleiste lautet „Wartet auf 2 Jobs · Schritt 1200/5000 · noch 6 Min.“ (oder „Wartet auf 3 Läufe · nDCG@10 0.412 ↑ · noch 38 Min.“) und „Arbeitet · 1 im Hintergrund“, wenn auch ein eigener Befehl läuft. „Stoppen“ stoppt sie nicht und erscheint deshalb für sie allein nicht: Stoppe sie unter **Jobs**.

Was du tun kannst:

- **Einen Turn stoppen**: Drücke **Stoppen** in der Kopfzeile oder die runde quadratische Schaltfläche neben dem Nachrichtenfeld, die auch stoppt, was die Sitzung gestartet hat (siehe oben). (Esc stoppt ihn nicht: Es schließt nur, was offen ist, etwa die Suchleiste oder eine Liste.)
  - Der Agent hört auf, womit er gerade beschäftigt ist; der Turn zeigt „Gestoppt nach …“.
  - Die Sitzung zeigt sich in dem Moment als angehalten, in dem du **Stoppen** drückst, auch wenn der Agent ein paar Sekunden zum Beenden braucht (etwa um einen laufenden Befehl abzuschließen); arbeitet der Agent 20 Sekunden später noch, zeigt die Sitzung ihn wieder als arbeitend.
  - Der Agent bleibt für deine nächste Nachricht bereit, und die Warteschlange pausiert, bis du sie fortsetzt.
- **Den Agentenprozess stoppen**: das Menü der Sitzung (⋯) → **Mehr** → **Agentenprozess stoppen**, wenn kein Turn läuft. Das Programm des Agenten wird beendet; die Sitzung und ihr Verlauf bleiben erhalten, und sie zeigt, wie ihr letzter Turn endete (**Fertig**, **Angehalten** oder **Fehlgeschlagen**).
- **Fortsetzen**: Mit **Fortsetzen** in der Kopfzeile startest du den Agenten mit der ganzen Unterhaltung erneut, oder du sendest einfach eine Nachricht („Nachricht zum Fortfahren …“): Das startet ihn ebenfalls neu, für Claude Code, Codex und Custom gleichermaßen.
  - Nach **Fertig** ist **Fortsetzen** eine dezentere Schaltfläche, da deine nächste Nachricht ausreicht.
  - Wurde die Sitzung vor wenigen Sekunden beschrieben, etwa aus VS Code oder einem Terminal, fragt die App zuerst nach, da zwei Programme, die in dieselbe Sitzung schreiben, ihren Verlauf beschädigen können.
- Ein Agent, der im Leerlauf bleibt, stoppt nach drei Stunden von selbst (wenn nichts auf dich wartet und keine Hintergrundaufgabe läuft); deine nächste Nachricht startet ihn wieder.

## Der Sitzung ein Ziel geben

Ein Ziel hält den Agenten Runde für Runde bei der Arbeit, bis Prüfungen, auf die ihr euch geeinigt habt, erfüllt sind. Setze eines über das Menü der Sitzung (⋯) → **Ziel setzen**, oder starte eine Sitzung mit einem Ziel über **Optionen** auf der Startseite. Wie Ziele funktionieren, von der Einigung auf die Prüfungen bis zum Steuern eines laufenden Ziels, steht unter [Ziele](/guide/goals).

## Eine Sitzung verzweigen

Eine Verzweigung ist eine neue Sitzung, die mit dieser Unterhaltung beginnt und dann etwas anderes ausprobiert; diese Sitzung bleibt, wie sie ist.

1. Öffne das Menü der Sitzung (⋯) → **Verzweigen**, oder drücke unter einer Antwort **Ab dieser Antwort verzweigen** (jede Antwort bei Claude Code; bei Codex und Custom die letzte Antwort eines abgeschlossenen Turns), um die Unterhaltung nur bis dorthin zu behalten.
2. Schreibe, was die Verzweigung tun soll („Was soll die Verzweigung stattdessen versuchen?“).
3. Drücke **Verzweigen** (oder Strg+Enter).

Die Verzweigung öffnet sich mit dem Titel „… · fork“, mit demselben Agenten, Modell, Aufwand, denselben Berechtigungen und demselben Konto (ist dieses Konto abgemeldet oder an seinem Limit, wechselt die Sitzung, die du verzweigst, zuerst zu einem anderen Konto). Eine Zeile oben sagt „Verzweigt von …“ mit **Öffnen** (eine Codex-Verzweigung zeigt nur, was danach kam; die frühere Unterhaltung steht im Original).

- Verzweigungen funktionieren für Claude Code, Codex und Custom, nicht für eine Sitzung, die in einer anderen App geöffnet ist.
- Auch eine Claude-Code-Antwort aus der Zeit vor dem Verdichten der Unterhaltung lässt sich verzweigen: Die Verzweigung beginnt mit der ganzen Unterhaltung bis zu dieser Antwort, so wie sie vor dem Verdichten war.
- Die Verzweigung hat außerdem eine Kopie des [Plans](#the-plan) dieser Sitzung und erfährt davon mit ihrer ersten Nachricht.

## Von hier aus bearbeiten

Gehe zu einer deiner Nachrichten zurück und sage stattdessen etwas anderes:

1. Drücke unter deiner Nachricht **Von hier aus bearbeiten**.
2. Ändere den Text.
3. Setze ein Häkchen bei **Dateien auf den Stand vor dieser Nachricht zurücksetzen**, wenn die Änderungen des Agenten seitdem ebenfalls rückgängig gemacht werden sollen.
4. Drücke **Von hier senden** (Enter) oder **Abbrechen** (Esc).

Die Unterhaltung geht in einer Kopie bis kurz vor dieser Nachricht weiter, die den Titel dieser Sitzung übernimmt; diese Sitzung wird archiviert. Stoppe zuerst den Agenten, wenn ein Turn läuft. „Von hier aus bearbeiten“ funktioniert für Claude Code, Codex und Custom.

Dateien zurücksetzen:

- Das funktioniert für Claude Code (über dessen eigene Checkpoints von Nachrichten, die aus dieser App gesendet wurden), für Custom (die Dateien, die seine eigenen Bearbeitungen geändert haben; was Befehle geändert haben, bleibt) und für jede Sitzung in einem Worktree (bei jeder gesendeten Nachricht wird ein Snapshot erstellt).
- Codex-Sitzungen können Dateien nur in einem Worktree zurücksetzen.
- Es wird abgelehnt, solange das [Ziel](/guide/goals) der Sitzung ihre Dateien prüft oder zurücksetzt („Das Ziel dieser Sitzung prüft gerade ihre Dateien: Warte, bis es fertig ist, oder pausiere zuerst das Ziel“); das Ziel selbst endet, wenn die Sitzung ersetzt wird.

## In einem anderen Agenten fortsetzen

Übergib die Unterhaltung an einen anderen Agenten und mach dort weiter:

1. Öffne unter dem Nachrichtenfeld **Optionen** → **Modell**, wähle den Tab eines anderen Programms (oder suche in allen) und wähle ein Modell – oder öffne das Menü der Sitzung (⋯) → **Fortsetzen in** und wähle **Claude Code**, **Codex**, **Custom**, **Antigravity CLI**, **Grok Build** oder einen anderen hinzugefügten Agenten.
2. Ein Hinweis über dem Nachrichtenfeld sagt, dass deine nächste Nachricht dorthin geht; die Auswahl von Modell, Aufwand und Berechtigungen gilt nun für den neuen Agenten. Drücke × („Hier bleiben“) oder wähle eines der eigenen Modelle dieser Sitzung, um abzubrechen.
3. Schreibe eine Nachricht oder sende einfach, um fortzufahren. Wenn du eine Anfrage sendest, erscheint sie sofort in derselben Unterhaltung. Schlägt der Wechsel fehl, kommt dein Entwurf ins Nachrichtenfeld zurück.

- Der Agent startet mit dem Modus, der vor dem Senden unter **Optionen → Berechtigungen** angezeigt wird, einschließlich des angezeigten Standards des neuen Programms, wenn du keinen Modus gewählt hast. Eine ausdrückliche Auswahl hat Vorrang; Codex behält zum Beispiel **Voller Zugriff**, wenn die Option das anzeigt.
- Die Unterhaltung bleibt in derselben Sitzung und unter derselben URL, der frühere Chat bleibt sichtbar. Ordner, Projekt, Worktree, Dateien, gespeicherte Seiten und andere Artefakte bleiben bei ihr.
- Der neue Agent erhält die native Verdichtung des vorherigen Agenten, sofern vorhanden, sonst den jüngsten Kontext, und einen Verweis auf das vollständige Transkript.
- Das funktioniert zwischen allen deinen Agenten (außer bei vertraulichen und reinen Browser-Sitzungen). Eine Verzweigung erzeugt weiterhin eine eigene Sitzung.

## Die Unterhaltung verdichten

Beim Verdichten wird der bisherige Verlauf durch eine Zusammenfassung ersetzt, wodurch im Kontext des Modells Platz für das Kommende frei wird. Nutze das Menü der Sitzung (⋯) → **Mehr** → **Unterhaltung verdichten** oder klicke auf die Kontextanzeige im Nachrichtenfeld und bestätige mit **Verdichten**. Das funktioniert für Claude Code und Codex, zwischen den Turns. Custom verdichtet eine lange Unterhaltung von selbst. Der [Plan](#the-plan) der Sitzung bleibt erhalten: Der Agent bekommt ihn in einer kurzen Notiz erneut.

## Umbenennen, anheften, zurückstellen, abschließen, archivieren oder löschen

Die meisten dieser Aktionen findest du im Menü der Sitzung (⋯) und im Menü ihrer Zeile in der Seitenleiste: Zeige auf die Zeile und klicke am Ende auf **⋯** oder klicke mit der rechten Maustaste darauf (auf dem Smartphone tippst du auf das **⋯**).

- **Umbenennen**: Gib einen neuen Titel ein (bis zu 200 Zeichen); mit Enter speicherst du, mit Esc brichst du ab. Dasselbe bewirkt ein Doppelklick auf den Titel in der Kopfzeile oder in der Seitenleiste oder F2 bei einer ausgewählten Zeile.
- **Ordner umbenennen** (in der Seitenleiste, bei einer Sitzung ohne Projekt): ein eigener Name für den Ordner, in dem die Sitzung arbeitet. Die Seitenleiste, die Sitzungszeilen und die Ordnermenüs zeigen ihn auf jedem Gerät an; auf der Festplatte behält der Ordner seinen eigenen Namen. Lass das Feld leer, um den Namen des Ordners selbst zu verwenden.
- **Auswählen** (in der Seitenleiste): wählt die Zeile aus, damit du mehrere Sitzungen auf einmal archivieren, zurückstellen, verschieben, abschließen oder löschen kannst. Siehe [Mehrere Sitzungen auswählen](/guide/start#select-several-sessions).
- **In Ordner verschieben** (in der Seitenleiste): legt die Sitzung in einen deiner Ordner für Sitzungen, nimmt sie wieder heraus oder erstellt einen neuen Ordner dafür. Du kannst die Sitzung auch auf die Überschrift eines Ordners ziehen. Siehe [Sitzungen in Ordnern sortieren](/guide/start#sort-sessions-into-folders).
- **In Projekt verschieben** (in der Seitenleiste, sobald du Projekte hast): legt die Sitzung in ein anderes Projekt oder in keins. Du kannst die Zeile auch auf die Überschrift eines Projekts ziehen. Siehe [Eine Sitzung in ein anderes Projekt verschieben](/guide/start#move-a-session-to-another-project).
  - Es ändert sich nur ihr Projekt, daher gelten ab ihrer nächsten Nachricht die Richtlinien, das Memory und die Dokumente dieses Projekts.
  - Sie arbeitet weiter in ihrem Ordner, verlässt ihren Ordner in der Seitenleiste, und ihre Hydor-Subagent-Sitzungen ziehen mit um.
  - Eine Meldung sagt, wohin sie verschoben wurde, mit **Rückgängig machen**.
- **Oben anheften** / **Lösen**: Angeheftete Sitzungen bleiben in der Gruppe **Angepinnt**, in der Reihenfolge, in die du sie ziehst. Du kannst auch eine Sitzung aus den Gruppen darunter (die eines Projekts oder Ordners, Heute, Gestern …) auf „Angepinnt“ ziehen oder auf „Zum Anheften hier ablegen“, wenn noch nichts angeheftet ist.
- **Zurückstellen**: blendet die Sitzung in der Gruppe **Zurückgestellt** unten aus, bis **Eine Stunde lang**, **Für 3 Stunden**, **Heute Abend** (solange es vor 17 Uhr ist), **Morgen früh**, **Nächste Woche** (Montagmorgen) oder **Datum und Uhrzeit auswählen** erreicht ist. Sie kommt von selbst zurück, mit einem Hinweis, oder früher, wenn sie dich braucht. Mit „Zurückstellung aufheben“ holst du sie sofort zurück.
- **Benachrichtigungen**: welche Benachrichtigungen diese Sitzung sendet: **Alle**, **Nur wenn ich gebraucht werde** (Genehmigungen, Fragen und Fehler) oder **Keine**, jeweils für eine Stunde, bis morgen früh (9 Uhr) oder bis du es änderst. Ihre Einstellung hat Vorrang vor der ihres Projekts. Siehe [Eine Sitzung oder ein Projekt stummschalten](/guide/inbox#mute-a-session-or-a-project).
- **Abschließen: vorerst erledigt**: für abgeschlossene Arbeit. Der Agent stoppt (die Option wird nicht angeboten, solange eine Runde läuft), und die Sitzung gilt als gelesen; ihr Verlauf und ein eventuelles Worktree bleiben erhalten. Bei einer Sitzung in einem Worktree öffnet sich der Dialog des Worktrees, damit du es entfernen kannst.
- **Archivieren** / **Aus Archiv holen**: nimmt die Sitzung aus der Liste; es wird nichts gelöscht.
  - Ihre Hydor-Subagent-Sitzungen in jeder Tiefe, die noch nicht archiviert sind, werden mit archiviert.
  - Archivierte Sitzungen findest du über das Suchfeld (Ctrl+K), sie sind mit **Archiviert** markiert; öffne eine und wähle in ihrem Menü **Aus Archiv holen**.
  - Die Subagent-Sitzungen, die mit ihr archiviert wurden, kommen ebenfalls zurück, während eine, die du einzeln archiviert hast, archiviert bleibt.
- **Sitzung löschen**: Nach deiner Bestätigung wird der Verlauf der Sitzung von der Festplatte entfernt, sodass sie auch in der Kommandozeile des Agenten und in VS Code verschwindet. **Löschen** im Menü ihrer Zeile in der Seitenleiste bewirkt dasselbe.
  - Ihre Hydor-Subagent-Sitzungen werden mit gelöscht, auch archivierte, und die Rückfrage nennt die Anzahl („Ihre 3 Subagent-Sitzungen werden mit gelöscht.“).
  - Das lässt sich nicht rückgängig machen.

Bis du sie löschst, behält die App jede Sitzung, auch wenn das eigene Programm des Agenten seine Unterhaltung löscht (Claude Code tut das nach 30 Tagen, sofern nichts anderes eingestellt ist): Sie kommt zurück, wird aufgelistet und lässt sich öffnen. Sitzungen, die ein Jahr lang niemand benutzt hat, werden von selbst gelöscht, es sei denn, du heftest sie an oder änderst das unter Einstellungen → Allgemein (siehe [Inaktive Sitzungen löschen](/guide/app#delete-inactive-sessions)).

Anheften, Lösen, Archivieren, Aus Archiv holen und Zurückstellen zeigen einen Hinweis mit **Rückgängig machen**, und mit Ctrl+Z machst du sie innerhalb von 8 Sekunden rückgängig. Um eine dieser Aktionen auf mehrere Sitzungen gleichzeitig anzuwenden, wähle sie in der Seitenleiste aus (siehe [Mehrere Sitzungen auswählen](/guide/start#select-several-sessions)).

## Schreibgeschützten Link teilen

Das Menü der Sitzung (⋯) → **Schreibgeschützten Link teilen** erstellt einen Link, den jeder ohne dein Passwort öffnen kann (nicht für eine [vertrauliche Sitzung](#keep-a-session-confidential)). Man sieht die Unterhaltung, während sie entsteht (Nachrichten, die Schritte mit Namen, Dateiänderungen und Seiten, die der Agent gezeigt hat), aber weder die Ausgabe von Befehlen noch das Denken des Agenten, und man kann nichts eingeben oder ändern.

1. Wähle, wie lange er funktioniert (**Ein Tag**, **Eine Woche**, **Einen Monat**, **Bis zur Deaktivierung**).
2. Klicke auf **Link erstellen**; der Link wird nur einmal angezeigt.

Derselbe Dialog listet die Links auf, die gerade funktionieren, wie oft jeder geöffnet wurde, und deaktiviert einen davon. Siehe [Smartphones, andere Computer und Teilen](/guide/devices).

## Eine Unterhaltung exportieren

Das Menü der Sitzung (⋯) → **Exportieren** holt die Unterhaltung aus dem Chat heraus:

- **Als Markdown exportieren** lädt sie als Markdown-Datei herunter, benannt nach dem Titel der Sitzung, zum Aufbewahren, Weitergeben oder Öffnen in jeder Notizen-App.
- **Als Markdown kopieren** legt denselben Text in die Zwischenablage, damit du ihn in Notizen, eine E-Mail oder eine andere App einfügen kannst.
- **Als Dokument behalten** macht ein Dokument daraus, das im Projekt der Sitzung aufbewahrt wird (es erscheint unter **Dateien** des Projekts; ohne Projekt bleibt es bei dieser Unterhaltung), zum Lesen, Bearbeiten, Kommentieren, Drucken und Exportieren als Word oder PDF. Eine Meldung sagt, wann es fertig ist; mit **Öffnen** gelangst du dorthin.

Was enthalten ist:

- Der Titel und das Datum, dann jede deiner Nachrichten und jede Antwort des Agenten, der Reihe nach, mit ihren Uhrzeiten.
- Die Schritte einer Runde werden weggelassen, an ihrer Stelle steht eine Zeile wie „Gearbeitet 2 Min. · 5 Schritte“. Dateien, die der Agent übergeben hat, werden mit Namen aufgelistet.
- Antwortkarten werden zu lesbarem Text, Tabellen bleiben Tabellen (ein Vergleich, eine Datentabelle, die Zahlen eines Diagramms).
- Diagramme bleiben als ihr Mermaid-Code erhalten und Formeln als LaTeX, so wie der Agent sie geschrieben hat.
- Im Dokument sind auch die Bilder enthalten, die du an deine Nachrichten angehängt hast, sowie die Bilder, die der Agent übergeben hat.

Eine [vertrauliche Sitzung](#keep-a-session-confidential) lässt sich ebenfalls exportieren, und ihr Dokument bleibt wie ihre übrige Arbeit auf diesem Computer: Bilder aus dem Web bleiben als Links erhalten und werden nicht abgerufen. In einem Terminal leistet `hydor sessions export` dasselbe ([Hydor in einem Terminal](/guide/terminal)).

## In einem Worktree arbeiten

Ein Worktree ist eine separate Kopie der Dateien eines Repositorys auf einem neuen Branch, sodass ein Agent Dinge ändern kann, ohne deine eigene Kopie anzufassen, und mehrere Agenten gleichzeitig an einem Repository arbeiten können.

- **Eines starten**: Öffne auf der Startseite **Ordner** und aktiviere **Neues Worktree aus …** (der Ordner muss in einem Git-Repository liegen). Die App erstellt einen Branch namens `agent/` plus ein paar Wörter deiner Aufgabe, ausgehend vom ausgecheckten Branch, und einen Ordner dafür im Datenordner der App. Der Schalter bleibt für das nächste Mal gespeichert.
- **Snapshots**: In einem Worktree speichert die App bei jeder gesendeten Nachricht einen Snapshot der Dateien, damit [Ab hier bearbeiten](#edit-from-here) sie zurücksetzen kann.
- **Ansehen**: Das Menü der Sitzung (⋯) → **Ordner und Code** → **Worktree: agent/…** zeigt den Branch und den, von dem er abstammt, seinen Ordner, wie viele Commits er voraus oder zurück ist, und nicht committete Änderungen, mit **Änderungen prüfen** und **In Git öffnen**.
- **Entfernen**, wenn die Arbeit erledigt ist: im selben Dialog mit **Worktree entfernen**. Der Ordner verschwindet; die Sitzung behält ihren Verlauf.
  - Der Branch bleibt bestehen, sodass nichts Committetes verloren geht, es sei denn, du setzt ein Häkchen bei **Branch … auch löschen** (ein Branch ohne neue Inhalte wird ohnehin gelöscht).
  - Bei nicht committeten Änderungen setze zuerst ein Häkchen bei **Die … nicht committeten Änderungen verwerfen**.
  - Der Agent stoppt, falls er lief, und Forks oder Bearbeitungen, die sich das Worktree teilen, verlieren es ebenfalls.

## Einen Pull-Request öffnen

Vom Branch einer Sitzung aus öffnet das Menü der Sitzung (⋯) → **Ordner und Code** → **Pull-Request öffnen** einen Pull-Request auf GitHub oder Gitea. Du brauchst ein Konto unter [Einstellungen → Quellcodeverwaltung](/settings?s=scm).

- **Für mich schreiben** entwirft Titel und Beschreibung aus den Commits und dem Diff.
- Ein Kästchen kann zuvor nicht committete Änderungen committen.
- **Entwurf** markiert ihn als Entwurf.
- Der Branch wird gepusht, wenn du auf **Pull-Request öffnen** klickst.
- **Vorhandenen Pull-Request verknüpfen …** verknüpft einen, der anderswo geöffnet wurde.

Links zu Pull-Requests und Issues der Server deiner Konten werden auch als Chips in [Antworten und Nachrichten](#turns-steps-and-replies) angezeigt.

Nach dem Verknüpfen erscheinen sein Status und seine Prüfungen als Badge in der Seitenleiste und in der Kopfzeile und werden alle paar Minuten aktualisiert, mit einem Hinweis, wenn er gemergt wurde oder seine Prüfungen abgeschlossen sind. Derselbe Menüpunkt, jetzt **Pull-Request #12**, bietet **Auf GitHub öffnen** (oder Gitea), **Änderungen prüfen**, **Jetzt prüfen** und **Verknüpfung aufheben**. **Änderungen prüfen** im Untermenü geht Datei für Datei durch, was der Branch ändert. Siehe [Dateien, Git, Terminal und Vorschau](/guide/files-git).

## Wenn ein Nutzungslimit eine Sitzung stoppt

Wenn bei einem Claude-Code- oder Codex-Tarif die Nutzung aufgebraucht ist, sagt ein Banner über dem Nachrichtenfeld, wessen Limit erreicht wurde, welches Limit und wann es zurückgesetzt wird. Was die Sitzung danach tut, hängt von deinen anderen Konten und deinen Einstellungen ab:

```mermaid
flowchart TD
  A[Ein Plan erreicht sein Nutzungslimit] --> B{Hat ein anderes Konto dieses Agenten noch Nutzung übrig?}
  B -- Ja --> C{Ist „Bei erreichtem Limit das Konto wechseln“ an?}
  C -- Ja --> D[Die Sitzung wechselt zu diesem Konto und läuft weiter]
  C -- Nein --> E[Der Hinweis nennt dieses Konto und bietet Aktivieren an]
  B -- Nein --> F{Ist „Nach dem Zurücksetzen von Nutzungslimits fortsetzen“ an, oder hast du beim Zurücksetzen auf Fortsetzen gedrückt?}
  F -- Ja --> G[Die Sitzung läuft eine Minute nach dem Zurücksetzen von selbst weiter]
  F -- Nein --> H[Der Hinweis sagt, wann das Limit zurückgesetzt wird]
```

Das Banner sagt auf eine dieser Arten, wessen Limit erreicht wurde:

- „Du hast das Nutzungslimit von Claude Code erreicht“ bei einem angemeldeten Konto dieses Agenten.
- „Alle deine Claude-Code-Konten haben ihr Nutzungslimit erreicht“, wenn du mehrere hast und bei keinem Nutzung übrig ist.
- Das Konto mit seinem Namen oder seiner E-Mail-Adresse („Work hat sein Nutzungslimit erreicht“), wenn bei einem anderen noch Nutzung übrig ist.

Abgemeldete Konten zählen nicht. Wenn bei keinem mehr Nutzung übrig ist und **Bei erreichtem Limit das Konto wechseln** aktiviert ist, nennt es das Konto, das als Erstes zurückgesetzt wird, auf dem die Sitzung dann weitermacht („Work wird als Erstes zurückgesetzt, in 3 Std. 36 Min.“).

Wenn bei einem anderen Konto dieses Agenten noch Nutzung übrig ist, siehst du kein Banner, solange **Bei erreichtem Limit das Konto wechseln** aktiviert ist: Die Sitzung wechselt zu diesem Konto und macht weiter (neue Sitzungen starten ebenfalls auf einem mit übriger Nutzung).

- Wenn dieses Konto für die Sitzungen reserviert ist, die kurz zuvor dorthin gewechselt sind, wartet die Sitzung stattdessen, und ihr Hinweis sagt das („Work 3 hat noch Nutzung übrig, reserviert für die 4 Sitzungen, die dorthin gewechselt sind.“).
- Ist die Option aus, nennt das Banner dieses Konto und bietet **Aktivieren** an.

- **Beim Zurücksetzen fortsetzen** setzt die Sitzung eine Minute nach dem Zurücksetzen des Limits von selbst fort, mit der Nachricht „Mach da weiter, wo du aufgehört hast.“ Das Banner sagt dann, wann, mit **Abbrechen**.
- **Reset verwenden**: Wenn dein Konto Limit-Resets besitzt, nennt das Banner die Anzahl, und damit verwendest du jetzt einen.
- [Nach Nutzungslimits fortsetzen](/settings?s=general&find=Resume%20after%20usage%20limits) unter Einstellungen → App → Allgemein macht das für jede Sitzung, die ein Limit stoppt.
  - Ist es aktiviert, siehst du in der Sitzung keine Warnung. Eine Zeile über dem Nachrichtenfeld sagt, wessen Limit erreicht wurde (wie das Banner), welches Limit und wann es weitergeht („Alle deine Claude-Code-Konten haben ihr Nutzungslimit erreicht“, dann „Aktuelle Sitzung (5 Std.) · Läuft in 3 Std. 15 Min. von selbst weiter.“).
  - Die Zeile hat **Reset verwenden**, wenn du einen hast, und **Abbrechen**.
  - Eine Sitzung, die du selbst mit **Stoppen** angehalten hast, läuft nicht von selbst weiter.

Der Zeitpunkt folgt dem Limit: Wenn sich das Zurücksetzen verschiebt oder die Nutzung früher zurückkommt, läuft die Sitzung dann weiter. Siehe [Nutzung, Limits und Kosten](/guide/usage).

## Sitzungen in VS Code oder einem Terminal

Interaktive Claude-Code- und Codex-Sitzungen auf diesem Computer werden aufgelistet, auch die, die du in VS Code, in einem Terminal oder in der Desktop-App von Claude ausführst. Solange sie dort laufen, zeigt die Liste „Arbeitet in VS Code“, „Braucht dich im Terminal“ oder „In VS Code öffnen“ (ein grauer Punkt), und du kannst mitlesen, während sie arbeiten. Wartet eine dort auf dich, meldet dir die App das nur, wenn sie eine Minute später noch wartet.

- **Eine Claude-Code-Sitzung übernehmen**: Klicke in ihrer Kopfzeile auf **Hier fortsetzen** oder sende einfach eine Nachricht („In VS Code öffnen — Senden verschiebt sie hierher“).
  - Die App fragt zuerst: Sie beendet die Sitzung in jener App, stoppt, was sie gerade tut, und setzt sie hier mit ihrem gesamten Verlauf fort.
  - Jene App zeigt sie als beendet an; du kannst sie dort später wieder öffnen.
- **Codex-Sitzungen**, die anderswo geöffnet sind, sind hier schreibgeschützt, weil dort ein Codex-Prozess alle seine Threads bedient. Setze sie dort fort oder schließe sie dort und setze sie dann hier fort.
- Forken wird nicht angeboten, solange eine Sitzung in einer anderen App geöffnet ist.

## Subagenten

Ein Agent kann Teile einer Aufgabe an Subagenten übergeben und bekommt deren Ergebnisse zurück. Es gibt zwei Arten, und die App zeigt dir, welche es ist.

![Drei Hydor-Subagenten: einer arbeitet, einer wartet auf eine Abhängigkeit und einer ist fertig](images/sessions-subagents.webp)

### Die zwei Arten

- Ein **Hydor-Subagent** ist eine eigene Sitzung, die Hydor startet, und zwar mit demselben Programm wie die übergeordnete Sitzung (ein anderes nur, wenn du es ausdrücklich beim Namen nennst).
  - Du kannst ihn aus der übergeordneten Unterhaltung oder Ablage öffnen und mit ihm sprechen.
  - Er hat eigene Kosten und einen eigenen Anteil am Ausgabenlimit der übergeordneten Sitzung, und seine Antwort kommt als Nachricht bei der übergeordneten Sitzung an.
- Ein **Claude-Code-Subagent** (bei Codex ein „Codex-Subagent“: der Name des Programms der jeweiligen Sitzung) wird von diesem Programm innerhalb der Sitzung für einen kurzen Teil seiner Aufgabe ausgeführt.
  - Hydor schaltet diese in den Sitzungen, die es selbst ausführt, aus. Du siehst sie also nur in Sitzungen, die in VS Code oder einem Terminal laufen, und in früheren Sitzungen.
  - Du öffnest ihn aus der übergeordneten Unterhaltung oder Ablage. Seine ganze Unterhaltung hat eine eigene Seite, aber keine eigene Zeile in der Seitenleiste.
  - Du kannst aber nicht mit ihm sprechen (sein Leiter schon), seine Ausgaben zählen als Ausgaben des Leiters, und er hat keinen Anteil an einem Ausgabenlimit.

### In der Seitenleiste und in der Unterhaltung

Nur Aufgaben, die du ausdrücklich separat verfolgen lässt, erscheinen unter ihrer übergeordneten Sitzung (`sidebar_role: task`). Interne Arbeit wie adversariale Reviews und programmeigene Subagenten bleibt in der übergeordneten Unterhaltung und Ablage. Neue Kinder sind standardmäßig intern; ältere ohne Kennzeichnung behalten ihre Gruppierung.

- Klicke auf die Aufgabengruppe, um ihre Unteraufgaben zu sehen.
- Unteraufgaben bleiben nach Abschluss gruppiert; die Gruppe bleibt offen, solange du eine ansiehst.
- Die Mitglieder eines Schwarms erscheinen als „Schwarm-Mitglieder“, die einer Kampagne als „Kampagnen-Mitglieder“.

In der Unterhaltung der übergeordneten Sitzung erscheinen die Subagenten, die ein Durchgang gestartet hat, gemeinsam als eine Karte unter diesem Durchgang: die Hydor-Subagenten in einer Karte, die des Programms selbst (von Claude Code oder Codex) in einer anderen.

- Die oberste Zeile nennt, wie viele es sind und von welcher Art, mit dem, was sie alle gemeinsam haben („6 Claude-Code-Subagenten · Sonnet 5.5“, „3 Hydor-Subagenten · Claude Code · Sonnet 5.5“, „4 Forscher“ bei einer tiefgehenden Recherche), und wie sie dastehen („5 arbeiten · 1 fertig“, auch „1 braucht dich“, „1 gestoppt“, „1 fehlgeschlagen“).
- Klicke auf diese Zeile, um die Karte ein- oder auszuklappen: Sie ist offen, solange einer von ihnen arbeitet oder dich braucht, und klappt auf diese eine Zeile zusammen, sobald alle fertig sind.

Darunter hat jeder Subagent eine Zeile:

- **Ein Punkt** in der Farbe seines Zustands: blau, solange er arbeitet (er pulsiert leicht), gelb, wenn er dich braucht, grün, wenn er fertig ist, grau, wenn er gestoppt wurde, rot, wenn er fehlgeschlagen ist.
- Sein **Titel** und, auf einem breiten Bildschirm, was er hat, was die anderen nicht haben (seine Art oder sein Modell, der Agent von dir, als der er arbeitet, seine Leistungsstufe).
- **Wie er dasteht**: wie lange er bisher gearbeitet hat, „Braucht dich“, wann er fertig wurde („vor 3 Min.“), „Gestoppt“ oder „Fehlgeschlagen“.
- Die Zeile eines Hydor-Subagenten zeigt außerdem, was er gekostet hat. Wenn du auf einen zeigst, der aufgestiegen ist, siehst du „Aufgestiegen von“ seiner ersten Leistungsstufe und den Grund.
- Klicke auf eine Zeile, um den Subagenten zu öffnen.

Solange andere noch arbeiten, klappen die fertigen zu einer Zeile zusammen, etwa „4 fertig: “ und ihre Titel. Klicke darauf, um sie zu sehen. Fehlgeschlagene bleiben als eigene Zeilen stehen. Arbeiten mehr als sechs, werden fünf angezeigt, dazu **3 weitere anzeigen**.

Ein Durchgang, der nur einen Subagenten gestartet hat, zeigt ihn als einzeilige Karte: sein Symbol mit einem Statuspunkt, sein Titel, was er ist („Claude-Code-Subagent · Explore · Sonnet 5.5“ oder „Hydor-Subagent · Claude Code · Sonnet 5.5“, mit dem Agenten, als der er arbeitet, und seiner Leistungsstufe, wenn er sie hat) und wie er dasteht.

### Die Arbeit des Teams wiedergeben

Öffne in der übergeordneten Sitzung **⋯ → Ausführungswiedergabe**. Dort siehst du die Arbeit ihrer Hydor-Subagenten, darunter Mitglieder eines Schwarms oder einer Kampagne, und der programmeigenen Subagenten mit gespeichertem Verlauf.

![Ausführungswiedergabe mit vier Agentenspuren und einer während überlappender Züge bearbeiteten Datei](images/sessions-replay.webp)

Jeder Agent hat eine eigene Spur. Balken zeigen aufgezeichnete Züge, Pfeile verbinden Aufgabenübergaben und Nachrichten. Navigiere mit **Abspielen**, **Pause**, dem Schieberegler oder der Ereignisliste durch die Wiedergabe. Wähle einen Lese- oder Bearbeitungsvorgang, um den Dateipfad zu sehen. Die Markierung für eine gemeinsame Datei bedeutet, dass zwei Agenten während sich überschneidender Züge auf denselben Pfad zugegriffen und mindestens einer ihn bearbeitet hat.

Wähle **Zur Quelle springen**, um den Schritt in der Unterhaltung oder den Beitrag auf dem Team-Board zu öffnen, sofern er verfügbar ist. Tokenzahlen und Kosten werden angezeigt, wenn sie im Verlauf stehen. Die Wiedergabe zeigt die jüngsten datierten Aktivitäten aus den Sitzungen, die du lesen darfst.

### Einen Subagenten stoppen

Um einen zu stoppen, zeige auf seine Zeile (oder erreiche sie mit der Tab-Taste). Dann erscheint **Stoppen** anstelle seiner Zeit. Auf einem Touchscreen ist immer eine kleine Stopp-Schaltfläche da.

- Ein Claude-Code-Subagent fragt zuerst nach („Diesen Subagenten stoppen?“).
- Ein Hydor-Subagent stoppt sofort.
- Ein Codex-Subagent kann von hier aus nicht einzeln gestoppt werden.
- Das **⋯**-Menü der Karte enthält **5 Subagenten stoppen** (mit der Anzahl der stoppbaren), das alle ohne Nachfrage stoppt.

Der Aufruf, der einen Subagenten gestartet hat, bleibt ein Schritt in der eingeklappten Arbeit des Durchgangs.

### Wenn ein Subagent sich zurückmeldet

Wenn ein Subagent, der im Hintergrund gearbeitet hat, zurückkommt, zeigt die Unterhaltung der übergeordneten Sitzung eine Zeile: „Antwort von“ und sein Titel, oder „… wurde gestoppt“, oder „… wurde mit einem Fehler beendet“, mit dem Anfang dessen, was er geschrieben hat.

- Klicke darauf, um die Antwort zu lesen, und auf **Sitzung öffnen**, um zu seiner Sitzung zu gehen.
- Die Antwort eines Codex-Subagenten wird aus seiner eigenen Unterhaltung geholt, wenn du die Zeile öffnest.
- Eine Antwort, die kam, während die übergeordnete Sitzung noch arbeitete, erscheint an Ort und Stelle, zwischen den Schritten davor und danach.

### In der Sitzung eines Subagenten

In einem Hydor-Subagenten steht über dem Nachrichtenfeld eine Leiste mit „Subagent von“ und dem Titel der übergeordneten Sitzung („seine Antworten gehen dorthin zurück“) sowie **Übergeordnete Sitzung öffnen**.

Auch ein Claude-Code- oder Codex-Subagent öffnet sich als Sitzung, aber schreibgeschützt:

- Sie zeigt die Aufgabe, die er bekommen hat, seine Schritte und seine Antwort, live, solange er arbeitet, ohne Nachrichtenfeld und ohne **Fortsetzen** oder Sitzungsmenü.
- Anstelle des Nachrichtenfelds steht eine Leiste mit „Claude-Code-Subagent von“ und dem Titel der übergeordneten Sitzung („seine Antworten gehen dorthin zurück“) sowie **Übergeordnete Sitzung öffnen**.
- Solange ein Claude-Code-Subagent arbeitet, stoppt **Stoppen** in seiner Kopfzeile ihn, nachdem es zuerst nachgefragt hat.
- Ihm eine Nachricht zu senden, ihn fortzusetzen, zu verzweigen, zu übergeben oder zu löschen wird abgelehnt: Sein Programm führt ihn innerhalb der Sitzung seiner übergeordneten Sitzung aus, also sprich mit der übergeordneten Sitzung.

### Eine übergeordnete Sitzung, deren Subagenten noch laufen

Eine übergeordnete Sitzung, deren eigener Durchgang vorbei ist, während ihre Subagenten noch laufen, ist nicht fertig: Ihr Punkt „atmet“ weiter blau, der Ring um die Stopp-Schaltfläche des Nachrichtenfelds dreht sich weiter, ihr Status lautet „Arbeitet · 2 Subagenten laufen“, sie zeigt keine Markierung „Fertig“, bleibt unter „Aktiv“ und du kannst ihr weiter eine Nachricht senden. Das gilt für eine Claude-Code-Sitzung und für eine Codex-Sitzung.

Ein Hydor-Subagent zählt auch dann als laufend, wenn Subagenten oder Hintergrundaufgaben, die er gestartet hat (ein Befehl, ein Monitor), oder Jobs, die er gestartet hat, oder Arbeit, die er von selbst laufen ließ, nach dem Ende seines eigenen Durchgangs noch laufen. Seine übergeordnete Sitzung gilt dann als arbeitend, nicht als fertig. Ein Ausgabenlimit der übergeordneten Sitzung deckt ihre Hydor-Subagenten ab, und was ein Claude-Code- oder Codex-Subagent ausgibt, ist bereits Teil der Ausgaben der übergeordneten Sitzung. Siehe [Tiefgehende Recherche, Zweitmeinungen und mehrere Agenten](/guide/research).

Ein Hydor-Subagent ist eine eigene Sitzung, geht aber mit seinem Leiter, wenn du den Leiter archivierst, löschst oder verschiebst:

- Wenn du den Leiter archivierst, werden auch seine Subagenten-Sitzungen archiviert, in jeder Tiefe. Wenn du ihn aus dem Archiv holst, kommen die mit ihm archivierten zurück.
- Wenn du ihn löschst, werden sie ebenfalls gelöscht, auch archivierte, nach einer Frage, die sagt, wie viele es sind.
- Wenn du ihn in ein anderes Projekt verschiebst, werden sie ebenfalls in dieses Projekt verschoben.

Siehe [Umbenennen, anheften, zurückstellen, abschließen, archivieren oder löschen](#rename-pin-snooze-settle-archive-or-delete).

### Das Arbeits-Tray

Unter **Hintergrundarbeit** über dem Nachrichtenfeld siehst du, wie viele Vorgänge laufen, warten oder fehlgeschlagen sind. Als wartend zählen Jobs in der Warteschlange und Subagenten, die auf eine andere Sitzung, einen Job oder eine Antwort warten.

- Tippe auf die Kopfzeile, um die Einträge nach Status gruppiert zu sehen. Oben steht, was dich braucht und was fehlgeschlagen ist. Tippe auf eine Gruppe, um sie auf- oder zuzuklappen. Eine ruhende Hydor-Sitzung zeigt **Inaktiv**, wenn kein Ergebnis erfasst ist und nichts mehr aussteht. **Fertig** bedeutet, dass ein Durchlauf abgeschlossen ist und keine Abhängigkeiten ausstehen.
- Tippe auf einen Subagenten, um seine Sitzung zu öffnen, oder auf eine Aufgabe oder einen Job, um ihre Ausgabe zu sehen.
- Öffne einen verlinkten Grund, um die Sitzung zu sehen, die deine Antwort braucht, den laufenden Job oder die Sitzung, deren Antwort aussteht. Bei einer fehlenden Abhängigkeit ist kein Eintrag verfügbar. Bei einer veralteten Abhängigkeit fehlt ein brauchbares Ergebnis und es ist unklar, wie sie weitergehen kann, etwa wenn eine andere Sitzung ihren Durchgang ohne Antwort beendet hat. Eine zyklische Abhängigkeit führt zu einer bereits wartenden Sitzung in der Kette zurück.
- Mit **Stoppen** in einer Zeile stoppst du den jeweiligen Subagenten oder die Aufgabe, sofern die Schaltfläche verfügbar ist. Bei Aufgaben wirst du vorher um Bestätigung gebeten. Einen Job stoppst du über sein eigenes Menü.
- Wähle neben **Hintergrundarbeit** den Eintrag **⋯ → Alle stoppen** und bestätige. Damit stoppst du den aktuellen Durchlauf, die Subagenten und alle Aufgaben, die Hydor stoppen kann. Nachrichten in der Warteschlange werden pausiert. Jobs laufen weiter.
- Solange noch etwas läuft oder wartet, sind inaktive, fertige und gestoppte Einträge zunächst eingeklappt. Andernfalls siehst du die Zeilen beim Öffnen des Trays direkt.
- Eine Sitzung, die in VS Code oder einem Terminal geöffnet ist, listet ihre Aufgaben im Tray auf, kann sie aber nicht stoppen.
- Mitglieder von Schwärmen und Kampagnen werden auf ihrem Board angezeigt, nicht hier.

Agenten können mit `session_dependencies` den Stand ihres Teams abrufen und melden, dass sie auf eine Hydor-Sitzung ihres Teams, ihren eigenen Job oder die Antwort auf eine gesendete Nachricht an eine andere Sitzung warten. Ein neuer Durchgang löscht die Meldung. Hydor verfolgt weiterhin die Einträge zu Subagenten, Jobs, Genehmigungen und Nachrichten.

### Wie viele gleichzeitig laufen

Wie viele Hydor-Subagenten eine Sitzung gleichzeitig ausführt, stellst du unter [Einstellungen → Funktionen → Subagenten](/settings?s=children) ein: Diese Einstellungen gelten für Hydor-Subagenten, weil die eigenen Subagenten von Claude Code und Codex innerhalb ihrer Sitzung laufen. Ist [Mit Subagenten führen](/settings?s=models&find=Lead%20with%20subagents) unter Einstellungen → Modelle → Leistungsstufen eingeschaltet, plant der Hauptagent einer Sitzung, übergibt klare Teile an Subagenten auf günstigeren Leistungsstufen und prüft deren Arbeit.

## Sitzungen, die einander schreiben

Ein Agent kann einer anderen deiner Sitzungen schreiben, egal welcher Agent dort läuft (Claude Code, Codex, Custom oder ein anderer Agent): um ihr von einer Änderung unter ihrer Arbeit zu berichten oder sie etwas zu fragen. Bitte ihn einfach darum: „Sag der Sitzung, die die Trainingsjobs ausführt, dass ihre Skripte jetzt in einem neuen Ordner liegen.“

- **Du erlaubst jede Nachricht** auf einer Karte, die zeigt, wohin sie geht und was sie sagt. In einer Sitzung mit **Voller Zugriff** fragt der Agent nicht nach.
- **Eine Sitzung, die gerade arbeitet,** bekommt die Nachricht, wenn ihr aktueller Durchgang endet.
- **Die Nachricht erscheint dort als von der sendenden Sitzung**, nicht von dir: eine Zeile „Von …“, die sich zur Nachricht öffnet, mit **Öffnen**, um zu dieser Sitzung zu gehen. Ihr Agent weiß, dass die Nachricht nicht von dir ist, und deine eigenen Anweisungen haben Vorrang.
- **Der andere Agent kann antworten**, und seine Antwort kommt in der ersten Sitzung als Nachricht an.
- **Du siehst, wie es läuft**: Die Nachricht erscheint in der sendenden Unterhaltung als **Nachricht an…**, und eine kleine Markierung darunter verfolgt sie live (siehe unten).
- **Nicht an Subagenten**: Ein Agent schreibt seinen eigenen Hydor-Subagenten direkt. Subagenten einer anderen Sitzung, archivierte Sitzungen und Sitzungen, die in VS Code oder einem Terminal geöffnet sind, nehmen keine Nachrichten an, und ein Projekt, bei dem **Für andere Projekte durchsuchbar** ausgeschaltet ist, nimmt keine von Sitzungen anderer Projekte an. Bei einer Antigravity-CLI-Sitzung wird dir die Nachricht zum Senden angezeigt.
- **Höchstens sechs hintereinander**: Zwischen zwei beliebigen Sitzungen dürfen sechs Nachrichten hin- und hergehen, in beide Richtungen, bis du in einer davon schreibst; deine eigene Nachricht in einer der beiden Sitzungen beginnt die Zählung neu. Darüber hinaus wird dem Agenten gesagt, er solle stattdessen nennen, was dir bleibt. Dahinter steht als Absicherung ein Limit von 60 Nachrichten pro Stunde aus einer Sitzung. Nachrichten, die ein Agent an seine eigenen Hydor-Subagenten sendet, zählen nicht.

### Wie es einer Nachricht an eine andere Sitzung geht

Der Schritt zeigt darunter eine Markierung, die sich von selbst aktualisiert:

- **✓ In der Warteschlange**: Sie wartet, bis der aktuelle Durchgang der anderen Sitzung endet.
- **✓✓ Zugestellt**: Sie ist in den Durchgang des anderen Agenten gegangen.
- **Arbeitet daran: …**: Dieser Durchgang läuft, mit dem, was die Sitzung gerade tut (dieselben Worte wie bei **sessions_at_work** und in der Seitenleiste).
- **Beantwortet**: Die andere Sitzung hat mit `message_session` zurückgeschrieben, während dieses Durchgangs oder direkt danach. Klicke darauf, um zur Antwort in der Unterhaltung zu gehen.
- **Erledigt, keine Antwort**: Der Durchgang endete, und die andere Sitzung hat nichts zurückgeschrieben.
- **Gestoppt:** (in Rot): Der Durchgang endete mit einem Fehler, mit der ersten Zeile des Fehlers (Links, Keys, Adressen und Pfade weggelassen).
- **Nutzungslimit, zurück ~21:00** (in Gelb): Ein Nutzungslimit hat sie gestoppt, und wenn **Nach dem Zurücksetzen von Nutzungslimits fortsetzen** eingeschaltet ist, läuft sie dann weiter. Ohne Zeitangabe setzt Hydor sie nicht von selbst fort.

Klicke auf den Namen der Sitzung, um sie zu öffnen.

Dem sendenden Agenten wird nicht jeder Schritt mitgeteilt: Nur wenn die Nachricht **mit einem Fehler gestoppt** wurde oder **ein Nutzungslimit erreicht** hat, bekommt er eine kurze Notiz von der App, die in seiner Unterhaltung als stille Zeile angezeigt wird, und er kann dann antworten. Bei **Erledigt, keine Antwort** wird nichts gesendet. Ein Agent kann den Zustand selbst nachschlagen: `message_session` gibt die ID der Nachricht zurück, und mit `status` (einer ID oder dem Key oder Link einer Sitzung) sagt es, wie es den Nachrichten geht, die er gesendet hat.

## Mit & andere Sitzungen ansprechen

Schreibe **&** in das Nachrichtenfeld, um dieselbe Nachricht auch an andere deiner Sitzungen zu schicken: „Ist diese Schemaänderung für &Data-cleanup unbedenklich?“ Der Agent hier bekommt deine Nachricht wie gewohnt; die Sitzungen, die du nennst, bekommen eine Kopie.

1. Tippe **&**. Eine Liste deiner anderen Sitzungen öffnet sich, dazu deine [Agenten, die eine Unterhaltung führen](/guide/agents#an-agent-with-a-conversation-of-its-own); tippe einen Teil eines Titels, um sie einzugrenzen. Sitzungen im selben Checkout wie diese stehen zuerst, dann die, die gerade arbeiten, dann der Rest danach, wie kürzlich sie aktiv waren.
2. Wähle eine mit ↑ ↓ und Enter oder Tab (oder per Klick). Ihr kurzer Titel wird als **&Kurztitel** in die Nachricht geschrieben, und das Feld zeigt sie unter **Geht auch an**, wo du sie mit dem × wieder herausnehmen kannst. Du kannst in einer Nachricht bis zu 5 Sitzungen nennen.
3. Sende. Jede genannte Sitzung bekommt deine Nachricht **als deine eigene**: Sie erscheint dort als **Von dir, in „…“** mit **Dorthin zurück**, um hierher zurückzukehren, und ihr Agent behandelt sie als deine Anfrage, nicht als Notiz eines Kollegen. Ein Agent, der eine Unterhaltung führt, bekommt sie in seinem **Posteingang**.

Was dann passiert:

- **Jede Kopie hat ihre Markierung**: Unter deiner Nachricht verfolgt je eine Zeile pro genannter Sitzung ihre Kopie live, mit denselben Zuständen wie bei [einer Nachricht an eine andere Sitzung](#how-a-message-to-another-session-is-going): **In der Warteschlange**, **Zugestellt**, **Arbeitet daran: …**, **Beantwortet**, **Erledigt, keine Antwort**, **Gestoppt:** mit dem Fehler oder **Nutzungslimit, zurück ~21:00**. Klicke auf den Namen der Sitzung, um sie zu öffnen.
- **Die Antworten kommen zurück**: Wenn der Durchgang der genannten Sitzung endet, der deine Kopie aufgenommen hat, kommt ihre letzte Antwort hier als Nachricht **Von dieser Sitzung** an, wie Nachrichten zwischen Sitzungen, und der Agent dieser Sitzung hört sie wie jede andere. **Beantwortet** unter deiner Nachricht führt dorthin. Von einem Durchgang, der mit einem Fehler endete oder den du gestoppt hast, kommt nichts zurück.
- **Der Agent hier weiß, wer sie noch bekommen hat**: Deine Nachricht trägt eine Zeile, die die Seite weglässt und die die Sitzungen nennt, die eine Kopie bekommen haben.
- **Kein Kettenlimit**: Du hast die Nachricht geschrieben, also zählt sie in keinem Limit von [sechs Nachrichten hintereinander](#sessions-that-write-to-each-other), und auch eine Kopie und ihre Antwort zählen nicht.
- **Wen du nennen kannst**: dieselben Sitzungen, an die ein Agent schreiben kann. Archivierte Sitzungen, Subagenten, in VS Code oder einem Terminal geöffnete Sitzungen, Projekte mit ausgeschaltetem **Für andere Projekte durchsuchbar** und [vertrauliche Sitzungen](#keep-a-session-confidential) stehen nicht in der Liste. Eine Sitzung, die gerade arbeitet, nimmt die Kopie auf, wenn ihr Durchgang endet.
- **& in Code ist einfacher Text**: In `` `Backticks` `` oder einem Codeblock nennt & niemanden, und mitten in einem Wort („R&D“) bewirkt es nichts.

Die eigene Nachricht eines Agenten an eine andere Sitzung ist etwas anderes: Sie geht **von diesem Agenten** und zählt im Limit. Siehe [Sitzungen, die einander schreiben](#sessions-that-write-to-each-other).

## Sitzungen, die voneinander wissen

Wenn eine Sitzung startet und bei jeder weiteren Nachricht, informiert Hydor ihren Agenten über deine **anderen** Sitzungen, die für seine Arbeit relevant sind, damit nicht zwei dieselben Dateien bearbeiten oder dieselbe Aufgabe doppelt erledigen. Es listet nie alle Sitzungen auf: Es betrachtet die jüngsten (die gerade arbeiten, in denen Jobs laufen oder die in den letzten 3 Stunden aktiv waren) und ordnet sie nach:

- **Wo sie arbeiten**: zuerst derselbe Checkout, dann dasselbe Repository in einem anderen Worktree, dann dasselbe Projekt.
- **Was kollidieren könnte**: Dateien, die sie geändert und noch nicht committet haben, vor allem Dateien, die auch diese Sitzung geändert hat.
- **Ob sie gerade arbeiten** oder ob Jobs oder Ausführungen laufen.
- **Wie ähnlich ihre Aufgabe ist**, nach Bedeutung (mit den Sitzungsvektoren der Suche, wenn **Bedeutungssuche** in [Einstellungen → Memory](/settings?s=memory) aktiviert ist) und nach Wörtern.

Nur die wenigen, die am höchsten eingestuft sind, werden gemeldet, höchstens fünf. Zu jeder gehört, was sie gerade tut, ihr Planschritt, ihre Jobs und ihre nicht committeten Dateien, und dem Agenten wird geraten, sich mit `message_session` abzustimmen und die Änderungen der anderen Sitzung in Ruhe zu lassen. Eine spätere Nachricht erwähnt nur, was neu ist. Eine Sitzung in einem anderen Projekt zählt nur, wenn ihre Aufgabe der dieser Sitzung sehr ähnlich ist (doppelte Arbeit).

Beim Start einer Sitzung in einem Git-Projekt erhält der Agent zusätzlich zur Rangliste eine kurze Liste deiner anderen Sitzungen im selben Repository, die dafür infrage kommen, auch in anderen Worktrees. Pro Sitzung zeigt sie den ausgecheckten Branch, die Sitzungskennung und die Aufgabe. Sitzungen, die gerade arbeiten oder in den letzten 3 Stunden aktiv waren (der Standardzeitraum), können auch bei unterschiedlichen Aufgaben erscheinen. Der Agent kann sich mit `message_session` abstimmen und die Branches bei Bedarf mit `sessions_at_work` und `branches: true` abfragen.

- **Jederzeit abrufbar**: Agenten haben außerdem ein Tool `sessions_at_work`, das auf Anfrage dieselbe Rangliste liefert. Es nimmt ein paar Suchwörter, alle Projekte statt nur dieses, wie viele Stunden zurückgeschaut werden soll (1 bis 48, standardmäßig 3), wie viele Sitzungen angezeigt werden sollen (standardmäßig 10, höchstens 25) oder eine einzelne Sitzung im Detail: ihren Plan, ihre Anfragen und die Dateien, die sie in den letzten 24 Stunden geändert hat.
- **Eine Warnung vor einer Kollision**: Wenn ein Agent eine Datei ändert, die eine andere arbeitende Sitzung geändert und nicht committet hat, wird er gewarnt. Claude Code hört es direkt vor der Änderung, Custom mit der Antwort auf die Änderung, und Codex und andere Agenten mit ihrem nächsten Schritt, der Hydor aufruft, oder mit der nächsten Nachricht. Jede Datei und jede andere Sitzung wird nur einmal gemeldet, und die Änderung wird nie blockiert.
- **Wer ausgelassen wird**: Von einer [vertraulichen Sitzung](#keep-a-session-confidential) erfährt nie jemand, und ebenso wenig von Sitzungen anderer Personen. Die eigenen Hydor-Subagenten einer Sitzung und ihr Leiter werden ausgelassen (ihre Subagenten deckt das Arbeits-Tray **Hintergrundarbeit** und `child_sessions` ab), aber andere Subagenten desselben Leiters sind enthalten, da sie einen Checkout teilen.
- **Immer aktiv**: Dafür gibt es keine Einstellung.

## Alles im Menü der Sitzung

Die Schaltfläche ⋯ oben rechts in einer Sitzung öffnet ihr Menü. Einige Einträge erscheinen nur, wenn sie zutreffen. Das Menü einer [vertraulichen Sitzung](#keep-a-session-confidential) hat kein **Schreibgeschützten Link teilen**, **Pull-Request öffnen**, **Browser öffnen**, **Verbundene Konten**, **In Automatisierung umwandeln** und **Als App speichern**, und ihr Memory bleibt ausgeschaltet.

![Das Menü der Sitzung: Umbenennen, Anheften, Zurückstellen, Benachrichtigungen, Abschließen, Verzweigen, Ziel setzen, Zweitmeinung, Plan hinzufügen, Schreibgeschützten Link teilen, Exportieren, Ordner und Code, Sitzungseinstellungen, Mehr, Zoom, Archivieren und Löschen](images/sessions-menu.webp)

**Die Sitzung in Ordnung halten**

- **Umbenennen**: den Titel direkt bearbeiten.
- **Zoom**: **−**, die Stufe und **+**, für [die Unterhaltung](#zoom-in-and-full-screen) auf diesem Gerät. Klicke auf die Stufe, um zu 100 % zurückzukehren.
- **Oben anheften** / **Lösen**.
- **Zurückstellen** (ein Untermenü mit Zeiten) oder **Zurückstellung aufheben (zurück um …)**, solange sie zurückgestellt ist.
- **Benachrichtigungen** (ein Untermenü): **Alle**, **Nur wenn ich gebraucht werde** oder **Keine**, dann für wie lange (siehe [Eine Sitzung oder ein Projekt stummschalten](/guide/inbox#mute-a-session-or-a-project)).
- **Abschließen: vorerst erledigt**: stoppt den Agenten und markiert die Sitzung als gelesen (nicht, während ein Durchgang läuft).
- **Archivieren** / **Aus Archiv holen**: samt ihren Hydor-Subagenten-Sitzungen.
- **Sitzung löschen**: entfernt ihren Verlauf von der Festplatte, ebenso den ihrer Hydor-Subagenten-Sitzungen, nachdem du bestätigt hast.

**Mit der Unterhaltung arbeiten**

- **Verzweigen**: eine neue Sitzung aus dieser Unterhaltung (Claude Code, Codex, Custom).
- **Fortsetzen in** (oder **Fortsetzen in Codex**, **Fortsetzen in Claude Code**, …): die Unterhaltung zu einem anderen Agenten mitnehmen (Claude Code, Codex, Custom, Antigravity CLI, Grok Build oder ein anderer hinzugefügter Agent).
- **Ziel setzen**: Der Agent und du legt Prüfungen fest, und er arbeitet Runde um Runde, bis sie erfüllt sind. Das gilt für jeden Agenten, solange kein Ziel gesetzt ist. Siehe [Ziele](/guide/goals).
- **Plan hinzufügen** oder **Plan anzeigen** / **Plan einklappen**, sobald die Sitzung einen hat: der [Plan](#the-plan) über der Unterhaltung.
- **Zweitmeinung**: Das Modell eines anderen Unternehmens prüft die Arbeit eines Durchgangs anhand dessen, was du verlangt hast, und seine Befunde erscheinen unter diesem Durchgang. Siehe [Tiefgehende Recherche, Zweitmeinungen und mehrere Agenten](/guide/research).
- **Schreibgeschützten Link teilen**.
- **Exportieren** (ein Untermenü): **Als Markdown exportieren**, **Als Markdown kopieren** und **Als Dokument behalten**. Siehe [Eine Unterhaltung exportieren](#export-a-conversation).

**Ordner und Code** (ein Untermenü, für Sitzungen mit einem Ordner):

- **Änderungen prüfen**: was der Branch ändert, Datei für Datei.
- **Pull-Request öffnen** oder **Pull-Request #12**, sobald es einen gibt.
- **Worktree: agent/…**: der Dialog des Worktrees (Sitzungen in einem Worktree).
- **Ordner durchsuchen**: öffnet Dateien im Ordner der Sitzung.
- **Im Finder anzeigen**, **Im Datei-Explorer anzeigen** oder **Im Ordner anzeigen**: in der Desktop-App der Ordner der Sitzung, ausgewählt im Dateimanager des Systems (siehe [Mit Dateien und Ordnern arbeiten](/guide/files-git#work-with-files-and-folders)).
- **Hier ein Terminal öffnen**: Ein neues Terminal startet im Worktree der Sitzung, falls sie einen hat, sonst in ihrem Arbeitsordner. Auf einem Computer öffnet es sich unten im Panel, auf einem Handy auf der Terminal-Seite.

**Sitzungseinstellungen** (ein Untermenü):

- **Memory**, daneben **Ein** oder **Aus**: schaltet Memory für diese Sitzung ein oder aus („Für alle aus“, wenn Memory in den Einstellungen ausgeschaltet ist). Siehe [Memory](/guide/memory).
- **Ausgabenlimit**, daneben das Limit: festlegen, ändern oder erhöhen und wählen, wo es unterwegs nachfragt (**Mich fragen bei**). Siehe [Nutzung, Limits und Kosten](/guide/usage).
- **Regeln**: jede Regel, die für die Sitzung gilt, eigene Regeln zum Hinzufügen und **Regel testen**. Siehe [Regeln: Was Agenten dürfen](#rules-what-agents-may-do).
- **Verbundene Konten**: jedes verbundene Konto nur für diese Sitzung ein- oder ausschalten. Siehe [Verbundene Apps, Keys und Tools](/guide/connections).
- **Schwarm**, daneben **Aus**, **Ein** oder **Kampagne**: öffnet einen Dialog, um einen Schwarm oder eine Kampagne ab deiner nächsten Nachricht ein- oder auszuschalten. Siehe [Tiefgehende Recherche, Zweitmeinungen und mehrere Agenten](/guide/research#set-a-swarm-on-a-hard-problem).
- **Tiefgehende Recherche**, daneben **Aus** oder die Anzahl der Suchen: öffnet einen Dialog, um eine tiefgehende Recherche ab deiner nächsten Nachricht einzuschalten, auszuschalten oder zu ändern. Siehe [Tiefgehende Recherche, Zweitmeinungen und mehrere Agenten](/guide/research#turn-it-on). (Schwarm und Tiefgehende Recherche werden für eine vertrauliche Sitzung nicht angezeigt, ebenso nicht für eine Sitzung, die eine andere Sitzung gestartet hat.)
- **Agent**, daneben sein Name: öffnet die Seite des Agenten (Sitzungen mit einem Agenten). Das Nachrichtenfeld wechselt ihn.

**Mehr** (ein Untermenü):

- **Browser öffnen** / **Browser anzeigen**: der Browser der Agenten für diese Sitzung, den du beobachten und übernehmen kannst. Siehe [Suche und Browser](/guide/web).
- **In Automatisierung umwandeln**: Das Hilfsmodell liest die Sitzung und entwirft daraus eine Geplante Aufgabe. Ändere, was du willst, probiere sie mit einem Testlauf aus und speichere sie dann. Siehe [Geplante Aufgaben](/guide/tasks).
- **Als App speichern**: startet eine neue App aus dieser Sitzung. Siehe [Apps](/guide/apps).
- **Unterhaltung verdichten** (Claude Code und Codex).
- **CLI-Befehl zum Fortsetzen kopieren**: der Befehl, um diese Sitzung in einem Terminal fortzusetzen.
- **Agentenprozess stoppen** (solange der Agent läuft und kein Durchgang im Gange ist).

## Den Arbeitsbereich der Sitzung nutzen

Öffne das **Terminal** oder den **Browser** dieser Sitzung, um neben der Unterhaltung zu arbeiten. Ändere die Größe in breiten Fenstern über **Breite des Arbeitsbereichs**, in schmalen Fenstern über **Höhe des Arbeitsbereichs**. Das Tool und beide Größen werden für diese Sitzung auf diesem Gerät gespeichert. Ein Terminal startet im Worktree, wenn es einen gibt, sonst im Arbeitsordner, und verbindet sich nach dem Neuladen wieder. Browser-Tabs bleiben bei ihrer Sitzung.

![QA](images/session-workspace-compact.webp)

## Einen Agenten fragen

- „Wie hänge ich einen Screenshot an eine neue Sitzung an?“
- „Wie kann ich das Bild ansehen, das Antigravity CLI gelesen hat?“
- „Was steht in diesem Plan noch aus und bei welchen Schritten ist meine Mithilfe gefragt?“
- „Wie öffne ich von einer Anfrage im Posteingang aus die zugehörige Unterhaltung?“
- „Starte eine Claude-Code-Sitzung in ~/code/blog in einem neuen Worktree, die einen RSS-Feed hinzufügt, mit einem Ausgabenlimit von 5 $."
- „Frag mich, wenn diese Sitzung 2 $ ausgegeben hat, und noch einmal bei 4 $."
- „Welche Sitzungen sind seit heute Morgen fertig geworden? Schließe die abgeschlossenen ab und archiviere die von letzter Woche."
- „Warum steht bei dieser Sitzung „Fehlgeschlagen“, und was soll ich senden, um es noch einmal zu versuchen?"
- „Zoome die Unterhaltung auf diesem Gerät auf 125 %."
- „Der Text in meinen Sitzungen ist auf meinem Laptop klein: Mach die Unterhaltung größer."
- „Was hat der letzte Durchgang dieser Sitzung gekostet, und wie viel davon entfiel auf den Cache?"
- „Verschiebe die Sitzung zu den Steuerformularen auf Montag um 9 Uhr."
- „Stell diese Sitzung für eine Stunde stumm, aber sag mir Bescheid, wenn sie eine Genehmigung braucht."
- „Benenne meine neuen Sitzungen mit dem Datum vorne."
- „Verschiebe diese Sitzung in mein Projekt Abschlussarbeit und archiviere die Sitzungen, die sie gestartet hat, sobald sie fertig sind."
- „Setze das Umsatzdiagramm und die Kennzahlen, die du mir gerade gezeigt hast, auf mein Board Shop."
- „Forke die Sitzung mit den Release Notes und probiere eine kürzere Version aus."
- „Was macht jede meiner laufenden Sitzungen gerade, und welche sieht aus, als hänge sie fest?“
- „Erstelle einen Plan für dieses Refactoring und hake jeden Schritt ab, sobald du ihn erledigt hast."
- „Was ist im Plan dieser Sitzung noch offen, und welcher Schritt braucht mich?"
- „Zeig mir die früheren Versionen des Plans dieser Sitzung und geh zu der Version vor meiner letzten Änderung zurück."
- „Welche Nachrichten habe ich in dieser Sitzung angeheftet, und was steht darin?“
- „Hefte meine erste Nachricht dieser Sitzung an.“ (Agenten können nichts anheften: Sie sagen dir, dass du unter der Nachricht auf **Anheften** klicken sollst.)
- „Stell die Sitzung ‚Datenbereinigung‘ auf Änderungen akzeptieren und sende: Mach mit der nächsten Datei weiter."
- „Setze diese Unterhaltung in Codex fort und behalte sie in derselben Sitzung."
- „Welche Berechtigungen verwendet Codex, wenn ich diese Unterhaltung dort fortsetze?"
- „Sende diese Korrektur in meine laufende Custom-Sitzung; falls sie älter als das Update ist, stelle sie in die Warteschlange, bis der Durchgang endet."
- „Sende ‚Deployment prüfen‘ morgen um 9 an diese Sitzung.“
- „Frag diese Sitzung jeden Werktag um 9 nach dem Build-Status, bis Monatsende.“
- „Welche Nachrichten warten in dieser Sitzung auf späteres Senden? Brich die vom Montag ab.“
- „Was bedeutet der rotierende Ring am Stopp-Button?"
- „Wie sende ich nach ‚Alle stoppen‘ nur eine Nachricht aus der Warteschlange und lasse die übrigen pausiert?“
- „Welcher Subagent braucht dich, und welche warten auf eine andere Sitzung oder einen Job?“
- „Welche dieser Subagenten hat Hydor gestartet, und welche Claude Code?"
- „Öffne den Subagenten, der die Tests geschrieben hat."
- "Spiele die Arbeit dieses Teams ab und zeig mir, wo zwei Agenten auf dieselbe Datei zugegriffen haben."
- „Sag der Sitzung Bescheid, dass die Eval-Skripte den Retriever verschoben haben, und lass es mich wissen, wenn sie stoppt oder ihr Limit erreicht."
- „Hat die Sitzung, der ich vorhin geschrieben habe, auf meine Nachricht geantwortet?"
- „Verknüpfe den Pull-Request, den du in deiner Antwort geöffnet hast, damit ich sehen kann, ob er gemergt ist und seine Prüfungen bestehen.“
- „Welche Sitzungen kann ich von hier aus mit & ansprechen, und welche davon arbeiten gerade?“
- „Ich habe meine Frage mit & an die Datensitzung geschickt: Was hat sie geantwortet?“
- „Arbeitet gerade eine andere Sitzung in diesem Repo, und ändert eine davon Dateien, die ich gleich bearbeiten will?“
- „Welche meiner Sitzungen der letzten 24 Stunden hat die Dateien in `server/` angefasst? Zeig mir die, die dieser Aufgabe am meisten ähnelt.“
- „Welche Branches nutzen meine laufenden oder zuletzt aktiven Sitzungen in diesem Repository, auch in anderen Worktrees? Zeig mir die Kennung und Aufgabe jeder Sitzung.“
- „Erkläre, wie eine Wärmepumpe funktioniert, mit einem Diagramm des Kreislaufs und einem Bild von einer."
- „Vergleiche die drei E-Reader in einer Tabelle und such mir einen aus."
- „Behalte unsere Unterhaltung über E-Bikes als Dokument in meinem Projekt Abschlussarbeit."
- „Zeig mir die besten Ramen-Lokale in der Nähe des Bahnhofs Shibuya auf einer Karte."
- „Frag mich zur Französischen Revolution ab: fünf Fragen."
- „Gib mir Übungsaufgaben zum Lösen quadratischer Gleichungen, mit Hinweisen."
- „Markiere in meinem Aufsatz, was zu verbessern ist, und gib mir die korrigierte Version."
- „Prüfe diese fünf Behauptungen aus dem Artikel auf ihre Richtigkeit."
- „Lass mich dieses Python-Snippet ausprobieren und ändern."
- „Welche meiner Modelle können eine vertrauliche Sitzung ausführen, und welches würde sie verwenden?"
- „Starte eine vertrauliche Sitzung in ~/reviews/4711, die das dortige Paper für ICLR begutachtet."
- „Warum kann meine vertrauliche Sitzung nicht im Web suchen, und was funktioniert darin weiterhin?"
- „Zeig, warum die Attention-Gewichte sich zu 1 summieren, mit den Gleichungen und einem Zahlenbeispiel."
- „Erstelle aus dem Tabellenblatt Sales in meiner Tabelle Shop-Zahlen ein Diagramm nach Monat, eine Linie pro Region, und halte es aktuell."
- „Warum hat meine neue Sitzung gefragt, ob zuerst das Memory des Projekts aufgebaut werden soll, und was passiert, wenn ich „Jetzt starten“ wähle?"
- „Warum steht meine Sitzung noch auf Arbeitet, nachdem der Agent geantwortet hat?“
- „Kann ich in Hydor mitlesen, während eine Codex-Sitzung in VS Code läuft?"
- „Sag meiner Codex-Sitzung, dass ihre Trainingsskripte jetzt in einem neuen Ordner liegen, und frag, ob ihre Jobs noch laufen.“
- „Erstelle eine Regel für jede Sitzung: nie auf main in algoprog/hydor pushen."
- „Welche meiner Regeln würde `git push --force origin main` in dieser Sitzung stoppen?"
- „Warum steht bei meiner Regel zum Senden von E-Mails für Grok Build „Hier nicht durchgesetzt“?"

- "Erkläre mir, welchen Ordner das Terminal aus dem Sitzungsmenü bei einer Sitzung mit Worktree öffnet."

- „Warum wird eine fertige Antwort noch als laufend angezeigt?“

- "Warum arbeitet Codex nach einem älteren Leerlaufereignis weiter?"

- "Wie ändere ich die Größe des Terminals oder Browsers einer Sitzung auf einem schmalen Bildschirm?"

- "Warum wird Optionen in einem schmalen Sitzungsbereich zum Symbol?"

Eine Sitzung arbeitet weiter, solange ihr Programm noch nicht abgeschlossene Befehle hat, auch zwischen Antworten. Diese Befehle zählen als Hintergrundarbeit, auch in einer untergeordneten Sitzung. Abgeschlossene Befehle zählen nicht mehr. Veraltete Befehlszahlen halten ein beendetes oder fehlgeschlagenes Programm nicht aktiv.

- Warum arbeitet meine Sitzung noch, nachdem der Agent geantwortet hat?

- "Warum konnte diese Sitzung keine private Verbindung anlegen?"

- "Warum meldet der Befehl dieser vertraulichen Sitzung keinen Netzwerkzugriff?"

- “Wie zeichne ich auf diesem Screenshot und sende dir die Änderungen?”
