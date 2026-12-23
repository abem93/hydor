# Tiefgehende Recherche, Zweitmeinungen und mehrere Agenten

Wenn ein einzelner Agent allein nicht ausreicht, kann die App mehrere an die Arbeit setzen:

- **Tiefgehende Recherche** schickt Forscher zu jedem Teil einer Frage und liefert einen Bericht mit Quellenangaben zurück.
- **Subagenten** nehmen einem Agenten Teile einer Aufgabe ab.
- **Ein Schwarm** geht ein schwieriges Problem aus mehreren Blickwinkeln gleichzeitig an.
- **Eine Kampagne** setzt eine große Änderung in vielen Teilen um.

Du kannst außerdem das Modell eines anderen Unternehmens die Arbeit eines Durchgangs prüfen lassen, einen Prompt an mehrere Modelle schicken und die beste Antwort behalten und die Ausgaben einer Sitzung begrenzen, damit nichts davon dein Geld verschlingt.

| | Wofür | So funktioniert es | Wo du es einschaltest |
| --- | --- | --- | --- |
| Tiefgehende Recherche | Eine Frage, die viele Quellen braucht | Ein Leiter schickt Forscher zu jedem Teil, prüft die Aussagen und schreibt einen Bericht mit Quellenangaben | Startseite → **Optionen** → **Forschung** |
| Subagenten | Ein klar abgegrenzter Teil einer Aufgabe | Ein Agent gibt ihn an einen Subagenten ab, der gleichzeitig arbeitet und Bericht erstattet | Nichts einzuschalten: Bitte einfach in normalen Worten darum |
| Schwarm | Ein schwieriges Problem mit vielen möglichen Wegen | Mitglieder probieren verschiedene Blickwinkel aus und teilen ein Board | Startseite → **Optionen** → **Schwarm** |
| Kampagne | Eine große Änderung in einer ganzen Codebasis | Mitglieder setzen die Teile auf eigenen Branches um, der Leiter führt sie zusammen | **Optionen** → **Schwarm** → **Kampagne** |
| Zweitmeinung | Die Arbeit eines Durchgangs prüfen | Das Modell eines anderen Unternehmens prüft sie | Sitzungsmenü (⋯) → **Zweitmeinung** |
| Arena | Modelle anhand eines Prompts vergleichen | Derselbe Prompt geht an zwei oder drei Modelle | Startseite → **Optionen** → **Arena** |
| Ausgabenlimit | Alles davon bezahlbar halten | Die Sitzung stoppt bei dem Betrag, den du festlegst | **Optionen** → **Ausgabenlimit** |

![Tiefgehende Recherche auf der Startseite: gleichzeitig aktive Forscher, Runden, Suchanfragen insgesamt und der Bericht](images/research.webp)


Ein startender Subagent zählt einmal zum Limit des Eltern-Tabs, auch während seine erste Nachricht noch gesendet wird. Ein Planmodell des Programms des Eltern-Tabs bleibt bei diesem Programm, auch wenn es über seine Plan-ID oder Bezeichnung gewählt wird; das Programm erhält seinen nativen Modellnamen. Für ein anderes Programm oder Custom musst du weiterhin in der Unterhaltung darum bitten. Ausdrückliche Aufgaben in der Seitenleiste bleiben unter ihrem Eltern-Tab; interne Helfer bleiben in Unterhaltung und Arbeitsleiste.

## Eine tiefgehende Recherche durchführen

Eine tiefgehende Recherche ist für Fragen gedacht, die viele Quellen brauchen: Optionen vergleichen, eine Behauptung prüfen, ein Thema überblicken, herausfinden, was über etwas bekannt ist. Der Agent, den du startest, leitet sie. Er plant die Suchanfragen, schickt Forscher zu jedem Teil der Frage, geht dem nach, was sie offenlassen, lässt die wichtigsten Aussagen anhand von zwei Quellen prüfen und liefert einen Bericht, in dem jede Quelle angegeben ist.

### Einschalten

1. Öffne auf der Startseite **Optionen** im Nachrichtenfeld und wähle **Forschung**.
2. Wähle **Tiefgehende Recherche** („Sucht breit, prüft die Quellen, nennt sie“). Darunter erscheinen die zugehörigen Einstellungen.
3. Lege die Zahlen und die Art des Berichts fest (siehe unten).
4. Tippe deine Frage ins Nachrichtenfeld und drücke **Starten**.

Die Zeile „Forschung“ lautet jetzt „Tief · 60 Suchanfragen“ (dein Suchbudget), und der Optionen-Chip nennt sie („Tiefgehende Recherche“). Wähle **Aus** („Ein Agent antwortet und sucht, wie er es braucht“), um zu einem einzelnen Agenten zurückzukehren.

Auf dem Smartphone öffnen sich die Optionen als Sheet vom unteren Bildschirmrand, und die Forschung öffnet sich darüber.

Eine tiefgehende Recherche und ein Schwarm (oder eine Kampagne) arbeiten alle über ein Team von Hydor-Subagenten, daher gibt es nur das eine oder das andere: Wenn du das eine einschaltest, wird das andere ausgeschaltet.

Wenn du **Tiefgehende Recherche** zum ersten Mal wählst, erklärt dir ein Dialog namens „Bevor du die Tiefgehende Recherche nutzt“, was sie tut, wofür sie sich lohnt, wofür nicht und was sie kostet. Drücke **Tiefgehende Recherche nutzen**, um fortzufahren, oder **Abbrechen**, um alles beim Alten zu lassen.

Er erscheint einmal für dich, auf allen Geräten, egal wo du sie wählst (Startseite, Optionen einer Geplanten Aufgabe oder Dialog einer Sitzung) und unabhängig davon, ob Tipps eingeschaltet sind; wenn du einen Agenten bittest, die Tipps erneut zu zeigen, kommt er ebenfalls wieder.

Du musst dich nicht schon auf der Startseite entscheiden. Öffne in einer laufenden Sitzung ihr Menü (⋯) → **Sitzungseinstellungen** → **Tiefgehende Recherche**; der Hinweis dort lautet „Aus“ oder zeigt die Anzahl der Suchanfragen („60 Suchanfragen“).

- Der Dialog hat **Aus** und **Tiefgehende Recherche** mit denselben Einstellungen wie oben (**Gleichzeitig aktive Forscher**, **Runden**, **Suchanfragen insgesamt**, **Der Bericht**); drücke **Speichern**, wenn du fertig bist, oder **Abbrechen**.
- Die Änderung gilt ab deiner nächsten Nachricht: Der Agent der Sitzung (Claude Code oder Codex) startet vor dieser Nachricht mit den neuen Anweisungen und Werkzeugen neu, und die Unterhaltung geht dort weiter, wo sie war.
- Wenn du eine tiefgehende Recherche einschaltest, wird ein Schwarm ausgeschaltet, und umgekehrt.
- Der Chip neben dem **+** im Nachrichtenfeld (seine **Optionen**) hat dieselbe Zeile **Tiefgehende Recherche**, unterhalb von **Berechtigungen**.

Den Eintrag gibt es nicht für eine vertrauliche Sitzung und nicht für eine Sitzung, die von einer anderen Sitzung gestartet wurde (ein Schwarm-Mitglied, ein Forscher, ein Subagent).

Eine Geplante Aufgabe kann bei jeder Ausführung eine tiefgehende Recherche durchführen: Ihr Editor hat dieselbe Einstellung **Forschung** ([Geplante Aufgaben](/guide/tasks)).

### Die Einstellungen

