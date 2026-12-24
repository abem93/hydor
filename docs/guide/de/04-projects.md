# Projekte und Wissen

Ein Projekt hält eine Arbeit zusammen: ihre Sitzungen, einen Ordner für ihre Dateien (und weitere Ordner von dir, mit denen es arbeitet), was Agenten über das Projekt behalten (Notizen, ein Wiki und eigene Dokumente), die Richtlinien, denen jeder Agent darin folgt, eigene Skills, den Agenten, als der seine Sitzungen starten, und eigene Agenten.

Gemeinsames Wissen enthält die Dokumente und Ordner, die du einmal hinzufügst, damit jede Sitzung sie durchsuchen und die Datei und Seite angeben kann, die sie gelesen hat.

Dieses Thema behandelt die Seite „Projekte“, die Details eines Projekts, das Erstellen und Verwenden von Projekten und Gruppen, ihre eigenen Skills, das Teilen eines Projekts mit anderen, das Senden an einen anderen Computer und die Dokumente, die Agenten durchsuchen.

![Die eigene Seite eines Projekts: seine Sitzungen, seine neuesten Dateien und was jede Sitzung darin bekommt, unter seinen Tabs](images/projects.webp)

In den Sitzungslisten eines Projekts stehen untergeordnete Aufgaben unter ihrer übergeordneten Sitzung und lassen sich über die Aufgabenanzahl aufklappen. Interne Reviews, Befehlshilfen und Programm-Subagents bleiben in der übergeordneten Unterhaltung und der Aufgabenleiste. Die Begrenzung der letzten Sitzungen gilt für übergeordnete Sitzungen; geplante Ausführungen bleiben im Projektverlauf.

## Was ein Projekt ist

Ein Projekt ist eine Arbeit mit allem, was dazugehört, wie Projekte in ChatGPT oder Claude. Eine Steuererklärung, eine Abschlussarbeit, ein Garten, eine Website: Jedes davon kann ein Projekt sein. Auf der Startseite wählst du ein Projekt über seinen Namen statt über einen Ordner, und jede Sitzung, die du darin startest:

- **arbeitet im Ordner des Projekts**. Dem Agenten wird gesagt, dass dieser Ordner die Dateien des Projekts enthält und dass er hier ablegen soll, was er für das Projekt erstellt, und mit deiner ersten Nachricht, was jetzt darin liegt (zuletzt geänderte zuerst).
  - Sie arbeitet auch mit den anderen Ordnern, mit denen das Projekt arbeitet, dort, wo sie liegen: Claude Code arbeitet in ihnen wie in seinem eigenen Ordner, andere Agenten erfahren, wo sie liegen;
