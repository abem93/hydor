# Jobs

Unter „Jobs“ siehst du die langen Arbeiten, die deine Sitzungen im Hintergrund ausführen, in einer einzigen durchsuchbaren Liste: Trainingsläufe, Indexierung, Downloads und Subagents. Für jeden Job siehst du, wie lange er schon läuft, wie weit er ist und wie lange er ungefähr noch braucht, was auf den Start wartet und worauf, und wie die abgeschlossenen Jobs geendet haben.

Du kannst die Ausgabe eines Jobs lesen und ihn von dort aus stoppen. Außerdem kannst du einen Agenten bitten, eine Sache nach der anderen auszuführen.

![Die Seite „Jobs“ mit der Anzahl der Jobs pro Statusfilter und getrennten Gruppen für laufende Jobs, wartende Jobs und Server](images/jobs.webp)

## Was Jobs anzeigt

Klicke in der Leiste auf **Jobs** oder gehe zu [Jobs](/jobs). Auf dem Smartphone findest du sie unten im Drawer bei den Werkzeugen. Die Zahl auf dem Symbol zeigt, wie viele Jobs laufen, ohne die Server mitzuzählen.

Ein Job ist eines der folgenden:

- eine Hintergrundaufgabe einer deiner Sitzungen: ein Befehl, ein Monitor (eine Überwachung eines Logs oder eines Programms) oder ein Subagent des Agentenprogramms selbst, etwa von Claude Code. Sitzungen, die du außerhalb von Hydor ausführst, in VS Code oder in einem Terminal, zeigen ihre Jobs ebenfalls an;
- Arbeit, die ein Agent als Job gestartet oder von selbst weiterlaufen lassen hat (siehe [Wie Agenten Arbeit hierher bringen](#how-agents-put-work-here));
- ein [SLURM-Job](#slurm-jobs), den ein Agent abgeschickt hat, auf diesem Computer oder auf einem Cluster, den er per ssh erreicht;
- ein Lauf von [Experimente](/guide/experiments), der läuft oder in seiner Warteschlange wartet;
- ein Hydor-Subagent, eine Sitzung, die eine andere Sitzung für einen Teil ihrer Aufgabe gestartet hat, solange er arbeitet (siehe [Subagenten](/guide/sessions#subagents)).

Gib in **Jobs suchen** etwas ein, um Arbeit nach Name, Sitzung, Projekt, Tag, Befehl, Job-ID oder Cluster zu finden. Du kannst auch nach einem Status, einem Warteschlangengrund, einem Fortschritt oder der letzten Ausgabezeile suchen.

Jedes Wort kann aus einem anderen Teil des Jobs stammen. Zum Beispiel findet `unity evaluation` eine Auswertung anhand des Clusters, auf dem sie läuft.

Die Statusfilter und die Anzahl der Jobs pro Filter bleiben links sichtbar. Auf kleineren Bildschirmen kannst du über der Liste seitlich durch die Filter scrollen.

- **Aktiv** ist der voreingestellte Filter. Er zeigt laufende Jobs, Jobs in der Warteschlange und Server.
- Wähle **Läuft**, **In der Warteschlange** oder **Server**, um nur eine dieser Gruppen zu sehen.
- Wähle **Abgeschlossen** für den Verlauf, **Fehlgeschlagen** für fehlgeschlagene Jobs oder **Alle Jobs** für aktive und vergangene Jobs.
- Wenn du eine Suche beginnst, bevor du einen Status wählst, durchsucht sie **Alle Jobs**.

Mit **Alle Projekte** und **Alle Tags** schränkst du jede Ansicht ein. Die Seite aktualisiert sich von selbst.

## An der Arbeit

**Nach Status** ist die Standardansicht. Sie zeigt **Läuft**, **In der Warteschlange** und **Server** in getrennten Gruppen und ordnet abgeschlossene Jobs nach Tagen.

Wähle **Nach Projekt**, um dieselben Jobs nach Projekt zu gruppieren. Jede Überschrift zeigt, wie viele Jobs laufen oder warten. Klicke darauf, um die Gruppe ein- oder auszuklappen. Jobs ohne Projekt erscheinen unter **Kein Projekt**.

Eine Job-Zeile zeigt den Namen und den Zustand und, wenn vorhanden, die Sitzung. Bei einem Job ohne Sitzungstitel kann dir eine Befehlsvorschau zeigen, was er ausführt. Klicke auf die Zeile, um [das Fenster des Jobs](#a-jobs-panel-and-stop) zu öffnen, in dem du den vollständigen Sitzungstitel, den Befehl und die Ausgabe lesen kannst.

Das Menü **⋯** in einer Zeile enthält:

- **Details und Ausgabe**;
- **Sitzung öffnen** (**Lauf öffnen** bei einem Lauf von Experimente);
- **Tags bearbeiten …**;
- **Zu „Server“ verschieben** oder **Zu „Läuft“ verschieben** (siehe [Server](#servers));
- **Stoppen**, wenn du den Job stoppen kannst.

## Läuft

Ein laufender Job zeigt, wie lange er schon läuft („läuft seit 12 min 05 s“). Wenn der Job angibt, wie weit er ist, gibt es einen Fortschrittsbalken mit Prozentangabe. Zeige mit der Maus auf den Balken, um die eigene Zählung des Jobs zu sehen, etwa „Schritt 120/500“. Wenn keine verbleibende Zeit angezeigt werden kann, steht diese Zählung unter dem Balken.

![Laufende Jobs mit bisheriger Laufzeit, Fortschrittsbalken, Prozentangaben und geschätzter Restzeit](images/jobs-running.webp)

### Verbleibende Zeit

Wenn es Anhaltspunkte gibt, steht in der Zeile „noch etwa 1 h 12 min“. Die App nimmt den ersten der folgenden Werte, den sie hat:

1. die verbleibende Zeit, die der Job selbst ausgegeben hat, wie es viele Fortschrittsbalken tun;
2. wie schnell sich sein Fortschritt bisher bewegt hat;
3. die Schätzung, die der Agent beim Start des Jobs angegeben hat;
4. wie lange derselbe Befehl im selben Ordner zuvor gebraucht hat, wenn er in der letzten Woche erfolgreich beendet wurde.

Zeige mit der Maus auf die Zeit, um zu sehen, welcher Wert es ist; das Fenster des Jobs nennt ihn ebenfalls.

- **(geschätzt)** neben der Zeit bedeutet, dass sie nur grob ist: eine einzelne Fortschrittsangabe, die Schätzung des Agenten oder ein früherer Lauf.
- **länger als geschätzt** ersetzt die Zeit, wenn ein Job länger als erwartet läuft.
- Gibt es keine Anhaltspunkte, wird keine Zeit angezeigt.

## In der Warteschlange

Ein Job in der Warteschlange hat noch nicht begonnen. Seine Zeile nennt den Grund:

![Wartende Jobs mit ihren Abhängigkeiten, ihrem Platz in der Warteschlange und dem voraussichtlichen Startzeitpunkt](images/jobs-queued.webp)

- **Wartet auf** und die Namen anderer Jobs: Er startet, sobald alle erfolgreich beendet sind. Klicke auf einen Namen, um diesen Job zu öffnen. Das Fenster eines Jobs, auf den andere warten, zeigt **Dann** und wer als Nächstes kommt.
- **Als Nächstes in der Warteschlange** und der Name der Warteschlange oder die Position, etwa „3. in der Warteschlange gpu“: Eine Warteschlange führt immer nur einen Job auf einmal aus, in der Reihenfolge ihres Eintreffens, über alle deine Sitzungen hinweg. Der Erste in der Reihe wartet eventuell noch auf einen anderen Job, und die dahinter warten ebenfalls.
- **Wartet auf eine freie GPU** oder **Wartet auf einen freien Platz**: Ein Lauf von Experimente wartet auf freie Kapazität (siehe [Wie die Warteschlange entscheidet](/guide/experiments#how-the-queue-chooses)).
- Ein [SLURM-Job](#slurm-jobs) nennt, warum sein Cluster ihn zurückhält, etwa „In der Warteschlange des Clusters: Andere Jobs haben Vorrang (Priority)“.

Wenn die Jobs davor Schätzungen haben, nennt die Zeile auch, wann er starten sollte, etwa „startet in etwa 40 min“.

**Stoppen** bei einem Job in der Warteschlange bedeutet, dass er nie startet, und die Jobs, die auf ihn warten, ebenfalls nicht. Wenn ein Job, auf den ein anderer wartet, fehlschlägt oder gestoppt wird, startet auch der wartende nie.

Das Leben eines Jobs, vom Hinzufügen bis zu seinem Ende:

```mermaid
flowchart TD
  A[Job hinzugefügt] --> B{Wartet er auf andere Jobs oder eine Warteschlange?}
  B -- nein --> D[Läuft]
  B -- ja --> C[In der Warteschlange]
  C -- die Jobs, auf die er wartet, wurden erfolgreich beendet und er ist an der Reihe --> D
  C -- ein Job, auf den er wartet, ist fehlgeschlagen oder wurde gestoppt --> F[Nie gestartet]
  C -- du stoppst ihn --> F
  D -- Exit-Code 0 --> G[Fertig]
  D -- jeder andere Exit-Code --> H[Fehlgeschlagen]
  D -- du oder ein Agent stoppt ihn --> I[Angehalten]
  D -- niemand hat gesehen, wie es lief --> J[Beendet]
```

## Server

Manche Befehle enden nie von selbst: ein Entwicklungsserver, ein Web- oder API-Server, ein Notebook oder ein Modellserver, den eine Sitzung im Hintergrund weiterlaufen ließ. Jobs erkennt sie an ihrem Befehl und zeigt sie mit ihrem Projekt an.

- Wähle **Server**, um nur Server zu sehen.
- Sie laufen, bis du sie stoppst, mit **Stoppen** wie bei jedem anderen Befehl.
- Server zählen nicht zu den laufenden Jobs und erscheinen nicht im Diagramm der **Zeitleiste**.
- Sobald einer endet, wandert er zu **Abgeschlossen**.

Arbeit, die ein Agent [von selbst weiterlaufen ließ](#how-agents-put-work-here), landet ebenfalls hier, wenn ihr Befehl wie ein Server oder ein Worker aussieht: ein Entwicklungsserver, `http.server`, ein Befehl mit `--port` oder einer mit dem Wort serve, server, worker oder daemon. Ein solcher Job hält seine Sitzung nicht am Arbeiten: Die Sitzung kann enden, während der Server weiterläuft.

Unter Linux erkennt Hydor Server auch daran, worauf sie lauschen. Ein Prozess, der seinen Elternprozess überlebt und TCP-Verbindungen nur auf diesem Computer annimmt (Loopback), etwa ein Vorschau-Proxy, erscheint unter **Server**.

### Einen Job zu „Server“ verschieben oder zurück

Du kannst einen Job selbst zwischen laufenden Jobs und Servern verschieben. Das funktioniert bei einem Job, der läuft: einem, den Hydor gefunden hat, einem, den ein Agent mit `job adopt` hinzugefügt hat, einem, der mit `job` gestartet wurde, oder einem SLURM-Job.

- **Zu „Server“ verschieben**, in seinem Menü **⋯** oder in seinem Fenster: Er bleibt hier aufgelistet, hält seine Sitzung aber nicht mehr am Arbeiten.
- **Zu „Läuft“ verschieben** setzt ihn zurück unter die Jobs, die laufen, und er zählt wieder mit.

Es wird vorher nicht nachgefragt, da du es mit einem Klick rückgängig machen kannst.

## Abgeschlossen

**Abgeschlossen** zeigt bis zu 500 Jobs, die in den letzten 7 Tagen geendet haben. Die neuesten stehen oben, unter **Heute**, **Gestern** oder dem jeweiligen Datum. In der Ansicht **Nach Projekt** hat jedes Projekt seinen eigenen Verlauf. Mit **Mehr Jobs anzeigen** siehst du ältere Einträge. Jede Zeile zeigt, wann und wie der Job geendet hat. Öffne ihn, um zu sehen, wie lange er gedauert hat.

![Nach Tagen gruppierte abgeschlossene Jobs mit Exit-Code und Fehlergrund sowie dem Grund, warum ein Job nie gestartet ist](images/jobs-finished.webp)

| Bezeichnung | Was passiert ist |
| --- | --- |
| **Fertig** | Er wurde erfolgreich beendet. |
| **Fehlgeschlagen** | Er ist fehlgeschlagen, mit seinem Exit-Code, falls vorhanden (die Zahl, mit der ein Programm endet; alles außer 0 bedeutet, dass etwas schiefgelaufen ist). |
| **Angehalten** | Du oder ein Agent habt ihn gestoppt. |
| **Nie gestartet** | Er ist nie gelaufen, und der Grund nennt, warum, etwa weil ein Job, auf den er wartete, fehlgeschlagen ist. |
| **Beendet** | Arbeit, die schon lief, als sie zu Jobs hinzugefügt wurde, oder die Hydor von selbst als laufend gefunden hat, ist zu Ende, und niemand hat gesehen, ob es gut lief. |

Wähle **Fehlgeschlagen**, um nur Fehlschläge zu sehen. **Aus dieser Liste entfernen** im Menü **⋯** einer Zeile nimmt einen Job heraus. **Verlauf leeren** fragt nach, bevor alle abgeschlossenen Jobs entfernt werden, auch die, die deine Filter ausblenden. Deine Sitzungen und Läufe von Experimente bleiben erhalten.

## Tags

Ein Tag sagt, um welche Art von Arbeit es sich handelt, etwa `experiments` oder `data-collection`, damit du auf einen Blick siehst, was läuft, und dir jeweils eine Art von Arbeit ansehen kannst. Tags nennen nie ein Projekt oder ein Thema; deine Sitzungen und Projekte werden neben jedem Job ohnehin angezeigt.

Ein Job hat bis zu 3 Tags, in Kleinbuchstaben mit Bindestrichen zwischen den Wörtern: „Data collection“ wird als `data-collection` gespeichert. Das Menü **Alle Tags** filtert nach dem ersten.

Es gibt neun grobe Arten von Arbeit, und fast alles passt zu einer davon:

| Tag | Die Arbeit |
| --- | --- |
| `experiments` | Training, Auswertung, Sweeps und Benchmarks |
| `data-collection` | Crawlen, Scrapen, Herunterladen, Abfragen von Diensten, Labeln oder Erzeugen von Daten |
| `data-processing` | Bereinigen, Konvertieren, Indexieren und Einbetten von Daten |
| `development` | Schreiben oder Ändern von Code, Dokumenten oder Übersetzungen und deren Prüfung |
| `builds` | Bauen, Kompilieren und Paketieren |
| `tests` | Testsuiten, Typprüfungen und Linting |
| `deployment` | Ausliefern, Veröffentlichen und Betreiben von Servern |
| `analysis` | Recherche, Berichte, Diagramme und Statistik |
| `maintenance` | Backups, Aufräumen und Updates |

Jede Arbeit wird für sich getaggt: Sie übernimmt nie den Tag ihrer Sitzung, sodass der Build, die Tests und der Download einer Sitzung jeweils unter ihrer eigenen Art stehen. Die groben Tags haben eigene Farben, überall gleich.

Du musst selbst nichts taggen:

- **Der Agent, der einen Job startet,** taggt ihn und verwendet einen bereits genutzten Tag, wann immer die Arbeit dazu passt, sodass dieselbe Art von Arbeit unter einem Namen bleibt. Sag, welchen Tag du möchtest, und der Agent verwendet ihn.
- **Ein Lauf von [Experimente](/guide/experiments)** wird immer mit `experiments` getaggt.
- **Jede andere Arbeit ohne Tag** (die Hintergrundbefehle einer Sitzung, ihre Subagents und Server, ein Job, der ohne Tag gestartet wurde) wird vom [Hilfsmodell](/settings?s=models&find=Helper%20model) getaggt.
  - Es betrachtet Namen, Art und Befehl dieser Arbeit und wählt aus denselben Tags.
  - Es tut das im Hintergrund, sodass ein solcher Tag einen Moment nach der Arbeit erscheinen kann.
  - Bei einer [vertraulichen Sitzung](/guide/sessions#keep-a-session-confidential) wird es nie gefragt, und die Umgebungsvariable `HYDOR_JOBS_TAGGER=0` schaltet es ab.

### Tags ändern

Du kannst die Tags jedes Jobs ändern, egal wer ihn getaggt hat. Wähle **Tags bearbeiten …** im Menü **⋯** des Jobs oder klicke im Fenster auf den Stift neben den Tags.

![Der Dialog „Tags bearbeiten“: der Name des Jobs, das Feld mit seinen Tags, die Tags zur Auswahl und wer ihn getaggt hat](images/jobs-tags.webp)

Gib die Tags durch Kommas getrennt ein oder klicke unter **Tags zur Auswahl** auf welche (zuerst die genutzten Tags, dann die groben), dann auf **Speichern**. Der Dialog nennt, wer den Job bisher getaggt hat:

- „Der Agent, der ihn gestartet hat, hat ihn getaggt.“
- „Du hast ihn getaggt.“
- „Das Hilfsmodell hat ihn getaggt. Ändere den Tag, wenn er falsch ist.“
- Bei einem Lauf von Experimente: „Läufe von Experimente werden mit experiments getaggt.“

Speichere ein leeres Feld, um zu entfernen, was du festgelegt hast. Der Job hat dann keinen eigenen Tag, und das Hilfsmodell kann ihn wie oben erneut taggen.

### Einen Tag ansehen

Öffne **Alle Tags** und wähle einen Tag, um die Liste und die Zeitleiste zu filtern. **Ohne Tag** zeigt [die Arbeit ohne Tag](/jobs?untagged=1). Wähle **Alle Tags**, um den Tag-Filter zu entfernen.

Der gewählte Tag ist Teil der Adresse der Seite, sodass du sie als Lesezeichen speichern oder an dein Smartphone schicken kannst. Um einen Job anhand eines seiner Tags zu finden, gib den Tag in **Jobs suchen** ein.

## Die Jobs eines Projekts ansehen

Wähle auf breiten Bildschirmen links unter **Projekte** ein Projekt aus. Öffne auf kleineren Bildschirmen dazu **Alle Projekte**. Wähle **Kein Projekt**, um Jobs ohne Projekt zu sehen. Wenn du ein Projekt wählst, wird der Tag-Filter zurückgesetzt. Du kannst dann einen Tag wählen, den dieses Projekt verwendet.

Das gewählte Projekt ist ebenfalls Teil der Adresse der Seite (`?project=` und seine ID oder `?project=none`), sodass du sie als Lesezeichen speichern kannst. Die Jobs einer [Gruppe](/guide/projects#bring-projects-together-in-a-group) umfassen die der Projekte, die sie zusammenführt. Solange ein Projekt laufende oder wartende Jobs oder weiterlaufende Server hat, zeigt seine eigene Seite sie unter [Übersicht](/guide/projects#overview).

Ein Job gehört zum Projekt seiner Sitzung. Gibt es keines, gehört er zu dem Projekt, in dessen Ordner er läuft. Das passiert, wenn seine Sitzung in keinem Projekt ist oder er keine Sitzung hat, etwa ein Job, den du aus deinem eigenen Terminal gestartet hast, oder ein Lauf, den du auf der Seite „Experimente“ gestartet hast.

- Wenn der Ordner eines Projekts in dem eines anderen liegt, bekommt das innere Projekt den Job.
- Eine Gruppe und ein Projekt, dessen Ordner dein Home-Ordner oder eine ganze Festplatte ist, bekommen auf diese Weise nie Jobs.
- Das Fenster eines Jobs nennt sein **Projekt**.

## Die Zeitleisten-Ansicht

Wähle **Zeitleiste**, um zu sehen, wann Jobs laufen und wann wartende Jobs voraussichtlich starten. Für jeden Job gibt es einen Balken und neben seinem Namen einen Punkt in der Farbe seines Tags. **Jobs suchen**, **Alle Projekte** und **Alle Tags** funktionieren wie in der Liste. Mit **Nach Status** oder **Nach Projekt** kehrst du zur Liste zurück. Dieser Browser merkt sich deine Ansicht.

![Zeitleiste mit durchgezogenen Balken für die bisherige Laufzeit, Streifen für die Schätzungen, gestrichelten Umrissen für wartende Jobs und einer Linie für die aktuelle Uhrzeit](images/jobs-timeline.webp)

- **Bisher gelaufen** ist durchgezogen, und **Geschätzt** ist der gestreifte Teil dahinter.
- Jobs **In der Warteschlange** sind gestrichelt, dort, wo sie starten sollen.
- Ein Balken mit **Keine Schätzung** blendet am Ende aus.
- Die Linie mit der Beschriftung **Jetzt** ist die Gegenwart, und dünne Linien verbinden einen Job mit denen, die auf ihn warten.

Ein Job, der seine Schätzung überschreitet, wird gelb-orange. Zeige auf einen Balken, um seinen Status und seine Zeiten zu lesen, und klicke darauf, um das Panel des Jobs zu öffnen. Auf einem schmalen Bildschirm scrollt das Diagramm seitlich, und die Namen bleiben stehen. Server und abgeschlossene Jobs, die deinen Filtern entsprechen, stehen unter dem Diagramm.

## Das Panel eines Jobs und Stoppen

Klicke auf einen Job oder folge einem Link zu ihm, um seine Details zu sehen. Auf breiten Bildschirmen öffnet sich das Panel neben der Liste, auf schmaleren legt es sich über die Liste. Wähle **Schließen** oder drücke **Esc**, um es zu schließen.

Das Panel zeigt den Namen, den Status und die Tags des Jobs sowie den Fortschritt, falls der Job ihn meldet. Mit **Sitzung öffnen** oder **Lauf öffnen** gelangst du zur Sitzung oder zum Experimentlauf. Klicke auf den Projektnamen, um das Projekt zu öffnen. **Stoppen** erscheint, wenn du den Job stoppen kannst.

![Jobdetails mit Fortschritt, geschätzter Restzeit, Links zu Sitzung und Projekt, Bedienelementen, Befehl und den letzten Ausgabezeilen](images/jobs-panel.webp)

Darunter steht, was über den Job bekannt ist, zum Beispiel seine Sitzung, sein Projekt und sein Ordner, wann er gestartet ist, wie viel Zeit ihm bleibt und warum diese Schätzung gilt, worauf er wartet und wie er geendet hat. Unter **Befehl** kannst du den Befehl kopieren, den er ausführt.

**Ausgabe** zeigt das Ende dessen, was der Job ausgegeben hat, und wird alle paar Sekunden aktualisiert, solange er läuft; die neuesten Zeilen bleiben im Blick, solange du nicht nach oben scrollst.

- Bei einem Subagent werden seine Schritte aufgelistet.
- Bei einem [SLURM-Job](#slurm-jobs) ist es das Ende seiner Ausgabedatei, die von seinem Cluster gelesen wird.
- Manche Jobs, etwa Hydor-Subagents, die Hintergrundaufgaben von Codex und SLURM-Array-Jobs, haben hier keine Ausgabe: Nutze **Sitzung öffnen**.

Ein laufender Job hat dort außerdem **Zu „Server“ verschieben** (**Zu „Läuft“ verschieben**, wenn er unter **Server** steht; siehe [Server](#servers)). Bei Arbeit, die Hydor von selbst laufend gefunden hat, steht im Panel: „Von selbst laufend gefunden: Der Agent seiner Sitzung hat es laufen lassen“.

**Stoppen** fragt zuerst nach und beendet dann den Job:

- Ein Job oder ein Befehl wird angehalten.
- Ein SLURM-Job wird auf seinem Cluster abgebrochen.
- Ein Lauf von Experimente wird so gestoppt wie auf seiner eigenen Seite.
- Die Sitzung eines Hydor-Subagents wird gestoppt.
- Arbeit, die von selbst laufend gefunden wurde, beendet ihre ganze Prozessgruppe, wenn sie eine anführt (wie Arbeit, die mit `setsid` gestartet wurde), sonst nur diesen einen Prozess. Ist sie nach 10 Sekunden nicht beendet, wird sie erzwungen beendet.

Was der Job bisher getan hat, bleibt erhalten. Arbeit, die in einer Sitzung außerhalb von Hydor läuft, und die Hintergrundaufgaben von Codex können von hier aus nicht gestoppt werden, daher haben sie kein **Stoppen**.

## Wie Agenten Arbeit hierher bringen

Du musst nichts einrichten. Eine Hintergrundaufgabe, die eine Sitzung startet, erscheint hier von selbst.

Jede Sitzung, die die App startet, hat außerdem einen Befehl namens `job`, und Agenten wird gesagt, ihn für lange Arbeit zu nutzen (alles, was länger als etwa zehn Minuten dauert), damit sie hier mit einem Namen, einem Tag für die Art der Arbeit, ihrem Fortschritt und ihrer verbleibenden Zeit erscheint (siehe [Vier Befehle, die jeder Agent hat](/guide/agents#four-commands-every-agent-has)).

Sag in einfachen Worten, was du willst, und der Agent erledigt den Rest:

- **Nacheinander**: „Führe die Auswertung aus, nachdem der Index-Build fertig ist.“ Der zweite Job wartet auf den ersten und startet nie, wenn der erste fehlschlägt.
- **Einer nach dem anderen**: „Stell diese Sweeps in eine Warteschlange.“ Jobs mit demselben Warteschlangennamen kommen abwechselnd an die Reihe.
- **Wie lange es dauern soll**: Ein Agent kann seine eigene Schätzung angeben, die genutzt wird, bis der Fortschritt des Jobs mehr sagt.
- **Um welche Art von Arbeit es sich handelt**: „Tagge den Crawl als data-collection.“ Agenten können auch die verwendeten Tags und die noch nicht verwendeten allgemeinen Tags auflisten und die Tags jedes Jobs nachträglich ändern.
- **Bereits laufende Arbeit**: „Zeig das Training, das du vorhin gestartet hast, in Jobs.“ Der Agent fügt es hinzu, ohne es neu zu starten (`job adopt`); unter Windows ist das nicht verfügbar. Wenn es endet, steht dort **Beendet**, da niemand sagen kann, wie es gelaufen ist.

Unter macOS und Linux erscheint eine übernommene Hintergrundaufgabe von Claude Code als ein Job statt zusätzlich als doppelte Aufgabe. Ihre Ausgabe liefert weiterhin den Fortschritt, und der Job bleibt nach dem Ende der Aufgabe verfügbar.

### Arbeit, die ein Agent von selbst laufen lässt

Arbeit, die ein Agent von selbst laufen lässt, braucht nichts von dir oder vom Agenten, denn Hydor findet sie. Agenten wird das gesagt, damit sie wissen, dass solche Arbeit hier von selbst erscheint.

- Jeder Prozess, den ein Agent startet, wird als der seiner Sitzung markiert.
- Wenn einer den Befehl des Agenten überdauert und seinen Prozessbaum verlässt (gestartet mit `setsid`, `nohup` oder einem abschließenden `&`, auch in Befehlen, die deine gespeicherten Keys nutzen), fügt Hydor den obersten davon als Job dieser Sitzung zu Jobs hinzu.
- Er wird nach seinem Befehl benannt, mit seinem Ordner und, wenn er in eine gewöhnliche Datei schreibt, seiner Ausgabe.
- Wenn er endet, steht dort **Beendet**, da niemand sagen kann, wie es gelaufen ist, und einer, der innerhalb einer Minute nach dem Finden endet, hinterlässt keine Zeile unter **Abgeschlossen**.
- Ein Server oder Worker, der so gefunden wird, kommt unter [Server](#servers).

Das funktioniert unter Linux und macOS. Nicht gefunden werden:

- Arbeit, die über ssh auf einem anderen Computer gestartet wurde (SLURM-Jobs werden anders gefunden, siehe unten);
- Arbeit in einem Container oder als systemd-Dienst;
- Arbeit, die gestartet wurde, bevor das hinzugefügt wurde;
- Hilfsprogramme, die absichtlich zurückbleiben, etwa gpg-agent, ssh-agent, Gits eigene Hintergrundpflege und gemeinsame Verbindungen von ssh.

### Sitzungen, die auf ihre Jobs warten

Solange ein Job, den eine Sitzung gestartet hat, noch wartet oder läuft, ist diese Sitzung nicht fertig. Das gilt für einen Job, den sie mit `job` ausgeführt hat, für Arbeit, die sie von selbst laufen ließ, für einen SLURM-Job, den sie abgeschickt hat, oder für einen Lauf von Experimente, den sie gestartet hat.

- Ihr Punkt pulsiert weiter blau, und ihr Status lautet „Arbeitet · 1 im Hintergrund“, auch nachdem ihr Agent angehalten hat.
- Ihre Benachrichtigung **Abgeschlossen** kommt erst, wenn der Job endet.
- Server unter **Server** halten sie nicht am Arbeiten.
- Ein Hydor-Subagent, dessen Job läuft, zählt für seinen Leiter als laufender Subagent.
- Der Stopp-Button neben ihrem Nachrichtenfeld lässt diese Jobs weiterlaufen: Stoppe sie hier.

Wenn die App nicht erreichbar ist, während ein Agent einen Job startet, wird der Befehl trotzdem ausgeführt; er erscheint nur nicht hier.

### SLURM-Jobs

SLURM ist das Programm, mit dem viele Computercluster Arbeit in eine Reihe stellen, und `sbatch` ist der Befehl, der einen Job dorthin schickt. Wenn ein Agent einen Job mit `sbatch` abschickt, auf diesem Computer oder auf einem Cluster, den er über ssh erreicht, findet Hydor ihn in dem, was der Agent ausgeführt hat, und verfolgt ihn als Job dieser Sitzung. Du und der Agent müsst nichts tun.

- Hydor entnimmt die Nummer des Jobs dem, was der Befehl ausgegeben hat, und prüft sie auf dem Cluster.
  - Hat der Befehl keine Nummer ausgegeben, nimmt Hydor deine Jobs, die in die Warteschlange dieses Clusters gelangt sind, während der Befehl lief; ein Job, den du in denselben Minuten selbst dorthin geschickt hast, würde also auch aufgelistet.
  - Ein Skript, das der Agent im selben Befehl schreibt und dann ausführt, hier oder nachdem er es auf den Cluster kopiert hat, wird ebenfalls gelesen: Die Jobs, die es abschickt, werden gefunden.
  - Ein Probelauf (`sbatch --test-only`) oder ein Befehl, der nur eine Datei liest, deren Name auf `.sbatch` endet, ist kein Job.
- Er wird unter dem Namen aufgelistet, den SLURM für ihn hat. Seine Zeile und **Wo** in seinem Panel nennen seine Nummer und seinen Cluster, etwa „SLURM 4815162 auf hpc“.
  - Solange er wartet, steht dort der Grund und, wenn SLURM es sagt, wann SLURM ihn zu starten erwartet.
  - Ein Job hat nur dann eine verbleibende Zeit, wenn der Agent eine Schätzung angegeben hat.
- Hydor fragt den Cluster etwa einmal pro Minute ab, über ssh mit den eigenen Keys dieses Computers und `~/.ssh/config`, und fragt nie nach einem Passwort.
  - Der Cluster muss also einer sein, den ssh von diesem Computer aus erreicht, ohne dass etwas eingegeben werden muss.
  - Von den Optionen im ssh-Befehl des Agenten werden nur der Port und der Benutzername übernommen.
- Er endet als **Fertig**, **Fehlgeschlagen** oder **Angehalten**, mit Begründung, etwa dem Zeitlimit des Clusters oder zu wenig Arbeitsspeicher. Wenn der Cluster nicht mehr sagt, wie es gelaufen ist, endet er als **Beendet**.
- Wenn der Cluster nicht erreichbar ist, bleibt der Job so, wie er zuletzt gesehen wurde, und seine Zeile und sein Panel sagen das und nennen den Grund („hpc ist nicht erreichbar, um ihn zu prüfen:“).
  - Hydor versucht es erneut, mit bis zu fünf Minuten Abstand, und gibt nach 3 Tagen auf: Der Job steht dann auf **Beendet**.
- Ein Array-Job (`--array`) ist ein Job: Er läuft, solange eine seiner Aufgaben läuft, und schlägt fehl, wenn eine davon fehlschlägt, und sagt, wie viele.
- **Stoppen** bricht ihn auf dem Cluster ab, wie es `scancel` tut.
- Die Läufe, die [Experimente](/guide/experiments) an einen Cluster schickt, werden dort verfolgt und nicht doppelt aufgelistet.

Manche Jobs werden außerhalb von Hydors Sicht abgeschickt, zum Beispiel von einem Skript, das nach seiner Rückkehr keine Nummern ausgibt, oder von deinem eigenen Terminal. Einen Agenten fügt diese mit `job slurm` und ihren Nummern hinzu, sobald er geprüft hat, dass sie auf dem Cluster sind: Sag „Füge den Cluster-Job 4815162 auf hpc zu Jobs hinzu“.

## Einen Agenten fragen

- „Führe die Auswertung als Job aus, nachdem der Index-Build fertig ist.“
- „Tagge den Crawl als data-collection.“
- „Zeig mir nur die Experimente, die gerade laufen.“
- „Gruppiere meine aktiven Jobs nach Projekt und sag mir, welche noch warten.“
- „Finde die Auswertung auf unity und sag mir, worauf sie wartet.“
- „Schick das Training an den Cluster und sag mir, wenn es fertig ist.“
- „Füge die Cluster-Jobs 4815162 und 4815163 auf hpc zu Jobs hinzu.“
- „Führe diese drei Sweeps einer nach dem anderen in einer Warteschlange aus.“
- „Was läuft noch, und wann ist es fertig?“
- „Stoppe den Download und führe stattdessen die Tests als Job aus.“
- „Warum ist der letzte Build fehlgeschlagen? Sieh dir die Ausgabe seines Jobs an.“
- „Welche meiner Sitzungen haben etwas laufen lassen?“
- „Warum steht bei dieser Sitzung noch ‚Arbeitet‘, obwohl der Agent geantwortet hat?“
- "Zeig diese laufende Claude-Code-Aufgabe einmal als Job und verfolge ihre Ausgabe."
