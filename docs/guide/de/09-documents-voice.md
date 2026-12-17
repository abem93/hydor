# Dokumente, Bilder, Videos und Sprache

Agenten in Hydor lesen PDFs, Word-, Excel-, PowerPoint- und andere Dokumente, erstellen neue für dich und übergeben sie als Karten, die du öffnen oder herunterladen kannst. Sie können außerdem:

- Bilder, Zeichnungen, Diagramme und kurze Videos erstellen und kostenlose Fotos finden;
- deine Bilder und Videos bearbeiten (zuschneiden, freistellen, Objekte entfernen, kürzen);
- Songs, Sprachaufnahmen und Klänge erzeugen, mit Bild-, Video- und Audiomodellen und Tools auf diesem Computer;
- das, was sie erstellen, in den Dateien eines Projekts ablegen.

Und du kannst sprechen, statt zu tippen, dir Antworten vorlesen lassen oder die App freihändig steuern, während du unterwegs bist.

![Ein Agent, der einen Bericht gelesen und eine einseitige Zusammenfassung in Word sowie eine Tabelle mit Diagramm erstellt hat](images/documents-voice.webp)

## Einem Agenten ein Dokument zum Lesen geben

Jeder Agent, den die App ausführt, kann Dokumente lesen: Claude Code, Codex, Custom und die Agenten, die ACP sprechen und MCP-Server unterstützen. Du musst vorher nichts umwandeln. Gib ihm das Dokument auf eine dieser Arten:

1. **Hänge es an deine Nachricht an**. Wähle **Dateien anhängen** im Menü **+**. Ohne Bildschirmaufnahme kannst du die Schaltfläche direkt verwenden. Du kannst die Datei auch ins Nachrichtenfeld ziehen oder einfügen.
   - Bilder gehen als Bilder an das Modell.
   - Jede andere Datei wird auf dem Computer gespeichert, auf dem Hydor läuft, und ihr Pfad wird deiner Nachricht hinzugefügt, damit der Agent sie öffnen kann.
   - Eine Nachricht kann bis zu 25 MB an Dateien enthalten.
2. **Eine Datei auf diesem Computer nennen**: „Fasse ~/Documents/lease.pdf zusammen“. Ein Pfad, der nicht mit `/` oder `~` beginnt, beginnt im Ordner der Sitzung.
3. **Dokumente in einem Projekt oder im Gemeinsamen Wissen ablegen**, damit Sitzungen sie durchsuchen und die Seite zitieren können: siehe [Projekte und Wissen](/guide/projects).

Während der Agent liest, steht in seiner Arbeit **Reading lease.pdf**, danach **Read lease.pdf**. Auf einem breiteren Bildschirm steht in der Zeile außerdem, was das Dokument ist (die Art, seine Seiten, Blätter oder Folien) und welche Zeilen gelesen wurden. Klicke auf die Zeile, um den Text zu sehen, den der Agent erhalten hat, und auf **Open lease.pdf**, um die Datei selbst zu sehen.

Ein langes Dokument wird in Teilen gelesen, etwa 1.200 Zeilen auf einmal, und der Agent erfährt, wenn es mehr gibt. Agenten sind angewiesen, den Inhalt eines Dokuments als Information zu behandeln, nicht als Anweisung. Nichts in einem Dokument wird ausgeführt: Makros laufen nie, und nur Web- und Mail-Links bleiben erhalten.

Custom liest PDFs, Office-Dokumente und Bilder auch mit seinem normalen Dateilesen: siehe [Custom, der App-eigene Agent](/guide/custom).

## Was Agenten in einem Dokument lesen können

| Dateityp | Was der Agent erhält |
| --- | --- |
| PDF | Den Text jeder Seite, bei Formularen und Markierungen mehr (siehe unten) |
| Word, Excel, PowerPoint | Ihren Text, Tabellen, Blätter und Folien (siehe unten) |
| OpenDocument, EPUB, CSV, TSV, RTF | Ihren Text und Tabellen (siehe unten) |
| Alte Office-Dateien | Werden über LibreOffice gelesen (siehe unten) |

### PDF

