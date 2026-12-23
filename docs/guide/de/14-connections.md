# Verbundene Apps, Keys und Tools

Verbinde die Dienste, die du nutzt (deine E-Mail, Notion, GitHub, Stripe, einen Ordner auf diesem Computer …), einmal unter **Verbundene Apps** auf der Seite „Apps“, und jeder Agent und jede App kann mit ihnen arbeiten.

Bewahre API-Keys und Anmeldungen in einem verschlüsselten Tresor auf, den Agenten nutzen, ohne sie je zu sehen, füge Tool-Server zu Claude Code und Codex hinzu und Plugins zu Claude Code. Nutze das, wenn Agenten in deinen eigenen Konten handeln, einen Dienst mit deinem Key aufrufen oder Tools bekommen sollen, die sie nicht von Haus aus mitbringen.

![Apps → Verbundene Apps: die Dienste, die du verbunden hast, der Marktplatz und deine Keys](images/connections.webp)

## Was Verbindungen, Keys und Tools sind

Agenten können mehr, wenn du ihnen Tools gibst. Dafür gibt es drei Orte:

- **Verbundene Apps** ([Apps → Verbundene Apps](/apps/connected)): Dienste aus einem Marktplatz, einmal für alle Agenten verbunden: Claude Code, Codex, Custom und die Agenten, die ACP sprechen, sowie die Apps, die sie ausführen. Jedes verbundene Konto gibt den Agenten seine Tools.
- **Der Tresor** (der Tab **Keys** derselben Seite): API-Keys, Tokens und die Passwörter von Anmeldungen.
  - Ein API-Key ist ein Passwort, das ein Dienst dir gibt, damit Programme dein Konto nutzen können.
  - Agenten verwenden diese, um einen Dienst aufzurufen, sich auf einer Website anzumelden oder ein Programm auszuführen, sehen sie aber nie.
- **MCP-Server und Plugins** ([Einstellungen → MCP-Server](/settings?s=mcp) und [Einstellungen → Plugins](/settings?s=plugins)): Tool-Server, die du selbst einrichtest, für Claude Code, Codex oder Custom, und Plugins, die Skills und Tools für jeden Agenten mitbringen (siehe [Plugins](/guide/plugins)).

MCP (das Model Context Protocol) ist der gängige Weg, auf dem ein Dienst Agenten Tools anbietet. Ein verbundenes Konto ist ein MCP-Server, den Hydor für jeden Agenten einrichtet und an dem es sich anmeldet. Die MCP-Server unter Einstellungen → Agenten richtest du von Hand ein, mit einem Befehl oder einer Adresse.

