# Erste Schritte

Dieses Thema zeigt dir Hydor: was es ist, was auf dem Bildschirm zu sehen ist, wie du deine erste Sitzung startest, wie du mit dem Suchfeld alles findest und wie du die App auf dem Handy nutzt. Am Ende stehen alle Tastenkürzel in einer Tabelle.

![Das ganze Fenster: die Leiste mit den Werkzeugen ganz links, daneben die Seitenleiste mit deinen Sitzungen und die Startseite, auf der du sagst, was erledigt werden soll](images/start.webp)

## Was Hydor ist

Hydor führt KI-Agenten auf deinem eigenen Computer aus, und du nutzt sie von jedem Browser aus, am Schreibtisch oder auf dem Handy. Ein Agent ist ein Programm, das für dich an einer Aufgabe arbeitet: Es liest und schreibt Dateien, führt Befehle aus, durchsucht das Web und sagt dir, was es getan hat.

Du kannst Folgendes nutzen:

- **Claude Code** und **Codex** mit deinen eigenen Abos.
- **Custom**, den App-eigenen Agenten, der mit jedem Modell funktioniert, auch mit offenen Modellen auf deinem eigenen Computer.
- Andere Agenten wie Gemini CLI oder OpenCode.

Jede Unterhaltung mit einem Agenten ist eine **Sitzung**. Sitzungen laufen weiter, wenn du die Seite schließt. So kannst du eine am Schreibtisch starten und sie vom Handy aus beantworten. Viele nutzen Hydor für Code, aber es hilft bei allem: Recherche, Schreiben, Dokumenten, Planung und Alltagsaufgaben.

## Orientierung

Am Computer findest du **Sitzungen** und [**Dateien**](/files) oben in der Leiste links.

Mit einem Administratorkonto hast du zwei weitere Möglichkeiten.

- Klicke auf das Hydor-Logo über **Sitzungen**, um eine neue Sitzung zu starten.
- Die Lupe am rechten Ende der Werkzeugleiste jeder Seite (**Hydor durchsuchen**) öffnet dasselbe Suchfenster wie Strg+K (⌘K auf dem Mac).

Unter **Agenten** → [**Zeitpläne**](/agents/schedules) siehst du, was als Nächstes läuft. Um das Design zu wechseln, wähle im Suchfeld **Zwischen Hell und Dunkel wechseln**.

Der übrige Bildschirm besteht aus drei Teilen.

- Der **Leiste**, einem schmalen Streifen mit Werkzeugen ganz links.
- Einer **Navigationsspalte** daneben auf manchen Seiten, etwa der **Seitenleiste** mit deinen Sitzungen oder der Spalte **Orte** unter **Dateien**.
- Der Seite, auf der du gerade bist (die Startseite, eine Sitzung, die Einstellungen …).

