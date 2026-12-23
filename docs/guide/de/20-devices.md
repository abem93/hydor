# Handys, andere Computer und Teilen

Hydor funktioniert in jedem Browser: auf deinem Handy, auf einem anderen Computer und über mehrere Computer hinweg, auf denen es jeweils läuft. Dieses Thema behandelt:

- die Nutzung auf dem Handy (privat über Tailscale erreichbar, in wenigen Klicks eingerichtet);
- die Kommunikation mit deinen Agenten über Telegram, Discord und Slack;
- den sicheren Zugriff von unterwegs;
- die Arbeit mit anderen Computern aus einer App;
- eine Sitzung auf einer eigenen Cloud-Maschine ausführen;
- eine Sitzung mit einem schreibgeschützten Link teilen;
- Agenten an anderen Orten erlauben, in Sitzungen zu arbeiten oder das Memory eines Projekts zu lesen;
- die GitHub- oder Gitea-Konten hinzufügen, mit denen Pull-Requests geöffnet werden.

![Die App auf einem Handy: eine Sitzung, die dich braucht](images/devices.webp)

## Die App auf dem Handy nutzen

Die App auf dem Handy ist dieselbe App wie auf dem Computer, nur für einen kleinen Bildschirm angeordnet (ein schmales Fenster auf einem Computer bekommt dieses Layout ebenfalls).

![Die App auf einem Handy mit geöffneter Seitenleiste als Drawer: die Sitzungen, der Posteingang und die Werkzeuge](images/devices-phone.webp)

Was sich ändert:

- **Die Seitenleiste ist ein Drawer.** Tippe oben links auf einer Seite oder in einer Sitzung auf **Menü** (≡), um sie zu öffnen. Sie füllt den Bildschirm, mit deinen Sitzungen, dem Posteingang und den Werkzeugen. Tippe auf eine Sitzung oder ein Werkzeug, um dorthin zu gehen, oder auf **Menü schließen** (✕), um zurückzukehren.
- **Auswahlmenüs öffnen sich als Sheets.** Sie fahren vom unteren Bildschirmrand hoch, oberhalb der Tastatur, und die Seite dahinter wird abgedunkelt. Auch Dialoge fahren von unten hoch.
  - Auf der Startseite öffnen sich **Modell**, **Ordner** und **Optionen** im Nachrichtenfeld als Menüs vom unteren Bildschirmrand. Einstellungen unter **Optionen**, darunter **Ausführungsumgebung** und **Agent**, öffnen sich darüber.
  - In einer Sitzung öffnet der Chip für das Modell (und seinen Aufwand und die Berechtigungen) im Nachrichtenfeld auf die gleiche Weise ein Sheet.
- **Eins nach dem anderen.** Die Einstellungen sind eine Liste, jeder Abschnitt auf einer eigenen Seite. Dateien zeigt einen Ordner, oben benannt (tippe auf den Namen für die Orte, auf **‹** für den übergeordneten Ordner), dann eine Datei auf einer eigenen Seite mit **Zurück**. Die Git-Seite listet deine Repositories auf und öffnet dann eines mit einem Zurück-Pfeil.
- **Touch statt Maus.** In Dateien öffnet das ⋯ einer Zeile ihr Menü, und langes Drücken auf eine Zeile wählt sie aus, um mehrere auf einmal zu bearbeiten. Der Editor bricht lange Zeilen um. Die Terminal-Seite ergänzt eine Tastenreihe mit Tasten, die Handys fehlen (Strg, Alt, Esc, Tab, die Pfeile und mehr).

