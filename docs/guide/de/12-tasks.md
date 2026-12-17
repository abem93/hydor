# Geplante Aufgaben

Die Liste der Zeitpläne steht zuerst; der Wochen- oder Monatskalender folgt darunter.

Öffne **Geplante Aufgaben** unter der Suche in der linken Symbolleiste oder unter **Neue Unterhaltung** in der Seitenleiste der Unterhaltungen. Öffne auf dem Handy zuerst das Menü. Der Kurzbefehl behält das aktuelle Fenster bei und bleibt für die Aufgabenliste und ihren Kalender ausgewählt.

Eine geplante Aufgabe ist Arbeit eines Agents, die von selbst startet. Sie kann starten:

- zu einer Tageszeit, alle paar Minuten oder Stunden, oder einmalig;
- wenn ein anderer Dienst ihren Webhook aufruft;
- wenn sich etwas ändert, das du beobachtest;
- wenn eine neue E-Mail oder ein neuer Eintrag in einer verbundenen App eintrifft;
- eine festgelegte Zeit vor jedem Termin in deinem Kalender.

Nutze eine geplante Aufgabe für eine Morgenübersicht, eine Erinnerung, einen Preis oder eine Seite, die du im Auge behalten willst, einen Wochenbericht, jede neue Rechnung, die per E-Mail kommt, eine erste Antwort auf jeden neuen Lead, eine Übersicht vor jedem Kundengespräch, eine Prüfung jedes neuen Pull-Requests oder einen Blick auf jeden fehlgeschlagenen CI-Lauf. Das Ergebnis kommt zu dir, ohne dass du eine Sitzung starten musst.

![Einstellungen → Geplante Aufgaben: Arbeit, die von selbst startet](images/tasks.webp)

## Was eine geplante Aufgabe ist

Eine geplante Aufgabe ist ein Prompt mit einem Auslöser. Jedes Mal, wenn der Auslöser feuert, startet die App einen Lauf: eine neue Sitzung mit dem Agent, dem Modell und dem Ordner der Aufgabe, deren erste Nachricht der Prompt der Aufgabe ist (oder, wenn du das möchtest, geht der Prompt in eine Sitzung, die du schon hast).

Der Agent arbeitet wie in jeder Sitzung. Am Ende sagt er in einer Zeile, wie es lief, und der Verlauf der Aufgabe behält diese Zeile, die Kosten und einen Link zur Sitzung.

```mermaid
flowchart TD
  A[Auslöser feuert] --> B[Die App startet einen Lauf]
  B --> C[Neue Sitzung mit Agent, Modell und Ordner der Aufgabe]
  C --> D[Der Agent arbeitet am Prompt]
  D --> E[Der Agent sagt in einer Zeile, wie es lief]
  E --> F[Der Verlauf behält die Zeile, die Kosten und die Sitzung]
  E --> G{Wie lief es?}
  G -- Fertig mit etwas zu berichten --> H[Benachrichtigung mit der Zeile]
  G -- Nichts Neues --> I[Bleibt still]
  G -- Fehlgeschlagen oder blockiert --> J[Eine Meldung kommt immer]
```

Eine Aufgabe kann starten:

- **Zu einer Uhrzeit**: eine Tageszeit an den Wochentagen, die du auswählst, oder per Cron-Ausdruck.
- **Wiederholen**: alle paar Minuten (mindestens 5) oder Stunden.
- **Einmal**: an einem Datum zu einer Uhrzeit.
- **Beobachten**: wenn ein Beobachter eine Änderung sieht. Ein Beobachter schaut ohne Modell, seine Prüfungen kosten also keine Tokens; der Agent wacht nur auf, wenn sich etwas geändert hat. Er kann auf Folgendes schauen:
  - einen Feed, eine Webseite, einen Wert in JSON, einen Ordner oder die Ausgabe eines Befehls;
  - eine neue E-Mail in einem deiner Mail-Konten;
  - etwas Neues in einer verbundenen App (ein Deal, eine Datei, ein Ticket, eine Zahlung);
  - eine festgelegte Zeit vor jedem Termin in einem verbundenen Kalender.
- **Webhook**: wenn ein anderer Dienst (GitHub, Gitea, ein Formular, ein eigenes Skript) die eigene Adresse der Aufgabe aufruft.