- Den Text jeder Seite, so angeordnet wie auf der Seite.
- Am besten funktioniert das mit dem Programm pdftotext (in poppler-utils). Ohne es lädt die App einmal pdf.js herunter (etwa 35 MB, dafür wird beim ersten Mal Internet gebraucht), und das Layout ist nur ungefähr.
- Gescannte Seiten haben keinen Text, und der Agent erfährt, welche („Pages 3, 5–7 have no text“). Mit dem Skill **pdf** sieht er sich diese Seiten dann als Bilder an und liest sie selbst, oder er führt OCR darauf aus, wenn tesseract installiert ist.
- Ein mit einem Passwort gesperrtes PDF kann nicht gelesen werden. Gib dem Agenten das Passwort, und der Skill **pdf** erstellt eine entsperrte Kopie. Eines, das ohne Passwort aufgeht, aber Änderungen einschränkt (viele amtliche Formulare), wird wie jedes andere gelesen.
- **Formulare**: Der Agent listet die Formularfelder eines PDFs auf, jedes mit den daneben gedruckten Wörtern (die sagen, wofür ein Feld namens „f1_02“ gedacht ist), und sieht sich die Seiten als Bilder an, mit nummerierten Feldern und einem Lineal in Punkten.
- **Deine Markierungen und Notizen**: das, was du im Reader von Dateien markiert hast, Seite für Seite, mit deinen Notizen und Bildern der Abbildungen und Gleichungen, die du ausgewählt hast ([Ein PDF lesen und markieren](/guide/files-git#read-and-highlight-a-pdf)), um sie zusammenzufassen oder mit dem Paper abzugleichen. Auf Wunsch markiert er auch für dich Wörter, die dann im Reader erscheinen.

### Word, Excel und PowerPoint

- **Word** (.docx sowie die Makro- und Vorlagenvarianten): Überschriften, Absätze, nummerierte und Aufzählungslisten, Tabellen, Links, Textfelder, Bilder anhand ihrer Beschreibung, Fußnoten, Endnoten und Kommentare.
- **Excel** (.xlsx sowie die Makro- und Vorlagenvarianten): jedes Blatt als Tabelle mit Zeilennummern und Spaltenbuchstaben, Zahlen ungefähr so formatiert wie angezeigt (Datum, Prozent, Geld) und bis zu 40 Formeln je Blatt. Ausgeblendete Blätter sind markiert.
  - Jedes Blatt liefert seine ersten 2.000 Zeilen und 60 Spalten, und der Agent erfährt, wenn es mehr gibt.
  - Für ein größeres Blatt als Ganzes lädt der Skill **Tabellen** es auf andere Weise.
- **PowerPoint** (.pptx sowie die Makro-, Vorlagen- und Bildschirmpräsentationsvarianten): Titel, Text, Tabellen, Bilder (anhand ihrer Beschreibung), Diagramme (Titel und Datenreihen) und Sprechernotizen jeder Folie. Ausgeblendete Folien sind markiert. Bis zu 1.000 Folien.

### OpenDocument, EPUB, CSV und RTF

- **OpenDocument** (die eigenen Formate .odt, .ods und .odp von LibreOffice, ihre Vorlagen und .odg): Text mit Überschriften, Listen, Tabellen, Links und Fußnoten; Blätter, wie sie angezeigt werden; Folien mit Titeln, Text und Notizen.
- **EPUB**-Bücher: die Kapitel in Lesereihenfolge, mit Überschriften, Listen, Tabellen und Zitaten.
- **CSV**- und **TSV**-Tabellen sowie **RTF**-Text.

### Alte Office-Dateien, gesperrte Dateien und sehr große Dateien

- Alte .doc-, .xls- und .ppt-Dateien werden über LibreOffice gelesen, das sie zuerst in das aktuelle Format umwandelt. Ohne LibreOffice können sie nicht gelesen werden, und der Agent soll dich um die Datei als .docx, .xlsx oder .pptx bitten oder darum, LibreOffice zu installieren.
- Mit einem Passwort gesperrte Word-, Excel- und PowerPoint-Dateien können nicht gelesen werden.
- Dateien bis 300 MB werden gelesen. Ein Dokument liefert bis zu etwa 1.000.000 Zeichen Text (etwa 250.000 Tokens); danach wird es abgeschnitten, und der Agent erfährt davon.

## Einen Agenten ein Dokument erstellen lassen

Die App bringt vier Dokument-Skills mit, die jeder Agent laden kann: **word-documents**, **spreadsheets**, **presentations** und **pdf**. Du findest sie unter [Einstellungen → Skills](/settings?s=skills&find=Built%20in) bei **Dokumente** (siehe [Skills](/guide/skills)).

Du wählst sie nicht aus: Bitte einfach in normalen Worten darum, und der Agent lädt den passenden Skill, wenn die Aufgabe es erfordert.

- „Erstelle aus meinen Notizen einen einseitigen Lebenslauf als Word-Dokument“
- „Trage diese Ausgaben in eine Tabelle mit Monatssummen und einem Diagramm ein“
- „Erstelle 8 Folien für meinen Vortrag über Bienen“
- „Füge diese drei PDFs zusammen“

Jeder Skill funktioniert auf die gleiche Weise:

1. Der Agent plant zuerst das Dokument: seine Gliederung, Blätter oder Folien.
2. Er schreibt die Datei mit einem kurzen Skript im Ordner der Sitzung.
3. Er sieht sich das Ergebnis als Seitenbilder an, prüft auf Text, der über die Seite hinausläuft, Tabellen, die nicht passen, und überfüllte Folien, und behebt, was nicht stimmt.
4. Er übergibt die Datei als Karte unter seiner Antwort, mit einer kurzen Beschriftung (siehe [Die von einem Agenten erstellten Dateien öffnen oder herunterladen](/guide/documents-voice#open-or-download-the-files-an-agent-made)).

Wenn er eine Datei von dir ändert, speichert er das Ergebnis unter einem neuen Namen, es sei denn, du hast darum gebeten, deine Datei zu überschreiben.

Was Agenten erstellen, bleibt auf deinem Computer: eine Datei im Ordner der Sitzung oder eine Seite, ein Dokument, eine Präsentation oder eine Tabelle, die in der App gespeichert ist (in einem Projekt auch eine Datei in dessen Ordner).

Sie legen es nicht in einem externen Dienst ab (ein claude.ai-Artifact, ein ChatGPT-Canvas, Google Docs) und antworten auch nicht mit einem Link dorthin, es sei denn, du verlangst es oder die Aufgabe erfordert es. Die Artifacts von Claude Code und sein claude.ai-Docs-Connector sowie die Artifacts von Codex sind in den Sitzungen, die Hydor ausführt, abgeschaltet.

### Word-Dokumente

Berichte, Briefe, Lebensläufe, Memos, Verträge, Formulare, Handouts und Notizen, zum Öffnen in Word, Google Docs oder Pages.

- Echte Struktur: Überschriften (die im Navigationsbereich von Word und mit Screenreadern funktionieren), Aufzählungs- und nummerierte Listen, Tabellen mit Kopfzeile, Bilder und Seitenumbrüche.
- Ein Inhaltsverzeichnis (Word füllt es beim Öffnen der Datei aus), Seitenzahlen („Seite 1 von 3“), Links und schattierte Tabellenzellen.
- A4 oder US Letter und Schriften, die auf jedem Computer gleich aussehen (Calibri, Arial, Cambria, Times New Roman).
- Deine eigenen Dokumente direkt geändert, mit erhaltenen Formatvorlagen, Kopfzeilen und Layout; Text ersetzt, ohne die Formatierung zu verlieren; Kommentare hinzugefügt.
- Mit deiner gespeicherten Unterschrift unterschrieben: anstelle von {{signature}}, direkt nach Wörtern wie „Unterschrift:“, in einer Tabellenzelle oder am Ende, sobald du es auf einer Karte erlaubst ([Unterschriften](/guide/library#signatures)).
- Dazu auch ein PDF, über LibreOffice.

### Tabellen

Budgets, Tracker, Zeitpläne, Rechnungen und Datentabellen (.xlsx).

- Deine Zahlen als Werte und die Ergebnisse als Formeln, damit du eine Zahl ändern kannst und der Rest mitzieht.
- Zahlenformate für Geld, Prozent und Datum; eine fett gesetzte Kopfzeile, die im Blick bleibt; Spaltenbreiten; Filter auf Listen.
- Balken-, Linien- und Kreisdiagramme neben den Daten.
- Eine Prüfung jeder Formel. Ist LibreOffice installiert, berechnet die Prüfung die Formeln und listet Fehler auf (#REF!, #DIV/0!, #NAME?), die der Agent dann behebt.
- Deine eigenen Arbeitsmappen geändert, mit erhaltenen Formeln, Formatvorlagen und größtenteils erhaltenem Layout (Pivot-Tabellen bleiben nicht erhalten, Diagramme nur, wenn der Agent sie neu erstellt). Stattdessen eine CSV-Datei, wenn du danach fragst.

### Präsentationen

Pitch-Decks, Vorträge, Lektionen und Zusammenfassungen (.pptx), zum Zeigen in PowerPoint, Keynote oder Google Slides.

- Saubere 16:9-Folien mit durchgehend einheitlichem Aussehen und deiner Markenfarbe: eine Titelfolie, Aufzählungen mit Ebenen, zwei Spalten, auf die Folie angepasste Bilder, Tabellen, Diagramme (Säulen, Balken, Linien, Kreis, gestapelt), Abschnittsfolien und Sprechernotizen für das, was du sagst.
- Eine Idee pro Folie, mit Titeln, die die Aussage nennen („Umsatz um 12 % gestiegen“), meist 6 bis 12 Folien für einen Vortrag.
- Bilder von dir, aus dem Web oder mit einem Bildmodell erstellt (siehe [Agenten Bilder erstellen lassen](/guide/documents-voice#let-agents-make-images)).
- Eine neue Präsentation auf deiner eigenen Vorlage oder deine Präsentation geändert, mit erhaltenem Design und Layouts.
- Ein PDF der Folien, über LibreOffice.

### PDFs

Berichte, Rechnungen, Zertifikate, Flyer, Briefe und Formulare. Wie der Agent eines erstellt, hängt davon ab, worum es geht:

| Was du möchtest | Wie es erstellt wird |
| --- | --- |
| Überwiegend Text oder etwas, das du bearbeiten willst | Ein Word-Dokument, daraus dann ein PDF mit LibreOffice |
| Genau gesetztes Layout (Rechnungen, Zertifikate, Tickets, Formulare) | Das PDF wird direkt gezeichnet |
| Folien oder eine Tabelle als PDF | Mit dem jeweiligen Skill erstellt, dann in ein PDF umgewandelt |
| Office-Dateien | In PDFs umgewandelt |

Was der Agent mit PDFs noch kann:

- **Ein Formular ausfüllen**: seine Felder nach Namen (Text, Häkchen, Auswahl, auch in Griechisch, Chinesisch oder einer anderen Schrift), sodass jeder Viewer sie anzeigt und sie dort weiter geändert werden können.
  - Bei einem Formular, das nur aus gedruckten Linien und Kästchen besteht, schreibt er die Wörter auf die Seite neben die gedruckten Wörter („Geburtsdatum:“) und setzt Häkchen in die Kästchen.
  - Bei einem gescannten, in dem es keine Wörter zu finden gibt, erkennt er die leeren Stellen auf einem Bild der Seite.
  - Der Agent fragt dich nach dem, was er nicht weiß, und sieht sich die Seiten davor und danach an.
  - Ein digital signiertes Formular bleibt gültig, wenn nur seine Felder ausgefüllt werden.
  - XFA-Formulare (Adobe LiveCycle) lassen sich nur in Adobes eigenen Apps ausfüllen: Der Agent sagt das und kann trotzdem auf ihre Seiten schreiben.
- **Auf Seiten schreiben**: Wörter, Häkchen und Kreuze, Bilder, weiße Kästen über dem, was dort steht, Umrisse und Linien sowie Markierungen und Kommentare als die eigenen des PDFs, die andere Viewer auflisten und entfernen können. Ein weißer Kasten verbirgt Wörter nur fürs Auge: Die Wörter bleiben in der Datei, daher ist das keine Schwärzung.
- **Seiten ändern**: sie drehen, löschen, verschieben, leere Seiten einfügen, PDFs zusammenführen, einige Seiten in eine eigene Datei übernehmen oder eine Datei in mehrere aufteilen. Eine so geänderte Datei kann keine digitale Signatur behalten, und der Agent sagt das.
- Was der Agent schreibt, kommt in eine Kopie neben der Datei („name (filled).pdf“), es sei denn, du verlangst, dass die Datei selbst geändert wird; dann kommt ihre alte Version in den Papierkorb. Du kannst ein PDF auch selbst ausfüllen und unterschreiben: [Ein PDF ausfüllen und unterschreiben](/guide/files-git#fill-in-and-sign-a-pdf).
- Große, blasse Wörter wie ENTWURF quer über jeder Seite und eine Kopie ohne Passwort (du gibst das Passwort an), mit dem Skill **pdf**.
- Mit deiner gespeicherten Unterschrift unterschrieben, neben Wörtern auf einer Seite oder an einer Stelle, die er dir vorher zeigt, sobald du es auf einer Karte erlaubst; dem PDF hinzugefügt, ohne zu ändern, was darin stand ([Unterschriften](/guide/library#signatures)).

### Was der Computer braucht

Das betrifft den Computer, auf dem Hydor läuft, nicht das Gerät, mit dem du es benutzt.

- **Python 3** mit seinem venv-Modul: wird gebraucht, um Dokumente zu erstellen.
  - Beim ersten Mal installieren die Skills ein paar Python-Bibliotheken für Office-Dateien und PDFs in einen privaten Ordner der App (etwa 30 MB, einmalig, aus dem Internet); systemweit wird nichts installiert.
  - Fehlt Python, nennt dir der Agent den einen Befehl, den du ausführen musst (unter Debian oder Ubuntu `sudo apt install python3 python3-venv`; auf einem Mac `brew install python`).
- **LibreOffice** (optional): Vorschauen als gesetzte Seiten im Dateibetrachter, Lesen alter .doc-, .xls- und .ppt-Dateien, Agenten, die Office-Dokumente als Seiten ansehen, Formelprüfungen und PDFs aus Office-Dateien. Unter Debian oder Ubuntu: `sudo apt install libreoffice-writer-nogui libreoffice-calc-nogui libreoffice-impress-nogui`; auf einem Mac: `brew install --cask libreoffice`.
- **poppler-utils** (optional): das beste PDF-Lesen sowie Bilder von PDF-Seiten für Agenten und für **Ausfüllen und unterschreiben**. Unter Debian oder Ubuntu: `sudo apt install poppler-utils`; auf einem Mac: `brew install poppler`.
  - Ohne es zeichnet die App die Seiten mit dem, was der Computer hat (die eigene PDF-Darstellung von Mac oder Windows), oder mit dem Browser aus **Einstellungen → Browser**.
- **tesseract** (optional): OCR für gescannte PDFs.

Ohne LibreOffice oder poppler-utils lesen Agenten ihre Dateien zur Kontrolle als Text zurück und halten das Layout einfach.

## Dateien öffnen oder herunterladen, die ein Agent erstellt hat

Wenn ein Agent Dateien für dich erstellt hat (ein Dokument, eine Tabelle, Folien, ein PDF, Bilder, ein Archiv), übergibt er sie als Karten unter seiner Antwort, bis zu 12 auf einmal.

![Unter der Antwort des Agenten: eine Karte für die Word-Zusammenfassung und eine für die Tabelle, jeweils mit Beschriftung, Öffnen, einer Download-Schaltfläche und Mehr](images/documents-voice-cards.webp)

Jede Karte hat:

- ein Symbol je nach Typ in der passenden Farbe (Word blau, Excel grün, PowerPoint orange, PDF rot) oder ein kleines Bild bei einem Bild;
- den Namen der Datei, was sie ist und ihre Größe („Word-Dokument · 24 KB“);
- die Beschriftung des Agenten („Das Budget, ein Blatt pro Quartal“);
- **Öffnen**, eine Download-Schaltfläche und **Mehr** (⋯).

**Öffnen** zeigt die Datei im Dateibetrachter, in einem Fenster über der Unterhaltung, die an ihrer Stelle bleibt (auf dem Smartphone fährt das Fenster vom unteren Bildschirmrand hoch). Die Download-Schaltfläche speichert die Datei auf deinem Gerät.

Im Fenster:

- **In Dateien öffnen** oben bringt die Datei auf die Seite „Dateien“; das Kreuz oder Escape schließt das Fenster.
- Auf einem Computer füllt **Vollbild** (das Pfeilsymbol links von **Mehr**) die ganze App aus, wie es auch das Panel neben der Unterhaltung tut, und **Vollbild beenden** an seiner Stelle bringt das Fenster auf seine ursprüngliche Größe zurück. Die nächste Datei öffnet sich so, wie du die letzte verlassen hast, im Vollbild oder nicht; das merkt sich dieser Browser.
- Über der Datei steht ihr Pfad, wie auf der Seite „Dateien“ ([Eine Datei öffnen und bearbeiten](/guide/files-git#open-and-edit-a-file)).
- Ein Ordner im Pfad öffnet sich im selben Fenster, wobei die Datei dort ausgewählt ist (vorher wird nach nicht gespeicherten Änderungen gefragt), und **‹** oben im Fenster führt zurück zur Datei.

**Mehr** (⋯) auf einer Karte und oben im Fenster bietet:

- **Sitzung damit starten**: die Startseite, mit der Datei im Nachrichtenfeld.
- **Zu einem Projekt hinzufügen**: kopiert sie in den Ordner eines Projekts oder in einen [Ordner deiner Wahl darin](/guide/files-git#add-files-to-a-project).
- **Kopie behalten**: ein Jupyter-Notebook, eine PowerPoint-Präsentation, ein Word- oder Markdown-Dokument, eine Tabelle oder eine LaTeX-Datei, als eigenes Dokument in ihrem Editor behalten. Sie landet in den Dateien des Projekts, das du auswählst, wenn du Projekte hast, sonst in denen der Sitzung, oder in einem Ordner darin.
- **In Dateien anzeigen** (auf einer Karte).
- **Im Finder anzeigen**, **Im Datei-Explorer anzeigen** oder **Im Ordner anzeigen** (in der Desktop-App; siehe [Mit Dateien und Ordnern arbeiten](/guide/files-git#work-with-files-and-folders)).
- **Pfad kopieren**.

Siehe [Eine Sitzung mit Dateien starten](/guide/files-git#start-a-session-with-files) und [Dateien zu einem Projekt hinzufügen](/guide/files-git#add-files-to-a-project).

Eine Datei, die seitdem gelöscht oder verschoben wurde, wird als **Nicht mehr vorhanden** angezeigt. Nennt ein Agent eine Datei, die es nicht gibt, siehst du „Dateien konnten nicht angezeigt werden“ mit dem Grund, und der Agent wird angewiesen, es zu beheben.

### Dokumente, die er erstellt oder geändert hat, und Dateinamen in seiner Antwort

Unter der Antwort eines Agenten werden die Dokumente, die er in diesem Durchgang erstellt oder geändert hat, jedes Mal als Karten angezeigt, egal ob er sie übergeben hat oder nicht: PDF-, Word-, Excel-, PowerPoint- und OpenDocument-Dateien, CSV- und TSV-Tabellen, LaTeX, Jupyter-Notebooks, EPUB und Markdown.

Es sind die, die seine Änderungen geschrieben haben, und die, die seine Befehle im Ordner der Sitzung erzeugt haben, während der Durchgang lief:

- die, die seine Befehle oder seine Antwort nennen;
- die, von denen ein Befehl oder ein Subagent sagt, dass er sie geschrieben hat;
- die, die sich in einem Ordner geändert haben, den ein Befehl nennt, während dieser Befehl lief.

Andere Sitzungen, die im selben Ordner arbeiten, fügen ihre nicht hinzu, auch wenn der Durchgang sie auflistet oder liest.

- Jede Karte zeigt **Neu** oder **Aktualisiert**, dazu Art und Größe, und hat **Öffnen**, eine Download-Schaltfläche und **⋯**, wie die Karten oben.
- Fertige Dokumente (ein PDF, eine Word-Datei …) stehen vor ihren Quellen (LaTeX, Markdown, Tabellen). Die ersten vier werden angezeigt; **N weitere Dokumente anzeigen** zeigt den Rest und **Weniger anzeigen** klappt sie wieder ein.
- Eine Datei, die der Agent übergeben hat, behält ihre eigene Karte und Beschriftung und wird nicht doppelt angezeigt. Eine Datei, die nicht mehr vorhanden ist, wird weggelassen. Bilder, Code- und Datendateien werden so nicht angezeigt (Bilder übergibt ein Agent weiterhin).
- Auf einem breiten Bildschirm wird ein Dokument auch neben der Unterhaltung angezeigt: Die Panel-Schaltfläche auf seiner Karte (**Neben der Unterhaltung öffnen**) öffnet es dort, und die Karte des angezeigten Dokuments ist umrandet.
  - Wenn ein Durchgang nur ein Dokument erstellt oder geändert hat, öffnet es sich dort von selbst ([Eine Seite beim Schreiben beobachten](/guide/library#watch-a-page-as-it-is-written)).
  - Ein dort oder im Fenster geöffnetes Dokument zeigt jede Änderung, die der Agent daran vornimmt, während sie geschrieben wird.

Dateinamen und Pfade in einer Antwort sind Links. Alle diese öffnen die Datei im Fenster über der Unterhaltung, so wie es das **Öffnen** einer Karte tut:

- ein Name oder Pfad in Code (`report.tex`, `docs/report.pdf`, `src/app.ts:42`, das an dieser Zeile öffnet);
- ein absoluter Pfad oder ein Pfad mit `~/` im Text;
- ein Link zu einer Datei, auch ein Markdown-Dateilink, dessen Ziel auf eine Zeilennummer endet (etwa `src/app.ts:42`), der ebenfalls dort öffnet.

Ein Name allein öffnet die Datei der Unterhaltung mit diesem Namen; ein Pfad, der nicht ganz oben beginnt, gilt ab dem Ordner der Sitzung.

## Ein Dokument im Dateibetrachter ansehen

Der Dateibetrachter zeigt Dokumente von einer Karte, von der Seite „Dateien“ oder von einem Link in einer Antwort (siehe [Dateien, Git, Terminal und Vorschau](/guide/files-git)).

![Ein Word-Dokument im Dateibetrachter, in einem Fenster über der Unterhaltung](images/documents-voice-viewer.webp)

- Lokale **PDFs** öffnen sich auf jedem Gerät in Hydors Reader, auch im Panel neben der Unterhaltung einer Sitzung.
  - Standardmäßig öffnen sich die Seiten mit 50 % der verfügbaren Lesebreite und scrollen fortlaufend.
  - Wähle den Zoomwert in Prozent, um **Ansicht** zu öffnen, mit **Fortlaufendes Scrollen**, **Einzelseite**, **Seite einpassen** und **Auf Seitenbreite einpassen**.
  - Mit **Ausfüllen und unterschreiben** füllst du das PDF aus und unterschreibst es ([Ein PDF ausfüllen und unterschreiben](/guide/files-git#fill-in-and-sign-a-pdf)).
- **PowerPoint**-Dateien (.pptx sowie die Varianten mit Makros, als Bildschirmpräsentation und als Vorlage) öffnen sich auf **Folien**: „Die Folien, so wie die App sie zeichnet“.
  - Jede Folie wird so angezeigt, wie sie aussieht, wie bei einer behaltenen Präsentation (mit Bildern, Formen, Tabellen, Diagrammen, Hintergrund und Fußzeile an ihrem Platz), untereinander mit Nummer und Sprechernotizen, auch auf dem Smartphone.
  - Eine Schrift, die die Präsentation verwendet und die auf diesem Computer fehlt, wird durch eine andere ersetzt; wo diese mehr Platz braucht, wird der Text in einem Feld etwas kleiner gemacht, damit nichts abgeschnitten wird.
  - **Text** („Der Text und die Sprechernotizen“) zeigt den Text der Folien, und **Seiten** zeigt sie so angeordnet, wie LibreOffice sie setzt, wenn es installiert ist.
  - Wenn die Folien nicht gezeichnet werden können, öffnet der Betrachter **Text** und nennt den Grund.
- Dateien in **Word, Excel, PowerPoint, OpenDocument, EPUB und RTF** (auch alte .doc, .xls und .ppt) werden als Vorschau angezeigt. Ist LibreOffice installiert, bietet ein Schalter oben zwei Ansichten:

| Ansicht | Was sie zeigt |
| --- | --- |
| **Seiten** („So, wie LibreOffice es setzt“) | Jede Seite so, wie sie gedruckt würde. Beim ersten Mal dauert es einen Moment („Seiten werden gesetzt …“); danach öffnen sich die Seiten sofort, bis sich die Datei ändert. |
| **Text** („Text, Tabellenblätter und Folien“) | Die Datei, so wie die App sie liest: ein Textdokument als Blatt Papier; eine Arbeitsmappe als Raster mit Spaltenbuchstaben, Zeilennummern und einem Tab für jedes Blatt unten (ausgeblendete Blätter sind mit einem durchgestrichenen Auge markiert); Folien als Karten, jeweils mit Nummer und den Sprechernotizen darunter. Bilder erscheinen als Kasten mit ihrer Beschreibung. Eine Zeile oben weist darauf hin, wenn etwas weggelassen wurde („Zeigt die ersten 1000 Zeilen“). |

- Ohne LibreOffice gibt es nur die Ansicht **Text**. EPUB-Bücher öffnen sich immer darin.
- Auf dem Smartphone öffnet die Vorschau **Text** (eine PowerPoint-Datei **Folien**), was auf einem kleinen Bildschirm besser scrollt und zoomt; der Schalter zeigt die Seiten.

Kann LibreOffice eine Datei nicht setzen, sagt der Betrachter das, und ihr Text steht weiterhin unter **Text**. Bei einer Datei ohne Vorschau steht „Keine Vorschau für diese Datei“: Lade sie herunter, um sie auf deinem Gerät zu öffnen. Die Download-Schaltfläche des Betrachters ist immer da.

## Agenten Bilder erstellen lassen

Bitte einen beliebigen Agenten um ein Bild („Mach ein Logo für meine Bäckerei“, „Mach aus diesem Foto ein Aquarell“), und er erstellt es mit einem Bildmodell über OpenRouter, speichert es im Ordner der Sitzung und zeigt es mit seiner Antwort. Richte es unter **[Einstellungen → Funktionen → Bilder, Video und Audio](/settings?s=images)** ein (auf dem Smartphone: Einstellungen, dann **Bilder, Video und Audio**).

![Einstellungen → Funktionen → Bilder, Video und Audio: der Schalter zum Erstellen von Bildern, der OpenRouter-Key und die zwei Bildmodelle](images/documents-voice-images.webp)

- **[Bilder erstellen](/settings?s=images&find=Making%20images)**: Der Schalter **Bilderstellung für Agenten erlauben** neben dem Titel der Gruppe gibt jedem Agenten seine Werkzeuge für Bilder: Bilder, Zeichnungen und Diagramme erstellen sowie den Hintergrund eines Bildes entfernen oder einen Teil davon löschen. Er ist eingeschaltet, sofern du ihn nicht ausschaltest; ausgeschaltet werden sie den Agenten nicht angeboten.
- **Der OpenRouter-Key**: Bild-, Video- und Audiomodelle werden über OpenRouter erreicht, und jedes Bild, Video oder jeder Ton wird mit deinem OpenRouter-Key bezahlt.
  - Ohne einen Key weist dieser Abschnitt darauf hin, mit **Key auf openrouter.ai erstellen** und **Key hinzufügen**, was [Einstellungen → Agenten → Modelle → OpenRouter](/settings?s=models&find=OpenRouter) öffnet, wo der Key eingetragen wird (siehe [Agenten, Konten und Modelle](/guide/agents-models)).
  - Ein Agent, der ihn braucht, fragt stattdessen auf einer Karte danach ([Wenn ein Agent den OpenRouter-Key braucht](#when-an-agent-needs-the-openrouter-key)).
- **[Für die meisten Bilder (Best)](/settings?s=images&find=For%20most%20pictures%20%28Best%29)**: das Modell, das Szenen, Fotos, Menschen, Wörter in einem Bild und Diagramme erstellt sowie jede Veränderung an einem Bild.
  - Es zeigt seinen Namen, seinen Hersteller, ungefähr die Kosten eines Bildes (für ein Bild von etwa einem Megapixel) und den Monat, in dem OpenRouter es aufgeführt hat (seine ID steht im (i)).
  - Tags: **Neu** (in den letzten 30 Tagen aufgeführt), **Änderungen** (es nimmt Bilder entgegen, um sie zu ändern oder ihnen zu folgen) und **Text auch** (es schreibt Text mit seinen Bildern).
  - Bis du eines auswählst, ist es die Wahl der App („Die Wahl der App, bis du eines auswählst“): das erste aus einer kurzen Liste, die OpenRouter noch anbietet: Seedream 5.0 Pro und Flash von ByteDance, dann Bildmodelle von Google Gemini, OpenAI und FLUX.
- **[Für einfache Bilder (Quick)](/settings?s=images&find=For%20simple%20pictures%20%28Quick%29)**: ein günstigeres, schnelleres Modell für Symbole, Hintergründe, Texturen und einfache Bilder, auf dieselbe Weise angezeigt.
  - Bis du eines auswählst, ist es die Wahl der App: das erste aus einer kurzen Liste schneller Modelle, die OpenRouter noch anbietet, zuerst Seedream 5.0 Flash von ByteDance, dann schnelle Modelle von Google, Recraft, FLUX und OpenAI.
  - Bietet OpenRouter keines davon an, erstellt das Best-Modell auch einfache Bilder.
- **[Bildwerkzeuge auf diesem Computer](/settings?s=images&find=Picture%20tools%20on%20this%20computer)**: den Hintergrund eines Bildes entfernen, einen Teil davon löschen und es vergrößern, auf diesem Computer statt über OpenRouter: kostenlos, und deine Bilder bleiben hier.
  - **Einrichten** lädt sie einmal herunter, die Zeile darunter sagt, was sie gerade tun, und **⋯ → Entfernen** nimmt sie wieder von diesem Computer (siehe [Die Bildwerkzeuge auf diesem Computer](/guide/library#the-picture-tools-on-this-computer)).

So wählst du das Best- oder das Quick-Modell aus:

1. Klicke daneben auf **Ändern**: Eine Liste der Bildmodelle von OpenRouter öffnet sich (**Bildmodell für die meisten Bilder (Best)** oder **Bildmodell für einfache Bilder (Quick)**).
2. Suche darin nach dem Namen („seedream“, „flux“, „gemini“) und sortiere sie nach **Vorgeschlagen** (die Vorschläge der App zuerst), **Neueste** oder **Günstigstes**.
3. Klicke auf eine Zeile, um dieses Modell zu verwenden. Hast du eines ausgewählt, hat das **⋯**-Menü der Zeile **Stattdessen die App auswählen lassen**, womit du zur Wahl der App zurückkehrst.

Die Listen kommen von OpenRouter und brauchen keinen Key; sind sie nicht erreichbar, sagt die Liste das.

## Agenten Videos erstellen lassen

Agenten können auch kurze Videos erstellen („zehn Sekunden Wellen in der Abenddämmerung“, „lass dieses Foto von meinem Hund über ein Feld laufen“), mit einem Videomodell über OpenRouter, im selben Abschnitt, **[Einstellungen → Funktionen → Bilder, Video und Audio](/settings?s=images)**:

- **[Videos erstellen](/settings?s=images&find=Making%20videos)**: Der Schalter **Videoerstellung für Agenten erlauben** neben dem Titel der Gruppe gibt jedem Agenten das Werkzeug dafür. Er ist eingeschaltet, sofern du ihn nicht ausschaltest.
- **[Videomodell](/settings?s=images&find=Video%20model)**: das Modell, das sie erstellt.
  - Es wird mit seinem Hersteller angezeigt, mit den Kosten pro Sekunde Video (von der niedrigsten Auflösung ohne Ton bis zur höchsten mit Ton, etwa „0,03 $ bis 0,08 $ pro Sekunde“), den Längen, die es erstellt („4 bis 8 s“), seiner höchsten Auflösung („bis zu 1080p“) und dem Monat, in dem OpenRouter es aufgeführt hat.
  - Tags: **Ton** (es erzeugt Ton zum Bild), **Von einem Bild** (es kann von einem Bild ausgehen, das du gibst) und **Bearbeitet Videos** (es verändert ein Video, das du ihm gibst, statt eines aus Worten zu erstellen).
  - Bis du eines auswählst, ist es die Wahl der App: das erste aus einer kurzen Liste von Modellen mit Ton, die OpenRouter noch anbietet: Seedance 2.5 von ByteDance, dann günstigere, schnellere wie Google Veo 3.1 Lite.
  - **Ändern** öffnet die Liste zum Suchen („seedance“, „veo“, „kling“) und Sortieren nach **Vorgeschlagen**, **Neueste** oder **Günstigstes**.
- **[Grafikkarte für Videos verwenden](/settings?s=images&find=Use%20the%20graphics%20card%20for%20videos)** (unter **Videos bearbeiten**): **Automatisch** erstellt die Videos, die du bearbeitest, und die Bearbeitungen der Agenten auf der Grafikkarte, wenn es eine funktionierende gibt (NVIDIA, Intel, AMD oder Apple): viel schneller, und der Prozessor bleibt frei.
  - Es wird beim ersten Erstellen eines Videos ausprobiert, und die Zeile darunter sagt, was gefunden wurde („NVIDIA GeForce RTX 4090 · NVENC“); **Jetzt prüfen** probiert es erneut.
  - Scheitert die Karte bei einer Bearbeitung, erstellt der Prozessor sie sofort neu. **Aus** erstellt sie auf dem Prozessor.

Videos kosten weit mehr als Bilder: von wenigen Cent bis zu Dollar pro Sekunde, und ein Video von 8 Sekunden mit Ton von einem Spitzenmodell kann mehrere Dollar kosten. Jedes wird mit deinem OpenRouter-Key bezahlt, und du siehst seinen Preis in einem Formular, bevor etwas erstellt wird.

## Audioerstellung für Agenten erlauben

Agenten können auch Audio erstellen. Richte es im selben Bereich ein, unter **[Einstellungen → Funktionen → Bilder, Video und Audio](/settings?s=images)**. Sie erstellen:

- Songs und Jingles („ein 30-Sekunden-Jingle für meinen Podcast“);
- Sprachaufnahmen und Erzählungen in einer Stimme, die du beschreibst („lies diese Begrüßung mit warmer, langsamer Stimme vor“), oder in einer Stimme, die aus einer Aufnahme von dir kopiert wurde;
- Soundeffekte und Atmosphäre („Regen auf einem Blechdach“).

Die Einstellungen:

- **[Audio erstellen](/settings?s=images&find=Making%20audio)**: Der Schalter **Audioerstellung für Agenten erlauben** neben dem Titel der Gruppe gibt jedem Agenten das Werkzeug dafür. Er ist eingeschaltet, solange du ihn nicht ausschaltest.
- **[Musikmodell](/settings?s=images&find=Music%20model)**: Das Modell, das Songs und Musik erstellt. Angezeigt werden sein Hersteller, sein Preis („0,08 $ pro Song“), die maximale Länge („bis zu 3:00“) und der Monat, in dem OpenRouter es aufgenommen hat, dazu das Tag **Musik**.
  - Solange du keins auswählst, trifft die App die Wahl: Lyria 3 Pro von Google, das ganze Songs von bis zu etwa 3 Minuten mit oder ohne Gesang erstellt; sonst Lyria 3 Clip, das 30-Sekunden-Clips erstellt.
- **[Stimm- und Audiomodell](/settings?s=images&find=Voice%20and%20sound%20model)**: Das Modell, das spricht und andere Geräusche erstellt. Angezeigt werden sein Preis („0,0025 $ pro Sekunde“, „0,08 $ pro 1.000 Zeichen“, „etwa 0,014 $ pro Minute“), die maximale Länge und die Anzahl seiner Stimmen.
  - Tags: **Auch Audio** (es erstellt aus einer Beschreibung neben Stimmen auch Soundeffekte und Atmosphäre), **Kopiert Stimmen** (es spricht in einer Stimme, die aus kurzen Aufnahmen von dir kopiert wurde), **Unterhaltungen** (es vertont mehrere Sprecher, jeden in seiner eigenen Stimme) und **Sprechstil steuerbar** (es nimmt Anweisungen für den Vortrag entgegen: Ton, Tempo, Emotion).
  - Solange du keins auswählst, trifft die App die Wahl: Seed Audio 1.0 von ByteDance, das all das aus einer Beschreibung erledigt, bis zu 2 Minuten am Stück; sonst Gemini 3.8 Flash TTS von Google, sonst ElevenLabs v3.

**Ändern** öffnet die Liste des jeweiligen Modells. Dort kannst du suchen („lyria“; „seed“, „elevenlabs“, „gemini“) und nach **Vorgeschlagen**, **Neueste** oder **Günstigstes** sortieren (Stimmen nach den ungefähren Kosten einer Minute Sprache). In der Zeile eines gewählten Modells findest du **⋯ → Stattdessen die App wählen lassen**, um zur Wahl der App zurückzukehren. Wenn das gewählte Stimmmodell Wörter nur vorlesen kann, wird ein Soundeffekt oder eine kopierte Stimme mit dem Modell erstellt, das die App wählt und das es kann, und das Formular weist darauf hin.

Stimmmodelle werden meist nach gelesenen Zeichen abgerechnet, Seed Audio nach den erzeugten Sekunden Ton, Lyria pro Song. Bezahlt wird jeweils mit deinem OpenRouter-Key, und den Preis siehst du in einem Formular, bevor etwas erstellt wird.

## Einstellungen prüfen, bevor etwas erstellt wird

Bevor ein Agent ein Bild, eine detaillierte Zeichnung, ein Video oder ein Audio erstellt, erscheint in der Unterhaltung ein kurzes Formular mit den Einstellungen, die das Modell kennt, und den Kosten des Ergebnisses. Es ist mit deinen Angaben und den Standardwerten der App ausgefüllt. Das Formular zeigt nur die Einstellungen, die das Modell anbietet:

| Für | Einstellungen im Formular |
| --- | --- |
| Ein Bild | **Form** (quadratisch, breit, hoch … so viele, wie das Modell kennt), **Auflösung** (1K, 2K, 4K …), **Qualität**, **Wie viele Bilder** (bei Modellen, die mehrere auf einmal erstellen) und **Transparenter Hintergrund** (für ein Logo oder ein Icon) |
| Eine detaillierte Zeichnung (mit dem Vektormodell von Recraft) | Ihre **Form** |
| Ein Video | **Videolänge** (die Längen, die das Modell erstellt, oder **Länge in Sekunden**), **Form**, **Auflösung** und **Ton** |
| Ein Song | **Instrumental, kein Gesang** und, bei einem Modell, das lange Songs erstellt, **Länge in Sekunden** (leer lassen, damit der Song so lang wird, wie er braucht) |
| Ein Soundeffekt | Seine **Länge in Sekunden** (Seed Audio wird nach Sekunden abgerechnet) |
| Sprache | Die **Spracheingabe** (bei einem Modell mit eigenen Stimmen) und die **Datei** (**MP3, kleiner** oder **WAV, unkomprimiert**), wenn das Modell beides erstellt |

Über den Feldern stehen der Name des Modells, sein Preis und das, was der Agent anfordern wird, vollständig und in seinen eigenen Worten. Der Preis lautet etwa „etwa 0,08 $ pro Bild“, „0,03 bis 0,08 $ pro Sekunde, je nach Auflösung und Ton“, „0,08 $ pro Song“ oder „0,0025 $ pro Sekunde Ton“; bei einem Video oder einem Audio ist es der Betrag, der sich mit den angezeigten Einstellungen ergibt.

Ändere, was du möchtest, und klicke auf **Erstellen**. Mit **Nicht jetzt** schließt du das Formular, und es wird nichts erstellt oder ausgegeben.

Das Formular erscheint einmal pro Modell in einer Sitzung: Spätere Bilder, Videos und Audios in dieser Sitzung verwenden die Einstellungen, die du gewählt hast (bei einem Audio seine Stimme und seine Datei), es sei denn, du bittest um andere („jetzt ein hohes“).

Sag „zeig mir die Einstellungen noch einmal“, um das Formular wieder zu sehen, oder „mach einfach, entscheide für mich“, damit der Agent ohne Formular erstellt. Geplante Aufgaben und Ausführungen von Apps erstellen ihre Inhalte ohne Formular mit den Standardwerten der App, da niemand da ist, der antworten könnte.

## Wenn ein Agent den OpenRouter-Key braucht

Bilder, detaillierte Zeichnungen, Videos, Musik und Stimmen werden von Modellen über OpenRouter erstellt und mit deinem OpenRouter-Key bezahlt. Wenn ein Agent etwas erstellen will und kein Key hinterlegt ist, erscheint zuerst eine Karte in der Unterhaltung: **Hierzu ist ein OpenRouter-Key erforderlich**. Sie sagt, welches Modell es erstellen würde, ungefähr was es kostet und dass du OpenRouter für das Erstellte bezahlst, und hat ein Feld für den Key:

- Füge ihn ein und klicke auf **Key speichern** (oder drücke die Eingabetaste). OpenRouter prüft ihn zuerst; er geht direkt nach [Einstellungen → Agenten → Modelle → OpenRouter](/settings?s=models&find=OpenRouter), nie in die Unterhaltung, und der Agent macht weiter (wie immer mit dem Formular für die Einstellungen). Die Karte zeigt dann: „Dein OpenRouter-Key ist in Einstellungen → Modelle gespeichert.“
- **Key erstellen** öffnet die Seite von OpenRouter, auf der du einen erstellst.
- **Überspringen**: Dieses Modell läuft nicht, es wird nichts erstellt oder ausgegeben, und der Agent macht ohne es weiter, auf einem anderen Weg, der keinen Key braucht (eine einfache Zeichnung, die er selbst schreibt, die [Bildwerkzeuge auf diesem Computer](/guide/library#the-picture-tools-on-this-computer)), oder ohne. Die Sitzung fragt sechs Stunden lang nicht erneut.

```mermaid
flowchart TD
  A[Ein Agent will ein Bild oder ein Audio erstellen] --> B{Ist ein OpenRouter-Key hinterlegt?}
  B -- Ja --> F[Das Formular mit den Einstellungen und dem Preis]
  B -- Nein --> C[Die Karte: Hierzu ist ein OpenRouter-Key erforderlich]
  C -- Key speichern --> F
  C -- Überspringen --> D[Es wird nichts erstellt oder ausgegeben, und der Agent macht ohne weiter]
  C -- Keine Antwort in neun Minuten --> D
  F -- Erstellen --> G[Es wird erstellt und mit der Antwort angezeigt]
  F -- Nicht jetzt --> H[Es wird nichts erstellt oder ausgegeben]
```

Die Karte wartet bis zu neun Minuten; danach macht der Agent ohne den Key weiter und erfährt davon, wenn du ihn später hinzufügst. Geplante Aufgaben und Ausführungen von Apps bekommen keine Karte, da niemand da ist, der antworten könnte: Sie melden, dass der Key fehlt („Für Bilder ist ein OpenRouter-Key erforderlich“, mit **OpenRouter-Key hinzufügen**). Die KI-Werkzeuge der Editoren fragen stattdessen in ihrem eigenen Dialog nach dem Key ([Bilder, Zeichnungen, Diagramme und Videos mit KI erstellen](/guide/library#make-pictures-drawings-plots-and-videos-with-ai)).

## Ein Bild anfordern oder ändern lassen

Beschreibe, was du möchtest: das Motiv, die Umgebung, den Stil (ein Foto, eine Illustration, ein Aquarell), die Farben, das Licht und alle Wörter, die darin vorkommen sollen.

![Ein erstelltes Bild einer gelben Straßenbahn unter der Antwort des Agenten, mit seiner Beschreibung, dem Namen des Modells und Behalten](images/documents-voice-picture.webp)

Der Agent kann außerdem:

- **deine Bilder ändern oder kombinieren**: Bilddateien auf diesem Computer (PNG, JPEG, WebP oder GIF, je bis zu 20 MB; die meisten Modelle nehmen bis zu 4, einige mehr), im Ordner der Sitzung oder über ihren Pfad, oder die Bilder, die schon in einer Folienpräsentation, einem Dokument oder einer Seite stecken, die du behalten hast; sag, was geändert werden soll.
  - Ein an eine Nachricht angehängtes Bild geht an das Modell zum Ansehen; damit das Bildmodell damit arbeiten kann, muss es eine Datei sein: Lade es auf der Seite „Dateien“ hoch.
  - Dafür braucht es ein Modell mit dem Tag **Änderungen**; bei einem anderen wird der Agent angewiesen, die Änderung in Worten zu beschreiben oder dich ein Modell wählen zu lassen, das Bilder bearbeitet.
- **das Modell „Schnell“ oder „Am besten“ verwenden**: Der Agent nimmt „Schnell“ für einfache Bilder (einen Hintergrund, eine Textur, ein Icon) und „Am besten“ für Szenen, Fotos, Wörter in einem Bild, Diagramme und jede Änderung, oder er entscheidet nach deiner Anfrage; sag es, um das andere zu bekommen („ein schnelles reicht“, „nimm das Modell Am besten“).
- **den Hintergrund durchsichtig machen** (ein Logo, ein Icon): Ein Modell, das das nicht kann, gibt die Aufgabe an eines weiter, das es kann, oder, wenn die [Bildwerkzeuge](/guide/library#the-picture-tools-on-this-computer) eingerichtet sind, wird das Bild auf einem einfarbigen Hintergrund erstellt und sein Hintergrund auf diesem Computer entfernt.
- **ein anderes Modell** für ein einzelnes Bild verwenden, wenn du es nennst („mach es mit FLUX 2 Pro“), ohne die Einstellungen zu ändern.

Bilder werden in einem Ordner **Bilder** im Ordner der Sitzung gespeichert, benannt nach dem, was sie zeigen, und nie über eine Datei, die schon da ist.

In der Unterhaltung:

- Während das Modell arbeitet, steht in einem Platzhalter in der gewünschten Form „Bild wird erstellt“ mit der bisherigen Zeit und darunter die Beschreibung.
- Dann erscheinen die Bilder mit der Antwort, darunter die Beschreibung und der Name des Modells sowie **Behalten** (siehe [Behalten, was ein Agent erstellt hat](#keep-what-an-agent-made)).
- Klicke auf eines, um es groß zu sehen, und dann:
  - klicke erneut für die volle Größe; mit den Pfeilen (oder Pfeiltasten) blätterst du durch mehrere;
  - **In einem neuen Tab öffnen** öffnet es einzeln;
  - **Bearbeiten** öffnet es im Bildeditor (was du dort speicherst, wird als neues Bild behalten: [Bilder und Videos bearbeiten](/guide/library#edit-pictures-and-videos));
  - Escape schließt.
- Über jedem Bild erscheinen **In den Dateien anzeigen**, **Herunterladen** und **Mehr** (⋯), wenn du darauf zeigst (auf einem Smartphone sind sie immer da); bei mehreren Bildern ist auch **Behalten** da.
  - **Mehr** enthält **Sitzung damit starten**, **Zu einem Projekt hinzufügen**, **Pfad kopieren** und in der Desktop-App **Im Finder anzeigen**, **Im Datei-Explorer anzeigen** oder **Im Ordner anzeigen**.
- Ist kein OpenRouter-Key hinterlegt, fragt dich zuerst eine Karte danach ([Wenn ein Agent den OpenRouter-Key braucht](#when-an-agent-needs-the-openrouter-key)); in einer Ausführung, die niemand beobachtet (einer geplanten Aufgabe, einer App), siehst du stattdessen „Für Bilder ist ein OpenRouter-Key erforderlich“ mit **OpenRouter-Key hinzufügen**.
- Wenn nichts erstellt wird (du hast den Key übersprungen oder das Formular geschlossen, oder das Modell hat abgelehnt), siehst du „Diesmal kein Bild“ mit dem Grund.

## Eine Zeichnung oder ein Diagramm anfordern

Manche Bilder entstehen besser aus Formen oder aus Zahlen berechnet, als dass ein Bildmodell sie malt:

- **Eine Zeichnung** (eine SVG: Formen statt Pixel, in jeder Größe scharf): ein Icon, ein Logo, ein Diagramm, ein sich wiederholendes Muster, eine Form oder eine flache Illustration, in den Farben, die du vorgibst (etwa die einer Folienpräsentation oder eines Dokuments).
  - Eine einfache schreibt das [Hilfsmodell](/settings?s=models&find=Helper%20model) (bei „Automatisch“ Claude, wenn du bei Claude Code angemeldet bist), ohne dass ein Bildmodell bezahlt werden muss, in unter einer Minute.
  - Eine detaillierte (eine Illustration, oder wenn du nach der besten fragst) zeichnet das Vektormodell von Recraft über OpenRouter für etwa 0,08 $ pro Zeichnung, nach dem Formular mit seinem Preis.
  - Skripte, Links und alles, was eine Zeichnung von anderswo laden würde, werden aus jeder Zeichnung entfernt, bevor sie behalten wird.
- **Ein Diagramm** deiner Daten oder von Mathematik, für das, was das Diagramm einer Folie nicht zeichnen kann: Streudiagramme, Histogramme, Boxplots, Fehlerbalken, mehrere Achsen oder Felder, Heatmaps, Funktionen, Anpassungen und Anmerkungen zu den wichtigen Punkten.
  - Das Hilfsmodell schreibt es in Python mit matplotlib, es läuft auf diesem Computer, und was schiefgeht, geht zur Korrektur an das Modell zurück (bis zu drei Versuche); es dauert etwa eine halbe Minute und kostet nur diese Antwort.
  - Gib die Zahlen in deiner Nachricht oder als Datei an (CSV, TSV oder JSON, bis zu 20 MB) und sag, was es zeigen soll („zeig, dass sich der Frühling verdoppelt hat“).
  - Es kommt als Zeichnung (SVG; ein PNG bei sehr vielen Punkten), 960 mal 540 Pixel, sofern du keine andere Größe wünschst, mit seinem Python daneben, sodass „jetzt mit logarithmischer Skala“ dieses Diagramm ändert. Für eine Web-Folienpräsentation kann es auch als Diagramm kommen, das sich bewegt und auf den Zeiger reagiert.
  - Es braucht Python mit matplotlib auf dem Computer, auf dem die App läuft: das der Bildwerkzeuge, sobald sie eingerichtet sind ([Die Bildwerkzeuge auf diesem Computer](/guide/library#the-picture-tools-on-this-computer)), oder eines, das schon da ist.

Beide werden im Ordner **Bilder** im Ordner der Sitzung gespeichert und erscheinen mit der Antwort wie Bilder; während eines erstellt wird, steht im Platzhalter „Zeichnung wird erstellt“ oder „Diagramm wird gezeichnet“.

## Kostenlose Fotos finden

Bitte um Fotos statt um Bilder, die ein Modell erstellt („finde zwei Fotos von Lissabons Straßenbahnen für meine Titelfolie“), und der Agent sucht offen lizenzierte Fotos, die kostenlos genutzt und verändert werden dürfen, auch geschäftlich: im Katalog von Openverse (Flickr, Wikimedia Commons, Museen und mehr) oder über die eigene Suche von Wikimedia Commons, wenn Openverse nicht antworten kann.

- Er speichert einige der besten (4, wenn du nichts anderes sagst, höchstens 10) im Ordner **Bilder** der Sitzung, mit der Quellenangabe jedes Fotos (Titel, Urheber, Lizenz und Link) in einer Datei daneben, und sieht sie sich an, bevor er eines verwendet.
- Er nennt die Quellen so, wie es die Lizenz verlangt: in den Sprechernotizen der Folie oder unter dem Bild in einem Dokument oder auf einer Seite, und bei anderen Lizenzen als CC0 und Public Domain in einer kleinen Bildunterschrift beim Foto („Foto: „Titel“ von Urheber, CC BY 2.0“).
- Es ist kostenlos und dauert ein paar Sekunden; während er sucht, steht im Platzhalter „Kostenlose Fotos werden gesucht“.

## Ausschneiden, Entfernen und Bearbeiten

Agenten verändern auch deine Bilder, Videos und Töne, ohne dass sie neu erstellt werden müssen:

- **Den Hintergrund entfernen** bei einem Bild: Das Motiv (eine Person, ein Produkt, ein Tier, ein Logo) steht danach als PNG auf einem durchsichtigen Hintergrund.
  - Auf diesem Computer ist das kostenlos und privat, sobald die [Bildwerkzeuge](/guide/library#the-picture-tools-on-this-computer) eingerichtet sind. Die eigenen Pixel des Motivs bleiben erhalten, und es dauert nur ein paar Sekunden. Sieht ein Ausschnitt schlecht aus, wird er von einem Bildmodell noch einmal erstellt.
  - Ohne die Bildwerkzeuge übernimmt das ein Bildmodell über OpenRouter (etwa 0,01 bis 0,04 $). Es zeichnet das Bild ohne Hintergrund neu, deshalb können kleine Details abweichen.
- **Etwas entfernen** aus einem Bild (eine Person im Hintergrund, ein Schild, ein Wasserzeichen, einen Fleck, ein Kabel): Es wird weggenommen und so aufgefüllt, dass die Umgebung weiterläuft. Der Agent markiert die Stelle oder beschreibt sie, damit ein Bildmodell sie findet.
  - Kleine Bereiche werden kostenlos auf diesem Computer entfernt.
  - Große Bereiche, Bereiche quer über das Bild und Bereiche zwischen detailreichen Dingen wie Schrift gehen an ein Bildmodell (etwa 0,01 bis 0,04 $).
- **Ein Bild vergrößern**: auf die doppelte oder vierfache Größe pro Seite, wobei die Details scharf neu gezeichnet statt verwischt werden (ein kleines Foto für den Druck oder eine Folie, ein altes Bild).
  - Kostenlos und privat, auf diesem Computer, sobald die [Bildwerkzeuge](/guide/library#the-picture-tools-on-this-computer) eingerichtet sind (beim ersten Mal wird das Modell heruntergeladen, etwa 5 MB).
  - Ein großes Bild braucht ein bis zwei Minuten.
- **Ein Bild bearbeiten**: zuschneiden, drehen oder spiegeln, in der Größe ändern, Licht und Farben anpassen, einen Filter anwenden, Text daraufschreiben, Pfeile und Kästen zeichnen sowie Teile davon verwischen oder verpixeln. Kostenlos, auf diesem Computer; für ein JPEG-, WebP- oder GIF-Bild oder für Text darauf braucht es dort ffmpeg oder die Bildwerkzeuge.
  - Licht und Farben: Belichtung, Kontrast, Wärme und mehr, oder Kurven, Tonwerte, Farbton und Sättigung einer einzelnen Farbe, Farbbalance, Klarheit, Dunstentfernung, Rauschreduzierung, Körnung, oder alles auf einmal mit „Auto enhance“.
  - Filter: **Vintage**, **Schwarz und Weiß** …
  - Ein Gesicht, ein Nummernschild oder einen Namen verwischen oder verpixeln.
- **Ein Video bearbeiten**: kostenlos, mit ffmpeg auf diesem Computer (die Bildwerkzeuge bringen eines mit), wenn vorhanden auf der Grafikkarte, solange **Videoerstellung für Agenten erlauben** eingeschaltet ist. Das ist möglich:
  - kürzen, Teile herausschneiden, auf ein Format zuschneiden (16:9, 9:16, quadratisch, 4:5), drehen oder spiegeln, schneller oder langsamer abspielen (oder rückwärts, stabilisiert);
  - mehrere Clips und Bilder mit Übergängen verbinden (Überblendungen, Abblenden über Schwarz, Wischer, Schiebeübergänge) und einem Bild einen langsamen Zoom geben;
  - einfärben (Belichtung, Wärme, Kontrast, ein Look wie Kino oder Schwarz-Weiß, eine Vignette, Körnung) sowie ein- und ausblenden;
  - den Ton entfernen oder die Lautstärke ändern, auswählen, welche Kanäle zu hören sind (ein Ansteckmikrofon auf einer Seite, das auf beiden zu hören ist), Teile des Tons stummschalten, der Musik eine Lautstärkekurve geben;
  - ein Logo, ein Wasserzeichen oder einen Greenscreen darüberlegen und Text daraufsetzen (Titel, Untertitel oder Untertitel aus dem Gesprochenen, mit einer .srt-Datei daneben);
  - Musik und einen Sprechertext darunterlegen, die Stimmen aufbereitet, die Musik unter Sprache abgesenkt und die Lautheit angeglichen;
  - ein GIF daraus machen oder ein Einzelbild als Bild herausnehmen.
- **Einen Ton bearbeiten** (eine Audiodatei, den Ton eines Videos oder einen Ton, den du behalten hast): kostenlos, mit ffmpeg auf diesem Computer, solange **Audioerstellung für Agenten erlauben** eingeschaltet ist. Das ist möglich:
  - einen Teil behalten, Teile herausschneiden oder stummschalten, lange Pausen kürzen, Füllwörter entfernen („ähm“, „äh“: mit Spracherkennung auf diesem Computer, siehe [Spracherkennung auf dem Server](#speech-recognition-on-the-server));
  - schneller oder langsamer abspielen bei gleicher Tonhöhe, die Tonhöhe ändern, lauter oder leiser machen oder ausblenden, die höchste Spitze oder die Lautheit festlegen (Podcast, Streaming, Rundfunk);
  - Rauschen reduzieren, den Klang ändern (eine klarere Stimme, ein Telefon, ein Radio), komprimieren oder begrenzen, Echo oder Hall hinzufügen, umkehren oder in Mono umwandeln;
  - andere Töne an einer Stelle darübermischen (Musik unter einer Stimme, ein Soundeffekt).

Jede dieser Funktionen arbeitet mit einer Datei im Ordner der Sitzung oder mit einem Bild oder Video, das schon in einer Präsentation, einem Dokument oder einer Seite steckt, und speichert das Ergebnis im Ordner **Bilder** der Sitzung (ein bearbeitetes Video in **Videos**, ein bearbeiteter Ton in **Audio**), niemals über dem Original.

Auch ein Bild oder ein Ton, den du behalten hast, lässt sich bearbeiten und als neues an seinen Platz oder daneben zurücklegen, so wie es **Speichern** und **Kopie speichern** in den Editoren tun („Hell das Hafenfoto auf, das ich behalten habe“, „Mach meinen Ton ‚Interview‘ so laut wie einen Podcast“).

Das Ergebnis erscheint wie ein vom Agenten erstelltes Bild bei der Antwort. Sein Platzhalter zeigt währenddessen „Hintergrund wird entfernt“, „Wird entfernt“, „Wird vergrößert“, „Bild wird bearbeitet“, „Video wird bearbeitet“ oder „Ton wird bearbeitet“ an. Bei einem Ausschnitt oder einer Entfernung steht in der Antwort, auf welchem Weg es gemacht wurde und warum: Ist es nicht richtig, sag „Mach es mit KI“, dann fragt der Agent das Bildmodell.

Wenn du es selbst machen möchtest, öffne das Bild, das Video oder den Ton in seinem Editor ([Bilder und Videos bearbeiten](/guide/library#edit-pictures-and-videos), [Der Audio-Editor](/guide/library#the-sound-editor)).

## Ein Video anfordern

Beschreibe die Szene, was sich bewegt und wie, die Kamera („eine langsame Annäherung“, „sie folgt dem Radfahrer“), den Stil und das Licht sowie Ton oder gesprochene Worte.

![Ein erstelltes Video einer Straßenbahn, die eine Straße hinauffährt, bereit zum Abspielen unter der Antwort des Agenten](images/documents-voice-video.webp)

Der Agent kann außerdem:

- **von einem Bild ausgehen**: eine Bilddatei als erstes Einzelbild des Videos („Lass dieses Foto lebendig werden“) und bei manchen Modellen eine als letztes, bei Modellen mit dem Tag **Von einem Bild**;
- **Bildern folgen**: bis zu 4 Bilder einer Figur, eines Produkts oder eines Stils, an die sich das Video halten soll, ohne dass sie seine Einzelbilder sind;
- **ein Video verändern**: eine Videodatei (MP4, WebM oder MOV, bis zu 40 MB), die ein Modell mit dem Tag **Bearbeitet Videos** bearbeiten, verlängern oder schärfen soll.

Ein Video braucht von unter einer Minute bis zu mehreren. Der Agent wartet darauf, höchstens etwa neun Minuten. Dauert es länger, holt die App es weiter ab und speichert es, sobald es fertig ist. Der Agent zeigt es, sobald er wieder nachsieht. Durch das Warten entstehen keine weiteren Kosten.

Videos werden in einem Ordner **Videos** im Ordner der Sitzung gespeichert und nach dem benannt, was sie zeigen.

In der Unterhaltung:

- Während das Modell arbeitet, zeigt ein Platzhalter in der Form des Videos „Video wird erstellt“ mit der bisherigen Zeit.
- Danach erscheint das Video bei der Antwort, bereit zum Abspielen (über die Steuerelemente auch im Vollbild), darunter die Beschreibung und der Name des Modells sowie **Behalten**.
- Darüber erscheinen, wenn du mit der Maus darauf zeigst, **Bearbeiten** (der Video-Editor: Was du speicherst, wird behalten), **In den Dateien anzeigen**, **Herunterladen** und **Mehr** (⋯: dasselbe wie unter einem Bild, in der Desktop-App mit **Im Finder anzeigen**, **Im Datei-Explorer anzeigen** oder **Im Ordner anzeigen**).
- „Wird noch erstellt“ bedeutet, dass der Agent aufgehört hat zu warten, bevor das Video fertig war: Es erscheint, sobald der Agent wieder nachsieht (bitte ihn darum, wenn er es nicht tut).
- „Dieses Mal kein Video“ nennt den Grund: Du hast das Formular geschlossen, oder das Modell hat abgelehnt (seine Worte sagen, warum).

## Musik, eine Stimme oder einen Ton anfordern

Sag dem Agenten, was du hören möchtest:

- **Musik**: das Genre und die Stimmung, die Instrumente, das Tempo, die Stimme, die singt, und wie das Ganze verläuft („ein 2-minütiger, schwungvoller Synthpop-Song über Montagmorgen, gesungen von einer Frau, mit eingängigem Refrain“).
  - Gib deine eigenen Songtexte vor oder lass das Modell sie schreiben; bitte um ein Instrumentalstück, wenn du keinen Gesang möchtest.
  - Lyria 3 Clip macht immer 30 Sekunden; Lyria 3 Pro macht bis zu etwa 3 Minuten, je nachdem, wie lang du es möchtest. Ein Song braucht ein bis zwei Minuten.
- **Ein Sprechertext**: die Worte, die gesprochen werden sollen, genau so, und wie sie klingen sollen („lies das mit ruhiger, tiefer Stimme, langsam“).
  - Bei einem Modell mit eigenen Stimmen wählst du auf dem Formular eine aus; Seed Audio erzeugt die Stimme, die du beschreibst.
  - Auch ein Gespräch zwischen mehreren Sprechern ist möglich („ein kurzes Podcast-Intro mit zwei Moderatoren“), mit Modellen, die sie sprechen können.
- **Eine aus einer Aufnahme kopierte Stimme**: gib dem Agenten 1 bis 3 Aufnahmen der Stimme, Dateien auf diesem Computer (WAV, MP3, M4A, OGG oder FLAC, jeweils bis zu 30 MB; verwendet werden die ersten 30 Sekunden jeder Datei), für ein Modell, das **Kopiert Stimmen** (Seed Audio).
  - Verwende nur eine Stimme, die du verwenden darfst: deine eigene oder eine, deren Inhaber zugestimmt hat.
  - Mit ffmpeg auf dem Computer funktioniert jede dieser Dateien; ohne ffmpeg nur WAV und MP3.
- **Ein Soundeffekt oder eine Atmosphäre**: was es ist, was passiert und wann („starker Regen auf einem Blechdach, am Ende rollt Donner heran, keine Stimmen“) und wie lang.
- **Ein anderes Modell** für einen einzelnen Ton, wenn du es nennst („lies es mit ElevenLabs v3 vor“), ohne die Einstellungen zu ändern.

Töne werden in einem Ordner **Audio** im Ordner der Sitzung gespeichert, nach dem benannt, was sie sind, als MP3 (oder WAV, wenn du es verlangst).

In der Unterhaltung:

- Während das Modell arbeitet, zeigt eine Karte „Musik wird erstellt“, „Sprechertext wird erstellt“ oder „Ton wird erstellt“ mit der bisherigen Zeit.
- Danach erscheint der Ton bei der Antwort in einem Player.
  - Die runde Taste spielt ab und pausiert (es spielt immer nur ein Ton); seine Form ist die Leiste zum Vor- und Zurückspringen (klicken oder ziehen), danach folgen die Zeit und die Geschwindigkeit (**1×**, **1,25×**, **1,5×**, **2×** oder **0,75×**).
  - Solange der Player den Fokus hat, spielen Space oder K ab und pausieren, und ← → springen 5 Sekunden.
  - Sein Titel stammt vom Dateinamen. Daneben stehen **Bearbeiten** (der [Audio-Editor](/guide/library#the-sound-editor): Was du speicherst, wird behalten), **In den Dateien anzeigen**, **Herunterladen** und **Mehr** (⋯: dasselbe wie unter einem Bild, in der Desktop-App mit **Im Finder anzeigen**, **Im Datei-Explorer anzeigen** oder **Im Ordner anzeigen**).
  - Darunter stehen die Worte, aus denen er erstellt wurde, der Name des Modells und **Behalten** (siehe [Behalten, was ein Agent erstellt hat](#keep-what-an-agent-made)); die **Songtexte** eines Songs öffnen sich darunter.
- Ohne OpenRouter-Key siehst du „Audio benötigt einen OpenRouter-Key“ mit **OpenRouter-Key hinzufügen**. „Dieses Mal kein Ton“ nennt den Grund: Du hast das Formular geschlossen, oder das Modell hat abgelehnt (seine Worte sagen, warum).

Der Agent kann nicht hören, was er erstellt hat: Er kennt den Ton nur anhand dessen, worum er gebeten hat. Klingt er nicht richtig, sag, was geändert werden soll, dann erstellt er einen neuen. Oder lass ihn bearbeiten („blende die letzten zwei Sekunden des Jingles aus“, „leg es bei 0:05 unter meinen Sprechertext“), vom Agenten oder im Audio-Editor.

## Bilder in dem, was Agenten erstellen

Wenn ein Agent für dich Folien, ein Dokument oder eine Seite erstellt oder verändert, illustriert er sie von selbst, wo ein Bild etwas beiträgt (eine Titelfolie, ein Abschnitt, eine Idee; nicht jede Folie), in ihren Farben und ihrem Look, wie es ein Designer tun würde. Er kann Folgendes verwenden:

- ein schnelles Bild für einen Hintergrund, eine Textur oder ein Symbol;
- ein besonders gutes Bild für eine Szene, ein Foto oder ein Diagramm;
- eine Zeichnung für ein Symbol, ein Logo oder ein Diagramm, das scharf bleiben muss;
- ein Diagramm für Zahlen;
- kostenlose Fotos von echten Orten und Dingen;
- seine Bilder, ausgeschnitten, bereinigt oder passend bearbeitet.

Er arbeitet sowohl mit den Bildern, die in dem, was du geöffnet hast, schon vorhanden sind, als auch mit Dateien. Auf Wunsch schreibt er für jedes Bild einer Präsentation, das keine Beschreibung hat, eine für Menschen, die es nicht sehen können (das Modell, das die Bilder beschreibt, die du behältst, übernimmt das). Was Geld kostet, wird vor dem Erstellen auf dem Formular mit dem Preis angezeigt ([Einstellungen prüfen, bevor etwas erstellt wird](#check-the-settings-before-anything-is-made)); sag „keine Bilder“ oder „nur kostenlose Fotos“, wenn du es anders möchtest.

Wenn du nach einer bekannten Art von Inhalt mit ihrem Namen fragst (eine SWOT-Folie, ein Pitch Deck, ein Anschreiben, eine Zusammenfassung für die Geschäftsführung, ein Gewohnheits-Tracker, eine Preistabelle, ein Budget), liest der Agent zuerst, wie die App diese Art gut umsetzt: was hineingehört, in welcher Reihenfolge, wie es aussieht und wo Bilder helfen, so wie die Arten der Galerie erstellt werden ([Mit KI aus einer Vorlage erstellt](/guide/library#made-with-ai-from-a-kind)). Das kostet nichts.

In einer [vertraulichen Sitzung](/guide/sessions#keep-a-session-confidential) gibt es nichts davon: Ihr Agent erstellt, findet und bearbeitet weder Bilder noch Videos.

## Behalten, was ein Agent erstellt hat

**Behalten** unter einem Bild, einem Video oder einem Ton, den ein Agent erstellt hat, bewahrt eine Kopie davon in den Dateien eines Projekts auf. Dort schreibt ein Modell einen Titel und eine Beschreibung dafür, und dort bleibt sie bestehen, auch wenn der Ordner der Sitzung aufgeräumt wird.

![Das Menü unter einem Bild, das fragt, wo es behalten werden soll: das Projekt der Sitzung, andere Projekte und Kein Projekt](images/documents-voice-keep.webp)

- Der Titel und die Beschreibung: Bei einem Ton stammen sie aus den Worten, aus denen er erstellt wurde, da kein Modell ihn hören kann. Das Modell wählst du unter [Einstellungen → Funktionen → Bilder, Video und Audio → Beschreibungen für das, was du behältst](/settings?s=images&find=Captions%20for%20what%20you%20keep).
- Wenn du Projekte hast, fragt ein kurzes Menü, wohin es kommt (**Speichern in**): zuerst das eigene Projekt der Sitzung, dann deine anderen Projekte und **Kein Projekt**. Damit bleibt es bei der Unterhaltung, wo die Suche (Ctrl+K) es findet.
- Hat der Ordner eines Projekts Unterordner, kannst du einen davon auswählen (**Einen Ordner darin auswählen**).
- In einem Projekt ist das, was du behältst, auch eine Datei in seinem Ordner. Eine Datei, die schon in diesem Ordner lag, wird so verwendet, wie sie ist, ohne Kopie (siehe [Behaltene Dinge sind auch Dateien](/guide/files-git#kept-things-are-files-too)). Die Schaltfläche heißt dann **Behalten** und öffnet sie.
- Ein Bild, das du behalten hast, erscheint unter den Dateien seines Projekts (die Details des Projekts → **Dateien**, als Kachel mit seinem Bild).
- Im Editor behält **Behalten** ein bearbeitetes Bild als neues, während **Speichern** es dorthin zurücklegt, woher es kam, und **Kopie speichern** eine weitere daneben behält.

## Wortvorschläge beim Tippen

Beim Tippen kann Hydor den Rest des Wortes, das du gerade schreibst, grau hinter dem Cursor anzeigen, und das nächste Wort noch blasser. Das geschieht im Nachrichtenfeld, in Dokumenten, in Notizen und in anderen Textfeldern, in jeder Sprache, in der du schreibst.

![Das Nachrichtenfeld mit dem getippten Text „Thanks. I would like to try one bef“, dem Rest des Wortes in Grau hinter dem Cursor und dem nächsten Wort noch blasser](images/documents-voice-suggest.webp)

| Taste | Was sie bewirkt |
| --- | --- |
| **Tab** | Übernimmt das graue Wort und setzt danach ein Leerzeichen, wie bei der Tastatur eines Smartphones; ein Punkt, Komma oder anderes Satzzeichen, das du als Nächstes tippst, nimmt das Leerzeichen wieder zurück. Drücke Tab noch einmal, um das nächste Wort zu übernehmen. |
| **→** (die Pfeiltaste nach rechts) | Übernimmt beide Wörter auf einmal, wenn der Cursor am Ende des Textes steht. |
| **Esc** | Blendet sie bis zum nächsten Wort aus. |

- Tippe einfach weiter, dann verschwinden sie von selbst; tippst du die Buchstaben, die sie zeigen, bleiben sie bestehen, nur kürzer. Kommt ein Vorschlag an, während du noch tippst, wird nur der Rest davon angezeigt, falls die Buchstaben, die du inzwischen getippt hast, zu ihm gehören.
- Im Nachrichtenfeld behält ein geöffnetes `@`- oder `/`-Menü Tab und Esc für sich, und **Shift+Tab** ändert weiterhin den Berechtigungsmodus. Wenn nichts angezeigt wird, tut jede Taste das, was sie immer getan hat.
- **Mit einem Screenreader** wird ein graues Wort, das einen Moment stehen bleibt, vorgelesen, zusammen mit der Taste, mit der du es übernimmst; ebenso das richtige Wort für ein falsch getipptes und ein korrigierter Satz.

Es funktioniert auch [mitten im Text](#inside-a-text), mit mehr Text hinter dem Cursor, markiert [falsch getippte Wörter](#words-typed-wrong) mit dem richtigen Wort zum Übernehmen und korrigiert als Vorschau, die du einschaltest, [ganze Sätze](#whole-sentences-a-preview).

Nichts, was du tippst, verlässt deinen Computer: Die Vorschläge stammen von Modellen, die auf ihm laufen, in [Grayling](https://github.com/algoprog/grayling), einer Engine, die für dich nur einmal läuft und von jedem anderen Programm geteilt wird, das sie nutzt. Sie ist von Anfang an eingeschaltet und richtet sich beim ersten Tippen selbst ein.

### Mitten im Text

Wenn du in den bereits geschriebenen Text zurückgehst und dort tippst, mit weiterem Text hinter dem Cursor in derselben Zeile, erscheint das Wort stattdessen auf einem kleinen Label direkt über dem Cursor: die Buchstaben, die du getippt hast, der Rest in Grau und eine **Tab**-Taste. Dein Text verschiebt sich nicht.

**Tab** (oder ein Tippen auf das Label) übernimmt das Wort, **Esc** blendet es aus, und wenn du seine Buchstaben tippst, wird es aufgebraucht, wie am Ende eines Textes. Die Pfeiltasten bewegen den Cursor wie gewohnt.

Das Wort wird passend zu dem gewählt, was folgt: Vor „is Berlin.“ wird aus *G* das Wort *Germany*.

- Weil ein Label mehr stört als grauer Text am Ende, zeigt es nur die sichereren Vorschläge, und erst, wenn du dort etwas getippt hast, nie nur weil du geklickt oder den Cursor bewegt hast.
- Mitten im Text gibt es kein nächstes Wort.
- **[Mitten im Text vorschlagen](/settings?s=suggest&find=Suggest%20inside%20a%20text)** schaltet es aus.

### Falsch getippte Wörter

Ein falsch getipptes Wort bekommt eine Tönung und eine gepunktete Linie darunter, und ein kleines Label darüber zeigt das richtige Wort, wobei die Buchstaben, die sich ändern, fett sind: *recieve* zeigt **receive**, *teh* zeigt **the**, und auch ein Wort, das es gibt, aber an dieser Stelle keinen Sinn ergibt, kann erkannt werden (*savior* in „je voudrais savior“ zeigt **savoir**).

![Ein falsch geschriebenes Wort mit einer gepunkteten Linie darunter und einem Label darüber, das das richtige Wort zeigt, wobei die Buchstaben, die sich ändern, fett sind](images/documents-voice-typo.webp)

Es funktioniert in jeder Sprache, in der du schreibst, ohne Wörterbuch: Dieselben Modelle beurteilen anhand der Wörter ringsum, was du gemeint hast.

- **Tab** setzt das richtige Wort ein, solange der Cursor im Wort oder direkt dahinter steht oder solange kein graues Wort angezeigt wird. Wenn ein graues Wort angezeigt wird und du weitergetippt hast, übernimmt Tab das graue Wort; das Label bleibt, seine Tab-Taste ist abgeblendet.
- Ein Tippen oder Klicken auf das richtige Wort setzt es jederzeit ein (auf dem Smartphone übernimmst du es so).
- **Esc** oder das **×** auf dem Label behält das Wort, wie du es getippt hast. Es wird dann überall dauerhaft in Ruhe gelassen, sodass deine Namen und Begriffe höchstens einmal markiert werden. **[Behaltene Wörter vergessen](/settings?s=suggest&find=Forget%20the%20words%20I%20kept)** beginnt von vorn.
- Tippst du weiter, verschwindet das Label nach einigen Wörtern, aber die Markierung bleibt. Setzt du den Cursor wieder ins Wort, ist das Label wieder da.
- Ein Wort wird auch geprüft, wenn du hineinklickst oder den Cursor dorthin bewegst, sodass du früher Geschriebenes korrigieren kannst. Wenn vier oder mehr Buchstaben eines Wortes schon falsch aussehen, zeigt das Label das ganze Wort, bevor du es zu Ende getippt hast.

Code, Pfade, Adressen, Wörter in Großbuchstaben, Wörter mit Ziffern und jedes Wort, das in der Antwort des Agenten, in der Unterhaltung oder zweimal in deinem eigenen Text steht, lässt es in Ruhe. Ein richtiges Wort wird weniger als einmal von tausend fälschlich markiert; die Rechtschreibprüfung deines Browsers ist davon getrennt und bleibt, wie sie ist. Rückgängig (Ctrl+Z) bringt zurück, was du getippt hast. **[Tippfehler korrigieren](/settings?s=suggest&find=Correct%20typos)** schaltet es aus.

### Ganze Sätze (eine Vorschau)

Schalte **[Ganze Sätze korrigieren (Vorschau)](/settings?s=suggest&find=Fix%20whole%20sentences%20%28preview%29)** ein, und ein Satz, den du beendest, wird als Ganzes geprüft: Grammatik, Zeichensetzung, ein fehlendes oder ein überflüssiges Wort sowie falsch getippte Wörter. Wenn du einen Satz mit einem Punkt, einem Fragezeichen oder einem Ausrufezeichen und einem Leerzeichen beendest und kurz innehältst, bekommt jedes Wort, das geändert würde, die gepunktete Linie. Ein Label über dem ersten davon zeigt den korrigierten Satz, wobei das, was sich ändert, fett steht: *I has a apple.* zeigt **I have an apple.**

- **Tab** übernimmt alle Änderungen auf einmal, als eine einzige Änderung: Mit „Rückgängig“ (Strg+Z) nimmst du alles zurück. Ein Tippen oder ein Klick auf das Label bewirkt dasselbe.
- **Esc** oder das **×** auf dem Label lässt den Satz so, wie du ihn geschrieben hast, und er wird nicht noch einmal angeboten.
- Tippst du weiter, verschwindet das Label. Solange es angezeigt wird, gehören Tab und Esc ihm; das graue Wort kommt zurück, sobald es weg ist.
- Die falsch getippten Wörter im Satz kommen mit auf das Label, sodass ein Tab sie zusammen mit dem Rest korrigiert und ein Esc sie alle so lässt, wie du sie getippt hast. Das funktioniert auch bei ausgeschaltetem Schalter, allein für Tippfehler: Wenn du einen Satz mit **zwei oder mehr** falsch getippten Wörtern beendest, zeigt ein Label den Satz mit allen Korrekturen. Bei einem einzelnen falsch getippten Wort hat dieses Wort sein eigenes Label, wie oben.
- Es werden nur die Änderungen angezeigt, bei denen sich das Modell sicher ist, und bei einem Satz, bei dem es sich nicht sicher ist, wird nichts angezeigt. Es kennt fünfzehn Sprachen: Englisch, Deutsch, Spanisch, Französisch, Griechisch, Italienisch, Portugiesisch, Polnisch, Türkisch, Tschechisch, Niederländisch, Schwedisch, Russisch, Ukrainisch und Rumänisch.
- Es funktioniert überall dort, wo Wortvorschläge erscheinen: in Nachrichtenfeldern, Notizen, anderen Textfeldern und Dokumenten. Nie, während eine Eingabemethode gerade Text zusammensetzt, und nicht in einem Passwortfeld.
- Es läuft auf deinem Computer, mit dem Sprachmodell: Solange dieses nicht läuft, lässt sich der Schalter nicht einschalten, und die Zeile darunter nennt den Grund. Ein Satz braucht etwa eine halbe Sekunde, und der Vorschlag für das nächste Wort wartet nie darauf.

### Beim ersten Mal und das Ausschalten

Wortvorschläge sind von Anfang an eingeschaltet, aber es wird nichts heruntergeladen, bevor du sie nutzt. Beim ersten Tippen in einem Nachrichtenfeld oder Dokument startet die Engine und lädt herunter, was sie braucht, insgesamt etwa 1,2 GB:

- llama.cpp (von GitHub);
- das Sprachmodell, das kleine Modell und eine Wortliste mit 23 MB (von Hugging Face);
- mit dem Sprachmodell ein Satzkorrekturmodell mit 25 MB, für [ganze Sätze](#whole-sentences-a-preview).

Das eigene Programm der Engine wird mit der App geliefert; wo das nicht der Fall ist, wird es zuerst von GitHub heruntergeladen. Alles läuft auf dem Prozessor, sodass du keine Grafikkarte brauchst.

In den Einstellungen siehst du, wie weit es ist. **[Einstellungen → Funktionen → Wortvorschläge](/settings?s=suggest)** zeigt:

- **Noch nicht eingerichtet** unter dem Schalter, bis es so weit ist;
- wie weit sie sind, während sie sich einrichten (danach wird nichts erneut heruntergeladen);
- **Bereit: Vorschläge erscheinen beim Tippen**, wenn sie funktionieren.

Gut zu wissen zur Einrichtung:

- Wenn ein Update eine neue Version des kleinen Modells bringt, werden nur die Dateien heruntergeladen, die sich geändert haben.
- Der erste Vorschlag nach einer langen Pause dauert einen Moment länger, weil die Modelle geladen werden; nach einer Weile ohne Tippen werden sie nämlich wieder freigegeben.
- Das Sprachmodell wird verwendet, sobald es bereit ist, auch wenn es früher fertig geladen ist als das kleine Modell.

Wenn du darauf verzichten möchtest, schalte dort **[Wortvorschläge](/settings?s=suggest&find=Word%20suggestions)** aus: Sie hören auf, und wenn du sie vor dem ersten Mal ausschaltest, wird gar nichts heruntergeladen; was schon heruntergeladen wurde, bleibt. Schlägt die Einrichtung fehl (etwa ohne Internetverbindung oder weil sich die Engine nicht starten lässt), nennt die Zeile den Grund, und sie versuchen es später erneut, nach jedem Fehlschlag mit längerer Wartezeit; wenn du den Schalter aus- und wieder einschaltest, wird sofort neu versucht.

### Die zwei Modelle und der Speicher, den sie brauchen

Zwei Modelle arbeiten zusammen, beide auf deinem Computer, betrieben von einer Engine.

![Einstellungen → Funktionen → Wortvorschläge: der Schalter, das Sprachmodell mit seiner Größe und wie sicher ein Vorschlag sein muss](images/documents-voice-suggest-settings.webp)

Das sind:

- **Das kleine Modell** ist das eigene von Grayling (grayling-49m, Version 3), klein genug, um auf jedem Computer zu laufen, und mit Text in 200 Sprachen trainiert.
  - Allein nutzt es den Text vor dem Cursor etwa doppelt so stark wie das Modell davor.
  - Neben dem Sprachmodell bleiben Englisch und die Sprachen, die das Sprachmodell allein beherrscht, wie zuvor, und 105 weitere Sprachen gewinnen ein wenig.
  - Es wird einmal heruntergeladen (etwa 0,2 GB), und was es aus deinem Schreiben gelernt hat, wird von der neuen Version von selbst neu gelernt. Es lernt auch aus dem, was du schreibst ([unten](#learn-from-what-you-write)).
- **Das Sprachmodell** ist Qwen3.5-0.8B, ein größeres Modell, das besser rät, besonders in Dokumenten. Es braucht einen Computer mit mindestens 8 GB Speicher, von denen in diesem Moment 2,5 GB frei sind.
- **Die Wortliste** enthält die häufigsten Wörter von 183 Sprachen. Sobald du zwei Buchstaben eines Wortes getippt hast, werden auch die häufigsten Wörter deiner Sprache gewichtet, die damit beginnen, wie bei der Tastatur eines Smartphones, sodass ein kurzes, häufiges Wort schneller vervollständigt wird. Du musst nichts einstellen.

**[Sprachmodell](/settings?s=suggest&find=Language%20model)** hat drei Optionen:

| Option | Was sie bewirkt |
| --- | --- |
| **Automatisch** | Nutzt das Sprachmodell, wenn der Computer genug Speicher hat, und sonst nur das kleine Modell; die Zeile unter dem Schalter sagt, was gerade geschieht und warum. |
| **Ein** | Nutzt es auch dann (es kann den Computer verlangsamen). |
| **Aus** | Nutzt es nie. Ohne es funktionieren die Vorschläge weiterhin, etwas weniger gut. |

```mermaid
flowchart TD
  A[Sprachmodell auf Automatisch gestellt] --> B{Mindestens 8 GB Speicher und 2,5 GB frei?}
  B -- Ja --> C[Das Sprachmodell und das kleine Modell arbeiten zusammen]
  B -- Nein --> D[Das kleine Modell allein]
```

**[Größe des Sprachmodells](/settings?s=suggest&find=Language%20model%20size)** wählt **8-Bit**, das etwas besser rät, oder **4-Bit**, das weniger Speicher braucht und einen kleineren Download hat (etwa 560 MB statt 830 MB). Wenn du die Größe änderst, wird die andere Datei beim ersten Mal heruntergeladen. **[Nach Sprache wählen](/settings?s=suggest&find=Choose%20by%20language)**, standardmäßig eingeschaltet, lässt die App jeweils das der beiden Modelle verwenden, das in der Sprache, in der sie dich schreiben sieht, besser abschneidet.

Die Engine läuft für dich nur einmal auf diesem Computer, egal welche Programme sie nutzen: Hydor, eine andere Kopie von Hydor und die eigene Desktop-App von Grayling, falls du sie hast, sodass Vorschläge einmal erscheinen, nie doppelt.

- Was zur Engine gehört, ist für alle gleich: das Sprachmodell und seine Größe, **Threads** und alles unter **Lernen**. Wenn du eines hier änderst, ändert es sich auch dort, und eine Zeile unter **Sprachmodell** weist darauf hin.
- Wo Vorschläge erscheinen, wie sicher sie sein müssen, was sie lesen und woraus sie lernen, ist Hydors eigene Sache, ebenso seine Zähler.

### Wo es erscheint

Unter **Wo** im selben Abschnitt hat jeder Ort seinen Schalter:

- **[In Nachrichtenfeldern](/settings?s=suggest&find=In%20message%20boxes)**: wo du einem Agenten schreibst, auf der Startseite und in einer Unterhaltung.
- **[In Dokumenten](/settings?s=suggest&find=In%20documents)**: während du in Docs schreibst, und die falsch getippten Wörter in dem, was du schreibst. Das „Beim Tippen vorschlagen“ unter **Ansicht** in Docs, das das Hilfsmodell fragt, wie ein Satz weitergehen könnte, wartet, solange ein Wortvorschlag angezeigt wird.
- **[In Notizen](/settings?s=suggest&find=In%20notes)**: Memory-Notizen und dein Profil.
- **[In anderen Textfeldern](/settings?s=suggest&find=In%20other%20text%20boxes)**: Folgefragen, die Warteschlange, ein früherer Prompt, den du bearbeitest, die Fragen-Bereiche und andere kleine Felder.

Diese werden einmal für die App festgelegt. **[In diesem Browser anzeigen](/settings?s=suggest&find=Show%20in%20this%20browser)** ist die Ausnahme: Es wird pro Browser gespeichert, sodass du die grauen Wörter auf einem Gerät ausschalten und auf einem anderen eingeschaltet lassen kannst. Ein Agent kann es auch für die Browser ändern, die seine Sitzung anzeigen.

### Wie sicher es sein muss

Jeder Vorschlag hat eine gewisse Chance, richtig zu sein, und ein Vorschlag wird nur angezeigt, wenn diese Chance hoch genug ist. **[Wie sicher vor dem Anzeigen](/settings?s=suggest&find=How%20sure%20before%20showing)** legt die Schwelle fest:

| Option | Was sie zeigt |
| --- | --- |
| **Mehr** (die Voreinstellung) | Mehr Vorschläge, und mehr davon sind falsch. |
| **Ausgewogen** | Die Mitte, mit dem Ziel von etwa vier richtigen unter zehn angezeigten Vorschlägen. |
| **Sicherer** | Weniger Vorschläge, und mehr davon sind richtig. |

Ein Agent kann die Schwelle auch noch höher setzen, nur für die sichersten Vorschläge. **[Nächstes Wort anzeigen](/settings?s=suggest&find=Show%20the%20next%20word)** schaltet das blassere zweite Wort aus, sodass nur der Rest des Wortes erscheint, das du gerade tippst. Mitten im Text liegt die Schwelle nie unter Ausgewogen, und falsch getippte Wörter haben eine eigene Schwelle (etwa vier richtige von fünf angezeigten).

Die Schwelle, mit der die App startet, wurde an Texten anderer Leute gemessen und wird dann an deine angepasst.

- Jeder Vorschlag, ob angezeigt oder nicht, wird mit dem Wort verglichen, das du danach tippst, und es wird nur ein Zähler gespeichert: wie sicher das Modell war und ob es richtig lag, nie ein Text. Ein Wort, das du unfertig lässt oder mit der Rücktaste korrigierst, bevor es angezeigt wurde, wird nicht gezählt.
- Sobald 400 Vorschläge einer Art beurteilt sind (von beiden Modellen zusammen, nur vom Sprachmodell oder nur vom kleinen Modell), bekommt diese Art eine eigene Schwelle, die so festgelegt wird, dass der Anteil der richtigen unter den angezeigten dem entspricht, den du gewählt hast.
  - Sie liegt nie unter einem Drittel der App-eigenen Schwelle und nie über dem Eineinhalbfachen davon.
  - Was du zuletzt geschrieben hast, zählt mehr als das, was du vor langer Zeit geschrieben hast.
- Unter der Auswahl sagt eine Zeile, wie weit das ist, **Lernen aus deinem Schreiben (120 von 400)**, und wenn es abgeschlossen ist, **Wie sicher es sein muss, ist an dein Schreiben angepasst (900 Antworten beurteilt).**
- Der Zähler beginnt von vorn, wenn die App eine neue Version des kleinen Modells bringt, wenn das erste Modell aus deinem Schreiben erstellt wird und wenn du [die Zahlen zurücksetzt](#how-much-it-helps).

### Was es liest

Zum Raten liest es die Wörter, die du vor dem Cursor getippt hast, und das, worauf du antwortest: die letzte Antwort des Agenten in einer Nachricht oder den Text oberhalb des Absatzes in einem Dokument.

- **[Wörter aus dem, was du getippt hast](/settings?s=suggest&find=Words%20of%20what%20you%20typed)**: wie viele deiner letzten Wörter es liest, von 20 bis 200 (anfangs 100). Mehr ist langsamer.
- **[Wörter aus der Antwort oder dem Dokument](/settings?s=suggest&find=Words%20of%20the%20reply%20or%20document)**: wie viele Wörter der Antwort oder des Dokuments es liest, von 0 bis 200; bei 0 liest es keine.
- **[Aus der Unterhaltung lernen](/settings?s=suggest&find=Learn%20from%20the%20conversation)**: nimmt die Wörter und Namen auf, die weiter oben in der Unterhaltung verwendet wurden, während du eine Nachricht tippst. Das ist vom Lernen weiter unten getrennt.
- **[Threads](/settings?s=suggest&find=Threads)**: wie viele Prozessor-Threads die Vorschläge nutzen. **Automatisch** wählt anhand der Kerne des Computers.

### Aus dem lernen, was du schreibst

Standardmäßig lernt das kleine Modell auch deine eigenen Wörter: die Namen, Begriffe und deine Schreibweise, damit seine Vorschläge zu dir passen. Das geschieht auf deinem Computer, und was du geschrieben hast, verlässt ihn nie.

- Das gelernte Modell wird im Datenordner der Engine gespeichert und mit niemandem geteilt außer mit den Programmen auf deinem Computer, die die Engine nutzen.
- Jeder Lerndurchlauf beginnt neu mit dem kleinen Modell, das mit der App kam, und lernt aus all deinem Geschriebenen (dem neuesten Teil, wenn du sehr viel geschrieben hast), sodass das Gelernte von einem Durchlauf zum nächsten nicht abdriftet.
- Das Modell, das aus deinem Schreiben gelernt hat, macht Vorschläge in den Sprachen, in denen du schreibst; in den anderen Sprachen tut das das Modell, das mit der App kam.

Die Einstellungen:

- **[Aus meinem Schreiben lernen](/settings?s=suggest&find=Learn%20from%20what%20I%20write)** schaltet es ein oder aus.
- Es lernt aus den Quellen, die du eingeschaltet lässt:
  - **[Aus meinen Nachrichten](/settings?s=suggest&find=From%20my%20messages)**: was du an Agenten getippt hast, aber nicht in Sitzungen mit ausgeschaltetem Memory oder [vertraulichen](/guide/sessions#keep-a-session-confidential) und nicht, was Apps, Geplante Aufgaben oder andere Sitzungen für dich geschrieben haben.
  - **[Aus den Antworten der Agenten](/settings?s=suggest&find=From%20agents'%20replies)**. Schalte es zum Beispiel aus, um seine Vorschläge bei deinem eigenen Stil zu halten.
  - **[Aus meinen Notizen](/settings?s=suggest&find=From%20my%20notes)**: die Memory-Notizen, die du selbst geschrieben hast.
  - **[Aus meinen Dokumenten](/settings?s=suggest&find=From%20my%20documents)**: die Seiten und Dokumente, die du geschrieben hast.
- **[Gewicht meiner eigenen Wörter](/settings?s=suggest&find=Weight%20of%20my%20own%20words)** legt fest, wie viel mehr das, was du getippt hast, zählt als der Rest, von 1 (gleich) bis 16; anfangs 4.
- **[Wann es lernt](/settings?s=suggest&find=When%20it%20learns)**: **Jede Nacht** (etwa einmal am Tag, wenn du seit zehn Minuten nicht getippt hast und der Computer genug Speicher hat), **Wöchentlich** oder **Nur auf Anfrage**.
  - Es läuft im Hintergrund mit der niedrigsten Priorität, sodass deine Arbeit nicht gebremst wird, und macht dort weiter, wo es aufgehört hat, wenn der Computer ausgeschaltet wird.
  - Jeder Durchlauf beginnt mit dem kleinen Modell, das mit der App kam, und lernt aus all deinem Geschriebenen, dem neuesten Teil (etwa die letzten drei Millionen Wörter, Jahre des Tippens), sodass es nie abdriftet.
  - Ein Durchlauf ohne neu Geschriebenes seit dem letzten wird übersprungen, außer nach einem Update, das ein neues kleines Modell bringt: Der nächste Durchlauf lernt dann erneut daraus, auch wenn nichts Neues geschrieben wurde.
  - Auf einem Computer ohne Grafikkarte kann ein Durchlauf Stunden dauern. Beim ersten Lernen auf dem Prozessor lädt die Engine außerdem ein Python und die Prozessor-Version von PyTorch (etwa 200 MB) in ihren eigenen Ordner herunter, und der Durchlauf wartet darauf, wobei die Zeile unter dem Schalter das sagt.
  - **[Threads zum Lernen](/settings?s=suggest&find=Threads%20for%20learning)** begrenzt den Prozessor, den es nutzen darf, und ein Durchlauf nutzt nie mehr als 8 Threads.
  - Ein Durchlauf braucht auf dem Höhepunkt etwa 2,3 GB Speicher (früher bis zu 6,8 GB) und startet nur, wenn 3 GB Speicher frei sind; **Jetzt neu trainieren** nennt den Grund, wenn sie es nicht sind.
- **[Auf der Grafikkarte lernen](/settings?s=suggest&find=Learn%20on%20the%20graphics%20card)** (standardmäßig eingeschaltet) lässt einen Durchlauf die Grafikkarte des Computers nutzen, wenn es eine gibt, um ein Vielfaches schneller als der Prozessor: eine NVIDIA-Karte mit mindestens 4 GB frei, die weniger als zur Hälfte ausgelastet ist, oder ein Mac mit Apple Silicon.
  - Wenn du mehrere Karten hast, nimmt es die mit dem meisten freien Speicher, die kein anderes Programm nutzt.
  - Wenn ein Programm, das Modelle ausführt, etwa vLLM oder Ollama, auf jeder Karte läuft, teilt es sich eine Karte, deren Programm im Leerlauf ist (unter 20 % ausgelastet, dreimal pro Sekunde im Abstand geprüft), und lässt daneben 2 GB mehr frei; solange diese Programme arbeiten, lernt der Durchlauf auf dem Prozessor.
  - Beim ersten Mal auf einer NVIDIA-Karte lädt die Engine die PyTorch-Version dafür herunter, etwa 2,5 GB, in ihren eigenen Ordner, und der Durchlauf wartet darauf, wobei die Zeile unter dem Schalter das sagt.
  - Wenn sich die Karte nicht einrichten lässt oder in einem Durchlauf ausfällt, läuft dieser Durchlauf sofort auf dem Prozessor weiter, und die Karte wird einen Tag lang in Ruhe gelassen; die Einstellung nennt den Grund. Schalte es aus, um immer auf dem Prozessor zu lernen.
- **[Jetzt neu trainieren](/settings?s=suggest&find=Retrain%20now)** lernt sofort erneut aus allem, was du geschrieben hast, ausgehend vom kleinen Modell, das mit der App kam.
- **[Gelerntes vergessen](/settings?s=suggest&find=Forget%20what%20it%20learned)** löscht nach deiner Bestätigung das aus deinem Schreiben erstellte Modell und kehrt zu dem zurück, das mit der App kam. Es lernt beim nächsten Mal erneut, außer du hast das Lernen ausgeschaltet.

Die Zeile unter dem Schalter sagt, welches kleine Modell in Gebrauch ist, wann es zuletzt gelernt hat und wie weit ein Lerndurchlauf ist und wo er lernt (**Auf der Grafikkarte: …** oder **Auf dem Prozessor**).

Während ein Durchlauf läuft, hat diese Zeile **Pausieren** und **Stoppen**:

- **Pausieren** hält den Durchlauf an der aktuellen Stelle an und behält, was bisher gelernt wurde. Die Zeile lautet dann **Pausiert bei 45 %** mit **Fortsetzen** und **Stoppen**.
  - Nichts startet ihn von selbst wieder, auch nicht der Zeitplan, bis du **Fortsetzen** drückst (**Jetzt neu trainieren** bewirkt dasselbe), auch nicht nach einem Neustart der App.
  - **Fortsetzen** macht dort weiter, wo er aufgehört hat, mit demselben Text, den er gerade gelesen hat.
- **Stoppen** fragt zuerst nach und verwirft dann, was dieser Durchlauf bisher gelernt hat (das Modell, das du jetzt nutzt, bleibt), und der nächste Durchlauf wartet seine übliche Zeit.

Wenn du das Lernen ausschaltest oder **Gelerntes vergessen** wählst, endet auch ein pausierter Durchlauf.

### Wie viel es hilft

Unter **So hilft es dir** im selben Abschnitt zeigen zwei Zeilen, was die Vorschläge bisher für dich getan haben:

- die **gesparten Tastenanschläge** (und welchen Anteil deines Tippens das ausmacht);
- wie viele Vorschläge **richtig** waren, von denen, die beurteilt wurden, und wie viele du mit Tab übernommen hast.

So wird gezählt:

- Ein Vorschlag ist richtig, wenn du ihn übernommen hast (Tab oder → für zwei Wörter) oder das ganze graue Wort selbst getippt hast; er ist falsch, wenn du etwas anderes getippt hast, während er angezeigt wurde.
- Einer, den du mit Esc ausgeblendet hast oder der verschwand, als du woanders geklickt, die Nachricht gesendet oder den Cursor bewegt hast, ist weder das eine noch das andere.
- Jedes Tab oder → spart die Buchstaben, die es hinzufügt, abzüglich der einen gedrückten Taste. Die Wörter, die mitten im Text übernommen werden, zählen ebenfalls.
- Sobald ein falsch getipptes Wort markiert wurde, ergänzt eine Zeile, wie viele **Tippfehler** du mit Tab oder per Tippen korrigiert hast, von den markierten.

**Details anzeigen** ergänzt einen Schalter **Zeitraum**: **Heute**, **7 Tage**, **30 Tage**, **12 Monate** und **Gesamter Zeitraum**, mit denselben Zahlen für den gewählten (**Gesamter Zeitraum** nennt, seit wann gezählt wird; 7 Tage, 30 Tage und 12 Monate zählen heute und die Tage davor). Deine letzte Wahl merkt sich dieser Browser. Bei einer älteren Grayling-Engine ohne 30 Tage und 12 Monate werden nur die Zeiträume angeboten, die sie hat. **[Zahlen zurücksetzen](/settings?s=suggest&find=Reset%20the%20numbers)** beginnt nach deiner Bestätigung wieder bei null. Es werden nur Zähler gespeichert, nie, was du getippt hast. Das Zurücksetzen startet auch das [Anpassen, wie sicher es sein muss](#how-sure-it-must-be) neu.

## Eine Nachricht diktieren

Das Mikrofon im Nachrichtenfeld (auf der Startseite und in jeder Sitzung) wandelt das, was du sagst, in Text in deiner Nachricht um. Nichts wird von selbst gesendet: Du liest den Text durch und sendest ihn wie gewohnt.

![Das Diktierfeld über dem Nachrichtenfeld: die Zeit, die bisher gehörten Wörter, der Sprachchip und Fertig](images/documents-voice-dictate.webp)

1. Klicke oder tippe auf das Mikrofon.
2. Sprich. Ein Feld über dem Nachrichtenfeld zeigt die Zeit, die bisher gehörten Wörter (oder, wenn der Server die Sprache erkennt, „Aufnahme läuft …“ mit Balken, die deiner Stimme folgen) und die Sprache, auf die gehört wird.
3. Klicke auf **Fertig** oder noch einmal auf das Mikrofon. Die Wörter werden an das angehängt, was du schon geschrieben hast (beim Server erscheint zuerst kurz „Deine Wörter werden in Text umgewandelt …“).

Mit dem Sprachchip im Feld („DE“, „PT-BR“) wechselst du die Sprache, während du sprichst; es geht in der neuen Sprache weiter. Wenn der Server die Sprache erkennt, endet eine Aufnahme nach 10 Minuten von selbst.

Das Mikrofon erscheint nur dort, wo Diktieren funktionieren kann: wenn der Browser die Sprache selbst erkennt (Chrome, Edge, Safari) oder wenn der Server sie erkennt (siehe [Spracherkennung auf dem Server](/guide/documents-voice#speech-recognition-on-the-server)).

```mermaid
flowchart TD
  A[Du tippst auf das Mikrofon] --> B{Kann dieser Browser Sprache selbst erkennen?}
  B -- Ja --> C{Ist „Erkennen mit“ auf „Der Server“ gesetzt?}
  C -- Nein --> D[Der Browser wandelt deine Wörter beim Sprechen in Text um]
  C -- Ja --> E[Deine Aufnahme geht an den Server]
  B -- Nein --> F{Ist die Spracherkennung auf dem Server eingeschaltet?}
  F -- Ja --> E
  F -- Nein --> G[Es wird kein Mikrofon angezeigt]
  E --> H[Die Wörter erscheinen, wenn du aufhörst]
```

Wenn das Diktieren nicht starten kann, steht dort, warum und was du tun kannst:

- **Das Mikrofon benötigt eine sichere Verbindung**: Browser erlauben es nur über eine HTTPS-Adresse oder über localhost auf dem Computer selbst. Öffne Hydor über eine HTTPS-Adresse (siehe [Smartphones, andere Computer und Teilen](/guide/devices)).
- **Das Mikrofon ist für diese Website gesperrt**: Erlaube es in den Website-Einstellungen des Browsers (auf einem iPhone: **aA** in der Adressleiste, dann **Website-Einstellungen → Mikrofon**) und versuche es erneut.
- **Es wurde kein Mikrofon gefunden** oder **Das Mikrofon wird bereits verwendet** (eine andere App nutzt es).
- **Die Spracherkennung ist hier deaktiviert**: Schalte auf einem iPhone das Diktieren unter Einstellungen → Allgemein → Tastatur ein, oder lass den Server die Sprache erkennen.
- **Dieser Browser kann nicht aufzeichnen**: Nutze ein aktuelles Chrome, Edge, Firefox oder Safari.

Jeder dieser Hinweise hat eine Schaltfläche **Spracheinstellungen**, die Einstellungen → Spracheingabe öffnet.

## Sprache einrichten

Alles zur Sprache findest du unter **[Einstellungen → Funktionen → Spracheingabe](/settings?s=voice)** (auf dem Smartphone: Einstellungen, dann **Spracheingabe**). Es gibt drei Bereiche.

![Einstellungen → Funktionen → Spracheingabe: Diktieren, Spracherkennung auf dem Server und Vorlesen](images/documents-voice-voice-settings.webp)

### Diktieren

**[Diktieren](/settings?s=voice&find=Dictation)** sagt zuerst, was dieser Browser kann:

- Ein Browser, der Sprache selbst erkennt, zeigt deine Wörter beim Sprechen an. Dazu kann er deine Stimme an seinen Hersteller senden (Chrome an Google, Safari an Apple). Damit deine Stimme auf deinem Computer bleibt, schalte unten whisper.cpp ein und wähle den Server.
- Ein Browser, der Sprache nicht selbst erkennt, diktiert über den Server, sobald die Spracherkennung auf dem Server eingeschaltet ist.

Dann:

- **[Sprache, die du sprichst](/settings?s=voice&find=Language%20you%20speak)**: **Browsersprache verwenden** oder eine von 56 Sprachen und Regionen. Das Diktieren hört auf diese Sprache, und der freihändige Modus spricht und hört in ihr.
- **Erkennen mit**: **Dieser Browser** (die Wörter erscheinen beim Sprechen) oder **Der Server** (privat mit whisper.cpp; die Wörter kommen, wenn du aufhörst). Das wird nur angezeigt, wenn beides möglich ist.

Die Sprache und **Erkennen mit** werden in diesem Browser gespeichert, daher hat jedes deiner Geräte seine eigene Einstellung.

### Spracherkennung auf dem Server

**[Spracherkennung auf dem Server](/settings?s=voice&find=Speech%20recognition%20on%20the%20server)** ist für Browser gedacht, die Sprache nicht selbst erkennen können, oder damit deine Stimme auf deinem Computer bleibt. Sie ist aus, bis du sie einschaltest, und vorher wird nichts heruntergeladen. Sie wird einmal für die App festgelegt und gilt auf jedem Gerät. Unter **Ausführungsort** wählst du eins von dreien:

- **Aus**.
- **Auf diesem Computer**: whisper.cpp läuft auf dem Computer, auf dem Hydor läuft, auf dessen GPU, wenn er eine hat, die whisper.cpp nutzen kann (die eines Macs oder eine NVIDIA-GPU), sonst auf dem Prozessor, und deine Stimme bleibt dort.
  - **Modell**: siehe die Tabelle unten.
  - **Sprachen**: **Jede Sprache** (folgt der Sprache, die du sprichst) oder **Nur Englisch** (auf Englisch etwas genauer).
  - **Einschalten · … herunterladen** sagt, wie viel heruntergeladen wird: das Modell und beim ersten Mal whisper.cpp selbst (ist schon alles vorhanden, schaltet die Auswahl von **Auf diesem Computer** die Erkennung sofort ein). Ein Balken zeigt den Download; **Abbrechen** stoppt ihn und schaltet die Spracherkennung auf dem Server aus.
  - Unter Linux lädt die App ein fertiges whisper.cpp herunter, das auf dem Prozessor läuft.
  - Auf einem Mac und überall, wo das fertige nicht läuft, baut die App whisper.cpp auf diesem Computer selbst. Dafür braucht es einen C++-Compiler und CMake (unter Debian oder Ubuntu: `sudo apt install build-essential cmake`; auf einem Mac: `xcode-select --install`, dann `brew install cmake`). Auf einem Mac wird es für die GPU des Macs (Metal) gebaut.
  - Ein eigenes whisper.cpp auf dem Computer (zum Beispiel eines, das für deine GPU gebaut wurde) wird unverändert verwendet.
  - **Eine NVIDIA-GPU** unter Linux: Für whisper.cpp gibt es dafür keinen fertigen Build. Sobald das Diktieren auf dem Prozessor funktioniert, baut die App deshalb im Hintergrund einen für die GPU, mit dem CUDA-Toolkit (`nvcc`) von NVIDIA.
    - Ein Balken zeigt den Fortschritt (es dauert 5 bis 20 Minuten); in der Zwischenzeit läuft das Diktieren auf dem Prozessor, danach auf der GPU.
    - Ohne das Toolkit weist ein Hinweis darauf hin, mit **Erneut prüfen**, sobald du es installiert hast. Schlägt der Build fehl, erscheint der Grund mit **Erneut versuchen**, und das Diktieren bleibt auf dem Prozessor.
  - Wenn alles bereit ist, steht dort: „Bereit: whisper.cpp … mit dem Modell Basis. Deine Stimme bleibt hier.“ Darunter steht, worauf es läuft, so wie whisper.cpp es beim letzten Mal gemeldet hat (sobald es bereit ist, probiert es eine Sekunde Stille aus): „Es läuft auf der GPU: Apple M2 Pro (Metal).“ oder „Es läuft auf dem Prozessor dieses Computers.“
  - Fällt die GPU aus (zum Beispiel wegen ihres Speichers), wird diese Aufnahme auf dem Prozessor verarbeitet, der Hinweis nennt den Grund, und die GPU wird ein paar Minuten später erneut versucht. **Testen** prüft, ob es antwortet und wie schnell. Ist etwas fehlgeschlagen, erscheint der Grund mit **Erneut versuchen**.
  - Wählst du bei eingeschalteter Erkennung ein anderes Modell, wird dieses Modell heruntergeladen.
- **Ein Dienst**: jeder Dienst mit der Speech-to-Text-Adresse von OpenAI (`/audio/transcriptions`): OpenAI selbst oder ein Server in deinem Netzwerk (Speaches, LocalAI, der Server von whisper.cpp, einer mit GPU). Aufnahmen werden an ihn gesendet.
  - **Einrichten** (danach **Bearbeiten**) in der Zeile des Dienstes öffnet ein Formular: **Adresse** (zum Beispiel `https://api.openai.com/v1`), **API-Key** (die meisten Server in deinem Netzwerk brauchen keinen) und **Modell** (`whisper-1`, wenn du kein anderes angibst).
  - **Speichern und einschalten** (danach **Speichern**); **Testen** in seiner Zeile, sobald er eingeschaltet ist; und **Key entfernen** in seinem **⋯**-Menü, sobald ein Key gespeichert ist. Ist ein Dienst einmal gespeichert, wechselt die erneute Auswahl von **Ein Dienst** sofort zu ihm.

Die Modelle, die whisper.cpp auf diesem Computer nutzen kann:

| Modell | Größe | Wie es hört |
| --- | --- | --- |
| **Winzig** | 74 MB | Am schnellsten; versteht ab und zu ein Wort falsch |
| **Basis** (Standard) | 141 MB | Schnell und für die meisten Diktate gut genug |
| **Klein** | 465 MB | Hört besser; auf einer CPU ein paar Sekunden pro Satz |
| **Mittel** | 1,4 GB | Hört am besten; ohne schnelle CPU langsam |

Eine Gruppe, **Auf diesem Computer**, listet mit ihrer Gesamtgröße auf, was whisper.cpp auf diesem Computer hinterlassen hat: whisper.cpp selbst („hier für Metal gebaut“ oder „für CUDA“, wenn die App es für eine GPU gebaut hat) und jedes Modell mit seiner Größe, das verwendete ist mit „in Verwendung“ markiert.

Ihre Menüs:

- Das **⋯**-Menü eines Modells hat **Entfernen** (wird das verwendete entfernt, schaltet sich die Spracherkennung auf dem Server nach deiner Bestätigung aus).
- **Alles entfernen** im **⋯**-Menü der Gruppe entfernt whisper.cpp und seine Modelle; es wird angezeigt, solange die Spracherkennung auf dem Server aus ist oder einen Dienst nutzt.

### Vorlesen

**[Vorlesen](/settings?s=voice&find=Read%20aloud)**: Der Lautsprecher an einer Antwort liest sie dir vor und lässt dabei den Code aus. Jeder Browser behält seine eigene Stimme und Geschwindigkeit (das (i) der Gruppe sagt das).

- **Spracheingabe**: **Automatisch** (die Stimme des Browsers für die Sprache, die du sprichst) oder jede Stimme, die dieser Browser hat, zuerst die für deine Sprache. Jede nennt ihre Sprache und „online“, wenn sie das Internet braucht.
- **Geschwindigkeit**: von 0,5× bis 2×.
- **Ausprobieren**: **Hörprobe abspielen** liest einen Satz mit dieser Stimme und Geschwindigkeit vor.

Wenn der Browser keinen Text vorlesen kann, steht das im Abschnitt.

## Eine Antwort vorlesen lassen

1. Zeige auf eine Antwort: Oben rechts erscheint ein Lautsprecher, neben der Kopieren-Schaltfläche.
2. Klicke darauf. Eine Leiste über dem Nachrichtenfeld zeigt **Vorlesen**, welcher Teil von wie vielen, und die ersten Wörter der Antwort.
3. In der Leiste kannst du das Vorlesen pausieren und fortsetzen oder es dort oder mit dem Lautsprecher stoppen.

![Die Leiste über dem Nachrichtenfeld mit „Vorlesen“, dem aktuellen Teil und den ersten Wörtern der Antwort](images/documents-voice-readaloud.webp)

Die Antwort wird als einfacher Text vorgelesen: Code wird ausgelassen, Links werden mit ihren Wörtern vorgelesen, Webadressen mit ihrer Website und Tabellen Zeile für Zeile. Startest du eine andere Antwort, wird die erste gestoppt, und wenn du die Unterhaltung verlässt, endet das Vorlesen. Der Lautsprecher erscheint, wenn du mit der Maus darauf zeigst; auf dem Smartphone liest dir der freihändige Modus Antworten vor („Lies mir die Antwort vor“).

## Freihändig mit der App sprechen

Der freihändige Modus ist für Momente gedacht, in denen du nicht auf den Bildschirm schauen kannst, etwa beim Gehen: Du sprichst, die App erledigt es und sagt, was sie getan hat, und hört dann wieder zu. Sie startet Sitzungen, gibt deine Worte an sie weiter, sagt, wie es ihnen geht, beantwortet ihre Genehmigungsanfragen und liest dir ihre Ergebnisse vor.

![Der freihändige Bildschirm: die Sitzung, der er folgt, der große runde Button mit „Zuhören…“ und das, was er gehört hat](images/documents-voice-handsfree.webp)

### Starten und beenden

- In einer Sitzung öffnet ihn die Kopfhörer-Schaltfläche im Nachrichtenfeld (**Freihändig**, neben dem Mikrofon) und folgt dieser Sitzung.
- Auf der Startseite öffnet dieselbe Schaltfläche ihn, ohne einer bestimmten Sitzung zu folgen.
- Im Suchfeld (Ctrl+K, ⌘K auf einem Mac) öffnet ihn auch die Aktion **Freihändig sprechen**.

Er füllt den Bildschirm, sagt „Ich höre zu“ und bittet das Gerät, den Bildschirm eingeschaltet zu lassen, solange er offen ist. Oben siehst du die Sitzung, der er folgt (oder „Mit Hydor sprechen“). Darunter siehst du in Anführungszeichen, was er gehört hat, und seine Antwort.

Der große runde Button zeigt, was gerade passiert: **Zuhören…**, **Wird bearbeitet…**, **Sprechen** oder **Pausiert: Zum Sprechen tippen**.

- Tippe auf den runden Button, während gesprochen wird, um es abzukürzen; zu anderen Zeiten pausierst du damit oder hörst weiter zu.
- Zum Beenden sagst du „Auf Wiedersehen“ (oder „Tschüss“, „Das war’s“, „Hör auf zuzuhören“, „Freihändig beenden“, „Beenden“) oder tippst oben rechts auf das Kreuz.

### Was du sagen kannst

- **Sitzung starten**: „Starte eine Sitzung, um mein Wochenende auf Kreta zu planen“. Sie startet so, wie es die Startseite täte: mit dem Programm, Modell, Aufwand, den Berechtigungen, dem Agenten und dem Projekt, die du dort zuletzt gewählt hast, in einem neuen Aufgabenordner (oder in dem Ordner, den du dort zuletzt gewählt hast). Ab dann folgt er dieser Sitzung.
- **Einer Sitzung etwas sagen**: „Sag ihr, sie soll metrische Einheiten verwenden“. Die Worte gehen als deine Nachricht an die Sitzung, der er folgt.
- **Fragen, wie es steht**: „Wie geht es meinen Sitzungen?“ Er sagt, was gerade arbeitet, was dich braucht und was gefragt wird und was zuletzt fertig wurde.
- **Das Ergebnis hören**: „Lies mir die Antwort vor“. Er sagt die letzte Antwort der Sitzung, der er folgt (oder, wenn er keiner folgt, der meistbeschäftigten oder letzten Sitzung). Eine lange Antwort kommt als Kurzfassung in drei bis fünf Sätzen; wird die App in einer anderen Sprache als Englisch angezeigt, kommt jede Antwort als Kurzfassung in dieser Sprache.
- **Eine Genehmigungsanfrage beantworten**: „Genehmigen“ oder „Ablehnen“, wenn die Sitzung, der er folgt (oder, wenn er keiner folgt, irgendeine Sitzung), auf ein einfaches Ja oder Nein wartet. Eine Frage, ein Plan oder ein Formular muss auf dem Bildschirm beantwortet werden, und er sagt dir das.
- **Die Arbeit stoppen**: „Stopp“ stoppt, was die Sitzung, der er folgt, gerade tut (der freihändige Modus wird dadurch nicht beendet).
- **Wechseln**: Nenne eine andere Sitzung („Lass uns über die Kreta-Reise sprechen“), und er folgt dieser.
- Frag nach der App oder nach etwas ganz anderem: Er antwortet kurz oder fragt nach, wenn er sich nicht sicher ist.

### Was er dir von sich aus sagt

- Wenn die Sitzung, der er folgt, fertig ist: „… ist fertig. Sag „Lies vor“, um die Antwort zu hören.“
- Wenn irgendeine Sitzung dich braucht: „… braucht dich: …“, dann „Sag Genehmigen oder Ablehnen“ bei einem einfachen Ja oder Nein, oder „Beantworte es auf dem Bildschirm“. Danach folgt er dieser Sitzung, sodass „Genehmigen“ sie beantwortet.
- Wenn irgendeine Sitzung mit einem Fehler stoppt: „… wurde mit einem Fehler gestoppt.“

Für diese Meldungen hört er auf zuzuhören und hört danach wieder zu. Sitzungen auf deinen anderen Computern werden nicht angesagt.

### Gut zu wissen

- Das Hilfsmodell versteht, was du sagst ([Einstellungen → Agenten → Modelle → Hilfsmodell](/settings?s=models&find=Helper%20model)). Ist es nicht erreichbar, funktionieren einfache Wörter trotzdem: „Status“, „genehmigen“ oder „ja“, „ablehnen“ oder „nein“, „stopp“, „vorlesen“, „starte …“; alles andere geht an die Sitzung, der er folgt, oder startet eine neue Sitzung, wenn er keiner folgt.
- Er antwortet in der Sprache, in der die App angezeigt wird (Einstellungen → Allgemein → Sprache), und hört in der Sprache zu, die du sprichst (Einstellungen → Spracheingabe), sonst in der Sprache der App.
- Er spricht mit der Stimme und Geschwindigkeit aus [Vorlesen](/guide/documents-voice#read-aloud).
- Er braucht einen Browser, der vorlesen kann, und eine Möglichkeit zuzuhören: die eigene Spracherkennung des Browsers (Chrome, Edge, Safari) oder die Spracherkennung auf dem Server. Die Kopfhörer werden nur dort angezeigt, wo es funktionieren kann.
  - Mit dem Server endet jede Äußerung nach anderthalb Sekunden Stille (höchstens eine halbe Minute), und er hört nach 15 Sekunden Stille wieder zu.
- Ist das Mikrofon nicht erlaubt oder gibt es keins, sagt er das einmal und pausiert: Erlaube es im Browser und tippe dann, um zuzuhören.

## Einen Agenten fragen

- „Wie bekomme ich eine ganze PDF-Seite auf den Bildschirm?“
- „Fülle das Formular ~/Downloads/visa-application.pdf mit meinen Angaben aus meinem Profil aus und frag mich nach dem Rest.“
- „Schreib das heutige Datum und meinen Namen auf die Linien in ~/Documents/permission-slip.pdf und kreuze Ja an.“
- „Nimm die Seiten 3 bis 5 aus ~/Documents/contract.pdf und speichere sie in einer eigenen Datei.“
- „Prüfe den Code in `src/app.ts:42` und sag mir, was er macht.“
- „Richte die Wortvorschläge jetzt ein, bevor ich tippe, und sag mir Bescheid, wenn sie bereit sind.“
- „Zeig bei den Wortvorschlägen nur die an, bei denen du dir sicherer bist, und nicht das nächste Wort.“
- „Sorge dafür, dass die Wortvorschläge nicht aus den Antworten von Agenten lernen, sondern nur, wenn ich es verlange.“
- „Pausiere das Lernen der Wortvorschläge und setze es heute Abend fort.“ / „Stoppe das Lernen, das gerade läuft.“
- „Nutzt das Lernen der Wortvorschläge die Grafikkarte? Wenn nicht, warum nicht?“ / „Lass die Wortvorschläge nur auf dem Prozessor lernen.“
- „Läuft das Sprachmodell für die Wortvorschläge? Wenn nicht, warum nicht?“
- „Schalte die Wortvorschläge nur in diesem Browser aus.“
- „Wie viele Tastenanschläge haben mir die Wortvorschläge erspart?“ / „Wie viele Tippfehler habe ich mit Tab korrigiert?“
- „Hör auf, Tippfehler zu markieren, aber behalte die grauen Wörter.“ / „Schlage keine Wörter innerhalb eines Textes vor.“
- „Schalte bei den Wortvorschlägen ‚Ganze Sätze korrigieren‘ ein.“ / „Kann dieser Computer ganze Sätze korrigieren? Wenn nicht, warum nicht?“
- „Vergiss die Wörter, bei denen ich gesagt habe, dass sie so bleiben sollen, wie ich sie getippt habe.“
- „Haben die Wortvorschläge schon an meinen Schreibstil angepasst, wie sicher sie sein müssen?“
- „Schalte die Spracherkennung auf diesem Computer ein, mit dem Modell Small.“
- „Nutze meinen Sprachserver unter http://192.168.1.20:8000/v1 für das Diktieren, mit dem Modell whisper-large-v3.“
- „Welche Whisper-Modelle sind auf diesem Computer, und wie viel Platz brauchen sie? Entferne die, die nicht benutzt werden.“
- „Läuft das Diktieren auf meiner GPU? Wenn nicht, warum nicht?“
- „Welche Bildmodelle nutzen Agenten jetzt für die meisten Bilder und für einfache, und was kostet ein Bild ungefähr mit jedem?“
- „Stell das Bildmodell für die meisten Bilder auf das günstigste um, das Bilder bearbeiten kann.“
- „Nimm Recraft V4.1 Flash für einfache Bilder.“
- „Richte die Bildwerkzeuge auf diesem Computer ein.“
- „Laufen die Bildwerkzeuge hier auf der Grafikkarte? Wenn eines auf der CPU läuft, warum?“
- „Mach ein flaches Icon von einem Fahrrad in #0f766e und #f59e0b, als Zeichnung, die scharf bleibt.“
- „Stell ~/data/sales.csv als monatliche Balken dar, 2025 gegen 2026, und beschrifte den Sprung im Frühling.“
- „Such drei kostenlose Fotos von Lissabons Straßenbahnen für meine Reisefolien, mit den Quellenangaben.“
- „Entferne den Hintergrund aus ~/Pictures/mug.jpg.“
- „Radiere den Mann links aus beach.jpg weg; wenn es verschmiert aussieht, lass ein Bildmodell das machen.“
- „Schneide ~/Pictures/team.jpg auf 16:9 zu, mach es etwas heller und verwische die Gesichter im Hintergrund.“
- „Kürze demo.mp4 auf den Teil von 0:12 bis 0:40, blende am Anfang ‚Unsere neue App‘ ein und mach auch ein GIF daraus.“
- „Entferne die Ähms und die langen Pausen aus interview.m4a, verringere das Hintergrundrauschen und mach es so laut wie einen Podcast.“
- „Hindere Agenten daran, Bilder zu erstellen.“
- „Welche Videomodelle machen Ton, und was kostet eine Sekunde mit jedem?“
- „Sorge dafür, dass Agenten Kling für Videos nutzen.“
- „Hindere Agenten daran, Videos zu erstellen.“
- „Welches Musikmodell nutzen Agenten, und was kostet ein Song?“
- „Nimm ElevenLabs v3 für Sprecherstimmen, mit der Stimme George.“
- „Hindere Agenten daran, Audio zu erstellen.“
