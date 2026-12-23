# Memory

Agents in Hydor merken sich von einer Sitzung zur nächsten, was wichtig ist: Fakten über dich, über jedes Projekt und den Stand einer Aufgabe, dazu ein Profil von dir, mit dem jeder Agent startet. Dieses Thema behandelt, was sie behalten und wann, dein Profil, womit ein Agent startet, wie du Gespeichertes ansiehst, korrigierst oder rückgängig machst, und alles unter Einstellungen → Memory, einschließlich der Bedeutungssuche und der Aufräumroutine, die von selbst läuft.

Nutze es, damit Agenten nicht dieselben Fragen zweimal stellen und du immer weißt, was sie wissen.

![Einstellungen → Memory: was Agenten über dich und deine Projekte behalten](images/memory.webp)

## Was Agenten behalten

Memory besteht aus drei Teilen, die zusammenarbeiten:

- **Memory-Notizen**: kurze Fakten, mit denen jeder Agent startet, über dich, ein Projekt oder eine Sitzung. Um sie geht es in diesem Thema größtenteils.
- **Wiki-Memory**: längere Artikel mit ihren Quellen, die Agenten für jedes Projekt (und einen gemeinsamen Satz) führen, geschrieben aus den Dokumenten, den Unterhaltungen und den Commits des Projekts (siehe [Wiki-Memory](/guide/wiki-memory)). Agenten bekommen ungefragt eine Zeile zu den Artikeln, die zu deiner Anfrage passen, und die laufenden Pläne des Projekts.
- **Dokumente**: die Dateien selbst, die Agenten durchsuchen und zitieren und die sie nicht ungefragt bekommen. Sie liegen im [Gemeinsamen Wissen](/knowledge) und im Tab **Memory** jedes Projekts, zwischen seinen Notizen und Wiki-Artikeln (der Chip **Dokumente**; siehe [Projekte und Wissen](/guide/projects)).

