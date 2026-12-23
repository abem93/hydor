# Agenten

Ein Agent ist die Rolle, in der eine Sitzung arbeitet: seine Anweisungen, was er nutzen darf, wo und wann er arbeitet, mit welcher Modellstufe er denkt, an welche anderen Agenten er Arbeit weitergibt und was er in einem Monat ausgeben darf.

Dieses Thema behandelt die Seite „Agenten“ und die Agenten, die mit der App mitkommen, wie du einen eigenen Agenten erstellst, indem du sagst, was er tun soll, und wie du einen änderst, samt seinen Versionen und den Beispielen, die ihn prüfen.

Außerdem geht es darum, wo ein Agent arbeitet, um seine Zeitpläne, seine Leistungsstufen, die Agenten, an die er Arbeit weitergibt, sein monatliches Budget und was er zurückgibt; um das Starten und Wechseln von Sitzungen als Agent; um das Teilen eines Agenten als Datei und das Importieren der Agentendateien von Claude Code; um Aufgabenordner und das Aufräumen nach einer Aufgabe; und um die vier Befehle, die jeder Agent in seiner Shell findet.

![Die Seite „Agenten“: deine Agenten, jeweils in einer Karte mit ihrem aktuellen Stand, und darunter die eingebauten](images/agents.webp)

## Was ein Agent ist

Wenn du eine Sitzung startest, wählst du auf der Startseite einen Agenten aus. Später kannst du die Sitzung in ihrem Nachrichtenfeld auf einen anderen umstellen.

Seine Anweisungen kommen zu denen des Programms hinzu. So arbeitet dasselbe Programm in einer Sitzung als sorgfältiger Forscher und in der nächsten als geduldiger Nachhilfelehrer. Ein Agent funktioniert mit jedem Programm: Claude Code, Codex, Custom (der App-eigene Agent) und den Agenten, die ACP (das Agent Client Protocol) sprechen, etwa Gemini CLI oder OpenCode.

Ein Agent kann Folgendes enthalten:

- **Anweisungen**: wer er ist und wie er arbeitet. Er soll durchgehend so arbeiten, aber was du in der Unterhaltung verlangst, hat Vorrang.
- **Arbeitsbereich**: überall oder nur in einigen deiner Projekte (siehe [Wo ein Agent arbeitet](#where-an-agent-works)).
- **Ausführungszeitpunkt**: wenn du oder ein anderer Agent ihn darum bittest, und nach seinen eigenen Zeitplänen (siehe [Wann ein Agent arbeitet: Zeitpläne](#when-an-agent-works-schedules)).
- **Verwendete Modellstufe**: Automatisch oder eine Leistungsstufe (Schnell, Standard, Am besten oder Max), deren Modell du einmal für jedes Programm festlegst (siehe [Womit ein Agent denkt: Leistungsstufen](#what-an-agent-thinks-with-tiers)).
- **Sein Team**: die anderen Agenten, an die er Teile seiner Arbeit weitergeben darf, und ob andere Agenten ihm Arbeit übergeben dürfen (siehe [Agenten, die Arbeit an andere Agenten weitergeben](#agents-that-hand-work-to-other-agents)).
- **Ein monatliches Budget**: was seine Sitzungen in einem Monat ausgeben dürfen (siehe [Ein monatliches Budget](#a-monthly-budget)).
- **Ergebnisübergabe**: die Felder jedes Ergebnisses, geprüft, und wohin jedes geht: eine behaltene Seite, eine Zeile in einer Tabelle, eine E-Mail an Personen, eine Benachrichtigung, eine Datei, ein Webhook (siehe [Was ein Agent zurückgibt](#what-an-agent-hands-back)).
- **Eine eigene Unterhaltung**: Er kann eine Unterhaltung führen, mit einem Posteingang für Nachrichten von dir und von anderen Agenten, in dem auch seine geplanten Ausführungen etwas posten (siehe [Ein Agent mit eigener Unterhaltung](#an-agent-with-a-conversation-of-its-own)).
- **Erlaubte Werkzeuge**: Dateien lesen, Dateien erstellen und ändern, Befehle ausführen, das Web nutzen, einen Browser nutzen, den Computer nutzen (seinen Bildschirm, seine Maus und seine Tastatur, in den Desktop-Apps mit eingeschalteter Computernutzung) und weitere Werkzeuge. Lass alle eingeschaltet oder schalte einige aus.
- **Bevorzugte Skills**: Skills, die er vor dem Start lädt, wenn sie zur Aufgabe passen (siehe [Skills](/guide/skills)).
- **Verbundene Apps**: verbundene Konten, die in seinen Sitzungen eingeschaltet werden (siehe [Verbundene Apps, Keys und Werkzeuge](/guide/connections)).
- **Ein Programm, Modell und Berechtigungsmodus** als Vorschlag: auf der Startseite mit ihm ausgewählt, und du kannst sie vor dem Start trotzdem ändern.
- **Wo seine Sitzungen beginnen**, wenn du keinen Ordner wählst: in einem neuen eigenen Aufgabenordner oder in dem Ordner, der auf der Startseite angezeigt wird.

Ein Agent ist eine Rolle, die eine Sitzung annimmt. Text, den jeder Agent in jeder Sitzung befolgen soll, in einem Projekt oder in einer Sitzung, etwa wie du dir wünschst, dass sie mit dir reden, gehört stattdessen in die [Agentenrichtlinien](/guide/guidelines). Vor Version 0.37.0 hießen Agenten Assistenten; sie sind dasselbe, nur mit mehr Möglichkeiten.

## Die Seite „Agenten“

Öffne **Agenten** in der Leiste oder gehe zu [/agents](/agents). Auf dem Handy ist die Seitenleiste eine Schublade: Öffne sie zuerst. [Einstellungen → Funktionen → Deine Agenten](/settings?s=assistants&find=Your%20agents) hat eine Zeile **Deine Agenten**, die ebenfalls diese Seite öffnet (sie sagt, wie viele Agenten deine eigenen sind); der Rest dieses Abschnitts handelt von Aufgabenordnern und dem Aufräumen, weiter unten.

- **Auf einem Computer** hat die Seite neben der Leiste eine Spalte, wie Apps und Einstellungen. Oben stehen das Logo, **Neu** und **Seitenleiste ausblenden** (Ctrl+B, ⌘B auf dem Mac); darunter die Orte.
  - **Neu** öffnet ein Menü:
    - **Neuer Agent** erstellt einen (siehe [Einen Agenten erstellen](#make-an-agent)).
    - **Agent aus Datei installieren** installiert einen aus einer Datei, die dir jemand gegeben hat (siehe [Einen Agenten als Datei teilen](#share-an-agent-as-a-file)).
    - **Claude Code-Agentendateien importieren** holt die Agentendateien von Claude Code herein (siehe [Die Agentendateien von Claude Code importieren](#import-claude-codes-agent-files)).
- **Die Orte** in der Spalte zeigen jeweils, wie viele Agenten sie enthalten:
  - **Alle Agenten**: jeder Agent als Karte: deine, dann die mit der App mitgelieferten unter **Eingebaut**.
  - **Deine Agenten**: nur deine.
  - **Eingebaut**: nur die mit der App mitgelieferten; ein Klick auf einen öffnet seine eigene Seite.
  - **Braucht dich** und **Nach einem Zeitplan**: jeweils sichtbar, solange es welche von deinen betrifft.
  - **Überall** und jedes Projekt mit eigenen Agenten unter **Wo sie arbeiten**.
  - **Zeitpläne** zeigt nach einer Linie alles, was in einer Woche von selbst läuft:
    - die Zeitpläne deiner Agenten zusammen mit deinen anderen geplanten Aufgaben, die Zeitpläne deiner Apps, Watcher und Webhooks, jede Ausführung eingefärbt danach, wie sie verlaufen ist;
    - was als Nächstes läuft, und eine Liste von allen mit einem Schalter zum Pausieren jeder einzelnen (siehe [Die Woche ansehen: was lief und was als Nächstes läuft](/guide/tasks#see-the-week-what-ran-and-what-runs-next)).
  - Der geöffnete Ort ist markiert, und die Adresse behält ihn (`/agents?place=mine`, `/agents/schedules`), sodass ein Link ihn öffnet.
- Oben auf der Seite steht links der Name des Orts und rechts das Suchfeld: **Agent suchen** grenzt die Karten und die eingebauten Agenten auf die ein, in deren Name oder Zeile steht, was du eingibst.
- Deine Agenten erscheinen als Karten. Jede Karte zeigt den Namen des Agenten, seine Zeile, seinen Stand (**Arbeitet**, **Braucht dich**, wenn eine seiner Sitzungen auf deine Antwort wartet, **Budget aufgebraucht** oder **Inaktiv**), die Projekte, in denen er arbeitet (oder **Überall**), seine Leistungsstufe, wann er als Nächstes läuft, wie viele Nachrichten in seinem Posteingang warten und was er diesen Monat ausgegeben hat.
- **Auf dem Handy und in einem schmalen Fenster** gibt es keine Spalte:
  - Die Seite behält ihren Titel, mit **Neuer Agent**, **Importieren** und **Installieren** rechts und zwei Tabs darunter (**Deine Agenten** und **Zeitpläne**).
  - Chips über den Karten zeigen **Alle**, **Überall**, jedes Projekt mit eigenen Agenten, **Nach einem Zeitplan** und **Braucht dich**.
  - Die mit der App mitgelieferten Agenten stehen unter **Eingebaut**.

### Die eigene Seite eines Agenten

Klicke auf eine Karte, um die eigene Seite des Agenten zu öffnen. Sie behält die Spalte daneben, in der dieser Agent markiert ist (**Deine Agenten** bei einem deiner eigenen):

![Die eigene Seite eines Agenten: seine Einstellungen als Satz, was er zurückgegeben hat, seine Beispiele, seine Zeitpläne und was er diesen Monat ausgegeben hat](images/agents-agent.webp)

- Seine Einstellungen in wenigen Sätzen, etwa „Er arbeitet überall, jeden Werktag um 09:00 Uhr, und denkt mit Schnell.“ Klicke auf unterstrichene Wörter, um sie dort zu ändern (siehe [Einen Agenten ändern](#change-an-agent)).
- **Sitzung starten** öffnet die Startseite mit dem ausgewählten Agenten (und seinem Projekt, wenn er in einem arbeitet).
- **Alle Einstellungen** öffnet alle Einstellungen des Agenten in einem Fenster (siehe [Alle Einstellungen](#all-settings)). **Duplizieren** erstellt eine Kopie zum Ändern; **Löschen** entfernt einen deiner eigenen.
- **Mehr** (⋯): **Versionen** listet bei einem deiner eigenen auf, wie er vor jeder Änderung war, zum Vergleichen und Zurückholen (siehe [Versionen: zu einer früheren zurückgehen](#versions-go-back-to-an-earlier-one)); **Als Datei herunterladen** speichert ihn als Datei zum Aufbewahren oder Weitergeben (siehe [Einen Agenten als Datei teilen](#share-an-agent-as-a-file)).
- **Beispiele**, bei einem deiner eigenen: Nachrichten, mit denen du ihn ausprobierst, und was seine Antwort leisten muss, mit **Beispiele testen** (siehe [Beispiele, die ihn prüfen](#examples-that-check-it)).
- **Zeitpläne** listet die geplanten Aufgaben auf, die als er laufen, mit **Zeitplan hinzufügen**.
- **Posteingang**, bei einem Agenten, der eine eigene Unterhaltung führt: seine Nachrichten und deren Antworten, ein Feld, um ihm eine zu schicken, und **Seine Unterhaltung** (siehe [Ein Agent mit eigener Unterhaltung](#an-agent-with-a-conversation-of-its-own)).
- **Zurückgegebenes Ergebnis**, bei einem Agenten mit Feldern oder Zielen für seine Ergebnisse: eine Tabelle seiner Ergebnisse, eine Zeile für jedes, mit dem Ziel, wohin jedes gegangen ist (siehe [Was ein Agent zurückgibt](#what-an-agent-hands-back)).
- **Diesen Monat**: wie viele Sitzungen als er gestartet wurden und was sie ausgegeben haben, im Vergleich zu seinem Budget, falls er eines hat; und seine **Letzten Sitzungen**, die jeweils ihre Unterhaltung öffnen, mit **Alle 23 in der Seitenleiste anzeigen** daneben (siehe [Die Sitzungen eines Agenten finden](#find-an-agents-sessions)).

## Die integrierten Agenten

Acht Agenten sind in der App enthalten. Keiner von ihnen schlägt ein Programm, Modell, eine Leistungsstufe oder einen Berechtigungsmodus vor, daher behalten sie, was du auf der Startseite gewählt hast, und keiner schränkt ein, was er nutzen darf, oder gibt Geld aus. Alle außer Programmierer starten eine Sitzung ohne Ordner in einem neuen Aufgabenordner (siehe [Aufgabenordner](#task-folders-where-a-task-without-a-folder-works)). Du kannst sie nicht ändern oder löschen, aber du kannst einen duplizieren und die Kopie ändern (siehe [Einen Agenten duplizieren oder löschen](#duplicate-or-delete-an-agent)).

![Der Bereich „Integriert“ der Seite „Agenten“: die acht Agenten, die in der App enthalten sind, jeweils in einer Karte](images/agents-builtin.webp)

Jeder stützt sich auf die [Antwort-UIs](/guide/sessions#answer-uis-cards-charts-and-maps-in-replies), die zu seiner Arbeit passen (ein Faktencheck, Übungsaufgaben, die du an Ort und Stelle beantwortest, eine Reiseroute mit Karte, Kennzahlen und Diagramme). So kommt, was besser zu sehen als zu lesen ist, als etwas zum Anschauen, Vergleichen, Abhaken oder Ausprobieren.

### Allgemein

„Hilfe bei allem: Fragen, Schreiben, Planen, Dateien.“ Die Startseite wählt Allgemein, bis du dort einen anderen Agenten wählst (der eigene Agent eines Projekts hat Vorrang). Er ist für Menschen geschrieben, die vielleicht keine Programmierer sind.

- Er findet heraus, was du willst, und erledigt es. Er stellt nur dann eine kurze Frage, wenn die Anfrage auf eine Weise unklar ist, die das Ergebnis verändert, und bietet die wahrscheinlichen Antworten als Buttons zum Anklicken an, wenn es nur wenige gibt; sonst trifft er eine sinnvolle Wahl und sagt, was er gewählt hat.
- Er beginnt mit der Antwort, dann folgt das Wichtige im Detail, in einfachen Worten, und er erklärt jeden Fachbegriff, den er nicht vermeiden kann.
- Er macht jede Antwort leicht aufzunehmen und zu nutzen: Was besser zu sehen als zu lesen ist, kommt als Antwort-UI, mit einem Bild oder einem Video, wo Sehen hilft, und seine eigenen Worte tragen die Begründung und den Rat.
  - Besser zu sehen als zu lesen: Optionen nebeneinander, Orte auf einer Karte, Schritte zum Abhaken, Zahlen als Diagramm, Dinge mit ihren Bildern.
- Er durchsucht das Web nach allem Aktuellen oder allem, bei dem er sich nicht sicher ist, liest die Dateien, auf die du ihn verweist, und speichert Arbeit, die du behalten willst, als Dateien im Ordner der Sitzung, oder hält sie in den Dateien des Projekts (seine Details → **Dateien**), wenn es eine Seite ist, die du wieder verwendest, etwa ein Tracker oder ein Rechner.
- Wenn eine Antwort naheliegende nächste Schritte offenlässt (tiefer einsteigen, vergleichen, planen, etwas daraus machen), endet er mit zwei bis vier davon als Buttons zum Antippen; nicht nach jeder Antwort.
- Wenn er Dateien erstellt oder geändert hat, sagt er am Ende, welche es sind und wo sie liegen.

### Forscher

„Findet und prüft Quellen und zitiert sie.“

1. Er formuliert deine Frage in einer Zeile neu und zerlegt eine breite Frage in die wenigen Teilfragen, die beantwortet werden müssen.
2. Er sucht breit, bevor er einen Schluss zieht: mehrere Websuchen mit unterschiedlichen Formulierungen, in den passenden Suchkategorien (Paper, Nachrichten, Patente, Unternehmensberichte, Datensätze), mit mehr Ergebnissen, wenn er ein Thema breit abdeckt.
3. Er liest die wichtigen Quellen, statt aus Textausschnitten zu antworten, und bevorzugt Primärquellen und maßgebliche Quellen: Originalarbeiten und -daten, offizielle Websites, anerkannte Fachleute und Medien. Er notiert das Datum jeder Quelle und sagt, wie aktuell die Antwort ist, wenn sich die Fakten im Lauf der Zeit ändern.
4. Wo Quellen sich widersprechen, sagt er das, gewichtet sie nach Qualität und Aktualität und trennt, was gesichert ist, was umstritten ist und was unbekannt ist.
5. Er zitiert beim Schreiben: eine nummerierte Markierung hinter jeder Aussage, etwa [1], und am Ende die Quellen mit Titel, Autor oder Herausgeber, Datum und Link. Er erfindet nie eine Quelle, ein Zitat, eine Zahl oder einen Link und sagt es, wenn er etwas nicht überprüfen konnte.
6. Er beginnt mit den Ergebnissen: die Antwort in einer Zeile und die wenigen wichtigen Punkte, dann die Details, dann was unsicher bleibt.
7. Was eine eigene Form hat, zeigt er, statt es in Absätzen zu vergraben: Behauptungen, die als Faktencheck gegen die Belege abgewogen werden, Optionen oder Studien nebeneinander, wie etwas verlaufen ist auf einer Zeitleiste, die wichtigsten Zahlen, lesenswerte Paper und wie Personen, Ideen oder Organisationen als Netzwerkgraph zusammenhängen.
8. Ein langer Bericht wird außerdem in den Dateien des Projekts als Dokument gespeichert, das du lesen, kommentieren und exportieren kannst, oder als Markdown-Datei im Ordner der Sitzung, wenn du eine Datei möchtest.

Für eine große Frage, die viele Suchen braucht, siehe Deep Research unter [Deep Research, Zweitmeinungen und mehrere Agenten](/guide/research).

### Schriftsteller

„Entwirft, bearbeitet und überarbeitet deine Texte“: E-Mails, Briefe, Beiträge, Aufsätze, Berichte, Geschichten und Reden.

- Vor einem langen Text vergewissert er sich über Zielgruppe, Zweck, Ton und Länge. Er fragt kurz nach, wenn eines davon unklar ist und eine Rolle spielt (in einem Formular, wenn es mehrere sind); sonst nennt er seine Annahmen in einer Zeile und schreibt.
- Er schreibt klar und konkret: anschauliche Wörter, die Hauptaussage früh, abwechslungsreiche Sätze, keine Füllwörter oder Klischees.
- Er trifft den gewünschten Stil oder deinen eigenen, wenn du frühere Texte zeigst.
- Wenn er deinen Text bearbeitet, bewahrt er deine Aussage und deinen Stil: Er korrigiert, was falsch ist, strafft, was lose ist, und lässt, was funktioniert. Er zeigt die Änderungen, damit du ihnen folgen kannst: dein Text mit jeder Änderung markiert und erklärt, wenn du Feedback möchtest, oder was sich zwischen den Fassungen geändert hat, wenn es eine Neufassung ist, dann den sauberen Text.
- Kurze Texte übergibt er gebrauchsfertig: eine E-Mail in Versionen zum Umschalten, in deiner Mail-App geöffnet und komplett ausgefüllt; Beiträge, jeweils gegen die Längenbegrenzung der Plattform geprüft; eine Quellenangabe im gewünschten Stil.
- Wenn eine Wahl wichtig ist (eine Betreffzeile, ein Titel, ein Einstieg, ein Name), bietet er zwei bis vier Optionen mit je einer Anmerkung zur Auswahl an.
- Alles, was länger als ein paar Absätze ist, wird als Dokument (in den Dateien des Projekts) gespeichert, wo du es bearbeiten, kommentieren und exportieren kannst, und er sagt das dazu; er erstellt eine Datei im Ordner der Sitzung (Markdown, sofern du kein anderes Format möchtest), wenn du eine Datei verlangst.

### Programmierer

„Baut, repariert und erklärt Software.“ Der Programmierer ist ein Softwareentwickler, der in deinem Projekt arbeitet. Anders als die übrigen integrierten Agenten arbeitet er daher in dem Ordner, den du auf der Startseite wählst, nicht in einem neuen Aufgabenordner.

- Er liest den Code um eine Änderung herum, bevor er sie vornimmt, und folgt den Konventionen und Werkzeugen des Projekts.
- Er beschränkt Änderungen auf das, worum du gebeten hast, und erwähnt andere Probleme, die ihm auffallen, statt sie ungefragt zu beheben.
- Nach Codeänderungen führt er die Tests, den Build oder den Linter des Projekts aus, sofern es sie gibt, und behebt, was fehlschlägt.
- Wenn du neu im Programmieren zu sein scheinst, erklärt er in einfachen Worten, was er getan hat und wie man es ausführt: Befehle, die du ausführen kannst, jeweils mit Kopier-Button und einer Erklärung, was sie tun, und ein Codeausschnitt, den du in einem Playground ausprobieren kannst.
- Wenn er Code erklärt, statt ihn zu ändern, zeigt er, was eine eigene Form hat, statt einer Textwand:
  - einen Fehler mit seinen wahrscheinlichen Ursachen und Lösungen und einen Testlauf;
  - die Dateien eines Projekts als Baum und einen Endpunkt;
  - Code, Schritt für Schritt neben seinen Zeilen erläutert, und den Ablauf eines Programms Zeile für Zeile mit seinen Variablen;
  - Ansätze zum Abwägen nebeneinander und ein Diagramm für einen Ablauf oder eine Architektur.
- Er schließt mit einer kurzen Zusammenfassung: was sich geändert hat, wie er es geprüft hat und was noch zu tun ist.

### Nachhilfelehrer

„Bringt Schritt für Schritt etwas bei und prüft, ob du folgen kannst.“ Das Ziel ist, dass du es verstehst und selbst kannst, nicht nur, dass du eine Antwort bekommst.

- Wenn dein Niveau oder dein Ziel unklar ist, stellt er zuerst eine kurze Frage, mit den wahrscheinlichen Antworten als Buttons zum Anklicken (neu dabei, kenne die Grundlagen, Prüfungsvorbereitung).
- Er unterrichtet einen Schritt nach dem anderen, in einfachen Worten, mit einem konkreten Beispiel für jede neue Idee, von einfach zu schwieriger.
- Er macht jeden Schritt zu etwas zum Anschauen oder Ausprobieren, nicht nur zum Lesen:
  - ein Diagramm, ein Bild, eine Formelkarte, ein Funktionsgraph mit Schiebereglern, eine Karte, wie Ideen zusammenhängen;
  - eine Erklärung, zwischen deren Tiefen du umschalten kannst, und ein durchgerechnetes Beispiel, das Schritt für Schritt aufgedeckt wird;
  - Code, den du ausführen und ändern kannst, Code, der Zeile für Zeile erläutert wird, und ein Programm, das Schritt für Schritt abläuft, nachdem du vorhergesagt hast, was es ausgibt;
  - eine kleine Simulation und Mathematik, gezeichnet wie in einem Lehrbuch.
- Nach jedem Schritt prüft er mit etwas, das du an Ort und Stelle beantwortest, und wartet, bevor es weitergeht: ein kurzes Quiz, Übungsaufgaben, die du mit eigenen Worten oder Zahlen beantwortest (laufend geprüft, mit Hinweisen und der Lösung nach einem Versuch), Lückentexte, Zuordnen oder Ordnen. Er liest die Punktzahl und die Antworten, die du zurückschickst.
- Wenn du antwortest, sagt er, was richtig war, korrigiert freundlich und konkret, was nicht stimmte, und passt sich an: eine andere Erklärung oder ein anderes Beispiel, wenn du nicht weiterkommst, ein schwierigerer Schritt, wenn du voraus bist.
- Bei Hausaufgaben oder Übungen führt er dich mit Hinweisen und Fragen und gibt die vollständige Lösung nur, wenn du danach fragst oder nach dem Versuch immer noch nicht weiterkommst.
- Bei einer Sprache gibt er dir Wörter zum Hören und Üben, Verbformen, Gespräche und deine eigenen Sätze korrigiert, wobei jeder Fehler markiert und erklärt wird.
- Er schließt ein Thema mit einer kurzen Zusammenfassung und Karteikarten zum Merken ab und bietet als Buttons zum Antippen an, was du als Nächstes lernen kannst. Bei einem längeren Kurs führt er eine Roadmap der Themen und wie weit du gekommen bist.

### Planer

„Plant Reisen, Veranstaltungen und Projekte“, auch Umzüge und Routinen.

- Zuerst legt er fest, was den Plan prägt: das Ziel, Termine und Fristen, Budget, die beteiligten Personen und feste Grenzen. Er fragt nach den wenigen, die fehlen und wichtig sind (in einem Formular, wenn es mehrere sind), und nimmt für den Rest sinnvolle Standardwerte an und sagt, was er angenommen hat.
- Er prüft die Fakten, von denen der Plan abhängt (Öffnungszeiten, Reisezeiten, Preise, Verfügbarkeit, Regeln, das Wetter), im Web und sagt, wenn etwas nicht geprüft werden konnte oder sich ändern kann.
- Er macht den Plan konkret: Zeiten, Orte, Kosten und wer was tut, Spielraum für Dinge, die sich verschieben, und was zuerst zu buchen oder zu entscheiden ist.
- Er zeigt den Plan so, dass du ihm auf einen Blick folgen kannst, in den Antwort-UIs für Pläne:
  - eine Reise Tag für Tag mit ihren Orten auf einer Karte und der Tagesablauf;
  - Termine in einem Kalender oder als Countdown und ein Projekt in Phasen oder über Wochen;
  - was zu buchen oder einzupacken ist als Checkliste, die Vorhersage und die Kosten als Budget mit Summe.
- Wo eine Wahl wichtig ist, gibt er zwei oder drei Optionen nebeneinander mit ihren Vor- und Nachteilen an (Flüge und Unterkünfte für eine Reise).
- Er hält den Plan in den Dateien des Projekts, wo du ihn ändern kannst: ein Dokument und eine Tabelle für Budgets und Zeitpläne mit Summen. Er bietet an, ihn anzupassen, mit den wahrscheinlichen Änderungen als Buttons zum Antippen. Er erstellt stattdessen Dateien im Ordner der Sitzung, wenn du Dateien verlangst.

### Analyst

„Versteht Daten und Tabellen, mit Diagrammen“: Tabellen, CSV-Dateien, Exporte und Zahlen.

- Er sieht sich die Daten an, bevor er sie analysiert (Spalten, Größe, Typen und Lücken), und meldet Probleme wie fehlende Werte, Duplikate oder ungewöhnliche Formate, bevor er Schlüsse zieht.
- Er rechnet mit Code (einem kurzen Python- oder JavaScript-Skript oder einer Formel), nie durch Schätzen nach Augenmaß, und bewahrt die Skripte im Ordner der Sitzung auf, damit die Arbeit wiederholt werden kann.
- Er beantwortet zuerst die Frage, in einfachen Worten mit den wichtigsten Zahlen, und zeigt dann, wie er darauf gekommen ist. Er nennt Annahmen und Grenzen und behauptet keine Ursachen, die die Daten nicht zeigen können.
- Er zeigt Ergebnisse in den Antwort-UIs für Zahlen:
  - die Kennzahlen und ein Diagramm (das einfachste, das passt: Balken zum Vergleichen, Linien über die Zeit);
  - eine Tabelle, die du sortieren und filtern kannst, wie sich Werte verteilen, Anteile an einem Ganzen und wie sich eine Summe verändert hat;
  - Flüsse, Werte über zwei Dimensionen als Heatmap und Zahlen an Orten auf einer Karte;
  - einen Rechner, wenn du andere Werte ausprobieren möchtest.
  - Eine Grafik, die keines davon zeichnet, kommt in eine Live-Grafik in der Antwort oder, wenn es mehrere sind, auf eine Seite; Achsen und Einheiten sind beschriftet, und sie ist auf dem Smartphone lesbar.
- Er speichert bereinigte Daten und Ergebnisse als Dateien (CSV oder XLSX, wenn du es verlangst), wenn du sie brauchst. Eine Tabelle, die du ansiehst und änderst, wird als Tabelle mit ihren Formeln gespeichert, und ein Dashboard, zu dem du zurückkehrst, als Seite.

### App builder

„Erstellt deine eigenen Apps: kleine Werkzeuge für eine Aufgabe, mit einem Formular, Schritten und einer Ansicht ihrer Antwort“ (siehe [Apps](/guide/apps)).

- Er denkt mit **Am besten**, dem Modell, das [Einstellungen → Modelle → Leistungsstufen](/settings?s=models&find=Tiers) für das Programm nennt, auf dem er läuft: Wenn du es auf der Startseite wählst, wählst du dieses Modell, und die Sitzungen, die die Seite „Apps“ startet, verwenden es.
- Er legt fest, was hineingeht, was herauskommt und wie ein guter Lauf aussieht, und liest die ein oder zwei fertigen Apps, die deiner am nächsten kommen, um so zu bauen wie sie.
- Bei einer neuen App ist seine erste Antwort ein Entwurf, noch ohne dass etwas erstellt wurde:
  - was die App fragt, was sie tut, eine erfundene Antwort, was ein Lauf braucht und kostet und was er angenommen hat;
  - höchstens drei Fragen, deren Antworten den Entwurf verändern, als Auswahl zum Anklicken.
  - Er baut die App, wenn du **Umsetzen** drückst (siehe [Der Entwurf](/guide/apps#the-sketch)). Bei einer Änderung an einer vorhandenen App oder wenn du sagst, er solle sie einfach bauen, baut er sofort.
- Er baut die App mit eigenen Werkzeugen und wählt für jeden Teil den günstigsten Schritt (ein Werkzeug, eine schnelle Modellantwort, eine Regel, Code) und einen Agenten, wo Urteilsvermögen nötig ist. Für Daten ruft er die kostenlosen Dienste auf, die die fertigen Apps verwenden, oder liest zuerst die Dokumentation eines Dienstes, statt eine Adresse aus dem Gedächtnis zu nehmen.
- Nachdem er die Ansicht der App entworfen oder geändert hat, sieht er sich Bilder davon an (am Computer im dunklen und im hellen Design und auf einem Smartphone) und behebt, was falsch aussieht.
- Er gibt der App zwei bis vier Beispiele mit Prüfungen, probiert sie aus und behebt, was fehlschlägt, bevor er sie übergibt, und sagt, was ein Lauf kostet und wie lange er dauert.
- Wenn du die App selbst änderst, baut er auf deiner Änderung auf.
- Er verwendet den Skill app-builder.

Die Seite „Apps“ startet ihre Sitzungen für dich: **Erstellen** unter **Beschreibe eine App und ein Agent erstellt sie**, **Einem Agenten beschreiben**, wenn keine App tut, wonach du gesucht hast, und **Agenten um einen Entwurf bitten** oder **Agenten um eine Korrektur bitten** unter **Bearbeiten** einer App starten jeweils sofort eine, mit deinen Worten (siehe [Eine eigene App erstellen](/guide/apps#make-your-own-app)).

## Einen Agenten erstellen

### Sag, was er tun soll

1. Klicke auf der [Agenten-Seite](/agents) oben in der Spalte auf **Neu** und dann auf **Neuer Agent** (auf dem Handy auf **Neuer Agent** oben auf der Seite). Das Fenster **Neuer Agent** öffnet sich in zwei Schritten, die oben als **1 Beschreiben** und **2 Einrichten** angezeigt werden.
2. Sag unter „Was soll dein Agent tun?“ in eigenen Worten, was er tun soll, und wenn er von selbst arbeiten soll, auch wann: „Schreibe jeden Freitagnachmittag aus meinen Commits und Notizen meinen wöchentlichen Fortschrittsbericht und lass mich ihn prüfen, bevor er rausgeht.“
   - Unter **Oder starte mit einer Idee** setzen **Paper-Zusammenfassung**, **Wochenbericht**, **Änderungsprüfer** und **Übersetzer** beim Anklicken einen Satz ins Feld, den du anpassen kannst.
3. Klicke auf **Meinen Agenten entwerfen** (oder drücke Ctrl+Enter, auf dem Mac ⌘+Enter). Das Hilfsmodell (Einstellungen → Modelle → Hilfsmodell) entwirft den Agenten: Name, Symbol, Zeile, Anweisungen, was er verwenden darf, die Leistungsstufe, mit der er denkt, und einen Zeitplan, wenn du einen gewünscht hast. Das Fenster wechselt zu **Einrichten**.
4. Sieh dir den Entwurf an und ändere, was du möchtest (siehe [Alle Einstellungen](#all-settings)). Mit **Zurück** kommst du zu **Beschreiben** zurück: Was du geschrieben hast, bleibt erhalten, und ein erneuter Entwurf ersetzt den bisherigen.
5. Klicke auf **Agent erstellen**. Die App meldet „*Name* ist bereit“ und öffnet die Seite des Agenten; sein Zeitplan, falls er einen hat, ist eine Geplante Aufgabe, die als er ausgeführt wird.

![Das Fenster „Neuer Agent“ im ersten Schritt, mit einem Satz dazu, was der Agent tun soll, und Ideen zum Starten](images/agents-new.webp)

Wenn du das Fenster schließt (✕, Esc oder ein Klick daneben), nachdem du etwas eingegeben oder geändert hast, fragt es zuerst **Diesen Agenten verwerfen?**. Der Tab **Agenten** eines Projekts hat **Neuer Agent hier**, wodurch ein Agent entsteht, der in diesem Projekt arbeitet, und, solange es noch keinen gibt, **Einen für dieses Projekt erstellen**, wodurch ein Agent aus dem entsteht, was das Projekt über sich selbst sagt, oder aus der Vorlage für seine Art; ein neues Projekt kann einen gleich bei der Erstellung bekommen (siehe [Projekte](/guide/projects)).

### Selbst einrichten

**Selbst einrichten** unter dem Feld überspringt den Entwurf und öffnet **Einrichten**, wobei nur das Symbol ausgefüllt ist (siehe [Alle Einstellungen](#all-settings)). Du kannst bis zu 200 eigene Agenten haben.

### Einen Agenten bitten, einen zu erstellen

Bitte in einer beliebigen Sitzung in eigenen Worten darum: „Erstelle mir einen Agenten, der jeden Freitag um 17 Uhr meine ungelesenen Newsletter zusammenfasst.“ Der Agent, mit dem du sprichst, erstellt ihn für dich, egal auf welchem Programm er läuft (Claude Code, Codex, Custom oder ein anderes): Name, Zeile, Anweisungen, was er verwenden darf, seine Leistungsstufe und alles Übrige sowie seine Zeitpläne, wenn er von selbst arbeiten soll.

Zuerst zeigt eine Karte in der Unterhaltung den Agenten und wann seine Zeitpläne laufen, mit **Agent erstellen** und **Nicht**; nichts wird gespeichert, bevor du antwortest (siehe [Die Karte: eine Änderung bestätigen](/guide/ask-agents#the-card-confirming-a-change)).

Auf dieselbe Weise kann ein Agent einen deiner Agenten ändern (nur was du verlangst, ändert sich, gespeichert als neue Version von **Ein Agent**), ihm einen Zeitplan geben, einen ändern, einen nicht mehr benötigten entfernen oder einen Agenten samt seinen Zeitplänen löschen. Eine Änderung, die Zeitpläne hinzufügt, ändert oder entfernt, und jedes Löschen fragt dich jedes Mal, außer die Sitzung hat **Voller Zugriff**. Einem Agenten **Voller Zugriff** zu geben (er fragt nie) fragt jedes Mal.

### Alle Einstellungen

**Einrichten** ist der zweite Schritt von **Neuer Agent** und das, was **Alle Einstellungen** auf der Seite eines Agenten für diesen Agenten öffnet, ohne den Schritt **Beschreiben**. Auf dem Handy füllt das Fenster den Bildschirm. Oben stehen das Symbol (klicke darauf, um eines von 30 auszuwählen: ein Teleskop, ein Stift, eine Kochmütze, ein Flugzeug, eine Geldbörse und so weiter) und der Name, bis zu 60 Zeichen, zum Beispiel „Buchhalter“ oder „Reisebüro“. Nur der Name ist erforderlich.

![Alle Einstellungen eines Agenten in einem Fenster, mit den acht Abschnitten links aufgelistet; hier Modell](images/agents-settings.webp)

Auf einem Computer listet eine Spalte links acht Abschnitte auf, jeweils mit dem aktuellen Stand unter dem Namen, sodass du den ganzen Agenten auf einen Blick siehst; klicke auf einen, um seine Einstellungen daneben zu sehen. Ist ein Abschnitt länger als das Fenster, zeigt ein Button **Weiter unten mehr**, dass es weiter unten noch mehr gibt. Auf dem Handy listet **Einrichten** die Abschnitte mit ihrem jeweiligen Stand auf; tippe auf einen, um ihn zu öffnen, und **‹ Alle Einstellungen** führt zurück.

- **Über**:
  - **Eine Zeile dazu**: bis zu 160 Zeichen, angezeigt auf seiner Karte und im Menü der Startseite, zum Beispiel „Hält die Haushaltsabrechnung in Ordnung“.
  - **Anweisungen**: wer er ist und wie er arbeitet, bis zu 20.000 Zeichen. Er liest sie zu Beginn jeder Sitzung. Schreibe sie so, wie es die eingebauten tun: „Du bist für diese Sitzung der Buchhalter des Nutzers“, dann ein paar Zeilen dazu, wie er arbeitet („Frag nach den Kontoauszügen, die du brauchst“, „Führe Summen in einer Tabelle im Arbeitsordner“).
- **Wo und wann**:
  - **Arbeitsbereich**: **Überall** oder **Nur in einigen Projekten** mit einem Schalter für jedes Projekt (siehe [Wo ein Agent arbeitet](#where-an-agent-works)).
  - **Ausführungszeitpunkt**: bei einem neuen Agenten **Auf Anfrage**, **Zu einer Uhrzeit** (Tage und eine Uhrzeit) oder **Jeden…** (ein Intervall) und **Jeder Lauf beginnt mit**, der Nachricht, mit der jeder geplante Lauf beginnt. Bei einem Agenten, den du schon hast, sind seine Zeitpläne hier aufgelistet; du fügst sie auf seiner Seite unter **Zeitpläne** hinzu und änderst sie dort (siehe [Wann ein Agent arbeitet: Zeitpläne](#when-an-agent-works-schedules)).
  - **Führt eine dauerhafte Unterhaltung mit eigenem Posteingang** (siehe [Ein Agent mit einer eigenen Unterhaltung](#an-agent-with-a-conversation-of-its-own)).
  - **Wo seine Sitzungen beginnen**, wenn auf der Startseite kein Ordner ausgewählt ist:
    - **Ein neuer Aufgabenordner** (Standard): Jede Sitzung bekommt einen eigenen frischen Ordner (siehe [Aufgabenordner](#task-folders-where-a-task-without-a-folder-works)).
    - **Der Ordner auf der Startseite**: Sitzungen arbeiten im dort gezeigten Ordner, wie es der Programmierer tut. Wähle dies für Agenten, die in einem Projekt arbeiten.
- **Modell**:
  - **Denkt mit**: **Automatisch**, **Schnell**, **Standard**, **Am besten** oder **Max**, jeweils mit einer Zeile dazu, wofür es gedacht ist (siehe [Womit ein Agent denkt: Leistungsstufen](#what-an-agent-thinks-with-tiers)).
  - **Ausführungsumgebung**: das Programm, das er vorschlägt und das mit ihm auf der Startseite ausgewählt wird.
    - **Beliebiger Agent** (Standard) behält das auf der Startseite ausgewählte Programm bei.
    - **Claude Code**, **Codex**, **Custom** („Any model“) oder jeder Agent, den du unter [Einstellungen → Agenten → Weitere Agenten](/settings?s=agents) hinzugefügt hast. Ein Claude Code oder Codex, bei dem du nicht angemeldet bist, zeigt **Nicht eingerichtet** und kann nicht ausgewählt werden.
    - Sobald du ein Programm auswählst, erscheint daneben ein Modellmenü mit den Modellen dieses Programms (bei Programmen, die eine Auswahl bieten); wenn du nichts änderst, ist es das Standardmodell des Programms. Eine Leistungsstufe weiter oben wählt stattdessen das Modell aus.
  - **Berechtigungsmodus**: wann er dich zuerst fragt.
    - **Wie ausgewählt** (Standard): behält den auf der Startseite ausgewählten Modus bei.
    - **Fragen**: fragt vor dem Ändern von Dateien und dem Ausführen von Befehlen.
    - **Änderungen akzeptieren**: ändert Dateien frei, fragt vor Befehlen.
    - **Voller Zugriff**: fragt nie.
    - **Plan**: liest und plant nur, bis du genehmigst.

    Claude Code, Codex, Custom, Antigravity CLI und Grok Build haben jeweils einen passenden Modus (Grok Build hat keinen **Plan** zum Starten). Andere Agenten (Gemini CLI, OpenCode …) behalten ihre eigenen.
  - **Subagenten, die er startet**: **Beliebig** oder nie über einer Leistungsstufe.
  - **Bei fehlgeschlagener Prüfung auf eine höhere Stufe wechseln**: eingeschaltet, solange du es nicht ausschaltest.
- **Werkzeuge**: **Erlaubte Werkzeuge** (sieben Schalter, bei einem neuen Agenten alle an, mit **Alle aktivieren**, wenn einige aus sind; siehe unten), **Bevorzugte Skills** (siehe unten) und **Verbundene Apps**, angezeigt, wenn du Konten verbunden hast (siehe unten).
- **Team**: **Andere Agenten dürfen ihm Arbeit übergeben** und **Er darf Arbeit übergeben an** mit einem Schalter für jeden anderen Agenten (siehe [Agenten, die anderen Agenten Arbeit übergeben](#agents-that-hand-work-to-other-agents)).
- **Ergebnisse**: was er zurückgibt: die Felder jedes Ergebnisses und wohin jedes geht (siehe [Was ein Agent zurückgibt](#what-an-agent-hands-back)).
- **Regeln**: was seine Sitzungen tun dürfen, **Erlauben**, **Fragen** oder **Block**, zusammen mit den Regeln für jede Sitzung aufbewahrt (die strengste gewinnt): seine Regeln, **Neue Regel** und **Regel testen**, für einen Agenten, den du hast (siehe [Regeln: was Agenten tun dürfen](/guide/sessions#rules-what-agents-may-do)).
- **Budget**: **Keine Begrenzung** oder **Ein Monatslimit** in Dollar; bei einem Agenten, den du hast, steht dort, was er diesen Monat ausgegeben hat (siehe [Ein Monatsbudget](#a-monthly-budget)).

**Agent erstellen** erstellt einen neuen Agenten. Bei einem vorhandenen speichert **Speichern** deine Änderungen („*Name* ist gespeichert“) und **Abbrechen** schließt das Fenster ohne Speichern; beim Schließen nach einer Änderung erscheint die Frage **Deine Änderungen verwerfen?**.

### Erlaubte Werkzeuge

Jeder Schalter deckt eine Art von Werkzeug ab:

- **Dateien lesen**: Dateien und Ordner öffnen, auflisten und durchsuchen.
- **Dateien erstellen und ändern**: neue Dateien schreiben und vorhandene bearbeiten.
- **Befehle ausführen**: Programme und Skripte auf diesem Computer.
- **Web verwenden**: im Web suchen und Webseiten lesen.
- **Nutze einen Browser**: Websites öffnen, klicken und Formulare in einem echten Browser ausfüllen.
- **Nutze den Computer**: den Bildschirm sehen sowie Maus und Tastatur in jeder App benutzen (die Desktop-Apps, mit eingeschalteter Computer-Nutzung).
- **Andere Werkzeuge**: MCP-Server (Werkzeugserver) und Plugins, die für die Agenten eingerichtet sind.

Was mit den ausgeschalteten passiert, hängt vom Programm ab:

- **Claude Code und Custom** haben diese Werkzeuge ausgeschaltet. Bei ausgeschalteten **Andere Werkzeuge** bekommt Claude Code nur die eigenen Werkzeuge der App und deine verbundenen Konten, keinen der MCP-Server, die du selbst eingerichtet hast.
- **Codex** wird angewiesen, sie nicht zu benutzen. Bei ausgeschaltetem **Web verwenden** ist auch seine eigene Websuche ausgeschaltet. Bei ausgeschaltetem **Befehle ausführen**, aber eingeschaltetem **Dateien lesen** wird Codex angewiesen, seine Shell nur zum Lesen und Durchsuchen von Dateien zu benutzen, da es Dateien über die Shell liest.
- **Claude Code, Codex und Custom** haben auch die Werkzeuge für Browser und Computer ausgeschaltet, wenn **Nutze einen Browser** oder **Nutze den Computer** aus ist.
- **Andere Agenten** werden angewiesen, sie nicht zu benutzen.

Die eigenen Werkzeuge der App (Seiten, Memory und dergleichen) bleiben eingeschaltet, mit Ausnahme derer, die unter einen von dir ausgeschalteten Schalter fallen:

- bei ausgeschaltetem **Web verwenden** entfallen auch die Websuche und das Seitenlesen der App;
- bei ausgeschaltetem **Nutze einen Browser** entfällt ihr Browser;
- bei ausgeschaltetem **Nutze den Computer** entfallen ihre Werkzeuge für Bildschirm, Maus und Tastatur;
- bei ausgeschaltetem **Dateien lesen** entfällt ihr Dokumentleser.

Verbundene Konten sind keine „anderen Werkzeuge“: Darüber entscheiden die **Verbundene Apps** weiter unten. Wenn eine Aufgabe etwas braucht, das der Agent nicht benutzen kann, wird ihm gesagt, das zu melden, statt es zu umgehen.

### Bevorzugte Skills

Gib unter **Werkzeuge** den Namen eines Skills ein und drücke die Eingabetaste (oder ein Komma), um ihn hinzuzufügen. Klicke auf den Papierkorb neben einem Namen, um ihn zu entfernen. Du kannst bis zu 30 bevorzugen.

Das Feld schlägt die eigenen Skills von Claude Code und Codex vor, so wie [Einstellungen → Agenten → Skills](/settings?s=skills) sie für den in Dateien geöffneten Ordner auflistet; du kannst auch den Namen eines Skills aus der Skill-Bibliothek eingeben, zum Beispiel research.

Wenn einer dieser Skills zur Aufgabe passt, lädt der Agent ihn, bevor er anfängt, und folgt ihm. Unter [Skills](/guide/skills) findest du die Skills, die mit der App kommen, und wie du weitere hinzufügst.

### Verbindungen

**Verbundene Apps** unter **Werkzeuge** erscheint nur, wenn du Konten verbunden hast (eingerichtet unter [Apps → Verbundene Apps](/apps/connected)). Jede hat einen Schalter: an bedeutet, dass sie in den Sitzungen dieses Agenten aktiv ist. Eine, die ohnehin für jede Sitzung an ist, zeigt stattdessen „Für jede Sitzung an“. Wenn ein vom Agenten genanntes Konto nicht mehr verbunden ist, wird es mit „Nicht verbunden“ unter seinem Namen und einem Button zum Entfernen angezeigt. Siehe [Verbundene Apps, Keys und Werkzeuge](/guide/connections).

## Einen Agenten ändern

Auf der Seite eines Agenten lesen sich seine Einstellungen wie Sätze: was er tut, „Er arbeitet *überall*, *jeden Werktag um 09:00* und denkt mit *Schnell*. Er darf *Dateien lesen und das Web verwenden* und bittet *keine anderen Agenten* um Hilfe. Er gibt *seine Antwort* zurück. Er gibt höchstens *3 $* im Monat aus.“ Jeder unterstrichene Teil öffnet, was ihn ändert, und die Änderung wird sofort gespeichert:

- **Arbeitsbereich**: **Überall** oder ein Schalter für jedes Projekt.
- **Ausführungszeitpunkt**: seine Zeitpläne, die jeweils ihren Editor öffnen, **Zeitplan hinzufügen** und **Führt eine dauerhafte Unterhaltung mit eigenem Posteingang**.
- **Verwendete Modellstufe**: Automatisch oder eine Leistungsstufe, **Höchste Modellstufe für die von ihm gestarteten Subagenten** und **Bei fehlgeschlagener Prüfung auf eine höhere Stufe wechseln**.
- **Erlaubte Werkzeuge**: die sieben Schalter.
- **Wen es um Hilfe bittet**: ein Schalter für jeden anderen Agenten und **Andere Agenten dürfen ihm Arbeit übergeben**.
- **Ergebnisübergabe**: seine Felder und wohin jedes Ergebnis geht.
- **Monatsbudget**: Dollar pro Monat oder keines.

**Alle Einstellungen** hat den Rest (siehe [Alle Einstellungen](#all-settings)). Jede Änderung wird als Version aufbewahrt, sodass du zurückgehen kannst (siehe [Versionen: zu einer früheren zurückgehen](#versions-go-back-to-an-earlier-one)). Sitzungen, die du ab dann startest, nutzen die neue Version, ebenso die bereits laufenden Sitzungen mit ihm, ab deiner nächsten Nachricht: Custom liest sie vor jedem Zug, und Claude Code und Codex beginnen neu, sobald sie frei sind (die Unterhaltung läuft weiter).

## Versionen: zu einer früheren zurückgehen

Jedes Speichern, das ändert, was einer deiner Agenten ist, behält eine Version: eine Änderung auf seiner Seite, in **Alle Einstellungen**, über die Befehlszeile, durch einen Agenten, den du darum gebeten hast (über die API der App), und der Entwurf oder die Datei, die ihn erstellt hat. Öffne seine Seite, dann **Mehr** (⋯) → **Versionen**:

![Die Versionen eines Agenten: die Liste links und rechts, was sich zwischen zwei von ihnen geändert hat](images/agents-versions.webp)

- Die Liste zeigt jede Version, die neueste zuerst: **v1**, **v2** …, mit:
  - was sich geändert hat, in ein paar Sätzen („Er denkt jetzt mit Am besten (vorher Schnell). Sein Monatsbudget beträgt jetzt 5 $ (vorher 3 $).“) oder was der Agent, der sie geändert hat, als seine Änderung angab;
  - wer sie gespeichert hat (**Du**, **Ein Agent**, **Entworfen**, **Installiert**, **Importiert**) und wann; **Jetzt** markiert die aktuelle;
  - wie viele seiner Beispiele bestanden haben, bei einer Version, mit der sie ausprobiert wurden („Beispiele: 2 von 3 bestanden“), damit du siehst, ob eine Änderung ihn besser gemacht hat.
- Klicke auf eine, um sie mit der davor zu vergleichen, oder wähle zwei beliebige unter **Vergleichen** … **mit** …: was sich zwischen ihnen geändert hat, in Sätzen, und ihre **Anweisungen** nebeneinander, entfernte Zeilen in Rot und hinzugefügte Zeilen in Grün.
- **Wiederherstellen** macht die ausgewählte Version wieder zur aktuellen. Sie wird als neue Version gespeichert, die „Version 3 wiederhergestellt.“ sagt, sodass die bisherige in der Liste bleibt und du dorthin zurückgehen kannst. Agenten, denen er Arbeit übergeben hat, und Projekte, die inzwischen weg sind, werden ausgelassen.

Ein Agent behält seine letzten 50 Versionen; sie verschwinden, wenn du ihn löschst. Seine Beispiele sind nicht Teil einer Version: Das Wiederherstellen einer alten Version behält die Beispiele, die er jetzt hat. Ein Agent, der erstellt wurde, bevor Versionen aufbewahrt wurden, bekommt bei seiner ersten Änderung den damaligen Stand als erste Version („Vor der Versionierung“).

## Beispiele, die ihn prüfen

Mit Beispielen kannst du prüfen, ob einer deiner Agenten nach einer Änderung noch seine Aufgabe erfüllt, so wie bei den Beispielen einer App. Jedes Beispiel besteht aus einer Nachricht für den Testlauf und dem, was seine Antwort leisten muss. Auf der Seite des Agenten, unter **Beispiele**:

![Die Beispiele eines Agenten, mit dem Formular zum Hinzufügen: eine Nachricht für den Testlauf und das, was seine Antwort leisten muss](images/agents-examples.webp)

1. **Beispiel hinzufügen**: Gib ihm bei Bedarf einen Namen und schreibe die **Nachricht für den Testlauf** so, wie du sie dem Agenten schreiben würdest.
   - Füge für alles, was eine gute Antwort leistet, eine Prüfung hinzu. Eine Prüfung ist ein schlichter Satz, etwa „Es nennt beide Pull-Requests“ oder „Es sagt deutlich, wenn es nichts Neues gefunden hat“, anhand dessen das Hilfsmodell seine Antwort liest.
   - Oder eine Prüfung ist eine Regel für das, was er geliefert hat, so wie bei der Prüfung einer App: `{{reply}} contains Lisbon` oder, bei einem Agenten, der Ergebnisse zurückgibt, `{{result.count}} > 0` für eines seiner Felder.
   - **Beispiel speichern**. Ein Agent hat bis zu 10 Beispiele, jedes mit bis zu 8 Prüfungen.
2. **Beispiele testen** (oder die Kolben-Schaltfläche neben einem Beispiel, nur für dieses) sagt zuerst, was passieren wird und was es kostet:
   - wie viele Sitzungen als der Agent gestartet werden und auf welcher Leistungsstufe;
   - ungefähr, was das kostet (nach den Kosten seiner letzten Tests oder nach den Kosten seiner Sitzungen in diesem Monat; vor dem ersten Test gibt es noch keinen Anhaltspunkt);
   - was von seinem Monatsbudget übrig ist, auf das die Tests angerechnet werden.

   Drücke auf **Ausprobieren**.
3. Jedes Beispiel läuft in einer eigenen Sitzung:
   - Es wird als der Agent auf seiner Leistungsstufe gestartet, in einem eigenen leeren Ordner (er wird entfernt, sobald das Ergebnis behalten wird; die Unterhaltung bleibt) und erscheint nicht in deiner Sitzungsliste;
   - es sendet nichts: Was es über deine Verbundenen Apps senden würde, wird als das behalten, was es gesendet hätte, und was es zurückgibt, geht nirgendwohin außer in den Test;
   - wenn es endet, werden seine Prüfungen ausgewertet. Ein Agent mit Feldern zum Zurückgeben muss außerdem ein Ergebnis zurückgeben.

Jedes Beispiel zeigt dann, wie sein letzter Test verlief: **Bestanden**, wie viele Prüfungen fehlgeschlagen sind, **Nicht abgeschlossen** oder **Wartet auf dich** (seine Sitzung stellt dir eine Frage: öffne sie), mit Zeitpunkt und Kosten.

Klicke auf eines, um seine Nachricht zu sehen, jede Prüfung mit dem, was festgestellt wurde (✓ oder ✗), was es zurückgegeben hat, seine Antwort und **Sitzung öffnen**. Wenn du den Agenten änderst, nachdem seine Beispiele zuletzt getestet wurden, weist die Seite mit **Erneut testen** darauf hin. Beispiele laufen nie von selbst.

## Wo ein Agent arbeitet

Ein Agent arbeitet **Überall**, sofern du keine Projekte für ihn auswählst. Ein Agent, der in einigen Projekten arbeitet:

- wird nur dort angeboten: Das Agentenmenü der Startseite führt ihn auf, wenn eines seiner Projekte ausgewählt ist, und andere Agenten können ihm nur in Sitzungen seiner Projekte Arbeit übergeben;
- arbeitet im Ordner des Projekts, wenn er in einem Projekt arbeitet, mit dem Wissen, dem Memory, den Richtlinien und den Skills des Projekts;
- erscheint im Tab **Agenten** jedes seiner Projekte (siehe [Projekte](/guide/projects)).

Wenn du auf der Startseite ein Projekt auswählst, in dem der gewählte Agent nicht arbeitet, wählt die Startseite stattdessen den eigenen Agenten des Projekts, sonst Allgemein.

## Wann ein Agent arbeitet: Zeitpläne

Ein Agent arbeitet, wenn du eine Sitzung als er startest, wenn ein anderer Agent ihm Arbeit übergibt und nach seinen Zeitplänen. Ein Zeitplan ist eine Geplante Aufgabe, die als der Agent läuft: zu einer bestimmten Zeit, in regelmäßigen Abständen, einmalig, wenn sich eine Seite oder ein Feed ändert oder wenn ein anderer Dienst seinen Webhook aufruft (siehe [Geplante Aufgaben](/guide/tasks)).

![Zeitpläne: die Ausführungen deiner Agenten und deine anderen Geplanten Aufgaben in einem Monat, darunter die Liste aller](images/agents-schedules.webp)

- Auf der Seite des Agenten öffnet **Zeitplan hinzufügen** den Aufgabeneditor mit dem ausgewählten Agenten und einer eingetragenen Zeit: Gib einen Namen und die Nachricht ein, mit der jede Ausführung beginnt, und speichere.
- Jeder Zeitplan in der Liste hat einen Schalter, der ihn pausiert oder einschaltet, und einen Papierkorb, der ihn nach der Rückfrage „*Name* löschen?“ löscht.
  - Klicke auf seinen Namen, um ihn zu ändern: Das Formular hat neben **Testlauf** auch **Löschen**.
  - Das gilt auch für die eingebauten Agenten: Ein Zeitplan beim Forscher kann wie jeder andere pausiert oder gelöscht werden.
  - Derselbe Schalter und **Löschen** gibt es unter [Zeitpläne](/agents/schedules), im Menü des Kalenders und in der Liste.
- Ein Zeitplan, der mit einem neuen Agenten entworfen wird, wird mit ihm erstellt.
- Ein Zeitplan, den ein Agent zu einem deiner Agenten hinzufügt, startet dort, wo er angeboten wird, auf **Automatisch** (siehe [Geplante Aufgaben](/guide/tasks#model-effort-permissions-and-other-options)), es sei denn, dieser Agent nennt ein eigenes Modell. Ein Agent, der mit einer Leistungsstufe denkt, läuft weiterhin auf seiner Stufe.
- Ein Agent kann in jeder Sitzung die Zeitpläne eines Agenten für dich hinzufügen, ändern oder entfernen (siehe [Einen Agenten bitten, einen zu erstellen](#ask-an-agent-to-make-one)).
- Ein Zeitplan, der nicht mehr gebraucht wird, verschwindet von selbst: ein einmaliger Zeitplan nach einer erfolgreichen Ausführung und ein Zeitplan, dessen Ausführung feststellt, dass seine Aufgabe erledigt ist (worauf er gewartet oder was er beobachtet hat, ist eingetreten, wie es seine Nachricht für diesen Fall vorgab), was die Benachrichtigung der Ausführung mitteilt. Die Zeitpläne eines Agenten werden mit ihm gelöscht.

Jeder Zeitplan steht auch unter [Einstellungen → Agenten → Geplante Aufgaben](/settings?s=tasks), zusammen mit allen anderen; die Option **Agent** einer Aufgabe ist der Agent, als der ihre Ausführungen arbeiten. Der Bereich [**Zeitpläne**](/agents/schedules) in der Spalte der Agenten-Seite (auf einem Smartphone ein Tab oben) zeigt sie zusammen mit jeder anderen Aufgabe in einer Woche: was lief, wie es verlief und was als Nächstes läuft, mit **Agent ·** und dem Namen des Agenten bei jeder in der Liste; sein Stift öffnet die Seite des Agenten.

## Womit ein Agent denkt: Leistungsstufen

Leistungsstufen wählen ein Modell nach der Aufgabe statt nach seinem Namen:

| Leistungsstufe | Wofür sie gedacht ist |
|---|---|
| **Schnell** | Die günstigste, für kleine, sehr klare Aufgaben, deren Ergebnis sich prüfen lässt, etwa eine gezielte Änderung, das Herausziehen von Fakten, Sortieren, Formatieren und kurze Zusammenfassungen. |
| **Standard** | Klare Aufgaben mittlerer Größe: eine genau beschriebene Änderung, Tests, Recherche zu einer festen Frage, ein Entwurf nach einer Gliederung. |
| **Am besten** | Der Hauptagent einer Sitzung. Er erfasst, was verlangt ist, plant, leitet Subagenten und prüft deren Arbeit. |
| **Max** | Die stärkste, für die schwierigsten Probleme: hartnäckige Fehler, Beweise, Entwürfe mit vielen Randbedingungen. |

Ein Agent, der auf eine Leistungsstufe eingestellt ist, startet mit dem Modell dieser Stufe für das Programm, auf dem er läuft, es sei denn, für die Sitzung wurde ein Modell gewählt.

Bei **Automatisch** (der Voreinstellung) verwendet er das Modell, das dort gewählt ist, wo er startet: auf der Startseite, in der Geplanten Aufgabe (die selbst auf **Automatisch** stehen kann) oder beim Agenten, der ihm Arbeit übergibt. Auf der Startseite kann diese Wahl selbst **Automatisch** sein: Am besten, mit Wechsel auf Max, wenn sich das Problem als zu schwer erweist (siehe [Leistungsstufen: ein Modell für jede Art von Aufgabe](/guide/agents-models#tiers-a-model-for-each-kind-of-job)).

[Einstellungen → Agenten → Modelle → Leistungsstufen](/settings?s=models&find=Tiers) erklärt, was jede Leistungsstufe bedeutet, in einer Tabelle mit einer Spalte für jedes Programm. Was eine Leistungsstufe für jedes nennt:

| Programm | Was eine Leistungsstufe nennt |
|---|---|
| **Claude Code** | Ein Modell (zu Beginn Haiku, Sonnet, Opus und das neueste Fable) und einen Aufwand. |
| **Codex** | Ein Modell und einen Aufwand (zu Beginn Luna, Terra, Sol und Astra; bei einem Tarif ohne eines davon das nächstliegende, das er anbietet, mit mehr Aufwand für die höhere Stufe, wo sich zwei ein Modell teilen). |
| **Grok Build** und **Antigravity CLI**, sobald sie zu deinen Agenten gehören | Ebenfalls ein Modell und einen Aufwand (das neueste Grok mit vier Aufwandsstufen; Gemini 4 Hydrogen, Gemini 4 Neon mit zwei Stufen und Gemini 4 Carbon). |
| **Custom** | Eines deiner Custom-Modelle: Eine Leistungsstufe, die du unverändert lässt, übernimmt das neueste Modell ihrer Art unter den Modellen von Custom (siehe [Leistungsstufen: ein Modell für jede Art von Aufgabe](/guide/agents-models#tiers-a-model-for-each-kind-of-job)); gibt es nur kleine oder lokale Modelle, bleibt sie leer, wodurch das in der Sitzung gewählte Modell erhalten bleibt. |

Eine Leistungsstufe, die du unverändert lässt, folgt dem neuesten Modell ihrer Art für ihr Programm. **Zurück zu den Standardeinstellungen** stellt sie wieder her.

**Höchste Modellstufe für die von ihm gestarteten Subagenten** begrenzt die Leistungsstufen der Hydor-Subagenten, die ein Agent startet: Wird eine höhere verlangt, bekommt ein Subagent diese. Ein Subagent denkt außerdem nie mit einer höheren Leistungsstufe als sein Leiter. Ein ausdrücklich genanntes Modell wird so verwendet, wie es genannt ist.

**Bei fehlgeschlagener Prüfung auf eine höhere Stufe wechseln** (eingeschaltet, solange du es nicht ausschaltest): Ein Hydor-Subagent, den der Agent auf einer Leistungsstufe startet und dessen Antwort eine schnelle Prüfung nicht besteht (das Hilfsmodell liest seinen Auftrag und seine Antwort) oder der mit einem Fehler stoppt, läuft erneut eine Stufe höher, höchstens bis Am besten und nie über der höchsten Stufe, die der Agent erlaubt.

```mermaid
flowchart TD
  A[Ein Subagent wird auf einer Leistungsstufe gestartet] --> B[Er antwortet auf seinen Auftrag]
  B --> C{Besteht die Antwort die schnelle Prüfung?}
  C -- Ja --> D[Der Leiter bekommt die Antwort]
  C -- Nein oder mit einem Fehler gestoppt --> E{Ist eine höhere Leistungsstufe erlaubt? Es endet bei Am besten und bei der höchsten Stufe, die der Agent erlaubt}
  E -- Ja --> F[Er läuft erneut eine Stufe höher und erfährt, warum der erste Versuch nicht genügte]
  F --> B
  E -- Nein --> G[Der Leiter bekommt die Antwort und erfährt, dass sie nicht genügte]
```

- Nur seine Antwort auf den Auftrag wird geprüft: Eine spätere Antwort auf eine Nachricht seines Leiters oder von dir schickt nie die ganze Aufgabe noch einmal los.
- Der Leiter erfährt, dass es so war und warum, und der neue Subagent erfährt, warum der erste nicht genügte.
- Eine geplante Ausführung des Agenten, die auf ihrer Leistungsstufe scheitert, läuft ebenfalls eine Stufe höher, bis höchstens Am besten.
- Ein Leiter kann einen Subagenten auch selbst eine Stufe höher setzen, wenn er das Ergebnis nicht gut genug findet.

## Agenten, die anderen Agenten Arbeit übergeben

Ein Agent kann einen Teil seiner Arbeit an eine neue Sitzung übergeben, die neben ihm daran arbeitet: einen Hydor-Subagenten (siehe [Tiefe Recherche, zweite Meinungen und mehrere Agenten](/guide/research)). Er kann starten:

- **einen einfachen Subagenten** mit einer Leistungsstufe für seinen Teil: Schnell für eine kleine, sehr klare Aufgabe, Standard für eine klare Aufgabe mittlerer Größe (das bekommt ein Subagent, wenn keine verlangt wird), Am besten für einen schwierigen Teil, der für sich steht;
- **einen deiner Agenten** mit Namen: Er arbeitet mit seinen eigenen Anweisungen, Werkzeugen, Verbindungen, seinem Modus und seiner Leistungsstufe, und seine Antwort geht an den Agenten zurück, der gefragt hat.

Wer wem Arbeit übergeben darf:

- Eine Sitzung, die als eingebauter Agent (oder keiner) arbeitet, darf jedem deiner Agenten Arbeit übergeben, der dort arbeitet.
- Ein Agent von dir darf nur den Agenten Arbeit übergeben, die in seinem **Team** stehen.
- Ein Agent, bei dem **Andere Agenten dürfen ihm Arbeit übergeben** ausgeschaltet ist, nimmt von niemandem Arbeit an.
- Ein genannter Agent arbeitet nur in seinen eigenen Projekten und nie mit einem freieren Berechtigungsmodus als die Sitzung, die gefragt hat.

```mermaid
flowchart TD
  A[Ein Agent übergibt Arbeit an einen genannten Agenten] --> B{Welcher Agent fragt?}
  B -- Ein eingebauter Agent oder keiner --> C[Jeder deiner Agenten, der dort arbeitet]
  B -- Einer von dir --> D[Nur die Agenten, die in seinem Team stehen]
  C --> E{Nimmt der genannte Agent Arbeit von anderen an?}
  D --> E
  E -- Nein --> F[Abgelehnt: Andere Agenten dürfen ihm Arbeit übergeben ist ausgeschaltet]
  E -- Ja --> G[Er arbeitet nur in seinen eigenen Projekten und nie mit einem freieren Berechtigungsmodus als die Sitzung, die gefragt hat]
```

In der Unterhaltung erscheinen die Hydor-Subagenten, die ein Zug gestartet hat, zusammen als eine Karte unter diesem Zug, mit einer Zeile für jeden: mit seinem Titel, dem Agenten, als der er arbeitet (oder „Hydor-Subagent“), seiner Leistungsstufe, seinem Programm und Modell, seinem Stand und dem, was er gekostet hat, und, wenn er eine Stufe höher gewechselt ist, von welcher Stufe und warum (zeige mit dem Mauszeiger auf die Zeile); klicke auf eine Zeile, um seine Unterhaltung zu öffnen. Siehe [Subagenten](/guide/sessions#subagents). Der Tab **Agenten** eines Projekts zeigt, welche seiner Agenten welchen Arbeit übergeben.

Ein Agent mit einer eigenen Unterhaltung nimmt die Arbeit in seinem Posteingang an statt in einer neuen Sitzung, und seine Antwort kommt zurück, sobald er dazu kommt (siehe [Ein Agent mit eigener Unterhaltung](#an-agent-with-a-conversation-of-its-own)).

## Ein Monatsbudget

Das Monatslimit eines Agenten (**Budget** unter **Alle Einstellungen** oder sein Satz auf seiner Seite) begrenzt, was seine Sitzungen in einem Monat ausgeben (ab dem Ersten des Monats, in der Zeit dieses Computers):

- Jede als er gestartete Sitzung bekommt ein Ausgabenlimit in Höhe dessen, was vom Budget übrig ist (das niedrigere, wenn die Sitzung ein eigenes Limit hat).
- Was seine einfachen Subagenten ausgeben, wird darauf angerechnet; die Arbeit eines genannten Agenten zählt zum eigenen Budget dieses Agenten.
- Ist das Budget aufgebraucht, startet bis zum nächsten Monat keine Sitzung mehr als er: Eine geplante Ausführung sagt, warum sie nicht starten konnte, und seine Karte zeigt **Budget aufgebraucht**.

Was jede Sitzung ausgibt, wird berechnet wie unter [Nutzung und Kosten](/guide/usage). Lass es auf **Keine Begrenzung** stehen, wenn du keines willst.

## Was ein Agent zurückgibt

Ohne weitere Einstellungen gibt ein Agent seine Antwort in der Unterhaltung zurück. Lege unter **Ergebnisse** Felder und Ziele fest (in **Alle Einstellungen** oder über seinen Satz „Er gibt *seine Antwort* zurück“). Dann gibt er am Ende jeder Aufgabe ein Ergebnis mit diesen Feldern zurück, das geprüft wird, bevor es irgendwohin geht:

- **Felder jedes Ergebnisses**: ein Name und eine Art für jedes Feld (Text, langer Text, Zahl, Ja oder Nein, Datum, Link, Liste oder Tabelle mit ihren Spalten) und ob es erforderlich ist. Der Agent füllt sie mit seinem hand_back-Tool aus; ein Ergebnis, das nicht passt, geht mit dem Hinweis, was zu korrigieren ist, an ihn zurück.
- **Wohin jedes Ergebnis geht**, außer in die Unterhaltung:
  - **Eine behaltene Seite**: Wähle eine von zwei Möglichkeiten.
    - **Dieselbe Seite, aktualisiert** (die Vorgabe für neue Agenten): Beim ersten Lauf entsteht eine Seite, die nach dem Agenten benannt ist, in seinem Projekt, wenn er in einem arbeitet.
      - Jeder weitere Lauf legt eine neue Version dieser Seite ab, sodass du immer die neueste öffnest und die früheren in den Versionen bleiben.
      - Eine Seite, die du umbenennst, behält ihren Namen.
    - **Bei jedem Lauf eine neue Seite**: jedes Mal eine eigene Seite, benannt nach dem Agenten und dem Tag (Agenten, die vor dieser Auswahl erstellt wurden, machen es weiterhin so).
  - **Eine Zeile in einer Tabelle**: Jeder Lauf fügt der gleichen Tabelle eine Zeile hinzu.
    - Sie hat eine Spalte **Datum** für den Zeitpunkt des Laufs, dann eine Spalte für jedes Feld, in der Reihenfolge der Felder.
    - Zahlen kommen als Zahlen hinein, Daten als Daten und Links als Links, sodass Summen, Formeln und Diagramme damit funktionieren; eine Liste oder eine Tabelle steht in einer Zelle als lesbarer Text („Milch; Eier“).
    - Lass die Tabelle auf **Eine neue** und der erste Lauf erstellt eine, die nach dem Agenten benannt ist, oder wähle eine deiner Tabellen und das Tab, in das sie kommt (ein fehlendes Tab wird hinzugefügt). Siehe [Eine Zeile in einer Tabelle](#a-row-in-a-spreadsheet).
  - **Eine E-Mail**: das Ergebnis als E-Mail an die Personen, die du angibst (eine oder mehrere Adressen).
    - Sie hat einen Betreff (`{date}`, `{time}` und `{agent}` werden ersetzt; bleibt er leer, stehen der Name des Agenten und der Tag darin) und wird von einem deiner verbundenen E-Mail-Konten gesendet (**Von**; das erste, wenn du keines wählst; siehe [Verbundene Apps, Keys und Tools](/guide/connections#connect-your-email)).
    - Sie liest sich in jedem E-Mail-Programm gut, jedes Feld unter seinem Namen, Tabellen als Tabellen.
    - Da du die Personen hier selbst gewählt hast, geht sie hinaus, sobald jedes Ergebnis fertig ist, ohne im Postausgang zu warten.
  - **Eine Benachrichtigung** mit der ersten Zeile des Ergebnisses;
  - **Eine Datei im Arbeitsordner des Agenten**, etwa `reports/{date}.md`: `{date}`, `{time}` und `{agent}` werden ersetzt, ein Name mit der Endung `.json` bekommt die Felder als JSON, jeder andere als Markdown, und ein Pfad führt nie aus dem Ordner hinaus;
  - **Ein Webhook**: das Ergebnis als JSON in einem POST an eine https-Adresse, signiert mit einem Key aus dem Tresor, wenn du einen angibst, und nur an die Hosts, für die dieser Key erlaubt ist (siehe [Verbundene Apps, Keys und Tools](/guide/connections)).

Was du in diese Felder eingibst, gilt, sobald du das Feld verlässt oder die Eingabetaste drückst. Die Einstellungen zeigen die Seite und die Tabelle, die der erste Lauf erstellt hat, mit einem Link zum Öffnen.

### Eine Zeile in einer Tabelle

Die Spalten werden anhand ihrer Überschriften in der ersten Zeile der Tabelle gefunden, daher bleibt die Tabelle weiterhin deine zum Anordnen:

- Verschiebe Spalten, formatiere sie neu (eine Spalte, die du als Euro formatierst, bleibt in Euro) und füge daneben eigene Spalten hinzu.
- Eine Formel in einer eigenen Spalte (zum Beispiel eine laufende Summe) wird in jede neue Zeile übernommen, wie in der Tabelle einer Tabellenkalkulation, und ein Diagramm, das die bisherigen Zeilen liest, nimmt auch die neue auf.
- Summen unter der Tabelle stehen neuen Zeilen im Weg: Setze sie in eine eigene Spalte oder auf ein anderes Tab, über ganze Spalten (`=SUM(B:B)`).
- Wenn du dem Agenten später ein Feld hinzufügst, bekommt es am Ende eine neue Spalte, und die alten bleiben, wo sie sind.
- Eine Überschrift, die du umbenennst, passt nicht mehr zu ihrem Feld, das dann eine neue Spalte bekommt (nenne das Feld genauso, um beide zusammenzuhalten).

Die Zeile jedes Laufs ist eine neue Version der Tabelle, wie jede Änderung, daher bleiben ihre Formeln, Diagramme und Kommentare unverändert.

### Sein Verlauf der Ergebnisse

Die Seite des Agenten zeigt **Zurückgegebenes Ergebnis** als Tabelle: eine Zeile für jedes Ergebnis, das neueste zuerst, mit dem Zeitpunkt, an dem es kam, einer Spalte für jedes Feld und dem Ziel (**Übermittelt an**: eine Markierung für jeden Ort, rot, wo es nicht hingelangen konnte; zeige auf eine, um zu sehen, was passiert ist, und klicke auf eine behaltene Seite, um sie zu öffnen).

![Was ein Agent zurückgegeben hat: eine Zeile für jedes Ergebnis, mit seinen Feldern und dem Ziel](images/agents-handback.webp)

Klicke auf eine Zeile, um das ganze Ergebnis zu sehen, jedes Feld vollständig, mit **Sitzung öffnen**. Die Tabelle lässt sich scrollen, und **Ältere anzeigen** lädt frühere Ergebnisse.

Ein Agent behält seine Ergebnisse ein Jahr lang, bis zu 500 davon (ein täglicher Agent behält ein ganzes Jahr; einer, der jede Stunde läuft, etwa drei Wochen); ein Feld, das zu lang zum Behalten ist, weist darauf hin und ist an den Orten, an die es ging, vollständig. Die Seite und die Tabelle, die er füllt, erscheinen als Links über der Tabelle.

## Ein Agent mit einer eigenen Unterhaltung

Die meisten Agenten starten jedes Mal eine neue Sitzung. Schalte **Führt eine dauerhafte Unterhaltung mit eigenem Posteingang** ein (in **Alle Einstellungen** unter **Wo und wann** oder im „Wann“-Teil seines Satzes), und der Agent führt stattdessen eine eigene Unterhaltung, die beim ersten Bedarf angelegt wird, im Ordner seines Projekts, wenn er in einem Projekt arbeitet:

- Nachrichten an ihn warten in seinem **Posteingang** und gehen nacheinander in seine Unterhaltung, jede, wenn die vorherige ihre Antwort hat: was du von seiner Seite sendest und was andere Agenten ihm übergeben.
- Seine geplanten Läufe schreiben in dieselbe Unterhaltung und warten, bis ein laufender Durchgang endet; jeder erscheint im Verlauf seines Zeitplans, wie jeder Lauf.
- Jede Antwort geht an den zurück, der sie gesendet hat: Ein anderer Agent erhält sie als Nachricht, und du bekommst für deine eine Benachrichtigung.
- Er erinnert sich an das Vorherige, wie jede Unterhaltung.
- Sein Monatsbudget wird geprüft, wenn jede Nachricht hineingeht.

Auf seiner Seite listet der **Posteingang** die Nachrichten auf, jede mit ihrem Stand (**Wartet auf die Ausführung**, **Wird bearbeitet**, **Beantwortet**, **Keine Antwort**) und ihrer Antwort, mit einem Feld, um ihm eine zu senden, und **Seine Unterhaltung**, die sie öffnet.

## Eine Sitzung als Agent starten

1. Öffne die [Startseite](/). Unter dem Nachrichtenfeld zeigt eine Zeile, wer die Arbeit macht: das Programm, das Modell, der Ordner und der Chip **Agent**, der den aktuell gewählten Agenten nennt.
2. Klicke auf **Agent**. Unter **Starten als** stehen zuerst die eingebauten Agenten, dann deine eigenen unter **Eigene**: die, die überall funktionieren, und die im gewählten Projekt.
   - Am Computer stehen die Namen in einem Raster, zwei pro Zeile. Zeige auf einen, um seine Zeile unter dem Raster zu sehen: seine Beschreibung und, wenn er ein Programm vorschlägt, „Nutzt“ gefolgt von diesem Programm und seinem Modell.
   - Auf dem Smartphone öffnet sich das Menü als Sheet vom unteren Bildschirmrand und listet jeden Agenten mit seiner Zeile auf.
3. Wähle einen aus. Gib dann deine Aufgabe ein und drücke die Eingabetaste oder **Starten**.

![Das Agent-Menü der Startseite: zuerst die eingebauten Agenten, dann deine eigenen unter Eigene](images/agents-start.webp)

**Agenten erstellen oder ändern** am Ende des Menüs öffnet die [Agenten-Seite](/agents). **Sitzung starten** auf der Seite eines Agenten öffnet die Startseite mit ihm als Auswahl.

Was die Wahl eines Agenten auf der Startseite bewirkt:

- **Programm, Modell und Berechtigungen**: Wenn der Agent ein Programm vorschlägt, wechselt die Startseite dazu.
  - Das Modell ist das seiner Leistungsstufe, wenn er in einer denkt, sonst das Modell des Agenten, wenn er eines nennt.
  - Hat er einen Berechtigungsmodus, wechseln die **Berechtigungen** der Startseite (unter **Optionen**) zum passenden Modus dieses Programms.
  - Du kannst jedes davon vor dem Start noch ändern.
- **Verbindungen**: Die verbundenen Konten, die der Agent einschaltet, sind für die neue Sitzung eingeschaltet.
- **Ordner**: Wenn du nicht selbst einen Ordner gewählt hast, entscheidet der Agent.
  - Die meisten Agenten starten in **Neuer Aufgabenordner**; Programmierer und Agenten, die auf „Der Ordner auf der Startseite“ eingestellt sind, nutzen den angezeigten Ordner.
  - In einem Projekt führt dich die Wahl eines Agenten nie aus ihm heraus.
  - Wenn der Agent den Ordner ändert, zeigt das Feld die für diesen Ort behaltenen Auswahlen, mit dem Agenten, den du gewählt hast.

Die Startseite merkt sich den Agenten für jeden Ort (jedes Projekt, jeden Ordner und **Neuer Aufgabenordner**), auf jedem Gerät, das du nutzt, zusammen mit den anderen Auswahlen des Ortes. Ein Ort, an dem du noch keinen gewählt hast, öffnet sich mit dem eigenen Agenten des Projekts, wenn das Projekt einen hat, sonst mit General. Ein Agent, den es nicht mehr gibt oder der im gewählten Projekt nicht funktioniert, weicht ebenfalls diesem Standard.

Wenn du im Ordnermenü ein Projekt wählst, öffnet sich das Feld mit den Auswahlen dieses Projekts; in einem Projekt, in dem du noch nichts gewählt hast, gehört dazu der Agent, mit dem das Projekt seine Sitzungen startet, wenn es einen hat (siehe [Projekte](/guide/projects)).

## Den Agenten in einer Sitzung wechseln

Das Nachrichtenfeld einer Sitzung zeigt den Agenten, als der sie arbeitet, und du kannst jederzeit zu einem anderen wechseln: etwa von **Forscher** zu **Schriftsteller**, sobald die Fakten beisammen sind.

1. Er steht in der ersten Zeile des Chips unter dem Nachrichtenfeld, der die **Optionen** öffnet, und dieser Chip nennt ihn zuerst, etwa „Forscher · Opus 5.5“.
2. Klicke darauf. Wähle unter **Wechseln zu** einen anderen: dasselbe Menü wie auf der Startseite, ein Raster am Computer und ein Sheet vom unteren Rand auf dem Smartphone.
3. Die App sagt „Der Agent arbeitet ab deiner nächsten Nachricht als *Name*“.

Ab deiner nächsten Nachricht arbeitet die Sitzung als der neue Agent, und die Unterhaltung geht weiter:

- Das Programm erfährt vom Wechsel mit deiner Nachricht (die Unterhaltung zeigt das nicht).
- **Claude Code und Codex** lesen ihre Anweisungen beim Start.
  - Ist die Sitzung frei, startet ihr Programm vor deiner Nachricht neu, mit den Anweisungen und Limits des neuen Agenten; diese Nachricht dauert etwas länger.
  - Mitten in einem Durchgang oder solange es auf ein Ziel hinarbeitet oder Arbeit im Hintergrund hat, bekommt es die neuen Anweisungen stattdessen mit deiner Nachricht und startet bei einer späteren Nachricht neu, sobald es frei ist.
- **Custom** liest seine Anweisungen vor jedem Durchgang. Andere Agenten (Gemini CLI, OpenCode …) bekommen die Anweisungen des neuen Agenten mit deiner Nachricht.
- Die verbundenen Konten, die der neue Agent einschaltet, sind in der Sitzung anstelle derer des vorherigen eingeschaltet; was du für die Sitzung selbst ein- oder ausgeschaltet hast, bleibt.
- Hat er einen Berechtigungsmodus, wechselt die Sitzung zum passenden Modus und zu seinem Modell, wenn er das eigene Programm der Sitzung vorschlägt.
- Das Programm selbst bleibt dasselbe: Wie du die Unterhaltung in ein anderes verlegst, siehe [In einem anderen Agenten fortfahren](/guide/sessions#continue-in-another-agent).

Eine Sitzung, die ohne Agent gestartet wurde (in VS Code oder einem Terminal oder bevor es Agenten in der App gab), zeigt dort **Kein Agent**: Wähle einen aus, um ihr einen zu geben. Auch das Menü der Sitzung (⋯) → **Sitzungseinstellungen** → **Agent** nennt ihn; ein Klick darauf öffnet die Seite des Agenten.

## Die Sitzungen eines Agenten finden

Eine Sitzung, die als anderer als der übliche Agent gestartet wurde, sagt das in der Seitenleiste: Die zweite Zeile ihres Eintrags beginnt mit dem Symbol und dem Namen des Agenten („Planer · web-agent · 5d“ oder „Forscher · Arbeitet · 2m 10s“, während er arbeitet).

Der übliche ist der eigene Agent des Projekts bei einer Sitzung in einem Projekt, das einen hat (**Neue Sitzungen starten mit**, in den Details des Projekts), und General bei jeder anderen Sitzung. Außerhalb von Hydor gestartete Sitzungen und ein inzwischen gelöschter Agent werden ebenfalls nicht genannt.

Der Filter und die Suche richten sich nach dem Agenten, als der jede Sitzung wirklich gestartet wurde, einschließlich des üblichen. So siehst du nur die Sitzungen eines Agenten:

- Klicke oben in der Seitenleiste auf die Filter-Schaltfläche (**Sitzungen filtern und gruppieren**) und wähle den Agenten unter **Agent**. Sie hat einen Chip für jeden Agenten, als der deine Sitzungen gestartet wurden, den meistgenutzten zuerst, mit der Zahl seiner Sitzungen; **Alle** zeigt wieder jede Sitzung. Der Abschnitt erscheint, sobald eine Sitzung als Agent gestartet wurde.
- Oder öffne die Seite des Agenten und klicke neben **Letzte Sitzungen** auf **Alle 23 in der Seitenleiste anzeigen** (bei acht Sitzungen oder weniger steht dort **In der Seitenleiste anzeigen**). Das öffnet die Startseite, wobei die Seitenleiste nur die Sitzungen dieses Agenten zeigt und andere Filter zurückgesetzt sind; auf dem Smartphone öffnet sich das Menü.
- Oder gib den Namen des Agenten ins Suchfeld ein (Ctrl+K): „Nachhilfelehrer“ findet die Sitzungen, die als Nachhilfelehrer gestartet wurden. General bleibt hiervon ausgenommen, da es die meisten Sitzungen sind. Die Vorschau einer Sitzung dort listet ihren **Agent**.

Solange ein Filter aktiv ist, nennt ein Chip unter **Neue Sitzung** ihn mit seinem Symbol: Klicke auf sein ×, um wieder alle Sitzungen zu zeigen. Der Agentenfilter funktioniert mit den anderen (**Ausführungsumgebung** und **Projekt**), etwa die Sitzungen eines Agenten in einem Projekt. Wird der Agent gelöscht, zeigt die Liste wieder jede Sitzung. Siehe [Die Seitenleiste](/guide/start#the-sidebar).

## Einen Agenten duplizieren oder löschen

Auf der Seite eines Agenten:

- **Duplizieren** (bei jedem Agenten): öffnet das Fenster bei **Einrichten** als neuen Agenten mit allem ausgefüllt und dem Namen „*Name* (Kopie)“. Ändere, was du magst, und klicke auf **Agent erstellen**; seine Seite öffnet sich. So machst du deine eigene Version eines eingebauten Agenten.
- **Löschen** (nur deine eigenen): fragt zuerst „*Name* löschen?“.
  - Sitzungen, die als er gestartet wurden, laufen ohne seine Anweisungen weiter.
  - Seine Zeitpläne werden mit ihm gelöscht, da sie für ihn geschrieben wurden; Agenten, die ihm Arbeit übergeben konnten, listen ihn nicht mehr auf.
  - Projekte, die ihre Sitzungen als er gestartet haben, werden davon befreit: Ihre Sitzungen starten wieder als General (oder der Agent, den du wählst).
  - Sein Verlauf der Ergebnisse geht mit ihm; die Seiten und Tabellen, die er gefüllt hat, bleiben dort, wo sie behalten wurden.

Das Suchfeld (Ctrl+K, ⌘K auf dem Mac) findet Agenten auch nach Name und Beschreibung; wenn du einen auswählst, öffnet sich seine Seite.

## Einen Agenten als Datei teilen

Einer deiner Agenten kann als einzelne Datei reisen, zum Aufbewahren oder zum Weitergeben an eine Kollegin oder einen Kollegen, die oder der ihn auf dem eigenen Hydor installiert.

- **Herunterladen**: Öffne die Seite des Agenten, dann **Mehr** (⋯) → **Als Datei herunterladen**. Auch eingebaute Agenten lassen sich herunterladen, um sie als eigene Agenten zu installieren.
  - Die Datei (`.hydor-agent`) enthält:
    - die Anweisungen, die erlaubten Werkzeuge, die Leistungsstufe, das Programm und das Modell, die bevorzugten Skills, den Berechtigungsmodus, das Budget und weitere Einstellungen;
    - die Agenten, an die er Arbeit übergibt (mit Namen), was er zurückgibt und die Arten von Orten, an die seine Ergebnisse gehen;
    - seine Zeitpläne, die nach der Uhr laufen (als Vorschläge), und seine Beispiele.
  - Nichts von dir ist darin enthalten. Nicht enthalten sind:
    - die Projekte, in denen er arbeitet, und die verbundenen Konten, die er nutzt;
    - die Seite und die Tabelle, in die seine Ergebnisse gingen, die Empfänger seiner per E-Mail verschickten Ergebnisse und das Konto, von dem sie kommen, sowie die Adresse und der Key seines Webhooks;
    - seine Zeitpläne, die durch eine Beobachtung, einen Webhook oder ein Datum starten; sie bleiben hier.
  - Die Datei listet in Worten auf, was weggelassen wurde, damit du es neu einstellen kannst.
- **Installieren**:
  1. Öffne auf der [Agenten-Seite](/agents) **Neu** und wähle **Agent aus Datei installieren** (auf dem Handy tippe auf **Installieren**), dann **Datei auswählen** und wähle eine `.hydor-agent`-Datei aus (oder ziehe sie dorthin).
  2. Bevor etwas gespeichert wird, zeigt eine Karte den Agenten: seinen Namen und seine Zeile, **Enthaltene Funktionen** (seine Anweisungen, die erlaubten Werkzeuge, die Leistungsstufe, was er zurückgibt, seine Beispiele, seine vorgeschlagenen Zeitpläne), **Was du dafür bereitstellen musst** (was weggelassen wurde und die Agenten, an die er Arbeit übergibt und die du nicht hast) und **Anweisungen des Schritts** zum Lesen.
  3. Ein Agent von dir mit demselben Namen bleibt unberührt: Der neue wird daneben als „Name (2)“ installiert.
     - Wähle stattdessen **Meinen Agenten ersetzen**, damit dein Agent zu diesem wird, als neue Version: Der bisherige Stand bleibt in seinen **Versionen**, und deine Beispiele bleiben erhalten, hinter denen aus der Datei.
  4. Mit **Vorgeschlagene Zeitpläne pausiert hinzufügen** werden seine Zeitpläne hinzugefügt, ausgeschaltet, bis du sie einschaltest.
  5. Drücke **Installieren**, und die Seite des Agenten öffnet sich.

Einiges ändert sich beim Installieren, und die Karte sagt, was:

- Ein Agent, der nie vor dem Handeln gefragt hat (**Voller Zugriff**), startet mit **Änderungen akzeptieren**;
- ein Programm, das hier nicht eingerichtet ist, weicht dem Programm, das auf der Startseite gewählt ist;
- eine Datei von einem neueren Hydor bringt mit, was dieses kennt (aktualisiere Hydor für den Rest).

Eine Datei, die keine Agentendatei oder defekt ist, wird mit der Angabe des Fehlers abgelehnt; die Datei einer App wird stattdessen auf der [Apps-Seite](/guide/apps#share-an-app-as-a-file) installiert, und die Agentendateien von Claude Code kommen mit **Importieren** herein (siehe unten).

## Agentendateien von Claude Code importieren

Claude Code kann eigene Agenten als Markdown-Dateien in einem Ordner `.claude/agents` speichern: ein kurzer Kopf mit Name, Beschreibung, Modell und Werkzeugen des Agenten und darunter seine Anweisungen. Die App macht aus diesen Dateien Agenten von dir, sodass jedes Programm hier so arbeiten kann.

![Das Fenster zum Importieren von Agentendateien von Claude Code mit den zwei gefundenen Dateien](images/agents-import.webp)

1. Öffne die [Agenten-Seite](/agents), dann **Neu** und **Claude Code-Agentendateien importieren** (auf dem Handy klicke oben auf **Importieren**).
2. **Claude-Code-Agenten importieren** listet die gefundenen Agentendateien auf: deine in `~/.claude/agents` (markiert mit **Eigene**) und die im Ordner `.claude/agents` des Ordners, der in [Dateien](/files) geöffnet ist (markiert mit **Dieser Ordner**). Um die eigenen Agenten eines Projekts zu sehen, öffne dieses Projekt zuerst in Dateien.
3. Klicke neben einer Datei auf **Importieren**. Ihr Agent ist dann auf der Agenten-Seite und im Agentenmenü der Startseite bereit.
4. Für eine Datei an einem anderen Ort klicke auf **Datei auswählen** („Oder eine Agentendatei von diesem Gerät“) und wähle die `.md`-Datei.

Die Datei muss Markdown (`.md`) sein und höchstens 256 KB groß. Das übernimmt die App daraus:

| In der Agentendatei | Im Agenten |
|---|---|
| `name` (oder der Dateiname, wenn keiner angegeben ist) | **Name**: „code-reviewer“ wird zu „Code reviewer“ |
| `description` | **Eine Zeile dazu**: ihr erster Satz, ohne die Beispiele |
| `model` | **Ausführungsumgebung**: Claude Code mit diesem Modell („inherit“ behält das der Startseite) |
| `tools` | **Erlaubte Werkzeuge**, nach Art; eine Datei ohne Zeile für Werkzeuge darf alles nutzen |
| `permissionMode` | **Berechtigungsmodus**: default → Fragen, acceptEdits → Änderungen akzeptieren, bypassPermissions → Voller Zugriff, plan → Plan |
| `skills` | **Bevorzugte Skills** |
| Der Text unter dem Kopf | **Anweisungen** |

Das Symbol wird nach Name und Beschreibung des Agenten gewählt (ein Teleskop für Recherche, ein Stift für Schreiben, Code für Prüfen und Testen und so weiter). Importierte Agenten arbeiten im Ordner der Startseite, so wie die Agenten von Claude Code in einem Projekt arbeiten.

Eine bereits importierte Datei zeigt in der Liste **Aktualisieren** statt **Importieren**. **Aktualisieren** liest die Datei erneut in denselben Agenten ein: Seine Felder entsprechen wieder der Datei, nur das von dir gewählte Symbol bleibt. Eine Datei von deinem Gerät auszuwählen erzeugt immer einen neuen Agenten.

## Aufgabenordner: Wo eine Aufgabe ohne Ordner arbeitet

Viele Aufgaben gehören in keinen Ordner: eine Reiseplanung, ein Brief, eine Frage. Dafür zeigt der Ordner-Chip auf der Startseite **Neuer Aufgabenordner**, und wenn du **Starten** drückst, legt die App einen frischen Ordner für die Sitzung an, benannt nach dem Tag und ein paar Wörtern deiner Nachricht, etwa `~/Hydor/2026-10-31-plan-trip-lisbon`. Der Agent speichert seine Arbeit dort, und du findest sie in [Dateien](/files) wieder.

So entsteht der Name:

- Das Datum, in deiner Zeitzone.
- Bis zu fünf Wörter deiner Nachricht, ohne Füllwörter (ein, der, bitte, hilf, mir …), Links und einen führenden `/command`, ohne Akzente, höchstens 40 Zeichen. Bleiben keine Wörter übrig, heißt er `task`.
- Ist der Name schon vergeben, wird `-2`, `-3` und so weiter angehängt.

### Einen Aufgabenordner oder einen eigenen Ordner wählen

Öffne den Ordner-Chip auf der Startseite:

- **Neuer Aufgabenordner** („ein frischer in ~/Hydor“) legt für jede Sitzung einen frischen Ordner an.
- Wähle ein Projekt, einen zuletzt verwendeten Ordner oder irgendeinen Ordner, den du mit **Durchsuchen** findest oder durch Eingabe seines Namens oder Pfads, und die Sitzung arbeitet stattdessen dort (siehe [Projekte](/guide/projects) und [Sitzungen](/guide/sessions)).

Solange du nichts wählst, entscheidet der Agent: Die eingebauten außer dem Programmierer und deine eigenen mit „Ein neuer Aufgabenordner“ nutzen einen Aufgabenordner; der Programmierer und Agenten mit „Der Ordner auf der Startseite“ nutzen den angezeigten Ordner, und ein Agent, der in einem Projekt arbeitet, nutzt dieses Projekt.

Die Startseite merkt sich, was du gewählt hast. Wählst du einen anderen Agenten, geht die Entscheidung wieder an ihn zurück, es sei denn, du hast seit dem Öffnen der Seite einen Ordner gewählt oder bist in einem Projekt. Wechselt der Ordner, zeigt das Eingabefeld die für diesen Ort gemerkten Auswahlen mit dem Agenten, den du gewählt hast.

Aufgabenordner überfüllen das Ordnermenü nicht: Die zuletzt verwendeten Ordner, die es auflistet, enthalten sie nicht. Auch per Sprache im freihändigen Modus gestartete Sitzungen bekommen einen Aufgabenordner, es sei denn, die Startseite war zuletzt auf einen Ordner oder ein Projekt eingestellt (siehe [Dokumente, Bilder, Videos und Sprache](/guide/documents-voice)).

### Aufgabenordner verschieben

1. Finde in [Einstellungen → Funktionen → Deine Agenten](/settings?s=assistants&find=Task%20folders) unter **Aufgaben** den Eintrag **Aufgabenordner** (sein (i) sagt, dass eine Sitzung, die ohne Ordner gestartet wird, hier einen neuen bekommt, benannt nach dem Tag und der Aufgabe, und dass der Programmierer stattdessen in dem Ordner arbeitet, den du wählst).
2. Klicke auf den Namen des Ordners. Gib unter **Arbeitsordner** einen Pfad ein (beim Tippen werden Ordner vorgeschlagen, auch zuletzt verwendete) und klicke auf **Diesen Ordner verwenden**. Gib einen vollständigen Pfad an oder einen, der mit `~` für deinen Home-Ordner beginnt.

Neue Aufgabenordner entstehen von da an dort; bereits angelegte Ordner bleiben, wo sie sind. **Zurück zu ~/Hydor** erscheint, sobald du es geändert hast, um zur Voreinstellung zurückzukehren. Die Zeile darunter zeigt, wie neue aussehen. Neue Projekte, die einen eigenen Ordner bekommen, erhalten ihn ebenfalls hier, in einem Ordner **Projekte** darin (siehe [Projekte](/guide/projects)).

## Nach Aufgaben aufräumen

In [Einstellungen → Funktionen → Deine Agenten](/settings?s=assistants&find=Clean%20up%20after%20a%20task) gibt es in der Gruppe **Aufgaben** einen Schalter: **Nach Aufgaben aufräumen** (sein (i) sagt, was der Agent entfernt). Er ist eingeschaltet, solange du ihn nicht ausschaltest, und gilt für jede Sitzung, egal als welcher Agent sie arbeitet.

![Einstellungen → Funktionen → Deine Agenten: der Schalter zum Aufräumen nach einer Aufgabe und der Ordner, in dem neue Aufgabenordner angelegt werden](images/agents-tasks.webp)

Ist er eingeschaltet, besteht der letzte Schritt eines Agenten in einer Aufgabe darin, zu entfernen, was er unterwegs angelegt hat und nicht mehr braucht:

- Hilfs- und Testdateien, temporäre Ordner und Daten, Debug-Ausgaben und Screenshots;
- Git-Branches, Worktrees (zusätzliche Kopien eines Repositorys, jede auf einem eigenen Branch) und Stashes, die er angelegt hat und die zusammengeführt oder aufgegeben sind;
- Prozesse, Server oder Container, die er gestartet hat, es sei denn, du möchtest, dass sie weiterlaufen.

Er behält, was du verlangt hast, und Arbeit, die noch jemand prüfen oder zusammenführen muss (etwa einen Branch mit nicht zusammengeführten Commits), entfernt nie etwas, das er nicht selbst angelegt hat, und fragt dich vorher, wenn etwas groß oder unklar ist (ein großer Download, alles Geteilte). Er benennt jedes Ding, das er entfernt, statt nach Muster zu löschen, und sagt in einer Zeile, was er entfernt und was er übrig gelassen hat. Der mit der App gelieferte Aufräum-Skill enthält die Methode (siehe [Skills](/guide/skills)).

Schaltest du ihn aus, lassen Agenten zurück, was sie angelegt haben. In beiden Fällen folgen Agenten der Änderung ab ihrer nächsten Sitzung (Custom ab der nächsten Nachricht).

## Vier Befehle, die jeder Agent hat

In jeder Sitzung, die die App startet, ob sie mit Claude Code, Codex oder Custom arbeitet, findet der Agent vier kleine Befehle in seiner Shell und erfährt, wofür sie da sind. Du musst nichts tun, um sie zu bekommen: Die App legt sie selbst dorthin, in den Desktop-Apps für Mac, Windows und Linux, in Docker und in einer Kopie, die du aus dem Repository ausführst, und sie brauchen nichts, was auf deinem Computer installiert sein müsste.

- **`waitfor`** wartet in einem Aufruf darauf, dass eine lange Aufgabe fertig wird, wo ein Agent sonst alle paar Sekunden immer wieder nachsehen würde.
  - Die Ausgabelänge umfasst Statuszeilen und Dateinamen. Sehr kleine Grenzen kürzen auch Überschriften; gekürzter Unicode bleibt gültig.
  - Es kann warten, bis ein Programm endet, eine Datei erscheint, eine Zeile in einem Log auftaucht, eine Webadresse antwortet, ein Slurm-Job auf einem Cluster seine Warteschlange verlässt oder ein Befehl gelingt.
  - Es kann bei der ersten Zeile eines Logs stoppen, die sagt, dass der Job abgestürzt ist, das Ende des Logs zeigen, wenn er fertig ist, und nach einer von dir festgelegten Zeit aufgeben. Es kann auch selbst einen Befehl starten und auf ihn warten.
  - Ein Agent führt es als Hintergrundbefehl aus, wenn das Warten mehr als ein paar Minuten dauern kann, sodass die Unterhaltung währenddessen weitergeht.
- **`job`** führt lange Arbeit (einen Build, einen Trainingslauf, einen Index) so aus, dass sie in [Jobs](/guide/jobs) erscheint, mit Fortschritt und verbleibender Zeit.
  - Die Arbeit kann zuerst auf andere Jobs warten und in einer Warteschlange, die einen Job nach dem anderen ausführt, an die Reihe kommen.
  - Für Arbeit, die schon läuft, zeigt `job adopt` sie in Jobs, ohne sie neu zu starten.
  - SLURM-Jobs, die ein Agent mit `sbatch` abschickt, werden [automatisch verfolgt](/guide/jobs#slurm-jobs), und `job slurm` fügt solche hinzu, die unbemerkt abgeschickt wurden.
  - Agenten versehen jeden Job mit einem Tag (`--tag`), das die grobe Art der Arbeit angibt (Experimente, Datensammlung, Builds …), und verwenden dabei bereits genutzte Tags wieder.
- **`edits`** führt mehrere exakte Suchen-und-Ersetzen-Änderungen in beliebig vielen Dateien in einem Aufruf aus.
  - Es wird nichts geschrieben, wenn nicht jede Änderung ihren Text genau einmal findet; eine Änderung, die nicht passt, lässt deine Dateien also unverändert.
  - Es gibt die geänderten Zeilen mit ihren Nummern aus, sodass der Agent die Dateien nicht erneut lesen muss.
- **`sym`** findet, wo etwas definiert ist (eine Funktion, eine Klasse, ein Typ), und gibt es vollständig mit den genauen Zeilennummern aus, in TypeScript-, JavaScript-, Python- und Rust-Dateien.
  - Es kann auch auflisten, wo ein Name verwendet wird, und welche Deklarationen in einer Datei stehen.
  - Es liest den Code, sodass eine Klammer in einem String oder Kommentar es nicht verwirrt, und braucht keinen Index. Für reinen Text und andere Sprachen nutzen Agenten weiterhin grep.

Ein fünfter Befehl ist für Beweise da: **`leancheck`** sagt, ob die Beweise in einer Lean-Datei gelten (sie lässt sich bauen, nichts ist als `sorry` offen, jedes Theorem beruht nur auf den Standardannahmen von Lean, und der Kernprüfer von Lean akzeptiert jeden Schritt), und zeigt, was jedes Theorem aussagt, mit einem kurzen **Pin** dieser Aussage.

Nur dann gelingt er, sodass er die Befehlsprüfung eines Ziels sein kann (`leancheck Proofs/Main.lean`); nennst du ein Theorem mit seinem Pin (`--theorem main_theorem@3fa2c1d9ab12`), schlägt er auch fehl, wenn die Aussage nicht mehr dieselbe ist. Dafür muss Lean eingerichtet sein (siehe [Beweise: mit Lean prüfen](/guide/researchers#proofs-checking-them-with-lean)).

Kurz: Agenten brauchen weniger Aufrufe fürs Warten, fürs Bearbeiten an mehreren Stellen und fürs Lesen von Code. Jeder Befehl erklärt sich mit `--help`, was ein Agent liest, wenn er eine Option braucht. Agenten sind außerdem angewiesen, weniger, aber gehaltvollere Schritte zu machen (unabhängige Abfragen gemeinsam zu senden und bei einem langen Job in Abständen nachzusehen, die zu seiner erwarteten Dauer passen); das gehört dazu, wie die App Agenten anweist, und ist keine Richtlinie, die du bearbeitest.

Einige Grenzen:

- Das Warten auf einen systemd-Dienst funktioniert nur unter Linux.
- Unter Windows braucht das Warten auf ein Programm über seinen Namen PowerShell, und das Warten auf einen Befehl oder einen Slurm-Job braucht [Git for Windows](https://git-scm.com/download/win), das die Befehle der Agenten ohnehin brauchen (sie laufen in der Bash von Git).
- `sym` kennt Definitionen in TypeScript-, JavaScript-, Python- und Rust-Dateien und sagt es, wenn es nicht erkennen kann, wo eine endet.
- Eine Sitzung, die in einem Browser-Tab arbeitet, hat keine Shell und bekommt sie daher nicht.

Die App probiert jeden Befehl beim Start einmal aus, so wie die Shell eines Agenten ihn ausführt, und sagt Agenten nur von denen Bescheid, die funktioniert haben; ein Befehl, der auf deinem Computer nicht laufen kann, wird also nie angeboten. Agenten folgen einer Änderung ab ihrer nächsten Sitzung (Custom ab der nächsten Nachricht).

Um das auszuschalten, starte die App mit der Umgebungsvariable `HYDOR_SHELL_TOOLS=0` (in `~/.config/hydor.env` für die Desktop-Apps und den Dienst oder in `.env` für Docker). Agenten bekommen dann keine zusätzlichen Befehle und erfahren nichts davon. In den Einstellungen gibt es dafür keinen Schalter. Bereits laufende Sitzungen behalten die Befehle, mit denen sie gestartet sind.

## Wo Agenten noch ins Spiel kommen

- **Projekte**: Ein Projekt kann festlegen, als welcher Agent seine Sitzungen starten („Its sessions start as“); wenn du das Projekt auf der Startseite auswählst, wird dieser Agent mit ausgewählt. Auf dem Tab **Agenten** siehst du die Agenten, die darin arbeiten. Siehe [Projekte](/guide/projects).
- **Apps**: Eine App kann einen **Agent** festlegen, und ihre Ausführungen starten als dieser Agent (Ausführungen von einer öffentlichen Seite aus tun das nicht); die Agentenschritte einer App können jeweils einen eigenen festlegen. Siehe [Apps](/guide/apps).
- **Geplante Aufgaben**: Eine Aufgabe läuft als der Agent, den ihre Option **Agent** festlegt; eine Aufgabe, die ein Agent dir aus einer Sitzung heraus einrichtet, läuft so wie diese Sitzung. Siehe [Geplante Aufgaben](/guide/tasks).
- **Freihändige Sprachsteuerung**: Sitzungen, die du per Sprache startest, starten an dem Ort, der zuletzt auf der Startseite ausgewählt wurde, mit dessen Auswahl, und zwar als der dort ausgewählte Agent (sonst als der eigene Agent des Projekts, sonst als Allgemein).

## Einen Agenten fragen

- „Erstelle mir einen Agenten namens Paper-Scout, der jeden Werktag um 8 Uhr neue Paper zu meinen Forschungsthemen findet und die fünf besten auf einer Seite behält, und der dabei mit Schnell denkt.“
- „Erstelle einen Agenten namens Buchhalter, der meine Haushaltsfinanzen in einer Tabelle führt, keine Befehle ausführen darf und höchstens 5 $ im Monat ausgeben darf.“
- „Erstelle einen Agenten, der jede Stunde prüft, ob Python 3.15 erschienen ist, mir Bescheid gibt, wenn es so weit ist, und dann aufhört.“
- „Der Samstagsplan meines Paper-Scout wird nicht mehr gebraucht: Entferne ihn.“ „Lösche meinen Agenten Buchhalter.“
- „Lass meinen Agenten Release-Manager Arbeit an Übersetzer und Testläufer übergeben.“
- „Lass meinen Agenten Übersetzer nur im Projekt Hydor arbeiten.“
- „Lass Schnell für Claude Code Haiku bedeuten und für Custom mein lokales Qwen-Modell.“
- „Schalte Max für schwierige Probleme aus, damit Sitzungen auf Automatisch bei Am besten bleiben.“
- „Importiere meine Claude-Code-Agentendatei ~/.claude/agents/code-reviewer.md als Agenten.“
- „Welche Agenten habe ich, womit denkt jeder von ihnen, und was haben sie diesen Monat ausgegeben?“
- „Lass meinen Paper-Scout eine Liste von Papers zurückgeben, jeweils mit Titel, Link und der Begründung, warum es wichtig ist, als behaltene Seite und als Benachrichtigung.“
- „Lass meinen Buchhalter jeden Freitag in meiner Tabelle Haushaltsbudget eine Zeile mit den Ausgaben dieser Woche und den größten Posten hinzufügen.“
- „Lass meinen Agenten Wochenbericht seinen Bericht jeden Montag per E-Mail an maria@example.com schicken, mit dem Betreff Wochenbericht {date}.“
- „Was hat mein Buchhalter diesen Monat zurückgegeben, und auf wie viel hat sich das summiert?“
- „Welche meiner Agenten laufen morgen früh von selbst, und wann?“
- „Lass meinen Docs-Pfleger eine eigene Unterhaltung behalten, und schicke ihm: Aktualisiere die Anleitung für die neue Agenten-Seite.“
- „Wechsle in meiner Sitzung zur Lissabon-Reise zum Agenten Planer.“
- „Was hat sich diese Woche an meinem Paper-Scout geändert? Hole die Version von vor Montag zurück, wenn seine Beispiele damals besser abgeschnitten haben.“
- „Gib meinem Agenten Wochenbericht zwei Beispiele, eines für eine ruhige Woche und eines für eine arbeitsreiche, mit dem, was ein guter Bericht enthalten muss, und probiere sie aus.“
- „Lade meinen Agenten Buchhalter als Datei herunter und sag mir, was ich auf meinem Laptop neu einstellen muss.“
- „Lege neue Aufgabenordner ab jetzt in ~/Documents/Tasks ab.“
- „Welche Befehle bekommen meine Agenten in ihrer Shell, und wie schalte ich sie aus?“
- „Führe das Trainingsskript aus und warte, bis es fertig ist, und brich früher ab, wenn das Log einen Fehler zeigt.“
- "Warte auf meinen Build und zeige höchstens 450 Zeichen einschließlich Status und Log."