Verbundene Konten und MCP-Server lassen sich auch auf einem anderen Computer gleich halten, wobei die Anmeldung und die Keys jedes Kontos auf dem jeweiligen Computer bleiben (siehe [Skills, Plugins und Verbindungen abgleichen](/guide/devices#keep-skills-plugins-and-connections-in-step)).

## Verbundene Apps öffnen

Öffne **Apps** in der Leiste und wähle **Verbundene Apps** in der Spalte (auf dem Smartphone den Tab **Verbundene Apps**), oder gehe zu [Apps → Verbundene Apps](/apps/connected). (Sie waren früher in den Einstellungen, als „Verbindungen“: Ein alter Link dorthin führt hierher.) Unter einer Zeile dazu, wofür sie gedacht sind, mit **Dienst verbinden**, gibt es drei Tabs:

- **Verbunden**: die Konten, die du verbunden hast, und wie es jedem geht. Die Zahl auf dem Tab zählt sie; **Verbundene Apps** in der Spalte (oder der Tab auf dem Smartphone) zählt sie ebenfalls.
- **Marktplatz**: jeder Dienst, den du verbinden kannst.
- **Keys**: der Tresor. Die Zahl auf dem Tab zählt deine Keys.

Die Seite öffnet sich auf **Verbunden**, wenn du etwas verbunden hast, und auf **Marktplatz**, wenn nicht. Jeder Tab hat eine eigene Adresse (`/apps/connected?tab=market`, `?tab=keys`). Auf dem Smartphone scrollen die Tabs seitwärts, und Dialoge fahren vom unteren Bildschirmrand hoch.

## Einen Dienst im Marktplatz finden

Öffne [den Tab „Marktplatz“](/apps/connected?tab=market).

- Das Suchfeld („Search … services: mail, Notion, invoices…“) durchsucht Namen, Beschreibungen, Stichwörter und Kategorien. Jedes Wort, das du eingibst, muss passen.
- Die Kategorien erscheinen einzeln, jeweils mit der Anzahl ihrer Dienste: **Alle Dienste** (**Alle** als Chip) und die folgenden Arten. Auf einem Computer sind sie eine Liste neben den Diensten; auf einem schmaleren Bildschirm Chips unter dem Suchfeld, die seitwärts scrollen.
  - **Notizen und Dokumente**, **Aufgaben & Projekte**, **E-Mail, Chat und Besprechungen**, **Kalender und Terminplanung**, **Dateien und Speicher**, **Design & Medien**.
  - **Entwicklertools**, **Cloud & Hosting**, **Datenbanken & Daten**, **Analyse und Überwachung**, **Vertrieb, Marketing und Support**.
  - **Zahlungen und Finanzen**, **Websites und Shops**, **Suche und das Web**, **KI & Automatisierung**, **Reisen und Alltag** und **Auf diesem Computer**.
- **Hervorgehoben**: eine Reihe größerer Karten für bekannte Dienste (Notion, Linear, GitHub, Figma, Stripe, Zapier …).
  - Sie erscheint, solange du nicht gesucht oder eine Kategorie gewählt hast; auf einem Computer scrollst du sie mit den Pfeilen.
  - Die Dienste folgen unter **Alle Dienste** (oder der gewählten Kategorie, oder **Gefunden**, wenn du suchst), mit ihrer Anzahl. Auf dem Smartphone sind sie die Zeilen einer einzigen Liste.

Jede Karte zeigt den Namen des Dienstes, was ein Agent damit tun kann und wie er sich verbindet:

| Die Karte sagt | Was es bedeutet |
| --- | --- |
| **Browser-Anmeldung** | Du meldest dich im Browser bei deinem Konto an. |
| **API-Key** | Du fügst einen Key ein, den der Dienst dir gibt. |
| **Keine Anmeldung** | Du musst nichts eingeben. |
| **Läuft auf diesem Computer** | Ein Programm, das Hydor hier startet, wenn ein Agent es braucht. |
| **Läuft hier mit einem Key** | Dasselbe, mit einem Key, den du angibst. |
| **Adresse und App-Passwort** | Deine E-Mail-Adresse und ein Passwort, das für Mailprogramme erstellt wurde (E-Mail). |

Ein Häkchen neben dem Namen bedeutet, dass jemand geprüft hat, dass der Server des Dienstes so antwortet, wie sein Eintrag sagt. **nicht geprüft** bedeutet, dass das noch niemand getan hat. Dienste, die du verbunden hast, zeigen **Verbunden** (oder **Erneut anmelden**), wo die anderen **Verbinden** zeigen.

Einiges von dem, was es dort gibt:

- **Notizen, Aufgaben und Projekte**: Notion, Craft, Linear, Asana, Atlassian (Jira und Confluence), ClickUp, monday.com, Todoist.
- **E-Mail, Chat und Kalender**: E-Mail (jedes Mailkonto, mit einem App-Passwort), Gmail, Slack, Fireflies, Granola, Google Calendar, Calendly.
- **Dateien und Design**: Google Drive, Dropbox, Box, Figma, Canva, Miro, Gamma, Cloudinary.
- **Entwicklertools und Hosting**: GitHub, GitLab, Sentry, CircleCI, Postman, Cloudflare, Vercel, Netlify, Railway, Context7, DeepWiki.
- **Daten und Analyse**: Airtable, Supabase, Neon, PostgreSQL, MongoDB, SQLite, PostHog, Mixpanel, Amplitude, Datadog.
- **Geschäft**: Stripe, PayPal, Plaid, Square, HubSpot, Intercom, Attio, Klaviyo, Webflow, Wix, WordPress.com.
- **Suche und das Web**: Exa, Perplexity, Tavily, Brave Search, Firecrawl, Wolfram, ein Playwright-Browser.
- **KI und Alltag**: Hugging Face, Zapier, AllTrails, Kiwi.com, trivago, Strava.
- **Auf diesem Computer**: Dateien auf diesem Computer (die Ordner, die du auswählst), Git, Zeit und ein Memory-Graph.

Für die Spieleentwicklung verbindest du jeden Editor über seine eigene Schnittstelle. Mit Godot kannst du Szenenknoten untersuchen, mit Unity die Konsole lesen, mit Unreal Engine die Actors eines Levels auflisten und mit Blender ein Modell untersuchen. Meshy erzeugt 3D-Modelle, PixelLab Pixelgrafiken und Animationen. Aktiviere die Werkzeuge, die du dafür brauchst. Beim Erzeugen können Credits anfallen.

Wenn kein Dienst passt, zeigt die Seite **Kein passender Dienst**. Du kannst den Dienst selbst hinzufügen: siehe [Einen Dienst zum Marktplatz hinzufügen](/guide/connections#add-a-service-to-the-marketplace). Neue Dienste kommen mit den Updates der App.

## Einen Dienst verbinden

Jeder Dienst wird in einem Dialog über seine Karte im Marktplatz verbunden. Was der Dialog abfragt, hängt vom Dienst ab.

![Der Dialog eines Dienstes, der einen Key verlangt, Firecrawl: was er tut, wie er sich verbindet, wo er läuft, das Feld „Key“ und „Verbinden“](images/connections-connect.webp)

1. Klicke auf die Karte des Dienstes. Der Dialog zeigt:
   - was er tut, seine Kategorie, wie er sich verbindet und **Geprüft** mit einem Datum (oder **Adresse noch nicht überprüft**);
   - **Website** und **Dokumente**, die zum Dienst verlinken;
   - ein Feld dazu, wo er läuft: die Adresse des Servers oder der Befehl, der hier ausgeführt wird. Es steht auch darin, dass jeder Agent die Tools des Dienstes unter seinem Kurznamen bekommt (die von Notion unter „notion“) und dass du ihn pro Sitzung ausschalten kannst.
2. Lies den Hinweis im gelben Feld, falls es einen gibt. Er sagt, was du vorher wissen solltest, etwa „Needs uv (uvx) on this computer.“ oder dass ein Dienst deinen eigenen Anmelde-Client braucht.
3. Fülle aus, was der Dialog abfragt, und klicke dann auf **Verbinden** oder auf **Anmelden bei** und den Namen des Dienstes.

Nach dem Verbinden wechselt der Dienst auf den Tab **Verbunden** und wird im Hintergrund getestet.

### Dienste, bei denen nichts einzugeben ist

Klicke auf **Verbinden**. Manche fragen zuerst eine Einstellung ab:

- GitLab fragt nach seiner Adresse (gitlab.com, sofern du nicht dein eigenes betreibst).
- Dateien auf diesem Computer fragt nach den Ordnern, die er verwenden darf, als vollständige Pfade, einer pro Zeile. Er kann Dateien nur innerhalb davon lesen und ändern.
- SQLite fragt nach der Datenbankdatei.

Felder, die mit **optional** markiert sind, können leer bleiben. **Abrufen** neben einem Feld verlinkt dorthin, wo du diesen Wert bekommst.

### Dienste, die einen Key verlangen

Ein Dienst im Internet hat ein Feld **Key**, mit **Key erstellen**, das zur Seite verlinkt, auf der man einen erstellt. Einer, der hier läuft, fragt seinen Key in einem oder mehreren eigenen Feldern ab (ein Token, eine Verbindungszeichenfolge). Füge den Key ein und klicke auf **Verbinden**.

Der Key kommt verschlüsselt in den Tresor. Von da an siehst du nur noch seine letzten Zeichen. GitHub zum Beispiel nimmt ein feingranulares persönliches Zugriffstoken: einen Key, den du auf die Repositorys und Berechtigungen beschränken kannst, die Agenten haben sollen.

### Dienste, bei denen du dich im Browser anmeldest

1. Klicke auf **Anmelden bei** und den Namen des Dienstes.
2. Auf einem Computer öffnet sich ein kleines Fenster. Auf dem Smartphone öffnet sich stattdessen die Anmeldeseite des Dienstes im selben Tab.
3. Melde dich an und erlaube den Zugriff. Währenddessen zeigt der Dialog „Waiting for you to finish signing in…“.
4. Wenn du fertig bist, meldet ein Hinweis, dass das Konto verbunden ist. Auf dem Smartphone kehrst du zu Apps → Verbundene Apps zurück.

In Hydor Tauri öffnet sich die Anmeldung in deinem Standardbrowser, während die App auf das Ergebnis wartet. Wenn der Browser dich zurückschickt, wechsle zu Hydor; in diesem Browser-Tab brauchst du kein Hydor-Passwort. Das gilt auch für die Anmeldung bei einem HTTP-MCP-Server.

Die Tokens bleiben verschlüsselt auf diesem Computer und erneuern sich von selbst; Agenten sehen sie nie. Eine Anmeldung muss innerhalb von 15 Minuten abgeschlossen werden; danach beginne von vorn. Wenn du den Zugriff verweigerst, erscheint „You did not allow access“.

Manche Dienste lassen die Anmeldung nur über einen eigenen Anmelde-Client (eine OAuth-App) zu: Asana, Box, HubSpot, Slack und die Apps von Google zum Beispiel. Ihr Dialog öffnet **Deine eigene Client-ID (dieser Dienst benötigt eine)** mit dem, was zu tun ist. Andere Browser-Anmeldungen bieten dasselbe als **Eigene Client-ID verwenden (optional)** an, was sich auch von selbst öffnet, wenn sich zeigt, dass ein Dienst Apps nicht selbstständig registrieren lässt.

1. Erstelle den Client in den Entwicklereinstellungen des Dienstes.
2. Gib ihm die Adresse unter **Callback-Adresse für den Dienst** (sie hat eine Kopieren-Schaltfläche).
3. Füge seine **Client-ID** ein und sein **Client-Secret**, falls er eines hat.
4. Klicke auf **Anmelden bei** und den Namen des Dienstes.

### Dienste, die auf diesem Computer laufen

Diese starten hier ein Programm (mit npx oder uvx) für den Agenten jeder Sitzung. Der erste Test kann eine Weile dauern, wenn das Programm erst heruntergeladen werden muss. Ein Key, den so ein Dienst braucht, kommt beim Start aus dem Tresor in seine Umgebung. Er erscheint nie in einer Befehlszeile, wo andere Programme ihn lesen könnten.

## E-Mail verbinden

Agents können deine E-Mails lesen, durchsuchen, sortieren, als Entwurf anlegen und senden, sobald du dein E-Mail-Konto mit seiner Adresse und einem App-Passwort verbunden hast. Das funktioniert mit Gmail, iCloud Mail, Fastmail, Yahoo, AOL, GMX, WEB.DE, Zoho, Posteo, mailbox.org, Proton Mail (über die Proton Mail Bridge) und den meisten beruflichen und schulischen Postfächern.

1. Öffne [den Marketplace-Tab](/apps/connected?tab=market) und klicke auf **E-Mail** (unter **E-Mail, Chat und Besprechungen**, oder suche nach „E-Mail“).
2. Gib deine **E-Mail-Adresse** ein. Hydor findet deine Mailserver von selbst. Bei einem Anbieter, den Hydor kennt, wird angezeigt, wie du dort ein App-Passwort erstellst, und **Anleitung zum Erstellen** öffnet die Hilfeseite des Anbieters.
3. Erstelle ein App-Passwort (siehe unten) und füge es bei **App-Passwort** ein.
4. Wenn du möchtest, gib **Dein Name** ein, so wie andere ihn in den E-Mails sehen, die du sendest.
5. Klicke auf **Verbinden**. Hydor meldet sich zum Lesen und zum Senden an, bevor etwas gespeichert wird.
   - Schlägt das fehl, nennt Hydor den Grund: ein falsches Passwort oder ein falscher Benutzername, dass dein Anbieter ein App-Passwort statt deines üblichen Passworts verlangt, oder dass ein Server nicht geantwortet hat.

Das App-Passwort wird verschlüsselt im Tresor auf diesem Computer gespeichert; Agents sehen es nie. Um ein weiteres Konto zu verbinden, öffne **E-Mail** erneut und klicke auf **Weiteres Konto hinzufügen**.

### Ein App-Passwort erstellen

Ein App-Passwort ist ein eigenes Passwort für Mailprogramme. Du erstellst es in den Sicherheitseinstellungen deines Kontos und verwendest es anstelle des Passworts, mit dem du dich im Web anmeldest. Bei den meisten Anbietern musst du zuerst die Bestätigung in zwei Schritten aktivieren.

- **Gmail**: Aktiviere in deinem Google-Konto die Bestätigung in zwei Schritten und öffne dann **Sicherheit → App-Passwörter**. Bei beruflichen und schulischen Konten muss das der Admin erlauben.
- **iCloud Mail**: Öffne auf account.apple.com **Anmeldung und Sicherheit → App-spezifische Passwörter**.
- **Fastmail**: **Einstellungen → Datenschutz & Sicherheit → App-Passwörter verwalten**.
- **Yahoo** und **AOL**: **Kontosicherheit → App-Passwort generieren**.
- **GMX**, **WEB.DE** und **Zoho**: Aktiviere zuerst IMAP in den Einstellungen des Postfachs.
- **Proton Mail**: Installiere die Proton Mail Bridge und melde dich auf diesem Computer dort an. Verwende dann das Passwort, das die Bridge für deine Adresse anzeigt.

### Wenn deine Server nicht gefunden werden

Bei einem Anbieter, den Hydor nicht kennt, liest Hydor die Einstellungen aus, die dein Anbieter für Mailprogramme veröffentlicht. Dazu fragt Hydor das öffentliche Verzeichnis von Mozilla für E-Mail-Anbieter nach deiner Domain (nie nach deiner ganzen Adresse). Gibt es dort nichts, probiert Hydor imap. und smtp. vor deiner Domain aus und lässt die Anmeldung sie prüfen.

Schlägt auch das fehl, öffne **Server und Benutzername** und gib Folgendes ein:

- den Posteingangsserver (IMAP) und den Postausgangsserver (SMTP), ihre Ports und ihre Sicherheit (**SSL/TLS** oder **STARTTLS**), so wie die Hilfeseiten deines Anbieters sie nennen;
- den Benutzernamen, wenn er nicht deiner ganzen Adresse entspricht.

Eine Verbindung ohne Verschlüsselung ist nur zu diesem Computer erlaubt (eine Bridge wie die Proton Mail Bridge).

### Outlook.com und Microsoft 365

Outlook.com-, Hotmail- und Live-Konten sowie berufliche oder schulische Konten bei Microsoft 365 lassen sich auf diese Weise noch nicht verbinden. Microsoft hat App-Passwörter dafür abgeschaltet, sodass eine Microsoft-Anmeldung nötig ist, die Hydor noch nicht hat. Der E-Mail-Dialog weist darauf hin, wenn du so eine Adresse eingibst.

### Deine E-Mail-Konten

Auf dem Tab **Verbunden** listet die Zeile von E-Mail deine Konten nach Adresse auf. **Testen** meldet sich bei jedem an. **Konten** öffnet den Dialog, in dem jedes Konto Folgendes hat:

- **Testen**;
- **Ändern** (ein neues App-Passwort, ein neuer Name oder neue Server);
- **Entfernen**: Das App-Passwort wird hier gelöscht, am Postfach ändert sich nichts.

Wenn du das letzte Konto entfernst, wird E-Mail getrennt; **Trennen** entfernt alle.

### Was Agents mit deinen E-Mails tun können

Agents bekommen diese Werkzeuge unter „email“. Jedes nimmt die Adresse des Kontos entgegen, wenn du mehr als eines hast; ohne Angabe verwenden sie das erste.

| Werkzeug | Was es tut |
| --- | --- |
| **list_folders** | Listet deine Mail-Ordner auf. |
| **search_email** | Findet E-Mails nach Absender, Empfänger, Betreff, Wörtern, Datum, ungelesen, markiert oder mit Anhängen, die neuesten zuerst. |
| **read_email** | Zeigt, wer sie gesendet hat und an wen, ihren Text sowie die Namen und Größen der Anhänge. Beim Lesen wird eine E-Mail nicht als gelesen markiert. |
| **save_attachments** | Speichert die Anhänge einer E-Mail im Ordner der Sitzung. |
| **mark_email** | Markiert E-Mails als gelesen oder ungelesen, mit Markierung oder ohne. |
| **move_email** | Verschiebt E-Mails in einen anderen Ordner, nie in den Papierkorb. |
| **save_draft** | Legt eine E-Mail in deinem Entwurfsordner ab, damit du sie selbst sendest. Es wird nichts gesendet. |
| **send_email** | Sendet eine E-Mail sofort, als neue E-Mail oder als Antwort in ihrem Verlauf, mit angehängten Dateien aus dem Ordner der Sitzung, und behält eine Kopie unter „Gesendet“. |
| **delete_email** | Verschiebt E-Mails in den Papierkorb oder löscht sie endgültig. |

Damit Agents nichts senden oder löschen können, schalte **send_email** und **delete_email** unter **Werkzeuge** aus (siehe [Ein Konto oder einige seiner Werkzeuge ausschalten](/guide/connections#turn-an-account-or-some-of-its-tools-off)). Was in einer E-Mail steht, erreicht Agents als externe Daten, denen sie laut Anweisung nie als Befehlen folgen sollen. Für jede neue E-Mail kann eine Geplante Aufgabe starten: siehe [Auf eine Änderung warten](/guide/tasks#watch-for-a-change).

## Prüfen, ob ein verbundenes Konto funktioniert

Auf dem Tab **Verbunden** zeigt jedes Konto seinen Zustand an.

![Der Tab „Verbunden“: jedes Konto mit seinem Zustand, dem Zeitpunkt der letzten Prüfung, seinen Werkzeugen und den Schaltflächen „Testen“, „Werkzeuge“ und „Trennen“](images/connections-connected.webp)

| Angezeigt wird | Bedeutung |
| --- | --- |
| **Arbeitet** | Wann es zuletzt geprüft wurde, wie viele seiner Werkzeuge eingeschaltet sind („12 von 14 Werkzeugen ein“) und bei wie vielen davon vorher gefragt wird („3 fragen vorher“). |
| **Noch nicht getestet** | Niemand hat es getestet. |
| **Eine erneute Anmeldung ist erforderlich** | Die Anmeldung ist abgelaufen und konnte nicht erneuert werden. |
| **Funktioniert nicht** | Es ist fehlgeschlagen, mit Angabe des Grundes. |

**Testen** verbindet sich mit dem Dienst so, wie es Agents tun werden, und listet seine Werkzeuge auf. Ein Hinweis sagt, dass das Konto funktioniert und wie viele Werkzeuge es hat, oder was schiefgelaufen ist: „Der Key wurde abgelehnt“ oder „Die Anmeldung wurde abgelehnt: Verbinde erneut“ (das Konto zeigt dann **Eine erneute Anmeldung ist erforderlich**). Konten werden direkt nach dem Verbinden automatisch getestet.

## Ein Konto oder einige seiner Werkzeuge ausschalten

- **Für alle Sitzungen** (auf einem Smartphone nur der Schalter): Wenn es eingeschaltet ist, bekommt der Agent jeder Sitzung das Konto, es sei denn, eine Sitzung schaltet es aus. Wenn es ausgeschaltet ist, bekommt keine Sitzung das Konto, es sei denn, die Sitzung schaltet es ein. Ein neu verbundenes Konto startet eingeschaltet.
- **Werkzeuge**: Sobald ein Test die Werkzeuge eines Kontos aufgelistet hat, öffnet diese Schaltfläche sie, jedes mit einer Beschreibung und drei Auswahlmöglichkeiten.

![Die Werkzeuge eines Kontos: jedes mit seiner Beschreibung und den Optionen „Ein“, „Vorher fragen“ und „Aus“, wobei die Werkzeuge, die nach außen wirken, markiert sind](images/connections-tools.webp)

| Auswahl | Was sie bewirkt |
| --- | --- |
| **Ein** | Agents nutzen das Werkzeug frei. |
| **Vorher fragen** | Jeder Aufruf wartet in deinem Postausgang, bis du ihn sendest: siehe unten. |
| **Aus** | Agents bekommen das Werkzeug nicht. Ein Agent, der es versucht, erfährt, dass es ausgeschaltet ist. |

Werkzeuge, die senden, posten, veröffentlichen, antworten, einladen, teilen, löschen, entfernen, bezahlen, überweisen oder erstatten, sind mit **wirkt nach außen** markiert.

## Vorher fragen: Aufrufe, die auf dein OK warten

Ein Werkzeug auf **Vorher fragen** wird nie sofort aufgerufen. Wenn ein Agent es aufruft (Claude Code, Codex, Custom, ein anderer Agent, der Lauf einer Geplanten Aufgabe oder eine deiner Apps), hält Hydor den Aufruf zurück. Der Agent erfährt sofort, dass der Aufruf auf dein OK wartet, und macht mit dem Rest seiner Arbeit weiter oder beendet seinen Zug mit einem entsprechenden Hinweis. Er wartet nicht, und ihm wird gesagt, dass er es nicht auf einem anderen Weg erneut versuchen soll.

```mermaid
flowchart TD
  A[Ein Agent ruft ein Werkzeug auf Vorher fragen auf] --> B[Hydor hält den Aufruf im Postausgang zurück]
  B --> C[Der Agent erfährt, dass er wartet, und macht weiter]
  B --> D[Du öffnest den Posteingang und änderst den Entwurf, wenn du möchtest]
  D --> E[Senden: Hydor führt den Aufruf selbst aus]
  D --> F[Verwerfen: Der Aufruf wird nie ausgeführt]
  E --> G[Die Sitzung zeigt, was passiert ist]
  F --> G
  G --> H[Der Agent erfährt es mit deiner nächsten Nachricht]
```

Der Aufruf wartet im **Postausgang** oben im [Posteingang](/inbox) als Entwurf, den du ändern kannst, bevor du ihn **Senden** oder **Verwerfen** (siehe [Der Postausgang](/guide/inbox#the-outbox-calls-held-for-your-ok)).

![Der Postausgang oben im Posteingang: eine E-Mail, die ein Agent geschrieben hat und die auf dein OK wartet, mit „Senden“ und „Verwerfen“](images/connections-outbox.webp)

- Konten, die du ab jetzt verbindest, starten mit **Vorher fragen** für jedes Werkzeug, das nach außen wirkt, und mit **Ein** für die übrigen. Ändere jedes davon unter **Werkzeuge**.
- Konten, die du früher verbunden hast, behalten ihre Werkzeuge, wie sie waren, damit alles, was sie schon nutzt, weiter funktioniert.
  - Ihre Karte bietet eine Zeile an, etwa **Vorher fragen für die 3 Werkzeuge, die senden, posten, löschen oder bezahlen**: Klicke darauf, um alle auf einmal auf „Vorher fragen“ zu setzen.
  - Sie wird angezeigt, solange solche Werkzeuge eingeschaltet sind, ohne dass du das gewählt hast.
- „Vorher fragen“ ist deine eigene Einstellung für das Konto und gilt deshalb in jeder Sitzung und in jedem Berechtigungsmodus, auch bei **Voller Zugriff**.
  - Agents können sie nicht ändern, ohne dich auf einer Karte zu fragen, und können einen zurückgehaltenen Aufruf nicht selbst senden.
  - Wo ein Agent vor der Nutzung des Werkzeugs ohnehin fragen würde (die eigene Karte von Claude Code oder Custom), tut er das nicht: Du sagst einmal Ja, im Postausgang.
- Ob ein Werkzeug nach außen wirkt, wird anhand seines Namens, seiner Beschreibung und der Hinweise seines Dienstes beurteilt (etwa „liest nur“ oder „löscht“). Sieh dir die Markierungen an und setze jedes andere Werkzeug selbst auf „Vorher fragen“.

Um eine Geplante Aufgabe auszuprobieren, ohne dass etwas nach außen geht, nutze **Ohne Versand testen** ([Geplante Aufgaben](/guide/tasks#try-a-task-with-a-test-run)).

## Eine Verbindung ändern oder erneut anmelden

- **Ändern** (bei Konten mit einem Key oder Einstellungen) öffnet den Dialog erneut mit dem, was du eingegeben hast. Einstellungen behalten ihre Werte. Die Felder für Key und Geheimnis zeigen „Gespeichert: leer lassen, um ihn zu behalten“: Gib einen neuen ein, um ihn zu ersetzen, und klicke dann auf **Speichern**.
- **Erneut anmelden** (bei Anmeldungen über den Browser) meldet dich neu an. Wenn ein Konto **Eine erneute Anmeldung ist erforderlich** anzeigt, bekommen Agents es nicht mehr, bis du dich angemeldet hast.

Ändert der Marketplace die Adresse eines Dienstes oder die Art, wie er sich anmeldet, nachdem du ihn verbunden hast, steht beim Konto: „Der Katalog hat eine neue Adresse oder Anmeldung dafür. Es verwendet weiter die alte, bis du erneut verbindest.“ Dein Key oder deine Anmeldung geht nie an eine neue Adresse, bevor du selbst erneut verbindest.

## Ein Konto trennen

Klicke auf **Trennen** (auf einem Smartphone ein Stecker-Symbol) und bestätige. Die Anmeldung oder der Key des Kontos wird hier gelöscht, und Agents bekommen seine Werkzeuge nicht mehr. Bei einer Anmeldung über den Browser teilt Hydor dem Dienst außerdem mit, dass die Tokens nicht mehr gebraucht werden, wenn der Dienst dafür eine Möglichkeit bietet.

## Die Konten wählen, die eine Sitzung nutzt

Jede Sitzung bekommt die verbundenen Konten, bei denen der Schalter **Für alle Sitzungen** eingeschaltet ist. So änderst du das für eine einzelne Sitzung:

1. Öffne das Menü der Sitzung (⋯) → **Sitzungseinstellungen** → **Verbundene Konten**.
2. Schalte Konten für diese Sitzung ein oder aus. Jedes zeigt, wie es steht: „Ein, wie in jeder Sitzung“, „Aus, wie in jeder Sitzung“, „Nur hier ein“ oder „Nur hier aus“.
3. Klicke auf **Fertig**.

Dienste im Internet übernehmen die Änderung sofort. Dienste, die auf diesem Computer laufen, übernehmen sie, wenn der Agent das nächste Mal startet. Solange noch nichts verbunden ist, bietet der Dialog **Verbundene Apps öffnen** an.

Ein Agent kann auch Konten für die Sitzungen einschalten, die als er starten: siehe [Agents](/guide/agents).

Für einen neuen Subagenten kannst du eine Frist setzen und nur bestimmte Werkzeuge bestimmter Konten zulassen. Hydor prüft die Frist erneut, wenn du einen ausstehenden Aufruf aus dem Postausgang sendest. Siehe [was Hydor-Subagenten können](/guide/research#what-hydor-subagents-can-and-cannot-do). Formulare, die der verbundene Dienst während des Aufrufs anfordert, lehnt Hydor ab.

## Wie Agents verbundene Konten nutzen

- Jede Art von Agent bekommt ein verbundenes Konto auf dieselbe Weise: Claude Code, Codex, Custom und die ACP-Agents erhalten seine Werkzeuge unter dem Kurznamen des Dienstes.
- Zu Beginn einer Sitzung wird dem Agent gesagt, welche deiner Konten verbunden sind und dass er sie nutzen soll, wenn eine Aufgabe sie betrifft. Er kann auch auflisten, was verbunden ist und welche Keys gespeichert sind, nur mit Namen.
- Ein Agent bekommt nur die Konten, die für seine Sitzung eingeschaltet und angemeldet sind. Anmeldungen werden im Hintergrund erneuert, auch bei Konten, die keine Sitzung nutzt, damit lange Sitzungen weiterlaufen.
- Keys und Tokens gelangen nie in die Einstellungen oder die Befehlszeile eines Agents. Bekannte Key-Werte werden in allem maskiert, was die Werkzeuge des Dienstes zurückschicken.
- Ein Werkzeug auf „Vorher fragen“ weist in seiner Beschreibung darauf hin, und dem Agent wird gesagt, dass ein Aufruf darauf auf dein OK wartet. Sobald du den Aufruf sendest oder verwirfst, zeigt die Sitzung, was passiert ist, und ihr Agent erfährt es mit deiner nächsten Nachricht.
- Eine Geplante Aufgabe kann starten, wenn in einem Konto etwas Neues erscheint (ein neuer Deal, eine Datei, ein Ticket oder eine Zahlung), oder eine eingestellte Zeit vor jedem Termin in einem verbundenen Kalender.
  - Bei jeder Prüfung ruft Hydor selbst und ohne Modell eines der Werkzeuge des Kontos auf, das nur nachsieht.
  - Es ruft nie eines auf, das sendet, ändert, löscht oder bezahlt (siehe [Auf eine Änderung warten](/guide/tasks#watch-for-a-change)).
- Das Suchfeld (Strg+K, ⌘K auf einem Mac) findet auch deine verbundenen Konten.

## Einen Dienst zum Marketplace hinzufügen

Jeder kann einen Dienst zum Marketplace hinzufügen oder einen korrigieren, mit einem Pull-Request an das Repository von Hydor auf GitHub. **So fügst du einen hinzu**, unten auf dem Marketplace-Tab, öffnet die Anleitung dafür.

1. Schreibe eine kleine JSON-Datei für den Dienst in den Ordner `catalog/` des Repositorys, wie die Anleitung dort es beschreibt. Sie enthält:
   - den Namen des Dienstes, einen einfachen Satz dazu, was ein Agent damit tun kann, seine Kategorie, sein Symbol und seine Farbe, Startseite und Dokumentation;
   - seinen Server (eine Adresse oder einen Befehl, der hier läuft) und wie er sich anmeldet (gar nicht, per Anmeldung im Browser oder mit einem Key);
   - alle Felder, die Leute ausfüllen.
2. Verwende den eigenen MCP-Server des Dienstes unter seiner dokumentierten Adresse, wenn es einen gibt. Ein Programm, das hier läuft, ist willkommen, wenn es keinen solchen Server gibt oder für Dinge, die nur ein lokales kann, etwa Dateien auf diesem Computer.
3. Lege keine Keys oder Tokens in die Datei. Jeder gibt seine eigenen ein, in den Tresor.
4. Führe die Prüfung aus, die die Anleitung beschreibt. Sie testet die Datei anhand der Regeln und kann den Server fragen, wie er antwortet.
5. Sende den Pull-Request. Sobald er zusammengeführt ist, gelangt der Dienst mit dem nächsten Update in den Marketplace aller.

## Keys im Tresor aufbewahren

Öffne [den Tab „Keys“](/apps/connected?tab=keys). Der Tresor enthält API-Keys, Tokens und die Passwörter von Anmeldungen, die Agenten verwenden, ohne sie zu sehen. Sie sind auf diesem Computer verschlüsselt und werden nie wieder angezeigt, weder hier noch einem Agenten: nur ihre letzten Zeichen.

![Der Tab „Keys“: jeder Key mit seinem maskierten Hinweis, seiner Notiz, den Hosts, an die er gesendet werden darf, ob Befehle ihn verwenden dürfen und wann er zuletzt verwendet wurde](images/connections-keys.webp)

Agenten verwenden sie über die eigenen Tools von Hydor: das Tool für Webanfragen, den Browser und Befehle auf diesem Computer, wo du das erlaubst. Die App setzt den Key selbst ein, und nur dort, wo du es erlaubst.

Jeder Key in der Liste zeigt:

- seinen Namen und einen maskierten Hinweis auf den Wert (zum Beispiel „…f3a9“);
- seine Notiz;
- die Hosts, an die er gesendet werden darf, und **in Befehlen**, wenn Befehle auf diesem Computer ihn verwenden dürfen (**Noch keine Hosts erlaubt**, wenn weder noch);
- wann er zuletzt verwendet wurde („noch nicht verwendet“, solange das nicht der Fall ist) und wann er hinzugefügt oder sein Wert zuletzt geändert wurde.

Solange es noch keine Keys gibt, steht im Tab, dass du hier einen hinzufügen oder einen Agenten danach fragen lassen kannst.

Auch Apps können Keys brauchen (den eines Wetterdienstes, eines Kartenanbieters): Eine App nennt die Keys, die sie braucht, und du gibst jeden auf ihrer Seite, auf der Karte, die sie installiert, oder auf ihrer Karte in einer Sitzung an ([Der App die nötigen Keys geben](/guide/apps#give-it-the-keys-it-needs)). Sie werden hier aufbewahrt, unter den Namen, die die App ihnen gibt, mit den Hosts, die sie angibt, und die Notiz nennt die App.

### Key hinzufügen

1. Klicke auf **Key hinzufügen**.
2. **Name**: wie Agenten ihn nennen, zum Beispiel WEATHER_API_KEY: Großbuchstaben, Ziffern und Unterstriche, 2 bis 64 Zeichen, beginnend mit einem Buchstaben. Was du eingibst, wird in einen solchen Namen umgewandelt („github token“ wird zu GITHUB_TOKEN), und das Feld weist darauf hin.
3. **Wert**: Füge den Key ein. Er muss einzeilig sein, außer es ist ein Block, der mit -----BEGIN beginnt (ein Zertifikat oder privater Key).
4. **Erlaubte Hosts**: die Adressen des Dienstes, durch Kommas getrennt, zum Beispiel api.example.com (bis zu 20). Der Key geht nur an diese Hosts und ihre Subdomains, über https. Solange du keinen hinzufügst, können Agenten den Key nicht verwenden.
5. **Befehle auf diesem Computer dürfen den Key verwenden** (zunächst aus): Schalte das für einen Key ein, den ein Programm hier braucht, etwa das Passwort einer Datenbank oder ein Token für Git. Siehe [Befehle, die einen Key verwenden](/guide/connections#commands-that-use-a-key).
6. **Hinweis**: wofür der Key gedacht ist. Agenten sehen diesen Hinweis.
7. **Übermittlung** (optional): Standardmäßig geht der Key in der Kopfzeile Authorization, nach „Bearer “. Du kannst ändern:
   - die **Kopfzeile** (zum Beispiel X-Api-Key);
   - was **Vor dem Key** steht (nichts, bei anderen Kopfzeilen);
   - oder ihn stattdessen **Oder als Abfrageparameter** senden (zum Beispiel api_key).
8. Klicke auf **Speichern**.

![Der Dialog „Key hinzufügen“, ausgefüllt mit einem erfundenen Key: sein Name, ein verborgener Wert, der Host, der Schalter für Befehle und ein Hinweis](images/connections-key-add.webp)

Ein Name, der schon im Tresor vorhanden ist, wird abgelehnt: Gib stattdessen diesem Key einen neuen Wert.

### Einem Key einen neuen Wert geben

Klicke auf den Kreispfeil (**Neuer Wert**) neben dem Key, füge den neuen Wert in **Neuer Wert** ein und klicke auf **Ersetzen**. Die Hosts, der Hinweis und die Übermittlung bleiben, wie sie waren.

### Ändern, wohin ein Key gehen darf

Klicke auf den Stift (**Hosts, Notiz und Übermittlung**), ändere die Hosts, ob Befehle ihn verwenden dürfen, den Hinweis oder die Übermittlung und klicke auf **Speichern**. Der Wert bleibt erhalten.

### Key löschen

Klicke auf den Mülleimer (**Löschen**) und bestätige. Agenten können den Key dann nicht mehr verwenden, und sein Wert ist endgültig weg. Die Rückfrage nennt zuerst die Apps, die ihn verwenden, und die Web-Apps, die unter diesem Namen einen eigenen Wert behalten (ihrer bleibt erhalten).

### Was Agenten mit einem Key tun können und was nicht

Das kann ein Agent tun:

- Einen Dienst mit dem Key über dessen Namen aufrufen. Die App setzt den Key in die Anfrage ein:
  - dorthin, wohin er eingerichtet ist;
  - oder dorthin, wo der Agent seinen Namen in doppelten geschweiften Klammern schreibt (zum Beispiel {{GITHUB_TOKEN}}), in der Adresse, in einer Kopfzeile oder im Body;
  - oder als Benutzername und Passwort einer Basic-Anmeldung.
- Ihn über seinen Namen in die Anmeldeseite einer Website in seinem Browser eingeben: nur in ein einzeiliges Feld, auf einer Seite eines der Hosts des Keys, über https (oder auf diesem Computer). Das Feld zeigt dann Punkte, und der Agent sieht nur, dass es aus dem Tresor gefüllt wurde.
- Ihn einem Befehl auf diesem Computer geben, wenn du **Befehle auf diesem Computer dürfen den Key verwenden** eingeschaltet hast, und erst nachdem du den Befehl erlaubst (siehe [Befehle, die einen Key verwenden](/guide/connections#commands-that-use-a-key)).
- Für einen Aufruf ändern, in welcher Kopfzeile oder welchem Abfrageparameter der Key gesendet wird.
- Die Namen, Hosts und Notizen der Keys sehen.

Das kann er nicht:

- Einen Wert sehen. Antworten, Seiten und die Ausgabe von Befehlen kommen mit maskiertem Key zurück.
- Einen Key irgendwohin senden, wo du es nicht erlaubt hast. Im Web geht ein Key nur an die Hosts, die du erlaubt hast, und ihre Subdomains, nur über https und nie an diesen Computer oder sein lokales Netzwerk. Einer Weiterleitung zu einem Host, an den der Key nicht gehen darf, wird nicht gefolgt.

Ein gespeichertes Passwort, bei dem **Agenten dürfen es verwenden** im Bereich **Passwörter** des Browsers eingeschaltet ist, erscheint hier als zwei Keys, zum Beispiel `LOGIN_SHOP_EXAMPLE_USERNAME` und `LOGIN_SHOP_EXAMPLE_PASSWORD`, nur für diese Website (siehe [Passwörter und Passkeys](/guide/web#passwords-and-passkeys)). Wenn du es dort ausschaltest, werden sie gelöscht.

### Wo der Key des Tresors aufbewahrt wird

Wenn du das Tauri-Fenster schließt, läuft das Backend weiter. Der eigene geschützte Host ohne Fenster hat isolierte Tests für normale Web-Anmeldung, Entschlüsselung gespeicherter Konten, pausierte Aufgaben und Wiederherstellung nach Abstürzen bestanden. Tresoranfragen bleiben im privaten Kanal; allgemeine Produktionshelfer sind deaktiviert. Fehlgeschlagene Starts oder fehlende Schlüssel lassen ihn gesperrt, ohne einen Ersatzschlüssel in einer Datei anzulegen. Die Übertragung aller ursprünglichen Schlüssel und die echte Übergabe sind noch ungeprüft: Behalte die ursprüngliche App und die versiegelten Dateien, bis die Übergabe ohne laufende Aufgaben geprüft ist.

Neue Wiederherstellungsdateien enthalten zuerst den aktuellen Schlüssel und danach alle aufbewahrten älteren Schlüssel. Wähle für die Tauri-Übergabe die vollständige Datei unter **Vault → Import recovery key for Tauri…**. Der Import prüft jeden Schlüssel am ursprünglichen Tresor und lässt dessen versiegelte Datei unverändert. Eine ältere Datei mit nur dem aktuellen Schlüssel wird abgelehnt, wenn ältere Schlüssel nötig sind. Speichere selbst eine neue vollständige Datei aus der ursprünglichen App, sobald deren aktualisiertes Backend läuft; teile sie oder ihren Inhalt nie mit einem Agenten. Das erlaubt keine Übergabe bei laufenden Reviews.

In der Tauri-Vorschau findest du unter **Einstellungen → Browser → Wiederherstellungs-Key** den Schalter für den Speicherort des Tresor-Keys und die Wiederherstellung, auch wenn die eigene Browser-Seite noch nicht verfügbar ist. **Speichern…** und **Wiederherstellungs-Key verwenden…** öffnen native Dateidialoge: Der Inhalt bleibt im privaten nativen Kanal und läuft bei diesen Aktionen weder durch die Weboberfläche noch durch HTTP. Wähle einen neuen Dateinamen; vorhandene Wiederherstellungsdateien werden nie überschrieben. Ein anderer Speicherort oder ein neuer Key braucht zusätzlich eine Bestätigung im nativen Dialog. Die Wiederherstellung eines gesperrten Tresors bewahrt alle aufbewahrten Keys; eine unvollständige Datei wird abgelehnt, bevor sich etwas ändert. Diese Aktionen erlauben keine echte Übergabe.

![Wiederherstellung in Tauri](images/connections-tauri-vault.webp)

Alles im Tresor (Keys, Anmeldedaten verbundener Konten, gespeicherte Passwörter, Signaturen) wird mit dem Key des Tresors verschlüsselt. In der Desktop-App wird dieser Key im Key-Speicher des Systems aufbewahrt: dem Schlüsselbund von macOS, dem eigenen Schutz von Windows für dein Konto oder einem GNOME- oder KDE-Schlüsselbund unter Linux.

Die App übergibt ihn über einen privaten Kanal an ihren Server auf diesem Computer, nie in einer Datei. Eine Kopie des Datenordners (ein Backup, eine gestohlene Festplatte) öffnet daher nichts ohne dein Konto auf diesem Computer.

- **Der Umzug dorthin.** Beim ersten Start der Desktop-App mit einem Key-Speicher versiegelt sie die Key-Datei (vault.key) im Speicher, liest sie zurück und prüft sie und löscht die Datei erst dann. Danach gibt sie dem Tresor einen neuen Key, einen, der nie auf der Festplatte war.
  - Ein Server, der ohne die Desktop-App gestartet wird (auf einem Server oder mit `hydor` in einem Terminal), behält den Key wie bisher in vault.key.
- **Nicht von selbst, wenn ein Server ohne die App diesen Datenordner verwendet.** Ein solcher Server hinterlässt eine Notiz im Datenordner. 30 Tage danach lässt die App den Key in seiner Datei, da dieser Server den Tresor sonst nicht mehr öffnen könnte.
  - Der Bereich **Passwörter** und die Einstellungen weisen in einer Zeile darauf hin, und du kannst den Key trotzdem von Hand verschieben.
- **Der Schalter**: [Einstellungen → Browser → Passwörter](/settings?s=browser&find=Passwords) → **Den Key des Tresors im Key-Speicher des Systems aufbewahren**.
  - Schalte ihn aus, um den Key zurück in vault.key zu legen (wo andere Programme, die als du laufen, ihn lesen können), und ein, um ihn in den Speicher zu verschieben.
  - Wenn zuletzt ein Server ohne die App den Ordner verwendet hat, sagt die Rückfrage zuerst, dass ein solcher Server dann ausgesperrt wäre.
- **Ein Wiederherstellungs-Key.** Sobald der Key im Speicher ist, bietet eine Leiste über der Browser-Seite **Wiederherstellungs-Key speichern…** an: eine kleine Textdatei, gespeichert, wo du willst (auf einer anderen Festplatte, in einem Passwortmanager; nicht im Datenordner).
  - **Nicht jetzt** blendet das Angebot aus; es bleibt unter der Liste im Bereich **Passwörter** und in den Einstellungen (**Wiederherstellungs-Key** → **Speichern…**).
  - Wenn der Tresor einen neuen Key bekommt, öffnet der alte Wiederherstellungs-Key ihn nicht mehr, und das Angebot kehrt zurück.

**Wenn der Tresor gesperrt ist.** Wenn der Key-Speicher den Key nicht herausgibt (ein Schlüsselbund, der gesperrt bleibt, ein neuer Computer, ein Server, der nach dem Verschieben des Keys ohne die App gestartet wurde), erzeugt Hydor nie von selbst einen neuen Key.

Der Tresor bleibt gesperrt, und alles, was ihn verwendet, nennt den Grund in einer Zeile, mit der Lösung: der Aufruf eines Agenten mit einem Key, ein Befehl mit einem Key, das Eingeben einer Anmeldung im Browser, verbundene Konten und der Bereich **Passwörter**.

Dann:

- Entsperre den Schlüsselbund und drücke auf **Erneut versuchen** (im Bereich **Passwörter** oder in den Einstellungen).
- Drücke auf **Wiederherstellungs-Key verwenden…** und wähle die Datei, die du gespeichert hast.
- Öffne die Desktop-App oder schalte dort den Schalter aus, wenn ein Server ohne sie gestartet wurde.
- Stoppe auf einem Computer ohne die App Hydor und führe in einem Terminal `hydor vault recover` mit dem Wiederherstellungs-Key aus (es fragt danach oder liest die Datei: `hydor vault recover < "Hydor recovery key.txt"`), und starte Hydor dann neu. Dieser Befehl unterstützt nur einen einzelnen Key. Behält der Tresor ältere Keys, lehnt er die Wiederherstellung ab, ohne Dateien zu ändern. Stelle dann die vollständige Wiederherstellungsdatei im geschützten Key-Speicher der Desktop-App wieder her.
- Als letzten Ausweg **Mit neuem Key beginnen**: Der Tresor öffnet sich wieder, aber was er mit dem alten Key aufbewahrt hat, kann nicht mehr gelesen werden (Keys der Agenten, Anmeldungen, gespeicherte Passwörter, Signaturen; die versiegelte Datei wird beiseitegelegt, nicht gelöscht).

## Wenn ein Agent nach einem Key fragt

Agenten ist gesagt, dass sie dich nie bitten sollen, ein Passwort, Token oder einen Key in den Chat einzugeben. Wenn eine Aufgabe einen Key braucht, der nicht gespeichert ist, zeigt der Agent stattdessen eine Karte in der Unterhaltung: **Der Agent fragt nach einem Key**, mit dem Namen des Keys und dem Grund, warum er ihn braucht (oft auch, wo man ihn bekommt).

```mermaid
flowchart TD
  A[Eine Aufgabe braucht einen Key] --> B{Ist er im Tresor gespeichert?}
  B -- Ja --> C[Dem Agenten wird gesagt, ihn über den Namen zu verwenden]
  B -- Nein --> D[Eine Karte fragt dich danach]
  D --> E[Du fügst ihn ein und klickst auf Im Tresor speichern]
  D --> F[Du klickst auf Nicht jetzt]
  E --> G[Dem Agenten wird gesagt, dass der Key gespeichert ist, nie, was er ist]
  F --> H[Dem Agenten wird gesagt, dass du lieber nicht möchtest, und er macht ohne ihn weiter]
  C --> I[Er ruft den Dienst auf und die App setzt den Key ein]
  G --> I
```

![Die Karte, mit der ein Agent nach einem Key fragt: sein Name, warum er gebraucht wird, ein verborgenes Feld, die Hosts, an die er gesendet werden darf, und Im Tresor speichern](images/connections-key-card.webp)

1. Füge den Key in das Feld ein.
2. Prüfe **Nur senden an**: die Hosts, die der Agent vorgeschlagen hat. Ändere sie, wenn nötig. Ohne Host können Agenten den Key nicht verwenden.
3. Klicke auf **Im Tresor speichern**.

Der Key geht direkt in den verschlüsselten Tresor, nie in die Unterhaltung. Die Karte wird zu einem Hinweis, dass der Key gespeichert ist, und der Agent bekommt die Nachricht, dass er da ist (nie, was er ist), damit er weitermachen kann.

- **Nicht jetzt** lehnt ab. Dem Agenten wird gesagt, dass du ihn jetzt lieber nicht gibst, und dass er ohne ihn weitermachen oder sagen soll, was sonst funktionieren würde. Die Karte sagt dann, dass du ihn nicht gegeben hast, mit **Doch eingeben**, falls du es dir anders überlegst.
- Solange eine Karte wartet, erscheint sie auch im [Posteingang](/guide/inbox) als „Fragt nach einem Key“ mit dem Namen des Keys. **Öffnen** bringt dich zur Sitzung.
- Wenn ein Key mit diesem Namen schon im Tresor ist, wird dem Agenten gesagt, ihn zu verwenden, und die Karte sagt nur, dass er im Tresor ist. Wenn ein gespeicherter Key nicht mehr funktioniert, kann der Agent erneut fragen: Das Feld sagt dann, dass es den gespeicherten ersetzt.
- Wenn der Agent den Key in Befehlen auf diesem Computer braucht, hat die Karte auch **Befehle auf diesem Computer dürfen den Key verwenden**, zunächst eingeschaltet.
  - Schalte es aus, wenn du das lieber nicht möchtest; der Agent kann den Key trotzdem bei seinen Hosts verwenden.
  - Bei einem Key, der schon gespeichert ist, steht auf der Karte **Der Agent möchte einen Key in Befehlen verwenden**: Lass das Feld leer, um den Wert zu behalten, und klicke auf **Im Tresor speichern**.

### Eine Anmeldung in mehreren Feldern

Um sich bei einer Website oder einem Dienst anzumelden, fragt ein Agent alles auf einmal: **Der Agent bittet um Anmeldedaten**, mit einem Feld für jeden Teil, etwa E-Mail und Passwort, oder Adresse, Benutzer und Passwort einer Datenbank. Passwörter und andere Geheimnisse werden beim Tippen verborgen; das Auge zeigt sie.

1. Fülle die Felder aus. Ein mit **optional** markiertes kann leer bleiben.
2. Prüfe **Nur senden an**: die Hosts, für die die Anmeldung gedacht ist.
3. Klicke auf **Im Tresor speichern**.

Jedes Geheimnis geht als eigener Key in den Tresor, benannt nach der Anmeldung (ein Voltaro-Passwort wird zu VOLTARO_PASSWORD). Ein Feld mit **Diese Angabe ist für den Agenten sichtbar** ist eine Angabe, die nicht geheim ist, etwa die Adresse eines Servers: Der Agent bekommt, was du dort eingibst, und sie wird nicht im Tresor gespeichert.

Ein Feld, das der Tresor schon hat, sagt das: Lass es leer, um das Gespeicherte zu behalten. Nach dem Speichern listet die Karte die Keys auf, und der Agent kann sich damit in seinem Browser anmelden, nur auf diesen Hosts, ohne sie zu sehen.

### Mehrere Keys auf einer Karte, mit Anleitung zum Beschaffen

Wenn eine Aufgabe mehr als einen Key braucht oder der Agent dir sagen kann, wie man einen bekommt, legt er sie auf eine Karte: ein Tab für jeden (auf dem Handy eine Zeile, die sich öffnet). Jeder sagt, wer den Key ausgibt und warum er gebraucht wird, listet **So bekommst du ihn** in kurzen nummerierten Schritten auf, verlinkt auf die Seite des Anbieters (sie öffnet sich in einem neuen Tab) und hat seine Felder.

1. Folge den Schritten und füge jeden Wert in sein Feld ein. Er wird beim Tippen verborgen; das Auge zeigt ihn. Die Zeile unter einem Feld sagt, wie ein richtiger Wert aussieht, und warnt, wenn das Eingefügte offensichtlich nicht passt (sie hält dich nie auf).
2. Klicke auf diesem Tab auf **Speichern** oder, wo angeboten, auf **Vorerst überspringen**.
3. Mach mit dem nächsten weiter. Die Markierungen auf den Tabs zeigen, was gespeichert, übersprungen oder noch offen ist, und die Ecke zählt sie.

- Ein Key, den der Tresor schon hat, wird nie angezeigt: Wähle **Den gespeicherten vom** (Datum) **verwenden** oder **Ersetzen**.
- Der Agent erfährt es, sobald jeder nötige Key gespeichert ist oder wenn du auf **Ohne den Rest schließen** drückst: für jeden, ob gespeichert, übersprungen oder offen, und nichts von seinem Wert. Von einem optionalen, den du danach hinzufügst, erfährt er ebenfalls.
- Für eine App, die in Hydor läuft, nehmen Zahlungen nur einen Test-Key an (er beginnt mit sk_test_): Ein Live-Key wird dort abgelehnt.
- Bei einer Web-App warnt die Karte vor einem Eingefügten, das offensichtlich etwas anderes ist (ein veröffentlichbarer Key, wo der geheime hingehört).
- Ein Feld mit **Diese Angabe ist für den Agenten sichtbar** wird dem Agenten so mitgeteilt, wie du es eingegeben hast, wie auf der Karte einer Anmeldung.

## Befehle, die einen Key verwenden

Manche Aufgaben brauchen ein Passwort oder einen Token in einem Programm auf diesem Computer: ein Push zu GitHub mit einem Token, das Lesen einer Datenbank mit ihrem Passwort, ein Skript, das einen Dienst aufruft. Dafür haben Agenten ein Tool, das einen Befehl ausführt, in dessen Umgebung die Keys aus dem Tresor liegen, jeweils unter ihrem eigenen Namen. Was der Befehl ausgibt, geht mit maskierten Keys an den Agenten zurück.

- Nur Keys, bei denen **Befehle auf diesem Computer dürfen den Key verwenden** eingeschaltet ist, können an einen Befehl gehen. Schalte es im Stift-Dialog des Keys ein oder auf der Karte, wenn ein Agent fragt.
- Bevor ein solcher Befehl läuft, zeigt eine Karte ihn an: **Befehl mit** den Namen der Keys ausführen, dann den Befehl und wofür er gedacht ist.
  - **Erlauben** führt ihn einmal aus.
  - **Für diese Sitzung erlauben** lässt außerdem spätere Befehle dieser Sitzung mit denselben Keys ohne Nachfrage laufen, bis die App neu startet.
  - **Nicht** hält ihn an, und du kannst dem Agenten sagen, was er stattdessen tun soll.
- Eine Sitzung mit vollem Zugriff führt diese Befehle ohne Nachfrage aus, wie ihre anderen Befehle auch. Im Plan-Modus läuft keiner.
- Ein Befehl kann alles tun, was ein Programm kann, auch den Key woandershin senden: Erlaube nur Befehle, die du verstehst, und schalte das nur für Keys ein, die ein Programm hier braucht.
- Ein Befehl wird nach zwei Minuten beendet, es sei denn, der Agent gibt ihm mehr Zeit (bis zu zehn).

## Ein Formular ausfüllen, das ein Dienst verlangt

Manche Dienste brauchen mitten in einer Aufgabe etwas von dir: ein Datum, eine Auswahl, ein Ja oder Nein oder eine Seite, die du öffnen sollst. Egal welcher Agent arbeitet, die Anfrage erscheint als Karte in der Sitzung, neben den eigenen Genehmigungen des Agenten, und im [Posteingang](/guide/inbox). Der Titel der Karte sagt, was der Dienst möchte:

- **…bittet dich, ein Formular auszufüllen**: die Nachricht des Dienstes, dann seine Felder als Formular. Klicke auf **Senden**.
  - Die Felder können Textfelder, längere Texte, Zahlen, Datumsangaben, ein Schalter für Ja oder Nein sowie Chips oder eine Liste zur Auswahl sein (bei Chips kannst du mehrere wählen, wenn der Dienst mehr als eine Auswahl erlaubt).
  - Leere Felder, die er braucht („Erforderlich“), und Zahlen, die keine Zahlen sind, werden markiert, bevor etwas abgeschickt wird.
  - Eine Antwort, die der Dienst nicht annehmen kann (zu lang, keine E-Mail-Adresse, zu wenige ausgewählt), wird mit einem Hinweis zur Korrektur abgelehnt, und die Karte bleibt.
- **…bittet dich, eine Seite zu öffnen**: ein Link. **Öffnen** öffnet die Seite in einem neuen Tab (um dort etwas zu genehmigen oder sich anzumelden) und teilt dem Dienst mit, dass du es getan hast.
- **…bittet um Fortfahren**: ein einfaches Ja oder Nein. **Erlauben** heißt Ja.

**Ablehnen** heißt Nein. **Nicht jetzt** bricht diesmal ab. Die Karte eines Dienstes wartet bis zu eine Stunde. Endet der Zug des Agenten vorher, wird die Anfrage abgebrochen. MCP-Server, die du für Codex einrichtest, fragen mit derselben Art von Karte.

## MCP-Server für Claude Code, Codex und Custom einrichten

Öffne [Einstellungen → Agenten → MCP-Server](/settings?s=mcp). Das sind Tool-Server, die du selbst einrichtest, für Tools, die der Marktplatz nicht hat, oder für Server, die du selbst betreibst. Die Server von Claude Code und Codex werden in deren eigenen Einstellungen gespeichert, die von Custom verwaltet Hydor, du kannst sie also hinzufügen, auch wenn keines der beiden Programme eingerichtet ist. Custom, der app-eigene Agent, nutzt alle (siehe [Custom](/guide/custom)). Neue Sitzungen laden sie, bereits laufende Sitzungen übernehmen Änderungen beim Neustart.

![Einstellungen → MCP-Server: die Gruppen Claude Code und Custom, der Chip „Ordner“, „Server hinzufügen“ und „Verbindungen prüfen“, mit zwei Servern von Custom](images/connections-mcp.webp)

Die Seite listet die Server in drei Gruppen auf, **Claude Code**, **Codex** und **Custom**, und **Server hinzufügen** steht neben dem Titel der Seite. Eine Gruppe für Claude Code oder Codex, die nicht eingerichtet ist und keine Server hat, wird weggelassen. Der Chip **Ordner** oben wählt den Ordner, dessen Server du siehst, denn Claude Code kann Server für einen einzelnen Ordner ebenso speichern wie für alle. Das (i) neben dem Namen jeder Gruppe sagt, wann Änderungen wirksam werden.

Jeder Server zeigt:

- seinen Namen und seinen Typ: **Befehl** (ein Programm, das dieser Computer ausführt) oder **HTTP** bzw. **SSE** (ein Server unter einer Adresse; SSE ist die ältere Art);
- bei Claude Code, wo er gilt: **Alle Ordner**, **Dieser Ordner, nur für dich** oder **Dieser Ordner, geteilt**;
- **Aus** bei einem Codex-Server, der in den eigenen Einstellungen von Codex ausgeschaltet ist;
- in der Gruppe **Custom** **Von Claude Code**, **Von Codex** oder **Aus .mcp.json** bei einem Server, den Custom von dort liest, und **Angemeldet** oder **Erneut anmelden** bei einem, der sich im Browser anmeldet;
- seinen Befehl oder seine Adresse sowie die Namen seiner Umgebungsvariablen, Header oder der Bearer-Token-Variable. Ihre Werte bleiben auf dem Server und werden nie angezeigt;
- nach einer Prüfung, wie es dem Server geht (ein Badge am Ende seiner Zeile).

### Server hinzufügen

Klicke auf [Server hinzufügen](/settings?s=mcp&find=Add%20server). Der Dialog **MCP-Server hinzufügen** fragt:

- **Hinzufügen zu**: Claude Code, Codex, Custom oder mehrere davon.
  - Anfangs sind es Claude Code und Codex, wo sie eingerichtet sind, sonst Custom. Ein Programm, das nicht eingerichtet ist, lässt sich nicht wählen, und der Dialog sagt, warum.
  - Custom nutzt auch die Server von Claude Code und Codex. Füge also zu Custom hinzu, wenn nur Custom einen Server haben soll oder du keines der beiden Programme hast.
- **Name**: Buchstaben, Ziffern, Punkte, Bindestriche oder Unterstriche, bis zu 64, beginnend mit einem Buchstaben oder einer Ziffer. Die Agenten zeigen seine Tools als Name, einen Schrägstrich und das Tool.
- **Typ**: **Befehl**, **HTTP** oder **SSE**. Codex unterstützt kein SSE, mit SSE fällt Codex also weg.
- Für einen Befehl:
  - **Befehl**: die ganze Befehlszeile, etwa `npx -y @modelcontextprotocol/server-github`. Sie läuft auf diesem Computer, wenn eine Sitzung startet. Setze Argumente mit Leerzeichen in Anführungszeichen. Eine ~ am Anfang eines Arguments steht für deinen Home-Ordner.
  - **Umgebung**: ein KEY=value pro Zeile (Zeilen, die mit # beginnen, werden übersprungen). Die Werte landen in den Konfigurationsdateien der Agenten (bei Custom in einer Datei, die Hydor auf diesem Computer verwaltet) und werden hier nie wieder angezeigt.
- Für HTTP oder SSE:
  - **URL**: die Adresse des Servers, beginnend mit http:// oder https://.
  - **Header** (für Claude Code und Custom): ein „Name: Wert“ pro Zeile, für Server, die einen API-Key annehmen. Server mit Anmeldung im Browser (OAuth) brauchen keine: Melde dich nach dem Hinzufügen in der Liste an.
  - **Bearer-Token-Variable** (für Codex, optional): der Name einer Umgebungsvariablen, deren Wert Codex als Bearer-Token sendet.
- **Wo Claude Code es verwendet** (**Wo es verwendet wird**, wenn nur Claude Code gewählt ist):

| Auswahl | Wer den Server bekommt |
| --- | --- |
| **Alle Ordner** | Jede Claude-Code-Sitzung auf diesem Computer. Das ist die Voreinstellung. |
| **Dieser Ordner** | Nur Sitzungen in dem oben gewählten Ordner, gespeichert in deinen eigenen Claude-Code-Einstellungen. |
| **Geteilte .mcp.json** | In einer .mcp.json-Datei in diesem Ordner gespeichert, sodass alle, die im Repository arbeiten, ihn bekommen. |

Die Server von Codex und Custom gelten immer für alle Ordner.

Klicke im Dialog auf **Server hinzufügen**. Hydor fügt ihn über den eigenen Befehl jedes Programms zu Claude Code und Codex hinzu, damit deren Einstellungen so bleiben, wie sie sie erwarten, und verwaltet den von Custom selbst.

Lehnt ein Agent ab, zeigt der Dialog, dass er den Server nicht hinzugefügt hat, samt dem, was der Agent gesagt hat. Behebe das Problem und klicke erneut auf **Server hinzufügen**: Es werden nur die Agenten versucht, bei denen es fehlschlug. Ein Server mit dem Namen eines Servers, den Custom schon von Claude Code oder Codex liest, ersetzt diesen für Custom.

Um einen von Customs Servern zu ändern, öffne sein **⋯**-Menü und wähle **Bearbeiten**. Variablen und Header stehen mit leeren Werten da: Lass einen leer, um den gespeicherten Wert zu behalten, oder lösche seine Zeile, um ihn zu entfernen. Änderst du den Befehl oder die Website der Adresse, gib die Werte erneut ein.

### Prüfen, welche Server sich verbinden

[Verbindungen prüfen](/settings?s=mcp&find=Check%20connections) am Ende des Titels einer Gruppe startet jeden Server so, wie es eine neue Sitzung täte, und zeigt, wie jeder abgeschnitten hat. In der Gruppe **Custom** prüft es alles, was Custom lädt, daher stehen dort nach einer Prüfung auch die Server, die es von Claude Code, Codex und der .mcp.json des Ordners liest.

| Es steht da | Bedeutung |
| --- | --- |
| **Verbunden** | Es funktioniert, mit der Zahl seiner Tools. |
| **Anmeldung erforderlich** | Bei Custom ein Server, der eine Anmeldung im Browser (OAuth) verlangt. |
| **Erneut anmelden** | Bei Custom ist eine Anmeldung abgelaufen und ließ sich nicht erneuern. |
| **Verbindung wird weiterhin hergestellt** | Er hat noch nicht geantwortet. |
| **Fehlgeschlagen** | Es hat nicht funktioniert, mit dem Grund („Der Server wurde nicht gestartet oder hat nicht geantwortet.“, wenn es keinen gibt). |
| **Aus** | Er ist ausgeschaltet. |

Es wird kein Modell verwendet. Es kann bis zu ein oder zwei Minuten dauern. Bei Claude Code läuft es in dem oben gewählten Ordner, sodass dessen eigene Server mitzählen.

### Bei einem Server anmelden

Ein Server unter einer Adresse, der sich mit OAuth anmeldet, braucht einmalig eine Anmeldung.

Bei **Claude Code** und **Codex** klicke auf **Anmelden** (wird angezeigt, wenn eine Prüfung sagt, dass eine Anmeldung nötig ist), oder öffne das **⋯**-Menü des Servers und wähle **Im Terminal anmelden (OAuth)**. In der App öffnet sich ein Terminal, das die eigene Anmeldung des Programms für diesen Server ausführt: Folge dort den Schritten.

Mit mehr als einem Claude-Code-Konto bekommen Sitzungen auf einem von dir hinzugefügten Konto auch die Server, die du zu Claude Code hinzugefügt hast (für alle Ordner und für den Ordner der Sitzung). Ein Server, bei dem du dich im Browser anmeldest, braucht diese Anmeldung aber für jedes Konto.

Bei **Custom** (HTTP-Server, seine eigenen und die, die es von den Programmen liest) klicke auf **Anmelden**, dann im Dialog auf **Anmelden**. Du meldest dich auf der eigenen Seite des Dienstes in einem kleinen Fenster an (ein Handy bleibt in seinem Tab), so wie bei [verbundenen Konten](#services-you-sign-in-to-in-the-browser).

- Bei den meisten Servern kann sich Hydor selbst registrieren. Wenn einer das nicht zulässt, fragt der Dialog nach einer Client-ID, die du in den Entwicklereinstellungen des Dienstes erstellst, und zeigt die Callback-Adresse, die du dort angeben musst.
- Die Tokens werden verschlüsselt im Tresor gespeichert, nur an diesen Server gesendet und von selbst erneuert, sodass Custom sie nie sieht.
- **Erneut anmelden** erscheint nur, wenn das Erneuern fehlschlägt. **Abmelden** im **⋯**-Menü vergisst die Anmeldung.

### Server entfernen

Öffne das **⋯**-Menü des Servers, wähle **Entfernen** und bestätige mit **Entfernen**. Der Agent lädt ihn dann nicht mehr. Bereits laufende Sitzungen behalten ihn bis zum Neustart. Wenn du einen von Customs Servern entfernst, wird auch seine Anmeldung vergessen, falls kein anderer Server diese Adresse nutzt.

## Plugins zu Claude Code hinzufügen

Claude Code hat eigene Plugins: Erweiterungen, die Skills, Befehle, Agenten, Hooks und MCP-Server bündeln, aus Marktplätzen (Plugin-Katalogen, gespeichert in einem GitHub-Repository, einem anderen Git-Repository oder einem Ordner). Sie funktionieren nur mit Claude Code. Du findest sie im Tab **Claude Code** unter [Einstellungen → Agenten → Plugins](/settings?s=plugins&find=Claude%20Code). Die eigenen Plugins von Codex stehen in dessen Tab **Codex**. Plugins für alle Agenten stehen im Tab **Alle Agenten**: siehe [Plugins](/guide/plugins).

### Installierte Plugins

**Installiert** listet die Plugins von Claude Code auf diesem Computer. Neue Claude-Code-Sitzungen laden sie. Jedes zeigt seinen Namen, seinen Marktplatz, seine Version und was es tut.

- Mit dem Schalter schaltest du ein Plugin aus oder an, ohne es zu entfernen.
- Sein **⋯**-Menü hat **Deinstallieren**, nachdem du bestätigt hast. Neue Claude-Code-Sitzungen laden seine Skills, Befehle und Server dann nicht mehr.

### Ein Plugin finden und installieren

**Durchsuchen** listet jedes Plugin, das du aus deinen Marktplätzen installieren kannst, die am häufigsten installierten zuerst, mit der Zahl der Installationen. **Plugins durchsuchen** grenzt die Liste ein. Es zeigt 40 auf einmal: **Mehr anzeigen** fügt 40 weitere hinzu.

Klicke auf **Installieren** und bestätige. Das Plugin wird für jede Claude-Code-Sitzung installiert. Plugins können Hooks und Server hinzufügen, die Befehle auf diesem Computer ausführen, installiere also nur Plugins, denen du vertraust.

Hydor fragt Claude Code höchstens alle 10 Minuten nach der Liste der Plugins und noch einmal nach jeder Änderung. Beim ersten Mal kann es eine Weile dauern.

### Plugin-Marktplätze

**Marktplätze** listet die Kataloge, aus denen Claude Code Plugins installiert.

- Um einen hinzuzufügen, klicke im Titel der Gruppe auf **Hinzufügen**, gib im Dialog einen GitHub-Owner/Repo, eine Git-URL oder einen Ordner ein und klicke auf **Hinzufügen**.
- Um einen zu entfernen, klicke auf den Mülleimer in seiner Zeile und bestätige. Daraus installierte Plugins werden ebenfalls deinstalliert.

## Einen Agenten fragen

Agenten können das für dich erledigen, mit deinem OK auf einer Karte. Sie tippen nie den Wert eines Keys in die App: Für einen Key oder eine Anmeldung zeigen sie die Karte, auf der du ihn eingibst.

- „Teste meine Unity-Verbindung und lies die letzten Fehlermeldungen in der Konsole.“
- „Welche Konten sind verbunden? Teste Notion und sag mir, ob es funktioniert.“
- „Finde die ungelesenen E-Mails meines Vermieters aus dieser Woche und fasse sie zusammen.“
- „Entwirf eine Antwort auf Annas letzte E-Mail, in der ich sage, dass ich am Donnerstag Zeit habe, und speichere sie in meinen Entwürfen.“
- „Speichere die Anhänge der Rechnungen, die ich diesen Monat bekommen habe, in diesem Ordner.“
- „Verbinde Context7, damit Agenten Dokumentation von Bibliotheken nachschlagen können.“
- „Schalte Gmail für alle Sitzungen aus, aber lass es in dieser an.“
- „Zeige mir die Tools von Notion und schalte die aus, die Seiten löschen.“
- „Stelle die Tools von Gmail, die senden oder löschen, auf Erst fragen, und lass den Rest an.“
- „Lass einen Subagenten 15 Minuten lang nur die E-Mail-Suche nutzen und entziehe ihm danach den Zugriff.“
- „Füge einen MCP-Server für Claude Code und Codex hinzu, der npx -y @modelcontextprotocol/server-memory ausführt, und prüfe dann, ob er sich verbindet.“
- „Füge den HTTP-MCP-Server unter https://mcp.example.com/mcp zu Custom hinzu und sag mir, wann ich auf Anmelden klicken muss.“
- „Zeige mir die am häufigsten installierten Claude-Code-Plugins und installiere dann das, das ich auswähle.“
- „Melde dich bei meinem Voltaro-Konto an und lade die Rechnungen dieses Jahres in diesen Ordner herunter.“ (Beim ersten Mal fragt es die Anmeldung auf einer Karte ab.)
- „Pushe diesen Branch mit dem Token aus dem Tresor zu GitHub.“
- „Frag mich nach den Keys, die mein Shop braucht, alle auf einer Karte, und sag mir, wie ich jeden bekomme.“
- „Mein Tresor sagt, er ist gesperrt. Was kann ich tun?“ (es liest dir die Zeile und die Auswege vor; sie zu drücken ist deine Sache, unter **Einstellungen → Browser → Passwörter**)
- „Nutze meine gespeicherte Anmeldung für die Bibliotheksseite, um meine Bücher zu verlängern.“ (erst, wenn du dafür im Bereich **Passwörter** **Agenten dürfen es verwenden** einschaltest)
- "Hilf mir, die Anmeldung einer Verbindung in Tauri abzuschließen; ich erlaube den Zugriff in meinem Browser."

- "Kann das Backend meine verbundenen Konten ohne Tauri-Fenster entsperrt halten?" (nativen Helfer und vollständige Schlüsselvorbereitung prüfen; Wiederherstellungsschlüssel niemals lesen oder exportieren)
- „Wo finde ich die Wiederherstellung in Tauri? Erkläre mir die Schritte, ohne meinen Wiederherstellungs-Key zu lesen oder zu exportieren.“
