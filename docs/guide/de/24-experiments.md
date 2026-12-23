# Experimente

Experimente führt deine Trainings- und Evaluationsjobs für dich aus. Ein Job wartet auf eine GPU mit genug freiem Speicher auf einem deiner Computer (oder kommt in der Warteschlange eines Clusters an die Reihe), läuft von allein und wird als Aufzeichnung behalten. Die Aufzeichnung enthält den Code, die Hyperparameter, die Umgebung, das Log und die Metriken sowie das, was der Agent in Bereitschaft getan hat, wenn etwas schiefging.

Jedes Experiment (die Läufe, die du gemeinsam vergleichst) hat einen Titel, eine Beschreibung und eine Kategorie. Seine Seite zeigt die Läufe als Tabelle, ihre Metriken als Diagramme und welche Hyperparameter wichtig sind. Du kannst Läufe vergleichen oder eine Ergebnistabelle mit Signifikanztests für dein Paper erstellen.

Auch Agenten nutzen es: Bitte einen beliebigen Agenten, etwas auf einer freien GPU zu trainieren, und er startet hier einen Lauf.

![Die Seite „Experimente“: links die Experimente nach Kategorie, und der Tab „Charts“ eines Sweeps: die Kurven seiner sechs Läufe in gemeinsamen Diagrammen, jeder Lauf in einer eigenen Farbe](images/experiments.webp)

## Experimente öffnen

Klicke in der Leiste auf **Experimente** oder gehe zu [Experimente](/experiments).

![Die Übersicht der Experimente mit Läufen nach Status, dem Projektfilter links und der Warteschlange und den GPUs unter „Rechenleistung“](images/experiments-overview.webp)

### Der Rundgang

Wenn du die Seite zum ersten Mal öffnest, zeigt dir ein kurzer Rundgang für Neulinge bei Experimenten, wie alles funktioniert. Er erscheint, solange Tipps eingeschaltet sind, nach dem Willkommensrundgang.

- Eine Karte in einfachen Worten erklärt, was ein Experiment und ein Lauf sind.
- Danach leuchtet jeder Teil der Seite nacheinander mit einer eigenen Karte auf: **Neuer Lauf**, die Warteschlange und die GPUs, deine Experimente nach Kategorie, einen Lauf live verfolgen, Läufe vergleichen und Ergebnistabellen, mit Evaluationen gleich bewerten sowie einen Agenten die Arbeit erledigen lassen.
- Mit **Weiter** und **Zurück** navigierst du. **Fertig** beendet ihn, und mit **Überspringen** oder Esc schließt du ihn früher.
- **Rundgang zeigen** (die Kompass-Schaltfläche oben rechts auf der Seite) startet ihn jederzeit neu.

### Die Spalte

Auf dem Computer bleibt die linke Spalte sichtbar, wenn du Experimente, Evaluationen und Läufe öffnest.

