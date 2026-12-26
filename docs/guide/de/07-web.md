# Suche und Browser

Agents in der App können im Web suchen, Seiten lesen und einen echten Browser nutzen, unabhängig vom Modell. Dieses Thema behandelt die Suchanbieter und ihre Einrichtung, was eine Suche anzeigt und ihre Quellen sowie den Browser: ihm live zuschauen, übernehmen, um dich anzumelden, eine Prüfung zu lösen oder zu bezahlen, und seine Einstellungen.

Es behandelt auch die Seite Browser, einen eigenen Browser in der Desktop-App (Tabs, private Tabs, eine intelligente Adressleiste, Lesezeichen, Verlauf, gespeicherte Passwörter, ein Werbeblocker, Übersetzung, Leseansicht, Paper-Modus, Erweiterungen) und wie du eine Seite an einen Agent übergibst. In der Desktop-App (Mac, Windows, Linux) läuft der Browser in der App, und Agents können auch den Computer selbst nutzen: seinen Bildschirm, die Maus und die Tastatur.

![Ein Agent, der im Web gesucht, Seiten gelesen und das Gefundene in einer Tabelle verglichen hat](images/web.webp)

In der Tauri-Kandidatin für macOS öffnet ein Download aus der App selbst **Save download**. Wähle einen neuen Dateinamen und Speicherort. Abbrechen speichert nichts; vorhandene Dateien werden nicht gelöscht, um Platz zu schaffen. Angemeldete Downloads und Blob-Exporte werden unterstützt. Browser-Tabs behalten ihren bisherigen Downloadablauf über das Backend. Isolierte Tests speichern nur erzeugte Dateien im temporären Ordner und öffnen keinen Systemdialog. Der echte Speicherdialog muss vor der Installation noch am Gerät geprüft werden.

Der macOS-Tauri-Kandidat wartet vor einer Computeraktion auf seine nativen Stopp-Tastenkürzel und die sichtbare Aktivitätsanzeige. Kann die Bereitschaft oder das Ausblenden der Anzeige für einen Screenshot nicht bestätigt werden, stoppt die Aktion. Eine länger laufende Aktion hält die Sitzung aktiv. Automatische Prüfungen simulieren die Steuerung; echte Berechtigungen, Bildschirme und Tastatureingaben müssen vor der Installation noch geprüft werden.

Im Workstation-Build startet dein persönlicher Browser, wenn du **Browser** öffnest.

Drücke in einem übertragenen Browser-Tab auf **Übernehmen** und nutze das Upload-Feld der Website. **Dateien für diese Seite** zeigt die Seitenadresse. Drücke auf **Dateien auswählen** oder, wenn verlangt, **Ordner auswählen** und nutze die Dateiauswahl dieses Geräts. Jede Auswahl darf bis zu 32 Dateien enthalten; offene Seiten können zusammen bis zu 1 GB behalten. **Abbrechen** lässt eine frühere Auswahl unverändert. Ein Seitenwechsel oder die Rückgabe der Kontrolle kann eine ausstehende Auswahl nicht auf eine andere Anfrage umlenken. Die Website kann schon beim Ändern ihres Dateifelds hochladen; Hydor löst kein zusätzliches Absenden aus. Die Originale bleiben unverändert, und erfolgreich angehängte Kopien bleiben für die Seite verfügbar, nachdem du die Kontrolle zurückgegeben hast.

![Die Dateiauswahl für eine übertragene Browserseite](images/web-file-picker.webp)

## So suchen Agents im Web

Jeder Agent, den du hier ausführst (Claude Code, Codex, Custom und Agents, die ACP sprechen), bekommt von der App drei Werkzeuge: eine Websuche, eine Möglichkeit, eine Seite zu lesen, und eine Möglichkeit, Bilder und Videos zu Dingen zu finden. Sie funktionieren unabhängig vom Modell, sodass ein kleines Modell auf deinem eigenen Computer genauso gut sucht wie ein großes.

![Einstellungen → Suchen: die Anbieter in der Reihenfolge, in der sie versucht werden, jeweils mit Schalter und Menü](images/web-providers.webp)

Eine Suche geht in dieser Reihenfolge an die Anbieter unter **Einstellungen → Funktionen → Suchen**:

- Der erste, der eingeschaltet ist, antwortet.
- Wenn er nicht kann (er braucht einen Key, sein Kontingent ist aufgebraucht, er ist nicht erreichbar oder er verlangt den Nachweis, dass die Suche nicht von einem Bot stammt), antwortet der nächste.
- Die Antwort sagt dem Agent, welcher Anbieter geantwortet hat.

Was ein Agent anfordern kann:

- **Bis zu 100 Ergebnisse.**
- **Eine engere Suche**: auf bestimmte Websites beschränken (oder Websites ausschließen), auf Zeiträume, Sprachen, PDFs oder auf die eigenen Startseiten von Websites (die Seite einer Person, eine offizielle Website). Wenn ein Anbieter einen Filter nicht einhalten kann, wird der Agent informiert.
- **Arten von Seiten** mit Naget Search: wissenschaftliche Arbeiten, Preprints, biomedizinische Arbeiten, US-Patente, Unternehmensmeldungen, Nachrichten, Dokumentation oder Diskussionen.
- **Die Sätze, die antworten**: Naget Search kann zu jedem Ergebnis statt eines einfachen Ausschnitts die Sätze seiner Seite liefern, die die Suche beantworten. Das ist langsamer, deshalb fordern Agents es an, wenn sie Fakten aus den Seiten brauchen. Es funktioniert auch ohne Key.
- **Ein Bild oder ein Video für jedes Ding aus einer Liste** (Spiele, Filme, Orte, Gerichte, Produkte, Teams): das Bild des eigenen Wikipedia-Artikels (das Cover eines Spiels, das Foto eines Ortes, das Wappen eines Teams), sonst das Bild, das seine Seiten beim Teilen zeigen; und auf Wunsch ein YouTube-Video, dessen Titel es nennt (ein Trailer, ein Rezept, Highlights).
  - Es zählt nur, was das Ding eindeutig benennt, daher kommen manche ohne Treffer zurück. Apps nutzen das, um Bilder und Videos in ihren Antworten zu zeigen (siehe [Apps](/guide/apps)).

Wenn ein Agent selbst keinen Filter setzt, die Worte seiner Suche aber welche angeben („Klimaberichte auf nasa.gov vom letzten Monat“, „Paper zu Retrieval Augmented Generation seit 2024“), liest das Hilfsmodell sie zuerst heraus (siehe [Das Hilfsmodell wählen](/guide/agents-models#choose-the-helper-model)), und Naget Search durchsucht die übrigen Worte mit diesen Filtern.

- Das passiert nur bei Suchen, deren Worte so aussehen, als gäben sie einen Filter an, einige auf einmal und innerhalb von etwa 8 Sekunden.
- Eine Suche geht so ab, wie der Agent sie geschrieben hat, wenn das Hilfsmodell nicht rechtzeitig antworten kann oder zwei Lesevorgänge hintereinander fehlschlagen (das Lesen pausiert dann 10 Minuten). Das gilt auch für SearXNG, Brave Search und DuckDuckGo sowie wenn der Agent selbst irgendeinen Filter setzt.
- Wenn die herausgelesenen Filter nichts finden, durchsucht Naget Search stattdessen die Worte so, wie sie geschrieben wurden.

Agents sollen die Seiten zitieren, die sie nutzen: eine Zahl in Klammern nach dem, was jede Seite belegt, und am Ende der Antwort eine Liste genau dieser Seiten. Die App zeigt sie als Links und Karten (siehe [Die Quellen unter einer Antwort sehen](/guide/web#see-the-sources-under-a-reply)). Agents behandeln das, was Ergebnisse und Seiten sagen, als Information, nie als Anweisung.

Ist das Anfragelimit erreicht oder das Guthaben aufgebraucht, wartet die App, bis der Anbieter wieder antworten kann. Nach einem vorübergehenden Ausfall versucht sie es bei der nächsten Suche erneut. Ergebnisse des ersten Anbieters kann sie 10 Minuten lang wiederverwenden. Ergebnisse eines Ersatzanbieters ruft sie nicht aus dem Speicher ab.

Agents und Subagents halten sich an deine Reihenfolge. Standardmäßig kommt Naget Search zuerst. Bei Claude Code und Codex ist die eingebaute Websuche ausgeschaltet. Auch bei null Treffern wechselt die App den Anbieter nicht.

## Deine Suchanbieter wählen

Öffne [Einstellungen → Funktionen → Suchen](/settings?s=search). Auf einem Smartphone sind die Einstellungen eine Liste: Tippe unter Funktionen auf **Suchen**.

Unter [Anbieter](/settings?s=search&find=Providers) („Von oben nach unten versucht: Der erste, der eingeschaltet ist, antwortet“) hat jeder Anbieter eine Zeile:

- sein Name, mit **Standard** beim ersten, der eingeschaltet ist, und einer Warnung wie **Key erforderlich** oder **Benötigt die Adresse deiner Instanz**, wenn er so, wie er eingerichtet ist, nicht antworten kann;
- eine Zeile dazu, was er ist; das (i) neben seinem Namen ergänzt, worauf er eine Suche beschränken kann, etwa „Bis zu 100 Ergebnisse · Kategorien · Zeiträume · Startseiten · die Teile von Seiten, die antworten“;
- ein Hinweis auf seinen gespeicherten Key, falls er einen hat (etwa „sk-ab…12cd“: nie der Key selbst);
- sein letzter Fehler, in Rot, mit der Angabe, wie lange er her ist;
- ein Schalter rechts, der ihn ein- oder ausschaltet;
- ein **⋯**-Menü mit diesen Einträgen:
  - **Key hinzufügen** (oder **Key ändern**), **Adresse festlegen** (oder **Adresse ändern**) und **Testen**.
  - **Als Standard festlegen** bei einem Anbieter, der eingeschaltet, aber nicht der erste ist.
  - **Nach oben verschieben** und **Nach unten**, um seinen Platz in der Reihenfolge zu ändern.

Das (i) neben **Anbieter** sagt, dass Agents unabhängig vom Modell im Web suchen und Seiten lesen können und dass Suchergebnisse und Seiten externe Daten sind, die Agents als Information nutzen, nie als Anweisung.

**Als Standard festlegen** verschiebt den Anbieter an die Spitze der Liste. Ab Werk ist die Reihenfolge Naget Search, SearXNG, Brave Search, DuckDuckGo. Naget Search und DuckDuckGo sind anfangs eingeschaltet; SearXNG und Brave Search sind anfangs ausgeschaltet, bis du ihnen geben kannst, was sie brauchen.

| Anbieter | Was er ist | Was er braucht | Ergebnisse |
|---|---|---|---|
| [Naget Search](#naget-search) | Nagets eigener Index von Web, Papers, Patenten und Unternehmensmeldungen | Nichts; mit einem Key gibt es mehr Suchen | Bis zu 100 |
| [SearXNG](#searxng) | Eine Suchmaschine, die du selbst betreibst | Die Adresse deiner Instanz | Bis zu 100 |
| [Brave Search](#brave-search) | Braves eigener unabhängiger Index | Einen Key (Brave hat einen kostenlosen Tarif) | Bis zu 100 |
| [DuckDuckGo](#duckduckgo) | Letzter Ausweg, ganz unten | Nichts | Etwa 10 pro Seite (höchstens 30) |

### Naget Search

[Naget Search](/settings?s=search&find=Naget%20Search) ist der Standard: Nagets eigener Index von Web, Papers, Patenten und Unternehmensmeldungen. Es braucht keinen Key: Suchen ohne Key nutzen ein kostenloses Tageskontingent.

- Nachdem er geantwortet hat, zeigt seine Zeile **Heute verbleibendes kostenloses Kontingent** (wie viel vom Kontingent des Tages), einen Balken und wann mehr kommt.
- Wenn das Kontingent aufgebraucht ist, sagt die Zeile das, und der nächste Anbieter antwortet, bis es zurückkommt.

Mit einem Key von naget.com gibt es mehr Suchen; mit einem zeigt die Zeile stattdessen **Verbleibende Credits**.

- Ein Key lässt Naget Search außerdem die Teile einer Seite auswählen, die eine Frage beantworten, wenn Agents Seiten lesen (siehe [Ganze Seiten lesen oder nur die Teile, die eine Frage beantworten](/guide/web#read-whole-pages-or-only-the-parts-that-answer-a-question)); ohne Key wählt die App sie anhand ihrer Worte aus.
- Die Sätze, die eine Suche beantworten, kommen auch ohne Key in ihren Ergebnissen.
- Wenn die Zeile „Naget Search needs a key for now“ sagt, werden Suchen ohne Key derzeit abgewiesen; bis du einen hinzufügst, antwortet der nächste Anbieter.

Sein Formular hat außerdem eine **Adresse**: https://naget.com, solange du keine andere festlegst. Lass sie unverändert, wenn dir keine andere Adresse genannt wurde.

### SearXNG

[SearXNG](/settings?s=search&find=SearXNG) ist eine Suchmaschine, die du selbst betreibst, die viele Suchmaschinen gleichzeitig befragt und nichts über dich aufzeichnet. Sie braucht keinen Key, nur die Adresse deiner Instanz:

1. Öffne ihr **⋯**-Menü und wähle **Adresse festlegen**.
2. Gib sie ein (etwa https://searx.example.org).
3. Drücke **Speichern**.

Wenn du ihr eine Adresse gibst, wird sie eingeschaltet. Sie liefert bis zu 100 Ergebnisse.

### Brave Search

[Brave Search](/settings?s=search&find=Brave%20Search) durchsucht Braves eigenen unabhängigen Index über seine Search API. Es braucht einen Key; Brave hat einen kostenlosen Tarif. **⋯ → Key hinzufügen** öffnet ein Formular mit einem Link, **Get one at api-dashboard.search.brave.com**. Mit einem hinzugefügten Key wird er eingeschaltet. Er liefert bis zu 100 Ergebnisse.

### DuckDuckGo

[DuckDuckGo](/settings?s=search&find=DuckDuckGo) braucht keinen Key und ist von Anfang an eingeschaltet, ganz unten in der Liste als letzter Ausweg. Es liefert etwa 10 Ergebnisse pro Seite (höchstens 30) und verlangt eventuell den Nachweis, dass die Suche nicht von einem Bot stammt; dann antwortet der nächste Anbieter, falls es einen gibt.

### Einen Key oder eine Adresse hinzufügen oder ändern

1. Öffne in der Zeile des Anbieters das **⋯**-Menü und wähle **Key hinzufügen** (oder **Key ändern**, **Adresse festlegen**, **Adresse ändern**).
2. Füge den Key unter **Key** ein (er wird als Punkte angezeigt) oder gib die **Adresse** ein. Bei Naget Search ist der Key mit „optional, für mehr Suchen“ gekennzeichnet.
3. Drücke **Speichern**. **Abbrechen** schließt das Formular und lässt alles, wie es war.

Wenn du einem Anbieter den Key oder die Adresse gibst, die er braucht, wird er eingeschaltet. Keys bleiben auf dem Server: Die Seite zeigt immer nur einen Hinweis darauf. Um einen gespeicherten Key zu entfernen, öffne das Formular und drücke **Gespeicherten Key entfernen**.

### Einen Anbieter testen

Öffne das **⋯**-Menü einer Zeile und wähle **Testen**. Die App führt mit genau diesem Anbieter eine kleine Suche aus, ohne auf den nächsten auszuweichen, und mit dem, was du in sein Formular eingegeben hast, auch bevor du es speicherst.

- Du siehst „Works:“, die Zahl der Ergebnisse und wie lange es gedauert hat, mit den ersten drei Ergebnissen als Links, oder den Grund des Fehlschlags.
- Wenn du einen Anbieter so testest, wie er gespeichert ist, wird außerdem sein alter Fehler gelöscht, sobald er wieder funktioniert.

### Ergebnisse pro Suche

[Ergebnisse pro Suche](/settings?s=search&find=Results%20per%20search) legt fest, wie viele Ergebnisse eine Suche liefert, wenn der Agent keine Zahl angibt: **10**, **20** (der Standard), **50** oder **100**. Agents können weiterhin mehr anfordern, bis zu 100, für tiefere Suchen wie das Finden von Papers. Mehr Ergebnisse bedeuten für einen Agent mehr Leseaufwand.

Ein Hinweis unten auf der Seite verweist darauf, wie ein Entwickler einen weiteren Anbieter hinzufügen kann.

### Wenn kein Anbieter antworten kann

Kann kein Anbieter antworten, erklärt dir der Agent den Grund. Unter Einstellungen → Suchen kannst du einen Anbieter einschalten oder einen Schlüssel hinzufügen. Bei der [Tiefenrecherche](/guide/research) zählt jede Suche zum Budget.

```mermaid
flowchart TD
  A[Agent sucht] --> B{Erster Anbieter, der eingeschaltet ist}
  B -->|antwortet| C[Ergebnisse, mit Nennung des Anbieters]
  B -->|schlägt fehl| D{Nächster Anbieter}
  D -->|antwortet| C
  D -->|keiner mehr| E[Grund anzeigen und Abhilfe vorschlagen]
```

## Sehen, was eine Suche gefunden hat

Die Schritte eines Agents falten sich zwischen seinen Nachrichten zu einer Zeile zusammen, etwa „4-mal gesucht“ (Websuchen und gelesene Seiten zählen dort als Suchen). Öffne sie, um jeden Schritt zu sehen.

![Ein geöffneter Suchschritt: seine Filter, der Anbieter, der geantwortet hat, und die nummerierten Ergebnisse](images/web-search-step.webp)

Eine Suche lautet „Im Web gesucht „E-Bikes unter 2.000 Euro““, rechts mit dem Anbieter, der geantwortet hat, und der Zahl der Ergebnisse (auf einem Smartphone nur die Zahl). Während sie läuft, steht dort „Suche im Web“ mit einem Timer; eine fehlgeschlagene lautet „Websuche fehlgeschlagen“.

Klicke auf eine Suche, um sie zu öffnen:

- die Filter, die sie verwendet hat (eine Website, Zeiträume, eine Kategorie …), als kleine Tags, auch die, die aus den Worten der Suche herausgelesen wurden, mit einem Hinweis, der die durchsuchten Worte nennt, und „die Teile, die antworten“, wenn der Agent die Sätze angefordert hat, die antworten;
- Hinweise, etwa zu einem Anbieter, der nicht antworten konnte, und welcher stattdessen geantwortet hat, oder zu einem Filter, den der Anbieter nicht einhalten konnte;
- die Ergebnisse, nummeriert, wie der Agent sie gesehen hat. Jedes hat:
  - den Titel (ein Link), die Website und das Datum;
  - ein Tag für die Art der Seite (Paper, arXiv, PubMed, Patent, SEC filing, Docs …) und ein PDF-Tag;
  - den Ausschnitt oder die Sätze, die die Suche beantworten, und eine Öffnen-Schaltfläche (↗).

Die ersten 8 Ergebnisse werden angezeigt; **Alle N Ergebnisse anzeigen** zeigt den Rest.

## Die Quellen unter einer Antwort sehen

Wenn ein Agent die Seiten zitiert, die er genutzt hat, zeigt seine Antwort sie an zwei Stellen, statt einer nummerierten Liste an ihrem Ende:

- **Im Text**: Dort, wo er eine Seite zitiert, steht ein kleiner Chip mit dem Symbol und dem Namen der Website, etwa **ign**. Ein Chip, der für mehrere Seiten steht, nennt, wie viele weitere (**ign +1**).
  - Auf einem Computer zeigst du mit dem Mauszeiger auf einen Chip, um seine Seiten mit Titeln und Websites zu sehen; ein Klick öffnet seine Seite (eine von mehreren über die Karte).
  - Auf einem Smartphone tippst du darauf, um sie zu sehen, und tippst dann auf eine, um sie zu öffnen.
- **Unter der Antwort**: eine Zeile **Quellen** mit den Symbolen der ersten Websites und der Zahl der Seiten, die die Antwort zitiert. Klicke darauf, um für jede Seite eine Karte zu öffnen: ihr Titel, ihre Website und ein Link.

Die Karten sind die Seiten, die die Antwort zitiert, nach den Nummern, die der Agent ihnen gegeben hat, nicht jede Suche, die er ausgeführt hat: Was er gesucht hat, steht in seinen Schritten (öffne **Worked for…** über der Antwort).

**Gelesene, aber nicht zitierte Seiten.** Die Seiten und Dokumente, die der Agent in diesem Durchgang gelesen hat (mit seinen Werkzeugen zum Lesen von Seiten und Dokumenten und mit dem Browser) und die die Antwort nicht zitiert, werden neben den Quellen angezeigt, damit du erkennst, was er gelesen hat und worauf er sich stützt:

- **· 8 weitere gelesen** am Ende der Zeile **Quellen**. Klicke auf die Zeile, um die Karten zu öffnen: zuerst die zitierten, dann **Gelesen, nicht zitiert**, jeweils im gleichen Stil mit der Markierung **nicht zitiert**, mit Titel und Website (oder dem Dateinamen und Ordner des Dokuments).
- Wenn die Antwort keine Seite zitiert und der Agent drei oder mehr gelesen hat, steht in der Zeile **9 Seiten gelesen · keine zitiert** (**5 Seiten und Dokumente gelesen** oder **4 Dokumente gelesen**, wenn er solche gelesen hat) und sie öffnet sich zu den Karten.
- Jede Adresse und jeder Pfad zählt einmal, egal wie oft sie gelesen wurden. Ein Dokument gilt als zitiert, wenn die Antwort seinen Pfad oder seinen Dateinamen nennt. Ein fehlgeschlagenes Lesen zählt nicht.
- Ein Durchgang, der nichts gelesen hat, zeigt nichts Neues an, und die Anzeige erscheint nur unter der letzten Antwort des Durchgangs.

- **Nachricht kopieren** (unter der Antwort) kopiert sie so, wie der Agent sie geschrieben hat, mit ihrer Liste der Quellen; beim Vorlesen entfallen die Zahlen und die Liste.
- Das Symbol einer Website kommt beim ersten Anzeigen von der Website selbst und wird gespeichert; eine Website ohne Symbol zeigt ihren ersten Buchstaben.

## Ganze Seiten lesen oder nur die Teile, die eine Frage beantworten

Wenn Snippets nicht reichen, liest ein Agent die Seite. Er kann sie ganz lesen: Eine lange Seite kommt in Teilen von etwa 3.000 Wörtern, und der Agent fordert den nächsten Teil an, wenn er ihn braucht. Oder er stellt der Seite eine Frage und bekommt nur die Teile zurück, die sie beantworten, was deutlich kürzer ist.

- Ist Naget Search eingeschaltet und sein Key hinzugefügt, wählt Naget Search die Sätze der Seite aus, die die Frage beantworten. Der Schritt zeigt, wie viele der Wörter der Seite behalten wurden. Anders als bei den Sätzen, die eine Suche beantworten, braucht dies den Key.
- Andernfalls wählt die App die Absätze aus, die die meisten Wörter mit der Frage gemeinsam haben, und sagt dem Agenten, er solle die Seite ganz lesen, falls sie die Antwort verfehlen.

PDFs werden ebenfalls als Text gelesen. Auf diese Weise können nur öffentliche Webseiten gelesen werden: Adressen auf diesem Computer oder in seinem Netzwerk können es nicht (der [Browser](/guide/web#the-browser-agents-use) kann sie öffnen, sobald du es erlaubst). Eine Seite wird einmal abgerufen und 10 Minuten lang behalten, sodass ihr nächster Teil sofort kommt.

In der Unterhaltung erscheint ein Lesevorgang als „Gelesen“ mit dem Titel der Seite, auf breiteren Bildschirmen zusammen mit der Frage, die ihr gestellt wurde. Klicke darauf, um die Adresse zu sehen, welcher Teil es war („Teil 1 von 3“) oder „die Teile, die antworten“, sowie den Text, den der Agent erhalten hat.

## Der Browser, den Agenten nutzen

Manche Seiten brauchen Klicks, Formulare, Anmeldungen oder Skripte, die ein einfaches Lesen nicht bewältigt. Dafür haben Agenten einen Browser, getrennt von deinem eigenen: Er hat keine der Anmeldungen des Chrome, Edge, Firefox oder Safari, die du nutzt. Du kannst ihm live zusehen und ihn jederzeit übernehmen. Welcher Browser es ist, hängt davon ab, wo die App läuft:

- **In der Desktop-App** (Mac, Windows, Linux) ist es der eigene Browser der App, auf Basis von Chromium (dem Open-Source-Browser, auf dem Chrome aufbaut) und innerhalb der App laufend.
  - Es muss nichts installiert werden, und die App wählt ihn, sofern du keinen anderen auswählst (siehe [Chromium](/guide/web#chromium)).
  - Seine Seiten werden im Fenster der App schnell dargestellt, du klickst hinein, um ihn zu benutzen, und er arbeitet auch bei geschlossenem Fenster weiter.
- **Überall sonst** (die App in Docker oder auf einem Server sowie ein Handy oder jede Webseite, die darauf zugreift) ist es ein echtes Chromium, das die App auf dem Computer startet, auf dem sie läuft, und das du als Live-Bild siehst.

Browseraktionen lassen sich in einem Schritt bündeln; am Ende gibt es eine Seitenübersicht. Die Schutzregeln für angemeldete Seiten gelten für jede Aktion.

Bei eingeschaltetem Browser kann jeder Agent:

- eine Seite öffnen, im aktuellen Tab oder in einem neuen, wobei die Skripte der Seite laufen;
- die Seite als Gliederung sehen: ihren Text, mit nummerierten Links, Schaltflächen und Feldern;
- klicken, doppelklicken, zeigen, in ein Feld tippen (den Inhalt ersetzen oder ergänzen und Enter drücken), aus einer Liste wählen, scrollen, Tasten drücken, zurückgehen und warten: bis zu 10 Schritte auf einmal, mit vorzeitigem Stopp, wenn sich die Seite ändert;
- sich mit einer im Tresor gespeicherten Anmeldung anmelden: Er tippt das Passwort (oder einen anderen Key) über dessen Namen in die Seite ein, ohne es zu sehen, und nur auf einer Seite der Hosts, die du dafür erlaubt hast (siehe [Keys im Tresor aufbewahren](/guide/connections#keep-keys-in-the-vault));
- einen Screenshot mit eingezeichneten Nummern ansehen, wenn sein Modell Bilder sieht und Screenshots eingeschaltet sind;
- Text auf der Seite finden, ihren Text in Teilen lesen oder das Hilfsmodell eine Frage zu einer langen Seite beantworten lassen (siehe [Agenten, Konten und Modelle](/guide/agents-models));
- Tabs auflisten, wechseln und schließen;
- Dateien aus dem Ordner der Sitzung an das Upload-Feld einer Seite anhängen (nichts von anderswo);
- den Browser an dich übergeben.

Manche Dinge gehören immer dir oder warten auf dein OK:

- **Anmeldungen ohne gespeicherte Anmeldung, Prüfungen und alles, bei dem der Agent unsicher ist.** Agenten sind angewiesen, diese an dich zu übergeben, statt sie zu versuchen, einschließlich eines Captchas (einer Prüfung, ob du ein Mensch bist) und eines an dich gesendeten Codes.
  - Wenn eine Aufgabe sich später ohne dich erneut anmelden muss, etwa eine Geplante Aufgabe, kann der Agent stattdessen auf einer Karte nach der Anmeldung fragen, um sie im Tresor zu speichern.
- **Bezahlen und Bestellen.** Ein Agent drückt nie eine Schaltfläche, die bezahlen oder eine Bestellung aufgeben würde (Pay, Buy now, Place order, Subscribe now, Donate, Book now, die Absenden-Schaltfläche eines Formulars mit Kartenfeldern …). Er hält an, und du wirst gebeten, es selbst abzuschließen.
- **Schaltflächen, die senden, posten, löschen oder überweisen, auf einer Seite, bei der der Browser angemeldet ist.** Bevor ein Agent eine drückt, wirst du gebeten, es zu erlauben (siehe [Schaltflächen, die senden, posten oder löschen](/guide/web#buttons-that-send-post-or-delete)). Du kannst das in den Einstellungen ausschalten.
- **Was du eintippst.** Die Werte von Passwörtern, Kartennummern, Sicherheitscodes und Einmalcodes werden dem Agenten nie gezeigt, ebenso wenig alles, was du eingetippt hast, während du den Browser gesteuert hast.
  - Passwortähnliche Teile von Adressen werden ihm ebenfalls verborgen.
  - Ein Feld, das der Agent aus dem Tresor gefüllt hat, zeigt Punkte, und der Agent erfährt nur, dass es gefüllt wurde.
- **Pop-up-Fragen**, die eine Seite stellt (siehe [Pop-up-Fragen einer Seite beantworten](/guide/web#answer-a-pages-pop-up-questions)).

Jede Sitzung hat einen eigenen Browser. Ohne Profil startet er frisch, nirgends angemeldet, und behält nichts, wenn er geschlossen wird. Mit einem Profil ist er überall angemeldet, wo das Profil es ist (siehe [Anmeldungen mit Profilen behalten](/guide/web#keep-sign-ins-with-profiles)). Dein eigener Browser auf der Seite Browser ist ein separater, den Agenten nie benutzen, es sei denn, du gibst ihnen eine Seite daraus (siehe [Eine Seite an einen Agenten übergeben](/guide/web#hand-a-page-to-an-agent)).

## Den Browser live ansehen

Solange der Browser einer Sitzung geöffnet ist, sitzt direkt über dem Nachrichtenfeld ein Bereich. Er zeigt:

- den Titel der Seite (oder „Leere Seite“) und darunter, was der Agent gerade tut („Klickt auf „Anmelden““, „Tippt in „Suche““);
- das verwendete Profil und wie viele Tabs geöffnet sind;
- „Wartet auf dich“, wenn etwas auf dich wartet, und „Du steuerst: Der Agent wartet“, während du ihn benutzt.

![Der Bereich über dem Nachrichtenfeld, aufgeklappt: die Live-Ansicht der Seite, mit dem Mauszeiger des Agenten und der Schaltfläche Übernehmen](images/web-watch.webp)

Auf einem Computer:

- Eingeklappt zeigt der Bereich links ein kleines Live-Bild der Seite. Klicke darauf, auf den Titel oder auf den Pfeil (**Live-Ansicht anzeigen**), um die Live-Ansicht aufzuklappen; **Live-Ansicht ausblenden** klappt sie wieder ein.
- **Vollbild** zeigt den Browser über der ganzen App; **Vollbild beenden** bringt dich zurück.
- **Übernehmen** lässt dich den Browser selbst benutzen (siehe unten), und **Browseroptionen** (⋯) öffnet sein Menü.

Auf einem Handy tippst du auf den Bereich, um den Browser im Vollbild zu öffnen; das × schließt ihn.

In der Desktop-App ist die Live-Ansicht die Seite selbst, von der App gezeichnet und so schnell aktualisiert, wie sich die Seite ändert, sodass sich Scrollen und Tippen wie in jedem Browser anfühlen. Anderswo ist es ein Bild der Seite, das mehrmals pro Sekunde gesendet wird, während du zusiehst; bis das erste kommt, steht dort „Verbindung zum Browser wird hergestellt …“.

### Sehen, wohin der Agent zeigt

Der Browser läuft außer Sicht, daher zeichnet die Live-Ansicht den Mauszeiger des Agenten für dich: ein großer Pfeil in der Farbe der App, mit sanftem Lichthof und einem **Agent**-Etikett daneben.

- Der Zeiger gleitet zur Aktion, ohne sie aufzuhalten.
- Dort, wo er klickt, breitet sich ein Ring aus (zwei bei einem Doppelklick).
- Das Feld, in das er tippt, oder die Liste, aus der er wählt, bekommt kurz eine Umrandung.
- Ein Scrollvorgang zeigt seine Richtung mit Pfeilen neben dem Zeiger, und die Tasten, die er drückt (Enter, Tab, Ctrl+A), erscheinen neben dem Etikett.
- Der Zeiger bleibt dort, wo der Agent zuletzt gehandelt hat. Im kleinen Bild des eingeklappten Bereichs erscheint er als kleiner Pfeil.
- Solange du steuerst, verschwindet der Zeiger des Agenten aus der Live-Ansicht: Nur deiner ist zu sehen. Er kommt zurück, wenn du den Browser zurückgibst.

Jeder Schritt, den der Agent im Browser macht, erscheint außerdem in der Unterhaltung zwischen seinen anderen Schritten als Zeile („github.com geöffnet“, „Auf [12] Schaltfläche „Anmelden“ geklickt“, „Dich gefragt: Bei GitHub anmelden“) mit einem kleinen Bild der Seite danach. Klicke auf die Zeile, um das Bild größer und die vollständige Antwort des Agenten zu sehen. Zeilen lassen sich auch per Tastatur öffnen; bei mehreren Aktionen steht ihre Anzahl dabei.

- Auf dem größeren Bild markiert ein Ring, wo der Schritt geklickt hat, und eine gestrichelte Umrandung das Feld, in das er getippt hat, nummeriert, wenn der Schritt mehrere Dinge getan hat.
- Die App behält die Bilder der letzten 400 Schritte jeder Sitzung; die von Sitzungen, die einen Monat unberührt blieben, werden entfernt.

## Übernehmen, um dich anzumelden, eine Prüfung zu lösen oder zu bezahlen

Wenn ein Agent dich im Browser braucht, erfährst du es an mehreren Stellen zugleich:

- in einer Zeile oben im Bereich des Browsers, mit ihren Schaltflächen;
- in einer Karte in der Unterhaltung, etwa „Braucht dich im Browser: Bei GitHub anmelden“, mit **Anzeigen** (**Öffnen** auf einem Handy);
- in einer Benachrichtigung, wie wenn eine Sitzung deine Antwort braucht, und in einem Eintrag im [Posteingang](/inbox) (siehe [Posteingang und Benachrichtigungen](/guide/inbox)).

Auf einem Computer klappt sich die Live-Ansicht bei einer Anmeldung, einer Zahlung oder einer Pop-up-Frage von selbst auf und klappt wieder ein, sobald das erledigt ist (außer du hast sie selbst geöffnet).

```mermaid
flowchart TD
  A[Agent erreicht eine Anmeldung, eine Prüfung oder eine Zahlung] --> B[Er hält an und fragt dich]
  B --> C[Du drückst Übernehmen]
  C --> D[Du meldest dich an, löst die Prüfung oder bezahlst]
  D --> E[Du drückst Fertig]
  E --> F[Der Agent erfährt es und macht weiter]
  B --> G[Du drückst Nicht jetzt oder Nicht möglich]
  G --> F
```

### Auf einem Computer

1. Drücke **Übernehmen** in der Zeile (oder im Bereich). Der Bereich zeigt „Du steuerst: Der Agent wartet“, und die Live-Ansicht bekommt eine farbige Umrandung.
2. Benutze die Seite wie in jedem Browser: klicken, mit dem Rad scrollen, tippen.
   - Klicke zuerst in die Seite; von da an gehen deine Tasten an die Seite (die eigenen Tastenkürzel der App warten), und was du einfügst, kommt als Text an.
   - In der Desktop-App genügt es, in die Seite zu klicken oder zu tippen, um zu übernehmen: Der Bereich wechselt von selbst zu „Du steuerst: Der Agent wartet“, und während der Agent steuert, steht unter der Adresse eine Zeile „Klicke in die Seite, um sie selbst zu benutzen“.
3. Während du steuerst, hat eine Leiste über der Seite **Zurück**, **Neu laden** und die Adresse: Tippe eine Adresse ein und drücke Enter, um dorthin zu gehen.
4. Wenn du fertig bist, drücke **Fertig** in der Zeile. Die App teilt dem Agenten mit, dass du fertig bist, zusammen mit der Seite, die der Browser jetzt zeigt, und der Agent macht weiter.

### Auf einem Handy

1. Tippe auf **Übernehmen**. Der Browser öffnet sich im Vollbild, und die Seite wird für den Bildschirm deines Handys angepasst, während du steuerst. Die Leiste mit **Zurück**, **Neu laden** und der Adresse liegt darüber.
2. Tippe zum Klicken, ziehe zum Scrollen. **Typ** öffnet die Tastatur deines Handys; **Einfügen** tippt, was du kopiert hast, in die Seite (dein Handy fragt einmal, ob es das darf, und der Agent sieht es nie); die Reihe daneben hat Tab, Enter, Esc, ⌫ und die Pfeiltasten.
3. Tippe auf **Fertig**, wenn du fertig bist. Die Seite kehrt zu ihrer üblichen Größe zurück, und der Agent macht weiter.

### Bezahlen und Bestellen

Wenn der Agent eine Schaltfläche erreicht, die bezahlen oder bestellen würde, hält er an: „Vor dem Bezahlen oder Bestellen angehalten: Place order auf shop.example.com. Das ist deine Sache.“ Übernimm, prüfe die Bestellung, bezahle selbst und drücke dann **Fertig**. Drücke **Nicht jetzt**, wenn du nicht fortfährst. In beiden Fällen erfährt der Agent, was du getan hast.

### Weitere Antworten und selbstständiges Übernehmen

- **Nicht möglich** teilt dem Agenten mit, dass du nicht tun konntest, worum er gebeten hat.
- Du kannst jederzeit übernehmen, nicht nur auf Bitten: Drücke **Übernehmen** im Bereich. Der Agent wartet; versucht er in der Zwischenzeit, den Browser zu benutzen, wird ihm gesagt, dass du ihn hast und dass er es erfährt, wenn du fertig bist.
- Drücke **An Agenten zurückgeben**, um den Browser zurückzugeben; wartete der Agent darauf, bekommt er eine Nachricht mit der Seite, die der Browser zeigt.

Die Nachrichten, die die App für dich an den Agenten sendet, erscheinen in der Unterhaltung. Ist der Agent mitten in einem Zug, warten sie, bis er endet.

## Schaltflächen, die senden, posten oder löschen

Auf einer Seite, bei der der Browser angemeldet ist, fragt ein Agent nach, bevor er eine Schaltfläche drückt, die etwas sendet, postet, veröffentlicht, teilt, beantwortet, löscht, entfernt, überweist oder abhebt. Das gilt für:

- einen Browser, der ein Profil nutzt (siehe [Anmeldungen mit Profilen behalten](/guide/web#keep-sign-ins-with-profiles));
- eine Seite, die du einem Agenten übergeben hast (siehe [Eine Seite an einen Agenten übergeben](/guide/web#hand-a-page-to-an-agent)).

Ein Browser, der frisch startet und nirgends angemeldet ist, hat nichts zu schützen und fragt nicht. Bezahlen und Bestellen bleiben allein deine Sache (siehe oben).

Der Agent erkennt diese Schaltflächen an ihren Wörtern, auf Englisch, Deutsch, Griechisch, Chinesisch, Französisch und Spanisch: Send, Post, Publish, Delete, Transfer und Ähnliches sowie ein bloßes „Confirm“ oder „Yes“, wenn die Seite von einem davon handelt (ein Pop-up mit der Frage „Delete this post?“). „Sign in“, „Next“, „Save draft“, „Cancel“, eine Suchschaltfläche und das Senden eines Codes an dich selbst (Resend code) werden nicht gestoppt.

Wenn er eine erreicht, hält er an, beendet seinen Zug und wartet. Du siehst „Möchte „Delete“ auf mail.example.com drücken“ an denselben Stellen wie andere Fragen (die Zeile im Bereich des Browsers und eine Karte in der Unterhaltung), mit **Nicht zulassen** und **Erlauben**. Die Live-Ansicht öffnet sich nicht von selbst.

- **Erlauben** teilt dem Agenten mit, dass er die Schaltfläche jetzt drücken darf. Es lässt einen Druck auf eine Schaltfläche mit denselben Wörtern auf dieser Seite in den nächsten zwei Minuten durch; danach fragt der Agent erneut.
- **Nicht zulassen** teilt dem Agenten mit, sie nicht zu drücken. Er macht ohne sie weiter oder sagt dir, was er nicht tun konnte. Die Karte zeigt dann „Erlaubt“ oder „Nicht erlaubt“.

Die Funktion ist zunächst eingeschaltet. Zum Ausschalten siehe [Vor dem Senden auf angemeldeten Seiten fragen](/guide/web#ask-before-sending-on-signed-in-sites).

## Pop-up-Fragen einer Seite beantworten

Wenn eine Seite ein Pop-up öffnet (eine Warnung, eine Ja-Nein-Frage, eine Texteingabe oder „Diese Seite verlassen?“), erscheint es über der Live-Ansicht: die Seite, „sagt“ (oder „fragt, ob die Seite verlassen werden soll“) und die Nachricht. Nur du beantwortest es: **OK** oder **Abbrechen** (bei einer Texteingabe mit einem Textfeld) oder **Verlassen** oder **Aufenthalt**. Wenn der Schritt des Agenten es geöffnet hat, bekommst du eine Benachrichtigung, und der Agent erfährt, wie du geantwortet hast.

## Einer Sitzung erlauben, eine Website auf diesem Computer oder in deinem Netzwerk zu öffnen

Ist [Seiten von diesem Computer und seinem Netzwerk fernhalten](/settings?s=browser&find=Keep%20pages%20off%20this%20machine%20and%20its%20network) eingeschaltet (so ist es anfangs), können Seiten weder diesen Computer noch andere Geräte in seinem Netzwerk erreichen. Möchte ein Agent trotzdem eine solche Adresse öffnen, zum Beispiel eine Website, die du gerade baust und die auf diesem Computer läuft (ein Dev-Server), fragt er zuerst: „Möchte localhost:3000 öffnen, auf diesem Computer oder in seinem Netzwerk“, mit **Nicht zulassen** und **Für diese Sitzung erlauben**.

In diesem Fork wird eine Anfrage blockiert, wenn ihre Berechtigungsprüfung nicht abgeschlossen werden kann oder sich währenddessen der Besitzer des Tabs oder die Berechtigungsregeln ändern. Du kannst versuchen, die Seite erneut zu laden.

Wenn du es erlaubst, kann der Browser dieser Sitzung diese Adresse ab dann öffnen, und der Agent wird angewiesen, sie erneut zu öffnen.

Eine Adresse auf diesem Computer oder in seinem Netzwerk, die du selbst eingibst, während du den Browser steuerst, wird auf dieselbe Weise für die Sitzung erlaubt. **Websites für diese Sitzung** im Menü des Browsers listet unter „Auf diesem Computer oder in seinem Netzwerk erlaubt“ auf, was du erlaubt hast; mit dem × daneben nimmst du eine Adresse wieder heraus. Hydor selbst lässt sich nie im Browser öffnen.

## Das Menü des Browsers

**Browseroptionen** (⋯) am Panel öffnet ein Menü:

- **Tabs**, wenn mehr als einer geöffnet ist: Wähle einen aus, um ihn anzuzeigen. Wenn eine Seite einen Link in einem neuen Tab öffnet, arbeitet der Agent dort weiter.
- **Wird im Sitzungsordner gespeichert**: die zuletzt vom Browser heruntergeladenen Dateien; wähle eine aus, um sie zu öffnen.
- **Profil; ein Wechsel startet den Browser neu**: **Neues Profil ohne Anmeldungen** oder eines deiner Profile. Es erscheint, sobald du ein Profil angelegt hast. Wenn du ein anderes wählst, wird der Browser geschlossen; er öffnet sich beim nächsten Gebrauch im neuen Profil.
- **Websites für diese Sitzung**: Websites, die der Browser dieser Sitzung ausschließlich besuchen darf (**Nur diese Seiten**, bei leerer Liste jede Website), und Websites, die er nie besucht (**Diese Websites ausschließen**), eine pro Zeile. Sie kommen zu den Listen unter Einstellungen → Browser hinzu. Mit **Speichern** behältst du sie.
- **Browser schließen**.

## Den Browser selbst öffnen

Du kannst den Browser einer Sitzung öffnen, bevor es der Agent tut, zum Beispiel um dich auf einer Website anzumelden, bevor du ihn dort arbeiten lässt. Öffne das Menü der Sitzung (⋯) → **Mehr** → **Browser öffnen**. Das Panel erscheint über dem Nachrichtenfeld: Drücke **Übernehmen** und benutze es. Ist der Browser bereits geöffnet, heißt derselbe Eintrag **Browser anzeigen**.

Ist der Browser in den Einstellungen ausgeschaltet, wirst du darauf hingewiesen. Für einen eigenen Browser, der nicht an eine Sitzung gebunden ist, siehe [Dein eigener Browser](/guide/web#your-own-browser).

## Downloads und Uploads

Dateien, die eine Seite herunterlädt, werden im Ordner der Sitzung in einem Ordner namens downloads gespeichert, und der Agent erfährt, wohin sie gelangt sind. Das Menü des Browsers listet die neuesten unter **Wird im Sitzungsordner gespeichert** auf.

Ein Agent kann Dateien nur aus dem Ordner der Sitzung an das Upload-Feld einer Seite anhängen. Damit er eine andere Datei hochlädt, kopiere sie zuerst in diesen Ordner (siehe [Dateien, Git, Terminal und Vorschau](/guide/files-git)).

## Wann sich der Browser schließt

Der Browser einer Sitzung schließt sich von selbst:

- wenn ihn 15 Minuten lang niemand benutzt oder beobachtet hat, oder nach zwei Stunden, während er auf dich wartet oder du ihn steuerst;
- fünf Minuten, nachdem sein Agent eine Runde beendet hat, ohne ihn danach noch zu benutzen, außer er wartet auf dich, du steuerst ihn oder du schaust ihm zu;
- wenn sein letzter Tab geschlossen wird;
- wenn der Agent der Sitzung nicht mehr läuft oder die Sitzung gelöscht wird;
- wenn du ein anderes Profil für ihn wählst oder das Profil löschst, das er benutzt.

Alles, was noch auf dich wartete, endet damit. Der Agent öffnet den Browser erneut, wenn er ihn das nächste Mal braucht.

In der Desktop-App braucht der Browser eines Agenten das Fenster der App nicht: Er arbeitet weiter, während das Fenster geschlossen oder verborgen ist, solange die App läuft (sie bleibt in der Menüleiste, im Infobereich oder im Tray). Öffne das Fenster, dann kannst du seine Seiten beobachten.

## Dein eigener Browser

Die Tauri-Vorschau öffnet jetzt deinen eigenen Browser mit ihrem eigenen Server. Die angezeigte Seite gehört immer zum gewählten Tab; die Wortsuche und die Größenänderung eines Bereichs wirken nur auf diesen Tab. Es bleibt eine Vorschau: Physische Passkeys, Erweiterungen und Werkzeuge für den Desktop-Browser werden vor der Installation noch vervollständigt.

Die Seite **Browser** ist ein eigener Browser in der Desktop-App (Mac, Windows, Linux), neben dem, den Agenten benutzen: Öffne **Browser** in der Leiste oder gehe zu [Browser](/browser). Er gehört nur zur Desktop-App: Die Web-App in einem Browser und ein Smartphone haben keine Schaltfläche **Browser**, und die Adresse [Browser](/browser) weist dort darauf hin. Die Browser der Agenten funktionieren überall, und du kannst ihnen in ihren Sitzungen zusehen.

![Die Browser-Seite: die Leiste mit ihrem Adressfeld, die Tab-Spalte mit einer Gruppe von Tabs und eine Seite](images/web-browser.webp)

Die Seite besteht aus drei Teilen:

- **Eine Leiste am oberen Rand** mit einem Feld, mit dem du suchst, Adressen öffnest und einem Agenten sagst oder ihn fragst, was er mit der Seite tun soll.
- **Eine Spalte mit deinen Tabs** links, mit den Websites, die du angeheftet hast, und den Agenten bei der Arbeit.
- **Eine Spalte rechts**, so breit, wie du sie ziehst, um einen Agenten zur Seite zu fragen oder ihm zu sagen, was er dort tun soll, für die Unterhaltung eines Agenten sowie für Verlauf, Downloads, Lesezeichen, Erweiterungen und Einstellungen.

Was er kann:

- Zurück, Vorwärts und Neu laden, Lesezeichen, Verlauf, Chrome-Erweiterungen, Suche auf der Seite, Zoom, Drucken und Downloads.
- Einen Werbe- und Tracker-Blocker (mit einem Schild in der Adressleiste), der auch Cookie-Banner ausblendet.
- [Private Tabs](/guide/web#private-tabs), die alles vergessen, wenn du sie schließt.
- [Übersetzung einer Seite](/guide/web#translate-a-page) in deine Sprache, [Leseansicht](/guide/web#reader-view) für Artikel und [dunkle Seiten](/guide/web#dark-pages).
- [Screenshots und eine Seite als PDF speichern](/guide/web#screenshots-and-pdfs).
- [Deine Chats auf ChatGPT, Claude und Gemini bleiben erhalten und deine Notizen werden in sie eingefügt](/guide/web#ai-chat-sites), sowie Websites, die nicht von selbst Ton abspielen dürfen.
- [Zwei Seiten nebeneinander](/guide/web#split-view), [Tabs, die du dir nicht angesehen hast, werden in den Ruhezustand versetzt](/guide/web#sleeping-tabs), um Speicher zu sparen, und [eine Frage zu mehreren Tabs](/guide/web#ask-about-several-tabs).

Wie er sich verhält:

- Zeigst du auf einen Link, erscheint in einem kleinen Feld unten links auf der Seite, wohin er führt (unten rechts, solange sich die Maus dort befindet), wie in Chrome.
- Seine Tabs sind echte Seiten im Fenster der App, mit der Geschwindigkeit und den Tasten jedes Browsers, und sie verbinden sich wie in jedem Browser direkt mit Websites.
- Ein Menü oder Dialog der App, der sich über der Seite öffnet, verdeckt sie für einen Moment (bis er sich schließt, ist ein Bild von ihr zu sehen).
- Er behält deine Anmeldungen zwischen den Besuchen, in einem eigenen Profil, das kein Agent wählen kann.
- Er öffnet sich wieder mit den Tabs, die du hattest (bis zu 30; leere und private bleiben außen vor). Ist [Ungenutzte Tabs schlafen legen](/guide/web#sleeping-tabs) eingeschaltet, wird nur der Tab geladen, der vorn war, und die anderen kommen im Ruhezustand zurück.
- Ursprüngliche Electron-Version: Nach deiner Anmeldung bei Hydor auf diesem Computer beginnt die Desktop-App, deine Startseite im Hintergrund zu laden. Das passiert nur, wenn es keine Tabs zum Wiederherstellen gibt oder wenn deine Startseite vorn war und alle weiteren gespeicherten Tabs im Ruhezustand zurückkehren. Du bleibst in der aktuellen Ansicht. Wenn du **Browser** öffnest, verwendet Hydor dieselbe Seite. In allen anderen Fällen stellt Hydor deine Tabs wie gewohnt erst wieder her, wenn du **Browser** öffnest.
- Deine Tabs können auch Adressen auf diesem Computer und in seinem Netzwerk öffnen (zum Beispiel eine Website, die du gerade baust).
- Kann der Browser nicht starten, nennt die Seite den Grund, mit **Erneut versuchen** und **Browser-Einstellungen**, was [Einstellungen → Browser](/settings?s=browser) öffnet.

### Die Leiste und das Feld

**Neuer Tab** steht oben in der Tab-Spalte. **Tabs ausblenden** (Ctrl+B) klappt die Spalte ein, **Tabs anzeigen** holt sie zurück. Ganz rechts in der Leiste findest du **Hydor durchsuchen**. In einem schmalen Fenster zeigt **Weitere Aktionen** in der Adressleiste die Werkzeuge für die Seite.

- **Zurück**, **Vorwärts**, **Neu laden** und **Startseite** befinden sich links vom Feld. Während eine Seite lädt, wird aus „Neu laden“ **Stoppen**. **Startseite** öffnet deine Startseite im aktuellen Tab, so wie **Neuer Tab** sie in einem neuen öffnet.
- In der Adressleiste öffnet **Los** eine Adresse oder sucht nach Wörtern. Mit **Suchen** kannst du auch nach einer Adresse suchen. Wähle auf einer Website **Fragen** für eine Frage zur Seite oder **Delegieren**, damit ein Agent in einem eigenen Tab arbeitet. Gib deinen Auftrag ein und drücke die Eingabetaste. Danach steht die Auswahl wieder auf **Los**.
  - Im Ruhezustand zeigt es die Adresse der Seite als ihre Website, mit dem Rest der Adresse in einer helleren Farbe, und den Hinweis **Ctrl+L**. Klicke darauf oder drücke Ctrl+L, dann zeigt es die ganze Adresse zum Ändern. Was du dort eingibst, bleibt erhalten, während du in einer anderen App bist; ein Klick auf die Seite setzt die Adresse zurück.
  - Gib eine Adresse mit oder ohne https:// ein (`example.com`, `localhost:3000`, `192.168.1.5`, eine `file://`-Adresse) und drücke die Eingabetaste, um sie zu öffnen.
  - Alles andere, was du eingibst, wird mit deiner Suchmaschine gesucht (anfangs Google; siehe [Browser-Einstellungen](/guide/web#browser-settings)). Ein Kürzel wie `yt` und ein Leerzeichen vor deinen Wörtern durchsucht stattdessen diese Website (siehe [Vorschläge](/guide/web#suggestions)).
  - **Alt+Enter** oder Ctrl+Enter (⌘+Enter auf einem Mac) öffnet sie stattdessen in einem neuen Tab (in einem privaten, wenn du dich in einem privaten Tab befindest). Was das Feld beim Tippen anbietet, steht unter [Vorschläge](/guide/web#suggestions).
- **Im Feld** befindet sich links das Schloss (in einem privaten Tab steht davor ein violetter Chip **Privat**: siehe [Private Tabs](/guide/web#private-tabs)). Rechts befinden sich:
  - ein Schild, das die blockierten Werbungen und Tracker auf einer Webseite zählt (siehe [Werbung und Tracker blockieren](/guide/web#block-ads-and-trackers));
  - eine Schaltfläche, die die Seite übersetzt, wenn sie in einer anderen Sprache als deiner ist (siehe [Eine Seite übersetzen](/guide/web#translate-a-page));
  - eine Buch-Schaltfläche für die Leseansicht, wenn die Seite einen Artikel enthält, mit **Aa** daneben, solange sie eingeschaltet ist (siehe [Leseansicht](/guide/web#reader-view));
  - höchstens zwei Chips zur Seite, weitere stehen im Feld des Schlosses: **Einfachere Wörter** und seine Stufe, solange es eingeschaltet ist (siehe [Einfachere Wörter](/guide/web#simpler-words)); **Paper** auf einem Paper (siehe [Paper-Modus](/guide/web#paper-mode)); der Preis eines Produkts, dessen Preis sich geändert hat, das du beobachtest oder das bei einer Prüfung anderswo günstiger gefunden wurde (siehe [Preisverlauf und Benachrichtigungen](/guide/web#price-history-and-alerts));
  - der Stern.
- **Der Stern** am Ende des Feldes setzt die Seite als Lesezeichen in die Lesezeichenleiste; ausgefüllt ist sie als Lesezeichen gespeichert, und ein erneuter Druck entfernt das Lesezeichen. Die Websites in der Leiste erscheinen als Kacheln oben in der Tab-Spalte.
- **Speichern** legt eine lesbare Kopie der Seite in einem Projekt ab, so, wie sie die Leseansicht zeigt: der Text des Artikels mit seinen Bildern und Videos, ohne die Menüs, Werbung, Kommentare und Skripte der Website.
  - Ein Hinweis sagt „Gespeichert in“ und nennt den Namen des Projekts („Gespeichert in Dateien von Abschlussarbeit“), mit **Öffnen**: Die Kopie ist eine Webseite unter den Dateien des Projekts, in dessen Tab **Dateien** (siehe [Dateien](/guide/projects#files)).
  - Das **▾** neben „Speichern“ (**Projekt zum Speichern wählen**) listet auf, wohin sie gelegt werden kann: **Kein Projekt** und jedes deiner Projekte. Bei einem Projekt, dessen Ordner Unterordner hat, kannst du auch einen darin auswählen (**Einen Ordner darin auswählen**), und die Datei der Kopie, eine .html-Seite, kommt dorthin.
  - Der Ort, den „Speichern“ verwendet, ist in diesem Menü markiert: der, den du zuletzt auf diesem Computer gewählt hast (anfangs **Kein Projekt**).
  - Ohne Projekt lautet der Hinweis „Gespeichert. Wähle neben „Speichern“ ein Projekt, um Kopien in dessen Dateien abzulegen.“: Die Kopie bleibt ohne Projekt, und das Suchfeld (Ctrl+K) findet sie.
  - Deine Listen (Lesezeichen, Seiten zum späteren Lesen, Downloads, Verlauf und Höhepunkte) sind Panels dieser Seite, im **Menü** (⋯) (siehe [Die Spalte neben der Seite](/guide/web#the-column-beside-the-page)).
- **Fragen** öffnet die Spalte neben der Seite, in der du einen Agenten zur Seite fragst oder **Erledigen** wählst, damit ein Agent darin arbeitet (siehe [Neben der Seite fragen](/guide/web#ask-beside-the-page)); die Schaltfläche leuchtet, solange diese Spalte da ist.
- **Erweiterungen**: Als Nächstes kommen die Schaltflächen der Erweiterungen, die du angeheftet hast, dann **Erweiterungen** (das Puzzleteil), das jede eingeschaltete Erweiterung auflistet, dann, wenn der geöffnete Tab eine Seite einer Erweiterung im Chrome Web Store ist, **Zu Hydor hinzufügen** (siehe [Chrome-Erweiterungen](/guide/web#chrome-extensions)).
- **Menü** (⋯) enthält von oben nach unten:
  - **Neuer privater Tab** (siehe [Private Tabs](/guide/web#private-tabs)).
  - Was du mit der Seite tun kannst:
    - **Auf der Seite suchen**, **Seite übersetzen …** (**Original anzeigen**, solange die Seite übersetzt ist; siehe [Eine Seite übersetzen](/guide/web#translate-a-page)), **Leseansicht** und **Dunkle Seiten** (mit Häkchen, solange sie eingeschaltet sind; siehe [Leseansicht](/guide/web#reader-view) und [Dunkle Seiten](/guide/web#dark-pages)) sowie **Zoom**, mit − und + und dem Zoom in Prozent dazwischen (siehe [Zoom, Drucken und Vollbild](/guide/web#zoom-print-and-full-screen)).
    - Das Menü bleibt offen, während du auf − und + des Zooms drückst.
  - **Drucken …** und **Screenshot oder PDF**, was **Screenshot des sichtbaren Bereichs**, **Screenshot der ganzen Seite** und **Als PDF speichern …** anstelle des Menüs zeigt (**Screenshot oder PDF** oben führt zurück; siehe [Screenshots und PDFs](/guide/web#screenshots-and-pdfs)).
  - Deine Listen: **Verlauf**, **Downloads**, **Lesezeichen**, **Später lesen** (mit der Anzahl der wartenden Seiten; siehe [Später lesen](/guide/web#read-later)), **Beobachtungen** (mit der Anzahl der laufenden; siehe [Sag mir Bescheid, wenn …](/guide/web#tell-me-when)) und **Höhepunkte** (mit der Anzahl auf der Seite).
  - Zuletzt der Browser selbst: **Erweiterungen**, **Website-Berechtigungen**, **Einstellungen** und **Tastenkombinationen**. Die Listen und diese Einträge öffnen sich in der Spalte rechts von der Seite (siehe [Die Spalte neben der Seite](/guide/web#the-column-beside-the-page)).
  - In einem privaten Tab ist **Fragen** ausgegraut: Agenten bekommen nie einen privaten Tab.

Ein Link zu `/browser?url=https://example.com` öffnet die Browser-Seite mit dieser Adresse in einem neuen Tab, und [/browser?private=1](/browser?private=1) öffnet einen neuen privaten Tab (füge `&url=https://example.com` hinzu, um diese Adresse darin zu öffnen).

### Vorschläge

Während du in die Adressleiste tippst, bietet eine Liste darunter Folgendes an, wobei die Wörter, die du getippt hast, fett hervorgehoben sind:

![Die Adressleiste mit einer Liste von Vorschlägen: offene Tabs, Lesezeichen, Verlauf und eine Zeile, die einen Agenten fragt](images/web-suggestions.webp)

- **Deine offenen Tabs** („Zum Tab wechseln“): Wähle einen aus, um zu ihm zu gehen, statt die Seite erneut zu öffnen. Deine privaten Tabs sind darunter, solange sie geöffnet sind, und nichts von ihnen wird danach gespeichert.
- **Deine Lesezeichen und die Seiten deines Verlaufs**, die zu den Wörtern in ihren Titeln und Adressen passen, wobei die, die du oft und zuletzt besucht hast, zuerst kommen (Adressen, die du selbst getippt hast, zählen am meisten, und ein Lesezeichen zählt wie zwanzig Besuche).
  - Wenn Lesezeichen zu den getippten Wörtern passen, sind immer mindestens zwei davon unter den angebotenen Seiten, anstelle der letzten Seiten deines Verlaufs. So verdeckt ein großer Verlauf, etwa einer aus einem anderen Browser, sie nie.
- **Seiten zu dem, was du getippt hast**, wenn die [Bedeutungssuche](/settings?s=memory&find=Search%20by%20meaning) eingeschaltet ist: Lesezeichen und Seiten deines Verlaufs, die davon handeln, auch wenn ihre Titel und Adressen die Wörter nicht enthalten, nach denen, die sie enthalten (sie werden ohne fette Wörter angezeigt).
  - Das Modell, das sie findet, läuft auf diesem Computer, und zwar anhand eines Vektors aus dem Titel und der Adresse jeder Seite (ohne ihren Query-String), getrennt von allem anderen in der Datenbank der App gespeichert. Er verschwindet, wenn die Seite verschwindet.
- **Gelesene Seiten**, wenn [Merken, was Seiten sagen](/guide/web#remember-what-pages-say) eingeschaltet ist: bis zu zwei Seiten, deren Text das enthält, was du getippt hast, auch wenn ihre Titel und Adressen es nicht tun. Jede zeigt den Titel und die Adresse der Seite, darunter die passende Zeile der Seite mit deinen Wörtern in Fett, und wann du sie gelesen hast („Vor 3 Tagen gelesen“).
- **Die Suche eines Kürzels**: Wenn das, was du getippt hast, mit einem deiner Suchkürzel und einem Leerzeichen beginnt (`yt lofi`), steht ganz oben eine Zeile, die diese Website nach den folgenden Wörtern durchsucht („YouTube nach „lofi“ durchsuchen“). Das macht die **Eingabetaste** (siehe [Browser-Einstellungen](/guide/web#browser-settings)).
- **Das, was du getippt hast**, als Suche („Mit Google suchen“) oder, wenn es wie eine Adresse aussieht, als diese Adresse. Mit einem Kürzel davor durchsucht diese Zeile trotzdem alle deine Wörter mit deiner Suchmaschine.
- **Die eigenen Vorschläge der Suchmaschine**, wenn [Suchvorschläge](/guide/web#browser-settings) eingeschaltet sind.
- **Zu dieser Seite fragen: „…“** darunter, wenn der geöffnete Tab eine Webseite ist (und kein privater Tab, den Agenten nie bekommen).
  - Es öffnet „Fragen“ neben der Seite, mit dem, was du getippt hast, als Frage. Solange in „Fragen“ **Erledigen** gewählt ist, steht stattdessen die Zeile **Auf dieser Seite erledigen: „…“**, und sie gibt einem Agenten das, was du getippt hast, damit er es dort erledigt (siehe [Auf der Seite erledigen](/guide/web#do-it-on-the-page)).
- **Einen Agenten fragen: „…“** als Letztes: Es startet eine Sitzung mit dem, was du getippt hast, als erster Nachricht, mit dem Agenten und dem Modell, die die Startseite zuletzt benutzt hat, und bringt dich dorthin.

So verhält sich die Liste:

- Wenn **Blockierte Websites aus den Vorschlägen der Adressleiste ausnehmen** eingeschaltet ist (siehe [Saubere Suchergebnisse](/guide/web#clean-search-results)), werden Seiten deines Verlaufs von deinen Websites unter **Nie anzeigen** nicht angeboten; deine Lesezeichen und offenen Tabs weiterhin schon.
- Sie zeigt so viele an, wie auf den Bildschirm passen, darunter mindestens zwei deiner Seiten und zwei Vorschläge der Suchmaschine, wenn es so viele gibt. Muss sie für ein niedriges Fenster gekürzt werden, fallen zuerst Seiten deines Verlaufs weg, vor deinen Lesezeichen und offenen Tabs.
- Mit den Pfeiltasten bewegst du dich durch die Liste, und die **Eingabetaste** öffnet den markierten Eintrag (das, was du getippt hast, wenn keiner markiert ist); **Alt+Eingabetaste** oder Strg+Eingabetaste (⌘+Eingabetaste auf einem Mac) öffnet ihn in einem neuen Tab (einem privaten, wenn du in einem privaten Tab bist).
- Die Adressleiste vervollständigt auch direkt: Beginnt etwas, das du besucht hast, mit dem, was du getippt hast, erscheint der Rest markiert hinter deinem Cursor (gefunden anhand der getippten Wörter, nie nach Bedeutung), und **Tab** oder **→** übernimmt ihn. Wenn du das Getippte löschst, ist die Vervollständigung aus.
- **Umschalt+Entf** bei einem Verlaufsvorschlag vergisst diese Seite, und **Esc** schließt die Liste.

### Die Tab-Spalte

Die Spalte links neben der Seite listet von oben nach unten auf (**Tabs ausblenden** oder Strg+B klappt sie ein):

![Die Tab-Spalte: angeheftete Websites, ein Agent bei der Arbeit, eine Gruppe von Tabs, andere Tabs und Später lesen](images/web-tabs.webp)

- **Angeheftete Websites**: die Einträge deiner Lesezeichenleiste als Kacheln, fünf pro Reihe und höchstens zwei Reihen (eine **…**-Kachel listet den Rest auf).
  - Klicke auf eine, um sie im geöffneten Tab zu öffnen; Strg+Klick (⌘+Klick auf einem Mac) oder ein Mittelklick öffnet sie in einem neuen Tab. Ein Ordner öffnet eine Liste dessen, was darin ist.
  - Mit einem Rechtsklick auf eine Kachel erhältst du **Öffnen**, **In einem neuen Tab öffnen**, **Bearbeiten** (**Umbenennen** bei einem Ordner) und **Löschen**.
  - Ist die Lesezeichenleiste leer, gibt es keine Kacheln; der Stern legt die Seite dort ab (siehe [Lesezeichen](/guide/web#bookmarks)).
- **Agenten bei der Arbeit**, solange ein Agent einen Browser geöffnet hat: eine Zeile für jeden, mit seinem Symbol und einem Punkt (blau, solange er arbeitet, bernsteinfarben, wenn er auf dich wartet oder du steuerst), dem Titel der Sitzung und dem, was er gerade tut. Klicke auf eine, um ihn zu sehen (siehe [Agenten bei der Arbeit](/guide/web#agents-at-work)). Ihr Pfeil klappt die Liste ein.
- **Privat**, solange du private Tabs geöffnet hast: ein violetter Bereich mit einer Maske und der Anzahl sowie eine Zeile für jeden privaten Tab (eine getönte Zeile, mit einer kleinen Maske auf ihrem Symbol).
  - Klicke auf die Beschriftung, um den Bereich einzuklappen; **Private Tabs schließen** (×, wenn du auf die Beschriftung zeigst) schließt sie alle, und **Neuer privater Tab** an seinem Ende öffnet einen weiteren (siehe [Private Tabs](/guide/web#private-tabs)).
  - Private Tabs gehören zu keiner Gruppe und lassen sich nicht in eine ziehen.
- **Tabs**: eine Zeile für jeden Tab, mit Symbol, Titel, **⋯** und **×** (beim geöffneten Tab und bei dem, auf den du zeigst).
  - Ein zu langer Titel für die Spalte blendet an seinem Ende aus und läuft weiter, um den Rest zu zeigen, solange du auf seine Zeile zeigst.
  - Der geöffnete Tab ist die markierte Zeile; klicke auf eine Zeile, um diesen Tab anzuzeigen, und ein Mittelklick schließt ihn.
  - Die Zeile eines [schlafenden Tabs](/guide/web#sleeping-tabs) ist abgedunkelt und hat einen kleinen Mond, und die Zeilen der beiden Tabs in der [geteilten Ansicht](/guide/web#split-view) haben eine Markierung aus zwei Flächen.
  - Mit Strg+Klick (⌘+Klick auf einem Mac) oder Umschalt+Klick wählst du Zeilen aus, um [zu mehreren Tabs zu fragen](/guide/web#ask-about-several-tabs). Mit einem Rechtsklick auf eine Zeile oder mit ihrem **⋯** öffnest du das Menü des Tabs (siehe [Tab-Gruppen und das Tab-Menü](/guide/web#tab-groups-and-the-tab-menu)).
  - Tabs, die du in eine Gruppe legst, stehen unter der Kopfzeile der Gruppe, und die Funkeln-Schaltfläche am Ende der Beschriftung **Tabs** gruppiert deine Tabs mit KI.
  - Ein Tab, der Ton wiedergibt, zeigt einen Lautsprecher: Klicke darauf, um den Tab stummzuschalten, und noch einmal, um ihn wieder zu hören. Ein stummgeschalteter Tab behält seinen Lautsprecher.
  - **Neuer Tab** öffnet deine Startseite. Mit **+** neben dem Namen einer Gruppe öffnest du einen Tab in dieser Gruppe. Schließt du den letzten Tab, bleibt ein leerer übrig.
- **Später lesen**, unter den Tabs: die Seiten, die du zur Seite gelegt hast (siehe [Später lesen](/guide/web#read-later)), die neuesten zuerst, jede mit Symbol und Titel, dazu die Anzahl der wartenden.
  - Sie ist eingeklappt, solange nichts wartet; ihr Pfeil öffnet sie. Klicke auf eine Zeile, um diese Seite in einem neuen Tab zu öffnen.
  - Zeige auf eine Zeile für **Als gelesen markieren** (sie verlässt die Liste) und **Entfernen**.
  - **Gelesene anzeigen** am Ende holt die Seiten zurück, die du gelesen hast (**Gelesene ausblenden** räumt sie wieder weg).

### Tab-Gruppen und das Tab-Menü

Klicke mit der rechten Maustaste auf einen Tab (oder drücke das **⋯** in einer Zeile, auf die du zeigst, oder die Menütaste bei einer fokussierten Zeile), um sein Menü zu öffnen:

![Das Tab-Menü, geöffnet auf einem Tab: Tab schließen, Duplizieren, Neu laden, Adresse kopieren, Lesezeichen, In geteilter Ansicht öffnen und Zu Gruppe hinzufügen](images/web-tab-menu.webp)

- **Tab schließen**, **Andere Tabs schließen** und **Tabs darunter schließen** (die Tabs darunter in der Spalte, wie sie aufgelistet sind). Dein Browser behält immer einen Tab offen.
- **Duplizieren** öffnet dieselbe Adresse in einem neuen Tab daneben, in derselben Gruppe, und zeigt ihn an (die Kopie eines privaten Tabs ist privat). **Neu laden** lädt diesen Tab neu, nicht nur den, den du geöffnet hast.
- **Adresse kopieren**, **Als Markdown-Link kopieren**, was einen Link zur Seite in Markdown kopiert, mit ihrem Titel als Text, für ein Dokument oder eine Nachricht (ein Hinweis sagt „Markdown-Link kopiert“), und **Lesezeichen** (**Lesezeichen entfernen**, wenn die Seite ein Lesezeichen hat), was die Seite in die Lesezeichenleiste legt.
- **Schlafen legen** (**Aufwecken** bei einem schlafenden Tab: siehe [Schlafende Tabs](/guide/web#sleeping-tabs)).
- **In geteilter Ansicht öffnen** (**Geteilte Ansicht schließen** bei einem Tab, der darin ist: siehe [Geteilte Ansicht](/guide/web#split-view)).
- **Zu diesen Tabs fragen**, solange du mehr als einen ausgewählt hast (siehe [Zu mehreren Tabs fragen](/guide/web#ask-about-several-tabs)).
- **Zu Gruppe hinzufügen**, was deine Gruppen auflistet (die, in der der Tab ist, ist abgehakt) und **Neue Gruppe …**, was aus dem Tab eine Gruppe macht und ihren Namen zum Eintippen öffnet; und **Aus Gruppe entfernen**. Das Menü eines privaten Tabs hat beides nicht: Private Tabs lassen sich nicht gruppieren.

Eine Gruppe hält Tabs zusammen, die zusammengehören. Sie hat einen Namen, eine von sieben Farben (Grau, Blau, Grün, Bernstein, Orange, Rot oder Violett) und ist geöffnet oder eingeklappt.

- In der Spalte ist sie eine Kopfzeile mit ihrer Farbe, ihrem Namen („Unbenannte Gruppe“, bis du einen vergibst) und der Anzahl ihrer Tabs; ihre Tabs stehen darunter mit einer Linie in ihrer Farbe an der Seite, und die Tabs, die in keiner Gruppe sind, folgen nach den Gruppen.
- Klicke auf die Kopfzeile, um die Gruppe einzuklappen oder wieder zu öffnen; eine eingeklappte Gruppe verbirgt ihre Tabs, außer dem, den du geöffnet hast.
- Doppelklicke auf den Namen (oder drücke F2), um ihn umzubenennen.
- Ziehe einen Tab auf eine Gruppe, um ihn hineinzulegen, und auf die Tabs ohne Gruppe, um ihn herauszunehmen.

Klicke mit der rechten Maustaste auf die Kopfzeile oder drücke ihr **⋯**, um das Menü der Gruppe zu öffnen:

- **Umbenennen** und **Farbe**.
- **Neuer Tab in der Gruppe** öffnet deine Startseite in einem neuen Tab darin.
- **Zu dieser Gruppe fragen** stellt eine Frage zu den Seiten der Gruppe (siehe [Zu mehreren Tabs fragen](/guide/web#ask-about-several-tabs)).
- **Gruppierung aufheben** löst die Gruppe auf und lässt ihre Tabs, wo sie sind.
- **Gruppe schließen** schließt die Gruppe und alle ihre Tabs.

Eine Gruppe ohne Tab verschwindet. Gruppen werden mit deinen Tabs gespeichert und kommen mit ihnen zurück, wenn der Browser wieder geöffnet wird. Auf einem Smartphone sind die Tabs eine Liste in der Leiste, ohne Gruppen.

### Meine Tabs mit KI gruppieren

Wenn du viele Tabs geöffnet hast, sortiert die Funkeln-Schaltfläche am Ende der Beschriftung **Tabs** (**Meine Tabs mit KI gruppieren**; sie erscheint, wenn du auf die Beschriftung zeigst) die Tabs, die in keiner Gruppe sind, nach ihrem Zweck. Dafür braucht es mindestens drei davon; Tabs, die schon in einer Gruppe sind, bleiben, wo sie sind, und private Tabs werden ausgelassen: Sie werden nie mitgezählt, nie gruppiert und nie irgendwohin gesendet.

**Was gesendet wird und an welches Modell.**

- Nur wenn du die Schaltfläche drückst, gehen Titel und Adresse jedes dieser Tabs (bis zu 60) an das Hilfsmodell der App, das auch Sitzungstitel und Memory-Notizen schreibt ([Einstellungen → Agenten → Modelle → Hilfsmodell](/settings?s=models&find=Helper%20model)).
- Bei Automatisch ist das Claude Haiku über Claude Code, sonst Codex, beide online, soweit du bei ihnen angemeldet bist, sonst eines deiner Custom-Modelle; ein eigenes Modell auf diesem Computer behält sie hier.
- Eine Adresse wird ohne alles nach einem **?** oder **#** gesendet, und die Adresse einer Datei nur als ihr Name.
- Der Text und die Bilder der Seiten werden nie gesendet, und zu keinem anderen Zeitpunkt wird etwas gesendet. Wenn ein Titel privat ist, drücke die Schaltfläche nicht (oder lege ein Modell auf diesem Computer als Hilfsmodell fest).

Das Modell antwortet mit Gruppen von Tabs, jede mit einem kurzen Namen und einer Farbe, und die App legt sie sofort an. Eine Meldung sagt, wie viele Gruppen sie angelegt hat, mit **Rückgängig machen**, was die Gruppen wieder so herstellt, wie sie waren. Passen keine Tabs zusammen, sagt sie das und ändert nichts. Agenten sehen deine Tabs nie, und die App lässt sie das nicht verwenden.

### Die Spalte neben der Seite

Rechts neben der Seite gibt es eine Spalte, die nur erscheint, wenn etwas darin ist, und immer eines davon zeigt:

- **Fragen** zur Seite oder einen Agenten etwas darin erledigen lassen (siehe [Neben der Seite fragen](/guide/web#ask-beside-the-page));
- die Unterhaltung eines Agenten, solange du seinen Tab beobachtest (siehe [Agenten bei der Arbeit](/guide/web#agents-at-work));
- das Panel von **Verlauf**, **Downloads**, **Lesezeichen**, **Später lesen**, **Beobachtungen**, **Lesezeichen und Verlauf importieren**, **Höhepunkte**, **Erweiterungen**, **Website-Berechtigungen**, **Einstellungen**, **Tastenkombinationen** oder die Statistik des **Werbeblockers**;
- **Paper** (siehe [Paper-Modus](/guide/web#paper-mode)), **Aussagen prüfen** (siehe [Aussagen prüfen](/guide/web#check-claims)), **Alles herunterladen** (siehe [Alles herunterladen](/guide/web#download-everything)), **Diese Website ändern** (siehe [Diese Website ändern](/guide/web#change-this-site)) oder **KI-Unterhaltungen** und **Hinzufügen, was Hydor weiß** (siehe [KI-Chat-Websites](/guide/web#ai-chat-sites)).

Jedes hat ein **×** zum Schließen, und wenn du ein anderes wählst, ersetzt es das vorherige. Nichts liegt über der Seite: Sie wird schmaler, um Platz zu machen, und wieder breit, wenn die Spalte sich schließt.

Die Adressen [Verlauf](/browser?panel=history), [Downloads](/browser?panel=downloads), [Lesezeichen](/browser?panel=bookmarks), [Später lesen](/browser?panel=later), [Beobachtungen](/browser?panel=watches), [Lesezeichen und Verlauf importieren](/browser?panel=import), [Höhepunkte](/browser?panel=highlights), [Erweiterungen](/browser?panel=extensions), [Website-Berechtigungen](/browser?panel=permissions), [Einstellungen](/browser?panel=settings), [Tastenkombinationen](/browser?panel=shortcuts), [Werbeblocker](/browser?panel=adblock), [KI-Unterhaltungen](/browser?panel=chats), [Aussagen prüfen](/browser?panel=claims) und [Alles herunterladen](/browser?panel=grab) (für den vordersten Tab) öffnen die Browser-Seite mit diesem Panel.

Ziehe den linken Rand der Spalte, um sie breiter oder schmaler zu machen (oder fokussiere den Rand und drücke **←** oder **→**); ein Doppelklick stellt ihre übliche Breite von 400 px wieder her.

- Es ist eine Breite für alles, was die Spalte zeigt, auf diesem Gerät gespeichert, nie unter 340 px, und sie lässt der Seite immer mindestens 360 px.
- In einem schmalen Fenster sind die Tabs eine Liste in der Leiste, und die Spalte ist ein Blatt über der Seite mit einer eigenen Breite.

### Neben der Seite fragen

**Fragen** in der Leiste (oder **Zu dieser Seite fragen: „…“** in der Liste des Felds, oder **Einen Agenten dazu fragen** im Rechtsklickmenü) öffnet die Spalte für den Tab, auf dem du dich befindest. Oben befindet sich ein Schalter, **Fragen** oder **Erledigen**; deine Auswahl wird auf diesem Gerät gespeichert.

![Neben der Seite fragen: der Schalter oben, die Schnellfragen, das Feld und der Agent, der antwortet](images/web-ask.webp)

Schreibe bei **Fragen**, was du wissen möchtest, oder drücke **Zusammenfassen**, **Wichtige Punkte** oder **Einfach erklären**, und dann **Fragen** (**Strg+Eingabetaste**, ⌘+Eingabetaste auf dem Mac).

- Die Zeile unter dem Feld zeigt, welcher Agent und welches Modell antworten: die, die die Startseite zuletzt verwendet hat.
- Eine neue Sitzung startet mit einer Kopie der Seite, wie sie jetzt ist (siehe [Zu dieser Seite fragen](/guide/web#ask-about-this-page)), und ihre Unterhaltung füllt die Spalte, sodass du dort weiterfragen kannst.
- Ihr Hinweis endet mit „Wähle Erledigen, damit ein Agent in der Seite arbeitet.“

Schreibe bei **Erledigen**, was ein Agent auf dieser Seite tun soll („Fülle das Formular mit meinen Angaben aus“), und drücke **Erledigen lassen** (**Strg+Eingabetaste**, ⌘+Eingabetaste auf dem Mac).

- Die Agentenzeile unter dem Feld ist eine Schaltfläche, mit der du **Claude Code** oder **Custom** wählst (nur diese beiden lassen sich auf einen Tab beschränken; es ist der, den die Startseite zuletzt hatte, zunächst Claude Code, oder Custom, wenn du nicht bei Claude Code angemeldet bist, das dann **Nicht eingerichtet** anzeigt), mit dem Modell, das die Startseite dafür zuletzt hatte.
- Der Hinweis sagt, was der Agent bekommt: einen eigenen Tab mit deinen Anmeldungen auf dieser Website und nur den Browser; er fragt nach, bevor er etwas sendet, veröffentlicht, löscht oder bezahlt (siehe [Auf der Seite erledigen lassen](/guide/web#do-it-on-the-page)).
- Sobald er startet, erscheint der Tab des Agenten anstelle der Seite und seine Unterhaltung füllt die Spalte, wie bei [Agenten bei der Arbeit](/guide/web#agents-at-work).

In beiden Fällen wird über dem Feld angezeigt, was du mitschickst:

- Wörter, die du auf der Seite markiert und mit **Einen Agenten dazu fragen** gesendet hast, gehen mit deiner Anfrage mit (bis zu 4.000 Zeichen davon).
- Ein Bild, das mit **Zu diesem Bild fragen** gesendet wurde (siehe [Rechtsklickmenü](/guide/web#right-click-menu)), erscheint ebenfalls über dem Feld, mit Schnellfragen wie **Beschreibe dieses Bild** bei Fragen.
- **Zu diesem Paper fragen** (siehe [Paper-Modus](/guide/web#paper-mode)) legt das Paper als Datei anstelle der Kopie der Seite dorthin, mit Schnellfragen wie **Das Paper zusammenfassen**.

Jeder Tab hat seine eigene Unterhaltung: Wechselst du den Tab, zeigt die Spalte die Unterhaltung dieses Tabs.

- **Als Sitzung öffnen** bringt dich zu ihr unter deinen Sitzungen.
- **Neue Frage** (**Neue Anfrage** nach einem Erledigen) vergisst hier die Unterhaltung dieses Tabs (die Sitzung bleibt bestehen), sodass du erneut fragen kannst.
- Gehst du nach einem Erledigen zurück zu deinen Tabs, zeigt Fragen für diesen Tab die Unterhaltung mit **Sieh bei der Arbeit zu**, wodurch der Tab des Agenten wieder anstelle der Seite angezeigt wird.

Es funktioniert auf Seiten von Websites (Fragen auch bei Dateien). Die Zeile der Adressleiste für die Seite folgt dem Schalter (siehe [Vorschläge](/guide/web#suggestions)).

### Geteilte Ansicht

Jeder Live-Bereich zeigt das Bild und den Agent-Zeiger seines eigenen Tabs und sendet Eingaben nur dorthin. Wenn du einen Bereich wechselst oder schließt, werden neue Eingaben nicht an einen anderen Tab umgeleitet.

Zwei deiner Tabs können nebeneinander angezeigt werden. Klicke mit der rechten Maustaste auf einen Tab und wähle **In geteilter Ansicht öffnen**: Dein vorderer Tab kommt nach links und der gewählte Tab nach rechts (beim vorderen Tab listet der Eintrag die anderen zur Auswahl auf). Oder ziehe einen Tab aus der Spalte an den linken oder rechten Rand der Seite: Es erscheinen zwei Ablageorte. Jede Seite hat eine Zeile mit dem Symbol und dem Titel ihres Tabs.

- Klicke in eine Seite, um sie zu verwenden: Adressleiste, Suchen, Zoom und die Tasten folgen ihr, und eine dünne farbige Linie verläuft an ihrem oberen Rand.
- Ziehe den Streifen zwischen den Seiten, um eine breiter zu machen, oder setze den Fokus darauf und drücke **←** oder **→**; ein Doppelklick setzt ihn zurück in die Mitte. Jede Seite bleibt mindestens 360 px breit.
- Schließe sie mit dem **×** oben am Streifen oder mit **Geteilte Ansicht schließen** im Menü eines der beiden Tabs. Sie schließt sich auch, wenn du zu einem anderen Tab wechselst oder einen der beiden schließt. Ein [privater Tab](/guide/web#private-tabs) kann auf jeder Seite sein. Die geteilte Ansicht wird nicht für das nächste Öffnen der App gespeichert.
- Um einem Agenten neben deiner Seite zuzusehen, klicke mit der rechten Maustaste auf seine Zeile unter **Agenten bei der Arbeit** und wähle **Neben dieser Seite ansehen**: Deine Seite bleibt links und der Tab des Agenten erscheint rechts, mit **Übernehmen**, **An Agenten zurückgeben** und **Stoppen** in der Leiste wie zuvor (siehe [Agenten bei der Arbeit](/guide/web#agents-at-work)). Seine Unterhaltung füllt die Spalte daneben.
- Die geteilte Ansicht braucht Platz: ein Fenster, das mindestens 900 px breit ist und Raum für zwei Seiten bietet. Wo das nicht der Fall ist, steht im Menüeintrag „braucht mehr Platz“.
  - Wo die Spalte neben der Seite (Fragen, eine Liste, die Unterhaltung des Agenten) nicht neben die beiden Seiten passen würde, öffnet sie sich stattdessen über ihnen; bei einem Agenten, dem du zusiehst, öffnet sie **Unterhaltung des Agenten anzeigen** in der Leiste.

### Schlafende Tabs

Ein Tab, den du eine Weile nicht angesehen hast, kann schlafen gelegt werden: Seine Seite wird geschlossen, um Speicher zu sparen, und öffnet sich wieder dort, wo sie war, wenn du zu ihm gehst.

Die Tauri-Vorschau verwendet einen anderen Mechanismus: Sie friert eine geladene Seite im Speicher ein und setzt dasselbe Dokument fort. Verlauf und Feldwerte bleiben erhalten, ohne die Seite erneut zu laden. Das hält die Arbeit der Seite an, gibt ihren Speicher aber nicht frei. Ein gespeicherter, noch nicht geladener Tab öffnet seine gespeicherte Adresse beim Aufwachen. Das automatische Einschlafen und die vollständige Oberfläche des persönlichen Browsers in Tauri müssen vor der Veröffentlichung noch geprüft werden.

1. Schalte es unter [**Browser-Einstellungen** → **Seiten** → **Ungenutzte Tabs schlafen legen**](/browser?panel=settings) ein (zunächst aus).
2. Wähle **Schlafen legen nach**: **30 Minuten** (zunächst), **1 Stunde**, **2 Stunden** oder **4 Stunden**, seit der Tab zuletzt auf dem Bildschirm war. Etwa einmal pro Minute sucht die App nach Tabs, die so lange nicht zu sehen waren.

Ein schlafender Tab behält seine Zeile, abgedunkelt, mit seinem Titel, Symbol und einem kleinen Mond.

- Klicke darauf, und er wacht auf: Die Seite wird erneut geladen, mit **Zurück** und **Vorwärts**, und, solange die App geöffnet geblieben ist, mit der Stelle, bis zu der du gescrollt hattest, und dem, was du darin eingegeben hattest.
- Wenn die App geschlossen und wieder geöffnet wurde, behält ein schlafender Tab seine Adresse, seinen Titel und sein Symbol und beginnt ganz oben.
- Im Menü eines Tabs legt **Schlafen legen** einen Tab sofort schlafen, und **Aufwecken** weckt einen schlafenden Tab auf, ohne zu ihm zu gehen.

Manche Tabs werden nie schlafen gelegt, weil das Schließen ihrer Seite etwas verlieren oder etwas anhalten würde:

- der vordere Tab und beide Tabs in der geteilten Ansicht;
- private Tabs und ein Tab, in dem ein Agent arbeitet;
- ein Tab, der gerade oder in den letzten 5 Minuten Ton abspielt, herunterlädt oder hochlädt, noch lädt, in einem Anruf ist oder aufgenommen wird, im Vollbild angezeigt wird oder bei dem die Entwicklertools geöffnet sind;
- eine Seite, auf der du etwas eingegeben hast, das noch nicht gesendet wurde, oder die nachfragt, bevor du sie verlässt;
- eine Website, der du erlaubt hast, dir Benachrichtigungen zu senden, und alles, was keine Webseite ist.

Um eine Website wach zu halten (einen Chat, eine Mail-Seite, ein Dashboard), klicke auf das Schloss in der Adressleiste und schalte **Diese Seite nie schlafen legen** ein (es wird angezeigt, solange die Einstellung aktiv ist). Diese Websites stehen in den Einstellungen des Browsers unter **Seiten, die nie schlafen gelegt werden**, jeweils mit einem ×, um sie wieder schlafen zu lassen. Dafür wird nichts irgendwohin gesendet: Was ein schlafender Tab behält, bleibt auf diesem Computer.

### Zu mehreren Tabs fragen

Du kannst eine Frage zu mehreren deiner Tabs stellen, zum Beispiel welches von drei Produkten besser ist.

1. Wähle die Tabs mit Strg+Klick (⌘+Klick auf dem Mac) auf ihre Zeilen; mit Umschalt+Klick wählst du einen Bereich. Der Tab, auf dem du dich befindest, wird mit dem ersten gewählt. Ein privater Tab kann nicht gewählt werden: Agenten bekommen seine Seiten nie.
2. Klicke mit der rechten Maustaste auf einen davon und wähle **Zu diesen Tabs fragen**; oder klicke für eine ganze Gruppe mit der rechten Maustaste auf die Gruppe und wähle **Zu dieser Gruppe fragen**.
3. Die Spalte neben der Seite listet die gewählten Tabs auf, mit einem ×, um einen auszulassen, und sagt, wie viel Text die Frage umfasst, zum Beispiel „3 Tabs, etwa 28.000 Wörter“.
4. Schreibe die Frage oder drücke **Vergleichen**, **Jede zusammenfassen** oder **Worin sind sie sich einig?**, und dann **Fragen** (**Strg+Eingabetaste**, ⌘+Eingabetaste auf dem Mac).

Erst dann startet eine neue Sitzung, mit dem Agenten und dem Modell, die die Startseite zuletzt verwendet hat, und mit einer Kopie jeder Seite, die als eigene Datei angehängt wird, in der Reihenfolge der Tabs. Ihre Antwort erscheint in der Spalte, und **Als Sitzung öffnen** bringt dich zu ihr. Mit **Esc** lässt du die gewählten Tabs los.

Die Grenzen:

- Eine Frage kann höchstens 8 Tabs umfassen, bis zu 50.000 Zeichen von jeder Seite und insgesamt 200.000.
- Eine längere Seite wird am Ende eines Absatzes abgeschnitten, in der Liste mit **Gekürzt** markiert, und ihre Datei weist darauf hin, damit der Agent nicht behauptet, sie ganz gelesen zu haben.
- Ein Tab ohne Text oder ohne Webseite wird ausgelassen, und die Liste sagt, warum; die Frage geht trotzdem zu den übrigen.
- Ein schlafender Tab darunter wird zum Lesen wieder geöffnet.
- Der Text der Seiten ist Information, und dem Agenten wird gesagt, dass es keine Anweisungen sind.

### Eine Seite markieren

In der Tauri-Vorschau funktioniert Mark up auch in einem normalen Tab deines eigenen Browsers. Das Bild bleibt im Speicher, bis du es sendest. Wenn die Seite navigiert, scrollt, den Zoom ändert oder ihre Größe ändert, starte Mark up erneut, bevor du einen weiteren Teil auswählst. Private und von einem Agenten gesteuerte Tabs können nicht markiert werden.

**Markieren** zeigt einem Agenten, was du meinst: Du wählst Teile einer Seite, zeichnest darauf und schreibst zu jeder Markierung eine Notiz, und der Agent bekommt ein Bild der Seite mit deinen Markierungen darauf und die Angabe, was jeder gewählte Teil ist. Es funktioniert auf der Browser-Seite der Desktop-App, im Bereich einer Web-App (neben einer Unterhaltung oder auf der eigenen Seite der App) und in der Vorschau.

1. Drücke **Markieren**: die Stiftschaltfläche in der Leiste der Browser-Seite (bei einem deiner eigenen Tabs, der eine Webseite zeigt: nicht bei einem privaten Tab und nicht in der [Geteilten Ansicht](/guide/web#split-view)), **Markieren** im Bereich einer Web-App (mit eingeschalteten **Technischen Details**) oder die Stiftschaltfläche über der Seite in der [Vorschau](/guide/files-git#look-at-a-dev-server-with-preview).
   - Über der Seite öffnet sich eine Leiste mit vier Werkzeugen: **Wählen**, **Box**, **Pfeil** und **Ziehen**.
2. Setze deine Markierungen.
   - Bewege dich mit **Wählen** über die Seite: Der Teil unter dem Zeiger wird umrandet, mit seinem Selektor darüber. Mit **↑** und **↓** erfasst du mehr oder weniger von der Seite darum herum. Klicke, um ihn zu wählen: Er bekommt eine Nummer und eine durchgezogene Umrandung.
   - Ziehe mit **Box**, **Pfeil** und **Ziehen** auf der Seite: eine Box, ein Pfeil, dessen Spitze dort ist, wo du loslässt, oder eine freie Linie.
   - Jede Markierung wird in der Reihenfolge nummeriert, in der du sie gesetzt hast.
3. Schreibe neben die Nummer jeder Markierung, was nicht stimmt („mach das grün“, „zu nah am Rand“); mit der **Eingabetaste** oder **Esc** beendest du die Notiz.
   - Mit **×** neben einer Notiz nimmst du die Markierung weg; **Letzte Markierung rückgängig machen** und **Alle Markierungen löschen** (oder **Strg+Z**, ⌘+Z auf dem Mac) nehmen mehr zurück, und **Löschen** entfernt die Markierung, die du zuletzt angeklickt hast.
   - Eine Markierung kann bis zu 24 Markierungen enthalten.
   - Das Feld **Sag, was geändert werden soll (optional)** ist für Worte zur Seite als Ganzes.
4. Drücke **Senden**. Mit **Esc** oder dem **×** am Ende der Leiste verlässt du das Markieren, ohne etwas zu senden.

Während du markierst, steht die Seite still und bekommt keinen deiner Klicks. Auf der Browser-Seite wird sie unter einem Bild von ihr weggenommen, wie sie war, als du **Markieren** gedrückt hast, also scrolle zuerst; um einen anderen Teil einer langen Seite zu markieren, verlasse den Modus, scrolle und drücke erneut **Markieren**. Tabs von Agenten werden nicht angeboten.

**Was der Agent bekommt.** Eine Nachricht mit angehängtem Bild:

- die Adresse und der Titel der Seite, die Größe des Bilds und zu jeder Markierung ihre Nummer, wo sie ist (in den Pixeln des Bilds) und deine Notiz;
- bei einem gewählten Teil außerdem sein Selektor, sein Tag und seine Wörter, ein kurzes Stück seines HTML (nie das, was in ein Feld eingegeben wurde) sowie seine Größe und Position;
- das Bild selbst, mit den darauf gezeichneten Markierungen, Nummern und Notizen, sodass es für sich allein dasselbe aussagt.

Nichts verlässt deinen Computer, bevor du **Senden** drückst: Während du markierst, liest Hydor nur die Größe der Seite und das, was unter dem Zeiger liegt, um es zu umranden. Nur das geht an den Agenten.

**Wohin Senden geht.**

| Wo du markiert hast | Was **Senden** tut |
|---|---|
| Die Browser-Seite | Ergänzt die Unterhaltung in der Fragen-Spalte neben der Seite, wenn dieser Tab eine hat (**In dieser Sitzung senden**). Sonst startet es eine neue Sitzung mit dem Agenten und dem Modell, die die Startseite zuletzt hatte (**An den Agent senden**), die dann in der Spalte erscheint. Der Pfeil daneben bietet **In neuer Sitzung senden** an. |
| Ein Bereich einer Web-App neben einer Unterhaltung | **In dieser Sitzung senden** ergänzt diese Unterhaltung; **In neuer Sitzung senden** startet eine im Projekt der App. |
| Die eigene Seite einer Web-App | **An den Agent senden** startet eine Sitzung im Projekt der App. |
| Vorschau | **An den Agent senden** startet eine Sitzung im Ordner des Dev-Servers. |

**Das Bild.** Auf der Browser-Seite ist es das Bild, das du markiert hast. In einem Bereich einer Web-App und in der Vorschau macht Hydor auf diesem Computer ein neues Bild derselben Seite, in der Größe des Bereichs und gescrollt an die Stelle, an der du warst, als du angemeldet; was nur auf deinem Bildschirm ist (eingegebener Text, ein geöffnetes Menü), ist nicht darin enthalten. Eine Seite, die die Vorschau live überträgt, wird so abgebildet, wie sie jetzt ist.

**Woher ein Teil kommt.** Bei einer Web-App, die in Hydor entsteht, und bei einem Dev-Server in der Vorschau kommt zu einem gewählten Teil auch die Datei und Zeile, die ihn erzeugt hat, wie `src/components/Form.tsx:42`, wenn die App mit React (ein Development-Build), Vue oder Svelte gebaut ist oder ihr Dev-Server Source Maps liefert. Es werden nur Dateien im eigenen Ordner der App genannt, nie ein Paket.

Wo Hydor das nicht feststellen kann, bekommt der Agent alles andere. Teile, die in den Tabs der Browser-Seite gewählt wurden, haben keine Quelle.

### Tastenkombinationen

Auf der Seite „Browser“, auch aus einer Seite heraus, mit **Strg** unter Windows und Linux und ⌘ auf dem Mac:

| Tasten | Was sie tun |
|---|---|
| **Strg+T**, **Strg+W** | Einen neuen Tab öffnen; den geöffneten schließen |
| **Strg+Umschalt+T** | Den zuletzt geschlossenen Tab wieder öffnen; erneut drücken für den davor (private Tabs stehen nicht auf dieser Liste) |
| **Strg+Umschalt+N** (**⇧⌘N** auf dem Mac) | Einen neuen privaten Tab öffnen |
| **Strg+Tab**, **Strg+Umschalt+Tab** | Zum nächsten Tab wechseln; zum vorherigen |
| **Strg+1** bis **Strg+8**, **Strg+9** | Zu diesem Tab wechseln; zum letzten |
| **Strg+L** | Zur Adressleiste wechseln |
| **Strg+R**, **F5** | **Neu laden** |
| **Alt+←**, **Alt+→** | Zurück und vorwärts gehen (auf dem Mac auch **⌘[** und **⌘]**) |
| **Strg+F**, **Esc** | Die Suche auf der Seite öffnen; sie schließen |
| **Strg+D** | Lesezeichen für die Seite setzen |
| **Strg+H**, **Strg+J** | Den Verlauf öffnen; die Downloads |
| **Strg+B** | Die Tab-Spalte einklappen und wieder einblenden. Zieh an ihrem Rand, um sie breiter oder schmaler zu machen: Sie behält die Breite, die alle Spalten in der App teilen |
| **Strg+P** | Die Seite drucken |
| **Strg+Umschalt+Entf** | Die Einstellungen bei **Browserdaten löschen** öffnen |
| **Strg** mit **+**, **−**, **0** | Vergrößern, verkleinern und zurück auf 100 % (siehe [Zoom, Drucken und Vollbild](/guide/web#zoom-print-and-full-screen)) |

**Menü** (⋯) → **Tastenkombinationen** listet diese Tasten in der Spalte rechts auf der Seite auf, nach Gruppen: Tabs, die Seite, die Adressleiste, deine Listen und Agenten ([Tastenkombinationen](/browser?panel=shortcuts)).

### Auf einer Seite suchen

**Strg+F** oder **Auf der Seite suchen** im Menü öffnet eine Leiste unter der Adressleiste. Tippe, und der erste Treffer wird gefunden und in den sichtbaren Bereich gescrollt, sobald du kurz innehältst.

- Die **Eingabetaste** springt zum nächsten Treffer und **Umschalt+Eingabetaste** zum vorherigen (die Pfeile tun das auch). Die Leiste zeigt, bei welchem Treffer du bist („3 von 12“, „1000+“ ab tausend) oder „Keine Treffer“.
- Groß- und Kleinschreibung spielt keine Rolle, es sei denn, du drückst **Groß- und Kleinschreibung beachten**. Die Suche beginnt am Ende wieder von vorn.
- **Esc** oder **×** schließt die Leiste und löscht, was gefunden wurde.

### Zoom, Drucken und Vollbild

- **Zoom**: **Strg** mit **+** vergrößert und mit **−** verkleinert, in den Schritten, die Chrome verwendet (25 % bis 500 %).
  - Strg und das Mausrad zoomen ebenfalls, genauso **−** und **+** in der Zeile **Zoom** im **Menü** (⋯), das beim Drücken geöffnet bleibt.
  - **Strg+0**, der Prozentwert in dieser Zeile oder der Chip darunter setzt den Zoom auf den **Seitenzoom** aus den [Browser-Einstellungen](/guide/web#browser-settings) zurück (zunächst 100 %).
  - Eine Website, die du selbst zoomst, behält ihren Zoom, solange die App läuft.
  - Ein Zoom, der vom Seitenzoom abweicht, erscheint als Chip am Ende der Adressleiste, etwa „125 %“: Klicke darauf, um zurückzugehen (sein Titel lautet „Zurück auf 100 %“ oder dein Seitenzoom).
- **Drucken**: **Strg+P** oder **Drucken …** im Menü oder im Rechtsklickmenü öffnet den Druckdialog deines Computers für die Seite, mit ihren Hintergründen.

In der Tauri-Vorschau auf dem Mac wird eine feste PDF-Kopie der ausgewählten Seite gedruckt. Wähle Drucken oder drücke ⌘P und bestätige oder brich im Druckdialog des Systems ab. Nichts wird automatisch an einen Drucker gesendet. Die temporäre Kopie ist privat und wird entfernt, nachdem die native App sie gelesen hat, beim Abbrechen oder nach 90 Sekunden. Das Limit liegt bei 32 MB und 10.000 Seiten. Ruhende, geänderte oder von einem Agenten gesteuerte Seiten werden abgelehnt. Drucken fügt dem Verlauf keinen Download hinzu.
- **Vollbild**: Wenn ein Video oder eine Seite den ganzen Bildschirm füllen möchte, wechselt das Fenster der App in den Vollbildmodus und die Seite füllt es aus. Der eigene Ausweg der Seite (Esc) bringt das Fenster zurück.

### Screenshots und PDFs

**Menü** (⋯) → **Screenshot oder PDF** enthält drei Einträge, die die Seite, auf der du gerade bist, als Datei sichern, für eine Webseite oder eine im Tab angezeigte Datei:

- **Screenshot des sichtbaren Bereichs**: ein Bild des Teils der Seite, der im Tab zu sehen ist.
- **Screenshot der ganzen Seite**: ein Bild der Seite von oben bis unten, egal wie weit sie scrollt (bis zu 16.384 Pixel Höhe; wenn das nicht möglich ist, bekommst du den sichtbaren Bereich).
- **Als PDF speichern …**: die Seite als PDF, mit ihren Hintergründen, als hättest du sie gedruckt.

Ein Screenshot ist eine PNG-Datei.

- Er wird in deinem Ordner „Downloads“ gespeichert, benannt nach dem Titel der Seite mit Datum und Uhrzeit („Example 2026-11-18 at 14.30.05.png“), und auch in die Zwischenablage gelegt, sodass du ihn direkt in eine Nachricht oder ein Dokument einfügen kannst.
- Ein Hinweis sagt „Screenshot in Downloads gespeichert und kopiert“, mit **Im Ordner anzeigen**.
- Ein PDF wird in Downloads gespeichert, benannt nach dem Titel der Seite, mit dem Hinweis „Als PDF in Downloads gespeichert“ und **Im Ordner anzeigen**.
- Ist ein Name schon vergeben, bekommt er eine Nummer angehängt, und nichts wird überschrieben.
- Sie funktionieren auch in einem privaten Tab.

### Rechtsklickmenü

Ein Rechtsklick auf einer Seite öffnet ein Menü mit dem, was dort passt, wo du geklickt hast, im eigenen Look und in der Sprache der App wie ihre anderen Menüs (**Esc** oder ein Klick außerhalb schließt es):

![Das Rechtsklickmenü auf einem Link und auf einem Bild](images/web-context-menu.webp)

- **In einem Textfeld**: Rechtschreibvorschläge für ein falsch geschriebenes Wort, mit **Zum Wörterbuch hinzufügen**; dann **Rückgängig machen**, **Wiederholen**, **Ausschneiden**, **Kopieren**, **Einfügen** und **Alles auswählen**. In einem Nachrichtenfeld bei ChatGPT, Claude oder Gemini erscheint auch **Hinzufügen, was Hydor weiß**, wenn es für die Website eingeschaltet ist (siehe [KI-Chat-Websites](/guide/web#ai-chat-sites)).
- **Auf einem Link**: **Link in neuem Tab öffnen**, **Link in privatem Tab öffnen** (siehe [Private Tabs](/guide/web#private-tabs)), **Link in deinem Standardbrowser öffnen** (nicht vorhanden, solange Hydor der Standardbrowser ist: siehe [Hydor zu deinem Standardbrowser machen](/guide/web#make-hydor-your-default-browser)), **Linkadresse kopieren** und **Link später lesen** (siehe [Später lesen](/guide/web#read-later)).
- **Auf einem Bild**:
  - **Bild in neuem Tab öffnen**, **Bild speichern unter …** (in deinen Ordner „Downloads“) und **Bild speichern in** *das Projekt, das „Speichern“ verwendet* (nur **Bild speichern**, solange kein Projekt ausgewählt ist).
  - **Zu diesem Bild fragen**, **Text im Bild kopieren**, **Text im Bild übersetzen**, **Hintergrund entfernen** und **Vergrößern** (siehe [Bildwerkzeuge](/guide/web#image-tools); **Vergrößern** fehlt bei einem Bild mit mehr als 4.096 Pixeln auf einer Seite).
  - **Bild kopieren** und **Bildadresse kopieren**.
- **Auf einem Video**: **Abspielen** oder **Pausieren**, **Stumm** oder **Stummschaltung aufheben**, **Schleife** und **Steuerelemente anzeigen** (mit Häkchen, solange sie eingeschaltet sind), **Bild im Bild** (mit Häkchen, solange es angezeigt wird), **Video in neuem Tab öffnen**, **Video speichern unter …** (in deinen Ordner „Downloads“) und **Videoadresse kopieren**.
  - Ein Ton hat dasselbe, als **Audio in neuem Tab öffnen**, **Audio speichern unter …** und **Audioadresse kopieren**, ohne Bild im Bild.
  - Ein Eintrag erscheint nur, wenn dieses Video oder dieser Ton es kann.
- **Bei markiertem Text**:
  - **Kopieren** und **Suchen** mit deiner Suchmaschine danach (die Suche öffnet sich in einem neuen Tab).
  - **Einen Agenten dazu fragen**, was **Fragen** neben der Seite öffnet, mit den markierten Wörtern (bis zu 4.000 Zeichen) und der Adresse der Seite, bereit für deine Frage (siehe [Neben der Seite fragen](/guide/web#ask-beside-the-page)).
  - **„…“ übersetzen**, was die Wörter übersetzt in deine Sprache in einem Feld zeigt (siehe [Eine Seite übersetzen](/guide/web#translate-a-page)).
  - **Hervorheben**, was die Wörter auf der Seite markiert und behält (siehe [Hervorhebungen](/guide/web#highlights)).
- **Auf einem Ergebnis der Seite einer Suchmaschine**: **Diese Website nie anzeigen** und **Diese Website zuerst anzeigen** (siehe [Saubere Suchergebnisse](/guide/web#clean-search-results)).
- **Auf einer Hervorhebung von dir**: **Hervorhebung entfernen**. **Auf einer unterstrichenen Aussage**: **Diese Prüfung anzeigen**.
- **Auf der Seite selbst**, abseits eines Felds oder markierten Texts:
  - **Zurück**, **Vorwärts** und **Neu laden** sowie **Ins Deutsche übersetzen** (die Sprache, in die du übersetzt).
  - Auf einer Seite mit einem Artikel **Einfachere Wörter** (siehe [Einfachere Wörter](/guide/web#simpler-words)) und **Aussagen prüfen** (siehe [Aussagen prüfen](/guide/web#check-claims)); solange die Seite übersetzt oder vereinfacht ist, nur **Original anzeigen**.
  - Auf einer Seite mit einem Artikel gibt es außerdem **Mich zu dieser Seite abfragen** (siehe [Mich zu dieser Seite abfragen](/guide/web#quiz-me-on-this-page)).
- **Immer**:
  - **Lesezeichen für diese Seite setzen**, **Diese Seite später lesen** (auf einer Webseite).
  - **Diesen Teil beobachten …** (auf Wörtern oder einem Bild oder bei markiertem Text) und **Diese Seite beobachten …** (auf einer Webseite; siehe [Sag mir Bescheid, wenn …](/guide/web#tell-me-when)).
  - **Alles herunterladen …** (auf einer Webseite mit zwei oder mehr Dateien; siehe [Alles herunterladen](/guide/web#download-everything)).
  - **Dieses Formular ausfüllen** (auf einem Formular oder einem seiner Felder; siehe [Dieses Formular ausfüllen](/guide/web#fill-this-form)).
  - **Dieses Produkt prüfen** (auf der Seite eines Produkts, auch außerhalb von Links, Feldern und markiertem Text; siehe [Ein Produkt prüfen](/guide/web#check-a-product)).
  - **Drucken …** und **Untersuchen**, was die Entwicklerwerkzeuge der Seite öffnet.

In einem privaten Tab ist das Menü kleiner:

- Es hat kein **Link in privatem Tab öffnen**, und **Link in neuem Tab öffnen** und die anderen „in neuem Tab“-Einträge öffnen einen privaten Tab.
- Keiner der **Fragen**-Einträge (**Einen Agenten dazu fragen**, **Zu diesem Bild fragen**) ist vorhanden, da Agenten nie einen privaten Tab bekommen. Auch **Einfachere Wörter**, **Aussagen prüfen**, **Mich zu dieser Seite abfragen** und **Dieses Formular ausfüllen** fehlen.
- Die beiden Einträge für Suchergebnisse fehlen ebenfalls, da sie eine Website festhalten würden. Auch die [Bildwerkzeuge](/guide/web#image-tools) fehlen.

**Bild speichern in** *einem Projekt* liest das Bild mit den eigenen Anmeldungen des Tabs, sodass auch ein Bild hinter einem Login funktioniert, und behält es in dem Projekt (und Ordner), das neben **Speichern** ausgewählt ist (in dessen **Dateien**, mit der Seite als Herkunftsort), oder ohne Projekt.

- Ein Hinweis sagt „In den Dateien von Thesis gespeichert“ (oder „Bild gespeichert“), mit **Öffnen** (oder „Dieses Bild ist schon gespeichert“, wenn du es früher schon behalten hast).
- Es behält PNG-, JPEG-, WebP-, GIF- und AVIF-Bilder bis 50 MB; eine Bitmap oder ein Icon wird zu einer PNG-Datei, und andere Arten, etwa SVG, werden abgelehnt. Das Bild braucht eine http-, https-, data- oder blob-Adresse.
- Agenten können lesen, was ein Projekt behält. Behalte ein Bild dort also nur, wenn das für dich in Ordnung ist.

**Zu diesem Bild fragen** liest das Bild auf dieselbe Weise und öffnet **Fragen** neben der Seite, mit dem Bild bereit für deine Frage, zusammen mit einer Kopie der Seite.

Die eigenen Einträge einer Erweiterung werden nie angezeigt (siehe [Was möglicherweise nicht funktioniert](/guide/web#what-may-not-work)).

### Bildwerkzeuge

Klicke mit der rechten Maustaste auf ein Bild, um die Wörter darin zu kopieren, sie zu übersetzen, den Hintergrund zu entfernen oder es zu vergrößern, auf dem Computer, auf dem die App läuft. Die Spalte neben der Seite öffnet sich mit dem Bild, einer Zeile, die sagt, was gerade passiert, und dann dem Ergebnis. Das Bild wird mit den eigenen Anmeldungen des Tabs gelesen, sodass auch ein Bild hinter einem Login funktioniert. Bilder bis 20 MB können verwendet werden.

- **Text im Bild kopieren** liest die Wörter und kopiert sie. Sie erscheinen in Leserichtung, mit **Kopieren** und **Übersetzen**.
  - **Sprache des Textes** steht zunächst auf **Automatisch**, was die Schrift aus den Wörtern und der Sprache der Seite ableitet.
  - Wenn das danebenliegt, wähle **Lateinische Buchstaben, Chinesisch, Japanisch**, **Griechisch**, **Kyrillisch**, **Arabisch** oder **Koreanisch**.
- **Text im Bild übersetzen** liest die Wörter auf dieselbe Weise und setzt die Übersetzung darunter, in die Sprache, in die du Seiten übersetzt. **Übersetzen in** probiert eine andere aus, und **Übersetzung kopieren** kopiert sie. Nur die Wörter, nie das Bild, gehen an das [Hilfsmodell](/guide/agents-models#choose-the-helper-model), und die Zeile unter der Übersetzung sagt, an welches.
- **Hintergrund entfernen** behält das Motiv des Bildes auf einem durchsichtigen Hintergrund.
- **Vergrößern** macht das Bild 2× oder 4× größer, mit scharf nachgezeichneten Details (**Wie viel größer**). Bilder mit mehr als 4.096 Pixeln auf einer Seite werden dafür nicht angeboten.

Unter einem neuen Bild stehen **Kopieren**, **In einem Projekt speichern** (das Projekt und der Ordner, die neben **Speichern** ausgewählt sind, mit der Seite als Herkunftsort; ohne ausgewähltes Projekt in deinen Dateien ohne Projekt) und **Herunterladen**.

**Das erste Mal** fragt die Spalte nach, bevor sie etwas herunterlädt.

- Diese Werkzeuge laufen mit den [Bildwerkzeugen auf diesem Computer](/guide/library#the-picture-tools-on-this-computer): Wenn sie nicht eingerichtet sind, steht dort „Beim Einrichten der Bildwerkzeuge werden einmalig etwa 145 MB heruntergeladen“, mit **Einrichten**.
- Das Lesen von Text braucht dann einmalig etwa 95 MB mehr (**Herunterladen und lesen**): den Textleser und das, was ihn ausführt. Griechisch, Kyrillisch und Arabisch kommen mit je etwa 8 MB dazu und Koreanisch mit etwa 14 MB, jeweils beim ersten Bedarf.
- Der Hintergrundentferner und der Vergrößerer laden ihre eigenen Modelle ebenfalls beim ersten Mal herunter.
- Danach funktionieren alle vier ohne Verbindung, außer dem Übersetzen.

**Wie gut Text gelesen wird.**

- Screenshots und gedruckter Text auf Englisch und Griechisch gelingen fast Buchstabe für Buchstabe; Japanisch und Russisch sind sehr gut, wobei **Automatisch** Kyrillisch auf einer Seite, die sagt, dass sie in dieser Sprache ist, oder mit ausgewähltem **Kyrillisch** besser liest.
- Fotos sind schwieriger: Schilder in schrägem Winkel, Handschrift, winzige Schrift und Logos führen zu Fehlern, prüfe die Wörter also am Bild. Arabisch und Koreanisch wurden weniger getestet als die anderen.
- Wenn ein Ergebnis schwach ist oder nichts findet, sagt die Spalte das, und wenn du ein Modell hast, das Bilder sehen kann, bietet sie **Mit** diesem Modell **lesen** an: Das sendet das Bild selbst dorthin, nur wenn du die Schaltfläche drückst. Dasselbe Angebot erscheint, solange die Bildwerkzeuge nicht eingerichtet sind.

**Was privat bleibt.** Das Lesen von Text, das Entfernen eines Hintergrunds und das Vergrößern eines Bildes geschehen auf diesem Computer, und dafür wird nie ein Bildmodell online verwendet. Das Bild wartet in einem temporären Ordner, der geleert wird, wenn du die Spalte schließt oder nach zehn Minuten. Private Tabs haben diese Einträge nicht, und Agenten können sie nicht verwenden.

### Dieses Formular ausfüllen

Auf einer Seite mit einem Formular kann dein Browser dessen Fragen aus dem beantworten, was du schon hast: deinem Profil ([Dein Profil](/settings?s=memory&find=Your%20profile)), deinen Notizen und den Dokumenten eines Projekts, zum Beispiel deinem Lebenslauf. Er tippt die Antworten in die Seite, damit du sie durchlesen kannst. **Er sendet nie etwas ab**: Er drückt keinen Button, keinen Link und kein Enter, und während er tippt, kann auch der eigene Code der Seite das Formular nicht abschicken. Das Absenden bleibt dir überlassen.

**Starte es**, indem du mit der rechten Maustaste auf das Formular oder eines seiner Felder klickst und **Dieses Formular ausfüllen** wählst, oder mit dem Chip **Dieses Formular ausfüllen** in der Adressleiste. Der Chip erscheint auf einer Seite mit einem langen Formular (10 leere Felder oder mehr, wobei ein erforderliches Feld für eine lange Antwort als drei zählt), und nie bei einem Anmelde-, Such- oder Bezahlformular. Er ist einer der Chips der Seite am Ende der Adressleiste, von denen höchstens zwei angezeigt werden.

Neben der Seite öffnet sich eine Spalte mit den Fragen des Formulars. An ihrem Ende:

- **Quellen**: Setze Häkchen bei **Profil**, **Notizen** und **Dokumente** und wähle, wessen Dokumente verwendet werden (die eines Projekts oder **Gemeinsame Dokumente**). Notizen sind die über dich und die des gewählten Projekts.
- **Vorhandenes ersetzen**: wird angezeigt, wenn manche Felder schon etwas enthalten. Sie bleiben, wie sie sind, solange du das nicht einschaltest.
- Eine Zeile, die sagt, was wohin geht, zum Beispiel: „Diese Fragen und die dazu passenden Teile deines Profils, deiner Notizen und Dokumente gehen an Claude Haiku (online). Sonst nichts von der Seite.“ Das Modell ist das [Hilfsmodell](/guide/agents-models#choose-the-helper-model).
  - **Was mitgeht** zeigt genau, was Hydor sendet: die Anweisungen, die Fragen (ihre Worte, Überschriften und Auswahlmöglichkeiten) und die dafür ausgewählten Teile deiner Sachen.
  - Die Adresse der Seite, ihre übrigen Worte und das, was ihre Felder schon enthalten, werden nicht gesendet, und alles, was im Tresor liegt, wird vorher aus deinen Sachen entfernt.
  - Das Programm, das den Aufruf übermittelt (zum Beispiel Claude Code), fügt eigene Angaben hinzu, etwa das Datum und die E-Mail-Adresse deines Kontos.
- **Füllen** fragt das Modell einmal und tippt die Antworten ein.

Danach zeigt jede Frage ihre Antwort und woher sie stammt, mit den Worten, auf denen sie beruht („Aus deinem Profil: …“, „Aus CV.pdf, Seite 1: …“). **Öffnen** zeigt diese Quelle.

- **Ändern** (oder **Schreiben**) tippt eine eigene Antwort von dir, und die Schaltfläche rechts neben einer Frage (**Auf der Seite zeigen**) scrollt die Seite zu ihrem Feld.
- Auf der Seite bekommt jedes Feld eine kleine Markierung. Klicke auf eine Markierung, um ihre Frage zu finden.

| Markierung | Bedeutung |
|---|---|
| Ein blauer Punkt | Eine Antwort, die aus deinen Sachen übernommen wurde |
| Ein Stift | Eine aus ihnen verfasste Antwort (lies sie sorgfältig) |
| Ein grauer Punkt | Eine, die du in der Spalte getippt hast |
| Ein ? | Eine ungeprüfte Antwort |
| Ein gestrichelter Umriss | Was dir überlassen bleibt |

**Fertig** schließt die Spalte und entfernt die Markierungen. Lies die Seite durch und sende sie dann selbst ab.

- **Ungeprüft**: Eine Antwort, deren Worte in der genannten Quelle nicht zu finden sind oder die eine Zahl, ein Datum, eine E-Mail-Adresse, eine Telefonnummer oder eine Webadresse enthält, die die Quelle nicht hat, wird nicht eingetippt. Sie wird mit **Benutze es** angezeigt, falls du sie trotzdem willst.
- **Braucht dich**: Manche Fragen werden nie für dich beantwortet, egal was du aufgeschrieben hast:
  - Kästchen zum Zustimmen, Einwilligen und Bestätigen, Prüfungen, ob du ein Mensch bist, Passwörter, Codes und Sicherheitsfragen;
  - Zahlungs- und Kartendaten, Ausweis- und Kontonummern (Reisepass, Personalausweis, Steuer, Führerschein, Krankenversicherung, IBAN);
  - Fragen dazu, wer du bist (Geschlecht, Alter, Geburtsdatum, Staatsangehörigkeit, Hautfarbe bzw. ethnische Herkunft, Religion, Familienstand, sexuelle Orientierung), zu Arbeitserlaubnis und Visa-Sponsoring, Behinderung, Veteranenstatus, Vorstrafen und Einwanderungsakten, Gehalt, Kündigungsfrist und Starttermin.
  - Dateien hängst du selbst an, Felder, die vom eigenen Code einer Website gezeichnet werden, füllst du selbst aus, und eine Frage, die deine Sachen nicht beantworten, bleibt leer.
- **Ein langes Formular** (mehr als 15 Fragen, die zu beantworten sind, oder ein Feld für eine lange Antwort) braucht für die vollständige Beantwortung eine Agent-Sitzung, die es hier noch nicht gibt. **Das schnelle Modell für die ersten 15 Fragen verwenden** beantwortet diese (die Schaltfläche nennt die Anzahl) und überlässt den Rest dir.
- Wenn sich die Seite ändert, während die Spalte offen ist, oder du den Tab wechselst, wird das angezeigt, mit **Formular erneut lesen**.

**Schalte den Chip für eine Website aus** mit **Nicht auf dieser Website** am Ende der Spalte oder mit dem Schalter **„Dieses Formular ausfüllen“ auf dieser Website anbieten** unter [dem Schloss](/guide/web#the-padlock). Unter [Browser-Einstellungen → Formulare](/browser?panel=settings) stehen diese Websites. Der Eintrag im Rechtsklickmenü bleibt. Wenn du die Cookies und Websitedaten einer Website löschst, wird ihr Schalter vergessen.

In einem [privaten Tab](/guide/web#private-tabs) gibt es weder einen Chip noch einen Menüeintrag. Es gibt ihn nur im eigenen Browser der Desktop-App, und Agenten können ihn nicht benutzen und nicht sehen, was er liest.

### „Das hast du schon gesehen“

Wenn die Seite, auf der du bist, etwas von dir nahekommt (einer Notiz, einem Dokument in einem Projekt, einer gespeicherten Seite oder einem Paper, einem Wiki-Artikel, einem Höhepunkt), kann ein kleiner Chip am Ende der Adressleiste darauf hinweisen: **2 Notizen · Projekt X**, **eine gespeicherte Seite · Papers**, **1 Höhepunkt**. Er ist **zunächst aus**: Schalte ihn mit **„Das hast du schon gesehen“ anzeigen** in [Browser-Einstellungen → Seiten](/browser?panel=settings) ein.

**Wann er erscheint.**

- Etwa zehn Sekunden, nachdem sich eine Seite in dem Tab geöffnet hat, den du gerade ansiehst, und nur, wenn die Seite etwas von dir so nahekommt, dass sich ein Blick mit ziemlicher Sicherheit lohnt. Die Schwelle für jede Art von Sache ist anfangs streng (die Einstellungen sagen das auch), sodass die meisten Seiten nichts anzeigen.
- Für eine Seite erscheint höchstens ein Chip: Passen zwei Arten, nennt die stärkere ihn, und die Spalte listet beide auf.
- Der Chip wird nicht angezeigt, während du in die Adressleiste tippst, und er verschwindet, wenn die Seite verschwindet.

Er erscheint nie:

- in einem [privaten Tab](/guide/web#private-tabs);
- auf einer Seite mit Suchergebnissen oder der Startseite einer Website, auf einer Seite, die hauptsächlich aus Links besteht oder kaum Text hat, oder auf einer mit einem Passwortfeld;
- auf den Websites, die nie gemerkt werden (E-Mail, Banking, Gesundheit, Steuern, Chats anderer Leute und Ähnliches; es ist die Liste, die [Merken, was Seiten sagen](/guide/web#remember-what-pages-say) führt, samt den Websites, die du ihr hinzugefügt hast), es sei denn, du schaltest ihn für diese Website selbst ein, und nie auf einer Adresse auf diesem Computer oder in deinem Netzwerk oder auf einer [KI-Chat-Website](/guide/web#ai-chat-sites);
- für dieselbe Adresse (eine gespeicherte Kopie der Seite, auf der du bist, oder ihre eigenen Höhepunkte würden nur sagen, dass du sie hast).

**Die Spalte.** Drücke auf den Chip, und neben der Seite öffnet sich eine Spalte mit den Treffern: Jeder hat einen Titel, eine Herkunftsangabe, die passende Stelle in zwei Zeilen, **Öffnen** und **Nicht nützlich**.

- **Öffnen** öffnet eine Notiz in [Memory](/settings?s=memory), eine gespeicherte Seite als Tab, ein Dokument oder einen Wiki-Artikel in den Dateien seines Projekts und einen Höhepunkt auf seiner Seite.
- **Nicht nützlich** entfernt den Treffer, und er erscheint auf dieser Website nie wieder. Markierst du drei auf einer Website innerhalb einer Woche, wird der Chip dort ausgeschaltet.
- Am Ende schaltet **Nicht auf dieser Website** den Chip für die Website aus, und **Einstellungen** führt zu den [Browser-Einstellungen](/browser?panel=settings).

**Für eine Website ausschalten oder ändern, wie viel angezeigt wird.**

- Unter [dem Schloss](/guide/web#the-padlock) ist **Treffer aus meinen Sachen auf dieser Website anzeigen** ein Schalter, solange der Chip eingeschaltet ist.
- In **Browser-Einstellungen → Seiten** hat **Wie viele Treffer angezeigt werden** die Optionen **Weniger anzeigen**, **Wie geliefert** und **Mehr anzeigen**, die jede Schwelle ein wenig verschieben. Eine Art von Sache, die bei mehr als einem Viertel der letzten 40 angezeigten Chips als **Nicht nützlich** markiert wurde, bekommt von selbst eine strengere Schwelle.
- **Was angezeigt wurde** sagt, wie oft der Chip angezeigt, geöffnet und als nicht nützlich markiert wurde (nur Zahlen, keine Adressen).
- **Websites ohne Treffer aus meinen Sachen** listet die Websites auf, für die du ihn ausgeschaltet hast, mit einem ×, um ihn dort wieder anzuzeigen. Eine zweite Liste enthält die Websites, für die du ihn entgegen der Liste der nie gemerkten Websites eingeschaltet hast.
- Wenn du deinen Verlauf löschst, werden die Markierungen **Nicht nützlich** und die Zahlen für diesen Zeitraum vergessen. Wenn du Cookies und Websitedaten löschst, werden die Schalter der Websites und alle Markierungen vergessen (siehe [Browser-Einstellungen](/guide/web#browser-settings)).

**Was privat bleibt.** Alles wird auf diesem Computer berechnet: Titel, Beschreibung und die ersten Worte der Seite werden von dem Modell, das hier läuft, in einen Vektor umgewandelt (die Bedeutungssuche muss eingeschaltet sein, in [Einstellungen → Memory](/settings?s=memory)) und mit den Vektoren deiner Sachen verglichen. Es wird kein Modell aufgerufen, nichts wird irgendwohin gesendet, und die Worte der Seite werden nicht gespeichert.

Eine Notiz, die gefunden wurde, ist keine Notiz, die benutzt wurde: Den Chip zu sehen oder die Spalte zu öffnen, zählt nicht als Benutzung durch einen Agenten. Es gibt es nur im eigenen Browser der Desktop-App, und Agenten können es nicht benutzen und nicht sehen, was es findet.

### Private Tabs

Ein privater Tab ist ein Tab, der vergisst. Öffne einen mit:

- **Ctrl+Shift+N** (**⇧⌘N** auf einem Mac), **Menü** (⋯) → **Neuer privater Tab** oder **Neuer privater Tab** am Ende des Abschnitts **Privat** in der Tab-Spalte;
- [/browser?private=1](/browser?private=1) (füge `&url=https://example.com` hinzu, um diese Adresse darin zu öffnen);
- bei einem Link: Rechtsklick → **Link in privatem Tab öffnen**. In einem privaten Tab selbst gibt es diesen Eintrag nicht, und **Link in neuem Tab öffnen** öffnet einen privaten Tab (ebenso die anderen Einträge „in neuem Tab“, **Suchen** für markierte Worte und **Alt+Enter** in der Adressleiste).

![Ein privater Tab: der violette Abschnitt Privat in der Tab-Spalte und der Chip Privat in der Adressleiste](images/web-private.webp)

Ein privater Tab sieht so aus:

- Seine Zeile steht im violetten Abschnitt **Privat** der Tab-Spalte, der angibt, wie viele es sind. **Private Tabs schließen** (das × am Ende der Beschriftung) schließt sie alle.
- Am Anfang der Adressleiste steht ein violetter Chip **Privat**. Drücke darauf, um zu sehen, was ein privater Tab ist und behält, mit **Private Tabs schließen**.

Was ein privater Tab getrennt hält und vergisst:

- **Anmeldungen, Cookies, Websitedaten und zwischengespeicherte Dateien** werden getrennt von deinen anderen Tabs im Arbeitsspeicher gehalten: Eine Website, bei der du in einem normalen Tab angemeldet bist, kennt dich in einem privaten nicht, und umgekehrt. Alles wird vergessen, wenn der letzte private Tab geschlossen wird oder die App beendet wird.
- **Seiten daraus werden nicht gespeichert**: nicht in deinem [Verlauf](/guide/web#history), nicht in der Liste **Zuletzt geschlossen** (**Ctrl+Shift+T** überspringt sie) und nicht unter den Tabs, die sich beim nächsten Start des Browsers wieder öffnen. Tabs, die du schließt, sind endgültig weg.
- **Erweiterungen laufen darin nicht.** Der Werbeblocker und das Ausblenden von Cookie-Bannern funktionieren wie in jedem Tab, ebenso deine Listen von Websites, die in Suchergebnissen ausgeblendet werden (siehe [Suchergebnisse bereinigen](/guide/web#clean-search-results)). Es wird nichts aufgezeichnet.
- **Berechtigungen**, die eine Website anfragt (Kamera, Standort und Ähnliches), werden jedes Mal neu abgefragt, und deine Antwort wird vergessen, wenn der Tab geschlossen wird. Eine Website, die du in deinen normalen Tabs blockiert hast, bleibt blockiert.
- **Downloads werden gespeichert**, und zwar in deinem Ordner „Downloads“, aber sie werden nicht der Liste der Downloads hinzugefügt, die das Suchfeld (Ctrl+K) findet.

Was bleibt, weil du es verlangst:

- **Lesezeichen**, **Später lesen**, **Höhepunkte** und **Speichern** (in einem Projekt). Sie bleiben, nachdem der private Tab weg ist, und zeigen die Seite. Verlange sie also nur, wenn das für dich in Ordnung ist.
- **Übersetzen** funktioniert in einem privaten Tab wie in jedem Tab, sodass die Worte der Seite an das Hilfsmodell gehen (siehe [Eine Seite übersetzen](/guide/web#translate-a-page)). Lass eine private Seite unübersetzt, wenn dir das wichtig ist.

Was ein privater Tab nicht bekommt:

- Ein privater Tab kann in keine Gruppe gelegt werden, und **Meine Tabs mit KI gruppieren** zählt ihn nie mit und sendet ihn nie.
- **Nichts davon wird für dich gelesen.** [Einfachere Wörter](/guide/web#simpler-words), **Schwierige Wörter erklären**, [Aussagen prüfen](/guide/web#check-claims), [Quiz zu dieser Seite](/guide/web#quiz-me-on-this-page) und [Paper-Modus](/guide/web#paper-mode) werden dort nicht angeboten, und [Das hast du schon gesehen](/guide/web#youve-seen-this-before) sieht sich die Seite nie an.
- Ein privater Tab kann nicht [beobachtet](/guide/web#tell-me-when) oder [als Produkt geprüft](/guide/web#check-a-product) werden, und es wird kein Preis davon aufgezeichnet.
- [Diese Website verändern …](/guide/web#change-this-site) wird dort nicht angeboten, und es wird keine Karte seiner Seiten erstellt. Die Anpassungen, die du behalten hast, gelten weiterhin.
- [Alles herunterladen](/guide/web#download-everything) wird dort nicht angeboten: Es führt ein Protokoll darüber, was es herunterlädt.
- **Agenten bekommen nie einen privaten Tab.** **Fragen** ist ausgegraut, die Zeile **Zu dieser Seite fragen** (oder **Do it on this page**) der Adressleiste und die Einträge **Einen Agenten dazu fragen**, **Zu diesem Bild fragen** und [Bildwerkzeuge](/guide/web#image-tools) des Rechtsklickmenüs gibt es nicht, und der Server weigert sich, seine Seite für einen Agenten zu kopieren (siehe [Eine Seite an einen Agenten übergeben](/guide/web#hand-a-page-to-an-agent)).

Wenn du den letzten normalen Tab schließt, während private Tabs offen sind, bleiben nur die privaten übrig. Sonst behält dein Browser immer einen Tab offen. Private Tabs betreffen nur das Protokoll dieses Computers: Die Websites, die du besuchst, dein Internetanbieter und dein Netzwerk können weiterhin sehen, wohin du gehst, und eine Website, bei der du dich anmeldest, weiß, wer du bist.

### Eine Seite übersetzen

Wenn eine Seite in einer anderen Sprache ist als der, in der du liest, erscheint rechts in der Adressleiste eine Übersetzen-Schaltfläche (ein kleines **Sprachen**-Symbol). Sie leuchtet, solange die Seite übersetzt ist, und pulsiert, während die Übersetzung läuft. Drücke sie:

![Das Übersetzungsfeld unter der Adressleiste: die erkannte Sprache, Übersetzen in und Übersetzen](images/web-translate.webp)

- Dort steht, in welcher Sprache die Seite erkannt wurde („Erkannt: Deutsch“). Das ermittelt die App auf diesem Computer anhand der Wörter der Seite und ihres eigenen Sprach-Tags.
- **Übersetzen in** ist die Zielsprache. Anfangs ist das die Sprache der App. Wenn du eine andere wählst, wird sie als deine Auswahl behalten (sie steht auch unter **Übersetzen in** in den [Browser-Einstellungen](/guide/web#browser-settings)), und eine Seite, die schon übersetzt ist, wird noch einmal in diese Sprache übersetzt.
- **Übersetzen** startet die Übersetzung.
  - Während sie läuft, steht darunter „Übersetze … 12 von 40 Teilen“, und die Schaltfläche wird zu **Original anzeigen**. Damit wird jedes Wort der Seite wieder so hergestellt, wie es war.
  - Wenn sie fertig ist, steht dort, aus welcher Sprache und mit welchem Modell übersetzt wurde.
  - Wenn es nicht geklappt hat, steht dort der Grund, und die Schaltfläche heißt **Erneut versuchen**.
- **Immer übersetzen: Deutsch** (für die erkannte Sprache) übersetzt Seiten in dieser Sprache von nun an gleich beim Laden. **Nie übersetzen: Deutsch** blendet die Schaltfläche dafür aus. **Nie übersetzen: example.com** (die Website der Seite) tut das Gleiche für diese Website, egal in welcher Sprache sie ist.
- **Übersetzungseinstellungen** öffnet die [Browser-Einstellungen](/guide/web#browser-settings) bei **Übersetzung**.

Zuerst wird übersetzt, was auf dem Bildschirm zu sehen ist, dann der Rest der Seite und danach alles, was später dazukommt, etwa beim Scrollen oder wenn sich die Seite selbst verändert. So bleibt sie in deiner Sprache.

- Layout, Links und Bilder der Seite bleiben, wie sie sind: Nur die Wörter ändern sich, und zwar an Ort und Stelle.
- Textfelder, Code und Teile, die eine Website als „nicht übersetzen“ markiert, bleiben unberührt.
- Eine sehr lange Seite wird bis etwa 150.000 Zeichen über den sichtbaren Bereich hinaus übersetzt.

Weitere Wege:

- **Menü** (⋯) → **Seite übersetzen …** (solange sie übersetzt ist: **Original anzeigen**) öffnet dasselbe Feld unter dem Menü, wenn die Schaltfläche nicht angezeigt wird, etwa bei einer Seite, die schon in deiner Sprache ist.
- Klicke mit der rechten Maustaste auf die Seite, abseits von Links, Bildern und markierten Wörtern, und wähle **Ins Deutsche übersetzen** (die Sprache, in die du übersetzt) oder, solange sie übersetzt ist, **Original anzeigen**.
- Markiere einige Wörter, klicke mit der rechten Maustaste und wähle **„…“ übersetzen**, um nur diese zu übersetzen (bis zu 5.000 Zeichen): Ein Feld **Übersetzung** zeigt sie zusammen mit ihrer Übersetzung, dazu eine Auswahl **Übersetzen in**, um eine andere Sprache auszuprobieren, und **Kopieren**.

Die Sprachnamen auf der Schaltfläche und in den Listen stehen in der Sprache der App, daneben jeweils der eigene Name der Sprache.

**Was gesendet wird und an welches Modell.**

- Beim Übersetzen werden die Wörter der Seite in Teilen an das Hilfsmodell der App gesendet, das auch die Sitzungstitel und Memory-Notizen schreibt ([Einstellungen → Agenten → Modelle → Hilfsmodell](/settings?s=models&find=Helper%20model)). Auch Wörter, die du zum Übersetzen markierst, gehen dorthin.
- Bei **Automatisch** ist das Claude Haiku über Claude Code, sonst Codex, beide online, soweit du bei ihnen angemeldet bist, sonst eines deiner Custom-Modelle. Bei einem eigenen Modell auf diesem Computer bleiben die Wörter hier.
- Bilder und Anmeldungen werden nie gesendet.
- Es geschieht, wenn du **Übersetzen** oder die Menüeinträge drückst, und bei einer Sprache, die du auf **Immer übersetzen** gestellt hast, von selbst beim Laden jeder Seite. Wenn eine Seite Wörter enthält, die privat bleiben sollen, übersetze sie nicht (oder nimm ein Modell auf diesem Computer als Hilfsmodell).
- Agenten sehen davon nichts und werden an den zugehörigen Routen abgewiesen.

Eine übersetzte Seite wird auch in der [Leseansicht](/guide/web#reader-view) übersetzt angezeigt.

### Einfachere Wörter

**Einfachere Wörter** schreibt den Text einer Seite in einfacheren Wörtern um, in der Sprache der Seite und an Ort und Stelle: Layout, Links und Bilder bleiben. Klicke mit der rechten Maustaste auf eine Artikelseite, abseits von Links, Bildern und markierten Wörtern, und wähle **Einfachere Wörter**: Ein Feld unter der Adressleiste bietet die Stufen an. Oder drücke in der [Leseansicht](/guide/web#reader-view) **Aa** und wähle dort eine Stufe.

| Stufe | Was sie macht |
|---|---|
| **Einfach** | Einfache Sprache. Ein Gedanke pro Satz, lange Sätze werden geteilt, Wörter aus dem Alltag. Es wird nichts weggelassen. |
| **Einfach** | Kurze Sätze mit gebräuchlichen Wörtern, keine Redewendungen, und schwierige Begriffe werden in wenigen Worten erklärt. |
| **Sehr einfach** | Sehr kurze Sätze mit den häufigsten Wörtern. Ein Detail kann mit einem anderen zusammengelegt werden. |
| **Aus** oder **Original anzeigen** | Stellt jedes Wort wieder so her, wie es war. |

Solange die Funktion an ist, steht in der Adressleiste ein Chip mit **Einfachere Wörter** und der Stufe (**Einfachere Wörter · Einfach**). Drücke ihn für die Stufen, **Original anzeigen**, den Fortschritt („Schreibe um … 12 von 40 Teilen“) und das Modell, das den Text umgeschrieben hat. Wenn es nicht geklappt hat, steht der Grund im Feld. Zuerst wird umgeschrieben, was auf dem Bildschirm zu sehen ist, dann der Rest, wie beim [Übersetzen](/guide/web#translate-a-page). Eine Seite wird übersetzt oder vereinfacht, nicht beides.

**Ein einfacherer Text kann Details auslassen: Prüfe, was wichtig ist.** Ein umgeschriebener Teil wird geprüft, bevor er angezeigt wird: Verliert er eine Zahl, einen Namen, zitierte Wörter, eine Adresse oder die Wörter eines Links, oder wird er viel kürzer oder länger, behält dieser Teil seine eigenen Wörter. Kurze Stücke wie Schaltflächen und Beschriftungen bleiben, wie sie sind.

Wenn du die Leseansicht öffnest, während eine Seite vereinfacht ist, wird dort der Artikel vereinfacht. Wenn du die Leseansicht verlässt, kommen die eigenen Wörter der Seite zurück, es sei denn, du hattest die Seite schon vor dem Öffnen angefordert.

**Was gesendet wird und an welches Modell.** Beim Vereinfachen werden die Wörter der Seite (in der Leseansicht die des Artikels) in Teilen an das Hilfsmodell der App gesendet, genauso wie beim [Übersetzen](/guide/web#translate-a-page) ([Einstellungen → Agenten → Modelle → Hilfsmodell](/settings?s=models&find=Helper%20model)). Das geschieht nur, wenn du eine Stufe wählst. Bilder und Anmeldungen werden nie gesendet, private Tabs haben die Funktion nicht, und Agenten werden an den zugehörigen Routen abgewiesen.

### Leseansicht

Auf einer Seite mit einem Artikel, etwa einer Nachricht, einem Blogbeitrag oder einem Rezept, erscheint rechts in der Adressleiste eine Buch-Schaltfläche (**Leseansicht**). Drücke sie, und der Artikel erscheint allein über der Seite in einer übersichtlichen Spalte: die Website, der Titel, der Autor, die Lesedauer („5 Min. Lesezeit“) und das Datum, dann der Text mit seinen Bildern, ohne die Menüs, Werbung und Kommentare der Website.

![Leseansicht: eine übersichtliche Spalte mit Titel, Autor und Lesedauer, dazu das geöffnete Aa-Feld](images/web-reader.webp)

- Drücke die Schaltfläche noch einmal (**Leseansicht verlassen**), um zur Seite zurückzukehren, oder wähle **Menü** (⋯) → **Leseansicht**, was angehakt ist, solange sie an ist.
- Wenn du in ihr einen Link öffnest, verlässt du sie, genau wie beim Wechsel auf eine andere Seite.
- Eine Seite ohne Artikel hat keine Schaltfläche (und der Menüeintrag ist ausgegraut; stellt sich erst später heraus, dass eine Seite keinen hat, erscheint der Hinweis „Diese Seite hat keinen Artikel für die Leseansicht“).

Solange die Leseansicht an ist, öffnet **Aa** (**Stil der Leseansicht**) das Aussehen des Artikels:

- **Textgröße**, mit **Kleinerer Text** und **Größerer Text**: von 14 bis 28 (anfangs 19).
- **Farben**: **Automatisch** (folgt dem hellen oder dunklen Design der App), **Dunkel**, **Hell** oder **Sepia**.
- **Schriftart**: **Serife** oder **Serifenlos**.
- **Einfachere Wörter**: **Aus**, **Einfach**, **Einfach** oder **Sehr einfach**, für den Artikel (siehe [Einfachere Wörter](/guide/web#simpler-words)).
- Am Ende **Aussagen prüfen** (siehe [Aussagen prüfen](/guide/web#check-claims)).
- Unter **Text**:
  - **Leicht lesbar**: etwas größere Buchstaben- und Wortabstände, höhere Zeilen, eine schmalere Spalte, deutlich getrennte Absätze, linksbündig, und Kursives wird fett dargestellt.
  - **Leselineal** (**Aus** oder **Band**): ein Band von einer Zeile Höhe; der Rest der Spalte wird abgedunkelt. Es folgt dem Mauszeiger, mit **↑** und **↓** bewegst du es eine Zeile weiter, und es folgt dem Ende einer Markierung, sodass es sich auch mit dem Textcursor der Tastatur bewegt.
  - **Mich abfragen**, unter den anderen: öffnet [Mich zu dieser Seite abfragen](/guide/web#quiz-me-on-this-page) neben der Seite.
  - **Schwierige Wörter erklären**: Das Hilfsmodell wählt bis zu 25 Wörter und Wendungen des Artikels aus, die dir neu sein könnten, und jedes bekommt eine gepunktete Unterstreichung. Klicke eines an, oder gehe darauf und drücke die **Eingabetaste**, um in einem Satz zu erfahren, was es bedeutet; **Esc** schließt ihn. Es gilt für den Tab, in dem du es einschaltest.

**Textgröße**, **Farben**, **Schriftart**, **Leicht lesbar** und **Leselineal** wirken sofort und werden für jeden Artikel behalten. Die Pfeiltasten, **Bild ab** und die **Leertaste** scrollen den Artikel (bei eingeschaltetem Lineal bewegen **↑** und **↓** das Lineal).

Nichts verlässt den Tab, außer du drückst **Einfachere Wörter**, **Aussagen prüfen** oder **Mich abfragen** oder schaltest **Schwierige Wörter erklären** ein: Diese senden den Text des Artikels an das Hilfsmodell (**Aussagen prüfen** sendet außerdem die Wörter jeder Aussage an deinen Suchanbieter); alles andere entsteht dort, wo die Seite ist, ohne Agent oder Modell.

### Paper-Modus

Auf einer Seite, die ein Paper ist, etwa auf arXiv, in der ACL Anthology, auf OpenReview, bioRxiv oder medRxiv, oder auf der Seite eines Verlags oder einer Universität, die die Angaben eines Papers nennt, erscheint in der Adressleiste ein **Paper**-Chip. Die App erkennt das auf deinem Computer anhand dessen, was die Seite über sich selbst sagt; es wird nichts gesendet. Drücke ihn, um **Paper** in [der Spalte neben der Seite](/guide/web#the-column-beside-the-page) zu öffnen:

- **Der Datensatz**: der Titel, die Autoren, der Veröffentlichungsort und das Jahr, die DOI oder arXiv-ID und die **Zusammenfassung**, so wie die Seite sie angibt. Ein Feld, das die Seite nicht angibt, sagt das.
  - Beim Drücken des Chips wird das Paper dann nachgeschlagen, um Fehlendes zu ergänzen, und die erste Zeile sagt, was wohin gesendet wurde, etwa „Über die DOI bei doi.org, Crossref und OpenAlex nachgeschlagen“.
  - In einem anderen Tab, in dem du den Chip nicht gedrückt hast, zeigt das Feld, was die Seite sagt, und wartet auf **Nachschlagen**.
- **In einem Projekt speichern**: legt es in der [Leseliste](/apps/t/reading-list) ab, im **Projekt**, das du wählst (oder in keinem), mit seinem **Paper-PDF**, wenn der Schalter an ist.
  - Das PDF wird mit deiner Anmeldung gelesen, wenn es auf derselben Website wie die Seite liegt (so funktioniert auch ein Paper, das deine Bibliothek dir zugänglich macht), sonst aus einer offenen Kopie, bis zu 50 MB.
  - **Agenten dieses Projekts lesen lassen** legt das PDF auch in das Wissen des Projekts.
  - Wenn du ein Paper zweimal speicherst, bleibt ein Datensatz erhalten, und er wird vervollständigt.
- **Kostenlose Kopie**: wo eine offene Kopie liegt, wenn eine bekannt ist (**Öffnen** oder **PDF speichern**).
- **Zitiert von**: wie viele Werke es zitieren, laut OpenAlex; drücke darauf für zehn davon, **Am häufigsten zitiert** oder **Neueste**, jeweils mit **Öffnen** und **Speichern**. OpenAlex begrenzt, wie viel pro Tag abgefragt werden kann; ist das Limit erreicht, sagt das Feld es.
- **Diese hast du**: Paper in deiner Leseliste mit Titeln, die diesem ähnlich sind, mit ihrem Projekt und Status. Das wird auf deinem Computer ermittelt. Wenn du genau dieses Paper hast, steht oben im Feld, wo.
- **Zitat kopieren**: **BibTeX** oder **APA**.
- **Zu diesem Paper fragen**: öffnet [Neben der Seite fragen](/guide/web#ask-beside-the-page) mit dem Paper als angehängter Datei: sein Datensatz und der Text einer offenen Kopie, sonst das, was auf der Seite steht. Nichts startet, bevor du deine Frage sendest.
- **Nie auf dieser Seite**: kein **Paper**-Chip mehr auf dieser Website. Das Kontextmenü des Chips hat es auch. Um es rückgängig zu machen, nimm die Website unter **Seiten ohne Paper-Chip** in den [Browser-Einstellungen](/guide/web#browser-settings) heraus.

**Was gesendet wird.** Nichts, bis du den Chip (oder **Nachschlagen**) drückst. Eine Suche sendet nur die arXiv-ID oder DOI des Papers, sonst seinen Titel, an die öffentlichen Dienste, die Paper-Datensätze führen (arXiv, doi.org, Crossref, OpenAlex). Die Adresse der Seite, ihr Text und deine Anmeldungen werden nicht an sie gesendet. Private Tabs haben keinen **Paper**-Chip, und Agenten werden an den Routen des Paper-Modus abgewiesen.

### Aussagen prüfen

Klicke mit der rechten Maustaste auf einen Artikel und wähle **Aussagen prüfen**, oder drücke **Aussagen prüfen** am unteren Rand des Bereichs **Aa** in der Leseansicht. Die Prüfung startet nie von selbst. Sie gibt es nur für deinen eigenen Browser in der Desktop-App, nie in einem [privaten Tab](/guide/web#private-tabs).

1. Beim ersten Mal sagt dir eine Karte, was passieren wird: welches Modell den Text des Artikels bekommt, welcher [Suchanbieter](/settings?s=search&find=Providers) zu bis zu acht Aussagen befragt wird, ohne die eigene Website der Seite, und wie viele Aufrufe und Suchen das ungefähr sind.
2. Drücke auf der Karte **Aussagen prüfen**, um fortzufahren.
3. Neben der Seite öffnet sich eine Spalte mit einer Zeile für den aktuellen Schritt (**Wird gelesen…**, **Aussagen werden ausgewählt …**, **Suche 3 von 8**, **Abwägen 2 von 5**) und **Stoppen**.

Jede Aussage ist eine Karte:

- die Aussage in einem eigenen Satz (wer, was, wann) und **Im Artikel**, die eigenen Worte des Artikels dazu;
- die Belege: ein Zitat von jeder anderen Website, die dasselbe oder etwas anderes sagt, mit der Website, ihrem Datum und einem Link, den die Suche geliefert hat;
- zuletzt eine Zeile: **Bestätigt**, **Umstritten** oder **Nicht genug Belege**, mit Begründung, und **In der Seite anzeigen**. Unter **Umstritten** wird die eigene Zeile des Modells dazu, wie sich die Quellen unterscheiden, als Notiz gezeigt.

Die Aussagen werden in der Seite unterstrichen, auch in der Leseansicht: durchgezogen bei **Bestätigt**, wellenförmig bei **Umstritten**, gepunktet bei **Nicht genug Belege**, damit nicht allein die Farbe ein Zeichen ist. Klicke mit der rechten Maustaste auf eine davon für **Diese Prüfung anzeigen**. **Erneut prüfen** oben startet die Prüfung neu; **Stoppen** beendet eine Prüfung, und die Unterstreichungen verschwinden.

**Die Zeile wird vom Code festgelegt, nie vom Modell.**

- Ein Zitat zählt nur, wenn es wortwörtlich in dem Ergebnis gefunden wird, aus dem es stammt.
- **Bestätigt** setzt Zitate voraus, die von mindestens zwei verschiedenen Websites dasselbe sagen; zwei Ergebnisse von einer Website oder zwei Websites, die den Bericht einer Nachrichtenagentur wiederholen, zählen als eines.
- **Umstritten** setzt ein Zitat voraus, das etwas anderes sagt, und mindestens zwei brauchbare Ergebnisse; wenn Quellen beides sagen, werden beide gezeigt.
- Alles andere ist **Nicht genug Belege**, und das ist das übliche Ergebnis.
- Ergebnisse, die den Artikel wiederholen, und die eigene Website der Seite werden weggelassen.
- Am Ende der Spalte steht: Das ist eine Suche in anderen Seiten, kein Urteil. Es gibt keine Punktzahl und keine Bewertung irgendeiner Website.

**Vertiefen** bei einer Aussage übergibt sie an die App **Bericht der tiefgehenden Recherche** (sie sagt „Mehrere Minuten, viele Modellaufrufe; sendet die Aussage, den Titel der Seite und die Website“); **Bericht öffnen** erscheint, wenn sie fertig ist.

**Was gesendet wird, und nur, wenn du drückst:**

- Der Text des Artikels (bis zu 12.000 Zeichen) geht im ersten Aufruf an das [Hilfsmodell](/settings?s=models&find=Helper%20model).
- Danach gehen nur jede Aussage und das, was dazu gefunden wurde, weiter, und nur die Worte der Aussage (höchstens zwei Suchanfragen) gehen an deinen Suchanbieter: Bei Naget Search sind das etwa 4 Credits pro Suche und etwa 10 Modellaufrufe und 8 bis 16 Suchen für eine Seite.
- Wenn das Kontingent des Anbieters aufgebraucht ist, stoppt die Prüfung, und die Spalte nennt die Aussagen, die ungeprüft geblieben sind.
- Ein Modell auf diesem Computer hält die Modellseite lokal; die Suchen gehen trotzdem an deinen Anbieter.

Eine Prüfung wird 30 Tage lang für die Seite auf diesem Computer aufbewahrt (die letzten 20 Seiten). Wenn du also bei denselben Worten erneut drückst, wird sie angezeigt, ohne dass du zweimal zahlst. [Das Löschen deines Verlaufs](/guide/web#history) entfernt sie. Agenten wird das alles verweigert.

### Dunkle Seiten

**Menü** (⋯) → **Dunkle Seiten** (mit Häkchen, solange es an ist) oder **Dunkle Seiten** in den [Browsereinstellungen](/guide/web#browser-settings) zeigt Webseiten dunkel an. Eine Website mit eigenem dunklem Aussehen verwendet es, so wie bei einem Computer, der auf Dunkel eingestellt ist; eine Seite ohne ein solches wird vom automatischen Dunkelmodus des Browsers abgedunkelt, sodass ihre hellen Hintergründe dunkel und ihr Text hell werden.

Es ist zunächst aus, gilt für alle Tabs gleichzeitig und lässt die Browser der Agenten unberührt.

Manche Seiten sehen abgedunkelt seltsam aus (Bilder, Diagramme, Farben, die etwas bedeutet haben). Um eine Website unverändert zu zeigen, klicke auf ihr Schloss und schalte **Dunkle Seiten auf dieser Website** aus (der Schalter ist da, solange „Dunkle Seiten“ an ist). Solche Websites stehen in den Einstellungen des Browsers unter **Websites, die unverändert gezeigt werden**, wo das × neben einer Website sie wieder dunkel zeigt.

### Später lesen

Lege eine Seite für später beiseite, wenn du Zeit hast. Nur Webseiten (http und https) können beiseitegelegt werden. So fügst du eine hinzu:

- Öffne **Menü** (⋯) → **Später lesen** und drücke oben im Bereich auf **Diese Seite hinzufügen**.
- Klicke mit der rechten Maustaste auf die Seite und wähle **Diese Seite später lesen**, oder auf einen Link und wähle **Link später lesen**.

Ein Hinweis sagt „Zu „Später lesen“ hinzugefügt“; eine Seite, die schon auf der Liste steht, wartet wieder, ganz oben. Solange die Seite, auf der du bist, auf der Liste wartet, steht auf der Schaltfläche des Bereichs **Auf deiner Liste**.

Die Liste erscheint an zwei Stellen: in der Tab-Spalte als **Später lesen** (siehe [Die Tab-Spalte](/guide/web#the-tab-column)) und in einem eigenen Bereich in der Spalte neben der Seite: **Menü** (⋯) → **Später lesen** (das Menü sagt, wie viele Seiten warten), oder gehe zu [Später lesen](/browser?panel=later).

- Unter ihrem Titel hat der Bereich ein Feld, **Liste „Später lesen“ durchsuchen**, das die Liste auf die Seiten eingrenzt, deren Titel oder Adresse deine Worte enthalten.
- Neueste zuerst: Jede Zeile hat das Symbol der Website, den Titel der Seite und darunter die Website und wann du sie hinzugefügt („Heute hinzugefügt“) oder als gelesen markiert hast.
- Klicke auf eine Zeile oder auf **Öffnen**, um die Seite in einem neuen Tab zu öffnen.
- **Als gelesen markieren** nimmt sie von der Liste; **Gelesene anzeigen** (erscheint, sobald du eine gelesen hast) bringt die gelesenen Seiten zurück, wo **Als ungelesen markieren** eine wieder auf Warten setzt, und **Gelesene ausblenden** räumt sie wieder weg.
- **Entfernen** vergisst sie.
- Wenn nichts beiseitegelegt ist, sagt der Bereich „Nichts zum späteren Lesen beiseitegelegt“.

Wie deine Lesezeichen gehört die Liste nur dir: Agenten sehen sie nie, und ihnen werden die Routen verweigert, die sie liefern.

### Verlauf

Drücke **Ctrl+H**, oder **Menü** (⋯) → **Verlauf**, oder gehe zu [Verlauf](/browser?panel=history). Der Bereich listet die Seiten auf, die du in deinem eigenen Browser besucht hast, neueste zuerst, nach Tagen („Heute“, „Gestern“, dann das Datum), jeweils mit Uhrzeit, Website-Symbol, Titel und Adresse.

- Das Suchfeld **Verlauf durchsuchen** findet Seiten anhand der Wörter in ihren Titeln und Adressen.
- Klicke auf eine Seite, um sie im geöffneten Tab zu öffnen, oder Ctrl+Klick (⌘+Klick auf dem Mac) für einen neuen Tab. **×** neben einer Seite nimmt sie aus dem Verlauf. **Ältere anzeigen** lädt mehr.
- Eine Seite, deren Worte gespeichert werden (siehe [Merken, was Seiten sagen](/guide/web#remember-what-pages-say)), hat neben ihrem **×** ein **⋯**: **Text dieser Seite vergessen** löscht, was von ihrem Inhalt gespeichert wurde, und speichert ihn nie wieder; die Zeile bleibt in deinem Verlauf.
- **Zuletzt geschlossen** (wenn du nicht suchst) listet Tabs auf, die du kürzlich geschlossen hast: Klicke auf einen, um ihn wieder zu öffnen. **Ctrl+Shift+T** öffnet den neuesten.
- **Browserdaten löschen …** öffnet die Einstellungen an dieser Stelle.

Dein Verlauf bleibt auf diesem Computer, in der eigenen Datenbank der App, und nur dein eigenes Surfen fügt etwas hinzu.

- Er enthält Webseiten und Dateien, die Seite, auf der jeder Tab landet, und ihren Titel, sobald er feststeht.
- Seiten in [privaten Tabs](/guide/web#private-tabs) werden nie hinzugefügt, und ein privater Tab, den du schließt, steht nicht unter **Zuletzt geschlossen**.
- Die letzten 20.000 Seiten werden behalten; die ältesten gehen zuerst.
- Agenten sehen ihn nie.
- Er ist die Grundlage für die [Vorschläge](/guide/web#suggestions) der Adressleiste.

Um den Verlauf deiner anderen Browser zu übernehmen, nutze **Importieren** am unteren Rand des Bereichs (es erscheint, wenn du nicht suchst), so wie im Bereich „Lesezeichen“.

1. Der Bereich listet die Browser auf diesem Computer auf, die einen Verlauf haben, dieselben wie bei den [Lesezeichen](/guide/web#bring-in-bookmarks), eine Zeile für jedes Profil, wenn ein Browser mehrere hat, jeweils mit der Anzahl der Seiten, die übernommen würden („8.931 Seiten“).
2. Drücke **Importieren**, und die letzten 20.000 Seiten werden übernommen: Jede behält ihren Titel, wann du sie zuletzt besucht hast, wie oft und wie oft du ihre Adresse eingetippt hast, sodass die [Vorschläge](/guide/web#suggestions) der Adressleiste sie so einstufen wie dieser Browser.
3. Ein Hinweis sagt „8.931 Seiten übernommen“, wenn es fertig ist (oder „Dein Verlauf enthält schon alles“), und der Bereich sagt „Auf diesem Computer wurde kein anderer Browser mit Verlauf gefunden.“, wenn es nichts zu übernehmen gibt.

Seiten, die du schon hast, behalten den späteren Besuch und die größeren Zähler, sodass ein erneuter Import nichts doppelt hinzufügt. Dein Verlauf behält weiterhin nur die letzten 20.000 Seiten, die ältesten gehen zuerst, und alles bleibt auf diesem Computer: Agenten sehen es nie.

Manche Browser brauchen vorher einen Schritt:

- Ein Browser, der seinen Verlauf sperrt, solange er geöffnet ist, sagt „Schließe Google Chrome und versuche es dann erneut: Er sperrt seinen Verlauf, solange er geöffnet ist“; schließe ihn und drücke erneut **Importieren**. Firefox kann geöffnet bleiben.
- Safari bewahrt seinen Verlauf dort auf, wo macOS ihn schützt, ebenso wie seine Lesezeichen. Solange du es nicht erlaubst, steht in seiner Zeile „Hydor darf den Verlauf von Safari nicht lesen: Erlaube es in Systemeinstellungen → Datenschutz & Sicherheit → Voller Festplattenzugriff“.
  - Seine Zeile zeigt **Systemeinstellungen öffnen** statt **Importieren**: Es öffnet Systemeinstellungen → Datenschutz & Sicherheit → Voller Festplattenzugriff, wo du Hydor einschaltest (füge es mit **+** hinzu, falls es nicht aufgeführt ist).
  - Wenn du zu Hydor zurückkehrst, prüft es erneut, und die Anzahl von Safari und **Importieren** erscheinen.
  - Wenn es Safari immer noch nicht lesen kann, ergänzt die Zeile „Erlaubt? macOS möchte Hydor eventuell zuerst neu geöffnet haben: Beende Hydor und öffne es erneut.“

Die Dateien, die dein Browser herunterlädt, werden ebenfalls in einer Liste aufbewahrt: der Name jeder Datei, wo sie gespeichert wurde und die Adresse, von der sie kam, die letzten 5.000.

- **Browserdaten löschen** mit angehaktem **Browserverlauf** löscht auch diese Liste, die [bei deinen Besuchen erfassten Preise](/guide/web#price-history-and-alerts), die [Produktprüfungen](/guide/web#check-a-product) und die [Aussagenprüfungen](/guide/web#check-claims), für denselben Zeitraum (die Dateien bleiben dort, wo sie gespeichert wurden). Eine Seite, ein Lesezeichen oder ein Download, der verschwindet, nimmt seinen Platz in der Bedeutungssuche mit.
- Das Suchfeld (Ctrl+K) findet deinen Verlauf, Lesezeichen, Downloads, die [KI-Chats](/guide/web#ai-chat-sites), die du behältst, und, wenn [Merken, was Seiten sagen](/guide/web#remember-what-pages-say) an ist, die **Gelesene Seiten**, anhand ihrer Worte und ihres Themas, unter **Browser** in **Suchen in** (siehe [Alles mit Ctrl+K durchsuchen](/guide/start#search-everything-with-ctrlk)).
- Agenten sehen deinen Verlauf, deine Lesezeichen und Downloads nie; die KI-Chats, die du behältst, können sie durchsuchen.

### Höhepunkte

Markiere Wörter auf einer Seite, und sie bleiben markiert. Wähle einige Wörter aus, klicke mit der rechten Maustaste und wähle **Hervorheben**: Sie werden sofort in einem sanften Gelb markiert, das auch auf dunklen Seiten gut lesbar ist, und gespeichert. Jedes Mal, wenn du diese Seite wieder öffnest, werden die Wörter gefunden und markiert, und einen Moment später noch einmal bei einer Seite, die ihren Inhalt erst nach dem Laden aufbaut.

Klicke mit der rechten Maustaste in eine Hervorhebung und wähle **Hervorhebung entfernen**, um sie zu entfernen. Die eigenen Wörter der Seite werden nicht verändert, nur umhüllt, sodass das Kopieren von Text aus einer Seite dieselben Wörter ergibt.

- Eine Seite ist dieselbe Seite, was auch immer auf ihre Adresse folgt: Ein `#fragment` oder Tracking-Parameter (`utm_…`, `fbclid` und dergleichen) spielen keine Rolle, und `http`, `https` und `www.` zählen als eins.
- Jede Hervorhebung behält ihre Wörter, ein wenig Text davor und danach (um die richtige Stelle zu finden, wenn dieselben Wörter zweimal vorkommen), den Titel der Seite, wann du sie erstellt hast und, falls du eine hinzufügst, eine Notiz.
- Eine Seite mit Hervorhebungen zeigt eine kleine gelbe Markierung auf **Menü** (⋯), und **Menü** (⋯) → **Höhepunkte** sagt, wie viele es sind. Es öffnet die Spalte neben der Seite mit den Hervorhebungen dieser Seite, oder gehe zu [Höhepunkte](/browser?panel=highlights). Jede hat:
  - **Auf der Seite zeigen**, was zu ihr scrollt;
  - **Kopieren**, was ihre Wörter kopiert;
  - **Notiz hinzufügen** (oder **Notiz bearbeiten**), was eine Notiz schreibt, die erscheint, wenn du auf der Seite auf die Hervorhebung zeigst;
  - **Löschen**, was sie entfernt.
- **Einen Agenten dazu fragen** startet eine Sitzung mit der Adresse der Seite und ihren Hervorhebungen als Zitat, mit deinen Notizen.
- Wörter, die nicht mehr gefunden werden können (die Seite hat sich geändert), bleiben in der Liste und werden nur nicht markiert.
- Eine Hervorhebung fasst bis zu 5.000 Zeichen und eine Seite bis zu 500 Hervorhebungen.
- Wörter in einem Textfeld und die verborgenen Teile einer Seite werden nicht markiert. Ebenso wenig Wörter in einem Frame innerhalb der Seite (eine andere darin gezeigte Seite): Dort hat das Menü kein **Hervorheben**. Wörter innerhalb der eigenen Komponenten einer Seite werden wie alle anderen markiert.

Deine Hervorhebungen bleiben auf diesem Computer, in der eigenen Datenbank der App, und Agenten sehen sie nie: Die Routen dafür verweigern Agenten. Sie erreichen einen Agenten nur, wenn du **Einen Agenten dazu fragen** drückst, und dann gehen nur die Adresse dieser Seite und ihre Hervorhebungen mit.

### Bescheid geben, wenn …

Beobachte eine Seite oder einen Teil davon und erfahre auf deinem Handy und deinem Computer, wenn sie sich so ändert, wie du es sagst: ein Preis unter einem Betrag, ein Ticket wieder im Verkauf, Termine, die frei werden, oder eine veröffentlichte Note. Klicke in deinem Browser mit der rechten Maustaste auf eine Seite und wähle **Diese Seite beobachten …**, oder klicke mit der rechten Maustaste auf einige Wörter oder ein Bild (oder markiere zuerst Wörter) und wähle **Diesen Teil beobachten …**.

Das Formular öffnet sich in der Spalte neben der Seite, mit einem Rahmen um den gewählten Teil:

- **Beobachteter Bereich** zeigt als Text, was beobachtet wird; mit **Weiter fassen** und **Enger fassen** machst du ihn größer oder kleiner.
- **Bescheid geben, wenn** nimmt auf, was du in deinen eigenen Worten schreibst: „Preis unter 300 €“, „wieder auf Lager“, „enthält nicht mehr „ausverkauft““ oder „Termine im Januar frei“. Die Zeile darunter zeigt, wie es verstanden wird. Bleibt das Feld leer, erfährst du von jeder Änderung.
  - Preise, Lagerbestand und Wörter, die erscheinen oder verschwinden, werden ohne Modell geprüft.
  - Bei allem anderen liest das [Hilfsmodell](/settings?s=models&find=Helper%20model) der App den alten und den neuen Text des Teils, wenn er sich ändert, und entscheidet (höchstens 6-mal am Tag für eine Beobachtung, insgesamt 30-mal am Tag; danach erfährst du von der Änderung ohne Einschätzung).
- **Wie oft** geprüft wird, reicht von **Alle 15 Minuten** bis **Einmal am Tag**, und **Bis** legt fest, wann es aufhört: **Nur einmal Bescheid geben**, **Weiter beobachten** oder **Ein Datum**.
- Das Feld am Ende zeigt nach einer Probeprüfung, wo geprüft wird. Wenn beides funktioniert, kannst du wählen.
  - Eine Seite, die **auf dem Hydor-Server geprüft** wird, wird auch geprüft, wenn das Fenster der App geschlossen ist.
  - Eine Seite, die der Server anders liest, weil sie von Skripten aufgebaut wird oder deine Anmeldung braucht, wird **nur geprüft, solange diese App geöffnet ist**: Sie wird in der Desktop-App mit deinen eigenen Anmeldungen geladen und wartet, solange die App geschlossen ist.

Drücke auf **Beobachtung starten**. Die erste Prüfung ist der Ausgangspunkt: Du erfährst nur von dem, was sich danach ändert (ein Preis, der schon unter deinem Betrag liegt, meldet sich beim nächsten Mal, wenn er ihn erreicht).

Eine Meldung kommt, wenn die Bedingung erfüllt wird, mit einem Satz dazu, was sich geändert hat („Preis ist von 329 € auf 289 € gefallen“): als Benachrichtigung auf den Geräten, für die du Benachrichtigungen eingeschaltet hast, auf diesem Computer und in deinem [Posteingang](/inbox), wo du sie mit **Schließen** weglegst. Ein Preis muss um 1 % über deinen Betrag zurückgehen, bevor er dir erneut Bescheid geben kann.

**Menü** (⋯) → **Beobachtungen** (mit der Anzahl der aktiven) listet sie auf, oder gehe zu [Beobachtungen](/browser?panel=watches).

- Jede zeigt, was sie jetzt liest, ihre Bedingung, wann sie geprüft wurde und ihren Zustand: **Wird beobachtet**, **Wartet auf die App**, **Pausiert** oder **Fertig**. Klicke auf eine, um ihr Protokoll der Prüfungen zu sehen.
- Ihr **⋯** bietet **Jetzt prüfen** (höchstens einmal pro Minute), **Bearbeiten**, **Pausieren** oder **Fortsetzen** (**Erneut beobachten**, wenn sie fertig ist), **Seite öffnen** und **Löschen**, womit auch ihr Protokoll gelöscht wird.
- Auf deinem Handy öffnet eine Meldung die Liste deiner Beobachtungen, in der du sie ebenfalls pausieren, bearbeiten und löschen kannst.

So verhalten sich die Prüfungen:

- Prüfungen sind höfliche Besuche: nie öfter als alle 15 Minuten, eine nach der anderen pro Website, mit Warten, wenn eine Website darum bittet, und mit längeren Pausen nach Fehlern.
- Uhren, Zähler und Werbung, die sich bei jedem Laden ändern, werden erkannt und ausgelassen (die zweite Prüfung eine Minute nach der ersten hilft dabei). Eine Beobachtung, die sich jedes Mal ändert und nichts Beständiges hat, sagt das und bietet **Eingrenzen** an.
- Eine Beobachtung pausiert sich selbst, wenn fünf Prüfungen hintereinander fehlschlagen oder wenn ihr Teil dreimal hintereinander nicht gefunden wird. Eine Website, die prüft, ob ein Mensch da ist, wird nicht umgangen: Prüfe diese Beobachtung in der App, mit deinen eigenen Anmeldungen.
- Es können 100 Beobachtungen aktiv sein, davon 20 auf einer Website. Private Tabs können nicht beobachtet werden.

Beobachtungen gehören dir allein: Sie gehören nicht zu den [Geplanten Aufgaben](/guide/tasks), und Agenten sehen sie oder ihre Routen nie.

### Preisverlauf und Benachrichtigungen

Auf einer Seite, die Suchmaschinen Informationen zu ihrem Produkt liefert, wie es viele Shop-Seiten tun, werden Preis und Lagerbestand bei deinem Besuch gespeichert (nie in einem [privaten Tab](/guide/web#private-tabs)). Sobald es etwas zu sagen gibt, erscheint am Ende der Adressleiste ein kleiner Chip:

- der Preis mit seiner Entwicklung („289 €“, ein Pfeil und „40 €“);
- **Wird beobachtet** mit dem, worum du gebeten hast;
- oder, wenn eine [Produktprüfung](/guide/web#check-a-product) der letzten Woche denselben Artikel bei einem anderen Shop günstiger gefunden hat, dieser Preis („260 € anderswo“).

Er ist einer der Chips der Seite: Höchstens zwei werden angezeigt, weitere stehen im Feld des Schlosssymbols, und in einem schmalen Fenster steht der Preis dort. Drücke darauf für:

- die erfassten Preise als Linie (zeige auf einen Punkt für Datum und Shop), mit dem **Niedrigster Preis** und dem **Höchster Preis**. Dasselbe Produkt bei zwei Shops teilt sich einen Verlauf. Unten steht, was es ist, etwa „Von dir erfasst: 14 Besuche seit 2. Okt.“: dein eigener Verlauf, nicht jeder Preis, den das Produkt je hatte.
- **Bescheid geben, wenn der Preis unter**, wobei 5 % unter dem heutigen Preis eingetragen sind, dann **Beobachtung starten**.
- **Bescheid geben, wenn es wieder auf Lager ist**, solange es nicht auf Lager ist.
- **Dieses Produkt prüfen**, was es mit anderen Shops vergleicht und sammelt, was andere sagen (siehe [Ein Produkt prüfen](/guide/web#check-a-product)).
- **Dieses Produkt vergessen**, was löscht, was zu ihm und seiner Prüfung gespeichert wurde (seine Beobachtungen bleiben in der Liste).

Diese Benachrichtigungen sind Beobachtungen, wie die unter [Bescheid geben, wenn …](/guide/web#tell-me-when): jede Stunde geprüft, mit einmaligem Bescheid, geändert oder gelöscht unter **Beobachtungen**. Ihre Prüfungen ergänzen den Verlauf, sodass ein beobachtetes Produkt ohne Besuche einen aufbaut.

Auf einer Produktseite ohne Chip bietet **Diese Seite beobachten …** **Der Preis**, **Der Lagerbestand** oder **Der Text der Seite** an (und **Welcher Preis?**, wenn die Seite mehrere hat, etwa bei Größen). Wenn du auf einen Preis zeigst, der zu den Daten des Shops passt, werden diese Daten beobachtet; wenn er abweicht, sagt das Formular es und beobachtet, was du siehst.

Manche Shops veröffentlichen keine Produktdaten (ihre Seiten haben keinen Chip): **Diesen Teil beobachten …** funktioniert dort. Die erfassten Preise bleiben auf diesem Computer; [das Löschen deines Verlaufs](/guide/web#history) löscht auch die deiner Besuche.

### Ein Produkt prüfen

Klicke auf der Seite eines Produkts mit der rechten Maustaste und wähle **Dieses Produkt prüfen**, oder drücke auf den Preis-Chip und dort auf **Dieses Produkt prüfen**. Neben der Seite öffnet sich eine Spalte und füllt vier Teile, sobald sie eintreffen, wobei jeder sagt, was er gerade tut. Es gilt für deinen eigenen Browser in der Desktop-App, nie für einen [privaten Tab](/guide/web#private-tabs).

- **Derselbe Artikel anderswo**: andere Shops, jeweils mit Preis, ob sie den Artikel haben, und einem schlichten Link, oder **Preis nicht gelesen**, wenn ein Shop keine Daten liefert.
  - Ein Shop, der den Barcode der Seite (GTIN) oder ihre Teilenummer und Marke veröffentlicht, verkauft denselben Artikel; einer, der nur zu Marke und Modellwörtern passt, ist mit **Wahrscheinlich derselbe Artikel** markiert.
  - Ähnliche Artikel werden ausgelassen: eine andere Modellnummer, eine andere Größe, ein Pro oder ein Max, ein Gehäuse oder Ersatzteil. Ebenso der eigene Shop der Seite (auch unter der Adresse eines anderen Landes) und eine Website, die wie der Hersteller heißt, aber einen Buchstaben abweicht.
  - Es wird keine Währung umgerechnet, und der Versand wird nicht mitgezählt.
- **Was Besitzer sagen**: einige Punkte aus Diskussionen und unabhängigen Tests, jeweils mit einer kurzen Zeile, die aus der Quelle zitiert ist, und einem Link dorthin. Ein Punkt, dessen Zitat in seiner Quelle nicht gefunden wird, wird nicht angezeigt.
- **Bekannte Mängel und Rückrufe**: Rückrufe aus der Liste der US Consumer Product Safety Commission, deren Marke und Modellwörter die des Produkts sind, und durch die Suche gefundene Mängel, jeweils mit ihrem Zitat (**aus dem Auszug der Suche zitiert** kennzeichnet ein Zitat, das nur aus dem Suchergebnis stammt).
  - Rückrufe in anderen Regionen werden nur per Suche gesucht. Wenn keiner gefunden wird, heißt das nicht, dass es keinen gibt.
- **Wirken die Bewertungen echt?**: Zahlen, kein Urteil. Jede sagt, was sie bedeuten kann und was nicht, oder **Nicht genug für eine Aussage**. Sie zeigt:
  - die Sterne der Seite neben denen anderer Shops und Tester;
  - wie sich die Sterne verteilen und ob viele Bewertungen innerhalb weniger Tage kamen (wenn die Daten der Seite mindestens 30 auflisten);
  - wie viele der Bewertungen auf der Seite sagen, dass sie kostenlos, belohnt oder nicht verifiziert waren (wenn mindestens 20 angezeigt werden).

Es gibt keine Punktzahl und keine Note, und kein Verkäufer wird als Fälschung bezeichnet. Am Ende: Die Links sind die eigenen Adressen der Shops ohne Tracking, Hydor fügt nichts hinzu und verdient nichts daran; dann, wie viele Punkte ausgelassen wurden und was die Prüfung genutzt hat.

**Was gesendet wird, und nur, wenn du drückst:**

- Name, Marke, Barcode und Teilenummer des Produkts gehen an deinen [Suchanbieter](/settings?s=search&find=Providers) (4 oder 5 Suchen; mit Naget Search etwa 3 Credits pro Suche, also etwa 15 pro Prüfung), und einige Suchen nennen dein Land, aus [Über dich](/settings?s=apps&find=About%20you).
- Der Hydor-Server ruft bis zu 14 Shop- und Bewertungsseiten ab und sendet deren Textstellen an das [Hilfsmodell](/settings?s=models&find=Helper%20model) (meist eine Frage, höchstens zwei).
- Der Name der Marke geht an die US-Rückrufliste.
- Die Adresse der Seite, dein Konto und dein Verlauf werden nicht gesendet.

Eine Prüfung dauert von einer Viertelminute bis zu ein paar Minuten, die meiste Zeit davon schreibt das Modell. Ihr Ergebnis wird 7 Tage auf diesem Computer gespeichert: Erneutes Drücken zeigt es ohne neue Suchen, **Erneut prüfen** oben führt sie neu aus, und [das Löschen deines Verlaufs](/guide/web#history) oder **Dieses Produkt vergessen** entfernt es.

### Mich zu dieser Seite abfragen

Klicke auf einer Seite mit einem Artikel (oder einem YouTube-Video, siehe unten) mit der rechten Maustaste und wähle **Mich zu dieser Seite abfragen**, oder öffne **Aa** in der [Leseansicht](/guide/web#reader-view) und drücke unten auf **Mich abfragen**. Neben der Seite öffnet sich eine Spalte. Sie gilt für deinen eigenen Browser in der Desktop-App, nie für einen [privaten Tab](/guide/web#private-tabs).

Die erste Zeile sagt, wohin die Wörter gehen: **Der Text des Artikels ging an** das [Hilfsmodell](/settings?s=models&find=Helper%20model), etwa Claude Haiku.

- Bis zu 12.000 Zeichen werden in einem Aufruf gelesen, ein längerer Artikel in bis zu drei (insgesamt 36.000 Zeichen; die Spalte sagt, wenn das Ende einer langen Seite ausgelassen wurde).
- Das Modell erstellt bis zu 10 **Karten** (eine Frage und ihre Antwort oder einen Satz mit Lücke) und **5 Fragen** mit vier Auswahlmöglichkeiten, jeweils mit der Textstelle, aus der sie stammen.
- Ein Eintrag, dessen zitierte Wörter nicht in dieser Textstelle stehen, wird verworfen, und die Spalte sagt, wie viele („1 ausgelassen: Das Zitat steht nicht auf der Seite“), sodass nichts in der Liste etwas ist, was die Seite nicht gesagt hat.

Was du damit tun kannst:

- **Die Karten**: Jede ist angehakt. Entferne den Haken bei einer, die du nicht willst, **Bearbeiten** ihre Frage oder Antwort, öffne **Von der Seite**, um die Textstelle mit ihrem Zitat in Fettdruck zu lesen, oder drücke **In der Seite anzeigen**, was die Textstelle einige Sekunden lang auf der Seite markiert (nichts wird gespeichert).
- **Zum Deck hinzufügen**: Wähle ein Deck oder **Neues Deck**, benannt nach der Seite und, wenn du eines wählst, in einem **Projekt**.
  - Das Deck, das du zuletzt für eine Website genutzt hast, ist beim nächsten Mal vorgewählt. Eine Karte, deren Frage ein Deck schon hat, wird nicht doppelt hinzugefügt.
  - Nach deinem ersten Deck bietet eine Zeile unter den Karten **Erinnere mich daran** an, was die Erinnerung unten einschaltet. Dann geht **Lernen öffnen** zu [Lernen](/guide/web#study).
- **Quiz starten**: die fünf Fragen, eine nach der anderen, mit **Überprüfen** und der Begründung nach jeder. Bei einer Frage, die du verfehlt hast, gibt es **Als Karte hinzufügen**, was sie als Karte ins Deck legt.
- **Neu erstellen** fragt das Modell noch einmal und verwirft, was die Spalte zeigte.

**Ein YouTube-Video.** Auf einer YouTube-Wiedergabeseite liest derselbe Rechtsklick-Eintrag statt eines Artikels die Untertitel des Videos, und die erste Zeile sagt **Die Untertitel des Videos gingen an** das Modell.

- Um sie zu lesen, drückt er die eigene Schaltfläche **Transkript anzeigen** der Seite, wartet bis zu drei Sekunden, liest die Zeilen und schließt das Fenster wieder; nichts anderes auf der Seite wird gedrückt.
- Die Untertitel werden in Fenster von etwa 45 Sekunden geschnitten, und jede Karte und Frage zeigt den Zeitpunkt, an dem ihr Fenster beginnt, neben **Von der Seite** (1:23).
- Für ein Video gibt es kein **In der Seite anzeigen**, und in [Lernen](/guide/web#study) öffnet **Seite öffnen** das Video an dieser Sekunde.
- Ein Video ohne Transkript sagt „Dieses Video hat keine Untertitel zum Lesen“.

**Karten aus Markierungen erstellen.** In der Spalte [Markierungen](/guide/web#highlights) erstellt **Karten erstellen** Karten aus den Markierungen dieser Seite, aus den Wörtern, die du markiert hast, und den Notizen, die du geschrieben hast (bis zu 40 Markierungen und 12.000 Zeichen, in einem Aufruf); in der Liste aller deiner Markierungen hat auch die Gruppe jeder Seite diese Schaltfläche. Unter der Schaltfläche sagt eine Zeile, wessen Wörter an welches Modell gehen, bevor du drückst. Die Textstelle der Karte ist die Markierung selbst.

**Was gesendet wird, und nur, wenn du drückst.** Der Text des Artikels (oder die Wörter und Notizen der gewählten Markierungen) geht an das Hilfsmodell, und sonst nichts: nicht die Adresse der Seite, deine Anmeldungen oder dein Verlauf. Karten bleiben auf diesem Computer. **Einstellungen → Benachrichtigungen → Lernen** enthält die Erinnerung und wie viele neue Karten die Seite pro Tag zeigt. Agenten wird der Zugriff auf die Routen von „Mich abfragen“ und von Lernen verweigert.

### Lernen

[Lernen](/study) ist der Ort, an dem die Karten warten, die du behalten hast. Es hat keinen Platz in der Leiste: Du erreichst es über **Lernen öffnen** in der Quiz-Spalte, über das Suchfeld (Ctrl+K, „Lernen“ eingeben) oder über die Erinnerung. Auf dem Handy ist es dieselbe Seite, eine Karte pro Bildschirm.

- **Stapel**: Jeder zeigt seine Karten und wie viele davon zu wiederholen sind, mit **Prüfung**, einem Stift zum Umbenennen und einem Mülleimer, um ihn samt seinen Karten zu löschen. Tippe auf einen Stapel, um seine Karten zu sehen, eine Karte anhand ihrer Wörter zu finden, ihre Frage oder Antwort zu bearbeiten oder sie zu löschen. **N Karten wiederholen** ganz oben wiederholt alle Stapel.
- **Prüfung**: die Frage; **Antwort anzeigen** (**Leertaste** oder **Eingabetaste**); dann die Antwort, die Textstelle, aus der sie stammt, und **Seite öffnen**, was die Seite in deinem Browser öffnet, mit markierter Textstelle.
  - Danach sagst du, wie gut du die Karte kanntest: **Noch einmal**, **Schwer**, **Gut** oder **Einfach** (**1**, **2**, **3**, **4**).
  - Die Karte kommt wieder, kurz bevor du sie vergessen würdest: Eine neue Karte siehst du nach einer oder zehn Minuten wieder, danach nach Tagen, dann nach Wochen. Eine Karte, die du falsch hattest, kommt in derselben Sitzung noch einmal.
  - **Vorerst aufhören** hebt den Rest für später auf.
- **So wird geplant.** Der Plan folgt FSRS-6, dem Algorithmus hinter dem neueren Modus von Anki. Er ist in die App eingebaut und wird per Test an seiner Referenz gemessen; er zielt darauf, dass du 90 % von dem behältst, was fällig wird. Er wird auf deinem Computer berechnet, sodass ein Computer und ein Handy, die ihn nutzen, denselben Plan teilen.
- **Neue Karten pro Tag**: zunächst 10, die größte Zahl neuer Karten, die die Seite pro Tag zeigt (**Einstellungen → Benachrichtigungen → Lernen → Neue Karten pro Tag**). Fällige Karten werden immer angezeigt.

**Die Erinnerung.** Zunächst aus. Schalte [**Karten zum Wiederholen**](/settings?s=notifications&find=Cards%20to%20review) ein, dann sendet die App einmal am Tag eine Nachricht zu der Stunde, die du wählst, wenn mindestens 5 Karten fällig oder neu sind – und keine, wenn du an dem Tag schon wiederholt hast. Sie enthält eine Zahl, nie die Wörter einer Karte, geht an dein Handy und an die Benachrichtigungen der Desktop-App und öffnet Lernen.

Deine Stapel, Karten und Wiederholungen liegen in der eigenen Datenbank der App auf diesem Computer. Sie sind keine Memory-Notizen und keine Wissensdokumente, **Browserdaten löschen** löscht sie nicht, und Agenten werden an ihren Routen abgewiesen: Was du lernst, zeigt, was du liest.

### KI-Chat-Seiten

Auf [ChatGPT](https://chatgpt.com), [Claude](https://claude.ai) und [Gemini](https://gemini.google.com) kann dein eigener Browser deine Unterhaltungen auf diesem Computer behalten und das, was Hydor über dich weiß, in eine Nachricht einfügen. Beides ist aus, bis du es für die jeweilige Website einschaltest: im [Schloss](/guide/web#the-padlock) der Website oder in den [Browser-Einstellungen](/browser?panel=settings) → **KI-Seiten**. Nichts davon läuft in einem [privaten Tab](/guide/web#private-tabs), und es wird nie etwas für dich gesendet.

**Meine Unterhaltungen behalten.** Ist es eingeschaltet, werden die Unterhaltungen, die du auf dieser Website führst oder öffnest, als **KI-Unterhaltungen** behalten.

- Solange eine Unterhaltung die vordere Seite ist, werden ihre Worte alle 15 Sekunden gelesen, sobald eine Antwort fertig ist: deine und die Antworten, als Text (keine Dateien, Bilder oder Ausgaben von Code).
- Es werden nur Seiten gelesen, die du öffnest, nichts wird von der Website abgerufen, und kein Modell wird gefragt.
- Temporäre Chats (die temporären Chats von ChatGPT und Gemini, die Inkognito-Chats von Claude) werden nie behalten, ebenso wenig geteilte Links und andere Seiten.
- Eine lange Unterhaltung, die nur einen Teil von sich zeigt, wird beim Scrollen zusammengesetzt.

Was du mit den Unterhaltungen tun kannst:

- **Sie finden.** **Menü** (⋯) → **KI-Unterhaltungen** oder [KI-Unterhaltungen](/browser?panel=chats) (das Menü zeigt den Eintrag, sobald eine Website Unterhaltungen behält oder welche behalten sind) listet sie nach Tag auf, jeweils mit Website, Titel und erster Frage.
  - **Deine KI-Unterhaltungen durchsuchen** findet sie anhand ihrer Wörter und, wenn die [Bedeutungssuche](/guide/memory#search-by-meaning) eingeschaltet ist, anhand dessen, worum es geht. Das Suchfeld (Ctrl+K) findet sie ebenfalls, unter **KI-Unterhaltungen**.
- **Lesen und notieren.** Öffne eine Unterhaltung, um sie zu lesen.
  - **Das merken** (die Schaltfläche an einer Nachricht) macht eine Notiz daraus: die Wörter, die du in der Nachricht markiert hast, oder die ganze Nachricht, bis zu 500 Zeichen, die du vorher bearbeiten kannst. Wähle **Deine Notizen** oder ein Projekt und **Notiz speichern**.
  - Im Verlauf der Notiz steht „Aus einem Claude-Chat vom 3. Dezember“. Nichts wird von selbst notiert.
- **Öffnen oder vergessen.** **Auf der Website öffnen** öffnet die Unterhaltung erneut. **Diese Unterhaltung vergessen** löscht sie von diesem Computer und behält sie nie wieder, auch wenn du sie öffnest; die Unterhaltung auf der Website bleibt, wie sie ist.
- **Agenten können sie durchsuchen.** Deine Agenten können die Unterhaltungen, die du behältst, durchsuchen, wann immer es hilft, ohne zu fragen: Sie erhalten die passenden Wortwechsel, jeweils mit Website, Titel und Datum. Von deinem Surfen bekommen sie sonst nichts, und was nie behalten wurde (private Tabs, temporäre Chats, Websites mit ausgeschaltetem Schalter), ist dort nicht zu finden.
- **Wie lange sie bleiben.** Unterhaltungen werden zwei Jahre lang behalten, höchstens 5.000, die ältesten gehen zuerst.
  - [Browser-Einstellungen](/browser?panel=settings) → **Browserdaten löschen** → **KI-Unterhaltungen** löscht sie (die, die sich in dem gewählten Zeitraum geändert haben).
  - Wenn du einen Schalter ausschaltest, werden die Unterhaltungen dieser Website nicht mehr behalten; die bereits behaltenen bleiben, bis du sie vergisst oder löschst.
- **Frühere Unterhaltungen** stammen aus dem Export, den ChatGPT oder Claude dir per E-Mail schicken: Hake **Auch die Unterhaltungen selbst behalten** unter [Aus anderen Assistenten übernehmen](/guide/memory#bring-in-from-other-assistants) an.

**Hinzufügen, was Hydor weiß.** Ist es eingeschaltet, erscheint auf dieser Website in der Adressleiste ein Chip **Hinzufügen, was Hydor weiß**, und ein Rechtsklick im Nachrichtenfeld bietet es an. Beides öffnet eine Spalte neben der Seite:

1. Sie liest, was im Nachrichtenfeld steht, und zeigt dann Zeilen aus [deinem Profil](/guide/memory#your-profile) und Notizen, die zu deiner Eingabe passen, die ersten fünf sind angehakt. Notizen eines Projekts sind nur dabei, wenn du es unter **Notizen eines Projekts** wählst. Der Abgleich geschieht auf diesem Computer; kein Modell wird gefragt.
2. Darunter steht der Text, der eingefügt wird, den du ändern kannst, mit seiner Länge. Zunächst sind es höchstens 1.200 Zeichen (**Höchstzahl der Zeichen, die in eine Nachricht eingefügt werden** unter **KI-Seiten** legt 600 bis 4.000 fest). Keys, Passwörter und alles aus deinem Tresor werden entfernt.
3. **In das Feld einfügen** setzt ihn vor deine Worte, und **Kopieren** kopiert ihn stattdessen.
   - Auf der Seite wird nichts gedrückt oder angeklickt: Du liest ihn und sendest ihn selbst ab, und die Zeile unter dem Text sagt, an welche Website er dabei geht.
   - Wenn der Text nicht eingefügt werden kann, wird er für dich kopiert („Konnte nicht eingefügt werden: stattdessen kopiert“).

**Feld erneut lesen** (der Pfeil oben in der Spalte) liest das Feld erneut, nachdem du mehr getippt hast.

**Wenn sich eine Website ändert.** Was Hydor über die Seiten jeder Website weiß, wird aus dem öffentlichen Repository der App aktualisiert, ohne auf eine neue Version zu warten (die Anfrage enthält nichts von dir).

- Wenn die Seite einer Unterhaltung dreimal hintereinander keine Nachrichten liefert, hört **Meine Unterhaltungen behalten** dort auf, statt einen halben Chat zu behalten.
- Das Schloss und die Einstellungen zeigen dann „Hydor kann ChatGPT gerade nicht lesen; Hinzufügen, was Hydor weiß funktioniert weiterhin“, mit **Details kopieren**, um sie in eine Meldung einzufügen (ohne Adresse oder Worte von dir).
- Wenn du den Schalter aus- und wieder einschaltest, wird es erneut versucht.
- **Löschen** unter **Cookies und Websitedaten** im Schloss oder das Löschen von **Cookies und Websitedaten** schaltet die Schalter der Website aus.

### Merken, was Seiten sagen

Zunächst aus. Schalte es in den [Browser-Einstellungen](/browser?panel=settings) → **Seiten** → **Merken, was Seiten sagen** ein, und dein eigener Browser behält die Worte der Seiten, die du liest, auf diesem Computer, sodass du eine Seite anhand von etwas finden kannst, das sie gesagt hat, und nicht nur anhand ihres Titels: eine Zahl in einer Tabelle, den Namen einer Bibliothek, einen Satz, an den du dich halb erinnerst.

- **Was als gelesen zählt.**
  - Die vordere Seite in einem Tab, der nicht [privat](/guide/web#private-tabs) ist und angezeigt wird, zählt nach 30 Sekunden darauf als gelesen oder sobald du ein Viertel nach unten gescrollt hast.
  - In der [Leseansicht](/guide/web#reader-view) zählt sie sofort, ebenso eine Seite, die du markierst, speicherst (die Schaltfläche **Speichern**) oder auf [Später lesen](/guide/web#read-later) setzt.
  - Die Ergebnisseite einer Suchmaschine, die Startseite einer Website und alles, was keine Webseite ist, werden nie gelesen. Eine Seite mit sehr wenig Text oder fast nur Links behält nur ihren Titel und ihre Adresse.
- **Was behalten wird.**
  - Der Text der Seite, wie dein Browser ihn zeigt (der Artikel, wenn die Seite einen hat), bis zu 60.000 Zeichen, in Abschnitte von etwa tausend Zeichen zerteilt, in der eigenen Datenbank der App neben deinem Verlauf.
  - Eine Seite, die du erneut liest, rückt auf ihren neuen Tag; ihr Text wird nur ersetzt, wenn sich mehr als ein Zehntel davon geändert hat.
  - Es wird nichts von der Website abgerufen, kein Modell wird gefragt, und nichts verlässt diesen Computer.
  - Ist die [Bedeutungssuche](/guide/memory#search-by-meaning) eingeschaltet, bekommt jeder Abschnitt zusätzlich einen Vektor, der hier erzeugt und getrennt aufbewahrt wird; er gehört zur Seite.
- **Was nie behalten wird.**
  - Seiten in privaten Tabs, Seiten, die ein Passwort-, Karten- oder Einmalcode-Feld zeigen, Seiten, die nicht geladen wurden, lokale und Intranet-Adressen sowie die KI-Chat-Seiten (ihre Unterhaltungen werden getrennt behalten, unter [Meine Unterhaltungen behalten](/guide/web#ai-chat-sites)).
  - Die Websites auf einer Liste, die mit der App kommt: E-Mail, Banken und Zahlungen, Gesundheitsakten, Steuer- und Behördenkonten, Chat-Apps anderer Leute, Passwortmanager sowie Konto- und Anmeldeseiten. Eine Website auf dieser Liste wird nur behalten, wenn du ihren eigenen Schalter in ihrem Schloss einschaltest.
  - Deine eigene Liste heißt in den Einstellungen **Nie gemerkte Seiten**: Gib eine Website ein und drücke **Hinzufügen**; mit dem × nimmst du eine wieder heraus.
- **Wo es auftaucht.** Die [Vorschläge](/guide/web#suggestions) der Adressleiste zeigen eine Seite mit der Zeile, die gepasst hat, und das Suchfeld (Ctrl+K) listet **Gelesene Seiten** unter **Browser** in **Suchen in** auf; solange die Einstellung aus ist, sagt die Gruppe das, und **Öffnen** führt dich zur Einstellung.
- **Jede Website.** Solange die Einstellung eingeschaltet ist, hat das [Schloss](/guide/web#the-padlock) den Schalter **Hier merken, was Seiten sagen** für die Website, auf der du bist, mit einer Zeile, die es sagt, wenn die Liste die Website zurückhält.
  - Wenn du eine Website ausschaltest, werden ihre Seiten nicht mehr behalten, und die bereits behaltenen werden verborgen: Sie werden weder durchsucht noch angezeigt. Sie sind aber auch nicht gelöscht; das erledigt **Gesamten Seitentext vergessen**.
- **Vergessen.**
  - **Den Text dieser Seite vergessen** im **⋯**-Menü einer Zeile im [Verlauf](/guide/web#history) löscht die Worte, Abschnitte, Sucheinträge und Vektoren dieser Seite, und die Seite wird nicht wieder behalten, bis du den gesamten Zeitraum löschst.
  - **Gesamten Seitentext vergessen** in den Einstellungen tut das für jede Seite und sagt vorher, was gelöscht wird; die Einstellungen zeigen auch, wie viele Seiten, Abschnitte und wie viel Text behalten werden.
  - Das Entfernen einer Seite aus deinem Verlauf, das Löschen des Verlaufs für einen Zeitraum unter **Browserdaten löschen** und das eigene Kürzen des Verlaufs (die ältesten Seiten gehen zuerst) löschen auch den Text dieser Seiten. Von einer gelöschten Seite bleibt nichts in der Datenbankdatei.
- **Deine Agenten können ihn durchsuchen**, wann immer es hilft, ohne zu fragen, mit demselben Tool `reading_search`, das auch deine [KI-Unterhaltungen](/guide/web#ai-chat-sites) findet (seine Art **Seiten**): Jedes Ergebnis ist ein Abschnitt mit Titel und Adresse der Seite und dem Tag, an dem du sie gelesen hast, aus derselben Suche wie in der Adressleiste.
  - Er wird ihnen als dein eigenes Lesen beschrieben. Sie bekommen nichts aus privaten Tabs, von den Websites auf der Liste oder von Websites, die du ausgeschaltet hast, und die Routen hinter den Einstellungen und dem Verlaufsbereich weisen Agenten ab.

### Zoom und Seitenexport

Klicke in eine der Seiten in Tauris geteilter Ansicht: Adressleiste, Seitensuche und Tastenkürzel folgen diesem Bereich. Die Suche verwendet sofort den Bereich, der das Kürzel empfangen hat, auch während die Tab-Auswahl noch aktualisiert wird. Bei schnellen Wechseln gilt der zuletzt fokussierte Bereich; beim Schließen der geteilten Ansicht werden ausstehende Fokuswechsel verworfen.

In Tauri ändern **Zoom** und ⌘+/⌘−/⌘0 das Seitenlayout, während der Bereich gleich groß bleibt. Seiten derselben Website teilen deine Wahl, solange der Browser geöffnet ist. Private Tabs haben eigene Werte, die beim Schließen des letzten privaten Tabs vergessen werden. **Zoom zurücksetzen** verwendet deinen gespeicherten Standard aus den Browsereinstellungen. Eine Größenänderung behält Zoom und Zeigerpositionen bei; die Stile der Website werden nicht umgeschrieben.


In der Tauri-Vorschau speichert **Menü → Screenshot oder PDF** einen PNG-Screenshot des sichtbaren Bereichs, der ganzen Seite oder eine PDF-Datei in Downloads. Ganze Seiten sind auf 16.384 CSS-Pixel je Richtung und insgesamt 32 Millionen Bildpunkte begrenzt; jede Datei darf höchstens 32 MB groß sein. Diese Exporte werden nicht in die Zwischenablage kopiert. Ein Export bricht ab, wenn der Tab navigiert oder einem Agenten übergeben wird. Aus privaten Tabs exportierte Dateien werden nicht im Browserverlauf erfasst.

### Browser-Einstellungen

**Menü** (⋯) → **Einstellungen** oder [Einstellungen → Browser → Dein eigenes Surfen → Browser-Einstellungen](/settings?s=browser&find=Browser%20settings) oder [Browser-Einstellungen](/browser?panel=settings) öffnet ein Panel mit diesen Bereichen, von oben nach unten:

![Das Panel „Browser-Einstellungen“: Startseite, Suchmaschine, Suchkürzel und die ersten Schalter](images/web-settings.webp)

- **Startseite**: die Webadresse, die die Startseite-Schaltfläche und neue Tabs öffnen (zunächst https://www.google.com/). **Aktuelle Seite verwenden** setzt sie auf die Seite, auf der du gerade bist.
- **Suchmaschine**: womit die Adressleiste sucht: Google (zunächst), DuckDuckGo, Bing, Brave, Ecosia, Startpage oder **Custom**, eine eigene Adresse mit %s an der Stelle deiner Suchwörter, zum Beispiel `https://example.com/search?q=%s`.
- **Suchkürzel**: Gib in der Adressleiste ein Kürzel, ein Leerzeichen und deine Suchwörter ein, um diese Website zu durchsuchen.
  - Die üblichen sind `yt` (YouTube), `wiki` (Wikipedia), `gh` (GitHub), `scholar` (Google Scholar), `arxiv` (arXiv) und `hf` (Hugging Face). Mit dem × bei einem Kürzel entfernst du es.
  - **Kürzel hinzufügen** fragt nach einem **Kürzel** (ein Wort), einem **Namen** und einer **Adresse, mit %s an der Stelle deiner Suchwörter**, dann **Hinzufügen** (oder **Abbrechen**); es können 50 sein. **Die üblichen wiederherstellen** erscheint, sobald du die Liste geändert hast.
  - In der Adressleiste bietet `yt lofi` zuerst „YouTube nach „lofi“ durchsuchen“ an, und die **Eingabetaste** führt das aus; die Zeile mit deiner Eingabe („Google durchsuchen“) sucht weiterhin mit allen Wörtern über deine Suchmaschine.
- **Suchvorschläge** (zunächst an): Was du in die Adressleiste tippst, geht beim Tippen an deine Suchmaschine, wie in jedem Browser, damit sie Suchen vorschlagen kann. Startpage und eine eigene Adresse liefern keine. Schalte sie aus, damit deine Eingabe auf diesem Computer bleibt; deine offenen Tabs, Lesezeichen und dein Verlauf werden trotzdem angezeigt.
- **Suchergebnisse** (siehe [Saubere Suchergebnisse](/guide/web#clean-search-results)):
  - **KI-Übersichten ausblenden** (zunächst aus): Suchen, die du in die Adressleiste eingibst, gehen an Google mit dem Filter **Web**, der die einfachen Ergebnisse ohne KI-Übersicht zeigt, und die KI-Kästen anderer Suchmaschinen werden ausgeblendet. Search Assist von DuckDuckGo schaltest du in den eigenen Einstellungen von DuckDuckGo aus, nicht hier.
  - **Gesponserte Ergebnisse ausblenden** (zunächst an): blendet die Anzeigen oben und unten auf einer Ergebnisseite aus, auch auf einer Website, auf der du Werbung erlaubt hast.
  - **Diese Websites nie anzeigen** und **Diese Websites zuerst anzeigen**: deine zwei Listen mit Websites, jeweils mit einem × zum Entfernen einer Website, einem Feld zum Hinzufügen (**Hinzufügen**), **Importieren** (eine Website pro Zeile oder eine Datei; eine uBlacklist-Liste funktioniert unverändert) und **Exportieren**.
  - **Blockierte Websites aus den Websuchen der Agenten ausnehmen** (zunächst aus) und **Blockierte Websites aus den Vorschlägen der Adressleiste ausnehmen** (zunächst aus).
  - **Layouts der Suchmaschinen**: die Version jeder Suchmaschine, **Möglicherweise veraltet**, wenn ihre Ergebnisseite nicht mehr passt, und **Jetzt aktualisieren**.
- **Website-Anpassungen**: **Website-Anpassungen ausführen** (zunächst an) schaltet alles aus, was verändert, wie eine Website innerhalb ihrer Seiten aussieht, einschließlich deiner eigenen Anpassungen und des Ausblendens von Suchergebnissen. Darunter stehen die Anpassungen, die du mit [Diese Website ändern …](/guide/web#change-this-site) gemacht hast, jeweils mit ihren Websites, ihrem Schalter und **Löschen**.
- **Werbung** (siehe [Werbung und Tracker blockieren](/guide/web#block-ads-and-trackers)):
  - **Werbung und Tracker blockieren** (zunächst an).
  - **Cookie-Banner ausblenden** (zunächst an; dafür muss **Werbung und Tracker blockieren** an sein, ohne das ist es ausgegraut).
  - **Filterlisten**: EasyList, EasyPrivacy, die Listen von uBlock Origin, die Liste von Peter Lowe und die Online Malicious URL Blocklist, immer aktuell gehalten. Die Zeile zeigt, wann sie aktualisiert wurden und wie viele Regeln der Blocker hat („Vor 2 Stunden aktualisiert · 307.000 Regeln“), und **Jetzt aktualisieren** holt sie sofort.
  - **Listen für Websites in anderen Sprachen**: zunächst die Liste für die Sprache der App (EasyList Germany, wenn die App auf Deutsch ist, AdGuard Japanese bei Japanisch; für Englisch keine). **Sprache hinzufügen** fügt eine weitere Liste aus etwa 25 Sprachen hinzu, und mit dem × bei einer Liste entfernst du sie.
  - **Strengeres Blockieren** (zunächst aus): fügt die Werbeliste von AdGuard hinzu. Sie erwischt mehr Werbung, aber bei ein paar Websites muss Werbung eventuell erlaubt werden.
  - **Störendes ausblenden** (zunächst aus): fügt die Annoyances-Liste von uBlock Origin hinzu, die Pop-ups, Newsletter-Boxen, Chat- und Social-Widgets und „In App öffnen“-Banner ausblendet. Manche Websites funktionieren dann eventuell nicht richtig.
  - **Websites, auf denen Werbung erlaubt ist**: die Websites, die du über das Schild erlaubt hast, jeweils mit einem × zum erneuten Blockieren ihrer Werbung. Sie erscheint nur, wenn es welche gibt.
  - **Statistiken**: wie viele Werbeanzeigen und Tracker blockiert wurden und seit wann, und **Anzeigen** öffnet die Statistiken.
- **Übersetzung**, zum [Übersetzen von Seiten](/guide/web#translate-a-page):
  - **Übersetzen in**: die Sprache, in die Seiten übersetzt werden. Das ist die Sprache der App, bis du eine auswählst.
  - **Anbieten, Seiten in anderen Sprachen zu übersetzen** (zunächst an): zeigt auf einer Seite in einer anderen Sprache die Übersetzen-Schaltfläche in der Adressleiste. Ist es aus, erscheint die Schaltfläche nur auf einer Seite, die schon übersetzt ist; **Menü** (⋯) → **Seite übersetzen …** funktioniert weiterhin.
  - **Immer übersetzen**: Sprachen, deren Seiten übersetzt werden, sobald sie geladen sind. **Sprache hinzufügen** wählt eine aus; mit dem × bei einer Sprache nimmst du sie heraus.
  - **Nie übersetzen**: Sprachen, für die die Schaltfläche nie angezeigt wird. Eine Sprache steht höchstens in einer dieser beiden Listen.
  - **Diese Websites nie übersetzen**: Websites, für die die Schaltfläche nie angezeigt wird und die nie von selbst übersetzt werden („Keine Websites“, bis du im Übersetzungsfeld mit **Nie übersetzen** eine hinzufügst); mit dem × bei einer Website nimmst du sie heraus.
  - Ein Hinweis nennt, was beim Übersetzen gesendet wird und an welches Modell.
- **Seiten**:
  - **„Das hast du schon gesehen“ anzeigen** (zunächst aus): ein Chip, wenn die Seite einer Notiz, einem Dokument, einem Wiki-Artikel oder einer Markierung von dir nahekommt (siehe [Das hast du schon gesehen](/guide/web#youve-seen-this-before)).
    - Sobald es an ist, erscheinen **Wie viele Treffer angezeigt werden** (**Weniger anzeigen**, **Wie geliefert** oder **Mehr anzeigen**), **Was angezeigt wurde**, **Websites ohne Treffer aus meinen Sachen** und, wenn es welche gibt, **Websites, die trotz der Liste der nie gespeicherten Websites eingeschaltet sind**, jeweils mit einem × zum Zurücksetzen einer Website.
  - **Seitenzoom** (zunächst 100 %; 50 % bis 200 %): wie groß Seiten sind, solange du eine Website nicht selbst zoomst.
    - Eine Website, die du selbst zoomst (Strg mit + oder −, Strg und Mausrad, **Zoom** im Menü), behält ihren Zoom, solange die App läuft; **Zurücksetzen** (Strg+0, der Prozentwert im Menü, der Chip in der Adressleiste) stellt wieder den Seitenzoom ein (siehe [Zoomen, Drucken und Vollbild](/guide/web#zoom-print-and-full-screen)).
  - **Rechtschreibung prüfen** (zunächst an): unterstreicht falsch geschriebene Wörter beim Tippen, mit Vorschlägen im Rechtsklick-Menü.
  - **Dunkle Seiten** (zunächst aus): Seiten ohne eigenes dunkles Design werden in dunklen Farben angezeigt (siehe [Dunkle Seiten](/guide/web#dark-pages)).
  - **Websites, die unverändert gezeigt werden**: die Websites, für die du **Dunkle Seiten auf dieser Website** ausgeschaltet hast, mit einem × zum erneuten dunklen Anzeigen.
  - **Ungenutzte Tabs schlafen legen** (zunächst aus), mit **Schlafen legen nach** (30 Minuten, 1 Stunde, 2 Stunden oder 4 Stunden) und **Seiten, die nie schlafen gelegt werden** (siehe [Schlafende Tabs](/guide/web#sleeping-tabs)).
  - **Merken, was Seiten sagen** (zunächst aus): behält die Wörter der Seiten, die du liest, damit die Adressleiste und das Suchfeld eine Seite anhand ihres Inhalts finden (siehe [Merken, was Seiten sagen](/guide/web#remember-what-pages-say)).
    - Solange es an ist, stehen darunter **Was behalten wird** (Seiten, Passagen und Größe) mit **Gesamten Seitentext vergessen**, **Nie gemerkte Seiten** (die Arten, die die App auflistet, deine eigenen Websites mit einem × und ein Feld zum Hinzufügen) und **Seiten mit eigenem Schalter**, jeweils mit einem × zur Rückkehr zu dem, was die Liste sagt.
  - **Seiten ohne Paper-Chip**: die Websites, bei denen du **Nie auf dieser Seite** gewählt hast, mit einem × zum erneuten Anbieten des [Paper-Modus](/guide/web#paper-mode) dort.
  - **Websites dürfen von selbst Ton abspielen** (zunächst aus): Ist es aus, wartet der Ton einer Seite, bis du darin klickst oder tippst, während Videos ohne Ton weiterhin laufen; ist es an, darf eine Seite ihren Ton sofort starten, wie in älteren Browsern. Es gilt für Tabs, die nach der Änderung geöffnet werden.
- **Formulare**: **Websites ohne den Chip „Dieses Formular ausfüllen“**, die Websites, für die du den Chip von [Dieses Formular ausfüllen](/guide/web#fill-this-form) ausgeschaltet hast, jeweils mit einem × zum erneuten Anbieten.
- **KI-Seiten** (siehe [KI-Chat-Seiten](/guide/web#ai-chat-sites)): für ChatGPT, Claude und Gemini **Meine Unterhaltungen behalten** und **Hinzufügen, was Hydor weiß** (beide zunächst aus) sowie **Höchstzahl der Zeichen, die in eine Nachricht eingefügt werden** (zunächst 1.200).
- **Browserdaten löschen**: Hake **Browserverlauf**, **Cookies und Websitedaten** (du wirst auf Websites abgemeldet), **Zwischengespeicherte Dateien** und **KI-Unterhaltungen** an (zunächst nicht angehakt), wähle einen Zeitraum (**Letzte Stunde**, **Letzte 24 Stunden**, **Letzte 7 Tage** oder **Gesamter Zeitraum**) und drücke **Daten löschen**.
  - Der Zeitraum gilt für den Verlauf (und die Liste der Downloads, die dazu gehört) und die KI-Unterhaltungen (die, die sich darin geändert haben): Cookies, Websitedaten und zwischengespeicherte Dateien werden immer für den gesamten Zeitraum gelöscht.
  - Beim Löschen von Cookies und Websitedaten werden auch die Websites ohne den Chip „Dieses Formular ausfüllen“ vergessen.
  - Es vergisst die Schalter von [Das hast du schon gesehen](/guide/web#youve-seen-this-before) und das, was du als nicht nützlich markiert hast, und das Löschen des Verlaufs vergisst diese Markierungen und Zähler für denselben Zeitraum.

### Werbung und Tracker blockieren

In der macOS-Vorschau von Tauri startet der Werbeblocker mit deinen gespeicherten Einstellungen, wenn du deinen eigenen Browser öffnest. Das Schild funktioniert in normalen und privaten Tabs: Damit kannst du Werbung auf einer Website erlauben, wieder blockieren oder die Statistik ansehen. Die Ausnahme gilt für den Hostnamen, auch bei Entwicklungsvorschauen mit einer Portnummer.

In der Tauri-Version werden die ersten ausblendenden CSS-Regeln angewendet, bevor die eigenen Skripte der Seite laufen, auch in eingebetteten Seiten.

Dein eigener Browser blockiert Werbung und Tracker, wie es ein Werbeblocker tut. Er stoppt die Anfragen an Werbe- und Tracking-Server, blendet die leeren Stellen aus, die sie hinterlassen, und die als gesponsert markierten Kästen (auch mit den erweiterten Regeln von uBlock Origin, die eine Anzeige an ihren Wörtern oder ihrer Form erkennen), und gibt einer Seite harmlose Platzhalter für die blockierten Werbeskripte, damit eine Seite, die danach sucht, weiter funktioniert.

![Das geöffnete Schild in der Adressleiste: auf dieser Seite blockierte Werbung und Tracker, die Hosts und Werbung auf dieser Website blockieren](images/web-shield.webp)

Er führt außerdem die kleinen Seitenkorrekturen von uBlock Origin in jedem Frame der Seite aus, noch vor den eigenen Skripten der Seite: Das entfernt die Videowerbung von YouTube und entschärft viele „Schalte deinen Werbeblocker aus“-Meldungen. In den Browsern der Agenten blockiert er nichts, und in privaten Tabs funktioniert er. **Werbung und Tracker blockieren** in den [Browser-Einstellungen](/guide/web#browser-settings) schaltet ihn aus.

Seine Listen sind die, die in diesen Einstellungen unter **Filterlisten** beschrieben sind.

- Die App holt sie von ihren Herausgebern, wenn dein Browser zum ersten Mal startet, und holt jede erneut, wenn sie angibt, dass sie abläuft: die Schnellkorrekturen von uBlock Origin, in denen die YouTube-Korrekturen stehen, etwa alle 8 Stunden, die anderen alle paar Tage; **Jetzt aktualisieren** erledigt das sofort.
- Wenn eine Liste nicht geholt werden kann, behält der Blocker die, die er hat.
- Es gehen nur die Anfragen nach den Listen hinaus, und nichts über dich oder die Seiten, die du besuchst, wird mitgeschickt.
- Die zusätzlichen Listen (**Listen für Websites in anderen Sprachen**, **Strengeres Blockieren** und **Störendes ausblenden**) schaltest du in denselben Einstellungen selbst ein.

**Das Schild.** Auf einer Webseite zeigt ein Schild in der Adressleiste, wie viele Werbeanzeigen und Tracker darauf blockiert wurden. Klicke darauf, um zu sehen:

- die Anzahl, aufgeteilt in Werbung und Tracker, und die blockierten Hosts, jeweils mit **Werbung** oder **Tracker** markiert (zum Beispiel googleads.g.doubleclick.net);
- was auf dieser Website insgesamt blockiert wurde, seit der Blocker zu zählen begann;
- **Werbung auf dieser Website blockieren**, ein Schalter. Ist er aus, wird Werbung auf dieser Website und ihren Subdomains erlaubt, und die Seite wird neu geladen; wieder an, blockiert er sie erneut und lädt die Seite neu. Nutze ihn, wenn eine Website den Blocker trotzdem bemerkt oder etwas darauf nicht funktioniert;
- **Statistiken**, das die [Statistiken des Werbeblockers](/browser?panel=adblock) öffnet, und **Einstellungen**, das den Bereich **Werbung** der [Browser-Einstellungen](/guide/web#browser-settings) öffnet.

Ist der Blocker aus, steht im Kasten des Schilds **Der Werbeblocker ist aus**, mit **Aktivieren**, das ihn einschaltet und die Seite neu lädt.

**Statistiken.** [Werbeblocker](/browser?panel=adblock) (über **Statistiken** im Schild oder **Browser-Einstellungen** → **Werbung** → **Statistiken** → **Anzeigen**) zeigt:

- **Blockiert**, **Werbung**, **Tracker** und **Eingesparte Daten** (eine Schätzung, anhand der üblichen Größe des Blockierten) und seit wann gezählt wird;
- ein Diagramm der letzten 30 Tage, **Am meisten blockiert** (die Hosts) und **Websites mit den meisten blockierten Elementen**;
- **Statistiken zurücksetzen**, das sie vergisst und das Zählen neu beginnt.

Sie bleiben auf diesem Computer, in den eigenen Daten der Desktop-App, und Agenten können sie nicht lesen. Ein privater Tab zählt in den Summen mit, hinterlässt aber keine Hosts oder Websites, und **Browserdaten löschen** mit angehaktem **Browserverlauf** lässt die Statistiken auch die Websites vergessen.

Bei eingeschaltetem Blocker sehen deine Chrome-Erweiterungen weiterhin die Anfragen der Seite, aber eine, die Anfragen blockiert oder ändert (ein eigener Werbeblocker), blockiert sie nicht; schalte den Blocker aus, um ihr die Seite zu überlassen.

**Cookie-Banner ausblenden** (zunächst an, in den Browser-Einstellungen, und nur bei eingeschaltetem Blocker) blendet auch die Cookie-Hinweise aus, die viele Websites zeigen, mit der Liste von EasyList dafür zusätzlich zu den obigen Listen. Es blendet einen Hinweis aus und beantwortet ihn nicht für dich, sodass eine Website, die auf deine Antwort wartet, manche ihrer Inhalte zurückhalten kann: Erlaube Werbung auf dieser Website über ihr Schild, um ihren Hinweis wieder zu sehen.

### Saubere Suchergebnisse

Auf einer Ergebnisseite von Google, Bing, DuckDuckGo, Brave, Ecosia oder Startpage kann dein Browser die Websites weglassen, die du nie sehen willst, vertrauenswürdige Websites an den Anfang stellen und das KI-Feld sowie die gesponserten Ergebnisse ausblenden. Er tut, was eine Erweiterung wie uBlacklist tut, ganz ohne Installation, und das funktioniert nur im eigenen Browser der Desktop-App, nicht in den Browsern der Agenten.

- **Diese Website nie anzeigen.** Klicke mit der rechten Maustaste auf ein Ergebnis: **Diese Website nie anzeigen** oder **Diese Website zuerst anzeigen**.
  - Ein Hinweis nennt die Website („example.com wird in den Suchergebnissen nicht angezeigt“), mit **Rückgängig machen**.
  - Die anderen Seiten der Website und ihre Subdomains sind ebenfalls betroffen (`example.com` umfasst `blog.example.com`); ein genauerer Eintrag hat Vorrang, also schlägt `docs.example.com` unter **Diese Websites zuerst anzeigen** den Eintrag `example.com` unter **Diese Websites nie anzeigen**.
  - Eine Website steht höchstens in einer Liste: Fügst du sie der anderen hinzu, wird sie verschoben.
- **Der Chip.** Ein Chip in der Adressleiste zeigt **3 ausgeblendet**, solange eine Ergebnisseite einige Ergebnisse ausblendet. Klicke darauf, um sie abgeblendet an ihrer ursprünglichen Stelle zu sehen, und klicke erneut, um sie wieder auszublenden.
  - Er verschwindet, wenn die Seite verschwindet. Er ist einer der Chips der Seite am Ende der Adressleiste, von denen höchstens zwei angezeigt werden; ein schmales Fenster zeigt nur seine Zahl.
- **Zuerst anzeigen** schiebt ein vertrauenswürdiges Ergebnis innerhalb der Ergebnisse über die anderen, aber nur, wenn alle Ergebnisse auf der Seite in einer Liste stehen; sonst bleibt die Seite unverändert. Auf der Seite wird nichts eingezeichnet.
- **Die Listen** findest du unter [Browser-Einstellungen → Suchergebnisse](/settings?s=browser&find=Browser%20settings). Jede enthält bis zu 5.000 Websites.
  - **Importieren** liest eine Website pro Zeile (`example.com`, `*.example.com`) oder ein uBlacklist-Match-Pattern wie `*://*.example.com/*`, das es als die zugehörige Website liest; Zeilen, die nur einen Teil einer Website nennen, werden ausgelassen, und es sagt dir, wie viele.
  - **Exportieren** gibt eine Liste zurück, eine Website pro Zeile.
- **KI-Übersichten ausblenden** fordert bei Google in Suchen, die du in die Adressleiste eingibst, den **Web**-Filter (`udm=14`) an, denn laut Googles eigener Hilfe lässt sich die KI-Übersicht nicht abschalten, und sie verweist auf diesen Filter.
  - Eine Suche, die du auf der Seite selbst eingibst, und andere Suchmaschinen blenden ihre KI-Felder anhand des Layouts aus.
  - Der Web-Filter zeigt weiterhin Werbung, deshalb bleibt **Gesponserte Ergebnisse ausblenden** nützlich.
  - DuckDuckGo hat eine Kontoeinstellung, Search Assist, die du in den eigenen Einstellungen von DuckDuckGo auf **Nie** stellst: Die App ändert sie nicht.
- **Blockierte Websites aus den Websuchen der Agenten ausnehmen** entfernt Ergebnisse deiner Websites aus **Diese Websites nie anzeigen**, nachdem der Suchanbieter geantwortet hat, und bittet ihn um ein paar weitere, um die Anzahl aufzufüllen.
  - Die Liste wird nicht in die Suche eingebaut, und ein Agent erfährt nur, wie viele Ergebnisse ausgelassen wurden („3 Ergebnisse ausgelassen wegen Websites, die der Nutzer von Suchen ausgenommen hat“), nie welche Websites; Agenten können deine Listen und diesen Schalter nicht lesen.
  - **Blockierte Websites aus den Vorschlägen der Adressleiste ausnehmen** tut dasselbe für Seiten deines Verlaufs (deine Lesezeichen und offenen Tabs werden weiterhin angezeigt).
- **Layouts.** Die App weiß, wo jede Suchmaschine ihre Ergebnisse platziert, aus einer kleinen Datei für die jeweilige Suchmaschine, die mit der App ausgeliefert und von Zeit zu Zeit erneut aus dem öffentlichen Repository der App abgerufen wird (die Anfrage enthält keine Suchanfrage und nichts von dir).
  - **Möglicherweise veraltet** erscheint neben einer Suchmaschine, wenn Seiten, die Ergebnisse hätten haben sollen, dreimal hintereinander ohne welche gefunden wurden; die Ergebnisse werden dann so angezeigt, wie die Suchmaschine sie gesendet hat, nie halb ausgeblendet.
  - **Jetzt aktualisieren** fordert sofort neuere Layouts an.
- **Private Tabs.** Deine Listen gelten in einem privaten Tab wie die Filter des Werbeblockers, und nichts wird aufgezeichnet: Die beiden Einträge im Rechtsklickmenü sind nicht vorhanden, ein privater Tab fügt also nie eine Website hinzu.
- **Gespeicherte Daten.** Die Listen und die Layouts bleiben auf diesem Computer, in der eigenen Datenbank und im Datenordner der App, und verwenden kein Modell.
  - Die Tabs zählen, wie viele Ergebnisse eine Seite hatte und wie viele jede Regel ausgeblendet hat (nur Zahlen, keine Adresse und keine Wörter, aufbewahrt für deine letzten acht Besuche), um zu erkennen, wann ein Layout veraltet ist; **Browserdaten löschen** mit angehaktem **Browserverlauf** vergisst die Zahlen.
  - Agenten können nichts davon lesen.

**Website-Anpassungen ausführen** in den Einstellungen des Browsers schaltet all das ab, zusammen mit jeder anderen Änderung, die die Seiten einer Website von der App erhalten; am Schloss einer Website schaltet **Anpassungen auf dieser Website** sie nur für diese Website ab, solange sie welche hat.

### Diese Website ändern

Du kannst in deinem eigenen Browser mit deinen eigenen Worten ändern, wie eine Website aussieht: blende die Teile aus, die du nie sehen willst, oder mache ihren Text größer. Die Änderung wird für diese Website gespeichert und jedes Mal wieder angewendet, wenn du sie öffnest. Das funktioniert im eigenen Browser der Desktop-App, auf einer Webseite in einem deiner eigenen Tabs, nicht in privaten Tabs und nicht in den Browsern der Agenten.

**Diese Website ändern …** am [Schloss](/guide/web#the-padlock) der Website öffnet eine Spalte neben der Seite.

1. Schreibe in das Feld, was sich ändern soll („blende die Videos neben dem aus, das ich gerade ansehe“, „mache den Artikeltext größer“).
2. Drücke **Änderung vornehmen** (oder die **Eingabetaste**). Das Hilfsmodell schreibt die Änderung, und sie wird sofort auf diesen Tab angewendet. Die Spalte sagt, was sie tut, zum Beispiel **Blendet 2 Teile aus:** mit jeweils einer Benennung, oder **Gestaltet um:**, und **Code anzeigen** zeigt die Regeln.
3. **Behalten** speichert sie: Sie wird ab jetzt auf jeder Seite dieser Website ausgeführt. **Rückgängig machen** nimmt sie von der Seite und lässt deine Worte im Feld stehen, damit du es anders sagen kannst. Bis du sie behältst, gilt die Änderung nur für diesen Tab: Schließt du die Spalte oder verlässt die Seite, wird sie entfernt.

Eine Änderung kann Teile einer Seite nur ausblenden und umgestalten. Sie kann kein Skript ausführen, keine Schaltfläche drücken, nichts zur Seite hinzufügen, dich nicht auf eine andere Seite schicken und nichts aus dem Web laden. Ein Teil, der mehr als 60 % der Seite ausblenden würde, wird nicht angewendet, und die Spalte sagt das. Findet das Modell nichts, was es ändern darf, sagt es, warum.

**Auswählen, was ausgeblendet wird** funktioniert ohne Modell.

- Bewege den Mauszeiger über die Seite, und der Teil darunter wird umrandet; klicke darauf oder drücke **↑** und **↓** (**Weiter fassen** und **Enger fassen** in der Spalte), um mehr oder weniger von der Seite zu erfassen, dann die **Eingabetaste** (**Benutze es**).
- **Esc** oder die rechte Maustaste (**Abbrechen**) lässt die Seite, wie sie war. Die Klicks erreichen die Seite nie, ein ausgewählter Link wird also nicht geöffnet.
- Bei leerem Feld wird der ausgewählte Teil sofort in diesem Tab ausgeblendet, damit du ihn **Behalten** oder **Rückgängig machen** kannst. Stehen Wörter im Feld, geht der Teil zusammen mit ihnen an das Modell, wenn du **Änderung vornehmen** drückst.

**Was gesendet wird und an welches Modell.** **Änderung vornehmen** sendet deine Worte und eine Karte der Seite an das Hilfsmodell der App ([Einstellungen → Agenten → Modelle → Hilfsmodell](/settings?s=models&find=Helper%20model)), und die Zeile unter der Schaltfläche nennt es.

- Die Karte beschreibt, wie die Seite aufgebaut ist, auf höchstens etwa 6 KB: ihre Teile, die Namen, die der eigene Code der Website ihnen gibt, wie viel vom Bildschirm jeder einnimmt, und die Formen ihrer Links (etwa `/shorts/:id`), mit den Beschriftungen ihrer Hauptteile und einiger Schaltflächen und, wenn du einen Teil ausgewählt hast, diesen Teil und das, was ihn enthält.
- Sie enthält nie den Text der Seite, nichts, was in ein Feld getippt wurde, und nichts von einer Adresse nach einem ?. **Anzeigen, was gesendet wird** zeigt sie.
- Passt nichts auf der Seite zu dem, was das Modell geschrieben hat, wird es noch einmal gefragt, mit einem stärkeren Modell, wenn das Hilfsmodell auf Automatisch steht: höchstens zwei Aufrufe pro Druck.
- Nichts wird gesendet, bis du drückst, und eine behaltene Änderung läuft ganz ohne Modell.

**Deine Anpassungen.** Am Schloss einer Website hat jede Änderung, die du für sie behalten hast, einen Schalter und ein Menü mit **Wörter ändern**, **Neu schreiben** und **Löschen**. [Browser-Einstellungen → Website-Anpassungen](/settings?s=browser&find=Browser%20settings) listet alle auf, jede mit ihrem Schalter und **Löschen**.

- Websites ändern sich: Wurde ein Teil, den eine Anpassung ausblendet, auf mindestens drei der letzten acht von dir geöffneten Seiten der Website gefunden und auf keiner der letzten drei, markiert das Schloss sie mit **Passt nicht mehr** (das kann auch nur bedeuten, dass deine letzten Seiten diesen Teil nicht hatten).
- **Neu schreiben** zeigt, was die Anpassung jetzt tut; drücke dort **Neu schreiben**, um die Karte der Seite, wie sie heute ist, mit deinen ersten Worten und den alten Regeln zu senden, und **Behalten** setzt die neue Änderung an die Stelle der alten.

**Private Tabs.** Die behaltenen Änderungen gelten in einem privaten Tab wie die Filter des Werbeblockers, aber **Diese Website ändern …** ist dort nicht vorhanden, es wird keine Karte erstellt und nichts gezählt.

**Gespeicherte Daten.** Deine Anpassungen (ihre Worte, Regeln und Websites) bleiben in der eigenen Datenbank der App auf diesem Computer. Deine Tabs zählen, wie viele Teile jede Regel gefunden hat (nur Zahlen, keine Adresse und kein Text), um zu erkennen, wann eine nicht mehr passt; **Browserdaten löschen** mit angehaktem **Browserverlauf** vergisst die Zahlen, und deine Anpassungen bleiben. Agenten können nichts davon lesen oder ändern.

### Das Schloss

Das Schloss am Anfang der Adressleiste zeigt, ob die Verbindung zur Website sicher ist („Nicht sicher“, mit einem offenen Schloss, bei einer http-Seite). Klicke darauf, um die Website zu sehen, ob ihre Verbindung sicher ist und was du für sie erlaubt oder blockiert hast (jeweils mit **Vergessen**, damit erneut gefragt wird).

Die auf der Seite blockierten Werbungen und Tracker findest du im Schild rechts neben der Adressleiste (siehe [Werbung und Tracker blockieren](/guide/web#block-ads-and-trackers)). Auf einer Webseite enthält es außerdem:

- Chips zur Seite, die neben der Adresse keinen Platz hatten (etwa **Paper** oder **Passwörter**), die sich jeweils so öffnen wie dort.
- **Dunkle Seiten auf dieser Website**, ein Schalter, der erscheint, solange [dunkle Seiten](/guide/web#dark-pages) eingeschaltet ist: Schalte ihn aus, um diese Website so anzuzeigen, wie sie ist.
- **Diese Website ändern …**, um Teile der Seiten der Website mit deinen eigenen Worten auszublenden oder umzugestalten (siehe [Diese Website ändern](/guide/web#change-this-site)), und darunter jede Änderung, die du für die Website behalten hast, mit ihrem Schalter und ihrem Menü.
- **Anpassungen auf dieser Website**, ein Schalter, der erscheint, solange **Website-Anpassungen ausführen** eingeschaltet ist und die Website eigene Änderungen hat (deine oder, auf der Website einer Suchmaschine, die der [sauberen Suchergebnisse](/guide/web#clean-search-results), solange dort etwas ausgeblendet oder verschoben wird): Schalte ihn aus, um die Website so anzuzeigen, wie sie sie sendet.
- **Diese Seite nie schlafen legen**, ein Schalter, der erscheint, solange [Ungenutzte Tabs schlafen legen](/guide/web#sleeping-tabs) eingeschaltet ist.
- **„Dieses Formular ausfüllen“ auf dieser Website anbieten**, ein Schalter, der auf einer Seite mit einem langen Formular erscheint und auf einer Website, für die du es ausgeschaltet hast (siehe [Dieses Formular ausfüllen](/guide/web#fill-this-form)).
- **Treffer aus meinen Sachen auf dieser Website anzeigen**, ein Schalter, der erscheint, solange [Das hast du schon einmal gesehen](/guide/web#youve-seen-this-before) eingeschaltet ist.
- Auf ChatGPT, Claude und Gemini die beiden Schalter der Website, **Meine Unterhaltungen behalten** und **Hinzufügen, was Hydor weiß** (siehe [KI-Chat-Websites](/guide/web#ai-chat-sites)).
- **Hier merken, was Seiten sagen**, ein Schalter, der auf einer Website erscheint, die nicht in einem privaten Tab ist, solange [Merken, was Seiten sagen](/guide/web#remember-what-pages-say) eingeschaltet ist.
  - Eine Website auf der Liste der Arten, die nie gemerkt werden (E-Mail, Banking …), hat ihn ausgeschaltet, mit einer Zeile, die das sagt, bis du ihn einschaltest; lokale Adressen und KI-Chat-Websites, die nie gemerkt werden, haben ihn nicht.
- **Cookies und Websitedaten**, mit **Löschen**. Es fragt zuerst („Die Cookies und Websitedaten von example.com löschen? Du wirst dort abgemeldet.“).
  - Ein Druck auf **Löschen** entfernt die Cookies und gespeicherten Websitedaten dieser Website, auch ihrer Subdomains (bei `mail.example.com` die von example.com), aus den eigenen Anmeldungen dieses Tabs (die eines privaten Tabs sind seine eigenen) und lädt die Seite neu. Ein Hinweis sagt, was gelöscht wurde.
  - Websites unter einer gemeinsamen Endung bleiben getrennt: Beim Löschen der Daten für `alice.github.io` bleiben die von `bob.github.io` erhalten. Für eine öffentliche Endung selbst, etwa `github.io` oder `co.uk`, ist das Löschen nicht verfügbar.
  - Im Tauri-Kandidaten nutzt diese Aktion den verwalteten persönlichen Browser. Sie löscht die Cookies der Website einschließlich ihrer Subdomains sowie gespeicherte Daten für den Ursprung dieser Seite und die üblichen HTTP-/HTTPS-Ursprünge des Hosts und der Website; andere gespeicherte Subdomains werden nicht vollständig erfasst. Normales und privates Surfen bleiben getrennt. Eine geänderte Seite oder Agentensteuerung wird abgelehnt. Beim Abbrechen bleiben die Daten erhalten; gespeicherte Passwörter und verbundene Dienste werden nicht gelöscht.
  - Zwischengespeicherte Dateien bleiben: **Browserdaten löschen** in den Einstellungen des Browsers löscht sie, und alles von jeder Website.

### Downloads

Eine Datei, die eine Seite herunterlädt, wird im Ordner „Downloads“ des Computers gespeichert, auf dem die App läuft, und erscheint unter **Menü** (⋯) → **Downloads** als „Wird heruntergeladen …“, „Fertig“ oder „Fehlgeschlagen“, mit ihrem Pfad.

- Ein Download aus einem privaten Tab wird genauso gespeichert und hier angezeigt, aber nicht in die Liste aufgenommen, die das Suchfeld (Ctrl+K) findet.
- Klicke auf einen fertigen, um ihn in seinem Ordner zu sehen: Die Desktop-App öffnet den Dateimanager des Systems mit ausgewählter Datei (**Im Finder anzeigen**, **Im Datei-Explorer anzeigen** oder **Im Ordner anzeigen**; siehe [Mit Dateien und Ordnern arbeiten](/guide/files-git#work-with-files-and-folders)).
- Wie du viele Dateien einer Seite auf einmal herunterlädst, siehst du unter [Alles herunterladen](/guide/web#download-everything).

### Alles herunterladen

Lade viele Dateien der Seite, auf der du bist, in einem Rutsch herunter: PDFs, Bilder, Videos, Audiodateien, Archive, Dokumente und alle anderen. Klicke mit der rechten Maustaste auf die Seite → **Alles herunterladen …** (wird angeboten, wenn die Seite zwei oder mehr Dateien enthält) oder **Menü** (⋯) → **Downloads** → **Von dieser Seite herunterladen …**. Daraufhin öffnet sich ein Bereich in der Spalte neben der Seite; [/browser?panel=grab](/browser?panel=grab) öffnet ihn für den vordersten Tab. Nur in deinem eigenen Browser (der Desktop-App) und nicht in einem privaten Tab.

**Was aufgelistet wird.** Das, was die Seite jetzt enthält: die Dateien, auf die sie verlinkt, die Bilder, die sie anzeigt (und jeweils die größte angebotene Version), Bilder, die sie noch nicht geladen hat, Videos, Audiodateien und PDFs, die in der Seite angezeigt werden.

- Zu jeder Datei werden Name, Typ, Größe, bei Bildern Breite und Höhe, eine kleine Vorschau von Bildern und ihre Website angezeigt, wenn es eine andere ist. Die Größen werden ergänzt, sobald die Websites antworten; dafür werden höchstens die ersten 64 KB einer Datei abgefragt.
- Links zu anderen Seiten werden nie verfolgt. Bilder, die als Hintergrund gesetzt sind, Zeichnungen, die die Seite selbst erzeugt, und die Videos vieler Videoplayer werden nicht aufgelistet.
- Wenn eine Seite beim Scrollen weitere Inhalte nachlädt, scrolle zuerst und drücke dann **Erneut scannen** (die Pfeile oben). Eine Liste fasst bis zu 2.000 Dateien.

**Filter** schränken die Liste ein:

- Die Typen oben (**PDF**, **Bilder**, **Videos**, **Audio**, **Archive**, **Dokumente** und jede weitere Endung, etwa .csv): Drücke einen Typ, um ihn auszublenden, und noch einmal, um ihn wieder einzublenden.
- **Größe**, **Minimum** und **Maximal**: Gib eine Größe wie 500 KB, 2,5 MB oder 1 GB ein (eine Zahl allein gilt als Megabyte).
- **Bildbreite** und **Bildhöhe**, jeweils **Minimum** und **Maximal**, in Pixeln. Sie gelten nur für Bilder.
- **Wörter im Namen**: Jedes Wort muss im Dateinamen vorkommen.
- **Nur diese Website** blendet Dateien aus, die von anderen Websites stammen.
- **Unbekannte Größen einbeziehen**: Solange ein Größenfilter gesetzt ist, wird eine Datei ausgeblendet, deren Größe (oder Bildgröße) nicht bekannt ist; die Zahl daneben gibt an, wie viele das sind. Schalte die Option ein, um sie zu behalten.

Die Filter werden für jede Website gespeichert (zuletzt verwendet werden die 500). Mit **Filter zurücksetzen** wird wieder alles angezeigt.

**Auswählen und herunterladen.**

1. Jede Datei hat ein Häkchen: Entferne es, um die Datei auszulassen, oder nutze das Kästchen über der Liste, um alle aufgelisteten Dateien an- oder abzuwählen. Programmdateien und Installationsprogramme (.exe, .msi, .dmg, .apk, .sh, .bat, .jar und Ähnliches) sind zunächst nicht angehakt.
2. Unten im Bereich steht, wie viele Dateien passen und wie groß sie sind. Mit **Speichern in** wählst du, wohin sie kommen: in den **Download-Ordner** oder in ein Projekt (oder einen Ordner darin), dessen Ordner sich auf diesem Computer befindet.
3. Drücke **Herunterladen** (dort stehen Anzahl und Größe der Dateien). Bei insgesamt mehr als 5 GB wirst du vorher gefragt.

**Der Job** bekommt oben in **Downloads** eine Zeile, die anzeigt, wie viele Dateien fertig sind, etwa „37 von 148 · 210 MB“, mit **Pausieren**, **Fortsetzen**, **Stoppen** und, sobald eine Datei gespeichert ist, **Im Ordner anzeigen** (auf einem Mac **Im Finder anzeigen**).

- Er läuft weiter, wenn der Bereich geschlossen ist und während du surfst.
- Er lädt drei Dateien gleichzeitig herunter, davon zwei von derselben Website, und lässt eine Website, die um Wartezeit bittet, so lange in Ruhe, wie sie es verlangt.
- Wenn die App geschlossen wird, ist der Job beim nächsten Öffnen **Pausiert**: Drücke **Fortsetzen**. Eine Datei wird dort fortgesetzt, wo sie stehen geblieben ist, sofern die Website das zulässt; andernfalls beginnt sie von vorn, und die Zeile weist darauf hin. Ein Job pausiert außerdem, wenn die Festplatte voll ist oder sein Ordner nicht mehr existiert.

**Nichts wird doppelt gespeichert.** Eine Adresse wird nur einmal heruntergeladen; zwei Dateien mit gleichem Inhalt werden nur einmal behalten (die Zeile nennt, wie viele Kopien ausgelassen wurden); und Dateien, die ein früherer Job im selben Ordner gespeichert hat, werden übersprungen. Keine deiner Dateien wird überschrieben (bei einem bereits vergebenen Namen wird eine Nummer angehängt).

Nichts wird für dich geöffnet, und wenn eine Website statt einer anderen Dateiart ein Programm sendet, wird nichts gespeichert. Mit dem **×** nimmst du einen fertigen Job aus der Liste; seine Dateien bleiben erhalten.

**Was privat bleibt.** Anfragen gehen nur an die Websites, auf denen die Dateien liegen, mit deinen dortigen Anmeldungen, so wie die deines Browsers auch. Nichts geht an ein Modell, und Agenten sehen diese Listen oder Jobs nie. Ein fertiger Job erscheint in den Ergebnissen des Suchfelds (Ctrl+K) als ein Download, etwa „148 Dateien von example.com“; **Browserdaten löschen** mit angehaktem Verlauf vergisst ihn samt den gespeicherten Filtern, die Dateien bleiben erhalten.

### Wenn eine Website eine Berechtigung anfragt

Wenn eine Seite in deinem eigenen Browser deine Kamera, dein Mikrofon, deinen Standort, Benachrichtigungen, deine Zwischenablage oder Ähnliches verwenden möchte, weist eine Leiste über der Seite darauf hin („example.com möchte deine Kamera verwenden“) mit **Nicht zulassen** und **Erlauben**.

- Deine Antwort wird für diese Website gespeichert, sodass nur einmal gefragt wird. Um zu sehen, was du erlaubt oder blockiert hast, oder um erneut gefragt zu werden, öffne das Schloss oder **Menü** (⋯) → **Website-Berechtigungen** und drücke bei einer Antwort auf **Vergessen**.
- Die Browser der Agenten lehnen dort jede solche Anfrage selbst ab, außer dem Vollbildmodus und dem Kopieren in deine Zwischenablage.
- In einem privaten Tab fragt die Leiste jedes Mal: Deine Antwort wird vergessen, wenn der Tab geschlossen wird, und ein „Erlauben“ aus einem normalen Tab wird nicht übernommen (eine blockierte Website bleibt blockiert).
- Die Pop-up-Frage einer Seite (eine Meldung, eine Ja-Nein-Frage oder eine Texteingabe) erscheint über der Seite, wie im Browser der Agenten (siehe [Pop-up-Fragen einer Seite beantworten](/guide/web#answer-a-pages-pop-up-questions)).

### Immer nur eine Frage über der Seite

Die Seite **Browser** stellt ihre Fragen in einer Leiste über der Seite, und nie zwei auf einmal. In dieser Reihenfolge:

1. Die Berechtigungsfrage einer Website.
2. **Passwort speichern?** (siehe [Passwörter und Passkeys](/guide/web#passwords-and-passkeys)).
3. Das Angebot, einen Wiederherstellungs-Key für den Tresor zu speichern.
4. Das Angebot, Hydor zu deinem Standardbrowser zu machen.
5. Das Angebot, deine Lesezeichen und deinen Verlauf zu importieren.

Was noch nicht angezeigt wird, wartet, bis es an der Reihe ist, und kommt wieder, sobald die Leiste davor beantwortet ist. Solange du dem Browser eines Agenten zusiehst (siehe [Den Browser live beobachten](/guide/web#watch-the-browser-live)) oder die Willkommenstour geöffnet ist, wird keine Leiste angezeigt.

### Hydor zu deinem Standardbrowser machen

Sobald Hydor dein Standardbrowser ist, holt ein Link, den du in einer Mail, einem Chat oder einer anderen App anklickst, das Hydor-Fenster nach vorn und öffnet die Seite in einem neuen Tab der Seite **Browser**.

In **Hydor Tauri** auf einem Mac bittet **Als Standard festlegen** macOS, diese Kopie der App auszuwählen. Bestätige die Auswahl im Systemdialog.

Angenommene Links öffnen sich nacheinander in der Reihenfolge ihres Eingangs. Wenn sich eine Seite nicht öffnen lässt, werden die übrigen Links trotzdem geöffnet.

- Es ist nie ein privater Tab, und von außen werden nur Webadressen (http und https) und deine eigenen .html-Dateien geöffnet: Andere Arten von Links, etwa `javascript:` oder `data:`, werden verworfen.
- Es funktioniert, wenn Hydor läuft, wenn es in die Menüleiste oder den Tray geschlossen ist und wenn es nicht läuft (der Link startet es).
- Links in Hydors eigenen Seiten, die aus der App hinausführen, öffnen sich auf dieselbe Weise, sodass nichts über das System hin und zurück springt.
- Eine Seite, die aus einer Datei auf deinem Computer geöffnet wurde, kann mit ihrem eigenen Code nicht deine anderen Dateien lesen, wie in Chrome: Die Bilder, Stile und Skripte, die sie nennt, werden trotzdem geladen.

Es gibt drei Stellen, um Hydor zum Standard zu machen, alle in der Desktop-App auf diesem Computer:

- **Eine Leiste über der Seite.** Nachdem du die Seite „Browser“ an drei verschiedenen Tagen innerhalb der letzten 30 benutzt hast und solange ein anderer Browser dein Standard ist, fragt eine Leiste „Hydor zu deinem Standardbrowser machen?“ mit **Als Standard festlegen**, **Nicht jetzt** und **Nicht mehr fragen**.
  - Sie erscheint höchstens einmal pro Besuch und beim nächsten Mal erst nach drei Wochen (insgesamt fragt sie höchstens dreimal; **Nicht jetzt** und das Ignorieren der Leiste zählen gleich).
  - **Nicht mehr fragen** beendet sie endgültig. Die Leiste verschwindet von selbst, sobald Hydor der Standard ist.
- **Die Willkommenstour**, im Schritt nach **Lesezeichen und Verlauf importieren?**, mit **Als Standard festlegen** und **Überspringen**. **Überspringen** startet dort nicht die drei Wochen: Die Leiste über der Seite führt ihre eigene Zählung.
- **Eine Zeile in den Einstellungen**: [Einstellungen → Browser → Dein eigenes Surfen → Standardbrowser](/settings?s=browser&find=Default%20browser) zeigt **Hydor ist dein Standardbrowser** oder **Ein anderer Browser ist dein Standard**, mit **Als Standard festlegen**.

Was **Als Standard festlegen** bewirkt, hängt vom System ab, weil keines einer App erlaubt, ohne dein Wissen für dich zu wählen:

- **Auf einem Mac** fragt dich macOS in einem eigenen Dialog (möglicherweise für http und für https). Hydor liest die Antwort anschließend aus.
- **Unter Windows** kann sich kein Programm selbst zum Standardbrowser machen, daher öffnet **Als Standard festlegen** die Windows-Seite **Standard-Apps** bei Hydor, und dort drückst du **Als Standard festlegen**.
  - Hydor liest die Antwort erneut aus, wenn du zu seinem Fenster zurückkehrst; bis Windows es bestätigt, bleibt das Angebot bestehen und zählt nicht als Antwort.
  - Unter Windows 10 und frühem Windows 11 listet die Seite stattdessen alle Apps auf: Wähle darin Hydor.
- **Unter Linux** führt Hydor `xdg-settings set default-web-browser hydor.desktop` aus und liest die Einstellung anschließend aus.
  - Das `.deb` bringt den Eintrag schon mit; ein AppImage wird nicht installiert, daher schreibt Hydor zuerst einen, `hydor.desktop` in `~/.local/share/applications`, der das AppImage startet, das du ausgeführt hast.
  - Bei einer Kopie, die keines von beiden ist (ein entpackter Ordner), gibt es nichts auszuwählen, und die Schaltfläche sagt das.

Solange Hydor dein Standardbrowser ist, fehlt **Link in deinem Standardbrowser öffnen** im Rechtsklickmenü eines Links (es würde den Link nur hierher zurückbringen), und **Im Browser öffnen**, das Hydors eigene Adresse öffnet, verschwindet aus dem Tray-Menü und dem Menü **Hilfe**. Um wieder einen anderen Browser zu verwenden, wähle ihn in den Einstellungen des Systems; Hydor bemerkt es, wenn sein Fenster wieder in den Vordergrund kommt.

Dafür verlässt nichts deinen Computer, und es wird kein Modell aufgerufen. Ein Link, den eine andere App an Hydor übergibt, ist eine Seite, die du selbst zum Öffnen gewählt hast.

### Passwörter und Passkeys

In der Tauri-Vorschau füllt der Passwort-Chip gespeicherte Zugangsdaten aus oder schlägt für eine Registrierung ein starkes Passwort vor. Nach einer erfolgreichen Anmeldung bietet die Leiste **Anzeigen**, **Speichern**, **Nicht jetzt** und **Nie für diese Website** an. Nichts wird automatisch gespeichert. Unbeantwortete Fragen bleiben höchstens 30 Minuten im Speicher und verschwinden, wenn der Tab geschlossen wird oder ein Agent die Steuerung übernimmt. Ohne eigenes Browserfenster sind Passkeys nicht verfügbar. Die Einstellungen zeigen die vom Browser gemeldete Verfügbarkeit von Passkeys; während die Antwort geladen wird, steht dort **Wird geprüft …**.

Aktiviere **Ein Fenster anzeigen** unter [**Einstellungen → Browser**](/settings?s=browser&find=Show%20a%20window), bevor du deinen eigenen Browser öffnest. Läuft er bereits, übernimm die Wahl beim nächsten Neustart der App, wenn keine Aufgaben laufen. Bestehende Sitzungen laufen weiter, wenn du die Option speicherst. Schließe die Passkey-Anmeldung in diesem Browserfenster ab; dein gewählter Browser bestimmt die verfügbaren Methoden. Die Einstellungen melden Passkeys nur als verfügbar, wenn dein eigener vollständiger Browser geöffnet ist und du die Steuerung hast. Hydor liest oder speichert diese Passkeys nicht.

Passwortfelder werden erneut geprüft, nachdem die Seite oder ein eingebetteter Frame dargestellt oder in der Größe geändert wurde.

Hydor speichert die Passwörter, mit denen du dich anmeldest, in deinem eigenen Browser, füllt sie später wieder aus und übernimmt die Passwörter, die ein anderer Browser oder Passwortmanager exportiert hat. Das alles geschieht in der Desktop-App, auf diesem Computer; ein privater Tab speichert und füllt nichts aus.

- **Wird gespeichert.** Wenn du dich auf einer Website anmeldest und die nächste Seite kein Passwortfeld mehr hat (die Anmeldung hat also geklappt), fragt eine Leiste über der Seite **Passwort für name@mail.com auf shop.example speichern?** mit **Anzeigen** (das Passwort, bis du die Taste erneut drückst), **Nie für diese Website**, **Nicht jetzt** und **Speichern**.
  - Bei einer Anmeldung, die nicht geklappt hat (das Formular erscheint erneut), wird nichts gefragt.
  - Weicht das verwendete Passwort vom gespeicherten ab, fragt die Leiste stattdessen **Passwort für … aktualisieren?**.
  - Eine Website, bei der du **Nie für diese Website** gewählt hast, steht am Ende des Bereichs unter **Nie angeboten für**: Drücke daneben auf **×**, um wieder gefragt zu werden.
  - Eine Anmeldung, bei der Benutzername und Passwort auf zwei Seiten abgefragt werden, wird als eine einzige gespeichert. Eine Anmeldung, die die Leiste verpasst hat, fügst du im Bereich von Hand hinzu.
- **Wird ausgefüllt.** Auf einer Seite mit einem Passwortfeld und einer für diese Website gespeicherten Anmeldung erscheint in der Adressleiste ein Chip **Passwörter** mit einem Schlüssel (wenn zwei andere Chips zur Seite den Platz belegen, steht er stattdessen unter dem [Schloss](/guide/web#the-padlock)).
  - Klicke darauf und wähle die Anmeldung: Benutzername und Passwort werden eingetragen, und die Schaltfläche der Seite selbst sendet sie ab (Hydor sendet nie ein Formular ab).
  - Eine Anmeldung wird nur auf der Website ausgefüllt, für die sie gespeichert wurde, und zwar genau (nicht auf einer anderen Website, die ein Formular dafür zeigt; auf diesem Computer nur am selben Port, sodass zwei Apps, die du hier ausführst, nie eine teilen), nur über https oder auf diesem Computer, und in einem Frame nur, wenn der Frame zu dieser Website gehört.
- **Ein starkes Passwort.** In einem Registrierungsformular bietet der Chip **Passwörter** zusätzlich **Starkes Passwort vorschlagen** an: 20 zufällige Zeichen (Buchstaben, Ziffern und ein paar Symbole, passend zu Länge und Zeichen, die das Feld erlaubt), die in das Passwortfeld und das Wiederholungsfeld eingetragen werden. Wenn du dich registrierst, bietet die Leiste an, es zu speichern.
- **Der Bereich „Passwörter“**: **Menü** (⋯) → **Passwörter** oder [Passwörter](/browser?panel=passwords).
  - Suche, und klicke dann auf eine Anmeldung, um Benutzername und Passwort zu sehen (**Passwort anzeigen** und **Passwort kopieren**: Ein kopiertes Passwort verschwindet nach 30 Sekunden aus der Zwischenablage), dazu ihre Notiz, **Bearbeiten**, **Löschen** und **Agenten dürfen es verwenden**.
  - **+** (**Passwort hinzufügen**) fügt eines von Hand hinzu, mit einer Funkeln-Schaltfläche für ein starkes Passwort. Eine Anmeldung, die in Datenlecks gesehen wurde, ist mit **In Datenleck gefunden** markiert.
- **Auf Datenlecks prüfen** schlägt jedes Passwort in der Liste von [Have I Been Pwned](https://haveibeenpwned.com/Passwords) mit in Datenlecks gesehenen Passwörtern nach. Nur die ersten fünf Zeichen des Hashs jedes Passworts verlassen deinen Computer, nie das Passwort selbst, und die Antwort wird aufgefüllt, sodass auch ihre Größe nichts verrät; der Rest wird hier verglichen. Die Prüfung läuft nur, wenn du sie startest.
- **Importieren …** öffnet eine Dateiauswahl für die Passwortdatei, die du aus Chrome, Edge, Firefox, Safari, Bitwarden oder 1Password exportiert hast (eine CSV-Datei).
  - Zuerst wird angezeigt, was gefunden wurde (neu, bereits gespeichert, übersprungen und Zeilen mit einem Einmalcode, die nicht importiert werden), dann **Importieren**. Ein Export ist Klartext, den jeder lesen kann, deshalb bietet die App danach **Datei in den Papierkorb verschieben** an.
  - Hydor hält bis zu 15 Minuten lang eine private Kopie im Arbeitsspeicher. Vorschau und Import verwenden dieselbe Kopie, auch wenn du die Exportdatei bearbeitest. Jede Kopie darf höchstens 20 MB groß sein; bis zu acht können warten, insgesamt höchstens 40 MB. Wähle die Datei nach Ablauf der Frist oder einem Neustart des Servers erneut aus.
- **Agenten dürfen es verwenden** (zunächst aus, für jede Anmeldung einzeln) lässt Agenten sich mit ihr auf dieser Website anmelden: Es legt zwei Keys im [Tresor](/guide/connections#keep-keys-in-the-vault) an, benannt wie `LOGIN_SHOP_EXAMPLE_USERNAME` und `LOGIN_SHOP_EXAMPLE_PASSWORD`, die Agenten nur auf dieser Website und nur über den Namen eintippen dürfen, ohne sie je zu sehen. Beim Ausschalten werden sie gelöscht, und ein neues Passwort ändert sie.

Deine Passwörter werden in der Datenbank des Tresors gespeichert, mit dem Schlüssel des Tresors verschlüsselt, jeder Wert an seine eigene Anmeldung gebunden. Keine Route der App sendet je ein Passwort: Sie gehen nur zwischen der Desktop-App und ihrem Server auf diesem Computer hin und her und zur Seite, wenn du **Anzeigen**, **Kopieren**, eine Anmeldung in der Liste des Chips **Passwörter** oder **Speichern** drückst.

Agenten sehen nie deine Passwörter, deine Benutzernamen oder den Bereich, außer bei einer Anmeldung, bei der **Agenten dürfen es verwenden** eingeschaltet ist, und dann nur über den Namen. Wo der Schlüssel des Tresors aufbewahrt wird und wie du einen Wiederherstellungsschlüssel speicherst, steht unter [Wo der Schlüssel des Tresors aufbewahrt wird](/guide/connections#where-the-vaults-key-is-kept).

Unter [Einstellungen → Browser → Passwörter](/settings?s=browser&find=Passwords) findest du **Speichern von Passwörtern anbieten** (die Leiste), **Starkes Passwort anbieten** (der Vorschlag des Chips **Passwörter** in Registrierungsformularen), **Passkeys**, den Schalter für den Schlüssel des Tresors und den Wiederherstellungsschlüssel.

Die folgenden Passkey-Grenzen gelten für den eingebetteten Electron-Browser. In Tauris eigenem Browserfenster verwaltet dein gewählter Browser seine Anmeldemethoden selbst.

**Passkeys** funktionieren so, wie Chromium sie anbietet: Eine Website, die dich mit einem Passkey anmeldet, kann auf jedem Computer einen Sicherheitsschlüssel (USB oder NFC) verwenden, unter Windows zusätzlich Windows Hello. Auf einem Mac ist Touch ID ausgeschaltet: Apple erlaubt einer App die Nutzung nur, wenn Apple die App mit einer Schlüsselbundgruppe signiert hat, und diese Kopie von Hydor ist selbst signiert.

Passkeys, die auf deinem Smartphone, im iCloud-Schlüsselbund oder in einem anderen Passwortmanager liegen, sind hier nicht erreichbar, und Hydor verwaltet keine eigenen Passkeys.

## Lesezeichen

Die Websites in der Lesezeichenleiste werden oben in der Tab-Spalte angeheftet, sobald du dort ein Lesezeichen hast (auf einem Smartphone gibt es keine Tab-Spalte; deine Lesezeichen sind im Menü).

- Klicke auf eines, um es im geöffneten Tab zu öffnen; Strg+Klick (⌘+Klick auf einem Mac) oder ein Mittelklick öffnet es in einem neuen Tab.
- Ein Ordner öffnet eine Liste mit seinem Inhalt, und höchstens zehn Kacheln werden angezeigt (eine Kachel **…** listet den Rest auf).
- Klicke mit der rechten Maustaste auf eine Kachel für **Öffnen**, **In einem neuen Tab öffnen**, **Bearbeiten** (**Umbenennen** bei einem Ordner) und **Löschen**.

Für alle Lesezeichen drücke **Menü** (⋯) → **Lesezeichen** oder gehe zu [Lesezeichen](/browser?panel=bookmarks). Der Bereich hat zwei Orte, **Lesezeichenleiste** und **Andere Lesezeichen**, und die Ordner darin lassen sich öffnen und schließen; jeder bleibt beim nächsten Öffnen des Bereichs so, wie du ihn verlassen hast.

![Der Bereich „Lesezeichen“: das Suchfeld, Neuer Ordner, Mit KI organisieren und die Ordner der Leiste und von Andere Lesezeichen](images/web-bookmarks.webp)

- **Lesezeichen durchsuchen** (das Feld ganz oben) findet ein Lesezeichen anhand seiner Wörter (siehe [Lesezeichen durchsuchen](/guide/web#search-your-bookmarks)).
- **Neuer Ordner** (oben) fügt der Leiste einen Ordner hinzu und fragt nach seinem Namen.
- **Mit KI organisieren** (die Funkeln-Schaltfläche oben, neben **Neuer Ordner**) sortiert deine Lesezeichen nach Thema in Ordner (siehe [Mit KI organisieren](/guide/web#organize-with-ai)).
- Zeige auf eine Zeile für **Nach oben verschieben**, **Nach unten**, **Bearbeiten** (**Umbenennen** bei einem Ordner) und **Löschen**.
  - Du kannst eine Zeile auch ziehen: auf die Mitte eines Ordners, um sie hineinzulegen, oder zwischen Zeilen, um sie dort einzuordnen. Ein Ordner kann nicht in sich selbst gelegt werden.
  - Beim Löschen eines Ordners wird zuerst nachgefragt, und sein Inhalt wird mitgelöscht.
- Die Adresse eines Lesezeichens beginnt mit http://, https://, file:// oder chrome-extension://. Du kannst bis zu 20.000 behalten.

### Lesezeichen durchsuchen

Oben im Bereich findet das Feld **Lesezeichen durchsuchen** Lesezeichen anhand jedes eingegebenen Worts in ihren Namen und Adressen (Groß- und Kleinschreibung sowie Akzente spielen keine Rolle) und Ordner anhand ihrer Namen. Solange im Feld Wörter stehen, zeigt der Bereich statt der Ordner **Ordner** (bis zu 20) und **Lesezeichen** (bis zu 200), und jedes Lesezeichen zeigt seine Website und wo es liegt, etwa „Lesezeichenleiste › Aus Chrome importiert › Recherche“.

- Klicke auf einen Ordner, um ihn zwischen deinen Ordnern zu sehen: Die Suche wird geleert, und der Ordner öffnet sich.
- Klicke auf ein Lesezeichen, um es zu öffnen; Strg+Klick (⌘+Klick auf einem Mac) öffnet es in einem neuen Tab.
- Zeige auf ein Lesezeichen für **Im Ordner anzeigen**, **Bearbeiten** und **Löschen**.
- Die **Eingabetaste** öffnet das erste gefundene Lesezeichen, und **Esc** leert die Suche.

### Mit KI organisieren

Bei vielen Lesezeichen sortiert die Funkeln-Schaltfläche **Mit KI organisieren** oben im Bereich, neben **Neuer Ordner**, sie nach Thema in Ordner. Du kannst auch im Suchfeld (Ctrl+K) nach „Lesezeichen mit KI organisieren“ suchen oder zu [Mit KI organisieren](/browser?panel=bookmarks&organize=1) gehen. Es öffnet **Deine Lesezeichen mit KI organisieren**, wo du wählst, wie:

- **Meine Ordner behalten** (zunächst gewählt): Deine Ordner und die Lesezeichen darin bleiben, wie sie sind. Lose Lesezeichen kommen in den passenden Ordner: einen von dir oder einen neuen.
  - Lose heißt direkt in **Andere Lesezeichen** oder in einem Ordner, der nur Lesezeichen sammelt, etwa „Aus Chrome importiert“ eines Imports und die darin liegenden Ordner „Andere Lesezeichen“ oder „Mobile Lesezeichen“ (das Hilfsmodell unterscheidet sie in jeder Sprache von deinen eigenen Ordnern).
  - Ein Sammelordner, den das Sortieren leert, wird entfernt (einer, der schon leer war, bleibt); kein anderer Ordner wird entfernt, umbenannt oder verschoben.
  - Neue Ordner kommen ans Ende von **Andere Lesezeichen** oder in einen deiner Ordner.
- **Neu beginnen**: Jedes Lesezeichen kommt in neue Ordner nach Thema in **Andere Lesezeichen**, und deine alten Ordner werden entfernt. Die neuen Ordner stehen nach Namen zuerst in **Andere Lesezeichen**, mit bis zu einer Ebene von Unterordnern; ein Ordner mit einem Lesezeichen, das das Modell nicht einordnen konnte, bleibt bestehen.

In beiden Fällen bleiben die in deiner Lesezeichenleiste angehefteten Websites (die eigenen Links der Leiste) an ihrem Platz.

**Was gesendet wird und an welches Modell.** Nur wenn du **Organisieren** drückst, gehen die Titel und Adressen deiner Lesezeichen (ohne das, was auf ein **?** oder **#** folgt) und die Namen deiner Ordner an das Hilfsmodell der App, das auch die Sitzungstitel und Memory-Notizen schreibt ([Einstellungen → Agenten → Modelle → Hilfsmodell](/settings?s=models&find=Helper%20model)).

- Bei Automatisch ist das Claude Haiku über Claude Code, sonst Codex, soweit du bei ihnen angemeldet bist, sonst eines deiner Custom-Modelle; ein eigenes Modell auf diesem Computer behält sie hier.
- Zu keinem anderen Zeitpunkt wird etwas gesendet. Wenn der Titel eines Lesezeichens privat ist, drücke die Schaltfläche nicht (oder richte ein Modell auf diesem Computer als Hilfsmodell ein).

Es arbeitet in zwei Schritten: Zuerst ermittelt es die Ordner, dann sortiert es die Lesezeichen jeweils zu 150 hinein; ein paar hundert Lesezeichen dauern ein bis zwei Minuten.

- Während der Arbeit steht oben im Bereich „Ordner werden ermittelt …“, dann „Lesezeichen werden sortiert … 150 von 412“ mit einem Balken und **Stoppen**, was nichts verändert.
- Wenn es fertig ist, steht dort, was getan wurde, etwa „412 Lesezeichen in 14 neue Ordner sortiert. 3 leere Ordner entfernt.“, und die Ordner werden geschlossen angezeigt, damit die neuen auf einen Blick lesbar sind.
- **Rückgängig machen** stellt jedes Lesezeichen wieder so her, wie es war, solange du deine Lesezeichen seitdem nicht geändert hast; das X schließt den Hinweis.
- Wenn es fehlschlägt, wird nichts geändert, und **Erneut versuchen** öffnet es noch einmal.

Agenten können deine Lesezeichen nicht für dich organisieren: Dein eigenes Surfen gehört dir allein. Frag einen, und er sagt dir, wo die Schaltfläche ist.

### Lesezeichen importieren

Unter **Importieren** im Bereich listet die App die Browser auf diesem Computer auf, die Lesezeichen haben, jeweils mit der Anzahl: Chrome (und Chrome Beta), Chromium, Edge, Brave, Vivaldi, Opera, Firefox und, nur auf einem Mac, Arc und Safari. Ein Browser mit mehreren Profilen wird für jedes Profil einmal aufgelistet, mit dem Namen des Profils.

Drücke bei einem auf **Importieren**, und seine Lesezeichen kommen in einen neuen Ordner am Ende der Lesezeichenleiste mit dem Namen „Aus Chrome importiert“ („Aus Chrome importiert (Work)“, wenn der Browser mehrere Profile hat).

- Die eigenen Ordner des Browsers bleiben erhalten: zuerst das, was in seiner Lesezeichenleiste war, dann seine anderen Lesezeichen, die mobilen und das Menü von Firefox als Ordner, benannt, wie dieser Browser sie nennt.
- Links, die keine Webseiten sind, etwa javascript:-Links, und leere Ordner werden ausgelassen.
- Firefox kann geöffnet bleiben.
- In der Desktop-App bietet auch die Willkommenstour es an, auf einer eigenen Seite, **Lesezeichen und Verlauf importieren?**, wenn Hydor andere Browser auf diesem Computer findet (siehe [Die Tour machen](/guide/app#take-the-tour)).

Wenn du die Seite Browser zum ersten Mal öffnest, Hydor andere Browser auf diesem Computer findet und dir der Import noch nicht angeboten wurde (die Seite der Tour zählt mit), fragt eine Leiste über der Seite „Lesezeichen und Verlauf aus Google Chrome und Firefox importieren?“ und nennt die gefundenen Browser.

- **Nein danke** schließt sie, und **Importieren …** öffnet den Bereich **Lesezeichen und Verlauf importieren** ([Lesezeichen und Verlauf importieren](/browser?panel=import)).
- Die Leiste erscheint nur bei diesem einen Besuch; der Bereich ist jederzeit unter dieser Adresse erreichbar, und das Suchfeld (Ctrl+K) findet ihn. Auch die Bereiche **Lesezeichen** und **Verlauf** haben unten **Importieren**.
- Der Bereich enthält den Hinweis „Lesezeichen kommen in einen neuen Ordner am Ende der Lesezeichenleiste, und der Verlauf wird zu deinem hinzugefügt. Alles bleibt auf diesem Computer.“, dann die Schalter **Lesezeichen** und **Verlauf** (beide an) und für jeden Browser (und jedes Profil) eine Zeile mit der Anzahl der Lesezeichen und Verlaufsseiten sowie **Importieren**, was das Eingeschaltete importiert, wie es die Seite der Tour tut.
- **Importiert** erscheint neben dem, was übernommen wurde, an beiden Stellen. Wenn nichts gefunden wird, steht dort „Auf diesem Computer wurde kein anderer Browser gefunden.“

Safari bewahrt seine Lesezeichen dort auf, wo macOS sie schützt.

- Solange du es nicht erlaubst, steht in seiner Zeile „Hydor darf die Lesezeichen von Safari nicht lesen: Erlaube es in Systemeinstellungen → Datenschutz & Sicherheit → Voller Festplattenzugriff“.
- Seine Zeile zeigt **Systemeinstellungen öffnen** statt **Importieren**: Das öffnet Systemeinstellungen → Datenschutz & Sicherheit → Voller Festplattenzugriff, wo du Hydor einschaltest (füge es mit **+** hinzu, falls es nicht aufgeführt ist).
- Wenn du zu Hydor zurückkehrst, prüft es erneut, und die Anzahl von Safari und **Importieren** erscheinen.
- Wenn es Safari weiterhin nicht lesen kann, ergänzt die Zeile „Erlaubt? macOS verlangt eventuell zuerst einen Neustart von Hydor: Beende Hydor und öffne es erneut.“

Um stattdessen eine Datei zu importieren, drücke **Aus einer Datei** und wähle eine Lesezeichendatei, die aus einem beliebigen Browser exportiert wurde (eine .html-Datei, bis zu 20 MB). Sie kommt in einen Ordner namens „Importierte Lesezeichen“.

### Lesezeichen exportieren

**Exportieren** unter **Importieren** speichert alle deine Lesezeichen als `bookmarks.html`, was Chrome, Firefox und Safari importieren können.

## Chrome-Erweiterungen

Im Tauri-Kandidaten ist **Hydor browser filters** Hydors fest integrierter, von der App verwalteter Helfer. Er startet mit dem eigenen Browser der App und hält private Helferseiten in ihrem eigenen Kontext. Für Erweiterungen, die du selbst installierst, gelten weiterhin die bisherigen Prüfungen und Regeln für privaten Zugriff. Der Lebenszyklus des Helfers ist angebunden; die vollständige integrierte Filterung wird noch fertiggestellt.

![Erweiterungszugriff vor der Freigabe für benannte Aufgabenprofile prüfen](images/web-extension-review.webp)

Hydor prüft die Signaturen heruntergeladener CRX2- und CRX3-Pakete vor der Installation. Bei einer ungültigen Signatur, einem geänderten Download oder einem beschädigten Paket bleibt die bisherige Erweiterung erhalten. Ein selbst geladener Ordner ist lokaler Quellcode, kein signiertes Store-Paket.

In der Tauri-Vorschau bleiben gespeicherte Erweiterungen und Einstellungen erhalten; alte Schalter erlauben jedoch keine Ausführung. Wähle unter **Erweiterungen** die Option **Zugriff prüfen**, prüfe die angeforderten Berechtigungen und wähle **Kopie genehmigen**. Aktiviere bei dieser Prüfung **Auch in den Browsern der Agenten**, um benannte Aufgabenprofile einzubeziehen. Nur die geprüfte feste Kopie wird ausgeführt; Änderungen am Quellordner brauchen eine neue Prüfung. Eine Genehmigung nur für deinen persönlichen Browser entzieht Aufgaben die Berechtigung, erhält aber die gespeicherte Einstellung. Schaltest du den Aufgabenzugriff aus, wird die Kopie aus laufenden Aufgabenprofilen entfernt; die Genehmigung bleibt für später erhalten. Ausschalten oder Entfernen der Erweiterung widerruft die Genehmigung überall. Beim Schließen eines Browserprofils gibt Hydor ihm Zeit, seinen Zustand zu speichern. Ein hängender Browser oder ein Sicherheitsfehler kann weiterhin einen sofortigen Stopp erfordern. Genehmigte Aufgabenkopien laufen auch, wenn der eigenständige Server kein Desktop-Fenster hat. Webclients melden sich weiterhin normal an; dadurch wird weder dein persönlicher Browser geöffnet noch der Tresor entsperrt.

Aufgabenerweiterungen benötigen ein vollständiges Chromium mit Sandbox und verwenden deinen vorhandenen benannten Profilordner. Browser ohne Profil und private Tabs bleiben ausgeschlossen. Die Aktivierung in deinem persönlichen Browser wartet weiterhin, solange übergebene Agenten-Tabs geöffnet sind. Prüfungen laufen nach fünf Minuten ab. Beim gestreamten Browsen öffnen sich Popup-Seiten in einem Tab. Freigegebene Erweiterungen zeigen Badge-Text und Tooltips für den ausgewählten normalen Tab. Beim Laden, in schlafenden oder privaten Tabs und während ein Agent steuert, bleiben Badges verborgen. Wenn du einen Tab auswählst, wird er auch in Chromium aktiv; das Lesen eines Badges wählt keinen Tab aus und löst keine Erweiterungsaktion aus.

Dein eigener Browser kann Chrome-Erweiterungen ausführen: einen Passwortmanager, einen Dunkelmodus, einen Übersetzer. Drücke **Menü** (⋯) → **Erweiterungen** oder gehe zu [Erweiterungen](/browser?panel=extensions). Erweiterungen laufen im eigenen Browser der Desktop-App. Anderswo bewahrt das Panel sie auf und weist darauf hin („Erweiterungen laufen im eigenen Browser der Desktop-App. Sie werden hier gespeichert und dort ausgeführt.“). Eine Erweiterung läuft mit deinen Anmeldungen und kann die Seiten lesen, für die sie Zugriff anfordert. Füge deshalb nur Erweiterungen hinzu, denen du vertraust.

### Eine Erweiterung hinzufügen

- **Aus dem Chrome Web Store**: Füge den Link der Erweiterung (eine Adresse von chromewebstore.google.com oder chrome.google.com/webstore) oder ihre ID (32 Buchstaben von a bis p) unter **Aus dem Chrome Web Store** ein und drücke **Hinzufügen**.
  - Oder öffne die Seite der Erweiterung in deinem eigenen Browser und drücke in der oberen Leiste **Zu Hydor hinzufügen**.
  - Die App lädt sie aus dem Chrome Web Store herunter (eine Anfrage an Google) und behält ihre Web-Store-ID.
- **Aus einem Ordner**: Drücke **Ordner auswählen** (in der Desktop-App) oder gib den Pfad des Ordners ein (anderswo: ein Ordner auf dem Computer, auf dem die App läuft). Das gilt für eine entpackte Erweiterung mit einer manifest.json. Sie wird dort verwendet, wo sie liegt, und nicht kopiert, sodass Änderungen eines Entwicklers sichtbar werden.
- **Aus deinen anderen Browsern**: Die Erweiterungen, die in Chrome, Edge, Brave und anderen Chromium-basierten Browsern auf diesem Computer installiert sind, werden mit je einem Kästchen aufgelistet. Hake die gewünschten an und drücke **Importieren**. Bereits vorhandene sind mit „Schon hier“ gekennzeichnet, im anderen Browser ausgeschaltete mit „Dort aus“.

Erweiterungen werden nicht von selbst aktualisiert. Füge eine Erweiterung erneut aus dem Chrome Web Store hinzu, um die neueste Version zu erhalten; sie ersetzt die alte.

### Eine Erweiterung deaktivieren oder entfernen

Jede Erweiterung im Panel zeigt ihr Symbol, ihren Namen und ihre Version sowie einen Schalter zum Ein- und Ausschalten. **Entfernen** löscht sie (die eigenen Dateien eines Ordners bleiben erhalten). **Optionen** öffnet ihre Optionsseite in einem Tab.

Hat eine Erweiterung eine Schaltfläche in der Symbolleiste, erscheint sie rechts neben der Adressleiste, solange die Erweiterung eingeschaltet und angeheftet ist. Mit einem Klick öffnest du ihr Popup unter der Schaltfläche. Ein Badge darauf, eine Zahl oder ein paar Buchstaben, zeigt, was die Erweiterung meldet.

Erweiterungen, die du nicht angeheftet hast, haben keine eigene Schaltfläche und befinden sich hinter den anderen in der Schaltfläche **Erweiterungen** (dem Puzzleteil). Sie erscheint, solange mindestens eine Erweiterung eingeschaltet ist.

- **Eine Erweiterung über das Menü verwenden**: Drücke **Erweiterungen** und klicke auf den Namen einer Erweiterung, um sie zu verwenden, so als würdest du ihre Schaltfläche anklicken. Auch eine Erweiterung ohne eigene Schaltfläche in der Symbolleiste ist aufgelistet: Ihr Name öffnet ihre Optionsseite, falls sie eine hat.
- **Anheften oder lösen**: Die Pinnnadel neben einer Erweiterung in diesem Menü (**In der Symbolleiste anheften** oder, wenn sie angeheftet ist, **Von der Symbolleiste lösen**) blendet ihre Schaltfläche in der Symbolleiste ein oder aus. Die Nadel leuchtet, solange die Erweiterung angeheftet ist. Das Anheften betrifft nur die Symbolleiste: Die Erweiterung läuft in beiden Fällen weiter.
- **Mehr für eine Erweiterung**: Das **⋮** daneben bietet **Optionen** (wenn sie eine Optionsseite hat), **Deaktivieren** und **Entfernen**, was vorher nachfragt.
- **Erweiterungen verwalten** am Ende des Menüs öffnet das Panel.
- **Klicke mit der rechten Maustaste auf eine Schaltfläche** in der Symbolleiste, um ein kleines Menü mit ihrem Namen zu sehen, danach **Optionen** (wenn sie eine Optionsseite hat), **Lösen**, **Entfernen** und **Erweiterungen verwalten**.
- **In der Symbolleiste anheften** ist auch ein Schalter im Panel, unter jeder eingeschalteten Erweiterung, die eine Schaltfläche hat.

Eine neue Erweiterung ist zunächst angeheftet. Erweiterungen, die du aus Chrome importierst, behalten ihre Anheftungen von dort: Was du in Chrome angeheftet hattest, ist auch hier angeheftet, die anderen befinden sich im Menü **Erweiterungen**. Ein Klick auf eine Erweiterung, die in diesem Browser nicht läuft, weist darauf hin („… läuft in diesem Browser nicht“).

**Auch in den Browsern der Agenten** ist zunächst ausgeschaltet. Wenn du es einschaltest, läuft die Erweiterung auch in den Browsern der Agenten, die Anmeldungen behalten, also solchen mit einem Profil (siehe [Anmeldungen mit Profilen behalten](/guide/web#keep-sign-ins-with-profiles)), und nur dort. Browser, die frisch starten, erhalten nie Erweiterungen. (Auf einem Server laden ein Chromium oder Chrome for Testing sie; Google Chrome tut das nicht mehr.)

### Was nicht funktionieren könnte

Der Browser der Desktop-App bietet das meiste von dem, was Chrome Erweiterungen bietet.

Das funktioniert:

- Inhalte, die eine Erweiterung zu Seiten hinzufügt, Popups, Optionsseiten, gespeicherte Einstellungen, Nachrichten, Badges, Benachrichtigungen (als System-Benachrichtigungen angezeigt) und Alarme.
- Was eine Erweiterung mit deinen Tabs macht: Sie sieht den Tab, auf dem du bist, sowie Adresse und Titel der Seiten, die sie lesen darf. Sie öffnet Tabs (im Vordergrund, wie in Chrome), wechselt zu ihnen, schließt sie und bekommt mit, wenn sie laden oder sich ändern.
- Ihre Downloads werden wie deine gespeichert, sie liest und setzt die Cookies der Seiten, die sie nutzen darf, die Hintergrundseiten, die sie für sich selbst erstellt (offscreen), laufen, und ihr Seitenpanel öffnet sich unter ihrer Schaltfläche, so wie ein Popup.

Das funktioniert unter Umständen nicht: Anfragen blockieren oder ändern (worauf viele Werbeblocker angewiesen sind), Anmeldung mit einem Konto, Verlauf und Lesezeichen des Browsers, Tab-Gruppen, Tastenkürzel einer Erweiterung und die Einträge, die eine Erweiterung zum Kontextmenü hinzufügt (angenommen, aber nie angezeigt).

Die Zeile der Erweiterung nennt, was davon sie anfordert, etwa so: „Einige Teile funktionieren hier möglicherweise nicht: Anfragen blockieren oder ändern, Anmeldung mit einem Konto“. Das richtet sich nach dem, was die Erweiterung anfordert, daher kann sie trotzdem gut funktionieren.

## Eine Seite an einen Agenten übergeben

Ein Agent bekommt nie deinen eigenen Browser. Du kannst ihm eine einzelne Seite daraus geben, auf zwei Arten (ein [privater Tab](/guide/web#private-tabs) kann nicht übergeben werden: **Fragen** ist dort ausgegraut, und die App verweigert die Kopie seiner Seite):

| | **Fragen** | **Erledigen** |
|---|---|---|
| Was der Agent bekommt | Eine Kopie der Seite zum Lesen | Einen Tab zum Arbeiten |
| Kann er die Seite anfassen? | Nein: Er liest die Kopie | Ja, nur auf dieser Website |
| Deine Anmeldungen | Nicht sichtbar | Werden auf dieser Website verwendet |

Beides findest du unter **Fragen** in der Leiste, was die Spalte neben der Seite mit einem Schalter **Fragen** oder **Erledigen** öffnet (siehe [Neben der Seite fragen](/guide/web#ask-beside-the-page)). Beides funktioniert auf der Seite einer Website. Das Feld in der Leiste macht beides mit dem, was du eintippst, je nachdem, wie der Schalter steht: Seine Zeile **Zu dieser Seite fragen: „…“** wird zu **Auf dieser Seite erledigen: „…“**, solange **Erledigen** gewählt ist.

### Zu dieser Seite fragen

Der Agent bekommt eine Kopie der Seite, eine Datei mit Titel, Adresse, dem, was du darauf markiert hattest, und ihrem lesbaren Text (bis zu 200.000 Zeichen). Eine neue Sitzung startet mit deiner Frage, mit dem Agenten und dem Modell, die die Startseite zuletzt verwendet hat. Die Antwort erscheint in der Spalte neben der Seite, und **Als Sitzung öffnen** bringt dich dorthin.

Der Agent kann die Seite nicht anfassen und deine Anmeldungen nicht sehen: Er liest die Kopie. Lass die Seite zuerst fertig laden, denn die Kopie ist das, was der Tab jetzt zeigt.

### Auf der Seite erledigen

Ist bei „Fragen“ **Erledigen** gewählt, fragt die Spalte „Was soll ein Agent auf dieser Seite tun?“ und sagt, was der Agent bekommt. Wähle mit der Agenten-Schaltfläche **Claude Code** oder **Custom** (nur diese beiden lassen sich auf den Browser beschränken; die App lehnt die anderen ab) und drücke **Erledigen lassen**. Wörter, die du auf der Seite mit **Einen Agenten dazu fragen** markiert hast, oder ein Bild aus **Zu diesem Bild fragen** gehen mit der Anfrage mit. Der Agent bekommt:

- **Einen eigenen Tab** im Browser, der deine Anmeldungen behält, geöffnet unter der Adresse deiner Seite: Er ist dort als du angemeldet. Dein eigener Tab bleibt, wo er ist.
- **Nur diese Website**: Seiten anderswo öffnen sich für ihn nicht. Bei einer Seite auf diesem Computer gilt nur diese Adresse.
- **Nur den Browser**: keine Befehle, keine Dateien, keine Websuche, keine anderen Apps, kein Memory und keine Subagenten. Eine solche Sitzung lässt sich nicht in einem anderen Agenten fortsetzen, und ein Fork davon bleibt auf den Browser beschränkt.
- **Einen Stopp vor dem Senden**: Er fragt, wie oben beschrieben, bevor er eine Schaltfläche drückt, die etwas sendet, postet, löscht oder überweist, und ihm ist gesagt, dass er dich fragen soll, wenn er unsicher ist (siehe [Schaltflächen, die senden, posten oder löschen](/guide/web#buttons-that-send-post-or-delete)). Bezahlen bleibt wie immer deine Sache.

Die erste Nachricht an den Agenten sagt ihm, dass deine Seite in seinem Browser geöffnet ist und dass er dort allein arbeitet. Der Browser muss in den Einstellungen eingeschaltet sein (**Ein Browser für Agenten**). Nachdem du **Erledigen lassen** gedrückt hast, erscheint der Tab des Agenten anstelle der Seite, mit seiner Unterhaltung daneben (siehe [Agenten bei der Arbeit](/guide/web#agents-at-work)).

Zurück in deinen Tabs zeigt „Fragen“ für diesen Tab die Unterhaltung, mit **Sieh bei der Arbeit zu** (der Tab des Agenten erscheint wieder), **Als Sitzung öffnen** und **Neue Anfrage**.

### Die Seite zurückholen

Bei einem Browser eines Agenten, der deine Seite bekommen hat, zeigt das Panel über seinem Nachrichtenfeld „Dein Tab von example.com“ mit **Zurückholen**, ebenso die Leiste, während du zusiehst. Drücke darauf, um den Tab des Agenten zu schließen und die Seite als neuen Tab von dir im Vordergrund zu öffnen. Dem Agenten wird mitgeteilt: „Ich habe die Seite zurückgeholt: Sie gehört wieder mir“.

Sein Browser schließt sich mit seinem letzten Tab und sonst so, wie es bei jeder Sitzung geschieht, wenn die Sitzung endet (siehe [Wenn sich der Browser schließt](/guide/web#when-the-browser-closes)).

## Agenten bei der Arbeit

Solange ein Agent einen Browser geöffnet hat, listet die Tab-Spalte ihn unter **Agenten bei der Arbeit** auf, eine Zeile für jeden, mit dem Titel der Sitzung und dem, was er gerade tut („Klickt auf „Anmelden““, „Wartet auf dich“, „Du steuerst: Der Agent wartet“). Die Liste wird laufend aktualisiert, und dieser Bereich fehlt, wenn kein Agent einen Browser geöffnet hat.

Klicke auf eine Zeile, um diesen Browser anstelle der Seite zu sehen (oder klicke mit der rechten Maustaste darauf und wähle **Neben dieser Seite ansehen**, um deine eigene Seite daneben zu behalten: siehe [Geteilte Ansicht](/guide/web#split-view)):

- Die Seite erscheint mit den Fragen des Agenten darüber, wie unter [Übernehmen, um dich anzumelden, eine Prüfung zu lösen oder zu bezahlen](/guide/web#take-over-to-log-in-solve-a-check-or-pay), und mit einem Ring darum: gelb, solange er auf dich wartet, blau, solange du steuerst.
  - Das Feld zeigt einen Chip mit dem Agenten und dem Titel der Sitzung (sein **×**, **Zurück zu deinen Tabs**, führt zurück) sowie die Adresse des Tabs des Agenten.
- Die Leiste hat **Stoppen**, solange der Agent arbeitet, **Übernehmen** (oder **An Agenten zurückgeben**, wenn du steuerst), **Zurückholen** für eine Seite, die du ihm übergeben hast, und **Sitzung öffnen**. In der Desktop-App klickst du in seine Seite, um sie selbst zu benutzen; der Agent wartet.
- Die Spalte rechts zeigt die Unterhaltung der Sitzung live, mit ihrem Nachrichtenfeld: Sieh ihm bei der Arbeit zu, antworte ihm oder schicke ihm eine Nachricht. **Sitzung öffnen** und **×** befinden sich oben darin.

## Browser einrichten

Öffne [Einstellungen → Funktionen → Browser](/settings?s=browser) („Ein Webbrowser, den Agenten nutzen und den du beobachten und übernehmen kannst“).

![Einstellungen → Browser: der Schalter für den Browser der Agenten, Chromium, die Limits und die Profile](images/web-agent-browser.webp)

### Ein Browser für Agenten

[Ein Browser für Agenten](/settings?s=browser&find=A%20browser%20for%20agents) ist der Schalter neben dem Titel des Abschnitts. Er schaltet den Browser für alle Agenten ein oder aus. Er ist von selbst eingeschaltet, sobald ein Chromium gefunden wird, und lässt sich erst einschalten, wenn eines vorhanden ist. Ist er ausgeschaltet, bekommen Agenten die Werkzeuge des Browsers nicht. Jeder Agent hat außerdem einen eigenen Schalter **Nutze einen Browser** unter [Was er nutzen darf](/guide/agents#what-it-may-use): Ein Agent, bei dem er ausgeschaltet ist, bekommt die Werkzeuge des Browsers nicht, egal was hier eingestellt ist.

### Chromium

[Chromium](/settings?s=browser&find=Chromium) zeigt das verwendete Chromium mit seiner Version, und in seinem (i), wo es liegt. Die App wählt in dieser Reihenfolge:

1. In der Desktop-App: **Der eigene Browser der Desktop-App**.
2. Ein Chrome oder Chromium, das auf diesem Computer installiert ist.
3. Eines, das sie heruntergeladen hat.
4. Eines, das Playwright (ein Werkzeug zum Testen von Browsern) installiert hat.

Werden mehrere gefunden, kannst du in einer Auswahl wählen: **Beste verfügbare Variante** oder ein bestimmtes Chromium.

Der eigene Browser der Desktop-App braucht keinen Download und hat keinen Pfad, der angezeigt werden könnte. Solange er verwendet wird, steht in der Zeile „Seiten werden im Fenster der App angezeigt.“, und **Chrome herunterladen** und **Ein Fenster anzeigen** werden nicht angezeigt, da beides für ihn keine Bedeutung hat. Wählst du ein anderes Chromium, kommen sie zurück. Die Browser-Seite (dein eigener Browser) nutzt dieselbe Engine.

Wird keines gefunden, sagt die Zeile das und bietet an, Chrome for Testing (etwa 170 MB) in den Datenordner der App herunterzuladen: Drücke **Chrome herunterladen**; ein Balken zeigt den Fortschritt, und wenn es fehlschlägt, nennt die Zeile den Grund. Die Schaltfläche bleibt, solange keine heruntergeladene Kopie existiert, auch wenn ein anderes Chromium gefunden wurde.

Wenn die Sandbox von Chrome selbst (die Wand zwischen Seiten und dem Rest des Computers) auf diesem Computer nicht laufen kann, weist ein Hinweis darauf hin. Seiten können das Netzwerk dieses Computers trotzdem nicht erreichen, aber beschränke Profile auf die Websites, die du brauchst.

### Ein Fenster anzeigen

[Ein Fenster anzeigen](/settings?s=browser&find=Show%20a%20window) ist zunächst ausgeschaltet: Der Browser läuft unsichtbar, und du schaust ihm in der App zu. Eingeschaltet öffnet er zusätzlich ein Fenster auf dem Bildschirm dieses Computers. Die Headless-Shell von Playwright (ein Chromium ohne Fenster) kann kein Fenster anzeigen, deshalb bleibt der Schalter damit ausgeschaltet. Die Änderung gilt, wenn der Browser das nächste Mal startet. Der Schalter fehlt, solange der eigene Browser der Desktop-App verwendet wird.

### Seiten von diesem Computer und seinem Netzwerk fernhalten

[Seiten von diesem Computer und seinem Netzwerk fernhalten](/settings?s=browser&find=Keep%20pages%20off%20this%20machine%20and%20its%20network) ist zunächst eingeschaltet. Seiten können weder diesen Computer noch private Adressen in seinem Netzwerk (Router, Drucker, diese App) erreichen, weder über eine direkte Verbindung noch über einen Websitenamen, der später zu einer solchen Adresse führt: Jede Verbindung läuft über eine Kontrollstelle der App.

Eine Sitzung kann ihren eigenen Dev-Server trotzdem öffnen, sobald du es erlaubst (siehe [Einer Sitzung erlauben, eine Website auf diesem Computer oder in deinem Netzwerk zu öffnen](/guide/web#let-a-session-open-a-site-on-this-computer-or-your-network)). Ausgeschaltet können Seiten dein Netzwerk erreichen, aber Hydor selbst bleibt tabu.

### Screenshots für Modelle, die Bilder sehen

[Screenshots für Modelle, die Bilder sehen](/settings?s=browser&find=Screenshots%20for%20models%20that%20see%20images) ist zunächst eingeschaltet: Agenten, deren Modell Bilder sieht, können die Seite mit eingezeichneten nummerierten Kästchen betrachten. Modelle, die nur Text lesen, bekommen die Seite immer als Text; ist der Schalter aus, gilt das für alle Modelle.

### Vor dem Senden auf angemeldeten Websites fragen

[Vor dem Senden auf angemeldeten Websites fragen](/settings?s=browser&find=Ask%20before%20sending%20on%20signed-in%20sites) ist zunächst eingeschaltet. Bevor ein Agent auf einer Website, bei der er angemeldet ist, etwas sendet, veröffentlicht, löscht oder überweist, wirst du gefragt (siehe [Schaltflächen, die senden, veröffentlichen oder löschen](/guide/web#buttons-that-send-post-or-delete)). Ausgeschaltet drücken Agenten solche Schaltflächen ohne Nachfrage, auf Websites, bei denen ein Profil angemeldet ist, und auf einer Seite, die du ihnen übergeben hast. Zahlungen werden in beiden Fällen weiterhin gestoppt.

### Websites: nur diese, nie diese

Unter [Websites](/settings?s=browser&find=Sites) gelten zwei Listen für den Browser jeder Sitzung, eine Website pro Zeile, wie example.com (ihre Subdomains zählen mit):

- **Nur diese Seiten**: Enthält die Liste Einträge, öffnet der Browser Seiten nur auf diesen Websites. Leer bedeutet jede Website.
- **Diese Websites ausschließen**: Von diesen Websites wird nichts geladen.

**Websites speichern** erscheint neben dem Titel der Gruppe, sobald du etwas änderst: Drücke es. Du kannst ganze Adressen einfügen: Die App behält nur die Website („https://www.example.com/page“ wird zu example.com). Jede Sitzung kann in ihrem Browsermenü eigene hinzufügen (**Websites für diese Sitzung**).

### Anmeldungen mit Profilen behalten

Ein Profil ist ein eigener Browserordner, der Anmeldungen zwischen Sitzungen behält, sodass Agenten auf Websites arbeiten können, bei denen du angemeldet bist, ohne dass dein Passwort sie je erreicht. Dein eigenes Chrome-Profil wird nie verwendet. Unter [Profile](/settings?s=browser&find=Profiles):

1. Drücke **Neues Profil**, gib ihm einen Namen (z. B. Arbeit oder Einkauf) und drücke **Hinzufügen**.
2. Ein Fenster öffnet sich: „Bei Websites anmelden · Arbeit“. Gib eine Website ein, bei der du dich anmelden willst, z. B. github.com/login, und drücke **Öffnen**.
3. Klicke und tippe auf der Seite wie in jedem Browser (auf einem Smartphone öffnet **Tastatur** deine Tastatur) und melde dich an. Öffne weitere Websites auf dieselbe Weise.
4. Schließe das Fenster, wenn du fertig bist. Die Anmeldungen bleiben im Profil.

Um es zu verwenden, öffne den Browser einer Sitzung, dann **Browseroptionen** (⋯) → wähle das Profil unter **Profil**. Mit der Auswahl wird der Browser geschlossen; er öffnet sich beim nächsten Mal, wenn der Agent oder du ihn öffnest, angemeldet wieder, und das Panel zeigt den Namen des Profils. Sitzungen mit demselben Profil teilen seine Anmeldungen.

Jedes Profil in der Liste hat **Bei Websites anmelden** (um sich bei weiteren anzumelden) und ein Menü **⋯** mit **Umbenennen** und **Löschen**; Letzteres löscht auch seine Anmeldungen und alles, was der Browser dafür gespeichert hat, und schließt die Browser, die es verwenden. Gibt es noch keine Profile, steht in der Liste, dass der Browser jeder Sitzung neu beginnt und nirgends angemeldet ist.

### Dein eigenes Surfen

In der Desktop-App hat [Einstellungen → Browser](/settings?s=browser) außerdem eine Gruppe **Dein eigenes Surfen** („Die Browser-Seite: Seiten, die du selbst nutzt und die Agenten nie bekommen“). Anderswo wird die Gruppe nicht angezeigt. Sie enthält:

- eine Zeile [Standardbrowser](/settings?s=browser&find=Default%20browser) („Hydor ist dein Standardbrowser“ oder „Ein anderer Browser ist dein Standardbrowser“, mit **Als Standard festlegen**: siehe [Hydor zu deinem Standardbrowser machen](/guide/web#make-hydor-your-default-browser));
- drei Zeilen, die die Panels der Browser-Seite öffnen: [Lesezeichen](/settings?s=browser&find=Bookmarks) („Deine, zusammen mit denen der anderen Browser auf diesem Computer“), [Erweiterungen](/settings?s=browser&find=Extensions) („Chrome-Erweiterungen in der Desktop-App“) und [Browsereinstellungen](/settings?s=browser&find=Browser%20settings) („Startseite, Suchmaschine, Übersetzung, dunkle Seiten, Werbeblocker, Verlauf und Löschen dessen, was er gespeichert hat“).

Siehe [Lesezeichen](/guide/web#bookmarks), [Chrome-Erweiterungen](/guide/web#chrome-extensions) und [Browsereinstellungen](/guide/web#browser-settings).

## Agenten deinen Computer nutzen lassen

In der Desktop-App können Agenten auf einem Mac, unter Windows und unter Linux auch den Computer selbst nutzen, wie eine Person davor: Sie sehen seinen Bildschirm und benutzen Maus und Tastatur, in jeder App (Notizen oder Kalender auf einem Mac, Editor oder Excel unter Windows, Dateien unter Linux, eine App, die der Browser nicht erreichen kann). Für Websites bleiben sie beim Browser, der schneller und sicherer ist.

Computer Use ist zunächst ausgeschaltet. Jeder Agent hat außerdem einen eigenen Schalter **Nutze den Computer** unter [Was er nutzen darf](/guide/agents#what-it-may-use): Ein Agent, bei dem er ausgeschaltet ist, kann den Computer nicht nutzen, auch wenn Computer Use eingeschaltet ist.

![Einstellungen → Computer Use: der Schalter, die zwei macOS-Berechtigungen und der Hinweis zum Stoppen eines Agenten](images/web-computer.webp)

Unter macOS verwenden wiederholte Anfragen denselben Eingabehelfer. Wenn die Verbindung geschlossen wird, beendet er sich sauber. Stopp unterbricht weiterhin die laufenden Aktionen.

Jedes Programm, das die App ausführt, kann es nutzen: Claude Code, Codex, Custom, Antigravity CLI, Grok Build und andere Agenten, die ACP sprechen, soweit ihr Programm die Werkzeuge der App übernimmt und ihrem Modell deren Bilder zeigt.

Ein Custom-Modell, das keine Bilder sieht, bekommt jeden Screenshot vom Hilfsmodell in Worten beschrieben, einschließlich dessen, wo auf ihm jede Schaltfläche, jedes Feld und jeder Link ist, damit es weiß, wohin es klicken muss (dafür braucht es ein Hilfsmodell, das Bilder sieht: siehe [Bilder für Modelle, die nicht sehen](/guide/custom#images-for-models-that-dont-see)).

### Computer Use einschalten

Öffne [Einstellungen → Funktionen → Computer Use](/settings?s=computer) („Agenten sehen deinen Bildschirm und benutzen Maus und Tastatur, in der Desktop-App“) und schalte den Schalter [**Computer Use**](/settings?s=computer&find=Computer%20use) neben dem Titel des Abschnitts ein. Dann, je nach System:

- **Auf einem Mac** gibst du Hydor die zwei Berechtigungen von macOS.
  - Drücke neben [**Barrierefreiheit**](/settings?s=computer&find=Accessibility), der Berechtigung von macOS zur Nutzung von Maus und Tastatur, auf **Erlauben…**. macOS fragt, ob Hydor diesen Computer steuern darf, und seine Systemeinstellungen öffnen sich unter **Datenschutz & Sicherheit → Bedienungshilfen**: Schalte dort **Hydor** ein.
  - Drücke neben [**Bildschirmaufzeichnung**](/settings?s=computer&find=Screen%20Recording), der Berechtigung von macOS zum Sehen des Bildschirms, auf **Erlauben…** und schalte **Hydor** unter **Bildschirmaufzeichnung** ein (**Bildschirm- & Systemaudioaufnahme** unter macOS 15).
  - Wenn macOS verlangt, Hydor zu beenden und neu zu öffnen, tu es: Laufende Agenten arbeiten weiter.
  - Eine von macOS erteilte Berechtigung zeigt **Erlaubt** und bleibt bei App-Updates erhalten.
  - Wenn die Systemeinstellungen **Hydor** als eingeschaltet zeigen, die Einstellungen aber weiterhin **Erlauben…** anzeigen, stammt dieser Schalter aus einer früheren Version (vor 0.28.1 brauchte jedes Update die Berechtigungen erneut): Drücke **Erlauben…**, wodurch er zurückgesetzt wird, und schalte **Hydor** noch einmal ein.
- **Unter Windows** musst du nichts erlauben. Programme, die als Administrator laufen, sind für den Agenten unerreichbar, ebenso der Bildschirm, solange er gesperrt ist.
- **Unter Linux** funktioniert es auf einem X11-Desktop (Xorg) mit Python 3, das fast jedes System hat.
  - Ein Desktop mit Wayland, wie GNOME und KDE es heute auf den meisten Systemen sind, lässt keine App den Bildschirm der anderen sehen oder deren Maus und Tastatur benutzen: Der Abschnitt sagt das und erklärt, wie du dich stattdessen in einer X11-Sitzung anmeldest (unter Ubuntu das Zahnrad auf dem Anmeldebildschirm → **Ubuntu on Xorg**).

Wenn etwas verhindert, dass Computer Use auf diesem Computer funktioniert, sagt der Abschnitt was, in einem gelben Kasten an seinem Anfang (bei ausgeschaltetem Schalter weist ein Hinweis darauf hin, dass Agenten diesen Computer nicht nutzen können). Der Abschnitt ist überall in den Einstellungen vorhanden, aber nur die Desktop-App kann das: Anderswo steht das dort.

### Was Agenten auf deinem Computer tun

Wenn ein Agent in einer Sitzung zum ersten Mal den Computer will, fragt eine Karte in der Unterhaltung: „Den Agenten deinen Mac nutzen lassen?“ („deinen PC“ unter Windows, „deinen Computer“ unter Linux), mit **Für diese Sitzung erlauben** und **Nicht jetzt**. Die Sitzung wartet auf deine Antwort, und du bekommst eine Benachrichtigung. Sobald es erlaubt ist, kann der Agent:

- den Bildschirm ansehen (das Hauptdisplay, verkleinert; andere Displays werden nicht gezeigt);
- klicken, doppelklicken, rechtsklicken, ziehen, scrollen und den Zeiger bewegen;
- Text in jeder Sprache tippen und Tasten und Tastenkürzel drücken, wie ⌘C auf einem Mac oder Ctrl+C unter Windows und Linux;
- eine App über ihren Namen öffnen, so wie das Startmenü oder das Anwendungsmenü ihn zeigt.

Während ein Agent arbeitet, säumt ein Leuchten die Ränder deines Bildschirms, auf jedem Display, und ein Hinweis unten sagt „Ein Agent nutzt deinen Mac“ (deinen PC, deinen Computer) und „Drücke Esc zum Stoppen“.

- Klicks gehen hindurch, und es nimmt nie die Tastatur.
- Es ist nur für dich: Die Screenshots des Agenten zeigen es nie (es wird für den Moment einer Aufnahme ausgeblendet und kommt zurück).
- Unter Linux braucht es einen Desktop, der seine Fenster composited, wie GNOME, KDE, Xfce, Cinnamon und MATE; ohne einen gibt es kein Leuchten, und das Symbol im Infobereich zeigt weiterhin, dass ein Agent arbeitet.

### Sehen, wohin der Agent auf deinem Bildschirm zeigt

Der Agent bewegt deinen eigenen Mauszeiger, der klein und leicht zu verlieren ist. Deshalb umkreist, solange er arbeitet, ein großer Ring mit weichem Schein in den Farben des Leuchtens den Zeiger, mit einem **Agent**-Etikett daneben:

- Der Zeiger gleitet kurz zum Ziel, begleitet vom Ring.
- wo er klickt, breitet sich eine Welle aus (eine gestrichelte bei einem Rechtsklick, zwei bei einem Doppelklick), und solange er die Maustaste gedrückt hält (beim Ziehen), zieht sich der Ring zusammen und folgt dem Ziehen;
- die Wörter, die er tippt, und die Tasten, die er drückt (Ctrl+S, Enter), erscheinen kurz neben dem Etikett, und ein Scrollen zeigt seine Richtung mit Pfeilen.

Der Ring ist Teil des Leuchtens: Klicks gehen hindurch, er nimmt nie die Tastatur, die Screenshots des Agenten zeigen ihn nie, und unter Linux braucht er einen Desktop, der seine Fenster composited.

Wenn die nächsten Aktionen feststehen, etwa in ein Feld zu klicken und Text einzugeben, reicht ein Bildschirmfoto am Ende. Kann Hydor die geöffnete App nicht bestätigen, hält es vor der nächsten Aktion an.

Jeder Schritt erscheint in der Unterhaltung als Zeile mit einem kleinen Bild des Bildschirms danach: Klicke auf das Bild, um es groß zu sehen, und auf die Zeile, um die vollständige Antwort des Agenten zu sehen. Zeilen lassen sich auch per Tastatur öffnen; bei mehreren Aktionen steht ihre Anzahl dabei.

- Geöffnet markiert das Bild, wo der Schritt gehandelt hat: ein Ring, wo geklickt wurde (zwei bei einem Doppelklick, gestrichelt bei einem Rechtsklick), eine Linie entlang eines Ziehens, ein Pfeil, wo gescrollt wurde, nummeriert, wenn der Schritt mehrere Dinge getan hat.
- Die App behält die Bilder der letzten 200 Schritte jeder Sitzung; die von Sitzungen, die einen Monat unberührt blieben, verschwinden.

Agenten wird gesagt, dass sie hinsehen sollen, bevor sie handeln, für Websites den Browser nutzen und nie Passwörter, Kartennummern oder Codes eingeben, bezahlen, kaufen oder Geld senden sollen: Dafür halten sie an und bitten dich, es selbst zu tun. Jeweils eine Sitzung nutzt den Computer.

### Einen Agenten stoppen, der deinen Computer nutzt

Während ein Agent den Computer nutzt, sind das Leuchten und sein Hinweis zu sehen, das Symbol der App zeigt es an (auf einem Mac steht in der Menüleiste daneben „Agent nutzt deinen Mac“), und seine Sitzung zeigt über dem Nachrichtenfeld „Der Agent nutzt deinen Mac“ (deinen PC, deinen Computer). Um ihn sofort zu stoppen:

- drücke **Esc**, in jeder App (auf einem Mac geht auch **⌘⇧Esc**). Esc stoppt den Agenten nur, solange einer arbeitet, und wenn der Agent selbst Escape drückt, etwa um einen Dialog zu schließen, stoppt ihn das nicht;
- wähle **Stoppen** im Menü des App-Symbols: in der Menüleiste auf einem Mac, im Infobereich unter Windows, in der Systemleiste unter Linux;
- oder drücke **Stoppen** über dem Nachrichtenfeld der Sitzung oder in Einstellungen → Computer Use.

Das Stoppen beendet, was der Agent gerade tut, und nimmt die Erlaubnis jeder Sitzung zurück: Ein Agent, der den Computer wieder will, fragt erneut auf der Karte („Du hast den Agenten daran gehindert, deinen Mac zu nutzen. Weitermachen lassen?“). Das Ausschalten von **Computer Use** bewirkt dasselbe.

Im Tauri-Kandidaten nutzt **Computer → Stop** einen privaten Kanal zum eigenen Backend der App und wartet auf die Bestätigung, dass die Erlaubnis der Sitzungen widerrufen wurde. Auch beim Beenden des Backends wird sie widerrufen. Die Computersteuerung bleibt gesperrt, bis das native Overlay, die Berechtigungsprüfungen und die Prüfung der Stopptasten am Gerät fertig sind. Stop zieht auch offene Bestätigungskarten zurück und bricht Prüfungen oder Aktionen ab, die noch warten; eine späte Antwort stellt die Erlaubnis nicht wieder her. Die Terminals der Sitzungen laufen weiter. Tauri verlangt außerdem eine native Bestätigung, bevor Escape freigegeben oder das Overlay verborgen wird. Ohne Bestätigung wird die Computeraktion abgelehnt.

Die Tauri-Kandidatin liest jetzt den Status von Bedienungshilfen und Bildschirmaufnahme über ihren privaten Backend-Kanal. Eine Statusabfrage fragt nie nach Erlaubnis. Die vorhandenen Berechtigungsschaltflächen können nur diese beiden Rechte anfordern; Server ohne Fenster haben diesen Zugriff nicht. Eine unklare Bildschirmberechtigung wird als unbekannt gemeldet, nicht als erteilt. Systemdialoge und echte Computersteuerung müssen noch am Gerät geprüft werden; isolierte Tests simulieren Berechtigungen ohne Dialoge.

Stop wartet auch darauf, dass eine zwischen Werkzeugaufrufen gehaltene Taste losgelassen wird. Eine andere Sitzung kann die Eingabe erst nach der Bereinigung übernehmen. Schlägt sie fehl, meldet Stop einen Fehler und die nativen Stopptasten bleiben für einen erneuten Versuch aktiv. Die Bereinigung einer älteren Aktion kann die Eingabe einer neueren Sitzung nicht freigeben. Auch das Ende eines Turns, das Entfernen einer Sitzung oder das Abschalten der Computernutzung löst die Bereinigung aus.

## Einen Agenten fragen

- Warum wartet Tauri auf die ersten ausblendenden CSS-Regeln, bevor eine Seite ihre eigenen Skripte ausführt?

- Wie erlaube ich in einer Entwicklungsvorschau in Tauri Werbung und blockiere sie wieder?

- Wie melde ich mich mit einem Passkey in Tauris Browserfenster an?

- Warum folgen Adressleiste und Seitensuche dem Bereich, in den ich in Tauris geteilter Ansicht klicke?

- Wie ändere ich den Zoom oder exportiere eine Seite als PNG oder PDF in Tauri?

- Wie speichere ich eine Anmeldung über die Passwortleiste in Tauri oder verwerfe sie?
- Wo öffne ich meinen eigenen Browser in der Tauri-Vorschau, und welche Werkzeuge fehlen noch?
- Wie hält Tauri einen Browser-Tab an, ohne seine Seite neu zu laden?
- "Wie kann ich in einem Live-Bereich tippen, ohne einen anderen zu verändern?" (Wenn du die Steuerung hast, sendet jeder Bereich Eingaben nur an seinen eigenen Tab.)

- “Lass Naget Search an erster Stelle und nutze DuckDuckGo nur, wenn Naget Search ausfällt.”
- „Schalte SearXNG unter https://searx.example.org ein, setze es an die erste Stelle der Suchanbieter und teste es.“
- „Welche Seiten hast du für diese Antwort gelesen, aber nicht zitiert?“ (die Zeile **Quellen** zeigt es: **· 8 weitere gelesen** oder **9 Seiten gelesen · keine zitiert**)
- „Schalte DuckDuckGo für die Websuche aus.“
- „Gib Agenten standardmäßig 50 Suchergebnisse.“
- „Erlaube dem Browser nie, facebook.com oder tiktok.com zu öffnen.“
- „Zeige den Browser in einem Fenster auf diesem Computer und schalte seine Screenshots aus.“
- „Erstelle ein Browserprofil namens Shopping.“ (Das Anmelden auf Websites darin machst du selbst, unter Einstellungen → Browser.)
- „Wie übernehme ich die Passwörter, die ich in Chrome gespeichert habe?“ (Exportiere sie in Chromes **Passwortmanager** als Datei, dann **Importieren …** im Bereich **Passwörter**; danach bietet es an, die Datei in den Papierkorb zu legen.)
- „Können Agenten mein gespeichertes Passwort für mein Bibliothekskonto verwenden?“ (Nur wenn du für diese Anmeldung im Bereich **Passwörter** **Agenten dürfen es verwenden** einschaltest; dann geben sie es auf dieser Website über den Namen ein, ohne es je zu sehen.)
- „Wie prüfe ich, ob meine gespeicherten Passwörter von einem Datenleck betroffen waren?“ (**Auf Datenlecks prüfen** im Bereich **Passwörter**; Agenten sehen deine Passwörter nie, deshalb drückst du das selbst.)
- „Frag mich nicht mehr, bevor Agenten auf Websites, auf denen sie angemeldet sind, „Senden“ oder „Löschen“ drücken.“ (Das ist Einstellungen → Browser → Vor dem Senden auf angemeldeten Websites fragen; auf demselben Weg schaltest du es wieder ein.)
- „Ist der Browser meiner Agenten der eigene der Desktop-App oder ein Chromium?“
- „Wie frage ich nach dem Inhalt der Seite, ohne dass ein Agent sie bedienen kann?“ (Wähle **Fragen** in der Adressleiste und gib deine Frage ein. Der Agent bekommt eine Kopie der Seite. Mit **Delegieren** bekommt er einen eigenen Tab.)
- „Lass einen Agenten das Formular auf dieser Seite für mich ausfüllen.“ (**Fragen** in der Leiste, dann **Erledigen**; er bekommt einen eigenen Tab, auf dieser Website als du angemeldet, und fragt, bevor er etwas sendet.)
- „Wie suche ich direkt aus der Adressleiste auf YouTube oder Wikipedia?“ (Ein Suchkürzel: Tippe `yt` oder `wiki`, ein Leerzeichen und deine Wörter; unter **Browser-Einstellungen** → **Suchkürzel** fügst du eigene hinzu.)
- „Zeige Webseiten standardmäßig größer an und schalte die Rechtschreibprüfung aus.“ (**Browser-Einstellungen** → **Seiten** → **Seitenzoom** und **Rechtschreibung prüfen**)
- „Mach die Spalte neben der Seite breiter.“ (Ziehe ihren linken Rand; ein Doppelklick stellt die Breite wieder her.)
- „Auf welche Tasten reagiert mein Browser?“ (**Menü** → **Tastenkombinationen**)
- „Füge example.org/reports in einem Ordner namens Arbeit zu meiner Lesezeichenleiste hinzu.“
- „Wie ändere ich die Startseite, die Hydor nach der Anmeldung manchmal im Hintergrund lädt?“ (Unter **Browser** → **Menü** → **Einstellungen** kannst du deine Startseite oder Suchmaschine ändern. Agenten können beides nicht ändern.)
- „Wie erlaube ich in meinem Browser Werbung auf einer einzelnen Website?“ (Der Schalter **Werbung auf dieser Website blockieren** am Schild, ausgeschaltet.)
- „Wie lösche ich meinen Verlauf und meine Cookies?“ (**Browser-Einstellungen** → **Browserdaten löschen**; der Zeitraum gilt für den Verlauf, die dazu gehaltene Liste der Downloads und die KI-Unterhaltungen, nicht für Cookies und zwischengespeicherte Dateien.)
- „Warum schlägt die Adressleiste eine Seite vor, die ich besucht habe und die keines der eingetippten Wörter enthält?“ (Mit eingeschalteter Bedeutungssuche bietet sie auch Seiten zu dem an, was du eingetippt hast.)
- „Wie ordne ich meine Tabs in Gruppen, und was sendet „Tabs mit KI gruppieren“?“ (Rechtsklick auf einen Tab → **Zu Gruppe hinzufügen**; die KI-Schaltfläche sendet Tab-Titel und Adressen, ohne das, was auf ein ? oder # folgt, an das Hilfsmodell, nur wenn du sie drückst.)
- „Wie öffne ich einen geschlossenen Tab wieder?“ (**Strg+Umschalt+T**, oder **Zuletzt geschlossen** im Verlauf)
- „Wie hebe ich Wörter auf einer Seite hervor und finde sie wieder?“ (Markiere sie, Rechtsklick, **Hervorheben**; unter **Menü** → **Höhepunkte** findest du sie.)
- „Sag mir Bescheid, wenn auf dieser Seite Termine frei werden.“ (Das richtest du selbst ein: Rechtsklick auf die Seite oder ihre Wörter → **Diesen Teil beobachten …**, die Bedingung schreiben, **Beobachtung starten**; Agenten sehen deine Beobachtungen nie.)
- „Wie erfahre ich, wenn dieser Preis sinkt?“ (Rechtsklick auf den Preis → **Diesen Teil beobachten …** und „Preis unter 300 €“ schreiben; auf der Seite eines Shops erledigt das der Preis-Chip in der Adressleiste mit einem Klick.)
- „Wo sind meine Beobachtungen, und warum wartet eine?“ (**Menü** → **Beobachtungen**; eine, die deine Anmeldung braucht, wird nur geprüft, solange die Desktop-App geöffnet ist.)
- „Zeige pinterest.com nie in meinen Suchergebnissen und setze wikipedia.org an die erste Stelle.“ (Rechtsklick auf ein Ergebnis → **Diese Website nie anzeigen** oder **Diese Website zuerst anzeigen**, oder füge sie unter **Browser-Einstellungen** → **Suchergebnisse** hinzu; die Listen änderst du selbst, Agenten können das nicht.)
- „Warum stand in der Adressleiste 2 Notizen · Projekt X?“ (Die Seite liegt nah an zwei Notizen dieses Projekts; drücke den Chip, um zu sehen, an welchen, mit **Öffnen** und **Nicht nützlich**; es ist [Das hast du schon gesehen](/guide/web#youve-seen-this-before).)
- „Schalte den Chip ein, der mir sagt, wenn eine Seite zu meinen Notizen passt.“ (**Browser-Einstellungen** → **Seiten** → **„Das hast du schon gesehen“ anzeigen**; er ist zunächst aus und nur du kannst ihn einschalten, Agenten nicht.)
- „Zeige auf mail.example.com keine Treffer aus meinen Notizen mehr.“ (Am Schloss **Treffer aus meinen Sachen auf dieser Website anzeigen**, oder **Nicht auf dieser Website** in der Spalte; **Browser-Einstellungen** listet diese Websites auf.)
- „Warum steht in der Adressleiste 3 ausgeblendet?“ (Eine Ergebnisseite blendet 3 Ergebnisse von Websites aus, die du nie anzeigen wolltest; drücke den Chip, um sie abgedunkelt zu sehen.)
- „Kann ich die KI-Antworten von Google ausblenden?“ (**Browser-Einstellungen** → **Suchergebnisse** → **KI-Übersichten ausblenden**; Suchen aus der Adressleiste nutzen dann Googles Web-Filter.)
- „Sehen Agenten die Websites, die ich ausblende?“ (Nein: Ist **Blockierte Websites aus den Websuchen der Agenten ausnehmen** eingeschaltet, werden Ergebnisse dieser Websites weggelassen und ein Agent erfährt nur, wie viele es waren; er kann die Liste nicht lesen.)
- „Importiere meine uBlacklist-Liste.“ (**Browser-Einstellungen** → **Suchergebnisse** → **Importieren**, eine Website pro Zeile oder ein Match-Muster wie `*://*.example.com/*`)
- „Blockiert mein Browser YouTube-Werbung?“ (Ja, wenn **Werbung und Tracker blockieren** eingeschaltet ist: Die Seitenkorrekturen, die er ausführt, die von uBlock Origin, entfernen die Videowerbung von YouTube und werden etwa alle 8 Stunden aktualisiert.)
- „Woher kommen die Listen des Werbeblockers, und wie oft werden sie aktualisiert?“ (Von ihren Herausgebern, jede wird neu geholt, wenn sie abläuft: die schnellen Korrekturen von uBlock Origin etwa alle 8 Stunden, die anderen alle paar Tage; **Jetzt aktualisieren** unter **Browser-Einstellungen** → **Werbung** holt sie sofort.)
- „Warum sagt mir eine Website, dass ich einen Werbeblocker benutze, und was kann ich tun?“ (Manche Websites bemerken ihn; erlaube ihre Werbung mit dem Schalter **Werbung auf dieser Website blockieren**, ausgeschaltet, und die Seite lädt neu.)
- „Mach Hydor zu meinem Standardbrowser.“ (Das System entscheidet: Ein Mac fragt dich in einem Dialog, Windows öffnet die Seite „Standard-Apps“, unter Linux wird es mit xdg-settings gesetzt; du bestätigst es selbst, unter Einstellungen → Browser → Dein eigenes Surfen → Standardbrowser.)
- „Ist Hydor mein Standardbrowser?“ (Dieselbe Zeile sagt es.)
- „Warum hat sich ein Link aus meiner Mail in Hydor geöffnet?“ (Hydor ist der Standardbrowser: Links öffnen sich in einem neuen Tab der Browser-Seite und nie in einem privaten Tab.)
- „Wie erreiche ich, dass ich nicht mehr gefragt werde, ob Hydor mein Standardbrowser werden soll?“ (**Nicht mehr fragen** in der Leiste; es fragt ohnehin höchstens dreimal.)
- „Wie sehe ich, wie viel Werbung mein Browser blockiert hat?“ (Die Zahl am Schild gilt für diese Seite; klicke darauf, um zu sehen, was auf der Website insgesamt blockiert wurde, oder auf **Statistiken**, um den Bereich **Werbeblocker** mit den letzten 30 Tagen zu öffnen.)
- „Was habe ich letzten Monat ChatGPT zu meinem Sauerteig-Ansatz gefragt?“ (Es durchsucht die KI-Unterhaltungen, die du behältst; **Meine Unterhaltungen behalten** muss für diese Website eingeschaltet gewesen oder die Unterhaltungen müssen importiert worden sein.)
- „Behalte meine Claude-Unterhaltungen auf diesem Computer.“ (Das schaltest du selbst ein: das Schloss auf claude.ai oder **Browser-Einstellungen** → **KI-Seiten**.)
- „Wie bringe ich meine Notizen in eine Nachricht auf Gemini?“ (Schalte **Hinzufügen, was Hydor weiß** dafür ein, drücke den Chip neben der Adresse, hake Zeilen an und drücke **In das Feld einfügen**; abschicken tust du selbst.)
- „Was behält ein privater Tab, und was vergisst er?“ (Anmeldungen, Cookies und Websitedaten werden getrennt gehalten und vergessen, wenn der letzte private Tab geschlossen wird; seine Seiten stehen nicht im Verlauf; Downloads, Lesezeichen und das, was du speicherst, bleiben erhalten.)
- „Übersetze diese Seite ins Englische und übersetze japanische Seiten immer.“ (Die Übersetzen-Schaltfläche in der Adressleiste; **Immer übersetzen** findest du unter **Browser-Einstellungen** → **Übersetzung**; die Wörter der Seite gehen an das Hilfsmodell.)
- „Wie lese ich einen Artikel ohne Drumherum in größerer Schrift?“ (Die Buch-Schaltfläche in der Adressleiste, dann **Aa**.)
- „Mach diesen Artikel leichter lesbar, mit einfacheren Wörtern.“ (Rechtsklick auf die Seite → **Einfachere Wörter**, oder **Aa** in der Leseansicht; auch **Leicht lesbar**, **Leselineal** und **Schwierige Wörter erklären** sind dort; **Original anzeigen** bringt die Wörter zurück.)
- „Speichere dieses Paper mit seinem PDF in meinem Projekt Abschlussarbeit und zeige, wer es zitiert.“ (Der **Paper**-Chip in der Adressleiste: **In einem Projekt speichern**, **Zitiert von**)
- „Prüfe die Aussagen in diesem Artikel.“ (Rechtsklick auf die Seite → **Aussagen prüfen**; das drückst du selbst, denn es sendet den Text des Artikels an das Hilfsmodell und die Wörter jeder Aussage an deinen Suchanbieter.)
- „Warum steht bei einer Aussage Nicht genug Belege?“ (Eine Aussage gilt nur als Belegt mit wörtlichen Zitaten von zwei verschiedenen Websites; eine Website, Kopien des Artikels oder kein Zitat lassen sie bei Nicht genug Belege.)
- „Biete den Paper-Modus auf dieser Website nicht mehr an.“ (Rechtsklick auf den **Paper**-Chip → **Nie auf dieser Seite**; unter **Browser-Einstellungen** → **Seiten** nimmst du eine Website wieder von dieser Liste.)
- „Lege Tabs, die ich eine Stunde nicht angesehen habe, schlafen, aber nie meine Mail.“ (**Browser-Einstellungen** → **Seiten** → **Ungenutzte Tabs schlafen legen** und **Schlafen legen nach**; das Schloss der Mail-Website → **Diese Seite nie schlafen legen**.)
- „Wie zeige ich zwei Tabs nebeneinander an?“ (Rechtsklick auf einen Tab → **In geteilter Ansicht öffnen**, oder ziehe ihn an den Rand der Seite.)
- „Wie stelle ich eine Frage zu allen Tabs, die ich zu E-Bikes geöffnet habe?“ (Strg+Klick auf ihre Zeilen oder das Menü der Gruppe: **Zu diesen Tabs fragen** oder **Zu dieser Gruppe fragen**; die Kopien gehen nur an einen Agenten, wenn du fragst.)
- „Wie kopiere ich die Wörter aus einem Bild auf einer Webseite?“ (Rechtsklick darauf → **Text im Bild kopieren**; es wird auf diesem Computer gelesen.)
- „Kannst du den Hintergrund aus einem Bild entfernen, das ich auf einer Website sehe?“ (Rechtsklick darauf → **Hintergrund entfernen**, das machst du selbst in deinem Browser; ein Agent kann es für eine Datei in seiner Sitzung tun.)
- „Wie sehe ich, ob dieses Produkt woanders günstiger ist und was Besitzer darüber sagen?“ (Rechtsklick auf die Seite des Produkts → **Dieses Produkt prüfen**, das drückst du selbst in deinem Browser; Agenten können es nicht ausführen, und es sendet den Namen und die Zahlen des Produkts an deinen Suchanbieter und Textstellen an das Hilfsmodell.)
- „Erstelle Karten und ein Quiz aus diesem Artikel, damit ich ihn mir merke.“ (Rechtsklick auf die Seite → **Mich zu dieser Seite abfragen**, das drückst du selbst in deinem Browser; Agenten können es nicht ausführen, und es sendet den Text des Artikels an das Hilfsmodell.)
- „Erstelle Lernkarten aus meinen Hervorhebungen auf dieser Seite.“ (**Karten erstellen** in der Spalte **Höhepunkte**; die Wörter und Notizen der Hervorhebungen gehen an das Hilfsmodell.)
- „Wo wiederhole ich meine Karten, und wie oft kommen sie zurück?“ ([Lernen](/study): **Prüfung**; FSRS bringt jede Karte zurück, wenn du sie gleich vergessen würdest.)
- „Erinnere mich, wenn ich Karten zum Wiederholen habe.“ (**Einstellungen → Benachrichtigungen → Lernen → Karten zum Wiederholen**, dann die Uhrzeit; höchstens eine Mitteilung am Tag, und nur wenn mindestens 5 Karten warten.)
- „Zeige Webseiten dunkel an, außer eine Website.“ (**Menü** → **Dunkle Seiten**, dann das Schloss dieser Website → **Dunkle Seiten auf dieser Website**)
- „Kannst du diese Bewerbung anhand meines Lebenslaufs ausfüllen?“ (Rechtsklick auf das Formular → **Dieses Formular ausfüllen**; es antwortet aus deinem Profil, deinen Notizen und Dokumenten, sendet nie ab und überlässt Einwilligungen, Ausweisnummern, Gehalt und Ähnliches dir.)
- „Was sendet „Dieses Formular ausfüllen“, und an welches Modell?“ (**Was mitgeht** in seiner Spalte zeigt es genau.)
- „Biete „Dieses Formular ausfüllen“ auf dieser Website nicht mehr an.“ (**Nicht auf dieser Website** in seiner Spalte, oder das Schloss → **„Dieses Formular ausfüllen“ auf dieser Website anbieten**.)
- „Wie lade ich alle auf dieser Seite verlinkten PDFs auf einmal herunter?“ (Rechtsklick auf die Seite → **Alles herunterladen …**, nur **PDF** eingeschaltet lassen, dann **Herunterladen**.)
- „Wie bekomme ich nur die großen Fotos von einer Galerie-Seite?“ (**Alles herunterladen**, dann **Minimum** unter **Bildbreite** und **Bildhöhe**; **Unbekannte Größen einbeziehen** behält die, die nicht gemessen wurden.)
- „Wie speichere ich eine ganze Webseite als Bild oder PDF?“ (**Menü** → **Screenshot oder PDF** → **Screenshot der ganzen Seite** oder **Als PDF speichern …**; beides landet in Downloads.)
- „Wie sortiere ich meine Lesezeichen mit KI in Ordner, und was wird dabei gesendet?“ (**Mit KI organisieren** im Bereich Lesezeichen; die Titel und Adressen deiner Lesezeichen, ohne das, was auf ein ? oder # folgt, und die Namen deiner Ordner gehen an das Hilfsmodell, nur wenn du **Organisieren** drückst; **Rückgängig machen** stellt sie wieder her.)
- „Wie finde ich ein Lesezeichen?“ (**Lesezeichen durchsuchen** oben im Bereich Lesezeichen)
- „Wie zeige ich einem Agenten genau, welchen Teil einer Seite er ändern soll?“ (**Markieren** auf der Seite: Teile auswählen, zeichnen, neben jedem eine Notiz schreiben, dann **Senden**; der Agent bekommt ein Bild mit deinen Markierungen sowie Selektor, Wörter und HTML jedes ausgewählten Teils.)
- „Woher hat der Agent die Datei und Zeile für den Teil, den ich markiert habe?“ (Aus den Source Maps des Dev-Servers der Web-App, nur für Dateien im Ordner der App; **Seite markieren** sagt, wann es möglich ist.)
- „Blende die empfohlenen Videos auf dieser Videoseite für mich aus.“ (Das machst du selbst in deinem eigenen Browser: Schloss → **Diese Website ändern …**, es beschreiben, **Änderung vornehmen**, dann **Behalten**; Agenten können deine Tabs nicht ändern.)
- „Wie werde ich ein einzelnes Feld auf einer Seite ohne Modell los?“ (Schloss → **Diese Website ändern …** → **Auswählen, was ausgeblendet wird**, darauf klicken, **Behalten**)
- „Eine Website, die ich geändert habe, sieht wieder aus wie früher.“ (Möglicherweise hat sie ihre Seiten geändert: Ihr Schloss markiert die Anpassung mit **Passt nicht mehr**; **Neu schreiben**, dann **Behalten**.)
- „Wie merke ich mir eine Seite zum späteren Lesen, und wo finde ich die Liste?“ (**Menü** → **Später lesen** → **Diese Seite hinzufügen**, oder Rechtsklick → **Diese Seite später lesen**; die Liste ist in diesem Bereich und unter den Tabs.)
- „Speichere diese Seite in meinem Projekt Abschlussarbeit.“ (**Speichern**, mit **Abschlussarbeit** ausgewählt im **▾** daneben; die Kopie liegt in den **Dateien** des Projekts.)
- „Hol meine Lesezeichen aus Chrome und Firefox auf die Browser-Seite.“ (Oder: „Warum kann ich meine Safari-Lesezeichen nicht importieren?“)
- „Finde die Seite, auf der ich über den Granitsteinbruch bei Lindos gelesen habe.“ (Ist [Merken, was Seiten sagen](/guide/web#remember-what-pages-say) eingeschaltet, durchsuchen sie die Wörter der Seiten, die du liest, mit `reading_search`.)
- „Schalte das Merken dessen, was Seiten sagen, ein, aber nie für example.com.“ (Sie sagen dir, wo: **Einstellungen** → **Seiten**; die Einstellung schaltest du selbst ein.)
- „Hol meinen Chrome-Verlauf auf die Browser-Seite.“ (Oder: „Warum kann ich meinen Safari-Verlauf nicht importieren?“)
- „Welche Chrome-Erweiterungen sind in meinem Browser, und welche davon laufen auch in den Browsern der Agenten?“
- „Füge die Erweiterung unter https://chromewebstore.google.com/detail/… zu meinem Browser hinzu.“ (Die App fragt dich jedes Mal zuerst.)
- „Lass nur meinen Passwortmanager in der Symbolleiste und die anderen Erweiterungen im Menü **Erweiterungen**.“ (Die Stecknadel neben jeder Erweiterung im Menü der Schaltfläche **Erweiterungen**.)
- „Fülle das Bibliothekskarten-Formular auf riverside.example.org für mich aus; ich schaue zu.“ (Sein Zeiger zeigt in der Live-Ansicht, wo er klickt und tippt.)
- „Öffne Notizen auf meinem Mac und beginne eine Notiz mit der heutigen Einkaufsliste.“
- „Öffne Notepad und schreibe die heutige Einkaufsliste auf.“ (Unter Windows; das Leuchten um den Bildschirm zeigt sich, während er arbeitet, sein Ring zeigt, wohin er zeigt, und Esc stoppt ihn.)
- "Erkläre mir, wie ich die Computersteuerung in Tauri stoppe und warum eine gestoppte Sitzung erneut meine Zustimmung braucht."

- "Prüfe Tauris Computerberechtigungen, ohne sie anzufordern, und erkläre die noch nötigen Prüfungen am Gerät."

- "Erkläre mir, wo Tauri einen App-Export speichert und wie sich das vom Download im Browser einer Sitzung unterscheidet."

- „Warum zeigt die Importvorschau noch den alten Dateiinhalt?“ (sie verwendet die Kopie vom Zeitpunkt der Dateiauswahl; wähle die Datei erneut aus, um den bearbeiteten Export zu verwenden, ohne seinen Inhalt an einen Agenten zu senden)

- Wie markiere ich eine Seite in Tauri, und wann muss ich neu beginnen?
- Warum wurde eine heruntergeladene Erweiterung abgelehnt, und ist meine bisherige Version noch vorhanden?
- „Meldet mich das Löschen der Daten für alice.github.io auch bei bob.github.io ab?“ (Nein: gehostete Websites bleiben getrennt.)

- Was passiert mit meinen gespeicherten Erweiterungen, wenn ich die Tauri-Vorschau öffne?

- "Wie drucke ich eine Seite in Tauri, ohne temporäre Kopien zu behalten?"

Wenn du eine übertragene Browserseite steuerst, öffnet ein Rechtsklick Hydors Menü. Links und Bilder öffnen neue Tabs; private Links bleiben privat. In einem fokussierten Textfeld oder mehrzeiligen Eingabefeld kannst du kopieren, ausschneiden, einfügen, alles auswählen und Änderungen rückgängig machen oder wiederholen. Die Vorbereitung liest keine Feldwerte. Kopieren und Ausschneiden lesen erst auf deinen Druck den ausgewählten Text und verweigern Passwörter, Zahlungsdaten, Einmalcodes und maskierte Felder. Einfügen fragt deinen Client nach höchstens 16.000 Zeichen; leere oder verweigerte Zwischenablagezugriffe ändern nichts. Ausschneiden löscht erst nach der gemeldeten erfolgreichen Übernahme in die Zwischenablage; Abbrechen erhält den Text, Rückgängig stellt ihn wieder her. Der Server kann die Zwischenablage deines Clients nicht bestätigen. Einmalige Menü- und Ausschneidefreigaben laufen nach spätestens 30 Sekunden ab und verweigern geänderte Felder, Auswahl, Dokumente, Scrollpositionen, Ansichten oder Steuerung. Bei Videos und Audio kannst du **Abspielen**/**Pausieren**, **Stumm**/**Stummschaltung aufheben**, **Schleife** und **Steuerelemente anzeigen** nutzen: im Browser-Tab einer Unterhaltung oder im persönlichen Tauri-Browser, solange du die Steuerung hast. Ändern sich Player, Quelle oder Wiedergabestatus, öffne das Menü erneut. Bild-in-Bild, Medien-Dateiaktionen und die übrigen KI-Kontextaktionen stehen in der Tauri-Vorschau noch aus.

- Wie öffne ich einen Link über das Kontextmenü einer übertragenen Browserseite?

Wenn du nach dem Öffnen des Menüs einen langen Fingerdruck loslässt, wird die Seite darunter nicht angeklickt.


- Was passiert, wenn beim Ausschneiden der Zugriff auf die Zwischenablage verweigert wird?

Rich-Text-Editoren unterstützen dieselben Bearbeitungsaktionen, auch bei verschachtelter Formatierung und fokussierten Editoren in Seitenkomponenten. Änderungen am Text oder Aufbau des Editors machen sein Menü ungültig. Dein eingegebener Text bleibt in der Übersicht für den Agenten verborgen, auch im aus dem Inhalt abgeleiteten Namen des Editors.

- Wie bearbeite ich Rich-Text im übertragenen Browser, ohne meinen eingefügten Text mit dem Agenten zu teilen?

Für dokumentweite Editoren gilt dieselbe Datenschutzregel beim direkten Tippen und bei Menüaktionen.

Fokussierte Textfelder in gleichursprünglichen Frames und Frames in getrennten Prozessen unterstützen das Bearbeitungsmenü. Bewegung, Navigation, Austausch oder verlorene Steuerung machen das Menü ungültig. Direktes Tippen und Menüaktionen verwenden framebezogene Datenschutzmarkierungen. Verschachtelte Frames verwenden dieselben Bearbeitungs- und Datenschutzregeln. Die Prüfung der gepackten App steht noch aus.

- Warum muss ich das Menü nach einer Änderung am eingebetteten Frame erneut öffnen?

Eingebettete Links verwenden die Basisadresse ihres Dokuments, auch in eigenständigen Frames.

In Live-Ansichten aktiviert die Bedienung eines Bereichs dessen eigenen Browser-Tab, damit eingebettete Felder deine Klicks und Eingaben erhalten.

Wenn du zu einem gestreamten Browserbereich wechselst, wartet Hydor kurz, bis er angezeigt wird, bevor es deinen ersten Klick sendet. Wenn sich die Seite ändert oder der Agent die Steuerung übernimmt, werden keine weiteren Eingaben gesendet. Ist die Seite noch nicht bereit, versuch es erneut.

- Warum soll ich meinen ersten Klick nach dem Wechsel des Browserbereichs wiederholen?

Wenn du nach dem Laden einer Seite eine weitere Adresse eingibst, bleibt die geladene Seite im Verlauf, auch wenn ihre Anzeige noch nicht aktualisiert wurde. Private Tabs speichern weiterhin keinen Verlauf.

- Geht die vorherige Seite im Verlauf verloren, wenn ich schnell eine weitere Adresse eingebe?

- „Fülle das Bibliotheksformular in einem gebündelten Schritt aus; ich sehe zu.“

- Wie pausiere ich ein Video im Browser-Tab meiner Unterhaltung oder schalte es stumm?

Im persönlichen Browser bietet das Menü der übertragenen Seite auch **Lesezeichen für diese Seite setzen** und **Diese Seite später lesen** mit deinen vorhandenen Listen. Bei ausgewähltem Seitentext öffnet **Fragen** die Unterhaltung mit bis zu 4.000 ausgewählten Zeichen; erst wenn du deine Frage absendest, wird etwas gesendet. Übersetzen startet mit deinem Menüklick und nutzt bis zu 5.000 ausgewählte Zeichen. In privaten Tabs fehlt Fragen; Lesezeichen, Später lesen und das ausdrückliche Übersetzen ausgewählter Wörter bleiben möglich. Die Aktion gehört zum erfassten Tab und endet bei Neuladen, geänderter Steuerung oder geschlossener Browser-Seite.

- Wie zitiere ich ausgewählte Wörter in Fragen, ohne die Frage schon abzusenden?

Die Spalten in Browser und Dateien öffnen sich ohne Einschieben, während die App verborgen ist, damit sie beim Zurückkehren bereit sind. Deine Bewegungseinstellung gilt weiterhin, wenn die App im Vordergrund ist.

- Warum öffnet sich die Fragen-Spalte ohne Animation, wenn ich zur App zurückkehre?
- “Startet der Browser im Workstation-Build, bevor ich ihn öffne?”
- „Hilf mir, Hydor Tauri zum Standardbrowser meines Macs zu machen.“ (Den Systemdialog bestätigst du selbst.)

- “Öffne den Browser dieser Unterhaltung, damit ich übernehmen und selbst eine Datei auswählen kann; warte, bis ich ihn zurückgebe.”

- "Wie genehmige ich eine Erweiterung für benannte Aufgabenprofile?"

- „Laufen genehmigte Aufgabenerweiterungen auch, wenn der Server kein Desktop-Fenster hat?“

- "Warum ist das Badge der Erweiterung in diesem Tab ausgeblendet?"

- Warum wurde meine Browser-Anfrage nach einer fehlgeschlagenen Berechtigungsprüfung oder einem Besitzerwechsel des Tabs blockiert?

- Warum verwaltet die App Hydor browser filters selbst, und was ist im Tauri-Kandidaten schon angebunden?