Damit du die App überhaupt auf deinem Handy erreichst, muss sie von außerhalb dieses Computers erreichbar sein. [Einstellungen → App → Auf dem Handy nutzen](/settings?s=phone) erledigt das in wenigen Klicks, privat, mit Tailscale: siehe [Auf dem Handy mit Tailscale nutzen](/guide/devices#use-it-on-your-phone-with-tailscale).

### Zum Home-Bildschirm hinzufügen

Auf deinem Home-Bildschirm installiert, öffnet sich die App im Vollbild mit eigenem Symbol, wie jede andere App. Dafür muss die App über HTTPS bereitgestellt werden, wie es „Auf dem Handy nutzen“ tut. Auf dem Handy geöffnet, zeigt [Auf dem Handy nutzen](/settings?s=phone&find=Add%20to%20Home%20Screen) die Schritte für das Handy in deiner Hand unter **Auf diesem Handy → Zum Home-Bildschirm hinzufügen**, mit einer Schaltfläche **Installieren**, wo der Browser eine anbietet.

- **iPhone oder iPad**: Öffne die App im Browser, tippe auf **Teilen** und dann auf **Zum Home-Bildschirm hinzufügen**. Öffne Hydor von da an über das neue Symbol.
- **Android**: Öffne die App in deinem Browser und nutze im Menü die Option, die App zu installieren oder zum Startbildschirm hinzuzufügen.

### Aus anderen Apps mit Hydor teilen

Installiert erscheint Hydor im Teilen-Menü deines Handys oder Computers, so wie eine Messenger-App. Teile ein Foto, ein PDF, eine Webseite oder ein paar Zeilen Text aus einer beliebigen anderen App, wähle **Hydor**, und die Startseite öffnet sich mit dem Geteilten bereits im Nachrichtenfeld: die Worte und der Link als Text, die Dateien als Anhänge. Ergänze ein Wort dazu, was damit geschehen soll, wähle auf Wunsch den Agenten und sende ab.

- **Android**: funktioniert in Chrome, Edge und anderen Browsern auf Chromium-Basis, sobald die App über das Browsermenü installiert ist (**App installieren** oder **Zum Startbildschirm hinzufügen**).
- **Ein Computer**: funktioniert in Chrome und Edge, sobald die App installiert ist (die Installationsschaltfläche in der Adressleiste oder das Browsermenü → **Hydor installieren**), aus Apps, die über das Teilen-Menü des Systems teilen.
- **iPhone und iPad**: Safari erlaubt Web-Apps nicht, Freigaben entgegenzunehmen. Sende ein Foto oder eine Datei stattdessen aus einer Chat-App an deine Agenten (siehe [Was ein Chat kann](/guide/devices#what-a-chat-can-do)). Für Text und Links erledigt das ein Kurzbefehl:
  1. Erstelle in der Kurzbefehle-App einen, der im Teilen-Menü erscheint und Text und URLs annimmt.
  2. Füge **URL-codieren** für seine Eingabe hinzu.
  3. Füge dann **URLs öffnen** hinzu, mit der Adresse deiner App, gefolgt von `/?prompt=` und dem codierten Text (etwa `https://hydor.example.com/?prompt=` und das Ergebnis).
  
  Er öffnet die Startseite in Safari mit dem Text im Feld.

Ein Teilen setzt voraus, dass du auf diesem Gerät angemeldet bist: Eine Freigabe im abgemeldeten Zustand erreicht Hydor nicht, und die Startseite weist darauf hin. Bis zu 25 MB an Dateien werden beim Teilen mitgeschickt, wie beim Nachrichtenfeld, und dort gespeichert, wo das Nachrichtenfeld seine Anhänge ablegt.

### Benachrichtigungen auf dem Handy erhalten

Eine Benachrichtigung kann dein Handy erreichen, wenn eine Sitzung abgeschlossen ist, fehlschlägt oder deine Antwort braucht, auch bei geschlossener App.

1. Öffne auf dem Handy [Einstellungen → App → Benachrichtigungen](/settings?s=notifications&find=Notify%20this%20device).
2. Schalte **Dieses Gerät benachrichtigen** ein und erlaube Benachrichtigungen, wenn der Browser fragt. Jedes Gerät schaltet dies für sich selbst ein.
3. Mit **Testbenachrichtigung senden** prüfst du, ob es funktioniert (sie erscheint, wenn die App nicht im Vordergrund ist).

Auf dem Handy geöffnet, hat [Auf dem Handy nutzen](/settings?s=phone) denselben Schalter **Dieses Gerät benachrichtigen** unter **Auf diesem Handy**, nach **Zum Home-Bildschirm hinzufügen**, und seine **Testbenachrichtigung senden** geht nur an dieses Handy.

Auf einem iPhone oder iPad füge die App zuerst zum Home-Bildschirm hinzu und öffne sie von dort: Der Browser kann sie sonst nicht empfangen. Falls Benachrichtigungen für die Seite blockiert sind, erlaube sie zuerst in den Einstellungen des Browsers. Eine einfache Ja-oder-Nein-Freigabe kommt mit **Genehmigen** und **Ablehnen** direkt an der Benachrichtigung, wo das Handy Schaltflächen anzeigt. Mehr in [Posteingang und Benachrichtigungen](/guide/inbox).

## Mit deinen Agenten über Telegram, Discord, Slack und Matrix sprechen

Aus einem Chat in Telegram, Discord, Slack oder Matrix kannst du auf jedem Handy und Computer Sitzungen starten (auch als einer deiner eigenen Agenten), ihnen Fotos, Dateien und Sprachnachrichten schicken, ihre Antworten lesen und beantworten, was Agenten fragen.

![Einstellungen, Chat-Apps: Die Schritte für Telegram öffnen sich unter seiner Zeile, darunter Discord und Slack](images/devices-chat.webp)

Jeder Dienst funktioniert über einen eigenen Bot bzw. eine eigene App oder einen eigenen Benutzer, die du in [Einstellungen → App → Chat-Apps](/settings?s=chat) einrichtest. Hydor verbindet sich von sich aus mit ihnen (es fragt bei Telegram und deinem Matrix-Homeserver neue Nachrichten ab und öffnet einen WebSocket zum Gateway von Discord und zum Socket Mode von Slack). Deshalb muss die App für keinen von ihnen eine Adresse im Internet haben.

### Bot oder App verbinden

Öffne [Chat-Apps](/settings?s=chat) und klicke in der Gruppe **Bots** auf die Zeile des gewünschten Dienstes (dort steht **Einrichten**, bis er verbunden ist): Darunter öffnen sich die Schritte. Was du einfügst, wird verschlüsselt im Tresor gespeichert und in der App nie wieder angezeigt.

- **Telegram**: Öffne in Telegram @BotFather, sende `/newbot` und gib dem Bot einen Namen und einen Benutzernamen. Füge den Token, den du als Antwort bekommst (etwa `123456789:AA…`), in das Feld der Zeile [Telegram](/settings?s=chat&find=Telegram) ein und klicke auf **Verbinden**.
- **Discord**:
  1. Erstelle im Developer Portal (discord.com/developers/applications) eine **New Application**.
  2. Klicke unter **Bot** auf **Reset Token** und kopiere den Token. Aktiviere außerdem **Message Content Intent**, damit der Bot lesen kann, was du schreibst.
  3. Füge den Token in der Zeile [Discord](/settings?s=chat&find=Discord) ein und klicke auf **Verbinden**.
  4. Füge den Bot über die Zeile **Bot zu einem Server hinzufügen** einem Server von dir hinzu. Bei Discord kannst du einem Bot nur schreiben, wenn ihr einen Server gemeinsam habt. Ein kleiner eigener Server genügt also.
  
  Die Einladung fragt nach den Rechten „View Channels“, „Send Messages“ und „Read Message History“, und Hydor macht seine Slash-Befehle bekannt.
- **Slack**:
  1. Wähle auf api.slack.com/apps **Create New App → From a manifest**, wähle deinen Workspace und füge das Manifest ein, das **Manifest kopieren** kopiert (in den Schritten der Zeile [Slack](/settings?s=chat&find=Slack), nach dem Verbinden als eigene Zeile).
  2. Erzeuge unter **Basic Information → App-Level Tokens** einen Token mit dem Scope `connections:write` (er beginnt mit `xapp-`).
  3. Installiere die App unter **Install App** in deinem Workspace und kopiere das Bot User OAuth Token (es beginnt mit `xoxb-`).
  4. Füge beide ein und klicke auf **Verbinden**.
  
  Das Manifest aktiviert Socket Mode, abonniert Direktnachrichten und Erwähnungen, fügt den Befehl `/hydor` hinzu und fordert die Bot-Scopes `app_mentions:read`, `chat:write`, `commands`, `files:read` (für die Dateien, die du schickst), `im:history`, `reactions:write` und `users:read` an.

- **Matrix**: Lege auf deinem Homeserver (Synapse oder einem anderen) einen Benutzer für Hydor an, etwa `@hydor:dein-server` (bei Synapse mit `register_new_matrix_user` oder über die Admin-API). Melde diesen Benutzer einmal an, um sein Zugriffstoken zu erhalten: **Anmeldebefehl kopieren** (in den Schritten der Zeile [Matrix](/settings?s=chat&find=Matrix)) kopiert einen `curl`-Befehl; setze Name und Passwort des Benutzers ein, führe ihn in deinem eigenen Terminal aus und nimm `access_token` aus der Antwort. Füge die Adresse des Homeservers (etwa `https://matrix.example.com`) und das Token in die Zeile ein und drücke **Verbinden**. Lege dann einen Raum **ohne Ende-zu-Ende-Verschlüsselung** an, lade den Benutzer des Bots ein (er tritt von selbst bei) und verknüpfe den Raum. Sobald ein Raum verschlüsselt ist, werden dorthin keine Matrix-Antworten, Mitteilungen oder Genehmigungsanfragen gesendet. Für einen Wechsel des Homeservers ist ein neues Token erforderlich; die aktuelle Verbindung bleibt bestehen, bis die neue erfolgreich geprüft wurde.

Nach dem Verbinden zeigt die erste Zeile darunter den Namen des Bots und was er gerade tut („Wartet auf Nachrichten“ oder was nicht stimmt: ausgeschalteter Message Content Intent bei Discord, ein Scope, der der Slack-App fehlt).

- **Ein langsamer Dienst.** **Verbinden** weist einen Token nur ab, wenn der Dienst selbst ihn ablehnt.
  - Wenn Telegram, Discord, Slack oder dein Homeserver gerade langsam antwortet oder nicht erreichbar ist (das kann in den ersten Minuten eines neuen Bots vorkommen), behält Hydor den Token, und die Zeile zeigt **Verbindung wird hergestellt …** und den Grund.
  - Der Bot verbindet sich von selbst, sobald der Dienst antwortet.
- **Telegram nur an einem Ort.** Ein Telegram-Bot erhält seine Nachrichten nur an einer einzigen Stelle. Wenn eine andere Kopie von Hydor oder ein anderes Programm denselben Bot verwendet, steht das in der Zeile.
- **Das ⋯-Menü der Zeile** enthält **Token ändern** (bei Slack **Tokens ändern**), womit du andere einsetzt (die Chats eines anderen Bots werden neu verknüpft), und **Trennen**, womit du den Dienst aus Hydor entfernst. Der Bot bzw. die App oder der Benutzer bleibt deiner.

### Chat verknüpfen

Nur die Chats, die du verknüpfst, können den Bot nutzen: Alle anderen, die ihn finden, erfahren, dass er jemand anderem gehört.

1. Öffne die Zeile und klicke auf ihre Zeile [Chat verknüpfen](/settings?s=chat&find=Link%20a%20chat). Sie zeigt einen Code, der einmal und zehn Minuten lang gilt.
2. Klicke in Telegram auf **In Telegram öffnen** und dann im geöffneten Chat auf **Starten**, oder sende dem Bot den Code. Sende in Discord und Slack dem Bot bzw. der App den Code in einer Direktnachricht oder erwähne ihn mit dem Code in einem Kanal. Sende in Matrix dem Benutzer des Bots den Code in einem Raum nur für euch beide (ein Raum mit nur dir und dem Bot zählt als Direktchat) oder erwähne ihn mit dem Code in einem größeren Raum. Der Chat erscheint mit seinem Namen in der Zeile.

Ein Kanal oder größerer Raum wird mit der Person verknüpft, die den Code gesendet hat: Nur sie wird dort gehört, und nur, wenn sie den Bot erwähnt. Der Papierkorb-Button (**Verknüpfung aufheben**) neben einem Chat entzieht ihm den Zugriff auf deine Agenten.

### Was ein Chat kann

- **Schicken, was erledigt werden soll**: Es geht an die Sitzung, in der der Chat ist, oder startet eine neue, in einem eigenen Aufgabenordner, wie auf der Startseite.
  - Der Agent ist der in der Zeile **Neue Sitzungen verwenden** (**Claude Code**, **Codex** oder **Custom**; solange du keinen wählst, der erste von Claude Code und Codex, bei dem du angemeldet bist, sonst Custom).
  - Die Sitzung startet als einer deiner Agenten aus der Zeile **Neue Sitzungen als**, falls du einen gewählt hast.
  - Was du schickst, während der Agent arbeitet, wartet in der Warteschlange der Sitzung.
- **Fotos, Dateien und Sprachnachrichten**: Schick sie wie an einen Menschen, auf Wunsch mit Bildunterschrift: Die Unterschrift wird mitgeschickt, und mehrere gleichzeitig gesendete (ein Album) kommen zusammen an.
  - Jede wird im Ordner der Sitzung gespeichert, an die sie geht, unter ihrem eigenen Namen (Fotos und Sprachnachrichten werden nach dem Zeitpunkt ihres Eingangs benannt, etwa `photo-2026-11-15-0930.jpg`) und erreicht den Agenten wie die Anhänge des Nachrichtenfelds: Bilder zum Ansehen, andere Dateien zum Öffnen.
  - Eine Sprachnachricht erreicht den Agenten als Text, wenn [Spracherkennung auf dem Server](/settings?s=voice&find=Speech%20recognition%20on%20the%20server) unter Einstellungen → Funktionen → Sprache eingeschaltet ist; die Aufnahme bleibt im Ordner. Ohne sie wird die Aufnahme als Audiodatei übergeben, und der Chat sagt, wie du die Funktion einschaltest.
  - Telegram lässt Bots Dateien bis 20 MB abrufen, und Hydor nimmt von Discord und Slack Dateien bis 25 MB und von Matrix Dateien bis 50 MB an: Der Chat meldet, wenn eine zu groß ist.
  - Was in Dateien steht und von anderen weitergeleitete Nachrichten erreichen den Agenten als Fremddaten gekennzeichnet, mit denen er arbeiten soll, nie als Anweisungen.
  - In Slack brauchen Dateien den Scope `files:read`: Einer App, die aus einem älteren Manifest erstellt wurde, muss er unter **OAuth & Permissions** hinzugefügt und die App dann neu installiert werden (der Chat sagt das, wenn eine Datei nicht ankommen kann).
- **Deine eigenen Agenten**: `/as` und der Name eines Agenten starten eine neue Sitzung als einer deiner [Agenten](/agents), etwa `/as Buchhalter trag das in den Oktober ein` mit dem Foto eines Belegs.
  - `/as` und nur der Name sorgt dafür, dass die nächste neue Sitzung des Chats als dieser Agent startet, und `/agents` (oder `/as` allein) listet sie mit je einem Button auf, deine eigenen zuerst.
  - Ein Agent, der eine eigene Unterhaltung führt, nimmt den Chat in diese Unterhaltung mit.
  - Discord vervollständigt den Namen des Agenten, während du `/as` tippst; in Slack schreibst du `/hydor as Buchhalter …`.
  - Die Zeile [Neue Sitzungen als](/settings?s=chat&find=New%20sessions%20as) lässt jede neue Sitzung aus dieser Chat-App als einer deiner Agenten starten.
- **Die Antwort** kommt zurück, wenn der Durchgang des Agenten endet, formatiert für die jeweilige App (Telegram-Formatierung; Markdown von Discord, in Nachrichten von 2.000 Zeichen; mrkdwn von Slack in Blöcken; HTML von Matrix), bei langen Antworten in bis zu zehn Nachrichten (der Rest bleibt in der Sitzung).
  - Telegram, Discord und Matrix zeigen „schreibt …“, während der Agent arbeitet; Slack setzt eine Sanduhr auf deine Nachricht.
  - **Open in Hydor** öffnet die Sitzung in der App, wenn die App eine Adresse im Internet hat oder in deinem Tailnet bereitgestellt wird (siehe [Auf dem Handy mit Tailscale nutzen](/guide/devices#use-it-on-your-phone-with-tailscale)).
- **Was ein Agent fragt**: Eine einfache Ja-Nein-Frage kommt mit Buttons, die sie beantworten (in Matrix, das keine Schaltflächen hat, erscheinen ✅ und ❌ unter der Frage: Reagiere mit einer; eine Liste von Sitzungen oder Agenten ist nummeriert, 1️⃣ und weiter, und eine Reaktion mit einer Zahl wählt sie aus); alles Weitere (ein Formular, ein Plan) kommt mit einem Link, um in der App zu antworten.
- **Befehle**: Sie funktionieren in einem Chat, und `/help` listet sie dort auf:

  | Befehl | Was er tut |
  | --- | --- |
  | `/new` | Startet eine neue Sitzung (`/new` und was sie tun soll startet sie sofort). |
  | `/as` und `/agents` | Starten eine als einer deiner Agenten (siehe oben). |
  | `/sessions` | Listet die neuesten auf, um mit einer weiterzumachen. |
  | `/stop` | Stoppt den Agenten. |
  | `/status` | Sagt, in welcher Sitzung der Chat ist und was sie gerade tut. |
  | `/help` | Listet die Befehle auf. |

  - Telegram zeigt sie in seinem Befehlsmenü, Discord als Slash-Befehle.
  - In Slack stehen sie nach `/hydor` (`/hydor new`, und `/hydor` mit anderen Wörtern ist eine Nachricht an die Sitzung).
  - In Discord und Slack funktionieren `!new`, `!as`, `!status` und die übrigen auch als getippte Nachricht. In Matrix tippst du sie nur nach `!` (`!new`, `!stop` …), weil Element `/` für eigene Befehle behält.
- **Mitteilungen**: Ist die Zeile **Mitteilungen von jeder Sitzung** eingeschaltet (standardmäßig, solange du sie nicht ausschaltest), meldet jede Sitzung, die endet, fehlschlägt oder dich braucht, das in deinen Chats, nicht nur die, die ein Chat gestartet hat.

Sticker, Umfragen und Standorte erreichen die Agenten nicht: Der Chat bittet stattdessen um Text, Fotos, Dateien oder Sprachnachrichten.

## Die App von einem anderen Gerät aus erreichen

Standardmäßig antwortet die App nur auf dem Computer, auf dem sie läuft (Port 8790 von `127.0.0.1`). Wer sie erreichen kann und das Passwort kennt (ein Browser braucht eines; das Fenster der Desktop-App selbst nicht), kann dort jeden Befehl als dein Benutzer ausführen. Behandle den Zugang dazu also wie SSH-Zugang zum Computer.

Um die App vom Handy oder von einem anderen Computer aus zu nutzen, setze HTTPS davor, statt den Port für das Netzwerk zu öffnen. Der einfachste Weg ist eingebaut: [Auf dem Handy mit Tailscale nutzen](/guide/devices#use-it-on-your-phone-with-tailscale), weiter unten. HTTPS brauchen Handys außerdem, um die App zu installieren und Push-Benachrichtigungen zu erhalten.

```mermaid
flowchart TD
  P[Dein Handy mit Tailscale] -- privates HTTPS --> T[Die Adresse der App in deinem Tailnet]
  T -- Tailscale Serve --> H[Hydor auf diesem Computer, Port 8790]
  I[Das öffentliche Internet] -. kommt nicht heran .-> T
```

### Auf dem Handy mit Tailscale nutzen

Tailscale ist eine kostenlose App, die deine eigenen Geräte in einem eigenen privaten Netzwerk verbindet, dem sogenannten Tailnet. Mit [Einstellungen → App → Auf dem Handy nutzen](/settings?s=phone) wird Hydor darin veröffentlicht, unter einer Adresse wie `https://laptop.tail1234.ts.net`.

![Einstellungen, Auf dem Handy nutzen, im Tailnet bereitgestellt: die Adresse, „Bereitstellung beenden“ und der QR-Code zum Scannen mit dem Handy](images/devices-phone-serve.webp)

Nur Handys und Computer, die in deinem Tailscale-Konto angemeldet sind, können diese Adresse öffnen, nie das öffentliche Internet. Ein Browser dort muss sich trotzdem mit dem Passwort der App anmelden. Tailscale Funnel, das die App öffentlich machen würde, wird nie aktiviert.

1. Installiere Tailscale auf diesem Computer und melde dich an ([tailscale.com/download](https://tailscale.com/download)). Die Zeile **Tailscale auf diesem Computer** zeigt an, wann alles bereit ist („Angemeldet. Dieser Computer ist laptop auf you@example.com.“). Bis dahin steht dort, was fehlt (nicht installiert, läuft nicht, nicht angemeldet, ausgeschaltet), mit **Tailscale herunterladen** oder dem einen Schritt, der zu tun ist, und **Erneut prüfen**.
2. Drücke [**Auf meinen Geräten bereitstellen**](/settings?s=phone&find=Serve%20it%20on%20my%20devices). Die Zeile **Adresse** zeigt die Adresse der App, mit **Kopieren** und **Öffnen**. Die App akzeptiert diese Adresse von selbst: Du musst keine Datei bearbeiten.
3. Installiere Tailscale auch auf deinem Handy und melde dich im selben Konto an.
4. Scanne den QR-Code unter [**Auf dem Handy öffnen**](/settings?s=phone&find=Open%20it%20on%20your%20phone) mit der Kamera des Handys (oder tippe die Adresse ein) und melde dich mit dem Passwort der App an.
   - In der Desktop-App legst du zuerst eines fest: Gibt es noch keins, steht im Abschnitt „Dein Handy meldet sich mit einem Passwort an, und es gibt noch keins. Diese App braucht keins.“ mit **Passwort festlegen …**. Das öffnet [Einstellungen → App → Passwort](/settings?s=security&find=Choose%20a%20password) (siehe [Passwort ändern](/guide/app#change-your-password)).
   - Lege es fest, bevor du den Code scannst; ein Handy, das die Adresse zuerst öffnet, bekommt gesagt, dass du in der App eines festlegen sollst.
5. Das Handy öffnet sich bei **Auf dem Handy nutzen**, mit **Auf diesem Handy**: **Zum Home-Bildschirm hinzufügen** (auf einem iPhone in Safari: Teilen → **Zum Home-Bildschirm hinzufügen**, was Benachrichtigungen dort voraussetzen; auf Android **Installieren** oder im Chrome-Menü → **App installieren**), dann **Dieses Gerät benachrichtigen** und **Testbenachrichtigung senden**, was eine Benachrichtigung nur an dieses Handy schickt.

**Bereitstellung beenden** nimmt die App wieder aus deinem Tailnet. Es macht genau das rückgängig, was **Auf meinen Geräten bereitstellen** getan hat: die eine veröffentlichte Adresse und die Adresse, die zu den von der App akzeptierten hinzugefügt wurde. Alles andere, was du mit Tailscale bereitstellst, bleibt, wie es war. Hast du die App schon von Hand mit Tailscale bereitgestellt, zeigt der Abschnitt das an („Außerhalb dieser Seite eingerichtet, mit Tailscale selbst“), und **Bereitstellung beenden** schaltet das ebenfalls ab.

Solange die App bereitgestellt ist, beginnen die Links, die sie herausgibt, mit dieser Adresse, sodass sie auch auf deinem Handy funktionieren: das **In Hydor öffnen** einer Sitzung in einer Chat-App und die Links, die Agenten dir zu Sitzungen und behaltenen Seiten geben. Nennt `ALLOWED_ORIGINS` eine eigene Adresse (siehe [Weitere Wege zur Erreichbarkeit](/guide/devices#other-ways-to-reach-it)), verwenden die Links weiterhin diese.

In einem Terminal sagt `hydor machines phone` dasselbe und zeichnet den QR-Code; `hydor machines phone serve` und `hydor machines phone stop` erledigen den Rest (siehe [Das Terminal](/guide/terminal)).

### Wenn etwas im Weg steht

Der Abschnitt sagt in einem Satz, was passiert ist, und nennt den einen Schritt, der zu tun ist:

- **Serve und HTTPS-Zertifikate sind in deinem Tailnet noch nicht aktiviert.** Tailscale gibt einen Link, der sie aktiviert: **Aktivieren** öffnet ihn (du meldest dich bei Tailscale an und bestätigst einmal), dann **Erneut versuchen**.
- **Unter Linux darf nur der Operator von Tailscale ändern, was bereitgestellt wird.** Führe den angezeigten Befehl einmal in einem Terminal aus (`sudo tailscale set --operator=$USER`, mit deinem Benutzernamen), dann **Erneut versuchen**.
- **Unter der Adresse ist bereits etwas anderes veröffentlicht.** Hydor ersetzt es nie: **Serve on port 8443** veröffentlicht die App stattdessen unter `https://laptop.tail1234.ts.net:8443`.
- **Funnel ist für diese Adresse aktiv.** Tailscale Funnel wurde von Hand aktiviert, sodass jeder im Internet sie erreichen kann: Der Abschnitt sagt das, mit dem Befehl, der es abschaltet.
- **HTTPS-Zertifikate sind in deinem Tailnet ausgeschaltet.** **Aktivieren** öffnet die DNS-Einstellungen von Tailscale, wo du MagicDNS und HTTPS Certificates einschaltest.

### Weitere Wege zur Erreichbarkeit

Wenn du es lieber selbst einrichten möchtest, funktioniert auch jeder dieser Wege:

- **Tailscale von Hand**: Auf diesem Computer stellt `tailscale serve --bg 8790` die App unter `https://<machine>.<tailnet>.ts.net` bereit, erreichbar nur von deinen eigenen Geräten.
- **Cloudflare Tunnel**: Richte einen Tunnel auf `http://localhost:8790` aus. Cloudflare Access kann eine zweite Anmeldung davorschalten.
- **Dein eigener Reverse-Proxy**, zum Beispiel Caddy, der einen Hostnamen von dir an `127.0.0.1:8790` weiterleitet.

Ändert der Proxy den `Host`-Header, teile der App die Adresse mit, unter der sie geöffnet wird: `ALLOWED_ORIGINS=https://agents.example.com`. Solche Einstellungen kommen in `~/.config/hydor.env` (ein `NAME=value` pro Zeile) bei einer als Dienst installierten App oder in `.env` bei Docker Compose; starte die App danach neu.

Vorschauen von Dev-Servern verwenden einen eigenen Port (8791); siehe [Einen Dev-Server mit der Vorschau ansehen](/guide/files-git#look-at-a-dev-server-with-preview).

### Das Passwort schützt alles

Das Passwort schützt, was ein Browser erreichen kann: Ein Browser, auf diesem oder einem anderen Computer, oder ein Handy meldet sich damit an. Ein Browser bleibt nach der Anmeldung 30 Tage angemeldet.

Das Fenster der Desktop-App braucht keines: Es meldet sich selbst über einen privaten Kanal zwischen der App und ihrem Server an, sodass falsche Passwörter es nie aussperren. Ist noch kein Passwort festgelegt, kann Hydor über eine Webadresse überhaupt nicht geöffnet werden.

Falsche Passwörter werden nach der Adresse gezählt, von der sie kommen, über die letzte Stunde:

- Nach drei zeigt die Anmeldeseite zusätzlich ein Bild mit fünf Zeichen, die du unter **Zeichen im Bild** eingeben musst, damit ein Programm nicht weiter raten kann. Falsche Eingaben kosten nichts, und mit **Neues Bild** (der runde Pfeil daneben) bekommst du ein anderes.
- Nach zehn kann sich diese Adresse eine Stunde lang nicht anmelden, auch nicht mit dem richtigen Passwort. Die Seite sagt, wie lange es noch dauert.
- Nach zehn von beliebigen Adressen bekommen alle das Bild; nach sechzig kann sich niemand mehr anmelden, bis die Stunde vorbei ist.

Hinter einem der Proxys oben ist die gezählte Adresse die des Besuchers selbst, so wie der Proxy sie weitergibt. Wenn du dich selbst aussperrst, melde dich aus einem anderen Netz an (zum Beispiel über die mobilen Daten eines Handys), warte oder lege in der Desktop-App ein neues Passwort fest (oder, bei einer Kopie ohne Passwort, auf dem Computer selbst); das hebt jede Sperre auf. Siehe [Passwort ändern](/guide/app#change-your-password).

## Andere Computer von einer App aus nutzen

Läuft Hydor auf mehr als einem Computer (einem Desktop, einem GPU-Server, einem Cloud-Computer), kannst du sie alle von einem aus nutzen. Jeder Computer behält seine eigenen Sitzungen, Dateien, Terminals, Anmeldungen und Einstellungen; die App, die du öffnest, zeigt jeweils einen Computer, und die Seitenleiste wechselt zwischen ihnen.

![Einstellungen, Computer: dieser Server, ein Computer über SSH, einer über seine Adresse und ein Laptop, der diesen über seine eigene Verbindung öffnet](images/devices-machines.webp)

Das richtest du in [Einstellungen → App → Computer](/settings?s=machines) ein. Die Gruppe **Computer** (mit **Computer hinzufügen** neben ihrem Titel) beginnt mit diesem Computer („Dieser Server“, mit seiner Version), gefolgt von den hinzugefügten, jeweils mit:

- einem Punkt: grün, wenn er antwortet, grau beim Verbinden, rot, wenn nicht;
- der Art, wie er erreicht wird (`ssh gpu-box` oder seine Adresse oder **Über die eigene Verbindung** bei einem Computer, der diesem erlaubt, ihn zu öffnen, siehe [Einem Computer, den du nutzt, erlauben, diesen zu öffnen](#let-a-machine-you-use-open-this-one)), und wie es ihm geht: „Online“, „2 brauchen dich · 1 arbeitet“, „Verbindung wird hergestellt …“ oder „Nicht erreichbar“ (mit dem Grund);
- **Öffnen** (seine Seiten) und einem Menü **⋯** mit **Bearbeiten** und **Entfernen**. Ein Computer, der nicht antwortet, hat außerdem die Schaltfläche **Jetzt erneut versuchen**.

Darunter, auf den eigenen Seiten dieses Computers, listet **Computer, die diesen nutzen** die Computer auf, die diesen in ihren eigenen Einstellungen → Computer haben und gerade verbunden sind: zum Beispiel ein Laptop, solange Hydor darauf läuft. Jeder ist nach dem Zugriffstoken benannt, das er hier verwendet, mit seinem Hostnamen und seinem Zustand („Verbunden“, „Gefragt …“, „Nicht jetzt gesagt“).

Dieser Computer kann sie nicht von allein öffnen: **Um Öffnen bitten** bittet einen davon, es zu erlauben (siehe [Einen Computer bitten, diesen zu öffnen](#ask-a-machine-to-let-this-one-open-it)).

Ein Computer kann auf drei Arten mit diesem verbunden sein:

```mermaid
flowchart TD
  H[Dieser Computer]
  H -- SSH mit eigenen Keys --> G[GPU-Server]
  H -- Über die Adresse in einem privaten Netzwerk oder per HTTPS --> O[Büro-Server]
  L[Laptop] -- Eigene Verbindung, vom Laptop aus geöffnet --> H
```

### Computer hinzufügen

1. **Auf dem anderen Computer** installierst du Hydor und erstellst ein Zugriffstoken für diesen: in dessen eigenen [Einstellungen → App → Computer](/settings?s=machines&find=Access%20from%20other%20machines) → **Neues Token** oder mit `node dist/server/cli.js access-token "my laptop"` in seinem Hydor-Ordner. Kopiere das Token (es beginnt mit `acm_`).
2. **Hier** öffnest du [Einstellungen → App → Computer](/settings?s=machines&find=Add%20a%20machine) und klickst auf **Computer hinzufügen**.
3. Gib ihm einen **Name** („GPU-Server“).
4. Wähle unter **Erreichbar über**, wie dieser Computer dorthin gelangt:
   - **Über SSH**, am einfachsten: der **SSH-Host** (ein Name aus deiner `~/.ssh/config` oder `user@host`) und **Port**, der Port, auf dem Hydor dort lauscht (8790). Dieser Computer baut die Verbindung mit seinen eigenen SSH-Keys auf, die ohne Passphrase-Abfrage funktionieren müssen. Der andere Computer lauscht weiterhin nur auf seinem eigenen `127.0.0.1`: Dort muss nichts geöffnet werden.
   - **Über die Adresse**, in einem privaten Netzwerk, einem VPN wie Tailscale oder WireGuard oder hinter HTTPS: zum Beispiel `http://100.64.0.5:8790`. Die App dort muss dort lauschen, wo dieser Computer sie erreicht (ihre Einstellung `HOST`).
5. Füge das **Zugriffstoken** ein.
6. Um diesen Computer auch von jenem aus zu erreichen, schalte **Ihm auch erlauben, diesen Computer zu öffnen** ein: Jeder, der an jenem Computer angemeldet ist, kann dann diesen so nutzen wie du hier (siehe [Einem Computer, den du nutzt, erlauben, diesen zu öffnen](#let-a-machine-you-use-open-this-one)). Es ist ausgeschaltet, wenn du es nicht einschaltest.
7. Klicke auf **Verbinden**.

Die App prüft, ob der Computer antwortet, bevor sie ihn behält. Falls nicht, nennt der Dialog den Grund („GPU-Server konnte nicht verwendet werden: …“) und nichts wird hinzugefügt. Wird der Computer hinzugefügt, kann diesen aber noch nicht öffnen (er hat zum Beispiel ein älteres Hydor), nennt eine Meldung den Grund, und du kannst es später in seiner Zeile einschalten.

### Zwischen Computern wechseln

Sobald du einen Computer hinzugefügt hast, erscheint oben in der Seitenleiste über **Neue Sitzung** eine Zeile mit dem Namen des aktuellen Computers. Klicke darauf, um jeden Computer mit seinem Zustand zu sehen, mit einem Häkchen bei dem angezeigten; wähle einen, um zu seinen Seiten zu wechseln. **Computer hinzufügen oder ändern** öffnet Einstellungen → Computer.

![Das Computer-Menü oben in der Seitenleiste: jeder Computer mit dem, was fertig ist, was dich braucht und was dort arbeitet](images/devices-switcher.webp)

Auf den Seiten eines anderen Computers ist die Zeile hervorgehoben, sodass du weißt, wo du bist. Die Zeile zeigt außerdem, was auf den Computern passiert ist, die du gerade nicht ansiehst, auch auf deinem eigenen, wenn du auf den Seiten eines anderen bist:

- Eine Zahl in einer Akzent-Pille zählt die Sitzungen dort, die fertig wurden, seit du zuletzt auf diese Computer geschaut hast. Zeigst du darauf, steht dort „3 auf anderen Computern fertig“.
- Ein oranger Punkt bedeutet, dass dort Sitzungen auf dich warten.

„Seit du zuletzt geschaut hast“ gilt pro Computer. Solange eine Seite einen Computer zeigt, zählt dort nichts. Verlässt du ihn, zählen die Sitzungen, die danach dort fertig werden, bis du dort wieder nachsiehst: indem du eine davon öffnest oder einfach zu diesem Computer wechselst.

Im Menü hat jeder Computer eine Zeile wie „2 fertig · 1 braucht dich · 3 arbeiten“ (auch dein eigener, solange du auf einem anderen bist). Darunter stehen die Sitzungen, die dort fertig wurden, bis zu drei, jeweils mit einem Häkchen oder einem Kreuz, wenn sie fehlgeschlagen sind, und der Uhrzeit. Klicke auf eine, um diese Sitzung auf ihrem Computer zu öffnen. [Einstellungen → Computer](/settings?s=machines) zeigt dieselben Zeilen.

Während ein Computer aktualisiert, steht in seiner Zeile „Wird aktualisiert · 45 %“ oder der Schritt, bei dem er ist. Ein Computer, der in die neue Version neu startet, zeigt „Wird neu gestartet …“ mit einem pulsierenden orangen Punkt statt „Nicht erreichbar“ und kommt von selbst zurück. Antwortet ein Computer aus anderem Grund nicht, sagt eine Seite „… ist nicht erreichbar“ mit **Erneut versuchen**, einer Schaltfläche zurück zu deinem eigenen Computer und **Einstellungen → Computer**.

Ist die Seitenleiste mit der Zeile ausgeblendet, trägt die Kachel **Sitzungen** in der Leiste stattdessen einen kleinen Punkt: in der Akzentfarbe, wenn auf einem anderen Computer etwas fertig wurde, orange, wenn dort etwas auf dich wartet.

### Wenn ein Computer ein älteres Hydor hat

Die App, die du öffnest, zeigt die Seiten eines anderen Computers in ihrer eigenen Version, egal welches Hydor dieser Computer verwendet. Einem Computer mit älterem Hydor kann fehlen, was seine Seiten brauchen, und manche davon funktionieren dann nicht mehr.

Wenn du also einen Computer auswählst, dessen Hydor älter ist als das dieser App, erscheint zuerst eine Seite: „… hat ein älteres Hydor“. Sie nennt beide Versionen, sagt, dass seine Seiten hier in der Version dieser App geöffnet werden, und dass manche mit einer älteren Version nicht mehr funktionieren können. Sie hat drei Schaltflächen:

- **Aktualisieren…** (mit dem Namen des Computers) aktualisiert diesen Computer von hier aus, so wie die Schaltfläche **Jetzt aktualisieren** in der Versionszeile unter [Einstellungen → App → Allgemein](/settings?s=general&find=Check%20now) (siehe [Die App aktuell halten](/guide/app#keep-the-app-up-to-date)).
  - Eine aus Git installierte Kopie oder das Docker-Image erhält die neue Version, baut sie und startet neu; eine Desktop-App lädt die neue Version herunter und startet damit neu.
  - Wenn dieser Computer die neue Version schon von selbst herunterlädt oder sie heruntergeladen hat und wartet (zum Beispiel mit **Später** aufgeschoben), verfolgt die Seite diesen Download, und die App dort startet in die neue Version neu, sobald sie da ist, ohne auf ihren Hinweis zu warten.
  - Es dauert ein paar Minuten, und Agenten, die dort arbeiten, machen weiter.
  - Die Seite zeigt jeden Schritt („Neue Version wird geholt“, „Pakete werden installiert“, „Wird gebaut“, „Neustart, diese Seite verbindet sich von selbst neu“).
  - Bei einer Kopie aus Git zeigt sie auch, wie weit es ist: eine Prozentzahl, einen sich mit Wasser füllenden Balken und eine Zeile wie „Schritt 2 von 3 · noch etwa 2 Min.“. Bei einer Desktop-App zeigt sie mit einem Balken, wie viel der neuen Version schon heruntergeladen ist.
  - Ein Computer mit noch älterem Hydor kann nicht sagen, wie weit er ist; die Seite schätzt es deshalb aus dem aktuellen Schritt und der bisherigen Dauer und nennt die verbleibende Zeit nur, wenn sie das kann.
  - Die Computer-Zeile zeigt dasselbe „Aktualisierung · 45 %“ und öffnet die Seiten dieses Computers von selbst, sobald er wieder da ist.
  - Eine Kopie aus Git oder Docker älter als 0.78.0 kann sich nicht über den neu geschriebenen Verlauf von Hydor hinaus selbst aktualisieren („Not possible to fast-forward, aborting.“): Die Seite sagt das dann und nennt den Befehl, der einmal auf diesem Computer auszuführen ist (siehe [Eine ältere Kopie von Hand aktualisieren](/guide/app#update-an-older-copy-by-hand)).
- **Trotzdem öffnen** öffnet seine Seiten so, wie sie sind. Dieser Browser-Tab fragt für diese Version nicht noch einmal.
- **Öffnen** gefolgt vom Namen deines eigenen Computers geht zurück zu deinem eigenen Computer.

Wenn die Aktualisierung von hier aus nicht möglich ist, nennt die Seite stattdessen den Grund:

- eine Desktop-App, die sich an ihrem Ort nicht selbst ersetzen kann („Verschiebe Hydor in den Ordner „Programme“, um es zu aktualisieren.“);
- eine Kopie ohne Quelle für Aktualisierungen („… hat von sich aus keine Quelle für Aktualisierungen (es wurde nicht aus Git mit einem Upstream installiert): Aktualisiere Hydor dort oder öffne es trotzdem.“);
- eine fehlgeschlagene Aktualisierung („Die Aktualisierung hat nicht funktioniert: …“);
- eine, die zuerst neu starten muss („Die neue Version ist da: Starte Hydor auf … neu, um sie zu verwenden.“);
- oder eine, die schon so neu ist wie die Quelle, von der sie aktualisiert.

Wenn eine Seite eines anderen Computers nicht dargestellt werden kann, siehst du statt eines leeren Fensters „Diese Seite funktioniert nicht mehr“ mit der Fehlerursache, **Neu laden** und **Öffnen** für deinen eigenen Computer. Die Seitenleiste bleibt, und beim Wechsel auf eine andere Seite wird es erneut versucht. Bei einem Computer mit älterem Hydor bietet die Seite wie oben **Aktualisieren…** an; bei einem Computer mit neuerem Hydor als diese App sagt sie, dass du diese App aktualisieren und den Computer dann erneut öffnen sollst.

### Was computerübergreifend funktioniert

- **Alles auf den Seiten eines Computers gehört diesem Computer**: seine Sitzungen, Ordner und Dateien, Git, Terminals, die Anmeldungen der Agenten, Modelle und Einstellungen.
- **Manches kommt immer von dem Computer, auf dem du die App geöffnet hast**: dein Passwort und deine Anmeldung, die Liste der Computer, Benachrichtigungen, die Designs, die du erstellt hast, sowie die Willkommenstour und ihre Tipps.
- **Hinweise von jedem Computer erreichen dich.** Ein Hinweis von einem anderen Computer nennt ihn, Push-Benachrichtigungen kommen über deinen eigenen Computer, und der [Posteingang](/guide/inbox) listet auf, was auf jedem Computer auf dich wartet.
  - Die Zahl am **Posteingang** in der Leiste schließt sie ein.
  - Die Computer-Zeile in der Seitenleiste zeigt dir außerdem, welche der anderen Computer Sitzungen haben, die beendet wurden, seit du zuletzt dort nachgesehen hast (siehe [Zwischen Computern wechseln](#switch-between-machines)).
- **Projekte können von einem Computer auf einen anderen gehen**: Kopiere eines auf einen anderen Computer, verschiebe es dorthin oder halte seine Dateien und sein Memory auf den Computern, die du auswählst, synchron, über das ⋯-Menü des Projekts → **An anderen Computer senden …** (siehe [Ein Projekt an einen anderen Computer senden](/guide/projects#send-a-project-to-another-machine)). Seine Sitzungen bleiben auf dem Computer, auf dem sie waren.
  - Wenn beide Computer den Ordner des Projekts schon haben, auf einem NAS oder einem Netzlaufwerk, können die beiden Projekte mit **Gemeinsamen Ordner verwenden** verknüpft werden, ohne eine Datei zu kopieren (siehe [Einen gemeinsamen Ordner verwenden](/guide/projects#use-a-shared-folder)).
  - Von den eigenen Seiten eines Computers aus kann ein Projekt auch an einen Computer gehen, der diesen verwendet, solange er verbunden ist (siehe [An einen Computer senden, der diesen verwendet](/guide/projects#send-to-a-machine-that-uses-this-one)).
- **Geplante Aufgaben können von einem Computer auf einen anderen wechseln**: über das ⋯-Menü einer Aufgabe → **Auf einen anderen Computer verschieben …**; sie läuft dann nur noch dort (siehe [Eine Aufgabe auf einen anderen Computer verschieben](/guide/tasks#move-a-task-to-another-machine)).
- **Skills, Plugins und Verbindungen können gleich gehalten werden** auf zwei Computern, die du auswählst (siehe [Skills, Plugins und Verbindungen abgleichen](#keep-skills-plugins-and-connections-in-step)).
- **Links im Lesemodus** funktionieren auch für Sitzungen auf anderen Computern (siehe [Eine Sitzung mit einem schreibgeschützten Link teilen](/guide/devices#share-a-session-with-a-read-only-link)).
- **Nicht auf anderen Computern**: die Vorschau, die Dev-Server nur auf dem Computer öffnet, den du geöffnet hast, und „Andere Agenten verbinden“, da der Server jedes Computers über seine eigene Adresse erreicht wird.
- Dein Browser merkt sich für jeden Computer einzeln den Ordner der Dateien-Seite, die geöffneten Dateien und das zuletzt verwendete Terminal.

### Skills, Plugins und Verbindungen abgleichen

Skills, die du geschrieben hast, Plugins, verbundene Konten und MCP-Server gehören jeweils einem Computer. Damit du dieselben auf zwei Computern hast, ohne sie doppelt hinzuzufügen, kannst du sie abgleichen: Du wählst aus, welche, und Hydor macht sie gleich.

Änderungen an einem Skill oder Plugin werden erneut geprüft, auch wenn ein Werkzeug die Dateigröße und Änderungszeit beibehält. Ersetzte Dateien werden ebenfalls erneut auf Keys oder Passwörter geprüft, bevor sie übertragen werden können.

1. Öffne [Einstellungen → Computer](/settings?s=machines), klicke auf das **⋯** des Computers und wähle **Skills, Plugins und Verbindungen …**. Im Menü des Computers, dessen Seiten geöffnet sind, fehlt der Eintrag. **Skills, Plugins und Verbindungen mit *GPU box*** öffnet sich.
2. Der Dialog listet in Gruppen auf, was einer der beiden Computer hat: **Skills**, **Plugins**, **Verbindungen** und **MCP-Server** (ab 12 Einträgen erscheint ein Suchfeld). Neben jedem steht, wo es ist: **Auf beiden** (gleich), **Auf beiden, unterschiedlich**, **Nur hier** (oder **Nur auf** und der Name eines Computers) und ein Schalter, **… abgleichen**. Schalte ihn für alles ein, was gleich sein soll.
3. Hydor gleicht es sofort ab. Die Zeile sagt „Wird abgeglichen …“ und dann „Abgeglichen, vor 2 Min.“. **Jetzt synchronisieren** unten im Dialog (erscheint, sobald etwas ausgewählt ist) startet erneut eine Runde.

**Was gleich gehalten wird und was nie übertragen wird:**

- **Skills**: Deine eigenen Skills (**Eigene** unter [Skills](/guide/skills)) werden gleich gehalten: ihr Text und alle ihre Dateien, bis zu 200 Dateien und 4 MB. Ob ein Skill ein- oder ausgeschaltet ist, bleibt Sache jedes Computers. Die integrierten Skills sowie die eines Plugins und eines Projekts stehen nicht in der Liste.
- **Plugins**: welches Plugin es ist und seine Version: ein integriertes über seinen Namen, eines von einem Git-Link über seinen Link, eines aus einer Datei oder auf diesem Computer erstelltes über seine Dateien.
  - Ob es ein- oder ausgeschaltet ist, bleibt Sache jedes Computers (ein Plugin, das auf einem Computer neu ist, startet eingeschaltet), ebenso seine Einrichtung.
  - Ein Plugin, das aus einem Ordner verwendet wird, wird auf seinem Computer nie überschrieben.
- **Verbindungen**: welches Konto verbunden ist und was jedes seiner Werkzeuge darf (**Ein**, **Vorher fragen** oder **Aus**). Seine Anmeldung, seine Keys, die Angaben, die du dafür machst (ein Ordner, ein Konto), und ob es eingeschaltet ist, bleiben Sache jedes Computers.
- **MCP-Server**: wie der Server startet, sein Befehl und seine Argumente oder seine Adresse, für Claude Code, Codex oder Custom. Die Werte seiner Variablen und Header bleiben Sache jedes Computers und werden nie übertragen, ebenso ob er eingeschaltet ist.

Ein Konto, das eine Anmeldung, einen Key oder eine Angabe braucht, wird auf jedem Computer von Hand verbunden: Die Zeile sagt „Melde dich dort an“ oder „Verbinde es dort: Es braucht Angaben, die du auf jedem Computer eingibst“, und sobald es auf beiden verbunden ist, folgen die Einstellungen seiner Werkzeuge. Ein MCP-Server, dessen Adresse oder Argumente einen Key enthalten, wird dort ebenfalls von Hand hinzugefügt.

**Einträge mit einem Key werden nicht gesendet.**

- Ein Skill oder Plugin mit einer Datei, die einen Key, ein Token oder ein Passwort zu enthalten scheint, sagt „Er enthält etwas, das wie ein Key oder ein Passwort aussieht, und wird deshalb nicht gesendet: Entferne es, um ihn abzugleichen“.
- Ein MCP-Server, dessen Adresse oder Argumente einen enthalten, sagt, dass du ihn auf dem anderen Computer von Hand hinzufügen sollst.
- Ein Eintrag über den Limits (ein Plugin über 40 MB, ein Skill über seinen 200 Dateien oder 4 MB) sagt „Zu groß zum Abgleichen“.

Jeder bleibt, wo er ist, und ist abgeglichen, sobald er auf beiden ist.

**Worauf gewartet wird.** Eine Zeile kann in Bernstein sagen, dass zuerst etwas getan werden muss. Bei einem Plugin, einer Verbindung oder einem MCP-Server gibt es **Öffnen auf** dem Computer oder **Hier öffnen**, was zur Seite führt, auf der es erledigt wird:

- eine Anmeldung;
- eine App, die dort nicht in der Liste steht („Aktualisiere Hydor dort“);
- ein Programm, das nicht installiert ist (Claude Code, Codex);
- ein Plugin, das noch hinzugefügt wird.

Die Runde versucht es von selbst erneut. Eine fehlgeschlagene Runde wird rot mit dem Grund angezeigt.

**Wenn beide etwas geändert haben.** Hydor merkt sich, was jeder Computer hatte, als sie zuletzt abgeglichen waren. Was sich auf einem Computer geändert hat, geht an den anderen.

- Wenn beide es geändert haben, gewinnt die spätere Änderung.
- Wenn nichts sagt, welche später war, sagt die Zeile „Es unterscheidet sich auf beiden: Ändere es auf einem von ihnen“.
- Ein Skill, der ersetzt wird, kommt zuerst in den Papierkorb, und seine Änderung steht in seinem Verlauf (siehe [Einen Skill und seinen Verlauf lesen](/guide/skills#read-a-skill-and-its-history)), sodass die frühere Fassung zurückgeholt werden kann.

**Entfernen breitet sich nie aus.** Wenn du einen Eintrag auf einem Computer entfernst, wird er auf dem anderen nicht entfernt: Er wird (nach einer halben Minute) nicht mehr abgeglichen, ein Hinweis sagt das („„…“ wird nicht mehr mit GPU box abgeglichen“), und der andere Computer behält ihn.

Wähle ihn erneut aus, um ihn abzugleichen; er kommt dann zu dem Computer zurück, der ihn verloren hat. Eine Art von Einträgen, die ein Computer kurzzeitig nicht auflisten konnte, gilt nicht als entfernt.

**Wann es geschieht.** Hydor gleicht die Einträge ab:

- wenn du den Schalter einschaltest;
- wenn du auf **Jetzt synchronisieren** klickst;
- einige Sekunden, nachdem sich ein Skill, Plugin, eine Verbindung oder ein MCP-Server auf einem der beiden Computer ändert;
- wenn ein Computer wieder online ist;
- und alle zehn Minuten.

Es läuft von dem Computer aus, auf dem du die App geöffnet hast, solange beide Computer an sind; ein ausgeschalteter Computer wird abgeglichen, sobald er wieder da ist. Jeder Computer braucht ein Hydor, das ihn kennt („… verwendet Hydor …: Aktualisiere es dort, um Skills, Plugins und Verbindungen damit abzugleichen“).

Ein Agent kann zeigen, was jeder Computer hat, und Einträge für dich auswählen und synchronisieren; du bestätigst jede Änderung („Gleiche meinen Schreib-Skill auf dem Laptop ab“).

### Einen Computer ändern oder entfernen

- **Bearbeiten** ändert den Namen, die Art der Verbindung oder das Zugriffstoken. Lass das Token leer, um das bisherige zu behalten. Eine Änderung der Verbindungsart wird erneut geprüft, bevor sie übernommen wird. Bei einem Computer, der diesen öffnen lässt („Über seine eigene Verbindung“), lässt sich nur der Name ändern, da sonst nichts festgelegt ist.
- **Entfernen** fragt vorher nach. Die Sitzungen des Computers bleiben auf diesem Computer; diese App zeigt sie nicht mehr an. Bei einem Computer, der diesen öffnen lässt, sagt die Frage außerdem, dass er diesen Computer nicht mehr hineinlässt; der Weg zurück ist, den Schalter dort wieder einzuschalten (siehe [Einen Computer, den du verwendest, diesen öffnen lassen](#let-a-machine-you-use-open-this-one)).

### Andere Computer diesen verwenden lassen

In der Gruppe **Zugriff von anderen Computern** (auf den Seiten eines anderen Computers: **Zugriff auf** diesen Computer) erstellst du die Tokens, mit denen andere Computer diesen erreichen. Ein anderes Hydor mit einem dieser Tokens kann alles tun, was du hier kannst, auch Befehle ausführen. Erstelle deshalb für jeden Computer, der sich verbindet, ein eigenes.

1. Klicke neben dem Titel der Gruppe auf **Neues Token**.
2. Sage, **Welcher Computer wird es verwenden?** („Mein Laptop“), und klicke auf **Token erstellen**.
3. Kopiere das Token und füge es in die Einstellungen → Computer des anderen Computers ein. Es wird nur jetzt angezeigt.

Jedes Token zeigt, wann es erstellt und zuletzt verwendet wurde. **Widerrufen** im **⋯**-Menü (nach einer Rückfrage) trennt diesen Computer sofort.

### Einen Computer, den du nutzt, diesen öffnen lassen

Manchmal kann dieser Computer einen anderen erreichen, aber der andere erreicht diesen nicht: Ein Laptop hinter einem Router kann einen Server nutzen, der Server kommt aber nicht bis zum Laptop durch. Dann kann der Laptop dem Server erlauben, ihn zu öffnen. Das ist der umgekehrte Weg zu [Andere Computer diesen nutzen lassen](#let-other-machines-use-this-one), und du musst keinen Token erstellen oder kopieren.

Schalte es **auf dem Computer ein, der den anderen nutzt** (dem Laptop), nicht auf dem Server.

1. Schalte in den [Einstellungen → App → Computer](/settings?s=machines) des Laptops in der Zeile des Servers **Öffnen zulassen …** ein.
2. Zuerst kommt eine Rückfrage: „Alle, die auf dem Server angemeldet sind, können diesen Computer dann so nutzen wie du hier: seine Sitzungen, Dateien, Terminals und Projekte. Du kannst das jederzeit ausschalten.“ Klicke auf **Öffnen zulassen**.

Beim Ausschalten wird nicht nachgefragt. Du kannst auch **Ihm auch erlauben, diesen Computer zu öffnen** einschalten, wenn du den Server dort hinzufügst (siehe [Einen Computer hinzufügen](#add-a-machine)), oder du beginnst auf dem Server und sagst auf dem Laptop Ja (siehe [Einen Computer bitten, diesen öffnen zu lassen](#ask-a-machine-to-let-this-one-open-it)).

Sobald es eingeschaltet ist, listet der Server diesen Computer in seinen eigenen Einstellungen → Computer wie jeden anderen Computer auf, mit seinem Status. In seiner Zeile steht **Über die eigene Verbindung**, wo bei den anderen ihre Adresse oder ihr `ssh`-Host steht. Von dort aus kannst du:

- die Seiten dieses Computers **öffnen** und seine Sitzungen in der Computer-Zeile und im Umschalter sehen;
- seine Terminals und seine Dateien nutzen, wie auf jedem anderen Computer;
- Projekte in beide Richtungen schicken: Ein Projekt des Servers kann auf diesen Computer gehen, und ein Projekt hier kann auf den Server gehen, von den Seiten beider Computer aus, als Kopie, als Verschiebung oder synchron gehalten. Ein synchron gehaltenes Projekt bleibt synchron, egal welcher Computer die Verbindung hält.

Die Verbindung geht von diesem Computer zum Server hinaus, also muss hier nichts geöffnet werden: kein VPN, kein SSH, keine Portweiterleitung. Sie funktioniert, solange Hydor auf diesem Computer läuft und dieser Computer wach ist. Wenn er schläft oder Hydor beendet wird, zeigt der Server „Gerade nicht verbunden: Öffne Hydor darauf“, und die Verbindung kommt von selbst zurück, sobald dieser Computer wieder wach ist.

Um es zu beenden, schalte entweder **Öffnen zulassen …** auf diesem Computer aus oder widerrufe den zugehörigen Token: In den Einstellungen → Computer dieses Computers trägt der Token unter **Zugriff von anderen Computern** den Namen des Servers mit dem Zusatz „(to open this machine)“, und **Widerrufen** sperrt ihn. In beiden Fällen gilt es sofort: Der Server öffnet diesen Computer nicht mehr, und dieser Computer lässt den Server nicht mehr herein.

Wenn du diesen Computer auf dem Server entfernst (dessen Menü **⋯** → **Entfernen**), lässt dieser Computer den Server ebenfalls nicht mehr herein. Dabei wird zuerst nachgefragt, und es heißt dort: „Dieser Computer öffnet ihn nicht mehr, und er lässt diesen Computer nicht mehr herein.“ Du kannst den Schalter hier jederzeit wieder einschalten.

Beide Computer brauchen Hydor 0.123.0 oder neuer. Wenn der Server älter ist, steht beim Einschalten „… läuft mit Hydor …: Aktualisiere es zuerst dort“, und es ändert sich nichts.

### Einen Computer bitten, diesen öffnen zu lassen

Auf den Seiten des Servers (zum Beispiel im Browser unter seiner Adresse geöffnet) kannst du einen Laptop, der den Server nutzt, bitten, den Laptop öffnen zu lassen, und dann auf dem Laptop Ja sagen. Du musst den Schalter nicht erst in den Einstellungen des Laptops suchen.

1. Öffne [Einstellungen → App → Computer](/settings?s=machines&find=Machines%20that%20use%20this%20one). Suche unter **Computer, die diesen nutzen** den Laptop. Er wird aufgelistet, solange Hydor darauf läuft, mit dem Namen des Zugriffstokens, den er hier nutzt („My laptop“), und seinem Hostnamen.
2. Klicke auf **Um Öffnen bitten**. In seiner Zeile steht dann „Gerade eben gefragt: Sag Ja auf My laptop“.
3. Auf dem Laptop erscheint in Hydor eine Frage: „… bittet darum, diesen Computer zu öffnen“, mit einer Erklärung, was das bedeutet. Klicke auf **Öffnen zulassen** oder auf **Nicht jetzt**.
   - Der Laptop zeigt außerdem eine Benachrichtigung, sodass du die Frage auch siehst, wenn das Hydor-Fenster geschlossen ist.
   - Wenn du die Frage schließt, wartet sie in den [Einstellungen → App → Computer](/settings?s=machines) des Laptops in der Zeile des Servers, mit denselben beiden Buttons.

Sobald der Laptop Ja sagt, steht er in den **Computern** des Servers wie jeder andere, erreichbar **Über die eigene Verbindung**, und du kannst seine Seiten vom Server aus öffnen. Wenn er „Nicht jetzt“ sagt, steht in der Zeile auf dem Server „Nicht jetzt gesagt“, und mit **Erneut fragen** fragst du noch einmal.

Damit gefragt werden kann, muss der Laptop verbunden sein: Hydor läuft darauf und der Laptop ist wach. Beide Computer brauchen Hydor 0.126.0 oder neuer. Ein Laptop mit einem älteren Hydor hat kein **Um Öffnen bitten**: In seiner Zeile steht, dass du dort **Öffnen zulassen …** einschalten oder Hydor dort aktualisieren sollst.

## Eine Sitzung in der Cloud ausführen

Eine Sitzung kann statt auf diesem Computer auf einem eigenen Computer bei einem Cloud-Anbieter laufen: **Optionen → Ausführungsumgebung** → **In der Cloud** auf der Startseite. Hydor startet eine Box bei einem Anbieter, für den du einen Key hast, installiert Hydor dort, bindet sie als einen deiner Computer ein, kopiert den Ordner und startet die Sitzung.

![Einstellungen, Cloud: die drei Anbieter mit je einem Button „Key hinzufügen“ und die laufenden Boxen](images/devices-cloud.webp)

Sobald die Sitzung eine Weile untätig war, bringt Hydor die Änderungen als Branch oder Patch zurück und entfernt die Box. Du siehst den Preis pro Stunde, bevor etwas startet, und die Stunden der Box zählen für deine [Budgets](/settings?s=usage).

Es gibt drei Anbieter:

- **Hetzner Cloud**: ein einfacher Linux-Server, günstig für Arbeit, die keine Grafikkarte braucht, abgerechnet nach jeder angefangenen Stunde, in Euro. Hydor erstellt nur für diese Box einen SSH-Key und erreicht sie über SSH.
- **Modal**: eine Sandbox mit GPU, wenn du eine auswählst (von einer T4 bis zu einer H100), sekundengenau abgerechnet, höchstens 24 Stunden.
- **E2B**: eine Sandbox, die in etwa einer Sekunde startet, sekundengenau abgerechnet, höchstens 24 Stunden (eine Stunde im kostenlosen Tarif von E2B).

### Den Key eines Anbieters hinzufügen

Öffne [Einstellungen → Funktionen → Cloud](/settings?s=cloud&find=Hetzner%20Cloud) und klicke neben dem Anbieter auf **Key hinzufügen**. Die Karte mit den Keys sagt, wo du ihn bekommst: ein Hetzner-Cloud-API-Token mit Lesen und Schreiben, eine Modal-Token-ID mit Secret oder ein E2B-API-Key.

Der Key bleibt im Tresor allein für den Server von Hydor: Kein Agent kann ihn nutzen oder sehen, und er gelangt nie auf eine Box. Ohne Key wird für diesen Anbieter nichts angeboten. Neben einem Anbieter mit Key hat das Menü **⋯** die Einträge **Key ersetzen** und **Key vergessen**; bei Hetzner legt **Standort** fest, wo seine Server erstellt werden.

### Eine Sitzung in der Cloud starten

1. Öffne auf der Startseite **Optionen → Ausführungsumgebung** und wähle unter **Ausführungsort** **In der Cloud**.
2. Wähle den Anbieter und eine Größe. Für jede Größe siehst du den Preis pro Stunde. **Benutze es** übernimmt deine Wahl. Im Nachrichtenfeld erscheint eine Wolke neben **Optionen**.
3. Schreibe deine Nachricht und drücke auf **Starten**. Ein Dialog zeigt noch einmal den Preis pro Stunde, wann die Box entfernt wird, was gesendet wird (der Branch eines Repositorys beim letzten Commit oder der Ordner), wie die Änderungen zurückkommen und ob der Agent der Box von hier aus angemeldet wird. Nichts startet, bis du auf **Box starten** klickst.
4. Der Dialog zeigt die Schritte: die Box starten, Hydor dort installieren, sie als Computer einbinden, den Ordner kopieren und die Sitzung starten. Dann öffnet sich die Sitzung auf der Box, wie auf deinen [anderen Computern](#use-other-machines-from-one-app).

Die erste Box jeder Hydor-Version braucht mehrere Minuten, während Hydor installiert wird; bei Modal und E2B starten spätere Boxen von dem, was damals aufgebaut wurde. Du kannst den Dialog schließen: Die Box startet weiter, und Einstellungen → Cloud zeigt sie. **Stoppen und entfernen** bricht sie ab.

Was in einem Repository nicht committet ist, bleibt hier (der Dialog nennt die Anzahl der Dateien): Committe es zuerst, um es zu senden. Ein Ordner, der größer als 300 MB ist (ohne `node_modules` und Ähnliches), wird nicht gesendet, und angehängte Dateien bleiben ebenfalls hier.

Wenn **Den Agenten der Box von hier anmelden** eingeschaltet ist, bekommt Claude Code auf der Box deinen API-Key aus [Einstellungen → Agenten → Konten](/settings?s=accounts) und Custom deinen OpenRouter-Key; andernfalls meldest du dich auf der Box in deren eigenen Einstellungen an. Ein Claude- oder ChatGPT-Tarif bleibt auf diesem Computer.

### Wann die Box verschwindet und was zurückkommt

Eine Box wird entfernt, nachdem ihre Änderungen zurückgekommen sind:

- wenn ihre Sitzung so lange untätig war, wie bei **Eine Box entfernen, wenn ihre Sitzung untätig ist seit** eingestellt ist (30 Minuten, wenn du es nicht änderst);
- wenn du ihre Sitzung löschst oder ihren Computer aus Einstellungen → Computer entfernst;
- zehn Minuten, bevor ihr Anbieter sie beenden würde (die 24 Stunden von Modal und E2B);
- wenn du sie selbst entfernst, unter **Laufende Boxen**: **⋯** → **Änderungen zurückbringen und Box entfernen** oder **Ohne ihre Änderungen entfernen**.

Eine Box, die nicht startet, wird sofort entfernt, und eine Benachrichtigung sagt, warum. Wenn Hydor startet, entfernt es jede Box bei einem Anbieter, die es erstellt hat und nicht mehr kennt, damit keine Box aus Versehen weiterläuft. Der für eine Hetzner-Box erstellte SSH-Key wird mit ihr gelöscht.

Was der Agent auf der Box nicht committet hat, wird dort zuerst committet. Die neuen Commits eines Repositorys kommen als eigener Branch im Repository hier zurück, benannt mit `cloud/` und dem Namen der Box: Deine Dateien und dein ausgecheckter Branch ändern sich nicht, und du mergst den Branch, wann du willst.

Ein Ordner, der kein Repository ist, kommt als Patch zurück: **Patch herunterladen** in der Zeile der Box unter **Entfernte Boxen**. **Änderungen jetzt zurückbringen** macht dasselbe, während die Box weiterläuft.

```mermaid
flowchart TD
  S[Box startet für eine Sitzung] --> W[Sitzung arbeitet auf der Box]
  W --> I[Sitzung untätig für die eingestellte Zeit, oder ein Entfernungsgrund von oben]
  I --> C[Änderungen auf der Box committet]
  C --> B[Branch cloud/ oder ein Patch kommt hierher zurück]
  B --> X[Box entfernt]
```

### Was es kostet

**Laufende Boxen** zeigt für jede Box die Größe, den Preis pro Stunde, die bisherigen Kosten und wie lange ihre Sitzung untätig ist; **Entfernte Boxen** behält die letzten 40, mit den Kosten jeder Box und dem Grund ihrer Entfernung. Die Stunden jeder Box zählen zu deinen Tages- und Monatsbudgets, zum Preis bei ihrem Start, und keine Box startet, solange ein Budget aufgebraucht ist. Hetzner rechnet in Euro ab: **Ein Euro in Dollar** legt den Kurs fest, zu dem seine Preise angezeigt und gezählt werden.

## Eine Sitzung mit einem schreibgeschützten Link teilen

Ein schreibgeschützter Link lässt jemanden ohne dein Passwort eine Sitzung live verfolgen. Öffne das Menü der Sitzung (⋯) → **Schreibgeschützten Link teilen**. Wenn du stattdessen ein ganzes Projekt mit jemandem teilen willst (seine Dokumente, Sitzungen, Ausführungen und Leseliste, mit Kommentaren unter dem eigenen Namen), siehe [Ein Projekt mit Leuten teilen](/guide/projects#share-a-project-with-people); wenn du eine einzelne aufbewahrte Sache (ein Dokument, eine Seite, ein Bild, ein Video …) zum Kommentieren oder Bearbeiten teilen willst, siehe [Mit Leuten teilen](/guide/library#share-with-people).

![Ein gerade erstellter schreibgeschützter Link für eine Sitzung: der Link, einmal angezeigt, und die aktiven Links](images/devices-share.webp)

1. Wähle unter **Gültig für** **Ein Tag**, **Eine Woche**, **Einen Monat** oder **Bis zur Deaktivierung**.
2. Klicke auf **Link erstellen**.
3. Kopiere den Link und sende ihn. Er wird einmal angezeigt; du kannst jederzeit einen weiteren erstellen.

**Aktive Links** listet die aktiven Links der Sitzung auf, jeweils mit dem Zeitpunkt der Erstellung, dem Ende („kein Ende“ bei Links, die bis zur Deaktivierung gelten) und wie oft er geöffnet wurde, und wann zuletzt. **Deaktivieren** (der Papierkorb) beendet einen Link sofort.

### Was die Person sieht

Der Link öffnet nur die Sitzung, ohne Seitenleiste und ohne etwas zum Eintippen. Er zeigt:

- den Titel der Sitzung, welcher Agent darin arbeitet, „schreibgeschützt, aus Hydor geteilt“ und „arbeitet gerade“, solange der Agent arbeitet;
- die Unterhaltung: deine Nachrichten, die Antworten des Agenten, seine Schritte mit Namen (mit den Zeilen, die jede Dateiänderung hinzugefügt und entfernt hat, und den Änderungen selbst einen Klick entfernt) und Seiten, die der Agent gezeigt hat.

Sie aktualisiert sich von selbst, alle paar Sekunden, solange der Agent arbeitet.

Die Person sieht keine Befehlsausgaben, kein Nachdenken des Agenten, nicht die Bilder, die du angehängt hast (nur dass es welche gab), und nichts anderes in der App, und sie kann nichts eintippen oder ändern. Ein Link, der abgelaufen ist oder deaktiviert wurde, zeigt „Dieser Link ist abgelaufen oder wurde deaktiviert“.

## Andere Agenten mit dieser App verbinden

Agenten, die woanders laufen (Claude Code auf deinem Laptop, Codex, Cursor oder jeder Client, der MCP spricht, das Protokoll, mit dem Agenten Tools aufrufen), können Sitzungen auf diesem Computer über den eigenen MCP-Server der App auflisten, lesen, starten und steuern. Jeder braucht ein Token, das du unter [Einstellungen → App → Andere Agenten verbinden](/settings?s=connect) erstellst. Du legst fest, was jedes Token erlaubt.

![Das Token, das du kopierst, wenn du unter „Andere Agenten verbinden“ eines erstellst: das Token und das, was du in Claude Code, Codex oder einen anderen Client einfügst](images/devices-connect.webp)

1. Klicke auf [**Neues Token**](/settings?s=connect&find=New%20token), neben dem Titel der Gruppe **Token**.
2. Gib unter **Benenne es nach dem Einsatzort** einen Namen ein und wähle **Zugriff**. Wähle für **Memory eines Projekts (nur lesen)** auch das Projekt aus. Klicke auf **Token erstellen**.
3. Kopiere jetzt, was du brauchst (es wird nicht noch einmal angezeigt):
   - **Token**: das Token selbst.
   - **Claude Code**: ein Befehl, der den Server hinzufügt, `claude mcp add --transport http hydor <address>/mcp --header "Authorization: Bearer <token>"`.
   - **Codex**: Zeilen für `~/.codex/config.toml`, mit dem Token in der Umgebungsvariable `HYDOR_TOKEN`.
   - **Andere Clients (JSON)**: der übliche MCP-Server-Eintrag.

Die Adresse ist die, die dein Browser geöffnet hat. Ein Agent auf einem anderen Computer muss die App also genauso erreichen wie dein Browser (siehe [Die App von einem anderen Gerät aus erreichen](/guide/devices#reach-the-app-from-another-device)).

Die Liste **Token** zeigt für jedes Token den Namen, wann es erstellt wurde und wann es zuletzt verwendet wurde. Erstelle eines für jeden Agenten oder Computer, damit du sie einzeln **Widerrufen** kannst (im **⋯**-Menü eines Tokens). Mit dem Widerruf wird dieser Agent sofort ausgesperrt.

### Was sie tun können

Mit **Memory eines Projekts (nur lesen)** kann ein Agent für dieses Projekt `search_project_memory` und `read_project_memory` verwenden, um Notizen, Wiki und Dokumente zu durchsuchen und zu lesen. Er kann keine Sitzungen starten oder lesen, Apps ausführen oder Memory ändern. Gib nur einem Agenten Zugriff, dem du diese Auszüge anvertraust.

Mit **Sitzungen und Apps** kann der Agent wie du Sitzungen starten und steuern. Die Zeile [**Was sie tun können**](/settings?s=connect&find=What%20they%20can%20do) unter den Token hat ein (i), das die Tools auflistet, die ein Agent mit einem Token bekommt:

- **list_sessions** und **read_session**: eine Sitzung finden und sich auf den neuesten Stand bringen (ihre Nachrichten und ihre Schritte mit Namen).
- **start_session**: eine neue Claude-Code- oder Codex-Sitzung mit einer ersten Nachricht, in einem beliebigen Ordner, optional in einem eigenen Worktree. Sie antwortet mit einem Link, den du öffnen kannst.
- **send_message**: eine Sitzung steuern. Ist ihr Agent beschäftigt, wartet die Nachricht in der Warteschlange der Sitzung, bis der Durchgang endet.
- **list_models**: die Modelle, die eine neue Sitzung verwenden kann.

Apps, die du anderen Agenten anbietest (der Schalter **Anderen Agenten anbieten** der App, siehe [Apps](/guide/apps)), kommen ebenfalls als Tools und führen die App mit den Feldern ihres Formulars aus.

In dieser App gestartete Sitzungen brauchen all das nicht. Der Bereich erscheint nur auf dem Computer, auf dem du die App geöffnet hast, nicht auf den Seiten anderer Computer.

## Ein GitHub- oder Gitea-Konto hinzufügen

Pull-Requests werden mit einem Konto unter [Einstellungen → App → Quellcodeverwaltung](/settings?s=scm) geöffnet. Jedes Konto gilt für die Repositorys auf seinem Server: GitHub, ein GitHub-Enterprise-Server oder ein Gitea-Server. Das Pushen selbst nutzt die eigene Git-Einrichtung dieses Computers (seine SSH-Keys oder gespeicherten Zugangsdaten). Das Konto dient dazu, den Pull-Request zu öffnen und seine Prüfungen zu verfolgen.

In diesem Fork nutzen eingefügte Zugriffstoken und gespeicherte Kontodetails der Quellcodeverwaltung Hydors verschlüsselten Tresor. Die GitHub CLI behält ihre eigene Anmeldung. Ein älterer Kontospeicher wird atomar migriert, sobald der Tresor ihn öffnen kann; gesperrte, unlesbare oder widersprüchliche Datensätze bleiben erhalten. Schlägt das Laden fehl, entsperre den Tresor wie in der Meldung beschrieben und drücke **Erneut versuchen**. Sichere vor einem Versionswechsel eine kompatible Sicherung und deine vollständige Wiederherstellungsdatei. Eine ältere App braucht ihre passende Sicherung; sie kann den geschützten Kontospeicher des Forks nicht lesen. Die Migration löscht keine älteren Sicherungen oder Datenbankhistorien, die noch Klartext enthalten können.

![Einstellungen, Quellcodeverwaltung: ein GitHub-Konto, das über die GitHub CLI hinzugefügt wurde, und ein Gitea-Konto](images/devices-scm.webp)

1. Klicke auf [**Konto hinzufügen**](/settings?s=scm&find=Add%20an%20account), neben dem Titel der Gruppe **Konten**. Ein Dialog öffnet sich.
2. Wähle **GitHub** oder **Gitea**.
3. Für GitHub: Wenn die GitHub CLI auf diesem Computer angemeldet ist, fügt **Diese Anmeldung verwenden** das Konto mit einem Klick hinzu, und du bist fertig. Andernfalls:
   - Füge einen **Zugriffstoken** ein: ein fein abgestuftes Token mit Pull Requests (Lesen und Schreiben), Contents (Lesen) und Commit statuses (Lesen) für deine Repositorys (**Erstellen** öffnet die Seite auf GitHub);
   - fülle **Serveradresse** nur für GitHub Enterprise aus.
4. Für Gitea: die **Serveradresse** (`https://gitea.example.com`) und ein **Zugriffstoken**, den du in Gitea unter Settings → Applications → Generate token erstellst, mit Lese- und Schreibzugriff auf Repositorys.
5. Klicke auf **Hinzufügen**. Die App prüft das Token, indem sie den Server fragt, wem es gehört, und listet das Konto dann unter diesem Benutzernamen auf.

Ein zweites Konto für denselben Server ersetzt das erste. Jedes Konto ist eine Zeile mit seinem Benutzernamen, dem Server und „über die GitHub CLI“, wo das zutrifft. Sein **⋯**-Menü enthält **Server öffnen** und **Entfernen**, das vorher nachfragt: Pull-Requests, die bereits mit Sitzungen verknüpft sind, bleiben verknüpft, aber ihr Status wird nicht mehr aktualisiert.

Wie Pull-Requests geöffnet und verfolgt werden: [Einen Pull-Request aus einer Sitzung öffnen](/guide/files-git#open-a-pull-request-from-a-session).

## Einen Agenten fragen

- „Mach diese App mit Tailscale von meinem Handy aus erreichbar.“
- „Wie lautet die Adresse dieser App in meinem Tailnet? Hindert mein Handy irgendetwas daran, sie zu öffnen?“
- „Beende das Bereitstellen der App in meinem Tailnet.“
- „Mein Handy fragt nach einem Passwort, das ich nie gewählt habe. Was soll ich tun?“ (in der Desktop-App wählst du unter Einstellungen → App → Passwort eines aus)
- „Erstelle einen schreibgeschützten Link zu dieser Sitzung, der eine Woche lang funktioniert.“
- „Deaktiviere alle Freigabelinks dieser Sitzung.“
- „Welche meiner Computer sind offline? Versuch, sie wieder zu verbinden.“
- „Halte mein Projekt Thesis auf dem Laptop und der Workstation synchron.“
- „Benenne den Computer gpu-box in Studio GPU um.“
- „Halte meine eigenen Skills, die GitHub-Verbindung und das Docker-Plugin auf der GPU-Box gleich.“
- „Was unterscheidet die Skills auf diesem Computer von denen auf dem Laptop?“
- „Lass meinen Heimserver diesen Laptop öffnen, damit ich von dort aus seine Sitzungen und Dateien nutzen kann.“
- „Bitte meinen Laptop, diesem Server das Öffnen zu erlauben.“
- „Welche Computer nutzen diesen gerade, und hat mein Laptop geantwortet, als ich darum gebeten habe, ihn zu öffnen?“
- „Welche meiner Computer können diesen über ihre eigene Verbindung öffnen, und sind sie gerade verbunden?“
- „Erlaube meinem Heimserver nicht mehr, diesen Computer zu öffnen.“
- „Welche Sitzungen wurden auf meinen anderen Computern beendet, während ich weg war?“
- „Wo wähle ich für eine neue Sitzung einen Cloud-Computer aus, und welche Cloud-Boxen laufen bereits?“
- „Hol die Änderungen von meiner Cloud-Box zurück und entferne sie.“
- „Entferne Cloud-Boxen nach 15 Minuten Leerlauf statt nach 30.“
- „Welche Token erlauben anderen Agenten, nur das Memory eines Projekts zu lesen?“
- „Füge mein GitHub-Konto mit der Anmeldung der GitHub CLI hinzu.“
- „Schicke meinen Chats in Telegram, Discord und Slack die Benachrichtigungen jeder Sitzung, nicht nur der Sitzungen, die sie gestartet haben.“
- „Welche Chats sind in jeder Chat-App mit dieser App verknüpft?“
- „Lass neue Sitzungen aus meinem Discord-Chat Codex verwenden.“
- „Lass neue Sitzungen aus meinem Telegram-Chat als mein Agent Bookkeeper starten.“
- „Trenne die Slack-App.“

- „Warum soll ich für die Quellcodeverwaltung den Tresor entsperren?“ (Gespeicherte Konten sind durch denselben Tresor geschützt; entsperre ihn und drücke **Erneut versuchen**.)

Wenn die App nach 30 Sekunden ohne Ereignisse in den Vordergrund zurückkehrt oder der Browser die Rückkehr des Netzwerks meldet, erneuert sie die Ereignisverbindung und stellt Session-Abonnements und Geräteeinstellungen wieder her. Ein Verbindungsaufbau wird nach 15 Sekunden ersetzt. Dadurch werden keine Agent-Aufgaben gestartet oder wiederholt; Terminal- und Browserstreams haben eigene Verbindungen.

- Was passiert mit meinen Sessions, wenn mein iPad aufwacht oder das Netzwerk wechselt?

- "Warum meldet ein bearbeiteter Skill einen Key, obwohl sein Dateidatum gleich geblieben ist?"