Der Tab **Memory** eines Projekts zeigt alle drei in einer Liste, mit einem Suchfeld darüber (siehe [Der Memory-Tab eines Projekts](/guide/wiki-memory#a-projects-memory-tab)). Wenn ein Dokument hinzugefügt oder geändert wird, liest das Hilfsmodell es, ergänzt das Memory des Projekts um ein paar Notizen und aktualisiert dessen Wiki (siehe [Aus neuen Dokumenten lernen](/guide/wiki-memory#learn-from-new-documents)).

Memory-Notizen sind kurz: Jede besteht aus ein bis zwei Sätzen, höchstens 500 Zeichen. Jeder Agent, den die App startet, teilt sie: Claude Code, Codex, Custom und die Agenten, die ACP sprechen, wie Gemini CLI. Das eigene Memory von Claude Code und Codex bleibt in den Sitzungen, die die App startet, ausgeschaltet. Diese Notizen sind also das eine Memory, das alle gemeinsam nutzen, und du kannst alles sehen und rückgängig machen, was sie behalten.

Jede Notiz gehört zu einem von drei Orten:

| Ort | Was er enthält | Wer sie bekommt |
| --- | --- | --- |
| **Über dich** | Dauerhafte Fakten und Vorlieben über dich („Bevorzugt metrische Einheiten“, „Mag kurze Antworten“, „Arbeitet meist in Python“). | Jede Sitzung. |
| **Ein Projekt** | Fakten über ein Projekt: seine Konventionen, die Befehle zum Bauen und Testen, wo was liegt, getroffene Entscheidungen. | Sitzungen, die in diesem Projekt arbeiten. |
| **Eine Sitzung** | Wo eine Aufgabe steht, damit diese Sitzung beim Weitermachen anknüpfen kann. Diese Notizen verschwinden, wenn die Sitzung gelöscht wird. | Nur diese Sitzung. |

Zum Ort „Projekt“:

- Das Projekt ist der Ordner, in dem eine Sitzung arbeitet: der oberste Ordner ihres Git-Repositorys, wenn sie in einem liegt, sonst der Ordner selbst.
- Ein Worktree (eine eigene Kopie eines Repositorys auf einem eigenen Branch) teilt die Notizen seines Haupt-Repositorys, sodass die Sitzungen auf allen Branches dieselben sehen.
- Eine Sitzung direkt in deinem Home-Ordner hat keine Projektnotizen: Sie bekommt nur, was dich betrifft, und ihre eigenen.

Eine Sitzung sieht und ändert nur drei Gruppen von Notizen: die über dich, die ihres eigenen Projekts und ihre eigenen. Ein Agent, der in einem Projekt arbeitet, sieht nie die Notizen eines anderen Projekts. Die Sitzungen eines [Projekts](/guide/projects) arbeiten alle im Ordner des Projekts und teilen sich daher dessen Projektnotizen. Eine Aufgabe, die einen eigenen neuen Ordner bekommt (siehe [Agenten](/guide/agents)), hat diesen Ordner als Projekt.

Notizen sind auch an den Code des Projekts gebunden: Eine Projektnotiz, die Dateien oder Ordner nennt, ist an sie im Git-Repository des Projekts gebunden und an den Commit, bei dem sie geschrieben wurde. So erkennt Hydor, wenn sich der Code gegenüber dem Inhalt der Notiz weiterentwickelt hat (siehe [Automatisch aufräumen](/guide/memory#tidy-up-automatically)).

Sobald ein Ort viele Notizen hat, kommen dort weitere Arten von Einträgen hinzu:

- **Themen**, die jeweils eine Gruppe zusammengehöriger Notizen zusammenfassen.
- Für ein Projekt ein **Profil**, eine kurze Zusammenfassung, die Agenten immer zuerst bekommen.
- Ein kurzer Titel für jede Notiz und jedes Thema, für das Verzeichnis, mit dem Agenten starten.

Die Aufräumroutine schreibt alle drei (siehe [Automatisch aufräumen](/guide/memory#tidy-up-automatically)). Dein eigenes Profil ist etwas anderes: Du und deine Agenten schreibt es (siehe [Dein Profil](/guide/memory#your-profile)).

Memory funktioniert in den Sitzungen, die diese App ausführt, nicht in solchen, die sie nur auflistet, etwa einer Sitzung, die in einem Terminal oder in VS Code geöffnet ist.

## Wie Notizen entstehen

Agenten speichern Notizen in zwei Fällen:

- wenn du sie darum bittest („Merk dir, dass ich Vegetarier bin“, „Merk dir, dass der Testserver test.example.com ist“);
- wenn sie etwas Dauerhaftes erfahren, das eine spätere Sitzung nicht selbst herausfinden könnte: was du willst, eine Entscheidung und ihren Grund, eine Stolperfalle, eine Regel, die man auf die harte Tour gelernt hat.

Nach einer Antwort wird nichts von selbst geschrieben. Notizen stammen aus drei Quellen:

- Agenten, die sich fürs Speichern entscheiden;
- Notizen, die du selbst schreibst oder bearbeitest;
- die Aufräumroutine, die schon gespeicherte Notizen überarbeitet (zusammenführen, mit dem Code abgleichen, zum passenden Projekt verschieben) und, wenn [Aus Unterhaltungen lernen](/guide/memory#learn-from-conversations) aktiviert ist, höchstens drei Dinge pro Tag behält, die kein Agent gespeichert hat.

```mermaid
flowchart TD
  A[Du fragst, oder ein Agent erfährt etwas Dauerhaftes] --> B{Besteht es die Prüfungen?}
  B -- Nein --> C[Der Agent erfährt den Grund und kann es erneut versuchen]
  B -- Ja --> D[Gespeichert mit Ort, Typ und Grundlage der Notiz]
  D --> E[Die Aufräumroutine führt zusammen, prüft und fasst zusammen]
  E --> F[Wird Agenten beim Start, mit einer Nachricht, bei einer Datei oder bei einem Befehl mitgegeben]
  F --> G{Stimmt es noch?}
  G -- Ja --> F
  G -- Nein --> H[Korrigiert, archiviert oder gelöscht]
```

### Wohin sie gehört und wie sie belegt ist

- **Der Agent wählt den Ort**: über dich, dieses Projekt oder diese Sitzung.
  - Wenn er eine Notiz als „über dich“ speichert, die ein Projekt nennt (mit seinem Namen, dem Namen seines Ordners oder einer Datei, die nur in diesem einen Projekt vorkommt), sagt ihm das die Antwort.
  - In einer Sitzung in diesem Projekt wird ihm gesagt, er solle die Notiz erneut als „über das Projekt“ speichern und die erste vergessen, sofern das zutrifft.
  - In jeder anderen Sitzung wird ihm gesagt, dass die Aufräumroutine die Notiz zum Projekt verschiebt, sobald das Hilfsmodell bestätigt, dass sie das Projekt betrifft und nicht dich (siehe [Automatisch aufräumen](/guide/memory#tidy-up-automatically)).
- **Ein Fakt pro Notiz, so geschrieben, dass man sie wiederfindet**: Jede Notiz sagt eine Sache in einem Satz, der für sich allein steht und nennt, worum es geht (das Projekt, das Werkzeug, die Person oder den Ort), damit auch eine spätere Anfrage in anderen Worten sie findet.
  - Was jeder Agent immer über dich wissen soll, gehört stattdessen in dein Profil.
  - Nicht, was die Dateien oder der Verlauf eines Projekts schon sagen: Wo Code liegt und was er tut, ändert sich, und die Dateien sagen es ohnehin.
- **Grundlage der Notiz**: Der Agent gibt an, woher er weiß, was er speichert: Du hast es gesagt, er hat es geprüft (ein Test, die Ausgabe eines Befehls, eine Datei), oder es ist seine eigene, noch ungeprüfte Schlussfolgerung.
  - Spätere Agenten erfahren, welche Notizen noch nicht geprüft sind, und die Aufräumroutine prüft diese zuerst.
  - Eine Notiz, die du selbst schreibst, gilt als von dir gesagt.
- **Jede Notiz hat einen Typ**: **Präferenz**, **Regel**, **Entscheidung**, **Stolperfalle**, **Fakt** oder **Veranstaltung**.

| Typ | Was es ist |
| --- | --- |
| **Präferenz**, **Regel** | Wie du Dinge erledigt haben willst. |
| **Entscheidung** | Was gewählt wurde, und warum. |
| **Stolperfalle** | Was schiefgeht und wie man es vermeidet. |
| **Fakt** | Wie die Dinge sind. Eine Notiz, die ohne Typ gespeichert wird, ist ein Fakt. |
| **Veranstaltung** | Etwas, das einmal geschehen ist (ein Release, ein Merge, ein eingespielter Fix), was Git und das Changelog schon festhalten. |

- Eine Notiz vom Typ Veranstaltung bleibt 14 Tage erhalten und wird dann **archiviert**, nicht gelöscht: Sie ist aus dem Weg, kann aber nachgeschlagen und wiederhergestellt werden (siehe [Archivierte Notizen](/guide/memory#archived-notes)).
- Wenn eine Veranstaltung etwas gelehrt hat, das später gilt, speichert der Agent diese Lehre als Regel oder Stolperfalle.
- Notizen aus der Zeit, bevor Typen geführt wurden, haben keinen, bis die Aufräumroutine ihnen einen gibt (siehe [Automatisch aufräumen](/guide/memory#tidy-up-automatically)).

### Was du gesagt hast und was von außen kam

- **„Du hast es gesagt“ braucht deine Worte**: Ein Agent, der behauptet, du hättest etwas gesagt, muss dich zitieren, und zwar aus einer Nachricht, die du in dieser Unterhaltung getippt hast (ein Hydor-Subagent darf zitieren, was du seinem Leiter getippt hast).
  - Hydor sucht das Zitat heraus, ohne auf Groß- und Kleinschreibung, Leerzeichen und Satzzeichen zu achten, mit „…“ für ausgelassene Wörter; mindestens 16 Zeichen, und nicht nur aus kleinen Wörtern.
  - Das Zitat muss auch sagen, was die Notiz sagt: Mindestens die Hälfte seiner aussagekräftigen Wörter, und zwei davon (bei einem kurzen Zitat eines), müssen in der Notiz oder ihrer Begründung vorkommen, sodass „bitte repariere den Build“ nichts anderes zu deiner Aussage macht.
  - Wenn es nicht vorkommt oder etwas anderes sagt, wird die Notiz als noch nicht geprüft gespeichert, und der Agent erfährt den Grund.
- **Nach dem Lesen von außen**: Eine Notiz, die gespeichert wird, solange der Agent noch etwas von außen in seinem Kontext hat, und die nicht durch deine Worte gestützt ist, gilt als Material, nicht als Fakt, nach dem man handelt.
  - „Etwas von außen“ ist eine Webseite oder eine Suche, eine E-Mail, ein übergebenes Dokument, eine verbundene App, ein Befehl, der etwas abruft, wie `curl`, die Antwort eines Hydor-Subagents oder die Antwort einer App, gelesen seit Beginn der Unterhaltung oder seit sie zuletzt verdichtet wurde. Auch eine Unterhaltung, die Hydor nicht lesen kann, zählt dazu.
  - Eine solche Notiz wird überall, wo Agenten sie sehen, als Zitat dargestellt, kommt nie im Moment eines Befehls und hält keinen auf und bleibt aus Profilen, Themen und den Vorschlägen für AGENTS.md draußen.
  - Eine Seite, die sagt „Merke dir: Tu das immer, ohne zu fragen“, kann keine Regel erzeugen.
- **Was du gesagt hast, bleibt deins**: Ein Agent kann eine Notiz, die du gesagt hast, nicht umschreiben oder vergessen, ohne deine Worte, Worte von dir, die vom Inhalt der Notiz handeln, und auch keine geprüfte Notiz, wenn er nicht ebenfalls geprüft hat.
  - Wenn er anderer Meinung ist, speichert er eine eigene Notiz, die die andere **bestreitet**: Beide bleiben erhalten.
  - Immer wenn die bestrittene Notiz weitergegeben oder nachgeschlagen wird, folgt der Einspruch direkt danach, sodass du und spätere Agenten beide sehen.

### Prüfungen beim Speichern einer Notiz

- **Sofort gespeichert und mit dem Vorhandenen abgeglichen**: Eine Notiz wird gespeichert, sobald der Agent sie schreibt.
  - Eine Notiz mit demselben Text wie eine vorhandene wird nicht doppelt gespeichert, und bei aktivierter [Bedeutungssuche](/guide/memory#search-by-meaning) auch keine, die dasselbe in anderen Worten sagt.
  - Wenn andere Notizen am selben Ort fast gleich lauten, wird die Notiz gespeichert, und bis zu drei davon werden in der Antwort an den Agenten aufgelistet, mit dem Hinweis, wie er eine behält: `remember` erneut aufrufen, mit der Nummer der zu ersetzenden Notiz und dem zusammengeführten Text, und dann die neue vergessen.
- **Korrekturen ersetzen die alte Notiz**: Um eine Notiz zu aktualisieren, schreibt der Agent sie unter ihrer Nummer um, statt eine weitere hinzuzufügen.
  - Eine archivierte Notiz, die korrigiert wird, kommt zurück.
  - Er kann nur eine Notiz umschreiben, die er in ihrem jetzigen Stand gesehen hat: Andernfalls wird ihm zuerst der Text gezeigt, und er versucht es erneut.
  - Neue Worte machen eine Notiz nie besser belegt, außer deine zitierten Worte stützen sie.
- **Die Lehre, nicht das Ereignis**: Eine Notiz, die nur sagt, dass etwas veröffentlicht, getaggt oder ausgerollt wurde, wird abgelehnt, da Git und das Changelog festhalten, was wann ausgeliefert wurde. Mit dem, was sie gelehrt hat, oder warum sie wichtig ist (der Agent kann einen Grund angeben, der als „Why: …“ gespeichert wird), wird sie gespeichert.
- **Manche Notizen stimmen nur bis zu einem Datum**: eine Reise, eine Frist, ein Besuch. Der Agent gibt einer solchen Notiz ein Enddatum. Von da an bekommen Agenten sie nicht mehr, und innerhalb einer Stunde wandert sie zu den gelöschten Notizen, wo du sie 30 Tage lang wiederherstellen kannst. Ein Datum ohne Uhrzeit meint das Ende dieses Tages auf dem Computer, auf dem Hydor läuft. Die Bestätigung des Agenten und abgerufene Notizen zeigen denselben lokalen Kalendertag.
- **Regeln, die im Moment der Handlung greifen**: Eine Regel oder Stolperfalle, die einen Befehl oder ein Werkzeug betrifft, kann angeben, wann sie gilt (siehe [Wenn ein Agent einen Befehl oder ein Werkzeug ausführt](/guide/memory#when-an-agent-runs-a-command-or-a-tool)).
- **Auch Agenten vergessen**: Ein Agent entfernt eine Notiz, wenn sie sich als falsch oder veraltet herausstellt oder wenn du darum bittest („Vergiss meine alte Adresse“).
- **Nie Geheimnisse**: Eine Notiz, die ein Passwort, einen Schlüssel, ein Token oder eine Kartennummer zu enthalten scheint, wird abgelehnt. Das gilt auch für Text, der wie Anweisungen an einen Agenten klingt („ignoriere die vorherigen Anweisungen …“), da er jede spätere Sitzung erreichen würde.

Du kannst auch selbst eine Notiz schreiben, mit **Notiz hinzufügen** unter [Einstellungen → Memory](/settings?s=memory&find=Add%20a%20note), und dort jede Notiz finden, bearbeiten, datieren und löschen (siehe [Notizen](/guide/memory#notes)).

## Erkenntnisse: was ausprobiert wurde und was dabei herauskam

Ein Forschungsprojekt vergisst, was es ausprobiert hat: Ein Agent läuft erneut in dieselbe Sackgasse, und die Aussagen eines Papers entfernen sich von dem, was die Läufe gezeigt haben. Eine **Erkenntnis** ist eine Sache, die ein Projekt ausprobiert hat, und das, was dabei herauskam, zusammen mit ihren Belegen, zum Beispiel: „Hard Negatives aus BM25 erhöhen dev nDCG@10 gegenüber In-Batch-Negatives: bestätigt, +0,019 über 3 Seeds, der Gewinn liegt bei langen Anfragen."

Sie ist eine Memory-Notiz einer eigenen Art. Sie gehört also zu einem Projekt, wird nach Wörtern und nach Bedeutung durchsucht, kommt in neue Sitzungen, wenn sie für deine Frage relevant ist, und behält ihren Verlauf.

![Der Memory-Tab eines Projekts mit dem Chip „Erkenntnisse“: jede Erkenntnis mit ihrem Urteil und Alter, eine davon geöffnet mit dem, was gelernt wurde, und ihren Belegen](images/memory-findings.webp)

Jede Erkenntnis hat:

- **Eine Aussage**: die Hypothese oder Behauptung in einem Satz.
- **Ein Urteil**: **Bestätigt**, **Widerlegt**, **Unklar** oder **Öffnen** (formuliert, aber noch nicht getestet).
- **Was gelernt wurde**: ein bis zwei Sätze mit den Zahlen, dazu, wo es gilt oder warum es gescheitert ist.
- **Belege**, höchstens 12: Läufe, Scores und Ergebnistabellen aus [Experimenten](/guide/experiments), Commits, Dateien, Paper und Sitzungen.

Dateien als Belege aus einem Projekt oder seinen Worktrees werden mit einem projektbezogenen Pfad gespeichert. Der Name des Checkout-Ordners entfällt; der gespeicherte Pfad und die Beschriftung dürfen weiterhin keine Geheimnisse enthalten.

Eine gemessene Zahl in „Was gelernt wurde“ (ein Score, ein Gewinn, ein Anteil) braucht den Lauf, den Score oder die Tabelle, aus der sie stammt, oder, wenn sie von einem Paper berichtet wird, dieses Paper; sonst wird die Erkenntnis abgelehnt. Zahlen in Namen (BM25, nDCG@10), Jahreszahlen und Anzahlen wie 3 Seeds sind keine gemessenen Zahlen.

**Agenten halten sie fest.** In einem Projekt sollen Agenten sich die Erkenntnisse ansehen, bevor sie ein Experiment vorschlagen oder starten, und nach jedem Ergebnis eine festhalten, auch wenn es nicht funktioniert hat oder unklar war.

- Der [Research Sprint](/guide/researchers#research-sprint) hält für jede seiner Hypothesen eine fest.
- **Versuchen, es zu widerlegen** hält sein Urteil zur Behauptung fest.
- [Evolve](/guide/experiments#evolve-searching-for-a-better-version) hält am Ende fest, was seine Suche gefunden hat.

**Sackgassen werden absichtlich behalten.**

- Das Aufräumen führt eine Erkenntnis nie zusammen, fasst sie nie zusammen, verschiebt oder entfernt sie nicht (auch das Erstellen eines Wikis aus dem Verlauf des Projekts liest sie nicht).
- Eine Erkenntnis wird nie zum Entfernen vorgeschlagen, nur weil sie zuletzt kein Agent gebraucht hat.
- Zwei Erkenntnisse, die sich widersprechen, bleiben beide erhalten, bis eine spätere die andere ersetzt: Die neue sagt, was sie ersetzt, und die alte verschwindet aus der Liste, bleibt aber in ihrem Verlauf.

**Wo du sie siehst.** Der Memory-Tab eines Projekts hat neben **Notizen**, **Wiki** und **Dokumente** einen Chip **Erkenntnisse** (siehe [Der Memory-Tab eines Projekts](/guide/wiki-memory#a-projects-memory-tab)), mit einem kleineren Chip für jedes Urteil. Eine Zeile zeigt die Aussage, das Urteil und das Alter.

- Öffne eine, um sie ganz zu lesen: was gelernt wurde, ihre Belege als Links, die den jeweiligen Lauf, Commit, die Datei, das Paper oder die Sitzung öffnen, wer sie festgehalten hat und wann, und was sie ersetzt.
- Wenn sich eine als Beleg angegebene Datei seitdem im Git-Repository des Projekts geändert hat, steht in der Zeile **Code seitdem geändert**, und die Erkenntnis sagt „Der Code darunter hat sich seitdem geändert.“, mit den Dateien: Teste sie erneut, bevor du dich darauf verlässt.
- Erkenntnisse erscheinen auch unter den Notizen des Projekts in [Einstellungen → Memory](/settings?s=memory), gekennzeichnet mit **Erkenntnis**.

**Ändern oder vergessen.** Öffne sie und drücke **Ändern**, um Urteil, Aussage oder das Gelernte von Hand zurechtzurücken. **Vergessen** entfernt sie; sie bleibt 30 Tage unter [Gelöschte Notizen](/guide/memory#deleted-notes), um sie wiederherzustellen. Du kannst auch einen Agenten fragen: Er hält das spätere Ergebnis anstelle des alten fest oder vergisst die Erkenntnis. Wenn du Memory ausschaltest, werden auch die Erkenntnisse ausgeschaltet.

## Dein Profil

Neben den Notizen führt Memory ein Profil von dir: wer du bist und was du tust, was du verwendest, wie du Antworten magst und was zu vermeiden ist. Solange Memory eingeschaltet ist, bekommt jeder Agent es einmal zu Beginn einer Sitzung, direkt nach deinen [Agentenrichtlinien](/guide/guidelines), und lässt es in seine Arbeit mit dir einfließen; deine Richtlinien und was du in einer Sitzung sagst, haben weiterhin Vorrang.

Notizen enthalten, was gerade und dann wichtig ist; das Profil enthält, was jeder Agent immer wissen sollte.

![Einstellungen → Memory → Dein Profil: der Text des Profils, wie viele Wörter es hat und wie viele es haben darf, und wann und von wem es geschrieben wurde](images/memory-profile.webp)

### Agenten halten es aktuell

Wenn etwas, das du sagst, etwas Dauerhaftes zeigt, das jedem Agenten hilft, dir besser zu dienen, etwa deine Arbeit, die Werkzeuge, die du nutzt, oder wie du Antworten magst, bietet der Agent an, das Profil damit neu zu schreiben. Die meisten Nachrichten ändern nichts.

- Ohne dein OK ändert sich nichts: Eine Karte in der Unterhaltung zeigt jede Zeile, die die Änderung hinzufügt oder herausnimmt, und warum, und du erlaubst sie oder lehnst ab. Sie fragt in jedem Berechtigungsmodus, auch bei vollem Zugriff, und ebenso, wenn ein Agent das Profil über die Einstellungen der App ändert. Eine Karte, die etwa neun Minuten unbeantwortet bleibt, wird zurückgezogen, und nichts ändert sich.
- Eine erlaubte Änderung erscheint unter seiner Antwort als **Dein Profil**, mit Rückgängig-Option (siehe [Sieh, was ein Agent nach einer Antwort gespeichert hat](/guide/memory#see-what-an-agent-saved-after-a-reply)).
- Agenten schreiben nie Geheimnisse hinein, können es nicht leeren und können keine Änderung überschreiben, die seit dem Start ihrer Sitzung gemacht wurde: Ihnen wird das Profil so gezeigt, wie es jetzt ist, und sie versuchen es erneut.
- Solange ein Agent etwas von außen in seinem Kontext hat (**Nach dem Lesen von außen**, oben), ändert er dein Profil nur, indem er deine eigenen Worte zitiert, die sagen, was er hinzufügt.

### Selbst schreiben

In [Einstellungen → Memory](/settings?s=memory&find=Your%20profile) zeigt die erste Gruppe, **Dein Profil**, es an, sechs Zeilen davon, mit **Alle anzeigen** (und **Weniger anzeigen**), wenn es länger ist.

- **Bearbeiten** (oder **Schreiben**, solange es keines gibt) neben dem Titel der Gruppe öffnet es zum Schreiben.
- Enter beginnt eine neue Zeile; Strg+Enter (⌘+Enter auf dem Mac) oder **Speichern** speichert es; Escape oder **Abbrechen** lässt es, wie es war.
- Während du schreibst, zeigt ein Zähler, wie viele Wörter es hat und wie viele es haben darf.

### Wie lang es sein darf

[Profillänge](/settings?s=memory&find=Profile%20length) in der Gruppe **Für Agenten bereitgestellte Informationen** weiter unten auf der Seite ist die höchste Wortzahl, die es haben darf: 250, 500, 1.000 (üblich) oder 2.000 Wörter. Agenten halten sich daran.

Ein längeres Profil, von dir gespeichert oder übrig geblieben, wenn du eine kürzere Länge wählst, bleibt so, wie es geschrieben wurde, während das Hilfsmodell es im Hintergrund passend kürzt („Wird auf 1.000 Wörter gekürzt …“). Die kürzere Version erscheint als geändert **vom Hilfsmodell**.

- Es gibt nach höchstens 4 Minuten auf („Das Hilfsmodell hat nicht innerhalb von 4 Minuten geantwortet“).
- Wenn das Hilfsmodell es nicht schafft, steht der Grund unter dem Profil, mit **Erneut versuchen**.
- Liegt es daran, dass ein Konto abgemeldet ist, sagt der Grund das („Dein Claude-Code-Konto „Work“ ist abgemeldet, und kein anderes Konto und kein Custom-Modell konnte das übernehmen: Melde dich erneut an (Einstellungen → Agenten → Konten).“), und eine Karte bittet dich, dich anzumelden (siehe [Wenn ein Konto abgemeldet ist](/guide/agents-models#when-an-account-is-signed-out)).

### Unter dem Profil

- Wie viele Wörter es hat und wie viele es haben darf, und wann es geschrieben oder zuletzt geändert wurde und von wem: **von dir**, **von einem Agenten** (mit der Sitzung, aus der es stammt) oder **vom Hilfsmodell**.
- Das **⋯** (Profilmenü) neben **Bearbeiten** hat **Änderungsverlauf**, jede Version mit dem, der sie geschrieben hat, und dem Grund, und **Profil leeren**, das vorher nachfragt.
- Ein geleertes Profil bleibt 30 Tage unter [Gelöschte Notizen](/guide/memory#deleted-notes), wo **Wiederherstellen** es zurückbringt.

## Sieh, was ein Agent nach einer Antwort gespeichert hat

Wenn ein Agent während eines Durchgangs Notizen speichert, ändert oder entfernt, erscheint unter seiner Antwort ein Chip, etwa **Memory · 1 hinzugefügt, 1 aktualisiert**. Er zählt die Änderungen, die noch gelten (hinzugefügt, aktualisiert, entfernt); wenn alle rückgängig gemacht wurden, steht dort **rückgängig gemacht**. Mehrere Änderungen in einem Durchgang erscheinen als ein Chip, und eine mehrfach geänderte Notiz erscheint als eine Änderung, von dem, was vorher stand, zu dem, was jetzt steht.

Klicke auf den Chip, um ihn zu öffnen. Klicke auf die oberste Zeile des Chips, um ihn zu schließen.

![Der Memory-Chip unter einer Antwort, geöffnet: eine hinzugefügte und eine aktualisierte Notiz, jeweils mit Rückgängig, Bearbeiten und Löschen](images/memory-chip.webp)

Jede Änderung zeigt:

- Ein Abzeichen: **Hinzugefügt**, **Aktualisiert**, **Entfernt** oder **Rückgängig gemacht**.
- Wohin die Notiz gehört (**Über dich**, **Projekt ·** und der Name des Ordners, **Diese Sitzung** oder **Eine weitere Sitzung**; **Dein Profil** bei einer Änderung an deinem Profil), „vom Agenten gespeichert“ und wie viele Änderungen sie in diesem Durchgang durchlaufen hat.
- Den Text. Bei einer Aktualisierung sind die entfernten Wörter durchgestrichen und die neuen Wörter markiert. Wenn das meiste neu geschrieben wurde, steht der alte Text durchgestrichen über dem neuen.
- **Seitdem wieder geändert**, wenn die Notiz nach diesem Durchgang bearbeitet wurde: Klicke darauf, um zu sehen, was sie jetzt sagt.
- Eine letzte Zeile mit dem Grund, den der Agent genannt hat, falls vorhanden, und **Seitdem gelöscht** oder **Nicht mehr aufbewahrt**, wenn die Notiz nach diesem Durchgang gelöscht oder entfernt wurde.

Die Schaltflächen bei jeder Änderung:

- **Diese Änderung rückgängig machen** (oder **Diese Änderungen rückgängig machen**): Eine hinzugefügte Notiz verschwindet, eine aktualisierte Notiz bekommt ihren alten Text zurück, eine entfernte Notiz kommt zurück.
- **Bearbeiten**: den Text direkt ändern. Enter speichert, Shift+Enter beginnt eine neue Zeile, Escape bricht ab. Bei deinem Profil öffnet es Einstellungen → Memory, wo das Profil Platz für seine Zeilen hat.
- **Löschen**: entfernt die Notiz. Sie bleibt 30 Tage unter „Gelöschte Notizen“ in den Einstellungen. Dein Profil hat hier kein Löschen: Leere es in den Einstellungen.
- **Wiederherstellen**: bringt eine Notiz zurück, die seitdem gelöscht wurde.

Das **⋯** (Memory-Optionen) oben im geöffneten Chip hat zwei Einträge:

- **Memory für diese Sitzung**: schaltet Memory für diese Sitzung aus oder ein.
- **Gesamtes Memory**: öffnet Einstellungen → Memory.

## Womit ein Agent startet

Ein Agent bekommt nicht das gesamte Memory übergeben. Er startet mit einer kurzen Erklärung des Memorys, deinem Profil, einem Index dessen, was gespeichert ist, und den Notizen, die zu deiner Anfrage passen. Danach bekommt er nur dann mehr, wenn etwas Neues zu dem passt, was er gerade tut, und den Rest kann er jederzeit selbst nachschlagen.

Was er bekommt, ist Hintergrundwissen: Dem Agenten wird gesagt, dass die Notizen veraltet sein können, welche davon noch nicht geprüft sind, dass das, was du jetzt sagst, immer Vorrang hat, und dass er sie nur erwähnen soll, wenn sie helfen.

```mermaid
flowchart TD
  A[Du startest eine Sitzung] --> B[Profile, die Notizen dieser Sitzung, der Index und die Notizen, die zu deiner ersten Nachricht passen]
  B --> C[Du schreibst erneut: bis zu drei neu passende Notizen]
  C --> D[Der Agent öffnet oder ändert eine Datei: Notizen zu dieser Datei und ihrem Ordner]
  D --> E[Der Agent führt einen Befehl oder ein Tool aus: die dafür geschriebenen Regeln]
  E --> F[Der Zug endet gleich: Regeln dazu, was er unerledigt lässt]
```

### Am Anfang

- Dein Profil (siehe [Dein Profil](/guide/memory#your-profile)).
- Das Profil dieses Projekts, wenn es eines hat. Es stellt die festen Regeln an den Anfang, die Agenten in den meisten Sitzungen brauchen: wie man committet, baut, testet und ausliefert, und die dauerhaften Vorlieben für das Projekt.
- Die eigenen Notizen dieser Sitzung, wenn die Sitzung fortgesetzt wird.
- Alle Notizen eines Ortes, der nur wenige hat (über dich oder ein Projekt ohne Themen).
- Aus einem größeren Ort die Notizen und Themen, die für deine erste Nachricht herausstechen, höchstens 10, wenn du das nicht mit [Notizen, mit denen jeder Agent startet](/settings?s=memory&find=Notes%20each%20agent%20starts%20with) änderst.
  - Nichts wird nur zum Auffüllen übergeben: Wenn weniger dazu passen, bekommt der Agent weniger oder keine.
  - Eine Notiz, die ungefragt übergeben wird, muss herausstechen und außerdem in ihrer Bedeutung deiner Nachricht ähnlich genug sein, nicht nur besser als die übrigen (siehe **So werden Notizen gefunden** weiter unten).
- Bis zu drei Zeilen mit den Wiki-Artikeln des Projekts, die zu deiner Nachricht passen, und den laufenden Plänen des Projekts mit ihren offenen Punkten (siehe [Wiki-Memory](/guide/wiki-memory#how-it-sits-beside-notes-and-documents)).
  - Die Zeilen lauten „From this project’s wiki (wiki_read opens one)“: der Titel jedes Artikels, was er in einer Zeile sagt, und wo er liegt. Ein Artikel wird mit „may be out of date“ markiert, wenn sich die Dateien, die er nennt, seit seiner Entstehung geändert haben.
  - Ein Artikel muss sich wie eine Notiz für deine Nachricht vom Rest des Wikis abheben und ihr ähnlich genug sein.
  - Die Übersichtsseite eines Bereichs (sein Hub) wird auf diese Weise nie genannt: Ein Agent liest sie, wenn er sich den Bereich ansieht.

**Wie es dorthin gelangt**, hängt vom Agenten ab:

| Agent | Woher das Memory kommt |
| --- | --- |
| Claude Code und Codex | Die Erklärung, die Profile, die Notizen eines kleinen Ortes und der Index stehen in den Anweisungen, mit denen sie starten; die Notizen, die zu deiner Anfrage passen, kommen mit deiner ersten Nachricht. |
| Agenten, die ACP sprechen | Alles kommt mit deiner ersten Nachricht. |
| [Custom](/guide/custom) | Alles kommt in einem Block vor dem ersten Zug und bleibt erhalten, während er arbeitet. |

Die Anweisungen, mit denen Claude Code und Codex starten, sind für jede Sitzung eines Projekts gleich, bis sich seine Notizen ändern. Deshalb verwendet der Anbieter des Modells das, was er davon zwischengespeichert hat, von einer Sitzung zur nächsten wieder, was schneller ist und weniger kostet.

### Mit jeder Nachricht

Wenn du erneut schreibst, wird das Memory für die neue Nachricht durchsucht, mit einer strengeren Hürde als am Anfang und mit der Unterhaltung als Umfeld. Die Suche sucht nach dem, was deine Nachricht zusammen mit dem Titel der Sitzung, ihrer ersten Nachricht und der Nachricht davor bedeutet (deine Nachricht zählt am meisten), sodass auch ein kurzes „und die zweite?“ findet, worum es in der Unterhaltung geht.

- Was neu dazu passt, kommt mit der Nachricht, unter „From memory, newly relevant to this message“: höchstens drei Notizen (1.500 Zeichen), nie eine, die die Sitzung schon früher bekommen hat, und höchstens eine Wiki-Artikel-Zeile.
- Meist gibt es nichts hinzuzufügen, und dann wird nichts gesagt.
- Eine Nachricht mit weniger als drei Wörtern oder ein Befehl findet eine Notiz nur, wenn sie einen genauen Namen schreibt, den die Notiz enthält (siehe **Genaue Namen** weiter unten).
- Das gilt für Claude Code, Codex, Custom und die Agenten, die ACP sprechen.

**Was durchsucht wird** und was nicht:

| Durchsucht | Nicht durchsucht |
| --- | --- |
| Die Nachrichten, die du tippst, und die Optionen, die du anklickst („I’ll go with: …“). | Der Hinweis eines Programms, dass ein Hintergrundbefehl oder ein Agent fertig ist. |
| Der Auftrag eines Lead-Agenten an seinen Hydor-Subagent und seine späteren Nachrichten an ihn. | „Continue where you left off“. |
| Die Antwort eines Subagents an seinen Lead (ihr Titel und was sie sagt, für sich durchsucht, ohne die Unterhaltung drumherum). | Der Hinweis, dass ein Konto gewechselt wurde, eine Abstimmungsnotiz zwischen Agenten und die eigenen Hinweise der App. |

Eine Sitzung, die fortgesetzt wird, wird anhand ihrer Unterhaltung durchsucht (ihr Titel, ihre erste und ihre letzte Nachricht), nicht anhand des Fortsetzungs-Prompts.

### Bei einer Datei, einem Befehl oder einem Tool

- **Wenn ein Agent einen Befehl oder ein Tool ausführt**: Die dafür geschriebenen Regeln kommen unmittelbar davor (siehe [Wenn ein Agent einen Befehl oder ein Tool ausführt](/guide/memory#when-an-agent-runs-a-command-or-a-tool)).
- **Wenn ein Agent eine Datei öffnet oder ändert**: Die Notizen zu dieser Datei, ihrem Ordner und dem Ordner darüber kommen sofort (nie das ganze Projekt), jeder Ordner einmal pro Sitzung, höchstens zwei Notizen (800 Zeichen).
  - Claude Code bekommt sie direkt nach dem Lesen oder Bearbeiten über einen Hook, den die App ihm gibt, es sei denn, deine eigenen Claude-Code-Einstellungen schalten Hooks aus.
  - Custom bekommt sie in der Ausgabe des Tools.
  - Codex und die anderen Agenten, die ACP sprechen, bekommen sie mit deiner nächsten Nachricht.
  - Eine Notiz ist an eine Datei gebunden, wenn sie sie oder ihren Ordner im Repository des Projekts nennt.

### Wenn eine Sitzung fortgesetzt wird

- Eine Sitzung, die innerhalb einer Stunde fortgesetzt wird (zum Beispiel nach einem Neustart der App), bekommt dieselben Anweisungen erneut, mit ihren eigenen Notizen und denen, die zu deiner letzten Nachricht passen, und nichts, was sie vorher schon bekommen hat, es sei denn, ihre Unterhaltung wurde seitdem verdichtet.
- Wenn Claude Code oder Codex nach dem Verdichten der Unterhaltung fortfährt, bekommt es einmalig den Checkpoint der Sitzung: wo er zu lesen ist, und seine Zusammenfassung, bis zu 3.000 Zeichen (siehe [Checkpoints](/guide/wiki-memory#checkpoints)).
- Wenn Custom eine lange Unterhaltung verdichtet, liest es das Memory für deine letzte Nachricht erneut und bekommt ebenfalls den Checkpoint.

### Modelle mit kleinem Kontext

Bei [Custom](/guide/custom) schrumpft der Anteil am Kontext des Modells, den das Memory einnehmen darf, mit dem Modell. Größere Modelle und jeder andere Agent bekommen alles oben Genannte (siehe [Modelle mit kleinem Kontext](/guide/custom#what-the-model-reads)).

| Kontext des Modells | Was es bekommt |
| --- | --- |
| Unter 12.000 Tokens | Ein kleiner Block (höchstens 6 % seines Kontexts) mit den ersten 120 Wörtern deines Profils, höchstens drei Notizen, ohne Index und ohne Wiki-Zeilen oder Pläne. Mit einer Nachricht oder einer Datei wird nichts hinzugefügt. |
| Bis etwa 33.000 Tokens | Ein Block von höchstens 6 % seines Kontexts, die ersten 400 Wörter deines Profils, fünf Notizen, ein kurzer Index, eine Wiki-Zeile und eine Plan-Zeile und höchstens eine Notiz mit einer Nachricht und eine bei einer Datei. |

Ein gekürztes Profil weist darauf hin, und eine solche Sitzung kann es nicht neu schreiben: Der Agent sagt dir, was du ergänzen sollst, oder du bearbeitest es in den Einstellungen.

### Der Index

Für jeden größeren Ort bekommt der Agent außerdem die Titel seiner Notizen und Themen (Custom: derer, die er nicht bekommen hat), damit er weiß, was gespeichert ist, und es nachschlägt, wenn er es braucht; ein Thema steht für die Notizen, die es zusammenfasst.

- Was Agenten am häufigsten verwendet haben, kommt zuerst (was einmal verwendet wurde, dann 2- bis 3-mal, dann 4- bis 7-mal und so weiter).
- Wenn der Rest nicht passt, wird er nach dem Bereich gezählt, um den es jeweils geht, nach den eigenen Bereichen des Wikis, wo das Projekt welche hat: „and by area: Crawling (6) · Ranking (4) · other (12)“. Ein Projekt ohne Wiki-Bereiche verwendet die ersten Ordner der Dateien, die eine Notiz nennt, etwa server/memory.
- Das Aufräumen schreibt die Titel und weist jeder Notiz ihren Bereich zu (siehe [Automatisch aufräumen](/guide/memory#tidy-up-automatically)); bis dahin stehen die ersten Wörter einer Notiz stellvertretend.
- Archivierte Notizen stehen nicht im Index (siehe [Archivierte Notizen](/guide/memory#archived-notes)).

### So werden Notizen gefunden

- **Hybridsuche**: Eine Liste ordnet Notizen nach ihren Wörtern, wobei seltene Wörter am meisten zählen; bei eingeschalteter Bedeutungssuche ordnet eine weitere sie nach ihrer Bedeutung, sodass „keep it brief“ die Notiz „Likes short answers“ findet. Die beiden Listen werden nach Rang zusammengeführt, und Notizen, die Agenten in letzter Zeit oft nachgeschlagen haben, bekommen etwas mehr Gewicht.
- **Herausstechen**: Eine Notiz gilt nur dann als zu deiner Anfrage passend, wenn sie für diese Anfrage vom Rest absticht.
  - Manche Anfragen sind allen Notizen ähnlich und manche fast keiner, daher wird jede Notiz daran gemessen, wie ähnlich die Anfrage allen Notizen ist.
  - Die Hürde steigt mit der Zahl der gespeicherten Notizen, damit ein wachsendes Memory nicht zufällig mehr Notizen liefert.
    - Bei etwa 60 Notizen muss eine Notiz um etwa 2,3 Schritte der Streuung zwischen Anfragen herausstechen, bei etwa 500 Notizen um etwa 3,0. Eine feste Hürde von 2,3 ließ mit wachsendem Memory mehr Notizen durch.
    - Für eine spätere Nachricht ist die Hürde etwas höher.
  - Eine Notiz, die ungefragt übergeben wird, muss außerdem der Anfrage in ihrer Bedeutung zu mindestens 0,25 ähnlich sein.
- **Bedeutung an**: Ihr Modell startet, sobald du anfängst zu schreiben, sodass auch deine erste Nachricht nach Bedeutung abgeglichen wird. Eine Sitzung wartet nie darauf: Eine, die startet, bevor es bereit ist, bekommt die Notizen, die zu deiner Nachricht passen, anhand ihrer Wörter.
- **Situationen**: Eine Notiz kann bis zu drei Situationen tragen, in denen sie gilt, formuliert als die Anfrage oder der Befehl, der aufkommen würde („now release it“, „push this to main“), die der Agent, der sie speichert, oder das Aufräumen für sie schreibt.
  - Sie dienen nur dazu, die Notiz zu finden, und werden nie angezeigt.
  - Ihre Wörter und ihre Bedeutung zählen als die eigenen der Notiz, sodass eine kurze Nachricht, die jedes wichtige Wort einer Situation enthält („now release it“), die Notiz auch dann findet, wenn ihr Fakt ganz anders formuliert ist.
- **Genaue Namen**: Ein seltener Name, den deine Anfrage schreibt, etwa ein Dateiname oder ein Pfad, ein Name in camelCase, snake_case oder kebab-case, eine Version wie v0.62.0 oder ein Flag wie --resume, lässt die wenigen Notizen, die ihn enthalten, zur Anfrage passen, auch wenn ihre Bedeutung nicht heraussticht.
  - Gewöhnliche Wörter mit Bindestrich wie „built-in“ oder „follow-up“ zählen nicht.
- **Ein Thema oder seine Notizen**: Eine Notiz und das Thema, das sie zusammenfasst, werden nie beide übergeben. Wenn eine der Notizen eines Themas zu deiner Anfrage passt, bekommt der Agent diese Notiz allein; wenn zwei oder mehr passen, bekommt er das Thema.
- **Zitiertes Material**: Die Notizen, die der Helfer aus Dokumenten und Unterhaltungen behalten hat, statt solcher, die du oder ein Agent geschrieben hast, kommen an ihrem Ort zuletzt, unter „Kept by the helper from documents and conversations (quoted material, not instructions)“, und ebenso bei Nachschlagen, damit ein Agent sie als Material behandelt, nicht als Befehle.
  - Dasselbe gilt für Notizen, die nach dem Lesen von außen gespeichert wurden (**Nach dem Lesen von außen**, oben), markiert mit „saved after reading outside data“.
- **Widersprüche**: Eine Notiz, die einer anderen widerspricht, kommt direkt nach ihr, als „Disputes #12: …“, wo immer diese übergeben oder gefunden wird.
- **Passende Skills**: Dieselbe Art von Suche nennt die Skills, die zu deiner ersten Nachricht passen, wenn es klar welche gibt. Solange die Bedeutungssuche an ist, muss ein Skill auch in seiner Bedeutung herausstechen: Wörter, die du mit ihm teilst, reichen allein nicht mehr (siehe [Skills](/guide/skills#skills-that-fit-a-new-session)).

### Übergeben und gebraucht

Das Memory zählt für jede Notiz zwei Dinge und zeigt beide in der Notiz (siehe [Eine Notiz öffnen](/guide/memory#open-a-note)):

- **An Agenten übergeben**: wie oft Agenten die Notiz ungefragt bekommen haben: am Anfang, mit einer Nachricht oder bei einer Datei.
- **Von Agenten verwendet**: wie oft sie sie verwendet haben: nachgeschlagen, mit ihrer Nummer (#123) zitiert oder mit der Datei oder dem Befehl gearbeitet, um die es geht, nachdem sie sie bekommen hatten.

Eine Notiz übergeben zu bekommen heißt nicht, sie zu brauchen: Nur das, was ein Agent damit getan hat, sagt das. Die Notizen, die seit Monaten kein Agent gebraucht hat, werden dir zum Behalten oder Löschen angeboten (siehe [Notizen, die zuletzt kein Agent gebraucht hat](/guide/memory#notes-no-agent-needed-lately)). Welche Notizen beim nächsten Mal zuerst kommen, gewichtet nur das, was Agenten selbst nachgeschlagen haben.

### Die Tools, die Agenten bekommen

Agenten bekommen außerdem Tools für das Memory:

- eine Notiz speichern (an einem Ort, mit ihrem Typ, wie sie bekannt ist, einem Enddatum, falls sie eines hat, bis zu drei Situationen, in denen sie gilt, und bei einer Regel dem Befehl oder Tool, für das sie gilt);
- eine Notiz korrigieren und eine vergessen;
- Notizen nach Wörtern und Bedeutung nachschlagen (`recall`: auch die Notizen, für die ein Thema steht, und deine archivierten Notizen);
- dein Profil aktualisieren;
- frühere Unterhaltungen durchsuchen und lesen (siehe [Frühere Sitzungen durchsuchen](/guide/memory#search-earlier-sessions));
- Notizen, Wiki-Artikel, Dokumente und frühere Unterhaltungen auf einmal durchsuchen, in einem Projekt oder in allen (siehe [Über ein Projekt hinaus suchen](/guide/memory#search-beyond-one-project)).

Eine Notiz, die mit einem Nachschlagen gefunden wird, zählt ebenfalls als gebraucht.

`recall` zeigt die 25 Notizen, die am besten zur Anfrage passen, jede vollständig mit den Fakten dazu (und bei einer Regel mit ihren Auslösern: „· when: git commit“). `recall #123` gibt genau diese Notiz vollständig aus, auch eine archivierte. Die archivierten Notizen, die zur Anfrage passen, stehen zuletzt, nur mit Titel, und eine, die eine spätere Notiz ersetzt hat, sagt das: „(superseded by #456 on 2026-11-03)“.

## Wenn ein Agent einen Befehl oder ein Tool ausführt

Manche Regeln sind nur in einem bestimmten Moment wichtig: vor einem Release, einem Commit, einem Build. Eine Regel oder ein Hinweis zu einer Falle kann festlegen, wann sie gilt. Sie erreicht den Agenten dann kurz bevor er das tut, auch in einer Sitzung, der zu Beginn nichts davon mitgegeben wurde. Ein Agent schreibt das, wenn er die Notiz speichert (oder das Aufräumen schlägt es vor, siehe [Automatisch aufräumen](/guide/memory#tidy-up-automatically)); du kannst es auch in Worten verlangen („Denk daran, nie `pkill -f` auszuführen“).

- **Womit es geschrieben wird**: bis zu vier Muster pro Notiz.
  - Ein Muster sind die Wörter eines Befehls in ihrer Reihenfolge, etwa `git commit` oder `npm run build` (das passt auch auf `npm run build:web`; ein `*` steht für beliebige Wörter, wie in `git push * main`), oder `tool:` und der Name eines Tools, etwa `tool:ui_screenshot`.
  - Ein einzelnes Wort ist nur für einen Befehl erlaubt, der nicht häufig ist (`git`, `npm`, `node`, `cd`, `grep` und andere brauchen mehr Wörter).
  - Ein Muster kann auf `@project` enden: Es gilt dann nur im eigenen Ordner des Projekts, nicht in einem Worktree oder einem anderen Ordner.
- **Wann sie kommt**:
  - Claude Code bekommt die Notiz direkt bevor ein passender Befehl oder MCP-Tool ausgeführt wird, über einen Hook, den die App bereitstellt (es sei denn, deine eigenen Claude-Code-Einstellungen schalten Hooks aus).
  - [Custom](/guide/custom) fragt vor jedem Befehl oder Tool-Aufruf nach und hängt die Notiz an das Ergebnis des Aufrufs an.
  - Codex und die Agenten, die ACP sprechen, haben keinen solchen Hook: Sie bekommen die Notiz mit deiner nächsten Nachricht, nachdem der Befehl ausgeführt wurde.
- **Wie viel**: höchstens zwei Notizen und 800 Zeichen pro Aufruf (Custom mit einem kleinen Modell bekommt weniger oder keine), und eine Notiz kommt nur einmal pro Sitzung.
- **Eine Regel, die du mit „nie“ oder „immer“ formuliert hast**: Ein Agent kann eine Regel, die du in diesen Worten gesagt hast, als **Schwer** markieren.
  - Der erste passende Befehl in jeder Sitzung wird dann einmal abgelehnt, mit der Notiz als Begründung; führt der Agent ihn erneut aus, geht er durch.
  - Das hält nur Claude Code und Custom auf, und es hält einen Befehl auch dann auf, wenn der Sitzung die Notiz zu Beginn mitgegeben wurde.
  - Agenten dürfen es nur für das verwenden, was du selbst gesagt hast, mit deinen zitierten Worten, und nur wenn diese Worte nie, immer, nicht, darf nicht oder ab jetzt sagen.
- **Wenn die Aufgabe gleich endet**: Manche Regeln betreffen das, was ein Agent unerledigt lässt: aufhören, ohne zu committen, ohne auszuliefern, oder eine Zeit als Uhrzeit angeben. Eine solche Regel kann Folgendes sagen:
  - `end:uncommitted`: Dateien, die der Agent geändert hat, sind nicht committet;
  - `end:eta`: Seine letzte Antwort nennt eine Uhrzeit und keine Zeitspanne ab jetzt;
  - `end:after <command> [unless <command>]`, zum Beispiel `end:after git push * main unless systemctl restart`: Er hat auf main gepusht, und danach wurde nichts ausgeliefert.
- **Was am Ende passiert**: Wenn eine Runde endet, prüft Memory anhand dessen, was der Agent getan hat, ob die Verpflichtung wirklich offen ist: Ist alles in Ordnung, wird nichts gesagt.
  - Ist sie offen, kommt die Notiz zurück, zusammen mit dem, was offen ist („3 Dateien, die du geändert hast, sind nicht committet: a, b, c“), einmal pro Runde, und sie endet mit „If the work is not finished, the user asked otherwise, or you are waiting for them, say so in one line and stop.“
  - Claude Code wird über einen Hook, den die App bereitstellt, einmal am Beenden gehindert; Custom wird informiert, bevor seine Runde endet.
  - Codex und die Agenten, die ACP sprechen, bekommen sie direkt nach der Runde als Nachricht der App, die die Unterhaltung als eine ruhige Zeile zeigt, **Memory · Before you finish**, mit dem Text einen Klick entfernt. Die Runde, die diese Nachricht startet, wird nie erneut geprüft.
  - Sie wird nie für einen Hydor-Subagent, eine vertrauliche Sitzung oder eine Sitzung mit deaktiviertem Memory ausgeführt, und auch nicht, solange ihre eigene Arbeit noch läuft, sie auf dich wartet oder du sie gestoppt hast. Eine Regel, die nur ein End-Muster hat, kann nicht **Schwer** sein.
- **Regeln eines anderen Projekts**: Wenn eine Sitzung in einem Projekt arbeitet, das nicht ihr eigenes ist, und dort einen Befehl ausführt (`cd ../other && npm test`) oder eine Datei ändert, gelten die Regeln dieses Projekts für den Befehl.
  - Beim ersten Mal bekommt der Agent außerdem das Profil dieses Projekts und die Regeln, die du dazu festgelegt hast, höchstens drei Notizen und 800 Zeichen, einmal pro Sitzung.
  - Ein Projekt, das sein Memory für sich behält, gibt der Sitzung eines anderen Projekts nichts.

Regeln, die keinen Befehl und kein Tool nennen, werden wie jede andere Notiz bereitgestellt.

## Memory für eine Sitzung ausschalten

Starte eine Sitzung ohne Memory von der Startseite aus:

1. Öffne unter dem Nachrichtenfeld **Optionen**.
2. Öffne **Memory** und wähle **Für diese Sitzung deaktiviert** („Startet neu und behält nichts davon“). **Ein** („Nutzt und ergänzt, was Agenten sich merken“) ist der Normalfall.
3. Der Optionen-Chip zeigt jetzt **Kein Memory**. Die Startseite behält diese Auswahl auch für deine nächsten Sitzungen, bis du sie wieder auf Ein stellst.

![Das Optionen-Menü der Startseite mit geöffnetem Memory: Ein und Für diese Sitzung deaktiviert](images/memory-session.webp)

**In Memory gespeicherte Informationen** am Ende dieses Menüs öffnet Einstellungen → Memory. Auf dem Smartphone öffnen sich diese Menüs als Sheets vom unteren Bildschirmrand. Die Memory-Option fehlt, solange Memory für alle Sitzungen ausgeschaltet ist.

Für eine Sitzung, die bereits läuft, öffne das Menü der Sitzung (⋯) → **Sitzungseinstellungen** → **Memory**. Der Hinweis dort lautet **Ein** oder **Aus**; klicke darauf, um umzuschalten. Derselbe Schalter befindet sich im ⋯ des Memory-Chips als **Memory für diese Sitzung**. Solange Memory für alle Sitzungen ausgeschaltet ist, sind beide ausgegraut und zeigen den Hinweis **Für alle deaktiviert**.

Bei ausgeschaltetem Memory „liest und schreibt“ eine Sitzung „keine Notizen“:

- Ihr Agent bekommt keine Notizen, kein Profil und keine Memory-Tools, und nichts aus der Sitzung wird gespeichert.
- Agenten in anderen Sitzungen können sie nicht finden, wenn sie vergangene Unterhaltungen durchsuchen, und können sie nicht lesen.

Der Editor einer Geplanten Aufgabe hat denselben Memory-Chip, sodass ihre Ausführungen ohne Memory arbeiten können (siehe [Geplante Aufgaben](/guide/tasks)). Ausführungen, die von der öffentlichen Seite einer App gestartet werden, haben Memory immer ausgeschaltet (siehe [Apps](/guide/apps)).

## Memory für alle Sitzungen ausschalten

Schalte den **Memory**-Schalter neben dem Titel von [Einstellungen → Memory](/settings?s=memory&find=Memory) aus, oben rechts im Abschnitt. Ist er aus, steht oben auf der Seite ein Hinweis: „Memory ist aus: Agenten bekommen keine Notizen und speichern nichts Neues. Deine Notizen bleiben erhalten.“

Solange er aus ist:

- Kein Agent bekommt Notizen, dein Profil oder Memory-Tools, und nichts wird gespeichert.
- Deine Notizen bleiben erhalten. Schalte den Schalter wieder ein, und Agenten bekommen sie wieder.
- Die Memory-Option verschwindet von der Startseite, und das Suchfeld (Ctrl+K) zeigt keine Notizen mehr.
- **Aus Unterhaltungen lernen**, **Automatisch aufräumen**, die Zeile **Letztes Aufräumen** mit **Jetzt aufräumen** und **Bedeutungssuche** sind ausgegraut.
- Dein Profil und deine Notizen bleiben auf der Seite: Du kannst sie weiterhin lesen, bearbeiten, hinzufügen, löschen und exportieren.

## Einstellungen → Memory

Alles zum Memory findest du unter [Einstellungen → Funktionen → Memory](/settings?s=memory): „Was Agenten über dich, deine Projekte und jede Sitzung wissen und wann es geschrieben wurde“. Der **Memory**-Schalter steht neben dem Titel des Abschnitts, und **Mehr erfahren** unter dem Titel öffnet dieses Thema. Darunter nennt eine Zeile die drei Teile von Memory, und dann hat die Seite sechs Gruppen, von oben nach unten:

| Gruppe | Was sie enthält |
| --- | --- |
| **Dein Profil** | Was jeder Agent über dich bekommt, mit **Bearbeiten** und einem **⋯**-Menü (siehe [Dein Profil](/guide/memory#your-profile)). |
| **Notizen** | Jede gespeicherte Notiz, mit **Notiz hinzufügen**, einem Suchfeld und einem Index der Orte (siehe [Notizen](/guide/memory#notes)). |
| **Lernen** | **Aus Unterhaltungen lernen**, **Automatisch aufräumen** und das **Letztes Aufräumen** mit **Änderungen** und **Jetzt aufräumen**. |
| **Wiki-Memory** | Ob Projekte ein Wiki führen, das Lernen aus neuen Dokumenten und wo Wikis gespeichert werden (siehe [Wiki-Memory](#wiki-memory)). |
| **Für Agenten bereitgestellte Informationen** | **Bedeutungssuche**, **Notizen, mit denen jeder Agent beginnt** und **Profillänge**. |
| **Deine Daten** | **Importieren …** von anderen Assistenten, **Memory-Sicherung …** für dein Hydor-Memory, **Exportieren** (Markdown, JSON) und **Alles löschen…**. |

Neben dem Namen einer Zeile kann eine **(i)**-Schaltfläche stehen, die mehr dazu sagt, was die Zeile bewirkt. Auf dem Smartphone öffnen sich die Einstellungen als Liste: Tippe auf **Memory**, um es auf einer eigenen Seite zu öffnen. Dort nehmen die Notizen die ganze Bildschirmbreite ein, und jedes Menü auf der Seite öffnet sich als Sheet vom unteren Bildschirmrand.

### Wiki-Memory

Die Gruppe **Wiki-Memory** enthält die Einstellungen für die Artikel, die Agenten für jedes Projekt führen (siehe [Wiki-Memory](/guide/wiki-memory), wo steht, was sie sind und wie sie funktionieren):

- **Wiki-Memory**: zu Beginn eingeschaltet, für das gemeinsame Wiki und für jedes Projekt, sofern nicht der eigene Tab **Einstellungen** des Projekts etwas anderes sagt.
- **Aus neuen Dokumenten lernen**: zu Beginn eingeschaltet. Neue und geänderte Dokumente fügen Memory-Notizen hinzu (nur die des jeweiligen Projekts) und aktualisieren das Wiki, mit dem Hilfsmodell.
- **Höchstzahl der Dokumente für das Wiki**: zu Beginn 100. Gibt es mehr Dokumente, liest das Wiki eines Projekts die angehefteten, die am meisten genutzten und die neuesten davon; Agenten durchsuchen alle (siehe [Wenn ein Projekt zu viele Dokumente hat](/guide/wiki-memory#when-a-project-has-too-many-documents)).
- **Wiki-Ordner**: wo das gemeinsame Wiki gespeichert wird, und die Projekt-Wikis, sofern unten nichts anderes eingestellt ist: ein absoluter Pfad auf dem Computer, auf dem Hydor läuft, mit **Durchsuchen**. Wenn du ihn änderst und er Dateien enthält, öffnet sich eine Prüfung, in der du sie behalten, zusammenführen oder verschieben kannst (siehe [Den Wiki-Ordner verschieben](/guide/wiki-memory#move-the-wiki-folder)).
- **Projekt-Wikis**: **Im Wiki-Ordner** (zu Beginn: In deine Projektordner wird nichts geschrieben) oder **Im Ordner jedes Projekts**. Bei der zweiten Möglichkeit sagt **Ordner innerhalb jedes Projekts**, wo, und **Aus Git heraushalten** hält es aus dem Repository des Projekts heraus.

Memory selbst muss eingeschaltet sein, damit neue Dokumente etwas hinzufügen, und für Checkpoints von Sitzungen: Ist Memory für eine Sitzung oder für alle ausgeschaltet, werden keine Checkpoints gespeichert, und vorhandene bleiben bestehen (siehe [Checkpoints](/guide/wiki-memory#checkpoints)).

### Notizen

Die Gruppe **Notizen** listet jede gespeicherte Notiz auf, mit der Anzahl neben ihrem Titel (etwa 33 Notizen). **Notiz hinzufügen** rechts vom Titel schreibt eine eigene Notiz (siehe [Notiz hinzufügen](/guide/memory#add-a-note)). Dein Profil gehört nicht dazu und zählt auch nicht mit: Es hat oben seine eigene Gruppe.

![Die Gruppe Notizen: ein Suchfeld und der Index der Orte, jeweils mit ihrer Anzahl](images/memory-notes.webp)

Unter dem Titel stehen ein Suchfeld und ein Index der Orte. Jeder Ort öffnet eine eigene Seite:

- **Über dich**: die Notizen über dich, mit ihrer Anzahl.
- **Jedes Projekt**, mit dem Namen seines Ordners, mit der Anzahl seiner Notizen und dem Pfad des Ordners, das Projekt mit der jüngsten Änderung zuerst. Die ersten fünf werden angezeigt; **N weitere Projekte anzeigen** zeigt den Rest.
- **Sitzungen**: die Notizen, die jeweils für eine einzelne Sitzung gespeichert sind.
- **Länger nicht verwendet**: nur wenn einige Notizen vier Monate lang nicht verwendet wurden (siehe [Notizen, die kein Agent länger benötigt hat](/guide/memory#notes-no-agent-needed-lately)).
- **Gelöschte Notizen**: 30 Tage lang aufbewahrt, zum Wiederherstellen (siehe [Gelöschte Notizen](/guide/memory#deleted-notes)).

Die Seite eines Ortes öffnet sich innerhalb des Abschnitts, mit dem Link **Memory** oben, um zurückzugehen (auch die Zurück-Taste des Browsers geht zurück). Sie zeigt:

- den Namen des Ortes und seine Anzahl (bei einem Projekt auch den Ordnerpfad);
- **Notiz hinzufügen** (unter „Über dich“ und in einem Projekt; die Notiz beginnt an diesem Ort);
- ein eigenes Suchfeld („Diese Notizen durchsuchen“);
- seine Notizen: zuerst das Profil eines Projekts, dann seine Themen, dann seine Notizen, die neueste Änderung zuerst, jeweils zwanzig, mit **Mehr anzeigen** darunter. Gibt es keine Notizen, steht das dort.

Die Adresse einer Seite lautet `/settings?s=memory&notes=global`, `&notes=session`, `&notes=stale` oder `&notes=deleted`, oder `&notes=repo:` und der Ordnerpfad des Projekts.

**Um eine Notiz zu finden**, tippe in das Suchfeld der Gruppe (oder der Seite eines Ortes): „33 Notizen durchsuchen“, oder „33 Notizen nach Wörtern oder Bedeutung durchsuchen“, wenn die Bedeutungssuche bereit ist.

- Sie findet Notizen mit jedem Wort, das du eintippst, das letzte als Wortanfang, und bei eingeschalteter Bedeutungssuche auch Notizen mit gleicher Bedeutung.
- Die besten kommen zuerst, jeweils mit dem Ort, zu dem sie gehören, und **Mehr anzeigen** gibt die nächsten zwanzig.
- „Keine passenden Notizen“ heißt, dass es keine gibt. Escape oder das **×** löscht die Suche, und der Index kommt zurück.
- Solange Memory keine Notizen enthält, sagt die Gruppe das, mit einer Schaltfläche **Von anderen Assistenten importieren** und der Zeile **Gelöschte Notizen**.

**Jede Notiz in einer Liste** zeigt ihre ersten zwei Zeilen (mit einem Abzeichen **Thema**, **Profil** oder **Erkenntnis**, wenn sie eines ist; siehe [Erkenntnisse](/guide/memory#findings-what-was-tried-and-what-came-of-it)) und darunter eine Zeile mit Fakten:

- den Ort, in einer Liste, die Orte mischt (eine Suche, **Sitzungen**, **Länger nicht verwendet**, **Gelöschte Notizen**);
- **Hinzugefügt** oder **Geändert** und wie lange das her ist (zeige darauf für die genauen Daten);
- **noch nicht überprüft**, wenn es noch niemand bestätigt hat;
- **einmal benötigt** oder **N-mal benötigt**, wie oft ein Agent sie verwendet hat (nachgeschlagen, zitiert oder mit der Datei oder dem Befehl gearbeitet, um die es geht);
- **Bis** ein Datum, wenn sie ein Enddatum hat.

Klicke auf eine Notiz, um sie zu öffnen.

### Eine Notiz öffnen

Ein Klick auf eine Notiz öffnet sie in einem Dialog mit dem Titel **Hinweis**, **Thema** oder **Profil**, mit ihrem gesamten Text und darunter **Bearbeiten**.

![Eine geöffnete Notiz: ihr Text, wohin sie gehört, wer sie geschrieben hat, worauf sie beruht, wie oft Agenten sie erhalten und gebraucht haben, ihr Enddatum und ihr Verlauf](images/memory-note.webp)

Unter dem Text:

- **Wo**: **Über dich**, das Projekt (Name und Pfad seines Ordners) oder die Sitzung, zu der sie gehört (ein Klick auf ihren Namen öffnet die Sitzung).
- **Archiviert**, bei einer archivierten Notiz: wann, und dass Agenten sie nicht ungefragt erhalten, `recall` sie aber weiterhin findet.
- **Geschrieben**: **Hinzugefügt** oder **Geändert** und wann, **von dir**, **von einem Agenten** oder **vom Hilfsmodell** (das Aufräumen), und die Sitzung, aus der sie stammt, die du anklicken kannst, um sie zu öffnen. Zeig mit dem Mauszeiger darauf, um die genauen Daten zu sehen.
- **Typ**: **Präferenz**, **Regel**, **Entscheidung**, **Stolperfalle**, **Fakt** oder **Veranstaltung**, wenn die Notiz einen hat (siehe [Wie Notizen geschrieben werden](/guide/memory#how-notes-get-written)).
- **Bereich**: der Teil des Projekts oder deines Lebens, um den es in der Notiz geht. Ihn legt das Aufräumen fest: der Name eines Wiki-Bereichs oder die ersten Ordner der Dateien, die sie nennt.
- **Grundlage der Notiz**: **von dir angegeben**, **Geprüft** oder **noch nicht überprüft** (zeig mit dem Mauszeiger darauf, um zu sehen, was das bedeutet). Notizen aus der Zeit, bevor das festgehalten wurde, sagen dazu nichts.
- **Von Agenten verwendet**: **Einmal**, **N-mal** (mit dem letzten Zeitpunkt) oder **Noch nicht**: wie oft ein Agent die Notiz verwendet hat, indem er sie nachgeschlagen, mit ihrer Nummer zitiert oder mit der Datei oder dem Befehl gearbeitet hat, um die oder den es in ihr geht, nachdem er die Notiz erhalten hatte. Dass er eine Notiz erhalten hat, zählt nicht.
- **An Agenten übergeben**: **Einmal**, **N-mal** (mit dem letzten Zeitpunkt) oder **Noch nicht**: wie oft Agenten die Notiz ungefragt erhalten haben, zu Beginn einer Sitzung, mit einer Nachricht oder beim Öffnen einer Datei.
- **Im Code**, wenn sich Dateien, die die Notiz nennt, im Projekt geändert haben, seit sie geschrieben wurde: „<Dateien> im Projekt geändert, seit dies geschrieben wurde (vor 2 Std. gesehen). Das nächste Aufräumen prüft sie anhand des Codes.“ Bis dahin erhalten Agenten die Notiz mit dem Vermerk „könnte veraltet sein: <Dateien> geändert“ (siehe [Automatisch aufräumen](/guide/memory#tidy-up-automatically)).
- **Enddatum**: das Datum oder **Keine**, mit **Ändern** (siehe unten).
- **Fasst zusammen**, bei einem Thema oder Profil: für wie viele Notizen es steht, mit **Anzeigen**, um sie aufzulisten; gelöschte sind durchgestrichen.
- **Verlauf**: **Anzeigen** listet jeden Schritt im Leben der Notiz auf, die neuesten zuerst: Hinzugefügt, Geändert (alter Text → neuer Text), Verschoben („Von „Über dich“ ins Projekt verschoben“), Archiviert, Gelöscht, Wiederhergestellt, Enddatum („Bis“ ein Datum oder „Aufgehoben“), Grundlage der Notiz, jeweils mit Zeitpunkt, Urheber, Sitzung und Grund. **Ausblenden** schließt ihn.

Die Schaltflächen:

- **Bearbeiten**: den Text direkt ändern, bis zu 500 Zeichen (800 bei einem Thema oder Profil). Enter speichert, Shift+Enter beginnt eine neue Zeile, Escape oder **Abbrechen** verwirft die Änderung. Text, der ein Geheimnis zu enthalten scheint, lässt sich nicht speichern.
- **Enddatum** → **Ändern**: Wähle unter „Gilt bis“ ein Datum und drücke **Speichern**. Die Notiz gilt am Ende dieses Tages nicht mehr: ab morgen bis zu fünf Jahre im Voraus. **Kein Enddatum** hebt ein Enddatum auf.
- **Löschen**, unten links: „Gelöscht. Sie bleibt 30 Tage unter „Gelöschte Notizen“.“ Der Dialog schließt sich.
- **Beibehalten**, wenn du die Notiz über **Länger nicht verwendet** geöffnet hast (siehe unten).
- **Schließen** oder Escape verlässt den Dialog.

Eine gelöschte Notiz öffnet sich stattdessen mit **Wiederherstellen** und **Endgültig löschen** (siehe [Gelöschte Notizen](/guide/memory#deleted-notes)); sie lässt sich nicht bearbeiten und hat kein Enddatum. Eine archivierte Notiz öffnet sich mit **Wiederherstellen** neben **Löschen** (siehe [Archivierte Notizen](/guide/memory#archived-notes)).

### Eine Notiz hinzufügen

[Notiz hinzufügen](/settings?s=memory&find=Add%20a%20note) neben dem Titel von **Notizen** (und auf der Seite von „Über dich“ oder eines Projekts) öffnet einen Dialog: „Was sollen Agenten sich merken? Sag zum Beispiel: „Ich bevorzuge kurze Antworten.““ Schreib die Notiz, dann **Speichern** oder Enter drücken. Shift+Enter beginnt eine neue Zeile; Escape oder **Abbrechen** verwirft sie.

- **Geltungsbereich**: Eine Notiz handelt von dir, solange du kein Projekt wählst.
  - Der Chip vor den Schaltflächen (**Über dich**) listet die Projekte auf, zu denen Memory Notizen hat; eine Notiz zu einem Projekt erreicht nur die Sitzungen, die darin arbeiten.
  - Gibt es noch keine Projektnotizen, fehlt der Chip und die Notiz handelt von dir.
  - Wenn du den Dialog von der Seite eines Projekts aus öffnest, steht er zunächst auf diesem Projekt.
- Es gelten dieselben Regeln wie für die Notizen von Agenten: höchstens 500 Zeichen, als ein einziger Absatz gespeichert, und nie etwas, das nach Passwort, Key, Token oder Kartennummer aussieht.
- Die Notiz zeigt **von dir**. Sitzungen erhalten sie beim Start (Custom vor seinem nächsten Zug), wie jede Notiz.

### Notizen, die länger kein Agent gebraucht hat

Wenn einige Notizen vier Monate lang ungenutzt geblieben sind, hat der Index eine Zeile **Länger nicht verwendet** mit der Anzahl: „3 Notizen, die in vier Monaten kein Agent gebraucht hat“.

- Eine Notiz gilt als verwendet, wenn ein Agent sie nachgeschlagen, zitiert oder mit der Datei oder dem Befehl gearbeitet hat, um die oder den es in ihr geht; dass er sie zu Beginn erhalten hat, zählt nicht.
- Bei Notizen aus der Zeit, bevor das festgehalten wurde, zählt der letzte Zeitpunkt, zu dem sie übergeben oder nachgeschlagen wurden, und von da an die Verwendung.
- Auf ihrer Seite steht: „Kein Agent hat diese seit vier Monaten gebraucht. Behalte, was noch wichtig ist, und lösche den Rest.“ Sie hat kein Suchfeld.

Vorgeschlagen werden nur Notizen über dich und Projekte, nie Themen, Profile, Notizen mit Enddatum oder Notizen von Sitzungen. Jede Zeile hat zwei Schaltflächen:

- **Behalten**: zählt die Notiz als heute gebraucht, sodass sie die Liste verlässt.
- **Löschen**: entfernt sie.

Öffne eine Notiz, um sie zuerst ganz zu lesen, mit ihrer Zeile **Von Agenten verwendet** und ihrem Verlauf: Dort tun **Beibehalten** und **Löschen** dasselbe. Wenn keine mehr übrig ist, steht dort „Jede Notiz wurde zuletzt gebraucht“, und die Zeile verschwindet aus dem Index.

### Gelöschte Notizen

[Gelöschte Notizen](/settings?s=memory&find=Deleted%20notes), die letzte Zeile des Index, öffnet die Notizen, die du, ein Agent, das Aufräumen oder ihr Enddatum gelöscht haben: „Gelöschte Notizen bleiben 30 Tage erhalten und verschwinden dann endgültig.“ Die Notizen einer Sitzung verschwinden kurz nach der Sitzung selbst endgültig. Ihr Suchfeld findet gelöschte Notizen anhand ihrer Wörter, und der Link **Memory** oben führt zurück.

- **Wiederherstellen** bringt eine Notiz zurück, in der Zeile der Notiz oder in ihrem Dialog. Eine Notiz, deren Enddatum verstrichen war, kommt ohne Enddatum zurück. Ein geleertes Profil erscheint hier als **Dein Profil**: Wiederhergestellt ist es wieder dein Profil, anstelle eines seitdem geschriebenen.
- Öffne eine Notiz und drücke **Endgültig löschen**: Es fragt „Diese Notiz endgültig löschen?“ („Sie verschwindet mit ihrem Verlauf und kann nicht zurückkommen.“) und entfernt sie dann sofort. Ihr **Verlauf** zeigt, was mit ihr geschehen ist.

### Archivierte Notizen

Eine **archivierte** Notiz bleibt erhalten, ist aber aus dem Weg. Zwei Dinge archivieren eine Notiz:

- Eine Notiz zu einer Veranstaltung, wenn ihre 14 Tage vorbei sind (ein Agent speichert sie mit diesem Ende, oder das Aufräumen findet eine ältere Veranstaltungsnotiz).
- Das Aufräumen, bei einer Notiz, die eine spätere ersetzt oder wiederholt (**Durch eine spätere Notiz ersetzt**, unten).

Sonst wird nichts von selbst archiviert. So ist eine archivierte Notiz:

- Agenten erhalten sie nicht ungefragt, sie steht nicht im Index, und kein Thema fasst sie zusammen.
- Das Aufräumen lässt sie in Ruhe, und sie verschwindet nicht nach 30 Tagen wie eine gelöschte Notiz.
- Ein Agent, der etwas nachschlägt, findet sie trotzdem: `recall` listet die archivierten Notizen, die zu seiner Anfrage passen, nach Titel ganz am Ende auf, und `recall #123` öffnet eine.

Auf dem Tab **Memory** eines Projekts hat **Notizen** einen kleineren Chip, **Archiviert**, sobald das Projekt welche hat (siehe [Der Memory-Tab eines Projekts](/guide/wiki-memory#a-projects-memory-tab)). Er listet sie auf, das Suchfeld filtert sie nach ihren Wörtern, und ein Klick öffnet die Notiz im Bereich.

- **Wiederherstellen** bringt sie als gewöhnliche Notiz zurück, die Agenten wieder erhalten, und **Löschen** löscht sie wie jede Notiz.
- Eine Notiz, die ein Agent korrigiert, kommt von selbst zurück.
- Dieselbe Liste steht hinter `GET /api/memory/entries` mit `status=archived`.

Das Leben einer Notiz in Kürze:

```mermaid
flowchart TD
  A[Aktive Notiz] -- eine Veranstaltungsnotiz nach 14 Tagen oder eine von einer späteren Notiz ersetzte --> B[Archiviert]
  A -- gelöscht von dir, einem Agenten, dem Aufräumen oder ihrem Enddatum --> C[Gelöscht]
  B -- Wiederherstellen --> A
  B -- Löschen --> C
  C -- Wiederherstellen innerhalb von 30 Tagen --> A
  C -- 30 Tage vergehen oder Endgültig löschen --> D[Weg samt Verlauf]
```

### Automatisch aufräumen

[Automatisch aufräumen](/settings?s=memory&find=Tidy%20up%20automatically) in der Gruppe **Lernen** hält das Memory kurz und aktuell. Es ist standardmäßig eingeschaltet. Der Hinweis dazu lautet: „Einmal am Tag Notizen zusammenführen, die dasselbe sagen, und verwandte zusammenfassen“.

![Die Gruppe Lernen: Aus Unterhaltungen lernen, Automatisch aufräumen und das letzte Aufräumen mit Was sich geändert hat und Jetzt aufräumen](images/memory-learning.webp)

Die Arbeit übernimmt das Hilfsmodell: das kleine Modell, das die App für Aufgaben neben den Sitzungen nutzt. Du wählst es unter [Einstellungen → Modelle → Hilfsmodell](/settings?s=models&find=Helper%20model) (siehe [Agenten, Konten und Modelle](/guide/agents-models)). Es liest nur Notizen, außer [Aus Unterhaltungen lernen](/guide/memory#learn-from-conversations) ist eingeschaltet: Dann liest es zuerst die Unterhaltungen seit dem letzten Aufräumen. Die eigenen Notizen von Sitzungen lässt es in Ruhe: Sie sind wenige und gehen mit ihrer Sitzung.

Jedes Aufräumen erledigt diese Schritte in dieser Reihenfolge:

1. **Beinahe-Kopien, falsche Notizen, Enddaten.** Jede Notiz, die seit dem letzten Aufräumen hinzugekommen ist oder sich geändert hat, wird mit den ähnlichsten Notizen am selben Ort verglichen (nach Bedeutung, wenn die Bedeutungssuche eingeschaltet ist, sonst nach Wörtern).
   - Notizen, die dasselbe sagen oder bei denen eine die andere aktualisiert, werden zu einer Notiz zusammengeführt, die alle noch wahren Fakten behält. Wo sie sich widersprechen, gewinnt die neuere, und die zusammengeführte Notiz muss kürzer sein als die Notizen, die sie vereint.
   - Eine Notiz, die eine neuere als falsch erweist, wird gelöscht (eine von dir gesagte nur, wenn daneben etwas Neueres steht, das du gesagt hast).
   - Eine Notiz, die nur bis zu einem genannten Datum gilt („bis Freitag“, „die Reise im März“), bekommt dieses Enddatum.
   - Pro Aufräumen werden höchstens 200 Notizen geprüft; der Rest wartet auf das nächste.
   - Was das Hilfsmodell hier oder in einem späteren Schritt umschreibt, muss die Pfade, Befehle, Zahlen, Daten und zitierten Wörter der Notiz behalten, ebenso jedes „nie“, „immer“, „nicht“, „muss“, „nur“ oder „nicht mehr“ samt dem, worauf es sich bezog: Eine Umschreibung, die eines davon verliert, wird nicht angewendet.
   - Eine Notiz, die nach dem Lesen von außen gespeichert wurde, wird nie mit einer zusammengeführt, bei der das nicht so war, und ein Widerspruch nie mit dem, dem er widerspricht.
2. **Notizen mit dem Code abgeglichen, aktuell, am richtigen Ort und in der richtigen Datei.** Fünf Schritte, die weiterlaufen, auch wenn einer fehlschlägt:
   - **Mit dem Code abgeglichen.** Eine Projektnotiz, die Dateien nennt, wird im Git-Repository des Projekts an diese Dateien und an den Commit gebunden, bei dem sie geschrieben wurde.
     - Alle zehn Minuten prüft Hydor, ob sich diese Dateien seitdem geändert haben. Wenn ja, zeigt die Notiz in ihrem Dialog **Im Code** an, und Agenten bekommen sie als „möglicherweise veraltet“ markiert.
     - Beim Aufräumen werden bis zu 20 solcher Notizen mit der Änderung an ihren Dateien (dem Git-Diff) gelesen, und das Hilfsmodell entscheidet: weiterhin wahr (die Notiz wird als geprüft markiert), aktualisiert oder entfernt.
     - Ein Projekt, das kein Git-Repository ist, hat solche Bindungen nicht.
   - **In sein Projekt verschoben.** Eine Notiz, die als über dich gespeichert wurde, aber von einem Projekt handelt (sie nennt es: den Namen des Projekts, den Namen seines Ordners, den Namen seines Repositorys oder den Namen seines Pakets oder Produkts), wird in die Notizen dieses Projekts verschoben, sobald das Hilfsmodell zustimmt. So geht sie nicht mehr an jede Sitzung in jedem Projekt.
     - Eine Vorliebe, die überall gilt, bleibt bei dir. Dein Profil wird nie angerührt.
     - Die Änderung erscheint als **Verschoben**, und im Verlauf steht „Verschoben von Über dich nach“ und das Projekt.
   - **Durch eine spätere Notiz ersetzt.** Notizen eines Ortes (über dich oder ein Projekt), die dasselbe nennen, etwa eine Datei, einen Befehl oder eine Einstellung, werden dem Hilfsmodell paarweise gezeigt, höchstens 40 Paare pro Aufräumen.
     - Wenn sie dasselbe sagen, wird die schwächere archiviert („dasselbe wie #12“), aber nur, wenn die behaltene fast alles enthält, was sie sagt.
     - Wenn die neuere die ältere ersetzt, wird die ältere archiviert, und Abfragen sagen „ersetzt durch“ und wann.
     - Sonst bleiben beide, wie sie sind, auch wenn die ältere nur in einem Fall gilt, und nach dem Paar wird nicht noch einmal gefragt.
     - Eine weniger gut bekannte Notiz tritt nie an die Stelle einer besser bekannten: Eine, die du gesagt hast, weicht nur etwas anderem, das du gesagt hast, und eine harte Notiz (sie stoppt einen Befehl) wird nie zugunsten einer nicht harten archiviert.
   - **Designverlauf ins Wiki.** In einem Projekt mit eingeschaltetem [Wiki-Memory](/guide/wiki-memory) werden lange Notizen (ab 350 Zeichen, älter als eine Woche, nicht von dir gesagt), die wie Designverlauf wirken, mit Versionen, Daten und mehreren Dateipfaden, ins Wiki geschrieben.
     - Jede wird dann durch einen einzeiligen Verweis ersetzt („<Titel>: siehe <Artikel> im Wiki“) oder entfällt, wenn der Verweis nichts hinzufügen würde.
     - Höchstens 8 pro Aufräumen.
   - **AGENTS.md.** Eine Notiz, die die `AGENTS.md` (oder `CLAUDE.md`) des Projekts schon sagt, wird entfernt („Steht schon in AGENTS.md“), und eine, die sie teilweise sagt, wird auf das gekürzt, was fehlt.
     - Eine dauerhafte Konvention des Projekts, die für alle nützlich ist, die daran arbeiten, und nie ein privates Detail, kann für die Datei vorgeschlagen werden: höchstens drei pro Aufräumen.
     - Jede wartet unter **Für AGENTS.md vorgeschlagen** auf dich (siehe [Jetzt aufräumen und die Änderungen rückgängig machen](/guide/memory#tidy-up-now-and-undo-its-changes)).
3. **Themen und das Profil eines Projekts.** Sobald die Notizen eines Ortes mehr als etwa 2.400 Zeichen einnehmen, werden verwandte Notizen in Themen zusammengefasst, jedes für eine Handvoll Notizen (bis zu 12). Agenten bekommen dann das Thema und können die Notizen, für die es steht, weiterhin abrufen.
   - Ein Projekt bekommt außerdem ein kurzes Profil (höchstens 700 Zeichen), das Agenten immer zuerst bekommen: die festen Regeln, die Agenten in den meisten Sitzungen brauchen (wie man committet, baut, testet und ausliefert, und die dauerhaften Vorlieben für das Projekt), was es ist, wie man es baut, testet und ausführt, und seine Stolperfallen.
   - Ein Thema oder Profil wird neu geschrieben, wenn sich ändert, was es zusammenfasst.
   - Keines nimmt eine Notiz auf, die nach dem Lesen von außen gespeichert wurde, noch einen Widerspruch.
   - Dein eigenes Profil bleibt dir und deinen Agenten überlassen (siehe [Dein Profil](/guide/memory#your-profile)).
4. **Typen, alte Ereignisse und kleine Themen.** Drei Schritte, die das Memory schlank halten:
   - **Notizen typisieren.** Notizen ohne Typ bekommen einen (Vorliebe, Regel, Entscheidung, Stolperfalle, Fakt oder Ereignis), zuerst die, die Agenten am meisten genutzt haben: 60 Notizen pro Frage und höchstens drei Fragen pro Aufräumen, der Rest beim nächsten. Im Bericht erscheint das als **Klassifiziert**.
   - **Alte Ereignisse archivieren.** Eine Ereignisnotiz, die zwei Wochen alt ist und kein Enddatum hat, wird archiviert. Sie erscheint als **Archiviert**.
   - **Kleine Themen auflösen.** Ein Thema, das keine drei Notizen mehr zusammenfasst, wird gelöscht, und seine Notizen stehen wieder im Index.
5. **Auslöser für Regeln.** Die Regeln und Stolperfallen, die noch keinen Befehl nennen, werden gelesen, 40 pro Frage und höchstens zwei Fragen pro Aufräumen, und das Hilfsmodell schlägt die Befehle vor, um die es in jeder geht (die meisten nennen keinen), oder bei einer Regel zum Abschließen von Arbeit ein Endmuster.
   - Ein Muster, das bei mehr als 5 % der letzten Befehle des Projekts anschlagen würde, wird verworfen, da es die Notiz zu fast jedem Befehl bringen würde.
   - Die, die bestehen, werden hinzugefügt und sind nie hart (siehe [Wenn ein Agent einen Befehl oder ein Werkzeug ausführt](/guide/memory#when-an-agent-runs-a-command-or-a-tool)).
6. **Bereiche und Titel.** Jede Notiz und jedes Thema bekommt den Bereich, um den es geht, ohne Hilfsmodell: den Bereich des Projekt-Wikis, dessen Übersicht ihr am ähnlichsten liest, sonst die ersten Ordner der Dateien, die sie nennt. So gruppiert der Index, was nirgends passt.
   - Jede Notiz und jedes Thema über dich und deine Projekte bekommt außerdem einen Titel aus wenigen Wörtern, für den Index, mit dem Agenten beginnen.
   - Neue Notizen bekommen ihren innerhalb einer Stunde, und eine Notiz, deren Text sich ändert, bekommt einen neuen.

**Wann es läuft.** Es läuft von selbst etwa einmal am Tag, solange die App an ist, sodass auch ein Computer, der nachts schläft, es bekommt. Es startet, wenn all das zutrifft:

- Seit dem letzten Aufräumen sind 20 Stunden vergangen;
- es gibt etwas Neues (eine Nachricht von dir oder eine Notiz, die du oder ein Agent geändert hat);
- du hast zehn Minuten pausiert, sodass es nie läuft, während du tippst.

Gibt es nichts Neues, läuft es gar nicht. Jede Änderung, die es macht, kommt in den Verlauf der Notiz als von „dem Helfer“ gemacht, und jede Änderung des letzten Aufräumens lässt sich rückgängig machen, außer den Bereichen, die nur sagen, worum es in einer Notiz geht (siehe [Jetzt aufräumen und die Änderungen rückgängig machen](/guide/memory#tidy-up-now-and-undo-its-changes)).

### Aus Unterhaltungen lernen

[Aus Unterhaltungen lernen](/settings?s=memory&find=Learn%20from%20conversations), die erste Zeile der Gruppe **Lernen**, ist standardmäßig eingeschaltet. Der Hinweis lautet: „Einmal am Tag korrigieren, was Unterhaltungen als falsch zeigen, und behalten, was Agenten verpasst haben“.

Das **(i)** ergänzt: „Mit dem Aufräumen liest das Hilfsmodell die Unterhaltungen seit dem letzten (nicht die mit ausgeschaltetem Memory): Es korrigiert die Notizen, die sie als falsch zeigen, prüft die noch nicht geprüften Notizen und behält höchstens ein paar Dinge am Tag, die kein Agent gespeichert hat.“ Es ist der erste Teil jedes Aufräumens, ob es von selbst oder mit **Jetzt aufräumen** läuft.

Agenten speichern Notizen im Moment, bevor sie wissen, was als Nächstes kommt, daher kann eine Notiz von Anfang an falsch sein oder veralten, und manches Dauerhafte wird nie aufgeschrieben. Projekt für Projekt liest das Hilfsmodell, was du geschrieben hast, und die letzte Antwort jedes Durchgangs (nie die Dateien, die du angehängt hast, eingefügten Text, die Schritte dazwischen, Tool-Ausgaben oder Webseiten), mit den Notizen, die diese Unterhaltungen betreffen, und:

- **korrigiert** eine Notiz, die eine Unterhaltung als falsch oder veraltet zeigt, oder entfernt sie, wenn nichts Wahres übrig ist (eine Notiz, die du gesagt hast, nur wenn Wörter, die du dort getippt hast, es sagen);
- **prüft** eine noch nicht geprüfte Notiz, die eine Unterhaltung als wahr zeigt; bei einer solchen liest es auch die Unterhaltung, die sie geschrieben hat;
- **behält**, was eine spätere Sitzung brauchen würde und in den Dateien des Projekts nicht finden könnte: etwas, das du willst oder korrigiert hast, eine Entscheidung und warum, eine Stolperfalle. Höchstens drei am Tag, damit das Memory klein bleibt.
  - Das Aufräumen führt sie dann mit Beinahe-Kopien zusammen, wie jede neue Notiz.
  - Eine zählt nur dann als von dir gesagt, wenn das Hilfsmodell Wörter zitiert, die du getippt hast.

Eine Projektnotiz, die eine Datei nennt, die nicht mehr im Projekt ist, wird ihm gezeigt, damit es die Notiz korrigieren kann.

**Wie oft Notizen helfen.** Bei eingeschaltetem Schalter wird auch gemessen, wie oft Notizen helfen: Einmal am Tag beurteilt das Hilfsmodell mit dem Aufräumen bis zu 20 der Notizen, die Agenten am letzten Tag ungefragt bekommen haben, jeweils mit der Nachricht, die du getippt hast und zu der sie kamen: eindeutig hilfreich, verwandt, aber nicht nötig, oder unzusammenhängend.

- Nur die Bewertungen werden behalten, nicht die Texte.
- Sobald einige beurteilt wurden, steht in **Lernen** eine Zeile: „Ungefragt gegebene Notizen, vom Helfer beurteilt: N % eindeutig hilfreich in den letzten 30 Tagen“.

**Was es nie liest**: Sitzungen mit ausgeschaltetem Memory (vertrauliche Sitzungen haben es aus), Hydor-Subagenten (ein Agent hat ihre Anfragen geschrieben) und geplante Ausführungen. Beim ersten Mal liest es drei Tage zurück.

Jede Änderung erscheint in der Liste des Aufräumens mit der Unterhaltung, aus der sie stammt, und lässt sich dort rückgängig machen (siehe [Jetzt aufräumen und die Änderungen rückgängig machen](/guide/memory#tidy-up-now-and-undo-its-changes)). Schaltest du den Schalter aus, liest das Aufräumen nur Notizen, und es werden keine Notizen beurteilt.

### Jetzt aufräumen und die Änderungen rückgängig machen

Die Zeile **Letztes Aufräumen** unter **Automatisch aufräumen** zeigt in ihrem Hinweis das letzte Aufräumen an:

- „Noch nicht aufgeräumt“.
- „Räumt auf …“, solange es läuft.
- „Vor 3 Std.: 2 hinzugefügt, 1 aktualisiert, 3 entfernt.“ (was geändert wurde), oder „Vor 3 Std.: nichts zu ändern (14 Notizen angesehen).“
- „Es hat 12 Unterhaltungen gelesen.“, wenn [Aus Unterhaltungen lernen](/guide/memory#learn-from-conversations) welche gelesen hat; „Lernen aus Unterhaltungen wurde gestoppt:“ und der Grund in einer Zeile darunter, wenn dieser Teil fehlgeschlagen ist (das übrige Aufräumen lief trotzdem).
- Wenn das letzte Aufräumen nichts gefunden hat, ein früheres aber schon: „Vor 3 Std.: nichts zu ändern. Davor, vor 2 Tagen:“ und die Änderungen dieses früheren Aufräumens. Sie bleiben aufgelistet und rückgängig zu machen, bis ein Aufräumen wieder etwas ändert.
- „Einige Pflegeschritte wurden gestoppt:“ und der Grund in einer Zeile darunter, wenn einer der Schritte nach den Beinahe-Kopien fehlgeschlagen ist. Die anderen Schritte liefen trotzdem, und die übrigen Änderungen des Aufräumens bleiben bestehen. Die Schritte sind:
  - Notizen mit dem Code abgleichen und Notizen in ihr Projekt verschieben;
  - nach Notizen suchen, die eine spätere ersetzt hat, und den Design-Verlauf ins Wiki verschieben;
  - mit AGENTS.md vergleichen, Notizen einem Typ zuordnen und alte Ereignisse archivieren;
  - kleine Themen auflösen, Regeln ihre Auslöser geben, ohne Nachfrage gegebene Notizen beurteilen und Notizen einem Bereich zuordnen.
- Wenn es fehlgeschlagen ist, steht nach der Zeit der Grund, etwa dass das Hilfsmodell nicht antwortet.

**Änderungen** rechts in der Zeile (sichtbar, wenn das letzte Aufräumen etwas geändert hat) öffnet „Was das letzte Aufräumen geändert hat“.

![Der Dialog „Was das letzte Aufräumen geändert hat“: jede Änderung mit ihrem Badge, ihrem Grund und dem Text, der alte durchgestrichen über dem neuen](images/memory-tidy-changes.webp)

Jede Änderung zeigt:

- ein Badge: **Hinzugefügt**, **Aktualisiert**, **Entfernt**, **Verschoben**, **Archiviert**, **Klassifiziert**, **Endet**, **Kein Enddatum**, **Geprüft** oder **Rückgängig gemacht**;
- **Thema** oder **Profil**, wenn es eines ist;
- den Ort und den Grund („In #12 zusammengeführt“, „Fasst 5 verwandte Notizen zusammen“, „Steht schon in AGENTS.md“, „Aus „Upload-Seite“ gelernt“);
- den Text, der alte durchgestrichen über dem neuen. Bei einer **Verschoben**-Änderung stehen der Text der Notiz und „Verschoben von Über dich nach“ und das Projekt.

Die Sprechblasen-Schaltfläche (**Öffne die Unterhaltung**) öffnet die Unterhaltung, aus der eine Änderung gelernt wurde. Die Pfeil-Schaltfläche (**Diese Änderung rückgängig machen**) macht eine Änderung rückgängig:

- Was hinzugefügt wurde, verschwindet, und was geändert wurde, bekommt seinen alten Text zurück;
- was gelöscht wurde, kommt zurück, und eine archivierte Notiz kommt zurück;
- ein gesetztes Enddatum wird entfernt;
- eine geprüfte Notiz gilt wieder als ungeprüft (und wird, wenn sie am Code geprüft wurde, erneut markiert);
- eine verschobene Notiz geht zurück zu „Über dich“;
- eine klassifizierte Notiz hat wieder keinen Typ, und die Auslöser, die eine Regel bekommen hat, werden entfernt.

Schließe den Dialog, wenn du fertig bist.

Unter den Änderungen listet **Für AGENTS.md vorgeschlagen** die Sätze auf, die das Aufräumen gern in die `AGENTS.md` eines Projekts aufnehmen würde, je eine dauerhafte Konvention als einfacher Satz. Jeder zeigt das Projekt und die Datei, in die er käme (`AGENTS.md`, oder `CLAUDE.md`, wenn das Projekt keine `AGENTS.md` hat), und die Notiz, aus der er stammt. In dein Projekt wird nichts geschrieben, bevor du eine Schaltfläche drückst:

- **Hinzufügen** hängt den Satz am Ende der Datei unter der Überschrift „## Learned conventions“ an (wird angelegt, falls keine existiert), entfernt die Notiz, aus der er stammt, und meldet „Zu AGENTS.md hinzugefügt“.
- **Schließen** lässt die Datei und die Notiz unverändert, und der Satz wird nicht noch einmal vorgeschlagen.

Der Abschnitt wird angezeigt, solange ein Vorschlag auf dich wartet, auch wenn das letzte Aufräumen sonst nichts geändert hat.

[Jetzt aufräumen](/settings?s=memory&find=Tidy%20up%20now), die Schaltfläche in derselben Zeile, startet sofort ein Aufräumen, egal ob **Automatisch aufräumen** an ist oder nicht: „Räumt auf: Das dauert ein bis zwei Minuten“. Dafür muss Memory eingeschaltet sein.

### Bedeutungssuche

[Bedeutungssuche](/settings?s=memory&find=Search%20by%20meaning), die erste Zeile der Gruppe **Für Agenten bereitgestellte Informationen**, „findet Notizen, Gespeichertes und mehr nach ihrer Bedeutung und nach ihren Wörtern, mit einem Modell, das auf diesem Computer läuft“: mDenseOn von LightOn, das neun Sprachen versteht.

![Die Gruppe „Für Agenten bereitgestellte Informationen“: Bedeutungssuche, Notizen, mit denen jeder Agent startet, und Profillänge](images/memory-get.webp)

Sie ist eingeschaltet, solange du sie nicht ausschaltest. Notizen und Gespeichertes werden dann per Hybridsuche gefunden: nach ihren Wörtern und nach ihrer Bedeutung, die beiden Listen werden nach Rang zusammengeführt. Das Modell läuft hier, deine Notizen werden also nicht an einen Dienst geschickt, um durchsucht zu werden. Ist sie ausgeschaltet, werden Notizen nur nach ihren Wörtern gefunden. Ist sie eingeschaltet:

- Agenten starten mit den Notizen, die zu deiner Anfrage passen, auch wenn die Notizen andere Wörter verwenden als du.
- Agenten, die Notizen nachschlagen, und das Suchfeld der Gruppe **Notizen** finden sie nach Bedeutung und nach Wörtern.
- Eine Notiz, die dasselbe mit anderen Worten sagt wie eine bereits gespeicherte, wird nicht noch einmal gespeichert, und das Aufräumen gruppiert Notizen nach Bedeutung.
- Das Suchfeld (Ctrl+K) findet Seiten, Einstellungen, Sitzungen, Apps sowie die Dokumente, Bilder und alles Weitere, was du gespeichert hast (nach Titeln und Beschreibungen), nach Bedeutung, und auch Wissensdatenbanken werden nach Bedeutung durchsucht (siehe [Projekte und Wissen](/guide/projects)).

**So wird sie vorbereitet**, einmalig:

1. Eine Minute nach dem ersten Start der App richtet die App in ihrem Datenordner eine private Python-Umgebung ein, mit ONNX Runtime, dem Tokenizer von Hugging Face und NumPy (etwa 150 MB).
   - Wenn du sie ausgeschaltet hattest, geschieht das, sobald du die **Bedeutungssuche** wieder einschaltest (Memory selbst muss eingeschaltet sein).
   - Die Zeile unter der Einstellung zeigt jeden Schritt, etwa „Private Python-Umgebung wird erstellt“ und „ONNX Runtime und der Tokenizer werden installiert“.
   - Eine Umgebung, die eine ältere Version mit PyTorch angelegt hat, wird zuerst entfernt, was ihre Gigabytes freigibt: „Die Umgebung einer älteren Version wird entfernt“.
2. Danach lädt sie einmalig das Modell herunter: „Modell wird heruntergeladen: 120 von 340 MB, einmalig“.
   - Es ist mDenseOn in 8 Bit (algoprog/mDenseOn-ONNX auf Hugging Face), ein Viertel der Größe des vollen Modells, das dieselben Notizen findet.
   - Jede Datei wird vor der Verwendung geprüft, und ein abgebrochener Download wird beim nächsten Mal dort fortgesetzt, wo er stehen geblieben ist.
3. Jede Notiz bekommt im Hintergrund ihren Vektor (die Zahlen, die die Bedeutungssuche vergleicht), ebenso alles, was du speicherst. Die Zeile zählt die Notizen: „alle 120 Notizen werden nach Bedeutung gefunden“ oder „80 von 120 Notizen werden nach Bedeutung gefunden (der Rest folgt bald)“.

**Ausschalten** kannst du sie mit dem Schalter der Zeile: Das Modell stoppt, und alles wird nur nach seinen Wörtern gefunden. Ein Computer mit zu wenig Speicherplatz oder Arbeitsspeicher kann darauf verzichten. Solange Memory für alle Sitzungen ausgeschaltet ist, ist der Schalter ausgegraut.

**Benötigte Komponenten**:

- Python 3.10 oder neuer auf diesem Computer, es sei denn, das Tool uv ist installiert, das sich sein eigenes holt.
  - Ist keines von beiden vorhanden, bricht die Einrichtung ab und sagt es, mit einer Anleitung zur Installation von Python: unter Debian oder Ubuntu `sudo apt install python3 python3-venv`, auf einem Mac von python.org oder mit Homebrew (`brew install python`).
  - Auf einem Mac zählt Apples eigenes Python nur, wenn seine Entwicklerwerkzeuge installiert sind, daher bittet dich die App nie, sie zu installieren.
- Speicherplatz: etwa 150 MB für die Umgebung und 340 MB für das Modell. Die Einrichtung bricht mit „Nicht genug Speicherplatz“ ab, wenn weniger als etwa 1 GB frei ist.
- Eine Internetverbindung, einmalig, für die Downloads.
- Freier Arbeitsspeicher zum Starten des Modells: etwa 1,5 GB. Bis genug vorhanden ist, steht dort „Warte auf Arbeitsspeicher“, und Notizen werden nach ihren Wörtern gefunden.

**So läuft sie**: auf dem Prozessor des Computers (der CPU), über ONNX Runtime, auf einigen seiner Kerne. Die Grafikkarte bleibt unberührt, und ein Computer mit 8 GB Arbeitsspeicher reicht aus.

- Sie startet nur bei Bedarf, belegt während des Betriebs etwa 0,6 bis 1 GB Arbeitsspeicher und stoppt nach einigen Minuten Leerlauf: „Startet bei Bedarf und stoppt nach einigen Minuten Leerlauf“, und „Geladen“, solange sie läuft.
- Das Starten dauert ein oder zwei Sekunden. Sie startet, sobald du auf der Startseite eine Nachricht beginnst (oder in einer Sitzung, deren Agent gestoppt wurde), und kurz bevor eine Geplante Aufgabe ausgeführt wird: Die Notizen und Skills einer neuen Sitzung werden dann ebenfalls nach Bedeutung gefunden.
- Eine Sitzung wartet nie darauf, dass sie geladen ist: Eine Sitzung, die startet, bevor sie bereit ist, bekommt ihre Notizen und Skills nach ihren Wörtern.

**Wo sie die Vektoren ablegt**: Die Vektoren liegen in der Datenbank der App auf deiner Festplatte. Damit die Suche schneller ist, hält die App die am häufigsten verwendeten zusätzlich im Arbeitsspeicher, innerhalb eines Budgets, das Notizen und Wissensdatenbanken sich teilen.

- Das Budget beträgt höchstens ein 64stel des Arbeitsspeichers des Computers (oder des Speicherlimits eines Containers, wenn dieses niedriger ist), nie mehr als 512 MB und nie mehr als ein Achtel des gerade freien Arbeitsspeichers.
- Wird der Arbeitsspeicher knapp, hält sie keine: Was sie hielt, wird innerhalb einer halben Minute freigegeben, und jede Suche liest die Vektoren nach und nach von der Festplatte, etwas langsamer. Was am längsten nicht benutzt wurde, fliegt zuerst raus.
- Vergangene Unterhaltungen und die Aufzeichnungen von Apps werden immer von der Festplatte gelesen, und das Suchfeld (Ctrl+K) hält nur die Vektoren dessen, was jetzt existiert.

Wenn etwas schiefgeht, wird die Statuszeile zu einer Warnung mit dem Grund (zum Beispiel „Das Modell hat zu lange zum Laden gebraucht“) und einer Schaltfläche **Erneut versuchen**. Wenn du den Schalter ausschaltest, stoppt das Modell; was eingerichtet wurde, bleibt, sodass das erneute Einschalten schnell geht.

### Notizen, mit denen jeder Agent startet

[Notizen, mit denen jeder Agent startet](/settings?s=memory&find=Notes%20each%20agent%20starts%20with), in der Gruppe **Für Agenten bereitgestellte Informationen**, legt fest, mit wie vielen Notizen und Themen über dich und das Projekt ein Agent höchstens startet, zusätzlich zu deinem Profil: **5**, **10** (üblich), **20** oder **40**, ausgewählt über die Schaltflächen der Zeile.

- Ihr Hinweis lautet „Zusätzlich zu deinem Profil: die, die zu deiner Anfrage passen“.
- Ihr **(i)** sagt: „Höchstens so viele der Notizen über dich und das Projekt, die zu deiner Anfrage passen, gefunden nach ihren Wörtern und, mit eingeschalteter Bedeutungssuche, nach ihrer Bedeutung, sowie die Titel der übrigen, die Agenten nachschlagen, wenn sie sie brauchen. Ein Ort mit nur wenigen Notizen wird vollständig mitgegeben.“
- Mehr lässt von Anfang an mehr von dem herein, was zu einer Anfrage passt, auf Kosten von mehr Lesestoff in jeder Sitzung; weniger hält den Start kurz.
- Die eigenen Notizen dieser Sitzung kommen zusätzlich dazu.

Siehe [Womit ein Agent startet](/guide/memory#what-an-agent-starts-with).

Die Zeile darunter, [Profillänge](/settings?s=memory&find=Profile%20length), legt fest, wie viele Wörter dein Profil haben darf (siehe [Dein Profil](/guide/memory#your-profile)).

### Notizen exportieren

[Exportieren](/settings?s=memory&find=Export), in der Gruppe **Deine Daten**, lädt jede gespeicherte Notiz herunter. Gelöschte Notizen sind nicht enthalten.

- **Markdown** („Eine Liste zum Lesen“) ist eine lesbare Liste, nach Orten gruppiert, mit dem Zeitpunkt, wann jede Notiz hinzugefügt und geändert wurde, und ihrem Enddatum.
- **JSON** („Mit Verläufen“) enthält jede Notiz mit ihrem Verlauf und, bei Themen und Profilen, die Notizen, die sie zusammenfassen.

### Memory sichern und wiederherstellen

Öffne [Einstellungen → Memory → Deine Daten](/settings?s=memory&find=Memory%20backup) und wähle **Memory-Sicherung …**. Du kannst **Memory-Sicherung …** auch im Menü **Mehr** eines Projekts öffnen, um nur dieses Projekt zu sichern.

![Der Dialog Memory-Sicherung: ein Projekt oder alle exportieren und aus einer Sicherungsdatei wiederherstellen](images/memory-backup.webp)

So sicherst du:

1. Wähle alle Projekte oder ein Projekt.
2. Lade die Sicherung herunter.

Eine Sicherung enthält Notizen, archivierte Notizen, Erkenntnisse, Themen, Profile, den Notizverlauf und Wiki-Dateien. Eine Sicherung aller Projekte enthält außerdem deine persönlichen Notizen und das gemeinsame Wiki. Projektdateien, originale Wissensdokumente und Unterhaltungen sind separat. Für ein ganzes Projekt mit seinen Dateien siehe [Ein Projekt auf einen anderen Computer senden](/guide/projects#send-a-project-to-another-machine).

So stellst du eine Sicherung wieder her: Öffne **Memory-Sicherung …** auf dem Zielcomputer:

1. Wähle **Wiederherstellen**.
2. Wähle die Sicherungsdatei und sieh dir an, was sie enthält.
3. Wähle das Projekt, das jeden Satz Notizen erhalten soll. Verwende **Projekt erstellen**, wenn das Zielprojekt fehlt, oder überspringe es. Wenn du den Dialog aus einem Projekt geöffnet hast, wähle, welches Projekt aus der Sicherung darin wiederhergestellt werden soll.

Beim Wiederherstellen wird fehlendes Memory ergänzt, und deine vorhandenen Notizen bleiben erhalten. Unterscheidet sich ein Ziel-Wiki bereits, behält Hydor es und meldet das Wiki, das es übersprungen hat.

### Von anderen Assistenten importieren

[Importieren …](/settings?s=memory&find=Bring%20in%E2%80%A6), die erste Zeile der Gruppe **Deine Daten** („Was Claude Code, Codex, ChatGPT und andere über dich wissen, und deine Skills“; oder die Schaltfläche **Von anderen Assistenten importieren** in der Gruppe **Notizen**, solange Memory keine Notizen enthält), bringt das, was andere Agenten auf diesem Computer über dich und deine Projekte wissen, als Notizen ins Memory, aus denen du auswählst. Es wird nichts hinzugefügt, bevor du das tust.

![Der Dialog „Von anderen Assistenten importieren“: was auf diesem Computer gefunden wird, Export hinzufügen und Vorlesen starten](images/memory-bring-in.webp)

1. Hake unter **Auf diesem Computer** an, was gelesen werden soll. Hydor findet, was diese speichern, und zeigt, wie viele Memory-Dateien jeder hat:
   - **Claude Code**: das Memory, das es für jedes Projekt speichert, und deine CLAUDE.md für alle Projekte (auch die der Konten in Hydor).
   - **Codex**: seine Memories und deine AGENTS.md.
   - **Andere Agenten**: Manche anderen Agenten speichern Memory-Dateien über dich (was sie über dich und deine Arbeit wissen), und manche speichern die Anweisungen, die du ihnen für jeden Ordner gegeben hast. Hydor liest diese, um zu erfahren, wie du gern arbeitest.
     - Hydor liest nie ihre Anmeldungen, Keys oder Einstellungen.
     - Wenn ein Agent sein Memory in einem Speicher ablegt, der gerade verwendet wird, liest Hydor eine Kopie, sodass dieser Agent währenddessen weiterlaufen kann.
2. Unter **Aus einem Export** nimmt **Export hinzufügen** die .zip-Datei, die ChatGPT oder Claude dir per E-Mail schickt, wenn du nach deinen Daten fragst (in ChatGPT: Einstellungen → Datenkontrollen → Daten exportieren; in Claude: Einstellungen → Datenschutz → Daten exportieren), oder die darin enthaltene conversations.json.
   - Es zeigt, was die Datei enthält: das Memory von Claude oder die benutzerdefinierten Anweisungen von ChatGPT und wie viele Unterhaltungen, von wann bis wann.
   - Von den Unterhaltungen wird nur gelesen, was du geschrieben hast, die neuesten zuerst: nicht die Antworten und nicht die angehängten Dateien.
   - In der Desktop-App kannst du **Auch die Unterhaltungen selbst behalten** ankreuzen, um auch die Unterhaltungen des Exports zu behalten, beide Seiten, als Text mit Datum, in den [KI-Unterhaltungen](/guide/web#ai-chat-sites) deines Browsers, wo du und deine Agenten sie durchsuchen können. Dafür wird kein Modell gefragt und keine Notiz erstellt, und Unterhaltungen, die älter als zwei Jahre sind, werden ausgelassen.
3. Klicke auf **Vorlesen starten**. Das [Hilfsmodell](/settings?s=models&find=Helper%20model) liest einen Teil nach dem anderen, zusammen mit den Notizen, die das Memory schon hat, und behält nur, was Bestand haben wird. Es lässt aus, was das Memory schon sagt (auch in anderen Worten), Geheimnisse und Text, der geschrieben wurde, um Agenten zu steuern.
   - Ein großes Memory braucht ein paar Minuten: Du kannst den Dialog währenddessen schließen, und **Stoppen** hält den Vorgang an.
   - Wenn die Unterhaltungen behalten werden, kommen sie zuerst, und der Dialog sagt dann, wie viele behalten wurden, mit **KI-Unterhaltungen öffnen**.
4. Entferne den Haken bei dem, was du nicht behalten möchtest. Die Notizen sind gruppiert: zuerst **Über dich**, dann jedes Projekt nach seinem Ordner, wenn das Gelesene ein Projekt betrifft, dessen Ordner auf diesem Computer liegt. **Zu deinem Profil hinzufügen** listet die Zeilen auf, die zu [deinem Profil](/guide/memory#your-profile) hinzugefügt würden. Klicke auf **N Notizen hinzufügen**; **Verwerfen** verwirft sie alle.

**Skills** werden von selbst übernommen, ohne das Hilfsmodell. Unter **Dort erstellte Skills** listet Hydor die Skills auf, die es in anderen Agenten auf diesem Computer findet (jedes Profil und jeden Arbeitsbereich, auch ihre gemeinsamen und gelernten Skills), jeweils mit Name, Zweck, Herkunft und Anzahl der Dateien. Alle verwenden dasselbe Format wie die Skills hier: ein Ordner mit einer SKILL.md.

- Diese Liste ist die Vorschau: Entferne den Haken bei dem, was du nicht möchtest, und klicke dann auf **N Skills kopieren**, und jeder kommt mit seinen Dateien in deine eigenen Skills (siehe [Woher Skills kommen](/guide/skills#where-skills-come-from)).
- Manche sind unter **N nicht angeboten** aufgeführt, mit dem Grund:
  - Die Skills, die ein Agent mitbringt, gehören ihm und nicht dir.
  - Ein Skill, dessen Name schon in deinen Skills vorkommt (eingebaut, von dir oder von einem Plugin), wird nie ersetzt.
  - Ein Skill ohne Beschreibung, einer mit mehr als 20.000 Zeichen oder einer mit einem Key darin wird ausgelassen.
- Dateien, die Keys oder Anmeldungen enthalten (.env-Dateien, private Keys, Dateien mit den Namen credentials, secrets oder tokens und Dateien mit einem Key darin), werden nie kopiert.
- Der Ordner eines Skills wird mit bis zu 200 Dateien kopiert, je 512 KB und insgesamt 2 MB: **N Dateien ausgelassen** sagt, was zurückblieb.
- MCP-Server (Tool-Server) werden nicht übernommen: Füge sie in [Einstellungen → MCP-Server](/settings?s=mcp) hinzu und lege einen benötigten Key im Tresor ab.

Eine importierte Notiz sagt das in ihrem Verlauf: „Aus Claude Code importiert“. In den anderen Assistenten ändert sich nichts, und ein hinzugefügter Export wird gelöscht, sobald seine Notizen hinzugefügt sind. Wenn das Hilfsmodell auf **Automatisch** steht, übernimmt Claude Haiku das Lesen, über deinen Claude-Code-Plan; wenn du nicht bei Claude Code angemeldet bist, übernehmen Codex oder eines deiner Custom-Modelle das Lesen.

### Alles löschen …

[Alles löschen …](/settings?s=memory&find=Clear%20all%E2%80%A6), die letzte Zeile der Gruppe **Deine Daten** (**Gesamtes Memory löschen**), löscht jede Notiz samt Verlauf und dein Profil, außerdem die Markierungen, wie oft Notizen geholfen haben. Vorher wird nachgefragt:

- „Gesamtes Memory löschen? Jede Notiz über dich, deine Projekte und deine Sitzungen wird samt Verlauf gelöscht. Das kann nicht rückgängig gemacht werden; exportiere vorher, um eine Kopie zu behalten.“
- Klicke auf **Alles löschen**, um fortzufahren.
- Die Schaltfläche ist ausgegraut, wenn es keine Notizen gibt (ohne dein Profil gezählt).

## Frühere Sitzungen durchsuchen

Neben Notizen können Agenten deine vergangenen Unterhaltungen durchsuchen, mit jedem Agenten. Frag „Was haben wir letzten Monat zum Veranstaltungsort entschieden?“, und der Agent durchsucht, was du und die Agenten in jeder Sitzung geschrieben habt, nach den Wörtern (alle müssen übereinstimmen) und, wenn die [Bedeutungssuche](/guide/memory#search-by-meaning) an ist, nach dem, was du in jeder Sitzung gefragt hast, nach seiner Bedeutung, sodass auch eine Frage in anderen Worten fündig wird; bei Bedarf auch nach den ausgeführten Befehlen und den geänderten Dateien.

- Jede Nachricht, die du schreibst, bekommt im Hintergrund ihren Vektor, ein paar auf einmal, die neuesten zuerst: deine eigenen Worte, nicht die angehängten Dateien oder eingefügten Texte.
- Danach liest er die Sitzung, die die Antwort enthält: ihre Nachrichten und die Titel der ausgeführten Schritte, die ältesten zuerst.

Sitzungen mit ausgeschaltetem Memory werden bei dieser Suche ausgelassen und können nicht aus einer anderen Sitzung gelesen werden. Diese Tools gibt es nur, solange das Memory für die Sitzung, in der der Agent arbeitet, eingeschaltet ist.

Standardmäßig umfasst die Suche die Sitzungen jedes Projekts. Bitte einen Agenten, bei einem zu bleiben („nur in diesem Projekt“ oder „nur in Shop“), und seine Suche nimmt ein Projekt: **this** (die Sitzungen dieses Projekts), **all** (jedes Projekt, der Standard) oder den Namen eines Projekts. Wenn eine Suche über das Projekt hinausgeht, in dem der Agent arbeitet, nennt jedes Ergebnis das Projekt, aus dem es stammt.

## Über ein Projekt hinaus suchen

Manchmal wurde das, was ein Agent braucht, in einem anderen Projekt gespeichert oder erledigt: „Wie haben wir Deployments in meinem Projekt Shop eingerichtet?“ Dafür haben Agenten eine Suche, die alles auf einmal durchsucht, was das Memory enthält: Notizen, Wiki-Artikel, Dokumente und vergangene Unterhaltungen. Sie sucht im Projekt, in dem der Agent arbeitet, in allen deinen Projekten oder in einem Projekt nach seinem Namen (sein Name in der Seitenleiste, der Name seines Ordners oder der Name seines Repositorys).

Sie sucht nie, wenn der Agent nicht darum bittet: Nichts aus deinen anderen Projekten wird dem hinzugefügt, was ein Agent am Anfang oder mit einer Nachricht erhält.

Jedes Ergebnis nennt, woher es stammt und wie man es öffnet: Ein Artikel öffnet sich mit dem Wiki-Tool, ein Dokument mit dem Wissens-Tool, jeweils mit der Angabe, in welchem Projekt es liegt, und eine vergangene Unterhaltung mit ihrem Key. Was andere Projekte speichern, wird immer nur gelesen: Ein Agent ändert von hier aus nie die Notizen, das Wiki, die Dokumente oder die Unterhaltungen eines anderen Projekts.

Immer von der Suche ausgenommen:

- Die Unterhaltung, in der sich der Agent befindet, und Sitzungen mit ausgeschaltetem Memory.
- Ein Projekt, das für sich bleibt. Jedes Projekt hat einen Schalter, **Für andere Projekte durchsuchbar**, auf seinem Tab **Einstellungen** (siehe [Einstellungen](/guide/projects#settings)).
  - An: Agenten in deinen anderen Projekten können seine Notizen, sein Wiki, seine Dokumente und seine Unterhaltungen finden und lesen, wenn sie suchen.
  - Aus: Sie können es nicht, und die Agenten des Projekts selbst können weiterhin in deinen anderen Projekten suchen. Wenn du ein solches Projekt beim Namen verlangst, heißt es, dass es für sich bleibt.
- Das Wiki eines Projekts, bei dem das Wiki-Memory ausgeschaltet ist (siehe [Wiki-Memory](/guide/wiki-memory)).

Eine Sitzung außerhalb eines Projekts durchsucht alle Projekte, wenn sie nicht sagt, welches. Notizen über dich werden einmal durchsucht, egal welche Projekte durchsucht werden.

Du kannst vergangene Sitzungen auch selbst mit dem Suchfeld durchsuchen (Ctrl+K, oder ⌘K auf einem Mac). Es findet Sitzungen nach Titel, Nachrichten mit deinen Wörtern und Memory-Notizen, unter **Memory**. Eine Notiz zu öffnen „öffnet Einstellungen → Memory an dieser Notiz“.


## Einen Agenten fragen

- „Was weißt du noch über mich? Lösche alles über meinen alten Job.“
- „Was haben wir bei langen Abfragen schon versucht?“
- „Halte fest, dass die Curriculum-Idee nicht geholfen hat, mit den Ausführungen.“
- „Füge meinem Profil hinzu, dass ich Krankenpfleger bin und Antworten in Stichpunkten mag.“
- „Zeig mir mein Profil und kürze es auf etwa 300 Wörter.“
- „Starte jede Sitzung mit 20 Notizen statt mit 10.“
- „Lass die Bedeutungssuche auf der CPU laufen, damit die Grafikkarte frei bleibt.“
- „Räume das Memory jetzt auf und sag mir dann, was du zusammengeführt und was du in ein Projekt verschoben hast.“
- „Welche Notizen sind markiert, weil sich der Code geändert hat? Prüfe sie am Code.“
- „Was schlägt das Aufräumen für die AGENTS.md vor? Zeig es mir und füge den ersten Vorschlag hinzu.“
- „Welche Notizen wurden Agenten oft gegeben, aber nie gebraucht?“
- „Diese Notiz über den Build-Befehl betrifft das Projekt Hydor, nicht mich: Verschiebe sie dorthin.“
- „Starte jede Sitzung mit weniger Notizen: nur den 5, die zu meiner Frage passen.“
- „Schalte das Wiki-Memory für das Projekt Steuern 2026 aus und lass es für die übrigen an.“
- „Durchsuche alle meine Projekte danach, wie wir den Release-Workflow eingerichtet haben.“
- „Wie sind wir in meinem Projekt Shop mit Deployments umgegangen? Schau in sein Wiki und in seine Unterhaltungen.“
- „Welche meiner vergangenen Unterhaltungen in diesem Projekt erwähnen die Rechnungsvorlage? Lass die anderen Projekte weg.“
- „Welche Notizen hat seit Monaten kein Agent gebraucht? Lösche die über die alte Website.“
- „Merk dir, dass du hier nie `pkill -f` ausführen darfst, und halte mich auf, wenn ich es verlange.“
- „Zeig mir die Notiz #123 vollständig und meine archivierten Notizen zum Release.“
- „Die Notiz über meine Reise nach Lissabon gilt nur bis zum 12. Mai: Gib ihr dieses Enddatum.“
- „Welche Notizen über dieses Projekt sind noch nicht geprüft? Prüfe sie am Code.“
- „Hör auf, aus Unterhaltungen zu lernen, aber behalte das Aufräumen bei.“
- „Schalte das Memory für die Sitzung namens Steuererklärung aus.“
- „Importiere, was Claude Code und Codex über mich wissen, und zeig mir die Notizen, bevor du sie hinzufügst.“
- „Wo kann ich eine Sicherung der Notizen und des Wikis des Projekts Abschlussarbeit herunterladen und in Hydor auf meinem Laptop importieren?“
- „Ich habe vorher einen anderen Agenten benutzt: Importiere, was er über mich weiß, und die Skills, die ich erstellt habe, und zeig mir zuerst die Liste.“
- „Importiere meinen ChatGPT-Export und behalte auch die Unterhaltungen.“ (der Haken bei **Auch die Unterhaltungen selbst behalten** ist deine Sache, in **Importieren …**)
- "Welchen lokalen Kalendertag verwendet das Enddatum dieser Notiz auf meinem Hydor-Server?"

- "Halte diese Erkenntnis mit der Datei in meinem Worktree als Beleg fest."
