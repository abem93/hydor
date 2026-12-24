# Dateien, Git, Terminal und Vorschau

Über **Dateien**, **Git** und **System** in der Leiste links kannst du die Dateien auf diesem Computer durchsuchen, finden, öffnen und bearbeiten, sie zu Projekten und neuen Sitzungen hinzufügen und ihren Inhalt durchsuchen. Du kannst Jupyter-Notebooks ausführen, mit Git committen und pushen, Pull-Requests öffnen und prüfen, was ein Branch ändert.

Terminals, Vorschauen der hier laufenden Web-Apps, Vorher-nachher-Screenshots der Änderungen eines Agenten daran und eine Live-Ansicht, wie es dem Computer gerade geht (Überwachen), sind ebenfalls hier. So kannst du die Arbeit eines Agenten prüfen und abschließen, ohne die App zu verlassen.

![Die Git-Seite: die Änderungen eines Repositorys neben dem Diff einer Datei, das Commit-Feld und Sync](images/files-git.webp)

Wenn du in Tauri Dateien in einen Upload-Bereich ziehst, werden sie kopiert. Deine Originale bleiben an ihrem Platz.

Beim Ablegen einzelner Dateien bleibt ihr Inhalt erhalten, auch bei im Speicher erzeugten Dateien. Beim Ablegen von Ordnern bleiben verschachtelte Pfade und leere Ordner erhalten.

## System öffnen

Klicke in der Leiste auf **System** oder gehe zu [System](/system). Eine Reihe von Tabs unter dem Titel führt dich zu den einzelnen Bereichen, und jeder hat seine eigene Adresse:

- Die **Übersicht** ([öffnen](/system)) zeigt die Ressourcennutzung, aktive Sitzungen, Terminals und Vorschauen. Siehe [Die Übersicht](#the-overview).
- **Terminal** ([öffnen](/terminal)): Shells auf diesem Computer (siehe [Das Terminal verwenden](#use-the-terminal)).
- **Vorschau** ([öffnen](/preview)): die hier laufenden Web-Apps (siehe [Einen Dev-Server in der Vorschau ansehen](#look-at-a-dev-server-with-preview)). Sie erscheint nur auf den eigenen Seiten dieses Computers, nicht, während du einen anderen Computer ansiehst.
- Unter **Überwachen** ([öffnen](/system/monitor)) findest du ausführliche Diagramme und siehst, welche Sitzungen und Prozesse den Computer auslasten. Siehe [Diesen Computer in „Überwachen“ beobachten](#watch-this-computer-in-monitor).

Auf dem Smartphone nennt der Titel den Bereich, in dem du bist (**System / Überwachen**): Tippe darauf, um alle Bereiche von System zu sehen, vier pro Reihe, und tippe auf einen, um dorthin zu gehen. Die eigenen Schaltflächen eines Tabs (etwa „Aktualisieren“ der Vorschau) stehen rechts neben dem Titel.

Öffne **Dateien** oder **Git** in der Leiste links. Auf dem Handy findest du beides in der Schublade. Du kannst auch direkt zu [Dateien](/files) (siehe [Die Seite „Dateien“ öffnen](#open-the-files-page)) oder [Git](/git) (siehe [Deine Repositories auf der Git-Seite sehen](#see-your-repositories-on-the-git-page)) gehen. Auch Experimente hat ein eigenes Symbol (siehe [Experimente](/guide/experiments)).

## Die Übersicht

In der **Übersicht** siehst du den Namen des Computers, sein Betriebssystem und wie lange er schon läuft.

Du siehst, wie stark **Prozessor** (CPU) und **Arbeitsspeicher** ausgelastet sind und wie viele Daten über das **Netzwerk** ein- und ausgehen. Wenn verfügbar, siehst du auch die Auslastung der **Grafik**. Kleine Diagramme zeigen, wie sich die Werte zuletzt entwickelt haben. Unter **Datenträger** siehst du, wie voll der Hauptdatenträger ist und wie viel Platz noch frei ist. Klicke auf einen Messwert, um unter **Überwachen** direkt zum passenden Abschnitt zu gelangen.

![Systemübersicht mit dem Verlauf der Ressourcennutzung, CPU-Last und Arbeitsspeicher pro Sitzung, laufenden Terminals und Vorschauen der Web-Apps](images/files-git-overview.webp)

Du kannst die Listen der Sitzungen, Terminals und Vorschauen nach Name, Ordner oder Port filtern. Klicke auf die Überschrift einer Liste, um die vollständige Ansicht zu öffnen.

- Wenn die Daten verfügbar sind, siehst du unter **Sitzungen** die aktuelle CPU-Last und den Speicherverbrauch jeder aktiven Sitzung. Klicke auf eine Sitzung, um sie zu öffnen.
- Klicke auf ein Terminal, um zu seiner Shell zurückzukehren. Mit **Neues Terminal** startest du eine weitere.
- Die **Vorschau** listet die hier laufenden Web-Apps mit ihren Ports auf. Klicke auf eine App, um sie anzusehen. Wenn du zu einem entfernten Computer wechselst, ist die **Vorschau** ausgeblendet.

## Die Seite „Dateien“ öffnen

Am Computer findest du [Dateien](/files) in der Leiste links direkt unter **Sitzungen**. Auf dem Handy öffnest du die Seite über die Schublade. Du kommst dorthin zurück, wo du aufgehört hast. Am Computer kannst du mehrere Ordner und Dateien gleichzeitig geöffnet lassen.

- Links unter **Orte** findest du zuletzt geöffnete Dateien, Ordner und den Papierkorb (siehe [Orte](/guide/files-git#places)).
- Der aktuelle Ordner mit seinem Inhalt (siehe [Einen Ordner durchsuchen](/guide/files-git#browse-a-folder)). Mit **+** öffnest du einen weiteren Tab an derselben Stelle. Solange die App geöffnet ist, behält jeder Ordnertab seinen Verlauf, Filter, die Auswahl und die Scrollposition.

![Die Seite Dateien mit den Orten neben dem geöffneten Ordner](images/files-git-files.webp)

Mit den Schaltflächen an den Enden der Tableiste blendest du links **Orte** und rechts den Inspektor ein oder aus. In einem schmalen Fenster öffnen sie sich über dem Ordner.

Auf dem Smartphone füllt der Ordner den Bildschirm. Sein Name oben rechts öffnet die Orte vom unteren Bildschirmrand aus; **‹** mit dem Namen des übergeordneten Ordners unter dem Titel geht einen Ordner nach oben, und die Zurück-Taste deines Smartphones führt zum vorherigen Ordner. Eine Datei öffnet sich auf einer eigenen Seite mit **Zurück**.

Weitere Wege dorthin:

- Klicke auf den Ordner unter dem Titel einer Sitzung oder nutze das Menü der Sitzung (⋯) → **Ordner und Code** → **Ordner durchsuchen**: Dateien öffnet sich in diesem Ordner.
- Eine Datei, die ein Agent geändert oder dir übergeben hat, oder ein Link auf eine Datei in seiner Antwort, öffnet sich in einem Fenster über der Unterhaltung, sodass du deine Stelle behältst.
  - **In Dateien öffnen** verschiebt sie auf die Seite „Dateien“.
  - **Vollbild** (das Pfeilsymbol) lässt das Fenster die ganze App ausfüllen, und **Vollbild beenden** bringt es zurück (die nächste Datei öffnet sich so, wie du die letzte verlassen hast, in diesem Browser).
  - ✕ oder Esc schließt es (wenn du etwas geändert, aber nicht gespeichert hast, fragt es zuerst „Änderungen verwerfen?“).
  - Der Pfad der Datei steht darüber wie auf der Seite „Dateien“. Ein Ordner darin öffnet sich im selben Fenster, mit der dort ausgewählten Datei (bei nicht gespeicherten Änderungen fragt es vorher), und **‹** oben im Fenster führt zurück zur Datei.
  - Siehe [Dokumente, die er erstellt oder geändert hat](/guide/documents-voice#documents-it-made-or-changed-and-file-names-in-its-reply).
- Der Tab **Dateien** eines Projekts zeigt die eigenen Ordner des Projekts (siehe [Projekte und Wissen](/guide/projects)).

## Orte

- **Zu einem Ordner wechseln**: Finde einen Ordner über seinen Namen oder gib seinen Pfad ein (`~/code/shop`); die Projekte und angehefteten Ordner stehen zuerst. Tab oder der Pfeil am Ende einer Zeile listet die Ordner darin auf.
- **Zuletzt geöffnete Dateien**: die Dateien, die du zuletzt in diesem Browser geöffnet hast, die letzte zuerst, jede mit ihrem Ordner. Nicht mehr vorhandene sind entsprechend gekennzeichnet; **Nicht mehr vorhandene Einträge entfernen** nimmt sie aus der Liste.
- **Persönlicher Ordner**: dein eigener Ordner, in dem deine Dateien liegen. Der Ordner, in dem neue Sitzungen starten, steht darunter, wenn er nicht dein persönlicher Ordner ist.
- **Angepinnt**: Ordner, die du angeheftet hast, auf jedem Gerät dieselben. Um einen anzuheften, nutze sein Menü oder das ⋯ des Ordners → **An „Orte“ anheften**; um ihn zu lösen, zeige darauf und klicke auf ✕ oder nutze **Nicht mehr unter „Orte“ anheften**.
- **Projekte**: der eigene Ordner jedes Projekts.
- **Bisherige Arbeitsordner der Sitzungen**: die Ordner, in denen Sitzungen zuletzt gearbeitet haben.
- **Papierkorb**: was du gelöscht hast (siehe [Löschen und wiederherstellen](/guide/files-git#delete-and-put-back)).

Klappe unter **Orte** einen Ordner mit dem Pfeil auf. Strg+Klick (⌘+Klick auf dem Mac) oder ein Mittelklick öffnet ihn in einem neuen Tab. Ziehe Dateien auf einen Ordner in der Liste oder auf seinen Tab.

## Einen Ordner durchsuchen

Mit **Zurück** und **Vorwärts** wechselst du im aktuellen Tab zwischen besuchten Ordnern. In der Leiste über dem Ordner findest du weitere Funktionen.

- **Übergeordneter Ordner** (der Pfeil nach oben).
- Der Pfad des Ordners in Schritten: ein Haus für deinen persönlichen Ordner, dann **code › shop**; ein Ordner außerhalb deines persönlichen Ordners beginnt bei **Computer** (`/`).
  - Klicke auf einen Schritt, um dorthin zu gehen, oder ziehe Zeilen darauf, um sie dorthin zu verschieben.
  - Ein langer Pfad faltet seine Mitte zu **…** zusammen, das die Ordner dazwischen auflistet.
  - Klicke auf den letzten Ordner oder den Stift, gib einen Pfad wie `~/code` oder `../notes` ein und drücke Enter. Der kleine Pfeil öffnet **Zu einem Ordner wechseln**.
- **Filtern** grenzt die Liste beim Tippen nach Namen ein. Mit Enter durchsuchst du auch Unterordner nach Namen und Inhalten (siehe [Dateien durchsuchen](/guide/files-git#search-files)).
- Mit **Dateien hochladen** lädst du Dateien in diesen Ordner hoch (siehe [Dateien und Ordner hochladen](#upload-files-and-folders)). Der Pfeil neben **Neuer Ordner** öffnet **Neu**.
- **Neu**: **Neuer Ordner**, **Neue Datei**, **Neues Notebook**, **Dateien hochladen** und **Ordner hochladen**. Im Tab **Dateien** eines Projekts erstellt es auch, was die App erstellt, im Projekt (siehe [Dateien](/guide/projects#files)).
- Wechsle zwischen **Als Liste** und **Als Kacheln mit Bildern**. Auf dem Computer zeigt die Seite **Dateien** anfangs eine Liste. Der Browser merkt sich deine Wahl.
- **Mehr** (⋯): **Sortieren nach** (**Name**, **Änderungsdatum**, **Größe** oder **Typ** und **Reihenfolge umkehren**), **Versteckte Dateien anzeigen**, **An „Orte“ anheften**, **Neue Sitzung in diesem Ordner**, **Hier ein Terminal öffnen**, **Pfad kopieren**, **Im Finder anzeigen**, **Im Datei-Explorer anzeigen** oder **Im Ordner anzeigen** (in der Desktop-App; siehe [Mit Dateien und Ordnern arbeiten](/guide/files-git#work-with-files-and-folders)), **Als .zip herunterladen** und **Aktualisieren**.

![Ein Ordner als Liste, mit der Leiste darüber, zwei an Ort und Stelle geöffneten Ordnern und den Buchstaben, die Git neben Dateien setzt: U für eine neue Datei, M für eine geänderte](images/files-git-folder.webp)

**Kacheln** zeigen den Namen, ein Bild und bei manchen Dateien ein Kürzel wie PDF oder CSV. Zeige auf eine Kachel, um das ⋯-Menü zu sehen. Das Bild hängt von der Datei ab.

- bei Bildern das Bild selbst; bei Videos ein Einzelbild;
- bei PDFs die erste Seite; bei Word-, PowerPoint-, Excel- und OpenDocument-Dateien ihre erste Seite, Folie oder die ersten Zellen (oder das Bild, das die Datei mitbringt);
- bei HTML-Dateien und Jupyter-Notebooks so, wie sie geöffnet aussehen;
- bei Text-, Markdown-, Code-, CSV- und JSON-Dateien ihre ersten Zeilen auf einer papierähnlichen Kachel;
- bei allem anderen das Symbol seines Typs.

Die App zeichnet diese Bilder auf diesem Computer mit dem, was sie hat: ffmpeg für Videos und Bilder, poppler für PDFs, ihren eigenen Browser für Dokumente und Seiten und Quick Look auf einem Mac.

Eine Datei, die sie nicht zeichnen kann (ein unbekannter Typ, kein Werkzeug dafür hier, eine zu große Datei oder eine, bei der es fehlgeschlagen ist), zeigt das Symbol ihres Typs oder ihre ersten Zeilen. Die Bilder werden 30 Tage lang im Datenordner der App aufbewahrt, sodass ein Ordner, in den du zurückkehrst, sie sofort zeigt; eine geänderte Datei bekommt ein neues.

**Die Liste** zeigt Ordner zuerst. In ihr zeigen Bilder eine kleine Vorschau anstelle ihres Symbols. Für jeden Eintrag zeigt sie seinen Namen, wann er geändert wurde („gerade eben“, „vor 5 Min.“, die Uhrzeit für heute, „Gestern“ oder das Datum) und seine Größe. Klicke auf den Titel einer Spalte, um danach zu sortieren, und noch einmal, um die Reihenfolge umzukehren.

Auf der Seite **Dateien** wählst du eine Datei oder einen Ordner mit einem Klick aus. Rechts siehst du eine Vorschau und Details. Bei einer gespeicherten Seite führt ein Link zur Sitzung, die sie erstellt hat, sofern diese verfügbar ist.

- Öffne das ausgewählte Element mit einem Doppelklick oder mit Enter. Auf einem Touchscreen genügt einmaliges Tippen, im Tab **Dateien** eines Projekts ein Klick. Der Pfeil neben einem Ordner klappt ihn an Ort und Stelle auf.
- Die Leertaste öffnet die schreibgeschützte **Schnellvorschau**. Blättere mit den Pfeiltasten, öffne das Element mit Enter oder schließe die Vorschau mit Esc. Sie zeigt bis zu 400 Einträge eines Ordners und Text oder Code unter 1 MB an und spielt Audio und Video ab. Bei anderen Dateien siehst du eventuell nur ein Vorschaubild oder ein Symbol.
- Die untere Leiste zeigt die Anzahl der Elemente und die Größe der ausgewählten Dateien.
- Die Liste aktualisiert sich alle 5 Sekunden, während du sie ansiehst, sodass Dateien, die die Agenten erstellen, von selbst erscheinen.

Auf dem Smartphone zeigt jede Zeile Größe und Datum unter dem Namen; die Suchschaltfläche öffnet das Feld, **Mehr** enthält auch **Als Liste**, **Als Kacheln mit Bildern** und **Mehrere auswählen**, und die Schaltfläche **+** unten rechts fügt einen Ordner oder eine Datei hinzu oder lädt hoch.

Jeder Ordner hat eine eigene Adresse, sodass die Zurück-Taste des Browsers zum vorherigen Ordner führt. Der angezeigte Ordner ist auch der, den andere Teile der App mit „dem in Dateien geöffneten Ordner“ meinen. Er wird in diesem Browser gespeichert, getrennt für jeden Computer, den du verwendest (siehe [Weitere Computer](/guide/devices#use-other-machines-from-one-app)).

### Was die Buchstaben neben Dateien bedeuten

In einem Git-Repository (einem Ordner, dessen Verlauf Git festhält) tragen Dateien mit Änderungen seit dem letzten Commit einen Buchstaben und eine Farbe:

- **M**: geändert.
- **A**: neu und bereits zu Git hinzugefügt.
- **U**: neu und noch nicht in Git.
- **D**: gelöscht.
- **R**: umbenannt.
- **C**: ein Konflikt, der gelöst werden muss.
- **•** an einem Ordner: Darin hat sich etwas geändert.

## Mit Dateien und Ordnern arbeiten

Jede Zeile hat ein Menü. Zeige auf die Zeile und klicke am Ende auf **Mehr** (⋯) oder klicke mit der rechten Maustaste darauf; auf dem Smartphone tippst du auf ⋯. Es enthält:

- **Öffnen**. Auf dem Computer kannst du für einen Ordner auch **In neuem Tab öffnen** wählen.
- **Bild bearbeiten** oder **Video bearbeiten** (bei einem Bild oder Video): Die Datei öffnet sich im Bild- bzw. Video-Editor. Dort überschreibt **Speichern** die Datei (die alte Version kommt in den Papierkorb) und **Kopie speichern** legt „Name (bearbeitet)“ daneben ab (siehe [Bilder und Videos bearbeiten](/guide/library#edit-pictures-and-videos)).
- **Sitzung damit starten** (bei einer Datei; siehe [Sitzung mit Dateien starten](/guide/files-git#start-a-session-with-files)) oder **Neue Sitzung in diesem Ordner** (bei einem Ordner: die Startseite, auf der dieser Ordner ausgewählt ist).
- **Zu einem Projekt hinzufügen** (siehe [Dateien zu einem Projekt hinzufügen](/guide/files-git#add-files-to-a-project)).
- **An „Orte“ anheften** oder **Nicht mehr unter „Orte“ anheften** (bei einem Ordner).
- **Umbenennen** (F2), **Duplizieren**, **Verschieben nach** und **Kopieren nach**.
- **Hier ein Terminal öffnen** (bei einem Ordner): eine neue Shell in diesem Ordner, auf dem Computer im unteren Bereich, auf dem Smartphone auf der Seite „Terminal“.
- **Pfad kopieren**: der vollständige Pfad zum Einfügen an beliebiger Stelle.
- **Im Finder anzeigen** (Mac), **Im Datei-Explorer anzeigen** (Windows) oder **Im Ordner anzeigen** (Linux): In der Desktop-App öffnet dies bei einer Datei oder einem Ordner auf diesem Computer den eigenen Dateimanager des Systems mit dem ausgewählten Element. Der Name verrät, welcher bei deinem System gemeint ist. In der Web-App gibt es das nicht, ebenso nicht für Dateien eines anderen Computers.
- **Herunterladen** oder **Als .zip herunterladen** bei einem Ordner.
- **Löschen** (die Entf-Taste).

### Mehrere auswählen

Um mehrere Dinge auf einmal zu bearbeiten, wähle sie aus:

- Auf dem Computer klickst du auf das Kästchen am Anfang einer Zeile (es erscheint, wenn du auf die Zeile zeigst), mit Strg+Klick (⌘+Klick auf dem Mac) fügst du eines hinzu, mit Shift+Klick wählst du alles ab dem zuletzt Ausgewählten aus, und mit Strg+A wählst du alles aus.
- Auf dem Smartphone hältst du eine Zeile gedrückt und tippst dann auf die anderen; oder **Mehr** → **Mehrere auswählen**.

Die Leiste zeigt die Anzahl der ausgewählten Elemente. Über ⋯ kannst du sie gemeinsam verschieben, kopieren oder löschen. Auf dem Handy findest du die Aktionen über der Liste. ✕ hebt die Auswahl auf.

### Mit der Tastatur arbeiten

Klicke zuerst auf der Seite **Dateien** in einen Ordner. Auf dem Mac verwendest du ⌘ für Strg und die Wahltaste für Alt.

| Tasten | Was sie bewirken |
| --- | --- |
| ↑ ↓ | Zur Zeile darüber oder darunter gehen (mit Shift wird dabei ausgewählt) |
| → ← | Einen Ordner direkt in der Liste öffnen oder schließen; bei Kacheln die Kachel daneben |
| Enter | Öffnen |
| Leertaste | **Schnellvorschau** |
| Alt+← / Alt+→ | **Zurück** / **Vorwärts** |
| Strg+F / Strg+L | **Filtern** / Ordnerpfad bearbeiten |
| Strg+Shift+N | **Neuer Ordner** |
| Strg+X / Strg+C / Strg+V | **Ausschneiden** / **Kopieren** / **Einfügen** |
| Shift+F10 | Menü des Elements öffnen |
| Rücktaste / Alt+↑ | Zum übergeordneten Ordner wechseln |
| Entf | Löschen |
| F2 | Umbenennen |
| Strg+A | Alles auswählen |
| Esc | Erst die Dateiablage leeren, dann die Auswahl aufheben, dann den Filter löschen |

Sobald du einen Buchstaben tippst, wird die Liste gefiltert. Wenn der Browser Strg+L abfängt, nutze den Stift neben dem Pfad.

### Datei oder Ordner anlegen

1. Klicke auf **Neu** → **Neuer Ordner**, **Neue Datei** oder **Neues Notebook** (auf dem Smartphone auf die Schaltfläche **+**).
2. Tippe den Namen in das Feld, das in der Liste erscheint, und drücke Enter. Mit Esc brichst du ab.

Eine neue Datei ist leer und öffnet sich sofort im Editor. Ein neues Notebook heißt `Untitled.ipynb` (`Untitled 2.ipynb`, wenn der Name vergeben ist), bis du einen anderen Namen eingibst; es beginnt mit einer leeren Code-Zelle und öffnet sich als Notebook. Auch eine neue Datei, deren Name auf `.ipynb` endet, beginnt als leeres Notebook. Ist der Name vergeben, sagt dir die App das und legt nichts an.

### Umbenennen oder verschieben

- **Umbenennen** macht aus dem Namen ein Feld. Mit Enter übernimmst du den neuen Namen, mit Esc bleibt er, wie er war.
- **Verschieben nach** zeigt zuerst deine Projekte und angehefteten Ordner, dann die zuletzt verwendeten Ordner, mit einem Feld, um einen beliebigen Ordner nach Namen zu finden oder seinen Pfad einzutippen. Wähle einen aus, und die Datei oder der Ordner wird dorthin verschoben. Eine Meldung sagt, wohin es ging, mit **Rückgängig machen**.
- Auf dem Computer ziehst du Zeilen auf einen Ordner (in der Liste, auf einen Schritt des Pfads oder zu den Orten), um sie dorthin zu verschieben; gemeinsam ausgewählte Dateien werden zusammen verschoben. Halte beim Ablegen Alt (Option auf dem Mac) gedrückt, um stattdessen zu kopieren.

Ein Ordner kann nicht in sich selbst verschoben werden, und beim Verschieben wird nichts ersetzt: Wenn es am Ziel bereits etwas mit diesem Namen gibt, wird das Verschieben abgebrochen.

### Duplizieren und kopieren

- **Duplizieren** legt daneben eine Kopie an, deren Name hinter dem Namen „copy“ trägt (`report copy.pdf`, dann `report copy 2.pdf`).
- **Kopieren nach** kopiert in einen anderen Ordner, den du wie bei **Verschieben nach** auswählst. Ist der Name dort vergeben, wird die Kopie auf dieselbe Weise benannt. **Anzeigen** in der Meldung öffnet diesen Ordner.

Wähle auf der Seite **Dateien** die Aktion **Ausschneiden** oder **Kopieren**, öffne den Zielordner und wähle **Einfügen**. Das funktioniert auch zwischen Tabs im selben Hydor-Fenster. Die Zwischenablage des Systems bleibt unverändert. Speichere Änderungen vor dem Verschieben. Ausgeschnittene Dateien werden erst beim Einfügen verschoben.

### Löschen und wiederherstellen

**Löschen** verschiebt die Datei oder den Ordner samt Inhalt sofort in den Papierkorb, und eine Meldung sagt dir das mit **Rückgängig machen**. Nichts geht verloren, solange du den Papierkorb nicht leerst.

Der **Papierkorb** unter den Orten listet auf, was du gelöscht hast, das Letzte zuerst: jeweils mit dem früheren Speicherort, dem Zeitpunkt des Löschens und der Größe.

- **Wiederherstellen** bringt es dorthin zurück, wo es war. Hat inzwischen etwas anderes seinen Platz eingenommen, kommt es daneben zurück, mit „copy“ hinter dem Namen. Dinge, die gelöscht wurden, bevor die App sich merkte, woher sie stammen, fragen stattdessen nach einem Ordner.
- Unter **Mehr** (⋯) findest du **In einen anderen Ordner verschieben** und **Endgültig löschen**.
- **Papierkorb leeren** löscht alles darin endgültig, sobald du zustimmst.

Der Papierkorb ist ein Ordner im Datenordner der App (zum Beispiel `~/.hydor/trash`); auf seiner Seite steht, wo er liegt. Dein Home-Ordner und der oberste Ordner (`/`) können nicht gelöscht werden. Was auf einem anderen Laufwerk als dem Datenordner der App liegt, kann nicht in den Papierkorb: Die App fragt zuerst „… endgültig löschen?“.

### Herunterladen

Eine Datei wird als sie selbst heruntergeladen. Ein Ordner oder mehrere gemeinsam ausgewählte Dinge werden als eine .zip-Datei heruntergeladen, die beim Herunterladen erstellt wird. Eine .zip-Datei lässt `.git`- und `node_modules`-Ordner aus und fasst bis zu 4 GB und 65.000 Dateien.

## Dateien zu einem Projekt hinzufügen

Ein Projekt bewahrt die Dateien eines Projekts in seinem Ordner auf und kann mit anderen Ordnern von dir dort arbeiten, wo sie liegen (siehe [Projekte und Wissen](/guide/projects)). So fügst du etwas hinzu:

1. Öffne das Menü einer Datei oder eines Ordners (oder wähle mehrere aus) und klicke auf **Zu einem Projekt hinzufügen**.
2. Wähle das Projekt aus oder **Neues Projekt**, um zuerst eines dafür anzulegen.

Eine Datei wird in den obersten Bereich des Projektordners kopiert oder in einen Ordner darin, den du auswählst. Ein Ordner wird nicht kopiert: Er kommt zu den Ordnern hinzu, mit denen das Projekt arbeitet, und bleibt, wo er ist. Eine Meldung sagt, was hinzugefügt wurde, mit **Anzeigen**, das den Tab **Dateien** des Projekts öffnet. Was bereits im Projekt ist, bleibt unverändert.

**Zu einem Projekt hinzufügen** findest du auch unter **Mehr** (⋯) einer Datei im Editor, im Fenster, in dem sich eine Datei über einer Sitzung öffnet, auf den Karten von Dateien, die ein Agent dir übergeben hat, und bei Bildern, die ein Agent erstellt hat.

Sitzungen, die du im Projekt startest, finden die Dateien dann dort: Jeder wird gesagt, was der Ordner des Projekts enthält und mit welchen anderen Ordnern es arbeitet.

**Einen Ordner im Projekt auswählen.** Ein Klick auf ein Projekt legt das Element oben in dessen Ordner ab.

Ein Projekt, dessen Ordner Unterordner hat, zeigt außerdem am Ende seiner Zeile eine Ordner-Schaltfläche (**Einen Ordner darin auswählen**). Sie listet diese Ordner auf:

- Klicke auf einen, um das Element dort abzulegen, oder auf sein › (**Ordner darin anzeigen**), um hineinzugehen.
- Die erste Zeile, **Oberste Ebene von** *dem Projekt* (**Dieser Ordner**, sobald du in einem bist), wählt den Ordner, in dem du dich befindest, und die Zeile darüber geht wieder nach oben.

Dieselbe Auswahl findest du bei **Behalten** (dessen Menü **Speichern in**), **Kopie behalten**, **In ein Projekt verschieben** und **In ein anderes Projekt verschieben**, im **Speichern**-Menü (▾) des Browsers und beim Projekt im Fenster **Neu**. Wählst du einen Ordner in dem Projekt, in dem das Element schon ist, wird seine Datei dorthin verschoben. Die Meldung nennt dann den Ordner („notes.pdf zu drafts hinzugefügt“, „In drafts verschoben“).

## Behaltene Dinge sind auch Dateien

Was du oder ein Agent in einem Projekt behältst (siehe [Eine Seite behalten](/guide/library#keep-a-page)), hat außerdem eine eigene Datei im Ordner des Projekts, benannt nach seinem Titel. So erscheint es in **Dateien**, im Finder oder Datei-Explorer und für Agenten, die in diesem Ordner arbeiten. Hydor schreibt die Datei nach jedem Speichern neu, egal ob von dir oder einem Agenten.

- Ein Dokument ist eine Word-Datei (.docx), eine Tabelle eine Excel-Datei (.xlsx), ein Notebook eine .ipynb-Datei und ein Diagramm eine draw.io-Datei (.drawio).
- Folien für das Web, die übliche Art, sind eine Webseite (.html); PowerPoint-kompatible Folien sind eine PowerPoint-Datei (.pptx).
- Eine Seite, ein Design oder eine gespeicherte Webseite ist eine .html-Datei.
- Ein LaTeX-Dokument ist eine .tex-Datei oder ein nach ihm benannter Ordner, wenn es Bilder oder andere Dateien enthält.
- Ein Bild, ein Video oder ein Ton ist eine Datei der jeweiligen Art.

Das gilt auch für das, was Agenten in den Sitzungen eines Projekts speichern. Boards haben keine Datei, da ihre Karten live sind, und nichts, was eine Sitzung als **Vertraulich** markiert hat, gelangt in den Ordner.

Dinge, die du in einem Projekt behalten hast, bevor Hydor das tat, bekommen ihre Dateien kurz nach dem Start. Ein Agent kann den Ordner im Projekt benennen, in den eine Datei kommt, und einer, der in so einem Ordner arbeitet, speichert dort. Agenten wird gesagt, ein behaltenes Ding mit den Werkzeugen zu ändern, die es speichern, statt seine Datei zu bearbeiten.

**Eines öffnen.** In **Dateien** und im Tab **Dateien** eines Projekts trägt die Datei ein Kennzeichen, das sagt, was sie ist (**Dokument**, **Folien**, **Bild** …).

- Öffne die Datei im Editor von Hydor oder auf der Seite für das Bild, Video oder die Audiodatei, um Versionen, Kommentare und Freigaben zu sehen.
- Ihr ⋯-Menü ist das Menü einer Datei (siehe [Mit Dateien und Ordnern arbeiten](/guide/files-git#work-with-files-and-folders)); was zum Ding selbst gehört, etwa Teilen, Exportieren oder das Verschieben nach **Kein Projekt**, findest du auf der Seite, die sich öffnet.
- Bei einem Ordner mit der Kennzeichnung **LaTeX** öffnest du zuerst den Ordner und dann main.tex, um das Dokument zu bearbeiten.

**Änderungen außerhalb von Hydor.** Wenn du, ein anderes Programm (etwa Word) oder das Skript eines Agenten die Datei ändert, kommt die Änderung als neue Version zurück, die in den Versionen des Dings als **in der Datei geändert** erscheint. Ein Bild, ein Video oder ein Ton behält die bisherige Fassung unter seinen **Früheren Versionen**.

- Hast du es in der Zwischenzeit auch in Hydor geändert, werden beide als Versionen behalten, und die von Hydor bleibt die aktuelle.
- Bevor Hydor eine außerhalb geänderte Datei überschreibt, kommt eine Kopie davon in den Papierkorb.
- Eine Datei, die Hydor nicht zurücklesen kann (das .html von Folien für das Web oder eine beschädigte Datei), oder die Datei einer gesperrten Seite wird daneben als „*Name* (außerhalb von Hydor geändert)“ aufbewahrt, und eine neue Datei wird geschrieben.
- Eine außerhalb von Hydor gelöschte Datei wird bei der nächsten Änderung des Dings neu geschrieben. Sie außerhalb von Hydor umzubenennen oder zu verschieben, gilt als Löschen: Die verschobene Datei bleibt eine einfache Datei.

**Umbenennen, verschieben und löschen.** Die Verknüpfung folgt der Datei:

- Benenne die Datei in den **Dateien** von Hydor um oder verschiebe sie, und sie bleibt verknüpft. Ändert sich der Titel des Dings, benennt Hydor auch die Datei um, es sei denn, du hast sie selbst umbenannt. Eine neue Endung (etwa .docx zu .txt) macht sie zu einer einfachen Datei, und das Ding bekommt bei der nächsten Änderung eine neue.
- Verschiebst du die Datei in den Ordner eines anderen Projekts, wandert das Ding in dieses Projekt. Verschiebst du sie aus allen Projektordnern heraus, verlässt das Ding sein Projekt.
- Löschst du die Datei in **Dateien**, verlässt das Ding sein Projekt. Das Ding selbst bleibt bestehen, und das Suchfeld findet es.
- Löschst du das Ding in Hydor oder verschiebst es nach **Kein Projekt**, kommt seine Datei in den Papierkorb. Verschiebst du es in ein anderes Projekt, wandert seine Datei in den Ordner dieses Projekts.
- Löschst du das Projekt, bleiben die Dateien, wo sie sind, als einfache Dateien.

**Ein Bild, das du schon hattest.** Wenn du ein Bild, ein Video oder einen Ton aus einer Datei behältst, die schon im Ordner des Projekts liegt, wird diese Datei als seine eigene verwendet, ohne Kopie. Hydor verschiebt sie nie und legt sie nie in den Papierkorb. Was du in Hydor bearbeitest, wird darin gespeichert, und die früheren Versionen werden wie bei jedem Bild behalten.

## Sitzung mit Dateien starten

So startet eine neue Sitzung mit einigen Dateien:

1. Wähle auf dem Computer bis zu 20 Dateien oder Ordner aus und klicke rechts im Inspektor oder unten in der Leiste auf **Neue Sitzung**. Im Menü einer einzelnen Datei gibt es auch **Sitzung damit starten**. Auf dem Handy wählst du die Dateien aus und tippst auf **Sitzung starten**.
2. Die Startseite öffnet sich mit den Dateien im Nachrichtenfeld, jeweils mit dem Vermerk „auf diesem Computer“. Mit ✕ entfernst du eine Datei, mit **Dateien anhängen** fügst du eine von deinem Gerät hinzu. Wähle den Ordner im Nachrichtenfeld und den Agenten unter **Optionen → Agent**.
3. Tippe, was damit geschehen soll, und drücke auf **Starten**.

In der Nachricht erhält der Agent die Pfade auf diesem Computer. Du musst nichts hochladen. Bilder (PNG, JPEG, GIF und WebP bis 5 MB) gehen zusätzlich an das Modell.

Um im aktuellen Ordner zu arbeiten, hebe die Auswahl auf und wähle **Ordner verwenden**. Du kannst auch im Menü eines Ordners **Neue Sitzung in diesem Ordner** wählen.

**Sitzung damit starten** findest du auch unter **Mehr** (⋯) einer Datei im Editor, im Fenster, in dem sich eine Datei über einer Sitzung öffnet, auf den Karten von Dateien, die ein Agent dir übergeben hat, und bei Bildern, die ein Agent erstellt hat.

## Dateien und Ordner hochladen

- Wähle **Dateien hochladen** oder **Neu** → **Ordner hochladen**. Auf dem Handy tippst du auf **+** → **Dateien hochladen**, um Dateien oder Fotos auszuwählen.
- Auf dem Computer ziehst du Dateien oder ganze Ordner von deinem Desktop auf den Ordner, auf einen Ordner darin oder auf einen Ort („Dateien hier ablegen, um sie hochzuladen“). Leere Ordner kommen ebenfalls mit.

Uploads erscheinen unten rechts im Bereich **Uploads**: wie viel schon übertragen ist, Datei für Datei. **Abbrechen** stoppt einen, und mit ✕ entfernst du einen abgeschlossenen aus dem Bereich. Große Dateien werden in 32-MB-Stücken hochgeladen.

Bevor etwas gesendet wird, prüft die App, ob es in diesem Ordner Dateien mit denselben Namen gibt. Falls ja, listet der Bereich sie auf („3 sind bereits vorhanden“) mit drei Möglichkeiten:

- **Ersetzen**: Sie über die vorhandenen hochladen.
- **Vorhandene Dateien überspringen**: Nur die neuen hochladen.
- **Abbrechen**: Nichts hochladen.

## Eine Datei öffnen und bearbeiten

Auf dem Computer öffnet sich eine Datei in einem eigenen Tab. Klicke auf einen Ordnertab, um weiterzublättern. Die letzten 12 Dateien bleiben als Tabs geöffnet. Mit ✕ oder einem Mittelklick schließt du einen Tab. Unter **Zuletzt geöffnete Dateien** findest du die zuletzt geöffneten Dateien.

![Eine im Editor geöffnete Datei: oberhalb des Textes ihr Pfad und die Werkzeuge, unterhalb der Cursor, die Sprache, die Einrückung und die Zeilenenden](images/files-git-editor.webp)

Über der Datei wird ihr Pfad angezeigt: ein Haus für deinen Home-Ordner (oder **Computer** bei einer Datei außerhalb davon), dann die Ordner, dann der Name der Datei.

- Jeder Ordner führt zu diesem Ordner auf der Seite „Dateien“, wobei dort der nächste Schritt des Pfads ausgewählt ist.
- „…“ listet die Ordner dazwischen auf, wenn der Pfad lang ist (**Die Ordner dazwischen**).
- Der Name der Datei zeigt sie ausgewählt in ihrem Ordner (**Im Ordner anzeigen**).
- Auf einem Smartphone öffnet die Ordnerzeile unter dem Dateinamen **Zu einem Ordner wechseln**: jeden Ordner auf dem Pfad, dann **Im Ordner anzeigen**.

Derselbe Pfad wird auch über den Dateien der Editoren für [Word-, Excel-, CSV- und LaTeX-Dateien](#edit-word-excel-csv-and-latex-files) angezeigt.

Der Editor nummeriert die Zeilen, färbt den Text je nach Sprache der Datei ein, hebt zusammengehörige Klammern hervor und klappt auf einem Computer Blöcke ein und schlägt beim Tippen Vervollständigungen vor. Mit der Tab-Taste rückst du ein.

Zum Speichern klickst du auf **Speichern** (die Schaltfläche leuchtet auf, sobald du etwas änderst) oder drückst Ctrl+S (⌘S auf dem Mac). Ein Punkt neben dem Namen der Datei bedeutet, dass es ungespeicherte Änderungen gibt.

- Die App behält sie, solange sie geöffnet ist: Wechsle zum Tab einer anderen Datei und komm zurück, und die Datei ist so, wie du sie verlassen hast, mit ihrem Rückgängig-Verlauf, dem Cursor und deiner Stelle.
- Ein Punkt auf dem Tab der Datei zeigt, dass sie ungespeicherte Änderungen hat. Wenn du so einen Tab schließt (mit seinem ✕ oder per Mittelklick) oder die Datei auf einem Smartphone mit **Zurück** verlässt, fragt die App **Änderungen speichern?**: **Speichern**, **Nicht speichern** oder **Abbrechen**.
- Wenn du die Seite neu lädst oder schließt, gehen ungespeicherte Änderungen verloren, und der Browser fragt vorher nach.
- Eine Datei, deren Zeilen auf Windows-Art enden (CRLF), wird genauso gespeichert und nicht in die andere Form umgewandelt.

### Die Werkzeuge des Editors

Auf einem Computer zeigt die Leiste über der Datei ihren Pfad und diese Schaltflächen:

- **Vorschau** (Markdown-Dateien): die Datei, wie sie sich liest, mit Überschriften, Tabellen, ihren eigenen Bildern (aus dem Ordner neben der Datei) und Links zu anderen Dateien. Klicke noch einmal darauf, um zu bearbeiten. Markdown-Dateien öffnen sich zuerst als Vorschau.
- **Als Seite anzeigen** (HTML-Dateien): führt die Seite in einem von der App abgeschotteten Frame aus, der die Dateien daneben laden kann. HTML-Dateien öffnen sich zuerst als Seite. Der Link der Seite gilt eine Stunde; danach öffne die Datei erneut.
- **Änderungen seit dem letzten Commit**: die Unterschiede der Datei zu ihrem letzten Commit, hinzugefügte Zeilen in Grün und entfernte in Rot. Es erscheint „Keine Änderungen“, wenn die Datei ihrem letzten Commit entspricht oder nicht in einem Git-Repository liegt. Wenn du zu **Vorschau** oder **Änderungen** wechselst und zurückkehrst, bleibt der Text unverändert, mit seinem Rückgängig-Verlauf, dem Cursor und deiner Stelle.
- **Automatischer Zeilenumbruch**: bricht lange Zeilen um, statt seitlich zu scrollen. Die Auswahl wird gespeichert.
- **Fragen**: bittet einen Agenten, die Datei zu ändern oder etwas dazu zu beantworten ([unten](#ask-an-agent-about-the-file)).
- **Terminal in diesem Ordner**: eine neue Shell im Ordner der Datei.
- **Herunterladen**.
- **Mehr** (⋯): **Finden**, **Ersetzen**, **Zu Zeile springen**, **Frage zur Auswahl stellen** und **Tastenkombinationen**, dann **Sitzung damit starten**, **Zu einem Projekt hinzufügen**, **Im Ordner anzeigen**, **Im Finder anzeigen**, **Im Datei-Explorer anzeigen** oder **Im Ordner anzeigen** (in der Desktop-App) und **Pfad kopieren**.
- **Speichern**.

Um Text in der Datei zu finden, drücke Ctrl+F (⌘F auf dem Mac), während der Cursor in ihr steht: Oben öffnet sich eine Suchleiste, mit Ersetzen (Ctrl+H oder ⌘⌥F auf dem Mac). Mit Ctrl+G (⌘⌥G auf dem Mac) springst du zu einer Zeile.

Klicke mit der rechten Maustaste in den Text (oder drücke die Menütaste oder Shift+F10 für das Menü am Cursor) für **Ausschneiden**, **Kopieren**, **Einfügen**, **Alles auswählen**, **Finden**, **Ersetzen**, **Zu Zeile springen** und **Frage zur Auswahl stellen**; Letzteres öffnet [Fragen](#ask-an-agent-about-the-file) mit den ausgewählten Zeilen als Zitat. **Mehr** → **Tastenkombinationen** listet alle Tasten auf.

Der Streifen unter dem Text zeigt, wo der Cursor steht (**Ln 12, Col 5**, mit der Anzahl der ausgewählten Zeichen; klicke darauf, um zu einer Zeile zu springen), die Sprache der Datei, ihre Einrückung (**Spaces: 2**, **Spaces: 4**, **Tabs**: aus der Datei gelesen; klicke, um für das, was du als Nächstes tippst, eine andere zu wählen), **LF** oder **CRLF** (wie die Zeilen der Datei enden; klicke, um sie mit dem anderen zu speichern) und **Umbruch** oder **Kein Zeilenumbruch** (klicke, um umzuschalten).

Auf einem Smartphone zeigt die Leiste **Zurück**, den Namen der Datei über ihrem Ordner, **Vorschau** oder **Als Seite anzeigen**, **Agenten fragen** (✨), **Speichern** (sobald du etwas änderst) und **Mehr** (⋯).

**Mehr** enthält **Finden**, **Zu Zeile springen**, **Frage zur Auswahl stellen**, **Automatischer Zeilenumbruch**, **Änderungen seit dem letzten Commit**, **Terminal in diesem Ordner**, **Herunterladen**, **Sitzung damit starten**, **Zu einem Projekt hinzufügen**, **Im Ordner anzeigen**, **Im Finder anzeigen**, **Im Datei-Explorer anzeigen** oder **Im Ordner anzeigen** (in der Desktop-App) und **Pfad kopieren**.

Smartphones brechen lange Zeilen um, solange du **Automatischer Zeilenumbruch** nicht ausschaltest.

### Einen Agenten zur Datei fragen

Klicke in der Leiste des Editors auf **Fragen** (✨ auf einem Smartphone) und sag, was sich ändern soll („Finde und behebe alle Fehler“, „Füge oben eine Zusammenfassung hinzu“), oder stelle eine Frage zur Datei. Das Panel öffnet sich neben der Datei (auf einem schmalen Bildschirm darüber), mit Beispielen als Ausgangspunkt, und zeigt den Agenten und das Modell, die du zuletzt auf der Startseite gewählt hast.

- Ungespeicherte Änderungen werden zuerst gespeichert, damit der Agent mit ihnen arbeitet.
- Der Agent startet im Ordner der Datei, weiß, welche Datei du meinst, und ändert diese Datei selbst. Du siehst jede Änderung im Editor, sobald sie geschrieben ist, die geänderten Zeilen kurz eingefärbt, wobei deine Stelle in der Datei erhalten bleibt.
- Die Unterhaltung geht im Panel weiter: Schreib zurück, um mehr zu verlangen. **Eine neue Anfrage** beginnt von vorn, und **Als Sitzung öffnen** öffnet sie in voller Größe; sie ist auch in deinen Sitzungen. Auf einem Smartphone klappt **Datei ansehen** das Panel weg, damit du die Datei sehen kannst, und die Leiste unten holt es zurück.
- Das Panel bleibt offen, wenn du zwischen den Tabs der Dateien wechselst, jeweils mit eigener Unterhaltung.
  - Es funktioniert genauso in den Editoren für Word, Excel, CSV und LaTeX und in Notebooks, wo der Agent Zellen ändert und die Ausgaben der anderen behält.
  - Bei einer PDF liest der Agent sie und antwortet, und du kannst nach einer Passage, einer Gleichung oder einer Abbildung fragen, die du darin ausgewählt hast ([Zu einem Teil einer PDF fragen](#ask-about-a-part-of-a-pdf)).
  - Wie beim [Fragen aus einem Editor](/guide/library#change-it-by-asking-an-agent) bleiben das gemerkte Modell und die Berechtigungen des Agenten unverändert.

### Eine Datei gemeinsam live bearbeiten

Eine Textdatei wird live von allen bearbeitet, die sie gleichzeitig geöffnet haben:

- du;
- Personen mit einem Konto auf deinem Hydor (siehe [Anderen Personen eigene Konten geben](/guide/app#give-other-people-accounts-of-their-own));
- Personen, die einen Bearbeitungslink für die Datei oder ihren Ordner geöffnet haben (siehe [Eine Datei oder einen Ordner teilen](#share-a-file-or-a-folder)).

Der Cursor und die ausgewählten Wörter jeder Person werden in ihrer Farbe mit ihrem Namen angezeigt, und was jemand tippt, erscheint in den Editoren der anderen, während es getippt wird. Eine Leiste in der oberen Leiste zeigt, wer dabei ist, mit **Live-Synchronisierung verbunden**, solange die Verbindung steht, und **Verbindung wird wiederhergestellt…**, während sie zurückkommt. Was ein Agent in die Datei schreibt, erscheint ebenfalls live.

Die Datei auf dem Datenträger ändert sich nur, wenn jemand auf **Speichern** drückt (es gibt kein automatisches Speichern auf den Datenträger), und die anderen sehen sie dann als gespeichert, ohne Warnung „auf dem Datenträger geändert“. [LaTeX](/guide/library#edit-together-live), Dokumente, Tabellen, Folien und Diagramme in der Bibliothek werden auf dieselbe Weise live bearbeitet, speichern sich aber selbst.

### Eine Datei oder einen Ordner teilen

Damit jemand eine einzelne Datei oder einen einzelnen Ordner von dir lesen oder bearbeiten kann, ohne dass er etwas anderes bekommt: Klicke im Editor einer Datei auf **Mit anderen teilen** (die Schaltfläche „Teilen“ in der oberen Leiste oder in ihrem Menü **Mehr**) oder wähle **Teilen …** im Menü der Datei oder des Ordners im Ordner.

Der Teilen-Dialog ist derselbe wie bei [einem Projekt](/guide/projects#share-a-project-with-people): Erstelle einen Link für eine **Bestimmte Person** (ihren Namen) oder **Jeder mit dem Link**, wähle, wie lange er gilt, und auf Wunsch ein **Passwort (optional)**.

- **Nur ansehen**: Die Person durchsucht (einen Ordner), sieht und lädt herunter, was du geteilt hast. Sie kann nichts ändern oder hochladen.
- **Bearbeiten**: Die Person bearbeitet darin auch Textdateien (die Textdateien eines Ordners oder die eine Datei), live mit allen anderen, die sie geöffnet haben.

Nur du und Admin-Konten können Dateien und Ordner teilen. Für Dateien gibt es keine Kommentarrolle.

Was ein Besucher bekommt:

- Ein Besucher sieht nur, was du geteilt hast, nie den übergeordneten Ordner oder deine anderen Dateien.
- Versteckte Dateien und Ordner (solche, die mit einem Punkt beginnen, wie `.git`) bleiben aus dem Link eines Ordners heraus.
- Eine Datei über 10 MB wird nicht zum Bearbeiten geöffnet.
- Wenn die Datei oder der Ordner gelöscht wird, funktionieren seine Links nicht mehr.

Neben der Rolle des Links gibt **Hydor-Konten** im Dialog einem Konto deines Hydor Zugriff darauf, wie bei einem Projekt.

### Wenn sich die Datei ändert, während du sie geöffnet hast

Agenten und Terminals ändern ständig Dateien. Alle paar Sekunden (jede Sekunde, während ein Agent arbeitet) prüft der Editor die Datei:

- Ohne ungespeicherte Änderungen übernimmt er die neue Version selbstständig, dort wo du gerade liest: Nur die geänderten Zeilen ändern sich, kurz eingefärbt.
- Bei ungespeicherten Änderungen von dir erscheint eine Leiste mit „Die Datei wurde auf dem Datenträger geändert, seit du sie geöffnet hast.“ Wähle **Neu laden (meine Änderungen verwerfen)**, um die neue Version zu übernehmen, oder **Mit meiner Version überschreiben**, um deine darüber zu speichern.

```mermaid
flowchart TD
  A[Der Editor prüft die Datei alle paar Sekunden] --> B{Ungespeicherte Änderungen von dir?}
  B -- Nein --> C[Die neue Version wird selbstständig übernommen, geänderte Zeilen eingefärbt]
  B -- Ja --> D[Eine Leiste meldet, dass die Datei auf dem Datenträger geändert wurde]
  D --> E[Neu laden und die neue Version übernehmen]
  D --> F[Überschreiben und deine darüber speichern]
```

Das Speichern überschreibt nie eine neuere Version ohne diese Nachfrage.

### Dateien, die der Editor nicht bearbeitet

- Dateien über 10 MB: „File is too large to edit here“. Lade sie herunter oder öffne sie in einem Terminal. (Notebooks dürfen bis zu 40 MB groß sein.)
- Binärdateien (alles, was kein Text ist): „Binary file“. Lade sie herunter, um sie auf deinem Gerät zu öffnen.
- Andere Arten öffnen sich in einem eigenen Viewer:
  - Word-, Excel-, CSV- und LaTeX-Dateien öffnen sich in eigenen Editoren (der nächste Abschnitt).
  - Parquet-, Arrow-, Feather- und JSON-Lines-Dateien sowie CSV- und TSV-Dateien über 1 MB öffnen sich als Tabellen ([Datendateien als Tabellen ansehen](#look-at-data-files-as-tables)).
  - Bilder, PDFs, Videos, Audiodateien und andere Office-Dokumente werden als Vorschau angezeigt ([Bilder, PDFs, Dokumente und Webseiten ansehen](#see-images-pdfs-documents-and-web-pages)).

## Word-, Excel-, CSV- und LaTeX-Dateien bearbeiten

Diese Dateien öffnen sich in den eigenen Editoren der App (dem [Dokument-Editor](/guide/library#documents) und seinen Verwandten). Beim Speichern wird dieselbe Datei wieder in ihrem eigenen Format geschrieben:

- **Word-Dokumente** (.docx) öffnen sich im Dokument-Editor, wie in Word oder Google Docs, auf einem Blatt ihres Papiers.
- **Excel-Dateien** (.xlsx) sowie **CSV**- und **TSV**-Dateien öffnen sich im Tabellen-Editor, mit ihren Blättern und funktionierenden Formeln (und bei einer Excel-Datei mit Filtern, bedingter Formatierung, Dropdown-Listen und Kontrollkästchen, verbundenen Zellen, Notizen und Diagrammen). Eine CSV- oder TSV-Datei über 1 MB öffnet sich stattdessen als [Tabelle](#look-at-data-files-as-tables).
- **LaTeX-Dateien** (.tex) öffnen sich im LaTeX-Editor: der Quelltext neben seinen gesetzten Seiten.
  - Die Dateien, die das Dokument einliest (Kapitel, die es mit `\input` einbindet, sein Literaturverzeichnis), öffnen sich mit ihm. Gesetzt wird es zusammen mit dem Rest seines Ordners (seinen Bildern, Stilen und Daten), den TeX liest, aber nie verändert.
  - Ein Kapitel öffnet das Dokument, zu dem es gehört (das, das es mit `% !TEX root = …` oder als Subfile nennt, sonst das, das es liest und das in seinem Ordner oder ein oder zwei Ordner darüber liegt).
  - Ist das Kapitel geöffnet, zeigt der [Dateibaum](/guide/library#the-files-tree) die Dateien des Dokuments: die Dateien, die es liest, in ihren Ordnern und, ausgegraut, was TeX unverändert aus dem Ordner übernimmt (seine Bilder, Stile und Klassen, Daten), zum Ansehen. Ändere diese unter **Dateien**.
  - Auf einem schmalen Bildschirm öffnet **Dateien** über dem Quelltext den Baum.
  - Kommentare funktionieren wie in [LaTeX-Dokumenten](/guide/library#latex-documents): Eine Datei behält nur ihren Text, deshalb bewahrt die App ihre Kommentare daneben auf, über den Pfad der Datei, und speichert sie mit **Speichern**.
  - Sie wandern mit, wenn du die Datei (oder ihren Ordner) hier umbenennst oder verschiebst. Ein Agent, den du [zur Datei fragst](#ask-an-agent-about-the-file), liest sie, antwortet darauf und löst sie, wobei seine Antworten sofort erscheinen.
  - **Mit KI lösen** an einem Kommentar oder oben bei **Kommentare** schickt sie sofort an diesen Agenten ([Kommentare mit KI lösen](/guide/library#resolve-comments-with-ai)).
  - **Versionen vergleichen** gibt es für LaTeX-Dokumente, die die App verwaltet (erstellt mit **Neu** → **LaTeX** oder von einem Agenten), nicht für eine .tex-Datei in einem Ordner.

Ändere die Datei wie im [Dokument-Editor](/guide/library#documents) und klicke dann unten in der Leiste auf **Speichern** oder drücke Ctrl+S (⌘S auf dem Mac). **Verwerfen** geht zurück zur Datei, wie sie war.

Die Leiste darüber zeigt den Pfad der Datei, **Fragen** ([einen Agenten fragen](#ask-an-agent-about-the-file)), **Herunterladen** und **Mehr** (⋯):

- **Als Text bearbeiten** (CSV-, TSV- und LaTeX-Dateien), **Als Tabelle anzeigen** (CSV- und TSV-Dateien) oder **Als Vorschau anzeigen** (Word- und Excel-Dateien) zeigt die Datei stattdessen so an, mit einer Schaltfläche in der Leiste, um zum Editor zurückzukehren.
- **Sitzung damit starten**, **Zu einem Projekt hinzufügen**, **Im Ordner anzeigen**, **Im Finder anzeigen**, **Im Datei-Explorer anzeigen** oder **Im Ordner anzeigen** (in der Desktop-App) und **Pfad kopieren** der Seite „Dateien“.

Eine Datei, die bei einer Suche an einer bestimmten Zeile geöffnet wird, öffnet sich als Text.

Was beim Speichern von der Datei erhalten bleibt:

- **CSV und TSV**: Die Zeilen und Zellen, die du nicht geändert hast, behalten genau ihren Text, und die Datei behält ihr Trennzeichen, ihre Anführungszeichen und ihre Zeilenenden. Eine CSV-Datei enthält die Werte eines Blatts: Wenn du Formeln, Blätter oder Formatierungen hinzugefügt hast, fragt das erste Speichern vorher nach, und Formeln werden als die Werte gespeichert, die sie ergeben.
- **LaTeX**: Nur die Dateien, die du geändert hast, werden geschrieben, jede mit ihren eigenen Zeilenenden. Eine Datei, die du im Editor hinzufügst, kommt in den Ordner; eine, die du löschst, kommt in den [Papierkorb](#delete-and-put-back).
- **Word- und Excel-Dateien** werden aus dem, was der Editor enthält, neu geschrieben.
  - Bei einer Word-Datei bleiben Kommentare, nachverfolgte Änderungen, Formeln, Inhaltsverzeichnis, Kopf- und Fußzeile erhalten, bei einer Excel-Datei Filter, bedingte Formatierung, Dropdown-Listen und Kontrollkästchen, verbundene Zellen, Notizen, Kommentare und Diagramme.
  - Enthält eine Datei etwas, das der Editor nicht behält (bei einer Word-Datei Fußnoten, Diagramme oder eine Kopfzeile mit Bild oder Tabelle; bei einer Excel-Datei Bilder, Formen, Pivot-Tabellen, formatierte Tabellen, Hyperlinks, benannte Bereiche, Makros oder gruppierte Zeilen), weist eine Leiste darüber darauf hin: „Beim Speichern wird die Datei ohne das ersetzt, was dieser Editor nicht behält“, und nennt, was fehlt.
  - Das erste Speichern fragt nach, bevor die Datei ersetzt wird, und **Als Kopie speichern** in dieser Leiste schreibt deine Änderungen stattdessen in eine neue Datei daneben („Bericht (bearbeitet).docx“).
  - Beim ersten Speichern einer Word- oder Excel-Datei kommt die Datei, wie sie war, in den [Papierkorb](#delete-and-put-back), wo **Wiederherstellen** sie neben der neuen zurückbringt.
- Eine Datei, die für den Editor zu lang ist, zeigt nur ihren Anfang, schreibgeschützt: **Als Text bearbeiten** oder **Als Vorschau anzeigen** zeigt sie ganz.

Wenn ein Agent oder ein Terminal die Datei ändert, während sie geöffnet ist, übernimmt der Editor die neue Version, falls du nichts geändert hast, oder fragt nach, wie der Text-Editor: **Neu laden (meine Änderungen verwerfen)** oder **Mit meiner Version überschreiben**.

PowerPoint-Dateien, ältere Office-Dateien (.doc, .xls, .ppt), OpenDocument-Dateien, RTF und EPUB werden als Vorschau angezeigt, wie der nächste Abschnitt erklärt.

## Datendateien als Tabellen ansehen

Parquet-, Arrow- und Feather-Dateien, JSON Lines sowie CSV- und TSV-Dateien öffnen sich im Datei-Viewer als Tabelle, auf der Seite „Dateien“ und im Fenster, in dem sich eine Datei während einer Sitzung öffnet: Dateien mit der Endung .parquet, .arrow, .arrows, .feather, .jsonl, .ndjson, .csv oder .tsv. Die Datendateien von Hugging-Face-Datasets öffnen sich genauso.

![Eine JSON-Lines-Datei als Tabelle: darüber ihre Art, Zeilen und Größe, das Suchfeld und Filtern, darunter die Seitensteuerung](images/files-git-table.webp)

Eine CSV- oder TSV-Datei bis 1 MB öffnet sich zuerst im [Tabellen-Editor](#edit-word-excel-csv-and-latex-files), mit **Als Tabelle anzeigen** unter **Mehr** (⋯). Eine größere öffnet sich als Tabelle, mit **Als Tabelle bearbeiten** und **Als Text bearbeiten** unter **Mehr** (⋯).

- **Eine große Datei öffnet sich sofort.** Hydor liest immer nur eine Seite mit Zeilen auf einmal und nur die angezeigten Spalten, nie die ganze Datei: Eine 1 GB große Parquet-Datei zeigt ihre ersten Zeilen in einem Bruchteil einer Sekunde.
  - Auch eine JSON-Lines-, CSV- oder TSV-Datei zeigt ihre ersten Zeilen sofort und wird im Hintergrund gezählt („etwa 5.000.000 Zeilen · zähle …“).
  - Die Zeile über der Tabelle sagt, was für eine Datei es ist: ihre Art, wie sie komprimiert ist, ihre Zeilen und Spalten und ihre Größe.
  - Wähle 50, 100 oder 250 Zeilen pro Seite; die Pfeile darunter springen zur ersten, vorherigen, nächsten und letzten Seite, und **Zu Zeile gehen** springt zu einer Zeile.
- **Sortieren** kannst du, indem du auf den Namen einer Spalte klickst: aufsteigend, dann absteigend, dann wieder aus. Das ⋯ in der Überschrift einer Spalte bietet dasselbe und **Diese Spalte ausblenden**.
- **Filtern** kannst du mit dem Suchfeld, das die Zeilen behält, in denen irgendeine Spalte deine Wörter enthält, und mit **Filtern**: Wähle eine Spalte, was von ihr verlangt wird (bei Zahlen „≥“, bei Datumsangaben „ist am oder nach“, bei Text „enthält“) und einen Wert.
  - Jeder Filter erscheint als Chip über der Tabelle, mit einem ✕ zum Entfernen, und eine Zeile muss alle bestehen.
  - Sortieren und Filtern lesen die Datei im Hintergrund durch: Eine dünne Leiste über der Tabelle und „Datei wird gelesen … 42 %“ zeigen, wie weit es ist, und ein Filter zeigt seine Zeilen, sobald sie gefunden werden („≥ 1.203 Zeilen passen“, bis er fertig ist).
  - Eine Tabelle mit mehr als einer Million Zeilen zeigt in der sortierten Reihenfolge nur ihre ersten 10.000 Zeilen und sagt das auch.
- **Spalten** öffnet ein Fenster mit dem Typ jeder Spalte, wie viele ihrer Werte leer sind, wie viele verschieden sind, und einem kleinen Histogramm ihrer Zahlen oder Datumsangaben, oder ihren häufigsten Werten, wenn sie Text enthält.
  - Öffne eine Spalte für ihren kleinsten, größten und mittleren Wert.
  - Eine Datei mit mehr als 3.000.000 Zeilen wird nur teilweise gelesen (verteilt über eine Parquet- oder Arrow-Datei, die ersten Zeilen einer Textdatei), und die Spalte sagt das.
  - **Angezeigte Spalten** wählt die Spalten der Tabelle aus; bei mehr als 40 Spalten beginnt die Tabelle mit den ersten 40.
- **Verschachtelte Werte**, die Listen und Datensätze in Parquet-, Arrow- und JSON-Lines-Dateien, werden auf eine Zeile gefaltet angezeigt: `{3}` oder `[5]` für die Anzahl der Teile, dann der erste davon.
  - Klicke auf eine Zelle, um sie ganz zu lesen: Ein verschachtelter Wert öffnet sich als Baum, den du ein- und ausklappen kannst, **Kopieren** kopiert ihn, und **Nur diesen Wert anzeigen** oder **Diesen Wert ausblenden** fügt einen Filter hinzu.
  - Text über 1.000 Zeichen wird in der Tabelle abgeschnitten.
- **Zu diesen Daten fragen** (über der Tabelle) startet eine Sitzung mit der angehängten Datei. Ihr Nachrichtenfeld beginnt mit den Zeilen und Spalten der Datei und den Filtern, die du gesetzt hattest, damit du daran anknüpfen kannst.

Die Tabelle folgt der Datei: Wenn ein Agent oder ein Programm sie schreibt, wird sie neu gelesen.

Die Spalten einer JSON-Lines-Datei stammen aus Zeilen vom Anfang und aus dem weiteren Verlauf der Datei (ein Schlüssel, der erst später auftaucht, ist keine Spalte), die Namen einer CSV-Datei aus ihrer ersten Zeile und ihre Typen aus ihren ersten 500 Zeilen.

Feather-Dateien der Version 1, eine Arrow-Datei, die als ein einziger Record Batch von mehr als 768 MB gespeichert ist, komprimierte Textdateien (.gz, .zst) und eine .json-Datei, die ein einzelnes Array ist, öffnen sich nicht als Tabellen: Die Datei öffnet sich wie bisher, oder die Tabelle sagt, warum sie nicht geöffnet werden kann.

## Bilder, PDFs, Dokumente und Webseiten ansehen

Der Datei-Viewer zeigt Dateien so, wie sie aussehen:

- **Bilder** (PNG, JPEG, GIF, WebP, SVG, ICO, BMP, AVIF): ganz angezeigt, auf einem Schachbrettmuster, wo sie durchsichtig sind. **Bearbeiten** oben öffnet ein Bild im Bild-Editor ([Bilder und Videos bearbeiten](/guide/library#edit-pictures-and-videos)).
- **PDFs**: Lokale PDFs öffnen sich auf jedem Gerät in Hydors Reader, auch im Bereich neben der Unterhaltung einer Sitzung.
  - Standardmäßig öffnen sich die Seiten mit 50 % der verfügbaren Lesebreite und scrollen fortlaufend.
  - Gib eine Seitenzahl ein, um dorthin zu springen, oder blättere mit **Vorherige Seite** und **Nächste Seite** durch das PDF.
  - Wähle den Zoom-Prozentwert, um **Ansicht** zu öffnen, mit **Fortlaufendes Scrollen**, **Einzelseite**, **Seite einpassen** und **Auf Seitenbreite einpassen**. Auf einem Smartphone oder Tablet kannst du zum Zoomen auch zwei Finger auseinanderziehen oder doppelt tippen.
  - Mit **Hervorheben** markierst du Textstellen und machst dir Notizen (siehe [Ein PDF lesen und hervorheben](#read-and-highlight-a-pdf)), mit **Ausfüllen und unterschreiben** füllst du das PDF aus und unterschreibst es (siehe [Ein PDF ausfüllen und unterschreiben](#fill-in-and-sign-a-pdf)).
  - Mit **PDF öffnen** in der Leseleiste öffnest du das Original in einem neuen Tab, wo du Links im PDF folgen oder es drucken kannst.
- **Video** (MP4, WebM, MOV und M4V; MKV und OGV, wo dein Browser sie abspielt): im eigenen Player der App (siehe [Ein Video ansehen](#watch-a-video) unten); **Bearbeiten** oben öffnet ein MP4-, MOV-, M4V- oder WebM-Video im Video-Editor. **Audio** (MP3, WAV, OGG) wird direkt abgespielt.
- **Office-Dokumente**: PowerPoint (.pptx, .ppt), ältere Word- und Excel-Dateien (.doc, .xls und ähnliche), OpenDocument (.odt, .ods, .odp), RTF und EPUB; sowie Word-Dateien (.docx) und Excel-Dateien (.xlsx) über **Mehr** (⋯) → **Als Vorschau anzeigen** in ihren Editoren. Ein Schalter oben wählt die Ansicht:
  - **Folien** (PowerPoint-Dateien: .pptx und seine Makro-, Bildschirmpräsentations- und Vorlagenformate): jede Folie, wie sie aussieht, gezeichnet wie der Folien-Editor Folien zeichnet, mit ihren Bildern, Formen, Tabellen, Diagrammen und dem Hintergrund an ihrem Platz, ihrer Nummer darüber und ihren Sprechernotizen darunter.
    - Fehlt auf diesem Computer eine Schriftart, die das Deck verwendet, wird der Text in Feldern, die mehr Platz brauchen als vorhanden, etwas kleiner gesetzt, sodass nichts abgeschnitten wird.
  - **Seiten**: das Dokument, wie LibreOffice es Seite für Seite setzt („Seiten werden gesetzt …“ beim ersten Mal). Diese Ansicht gibt es nur, wenn LibreOffice auf diesem Computer installiert ist, und nicht für EPUB-Bücher.
  - **Text**: sein Text, seine Blätter und Folien, wie die App sie liest.

  Eine PowerPoint-Datei öffnet sich auf **Folien**, auch auf einem Smartphone. Andere Dokumente öffnen sich auf **Seiten**, wenn LibreOffice installiert ist, Smartphones beginnen aber mit **Text**, das dort besser scrollt und zoomt.

  Wenn die Folien eines Decks nicht gezeichnet werden können, öffnet es sich auf **Text** und sagt, warum. Wenn ein Dokument nicht gelesen werden kann, steht dort „Keine Vorschau für diese Datei“: Lade sie stattdessen herunter.
- **Markdown** und **HTML**: siehe **Vorschau** und **Als Seite anzeigen** oben.

**Herunterladen** ist immer in der Leiste.

### Ein Video ansehen

Ein Video öffnet sich im eigenen Player der App, der den Viewer ausfüllt:

- **Abspielen und pausieren**: die runde Schaltfläche in der Mitte, die Schaltfläche unten links, ein Klick auf das Bild oder die Leertaste (K funktioniert auch). Ein Doppelklick auf das Bild füllt den Bildschirm.
- **Durch das Video navigieren**: Ziehe an der Leiste unten oder klicke auf eine Stelle darauf; wenn du den Zeiger auf der Leiste ruhen lässt, siehst du die Zeit an dieser Stelle, und ihr hellerer Teil ist das, was schon geladen ist.
  - ← und → springen 5 Sekunden, J und L 10 Sekunden, Pos1 und Ende gehen zum Anfang und zum Ende.
  - 0 bis 9 springen zu diesem Zehntel des Videos, und , und . gehen im pausierten Zustand ein Einzelbild weiter.
- **Ton**: Der Lautsprecher schaltet ihn stumm und wieder ein (M). Auf einem Computer zeigt der Zeiger auf dem Lautsprecher einen Lautstärkeregler; auch ↑ und ↓ ändern die Lautstärke.
- **Geschwindigkeit**: Die Schaltfläche **1×** wählt von 0,5× bis 2× (**Normal** ist 1×).
- **Schleife** spielt das Video jedes Mal von vorn ab, wenn es endet, **Bild im Bild** lässt es in einem kleinen Fenster über allem anderen weiterlaufen (wo dein Browser das kann), **Herunterladen** speichert die Datei, und **Vollbild** (F) füllt den Bildschirm; dieselbe Schaltfläche oder Esc führt zurück.
- Die Steuerelemente blenden sich während der Wiedergabe aus und kommen zurück, wenn du den Zeiger bewegst. Der Player merkt sich Lautstärke und Geschwindigkeit für das nächste Video.
- **Auf einem Smartphone**: Tippe auf das Bild, um die Steuerelemente ein- oder auszublenden, und tippe doppelt auf die linke oder rechte Seite, um 10 Sekunden zurück- oder vorzuspringen. Auf einem iPhone nutzt der Vollbildmodus den eigenen Video-Player des Telefons.
- Bei einem Video, das dein Browser nicht abspielen kann (MKV- und AVI-Dateien verwenden oft Codecs, die Browser nicht kennen), steht „Dieses Video kann hier nicht abgespielt werden“, mit **Herunterladen**, um es in einer Video-App anzusehen.

## PDF ausfüllen und unterschreiben

Öffne ein PDF und drücke oben auf **Ausfüllen und unterschreiben** (auf dem Smartphone auf den Stift neben dem Namen). Die Seiten werden wie Paper angezeigt, darüber liegen die Felder des Formulars in Hellblau:

- **Felder**: Tippe in ein Textfeld, kreuze ein Kästchen an, wähle eine Optionsschaltfläche, die Auswahl eines Dropdown-Menüs oder die Auswahl in einer Liste. Ein Feld, das das Formular sperrt (schreibgeschützt oder durch eine bereits in der Datei enthaltene digitale Signatur gesperrt), lässt sich nicht ändern.
- **Ein Klick auf eine Seite** setzt dort das, was die Werkzeugleiste gerade enthält: **Text** (ein Feld zum Tippen, der Normalfall), **Ankreuzen**, **Kreuz** oder **Datum** (das heutige Datum, das du ändern kannst). Klicke Lücke für Lücke: Jeder Klick beginnt die nächste. So füllst du ein Formular aus, das nur aus gedruckten Linien und Kästchen besteht, oder ein eingescanntes.
- **Unterschrift** setzt mit einem Tipp eine deiner gespeicherten Unterschriften auf die Seite, oder eine, die du dort zeichnest, tippst oder hochlädst (setze ein Häkchen bei **Für später speichern**, um sie zu speichern; siehe [Unterschriften](/guide/library#signatures)). Das Unterschriftsfeld eines Formulars trägt die Aufschrift **Hier unterschreiben**: Tippe darauf, und die Unterschrift kommt in sein Feld.
- **Verschieben und Größe ändern**: Ziehe ein Häkchen, ein Kreuz oder eine Unterschrift, um sie zu verschieben, und ihre blaue Ecke, um die Größe zu ändern. Ein Textfeld verschiebst du am Griff links daneben, und mit **A−** und **A+** darüber machst du seine Schrift kleiner oder größer. Der Mülleimer über jedem Element oder die Entf-Taste entfernt es.
- **Zoom**: Auf dem Smartphone oder Tablet zoomst du mit zwei Fingern; auf dem Computer mit Strg und Mausrad oder mit Strg+= und Strg+−. **Auf Seitenbreite einpassen** (oder Strg+0) stellt die Ansicht wieder zurück.

**Speichern** schreibt eine Kopie neben die Datei, „Name (filled).pdf“, und öffnet sie. Der Pfeil daneben bietet **Kopie im selben Ordner speichern** und **Datei ersetzen**; die alte Version der Datei kommt dabei in den [Papierkorb](#delete-and-put-back). **Schließen** verlässt die Ansicht ohne Speichern und fragt vorher nach, wenn du etwas geändert hast.

Die Felder behalten deine Werte als die eigenen Felder des Formulars, sodass jeder PDF-Viewer sie anzeigt und man sie dort noch ändern kann, und zwar in Schriftarten, die deine Wörter enthalten (auch Griechisch und Chinesisch). Was du platziert hast, wird auf die Seiten gezeichnet. Die ursprünglichen Bytes der Datei bleiben unverändert, die Änderungen werden dahinter angehängt. Daraus folgt:

- Ein **digital signiertes** PDF bleibt gültig, wenn du nur seine Felder ausfüllst. Text, Häkchen oder eine Unterschrift, die du auf seinen Seiten platzierst, zeigen andere Viewer als eine nach der Signatur vorgenommene Änderung an.
- Ein vom Eigentümer **geschütztes** PDF (es öffnet sich ohne Passwort, schränkt aber Änderungen ein) wird nur so weit ausgefüllt, wie es erlaubt. Ein PDF, das zum Öffnen ein Passwort braucht, lässt sich hier nicht ausfüllen.

Was nicht geht:

- **XFA-Formulare** (mit Adobe LiveCycle Designer erstellt, oft von Behörden): Ihre Felder lassen sich nur in Adobe Acrobat oder Reader ausfüllen. Auf ihren Seiten kannst du aber trotzdem tippen und unterschreiben.
- **Eingescannte Formulare** haben keine Felder und keine auffindbaren Wörter: Dein Text und deine Häkchen kommen dorthin, wo du klickst.
- Eine gezeichnete Unterschrift ist ein Bild deiner Unterschrift, keine digitale Signatur, die belegt, wer unterschrieben hat.
- Nichts hier entfernt Wörter dauerhaft aus einem PDF. Weiße Kästchen, die Agenten über Wörter legen können, verbergen sie nur für das Auge: Die Wörter bleiben in der Datei.

Agenten füllen PDFs ebenfalls aus, beschreiben und ändern sie, mit eigenen Werkzeugen: siehe [Dokumente, Bilder, Videos und Sprache](/guide/documents-voice#pdfs).

## PDF lesen und hervorheben

Drücke im PDF-Reader oben auf **Hervorheben** (auf dem Smartphone das Marker-Symbol). Du kannst Wörter direkt auf der Seite auswählen. Ein PDF, das du in Hydor schon hervorgehoben hast, öffnet sich mit aktivem **Hervorheben**, damit deine Notizen beim Wiederkommen da sind. **Markierungsansicht schließen** bringt dich zurück zum Lesen.

- **Wörter hervorheben**: Wähle sie mit der Maus aus, oder halte auf dem Smartphone ein Wort gedrückt und ziehe an den Griffen. Eine kleine Leiste erscheint:
  - Eine ihrer vier Farben (Gelb, Grün, Blau oder Rosa) hebt sie hervor.
  - **Hinweis** hebt sie hervor und öffnet eine Notiz zum Schreiben.
  - **Fragen** fragt einen Agenten dazu ([unten](#ask-about-a-part-of-a-pdf)).
  - **Kopieren** kopiert sie, wobei ein am Zeilenende getrenntes Wort wieder zusammengesetzt wird.
  - Eine Auswahl läuft so, wie du liest, von einer Spalte eines Papers in die nächste.
- **Eine Abbildung oder eine Gleichung hervorheben**: Drücke auf **Bereich auswählen** und ziehe einen Rahmen darum; auf dem Computer hältst du Alt gedrückt und ziehst, ohne die Schaltfläche. Dieselbe Leiste erscheint für diesen Teil der Seite, der als Bild davon gespeichert wird.
  - **Kopieren** kopiert das Bild, oder seine Wörter, wenn der Browser das Kopieren von Bildern nicht zulässt.
- **Eine Hervorhebung ändern**: Klicke darauf, um ihre Leiste zu öffnen, eine andere Farbe zu wählen, **Notiz bearbeiten**, **Fragen**, **Kopieren** oder sie zu löschen (der Mülleimer oder die Entf-Taste; **Rückgängig machen** in der folgenden Meldung holt sie zurück). Fährst du mit dem Zeiger auf eine Hervorhebung, siehst du ihre Notiz, und ein kleiner Punkt markiert die, die eine haben. Markierst du dieselben Wörter erneut, ändert sich ihre Farbe.
- **Zoom**: Auf dem Smartphone oder Tablet zoomst du mit zwei Fingern; auf dem Computer mit Strg und Mausrad oder mit Strg+= und Strg+−. Öffne **Ansicht** über die Zoom-Prozentzahl, um **Seite einpassen** oder **Auf Seitenbreite einpassen** zu wählen. Auch Strg+0 passt die Breite an.
  - Hervorhebungen bleiben bei jeder Größe auf ihren Wörtern.
  - Auf dem Smartphone oder Tablet zoomt ein doppeltes Tippen dort hinein, wo du tippst, und beim nächsten Mal wieder heraus.

Eine Seite, die nur ein Bild ist (ein Scan), hat keine Wörter zum Auswählen: Hebe ihre Teile mit **Bereich auswählen** hervor. Auch Wörter, die auf einer Seite von unten nach oben oder von oben nach unten laufen (eine seitlich gedrehte Seite), lassen sich nicht auswählen. Hervorhebungen, die andere Apps in einem PDF gespeichert haben, werden auf seinen Seiten angezeigt, aber nicht unter **Notizen**.

### Deine Notizen

**Notizen** listet deine Hervorhebungen neben den Seiten auf (auf dem Smartphone als Blatt von unten), Seite für Seite: die Wörter oder das Bild des Bereichs, die Notiz, die du direkt dort schreibst oder änderst, und die Farbe. Klicke auf eine, um zu ihr auf der Seite zu springen; der Mülleimer löscht sie, und ✨ fragt einen Agenten dazu.

Die App speichert deine Hervorhebungen und Notizen neben der Datei, über ihren Pfad: Das PDF selbst ändert sich nicht. Sie ziehen mit um, wenn du die Datei (oder ihren Ordner) hier umbenennst oder verschiebst, und eine Datei, die auf anderem Weg verschoben wurde (in einem Terminal, durch einen Agenten), findet ihre Notizen beim Öffnen anhand ihres Inhalts wieder.

Wenn sich die Datei selbst ändert (ein Paper, das du neu gesetzt hast), wird jede Hervorhebung anhand ihrer Wörter wiedergefunden, auch auf einer anderen Seite; eine, deren Wörter nicht mehr darin vorkommen, bleibt, wo sie war, und ist markiert mit „Die Datei hat sich geändert, und diese Wörter sind jetzt nicht mehr darin“.

**Mehr** (⋯) in den Notizen bietet:

- **In einem Projekt speichern**: Deine Hervorhebungen und Notizen kommen als ein Dokument, das nach dem Paper benannt ist (zum Beispiel „Sparse Retrieval with Learned Term Weights (notes).md“), in das [Gemeinsame Wissen](/guide/projects#memory) eines Projekts: zuerst der Titel des Papers, dann die Wörter jeder Hervorhebung (bei einem Bereich eine Zeile) und deine Notiz, Seite für Seite, damit die Sitzungen des Projekts sie finden, wenn sie in seinen Dokumenten suchen.
  - Das Projekt, dessen Ordner das PDF enthält, steht an erster Stelle.
  - Das Dokument folgt jeder Änderung, die du an den Notizen machst; **Wissen des Projekts öffnen** zeigt es dort an, und **Dort nicht mehr speichern** nimmt es heraus.
- **Im PDF speichern**: Schreibt die Hervorhebungen als echte Hervorhebungen in die Datei, jede Notiz als Kommentar ihrer Hervorhebung, sodass andere PDF-Apps sie anzeigen.
  - **Kopie im selben Ordner speichern** schreibt „Name (highlighted).pdf“, das deine Notizen ebenfalls behält; **Datei ersetzen** überschreibt die Datei, ihre alte Version kommt in den [Papierkorb](#delete-and-put-back).
  - Beim erneuten Speichern kommen sie so hinein, wie sie dann sind, anstelle der zuvor gespeicherten.
  - Eine Datei, deren Eigentümer Kommentare verbietet, oder eine, die dagegen zertifiziert ist, kann sie nicht aufnehmen: Sie bleiben neben ihr gespeichert.
- **Alles kopieren**: die Notizen als Text, zum Einfügen an anderer Stelle.

### Zu einem Teil eines PDFs fragen

**Fragen** in der Leiste öffnet [Einen Agenten zur Datei fragen](#ask-an-agent-about-the-file) neben dem PDF (auf einem schmalen Bildschirm darüber) mit dem, was du ausgewählt hast: die Wörter oder ein Bild des Bereichs und seine Seite.

Wähle ein Beispiel („Erkläre diese Passage“, „Was sagt diese Gleichung aus?“, „Wie verhält sich das zu meinem Ansatz?“, „Fasse diesen Abschnitt zusammen“) oder schreibe deine eigene Frage; der Agent kann auch das ganze PDF lesen. Läuft gerade eine Unterhaltung über die Datei, setzt **Fragen** den Teil stattdessen in ihr Nachrichtenfeld, damit du als Nächstes dazu fragst.

Agenten lesen auch deine Hervorhebungen und Notizen zu einem PDF, wenn du sie darum bittest („Fasse meine Hervorhebungen in diesem Paper zusammen“).

## Datei nach Namen finden

Drücke auf jeder Seite Strg+P (⌘P auf dem Mac). „Go to file in …“ durchsucht den Ordner, der in den Dateien geöffnet ist, nach Namen: Tippe ein paar Buchstaben des Namens der Reihe nach ein (`invq3` findet `invoices/q3-report.xlsx`). Dateien, deren eigener Name enthält, was du getippt hast, stehen zuerst. Mit ↑ und ↓ bewegst du dich, mit Enter oder einem Klick öffnest du. Es listet bis zu 60 Dateien auf, versteckte eingeschlossen.

Auch das Suchfeld (Strg+K, ⌘K auf dem Mac) findet Dateien nach Namen, aus demselben Ordner, sobald du zwei Buchstaben tippst.

## Dateien durchsuchen

Um einen Ordner samt Unterordnern nach Namen und Inhalten zu durchsuchen, gib unter **Filtern** deinen Suchbegriff ein und drücke Enter oder gehe zu [In Dateien suchen](/search).

![Eine Suche nach „discount“ in einem Ordner: zuerst die Datei mit diesem Namen, dann die passenden Zeilen in jeder Datei mit markiertem Wort](images/files-git-search.webp)

1. Tippe in „Search names and the text inside files“ ein, wonach du suchst. Die Ergebnisse erscheinen beim Tippen.
2. Unter dem Feld zeigt **In**, wo gesucht wird: zunächst im Ordner, aus dem du kamst. Klicke darauf, um woanders zu suchen: im Ordner eines Projekts, in einem angehefteten Ordner, in einem, in dem Sitzungen gearbeitet haben, in deinem **Persönlicher Ordner** oder in einem beliebigen Ordner, den du nach Namen findest oder dessen Pfad du eintippst.
3. Schränke die Suche ein, wenn du möchtest:
   - **Alle Dateitypen** wählt die Art: **Text und Notizen**, **Code**, **Daten und Einstellungen**, **Webseiten** oder **Notebooks**. Oder tippe im selben Menü Namen wie diese, durch Kommas getrennt (`*.md, *.py`); ein `!` davor schließt sie aus (`!dist/**`).
   - **Auch versteckte Dateien** durchsucht Dateien und Ordner, deren Namen mit einem Punkt beginnen.
   - Im Feld findet **Groß- und Kleinschreibung beachten** Großbuchstaben genau (ohne sie ignoriert eine Suche in Kleinbuchstaben die Schreibweise, und eine mit einem Großbuchstaben darin beachtet sie), und **Regulärer Ausdruck** liest, was du tippst, als Muster (`colou?r`) statt als einfachen Text.

Die Ergebnisse kommen in zwei Teilen:

- **Files by that name**: bis zu 30 Dateien, deren Namen enthalten, was du getippt hast, jeweils mit ihrem Ordner.
- **Inside files**: die passenden Zeilen, nach Dateien gruppiert, jede Datei mit der Zahl ihrer Treffer. Klicke auf eine Zeile, um die Datei an dieser Zeile zu öffnen, oder auf den Namen einer Datei, um sie zu öffnen.

Das Menü **Mehr** (⋯) jedes Ergebnisses enthält **Im Ordner anzeigen**, **Im Finder anzeigen**, **Im Datei-Explorer anzeigen** oder **Im Ordner anzeigen** (in der Desktop-App), **Sitzung damit starten**, **Zu einem Projekt hinzufügen** und den Rest des Menüs einer Datei.

Die Suche steht in der Adresse der Seite, sodass „Zurück“ und ein Neuladen sie erhalten. Sie überspringt Dateien, die die `.gitignore` des Ordners ausschließt, und Dateien über 4 MB. Sie stoppt bei 50 Treffern in einer Datei und 1.000 insgesamt oder nach 15 Sekunden und zeigt die ersten 30 passenden Zeilen jeder Datei. PDF-, Word- und andere Dokumente werden an ihren Namen gefunden, nicht am Text in ihnen; damit Agenten in ihnen suchen können, füge sie dem [Wissen](/guide/projects#shared-knowledge-documents-every-session-can-search) hinzu.

## Ein Jupyter-Notebook ausführen

Ein Notebook (`.ipynb`) öffnet sich als Notebook: mit seinen Zellen und der Ausgabe zu jeder Zelle. Die Leiste oben enthält die Kernel-Schaltfläche sowie **Alle Zellen ausführen**, **Unterbrechen (I, I)**, **Kernel neu starten (0, 0)**, **Alle Ausgaben löschen**, **Notebook-Datei (JSON) anzeigen**, **Herunterladen**, **Fragen** (siehe [Einen Agenten zur Datei fragen](#ask-an-agent-about-the-file)) und **Speichern**. Auf dem Smartphone findest du die seltener genutzten unter **Mehr**: **Kernel neu starten**, **Neu starten und alle Zellen ausführen**, **Alle Ausgaben löschen**, **Datei ansehen (JSON)** und **Herunterladen**.

![Ein Notebook: seine Zellen mit ihren Ausgaben und darüber die Leiste mit der Kernel-Schaltfläche, den Ausführen-Schaltflächen und Speichern](images/files-git-notebook.webp)

Erstelle eines mit **Neu** → **Neues Notebook** in einem Ordner (siehe [Eine Datei oder einen Ordner erstellen](/guide/files-git#make-a-file-or-folder)) oder bitte einen Agenten darum: Er schreibt das Notebook, führt es von oben aus, damit die Ausgaben vorhanden sind, richtet eine Umgebung zum Ausführen ein, falls keine passt, und übergibt es als Karte, die es hier öffnet.

### Festlegen, wo der Code läuft

Die Kernel-Schaltfläche (ein Punkt und ein Name oder „Kein Kernel“) öffnet **Notebook ausführen mit**: die Python-Umgebungen auf diesem Computer. Sie listet:

- virtuelle Umgebungen mit dem Namen `.venv`, `venv` oder `env` im Ordner des Notebooks oder in den darüberliegenden Ordnern;
- Conda-Umgebungen;
- das System-Python;
- hier registrierte Jupyter-Kernel (auch für andere Sprachen).

Jede Umgebung zeigt ihre Version, und die, die das Notebook verlangt (oder eine virtuelle Umgebung daneben), ist mit **vorgeschlagen** markiert.

- Eine Umgebung mit dem Hinweis „needs ipykernel“ hat eine Schaltfläche **Installieren**: Sie führt nach deiner Bestätigung `pip install ipykernel` in dieser Umgebung aus, sonst ändert sich darin nichts.
- Wenn du eine Zelle ausführst und noch kein Kernel läuft, wird einer in der vorgeschlagenen Umgebung gestartet. Schlägt das fehl, öffnet sich die Liste, damit du eine andere wählen kannst.
- Bei laufendem Kernel zeigt das Menü der Schaltfläche seinen Zustand (Wird gestartet, Leerlauf, Läuft, Wird neu gestartet oder Gestoppt), wann er gestartet wurde, sowie **Unterbrechen**, **Neu starten** und **Herunterfahren**. Wenn du eine andere Umgebung wählst, wirst du vorher gefragt, da die Variablen des laufenden Kernels verloren gehen.

Kernel laufen weiter, wenn du das Notebook schließt, und auch über Neustarts der App hinweg: Öffnest du es wieder, sind die Ausgaben dessen da, was inzwischen gelaufen ist. Fahre einen Kernel über sein Menü herunter oder auf der Seite [System](/system), auf der die laufenden Kernel aufgelistet sind.

### Zellen schreiben und ausführen

Eine Zelle ist **Code**, **Text** (Markdown) oder **Roh**. Klicke auf eine Code-Zelle, um sie zu bearbeiten, oder doppelklicke auf eine Text-Zelle. Während eine Zelle läuft, zeigt sie `[*]` und einen Timer; danach ihre Ausführungsnummer, etwa `[3]`.

- Zeige auf eine Code-Zelle, dann tritt eine Ausführen-Schaltfläche an die Stelle ihrer Nummer („Ausführen (Shift+Enter)“: Sie führt die Zelle aus und springt zur nächsten; solange die Zelle läuft, unterbricht sie den Kernel).
  - Ihre Werkzeuge erscheinen in der Ecke: **Bearbeiten** (Text-Zellen), der Zelltyp, **Nach oben verschieben**, **Nach unten**, **Zelle darunter hinzufügen**, **Zelle löschen** und **Mehr zu dieser Zelle** (⋯, das Menü der Zelle, siehe unten).
  - Auf dem Smartphone tippst du auf eine Zelle: Ihre Werkzeuge erscheinen darüber, **Ausführen** eingeschlossen.
- Am Computer zeigt der Zeiger zwischen zwei Zellen **+ Code** und **+ Text**. Dieselben beiden Schaltflächen stehen unter der letzten Zelle.
- **Das Menü der Zelle**: Klicke mit der rechten Maustaste auf eine Zelle (oder auf ihr ⋯ in der Ecke, so öffnet es sich auf dem Smartphone). Es enthält:
  - **Diese Zelle ausführen**, **Alle Zellen darüber ausführen**, **Diese und folgende Zellen ausführen** und **Alle Zellen darunter ausführen** (nur Code-Zellen werden ausgeführt);
  - **Ausschneiden**, **Kopieren**, **Darunter einfügen**, **Darüber einfügen**, **Duplizieren**, **Am Cursor teilen** (während du die Zelle bearbeitest, mit dem Cursor an der Stelle, an der geteilt werden soll) und **Mit nächster Zelle zusammenführen**;
  - **Zelle darüber hinzufügen** und **Unten**, **Nach oben verschieben** und **unten**, **Zelltyp**, **Ausgabe löschen**, **Ausgabe einklappen** oder **Ausgabe anzeigen** und **Zelle löschen**;
  - jeweils mit ihrer Taste.
  - Ausgeschnittene, kopierte und duplizierte Zellen behalten ihre Ausgaben; solange die App geöffnet ist, kann man etwas auch in ein anderes Notebook einfügen. Beim Teilen oder Zusammenführen werden die Ausgaben der dabei entstehenden Zellen gelöscht.
- **Mehrere Zellen zusammen**: Shift+↑ / Shift+↓ (oder Shift+Klick) wählt die Zellen zwischen deinem Startpunkt und deiner aktuellen Position aus, getönt dargestellt; das Menü, **Kopieren**, **Ausschneiden**, **Duplizieren**, **Merge** und D, D wirken dann auf alle. Esc hebt die Auswahl auf.
- **Eine Ausgabe einklappen**: Die kleinen Pfeile neben der Nummer einer Zelle (oder **Ausgabe einklappen** in ihrem Menü) verbergen ihre Ausgabe hinter „Output hidden“; klicke darauf, um sie wieder anzuzeigen. Das wird in der Datei des Notebooks gespeichert (wie bei Jupyter), sodass sie auch beim erneuten Öffnen eingeklappt bleibt.
- Wenn Code eine Eingabe verlangt (Pythons `input()`), erscheint unter der Zelle ein Feld: „Type, then Enter“. Passwörter bleiben verborgen.
- Beim Bearbeiten von Code fragt Tab nach einem Namen den laufenden Kernel nach Vervollständigungen.

Ausgaben zeigen Text, Fehler in Farbe, Bilder und Diagramme, Tabellen, HTML (in einem abgeschotteten Frame), Markdown und Formeln. „Interactive widgets do not run here“, und JavaScript-Ausgaben laufen hier ebenfalls nicht. Fortschrittsbalken werden so gezeigt, wie sie zuletzt standen, und Text, den eine Zelle stückweise ausgibt, erscheint als ein Block, wie in Jupyter.

### Tastenkombinationen

Während du eine Zelle bearbeitest:

- Shift+Enter: ausführen und zur nächsten Zelle gehen (nach der letzten wird eine neue angelegt).
- Ctrl+Enter (⌘Enter auf dem Mac): ausführen und in der Zelle bleiben.
- Alt+Enter: ausführen und darunter eine Zelle hinzufügen.
- Ctrl+Shift+Enter: sie und die Zellen darunter ausführen.
- Ctrl+Shift+- (⌘⇧-): die Zelle am Cursor teilen.
- Esc: Bearbeiten beenden.

Wenn keine Zelle bearbeitet wird:

- Enter: die ausgewählte Zelle bearbeiten. ↑ / ↓ (oder K / J): zwischen Zellen wechseln. Shift+↑ / ↓: mehrere auswählen.
- A / B: eine Zelle darüber / darunter hinzufügen. D, D: die Zelle (oder die ausgewählten Zellen) löschen. Z: die zuletzt gelöschten Zellen zurückholen; erneut gedrückt die davor gelöschten.
- C / X: die Zelle (oder die ausgewählten Zellen) kopieren / ausschneiden. V / Shift+V: darunter / darüber einfügen. Shift+M: die Zelle mit der nächsten (oder die zusammen ausgewählten Zellen) zusammenführen. Ctrl+Shift+Enter: diese Zelle und die darunter ausführen.
- M, Y, R: die Zelle zu Text, Code oder Roh machen.
- I, I: den Kernel unterbrechen. 0, 0: ihn neu starten.

**Mehr** (⋯) in der Leiste über dem Notebook enthält **Alle Zellen ausführen**, **Alle Zellen darüber ausführen**, **Diese und folgende Zellen ausführen** und **Alle Zellen darunter ausführen** (die letzten drei für die ausgewählte Zelle), **Kernel neu starten**, **Neu starten und alle Zellen ausführen**, **Alle Ausgaben löschen**, **Gliederung** und **Tastenkombinationen**.

**Gliederung** zeigt die Überschriften der Text-Zellen (die Zeilen, die mit # beginnen) in einer Liste neben den Zellen (auf dem Smartphone als Blatt): Klicke auf eine, um zu ihrer Zelle zu springen. **Tastenkombinationen** listet alle Tasten auf.

Eine Zelle, die ausgeführt wird, während der Kernel noch startet, wartet auf ihn und läuft, sobald er bereit ist.

Ctrl+S (⌘S auf dem Mac) speichert. Wie bei anderen Dateien gilt: Ändert sich das Notebook auf dem Datenträger, während du ungespeicherte Änderungen hast, bietet eine Leiste **Neu laden (meine Änderungen verwerfen)** oder **Mit meiner Version überschreiben** an. **Notebook-Datei (JSON) anzeigen** zeigt die Datei als Text im Editor; **Als Notebook öffnen** führt zurück.

## Deine Repositories auf der Git-Seite sehen

Klicke in der Leiste auf **Git** oder gehe zu [Git](/git). Klicke in der Seitenleiste auf den Namen des Repositorys. In der Liste stehen die zuletzt verwendeten Repositorys zuerst.

- die, in denen deine Sitzungen gearbeitet haben (der Ordner einer Sitzung oder eine Datei, die eine Sitzung bearbeitet hat; vorübergehende Orte wie `/tmp` bleiben außen vor);
- die, die du selbst hinzugefügt hast.

Gib einen Namen oder Ordner ins Suchfeld ein, um die Liste einzugrenzen.

![Die Liste der Repositories, jedes mit seinem Branch und Markierungen für Änderungen und zu pushende Commits, sowie Name, Branch und Tabs des geöffneten Repositorys](images/files-git-repos.webp)

Wenn du die Git-Seite zum ersten Mal öffnest, zeigt dir ein kurzer Rundgang für Git-Neulinge alles. Er erscheint, solange Tipps aktiviert sind, nach dem Willkommensrundgang.

Eine Karte erklärt in einfachen Worten, was Git ist (Speicherpunkte für einen Ordner: Commits, in einem Repository). Danach leuchtet jeder Teil der Seite nacheinander mit einer eigenen Karte auf: deine Repositories, **Änderungen**, **Commit**, eine Kopie online halten (**Push** und **Pull**), **Verlauf**, **Branches** und dass du einfach einen Agenten fragen kannst.

Mit **Weiter** und **Zurück** gehst du voran bzw. zurück; **Fertig** beendet ihn, und **Überspringen** oder Esc schließt ihn früher. **Rundgang zeigen** (die Kompass-Schaltfläche neben der Schaltfläche zum Aktualisieren) startet ihn jederzeit neu.

Jedes Repository zeigt seinen Namen und Branch sowie kleine Markierungen, wenn etwas zu tun ist:

- **● 3**: drei Dateien geändert und noch nicht committet.
- **↑ 2**: zwei Commits zu pushen. **↓ 1**: ein Commit zu pullen.
- **Merge** oder **Rebase wird ausgeführt**: Ein Merge ist bei Dateien mit Konflikten stehen geblieben (siehe [Wenn ein Merge bei Konflikten stoppt](/guide/files-git#when-a-merge-stops-on-conflicts)).
- Rechts steht, wie lange der letzte Commit her ist.

Oben auf der Seite fragt **Remotes aller Repositories abrufen** (die Wolke) bei jedem Remote nach Neuem, und **Aktualisieren** liest die Liste neu ein.

Wähle ein Repository aus. Über die Schaltfläche darunter wechselst du den Branch. Die Seitenleiste zeigt den Stand gegenüber dem Remote, **Synchronisieren**, das ⋯-Menü, die geänderten Dateien und die Commit-Nachricht. Das bleibt zusammen, wenn du zwischen **Änderungen**, **Verlauf**, **Branches** und **Stashes** wechselst.

- Am Computer öffnet sich beim Aufruf der Seite das Repository, das du zuletzt verwendet hast.
- In kleinen Fenstern und auf dem Smartphone öffnest du die Seitenleiste über die Leiste mit Repository und Branch. Wähle eine Datei, um ihre Änderungen zu sehen, oder schließe die Seitenleiste, um zurückzukehren.
- Auf dem Smartphone wählst du zuerst ein Repository aus der Liste. Der Zurück-Pfeil in der Seitenleiste bringt dich wieder zur Liste.

### Ein Repository hinzufügen

**Hinzufügen** oben auf der Seite bietet zwei Wege:

- **Ordner auf diesem Computer hinzufügen**: Tippe den Ordner eines Projekts ein oder wähle ihn aus und klicke auf **Hinzufügen**. Ein Ordner innerhalb eines Repositorys fügt dieses Repository hinzu. Ein Ordner, den Git noch nicht verwaltet, kann ein eigenes Repository beginnen: **Repository hier initialisieren** (Gits `git init`).
- **Von einem Link klonen**: Füge die Adresse eines Repositorys auf GitHub, GitLab oder einem anderen Git-Server ein (`https://…`, `ssh://…` oder `git@host:owner/project`).
  - **Wohin es geht** schlägt einen eigenen Ordner vor (in `~/code`, falls vorhanden); er darf noch nicht existieren oder muss leer sein.
  - **Klonen** zeigt den Fortschritt; du kannst den Dialog schließen, und es läuft weiter. Das Repository öffnet sich, wenn es fertig ist.

Was du hinzufügst, bleibt in der Liste, bis du es entfernst: ⋯ → **Aus der Liste entfernen**. Sein Ordner bleibt unverändert.

## Mit dem Remote synchronisieren

Das Remote ist der Ort, an dem das Repository geteilt wird, etwa GitHub. Die Zeile unter dem Branch zeigt, wo deiner steht: „2 to push · 1 to pull · fetched 5m ago“, **Auf dem neuesten Stand**, **Noch nicht auf dem Remote** oder **Kein Remote**.

![Synchronisieren mit seinem Pfeil für den zu pushenden Commit und das Menü hinter der ⋯-Schaltfläche: Fetch, Pull, Push, Hier ein Terminal öffnen, Remotes und Tags pushen](images/files-git-sync.webp)

**Synchronisieren** erledigt mit einem Klick, was nötig ist: Es fragt das Remote nach Neuem, holt diese Commits herein und schickt dann deine hoch. Die Pfeile zeigen, wie viele in welche Richtung gehen (**Synchronisieren ↑2 ↓1**). Bei einem Branch, den das Remote noch nicht hat, steht stattdessen **Branch veröffentlichen**: Es legt den Branch dort an und hält beide danach im Gleichschritt.

Wenn sich dein Branch und der des Remotes beide weiterentwickelt haben, ändert Synchronisieren zunächst nichts und fragt, wie sie zusammengebracht werden sollen:

- **Meine Commits per Rebase aufsetzen**: Deine Commits kommen hinter die des Remotes, als hättest du sie später gemacht, sodass der Verlauf eine gerade Linie bleibt (Git nennt das Rebase).
- **Merge**: Ein Merge-Commit verbindet die beiden Linien; jeder Commit bleibt, wie er war.

Danach schickt Synchronisieren deine Commits hoch. Wenn beide Seiten dieselben Zeilen geändert haben, hält es an, damit du sie klären kannst (siehe [Wenn ein Merge bei Konflikten stoppt](/guide/files-git#when-a-merge-stops-on-conflicts)). Wenn deine nicht committeten Änderungen Dateien betreffen, die sich auf dem Remote geändert haben, sagt es das: Committe sie vorher oder lege sie in einem Stash beiseite.

```mermaid
flowchart TD
  A[Auf Synchronisieren klicken] --> B[Remote nach Neuem fragen]
  B --> C{Haben sich beide Seiten weiterentwickelt?}
  C -- Nein --> D[Neue Commits holen]
  C -- Ja --> E[Fragen, wie sie zusammengebracht werden]
  E --> F[Meine Commits per Rebase aufsetzen oder Merge]
  D --> G{Dieselben Zeilen auf beiden Seiten geändert?}
  F --> G
  G -- Ja --> H[Anhalten, damit du die Dateien klären kannst]
  G -- Nein --> I[Deine Commits hochschicken]
```

Das ⋯-Menü bietet die Schritte einzeln und den Rest:

- **Fetch** fragt das Remote nach Neuem, ohne hier etwas zu ändern. **Pull** holt es herein (wenn sich beide Seiten weiterentwickelt haben, stellt es dieselbe Frage). **Push** schickt deine Commits hoch.
- **Hier ein Terminal öffnen**, **In Dateien anzeigen**, **Im Finder anzeigen**, **Im Datei-Explorer anzeigen** oder **Im Ordner anzeigen** (in der Desktop-App) und **Pfad kopieren**.
- **Remotes**: die Remotes des Repositorys und ihre Adressen. Bei einem Repository ohne Remote steht **Kein Remote · Eines hinzufügen**: Füge eine Adresse ein und klicke auf **Remote hinzufügen** (es heißt origin), dann auf **Branch veröffentlichen**.
- **Tags pushen**, wenn das Repository Tags hat.

Wenn etwas nicht durchgeht, sagt ein rotes Feld, was passiert ist, wenn möglich in einfachen Worten, mit **Git-Ausgabe** für Gits eigene Meldung.

Das Git der App fragt nie nach einem Passwort: Push und Pull nutzen die SSH-Keys dieses Computers oder gespeicherte Git-Zugangsdaten und weisen darauf hin, wenn diese nicht ohne Rückfrage funktionieren.

## Änderungen committen

**Änderungen** listet jede Datei auf, die sich seit dem letzten Commit geändert hat, mit den Buchstaben der Dateien-Seite (siehe [Was die Buchstaben neben Dateien bedeuten](/guide/files-git#what-the-letters-beside-files-mean)), ihrem Namen in Fettdruck mit dem Ordner dahinter und den hinzugefügten und entfernten Zeilen.

![Der Tab „Änderungen“: jede geänderte Datei mit ihrem Buchstaben und den hinzugefügten und entfernten Zeilen, dem Kästchen, das sie in den Commit aufnimmt, und darunter der Zusammenfassung, der Beschreibung, Nachricht schreiben, Commit und Commit & Push](images/files-git-commit.webp)

Mit den Pfeilen unter dem Diff wechselst du zwischen den Dateien. Klicke auf eine Datei, um ihre Änderungen neben der Liste zu sehen (auf dem Smartphone auf einer eigenen Seite). Wo genug Platz ist, zeigen **Einheitlich** und **Seite an Seite** die alten und neuen Zeilen untereinander oder nebeneinander.

Anfangs sind alle geänderten Dateien ausgewählt. In zwei Gruppen siehst du, welche Dateien in den nächsten Commit kommen und welche draußen bleiben. Setze oder entferne das Häkchen, nutze die Schaltfläche über dem Diff oder ändere die Auswahl für eine ganze Gruppe. Bis zum Commit bleibt der Git-Index unverändert.

- **Diesen Teil verwerfen** oben an jedem Teil der Änderungen einer Datei setzt nur diese Zeilen wieder so zurück, wie sie im letzten Commit waren (nach einer Rückfrage).
- Das ⋯-Menü einer Datei:
  - **Datei öffnen**, **In Dateien anzeigen**, **Im Finder anzeigen**, **Im Datei-Explorer anzeigen** oder **Im Ordner anzeigen** (in der Desktop-App).
  - **Änderungen verwerfen** (bei einer neuen Datei **Neue Datei löschen**; beides fragt vorher nach und lässt sich nicht rückgängig machen).
  - **Ignoriere es** (eine neue Datei) oder **Nicht mehr verfolgen und ignorieren** (eine Datei, die Git verfolgt: Der nächste Commit nimmt sie aus dem Repository, auf diesem Computer bleibt sie erhalten). Beides trägt sie in `.gitignore` ein.
- Das Kasten-Symbol neben der Commit-Nachricht legt alle Änderungen in einem Stash beiseite (siehe [Änderungen mit einem Stash beiseitelegen](/guide/files-git#put-changes-aside-with-a-stash)).

So committest du, unten in der Liste:

1. Schreibe eine Zusammenfassung der Änderung und, falls nötig, eine Beschreibung. Oder klicke auf **Nachricht schreiben**: Das [Hilfsmodell](/settings?s=models&find=Helper%20model) liest die Änderungen, die du angehakt hast, und entwirft beides im Stil der letzten Commits des Repositorys.
2. Klicke auf **Commit** oder auf **Commit & Push**, um ihn gleich an den Remote zu senden (dabei wird der Branch veröffentlicht, falls der Remote ihn noch nicht hat). Auch Strg+Enter committet.

Nur die angehakten Dateien kommen hinein, auch wenn andere anderswo gestaged wurden.

**Letzten Commit ändern** erscheint, solange noch kein Remote den letzten Commit hat: Hake es an, um diesen Commit zu ändern, statt einen neuen anzulegen. Seine Nachricht wird zum Bearbeiten eingetragen, die Dateien, die du anhakst, kommen dazu, und die Buttons heißen **Ändern** und **Ändern und pushen**.

Ist alles committet, steht unter Änderungen **Keine Änderungen zum Committen** und der letzte Commit wird angezeigt: Klicke darauf, um ihn im Verlauf zu öffnen.

## Wenn ein Merge bei Konflikten stoppt

Wenn beide Seiten dieselben Zeilen geändert haben (bei einem Sync, der Commits holt, beim Mergen eines Branches oder beim Rückgängigmachen eines Commits), bleibt Git auf halbem Weg stehen, und das Repository meldet das unter seinen Tabs: „Merge von origin/main in main angehalten: 1 Datei im Konflikt“. Die betroffenen Dateien sind dort aufgelistet und in Änderungen mit **C** markiert; klicke auf eine, um sie zu sehen.

In jeder dieser Dateien hat Git beide Versionen zwischen Markierungen gesetzt: `<<<<<<<` und deine, `=======`, dann die der anderen Seite bis `>>>>>>>`. Öffne die Datei, behalte, was bleiben soll, und lösche die Markierungen. Eine Datei gilt mit einem Häkchen als erledigt, sobald keine Markierungen mehr übrig sind. Danach:

- **Agenten um die Lösung der Konflikte bitten** öffnet die Startseite mit einem Prompt für dieses Repository: Ein Agent bereinigt die Dateien, prüft, ob sie noch funktionieren, und sagt dir, wofür er sich entschieden hat. Es startet nichts, bevor du ihn abschickst.
- **Fortfahren** schließt ab, was gestoppt war (den Commit des Merges oder den Rest deiner obenauf gesetzten Commits), sobald jede Datei erledigt ist.
- **Merge abbrechen** (oder **Rebase abbrechen**, **Revert abbrechen**) setzt nach einer Rückfrage alles zurück auf den Stand vor dem Beginn. Was du geändert hast, um die Dateien zu bereinigen, geht verloren.

Bis dahin warten Sync und das Commit-Feld: „Fortfahren“ erstellt den Commit.

## Den Verlauf durchsehen

Der **Verlauf** listet die Commits auf, die neuesten zuerst, mit einem Graphen links, der zeigt, wie sich Branches aufteilen und wieder zusammenlaufen: Jede Linie ist ein Branch und jeder Punkt ein Commit; ein Ring ist ein Commit, den der Remote noch nicht hat. Labels zeigen die Branches (deine mit Umriss), die Branches des Remotes (mit einer Wolke) und die Tags an jedem Commit, dann seine Nachricht, von wem er stammt und wann.

![Der Tab „Verlauf“ mit allen Branches: links der Graph, Labels für Branches und Tags und daneben ein geöffneter Commit mit Nachricht, Autor, Hash und den geänderten Dateien](images/files-git-history.webp)

- **Dieser Branch** zeigt den Verlauf, der zum aktuellen Branch geführt hat; **Alle Branches** zeigt den aller Branches, auch den des Remotes.
- **Commit suchen** findet Commits anhand von Wörtern in der Nachricht, dem Namen oder der Adresse des Autors oder dem Hash.
- **Fehlerverursachenden Commit finden**, der Button daneben, lässt einen Agenten den Commit finden, der etwas kaputt gemacht hat (siehe [Fehlerverursachenden Commit finden](#find-what-broke-it)).
- **Mehr laden** am Ende zeigt ältere Commits.

Klicke auf einen Commit, um ihn neben der Liste zu öffnen (auf dem Smartphone auf einer eigenen Seite): seine ganze Nachricht, Autor, Datum und Hash (zum Kopieren auf den Hash klicken), die Branches und Tags daran und die geänderten Dateien, die sich jeweils mit ihrem Diff öffnen. Ein Merge zeigt, welche Commits er zusammengeführt hat.

- **Erklären** öffnet die Startseite mit einem Prompt, der einen Agenten bittet, den Commit in einfachen Worten zu erklären.
- **Diesen Commit rückgängig machen** erscheint am letzten Commit, solange ihn noch kein Remote hat: Der Commit verschwindet, und was er geändert hat, geht zurück nach Änderungen, bereit zum erneuten Committen.
- Das ⋯-Menü enthält außerdem:
  - **Hash kopieren**.
  - **Fehlerverursachenden Commit finden** (von diesem Commit aus, als letzter funktionierender Stand).
  - **Neuer Branch von hier** (ein Branch, der bei diesem Commit beginnt; du wechselst zu ihm).
  - **Diesen Commit mit einem Tag versehen** (ein Name wie `v1.2.0` und, wenn du magst, eine Nachricht; **Tags pushen** im ⋯-Menü des Repositorys sendet Tags an den Remote).
  - **Diesen Commit rückgängig machen**: ein neuer Commit, der aufhebt, was dieser geändert hat, nach einer Rückfrage. Der Commit selbst bleibt im Verlauf.

### Fehlerverursachenden Commit finden

Wenn etwas in einer früheren Version funktioniert hat und jetzt kaputt ist, öffne den Commit, bei dem es zuletzt funktionierte, und wähle im ⋯-Menü **Fehlerverursachenden Commit finden**, oder wähle den Button **Fehlerverursachenden Commit finden** neben **Commit suchen**. Das Formular fragt:

- **Funktionierte bei**: dieser Commit (mit seinem Tag, falls er einen hat), sonst der neueste Tag; jeder Tag, Branch oder Commit funktioniert, und der Commit, für den er steht, erscheint darunter.
- **Fehlerhaft bei**: zunächst `HEAD`.
- **Was ist kaputt**, in deinen Worten, und **So prüfst du es (optional)**: ein Befehl, der fehlschlägt, solange es kaputt ist.
- **Ausgeführt von**: der Agent, der es erledigt.

**Starten** öffnet eine neue Sitzung in einem Worktree des Repositorys, damit deine eigene Kopie unverändert bleibt. Ihr Agent schreibt eine Prüfung, probiert sie an beiden Enden aus, führt git bisect aus, um den ersten Commit zu finden, bei dem es kaputtging, und erklärt, was in diesem Commit es kaputt gemacht hat und warum, mit einem Vorschlag für die Korrektur. Siehe [Fehlerverursachenden Commit finden](/guide/engineering#find-what-broke-it).

## Mit Branches arbeiten

Klicke zum Wechseln auf den Namen des Branches unter dem des Repositorys: Zuerst kommen die Branches hier, die neuesten zuerst, mit ↑↓ gegenüber ihrem Branch auf dem Remote, dann die, die es **Nur auf dem Remote** gibt. Tippe, um einen zu finden; ein Name, der noch kein Branch ist, bietet **Neuer Branch „…“ von hier** an.

Bei nicht committeten Änderungen fragt die App zuerst nach: Sie kommen mit, und wenn sie mit diesem Branch kollidieren, lehnt Git ab und nichts ändert sich. Ein Branch, den es nur auf dem Remote gibt, wird zu einem Branch hier, der ihn verfolgt.

![Der Tab „Branches“: der aktuelle Branch, die anderen Branches mit ihren Markierungen und einem Button „Wechseln“ und darunter die Branches des Remotes unter „Nur auf dem Remote“](images/files-git-branches.webp)

**Branches** zeigt zuerst den aktuellen Branch, dann die anderen, jeweils mit ihrem letzten Commit und Markierungen: **gemergt** (seine Arbeit ist schon in deinem Branch), **nur hier** (nicht auf dem Remote), **Vom Remote entfernt** und ↑↓ gegenüber seinem Branch auf dem Remote. **Neuer Branch** legt einen von deinem aktuellen Stand aus an und wechselt zu ihm. Jeder Branch hat **Wechseln** und ein ⋯-Menü:

- **Merge into** *dein Branch*: Seine Arbeit wird mit deiner zusammengeführt. Haben beide dieselben Zeilen geändert, hält der Merge an, damit du sie bereinigen kannst.
- **Vergleichen mit** *dein Branch*: die Commits, die jeweils nur einer von beiden hat. Klicke auf einen, um ihn zu öffnen.
- **Veröffentlichen** legt einen Branch, den es nur hier gibt, auf dem Remote ab.
- **Umbenennen**: Sein Branch auf dem Remote behält den Namen.
- **Löschen**: Ein gemergter Branch verschwindet sofort, da nichts verloren geht. Bei einem nicht gemergten listet die Rückfrage die Commits auf, die kein anderer Branch hat, und **Trotzdem löschen** löscht ihn samt diesen.

Unter **Nur auf dem Remote** eingeklappt stehen die Branches des Remotes, die es hier nicht gibt: **Auschecken** legt einen hier an, der ihn verfolgt, und wechselt zu ihm.

## Änderungen mit einem Stash beiseitelegen

Ein Stash legt deine nicht committeten Änderungen beiseite, damit du an etwas anderem arbeiten und sie später zurückholen kannst. **Änderungen stashen** (im Tab **Stashes** oder über das Kasten-Symbol oben in Änderungen) fragt, was die Änderungen sind und ob du **Neue Dateien ebenfalls aufnehmen** willst; die Dateien kehren danach in den Zustand beim letzten Commit zurück.

![Der Tab „Stashes“: ein Stash mit Nachricht, Branch und Zeit und dem, was er enthält, mit Anbringen und entfernen, Übernehmen und dem Mülleimer](images/files-git-stash.webp)

**Stashes** listet sie mit ihrer Nachricht, dem Branch, auf dem sie angelegt wurden, dem Zeitpunkt und der Anzahl der Dateien auf. Klicke auf einen, um zu sehen, was er enthält, Datei für Datei:

- **Anbringen und entfernen** holt die Änderungen zurück und nimmt den Stash aus der Liste.
- **Übernehmen** holt sie zurück und behält den Stash.
- Der Mülleimer verwirft ihn, nach einer Rückfrage. Das lässt sich nicht rückgängig machen.

Wenn die Änderungen mit dem kollidieren, was die Dateien jetzt enthalten, sind die betroffenen Dateien in Änderungen mit **C** markiert: Bereinige sie wie nach einem Merge und committe.

## Einen Pull-Request aus einer Sitzung öffnen

Ein Pull-Request bittet die Menschen, die ein Repository betreuen, die Änderungen eines Branches zu übernehmen. Du kannst direkt aus der Sitzung, die die Änderungen gemacht hat, einen auf GitHub oder Gitea öffnen.

Was dafür nötig ist:

- Ein GitHub- oder Gitea-Konto unter [Einstellungen → App → Quellcodeverwaltung](/settings?s=scm) für den Server, auf dem das Repository liegt (siehe [GitHub- oder Gitea-Konto hinzufügen](/guide/devices#add-a-github-or-gitea-account)).
- Der Ordner der Sitzung liegt in einem Git-Repository mit einem Remote, auf einem eigenen Branch. Eine Sitzung, die auf dem Hauptbranch selbst arbeitet, kann keinen öffnen: Starte die Sitzung in einem Worktree (einer separaten Kopie des Repositorys auf einem neuen Branch) oder wechsle zuerst zu einem neuen Branch.

So öffnest du einen:

1. Wähle im Menü der Sitzung (⋯) **Ordner und Code** → **Pull-Request öffnen**.
2. Der Dialog zeigt den Branch und sein Ziel (`my-branch → main on owner/repo`), wie viele Commits und Dateien er enthält und ob der Branch gepusht ist („Der Branch wird beim Öffnen gepusht“, falls nicht).
3. Bei nicht committeten Änderungen hake **Die … nicht committeten Änderungen zuerst committen, mit dem Titel als Nachricht** an, um sie einzubeziehen. Sonst bleiben sie draußen. (Es ist für dich angehakt, wenn der Branch noch keine Commits hat.)
4. Schreibe einen Titel und eine Beschreibung (Markdown) oder klicke auf **Für mich schreiben**: Das [Hilfsmodell](/settings?s=models&find=Helper%20model) liest die Commits, die Änderungen und die Aufgabe, die der Sitzung gestellt wurde, und schreibt beides. Dafür braucht es mindestens einen Commit.
5. Hake **Entwurf** an, um ihn als Entwurf zu öffnen. (Gitea kennzeichnet einen Entwurf mit „WIP:“ vor dem Titel.)
6. Klicke auf **Pull-Request öffnen**. Die App pusht den Branch, öffnet den Pull-Request, verknüpft ihn mit der Sitzung und öffnet ihn in einem neuen Tab.

Hat der Branch bereits einen offenen Pull-Request, sagt der Dialog das und bietet **Mit dieser Sitzung verknüpfen** an. Um einen anderen zu verknüpfen, klicke auf **Vorhandenen Pull-Request verknüpfen …**, füge seine Adresse ein und klicke auf **Link**.

### Einem Pull-Request folgen

Nach dem Verknüpfen erscheint die Nummer des Pull-Requests neben der Sitzung in der Seitenleiste und im Kopf der Sitzung, mit einem Symbol für seinen Zustand (offen, Entwurf, gemergt oder geschlossen) und einem Punkt für seine Prüfungen (die Tests, die der Server dafür ausführt: laufend, bestanden oder fehlgeschlagen). Die App prüft alle paar Minuten und meldet dir, wenn er gemergt wurde oder seine Prüfungen fertig sind.

Klicke auf die Nummer im Kopf (oder auf **Pull-Request #12** im Menü der Sitzung → **Ordner und Code**), um seinen Dialog zu öffnen:

- **Auf GitHub öffnen** (oder Gitea).
- **Änderungen prüfen**: die Prüfseite, siehe unten.
- **Jetzt prüfen**: fragt seinen Zustand und seine Prüfungen sofort ab.
- **Verknüpfung aufheben**: nimmt ihn von der Sitzung ab (der Pull-Request selbst bleibt bestehen).

## Prüfen, was ein Branch ändert

Die Prüfseite zeigt alles, was der Branch einer Sitzung seit dem Abzweigen von seinem Basisbranch ändert, committet oder nicht, einschließlich neuer Dateien. Öffne sie über das Menü der Sitzung (⋯) → **Ordner und Code** → **Änderungen prüfen**, über den Dialog eines Pull-Requests oder über den Dialog eines Worktrees (**Änderungen prüfen**).

Oben stehen: „Prüfung:“ und der Titel der Sitzung, der Branch und seine Basis, wie viele Dateien und wie viele davon „nicht committet“ sind, ein Link zum Pull-Request, falls es einen gibt, und **Sitzung**, um zurückzugehen.

Jede geänderte Datei zeigt ihren Statusbuchstaben (A hinzugefügt, M geändert, D gelöscht, R umbenannt), ihren Pfad, bei Bedarf eine Markierung „nicht committet“, die hinzugefügten und entfernten Zeilen und darunter ihre Änderungen.

- Hake **Gesehen** bei einer Datei an, die du gelesen hast: Sie klappt zu und zählt für „… von … gesehen“. Die Markierung bleibt, bis sich die Datei wieder ändert, und wird in diesem Browser gespeichert.
- Auf einem breiten Bildschirm steht links eine Liste der Dateien mit einem Fortschrittsbalken: Klicke auf eine Datei, um zu ihr zu springen.
- **Änderungen Schritt für Schritt erklären**: Das [Hilfsmodell](/settings?s=models&find=Helper%20model) liest die Änderungen und schreibt eine kurze Zusammenfassung, eine leicht nachvollziehbare Reihenfolge (zuerst die Kernidee, dann was sie nutzt, Tests und Dokumentation zuletzt) und zu jeder Datei eine Notiz, was sich geändert hat und worauf du genau achten solltest.
  - Mit **Empfohlene Reihenfolge** und **Nach Dateipfad** wechselst du dann zwischen dieser Reihenfolge und den Dateien nach Namen.
  - Die Anleitung wird für genau diese Änderungen gespeichert, sodass sie beim nächsten Mal da ist, bis sich der Branch ändert.
- **Neu laden** liest die Änderungen erneut.

Neue Dateien, die Git noch nicht verfolgt, werden angezeigt, wenn es kleine Textdateien sind. Binärdateien zeigen „Eine Binärdatei: keine Textänderungen zum Anzeigen.“

## Das Terminal verwenden

Klicke auf **System** und dann auf **Terminal** oder gehe zu [Terminal](/terminal): echte Shells auf diesem Computer. Ist keine geöffnet, startet eine in deinem Home-Ordner.

![Die Terminal-Seite mit zwei Shell-Tabs und der Ausgabe von Git-Befehlen im ausgewählten Tab](images/files-git-terminal.webp)

Shell-Tabs und ihre Namen bleiben auch verfügbar, wenn dein Computer kein UTF-8-Gebietsschema verwendet.

- Jedes Terminal ist ein Tab, benannt nach seinem Ordner und dem darin laufenden Programm. **Neues Terminal** (+) öffnet ein weiteres, ebenfalls in deinem Home-Ordner.
- Wenn du zu einem Tab zurückwechselst, findest du dort das Arbeitsverzeichnis, den Befehlsverlauf, die Ausgabe und den angefangenen Befehl dieser Shell wieder. Bei vielen offenen Tabs kannst du durch die Tableiste scrollen. **Neues Terminal** bleibt erreichbar.
- Doppelklicke auf einen Tab, um ihn umzubenennen, oder setze den Fokus auf den Tab und drücke F2. Mit der Eingabetaste (Enter) speicherst du den Namen, mit Esc brichst du ab.
- Hat ein Tab den Fokus, wechselst du mit den Pfeiltasten nach links und rechts zwischen den Tabs. Mit Pos1 (Home) springst du zum ersten Tab, mit Ende (End) zum letzten. Mit Entf (Delete) schließt du den Tab.
- ✕ schließt ein Terminal. Läuft darin noch ein Programm, fragt die App vorher nach, denn das Schließen beendet die Shell und alles, was darin läuft.
- Links in der Ausgabe öffnen sich in einem neuen Tab. Ein langer Link, den ein Programm auf mehrere Zeilen umgebrochen hat, etwa ein Anmelde-Link, öffnet sich vollständig von jeder seiner Zeilen aus und wird vollständig kopiert, wenn du ihn ganz markierst.

Terminals laufen im privaten tmux-Server der App. Sie laufen also weiter, wenn du die Seite verlässt, neu lädst oder den Browser schließt, und auch über Neustarts der App hinweg: Wenn du zurückkommst, ist alles so, wie du es verlassen hast.

Auch bei langen Datenordnerpfaden bleibt eine private Terminaladresse erhalten, damit sich Shells nach einem Backend-Neustart wieder verbinden. Ein kopierter Datenordner bekommt einen eigenen Terminalserver.

Um eines in einem anderen Ordner zu öffnen, starte es von dort: auf der Dateien-Seite über das Menü eines Ordners oder **Mehr** (⋯) für den Ordner, in dem du bist (**Hier ein Terminal öffnen**), im Editor (**Terminal in diesem Ordner**), bei einem Repository auf der Git-Seite (**Hier ein Terminal öffnen**) und im Menü der Sitzung → **Ordner und Code** → **Hier ein Terminal öffnen**.

### Der Terminalbereich

Auf einem Computer blendet `` Ctrl+` `` (auch auf dem Mac) einen Terminalbereich am unteren Rand jeder Seite ein oder aus, mit denselben Terminals wie auf der Terminal-Seite. Ziehe seinen oberen Rand, um ihn höher oder niedriger zu machen, und klicke auf **Panel ausblenden**, um ihn zu schließen. **Terminalbereich ein- oder ausblenden** im Suchfeld tut dasselbe.

Terminals, die du von anderen Seiten aus öffnest, erscheinen in diesem Bereich. Öffnet die App eines, damit du dich bei etwas anmeldest (zum Beispiel bei einem MCP-Server), wird der Bereich höher, bis du ihn ziehst oder ausblendest.

### Graue Vorschläge

Wartet eine Shell auf einen Befehl, erscheint der wahrscheinlichste Rest dessen, was du tippst, grau hinter dem Cursor:

- → oder Ende übernimmt alles; Strg+→ (oder Alt+→) übernimmt das nächste Wort.
- Die Vorschläge stammen aus Befehlen, die du zuvor getippt hast (zuerst die im selben Ordner ausgeführten, und neue und häufige vor alten), aus dem eigenen Verlauf deiner Shell und aus Befehlen, die Agenten zuletzt ausgeführt haben.

Strg+Leertaste (auch auf dem Mac) oder **Vorschläge** in der Tab-Leiste öffnet eine Liste mit mehr:

- frühere Befehle, die mit dem beginnen, was du getippt hast;
- was zum Wort passt, das du gerade tippst: Git-Befehle und Branches, die Skripte des Projekts (`npm run …`), Make-Targets, SSH-Hosts, Ordner und Dateien;
- sobald du ein paar Buchstaben getippt hast, weiter unten **Write a command for "…"**.

↑ und ↓ wählen aus, Enter oder ein Klick setzt den Befehl in die Zeile, und Esc schließt die Liste. Nichts wird je von selbst ausgeführt: Du drückst weiterhin selbst Enter in der Shell.

Vorschläge funktionieren nur an der Eingabeaufforderung einer Shell, nicht in einem Programm wie einem Editor oder Python. Befehle, die mit einem Leerzeichen beginnen, und solche, die aussehen, als enthielten sie ein Passwort oder einen Key, werden nicht gespeichert. Den grauen Text schaltest du in den [Einstellungen → App → Allgemein → Terminal suggestions](/settings?s=general&find=Terminal%20suggestions) aus; die Liste mit Strg+Leertaste funktioniert in beiden Fällen.

### Einen Befehl in eigenen Worten erfragen

Tippe an der Eingabeaufforderung in einfachen Worten, was du willst, zum Beispiel `finde die größten Dateien hier`, drücke Strg+Leertaste und wähle **Write a command for "finde die größten Dateien hier"**. Das [Hilfsmodell](/settings?s=models&find=Helper%20model) schreibt bis zu drei Befehle, die zu deiner Shell und deinem Ordner passen, jeweils mit einer kurzen Notiz, was er tut. Wähle einen aus, damit er in der Zeile steht, lies ihn und drücke selbst Enter, um ihn auszuführen.

### Auf dem Telefon

Die Terminal-Seite ergänzt eine Reihe von Tasten, die Telefonen fehlen: **Strg** und **Alt** (sie gelten für die nächste Taste, die du tippst), **Vorschläge**, ^C, ^D, ^Z, ^L, ^R, Esc, Tab, die Pfeile, `|`, `/`, `-`, `~`, Pos1 und Ende. Auf dem Telefon gibt es keinen unteren Bereich: Terminals, die du von anderen Seiten aus öffnest, öffnen sich auf der Terminal-Seite.

## Einen Dev-Server mit der Vorschau ansehen

Wenn du oder ein Agent den Dev-Server einer Web-App hier ausführt (`npm run dev`, ein Python-Server), zeigt ihn die Vorschau, auf diesem Computer oder auf jedem anderen Gerät, das die App erreicht. Klicke auf **System** und dann auf **Vorschau** oder gehe zu [Vorschau](/preview).

![Vorschau: links die Web-Apps, die auf diesem Computer laufen, und rechts eine davon live angezeigt, darüber die Adressleiste, die Bildschirmgrößen und die Markieren-Schaltfläche](images/files-git-preview.webp)

Links listet **Web-Apps** die Server auf diesem Computer auf, die mit einer Webseite antworten: jeweils mit dem Namen ihres Projekts (der ihres Pakets, sonst der ihres Ordners), ihrem Port, dem Titel der Seite, dem, was sie ausliefert, wenn die App das erkennen kann (Vite, Next.js, Python …), und ihrem Ordner.

**Other servers**, eingeklappt, listet den Rest auf: APIs, Datenbanken und Ähnliches. **Anderer Port** öffnet einen, der nicht aufgeführt ist. Die Liste aktualisiert sich alle 5 Sekunden; die Aktualisieren-Schaltfläche liest sie sofort ein.

Klicke auf eine Web-App, um sie rechts anzuzeigen. Auf einem Computer wird die erste sofort angezeigt; auf einem Telefon füllt sie den Bildschirm, mit **Alle Server**, um zurückzugehen. Darüber:

- **Zurück**, **Vorwärts** und **Neu laden** sowie die Adressleiste mit dem Port und dem Pfad der Seite. Sie folgt den Links, auf die du in der App klickst; tippe einen anderen Pfad ein und drücke Enter, um dorthin zu gehen.
- **Computer**, **Tablet** und **Telefon**: die App in der Breite dieses Bildschirms (die eines Telefons beträgt 390 Pixel), passend verkleinert.
- **Markieren** (die Stift-Schaltfläche): Wähle Teile der Seite aus, zeichne Rahmen, Pfeile und freie Linien und schreibe neben jedes eine Notiz.
  - **An den Agent senden** startet eine Sitzung im Ordner der App mit einem Bild der Seite samt deinen Markierungen sowie mit Selektor, Text und HTML jedes ausgewählten Teils und mit Datei und Zeile, aus der es stammt, wenn die Source-Maps des Dev-Servers dies hergeben.
  - Es ist für eine live angezeigte Seite gedacht, nicht für eine als Bild angezeigte (siehe [Eine Seite markieren](/guide/web#mark-up-a-page)).
- **Mehr** (⋯): **In einem eigenen Tab öffnen**, **Agenten zu dieser Ansicht fragen** (die Startseite öffnet sich mit einem angehängten Bild der Ansicht, eingestellt auf die Arbeit im Ordner der App, und mit „Zu dieser Ansicht von …“, das du vollendest), **Als Bild speichern** sowie **Als Bild anzeigen** oder **Live anzeigen**.

### Live oder als Bilder

Die Vorschau zeigt einen Dev-Server live über den Vorschau-Port der App (8791, sofern deine Installation keinen anderen festlegt), der den Dev-Server von der App getrennt hält: Deine Anmeldung erreicht ihn nie, und Hot Reload funktioniert. Ein Browser zeigt jeweils einen Server in der Vorschau: Zeigst du einen anderen, wandert der Vorschau-Port zu diesem.

Kann dein Browser den Vorschau-Port nicht erreichen (zum Beispiel, wenn du die App über einen Tunnel oder einen Proxy mit nur einem Hostnamen erreichst), öffnet sich die Seite stattdessen in einem Browser auf diesem Computer, in der gewählten Größe, und wird live in die Vorschau gestreamt: Klicke, tippe, scrolle und füge darin ein wie auf jeder Seite, und auch Hot Reload wird dort angezeigt.

- Auf einem Telefon tippst und ziehst du; **Typ** unter der Seite blendet die Tastatur ein, neben Tasten, die Telefonen fehlen (Tab, Enter, Esc, die Pfeile).
- Die Seite erreicht nur diesen Dev-Server, nicht die anderen Server auf diesem Computer.
- Kehrst du zur Vorschau zurück, findest du sie dort, wo du sie verlassen hast; nach 15 Minuten, in denen niemand hinsieht, schließt sie sich und öffnet sich wieder, wenn du es tust.
- **Als Bild speichern** und **Agenten zu dieser Ansicht fragen** nehmen die Seite so, wie sie auf dem Bildschirm ist.

```mermaid
flowchart TD
  A[Web-App in der Vorschau auswählen] --> B{Erreicht dein Browser den Vorschau-Port?}
  B -- Ja --> C[Der Dev-Server wird live angezeigt und Hot Reload funktioniert]
  B -- Nein --> D[Ein Browser auf diesem Computer streamt dir die Seite live]
```

Damit du die Seite selbst in deinem Browser hast statt gestreamt:

- hinter Cloudflare (ein Cloudflare Tunnel oder ein Name, den Cloudflare per https zu Hydor weiterleitet) muss nichts eingerichtet werden: Die Vorschau zeigt die Seite selbst unter deinem Hydor-Namen auf Port 8443, den Cloudflare ebenfalls zu Hydor trägt.
  - `PREVIEW_CF_PORT` wählt einen anderen der Ports, die Cloudflare trägt (2053, 2083, 2087 und 2096), und `0` schaltet dies aus.
- im selben Netzwerk oder über ein VPN wie Tailscale oder WireGuard öffnest du die App unter der eigenen Adresse dieses Computers: Der Port funktioniert direkt;
- hinter einem Tunnel oder einem Proxy gibst du dem Vorschau-Port einen eigenen Hostnamen (preview.example.com → localhost:8791) und startest die App mit `PREVIEW_ORIGIN`, auf diesen gesetzt.

**Als Bild anzeigen** unter **Mehr** (⋯) zeigt stattdessen Standbilder, die auf diesem Computer aufgenommen werden; **Neu laden** nimmt dann ein neues auf.

Streaming und Bilder brauchen einen Chromium auf diesem Computer: den, den der Browser verwendet (in den [Einstellungen → Funktionen → Browser](/settings?s=browser) kannst du einen herunterladen). „Previews are off“ bedeutet, dass die App mit `PREVIEW_PORT=0` gestartet wurde. Die Vorschau gibt es nur für den Computer, auf dem du die App geöffnet hast, nicht für andere Computer, zu denen du wechselst.

## Änderungen eines Agenten an einer Web-App prüfen

Ändert ein Agent, wie eine Web-App aussieht oder funktioniert (eine Website oder eine App mit Dev-Server oder HTML-Dateien), zeigt er dir Screenshots zur Prüfung: vor seiner ersten Änderung ein Bild jeder Ansicht, die er ändern wird, und wenn er fertig ist, dieselben Ansichten noch einmal. Er startet zuerst den Dev-Server der App, wenn dieser nicht läuft.

Ein Agent, der Screenshots als Dateien hat (er hat sie mit einem Skript, in einem anderen Browser aufgenommen oder bekam sie), zeigt sie auf dieselbe Weise, in einer Karte statt in Bildern, die in seine Antwort eingefügt sind. Dafür braucht es keinen Chromium auf diesem Computer, und es funktioniert auch in einer [vertraulichen Sitzung](/guide/sessions#keep-a-session-confidential).

- Die Screenshots einer Antwort werden zusammen angezeigt, in einer Karte mit kleinen Bildern, eines für jede Ansicht.
  - Der Agent kann die Ansichten unter eigenen Überschriften gruppieren („Einen Server hinzufügen“, „Einstellungen“).
  - Eine **Vorher**-Karte zeigt die Ansichten, wie sie waren; in einer **Vorher und nachher**-Karte ist das Paar einer Ansicht mit **Vorher → Nachher** markiert, ihr Vorher und Nachher in der Mitte geteilt.
- Weitere Versionen einer Ansicht gehören zu ihrem Bild, sind aber keine weiteren Bilder:
  - Ein Telefon-Symbol markiert eine Ansicht, die der Agent auch in der Größe eines Telefons aufgenommen hat, und ein Sonne-und-Mond-Symbol eine, die er auch im dunklen und im hellen Design aufgenommen hat (wenn nur manche Ansichten beides haben).
  - Hat eine Antwort mehr Ansichten, als in eine Reihe passen, zeigt die Karte die erste Reihe mit **Alle anzeigen** darunter (**Weniger anzeigen** klappt sie wieder ein).
- Klicke auf ein Bild, um es zu prüfen: Auf einem breiten Bildschirm öffnet es sich neben der Unterhaltung, wie Seiten; in einem schmaleren Fenster oder auf einem Telefon über der App. Mit den Pfeilen oben gelangst du zu den anderen Ansichten der Antwort. Hat der Agent eine Notiz zur Ansicht geschrieben, steht sie oben.
- Die Computer- und Telefon-Schaltflächen wechseln zwischen den Größen, die Mond- und Sonne-Schaltflächen zwischen dem dunklen und dem hellen Design, wenn der Agent beides aufgenommen hat. **Groß anzeigen** öffnet die Bilder über der App.
- Hat der Agent für eine Ansicht ein Vorher-Bild geliefert, werden Vorher und Nachher übereinander angezeigt: Ziehe den Regler (oder drücke ← und →), um zwischen beiden zu wischen, oder wähle **Seite an Seite**.
- Wähle **Markieren**, um auf dem **Nachher**-Bild in der gewählten Größe und im gewählten Design oder auf dem Einzelbild zu zeichnen. Das **Vorher**-Bild öffnest du dafür zuerst über **Groß anzeigen**.
  - Zeichne frei oder füge Pfeile oder Rahmen hinzu. Du kannst eine Markierung rückgängig machen. Auf dem Handy zoomst du mit zwei Fingern und verschiebst damit das Bild.
  - Tippe auf eine Nummer, um ihre Notiz zu bearbeiten, oder auf **Insgesamt**, um das ganze Bild zu kommentieren. **Zur Nachricht hinzufügen** legt die markierte Kopie und deine Kommentare in den Entwurf. Prüfe ihn vor dem Senden. Das Original bleibt unverändert.
- **Sieht gut aus** und **Etwas ändern** setzen eine Zeile zur Ansicht in das Nachrichtenfeld, die du vollendest und abschickst.
- Auf einem breiten Bildschirm öffnet sich das Nachher einer Ansicht von selbst neben der Unterhaltung, sobald es da ist.
- Ein Nachher-Bild ohne Vorher-Bild wird allein angezeigt, mit „Kein Vorher-Bild zum Vergleichen“; der Agent erhält die Anweisung, beim nächsten Mal zuerst das Vorher-Bild aufzunehmen.

Du kannst auch jederzeit um einen Screenshot bitten: „Zeig mir die Einstellungsseite auf einem Telefon“ oder „im dunklen Design“ (eine Website, die dem Hell oder Dunkel deines Computers folgt, wird in dem genannten gezeigt, sonst im hellen).

Eine Seite, die ein Agent für die Unterhaltung erstellt oder in einem Projekt aufbewahrt hat (ein Mock-up, ein Bericht), wird so abgebildet, wie die App sie zeigt, im dunklen Design, sofern nicht das helle verlangt wird, damit der Agent sieht, was schlecht lesbar wäre, bevor du es siehst.

Die Bilder, die die App von einer Web-App macht, werden auf diesem Computer von einem Chromium aufgenommen ([Einstellungen → Funktionen → Browser](/settings?s=browser)); die, die ein Agent aus Dateien zeigt, werden in die App kopiert. In beiden Fällen werden sie mit ihrer Sitzung aufbewahrt, sodass sie bleiben, nachdem der Agent seine eigenen Dateien aufgeräumt hat: Sie verschwinden, wenn die Sitzung gelöscht wird, und die ältesten gehen zuerst, sobald insgesamt 500 MB überschritten sind.

## Diesen Computer im Monitor beobachten

Klicke auf **System** und dann auf **Überwachen** oder gehe zu [Überwachen](/system/monitor). Oben siehst du den Namen des Computers und wie lange er schon läuft. In breiteren Fenstern steht dort auch das Betriebssystem.

![Aktuelle Messwerte, sechs Bereiche und Diagramme für CPU, Arbeitsspeicher, Netzwerk und Datenträger unter „Überwachen“](images/files-git-monitor.webp)

Die kleinen Diagramme zeigen den Verlauf der letzten zwei Minuten. Klicke auf einen Messwert, um die Detailansicht zu öffnen.

- **CPU** zeigt die Prozessorauslastung und die durchschnittliche Last. Unter **Arbeitsspeicher** siehst du, wie viel vom gesamten RAM belegt ist.
- **GPU × n** zeigt bei NVIDIA-Grafikkarten die durchschnittliche Auslastung und den belegten Grafikspeicher.
- **Netzwerk** zeigt, wie viele Daten pro Sekunde ein- und ausgehen. Unter **Datenträger** siehst du, wie viele Daten pro Sekunde gelesen und geschrieben werden.

Mit der Leiste unter den Messwerten wechselst du zwischen sechs Bereichen. Sie bleibt beim Scrollen sichtbar.

- **Diagramme** öffnet sich zuerst. Hier siehst du die Aktivität von CPU, Arbeitsspeicher, Netzwerk und Datenträgern. Du kannst die Last jedes Kerns, die CPU-Temperatur (falls verfügbar), den belegten und verfügbaren RAM, Cache, Puffer und Swap prüfen. Klicke im Netzwerk- oder Datenträgerdiagramm auf **Details**, um mehr zu sehen.
- **Sitzungen** zeigt unter Linux und auf dem Mac, wie viele Programme zu jeder aktiven Sitzung gehören und wie viel CPU und Arbeitsspeicher sie nutzen. Sitzungen mit dem höchsten Speicherverbrauch stehen oben. Klicke auf den Namen einer Sitzung, um sie zu öffnen.
  - Klicke oben auf die Limits, um sie zu ändern. Das geht auch, wenn gerade keine Sitzung läuft ([Jede Sitzung begrenzen](/guide/app#limit-each-session)).
- **Prozesse** listet bis zu 12 Programme mit der höchsten **CPU**-Last oder dem größten Bedarf an **Arbeitsspeicher** auf. Wähle **GPU**, falls verfügbar, um nach belegtem Grafikspeicher (VRAM) zu sortieren.
  - Suche nach Prozessname, Befehl, Benutzer oder Prozess-ID (PID). Dabei werden alle diese Listen gemeinsam durchsucht und die Treffer nach der gewählten Ressource sortiert.
  - Klicke auf einen Prozessnamen, um Befehl, PID und Benutzer zu sehen. Ein weiterer Klick blendet die Details aus. Du kannst auch auf eine Zeile zeigen, um den Befehl zu sehen.
- **Netzwerk** zeigt, den Verlauf der Download- und Uploadraten sowie die aktuellen Übertragungsraten jeder Netzwerkschnittstelle.
- **Datenträger** zeigt den Verlauf der Lese- und Schreibgeschwindigkeit sowie Dateisystem, Kapazität, belegten und freien Platz jedes Datenträgers.
- **Hardware** zeigt das Prozessormodell, die Anzahl der Threads, Betriebssystem, Kernel und, falls verfügbar, Grafikspeicher.
  - Unter **Sensoren** siehst du die Temperaturen, auch die der GPUs. Werte ab 85 °C erscheinen rot.
  - Für jede **GPU** siehst du die Auslastung im Diagramm, den Speicherverbrauch und die Leistungsaufnahme mit den jeweiligen Limits sowie Temperatur, Lüfterdrehzahl, Leistungszustand und Taktfrequenz.

Unter **Diagramme** und **Sitzungen** siehst du auch laufende **Notebook-Kernel** mit Umgebung, Status und Speicherverbrauch. Klicke auf den Namen eines Notebooks, um es zu öffnen. In der Desktop-App findest du es mit **Im Finder anzeigen**, **Im Datei-Explorer anzeigen** oder **Im Ordner anzeigen**. Mit **Herunterfahren** beendest du einen Kernel.

Die Diagramme werden bei geöffneter Seite alle 2 Sekunden aktualisiert und zeigen bis zu 10 Minuten Verlauf.

## Einen Agent fragen

- „Vergleiche die beiden angehängten Dateien und liste die Unterschiede auf. Lass beide Dateien unverändert.“
- „Füge in der Datei, die ich geöffnet habe, über jeder Funktion einen Kommentar hinzu, der beschreibt, was sie macht.“
- „Teile meinen Ordner ~/Documents/Thesis eine Woche lang mit allen, die den Link haben, nur zum Ansehen.“
- „Wer hat Zugriff auf die Datei notes.md, die ich geöffnet habe?“
- „Kopiere die PDFs aus ~/Downloads von dieser Woche in mein Projekt Steuern 2026.“
- „Verschiebe die Lese-Übersicht meines Projekts Thesis in dessen Notizen-Ordner.“
- „Wie lese ich ein PDF Seite für Seite?“
- „Fülle ~/Downloads/rental-application.pdf mit meinen Angaben aus und frag mich nach allem, was du nicht weißt.“
- „Fasse meine Markierungen und Notizen in ~/Papers/sparse-retrieval.pdf zusammen, mit der PDF-Seitenzahl für jeden Punkt.“
- „Welche meiner Notizen zum geöffneten Paper widersprechen dem, was im Paper steht?“
- „Behalte meine Notizen zu ~/Papers/attention.pdf in meinem Projekt Thesis.“
- „Markiere in ~/Papers/sparse-retrieval.pdf jeden Satz, der ein Ergebnis nennt, grün und füge eine Notiz hinzu, aus welchem Experiment es stammt.“
- „Füge die PDFs in ~/Documents/Scans zu einer Datei zusammen, das Deckblatt zuerst, und drehe die quer liegenden Seiten aufrecht.“
- „Welche Dateien in ~/code/shop erwähnen den Checkout, und was macht jede damit?“
- „Füge ~/Documents/people.csv eine Spalte mit dem Anteil jeder Person an der Gesamtsumme hinzu.“
- „Wie viele Bestellungen in ~/data/orders.parquet haben keinen Rabatt, und was haben sie gemeinsam?“
- „Sieh dir ~/data/events.jsonl an und sag mir, warum die Fehler am Freitag zugenommen haben.“
- „Erstelle in ~/code/ml ein Notebook, das einen kleinen Bildklassifikator trainiert, führe es aus und richte eine Umgebung ein, in der ich es ausführen kann.“
- „Öffne einen Pull-Request für den Branch dieser Sitzung, mit einem Titel und einer Beschreibung, die aus den Commits entstehen.“
- „Verknüpfe https://github.com/acme/site/pull/42 mit dieser Sitzung.“
- „Sind die Prüfungen für den Pull-Request dieser Sitzung schon durchgelaufen?“
- „Schreibe eine Leseanleitung für das, was dieser Branch ändert.“
- „Löse die Merge-Konflikte in ~/code/shop-api: Behalte, was jede Seite beabsichtigt hat, und sag mir dann, was du gewählt hast.“
- „Wie prüfe ich jede Änderung in ~/code/shop-api und lasse die Testdateien beim nächsten Commit weg?“
- „Die Suche wurde nach v2.3 in ~/code/shop-api langsam: Finde den Commit, der sie langsam gemacht hat.“
- „Welche Entwicklungsserver laufen gerade auf diesem Computer?“
- „Mach den Button auf der Checkout-Seite größer und zeig mir vorher und nachher auf einem Smartphone, im dunklen Design.“
- „Führe die Playwright-Tests aus, die von jeder Seite Screenshots machen, und zeige sie mir dann unter einer Überschrift für jeden Teil der App, mit den Smartphone-Bildern neben denen vom Computer.“
- „Wie sehe ich, welche Sitzung den meisten Arbeitsspeicher belegt? Wie finde ich unter ‚Überwachen‘ einen Prozess anhand seiner PID?“
- “Wie zeichne ich auf diesem Screenshot und sende dir die Änderungen?”

Die Spalten in Browser und Dateien öffnen sich ohne Einschieben, während die App verborgen ist, damit sie beim Zurückkehren bereit sind. Deine Bewegungseinstellung gilt weiterhin, wenn die App im Vordergrund ist.

- Warum öffnet sich die Fragen-Spalte ohne Animation, wenn ich zur App zurückkehre?