Eine Aufgabe kann auch statt eines Prompts eine deiner Apps ausführen: Jedes Mal, wenn ihr Auslöser feuert, läuft die App mit den Antworten, die du festgelegt hast, und der Verlauf der Aufgabe verlinkt auf diesen Lauf (siehe [Eine App von selbst ausführen](/guide/apps#run-an-app-by-itself)).

Die Zeiten richten sich nach deiner Zeitzone, die die App von deinem Browser übernimmt. Ein Lauf, der zu seiner Zeit nicht starten konnte, weil der Computer aus war oder im Ruhezustand oder die App nicht lief, wird bei der nächsten Gelegenheit ausgeführt.

Deine Aufgaben findest du unter [Einstellungen → Geplante Aufgaben](/settings?s=tasks) (**Einstellungen → Agenten → Geplante Aufgaben**). Das Suchfeld (Ctrl+K, ⌘K auf dem Mac) findet eine Aufgabe auch über ihren Namen und öffnet sie dort. Es gibt fünf Wege, eine zu erstellen:

- **Neue Aufgabe** in den Einstellungen, wo du jeden Teil selbst festlegst.
- **Mit einem Beispiel beginnen**: ein kurzes Formular für eine übliche Aufgabe.
- Einen Agent in einer beliebigen Unterhaltung bitten („Erinnere mich am Freitag um 9“): Er zeigt eine Karte, die du bestätigst.
- **In Automatisierung umwandeln** im Menü einer Sitzung: Es entwirft eine Aufgabe aus einer Sitzung, die gut funktioniert hat.
- **Zeitplan hinzufügen** unter den **Ausführungen** einer App: eine Aufgabe, die diese App ausführt.

Eine Sitzung von selbst fortzusetzen, sobald das Nutzungslimit eines Tarifs zurückgesetzt wird, ist ein eigener Schalter: [Einstellungen → Allgemein → Nach Nutzungslimits fortsetzen](/settings?s=general&find=Resume%20after%20usage%20limits) (siehe [Nutzung, Limits und Kosten](/guide/usage)).

## Deine geplanten Aufgaben ansehen

Unter [Einstellungen → Geplante Aufgaben](/settings?s=tasks) gibt es eine Gruppe **Deine Aufgaben**, deren Zeile deine Zeitzone nennt (ihr (i) ergänzt, dass ein Lauf, der nicht starten konnte, weil der Computer aus war, bei der nächsten Gelegenheit ausgeführt wird) und die deine Aufgaben auflistet, die älteste zuerst. Die Liste aktualisiert sich von selbst, wenn Läufe starten und enden. **Wochenansicht** neben **Neue Aufgabe** zeigt sie alle in einem Kalender (siehe [Die Woche ansehen: was lief und was als Nächstes läuft](#see-the-week-what-ran-and-what-runs-next)). Jede Zeile zeigt:

![Deine Aufgaben unter Einstellungen → Geplante Aufgaben: jede mit ihrem Auslöser, ihren letzten Läufen und dem geöffneten Menü (⋯) bei einer](images/tasks-row.webp)

- Ein Symbol für den Auslöser (ein Kalender, ein Auge für einen Beobachter, ein Webhook-Zeichen), den Namen der Aufgabe und das Symbol ihres Agents.
- Wann und wo sie läuft, etwa „Werktags um 09:00 · neue Sitzung in reports · nächster Lauf in 14 Std. 20 Min.“ oder „schreibt in eine Sitzung“.
- Bei einem Beobachter seinen letzten Blick: „Vor 5 Min. geschaut: 12 Einträge, 2 neu“ (in Bernstein, wenn der Blick fehlschlug).
- Wenn die Aufgabe sich selbst pausiert hat, den Grund, mit „Aktiviere sie, um es erneut zu versuchen.“
- Punkte für ihre letzten Läufe (bis zu sechs, der älteste zuerst: grün für fertig, bernsteinfarben für teilweise erledigt oder blockiert, rot für fehlgeschlagen oder Fehler, grau für nichts Neues) mit **Verlauf** daneben; **Letzter Lauf vor 3 Std.** (in Rot, mit dem Grund, wenn der letzte Lauf nicht starten konnte); und **Öffnen**, das die Sitzung des letzten Laufs öffnet.
- Bei einer Webhook-Aufgabe ihre Adresse mit einem Kopieren-Button und, bei einer aus einem Beispiel erstellten, wo du sie in dem Dienst einfügst, der sie aufruft.
- Bei einer Nachricht, die du in einer Sitzung zum späteren Senden eingestellt hast, die Markierung **Nachricht**, ihr Text, der Zeitpunkt des Sendens und die Sitzung, in die sie geht ([Später gesendete Nachrichten](#messages-sent-later)).

Rechts in jeder Zeile stehen ein Schalter, der die Aufgabe pausiert oder aktiviert, und das Menü der Aufgabe (⋯): **Jetzt ausführen**, **Ohne Versand testen**, **Bearbeiten**, **Verlauf**, **Duplizieren**, **Auf einen anderen Computer verschieben …** (nur wenn du einen anderen Computer hast, auf den du sie verschieben kannst, und nicht bei einer Aufgabe, die in eine Sitzung schreibt), **Neue Adresse** (nur bei Webhook-Aufgaben) und **Löschen**.

Eine Board-Karte, die sich selbst aktuell hält, ist ebenfalls aufgelistet, und zwar als die des Boards: „Shop · Umsatz pro Tag: Aktualisierung“. Ihre Zeile hat ihren Schalter, **Jetzt aktualisieren** und **Board öffnen**, das die Einstellungen der Karte auf dem Board öffnet: Ihre Frage, ihr Zeitplan und ihre Leistungsstufe werden dort geändert, und **Aktualisierung beenden** dort (oder die Karte zu entfernen oder das Board zu löschen) nimmt sie aus dieser Liste ([Karten aktuell halten](/guide/library#keep-cards-up-to-date)).

Solange es noch keine Aufgaben gibt, steht in der Liste: „Noch keine geplanten Aufgaben: Beginne mit einem Beispiel unten oder bitte einen Agent, eine einzurichten“.

## Die Woche ansehen: was lief und was als Nächstes läuft

Alles, was automatisch läuft, ist an einem Ort: [Agenten → Zeitpläne](/agents/schedules), dem Ort **Zeitpläne** in der Spalte der Agenten-Seite (auf dem Handy ein Tab oben). **Wochenansicht** unter Einstellungen → Geplante Aufgaben öffnet ihn ebenfalls, und das Suchfeld auch.

![Zeitpläne: eine Woche, in der jeder Lauf ein Block zu seiner Uhrzeit ist, gefärbt danach, wie er lief, und die kommenden Läufe blass gezeichnet](images/tasks-week.webp)

Dort kommen deine geplanten Aufgaben, die Zeitpläne deiner Agenten, die Zeitpläne deiner Apps (auch **Automatisch aktualisieren**), die Board-Karten, die sich selbst aktuell halten, Beobachter und Webhooks zusammen. So siehst du, was morgen läuft, warum mehrere um 08:00 gestartet sind und wie die letzte Woche lief.

- **Die Woche**: sieben Tage nebeneinander, Montag bis Sonntag, die Stunden an der Seite und heute markiert, mit einer Linie bei der aktuellen Uhrzeit.
  - Jeder Lauf, der stattgefunden hat, ist ein Block zu seiner Uhrzeit, gefärbt danach, wie er lief: grün für **Fertig**, grau für **Nichts Neues**, bernsteinfarben für **Braucht dich** (teilweise erledigt oder blockiert), rot für **Fehlgeschlagen** (oder einen Fehler).
  - Kommende Läufe sind blass gezeichnet, mit gestricheltem Rand und ihrem Namen.
  - Wenn mehr als drei gleichzeitig starten, werden zwei angezeigt, und ein Block **+2** (oder mehr) listet die übrigen auf.
- **Die Spalte jedes Tages** nennt, was seine Läufe gekostet haben und wie viele fehlgeschlagen sind.
- **Alle paar Minuten, Beobachter und Webhooks**: Was öfter als achtmal am Tag läuft, Beobachter und Webhooks, wird als ein Band pro Aufgabe über den Stunden gezeigt statt als Block für jeden Lauf.
  - Jeder Tag hat einen Balken dafür, wie seine Läufe liefen, wie viele liefen, und **+48** (zum Beispiel) für die, die noch kommen.
  - Klicke auf die Zeile, um sie einzuklappen.
- **Klicke auf einen Block** für seine Karte:
  - wie es lief, wann, wie lange es dauerte und was es kostete, was es gestartet hat (wenn es nicht der Zeitplan war), die einzeilige Zusammenfassung des Agents;
  - **Sitzung öffnen** (oder **Lauf öffnen** bei einer App), **Bearbeiten**, **Pausieren** (oder **Aktivieren**) und **Löschen**.
  - Ein kommender Lauf nennt, wann er läuft, mit denselben drei Buttons (**Bearbeiten**, **Pausieren** oder **Aktivieren**, **Löschen**).
  - Der Tag eines Bands zählt seine Läufe danach, wie sie liefen, mit **Letzten Durchlauf öffnen**, wenn es eine Sitzung gibt, und denselben drei.
  - Die Aktualisierung einer Board-Karte hat kein **Löschen**: Stoppe sie auf ihrem Board.
- **Rechtsklick auf einen Eintrag** (einen Block, einen kommenden Lauf oder den Tag eines Bands) oder auf eine Zeile der Liste öffnet ein Menü: **Bearbeiten**, **Pausieren** (oder **Aktivieren**), **Auf einen anderen Computer verschieben …** (siehe [Eine Aufgabe auf einen anderen Computer verschieben](#move-a-task-to-another-machine)) und **Löschen …**, das zuerst „*Name* löschen?“ fragt.
  - **Auf einen anderen Computer verschieben …** erscheint nur, wenn du einen anderen Computer hast, auf den du sie verschieben kannst, und nicht bei einem Zeitplan, der in eine Sitzung schreibt.
  - Bei der Aktualisierung einer Board-Karte steht im Menü stattdessen **Auf ihrem Board stoppen**, und es führt dich dorthin; sie hat kein **Auf einen anderen Computer verschieben …**.
  - Mit der Tastatur öffnet die Menütaste oder Shift+F10 auf einem fokussierten Eintrag das Menü, und Esc schließt es.
  - Wo es keinen Rechtsklick gibt (Handy oder Tablet), tippe auf den Eintrag: Seine Karte hat dieselben Buttons.
- **‹** und **›** gehen zur Woche davor oder danach, und **Heute** kehrt zurück.
- **Woche** und **Monat** oben rechts wechseln zu einem Monat: jeder Tag mit einem Balken dafür, wie seine Läufe liefen, wie viele liefen und fehlschlugen, wie viele noch kommen (und **+48 Wiederholungen** für das, was alle paar Minuten läuft), und seinen Kosten. Klicke auf einen Tag, um seine Woche zu öffnen.
- Die Zeile über dem Kalender addiert, was gezeigt wird: wie viele liefen, wie viele fehlschlugen, was sie kosteten und wie viele noch kommen, dann was die Farben bedeuten, und deine Zeitzone.
- **Die Chips** oben (**Alle**, **Aufgaben**, **Agenten**, **Apps**, **Boards**, **Beobachter**, **Webhooks**, **Pausiert**, jeweils mit der Anzahl) zeigen nur diese: im Kalender, in seinen Summen und in der Liste.

Unter dem Kalender listet **Alles, was automatisch läuft** jeden Eintrag auf: zuerst, was als Nächstes läuft, dann Beobachter und Webhooks, dann was pausiert ist. Eine Zeile zeigt:

- ihren Namen und wem sie gehört (**Agent ·** und der Agent, **App ·** und die App, **Board ·** und das Board oder **Aufgabe**);
- wann sie läuft und wann das nächste Mal, und warum sie sich selbst pausiert hat;
- Punkte für ihre letzten Läufe mit **Letzter Lauf vor 3 Std.:** und wie er lief, die Zusammenfassung des Agents und **Öffnen**.

Rechts in einer Zeile:

- Der Schalter pausiert sie oder aktiviert sie.
- Der Papierkorb löscht sie nach einer Rückfrage (nicht bei der Aktualisierung einer Board-Karte).
- Der Stift öffnet sie dort, wo du sie änderst:
  - der Zeitplan eines Agents auf der Seite des Agents;
  - der einer App unter den **Ausführungen** der App (oder den **Einstellungen** ihrer Seite bei **Automatisch aktualisieren**);
  - die Aktualisierungen einer Board-Karte auf ihrem Board (ihr **Aktuell halten…**: [Karten aktuell halten](/guide/library#keep-cards-up-to-date));
  - jede andere Aufgabe hier unter Einstellungen → Geplante Aufgaben, mit geöffnetem Formular.

Die Zeiten richten sich nach deiner Zeitzone. Auf dem Handy zeigt Zeitpläne einen Tag auf einmal: **‹** und **›** oder ein Wischen zur Seite gehen zum Tag davor oder danach.

## Neue Aufgabe erstellen

1. Öffne [Einstellungen → Geplante Aufgaben](/settings?s=tasks) und wähle [**Neue Aufgabe**](/settings?s=tasks&find=New%20task), die Schaltfläche neben dem Titel der Seite. Das Formular **Neue geplante Aufgabe** öffnet sich.
2. Gib einen Namen ein, wähle den Agenten und den Ordner und schreibe den Prompt.
3. Wähle unter **Wann**, wann die Aufgabe ausgeführt wird.
4. Wähle unter **Jeder Lauf**, wohin jeder Lauf geht und welche Limits gelten.
5. Wenn du magst, wähle **Testlauf**, um die Aufgabe einmal ohne Speichern auszuprobieren (siehe [Eine Aufgabe mit einem Testlauf ausprobieren](/guide/tasks#try-a-task-with-a-test-run)).
6. Wähle **Aufgabe erstellen**.

![Das Formular „Neue geplante Aufgabe“: Name, Agent und Ordner, die Auswahlfelder, der Prompt, Wann und Jeder Lauf](images/tasks-form.webp)

**Aufgabe erstellen** und **Testlauf** sind erst verfügbar, wenn die Aufgabe einen Namen und einen Prompt hat. Eine neue Aufgabe läuft werktags um 09:00 Uhr, mit dem Agenten, den du zuletzt auf der Startseite gewählt hast, im Standardordner der App (meist dein Home-Ordner).

### Name, Agent und Ordner

- **Name** (das Feld mit dem Hinweis „Name, z. B. Morning CI summary“): So erscheint die Aufgabe in der Liste, in Benachrichtigungen und in den Titeln der Sitzungen ihrer Läufe („Morning brief · 3. Nov., 07:30“). Bis zu 120 Zeichen.
- Der Agent-Chip: Wer die Aufgabe ausführt. Claude Code, Codex, Custom oder ein anderer Agent, den du hinzugefügt hast (siehe [Agenten, Konten und Modelle](/guide/agents-models)). Wenn du einen anderen Agenten wählst, werden Modell und Aufwand zurückgesetzt und die üblichen Berechtigungen dieses Agenten gesetzt.
- Der Ordner-Chip: Der Ordner, in dem jeder Lauf arbeitet. Gib einen Pfad ein oder wähle einen aus und wähle dann **Diesen Ordner verwenden**. Der Ordner muss existieren.

### Modell, Aufwand, Berechtigungen und weitere Optionen

Die Zeile darunter enthält die Auswahlfelder der Startseite:

- **Modell** und **Aufwand**: das Modell und wie gründlich es nachdenkt. Wenn du nichts änderst, gelten die Standardwerte des Agenten.
  - **Automatisch** steht im Menü **Modell** an erster Stelle, wie auf der Startseite: Die Sitzungen der Aufgabe starten auf „Am besten“, und ihr Haupt-Agent kann selbst zu „Max“ wechseln, wenn sich ein Problem als zu schwer erweist (siehe [Leistungsstufen: ein Modell für jede Art von Arbeit](/guide/agents-models#tiers-a-model-for-each-kind-of-job)).
  - Es steht zur Auswahl, wenn [**Subagenten koordinieren**](/settings?s=models&find=Lead%20with%20subagents) eingeschaltet ist und das Programm Leistungsstufen hat (bei Custom, sobald seine Stufe „Am besten“ ein Modell nennt), und nicht bei einer vertraulichen Aufgabe.
  - Eine neue Aufgabe startet auf Automatisch, wo immer es angeboten wird; eine Aufgabe, die du früher gespeichert hast, behält ihr Modell, und du kannst es hier jederzeit ändern.
  - In einem Terminal bewirkt `hydor tasks new … --model auto` dasselbe (siehe [Hydor im Terminal](/guide/terminal)).
  - Ein Modell, das du mit Namen wählst, wird genau so verwendet.
- **Berechtigungen**: Was der Agent tun darf, ohne dich zu fragen. Eine neue Aufgabe startet bei Claude Code auf **Fragen**, bei Codex auf **Automatisch** und bei Custom auf **Automatisch** (Routineschritte laufen weiter, riskante fragen nach). Bei einem Lauf schaut vielleicht niemand zu: Ein Lauf, der deine Genehmigung braucht, wartet darauf, in seiner Sitzung und im [Posteingang](/guide/inbox).
- **Agent**, **Memory** (wenn Memory eingeschaltet ist), **Ausgabenlimit**, **Schwarm** und **Forschung**: Die neue Sitzung jedes Laufs startet damit, so wie eine Sitzung, die du von der Startseite aus startest (siehe [Sitzungen](/guide/sessions), [Agenten](/guide/agents) und [Memory](/guide/memory)).
  - Eine Aufgabe, die als einer deiner Agenten läuft, ist einer der Zeitpläne dieses Agenten: Sie erscheint auf der Seite des Agenten, ihre Läufe erhalten die Leistungsstufe des Agenten und zählen zu seinem Monatsbudget.
  - Ein Lauf, der auf der Stufe des Agenten fehlschlägt oder mit einem Fehler stoppt, läuft erneut eine Stufe höher, bis „Am besten“, es sei denn, **Bei fehlgeschlagener Prüfung auf eine höhere Stufe wechseln** ist beim Agenten ausgeschaltet.
  - Ein Agent, der mit einer Leistungsstufe denkt, läuft weiterhin auf seiner Stufe, egal was das Modell der Aufgabe sagt.
  - Wenn der Agent eine eigene Unterhaltung führt, sendet jeder Lauf seine Nachricht in diese Unterhaltung, statt eine neue Sitzung zu starten.

### Der Prompt

Was der Agent jedes Mal tun soll. Schreibe ihn als vollständige Anweisung: Ein Lauf beginnt von Neuem und kann die Unterhaltung nicht sehen, in der dir die Idee kam. Er darf bis zu 50.000 Zeichen lang sein.

Die erste Nachricht jedes Laufs enthält mehr als deinen Prompt: eine Zeile mit dem Namen der Aufgabe, wie oft sie läuft, warum dieser Lauf gestartet wurde und der aktuellen Uhrzeit; die Bitte, zu berichten, wie es gelaufen ist; und die Notizen der Aufgabe aus früheren Läufen. In der Sitzung des Laufs erscheint all das als eine Zeile, zum Beispiel „Geplante Aufgabe Morning brief · Werktags um 07:30“. Wähle sie aus, um den Prompt und unter „Von der App für diesen Lauf hinzugefügt“ den Rest zu lesen.

### Wann sie läuft

**Wann** bietet fünf Möglichkeiten: **Zu einer Uhrzeit**, **Wiederholen**, **Einmal**, **Beobachten** und **Webhook**. Bei den ersten drei listet eine Zeile darunter („Nächster: …“) die nächsten Läufe auf, bis zu drei, in deiner Zeitzone.

- **Zu einer Uhrzeit**: eine Tageszeit und die Wochentage (S M T W T F S). Wähle einen Tag aus, um ihn ein- oder auszuschalten; alle sieben bedeuten jeden Tag, und mindestens einer bleibt immer eingeschaltet.
- **Cron-Ausdruck…** (unter **Zu einer Uhrzeit**) wandelt Uhrzeit und Tage in einen Cron-Ausdruck um, eine Standardschreibweise für Zeitpläne, den du dann ändern kannst; **Stattdessen eine Tageszeit** geht zurück.
  - Er hat fünf Felder: Minute, Stunde, Tag des Monats, Monat und Wochentag (0 oder 7 ist Sonntag), in deiner Zeitzone.
  - `*/15 9-17 * * 1-5` läuft werktags alle 15 Minuten von 09:00 bis 17:45 Uhr.
  - Monats- und Tagesnamen (`jan`, `mon`) sowie die Kürzel `@hourly`, `@daily`, `@weekly`, `@monthly` und `@yearly` funktionieren ebenfalls.
  - Ein Ausdruck, der nicht funktioniert, wird beim Speichern mit Angabe des Grundes abgelehnt.
- **Wiederholen**: „Alle [Zahl] Minuten“ oder „Stunden“. Das kürzeste Intervall beträgt 5 Minuten; eine neue wiederholte Aufgabe läuft jede Stunde. Der erste Lauf kommt ein Intervall nach dem Speichern.
- **Einmal**: ein Datum und eine Uhrzeit (zu Beginn eine Stunde ab jetzt).
  - Nach einem Lauf, der gut verlaufen ist (**Fertig** oder **Nichts Neues**), wird die Aufgabe gelöscht, da nichts mehr zu tun ist.
  - Nach einem Lauf, der fehlgeschlagen ist oder dich braucht, schaltet sie sich selbst aus und bleibt in der Liste, damit du den Grund sehen und sie mit **Jetzt ausführen** erneut starten kannst.
- **Beobachten**: siehe [Auf eine Änderung achten](/guide/tasks#watch-for-a-change).
- **Webhook**: siehe [Läufe von einem anderen Dienst mit einem Webhook starten](/guide/tasks#start-runs-from-another-service-with-a-webhook).

In den Desktop-Apps geht der Computer ab einigen Minuten vor einem fälligen Lauf bis zu dessen Start nicht von selbst in den Ruhezustand, ebenso wenig, solange der Lauf arbeitet (siehe [Den Computer wach halten](/guide/app#keep-the-computer-awake)); die Prüfungen eines Beobachters halten ihn nicht wach. Das Zuklappen eines Laptops versetzt ihn trotzdem in den Ruhezustand, und ein Computer, der zu der Zeit schläft, führt die Aufgabe einmal aus, sobald er aufwacht. Für Läufe, die zu jeder Uhrzeit stattfinden müssen, nutze einen Computer, der eingeschaltet bleibt.

### Jeder Lauf

- **Startet eine neue Sitzung** (die Voreinstellung) oder **Sendet an:** eine deiner letzten Sitzungen mit demselben Agenten (die 40 neuesten, die nicht archiviert sind).
  - Wenn du in eine Sitzung sendest, bleiben alle Läufe in einer Unterhaltung, die ihr eigenes Modell und ihre eigenen Einstellungen verwendet.
  - Wenn der Agent dort beschäftigt ist, wartet die Nachricht des Laufs in seiner Warteschlange, bis der Durchgang endet, und die Kosten des Laufs zählen nur ihren eigenen Anteil.
- **Stoppt oberhalb von $**: ein Ausgabenlimit für jeden Lauf, zu API-Preisen. Die Sitzung des Laufs stoppt, sobald sie so viel ausgegeben hat (geprüft nach jedem Modellaufruf). Leer bedeutet kein Limit. Es ist dasselbe Limit wie der Chip **Ausgabenlimit** oben und gilt wie dieser für neue Sitzungen.
- **Höchstens [ ] Läufe pro Tag** (Webhook- und Beobachter-Aufgaben): Die Aufgabe startet zwischen zwei Mitternächten (deiner Zeitzone) nicht mehr Läufe als diese Zahl. Leer bedeutet kein Limit.
  - Ein Webhook-Aufruf darüber hinaus wird mit der Begründung beantwortet und startet nichts; ein Beobachter behält, was er gesehen hat, und startet den Lauf am nächsten Tag.
  - Du wirst einmal am Tag informiert, wenn ein Lauf zurückgehalten wird.
  - Von Hand gestartete Läufe und Testläufe zählen nicht mit.
- **Nach [3] Fehlschlägen in Folge pausieren**: Die Aufgabe pausiert sich selbst nach so vielen fehlgeschlagenen Läufen in Folge und teilt dir den Grund mit. 0 bedeutet, dass Fehlschläge sie nie pausieren; der Höchstwert ist 50.
- **Benachrichtigungen ihrer Sitzungen**: **Alle** oder **Nur wenn ich gebraucht werde** (siehe [Benachrichtigungen von einer Aufgabe](#notifications-from-a-task)).

Die Zeile darunter fasst es zusammen: „Ein Lauf sagt dir, wie es gelaufen ist; einer ohne etwas zu melden bleibt still, und Fehlschläge benachrichtigen immer.“

## Auf eine Änderung achten

Ein Watcher ist eine günstige Prüfung, die alle paar Minuten ohne Modell läuft und den Agenten nur dann startet, wenn sich etwas geändert hat. Wähle unter **Wann** die Option **Beobachten** und dann, was angeschaut werden soll:

![Der Teil „Wann“ einer neuen Aufgabe mit gewähltem „Beobachten“: eine Seite, der zu beobachtende Abschnitt und wie oft](images/tasks-watch.webp)

- **Feed**: die **Adresse** eines RSS- oder Atom-Feeds (die Liste neuer Beiträge, die viele Websites, Blogs und Code-Hosts anbieten). Jeder neue Eintrag startet den Agenten, mit Titel, Link, Datum und Zusammenfassung (bis zu 25 auf einmal).
- **Seite**: die **Adresse** einer Webseite, und **Welcher Abschnitt** zählt:
  - **Ganze Seite**: jede Änderung an ihrem lesbaren Text.
  - **Im Umfeld eines Textes**: nur die Zeilen mit diesem Text sowie die Zeile davor und danach (bei einem Preis zum Beispiel „Preis“).
  - **Selektor**: der Teil, den ein einfacher CSS-Selektor auswählt (die Namen, die eine Webseite ihren Teilen gibt): ein Tag, `#id`, `.class` oder `[attribute=value]`, kombiniert oder verschachtelt, zum Beispiel `main .price`.

  Der Lauf erhält die Zeilen, die neu hinzugekommen sind, und die Zeilen, die weggefallen sind. Der Watcher liest die Seite so, wie der Server sie erhält, ohne die Skripte der Seite auszuführen. Prüfe deshalb mit **Testen**, ob er sieht, was du siehst.
- **JSON**: die **Adresse** einer JSON-Antwort (das Datenformat, das die APIs vieler Dienste liefern), **Wert unter** einem Pfad wie `data.price` oder `data.items[0].price` und **Agenten starten, wenn der Wert** sich ändert, gleich ist, nicht gleich ist, größer ist, kleiner ist oder enthält: ein **Wert**.
  - Zahlen werden als Zahlen verglichen.
  - Eine Bedingung startet den Agenten, wenn sie zu gelten beginnt, nicht bei jeder Prüfung, solange sie gilt.
- **Ordner**: ein **Ordner** auf diesem Computer und, wenn du möchtest, **Nur Dateien mit diesem Muster** wie `*.pdf` (`*` steht für beliebigen Text, `?` für ein Zeichen). Neue Dateien starten den Agenten, mit ihren Namen, Größen und Datumsangaben. Versteckte Dateien und Unterordner bleiben außen vor.
- **Befehl**: ein **Befehl**, der bei jeder Prüfung mit deiner Shell im Ordner der Aufgabe läuft, höchstens eine Minute lang, und ob der Agent starten soll, **Wenn sich die Ausgabe ändert** oder **Bei geändertem Exit-Code** (die Zahl, mit der ein Befehl endet: 0 bedeutet meist, dass er funktioniert hat). Der Lauf erhält die Ausgabe und das, was sich darin geändert hat.
- **E-Mail**: neue E-Mails in einem Mail-Konto, das du verbunden hast (siehe [E-Mail verbinden](/guide/connections#connect-your-email)).
  - Wähle das **Konto** und den **Ordner** (der Posteingang, wenn du keinen anderen wählst) und, wenn du möchtest, nur E-Mails, bei denen **Absender enthält** oder **Betreff enthält** einen bestimmten Text trifft, oder **Nur noch ungelesene E-Mails**.
  - Jede neue E-Mail startet einen eigenen Lauf, bei einer Prüfung höchstens 10: wer sie gesendet hat und an wen, das Datum, der Betreff und der Text, als externe Daten, mit ihren Anhängen, die im Ordner der Aufgabe unter email-attachments gespeichert werden.
  - Wenn zwischen zwei Prüfungen mehr als 10 eintreffen, bekommen die neuesten 10 einen Lauf, und der erste Lauf nennt die älteren in einer Zeile. Eine E-Mail startet nie zwei Läufe, auch nicht nach einem Neustart der App.
- **Verbundene App**: etwas Neues in einer der Apps, die du verbunden hast (siehe [Verbundene Apps](/guide/connections)), etwa ein neuer Deal oder Kontakt in einem CRM, eine neue Datei in einem Cloud-Laufwerk, ein neues Ticket oder eine neue Zahlung.
  - Wähle das **Konto** und dann das **Werkzeug**, das bei jeder Prüfung aufgerufen wird: Angeboten werden nur seine Werkzeuge, die etwas ansehen (auflisten oder suchen), nie eines, das sendet, ändert, löscht oder bezahlt, und nur solche, die dafür aktiviert sind.
  - **Ausgangspunkt** bietet fertige Startpunkte, wo die App solche Dinge enthält (**Neue Dateien**, **Neue Kontakte**, **Neue Verkaufschancen**, **Neue Tickets**, **Neue Zahlungen** und weitere): Jeder wählt eines der eigenen Werkzeuge des Kontos und füllt dessen Felder aus.
  - Fülle die Felder des Werkzeugs nach Wunsch aus; in einem Feld steht `{{now}}` für die Zeit der jeweiligen Prüfung und `{{now+2d}}` für zwei Tage später (auch `{{today}}` und `{{tomorrow}}`).
  - **Ausprobieren** ruft das Werkzeug einmal auf und zeigt, was zurückkam: wo in der Antwort die Einträge liegen (**Einträge befinden sich in**), das Feld, das sie voneinander unterscheidet (**Eindeutige Kennung**, etwa eine ID oder eine Adresse), die ersten Einträge und die **Vollständige Tool-Antwort**.
    - Wähle dort eine andere Liste oder ein anderes Feld, wenn das gefundene nicht passt.
  - Jeder neue Eintrag startet dann einen eigenen Lauf, bei einer Prüfung höchstens 10, mit dem Eintrag als externe Daten; wenn mehr auf einmal kommen, nennt der erste Lauf die anderen in einer Zeile. Ein Eintrag startet nie zwei Läufe, auch nicht nach einem Neustart der App.
  - Bitte das Werkzeug, die neuesten zuerst und genug davon zu liefern, wo seine Felder das erlauben.
  - **Vor jedem Termin**: bei einem verbundenen Kalender ein Lauf zu einer festgelegten Zeit vor jedem seiner Termine, statt eines Laufs für jeden neuen Eintrag.
    - **Lauf starten** **15 Min.**, **30 Min.** oder **1 Stunde** vor jedem Termin oder **Am Abend zuvor** **Um** einer Uhrzeit deiner Wahl, und wenn du möchtest nur Termine, bei denen **Titel enthält** einen Text trifft, oder **Nur Termine mit weiteren Personen**.
    - Verwende das Werkzeug, das deine Termine auflistet, mit Feldern von `{{now}}` bis `{{now+2d}}` oder so, und wähle nach **Ausprobieren** unter **Startzeit in** das Feld mit dem Beginn jedes Termins.
    - Der Watcher liest die anstehenden Termine bei jeder Prüfung und noch einmal zum Zeitpunkt jedes Termins. Ein Termin, der verschoben wird, bekommt seinen Lauf vor der neuen Zeit; ein abgesagter bekommt keinen.

Danach:

- **Prüfen alle [Zahl] Minuten**: wie oft nachgesehen wird, von 1 Minute bis zu einer Woche. Ein neuer Watcher schaut alle 15 Minuten nach.
- **Adressen auf diesem Computer oder in seinem Netzwerk erlauben** (Feeds, Seiten und JSON): ausgeschaltet, solange du es nicht ankreuzt, sodass ein Watcher nur öffentliche Websites erreicht. Nur du kannst das hier im Formular erlauben; ein Watcher, den ein Agent vorschlägt, erreicht nie dein eigenes Netzwerk.
- **Testen**: zeigt, was der Watcher jetzt sieht, mit einer Zeile wie „12 Einträge (erster Blick)“ und einem Ausschnitt dessen, was er gelesen hat, oder was schiefgelaufen ist.

Wie sich ein Watcher verhält:

- Sein erster Blick nach dem Speichern nimmt nur den Stand auf; Änderungen danach starten den Agenten. Wenn du änderst, was eine Aufgabe beobachtet, beginnt sie von vorn.
- Was er gelesen hat, erreicht den Agenten als externe Daten gekennzeichnet: um damit zu arbeiten und nie, um es als Anweisung zu befolgen.
- Eine Änderung, die kommt, während der Lauf für die vorige noch läuft, wartet auf den nächsten Blick. Neue E-Mails, neue Einträge einer verbundenen App und Kalendertermine sind die Ausnahme: Jede startet einen eigenen Lauf.
- Wenn ein Blick fehlschlägt (die Website ist nicht erreichbar, der Text steht nicht mehr auf der Seite, eine verbundene App ist abgemeldet oder ihre Antwort hat sich geändert), sagt die Zeile das, und es startet kein Lauf auf Grundlage dessen, was nicht gelesen werden konnte.
  - Nach so vielen fehlgeschlagenen Blicken in Folge, wie **Pause after … failures in a row** erlaubt, wird die Aufgabe pausiert: „Pausiert, nachdem ihre Prüfung 3-mal hintereinander fehlgeschlagen ist: …“.
- **Jetzt ausführen** bei einer Watcher-Aufgabe führt den Agenten mit dem aus, was der Watcher jetzt sieht, statt mit einer Änderung.

## Läufe von einem anderen Dienst per Webhook starten

Ein Webhook ist eine Adresse, die ein anderer Dienst aufruft, wenn etwas passiert: GitHub, wenn ein Pull-Request geöffnet wird, ein Formular, wenn jemand es abschickt, ein Skript von dir. Wähle unter **Wann** die Option **Webhook** und speichere die Aufgabe, um ihre Adresse zu erhalten. Sie erscheint in der Zeile der Aufgabe, mit einer Schaltfläche zum Kopieren.

![Das Formular einer Webhook-Aufgabe: das Signaturgeheimnis, der Signatur-Header und der Filter, der nur geöffnete Pull-Requests durchlässt](images/tasks-webhook.webp)

Die Adresse funktioniert ohne Anmeldung in der App, denn der geheime Teil von ihr ist die Berechtigung: Halte sie privat und bevorzuge einen Berechtigungsmodus, der vor Änderungen nachfragt. Der Dienst muss diese App unter dieser Adresse erreichen können.

Teile des Aufrufs können in den Prompt übernommen werden:

- `{{body.path.to.field}}`: ein Wert aus dem, was der Dienst gesendet hat (JSON, ein Formular oder reiner Text), etwa `{{body.pull_request.html_url}}`.
- `{{headers.name}}`: einer der Header des Aufrufs. Header, die Zugangsdaten enthalten (Authorization, Cookies, Signaturen, Tokens), werden nie eingesetzt.
- `{{query.name}}`: ein Wert aus der Query der Adresse (der Teil nach dem `?`).
- `{{body}}` für den gesamten Body, `{{request}}` für Body, Header und Query zusammen.

Sie erreichen den Agenten als externe Daten gekennzeichnet. **Jetzt ausführen** bei einer Webhook-Aufgabe sendet ihren Prompt wie geschrieben, ohne einen Aufruf, der ihn ausfüllt.

Die Optionen unter der Adresse:

- **Signaturgeheimnis (optional)**: Gib eines ein oder wähle **Generieren** und gib dem Dienst dasselbe Geheimnis. Aufrufe müssen dann eine HMAC-SHA256-Signatur ihres Bodys tragen, die damit erstellt wurde (ein Code, den nur jemand erzeugen kann, der das Geheimnis kennt), wie GitHub, Gitea und andere sie senden; auch der Token-Header von GitLab funktioniert. Aufrufe ohne Signatur werden abgelehnt.
- **Signatur-Header**: erscheint, sobald es ein Geheimnis gibt. Lass ihn für die üblichen leer (X-Hub-Signature-256, X-Gitea-Signature, X-Signature-256 …) oder nenne den, den dein Dienst verwendet.
- **Filter (optional)**: **Nur ausführen, wenn** oder **Überspringen, wenn** ein Pfad in den Aufruf **ist** ein Wert: `body.action` ist `opened`, `headers.x-github-event` ist `push`, `query.kind` ist `daily`.
  - Ein Pfad ohne `body.`, `headers.` oder `query.` liest den Body.
  - Ein Aufruf, den der Filter ausschließt, wird beantwortet und startet nichts.
  - Manche Beispiele fügen dem Filter weitere Bedingungen hinzu (etwa ein Label); sie bleiben, wie sie sind, und das Formular weist darauf hin.

Was die Adresse mit Aufrufen macht:

- Eine erneut gesendete Zustellung mit demselben Idempotency-Key oder derselben Delivery-ID (GitHub, Gitea und GitLab geben jeder Zustellung eine) läuft einmal. Die IDs werden eine Woche lang gespeichert.
- Mit **Standard (ohne Themenschlüssel)** gilt: Ein Aufruf innerhalb von fünf Sekunden nach dem letzten Lauf der Aufgabe wird abgewiesen, sodass eine Folge von Aufrufen einen Lauf startet.
- Eine pausierte Aufgabe lehnt Aufrufe ab. Ein Aufruf kann bis zu 2 MB enthalten.
- Der Aufruf wird sofort beantwortet, mit einem Link zur Sitzung des Laufs. Hänge `?wait=60` an die Adresse, um in der Antwort bis zu 60 Sekunden auf die Antwort des Agenten zu warten (bis zu 300); ein Lauf, der dann noch läuft, wird mit einem Link darauf beantwortet.

### Webhook-Parallelität

Wähle, was passiert, wenn zu einem Thema mit laufender Verarbeitung ein Aufruf eintrifft. Gib unter **Themenschlüssel** ein Feld wie `{{body.pull_request.number}}` ein. Das Feld muss eine Zahl, nicht leeren Text oder einen Wahrheitswert liefern. Empfängt die Aufgabe Pull-Requests aus mehreren Repositorys, nimm das Repository in den Feldwert auf. Aufrufe ohne gültiges Thema werden übersprungen.

- **Der Reihe nach einreihen** startet wartende Aufrufe für das Thema in ihrer Ankunftsreihenfolge.
- **Nur den neuesten wartenden Aufruf behalten** ersetzt den wartenden Aufruf für das Thema. Der laufende Lauf geht weiter.
- **Bei laufender Verarbeitung überspringen** überspringt neue Aufrufe für ein Thema mit einem laufenden oder wartenden Aufruf.

Verschiedene Themen können gleichzeitig laufen. Verwende diese Einstellung für Aufgaben, die neue Unterhaltungen starten oder eine App ausführen. Manuell gestartete oder wiederholte Läufe haben keinen Themenschlüssel.

Eine Aufgabe hält bis zu 50 wartende Aufrufe mit jeweils höchstens 256 KiB ausgefüllter Eingabe. Die Warteschlange bleibt bei Neustarts und Pausen erhalten. Erreicht die Aufgabe das Tageslimit, können bereits angenommene Aufrufe nach Mitternacht starten. Änderungen an Zuordnung, Signatur, Filter, Prompt oder App-Antworten leeren die Warteschlange.

Öffne **Webhook-Zustellungen** im Formular der gespeicherten Aufgabe. Ein eingereihter oder ersetzender Aufruf gibt auch mit `?wait=60` sofort eine Quittung zurück. Sobald er gestartet ist, liefert dieselbe Zustellungs-ID den zugehörigen Lauf zurück. Ein unterbrochener Start wird als Fehler erfasst, danach kann die Warteschlange weiterlaufen.

## Einem Webhook eine neue Adresse geben

Wenn die Adresse bekannt geworden ist oder ein Dienst sie nicht mehr aufrufen soll: Menü der Aufgabe (⋯) → **Neue Adresse**, dann **Neue Adresse** bestätigen („Die aktuelle Adresse funktioniert nicht mehr. Aktualisiere die Dienste, die sie aufrufen.“). Wenn du eine Webhook-Aufgabe bearbeitest, bleibt ihre Adresse erhalten; ein Duplikat erhält eine eigene Adresse.

## Mit einem Beispiel beginnen

Unter der Liste enthält [**Mit einem Beispiel beginnen**](/settings?s=tasks&find=Start%20from%20an%20example) („Jeweils ein kurzes Formular; alles lässt sich später ändern“) fertige Aufgaben als Zeilen. Die ersten vier sind sichtbar, die übrigen verbergen sich hinter **Alle Beispiele anzeigen** (mit **Weniger Beispiele anzeigen** klappst du sie wieder zu). Hier sind sie in drei Gruppen: **Alltag**, **Beobachten** und **Entwicklung**.

![Mit einem Beispiel beginnen: fertige Aufgaben als Zeilen, die jeweils ein kurzes Formular öffnen](images/tasks-examples.webp)

So verwendest du eines:

1. Wähle es aus, um sein kurzes Formular zu öffnen.
2. Fülle es aus und wähle unter **Ausgeführt von** aus, wer es ausführt.
3. Wähle **Aufgabe erstellen**. **Weitere Optionen…** öffnet stattdessen das vollständige Aufgabenformular mit allem bereits Ausgefüllten.

Felder mit der Kennzeichnung (optional) können leer bleiben; die anderen sind erforderlich. Schalter (zum Beispiel **Pull-Requests erstellen**) legen fest, was der Agent tun darf: an oder aus, ganz wie du möchtest.

**Alltag**

- [**Morgenüberblick**](/settings?s=tasks&find=Morning%20brief): jeden Morgen das Wetter, Neuigkeiten zu dem, was du verfolgst, und dein Tag. Du gibst die Uhrzeit an (zu Beginn 07:30), die Tage, die Stadt für das Wetter und die Themen für die Neuigkeiten; wenn ein Kalender oder ein E-Mail-Konto verbunden ist, ergänzt der Agent die heutigen Termine und dringende E-Mails.
- [**Neuigkeiten zu einem Thema**](/settings?s=tasks&find=News%20on%20a%20topic): was es zu einem Thema wirklich Neues gibt, mit Quellen, zur gewählten Uhrzeit und an den gewählten Tagen (zu Beginn täglich um 09:00); ruhig, wenn es nichts gibt.
- [**Wochenbericht aus einem Ordner**](/settings?s=tasks&find=Weekly%20report%20from%20a%20folder): an einem Wochentag (zu Beginn freitags um 16:00) was sich in einem Ordner oder Repository in den letzten sieben Tagen geändert hat und was unfertig aussieht, mit drei Vorschlägen für die nächste Woche. Es ändert keine Dateien.
- [**E-Mail-Zusammenfassung**](/settings?s=tasks&find=Inbox%20digest): was seit dem letzten Lauf in deinem Postfach eingegangen ist, zuerst die Nachrichten, die dich brauchen. Der Agent liest nur und braucht ein verbundenes E-Mail-Konto (siehe [Verbundene Apps, Keys und Tools](/guide/connections)).
- [**Gewohnheits-Check-in**](/settings?s=tasks&find=Habit%20check-in): eine freundliche Frage zu einer Gewohnheit zur gewählten Uhrzeit (zu Beginn täglich um 20:00); deine Serie hält der Agent in den Notizen der Aufgabe fest.
- [**Erinnerung**](/settings?s=tasks&find=Reminder): ein Anstoß zu einer festen Uhrzeit an den gewählten Tagen (zu Beginn werktags um 09:00). Für eine einzelne Erinnerung siehe [Erinnerungen](/guide/tasks#reminders).

**Beobachten**

- [**Preisüberwachung**](/settings?s=tasks&find=Price%20watch): beobachtet alle 60 Minuten eine Produktseite (nur in der Nähe eines Textes wie „Preis“, wenn du einen angibst) und sagt dir Bescheid, wenn sich der Preis ändert oder den von dir genannten Zielpreis erreicht oder unterschreitet.
- [**Benachrichtigung bei Seitenänderung**](/settings?s=tasks&find=Page%20change%20alert): beobachtet alle 30 Minuten eine Seite oder den Bereich in der Nähe eines Textes und sagt, was sich geändert hat und ob es wichtig ist; unwichtige Änderungen bleiben still.
- [**Neue Releases**](/settings?s=tasks&find=New%20releases): beobachtet alle 6 Stunden die Releases eines GitHub-Repositorys (owner/name) und fasst zusammen, was neu ist und was Probleme machen könnte.
- [**Erreichbarkeit der Website prüfen**](/settings?s=tasks&find=Site%20up%20check): prüft alle 10 Minuten eine Adresse. Fällt die Website aus, findet der Agent heraus, warum (DNS, Zertifikat, HTTP-Status, Zeitüberschreitung); ist sie wieder erreichbar, sagt er das in einer Zeile.
- [**Speicherplatzwarnung**](/settings?s=tasks&find=Disk%20space%20alert): prüft alle 30 Minuten einen Datenträger (zu Beginn `/`). Wenn er über eine Marke (90 %) hinaus voll wird, findet der Agent heraus, was den Platz belegt, und schlägt vor, was aufgeräumt werden kann; gelöscht wird nichts.
- [**Neue Dateien in einem Ordner**](/settings?s=tasks&find=New%20files%20in%20a%20folder): beobachtet alle 15 Minuten einen Ordner (nur Dateien wie `*.pdf`, wenn du das angibst) und tut mit jeder neuen Datei, was du unter **Dann** schreibst, oder sagt dir in einer Zeile, was sie ist.

**Entwicklung** (mehr unter [Entwicklung](/guide/engineering))

- [**Neue Pull-Requests prüfen**](/settings?s=tasks&find=Review%20new%20pull%20requests): eine Webhook-Aufgabe in einem Repository-Ordner, die GitHub oder Gitea bei jedem neuen Pull-Request aufruft (sie läuft nur, wenn der Aufruf `opened` meldet). Der Agent prüft die Änderung und schlägt Korrekturen vor, ohne zu pushen oder zu mergen.
  - Sobald sie gespeichert ist, kopiere ihre Adresse in die Webhook-Einstellungen des Repositorys, wie es in ihrer Zeile steht (unter den einzelnen Ereignissen nur **Pull-Requests**).
- [**CI-Diagnose**](/settings?s=tasks&find=CI%20doctor): ein fehlgeschlagener Lauf auf GitHub Actions, GitLab CI, Buildkite oder CircleCI weckt einen Agenten, der die Logs liest, unzuverlässige von echten Fehlern unterscheidet, den Lauf wiederholt oder einen Entwurfs-Pull-Request mit einer Korrektur öffnet (so, wie du es erlaubst) und alles zusammenfasst. Siehe [CI-Diagnose](/guide/engineering#ci-doctor).
- [**Issues einordnen**](/settings?s=tasks&find=Issue%20triage): jedes neue Issue wird mit Labels versehen, auf Duplikate geprüft, mit einer freundlichen Bitte um Fehlendes beantwortet und, wenn die Korrektur klein ist, als Entwurfs-Pull-Request versucht. Siehe [Issues einordnen](/guide/engineering#issue-triage).
- [**Neue Issues beheben**](/settings?s=tasks&find=Fix%20new%20issues): ein neues oder neu mit einem Label versehenes Issue auf GitHub, Gitea oder GitLab (per Webhook oder über einen Beobachter auf GitHub und GitLab) weckt einen Agenten, der es zuerst nachstellt, in einem Worktree behebt, die Prüfungen des Projekts ausführt und einen Entwurfs-Pull-Request öffnet, der das Issue verlinkt, mit einem Kommentar dazu.
  - Er mergt nie, fragt in deinem Posteingang nach, wenn ein Issue unklar ist, und hat ein Limit an Issues pro Tag sowie ein Ausgabenlimit für jedes. Siehe [Neue Issues beheben](/guide/engineering#fix-new-issues).
- [**Abhängigkeiten pflegen**](/settings?s=tasks&find=Dependency%20gardener): einmal pro Woche (zu Beginn montags um 09:00) Upgrades in Worktrees mit ausgeführten Tests, Sicherheitskorrekturen zuerst, ein Pull-Request pro Risikostufe oder ein Bericht. Siehe [Abhängigkeiten pflegen](/guide/engineering#dependency-gardener).
- [**Erste Hilfe bei Störungen**](/settings?s=tasks&find=Incident%20first%20responder): ein Alarm von Sentry, Grafana, Datadog, Better Stack oder einem anderen Dienst weckt einen Agenten, der dir sofort Bescheid sagt, die wahrscheinliche Ursache findet und vor jedem Rollback nachfragt. Siehe [Erste Hilfe bei Störungen](/guide/engineering#incident-first-responder).

Das Formular eines Webhook-Beispiels sagt unter seinen Feldern, wohin seine Adresse kommt; sobald die Aufgabe erstellt ist, steht dasselbe in ihrer Zeile unter der Adresse.

## Eine Aufgabe mit einem Testlauf ausprobieren

**Testlauf** in der Fußzeile des Formulars führt die Aufgabe jetzt einmal aus, so wie das Formular sie hat, ohne sie zu speichern. Er läuft wie ein echter Lauf in einer eigenen Sitzung mit dem Titel „Test: <Name> · <Zeit>“, und ein Streifen im Formular zeigt **Testlauf** mit dem Ergebnis, sobald er endet, sowie **Sitzung öffnen**.

Ein Testlauf zählt nie zu den Fehlschlägen, die eine Aufgabe pausieren. Beim Testen einer Aufgabe, die du gerade bearbeitest, werden ihre Notizen gelesen, und er erscheint in ihrem Verlauf als **Testlauf**; eine neue Aufgabe hat noch keine Notizen.

Um eine Aufgabe auszuprobieren, die sendet, veröffentlicht oder löscht, ohne dass etwas hinausgeht, öffne das Menü neben **Testlauf** (**Weitere Möglichkeiten zum Testen**) und wähle **Ohne Versand testen**, oder wähle **Ohne Versand testen** im Menü (⋯) einer gespeicherten Aufgabe.

Er läuft auf dieselbe Weise, aber jeder Aufruf eines Tools eines verbundenen Kontos, das nach außen wirkt (sendet, veröffentlicht, postet, antwortet, einlädt, teilt, löscht oder bezahlt), und jeder Aufruf eines Tools mit „Vorher fragen“ wird als „wäre gesendet worden“ festgehalten und nie ausgeführt. Der Agent wird darüber informiert und macht weiter, als wäre es hinausgegangen.

Sein Streifen, sein Lauf im **Verlauf** und seine Sitzung führen auf, was er **Wäre gesendet worden**, und im Postausgang wartet danach nichts. Lesen funktioniert wie gewohnt. Siehe [Verbundene Apps, Keys und Tools](/guide/connections#ask-first-calls-that-wait-for-your-ok).

## Eine Aufgabe jetzt ausführen

Das Menü (⋯) der Aufgabe → **Jetzt ausführen** startet sofort einen Lauf, egal ob die Aufgabe eingeschaltet oder pausiert ist, und öffnet ihre Sitzung.

## Sehen, wie die Läufe verlaufen sind

Das Menü (⋯) der Aufgabe → **Verlauf**, oder **Verlauf** neben den Punkten, öffnet die Läufe der Aufgabe, die neuesten zuerst (die letzten 50 werden angezeigt; die App behält 100 pro Aufgabe). Jeder Lauf zeigt:

- Wie er verlaufen ist: **Läuft**, **Fertig**, **Teilweise erledigt**, **Blockiert** (der Agent braucht dich: Zugriff oder eine Entscheidung), **Fehlgeschlagen**, **Nichts Neues** oder **Fehler** (er konnte nicht starten, oder sein Durchgang endete mit einem Fehler).
- Wann er begonnen hat, was ihn ausgelöst hat (**Nach Zeitplan**, **Webhook**, **Beobachter**, **Jetzt ausführen**, **Wiederholen**, **Testlauf** oder **Ohne Versand testen**), wie lange er gedauert hat und was er gekostet hat.
- Bei einem Test ohne Versand, was er **Wäre gesendet worden**: jeder Aufruf, mit dem Konto, dem Tool und dem Empfänger, an den er gegangen wäre.
- Die einzeilige Zusammenfassung des Agenten. Wähle eine lange aus, um die gesamte letzte Antwort des Agenten zu lesen.
- **Sitzung öffnen** und **Mit derselben Eingabe erneut ausführen**, was die Aufgabe noch einmal mit dem ausführt, was dieser Lauf bekommen hat: derselbe Webhook-Aufruf oder dieselbe Änderung, die ein Beobachter gesehen hat.

![Der Verlauf einer Aufgabe: jeder Lauf mit Ergebnis, Zeitpunkt, Kosten und der Zeile des Agenten, darunter die Notizen](images/tasks-history.webp)

Das Ergebnis ist das, was der Agent am Ende gemeldet hat. Hat er nichts gemeldet, entscheidet die App: **Fehler**, wenn der Durchgang mit einem solchen endete, **Nichts Neues**, wenn die Antwort mit [SILENT] beginnt oder nur sagt, dass es nichts zu berichten gibt, und sonst **Fertig**. In der Sitzung des Laufs erscheint der Bericht des Agenten als Schritt: „Reported done: …“.

## Notizen, die eine Aufgabe zwischen den Läufen behält

Unter dem Verlauf liegt der Notizblock der Aufgabe, **Notizen für weitere Läufe**: was der nächste Lauf wissen sollte, etwa was schon gemeldet wurde, eine laufende Summe oder wo er aufgehört hat. Jeder Lauf liest ihn zu Beginn, und der Agent ergänzt oder überschreibt ihn. Wähle **Bearbeiten**, um ihn selbst zu ändern, dann **Speichern** (oder **Abbrechen**). Er fasst bis zu 8.000 Zeichen; darüber hinaus fallen die ältesten Zeilen weg.

Ein Lauf bekommt außerdem den [Plan](/guide/sessions#the-plan) des letzten Laufs (seine Schritte und Notizen, aus der Sitzung des letzten Laufs, der einen erstellt hat), damit er dort weitermacht, wo jener aufgehört hat; der Agent schreibt seinen eigenen mit `plan_set` oder seiner To-do-Liste, und er wird seinerseits weitergegeben.

## Benachrichtigungen einer Aufgabe

Ein Lauf sagt dir mit der üblichen Benachrichtigung seiner Sitzung, wie er verlaufen ist, mit dem Namen der Sitzung als Titel und der einzeiligen Zusammenfassung des Agenten. Sie folgt deinen Benachrichtigungseinstellungen (siehe [Posteingang und Benachrichtigungen](/guide/inbox)).

- Ein Lauf ohne etwas zu berichten sendet nichts.
- Ein fehlgeschlagener Lauf oder einer, der mit einem Fehler endete, sendet immer eine Fehlermeldung.
- Ein blockierter Lauf sendet eine Meldung, dass er dich braucht, die mit „Blocked:“ beginnt.
- Ein Lauf, der nicht starten konnte (sein Ordner ist weg, die Sitzung, in die er postet, wurde gelöscht), sendet eine Fehlermeldung, „Could not start: …“.
- Eine Aufgabe, die sich selbst pausiert, sendet eine Meldung mit dem Grund.
- Ein Lauf, der seine Aufgabe beendet, sagt das: „Its job is done, so its schedule was deleted.“
- Ein Lauf, der in eine deiner Unterhaltungen postet, lässt die Meldungen dieser Unterhaltung unverändert.
- **Benachrichtigungen seiner Sitzungen** im Formular der Aufgabe (unter **Jeder Lauf**): **Alle** (die Voreinstellung) oder **Nur wenn ich gebraucht werde**.
  - Bei Letzterem haben die Sitzungen, die seine Läufe starten, ihre [Benachrichtigungen](/guide/inbox#mute-a-session-or-a-project) von Anfang an auf **Nur wenn ich gebraucht werde**: Ein Lauf, der gut verlief, bleibt still, und seine Genehmigungen, Fragen und Fehlschläge benachrichtigen weiterhin.
  - Eine Aufgabe, die eine Vorlage ausführt, macht dasselbe für die Meldung des Laufs.
  - Du kannst die Wahl einer einzelnen Sitzung in ihrem Menü ändern.

Ein Agent kann dir auch während der Arbeit eine Benachrichtigung schicken (sein Tool notify_user), für etwas, das nicht bis zum Ende des Laufs warten kann; das kann jeder Agent, ebenso der Schritt einer App.

## Eine Aufgabe pausieren, einschalten, bearbeiten, duplizieren oder löschen

- **Pausieren oder einschalten**: der Schalter in der Zeile der Aufgabe. Eine pausierte Aufgabe läuft nicht und schaut nicht nach, und ihr Webhook weist Aufrufe ab. Wenn du eine Aufgabe wieder einschaltest, werden ihr Fehlerzähler und der Grund für die Pause zurückgesetzt.
- **Selbst pausieren**: Nach der festgelegten Anzahl von Fehlschlägen hintereinander pausiert sich die Aufgabe, und ihre Zeile nennt den Grund („Paused after 3 failed runs in a row. The last: …“).
- **Bearbeiten**: Das Menü (⋯) der Aufgabe → **Bearbeiten** öffnet das Formular als **Aufgabe bearbeiten**; wähle **Speichern**. Das Formular einer gespeicherten Aufgabe hat in seiner Fußzeile auch **Löschen**, mit derselben Rückfrage zuerst.
- **Duplizieren**: öffnet ein neues Aufgabenformular mit einer Kopie namens „<Name> (copy)“, die du ändern und speichern kannst.
- **Auf einen anderen Computer verschieben**: Das Menü (⋯) der Aufgabe → **Auf einen anderen Computer verschieben …** lässt sie stattdessen auf einem anderen Computer laufen (siehe [Eine Aufgabe auf einen anderen Computer verschieben](#move-a-task-to-another-machine)).
- **Löschen**: fragt zuerst nach: „It stops running, and its history goes. Sessions it started stay.“
- **Selbst löschen**: Eine Aufgabe, die nicht mehr gebraucht wird, verschwindet von selbst, etwa eine Minute nach dem Ende ihres letzten Laufs:
  - eine einmalige Aufgabe nach einem Lauf, der gut verlief;
  - eine Aufgabe, deren Lauf seine Arbeit als erledigt befunden hat, weil eingetreten ist, worauf sie gewartet oder was sie beobachtet hat, und ihr Prompt sagte, dass sie dann aufhören soll (die Benachrichtigung des Laufs sagt das).
  - Die Zeitpläne eines Agenten werden mit dem Agenten gelöscht.

## Eine Aufgabe auf einen anderen Computer verschieben

Wenn Hydor auf mehr als einem Computer läuft (siehe [Andere Computer von einer App aus nutzen](/guide/devices#use-other-machines-from-one-app)), kann eine Aufgabe auf einen anderen Computer umziehen und dort statt hier ausgeführt werden. Sie läuft immer nur auf einem Computer: Nach dem Verschieben läuft sie nicht mehr auf dem Computer, den sie verlassen hat.

**Wo.** **Auf einen anderen Computer verschieben …** findest du:

- im Menü (⋯) der Aufgabe unter [Einstellungen → Geplante Aufgaben](/settings?s=tasks) (und in derselben Liste unter **Ausführungen** einer App);
- im Rechtsklick-Menü eines Eintrags in [Zeitpläne](/agents/schedules); dort stehen auch die Zeitpläne deiner Agenten und deiner Apps.

Der Eintrag erscheint, sobald es einen anderen Computer gibt, auf den du verschieben kannst. Das ist ein Computer unter [Einstellungen → Computer](/settings?s=machines), den dieser hier öffnen kann (ein Computer, der nur diesen hier nutzt, zählt nicht dazu), oder, auf den Seiten eines anderen Computers, dieser Computer. Er erscheint nicht bei der Aktualisierung einer Board-Karte, die bei ihrem Board bleibt, und auch nicht bei einer Aufgabe, die in eine Sitzung postet und dort bleibt, wo diese Sitzung ist.

**Der Dialog**, „„*Name*“ auf einen anderen Computer verschieben“:

- **An**: die Computer, jeweils mit ihrem Zustand; einer, der nicht antwortet, ist ausgegraut, mit dem Grund („Nicht erreichbar“, „Startet neu“). Der erste verfügbare Computer ist vorausgewählt. Danach prüft Hydor, was die Aufgabe dort braucht („Prüfe, was sie braucht …“).
- **Wo er dort arbeitet**:
  - Bei einer Aufgabe, die in einem Projekt arbeitet, siehst du eine Liste der Projekte des anderen Computers, das am besten passende zuerst, mit dem Grund („Wird mit diesem synchron gehalten“, „Derselbe Ordner“, „Derselbe Name“), und darunter dessen Ordner.
  - Bei einer Aufgabe, die allein in einem Ordner arbeitet, siehst du den Ordner, den du ändern kannst: zu Beginn derselbe Ort unter dem Home-Ordner des anderen Computers oder derselbe Pfad; gib einen ganzen Pfad ein oder einen, der mit `~/` beginnt.
- **Beginnt als**: nur bei einer Aufgabe, die als ein Agent beginnt, den der andere Computer nicht hat. Wähle einen seiner Agenten oder **Kein Agent**.
- **Benötigte Komponenten**: eine Zeile, „Alles, was sie braucht, ist vorhanden“, oder eine Zeile für jedes, was die Aufgabe braucht, mit einer Markierung:
  - ein grünes Häkchen für **Dort**;
  - ein gelbes Dreieck für **Gut zu wissen** (sie kann verschoben werden, aber lies, was dort steht);
  - ein rotes Kreuz für **Verhindert es** (sie kann so dort nicht laufen: **Verschieben** bleibt grau, bis du einen anderen Ort, Agenten oder Computer wählst oder es dort behebst).
  - Geprüft werden das Projekt und der Ordner, der Agent, was sie ausführt (Claude Code, Codex oder ein anderer Agent), die App, die sie ausführt, die verbundenen Konten, die sie nutzt, und der Ordner, den sie beobachtet, sowie die Keys, die Zeitzone, die Webhook-Adresse und der Befehl, die sie hat.
  - Ein beobachteter Ordner wird zuerst am selben Ort im Projekt dort gesucht, dann am selben Ort unter dem Home-Ordner dort, dann unter demselben Pfad.
- Eine Zeile sagt, was passiert: „Sie hört hier auf und läuft nur noch auf *GPU box*. Was sie zwischen den Ausführungen behält, und ihre bisherigen Ergebnisse werden mitgenommen; die Sitzungen, die sie gestartet hat, bleiben hier.“ Bei einer pausierten Aufgabe kommt hinzu: „Sie ist jetzt pausiert, also bleibt sie dort pausiert.“

Klicke auf **Verschieben**. Wenn es geschafft ist, steht im Dialog „„*Name*“ läuft jetzt auf *GPU box*“ und wann sie als Nächstes läuft, oder „ist auf *GPU box*, pausiert“ samt Grund, und „Sie läuft nicht mehr auf *diesem Computer*.“ **Dort öffnen** öffnet sie in den Einstellungen → Geplante Aufgaben auf diesem Computer.

**Was mitgenommen wird:** die Aufgabe selbst mit ihren Einstellungen, ihre Notizen (siehe [Notizen, die eine Aufgabe zwischen Ausführungen behält](#notes-a-task-keeps-between-runs)), was ein Beobachter von seinem letzten Blick weiß, und die letzten 50 ihrer Ausführungen im Verlauf, jeweils mit dem Ergebnis. **Was bleibt:** die Sitzungen, die sie gestartet hat, da sie zu dem Computer gehören, auf dem sie liefen, sowie jede Anmeldung und jeder Key: Hydor prüft nur, ob sie vorhanden sind.

**Sie läuft nie auf beiden.** Sie wird zuerst pausiert auf dem anderen Computer angelegt, dann von diesem hier entfernt, und erst danach dort eingeschaltet.

```mermaid
flowchart TD
  A[Du wählst Verschieben] --> B[Auf dem anderen Computer wird eine pausierte Kopie angelegt]
  B --> C{Kann sie diesen Computer verlassen?}
  C -- ja --> D[Sie wird von diesem Computer entfernt]
  D --> E[Sie wird dort eingeschaltet, außer sie war pausiert]
  C -- nein, sie läuft oder beobachtet gerade --> F[Die pausierte Kopie wird gelöscht und die Aufgabe bleibt hier]
  C -- dieser Computer antwortet nicht --> G[Die Kopie bleibt dort pausiert und die Meldung sagt, welche gelöscht oder eingeschaltet werden soll]
```

- Wenn sie diesen Computer nicht verlassen kann (sie läuft gerade: „Sie läuft gerade: Verschiebe sie, wenn die Ausführung beendet ist“, oder sie beobachtet gerade, was sie überwacht), wird die pausierte Kopie wieder gelöscht und die Aufgabe bleibt hier.
- Wenn dieser Computer in diesem Moment nicht antwortet und Hydor deshalb nicht feststellen kann, ob sie noch hier ist, bleibt die Kopie pausiert auf dem anderen Computer, und die Meldung sagt, welche von beiden du löschen oder einschalten sollst.
- Eine Aufgabe, die pausiert war, bleibt dort pausiert („aktiviere sie, wenn sie laufen soll“).

**Was ein Verschieben verhindert:**

- Sie postet in eine Sitzung oder aktualisiert die Karte eines Boards: Diese bleiben auf diesem Computer.
- Sie läuft gerade oder beobachtet gerade, was sie überwacht.
- Das Projekt, in dem sie arbeitet, ist auf dem anderen Computer nicht vorhanden („Dort gibt es kein solches Projekt: Wähle eines aus“), oder der Ordner ist es nicht („Dort gibt es keinen solchen Ordner“).
  - Bei einem Ordner ohne Projekt steht: „Weder das Projekt „…“ noch dieser Ordner ist dort vorhanden: Sende zuerst das Projekt dorthin oder gib einen Ordner an“: siehe [Ein Projekt an einen anderen Computer senden](/guide/projects#send-a-project-to-another-machine).
  - Eine Aufgabe, die dort in einem Projekt arbeitet, wird zuerst dem Projekt zugeordnet, das mit diesem synchron gehalten wird, dann dem mit demselben Ordner, dann dem mit demselben Namen.
- Der Agent, als der sie beginnt, ist dort nicht vorhanden („Dort gibt es keinen Agenten dieses Namens“): Wähle einen anderen oder **Kein Agent**.
- Die App, die sie ausführt, ist dort nicht vorhanden; ein Agent, als der sie läuft (nicht Claude Code oder Codex), ist dort nicht eingerichtet; ein Mail-Konto, das sie beobachtet, ist dort nicht verbunden; das Konto, das ihr Beobachter nutzt, ist nicht verbunden oder abgemeldet; der Ordner, den sie beobachtet, ist dort nicht vorhanden.

**Wovor nur gewarnt wird** (sie kann verschoben werden, funktioniert aber erst gut, wenn du dort etwas erledigst):

- Claude Code oder Codex ist dort nicht angemeldet oder ein Agent ist nicht installiert („ihre Ausführungen schlagen fehl, bis du dich anmeldest“); eine fertige App, die sie ausführt, ist dort nicht installiert.
- Ein verbundenes Konto, das sie nutzt, ist dort nicht verbunden, abgemeldet oder ausgeschaltet.
- Ein Key, den ihre Formulierung nennt, ist dort nicht im Tresor („Der Key ist dort nicht im Tresor“). Füge ihn dort hinzu (siehe [Keys im Tresor aufbewahren](/guide/connections#keep-keys-in-the-vault)).
- Die Zeitzone des anderen Computers ist anders, sodass ihre Zeiten dort etwas anderes bedeuten; die Warnung nennt die Uhrzeit, zu der sie dann läuft.
- Eine Webhook-Aufgabe bekommt dort eine neue Adresse: Gib sie an das weiter, was sie aufruft (siehe [Einer Webhook-Aufgabe eine neue Adresse geben](#give-a-webhook-task-a-new-address)). Ein Signing-Secret wird nicht mitgenommen: Lege es dort neu fest.
- Der Befehl eines Beobachters läuft auf diesem Computer.

Um sie zurückzuholen, gehst du genauso von den Seiten des anderen Computers aus vor: Öffne diesen Computer (siehe [Zwischen Computern wechseln](/guide/devices#switch-between-machines)), wähle dort bei der Aufgabe **Auf einen anderen Computer verschieben …** und wähle unter **An** den Computer, von dem sie kam. Ein Agent kann das für dich erledigen („Verschiebe meinen Morning brief auf die GPU box“).

## Einen Agenten eine Aufgabe einrichten lassen

Bitte in einer beliebigen Unterhaltung darum, in deinen eigenen Worten: „Erinnere mich Freitag um 9 daran, den Zahnarzt anzurufen“, „Fasse jeden Montagmorgen die Issues der letzten Woche zusammen“, „Sag mir Bescheid, wenn sich diese Seite ändert“. Der Agent schlägt die Aufgabe vor, und eine Karte zeigt sie in der Unterhaltung. Nichts wird gespeichert, bis du antwortest.

Die Karte fragt **Diese Aufgabe planen?**, mit dem Namen der Aufgabe und **Wartet auf dich**, und zeigt:

- **Wann**: den Zeitplan in Worten, mit den nächsten Ausführungen in deiner Zeitzone. Bei einem Beobachter, was er beobachtet und wie oft, mit der Adresse, dem Befehl oder dem Werkzeug einer verbundenen App, und „Er schaut gleich nach deiner Bestätigung nach, und der Agent wacht nur auf, wenn sich etwas geändert hat.“
- **Aktion**: den Prompt (**Alles davon** öffnet einen langen).
- **Ausführungen**: den Agenten, sein Modell (**Automatisch**, wenn die Unterhaltung darauf steht) und wo: in einer neuen Sitzung in einem Ordner oder in dieser Unterhaltung.

Dann wählst du:

- **Einplanen**: speichert die Aufgabe und aktiviert sie.
- **Bearbeiten…**: öffnet das Aufgabenformular mit allem ausgefüllt, um zuvor beliebige Teile zu ändern; die Schaltfläche heißt ebenfalls **Einplanen**.
- **Nicht jetzt**: lehnt ab.

Der Agent erfährt deine Antwort als Nachricht, einschließlich der Teile, die du geändert hast, du musst es ihm also nicht sagen. Die Karte bleibt mit dem Ergebnis in der Unterhaltung („Eingeplant“, „Nächste Ausführung …“, ein Link zu **Geplante Aufgaben**) und zeigt dasselbe auch auf deinen anderen Geräten.

Wenn du nichts anderes verlangst, läuft die Aufgabe mit dem Agenten, dem Modell, den Berechtigungen und dem Ordner der Unterhaltung (eine Unterhaltung auf **Automatisch** erzeugt eine Aufgabe, die ebenfalls auf Automatisch beginnt), und die Sitzung jeder Ausführung beginnt mit den Einstellungen der Unterhaltung: ihrem Agenten, Memory, Ausgabenlimit, verbundenen Konten und Projekt. Bitte darum, dass die Ausführungen hier posten, dann postet jede in diese Unterhaltung, statt eine neue Sitzung zu starten.

Agenten können deine Aufgaben auch ändern, pausieren, wieder aktivieren oder löschen, immer zuerst mit einer Karte. Jede Karte hat ihr eigenes Ja und Nein:

- **Diese Aufgabe ändern?** (die Teile, die sich ändern, der alte Wert durchgestrichen über dem neuen): **Ändern** oder **Unverändert lassen**.
- **Diese Aufgabe pausieren?**: **Pausieren** oder **Weiterlaufen lassen**.
- **Diese Aufgabe wieder aktivieren?**: **Aktivieren** oder **Pausiert lassen**.
- **Diese Aufgabe löschen?**: **Löschen** oder **Beibehalten**.

Sie können auch deine Aufgaben auflisten, mit der nächsten Ausführung jeder Aufgabe und dem Ergebnis der letzten.

Agenten löschen eine Aufgabe, die nicht mehr gebraucht wird, statt sie zu pausieren. Bei einer, die enden soll, wenn etwas eintritt („bis die neue Version draußen ist“, „sobald mein Paket angekommen ist“), schreiben sie das in ihren Prompt, und die Ausführung, die das Eintreten feststellt, beendet die Aufgabe.

Einige Limits halten das im Rahmen:

- Eine Unterhaltung kann bis zu fünf Vorschläge haben, die auf deine Antwort warten.
- Ein Agent kann keine neue Aufgabe vorschlagen, sobald du 100 hast.
- Eine geplante Ausführung kann keine Aufgaben planen oder ändern; stattdessen soll sie in ihrer Zusammenfassung eine vorschlagen. Sie kann nur ihre eigene Aufgabe beenden, wenn ihre Arbeit erledigt ist.
- Ein Beobachter, den ein Agent vorschlägt, erreicht nie Adressen auf deinem eigenen Computer oder in deinem Netzwerk.

## Später gesendete Nachrichten

Eine Nachricht, die du im Nachrichtenfeld einer Sitzung zum späteren Senden einstellst (der Pfeil neben „Senden“: [Später senden und wiederholen](/guide/sessions#send-later-and-repeat)), ist eine Aufgabe eigener Art. Jedes Mal, wenn sie ausgelöst wird, schickt sie deinen Text Wort für Wort als deine eigene Nachricht in diese Sitzung: Sie hat nichts von dem, was ein Lauf hinzufügt (keine Zeile „Geplante Aufgabe“, keine Bitte, zu berichten, wie es lief, keine Notizen) und keinen Verlauf. Der Agent, das Modell und die Berechtigungen der Sitzung gelten auch für sie. Ist die Sitzung gerade beschäftigt, kommt die Nachricht in ihre Warteschlange.

In der Aufgabenliste steht sie mit der Markierung **Nachricht** vor ihrem Text, dem Zeitpunkt des Sendens, dem Namen ihrer Sitzung und, bei einer Wiederholung, „bis“ zu ihrem Enddatum. Mit ihrem Schalter pausierst du sie (eine pausierte Nachricht ist in der Sitzung nicht zu sehen, bis du sie wieder einschaltest); ihr Menü (⋯) enthält **Jetzt senden**, **Sitzung öffnen** und **Abbrechen**. Geändert wird sie in ihrer Sitzung, über dem Nachrichtenfeld, nicht im Aufgabenformular. Eine einmalige Nachricht löscht sich nach dem Senden selbst.

Agenten unterscheiden diese in ihrer Aufgabenliste und können eine solche mit derselben Karte einrichten wie jede Aufgabe, wenn du sie bittest, später etwas in die Unterhaltung zu senden („Am Montag um 9 schick mir das hier“). Auf der Karte steht **Sendet**, wo bei einer Aufgabe **Aktion** steht.

## Eine Sitzung in eine Aufgabe umwandeln

Wenn eine Sitzung etwas getan hat, das du wiederholt haben möchtest: Menü (⋯) der Sitzung → **Mehr** → **In Automatisierung umwandeln**. Das [Hilfsmodell](/settings?s=models&find=Helper%20model) liest die Unterhaltung und entwirft eine Aufgabe: einen Prompt, der von selbst wieder laufen kann (ohne die einmaligen Einzelheiten dieses Mals, mit eingearbeiteten Korrekturen von dir) und einen passenden Auslöser.

Agent, Modell, Aufwand, Berechtigungen, Ordner und die Einstellungen der Sitzung kommen aus der Sitzung (eine Sitzung auf **Automatisch** ergibt eine Aufgabe, die auf Automatisch beginnt); eine Sitzung in einem Worktree läuft in dem Repository, aus dem sie stammt.

Das Formular öffnet sich als **Neue Automatisierung aus dieser Sitzung**, mit einer Zeile, die sagt, warum es diesen Auslöser gewählt hat. Ändere, was du willst, probiere einen Testlauf aus und speichere dann; die Aufgabe steht danach unter [Einstellungen → Geplante Aufgaben](/settings?s=tasks). Eine Sitzung ohne Nachrichten von dir kann nicht in eine Aufgabe umgewandelt werden.

## Erinnerungen

Eine Erinnerung ist eine Aufgabe, deren Ausführung dir zu einem festgelegten Zeitpunkt etwas mitteilt, als Benachrichtigung und in ihrer Sitzung. Es gibt drei Wege, eine einzurichten:

- Bitte einen Agenten: „Erinnere mich morgen um 8 daran, die Mülltonnen rauszustellen.“ Er schlägt eine Aufgabe vor, die einmal läuft, und du bestätigst sie auf der Karte.
- Nutze das Beispiel [**Erinnerung**](/settings?s=tasks&find=Reminder) für eine, die sich an den Tagen wiederholt, die du auswählst.
- Lege eine **Neue Aufgabe** mit **Einmal** unter **Wann** an, und einem Prompt wie „Erinnere mich in einer freundlichen Zeile daran, den Zahnarzt anzurufen.“

## Auf dem Smartphone

[Einstellungen → Geplante Aufgaben](/settings?s=tasks) funktioniert auf dem Smartphone genauso, und [Zeitpläne](/agents/schedules) zeigt jeweils einen Tag. Das Aufgabenformular, die Formulare der Beispiele und die Bestätigungen (vor **Löschen** oder **Neue Adresse**) öffnen sich als Sheets vom unteren Bildschirmrand.

Die Auswahlmöglichkeiten unter **Wann** und die Arten eines Beobachters scrollen seitwärts, wenn sie nicht passen, und die Beispiele sind eine Spalte aus Zeilen. Um von deinen Aufgaben zu hören, wenn die App geschlossen ist, aktiviere die Benachrichtigungen für das Smartphone (siehe [Posteingang und Benachrichtigungen](/guide/inbox)).

## Einen Agenten fragen

- „Führe Aufrufe meines Pull-Request-Webhooks für verschiedene Pull-Requests parallel aus und behalte pro Pull-Request nur die neueste wartende Änderung.“
- „Gib mir werktags um 7:30 das Wetter in Athen und die KI-Nachrichten seit gestern.“
- „Erinnere mich am Freitag um 9 daran, den Zahnarzt anzurufen.“
- „Lass meinen Morning brief auf Automatisch laufen.“
- „Beobachte diese Produktseite und sag mir Bescheid, wenn der Preis unter 99 € fällt.“
- „Wenn eine E-Mail mit einer Rechnung von meinem Steuerberater ankommt, speichere das PDF in ~/Invoices und füge meiner Ausgabentabelle eine Zeile hinzu.“
- „Starte eine Aufgabe, wenn in HubSpot ein neuer Deal hereinkommt: Recherchiere die Firma und entwirf eine erste Antwort an den Kontakt.“
- „Gib mir dreißig Minuten vor jedem Kundentermin in meinem Google Calendar einen Überblick, wen ich treffe und worüber wir zuletzt gesprochen haben.“
- „Welche meiner geplanten Aufgaben sind diese Woche fehlgeschlagen, und warum?“
- „Schick mir in dieser Unterhaltung am Montag um 9 Uhr: Deployment prüfen.“
- „Welche Nachrichten warten darauf, später gesendet zu werden, und in welche Sitzungen?“
- „Was auf meinen Boards wird morgen früh aktualisiert, und was kosten diese Aktualisierungen im Monat?“
- „Was läuft morgen von selbst, und um welche Uhrzeit?“
- „Warum haben so viele meiner Aufgaben am Montag um 08:00 Uhr gestartet? Verteile sie.“
- „Pausiere meinen Morning brief“ oder „Führe den wöchentlichen Bericht jetzt aus.“
- „Verschiebe meinen Morning brief auf die GPU box und sag mir, was dort fehlt, das er braucht.“
- „Welche meiner geplanten Aufgaben können nicht auf einen anderen Computer verschoben werden, und warum?“
- „Lösche den wöchentlichen Zeitplan, den ich versehentlich auf den Forscher gelegt habe.“
- „Prüfe alle 30 Minuten, ob mein Paket zugestellt wurde, sag mir Bescheid, wenn es so weit ist, und höre dann auf.“
- „Welche meiner geplanten Aufgaben werden nicht mehr gebraucht? Lösche sie.“
- „Teste meine Rechnungserinnerungen, ohne etwas zu senden, und zeig mir die E-Mails, die sie gesendet hätten.“
- „Mach aus dieser Unterhaltung eine Aufgabe, die jeden Montag um 9 läuft.“
- „Führe meine Reading-list-App aus, sobald dieser Feed einen neuen Beitrag hat, mit dem Link des Beitrags.“
- „Richte einen CI-Doktor für ~/code/shop auf GitHub Actions ein, der instabile Jobs erneut ausführen darf.“
- „Behebe neue Issues in ~/code/shop mit dem Label fix-me, höchstens drei am Tag, als Draft-Pull-Requests.“

- „Wo finde ich den Kurzbefehl für geplante Aufgaben auf meinem Handy?“