| Einstellung | Bereich | Startwert | Was sie festlegt |
| --- | --- | --- | --- |
| **Gleichzeitig aktive Forscher** | 1 bis 8 | 4 | Wie viele Forscher in jeder Runde gleichzeitig suchen, also wie breit jede Runde angelegt ist |
| **Runden** | 1 bis 5 | 2 | Wie viele Recherche-Runden es gibt, jede geht dem nach, was die vorige offengelassen hat; danach folgt eine Prüfrunde |
| **Suchanfragen insgesamt** | 10 bis 500, in Schritten von 10 | 60 | Die Websuchen, die die gesamte Recherche nutzen darf, die des Leiters und die der Forscher zusammen |
| **Der Bericht** | **Seite** oder **Word** | **Seite** | Als was der Bericht vorliegt (siehe [Der Bericht](#the-report)) |

Dieser Browser merkt sich die Zahlen für deine nächste tiefgehende Recherche. Der Modus selbst wird nicht gespeichert: Jede neue Sitzung beginnt mit ausgeschalteter Forschung, weil eine tiefgehende Recherche ein Vielfaches einer einzelnen Antwort kostet.

```mermaid
flowchart TD
  A[Du stellst eine Frage] --> B[Der Leiter plant Teilfragen und Suchanfragen]
  B --> C[Forscher suchen, einer pro Teilfrage]
  C --> D[Der Leiter liest die Berichte]
  D --> E{Lücken oder Aussagen mit nur einer Quelle offen, und noch Runden übrig?}
  E -- Ja --> C
  E -- Nein --> F[Die wichtigsten Aussagen anhand von zwei Quellen prüfen]
  F --> G[Der Bericht, mit allen Quellenangaben]
```

### Was Schritt für Schritt passiert

1. **Plan.** Der Leiter ermittelt, was die Frage wirklich verlangt und was eine vollständige Antwort abdeckt.
   - Er teilt sie in Teilfragen auf und schreibt für jede einige Suchanfragen, in unterschiedlichen Formulierungen, wo es hilft auch in anderen Sprachen, und ausgerichtet auf die Quellen, die die Frage klären (amtliche Daten, Fachartikel, Originaldokumente, seriöse Berichterstattung).
   - Wenn etwas Entscheidendes unklar ist, fragt er dich einmal kurz; andernfalls nennt er seine Annahmen und macht weiter.
2. **Erste Runde.** Er startet bis zu der von dir festgelegten Zahl an Forschern, einen pro Teilfrage.
   - Jeder Forscher ist ein Hydor-Subagent mit einem eigenen Auftrag: die ganze Frage, sein Teil, die Suchanfragen, mit denen er beginnt, etwa wie viele Suchanfragen sein Anteil sind und was er berichten soll.
   - Der Leiter wartet dann; der Bericht jedes Forschers kommt als Nachricht bei ihm an.
3. **Mehr Runden.** Der Leiter liest die Berichte und schickt neue Forscher zu den Lücken, den Widersprüchen und den Aussagen, die auf nur einer Quelle beruhen. Eine Runde lässt er aus, wenn nichts Wichtiges offen ist. Nach jeder Runde sagt er dir in einer Zeile, was gefunden wurde und was als Nächstes kommt.
4. **Überprüfen.** Er listet die Aussagen auf, auf denen die Antwort beruht. Jede braucht zwei unabhängige Quellen oder wird als auf einer Quelle beruhend oder als umstritten markiert. Ein Forscher (oder der Leiter selbst) öffnet die angegebenen Seiten, um zu bestätigen, dass jede wichtige Aussage und Zahl wirklich dort steht; was nicht stimmt, wird korrigiert oder gestrichen.
5. **Bericht.** Er schreibt den Bericht: ein klarer Titel, zuerst die Antwort in wenigen Sätzen, dann Abschnitte, nach jeder Aussage eine nummerierte Quellenangabe und am Ende die Quellen (Titel, Website, Datum und Link). Er sagt, was unsicher oder umstritten ist und warum, und gibt dir in der Unterhaltung eine kurze Zusammenfassung.

Die Forscher suchen mit der eigenen Websuche der App und lesen Seiten mit ihrem Seitenleser ([Suche und der Browser](/guide/web)). Damit jede Suchanfrage auf das Budget angerechnet wird, ist die eingebaute Websuche von Claude Code und Codex bei einer tiefgehenden Recherche ausgeschaltet.

Wenn das Budget aufgebraucht ist, wird eine Suchanfrage abgelehnt, und der Agent wird angewiesen, seinen Bericht mit dem zu schreiben, was er hat. Ebenso kann der Leiter keine weiteren Forscher mehr starten, sobald die von dir festgelegten Runden und die Prüfrunde abgeschlossen sind.

### In der Sitzung verfolgen

Eine Leiste über dem Nachrichtenfeld der Leiter-Sitzung zeigt, was die Recherche gerade tut und wie viel vom Budget verbraucht ist („12 von 60 Suchanfragen“).

![Eine tiefgehende Recherche bei der Arbeit: die Karte der Forscher in der Unterhaltung des Leiters und die Leiste über dem Nachrichtenfeld mit „Runde 1 von 2“ und 12 von 60 verbrauchten Suchanfragen](images/research-bar.webp)

Sie beginnt mit **Tiefgehende Recherche** und zeigt dann:

- zuerst „Planung“.
- „Runde 1 von 2 · 4 Forscher bei der Arbeit“, während eine Runde läuft.
- „Berichte werden gelesen“ zwischen den Runden.
- „Quellen werden geprüft“, während Forscher die wichtigsten Aussagen prüfen.
- „Bericht wird geschrieben“ und am Ende „Bericht fertig“.

Sobald der Bericht vorliegt, öffnet **Bericht öffnen** rechts in der Leiste ihn: die Seite oder das Word-Dokument. Zeige auf die Leiste, um die Einstellungen der Recherche und die Art des Berichts zu sehen.

Jeder Forscher hat eine Zeile in der einen Karte, die sich die Forscher in der Unterhaltung des Leiters teilen („4 Forscher“), und steht in der Seitenleiste unter dem Leiter, wie jeder [Hydor-Subagent](/guide/research#follow-subagents).

- Was jeder zurückmeldet, erscheint als Zeile „Antwort von“ mit seinem Titel und dem Anfang dessen, was er gefunden hat: Klicke auf die Zeile, um es zu lesen.
- Öffne einen Forscher, um ihm bei der Arbeit zuzusehen: Seine Leiste sagt „Recherchiert für“ und den Titel des Leiters, mit **Führen**, um zurückzugehen.

### Der Bericht

- **Seite**: Der Bericht wird als Seite gespeichert, die du behältst. Er erscheint in der Unterhaltung und wird in den Dateien des Projekts der Sitzung abgelegt (ihre Details → **Dateien**) oder bleibt bei der Unterhaltung, wenn die Sitzung kein Projekt hat ([Seiten, Dokumente und Bilder](/guide/library)).
- **Word**: Der Bericht ist ein Word-Dokument (.docx) im Ordner der Sitzung, erstellt mit dem Skill **word-documents** der App, und erscheint als Dateikarte, die du öffnen oder herunterladen kannst ([Dokumente, Bilder, Videos und Sprache](/guide/documents-voice#open-or-download-the-files-an-agent-made)).

Eine tiefgehende Recherche lässt viele Agenten gleichzeitig laufen. Lege vor dem Start im selben Optionen-Menü ein Ausgabenlimit fest: Es gilt für den Leiter und alle seine Forscher ([Ein Ausgabenlimit für eine Sitzung festlegen](/guide/research#put-a-spending-cap-on-a-session)).

## Einen Agenten Arbeit an Subagenten übergeben lassen

Jeder Agent kann einen in sich abgeschlossenen Teil seiner Aufgabe an einen Subagenten übergeben, der gleichzeitig daran arbeitet und anschließend Bericht erstattet. In den Sitzungen, die Hydor ausführt, ist jeder Subagent ein **Hydor-Subagent**: eine eigene Sitzung, die Hydor startet, und zwar mit demselben Programm wie die Sitzung, die sie gestartet hat, es sei denn, du verlangst ein anderes.

Ein Hydor-Subagent:

- hat eine Zeile in der Subagenten-Karte der Unterhaltung;
- steht in der Seitenleiste unter seiner übergeordneten Sitzung;
- hat eigene Kosten und einen eigenen Anteil am Ausgabenlimit;
- kann wie jede Sitzung geöffnet und angesprochen werden;
- schickt seine Antwort als Nachricht an die übergeordnete Sitzung zurück.

Die Programme der Agenten können dort keine eigenen Subagenten starten: Hydor schaltet das Agent-Tool von Claude Code, dessen Workflows und Cloud-Agenten sowie die Subagenten von Codex ab, damit jeder Teil einer Aufgabe auf dieselbe Weise angezeigt, abgerechnet und gestoppt wird. Andere Agenten bekommen gesagt, dass sie die von Hydor nutzen sollen.

Ein **Claude-Code-Subagent** (oder ein „Codex-Subagent“) wird weiterhin angezeigt, wenn eine Sitzung in VS Code oder in einem Terminal oder eine frühere Sitzung ihn gestartet hat. Er hat eine Zeile in der Karte und eine eigene Seite, die du lesen kannst, aber du kannst nicht mit ihm sprechen, und was er verbraucht, zählt zur Sitzung selbst ([Subagenten](/guide/sessions#subagents)).

Du musst nichts einschalten: Bitte einfach in normalen Worten darum („lass drei Subagenten jeweils einen Lieferanten recherchieren“, „lass Codex die Tests schreiben, während du die Doku machst“) oder lass den Agenten entscheiden, wann sich eine Aufgabe gut aufteilen lässt.

Der Haupt-Agent einer Sitzung wird von sich aus angewiesen, so zu arbeiten: Er behält die Planung und die Kontrolle und gibt klar umrissene Teile an Subagenten auf günstigeren Leistungsstufen ab, damit die Aufgabe weniger kostet (siehe [Leistungsstufen: ein Modell für jede Art von Aufgabe](/guide/agents-models#tiers-a-model-for-each-kind-of-job); mit **Subagenten koordinieren** schaltest du das dort ab).

Für jeden Hydor-Subagenten wählt der Agent:

- **Den Agenten und das Modell**: Ein Hydor-Subagent läuft mit dem Programm, das du für die Sitzung gewählt hast, die ihn gestartet hat, und mit dem Modell seiner Leistungsstufe.
  - Die Subagenten einer Claude-Code-Sitzung denken mit den Modellen von Claude, die einer Codex-Sitzung mit denen von OpenAI, die einer Custom-Sitzung mit den eigenen Modellen von Custom, die einer Grok-Build-Sitzung mit Grok und die einer Antigravity-CLI-Sitzung mit den Modellen deines Google-AI-Tarifs.
  - Er startet mit dem Konto dieses Programms, bei dem noch die meiste Nutzung übrig ist; wenn du für die startende Sitzung ein Konto gewählt hast, mit diesem, sofern er nicht mit einem anderen Programm läuft.
  - Er läuft mit einem anderen Programm (Codex in einer Claude-Code-Sitzung, Custom mit einem seiner Modelle aus [Einstellungen → Modelle](/settings?s=models) oder ein anderer Agent, den du hinzugefügt hast, etwa Gemini CLI oder OpenCode) nur, wenn du es in dieser Unterhaltung ausdrücklich mit Namen verlangst, zum Beispiel mit „lass Codex die Tests schreiben“.
  - Der Agent wählt von sich aus nie ein anderes Programm, auch nicht, wenn ein Nutzungslimit die Sitzung des eigenen Programms stoppt: Ein von einem Limit gestoppter Subagent macht weiter, sobald es aufgehoben ist (bei Antigravity CLI, sobald sein Lead ihm die Arbeit wieder gibt), und bei Arbeit, die nicht warten kann, fragt der Agent dich.
  - Es zählt nur, was du selbst eintippst (im Nachrichtenfeld, auf der Startseite, in einem Ziel, das du setzt, in einer Chat-App oder per Sprache), nie die Hinweise der App oder die Worte eines Agenten, und nur ein Name, der als Name verwendet wird: „aktualisiere CLAUDE.md“ oder „GPT Image“ verlangt nichts. Nenne das Programm für die Subagenten, die du meinst („Codex-Subagenten für die Tests“, „Custom-Subagenten mit Sol“): In einem Schwarm startet der Leiter seine Mitglieder genauso darauf.
  - Einem Agenten werden nur die Programme angeboten, bei denen du angemeldet bist. Wird ein Claude Code oder Codex verlangt, bei dem du nicht angemeldet bist (mit Namen oder als einer deiner Agenten, der darauf läuft), wird ihm das mitgeteilt, statt ihm unbemerkt ein anderes Programm zu geben.
- **Eine Leistungsstufe** für seinen Teil, aus [Einstellungen → Modelle → Leistungsstufen](/settings?s=models&find=Tiers), woher auch das Modell der Stufe für dieses Programm kommt:
  - **Schnell** für eine kleine, sehr klare Aufgabe.
  - **Standard** für eine klare Aufgabe mittlerer Größe (das bekommt ein Hydor-Subagent, wenn keine Stufe verlangt wird).
  - **Am besten** für einen schwierigen Teil, der für sich steht.
  - Ein Hydor-Subagent denkt nie mit einer höheren Stufe als seine übergeordnete Sitzung, und ein Agent von dir kann die Stufen seiner Subagenten niedriger begrenzen.
- **Einen deiner Agenten** mit Namen statt eines einfachen Subagenten: Er arbeitet mit seinen eigenen Anweisungen, Werkzeugen und seiner eigenen Leistungsstufe (siehe [Agenten, die Arbeit an andere Agenten übergeben](/guide/agents#agents-that-hand-work-to-other-agents)).
  - Ein Agent, der mit einem anderen Programm läuft als die Sitzung, übernimmt die Arbeit nur, wenn du ihn oder sein Programm in der Unterhaltung nennst.
  - Ein Agent mit einer eigenen Unterhaltung bekommt die Arbeit stattdessen in seinen Posteingang, und seine Antwort kommt, sobald er dazu kommt.
- **Den Ordner**: den der übergeordneten Sitzung, sofern nicht ein anderer genannt wird.
- **Ein Worktree**, wenn er eines möchte: eine getrennte Kopie des Git-Repositorys des Ordners auf einem neuen Branch, damit sich die Änderungen des Subagenten nicht mit denen anderer vermischen.
- **Einen kurzen Titel**, der der Name ist, den du siehst.

Ein Hydor-Subagent sieht nichts von der Unterhaltung der übergeordneten Sitzung, deshalb schreibt der Agent ihm eine Beschreibung mit allem, was er braucht. Niemand sieht ihm bei der Arbeit zu: Er entscheidet kleine Fragen selbst, sagt, was er entschieden hat, und hält nur an, um zu fragen, wenn er nicht weiterkommt.

### Wie Antworten zurückkommen

Wenn der Durchgang eines Hydor-Subagenten endet, geht seine Antwort als Nachricht an die übergeordnete Sitzung und weckt sie auf. Eine Sitzung, die gerade arbeitet, bekommt sie, ohne dass ihr Durchgang erst enden muss:

- Bei Claude Code, Codex, Custom, Antigravity CLI, Grok Build und Hermes geht die Antwort in den laufenden Durchgang, zwischen zwei Schritte der übergeordneten Sitzung, zusammen mit eventuellen weiteren, die eingetroffen sind.
  - Bis die übergeordnete Sitzung sie hat, wartet sie über dem Nachrichtenfeld mit „kommt im nächsten Schritt an“ (mehrere in einer Zeile: „3 Antworten kommen im nächsten Schritt an“).
- Bei anderen ACP-Agenten, die keine nicht abbrechenden Nachrichten mitten im Durchgang annehmen, gehen die Antworten, die während eines Durchgangs eintreffen, gesammelt an die übergeordnete Sitzung, wenn der Durchgang endet.

Eine Antwort, die unterwegs ist, wenn du **Stoppen** drückst, wartet in der angehaltenen Warteschlange.

In der Unterhaltung der übergeordneten Sitzung erscheint die Antwort als eine Zeile: „Antwort von“, der Titel des Subagenten und der Anfang dessen, was er geschrieben hat. Klicke auf die Zeile, um die Antwort zu lesen (bei einer langen ihre Zusammenfassung), und dann auf **Sitzung öffnen** oder **Vollständige Antwort lesen**, um zum Subagenten zu gehen.

Die Zeile sagt, wie der Subagent geendet hat:

- „… wurde gestoppt“: Er wurde gestoppt, bevor er fertig war.
- „… mit einem Fehler gestoppt“: Er ist fehlgeschlagen.
- „… macht nach einem Nutzungslimit weiter“, mit dem Hinweis, wie: Er hat ein Nutzungslimit erreicht und macht weiter.
- „… läuft erneut auf Am besten“, mit dem Grund: Seine Antwort blieb hinter seiner Beschreibung zurück.

Eine Antwort, die kam, während die übergeordnete Sitzung noch arbeitete, erscheint an Ort und Stelle, zwischen den Schritten davor und danach.

Ein Claude-Code- oder Codex-Subagent, der im Hintergrund gearbeitet hat, kommt auf dieselbe Weise zurück: eine Zeile, „Antwort von“ und sein Titel (oder „… wurde gestoppt“, „… mit einem Fehler gestoppt“), mit dem Anfang dessen, was er geschrieben hat; klicke darauf, um die Antwort zu lesen, und dann auf **Sitzung öffnen**, um zu ihm zu gehen. Die Antwort eines Codex-Subagenten wird aus seiner eigenen Unterhaltung geholt, wenn du die Zeile öffnest („Antwort wird geladen“).

- Eine Antwort von mehr als etwa 4.000 Zeichen kommt als kurze Zusammenfassung an, die das Hilfsmodell geschrieben hat ([Agenten, Konten und Modelle](/guide/agents-models)); die übergeordnete Sitzung kann sie trotzdem vollständig lesen.
- Wenn ein Hydor-Subagent mit einem Fehler stoppt oder gestoppt wird, bevor er fertig ist, wird auch das der übergeordneten Sitzung mitgeteilt.
- Wenn ein Nutzungslimit den Durchgang eines Hydor-Subagenten stoppt und er weitermacht (mit einem anderen Konto, mit API-Guthaben oder von selbst, sobald das Limit zurückgesetzt wird), wird der übergeordneten Sitzung das statt eines Fehlers mitgeteilt, damit sie die Arbeit nicht von vorn beginnt.
  - Die Antwort des Subagenten kommt, wenn er fertig ist; nur einer, der gestoppt bleibt, wird als Fehler gemeldet.
  - Mehr dazu unter [Alle deine Konten nutzen: bei einem Limit wechseln](/guide/agents-models#use-all-your-accounts-switch-at-a-limit).
- Ein Hydor-Subagent, der auf Schnell oder Standard gestartet wurde und dessen Antwort eine schnelle Prüfung nicht besteht (das Hilfsmodell liest seine Beschreibung und seine Antwort) oder der mit einem Fehler stoppt, läuft eine Stufe höher erneut, höchstens bis Am besten und nie höher als das Höchste, was sein Lead erlaubt; die übergeordnete Sitzung erfährt, dass es passiert ist und warum.
  - Geprüft wird nur die Antwort auf seine Beschreibung, nicht seine späteren Antworten auf Nachrichten.
  - Ein Agent von dir kann das abschalten (**Bei fehlgeschlagener Prüfung auf eine höhere Stufe wechseln**).
  - Die übergeordnete Sitzung kann einen Subagenten auch selbst eine Stufe hochsetzen, wenn sie sein Ergebnis nicht gut genug findet.
- Die übergeordnete Sitzung kann jederzeit nach ihren Hydor-Subagenten sehen (was jeder gerade tut, sein Agent und Modell, was er ausgegeben hat, der Anfang seiner letzten Antwort) und einem von ihnen mehr zu tun geben.
- Antworten von Durchgängen, die endeten, während die App angehalten war, werden weitergegeben, wenn sie wieder startet.

Du kannst einen Hydor-Subagenten öffnen und wie jede andere Sitzung mit ihm sprechen. Was er am Ende eines Durchgangs antwortet, geht ebenfalls an die übergeordnete Sitzung zurück.

### Subagenten verfolgen

![Drei Hydor-Subagenten: einer arbeitet, einer wartet auf eine Abhängigkeit und einer ist fertig](images/research-subagents.webp)

- **In der Unterhaltung der übergeordneten Sitzung**: Die Subagenten, die ein Durchgang gestartet hat, erscheinen zusammen als eine Karte unter diesem Durchgang, die Hydor-Subagenten in einer Karte und die des Programms selbst in einer anderen.
  - **Ihre oberste Zeile** sagt, wie viele es sind und von welcher Art, mit dem, was sie alle gemeinsam haben („3 Hydor-Subagenten · Claude Code · Sonnet 5.5“, „6 Claude-Code-Subagenten · Sonnet 5.5“, „4 Forscher“ bei einer Deep Research), und wie sie dastehen („5 arbeiten · 1 fertig“, auch „1 braucht dich“, „1 gestoppt“, „1 fehlgeschlagen“).
    - Klicke darauf, um die Karte ein- oder auszuklappen.
    - Sie ist offen, solange einer von ihnen arbeitet oder dich braucht, und klappt zu dieser Zeile zusammen, sobald alle fertig sind.
  - **Jeder Subagent hat eine Zeile**: ein Punkt in der Farbe seines Zustands (blau bei der Arbeit, gelb, wenn er dich braucht, grün fertig, grau gestoppt, rot fehlgeschlagen), sein Titel und wie er dasteht (wie lange er gearbeitet hat, „Braucht dich“, „vor 3 Min.“ wenn er fertig wurde, „Gestoppt“, „Fehlgeschlagen“).
    - Auf einem breiten Bildschirm zeigt die Zeile auch, was er hat und die anderen nicht (seine Art oder sein Modell, den Agenten von dir, als der er arbeitet, seine Leistungsstufe).
    - Klicke auf eine Zeile, um den Subagenten zu öffnen.
  - **Kosten und Stufenwechsel**: Die Zeile eines Hydor-Subagenten zeigt auch, was er ausgegeben hat, und wenn du auf einen zeigst, der eine Stufe höher gewechselt hat, siehst du „Hochgestuft von“ seiner ersten Stufe und den Grund. Ein Claude-Code- oder Codex-Subagent hat keine eigenen Kosten.
  - **Viele auf einmal**: Solange andere noch arbeiten, klappen die fertigen zu einer Zeile zusammen („4 fertig: “ und ihre Titel; klicke darauf, um sie zu sehen), fehlgeschlagene bleiben als eigene Zeilen stehen, und bei mehr als sechs bei der Arbeit werden fünf angezeigt, mit **3 weitere anzeigen**.
  - **Ein Subagent**, den ein Durchgang gestartet hat, erscheint als einzeilige Karte mit seiner Art („Claude-Code-Subagent · Explore · Sonnet 5.5“).
  - **Anhalten**: Zeige auf eine Zeile (oder erreiche sie mit Tab), dann erscheint **Stoppen** anstelle ihrer Zeit (auf einem Touchscreen ist immer eine kleine Stopp-Schaltfläche da).
    - Ein Hydor-Subagent stoppt sofort, bei einem Claude-Code-Subagenten wird vorher nachgefragt („Diesen Subagenten stoppen?“), und ein Codex-Subagent lässt sich von hier aus nicht einzeln stoppen.
    - Das Menü **⋯** der Karte hat **5 Subagenten stoppen** (mit der Anzahl der stoppbaren), das alle ohne Nachfrage stoppt.
- **In der Seitenleiste**: Subagenten stehen unter ihrer übergeordneten Sitzung, zu einer Zeile zusammengeklappt wie „3 Subagenten · 1 braucht dich · 2 arbeiten“ oder „5 Subagenten · 1 arbeitet“, wenn einer vom Programm selbst darunter ist.
  - Klicke auf die Zeile, um sie aufzuklappen (die Zeile eines Programm-Subagenten hat kein ⋯-Menü); sie bleibt offen, solange du in einem von ihnen bist.
  - Auf einem Smartphone, wo die Seitenleiste eine Schublade ist, klappt ein Tippen auf die Zeile sie auf, ohne die Schublade zu schließen.
- **Im Subagenten**: Eine Leiste über dem Nachrichtenfeld sagt „Subagent von“ und den Titel der übergeordneten Sitzung („seine Antworten gehen dorthin zurück“), mit **Übergeordnete Sitzung öffnen**.
  - Die Seite eines Claude-Code- oder Codex-Subagenten ist schreibgeschützt: Sie zeigt die Aufgabe, die er bekommen hat, seine Schritte und seine Antwort, live, während er arbeitet, mit einer Leiste, die statt eines Nachrichtenfelds „Claude-Code-Subagent von“ und den Titel der übergeordneten Sitzung sagt, mit **Übergeordnete Sitzung öffnen**, und ohne **Fortsetzen** oder Sitzungsmenü.
  - Während ein Claude-Code-Subagent arbeitet, stoppt ihn **Stoppen** in seiner Kopfzeile, mit vorheriger Nachfrage.
  - Ihm eine Nachricht zu senden, ihn fortzusetzen, zu verzweigen, zu übergeben oder zu löschen wird abgelehnt: Sein Programm führt ihn innerhalb der Sitzung der übergeordneten Sitzung aus, also sprich mit der übergeordneten Sitzung.

Ein Hydor-Subagent, der deine Genehmigung oder eine Antwort braucht, wartet wie jede Sitzung auf dich und erscheint im Posteingang ([Posteingang und Benachrichtigungen](/guide/inbox)).

Öffne einen Wartegrund in der Seitenleiste oder im Arbeits-Tray, um zu sehen, welche Sitzung oder welcher Job einen Hydor-Subagenten aufhält. Der Lead kann denselben Stand mit `session_dependencies` abrufen.

### Was Hydor-Subagenten können und was nicht

- **Eine Ebene.** Ein Hydor-Subagent kann keine eigenen Hydor-Subagenten starten: Er erledigt den Teil selbst und sagt, was sonst noch nötig ist.
- **Nie freiere Berechtigungen.** Ein Hydor-Subagent bekommt nie freiere Berechtigungen als die Sitzung, die ihn gestartet hat.
  - Wenn er mit einem anderen von Claude Code, Codex und Custom läuft, bekommt er die freieste Berechtigung dieses Agenten, die nicht freier ist als die der übergeordneten Sitzung; andere Agenten (Gemini CLI und Ähnliche) starten mit ihrem eigenen Standard.
  - Wenn du die Berechtigungen in der übergeordneten Sitzung umstellst, stellen sich ihre aktuellen und künftigen Hydor-Subagenten sofort mit um (nie freier als die übergeordnete Sitzung oder der strengere Modus eines genannten Agenten).
- **Ein Anteil am Limit.** Wenn die übergeordnete Sitzung ein Ausgabenlimit hat, bekommt jeder neue Hydor-Subagent einen Anteil von dem, was davon übrig ist, und das Limit der übergeordneten Sitzung deckt alle ab ([Limits für Subagenten](/guide/research#caps-for-subagents)).
- **Dasselbe Konto.** Ein Hydor-Subagent, der denselben Agenten wie seine übergeordnete Sitzung ausführt (Claude Code oder Codex), nutzt das Konto der übergeordneten Sitzung.
- **Nur wenige gleichzeitig.** Nur so viele Hydor-Subagenten einer Sitzung arbeiten gleichzeitig; der Agent wartet, bis einer fertig ist, bevor er einen weiteren startet.
- **Befristeter Zugriff auf verbundene Werkzeuge.** Bitte deinen leitenden Agenten beim Start eines Subagenten, nur die von dir genannten Werkzeuge bestimmter entfernter oder integrierter Konten für eine feste Zeit zuzulassen. Jedes Werkzeug muss bereits für den leitenden Agenten und einen neuen Subagenten verfügbar sein. Der leitende Agent kann den Zugriff vorzeitig entziehen. Die ursprüngliche Frist und der Entzug gelten auch beim Fortsetzen und bei einem neuen Versuch auf einer höheren Stufe.
  - Hydor prüft bei jedem Aufruf den aktuellen Zugriff des leitenden Agenten und die Regeln beider Sitzungen. Bei **Vorher fragen** wartet der Aufruf weiterhin auf deine Zustimmung. Nach Ablauf oder Entzug lehnt Hydor auch ausstehende Aufrufe im Postausgang ab. Bereits gesendete Aufrufe können fertig werden. Das gilt für Hydors Werkzeuge verbundener Konten. Ein eingeschränkter Subagent kann keine verbundenen Apps nutzen, die einen lokalen Befehl starten. Shell, Browser, Tresor und separat eingerichtete Werkzeuge haben eigene Berechtigungen.

### Festlegen, wie viele gleichzeitig arbeiten

Lege in [Einstellungen → Funktionen → Subagenten](/settings?s=children) unter **Gleichzeitig aktive Subagenten pro Sitzung** mit − und + einen Wert fest (in der Gruppe **Subagenten**; ihr (i) listet die Limits auf, die für Hydor-Subagenten gelten) ([dorthin](/settings?s=children&find=Working%20at%20once%2C%20per%20session)): von 1 bis 12, am Anfang 4. Gezählt werden die Hydor-Subagenten jeder Sitzung getrennt, nicht die der ganzen App. Eine Deep Research nutzt stattdessen ihre eigene Einstellung **Gleichzeitig aktive Forscher** und ein Schwarm seine **Schwarm-Größe**.

## Einen Schwarm auf ein schwieriges Problem ansetzen

Ein Schwarm setzt ein Team von Agenten auf ein Problem an. Ein leitender Agent zerlegt es in wirklich verschiedene Lösungsansätze (andere Methoden, andere Annahmen oder andere Sichtweisen) und startet für jeden ein Mitglied. Die Mitglieder veröffentlichen auf einem gemeinsamen Board, was sie ausprobieren und herausfinden, lesen die Beiträge der anderen und schreiben sich gegenseitig Nachrichten; der leitende Agent steuert, startet weitere Mitglieder, sobald andere fertig sind, und lässt die Antwort prüfen, bevor er sie dir gibt.

Gedacht ist das für schwierige Probleme mit vielen möglichen Wegen: einen Beweis, einen hartnäckigen Fehler, eine Frage, zu der niemand einen klaren Zugang hat. Es kostet ein Mehrfaches dessen, was ein einzelner Agent kostet.

### Einen Schwarm starten

1. Öffne auf der Startseite die **Optionen** und wähle **Schwarm**.
2. Wähle **Schwarm** („Bis zu 5 Agenten gleichzeitig, jeder aus seinem eigenen Blickwinkel“; die Zahl ist deine Schwarm-Größe).
3. Gib die Aufgabe ein und drücke auf **Starten**.

Die Zeile „Schwarm“ zeigt „Ein · 5 gleichzeitig“, und der Chip bei den Optionen nennt sie.

- **Schwarm-Größe** unten in diesem Menü führt dich zur passenden Einstellung.
- Wie bei einer Deep Research wird der Modus für deine nächste Sitzung nicht behalten, und nur einer der beiden kann aktiv sein.
- Ein Ausgabenlimit, das im selben Menü „Optionen“ gesetzt wird, gilt für den leitenden Agenten und alle Mitglieder.
- Der Editor einer Geplanten Aufgabe hat dieselbe Einstellung **Schwarm**, für einen Schwarm bei jeder Ausführung.

Wenn du zum ersten Mal **Schwarm** (oder **Kampagne**) wählst, erklärt dir ein Dialog namens „Bevor du Schwarm nutzt“, was der Modus tut, wofür er sich lohnt, wofür nicht und was er kostet. Mit **Schwarm nutzen** machst du weiter, mit **Abbrechen** lässt du ihn aus. Er erscheint einmal pro Modus, für dich, auf jedem Gerät, egal ob Tipps eingeschaltet sind oder nicht; wenn du einen Agenten bittest, die Tipps erneut zu zeigen, kommt er ebenfalls wieder.

Du kannst einen Schwarm auch innerhalb einer Sitzung ein- oder ausschalten oder in eine Kampagne umwandeln: Öffne ihr Menü (⋯) → **Sitzungseinstellungen** → **Schwarm** (der Hinweis dort lautet **Aus**, **Ein** oder **Kampagne**) und wähle **Aus**, **Schwarm** oder **Kampagne**.

- Die Änderung gilt ab deiner nächsten Nachricht: Der Agent der Sitzung (Claude Code oder Codex) startet vor dieser Nachricht mit den neuen Anweisungen und Werkzeugen neu, und die Unterhaltung geht weiter.
- Wenn du einen Schwarm einschaltest, wird eine Deep Research ausgeschaltet, und umgekehrt.
- Den Eintrag gibt es nicht bei einer vertraulichen Sitzung und nicht bei einer Sitzung, die eine andere Sitzung gestartet hat (ein Mitglied, ein Forscher, ein Subagent).
- Der Chip des Nachrichtenfelds neben dem **+** (seine **Optionen**) hat dieselbe Zeile **Schwarm**, unter **Berechtigungen**.

### So funktioniert ein Schwarm

Der leitende Agent zerlegt das Problem in Ansätze, die Mitglieder arbeiten parallel daran und teilen ihre Ergebnisse auf einem Board, und der leitende Agent steuert und lässt die Antwort prüfen, bevor sie dich erreicht.

```mermaid
flowchart TD
  A[Du gibst die Aufgabe] --> B[Der leitende Agent wählt verschiedene Ansätze]
  B --> C[Mitglied für Ansatz 1]
  B --> D[Mitglied für Ansatz 2]
  B --> E[Mitglied für Ansatz 3]
  C & D & E <--> F[Das Board: Fortschritt, Erkenntnisse, Fragen, Hinweise]
  F --> G[Der leitende Agent steuert, gibt Erkenntnisse weiter, startet weitere Mitglieder]
  G --> H[Eine unabhängige Prüfung der Antwort]
  H --> I[Die Antwort an dich, mit den gescheiterten Ansätzen]
```

1. Der leitende Agent arbeitet heraus, was die Aufgabe verlangt und wie eine geprüfte Antwort aussieht, und wählt bis zu deiner Schwarm-Größe viele verschiedene Ansätze (bei einem Beweis: ein direktes Argument, Widerspruch, Induktion, kleine Fälle und eine Computersuche, bekannte Ergebnisse).
2. Er startet pro Ansatz ein Mitglied. Jedes Mitglied ist ein Hydor-Subagent mit einem Auftrag: das ganze Problem, sein Ansatz, was als erledigt gilt und wie man es prüft, betitelt nach seinem Ansatz. Die Mitglieder nutzen Modell und Aufwand des leitenden Agenten, sofern dieser keine anderen wählt.
3. Die Mitglieder veröffentlichen während der Arbeit auf dem Board: **Fortschritt** (was sie versucht haben und wo sie stehen), **Erkenntnis** (ein Ergebnis, das die anderen sofort nutzen können), **Frage** (etwas, das sie beantwortet haben müssen) und **Hinweis**. Sie lesen das Board alle paar Schritte, bauen auf den Erkenntnissen der anderen auf, überspringen, was jemand ausgeschlossen hat, und beantworten Fragen, die an sie gerichtet sind.
4. Der leitende Agent erfährt in Paketen vom Board: Eine Erkenntnis, eine Frage oder eine Nachricht an ihn erreicht ihn innerhalb von etwa einer Minute; reiner Fortschritt alle paar Minuten.
   - Er gibt nützliche Erkenntnisse weiter, lenkt ein Mitglied, das feststeckt oder ein anderes wiederholt, auf einen neuen Ansatz, bittet ein Mitglied, das Ergebnis eines anderen zu prüfen, und startet Mitglieder für Ideen, die noch niemand ausprobiert hat, sobald andere fertig sind.
   - Jedes Mal, wenn er von ihnen hört, sucht er zuerst nach Mitgliedern, die untätig sind, feststecken oder sich gegenseitig wiederholen, nach Läufen, die eindeutig im Rückstand sind (er stoppt sie), und nach einem vielversprechenden Ergebnis, auf dem niemand aufbaut, und handelt sofort, statt dich zu fragen.
   - Er beantwortet die Fragen der Mitglieder selbst und gibt dir nur weiter, was nur du entscheiden kannst (das Ziel, die Limits, Geld, Keys, alles, was veröffentlicht wird).
   - Wenn der größte Teil der Zeit oder des Budgets verbraucht ist, eröffnet er keine neuen Ansätze mehr und lässt das beste Ergebnis prüfen und abschließen.
5. Bevor er zum Schluss kommt, lässt der leitende Agent die Antwort unabhängig prüfen: durch ein anderes Mitglied, durch eine Berechnung oder durch seine eigene sorgfältige Prüfung.
6. Ist das Problem gelöst oder sind die Ansätze ausgeschöpft, stoppt er die Mitglieder, die noch arbeiten, und gibt dir die Antwort: das Ergebnis, wie es gefunden und geprüft wurde und welche Ansätze warum gescheitert sind.

Ein Mitglied, das seinen Ansatz abgeschlossen hat, schickt seinen Bericht an den leitenden Agenten. Eine Nachricht an ein Mitglied, das nicht arbeitet, weckt es auf.

**Ein Schwarm mit einem Ziel**: Eine Sitzung, die einen Schwarm leitet, kann ein Ziel haben, das die App prüft. Jede Runde ist dann die Arbeit des ganzen Schwarms, und die App, nicht der leitende Agent, entscheidet, wann es fertig ist. Siehe [Ein Ziel für einen Schwarm](/guide/goals#a-goal-for-a-swarm).

### Verfolgen: die Leiste und das Board

Die Sitzung des leitenden Agenten hat über dem Nachrichtenfeld eine Leiste: **Schwarm** · zuerst „wählt seine Ansätze“, dann etwa „3 arbeiten · 2 fertig · 14 Beiträge“, und **Board**.

![Das Schwarm-Board: seine Mitglieder, jeweils mit dem, was sie gerade tun, und die Beiträge, die sie geschrieben haben, die neuesten zuerst](images/research-swarm.webp)

Auch die Sitzung jedes Mitglieds hat eine Leiste: „Im Schwarm von“ und der Titel des leitenden Agenten („seine Beiträge und sein Bericht gehen dorthin“), mit **Board** und **Führen**. In der Seitenleiste stehen die Mitglieder unter dem leitenden Agenten, zusammengefasst in einer Zeile wie „5 Schwarm-Mitglieder · 3 arbeiten“.

**Board** öffnet das Schwarm-Board (auf dem Smartphone vom unteren Bildschirmrand aus):

- **Mitglieder**: wie viele arbeiten und wie viele gleichzeitig arbeiten dürfen, dann jedes Mitglied mit dem, was es gerade tut, oder „Durchlauf beendet“, „Gestoppt“ oder „Mit einem Fehler gestoppt“. Klicke auf ein Mitglied, um seine Sitzung zu öffnen; **Leitenden Agenten öffnen** führt zum leitenden Agenten. Solange der leitende Agent seine Ansätze noch nicht gewählt hat, steht in der Liste, dass noch keines gestartet ist.
- **Beiträge**: alles, was veröffentlicht wurde, die neuesten zuerst. Jeder Beitrag zeigt, wer ihn geschrieben hat (Leitender Agent oder der Titel des Mitglieds), für wen er war, wenn er an ein Mitglied oder an den leitenden Agenten ging, seine Art (Fortschritt, Erkenntnis, Frage, Hinweis) und wie lange er her ist. Wechsle zwischen **Alle**, **Erkenntnisse** und **Fragen**. Neue Beiträge erscheinen, sobald sie eintreffen.

### Mitglieder stoppen

**Alle stoppen** auf dem Board (nur sichtbar, solange Mitglieder arbeiten) stoppt jedes Mitglied, das noch arbeitet. Gestoppte Mitglieder behalten, was sie getan haben, und neue Beiträge wecken sie nicht mehr auf. Der leitende Agent erfährt, dass du sie gestoppt hast, und kann einem von ihnen trotzdem weitere Aufgaben geben. Der leitende Agent stoppt die Mitglieder selbst, sobald das Problem gelöst ist.

### Die Schwarm-Größe einstellen

Unter [Einstellungen → Funktionen → Subagenten](/settings?s=children) legt **Schwarm-Größe** (in der Gruppe **Schwarm**; [direkt dorthin](/settings?s=children&find=Swarm%20size)) fest, wie viele Mitglieder eines Schwarms oder einer Kampagne gleichzeitig arbeiten: von 1 bis 16, zu Beginn 5. Jedes Mitglied kostet etwa so viel wie ein Agent; der leitende Agent startet weitere, sobald andere fertig sind.

## Eine große Änderung mit einer Kampagne durchführen

Eine Kampagne ist die andere Art von Schwarm, für eine große Änderung an einer ganzen Codebasis statt für ein schwieriges Problem: eine Migration, ein Framework-Upgrade, eine Umbenennung überall. Sie braucht einen Ordner, der ein Git-Repository ist.

- **Starte sie** an derselben Stelle: **Optionen** → **Schwarm** → **Kampagne** („Eine große Änderung in Teilen, jedes in einem Worktree“). Die Zeile „Schwarm“ zeigt dann „Kampagne · 5 gleichzeitig“.
- **In einer Sitzung, die schon läuft**, erreichst du dasselbe ab deiner nächsten Nachricht über ihr Menü (⋯) → **Sitzungseinstellungen** → **Schwarm** → **Kampagne**.

So läuft sie ab:

1. Der leitende Agent zerlegt die Änderung in Teile (Pakete, Module, Ordner) und veröffentlicht sie als seinen Plan.
2. Ein Mitglied erstellt jeden Teil auf einem eigenen Branch in einem neuen Worktree, höchstens so viele gleichzeitig wie deine Schwarm-Größe, führt seine Prüfungen aus und meldet den Teil als erledigt oder gescheitert; ein gescheiterter Teil bekommt noch einen weiteren Versuch.
3. Der leitende Agent führt die fertigen Teile nacheinander zusammen und lässt nach jedem die Prüfungen laufen (oder öffnet für jeden einen Pull-Request, wenn du das verlangt hast) und berichtet, was sich geändert hat und was gescheitert ist.

Ihre Leiste zeigt „Kampagne · 12 von 40 Teilen erledigt · 2 gescheitert“, und ihr Board zeigt neben den Beiträgen die Teile und ihren jeweiligen Stand. Siehe [Kampagnen: eine große Änderung in vielen Teilen](/guide/engineering#campaigns-a-big-change-in-many-parts).

## Eine Zweitmeinung zu einem Durchlauf einholen

Bei einer Zweitmeinung prüft das Modell eines anderen Unternehmens, was ein Agent in einem Durchlauf getan hat, im Vergleich zu dem, worum du gebeten hast: die geänderten Dateien, die ausgeführten Befehle und seine Antwort. Die Antwort des Agenten behandelt es als Behauptungen, die zu prüfen sind, nicht als Beweis.

Der Prüfer sucht nach dem, was:

- **Fehlt**: verlangt, aber nicht getan, oder behauptet, aber nicht getan;
- **Falsch** ist: Fehler, falsche Fakten oder Zahlen, eine missverstandene Anfrage;
- **riskant** ist: Änderungen, die etwas kaputt machen, Daten verlieren oder Geheimnisse preisgeben könnten;
- **Zusätzlich** ist: Änderungen, die niemand verlangt hat und die im Weg sind.

### Eine anfordern

1. Öffne das Menü der Sitzung (⋯) und wähle **Zweitmeinung**.
2. Wähle unter **Wer prüft es?** den Prüfer. Der vorgeschlagene steht zuerst.
3. Wähle unter **Durchlauf auswählen** den Durchlauf, der geprüft werden soll. Der letzte abgeschlossene Durchlauf ist vorausgewählt; bis zu 12 neuere werden aufgelistet, jeweils mit dem Zeitpunkt und der Anzahl der geänderten Dateien.
4. Drücke auf **Fragen** (die Schaltfläche nennt den Prüfer: zum Beispiel **Codex fragen**).

Eine Karte erscheint sofort unter diesem Durchlauf und füllt sich, sobald der Prüfer antwortet, meist innerhalb von ein bis zwei Minuten. Ein Durchlauf, der noch läuft, kann erst geprüft werden, wenn er beendet ist. Auf dem Smartphone öffnet sich der Dialog vom unteren Bildschirmrand aus.

### Wer die Arbeit prüfen kann

Nur ein Modell von einem anderen Unternehmen als dem, dessen Modell die Arbeit gemacht hat, damit niemand sich selbst prüft:

| Die Sitzung läuft mit | Sie kann geprüft werden von |
| --- | --- |
| **Claude Code** oder jeder Sitzung mit einem Anthropic-Modell | **Codex** (über das Programm Codex) oder einem der Custom-Modelle, das nicht von Anthropic ist |
| **Codex** oder jeder Sitzung mit einem OpenAI-Modell | **Claude** (Sonnet, über Claude Code) oder einem der Custom-Modelle, das nicht von OpenAI ist |
| Jede andere Sitzung (Custom oder ein anderer Agent mit dem Modell eines anderen Herstellers) | Claude, Codex oder einem der Custom-Modelle von einem anderen Hersteller als dem des Modells der Sitzung |

Claude und Codex werden nur angeboten, wenn du bei ihnen angemeldet bist (und damit auch die Modelle ihrer Tarife). Ohne das jeweils andere Programm ist der vorgeschlagene Prüfer eines deiner Custom-Modelle von einem anderen Hersteller: eines, das die Leistungsstufe **Am besten**, **Max** oder **Standard** von Custom nennt, sofern es eines gibt. Wenn es auch kein Modell eines anderen Herstellers gibt, füge unter [Einstellungen → Modelle](/settings?s=models) eines hinzu.

Die Modelle von Custom sind die, die du unter [Einstellungen → Modelle](/settings?s=models) hinzugefügt hast. Der Prüfer liest nur: Claude und Codex dürfen Dateien im Ordner der Sitzung öffnen, um etwas Bestimmtes zu prüfen, ändern aber nichts. Neben dem Durchlauf selbst sieht der Prüfer zum Kontext deine erste Nachricht in der Sitzung und deine Nachricht vor diesem Durchlauf. Wenn die Änderungen zu groß sind, um sie vollständig zu zeigen, wird ein Teil weggelassen, und die Karte weist darauf hin.

### Was die Karte zeigt

Die Überschrift der Karte lautet **Zweitmeinung** und der Name des Prüfers, dann:

- Während er arbeitet: „Arbeit wird geprüft“ und wie lange es bisher gedauert hat, mit einer Zeile, die sagt, was der Prüfer gerade liest.
- Wenn er fertig ist: die Befunde nach Schweregrad („1 kritisch · 2 wichtig“), **Sieht gut aus** (mit der Anzahl kleinerer Punkte, falls es welche gibt) oder **Kein klares Urteil**, wenn die Antwort nicht als Befunde gelesen werden konnte.
- Wenn es fehlgeschlagen ist: **Keine Antwort**, mit dem Grund (das Programm des Prüfers ist hier nicht installiert, er hat innerhalb von 8 Minuten keine Antwort gegeben oder die App wurde in der Zwischenzeit neu gestartet) und **Erneut versuchen**.


![Die Karte einer Zweitmeinung unter einem Durchlauf, geöffnet: die Zusammenfassung des Prüfers und sein schwerwiegendster Befund, die kleineren eingeklappt](images/research-opinion.webp)

Klicke auf die Überschrift, um die Karte zu öffnen oder einzuklappen. Darin stehen die Zusammenfassung des Prüfers und seine Befunde, die schlimmsten zuerst. Jeder Befund hat:

- seinen Schweregrad: **Kritisch** (so wie es ist falsch, defekt oder unsicher), **Wichtig** (behebe es, bevor du dich auf die Arbeit verlässt) oder **Geringfügig** (einen Blick wert, kann ruhig bleiben);
- einen kurzen Titel sowie die Datei und die Zeile, um die es geht (klicke darauf, um die Datei dort zu öffnen);
- was falsch ist, warum es wichtig ist und wie man es behebt.

Wenn es schwerwiegendere Befunde gibt, werden die kleineren unter **N kleinere anzeigen** eingeklappt (**Kleinere Befunde ausblenden** klappt sie wieder ein). Das × schließt die Karte.

### Die Punkte an den Agenten senden

- Die Senden-Schaltfläche neben einem Befund (ein Papierflieger: **An Agenten senden**) legt ihn ins Nachrichtenfeld, bereit zum Senden oder Bearbeiten.
- **Alles an den Agenten senden** legt alle angezeigten Befunde auf einmal ins Nachrichtenfeld.
- Während der Agent arbeitet, fügt **Alle in die Warteschlange stellen** (oder **In Warteschlange stellen**) sie der Warteschlange der Sitzung hinzu, damit sie an den Agenten gehen, wenn sein Durchlauf endet.

Die Nachricht nennt den Prüfer, listet jeden Punkt mit Schweregrad und Datei auf und bittet den Agenten, jeden gegen seine Arbeit zu prüfen, zu beheben, was sich bestätigt, und zu sagen, welche er stehen lässt und warum.

## Modelle in der Arena vergleichen

Die Modell-Arena schickt denselben Prompt gleichzeitig an zwei oder drei Modelle. So kannst du ihre Antworten nebeneinander vergleichen und die beste behalten. Bevor du eine behältst, können die Modelle die Antworten der anderen debattieren, und eines von ihnen kann die Antworten zu einer einzigen zusammenführen.

Ein Claude Code oder Codex, bei dem du nicht angemeldet bist, wird nicht angeboten. Jede Antwort, die du behältst, fließt in eine Bewertung ein, die zeigt, welche Modelle bei deinen eigenen Aufgaben gewinnen.

```mermaid
flowchart TD
  A[Ein Prompt] --> B[Dein erstes Modell]
  A --> C[Ein zweites Modell]
  A --> D[Ein drittes Modell, falls du eines gewählt hast]
  B & C & D --> E[Antworten nebeneinander vergleichen]
  E --> F[Optional: eine Debatte über 1 bis 3 Runden]
  F --> G[Optional: ein Modell führt die Antworten zusammen]
  E --> H[Dieses behalten]
  F --> H
  G --> H
  H --> I[Die anderen Sitzungen werden archiviert und die Bewertungen ändern sich]
```

### Ein Spiel starten

1. Wähle auf der Startseite unter **Optionen → Ausführungsumgebung** das Programm und unter **Modell** im Nachrichtenfeld das Modell. Das ist das erste Modell im Vergleich.
2. Öffne **Optionen** → **Arena** und wähle **Modelle vergleichen** („Derselbe Prompt an mehrere Modelle, nebeneinander“) oder **Debattieren** („Sie lesen die Antworten der anderen und überarbeiten ihre eigene, dann führt eines sie zusammen“).
3. Hake unter „Neben dem gewählten Modell auch fragen (bis zu 2)“ ein oder zwei weitere Modelle an. Die Liste bietet jeweils ein paar Modelle von Claude Code, Codex und Custom sowie die anderen Agenten, die du hinzugefügt hast. Ist sie lang, grenzt ein Feld **Modell suchen** sie ein.
4. Gib den Prompt ein und drücke **Starten**.

Die Arena-Zeile lautet „+1 Modell“ oder „+2 Modelle“ („Debatte · +2 Modelle“ bei einer Debatte“), und der Chip bei den Optionen nennt sie. Dieser Browser merkt sich deine letzte Auswahl, aber die Arena bleibt für deine nächste Sitzung nicht eingeschaltet.

![Das Menü „Optionen“ bei der Arena-Auswahl: „Modelle vergleichen“ ist gewählt, dazu Modelle, die neben dem ersten laufen](images/research-arena-start.webp)

Bei **Debattieren** wählst du unter **Runden** eine bis drei (zu Beginn zwei). Sobald alle Modelle geantwortet haben, führt das Spiel die Runden und danach das Zusammenführen von selbst aus, wie unten beschrieben. Welche Antwort du behältst, entscheidest aber weiterhin du.

Wenn du zum ersten Mal **Modelle vergleichen** oder **Debattieren** wählst, erklärt ein Dialog namens „Bevor du die Arena nutzt“, was sie macht, wofür sie sich lohnt, wofür nicht und was sie kostet. Drücke **Arena nutzen**, um fortzufahren, oder **Abbrechen**. Er erscheint für dich einmalig auf allen Geräten, egal ob die Tipps an oder aus sind.

Anders als eine Deep Research oder ein Schwarm ist die Arena nur auf der Startseite wählbar: Sie schickt deine erste Nachricht an die anderen Modelle und lässt sich deshalb nicht zu einer Sitzung hinzufügen, die schon läuft.

Jedes Modell arbeitet in einer eigenen Sitzung, mit demselben Prompt, denselben Anhängen, demselben Ordner und denselben Sitzungseinstellungen (Agent, Memory, Ausgabenlimit) sowie mit dem üblichen Aufwand und den üblichen Berechtigungen seines Agenten. Schalte in einem Git-Repository im Ordner-Menü **Neuer Worktree** ein, damit jedes Modell seine eigene Kopie des Codes bekommt und nicht alle denselben Ordner ändern. Kann ein Modell nicht starten, sagt dir die App das, und das Spiel läuft ohne es weiter.

### Antworten vergleichen und die beste behalten

Jede Sitzung in einem Spiel hat über dem Nachrichtenfeld eine Leiste: **Arena** · „derselbe Prompt ging an andere Modelle“, mit **Antworten vergleichen**. Das öffnet die Vergleichsseite: oben der Prompt, darunter eine Spalte pro Modell mit seiner letzten Antwort, die sich füllt, während sie eintrifft. Auf einem breiten Bildschirm stehen die Spalten nebeneinander, auf einem Smartphone untereinander.

![Die Vergleichsseite: der Prompt, die Steuerung für Debattieren und Merge und je eine Spalte für die Antwort jedes Modells mit „Dieses behalten“ darunter](images/research-arena.webp)

- **Dieses behalten** (sobald das Modell geantwortet hat) behält seine Antwort. Seine Sitzung gewinnt das Spiel, und die anderen Sitzungen werden archiviert: Sie verschwinden aus deiner Sitzungsliste, lassen sich aber weiterhin öffnen. Die Spalten zeigen dann **Behalten** und **Archiviert**.
- **Öffnen** führt zur Sitzung eines Modells. Bei dem behaltenen steht **Hier fortsetzen**, um die Unterhaltung mit dem Gewinner weiterzuführen.
- **Welche Modelle gewinnen** (auf einem Smartphone **Board**) öffnet Nutzung → Arena.

### Vor dem Behalten debattieren und zusammenführen

Wenn alle Modelle geantwortet haben, erscheinen über den Spalten **Debattieren** und **Merge**. Nichts wird von selbst behalten: Du drückst weiterhin **Dieses behalten**.

Bei **Debattieren** diskutieren die Modelle 1, 2 oder 3 Runden lang (daneben **1 Runde**, **2 Runden**, **3 Runden**; zu Beginn zwei). In jeder Runde tut jedes Modell Folgendes:

1. Es liest die letzten Antworten der anderen, die es als Antwort A, B und C ohne die Namen der Modelle sieht.
2. Es sagt, wo es widerspricht und warum.
3. Es antwortet erneut.

Das geschieht in der eigenen Sitzung jedes Modells, die Nachrichten stehen also auch in diesen Unterhaltungen. Nach jeder Runde listet ein Hilfsmodell die Punkte auf, in denen sich die Antworten einig sind, und die, die noch strittig sind. Eine Debatte endet früher, wenn kein Punkt mehr strittig ist oder sich keine Antwort mehr ändert. Ein Modell, das mit einem Fehler abbricht, scheidet aus, während die anderen weitermachen.

- Die Tabs über den Spalten, **Erste Antworten**, **Runde 1**, **Runde 2** und so weiter, zeigen jede Runde in den Spalten. Die Teile, die seit der vorigen Runde neu oder geändert sind, werden an ihrer Seite markiert. **Wo es widerspricht** unter dem Namen eines Modells öffnet, was es beanstandet hat.
- Ein Streifen über den Spalten listet für die angezeigte Runde **Einig** und **Noch strittig** auf, mit der Position jedes Modells zu einem strittigen Punkt. Kann kein Hilfsmodell antworten, sagt der Streifen das, statt etwas aufzulisten.
- Bei eingeschaltetem **Neuer Worktree** ist eine Runde ein Code-Review: Jedes Modell liest die Änderungen der anderen als Diffs, hinterlässt **Prüfkommentare** nach Datei und Zeile und darf seine eigenen Dateien ändern.
- **Stoppen** beendet eine laufende Debatte oder ein laufendes Zusammenführen. Was bis dahin getan wurde, bleibt erhalten. **Erneut debattieren** startet eine neue Debatte, nachdem eine gestoppt wurde oder fehlgeschlagen ist. Ein Spiel wird nur einmal debattiert, und nicht mehr, nachdem es zusammengeführt oder eine Antwort behalten wurde.

Bei **Merge** schreibt ein Modell aus dem Besten jeder Antwort eine einzige Antwort.

- **geschrieben von** neben der Schaltfläche nennt das Modell, das zu Beginn das in deiner Arena am höchsten bewertete ist, und öffnet eine Liste, in der du ein anderes wählen kannst.
- Die zusammengeführte Antwort ist eine eigene Sitzung, die unter den Spalten als **Zusammengeführt** erscheint. Jeder Teil ist mit dem Modell markiert, von dem er stammt, dazu gibt es eine Liste **Noch strittig** mit dem, was die Antworten nicht geklärt haben.
- Nach einer Debatte beginnt sie dort, wo die Debatte die Antworten hinterlassen hat.
- In einem Worktree-Spiel arbeitet sie im Ordner des Modells, das sie schreibt, und wendet dort die besten Ideen aus den Änderungen der anderen an.
- Behalte sie wie jede andere Antwort. **Erneut zusammenführen** archiviert den ersten Merge und schreibt einen weiteren mit dem Modell, das du wählst.

Eine Debatte kostet in jeder Runde einen weiteren Durchgang pro Modell, dazu einen kurzen Aufruf des Hilfsmodells, um die Punkte aufzulisten. Ein Merge kostet eine weitere Sitzung.

### Sehen, welche Modelle gewinnen

[Nutzung → Arena](/arena) (im Suchfeld, Strg+K, heißt es „Modell-Arena“) zeigt **Welche Modelle bei deinen Aufgaben gewinnen**: jedes Modell mit seiner **Bewertung**, wie oft es von den gespielten Spielen **Behalten** wurde, und seiner **Siegquote** (auf einem Smartphone nicht angezeigt). Die Bewertung ist eine Elo-Zahl, wie sie zur Rangliste von Schachspielern dient, und beginnt bei 1000: In jedem Spiel, das du entschieden hast, hat die Antwort, die du behalten hast, jede der anderen geschlagen.

Eine zusammengeführte Antwort, die behalten oder von einer anderen geschlagen wird, zählt als eine Zeile namens **Zusammengeführt**, egal welches Modell sie geschrieben hat: So siehst du, ob Zusammenführen besser ist als Auswählen. Darunter listet **Spiele** deine letzten Spiele (bis zu 100) auf: den Prompt, die Modelle und wann, mit dem Gewinner markiert, oder **Öffnen** bei einem Spiel, das du noch nicht entschieden hast. Klicke auf eines, um seine Antworten zu vergleichen.

## Ein Ausgabenlimit für eine Sitzung festlegen

Ein Ausgabenlimit ist der Höchstbetrag, den eine Sitzung ausgeben darf, zu API-Preisen: das, was ihre Tokens über die API kosten würden, egal mit welchem Tarif du tatsächlich zahlst. Wenn sie ihn erreicht, hält der Agent an, bis du das Limit erhöhst. Es ist ein guter Begleiter für alles, was viele Agenten laufen lässt: eine Deep Research, einen Schwarm, Subagenten, ein Arena-Spiel.

### Was zählt

- Die eigenen Modellaufrufe der Sitzung, einschließlich der eigenen Subagenten ihres Agenten (zum Beispiel Claude-Code-Subagenten).
- Die Hydor-Subagenten, die sie gestartet hat: Ihr Limit deckt auch sie ab.
- Modelle auf diesem Computer (über Ollama oder vLLM) kosten nichts.
- Tokens ohne bekannten Preis lassen sich nicht zählen. Der Limit-Dialog sagt das, wenn die Sitzung deshalb möglicherweise mehr ausgegeben hat.

Was Sitzungen insgesamt kosten, steht unter [Nutzung, Limits und Kosten](/guide/usage).

### Ein Limit beim Start festlegen

Öffne auf der Startseite **Optionen** → **Ausgabenlimit**. Gib einen Betrag in Dollar ein und drücke **Set** (oder die Eingabetaste), oder wähle $1.00, $5.00, $10.00 oder $25.00. **Keine Obergrenze** entfernt es. Der Chip bei den Optionen nennt dann das Limit („$5.00 Limit“).

Anders als bei einer Deep Research, einem Schwarm oder der Arena bleibt das gewählte Limit bestehen: Deine nächsten Sitzungen starten damit, auf jedem Gerät, bis du es änderst.

### Das Limit einer Sitzung festlegen oder ändern

Öffne das Menü der Sitzung (⋯) → **Sitzungseinstellungen** → **Ausgabenlimit** (das aktuelle Limit steht daneben).

![Das Fenster „Ausgabenlimit“: was die Sitzung bisher ausgegeben hat, das Limit mit seinen schnellen Beträgen und die Punkte, an denen sie dich fragt](images/research-cap.webp)

Der Dialog zeigt **Bisher ausgegeben**, aufgeteilt auf diese Sitzung und ihre Hydor-Subagenten, falls sie welche hat („Diese Sitzung $1.20, ihre Hydor-Subagenten $0.80“; der Dialog ergänzt „Subagenten, die sie startet, zählen auch.“), und bei einem Hydor-Subagenten, wie viel vom Limit seines übergeordneten Agenten ausgegeben ist. Gib einen Betrag unter **Ausgabenlimit** ein oder wähle $1.00, $5.00, $10.00 oder $25.00 und drücke dann **Limit festlegen** (oder **Ändern**). **Limit entfernen** nimmt es weg.

Ein Limit kann von $0.01 bis $100,000 reichen. Ist es nicht höher als das, was die Sitzung schon ausgegeben hat, warnt der Dialog, dass die Sitzung gestoppt bleibt. Auf einem Smartphone öffnet sich der Dialog vom unteren Bildschirmrand.

### Die Leiste über dem Nachrichtenfeld

Solange eine Sitzung ein Limit hat, zeigt eine Leiste über ihrem Nachrichtenfeld, wie viel davon ausgegeben ist („$1.20 von $5.00“), mit einer Linie, die sich füllt: ab 80 % bernsteinfarben, beim Limit rot, wo **Ausgabenlimit erreicht** steht. Haben Hydor-Subagenten einen Teil davon ausgegeben, steht zusätzlich „mit Subagenten“ (auf einem breiteren Bildschirm). Zeige auf die Beträge, um die Aufteilung zu sehen. **Ändern** (oder **Erhöhen**, sobald es erreicht ist) öffnet den Limit-Dialog.

### Checkpoints: unterwegs nachfragen

Eine Sitzung mit Limit fragt dich auch schon vor dem Limit: Das Feld **Mich fragen bei** im Limit-Dialog listet die Punkte auf (standardmäßig 50 % und 80 % des Limits).

- **Eigenen Agenten hinzufügen** als Anteil wie „30 %“, als Betrag wie „$2.50“ oder als Anteil am Nutzungsfenster deines Tarifs wie „w30“, dann **Checkpoints speichern**.
- **Bei einem Checkpoint** pausiert der Durchgang, ebenso seine laufenden Hydor-Subagenten, und eine Karte sagt „$3.00 von $5.00 ausgegeben“ mit **Weiterlaufen**, **Limit erhöhen …**, **Auf ein günstigeres Modell wechseln** und **Stoppen**.
- **Die Leiste** über dem Nachrichtenfeld zeigt die Checkpoints als Striche und „Pausiert: fragt nach“, solange die Karte wartet.
- Jeder Checkpoint fragt einmal. Sitzungen, die von selbst laufen (Hydor-Subagenten, Geplante Aufgaben, Apps), haben keine, solange du keine festlegst.

Alles dazu steht unter [Nutzung, Limits und Kosten](/guide/usage#ask-me-at-checkpoints), ebenso die täglichen und monatlichen Budgets über alle Sitzungen hinweg.

### Was beim Limit passiert

Das Limit wird nach jedem Modellaufruf geprüft, ein Durchgang stoppt also direkt nach dem Aufruf, der es erreicht (die Summe kann ein wenig über dem Limit enden):

- Der Agent hält an, und ein Hinweis unter dem Durchgang sagt „Am Ausgabenlimit gestoppt“ mit dem, was vom Limit ausgegeben wurde, und **Limit erhöhen …**. Eine Benachrichtigung nennt die Sitzung, die gestoppt hat.
- Ihre laufenden Hydor-Subagenten stoppen ebenfalls. Ihr Hinweis sagt, dass die Sitzung, die sie gestartet hat, ihr Ausgabenlimit erreicht hat, mit **Öffnen**, um dorthin zu gehen.
- Neue Nachrichten warten. Eine Nachricht, die du sendest, wird nicht gesendet: Eine Benachrichtigung sagt, dass das Limit erreicht ist, und dein Text kommt zurück ins Nachrichtenfeld. Nachrichten in der Warteschlange werden zurückgehalten („Die Warteschlange ist angehalten“), bis du das Limit erhöhst oder entfernst.

### Das Limit erhöhen oder entfernen

Klicke auf **Erhöhen** in der Leiste oder auf **Limit erhöhen …** im Hinweis (oder nutze das Menü der Sitzung) und lege dann ein Limit über dem fest, was die Sitzung ausgegeben hat, oder entferne es. Zurückgehaltene Nachrichten in der Warteschlange gehen dann raus. Ein Hydor-Subagent, der durch das Limit seines übergeordneten Agenten gestoppt wurde, nimmt wieder Nachrichten an, sobald das Limit des übergeordneten Agenten erhöht ist.

### Limits für Subagenten

Jeder neue Hydor-Subagent bekommt ein eigenes Limit: einen gleichen Anteil von dem, was vom Limit des übergeordneten Agenten noch übrig ist, aufgeteilt auf den übergeordneten Agenten und so viele Hydor-Subagenten, wie gleichzeitig arbeiten dürfen. Das Limit des übergeordneten Agenten deckt weiterhin alle ab, sodass bei seinem Erreichen alle stoppen. Ist nichts mehr davon übrig, kann der Agent keine weiteren Hydor-Subagenten starten und wird angewiesen, mit dem abzuschließen, was er hat.

### Limits für Geplante Aufgaben und Apps

- **Geplante Aufgaben**: Der Editor einer Aufgabe ([Einstellungen → Geplante Aufgaben](/settings?s=tasks), **Neue Aufgabe** oder das Menü einer Aufgabe → **Bearbeiten**) hat das **Ausgabenlimit** der Startseite in seiner Einstellungszeile, und **Stoppt oberhalb von $** unter **Jeder Lauf** legt dasselbe Limit fest. Lass das Feld leer für kein Limit.
  - Die Sitzung jedes Laufs stoppt dort.
  - Es gilt für Läufe, die eine neue Sitzung starten. Ein Lauf, der in eine bestehende Sitzung postet, arbeitet innerhalb des eigenen Limits dieser Sitzung.
  - Eine Aufgabe, die ein Agent aus einer Unterhaltung heraus für dich einrichtet, startet jeden Lauf mit den Einstellungen dieser Unterhaltung, einschließlich ihres Limits. Siehe [Geplante Aufgaben](/guide/tasks).
- **Apps**: Die **Grenzen** einer App haben **Maximale Kosten pro Lauf (US$)**. Siehe [Apps](/guide/apps).

## Einen Agenten fragen

- „Starte eine ausführliche Recherche zu Wärmepumpen für ein Haus aus den 1930er-Jahren, mit 6 Forschern gleichzeitig, einem Word-Bericht und einem Limit von 10 $.“
- „Wie weit ist die ausführliche Recherche in meiner Sitzung ‚EV-Ladegeräte im Vergleich‘?“
- „Schalte in meiner Sitzung ‚EV-Ladegeräte im Vergleich‘ ab meiner nächsten Nachricht die ausführliche Recherche mit 6 Forschern und einem Word-Bericht ein.“
- „Stelle meine Sitzung ‚Instabile Tests‘ auf einen Schwarm um und wieder auf einen einzelnen Agenten, wenn ich es sage.“
- „Setze für diese Sitzung ein Ausgabenlimit von 5 $ und sag mir, wie viel sie bisher ausgegeben hat.“
- „Frag mich in dieser Sitzung bei 2 $ und 4 $ nach, mit einem Limit von 5 $.“
- „Lass pro Sitzung bis zu 6 Subagents gleichzeitig arbeiten und mach Schwärme 8 Agenten groß.“
- „Starte einen Subagenten, der 15 Minuten lang nur die Suchfunktion des verbundenen E-Mail-Kontos nutzen darf. Entziehe ihm den Zugriff, sobald er fertig ist.“
- „Welche dieser Subagents hat Hydor gestartet und welche Claude Code?“
- „Worauf wartet das Rechercheteam, und braucht jemand meine Genehmigung?“
- „Hol eine zweite Meinung zum letzten Zug meiner Sitzung ‚Billing-Refactoring‘ ein und sag mir, was dabei herauskam.“
- „Welche Modelle gewinnen in meiner Arena? Behalte im letzten Vergleich die Antwort von Claude Code.“
- „Lass die Antworten meines letzten Arena-Vergleichs zwei Runden lang debattieren und führe sie dann mit dem am höchsten bewerteten Modell zusammen.“

- „Zählt ein Subagent doppelt, während seine erste Nachricht gesendet wird?“ (Nein: Er belegt einen Platz.)