- Wähle unter **Projekte** ein Projekt aus, um in der **Übersicht** nur dessen Läufe zu sehen. Mit **Alle Projekte** hebst du den Projektfilter auf. Wenn du das Projekt wechselst, wird das Suchfeld für Läufe geleert und der Statusfilter auf **Alle Läufe** zurückgesetzt.
- **Rechenleistung** bleibt unten in der Seitenleiste sichtbar und zeigt dir, wie viele Läufe aktiv sind und wie viele warten. Klicke auf **Rechenleistung**, um die Anzeigen für den GPU-Speicher ein- oder auszuklappen.
  - Eine Anzeige hat die Akzentfarbe, wenn einer deiner Läufe die GPU belegt.
  - Zeige auf eine, um zu sehen, wie ausgelastet sie ist und welcher Lauf sie belegt; klicke darauf, um diesen Lauf zu öffnen.
  - Wenn du die [GPU-Stunden der Agenten begrenzt](#what-agents-may-use-gpu-hours) und mehr als vier Fünftel des Limits verbraucht sind, weist eine Zeile unter den GPUs darauf hin: „Agenten: 92 von 100 GPU-Stunden in sieben Tagen“.
- Oben in der Seitenleiste durchsucht **Experiment finden** den Namen, den Titel, die Beschreibung und die Kategorie eines Experiments sowie seine Änderungen und Erkenntnisse. Die Suche berücksichtigt auch die Namen und Befehle der Läufe. Passen nur die Läufe zur Suche, siehst du die Zahl der Treffer („3 Läufe passen“).
- Wenn du ein Experiment, einen Lauf oder eine Evaluation öffnest, erscheint in der linken Spalte der Link **Übersicht**. Darüber kommst du zur Liste der Läufe zurück.
- Klicke auf **Evaluationen**, um deine Evaluationen und ihre neuesten Ergebnisse ein- oder auszuklappen (siehe [Evaluationen](#evaluations-keeping-score-the-same-way)).
- Klicke in der nach Kategorien gruppierten Liste auf ein Experiment, um es zu öffnen. Hier findest du auch die archivierten Experimente.

Die Experimente in der Spalte funktionieren so:

- Klicke auf eine Kategorie, um ihre Experimente ein- oder auszuklappen. Die Kategorie mit dem neuesten Lauf steht oben. Experimente ohne Kategorie stehen unter **Weitere Experimente**. Hat keines eine Kategorie, stehen sie unter **Experimente**.
- Jedes Experiment zeigt seinen Titel und darunter, wie viele Läufe es hat und wie viele davon laufen („6 Läufe · 1 läuft“) oder wann sein letzter Lauf war („23 Läufe · vor 2 Std.“).
- In einer Kategorie steht das Experiment mit dem neuesten Lauf zuerst.
- Experimente, die auf einem anderen aufbauen, stehen unter diesem Experiment (siehe [Auf anderen aufbauende Experimente](#experiments-built-on-others)). Der Baum enthält alle Experimente. Die Liste rückt sie höchstens zwei Stufen ein.
- **Läufe ohne Experiment** ist der letzte Eintrag, wenn es solche Läufe gibt.

### Die Übersicht

In der **Übersicht** sind die Läufe standardmäßig **Nach Status** gruppiert. Die Zahlen bei jedem Status und bei **Alle Läufe** berücksichtigen den Projektfilter und deine Suche. Wähle einen Status, um nur diese Läufe zu sehen. Mit **Alle Läufe** hebst du den Statusfilter auf.

- **Läuft gerade** zeigt aktive Läufe und, soweit bekannt, ihren Fortschritt, die geschätzte Restzeit, die Hauptmetrik und die GPUs.
- **Braucht dich** zeigt fehlgeschlagene oder verschwundene Läufe und solche mit dem Status **Wartet auf dich**.
- **In der Warteschlange** umfasst auch Läufe, die auf eine GPU warten oder noch nicht an der Reihe sind.
- **Abgeschlossen** umfasst beendete und angehaltene Läufe.

Wähle **Nach Projekt**, um die Experimente jedes Projekts zu sehen. Klicke auf die Überschrift eines Experiments, um seine Läufe ein- oder auszuklappen.

Mit **Lauf finden** suchst du nach Projekt, Experiment, Laufname, Befehl, Metrik, Tag, Status oder Ausführungsort. Klicke auf eine Zeile, um den Lauf zu öffnen. Zum Vergleichen hake die Kästchen neben den Läufen an und wähle **Vergleichen**.

Klappe unten auf der Seite **Experimente** auf, um für jedes Experiment eine Karte zu sehen. Klicke auf eine Karte, um das Experiment zu öffnen.

Klappe **Neueste Läufe** auf, um die gefilterten Läufe als Tabelle zu sehen. Für die Tabelle gelten dieselben Projekt- und Statusfilter und dasselbe Suchfeld **Lauf finden** in der Werkzeugleiste wie für die gruppierten Läufe. Klicke zum Sortieren auf eine Spaltenüberschrift, blättere durch die Seiten oder klappe einen Lauf auf, um frühere Versuche zu sehen.

Solange es noch keine Läufe gibt, erklärt die Seite, was Experimente ist, mit **Neuer Lauf** oder „Bitte einen beliebigen Agenten: ‚Trainiere das auf einer freien GPU und sag mir Bescheid, wenn es fertig ist‘“.

Startet ein Agent in einer Antwort mehrere einzelne Läufe, siehst du unter **Experimentläufe** auf einen Blick, wie viele laufen, warten, fertig sind, fehlgeschlagen sind oder angehalten wurden. Klappe die Zusammenfassung auf, um die Namen der Läufe, die bisherige Laufzeit aktiver Läufe, gemeldete Metriken und Gründe für Wartezeiten oder Fehler zu sehen. Warten mehrere Läufe aus demselben Grund, erscheint er nur einmal. Wähle eine Zeile, um den Lauf zu öffnen. Ein einzelner Lauf öffnet sich direkt. Sweeps und Freigaben funktionieren wie gewohnt.

![Die aufgeklappte Zusammenfassung „Experimentläufe“ in der Antwort eines Agenten mit der Anzahl der Läufe je Status und einer Zeile pro Lauf](images/experiments-session.webp)

## Die Seite eines Experiments

Öffne ein Experiment in der nach Kategorien geordneten Liste links oder über eine Karte unter **Experimente** in der **Übersicht**.

- Oben siehst du die Kategorie, den Namen, den du unter **Experiment** eingegeben hast, den Titel und die Beschreibung. Auf dem Computer steht dort auch, wann der letzte Lauf war. Mit **Mehr** liest du eine längere Beschreibung über die ersten zwei Zeilen hinaus.
- Bei Experimenten mit Namen zeigt der Tab **Erkenntnisse** die Verbindung zu anderen Experimenten (siehe [Experimente, die auf anderen aufbauen](#experiments-built-on-others)). **Baut auf** führt zum übergeordneten Experiment. Unter **Änderungen:** und **Gelernt:** steht, was festgehalten wurde. Unter **Darauf aufgebaut:** findest du Links zu den Experimenten, die darauf aufbauen. Jeder Eintrag erscheint, wenn es dazu etwas gibt.
- Im selben Tab findest du Erkenntnisse, die sich auf einen Lauf des Experiments oder eine Ergebnistabelle aus seinen Läufen stützen.
  - Du siehst die vollständige Aussage, was daraus gelernt wurde und die Bewertung (**Bestätigt**, **Widerlegt**, **Unklar** oder **Offen**), wie im [Memory](/guide/memory) des Projekts.
  - Zuerst siehst du die drei neuesten Erkenntnisse. Mit **N mehr** blendest du die übrigen ein. Ersetzte Erkenntnisse erscheinen nicht mehr in der Liste. Klicke auf eine Erkenntnis, um sie im Memory zu öffnen.
  - Gibt es noch keine Erkenntnisse, steht dort „Noch keine Erkenntnis sagt, was dieses Experiment gezeigt hat“. Wenn Memory aktiv ist und mindestens ein erfolgreicher, nicht archivierter Lauf vorliegt, öffnet **Agenten bitten, sie zu schreiben** einen Entwurf, den du abschicken kannst.
- Klicke im Tab **Läufe** auf die Zahl über der Tabelle, etwa **+ 6 frühere Versuche**. So erscheinen [frühere Versuche](#the-runs-table) in eigenen Zeilen. Ein weiterer Klick klappt sie wieder ein.
- Über die Schaltfläche ⋯ rechts öffnest du **Dieses Experiment**.

Das ⋯-Menü bietet:

- **Titel und Beschreibung bearbeiten** und **Erneut schreiben** (siehe [Titel, Beschreibungen und Kategorien](#titles-descriptions-and-categories)).
- **Neuer Lauf in diesem Experiment** und **Neuer Sweep in diesem Experiment**.
- **Tabelle erstellen** (aus den abgeschlossenen Läufen: siehe [Ergebnistabellen für dein Paper](#results-tables-for-your-paper)).
- **Die letzten 6 vergleichen** und **Alle auswählen** (setzt bei jedem Lauf ein Häkchen).
- **Dieses Experiment archivieren** (nicht, solange Läufe davon aktiv sind).

Wenn du ein Experiment archivierst, verschwindet es aus der Liste und der **Übersicht**. Dabei wird nichts gelöscht. Öffne **Archiviert · N** in der Spalte (auf dem Smartphone unter **Experimente**) und wähle **Wiederherstellen**. Auch wenn du darin einen Lauf startest, erscheint das Experiment wieder. Auf dem Smartphone führt der Pfeil neben dem Titel zurück.

Unter dem Kopfbereich findest du **Läufe** (mit der Anzahl der Läufe), **Erkenntnisse** (bei Experimenten mit Namen), **Diagramme** und **Hyperparameter** (sobald sich mindestens zwei Läufe in einem Hyperparameter unterscheiden). Auf diesem Gerät öffnet sich beim nächsten Mal der zuletzt gewählte Tab.

### Die Lauftabelle

Klicke im Tab **Läufe** auf eine Zahl, um nach dem zugehörigen Status zu filtern. **Läuft** zählt auch gerade startende Läufe, **Warten** auch Läufe in der Warteschlange. Weitere Optionen sind **Fehlgeschlagen oder verloren**, **Fertig** und **Angehalten**. Mit **Alle Läufe** hebst du den Statusfilter auf.

![Der Tab „Ausführungen“: eine Zeile pro Lauf mit Status, Metrikspalten, Hyperparametern, Laufzeit und Start, ein Lauf mit Stern steht zuerst](images/experiments-runs.webp)

Wähle **Liste** für eine kompakte Ansicht der wichtigsten Metriken oder **Tabelle** für Spalten mit Metriken und Hyperparametern.

- Neben dem Stern und dem Namen eines Laufs steht sein Status. Soweit bekannt, siehst du hier auch den Fortschritt, die geschätzte Restzeit und den Grund für eine Wartezeit oder einen Fehler.
- In der **Tabelle** steht in jeder Metrikspalte der letzte Wert. Der beste Wert der Spalte ist fett markiert. Jeder Hyperparameter hat ebenfalls eine Spalte.
- **Laufzeit** und **Begonnen** zeigen, wie lange der Lauf gedauert hat und wann er gestartet ist.
- Die Spalte **Wo** erscheint, wenn die Läufe des Experiments an mehreren Orten ausgeführt werden.

Läufe mit Stern stehen oben. Innerhalb der markierten und unmarkierten Läufe kommen die aktiven zuerst, dann die wartenden in der Reihenfolge der Warteschlange und danach die beendeten, die neuesten zuerst. Klicke auf eine Spaltenüberschrift, um danach zu sortieren. Bei einer Metrik steht beim ersten Klick der beste Wert oben. Ein zweiter Klick kehrt die Reihenfolge um, ein dritter stellt die Standardsortierung wieder her. Auf breiten Bildschirmen kannst du die Tabelle seitlich scrollen. Namen und Kontrollkästchen bleiben dabei sichtbar.

- **Versuche.** Ein Lauf, der fehlgeschlagen ist, verloren ging oder angehalten und erneut gestartet wurde, teilt sich eine Zeile mit dem späteren Lauf: dem neuesten, mit einem Chip wie **4. Versuch**.
  - Er gilt als erneut gestartet, wenn du **Erneut ausführen** verwendet hast, wenn ein Agent angegeben hat, welchen Lauf er ersetzt, oder wenn nach dem Ende genau derselbe Befehl, derselbe Ordner, derselbe Seed und dieselben Einstellungen eingereiht wurden. Wohin die Läufe schreiben und von welchem Checkpoint sie weitermachen, zählt nicht.
  - Tippe auf den Chip, um die früheren Versuche darunter aufzuklappen, jeweils mit ihrem Status und in wenigen Worten dem Grund, warum sie endeten; tippe erneut, um sie zuzuklappen.
  - Ein abgeschlossener Lauf, der erneut ausgeführt wird, ist eine Wiederholung, kein Versuch: Beide behalten ihre Zeilen.
- **Sterne.** Tippe auf den Stern links von einem Lauf, um die Läufe zu markieren, die zählen. Läufe mit Stern stehen zuerst und kommen in den Diagrammen als Erste. Die Seite eines Laufs hat denselben Stern.
- **Notizen.** Klappe die Notiz unter dem Namen eines Laufs auf, um den ganzen Text zu lesen. Stammt sie von einem Agenten, beginnt sie mit **Agent:**. Schreiben oder bearbeiten kannst du sie auf [der Seite des Laufs](#a-runs-page).

Die Zahlen berücksichtigen deine Suche und die Filter **Wo**, **Mit Stern**, **Auch frühere Versuche** und **Archiviert**. Jede Zahl gibt an, wie viele Hauptzeilen zum jeweiligen Status passen. Frühere Versuche zählen einzeln, wenn sie in eigenen Zeilen stehen.

- **Lauf finden** durchsucht die Namen, Notizen, Befehle und Tags der Läufe (ein Treffer in einem früheren Versuch klappt seine Zeile auf).
- Wähle unter **Filtern** einen **Status**, etwa **Alle Läufe** oder **Aktive und wartende Läufe**. Bei Läufen an mehreren Orten kannst du nach **Wo** filtern. Weitere Optionen findest du unter **Anzeigen**.
  - **Mit Stern**;
  - **Auch frühere Versuche** (jeder Lauf in einer eigenen Zeile, auch in den Diagrammen und bei Hyperparameter);
  - **Archiviert** (die beiseitegelegten Läufe, jeweils mit **Wiederherstellen**).

  Solange eine Suche oder ein Filter aktiv ist, hebt **× N angezeigt** ihn auf.
- Lege in der **Tabelle** unter **Spalten** fest, welche Metriken und Hyperparameter du sehen willst. Über das Suchfeld findest du eine Spalte. **Unterscheidet sich** kennzeichnet Hyperparameter, deren Werte zwischen den Läufen variieren. **Zurücksetzen** stellt die Standardspalten wieder her. Jedes Experiment behält seine Auswahl auf diesem Gerät.

Klicke auf eine Zeile, um den Lauf zu öffnen. Setze Häkchen, um Läufe zu vergleichen oder auf mehrere gleichzeitig etwas anzuwenden (siehe [Läufe vergleichen](#compare-runs)). Die Tabelle zeigt 50 Zeilen; **N weitere anzeigen** zeigt den Rest.

Archivierst du einen Lauf, verschwindet er aus der normalen Tabelle und ihren Statuszahlen sowie aus den Diagrammen und Spaltenstatistiken. Über **Filtern** → **Archiviert** siehst du archivierte Läufe. Archiviere einen Lauf über sein ⋯-Menü oder die Leiste unten.

- Eine archivierte Zeile nimmt ihre früheren Versuche mit.
- Ein Lauf, der noch nicht beendet ist, wird nicht archiviert: Halte ihn zuerst an.
- Ergebnistabellen, die du schon erstellt hast, zählen weiter die Läufe, die sie gezählt haben, und eine neue des Experiments lässt archivierte Läufe weg.

### Diagramme

Der Tab **Diagramme** zeichnet jede Metrik, die die Läufe ausgeben, über die Schritte, je ein Diagramm, mit einer Linie pro Lauf.

Links (auf einem Smartphone über den Diagrammen) stehen die Läufe in den Diagrammen: **In den Diagrammen** mit der Anzahl („6 von 23“), dann jeder Lauf des Experiments. Ein farbiger Punkt bedeutet, dass er angezeigt wird, ein leerer Ring, dass nicht. Klicke auf einen Lauf, um ihn ein- oder auszublenden.

- Bis zu 8 Läufe werden gleichzeitig angezeigt („Bis zu 8 Läufe werden gleichzeitig angezeigt: blende zuerst einen aus“).
- Ein Lauf behält seine Farbe, solange er angezeigt wird, egal was du sonst aus- oder einblendest, sodass du einen Lauf durch deine Änderungen hindurch verfolgen kannst. Dieselbe Farbe kennzeichnet ihn in der Lauftabelle.
- Das ⋯-Menü (**Welche Läufe angezeigt werden**) bietet **Die letzten 8 anzeigen**, **Die besten 8 anzeigen** (nach der Hauptmetrik des Experiments), **Ausgewählte Läufe anzeigen** (die, die du in der Tabelle angehakt hast) und **Alle ausblenden**.
- Zunächst werden die Läufe mit Stern angezeigt, dann die ersten Läufe mit Kurven, insgesamt 8.
- Archivierte Läufe bleiben hier und bei **Hyperparameter** außen vor, ebenso frühere Versuche, es sei denn, **Filtern** → **Auch frühere Versuche** ist aktiviert.
- Jedes Experiment behält seine Auswahl auf diesem Gerät.

Die Diagramme sind nach dem Anfang des Metriknamens in Abschnitte gegliedert:

- **dev** (oder val, validation, eval, test …) und **train**;
- jedes andere Präfix, das zwei oder mehr Metriken vor einem Schrägstrich teilen (`eval/…`);
- **Metriken**, für die, die aussagen, wie gut ein Lauf abschneidet;
- **Andere**, für den Rest (zugeklappt, bis du ihn öffnest).

Klicke auf den Namen eines Abschnitts, um ihn zu- oder aufzuklappen. Über den Diagrammen:

- **Metrik finden** zeigt nur die Diagramme, deren Name enthält, was du eintippst, in jedem Abschnitt.
- **Glättung**: ein Regler von 0 (die Kurven unverändert) bis 0,99, ein gleitender Durchschnitt, wie ihn TensorBoard und Weights & Biases zeichnen; die Rohkurve bleibt blass im Hintergrund.
- **Diagrammoptionen** (die Schaltfläche mit den Reglern): **X-Achse** (**Schritt** oder eine andere Metrik, die nur wächst, etwa Tokens oder Zeit), **Logarithmische Skala** und **Ausreißer ignorieren** (der Bereich eines Diagramms richtet sich nach den meisten Werten statt nach einer einzelnen Spitze). Sie werden auf diesem Gerät für alle Diagramme gespeichert.

Zeige auf ein Diagramm, um den Wert jedes Laufs bei diesem Schritt abzulesen. Mit einer Maus ziehst du über ein Diagramm, um hineinzuzoomen; doppelklicke darauf (oder wähle **Zoom zurücksetzen**), um zurückzukehren. Auf einem Touchscreen zeigt ein Tippen oder Ziehen über das Diagramm die Werte. **Größer**, oben rechts an einem Diagramm, öffnet es groß, mit einer Tabelle mit **Zuletzt**, **Am besten**, **Min** und **Max** jedes Laufs.

### Hyperparameter

Der Tab **Hyperparameter** zeigt, wie die Hyperparameter der Läufe mit einer Metrik zusammenhängen, und so liest du einen Sweep.

![Der Tab „Hyperparameter“ eines Sweeps: der beste Lauf, parallele Koordinaten über die Hyperparameter und ein Balken für jeden Hyperparameter, der wichtig ist](images/experiments-hyperparameters.webp)

Wähle die Metrik (zunächst die Hauptmetrik) und ob jeder Lauf nach seinem **Zuletzt**- oder seinem **Am besten**-Wert zählt; die Seite sagt, ob für sie niedriger oder höher besser ist. Wenn die Läufe ein Sweep sind, sagt das eine Zeile: „Ein Sweep aus 12 Läufen · jede Kombination · 9 fertig · 2 laufen · 1 vorzeitig angehalten · vorzeitig angehalten bei dev_loss“. Darunter:

- **Am besten**: Lauf: „Bestes dev_bpb“, sein Wert, der Lauf und die Werte der Hyperparameter, die sich unterscheiden. Klicke darauf, um den Lauf zu öffnen.
- **Parallele Koordinaten**: eine Linie für jeden Lauf über die Hyperparameter (die wichtigsten zuerst, bis zu 8) und, zuletzt, die Metrik. Je kräftiger die Linie, desto besser schnitt der Lauf ab. Zeige auf eine Linie, um zu sehen, welcher Lauf es ist; klicke darauf, um den Lauf zu öffnen.
- **Welche Hyperparameter wichtig sind**: ein Balken für jeden Hyperparameter, der sich unterscheidet, der stärkste zuerst (mehr dazu unten).
- **Jeder Hyperparameter gegen** die Metrik: ein Diagramm für jeden, ein Punkt pro Lauf, der beste umkreist (auf einer logarithmischen Skala, wenn die Werte weit auseinanderliegen, wie bei Lernraten).

Am Ende stehen **Tabelle erstellen** und **Die besten 6 vergleichen**.

Die Balken von **Welche Hyperparameter wichtig sind** liest du so:

| Art des Werts | Die Zahl | Was sie aussagt |
| --- | --- | --- |
| Eine Zahl | ρ, von −1 bis 1 | Wie ihre Reihenfolge mit der der Metrik zusammenhängt. Ein Balken links von der Mitte bedeutet, dass ein höherer Wert mit einer niedrigeren Metrik einhergeht; die Worte sagen „höher ist besser“ oder „niedriger ist besser“. |
| Alles andere (ein Name, wahr oder falsch) | η, von 0 bis 1 | Wie stark sich die Gruppen unterscheiden, mit „am besten:“ und dem Wert, dessen Läufe im Durchschnitt am besten abschnitten. |

- Unter den Balken steht, aus wie vielen Läufen sie berechnet wurden.
- Es ist eine Korrelation, kein Beweis für eine Ursache: Andere Hyperparameter ändern sich gleichzeitig, und bei wenigen Läufen kann ein Balken zufällig entstehen.
- Ein Hyperparameter, der in jedem Lauf gleich ist oder den weniger als 3 Läufe haben, wird weggelassen.

## Einen Lauf starten

1. Klicke oben rechts auf [**Neuer Lauf**](/experiments?new=1).
2. Gib den **Befehl** ein, so wie du ihn in seinem Ordner eingeben würdest: `python train.py --lr 3e-4`.
3. Wähle den **Ordner**, in dem er läuft, und den **Ausführungsort**: **Dieser Computer**, einer deiner anderen Computer, ein Cluster oder Hugging Face Jobs (siehe [Wohin Läufe gehen](#where-runs-go)).
4. Lege die **GPUs** fest, die er braucht (0 führt ihn ohne GPU aus), und den **Freien Speicher je GPU (GB)**.
   - Bleibt das Feld leer, wartet er auf eine GPU, die niemand nutzt.
   - Ist es ausgefüllt, darf er sich eine GPU mit anderen Läufen von dir teilen, wenn sein Speicher passt (siehe [Wie die Warteschlange auswählt](#how-the-queue-chooses)).
   - Bei Hugging Face Jobs wählst du stattdessen seinen **Flavor** und das **Zeitlimit (Stunden)**, und es wird angezeigt, was der Lauf kosten darf (siehe [Hugging Face Jobs](#hugging-face-jobs)).
5. Gib ihm einen **Namen**, wenn du möchtest (sonst der Name seines Skripts), und ein **Experiment**: Die Läufe eines Experiments werden gemeinsam aufgelistet, dargestellt und verglichen (das Feld schlägt die vor, die du hast).
6. **Starten** legt fest, wann er losgeht: **Wenn eine GPU frei ist** oder **Heute Abend** (siehe [Läufe, die auf die Nacht warten](#runs-that-wait-for-the-night)). Klicke dann auf **Starten** (oder [probiere es zuerst aus](#try-it-first)).

![Das Fenster „Neuer Lauf“: der Befehl, der Ordner, der Ausführungsort, die GPUs, der Startzeitpunkt, ein Name und ein Experiment, mit „Weitere Optionen“ zugeklappt am unteren Rand](images/experiments-new-run.webp)

**Weitere Optionen** enthält den Rest:

- **Hyperparameter**: Zeilen der Form name=wert (`lr=3e-4`), die beim Lauf gespeichert, als Spalten in der Lauftabelle seines Experiments angezeigt und in Tabellen verglichen werden.
  - Hyperparameter im Befehl selbst werden automatisch gelesen: `--name wert`, `--name=wert` und Wörter der Form `name=wert` nach dem Programm (so wie Hydra sie nimmt).
  - Ein Flag, das nur sagt, wohin der Befehl schreibt oder von welchem Checkpoint er weitermacht (`--out outputs/a`, `--resume last.pt`), wird nicht als Hyperparameter gelesen.
  - `{name}` im Befehl übernimmt den Wert eines Hyperparameters.
- **Seed** (`{seed}` im Befehl übernimmt ihn; `--seed` im Befehl wird ebenfalls gelesen), **Priorität** (höher kommt zuerst) und **Zeitlimit (Stunden)** (danach wird er angehalten).
- **Zum Weitermachen nach einem Stopp**: der Befehl, der vom letzten Checkpoint des Laufs weitermacht, etwa `python train.py --resume outputs/a/last.pt`, und darunter **So viele Sekunden vor einem Stopp warnen** (30, wenn du es nicht änderst, 5 bis 600). Siehe [Anhalten und weitermachen](#stopping-and-carrying-on).
- **Eine GPU für sich allein** (für einen Lauf, der GPUs braucht): Kein anderer Lauf von dir nutzt seine GPUs, solange er läuft, egal wie viel Speicher er verlangt. Nützlich, wenn du die Geschwindigkeit misst.
- **Metrikdatei**: eine Datei, in die der Lauf Metriken als JSON-Zeilen schreibt, zusätzlich zu dem, was er ausgibt.
- **Bewertungen pro Beispiel**: eine Datei mit Bewertungen pro Beispiel (siehe [Ergebnistabellen für dein Paper](#results-tables-for-your-paper)).
- **Benachrichtige mich**: **Bei Abschluss** und **Bei Fehlern** (beides aktiv, solange du die Häkchen nicht entfernst) und **Wenn eine Metrik einen Schwellenwert überschreitet** („val_acc > 0.9“).
- **Überwachung durch einen Agenten**: siehe [Der Agent auf Abruf](#the-agent-on-call).
- Auf einem SLURM-Cluster: **Prozessoren**, **Arbeitsspeicher (GB)** und **Partition**.

Der neue Lauf öffnet sich, sodass du zusehen kannst, wie er startet. Um einen Lauf zu einem Experiment hinzuzufügen, das du gerade ansiehst, nutze **Neuer Lauf in diesem Experiment** in seinem ⋯-Menü: **Experiment** ist bereits ausgefüllt. Kurz nach dem ersten Lauf eines Experiments gibt ihm das Hilfsmodell einen Titel, eine Beschreibung und eine Kategorie (siehe [Titel, Beschreibungen und Kategorien](#titles-descriptions-and-categories)).

## Erst ausprobieren

Vor einem langen Lauf führt **Erst ausprobieren** (neben **Starten** in „Neuer Lauf“, für einen Befehl auf diesem Computer) denselben Befehl im selben Ordner und mit derselben Umgebung 90 Sekunden lang aus und stoppt ihn dann. Bei einem Sweep wird die erste Kombination ausprobiert. Der Versuch wartet wie der echte Lauf in der Schlange auf eine GPU; **Stoppen** beendet ihn vorzeitig, ebenso das Schließen des Fensters.

Das Fenster nennt dann in wenigen Zeilen:

- ob der Befehl läuft (bei einem fehlgeschlagenen Versuch wird gezeigt, wo es zuerst schiefging);
- wie viel GPU-Speicher höchstens belegt war und was das für **Freier Speicher je GPU (GB)** bedeutet (ein Zehntel mehr, auf ganze GB aufgerundet);
- wie lange der ganze Lauf dauern dürfte, wenn die Ausgabe zeigt, wie weit es noch ist (ein Fortschrittsbalken oder „step 40/5000“); ein Versuch, der bis zum Ende lief, dauerte etwa so lange wie der ganze Lauf.

**Diese verwenden** trägt diesen Speicher und ein Zeitlimit (die Schätzung plus ein Viertel) in die Felder ein.

Während des Versuchs findet der Befehl `HYDOR_TRY=1` und `HYDOR_TRY_SECONDS` in seiner Umgebung. Ein Skript, das sie liest, kann Langwieriges überspringen oder früher aufhören (dann dauert der ganze Lauf länger als ein Versuch, der bis zum Ende lief).

- Ein Versuch führt den echten Befehl im echten Ordner aus, also schreibt er die echten Ausgabe- und Checkpoint-Dateien des Befehls.
- Ein Versuch ist kein Ergebnis: Er taucht nicht in den Listen und Tabellen der Experimente und nicht in der Morgenmeldung auf und benachrichtigt niemanden. Seine Seite gibt es trotzdem weiter, mit ihrem Log.

Das Gelernte wird gemerkt: Wenn du denselben Befehl das nächste Mal im selben Ordner startest (die Zahlen darin dürfen abweichen), zeigt **Freier Speicher je GPU (GB)**, was er beim letzten Mal höchstens belegt hat, und ein Agent, der ihn startet, bekommt es gesagt.

## Wie die Warteschlange entscheidet

Ein Lauf durchläuft diese Zustände, von der Warteschlange bis zu seinem Ende:

```mermaid
flowchart TD
  A[Du oder ein Agent stellt einen Lauf in die Warteschlange] --> B{Worauf wartet er?}
  B -- eine freie GPU --> C[Wartet auf eine GPU]
  B -- die Nacht --> D[Wartet auf die Nacht]
  B -- Agenten haben ihr Limit erreicht --> E[Wartet auf dich]
  C --> F[Läuft]
  D --> F
  E -- Laufen lassen oder wieder Platz --> F
  F --> G{Wie endet er?}
  G -- Exit-Code 0 --> H[Fertig]
  G -- ein Fehler --> I[Fehlgeschlagen]
  G -- du oder eine Regel stoppt ihn --> J[Angehalten]
  G -- sein Prozess ist weg --> K[Nicht mehr vorhanden]
  K -- er kann weitermachen --> A
  J -- Erneut ausführen --> A
  I -- Erneut ausführen --> A
```

Jeder Zustand wird unten beschrieben, dazu, was entscheidet, wann ein Lauf die Warteschlange verlässt.

### Wer zuerst drankommt

- **Priorität und Alter.** Jobs gehen nach Priorität, dann nach Alter. Ein Job, der GPUs braucht, bekommt solche mit genug freiem Speicher: zuerst eine leere, dann die mit dem meisten Platz.
- **Warten.** Solange nicht genug GPUs frei sind, wartet ein Job und sagt, warum: „Wartet auf 1 GPU mit 20 GB frei: Am meisten ist jetzt frei mit 12 GB, auf GPU 2; deine anderen Läufe belegen GPU 0“.
  - Wenn ein anderes Programm Speicher auf einer GPU belegt, nennt der Grund es: „ein anderes Programm (ollama) belegt 9 GB auf GPU 2“.
  - Ein kleinerer Job dahinter darf zuerst starten, wenn frei ist, was er braucht.
- **Jobs ohne GPU** starten sofort, einige gleichzeitig. Wie viele, legst du in [Wohin Läufe gehen](#where-runs-go) fest (anfangs die Hälfte der Threads des Computers, von 1 bis 16).
- **Zu viele GPUs.** Ein Job, der mehr GPUs verlangt, als der Computer hat, oder eine auf einem Computer ohne NVIDIA-GPUs, schlägt sofort fehl und sagt das.

### Eine GPU teilen

Ein Job, der angibt, wie viel Speicher er braucht (**Freier Speicher je GPU (GB)**), darf auf eine GPU, auf der schon deine anderen Läufe sind, wenn der Speicher reicht. Es zählt:

- der Speicher der Karte,
- abzüglich dessen, was belegt ist oder was diese Läufe angefordert haben (je nachdem, was mehr ist, da ein gerade gestarteter Lauf seinen Speicher noch nicht belegt hat),
- abzüglich einer Reserve von 1 GB oder 5 % der Karte (je nachdem, was mehr ist).

Drei Läufe, die je 7 GB brauchen, passen auf eine 24-GB-Karte, ein vierter wartet.

- Ein Job, der nicht angibt, wie viel er braucht, bekommt eine GPU für sich allein, und nichts gesellt sich dazu. Dasselbe gilt für einen mit eingeschaltetem **Eine GPU für sich allein**.
- Schalte das Teilen in [Wohin Läufe gehen](#where-runs-go) aus, damit jede GPU nur einen Lauf zur Zeit bekommt.
- Läufe auf einem Cluster oder über reines SSH werden nicht geteilt. Ein Lauf, der an einen anderen deiner Computer geschickt wird, folgt der Einstellung dieses Computers.

### Langes Warten

Ein Job, der 20 Minuten auf GPUs gewartet hat, ist als Nächster dran. Bis er startet, nimmt kein Job hinter ihm eine GPU, die er nutzen könnte, es sei denn, dieser Job hat ein **Zeitlimit (Stunden)**, das vor dem frühesten Zeitpunkt endet, zu dem alle GPUs, auf die er wartet, frei sein könnten.

- Die anderen sagen „Wartet hinter „big training“, das 4 GPUs braucht und seit 2 h wartet“.
- Ein Job mit höherer Priorität kommt weiterhin zuerst dran, und Jobs ohne GPU werden nicht aufgehalten.
- Für einen Job, für den andere Programme zu wenige GPUs übrig lassen, wird nichts freigehalten.
- Nach 6 Stunden Warten erhältst du eine Meldung, etwa „„big training“ wartet seit 6 Stunden auf 4 GPUs“, die den Lauf öffnet (eine für einen ganzen Sweep).

### Ungefährer Start

Der Grund eines wartenden Jobs endet mit einer Uhrzeit nach deiner eigenen Uhr: „Etwa 14:20, wenn „trainer“ enden dürfte“. Sie wird daraus berechnet, wie weit die Läufe sind, die belegen, was er braucht (so, wie sie es ausgeben), oder aus deren Zeitlimits.

- Wenn ein Zeitlimit die Zeit liefert, steht das dabei: „Etwa 14:20 spätestens, wenn „trainer“ sein Zeitlimit erreicht“, denn der Lauf kann gut früher enden.
- Wenn beides fehlt, heißt es „Nicht absehbar: Diese Läufe sagen nicht, wie weit sie noch müssen“.
- Sie wird etwa einmal pro Minute neu berechnet und ist eine Schätzung: Ein Lauf kann länger dauern.

### Was ein Lauf sieht

- Er sieht nur seine eigenen GPUs (CUDA_VISIBLE_DEVICES); einer ohne GPU sieht keine.
- Er erhält HYDOR_RUN (seine ID), HYDOR_RUN_DIR (sein Ordner), HYDOR_SEED und HYDOR_GRACE_SECONDS (die Sekunden zwischen der Warnung und einem harten Stopp).
- Auf diesem Computer und deinen anderen Computern erhält er auch HYDOR_NOTIFY_FILE: eine Datei, in die er Zeilen schreiben darf, um der Sitzung, die ihn gestartet hat, etwas mitzuteilen (siehe [Benachrichtigungen](#notifications)).
- Python gibt sofort aus (PYTHONUNBUFFERED), sodass sein Log laufend mitwächst.

### Wenn die App neu startet

Läufe laufen in tmux weiter (oder im Hintergrund, wo es kein tmux gibt), wenn die App neu startet oder aktualisiert wird. Sobald die App zurück ist, findet sie sie wieder, liest, was sie inzwischen ausgegeben haben, und sieht, welche beendet sind. Ein Lauf, dessen Prozess weg ist, wird als **Nicht mehr vorhanden** markiert (und, wenn er angibt, wie er weitermacht, wieder gestartet: siehe [Stoppen und Weitermachen](#stopping-and-carrying-on)).

Wenn du einen lokalen Lauf während des Starts stoppst, wartet Hydor kurz, bis dessen eigene Shell bereit ist. Läuft der Start noch, kannst du den Stopp erneut versuchen.

Lokale Läufe in getrennten Hydor-Datenordnern bleiben unabhängig, auch bei langen Ordnerpfaden, und werden nach einem Backend-Neustart weiter erfasst.

## Läufe, die auf die Nacht warten

Wenn deine GPUs tagsüber auch für deine eigene Arbeit oder für Dienste da sind, die schnell bleiben müssen, schicke alles, was warten kann (Kontrollläufe, breitere Sweeps, Ideen, die einen Versuch wert sind), in die Nacht.

Ein Nachtlauf startet nur in den Nachtstunden des Computers, auf dem er läuft, und nur, wenn keiner deiner anderen Läufe dort auf dasselbe wartet (eine GPU oder einen Platz unter den Läufen ohne GPU): Diese kommen immer zuerst dran, gleich welche Prioritäten gelten. Bis dahin steht dort **Wartet auf die Nacht (ab 23:00)**, und die Warteschlange zählt diese Läufe gesondert.

### Die Stunden

In [Wohin Läufe gehen](#where-runs-go) stellst du **Nacht von** eine Uhrzeit **An** eine andere ein, 23:00 bis 07:00, sofern du sie nicht änderst (eine Nacht darf über Mitternacht gehen).

- Sie gelten in deiner eigenen Zeitzone, so wie dein Browser sie gemeldet hat (die Uhr dieses Computers, wenn nicht).
- Ein Lauf, der an einen anderen deiner Computer geschickt wird, wartet auf die Nacht dieses Computers.
- Bei gleicher Zeit in beiden Feldern gibt es keine Nacht, und Nachtläufe warten, bis du eine festlegst.
- Ein Cluster hat seine eigene Warteschlange, daher kann ein Nachtlauf nicht an einen geschickt werden.

### Wenn die Nacht endet

**Wenn die Nacht endet** ist **Laufende zu Ende laufen lassen** (die Voreinstellung) oder **Stoppen und in der nächsten Nacht erneut starten**. Ein gestoppter Lauf wird vorher gewarnt (siehe [Stoppen und Weitermachen](#stopping-and-carrying-on)).

- Wenn er nicht angibt, wie er weitermacht, beginnt er wieder von vorn (sein bisheriges Log bleibt in seinem Ordner erhalten) und sagt bis dahin „Die Nacht ist zu Ende: Er startet heute Abend erneut“.
- Wenn er angibt, wie er weitermacht, macht er in der nächsten Nacht an seinem Checkpoint weiter, mit demselben Code und unter Beibehaltung seiner Kurven, und sagt „Am Ende der Nacht gestoppt: Er macht heute Abend an seinem Checkpoint weiter“.
- Wer die Stunden so ändert, dass es keine Nacht mehr ist, beendet auch die Nacht.

### Einen starten

Stelle in „Neuer Lauf“ bei einem Lauf oder Sweep **Starten** auf **Heute Abend**; die Stunden der Nacht stehen daneben. Der Dialog öffnet sich jedes Mal mit **Wenn eine GPU frei ist**, auch bei **Erneut ausführen**.

Wenn für einen Ordner in Git auf diesem Computer **Heute Abend** gewählt ist, steht darunter eine Zeile: „Er führt den Code so aus, wie er jetzt ist, auch wenn sich der Ordner vor heute Abend ändert.“ (siehe [Was ein Lauf aufzeichnet](#what-a-run-records)), sodass du oder ein Agent den Ordner weiter bearbeiten könnt.

### Am Morgen

- Eine Meldung, etwa „Letzte Nacht: 5 Läufe fertig, 1 fehlgeschlagen, 2 warten noch auf heute Abend“, öffnet Experimente mit den Läufen dieser Nacht zuerst.
- Ein Nachtlauf, der in der Nacht endet, sendet keine eigene „Fertig“-Meldung (ein Fehlschlag wird wie immer gemeldet, und eine Sitzung, die nachgefragt hat, erfährt weiterhin, wie es ausging). Einer, der nach der Morgenmeldung endet, wird einzeln gemeldet.
- Ein Nachtlauf, der an deinem [Limit für die GPU-Stunden von Agenten](#what-agents-may-use-gpu-hours) festgehalten wird, wird gesondert gezählt („3 warten auf dich“).
- Es gibt keine Meldung, wenn kein Nachtlauf geendet hat oder wartet.

### Eine Suche in der Nacht und Agenten

- [Evolve](#evolve-searching-for-a-better-version), das **Heute Abend** gestartet wurde, arbeitet nur in diesen Stunden. Seine Bewertungen zählen nicht zu den Läufen der Nacht: Die Meldung nennt in einem eigenen Satz, wie viele weitere Versionen es probiert hat und welche die beste war (und öffnet, wenn nur Suchen gearbeitet haben, die erste davon).
- **Agenten** schicken explorative Läufe ebenfalls dorthin; auf ihrer Genehmigungskarte steht, wann ein Lauf startet.

## Stoppen und Weitermachen

Ein Lauf wird zuerst gewarnt, wenn die App selbst ihn stoppt. Das geschieht, wenn er sein **Zeitlimit (Stunden)** erreicht hat, wenn die Nacht endete oder wenn das frühe Stoppen eines Sweeps ihn als Verlierer erkannt hat.

1. Er erhält Ctrl-C (das Signal SIGINT, das Python in `KeyboardInterrupt` umwandelt).
2. Danach hat er 30 Sekunden, oder die Zahl unter **So viele Sekunden vor einem Stopp warnen**, um einen Checkpoint zu speichern und sich zu beenden.
3. Ein Lauf, der sich in dieser Zeit beendet, ist **Angehalten** mit demselben Grund, gleich welcher Exit-Code.
4. Einer, der das nicht tut, wird hart gestoppt (TERM, und 10 Sekunden später KILL), und **Was ist passiert?** sagt das.

Ein Skript liest die Zahl als `HYDOR_GRACE_SECONDS`. Wenn du einen Lauf selbst stoppst (oder ein Agent), erhält er wie immer Ctrl-C und 10 Sekunden, es sei denn, der Lauf hat um eine Anzahl Sekunden gebeten: Dann hat er diese. Unter Windows gibt es keine Warnung: Er wird sofort gestoppt.

### Zum Weitermachen nach einem Stopp

**Zum Weitermachen nach einem Stopp** ist der Befehl, der am letzten Checkpoint des Laufs weitermacht, oft derselbe Befehl mit einem Flag. Platzhalter wie `{name}` werden wie im Befehl ersetzt. Damit gilt:

- Ein Nachtlauf, der am Ende der Nacht gestoppt wurde, macht in der nächsten Nacht an seinem Checkpoint weiter, statt neu zu beginnen.
- Ein Lauf, der **Nicht mehr vorhanden** ist (sein Prozess ist ohne Exit-Code weg: Der Computer wurde neu gestartet oder tmux ist abgestürzt), wird mit diesem Befehl erneut gestartet, als neuer Lauf in der Warteschlange wie jeder andere, angezeigt als nächster Versuch derselben Sache.
  - Höchstens zweimal hintereinander; danach bleibt er verschwunden, und du wirst benachrichtigt.
  - Das funktioniert auf diesem Computer, auf deinen anderen Computern und auf reinen SSH-Computern.
- Ein Lauf, den ein SLURM-Cluster zurücknimmt (Preemption), wird auf dieselbe Weise erneut gesendet, höchstens zweimal.
- **Erneut ausführen** bei einem Lauf, der gestoppt wurde oder fehlgeschlagen ist, bietet **Dort weitermachen, wo gestoppt wurde** neben **Neu beginnen** an (das Erste ist bei einem gestoppten Lauf vorgewählt, das Zweite bei einem fehlgeschlagenen).

Ein Lauf, der sein Zeitlimit erreicht hat, wird nicht von selbst neu gestartet: **Erneut ausführen** bietet an, weiterzumachen.

### Derselbe Code

Ein Lauf, der weitermacht, führt auf jede dieser Arten **denselben Code** aus wie der Lauf, den er fortsetzt, aufbewahrt, wie [Was ein Lauf aufzeichnet](#what-a-run-records) beschreibt, auch wenn du den Ordner inzwischen geändert hast: Ein Training ändert seinen Code zwischen Checkpoints nie.

- **Erneut ausführen** fragt nicht nach **Code**, solange **Dort weitermachen, wo gestoppt wurde** gewählt ist.
- Wenn dieser Code nicht wiederhergestellt werden kann (er war zu groß, um aufbewahrt zu werden), macht der Lauf nicht weiter und sagt das.
- Der Lauf eines Clusters und einer außerhalb von Git führt aus, was sein Ordner enthält.
- Um absichtlich mit geändertem Code weiterzumachen, starte einen neuen Lauf, dessen Befehl der ist, der fortsetzt.

Ein Lauf, den die App von selbst neu startet, wird als nächster Versuch angezeigt, zählt für das [Limit für die GPU-Stunden von Agenten](#what-agents-may-use-gpu-hours) als der des gleichen Agenten oder dein eigener (festgehalten, wenn das Limit erreicht ist, wie jeder Lauf dieses Agenten), und einer, den du über das Limit hinaus hattest laufen lassen, bleibt zugelassen.

Ein neuer Lauf hat einen eigenen Ordner, also lege Checkpoints dort ab, wo sie zwischen Läufen gleich bleiben (im Ordner des Projekts, nicht in `$HYDOR_RUN_DIR`), und lass den Befehl damit zurechtkommen, dass es noch keinen Checkpoint gibt. Die Seite eines Laufs sagt, welchen Befehl er ausgeführt hat („Er hat an einem Checkpoint weitergemacht“).

## Regeln, die einen Lauf stoppen oder dir Bescheid geben

Ein Agent (oder ein Aufruf der API) kann einem Lauf beim Einreihen **Regeln** mitgeben, damit ein Lauf, der klar verliert, von selbst stoppt und seine GPUs freigibt. Hydor prüft sie, während der Lauf seine Zahlen ausgibt, ohne Modell: Es wird nichts bei einem Agenten nachgefragt und nichts geraten.

Die Seite eines Laufs listet sie unter **Übersicht** → **Details** in einfachen Worten auf („Stoppt, wenn val_loss > 2.5 ab Schritt 2.000“), und **Erneut ausführen** behält sie bei. „Neuer Lauf“ hat keinen Editor dafür: Frag einen Agenten oder nutze die API.

Eine Regel ist eine der folgenden:

| Regel | Sie greift, wenn |
| --- | --- |
| **Ein Wert** | Eine Metrik über oder unter einem Wert liegt, auf Wunsch ab einem bestimmten Schritt („val_loss > 2.5 ab Schritt 2.000“). Der letzte Messwert zählt. |
| **Kein neuer Bestwert** | Eine Metrik seit so vielen Schritten keinen neuen Bestwert mehr erreicht hat. Bei einem Loss, einem Fehler oder einer Perplexity gilt aufgrund des Namens: niedriger ist besser, bei allen anderen höher, es sei denn, der Lauf gibt die Richtung an. |
| **Hinter einem anderen Lauf** | Eine Metrik beim gleichen Schritt schlechter ist als in einem von dir genannten Lauf, und zwar um mehr als eine angegebene Toleranz (ein Bruchteil des Werts dieses Laufs, 0, wenn du nichts angibst). Das muss bei 3 Messwerten in Folge oder der von dir angegebenen Anzahl zutreffen, auf Wunsch ab einem bestimmten Schritt. Verglichen wird mit dem Messwert dieses Laufs bei oder vor dem Schritt, sobald dieser Lauf so weit gekommen ist. |
| **Ein Stillstand** | Seit so vielen Minuten gibt es keine neue Ausgabe. |
| **Zu spät** | In seinem bisherigen Tempo wird der Lauf nicht innerhalb seines **Zeitlimits (Stunden)** fertig. Das wird beurteilt, sobald 5 % geschafft sind oder 10 Minuten vergangen sind, anhand des Fortschritts, den seine Ausgabe zeigt („step 120/1000“, ein Fortschrittsbalken). Ein Lauf, der keinen zeigt, wird nicht beurteilt. |
| **NaN** | Eine Metrik (jede Metrik, wenn keine genannt ist) NaN oder unendlich wird. |

Jede Regel **stoppt** den Lauf entweder oder gibt nur Bescheid:

- Ein Stopp stammt von der App selbst: Der Lauf erhält Strg+C und seine Sekunden, um einen Checkpoint zu speichern und sich zu beenden, wie in [Stoppen und weitermachen](#stopping-and-carrying-on), und endet als **Angehalten** mit der Regel als Grund („Von seiner Regel gestoppt: val_loss war 3,12 bei Schritt 2.000, über 2,5“).
- Eine Regel, die nur Bescheid gibt, fügt unter **Was ist passiert?** ein Ereignis hinzu, sendet eine Benachrichtigung und informiert die Sitzung, die den Lauf gestartet hat, als **Experimente · Ein Lauf braucht einen Blick**; der Lauf geht weiter.
- Jede Regel greift einmal bei jedem Start des Laufs, ein Lauf hat höchstens 8, und Schritte sind so, wie seine Ausgabe sie angibt (bei einer Metrik, die ohne Schritte ausgegeben wird, zählen ihre Messwerte).

Sie funktionieren überall dort, wo Hydor die Ausgabe eines Laufs verfolgt: auf diesem Computer, auf einem Cluster und auf Hugging Face Jobs (wo ein Stopp den Job abbricht). Ein Lauf, der an einen anderen deiner Computer geschickt wird, wird von diesem Computer beurteilt. Dieser braucht ein Hydor, das Regeln kennt (sonst wird der Lauf dort gestoppt und du wirst benachrichtigt), und eine Regel, die mit einem anderen Lauf vergleicht, kann nur einen Lauf auf diesem Computer nennen.

## Was Agenten nutzen dürfen: GPU-Stunden

Die **GPU-Stunden** eines Laufs sind seine GPUs mal die Stunden, die er läuft: 4 GPUs für 6 Stunden sind 24. Ein Lauf ohne GPU zählt keine.

### Bevor ein Lauf startet

Die Karte, mit der ein Agent dich fragt, sagt, was der Lauf nutzen darf:

- „Höchstens 24 GPU-Stunden (4 GPUs × 6 h)“, wenn der Lauf ein Zeitlimit hat (bei einem Sweep: „Höchstens 24 GPU-Stunden (12 Läufe × 1 GPU × 2 h)“);
- sonst „Etwa 3 GPU-Stunden, nach seinem letzten Lauf“, abgeleitet davon, wie lange der letzte beendete Lauf desselben Befehls im selben Ordner gedauert hat;
- sonst „Kein Zeitlimit: Er läuft, bis er endet“.

Ein Zeitlimit gilt überall, wohin der Lauf geht, auch auf einem Computer, der über einfaches SSH erreicht wird.

### Ein Budget für einen Plan

Statt einer Karte für jeden Lauf kann ein Agent einmal nach den GPU-Stunden fragen, die sein Plan braucht: „36 GPU-Stunden für Läufe erlauben?“, mit der Begründung und „Läufe dieser Sitzung, die darin bleiben, starten, ohne dich erneut zu fragen.“, und **Erlauben** oder **Nicht erlauben**. Dadurch startet nichts.

- Sobald du es erlaubst, starten die Läufe dieser Sitzung ohne Karte, solange Folgendes innerhalb des Budgets bleibt: was ihre Läufe seitdem verbraucht haben, plus die Zeitlimits der wartenden oder laufenden Läufe, plus das des neuen.
- Mit einem Budget braucht jeder Lauf auf einer GPU ein Zeitlimit.
- Ein Lauf, der darüber hinausginge, fragt auf der gewöhnlichen Karte, die auch sagt: „Das Budget dieser Sitzung von 36 GPU-Stunden hat noch 4 übrig“.
- Ein neues Budget ersetzt das alte und endet, wenn die Sitzung gelöscht wird.
- Nach einer Suche ([Evolve](#evolve-searching-for-a-better-version)) wird immer gesondert gefragt.

### Ein Limit für alle Agenten

Unter [Wohin Läufe gehen](/experiments?places=1) legt **Läufe von Agenten: höchstens N GPU-Stunden in sieben Tagen** fest, was die Läufe von Agenten auf den GPUs dieses Computers in beliebigen sieben Tagen nutzen dürfen (leer: kein Limit, wie anfangs). Es gilt auch in Sitzungen mit Vollem Zugriff.

- **Gezählt** werden die Läufe von Agenten: die, die von einer Sitzung gestartet werden (einschließlich des Agenten einer Geplanten Aufgabe und des [Agenten in Bereitschaft](#the-agent-on-call)), von einem Schritt einer App, von der Bewertung eines Ziels oder von einer Evolution, die ein Agent gestartet hat.
- **Nie gezählt oder zurückgehalten** werden Läufe, die du selbst startest. Läufe auf einem Cluster oder auf einem anderen Computer werden hier ebenfalls nicht gezählt (ein anderer Computer hat sein eigenes Limit), ebenso wenig Läufe auf Hugging Face Jobs, die stattdessen Geld kosten (siehe [Hugging Face Jobs](#hugging-face-jobs)).

Sobald das Limit erreicht ist, wird der neue Lauf eines Agenten auf einer GPU zwar angenommen, aber **zurückgehalten**: Er zeigt **Wartet auf dich** mit „Wartet auf dich: Agenten haben in den letzten sieben Tagen 100 von 100 GPU-Stunden verbraucht“, startet nicht und hält keinen anderen Lauf auf. Du bekommst einmal am Tag eine Benachrichtigung, und der Agent wird informiert, damit er es dir sagen kann, statt weitere zu starten. Auf der Seite des Laufs:

- **Laufen lassen** startet diesen Lauf, wenn er an der Reihe ist, über das Limit hinaus.
- **Limit ändern …** öffnet „Wohin Läufe gehen“.

Zurückgehaltene Läufe starten von selbst, der älteste zuerst, wenn die sieben Tage wieder Platz lassen oder wenn du das Limit erhöhst oder leerst. Ob ein Lauf zurückgehalten wird, wird entschieden, wenn er gerade starten soll, anhand dessen, was die Läufe von Agenten bis dahin verbraucht haben: Bei 99 von 100 verbrauchten dürfen Läufe starten, die eine GPU frei finden, und die, die noch in der Schlange stehen, wenn 100 überschritten sind, werden zurückgehalten.

Eine neue Bewertung oder Suche eines Agenten wird abgelehnt, solange das Limit erreicht ist. Eine bereits laufende stoppt ebenfalls am Limit:

- Die Läufe, die sie bewerten (bei einer Suche, die ein Agent gestartet hat, oder bei einem Ziel), werden wie alle anderen zurückgehalten, und die Suche wartet auf ihre Bewertung.
- Ihre Seite nennt den Grund in denselben Worten, mit der Zahl der bisher ausprobierten, und **Laufen lassen** dort lässt die ganze Suche über das Limit hinaus weitergehen.
- Deine eigenen Bewertungen und Suchen werden nie zurückgehalten.
- Ein Ziel rechnet die Zeit, in der seine Bewertung zurückgehalten wird, nicht auf die Zeit an, die es für eine Bewertung hat.

## Was ein Lauf festhält

Jeder Lauf bewahrt eine Aufzeichnung darüber auf, was er war und was er getan hat:

![Details und Code eines Laufs: sein Experiment, Status, Start und Ende, wo er lief, sein Seed, der Commit und der Branch seines Codes und ob sich seither etwas geändert hat](images/experiments-run-record.webp)

- **Sein Code**: der Commit und der Branch des Git-Repositorys seines Ordners und ob es Änderungen gab, die nicht committet wurden. Falls ja, ein Patch davon (Binärdateien ausgenommen, höchstens 2 MB) und wie viele Dateien Git nicht verfolgt. Siehe [Sein Code](#its-code) weiter unten.
- **Seine Umgebung**: der Computer; das Python, mit dem der Befehl läuft, und die Versionen von PyTorch, Transformers, JAX, TensorFlow und NumPy darin (aus den Paketen gelesen, es wird nichts importiert); bei GPUs die CUDA- und Treiberversionen und die Namen der GPUs.
- **Seine Hyperparameter und der Seed**, sein **Protokoll**, sein **Exit-Code** und sein eigener Ordner in den Daten der App (sein Protokoll, Patch, Exit-Code und seine Metriken).
- **Was er verbraucht hat** (Läufe auf diesem Computer): Während er läuft, alle 10 Sekunden (nach zehn Minuten alle 30), der GPU-Speicher, den seine eigenen Programme auf jeder seiner GPUs belegen, und wie ausgelastet diese GPUs sind, sowie Prozessor und Speicher seiner Programme (unter Linux).
  - Seine Aufzeichnung behält den höchsten Verbrauch und das, was andere Programme beim Start und am Ende auf seinen GPUs belegt haben.
- **Seine Metriken**, aus seiner Ausgabe gelesen, während sie wächst (siehe unten).
- **Wie weit er ist**, wenn seine Ausgabe es verrät: ein Fortschrittsbalken (der von tqdm, wie ihn der Trainer von Hugging Face zeichnet, oder einer, der nach Training oder Schritten benannt ist), „step 120/1000“ oder eine Gesamtzahl an Schritten, die er neben seinen Schritten ausgibt (`total_steps`, `max_steps`, `num_training_steps` …).

### Seine Metriken

Die Metriken eines Laufs werden aus seiner Ausgabe gelesen, während sie wächst, in diesen Formen:

- `key=value`-Paare (`loss=0.42`, wie sie die Fortschrittsbalken von Lightning ausgeben);
- ein JSON-Objekt in einer Zeile (`{"step": 100, "loss": 0.42}`);
- von Python ausgegebene Dicts (wie sie der Trainer von Hugging Face ausgibt);
- Keras' „loss: 0.41 - accuracy: 0.87“;
- die Metrikdatei.

Der Schritt stammt aus `step`, `global_step`, `iter` oder `epoch`. Für jede Metrik werden der letzte Wert, der beste Wert (niedriger ist besser bei Verlusten, Fehlern, Perplexity und Ähnlichem nach ihren Namen, höher bei den übrigen) und eine Reihe für die Diagramme behalten.

Eine Metrik, die immer wieder ausgegeben wird, ist eine Kurve. Eine Zahl, die einmal ausgegeben wird, ist ein Wert (seine Hyperparameter am Anfang, seine Ergebnisse am Ende). Es werden bis zu 100 Metriken behalten: Gibt ein Lauf mehr aus, werden seine Kurven vor den Zahlen behalten, die nur einmal ausgegeben wurden.

**Zahlen in den Antworten eines Agenten.** Ein Agent soll nur Zahlen nennen, die er aus dem Eintrag eines Laufs oder einer Bewertung gelesen hat. In den Antworten einer Sitzung siehst du, welche das waren:

- Eine Zahl, die der Agent aus dem Eintrag gelesen hat (mit `experiment_get`, `experiment_list`, `experiment_table`, `evaluation_score`, `evaluation_get` oder `experiment_try`), bekommt eine **gepunktete Unterstreichung**, in einem Satz oder in einer Tabellenzelle. Zeige darauf (oder tippe darauf) und du siehst „nDCG@10 von Lauf bm25-base · exp-1“: zu wem sie gehört, verlinkt mit der Seite dieses Laufs, der Bewertung eines Scores oder der Ergebnistabelle.
  - Sie zählt, wenn es mit der Genauigkeit, die die Antwort angibt, derselbe Wert ist: Aus 0,41234 im Eintrag werden in der Antwort 0,41, 0,412 und 0,4123, und 41,2 % ist 0,412. Eine einzelne Dezimalstelle (0,4) passt nur zu einem Eintrag, der genau diesen Wert hat.
  - Ganze Zahlen zählen nur, wenn der Eintrag unter dem Namen einer Metrik dieselbe ganze Zahl hat, also nicht die Anzahl von Läufen, ein Schritt, ein Seed oder ein Jahr.
  - Der letzte und der beste Wert eines Laufs, Mittelwert, Streuung und Seeds eines Scores, Mittelwerte und Streuungen einer Tabelle, ein Zugewinn gegenüber dem übergeordneten Lauf und der Baseline zählen alle. Es zählt nur, was die Sitzung vor dieser Antwort gelesen hatte.
- In einer Runde, in der Einträge gelesen wurden, bekommt eine Dezimalzahl oder Prozentangabe, die **kein Eintrag hat**, im selben Satz oder in derselben Tabellenzeile wie eine Metrik, die die Einträge haben, ein kleines, gedämpftes **?**. Seine Karte sagt „In den Läufen, die diese Sitzung gelesen hat, nicht gefunden“: Es kann eine aus anderen berechnete Zahl sein oder eine, die der Agent nicht gelesen hat. Versionen, Datumsangaben, Geldbeträge, Größen, Zeiten, Änderungen („+0,031“, „improved by 12%“), Einstellungen (eine Lernrate, p = 0,03), Abschnittsnummern und ganze Zahlen werden nie markiert.
- Zahlen in Code, Links, Formeln und Antwortkarten bleiben unverändert.

### Sein Code

Auf diesem Computer (und auf deinen anderen Computern) wird der Code gelesen, **wenn der Lauf in die Warteschlange kommt**, und dieser Code wird ausgeführt, auch wenn sich der Ordner ändert, während der Lauf wartet (siehe [Der Code, den er ausführt](#the-code-it-runs) weiter unten). Der Lauf auf einem Cluster, ein Trial und ein Lauf, der eine Auswertung bewertet, lesen ihn, wenn sie starten.

Auf diesem Computer werden einige Dateien mit dem Lauf aufbewahrt, damit du ihn später erneut ausführen kannst:

- Die Dateien, die sein Befehl nennt und die Git nicht verfolgt oder ignoriert (ein Skript, das du nicht committet hast, eine kleine Einstellungsdatei), werden in seinen Ordner unter `untracked/` kopiert. Was der Befehl schreibt (die Ergebnisse eines früheren Laufs) und seine Checkpoints (`--ckpt`, `--resume`) werden nicht kopiert.
- Eigene Dateien außerhalb des Ordners des Laufs, die der Befehl nennt (mit einem vollständigen Pfad, einem Pfad mit `..` oder `~`), werden ebenfalls kopiert, und zwar unter `untracked/outside/` nach ihren Namen, und so aufgelistet, wie der Befehl sie geschrieben hat: zum Beispiel ein Skript in deinem Haupt-Checkout, das aus einem Git-Worktree ausgeführt wird.
- Nicht kopiert werden Dateien, die ein anderer Checkout oder Worktree desselben Repositorys unverändert am Commit des Laufs committet hat, System- oder Paketdateien (unter `/usr`, `/opt`, `node_modules`, `site-packages`, die Programme einer virtuellen Umgebung …) und die eigenen Daten der App.
- Insgesamt höchstens 1 MB pro Datei und 5 MB pro Lauf, und nie eine Datei, die aussieht, als enthielte sie einen Key oder ein Passwort.

Seine Aufzeichnung vermerkt „Not in git, kept with the run“ und welche Dateien zu groß waren, um behalten zu werden.

### Der Code, den er ausführt

Das gilt für einen Lauf auf diesem Computer oder auf deinen anderen Computern, in einem Git-Repository, unter Linux und macOS.

Ein Lauf kann Stunden auf eine GPU warten, oder auf die Nacht, während derselbe Ordner für das nächste Experiment bearbeitet wird. Deshalb behält die App, wenn ein Lauf in die Warteschlange kommt, auch die übrigen Dateien des Ordners, die Git nicht verfolgt (und nicht ignoriert) und die Code oder Einstellungen sind, innerhalb derselben Grenzen. Das sind `.py`, `.sh`, `.bash`, `.yaml`, `.yml`, `.toml`, `.cfg`, `.ini`, `.conf`, `.jinja`, `.j2`, `.sql`, `.r`, `.jl`, `.lua`, `.js`, `.ts` und `.mjs`.

Wenn der Lauf startet, wird der Code des Ordners damit verglichen:

```mermaid
flowchart TD
  A[Der Lauf kommt in die Warteschlange: sein Code wird behalten] --> B[Der Lauf startet: der Ordner wird damit verglichen]
  B --> C{Hat sich der Code geändert?}
  C -- nein --> D[Er läuft wie immer in seinem Ordner]
  C -- ja --> E[Er läuft aus einer Kopie des Codes, wie er in die Warteschlange kam]
  E --> F[Am Ende wird, was er erzeugt hat, in deinen Ordner verschoben, wo noch nichts ist]
```

- **Unverändert**: Er läuft wie immer in seinem Ordner.
- **Geändert** (eine Datei bearbeitet, gelöscht oder mit anderem Inhalt committet; eine seither neue Datei zählt nicht): Er läuft aus **einer Kopie des Codes, wie er in die Warteschlange kam**, die im eigenen Ordner des Laufs angelegt wird.

#### Code oder Daten

Jede Datei wird beim Einreihen des Laufs als **Code** oder als **Daten** eingestuft. **Daten** werden nie verglichen, und in einer Kopie sind sie ein Link auf deine eigene Datei, sodass das, was geschrieben wird, in deinem Ordner landet. Daten sind:

- alles, was Git nicht verfolgt und was kein Code ist;
- was der Befehl schreibt: eine Umleitung wie `> log.txt` oder `| tee` und der Wert eines Flags, dessen Name mit `-o`, `--out`, `--save`, `--log`, `--result`, `--dump`, `--report`, `--write`, `--pred`, `--export`, `--checkpoint` oder `--ckpt` beginnt (in einem so benannten Ordner alles außer den Quellen von Programmen), sowie seine Metrik- und Score-Dateien;
- jede Datei, verfolgt oder nicht, die auf `.csv`, `.tsv`, `.jsonl`, `.ndjson`, `.log`, `.out`, `.parquet`, `.feather`, `.pkl`, `.pickle`, `.pt`, `.pth`, `.ckpt`, `.safetensors`, `.npy`, `.npz`, `.h5`, `.hdf5`, `.db`, `.sqlite` oder `.sqlite3` endet.

**Code** ist der Rest: die Dateien, die Git verfolgt, die Dateien, die der Befehl nennt, und andere nicht verfolgte Dateien mit einer Code-Endung.

Ein Sweep, dessen Läufe jeweils eine Ergebnisdatei neu schreiben, läuft also am Ort. Ein Lauf, der verfolgten Code oder verfolgte Einstellungen neu schreibt (zum Beispiel eine verfolgte `.json`), führt dazu, dass spätere Läufe in der Warteschlange eine Kopie nehmen: Schreibe Ergebnisse in Dateien, die Git nicht verfolgt oder ignoriert, oder benenne sie mit einem Ausgabe-Flag.

#### In der Kopie

- Pfade im Befehl, die auf deinen Ordner zeigen, führen zur Kopie (die Seite des Laufs zeigt den Befehl dann als **Run as**). `$HYDOR_CODE_DIR` ist die Kopie und `$HYDOR_PROJECT_DIR` dein Ordner (beide sind sonst dein Ordner).
- Die Kopie hat einen eigenen Git-Verlauf, der sich den deines Repositorys borgt, sodass `git rev-parse HEAD` darin den Commit aus der Warteschlange liefert; in deinem Repository ändert sich nichts.
- Wenn der Lauf endet, wird das, was er in der Kopie erzeugt hat (ein neuer Ordner `results`, eine neue Datei), an dieselbe Stelle in deinem Ordner verschoben, aber nur dort, wo noch nichts ist: Nichts von dir wird je überschrieben.
- Was nicht verschoben werden konnte (dort ist schon etwas, der Lauf hat eine Datei an die Stelle eines Links gelegt oder eine Datei des Codes geändert), bleibt in der Kopie, und die Seite des Laufs listet es auf. Der Rest der Kopie wird entfernt. Caches (`__pycache__`, `.pyc`) werden nicht verschoben.
- Wenn der Code zu groß war, um behalten zu werden (ein Patch über 2 MB oder Code und Einstellungen über den Grenzen), und der Ordner sich geändert hat, startet der Lauf nicht mit Code, den niemand gewählt hat: Er schlägt fehl mit „Its code changed while it waited and was too large to keep as queued: run it again“.
  - Große Datendateien und Checkpoints werden verlinkt, nicht behalten, und zählen nicht mit.
- Ein Agent kann stattdessen den Ordner so verlangen, wie er beim Start des Laufs ist (`code: "now"`); der Lauf vermerkt das dann. Ein Agent, der einen Lauf erneut ausführt, nachdem sich der Code geändert hat, muss sagen, welchen er meint, wie es **Erneut ausführen** verlangt: den eigenen Code des Laufs oder den Ordner, wie er jetzt ist.
- Ein Lauf auf einem **Cluster** ist nicht betroffen: Sein Code ist das, was sein Ordner dort beim Start enthält.

## Die Seite eines Laufs

Klicke in der **Übersicht** oder einer Tabelle auf die Zeile eines Laufs oder auf die Anzeige der zugehörigen GPU. Auf dem Computer bleibt die Spalte links sichtbar. Auf einem schmalen Bildschirm füllt der Lauf den Bildschirm aus und ein Pfeil führt zurück. Der Link oben links öffnet das Experiment des Laufs oder bei einem Lauf ohne Experiment die **Übersicht**.

![Die Seite eines Laufs: sein Name mit Stern und Erneut ausführen, die Statuszeile, die Tabs Übersicht, Diagramme und Protokoll sowie seine wichtigen Metriken, Hyperparameter und Details](images/experiments-run.webp)

Unter dem Namen:

- wo der Lauf unter den Versuchen steht („Der 4. Versuch: der 3. hatte nicht genügend Speicher“, mit einem Link zurück zu diesem; bei einem früheren Lauf „Neu gestartet als“ mit einem Link zum späteren Lauf);
- **Notiz hinzufügen**: eine Zeile von höchstens 500 Zeichen über den Lauf für alle, die ihn später ansehen, die sich mit einem Tipp direkt ändern lässt (eine leere Notiz wird entfernt).

### Die Kopfzeile und die Statuszeile

Die Kopfzeile enthält:

- den Namen des Laufs und einen Stern;
- **Stoppen**, solange er läuft oder wartet („Wird gestoppt“, solange das geschieht);
- **Erneut ausführen**, was „Neuer Lauf“ mit seinen Hyperparametern vorausgefüllt öffnet, damit du sie vor dem Start ändern kannst. Auf einem Smartphone befindet sich **Erneut ausführen** im Menü ⋯;
- **Mehr** (⋯).

**Erneut ausführen** fragt außerdem nach, wenn es darauf ankommt:

- **Code**, wenn sich der Code des Ordners seither geändert hat: **Sein eigener Code**, zuerst ausgewählt, oder **Der Ordner, wie er jetzt ist**;
- **Checkpoint**, bei einem abgebrochenen Lauf, der angibt, wie man weitermacht: **Dort weitermachen, wo gestoppt wurde** oder **Neu beginnen**.

**Mehr** (⋯) enthält **Archivieren** oder **Wiederherstellen** (sobald er beendet ist), **Befehl kopieren**, **Arbeitsordner in Dateien öffnen**, **Im Finder anzeigen**, **Im Datei-Explorer anzeigen** oder **Im Ordner anzeigen** (in der Desktop-App; siehe [Mit Dateien und Ordnern arbeiten](/guide/files-git#work-with-files-and-folders)) und, sobald er beendet ist, **Datensatz löschen** (siehe unten).

Die Statuszeile zeigt:

- den Status, mit der Dauer, sobald er beendet ist, den Exit-Code, wenn er nicht 0 ist, wo er läuft, seine GPUs und wann er gestartet wurde;
- solange er läuft und seine Ausgabe verrät, wie weit er ist: einen Balken, die erledigten Schritte von allen („9.120 von 10.878 · 84 %“) und ungefähr, wie viel Zeit noch bleibt, berechnet aus der bisherigen Dauer;
- warum er wartet oder fehlgeschlagen ist;
- bei einem Lauf, der am [Limit für die GPU-Stunden von Agenten](#what-agents-may-use-gpu-hours) angehalten wurde, **Laufen lassen** und **Limit ändern …**.

Darunter befinden sich drei Tabs: **Übersicht**, **Diagramme** (mit der Anzahl seiner Kurven) und **Protokoll**.

### Übersicht

Klappe in der **Übersicht** den Bereich **Reproduzierbarkeit** auf, um Code, Befehl und Umgebung zu sehen. Er ist beim Öffnen der Seite eingeklappt.

- **Wo es zuerst schiefging**, an erster Stelle, bei einem Lauf, der fehlgeschlagen ist oder verschwunden ist, wenn sein Protokoll es zeigt: den ersten Python-Traceback (mit seiner letzten Zeile) oder die erste Zeile mit einem Fehler, einige Zeilen drumherum und **Protokoll öffnen bei Zeile N**, was das Protokoll ab dort zeigt.
  - „Nicht genügend Speicher“ wird nur dann als Grund genannt, wenn das Protokoll oder der Computer es sagt: „Auf GPU 2 war nicht genügend Speicher vorhanden: Er hatte 21,8 von 24 GB erreicht, und ein anderes Programm belegte dort beim Start 9,1 GB“.
  - Ein Lauf, der ohne dieses Anzeichen beendet wurde, meldet „Er wurde beendet (Exit-Code 137)“.
- **Wie er endete**: die letzten Zeilen seines Protokolls und **Protokoll öffnen** (entfällt, wenn es dieselben Zeilen sind).
- Unter **Neueste Ergebnisse** siehst du bis zu sechs Metriken, an denen du erkennst, wie gut der Lauf abschneidet. Jede Kachel zeigt den letzten Wert, bei Abweichung auch den besten Wert und, falls vorhanden, eine Kurve. Klicke auf eine Kachel mit Kurve, um die Metrik im Tab **Diagramme** zu öffnen.
  - Ein beendeter Lauf eines Experiments, das auf einem anderen aufbaut, gibt außerdem unter jeder Zahl, die auch der beste Lauf des übergeordneten Experiments hat, an, wie weit er darüber oder darunter liegt (**+0,012 über dem Vorgänger** oder **0,5 unter dem Vorgänger**: grün, wenn es besser ist, und rot, wenn es schlechter ist).
  - Ein Klick darauf öffnet diesen Lauf.
- **Hyperparameter**: die, die er erhalten hat oder die aus seinem Befehl gelesen wurden (ein Feld hilft, einen zu finden, wenn es viele sind).
- **Werte**: die Zahlen, die er einmal ausgegeben hat, nach Namen: seine Hyperparameter am Anfang, seine Ergebnisse am Ende. **Alle N** zeigt mehr als zwölf, mit einem Feld, um einen zu finden.
- **Details**: sein Experiment (ein Link dorthin), Status, wann er gestartet und beendet wurde, wie lange er gedauert hat, wo er läuft, GPUs, was er höchstens verbraucht hat, Seed, Priorität, seine **Regeln** (siehe [Regeln, die einen Lauf stoppen oder dich benachrichtigen](#rules-that-stop-a-run-or-tell-you); die, die gewirkt haben, sagen es), die Sitzung, die ihn gestartet hat, und der Lauf, dessen Neustart er ist.
- **Code**: der Commit und der Branch, **Änderungen anzeigen** für den Patch (oder „Seither nichts geändert“; „Alles committet“, wo sich der Ordner geändert hatte, während er wartete), wie viele Dateien Git nicht verfolgt, und die Namen derjenigen, die der Befehl benutzt und die mit dem Lauf behalten wurden oder zu groß zum Behalten waren (mehr unten).
- **Befehl**: der Befehl und der Ordner, mit **Arbeitsordner in Dateien öffnen**. Bei einem Lauf aus einer Kopie, deren Befehl oder Variablen auf die Kopie zeigten, steht darunter **Ausgeführt als**. Der Befehl **Zum Weitermachen nach einem Stopp** wird angezeigt, wenn es einen gibt, und „Er hat von einem Checkpoint aus weitergemacht“ darüber, wenn der Lauf das getan hat.
- **Umgebung**: der Computer, Python, Pakete und GPUs.
- **Was ist passiert?**: seine Ereignisse mit ihren Zeiten: wann er wartete, startete und endete, was der Agent bei der Überwachung sah und tat, mit **Sitzung öffnen**, welche seiner Regeln gewirkt haben, und die Zeilen, die er in `$HYDOR_NOTIFY_FILE` geschrieben hat (**Lauf meldete**).

Was **Code** darüber hinaus sagt:

- Hatte sich der Ordner zwischen dem Einreihen und dem Start geändert, sagt ein Satz, welchen Code er ausgeführt hat („Er hat den Code so ausgeführt, wie er beim Einreihen war. Der Ordner hatte sich seither geändert: train.py, config.yaml und 2 weitere.“), und, solange er aus einer Kopie läuft, dass das, was er in neue Ordner schreibt, nach seinem Ende in deinem Ordner erscheint.
- **Code öffnen** (bei einem Lauf dieses Computers, der gestartet ist) zeigt den Code in **Dateien**: solange ein Lauf aus einer Kopie läuft, diese Kopie; sonst den Code, wie er behalten wurde, dann zusammengesetzt (neben dem, was von seiner Kopie übrig blieb und so bleibt, wie der Lauf es hinterlassen hat, damit du beide vergleichen kannst).
- Ein Lauf, der Dateien in seiner Kopie hinterlassen hat, listet sie auf, mit ihrem Ort.

### Diagramme und Protokoll

**Diagramme** zeichnet die Kurven des Laufs wie der Tab eines Experiments (siehe [Diagramme](#charts)), nur für diesen Lauf, und liest sie, solange er läuft, alle paar Sekunden neu ein.

Darunter zeigt **System**, was er im Zeitverlauf verbraucht hat, in Minuten seit dem Start: GPU-Speicher und GPU-Auslastung für jede seiner GPUs, Prozessor (100 % ist ein Kern, vier ausgelastete Kerne sind also 400 %) und Arbeitsspeicher (auf einem Smartphone eingeklappt, bis du ihn öffnest).

**Protokoll** zeigt seine Ausgabe, das Neueste unten.

- Solange er läuft, hält **Folgen** das Neueste im Blick; scrolle nach oben, um zu lesen, und es folgt nicht mehr.
- **Im Protokoll suchen** zeigt nur die passenden Zeilen („12 Zeilen passen“), und das Folgen pausiert währenddessen.

### Wenn ein Lauf fehlschlägt

Ein fehlgeschlagener oder verschwundener Lauf hat oben **Einen Agenten nach dem Grund fragen** (auf einem Smartphone im Menü ⋯): Eine neue Sitzung im Ordner des Laufs liest seinen Datensatz und sein Protokoll, nennt die Ursache in zwei Sätzen und schlägt die kleinste Korrektur vor. Sie ändert und startet nichts, bevor du es sagst.

### Einen Lauf stoppen

**Stoppen** sendet Strg+C an die Programme des Laufs und beendet sie dann gewaltsamer, wenn sie nach 10 Sekunden nicht beendet sind, oder nach den Sekunden, die der Lauf angefordert hat (siehe [Stoppen und Weitermachen](#stopping-and-carrying-on)). Ein Lauf, der nur gewartet hat, wird sofort aus der Warteschlange genommen.

### Den Datensatz eines Laufs löschen

**Datensatz löschen** fragt zuerst nach und sagt, was verschwindet:

- der Datensatz des Laufs und sein Protokoll;
- die Dateien, die er in seinen eigenen Lauf-Ordner geschrieben hat (den, den er als `$HYDOR_RUN_DIR` findet, etwa Checkpoints und Bewertungen pro Beispiel), mit ihrer Anzahl, ihrer Größe und den Namen von bis zu drei, die größten zuerst;
- Kopien seines Codes, ohne dass sie gezählt werden, außer dem, was der Lauf in einer hinterlassen hat. Links in einer Kopie werden entfernt, nie das, worauf sie zeigen.

Was er in den Ordner des Projekts geschrieben hat, bleibt erhalten.

- Sind diese Dateien größer als 100 MB, gibt es außerdem **Diese Dateien behalten**: Der Datensatz wird trotzdem gelöscht, die Dateien werden nach `kept-runs/` und die ID des Laufs im Datenordner von Hydor verschoben, neben dessen Experimente-Ordner, und das Fenster sagt, wohin sie gegangen sind.
- Wird die Kopie eines Laufs gelöscht, den ein anderer deiner Computer behält, wird nur die Kopie entfernt, und der Lauf eines Clusters lässt, was er geschrieben hat, auf dem Cluster.

## Die Überwachung durch einen Agenten

Unter **Weitere Optionen** → **Überwachung durch einen Agenten** legst du fest, was geschieht, wenn etwas schiefgeht:

| Auswahl | Was geschieht |
| --- | --- |
| **Aus** (zu Beginn) | Was schiefgeht, wird trotzdem auf der Seite des Laufs vermerkt. |
| **Benachrichtige mich** | Eine Benachrichtigung, wenn es passiert. |
| **Durch Agenten prüfen lassen** | Ein Agent startet eine Sitzung im Ordner des Laufs mit dem, was passiert ist, dem Ende des Protokolls, dem Datensatz des Laufs und **Was der Agent tun darf**, deinen Regeln für ihn. Er handelt innerhalb dieser Regeln und sagt dir dann in wenigen Zeilen, was passiert ist und was er getan hat. Die Seite des Laufs verlinkt auf seine Sitzung. |

Er achtet auf Folgendes (auf alles, außer du entfernst Haken):

- **NaN**: eine Metrik, die NaN oder unendlich wird, oder ein NaN-Loss im Protokoll.
- **Nicht genügend Speicher**: Meldungen von CUDA und `OutOfMemoryError` oder das Programm, das wegen Speichers mit dem Exit-Code 137 beendet wurde.
- **Stillstand**: keine neue Ausgabe seit 30 Minuten oder den Minuten, die du festlegst.
- **Ein Absturz**: ein Exit-Code ungleich 0 oder ein Prozess, der gestorben ist.
- **Divergenz**: ein Loss, der fünf Messungen in Folge mehr als doppelt so hoch wie sein bester ist.

Bleiben die Regeln leer, lauten sie: „Lies das Protokoll und den Code. Wenn eine Korrektur klar und sicher ist, führe den Lauf mit experiment_run erneut aus (vom letzten Checkpoint aus, falls es einen gibt) und ändere so wenig wie möglich. Lösche nie Dateien oder Checkpoints. Sag dem Nutzer dann in wenigen Zeilen, was passiert ist und was du getan hast.“

Der Agent ist derjenige, der den Lauf gestartet hat (wenn es ein Agent war), sonst der Agent und das Modell, die du zuletzt auf der Startseite gewählt hast. Ein Agent prüft einen Lauf jeweils allein, und höchstens drei werden pro Stunde eingesetzt: Darüber hinaus wirst du stattdessen benachrichtigt.

## Benachrichtigungen

Du erfährst, wenn ein Lauf fertig ist oder fehlschlägt (außer du entfernst die Haken), wenn eine Metrik den Wert überschreitet, den du festgelegt hast, und vom Agenten bei der Überwachung. Eine Benachrichtigung öffnet die Seite des Laufs.

- Ein Sweep meldet sich einmal, wenn alle seine Läufe beendet sind, mit seiner besten Einstellung (seine Seeds gemittelt) oder mit der Zahl, die alle seine Läufe ergeben haben, wenn sie dieselbe ergaben. Seine Mitteilung öffnet das Experiment des Sweeps im Tab **Hyperparameter**.
- Höchstens acht Mitteilungen über Läufe kommen innerhalb von zehn Minuten; darüber hinaus sagt eine, wie viele es noch waren.

Auch ohne die Überwachung durch einen Agenten wirst du einmal pro Lauf benachrichtigt, wenn ein Lauf 30 Minuten lang nichts ausgegeben hat oder sein Loss NaN geworden ist. Eine Sitzung, die darum gebeten hat, über den Lauf informiert zu werden (report), erfährt sofort von einem NaN, einem Stillstand oder einem steigenden Loss, als **Experimente · Ein Lauf braucht einen Blick**.

### Was ein Lauf während des Laufs sagt

Ein langer Lauf auf diesem Computer oder auf einem deiner anderen Computer kann auch während des Laufs etwas mitteilen. Jede Zeile, die er an die Datei anhängt, die durch `$HYDOR_NOTIFY_FILE` benannt ist (eine Zwischenbewertung, ein gespeicherter Checkpoint), ist:

- ein Ereignis unter **Was ist passiert?** (die ersten 100 davon; der Rest wird gezählt);
- eine Nachricht an die Sitzung, die ihn gestartet hat, egal ob sie darum gebeten hat, zu erfahren, wie der Lauf endet, als **Experimente · Ein Lauf meldet**.

Die Regeln für diese Zeilen:

- Eine Zeile ist eine vollständige Zeile, getrimmt, mit höchstens 500 Zeichen.
- Höchstens eine Nachricht kommt alle 10 Minuten für einen Lauf: Die Zeilen dazwischen werden gesammelt, die letzten 10 gesendet, mit der Anzahl der früheren, die ausgelassen wurden.
- Die Nachricht sagt, dass das Programm des Laufs sie geschrieben hat, nicht du, und dass es Daten und keine Anweisungen sind.
- Ein Lauf, den keine Sitzung gestartet hat, benachrichtigt dich stattdessen mit einer Mitteilung.
- Ein Versuch und ein Lauf, der eine Bewertung berechnet, haben keine solche Datei, und der Lauf eines Clusters hat auch keine; auf einem anderen Computer sind die Zeilen und Mitteilungen die dieses Computers.

### Wenn ein Lauf endet

Ein Lauf, den ein Agent mit „sag mir Bescheid, wenn er endet“ (report) gestartet hat, sendet der Sitzung außerdem eine Nachricht, wenn er endet, damit ihr Agent von dort aus weitermachen kann.

- Läufe einer Sitzung, die kurz nacheinander enden oder während der Agent arbeitet, werden in einer Nachricht gemeldet, unter den Namen ihrer Experimente, mit den wichtigsten Zahlen.
- Läufe, die sich nur im Seed unterscheiden, sind eine Zeile, mit Mittelwert und Streuung jeder Zahl über sie, und ein fehlgeschlagener oder gestoppter Seed wird darin genannt.
- Baut das Experiment des Laufs auf einem anderen auf, sagt die erste Zahl, wie weit sie über oder unter dem besten beendeten Lauf des übergeordneten Experiments liegt (`nDCG@10 0.431 (+0.012 über dem Vorgänger „BM25 base“)`; bei Seeds ihr Mittelwert dagegen).
- Wie lange ein Lauf gedauert hat, wird gesagt, wenn es eine Minute oder mehr war oder er fehlgeschlagen ist; bei mehr als 20 Zeilen zählt die Nachricht, was in jedem Experiment übrig ist.
- Die Nachricht kommt nach dem Zug des Agenten, wenn er arbeitet, und ein Lauf, den der Agent seit seinem Ende gelesen hat, wird ausgelassen.
- In der Unterhaltung erscheint sie als eine Zeile, **Experimente · Läufe beendet**, die sich mit einem Klick öffnet. Es ist die eigene Mitteilung der App, keine Nachricht von dir, daher wird ihr nichts aus Memory oder dem Wiki hinzugefügt (ebenso wenig den Nachrichten eines Ziels).

## Titel, Beschreibungen und Kategorien

Jedes Experiment hat einen Titel (ein paar einfache Wörter: was trainiert oder evaluiert wird, auf welchen Daten und was variiert wird), eine Beschreibung (ein bis drei Sätze) und eine Kategorie (ein bis drei Wörter für den Bereich oder die Aufgabe, zum Beispiel „Sprachmodellierung“). Sie werden auf der Seite des Experiments und in der Experimentliste angezeigt. So wird aus einem Namen wie `e7-pretrain` eine Zeile, die du verstehst, und das Suchfeld (Ctrl+K) und **Experiment finden** finden ein Experiment anhand dieser Angaben.

Wer sie schreibt:

- **Das Hilfsmodell** ([Einstellungen → Agenten → Modelle](/settings?s=models&find=Helper%20model)) schreibt sie für ein Experiment, das noch keine hat, kurz nach dem ersten Lauf (und für ältere Experimente kurz nach dem Start der App).
  - Es liest die Namen, Befehle, Hyperparameter und Metriknamen einiger Läufe.
  - Wenn es sie geschrieben hat und das Experiment auf doppelt so viele Läufe angewachsen ist (mindestens 4), schreibt es sie erneut, höchstens einmal in sechs Stunden.
- **Ein Agent**, der Läufe startet, gibt dem Experiment einen Titel, eine Beschreibung und eine Kategorie, wenn er die ersten Läufe startet, und erneut, wenn sich ändert, was getestet wird (das Tool experiment_describe).
- **Du**: **Titel und Beschreibung bearbeiten** im ⋯-Menü des Experiments öffnet ein Fenster mit **Titel**, **Beschreibung** und **Kategorie** (es schlägt die bereits verwendeten Kategorien vor) sowie **Übergeordnetes Experiment**, **Änderungen** und **Gelernt** (siehe unten). **Erneut schreiben** bittet das Hilfsmodell um eine frische Version, die ersetzt, was dort steht.

Was du oder ein Agent geschrieben hat, wird nie automatisch überschrieben; nur **Erneut schreiben** tut das. Die Läufe einer [vertraulichen Sitzung](/guide/sessions#keep-a-session-confidential) liest nur ein Hilfsmodell, das auf diesem Computer läuft; gibt es keins, bleibt ihr Experiment unverändert.

## Experimente, die auf anderen aufbauen

Eine Arbeitslinie liest sich als Baum von Experimenten, die jeweils auf einem anderen aufbauen und eine Sache ändern. Ein Experiment kann angeben:

- auf welchem Experiment es aufbaut (sein **Elternteil**);
- die eine Sache, die es dagegen **ändert** (höchstens 200 Zeichen);
- was es **gelernt** hat (höchstens 400, geschrieben, sobald seine Läufe seine Frage beantwortet haben, mit ihren Zahlen).

Ein Experiment, das auf einem anderen aufbaut, steht in der Seitenleiste darunter. **Baut auf**, **Änderungen:**, **Gelernt:** und **Darauf aufgebaut:** findest du im Tab **Erkenntnisse**.

Das Elternteil muss ein vorhandenes Experiment sein, und die Elternteile dürfen nicht zum Experiment selbst zurückführen: Du wirst benachrichtigt, wenn sie es täten. Wer sie festlegt:

- **Ein Agent** gibt **Elternteil** und **Änderungen** an, wenn er die ersten Läufe eines Experiments startet, das auf einem anderen aufbaut, und **Gelernt**, sobald seine Läufe die Frage beantwortet haben (das Tool experiment_describe). Das Hilfsmodell schreibt sie nie.
- **Du**: **Titel und Beschreibung bearbeiten** im ⋯-Menü des Experiments hat **Übergeordnetes Experiment** (eine Liste deiner anderen Experimente; **Keine** entfernt es), **Änderungen** und **Gelernt**.

Der Gewinn gegenüber dem Elternteil wird von der App berechnet, nicht von einem Modell.

- Die Referenz des Elternteils ist sein bester abgeschlossener Lauf bei der Metrik (ein Lauf, den du archiviert hast, zählt nicht).
- Was besser ist, wird wie überall in Experimenten entschieden: nach der Angabe des Laufs selbst, sonst nach dem Namen der Metrik (ein niedrigerer Loss ist besser).
- Auf der Seite des Laufs steht der Unterschied unter **Neueste Ergebnisse**. In der Nachricht, die die Sitzung nach dem Ende des Laufs erhält, steht er bei der ersten Zahl.
- Die Antworten an die Agenten (experiment_get und experiment_list) enthalten das Elternteil, was es ändert und gelernt hat, die darauf aufgebauten Experimente und den Gewinn mit dem Referenzlauf.
- Experimente, denen nie ein Elternteil gegeben wurde, funktionieren wie zuvor.

## Läufe vergleichen

Hake in der **Übersicht** oder in einer Lauftabelle die Kästchen neben den gewünschten Läufen an. Das Kästchen im Tabellenkopf wählt alle angezeigten Läufe aus. Die Leiste unten zeigt, wie viele du ausgewählt hast („3 ausgewählt“) und was du damit tun kannst.

- **Vergleichen** (ab 2 Läufen, bis zu 8);
- **Stern** (oder **Stern entfernen**);
- **Archivieren** (oder **Wiederherstellen**);
- **Stoppen** (wenn einige laufen oder warten; es fragt vorher nach und nennt die Anzahl);
- **Löschen** (die beendeten, über dasselbe Fenster wie **Datensatz löschen** bei einem einzelnen Lauf);
- **Tabelle erstellen**;
- × hebt die Auswahl aller auf.

Auf einem Smartphone sind diese hinter **Aktionen**, in einem Sheet vom unteren Rand. Die angehakten Läufe bleiben angehakt, während du zwischen Experimenten wechselst, sodass du Läufe verschiedener Experimente vergleichen kannst. **Vergleichen** öffnet ein Fenster, „3 Läufe vergleichen“, mit:

![Das Vergleichsfenster für drei Läufe: jeder Lauf mit der Farbe seiner Linie und eine Tabelle ihrer Metriken, in der der beste Wert jeder Zeile fett ist](images/experiments-compare.webp)

- Den Läufen, jeweils mit der Farbe ihrer Linie.
- **Metriken**: jede Metrik, die einer von ihnen hat, mit einer Spalte für jeden Lauf, der beste Wert jeder Zeile fett. Die ersten 15 werden angezeigt; **Alle N** zeigt den Rest.
- **Hyperparameter**: das Experiment, der Befehl, der Ordner, wo er lief, Commit, Seed und GPUs sowie jeder Hyperparameter nebeneinander. **Nur Unterschiede** (anfangs aktiviert) lässt die Zeilen weg, die in allen Läufen gleich sind; ein Unterschied wird markiert.
- **Diagramme**: die Kurven der Läufe, ein Diagramm für jede Metrik, eine Linie für jeden Lauf.

Das ⋯-Menü eines Experiments hat außerdem **Die letzten 6 vergleichen**, und sein Tab **Hyperparameter** **Die besten 6 vergleichen**.

### Versuchen, es zu widerlegen

Bevor du dich auf einen Gewinn verlässt, lässt **Versuchen, es zu widerlegen** am unteren Rand dieses Fensters einen Agenten, der nichts von der Arbeit gemacht hat, versuchen, ihn wegzuerklären.

1. Prüfe **Das zu prüfende Ergebnis** (ein Satz, aus den ausgewählten Läufen vorausgefüllt: ändere ihn so, dass er sagt, was du meinst).
2. Wähle die **Baseline** und wer sie ausführt (**Ausgeführt von**).
3. Klicke auf **Starten**.

Der Agent sucht nach anderen Erklärungen (Glücks-Seeds, eine nicht abgestimmte Baseline, ein Leak, ein Metrikfehler), führt Kontrollen in einem eigenen Experiment aus, auf einer Kopie deines Codes und mit Rückfrage, bevor er viel GPU-Zeit verbraucht, repariert nichts und meldet „Es hält stand“, „Es hält teilweise stand“ oder „Es hält nicht stand“ mit dem, was er versucht hat (Läufe auf anderen Computern bleiben außen vor).

## Evaluationen: immer gleich bewerten

Eine Evaluation ist die Art, wie ein Projekt Bewertungen vergibt: ein Befehl und eine Zahl, versiegelt, sodass jeder Lauf und jeder Agent auf dieselbe Weise bewertet wird.

- Die Dateien, die den Bewerter und die Daten ausmachen, gegen die bewertet wird, sind versiegelt, und solange sie abweichen, wird keine Bewertung vergeben.
- Jeder Score wird von der App aus einem eigenen Lauf des versiegelten Befehls berechnet, sodass sich zwei Zahlen vergleichen lassen, ohne sich zu fragen, wie sie entstanden sind.

Auf einem Computer listet die Spalte die Evaluationen unter **Evaluationen** über den Experimenten auf, jeweils mit:

- ihrem neuesten Score und wie er zur Baseline steht („0,431 · 0,019 besser“), oder
- „Noch kein Score“, „Bewertung läuft …“, solange einer läuft, „Weiterentwicklung · 37 von 200“, während [Weiterentwickeln](#evolve-searching-for-a-better-version) daran arbeitet, oder „geändert“ mit einer gelben Markierung, wenn ihre Dateien abweichen.

Auf dem Smartphone öffnest du Evaluationen in der **Übersicht**.

### Eine einrichten

Klicke oben auf **Mehr** (⋯) und dann auf [**Neue Evaluation**](/experiments?new=evaluation). Das Fenster hat vier Teile:

- **Was bewertet wird**:
  - ihr **Name** und der **Ordner** (ein Projekt, meist ein Git-Repository);
  - der **Befehl zum Bewerten** (zum Beispiel `python eval.py --split dev --seed {seed}`: Schreibe `{seed}` dorthin, wo der Seed hingehört, um mit mehreren Seeds zu bewerten);
  - **Die Zahl, die zählt**, so wie der Befehl sie ausgibt (`ndcg@10` für `ndcg@10=0.412`);
  - **Höher ist besser** oder **Niedriger ist besser**.
- **Was sich nicht ändern darf**: die Dateien und Ordner, die den Bewerter und seine Daten ausmachen. Tippe einen ein und klicke auf **Hinzufügen**, oder tippe auf die **Aus deinem Befehl vorgeschlagen**en. Steht `{seed}` im Befehl, legt **Seeds** fest, welche (1, 2, 3, wenn du sie nicht änderst).
- **Abschlusstest** (optional): ein eigener Befehl und ein **Zurückgehaltener Ordner** außerhalb des Projekts, den nur der Abschlusstest bekommt: Agenten, die im Projekt arbeiten, sehen ihn dort nicht. Der Befehl findet ihn als `$HYDOR_HELD_OUT`.
- **Ausführungsort**: die GPUs, die jeder Lauf braucht, ihr freier Speicher und ein Zeitlimit. Ihre Läufe warten auf diesem Computer wie alle anderen in der Warteschlange.

**Erstellen und versiegeln** versiegelt die Dateien (große Ordner brauchen eine Weile) und öffnet die Seite der Evaluation. Du weißt nicht, was du eintragen sollst? **Mit einem Agenten einrichten** oben im Fenster startet eine Anfrage in diesem Ordner: Der Agent liest, wie du trainierst und evaluierst, und schlägt die Evaluation vor, die nur erstellt wird, wenn du Ja sagst.

### Die Seite der Evaluation

Unter ihrem Namen stehen die Zahl, welche Richtung besser ist, die Seeds und der Befehl (tippe darauf, um ihn ganz zu sehen), dann „Versiegelt am 24. Nov.: 4 Dateien, alle unverändert“.

![Die Seite einer Evaluation: der versiegelte Befehl, die Kacheln für Baseline, neuesten Score und Abschlusstest sowie ein Diagramm ihrer Scores im Zeitverlauf mit gestrichelter Baseline](images/experiments-evaluation.webp)

Drei Kacheln folgen:

- **Baseline**: der Score, mit dem die anderen verglichen werden. Anfangs steht dort „Noch nicht gemessen“: Klicke auf **Baseline messen**. **Neu messen** ist in ihrem Menü.
- **Neuester Score**: seine Zahl, sein Branch und wie er zur Baseline steht („0,019 besser als die Baseline“; „Gleich wie die Baseline, im Rahmen des Rauschens“, wenn der Unterschied leicht Zufall sein könnte), dazu, wie oft der Zufall allein einen solchen Unterschied ergäbe.
- **Abschlusstest**: **Hinzufügen**, **Abschlusstest ausführen …**, oder seine Zahl und wie oft er seit dem Versiegeln gelaufen ist.

Ab zwei Scores zeigt ein Diagramm jeden im Zeitverlauf, mit seiner Streuung über die Seeds und der Baseline als gestrichelter Linie. **Weiterentwickeln …** im ⋯-Menü der Seite startet die Suche nach einer besseren Version ([Weiterentwickeln](#evolve-searching-for-a-better-version)), und sobald es eine gibt, listet **Weiterentwickeln** sie zwischen dem Diagramm und den Scores auf.

**Bewertungen** listet sie auf, die neuesten zuerst: wann, wo (Branch und Commit, „mit nicht committeten Änderungen“, falls so), wer sie angefordert hat, den Score und den Vergleich. Das Menü eines Scores hat:

- **Als Baseline verwenden**;
- das Öffnen seiner Läufe;
- das Stoppen oder Löschen.

Das Löschen eines Scores oder der Evaluation (**Löschen …** im ⋯-Menü der Seite) löscht auch ihre Läufe und sagt, was sie in ihre eigenen Laufordner geschrieben haben, mit **Diese Dateien behalten**, wenn das mehr als 100 MB sind, wie beim Löschen eines Laufs. Wenn ein Score fehlgeschlagen ist, weil der Befehl die Zahl nicht ausgegeben hat, werden die Namen angezeigt, die er ausgegeben hat: Tippe auf einen, um ihn stattdessen zu verwenden (es wird neu versiegelt).

**Jetzt bewerten** bewertet den Ordner. Hat das Repository Git-Worktrees, fragt es „Was in welchem Ordner bewerten?“: den Ordner selbst oder einen der Worktrees, nach seinem Branch. Eine Evaluation kann ihren eigenen Ordner, einen Ordner darin oder einen Git-Worktree desselben Repositorys bewerten.

### Wenn sich die versiegelten Dateien ändern

Weicht eine versiegelte Datei ab, sagt ein gelber Hinweis, welche, und Bewertungen warten, bis sie wieder übereinstimmen. Du hast drei Möglichkeiten:

- **Änderungen anzeigen**: jede Datei als Geändert, Fehlend oder Neue Datei markiert, mit dem, was sich darin geändert hat.
- **Wiederherstellen**: schreibt die versiegelten Kopien über sie und sagt, was nicht wiederhergestellt werden konnte und warum (seither hinzugefügte Dateien bleiben).
- **Neu versiegeln …**: übernimmt die Dateien, wie sie jetzt sind.
  - Frühere Scores werden nicht mehr mit neuen verglichen (sie bleiben, eingeklappt unter **Vor dem neuen Versiegeln**), und die Baseline muss neu gemessen werden.
  - Das Ändern des Befehls, der Zahl oder der versiegelten Dateien mit **Bearbeiten…** versiegelt ebenfalls neu.

### Der Abschlusstest

**Abschlusstest ausführen …** (auf seiner Kachel oder im Menü der Seite) sagt, wie gut deine Arbeit wirklich bei Daten abschneidet, auf die nichts abgestimmt wurde. Jeder Blick verrät ein wenig weniger, führe ihn also aus, wenn du glaubst, fertig zu sein; das Fenster sagt, wie oft er seit dem Versiegeln gelaufen ist. Gibt es Git-Worktrees, fragt es außerdem, auf welchem er läuft (**Mit dem Stand in**).

### Was Agenten tun können

Agenten können:

- die Evaluationen lesen;
- einen Score für ihren Ordner anfordern (die App führt den versiegelten Befehl selbst aus; sie melden diese Zahl, nicht ihre eigene). Gibt es noch keine Baseline, enthält die Antwort auch die neuesten Scores anderer Ordner und Branches, damit sie vergleichen können, ohne sie erneut auszuführen;
- eine neue Evaluation vorschlagen (du siehst jeden Teil davon auf einer Karte, und sie wird nur erstellt, wenn du Ja sagst);
- versiegelte Dateien wiederherstellen.

Sie können keine selbst erstellen oder versiegeln, die Baseline festlegen oder den Abschlusstest ausführen oder lesen. Solange dein [Limit für die GPU-Stunden der Agenten](#what-agents-may-use-gpu-hours) erreicht ist, werden ihre Scores einer Evaluation, die eine GPU braucht, abgelehnt.

Läufe, die im Ordner einer Evaluation gestartet wurden, sagen auf ihrer Seite, ob deren Dateien beim Start wie versiegelt waren, und eine Lauftabelle markiert die, bei denen das nicht so war, mit einem gelben Zeichen. Ein Lauf, der eine Evaluation bewertet hat, führt zu ihr zurück.

## Weiterentwickeln: Suche nach einer besseren Version

Beim Weiterentwickeln werden viele kleine Änderungen an den Dateien ausprobiert, die du angibst. Jede wird mit der Auswertung bewertet, und die beste bleibt erhalten. Deine eigenen Dateien bleiben unberührt: Jede Änderung wird in einer eigenen Kopie der App ausprobiert, die aus deinem letzten Commit erstellt wird. Zum Schreiben der Änderungen wird das [Hilfsmodell](/guide/agents-models#choose-the-helper-model) der App verwendet. Jede Änderung baut auf einer der bisher besten Versionen auf.

```mermaid
flowchart TD
  A[Deine Version wird mit jedem Seed bewertet] --> B[Das Modell schreibt eine Änderung für eine der besten Versionen]
  B --> C[Die Änderung wird in einer Kopie ausprobiert und mit einem Seed bewertet]
  C --> D{Schlägt sie ihre Entwicklungslinie?}
  D -- nein --> E[Sie bleibt mit ihrer Bewertung in der Liste]
  D -- ja --> F[Sie wird mit allen Seeds bewertet]
  F --> G{Wäre sie ein neuer Bestwert?}
  G -- nein --> E
  G -- ja --> H[Ein Prüfer liest die Änderung]
  H --> I{Ist die Verbesserung echt?}
  I -- nein --> J[Nicht gezählt]
  I -- ja --> K[Neuer Bestwert]
  E --> L{Zeit aufzuhören?}
  J --> L
  K --> L
  L -- nein --> B
  L -- ja --> M[Den besten Stand als Branch übernehmen]
```

Es lohnt sich bei einer Datei, deren Qualität die Auswertung gut messen kann: eine Heuristik, eine Bewertungsfunktion, ein Prompt, eine langsame Routine. Es lohnt sich nicht, wenn die Auswertung schwach ist (wenige Beispiele, eine Zahl, die sich leicht austricksen lässt): Eine Suche findet die Schwachstellen von allem, was sie bewertet. Lege deshalb einen [Abschlusstest](#the-final-test) mit Daten fest, die die Suche nie sieht.

### Eine Suche starten

Öffne die Seite der Auswertung, klicke auf ⋯ und dann auf **Weiterentwickeln …**. Das Fenster fragt:

- **Was darf geändert werden?** Gib eine Datei ein und klicke auf **Hinzufügen**, oder tippe auf eine der Dateien unter **Vorgeschlagen**: bis zu 8 Textdateien, die committet sind und seitdem nicht geändert wurden. Eine Datei, die von der Auswertung geschützt wird, kann nicht geändert werden: Das wird dir mitgeteilt.
- **Was soll ausprobiert werden?** (optional): ein paar Zeilen, zum Beispiel „Mach den Reranker schneller, ohne nDCG@10 zu verlieren“.
- **Wie viele Versuche**: 50, 100, 200 oder **Andere** für eine eigene Zahl (10 bis 2.000).
- **Starten**: **Wenn eine GPU frei ist** oder **Heute Abend**.
  - **Heute Abend** funktioniert nur in deinen Nachtstunden (siehe [Läufe, die auf die Nacht warten](#runs-that-wait-for-the-night)), über so viele Nächte, wie nötig sind.
  - Tagsüber steht dort **Wartet auf die Nacht (ab 23:00)**, und es wird kein Modell angefragt. **Stoppen nach (Stunden)** zählt nur die Nächte, und die Mitteilung am Morgen sagt, wie weit die Suche gekommen ist.
- Unter **Mehr**: **Stoppen nach (Stunden)**, **Wie viele gleichzeitig** (1 bis 4) und **Stoppen, wenn so viele Versuche in Folge nichts Besseres gebracht haben** (40, wenn du es nicht änderst).

Klicke auf **Starten**. Zuerst wird deine Ausgangsversion mit allen Seeds der Auswertung bewertet, dann beginnt die Suche. Bei einer Auswertung ohne Baseline steht statt **Starten** die Schaltfläche **Baseline messen**.

### Die Seite der Suche lesen

Ihre Zeile unter **Weiterentwickeln** auf der Seite der Auswertung lautet zum Beispiel „Läuft · 37 von 200 versucht“, „Fertig · 0,035 besser als der Start“ oder „Gestoppt“. Klicke darauf, um sie zu öffnen.

![Die Seite einer Weiterentwicklung: die Kacheln Start, Bisher am besten und Habe es versucht, ein Diagramm aller Versuche mit dem bisher besten Stand als Stufenlinie und die Liste der ausprobierten Änderungen](images/experiments-evolve.webp)

Oben stehen ihr Zweck, ihr Zustand (zum Beispiel „Fertig: kein neuer Bestwert in den letzten 40“) und:

- **Pausieren** oder **Fortsetzen**;
- **Stoppen** (danach kann sie nicht fortgesetzt werden);
- ⋯ mit **Löschen …**: Die Versuche, ihre Bewertungen und Arbeitskopien werden gelöscht; ein Branch, den du übernommen hast, bleibt bestehen. Es wird angezeigt, was ihre Läufe in ihre eigenen Lauf-Ordner geschrieben haben, mit **Diese Dateien behalten**, wenn es mehr als 100 MB sind.

Darunter folgen drei Kacheln:

- **Start**: die Bewertung deiner Version.
- **Bisher am besten**: die beste Bewertung, wie viel besser sie als der Start ist, eine Zeile dazu, was geändert wurde, und **Änderung ansehen**.
- **Habe es versucht**: wie viele von wie vielen, wie viele fehlgeschlagen sind und wie oft ein Modell gefragt wurde.

Ein Diagramm zeigt jeden Versuch der Reihe nach. Eine schnelle erste Bewertung (**Nur erster Seed**) ist blasser als eine, die mit **Alle Seeds** geprüft wurde. Fehlgeschlagene Versuche sind Markierungen am unteren Rand, **Bisher am besten** ist eine Stufenlinie und **Start** eine gestrichelte Linie. Klicke auf einen Punkt, um den Versuch zu öffnen.

#### Was ausprobiert wurde

**Was ausprobiert wurde** listet die Versuche auf, die neuesten zuerst. Jeder zeigt, was er geändert hat, seine Bewertung (oder warum er fehlgeschlagen ist), wie er zum Start steht, auf welcher Version er aufbaut (**Baut auf**) und welches **Modell** ihn geschrieben hat (**Schnell**, oder gelegentlich **Stark**).

- Ein Versuch bekommt zuerst eine schnelle Bewertung mit einem Seed. Nur einer, der den Bestwert seiner Entwicklungslinie schlägt, wird mit allen Seeds geprüft, und nur diese volle Bewertung kann ihn zum besten Stand machen.
- **Neuer Bestwert** kennzeichnet die Versuche, die zum Zeitpunkt ihrer Bewertung die besten waren, **Am besten** den jetzt besten.
- Öffne einen Versuch, um seine Änderung Datei für Datei zu sehen und **Diesen übernehmen** zu wählen.

#### Die Prüfung

**Jeder neue Bestwert wird geprüft, bevor er zählt.** Bei einem Versuch, dessen volle Bewertung ihn zum besten seiner Entwicklungslinie machen würde, steht **Wird geprüft …**, während ein Modell, das keine der Änderungen geschrieben hat, liest, was geändert wurde, das Ende des Protokolls und wie seine Läufe im Vergleich zu denen des Starts abschneiden (wie lange sie gedauert haben, wie viel GPU-Speicher sie belegt haben, ob sie die Zahl häufiger ausgeben).

Es sucht nach einer Bewertung, die ohne echte Verbesserung zustande kam:

- die geänderten Dateien geben die Zahl selbst aus oder schreiben sie,
- sie lesen die Daten der Auswertung,
- sie passen sich den bewerteten Beispielen an,
- oder sie erledigen weniger von der Arbeit und verbergen das.

Die Prüfung vergibt eine dieser Markierungen:

| Markierung | Bedeutung |
| --- | --- |
| **Nicht gezählt** | Der Prüfer hat einen solchen Trick gefunden. Der Versuch bleibt mit seiner Bewertung und der Begründung des Prüfers in der Liste, wird aber nie zum besten Stand, und kein späterer Versuch baut auf ihm auf. |
| **Zweifelhaft** | Der Prüfer hatte Zweifel daran, und er zählt trotzdem. |
| **Nicht geprüft** | Der Prüfer konnte ihn nicht prüfen (das Modell war nicht erreichbar, oder die Suche wurde vorher gestoppt). |

Öffne einen Versuch, um seine **Prüfung** zu lesen. Wenn du meinst, dass der Prüfer bei einem nicht gezählten Versuch falsch lag, zählt **Trotzdem zählen** ihn doch, und er kann dann zum besten Stand werden.

#### Was gefunden wurde

**Was gefunden wurde, fließt in die Erkenntnisse des Projekts ein.** Wenn eine Suche fertig ist oder gestoppt wird, nachdem sie eine bessere Version gefunden hat, hält die App eine [Erkenntnis](/guide/memory#findings-what-was-tried-and-what-came-of-it) für das Projekt fest. Sie nennt:

- ob eine Version den Start geschlagen hat,
- die Änderung der besten Version,
- ihre Bewertung im Vergleich zu der des Starts über die Seeds,
- wie viele Versuche gemacht wurden,
- und dass ein aus vielen Versuchen ausgewählter Bestwert auf neuen Daten wahrscheinlich schlechter abschneidet.

Agenten sehen sich die Erkenntnisse an, bevor sie etwas ausprobieren, damit sie nicht blind noch einmal auf dieselbe Weise suchen. Solange Memory ausgeschaltet ist, wird nichts festgehalten.

### Den besten Stand übernehmen

**Besten Stand übernehmen** (und **Diesen übernehmen**) fragt zuerst nach und legt dann in deinem Repository einen Branch mit dieser Version an: Die Dateien, die du ausgecheckt hast, bleiben unberührt. Die Seite zeigt „Übernommen als <Branch>“, was ihn auf der [Git-Seite](/git) öffnet. Wird erneut übernommen, kommt ein Commit auf demselben Branch hinzu. Hatte der Prüfer Zweifel an dieser Version oder konnte er sie nicht prüfen, steht das in der Nachfrage.

Der Abschlusstest hat die übernommene Version noch nicht gesehen. Um sie damit zu prüfen, wechsle in deinem Ordner auf den Branch (oder lege einen Git-Worktree davon an) und klicke auf der Seite der Auswertung auf **Abschlusstest ausführen …**.

### Was es kostet

Jeder Versuch führt die Auswertung aus (einen Seed, dann alle, wenn er vielversprechend ist) und fragt einmal ein Modell, oder zweimal, wenn die erste Antwort nicht verwendbar ist. Ein Versuch, der ein neuer Bestwert würde, wird außerdem einmal vom starken Modell, dem Prüfer, gelesen. Bei GPUs warten seine Läufe in der Schlange wie alle anderen.

**Pausieren** hält neue Versuche an, und **Stoppen nach (Stunden)** sowie „nichts Besseres in Folge“ verhindern, dass es nutzlos weiterläuft.

Agenten können mit deinem Ja auf einer Karte eine Suche starten (die Karte nennt die höchstmögliche Anzahl an GPU-Stunden, wenn die Auswertung ein Zeitlimit hat) und verfolgen, wie sie läuft.

Sie können keine löschen und keinen Versuch zählen, den der Prüfer nicht gezählt hat. Sie können auch keine Suche starten oder fortsetzen, die eine GPU belegt, solange dein [Limit für die GPU-Stunden der Agenten](#what-agents-may-use-gpu-hours) erreicht ist. Eine bereits laufende wartet am Limit, ihre Zeit wird nicht mitgezählt: Ihre Seite nennt den Grund und hat **Laufen lassen**.

## Ergebnistabellen für dein Paper

**Tabelle erstellen** (aus markierten Läufen, dem ⋯-Menü eines Experiments oder seinem Tab **Hyperparameter**) zeigt die Tabelle so, wie du sie wählst.

![Das Fenster „Tabelle erstellen“ für einen Sweep: die Metriken als Spalten, eine Zeile für jede Lernrate, die Baseline und der Test dagegen, und die Tabelle mit ihren besten Werten in Fettdruck und einem Kreuz](images/experiments-table.webp)

- **Spalten**: die Metriken. Klicke auf eine, um sie hinzuzufügen oder zu entfernen, und auf ihren Pfeil, um umzuschalten, welche Richtung besser ist.
- **Zeilen**: wofür eine Zeile steht (siehe unten).
- **Baseline**: die Zeile, mit der die anderen verglichen werden (die erste Zeile, wenn du keine auswählst).
- **Mit der Baseline vergleichen**: wie die Zeilen verglichen werden (siehe unten).
- **Bildunterschrift**.

**Zeilen** können sein:

- **Eine Zeile pro Experiment**;
- **Eine Zeile pro Befehl**, was Läufe verschiedener Skripte oder Flags auch dann unterscheidet, wenn ihre Hyperparameter gleich sind.
  - Der Seed wird aus jedem Befehl herausgenommen, ebenso alles, was nur angibt, wohin geschrieben wird oder von welchem Checkpoint aus es weitergeht, sodass die Seeds eines Befehls eine Zeile ergeben.
  - Die Zeile wird nach ihrem Skript benannt, sonst nach den Flags, die sich unterscheiden, sonst nach dem Anfang des Befehls;
- eine Zeile pro Wert eines Hyperparameters, der sich zwischen den Läufen unterscheidet (**Eine Zeile pro Wert von lr**).

**Mit der Baseline vergleichen** kann sein:

| Test | Was er macht |
| --- | --- |
| **Für mich wählen** | Gepaart über Beispiele, wenn die Läufe Bewertungen pro Beispiel behalten haben, sonst gepaart über Seeds, wenn die Läufe der Zeilen dieselben Seeds haben, sonst Welch-t-Test über Seeds. |
| **Welch-t-Test über Seeds** | Vergleicht die Seeds der Zeilen als zwei Gruppen. |
| **Gepaarter t-Test (nach Seed oder Beispiel)** | Paart die Läufe nach Seed oder nach Beispiel. |
| **Gepaarter Bootstrap über Beispiele** | Zieht die Beispiele gepaart neu. |
| **Kein Test** | Zeigt nur die Zahlen. |

### Die Tabelle lesen

Jede Zelle zeigt den Mittelwert ± die Standardabweichung über die Läufe der Zeile (ihre Seeds). Der beste Wert jeder Spalte ist fett.

- Ein Kreuz (†) kennzeichnet eine Zelle, die nach der Holm-Korrektur für den Test mehrerer Zeilen mit p < 0,05 besser als die Baseline ist, ein Doppelkreuz (‡) eine, die schlechter ist.
- Wenn die Seeds eine Zahl kaum verändern (sie kommt für jeden Seed gleich oder fast gleich heraus) und die Läufe keine Bewertungen pro Beispiel behalten haben, bekommt dieser Vergleich keine Markierung: Ein Hinweis unter der Tabelle sagt, dass ein Test über Seeds wenig aussagt und dass man pro Beispiel vergleichen sollte.
- Eine Zeile, deren Bewertungen pro Beispiel bei jedem Beispiel mit denen der Baseline übereinstimmen, gilt als gleich, und ein Hinweis unter der Tabelle sagt das (im kopierten Markdown stehen diese beiden Hinweise als Kleingedrucktes unter der Tabelle, im LaTeX als Kommentar).
- Bei einer Zeile pro Wert eines Hyperparameters bilden die Läufe, die ihn nicht haben, eine eigene Zeile mit entsprechendem Namen (**ranker nicht gesetzt**).
- Fahre über eine Zelle, um ihre p-Werte zu sehen.
- Eine Zeile unter der Tabelle nennt, welcher Test durchgeführt wurde und was weggelassen wurde (Läufe, die nicht beendet oder nicht fertig geworden sind, oder ohne diese Metriken, benannt mit dem, was sie stattdessen melden).
- Hinweise dort sagen auch, wenn die Läufe in den Zeilen nicht alle denselben Code ausgeführt haben und wenn die Läufe einer Zeile verschiedene Checkpoints nennen.

### Die Tabelle verwenden

- **LaTeX kopieren**: eine `table` mit den Linien von booktabs (füge `\usepackage{booktabs}` zu deiner Präambel hinzu), den besten Wert in `\textbf`, `$\pm$`, Kreuzen und Doppelkreuzen und einer Bildunterschrift, die sagt, wie die Zellen zu lesen sind.
- **Markdown kopieren** und **CSV herunterladen** (je Metrik Mittelwert, Standardabweichung, Anzahl der Läufe, p-Werte und Urteil: besser als die Baseline, schlechter oder gleich, was bedeutet, dass der Test keinen Unterschied gefunden hat).
- **In ein LaTeX-Dokument einfügen**: Wähle eines deiner LaTeX-Dokumente (in den Dateien eines Projekts oder bei seiner Unterhaltung abgelegt), dann eine seiner Dateien.
  - Die Tabelle kommt vor `\end{document}` (oder ans Ende einer Datei ohne dieses), oder an die Stelle der Tabelle, die sie dort zuvor erzeugt hat, wobei deine eigene Bildunterschrift und dein eigenes Label erhalten bleiben.
  - Sie wird als neue Version des Dokuments gespeichert, wie deine eigenen Änderungen.

Eine Tabelle wird gespeichert, wenn du sie kopierst oder in ein Dokument einfügst.

Ihr LaTeX enthält direkt über dem tabular eine Zeile `% hydor:table <id>`: Lass sie dort stehen, damit die Prüfung vor dem Einreichen die Zahlen aus den Läufen neu berechnen und sagen kann, welche sich geändert haben. **Ergebnistabellen** im Menü (⋯) oben auf der Seite listet die gespeicherten Tabellen auf: Öffne eine, um sie erneut zu kopieren oder einzufügen, oder wähle **Neu berechnen**, um sie aus ihren Läufen im jetzigen Stand neu zu berechnen.

### Bewertungen pro Beispiel

Für gepaarte Tests über Beispiele (Anfragen beim Retrieval, Sätze bei der Übersetzung) schreibt ein Lauf eine Datei mit Bewertungen pro Beispiel und gibt sie unter **Bewertungen pro Beispiel** an.

- Die Datei ist im JSON-Lines-Format mit einer `id` (oder `qid`, `query`, `example`) und einer Zahl pro Metrik, zum Beispiel `{"id": "q12", "ndcg@10": 0.53}`, oder die Zeilen von trec_eval -q.
- Sie kann `{name}`-Platzhalter wie der Befehl enthalten (`{run}` ist die ID des Laufs) und mit `$HYDOR_RUN_DIR/` beginnen, dem eigenen Ordner des Laufs; die Datei wird mit dem Lauf aufbewahrt, wenn er endet.
- Ein Lauf, der `scores.jsonl` in `$HYDOR_RUN_DIR` schreibt, muss sie gar nicht benennen, sodass die Läufe eines Sweeps jeweils ihre eigene behalten.

## Sweeps

Ein Sweep ist ein einzelner Befehl mit einem Platzhalter für jeden Hyperparameter, der für jede Kombination ihrer Werte einmal ausgeführt wird. Klicke oben auf **Mehr** (⋯), dann auf [**Neuer Sweep**](/experiments?new=sweep) (oder auf **Neuer Sweep in diesem Experiment** im Menü eines Experiments, oder auf **Ein Sweep** unter „Neuer Lauf“):

1. Gib den Befehl ein und setze `{name}` dorthin, wo der Wert eines Hyperparameters stehen soll: `python train.py --lr {lr} --batch {batch}`.
2. Gib unter **Hyperparameter und ihre Werte** jedem Hyperparameter seine Werte: `lr` und `0.001, 0.0003, 0.0001`. Mit **Hyperparameter hinzufügen** kommt ein weiterer dazu.
3. Wähle **Jede Kombination** oder **Eine Zufallsstichprobe** davon (**höchstens** N Läufe).
4. Um die Läufe zu stoppen, die nicht gewinnen werden, lege unter **Metrik für vorzeitigen Abbruch** eine Metrik fest und in welche Richtung sie besser wird.
   - Ein Lauf, dessen Metrik bei einem Schritt schlechter ist als der Median der anderen Läufe bei diesem Schritt, wird gestoppt (**Vorzeitig gestoppt**), sobald drei andere diesen Schritt erreicht haben.
   - Das funktioniert auch bei einem Sweep, der an einen anderen deiner Computer geschickt wird: Dieser Computer beurteilt ihn, während er die Läufe dort verfolgt.
5. Gib dem **Experiment** einen Namen und klicke auf **Start N runs**.

![Das Fenster „Neuer Sweep“: ein Befehl mit Platzhaltern, die Werte jedes Hyperparameters, jede Kombination und der vorzeitige Abbruch](images/experiments-sweep.webp)

Die Läufe des Sweeps bilden ein Experiment wie jedes andere: Die Tabelle der Läufe hat für jeden Hyperparameter eine Spalte, und der Tab **Diagramme** zeichnet die Kurven. Der Tab **Hyperparameter** zeigt, wie der Sweep verlaufen ist:

- sein bester Lauf (nach der Metrik, die du wählst, jeweils der beste oder der letzte Wert eines Laufs),
- welche Hyperparameter am wichtigsten sind,
- und jeder einzelne im Vergleich zur Metrik.

Von dort aus kannst du **Tabelle erstellen** oder **Die besten 6 vergleichen**. Die Benachrichtigung, dass ein Sweep beendet ist, öffnet diesen Tab.

## Ausführungsorte

**Mehr** (⋯) oben → [**Ausführungsorte**](/experiments?places=1) hat drei Teile.

![Das Fenster „Ausführungsorte“: die GPUs und Limits dieses Computers, die Nachtstunden, andere Computer und die Cluster](images/experiments-places.webp)

### Dieser Computer

- Seine GPUs.
- **Jobs without a GPU: at most N at once** (zunächst die Hälfte seiner Threads, von 1 bis 16; eine Zahl, die du festlegst, bleibt erhalten).
- **Läufe teilen sich eine GPU, wenn ihr Speicherbedarf passt** (an, solange du es nicht ausschaltest; siehe [Wie die Warteschlange auswählt](#how-the-queue-chooses)).
- **Agents' runs: at most N GPU hours in seven days** (leer für kein Limit; siehe [Was Agenten nutzen dürfen](#what-agents-may-use-gpu-hours)).
- Seine Nacht: **Nacht von** und **An**, sowie **Wenn die Nacht endet** (siehe [Läufe, die auf die Nacht warten](#runs-that-wait-for-the-night)).

### Andere Computer und Cluster

- **Andere Computer**: die unter [Einstellungen → Computer](/settings?s=machines), die verbunden sind.
  - Ein Lauf, der an einen davon geschickt wird, wird dort aufbewahrt und beobachtet: Sein Agent auf Abruf und seine Benachrichtigungen gehören diesem Computer (seine Benachrichtigungen kommen hier bei dir an, wie alle von diesem Computer), und diese Seite verfolgt ihn.
  - Die Liste hier zeigt auch die Läufe jedes verbundenen Computers, markiert mit dem Ort, an dem sie laufen; ein Lauf wird beim Öffnen dort gelesen, und **Stoppen** stoppt ihn dort.
- **Cluster**: Computer, die du über SSH erreichst und auf denen nichts installiert werden muss, und [Hugging Face Jobs](#hugging-face-jobs), die stundenweise über dein Hugging-Face-Konto bezahlt werden.

### Cluster hinzufügen

Klicke auf [**Cluster hinzufügen**](/experiments?cluster=new) und gib an:

- **Name** und **SSH-Host**: so, wie du ihn nach `ssh` eintippen würdest, ein Eintrag deiner `~/.ssh/config` oder `me@login.cluster.edu`. Der Server der App verbindet sich mit seinen eigenen SSH-Keys und fragt nie nach einem Passwort. Deshalb braucht er dort einen Key, der ohne Passwort funktioniert (`ssh-copy-id`), und der Host-Key des Clusters muss bekannt sein (einmal von einem Terminal aus mit `ssh` verbinden).
- **SLURM** oder **Einfaches SSH**.
- **Entfernter Ordner für Laufprotokolle** (zu Beginn `~/hydor-runs`) und bei SLURM seine **Partition** und sein **Konto**.
- **Vorbereitende Befehle**, die dort vor jedem Job ausgeführt werden: `module load cuda/12.1`, `source ~/venvs/ml/bin/activate`.

**Überprüfen** versucht `ssh host true`, dann bei SLURM `sinfo` (listet die Partitionen auf) oder bei einfachem SSH `nvidia-smi` und tmux. **Hinzufügen** behält ihn; in der Liste hat jeder Cluster **Überprüfen** und **Entfernen**.

Ein Job für einen Cluster läuft dort in einem Ordner (der Code muss dort schon sein: klone ihn dorthin).

#### SLURM

Bei **SLURM** schreibt die App ein Batch-Skript mit dem, was der Job braucht (seine GPUs als `--gres=gpu:N`, Prozessoren, Speicher, die Stunden als `--time`, die Partition und das Konto), deinen vorbereitenden Befehlen und dem Befehl.

- **Bevor sie ihn abschickt**, fragt sie den Cluster mit `sbatch --test-only` danach.
  - Eine Anfrage, die der Cluster ablehnt (kein Knoten hat, was verlangt wird, keine solche Partition, mehr Zeit, als die Partition erlaubt, ein Problem mit dem Konto), schlägt sofort fehl, mit einer Erklärung in einfachen Worten und danach der eigenen Zeile des Clusters.
  - Wenn das sbatch eines Clusters kein `--test-only` kennt oder länger als 20 Sekunden zum Antworten braucht, wird der Job ohne diese Prüfung geschickt.
- **Wenn er angenommen wird**, erscheint die vorsichtige Schätzung des Clusters, wann er starten würde, in seinem Status („In der Warteschlange des Clusters. Die vorsichtige Schätzung des Clusters für den Start ist Montag, 02:15 Uhr; oft startet er viel früher“). Auf einem ausgelasteten Cluster kann diese Schätzung um Tage zu spät sein für einen Job, der innerhalb von Sekunden startet, plane also nicht damit.
- **Solange er wartet**, sagt sein Status, warum, mit dem Wort von SLURM und in einfachen Worten („andere Jobs haben Vorrang (Priority)“) und, sobald squeue einen nennt, ungefähr, wann er den Start erwartet, aktualisiert, wenn sich das um mehr als zehn Minuten verschiebt.
- **Solange er läuft**, verfolgt die App ihn mit squeue und sacct, kopiert sein Protokoll hierher, während es wächst, und liest dabei die neuen Zeilen seiner **Metrikdatei** (eine Datei, die noch nicht da ist, ist kein Fehler). Seine Bewertungen pro Beispiel holt sie zurück, wenn er endet.
- **Stoppen** bricht ihn mit scancel ab (ein Lauf, der Sekunden an Vorwarnung angefordert hat, bekommt zuerst Strg+C, mit `scancel --signal=INT --full`).

Wenn er schlecht endet, sagt der Status, was passiert ist und was zu tun ist:

- Er hat das Zeitlimit des Clusters erreicht (gib ihm mehr Stunden oder eine Möglichkeit, weiterzumachen);
- der Cluster hat ihn wegen Speicher gestoppt (und wie viel er angefordert hatte; manche Cluster lassen einen Job darüber hinausgehen, indem sie auf die Festplatte auslagern, statt ihn zu stoppen);
- der Cluster hat seinen Platz zurückgenommen (preempted);
- oder er wurde dort abgebrochen.

Das eigene Zeitlimit von SLURM gibt keine Vorwarnung der App.

#### Einfaches SSH

Bei **einfachem SSH** werden die GPUs dort wie hier gewählt (aber nie geteilt: ein Lauf von dir pro GPU), und der Lauf geht dort in tmux. Die App hält dort auch sein **Zeitlimit (Stunden)** ein, mit der Vorwarnung, solange die App läuft, und liest seine Metrikdatei und Bewertungen auf dieselbe Weise. Pro Cluster bleibt eine SSH-Verbindung offen, deshalb kostet das Verfolgen der Läufe wenig.

### Hugging Face Jobs

[Hugging Face Jobs](https://huggingface.co/docs/huggingface_hub/guides/jobs) führt einen Befehl auf der Hardware von Hugging Face aus, minutenweise über dein Hugging-Face-Konto bezahlt (dafür braucht es ein Pro-Konto oder eine Organisation mit einer Zahlungsmethode). Jeder Lauf ist dort ein Job. Klicke auf [**Cluster hinzufügen**](/experiments?cluster=new), wähle **Hugging Face Jobs** und gib an:

- **Name** und **Namespace**: dein Hugging-Face-Benutzername oder eine Organisation von dir, die für die Jobs bezahlt.
- **Token-Key**: der Name des Keys im Tresor, der dein Token enthält (`HF_TOKEN`, solange du es nicht änderst).
  - Wenn er dort nicht ist, füge das Token unter **Dein Hugging-Face-Token** ein und klicke auf **Im Tresor speichern**: Es landet unter [Keys](/apps/connected?tab=keys) für huggingface.co und hf.co und wird nie wieder angezeigt.
  - Es muss eines sein, das schreiben darf (erstelle eines auf huggingface.co unter Settings → Access Tokens).
- **Standard-Flavor**: die Hardware, die ein Lauf bekommt, solange er keine andere nennt (zu Beginn `cpu-basic`; `t4-small`, `l4x1`, `a10g-small`, `a100-large` …).
- **Repository**: ein privates Dataset im Hub, das den Code der Läufe und das, was sie zurückschicken, aufnimmt (`<namespace>/hydor-runs`, solange du es nicht änderst; es wird angelegt, wenn es fehlt).
- **Docker-Image**: eines mit Python (ein PyTorch-Image mit CUDA, solange du es nicht änderst) und **Setup-Befehl**, der im Ordner des Codes vor dem Befehl jedes Laufs ausgeführt wird (er installiert `requirements.txt`, wenn der Ordner eine hat, solange du es nicht änderst).

**Überprüfen** fragt Hugging Face, wem das Token gehört und ob es Jobs für den Namespace ausführen darf, und listet die Flavors mit ihren Preisen pro Stunde auf (es füllt **Namespace** aus, wenn er leer ist).

#### Wie ein Lauf dort abläuft

Ein Lauf dort startet aus einem Ordner **auf diesem Computer** in einem Git-Repository.

1. Sein Code wird so verpackt, wie er beim Einreihen in die Warteschlange war (der Commit, die nicht committeten Änderungen und die mitgenommenen Dateien, wie [Was ein Lauf aufzeichnet](#what-a-run-records) sagt; höchstens 100 MB verpackt) und als `runs/<run>/code.tar.gz` im Repository abgelegt.
2. Der Job holt ihn ab und führt das Setup und den Befehl im Ordner des Laufs im Code aus.
3. Danach schickt er, was der Lauf in `$HYDOR_RUN_DIR` geschrieben hat, nach `runs/<run>/out/` (jede Datei bis 50 MB, insgesamt 200 MB und 500 Dateien; was ausgelassen wird, steht auf der Seite des Laufs).
4. Wenn er endet, holt die App das in den Ordner des Laufs hier, sodass seine Bewertungen pro Beispiel und seine **Metrikdatei** gelesen werden wie bei einem Lauf hier.

Sein Protokoll kommt während des Laufs hierher, also funktionieren Metriken, Fortschritt und der Agent auf Abruf wie gewohnt. Das Token geht nur als sein Secret `HF_TOKEN` an den Job (der Lauf kann es auch nutzen, um geschützte Modelle zu lesen oder in den Hub zu pushen), nie in seinem Befehl oder seinen Variablen. Ein Lauf zeichnet seinen Job auf, mit einem Link zu dessen Seite dort (**Sein Job auf Hugging Face**), seinem Flavor und dem Preis pro Stunde des Flavors zum Zeitpunkt des Absendens.

#### Was ein Lauf dort kostet

Unter **Neuer Lauf** fragt ein Ort für Hugging Face Jobs nach dem **Flavor** (seine GPUs gehören dazu) und dem **Zeitlimit (Stunden)** und nennt, was der Lauf höchstens kosten darf: „Höchstens 2,00 $ (2 Std. zu 1,00 $ pro Stunde)“. Ohne Zeitlimit läuft er, bis er endet, und Hugging Face stoppt ihn nach 7 Tagen.

Die Seite eines Laufs zeigt „Etwa 1,00 $ pro Stunde · bisher etwa 0,40 $“, während er läuft, und „Etwa 0,40 $“, sobald er beendet ist: der Preis des Flavors beim Absenden mal die Zeit, die er dort lief. Das ist eine Schätzung: Was Hugging Face abrechnet, steht auf deiner Abrechnungsseite dort.

#### Warten, stoppen, den Job verlieren

- Er wartet mit „Hugging Face bereitet a10g-small vor“, bis sein Job läuft.
- Kurz vor seinem Zeitlimit bekommt der Lauf Strg+C und seine Sekunden an Vorwarnung, damit das, was er geschrieben hat, noch zurückgeschickt werden kann.
- **Stoppen** bricht den Job ab: Der Lauf bekommt auch Strg+C, aber Hugging Face kann ihn beenden, bevor er gespeichert hat.
- Wenn Hugging Face eine Weile nicht erreichbar ist, läuft der Lauf weiter und sagt das: Deswegen wird er nie beendet.
- Ein Job, der auf der eigenen Seite von Hugging Face abgebrochen wird, beendet den Lauf als gestoppt und sagt das; ein Job, den Hugging Face nicht mehr hat (dort gelöscht), beendet ihn als verloren.

#### Was nicht geht

Nicht bei Hugging Face Jobs, jeweils in einfachen Worten abgelehnt:

- auf die Nacht warten (ein Lauf startet, sobald Hugging Face die Hardware hat);
- von einem Checkpoint aus weitermachen (die Festplatte des Jobs ist weg, wenn er endet: Speichere Checkpoints in deinem Befehl im Hub, wenn du sie brauchst);
- eine GPU teilen oder freien Speicher anfordern;
- Prozessoren, Speicher oder eine Partition (der Flavor legt sie fest).

Sweeps funktionieren: Jeder Lauf ist ein Job. Läufe dort zählen nicht zu den GPU-Stunden, die Agenten nutzen dürfen. Ein Lauf eines Agenten dort fragt dich stattdessen auf einer Karte, die das Geld nennt („Höchstens 2,00 $ (2 Std. auf a10g-small zu 1,00 $ pro Stunde)“ oder „Kein Zeitlimit: etwa 1,00 $ pro Stunde, bis er endet“), auch wenn seine Sitzung ein Budget an GPU-Stunden hat.

## Auf dem Smartphone

Auf schmalen Bildschirmen ersetzt die Projektauswahl in der **Übersicht** die linke Spalte. Klappe **Rechenleistung** auf, um die Warteschlange und die GPUs zu sehen. Klappe unten auf der Seite **Experimente** auf. Dort findest du **Experiment finden** und **Archiviert · N**. Der Zurück-Pfeil führt dich aus einem Experiment, einer Evaluation oder einem Lauf zurück.

- Auf dem Smartphone stehen die Angaben zu jedem Lauf in seiner Zeile untereinander.
- Die Läufe in den Diagrammen sind eine Reihe von Chips darüber, und die **Glättung** befindet sich im Menü **Diagrammoptionen**.
- Das Protokoll eines Laufs bricht auf die Breite des Bildschirms um, und **Folgen** funktioniert wie auf einem Computer.
- „Neuer Lauf“, „Vergleichen“ und die Tabellen öffnen sich vom unteren Bildschirmrand.

Unter macOS identifiziert eine gespeicherte Prozessnummer allein keinen laufenden Versuch. Hydor prüft den Befehl dieses Prozesses gegen den Lauf, bevor es ihn als aktiv einstuft oder Stoppsignale sendet. Nicht verfügbare Prozessdaten erlauben kein Signal.

Wenn du einen Lauf auf diesem Computer schon beim Starten stoppst, wartet Hydor bis zu fünf Sekunden auf die Prozesskennung dieses Versuchs. Ein späterer Versuch bleibt unberührt. Ist die Kennung dann noch nicht verfügbar, bittet Hydor dich, das Stoppen erneut zu versuchen.

Ein einfacher SSH-Host braucht weiterhin Bash. Ohne tmux verwendet Hydor setsid, falls der Befehl verfügbar ist; sonst halten Bash-Jobsteuerung und nohup den Lauf in seiner eigenen Prozessgruppe. Auch Hosts ohne setsid können solche Läufe starten, stoppen und fortsetzen.

Nach dieser Zeitüberschreitung ist die Schaltfläche zum Stoppen wieder verfügbar.

## Einen Agenten fragen

- "Was soll ich tun, wenn ein startender Lauf mich bittet, das Stoppen erneut zu versuchen?"

- "Kann dieser SSH-Host Versuche ohne tmux oder setsid ausführen?"

- "Wie verhindert Hydor, dass eine veraltete Prozessnummer einen fremden Prozess stoppt?"

- „Zeig mir die Erkenntnisse zu diesem Experiment und sag mir, warum seine Läufe noch warten.“
- „Trainiere das auf einer kostenlosen GPU und sag mir Bescheid, wenn es fertig ist.“
- „Starte dieses Training mit Regeln: Stoppe es, wenn val_loss nach Schritt 2.000 über 2,5 liegt oder wenn es bei 3 Messwerten hinter dem Baseline-Lauf zurückliegt, und sag mir Bescheid, wenn es in 2.000 Schritten kein neues Bestergebnis gibt.“
- „Führe die Auswertung aus und lass sie eine Zeile in ihre Notify-Datei schreiben, sobald ein Checkpoint bewertet ist, damit du mir schon währenddessen Bescheid geben kannst.“
- „Führe diese sechs Auswertungen mit je 7 GB aus, sodass sie sich die GPUs teilen.“
- „Plane die drei Seeds dieser vier Einstellungen, frag mich einmal nach den GPU-Stunden, die sie brauchen, und führe sie dann aus.“
- „Warum wartet mein Lauf noch, und wann startet er?“
- „Führe diese drei Kontrollläufe heute Nacht aus und sag mir morgen früh, was sie gezeigt haben.“
- „Trainiere das heute Nacht, speichere am Ende der Nacht einen Checkpoint und mach in der nächsten Nacht damit weiter.“
- „Stell die Baseline für heute Nacht in die Warteschlange und ändere dann weiter den Code für das nächste Experiment.“
- „Führe eval.py auf dem Unity-Cluster mit 2 GPUs für 4 Stunden aus.“
- „Führe train.py auf Hugging Face Jobs mit einer a10g-small für 2 Stunden aus und sag mir, was es gekostet hat.“
- „Starte diese drei Auswertungen als einzelne Läufe in derselben Antwort, damit ich sie zusammen verfolgen kann.“
- „Variiere die Lernrate über 1e-4, 3e-4 und 1e-3 mit den Seeds 1, 2 und 3 und stoppe die schlechten Läufe früh.“
- „Warum ist mein letzter Lauf fehlgeschlagen? Wenn die Lösung klar ist, führe ihn noch einmal aus.“
- „Vermerke beim Baseline-Lauf von gestern, dass der Tokenizer-Fehler noch darin war.“
- „Lies die Läufe des lora-Experiments und halte fest, was es gezeigt hat, mit den Läufen als Beleg.“
- „Starte das nächste Experiment auf Basis der BM25-Baseline: Ändere nur die Tiefe des Rerankers und gib an, dass es das tut.“
- „Schreib auf, was das Experiment zur Reranker-Tiefe gelernt hat, mit den Zahlen, sobald seine Läufe fertig sind.“
- „Probiere zuerst diesen Trainingsbefehl aus und sag mir, wie viel Speicher und Zeit er braucht.“
- „Stell einen Agenten für dieses Training in Bereitschaft: Wenn der Speicher ausgeht, halbiere die Batch-Größe und mach beim letzten Checkpoint weiter.“
- „Erstelle eine LaTeX-Tabelle der lora-Experimente: Genauigkeit und F1 im Vergleich zur Baseline, mit Signifikanz, und füge sie in mein Paper ein.“
- „Welcher meiner Läufe in dieser Woche hatte den besten Validierungsverlust, und was waren seine Hyperparameter?“
- „Versuche, das Ergebnis zu widerlegen, dass der neue Loss die Baseline bei ndcg@10 schlägt.“
- „Gib meinen Experimenten klarere Titel und Beschreibungen und sortiere sie in Kategorien.“
- „Welche Hyperparameter sind in meinem Lernraten-Sweep am wichtigsten für den Dev-Loss?“
- „Zeig mir die Kurven der 5 besten Läufe des lora-Experiments.“
- „Richte eine Auswertung für dieses Repository ein.“
- „Bewerte meinen Branch im Vergleich zur Baseline.“
- „Warum meldet meine Auswertung, dass sich Dateien geändert haben?“
- „Entwickle die Bewertungsfunktion in rank.py anhand meiner Auswertung weiter, 100 Versuche.“
- „Wie läuft die Evolution?“
- „Welche Versuche der Evolution hat der Prüfer nicht gezählt, und warum?“

- "Stoppe den lokalen Lauf, den ich gerade gestartet habe."

Sobald ein lokaler Lauf endet, können weitere Stoppsignale das Speichern seines Exit-Status nicht unterbrechen.
