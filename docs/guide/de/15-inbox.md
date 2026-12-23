# Posteingang und Benachrichtigungen

Agenten arbeiten selbstständig, aber hin und wieder brauchen sie dich: eine Genehmigung, eine Antwort, ein Formular, einen Key oder dein OK, bevor etwas rausgeht. Dieses Thema behandelt:

- den Posteingang, der alles sammelt, was auf dich wartet – aus jeder Sitzung und von jedem Computer –, damit du es an einer Stelle beantworten kannst;
- seinen Postausgang mit Aufrufen, die auf dein OK warten;
- die Benachrichtigungen, die dir sagen, wenn eine Sitzung fertig ist, fehlschlägt oder dich braucht – in der App, auf deinem Computer oder auf dem Handy bei geschlossener App.

Der Posteingang kann außerdem ein paar optionale **Vorschläge** pro Tag dazu zeigen, was du als Nächstes tun könntest, abgeleitet aus deiner eigenen Arbeit.

![Der Posteingang: was auf dich wartet, aus jeder Sitzung](images/inbox.webp)

In der Tauri-Kandidatin laufen Mitteilungen über die Mitteilungszentrale von macOS und das eigene Backend der App. Die Statusabfrage fordert keine Erlaubnis an. Unter **Einstellungen → App → Benachrichtigungen → Testbenachrichtigung senden** kannst du macOS um Erlaubnis bitten und die Zustellung prüfen. Eine neue Mitteilung einer Sitzung ersetzt die ältere; ein Klick öffnet die Sitzung auch nach einem Neustart. Eine bereits angezeigte Sitzung bleibt still, und eine vom System abgelehnte Mitteilung erscheint stattdessen in der App. Server ohne Fenster nutzen die Mitteilungen des Webclients. Automatisierte Tests simulieren Zustellung und Einstellungen; Berechtigungsdialoge, Fokusverhalten und echte Zustellung müssen vor der Installation noch am Gerät geprüft werden.

## Den Posteingang öffnen

Am Computer erkennst du die Kachel **Posteingang** am Ablagefach-Symbol. Sie bleibt in der Leiste direkt unter den Bereichen, auch wenn du deren Reihenfolge änderst. Eine Zahl an der Ecke zeigt, wie viele Dinge auf dich warten. [Posteingang öffnen](/inbox).

- **Auf dem Handy** öffnest du zuerst die Seitenleiste mit **Menü** (≡): Die Schaltfläche ist oben in der Leiste.
- **Über das Suchfeld**: Tippe „Posteingang“ ein (Ctrl+K, auf dem Mac ⌘K).

Unter **Braucht dich** siehst du, wie viele Anfragen offen sind. Die Liste wird alle paar Sekunden aktualisiert. Wähle unter **Projekte** ein Projekt und dann einen Typ wie **Fragen**. Klicke auf eine Anfrage, um sie neben der Liste zu lesen. Wenn die Karte Antworten anbietet, kannst du dort direkt antworten. Auf dem Handy wählst du das Projekt über **Filter** aus. Mit **Zurück** kommst du wieder zur Liste. Unter **Verlauf** siehst du nur Aufrufe, die du im **Postausgang** gesendet oder verworfen hast.