Die Leiste ist auf einem Computer immer da. Auf dem Handy gibt es keine Leiste: Die Seitenleiste ist eine Schublade, die hereingleitet und auch die Werkzeuge enthält (siehe [Die App auf dem Handy nutzen](#use-the-app-on-a-phone)).

Am Computer kannst du die Breite jeder linken Navigationsspalte ändern, indem du an ihrem rechten Rand ziehst. Mit der Tastatur drückst du die Tabulatortaste, bis der Rand den Fokus hat, und dann ← oder →.

Eine hinterlegte Zeile zeigt in jeder Desktop-Seitenleiste die aktuelle Auswahl. Für alle linken Navigationsspalten gilt die Breite, die du zuletzt in diesem Browser eingestellt hast (180 bis 560 Pixel). Bei wenig Platz wird die Spalte vorübergehend schmaler. Wenn du das Fenster wieder verbreiterst, nimmt die Spalte die gewählte Breite an, sobald genug Platz ist.

### Die Leiste

Die Leiste ist eine Spalte mit Symbolen. Zeige auf eines oder gehe mit der Tab-Taste dorthin, dann nennt dir ein Tooltip daneben den Namen und, falls vorhanden, das Tastenkürzel. Das Symbol der Seite, auf der du bist, leuchtet, mit einem Balken in der Akzentfarbe am Bildschirmrand daneben.

![Die Leiste am linken Rand mit dem Tooltip der Kachel Jobs und den Zahlen bei Jobs und Posteingang](images/start-rail.webp)

**Sitzungen** und **Dateien** bleiben oben in der Leiste, bei einem Administratorkonto direkt unter dem Hydor-Logo.

- **Sitzungen**: zeigt deine Sitzungen in der Seitenleiste.
  - Auf der Startseite oder in einer Sitzung blendet es die Seitenleiste aus oder ein (wie Ctrl+B).
  - Von jeder anderen Seite zeigt es die Seitenleiste und bringt dich zur Sitzung zurück, die du in diesem Fenster zuletzt geöffnet hattest, oder zur Startseite, falls es keine gab.
  - Solange die Seitenleiste ausgeblendet ist, zeigt ein kleiner Punkt auf dieser Kachel, dass auf einem anderen Computer etwas passiert ist (siehe [Zwischen Computern wechseln](/guide/devices#switch-between-machines)).
- **Dateien** steht direkt unter **Sitzungen**. Du kommst dorthin zurück, wo du aufgehört hast.

Die Bereiche unter diesen beiden Symbolen kannst du neu anordnen. **Browser** gibt es nur in der Desktop-App.

- **Browser**: ein eigener Browser, nur in der Desktop-App, mit Tabs, privaten Tabs, einer intelligenten Adressleiste, Seitenübersetzung, Leseansicht, Lesezeichen, Verlauf, Werbeblocker und Chrome-Erweiterungen, von dem aus du eine Seite an einen Agenten übergeben kannst. Siehe [Dein eigener Browser](/guide/web#your-own-browser).
- **Projekte**: jedes Projekt als Karte, mit dem, was es enthält, und wann zuletzt daran gearbeitet wurde. Ein Klick auf eine Karte öffnet die Details des Projekts. Siehe [Alle deine Projekte finden](/guide/projects#find-all-your-projects).
  - Auf dem Handy folgt **Dateien** in der Schublade standardmäßig auf **Projekte**. Siehe [Die Seite „Dateien“ öffnen](/guide/files-git#open-the-files-page).
- **Agenten**: deine Agenten, jeweils mit dem, was sie tun, wo und wann sie arbeiten, womit sie denken und wen sie fragen, dazu die Agenten, die mit der App mitkommen. Siehe [Agenten](/guide/agents).
- **Apps**: Aufgaben, die du immer wieder ausführst: Du füllst ein Formular aus, und ein Agent erledigt die Arbeit. Siehe [Apps](/guide/apps).
- **Git**: deine Repositorys, ihre Änderungen, Branches und ihr Verlauf, mit einer kurzen Tour beim ersten Öffnen. Siehe [Deine Repositorys auf der Git-Seite sehen](/guide/files-git#see-your-repositories-on-the-git-page).
- **Experimente**: Trainings- und Auswertungsjobs, die auf eine freie GPU warten, von selbst laufen und als Aufzeichnungen aufbewahrt werden, mit einer kurzen Tour beim ersten Öffnen. Siehe [Experimente](/guide/experiments).
- **Jobs**: die lange Arbeit, die deine Sitzungen im Hintergrund ausführen, mit der verbleibenden Zeit und was auf was wartet. Eine Zahl darauf sagt, wie viele Jobs laufen. Siehe [Jobs](/guide/jobs).

Direkt darunter, immer an dieser Stelle:

- **Posteingang**: alles, was auf dich wartet, etwa Genehmigungen, Fragen und Formulare, aus jeder Sitzung, jeder geplanten Aufgabe und von jedem Computer. Eine Zahl an der Ecke sagt, wie viele Dinge gerade auf dich warten. Siehe [Posteingang und Benachrichtigungen](/guide/inbox).

Dann, nach etwas Abstand, die Werkzeuge:

- **Nutzung** zeigt dir die geschätzten Kosten zu API-Preisen, wie viel du von jedem Tarif verbraucht hast und wann die Limits zurückgesetzt werden. Hier findest du auch die Tabs **Aktivität** und **Arena**. Siehe [Nutzung, Grenzen und Kosten](/guide/usage).
  - Ein dünner Balken unter dem Symbol zeigt, wie viel von deinen bezahlten Abos übrig ist, oder von den kostenlosen, wenn du keine bezahlten hast. Er ist rot, wenn nichts mehr übrig ist.
- **System**: dieser Computer, mit einem Tab für jedes seiner Werkzeuge. Siehe [Dateien, Git, Terminal und Vorschau](/guide/files-git).
  - **Übersicht**: wie es ihm geht und was seine Werkzeuge gerade enthalten.
  - **Terminal** öffnet für jede Shell einen eigenen Tab. Die Shells laufen weiter, wenn du die Seite verlässt.
  - **Vorschau**: der Entwicklungsserver einer Web-App, der hier läuft; nur auf den eigenen Seiten dieses Computers.
  - **Überwachen**: Prozessoren, Grafikkarten, Arbeitsspeicher, Datenträger und die aktivsten Programme, live.
- **Einstellungen**: alles, was sich in der App einstellen lässt. Ein Punkt darauf bedeutet, dass eine neuere Version verfügbar ist. Siehe [Alle Einstellungen](/guide/settings).
- **Hilfe**: öffnet diese Anleitung, in der du auch einen Agenten zur App fragen kannst. Auch die Willkommenstour startet von dort.

### Die Reihenfolge der Leiste ändern

Die übliche Reihenfolge der Bereiche ist Browser, Projekte, Agenten, Apps, Git, Experimente, Jobs, dann Posteingang. Darunter folgen die Werkzeuge Nutzung, System, Einstellungen und Hilfe. Du kannst die Reihenfolge ändern.

- Ziehe eine Kachel an eine andere Stelle innerhalb ihrer Gruppe (die Bereiche oder die Werkzeuge unten). Der Posteingang bleibt direkt unter den Bereichen.
- Wenn du sie verschoben hast, klicke mit der rechten Maustaste auf eine Kachel und wähle **Zurück zur gewohnten Reihenfolge**, um alle zurückzusetzen.
- Neue Kacheln werden an ihrer üblichen Stelle in deine Reihenfolge eingefügt, etwa Jobs direkt nach „Experimente“. Sie landen also nicht einfach am Ende der Liste.
- Die Reihenfolge gilt auf allen Geräten, egal welchen Computer du gerade ansiehst. Auf dem Handy kannst du in der Schublade auch **Dateien** und **Suchen** verschieben.

In einem Fenster, das für alle Kacheln zu niedrig ist, lässt sich die Leiste scrollen.

### Welche Seiten eine Spalte haben

Am Computer blendest du mit **Strg+B** (⌘B auf dem Mac) die folgenden Spalten ein oder aus. Die Leiste bleibt sichtbar.

- Die Seitenleiste mit deinen Sitzungen erscheint nur auf der Startseite, in einer Sitzung und in deren Review.
- **Apps**, **Agenten**, **Hilfe** und **Einstellungen** haben jeweils eine Spalte mit ihrer eigenen Liste und **Seitenleiste ausblenden**. Mit einem Administratorkonto siehst du oben in der Spalte den Seitennamen.
- Die Seite **Browser** zeigt ihre Tabs in einer eigenen Spalte.
- In einem breiten Fenster findest du unter **Agenten** → **Zeitpläne** eine Spalte mit Kalender und Filtern.

In einem breiten Fenster gilt dieselbe gespeicherte Breite auch für **Orte** unter **Dateien** und die Navigationsspalten auf den Seiten **Projekte**, **Posteingang**, **Git**, **Experimente** und **Jobs**. Diese Spalten bleiben bei **Strg+B** sichtbar. **Orte** blendest du unter **Dateien** mit der Schaltfläche für die Seitenleiste ein oder aus.

Seiten wie **Nutzung** und **System** nutzen die ganze Breite.

Eine Spalte, die mehr enthält, als hineinpasst, zeigt ihre Scrollleiste, und ihr Fuß blendet aus, solange weiter unten mehr steht.

Während sich die Seite wieder verbindet, erscheint oben in der Spalte ein durchgestrichenes WLAN-Symbol. Ist keine Spalte zu sehen, erscheint es oben in der Leiste links.

### Die Seitenleiste

Die **Seitenleiste** ist die Spalte neben der Leiste. Sie enthält deine Sitzungen, in Gruppen, unter **Neue Sitzung**.

![Die Seitenleiste neben der Leiste: Neue Sitzung, die Gruppen Aktiv, Angepinnt, Ordner und Projekte und die Sitzungen des Tages](images/start-sidebar.webp)

Von oben nach unten enthält sie:

- Bei einem Administratorkonto **Sitzungen**, bei anderen Konten das **HYDΩR**-Logo. Daneben stehen **Sitzungen filtern und gruppieren** und **Seitenleiste ausblenden** (Strg+B).
  - Solange die Seitenleiste ausgeblendet ist, zeigt die Schaltfläche oben links auf der Seite sie wieder an, und die Leiste bleibt.
  - Auf dem Handy hat die Schublade hier stattdessen das Logo, den Posteingang, die Filter-Schaltfläche und **Menü schließen**.
- Einen Computer-Umschalter, erst wenn du in [Einstellungen → Computer](/settings?s=machines) weitere Computer hinzugefügt hast.
  - Er nennt den Computer, auf den du gerade schaust, und sagt, was auf den anderen passiert ist: eine Zahl auf einer Akzent-Pille für Sitzungen dort, die seit deinem letzten Blick fertig wurden, und ein oranger Punkt, wenn Sitzungen dort dich brauchen.
  - Siehe [Handys, andere Computer und Teilen](/guide/devices).
- **Neue Sitzung**, das die [Startseite](#the-start-page) öffnet.
- Die Sitzungsliste (siehe [Die Sitzungsliste](#the-session-list)).

Um eine Sitzung zu finden, drücke Strg+K (⌘K auf dem Mac) oder tippe auf dem Smartphone in der Schublade auf **Suchen**. Das Suchfeld findet Sitzungen anhand von:

- ihrem Titel und ihrem Ordner;
- dem Agenten, als der sie gestartet wurden (tippe Nachhilfelehrer, um die als Nachhilfelehrer gestarteten Sitzungen zu finden; Allgemein ist ausgenommen);
- den Wörtern, die darin gesagt wurden, auch in archivierten Sitzungen, die als **Archiviert** markiert und nach den anderen aufgelistet sind.

Siehe [Alles mit Ctrl+K durchsuchen](#search-everything-with-ctrlk).

### Sitzungen filtern und gruppieren

Die Filter-Schaltfläche in der Kopfzeile (**Sitzungen filtern und gruppieren**) grenzt die Liste ein. Auf dem Handy öffnet sich ihr Menü als Sheet vom unteren Bildschirmrand.

![Das Filtermenü: Chips für Agent, Ausführungsumgebung und Projekt, jeweils mit der Zahl der Sitzungen, die sie zeigen würden, und der Schalter Nach Ordner oder Projekt gruppieren](images/start-filter.webp)

Die Abschnitte sind Reihen von Chips:

- **Agent**: **Alle**, dann die Agenten, als die deine Sitzungen gestartet wurden, die am häufigsten genutzten zuerst. Er erscheint, sobald eine Sitzung als Agent gestartet wurde.
- **Ausführungsumgebung**: **Alle**, dann jedes Programm, auf dem deine Sitzungen laufen: Claude Code, Codex, Custom, Antigravity CLI, Grok Build oder ein anderer Agent, den du hinzugefügt hast.
- **Projekt**: **Alle**, dann deine Projekte mit Sitzungen, die aktivsten zuerst. Er erscheint, sobald du Projekte hast.

So funktionieren die Chips:

- Jeder Chip sagt, wie viele der Sitzungen in der Liste er zusammen mit deinen anderen Auswahlen zeigen würde, und einer, der keine zeigen würde, ist ausgegraut.
- Ein Abschnitt mit mehr als zehn Möglichkeiten zeigt neun und **+N weitere** für den Rest.
- Eine Auswahl gilt sofort und das Menü bleibt offen, sodass die Filter zusammenwirken, etwa die Sitzungen eines Agenten auf Antigravity CLI in einem Projekt.
- Solange ein Filter aktiv ist, sagt die oberste Zeile des Menüs, wie viele Sitzungen passen („12 Sitzungen passen“), mit **Alles löschen**. Auf dem Handy schließt die Schaltfläche unten (**12 Sitzungen anzeigen**) es.

Unter den Chips:

- Der Schalter **Nach Ordner oder Projekt gruppieren** schaltet die Gruppen für deine Projekte und Ordner ein oder aus (siehe [Die Sitzungsliste](#the-session-list)).
- **Neues Projekt …** legt ein Projekt an, und **Neuer Ordner …** (sichtbar, solange die Liste gruppiert ist) legt einen Ordner für Sitzungen an (siehe [Sitzungen in Ordnern sortieren](#sort-sessions-into-folders)).

Solange ein Filter aktiv ist:

- Nimmt die Schaltfläche die Akzentfarbe an, und unter **Neue Sitzung** erscheint für jeden aktiven Filter ein Chip mit Symbol und Namen: Sein × zeigt für diesen Filter wieder alle Sitzungen.
- Eine gefilterte Liste ohne Einträge sagt „Keine Sitzungen passen zum Filter.“ und bietet **Alle Sitzungen anzeigen** an.

Siehe [Die Sitzungen eines Agenten finden](/guide/agents#find-an-agents-sessions) und [Projekte und Wissen](/guide/projects).

### Die Sitzungsliste

Unter **Neue Sitzung** steht jede Sitzung, in Gruppen:

- **Angepinnt**: die Sitzungen, die du angeheftet hast, in der Reihenfolge, in die du sie ziehst.
  - Ziehe eine Sitzung aus den Gruppen darunter darauf, um sie anzuheften. Zeilen in **Angepinnt** lassen sich auch auf einen Ordner ihres Projekts oder die Überschrift eines anderen Projekts ziehen und bleiben angeheftet.
- **Aktiv**: alle Sitzungen mit Aktivität in den letzten fünf Minuten, hier oder in VS Code oder einem Terminal, auch beendete. Siehe [Was in Aktiv bleibt](#what-stays-in-active).
  - Klicke auf die Überschrift, um sie einzuklappen. Solange sie eingeklappt ist, zeigt das Ziehen einer Sitzung unter der Überschrift ein Feld **Zum Anheften hier ablegen**, auf das du sie ablegen kannst.
- **Ordner**: die Ordner, die du selbst für Sitzungen angelegt hast, die in keinem Projekt sind, falls du welche angelegt hast (siehe [Sitzungen in Ordnern sortieren](#sort-sessions-into-folders)). Sie steht über **Projekte**.
- **Projekte**: eine Gruppe für jedes deiner Projekte mit Sitzungen und für jeden deiner Ordner, in dem zwei oder mehr Sitzungen arbeiten, unter ihrem Namen.
  - Das zuletzt genutzte steht zuerst, bis du sie in eine eigene Reihenfolge bringst: Ziehe eine Gruppe an ihrer Überschrift an eine andere Stelle (auf dem Handy halte die Überschrift zuerst einen Moment).
  - Diese Reihenfolge ist auf jedem Gerät gleich, und eine Gruppe, die du nie verschoben hast (ein seitdem angelegtes Projekt), steht zuerst.
  - Jede zeigt ihre fünf neuesten Sitzungen. **12 weitere anzeigen** (oder wie viele es sind) listet den Rest auf, und **Weniger anzeigen** geht zurück.
  - Die eigenen Ordner eines Projekts (siehe [Sitzungen in Ordnern sortieren](#sort-sessions-into-folders)) stehen unter seiner Überschrift zuerst.
- **Heute**, **Gestern**, **Diese Woche**, dann Monatsnamen und Jahre: der Rest, danach, wann sie zuletzt aktiv waren.
- **Zurückgestellt**: ganz unten, bis ihre Zeit kommt.

![Die Seitenleiste mit einem geöffneten Ordner von dir und einem Projekt: Ihre Sitzungen hängen an einer dünnen Linie unter der Überschrift](images/start-list.webp)

Sobald eine Sitzung nicht mehr arbeitet, landet sie hier:

```mermaid
flowchart TD
  A[Eine Sitzung] --> B{Zurückgestellt?}
  B -- Ja --> C[Zurückgestellt, bis ihre Zeit kommt]
  B -- Nein --> D{Angepinnt?}
  D -- Ja --> E[Angepinnt]
  D -- Nein --> F{In einem deiner Ordner außerhalb eines Projekts?}
  F -- Ja --> G[Ordner]
  F -- Nein --> H{In einem Projekt oder in einem Ordner, in dem zwei oder mehr Sitzungen arbeiten?}
  H -- Ja --> I[Projekte, in dieser Gruppe]
  H -- Nein --> J[Heute, Gestern, Diese Woche, dann Monate]
```

Solange eine Sitzung aktiv ist, steht sie zusätzlich unter **Aktiv**.

### Was in „Aktiv“ bleibt

- Sitzungen bleiben nach ihrer letzten Aktivität fünf Minuten in **Aktiv**. Nach fünf Minuten ohne Aktivität kehren sie in ihre übliche Gruppe zurück, auch wenn ihr Agent noch geöffnet ist.
- Sitzungen, die durch ein Nutzungslimit gestoppt wurden, bleiben hier, solange sie für eine automatische Fortsetzung geplant sind; wird diese Fortsetzung abgebrochen, gilt wieder die Fünf-Minuten-Regel.
- Sitzungen, deren Hintergrund-Agents, Befehle oder Monitore noch laufen, bleiben ebenfalls hier, egal wie ruhig sie sind, bis diese enden.

So erscheint eine aktive Sitzung an anderen Stellen:

- Eine Sitzung, die in einem Projekt, in einem von dir angelegten Ordner oder in der Gruppe eines Ordners unter **Projekte** liegt, erscheint dort zusätzlich, solange sie aktiv ist: zwei Zeilen für dieselbe Sitzung, die beide die Sitzung öffnen und zeigen, wie es ihr geht. Ist sie nicht mehr aktiv, verschwindet nur ihre Zeile hier.
- Eine angeheftete Sitzung erscheint, solange sie aktiv ist, auch unter **Angepinnt**, und zwar anstelle ihres Projekts oder Ordners.
- Eine Sitzung ohne Projekt und ohne Ordner erscheint nur hier (sie wird nicht zusätzlich unter **Heute** und Ähnlichem einsortiert).
- Eine zurückgestellte Sitzung erscheint nur unter **Zurückgestellt**.

Die Zeilen behalten ihre Plätze, solange sie aufgelistet sind. Zieh eine Zeile, um sie zu verschieben, oder auf einen Ordner ihres Projekts oder auf die Überschrift eines anderen Projekts, um sie dort einzusortieren (siehe [Eine Sitzung in ein anderes Projekt verschieben](#move-a-session-to-another-project)); sie bleibt zusätzlich in **Aktiv**.

### Welche Ordner eine Gruppe bekommen

Nur Ordner, die du ausgewählt hast, bekommen eine Gruppe.

- Der Home-Ordner, der Standardordner, neue Aufgabenordner, die Ordner, in denen Apps laufen, und temporäre Ordner bekommen keine; ihre Sitzungen werden nach Tagen sortiert.
- Eine Sitzung in einem Worktree kommt in die Gruppe des Ordners, aus dem der Worktree erstellt wurde.
- Jede Sitzung, die im Ordner eines Projekts oder in einem Ordner darin arbeitet, kommt in die Gruppe des Projekts, egal wo sie gestartet wurde: in Hydor, Claude Code oder Codex.
- Ein Ordner eines Codex-Projekts erscheint unter dem Namen des Projekts.
- Die Ordner, die die Codex-App für deine ChatGPT-Projekte anlegt, sind nur durch eine ID benannt. Wenn Codex den Namen des Projekts nicht kennt, bekommen sie daher ebenfalls keine Gruppe, und ihre Sitzungen zeigen **ChatGPT-Projekt** als Ordner. Gib einem Ordner mit **Ordner umbenennen** im Menü einer seiner Sitzungen einen Namen, dann bekommt er eine Gruppe unter diesem Namen.
- Zwei Ordner mit demselben Namen werden mit so vielen der darüberliegenden Ordner angezeigt, wie nötig sind, um sie zu unterscheiden („client/app“, „server/app“).

### Eine Gruppe einklappen und ihr Menü nutzen

Unter **Ordner** und **Projekte** ist die Liste ein Baum: Jede Überschrift hat vorn einen Pfeil (zum Einklappen anklicken), die Sitzungen eines Projekts oder Ordners sind unter ihrer Überschrift eingerückt und von einer dünnen Linie begleitet, und eine eingeklappte Überschrift zeigt am rechten Ende, wie viele Sitzungen sie enthält.

- Die Überschriften **Aktiv**, **Angepinnt**, **Ordner** und **Projekte** lassen sich einklappen: Ein Klick blendet alles darunter aus, ein weiterer zeigt es wieder an. Eingeklappt zeigen **Aktiv** und **Angepinnt**, wie viele Sitzungen sie enthalten, und einen Punkt, wenn eine davon fertig wurde, seit du zuletzt nachgesehen hast.
- Die Sitzung, die du geöffnet hast, bleibt unter ihrer Überschrift sichtbar, auch wenn ihr Abschnitt eingeklappt ist.
- Sie bleiben auf diesem Computer so, wie du sie verlassen hast, abgesehen vom Einklappen der einzelnen Projekte oder Ordner innerhalb von **Projekte**.
- Das **+** am Ende der Überschrift **Projekte** ist immer sichtbar: **Neues Projekt …**, **Neue Gruppe von Projekten …** (siehe [Ein Projekt anlegen](/guide/projects#make-a-project)) und **Neuer Ordner …**.

Innerhalb von **Projekte** und **Ordner**:

- Klick auf die Überschrift eines Ordners, um ihn auf eine Zeile einzuklappen, mit der Anzahl seiner Sitzungen und einem Punkt, wenn eine davon fertig wurde, seit du zuletzt nachgesehen hast; klick erneut, um ihn zu öffnen.
- Die Überschrift eines Projekts funktioniert anders: Klick auf den Namen, um seine Details in einem Fenster zu öffnen (siehe [Die Details eines Projekts öffnen](/guide/projects#open-a-projects-details)), und nutze den Pfeil vor dem Namen, um seine Sitzungen einzuklappen.
- Jede Gruppe startet eingeklappt, als Überschrift mit der Anzahl ihrer Sitzungen; öffne die, die du willst, und sie bleiben so, wie du sie verlassen hast. Die geöffnete Sitzung bleibt in ihrer Gruppe sichtbar, ob eingeklappt oder nicht. Wie du die Gruppen einklappst, wird in diesem Browser gespeichert.

Die Schaltflächen am Ende einer Überschrift (am Computer erscheinen sie über dem Ende der Überschrift, wenn du mit der Maus darauf zeigst; auf einem Touchscreen sind sie immer da) sind:

- Der Stift, der eine neue Sitzung in diesem Ordner oder Projekt startet.
- Das **⋯**, das sein Menü öffnet (ein Rechtsklick auf die Überschrift öffnet es ebenfalls):
  - bei einem Projekt: **Projektdetails**, **Umbenennen** und **Neuer Ordner**;
  - bei einem Ordner auf deinem Computer: **Umbenennen**, **Ursprünglichen Ordnernamen verwenden** (sobald du ihn umbenannt hast), **Zum Projekt machen** und **In Dateien öffnen**.

So benennst du um:

- Einen Ordner: Doppelklick auf seinen Namen, den neuen eingeben und Enter drücken (Esc lässt ihn, wie er war). Leere den Namen, um einem Ordner seinen eigenen Namen zurückzugeben.
- Ein Projekt: **⋯** → **Umbenennen** (oder ein Rechtsklick auf seine Überschrift).
- Der neue Name eines Projekts gilt überall als sein Name; der neue Name eines Ordners ist das, was die App ihn nennt, in der Seitenleiste, unter jeder Sitzung und in den Ordnermenüs, auf jedem Gerät (der Ordner selbst behält seinen Namen auf dem Datenträger).

### Sitzungen aus Claude Code und Codex außerhalb von Hydor

Sitzungen, die du in Claude Code oder Codex außerhalb von Hydor hattest (in VS Code, einem Terminal, der Desktop-App von Claude oder der Codex-App), werden ebenfalls aufgelistet. Einmalige Ausführungen von `claude -p` und `codex exec`, etwa schnelle Übersetzungen oder Prüfungen, bleiben außerhalb der Liste.

- Die Ordner, in denen du mit ihnen arbeitest, werden von selbst zu Projekten (siehe [Projekte, die in Claude Code und Codex gefunden werden](/guide/projects#projects-found-in-claude-code-and-codex)); ihre Gruppe ist also die des Projekts, mit dem Claude-Code- oder Codex-Zeichen hinter dem Namen (oder beiden).
- Ein Ordner, dessen Sitzungen von außerhalb kamen, der aber kein Projekt ist (er hat eine Sitzung von außerhalb, oder Hydor hat ihn ausgelassen), behält seine Ordnergruppe wie jeder andere Ordner.
- Ein Ordner, dessen erste Sitzung außerhalb von Hydor gestartet wurde, zeigt, woher seine Sitzungen kamen: das Claude-Code- oder Codex-Zeichen hinter seinem Namen, oder beide, wenn er Sitzungen von beiden hat.
- Zeig auf den Namen oder öffne das **⋯** der Überschrift, um zu sehen, in welchen Apps sie gestartet wurden, etwa **From Codex: VS Code, Terminal**, mit dem Namen des Kontos, wenn sie in einem Konto liegen, das du in [Einstellungen → Agents → Konten](/settings?s=accounts&find=Accounts) hinzugefügt hast.
- Das Zeichen bleibt, wenn du von Hydor aus dort weiterarbeitest: Es zeigt, wo die Arbeit des Ordners begann.

### Stattdessen nach Tagen gruppieren

Um die Sitzungen wie früher nur nach Tagen aufzulisten, entferne im Menü der Filter-Schaltfläche das Häkchen bei **Nach Ordner oder Projekt gruppieren**, oder suche im Suchfeld nach **Sitzungen nach Ordner oder Projekt gruppieren**; dort schaltest du auf dieselbe Weise zurück. Solange die Liste ein einzelnes Projekt zeigt, werden ihre Sitzungen nach Tagen sortiert.

Archivierte Sitzungen werden nicht aufgelistet, aber das Suchfeld (Ctrl+K) findet sie weiterhin und kennzeichnet sie mit **Archiviert**. „Noch keine Sitzungen.“ erscheint vor deiner ersten.

### Was eine Zeile zeigt

Jede Zeile zeigt das Symbol des Agents mit einem Statuspunkt, den Titel der Sitzung und eine zweite Zeile.

- Solange der Agent läuft, sagt die zweite Zeile, was er gerade tut: als kleines Symbol, die Art der Arbeit in Fettschrift, ein paar eigene Worte des Agents dazu und wie lange der Zug schon läuft: „Testet · 2m 10s · npm run check“, „Bearbeitet · 40 s · 3 Dateien“, „Web wird durchsucht · 12 s · bm25 variants“. Nach früheren Zügen kommt dazu, wie lange die Sitzung insgesamt gearbeitet hat: „Testet · 2m 10s (47m) · npm run check“.
  - Die Arten sind **Denkt nach**, **Schreibt**, **Liest**, **Durchsucht Code**, **Bearbeitet**, **Läuft**, **Testet**, **Wird geprüft** (Typprüfungen und Linter), **Wird erstellt**, **Installiert**, **Wird ausgeliefert** (ein Push, ein Deploy, ein Neustart, ein Release), **Web wird durchsucht**, **Liest Seiten**, **Liest Papers**, **Verwendet den Browser**, **Delegiert** (ein Subagent) und **Wartet**; ein Tool einer anderen verbundenen App steht als „Verwendet · generate image“. Hydor ermittelt die Art aus dem Schritt, der gerade läuft, deshalb kostet es nichts und ist nie veraltet. Eine Art bleibt einen Moment sichtbar, bevor die nächste sie ablöst, damit die Zeile nicht flackert, und Änderungen an mehreren Dateien kurz hintereinander erscheinen als eine einzige („Bearbeitet · 3 Dateien“).
  - Die Worte nach der Art stammen vom Agent selbst: seine Beschreibung eines Befehls, wenn er eine angegeben hat, sonst der Befehl selbst, die Datei, die Suche oder die Website der Seite. In einer [vertraulichen Sitzung](/guide/sessions#keep-a-session-confidential) zeigt die Zeile nur die Art.
  - Läufe von Experimenten und Jobs, die er gestartet hat, folgen nach der Zeit („· 2 Läufe“, „· 1 Job“), ebenso seine Subagenten („· 2 Subagenten“).
  - Zeige auf die Zeile, um den Planschritt zu sehen, an dem er gerade ist („Schritt 3 von 5 · Wire the sidebar“), und alles, was er tut, ungekürzt.
- Wenn die Sitzung auf dich wartet, sagt die Zeile, worauf: „Braucht dich · genehmigen git push origin main“, „Braucht dich · Antwort: Squash the 4 commits…?“, „Braucht dich · anmelden bei github.com“, „Braucht dich · Server details ausfüllen“, „Braucht dich · Ausgabenprüfung“, „Braucht dich · den Plan genehmigen“ oder „Braucht dich · Memory-Frage“.
- Wenn ein Befehl möglicherweise hängt, wird die Zeile bernsteinfarben und ihr Punkt ebenfalls, pulsiert aber weiter, da die Sitzung noch arbeitet und nicht auf dich wartet: „Seit 7 Min. keine Ausgabe · npm run build“ (ein Befehl, der seine Ausgabe laufend zeigt und seit fünf Minuten nichts gesagt hat; nie ein Befehl, der nur wartet, wie `waitfor`, `job wait` oder `sleep`) oder „Schlägt erneut fehl · npm test · 3. Versuch“ (derselbe Befehl ist in diesem Zug dreimal in Folge fehlgeschlagen). In der Unterhaltung erscheint dann ein kleiner [Hinweis](/guide/sessions#when-a-turn-may-be-stuck).
- Zwischen den Zügen, wenn nur noch Läufe oder Jobs übrig sind, sagt die Zeile, worauf sie wartet: „Wartet auf 3 Läufe · nDCG@10 0.412 ↑ · noch 38 Min.“ oder „Wartet auf 1 Job · Schritt 1200/5000 · noch 6 Min.“, mit einem dünnen Balken darunter, der zeigt, wie weit der letzte davon ist. Die Zahl eines Laufs ist die Metrik seiner Auswertung, wenn sein Experiment eine nennt, sonst eine validierungsähnliche Metrik, sonst sein Loss; der Pfeil zeigt, ob sie seit der letzten Messung gestiegen oder gesunken ist.
- Sonst steht dort „Bereit“, „Arbeitet · 1 im Hintergrund“ (ein Befehl oder ein Subagent läuft noch) oder „In VS Code öffnen“.
- Sonst zeigt sie den Ordner („Home-Ordner“ für deinen eigenen), wie lange die Sitzung zuletzt aktiv war und wie viele Zeilen hinzugefügt und entfernt wurden.
- Eine Sitzung, die mit einem anderen als dem üblichen Agent gestartet wurde (dem eigenen Agent des Projekts bei einer Sitzung in einem Projekt, das einen hat, General bei allen anderen Sitzungen), beginnt ihre zweite Zeile mit dem Symbol und dem Namen dieses Agents: „Planer · web-agent · 5d“ im Leerlauf, „Forscher · Arbeitet · 2m 10s“, während sie arbeitet.
  - Der übliche Agent, außerhalb von Hydor gestartete Sitzungen und ein inzwischen gelöschter Agent werden nicht genannt, daher sehen die meisten Zeilen aus wie bisher.
  - In einem Projekt, dessen eigener Agent Programmierer ist, werden Programmierer-Sitzungen nicht genannt, eine Forscher-Sitzung aber schon, und eine Allgemein-Sitzung ebenso.
- Unter **Projekte**, wo die Gruppe den Ordner bereits nennt, braucht eine Zeile nur eine Zeile: den Titel, dann wie lange die Sitzung zuletzt aktiv war (nach dem Branch eines Worktrees).
  - Solange der Agent arbeitet, dich braucht oder gerade stoppt, steht, was er tut, wie überall sonst in einer zweiten Zeile unter dem Titel.
  - Eine Sitzung, die mit einem anderen als dem üblichen Agent gestartet wurde, behält dort ebenfalls eine zweite Zeile, die ihn nennt („Planer · 5d“).

Kleine Zeichen können dem Titel folgen:

- ein Punkt in der Akzentfarbe: Sie wurde fertig, seit du zuletzt nachgesehen hast; wenn du sie öffnest, gilt sie auf jedem Gerät als gelesen. Ihre zweite Zeile lautet „Fertig“ und dazu, was ihr letzter Zug hinterlassen hat, jeweils nur, wenn es bekannt ist: wie ihre Prüfungen ausgegangen sind und wo ihre Änderungen in git stehen, oder die geänderten Dateien, wenn eines davon nicht bekannt ist („Fertig · Prüfungen bestanden · nicht committet“, „Fertig · Prüfungen nicht erneut ausgeführt · 2 Commits · nicht gepusht“, „Fertig · 3 Dateien · Prüfungen bestanden“, „2 Tests schlagen fehl“ in der Warnfarbe). Gibt es nichts zu berichten, steht dort „Fertig · Vor 5m“, und bei Angaben erscheint die vergangene Zeit beim Daraufzeigen;
- ein Pull-Request-Badge mit seinem Status;
- eine Zielscheibe: Die Sitzung hat ein Ziel;
- eine Nadel: Sie ist angeheftet (in der Gruppe **Angepinnt**, die das schon sagt, gibt es sie nicht).

Während Custom arbeitet oder startet, nutzt seine Arbeitsanzeige die Hydor-Ladeanimation (ein Strom hellen Wassers, der durch sein Ω fließt) statt eines rotierenden Agent-Symbols. Ladezeichen sitzen vertikal zentriert neben ihrem Text.

### Was der Statuspunkt bedeutet

Der Statuspunkt zeigt, wie es einer Sitzung geht:

| Punkt | Bedeutung |
| --- | --- |
| Blau, pulsierend | Arbeitet: Ein Zug läuft, oder Hintergrundaufgaben oder Jobs, die sie gestartet hat, laufen |
| Gelb | Braucht dich: Eine Genehmigung, eine Frage oder ein Formular wartet |
| Bernstein, pulsierend | Arbeitet, aber ein Befehl hängt möglicherweise (er ist still geworden oder schlägt immer wieder fehl) |
| Grün | Bereit: Der Agent läuft und wartet auf deine nächste Nachricht |
| Grau | In VS Code oder einem Terminal geöffnet und dort im Leerlauf |
| Kein Punkt | Gestoppt: Der Agent läuft nicht; deine nächste Nachricht startet ihn wieder |

```mermaid
flowchart LR
  A[Du sendest eine Nachricht] --> B[Arbeitet]
  B -- eine Genehmigung, Frage oder ein Formular --> C[Braucht dich]
  C -- du antwortest --> B
  B -- der Zug endet --> D[Bereit]
  D -- du sendest eine Nachricht --> B
  D -- der Agent stoppt --> E[Gestoppt]
  E -- deine nächste Nachricht --> B
```

Der Browser-Tab zeigt, wie viele Sitzungen auf dich warten, etwa „(2) Hydor“.

### Subagents in der Liste

Subagents sind die Sitzungen, die ein Agent für Teile seiner Aufgabe gestartet hat (Hydor-Subagents), und die, die sein Programm innerhalb der Sitzung ausgeführt hat (die eigenen von Claude Code und Codex).

- Sie stehen eingeklappt unter ihrer Sitzung, solange sie arbeiten oder auf dich warten, mit einer Zeile wie „3 Subagents · 1 braucht dich“; klick darauf, um sie zu sehen.
- Sobald einer fertig ist, verschwindet er aus der Seitenleiste, es sei denn, du hast ihn geöffnet: Er steht weiterhin in der Subagent-Karte in der Unterhaltung und in der Zeile über dem Nachrichtenfeld. Siehe [Subagents](/guide/sessions#subagents).
- Wenn du eine Sitzung archivierst, löschst oder in ein anderes Projekt verschiebst, werden ihre Hydor-Subagent-Sitzungen mitgenommen (siehe [Umbenennen, anheften, zurückstellen, abschließen, archivieren oder löschen](/guide/sessions#rename-pin-snooze-settle-archive-or-delete)).

### Das Menü einer Sitzung

Jede Sitzung hat in der Liste ein Menü: Zeig auf ihre Zeile und klick am Ende auf **⋯**, oder klick mit der rechten Maustaste auf die Zeile (auf dem Handy tippe auf ihr **⋯**). Es enthält:

- **Auswählen** (siehe [Mehrere Sitzungen auswählen](#select-several-sessions)), **Umbenennen** und **Ordner umbenennen** (für eine Sitzung ohne Projekt).
- **Anheften** (oder **Lösen**).
- **In Ordner verschieben** (siehe [Sitzungen in Ordner sortieren](#sort-sessions-into-folders)) und **In Projekt verschieben** (sobald du Projekte hast; siehe [Eine Sitzung in ein anderes Projekt verschieben](#move-a-session-to-another-project)).
- **Zurückstellen**, **Abschließen**, **Archivieren** und **Löschen**.

**Löschen** fragt vorher nach und sagt, wie viele Subagent-Sitzungen der Sitzung mit ihr gelöscht werden („Ihre 3 Subagent-Sitzungen werden mit ihr gelöscht.“). Doppelklick auf einen Titel oder F2 auf einer ausgewählten Zeile benennt sie um. Alles davon wird in [Umbenennen, anheften, zurückstellen, abschließen, archivieren oder löschen](/guide/sessions#rename-pin-snooze-settle-archive-or-delete) erklärt.

### Eine Sitzung in ein anderes Projekt verschieben

Eine Sitzung gehört zu dem Projekt, in dem sie arbeitet, aber du kannst sie in ein anderes legen, ohne zu ändern, wo sie arbeitet.

1. Öffne ihr Menü (**⋯** oder Rechtsklick) → **In Projekt verschieben**.
2. Wähle das Projekt: Deine Projekte sind aufgelistet, das eigene der Sitzung ist abgehakt (ab acht erscheint ein Suchfeld), und **Kein Projekt** nimmt sie aus ihrem Projekt heraus. Eine Zeile darunter sagt: „Sie arbeitet weiter in ihrem Ordner: Nur ihr Projekt ändert sich.“

Oder zieh die Zeile in der Liste auf die Überschrift eines Projekts; die Überschrift wird hervorgehoben, während die Zeile darüber ist (auf dem Handy halte die Zeile einen Moment gedrückt, um sie erst aufzunehmen).

Nur das Projekt ändert sich:

- Ab ihrer nächsten Nachricht bekommt die Sitzung die Richtlinien, das Memory und die Dokumente des neuen Projekts und arbeitet weiter in dem Ordner, in dem sie war.
- Sie verlässt den Ordner der Seitenleiste, in dem sie war (ein Ordner gehört zu seinem Projekt), und ihre Hydor-Subagent-Sitzungen ziehen mit um.
- Eine Meldung sagt, wohin sie gegangen ist, mit **Rückgängig machen**.

Siehe [Projekte und Wissen](/guide/projects#move-a-session-to-another-project).

### Mehrere Sitzungen auswählen

Wenn du etwas mit vielen Sitzungen auf einmal tun möchtest, wähle sie zuerst aus:

- **Strg+Klick** (⌘+Klick auf dem Mac) auf eine Zeile wählt sie aus, ohne sie zu öffnen; klickst du mit Strg oder ⌘ noch einmal darauf, wird sie wieder abgewählt.
- **Umschalt+Klick** wählt jede Zeile von der zuletzt ausgewählten (oder der geöffneten Sitzung) bis zu dieser aus; **Strg+Umschalt+Klick** (⌘+Umschalt+Klick) fügt diesen Bereich zu dem hinzu, was schon ausgewählt ist.
- Zeige auf das Symbol einer Zeile, dann wird es zu einem Kontrollkästchen: Klicke darauf, um nur diese Zeile auszuwählen. Solange irgendeine Zeile ausgewählt ist, zeigt jede Zeile ihr Kontrollkästchen.
- Ein einfacher Klick auf eine Zeile hebt die Auswahl auf und öffnet die Zeile. **Esc** hebt sie ebenfalls auf, und die **Leertaste** wählt auf einer fokussierten Zeile aus oder ab.
- Öffne auf dem Smartphone das **⋯** einer Zeile → **Auswählen** und tippe dann auf Zeilen, um sie hinzuzufügen oder abzuwählen. Das Zeilenmenü hat **Auswählen** auch auf dem Computer.

Sitzungen, die noch starten, und die Subagent-Zeilen unter einer Sitzung können nicht ausgewählt werden.

Solange welche ausgewählt sind, ersetzt eine Leiste **Neue Sitzung** und die Filter-Chips: „3 Sitzungen ausgewählt“ mit **Auswahl aufheben** (dem ✕) und einer Schaltfläche für jede Aktion.

![Zwei ausgewählte Sitzungen: die Leiste mit „Auswahl aufheben“ und den Schaltflächen „Archivieren“, „Zurückstellen“, „In Ordner verschieben“, „In Projekt verschieben“, „Abschließen“ und „Löschen“](images/start-select.webp)

- **Archivieren**: archiviert sie samt ihren Hydor-Subagent-Sitzungen.
- **Zurückstellen**: die Zeiten des Menüs oder ein eigenes **Datum und Uhrzeit auswählen**.
- **In Ordner verschieben**: die Ordner ihres Projekts, wenn alle in einem Projekt sind oder alle in keinem, mit einem Häkchen, wenn alle in diesem Ordner sind.
  - **Aus ihren Ordnern nehmen** nimmt sie heraus.
  - **Neuer Ordner …** legt einen Ordner an und verschiebt sie alle hinein.
  - Wenn sie in verschiedenen Projekten sind, steht stattdessen ein Hinweis: Ein Ordner nimmt nur Sitzungen seines eigenen Projekts auf.
- **In Projekt verschieben**: wie bei einer einzelnen Sitzung; ihre Hydor-Subagent-Sitzungen werden mitverschoben.
- **Abschließen**: für die, die erledigt sind.
- **Löschen**: fragt vorher nach („3 Sitzungen löschen?“), nennt, wie viele ihrer Subagent-Sitzungen mitgelöscht werden, und weist darauf hin, dass sich das nicht rückgängig machen lässt.

Nach einer Aktion sagt eine Meldung, was getan wurde, auch mit den Subagent-Sitzungen, die mitgegangen sind, und hat **Rückgängig machen** für Archivieren, Zurückstellen und die Verschiebungen. Eine Sitzung, bei der eine Aktion nicht möglich war, wird mit dem Grund genannt: in der Meldung, wenn es eine oder zwei sind, sonst in einem Fenster, **Unverändert gelassen**. Eine Sitzung, die gerade arbeitet, kann zum Beispiel nicht abgeschlossen werden, und ein Ordner nimmt nur Sitzungen seines eigenen Projekts auf.

### Sitzungen in Ordnern sortieren

Ordner gehören dir, damit du Sitzungen so sortieren kannst, wie du sie dir denkst: „Reisen“, „Steuern“, „Zum Lesen“. Es gibt sie nur in der Seitenleiste: Auf deinem Computer ändert sich nichts, und jedes Gerät zeigt dieselben. Nicht zu verwechseln mit den Ordnern, in denen deine Sitzungen auf dem Computer arbeiten; diese bekommen unter **Projekte** eine eigene Gruppe.

Ein Ordner ist von einer von zwei Arten:

- **Außerhalb eines Projekts**: Er erscheint im Bereich **Ordner** über **Projekte** und nimmt Sitzungen auf, die in keinem Projekt sind.
- **In einem Projekt**: Er erscheint unter der Überschrift dieses Projekts, vor den anderen Sitzungen des Projekts, und nimmt Sitzungen dieses Projekts auf.

So legst du einen an:

- Klicke auf das **+** an der Überschrift **Ordner** oder auf das **+** an der Überschrift **Projekte** → **Neuer Ordner …**. Diese legen einen Ordner außerhalb eines Projekts an.
- Für einen Ordner in einem Projekt öffne in der Seitenleiste das **⋯**-Menü des Projekts → **Neuer Ordner**.
- Öffne das Menü einer Sitzung (⋯ oder Rechtsklick) → **In Ordner verschieben** → **Neuer Ordner …**: Der Ordner wird angelegt und die Sitzung kommt hinein (die Schaltfläche heißt **Erstellen und verschieben**). Unter einem Projekt wird er in diesem Projekt angelegt.
- Das Menü der Filter-Schaltfläche (**Sitzungen filtern und gruppieren**) hat ebenfalls **Neuer Ordner …**, solange die Liste gruppiert ist.

Gib ihm einen Namen (bis zu 60 Zeichen; zwei Ordner am selben Ort dürfen nicht denselben Namen haben) und drücke **Erstellen**.

So legst du eine Sitzung in einen Ordner:

- Öffne ihr Menü → **In Ordner verschieben** und wähle den Ordner; der Ordner, in dem die Sitzung ist, hat ein Häkchen, und **Aus dem Ordner nehmen** nimmt sie heraus.
- Oder ziehe die Sitzung auf die Überschrift des Ordners (halte sie auf dem Smartphone einen Moment gedrückt, um sie aufzunehmen). Das funktioniert auch aus **Aktiv** und **Angepinnt**, sodass eine Sitzung, die gerade arbeitet, sofort in einen Ordner gelegt werden kann.
- Wie du mehrere auf einmal in einen Ordner legst, steht unter [Mehrere Sitzungen auswählen](#select-several-sessions).
- Eine Sitzung ist höchstens in einem Ordner, und eine Sitzung in einem Projekt kann nur in die Ordner dieses Projekts.

Ordner in der Liste:

- Die Überschrift eines Ordners klappt ihn zu, wie jede andere Überschrift; Ordner starten zugeklappt und zeigen, wie viele Sitzungen sie enthalten. Ordner sind nach Namen sortiert.
- Doppelklicke auf den Namen oder öffne sein **⋯** → **Umbenennen**, um einen Ordner umzubenennen.
- **⋯** → **Ordner löschen** löscht ihn: Seine Sitzungen werden nicht gelöscht, sie bleiben in der Liste, wo sie waren (es wird vorher gefragt, wenn der Ordner welche enthält). Wenn du ein Projekt löschst, werden seine Ordner auf dieselbe Weise entfernt; seine Sitzungen bleiben.

Um eine Sitzung in einem Ordner zu starten, klicke auf den Stift am Ende seiner Überschrift (**Neue Sitzung in** und der Name des Ordners) oder öffne sein **⋯**-Menü, das mit **Neue Sitzung** beginnt.

- Die Startseite öffnet sich im Projekt des Ordners (bei einem Ordner außerhalb eines Projekts an einem Ort außerhalb eines Projekts) mit einem Chip „In Ordner“ und seinem Namen: Die Sitzung startet in diesem Ordner, und das × des Chips lässt ihn weg.
- Wenn du auf der Startseite den Ort eines anderen Projekts wählst, kann der Ordner nicht gelten, und der Chip verschwindet.

Eine Sitzung, die gerade arbeitet, erscheint neben ihrem Ordner weiterhin unter **Aktiv**, und eine angeheftete unter **Angepinnt**, solange sie angeheftet ist (siehe [Die Sitzungsliste](#the-session-list)). Ordner werden nur angezeigt, solange **Nach Ordner oder Projekt gruppieren** im Menü der Filter-Schaltfläche eingeschaltet ist.

### Die Startseite

**Neue Sitzung** öffnet direkt das Nachrichtenfeld.

![Die Startseite mit Modell, Ordner und Optionen im Nachrichtenfeld und den letzten Sitzungen darunter](images/start-page.webp)

Die letzten Sitzungen zeigen die übergeordneten Unterhaltungen. Öffne eine davon, um ihre nachverfolgten Unteraufgaben zu erreichen. Interne Helfer bleiben in der übergeordneten Unterhaltung und in der Arbeitsübersicht.

Im Nachrichtenfeld findest du auch die Einstellungen.

- Unter **Optionen → Ausführungsumgebung** wählst du das Programm (Claude Code, Codex, Custom oder einen anderen Agent, den du hinzugefügt hast) und wo es läuft, etwa in der Cloud. Auf dem Desktop steht eine Verknüpfung zu dieser Auswahl direkt vor **Modell**.
- **Modell**: das Modell dieses Agents.
- Unter **Ordner** wählst du ein Projekt, einen vorhandenen Ordner oder einen neuen Ordner für die Aufgabe.
- Unter **Optionen → Agent** wählst du, als wer die Sitzung arbeitet (Allgemein, Forscher, Schriftsteller, Programmierer, Nachhilfelehrer, Planer, Analyst, App builder oder einer deiner eigenen; siehe [Agenten](/guide/agents)).
- Unter **Optionen** stellst du auch **Aufwand**, **Berechtigungen**, Memory, ein Ausgabenlimit und mehr ein. Der Chip nennt die Einstellungen, die du geändert hast.

Wenn das Kontingent im Tarif eines Agents aufgebraucht ist, sagt dir ein Banner über dem Feld, wann es zurückgesetzt wird.

Unter **Letzte Sitzungen** stehen auf Computern und Smartphones bis zu drei Sitzungen unter dem Nachrichtenfeld, aktive zuerst. Wenn seit deinem letzten Besuch etwas passiert ist, erscheint **Während du weg warst** in derselben Kopfzeile (siehe [Während du weg warst](#while-you-were-away)).

- **Heute** fasst unter den letzten Sitzungen den Tag in einer Zeile zusammen, etwa „Heute · 7 Sitzungen · 12 Dateiänderungen · 0,84 $“. Teile mit dem Wert null entfallen.
  - Das Geld ist das, was die Tokens des Tages zu API-Preisen kosten würden, dieselbe Schätzung wie **API-Kosten (geschätzt)** auf der Seite „Aktivität“: Mit einem Tarif (Claude Code, Codex) zahlst du stattdessen die Gebühr deines Tarifs.
  - Zeige auf die Zeile, um die geänderten Zeilen, die Tokens und die Prompts zu sehen; klicke darauf, um die Seite „Aktivität“ zu öffnen.

Solange das Feld leer ist, findest du unter **Ideen für den Einstieg** drei Beispielanfragen, zwei deiner Apps und eine Automatisierung.

- Klicke auf ein Beispiel, um es ins Feld zu setzen. Ändere es nach Belieben und sende es dann ab: Es wird nichts gesendet, bevor du es tust. Wo „…“ steht, kommen deine eigenen Worte hin. Die Beispiele wechseln jeden Tag, und in einem Ordner mit Code drehen sie sich um Code.
- Klicke auf eine App, um ihr Formular zu öffnen: die zwei Apps, die du am häufigsten ausführst, oder **Bericht der tiefgehenden Recherche** und **Reiseplaner**, bis du welche ausgeführt hast (siehe [Apps](/guide/apps)).
- Klicke auf die Automatisierung („Jeden Montag um 8:00 schick mir …“), um sie ins Feld zu setzen: Vervollständige und sende sie, dann richtet der Agent sie als [Geplante Aufgabe](/guide/tasks) ein.

Wenn es letzte Sitzungen gibt, sind die **Ideen für den Einstieg** zunächst eingeklappt. Sonst sind sie aufgeklappt. Die Ideen klappen weg, sobald du tippst. **Ausblenden** räumt sie dauerhaft weg, auf jedem Gerät; schalte [Ideen für den Einstieg](/settings?s=general&find=Starter%20ideas) unter Einstellungen → App → Allgemein ein, um sie zurückzuholen. Auf dem Smartphone sind sie eine Reihe, die du seitwärts scrollst.

Oben rechts öffnet **Entdecken** ein Magazin, das für dich gemacht ist: Artikel und aktuelle Nachrichten zu dem, woran du arbeitest und was dir wichtig ist, ausgewählt anhand deines Profils und deiner letzten Sitzungen (siehe [Entdecken](/guide/apps#explore)). Ein Punkt daran bedeutet, dass eine neue Ausgabe bereitliegt, die du noch nicht geöffnet hast.

Die Startseite merkt sich ihre Auswahl für jedes Projekt, jeden Ordner und **Neuer Aufgabenordner** getrennt, sodass ein Projekt mit eigenem Programm, Modell und Agent starten kann (siehe [Was sich die Startseite merkt](/guide/sessions#what-the-start-page-remembers)). Alles auf der Startseite wird unter [Eine Sitzung starten](/guide/sessions#start-a-session) erklärt.

### Während du weg warst

**Während du weg warst** fasst in einer Zeile zusammen, was seit deinem letzten Besuch passiert ist, etwa „1 braucht dich · 1 fehlgeschlagen · 3 fertig“. Zahlen mit dem Wert null entfallen.

![Während du weg warst, geöffnet auf das, was fehlgeschlagen ist: Jede Zeile zeigt den Anfang ihrer letzten Antwort oder was schiefging, wie sie endete und wann](images/start-away.webp)

So öffnest du es:

- Klicke auf die Zeile, um sie zu öffnen, oder auf einen ihrer Teile: **braucht dich**, **fehlgeschlagen** oder **erledigt** öffnet sie nur mit diesen (**Alle anzeigen** bringt den Rest zurück).
- Wenn die Zeile deine nächste Aufgabe nennt, klicke auf ihren Namen, um sie zu öffnen.
- Tippe auf dem Smartphone auf die Übersicht, um sie zu öffnen. Dort siehst du, bis wann sie zurückreicht.

Geöffnet zeigt es bis zu sechs Zeilen, die wichtigsten zuerst (**… weitere anzeigen** listet den Rest auf):

- **Braucht dich**: Genehmigungen, Fragen, Formulare, im Postausgang zurückgehaltene Aufrufe und alles andere, was auf dich wartet, wie im [Posteingang](/guide/inbox). Eine Genehmigung, eine Frage, ein Formular oder ein zurückgehaltener Aufruf hat **Hier antworten**, was die eigene Karte des Posteingangs unter der Zeile öffnet; klicke auf eine andere Zeile, um dorthin zu gehen, wo sie wartet.
- **Fertig** und **Fehlgeschlagen**: Sitzungen, die seit deinem letzten Besuch beendet wurden und die du seitdem nicht geöffnet hast, jeweils mit dem Anfang ihrer letzten Antwort (oder dem, was schiefging) und den Dateien, die sie erstellt hat.
  - Klicke auf eine Datei, um sie in Dateien zu öffnen, oder auf die Zeile, um die Sitzung zu öffnen.
  - Eine Sitzung, deren Durchgang endete, während Subagents, Hintergrundaufgaben oder von ihr gestartete Jobs noch laufen, ist noch nicht fertig: Sie erscheint hier, sobald diese enden.
- **Von selbst gelaufen**: Läufe deiner [Geplanten Aufgaben](/guide/tasks), der Zeitpläne deiner Agents und deiner Apps (gestartet von der Seite „Apps“, über einen Link, die API oder eine Chat-App), jeweils mit dem Ergebnis (**Fertig**, **Fehlgeschlagen** oder **Nichts Neues**) und den Kosten. Klicke auf einen, um die Sitzung zu öffnen, in der er lief, oder den Lauf der App.
- **Als Nächstes heute**: die Geplanten Aufgaben, die später am Tag fällig sind, unter den Zeilen.

Es bleibt eingeklappt, bis du es öffnest, auch wenn etwas dich braucht. Ob geöffnet oder eingeklappt: Es bleibt auf diesem Gerät so, wie du es verlassen hast. **Alle als gesehen markieren** räumt es auf: Was darin steht, gilt als gesehen und die Sitzungen darin als geöffnet, auf jedem Gerät (auch ihre Punkte in der Seitenleiste verschwinden). Was danach passiert, erscheint wieder. Läufe, die nichts Neues fanden, und was als Nächstes läuft, lassen es nie von selbst erscheinen.

Was als dein letzter Besuch zählt:

- Es ist das Ende des letzten Mals, dass die App länger als eine Minute geöffnet, im Vordergrund und in Benutzung war, auf einem beliebigen deiner Geräte: Ein Besuch auf dem Smartphone zählt auch auf dem Computer.
- Die Seite neu zu laden oder ein Blick von weniger als einer Minute verschiebt es nicht, und ein Fenster, das offen bleibt, während du nicht am Computer bist, zählt nicht.
- Eine Sitzung zu öffnen markiert sie wie bisher als gesehen.
- Bis zu deinem ersten Besuch blickt es einen Tag zurück.
- Die Startseite eines anderen Computers (Einstellungen → Computer) zeigt dessen Zeile; einer mit einer älteren Version von Hydor zeigt keine.

In einem Terminal listet `hydor away` dasselbe auf, und `hydor away seen` räumt es auf (siehe [Hydor in einem Terminal](/guide/terminal)).

## Erste Sitzung starten

Die folgenden Schritte führen dich von der Anmeldung bis zu deiner ersten Nachricht. Nur beim Ordner musst du dich entscheiden: Er legt fest, wo der Agent arbeitet.

![Das Ordner-Menü auf der Startseite: deine Projekte, die zuletzt verwendeten Ordner und Neuer Aufgabenordner](images/start-folder.webp)

1. Stelle sicher, dass der Agent arbeiten kann. Der Willkommensrundgang erledigt das beim ersten Mal mit dir. Siehe [Agenten, Konten und Modelle](/guide/agents-models).
   - Claude Code, Codex, Grok Build und Antigravity CLI funktionieren, sobald du bei ihnen angemeldet bist: Öffne [Einstellungen → Agenten → Konten](/settings?s=accounts&find=Accounts), suche die Gruppe **Konten**, klicke neben dem Agenten auf **Anmelden** und folge den Schritten (du öffnest einen Link, genehmigst und fügst einen Code ein oder gibst ihn ein).
   - Custom braucht ein Modell: Füge eines unter [Einstellungen → Agenten → Modelle](/settings?s=models) hinzu.
2. Klicke oben in der Seitenleiste auf **Neue Sitzung**. Die App öffnet sich auch auf der Startseite.
3. Öffne im Nachrichtenfeld **Optionen → Ausführungsumgebung** und wähle das Programm. Unter **Modell** im Nachrichtenfeld wählst du sein Modell. Das als Standard markierte Modell eignet sich für den Anfang.
4. Klicke auf **Ordner** und wähle, wo der Agent arbeitet:
   - ein Projekt unter **Projekte**, um im Ordner dieses Projekts mit seinen Dokumenten und Richtlinien zu arbeiten;
   - einen der zuletzt verwendeten Ordner unter **Ordner** oder einen anderen: Mit **Durchsuchen** blätterst du durch deine Ordner, oder du gibst den Namen oder Pfad eines Ordners in **Projekt oder Ordner suchen oder Pfad eingeben** ein;
   - **Neuer Aufgabenordner** für einen frischen Ordner, der nach deiner Aufgabe benannt wird (in `~/Hydor`, sofern du das nicht unter [Einstellungen → Funktionen → Deine Agenten](/settings?s=assistants&find=Task%20folders) änderst).

   Die meisten Agenten starten in einem neuen Aufgabenordner, wenn du keinen Ordner wählst; der Programmierer arbeitet in dem Ordner, den du wählst.
5. Schreibe in das Nachrichtenfeld, was erledigt werden soll: Beschreibe eine Aufgabe oder stelle eine Frage.
   - Öffne das Menü **+**, um Dateien oder, wo möglich, einen Screenshot anzuhängen. Auf Smartphones ohne Aufnahmefunktion öffnet **Dateien anhängen** direkt die Dateiauswahl. Du kannst Dateien auch auf das Nachrichtenfeld ziehen.
   - Dateien, die schon auf diesem Computer liegen, übernimmst du von der Seite Dateien: **Sitzung damit starten** im Menü einer Datei (siehe [Sitzung mit Dateien starten](/guide/files-git#start-a-session-with-files)).
6. Drücke die Eingabetaste oder klicke auf **Starten**. Tippe auf dem Smartphone auf den runden Pfeil.

Die Sitzung öffnet sich. Du siehst die Schritte des Agenten beim Arbeiten in einfachen Worten und am Ende seine Antwort. Will er einen Befehl ausführen oder eine Datei ändern, was seine Berechtigungen nicht von sich aus erlauben, fragt dich eine Karte, ob du **Erlauben** oder **Ablehnen** willst. Schreibe in das Nachrichtenfeld unten, um die Unterhaltung fortzusetzen. Deine Auswahl auf der Startseite bleibt für die nächste Sitzung erhalten, auf jedem Gerät.

Weiter: [Sitzungen](/guide/sessions) erklärt alles, was du in einer Sitzung tun kannst.

## Alles mit Strg+K durchsuchen

Das Suchfeld findet beim Tippen alles in der App, ähnlich wie Spotlight auf dem Mac. Öffne es auf jeder Seite mit Strg+K (⌘K auf dem Mac), außer während du in einem Code-Editor oder einem Terminal tippst. Am Computer kannst du mit einem Administratorkonto auch rechts in der Werkzeugleiste der Seite auf **Hydor durchsuchen** klicken. Bei anderen Konten wählst du **Suchen** in der Leiste links. Auf dem Smartphone tippst du unten in der Schublade bei den Werkzeugen auf **Suchen**. Mit derselben Tastenkombination oder mit Esc schließt du das Suchfeld wieder.

![Das Suchfeld mit der Eingabe „tram“: links Gruppen von Ergebnissen, rechts eine Vorschau des ausgewählten Bildes](images/start-search.webp)

### Was es findet

- **Gehe zu**: die Seiten von Hydor, etwa Neue Sitzung, Posteingang, Dateien, Suche in Dateien, Git, Experimente, Jobs, Terminal, Apps, Neue App, Projekte, Gemeinsames Wissen, Veröffentlicht, Vorschau, Nutzung und Limits, Modell-Arena, Aktivität, System und Einstellungen.
- **Aktionen**: Rundgang starten, Was Hydor kann, Freihändig sprechen, Versionshinweise, Zwischen Hell und Dunkel wechseln, Seitenleiste ein- oder ausblenden, Sitzungen nach Ordner oder Projekt gruppieren, Terminalbereich ein- oder ausblenden.
- **Einstellungen**: jeder Bereich der Einstellungen und die Optionen darin. Wenn du einen öffnest, öffnet sich sein Bereich und die Option wird hervorgehoben.
- **Designs**: die eingebauten Designs und deine eigenen. Wenn du eines öffnest, wird es aktiviert.
- **Sitzungen**: nach Titel, Ordner, Branch, erster Nachricht und dem Agenten, als der sie gestartet wurden (Allgemein bleibt außen vor, da es die meisten Sitzungen sind), auch archivierte, mit **Archiviert** markiert und nach den anderen aufgeführt. Wenn du eine öffnest, öffnet sich die Sitzung. In ihrer Vorschau steht ihr **Agent**.
- **In Nachrichten**: Nachrichten, die die eingegebenen Worte enthalten. Wenn du eine öffnest, öffnet sich ihre Sitzung an diesen Worten, mit bereitstehender Suchleiste.
- **Memory**: deine Memory-Notizen. Wenn du eine öffnest, öffnet sich Einstellungen → Memory an dieser Notiz.
- **Projekte**: deine Projekte, nach Name und Beschreibung. Wenn du eines öffnest, öffnen sich die Details des Projekts: im Bereich **Projekte** seine eigene Seite, anderswo ein Fenster über der aktuellen Seite.
- **Apps**, **Geplante Aufgaben**, **Agenten**, **Skills**, **Seiten**, **Bilder, Videos und Audio** und **Verbindungen**: deine eigenen und die vorgefertigten. Jedes öffnet sich dort, wo es liegt.
- **Dateien**: bis zu fünf Dateien mit passendem Namen, in dem Ordner, den die Seite Dateien zeigt (oder im Standardordner der App).
- **Verlauf**, **Lesezeichen**, **Downloads** und **KI-Unterhaltungen**: in der Desktop-App die Seiten, die du in deinem eigenen [Browser](/guide/web#your-own-browser) besucht hast, deine Lesezeichen, die Dateien, die er heruntergeladen hat, und die Unterhaltungen, die er von [KI-Chat-Seiten](/guide/web#ai-chat-sites) aufbewahrt.
  - Sie werden nach ihren Worten gefunden und, wenn die [Bedeutungssuche](/settings?s=memory&find=Search%20by%20meaning) aktiv ist, nach ihrem Inhalt, auch wenn die Worte abweichen.
  - Eine Seite öffnet sich in einem neuen Tab der Seite **Browser**; ein Download zeigt die Datei in ihrem Ordner; eine Unterhaltung wird neben der Seite angezeigt.
  - Sie bleiben auf diesem Computer, das Feld merkt sich nicht, was du zum Finden eingetippt hast, und Agenten bekommen nie deinen Verlauf, deine Lesezeichen oder Downloads (die KI-Unterhaltungen, die du aufbewahrst, können sie durchsuchen).

### Wähle, wo gesucht wird

**Suchen in** am Ende des Felds legt fest, wo das Feld sucht: **Überall**, bis du Orte auswählst. Klicke darauf für die Liste: **Sitzungen**, **Nachrichten** (die in Sitzungen gesagten Worte), **Projekte**, **Behaltene Dateien** (die Seiten, Bilder, Videos und Töne, die Agenten erstellt haben und die du behalten hast), **Apps**, **Dateien**, **Memory**, **Geplante Aufgaben**, **Agenten**, **Skills**, **Verbindungen**, **Einstellungen** (mit den Designs), **Navigation und Aktionen** (die eigenen Seiten und Aktionen der App), **Anleitung** und, nur in der Desktop-App, **Browser** (dein Verlauf, deine Lesezeichen, Downloads und KI-Unterhaltungen).

![Die Liste Suchen in: Überall, dann jeder Ort, in dem das Feld suchen kann, mit den Orten zum Anhaken](images/start-search-in.webp)

- Hake einen oder mehrere an, und das Feld sucht nur dort. Die Schaltfläche nennt sie („Sitzungen, Behaltene Dateien“ oder „3 Orte“) in der Akzentfarbe. Klicke einen Ort erneut an, um ihn zu entfernen, oder **Überall**, um wieder überall zu suchen.
- Ohne Eingabe listet es auf, was die gewählten Orte enthalten, die am häufigsten genutzten zuerst: deine letzten Sitzungen, Projekte und Seiten, die Bereiche der Einstellungen, die Themen der Anleitung. Nachrichten, Memory-Notizen und Dateien warten auf deine Worte.
- Deine Auswahl bleibt auf jedem Gerät erhalten, bis du sie änderst. Wenn nichts gefunden wird, sucht **Überall suchen** unter der Meldung wieder an allen Orten.
- Auf dem Smartphone ist **Suchen in** das Filtersymbol neben **Abbrechen** (es nennt die Orte, sobald du welche auswählst), und seine Liste öffnet sich am unteren Bildschirmrand.

### Wie die Ergebnisse angezeigt werden

- Die **Beste Übereinstimmung** steht zuerst. Danach hat jede Art eine eigene Gruppe mit bis zu vier Zeilen; „3 weitere in Sitzungen“ zeigt den Rest.
- Bilder, Videos, Töne, behaltene Seiten und Dateien erscheinen mit Vorschaubild und Details: was es jeweils ist (ein Bild, ein Video, ein Dokument, Folien, eine Tabelle, ein PNG-Bild …), Größe oder Länge, wo es liegt (etwas Behaltenes steht als „Dateien › Name des Projekts“ in den Dateien des Projekts) und wann es zuletzt geändert wurde. Danach folgt die Beschreibung einer Seite.
- Auf einem breiten Bildschirm sagt eine Vorschau neben der Liste mehr über das aktuelle Ergebnis und wohin das Öffnen führt. Ein Bild oder eine Seite wird dort größer gezeigt (zum Öffnen anklicken), und ein Video oder ein Ton wird direkt dort abgespielt.
- Auf dem Smartphone füllen die Ergebnisse den Bildschirm, ohne Vorschau: Jede Zeile sagt genug, um die Ergebnisse zu unterscheiden, und ist groß genug zum Antippen.
- ↑ und ↓ bewegen die Auswahl, die Eingabetaste öffnet. Esc löscht die Eingabe, ein zweites Esc schließt das Feld (bei geöffneter Liste **Suchen in** schließt Esc zuerst die Liste).
- Ohne Eingabe listet es **Letzte Sitzungen** und **Vorschläge**: die Orte, die du am meisten nutzt (ein paar nützliche, bis es dich kennt). Wenn du unter **Suchen in** Orte gewählt hast, listet es stattdessen auf, was sie enthalten.
- Die unterste Zeile zeigt **Worte** oder **Wörter und Bedeutung**. Mit aktiver [Bedeutungssuche](/settings?s=memory&find=Search%20by%20meaning) (sie ist aktiv, sofern du sie nicht unter Einstellungen → Funktionen → Memory ausschaltest) passen Ergebnisse auch zu dem, was du mit anderen Worten und in anderen Sprachen meinst.

### Es lernt, was du nutzt

- Was du auswählst, zusammen mit dem, was du eingetippt hast. Gib dieselben Worte noch einmal ein, und dieses Ergebnis steht sofort ganz oben.
- Die Orte, die du besuchst, egal wie du dorthin gekommen bist: Seiten, Bereiche der Einstellungen, Sitzungen, Apps, Dateien. Unter den passenden Ergebnissen kommen die, die du nutzt, weiter nach oben, umso mehr, je besser sie zu deiner Eingabe passen, und mit der Zeit weniger.
- Die App merkt sich das für dich, sodass dein Smartphone und dein Computer gemeinsam lernen.

## Die App auf dem Smartphone nutzen

Damit du die App von deinem Smartphone aus erreichst, braucht sie eine HTTPS-Adresse. [Einstellungen → App → Auf dem Smartphone nutzen](/settings?s=phone) richtet sie mit wenigen Klicks ein, privat mit Tailscale: Nur deine eigenen Geräte erreichen sie, und ein QR-Code öffnet sie auf dem Smartphone. Ein Cloudflare-Tunnel oder dein eigener Proxy funktioniert ebenfalls. Siehe [Smartphones, andere Computer und Teilen](/guide/devices).

![Die App auf einem Smartphone: die Seitenleiste als Schublade, oben die Sitzungen, unten die Werkzeuge in einem Raster](images/start-phone.webp)

### Zum Home-Bildschirm hinzufügen

Die App wird wie eine App installiert und öffnet sich im Vollbild:

- **iPhone oder iPad**: Öffne sie in Safari, dann Teilen → **Zum Home-Bildschirm hinzufügen**.
- **Android**: Öffne sie in Chrome, dann ⋮ → **Zum Home-Bildschirm hinzufügen** (oder **App installieren**).

Wenn sie unter Android oder mit Chrome oder Edge auf einem Computer installiert ist, erscheint Hydor auch im Teilen-Menü: Teile ein Foto, eine Datei oder einen Link aus einer anderen App damit, und die Startseite öffnet sich damit im Nachrichtenfeld. Siehe [Aus anderen Apps mit Hydor teilen](/guide/devices#share-to-hydor-from-other-apps).

Auf einem iPhone oder iPad funktionieren Benachrichtigungen nur in der App, die zum Home-Bildschirm hinzugefügt wurde: Öffne sie von dort und aktiviere dann [Dieses Gerät benachrichtigen](/settings?s=notifications&find=Notify%20this%20device) unter Einstellungen → App → Benachrichtigungen. Siehe [Posteingang und Benachrichtigungen](/guide/inbox).

### Die Seitenleiste ist eine Schublade

- Die Schaltfläche **Menü** oben links auf jeder Seite öffnet sie. Sie füllt den Bildschirm.
- Die Werkzeuge, darunter **Projekte**, liegen in einem Raster am unteren Rand der Schublade.
- Wenn du eine Sitzung oder ein Werkzeug antippst, gelangst du dorthin und die Schublade schließt sich. **Menü schließen** (das ×) schließt sie ebenfalls.
- Halte eine Sitzung einen Moment gedrückt, um sie aufzunehmen, und ziehe sie dann: um aktive oder angeheftete Sitzungen neu zu ordnen, um eine anzuheften oder auf die Überschrift eines Ordners oder Projekts, um sie dort einzusortieren.
- Halte ein Werkzeug unten einen Moment gedrückt, um es aufzunehmen, und ziehe es dann an eine andere Stelle zwischen den anderen.
- Die **⋯** am Ende jeder Zeile öffnen das Menü der Sitzung: **Auswählen**, **Umbenennen**, **Ordner umbenennen**, **Anheften**, **In Ordner verschieben**, **In Projekt verschieben**, **Zurückstellen**, **Abschließen**, **Archivieren** und **Löschen**, was vorher nachfragt.
- Um mehrere Sitzungen auszuwählen, öffne die **⋯** einer Zeile → **Auswählen**, tippe dann auf Zeilen, um sie hinzuzufügen oder zu entfernen; die Leiste mit **Archivieren**, **Zurückstellen**, den Verschiebungen, **Abschließen** und **Löschen** erscheint oben in der Schublade. Ein Tippen auf eine Zeile öffnet sie wieder, sobald keine mehr ausgewählt ist (siehe [Mehrere Sitzungen auswählen](#select-several-sessions)).

### Menüs öffnen sich als Sheets

Auf dem Smartphone öffnen sich **Modell**, **Ordner** und **Optionen** im Nachrichtenfeld als Menüs vom unteren Bildschirmrand. Eine Einstellung unter **Optionen** öffnet sich darüber. Die Suche im Ordnermenü wird erst aktiv, wenn du darauf tippst, damit die Tastatur die Liste nicht verdeckt.

### Tippen und Senden

- Tippe auf eine der letzten Sitzungen, um sie erneut zu öffnen, oder auf die Überschrift **Letzte Sitzungen**, um die Seitenleiste zu öffnen.
- Die Eingabetaste beginnt eine neue Zeile. Tippe auf den runden Pfeil, um eine Sitzung zu starten oder eine Nachricht zu senden (mit angeschlossener Tastatur sendet auch Strg+Eingabe oder ⌘Eingabe).
- In einer Sitzung zeigt das Nachrichtenfeld einen Chip mit dem Modell (und dem Aufwand und den Berechtigungen, wenn sie vom Üblichen abweichen). Er öffnet ein Sheet mit **Modell**, **Aufwand**, **Berechtigungen** und der Angabe, wie viel vom Platz der Unterhaltung belegt ist, mit **Verdichten**.
- Um einen Teil einer Antwort oder deiner eigenen Nachricht zu zitieren, markiere ihn: **Zitat** erscheint direkt unter der Markierung.
- **Details** öffnet sich über der Unterhaltung, nur wenn du es verlangst.
- Das Suchfeld füllt den Bildschirm; **Abbrechen** schließt es.
- Ohne Bildschirmaufnahme öffnet **Dateien anhängen** direkt die Dateiauswahl.

## Tastenkürzel

Auf einem Mac verwendest du ⌘ überall dort, wo in dieser Tabelle Ctrl steht, außer bei Ctrl+` und Ctrl+Space, die bleiben Ctrl.

| Tasten | Was sie bewirken | Wo |
| --- | --- | --- |
| Ctrl+K | Öffnet oder schließt das Suchfeld | Überall, außer beim Tippen in einem Code-Editor oder Terminal |
| Ctrl+B | Blendet die Navigationsspalte ein oder aus. Die Leiste bleibt sichtbar | Am Computer unter Sitzungen, Apps, Agenten, Hilfe, Einstellungen, Browser oder Zeitpläne, außer in einem Code-Editor |
| ← / → | Macht die linke Navigationsspalte auf allen Seiten schmaler oder breiter | Am Computer, wenn der rechte Rand der Spalte den Fokus hat |
| Ctrl+` | Zeigt oder verbirgt das Terminal-Panel am unteren Rand | Auf einem Computer |
| Ctrl+P | Schnellöffnen: springt anhand eines Teils des Namens zu einer Datei im Ordner, den die Seite „Dateien“ zeigt | Überall |
| Ctrl+Z | Macht Anheften, Lösen, Archivieren, Wiederherstellen aus dem Archiv oder Zurückstellen innerhalb von 8 Sekunden rückgängig | Außerhalb von Textfeldern |
| Enter | Startet die Sitzung oder sendet die Nachricht | Die Startseite und das Nachrichtenfeld (auf dem Smartphone: neue Zeile) |
| Shift+Enter | Neue Zeile | Das Nachrichtenfeld |
| Ctrl+Enter | Während der Agent arbeitet: das Gegenteil von Enter (in die Warteschlange stellen, statt in die laufende Runde einzufließen, oder umgekehrt). Auf dem Smartphone: sendet | Das Nachrichtenfeld |
| Shift+Tab | Wechselt zum nächsten Berechtigungsmodus | Das Nachrichtenfeld, auf der Startseite oder in einer Sitzung |
| ↑ in einem leeren Feld | Holt deine früheren Nachrichten in dieser Sitzung nacheinander zurück (↓ geht wieder vorwärts) | Das Nachrichtenfeld in einer Sitzung |
| Ctrl+S | Legt den Entwurf beiseite; in einem leeren Feld holt es ihn zurück | Das Nachrichtenfeld in einer Sitzung |
| @ | Listet Dateien im Ordner der Sitzung auf, auf die du verweisen kannst | Das Nachrichtenfeld |
| / am Anfang | Listet die Befehle und Skills des Agenten auf (Claude Code) | Das Nachrichtenfeld |
| ↑ ↓, Enter oder Tab, Esc | Durch die @- und /-Listen navigieren, etwas einfügen oder sie schließen | Das Nachrichtenfeld |
| Ctrl+F | Sucht Text in den Nachrichten dieser Sitzung | In einer Sitzung |
| Enter, Shift+Enter | Älterer Treffer, neuerer Treffer | Die Suchleiste |
| 1 bis 9 | Wählt eine Option der Frage, die der Agent gestellt hat | Eine Fragekarte, solange kein Textfeld die Tastatur hat |
| F2 | Benennt die ausgewählte Sitzung um | Die Sitzungsliste der Seitenleiste |
| Ctrl+Klick | Wählt eine Sitzung aus oder hebt die Auswahl auf, ohne sie zu öffnen | Die Sitzungsliste der Seitenleiste |
| Shift+Klick, Ctrl+Shift+Klick | Wählt die Zeilen von der zuletzt gewählten bis zu dieser aus; fügt diesen Bereich zur Auswahl hinzu | Die Sitzungsliste der Seitenleiste |
| Leertaste | Wählt die markierte Zeile aus oder hebt die Auswahl auf | Die Sitzungsliste der Seitenleiste |
| Esc | Hebt die Auswahl von Sitzungen auf | Die Sitzungsliste der Seitenleiste |
| ↑ ↓, Enter, Esc | Bewegen, öffnen, leeren und dann schließen | Das Suchfeld |
| ↑ ↓, Enter, Tab | Bewegen, auswählen, die enthaltenen Ordner auflisten | Das Ordnermenü auf der Startseite |
| Ctrl+S | Speichert die Datei | Der Datei-Editor |
| Ctrl+Space, → | Listet Befehlsvorschläge auf; übernimmt den grauen Vorschlag | Ein Terminal |


## Hilfe erhalten

Öffne **Hilfe** in der Leiste links oder auf dem Smartphone in der Schublade. Auf der ersten Seite siehst du **Tastenkombinationen**. Wähle eine Zeile, um die Erklärung zu lesen. Darunter findest du verwandte Abschnitte, häufige Fragen und **Was Hydor alles kann**.

![Die Hilfe mit der Themenspalte links, der Suche in der Werkzeugleiste und den Tastenkombinationen rechts daneben](images/start-help.webp)

So ist die Anleitung aufgebaut:

- **In einem breiten Fenster** wählst du links ein Thema. Es wird in der Spalte markiert und öffnet sich daneben. Mit **Tastenkombinationen** kommst du zurück zur ersten Seite.
- **Auf dem Smartphone oder bei ausgeblendeter Spalte** öffnest du dieselbe Liste über **Themen** neben dem Suchfeld der Hilfe. Der Zurück-Pfeil führt zur ersten Seite.

Gib oben auf einer beliebigen Seite der Hilfe eine Frage oder ein paar Wörter ins Suchfeld ein. Du kannst auch eine Frage auf der ersten Seite auswählen und so das Feld ausfüllen.

- **Passende Abschnitte** erscheinen beim Tippen. Klicke auf einen davon oder wähle ihn mit ↓ und ↑ aus und drücke die Eingabetaste. Esc leert das Feld. Auch mit Strg+K findest du die Abschnitte.
- Wähle **Agenten fragen** oder drücke die Eingabetaste, wenn diese Zeile ausgewählt ist. Ein Agent antwortet in einem Panel mit Links zu den passenden Stellen. Wenn du die Änderung auf einer Karte bestätigst, kann er auch Einstellungen ändern oder etwas für dich einrichten.
  - Die Antwort ist eine gewöhnliche Sitzung, mit dem Agenten und dem Modell, die du zuletzt auf der Startseite gewählt hast: Frage im Panel weiter, oder öffne sie mit dem Pfeil oben im Panel auf einer eigenen Seite.

### Was Hydor alles kann

Unter den häufigen Fragen findest du auf der ersten Seite **Was Hydor alles kann**, eine Karte für jede Sache, die Leute leicht übersehen: **Aus ChatGPT oder Claude übernehmen**, **Apps**, **Eigene App erstellen**, **Antwortkarten**, **Wortvorschläge**, **Dokumente, Folien und Tabellen**, **Tiefgehende Recherche**, **Arbeit, die von selbst läuft**, **Ziele**, **Experimente**, **Auf deinem Smartphone** und, in den Desktop-Apps, **Ein eigener Browser**.

Jede Karte hat eine Zeile dazu, was es tut und was du zuerst tun kannst:

- Eine Anfrage wie „Plane 4 Tage in Lissabon im Mai“, die in das Nachrichtenfeld der Startseite eingefügt wird (sie wird nie für dich gesendet, du kannst sie also vorher ändern).
- Oder eine Schaltfläche, die den Ort öffnet (**Übernehmen öffnen**, **App erstellen**, **Einstellung öffnen**, **Experimente öffnen**, **Auf dem Handy nutzen**, **Browser öffnen**).
- **Wie es funktioniert** öffnet den Abschnitt der Anleitung dazu.

Der Abschnitt hat eine eigene Adresse, [Hilfe → Was Hydor alles kann](/guide#what-hydor-can-do), die die letzte Seite der Tour und „Was Hydor alles kann“ im Suchfeld öffnen.

### Aus einem Thema fragen

Bei leerem Suchfeld öffnet **Agenten fragen** oben in der Hilfe das Panel. Auch „Einen Agenten zur App fragen“ in der Hydor-Suche öffnet es.

Öffne einzelne Abschnitte oder wähle **Alle öffnen**. Am Ende jedes Themas findest du Fragen an einen Agenten. Wähle eine aus, ändere sie bei Bedarf im Panel und schicke sie ab.

### Die Willkommenstour

Die Willkommenstour zeigt dir die App und richtet die Agenten ein, die du verwenden möchtest. Starte sie mit **Take a tour** oben in der Hilfe, über [Take a tour](/settings?s=general&find=Take%20the%20tour) in Einstellungen → App → Allgemein oder indem du „Tour“ in das Suchfeld tippst. Konto-, Modell- und andere Agentendaten laden im Hintergrund; bei einem Fehler versucht **Erneut versuchen** es erneut und behält deine Agentenauswahl.

Bei jeder neuen Installation öffnet sich **Willkommen bei Hydor**, im Web direkt nach dem Festlegen des Passworts. Ein gläsernes Ω ist mit Wasser gefüllt, das sich bewegt. Tippe auf das Ω, um die Bewegung anzuhalten oder fortzusetzen. Wenn **Bewegung reduzieren** auf deinem Gerät aktiv ist oder **Bewegung** in Hydor auf **Aus** steht, ist das Wasser anfangs still.

Mit **Loslegen** öffnest du **Wähle deine Agenten** mit **Claude**, **ChatGPT**, **Google AI (Gemini)** und **Grok** in einer Liste. Unter **Weitere Optionen** findest du **Nach Verbrauch bezahlen**, **Kostenlos, auf diesem Computer** und **Andere Agenten**. Bereits ausgewählte Optionen aus diesem Bereich bleiben sichtbar.

Die Einrichtungsseiten füllen den Bildschirm und die Fortschrittspunkte passen sich an deine Schritte an. **Tour überspringen** auf den ersten Seiten fragt nach einer Bestätigung und schaltet die Tipps aus. Mit Esc schließt du die Tour, ohne die Einstellung für Tipps zu ändern.

Das siehst du in der Tour:

- **Was andere Assistenten über dich wissen.** Dazu bekommt jeder einen Schritt.
  - Unter **Du kommst von ChatGPT oder Claude?** kannst du einen Export aus ChatGPT oder Claude importieren. **Ihr Wissen übernehmen** öffnet [Übernehmen](/guide/memory#bring-in-from-other-assistants) über der Tour. Dort kannst du die Notizen durchsehen und entscheiden, was du behältst.
  - Fordere die .zip-Datei per E-Mail an. Gehe dazu in ChatGPT zu Settings → Data controls → Export data oder in Claude zu Settings → Privacy → Export data.
  - Wenn Hydor auf diesem Computer einen anderen Agenten wie Claude Code oder Codex findet, heißt die Seite **Nutzt du bereits einen anderen Agenten?**. Sie listet die gefundenen Agenten auf und bietet auch an, ihr Gedächtnis und ihre Skills zu übernehmen.
  - Mit **Weiter** fährst du ohne Import fort.
- **Finde dich zurecht** stellt **Projekte**, **Dateien**, **Posteingang** und **Suchen** in einem Schritt vor, in der Desktop-App auch **Browser**.
- Der nächste Schritt hebt **Apps** hervor und bietet drei Anfragen zum Ausprobieren. Die letzte Seite hat **Sieh, was Hydor kann**, was die Tour beendet und [Was Hydor alles kann](/guide#what-hydor-can-do) in der Hilfe öffnet.
- **In einer Desktop-App** können diese Schritte hinzukommen:
  - Findet Hydor andere Browser auf diesem Computer, listet **Lesezeichen und Verlauf importieren?** jeden Browser mit der Zahl seiner Lesezeichen und Verlaufseinträge auf, und **Importieren** neben einem Browser übernimmt, was eingeschaltet ist, **Lesezeichen** und **Verlauf** (siehe [Lesezeichen übernehmen](/guide/web#bring-in-bookmarks) und [Verlauf](/guide/web#history)); **Weiter** geht ohne Import weiter.
  - Auf einem Mac hat die Zeile statt **Importieren** die Schaltfläche **Systemeinstellungen öffnen**, solange macOS Hydor am Lesen von Safari hindert; muss Hydor nach deiner Erlaubnis dort neu starten, kehrt die Tour zu diesem Schritt zurück.
  - Solange ein anderer Browser dein Standard ist, bietet **Hydor zu deinem Standardbrowser machen?** die Schaltflächen **Als Standard festlegen** und **Überspringen** (siehe [Hydor zu deinem Standardbrowser machen](/guide/web#make-hydor-your-default-browser)).
  - **Auch auf dem Handy nutzen?**: **Einrichten** beendet die Tour bei [Auf dem Handy nutzen](/settings?s=phone), und **Nicht jetzt** geht weiter.

Nach der Tour weisen Tipps auf den Rest der App hin, jeweils einen Teil nach dem anderen, wenn du zum ersten Mal dorthin kommst (siehe [Tour starten](/guide/app#take-the-tour)).

### Versionshinweise und Agenten

- Die **Versionshinweise** (in Einstellungen → App → Allgemein oder über das Suchfeld) sagen, was sich in der jeweiligen Version geändert hat. Nach einem Update erscheint einmalig ein Hinweis „Neuigkeiten“.
- Agenten in der App lesen diese Anleitung ebenfalls: Frage in jeder Sitzung „Wie kann ich …“, und sie kann antworten oder es für dich erledigen (siehe [Agenten die App bedienen lassen](/guide/ask-agents)).

## Agenten fragen

- “Was kann ich tun, wenn Agentendaten in der Willkommenstour nicht laden?”
- „Wie richte ich in der Willkommenstour sowohl Claude als auch ChatGPT ein?“
- „Welche meiner Sitzungen warten gerade auf mich, und was braucht jede davon?“
- „Wie weit ist mein Bericht und auf wessen Antwort wartet die Sitzung?“
- „Was macht jede meiner laufenden Sitzungen gerade?“
- „Starte eine Codex-Sitzung in ~/code/shop, die dafür sorgt, dass die Checkout-Tests bestehen.“
- „Finde die Sitzung, in der wir die Lissabon-Reise geplant haben, und hefte sie an.“
- „Warum steht eine Sitzung, die auf das Zurücksetzen der Nutzung wartet, noch unter Aktiv?“
- „Liste meine Sitzungen in der Seitenleiste nach Tagen auf, ohne die Ordnergruppen.“
- „Wie mache ich die Spalte **Orte** unter **Dateien** mit der Tastatur breiter? Wird dann auch die Seitenleiste mit meinen Sitzungen breiter?“
- „Erstelle einen Ordner namens Reisen und lege meine Lissabon-Sitzungen hinein.“
- „Erstelle in meinem Projekt Abschlussarbeit einen Ordner namens Gutachten und lege diese Sitzung hinein.“
- „Verschiebe meine Lissabon-Sitzungen in das Projekt Reisen.“
- „Archiviere alle meine erledigten Sitzungen von letzter Woche samt ihren Subagenten.“
- „Wie wähle ich mehrere Sitzungen in der Seitenleiste aus und stelle sie gemeinsam zurück?“
- „Wo wähle ich Claude Code und den Forscher für eine neue Sitzung aus?“
- „Blende **Ideen für den Einstieg** auf der Startseite aus.“
- „Was ist passiert, während ich weg war? Ist etwas fehlgeschlagen?“
- „Markiere alles unter „Während du weg warst“ als gesehen.“
- „Was haben meine Sitzungen heute zu API-Preisen gekostet?“
- „Wo finde ich die Suche auf dem Smartphone?“
- „Mit welchen Tastenkombinationen aus der Hilfe finde ich eine Datei oder durchsuche eine Sitzung?“
- „Stelle mein Suchfeld so ein, dass es nur in meinen Sitzungen und Seiten sucht.“
- „Kann das Suchfeld die Seite über Hotels in Lissabon finden, die ich letzten Monat besucht habe?“ (in der Desktop-App: dein Verlauf, deine Lesezeichen und Downloads, nach ihren Wörtern oder danach, worum es geht; Agenten können sie nicht ansehen, nur die KI-Chats, die du behältst)
- „Setze Einstellungen an die erste Stelle der Werkzeuge unten in meiner Leiste.“
- „Setze Projekte auf meinem Computer als ersten Bereich direkt unter Dateien.“
- „Setze mein Projekt Abschlussarbeit an die erste Stelle der Gruppen in meiner Seitenleiste.“
- „Welche meiner Projekte hat Hydor aus meinen Claude-Code- und Codex-Sitzungen erstellt?“
- „Was ist in meinem Posteingang?“
- „Richte die App so ein, dass ich sie auf meinem Smartphone nutzen kann.“
- „Welche Codex-Läufe aus dem Terminal erscheinen in der Seitenleiste?“