- **folgt den Richtlinien des Projekts**: was jeder Agent im Projekt wissen sollte, etwa für wen die Arbeit ist, wie gearbeitet wird und was zu beachten ist (siehe [Agentenrichtlinien](/guide/guidelines));
- **bekommt die eigenen Skills des Projekts** zusammen mit deiner Skill-Bibliothek: aufgeschriebene Methoden dafür, wie seine Arbeit gemacht wird, die Agenten laden, wenn eine Aufgabe sie verlangt (siehe [Einem Projekt eigene Skills geben](#give-a-project-skills-of-its-own));
- **startet als Agent des Projekts**, wenn das Projekt einen hat (siehe [Agenten](/guide/agents));
- **erinnert sich an das, was frühere Sitzungen im Projekt gelernt haben**: Agenten führen Notizen über ein Projekt anhand seines Ordners, sodass die Sitzungen eines Projekts sie teilen (siehe [Memory](/guide/memory));
- **durchsucht die eigenen Dokumente des Projekts** und auch das Gemeinsame Wissen, außer das Projekt schaltet das ab (siehe [Welche Sitzungen welches Wissen durchsuchen](#which-sessions-search-which-knowledge)).

Sitzungen gehören durch den Ort, an dem sie arbeiten, zu einem Projekt. Jede Sitzung, die im Ordner des Projekts oder in einem Ordner darin arbeitet, gehört zum Projekt, egal wo sie gestartet wurde: in Hydor, in Claude Code oder in Codex.

- Liegt der Ordner eines Projekts in dem eines anderen, bekommt das innere Projekt sie.
- Eine Sitzung in einem Worktree zählt für den Ordner, aus dem der Worktree erstellt wurde.
- Ein Projekt, dessen Ordner dein Home-Ordner ist, bekommt nur die Sitzungen im Home-Ordner selbst.

Wenn du also ein Projekt für einen Ordner erstellst, in dem du schon arbeitest, kommen seine früheren Sitzungen sofort hinein (die Seitenleiste zeigt sie unter dem Projekt, nicht als Ordnergruppe).

Eine Sitzung, die Hydor im Ordner eines Projekts startet (über die Startseite, eine Geplante Aufgabe, eine App oder die API), startet im Projekt, mit dessen Richtlinien, Skills und Wissen von der ersten Runde an. Du kannst eine Sitzung auch selbst in ein anderes Projekt legen, ohne zu ändern, wo sie arbeitet: siehe [Eine Sitzung in ein anderes Projekt verschieben](#move-a-session-to-another-project).

Ein Projekt kann auch andere Projekte zusammenführen. Das ist eine **Gruppe**: siehe [Projekte in einer Gruppe zusammenführen](#bring-projects-together-in-a-group).

## Die Details eines Projekts öffnen

Wo die Details eines Projekts erscheinen, hängt davon ab, wo du gerade bist. Im Bereich **Projekte** (auf der Seite „Projekte“ oder der Seite eines Projekts) sind sie die eigene Seite des Projekts. Von überall sonst (einer Sitzung, den Einstellungen …) öffnen sie sich in einem Fenster über der Seite, auf der du bist; sie bleibt abgedunkelt dahinter. Es gibt mehrere Wege dorthin:

- **Von der Seite „Projekte“**: Klicke auf die Karte eines Projekts (siehe [Alle deine Projekte finden](#find-all-your-projects)). Die Seite des Projekts öffnet sich.
- **Von der Seitenleiste**: Klicke in der Sitzungsliste in der Überschrift auf den Namen des Projekts. Sein ⋯-Menü hat als ersten Eintrag ebenfalls **Projektdetails**.
  - Auf einem Handy öffnest du zuerst die Seitenleiste, da sie eine Schublade ist, und tippst dann auf den Namen: Die Schublade schließt sich und die Details füllen den Bildschirm.
  - Der kleine Pfeil neben dem Namen klappt die Sitzungen des Projekts ein oder aus.
- **Vom Suchfeld**: Gib den Namen des Projekts in das Suchfeld ein (Ctrl+K, auf dem Mac ⌘K) und wähle es aus. Im Bereich „Projekte“ öffnet sich seine Seite, anderswo das Fenster.
  - Ein Projekt ohne Sitzungen hat noch keine Überschrift in der Seitenleiste, daher sind diese Möglichkeit und die Seite „Projekte“ die Wege dorthin (ein Projekt, das du gerade erstellt hast, öffnet sich von selbst).
- **Von einem Link**: Auch ein Link zu einem Projekt in einer Benachrichtigung oder in der Antwort eines Agenten öffnet, wenn du ihm von einer anderen Seite aus folgst, das Fenster darüber.
- **Über die Adresse**: Wenn du `/projects/<id>` eintippst oder neu lädst, optional mit einem Tab dahinter, öffnet sich die Seite des Projekts.

Die Seite und das Fenster zeigen dasselbe:

- **Die Kopfzeile** in der Farbe des Projekts: sein Zeichen und sein Name, darunter, worum es geht (sein Ordner, wenn es keine Beschreibung hat; eine Gruppe sagt „Führt zusammen“ und nennt die Namen ihrer Projekte).
  - Auf der Seite des Projekts steht zuerst ein Pfeil oben links (**Alle Projekte**).
  - Rechts startet **Neue Sitzung** eine Sitzung im Projekt (auf einem Handy der Stift), und **Mehr** (⋯) enthält das Menü des Projekts (siehe [Das Menü des Projekts](#the-projects-menu)).
  - Das Fenster hat außerdem ✕, das es schließt.
- **Seine Tabs**: **Übersicht**, **Dateien**, **Spiel** (bei einzelnen Projekten), **Memory**, **Skills**, **Agenten**, **Regeln** und **Einstellungen** (siehe [Die Details eines Projekts](#a-projects-details)).

**Auf der Seite des Projekts** führt der Pfeil zurück zur Seite „Projekte“, ebenso der Zurück-Button des Browsers; es gibt kein ✕. Der Tab, auf dem du bist, steht in der Adresse der Seite (`/projects/<id>/files`, `/projects/<id>/memory` …), sodass ein Neuladen oder ein Link ihn beibehält.

Ein Ordner, den du im Tab **Dateien** öffnest, steht ebenfalls in der Adresse, und „Zurück“ führt aus ihm heraus. Ein Link dort zu einem anderen Projekt (einem, das eine Gruppe zusammenführt) öffnet die Seite dieses Projekts. Wenn du das Projekt löschst, kommst du zurück zur Seite „Projekte“.

**Das Fenster** schließt sich mit ✕, mit Esc oder mit einem Klick auf die abgedunkelte Seite außerhalb. Auch der Wechsel zu einer anderen Seite schließt es: etwa wenn du ein Dokument aus dem Tab **Dateien** öffnest oder einem Link folgst. Auf einem Handy füllt das Fenster den Bildschirm. Esc schließt zuerst ein Menü oder einen Dialog über dem Fenster und danach das Fenster.

## Alle deine Projekte finden

Öffne **Projekte** in der Leiste oder gehe zu [/projects](/projects). Auf dem Handy findest du das Symbol im Werkzeugraster der Seitenleiste. Auf einem breiten Bildschirm bleibt die Liste neben dem geöffneten Projekt stehen. Klicke auf einen Namen für die **Übersicht** oder auf **Alle Projekte** für die Karten und **Letzte Sitzungen**. Neben jedem Namen steht die Zahl der Sitzungen.

![Die Seite „Projekte“: eine Karte für jedes Projekt, mit seinen Sitzungen, Dateien, der letzten Arbeit und dem, was seine letzten Wochen gekostet haben](images/projects-list.webp)

- **Neues Projekt** erstellt eines (siehe [Ein Projekt erstellen](#make-a-project)). Sein ▾ enthält **Neues Projekt** und **Neue Gruppe von Projekten …**, wofür zwei Projekte zum Zusammenführen nötig sind (siehe [Eine Gruppe erstellen](#make-a-group)).
- **Projekt suchen** filtert die Karten beim Tippen nach Name, Beschreibung und Ordner.
- Der Button daneben sortiert sie: **Letzte Aktivität** (das Projekt, das zuletzt in Arbeit war, zuerst, die übliche Reihenfolge), **Name** oder **Meiste Sitzungen**. Dieser Browser merkt sich deine Wahl.

Jede Karte zeigt:

- **Gruppe** für eine Gruppe sowie **Von Claude Code** oder **Von Codex** für ein Projekt, das Hydor gefunden hat (siehe [In Claude Code und Codex gefundene Projekte](#projects-found-in-claude-code-and-codex));
- seinen Namen, worum es geht (eine Gruppe sagt „Führt zusammen“ und nennt die Namen ihrer Projekte) und seinen Ordner;
- **Sitzungen**, **Behaltene Dateien** und **Dokumente** mit ihrer Anzahl. Klicke auf eine Zahl, um die Sitzungsliste, **Dateien** oder die nach Dokumenten gefilterte Ansicht von **Memory** zu öffnen. Die Karte zeigt auch die eigenen Skills des Projekts und mit wie vielen Personen du es teilst.
- „2 in Arbeit“, solange seine Sitzungen arbeiten, und einen Punkt, wenn eine Sitzung fertig wurde, seit du zuletzt nachgesehen hast;
- wann es zuletzt in Arbeit war, kleine Balken für die Nachrichten der letzten vier Wochen und was die Tokens dieser Wochen zu API-Preisen kosten würden, etwa „12,40 $“ (zeige darauf, um zu sehen, wie viele Tokens das sind; siehe [Wie Kosten geschätzt werden](/guide/usage#how-costs-are-estimated)).

Mit dem Stift startest du eine neue Sitzung im Projekt. **Mehr** (⋯) öffnet das Projektmenü.

- **Ordner unter „Dateien“ öffnen** und in der Desktop-App **Im Finder anzeigen**, **Im Datei-Explorer anzeigen** oder **Im Ordner anzeigen**.
- **Nur Projektsitzungen in der Seitenleiste**.
- **Mit anderen teilen**.
- **An anderen Computer senden …**, sobald du einen weiteren Computer hast (siehe [Ein Projekt an einen anderen Computer senden](#send-a-project-to-another-machine)).
- **Projekt löschen** (siehe [Das Menü des Projekts](#the-projects-menu)).

Ein Projekt, das mit einer Kopie auf einem anderen Computer synchron gehalten wird, zeigt seinen Stand auf seiner Karte, in einer Zeile wie „Synchron mit GPU box · vor 2 Min.“.

Klicke irgendwo sonst auf eine Karte, um die eigene Seite des Projekts zu öffnen, mit einem Pfeil zurück zu allen Projekten (siehe [Die Details eines Projekts öffnen](#open-a-projects-details)). Ziehe Dateien von deinem Computer auf eine Karte, um sie in den Ordner des Projekts zu legen.

Unter den Karten listet **Ordner, in denen du arbeitest** die Ordner auf, in denen deine Sitzungen zuletzt gearbeitet haben und die noch zu keinem Projekt gehören (siehe [Ordner, in denen du arbeitest, noch ohne Projekt](#folders-you-work-in-not-in-a-project-yet)). **Projekt erstellen** bei einem Ordner öffnet das Fenster **Neues Projekt** mit diesem ausgewählten Ordner; ✕ (**Kein Projekt: nicht mehr vorschlagen**) nimmt ihn für immer aus der Liste. Die Liste entfällt, solange du suchst.

Wenn es noch keine Projekte gibt, erklärt die Seite, was ein Projekt ist, und bietet **Neues Projekt** an. Eine Suche ohne Treffer sagt das ebenfalls.

## Projekt erstellen

Im Fenster **Neues Projekt** gibst du einen Namen an und legst fest, wo die Dateien des Projekts liegen; alles andere ist optional.

![Das Fenster „Neues Projekt“: Name und Farbe, Speicherort der Projektdateien und Weitere Optionen](images/projects-new.webp)

1. Öffne das Fenster auf einem dieser Wege:
   - Klicke auf der Seite „Projekte“ auf **Neues Projekt** (siehe [Alle deine Projekte finden](#find-all-your-projects)).
   - Klicke in der Seitenleiste auf das **+** am Ende der Überschrift **Projekte** (es erscheint, wenn du mit der Maus auf die Überschrift zeigst, und ist auf einem Touchscreen immer da) und wähle **Neues Projekt …**.
   - Auch die Filter-Schaltfläche der Seitenleiste (**Sitzungen filtern und gruppieren**) enthält **Neues Projekt …**, ebenso das Ordnermenü der Startseite neben der Überschrift **Projekte** (siehe [Eine Sitzung in einem Projekt starten](#start-a-session-in-a-project)).
   - Die Überschrift eines Ordners in der Seitenleiste bietet **Zum Projekt machen**, ebenso jeder Ordner unter **Ordner, in denen du arbeitest** auf der Seite „Projekte“ (siehe [Ordner, in denen du arbeitest, noch in keinem Projekt](#folders-you-work-in-not-in-a-project-yet)).
2. Fülle das Fenster aus:
   - **Name**: So nennst du das Projekt, zum Beispiel „Steuern 2026“, „Der Garten“ oder „Abschlussarbeit“. Bis zu 60 Zeichen. Das ist das einzige Pflichtfeld.
     - Das Quadrat daneben ist das Zeichen des Projekts in der Farbe, die es bekommt: Klicke darauf, um eine der acht anderen Farben zu wählen (Bernstein, Blau, Grün, Rosa, Violett, Türkis, Orange, Schiefergrau). Wenn du keine wählst, bekommen Projekte der Reihe nach eine Farbe.
   - **Speicherort der Projektdateien**: Wähle eine von zwei Möglichkeiten.
     - **In einem neuen Ordner** (die übliche Wahl): Die App legt für das Projekt einen eigenen Ordner an, der nach dem Projekt benannt ist.
     - **In einem Ordner, den ich bereits habe**: ein Projekt oder ein Ordner mit Dokumenten auf diesem Computer, der dort bleibt, wo er ist.
       - Darunter zeigt **Kürzlich verwendet, noch in keinem Projekt** Ordner, in denen deine Sitzungen zuletzt gearbeitet haben, zur Auswahl mit einem Tipp; oder klicke auf **Ordner auswählen …** und suche einen nach Namen oder gib seinen Pfad ein.
       - Wenn du einen Ordner wählst, während der Name noch leer ist, wird der Ordnername zum Projektnamen. Mit **Ändern** wählst du einen anderen.
3. Klicke optional auf **Weitere Optionen** für den Rest (ein Punkt daneben bedeutet, dass dort etwas ausgefüllt ist):
   - **Worum es geht**: eine Zeile, die unter dem Namen angezeigt wird. Bis zu 300 Zeichen.
   - **Agentenrichtlinien**: Was jeder Agent im Projekt beachten soll, etwa für wen die Arbeit ist, wie gearbeitet wird und was zu bedenken ist: „Beträge in EUR. Ich bin selbstständig in Griechenland.“ Bis zu 20.000 Zeichen. Siehe [Agentenrichtlinien](/guide/guidelines).
   - **Andere Ordner, die es verwendet**: weitere Ordner von dir, mit denen die Agenten des Projekts arbeiten, und zwar dort, wo sie liegen; nichts wird kopiert. Mit **Ordner hinzufügen** fügst du einen hinzu, bis zu 12; mit ✕ nimmst du einen wieder heraus.
4. Aktiviere **Ein Agent dafür**, damit für das Projekt ein Agent erstellt wird (siehe [Agenten](#agents)); zuerst ist das ausgeschaltet.
5. Klicke auf **Projekt erstellen** oder drücke die Eingabetaste im Namensfeld.

Ein neuer Ordner kommt in einen Ordner **Projekte** dort, wo auch die Aufgabenordner liegen: „Steuern 2026“ bekommt `~/Hydor/Projects/taxes-2026`, es sei denn, du hast die Aufgabenordner an einen anderen Ort verschoben (siehe [Aufgabenordner verschieben](/guide/agents#move-task-folders)). Ist dieser Name schon vergeben, werden `-2`, `-3` und so weiter angehängt.

Wenn du das Projekt auf der Seite „Projekte“ erstellst, öffnet sich die Seite des neuen Projekts. Wenn du es in der Seitenleiste erstellst, öffnen sich seine Details in einem Fenster über der aktuellen Seite. Wenn du es auf der Startseite erstellst, wird das neue Projekt für die Sitzung gewählt, die du gleich startest.

Zwei weitere Dinge stellst du danach auf dem Tab **Einstellungen** des Projekts ein: den Agenten, als der seine Sitzungen starten, und die Projekte, die es zusammenführt. Seine Notizen, das Wiki und die Dokumente findest du auf dem Tab **Memory**, seine Skills auf dem Tab **Skills** und weitere Ordner auf dem Tab **Dateien** (siehe [Die Details eines Projekts](#a-projects-details)).

### Ein Projekt für einen vorhandenen Ordner

Wähle im Fenster **Neues Projekt** unter **Speicherort der Projektdateien** die Option **In einem Ordner, den ich bereits habe** und dann den Ordner: Das Projekt arbeitet in diesem Ordner, und es wird kein neuer Ordner angelegt. Das kann auch ein Agent tun: „Erstelle ein Projekt namens Shop für ~/code/shop“.

- Sitzungen, die bereits in diesem Ordner gearbeitet haben, gehören sofort zum Projekt.
- Der eigene Ordner eines Projekts kann nach dem Erstellen nicht mehr geändert werden, die Ordner, mit denen es arbeitet, aber schon: siehe [Dateien](#files).
- Wenn Hydor aus diesem Ordner bereits ein Projekt gemacht hat (siehe [In Claude Code und Codex gefundene Projekte](#projects-found-in-claude-code-and-codex)), machst du dieses Projekt zu deinem eigenen, indem du selbst eines dafür erstellst, mit deinem Namen, deiner Farbe, Beschreibung und deinen Richtlinien. Es ist dasselbe Projekt mit seinen Sitzungen, und es gibt nicht mehr an, wo es gefunden wurde.

### In Claude Code und Codex gefundene Projekte

Hydor listet die Sitzungen auf, die du in Claude Code und Codex außerhalb von Hydor hattest: in einem Terminal, in VS Code, in der Desktop-App von Claude oder in der Codex-App (siehe [Die Sitzungsliste](/guide/start#the-session-list)). Die Ordner, in denen du dort arbeitest, werden jetzt von selbst zu Hydor-Projekten, sodass deine Arbeit dort als Projekt mit seinen Sitzungen auf dich wartet.

- **Wann ein Ordner zum Projekt wird**: sobald mindestens zwei Sitzungen, die du selbst in Claude Code oder Codex gestartet hast, in ihm gearbeitet haben, in einem Terminal, in VS Code, in der Desktop-App von Claude oder in der Codex-App.
  - Sitzungen, die ein Skript oder ein anderes Programm ausgeführt hat (etwa `codex exec` oder das Agent SDK), Sitzungen, die ein Agent für einen Teil seiner Aufgabe gestartet hat (Subagents), und Hydors eigene Sitzungen zählen nicht.
  - Eine Sitzung in einem Unterordner eines Git-Repositorys zählt für das gesamte Repository.
- **Die eigenen Projekte von Codex**: Die Projekte, die du in der Codex-App führst, einschließlich der Ordner, die sie für deine ChatGPT-Projekte anlegt, werden zu Projekten, sobald in einem ihrer Ordner eine Sitzung gearbeitet hat. Das Projekt übernimmt den Namen, den Codex dafür hat, seinen ersten Ordner als eigenen Ordner des Projekts und seine anderen Ordner als die Ordner, mit denen das Projekt arbeitet.
- **Was ausgelassen wird**: dein Home-Ordner; versteckte Ordner (außer den Ordnern der eigenen Projekte von Codex); temporäre Ordner; die Ordner, die die App für sich selbst anlegt (Aufgabenordner, Ausführungen von Apps, Worktrees und ihre Daten); Ordner, die du als **Kein Projekt** markiert hast; und Ordner, die ein Projekt schon hat: seinen eigenen Ordner, einen, mit dem es arbeitet, oder einen Ordner darin.
- **Wann**: sobald Hydor nach dem Start deine Sitzungen gelesen hat, danach innerhalb etwa einer Minute nach neuen Sitzungen dort.
- **Name**: der Name, den du dem Ordner in der Seitenleiste gegeben hast (**Umbenennen**), sonst der Name des Codex-Projekts, sonst der ursprüngliche Name des Ordners. Wenn es schon ein Projekt mit diesem Namen gibt, wird der Name des darüberliegenden Ordners vorangestellt („client/app“), danach eine Zahl.
- **In der Seitenleiste**: Seine Gruppe ist die Gruppe des Projekts, mit Zeichen und Namen und, hinter dem Namen, den Zeichen der Programme, in denen es gefunden wurde.
  - Zeige auf den Namen oder öffne das **⋯** der Überschrift, um zu sehen, woher seine Sitzungen stammen (**Außerhalb von Hydor gestartet**), wie bei der Gruppe eines Ordners.
  - Seine Details öffnen sich wie bei jedem Projekt (siehe [Die Details eines Projekts öffnen](#open-a-projects-details)); sie geben nicht an, wo das Projekt gefunden wurde.
- **Ein Projekt wie jedes andere**: Sein eigener Ordner ist der Ordner, in dem diese Sitzungen liefen, und nichts wird verschoben oder kopiert.
  - Es hat Dokumente, Skills, Richtlinien, einen Agenten, Dateien und Teilen wie jedes Projekt, und du kannst es umbenennen, beschreiben oder löschen.
  - Die eigenen Skills von Claude Code im Ordner `.claude/skills` erscheinen wie bisher auf seinem Tab **Skills**, und die CLAUDE.md oder AGENTS.md des Ordners wird von Agenten weiterhin wie bisher gelesen.
- **Wenn du es löschst**, erstellt Hydor es nicht erneut, und du kannst weiterhin selbst ein Projekt für diesen Ordner erstellen (siehe [Ein Projekt löschen](#delete-a-project)).

Welche Projekte auf diesem Weg entstanden sind, erkennst du an den Programmzeichen hinter dem Projektnamen in der Seitenleiste, oder du fragst einen Agenten.

### Ordner, in denen du arbeitest, noch in keinem Projekt

Ein Ordner, in dem zwei oder mehr deiner Sitzungen arbeiten und den noch kein Projekt hat, bekommt in der Seitenleiste unter **Projekte** eine eigene Gruppe mit dem Namen des Ordners. Zeige auf seine Überschrift und öffne ihr **⋯**, um **Zum Projekt machen** zu finden: Das Fenster **Neues Projekt** öffnet sich mit diesem Ordner und seinem bereits eingetragenen Namen. Dasselbe Menü enthält **Umbenennen**, **Ursprünglichen Ordnernamen verwenden** (sobald du ihn umbenannt hast) und **In Dateien öffnen**.

Wenn du selbst ein Projekt für einen Ordner erstellst (oder im Fenster **Neues Projekt**), erscheinen die Ordner, in denen deine Sitzungen in den letzten 90 Tagen gearbeitet oder bei der Arbeit anderswo Dateien geändert haben und die noch kein Projekt hat, unter **Kürzlich verwendet, noch in keinem Projekt**, sodass ein Tipp genügt, um einen zu wählen (siehe [Projekt erstellen](#make-a-project)).

Die Seite „Projekte“ listet dieselben Ordner unter ihren Karten als **Ordner, in denen du arbeitest** auf, jeweils mit **Projekt erstellen** (siehe [Alle deine Projekte finden](#find-all-your-projects)). Die am meisten und zuletzt verwendeten stehen zuerst. Ein Ordner innerhalb eines Projekts, das in Git verwaltet wird, zählt als das ganze Projekt.

Ordner, in denen du mit Claude Code und Codex arbeitest, werden von selbst zu Projekten, daher sind das meist Ordner, in denen du aus Hydor heraus gearbeitet hast. Dein Home-Ordner, versteckte und temporäre Ordner sowie die Ordner, die die App für sich selbst anlegt (Aufgabenordner, Ausführungen von Apps, Worktrees), werden nie vorgeschlagen.

Sobald ein Projekt einen Ordner hat, als eigenen oder als einen, mit dem es arbeitet, verschwindet der Ordner aus dieser Liste. Damit Hydor aus einem Ordner nicht von selbst ein Projekt macht, bitte einen Agenten darum: Er führt eine Liste von Ordnern, die keine Projekte sind, und wenn du ein Projekt löschst, kommt sein Ordner auf diese Liste (siehe [Ein Projekt löschen](#delete-a-project)).

## Eine Sitzung in einem Projekt starten

Du startest eine Sitzung in einem Projekt vom Projekt aus oder indem du es auf der Startseite wählst.

![Das Ordnermenü der Startseite: die zuletzt aktiven Projekte, dann Ordner und ein neuer Aufgabenordner](images/projects-start.webp)

Es gibt zwei Wege:

- **Vom Projekt aus**: Klicke auf den Stift am Ende seiner Überschrift in der Seitenleiste oder oben in seinen Details auf **Neue Sitzung** (auf dem Smartphone der Stift). Die Startseite öffnet sich mit dem gewählten Projekt und mit dem, was du dort zuvor gewählt hast; wenn du dort noch nichts gewählt hast, mit seinem Agenten, falls es einen hat.
- **Von der Startseite aus** öffnest du **Ordner** oder das aktuelle Projekt im Nachrichtenfeld. Das Menü enthält zwei kurze Listen und einen letzten Eintrag.
  - **Projekte**: die fünf zuletzt aktiven (und das gewählte, falls es nicht darunter ist), jeweils mit Zeichen, Namen und Ordner. **Neu** neben der Überschrift erstellt ein Projekt und wählt es.
  - **Ordner**: der verwendete Ordner und die zuletzt verwendeten.
  - **Neuer Aufgabenordner**.
  - Gib im Feld oben einen Teil eines Namens ein, um ein beliebiges Projekt oder einen beliebigen Ordner zu finden.
  - Der eigene Ordner eines Projekts wird nie als Ordner aufgeführt: Wenn du ihn über seinen Namen oder Pfad findest oder auf der Startseite zuvor als Ordner gewählt hast, ist er das Projekt, und die Sitzung arbeitet im Projekt.

Wenn du ein Projekt wählst, zeigt der Chip statt eines Ordners sein Zeichen und seinen Namen, und die Sitzung arbeitet im Ordner des Projekts.

Wenn du in einem Projekt noch nichts gewählt hast, zeigt **Optionen → Agent** den Agenten des Projekts an, sofern es einen hat, sonst **Allgemein**. Der Agent kann ein Programm, ein Modell und Berechtigungen vorschlagen. Wenn du schon etwas ausgewählt hast, siehst du diese Auswahl. Du kannst die Einstellungen vor dem Start ändern. Gib dann deine Nachricht ein und klicke auf **Starten**.

Jedes Projekt merkt sich seine eigenen Auswahlen auf der Startseite: sein Programm, Modell, den Aufwand, die Berechtigungen, den Agenten, Memory, das Ausgabenlimit, **Vertraulich** und **Neuer Worktree** (siehe [Was sich die Startseite merkt](/guide/sessions#what-the-start-page-remembers)). Die Startseite merkt sich das Projekt für deine nächste Sitzung, auf jedem Gerät, das du verwendest. Um wieder außerhalb davon zu arbeiten, wähle im selben Menü einen Ordner oder **Neuer Aufgabenordner**. Wird ein Projekt gelöscht, das du gewählt hattest, behält die Startseite seinen Ordner, aber nicht mehr das Projekt.

Auf dem Smartphone öffnet sich das Menü als Sheet vom unteren Bildschirmrand mit dem Titel „Projekt oder Ordner zum Arbeiten“, und die Tastatur erscheint erst, wenn du auf das Feld tippst.

Wenn der Ordner des Projekts ein Git-Repository ist, bietet das Ende des Menüs **Neuer Worktree** an, wie bei jedem Ordner in einem Repository: Die Sitzung arbeitet dann auf einem eigenen Branch in einer separaten Kopie des Repositorys (siehe [Sitzungen](/guide/sessions)). Sitzungen, die du per Sprache im freihändigen Modus startest, starten an dem Ort, der zuletzt auf der Startseite gewählt wurde, mit seinen Auswahlen (siehe [Dokumente, Bilder, Videos und Sprache](/guide/documents-voice)).

## Eine Sitzung in ein anderes Projekt verschieben

Eine Sitzung, die du in einem Projekt oder in keinem gestartet hast, kann zu einem anderen gehören. Öffne in der Seitenleiste das Menü der Sitzung (**⋯** oder Rechtsklick) → **In Projekt verschieben** und wähle das Projekt (ab acht Projekten erscheint ein Suchfeld; das aktuelle Projekt hat ein Häkchen) oder **Kein Projekt**. Oder ziehe ihre Zeile auf die Überschrift eines Projekts in der Liste. Eine Zeile im Menü sagt: „Sie arbeitet weiter in ihrem Ordner: Nur ihr Projekt ändert sich.“

![Das Menü einer Sitzung mit geöffnetem „In Projekt verschieben“: die Projekte zur Auswahl und „Kein Projekt“](images/projects-move.webp)

Was sich ändert und was nicht:

- **Ihr Projekt ändert sich**, daher befolgt die Sitzung ab ihrer nächsten Nachricht die Richtlinien des neuen Projekts und erhält dessen Dokumente, Skills und das, was frühere Sitzungen des Projekts gelernt haben. Der eigene Verlauf der Sitzung bleibt unverändert.
- **Ihr Arbeitsordner ändert sich nicht**: Dateien, die sie erstellt, landen weiterhin dort, wo sie gearbeitet hat. Um im Ordner des neuen Projekts zu arbeiten, starte stattdessen eine Sitzung in diesem Projekt.
- **Sie verlässt ihren Ordner in der Seitenleiste**, weil ein Ordner zu dem Projekt gehört, in dem er erstellt wurde. Lege sie danach, wenn du möchtest, in einen der Ordner des neuen Projekts (siehe [Sitzungen in Ordnern sortieren](/guide/start#sort-sessions-into-folders)).
- **Ihre Hydor-Subagent-Sitzungen ziehen mit um**, in jeder Tiefe.

Eine Meldung sagt, wohin sie gekommen ist, mit **Rückgängig machen**. Um viele Sitzungen auf einmal zu verschieben, wähle sie zuerst aus (siehe [Mehrere Sitzungen auswählen](/guide/start#select-several-sessions)): **In Projekt verschieben** in der Leiste tut dasselbe für alle. Auch im Terminal geht das mit `hydor sessions move` (siehe [Das Terminal](/guide/terminal)).

## Die Details eines Projekts

Öffne sie wie unter [Die Details eines Projekts öffnen](#open-a-projects-details) beschrieben. Ihre Tabs sind **Übersicht**, **Dateien**, **Spiel** (bei einzelnen Projekten), **Memory**, **Forschung** (nur in einem Projekt, in dem es Forschung gibt: siehe unten), **Skills**, **Agenten**, **Regeln** und **Einstellungen**. Auf der Projektseite zeigt **Sitzungen** die neuesten Sitzungen zuerst. Bei **Dateien** zählen die behaltenen Dateien und die Dateien direkt im Projektordner jeweils nur einmal.

**Memory** und **Skills** zeigen eine Zahl, außer auf dem Smartphone, wo die Tabs ihre Zahlen weglassen. Auf dem Smartphone (oder in einem schmalen Fenster) stehen die Tabs, die nicht passen, unter **Mehr** am Ende der Zeile: Tippe darauf, um ein Menü mit ihnen zu öffnen. Solange einer davon geöffnet ist, steht sein Name dort anstelle von **Mehr**. Jeder Tab wird sofort angezeigt.

### Das Menü des Projekts

**Mehr** (⋯) in der Kopfzeile enthält:

- **Ordner unter „Dateien“ öffnen**: der Ordner des Projekts auf der Seite „Dateien“.
- **Im Finder anzeigen**, **Im Datei-Explorer anzeigen** oder **Im Ordner anzeigen**: in der Desktop-App der Ordner des Projekts, markiert im Dateimanager des Systems (siehe [Mit Dateien und Ordnern arbeiten](/guide/files-git#work-with-files-and-folders)).
- **Nur Projektsitzungen in der Seitenleiste**: Die Sitzungsliste zeigt nur die Sitzungen des Projekts, so wie es auch der Filter der Seitenleiste tut (siehe [Die Sitzungen eines Projekts in der Seitenleiste anzeigen](#show-one-projects-sessions-in-the-sidebar)). Wähle es noch einmal, um wieder alle Sitzungen zu sehen.
- **Benachrichtigungen**: **Alle**, **Nur wenn ich gebraucht werde** oder **Keine** für jede Sitzung im Projekt, jeweils für eine Stunde, bis morgen früh oder bis du es änderst (siehe [Eine Sitzung oder ein Projekt stummschalten](/guide/inbox#mute-a-session-or-a-project)). Dasselbe Menü gibt es an der Projektüberschrift in der Seitenleiste.
- **Mit anderen teilen**: Lade jemanden (eine Betreuerin, einen Studenten) ein, das Projekt zu sehen und seine Dokumente über einen eigenen Link zu kommentieren (siehe [Ein Projekt mit anderen teilen](#share-a-project-with-people)).
- **An anderen Computer senden …**: Kopiere das Projekt auf einen anderen Computer, auf dem Hydor läuft, verschiebe es dorthin, halte es mit einer Kopie dort synchron oder verknüpfe es mit dem Projekt desselben Ordners dort, wenn beide Computer diesen Ordner schon haben (siehe [Ein Projekt an einen anderen Computer senden](#send-a-project-to-another-machine)).
  - Es erscheint, sobald du in [Einstellungen → Computer](/settings?s=machines) einen weiteren Computer hast, oder auf den eigenen Seiten dieses Computers, solange ein Computer verbunden ist, der diesen nutzt (siehe [An einen Computer senden, der diesen nutzt](#send-to-a-machine-that-uses-this-one)), und nicht für eine Gruppe.
- **Memory-Sicherung …** öffnet den Dialog zum Sichern und Wiederherstellen für dieses Projekt.
- **Synchronisierungscomputer hinzufügen …** fügt einen weiteren Computer aus dem Hydor hinzu, der die Synchronisierung führt. Bei mehreren Kopien verwaltest du jeden Computer über den Synchronisierungsstatus.
- **Jetzt synchronisieren** und **Synchronisierung beenden**: nur für ein Projekt, das mit einer Kopie synchron gehalten oder über einen gemeinsamen Ordner verknüpft wird. **Jetzt synchronisieren** erscheint auf dem Computer, der die Verknüpfung führt (stattdessen **Trotzdem synchronisieren**, wenn eine Runde zurückgehalten wird), und **Synchronisierung beenden** auf beiden (siehe [Zwei Kopien synchron halten](#keep-two-copies-in-sync)).
- **Projekt löschen** (siehe [Ein Projekt löschen](#delete-a-project)).

### Übersicht

Das Projekt auf einen Blick, in Karten:

- **Jobs**, ganz oben, nur solange im Projekt [Jobs](/guide/jobs) laufen oder warten oder Server weiterlaufen: bis zu sechs davon (auf dem Smartphone drei), mit Fortschritt, verbleibender Zeit und dem, worauf sie warten.
  - Klicke auf einen, um sein Fenster mit Details und Ausgabe zu öffnen; sein ⋯-Menü enthält **Details und Ausgabe**, **Sitzung öffnen** (**Lauf öffnen** bei einem Lauf von Experimenten), **Tags bearbeiten …**, bei einem laufenden Job **Zu „Server“ verschieben** (oder **Zu „Läuft“ verschieben**) und **Stoppen**.
  - **Alle Jobs** (**Alle** und ihre Anzahl, wenn es mehr gibt, als die Karte zeigt) öffnet Jobs nur mit den Jobs dieses Projekts (siehe [Die Jobs eines Projekts ansehen](/guide/jobs#see-one-projects-jobs)).
  - Die Karte einer Gruppe enthält auch die Jobs ihrer Projekte.
- **Sitzungen**: die Sitzungen im Projekt (in ihm gestartet oder in seinem Ordner arbeitend, in Hydor, Claude Code oder Codex), die zuletzt aktive zuerst.
  - Jede hat das Symbol ihres Agenten, ihren Titel, was sie gerade tut, solange sie läuft (**Arbeitet**, **Braucht dich**, **Bereit**; nicht auf dem Smartphone) und wie lange ihre letzte Aktivität her ist. Klicke auf eine, um sie zu öffnen.
  - Bei mehr als sechs zeigt **Alle** den Rest.
  - Gibt es noch keine, steht dort, dass eine neue im Ordner des Projekts mit seinen Richtlinien, Dokumenten und Skills arbeitet, und es gibt **Neue Sitzung**.
- **Dateien**: die neuesten Dateien des Projekts, bis zu sechs, als Kacheln mit ihren Bildern: was im Projekt behalten wurde (Seiten, Dokumente, Folien, Bilder …) und die Dateien oben in seinem Ordner, die zuletzt geänderte zuerst (die eigene Datei einer behaltenen Sache erscheint dort nur einmal, als die Sache).
  - Klicke auf eine, um sie zu öffnen. **Alle Dateien** öffnet den Tab **Dateien**.
  - Die Karte erscheint nur, solange das Projekt Dateien hat.
- **Nutzung** (daneben, oben; auf dem Smartphone darunter), sobald das Projekt Sitzungen hat: was die Tokens seiner Sitzungen zu API-Preisen kosten würden (**API-Kosten (geschätzt)**), wie viele Tokens sie gelesen und geschrieben haben, und bis zu fünf seiner Modelle, das teuerste zuerst, jeweils mit Kosten, einem Balken für ihren Anteil und ihren Tokens.
  - **30 Tage** oder **Gesamter Zeitraum** wählt den Zeitraum, und dieser Browser merkt sich deine Wahl.
  - **In der Aktivität ansehen** öffnet die Seite „Aktivität“ nur für dieses Projekt (siehe [Sehen, was die Agenten im Lauf der Zeit getan haben](/guide/usage#see-what-the-agents-did-over-time)).
- **Geteilt mit** (daneben, auf dem Smartphone darunter), sobald du das Projekt mit jemandem teilst: jede Person, mit ihren Initialen und dem, was sie zuletzt getan hat („Hat „Kapitel 3“ kommentiert · vor 2 Std.“, „Noch nicht geöffnet“). Klicke auf eine Person oder auf **Teilen**, um zu sehen und zu ändern, mit wem es geteilt ist (siehe [Ein Projekt mit anderen teilen](#share-a-project-with-people)).
- **Jede Sitzung hier** (daneben, auf dem Smartphone darunter): was jede Sitzung im Projekt bekommt.
  - **Ordner**: sein Ordner und wie viele weitere es nutzt (klicke darauf für den Tab **Dateien**).
  - **Richtlinien**: der Anfang seiner Richtlinien (klicke darauf für **Einstellungen**).
  - **Memory**: was es sich merkt, in einer Zeile: „12 Notizen · 8 Artikel · 5 Dokumente“, mit den Artikeln nur, solange sein Wiki-Memory eingeschaltet ist (klicke darauf für den Tab **Memory**).
  - **Skills**: wie viele es selbst hat.
  - **Beginnt als**: sein Agent.
- **Die Projekte, die es zusammenbringt**, bei einer Gruppe: jedes ihrer Projekte, mit der Anzahl seiner Sitzungen. Klicke auf eines, um es zu öffnen.
- **Woher es kam**, unter seinem Ordner in **Jede Sitzung hier**, bei einem Projekt, das von einem anderen Computer gesendet wurde: „Kopiert von Laptop · 27. Nov.“ oder „Verschoben von Laptop · 27. Nov.“. Ein Projekt, das synchron gehalten oder über einen gemeinsamen Ordner verknüpft wird, sagt das stattdessen unter seinem Namen (siehe [Die Synchronisierung ansehen und steuern](#see-and-control-the-syncing)).

### Dateien

Die Dateien des Projekts: die Dinge, die darin behalten wurden, sein Ordner und die anderen Ordner, mit denen es arbeitet. Der Tab zeigt einen Ordner so wie die [Seite „Dateien“](/guide/files-git#browse-a-folder): öffnen, mehrere auswählen, ziehen, dazu das Menü jeder Kachel und jeder Zeile. Eine Datei öffnet sich in einem Fenster über der Seite.

![Der Tab „Dateien“ eines Projekts: die Ordner, mit denen es arbeitet, was es behalten hat, und die Dateien seines Ordners als Kacheln mit ihren Bildern](images/projects-files.webp)

- Über dem Ordner steht für jeden ein Chip: der eigene Ordner des Projekts, mit dem Namen des Projekts, und jeder Ordner, mit dem es arbeitet, mit seinem Namen. Klicke auf einen, um ihn anzuzeigen.
- **Ordner hinzufügen** fügt einen Ordner von dir hinzu, mit dem das Projekt arbeiten soll, und zwar dort, wo er ist: Suche ihn nach Namen oder gib seinen Pfad ein. Es wird nichts kopiert. Bis zu 12.
- ✕ am Chip eines Ordners nimmt den Ordner aus dem Projekt; der Ordner selbst bleibt unverändert. Die Meldung hat **Rückgängig machen**.
- **In Dateien öffnen** öffnet den Ordner auf der Seite „Dateien“. In der Desktop-App zeigt **Im Finder anzeigen**, **Im Datei-Explorer anzeigen** oder **Im Ordner anzeigen** (im Menü des Projekts) ihn im Dateimanager des Systems.

**Kacheln und Liste.** Die Dateien erscheinen als Kacheln mit Bildern, es sei denn, du hast selbst **Als Liste** gewählt (der Schalter am Ende der Leiste merkt sich deine Wahl in diesem Browser). Jede Kachel hat oben ein Bild, ein kleines Abzeichen mit ihrer Art für Dokumente und Ähnliches (PDF, Word, Sheet, Slides, Notebook …), ihren Namen und wann sie sich geändert hat („Vor 2 Std. geändert“); ihr ⋯ erscheint, wenn du darauf zeigst.

Das Bild der Kachel hängt von der Datei ab:

| Datei | Ihr Bild |
|---|---|
| Bilder | das Bild selbst |
| Videos | ein Einzelbild |
| PDFs | die erste Seite |
| Word-, PowerPoint-, Excel- und OpenDocument-Dateien | die erste Seite, Folie oder die ersten Zellen |
| Webseiten und Notebooks | so, wie sie sich öffnen |
| Text-, Markdown-, Code-, CSV- und JSON-Dateien | die ersten Zeilen |
| Alles andere | das Symbol seiner Art |

Die Liste zeigt Bilder als kleine Vorschaubilder statt Symbole (siehe [Einen Ordner durchsuchen](/guide/files-git#browse-a-folder)).

**Was das Projekt behält.** Jede im Projekt behaltene Sache ist auch eine eigene Datei im Ordner des Projekts, benannt nach ihrem Titel: die Seiten, Designs, Folien, Dokumente, Tabellen, LaTeX-Dokumente, Notebooks und Diagramme, die Agenten gemacht und du behalten hast, gespeicherte Webseiten sowie Bilder, Videos und Töne, die du behalten hast.

Sie erscheint im Raster zwischen den anderen Dateien, in dem Ordner, in dem ihre Datei liegt, mit einem Abzeichen, das sagt, was es ist, und ein Klick öffnet sie in ihrem eigenen Editor oder Viewer (siehe [Behaltene Dinge sind auch Dateien](/guide/files-git#kept-things-are-files-too)).

Boards, deren Karten live sind, und alles andere ohne eigene Datei erscheinen oben im eigenen Ordner des Projekts (nicht in seinen Unterordnern und nicht in den Ordnern, mit denen es arbeitet), nach den Ordnern und vor den Dateien, das neueste zuerst:

- Jedes zeigt sein Bild und darauf seine Art.
- Sein ⋯-Menü enthält, was dazu passt, etwa **Bearbeiten**, **Umbenennen**, **Mit anderen teilen**, **In ein anderes Projekt verschieben**, **Duplizieren** und **Löschen**.
- Das Feld **Suchen in** über ihnen filtert sie zusammen mit den Dateien.

Was du in einer Sitzung ohne Projekt behältst, bleibt bei dieser Unterhaltung (siehe [Eine Seite behalten](/guide/library#keep-a-page)).

**Dateien hinzufügen.**

- **Hochladen** in der Leiste lädt Dateien unverändert in den angezeigten Ordner hoch; sein Pfeil (**Weitere Möglichkeiten zum Hochladen**) enthält **Dateien hochladen** und **Ordner hochladen**, was den Ordner mit seinen Dateien mitbringt. Eine Word-, Tabellen- oder LaTeX-Datei öffnet sich in den eigenen Editoren der App, wie auf der Seite „Dateien“.
- Ziehe Dateien oder Ordner von deinem Computer an eine beliebige Stelle des Tabs: „Ablegen, um zu „Abschlussarbeit“ hinzuzufügen“ erscheint, solange sie darüber sind. Auf dem Smartphone enthält das runde **+** unten (**Zu diesem Ordner hinzufügen**) dieselben Einträge.
- **Neu** enthält **Neuer Ordner**, **Neue Datei** und **Neues Notebook**, **Dateien hochladen** und **Ordner hochladen**.
  - Darunter stehen die Dinge, die die App macht: **Dokument**, **Folien**, **Tabelle**, **Seite**, **Design**, **LaTeX**, **Diagramm**, **Board** und **Bild**. Jedes öffnet den Dialog „Neu“ für diese Art, mit diesem Projekt als Auswahl (siehe [Eine Seite erstellen](/guide/library#make-a-page)).
  - Ist ein Ordner innerhalb des Projektordners geöffnet, wird die neue Sache in diesem Ordner erstellt.

Um Dateien von anderswo in der App hinzuzufügen, nutze **Zu einem Projekt hinzufügen** auf der Seite „Dateien“, im Fenster einer Datei oder auf den Dateikarten eines Agenten: Eine Datei wird in den Ordner des Projekts kopiert (oder in einen Ordner darin, den du wählst), ein Ordner kommt zu denen, mit denen es arbeitet (siehe [Dateien zu einem Projekt hinzufügen](/guide/files-git#add-files-to-a-project)).

### Spiel

Öffne in einem einzelnen Projekt den Tab **Spiel**. Hydor sucht in den Projektdateien nach Spiel-Engines und Browser-Builds. Unter **Werkzeuge** kannst du einen Editor verbinden. Kostenpflichtige Dienste richtest du bei Bedarf separat ein.

Das Plugin **Game development** ist standardmäßig eingeschaltet. Seine Skills stehen Agenten automatisch zur Verfügung. Hydor lädt die MCP-Werkzeuge des Plugins beim Start des Agenten, wenn du ihn bittest, ein Spiel zu entwickeln, oder wenn Hydor das aktuelle Projekt als Spielprojekt erkennt. Wenn du das Plugin unter **Plugins** ausschaltest oder entfernst, merkt sich Hydor deine Wahl.

- Unter **Abspielen** kannst du einen Browser-Build öffnen oder ein spielbares HTML-Beispiel mit Phaser (2D) oder Three.js (3D) erstellen. Beide Beispiele laden ihre Engine vom CDN jsDelivr. Mit **Änderungen speichern** behältst du Geschwindigkeit und Startwert des Beispiels bei. Solange die Vorschau geöffnet ist, kannst du die Änderung rückgängig machen.
- Wenn der Build seinen Spielzustand meldet, kannst du pausieren und bildweise weiterschalten. Wähle **Aufnahme**, um deine Eingaben aufzuzeichnen, spiele eine Runde und wähle dann **Aufnahme stoppen** und **Test speichern**. Wenn du einen Checkpoint wiederherstellst, setzt du nur den Zustand des laufenden Spiels zurück.
- Unter **Tests** kannst du einen gespeicherten Test mit dem ursprünglichen Build wiederholen. Du siehst, ob die Szenenobjekte im letzten Frame mit der Aufnahme übereinstimmen.
- Unter **Assets** siehst du eine Vorschau von glTF- und GLB-Modellen mit eingebetteten Ressourcen. Zerlege ein Sprite-Sheet in Einzelbilder und blende das jeweils vorherige Bild zum Vergleich ein. Du kannst auch Fragment-Shader ausprobieren und Audio oder Video abspielen. Bei textbasierten Szenen und Prefabs aus Godot und Unity kannst du ein Objekt auswählen und seine Eigenschaften ansehen.
- Unter **Design** erstellst oder öffnest du `GAME.md` für die Steuerung, Bildreferenzen und Ziele deiner Spieltests.

### Memory

Was das Projekt sich merkt, in einer Liste: seine Notizen, die Artikel seines Wikis, seine Dokumente und seine Erkenntnisse. Ein Suchfeld oben durchsucht alles auf einmal, **Hinzufügen** legt eine Notiz, Dateien oder einen Ordner ab, der aktuell gehalten wird, und die Chips **Alle**, **Notizen**, **Wiki**, **Dokumente** und **Erkenntnisse** grenzen die Liste ein.

Klicke auf eine Zeile, um sie rechts zu öffnen (auf dem Smartphone nimmt sie den Platz der Liste ein). Ein Link zu einem Chip öffnet das Projekt mit diesem Chip, ebenso die alten Adressen der Tabs „Wissen“ und „LLM-Wiki“.

![Der Tab „Memory“ eines Projekts: seine Notizen, Wiki-Artikel, Dokumente und Erkenntnisse in einer Liste](images/projects-memory.webp)

- **Notizen**: die Memory-Notizen, die Agenten über das Projekt behalten haben, so wie [Einstellungen → Memory](/settings?s=memory) sie auflistet, mit dem Profil des Projekts zuerst. Es sind die kurzen Fakten, mit denen jede Sitzung im Projekt beginnt (siehe [Memory](/guide/memory)).
- **Wiki**: die Artikel und Quellen des Wiki-Memorys des Projekts, zum Lesen. Agenten schreiben es; du liest es hier. Das **⋯**-Menü enthält seine Jobs und **Wiki-Updates…** (siehe [Wiki-Memory](/guide/wiki-memory#a-projects-memory-tab)).
- **Dokumente**: die eigenen Dokumente des Projekts, die nur seine Sitzungen durchsuchen, und die Ordner, die es aktuell hält. Siehe [Einem Projekt eigene Dokumente geben](#give-a-project-documents-of-its-own).
  - Neue und geänderte Dokumente aktualisieren auch die Notizen und das Wiki des Projekts, solange Wiki-Memory und **Aus neuen Dokumenten lernen** eingeschaltet sind (siehe [Aus neuen Dokumenten lernen](/guide/wiki-memory#learn-from-new-documents)).
  - Hat ein Projekt mehr Dokumente, als sein Wiki liest (anfangs 100), liest das Wiki die angehefteten, die von Agenten am meisten genutzten und die neuesten, bis zu dieser Zahl, und der Chip sagt es: „Sein Wiki liest 100 seiner 240 Dokumente: die angehefteten, die am meisten genutzten und die neuesten. Agenten durchsuchen alle.“
  - Klicke auf ein Dokument und schalte **Ins Wiki-Memory einlesen** ein, um es anzuheften (siehe [Wenn ein Projekt zu viele Dokumente hat](/guide/wiki-memory#when-a-project-has-too-many-documents)).
- **Erkenntnisse**: was das Projekt ausprobiert hat und was daraus wurde, Sackgassen eingeschlossen, jeweils mit Urteil und Belegen (siehe [Erkenntnisse](/guide/memory#findings-what-was-tried-and-what-came-of-it)).

### Research

Ein Projekt, in dem es Research gibt, hat diesen Tab nach **Memory**, sobald es etwas davon hat (Testläufe eines Befehls zählen nicht):

- Läufe von [Experimenten](/guide/experiments), die in seinem Ordner oder darunter gestartet wurden,
- eine [Erkenntnis](/guide/memory#findings-what-was-tried-and-what-came-of-it) des Projekts oder
- eine [Evaluation](/guide/experiments#evaluations-keeping-score-the-same-way) in seinem Ordner (eine Evolution gehört zu ihrer Evaluation).

Der Tab ist ein Morgenüberblick darüber, was deine Agenten getan haben und was dich braucht, von oben nach unten. Er aktualisiert sich von selbst, während du ihn ansiehst, wenn sich Läufe ändern und alle 30 Sekunden.

![Der Research-Tab eines Projekts: was auf dich wartet, was zuletzt passiert ist und wo jede Evaluation steht](images/projects-research.webp)

- **Wartet auf dich**: Karten, höchstens drei, dann **N weitere**; ist nichts offen, steht dort „Nichts wartet auf dich.“ Was Läufe aufhält (Läufe, die an deinem Limit für die GPU-Stunden der Agenten angehalten wurden, dann versiegelte Dateien, die abweichen), steht zuerst, danach der Rest, das Neueste zuerst.
  - **Läufe, die an deinem [Limit für die GPU-Stunden der Agenten](/guide/experiments#what-agents-may-use-gpu-hours) angehalten wurden**: „3 Läufe warten: Die Agenten haben die 100 GPU-Stunden verbraucht, die du in sieben Tagen erlaubst“, mit **Laufen lassen** (diese Läufe, über das Limit hinaus) und **Limit ändern …**. Eine Suche, die an diesem Limit angehalten wurde, hat eine eigene Karte mit **Laufen lassen** (die ganze Suche) und **Öffnen**.
  - Eine Frage, Genehmigung oder ein Formular, die ein Agent im Projekt gestellt hat: die Frage, wann sie gestellt wurde und in welcher Sitzung. Eine Frage mit ein paar Einzelauswahlen zeigt sie als Buttons, die sie sofort beantworten; **In der Sitzung antworten** öffnet die Sitzung für alles andere.
  - Ein Ziel, das auf dich wartet (seine Prüfungen sollen zustimmen, etwas, das nur du geben kannst, eine Pause, eine Frage): **In der Sitzung antworten** oder **Sitzung öffnen**.
  - **Die versiegelten Dateien einer Evaluation weichen ab**: wie viele Dateien, mit **Änderungen anzeigen** (die eigene Änderungsliste der Evaluation, in der du sie zurücksetzen oder erneut versiegeln kannst).
  - **Die Baseline einer Evaluation messen**, die noch keine hat: **Baseline messen** reiht ihre Läufe ein, wie auf der Seite der Evaluation; **Öffnen** zeigt die Evaluation.
  - **Abschlusstest ausführen?**, wenn ein Ziel seine Bewertung erreicht hat und der Abschlusstest der Evaluation seitdem nicht gelaufen ist: **Abschlusstest ausführen …** fragt nach, wie es auch die Seite der Evaluation tut, bevor etwas startet; **Noch nicht** blendet die Karte aus, bis die Evaluation eine neue beste Bewertung hat. Agenten führen den Abschlusstest nie aus und sehen seine Zahlen nie.
  - **Eine Suche, die die App angehalten hat** (eine Evolution, mit ihrem Grund): **Fortsetzen** macht weiter, **Öffnen** zeigt die Suche.
- **Seit deinem letzten Besuch**, rechts mit der Angabe, wann das war; bei einem ersten Besuch **Die letzten sieben Tage**. Das Neueste zuerst, sechs Zeilen, dann **N weitere anzeigen**, unter den Namen der Tage, wenn es sich über mehr als einen Tag erstreckt.
  - Erkenntnisse, die seitdem festgehalten wurden (mit ihrem Urteil wie in Memory; klicke eine an, um sie dort zu lesen).
  - Die Läufe, die seitdem geendet haben: eine Zeile pro Experiment, benannt nach seinem Titel, wenn es einen hat; und eine weitere mit **Läufe ansehen**, wenn mehrere aus demselben Grund fehlgeschlagen sind: „4 Läufe hatten nicht genug Speicher bei Batches mit 4096, jedes Mal dieselbe Einstellung“.
  - Suchen, die weitere Versionen ausprobiert haben, Runden, die ein Ziel abgeschlossen hat, und eine neue beste Bewertung.
  - Ein fehlgeschlagener Lauf, der durch einen Versuch erneut gestartet wurde, der dann abgeschlossen wurde, braucht keinen Blick: Die Zeile seines Experiments sagt „2 fehlgeschlagen und erneut gestartet“, und er zählt nicht zu den Fehlschlägen.
  - Archivierte Läufe werden hier und im Rest des Tabs weggelassen.
  - Was neu ist, bleibt für diesen Besuch markiert; dein nächster Besuch beginnt ab jetzt.
- **Wo es steht**, für jede Evaluation des Projekts (Chips wechseln zwischen ihnen, die zuletzt bewertete zuerst): wie ihr bestes Ergebnis zur Baseline steht, in den eigenen Worten der Evaluation, und ob der Abschlusstest gelaufen ist, dann ein Diagramm aller Bewertungen im Zeitverlauf.
  - Das Diagramm hat einen Punkt für jede Bewertung, die bisher beste als Treppenlinie, die Baseline gestrichelt, fehlgeschlagene Bewertungen als kleine rote Markierungen am unteren Rand, jede Stufe benannt nach dem, was gemessen wurde (der Titel des Commits, sonst der Branch; auf einem Smartphone nur das aktuell Beste).
  - Klicke einen Punkt an, um diese Bewertung zu sehen. Eine Stufe wird nur benannt, wenn ihr Name Platz hat, und ein langer Name wird gekürzt.
  - Darunter: **Am besten**, **Baseline**, **Bewertungen** und **Erkenntnisse** (klicke darauf, um sie in Memory zu öffnen).
  - Ein Projekt ohne Evaluation zeigt „Dieses Projekt hat noch keine Möglichkeit, Punkte zu zählen“, mit **Neue Evaluation …** (der Evaluationseditor für diesen Ordner) und **Einen Agenten bitten, eine einzurichten** (eine neue Sitzung im Projekt mit der geschriebenen, aber nicht gesendeten Bitte).
- **Aktive und wartende Läufe**, mit einem Link zu **Experimente**: die Läufe des Projekts, die laufen (wie weit, und etwa wie lange es noch dauert, wo die App es weiß) und warten (auf eine GPU, einen freien Platz, die Warteschlange des Clusters oder die Nacht; „startet gegen 14:20“, wo die App es sagen kann), Suchen und Ziele in Arbeit.
  - Mehr als vier Zeilen werden zu Zählungen zusammengefasst, etwa „9 Läufe warten auf eine GPU“.
- **Diese Woche**: GPU-Stunden der Läufe des Projekts in den letzten sieben Tagen (GPUs mal gelaufene Stunden) und was die Modelle seiner Sitzungen zu API-Preisen gekostet haben, mit der Zahl der Sitzungen.
  - Wenn du die [GPU-Stunden der Agenten begrenzt](/guide/experiments#what-agents-may-use-gpu-hours), zeigen die Stunden stattdessen, was die Läufe aller Agenten auf diesem Computer von diesem Limit verbraucht haben („61 von 100 GPU-Stunden“), mit einem dünnen Balken.

### Skills

Jeder Skill, den die Sitzungen des Projekts bekommen: seine eigenen, die deiner Skill-Bibliothek sowie die von Claude Code und Codex, jeweils mit einem Schalter nur für dieses Projekt. Siehe [Einem Projekt eigene Skills geben](#give-a-project-skills-of-its-own).

### Agenten

Die Agenten, die nur in diesem Projekt arbeiten, als Team: für jeden, was ihn startet (**Du fragst** und seine Zeitpläne mit dem nächsten Ausführungszeitpunkt) und darunter die Agenten, an die er Arbeit weitergibt, durch Linien verbunden.

- Klicke einen Agenten an, um ihn neben dem Board zu sehen: wo er arbeitet, womit er denkt, was er darf, wer ihn fragt und was er in diesem Monat ausgegeben hat, mit **Sitzung starten** (in diesem Projekt) und **Öffnen** (seine Seite).
- Unter dem Board listet **Auch hier angeboten, aus Überall** die Agenten auf, die überall arbeiten.
- **Neuer Agent hier** erstellt einen, der in diesem Projekt arbeitet (siehe [Agenten](/guide/agents)).

Ein Projekt kann einen eigens für es erstellten Agenten haben, mit **Ein Agent dafür**, wenn du das Projekt erstellst, oder mit **Einen für dieses Projekt erstellen** in diesem Tab, solange es keinen hat:

- Wenn das Projekt genug über sich sagt (worum es geht und seine Richtlinien oder eine README oder Agentennotizen in seinem Ordner), entwirft das Hilfsmodell einen darauf zugeschnittenen Agenten, ausgehend von der Vorlage für seine Art.
- Wenn es wenig sagt, ist der Agent die Vorlage für seine Art, aus dem, was sein Ordner enthält, oder aus den Worten, mit denen es beschrieben wurde (die Tabelle unten).
- Gibt es nichts, woran man sich halten kann, ist es der Standard-Projektagent.

| Das Projekt handelt von | Sein Agent |
|---|---|
| Software | ein Entwickler |
| Einer Website | ein Webentwickler |
| Machine-Learning-Experimenten | ein ML-Forscher |
| Daten | ein Analyst |
| Einem Paper in LaTeX | ein Paper-Schreiber |
| Papers und Berichten zum Lesen | ein Forscher |
| Dokumenten | ein Schriftsteller |
| Bildern und Videos | ein Designer |
| Folien | ein Präsentator |

Der Agent trägt den Namen des Projekts („Shop-Entwickler“) und arbeitet nur in diesem Projekt und seinem Ordner. Neue Sitzungen nutzen diesen Agenten, sofern das Projekt keinen anderen vorgibt. Du kannst ihn wie jeden deiner Agenten ändern. Erstellst du ein Projekt auf der Startseite, wählt **Optionen → Agent** den Projektagenten aus, sobald er bereit ist. Eine zwischenzeitliche Auswahl bleibt bestehen.

### Regeln

Was jede Sitzung im Projekt tun darf: seine eigenen Regeln, zusammen mit den Regeln für jede Sitzung aufbewahrt (die strengste gewinnt), unter **Regeln**. Schreibe eine neue unter **Neue Regel** und drücke **Regel erstellen**: Hydor zeigt sie dir mit Schritten zurück, auf die sie zutreffen würde und auf die nicht, bevor du speicherst. **Regel testen** zeigt, was die Regeln mit einem Schritt in diesem Projekt tun würden. Siehe [Regeln: was Agenten tun dürfen](/guide/sessions#rules-what-agents-may-do).

### Einstellungen

Alles zum Projekt selbst, in acht Teilen, jeweils mit einer Zeile dazu, wofür er da ist:

![Der Einstellungen-Tab eines Projekts: sein Name und seine Farbe, Richtlinien, Benachrichtigungen, wie seine Sitzungen starten und Wiki-Memory](images/projects-settings.webp)

- **Das Projekt**: sein **Name** (neben seinem Zeichen, in der gewählten Farbe), **Worum es geht** und **Seine Farbe**.
- **Agentenrichtlinien**: seine **Agentenrichtlinien**, wie beim Erstellen.
- **Titel seiner Sitzungen**: Regeln in Worten dafür, wie seine Sitzungen benannt werden („Beginne mit der Ticketnummer, etwa PAY-123.“, „Schreibe Titel auf Griechisch.“), die zu den Regeln unter [Einstellungen → Allgemein → Titelregeln](/settings?s=general&find=Title%20rules) hinzukommen, wenn das Hilfsmodell eine Sitzung des Projekts benennt (siehe [Der Titel einer neuen Sitzung](/guide/sessions#start-a-session)). Sie werden mit dem Rest des Formulars gespeichert.
- **Benachrichtigungen**: **Alle**, **Nur wenn ich gebraucht werde** oder **Keine** für seine Sitzungen und für wie lange (**Eine Stunde lang**, **Bis morgen**, **Bis ich es ändere**). Es wird sofort gespeichert. Die eigene Wahl einer Sitzung hat Vorrang (siehe [Eine Sitzung oder ein Projekt stummschalten](/guide/inbox#mute-a-session-or-a-project)).
- **Agent beim Sitzungsstart**: unter **Neue Sitzungen starten mit** eine Auswahl zum Antippen:
  - **Auf der Startseite ausgewählter Agent** (Standard): Die Startseite behält den Agenten, den du im Projekt gewählt hast, Allgemein, bis du einen anderen wählst.
  - Einer deiner Agenten, eingebaut oder selbst erstellt. Ein Projekt, in dem du noch nichts gewählt hast, öffnet sich dann auf der Startseite mit diesem Agenten.
- **Wiki-Memory**: ob das Projekt ein Wiki aus Artikeln zu seinen Dokumenten und seiner Arbeit führt: **Wie in den Einstellungen (ein)** (oder **(aus)**, je nachdem, wie der Standard gerade ist), **Ein** oder **Aus**. Es wird sofort gespeichert.
  - [Einstellungen → Memory](/settings?s=memory&find=Wiki%20memory) enthält den Standard für jedes Projekt (siehe [Wiki-Memory](/guide/wiki-memory#turn-it-on-or-off)).
  - Darunter ist **Höchstzahl der Dokumente für sein Wiki** entweder **Wie in den Einstellungen (100)** oder **Eine eigene Zahl**: Bei einem Projekt mit mehr Dokumenten liest sein Wiki nur so viele (die angehefteten, die meistgenutzten und die neuesten), und Agenten durchsuchen alle (siehe [Wenn ein Projekt zu viele Dokumente hat](/guide/wiki-memory#when-a-project-has-too-many-documents)).
- **Für andere Projekte durchsuchbar**: ein Schalter, standardmäßig an, der für ein Projekt angezeigt wird, nicht für eine Gruppe.
  - Ein: Agenten in deinen anderen Projekten können die Notizen, das Wiki, die Dokumente und die Unterhaltungen dieses Projekts finden und lesen, wenn sie danach suchen (sie ändern sie nie).
  - Aus: Das Projekt bleibt für sich, und sie können es nicht. Seine eigenen Sitzungen sind nicht betroffen und können weiterhin in deine anderen Projekte schauen.
  - Es wird sofort gespeichert (siehe [Über ein Projekt hinaus suchen](/guide/memory#search-beyond-one-project)).
- **Die Projekte, die es zusammenbringt**: Wähle hier Projekte aus, um dieses Projekt zu einer Gruppe zu machen (siehe [Projekte in einer Gruppe zusammenbringen](#bring-projects-together-in-a-group)).

Sobald du etwas änderst, zeigt eine Leiste **Ungespeicherte Änderungen** mit **Änderungen rückgängig machen** und **Speichern**; sie bleibt beim Scrollen sichtbar. Ganz unten sagt **Projekt löschen**, was bestehen bleibt, mit der zugehörigen Schaltfläche.

## Einem Projekt eigene Skills geben

Skills sind schriftlich festgehaltene Methoden, die Agenten laden, wenn eine Aufgabe sie erfordert (siehe [Skills](/guide/skills)). Deine Skill-Bibliothek steht jeder Sitzung zur Verfügung; ein Projekt kann außerdem eigene Skills haben, die nur seine Sitzungen bekommen: wie seine Arbeit Schritt für Schritt erledigt wird. Zum Beispiel „Zitiere nach APA 7 und prüfe jede DOI“ für eine Abschlussarbeit oder „Zutaten in Gramm, dann nummerierte Schritte“ für ein Familienkochbuch.

Das Projekt kann außerdem jeden Skill für seine eigenen Sitzungen ein- oder ausschalten. Beides findest du im Tab **Skills** des Projekts.

![Der Tab „Skills“ eines Projekts: zuerst die eigenen Skills, dann die der Bibliothek, jeweils mit einem Schalter für dieses Projekt](images/projects-skills.webp)

Der Tab listet jeden Skill auf, den die Sitzungen des Projekts bekommen, in Gruppen wie unter [Einstellungen → Skills](/settings?s=skills), mit einem Suchfeld, **Neuer Skill**, dem Menü **⋯** und den Filtern **Alle**, **Eigene**, **Eingebaut**, **Eigene**, **Von Plugins**, **Claude Code und Codex** und **Hier geändert**. Die eigenen Skills des Projekts stehen zuerst unter **Eigene**; solange es noch keine gibt, erklärt diese Gruppe, wofür sie gedacht sind, und zeigt **Neuer Skill**.

**Neuer Skill** öffnet ein Fenster mit drei Feldern, danach folgt **Skill hinzufügen**:

- **Name**: Kleingeschriebene Wörter mit Bindestrichen, zum Beispiel `citation-style`. Leerzeichen und Großbuchstaben werden dazu umgewandelt, sobald du das Feld verlässt. Agenten kennen den Skill unter diesem Namen.
- **Einsatzzweck**: eine Zeile, zum Beispiel „Verwenden, wenn in der Abschlussarbeit eine Quelle zitiert wird“. Agenten sehen sie in jeder Sitzung des Projekts und lesen den Rest des Skills nur, wenn eine Aufgabe passt.
- **Der Skill**: die Schritte in der richtigen Reihenfolge, die Prüfungen und die Fehler, die du vermeiden solltest, in Markdown.

Um einen Skill deiner Bibliothek nur für dieses Projekt zu ändern, öffne ihn im Tab und klicke auf **Für dieses Projekt ändern**: Er wird mit seinen anderen Dateien (Beispiele, Skripte) ins Projekt kopiert, und das Fenster zum Ändern öffnet sich. Der Skill der Bibliothek bleibt für alle anderen Sitzungen unverändert.

Ein Skill braucht einen Namen mit 2 bis 64 Zeichen, eine Zeile zum Einsatzzweck mit mindestens 10 Zeichen und Schritte, die aus mehr als ein paar Wörtern bestehen; der gesamte Skill darf höchstens 20.000 Zeichen enthalten. Ein Skill, der aussieht, als enthielte er ein Passwort, einen Key oder ein Token, wird abgelehnt: Schreibe stattdessen hinein, wo das Geheimnis aufbewahrt wird.

### Einen Skill für dieses Projekt ein- oder ausschalten

Jeder Skill im Tab hat am Ende seiner Zeile einen Schalter: die Skills deiner Bibliothek (eingebaute, deine eigenen und die deiner Plugins), die eigenen des Projekts sowie die von Claude Code und Codex. Ein Schalter hier gilt nur für die Sitzungen dieses Projekts; die Schalter unter [Einstellungen → Skills](/settings?s=skills) gelten für alle anderen Sitzungen.

- Ein Skill, der anders geschaltet ist als in den Einstellungen, zeigt **Hier aktiviert** oder **Hier deaktiviert**, und der Filter **Hier geändert** zeigt nur diese. Ein Skill, der in den Einstellungen ausgeschaltet ist, wird als **Aus** angezeigt: Schalte ihn ein, um ihn nur in diesem Projekt zu verwenden.
- In seinem Fenster zeigt ein hier umgeschalteter Skill, was die Einstellungen für alle anderen Sitzungen vorgeben, und mit **Einstellungen übernehmen** kehrst du dazu zurück. Den Schalter von Hand zurückzustellen bewirkt dasselbe.
- Im Menü **⋯**:
  - **Alle Skills einschalten** und **Alle Skills ausschalten** schalten nach einer Bestätigung jeden Skill ein oder aus, den der Tab für dieses Projekt auflistet.
  - **Standardeinstellungen für alle Skills übernehmen** setzt nach einer Bestätigung jeden Skill auf das zurück, was die Einstellungen vorgeben.
  - **Standard-Skill-Einstellungen für alle Projekte ändern** öffnet Einstellungen → Skills.
  - Alle ein- oder auszuschalten betrifft jeden Skill im Tab, auch die, die die Filter ausblenden; später hinzugefügte Skills folgen ihrer üblichen Einstellung, und bereits laufende Sitzungen behalten ihre, bis sie neu starten.
  - Wenn die eigenen Skills von Codex nicht gelesen werden konnten, weist die Bestätigung darauf hin, und sie bleiben unverändert.

Eine neue Sitzung im Projekt bekommt die Schalter so, wie sie beim Start stehen; eine bereits laufende behält, womit sie gestartet ist. Custom übernimmt jedoch eine Änderung an den Skills der Bibliothek und den eigenen Skills des Projekts ab seinem nächsten Zug.

Die eigenen Skills von Claude Code und Codex werden für die Sitzungen des Projekts geschaltet, ohne die Einstellungen dieser Agenten zu ändern, und auch dafür folgt Custom diesen Schaltern. In Einstellungen → Skills zeigt ein Skill, den ein Projekt anders schaltet, das in seiner Zeile an („Aus in Abschlussarbeit“).

### Die Liste der Skills eines Projekts

Jeder eigene Skill des Projekts erscheint als Zeile: sein Name, wann er einzusetzen ist und wie oft Agenten im Projekt (und in Gruppen, die es zusammenbringen) ihn verwendet haben. Ein Skill mit dem Namen eines Skills in deiner Skill-Bibliothek trägt das Abzeichen **Anstelle des Skills der Bibliothek**: Die Sitzungen des Projekts bekommen ihn statt des Skills der Bibliothek.

- Klicke ihn an, um den Skill und seinen **Verlauf** der Änderungen zu lesen. Mit **Ändern** unten in diesem Fenster bearbeitest du Name, Einsatzzweck und Text: Ein neuer Name behält die anderen Dateien, den Verlauf und den Schalter.
- **Entfernen** im selben Fenster entfernt ihn nach einer Bestätigung. Die Sitzungen des Projekts sehen ihn dann nicht mehr oder bekommen wieder den Skill der Bibliothek mit diesem Namen. Entfernte Skills stehen unter der Liste nach **Entfernt:**: Klicke einen an, um ihn so wiederherzustellen, wie er war.

In einer Gruppe folgen die eigenen Skills jedes Projekts, das sie zusammenbringt, unter dem Namen dieses Projekts: Die Sitzungen der Gruppe bekommen sie ebenfalls. Ändere sie in den Details dieses Projekts. Die eigenen Skills von Claude Code und Codex werden für den Ordner des Projekts aufgelistet: deine und die in diesem Ordner (bei Claude Code in dessen `.claude/skills`).

### Wie Agenten sie bekommen

Jede Sitzung mit Claude Code, Codex und Custom, die im Projekt gestartet wird, bekommt dessen Skills zusammen mit deiner Skill-Bibliothek, so wie das Projekt sie schaltet:

- **Claude Code**: im selben Plugin namens „hydor“ (hydor:citation-style).
- **Codex**: im selben zusätzlichen Skill-Ordner.
- **Custom**: in seiner Skill-Liste.

Dem Agenten wird außerdem gesagt, welche Skills die des Projekts sind und dass er einen verwenden soll, wenn er zur Aufgabe passt. Bei Custom gilt ein Skill, den du hinzufügst oder änderst, ab dem nächsten Zug; bei Claude Code und Codex ab der nächsten Sitzung.

Die Skills werden im Datenordner der App gespeichert, nicht im Ordner des Projekts, sodass deine Dateien unverändert bleiben. Die Sitzungen einer Gruppe bekommen außerdem die Skills der Projekte, die sie zusammenbringt (siehe [Was Sitzungen in einer Gruppe bekommen](#what-sessions-in-a-group-get)).

### Skills, die Agenten in einem Projekt vorschlagen

Nach einer Aufgabe, die echten Aufwand erforderte, kann ein Agent vorschlagen, seine Methode als Skill zu behalten oder einen befolgten Skill zu verbessern, und du genehmigst, bearbeitest oder verwirfst den Vorschlag (siehe [Einen vorgeschlagenen Skill genehmigen, bearbeiten oder verwerfen](/guide/skills#approve-edit-or-dismiss-a-proposed-skill)). Wenn die Sitzung in einem Projekt läuft, fragt die Karte unter **Speichern für**, wo er gespeichert werden soll:

- **Für alle Sitzungen**: in deiner Skill-Bibliothek, wie außerhalb eines Projekts;
- der Name des Projekts: nur in den Skills des Projekts. Bei einer Verbesserung eines Skills der Bibliothek bekommt das Projekt eine eigene Version mit der Änderung, und die der Bibliothek bleibt, wie sie war.

Der Agent schlägt eine der beiden Möglichkeiten vor; du wählst, bevor du genehmigst. Bei einer Verbesserung eines eigenen Skills des Projekts gibt es keine Wahl: Er bleibt Eigentum des Projekts.

## Ein Projekt ändern

Öffne die Details des Projekts, gehe zum Tab **Einstellungen**, ändere, was du möchtest, und klicke auf **Speichern**. Sitzungen, die du ab dann im Projekt startest, bekommen den neuen Namen, die neue Beschreibung und die neuen Richtlinien. Ein neuer Agent übernimmt sie, wenn du das Projekt das nächste Mal auf der Startseite auswählst oder in seinen Details auf **Neue Sitzung** klickst. Der Ordner des Projekts bleibt derselbe: Er lässt sich nicht in einen anderen Ordner verschieben.

## Ein Projekt löschen

1. Öffne die Details des Projekts und klicke oben auf **Mehr** (⋯) oder gehe zum Tab **Einstellungen**.
2. Klicke auf **Projekt löschen**.
3. Die App fragt: „Projekt *Name* löschen?“ Klicke auf **Löschen**. Bei einem Projekt, das Hydor gefunden hat, kommt hinzu: „Hydor hat es in den Sitzungen von Claude Code gefunden und legt es nicht erneut an.“ (oder Codex bzw. Claude Code und Codex).

Beim Löschen eines Projekts bleibt alles erhalten, was darin war:

- **App-Ordner** und die Dateien darin bleiben, wo sie sind, ebenso die Ordner, mit denen es gearbeitet hat.
- **Sein Ordner kommt auf die Liste „Kein Projekt“**: Hydor schlägt ihn nicht wieder vor und macht ihn nicht von selbst wieder zu einem Projekt. Du kannst aber selbst weiterhin ein Projekt dafür anlegen (**Neues Projekt** → **In einem Ordner, den ich bereits habe**).
- **Seine Sitzungen** bleiben und gehören keinem Projekt mehr an.
- **Was es aufbewahrt hat** (Seiten, Designs, Dokumente, Bilder …) bleibt ohne Projekt erhalten: mit der Unterhaltung, die es erstellt hat, und das Suchfeld (Strg+K) findet es weiterhin. Auf seiner eigenen Seite gibt es **In ein Projekt verschieben**, um es in ein anderes zu legen. Die Dateien, die diese im Ordner des Projekts hatten, bleiben dort als normale Dateien.
- **Seine Dokumente** wandern ins Gemeinsame Wissen, sodass jede Sitzung sie ab dann durchsuchen kann. Um sie getrennt zu halten, verschiebe ihre Wissensdatenbank in ein anderes Projekt (siehe [Eine Wissensdatenbank umbenennen, verschieben, neu einlesen oder löschen](#rename-move-read-again-or-delete-a-knowledge-base)).
- **Seine Skills** wandern in deine Skill-Bibliothek, sodass jede Sitzung sie ab dann bekommt. Ein Skill, dessen Name in der Bibliothek schon vorhanden ist, bekommt hinter seinem Namen den Namen des Projekts: Das `research` des Projekts „Abschlussarbeit“ wird zu `research-thesis`.
- **In Memory gespeicherte Informationen** zu seinem Ordner bleiben erhalten: Notizen gehören zum Ordner, nicht zum Projekt.
- Es verlässt jede Gruppe, in der es war. Eine Gruppe, in der keines ihrer Projekte übrig bleibt, wird zu einem normalen Projekt.

## Projekte in einer Gruppe zusammenbringen

Eine Gruppe ist ein Projekt, das mehrere Projekte zusammenbringt, für Arbeit, die sich über sie erstreckt: zum Beispiel „Alles für die Abschlussarbeit“, das „Abschlussarbeit“ und „Lesenotizen“ einbindet. Sie hat alles, was ein Projekt hat: einen Namen, einen eigenen Ordner, Richtlinien, Dokumente, Skills und einen Agenten. Ihre Sitzungen arbeiten außerdem mit jedem Projekt, das sie zusammenbringt.

![Die Seite einer Gruppe: die Projekte, die sie zusammenbringt, mit ihren Sitzungen unter den eigenen Tabs der Gruppe](images/projects-group.webp)

### Was Sitzungen in einer Gruppe bekommen

- **Die Ordner der Projekte**: Claude Code kann in jedem davon wie in seinem eigenen Ordner arbeiten; andere Agenten erfahren, wo sich jeder befindet. Was eine Sitzung erstellt, landet im eigenen Ordner der Gruppe, sofern du nichts anderes sagst.
- **Die Richtlinien der Projekte**: nach den eigenen der Gruppe, jeweils mit dem Namen des Projekts, worum es geht, seinem Ordner und seinen Richtlinien.
- **Die Dokumente der Projekte**: Sie werden zusammen mit den eigenen Dokumenten der Gruppe und dem Gemeinsamen Wissen durchsucht (außer die Gruppe schaltet das Gemeinsame Wissen aus). Dem Agenten wird gesagt, aus welchem Projekt jede Wissensdatenbank stammt.
- **Die Skills der Projekte**, mit den eigenen der Gruppe und deiner Skill-Bibliothek. Wo zwei denselben Namen haben, kommt zuerst der eigene der Gruppe, dann der des Projekts, das sie zuerst eingebunden hat.
- **Memory** stammt aus dem eigenen Ordner der Gruppe. Die Notizen, die Agenten in jedem Projekt gespeichert haben, bleiben bei diesem Projekt.

### Eine Gruppe erstellen

1. Öffne auf der Seite „Projekte“ das ▾ neben **Neues Projekt** und wähle **Neue Gruppe von Projekten …** (dafür brauchst du zwei Projekte). Oder klicke in der Seitenleiste auf das **+** am Ende der Überschrift **Projekte** und wähle **Neue Gruppe von Projekten …**. Du brauchst mindestens ein Projekt zum Einbinden.
2. Gib in **Neue Gruppe von Projekten** einen **Name** ein, zum Beispiel „Arbeit“ oder „Alles für die Abschlussarbeit“.
3. Tippe unter **Die Projekte, die es zusammenbringt** auf jedes Projekt, das du einbinden möchtest; tippe erneut darauf, um es herauszunehmen. Wähle mindestens eines.
4. Fülle optional **Worum es geht** und die **Agentenrichtlinien** aus und wähle eine Farbe.
5. Klicke auf **Gruppe erstellen**. Wie ein Projekt bekommt sie einen eigenen Ordner für das, was darin entsteht, und ihre Details öffnen sich.

Du kannst auch ein bestehendes Projekt in eine Gruppe verwandeln: Wähle im Tab **Einstellungen** unter **Die Projekte, die es zusammenbringt** Projekte aus und klicke auf **Speichern**. Die Projekte einer Gruppe änderst du auf dieselbe Weise. Nimmst du alle heraus, ist sie wieder ein normales Projekt.

Der Tab **Memory** einer Gruppe listet unter dem Chip **Dokumente** außerdem **Ebenfalls durchsucht:** jedes Projekt auf, das sie zusammenbringt, mit der Anzahl seiner Dokumente. Klicke eines an, um die Dokumente dieses Projekts zu öffnen. Ihr Tab **Skills** zeigt auf dieselbe Weise **Auch die Skills der Projekte, die es zusammenbringt**.

### Limits

- Eine Gruppe bringt normale Projekte zusammen, keine anderen Gruppen: Gruppen sind nur eine Ebene tief. Ein Projekt, das in einer Gruppe ist, kann nicht selbst andere Projekte zusammenbringen; sein Tab „Einstellungen“ nennt stattdessen, in welcher Gruppe es ist.
- Ein Projekt kann in mehreren Gruppen sein.
- Eine Gruppe bringt höchstens 12 Projekte zusammen. Sobald 12 ausgewählt sind, lassen sich die übrigen nicht mehr antippen.

## Die Sitzungen eines Projekts in der Seitenleiste anzeigen

Die Seitenleiste gibt jedem Projekt eine eigene Gruppe unter seinem Namen und Zeichen, mit seinen neuesten Sitzungen; eine Sitzung, die gerade arbeitet, erscheint dort ebenfalls, neben **Aktiv**; der Stift am Ende der Gruppenüberschrift startet eine neue Sitzung im Projekt. Siehe [Die Sitzungsliste](/guide/start#the-session-list).

Ein Projekt kann dort eigene Ordner haben, um seine Sitzungen zu sortieren: Menü **⋯** → **Neuer Ordner**; sie erscheinen unter seiner Überschrift vor seinen übrigen Sitzungen. Siehe [Sitzungen in Ordnern sortieren](/guide/start#sort-sessions-into-folders). Beim Löschen eines Projekts werden seine Ordner entfernt; seine Sitzungen bleiben.

So listest du nur die Sitzungen eines Projekts auf:

1. Klicke oben in der Seitenleiste auf die Filterschaltfläche (**Sitzungen filtern und gruppieren**).
2. Unter **Projekt** enthält das Menü für jedes deiner Projekte mit Sitzungen einen Chip mit der Anzahl (darüber stehen **Agent** und **Ausführungsumgebung**; **Nach Ordner oder Projekt gruppieren** und **Neues Projekt …** stehen darunter). Wähle ein Projekt.

Die Sitzungsliste zeigt dann nur die Sitzungen dieses Projekts, nach Tagen sortiert, die Filterschaltfläche ist eingefärbt, solange ein Filter aktiv ist, und unter **Neue Sitzung** erscheint ein Chip mit dem Namen des Projekts: Klicke auf sein ×, um wieder alle Sitzungen zu sehen. Du kannst auch unter **Projekt** **Alle** wählen oder oben im Menü **Alles löschen**.

Die anderen Filter wirken gleichzeitig: Wähle einen Agenten unter **Agent** (oder ein Programm unter **Ausführungsumgebung**), um nur dessen Sitzungen im Projekt zu zeigen. Wird das Projekt gelöscht, zeigt die Liste wieder alle Sitzungen.

In den Details des Projekts bewirkt **Mehr** (⋯) → **Nur Projektsitzungen in der Seitenleiste** dasselbe, mit einem Häkchen, solange es aktiv ist; wähle es erneut, um wieder alle Sitzungen zu sehen.

Auf einem Smartphone öffnest du zuerst die Seitenleiste (eine Schublade).

## Ein Projekt mit anderen teilen

Du kannst Personen in ein Projekt einladen, etwa eine Betreuerin oder einen Betreuer und die Studierenden, die mit dir arbeiten, jeweils mit einem eigenen Link, oder du erstellst einen einzigen Link für alle, die ihn haben. Ohne dein Passwort sehen sie:

- die Dokumente des Projekts und seine Sitzungen,
- falls vorhanden, seine Ausführungen und seine Leseliste,
- wenn du das möchtest, die Dateien in seinem Ordner.

Das dürfen sie tun:

- Mit **Nur ansehen** schauen sie nur zu.
- Mit **Ansehen und kommentieren** kommentieren sie die Dokumente des Projekts unter ihrem eigenen Namen.
- Wenn du es erlaubst, ändern sie auch die Dokumente des Projekts.

Auf deine Agenten, deine Einstellungen oder deine anderen Projekte haben sie nie Zugriff, und auch nicht auf deine Dateien, es sei denn, du beziehst die Dateien des Projekts ein. Ein Link kann ein Passwort haben. Nur du und Admin-Konten können Links zum Teilen erstellen.

So teilst du etwas anderes:

- Eine einzelne Sache (ein Dokument, eine Seite, ein Bild, ein Video …): siehe [Mit anderen teilen](/guide/library#share-with-people).
- Eine einzelne Datei oder einen Ordner: siehe [Eine Datei oder einen Ordner teilen](/guide/files-git#share-a-file-or-a-folder).
- Jemanden, der ein Konto auf deinem Hydor hat, ohne Link: siehe [Einem Hydor-Konto Zugriff geben](#give-a-hydor-account-access).

![Der Teilen-Dialog für das Projekt „Thesis“: die Personen, mit denen es geteilt ist, was jede tun darf und bis wann](images/projects-share.webp)

### Jemanden einladen

1. Öffne die Details des Projekts und klicke oben auf **Mehr** (⋯), dann auf **Mit anderen teilen**.
2. Wähle unter **Link erstellen** entweder **Bestimmte Person** oder **Jeder mit dem Link**. Bei einer bestimmten Person gibst du den **Name der Person** ein: Ihre Kommentare und Änderungen erscheinen unter diesem Namen. Ein Link für jeden mit dem Link braucht keinen Namen: Wer ihn öffnet, kann einen eigenen Anzeigenamen eingeben, und Kommentare von jemandem, der das nicht getan hat, erscheinen als **Anonym**.
3. Lege fest, was sie tun dürfen:
   - **Nur ansehen**: Sie lesen alles, was das Projekt teilt, und können nichts kommentieren, ändern oder hinzufügen.
   - **Ansehen und kommentieren**: Sie kommentieren zusätzlich seine Dokumente, LaTeX-Dokumente, Folien, Tabellen und Seiten.
   - **Dokumente bearbeiten**: Sie ändern zusätzlich seine Dokumente, Tabellen, Folien, Seiten und Designs in den eigenen Editoren der App (bei einer Seite Text, Bilder und Layout, nie ihren Code) sowie seine LaTeX-Dokumente, wenn dieser Computer sie abgeschottet setzt (siehe [Was nie geteilt wird](#what-is-never-shared)). Wenn mehrere dasselbe Dokument geöffnet haben, bearbeiten sie es gemeinsam und live (siehe [Gemeinsam live bearbeiten](/guide/library#edit-together-live)).
4. Lege fest, wie lange der Link funktioniert: **Eine Woche**, **Einen Monat** oder **Bis du die Freigabe beendest**.
5. Wenn beim Öffnen des Links ein Passwort verlangt werden soll, gib eines unter **Passwort (optional)** ein. Setze ein Häkchen bei **Dateien des Projektordners einbeziehen**, damit sie auch die Dateien im Ordner des Projekts durchsuchen und herunterladen können (siehe [Was sie sehen](#what-they-see)).
6. Klicke auf **Link für diese Person erstellen** (bei „Jeder mit dem Link“ auf **Link erstellen**). Kopiere den Link mit der Kopieren-Schaltfläche und schicke ihn ab, oder klicke auf die QR-Code-Schaltfläche, um ihn als QR-Code für die Kamera eines Smartphones anzuzeigen.
   - Der Link wird nur jetzt angezeigt: Die App speichert nur einen Fingerabdruck davon und kann ihn deshalb nicht erneut anzeigen. Du kannst aber jederzeit einen neuen erstellen.

Auch ein Agent kann einen Link erstellen, jedes Mal mit deiner Zustimmung: „Teile mein Projekt Thesis mit Maria, damit sie kommentieren kann, für einen Monat.“

### Was sie sehen

Ihr Link öffnet das Projekt für sich allein, im Look der App, ohne etwas anderes von dir drumherum:

- Oben stehen das Zeichen des Projekts, sein Name und worum es geht. Rechts steht ihr eigener Name: Sein Menü zeigt, was sie tun dürfen und bis wann, und wer das Projekt mit ihnen geteilt hat. Außerdem enthält es **Sprache** (English, Deutsch, 中文, Ελληνικά) und **Design** (**Hell**, **Dunkel** oder **Geräteeinstellung übernehmen**) für ihren Browser.
- **Dokumente**: die Seiten, Dokumente, Folien, Tabellen, LaTeX-Dokumente und Notebooks des Projekts, jeweils mit ihrem Bild.
  - Eines öffnet sich zum Lesen so, wie seine eigene Adresse es zeigt (ein LaTeX-Dokument in Seiten gesetzt, sein Quelltext einen Klick entfernt), mit **Herunterladen** für seine Dateien: ein PDF, ein Word-Dokument, das LaTeX-Projekt und so weiter.
  - Mit **Dokumente bearbeiten** öffnen sich Dokumente, Tabellen, Folien, Seiten und Designs stattdessen in ihrem Editor.
- **Sitzungen**: die Sitzungen des Projekts, so wie ein [schreibgeschützter Link](/guide/devices#share-a-session-with-a-read-only-link) eine Sitzung zeigt: die Unterhaltung, die Schritte mit ihrem Namen, Dateiänderungen und Seiten, die der Agent gezeigt hat, und sie laufen mit, während ein Agent arbeitet. Nie die Ausgabe von Befehlen, das Denken des Agenten oder das, was ein Schritt bekommen hat. Eine vertrauliche Sitzung wird nie angezeigt.
- **Dateien**, wenn du **Dateien des Projektordners einbeziehen** angehakt hast: der Ordner des Projekts zum Durchsuchen und Herunterladen.
  - Textdateien öffnen sich zum Lesen und, mit **Dokumente bearbeiten**, auch zum Bearbeiten; dabei sehen alle, die eine geöffnet haben, die Änderungen und Cursor der anderen live.
  - Versteckte Dateien und Ordner (solche, die mit einem Punkt beginnen, etwa `.git`) und alles außerhalb des Projektordners werden nie angezeigt; eine Datei über 10 MB wird hier nicht geöffnet.
- **Ausführungen**, wenn das Projekt Experimente hat: Name, Verlauf und Zeitpunkt jeder Ausführung, ihre Metriken und ihre Einstellungen. Nie ihr Befehl, ihr Ordner, ihr Protokoll oder der Computer, auf dem sie lief.
- **Leseliste**, wenn deine Leselisten-App Paper für das Projekt enthält: der Titel jedes Papers (als Link darauf), seine Autoren, Veröffentlichungsort und Jahr, ob es gelesen ist, und seine Tags. Nie deine Notizen dazu oder seine Dateien.

Wer einen Link mit Passwort öffnet, wird zuerst danach gefragt: **Passwort erforderlich**, dann **Link-Passwort eingeben**. Unter ihrem Namen finden alle, die einen Link für jeden mit dem Link nutzen, **Dein Anzeigename**, zunächst mit **Anonym**, bis sie einen eingeben; unter diesem Namen erscheinen ihre Kommentare.

Die Seite aktualisiert sich von selbst, jede Minute, solange sie geöffnet ist. Agenten, die im Projekt arbeiten, erfahren, mit wem es geteilt ist und dass diese Personen seine Sitzungen lesen, damit sie Keys, Passwörter und private Angaben aus den Sitzungen heraushalten.

### Kommentare unter ihrem Namen

Bei einem Dokument, einem LaTeX-Dokument, Folien, einer Tabelle oder einer Seite zeigt **Kommentare** (daneben, auf einem Smartphone darüber) die Kommentare und ihre Antworten, jeweils unter dem Namen der Person, die sie geschrieben hat: ihre eigenen als **Du**, die eines Agenten als **Agent** und deine unter deinem Namen. Unten im Teilen-Dialog steht unter **Deine Kommentare erscheinen für sie unter dem Namen** dieser Name („Owner“, bis du ihn änderst); mit **Ändern** legst du einen anderen fest.

Um zu kommentieren, klicken sie auf **Kommentar hinzufügen** und fügen dann die Worte ein, auf die sich der Kommentar bezieht, aus dem Dokument kopiert, oder lassen sie weg, um das ganze Dokument zu kommentieren; bei Folien wählen sie die Folie aus, bei einer Tabelle das Blatt und die Zelle (etwa B4). Sie können auf jeden Kommentar antworten und einen Kommentar erledigen oder wieder öffnen, aber nur ihre eigenen ändern oder löschen. Mit **Dokumente bearbeiten** kommentieren sie im Editor selbst, so wie du.

In deinem eigenen Editor erscheinen ihre Kommentare unter ihrem Namen, und Agenten lesen und beantworten sie so wie deine: „Beantworte Marias Kommentare zu Kapitel 3.“ Agenten sind angewiesen, ihre Kommentare nur als Bitten zum Dokument zu verstehen und nichts anderes zu tun, worum jemand bittet (einen Befehl ausführen, eine Datei öffnen, jemandem schreiben), außer du bittest sie darum.

Wenn jemand kommentiert oder antwortet, erhältst du eine Benachrichtigung („Maria hat kommentiert: …“) und eine Zeile in deinem [Posteingang](/inbox) („Maria hat „Thesis, Kapitel 3“ kommentiert“), die bleibt, bis du oder ein Agent antwortet oder der Kommentar erledigt ist.

Jeder Kommentar wird als neue Version des Dokuments gespeichert; mehrere direkt aufeinanderfolgende werden als eine Version behalten. Wenn du das Dokument in seinem Editor speicherst, während Kommentare eingegangen sind, bleiben sie erhalten, an den Worten, auf die sie sich bezogen.

### Änderungen unter ihrem Namen

Mit **Dokumente bearbeiten** ist das, was sie speichern, eine neue Version des Dokuments, mit ihrem Namen in der Liste **Versionen**, und Agenten erfahren, wer es zuletzt geändert hat. Sie können nicht ändern, wer die Kommentare anderer geschrieben hat, und sie auch nicht löschen. Hat sich das Dokument geändert, seit sie es geöffnet haben, werden sie vor dem Speichern gefragt, ob ihre Version darübergelegt werden soll (die andere Version bleibt unter seinen Versionen erhalten).

### Freigabe ändern oder beenden

Im Teilen-Dialog listet **Geteilt mit** jede Person auf, mit dem, was sie tun darf, bis wann und was sie zuletzt getan hat. Ihr **Mehr** (⋯) enthält:

- **Nur ansehen**, **Ansehen und kommentieren** oder **Dokumente bearbeiten**: was sie tun dürfen, ab ihrem nächsten Klick.
- **Dateien des Projektordners einbeziehen**: ob sie auch die Dateien des Projekts sehen.
- **Passwort festlegen** (oder **Passwort ändern** und **Passwort entfernen**, wenn es eines gibt): Wer den Link öffnet, wird danach gefragt. Eine Zeile zeigt **Jeder mit dem Link**, **Passwortgeschützt** und **Dateien** dafür, was jeder Link hat.
- **Ab jetzt eine Woche lang**, **Ab jetzt einen Monat lang** oder **Bis du die Freigabe beendest**.
- **Neuen Link erstellen**: Ihr Link funktioniert sofort nicht mehr; schicke ihnen den neuen. Sie bleiben dieselbe Person, und ihre Kommentare bleiben ihre.
- **Freigabe beenden**: Ihr Link funktioniert sofort nicht mehr. Was sie geschrieben haben, bleibt unter ihrem Namen erhalten.

Ein Link, der abgelaufen ist, beendet wurde oder neu erstellt wurde, sagt das beim Öffnen („Dieser Link ist abgelaufen“, „Dieser Link wurde deaktiviert“), und sie können dich um einen neuen bitten.

### Einem Hydor-Konto Zugriff geben

Wenn du [Konten für andere Personen](/guide/app#give-other-people-accounts-of-their-own) angelegt hast, kannst du einer davon das Projekt ohne Link geben. Klicke im Teilen-Dialog auf **Hydor-Konten** (neben **Links teilen**; nur du als Admin siehst das), wähle unter **Konto auswählen …** ein Konto aus, lege fest, was es tun darf, und klicke auf **Zugriff erteilen**:

- **Ansicht**: Sie öffnen das Projekt und seine Dokumente, nur lesend.
- **Kommentar**: Sie kommentieren zusätzlich.
- **Bearbeiten**: Sie ändern zusätzlich seine Dokumente und die Dateien in seinem Ordner und, wenn ihr Konto Agenten nutzen darf, starten darin den App-eigenen Agenten.
- **Verwalten**: Sie teilen und ändern das Projekt zusätzlich so wie du.

**Konten mit Zugriff** listet jedes Konto mit seiner Stufe auf, die du sofort ändern kannst, und **Zugriff entziehen** nimmt ihn weg. Sie melden sich mit ihrem eigenen Benutzernamen und Passwort an und finden das Projekt in ihrer Seitenleiste. Gibt es noch kein Konto, steht im Tab „Noch keine Benutzerkonten“ mit einem Link zu **Einstellungen → Benutzer**.

### Was nie geteilt wird

- **Deine Agenten**: Personen mit einem Link können keine Sitzung starten oder steuern und einem Agenten nichts auftragen. Sie lesen Sitzungen und kommentieren Dokumente. (Ein Konto deines Hydor mit **Agenten in der Sandbox nutzen** kann den App-eigenen Agenten abgeschottet starten; siehe [Anderen Personen eigene Konten geben](/guide/app#give-other-people-accounts-of-their-own).)
- **Deine Dateien**: kein Ordner von dir, und der eigene Ordner des Projekts nur, wenn du **Dateien des Projektordners einbeziehen** angehakt hast, und dann ohne seine versteckten Dateien. Sonst nur das, was das Projekt selbst behält (seine Seiten, Dokumente, Bilder und Ähnliches), und seine Sitzungen, so wie schreibgeschützte Links sie zeigen.
- **Deine Einstellungen, deine anderen Projekte** und alles andere in der App. Der Link einer Gruppe zeigt die eigenen Dinge der Gruppe, nicht die der Projekte, die sie zusammenfasst.
- **Das Ausführen von irgendetwas**: Eine HTML-Seite (eine kleine App, ein Tracker) wird mit ihren Daten so gezeigt, wie sie sind, und was sie ändert, wird nicht behalten; ein Notebook zeigt seine Zellen und Ausgaben und läuft nie.
  - Mit **Dokumente bearbeiten** ändern sie Text, Bilder und Layout einer Seite, nie ihren Code (ihre Skripte und das, was beim Klicken ausgeführt wird).
  - LaTeX-Dokumente lassen sich über einen Link nur dort ändern, wo TeX abgeschottet durch bubblewrap läuft (Linux); anderswo lesen und kommentieren Personen sie nur.

Jeder Link ist ein langer Zufallscode, der ein Projekt für eine Person öffnet. Ein Code, der nichts öffnet, zählt als falsches Passwort von dem Ort, von dem er kam: Nach zehn davon in einer Stunde kann diese Adresse eine Stunde lang weder Links öffnen noch sich anmelden (siehe [Von einem anderen Gerät auf die App zugreifen](/guide/devices#reach-the-app-from-another-device)).

## Ein Projekt an einen anderen Computer senden

Wenn Hydor auf mehr als einem Computer läuft (siehe [Andere Computer in einer App nutzen](/guide/devices#use-other-machines-from-one-app)), kann ein Projekt von einem zum anderen gehen. Das geschieht in einem einzigen Dialog im Menü des Projekts, auf vier Arten:

| Art | Was passiert | Dateien |
|---|---|---|
| **Kopieren** | Eine Kopie geht dorthin; dieses Projekt bleibt unverändert. | Kopiert |
| **Synchron halten** | Eine Kopie geht dorthin, und eine Änderung auf einem von beiden erreicht das andere, solange beide Computer eingeschaltet sind. | Kopiert, dann synchron gehalten |
| **Verschieben** | Es geht endgültig dorthin und verlässt diesen Computer. | Kopiert, dann hier entfernt |
| **Gemeinsamen Ordner verwenden** | Die beiden Projekte werden verknüpft, für ein Projekt, dessen Ordner beide Computer bereits haben, auf einem NAS oder einem Netzlaufwerk. | Keine kopiert |

![Der Dialog „An einen anderen Computer senden“: der Zielcomputer, die Art des Sendens, was mitgeht und wohin es geht](images/projects-send.webp)

```mermaid
flowchart TD
  A[Ein Projekt auf einen anderen Computer bringen] --> B{Haben beide Computer den Ordner bereits}
  B -- Ja --> C[Gemeinsamen Ordner verwenden]
  B -- Nein --> D{Soll es hier bleiben}
  D -- Nein --> E[Verschieben]
  D -- Ja --> F{Sollen Änderungen in beide Richtungen gehen}
  F -- Ja --> G[Synchron halten]
  F -- Nein --> H[Kopieren]
```

Eine Kopie, ein Verschieben oder eine synchron gehaltene Kopie kommt vollständig auf dem anderen Computer an: seine Dateien mit ihrem Git-Verlauf, seine Skills, das, was Agenten sich darüber merken, sein Wiki, seine Dokumente, das, was es behalten hat, und seine Agenten.

Auf jedem Computer muss Hydor 0.120.0 oder neuer laufen; das Verknüpfen eines gemeinsamen Ordners erfordert auf beiden 0.129.0 oder neuer. Ein Computer mit einer älteren Version meldet das („… runs Hydor …: update it there to send projects to it“ bzw. „… to link a shared folder with it“); aktualisiere ihn von dort, wo du bist (siehe [Wenn ein Computer ein älteres Hydor hat](/guide/devices#when-a-machine-has-an-older-hydor)). Eine Gruppe von Projekten kann nicht gesendet oder verknüpft werden: Mach das für ihre Projekte einzeln.

### Dialog öffnen und Art wählen

1. Öffne die Details des Projekts und klicke oben auf **Mehr** (⋯), oder nutze das ⋯ auf der Karte des Projekts auf der Seite „Projekte“. Wähle **An anderen Computer senden …**. Der Eintrag erscheint, sobald es einen anderen Computer gibt, an den du senden kannst.
2. Wähle unter **An** den Computer. Jeder zeigt seinen Zustand; einer, der nicht antwortet, ist ausgegraut, mit dem Grund („Nicht erreichbar“, „Startet neu“).
   - Der Computer, auf dem du die App geöffnet hast, zählt auch, wenn das Projekt auf den Seiten eines anderen Computers liegt: Das Dialogfenster sendet von dem Computer, auf dessen Seiten du bist.
   - Auf den eigenen Seiten dieses Computers werden auch die Computer aufgelistet, die diesen hier nutzen, solange sie verbunden sind (siehe [An einen Computer senden, der diesen nutzt](#send-to-a-machine-that-uses-this-one)).
3. Wähle unter **Wie** eine Option:
   - **Kopieren**: Eine Kopie geht dorthin, und dieses Projekt bleibt unverändert.
   - **Synchron halten**: Eine Kopie geht dorthin, und eine Änderung an einem der beiden erreicht das andere, solange beide Computer eingeschaltet sind (siehe [Zwei Kopien synchron halten](#keep-two-copies-in-sync)).
     - Die Option ist ausgegraut („Einer der beiden muss dieser Computer sein“), wenn das Projekt auf einem deiner anderen Computer liegt und du es an einen weiteren sendest: Der Computer, auf dem du die App geöffnet hast, muss einer der beiden sein, denn er hält die Verknüpfung.
   - **Gemeinsamen Ordner verwenden**: Nichts wird kopiert, denn beide Computer haben den Ordner des Projekts schon. Die beiden Projekte werden verknüpft, und was Hydor von einem Projekt speichert, wird abgeglichen (siehe [Gemeinsamen Ordner verwenden](#use-a-shared-folder)).
     - Die Option ist genauso ausgegraut wie **Synchron halten** („Einer der beiden muss dieser Computer sein“), und bei einem Computer, der nur diesen hier nutzt („In Hydor auf … verknüpfen“).
   - **Verschieben**: Das Projekt geht dorthin und verlässt diesen Computer; sein Ordner kommt hier in den Papierkorb (siehe [Ein Projekt verschieben](#move-a-project)). Eine Zeile unter den Optionen weist darauf hin.
4. Bei **Kopieren**, **Synchron halten** und **Verschieben** schau dir **Was mitgeht** und **Wo auf …** (unten) an und klicke dann auf die Schaltfläche mit dem Namen deiner Wahl. Bei **Gemeinsamen Ordner verwenden** treten **App-Ordner auf …** und zwei kurze Listen an ihre Stelle (siehe [Gemeinsamen Ordner verwenden](#use-a-shared-folder)), und die Schaltfläche heißt **Verknüpfen**. Mit **Abbrechen** verlässt du das Dialogfenster, ohne etwas zu senden oder zu verknüpfen.

Bei einer Kopie, einem Verschieben und einer synchron gehaltenen Kopie fragt Hydor den Computer, auf dem das Projekt liegt, was er mitnehmen würde, bevor du etwas sendest, und fragt den anderen Computer, wo er es ablegen würde. So zeigt das Dialogfenster echte Zahlen.

### Was mit einem Projekt mitgeht

Das gilt für **Kopieren**, **Synchron halten** und **Verschieben**: **Gemeinsamen Ordner verwenden** sendet nichts. Unter **Was mitgeht** sagt die erste Zeile, wie viel von seinem Ordner mitgeht: „1.284 Dateien · 2,3 GB, mit seinem Git-Verlauf“. Eine Zeile darunter, **Auch**, listet auf, was sonst noch mitgeht, nur die Arten, die das Projekt hat: „3 Skills · 42 Memory-Notizen · sein Wiki · 5 Dokumente · 12 behaltene Dinge · sein Agent“. Alles Folgende geht mit:

- **Seine Details**: Name, Farbe, worum es geht, seine Richtlinien, der Agent, als der seine Sitzungen starten (wenn es ein integrierter Agent oder einer der projekteigenen Agenten ist; jeder andere entfällt), und seine Einstellungen für Wiki-Memory, Gemeinsames Wissen und die Durchsuchbarkeit aus anderen Projekten.
- **Sein Ordner**, mit dem Git-Verlauf (der Ordner `.git`), sodass er dort ebenfalls ein funktionierendes Repository ist.
- **Seine anderen Ordner**: die Ordner, mit denen es arbeitet, nur wenn du **Auch seine anderen Ordner kopieren** ankreuzt (die Option erscheint, wenn es welche unter deinem Home-Ordner hat, mit ihrer Größe).
  - Sie gehen an dieselbe Stelle unter dem Home-Ordner des anderen Computers, wenn diese Stelle frei ist (fehlt oder leer ist).
  - Enthält sie dort schon Dateien, wird sie so verwendet, wie sie ist, und es wird nichts hineingeschrieben.
  - Ein Ordner außerhalb deines Home-Ordners wird nie kopiert.
- **Seine Skills** und welche davon für das Projekt ein- oder ausgeschaltet sind.
- **Seine Memory-Notizen**: die Notizen, Erkenntnisse und Themen dazu, aufbewahrt für den neuen Ordner dort.
- **Sein Wiki**, wenn es eines hat (Wiki-Memory ist an).
- **Seine Dokumente**: die eigenen Wissensdatenbanken mit den Dateien, die du hinzugefügt hast. Der andere Computer liest sie neu ein. Ein Ordner, aus dem eine Wissensdatenbank innerhalb des Projektordners liest, wird aus dem neuen Ordner gelesen; einer außerhalb kann nicht mitgehen, und das Dialogfenster warnt („Dokumente, die Ordner außerhalb ihres Ordners lesen, behalten nur, was darin liegt“).
- **Was es behalten hat**: seine Seiten, Dokumente, Folien, Tabellen, Notebooks, Diagramme, Boards, Bilder, Videos und Töne, so wie sie jetzt sind, sodass sich jedes dort in seinem eigenen Editor öffnet. Die Dateien, die sie im Ordner des Projekts haben, kommen mit dem Ordner an.
- **Seine Agenten**: die projekteigenen Agenten, so wie sie sind, ohne ihre Zeitpläne.

**Auslassen, was neu erzeugt werden kann** ist zunächst angekreuzt: Ordner, die ein Befehl neu erzeugt (etwa `node_modules`, Python-Umgebungen und Caches), und Dateien, die das System herumliegen lässt (`.DS_Store`, `Thumbs.db`), bleiben zurück. Das Dialogfenster zeigt, was das spart („node_modules, .venv … 1,9 GB“). Entferne das Häkchen, um alles zu senden.

Egal, was du wählst, einiges geht nie mit: Sockets und Ähnliches, was keine Dateien sind, Links, die aus dem Ordner hinausführen, und die Verweisdatei eines Git-Worktrees. Das Dialogfenster warnt, wenn Links zurückbleiben.

Eine Datei, deren Namen das System des anderen Computers nicht haben kann (ein Windows-Computer hat Namen, die er nicht erlaubt, und zwei Namen, die sich nur in der Groß- und Kleinschreibung unterscheiden, sind auf einem Mac- oder Windows-Datenträger ein Name), wird ausgelassen, und am Ende des Sendens steht sie unter **Was ausgelassen wurde**.

### Was zurückbleibt

Das Dialogfenster sagt: „Bleibt hier: seine Unterhaltungen, Experiment-Läufe und Freigabelinks.“ Ebenfalls nicht gesendet werden: die Versionen und Kommentare dessen, was das Projekt behalten hat (nur die aktuelle Version geht mit), die Zeitpläne seiner Agenten, die Auswahl der Startseite für das Projekt und sein Platz in einer Gruppe. Die Kopie beginnt ohne Sitzungen; starte dort neue, und die Agenten dort lesen die Notizen, das Wiki und die Dokumente, die mitgekommen sind.

### Wohin es geht

Unter **Wo auf** dem Computer steht der Ordner, den das Projekt dort bekommt, den du ändern kannst. Hydor schlägt dieselbe Stelle unter dem Home-Ordner dieses Computers vor, die es hier hat, oder die nächste freie daneben („-2“, „-3“ …); bei einem Projekt außerhalb des Home-Ordners den üblichen Ort für neue Projekte dort.

Unter dem Ordner steht der freie Platz auf diesem Datenträger: „11,2 GB dort frei“, in Rot, wenn das Projekt mehr braucht („Nur 1,2 GB dort frei; es braucht 2,3 GB“).

Der Ordner muss neu oder leer sein: Liegen dort schon Dateien, wird nichts gesendet, und das Dialogfenster sagt „Unter … liegen schon Dateien: Wähle einen neuen oder leeren Ordner“. Vorhandene Dateien werden nie überschrieben.

Das Projekt kommt als neues, eigenes Projekt an (mit einer neuen ID). Seine Übersicht sagt unter seinem Ordner, woher es kam: „Kopiert von laptop · 27. Nov.“ oder „Verschoben von laptop · 27. Nov.“; eine synchron gehaltene Kopie zeigt stattdessen unter ihrem Namen ihren Zustand.

### Zusehen und dort öffnen

Sobald du klickst, zeigt das Dialogfenster einen Balken: „Senden · 45 % · 1,0 von 2,3 GB“, darunter die Anzahl der Dateien. Es läuft im Hintergrund weiter: Du kannst das Dialogfenster **Schließen** und weiterarbeiten, und eine Meldung sagt dir, wann es fertig ist („Thesis ist jetzt auf GPU box“) oder warum es fehlgeschlagen ist. **Senden abbrechen** stoppt es, und der andere Computer entfernt alles, was er schon erhalten hat, sodass dort nichts halb fertig bleibt.

Ist es fertig, sagt das Dialogfenster „„Thesis“ ist jetzt auf GPU box“, was aus dem Original geworden ist, und zeigt **Dort öffnen**, womit das neue Projekt auf seinem Computer geöffnet wird. Konnte etwas nicht abgelegt werden (ein Name, den der andere Computer nicht haben kann, ein äußerer Ordner eines Dokuments), listet **Was ausgelassen wurde** es auf. Schlägt es fehl, sagt das Dialogfenster warum, mit **Erneut versuchen**.

Eine Datei, die sich während des Lesens ändert, wird von diesem Senden ausgelassen, statt halb verändert kopiert zu werden; sende noch einmal oder halte die beiden synchron, um sie herüberzubringen.

### An einen Computer senden, der diesen nutzt

Manche Computer erreichen diesen hier, aber dieser erreicht sie nicht: Dein Laptop hat diesen Server in seinen [Einstellungen → Computer](/settings?s=machines), aber ein Server kann keine Verbindung zu einem Laptop hinter deinem Router öffnen.

Auf den eigenen Seiten dieses Computers (etwa ein Server, der in einem Browser unter seiner Adresse geöffnet ist) werden die Computer, die diesen nutzen, deshalb ebenfalls unter **An** aufgelistet, **solange sie verbunden sind**, also solange Hydor auf ihnen läuft. Jeder heißt so wie der Zugriffstoken, den er hier verwendet (der unter **Einstellungen → Computer → Zugriff von anderen Computern** erstellte, siehe [Andere Computer diesen hier nutzen lassen](/guide/devices#let-other-machines-use-this-one)): etwa „Mein Laptop“.

Da dieser Computer ihn nicht erreichen kann, **sendet der gewählte Computer selbst**: Er liest das Projekt von hier und schreibt es dorthin, genau so, als hättest du es in Hydor auf diesem Computer gesendet.

Das Dialogfenster funktioniert wie gewohnt: **Was mitgeht**, **Wo auf Mein Laptop** (von diesem Computer erfragt), **Kopieren**, **Synchron halten** oder **Verschieben**, der Balken („Senden · 45 % · …“), **Senden abbrechen** und die Meldung am Ende. Es gibt kein **Dort öffnen**, weil dieser Computer dessen Seiten nicht öffnen kann: Das Dialogfenster sagt „Öffne es in Hydor auf Mein Laptop: Es ist dort unter Projekte“, mit **Schließen**.

- **Beide Computer brauchen Hydor 0.122.0 oder neuer.** Einer mit einem älteren Hydor ist ausgegraut („Aktualisiere dort zuerst Hydor“).
- **Der Ordner dort muss im Home-Ordner dieses Computers liegen.** Sonst sagt das Dialogfenster „Von hier kann ein Projekt nur in einen Ordner im Home-Ordner dieses Computers gehen: Um es anderswohin zu legen, sende es aus Hydor auf diesem Computer“.
- **Synchron halten**: Dieser Computer hält die Verknüpfung (siehe [Zwei Kopien synchron halten](#keep-two-copies-in-sync)), die Runden laufen also, solange Hydor auf ihm läuft. Bei der Kopie auf diesem Computer erscheint **Jetzt synchronisieren** nicht; der Zustand wird wie gewohnt angezeigt, und **Synchronisierung beenden** funktioniert auch hier.
- **Ist er nicht verbunden**, wenn du sendest, sagt das Dialogfenster „Dieser Computer ist jetzt nicht verbunden: Öffne dort Hydor“.
  - Verschwindet er mittendrin (seine App wird beendet oder er geht in den Ruhezustand) und kommt nicht innerhalb von 3 Minuten zurück, endet das Senden hier mit „Verbindung zu Mein Laptop verloren: Öffne dort Hydor, um zu sehen, ob es angekommen ist“.
  - Es kann trotzdem dort angekommen sein: Sieh in seinen Projekten nach.
- **Nur von den eigenen Seiten dieses Computers.** Ein Projekt auf den Seiten eines anderen Computers kann nicht an einen Computer gesendet werden, der diesen nutzt.

Sobald dieser Computer es diesem erlaubt, ihn zu öffnen (siehe [Einen Computer, den du nutzt, diesen öffnen lassen](/guide/devices#let-a-machine-you-use-open-this-one)), wird er nicht mehr nur aufgelistet, solange er verbunden ist: Er ist einer der Computer hier, in Einstellungen → Computer, wie jeder andere. Projekte gehen dann in beide Richtungen, auch von seinen Seiten aus, und ein synchron gehaltenes Projekt bleibt synchron, egal welcher Computer die Verknüpfung hält. Die Optionen im Dialogfenster sind dieselben wie bei jedem anderen Computer.

### Zwei Kopien synchron halten

**Synchron halten** erstellt eine Kopie und überträgt danach Änderungen in beide Richtungen, solange die beiden Computer eingeschaltet sind. Eine Kopie, die offline war, holt den Stand nach, sobald sie und der Computer, der die Synchronisierung betreut, wieder erreichbar sind.

Um weitere Computer einzubeziehen, wähle **Weiteren Computer hinzufügen**, sobald die Kopie angekommen ist, oder **Synchronisierungscomputer hinzufügen …** im Menü **Mehr** des Projekts auf dem Computer, der die Synchronisierung betreut. Wähle die gewünschten Computer nacheinander aus. Derselbe Computer verbindet alle Kopien, sodass eine Änderung vom Laptop über diesen Computer zur Workstation gelangen kann.

**Was abgeglichen wird:**

- die **Dateien** des Projekts (sein Ordner),
- seine **Skills** und sein **Wiki** (falls es eines hat),
- seine **Details**: Name, Farbe, worum es geht und seine Richtlinien,
- seine **Agenten**: die, die im Projekt arbeiten, und der Agent, als der seine Sitzungen starten,
- seine **Einstellungen**: Wiki-Memory und die maximale Anzahl an Dokumenten, die sein Wiki liest, ob seine Sitzungen auch das Gemeinsame Wissen durchsuchen, ob andere Projekte es durchsuchen dürfen und welche Skills für es ein- oder ausgeschaltet sind,
- seine **Memory-Notizen**: die Notizen und Erkenntnisse, die Agenten geschrieben haben. Themen und Profile sind jeweils die eigenen Zusammenfassungen eines Computers und bleiben, wie sie sind.

Etwas, das das Projekt behalten hat (eine Seite, ein Dokument, ein Bild …), ist eine Datei in seinem Ordner und wird daher als Datei synchronisiert. Das Projekt auf dem anderen Computer übernimmt eine Änderung als neue Version dieser Sache.

**So funktioniert es mit Agenten.** Ein Agent, der im Projekt arbeitet, wird auch auf dem anderen Computer angelegt und arbeitet dort im Projekt. Agenten beider Computer mit demselben Namen gelten als ein und derselbe Agent.

- Wird einer von ihnen geändert, geht das Geänderte Feld für Feld auf den anderen über; haben beide dasselbe Feld geändert, gewinnt der Computer, der die Verbindung betreut.
- Ein Agent, den du auf einem Computer löschst, wird auch auf dem anderen gelöscht, außer er hat dort Zeitpläne: dann bleibt er.
  - Einer, der dort auch in anderen Projekten arbeitet, wird nur aus diesem Projekt herausgenommen.
  - Einer, der auf dem anderen Computer nur das Projekt verlassen hat und dort weiter existiert oder der in jedem Projekt arbeitet, wird nicht gelöscht.
- Ein eingebauter Agent wird auf diese Weise nie geändert oder gelöscht.
- Was zu einem Computer gehört, bleibt auf ihm: die Zeitpläne eines Agenten, sein Posteingang und seine Ergebnisse, die Seiten, an die seine Ergebnisse gehen, die Projekte, in denen er arbeitet, und woher er importiert wurde.
- Der Agent, als der die Sitzungen eines Projekts starten, ist auf beiden Computern derselbe Agent: ein eingebauter von selbst, einer deiner eigenen als der Agent, mit dem er gekoppelt ist, der zuerst angelegt wird.

**Was nicht abgeglichen wird:**

- **Der eigene Ordner von Git** (`.git`): Jeder Computer behält seinen eigenen Verlauf. Nutze Git selbst (Push und Pull), um Commits zu teilen; was in den Arbeitsdateien steht, wird wie jede andere Änderung synchronisiert.
- **Was Git ignoriert**: In einem Projekt, dessen Ordner ein Git-Repository ist, bleiben die Dateien, die Git ignoriert, auf ihrem Computer; die Dateien, die Git verfolgt, und neue, die es nicht ignoriert, werden synchronisiert. Ein Projekt, das kein Repository ist, synchronisiert alle seine Dateien.
- **Ordner, die ein Befehl neu erzeugt**, etwa `node_modules`, Python-Umgebungen und Caches.
- Seine Unterhaltungen, Experimentläufe, **Zeitpläne** und Dokumente, wie bei einer Kopie: Sie bleiben auf dem Computer, auf dem sie sind. Ein Zeitplan lässt sich für sich auf den anderen Computer verschieben (siehe [Eine Aufgabe auf einen anderen Computer verschieben](/guide/tasks#move-a-task-to-another-machine)). Ein Projekt mit mehr als 200.000 Dateien kann nicht synchron gehalten werden.

**Wann:** Eine Runde findet statt, wenn die Verbindung hergestellt wird, danach erneut:

- alle 30 Sekunden bis 5 Minuten (je schneller die letzte Runde war, desto früher kommt die nächste),
- wenn du auf **Jetzt synchronisieren** klickst, und
- wenige Sekunden nach einer Änderung im Ordner des Projekts auf einem der beiden Computer: Der Computer, der die Verbindung nicht betreut, meldet es dem anderen sofort, solange beide eingeschaltet sind.

Eine Runde überträgt die Änderungen in beide Richtungen: Eine neue oder geänderte Datei geht auf den anderen Computer, und eine Datei, die du löschst, wird dort ebenfalls gelöscht (sie landet im Papierkorb dieses Computers). Seiten, die auf einem der Computer geöffnet sind, etwa ein Ordner in Dateien oder eine geöffnete Datei, zeigen ankommende Dateien ohne Aktualisierung an.

```mermaid
flowchart TD
  A[Eine Runde beginnt] --> B{Wurde eine Datei auf beiden Computern geändert}
  B -- Ja --> C[Beide Versionen bleiben erhalten, die spätere unter dem Namen der Datei]
  B -- Nein --> D{Auf einem gelöscht und auf dem anderen geändert}
  D -- Ja --> E[Die geänderte Datei gewinnt und kommt zurück]
  D -- Nein --> F{Würde es über 20 Dateien und über die Hälfte des Bekannten entfernen}
  F -- Ja --> G[Diese Löschungen werden zurückgehalten: Trotzdem synchronisieren oder Synchronisierung beenden]
  F -- Nein --> H[Neue und geänderte Dateien werden übertragen, gelöschte Dateien kommen dort in den Papierkorb]
```

Wenn der andere Computer ausgeschaltet oder nicht erreichbar ist, zeigt das Projekt „Warten auf GPU box“, und nichts geht verloren: Es wird erneut synchronisiert, sobald der Computer wieder da ist.

**Welcher Computer die Verbindung betreut.** Ein Computer übernimmt die Synchronisierung: der, auf dem du die App geöffnet hattest, als du das Projekt gesendet hast (deshalb muss für das Synchronhalten einer der beiden dieser Computer sein); bei einem Projekt, das an einen Computer gesendet wurde, der diesen hier nutzt (siehe [An einen Computer senden, der diesen nutzt](#send-to-a-machine-that-uses-this-one)), betreut dieser Computer die Verbindung. **Jetzt synchronisieren** gibt es nur dort. Beide Projekte zeigen den Zustand, und **Synchronisierung beenden** funktioniert auf jedem von beiden.

### Wenn beide Kopien dieselbe Datei ändern

Wenn sich eine Datei seit der letzten Runde auf beiden Computern geändert hat, behält Hydor beide Versionen. Die später geänderte bleibt unter dem Namen der Datei, die andere wird daneben aufbewahrt als:

> Bericht (Konflikt, Laptop, 2026-11-27 14.05).docx

also der Name der Datei, dann „Konflikt“, der Name des Computers, von dem diese Version stammt, und wann sie zuletzt geändert wurde (UTC), danach ihre Endung. Beide Kopien erhalten beide Dateien. Sieh sie dir an, behalte die gewünschte und lösche die andere. Eine Benachrichtigung sagt dir pro Runde einmal, wann es passiert ist, und das Panel des Projekts listet sie unter **Auf beiden geändert** auf (siehe unten).

Wenn eine Datei auf einem Computer gelöscht und auf dem anderen geändert wurde, gewinnt die geänderte und kommt auf den Computer zurück, der sie gelöscht hat. Ein Detail (zum Beispiel der Name), ein Agent oder eine Einstellung, die auf beiden geändert wurde, richtet sich nach dem Computer, der die Verbindung betreut. Eine Memory-Notiz, die ein Computer vergessen hat, wird auch auf dem anderen vergessen, und eine neue Notiz auf einem wird dem anderen hinzugefügt.

### Wenn eine Runde viele Dateien entfernen würde

Die Synchronisierung überträgt auch Löschungen, ein Fehler könnte sich also ausbreiten: Ein geleerter Ordner oder ein nicht eingebundener Datenträger auf einem Computer würde den anderen leeren. Wenn eine Runde mehr als 20 Dateien eines Teils des Projekts entfernen würde und mehr als die Hälfte dessen, was sie dort kannte, hält Hydor diese Löschungen zurück.

Das Projekt zeigt „Zurückgehalten“, und das Panel sagt, was es tun würde: „… würde 1.200 Dateien auf GPU box entfernen: Trotzdem synchronisieren oder Synchronisierung beenden“. Alles andere läuft weiter.

Sieh nach, was auf diesem Computer passiert ist. Wenn die Löschungen so gewollt sind, klicke auf **Trotzdem synchronisieren** (im Panel oder im Menü des Projekts); andernfalls stelle die Dateien wieder her oder wähle **Synchronisierung beenden**. Dieselbe Sperre gilt, wenn viele Notizen vergessen oder viele Agenten gelöscht würden. Wenn ein Computer alle seine Agenten auf einmal verloren hat, wird auf dem anderen deshalb nichts gelöscht oder angelegt, bis du auf **Trotzdem synchronisieren** klickst.

### Die Synchronisierung ansehen und steuern

Ein Projekt, das synchron gehalten wird, zeigt seinen Zustand unter seinem Namen auf der Seite des Projekts und auf seiner Karte auf der Seite „Projekte“, mit einem Symbol und einer Zeile:

- **Synchron mit GPU box · vor 2 Min.**: Die letzte Runde endete mit allem im Gleichstand.
- **Synchronisierung…**: Eine Runde überträgt gerade Dateien.
- **Warten auf GPU box**: Der andere Computer ist im Moment nicht erreichbar.
- **Zurückgehalten**: Löschungen warten auf dein Wort (siehe oben).
- **Keine Synchronisierung**: Etwas ist schiefgelaufen; das Panel sagt, was.

Klicke auf die Zeile, um **Synchron gehalten** zu öffnen: den Zustand, „Seine Kopie: *Thesis* auf *GPU box*“ („Verknüpft mit *Thesis* auf *GPU box*“ bei einem geteilten Ordner), die Dateien, die **Auf beiden geändert** wurden, mit dem Namen, unter dem jede behalten wurde, und wann, **Was abgeglichen wird** (es öffnet die beiden Listen dessen, was abgeglichen wird und was auf jedem Computer bleibt, wie der Dialog sie zeigt) und die Schaltflächen:

- **Jetzt synchronisieren** startet sofort eine Runde (auf dem Computer, der die Verbindung betreut). Wenn Löschungen zurückgehalten werden, heißt sie **Trotzdem synchronisieren**.
- **Synchronisierung beenden** beendet sie.
  - Auf dem Computer, der die Verbindung betreut, beendet sie diese für beide Projekte; beide Kopien bleiben, wie sie sind, und nichts wird gelöscht.
  - Auf dem anderen Computer ausgeführt, hört dieses Projekt auf zu synchronisieren, und der Computer, der die Verbindung betreut, bemerkt es und beendet die Verbindung mit einer Benachrichtigung.
  - Wenn du das Projekt auf einem Computer löschst, endet auch die Verbindung.

Bei mehreren Computern öffnet die Statuszeile eine Liste der Kopien. Jede Kopie zeigt ihren eigenen Status und ihre Konflikte. **Jetzt synchronisieren** und **Synchronisierung beenden** gelten für die Kopie dieses Computers. Das Menü des Projekts hat diese Aktionen ebenfalls, wenn es genau eine Verbindung hat (siehe [Das Menü des Projekts](#the-projects-menu)). Ein Agent kann beides für dich erledigen („Halte dieses Projekt mit dem Laptop synchron“).

### Gemeinsamen Ordner verwenden

Nutze das, wenn beide Computer den Ordner des Projekts schon haben, jeweils unter einem eigenen Pfad: ein Ordner auf einem NAS oder einem anderen Netzlaufwerk, das beide einbinden, oder ein Ordner, den ein Container unter einem anderen Pfad sieht als der Computer, auf dem er läuft. Es wird nichts kopiert.

**Gemeinsamen Ordner verwenden** verknüpft das Projekt hier mit dem Projekt dieses Ordners auf dem anderen Computer und gleicht ab, was Hydor außer den Dateien von einem Projekt speichert: seine Details, seine Agenten und Einstellungen, seine Skills und seine Notizen. Die Dateien sind ein einziger Ordner, den beide Computer nutzen, also gibt es darin nichts zu synchronisieren.

1. Öffne den Dialog wie unter [Dialog öffnen und auswählen, wie](#open-the-dialog-and-choose-how), wähle den Computer unter **An** und **Gemeinsamen Ordner verwenden** unter **Wie**.
2. Unter **Its folder on** diesem Computer sucht Hydor den Ordner dort selbstständig („Suche auf GPU box …“) und trägt ihn ein, sobald er ihn findet.
   - Wenn Hydor ihn nicht findet oder den falschen findet, gib den Pfad so ein, wie Hydor auf diesem Computer ihn sieht, zum Beispiel `/volume2/dev/shop`: in einem Container ist das der Pfad darin.
   - Hydor prüft den Pfad einen Moment, nachdem du aufgehört hast zu tippen, oder wenn du Enter drückst oder das Feld verlässt.
3. Hydor stellt sicher, dass die beiden Pfade ein und derselbe Ordner sind: Es legt von dem Computer, auf dem das Projekt liegt, kurz eine kleine Datei in den Ordner und sucht sie auf dem anderen Computer.
   - Sie wird sofort wieder entfernt; wenn etwas die Prüfung dazwischen unterbricht, entfernt der Computer, der sie angelegt hat, sie nach einer Minute selbstständig.
   - Wenn der Computer des Projekts nicht in den Ordner schreiben kann, versucht Hydor es umgekehrt, mit dem Pfad, den du eingegeben hast.
   - „Derselbe Ordner wie dieser“ unter dem Feld bedeutet, dass es derselbe ist.
4. Wenn der andere Computer schon ein Projekt dieses Ordners hat, sagt der Dialog das („Dort gibt es schon ein Projekt dazu, „Shop“: Die beiden werden verknüpft. Wo sie sich unterscheiden, gelten die Einstellungen von diesem hier.“), und genau dieses Projekt wird verknüpft.
   - Wenn es keines hat, legt Hydor dort eines mit dem Namen, der Farbe, der Beschreibung und den Richtlinien dieses Projekts an, das wie jedes andere Projekt ist.
5. Sieh dir die beiden Listen unter dem Feld an, **Abgeglichen** und **Auf jedem Computer** (unten), und klicke dann auf **Verknüpfen**. Wenn es fertig ist, sagt der Dialog „„Shop“ ist mit GPU box verknüpft“, und „Es ist mit dem Projekt verknüpft, das dort war.“, wenn er eines gefunden hat. Auch ein Hinweis meldet es dir.

**Was abgeglichen wird.** Seine Details (Name, Farbe, Beschreibung und Richtlinien), seine Agenten, der Agent, als der seine Sitzungen starten, und seine Einstellungen, seine Skills und welche davon für es ein- oder ausgeschaltet sind, sowie seine Notizen, Erkenntnisse und das Wiki. Wie Agenten und Einstellungen abgeglichen werden, steht unter [Zwei Kopien synchron halten](#keep-two-copies-in-sync).

**Was auf jedem Computer bleibt:** seine Unterhaltungen und Experimentläufe, seine Zeitpläne (du kannst sie einzeln verschieben), die Dokumente, die seinem Memory hinzugefügt wurden, und seine Links zum Teilen, die anderen Ordner, mit denen es arbeitet, sowie Programme, Anmeldungen und Keys.

**Im Ordner wird nichts geschrieben, umbenannt oder entfernt:** Die kleine Datei der Prüfung, die sofort wieder verschwindet, ist alles, was Hydor dort je ablegt. Der Ordner wird nicht aufgelistet, nicht überwacht und von einer Runde nicht angefasst.

**Wer gewinnt.** Beim ersten Mal gilt: Wo beide Projekte einen Wert haben und sich unterscheiden (ein Name, eine Richtlinie, eine Einstellung, ein Feld eines Agenten), gewinnt das Projekt, von dem aus du verknüpft hast; was nur eines von beiden hat, geht an das andere. Danach geht eine Änderung auf der einen Seite zur anderen, und was auf beiden geändert wurde, entscheidet der Computer, der die Verknüpfung hält (siehe [Zwei Kopien synchron halten](#keep-two-copies-in-sync)).

Die Runden laufen wie bei einer synchron gehaltenen Kopie: wenn die Verknüpfung hergestellt wird, alle paar Minuten und wenn du auf **Jetzt synchronisieren** klickst. Ein gemeinsamer Ordner wird nicht überwacht, deshalb löst eine Änderung darin keine Runde aus.

**Wenn sich nicht verknüpfen lässt,** sagt der Dialog in Worten, warum, und **Verknüpfen** bleibt grau:

- „Das ist nicht derselbe Ordner: Eine Datei, die in einen gelegt wurde, ist im anderen nicht aufgetaucht“: Die beiden Pfade sind zwei Ordner.
- „Auf GPU box gibt es keinen Ordner unter …“.
- „„Shop“ wird schon mit … synchron gehalten: Beende das zuerst“ (oder „… dort schon …: Beende das dort zuerst“, wenn es das Projekt des anderen Computers ist): Ein Projekt ist immer nur mit einem Computer verknüpft oder synchron gehalten.
- „Keiner der beiden Computer kann in diesen Ordner schreiben, daher kann Hydor nicht feststellen, ob es derselbe ist“: ein Ordner, der auf beiden schreibgeschützt ist.
- „Der Ordner von „Shop“ ist gerade nicht da“: ein Laufwerk, das nicht verbunden ist. Verbinde es und versuche es erneut. Eine bereits bestehende Verknüpfung wartet genauso: Solange das Laufwerk fehlt, warten die Notizen.
- „Er ist schon auf diesem Computer: Wähle einen anderen Computer“: Der gewählte Computer ist dieser hier unter einem anderen Namen.

Beide Computer brauchen ein Hydor, das gemeinsame Ordner verknüpfen kann: Bei einem, das das nicht kann, sagt der Dialog „… läuft mit Hydor …: Aktualisiere es dort, um einen gemeinsamen Ordner damit zu verknüpfen“ (siehe [Wenn ein Computer ein älteres Hydor hat](/guide/devices#when-a-machine-has-an-older-hydor)).

Ein Computer, der nur diesen hier nutzt (siehe [An einen Computer senden, der diesen nutzt](#send-to-a-machine-that-uses-this-one)), wird von hier aus nie verknüpft, da das, was er vom Ordner hat (Notizen, Agenten, Skills), ohne Zustimmung seiner Person hierher kommen würde: Die Auswahl ist ausgegraut mit „Verknüpfe es in Hydor auf …“.

Verknüpfe es in Hydor auf diesem Computer, wo dieser hier ein Computer wie jeder andere ist, sobald er ihn öffnen lässt (siehe [Einen Computer, den du nutzt, diesen öffnen lassen](/guide/devices#let-a-machine-you-use-open-this-one)).

**Anhalten.** **Synchronisierung beenden** beendet die Verknüpfung wie bei einer synchron gehaltenen Kopie (siehe [Die Synchronisierung ansehen und steuern](#see-and-control-the-syncing)): Beide Projekte und der Ordner bleiben, wie sie sind, und nichts wird gelöscht.

Ein Projekt, das über einen gemeinsamen Ordner verknüpft ist, **lässt sich nicht verschieben** („Sein Ordner wird mit … geteilt: Beende das zuerst“), da beim Verschieben die Dateien des anderen Computers im Papierkorb landen würden. Sein Zustand wird wie bei einer Kopie angezeigt, und sein Bereich ergänzt „Ein Ordner, von beiden Computern gesehen: Seine Dateien werden nicht kopiert.“

### Ein Projekt verschieben

**Verschieben** sendet das Projekt und entfernt es hier samt allem, was es enthielt, sobald es vollständig und geprüft angekommen ist, da all das jetzt auf dem anderen Computer liegt. Anders als bei **Projekt löschen** (siehe [Ein Projekt löschen](#delete-a-project)) bleibt nichts davon für die übrige Arbeit auf diesem Computer zurück:

- Sein Ordner, seine Skills und die Dateien, die in seine Dokumente gelegt wurden, kommen in den Papierkorb (dort kannst du sie wiederherstellen).
- Seine Dokumente, das, was es behalten hat, und die Agenten, die nur zu ihm gehören, werden entfernt (ein Agent, der auch in anderen Projekten arbeitet, bleibt für diese).
- Seine Memory-Notizen werden vergessen, was du im Verlauf des Memory aber weiterhin sehen kannst.
- Seine Unterhaltungen bleiben auf diesem Computer, in keinem Projekt; ein verschobenes Projekt beginnt ohne welche.
- Wenn der Papierkorb auf einem anderen Datenträger liegt und den Ordner nicht aufnehmen kann, bleibt der Ordner, wo er war, und der Dialog sagt das.

Es wird nichts entfernt, bevor die Kopie dort vollständig ist: Wenn das Senden fehlschlägt oder du es abbrichst, ist das Projekt weiterhin hier. Die Seite eines verschobenen Projekts schließt sich, nachdem du den Dialog geschlossen hast, da es nicht mehr hier ist. Um an beiden weiterzuarbeiten, nutze **Kopieren** oder **Synchron halten**. Ein Projekt, dessen Ordner mit einem anderen Computer geteilt wird, lässt sich nicht verschieben, da die Dateien des anderen Computers im Papierkorb landen würden: Beende zuerst die Verknüpfung (siehe [Gemeinsamen Ordner verwenden](#use-a-shared-folder)).

## Gemeinsames Wissen: Dokumente, die jede Sitzung durchsuchen kann

Agenten können Dokumente durchsuchen, die du einmal hinzufügst: Verträge, Handbücher, Notizen, Paper, einen ganzen Ordner. Sie finden Passagen anhand ihrer Wörter oder ihrer Bedeutung und nennen die Datei und die Seite, die sie gelesen haben. Dokumente werden in **Wissensdatenbanken** aufbewahrt: benannte Sammlungen aus Dateien, die du hineingezogen hast, und Ordnern auf diesem Computer.

![Die Seite Gemeinsames Wissen: eine Wissensdatenbank mit ihren Dokumenten, Ordnern und dem Feld zum Ausprobieren einer Suche](images/projects-knowledge.webp)

- **Gemeinsames Wissen** ([die Seite Gemeinsames Wissen](/knowledge)): Jede Sitzung durchsucht es, auch in einem Projekt, es sei denn, das Projekt schaltet das ab.
- **Das eigene Wissen eines Projekts**, auf seinem Tab **Memory** (der Chip **Dokumente**): Nur die Sitzungen dieses Projekts durchsuchen es, und die Sitzungen einer Gruppe, die das Projekt einbezieht.

Gemeinsames Wissen ist eine eigene Seite, ohne Spalte mit Projekten daneben. Um sie zu öffnen, klicke auf **Gemeinsames Wissen** im Text oben in [Einstellungen → Memory](/settings?s=memory), oder gib „Gemeinsames Wissen“ in das Suchfeld ein (Ctrl+K).

## Dokumente hinzufügen

Solange es noch kein Gemeinsames Wissen gibt, steht auf der Seite „Füge deine Dokumente einmal hinzu“ über einem großen Feld zum Hineinziehen von Dokumenten. Ziehe Dateien oder einen Ordner dorthin, und eine Wissensdatenbank namens „Meine Dokumente“ wird für sie angelegt. **Stattdessen mit einem Ordner auf diesem Computer beginnen** legt eine leere Basis „Meine Dokumente“ an, zu der du dann einen Ordner hinzufügst.

Jede Wissensdatenbank hat ihr eigenes Ablagefeld und ihre eigene Schaltfläche **Ordner auf diesem Computer hinzufügen**. Um eine weitere Datenbank anzulegen, klicke oben auf der Seite auf **Neue Wissensdatenbank** (**Neu** auf einem Smartphone). Getrennte Datenbanken halten Dinge auseinander, und ein Agent kann eine Datenbank über ihren Namen durchsuchen, aber für den Anfang reicht eine.

### Dateien hineinziehen oder auswählen

Ziehe Dokumente oder einen Ordner auf das Feld einer Wissensdatenbank („Dokumente oder einen Ordner hier ablegen“), oder klicke auf **Dateien auswählen**, oder auf **Ordner**, um einen ganzen Ordner zu wählen. Die Dateien werden in den Datenordner der App kopiert und gelesen, sobald sie drin sind, daher erreichen spätere Änderungen an deinen Originalen die Datenbank nicht. Ein kleines Fenster zeigt den Upload.

Wenn in der Datenbank schon eine Datei mit demselben Namen liegt, fragt das Fenster, ob du sie **Ersetzen**, **Vorhandene Dateien überspringen** oder **Abbrechen** möchtest.

Die Dateien kommen von dem Gerät, das du gerade benutzt. Auf einem Smartphone öffnet **Dateien auswählen** die Dateiauswahl des Smartphones; einen ganzen Ordner auszuwählen wird nur auf einem Computer angeboten.

### Ordner auf diesem Computer hinzufügen

1. Klicke bei einer Wissensdatenbank auf **Ordner auf diesem Computer hinzufügen**.
2. Gib in dem Menü, das sich öffnet („Ein Ordner, der gelesen und aktuell gehalten wird“), den Namen eines Ordners ein, um ihn unter den zuletzt verwendeten Ordnern und denen in deinem Home-Ordner zu finden, oder gib seinen Pfad ein, zum Beispiel `~/Documents/Manuals`. Wähle ihn aus.

Der Ordner wird dort gelesen, wo er liegt: Es wird nichts kopiert. Er erscheint als Chip an der Datenbank, und die Datenbank hält sich auf dem Laufenden.

- Eine Minute nach dem Start der App und danach jede Stunde liest die App, was im Ordner neu oder geändert ist, und lässt weg, was gelöscht wurde.
- Nach einem Start versucht sie außerdem noch einmal die Dokumente, die nicht gelesen werden konnten, die eine neuere Version vielleicht lesen kann.
- Um ihn sofort zu lesen, wähle im Menü der Datenbank **Jetzt noch einmal lesen**.

„Dieser Computer“ ist der, auf dem Hydor läuft, und das muss nicht das Gerät vor dir sein.

Um das Lesen eines Ordners zu beenden, klicke auf das × an seinem Chip. Seine Dokumente verlassen die Datenbank; der Ordner und seine Dateien bleiben unberührt.

### Was gelesen werden kann

- **Dokumente**: PDF, Word, Excel, PowerPoint, OpenDocument, EPUB, CSV und RTF; auch alte .doc-, .xls- und .ppt-Dateien, wenn LibreOffice auf diesem Computer installiert ist.
- **Text**: reiner Text und Markdown, Webseiten (ihr Text, ohne Auszeichnung) sowie Code- und Datendateien wie JSON, YAML, Python oder JavaScript.

Ausgenommen sind: Bilder; Dateien und Ordner, deren Namen mit einem Punkt beginnen (versteckte); und die Ordner, die Werkzeuge anlegen, wie `node_modules`, `.git`, `dist`, `build`, `target` und `venv`.

Limits:

- Ein Ordner wird bis zu 20.000 Dateien und 12 Ebenen tief gelesen.
- Von einer Textdatei über 4 MB, etwa einer großen Log- oder Datendatei, werden die ersten 4 MB gelesen, und ihre letzte Passage sagt, wo abgeschnitten wurde.
- Dokumente über 300 MB werden nicht gelesen.
- Ein gescanntes PDF ohne Textebene hat keinen Text, den man durchsuchen könnte.

Jedes Dokument wird in Passagen von bis zu etwa 1.400 Zeichen zerlegt, die jeweils die Seite, die Folie, das Tabellenblatt oder die Überschrift behalten, aus der sie stammen, damit Agenten sie zitieren können.

## Ansehen, was eine Wissensdatenbank enthält

Jede Wissensdatenbank ist eine Karte. Unter ihrem Namen zählt eine Zeile auf, was sie enthält: ihre Dokumente und Passagen, wie viel davon bereit für die Bedeutungssuche ist (wenn sie eingeschaltet ist: „bereit für die Bedeutungssuche“, oder ein Prozentsatz, während sie sich vorbereitet, der steigt, während es weitergeht), und wie lange es her ist, dass sie zuletzt gelesen wurde („vor 25 Min. gelesen“). Während sie gelesen wird, beginnt die Zeile mit „Lese 12 von 40 …“.

Solange die Bedeutungssuche eingeschaltet ist, aber die Passagen gerade nicht bereitmachen kann, sagt eine Zeile über den Wissensdatenbanken, warum, und Agenten finden Passagen bis dahin anhand ihrer Wörter:

- **Die Bedeutungssuche richtet sich auf diesem Computer gerade ein**, mit dem, was sie gerade tut (zum Beispiel PyTorch installieren): einmalig, beim ersten Mal.
- **Die Bedeutungssuche startet**: Sie lädt ihr Modell (beim ersten Mal lädt sie es herunter).
- **Die Bedeutungssuche wartet auf Arbeitsspeicher**, mit der Angabe, wie viel frei ist und wie viel sie braucht. Sie versucht es alle paar Minuten erneut; es hilft, ein paar Programme zu schließen.
- **Die Bedeutungssuche wurde gestoppt**, mit dem Grund. Klicke auf **Erneut versuchen**, sobald du dich darum gekümmert hast (zum Beispiel Python installiert), oder versuche es erneut in [Einstellungen → Memory](/settings?s=memory&find=Search%20by%20meaning).

- **Dokumente anzeigen** listet jedes Dokument auf: seinen Namen oder Pfad, dann wie viele Passagen es hat und seine Größe. Klicke auf ein Dokument, um es zu öffnen. **Dokumente ausblenden** klappt die Liste zu.
  - Eine Stecknadel markiert ein Dokument, das du für das Wiki-Memory angeheftet hast, und solange das Wiki-Memory eingeschaltet ist, bietet das Menü **Mehr** seiner Zeile **Ins Wiki-Memory einlesen** (anheften) oder **Nicht ins Wiki-Memory einlesen** (siehe [Wenn ein Projekt zu viele Dokumente hat](/guide/wiki-memory#when-a-project-has-too-many-documents)).
  - **kein Text** markiert ein Dokument, in dem es nichts zu lesen gibt, und **konnte nicht gelesen werden** eines, bei dem es fehlgeschlagen ist; zeige darauf, um den Grund zu sehen.
- Wenn einige Dokumente nicht gelesen werden konnten, sagt eine rote Zeile, wie viele, mit den ersten paar und dem Grund für jedes.
- Eine Datei, die du hineingezogen hast, lässt sich mit dem × am Ende ihrer Zeile entfernen (auf einem Computer erscheint es, wenn du auf die Zeile zeigst). Das löscht die Kopie der Datenbank. Ein Dokument aus einem Ordner auf diesem Computer hat kein ×: Entferne es im Ordner selbst oder beende das Lesen des Ordners.

## Eine Wissensdatenbank umbenennen, verschieben, erneut lesen oder löschen

Die Schaltfläche ⋯ (**Mehr**) oben rechts in einer Wissensdatenbank öffnet ihr Menü:

- **Jetzt noch einmal lesen**: liest ihre Dateien und Ordner sofort erneut, etwa für gerade hinzugefügte Dateien oder einen Ordner, der sich geändert hat, und versucht es noch einmal mit den Dokumenten, die nicht gelesen werden konnten.
- **Umbenennen**: öffnet **Wissensdatenbank umbenennen**. Gib den neuen Namen ein (bis zu 60 Zeichen) und klicke auf **Speichern**.
- **Verschieben nach**: **Gemeinsames Wissen** oder eines deiner Projekte; ein Häkchen zeigt, wo die Datenbank gerade liegt. In einem Projekt durchsuchen sie nur die Sitzungen dieses Projekts; im Gemeinsamen Wissen durchsucht sie jede Sitzung. Dieser Eintrag erscheint, sobald du Projekte hast.
- **Löschen**: fragt „*Name* löschen?“ Ihre Passagen verschwinden, ebenso die Dateien, die in sie gezogen wurden; Ordner auf diesem Computer bleiben unverändert. Klicke auf **Löschen**, um fortzufahren.

## Einem Projekt eigene Dokumente geben

Öffne die Details des Projekts, gehe zum Tab **Memory** und wähle den Chip **Dokumente**.

- Füge Dokumente mit **Hinzufügen** → **Dateien…** hinzu oder ziehe Dateien oder einen Ordner an eine beliebige Stelle des Tabs: Dafür wird eine Wissensdatenbank mit dem Namen des Projekts angelegt, und die Dokumente erscheinen in der Liste.
  - **Hinzufügen** → **Ein Ordner, der aktuell gehalten wird…** (oder **Ordner hinzufügen** unter dem Chip) liest einen Ordner auf diesem Computer direkt dort, wie unter [Einen Ordner auf diesem Computer hinzufügen](#add-a-folder-on-this-computer) beschrieben; ein × neben einem Ordner beendet das Lesen, nachdem du gefragt wurdest.
  - Solange es noch keine Dokumente gibt, ist der Chip eine Ablagefläche, darunter steht **Ordner hinzufügen, der aktuell gehalten wird**.
- Jedes Dokument ist eine Zeile („Dokument · 12 Passagen · 2,1 MB · gestern gelesen“). Klicke darauf, um zu sehen, woher es stammt, sein Format, seine Größe und Passagen, wann es gelesen wurde, **Öffnen**, **Entfernen** und **Ins Wiki-Memory einlesen**.
  - **Entfernen** gilt für eine Datei, die du hinzugefügt hast: Dadurch wird die Kopie gelöscht, die Hydor aufbewahrt hat.
  - **Dokumente erneut lesen** im Menü **⋯** liest die Dateien und Ordner sofort erneut.
- Das Suchfeld über der Liste durchsucht die Dokumente zusammen mit den Notizen und dem Wiki des Projekts (siehe [Selbst eine Suche ausprobieren](#try-a-search-yourself)).
- Ob die Sitzungen des Projekts auch das Gemeinsame Wissen durchsuchen, steuert ein Schalter im Tab **Einstellungen** des Projekts, **Auch das geteilte Wissen durchsuchen**, der eingeschaltet ist, solange du ihn nicht ausschaltest.
  - Ist er ausgeschaltet, durchsuchen sie nur die eigenen Dokumente des Projekts (und in einer Gruppe die ihrer Projekte).
  - Die Zeile darunter nennt, wie viele gemeinsame Dokumente es gibt, mit einem Link **Gemeinsames Wissen**.

Eine Wissensdatenbank lässt sich über ihr Menü auf der Seite „Gemeinsames Wissen“ in ein Projekt verschieben (**Verschieben nach**) und wieder zurück. Der Suchindex des Wikis selbst, eine Datenbank namens „Project wiki“, wird nicht unter den Dokumenten eines Projekts aufgeführt.

## Wie Agenten deine Dokumente durchsuchen

Sobald es mindestens eine Wissensdatenbank gibt, erhalten Agenten Werkzeuge, um die Dokumente zu durchsuchen, die ihre Sitzung durchsuchen darf, um rund um eine Passage mehr von einem Dokument zu lesen und um aufzulisten, was die Wissensdatenbanken enthalten. Claude Code, Codex, Custom und die Agenten, die ACP sprechen und MCP-Server (Werkzeug-Server) annehmen, bekommen sie alle.

Zu Beginn einer Sitzung wird dem Agenten gesagt, welche Wissensdatenbanken er durchsuchen kann und wie viele Dokumente jede enthält; in einem Projekt auch, ob sie jeweils zum Projekt gehört, gemeinsam genutzt wird oder aus einem Projekt stammt, das seine Gruppe einbringt.

Ihm wird gesagt, dass er zuerst dort suchen soll, vor dem Web oder dem Memory, wenn eine Frage sich daraus beantworten lässt; dass er aus dem antworten soll, was die Passagen sagen; dass er jede verwendete Passage mit Datei und Seite oder Abschnitt sowie ihrem Pfad belegen soll; und dass er es sagen soll, wenn die Dokumente die Frage nicht beantworten.

In der Unterhaltung erscheint eine Suche als Schritt: **Deine Dokumente durchsucht**, wonach gesucht wurde und wie viele Passagen gefunden wurden, oder „nichts gefunden“. Klicke darauf, um die Passagen zu sehen, jeweils mit Datei, Seite und Wissensdatenbank. Klicke auf eine Passage, um die Datei zu öffnen.

### Nach Wörtern, nach Bedeutung oder nach dem genauen Text

Agenten suchen auf drei Arten:

- **Nach Wörtern**: Passagen, die die Wörter der Frage enthalten, die besten Treffer zuerst. Immer verfügbar.
- **Nach Bedeutung**: Passagen, die das bedeuten, was die Frage meint, auch mit anderen Wörtern oder in einer anderen Sprache. Dafür ist **Bedeutungssuche** nötig, die eingeschaltet ist, solange du sie nicht in [Einstellungen → Memory](/settings?s=memory&find=Search%20by%20meaning) ausschaltest.
  - Sie läuft auf diesem Computer, und solange sie eingeschaltet ist, wird jede Datenbank im Hintergrund dafür vorbereitet (siehe [Memory](/guide/memory#search-by-meaning)).
  - Solange sie ausgeschaltet ist, sagen die Seite „Gemeinsames Wissen“ und der Tab „Wissen“ jedes Projekts, wo man sie einschaltet, und Agenten finden Passagen anhand ihrer Wörter.
- **Der genaue Text**: eine Wortfolge in Anführungszeichen („Kündigungsfrist“) oder ein Muster zwischen Schrägstrichen (ein regulärer Ausdruck, etwa `/INV-\d+/`), gefunden so, wie der Befehl grep es finden würde: für Namen, Zahlen und Codes. Diese Passagen kommen in der Reihenfolge, in der sie in den Dokumenten stehen.

Ein Agent sucht nach Wörtern und nach Bedeutung zugleich, sofern er nicht nur eines verlangt, und eine Frage in Anführungszeichen oder zwischen Schrägstrichen wird exakt gesucht. Er erhält 8 Passagen auf einmal, sofern er nicht mehr verlangt (bis zu 25), und er kann eine Wissensdatenbank über ihren Namen durchsuchen.

### Selbst eine Suche ausprobieren

Auf der Seite „Gemeinsames Wissen“ steht über den Wissensdatenbanken ein Feld mit dem Text „Probiere eine Suche aus wie Agenten: eine Frage oder „genaue Wörter“ in Anführungszeichen“. Tippe etwas ein und drücke die Eingabetaste. Es kommen bis zu 10 Passagen zurück, jeweils mit Datei und Seite, ihrer Wissensdatenbank und der Art, wie sie gefunden wurde: **nach Wörtern**, **nach Bedeutung** oder beides, oder **nach genauem Text** für exakten Text. Klicke auf eine, um die Datei zu öffnen.

Auf der Seite „Gemeinsames Wissen“ durchsucht dieses Feld, was eine Sitzung außerhalb jedes Projekts durchsucht. In einem Projekt durchsucht das Suchfeld im Tab **Memory** die eigenen Notizen, das Wiki und die Dokumente des Projekts zusammen und niemals das Gemeinsame Wissen.

## Welche Sitzungen welches Wissen durchsuchen

| Eine Sitzung … | durchsucht |
|---|---|
| außerhalb jedes Projekts | das Gemeinsame Wissen |
| in einem Projekt | die eigenen Dokumente des Projekts und das Gemeinsame Wissen, sofern das Projekt es nicht ausschaltet |
| in einer Gruppe | die eigenen Dokumente der Gruppe, die Dokumente jedes Projekts, das sie zusammenführt, und das Gemeinsame Wissen, sofern die Gruppe es nicht ausschaltet |
| von einer anderen Sitzung gestartet (ein Hydor-Subagent) | was die Sitzung durchsucht, die sie gestartet hat |

Die Wissenswerkzeuge zeigen nie Dokumente eines anderen Projekts, selbst dann nicht, wenn ein Agent eine Datei über ihren Pfad anfordert. Eine Wissensdatenbank, deren Projekt gelöscht wurde, ist gemeinsam.

## Einen Agenten bitten

- „Spiele meinen gespeicherten Test ab und sag mir, welche Szenenobjekte sich im letzten Frame geändert haben.“
- „Leg ein Projekt namens Steuern 2026 für meine Belege und meine Steuererklärung an. Seine Sitzungen sollen als Forscher starten, und jeder Agent darin soll wissen, dass Beträge in EUR angegeben sind.“
- „Leg ein Projekt namens Shop für meinen Code in ~/code/shop an.“
- „Was enthält mein Projekt Abschlussarbeit in seinen Dateien? Verschiebe den Lese-Tracker hinein.“
- „Speichere diesen Bericht in meinem Projekt Abschlussarbeit, in seinem Ordner reports.“
- „In welchen Ordnern habe ich gearbeitet, die noch nicht in einem Projekt sind? Leg Projekte für die zwei an, die ich am häufigsten nutze.“
- „Welche meiner Projekte stammen von Claude Code oder Codex?“
- „Verschiebe meine Sitzung zu den Steuerformularen in das Projekt Steuern 2026.“
- „Nimm diese drei Sitzungen aus ihrem Projekt heraus.“
- „Öffne Projekte und zeig mir die letzten Sitzungen in meinem Projekt Abschlussarbeit.“
- „Welches meiner Projekte hatte einen Monat lang keine Sitzung?“
- „Teile mein Projekt Abschlussarbeit eine Woche lang mit allen, die den Link haben, nur zum Ansehen.“
- „Gib Marias Konto Bearbeitungszugriff auf mein Projekt Abschlussarbeit.“
- „Was braucht mich in meinem Projekt Dense retriever?“
- „Was ist in meinem Projekt Dense retriever passiert, seit ich zuletzt nachgesehen habe?“
- „Leg für ~/code/scratch nicht von selbst ein Projekt an.“
- „Kopiere ~/Downloads/contract.pdf in mein Projekt Steuern 2026 und lass es auch mit ~/Documents/Receipts arbeiten.“
- „Fasse meine Projekte Abschlussarbeit und Lesenotizen zu einem Projekt namens Alles für die Abschlussarbeit zusammen.“
- „Gib meinem Projekt Abschlussarbeit einen Skill: nach APA 7 zitieren und prüfen, ob jede DOI auflösbar ist, bevor ich ein Kapitel abgebe.“
- „Kopiere den Skill zum Schreiben in mein Projekt Garten und ändere ihn dort so, dass er einfache Wörter für Kinder verwendet.“
- „Schalte in meinem Projekt Shop-Website den Skill docker ein und den Skill deploy von Claude Code aus, nur für dieses Projekt.“
- „Füge den Ordner ~/Documents/Manuals zu meinem Gemeinsamen Wissen hinzu.“
- „Mach mein Projekt Steuern 2026 privat: Andere Projekte sollen es nicht durchsuchen können.“
- „Verschiebe die Wissensdatenbank Verträge in das Projekt Steuern 2026 und sorge dafür, dass dieses Projekt das Gemeinsame Wissen nicht mehr durchsucht.“
- „Welche Wissensdatenbanken habe ich, und welche Dokumente konnten nicht gelesen werden?“
- „Teile mein Projekt Abschlussarbeit einen Monat lang mit Maria, damit sie kommentieren kann, und mit Nikos, damit er die Dokumente bearbeiten kann.“
- „Mit wem ist mein Projekt Abschlussarbeit geteilt, und was hat jeder zuletzt getan?“
- „Beantworte Marias Kommentare zu Kapitel 3 und markiere dann die erledigten als gelöst.“
- „Hör auf, mein Projekt Abschlussarbeit mit Nikos zu teilen.“
- „Kopiere mein Projekt Abschlussarbeit ohne node_modules auf meinen GPU-Rechner und sag mir Bescheid, wenn es dort ist.“
- „Halte dieses Projekt mit dem Laptop und der Workstation synchron.“
- „Mein NAS-Ordner ~/nas/shop ist derselbe Ordner wie /volume2/dev/shop auf dem NAS-Gerät. Verknüpfe mein Projekt Shop mit dem dortigen.“
- „Welche meiner Projekte teilen ihren Ordner mit einem anderen Computer?“
- „Mein Laptop erlaubt es diesem Server, ihn zu öffnen. Sende mein Projekt Abschlussarbeit von hier an den Laptop und halte es synchron.“
- „Verschiebe mein Projekt Steuern 2026 auf den Desktop-Computer zu Hause.“
- „Sende das Projekt Abschlussarbeit an meinen Laptop.“
- „Welche meiner Projekte werden mit einem anderen Computer synchron gehalten, und welche warten oder werden zurückgehalten?“
- „Synchronisiere mein Projekt Abschlussarbeit jetzt mit dem Laptop und sag mir, ob eine Datei auf beiden geändert wurde.“
- „Hör auf, mein Projekt Abschlussarbeit mit dem GPU-Rechner zu synchronisieren.“
- „Was hat das Projekt Abschlussarbeit in den letzten 30 Tagen zu API-Preisen gekostet, und welche Modelle hat es verwendet?“
