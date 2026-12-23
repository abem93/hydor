# Apps

Eine App ist eine Aufgabe, die du immer wieder ausführst: Du füllst ein kurzes Formular aus, drückst auf „Ausführen“, und ein Agent erledigt die Arbeit und liefert das Ergebnis, entweder in einer eigens dafür gemachten Ansicht (Seiten zum Durchklicken und Handeln, mit Karten, Diagrammen, Bildern und Videos) oder als Karte und Tabellen.

Dieses Thema behandelt:

- die fertigen Apps und wie du eine ausführst, mit den Keys, die eine App braucht;
- wie du in jeder Sitzung einen Agenten eine App für dich ausführen lässt;
- wie du eigene Apps erstellst (Schritte, eine Ansicht, eigene Dateien, Daten, Memory, ein Bildschirm);
- wie du eine App teilst (ein API-Key, andere Agenten, eine öffentliche Seite, Zeilen einer CSV) und als Datei weitergibst;
- Web-Apps, die eigene Seiten haben.

Die Dienste, mit denen sich Agenten verbinden, stehen neben den Apps: siehe [Verbundene Apps, Keys und Tools](/guide/connections).

![Apps: deine eigenen und die fertigen, die bereits installiert sind](images/apps.webp)

Auch die vollständige Tauri-App für macOS führt deine Web-Apps und Entwicklungsvorschauen auf diesem Mac aus.

## Was eine App ist

Eine App ist ein kleines Werkzeug für eine bestimmte Aufgabe, das dir hilft, Informationen zu sehen und zu finden: Du beantwortest ein paar Fragen, die Schritte der App recherchieren und rechnen, und die Antwort erscheint in einer eigens dafür gemachten Ansicht (Karten, Diagramme, Tabellen, Kärtchen). Apps sind absichtlich klein: Jede beantwortet eine Art von Frage gut, statt ein großes Programm zu sein.

Du kannst eine App auf zwei Arten verwenden:

- Öffne sie auf der Seite „Apps“ und fülle ihr Formular aus.
- Bitte in einer beliebigen Sitzung um das, was sie tut, und der Agent führt sie dort für dich aus.

Eine App enthält alles, was eine Aufgabe braucht, außer den Angaben, die sich jedes Mal ändern:

- **Das Formular**: die Fragen, die vor jedem Lauf beantwortet werden („Wohin?“, „Wie viele Tage?“).
- **Die Aufgabe**: was der Agent tun soll, mit den eingesetzten Antworten.
- **Die Antwort**: die Felder des Ergebnisses (eine Zusammenfassung, eine Liste, eine Tabelle), die der Agent ausfüllt, wenn er fertig ist. Eine App ohne Antwortfelder liefert stattdessen die Antwort des Agenten.
- **Ausführender Agent**: der Agent, sein Modell oder seine Leistungsstufe, sein Modus und die Tools, die er verwenden darf.

Jedes Mal, wenn du das Formular abschickst, startet Hydor einen **Lauf**. Dabei kann die App eine einzelne Aufgabe erledigen oder mehrere Schritte abarbeiten. Manche Läufe warten zwischendurch auf deine Antwort oder Genehmigung. Sobald das Ergebnis vorliegt, kannst du im selben Lauf Änderungen anfordern.

Öffne die Seite „Apps“ über die Kachel **Apps** in der Leiste oder gehe zu [/apps](/apps). Auf dem Smartphone ist die Seitenleiste eine Schublade: Öffne sie zuerst. Du kannst jede App, eigene oder fertige, auch finden, indem du ihren Namen in das Suchfeld eingibst (Ctrl+K, ⌘K auf dem Mac).

## Dich auf der Seite „Apps“ zurechtfinden

Am Computer siehst du in der **Bibliothek** neben der Leiste den aktuellen Bereich und die Anzahl der Apps. Oben öffnet **Neue App** das Menü. Mit **Seitenleiste ausblenden** und **Seitenleiste einblenden** (Ctrl+B) kannst du die Spalte aus- und einblenden.

![Die Seite „Apps“: links die Spalte mit den Orten, rechts das Suchfeld und deine eigenen Apps](images/apps-places.webp)

**Neue App** hat ein Menü:

- **Auswählen, was erstellt werden soll**
- **Einem Agenten beschreiben**
- **Von Grund auf beginnen**
- **Von einer Datei installieren**

Die Orte in der Spalte:

- **Alle Apps**: die ganze Seite, wie unten beschrieben.
- **Favoriten** zeigt deine angehefteten Apps, **Zuletzt verwendet** die zuletzt ausgeführten und **Deine eigenen Apps** die von dir erstellten oder hinzugefügten. Alle drei Bereiche bleiben auch dann sichtbar, wenn sie leer sind.
- Unter **Kategorien** siehst du die Anzahl der Apps pro Kategorie. Wähle etwa **Forschung** oder **Planung**, um deine eigenen und die fertigen Apps dieser Kategorie zu sehen.
- **Web-Apps**: die Web-Apps, die du erstellt oder hinzugefügt hast ([Eine Web-App in einfachen Worten](#a-web-app-in-plain-words)).
- **Verbundene Apps**, nach einer Trennlinie: die Dienste, die jeder Agent verwenden kann, einmal verbunden, mit den Keys, die sie nutzen ([Verbundene Apps öffnen](/guide/connections#open-connected-apps)). Ihre Zeile zählt sie.

Der Ort steht in der Adresse, deshalb öffnet ihn ein Link:

- `/apps`, `/apps?place=pinned`, `/apps?place=recent`, `/apps?place=own`
- `/apps?kind=Research`
- `/apps?place=web`
- `/apps/connected`

Auf dem Smartphone oder in einem schmalen Fenster findest du dieselben Bereiche im Menü unter **Apps**, auch **Web-Apps** und **Verbundene Apps**. **Neue App** bleibt oben.

**Alle Apps**, von oben nach unten (die anderen Orte zeigen nur ihren Teil, unter derselben Zeile):

- Durchsuche den aktuellen Bereich nach Aufgabe, Name, Kategorie, Frage, Ergebnisfeld oder Seitentitel. Wenn du den Bereich wechselst, wird das Suchfeld geleert. Unter **Alle Apps** durchsuchst du die gesamte Bibliothek.
  - Jedes Wort, das du eingibst, muss irgendwo passen, und ein Plural findet seinen Singular: „Rezepte“ findet eine Rezept-App.
  - Es sucht unter deinen Apps, den fertigen, denen, die du deinstalliert hast, und den Bausteinen, die beste Übereinstimmung zuerst.
  - Enter öffnet die erste; Esc leert das Feld.
- **Favoriten** steht ganz oben. Mit **Benutzen** öffnest du das Formular oder die Seite einer App. Über die Stecknadel rechts oben auf der Kachel fügst du sie den Favoriten hinzu oder entfernst sie wieder.
  - **Oben anheften** in der **Mehr**-Schaltfläche (⋯) der Karte einer App oder im Menü **Mehr** ihrer eigenen Seite legt sie hier ab, und **Lösen** dort nimmt sie wieder heraus.
  - Ziehe eine Kachel, um sie zu verschieben (auf dem Smartphone halte sie zuerst gedrückt), oder verwende das **Mehr** (⋯) der Kachel: **Lösen**, **Nach links verschieben** und **Nach rechts verschieben**.
  - Bis zu 12 Apps; die App merkt sie sich, sodass jedes Gerät dieselben zeigt.
- **Zuletzt verwendet**: die Apps, die du zuletzt ausgeführt hast, jede einmal, die neueste zuerst (bis zu 8).
  - Es zählt Läufe aus ihrem Formular, von ihrer eigenen Seite oder ihrem Bildschirm oder von einem Agenten in einem Chat für dich ausgeführte.
  - Jede Karte sagt, was zuletzt angefragt wurde, wie dieser Lauf steht und wann.
  - Ihre Schaltflächen: **Ergebnis öffnen** (eine App mit eigener Ansicht öffnet sich auf ihrer Seite), **Antworten**, solange sie auf dich wartet, **Verfolgen**, solange sie arbeitet, oder **Lauf öffnen**, wenn sie fehlgeschlagen ist oder angehalten wurde; und **Erneut ausführen**, was ihr Formular mit denselben Antworten ausgefüllt öffnet.
  - **Neueste Läufe** neben dem Titel klappt deine letzten Läufe (bis zu sechs) als Liste auf. Bevor du eine App verwendet hast, sind sie der Teil unter diesem Namen.
  - Läufe aus Zeilen einer CSV und von öffentlichen Seiten bleiben aus dieser Liste heraus, unter ihrer eigenen App. Ebenso die einer App, die auf ihrer eigenen Seite öffnet (Explore), die dort ihren letzten Lauf zeigt.
- **Beginne mit** bietet dir vor dem ersten Lauf bis zu vier installierte Apps an, etwa **Wetterausblick** und **Reiseplaner**. Angeheftete Apps bleiben unter **Favoriten**. **Mehr erfahren** öffnet [Was eine App ist](#what-an-app-is).
- Unter **Deine eigenen Apps** siehst du, was du selbst erstellt oder aus einer Datei installiert hast. Hier kannst du auch [auswählen, was du erstellen möchtest](#choose-what-to-make). Ab vier eigenen Apps kannst du sie über die Schaltfläche neben dem Titel sortieren. Zur Wahl stehen **Am häufigsten verwendet**, **A bis Z** und **Neueste**. Dieses Gerät merkt sich deine Wahl.
- Die fertigen Apps sind nach Aufgaben gruppiert, zum Beispiel **Reise oder Tagesausflug planen**. Mit den Kategorien in der Bibliothek kannst du die Liste eingrenzen. Jede Karte zeigt eine Vorschau der Seiten, die du im Ergebnis öffnen kannst.

Jede Karte, auch deine eigene, hat dieselbe Größe. Sie zeigt:

- ihr Symbol, ihren Namen und was sie tut;
- kleine Markierungen (zeige darauf, um ihre Worte zu sehen): ihre Antwort öffnet sich in einer eigenen Ansicht mit Karten, Diagrammen und Tabellen; sie funktioniert in Chats, sodass du in jeder Sitzung um das bitten kannst, was sie tut, und der Agent sie dort ausführt; sie braucht einen Key, den die App noch nicht hat; **Öffentlich**, wenn ihre öffentliche Seite offen ist;
- **Nicht installiert** oder **Baustein**, wo das zutrifft, und wann sie zuletzt lief.

Unter **Mehr** (⋯) rechts unten findest du die Formularfragen sowie **Öffnen**, **Oben anheften** oder **Lösen** und **Als Datei herunterladen**. Findest du unter **Alle Apps** nichts, startet **Einem Agenten beschreiben** den App-Builder mit deinem Suchtext.

Darunter:

- **Fertige Apps zum Installieren**: sie erscheinen, sobald du eine fertige App deinstallierst. Jede Karte zeigt ihre Art, was sie tut und was du davon bekommst (die Seiten ihrer Ansicht, wie beim Reiseplaner **Deine Reise**, **Tag für Tag**, **Im Voraus buchen** und **Budget**), und **Installieren** (siehe [Eine fertige App installieren oder deinstallieren](#install-or-uninstall-a-ready-made-app)).
- **Bausteine** (eingeklappt, mit der Anzahl): kleine Apps, die als Schritte deiner eigenen gedacht sind (eine Seite zusammenfassen, übersetzen, aus dem Web antworten, in Arten einsortieren, die Fakten herausziehen), mit den Bausteinen, die du selbst erstellt hast; **Schritt hinzufügen** bietet sie in den Schritten jeder App an.

Der Zustand eines Laufs erscheint als Abzeichen: **Warten** (in der Warteschlange), **Wird gestartet**, **Arbeitet**, **Braucht dich** (er wartet auf eine Genehmigung oder eine Antwort), **Fertig**, **Fehlgeschlagen** oder **Angehalten**.

Ziehe die Datei einer App (`.hydor-app` oder `.json`) an eine beliebige Stelle der Seite, um sie zu installieren: Zuerst öffnet sich die Karte, die sagt, was sie ist (siehe [Eine App als Datei teilen](#share-an-app-as-a-file)).

Auf dem Smartphone ist die Seite eine einzige Spalte, ohne die Orte (ihre zwei Tabs und die Chips der Arten stehen dafür). Die angehefteten und die kürzlich verwendeten Apps sind Zeilen, die seitwärts scrollen, ebenso wie die Chips der Arten, und die Karten beschränken sich auf ihren Namen und das, was sie tun.

## Eine fertige App verwenden

Diese Apps sind bei Hydor bereits installiert: Sie gehören von Anfang an zu **Deine Apps**, und Agenten können sie in deinen Sitzungen für dich ausführen (siehe [Einen Agenten eine App für dich ausführen lassen](#have-an-agent-run-an-app-for-you)).

- Jede arbeitet in Schritten: Auf ihrer Seite zeigt **Wie es funktioniert** die Schritte, und **Als Ablaufgraph** (oder **Eigene Kopie erstellen**) öffnet sie im Builder.
- Jede liefert ihre Antwort in einer eigenen Ansicht, mit Seiten für ihre Teile und Schaltflächen, die etwas tun (siehe [Ihre Ansicht](#its-view)).
- Ihre Agentenschritte laufen mit dem ersten der hier angemeldeten Agenten aus Claude Code, Codex und Custom, sofern du nicht [einen anderen wählst](#pick-the-agent-model-effort-and-mode). Ihre schnellen Schritte fragen das Hilfsmodell (Einstellungen → Modelle).
- Apps mit einer Frage wie „Lass mich …“ warten nur dann zwischendurch auf dich, wenn du das Kästchen anhakst und jemand da ist, der antworten kann: beim Ausführen über das Formular oder durch einen Agenten in einer deiner Sitzungen.

**Die Recherche- und Arbeits-Apps**

- **Bericht der tiefgehenden Recherche**: ein Bericht mit Quellen zu jeder beliebigen Frage, mit Websuche, gegenseitig geprüften Fakten und einem Beleg für jede Aussage.
  - Du gibst das Thema, den Schwerpunkt, die Tiefe und die Zielgruppe an. **Tiefe**, **Geschrieben für** und **Fragen zuerst prüfen** übernehmen deine letzte Antwort.
  - Die App plant die Fragen, sucht zu ihnen jeweils drei gleichzeitig, bewertet die Quellen, liest die besten Seiten nebeneinander, sucht erneut, wo zu einer Frage Quellen fehlen, und schreibt den Bericht mit nummerierten Quellenangaben. Mit **Fragen zuerst prüfen** wartet sie, bis du die Fragen behalten oder geändert hast.
  - Ihre Ansicht hat **Zusammenfassung** (die Frage, wie sicher sich die App ist, und die wichtigsten Ergebnisse, jeweils mit **Vertiefen**, was dazu einen eigenen Bericht startet), **Vollständiger Bericht** (mit **Bericht kopieren**) und **Quellen**, die du nach Herausgeber anzeigen kannst.
  - Der Bericht ist in deiner Sprache geschrieben, ebenso seine Überschriften und die Quellenliste. Sie sucht in der Sprache, in der sich die besten Quellen finden, und zählt Regierungen, Universitäten, öffentlich-rechtliche Sender und Nachrichtenagenturen anderer Länder als etablierte Quellen, nicht nur englischsprachige.
- **Reiseplaner**: ein Tag-für-Tag-Plan, der mit deinen Terminen abgeglichen ist (Öffnungszeiten, Veranstaltungen, Fahrzeiten), mit einem Budget und dem, was du im Voraus buchen solltest.
  - Die App ermittelt zuerst die Termine und sucht dann gleichzeitig nach Veranstaltungen und Feiertagen, dem Wetter (der Vorhersage, wenn die Reise in zehn Tagen oder früher beginnt), Sehenswürdigkeiten und Unterkünften sowie der Fortbewegung vor Ort.
  - Danach plant sie die Tage und addiert das Budget. Mit **Vor der Planung selbst auswählen** fragt sie dich, wo du übernachten möchtest und was unbedingt dabei sein soll.
  - Was sie zu Wetter, Veranstaltungen und Fortbewegung findet, kommt unverändert in die Antwort. Die Gegend jedes Tages wird für die Karte nachgeschlagen (Open-Meteo, dann OpenStreetMap), statt sie zu raten, sodass eine Rundreise ihre Stationen behält.
  - Ein Budget in einer anderen Währung als der der Reise wird zum Kurs von Frankfurter umgerechnet, und das Budget nennt, für welchen Tag der Kurs gilt.
  - Sie schreibt in deiner Sprache: Wochentage, Zahlen und die Gesamtsumme des Budgets werden so geschrieben, wie deine Sprache es tut, die Temperaturen sind in deinen Einheiten, und ein Budget in einer anderen Währung wird in die unter [Über dich](/settings?s=apps&find=About%20you) umgerechnet.
  - **Wer reist mit?**, **Was dir Spaß macht**, **Tempo** und **Vor der Planung selbst auswählen** übernehmen deine letzte Antwort.
  - Ihre Ansicht hat diese Seiten:
    - **Deine Reise**: die Reise in Zahlen, der Plan, die Tage auf einen Blick und Tipps. **Entspannt**, **Ausgewogen** oder **Verpackt** und **+ Noch ein Tag** planen sie entsprechend neu.
    - **Tag für Tag**: eine Zeitleiste, in der du jeden Morgen, Nachmittag und Abend abhaken kannst, jeder Tag mit einem Bild seiner wichtigsten Sehenswürdigkeit als Überschrift und mit einer Karte der Gegend des Tages.
    - Eine Seite für jeden Tag: sein Bild, mit **Tagesplan kopieren** und **Forschung** zu seiner Gegend.
    - **Karte**: die Gegend jedes Tages auf einer Karte, nummeriert und der Reihe nach verbunden.
    - **Im Voraus buchen**: eine Liste zum Abhaken, während du buchst.
    - **Gut zu wissen**: das Wetter für deine Termine und was du einpacken solltest, was los ist mit den Terminen, Feiertage und Schließungen, Anreise und Fortbewegung.
    - **Budget**: ein Diagramm und jede einzelne Schätzung.
- **Produkte vergleichen**: aktuelle Preise, unabhängige Tests und bekannte Probleme, gewichtet nach dem, was dir wichtig ist, mit einer klaren Empfehlung.
  - Wenn du einen Bedarf beschreibst, statt Produkte zu nennen, findet die App zuerst die Optionen (**Selbst auswählen, was verglichen wird**). Dann untersucht sie jede davon, jeweils drei gleichzeitig, bewertet sie und ordnet sie nach dem, was dir wichtig ist.
  - Ihre Ansicht hat **Empfehlung** (das Produkt mit Bild, Preis und Begründung sowie die anderen, die sie abgewogen hat), **Seite an Seite** (die Punktzahl jedes Produkts von 100 in einem Diagramm, dann jedes mit Bild, Stärken und Schwächen, die Empfehlung markiert), eine Seite für jedes Produkt (mit **Belastbarkeit recherchieren**) und **Darauf solltest du achten**.
  - Ihre Antwort nennt für Programme auch die **Empfehlung**, so wie der Vergleich sie aufführt.
  - **Wo du einkaufst** übernimmt dein Land aus [Über dich](/settings?s=apps&find=About%20you), und Preise kommen zuerst aus Shops dieses Landes.
  - Sie unterscheidet die Shops und die unabhängigen Tester vieler Länder (Griechenland, Japan, Spanien, Italien, Niederlande, Polen, Brasilien, Deutschland, Frankreich und mehr), sodass ein lokaler Shop nie für einen Test gehalten wird. Sie schreibt in deiner Sprache, bis hin zur Tabelle der Punktzahlen.
- **Fragen und Antworten zum Dokument**: Antworten aus einem Dokument, das du anhängst, jeweils mit der genauen Textstelle und ihrem Fundort.
  - Sie liest das Dokument, findet die Textstellen zu jeder Frage, beantwortet jeweils drei gleichzeitig mit einer Zusammenfassung daneben und lässt einen Agenten alles lesen, wenn eine Frage noch offen ist.
  - Ihre Ansicht hat **Antworten** (jede mit ihrer Textstelle und deren Fundort; **Frage suchen** grenzt sie ein, und **Mehr zu diesem Dokument fragen** führt die App mit neuen Fragen und derselben Datei erneut aus) und **Das Dokument**.
  - Sie findet Textstellen in einem Dokument in jeder Schrift, auch Japanisch und Chinesisch, und antwortet in der Sprache deiner Frage; ein Zitat bleibt so, wie das Dokument es schreibt.
- **Aus Besprechungsnotizen werden Aufgaben**: Entscheidungen, Aufgaben mit Zuständigen und Terminen, offene Fragen und eine E-Mail zur Nachbereitung, aus rohen Notizen oder einem Transkript.
  - Sie teilt die Notizen auf, zieht heraus, was entschieden wurde, berechnet die Fälligkeitstermine ab heute und fragt dich, wer die Aufgaben übernimmt, die niemand übernommen hat (**Frag mich, wer die noch nicht zugewiesenen Aufgaben übernimmt**). **Wer war da?** und diese Frage übernehmen den letzten Stand.
  - Ihre Ansicht hat **Übersicht** (wer da war, die Besprechung in Zahlen, die Zusammenfassung und was entschieden wurde), **Aktionen** (hake jede ab, wenn sie erledigt ist, oder zeige die einer Person), **E-Mail zur Nachbereitung** (mit **E-Mail kopieren**) und **Noch offen**.
  - Sie schreibt die Zusammenfassung, die Aufgaben und die E-Mail zur Nachbereitung in der Sprache der Notizen und liest jedes Fälligkeitsdatum darin in jeder Sprache (das Modell berechnet es vom Tag der Besprechung aus, und das Programm liest für den Rest englische Wörter).
- **Anschreiben**: ein Brief für eine bestimmte Stelle, gestützt auf echte Belege aus deinem Werdegang, mit ehrlich benannten Lücken.
  - Sie liest die Stellenanzeige, ermittelt, was die Stelle verlangt, recherchiert das Unternehmen, während sie deine Belege zuordnet, schreibt den Brief und prüft und überarbeitet ihn bis zu zweimal.
  - Ihre Ansicht hat **Der Brief** (auf einer eigenen Seite, mit **Brief kopieren**; **Warm**, **Zuversichtlich** oder **Formell** und **Kurz** oder **Standard** schreiben ihn entsprechend neu), **Warum du passt** (jede Anforderung neben deinem Beleg) und **Lücken, auf die man sich vorbereiten muss**, zum Abhaken.
  - **Dein Werdegang**, **Ton** und **Länge** übernehmen deine letzte Antwort, sodass du deinen Lebenslauf nur einmal einfügst.
  - Der Brief ist in der Sprache der Stellenanzeige geschrieben, weil das Unternehmen ihn liest; wie du passt und die Lücken stehen in deiner. Bei einem Brief auf Japanisch, Chinesisch oder Thai werden die Wörter richtig gezählt, und das Unternehmen darf in beiden Formen seines Namens genannt sein.
- **Unterrichtsplan**: eine zeitlich geplante Unterrichtsstunde, rückwärts von den Lernzielen geplant, mit Aktivitäten, Verständnisfragen, Unterstützung und Vertiefung.
  - Sie prüft die Fakten, die vermittelt werden, und verteilt die Minuten so, dass sie sich zur Gesamtzeit addieren.
  - Ihre Ansicht hat **Übersicht** (die Lernziele und die Materialien, die du abhaken kannst, sobald du sie bereit hast), **Zeitleiste** (die Stunde als ein Streifen, jede Aktivität so breit wie ihre Minuten, dann jede Aktivität einzeln), **Hilfestellungen und Verständnisfragen** und **Ganzer Plan** (mit **Plan kopieren**).
  - **Unterrichtet in** legt die Sprache der Stunde, ihrer Handouts und der Überschriften des Plans fest (leer gelassen ist es deine eigene Sprache). **Lernende**, **Länge in Minuten**, **Einstellung**, **Was dir zur Verfügung steht** und **Unterrichtet in** übernehmen deine letzte Antwort.
- **Podcast-Studio**: ein 2 bis 15 Minuten langes Podcast-Gespräch zwischen zwei Personen über die Quellen eines Projekts. Du kannst es in Hydor anhören oder als MP3 herunterladen.
  - Mit dem enthaltenen Plugin **Podcast Studio** extrahiert Hydor Text aus `.txt`-, `.md`- und `.html`-Dateien sowie PDF-, Office- und OpenDocument-Dateien im Ordner `podcast/` des ausgewählten Projekts. Vor **Ausführen** schätzt das Formular den lesbaren Text ohne KI-Aufruf. Passen Quellen und Anweisungen zusammen, erhält der Autor den vollständigen Text. Andernfalls liest Hydors Hilfsmodell lange Inhalte in Teilen und verdichtet sie pro Datei zu themenbezogenen Notizen. Das kann mehr Zeit und Modellnutzung kosten. Es gibt keine feste Gesamtzeichengrenze. Sicherheitsgrenzen für Dateizahl und Bytes bleiben bestehen. Nur Dateien, die nicht gelesen oder verdichtet werden können, werden mit Grund außerhalb des Audios übersprungen. Hydor verwendet die übrigen Dateien. Ist keine Datei lesbar, wird abgebrochen. Für indiziertes Wissen werden weiterhin ausgewählte Auszüge verwendet. Gemeinsame und Mitgliederprojekte sind ausgeschlossen.
  - Du wählst die **Länge** (2, 3, 5, 10 oder 15 Minuten), **Für wen es ist** (von Kindern zwischen 6 und 9 Jahren bis zu Forschenden) und die **Lebendigkeit (0 bis 10)** (0 ruhig und sachlich, 3 freundlich und natürlich, 6 lebhaft mit freundlichem Widerspruch, 10 sehr lebhaft). Du legst **Name** und **Stimme** für beide Personen fest und entscheidest, ob du **Audio auch erzeugen** möchtest. Zur Wahl stehen 30 Stimmen von Gemini TTS mit Geschlechtsangabe. Lässt du den Namen leer, wird zufällig ein zur Stimme passender Name gewählt.
  - Vor der Audiogenerierung prüfst du das vollständige Skript. Mit deiner Bestätigung oder bei eingeschaltetem **Skript automatisch annehmen** werden der genaue Wortlaut, die Stimmen und die Sprechhinweise über OpenRouter an Gemini TTS gesendet. Dafür können Kosten anfallen. Quelldokumente werden nie an TTS gesendet.
  - Bei längeren Folgen erzeugt die App das Audio in Abschnitten von etwa 25 Gesprächsbeiträgen und fügt sie zu einer MP3-Datei zusammen. Die beiden Stimmen bleiben gleich.
  - Die Ansicht bietet **Anhören** (das Audio), **Gesprächsskript** (jeder Gesprächsbeitrag mit Person, Sprechweise und Quelle sowie **Skript kopieren**) und **Verwendete Quellen**.
- **Wöchentliche Nachrichtenübersicht**: die vergangene Woche zu den Themen, die du verfolgst, aus Originalberichterstattung, mit zusammengeführten Dubletten und dem Grund, warum jede Geschichte wichtig ist.
  - Sie durchsucht die Woche jedes Themas, jeweils drei gleichzeitig, führt gleiche Geschichten zusammen, liest die besten und wählt aus, welche bleiben, mit Platz für mindestens eine Geschichte zu jedem Thema, das eine hat (höchstens zwölf). Ein Thema zeigt „Keine echten Neuigkeiten diese Woche“ nur, wenn es wirklich keine gab.
  - Ihre Ansicht hat **Geschichten** (jede mit dem Bild von ihrer eigenen Seite; zeige die eines Themas, markiere jede als gelesen oder starte **Forschung** zu einer) und **Die Zusammenfassung** (mit **Zusammenfassung kopieren**).
  - Sie schreibt in deiner Sprache und sucht, wenn diese nicht Englisch ist, die Nachrichten in ihr und auf Englisch.
  - **Region oder Sprache** übernimmt dein Land aus [Über dich](/settings?s=apps&find=About%20you); **Themen**, **Weglassen** und **Länge** übernehmen deine letzte Antwort. Seiten anderer Länder werden nicht für Aggregatoren oder für nicht originale Quellen gehalten, nur weil eine Liste englischsprachiger Seiten sie nicht enthält.
- **Vertrag erklären**: was eine Vereinbarung sagt, in einfachen Worten: Schlüsselbegriffe, Termine, was ungewöhnlich ist und was du vor der Unterschrift fragen solltest. Hänge die Datei an oder füge den Text ein.
  - Sie teilt den Vertrag in seine Klauseln auf, liest die Teile nebeneinander und lässt einen Agenten alles Ernste noch einmal ansehen. **Deine Seite** übernimmt deine letzte Antwort.
  - Ihre Ansicht hat **Kurz gesagt** (was er sagt, die Warnsignale in Zahlen und die Fragen, die du stellen solltest, mit **Fragen kopieren**), **Warnsignale** (nach Schwere, um eine Art anzuzeigen), **Schlüsselbegriffe** und **Termine**.
  - Sie erklärt in deiner Sprache, in welcher Sprache der Vertrag auch geschrieben ist, und zitiert seine genauen Worte.
  - Sie erkennt Klauseln, die als „Article 5“, „Artikel 5“, „Artículo 5“, „Άρθρο 5“, „§ 5“ oder „第5条“ geschrieben sind, ebenso wie nummerierte. Wenn der Vertrag zu lang war, um ihn ganz zu lesen, steht auf der ersten Seite ihrer Ansicht, wie viel gelesen wurde.
- **Kleine Web-App erstellen**: eine funktionierende App aus einer Beschreibung, in reinem HTML, CSS und JavaScript, die sich aus einer Datei öffnen lässt und getestet wird, bevor du sie bekommst.
  - Sie plant die App (**Plan vor der Umsetzung prüfen**), baut sie, testet sie und korrigiert sie, bis die Tests bestanden sind, höchstens zweimal. **Für wen es ist**, **Gestaltung und Bedienung** und die Frage zum Plan übernehmen deine letzte Antwort.
  - Ihre Ansicht hat **Umgesetzte Funktionen** (wie du sie öffnest, ihre Dateien und **Mit einer Änderung erneut erstellen**) und **Nächste Schritte**, zum Abhaken. Die Texte der App selbst sind in deiner Sprache.

**Die Apps für den Alltag**

Diese sind kleiner und schneller. Sie holen echte Daten von kostenlosen Diensten, wo es welche gibt (Open-Meteo für das Wetter, TheSportsDB, TheMealDB für Rezepte, TVmaze, CheapShark, Open Library, Wikipedia, Wikidata, OpenStreetMap), ein Programm berechnet, was exakt herauskommen muss, und ein schnelles Modell liest, wählt aus und sagt es in einfachen Worten. Keine braucht einen Key.

Sie kennen dich und lesen und schreiben in deiner Sprache. Eine Frage zu etwas, das [Über dich](#what-apps-know-about-you) speichert, übernimmt es als Vorgabe:

| Eine Frage zu | Übernimmt aus „Über dich“ in |
| --- | --- |
| Deinen Einheiten (**Metrik** oder **Imperial**) | **Wetterausblick**, **Beste Reisezeit** |
| Wo du wohnst | dem Ort in **Wetterausblick** und **Was ist los**; **Wo du einkaufst** in **Geschenkideen** |
| Deiner Währung | **Sparplan** |
| Was du isst | **Kochen mit deinen Vorräten**, **Speiseplan und Einkaufsliste** |
| Den Personen im Haushalt | dem Speiseplan |
| Deinen Streamingdiensten und deinem Land | **Was du ansehen möchtest** |
| Den Teams, denen du folgst | **Team-Tracker** und **Spielvorschau** (bei mehreren wird das erste nachgeschlagen, und du kannst ein anderes nennen) |

Was du nicht ansehen musst, wird unter dem Formular zu einer Zeile mit **Ändern** zusammengeklappt; der Ort bleibt ausgefüllt im Formular.

Was „Über dich“ nicht als Feld hat, übernimmt deine letzte Antwort:

- wie weit im Voraus für das Wetter, die Kochzeit, die Vorlieben und Abneigungen beim Speiseplan;
- Film oder Serie, die Plattform, das Budget und die Vorlieben im **Spielefinder**;
- der Schwierigkeitsgrad und die Zahl der Fragen im Quiz, Belletristik oder Länge im **Buchfinder**;
- was dir bei **Was ist los** gefällt, das Interesse beim Sparplan, wie viel von einer Zeitleiste und wie weit um einen Ort herum.

Sie schreiben in der Sprache, die du verwendest:

- der Himmel in Worten, die Tage und Monate, Jahre vor unserer Zeitrechnung;
- Geld: **Sparplan** schreibt es so, wie deine Sprache es tut, „€20,000“ oder „20.000 €“;
- Wikipedia wird zuerst in deiner Sprache gefragt und auf Englisch, wenn es dort keine Seite gibt.

**Kochen mit deinen Vorräten** versteht eine Kühlschrankliste auf Griechisch, Japanisch oder in jeder anderen Sprache und zeigt in deinen eigenen Worten, was jedes Rezept davon verwendet.

- **Wetterausblick**: die kommenden Tage an jedem Ort: Höchst- und Tiefstwerte und die Regenwahrscheinlichkeit in Diagrammen, die nächsten 48 Stunden, die besten Tage für das, was du vorhast, was du anziehen solltest und worauf du achten musst.
  - Gib einen Ort an (eine Stadt oder eine mit ihrer Region, wie „Paris, Texas“).
  - Ihre Ansicht hat **Prognose** (das Wetter jetzt, jeden Tag als Kachel, die ihre Stunden öffnet, und die Diagramme; **In °F** oder **In °C** und **14 Tage vorausblicken** führen sie entsprechend neu aus), **Nächste 48 Stunden** und **Passende Kleidung** (mit **Kopiere die Prognose**, **Die besten Monate zum Verreisen** und einer Karte des Ortes).
- **Beste Reisezeit**: das Wetter Monat für Monat an jedem Ort, gemittelt über die letzten fünf Jahre: Temperaturen, Regentage und Sonnenstunden in Diagrammen, jeder Monat bewertet nach dem, was du dort vorhast (Städtetour, Strand, Wandern, Schnee, der Hitze entfliehen).
  - Ihre Ansicht hat **Monat für Monat** (ein Foto des Ortes über die ganze Breite, die besten Monate, die zwölf Monate eingefärbt danach, wie gut jeder passt, die Diagramme; **Am besten für** wählt eine andere Art von Reise), **Beste Reisezeit** (die besten Monate und warum, die Monate, die du meiden solltest, Tipps) und **Die Zahlen**.
- **Team-Tracker**: die nächsten Spiele eines beliebigen Teams, die letzten Ergebnisse und die Form, die Tabellenposition und die Nachrichten der Woche.
  - Ihre Ansicht hat **Das Team** (sein Wappen, seine Form als farbige Buchstaben, das nächste Spiel mit **Vorschau anzeigen**), **Ergebnisse** (erzielte und kassierte Tore in einem Diagramm), **Spielplan** (jedes Spiel mit **Vorschau**, was eine Spielvorschau startet) und **Nachrichten**.
- **Spielvorschau**: zwei Teams vor ihrem Aufeinandertreffen: ihre Form, ihre letzten Begegnungen, Teamnachrichten und was die Experten erwarten, mit den Chancen für jedes Ergebnis.
  - Ihre Ansicht hat **Vorschau** (beide Wappen, das wahrscheinliche Ergebnis, die Chancen als ein Balken), **Form und Treffen** (wer ihre letzten Begegnungen gewonnen hat, in einem Diagramm) und **Teamnachrichten** (mit **Vorschau kopieren** und dem Team **Folgen**).
- **Kochen mit deinen Vorräten**: Rezepte für das, was in deinem Kühlschrank ist: was jedes davon von deinen Zutaten verwendet und was du noch bräuchtest, mit Fotos, zeitlich aufgeteilten Schritten und einem Video, wenn es eins gibt.
  - Nenne deine Ernährungsweise und wie viel Zeit du hast; Salz, Öl und Gewürze gelten als vorhanden, sofern du nichts anderes sagst (und **Pescatarianer** gehört zu den Ernährungsweisen).
  - Ihre Ansicht hat **Rezepte** (**Etwas Schnelleres** führt sie erneut aus), eine Seite für jedes Rezept (seine Schritte als ein Streifen von Minuten, die du beim Kochen abhakst, seine Zutaten markiert, wenn du sie hast, **Schritte kopieren**) und **Was kaufen?**.
- **Speiseplan und Einkaufsliste**: Abendessen für eine Woche (bis zu zwei), ausgewählt für deinen Haushalt, deine Ernährungsweise und deine Vorlieben, jedes mit Rezept und Foto, und eine Einkaufsliste für alle zusammen.
  - Die Liste addiert die Mengen und rechnet sie auf die Personen um (die Rezepte sind für vier, und die Liste sagt das), nach Gang im Laden sortiert.
  - Was du nicht möchtest („keine Pilze“), wird auch in deiner Sprache verstanden. Ein Abendessen, das nicht zur Ernährungsweise passt, wird gegen eines aus der Auswahl getauscht, das passt; nur eines, für das nichts als Ersatz taugte, wird unter der Woche genannt.
  - Ihre Ansicht hat **Die Woche** (**Weitere Woche planen**), eine Seite für jedes Abendessen (seine Zutaten, die Zubereitung und das Video), **Einkaufsliste** (zeige einen Gang, hake beim Einkaufen Dinge ab, **Liste kopieren**) und **Tipps**.
- **Geschenkideen**: durchdachte Geschenke für jemanden innerhalb deines Budgets, Dinge und Erlebnisse, jedes mit der Begründung, warum es passt, seinem üblichen Preis und eines zum sofortigen Kaufen, mit Preis und Shop.
  - Ihre Ansicht hat **Ideen** (jede mit einem Bild des Geschenks zum Kaufen, nach Art; **☆ Speichern** die, die dir gefallen, **Ähnliche Inhalte** führt sie erneut aus) und **Nach Preis** (die Preisspannen in einem Diagramm).
- **Was du ansehen möchtest**: Filme und Serien, ausgewählt für deine Stimmung heute Abend, mit dem Ort, wo jede in deinem Land gestreamt wird (zuerst auf deinen Diensten), ihrer Länge, ihrem Trailer und warum sie passt.
  - Ihre Ansicht hat **Heute Abend** (die Auswahl für heute Abend, dann die anderen; ein ▶ auf einem Bild bedeutet, dass es einen Trailer gibt), eine Seite für jede (ihr Trailer läuft dort, mit **Gesehen: noch einmal auswählen**) und **Seite an Seite**.
- **Spielefinder**: Spiele, ausgewählt nach dem, was du magst und wo du spielst (Nintendo Switch 2 gehört zur Auswahl), schon erschienen, bald erscheinend (mit dem Erscheinungsdatum) oder beides, jedes mit Bild und Trailer, der Begründung, warum es passt, und wie lange es dauert.
  - Für den PC zeigt sie den heutigen Bestpreis und den bisherigen Tiefstpreis, nur wenn der Titel im Shop genau der des Spiels ist (oder derselbe mit einem Editionswort: Deluxe, GOTY, Definitive …), nie der eines anderen Spiels.
  - Die Shops berechnen in US-Dollar, was sie als „US$“ schreibt. Wenn deine Währung eine andere ist, fügt sie hinzu, was der Preis in ihr zum Tageskurs ergibt.
  - Ihre Ansicht hat **Spiele** (ein ▶ auf einem Bild bedeutet, dass es einen Trailer gibt, und bei einem noch kommenden Spiel steht, wann es erscheint), eine Seite für jedes (sein Trailer läuft dort, mit seinem Angebot und **Ähnliche Inhalte**), **Preise** (jetzt und zum Tiefstpreis, in einem Diagramm) und **Zeit zum Abschluss**.
- **Quiz zu jedem Thema**: ein Quiz, das du auf seiner Seite spielst, mit Fakten aus Wikipedia: Wähle eine Antwort, und es zeigt, ob du richtig lagst und warum, mit deinem Punktestand oben; die Antworten werden jedes Mal gemischt.
  - Ihre Ansicht hat **Quiz spielen** (**Neu beginnen**, **Eine schwierigere Frage**, **Neue Fragen**), **Antworten** und **Zum Thema** (mit **Quiz kopieren**).
- **Buchfinder**: Bücher, die du wahrscheinlich lieben wirst, ausgehend von denen, die du geliebt hast, jedes mit Open Library auf Cover, Seitenzahl und Bewertung geprüft.
  - Ihre Ansicht hat **Dein Regal** (eine Seite für jedes Buch, mit **Ähnliche Inhalte**) und **Leseliste** (**Als gelesen markieren**).
- **Was ist los**: Dinge, die du in einer Stadt an den Tagen unternehmen kannst, die du wählst (das kommende Wochenende, sofern du nichts anderes sagst): Konzerte, Märkte, Ausstellungen und Familienausflüge, im Web gefunden, mit dem Wetter für jeden Tag.
  - Ihre Ansicht hat **Nach Tag** (jede Veranstaltung mit dem Bild von ihrer eigenen Seite), **Karte** (jeder Veranstaltungsort nummeriert) und **Nach Art**; markiere, wohin du gehst (**Kommst du?**), oder nutze **Liste kopieren**.
- **Sparplan**: wie du ein Sparziel bis zu einem Datum erreichst: was du jeden Monat zurücklegen musst, mit hinzugerechneten Zinsen, der wachsende Kontostand in einem Diagramm und wann du dein Ziel erreichen würdest, wenn du 20 % mehr oder weniger sparst.
  - Gib die Währung als Symbol oder als Code an (EUR).
  - Ihre Ansicht hat **Der Plan** (**50 mehr pro Monat sparen** oder **50 weniger sparen**, wenn du einen Betrag angegeben hast), **Monat für Monat** (die Meilensteine und jeder Monat) und **Tipps**.
- **Meine Daten als Diagramm darstellen** erstellt aus einer Tabelle, einer CSV-Datei oder eingefügten Zahlen bis zu drei Diagramme und erklärt in wenigen Sätzen, was sie zeigen. Die App weist dich darauf hin, wenn sie nur die ersten 2.000 Zeilen auswertet oder ein Diagramm nur die ersten 300 Punkte zeigt.
  - Zahlen werden so gelesen, wie ihre Spalte sie schreibt („12,5“, „1.234,56“, „1,234.56“), und Datumsangaben in deiner Sprache.
  - Ihre Ansicht hat **Diagramme**, **Was die Daten zeigen** (jede Erkenntnis, zum Kopieren) und **Die Daten** (ihre Spalten zusammengefasst und **Weitere Frage zu diesen Daten stellen**).
- **Ein Thema als Zeitleiste**: ein beliebiges Thema als Zeitleiste, aus Wikipedia gelesen: seine Schlüsselmomente mit Daten (bis zu dreißig **Ausführlich**), seine Epochen und die Geschichte in Kürze.
  - Ihre Ansicht hat **Die Zeitleiste** (zeige einen Strang; **Frage mich dazu ab** startet ein Quiz zum Thema) und **Im Diagramm** (die Momente nach Jahr, die Wendepunkte größer, und die Epochen).
- **Ort erkunden**: was es rund um einen beliebigen Ort gibt (eine Stadt, einen Stadtteil oder ein Wahrzeichen), auf einer Karte.
  - Zuerst siehst du die Arten von Orten, die du unter **Was dir gefällt** angibst (Hundeparks, Cafés, Spielplätze …). Sie stammen aus OpenStreetMap. Danach folgen die bekanntesten Sehenswürdigkeiten aus Wikipedia und Wikidata, dann Museen, Parks und Wahrzeichen. Zu jedem Ort gibt es ein Bild und eine kurze Beschreibung. Die App sortiert deine Auswahl nach der Luftlinie von einer Station zur nächsten. Gibst du nichts an, berücksichtigt sie nur Sehenswürdigkeiten.
  - Unter **Stationen** siehst du die nummerierten Stationen auf der Karte durch Linien verbunden. Du kannst jede als besucht markieren und über **Das Wetter dort** das Wetter abrufen. Unter **Alles rundherum** kannst du dir eine einzelne Art von Orten anzeigen lassen.

**Die Apps für Forschung und Labor**

Diese halten dich in deinem Fachgebiet auf dem Laufenden, lesen und prüfen Papers und kümmern sich um deine Experimente und Berichte. Einige öffnen sich auf einer eigenen Seite und können sich selbst aktualisieren, wie Erkunden es tut; das Thema [Forschung](/guide/researchers) zeigt, wie sie zusammenspielen.

- **Paper-Radar**: jeden Morgen die neuen Papers deines Fachgebiets, nach deinen Projekten, Themen und deinem Profil geordnet, jedes mit einem Satz dazu, was es tut, und warum es für dich wichtig ist, in deiner Sprache geschrieben.
  - Die Papers kommen von arXiv (in den Kategorien, zu den Themen und von den Personen, denen du folgst) und von OpenAlex zu deinen Themen. Seine Felder und Themen übernehmen die Angaben aus „Über dich“.
  - Es öffnet sich auf einer eigenen Seite und kann sich täglich aktualisieren.
  - Seine Ansicht hat **Heute** (die Papers unter dem Projekt oder Thema, zu dem jedes passt, mit **☆ Speichern**, **Zitieren**, **PDF**, **Vertiefen**, **An meinem Code ausprobieren** und **Nicht für mich**) und **Gespeicherte Papers** (mit **Alles als BibTeX kopieren**, **Zur Leseliste hinzufügen** und **An meinem Code ausprobieren**).
  - Das Speichern eines Papers und **Nicht für mich** steuern die Auswahl der nächsten Tage. **An meinem Code ausprobieren** schreibt einem Agenten eine Anfrage, die Idee des Papers an deinem eigenen Code auszuprobieren, auf der Startseite, nicht abgeschickt.
  - Siehe [In deinem Fachgebiet auf dem Laufenden bleiben](/guide/researchers#keep-up-with-your-field).
- **Benachrichtigungen über Zitierungen**: wer deine Papers seit dem letzten Nachsehen zitiert hat, mit dem Satz, der dich zitiert (die Erwähnung deines Papers markiert), und ob er auf deiner Arbeit aufbaut, sie vergleicht, ihr widerspricht oder sie erwähnt.
  - Sie findet dich über den Namen, die ORCID oder die OpenAlex-ID, die du in „Über dich“ hinterlegt hast; ein Name, den du ihr früher gegeben hast, funktioniert weiter.
  - Wenn die zitierenden Sätze nicht gelesen werden können (Semantic Scholar begrenzt Anfragen, auch nachdem Hydor erneut gefragt hat), sagt sie das über der Liste und versucht es bei der nächsten Aktualisierung erneut.
  - Sie öffnet sich auf einer eigenen Seite. Ihre Ansicht hat **Neu** (die neuen Zitierungen nach deinem Paper; zeige eine Art) und **Deine Papers** (jedes mit seinen Zitierungen und wie viele neu sind).
- **Neue Modelle beobachten**: neue Modelle einer Art auf Hugging Face (Reranker, Embedder und mehr), geprüft gegen deine Lizenzen, Größe und Downloads, die Karte jedes Modells in deiner Sprache zusammengefasst.
  - Mit deinem Evaluationsbefehl wird jedes Modell in Experimente ausgeführt, was dir nur Bescheid gibt, wenn eines dein bestes übertrifft.
  - Sie öffnet sich auf einer eigenen Seite. Ihre Ansicht hat **Modelle** (wo jedes steht, was seine Karte sagt, seine Punktzahl) und **Deine Evaluation**.
- **Deadline-Radar**: die Fristen deiner Veranstaltungen aus den offenen Listen ccfddl und ai-deadlines, von AoE (oder der Zone, die ihr Call angibt) in deine umgerechnet.
  - Sie sendet Erinnerungen an den Tagen, die du angibst (14, 3 und 1), in einer Benachrichtigung und verlinkt die Seitenbegrenzung und die Vorlage jedes Calls.
  - Deine Veranstaltungen übernehmen die Angaben aus „Über dich“, und ihre Hinweise zu jedem Call sind in deiner Sprache. Eine Veranstaltung, die keine der beiden Listen hat, wird auf ihrer eigenen Website nachgeschlagen, und ihre Frist wird als von dort übernommen markiert.
  - Sie öffnet sich auf einer eigenen Seite. Ihre Ansicht hat **Zeitleiste** (jede Frist mit der verbleibenden Zeit, **Fristen kopieren**, **Vergangene anzeigen**) und **Konferenzen**.
- **Fortlaufender Forschungsüberblick**: eine Seite pro Thema, die wächst, wenn Papers erscheinen (von arXiv und OpenAlex sowie die Papers, die deine Ausgangs-Papers zitieren), jedes Paper zusammengefasst und mit dem Hinweis, wie es zusammenhängt, nach Themen gruppiert, die neuen markiert.
  - Sie öffnet sich auf einer eigenen Seite. Ihre Ansicht hat **Verwandte Arbeiten** und **Diesmal neu**.
  - **Verwandte Arbeiten** zeigt jedes Thema Thema für Thema. Sie hat **Abschnitt zu verwandten Arbeiten entwerfen** (ein LaTeX-Abschnitt mit `\cite`-Keys, vom Hilfsmodell geschrieben, wobei jeder Key, der zu keinem Paper des Themas gehört, entfernt wird), **BibTeX exportieren** und bei einem Paper **An meinem Code ausprobieren** und **Kein inhaltlicher Bezug**.
- **Lückenfinder**: Projektideen aus deinen Papers, mit denen dieses Monats in einem Gebiet gekreuzt, jede auf frühere Arbeiten geprüft und auf die Rechenleistung zugeschnitten, die du hast, mit ihrem ersten Experiment, drei Ideen gleichzeitig geprüft.
  - Jede Idee ist als **neu**, **teilweise erledigt**, **bereits erledigt** oder **nicht geprüft** markiert, mit dem nächstliegenden Paper.
  - Deine Papers (nach deinem Namen oder genau nach der ORCID oder OpenAlex-ID, die „Über dich“ dazu speichert), das Gebiet (deine Fachgebiete; mehrere, durch Kommas getrennt, werden zusammen durchsucht) und die Rechenleistung übernehmen die Angaben aus „Über dich“, und die Ideen sind in deiner Sprache geschrieben.
  - Ihre Ansicht hat **Forschungsideen** (jede mit **Planen**, was die Research-Sprint-App damit öffnet, und **Vertiefen**) und **Zum Abgleich verwendete Arbeiten**.
- **Leseliste**: deine Papers nach Projekt, jedes mit PDF, BibTeX, Tags, Status und Notizen, mit Zotero synchron gehalten.
  - Sie öffnet sich mit deinen Papers: **+ Hinzufügen** schlägt eines über seine DOI, arXiv-ID, seinen Link oder Titel nach und füllt es aus (eines, das du schon hast, wird vervollständigt, nicht erneut hinzugefügt). Durchsuche sie, zeige einen Status, Tag oder ein Projekt und markiere jedes als **Zum Lesen**, **Wird gerade gelesen** oder **Mit dem Lesen fertig**.
  - Die eigene Seite eines Papers hat seine Links, Notizen und BibTeX sowie **Reproduzieren**; **Nach Projekt** zählt die Papers jedes Projekts.
  - **Mehr** hat **.bib importieren**, **.bib exportieren** und **Mit Zotero synchronisieren** (sein Key wird beim ersten Mal abgefragt), und angehakte Papers ergeben eine **Literaturmatrix**.
  - Siehe [Papers lesen und organisieren](/guide/researchers#read-and-organise-papers).
- **Literaturmatrix**: Papers, nebeneinander gelesen, in einer Tabelle: eine Zeile für jedes, eine Spalte für alles, was du vergleichst, jede Zelle mit der Seite, aus der sie stammt.
  - Die Spalten sind Aufgabe, Daten, Methode, Metriken, Ergebnisse und Grenzen, bis du sie änderst, danach die, die du zuletzt verwendet hast.
  - Gib die Papers eines pro Zeile an oder „meine Leseliste“ mit einem Tag, einem Projekt oder einem Status. Sie liest jeweils drei gleichzeitig und behält die Matrix als Tabelle in den Dateien des Projekts, das du nennst.
  - Ihre Ansicht hat **Die Matrix** (**Tabelle öffnen**, **Als Tabelle kopieren**, die Papers, die sie nicht lesen konnte, und warum, sowie **Eine weitere Spalte**), **Papers** und **Über die Papers hinweg**.
- **Ergebnisse eines Papers reproduzieren**: der Code eines Papers, ausgeführt, um seine Zahlen zu prüfen.
  - Sie findet den Code (im Paper oder auf GitHub und im Web), baut eine saubere Umgebung auf, holt die Daten und Checkpoints, führt zuerst einen kleinen Ausschnitt aus und dann den echten Lauf (einen langen in [Experimente](/guide/experiments), auf den sie wartet).
  - Sie bleibt innerhalb der Limits, die du angibst (die letzten, bis du sie änderst), und dessen, worauf du laut „Über dich“ ausführen kannst, und vergleicht jede Zahl mit der des Papers.
  - Ihre Ansicht hat **War die Reproduktion erfolgreich?** (die Zahlen des Papers neben unseren, **Öffne den Ordner**, **Erneut versuchen**), **Erforderlicher Aufwand** und **Bericht**.
- **Begutachtung simulieren**: dein Entwurf, begutachtet auf dem eigenen Formular und mit den Bewertungen der Veranstaltung (ACL Rolling Review, SIGIR, NeurIPS, ICLR, ICML, KDD, CIKM, WSDM, TheWebConf oder ein Journal), von bis zu fünf Gutachtern, jeder aus einem eigenen Blickwinkel, mit dem Meta-Gutachten eines Area Chairs.
  - Die Veranstaltung ist die, die du zuletzt gewählt hast. Ein Paper, das sich nicht lesen lässt (keine offene Kopie, ein PDF ohne Text), beendet den Lauf sofort und sagt, wie du es auf anderem Weg bereitstellst.
  - Ihre Ansicht hat **Die Gutachten**, **Meta-Gutachten** (mit dem, was es zu Fall bringen könnte, das Gefährlichste zuerst), **Baselines und Ablationsstudien**, nach denen Gutachter fragen werden, und **Vor dem Absenden** (eine Liste zum Abhaken und **Auf diese Gutachten antworten**, was den Rebuttal-Workbench startet).
  - Siehe [Dein Paper begutachten lassen, beantworten und präsentieren](/guide/researchers#review-answer-and-present-your-paper).
- **Rebuttal erstellen**: die Punkte der Gutachten, über Gutachter hinweg gruppiert und sortiert (missverstanden, braucht ein Experiment, braucht Worte, geringfügig), zu jedem eine Antwort entworfen innerhalb des Limits der Veranstaltung, im Ton, den du wählst (beides, wie du es zuletzt angegeben hast), mit Platzhaltern, wo ein neues Ergebnis nötig ist.
  - Ihre Ansicht hat **Angesprochene Punkte** (jeder mit seinem Entwurf, seiner Länge im Verhältnis zu seinem Anteil und **Kopieren**), **Zu tun** (die Experimente und Änderungen zum Abhaken) und **Vollständige Erwiderung** (mit **Vollständige Erwiderung kopieren**).
- **Vortrag, Poster und Thread aus einem Paper**: aus deinem Paper das, was du davon auswählst: zeitlich getaktete Folien mit seinen echten Abbildungen und Gleichungen und dem, was du dazu sagst, ein A0-Poster (ein LaTeX-Dokument), ein Thread für X und Bluesky und ein Beitrag für LinkedIn sowie eine Projektseite, in den Dateien des Projekts abgelegt, das du nennst.
  - Ein Paper, das sich nicht lesen lässt, beendet den Lauf sofort und sagt, wie du es auf anderem Weg bereitstellst.
  - Ihre Ansicht hat **Was wurde gemacht** (jedes mit **Öffnen**), **Der Vortrag** (seine Folien als ein Streifen von Minuten) und **Thread** (die Beiträge jeder Plattform zum Kopieren).
- **Abbildungen optimieren**: deine Plot-Skripte, für das Paper passend gemacht: die Spaltenbreite für die Vorlage der Veranstaltung, die Schrift des Papers, Farben, die farbenblinde Leser unterscheiden können, Vektor-PDFs mit eingebetteten Schriften (kein Type 3) und eine Style-Datei für alle, die Originale daneben aufbewahrt.
  - Die Vorlage, die Breite in Zoll und die Schrift übernehmen deine letzten Antworten.
  - Ihre Ansicht hat **Vorher und nachher**, **Style-Datei** (mit **Kopieren**) und **Änderungen**.
- **Anmerkungs-Workbench**: du und ein Modell beschriftet dieselbe Stichprobe von Texten.
  - Gib ihr die Labels (bis zu neun), deine Richtlinien und die Texte: eine CSV- oder JSON-Lines-Datei, ein Hugging-Face-Datensatz über seinen Namen oder eingefügte Texte. Sie zieht zufällig eine Stichprobe und lässt das Hilfsmodell sie nach deinen Richtlinien beschriften.
  - Ihr Lauf ist der Ort, an dem du beschriftest: **Beschriftung** (ein Text nach dem anderen, eine große Schaltfläche und eine Taste von 1 bis 9 für jedes Label, das Label des Modells erst gezeigt, wenn du deines gegeben hast), **Meinungsverschiedenheiten** nebeneinander, **Vereinbarung** (wie oft ihr übereinstimmt, Cohens κ und die Konfusionsmatrix) und **Exportieren**.
  - **Exportieren** ist ein Download als CSV oder JSON Lines oder **Auf Hugging Face veröffentlichen** mit der Karte des Datensatzes.
  - Siehe [Die Arbeit deines Labors führen](/guide/researchers#run-your-labs-work).
- **Forschungssprint**: eine Forschungsfrage, durch einen Sprint an deinem eigenen Code geführt, mit Wartepunkten, an denen du die Hypothesen behältst und die Läufe startest.
  - Sie erstellt Hypothesen (jede auf frühere Arbeiten geprüft, mit dem nächstliegenden Paper), einen Plan und Code auf einem eigenen Branch (in einem Worktree, den sie anlegt), Läufe in [Experimente](/guide/experiments) innerhalb deiner GPU-Stunden, ein Analyse-Notebook und einen kurzen Bericht.
  - Das Repository übernimmt das zuletzt angegebene, und was „Über dich“ dazu sagt, worauf du ausführen kannst, geht in ihre Planung ein.
  - Ihre Ansicht hat **Der Sprint** (jede Hypothese mit ihrem Urteil und ihren Belegen), **Ausführungen** (mit einer Ergebnistabelle gegenüber der Baseline) und **Bericht**.
- **Sweep-Planer**: ein Hyperparameter-Sweep eines Trainingsskripts innerhalb eines Budgets von Läufen oder GPU-Stunden.
  - Ein Agent liest die Argumente des Skripts und schlägt die Einstellungen und Werte nur vor, wenn du die Einstellungen leer lässt oder das Budget in GPU-Stunden angibst (andernfalls baut ein Programm den Plan aus dem, was du geschrieben hast). Experimente führt sie aus und stoppt schlechte Versuche früh, und ein Programm berechnet, wie viel jede Einstellung ausgemacht hat.
  - Ihr Ordner übernimmt den zuletzt angegebenen, und was „Über dich“ dazu sagt, worauf du ausführen kannst, geht an den Agenten, der sie plant.
  - Ihre Ansicht hat **Ergebnisse** (der beste Lauf, was sie gefunden hat, was du als Nächstes versuchen solltest), **Nach Einstellung** (ein Diagramm für jede) und **Alle Läufe**.
- **Wöchentlicher Fortschrittsbericht**: deine Woche als Update für deine Betreuerin oder deinen Betreuer, dein Team oder eine Führungskraft (was erledigt wurde, Ergebnisse mit ihren Zahlen, Probleme und Blockaden, der Plan für nächste Woche, Fragen).
  - Er entsteht aus deinen Sitzungen (auch denen in VS Code und im Terminal), Commits, Läufen und deiner Lektüre, in der Sprache deiner Arbeit, weil er an andere geht.
  - Er öffnet sich auf einer eigenen Seite mit dem dieser Woche, mit **Als Markdown kopieren**, **Als E-Mail kopieren** und **Als Dokument speichern**, und den früheren Wochen darunter. Mit eingeschaltetem **Automatisch aktualisieren** kommt jeden Freitag um 16:00 ein neuer.
  - Siehe [Berichte: deine Woche und dein Laborbuch](/guide/researchers#reports-your-week-and-your-lab-notebook).
- **Laborbuch**: ein datierter Eintrag für jeden Tag, an dem du gearbeitet hast: was versucht, gefunden und entschieden wurde und was offen ist, mit Links zu den Sitzungen, Commits, Läufen und Dateien des Tages, in deiner Sprache geschrieben.
  - Es öffnet sich auf einer eigenen Seite mit den Einträgen, den neuesten zuerst, einer Suche nach Wörtern und Bedeutung und dem Link jedes Eintrags zum Zitieren. Mit eingeschaltetem **Automatisch aktualisieren** schreibt es den Eintrag des Tages jeden Abend um 21:00.

Eine fertige App selbst kannst du nicht ändern. Um eine anzupassen, öffne sie und drücke **Eigene Kopie erstellen** (auf einem Smartphone **Bearbeiten**): Der Builder öffnet sich mit einer Kopie, die zu deiner eigenen App wird, wenn du sie erstellst.

### Entdecken

**Entdecken** ist ein Magazin, das extra für dich gemacht wird: Artikel und aktuelle Nachrichten zu dem, woran du arbeitest und was dir wichtig ist. Du öffnest es über **Entdecken** oben rechts auf der Startseite oder über die Seite „Apps“. Es gibt kein Formular, das du jedes Mal ausfüllen musst: Es öffnet sich auf einer eigenen Seite mit der neuesten Ausgabe, und Agenten führen es nicht in deinen Sitzungen aus.

- **So wählt es aus**: Es liest dein Profil, die Notizen, die Memory über dich führt, und die Titel deiner letzten Sitzungen. Das Hilfsmodell wählt daraus etwa sechs Themen aus, die dir jetzt gefallen dürften.
  - Sitzungen mit ausgeschaltetem Memory, Sitzungen, die Agenten für Teile ihrer Arbeit starten, und Ausführungen von Apps, die niemand beobachtet hat, lässt es weg.
  - Etwa die Hälfte der Themen stammt aus deiner Arbeit, die andere Hälfte aus dem Rest deines Lebens, aber nie etwas Privates.
  - Zu jedem Thema durchsucht es Nachrichtenseiten nach Meldungen der letzten zwei Wochen und sucht nach Langtexten (Erklärstücke, Analysen, Essays). Die besten Seiten liest es parallel, fasst jede zusammen und sucht das passende Bild. Eine Seite, die Programme aussperrt, wird anhand dessen zusammengefasst, was die Suche von ihr gezeigt hat.
  - Eine Meldung, die in einer Ausgabe vorkam, bleibt drei Wochen lang aus den folgenden Ausgaben draußen, damit sich tägliche Ausgaben nicht wiederholen.
  - Das Magazin wird in deiner Sprache geschrieben (die Meldungen behalten ihre eigene). Eine Ausgabe dauert ein bis zwei Minuten.
- **Eine Ausgabe**: Sie besteht aus Datum und Titelzeile, einer Nachricht der Redaktion, den Themen (klicke eins an, um nur dessen Meldungen zu zeigen, mit **Alles** siehst du alle), der Titelgeschichte und dann je einem Abschnitt für jedes Thema.
  - Jede Meldung hat ihr Bild, die Kennzeichnung **Nachrichten** oder **Langtext**, ihre Quelle und ihr Datum, eine Zusammenfassung und den Grund, warum sie in deiner Ausgabe steht.
  - Klicke auf das Bild oder die Überschrift, um sie auf der Website zu lesen: Sie ist dann als **✓ Gelesen** markiert, auch in späteren Ausgaben. **Vertiefen** startet dazu einen ausführlichen Recherchebericht.
  - Unter der Ausgabe listet **Früher** die vorherigen Ausgaben auf; jede öffnet sich so, wie sie war.
- **Aktualisieren** oben erstellt sofort eine neue Ausgabe. Während es arbeitet, zeigt eine Zeile, was gerade passiert, mit **Verfolgen**, und die vorhandene Ausgabe bleibt, bis die neue fertig ist. Vor der ersten Ausgabe macht **Erstes Ergebnis erstellen** dasselbe.
- **Einstellungen**, die Regler neben **Aktualisieren**:
  - **Automatisch aktualisieren** (aus, bis du es einschaltest) sorgt dafür, dass jeden Morgen eine neue Ausgabe bereitliegt. Darunter wählst du die Tage (**Jeden Tag**, **An Wochentagen** oder **Einmal pro Woche am** gewünschten Tag) und die Uhrzeit (07:00, wenn du sie nicht änderst).
  - Es ist eine [Geplante Aufgabe](/guide/tasks), daher steht es auch unter Einstellungen → Geplante Aufgaben; wenn du es ausschaltest, wird es entfernt.
  - Darunter findest du **Zu berücksichtigende letzte Sitzungen** (wie viele Titel deiner letzten Sitzungen gelesen werden: 1.000, wenn du es nicht änderst, höchstens 1.000), **Zusätzliche Themen** (Themen, die immer vorkommen, eins pro Zeile) und **Weglassen** (Themen oder Websites, die übersprungen werden, durch Kommas getrennt). **Speichern** übernimmt sie für jede Aktualisierung, auch die täglichen.
- **Eigene Kopie erstellen** und **Deinstallieren** findest du im Menü **Mehr** (⋯).

Für jede Ausgabe stellt das Hilfsmodell etwa zwanzig kurze Fragen, und es werden ein Dutzend Websuchen durchgeführt. Wenn Claude Code angemeldet ist, werden die Fragen von deinem Tarif abgedeckt.

### Eine fertige App installieren oder deinstallieren

Eine fertige App, die du nicht nutzt, kannst du entfernen: Öffne sie, dann **Mehr** (⋯) → **Deinstallieren** und bestätige.

- Sie verschwindet aus **Deine Apps**, Agenten führen sie nicht mehr in deinen Sitzungen aus, und sie wartet auf der Seite „Apps“ unter **Fertige Apps zum Installieren**.
- Ihre Ausführungen bleiben erhalten, ebenso das, was sie gespeichert hat (zum Beispiel die Paper der Leseliste): Auf ihrer Seite steht **Noch gespeichert** mit der Anzahl der Datensätze, ihrer Liste und **CSV herunterladen**.

Um sie zurückzuholen, klicke dort auf ihre Karte. Eine Karte zeigt, was die App ist, bevor sich etwas ändert:

- was sie macht, **Welche Angaben die App benötigt** (die optionalen Fragen sind markiert), **Was du erhältst**, **Wie es funktioniert** in einfachen Worten und **Agenten können die App verwenden** mit einem Schalter;
- **Installieren**, was sie wieder zu deinen Apps hinzufügt und öffnet.

Auf ihrer eigenen Seite steht „Du hast sie deinstalliert“, ebenfalls mit **Installieren**.

## Eine App ausführen

1. Öffne eine App und beginne mit den wichtigsten Fragen. Unter **Weitere Optionen** findest du die übrigen Einstellungen und eine Zusammenfassung deiner Auswahl.
2. Beantworte die Fragen mit einem roten **\***. Wenn Beispiele verfügbar sind, kannst du eines auswählen, um leere Felder auszufüllen. Passe die Antworten anschließend an. Das Formular weist dich auf fehlende Quellen, vertauschte Datumsangaben und Zahlen außerhalb des zulässigen Bereichs hin.
3. Sieh dir die Zeile unter dem Formular an: Sie zeigt, wer die App ausführt, zum Beispiel „Claude Code · Sonnet · hoher Aufwand · Automatisch“. Bei einer fertigen App zeigt **Ändern** die Auswahlfelder (siehe unten); bei deiner eigenen änderst du sie mit **Bearbeiten**.
4. Drücke **Ausführen**. Die Seite des Laufs öffnet sich und zeigt die Arbeit live.

![Eine fertige App mit einer Vorschau der Ergebnisseiten, den wichtigsten Fragen und „Weitere Optionen“](images/apps-form.webp)

Oberhalb oder unterhalb des Formulars zeigt die App-Seite außerdem die folgenden Angaben.

- **Was du erhältst**: die Seiten, in denen ihre Antwort geöffnet wird, oder ihre Antwortfelder.
- **In deinen Sitzungen**: ob Agenten sie für dich ausführen dürfen (siehe [Einen Agenten eine App für dich ausführen lassen](#have-an-agent-run-an-app-for-you)).
- **Neueste Läufe**: Jeder öffnet seinen Lauf.
- **Wie es funktioniert**, bei einer App mit Schritten: ihre Schritte der Reihe nach, jeweils mit der Art der Ausführung (**für jeden** Eintrag, mehrere **auf einmal**, **Seite an Seite**) und **Als Ablaufgraph**, was sie im Builder öffnet.

Fragen zu dir (deine Einheiten, deine Währung, dein Wohnort) sind schon mit den Angaben aus [Über dich](#what-apps-know-about-you) ausgefüllt. Fragen, die nicht nötig sind, werden unter dem Formular zu einer Zeile zusammengefasst, zum Beispiel „Für Thessaloniki · metrisch · EUR“. Ein freier Text erscheint mit seiner Frage und seinem Anfang („Die Rechenleistung, die du hast: Ein Laptop und eine 24 GB…“; höchstens zwei Zeilen). **Ändern** zeigt sie ausgefüllt an, damit du sie für diesen Lauf ändern kannst.

Fehlt etwas, steht auf der Seite „Fülle zuerst die markierten Fragen aus“ und unter jeder Frage das Problem („Erforderlich“, „Bitte eine Zahl“, „Datei auswählen“).

Eine App kann ein [Plugin](/guide/plugins) brauchen. Ist ein benötigtes Plugin nicht hinzugefügt oder nicht eingeschaltet, steht auf ihrer Seite über dem Formular **Benötigt das Plugin …**, und ihre Karte auf der Seite „Apps“ sagt es ebenfalls.

- Die Seite hat eine Schaltfläche, die es hinzufügt, einschaltet oder einrichtet (**Plugin hinzufügen**, **Plugin einschalten**, **Plugin einrichten**), und **Plugins öffnen**.
- Bis dahin startet kein Lauf: Ob über das Formular, die API, einen Zeitplan oder einen Agenten, er wird mit dem Namen des Plugins und dem, was zu tun ist, abgelehnt.

Bei einer Frage zu dir, zu der „Über dich“ noch nichts enthält, erscheint nach deiner Antwort darunter **Für alle Apps merken**, angehakt. Wenn der Lauf startet, wandert deine Antwort zu „Über dich“, und jede App, die sie fragt, beginnt damit. Nimm den Haken weg, um die Antwort nur für diesen Lauf zu behalten. Manche Fragen beginnen stattdessen mit deiner eigenen letzten Antwort darauf in dieser App (der Ersteller der App legt fest, welche), auf jedem Gerät.

Der Lauf schreibt in der Sprache, in der die Seite angezeigt wird: Eine App, die in deiner Sprache antworten soll, tut das (siehe [Was Apps über dich wissen](#what-apps-know-about-you)).

Ein Link kann das Formular für dich ausfüllen: Die Adresse einer App mit `?in.`, dem Namen einer Frage, `=` und der Antwort öffnet ihre Seite mit dieser Antwort im Formular, bereit zum Ändern. Es läuft nichts, bis du **Ausführen** drückst.

- [Dieser hier](/apps/t/reproduce-paper?in.paper=2104.08663) öffnet „Ein Paper reproduzieren“ mit einem ausgefüllten Paper; weitere Antworten folgen mit `&in.` (Dateien nie).
- Agenten geben dir solche Links, und Schaltflächen in Ansichten ebenfalls (**Reproduzieren** bei einem Paper in der Leseliste).
- Eine App, die sich auf einer eigenen Seite öffnet, öffnet sich dann mit ihrem Formular.

### Die Arten von Fragen

- **Kurzer Text** und **Langer Text**: eine Zeile oder ein Feld, das beim Tippen wächst.
- **Zahl**: einfache Zahlen; „$1,250.50“ wird als 1250,5 gelesen.
- **Datum**: eine Datumsauswahl.
- **Wahl**: Wenige kurze Optionen erscheinen als Chips, mehr als Liste.
  - Klicke einen gewählten Chip erneut an, um eine optionale Wahl zu löschen.
  - Bei einer Wahl, die mehrere Optionen erlaubt, siehst du Chips zum Anhaken, jeder angehakte mit einem Häkchen; was du ankreuzt, wird als eine Wahl pro Zeile gespeichert.
- **Ja/nein**: ein Schalter.
- **Datei**: eine Datei zum Anhängen.
- **Projekt**: eines deiner [Projekte](/guide/projects), nach Namen gewählt. Der Lauf arbeitet in diesem Projekt: in seinem Ordner, mit den Sitzungen seiner Agenten im Projekt, und seine Abfragen über deine Dokumentensuche durchsuchen auch das Wissen des Projekts.
  - Nur du wählst es: auf den Seiten der App, in deinen Sitzungen, in deinen Zeitplänen und mit deinen eigenen Tokens.
  - Ein Lauf, den jemand anderes startet (mit dem Key einer App, also auch eine Web-App und ihre Nutzer, oder durch einen Webhook oder einen Watcher, der es weglässt oder ausfüllt), verwendet das Projekt, das die App unter **Standardwert** festlegt, oder keines. Ein anderes zu nennen wird abgelehnt.
  - Eine öffentliche Seite fragt es nicht, und ihre Läufe arbeiten in keinem Projekt.

Eine Frage kann eine Hilfezeile darunter, eine Beispielantwort im Feld und einen vorab eingetragenen Wert haben.

### Agent, Modell, Aufwand und Modus wählen

Bei einer fertigen App zeigt **Ändern** neben der Zeile unter dem Formular die Auswahlfelder (mit **Fertig** klappst du sie wieder zu):

![Die Auswahlfelder unter dem Formular: das Programm, das Modell, der Aufwand und der Modus](images/apps-pickers.webp)

- Das Programm: Claude Code, Codex, Custom (Hydors eigener Agent für jedes Modell) oder ein anderer Agent, den du hinzugefügt hast.
- **Modell**: **Schnell**, **Standard**, **Am besten** und **Max** stehen zuerst, jeweils mit dem Modell, das sie für dieses Programm gerade bedeuten (siehe [Leistungsstufen: ein Modell für jede Art von Aufgabe](/guide/agents-models#tiers-a-model-for-each-kind-of-job)); danach die Modelle des Agenten nach Namen.
  - Eine Stufe folgt [Einstellungen → Modelle → Leistungsstufen](/settings?s=models&find=Tiers), wenn sich Modelle ändern.
  - Ein Modell, das du nach Namen wählst, hat Vorrang vor einer Stufe. Beim Wechsel des Programms bleibt eine Stufe erhalten, ein Modell nach Namen nicht.
- **Aufwand**: wie intensiv das Modell nachdenkt, bei Modellen, die Stufen anbieten (bei Custom nur bei dem Modell eines Endpunkts, das schlussfolgert; nicht bei den anderen hinzugefügten Agenten).
- **Modus**: was der Agent tun darf, ohne dich zu fragen. Er beginnt bei **Automatisch**, weil niemand einen Lauf beobachtet. Ein Modus, der vor jedem Schritt nachfragt, lässt den Lauf auf dich warten.

Was du wählst, gilt nur für diesen Lauf, wie die Zeile unter den Auswahlfeldern sagt (**Nur für diese Ausführung**, mit **Rückgängig machen**), bis du **Für diese App behalten** drückst.

- Programm, Modell, Aufwand und Modus gehören dann zu dieser fertigen App, auf jedem Gerät und für jeden Lauf: von ihrer Seite, in einer [Geplanten Aufgabe](#run-an-app-by-itself), durch einen Agenten in einer Sitzung oder über die API.
- Es erscheint als **Für diese App behalten**, und **Zurück zum Standard** vergisst es.

Eine App ohne gespeicherte Wahl läuft mit [Einstellungen → Apps → Fertige Apps laufen mit](/settings?s=apps&find=Ready-made%20apps%20run%20with): **Automatisch** (das erste der hier angemeldeten Programme Claude Code, Codex und Custom), **Claude Code**, **Codex** oder **Custom**; ein nicht angemeldetes kann dort nicht gewählt werden.

```mermaid
flowchart TD
  A[Ein Lauf startet] --> B{Hast du für diesen Lauf ein Programm oder Modell gewählt?}
  B -- Ja --> C[Er läuft mit deiner Wahl]
  B -- Nein --> D{Hast du für diese App eine Wahl behalten?}
  D -- Ja --> E[Er läuft mit der behaltenen Wahl]
  D -- Nein --> F[Er läuft mit Einstellungen - Fertige Apps laufen mit]
  C & E & F --> G[Er denkt mit der eigenen Stufe der App]
```

Die eigene Stufe der App ist die, die [Einstellungen → Modelle → Leistungsstufen](/settings?s=models&find=Tiers) für dieses Programm nennt.

- Ein Lauf, der ein hier nicht angemeldetes Claude Code oder Codex braucht, startet nicht: Er nennt das Programm und sagt, wo du dich anmelden oder es ändern kannst, und kein anderes tritt an seine Stelle.
- Fertige Apps, deren Schritte einen Agenten nutzen, haben eine eigene Stufe, die hier angezeigt wird, bis du eine andere wählst:
  - **Am besten** für Deep research report, Reproduce a paper und Research sprint;
  - **Standard** für Trip planner, Explain a contract, Small web app, Paper to talk, poster and thread, Figure doctor und Sweep planner;
  - **Schnell** für die Durchsicht des ganzen Dokuments bei Document Q&A.
- Kein Schritt legt eine eigene Stufe fest, daher denken alle Agenten einer App mit dem, was du hier wählst.

### Dateien anhängen

Eine Dateifrage zeigt **Datei auswählen**, oder du ziehst eine Datei darauf (auf einem Computer). Jede Datei darf bis zu 25 MB groß sein. Die Datei wird im Ordner des Laufs gespeichert und der Agent erhält ihren Pfad, sodass er PDFs, Word-Dokumente, Tabellen und andere Dateien so lesen kann wie jede Datei. Das **×** neben einer gewählten Datei entfernt sie.

### Die nötigen Keys angeben

Manche Apps arbeiten mit einem Dienst, der einen Key verlangt: einen API-Key oder ein Token (ein Wetterdienst, ein Kartenanbieter, ein Konto von dir irgendwo). Eine App nennt die Keys, die sie braucht, nie deren Werte: Du gibst jeden einmal an, und er wird in deinem Tresor aufbewahrt ([Keys im Tresor aufbewahren](/guide/connections#keep-keys-in-the-vault)), wo Agenten ihn mit Namen verwenden, ohne ihn zu sehen.

- Auf der Seite der App listet **Ein erforderlicher Key** (oder **Erforderliche Keys**) unter dem Formular jeden auf: was er ist, seinen Namen im Tresor, eine Zeile dazu, wie du ihn bekommst, ein Feld zum Einfügen und **Abrufen**, was die Seite öffnet, auf der du ihn erhältst.
  - Drücke **Ausführen**: Der Key geht zuerst in den Tresor, dann startet der Lauf.
  - Ein Key, den der Tresor schon hat, erscheint als **Gespeichert**, mit seinen letzten Zeichen und **Ändern**; einer, auf den die App verzichten kann, ist als **optional** markiert.
- Wenn du eine App aus einer Datei installierst, fragt ihre Karte ebenfalls nach ihren Keys: Gib sie dann an oder beim ersten Lauf.
- Wenn ein Agent sie für dich in einer Sitzung ausführt, fragt ihre Karte dort nach einem fehlenden Key; der Key geht direkt in den Tresor, nie in die Unterhaltung.
- Ein Key, den nur ein Teil einer App braucht (der Zotero-Key der Leseliste für **Mit Zotero synchronisieren**), wird nicht auf ihrem Formular verlangt: Ihre Seite fragt ihn beim ersten Mal, wenn du diesen Teil nutzt.

Ein Lauf ohne einen nötigen Key startet nicht. Auf seinem Formular wirst du danach gefragt („Zum Ausführen erforderlich“). Über die API, einen Zeitplan oder Zeilen einer CSV wird der Lauf abgelehnt und nennt den Key, den du hinzufügen musst (auf ihrer Seite oder unter **Apps → Verbundene Apps → Keys** unter diesem Namen). Darf ein bereits gespeicherter Key nicht an eine Website gehen, an die die App ihn sendet, sagt das seine Zeile, mit **Erlauben**.

Manche Apps nutzen ein Modell über OpenRouter (etwa eines, das Bilder zeichnet). Sie fragen auf dieselbe Weise nach deinem **OpenRouter-API-Key**, mit **Abrufen**.

- Er wird in [Einstellungen → Modelle](/settings?s=models) statt im Tresor aufbewahrt, auch für deine anderen Apps und Custom, und das Modell wird beim ersten Lauf der App automatisch zu deinen Modellen hinzugefügt.
- Ein Modell, das auf Ollama, vLLM oder einem Endpunkt läuft, wird in den Einstellungen → Modelle von Hand eingerichtet: Bis das geschehen ist, wird ein Lauf abgelehnt und nennt das Modell und wie.

### Wo ein Lauf arbeitet

Jeder Lauf erhält einen neuen eigenen Ordner in einem Ordner `hydor-apps` in deinem Home-Ordner, benannt nach der App und der Uhrzeit.

- Eine App kann stattdessen einen Ordner festlegen (siehe [Wer es macht](#who-does-it)); dann arbeitet jeder Lauf dort.
- Wenn das Formular nach einem **Projekt** fragt und du eines wählst, arbeitet der Lauf im Ordner des Projekts; die Dateien, die du anhängst, werden getrennt aufbewahrt und nicht damit vermischt.

Die Sitzung eines Laufs, den du über das Formular startest, erscheint wie jede andere in der Sitzungsliste der Seitenleiste, mit dem Namen der App und deinen ersten Antworten als Titel. Läufe über die API, andere Agenten, eine öffentliche Seite oder Zeilen einer CSV werden archiviert, bleiben also aus der Liste heraus und erscheinen unter ihrer App.

## Lass einen Agenten eine App für dich ausführen

Du musst eine App nicht öffnen, um sie zu nutzen: Bitte in einer beliebigen Sitzung um das, was sie macht („Plane eine 4-tägige Reise nach Lissabon im Mai für uns zwei“), und der Agent führt sie dort aus.

![Eine Sitzung, in der der Agent den Reiseplaner ausgeführt hat: seine Karte unter der Antwort, mit dem Status des Laufs und seiner Ansicht](images/apps-agent-card.webp)

```mermaid
flowchart TD
  A[Du bittest um das, was eine App macht] --> B[Der Agent findet die App und trägt ein, was du gesagt hast]
  B --> C{Steht die App auf deiner Liste der Apps, die ohne Rückfrage laufen?}
  C -- Ja --> E[Die App läuft]
  C -- Nein --> D[Ihre Karte fragt zuerst: Ausführen, Immer ausführen oder Nicht ausführen]
  D -- Ausführen oder Immer ausführen --> E
  D -- Nicht ausführen --> G[Der Agent erledigt die Aufgabe anders oder fragt dich]
  E --> F[Die Karte begleitet den Lauf und zeigt seine Antwort]
  F --> H[Der Agent sagt in einer Zeile, was dabei herauskam]
  H --> I[Du bittest um eine Änderung und der Lauf der App aktualisiert seine Karte]
```

1. **Der Agent findet die App.** Er wählt die App, die das macht, worum du gebeten hast, und trägt ein, was du gesagt hast: den Ort, die Tage, wer mitkommt.
   - Wenn deine Nachricht eindeutig um das bittet, was eine deiner Apps macht, wird dem Agenten mit deiner Nachricht gesagt, welche App es ist, sodass er sie ausführt, statt die Arbeit selbst zu erledigen.
   - Bei vielen Apps durchsucht er sie danach, was sie machen (nach Wörtern und, wenn die Bedeutungssuche aktiviert ist, nach Bedeutung) und wählt aus den zwanzig, die am besten passen.
2. **Ihre Karte fragt zuerst**, außer die App steht auf deiner Liste der Apps, die ohne Rückfrage laufen (siehe unten). Die Karte sagt „Ein Agent möchte diese App für dich ausführen.“ und zeigt:
   - Symbol und Name der App, was sie macht, und **Was die App macht** (ihre Schritte der Reihe nach, bis zu sechs, dann „und 3 weitere“);
   - **Aus deiner Nachricht:** und was sie aus deinen Worten übernommen hat;
   - **Letzter Lauf:** (wie lange ihr letzter Lauf gedauert hat und was er gekostet hat) und **Über diese App**, was die Seite der App öffnet.
3. **Ergänze, was fehlt.** Wenn die App etwas braucht, das du nicht gesagt hast, stehen die offenen Fragen ebenfalls auf der Karte.
   - Ein Key, den sie braucht und den du noch nicht angegeben hast, wird dort abgefragt und landet in deinem Tresor, nicht in der Unterhaltung.
   - Fülle die mit einem roten **\*** markierten aus und lass die optionalen leer, wenn es dir nichts ausmacht.
   - Fragen zu dir, die deine Nachricht offengelassen hat, erscheinen ausgefüllt aus **Über dich** (oder deiner letzten Antwort); eine App auf deiner Liste übernimmt sie unverändert.
   - Bei einer Frage, die sie nicht so übernehmen konnte, wie du sie gesagt hast („im Mai“ für ein Datum), steht darunter dein Wortlaut.
4. **Drücke einen Button.** **Ausführen** führt die App einmal aus; **Immer ausführen** setzt die App auf deine Liste und führt sie aus, sodass ihre Karte nicht mehr fragt; **Nicht ausführen** schließt die Karte und führt nichts aus: Der Agent erledigt die Aufgabe anders oder fragt dich.
   - Solange die Karte wartet, zeigt die Sitzung **Braucht dich**, und der Posteingang listet sie auf.
   - Eine App auf deiner Liste zeigt ihre Karte trotzdem, wenn sie Angaben braucht, die deine Nachricht offengelassen hat; dort heißen die Buttons **Ausführen** und **Nicht jetzt**.
   - Die eigene Sitzung einer Geplanten Aufgabe führt Apps ohne Rückfrage aus: Du hast die Aufgabe eingerichtet, und niemand ist da, um zu antworten.
5. **Die Karte begleitet den Lauf.** Sie bleibt in der Unterhaltung, unter der Antwort des Agenten: wo der Lauf steht und die vorbeiziehenden Schritte, dann seine Antwort, wie die App sie zeigt (ihre Ansicht mit ihren Seiten und Buttons; **Einfache Antwort** zeigt die Karte und Tabellen).
   - Eine Frage, die einer ihrer Schritte stellt (eine mit „Lass mich …“), wartet dort ebenfalls.
   - **Öffnen** führt zur Seite des Laufs und der Name der App zur App.
6. **Der Agent sagt dir, was dabei herauskam**, in ein bis zwei Zeilen; die eigene Antwort des Laufs bleibt auf der Seite des Laufs.
   - Wenn sich zeigt, dass die Antwort der App nicht zu deiner Bitte passt und der Agent stattdessen selbst antwortet, nimmt er die Karte der App aus der Unterhaltung, sodass du eine Antwort bekommst, nicht zwei; der Lauf bleibt in den Läufen der App.
   - Ein langer Lauf geht weiter, nachdem der Agent nicht mehr wartet: Seine Karte begleitet ihn weiter, und wenn er endet, erfährt der Agent die Antwort (dafür erscheint keine Nachricht von dir) und antwortet, wobei die Karte unter diese Antwort wandert.
   - Eine Antwort, die höher ist als der Bildschirm, wird von oben angezeigt, mit den Worten des Agenten dazu darüber; der Rest ist einen Scroll entfernt, und **Neueste** springt ans Ende.
7. **Bitte um eine Änderung** an dem, was die App geliefert hat („Tausche Tag 2 und 3“, „Kürzer und herzlicher“, „Füge eine Spalte für den Preis hinzu“), und der Agent bittet die App darum, statt neben der Karte zu antworten.
   - Der eigene Agent des Laufs nimmt die Änderung vor (siehe [Um Änderungen am Ergebnis bitten](#ask-for-changes-to-the-result)), die Karte wandert mit der neuen Antwort unter die Antwort des Agenten, und der Agent sagt in einer Zeile, was sich geändert hat.
   - Eine neue Frage (eine andere Stadt, andere Daten) ist ein neuer Lauf der App.

Ihre Läufe zeigen in den Läufen der App **Aus einer Sitzung**.

Die Seite jeder App hat neben ihrem Formular **In deinen Sitzungen** mit dem Schalter **Agenten können die App verwenden** (deine eigenen Apps haben ihn auch unter **API und Teilen**).

- Schalte ihn aus, und Agenten führen diese App nicht mehr aus; schalte ihn jederzeit wieder ein. Jede App startet mit eingeschaltetem Schalter.
- Bausteine und Apps, die dafür gemacht sind, auf ihrer eigenen Seite genutzt zu werden (mit einem Bildschirm oder einer Ansicht dessen, was sie speichern), sagen das dort stattdessen, und Agenten führen sie nicht aus.
- Wenn eine App von dir dasselbe macht wie eine fertige, bevorzugen Agenten deine.

**Ohne Rückfrage ausführen** in [Einstellungen → Apps](/settings?s=apps&find=Run%20without%20asking) listet die Apps auf, die Agenten ohne vorherige Rückfrage ausführen: Das **×** neben einer App sorgt dafür, dass Agenten wieder fragen, und mit **App hinzufügen** fügst du eine hinzu, bevor du gefragt wurdest.

Jeder Sitzung werden deine Apps mitgeteilt: die wenigen, die du am häufigsten ausführst, mit dem, was sie machen, und die anderen nur mit Namen, insgesamt bis zu 40. Bei mehr als 40 finden Agenten die übrigen, wenn eine Bitte eine davon erfordert.

Der Agent teilt der App die Sprache mit, in der du ihm schreibst, und die App antwortet in dieser Sprache.

## Was Apps über dich wissen

Viele Apps fragen jedes Mal dasselbe: deine Einheiten, deine Währung, wo du wohnst, was du isst, die Streamingdienste, die du bezahlst, deine Forschungsgebiete. Das hinterlegst du einmal unter **Über dich** in [Einstellungen → Apps](/settings?s=apps&find=About%20you), und Apps füllen diese Fragen daraus aus.

![Einstellungen → Apps: Über dich, welches Programm die fertigen Apps ausführt, und die Apps, die ohne Rückfrage laufen](images/apps-about-you.webp)

Eine App, die sich auf einer eigenen Seite öffnet (Paper radar, Citation alerts, Deadline radar …), füllt auch ihre **Einstellungen** und ihre erste Seite daraus aus: Eine nötige Frage erscheint dort ausgefüllt, die übrigen werden in einer Zeile mit **Ändern** zusammengefasst. Eine Antwort, die du dort speicherst und die mit der von „Über dich“ übereinstimmt, folgt weiter „Über dich“, wenn du es änderst; eine, die du änderst, gehört der App selbst.

- **Du**: **Wo du wohnst** (so, wie du es tippen würdest, „Thessaloniki, Griechenland“), **Land**, **Sprache**, **Einheiten** (metrisch oder imperial) und **Währung**.
- **Zuhause**: **Was du isst**, **Personen im Haushalt**, **Streamingdienste** und **Teams, denen du folgst**.
- **Forschung**: **Deine Forschungsgebiete**, **Themen, denen du folgst**, **Konferenzen und Fachzeitschriften, die du liest**, **Du als Autor** (dein Name wie auf deinen Papers, auf Wunsch mit deiner ORCID oder OpenAlex-ID) und **Worauf du etwas ausführen kannst** („ein Laptop und eine 24-GB-GPU“).

**Zuhause** und **Forschung** bleiben auf eine Zeile zugeklappt, bis du sie öffnest. Jede Änderung wird gespeichert, sobald du sie machst; trenne die Einträge einer Liste mit Kommas.

Was du leer lässt, wird nach Möglichkeit abgeleitet und erscheint grau mit der Angabe, woher es stammt: das Land aus deiner Zeitzone, Einheiten und Währung aus dem Land, die Sprache aus der, in der du Hydor nutzt. Legst du etwas selbst fest, hat es Vorrang.

„Über dich“ ist ein kurzer Eintrag, der nie von selbst wächst: Nur du änderst ihn, hier oder mit **Für alle Apps merken** in einem Formular. Ein Agent, der ihn ändern möchte, fragt dich jedes Mal zuerst. Öffentliche Seiten sehen ihn nie: Die Läufe ihrer Besucher beginnen ohne etwas von dir.

Auch ein Lauf schreibt in einer Sprache. Es ist die erste der folgenden, die zutrifft:

1. die, in der seine Seite ist, wenn du ihn über ein Formular oder einen Test ausführst;
2. die, in der du einem Agenten schreibst, wenn er eine App für dich ausführt;
3. die eigene eines Besuchers auf einer öffentlichen Seite;
4. die **Sprache** aus „Über dich“, sonst Englisch.

**Von hier erneut ausführen** und die Buttons seiner Ansicht bleiben bei derselben. Apps, die dafür gemacht sind, in deiner Sprache zu antworten (siehe [Apps mit Schritten](#apps-with-steps)), tun das; die anderen antworten so, wie sie geschrieben wurden.

## Einem Lauf folgen und sein Ergebnis lesen

Die Seite des Laufs zeigt den Namen der App, die Antworten, die sie bekommen hat, in einer Zeile („Lissabon · 20.11.2026 · 3“), woher der Lauf kam („Aus dem Formular“, „Testlauf“, „Aus der API“, „Von einem anderen Agenten“, „Öffentliche Seite“, „Zeile 3“) und wann er gestartet wurde. Sobald der Lauf beendet ist, öffnet **Erneut ausführen** oben das Formular mit denselben Eingaben.

![Ein abgeschlossener Lauf: woher er kam, die Statuskarte und das Ergebnis in der Ansicht der App](images/apps-run.webp)

Die Statuszeile zeigt den Fortschritt des Laufs. Schlägt eine Aktualisierung fehl, bleibt das letzte Ergebnis mit einem Warnhinweis sichtbar. Wähle „Erneut versuchen“, um nach Änderungen zu suchen. Muss ein Lauf bestimmte Felder zurückgeben, kann er nur mit einer gültigen Antwort erfolgreich abgeschlossen werden.

- **Wartet auf die Ausführung**, **Wird gestartet…** oder **Arbeitet** mit der bisherigen Zeit. Während der Lauf arbeitet, siehst du seine letzten Schritte („Im Web gesucht“, „Eine Seite gelesen“, „Den Plan aktualisiert“) und den Anfang dessen, was der Agent zuletzt gesagt hat.
- **Die App braucht deine Genehmigung in der Sitzung** oder **Die App hat eine Frage an dich in der Sitzung**: Der Agent wartet auf dich. Öffne die Sitzung, um zu antworten; Genehmigungen erscheinen auch im [Posteingang](/inbox).
- **Fertig in** der benötigten Zeit, mit den Kosten.
- **Angehalten** oder **Der Lauf wurde nicht abgeschlossen** mit dem Grund.

```mermaid
flowchart LR
  A[Wartet auf die Ausführung] --> B[Wird gestartet]
  B --> C[Arbeitet]
  C <--> D[Braucht dich]
  C --> E[Fertig]
  C --> F[Fehlgeschlagen]
  C --> G[Angehalten]
```

Wenn eine App mit Schritten etwas nicht bekommen konnte, wonach sie gesucht hat (eine Website, die Programme aussperrt, ein Dienst, der Anfragen begrenzt), steht darunter eine unauffällige, zugeklappte Zeile, zum Beispiel **3 Dinge konnten nicht abgerufen werden**: Ein Klick öffnet die Liste (siehe [Wenn das Web bei einem Schritt versagt](#when-the-web-lets-a-step-down)).

Wenn du einen abgeschlossenen Lauf öffnest, siehst du zuerst das Ergebnis. Hat die App [eine eigene Ansicht](#its-view), wähle **Einfache Antwort**, um die Felder und Tabellen zu lesen. Mit **App-Ansicht** wechselst du zurück. Ohne eigene Ansicht erscheint das Ergebnis in den folgenden Formaten.

- Kurze Ergebnisfelder (Text, Zahlen, Daten, Links, Ja oder Nein) stehen zusammen in einer Karte.
- Langer Text, Listen und Tabellen bekommen jeweils eine Karte unter ihrer Überschrift. Langer Text hat eine Schaltfläche **Kopieren**; Tabellen haben **Kopieren** und **CSV** (ein Download), und eine Spalte mit Bildern zeigt sie klein (ein Klick öffnet eines groß).
- Bilder, Videos, Töne und Dateien: Bilder in einem Raster (ein Klick öffnet eines groß, mit den Pfeilen blätterst du durch die anderen), Videos und Töne zum Abspielen, andere Dateien zum Herunterladen. Was auf einer anderen Website liegt (ein Video auf YouTube, eine Seite), öffnet sich dort.
- Karten (ein Vergleich, eine Reiseroute, ein Rezept, ein Diagramm …) werden so breit wie der Rest angezeigt, gezeichnet wie in einer Unterhaltung, unter ihrer Überschrift, es sei denn, die Karte hat einen eigenen Titel.
  - Zeige auf eine Karte, um zu sehen, was eine Karte in einer Unterhaltung bietet: **Daten anzeigen**, **Als Text kopieren**, **Vollbild** und unter **…** **An Board anpinnen** (die Karte auf dem Board sagt dann, dass sie aus diesem Lauf stammt) sowie die Karte als Bild.
- Auf einem Smartphone wird eine Tabelle, die zu breit für den Bildschirm ist, als Karte für jede Zeile angezeigt.

Bei einer App mit Schritten füllt sich das Ergebnis, während der Lauf arbeitet: Sobald ein Schritt endet, erscheint das, was er gefunden hat, unter der Statuskarte so, wie es nach dem Lauf aussehen wird (zum Beispiel Wetter, Veranstaltungen und Karte einer Reise, während der Agent noch die Tage plant), und die Statuskarte bleibt oben, während die Schritte durchlaufen.

- In einer Ansicht bleibt ein Teil, dessen Antwort noch nicht da ist, so lange weg, bis sie da ist, und eine Seite mit noch ausstehenden Teilen zeigt **Arbeitet noch an diesem Teil…**.
- Die Ansicht öffnet sich auf der ersten Seite, die etwas zu zeigen hat, und die Tabs der Seiten ohne Inhalt sind abgeblendet (du kannst sie trotzdem öffnen).
- Was du in der Zwischenzeit abhakst oder auswählst, bleibt erhalten, aber Schaltflächen, die den Lauf erneut starten, eine andere App starten, eine Änderung anfordern oder ändern, was die App behält, warten abgeblendet, bis der Lauf beendet ist. Danach wechselt die Ansicht zu ihrer ersten Seite, außer du hast selbst eine gewählt.
- Bilder aus dem Web erscheinen sofort; Dateien, die die Schritte auf diesem Computer erzeugt haben, erscheinen, wenn der Lauf beendet ist.
- Dasselbe gilt für die Karte der App in einer Unterhaltung und für ihre öffentliche Seite.

Die eigene Antwort des Agenten folgt darunter. Sie ist unter **Antwort** geöffnet, wenn die App keine Ergebnisfelder hat; andernfalls ist sie unter **Die Antwort des Agenten** zugeklappt. **Die ursprüngliche Anfrage** (zugeklappt) listet die Antworten auf, die der Lauf bekommen hat.

Der Agent wird einmal erinnert, wenn er fertig wird, ohne die Ergebnisfelder abzugeben. Ein Lauf, der weder mit einer Antwort noch mit einem Ergebnis endet, gilt als fehlgeschlagen („Der Agent hat ohne Antwort geendet“).

Unten öffnet **Mit diesen Antworten erneut ausführen** das Formular mit denselben Eingaben, bereit zum Ändern und Ausführen. Dateien werden nicht übernommen: Wähle sie noch einmal aus.

**Sitzung öffnen** (auf einem Smartphone **Sitzung**) oben öffnet die vollständige Unterhaltung des Laufs.

### Eigene Ansicht

Die Ansicht einer App ist auf ihre Antwort zugeschnitten: **Seiten**, die sie in eigenen Elementen zeigen (Karten, Zeitleisten, Diagramme, Listen zum Abhaken), und Schaltflächen, die etwas damit tun.

![Die Seite „Tag für Tag“ des Reiseplaners: eine Zeitleiste, in der jeder Morgen, Nachmittag und Abend abgehakt werden kann](images/apps-view.webp)

- **Seiten** öffnest du über die Tabs oben. Mit den Pfeiltasten wechselst du zwischen den Tabs, mit Pos1 springst du zum ersten und mit Ende zum letzten. Auf einer Detailseite, etwa zu einem Reisetag, kannst du oben zur vorherigen Seite zurückkehren.
- **Häkchen und Auswahlen**: Was du abhakst (eine erledigte Buchung, eine erledigte Aktion), bleibt beim Lauf, auf jedem Gerät; Filter und Auswahlen (ein Thema, ein Verantwortlicher) gelten, solange die Seite geöffnet ist.
- **Schaltflächen, die den Lauf erneut starten**: **Entspannt** oder **+ Noch ein Tag** bei einer Reise, **Formell** bei einem Brief, ein Feld für neue Fragen zum selben Dokument. Jede fragt zuerst nach, startet dann einen neuen Lauf mit deinen übrigen Antworten wie zuvor (auch mit seinen Dateien) und öffnet ihn.
- **Schaltflächen, die eine andere App starten**: **Forschung** bei einer Nachricht oder der Umgebung einer Reise, **Vertiefen** bei einem Befund: Jede fragt zuerst nach, startet dann den Lauf dieser App und öffnet ihn.
- **Kopieren**: ein Teil zum Einfügen an anderer Stelle (eine E-Mail, ein Brief, die zu stellenden Fragen).
- **Karten, Diagramme, Bilder und Videos**:
  - eine Karte der Orte in der Antwort (zum Ziehen und Zoomen; ein Ort zeigt seinen Namen, und ein Klick darauf kann seine Seite öffnen);
  - ein Diagramm oder ein 3D-Plot (zeige auf einen Balken oder einen Punkt, um ihn abzulesen, zoome hinein, drehe ein 3D-Diagramm);
  - Bilder, die sich groß öffnen (ein Eintrag ohne Bild oder mit einem Bild, das nicht geladen werden kann, wird ohne Bild angezeigt, sein Text nimmt den Platz ein);
  - Videos und Töne zum Abspielen, aus einer Datei oder von YouTube oder Vimeo.
- Bei einer eigenen App kann eine Ansicht auch eine Änderung am Ergebnis anfordern (siehe [Änderungen am Ergebnis anfordern](#ask-for-changes-to-the-result)), einen ihrer anderen Abläufe ausführen oder etwas in dem festhalten, was die App behält.

Karten, Diagramme und die eigenen Zeichnungen einer Ansicht laden ihre Bibliotheken aus dem Web (und Karten die Karte selbst, von OpenFreeMap, hell oder dunkel passend zur App); dafür muss dieses Gerät online sein.

Eine Ansicht erscheint auf der Seite des Laufs, im **Ergebnis** seiner Sitzung und auf der öffentlichen Seite der App. Dort funktionieren ihre Seiten und Häkchen, aber nichts erreicht die App (kein erneutes Ausführen, keine neuen Läufe, nichts wird behalten).

Eine Ansicht kann ein Kartenfeld noch nicht zwischen ihren eigenen Blöcken platzieren: **Einfache Antwort** zeigt die Karten. Für eine Antwort, die eine Karte gut zeichnet, ist ein Kartenfeld der einfachere Weg; eine Ansicht ist für das, was keine Karte zeichnet.

## Änderungen am Ergebnis anfordern

Ein Lauf ist nicht endgültig. Am Ende der Seite des Laufs steht ein Feld mit **Eine Änderung am Ergebnis anfordern …** (oder **Eine Änderung anfordern …**, wenn die App keine Ergebnisfelder hat).

![Das Feld am Ende der Seite eines Laufs, mit einer eingetippten Änderung](images/apps-followup.webp)

1. Schreib, was sich ändern soll, zum Beispiel „Plane für Tag 2 weniger ein“. Bei einer fertigen App kannst du auch eine vorgeschlagene Änderung auswählen und vor dem Absenden bearbeiten.
2. Drücke die Eingabetaste oder die Pfeiltaste. Umschalt+Eingabe beginnt eine neue Zeile. Auf einem Smartphone beginnt die Eingabetaste eine neue Zeile: Tippe zum Senden auf den Pfeil.

Die Nachverfolgung geht an die Sitzung des Laufs. Der Agent erledigt die Arbeit und gibt ab, was sich geändert hat: Die Teile, die er auslässt, bleiben, wie sie waren, und das Ergebnis auf der Seite wird aktualisiert.

- Jede Nachverfolgung erscheint unter **Nachverfolgungen** mit der Antwort des Agenten und mit **Das Ergebnis wurde aktualisiert**, wenn sich das Ergebnis geändert hat.
- Die Statuskarte zeigt dann **Aktualisiert in …** oder **Beantwortet in …**, wenn die Nachverfolgung nur eine Antwort brauchte (eine Frage, ein Dankeschön).
- Wenn du eine Nachverfolgung sendest, während der Agent noch arbeitet, wartet sie mit dem Hinweis „wartet auf die Ausführung“ und geht an den Agenten, sobald der aktuelle Durchgang endet.
- Eine Nachverfolgung darf bis zu 20.000 Zeichen lang sein.

Auch eine App mit Schritten nimmt Nachverfolgungen an, sobald ihr Lauf beendet ist. Die erste startet für den Lauf eine Sitzung mit dem eigenen Agenten der App (seiner Leistungsstufe oder **Standard**, wenn er keine hat), seinen Tools und dem Ordner des Laufs, innerhalb dessen, was von dem Höchstbetrag übrig ist, den ein Lauf ausgeben darf.

- Der Agent erfährt, was die App tut und welche Schritte sie in welcher Reihenfolge hat, und findet im Ordner des Laufs die Antworten, die das Formular bekommen hat, das Ergebnis, wie es ist, und was jeder Schritt geliefert hat.
- Die meisten Änderungen brauchen nur das (eine andere Reihenfolge, kürzer, etwas weggelassen oder hinzugefügt, ein Detail korrigiert); manche brauchen eine Recherche mit seinen Tools.
- Wenn das, worum du bittest, in Wirklichkeit eine andere Frage ist (eine andere Stadt, andere Daten), sagt der Agent das und verweist dich auf **Erneut ausführen** mit diesen Antworten.
- Spätere Nachverfolgungen gehen an dieselbe Sitzung, und was sie kosten, wird zu den Kosten des Laufs addiert.

Manche Läufe nehmen keine Nachverfolgungen an:

- Läufe von einer öffentlichen Seite, ein Lauf, dessen Sitzung gelöscht wurde, und einer, dessen Sitzung in einem anderen Programm geöffnet ist (setze sie dort fort).
- Ein Lauf mit Schritten nimmt keine an, solange er arbeitet, wenn er nicht abgeschlossen wurde (führe ihn erneut aus) oder wenn er einen anderen Ablauf der App ausgeführt hat (das Formular oder die Schaltfläche eines Bildschirms). Wurde seine Sitzung für Änderungen gelöscht, startet die nächste Nachverfolgung eine neue.

## Mit der Sitzung eines Laufs arbeiten

Ein Lauf mit Schritten bekommt eine Sitzung, sobald du seine erste Änderung anforderst. Wenn du die Sitzung eines Laufs in der Seitenleiste öffnest, zeigt sie zuerst das **Ergebnis**, dieselbe Ansicht wie die Seite des Laufs, mit einem Schalter zur **Unterhaltung** oben. (**Sitzung öffnen** auf der Seite des Laufs führt direkt zur Unterhaltung.)

Das Nachrichtenfeld der Sitzung zeigt dann **Eine Änderung am Ergebnis anfordern …**: Alles, was du dort sendest, ist eine Nachverfolgung, genau wie auf der Seite des Laufs, und ein Entwurf, den du an einer Stelle beginnst, wird an der anderen übernommen.

- In der Ansicht **Ergebnis** erscheinen die Genehmigungskarten des Agenten unter dem Ergebnis, sodass du dort genehmigen oder ablehnen kannst. Hat er stattdessen eine Frage, steht auf einer Karte **Die App hat eine Frage an dich.** mit **Antworten**, was zur Unterhaltung wechselt.
- In der Unterhaltung erscheint der Moment, in dem der Agent sein Ergebnis abgibt, als **Ergebnis übergeben** mit **Ergebnis öffnen**.
- Wenn das Abgegebene nicht zu den Ergebnisfeldern passte, erscheint **Das Ergebnis entspricht noch nicht den vorgesehenen Ergebnisfeldern** und was falsch war; der Agent korrigiert es und gibt es erneut ab.

## Einen Lauf stoppen oder entfernen

- **Stoppen** (oben, solange ein Lauf läuft): Ein Lauf, der in der Warteschlange steht, endet sofort; ein arbeitender wird unterbrochen und zeigt **Angehalten**.
- Sobald ein Lauf beendet ist, fragt die Papierkorb-Schaltfläche (**Aus der Liste entfernen**) „Diesen Lauf entfernen?“ und nimmt ihn aus der Liste der Läufe der App. Die Sitzung bleibt bestehen: Lösche sie im Menü der Sitzung, wenn sie auch verschwinden soll.

## Alle Läufe einer App ansehen

Die Seite deiner eigenen App hat vier Tabs: **Ausführen**, **Ausführungen**, **Für jede Zeile** und **API und Teilen**. **Ausführungen** zeigt, wie viele heute gelaufen sind, und listet jeden Lauf auf, den neuesten zuerst: die Antworten, die er bekommen hat, woher er kam, wie lange das her ist, seine Kosten und seinen Zustand. **Ältere Läufe anzeigen** lädt weitere nach, jeweils 50.

Fertige Apps haben keinen Tab „Ausführungen“: Ihre Läufe findest du unter **Neueste Läufe** auf der Seite „Apps“ oder als Sitzungen in der Seitenleiste.

## Auswählen, was erstellt werden soll

**Neue App** → **Auswählen, was erstellt werden soll**, die Kachel **App erstellen** oder [/apps/make](/apps/make) öffnet **Was möchtest du erstellen?**: ein zentraler Einstieg für eine neue App.

![Was möchtest du erstellen?: ein großes Feld, drei Beispielsätze zum Loslegen und die Arten von Apps als Karten mit je einer Zeichnung](images/apps-make.webp)

- **Ein großes Feld.** Beschreibe in eigenen Worten, wer die App nutzt und was die Person dort tut, oder tippe auf einen der drei Sätze darunter und drücke dann auf **Starten**.
  - „Starten“ erstellt die App (einen eigenen Ordner, ein Projekt und ihre Karte auf der Apps-Seite) und öffnet eine Unterhaltung mit dem App builder.
  - Vorher wird nichts weiter gefragt: Der Agent schlägt einen Namen vor, den du später ändern kannst.
- **Oder starte mit einer Idee**: kleine Karten mit einer Zeichnung des ersten Bildschirms der jeweiligen Art (eine Landingpage mit Warteliste, ein internes Werkzeug, eine SaaS-App, eine App mit Agenten bei der Arbeit, eine Content-Website, eine KI-App, ein Portfolio, ein Verzeichnis, ein Shop, Buchungen, Kurse, ein Marktplatz, eine Community und eine Echtzeit-App).
  - Wenn du auf eine tippst, wird sie dem Feld hinzugefügt. Es sind Ideen zum Loslegen, keine Vorlagen.
  - Ein Portfolio oder eine persönliche Website, die nichts speichert, wird als Seiten erstellt, die unter einem eigenen Link veröffentlicht werden – ohne Server, den du mieten musst, und ohne Keys, die du besorgen musst. Nur ein Kontaktformular, das Nachrichten speichert, würde daraus eine Web-App machen.
- Wenn **Technische Details** eingeschaltet ist, kannst du auch den Namen angeben, und jede Idee zeigt, für wen sie gedacht ist und was eine solche App **Braucht meistens**.
- **Oder ein kleines Werkzeug ohne eigene Seiten** steht darunter: eine Agenten-App (eine Aufgabe, ein Formular als Eingabe und eine Antwort als Ausgabe, niemand meldet sich dort an). Dort findest du **Einem Agenten beschreiben**, **Von Grund auf beginnen** und **Von einer Datei installieren**; siehe [Eigene App erstellen](#make-your-own-app).

**Die Phasen.** Der Agent führt dich durch sie. Wenn **Technische Details** eingeschaltet ist, zeigt die Seite der App, wo sie gerade steht:

1. **Kurz**: eine Skizze davon, wofür die App gedacht ist, wer sie nutzt, was sie speichert und wer was sehen darf – bevor etwas erstellt wird.
2. **Design**: zwei oder drei Looks, jeweils eine kleine Seite mit dem ersten Bildschirm der App, nebeneinander auf einer Karte als Bilder (Computer und Smartphone, dunkel und hell). Wähle einen aus und sag, was du von einem anderen übernehmen möchtest.
3. **Build**: Der Agent schreibt die App, mit einem Schritt für jede Sache, die funktioniert; mit **Zurück zum Stand davor** kehrst du zu einem früheren Schritt zurück.
4. **Überprüfen**: Hydor probiert aus, was die App zu können behauptet, und sieht sich ihre Seiten in einem Browser an, und der Agent probiert sie auf einem Bildschirm in Smartphone-Größe aus.
5. **Starten** und **Ausführen**: [Eine Web-App starten und am Laufen halten](#launch-a-web-app-and-keep-it-running).

**Warum von Grund auf.** Ein Agent schreibt jede App in dem, was am besten passt ([Eine Web-App von Grund auf](#a-web-app-built-from-scratch)), ohne ein eigenes Framework von Hydor: Hydor hat eines ausprobiert, und das Erstellen damit kostete zwei- bis dreimal so viel Modellnutzung, bei denselben bestandenen Prüfungen.

**In einer Unterhaltung.** Wenn du einen Agenten um eine App bittest und nicht sagst, welche Art, kann er **What kind of app is it?** auf einer Karte mit denselben Ideen anzeigen. Wähle eine aus und drücke auf **Diese Art verwenden**, oder auf **Entscheide du**; eine Art, die der Agent für passend hält, ist mit **Scheint zu passen** markiert.

## Eigene App erstellen

Es gibt vier Wege zu starten:

- **Von Grund auf**: **Neue App** → **Von Grund auf beginnen** auf der Seite „Apps“, oder gehe zu [/apps/new](/apps/new).
- Um die App **durch eine Beschreibung** zu erstellen, wähle auf der Seite „Neue App“ die Option **Beschreiben**. Gib an, was du der App geben und was du zurückbekommen möchtest, oder bearbeite ein Beispiel. Klicke auf **Sitzung starten**.
  - Die Eingabetaste startet die Sitzung. Mit Umschalt+Eingabe beginnst du eine neue Zeile. Wenn du zu **Manuell erstellen** wechselst, bleiben deine Beschreibung und dein manueller Entwurf getrennt erhalten.
  - Sofort startet eine Sitzung als **App builder** ([Agenten](/guide/agents)) und öffnet sich, mit deinen Worten als erster Nachricht, mit dem Programm und den Berechtigungen, die du zuletzt gewählt hast. Der App builder denkt mit **Am besten** (siehe [Leistungsstufen](/settings?s=models&find=Tiers)).
  - **Das macht noch keine App**, wenn eine Suche auf der Seite „Apps“ nichts findet, startet auf die gleiche Weise eine Sitzung mit dem, wonach du gesucht hast.
  - **Neue App** → **Einem Agenten beschreiben** öffnet direkt **Beschreiben**.
  - Bevor er etwas erstellt, liest der App builder die fertigen Apps, die deiner am nächsten kommen, und zeigt eine Skizze der App (siehe [Die Skizze](#the-sketch)). Sobald du sagst, dass er sie umsetzen soll, erstellt er die App, testet sie und übergibt sie dir.
- **Aus einer fertigen App**: Öffne sie und drücke **Eigene Kopie erstellen** (auf dem Smartphone **Bearbeiten**).
- **Aus einer gelungenen Sitzung**: Drücke unter der letzten Antwort des Agenten in einem Durchgang, in dem er ein Tool verwendet oder eine Karte gezeigt hat, auf **Das noch einmal tun…** (die kreisenden Pfeile, neben **Vorlesen**) → **Zur App machen**. Oder im Menü der Sitzung (⋯) auf **Mehr** → **Als App speichern**; das beginnt beim letzten Durchgang.
  - Die Seite zeigt „Drafting an app from the session…“, während das Hilfsmodell deine Nachrichten bis zu dieser Antwort liest, dazu die Antwort selbst mit ihren Karten und die Tools, die der Agent aufgerufen hat.
  - Es findet die Nachricht, mit der die Arbeit begann. Die Teile davon, die sich von einer Verwendung zur nächsten ändern würden, werden zu Fragen, und was du danach gesagt hast („in Euro“, „kürzer“, „nicht diese“), kommt in die Aufgabe, als das, was du jedes Mal willst.
  - Die Karten der Antwort werden zu Kartenfeldern der Antwort, und ihre Worte daneben, wenn sie mehr als ein oder zwei Zeilen umfassen, zu einer **Zusammenfassung**. Eine Antwort ohne Karten wird zu Antwortfeldern anderer Arten.
  - Deine Angaben in der Sitzung werden zu ihrem ersten Beispiel, **Aus der Sitzung**, mit Prüfungen aus der Antwort (jedes benötigte Feld ist ausgefüllt, eine Karte enthält so viele Einträge wie die der Antwort).
  - Der Entwurf übernimmt Programm, Modell, Aufwand, Modus und Agent der Sitzung.
  - Wenn der Agent Tools aufgerufen hat, die ein Schritt selbst aufrufen kann (er hat eine Seite gelesen, im Web gesucht), hat der Entwurf auch Schritte: diese Aufrufe als Tool-Schritte, mit den Antworten des Formulars an den passenden Stellen, danach ein Modell- oder Agenten-Schritt für den Rest.
  - Schritte, die sich nicht bestätigen, werden weggelassen, und die Aufgabe für einen Agenten bleibt bestehen; prüfe die Schritte und probiere die App aus, bevor du sie speicherst.
  - Wenn das Hilfsmodell keinen Entwurf erstellen kann, erhältst du die Anfrage unverändert in einer einzigen Frage **Anfrage**, mit einem Hinweis auf den Grund; das Hilfsmodell stellst du in [Einstellungen → Agenten → Modelle](/settings?s=models&find=Helper%20model) ein.

  Oben auf der Seite zeigt **Was ändert sich jedes Mal?** deine Anfrage, wobei die Wörter, die eine Frage ersetzt, farbig hervorgehoben sind.

  - Klicke eines an, um diese Wörter unverändert zu lassen: Die zugehörige Frage verschwindet aus dem Formular, und die Wörter kommen zurück in die Aufgabe.
  - Markiere andere Wörter, und **Jedes Mal fragen** macht daraus eine eigene Frage, die in der Aufgabe an die Stelle der Wörter tritt.
  - Die Tabs darunter funktionieren wie bei jeder App.

  **Das noch einmal tun…** → **Ausführen alle…** öffnet stattdessen das Formular einer neuen [Geplanten Aufgabe](/guide/tasks) mit dem, was du in diesem Durchgang verlangt hast, damit sie unverändert nach Zeitplan läuft. Beides wird in einer vertraulichen Sitzung nicht angeboten.

Du kannst in jeder Sitzung auch einen Agenten bitten, eine App für dich zu erstellen (siehe [Agenten fragen](#ask-an-agent)). Agenten, die Apps erstellen, lassen sie mit einer Leistungsstufe denken, und zwar der niedrigsten, die die Aufgabe gut erledigt:

| Leistungsstufe | Wofür |
| --- | --- |
| **Schnell** | kurze, klare Aufgaben (eine Zusammenfassung, Formatierung, eine Abfrage) |
| **Standard** | die meisten Apps |
| **Am besten** | Recherche und anspruchsvolles Denken |
| **Max** | selten |

Du kannst sie unter **Ausführender Agent** ändern (siehe [Ausführender Agent](#who-does-it)).

Klicke unter **Manuell erstellen** auf den Namen oder die Beschreibung, um den jeweiligen Text zu ändern. Wähle den Abschnitt aus, den du bearbeiten möchtest. Auf breiten Bildschirmen zeigt jeder Abschnitt eine Zusammenfassung, etwa die Anzahl der Fragen oder den ausgewählten Agenten.

![Der Builder bei einer gespeicherten App: die Tabs Was die App macht, Formular, Antwort, Design, Beispiele und Einstellungen sowie das Formular mit seiner Vorschau](images/apps-builder.webp)

- Die Tabs sind zuerst **Was die App macht**, dann **Formular**, **Antwort**, **Design**, **Beispiele** und **Einstellungen**.
- **Einstellungen** enthält, wer es ausführt, die Tools, die Limits, was gespeichert wird, ob die App in der Sprache der Person antwortet, ob sie ein Baustein ist und, sobald sie gespeichert ist, ihren Ordner und ihre Versionen. Jeder Bereich ist zu einer Zeile eingeklappt, die zeigt, wie er eingestellt ist, bis du ihn öffnest.
- Auf breiten Bildschirmen stehen die Abschnitte links, in schmalen Fenstern über dem Editor. Mit den Schaltflächen unter jedem Abschnitt wechselst du zum vorherigen oder nächsten Abschnitt.
- Auf einem breiten Bildschirm haben **Formular** und **Antwort** daneben eine **Vorschau**, die sich beim Tippen ändert: das Formular, wie die Seite der App es abfragt, und eine erfundene Antwort, wie ein Lauf sie zeigt.

Fülle sie aus, probiere die App mit **Testlauf** aus und drücke dann **Erstellen**. Die Seite der App öffnet sich, bereit zum Ausführen.

### Die Skizze

Die erste Antwort des App builders auf eine neue App ist eine Karte in der Unterhaltung, eine Skizze der App, bevor etwas erstellt wird:

![Die Skizze des App builders für eine neue App: was sie fragt, was sie macht, was du erhältst, was sie angenommen hat und ihre Fragen, mit Umsetzen](images/apps-sketch.webp)

- ihr Symbol, ihr Name und ihre Beschreibung, markiert mit „A sketch: nothing is made yet“;
- **Was es fragt**: ihr Formular, wie die Seite der App es abfragen wird;
- **Was die App macht**: ihre Schritte der Reihe nach, in Worten, jeweils mit dem Symbol ihrer Art (**Tool verwenden**, **Modell fragen**, **Agenten fragen** …), und eine Zeile wie „A run takes about 1–3 min and costs about $0.10–0.40“, eine grobe Schätzung anhand dieser Schritte (siehe [Was ein Lauf kostet](#what-a-run-costs));
- **Was du erhältst**: eine erfundene Antwort in der Ansicht, die sie haben wird, oder als einfache Karte;
- **Erforderliche Keys**, wenn sie einen Dienst aufruft, der einen braucht: Du gibst sie vor dem ersten Lauf an;
- **Was es angenommen hat**, jeweils eine Zeile, und höchstens drei Fragen, deren Antworten das Design verändern, jeweils mit ihren wahrscheinlichen Antworten zum Anklicken.

**Umsetzen** sendet „Build it.“ und die Antworten, die du angeklickt hast, als deine Nachricht, und der App builder setzt sie um; was du nicht anklickst, bleibt bei seiner Annahme. **Ändern…** setzt den Cursor in das Nachrichtenfeld, damit du sagst, was geändert werden soll: Er skizziert sie dann neu. Sobald du geantwortet hast, bleibt die Karte ohne ihre Schaltflächen in der Unterhaltung. Wenn du ihn bittest, eine App zu ändern, die du hast, oder sie einfach umzusetzen, baut er ohne Skizze.

### Name, Beschreibung und Symbol

- Klicke auf das Symbol, um seine Farbe (11 Farben) und sein Bild (32 Symbole) auszuwählen.
- **Name** (erforderlich, bis zu 60 Zeichen), zum Beispiel „Reiseplaner“.
- Eine Beschreibung: was sie tut, in einem Satz (bis zu 300 Zeichen).

Die Adresse der App ergibt sich beim Erstellen aus ihrem Namen („Reiseplaner“ wird zu `reiseplaner`). Wenn du sie später umbenennst, bleibt die Adresse erhalten, sodass Links, Keys und das Tool, das andere Agenten aufrufen, weiter funktionieren.

### Das Formular

Die Fragen, die jemand vor jedem Lauf beantwortet. **Frage hinzufügen** fügt eine Zeile hinzu mit:

- Der Frage, so wie die Person sie liest („Wohin?“).
- Ihrer Art: **Kurzer Text**, **Langer Text**, **Zahl**, **Datum**, **Wahl**, **Ja/nein**, **Datei** oder **Projekt**.
  - Bei einer **Projekt**-Frage wählt **Standardwert** eines deiner Projekte aus: Dein Formular beginnt damit, und es ist das einzige Projekt, das ein Lauf, den jemand anderes startet, verwenden kann. **Die letzte Antwort merken** lässt dein Formular mit dem Projekt beginnen, das du zuletzt gewählt hast.
- **Benötigt**: Der Lauf kann ohne diese Angabe nicht starten.
- Bei **Wahl**: die Auswahlmöglichkeiten, eine pro Zeile (bleibt das Feld leer, werden Ja und Nein angeboten), und **Es können mehrere ausgewählt werden**, womit Personen mehr als eine ankreuzen können (die Antwort hat dann eine Auswahl pro Zeile).
- **Hilfetext, Beispiel, Standard …** öffnet drei weitere Felder: **Hilfe unter der Frage**, **Eine Beispielantwort** (grau im leeren Feld angezeigt) und **Standardwert**. Es bietet außerdem zwei weitere Möglichkeiten, wie die Frage bereits ausgefüllt beginnen kann, statt jedes Mal zu fragen:
  - **Ausgefüllt aus**: ein Feld aus [Über dich](#what-apps-know-about-you) (**Über dich: Einheiten**, **Über dich: Währung** …). Die Frage beginnt mit dem, was die Person dort hinterlegt hat. Eine Wahl übernimmt die passende Option (Metrisch bei metrisch).
  - **Die letzte Antwort merken**: Die Frage beginnt mit der letzten Antwort der Person darauf in dieser App, für das, wofür „Über dich“ kein Feld hat (ein Ton, eine Lieblingsquelle). Entweder das eine oder das andere; bei einer Datei keins von beiden.

Wo **Ausgefüllt aus** gilt:

- Auf der Seite der App wird die Frage unter dem Formular zu einer Zeile eingeklappt, es sei denn, sie ist **Benötigt**.
- Läufe über die API, Zeilen einer CSV, Zeitpläne und Agenten übernehmen sie, wenn sie sie weglassen.
- Eingeklappt sagt die Zeile unter der Frage, woher sie stammt („Aus Über dich: Einheiten“).

Das Menü **⋯** einer Frage hat **Nach oben verschieben**, **Nach unten** und **Entfernen**. Unter jeder Frage siehst du ihren Platzhalter, etwa `{{destination}}`: So bezieht sich die Aufgabe auf die Antwort, und so nennen Programme sie. Der Platzhalter einer neuen Frage folgt ihrer Formulierung, bis die Aufgabe ihn verwendet. Eine App kann bis zu 30 Fragen haben.

### Die Aufgabe

Was der Agent tun soll, mit den eingesetzten Antworten (bis zu 30.000 Zeichen; erforderlich). Schreibe es so, wie du den Agenten selbst bitten würdest, und sage, wie er arbeiten soll, nicht nur, was er erstellen soll.

- **Was die App macht** zeigt die Arbeit der App als **Eine Aufgabe** (dieses Feld), eine **Liste** von Schritten oder einen **Graph** davon; siehe [Apps mit Schritten](#apps-with-steps). Eine dezente Zeile nennt grob, was ein Lauf dauert und kostet (siehe [Was ein Lauf kostet](#what-a-run-costs)).
- Die **Einfügen**-Chips setzen den Platzhalter einer Frage dort ein, wo der Cursor steht. Fragen, die die Aufgabe noch nicht verwendet, sind hervorgehoben.
  - **heute**, **jetzt** und **Wochentag** fügen das Datum, Datum und Uhrzeit und den Wochentag dort ein, wo du dich befindest.
  - **Über dich…** fügt **Die Sprache zum Schreiben** (`{{language}}`) oder ein Feld aus [Über dich](#what-apps-know-about-you) ein, etwa `{{me.units}}` (eine Liste wird als eine Zeile eingefügt; bei einem Lauf von einer öffentlichen Seite bleibt es leer).
- `{{question}}` wird durch die zugehörige Antwort ersetzt.
- Text zwischen `{{#question}}` und `{{/question}}` bleibt nur erhalten, wenn die Frage beantwortet wurde (und nicht mit Nein). Text zwischen `{{^question}}` und `{{/question}}` bleibt nur erhalten, wenn sie leer gelassen wurde.
- **Vorschau** am Ende der Reihe der **Einfügen**-Chips zeigt die Aufgabe mit dem Standardwert jeder Frage oder ihrem Namen in Klammern, **heute**, **jetzt** und **Wochentag** so, wie sie gerade sind, und den Werten aus „Über dich“, wie du sie hinterlegt hast. **Bearbeiten** geht zurück.

Warnungen unter dem Feld sagen dir, wenn ein Platzhalter keine Frage benennt (er bleibt wie geschrieben; die eingebauten Werte `{{today}}`, `{{now}}`, `{{weekday}}` und `{{timezone}}` füllen sich selbst) und wenn eine benötigte Frage in der Aufgabe nie verwendet wird.

### Die Antwort

Die Felder, die der Agent ausfüllt, wenn er fertig ist. Sie werden als Karte oder Tabelle angezeigt, und Programme erhalten sie als JSON zurück. Ohne Antwortfelder ist die Antwort des Agenten die Antwort.

**Antwortfeld hinzufügen** fügt eine Zeile hinzu mit:

- Einer Überschrift („Empfehlung“).
- Ihrer Art: **Text**, **Langer Text** (formatierter Text), **Zahl**, **Ja/nein**, **Datum**, **Link**, **Liste**, **Tabelle**, **Bilder, Videos oder Dateien** oder **Eine Karte…**.
- **Benötigt**: Der Agent muss es ausfüllen.
- **Beschreibung des Feldinhalts für den Agenten (optional)**: ein Hinweis für den Agenten.
- Bei einer **Tabelle**: ihre **Spalten**, jeweils mit einem Namen und einer Art (**Text**, **Zahl**, **Ja/nein**, **Datum**, **Link** oder **Bild**). **Spalte hinzufügen** fügt eine hinzu; eine Tabelle behält mindestens eine.

Das Menü **⋯** eines Antwortfelds hat **Nach oben verschieben**, **Nach unten** und **Entfernen**.

**Eine Karte…** öffnet **Eine Karte auswählen**: die Karten, in denen Agenten in einer Unterhaltung Antworten zeigen (die [Antwort-UIs](/answers)), mit einem Feld zum Suchen („Vergleich“, „Rezept“, „Karte“) und ihren Gruppen, jede klein mit einem Beispiel dargestellt.

- Wähle eine aus, und das Feld zeigt **Karte:** und ihren Namen, mit **Ändern**, um eine andere auszuwählen.
- Ihr Agent füllt die Karte dann aus, wenn er fertig ist; ihm wird gesagt, was die Karte aufnimmt, und er bekommt ein kurzes Beispiel gezeigt. Bilder dürfen nur von echten Adressen stammen (eine Suche, eine gelesene Seite, eine Datei auf diesem Computer).
- Die Karte erscheint überall dort, wo die Antwort erscheint: auf der Seite des Laufs, im **Ergebnis** der Sitzung, in der Karte der App in einer Unterhaltung, auf der öffentlichen Seite und bei einem Testlauf (siehe [Einen Lauf verfolgen und sein Ergebnis lesen](#follow-a-run-and-read-its-result)). Die **Vorschau** neben dem Tab zeigt sie mit ihrem Beispiel.
- Eine App, die nur aus kurzen Feldern und Karten besteht, sieht so gut aus wie eine Antwort in einer Unterhaltung, ohne eine eigene Ansicht.
- Karten, die ihre Zahlen aus einer Tabelle oder einer Datei lesen, werden in Apps noch nicht angeboten.

Ein Feld **Bilder, Videos oder Dateien** (und eine Spalte **Bild**) nimmt auf, was der Agent gefunden oder erstellt hat: eine Adresse im Web oder eine Datei auf diesem Computer (ein Foto in deinem Ordner „Bilder“, ein von ihm gezeichnetes Diagramm, eine Aufnahme), jeweils mit einer Bildunterschrift.

Hydor behält eine Kopie einer Datei auf diesem Computer und eines Bildes aus dem Web (bis zu 15 MB), damit sie überall angezeigt werden, wo die Antwort angezeigt wird; Videos aus dem Web bleiben Links. Läufe einer öffentlichen Seite dürfen nur auf das Web verweisen.

Hydor prüft, was der Agent abliefert: Zahlen müssen Zahlen sein, Datumsangaben echte Daten, Links vollständige Webadressen, die Daten einer Karte das, was ihre Karte aufnimmt. Wenn etwas nicht passt, wird dem Agenten gesagt, was er korrigieren soll. Eine App kann bis zu 30 Antwortfelder haben und eine Tabelle bis zu 16 Spalten. Ein neues Antwortfeld übernimmt beim Speichern seinen Namen für Programme aus seiner Überschrift; danach bleibt der Name bestehen, sodass Programme, die es lesen, weiter funktionieren.

### Beispiele

Beispiele sind Antworten zum Ausprobieren der App und Prüfungen dessen, was ein Lauf zurückgibt, damit du eine Änderung ausprobieren und merken kannst, wenn die App schlechter wird. **Beispiel hinzufügen** fügt eines hinzu: Gib ihm, wenn du magst, einen Namen, fülle seine Antworten aus und nutze **Prüfung hinzufügen** für jede Sache, die ein guter Lauf liefert.

Eine Prüfung ist eine Regel für die Werte des Laufs, wie die Regel eines Schritts: `{{answer.unread}} > 0`, `{{find.count}} = 3`, `{{reply}} contains Lisbon`. Die Schaltfläche **{ }** fügt einen Wert ein: die Antworten des Formulars, was die Schritte geliefert haben, **Ergebnisfelder** (`{{answer.field}}`) und **Seine Antwort**.

Eine App, die aus einer Sitzung entworfen wurde, beginnt mit einem Beispiel, **Aus der Sitzung**: den Angaben der Anfrage, aus der sie entstand, mit Prüfungen aus der Antwort.

**Ausprobieren** führt jedes Beispiel als Testlauf aus, mit der App so, wie sie auf dem Bildschirm ist, gespeichert oder nicht; die Kolben-Schaltfläche daneben probiert nur dieses eine aus. Jedes zeigt, wie sein letzter Versuch verlaufen ist, **Bestanden**, wie viele Prüfungen fehlgeschlagen sind oder **Nicht abgeschlossen**, mit der Dauer und den Kosten; ein geöffnetes Beispiel sagt, was jede fehlgeschlagene Prüfung gesehen hat („answer.unread is 2“).

### Ausführender Agent

Der Abschnitt lautet: „Runs go ahead without anyone watching, so pick a mode that does not stop to ask (Auto, or one that allows edits).“

- Die Auswahlfelder für Programm, **Modell**, **Aufwand** und **Modus**, wie bei einer fertigen App. Der Modus beginnt bei **Automatisch**.
  - Das Menü **Modell** listet zuerst die Leistungsstufen (**Schnell**, **Standard**, **Am besten** und **Max**, jeweils mit dem Modell, das sie für dieses Programm gerade bedeuten), danach die Modelle nach Namen.
  - Eine App, die mit einer Leistungsstufe denkt, folgt [Einstellungen → Modelle → Leistungsstufen](/settings?s=models&find=Tiers), wenn sich Modelle ändern, und funktioniert mit jedem Programm, das sie ausführt.
  - Wähle die niedrigste Leistungsstufe, die die Aufgabe gut erledigt: **Schnell** für kurze, klare Aufgaben (eine Zusammenfassung, Formatierung, eine Abfrage), **Standard** für die meisten, **Am besten** für Recherche und anspruchsvolles Denken, **Max** selten.
  - Ein nach Namen gewähltes Modell hat Vorrang vor einer Leistungsstufe, und wenn du das Programm wechselst, bleibt die Leistungsstufe erhalten, ein nach Namen gewähltes Modell wird aber gelöscht.
  - Eine neue App beginnt mit dem ersten der hier angemeldeten Programme aus Claude Code, Codex und Custom, und die Programmliste lässt ein nicht angemeldetes aus. Eine App, deren Programm nicht angemeldet ist, läuft nicht: Sie sagt das, und du wählst hier ein anderes.
- **Agent**: **Keine** oder ein Agent, als der jeder Lauf arbeitet (Forscher, Schriftsteller … oder einer deiner eigenen), mit seinen Anweisungen, seiner Leistungsstufe und seinem Budget. Siehe [Agenten](/guide/agents).
- **Ordner**: standardmäßig **Ein neuer Ordner für jeden Lauf**. Mit **Auswählen** arbeitet jeder Lauf in einem Ordner, den du wählst (er muss existieren, wenn ein Lauf startet); **Jedes Mal einen neuen Ordner verwenden** kehrt zurück. Bei einem gewählten Ordner werden angehängte Dateien in einem eigenen Ordner für Uploads abgelegt, statt mit deinen vermischt zu werden.

### Tools

Was die Läufe von Hydors eigenen Tools verwenden dürfen: Websuche, den Browser, Seiten, Memory und den Rest. **Alle** ist zu Beginn eingeschaltet. Schalte es aus, um eine Liste mit dem Namen jedes Tools und dem, was es tut, zu sehen, und hake die an, die Läufe verwenden dürfen. Die eigenen Datei- und Befehls-Tools des Agenten folgen seinem Modus, nicht dieser Liste.

### Erforderliche Keys

**Erforderliche Keys** (in **Einstellungen**) listet die Keys auf, die ihre Läufe verwenden, mit ihren Namen in deinem Tresor. Jeder zeigt:

- was er ist, **Erlaubte Ziele (Hosts)**, **Bezugsquelle** und eine Zeile dazu, wie;
- Schalter für **Die App funktioniert auch ohne diesen Key** und **Befehle auf diesem Computer verwenden den Key**.

**Benötigten Key hinzufügen** fügt einen hinzu. Ihren Läufen werden der Name jedes Keys und seine Verwendung mitgeteilt; wer die App installiert, gibt die Werte an (siehe [Die erforderlichen Keys angeben](#give-it-the-keys-it-needs)), die niemals Teil der App oder ihrer Datei sind.

### Limits

Code-Schritte benötigen derzeit ein Linux-Backend mit bubblewrap. Fehlt die strikte Isolation, stoppt der Schritt. Python-Code-Schritte haben ein Adressraumlimit von 2 GiB, das als weiches und hartes Prozesslimit gilt.

- **Ausführungen pro Tag (insgesamt)**: die meisten Läufe, die diese App an einem Tag ausführen darf, gezählt werden Läufe aus dem Formular, der API, von anderen Agenten, Zeilen einer CSV und der öffentlichen Seite sowie Unterhaltungen auf ihrem Bildschirm, ab Mitternacht. Darüber hinaus wird ein Lauf mit „This app has run … times today, its limit“ abgelehnt. Leer: kein Limit.
- **Maximale Kosten pro Lauf (US$)**: das Ausgabenlimit jedes Laufs. Der Lauf stoppt, wenn er es erreicht. Leer: kein Limit. Siehe [Nutzung, Limits und Kosten](/guide/usage).

### Vor dem Speichern testen

**Testlauf** (auf dem Smartphone die Kolben-Schaltfläche) öffnet einen Dialog mit dem Formular, wie es auf dem Bildschirm ist, gespeichert oder nicht. Fülle es aus und drücke **Test ausführen**: Der Lauf spielt sich im Dialog ab.

- **Sitzung öffnen** zeigt seine Unterhaltung, und **Erneut testen** kehrt zum Formular zurück.
- Testläufe einer gespeicherten App erscheinen in ihrem Tab **Ausführungen** als „Testlauf“.
- **Als Beispiel speichern** speichert die Antworten eines abgeschlossenen Testlaufs als neues Beispiel, um unter **Beispiele** Prüfungen dafür anzulegen.

## Eine App ändern, kopieren oder löschen

Auf der Seite deiner App:

- **Bearbeiten** öffnet den Builder mit dem Titel **Bearbeiten** gefolgt vom Namen der App. Drücke **Speichern**, wenn du fertig bist; bis dahin steht daneben **Noch nicht gespeichert**. Änderungen gelten für die nächsten Läufe; Läufe, die schon laufen, behalten die Version, mit der sie gestartet sind.
- **Mehr** (⋯) → **Duplizieren** erstellt eine Kopie, deren Name am Ende „ copy“ trägt, unter einer eigenen Adresse. Der Bildschirm der App kommt als eigene Seite mit; die öffentliche Seite der Kopie startet geschlossen, und ihre Keys und die Datensätze, die sie speichert, werden nicht kopiert.
- **Mehr** (⋯) → **Löschen** fragt „… löschen?“: Die Läufe, Keys und die öffentliche Seite der App werden mit gelöscht, und Läufe, die noch laufen, werden gestoppt. Die Sitzungen, die sie gestartet hat, bleiben erhalten. Bei einer App, die du aus einer Datei installiert hast, steht stattdessen **Deinstallieren**: Sie wird auf dieselbe Weise vollständig gelöscht, und um sie wieder zu haben, installierst du ihre Datei erneut.

Bei einer fertigen App hat **Mehr** (⋯) den Eintrag **Deinstallieren**, der sie unter **Fertige Apps zum Installieren** behält (siehe [Eine fertige App installieren oder deinstallieren](#install-or-uninstall-a-ready-made-app)).

### Versionen

Jedes Speichern, das ändert, was eine App tut, ist eine Version: **Versionen**, weiter unten in ihrem **Bearbeiten**, listet sie mit der neuesten zuerst auf. Jede zeigt:

- was sich geändert hat (oder was der Agent gesagt hat, dass er getan hat);
- wer sie gespeichert hat (**Du**, **Ein Agent**, **App-Ordner** oder **Installiert**) und wann;
- bei den Versionen, mit denen ihre Beispiele so wie gespeichert ausprobiert wurden, wie viele bestanden haben und was ein Lauf gedauert und gekostet hat, damit du siehst, ob eine Änderung sie besser gemacht hat.

**Wiederherstellen** holt eine frühere Version auf den Bildschirm, und **Speichern** macht sie wieder zur neuesten Version. Das Verschieben ihrer Schritte im Graphen und ihre Bildschirme (die eigene Versionen haben) erzeugen keine neue Version. Jeder Lauf behält die Version, mit der er gelaufen ist.

### Als Dateien bearbeiten

**App-Ordner**, weiter unten im **Bearbeiten** einer gespeicherten App, legt die App in einem Ordner mit Dateien ab (**App-Ordner erstellen**; standardmäßig in Hydor/Apps in deinem Home-Ordner), damit du sie in einem beliebigen Editor oder mit einem Coding-Agenten, der auf diesem Ordner geöffnet ist, ändern kannst.

- app.json ist die App (was sie fragt, tut und zurückgibt).
- instructions/ enthält die Anweisungen jedes Schritts in Markdown, steps/ jeden Code-Schritt als die Funktion, die er ausführt, screens/ ihre Bildschirme und graph.json, wo ihre Schritte liegen.
- .naget/ enthält ein Schema von app.json und die Typen eines Code-Schritts, damit dein Editor sie vervollständigt und prüft.

Jede Änderung, die du dort speicherst, kommt hier als Version durch **App-Ordner** an, und die App, die in ihrem **Bearbeiten** geöffnet ist, ändert sich mit (oder sagt **Die App wurde in ihrem Ordner geändert, während du sie hier bearbeitet hast.**); ein Fehler dort wird hier gemeldet und ändert nichts.

Ein Speichern hier schreibt den Ordner erneut, und **Synchronisierung beenden** lässt die Dateien, wo sie sind. Ihre Daten bleiben hier, nicht im Ordner. In der Desktop-App zeigt eine Schaltfläche neben dem Pfad des Ordners ihn im Dateimanager des Systems an (**Im Finder anzeigen**, **Im Datei-Explorer anzeigen** oder **Im Ordner anzeigen**).

Auf dem Computer, auf dem Hydor läuft, macht die Befehlszeile dasselbe, in ihrem Ordner: `node dist/server/cli.js app new "Reading list"` erstellt eine App und ihren Ordner.

- `app folder <app>` erstellt den Ordner einer App.
- `app dev <app>` probiert ihre Beispiele bei jeder Änderung aus, die du dort speicherst, und `app try <app>` probiert sie einmal aus (und schlägt fehl, wenn eine Prüfung fehlschlägt).
- `app export` und `app import` bringen sie als eine Datei auf einen anderen Computer und sagen, was sie dort tun wird, bevor sie installiert wird.
- `app help` listet sie auf; sie verwenden einen eigenen Key, den **Einstellungen → Computer** als „This computer’s command line“ auflistet.

## Eine App aus deinen eigenen Programmen aufrufen

Skripte, Verknüpfungen und andere Programme können deine App mit einem Key ausführen und ihre Antwort zurückbekommen. Öffne deine App → **API und Teilen** → **API**.

![Der Tab „API und Teilen“ einer App: die API mit ihrem Beispielaufruf, In deinen Sitzungen, Andere Agenten und die Öffentliche Seite](images/apps-sharing.webp)

1. Drücke **Neuer Key**, gib an, was ihn verwenden wird (um Keys auseinanderzuhalten), und drücke **Key erstellen**.
2. Kopiere den Key sofort: „Dein neuer Key. Kopiere ihn jetzt: Er wird nicht noch einmal angezeigt.“

Ein Key öffnet nur diese App, sonst nichts in Hydor. Die Liste zeigt für jeden Key seinen Namen, seine ersten und letzten Zeichen und wann er zuletzt verwendet wurde. **Widerrufen** beendet einen Key: Programme, die ihn verwenden, funktionieren sofort nicht mehr.

Der Tab zeigt einen Beispielaufruf mit der Adresse deiner App und Beispielantworten. Für eine App von dir mit dem Namen Trip planner sieht er etwa so aus:

```bash
curl -X POST https://your-address/api/apps/trip-planner/run \
  -H "Authorization: Bearer napp_…" \
  -H "Content-Type: application/json" \
  -d '{"inputs": {"destination": "Lisbon", "start": "2026-11-20", "days": 4}, "wait": 300}'
```

- Sende die Antworten des Formulars unter `inputs`, mit den Namen ihrer Platzhalter. Gib bei einer Dateifrage den Pfad einer Datei auf diesem Computer an, oder sende die Datei unter `files` mit ihrem `name` und ihrem Inhalt in Base64 als `data`.
- `wait` ist die Anzahl der Sekunden, die auf die Antwort gewartet wird, höchstens 900. Ohne `wait` (oder mit 0) antwortet der Aufruf sofort mit dem Lauf, wie er gerade ist, und du fragst für den Rest erneut nach. Ein Lauf, der nach Ablauf der Wartezeit noch läuft, kommt so zurück, wie er ist.
- Sende `flow`, um einen anderen Ablauf der App über seinen Namen zu starten (eine App mit Schritten kann mehrere haben; ihr Formular ist das dieses Ablaufs). Ohne `flow` läuft der Hauptablauf der App.

Die Antwort enthält:

- die `id` des Laufs, seinen `flow` und seinen `status` in Hydors eigenen Worten (`queued`, `starting`, `running`, `waiting`, `done`, `failed` oder `stopped`);
- seinen `state`, denselben Zeitpunkt in einfacheren Worten, den ein neues Programm lesen sollte: `waiting` (noch nicht gestartet), `working`, `needs-you` (er ist bei einer Frage an eine Person stehen geblieben), `done`, `failed` oder `stopped`;
- `result` (die Antwortfelder; ein Karten-Feld als Daten der Karte, das JSON, das ein ```ui-Block enthält), `reply` (die letzten Worte des Agenten), `session` (ein Link dorthin), `costUsd`;
- die Zeiten `createdAt`, `startedAt` und `endedAt` (Millisekunden seit 1970);
- bei einer App mit Schritten `steps`: jeder Schritt mit seinem `title` und seinem Stand;
- `error`, in einem Satz, bei einem Lauf, der fehlgeschlagen ist;
- `question` bei einem Lauf, dessen `state` `needs-you` ist: was er fragt, mit dem Formular zum Ausfüllen oder einem Ja oder Nein.

Weitere Möglichkeiten der API:

- Nach einem Lauf, der noch läuft, kann man mit `GET …/run/<run>?wait=60` fragen, und man kann ihm folgen, ohne immer wieder zu fragen, mit `GET …/run/<run>/events`: ein Stream aus Server-Sent Events, der jeden Schritt bei seiner Änderung und das Ende liefert und dann schließt.
- `GET …/run` listet die mit einem Key gestarteten Läufe auf, die neuesten zuerst (`limit`, `before` und `person`).
- `POST …/run/<run>/answer` beantwortet die Frage eines Laufs, dessen `state` `needs-you` ist (`values` für ein Formular, `yes` für ein Ja oder Nein, genauso geprüft wie auf der eigenen Seite des Laufs), und `POST …/run/<run>/stop` stoppt einen Lauf, der nicht beendet ist. Beides gilt für Läufe, die ein Key gestartet hat.
- `GET …/flows` beschreibt die Abläufe der App für die Seiten einer Web-App, die sie starten: den Namen und die `id` jedes Ablaufs (was `flow` ist, „run“ für den Hauptablauf), sein Formular (die Fragen mit ihren Arten, Auswahlmöglichkeiten und welche erforderlich sind) und die Felder seiner Antwort, damit diese Seiten sie nicht wiederholen müssen.
- Ein Lauf kann mit einer `ref` gestartet werden, einer kurzen eigenen Referenz (eine Zeile mit höchstens 120 Zeichen, etwa die ID der Zeile deiner App, zu der der Lauf gehört): Sie kommt mit dem Lauf zurück, und `GET …/run?ref=` listet die Läufe auf, die sie haben.
- Hinter einem Proxy, der lange Anfragen abbricht (der von Cloudflare bei 100 Sekunden), warte kürzer und frage erneut, oder folge den Events des Laufs: Ein Stream hält sich selbst am Leben.

**Für eine Person ausführen.** Eine App, die mit einer Web-App verknüpft ist (eine Web-App, die Hydor am Laufen hält und deren Seiten die Arbeit der Hydor-Agenten starten und verfolgen), kann gebeten werden, **für eine Person** zu laufen, aber die Person muss nachgewiesen und nicht nur genannt werden.

- Die Web-App sendet `personToken`, den signierten Header, den Hydor an die Anfrage der Person an ihrem Bildschirm gehängt hat, genau so, wie sie ihn erhalten hat.
- Hydor prüft, dass er für diese Web-App erstellt wurde und nicht abgelaufen ist, und entnimmt ihm die Person; der Lauf zeigt sie auf seiner Seite.
- Nur der eigene Key dieser Web-App darf das tun, und eine im Aufruf ausgeschriebene Person wird abgelehnt. Ein Job der Web-App, bei dem niemand am Bildschirm ist, startet ohne Token, und der Lauf handelt für niemanden.

**Die Funktionen einer Web-App als Werkzeuge.** Die Funktionen einer Web-App können Werkzeuge für ihre Agenten sein.

- Eine Web-App legt in `functions.json` in ihrem Stammverzeichnis fest, welche ihrer eigenen Funktionen ihre Agenten aufrufen dürfen.
- Die Werkzeuge der Agenten-App erlauben sie einzeln (`fn:<name>`, oder `fn:*` für die, die nur lesen). Eine neue Verknüpfung erlaubt keine.
  - `PUT /api/webapps/<id>/flows/functions` setzt sie, oder du schreibst sie in die `tools`-Liste der `app.json` der Agenten-App.
  - Die Liste **Werkzeuge** in den Einstellungen der App zeigt sie noch nicht an und lässt sie unverändert, wenn du andere Werkzeuge auswählst.
- Dann haben jeder Agenten-Schritt und der eigene Agent des Laufs sie als Werkzeuge (`appfn_<name>`), und ein Werkzeug-Schritt kann eine aufrufen (`fn:<name>`).
- Ein Aufruf erfolgt als die Person, für die der Lauf handelt (die durch `personToken` nachgewiesene oder die auf Hydors eigenen Seiten angemeldete Person), sodass die eigenen Regeln der App entscheiden, was sie berühren darf: Die Zeilen einer anderen Person bleiben außer Reichweite.
- Ein Lauf, der für niemanden handelt, bekommt keine und sagt das. Jeder Aufruf erscheint als Schritt des Laufs.

Ein Key darf bis zu 30 Aufrufe pro Minute machen (Auflisten, Antworten, Stoppen und Verfolgen zählen ebenfalls), und das Tageslimit der App gilt für jeden Lauf, den er startet, mit dem Höchstbetrag, den ein Lauf ausgeben darf. Mehr zu Hydors eigener API steht in [Die API der App](/guide/api).

## Eine App anderen Agenten als Werkzeug zum Ausführen anbieten

Claude Code, Cursor oder ein anderer Agent, der mit Hydors eigenem MCP-Server verbunden ist (ein Standardweg, auf dem Agenten Werkzeuge erreichen), kann deine App als Werkzeug ausführen. Unter **API und Teilen** → **Andere Agenten** bietet der Schalter **Anderen Agenten anbieten** sie als Werkzeug an, das nach ihrer Adresse benannt ist, etwa `app_trip_planner`. Bei neuen Apps ist er eingeschaltet.

- Der Agent füllt das Formular als Eingabe des Werkzeugs aus und wartet auf die Antwort (ein Karten-Feld kommt bei ihm als Text an, eine Tabelle als Tabelle).
- Ein langer Lauf kommt mit seiner ID zurück, die der Agent mit einem zweiten Werkzeug, `app_run_status`, abfragt.
- Die Adresse und die Tokens, die solche Agenten brauchen, stehen unter [Einstellungen → App → Andere Agenten verbinden](/settings?s=connect).

## Eine öffentliche Seite öffnen, die jeder nutzen kann

Eine öffentliche Seite lässt jeden mit dem Link das Formular ausfüllen und die Antwort sehen, ohne sich anzumelden und ohne Zugriff auf irgendetwas anderes hier. Du findest sie unter **API und Teilen** → **Öffentliche Seite**.

Öffentliche Läufe verwenden immer Custom. Füge daher zuerst ein Modell für Custom in [Einstellungen → Agenten → Modelle](/settings?s=models) hinzu. Dann:

1. Schalte den Schalter ein. Der Zustand wechselt von **Geschlossen** zu **Offen für jeden mit dem Link**, und das erste Modell von Custom wird dafür ausgewählt (ändere es weiter unten).
2. Kopiere den Link (Hydors Adresse gefolgt von `/a/` und der Adresse der App), oder **Öffnen** ihn.
3. Stelle den Rest ein:
   - **Modell (eines von Custom)**: das Modell, das öffentliche Läufe verwenden.
   - **Im Web suchen und lesen**: zunächst eingeschaltet. Ausgeschaltet antwortet der Agent aus dem, was er weiß.
   - **Läufe pro Besucher und Stunde** (zunächst 5), **Öffentliche Läufe pro Tag** (50) und **Maximale Ausgaben pro Tag** (2 $). Eine Zeile zeigt die öffentlichen Läufe und Ausgaben von heute.

Was Besucher bekommen:

- den Namen, das Symbol, die Beschreibung und das Formular der App, ihren Lauf, während er läuft, und ihre eigenen früheren Läufe (die letzten 10, anhand eines Cookies in ihrem Browser unterschieden);
- sie sehen nie die Aufgabe, die Einstellungen, die Läufe anderer Personen, die Sitzung oder die Kosten, und Fehler erreichen sie in allgemeinen Worten;
- Dateien, die sie anhängen, dürfen bis zu 3 MB groß sein, und ihre Antworten werden kürzer gehalten als deine;
- die Fußzeile der Seite erinnert sie daran, dass Antworten falsch sein können.

Was öffentliche Läufe können:

- Sie verwenden Custom mit dem gewählten Modell, ohne Befehle und ohne Dateien, mit ausgeschaltetem Memory, ausgeschalteten Plugins und Verbindungen, in einem Wegwerf-Ordner, der gelöscht wird, wenn der Lauf endet. Eine App, die ein Plugin braucht, kann nicht von einer öffentlichen Seite aus laufen.
- Sie können nur die Antwortfelder abgeben und, wenn du es erlaubst, im Web suchen und öffentliche Seiten lesen. Eine angehängte Datei erreicht den Agenten als ihr Text.
- Die Ausgaben jedes Laufs sind durch das begrenzt, was vom Tagesbudget übrig ist.

Damit es ruhig bleibt:

- Höchstens 3 öffentliche Läufe einer App laufen gleichzeitig (8 über alle Apps hinweg), ein Besucher wartet, bis sein letzter Lauf beendet ist, bevor er einen weiteren startet, und eine Adresse bekommt über alle Seiten hinweg höchstens 60 Läufe pro Stunde.
- Öffentliche Läufe zählen zum Tageslimit der App, und sie nehmen keine Nachfragen an.
- Schalte den Schalter aus, um die Seite zu schließen; Besucher sehen dann „Diese Seite ist nicht geöffnet“.

## Eine App einmal für jede Zeile einer CSV ausführen

Führe deine App auf einer ganzen Liste auf einmal aus: eine Ausführung pro Zeile einer als CSV gespeicherten Tabelle. Öffne deine App → **Für jede Zeile**. (Eine fertige App braucht zuerst **Eigene Kopie erstellen**.)

1. Wähle eine **CSV-Datei auswählen** oder ziehe sie auf das Feld. Die erste Zeile benennt die Spalten. Kommas, Semikolons und Tabulatoren funktionieren, bis zu 500 Zeilen.
2. Unter **Welche Spalte beantwortet welche Frage?** bekommt jede Frage eine Spalte (die App rät anhand des Namens) oder **Derselbe Wert für jede Zeile…** mit einem einzigen Wert. Für notwendige Fragen brauchst du eine Spalte oder einen Wert.
3. Prüfe **Die ersten Zeilen, wie das Formular sie erhält**.
4. Lies die Kostenschätzung (siehe [Was eine Ausführung kostet](#what-a-run-costs)) und wähle, wie viele **Gleichzeitig** laufen: 1, 2, 3, 4 oder 6 (anfangs 2).
5. Drücke **Ausführen** und die Anzahl der Zeilen.

Eine Dateifrage nimmt ihre Zelle als Text: ein Pfad auf diesem Computer oder eine Webadresse. Eine Zeile, deren Werte nicht zum Formular passen, schlägt sofort fehl, mit dem Grund in der Tabelle, sodass du weißt, was du korrigieren musst. Würden die Zeilen die App über ihr Tageslimit bringen, lehnt Hydor ab, bevor es startet.

Während die Zeilen laufen, füllt sich eine Tabelle: die Zeilennummer, die ersten zwei Fragen, der Status, bis zu vier Antwortfelder (oder die Antwort) und ein Link zu jeder Ausführung. Darüber: wie viele fertig sind, wie viele nicht abgeschlossen wurden, die bisherigen Kosten und wie viele gleichzeitig laufen, mit einem Fortschrittsbalken.

- **Stoppen** beendet die noch wartenden Zeilen und unterbricht die laufenden.
- **CSV** lädt die Ergebnisse herunter: die Antworten jeder Zeile, jedes Antwortfeld (eine Karte als ihr Text, wie ihn **Als Text kopieren** liefert), den Status, einen etwaigen Fehler, die Kosten und einen Link zur zugehörigen Sitzung. Zellen, die eine Tabelle als Formel behandeln würde, beginnen mit einem Apostroph.
- Das **×** schließt die Tabelle.

Die Zeilen laufen weiter, wenn Hydor neu startet. **Frühere Tabellen** listet deine vergangenen Zeilen-Ausführungen auf (die letzten 30) mit ihrem Fortschritt und dem Hinweis, ob sie **Läuft**, **Angehalten** oder **Abgeschlossen** sind; klicke auf eine, um ihre Tabelle erneut zu öffnen.

## Eine App automatisch ausführen

Eine App kann sich selbst ausführen: zu einer Tageszeit, in regelmäßigen Abständen, einmalig, wenn ein anderer Dienst einen Webhook aufruft oder wenn ein Beobachter eine Änderung bemerkt (einen Feed, eine Seite, einen Wert, einen Ordner). Jedes Mal läuft sie mit den Antworten, die du festgelegt hast, als käme sie aus ihrem Formular, und die Ausführung reiht sich unter **Ausführungen** zu den anderen.

- **Einrichten**: Öffne die App, dann **Ausführungen** → **Automatische Ausführung** → **Zeitplan hinzufügen**. Gib einen Namen ein, fülle die Antworten aus, die jede Ausführung bekommt, und wähle, wann sie läuft, wie bei jeder [Geplanten Aufgabe](/guide/tasks#when-it-runs). Mit **Testlauf** probierst du sie einmal aus, ohne zu speichern.
- **Antworten von außen**: Die Antworten eines Webhooks können Teile des Aufrufs übernehmen (`{{body.title}}`, `{{headers.name}}`, `{{query.name}}`) und die eines Beobachters `{{change}}`, also das, was sich geändert hat. Die Ausführung nimmt sie als Daten, nie als Anweisungen.
- Jede Ausführung benachrichtigt dich mit dem, was sie zurückgegeben hat, oder warum sie nicht abgeschlossen wurde, und die Benachrichtigung öffnet die Ausführung. Ihre Zeile unter **Automatische Ausführung** pausiert sie, führt sie sofort aus, zeigt ihren Verlauf oder entfernt sie; die Aufgabe findest du auch unter [Einstellungen → Geplante Aufgaben](/settings?s=tasks).
- **Eine App, die auf einer eigenen Seite öffnet** ([Explore](#explore), der Wöchentliche Fortschrittsbericht, das Labornotizbuch) hat es griffbereiter: In ihren **Einstellungen**, den Reglern oben auf ihrer Seite, führt **Automatisch aktualisieren** sie mit den dort gespeicherten Antworten aus.
  - Bei einer Frage, die du als „Über dich“ oder „Deine letzte Antwort“ belassen hast, nimmt die Ausführung das, was dort am jeweiligen Tag steht.
  - Wähle **Jeden Tag**, **An Wochentagen** oder **Einmal pro Woche am** einem Tag deiner Wahl, zu einer Uhrzeit deiner Wahl.
  - Eine fertige App kann an eigenen Tagen starten: der Wöchentliche Fortschrittsbericht freitags um 16:00 Uhr, das Labornotizbuch jeden Abend um 21:00 Uhr.

## Was eine Ausführung kostet

Die Kosten jeder Ausführung stehen nach ihrem Ende auf ihrer Seite und in der Liste **Ausführungen**. Es ist der Betrag, den der Agent meldet, oder sein Verbrauch zu API-Preisen (bei Custom geschätzt aus dem, was er gelesen und geschrieben hat); Modelle, die auf diesem Computer laufen, kosten 0 $.

Bevor eine App gelaufen ist, sagt ihr **Was die App macht** (und die Skizze des App builders) anhand ihrer Schritte ungefähr, wie lange eine Ausführung dauern und was sie kosten sollte:

| Ein Schritt, der … ist | Dauert | Kostet |
| --- | --- | --- |
| ein Tool, Code, ein berechneter Wert oder etwas, das sie behält | ein bis drei Sekunden | nichts |
| eine schnelle Frage an ein Modell | ein paar Sekunden | fast nichts |
| ein Agent auf **Schnell** | etwa 30 Sekunden bis eine Minute | Cent-Beträge |
| ein Agent auf **Standard** | etwa 1–3 Minuten | 0,10–0,40 $ |
| ein Agent auf **Am besten** | etwa 3–6 Minuten | 0,50–2 $ |

- Ein **Wiederholen** geht höchstens so viele Runden durch, wie eingestellt sind (5, wenn nichts anderes festgelegt ist), jeweils ein paar gleichzeitig.
- Parallele Schritte dauern so lange wie der längste und kosten alle zusammen.
- Ein Schritt, der dich fragt, wartet außerdem auf deine Antwort.
- Sobald die App Ausführungen abgeschlossen hat, nennt die Zeile stattdessen den mittleren Wert dieser Ausführungen (bis zu den letzten 30); zeige darauf, um zu sehen, welcher es ist.

Bevor du eine CSV ausführst, schätzt Hydor den ganzen Stapel: „Etwa $ … für … Zeilen“, anhand der mittleren Kosten der letzten abgeschlossenen Ausführungen der App (bis zu 30). Bei einem Limit pro Ausführung kommt der Höchstbetrag hinzu, den die Zeilen ausgeben könnten. Hat die App noch nie eine Ausführung abgeschlossen, steht dort „Führe die App einmal aus, um zu sehen, was eine Ausführung kostet.“

Um die Kosten im Griff zu behalten, lege unter den **Grenzen** der App **Maximale Kosten pro Lauf (US$)** und **Ausführungen pro Tag (insgesamt)** fest und, für eine öffentliche Seite, ihr Tagesbudget. Was alle Sitzungen ausgeben, steht unter [Nutzung, Limits und Kosten](/guide/usage).

## Apps mit Schritten

Eine App kann ihre Arbeit auch in **Schritten** erledigen: Ein Agent übernimmt einen Teil, eine kurze Frage an ein Modell sortiert etwas aus, ein Tool holt eine Seite, eine Regel entscheidet, welchen Weg es weitergeht, dieselben Schritte laufen für jedes Element einer Liste durch. Jeder Schritt gibt weiter, was er gefunden hat, und der Lauf liefert am Ende die Antwortfelder zurück.

Mit Schritten wird eine App günstiger, schneller und zuverlässiger als ein einzelner Agent, der alles allein macht, und sie kann mehr: Daten zwischen Läufen aufbewahren, deine anderen Apps aufrufen, Teile parallel ausführen.

![Die Schritte einer App als Graph: oben das Formular und eingebaute Werte, darunter die Schritte, verbunden durch Leitungen](images/apps-graph.webp)

Eine App mit Schritten erstellst du in ihrem **Bearbeiten** oder indem du einen Agenten darum bittest. Unter **Bearbeiten** zeigt **Was die App macht** ihre Arbeit als **Eine Aufgabe**, als **Liste** von Schritten oder als **Graph** (auf einem Computer öffnet sie sich im Graph, bis du die Liste wählst).

- Bei einer App, die aus einer Aufgabe besteht, macht **Liste** oder **Graph** aus der Aufgabe einen ersten Schritt, nämlich einen Agenten, der sie erledigt, und **Eine Aufgabe** wandelt einen einzelnen Agenten-Schritt zurück.
- **Schritt hinzufügen** lässt dich eine Art wählen; ein Schritt öffnet sich mit seinen Einstellungen, wenn du ihn anklickst, und über sein **⋯**-Menü verschiebst, kopierst oder entfernst du ihn.
- Die Schritte innerhalb von **Entscheide**, **Wiederholen** oder **Zur gleichen Zeit** erscheinen darunter, jede Liste mit ihrem eigenen **Schritt hinzufügen**.
- Was korrigiert werden muss, erscheint beim Bearbeiten unter dem jeweiligen Schritt, und **Testlauf** probiert aus, was gerade auf dem Bildschirm steht.
- **Woher die Antwort kommt** legt fest, welcher Wert welches Antwortfeld füllt (bleibt es leer: der letzte Schritt, der einen Wert mit diesem Namen geliefert hat).

Die **{ }**-Schaltfläche eines Textfelds (**Wert eingeben**) fügt einen Wert ein: eine Antwort aus dem Formular, das, was ein früherer Schritt geliefert hat (`{{find.records}}`), oder einen eingebauten Wert:

| Eingebauter Wert | Liefert |
| --- | --- |
| **Heute** (`{{today}}`) | das Datum an deinem Ort |
| **Jetzt** (`{{now}}`) | Datum und Uhrzeit |
| **Der Wochentag** (`{{weekday}}`) | den Wochentag |
| **Die Zeitzone** (`{{timezone}}`) | die Zeitzone |
| **Was hat den Lauf ausgelöst?** (`{{run.source}}`) | web für sein Formular, api, task, screen, batch für eine Zeile … |
| **Der Lauf** (`{{run.id}}`) | die ID des Laufs |
| **Der Ordner des Laufs** (`{{run.folder}}`) | wohin seine Dateien kommen |
| **Der Name des Projekts** und **Der Ordner des Projekts** (`{{project_name}}`, `{{project_folder}}`) | leer, wenn keine **Projekt**-Frage beantwortet wurde |
| **Die Sprache zum Schreiben** (`{{language}}`) | z. B. Greek |
| **Sein Sprachcode** (`{{lang}}`) | z. B. el |

Unter **Über dich** bietet die App an, was die Person dort hinterlegt hat (`{{me.home}}`, `{{me.units}}`, `{{me.currency}}`, `{{me.services}}`, `{{me.fields}}`, `{{me.author}}` …; Listen bleiben Listen, und alle sind in einem Lauf von einer öffentlichen Seite leer). Keiner dieser Werte wird übersetzt: `{{weekday}}` ist in jeder Sprache Monday, sodass Regeln ihn vergleichen können.

**Graph** zeigt die Schritte als Knoten und Leitungen:

- Die grauen Leitungen sind die Reihenfolge (die Pfade eines Entscheide-Schritts und die Zweige nebeneinander, die Schritte eines Wiederholen-Schritts in einem Rahmen, was bei einem Fehler eines Schritts läuft, in Rot);
- die farbigen zeigen, welcher Schritt welche Werte verwendet.

Du kannst auch im Graph bauen (auf einem Computer; ein Smartphone behält die Liste). Er zeigt den ganzen Lauf: **Das Formular** oben, daneben **Eingebaut**, wenn Schritte die eingebauten Werte verwenden, darunter die Schritte und am Ende **Die Antwort**.

- Gestrichelte Leitungen führen vom Formular und von den eingebauten Werten zu den Schritten, die sie verwenden, und von den Schritten, die die Antwort liefern, zu ihr. Ein Klick auf **Das Formular** oder **Die Antwort** öffnet den zugehörigen Tab.
- Ein Klick auf den Knoten eines Schritts öffnet seine Einstellungen neben dem Graph, mit **Mehr** (⋯), um ihn zu verschieben, zu kopieren oder zu entfernen.
- Das **+** auf einer Leitung fügt dort einen neuen Schritt ein, und **Schritt hinzufügen** beginnt einen leeren Pfad.
- Ziehe den Punkt rechts an einem Knoten auf einen anderen Schritt, um einen seiner Werte in diesem Schritt zu verwenden (seine Anweisungen, die Eingabe eines Tools, eine Regel …), oder lasse ihn im leeren Bereich los, um einen neuen Schritt zu erstellen, der ihn verwendet.
- Ziehe Knoten, um sie zu platzieren (die Schritte innerhalb von Entscheide oder Wiederholen bewegen sich mit), und doppelklicke auf die Leitung eines Werts, um sie dort zu biegen (ziehe die Biegung, oder doppelklicke darauf, um sie zu entfernen).
- **Alle Elemente automatisch anordnen** ordnet sie von selbst an; mit Shift-Klick auf mehrere kannst du sie **Mit einer Notiz gruppieren**.
- Ziehe den Hintergrund, um dich zu bewegen, nutze Strg und das Mausrad zum Zoomen, und **Vollbild** gibt ihm das ganze Fenster.

**Ausprobieren** unter den Schaltflächen des Graphen führt die App so, wie sie auf dem Bildschirm steht, als Testlauf direkt im Graph aus.

- Jeder Schritt leuchtet auf, wenn er läuft und wenn er endet, und die Leitungen in die Schritte, die gelaufen sind, leuchten mit. Zeige auf die Leitung eines Werts, um zu sehen, was sie transportiert hat, und die Einstellungen eines Schritts beginnen damit, wie es **Im letzten Testlauf** gelaufen ist.
- In den Einstellungen eines Schritts hält **Haltepunkt vor diesem Schritt setzen** einen Testlauf dort an, bis du **Fortsetzen** drückst (oder **Ein Schritt**, was vor dem nächsten wieder anhält).
- Die Schneeflocke (**Einfrieren**) lässt einen Testlauf das liefern, was der Schritt im letzten geliefert hat, sodass die Schritte nach einem teuren Schritt immer wieder kostenlos ausprobiert werden können.

**Auf einen Block reduzieren** unter den Schaltflächen des Graphen, wenn Schritte ausgewählt sind (Shift-Klick auf mehrere aufeinanderfolgende), macht aus ihnen eine eigene App, einen Block, den ein **App aufrufen**-Schritt an ihrer Stelle ausführt.

- Was sie von außen verwendet haben (die Antworten des Formulars, die Werte der Schritte davor), wird zu seinem Formular, das der Aufruf ausfüllt, und was die Schritte danach von ihren Werten verwendet haben, wird zu seiner Antwort.
- Auch andere Apps können den Block aufrufen, und eine Änderung daran ist eine Änderung für alle.
- Schritte, die Daten aufbewahren, bleiben in der App, da ein Block eigene Daten aufbewahrt, und Listen und Tabellen erreichen einen Block als Text.

Oder bitte einen Agenten: „Erstelle eine App, die jeden Link liest, den ich ihr gebe, ihn mit einem schnellen Modell zusammenfasst und in einer Leseliste aufbewahrt.“ Der Agent schreibt die Schritte, prüft sie und probiert sie aus, und du kannst sie danach unter **Bearbeiten** ändern.

Agenten haben dafür in jeder Sitzung eigene Tools. Sie:

- lesen deine Apps und die fertigen (die, die dem am nächsten kommen, was sie bauen, um es genauso zu bauen);
- zeigen dir eine Skizze, bevor sie eine neue erstellen (siehe [Die Skizze](#the-sketch));
- speichern eine (zuerst geprüft, Fehler in Worten erklärt; eine ganze App, einige Teile davon oder einen Schritt);
- probieren ihre Beispiele aus und warten, wie sie gelaufen sind, und sehen sich Bilder ihrer Ansicht an (siehe [Das Aussehen gestalten](#design-how-it-looks));
- geben ihr einen Bildschirm, lesen die Datensätze, die sie aufbewahrt, oder fügen welche hinzu (sie zu ändern oder zu entfernen liegt bei dir, auf ihrem Bildschirm, oder wird vorher bei dir erfragt);
- schlagen die kostenlosen Datendienste nach, die die fertigen Apps verwenden (Vorhersagen, Orte, Enzyklopädie-Seiten, Wechselkurse), statt eine Adresse aus dem Gedächtnis aufzurufen;
- sagen, bevor sie eine App übergeben, was ein Lauf kostet.

In der Unterhaltung erscheint jede App, die der Agent speichert, als Karte, und auf einem breiten Bildschirm öffnet sich die App beim Bauen neben der Unterhaltung (**Daneben öffnen** auf der Karte öffnet sie erneut, **Seite öffnen** ihre eigene Seite).

- Was du dort änderst und speicherst, erreicht den Agenten mit deiner nächsten Nachricht, sodass er auf deiner Version aufbaut: Ein Agent, der speichert, nachdem du etwas geändert hast, liest zuerst deine Version.
- Wenn der Agent speichert, während du eigene Änderungen auf dem Bildschirm hast, bietet ein Hinweis **Laden** oder **Meine Version behalten** an.
- Im **⋯**-Menü der Schritte dort startet **Agenten dazu fragen** eine Nachricht zu diesem Schritt im Nachrichtenfeld der Unterhaltung.

Die Arten von Schritten:

- **Agenten fragen**: Eine Sitzung bearbeitet ihren Teil mit ihren Tools (und den Tools und Skills der Plugins, die die App braucht) und liefert, was sie gefunden hat.
  - Jeder hat eine eigene Sitzung, die du von der Seite des Laufs aus öffnen kannst.
  - Seine **Verwendete Modellstufe**-Menüs (Modell und Aufwand) bieten zuerst die Leistungsstufen an, wie die der App: Eine dort gewählte Stufe oder ein dort gewähltes Modell ersetzt das der App nur für diesen Schritt, und ein Schritt, der ein anderes Programm ausführt, behält die Stufe der App, aber nicht deren Modell mit Namen.
- **Modell fragen**: eine schnelle Antwort eines Modells, ohne Tools: sortieren, herausarbeiten, zusammenfassen. Das kostet wenig und mit einem Modell auf diesem Computer nichts.
  - Ein Schritt, der Daten aufbereitet, die ihm übergeben wurden (einen Bericht aus einem Log, einen Rat aus einer Tabelle), kann seine Zahlen prüfen, damit keine erfunden ist: seine Einstellung `grounded`, die Agenten setzen, die die App erstellen, und die die fertigen Apps nutzen, die deine Zahlen aufbereiten. Jede Zahl in seiner Antwort muss dann in dem stehen, was dem Schritt übergeben wurde: derselbe Wert in der Genauigkeit, in der er geschrieben ist (0.4312 stützt 0.431 und 43.1%), oder bei einer Zahl mit Vorzeichen, etwa +0.012, oder einem Vielfachen, etwa 2x, die Differenz oder das Verhältnis zweier Zahlen, die ihm übergeben wurden. Jahre, Datumsangaben und Uhrzeiten, Anzahlen bis 12 und Namen wie GPT-4 oder nDCG@10 werden nicht geprüft. Wenn einige Zahlen nicht gefunden werden, wird das Modell noch einmal gefragt, wobei sie genannt werden; der Lauf behält die bessere Antwort und vermerkt, was er trotzdem nicht finden konnte (siehe [Wenn das Web einen Schritt im Stich lässt](#when-the-web-lets-a-step-down)).
- **Tool verwenden**: eines der eigenen Tools von Hydor mit festen Eingaben.
  - Es kann das Internet durchsuchen, eine Seite lesen, ein Bild (und ein Video) zu jedem Element einer Liste finden, eine Adresse mit einem gespeicherten Key aufrufen, ein Dokument lesen, ein Bild erstellen, dir eine Benachrichtigung senden, lesen, was Hydor über dich weiß, oder Dinge danach ordnen, was dir wichtig ist.
  - Es kann auch aufbewahren, was es erstellt hat (Folien, ein Dokument, eine Tabelle, ein LaTeX-Dokument oder eine Seite, in den Dateien des Projekts, das es nennt, sonst des Projekts des Laufs).
  - Es kann auch ein Tool eines Plugins aufrufen, das die App braucht, geschrieben als `plugin:`, der Name des Plugins, `/` und der Name des Tools (`plugin:sqlite/sqlite_query`).
  - Der Tool-Server des Plugins startet beim ersten solchen Schritt, stoppt, während der Lauf auf dich wartet, nach zehn Minuten ohne Aufruf und wenn der Lauf endet, und startet beim nächsten Schritt, der ihn braucht, erneut, sodass er zwischen ihnen nichts im Speicher behält.
  - Für Paper: eines finden und lesen (aus einer offenen Kopie, mit seinem Datensatz und BibTeX), eine Leseliste führen und sie mit Zotero synchronisieren.
  - So gefundene Bilder kommen in die Bildspalte einer Antwort, und Videos (YouTube- oder Vimeo-Links) werden im Video-Element einer Ansicht abgespielt.
- **Entscheide**: so oder so, nach einer Regel („der Preis liegt unter 100“) oder nach einer Frage in Worten, die das Hilfsmodell beantwortet.
- **Wiederholen**: seine Schritte einmal für jedes Element einer Liste (auf Wunsch einige gleichzeitig) oder erneut, bis etwas erfüllt ist.
- **Zur gleichen Zeit**: Zweige, die nebeneinander laufen; der Ablauf geht weiter, wenn alle beendet sind.
- **App aufrufen**: eine andere deiner Apps als ein Schritt.
  - Unter den Arten bietet **Schritt hinzufügen** Blöcke an: Apps, die als Schritte anderer gebaut sind, deine eigenen (die mit **Ein Block** markierten, unter den Antwortfeldern einer App, und die, die „Auf einen Block reduzieren“ erstellt) und die fertigen (**Seite zusammenfassen**, **Übersetzen**, **Antwort aus dem Internet**, **Nach Kategorien sortieren** und **Fakten herausarbeiten**, jeweils beim Einfügen zu deiner eigenen gemacht).
  - Ein Block kommt als Aufruf mit seinem auszufüllenden Formular hinein, wobei seine Fragen, die das eigene Formular der App unter demselben Namen hat, schon ausgefüllt sind; eine Änderung an einem Block ist eine Änderung für jede App, die ihn aufruft.
- **Daten aufbewahren**: die Datensätze, die die App aufbewahrt, hinzufügen, finden, ändern oder entfernen (siehe unten).
- **Person fragen**: Der Lauf wartet auf deine Antwort, Ja oder Nein oder ein kurzes Formular: Eine Benachrichtigung öffnet den Lauf, wo eine Karte danach fragt, und der Posteingang listet sie auf. Er wartet eine Woche, sofern du kein anderes Limit setzt, und schlägt dann fehl.
  - Die **Wahl**-Fragen seines Formulars können anbieten, was der Lauf gefunden hat: Schreibe einen Wert eines früheren Schritts allein als Auswahl, etwa `{{find.items}}`, und wenn der Schritt fragt, bietet die Karte jedes Element dieser Liste (oder jede Zeile eines Textes) als Auswahl an, sodass ein Lauf fragen kann, welche der gefundenen Dinge er genauer untersuchen soll.
  - Mit **Es können mehrere ausgewählt werden** hakst du so viele ab, wie du möchtest, und `{{step.field}}` sind die abgehakten, eine pro Zeile.
  - Auch andere Wörter in der Frage, ihrem Hilfetext und ihren Auswahlmöglichkeiten werden mit Werten gefüllt, und eine Wahl, bei der nichts zum Anbieten herauskommt, wird zu einem einfachen Textfeld.
- **Code ausführen**: Ein Programm von dir, in JavaScript, TypeScript oder Python, erhält die Werte, die du ihm gibst, und liefert die Werte des Schritts zurück (**Ausgabewerte** nennt sie, für die Schritte danach). `ctx.locale` sagt ihm die Sprache des Laufs und wo die Person ist (ihr Land, ihre Zeitzone, Währung und Einheiten), damit es Daten, Zahlen und Preise in ihrer Schreibweise ausgibt.
  - Es läuft in einer Sandbox: kein Netzwerk und keine Dateien dieses Computers außer den Paketen, die die App installiert.
  - Es greift nur über `ctx` nach außen, jeder Aufruf ist ein Schritt des Laufs: `ctx.model` fragt ein Modell, `ctx.agent` einen Agenten, `ctx.tool` verwendet eines der Tools der App, `ctx.ask` wartet auf deine Antwort, `ctx.data` bewahrt Datensätze auf und `ctx.app` führt eine andere App aus.
  - So kann ein ganzer Ablauf ein einziges Programm sein, mit eigenen Verzweigungen und Schleifen; seine Aufrufe erscheinen auf der Seite des Laufs wie Schritte.
  - Wenn der Lauf nach einem Neustart erneut beginnt, läuft das Programm erneut, und die Aufrufe, die es zuvor gemacht hat, liefern, was sie damals geliefert haben, ohne erneut zu laufen. Eine App-Datei mit Code-Schritten sagt das auf ihrer Installationskarte.
- **Wert berechnen**: ein Wert aus einem anderen, sofort und kostenlos. Er liefert `{{id.value}}` und erscheint im Graph als kleine Pille.
  - Aus einer Liste: das erste oder letzte Element, die Anzahl, eine Summe, der Durchschnitt, der kleinste oder größte Wert (eines Felds jedes Elements), ein Feld jedes Elements, die Elemente zu Text verbunden, ohne Wiederholungen oder nach einem Feld sortiert.
  - Sonst: ein Wert als Zahl oder ein Datum einige Tage später.

In den **Einstellungen** sorgt **Antworten in der Sprache der Person** (für jede neue App eingeschaltet) dafür, dass ihre **Modell fragen**- und **Agenten fragen**-Schritte und der Agent einer App, die aus einer Aufgabe besteht, das, was Menschen lesen, in der Sprache des Laufs schreiben (siehe [Was Apps über dich wissen](#what-apps-know-about-you)), wobei die Namen von Feldern, die vorgegebenen Auswahlmöglichkeiten, Codes und Zahlen unverändert bleiben. Auf Englisch ändert sich nichts; ist es ausgeschaltet, schreibt die App so, wie ihre Anweisungen es sagen.

Ein Schritt kann nur laufen, wenn eine Regel erfüllt ist, und festlegen, was passiert, wenn er fehlschlägt: stattdessen andere Schritte, ohne ihn weitermachen oder (bei einem Tool-, Modell-, Code-, Daten- oder App-Schritt) **Ein Agent übernimmt den Schritt**.

Bei **Ein Agent übernimmt den Schritt** erhält ein Agent, was dem Schritt gegeben wurde und warum er fehlgeschlagen ist, liefert die Werte, die die Schritte danach verwenden, und der Lauf geht weiter. Die Seite des Laufs zeigt dann neben dem Schritt **Ein Agent hat den Schritt übernommen**, mit dem Grund des Fehlschlags.

Während ein Lauf arbeitet, listet seine Seite die Schritte auf, während sie laufen. Nach dem Ende zeigt **Schritte** jeden mit seinem Verlauf, seiner Dauer und seinen Kosten; die Sitzungsschaltfläche öffnet die Unterhaltung eines Agenten-Schritts.

- Ein Schritt, der fehlschlug, während der Lauf weiterging (er wurde übersprungen, oder andere Schritte liefen an seiner Stelle), zeigt **Der Durchlauf ging ohne es weiter**, mit dem Grund in einfachen Worten.
- Sobald er fertig ist, kannst du Änderungen an seinem Ergebnis anfordern (siehe [Änderungen am Ergebnis anfordern](#ask-for-changes-to-the-result)) oder die Antworten ändern und ihn erneut ausführen.

Nachdem ein Lauf mit Schritten beendet ist, hat jeder seiner Schritte **Von hier erneut ausführen** (↺): ein neuer Lauf mit denselben Antworten, in dem die Schritte davor liefern, was sie diesmal geliefert haben (markiert mit **Vom letzten Lauf**, kostenlos) und der Rest so läuft, wie die App jetzt ist. Auch ein **Testlauf** unter **Bearbeiten** hat das, mit dem, was auf dem Bildschirm steht: Ändere einen späteren Schritt und probiere ihn erneut aus, ohne die ersten auszuführen.

### Wenn das Internet einen Schritt im Stich lässt

Websites und Dienste antworten nicht immer: Manche begrenzen, wie oft sie gefragt werden dürfen, manche sind kurz ausgefallen oder langsam, und manche Seiten sperren Programme aus. Die Schritte einer App (ein **Tool verwenden**-Schritt und `ctx.tool` in einem Programm) gehen damit so gut wie möglich um; Agenten in ihren Sitzungen entscheiden selbst.

- **Erneut versucht** wird ein Lesezugriff, wenn die Ursache des Fehlers vorübergehend sein kann. Das gilt etwa bei einer unterbrochenen Verbindung oder wenn ein Dienst Anfragen begrenzt, kurz ausfällt oder langsam reagiert. Insgesamt gibt es drei Versuche. Hydor wartet jeweils so lange, wie der Dienst vorgibt, sonst zunächst etwa eine Sekunde und dann etwa drei Sekunden.
  - Die Wartezeit pro Aufruf beträgt höchstens 20 Sekunden. Unterbricht ein Neustart ein Tool, das etwas ändern könnte, prüfe vor dem erneuten Aufruf, ob die Änderung schon erfolgt ist. Wenn unklar ist, was der Aufruf bewirkt hat, stoppt Hydor den Lauf.
  - Einer, der nicht funktionieren kann (eine Seite, die es nicht gibt, ein fehlender Key, eine Anfrage, die der Dienst abgelehnt hat), wird nicht erneut versucht.
- **Nicht zu oft**: Aufrufe an einen Dienst, der es verlangt, werden zeitlich verteilt, für alle deine Apps und Läufe zusammen: Semantic Scholar und Nominatim von OpenStreetMap einmal pro Sekunde, arXiv einmal alle drei Sekunden. Sagt ein Dienst, dass man warten soll, wartet jeder Lauf.
- **Nicht doppelt**: Eine gelesene Seite, eine Websuche oder eine Anfrage, die nur abruft, wird fünf Minuten lang behalten (einen Tag lang bei Orten und Enzyklopädie-Artikeln), sodass die Schaltflächen einer Ansicht, die die App erneut ausführen, nicht dasselbe nochmals abfragen. Ein **Tool verwenden**-Schritt kann seine Antwort länger oder gar nicht behalten.
- **Im Browser**: Eine Seite, die Programme aussperrt (eine Prüfung, die fragt, ob du ein Mensch bist, oder eine Ablehnung), wird einmal im eigenen Browser von Hydor unsichtbar geöffnet, wenn dieser Computer einen hat (nicht für Besucher einer öffentlichen Seite). Es wird nichts an andere Dienste gesendet, damit sie sie für dich lesen.

Was dennoch nicht beschafft werden konnte, erscheint auf der Seite des Laufs als eine eingeklappte Zeile in der Statuskarte, etwa **3 Dinge konnten nicht beschafft werden**: Ein Klick öffnet die Liste, jeweils mit dem Schritt, dem Gewünschten und dem Grund („begrenzt Anfragen“, „sperrt Programme aus“, „keine Antwort rechtzeitig“, „braucht den Key SEMANTIC_SCHOLAR_API_KEY“).

- Ein Key, auf den die App verzichten kann, lautet „mit dem Key … könnte es mehr (optional)“: Gib ihn auf der Seite der App an (siehe [Die nötigen Keys angeben](#give-it-the-keys-it-needs)).
- Ein Agent, der die App für dich ausgeführt hat, erfährt dasselbe in einer Zeile, um es dir zu sagen, und auch die Ansicht einer App kann es zeigen.
- Ein Modellschritt, der seine Zahlen prüft, ergänzt dieselbe Zeile, wenn einige seiner Zahlen trotzdem nicht in dem standen, was ihm übergeben wurde, etwa **2 Zahlen nicht in dem gefunden, was gelesen wurde: 0.83, 12%**.

### In feste Schritte umwandeln

Über den Schritten unter **Bearbeiten** sagen dir die letzten Läufe einer App zwei Dinge.

- Ein Schritt, der fehlschlug und von einem Agenten übernommen wurde, sagt, in wie vielen Läufen das geschah und warum er zuletzt fehlschlug. **Agenten um eine Korrektur bitten** fragt den Agenten daneben (wenn die App neben einer Unterhaltung geöffnet ist) oder startet sofort eine Sitzung mit dem **App builder**.
- Ein Agenten-Schritt, der in jedem seiner letzten Läufe dasselbe getan hat (er las etwa die Seite, die er bekam, und antwortete dann), bietet **In feste Schritte umwandeln** an: feste Schritte, die es günstiger erledigen könnten.
  - Es erstellt für jeden Aufruf des Agenten einen Tool-Schritt, mit den Werten, mit denen er ihn gemacht hat, dann einen Modell-Schritt mit seinen Anweisungen und dem, was die Tools geliefert haben.

**An den Beispielen ausprobieren** (oder **Ausprobieren**, mit den Antworten dieser Läufe, wenn sie keine Beispiele hat) führt sie zuerst aus und zeigt, was ein Lauf mit ihrem Agenten und mit den Schritten braucht und kostet. **Diese Schritte verwenden** setzt sie auf dem Bildschirm an ihre Stelle, und **Speichern** behält sie. Die Tool-Schritte, die es erstellt, lassen einen Agenten ihre Arbeit übernehmen, wenn sie fehlschlagen, sodass ein Lauf, der vorher funktionierte, weiter funktioniert.

Agenten, die eine App bauen, sehen dasselbe, mit den Schritten zum Ausprobieren.

### Was eine App aufbewahrt

Eine App kann Daten zwischen ihren Läufen aufbewahren: Listen von Datensätzen, etwa die Links einer Leseliste oder die Kunden eines kleinen CRM. Ihre Schritte fügen sie hinzu, finden und ändern sie, und ihre Agenten tun das mit einem eigenen Tool.

Eine Liste kann angeben, was jeder Datensatz enthält (einen Titel, eine Bewertung, ein Datum …), und die App prüft dann, was hineinkommt. Unter **Bearbeiten** listet **Gespeicherte Daten** sie auf: **Liste hinzufügen**, dann gib ihr einen Namen und, wenn du möchtest, die Felder, die ihre Datensätze enthalten (ohne Felder passt jeder Datensatz).

Auch fertige Apps bewahren Datensätze auf: Die [Leseliste](/guide/researchers#reading-list) bewahrt deine Paper auf, die ihre Seite zeigt und ändert und die andere Apps lesen (die Literaturmatrix nimmt „meine Leseliste“).

Schritte und Agenten können die Datensätze auch nach einer Frage durchsuchen, so wie deine Wissensdatenbanken durchsucht werden: nach ihren Wörtern und, wenn die [Bedeutungssuche](/settings?s=memory&find=Search%20by%20meaning) eingeschaltet ist, nach ihrer Bedeutung, die besten zuerst. Ein Schritt kann auch deine Wissensdatenbanken und Memory-Notizen mit den Tools knowledge_search und recall durchsuchen.

Was eine App aufbewahrt, bleibt bei ihr, bis du die App löschst. Läufe von ihrer öffentlichen Seite erreichen es nie. Auch fertige Apps bewahren Datensätze auf: Die Annotation-Werkbank ihre Textsätze mit deinen Labels, das Laborbuch seine Einträge; sie bleiben erhalten, während du die App deinstallierst, und kommen mit ihr zurück.

### Eine App, die sich erinnert

Eine App kann sich über ihre Läufe hinweg erinnern: Ihre Agenten bewahren, was spätere Läufe wissen sollten (eine Vorliebe, die du gezeigt hast, eine Quelle, die funktioniert, einen Fehler, den man vermeiden sollte), in einem eigenen Memory der App auf, und jeder Lauf beginnt damit. [Einstellungen → Memory](/settings?s=memory) listet es als Projekt unter dem Namen der App auf. Schalte es mit **Speichert Informationen über mehrere Läufe hinweg** ein, unter **Gespeicherte Daten** in ihrem **Bearbeiten**.

### Was eine App auf diesem Computer braucht

Eine App kann [Plugins](/guide/plugins) brauchen: Sie müssen hinzugefügt und eingeschaltet sein (und mit dem Agenten funktionieren, auf dem die App läuft), bevor ein Lauf beginnt, und ihre Agenten erhalten deren Tools und Skills (siehe [Eine App ausführen](#run-an-app)). Das Installieren einer App fügt sie nicht hinzu; ihre Installationskarte listet sie auf.

Eine App kann Dinge auf diesem Computer brauchen: Node- oder Python-Pakete, die ihre Agenten verwenden, und Befehle wie ffmpeg.

- Die Pakete werden im eigenen Ordner der App installiert, nie für den ganzen Computer, sobald du die App installierst oder änderst, und ihr erster Lauf wartet darauf.
- Auf der Seite der App sagt eine Zeile, während sie installiert werden oder wenn es nicht geklappt hat, mit **Ausgabe anzeigen** und **Erneut installieren**.
- Ein Befehl, den sie verwendet und der diesem Computer fehlt, wird dort ebenfalls genannt: Installiere diesen selbst.

## Das Aussehen gestalten

Die Ansicht einer App bestimmt, wie ihr Ergebnis aussieht: Seiten (Tabs und Seiten, die ein Klick öffnet), Elemente, die für ihr Ergebnis gemacht sind (eine Tageskarte, ein Produkt mit seinen Stärken und Schwächen), und Ereignisse, die festlegen, was ein Klick bewirkt. Ohne Ansicht erscheint das Ergebnis als einfache Karte mit Tabellen.

Im **Bearbeiten** einer App zeigt der Tab **Design** ihre Ansicht mit dem Ergebnis der letzten Ausführung; **Beispielergebnis** zeigt stattdessen ein Ergebnis in ihrer Form, und was daran zu korrigieren ist, steht darunter. In der Vorschau führt ein Klick zu Seiten und hakt Dinge ab; was die App erreicht (ihren Agenten fragen, sie erneut ausführen), funktioniert auf der Seite einer Ausführung.

![Der Tab Design: die Ansicht des Reiseplaners mit dem Ergebnis der letzten Ausführung und ein Schalter für ein Beispielergebnis](images/apps-design.webp)

- **Agenten um einen Entwurf bitten** (sobald die App gespeichert ist): Es startet sofort eine Sitzung als **App builder** mit einer Nachricht dazu, oder, wenn die App neben einer Unterhaltung geöffnet ist, geht die Nachricht an diesen Agenten.
  - Er schreibt die Ansicht, probiert sie mit einer Ausführung aus, sieht sich Bilder des Ergebnisses darin an und korrigiert, was nicht passt oder schlecht lesbar ist.
  - Die Bilder entstehen auf einem Computer im dunklen und im hellen Design und auf einem Smartphone im dunklen Design, gezeichnet vom Chromium, mit dem Hydor Bilder aufnimmt: Unter [Einstellungen → Funktionen → Browser](/settings?s=browser) kann eines heruntergeladen werden.
- **Mit dem Ergebnis beginnen**: eine Seite mit einem Block für jedes Ergebnisfeld, die du von dort aus änderst.
- **Agenten um eine Änderung bitten**: wie oben, für eine Ansicht, die schon vorhanden ist.
- **Als Code ändern**: die Ansicht als JSON, ihre Seiten, Elemente (HTML mit Werten wie `{{result.days}}`, und CSS) und Ereignisse, wie das Thema API des Leitfadens sie beschreibt ([Apps: views](/guide/api#apps-views)); die Vorschau folgt dem, was du tippst.
- **Ansicht entfernen**: Das Ergebnis erscheint nach dem Speichern wieder als einfache Karte.

Die Ereignisse einer Ansicht können:

- zu einer Seite wechseln (mit dem angeklickten Element), etwas abhaken oder einen Filter setzen (bei der Ausführung behalten, wenn es so festgelegt ist), kopieren oder eine Adresse öffnen;
- um eine Änderung am Ergebnis bitten, einen ihrer anderen Abläufe ausführen, sie mit einigen geänderten Antworten erneut ausführen oder eine andere App starten;
- eine Liste von Experimenten oder die Idee eines Papers, die du an deinem Code ausprobieren kannst, als Anfrage auf der Startseite ablegen, damit du sie liest und abschickst;
- einen Datensatz, den sie speichert, hinzufügen, ändern oder entfernen.

Seiten, die als eigene Seite der App markiert sind, erscheinen dort anstelle ihres Formulars, mit dem, was die App speichert, und ihrer letzten Ausführung.

- Eine solche Seite hat oben **Aktualisieren**, was die App jetzt ausführt, und daneben **Einstellungen**: die Antworten ihres Formulars, die für diese Ausführungen behalten werden, und **Automatisch aktualisieren** (täglich, an Werktagen oder einmal pro Woche, zu einer Uhrzeit deiner Wahl), wie bei [Entdecken](#explore).
- Eine App, deren Seite ein Ort ist, um mit dem Gespeicherten zu arbeiten (die Leseliste), hat beides nicht: Ihre Seite zeigt ihre Datensätze sofort, und ihre Buttons führen ihr Formular aus.

Eine Ansicht ist Teil der App: Sie hat ihre Versionen mit ihr, reist in ihrer Datei mit, und ihre Elemente sind eigene Dateien in ihrem Ordner (ui/).

Neben ihren eigenen Elementen hat eine Ansicht eingebaute: Text, Listen zum Abhaken, Tabellen und Balkendiagramme sowie diese für Medien:

- **Bilder**: eines oder mehrere nebeneinander, jedes mit seiner Beschriftung.
- **Videos**: eine Datei, die in der Ansicht abgespielt wird, oder ein Link zu YouTube oder Vimeo, der sein Standbild zeigt und beim Klicken über der Seite abspielt.
- **Audio**: eine Aufnahme oder ein Lied zum Abspielen.
- **Karten**: die Orte in ihrem Ergebnis, aus ihren Breiten- und Längengraden, nummeriert und der Reihe nach verbunden, wenn die Ansicht es so festlegt.
- **Diagramme**: Linien, Balken (auch gestapelt), Flächen, Streudiagramme, Kreis-, Histogramm-, Box- und Heatmap-Diagramme, und in 3D Punkte, Linien und Flächen, gezeichnet mit Plotly.

Eine Ansicht kann auch **Widgets** haben: Elemente, die von einem eigenen Skript gezeichnet werden (eine 3D-Szene, ein Spiel, ein Diagramm aus einer Bibliothek deiner Wahl) und die Bibliotheken, die sie nennen, jeweils in einer genauen Version aus dem Web (jsDelivr) laden. Alles in einer Ansicht wird in derselben Sandbox gezeichnet wie Seiten: Es kann nicht auf diesen Computer, deine Anmeldung oder deine anderen Apps zugreifen, sondern nur tun, was ihre Ereignisse erlauben.

**App-eigene Dateien** unter dem Tab **Design** enthält Bilder, Videos, Audio und Daten, die zur App gehören.

- **Dateien hinzufügen** fügt sie hinzu (bis zu 100 MB je Datei, 150 MB insgesamt), ein Bild öffnet sich groß, und der Kopieren-Button gibt den Namen, unter dem eine Ansicht sie zeigt (`asset:tram.jpg`, in einem Bild-, Video- oder Audioblock oder im `src` einer Vorlage).
- Sie reisen in ihrer Datei mit. Die Vorschau füllt die Ansicht mit der letzten Ausführung oder mit einem Beispielergebnis, dessen Bilder und Videos App-eigene Dateien sind.

## Einer App eine Ansicht geben

Eine App kann eine eigene Ansicht haben: eine Seite anstelle ihres Formulars, die sie ausführt und zeigt, was sie speichert. Eine Leseliste kann ihre Links in einer Tabelle zeigen, die du durchsuchen und aufräumen kannst, ein kleines CRM seine Kunden mit einem Button, der eine Nachfassmail entwirft, ein Tracker eine Zählung dessen, was er erfasst hat.

Die Ansicht arbeitet live: Was du in ihrem Formular abschickst, führt die App aus, ihr Ergebnis erscheint, sobald es fertig ist, und ihre Tabellen ändern sich, wenn ihre Schritte und Agenten die Datensätze ändern.

- **So gibst du ihr eine**: Öffne deine App, dann **Mehr** (⋯) → **Ansicht hinzufügen**. Die Ansicht wird aus ihren Teilen gebaut: ihrem Formular, ihrem Ergebnis, einer Tabelle für jede Liste, die sie speichert (mit einer Unterhaltung mit ihrem Agenten darunter), und ihren früheren Ausführungen. Ihre Seite öffnet sich danach auf der Ansicht.
- **So änderst du sie**: **Mehr** (⋯) → **Ansicht bearbeiten** öffnet sie im Seiteneditor, wo du sie wie jede Seite änderst ([Eine Seite selbst ändern](/guide/library#change-a-page-yourself)): Verschiebe und gestalte ihre Teile um, oder bitte den Agenten.
  - Unter **Hinzufügen** gibt es den Tab **App** mit den eigenen Teilen der App: **Formular der App**, **Ergebnisfelder**, **Bisherige Ausführungen**, **Eine Unterhaltung mit seinem Agenten**, ein Formular und ein Button für jeden ihrer anderen Abläufe sowie eine Tabelle und eine Zählung für jede Liste, die sie speichert.
- **Oder bitte einen Agenten**: „Gib meiner Leseliste eine Ansicht mit den ungelesenen Links oben und einem Button, der die Zusammenfassung dieser Woche erstellt.“ Agenten schreiben Ansichten mit denselben Teilen und können einer App weitere Abläufe geben, die die Buttons einer Ansicht starten.

**Mit ihrem Agenten sprechen.** Die Unterhaltung einer Ansicht (**Zugehörigen Agenten fragen**, auf einer Ansicht aus ihren Teilen) ist ein Chat mit dem eigenen Agenten der App, mit seinem Modell und seinen Werkzeugen: Schreibe eine Nachricht und drücke **Senden** (oder die Eingabetaste), dann antwortet er dort.

- Er kann finden und ändern, was die App speichert, und die Abläufe der App für dich ausführen und auf ihr Ergebnis warten, sodass „Füge Piranesi hinzu, ich habe es gelesen“ oder „Welche davon habe ich noch nicht gelesen?“ einfach funktionieren.
- Wenn du zurückkommst, ist die letzte Unterhaltung da; **Neue Unterhaltung** startet eine weitere, und **Frühere Unterhaltungen** öffnet eine, die du schon hattest. Unterhaltungen werden mit der App gespeichert, getrennt von ihren Ausführungen.

Eine Ansicht ist eine eigene Seite der App: Sie gehört zu keinem Projekt, verschwindet, wenn du die App löschst, und reist in der Datei der App mit. Um die App mit früheren Antworten aus ihrem Formular auszuführen, nutze **Mit diesen Antworten erneut ausführen** auf der Seite einer Ausführung.

## Einer App eine eigene App geben

Eine App, ob deine eigene oder eine fertige, kann auch **eine eigene App** bekommen: eine Web-App, deren Seiten die Arbeit der App starten, verfolgen und zeigen, was sie findet. Es bleibt dieselbe App: Ihre Schritte, ihre Adresse, ihre Keys und ihre Zeitpläne bleiben, wie sie sind, Agenten in deinen Sitzungen führen sie weiterhin aus, und ihre Karte in einer Unterhaltung bekommt **App öffnen**.

1. Öffne die App und wähle **Mehr** (⋯) → **Ihr eine eigene App geben**. Eine fertige App wird zuerst zu deiner eigenen.
2. Gib ihr einen Namen, sag, wer sie nutzt, und drücke **Starten**. Es öffnet sich eine Unterhaltung mit dem App builder, dem schon gesagt wurde, um welche App es geht, welche Fragen sie hat und welche Felder ihre Antwort enthält.
3. Der Agent baut die Web-App, verknüpft die beiden (vorher fragt dich eine Karte) und schreibt Seiten, die die Arbeit starten, verfolgen und die Antwort zeigen.

Eine Web-App, die mit einer Agenten-App verknüpft ist, hat einen Tab **Abläufe**:

- die Abläufe der App mit ihren Fragen und Antworten in einfachen Worten;
- die letzten Ausführungen (für wen sie gelaufen sind, wie sie verlaufen sind, wann) mit einer Möglichkeit, jede auf ihrer Seite für die Ausführung zu öffnen;
- die eigenen Funktionen der Web-App, die ihre Agenten nutzen dürfen (alle aus, bis du eine einschaltest; eine, die etwas ändert, fragt dich auf einer Karte, wenn ein Agent sie zum ersten Mal in einer Ausführung nutzt, außer du hast dafür **Ohne dich zu fragen** gewählt);
- was ihre Ausführungen heute gekostet haben, im Vergleich zu ihrem Limit pro Tag;
- **Verknüpfung aufheben**, wodurch die Agenten-App zurück zu deinen Apps kommt, mit ihrer Definition als Dateien.

**Arbeit von Agenten hinzufügen** auf der **Übersicht** einer Web-App bewirkt dasselbe von der anderen Seite, mit einem kleinen Startrezept oder einer deiner Agenten-Apps.

**Funktionen in deinen Sitzungen.** Jede Funktion hat einen zweiten Schalter, **In Sitzungen**, neben dem für die App-eigenen Agenten.

- Wenn er eingeschaltet ist, können Agenten in deinen Sitzungen die Funktionen auflisten, die du freigegeben hast, nach Apps geordnet (`webapp_list_functions`), und eine davon aufrufen (`webapp_call_function`). Solange du ihn nicht einschaltest, wird nichts angeboten.
- Sie handeln als du: Der App wird mitgeteilt, wer du bist, genauso wie bei einem Klick auf ihren Seiten. Ihre eigenen Regeln entscheiden also, was du berühren darfst, und nichts von dem, was anderen gehört.
- Eine Funktion, die etwas ändert, fragt dich auf einer Karte, wenn eine Sitzung sie zum ersten Mal aufruft (einmal pro Funktion in dieser Sitzung), außer du hast dafür **Ohne dich zu fragen** gewählt; im Plan-Modus wird sie abgelehnt. Der Aufruf erscheint in der Unterhaltung als Schritt.
- Eine App, die in Hydor gestartet wurde, wird in ihrer gestarteten Version aufgerufen; eine, die gerade erst gebaut wird, in der Version, die gerade entsteht.
- Die Karte zeigt als Bezeichnungen und Werte, was der Agent der Funktion übergeben würde, gelesen aus der Beschreibung der Eingaben der Funktion (der Name jeder Eingabe lesbar gemacht, langer Text auf wenige Zeilen gekürzt, mit **Alle anzeigen**).
  - **Wie gesendet anzeigen** zeigt die Eingabe so, wie der Agent sie geschrieben hat.
  - Eine Funktion der App-eigenen Agenten fragt in einer Ausführung auf derselben Art von Karte.

**Bedeutungssuche in einer Web-App.** Eine Web-App, deren hydor.json `embed` auflistet, findet Dinge nach ihrer Bedeutung und nicht nur nach ihren Wörtern.

- In Hydor fragt sie Hydor nach den Vektoren, mit einem Key, der nur dafür gilt. Hydor erstellt sie mit dem Modell, das auch Memory und das Suchfeld nutzen, auf dem Prozessor dieses Computers: Die [Bedeutungssuche](/guide/memory#search-by-meaning) muss eingeschaltet und ihr Modell eingerichtet sein (**Einstellungen → Memory**).
- Andernfalls sucht die App nach Wörtern und sagt das; eine App lässt Hydor nie das Modell herunterladen.
- Deine eigene Suche hat Vorrang: Die Texte einer App gehen jeweils nur wenige auf einmal an das Modell und warten, während Hydor dir antwortet.
- Eine App darf 64 Texte pro Aufruf senden, 30 Aufrufe pro Minute und 20.000 Texte pro Tag; der heutige Stand steht auf ihrem Tab **Abläufe** und unter **Details** auf ihrer Übersicht.

**Die Modelle einer Web-App.** Eine Web-App, deren hydor.json `ai` auflistet, trägt in Hydor keinen eigenen Key: Sie fragt Hydor, und das antwortet mit deinen eigenen Modellen.

- Die App fragt nach einer Leistungsstufe (**Schnell**, **Standard** oder **Am besten**), und Hydor nutzt das Modell, das [Einstellungen → Agenten → Modelle → Leistungsstufen](/settings?s=models&find=Tiers) für **Custom** nennt (sonst dein [Hilfsmodell](/settings?s=models&find=Helper%20model), wenn es eines von Custom ist, sonst Automatisch: einfache Antworten, keine Werkzeuge). Eine App kann nur die Leistungsstufen anfragen, die ihre Datei auflistet.
- **Nichts wird genutzt, bevor du es erlaubst.** Auf ihrer **Übersicht** gibt es eine Karte, **Erlaubte Werkzeuge**, die sagt: „Sie würde deine Modelle nutzen (Standard), bis zu 1 $ pro Tag“, und **Erlauben** hat. Bis dahin wird der App gesagt, dass du es nicht erlaubt hast, und die Karte zeigt, wie oft sie es versucht hat.
- Wenn es erlaubt ist, hat die Karte für jede Leistungsstufe einen Schalter, **Ausschalten**, und **Höchstbetrag, den sie pro Tag ausgeben darf, in Dollar** (zu Beginn ein Dollar).
  - Sie zeigt auch, was die App heute dagegen ausgegeben hat, die Antworten und die Personen, für die sie waren.
  - Wenn das Tageslimit erreicht ist, zeigt sie **Gestoppt bis** zu der Uhrzeit, zu der es aufgehoben wird (Mitternacht auf diesem Computer).
- Das Limit gilt für die App insgesamt: Was die Arbeit ihrer Agenten ausgibt (der Tab **Abläufe**), zählt ebenfalls dazu.
- Hydor zählt für jede Person, nachgewiesen durch den Header, den es signiert hat, und speichert nur das: wer, welche Leistungsstufe, wie viele Tokens, was es gekostet hat, nie ein Wort von dem, was jemand gefragt hat oder was geantwortet wurde.
- Die App bekommt die Antwort eines Modells und sonst nichts von Hydor: keine Werkzeuge von dir, kein Memory, keine Dateien. Eine Funktion, die das Modell anfordert, gehört der App: Die App führt sie als die Person aus, und Hydor ruft die App dafür nie auf.
- Ein Modell, das hier kein Geld kostet (eines auf diesem Computer oder aus deinem Tarif), zählt mit null gegen das Limit, sodass ein Tageslimit von fünf Millionen Tokens es ebenfalls stoppt.
- Eine App darf 60 Aufrufe pro Minute machen, 20 für eine einzelne Person und vier gleichzeitig.

**Mails von einer Web-App.** In Hydor bist du die einzige Person, die in einer App angemeldet ist. Mails dienen dort daher dem, was eine App über Konten hinaus sendet: die Benachrichtigung eines Formulars an dich und seine Antwort an den Absender, eine Begrüßung oder eine Erinnerung an eine Person, deren Adresse die App hat, ein Newsletter.

- Eine Web-App, deren hydor.json `mail` auflistet, trägt kein Mail-Konto: Sie fragt Hydor, und das sendet von einem Mail-Konto, das du unter [Apps → Verbundene Apps → E-Mail](/apps/connected?tab=market) verbunden hast. Die Mail geht in deinem Namen an alle, die die App angibt, daher wird **nichts gesendet, bevor du es erlaubst**.
- Auf der **Übersicht** der App gibt es eine Karte, **Mails, die die App senden darf**: Sie sagt, was geschehen würde („Sie würde Mails von you@example.com senden, bis zu 100 pro Tag“), lässt dich das Konto wählen (**Senden von**) und **Höchstzahl an Mails pro Tag** (zu Beginn 100) und hat **Erlauben**.
- Wenn es erlaubt ist, zeigt die Karte die heutige Zahl im Vergleich zu dieser Grenze, wie viele gesendet wurden, noch warten oder nicht rausgegangen sind, und die letzten Anfragen; du kannst das Konto oder die Zahl ändern oder **Ausschalten**, wodurch auch alles verworfen wird, was noch wartet.
- **Links in dieser Mail** öffnen sich nur für jemanden, der die App von Hydor aus geöffnet hat: Niemand von außen kann das, verlass dich also nicht darauf, dass ein Empfänger einem Link folgt. Solange `APPS_DOMAIN` Apps keine eigene Adresse gibt, zeigen die Links auf `<name>.localhost` und öffnen sich nur auf diesem Computer. Die Karte sagt das, vor dem Erlauben und danach.
- **Nur die gestartete Version sendet.** Solange die App gebaut wird (Vorschau, und alles davon, bis du sie startest), behält Hydor ihre Mails in der App und sendet keine, sodass das Ausprobieren nie eine echte Person anmailt.
  - Der zweite Schalter der Karte, **Auch senden, während sie erstellt wird**, zu Beginn aus, ändert das und geht wieder aus, wenn du Mails ausschaltest.
  - Jede Seite hat ihre eigene Zählung für den Tag.
- Jede Person, an die eine Mail geht, bekommt eine eigene Mail, sodass niemand die Adresse einer anderen sieht, und jede zählt als eine. Der Tag beginnt um Mitternacht UTC neu.
- Eine App darf außerdem höchstens 60 Mails pro Minute senden, an 50 Personen gleichzeitig, mit einem Betreff von 900 Zeichen und 200.000 Zeichen Text.
- Der Absender ist immer das gewählte Konto, mit dem Namen der App daneben; die App darf angeben, wohin Antworten gehen. Hydor gibt den Text und die formatierte Mail der App unverändert weiter, ohne ihre Links zu prüfen oder zu bereinigen.
- 30 Tage lang speichert es, wann, welche App, wie viele Personen, die Länge des Betreffs und wie es ausgegangen ist, nie eine Adresse oder ein Wort der Mail. Es legt keine Kopie in deinem Ordner „Gesendet“ ab, obwohl manche Anbieter (Gmail) von sich aus eine behalten.
- Solange du es nicht erlaubt hast oder Hydor kein Konto hat, das senden kann, behält die App ihre Mails und meldet, dass sie nicht zugestellt wurden; was sie behalten hat, wird später nicht gesendet. Mails, die noch auf einen neuen Versuch warten, gehen verloren, wenn Hydor neu startet.

## Eine Web-App in einfachen Worten

Web-Apps werden in einfachen Worten gezeigt, außer du schaltest **Technische Details** ein ([Einstellungen → Allgemein](/settings?s=general&find=Technical%20details), oder **Mehr** auf der Seite einer App). Jeder Browser behält seine eigene Wahl, und der Agent spricht genauso.

**In der Unterhaltung** zeigen fünf Schritte über dem Nachrichtenfeld, wo es gerade steht: **Beschreiben**, **Look auswählen**, **Sie wird gebaut**, **Ausprobieren** und **Online stellen**, mit einem Satz dazu, was gerade passiert.

- Die Arbeit des Agenten ist in eine ruhige Zeile gefaltet, die **Arbeit anzeigen** öffnet.
- Der Agent fragt immer nur eines auf einmal, auf einer Karte, und jede Karte hat **Entscheide du**.
- Wenn er um Erlaubnis für etwas anderes bittet, sagt er in einem Satz, wofür, mit **Befehl anzeigen** dahinter; Antworten wie **Immer erlauben** erscheinen, sobald du es öffnest.
- Looks zur Auswahl stehen nebeneinander; drücke auf ein Bild, um es in voller Größe zu sehen.

**Die Seite einer App** zeigt nur, wo du handelst: eine Zeile zu ihrem Zustand, **Braucht dich**, wenn etwas dich braucht (ein Key, der hinzugefügt werden muss, eine Wahl, die zu treffen ist, etwas, das zu beheben ist, oder was die wöchentliche Prüfung gefunden hat), und die App selbst mit **Öffnen**. Daneben:

- **Ausprobieren**: drei bis fünf Dinge zum Ausprobieren, vom Agenten geschrieben. Drücke **Funktioniert** oder **Etwas stimmt nicht**, sag, was passiert ist, und **Auf die Stelle zeigen**, wenn du magst: Es geht an den Agenten. Sobald alle funktionieren, klappt es zusammen auf die Zahl.
- Ein Feld: Sag, was anders sein soll, und drücke **Ändern**.
- **Online stellen** (oder **Teilen**, sobald sie online ist) und **Letzte Änderung rückgängig machen**: Vor dem Rückgängigmachen sagt sie, welche Änderung es ist. Was Leute in der App gespeichert haben, bleibt.
- **Geprüft: alles in Ordnung**, oder wie viele Dinge zu beheben sind, mit **Beheben lassen**. Die Prüfungen laufen nach jeder Änderung von selbst.
- **Mehr**: **Gespeicherte Daten**, **Backups**, **Keys und Dienste**, **Prüfungen** und **Frühere Versionen**.

**Online stellen** fragt auf jedem Bildschirm nach einer Sache. Es gibt zwei Wege zu starten:

| Wahl | Was es ist |
| --- | --- |
| **Nur hier** | Kostenlos und sofort bereit: Nur du kannst sie nutzen, auf diesem Computer. |
| **Im Internet** | Nutzt einen Server, den du mietest. Du wählst, wo. |

Für **Im Internet**:

1. Hydor gibt dir einen Text, den du in **Startup scripts** einfügst, wenn du dort den Server erstellst, in drei Klicks.
2. Dann fügst du die Adresse des Servers ein: Hydor verbindet sich nur, wenn der Computer der ist, der mit deinem Text erstellt wurde, sodass es nichts zu vergleichen gibt, und der Server richtet sich selbst ein.
3. Dann wählst du eine Webadresse (deine eigene, eine neue oder eine Testadresse von sslip.io), fügst die Keys der App hinzu und drückst **Online stellen**.

Der Text gilt für diesen einen Server, und was er enthält, ist nur für die erste Verbindung: Sobald Hydor sich verbindet, erstellt der Server einen neuen Nachweis, wer er ist, sodass das, was die Firma vom Text aufbewahrt, sich dann nicht mehr als dein Server ausgeben kann. Wenn das nicht möglich ist, übernimmt Hydor den Server nicht und sagt es. Die App auf dem Server kann die Adresse nicht erreichen, unter der die Firma Auskunft über den Computer gibt.

**Ich habe schon einen Server** auf dem ersten Bildschirm ist der andere Weg: Du fügst eine Zeile dort ein, vergleichst einen Code mit dem dort angezeigten (**Sie stimmen überein** oder **Sie stimmen nicht überein**) und lässt Hydor alles einrichten. Du kannst auf jedem Bildschirm aussteigen und zurückkommen.

Sobald die App online ist, wird jede Nacht eine Kopie dessen angelegt, was sie speichert. Jede Woche prüft Hydor sie, und wenn sie dich braucht, sagt es das in einem Satz, der die Seite der App öffnet.

**Mit eingeschalteten Technischen Details** bekommst du die unten beschriebenen Tabs, und auf der **Übersicht** ihren Ordner in **Dateien**, im Editor und in einem Terminal, **Code herunterladen**, ihre hydor.json zum Lesen und Ändern, die Namen, mit denen jeder Ort gestartet wird, deine Server und ihre Keys sowie die Änderungen jedes Schritts.

## Eine Web-App veröffentlichen und am Laufen halten

Das Folgende siehst du, wenn **Technische Details** eingeschaltet ist. Ist es ausgeschaltet, führt dich **Online stellen** Schritt für Schritt, jeweils auf einem Bildschirm, durch dieselben Dinge ([Eine Web-App in einfachen Worten](#a-web-app-in-plain-words)).

Eine Web-App hat zwei letzte Phasen, jeweils ein Tab auf ihrer Seite: **Starten** und, sobald etwas veröffentlicht ist, **Ausführen**.

**Wo die App hinkann.** **Starten** beginnt mit einer Karte mit Orten. Zu jedem steht, was er bedeutet, was er von dir verlangt und was er pro Monat kostet.

- **In diesem Hydor** ist für dich, auf diesem Computer: Nur du bist dort in einer App angemeldet.
- **Ein eigener Server** stellt sie auf einen Server, den du mietest, unter einer eigenen Adresse, für andere Menschen.
- Eine App, bei der Hydor sagt, wer angemeldet ist, kann nicht auf einen Server, weil dort kein Hydor ist, das es sagen könnte: Die Karte zeigt **Nicht für diese App**, und der Weg ist, den Agenten zu bitten, ihr eigene Konten zu geben.

**In diesem Hydor.** **In Hydor veröffentlichen** erledigt diese Dinge, und die Schritte erscheinen, sobald sie fertig sind:

1. Es speichert, was noch nicht gespeichert ist, als Schritt und nimmt die committete Version.
2. Es führt den Build aus und prüft die App. Eine fehlgeschlagene Zeile, die wichtig ist, stoppt die Veröffentlichung, und eine Karte lässt dich eine durchgehen. Das wird mit deinem Namen im Veröffentlichungsprotokoll festgehalten.
3. Es legt einen eigenen Datenordner an, sichert, was die vorherige Version geschrieben hat, startet die App und sieht nach ihr.

Von da an hat die App zwei Seiten nebeneinander: die **veröffentlichte Version**, die du benutzt (der veröffentlichte Commit, mit eigenen Daten), und die **Version in Bearbeitung**, das ist die **Vorschau**, mit eigenen Daten.

- Bearbeiten ändert nie, was andere benutzen, bis du **Erneut veröffentlichen** wählst.
- **Zurück zur vorherigen Veröffentlichung** startet die vorherige auf den Daten, wie sie jetzt sind; die kurz zuvor gemachte Sicherung bleibt erhalten.
- **Verlauf der Veröffentlichungen** listet jede Veröffentlichung auf.

**Was eine Veröffentlichung stoppt.** Jede fehlgeschlagene Zeile dazu, was die hydor.json sagt, stoppt sie. Von den Seiten stoppt nur, was jemandem schaden könnte:

- ein Key in einer Seite, ein Formular, an das eine andere Website senden kann, ein Anmelde-Cookie ohne seine Schutzmaßnahmen und eine Seite, die mit einem Serverfehler antwortet.

Der Rest steht im Tab **Prüfungen** und stoppt nichts. Eine Datei, die nicht gelesen werden kann, ein fehlgeschlagener Build und eine App, die nie meldet, dass sie bereit ist, können nicht durchgelassen werden.

**Es funktioniert unter jedem Pfad** listet nach Datei und Zeile die eigenen Adressen der App auf, die mit `/` beginnen und kaputtgehen, wenn Hydor sie unter einem Pfad zeigt. Das ist etwas zum Beheben und stoppt keine Veröffentlichung.

### Ein eigener Server

Du brauchst einen Server mit eigener Adresse (Debian oder Ubuntu ist am einfachsten; ein kleiner reicht) und einen Namen, der auf ihn zeigt.

1. **Server hinzufügen** (im Tab **Starten**): Gib ihm einen Namen und sag, wo er ist, als `user@address`. **Key erstellen** erstellt einen Key für diesen Server, der in Hydors eigenem Ordner liegt, nie in deinen eigenen SSH-Keys, und zeigt die eine Zeile, die du auf den Server legen musst.
2. **Verbinden und anzeigen**, dann vergleiche den Fingerabdruck mit dem, den dein Anbieter für den Server zeigt. Drücke **Er ist derselbe** nur, wenn sie übereinstimmen: Von da an wird ein Computer abgelehnt, der einen anderen zeigt, und es wird nichts an ihn gesendet.
3. **Server prüfen** sagt, was da ist und was fehlt. **Diesen Server vorbereiten** installiert es (Docker aus dem eigenen Repository und eine Firewall, die SSH, 80 und 443 durchlässt), nach einer Karte, die das sagt.
4. Wähle den Server, schreibe die Adresse, die die App haben soll (`https://app.example.com`), und drücke **Auf dem Server veröffentlichen**. Braucht die App Keys für diesen Ort, fragt die [Keys-Karte](/guide/connections#several-keys-on-one-card-with-how-to-get-them) zuerst danach. Eine Karte sagt dann, was gesendet wird, wohin und welche Keys mitgehen.

Die Veröffentlichung nimmt die gespeicherte Version, nie den Ordner, den du bearbeitest, prüft sie, sendet sie per SSH an den Server, baut sie dort neben der laufenden Version, besorgt ein Zertifikat, sichert ihre Daten, schaltet auf sie um, sieht nach ihrer Adresse und macht eine Sicherung, die zurückgelesen wird. Jeder Schritt erscheint, sobald er fertig ist.

Schlägt etwas nach dem Umschalten fehl, wird die vorherige Version automatisch zurückgesetzt, mit ihren Daten, wenn die neue sie verändert hatte. Die Keys der App gehen an den Server und sonst nirgendwohin; Hydor merkt sich, was es wohin gelegt hat, und schreibt nichts in den Ordner der App.

Was auf einem Server läuft, steht unter **Deine Server**, mit **Öffnen**, **Zurück zur vorherigen Veröffentlichung** (hat sich die Datenbank seitdem in ihrer Form geändert, wird gefragt, ob auch die Daten zurückgesetzt werden sollen) und **Vom Server herunternehmen**, was sie stoppt und ihre Daten, Keys und Sicherungen dort belässt. Ein Server hält eine App. Wenn du einen Server hier entfernst oder die App vergisst, läuft das, was dort läuft, weiter.

**Ausführen.** **Ausführen** sagt für jeden Ort, an dem die App veröffentlicht ist, ob sie läuft, zeigt ihr Protokoll (auf einem Server auch das von Caddy und der Sicherungen), startet sie neu und verwaltet Sicherungen: eine pro Tag, **Jetzt sichern**, eine zurückspielen und **Herunterladen**.

Eine SQLite-Datenbank, die die App nennt, wird kopiert, während sie läuft; sonst wird die App angehalten, während ihr Ordner kopiert wird, und die Liste sagt das. Einmal pro Woche prüft Hydor, dass sie läuft und eine aktuelle Sicherung hat, und meldet sich nur, wenn etwas dich braucht.

**Keys.** Eine App nennt die Keys, die sie braucht, und Hydor fragt auf einer Karte danach, mit der Anleitung, wie man jeden bekommt ([Mehrere Keys auf einer Karte](/guide/connections#several-keys-on-one-card-with-how-to-get-them)).

- Die Keys einer Web-App sind **Eigene**: Eine andere App hat ihre eigenen, und Agenten können sie nicht benutzen.
- Die Karte erscheint, wenn der Agent an einen Schritt kommt, der einen braucht, und vor einer Veröffentlichung, der noch einer fehlt (**Weiter zur Veröffentlichung** geht dann zur eigenen Frage der Veröffentlichung weiter).
- Wo eine andere App oder dein Tresor einen Wert mit diesem Namen hat, bietet die Karte ihn an (**Den gespeicherten verwenden für** …) und behält eine Kopie; sie nimmt nie von selbst einen und bietet keinen an, wo sich ein Test-Key und ein Live-Key unterscheiden könnten (etwa bei Zahlungen). In Hydor nehmen Zahlungen nur einen Test-Key.
- **Vorschau** bekommt dieselben Keys wie die veröffentlichte Version und startet neu, um einen neuen zu übernehmen.
- Keys, die als erzeugt markiert sind (ein Signaturgeheimnis), erzeugt Hydor, einen für die veröffentlichte Version und einen anderen für die Vorschau: Sie werden nie angezeigt oder abgefragt. Jeder Ort auf einem eigenen Server hat eigene Werte, und der Server erzeugt seine eigenen erzeugten Keys.
- Der Tab **Keys** listet jeden Key mit dem, der ihn gibt, und was gesetzt ist, **So bekommst du ihn**, **Hinzufügen**, **Ersetzen** und **Entfernen**. **Diese App vergessen** entfernt ihre Keys, nachdem sie sie genannt hat.

**Externe Dienste.** Braucht eine App einen Dienst von außen (eine Datenbank, E-Mail, Websuche, Dateien, ein Modell, Zahlungen, Anmeldung mit einem anderen Konto, SMS, Besuche und Fehler, eine Domain, Bot-Prüfungen, Karten), bietet der Agent sie aus Hydors Katalog auf einer Karte an, oder du wählst einen in der **Übersicht** der App unter **Dienste**.

- Die Karte zeigt höchstens drei nebeneinander, der erste ist als **Empfohlen** markiert: der eine Satz, nach dem jeder ausgewählt wurde, was eine kleine App zahlt (**Kostenlos**, dann die erste bezahlte Stufe, mit dem Tag, an dem diese Preise gelesen wurden; nach neunzig Tagen steht stattdessen **Aktuellen Preis prüfen**) und sein Haken.
- **Warum nicht** listet auf, was der Katalog auslässt und warum; ein Dienst, der vorerst nicht zu haben ist, steht auch dort, mit **Grund ansehen** zu der Seite, die das sagt.
- Wo die eigenen Seiten eines Anbieters einen Schritt zum Bekommen eines Keys nicht bestätigt haben, sagt die Karte das und verweist auf die Seite, statt ihn zu erzählen.
- Wo nur ein Dienst angeboten wird, gibt es keine Karte: Der Agent sagt, welchen er benutzt, und macht weiter. Wo eine App auch ohne auskommt (SQLite auf ihrer Festplatte, ihr eigenes Protokoll), wird das zuerst gesagt.
- Nach einer Wahl schreibt der Agent die Zeilen für seine hydor.json und das, was sie benutzt, und die Keys-Karte fragt nach den Keys dieses Dienstes. **Ändern** wählt einen anderen.

## Eine Web-App von Grund auf gebaut

Jede Web-App wird von einem Agenten von Grund auf geschrieben, in einem Stack, der zu ihr passt. Sie läuft in Hydor, weil sie in ihrem Stammordner eine Datei hat, **hydor.json**, die sagt:

- wie sie gebaut wird (wenn sie gebaut werden muss) und der eine Befehl, der sie startet;
- die Umgebungsvariablen, aus denen sie Port, Datenordner, Adresse und Geheimnis liest, und die Adresse, auf der sie lauscht;
- eine Adresse, die antwortet, sobald sie bereit ist, wer die Leute anmeldet und welche Keys sie braucht;
- welche deiner Dienste sie aufruft (Modelle, Such-Vektoren, E-Mail) und wo ihre Datenbankdatei liegt;
- wenn gewünscht, wie man sie nach einer Veröffentlichung ausprobiert und wie man eine Testperson für die Prüfungen anlegt.

Der Agent, der sie baut, schreibt die Datei. Um eine App hinzuzufügen, die du schon hast, wähle **Neue App** → **Web-App aus einem Ordner hinzufügen** und wähle ihren Ordner; ist ihre Datei noch nicht brauchbar, sagt Hydor, was falsch ist, einen Satz für jedes Problem.

**Quellseite** (mit eingeschalteten **Technischen Details**):

- **Übersicht** sagt, wo sie in den Phasen steht und wie Hydor sie ausführt.
- **Vorschau** ist die Version in Bearbeitung, als Telefon oder als Computer. Sie hat **Punkt** (tippe auf einen Teil, und ein kurzer Verweis kommt ins Nachrichtenfeld) und **Markieren**.
  - Mit **Markieren** wählst du Teile aus, zeichnest und schreibst Notizen und schickst dem Agenten dann ein Bild mit deinen Markierungen und mit dem Selektor, den Worten, dem HTML und der Datei und Zeile, aus der jeder Teil stammt; siehe [Eine Seite markieren](/guide/web#mark-up-a-page).
- **Daten** ist da, wenn sie eine SQLite-Datenbank nennt.
- Dann **Prüfungen**, **Keys**, **Starten** und, sobald sie veröffentlicht ist, **Ausführen**.

**Wer sich anmeldet.** Entweder Hydor meldet an, und du benutzt sie ohne zweites Konto (Hydor sagt der App bei jeder Anfrage, wer da ist, signiert, damit die App es prüfen kann), oder die App hat eigene Konten. Heute ist nur du in einer App innerhalb von Hydor angemeldet.

Über einen Tunnel, der Hydor nur eine Adresse gibt, wird eine App unter Hydors eigener Adresse unter einem eigenen Pfad gezeigt, auch in ihrer **Vorschau**, getrennt von Hydor; Hydor behält dafür ihre Cookies und das, was sie im Browser speichert.

Dort verlässt eine Adresse, die die App schreibt und die mit `/` beginnt, ihren Pfad, deshalb verwenden Apps relative, und die Prüfung **Es funktioniert unter jedem Pfad** listet alle auf, die es nicht sind. `APPS_DOMAIN` gibt stattdessen jeder App eine eigene Adresse.

**Die zwei Versionen.** Die in Bearbeitung und die veröffentlichte haben jeweils einen eigenen Datenordner. Die in Bearbeitung führt den Entwicklungsbefehl aus, wenn die Datei einen nennt, sonst den Produktionsbefehl (nach **Build**, wenn es etwas zu bauen gibt).

Die App läuft auf diesem Computer in einer Sandbox: Nur ihr Datenordner wird behalten und beschrieben, nichts von Hydors Eigenem ist in ihrer Umgebung, und sie darf nur dort lauschen, wo es ihr gesagt wird (dieser Computer in Hydor, alle Adressen auf einem Server).

**Wo ein Build läuft.** **Build** und der Build einer Veröffentlichung laufen in einer Sandbox: Sie lesen und schreiben nur den Ordner der App und ein eigenes Home für den Build, mit nichts von Hydor in ihrer Umgebung, und erreichen nur die Paketquelle, die der Ordner braucht (npm, PyPI, Go, crates.io oder RubyGems).

- Ein Build, der von irgendwo anders herunterlädt, schlägt fehl, und die Seite der App sagt dann, wohin er wollte und was du tun kannst.
- Die Zeile unter **Build** sagt, wie er auf diesem Computer läuft: Wo die Sandbox das Netzwerk nicht begrenzen kann, kann ein Build es nutzen; wo es gar keine Sandbox gibt, läuft er mit deinem eigenen Zugriff, und die Zeile sagt das, bevor du baust.
- In der Sandbox kann der Git-Verlauf der App gelesen, aber nicht geändert werden.

### Was die Prüfung ansieht

**Prüfungen** → **Prüfungen ausführen** kopiert die App, baut sie, startet die Kopie mit erfundenen Keys und einem Ersatz für Hydors Dienste und probiert jede Sache aus, die die Datei sagt:

- sie antwortet, wenn sie bereit ist, und lauscht nur dort, wo es ihr gesagt wird;
- sie lässt nur die Leute herein, die Hydor nennt (wenn Hydor sie anmeldet), und hält Keys aus dem Browser heraus;
- sie fragt Modelle, Vektoren und E-Mail so an, wie Hydor sie annimmt;
- sie besteht ihren eigenen Smoke-Test und stoppt, wenn sie darum gebeten wird;
- sie behält ihre Daten über einen Neustart hinweg und schreibt nur in ihren Datenordner.

Dann sieht sie sich die Seiten dieser Kopie in einem Browser an und sendet auch ihre Formulare ab, da dort nichts echt ist:

- auf einem Telefon (breite Seiten, kleine Schrift, kleine Schaltflächen, verdeckte Dinge);
- Lesen (Kontrast, Titel, Überschriften, Beschriftungen, die Tastatur) und Gewicht;
- Sicherheit (Keys in einer Seite, Formulare, an die eine andere Website senden kann, das Anmelde-Cookie, Header);
- kaputte Dinge (Seiten, Links, Bilder, Fehler).

Die Zeilen kommen fehlgeschlagen zuerst, die, die eine Veröffentlichung stoppen, markiert; der Rest ist gruppiert, und **Beheben** fragt den Agenten.

Angemeldete Seiten werden angesehen, wenn Hydor die Leute anmeldet oder wenn die Datei sagt, wie man eine Testperson anlegt; sonst sagt der Tab, dass sie nicht angesehen wurden. Am Ende steht, was kein Skript beurteilen kann, damit du es dir ansiehst.

Die Prüfung dessen, was die Datei sagt, läuft auch ohne Hydor im Ordner der App, mit dem einen Skript, das zum Skill gehört, den Agenten zum Bauen von Web-Apps benutzen (`node hydor-check.mjs`).

**Keys und Dienste.** Der Tab **Keys** listet die Keys auf, die die Datei nennt, jeweils mit dem, der ihn gibt, warum und wie man ihn bekommt, abgefragt auf der [Keys-Karte](/guide/connections#several-keys-on-one-card-with-how-to-get-them). Deine Modelle, Such-Vektoren und E-Mail werden erst benutzt, wenn du sie in der **Übersicht** erlaubst, innerhalb ihrer Limits.

## Eine App als Datei teilen

Eine App kann als einzelne Datei weitergegeben werden, zum Aufbewahren oder zum Installieren auf einem anderen Hydor.

- **Eine App herunterladen**: Öffne die App und wähle dann **Mehr** (⋯) → **Als Datei herunterladen**, oder nutze **Mehr** (⋯) auf ihrer Karte auf der Apps-Seite. Fertige Apps lassen sich genauso herunterladen.
  - Die Datei (`.hydor-app`) enthält alles, was die App tut und braucht, ihre eigenen Dateien (Bilder, Videos, Daten) und die Apps, die ihre Schritte aufrufen. Wenn die App Daten speichert, nimmt **Gespeicherte Datensätze einschließen** auch diese mit.
  - Ihr Ordner, ihre Keys, ihre öffentliche Seite und die Projekte, von denen ihre Fragen ausgehen, bleiben hier: Die erforderlichen Keys werden nur mit ihren Namen weitergegeben und dort abgefragt, wo die App installiert wird.
- **Eine App installieren**: Drücke auf der Apps-Seite auf **Neue App**, dann auf **Von einer Datei installieren** und wähle eine `.hydor-app`-, `.zip`- oder `.json`-Datei (bis zu 160 MB). Oder ziehe die Datei auf die Apps-Seite.

Bevor etwas angelegt wird, zeigt eine Karte in einfachen Worten, worum es sich handelt:

- ihren Namen und was sie tut, **Welche Angaben die App benötigt** (die optionalen Fragen sind markiert), **Was du erhältst**, **Wie es funktioniert**, **Agenten können die App verwenden** mit einem Schalter, der verhindert, dass Agenten sie ausführen, und **Ein erforderlicher Key** (oder **Erforderliche Keys**), der jetzt oder beim ersten Ausführen angegeben werden kann;
- **Lokal verwendete Komponenten** (eingeklappt, und von selbst geöffnet, wenn etwas einen Blick braucht):
  - wer die Arbeit erledigt, ihre Schritte, ihre eigenen Dateien, die Skripte ihrer Ansicht und die Bibliotheken, die sie laden, ihre Bildschirme;
  - die Tools, die sie verwenden darf, die Modelle, die sie nutzt, die Apps, die mitkommen, was sie installiert und die Befehle, die sie verwendet;
  - was sie speichert, ob sie sich etwas merkt, und ihre Limits.

Jedes Modell wird so angezeigt: wie hier eingerichtet, hier unter einem anderen Namen, über OpenRouter (wird beim ersten Ausführen zu deinen Modellen hinzugefügt, sein Key wird zusammen mit den Keys der App abgefragt) oder hier nicht eingerichtet. Wähle in diesem Fall eines deiner Modelle als Ersatz oder überlasse es dem Standard des Agenten. Drücke auf **Installieren**.

Manches ändert sich beim Installieren, und die Karte sagt, was:

- Ein Ordner, in dem sie anderswo gearbeitet hat, wird weggelassen (jede Ausführung bekommt einen eigenen);
- ein Modus, der jeden Schritt ohne Rückfrage erlaubt, startet stattdessen als **Automatisch**;
- ein Agent, der auf diesem Computer fehlt, wird entfernt;
- eine mitgelieferte App, die mit einer bei dir vorhandenen identisch ist, wird weiterverwendet; sonst wird sie neben deiner installiert;
- ihre öffentliche Seite startet geschlossen, und sie hat keine API-Keys.

Die Datei einer fertigen App legt fest, um welche App es sich handelt: Wenn du diese App deinstalliert hast, bringt das Installieren der Datei sie zurück (**Wieder installiert**); wenn du sie hast, wird die Datei als Kopie deiner eigenen App installiert, die du beliebig ändern kannst.

Beim Herunterladen des Codes einer Web-App unter macOS und Linux bleiben Dateinamen mit Leerzeichen oder Zeilenumbrüchen erhalten. Beim Verknüpfen ihrer Flows wird verhindert, dass der Ordner einer Agent-App in sich selbst verschoben wird, auch wenn verschiedene Pfade denselben Ordner bezeichnen.

Änderungen an der **hydor.json** einer Web-App werden beim nächsten Öffnen ihrer Seite oder Abrufen ihres Zustands wirksam, auch wenn der Zeitstempel gleich bleibt. Wenn du eine ungültige Datei korrigierst, verschwindet der Fehler nach dem nächsten Lesen.

## Einen Agenten fragen

- Welches Backend kann Code-Schritte ausführen und welches Speicherlimit hat Python?

Agenten in Hydor können über die API Apps für dich erstellen und ausführen, mit deinem OK auf einer Karte. Zum Beispiel:

- „Finde die App, die eine dreitägige Reise auf einer Karte darstellen kann. Plane mein Wochenende in Lissabon und fasse nahe beieinanderliegende Ziele zusammen, um die Wege zu verkürzen.“
- "Erstelle mit Podcast Studio ein Skript aus meinem Ordner podcast/ und zeig mir die übersprungenen Dateien. Schätze vor dem Ausführen den lesbaren Text."
- „Erstelle eine App namens Wochenbericht, die nach einem Projekt und einem Zeitraum fragt und mit einer Zusammenfassung und einer Tabelle der Änderungen antwortet.“
- „Erstelle mir eine App, die mir sagt, an welchen Tagen diese Woche das beste Strandwetter in der Nähe einer Stadt ist, die ich nenne.“ (der App builder zeigt zuerst eine Skizze und baut sie, wenn du es sagst)
- „Erstelle mir eine Web-App für meinen Fahrradladen, in der Kunden Reparaturen buchen und eine Anzahlung leisten.“ (wenn du nicht sagst, welche Art, kann der Agent die Arten auf einer Karte zeigen und dann eine Skizze, bevor etwas angelegt wird)
- „Prüfe meine Buchungs-App und behebe, was die Prüfungen auf ihren Seiten finden.“
- „Schalte in diesem Browser die technischen Details ein.“
- „Füge meinen Server unter deploy@203.0.113.7 hinzu und starte meine Fahrradladen-App dort als https://bikes.example.com.“ (vor jedem Schritt, der etwas ändert, fragt er auf einer Karte nach, und den Fingerabdruck vergleichst du selbst)
- „Läuft meine Fahrradladen-App auf dem Server? Zeig mir ihre letzten Fehler.“
- „Mach aus dieser Sitzung eine App, die ich erneut ausführen kann.“
- „Der Assistent meiner Helpdesk-App soll meine Modelle nutzen dürfen, bis zu zwei Dollar am Tag.“ (die Karte auf ihrer Seite fragt dich zuerst)
- „Meine Fahrradladen-App soll ihre E-Mails von meinem Konto aus senden dürfen, bis zu 50 am Tag.“ (sie fragt dich zuerst auf einer Karte)
- „Zeig die Antwort meiner App Preisvergleich als Vergleichskarte statt als Tabelle.“
- „Hefte den Reiseplaner und meinen Wochenbericht oben auf der Apps-Seite an, den Bericht zuerst.“
- „Welche Apps habe ich zuletzt verwendet, und wie liefen ihre letzten Ausführungen?“
- „Führe meinen Preisvergleich noch einmal mit denselben Antworten wie beim letzten Mal aus.“
- „Plane eine viertägige Reise nach Lissabon im Mai für uns zwei.“ (der Reiseplaner läuft hier und fragt nach dem, was er braucht)
- „Tausche Tag 2 und 3, und gestalte den letzten Tag entspannter.“ (nachdem eine App hier gelaufen ist: Die Änderung geht an ihre Karte, die sich aktualisiert)
- „Wie ist das Wetter diese Woche in Zermatt? Und was kann ich mit Eiern, Spinat und Kartoffeln kochen?“ (der Wetterausblick und Koche mit dem, was du hast laufen hier, und jede zeigt ihre Antwort in ihrer Ansicht)
- „Frag mich zum Römischen Reich ab, zehn schwere Fragen.“
- „Finde Hundeparks und Cafés in der Nähe des Alexanderplatzes in Berlin.“ (die App Einen Ort erkunden läuft hier und fragt zuerst, es sei denn, sie steht auf deiner Liste)
- „Führe meinen Reiseplaner aus, ohne jedes Mal zu fragen.“ (der Agent setzt ihn unter **Ohne Rückfrage ausführen**, so wie es **Immer ausführen** auf seiner Karte tut)
- „Führe die App Reiseplaner für Lissabon aus, vier Tage ab dem 20. November, und zeig mir das Ergebnis, wenn sie fertig ist.“
- „Führe meine App Firmenrecherche für jede dieser 20 Firmen aus und gib mir die Tabelle.“
- „Führe meinen Reiseplaner jeden Freitag um 18:00 Uhr für Lissabon aus, drei Tage.“
- „Öffne eine öffentliche Seite für meine App Anschreiben, mit höchstens 1 $ pro Tag.“
- „Stoppe alle Ausführungen meiner App Preisvergleich und widerrufe ihre API-Keys.“
- „Deinstalliere die App Wöchentliche Nachrichtenübersicht und verhindere, dass Agenten in Sitzungen meine App Preisvergleich ausführen.“
- „Erstelle eine App mit Schritten, die jeden Link liest, den ich sende, ihn mit einem schnellen Modell zusammenfasst und in einer Leseliste speichert.“
- „Erstelle eine App, die nach einem meiner Projekte fragt, herausfindet, was seine Dokumente zu einem Thema sagen, und ein zweiseitiges Briefing schreibt.“
- „Erstelle eine App, die das Plugin Audio und Video braucht und mir sagt, wie lang eine Aufnahme ist.“
- „Meine Quiz-App soll mit Schnell denken.“
- „Führe die fertigen Apps mit Custom aus, aber behalte Codex für den Deep-Research-Bericht.“
- „Lege Über dich fest: Ich wohne in Lyon, bin Vegetarier, und wir haben Netflix und Canal+.“ (der Agent fragt nach deinem OK, bevor er Über dich ändert)
- „Meine App Rezeptideen soll nur einmal nach der Ernährungsweise fragen, und zwar aus Über dich, und in meiner Sprache antworten.“
- „Füge meiner App Konkurrenzbeobachtung einen Schritt hinzu, der mir nur Bescheid sagt, wenn sich etwas geändert hat.“
- „Meine App Einkaufsscout soll mich, nachdem sie die Produkte gefunden hat, fragen, welche ich vergleichen will, als Auswahl zum Abhaken, und dann nur diese vergleichen.“
- „Installiere die App aus reading-list.hydor-app in meinem Ordner Downloads.“
- „Erstelle eine App, die das Wetter für eine Stadt von OpenWeather zusammenfasst. Sie braucht meinen OpenWeather-API-Key.“
- „Füge der Ansicht meiner App Städtetrip eine Karte der Stationen und ein Diagramm mit den Kosten pro Tag hinzu.“
- „Füge die Fotos aus ~/Pictures/Lisbon meiner App Städtetrip hinzu und zeig sie auf ihrer ersten Seite.“
- „Gib der Ansicht meiner App Wochenbericht ein 3D-Diagramm der Zahlen, als Widget mit three.js.“
- „Gib meiner Leseliste einen Bildschirm mit den ungelesenen Links oben und einer Schaltfläche, die die Übersicht dieser Woche erstellt.“
- „Gestalte eine Ansicht für meine App Wochenbericht: eine Seite mit der Zusammenfassung und den Zahlen oben und eine Seite, die jede Änderung als Karte zeigt, die ich abhaken kann.“
- „Füge in der Ansicht meiner App Preisvergleich bei jedem Shop eine Schaltfläche hinzu, die sie nur für diesen Shop noch einmal ausführt.“
- „Mach meine App Link-Übersicht robuster und probiere sie zuerst an ihren Beispielen aus.“
- „Der Schritt Titel nachschlagen meiner App Link-Übersicht soll seine Arbeit an einen Agenten übergeben, wenn er fehlschlägt.“
- „Die letzte Ausführung von Zitat-Alarmen kam fast leer zurück: Was konnte ihr fehlen, und warum?“
- „Lass Entdecken jeden Morgen um 6:30 Uhr eine neue Ausgabe machen, immer mit Formel 1 darin.“
- „Gib meinem Reiseplaner eine eigene App mit einer Liste meiner Reisen.“
- „Die Agenten in meinen Sitzungen sollen die Ergebnisse meiner App Recherche-Schreibtisch nachschlagen, aber keine hinzufügen dürfen.“ (der Agent schaltet **In Sitzungen** auf einer Karte für die App ein, die nur liest)
- „Finde heraus, was mein Recherche-Schreibtisch über die Straßenbahn 28 sagt.“ (ein Agent in einer Sitzung ruft die eigene Suche der App als du auf)
- „Starte meine Fahrradladen-App in Hydor.“ (der Agent fragt zuerst auf einer Karte, und die Schritte erscheinen, sobald sie enden)
- „Läuft meine Fahrradladen-App, und wann war ihr letztes Backup?“
- „Spiel das Backup von heute Morgen zurück.“
- „Welche Keys braucht meine Fahrradladen-App noch, bevor sie starten kann? Frag mich danach.“
- „Füge die App in meinem Ordner Notizen zu Hydor hinzu, prüfe ihre hydor.json und behebe, was fehlschlägt.“
- „Welchen E-Mail-Dienst soll meine Fahrradladen-App verwenden? Lass mich auswählen.“ (der Agent legt die Auswahl auf eine Karte und fragt dann nach den Keys)

- "Öffne meine Web-App und ihre Entwicklungsvorschau auf diesem Mac."
- "Lade den Code dieser Web-App herunter und prüfe, dass die Namen der Quelldateien erhalten bleiben."

Ordnerquellen werden vor und nach dem Lesen mit der geöffneten Datei und dem gewählten Ordner abgeglichen. Ein geänderter Pfad wird übersprungen, bevor sein Inhalt den Autor erreicht.

Das eigenständige Podcast-Studio-Plugin prüft Ordnerquellen auf dieselbe Weise.