Auf der Startseite zeigt **Während du weg warst** in der Kopfzeile von **Letzte Sitzungen**, was auf dich wartet, was fertig wurde und was seit deinem letzten Besuch von selbst lief (siehe [Während du weg warst](/guide/start#while-you-were-away)).

## Was im Posteingang erscheint

Alles, worauf ein Agent von dir wartet, aus jeder Sitzung auf diesem Computer, auch aus den Sitzungen, die Geplante Aufgaben und Apps starten, und von deinen anderen Computern. Jeder Eintrag zeigt, in welcher Sitzung er wartet (mit dem Symbol des Agenten) und wie lange schon.

### Du sollst entscheiden

- **Genehmigungen**: ein Befehl, den der Agent ausführen will, eine Datei, die er ändern will, ein Tool, das er verwenden will.
- **Ausgabe-Checkpoints**: „Ausgegeben: 3,00 $ von 5,00 $ in …“, von einer Sitzung, die an einem Checkpoint ihres Limits angehalten hat, und eine Karte für dein Tages- oder Monatsbudget („Ausgegeben: 10,00 $ vom Tagesbudget von 20,00 $“, „Das Tagesbudget von 20,00 $ ist aufgebraucht“). Siehe [Nutzung, Limits und Kosten](/guide/usage#ask-me-at-checkpoints).
- **Fragen**, die der Agent dir stellt, und **Pläne**, die auf deine Genehmigung warten.
- **Formulare**, die ein Dienst dich mittendrin ausfüllen lässt („Notion bittet dich, ein Formular auszufüllen“), oder eine Seite, die du öffnen sollst.
- **Im Postausgang gehaltene Aufrufe**: Ein Agent hat ein Tool eines verbundenen Kontos aufgerufen, das du auf „Vorher fragen“ gestellt hast, etwa eines, das eine E-Mail sendet. Sie stehen ganz oben, unter **Postausgang**.

### Du wirst woanders gebraucht

- **Ein Browser, der dich braucht**: „Braucht dich im Browser: …“ (zum Anmelden oder um eine Prüfung zu bestehen), „Vor dem Bezahlen oder Bestellen angehalten: …“ oder „Will … öffnen, auf diesem Computer oder in seinem Netzwerk“.
- **Ein Key, den ein Agent angefordert hat**: „Fragt nach einem Key: OPENWEATHER_KEY“, mit der Begründung, wofür er ihn braucht.
- **Ein Skill, den ein Agent vorschlägt**: „Schlägt einen neuen Skill vor: …“ oder „Schlägt eine Änderung am Skill … vor“, mit der Begründung.
- **Eine Sitzung, die woanders auf dich wartet**: „Wartet in VS Code auf dich“ (oder in einem Terminal), für Sitzungen, die außerhalb der App laufen.
- **Die Frage einer App**: ein Lauf einer deiner Apps, der bei einem Schritt **Person fragen** wartet.

### Neuigkeiten

- **Die wöchentliche Agentenprüfung**: „Agent checks: a new difference“, mit dem, was sich gegenüber dem Lauf davor geändert hat, und den Programmen, die sich aktualisiert haben. Sie bleibt, bis du sie mit **Schließen** wegnimmst. Siehe [Prüfen, ob deine Agenten so arbeiten, wie Hydor es erwartet](/guide/agents-models#check-that-your-agents-work-as-hydor-expects).
- **Ein Kommentar von jemandem, mit dem du ein Projekt oder etwas anderes geteilt hast**: „Maria hat „Abschlussarbeit, Kapitel 3“ kommentiert“, mit dem, was sie geschrieben hat, bis du oder ein Agent antwortet oder er erledigt ist. **Öffnen** öffnet das Dokument, das Bild, das Video oder den Ton.
- **Eine ausgelöste Beobachtung aus deinem eigenen Browsen**: Eine Seite, von der du [erfahren](/guide/web#tell-me-when) wolltest, hat sich so geändert, wie du es gesagt hast („Der Preis ging von 329 € auf 289 €“). **Öffnen** zeigt die Beobachtung; **Schließen** räumt die Zeile weg. Agenten, die deinen Posteingang lesen, bekommen diese nicht zu sehen.

## Genehmigungen, Fragen und Formulare direkt im Posteingang beantworten

Genehmigungen, Fragen und Formulare erscheinen als dieselbe Karte, die du auch in der Sitzung siehst, sodass du sie beantworten kannst, ohne die Sitzung zu öffnen. Über jeder Karte steht der Name der Sitzung; mit einem Klick darauf öffnest du die Sitzung. Die oberste Zeile der Karte sagt, was gefragt wird und wie lange es schon wartet.

![Eine Genehmigung, npm test auszuführen, und eine Frage, wo man übernachten soll, jeweils als die Karte, die die Sitzung zeigt, mit ihren Schaltflächen](images/inbox-answer.webp)

| Karte | Was sie zeigt | Wie du antwortest |
| --- | --- | --- |
| **Eine Genehmigung** | Was der Agent tun will: den Befehl, die Änderung an einer Datei (als Diff) oder die Eingabe des Tools. | Klicke auf **Erlauben**, eine „Immer“-Auswahl, wenn der Agent eine anbietet (etwa **Alle Änderungen in dieser Sitzung erlauben** oder **Für diese Sitzung erlauben**), oder auf **Ablehnen**. |
| **Ein Ausgaben-Checkpoint** | Was ausgegeben wurde, und vier Schaltflächen. | **Weiterlaufen**, **Limit erhöhen auf …**, **Wechseln zu … (dem nächstgünstigeren Modell)** oder **Stoppen**. |
| **Ein Plan** (von Claude Code) | Der Plan. | **Änderungen genehmigen und automatisch akzeptieren**, **Genehmigen, vor Änderungen fragen** oder **Weiter planen**. |
| **Eine Frage** | Ihre Auswahlmöglichkeiten. | Wähle eine (oder mehrere, wo erlaubt) oder gib unter **Andere – eigene Antwort eingeben** deine eigene ein; du kannst einer Antwort eine Datei anhängen. Klicke dann auf **Antworten senden** oder **Überspringen**. |
| **Ein Formular von einem Dienst** | Die Nachricht des Dienstes und seine Felder. | Fülle sie aus und klicke auf **Senden**, **Ablehnen** oder **Nicht jetzt**. |

- **Ablehnen…** öffnet zuerst ein Feld, „Optional: Sag dem Agenten, was er stattdessen tun soll“; schreib dem Agenten ein Wort, wenn du magst, und klicke dann auf **Ablehnen**.
- **Die Karte eines Tages- oder Monatsbudgets** hat dieselben vier Schaltflächen wie ein Checkpoint, passend zum Budget formuliert (**Heutiges Budget erhöhen auf …**, **Sitzungen auf Schnell-Modelle umstellen**, **Neue Durchgänge stoppen**).
- **Ein Formular ohne etwas zum Ausfüllen** fragt **Erlauben** statt **Senden**. Wenn der Dienst dich bittet, eine Seite zu öffnen, öffnet **Öffnen** sie in einem neuen Tab.

Sobald du geantwortet hast, verschwindet der Eintrag aus dem Posteingang und der Agent macht weiter. Was jede Auswahl bedeutet, steht in [Genehmigen oder Ablehnen, was der Agent tun will](/guide/sessions#approve-or-deny-what-the-agent-wants-to-do) und [Fragen beantworten und Pläne genehmigen](/guide/sessions#answer-questions-and-approve-plans).

## Der Postausgang: Aufrufe, die auf deine Freigabe warten

Wenn ein Agent ein Tool eines verbundenen Kontos aufruft, das du auf **Vorher fragen** gestellt hast ([Verbundene Apps, Keys und Tools](/guide/connections#ask-first-calls-that-wait-for-your-ok)), wird der Aufruf nicht ausgeführt. Er wartet ganz oben im Posteingang, unter **Postausgang**, eine Karte pro Aufruf, bis du ihn sendest oder verwirfst. Der Agent hat nicht auf dich gewartet: Ihm wurde sofort gesagt, dass der Aufruf auf dein OK wartet.

![Ein gehaltener Aufruf im Postausgang: eine E-Mail von Gmail mit An, Cc, Betreff und Body als Felder, die du ändern kannst, und Senden und Verwerfen](images/inbox-outbox.webp)

Jede Karte zeigt:

- das Konto und das Tool („Gmail · send_email“) und wie lange es schon wartet;
- **Wartet auf deine Freigabe**, das Symbol des Agenten und die Sitzung, aus der der Aufruf kam (klicke auf den Namen der Sitzung, um sie zu öffnen), sowie die Geplante Aufgabe, wenn der Lauf einer Aufgabe den Aufruf ausgelöst hat;
- was das Tool tut, in den Worten des Dienstes;
- den Aufruf als Formular, das du ändern kannst:
  - eine E-Mail zeigt **An**, **Cc**, **Betreff** und **Body**;
  - eine Chatnachricht zeigt, wohin sie geht, und ihren **Text**; ein Beitrag zeigt seinen **Text**;
  - andere Tools zeigen ihre eigenen Felder, mit einem roten * bei denen, die das Tool braucht;
  - mehrere Adressen kommen in ein Feld, durch Kommas getrennt.

Dann:

- **Senden** führt den Aufruf mit dem aus, was das Formular jetzt enthält. Hydor führt ihn selbst aus, auch wenn der Agent längst fertig ist. Die Karte verschwindet aus dem Posteingang und ein Hinweis sagt, dass er gesendet wurde.
- **Verwerfen** wirft den Aufruf weg: Er wird nie ausgeführt.
- **Alle senden**, über den Karten einer Sitzung, wenn sie mehr als eine enthält, sendet alle unverändert, in der Reihenfolge, in der sie zurückgehalten wurden.

Wenn der Dienst mit einem Fehler antwortet, bleibt die Karte bestehen, mit **Der Versand schlug fehl:** und dem Grund sowie **Erneut senden**. Zurückgehaltene Aufrufe bleiben über Neustarts hinweg erhalten und werden 30 Tage aufbewahrt.

### In der Sitzung

In der Sitzung markiert eine Zeile, wo der Aufruf zurückgehalten wurde: **Wartet im Postausgang auf deine Freigabe**, mit **Postausgang öffnen**. Sobald du entschieden hast, steht dort **Mit deiner Freigabe gesendet**, mit dem Anfang der Antwort des Dienstes, oder **Verworfen: nicht gesendet**. Wenn du der Sitzung wieder schreibst, erfährt ihr Agent, was aus seinen Aufrufen wurde.

Ein zurückgehaltener Aufruf benachrichtigt dich wie eine Genehmigung, in der App, auf deinem Computer und auf deinem Handy: „Wartet im Postausgang auf deine Freigabe: …“. Tippe darauf, um den Posteingang zu öffnen, wo du den Entwurf lesen, ändern und vom Handy aus senden kannst.

## Den Rest dort öffnen, wo er wartet

Die anderen Einträge beantwortest du dort, wo sie warten. Jeder hat ein Symbol, was gefragt wird, eine Detailzeile, die Sitzung und die Zeit sowie **Öffnen**, das dich dorthin bringt.

![Zwei Zeilen, die dort öffnen, wo sie warten: ein Browser, der dich zum Anmelden braucht, und ein Skill zur Prüfung, jeweils mit Öffnen](images/inbox-rest.webp)

- **Ein Browser, der dich braucht** öffnet die Sitzung, in der sein Browser über dem Nachrichtenfeld erscheint, damit du übernehmen kannst ([Suche und der Browser](/guide/web)).
- **Ein Key** oder **eine Anmeldung** öffnet die Sitzung mit der Karte, in der du ihn eingibst ([Verbundene Apps, Keys und Tools](/guide/connections)).
- **Ein Skill-Vorschlag** öffnet die Sitzung mit seiner Karte zum Genehmigen oder Ablehnen, oder **Einstellungen → Skill-Bibliothek**, wenn diese Sitzung nicht mehr existiert ([Skills](/guide/skills)).
- **Eine Sitzung, die in VS Code oder einem Terminal wartet**, öffnet sie hier, damit du sehen kannst, worauf sie wartet; beantworte es in dem Programm, in dem sie läuft.
- **Die Frage einer App** öffnet ihren Lauf, in dem eine Karte sie stellt: **Ja** oder **Nein**, oder ihr Formular und **Antwort senden** ([Apps](/guide/apps#apps-with-steps)).

## Was auf deinen anderen Computern wartet

Wenn du weitere Computer mit Hydor hinzugefügt hast ([Andere Computer aus einer App nutzen](/guide/devices#use-other-machines-from-one-app)), fragt der Posteingang jeden, der online ist, und listet auch auf, was dort wartet.

- Die Liste ist dann nach Computer gruppiert, unter dem Namen jedes Computers; **jetzt angezeigt** markiert den Computer, den die App gerade zeigt.
- Genehmigungen, Fragen und Formulare von einem anderen Computer beantwortest du direkt hier, so wie für diesen.
- Ein Computer, der seine Liste nicht senden kann (zum Beispiel einer mit einer älteren Version), erscheint stattdessen als eine Zeile, „2 Sitzungen warten dort auf dich“, mit **Öffnen**, um zu diesem Computer zu wechseln.

## Vorschläge: Was als Nächstes ansteht

Neben dem, was auf dich wartet, kann der Posteingang täglich ein paar **Vorschläge** zeigen: Karten dazu, was du als Nächstes tun möchtest, abgeleitet aus deiner eigenen Arbeit. Sie warten auf niemanden, deshalb zählen sie nie in der Zahl auf der Posteingang-Schaltfläche, in Benachrichtigungen oder in dem, was Agenten vom Posteingang lesen.

Sie sind ausgeschaltet, bis du sie aktivierst: Der Posteingang bietet sie einmal an, mit **Aktivieren** und **Nicht jetzt**, und unter [Einstellungen → Funktionen → Posteingang](/settings?s=inbox) findest du den Schalter.

![Aufgaben im Posteingang mit Quelle, Frage und der Möglichkeit, die Nachricht vor der Delegierung zu prüfen](images/inbox-suggestions.webp)

### Die Karten

Jede Karte gehört zu einer von vier Arten:

| Art | Worum es geht |
| --- | --- |
| **Weitermachen** | Unfertige Arbeit, etwa eine Sitzung, die mit einer Frage endete oder fehlschlug, eine liegen gebliebene Aufgabe oder ein Branch mit Änderungen, aber ohne Pull-Request. |
| **Hinweis** | Bei laufender Arbeit hat sich etwas geändert: Ein Lauf in Experimente oder ein Job ist fehlgeschlagen oder abgeschlossen, eine geplante Aufgabe ist zweimal fehlgeschlagen, die Prüfungen eines Pull-Requests schlagen fehl, ein Nutzungslimit wird zurückgesetzt. |
| **Verwandte** | Etwas Neues, das für ein Projekt relevant ist, gefunden mit der eigenen Suche der App, mit dem Link und einer Zeile dazu, warum es wichtig ist. |
| **Erinnerung** | Was du dir vorgenommen hast („erinnere mich am Freitag“, „ich sehe mir das nach der Frist an“), und Pläne mit Datum in deinen Memory-Notizen. |

Öffne einen Vorschlag unter **Zu erledigen**, um zu sehen, warum er erschienen ist, woher er stammt und wann es passiert ist. **Öffnen** führt dich zum Original. **Zurückstellen** blendet ihn bis morgen früh oder nächsten Montag aus. **Nicht nützlich** verwirft ihn; optional kannst du einen Grund angeben. Eine unangetastete Karte verblasst nach einer Woche.

1. Beantworte beliebige Fragen auf der Karte (bis zu drei) und wähle **Prüfen und delegieren**. Deine Antworten werden in eine Nachricht übernommen, die du bearbeiten kannst. Wenn du sie öffnest, bleibt die Karte unter **Zu erledigen**.
2. Wähle unter **Als erledigt markieren**, wie die Aufgabe abgeschlossen werden soll. Standardmäßig prüfst du das Ergebnis selbst. Stattdessen kannst du die erste E-Mail aus dem Postausgang, einen zusammengeführten Pull-Request, ein erfolgreiches Experiment oder einen erfolgreichen Hintergrundjob in der gestarteten Sitzung auswählen. Wähle den automatischen Abschluss nur, wenn dieses Ereignis zum Abschließen der Aufgabe genügt. Vertrauliche Sitzungen und Cloud-Sitzungen bleiben getrennt.
3. Sende die Nachricht. Die Aufgabe wechselt zu **In Bearbeitung**. Öffne sie, um die letzten Nachrichten zu lesen. **Benötigt deine Aufmerksamkeit** bedeutet, dass der Agent dich braucht, gestoppt hat oder noch keine Bestätigung vorliegt. Auch wenn ein Agent sagt, er sei fertig, bleibt die Aufgabe offen.
4. Mit **Als erledigt markieren** bestätigst du den Abschluss selbst. Unter **Erledigt** siehst du die letzten 50 Abschlüsse samt Nachweisen. **Erneut öffnen** verschiebt eine Aufgabe zurück zu **Zu erledigen**, damit du neu starten kannst.

### So funktioniert ein Durchlauf

Ein Durchlauf läuft an Wochentagen morgens zur eingestellten Uhrzeit (zunächst 08:00) und noch einmal, wenn du nach mehr als einem Tag Abwesenheit zurückkommst.

1. Der größte Teil ist gewöhnlicher Programmcode, der liest, was die App ohnehin speichert: deine letzten Sitzungen, Läufe, Jobs, geplanten Aufgaben, Pull-Requests und Memory-Notizen.
2. Danach geht eine Anfrage an das Hilfsmodell oder ein anderes Modell deiner Wahl, das daraus höchstens fünf Karten erstellt. Für **Verwandte** kann es bis zu drei Suchen ausführen.
3. An einem Tag, an dem es nichts zu sagen gibt, wird kein Modell gefragt.

Was ausgelassen wird und was gelernt wird:

- [Vertrauliche Sitzungen](/guide/sessions#keep-a-session-confidential) werden nie gelesen, der Browser wird gar nicht gelesen, und was schon vorgeschlagen wurde, wird nicht erneut vorgeschlagen.
- Was du abschließt und als **Nicht nützlich** markierst (mit deiner Begründung), wird dem Modell im nächsten Durchlauf gezeigt, sodass die Karten mit der Zeit besser zu dir passen.

Ein Durchlauf hat eine Kostenobergrenze, zuerst 0,25 $. Er kürzt, was er sendet, um darunter zu bleiben, und lässt die Frage aus, wenn selbst eine kurze nicht hineinpasst. Neben dem Schalter steht, was ein Durchlauf mit deinem Modell kostet: nichts bei einem Modell auf diesem Computer, und das Nutzungskontingent deines Tarifs bei einem Modell, das über einen Tarif läuft.

### Einstellungen für Vorschläge

[Einstellungen → Funktionen → Posteingang](/settings?s=inbox) hat:

![Einstellungen → Funktionen → Posteingang: der Schalter Vorschläge, der Morgendurchlauf, das Modell und das Kostenlimit, Jetzt ausführen, ein Schalter für jede Art und wie oft du jede Art umgesetzt hast](images/inbox-settings.webp)

- [**Vorschläge**](/settings?s=inbox&find=Suggestions): an oder aus.
- [**Morgendurchlauf**](/settings?s=inbox&find=Morning%20pass): die Uhrzeit.
- [**Nach neuen Aktivitäten suchen**](/settings?s=inbox&find=Check%20for%20new%20activity) ergänzt alle drei Stunden, auch am Wochenende, einen Durchlauf für neue Arbeit. Jeder Durchlauf hat ein eigenes Ausgabenlimit.
- [**E-Mail, Kalender und Besprechungsnotizen**](/settings?s=inbox&find=Mail%2C%20calendar%20and%20meeting%20notes) erlaubt **Erinnerungen**, Auszüge aus diesen Quellen zu verwenden. Das gewählte Modell kann sie erhalten. Beide Schalter sind anfangs ausgeschaltet.
- [**Vorschlagsmodell**](/settings?s=inbox&find=Suggestion%20model): das Hilfsmodell oder eines der Modelle von Custom ([Hilfsmodell wählen](/guide/agents-models#choose-the-helper-model)).
- [**Höchstkosten pro Durchlauf**](/settings?s=inbox&find=Most%20a%20pass%20may%20cost): die Obergrenze.
- [**Jetzt ausführen**](/settings?s=inbox&find=Run%20now): macht die Karten sofort und sagt, was der letzte Durchlauf gefunden hat und was er kostete.
- **Arten**: ein Schalter für jede der vier Arten.
- [**Abgeschlossen**](/settings?s=inbox&find=Acted%20on): wie oft du eine Aufgabe jeder Art abgeschlossen hast, bezogen auf alle angezeigten, und wie viele du als nicht nützlich markiert hast.

## Die Zahl an der Posteingang-Schaltfläche

Eine kleine Zahl an der Ecke der Posteingang-Schaltfläche zählt die Sitzungen, die auf deine Genehmigung oder Antwort warten: auf diesem Computer und auf deinen anderen Computern, die online sind. Ab 99 zeigt sie **99+**. Wenn du mit dem Zeiger auf die Schaltfläche zeigst, liest du „Posteingang: 3 warten auf dich“.

Die Zahl zählt Sitzungen, nicht Einträge; eine Sitzung mit zwei Genehmigungen zählt also einmal. Im Postausgang gehaltene Aufrufe zählen jeweils einzeln dazu. Manche Dinge im Posteingang zählen nicht mit: ein angeforderter Key, ein Browser, der dich braucht, ein Skill, der geprüft werden soll.

## Die Zahl im Browser-Tab

Solange Sitzungen auf dem Computer, den die App zeigt, auf deine Genehmigung oder Antwort warten, beginnt der Titel des Browser-Tabs mit ihrer Anzahl: „(2) Hydor“. Du siehst sie auch aus anderen Tabs, ohne zurückzuwechseln. Eine Sitzung, deren Benachrichtigungen auf **Keine** stehen, wird nicht mitgezählt (siehe [Eine Sitzung oder ein Projekt stummschalten](#mute-a-session-or-a-project)).

## Eine Sitzung oder ein Projekt stummschalten

Eine Sitzung, die stundenlang beschäftigt ist, muss dir nicht jedes Mal Bescheid geben. Das Menü einer Sitzung (⋯, oder das Menü ihrer Zeile in der Seitenleiste) und das Menü eines Projekts (⋯ in seiner Kopfzeile oder auf seiner Überschrift in der Seitenleiste) haben **Benachrichtigungen** mit drei Möglichkeiten:

![Das Menü einer Sitzung bei Benachrichtigungen: Alle, Nur wenn ich gebraucht werde und Keine, mit Häkchen bei Alle](images/inbox-mute.webp)

- **Alle**: jede Benachrichtigung, wie bisher.
- **Nur wenn ich gebraucht werde**: Genehmigungen, Fragen und Fehler kommen durch, „Abgeschlossen“ nicht.
- **Keine**: nichts wird gesendet. Was dich braucht, wartet weiterhin im Posteingang.

**Nur wenn ich gebraucht werde** und **Keine** fragen, für wie lange: **Eine Stunde lang**, **Bis morgen** (die nächste 9 Uhr morgens, mindestens eine Stunde später) oder **Bis ich es ändere**. Ist die Zeit um, geht die Sitzung oder das Projekt von selbst zurück auf **Alle**.

Die Wahl eines Projekts gilt für jede Sitzung darin, und die eigene Wahl einer Sitzung geht vor der ihres Projekts: **Alle** bei einer Sitzung lässt sie neben einem stummgeschalteten Projekt auf Alle. Die Wahl eines Projekts steht auch im Tab **Einstellungen**.

```mermaid
flowchart TD
  A[Eine Sitzung hat dir etwas mitzuteilen] --> B{Hat die Sitzung eine eigene Wahl?}
  B -- ja --> D[Die Wahl der Sitzung gilt]
  B -- nein --> C{Hat ihr Projekt eine Wahl?}
  C -- ja --> E[Die Wahl des Projekts gilt]
  C -- nein --> F[Alle]
  D --> G{Welche Wahl?}
  E --> G
  F --> G
  G -- Alle --> H[Jede Benachrichtigung]
  G -- Nur wenn ich gebraucht werde --> I[Genehmigungen, Fragen und Fehler]
  G -- Keine --> J[Es wird nichts gesendet, und der Posteingang listet weiterhin, was wartet]
```

Eine Sitzung, die nicht auf Alle steht, zeigt in der Seitenleiste neben ihrem Titel eine kleine durchgestrichene Glocke (und eine neben dem Namen eines Projekts), und ihr Menü hakt die Wahl ab.

### Was eine stummgeschaltete Sitzung weiterhin zeigt

- **Der Posteingang**: Was auf dich wartet (Genehmigungen, Fragen, Formulare), bleibt aufgelistet, und die Zahl an der Posteingang-Schaltfläche zählt es weiter mit. Das lässt dir **Keine**: nichts sagt dir Bescheid, und der Posteingang vergisst nichts.
- **Die Zeile der Sitzung**: ihr Statuspunkt und ihre Wartemarkierung, und die Sitzung selbst, wie bisher.
- **Ihre Fehler bei „Nur wenn ich gebraucht werde“** sowie ihre Fragen und Genehmigungen.

### Was nicht mehr angezeigt oder gesendet wird

- **Der ungelesene Punkt** neben dem Titel, auf der Überschrift des Projekts und auf der Projekte-Seite.
- **Die Zahl im Browser-Tab** („(2) Hydor“) und am Symbol der Desktop-App: Eine Sitzung auf **Keine** wird nicht mitgezählt (eine auf **Nur wenn ich gebraucht werde** schon, solange sie auf dich wartet).
- **Die Zahlen im Computer-Umschalter** für Sitzungen, die fertig geworden sind, und für wartende auf **Keine**.
- **Jede Art, dir Bescheid zu geben**: die Karte in der App, der Ton, die Benachrichtigung deines Systems, ein Push auf dein Smartphone, die Benachrichtigung der Desktop-App und die Nachrichten in [Telegram, Discord und Slack](/guide/devices#talk-to-your-agents-from-telegram-discord-slack-and-matrix). Der Chat, der eine Sitzung führt, wenn du dort mit ihr sprichst, bekommt weiterhin, was die Sitzung fragt (eine Genehmigung), denn das ist die Unterhaltung selbst.
- **Eine Benachrichtigung, die ein Agent mit seinem Werkzeug notify_user sendet**, aus einer Sitzung auf **Keine**; auch bei **Nur wenn ich gebraucht werde** entfällt sie, da sie weder ein Fehler noch eine Frage ist.

Eine geplante Aufgabe kann ihre Sitzungen auf **Nur wenn ich gebraucht werde** starten: Das Formular der Aufgabe hat **Benachrichtigungen seiner Sitzungen** (siehe [Benachrichtigungen von einer Aufgabe](/guide/tasks#notifications-from-a-task)). Meldungen von einem anderen Computer folgen dessen eigener Wahl.

## Wie dich die App benachrichtigt

Wenn eine Sitzung fertig ist, fehlschlägt oder dich braucht, benachrichtigt dich die App so, wie es zu deiner Situation passt:

```mermaid
flowchart TD
  A[Eine Sitzung wird fertig, schlägt fehl oder braucht dich] --> B{Siehst du dir diese Sitzung gerade an?}
  B -- ja --> C[Keine Mitteilung]
  B -- nein --> D{Wo ist die App?}
  D -- im Blick --> E[Eine kleine Karte gleitet ein]
  D -- in einem Tab offen, den du nicht ansiehst --> F[Eine Benachrichtigung deines Systems]
  D -- geschlossen oder das Handy in der Tasche --> G[Eine Push-Benachrichtigung]
  D -- eine Desktop-App --> H[Die eigene Benachrichtigung deines Computers]
```

- **Die App ist im Blick**: Eine kleine Karte gleitet am unteren Bildschirmrand ein (auf einem Computer unten rechts).
  - Sie zeigt das Symbol des Agenten mit einem farbigen Punkt (grün bei fertig, bernsteinfarben, wenn sie dich braucht, rot bei Fehler), den Namen der Sitzung und den Status mit dem Anfang der Antwort.
  - Klicke darauf, um die Sitzung zu öffnen, oder auf ✕, um sie zu schließen.
  - Sie verschwindet nach ein paar Sekunden, bleibt aber, solange der Mauszeiger darauf ruht. Eine neuere Mitteilung zur selben Sitzung ersetzt die ältere Karte.
- **Die App ist in einem Tab offen, den du gerade nicht ansiehst**: eine Benachrichtigung deines Systems, sobald du **Dieses Gerät benachrichtigen** eingeschaltet hast.
- **Die App ist geschlossen** oder das Handy steckt in deiner Tasche: eine Push-Benachrichtigung, sobald du auf diesem Gerät **Dieses Gerät benachrichtigen** eingeschaltet hast.
- **Eine Desktop-App (Mac, Windows, Linux)**: die eigene Benachrichtigung deines Computers (auf einem Mac im Benachrichtigungscenter), egal ob das Fenster der App vorn, hinter anderen Fenstern oder geschlossen ist (die App bleibt in der Menüleiste, im Infobereich oder im System-Tray), und auch, wenn die App beim Anmelden gestartet wurde, ohne ihr Fenster zu öffnen.
  - Klicke darauf, um diese Sitzung im Fenster der App zu öffnen. Eine neuere zur selben Sitzung ersetzt die ältere.
  - Die kleinen Karten im Fenster erscheinen nur, wenn dein System die Benachrichtigungen der App nicht anzeigt.

### Die Zahl am Symbol einer Desktop-App

Solange das Fenster nicht im Vordergrund ist (geschlossen, ausgeblendet, minimiert oder hinter einer anderen App), zählt das Symbol der App außerdem die Sitzungen mit neuen Mitteilungen, jede einmal:

- eine Zahl am Dock-Symbol auf einem Mac;
- eine Zahl an der Taskleisten-Schaltfläche unter Windows (solange das Fenster offen ist: Ist es in den Infobereich geschlossen, gibt es keine Taskleisten-Schaltfläche);
- eine Zahl am Starter auf Linux-Desktops, die Zähler anzeigen (etwa das Dock von Ubuntu und KDE).

Sie erscheint auch bei „Bitte nicht stören“ oder aktivem Fokus und verschwindet, sobald du das Fenster nach vorn holst. Auf einem Mac erscheint sie, solange Hydor sein Symbol mit einem Badge versehen darf: **Systemeinstellungen → Mitteilungen → Hydor → Symbol der App mit Badge** (standardmäßig an, sobald du die Benachrichtigungen von Hydor erlaubst).

### Wann du keine Mitteilung bekommst

Zu der Sitzung, die du gerade ansiehst, bekommst du keine Mitteilung. Eine Sitzung ist erst dann fertig, wenn nichts mehr läuft, was sie gestartet hat: Solange ihre Hintergrundaufgaben (ein Befehl wie ein Dev-Server, ein Monitor), ihre Subagenten oder die von ihr gestarteten Jobs (mit dem Befehl `job` oder ein Lauf in Experimente) noch arbeiten, wartet die Mitteilung und kommt, sobald sie enden.

- Eine zurückgestellte Sitzung, die dich braucht, kommt sofort aus der Zurückstellung zurück.
- Im Freihändig-Modus sagt die App außerdem laut, wenn die Sitzung, der sie folgt, fertig wird oder dich braucht ([Dokumente, Bilder, Videos und Sprache](/guide/documents-voice)).

## Was jede Benachrichtigung sagt

Der Titel einer Benachrichtigung ist der Name der Sitzung (gekürzt, wenn er lang ist). Der Text sagt, was passiert ist:

- **Abgeschlossen**, danach der Anfang der letzten Antwort des Agents. Sie kommt nach einem Durchgang, der mindestens zehn Sekunden gedauert hat, damit ein kurzes Hin und Her still bleibt.
- Wenn die Sitzung dich braucht, was sie braucht:
  - bei einer einfachen Ja-oder-Nein-Genehmigung, was der Agent tun will, mit seiner ersten Zeile („Befehl ausführen: npm test“);
  - sonst „Braucht deine Genehmigung“ oder „Hat eine Frage an dich“;
  - bei ihrem Browser, was der Browser braucht: „Braucht dich im Browser: …“, „Vor dem Bezahlen angehalten: …“, „Bittet darum, … zu öffnen“ oder „Die Seite fragt: …“;
  - bei einer Sitzung in VS Code oder in einem Terminal „Wartet in VS Code auf dich“, nur gesendet, wenn sie eine Minute später immer noch wartet (du sitzt wahrscheinlich direkt davor);
  - bei einem Aufruf, der im Postausgang festgehalten wird, „Wartet im Postausgang auf dein OK:“, das Konto und das Tool sowie an wen er geht. Ein Tippen darauf öffnet den Posteingang.
- **Fehlgeschlagen**, danach der Fehler.

### Benachrichtigungen zu einem Ziel

Eine Sitzung, die an einem Ziel arbeitet, sendet für alles, was dich braucht oder sie beendet, jeweils eine Benachrichtigung, statt nach jeder Runde ein „Abgeschlossen“ ([Ziele](/guide/goals)). „Abgeschlossen“-Benachrichtigungen werden nur zurückgehalten, solange das Ziel in Arbeit ist, nicht, während es auf dich wartet.

- „Die Prüfungen des Ziels warten auf dich“, wenn der Agent die Prüfungen vorgeschlagen hat und auf dein **Starten** wartet, und „Eine Prüfung konnte nicht ausgeführt werden: …“, mit Angabe, welche und warum, wenn beim Drücken von **Starten** eine Prüfung gefunden wurde, die nicht ausgeführt werden kann.
- Die Frage des Agenten, wenn er fragt, welchen Weg er als Nächstes einschlagen soll; „Das Ziel braucht dich: …“, wenn es bei etwas feststeckt, das nur du geben kannst; und „Das Ziel braucht dich: ist „…“ erfüllt?“, bei einer Prüfung, die nur du bestätigen kannst.
- „Das Ziel wartet: Die Warteschlange der Sitzung ist pausiert: Drücke dort auf „Fortsetzen““, wenn Nachrichten in einer angehaltenen Warteschlange warten.
- „Ziel am Limit gestoppt: …“, mit dem Limit („Es hat seine 12 Runden verbraucht“, „Es hat 10,00 $ von seinen 10,00 $ ausgegeben“).
- „Ziel erreicht: …“, mit dem Ziel.
- „Das Ziel wurde nicht gesetzt: …“, wenn eine Sitzung, die du mit **Ziel** gestartet hast, es nicht bekommen konnte (ein Hydor-Subagent, Plan-Modus, keine Nachricht, die als Ziel dienen kann).
- „Ziel pausiert: …“ mit dem Grund. Diese pausieren mit einer Benachrichtigung:
  - die Nachricht konnte nicht gesendet werden;
  - die Dateien konnten nicht gespeichert werden (vor dem Messen, vor den Prüfungen einer Runde oder vor dem Zurücksetzen: „… daher wurde Runde 4 nicht rückgängig gemacht. Mit „Fortsetzen“ wird die Runde erneut geprüft.“);
  - das Zurücksetzen der Dateien einer Runde wurde nicht abgeschlossen („Das Zurücksetzen der Dateien von Runde 4 wurde nicht abgeschlossen, daher sind die Dateien möglicherweise nur teilweise zurückgesetzt. Alles, was im Ordner war, ist gespeichert: „Trotzdem behalten …“ bei Runde 4 holt es zurück. „Fortsetzen“ macht mit den Dateien so, wie sie sind, weiter.“);
  - eine Runde konnte nicht geprüft werden, weil die Sitzung im Ordner weiterarbeitete, während ihre Prüfungen liefen, dreimal hintereinander („Runde 4 konnte nicht geprüft werden: … Mit „Fortsetzen“ wird die Runde erneut geprüft.“);
  - eine Prüfung, die erfüllt war, kann nicht mehr ausgeführt werden („„Tests bestehen“ konnte nicht ausgeführt werden: …“);
  - die abschließende Prüfung konnte nicht ausgeführt werden („Der Prüfer war nicht erreichbar, daher wurde die abschließende Prüfung nicht ausgeführt. Mit „Fortsetzen“ erneut versuchen.“);
  - der Agent hat das Nutzungslimit seines Tarifs erreicht und die App führt ihn nicht von selbst weiter;
  - ein Neustart der App hat den Durchgang des Agenten ein zweites Mal abgebrochen;
  - die App wurde neu gestartet, während eine Nachricht der Schleife gerade rausging, und ein erneutes Senden half nicht („Die Nachricht der Schleife hat den Agenten nicht erreicht …“).
- Eine Pause, die du selbst auslöst, eine nach dem Stoppen des Agenten („Du hast den Agenten gestoppt.“) und eine nach einem fehlgeschlagenen Durchgang, erscheint in der Leiste ohne Benachrichtigung.

### Weitere Benachrichtigungen

Eine [Beobachtung aus deinem eigenen Browsen](/guide/web#tell-me-when) sagt in einem Satz unter dem Titel der Seite, was sich auf der Seite geändert hat; ein Druck darauf öffnet deine Beobachtungen.

Der Lauf einer Geplanten Aufgabe sagt, wie er verlaufen ist, in einer Zeile, die der Agent geschrieben hat. Ein Lauf ohne Neuigkeiten bleibt still, ein fehlgeschlagener Lauf meldet sich immer, ein blockierter Lauf lautet „Blockiert: …“, und eine Aufgabe, die nach mehreren Fehlschlägen in Folge pausiert wurde, sagt das ebenfalls ([Geplante Aufgaben](/guide/tasks)).

Benachrichtigungen von deinen anderen Computern kommen über diesen einen an, sodass ein Gerät von allen hört: Der Text der Benachrichtigung beginnt mit dem Namen des Computers, und die Karte in der App sagt „auf“ diesem Computer.

## Benachrichtigungen für dieses Gerät aktivieren

[Einstellungen → App → Benachrichtigungen](/settings?s=notifications) hat in der Gruppe **Dieses Gerät** zwei Schalter, die auf jedem Gerät (jedem Browser) für sich gesetzt werden, und einen Test.

![Einstellungen → App → Benachrichtigungen: Dieses Gerät benachrichtigen und Ton in der Gruppe Dieses Gerät](images/inbox-notifications.webp)

### Die zwei Schalter und der Test

- [**Dieses Gerät benachrichtigen**](/settings?s=notifications&find=Notify%20this%20device): eine Benachrichtigung, wenn eine Sitzung abgeschlossen wird, fehlschlägt oder deine Antwort braucht, auch bei geschlossener App.
  - Beim Einschalten fragt der Browser nach der Erlaubnis, Benachrichtigungen anzuzeigen. Jedes Gerät schaltet sie für sich ein: dein Handy und dein Computer getrennt.
  - In einer Desktop-App (Mac, Windows, Linux) ist sie immer eingeschaltet: Die Benachrichtigungen kommen als Mac-, Windows- oder Desktop-Benachrichtigungen, solange die App läuft, auch bei geschlossenem Fenster.
  - Auf einem Mac fragt macOS einmal, ob Hydor Benachrichtigungen senden darf: Erlaube es und wähle unter **Systemeinstellungen → Mitteilungen → Hydor**, wie sie angezeigt werden.
  - Wenn das System sie nicht anzeigt, sagt die Zeile das, und in der Zwischenzeit erscheinen sie in der App. Ihr **(i)** sagt, wo du sie erlaubst (unter Windows **Einstellungen → System → Benachrichtigungen**).
  - Schalte den Schalter ein, um sie zu erlauben: Die Systemeinstellungen öffnen sich bei den Benachrichtigungen von Hydor (unter Windows Einstellungen → System → Benachrichtigungen), und wenn du zur App zurückkehrst, zeigt eine Testbenachrichtigung, dass sie funktionieren.
- [**Ton**](/settings?s=notifications&find=Sound): ein kurzer Klang bei jeder Benachrichtigung, solange die App geöffnet ist, steigend, wenn eine Sitzung abgeschlossen wird, und fallend, wenn sie dich braucht oder fehlgeschlagen ist. Zuerst ausgeschaltet; beim Einschalten wird der Klang einmal abgespielt. In einer Desktop-App wird der Klang nur bei Benachrichtigungen abgespielt, die die App in ihrem Fenster anzeigt; die Benachrichtigungen des Systems machen ihren eigenen Ton.
- [**Testbenachrichtigung senden**](/settings?s=notifications&find=Send%20a%20test) (die Zeile **Ausprobieren**, sichtbar, sobald **Dieses Gerät benachrichtigen** eingeschaltet ist): sendet eine Benachrichtigung an jedes Gerät, das Benachrichtigungen eingeschaltet hat.
  - Sie lautet „Benachrichtigungen funktionieren auf diesem Gerät.“ und erscheint, wenn die App nicht im Blick ist, wechsle also von ihr weg, um sie zu sehen.
  - Eine Meldung sagt dir, an wie viele Geräte sie gesendet wurde, oder „Kein Gerät hat sie erhalten.“
  - In einer Desktop-App wird **Ausprobieren** von Anfang an angezeigt: **Testbenachrichtigung senden** zeigt sofort eine Benachrichtigung auf diesem Computer, auch wenn die App im Vordergrund ist. Wenn das System sie nicht anzeigt, lautet die Meldung „Sie wurde nicht angezeigt. Erlaube Benachrichtigungen für Hydor in den Einstellungen des Systems.“

### Auf einem Handy

So richtest du es auf einem Handy ein:

1. Öffne die App auf dem Smartphone. Sie muss dafür über HTTPS bereitgestellt werden: [Einstellungen → App → Auf dem Smartphone nutzen](/settings?s=phone) erledigt das privat mit Tailscale, und sein QR-Code öffnet die App auf dem Smartphone bei den folgenden Schritten ([Auf dem Smartphone mit Tailscale nutzen](/guide/devices#use-it-on-your-phone-with-tailscale)).
2. Füge die App auf einem iPhone oder iPad zuerst zu deinem Home-Bildschirm hinzu (**Teilen** → **Zum Home-Bildschirm hinzufügen**) und öffne sie von dort. Bis dahin sagt die Einstellung das und lässt sich nicht einschalten.
3. Öffne **Einstellungen → App → Benachrichtigungen** und schalte **Dieses Gerät benachrichtigen** ein. Erlaube Benachrichtigungen, wenn das Smartphone fragt.
4. Tippe auf **Testbenachrichtigung senden** und verlasse dann die App, um zu sehen, wie sie ankommt.

Wenn die Einstellung sagt, Benachrichtigungen seien „In den Browsereinstellungen für diese Website blockiert“, erlaube sie zuerst in den Einstellungen des Browsers für die Adresse der App und schalte sie dann ein. Wenn dort steht „Dieser Browser kann hier keine Benachrichtigungen empfangen“, kann der Browser sie unter dieser Adresse nicht annehmen, oft weil die App über einfaches HTTP statt HTTPS geöffnet wird.

Wenn der Schalter eines Tages wieder aus ist, hat der Push-Dienst des Browsers dieses Gerät verworfen: Schalte ihn erneut ein. Wenn ein Smartphone ausgeschaltet oder offline ist, wartet eine Benachrichtigung bis zu einen Tag auf es. Eine neuere Benachrichtigung zur selben Sitzung ersetzt auf dem Gerät eine ältere.

Um sie zu beenden, schalte **Dieses Gerät benachrichtigen** auf diesem Gerät aus.

## Über die Benachrichtigung genehmigen oder ablehnen

Wenn eine Sitzung auf eine einfache Ja-oder-Nein-Genehmigung wartet (ein Befehl, eine Dateiänderung oder ein Tool; keine Frage, kein Formular und kein Plan), hat ihre Benachrichtigung zwei Buttons mit den Worten der Karte selbst, etwa **Erlauben** und **Ablehnen**, sofern der Browser Buttons in Benachrichtigungen anzeigt.

- Die Benachrichtigung zu einem Ausgabe-Checkpoint hat **Weiterlaufen** und **Stoppen**; in einer verknüpften Chat-App zeigt sie alle vier Buttons.
- Tippe auf einen, um zu antworten, ohne die App zu öffnen. Eine leise Benachrichtigung bestätigt es, etwa „Erlauben: Befehl ausführen“.
- Wenn die Antwort nicht durchgeht (der Browser wurde abgemeldet oder du hast schon anderswo geantwortet), öffnet sich die Sitzung, damit du dort antworten kannst.
- Tippe auf die Benachrichtigung selbst, um die Sitzung zu öffnen, und zwar in einem bereits geöffneten Fenster der App, falls es eines gibt.
- Die Benachrichtigungen einer Desktop-App haben keine Buttons: Klicke auf eine, um die Sitzung zu öffnen, und antworte dort.
- Ein Aufruf, der im Postausgang festgehalten wird, hat ebenfalls keine Buttons, damit du zuerst liest, was hinausginge: Tippe auf die Benachrichtigung und sende ihn aus dem Posteingang.

Genehmigungen von deinen anderen Computern lassen sich auf dieselbe Weise beantworten: Die Antwort geht über diesen Computer an jenen.

## Einen Agenten fragen

Agents können lesen, was auf dich wartet, und eine Testbenachrichtigung senden. Sie können die Genehmigungen anderer Sitzungen nicht für dich beantworten. Ein paar Dinge zum Ausprobieren:

- „Welche Fragen und Freigaben stehen in meinem Projekt Abschlussarbeit noch aus?“
- „Welche Sitzungen fragen mich nach einem Key, und wofür?“
- „Was wartet in meinem Postausgang? Lies mir die E-Mails vor, bevor ich sie sende.“
- „Fasse in je einer Zeile zusammen, was jede wartende Sitzung von mir braucht.“
- „Sende eine Testbenachrichtigung, damit ich prüfen kann, ob mein Smartphone sie erhält.“
- „Schalte diese Sitzung für eine Stunde stumm, sag mir aber Bescheid, wenn sie mich braucht.“ oder „Schalte die Benachrichtigungen für mein Projekt Dissertation bis morgen aus.“
- „Bei welchen meiner Sitzungen und Projekte sind die Benachrichtigungen heruntergedreht?“
- „Schalte die Vorschläge in meinem Posteingang ein und lass jetzt einen Durchlauf laufen.“
- „Welche vorgeschlagenen Aufgaben habe ich diese Woche abgeschlossen, und was braucht noch meine Aufmerksamkeit?“
- „Ist eine Sitzung an einem Ausgabe-Checkpoint angehalten?“

- "Prüfe Tauris Mitteilungsstatus, ohne Erlaubnis anzufordern, und erkläre, wie ich selbst einen Test senden kann."

Ein iPad im Desktop-Websitemodus erhält denselben Hinweis zur Installation auf dem Home-Bildschirm. Eine installierte App wird am Standalone-Anzeigemodus oder an Safaris Home-Bildschirm-Kennzeichen erkannt.

- Warum braucht mein iPad für Mitteilungen die App auf dem Home-Bildschirm?
