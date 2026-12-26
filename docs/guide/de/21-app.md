# Aussehen, Sprache und Updates

Wenn du Tauri normal beendest, speichert die App deine normalen Browser-Tabs und noch nicht gespeicherten Werbeblocker-Statistiken und schließt ihre Browser. Muss ein Browser beim Beenden zwangsweise gestoppt werden, werden ausstehende Zählerstände zuerst gespeichert. Wenn du nur das Fenster schließt, läuft das Backend weiter.

Die macOS-Tauri-Vorschau hat ein Symbol in der Menüleiste mit **Open Hydor**, **Quick Ask**, **Open in Browser**, **Settings…**, **Check for Updates…** und **Quit Hydor**. **Stop** ist aktiviert, während ein Agent den Computer steuert. Das Schließen des Fensters lässt das Backend weiterlaufen; beim Beenden wird das eigene Backend gestoppt. In dieser Vorschau öffnet der Update-Eintrag die allgemeinen Einstellungen; automatische Tauri-Updates sind noch nicht verfügbar. Den Start bei der Anmeldung kannst du in den allgemeinen Einstellungen aktivieren. Er nutzt einen eigenen Tauri-Anmeldeeintrag und wird in Vorschau-Builds nicht automatisch aktiviert.

Der Tauri-Fork erhält Änderungen durch geprüfte Quellcode-Updates und eigene Builds. Updates der ursprünglichen Electron-App dürfen ihn nicht ersetzen. Änderungen am gemeinsamen Server und an der Oberfläche müssen weiterhin geprüft werden; reine Electron-Fixes brauchen eine gesonderte Prüfung für Tauri. Die aktuelle Vorschau hat keinen automatischen Fork-Updater.

Unter **Einstellungen → Allgemein** zeigt die Tauri-Vorschau **Updates stammen aus geprüften Fork-Builds**. Automatische Upstream-Updates bleiben sowohl für das Fenster als auch für das Backend ohne Fenster deaktiviert.

![Tauri](images/app-tauri-updates.webp)

Beim normalen Tauri-Start lädt das private Backend die Einstellungen deiner Login-Shell und die Hydor-Umgebungsdateien. Eigene Agent-Pfade, Profile, Verbindungsvariablen und Proxys bleiben erhalten. Isolierte Prüfungen ignorieren diese Einstellungen. Der freigegebene Datenordner, der lokale Listener und die mitgelieferte Oberfläche bleiben festgelegt; ein abweichender Datenordner verhindert den Start.

Wie die App für dich aussieht und sich verhält und wie sie sich selbst aktuell hält. Dieses Thema behandelt:

- den dunklen oder hellen Modus, die eingebauten Designs und deine eigenen;
- die Sprache, wie viel sich in der App bewegt, und die Textgröße;
- was die Eingabetaste bewirkt, während ein Agent arbeitet, das Starten mit dem Computer und das Wachhalten des Computers, solange Agenten arbeiten;
- einen Agenten aus jeder App heraus mit Quick ask fragen;
- Updates und Versionshinweise;
- das Passwort für Browser und Handys, das Abmelden, Konten für andere Personen und wo die App ihre Daten ablegt.

![Einstellungen → Allgemein: die Designs](images/app.webp)

## Dunkel, Hell oder den Modus deines Geräts wählen

In den **Einstellungen** kannst du nach dem Namen eines Bereichs oder einer Option suchen. Unter dem Suchfeld siehst du die aktuellen Werte für **Darstellung**, **Sprache**, **Bewegung** und **Textgröße** auf diesem Gerät. Wähle einen davon aus, um direkt zur Einstellung zu springen.

Öffne [Einstellungen → App → Allgemein](/settings?s=general&find=Appearance). Die Gruppe **Darstellung** hat neben ihrem Titel einen Schalter:

- **Dunkel**: immer ein dunkles Design.
- **Hell**: immer ein helles Design.
- **System**: folgt deinem Gerät, also einem dunklen Design, wenn es auf dunkel eingestellt ist (zum Beispiel nachts), und sonst einem hellen.

Der Modus wird in diesem Browser gespeichert, daher können sich dein Handy und dein Computer unterscheiden. Das Suchfeld (Ctrl+K, ⌘K auf dem Mac) bietet **Zwischen Hell und Dunkel wechseln** an, womit der Modus sofort auf hell oder dunkel umgestellt wird.

## Ein Design auswählen

Die Vorschauen **Dunkel** und **Hell** zeigen das gewählte Design für jeden Modus. Wähle eine Vorschau, um den Modus zu wechseln. Darunter markiert ein Häkchen das gewählte Design. Jedes Design hat ein eigenes Menü (⋯).

![Die Design-Bilder, mit geöffnetem Menü eines Designs: Kopie zum Bearbeiten erstellen und Zum Teilen kopieren](images/app-theme-menu.webp)

Vier Designs gehören zur App:

- **Hydor Dark**: tiefes Schwarz hinter deinen Sitzungen, kühle blauschwarze Flächen und ein immergrünblauer Akzent in Vergissmeinnicht-Violett. Das dunkle Design zu Beginn.
- **Mitternacht**: tiefes Schwarz hinter deinen Sitzungen, warme fast schwarze Flächen und ein goldener Akzent.
- **Hydor Light**: warmes Off-White mit einem tiefen goldenen Akzent. Das helle Design zu Beginn.
- **Salbei**: ein kühles grüngraues Papier mit einem tiefen petrolfarbenen Akzent.

Klicke auf ein Design, um es zu verwenden. Es wird zum Design für seinen Modus, und der Modus wechselt dorthin (außer der Modus ist **System**: Dann wird es angezeigt, sobald dein Gerät in diesem Modus ist).

- Jeder Modus merkt sich seine eigene Wahl, du kannst also nachts Mitternacht und tagsüber Salbei haben.
- Bei **System** steht an der aktiven Vorschau, dass dieses Design gerade angezeigt wird.
- Drücke Strg+K (auf dem Mac ⌘K), gib den Namen eines Designs ein und wähle es aus, um es zu verwenden.

Öffne ⋯ neben einem Design, um diese Optionen zu sehen.

- **Kopie zum Bearbeiten erstellen**: öffnet den Design-Editor mit einer Kopie des Designs.
- **Zum Teilen kopieren**: kopiert das Design als Text, um es woanders zu importieren.
- **Bearbeiten** und **Löschen**: nur für Designs, die du selbst erstellt hast. Beim Löschen wird vorher nachgefragt, und Geräte, die es verwenden, wechseln zurück zum Hydor-Design.

Welches Design angezeigt wird, wird in jedem Browser einzeln gewählt. Designs, die du erstellst, speichert die App und bietet sie auf jedem Gerät an, das du nutzt.

## Eigenes Design erstellen

Der Design-Editor ist auf dem Computer ein Bereich rechts und auf dem Handy ein Fenster, das von unten hochfährt. Während du bearbeitest, zeigt die ganze App deine Änderungen, sodass du jede Farbe dort siehst, wo sie verwendet wird.

![Der Design-Editor neben der Einstellungsseite, mit einem grünen Akzent, den die App bereits trägt](images/app-editor.webp)

1. Klicke unter den Bildern auf [**Neues Design**](/settings?s=general&find=New%20theme). Der Editor öffnet sich mit einer Kopie des gerade angezeigten Designs namens „Mein Design“ (oder nutze **Kopie zum Bearbeiten erstellen** bei einem beliebigen Design).
2. Gib ihm einen Namen und wähle **Dunkel** oder **Hell** als Basis. Die Basis legt die Farben von Code und die Farben fest, mit denen Programme im Terminal ausgeben, und füllt jede Farbe auf, die das Design auslässt.
3. Ändere beliebige Farben: Klicke auf das Farbfeld, um eine auszuwählen, oder tippe einen Hex-Code wie `#1e3a2f`.
4. Klicke auf **Design speichern**. Die App verwendet es sofort.

Nichts wird gespeichert, bevor du speicherst: **Abbrechen**, ✕ (**Schließen ohne zu speichern**) oder Esc stellen das Design wieder her, das du vorher hattest. **Kopieren** kopiert das Design als Text, genau wie **Zum Teilen kopieren**.

Du kannst bis zu 40 eigene Designs haben; **Neues Design** und **Importieren** werden dann grau.

### Die Farben, die du festlegen kannst

- **Hintergründe**: Seite (hinter allem), Seitenleiste, Karten (das Nachrichtenfeld, Einstellungskarten, Bereiche), Menüs und Dialoge, Felder (Eingaben und ruhige Füllungen), Hover (Zeilen unter dem Zeiger, Chips), Ausgewählt (die geöffnete Zeile, sekundäre Buttons).
- **Text**: Text, Sekundärtext, Gedämpfter Text (Hinweise, Zeiten, Beschriftungen).
- **Rahmenlinien**: Rahmenlinien, Kräftige Rahmenlinien (Eingaben und umrandete Buttons).
- **Akzent**: Akzent (Hauptbuttons, Links, Fokus, Auswahl), Text auf Akzent.
- **Status**: Arbeitet; Braucht dich, Warnungen; Fertig, hinzugefügte Zeilen; Fehlgeschlagen, entfernte Zeilen; Information.
- **Agenten**: Claude, Codex.
- **Code und Terminal**: Codeblöcke, Terminal-Hintergrund, Terminal-Text.

Eine Textfarbe, die auf ihren Hintergründen schwer lesbar wird, zeigt eine Warnung „schwer lesbar“ mit ihrem Kontrast (zum Beispiel 2,8:1). 4,5:1 liest sich gut, bei gedämpftem Text reichen 3:1.

## Ein Design teilen oder importieren

Um ein Design an jemanden oder an ein anderes Hydor von dir weiterzugeben:

1. Wähle im Menü des Designs (⋯) **Zum Teilen kopieren** (oder **Kopieren** im Editor). Das Design wird als kurzer Text kopiert.
2. Sende diesen Text.

Um ein Design hinzuzufügen, das du bekommen hast:

1. Klicke unter den Design-Bildern auf [**Importieren**](/settings?s=general&find=Import).
2. Füge den Text in **Design importieren** ein und klicke auf **Design hinzufügen**.

Das Design wird zu deinen eigenen hinzugefügt und sofort verwendet. Ist der Text kein Design, sagt die App „Das ist kein Design“ und verlangt das, was **Zum Teilen kopieren** dir geliefert hat.

## Die Sprache ändern

[Einstellungen → App → Allgemein → Einstellungen → Sprache](/settings?s=general&find=Language) ist ein Menü mit den Sprachen, in denen die App angezeigt wird.

![Das geöffnete Sprachmenü mit den acht Sprachen, in denen die App angezeigt wird](images/app-language.webp)

- **English** (Englisch)
- **Deutsch**
- **Español** (Spanisch)
- **Français** (Französisch)
- **Português (Brasil)** (Portugiesisch, Brasilien)
- **Ελληνικά** (Griechisch)
- **日本語** (Japanisch)
- **中文（简体）** (Chinesisch, vereinfacht)

Wenn du eine auswählst, wird die Seite in dieser Sprache neu geladen. Die Wahl wird in diesem Browser gespeichert; zu Beginn folgt die App der Sprache deines Browsers, wenn sie sie hat, und sonst Englisch.

### Was sich ändert

Nur die eigenen Wörter der App ändern sich, und Datum und Uhrzeit werden so geschrieben, wie es diese Sprache tut. Was Menschen und Agenten geschrieben haben, bleibt, wie es war: Unterhaltungen, Memory-Notizen, die Namen und Beschreibungen, die du Dingen gegeben hast, Dateien, Code und Terminals.

### Was Agenten tun

Agenten schreiben dir in der Sprache, die du wählst: Sie werden darum gebeten, es sei denn, du schreibst ihnen in einer anderen Sprache oder bittest um eine bestimmte; Code, Befehle und Dateinamen bleiben, wie sie sind.

- Das erreicht jeden Agenten, wenn er startet oder fortgesetzt wird.
- Auch Benachrichtigungen kommen in dieser Sprache, ebenso auf deinem Handy.
- Die App teilt den Agenten bei jedem Öffnen ihre Sprache mit. Wenn deine Geräte auf verschiedene Sprachen eingestellt sind, folgen Agenten und Benachrichtigungen also der zuletzt geöffneten.

## Festlegen, wie viel sich bewegt

[Einstellungen → App → Allgemein → Einstellungen → Bewegung](/settings?s=general&find=Motion) legt fest, wie viel sich in der App auf diesem Gerät bewegt.

![Die Zeilen Sprache, Bewegung und Textgröße der Gruppe Einstellungen](images/app-motion.webp)

Einige Beispiele dafür, was sich bewegt:

- Wenn du eine Tabelle in einer Antwort sortierst, gleiten die Zeilen bei **Voll** und **Ruhig** in ihre neue Reihenfolge.
- Auf dem Computer wandert bei **Voll** eine angeheftete Stelle zur Bestätigung, die das gewählte Board nennt.
- Beim Öffnen oder Schließen eines Tool-Ergebnisses oder eines Projekts in der Sitzungsliste klappt sein Inhalt unter der Überschrift auf oder zu.

| Wahl | Was sich bewegt |
| --- | --- |
| **Voll** (zu Beginn) | Alles, wie unten aufgeführt |
| **Ruhig** | Alles davon außer den fünf Dingen, die sich beim Öffnen von etwas bewegen (unten): Nichts gleitet oder blendet ein, wenn du eine Seite oder ein Fenster öffnest |
| **Aus** | Nichts davon. Nur laufende Arbeit bewegt sich weiter: der Wasserstrom, der beim Laden durch das Ω fließt, und die Punkte arbeitender Sitzungen |

### Was sich bei „Voll“ bewegt

- **Kleine Details**: Ein Button senkt sich beim Drücken ein wenig und federt zurück, ein Kopieren verwandelt sich in ein Häkchen, das sich selbst zeichnet, und ein Schalter federt.
- **Wo du bist**: Der Balken der Leiste gleitet zur geöffneten Seite, und der Punkt einer Sitzung ändert sich mit ihrem Status (ein Ring breitet sich aus, wenn die Arbeit endet, zwei Impulse, wenn sie dich braucht).
- **Listen und Zahlen**: Listen gleiten an ihre neuen Plätze und schließen Lücken, wo etwas entfernt wurde, Zahlen zählen zu ihren neuen Werten hoch, und das Badge im Posteingang poppt auf.
- **Warten und Fertigwerden**: Das Wasser im Logo steigt einmal, wenn eine Sitzung endet, Bilder schimmern, bis sie ankommen, und ein Schritt, der endet, zeichnet sein Häkchen.

### Die fünf, die sich beim Öffnen von etwas bewegen

**Ruhig** lässt diese aus:

- Die Seitenleiste gleitet, wenn du sie ein- oder ausblendest.
- Die Spalte neben einer Seite (die rechte Spalte des Browsers, der Bereich **Agenten fragen** der Seite Dateien) gleitet ein und aus.
- Seiten blenden ineinander über, wenn du von einer zur anderen wechselst (nicht zum Browser oder vom Browser).
- Das helle und das dunkle Aussehen gehen ineinander über, wenn du das Design wechselst.
- Fenster kommen beim Öffnen herein, über einer Seite, die dahinter abdunkelt.

Ein Dialog oder ein Fenster (die Details eines Projekts, das Fenster einer Datei, eine über der App geöffnete Seite, der Agenten-Editor) steigt ein wenig auf, während es auf seine Größe wächst. Auf dem Handy, wo solche Fenster unten am Bildschirm stehen, steigt es wie ein Sheet vom unteren Rand auf.

Ein Bereich an der Seite (die Details einer Sitzung auf einem schmalen Bildschirm, der Bereich einer Hintergrundaufgabe) gleitet von rechts herein. Das Suchfeld (Ctrl+K) und der Bild- und Videobetrachter blenden schnell ein. Sie schließen sofort.

### Regeln, die immer gelten

- Jede dieser Interaktionen dauert weniger als eine halbe Sekunde, hält nie auf, was du öffnest, und wiederholt sich nie, außer bei laufender Arbeit.
- Die Einstellung **Bewegung reduzieren** deines Geräts hat immer Vorrang: Ist sie aktiv, verhält sich die App, als wäre **Aus** gewählt, was auch immer hier steht.
- Die Wahl wird in diesem Browser gespeichert.
- Auf dem Handy werden das Gleiten von Seitenleiste und Spalten und das Überblenden von Seiten nicht abgespielt, aber Fenster steigen weiterhin von unten auf.

## Den Text größer machen

Wenn der Text klein zu lesen ist, zum Beispiel auf dem Handy, macht ihn [Einstellungen → App → Allgemein → Einstellungen → Textgröße](/settings?s=general&find=Text%20size) auf diesem Gerät größer:

| Wahl | Größe |
| --- | --- |
| **Standard** | Wie die App kommt |
| **Groß** | Etwa 15 % größer |
| **Größer** | Etwa 30 % größer |

Es vergrößert, was du liest und schreibst: die Nachrichten in einer Unterhaltung (die Antworten des Agenten und deine eigenen), die Hilfeseiten und das Feld, in das du tippst. Die Menüs, die Seitenleiste, die Editoren und die Karten, die ein Agent zeigt, behalten ihre Größe. Die Wahl wird in diesem Browser gespeichert, daher können sich dein Handy und dein Computer unterscheiden.

## Festlegen, was die Eingabetaste bewirkt, während ein Agent arbeitet

In der Gruppe **Sitzungen** legt [**Senden, während ein Agent arbeitet**](/settings?s=general&find=Sending%20while%20an%20agent%20works) fest, was passiert, wenn du eine Nachricht sendest, während der Agent mitten in einem Durchlauf ist.

![Die Gruppe Sitzungen von Einstellungen → Allgemein: Senden, während ein Agent arbeitet, Nach dem Zurücksetzen von Nutzungslimits fortsetzen und Titelregeln](images/app-sessions.webp)

| Wahl | Eingabetaste | Ctrl+Eingabe (⌘Eingabe auf dem Mac) |
| --- | --- | --- |
| **In laufenden Durchlauf senden** (zu Beginn) | Fügt deine Nachricht dem laufenden Durchlauf hinzu, sodass der Agent sie sofort berücksichtigt | Wartet stattdessen auf das Ende des Durchlaufs |
| **Auf Ende warten** | Stellt deine Nachricht in die Warteschlange, und sie wird gesendet, wenn der Durchlauf endet | Fügt sie stattdessen dem laufenden Durchlauf hinzu |

Die Wahl wird in diesem Browser gespeichert. Mehr zur Warteschlange unter [Sitzungen](/guide/sessions).

## Terminalvorschläge ein- oder ausschalten

In der Gruppe **Terminals** zeigt [**Terminalvorschläge**](/settings?s=general&find=Terminal%20suggestions) (zu Beginn an) in den Terminals der App grauen Text hinter dem Cursor mit dem wahrscheinlichsten Rest des Befehls; → übernimmt ihn. Beim Ausschalten wird nur der graue Text ausgeblendet: Ctrl+Leertaste listet weiterhin Vorschläge auf. Die Wahl wird in diesem Browser gespeichert. Siehe [Graue Vorschläge](/guide/files-git#grey-suggestions).

## Sitzungen nach einem Nutzungslimit fortsetzen

[**Nach dem Zurücksetzen von Nutzungslimits fortsetzen**](/settings?s=general&find=Resume%20after%20usage%20limits) (zu Beginn aus): Wenn ein Durchlauf stoppt, weil die Nutzung eines Tarifs aufgebraucht ist, läuft die Sitzung eine Minute nach dem Zurücksetzen des Limits von selbst weiter. Die Einstellung wird von der App gespeichert, sie funktioniert also ohne geöffneten Browser. Mehr unter [Nutzung, Limits und Kosten](/guide/usage).

## Neue Sitzungen nach deinen Vorstellungen benennen

[**Titelregeln**](/settings?s=general&find=Title%20rules) sind Regeln in Worten dafür, wie neue Sitzungen benannt werden: „Beginne mit dem heutigen Datum, etwa 2026-12-08.“, „Schreibe Titel auf Griechisch.“, „Setze die Ticketnummer an den Anfang.“

- Sie gehen mit seinem Prompt an das Hilfsmodell, zusammen mit dem heutigen Datum, jedes Mal wenn es eine Sitzung benennt.
- Ein Projekt kann in seinem Tab **Einstellungen** eigene Regeln hinzufügen, und das Modell bekommt beide.
- Die Antwort bleibt ein kurzer Titel in einer Zeile.
- Die Regeln werden von der App gespeichert, sie funktionieren also ohne geöffneten Browser, und es passen bis zu 600 Zeichen hinein.

Eine Sitzung, deren erste Nachricht zu vage ist, um sie zu benennen (ein Link und sonst nichts, „hi“, „weiter“, ein eingefügter Fehler ohne Worte von dir, weniger als vier Wörter), wird nach der ersten Antwort des Agenten noch einmal benannt: eine weitere kurze Frage an das Hilfsmodell, mit denselben Regeln. Ein Titel, den du oder der Agent festgelegt hat, wird nie ersetzt. Vertrauliche Sitzungen werden nie ein zweites Mal benannt. Siehe [Der Titel einer neuen Sitzung](/guide/sessions#start-a-session).

## Inaktive Sitzungen löschen

Die App behält jede Sitzung, was auch immer das eigene Programm des Agenten tut (siehe [Jede Sitzung bleibt erhalten](/guide/usage#every-session-is-kept)), bis sie lange niemand mehr benutzt hat. [**Inaktive Sitzungen löschen**](/settings?s=general&find=Delete%20inactive%20sessions) (zu Beginn an) löscht Sitzungen, die **1 Jahr** inaktiv waren, höchstens ein paar Hundert pro Tag.

- Wähle im Menü neben dem Schalter in seiner Zeile, wie lange eine Sitzung inaktiv bleiben darf: **Nach 3 Monaten**, **Nach 6 Monaten**, **Nach 1 Jahr**, **Nach 2 Jahren** oder **Nach 5 Jahren**.
- Schalte den Schalter aus, um jede Sitzung dauerhaft zu behalten.
- Eine Sitzung gilt ab dem letzten Zeitpunkt als inaktiv, an dem darin etwas passiert ist.
- Manche Sitzungen bleiben immer: angeheftete sowie solche, die arbeiten, auf dich warten, Nachrichten in der Warteschlange haben, zurückgestellt sind, nach einem Limit fortgesetzt werden sollen, in VS Code oder einem Terminal laufen oder einen offenen Pull-Request haben.
- Eine gelöschte Sitzung verschwindet aus der Liste und ihre Unterhaltung ist weg, aber ihre Zahlen bleiben in der [Aktivität](/stats).

Die Einstellung wird von der App gespeichert, sie funktioniert also ohne geöffneten Browser.

## Jede Sitzung begrenzen

[**Jede Sitzung begrenzen**](/settings?s=general&find=Limit%20each%20session) legt fest, was eine einzelne Sitzung höchstens nutzen darf: das Programm ihres Agenten und alles, was es ausführt (Befehle, die Server, die es startet). Wähle den Arbeitsspeicher (**2 GB Arbeitsspeicher** bis **16 GB Arbeitsspeicher** oder **Kein Arbeitsspeicherlimit**) und die Prozessoren (**1 Prozessor** bis **8 Prozessoren** oder **Kein Prozessorlimit**).

- Limits gelten ab dem nächsten Start des Agenten einer Sitzung; bereits laufende Sitzungen behalten die Limits, mit denen sie gestartet sind.
- Überschreitet ein Programm seinen Arbeitsspeicher, wird das Programm gestoppt, das mehr angefordert hat, nicht die App und nicht eine andere Sitzung: Der Agent sieht, dass sein Befehl endet, und kann weitermachen. Die Info der Sitzung und System → Monitor zeigen das an: „one stopped at its memory limit“.
- Bei Erreichen der Prozessoren laufen die Programme der Sitzung langsamer, und der Rest des Computers bleibt frei.
- Limits funktionieren unter Linux über das systemd deines Benutzers: Jede Sitzung läuft in einem eigenen Scope.
- Anderswo oder ohne laufendes Benutzer-systemd sind die Menüs ausgeschaltet, und das (i) der Zeile sagt, warum. Was jede Sitzung nutzt, siehst du weiterhin im [Monitor](/system/monitor).

## Die App beim Start des Computers starten

In der Gruppe **Start und Updates** startet [**Beim Start dieses Computers starten**](/settings?s=general&find=Start%20when%20this%20computer%20starts) die App nach einem Neustart des Computers und nach einem Absturz wieder. Die Option ist zunächst eingeschaltet: Der Installer richtet die App als Dienst ein, und eine von Hand aus einem Git-Klon gestartete Kopie richtet beim ersten Start einen ein.

Was der Schalter tun kann, hängt davon ab, wie die App läuft. Die Zeile darunter (und ihr (i)) sagt, welcher Fall zutrifft:

| Wie die App läuft | Was der Schalter tut |
| --- | --- |
| **Als Dienst deines Benutzers** (die übliche Installation) | Schaltet es ein oder aus. Die App startet beim Hochfahren, noch bevor sich jemand anmeldet; wenn die Zeile sagt, dass sie erst nach deiner Anmeldung startet, führe einmal `sudo loginctl enable-linger $USER` auf dem Computer aus, um das zu ändern |
| **Als Systemdienst** | Zum Ändern sind Administratorrechte auf dem Computer nötig |
| **In Docker** | Die Neustart-Richtlinie bringt sie zurück (`restart: unless-stopped`), und der Schalter kann daran nichts ändern |
| **In einer Desktop-App** | Sie öffnet sich beim Anmelden im Hintergrund, mit ihrem Symbol in der Menüleiste (unter Windows im Infobereich der Taskleiste, unter Linux im System-Tray) und mit geschlossenem Fenster. Sie ist ab dem ersten Öffnen eingeschaltet (die Mac-App aus dem Ordner „Programme“) |
| **Anders gestartet** | Beim Einschalten wird sie als Dienst deines Benutzers eingerichtet. Wo das nicht möglich ist (kein systemd für deinen Benutzer), sagt die Zeile das |

Auf dem Mac läuft Hydor nach dem Schließen des Fensters weiter und bleibt im Dock und in der Menüleiste sichtbar. Klicke auf das Dock-Symbol, um das Fenster wieder zu öffnen. Um Hydor zu beenden, klicke mit der rechten Maustaste auf das Symbol und wähle **Beenden**. Wenn Hydor bei der Anmeldung im Hintergrund startet, bleibt das Fenster ausgeblendet.

Während die App lädt, im Browser oder beim Start einer Desktop-App, erscheint ihr Logo mit einem Strom hellen Wassers, der durch das Ω fließt. Sobald die App bereit ist, liegt sie unter dem Logo, das verblasst, während das Ω ganz aufleuchtet und der Bildschirm darum klar wird. Du kannst sofort klicken und tippen. Wenn dein Gerät reduzierte Bewegung verlangt, verschwindet das Logo einfach.

## Computer wach halten

In den Desktop-Apps (Mac, Windows und Linux) verhindert [**Computer wach halten**](/settings?s=general&find=Keep%20the%20computer%20awake) unter **Beim Start dieses Computers starten**, dass der Computer von selbst in den Ruhezustand geht, solange Arbeit ansteht: Ein langer Lauf wird nicht auf halbem Weg abgebrochen, und eine für 7:00 Uhr geplante Aufgabe läuft um 7:00 Uhr und nicht erst, wenn du das nächste Mal den Deckel öffnest. Es gibt drei Möglichkeiten:

- **Während Agenten arbeiten und vor geplanten Aufgaben** (Standard): solange irgendein Agent auf diesem Computer arbeitet und ab einigen Minuten vor Fälligkeit einer geplanten Aufgabe, bis ihr Lauf gestartet ist.
  - Geplante Läufe, App-Läufe, Subagenten und laufende Experimente zählen als arbeitende Agenten.
  - Die Aufgabe kann eine deiner Geplanten Aufgaben, ein Zeitplan deiner Agenten oder der Zeitplan einer App sein.
- **Während Agenten arbeiten**: nur solange Agenten arbeiten. Eine geplante Aufgabe läuft, wenn der Computer wach ist.
- **Nie**: Der Computer geht in den Ruhezustand, wie es seine eigenen Einstellungen vorsehen.

### Was als Arbeit zählt

- Eine Sitzung, die auf deine Antwort wartet, zählt nicht als arbeitend.
- Beobachter, die alle paar Minuten nachsehen (siehe [Auf eine Änderung warten](/guide/tasks#watch-for-a-change)), halten den Computer nicht von sich aus wach: nur der Lauf, den eine Änderung startet, solange er arbeitet.
- Nur was auf diesem Computer läuft, zählt, nicht was auf deinen anderen Computern läuft.
- Die Zeile unter der Option sagt, wann der Computer gerade wach gehalten wird und warum („Awake now: agents are working“). Einige Sekunden nach dem Ende der Arbeit darf er wieder in den Ruhezustand gehen.

### Was es nicht kann

Nur der Computer selbst bleibt in Betrieb: Der Bildschirm kann sich wie gewohnt ausschalten. Das Schließen des Deckels eines Laptops versetzt ihn weiterhin in den Ruhezustand, ebenso, wenn du selbst den Ruhezustand wählst: Das entscheidet das Betriebssystem, nicht die App.

Ein Computer, der bereits schläft, wacht für eine Aufgabe nicht auf; der Lauf startet, sobald er wieder wach ist. Für Arbeit, die zu jeder Stunde laufen muss, nutze einen Computer, der eingeschaltet bleibt, etwa einen Desktop-Rechner oder einen Server, und greife von deinem Laptop oder Handy darauf zu (siehe [Andere Computer aus einer App nutzen](/guide/devices#use-other-machines-from-one-app) und [Die App von einem anderen Gerät aus erreichen](/guide/devices#reach-the-app-from-another-device)).

Die Option erscheint nur in den Desktop-Apps. Die als Dienst installierte App (oder in Docker) lässt den Ruhezustand des Computers unangetastet.

## Von überall fragen mit „Schnelle Frage“

Der macOS-Tauri-Kandidat verwendet diese Quick-ask-Seite in einem eigenen schwebenden Fenster mit eingeschränkten nativen Berechtigungen und übernimmt dein gespeichertes Tastenkürzel in ein neues WebKit-Profil. Nur dieses Fenster darf seinen Zwischenablage-Schnappschuss, ausgewählte Dateien oder die Screenshot-Auswahl lesen. Bildschirm- und Fensteranhänge verwenden jetzt einen nativen Aufnahmedienst. Quick ask blendet sich vor der Aufnahme aus; beim Schließen werden ausstehende Ergebnisse verworfen. Automatische Prüfungen verwenden erzeugte Bilder und simulierte Antworten. Aufnahmeberechtigung, echte Bildschirmpixel, ältere macOS-Versionen und mehrere Bildschirme müssen noch am Gerät geprüft werden. Wenn eine Unterhaltung nicht startet, erscheint Quick ask wieder und sendet eine Fehlerbenachrichtigung, ohne eine Benachrichtigungsberechtigung anzufordern. Ist die Zustellung nicht möglich, zeigt Hydor den Hinweis intern. Ein belegtes Tastenkürzel löst beim Start einmal pro Kürzel und Grund eine Warnung aus. Wähle unter **Einstellungen → Allgemein → Quick ask** ein anderes. Echte Tastenkürzelkonflikte und die Systemzustellung müssen noch am Gerät geprüft werden. Quick ask kann seine lokale Anmeldung nach deren Ablauf selbst erneuern, ohne Passwort oder Hilfe des Hauptfensters.

Die Tauri-Testversion nennt den Grund für den Zugriff auf Mikrofon und Kamera. Neue Medienanfragen aus dem eigenen App-Fenster und Schnellfrage-Fenster verwenden die Berechtigungsabfrage von WebKit; andere Fenster und isolierte Prüfungen lehnen sie ab. Die bestehenden Kamerabeschränkungen gelten weiterhin. Echte Aufnahmen und die macOS-Berechtigungsabfragen müssen noch praktisch geprüft werden.

In den Desktop-Apps (Mac, Windows und Linux) öffnet ein Tastenkürzel, das in jeder App funktioniert, ein kleines Fenster über allem, was gerade vorn ist, sodass du einen Agenten fragen kannst, ohne Hydor zu öffnen. Es funktioniert bei geschlossenem Hauptfenster, solange die App in der Menüleiste läuft (unter Windows im Infobereich, unter Linux im System-Tray).

- Das Tastenkürzel ist **⇧⌘Space** auf dem Mac und **Ctrl+Shift+Space** sonst.
- Unter [Einstellungen → App → Allgemein → Schnelle Frage](/settings?s=general&find=Quick%20ask%20shortcut) kannst du es ändern.
- Das Menü des Hydor-Symbols hat ebenfalls **Schnelle Frage**.

Wenn Diktieren verfügbar ist, drücke auf das Mikrofon, sprich, drücke erneut darauf und überprüfe den Text, bevor du ihn sendest. Wenn du das Fenster ausblendest oder schließt, wird unvollständiges Diktat verworfen, auch wenn Ergebnisse später eintreffen. Diktieren sendet keine Anfrage von selbst.

Das Fenster hat ein Nachrichtenfeld, den Agenten und das Projekt, die verwendet werden (die zuletzt genutzten; im Fenster änderbar), und Chips für das, was mitgehen kann. Nichts geht mit, wenn du den Chip nicht einschaltest:

- **Zwischenablage**: der Text oder das Bild, das du kopiert hast; nur sichtbar, wenn die Zwischenablage etwas enthält. Ein langer Text geht als Datei mit.
- **Screenshot**: eine Liste kleiner Bilder deiner Bildschirme und Fenster zur Auswahl. Das Fenster von Hydor tritt für das Bild zur Seite. Auf dem Mac fragt macOS einmal, ob Hydor den Bildschirm aufnehmen darf.
- **Ausgewählte Datei**: die im Finder oder Datei-Explorer ausgewählten Dateien (auf dem Mac fragt macOS einmal, ob Hydor den Finder steuern darf).
  - Linux-Dateimanager können nicht sagen, was ausgewählt ist; dort nimmt es die Dateien, die du mit Ctrl+C kopiert hast.
  - Ist nichts ausgewählt, öffnet der Chip einen Dialog zur Dateiauswahl.

Was die Tasten tun:

- Die **Eingabetaste** startet eine Sitzung im Hintergrund, und das Fenster schließt sich.
  - Eine Benachrichtigung sagt dir, wann sie fertig ist, auch wenn der Lauf kurz war, und ein Klick darauf öffnet die Sitzung.
  - Kann die Sitzung nicht starten (etwa weil der Agent abgemeldet ist), kommt das Fenster mit deinem Text zurück und nennt den Grund.
- **Alt+Enter** (⌥Enter auf dem Mac) oder **Fragen** gibt im Fenster eine schnelle Antwort vom [Hilfsmodell](/settings?s=models&find=Helper%20model): ein einzelner Aufruf eines kleinen Modells, ohne Sitzung, ohne Tools und ohne eigene Dateien, sodass es weder deine Dateien lesen noch etwas ausführen kann.
  - Der Text der Zwischenablage, Textdateien und Bilder können mitgehen (ein Bild nur, wenn das Hilfsmodell Bilder versteht).
  - **Als Sitzung öffnen** startet dann eine Sitzung mit deiner Frage und der bisherigen Antwort und öffnet sie.
- **Shift+Enter** ist ein Zeilenumbruch.
- **Esc** schließt das Fenster, ebenso erneutes Drücken des Tastenkürzels oder ein Klick in eine andere App.

### Das Tastenkürzel wählen

In der Gruppe **Schnelle Frage** unter [Einstellungen → App → Allgemein](/settings?s=general&find=Quick%20ask%20shortcut):

- **Tastenkürzel ändern** wartet auf die Tasten, die du drückst (Esc bricht ab).
- **Deaktivieren** entfernt das Tastenkürzel.
- **⇧⌘Space verwenden** (oder **Ctrl+Shift+Space**) kehrt zum ersten zurück.
- **Jetzt ausprobieren** öffnet das Fenster.

Ein Tastenkürzel braucht neben Shift eine weitere Taste wie Ctrl oder Alt, damit es deinen anderen Apps nie eine einfache Taste wegnimmt. Jeder Computer behält sein eigenes Tastenkürzel.

Wenn eine andere App das Tastenkürzel schon nutzt, sagt die Zeile „… is used by another app“ und bietet ein freies an („Use Ctrl+Alt+Space“). Wenn die App ihr Tastenkürzel beim Start nicht bekommen kann, sagt dir einmal eine Benachrichtigung Bescheid.

- Unter Linux mit X11 funktioniert das Tastenkürzel in jeder App.
- Unter Wayland lehnt der Desktop systemweite Tastenkürzel möglicherweise ab (oder lässt sie nur funktionieren, solange ein Hydor-Fenster die Tasten hat). Die Zeile sagt das dann, und „Schnelle Frage“ ist weiterhin mit einem Klick im Menü des Hydor-Symbols im System-Tray erreichbar.

## Die App aktuell halten

Eine aus git installierte Kopie (die des Installers oder die von Docker) sucht ein paar Minuten nach dem Start nach einer neueren Version und danach einmal am Tag. Die Desktop-Apps suchen eine Minute nach dem Öffnen und danach alle 4 Stunden. Die Versionszeile, die letzte Zeile von **Start und Updates** in [Einstellungen → App → Allgemein](/settings?s=general&find=Check%20now), ist nach der Version benannt, die du verwendest (**Hydor…**), und zeigt dir den aktuellen Stand.

![Die Gruppe „Start und Updates“: Start mit dem Computer und die Versionszeile mit „Jetzt prüfen“ und „Versionshinweise“](images/app-updates.webp)

```mermaid
flowchart TD
  A[Die App sucht nach einer neueren Version] --> B{Gibt es eine?}
  B -- Nein --> C[Aktuell und vor einiger Zeit geprüft]
  B -- Ja --> D[Ein Punkt bei Einstellungen und Jetzt aktualisieren in der Versionszeile]
  D --> E[Neue Version holen]
  E --> F[Pakete nur installieren, wenn die neue Version sie geändert hat]
  F --> G[Erstellen]
  G --> H[Neustart, laufende Agenten arbeiten weiter]
  H --> I[Dieser Tab lädt von selbst in die neue Version neu]
```

Die Zeile zeigt:

- „Aktuell · geprüft vor …“, mit **Jetzt prüfen**, um sofort noch einmal zu suchen.
- Wenn eine neuere Version verfügbar ist: „… Updates verfügbar“, den Titel der letzten Änderung und **Jetzt aktualisieren**.
  - Die App holt die neue Version, erstellt sie und startet sich neu; laufende Agenten arbeiten über den Neustart hinweg weiter, und dieser Tab lädt von selbst in die neue Version neu.
  - Kann die App sich nicht selbst neu starten, holt und erstellt sie die neue Version, und du startest die App neu, um sie zu verwenden.
- Während eine aus git installierte Kopie aktualisiert wird: der aktuelle Schritt mit einer Prozentangabe, ein Balken, der sich mit Wasser füllt, und darunter eine kleine Zeile (siehe unten).
- Eine Woche lang danach, wie das letzte Update verlaufen ist: wann aktualisiert wurde (und von welcher Version auf welche) oder warum es fehlgeschlagen ist.

Wenn eine neuere Version verfügbar ist, erscheint in der Leiste ein Punkt bei **Einstellungen**. Eine Kopie, die nicht aus git installiert wurde, kann nicht prüfen: **Jetzt prüfen** sagt das. Das (i) der Zeile zeigt, wo Sitzungen laufen und woher ihr Verlauf kommt.

### Wie weit ein Update ist

Während eine aus git installierte Kopie aktualisiert wird, zeigt die Zeile den aktuellen Schritt („Neue Version wird geholt“, „Pakete werden installiert“, „Wird erstellt“) mit einer Prozentangabe und eine Zeile wie „Schritt 2 von 3 · noch etwa 2 Min.“ (oder „noch weniger als eine Minute“). Danach folgt „Neustart, diese Seite verbindet sich von selbst wieder …“, was seinen Wortlaut behält. Ein mit **Jetzt aktualisieren** gestartetes Update erscheint außerdem in einem Hinweis in der Ecke jeder anderen Seite.

- Pakete zu installieren ist nur dann ein Schritt, wenn die neue Version sie geändert hat.
- Die Prozentangabe zeigt, wie weit jeder Schritt wirklich ist: den eigenen Download-Prozentwert von Git, die bereits geholten Pakete im Vergleich dazu, wie viele die letzte Installation hatte, und die erstellten Dateien im Vergleich zur Anzahl des letzten Builds.
- Ein Schritt, der nichts ausgibt, wird nach der Uhr gemessen, auf einer Kurve, die sich immer weiterbewegt und nie „fertig“ meldet, bevor er es ist.
- Die Schritte werden danach gewichtet, wie lange sie beim letzten Mal auf diesem Computer gedauert haben (beim ersten Mal nach vernünftigen Schätzungen), und die Prozentangabe geht nie zurück.
- Hat ein solcher Schritt das Anderthalbfache der erwarteten Zeit gedauert, steht in der Zeile „dauert länger als sonst“ statt der verbleibenden Zeit.

### Automatisch aktualisieren

[**Automatisch aktualisieren**](/settings?s=general&find=Update%20automatically) (zuerst eingeschaltet, die Zeile über der Versionszeile) installiert eine neuere Version von selbst:

- **Eine aus git installierte Kopie**: nach 5 Stunden ohne Nachricht von dir, höchstens einmal am Tag.
- **Die Desktop-Apps**: sobald eine Version verfügbar ist, nach einer Minute Vorwarnung (das Linux-.deb fragt zuvor nach deinem Passwort).

Laufende Agenten arbeiten weiter. Dafür braucht es eine App, die sich selbst neu starten kann (der Dienst des Installers, Docker oder eine Desktop-App, die sich selbst ersetzen kann, etwa die Mac-App im Ordner „Programme“); andernfalls ist der Schalter aus und nennt den Grund.

### Wenn eine Seite veraltet ist

Andere auf deinen Geräten geöffnete Seiten bemerken, wenn die App eine neuere Version hat, als sie selbst ausführen, und bieten **Neu laden** an („Hydor wurde aktualisiert“). Eine Seite, die nicht dargestellt werden kann, zeigt statt eines leeren Fensters „Diese Seite funktioniert nicht mehr“, was schiefgelaufen ist, und **Neu laden**; die Seitenleiste bleibt, und der Wechsel auf eine andere Seite versucht es erneut.

### Eine ältere Kopie von Hand aktualisieren

Hydors Verlauf auf GitHub wurde in Version 0.78.0 neu geschrieben, und eine zuvor aus git oder mit Docker installierte Kopie kann sich nicht selbst darüber hinaus aktualisieren. **Jetzt aktualisieren** bricht mit „Not possible to fast-forward, aborting.“ ab, ebenso das Aktualisieren dieses Computers aus der App eines anderen Computers (siehe [Andere Computer aus einer App verwenden](/guide/devices#use-other-machines-from-one-app)), dessen Seite dann sagt, was zu tun ist. Aktualisiere sie einmal auf diesem Computer selbst, so wie sie installiert wurde; danach aktualisiert sie sich wieder von selbst.

- **Mit dem Installer**: Führe ihn dort erneut aus. Er stellt die Kopie auf den neuen Verlauf um (Dateien, die du darin geändert hast, bleiben), erstellt sie und startet den Dienst neu; laufende Agenten arbeiten weiter: `curl -fsSL https://raw.githubusercontent.com/algoprog/hydor/main/install.sh | bash`.
  - Wenn du sie in einem Ordner deiner Wahl installiert hast, gib diesen Ordner an: `curl -fsSL https://raw.githubusercontent.com/algoprog/hydor/main/install.sh | HYDOR_DIR=/that/folder bash`.
- **In Docker**: Hole das neue Image und starte den Container damit neu, im Ordner mit deiner `compose.yaml`: `docker compose pull && docker compose up -d` (oder `docker pull algoprog/hydor` und starte es so, wie du es bisher getan hast).
  - Was die App behält, liegt in ihrem Volume, es geht also nichts verloren.
  - Wenn du das Image selbst baust, aktualisiere zuerst deinen Klon wie im nächsten Punkt und danach `docker compose up -d --build`.
- **Aus einem eigenen git-Klon**: in dessen Ordner `git fetch && git reset --keep @{u} && npm ci && npm run build`, dann die App erneut starten.
  - `git reset --keep` behält die Dateien, die du geändert hast, und bricht ab, bevor es eine überschreiben würde.
  - Wenn du eigene Commits gemacht hast, verschiebe sie stattdessen mit `git rebase --onto` auf den neuen Verlauf.

Neuere Kopien kommen mit einem neu geschriebenen Verlauf von selbst zurecht: Hat die Kopie keine eigenen Commits, stellt **Jetzt aktualisieren** sie auf den neuen Verlauf um und behält die Dateien, die du geändert hast; hat sie welche, sagt die App das und lässt sie unverändert.

### Updates in den Desktop-Apps

Die Desktop-Apps (Mac, Windows und Linux) richten sich stattdessen nach veröffentlichten Versionen.

```mermaid
flowchart TD
  A[Eine neue Version wird veröffentlicht] --> B{Ist Automatisch aktualisieren an?}
  B -- Ja --> C[Sie wird heruntergeladen und geprüft, ob sie der Build ist, den die Veröffentlichung nennt]
  C --> D[Eine Benachrichtigung und ein Hinweis in der Ecke zählen eine Minute herunter]
  D --> E{Drückst du Später?}
  E -- Ja --> F[Beide kommen nach 4 Stunden wieder]
  F --> D
  E -- Nein --> G[Die App startet in die neue Version neu und ihr Fenster kommt zurück]
  B -- Nein --> H[Die Versionszeile sagt, dass die Version verfügbar ist]
  H --> I[Du drückst Jetzt aktualisieren]
  I --> J[Sie wird heruntergeladen und geprüft]
  J --> G
```

Ist [**Automatisch aktualisieren**](/settings?s=general&find=Update%20automatically) eingeschaltet, lädt die App eine neue Version herunter, sobald sie verfügbar ist, und prüft, ob sie der Build ist, den die Veröffentlichung nennt, ohne zu warten, bis du weg bist. Danach sagt sie dir das an zwei Stellen:

- Eine Benachrichtigung: „Hydor … ist bereit“, mit Neustart in einer Minute, um sie zu installieren. Ein Klick darauf öffnet die App; ihre Schaltfläche **Jetzt neu starten** installiert die neue Version sofort.
- Ein Hinweis in der Ecke jeder geöffneten Seite der App, der die Sekunden herunterzählt („Neustart in 42 s, um sie zu installieren“), mit **Jetzt neu starten** und **Später**.

Ist die Minute um, startet die App in die neue Version neu: Laufende Agenten arbeiten weiter, und ihr Fenster kommt von selbst zurück.

Während der Installation zeigt das Fenster nur das Hydor-Logo, einen Wasserstrom, der durch sein Ω fließt, und „Aktualisierung auf Hydor …“, bis es sich schließt und auf demselben Logo in der neuen Version wieder öffnet (das Linux-.deb fragt währenddessen nach deinem Passwort). Kann die neue Version nicht eingerichtet werden, weicht das Logo der App, wie sie war, mit einem Hinweis, der den Grund nennt.

**Später** verschiebt es um 4 Stunden, dann kommen die Benachrichtigung und der Hinweis wieder. Bis dahin installiert **Zum Aktualisieren neu starten auf …** sie, wann immer du willst. Du findest es im Menü des App-Symbols (in der Menüleiste, im Benachrichtigungsbereich oder im Systemtray und im eigenen Menü der App), und **Jetzt neu starten** in der Versionszeile bewirkt dasselbe: Die Zeile sagt „Version … ist bereit zur Installation“ und wann sie wieder nachfragt.

### Desktop-Apps mit ausgeschaltetem „Automatisch aktualisieren“

Nichts wird von selbst heruntergeladen: Die Versionszeile sagt „Version … ist verfügbar“, und **Jetzt aktualisieren** lädt sie herunter, prüft sie und öffnet sie anstelle der Version, die du verwendest.

- Während des Downloads zeigt die Versionszeile den Fortschritt („Hydor … wird heruntergeladen 40 %“, ein Balken, der sich mit Wasser füllt, und „38 von 94 MB“), danach „Neue Version wird geprüft …“.
- Auf anderen Seiten zeigt ein Hinweis in der Ecke dasselbe, da die App in die neue Version neu startet, sobald sie bereit ist.
- Ein Download, den die App selbst gestartet hat, zeigt seinen Fortschritt nur in der Versionszeile.

### Desktop-Downloads, die abbrechen

Ein abgebrochener Download macht dort weiter, wo er aufgehört hat: Wenn der Computer in den Ruhezustand geht oder die Verbindung abreißt oder eine Minute lang still ist, setzt er so bald wie möglich wieder an. Kommt er nach ein paar Minuten immer noch nicht weiter, behält er, was er hat, die Zeile unter der Versionszeile sagt, wie weit er gekommen ist, und eine Stunde später versucht er es erneut und macht dort weiter; ebenso **Jetzt aktualisieren**.

### Desktop-Updates auf den einzelnen Systemen

- **Windows**: Der Installer der neuen Version läuft ohne Fenster, installiert über die App und öffnet sie wieder.
- **Linux .deb**: fragt zum Installieren nach deinem Passwort. Eine Version, die von selbst heruntergeladen wurde, wartet, und **Zum Aktualisieren neu starten** (oder **Jetzt neu starten**) fragt nach dem Passwort und öffnet die neue Version.
- **Mac-App und AppImage**: Startet die neue Version nicht, kommt die vorherige von selbst zurück, und die Zeile unter der Versionszeile sagt, warum; diese Version wird dann nur installiert, wenn du **Jetzt aktualisieren** drückst.
  - Die Mac-App kann sich nur aus dem Ordner „Programme“ (oder einem anderen Ordner, in den du schreiben kannst) selbst aktualisieren: Wird sie vom Disk-Image aus geöffnet, sagt sie, dass du sie dorthin verschieben sollst.
  - Ein AppImage braucht ebenfalls einen Ordner, in den du schreiben kannst, etwa deinen Home-Ordner.

Eine Desktop-App braucht zum Aktualisieren nie, dass du angemeldet bist: Auch eine, die auf einer Anmeldeseite stehen geblieben ist, aktualisiert sich selbst (der Server lädt herunter und installiert nach seinem eigenen Zeitplan, oder **Zum Aktualisieren neu starten** im Menü des App-Symbols), und nach dem Update öffnet sie sich angemeldet, mit all ihren Daten.

## Versionshinweise lesen

Jede Version hat Versionshinweise: was sich für die Menschen geändert hat, die sie verwenden.

![Die Versionshinweise: jede Version mit Datum, die neueste zuerst, die, die du verwendest, ist mit „Diese Version“ markiert](images/app-releases.webp)

- Klicke in der Versionszeile unten in **Start und Updates** in [Einstellungen → App → Allgemein](/settings?s=general) auf **Versionshinweise**.
- Oder gib „Versionshinweise“ oder „Was ist neu“ in das Suchfeld ein.

Die Hinweise listen jede Version auf, die neueste zuerst, jeweils mit ihrem Datum; die, die du verwendest, ist mit „Diese Version“ markiert, und die Einstellungen öffnen die Hinweise dort.

Einmal nach dem Update der App sagt ein Hinweis in der Ecke „Auf Hydor … aktualisiert“ mit **Was ist neu**, was die Hinweise bei dieser Version öffnet. Jeder Browser zeigt ihn einmal, und beim ersten Besuch eines Browsers erscheint er nicht.

## Rundgang starten

Bei jeder neuen Installation öffnet sich **Willkommen bei Hydor**, im Web direkt nach dem Festlegen des Passworts. Ein gläsernes Ω ist mit Wasser gefüllt, das sich bewegt. Tippe auf das Ω, um die Bewegung anzuhalten oder fortzusetzen. Wenn **Bewegung reduzieren** auf deinem Gerät aktiv ist oder **Bewegung** in Hydor auf **Aus** steht, ist das Wasser anfangs still. Du kannst die Tour auch über die Hilfe starten. Konto-, Modell- und andere Agentendaten laden im Hintergrund; bei einem Fehler versucht **Erneut versuchen** es erneut und behält deine Agentenauswahl.

![Willkommen bei Hydor mit einem wassergefüllten Ω aus Glas](images/app-tour.webp)

Auf kleinen Bildschirmen nutzt die Tour engere Abstände, damit Auswahlmöglichkeiten und Navigation sichtbar bleiben.

Mit **Loslegen** öffnest du **Wähle deine Agenten** mit **Claude**, **ChatGPT**, **Google AI (Gemini)** und **Grok** in einer Liste. Unter **Weitere Optionen** findest du **Nach Verbrauch bezahlen**, **Kostenlos, auf diesem Computer** und **Andere Agenten**. Bereits ausgewählte Optionen aus diesem Bereich bleiben sichtbar.

### Das Gewählte einrichten

Die Tour richtet jede ausgewählte Option auf Seiten ein, die den ganzen Bildschirm füllen:

- Anmelden;
- deinen OpenRouter-Key hinzufügen und die Modelle für deinen Agenten wählen, dann die Modelle, die Bilder, Musik, Stimmen und Videos erzeugen;
- eines der für diesen Computer vorgeschlagenen Modelle mit einem Klick installieren.

Die Punkte unten zeigen dir, wo du gerade bist, und passen sich an deine Schritte an.

### Mitbringen, was du schon hast

Unter **Du kommst von ChatGPT oder Claude?** kannst du einen Export aus ChatGPT oder Claude importieren. **Ihr Wissen übernehmen** öffnet [Importieren](/guide/memory#bring-in-from-other-assistants) über der Tour. Dort kannst du die Notizen durchsehen und entscheiden, was du behältst.

Fordere die .zip-Datei per E-Mail an. Gehe dazu in ChatGPT zu Settings → Data controls → Export data oder in Claude zu Settings → Privacy → Export data.

Wenn Hydor auf diesem Computer einen anderen Agenten wie Claude Code oder Codex findet, heißt die Seite **Nutzt du bereits einen anderen Agenten?**. Sie listet die gefundenen Agenten auf und bietet auch an, ihr Gedächtnis und ihre Skills zu übernehmen. Mit **Weiter** fährst du ohne Import fort.

### Lesezeichen und Verlauf importieren

In der Desktop-App folgt, wenn Hydor andere Browser auf diesem Computer findet, die Seite **Lesezeichen und Verlauf importieren?**. Sie sagt: „Hydor hat einen eigenen Browser. Hol dir, was die Browser auf diesem Computer wissen, damit deine Websites nur einen Klick entfernt sind und die Adressleiste sie vorschlägt. Alles bleibt auf diesem Computer.“ Wird kein anderer Browser gefunden oder bist du nicht in der Desktop-App, gibt es diese Seite nicht.

- Sie hat zwei Schalter, **Lesezeichen** und **Verlauf** (beide an), dann jeden Browser (und jedes seiner Profile) mit der Zahl seiner Lesezeichen und Verlaufsseiten und daneben **Importieren**, das übernimmt, was eingeschaltet ist.
- Die Lesezeichen kommen in einen neuen Ordner am Ende der Lesezeichenleiste, „Aus Chrome importiert“, wie unter [Lesezeichen importieren](/guide/web#bring-in-bookmarks), und der Verlauf wie unter [Verlauf](/guide/web#history).
- Danach erscheint **Importiert**, und ein Problem (die Berechtigung für Safari, eine gesperrte Datei) steht in der Zeile des betreffenden Browsers, mit **Importieren** dort für einen neuen Versuch.
- Solange macOS Hydor das Lesen von Safari verbietet, hat auf einem Mac die Zeile von Safari statt **Importieren** die Schaltfläche **Systemeinstellungen öffnen**. Sie öffnet Systemeinstellungen → Datenschutz & Sicherheit → Festplattenvollzugriff, wo du Hydor einschaltest, und wenn du zurückkommst, prüft die Zeile erneut. Muss Hydor zuerst neu geöffnet werden, kehrt die Tour zu dieser Seite zurück.
- **Weiter** geht ohne Import weiter.

### Hydor zum Standardbrowser machen

Solange ein anderer Browser der Standard deines Computers ist, fragt die folgende Seite **Hydor zu deinem Standardbrowser machen?**, mit **Als Standard festlegen** und **Überspringen**, das später nichts mehr von dir verlangt (siehe [Hydor zum Standardbrowser machen](/guide/web#make-hydor-your-default-browser)).

- **Mac**: Dein Mac fragt dich in seinem eigenen Dialog.
- **Windows**: öffnet die Seite „Standard-Apps“, auf der du Hydor wählst.
- **Linux**: legt es sofort fest.

### Rund um die App

Dann zeigt dir die Tour die App Teil für Teil, jeweils mit etwas zum Ausprobieren: eine erste Aufgabe, die du mit einem Klick in das Nachrichtenfeld setzen kannst.

- **Das Nachrichtenfeld**: Gib eine Anfrage ein oder wähle ein Beispiel. Ziehe Dateien oder Bilder hinein, übernimm einen Vorschlag mit Tab und sende die Anfrage mit Enter.
- **Finde dich zurecht** stellt **Projekte**, **Dateien**, **Posteingang** und **Suchen** in einem Schritt vor, in der Desktop-App auch **Browser**.
- **Apps**: Der Schritt danach hebt **Apps** in der Seitenleiste hervor und hat drei Anfragen zum Ausprobieren, etwa „Plane 4 Tage in Lissabon im Mai“.
  - Er erklärt, was eine App ist: eine Arbeit, die du immer wieder machst, die ein paar Fragen stellt und in einer eigenen Ansicht antwortet, die Agenten in jedem Chat für dich ausführen und die du erstellen kannst, indem du sie beschreibst.
- **Benachrichtigung bei Abschluss**: schaltet Benachrichtigungen für dieses Gerät ein. In einer Desktop-App zeigt **Benachrichtigungen aktivieren** eine Testbenachrichtigung oder, wenn dein System die Benachrichtigungen von Hydor noch nicht anzeigt, öffnet die Einstellungen, in denen du sie erlaubst (auf einem Mac die Systemeinstellungen bei den Mitteilungen von Hydor), und prüft erneut, wenn du zurückkommst.
- **Auch auf dem Handy nutzen?**: In einer Desktop-App beendet **Einrichten** die Tour bei [Einstellungen → App → Auf dem Handy nutzen](/settings?s=phone), um die App privat mit Tailscale vom Handy aus zu erreichen, und **Nicht jetzt** geht weiter.
- **Alles bereit**: Die letzte Seite hat dieselben ersten Aufgaben zum Starten und **Sieh, was Hydor kann**, das die Tour beendet und [Hilfe → Was Hydor kann](/guide#what-hydor-can-do) öffnet.

### Noch einmal ansehen

Um sie noch einmal zu machen: [Einstellungen → App → Allgemein → Hilfe → Willkommenstour → **Take a tour**](/settings?s=general&find=Take%20the%20tour), **Take a tour** im Suchfeld oder **Take a tour** oben in **Hilfe** in der Leiste. Mehr unter [Erste Schritte](/guide/start).

![Die Gruppe Hilfe in Einstellungen → Allgemein: Willkommenstour mit „Take a tour“, Tipps und Startideen](images/app-help.webp)

### Tipps nach der Tour

Nach der Tour zeigen dir Tipps den Rest der App, sobald du darauf stößt. Wenn ein Teil der App zum ersten Mal auf deinem Bildschirm erscheint (der Posteingang, das Menü einer Sitzung, **Einstellungen → Memory** …), sagt eine kleine Karte daneben, wofür er da ist, und **Mehr erfahren** öffnet diese Anleitung an der Stelle, die mehr dazu sagt. Tipps kommen einzeln und mit etwas Abstand, nie während du tippst oder ein Menü geöffnet hast.

Sie weisen auch auf Funktionen hin, die sich erst im Gebrauch zeigen:

- die grauen **Wortvorschläge**, wenn zum ersten Mal einer in einem Nachrichtenfeld erscheint (eine Vermutung, die auf diesem Computer entsteht; Tab übernimmt das Wort, → übernimmt beide, weitertippen ignoriert sie);
- eine **Antwortkarte** in einer Antwort (sie öffnen sich im Vollbild, lassen sich als Bild speichern und an ein Board anheften);
- die **Karte einer App** in einer Unterhaltung (bitte direkt dort um eine Änderung oder öffne die App);
- **App erstellen** auf der Seite Apps;
- das Feld **neben der Unterhaltung**, in dem sich Seiten und Dokumente öffnen, während ein Agent sie schreibt.

Auf den Seiten Git und Experimente erscheint stattdessen beim ersten Mal eine kurze Tour, die **Rundgang zeigen** oben rechts auf der Seite neu startet (siehe [Deine Repositories auf der Git-Seite ansehen](/guide/files-git#see-your-repositories-on-the-git-page) und [Experimente öffnen](/guide/experiments#open-experiments)).

- **Verstanden** oder die Nutzung des Teils, auf den der Tipp zeigt, legt einen Tipp für immer beiseite, auf jedem Gerät.
- **Überspringen** beendet alle Tipps, auf jedem Gerät. **Tour überspringen** auf den ersten Seiten fragt nach einer Bestätigung und schaltet die Tipps ebenfalls aus. Wenn du die Tour mit ✕ oder Esc schließt, bleibt deine Einstellung für Tipps erhalten.
- Unabhängig davon erklärt ein Dialog, wenn du zum ersten Mal einen Modus wählst, der ein Mehrfaches dessen kostet, was ein Agent kostet (**Schwarm**, **Kampagne**, **Tiefgehende Recherche** oder **Arena**), wofür er gut ist und was er kostet, bevor er eingeschaltet wird.
  - Er erscheint einmal pro Modus, auf jedem Gerät, egal ob Tipps an sind oder nicht.
  - Bitte einen Agenten, die Tipps wieder zu zeigen, dann kommt er ebenfalls zurück.
- Um sie wieder ein- oder auszuschalten: [Einstellungen → App → Allgemein → Hilfe → **Tipps**](/settings?s=general&find=Tips).

## Passwort ändern

Das Passwort dient nur dazu, Hydor über eine Webadresse zu öffnen: in einem Browser auf diesem oder einem anderen Computer oder auf deinem Handy (siehe [Auf dem Handy mit Tailscale nutzen](/guide/devices#use-it-on-your-phone-with-tailscale)).

![Einstellungen → App → Passwort: Passwort ändern und Diesen Browser abmelden](images/app-password.webp)

**Die Desktop-Apps (**Mac**, **Windows** und **Linux**) fragen nie danach.** Die App meldet ihr eigenes Fenster selbstständig an, über einen privaten Kanal zwischen App und Server. Eine neue Desktop-Installation hat also keinen Passwortschritt: Ihr Fenster öffnet sich direkt in der Willkommenstour, und falsche Passwörter sperren sie nie aus. In der Desktop-App gibt es kein Passwort, bis du eines festlegst.

Kopien, die aus Git, über den Dienst des Installers oder mit Docker installiert wurden, sind anders: Ihre erste Seite ist die, auf der du das Passwort festlegst, mit dem Einrichtungslink, den der Installer ausgibt.

### In der Desktop-App

Öffne [Einstellungen → App → Passwort](/settings?s=security&find=Choose%20a%20password). Die Gruppe sagt: „Nur zum Öffnen von Hydor in einem Browser oder auf einem anderen Gerät, etwa deinem Handy. Diese App fragt nie danach.“

- Solange es noch kein Passwort gibt, heißt die Zeile **Passwort festlegen**. Klicke auf **Festlegen …**: Ein Dialog fragt nach dem **Neues Passwort** (mindestens 10 Zeichen) und **Neues Passwort wiederholen**, und **Passwort speichern** speichert es. Tu das, bevor du Hydor auf deinem Handy öffnest: Die Seite auf dem Handy weist darauf hin, wenn es noch keines gibt.
- Sobald es eines gibt, heißt die Zeile [**Passwort ändern**](/settings?s=security&find=Change%20password) mit **Ändern…**. Der Dialog fragt nicht nach dem aktuellen Passwort, nur zweimal nach dem neuen, und seine Schaltfläche heißt **Passwort ändern**.

Beim Speichern oder Ändern werden alle Browser abgemeldet und die Pause nach falschen Passwörtern wird aufgehoben; die Desktop-App selbst bleibt angemeldet. Dieses Passwort gehört dem Besitzer. Die Konten anderer Personen haben ihr eigenes, festgelegt unter [Einstellungen → App → Benutzer](#give-other-people-accounts-of-their-own).

Wenn du das Passwort vergessen hast, hilft das: Lege hier ein neues fest. Sonst geht nichts verloren: Deine Sitzungen, Einstellungen und Daten bleiben, wie sie sind. Die Desktop-App hat keine Zeile **Diesen Browser abmelden**, da sie sich nie abmeldet.

Ein Browser, der den Server einer Desktop-App erreicht, bevor ein Passwort festgelegt wurde, sieht „Noch kein Passwort“ und „Lege zuerst in der App ein Passwort fest … Einstellungen → Passwort … Melde dich dann hier an.“ Tu das in der App und klicke dann auf **Erneut prüfen**.

### In einem Browser

Öffne [Einstellungen → App → Passwort](/settings?s=security&find=Change%20password) und klicke in der Zeile **Passwort ändern** auf **Ändern…**. Ein Dialog öffnet sich:

1. Gib dein **Aktuelles Passwort** ein.
2. Gib das **Neues Passwort** ein (mindestens 10 Zeichen) und **Neues Passwort wiederholen**.
3. Klicke auf **Passwort ändern** (die Schaltfläche bleibt grau, bis das aktuelle Passwort eingegeben ist und das neue 10 Zeichen hat).

Das Ändern meldet alle anderen Browser ab: Handys und andere Computer, überall außer diesem (die Desktop-App bleibt angemeldet). Ist das aktuelle Passwort falsch oder sind die beiden neuen verschieden, ändert sich nichts und die App sagt, warum.

### Wenn du es vergessen hast

```mermaid
flowchart TD
  A[Du hast das Passwort vergessen] --> B{Gibt es die Desktop-App auf diesem Computer?}
  B -- Ja --> C[Öffne Einstellungen, dann App, dann Passwort und lege ein neues fest]
  B -- Nein --> D[Führe hydor set-password in einem Terminal auf diesem Computer aus]
  C --> E[Alle Browser werden abgemeldet]
  D --> E
  E --> F[Deine Sitzungen und Daten bleiben, wie sie sind]
```

Wenn du es vergessen hast, öffne die Desktop-App auf diesem Computer und lege wie oben ein neues fest. Eine Kopie ohne Desktop-App (ein Server, Docker) wird in einem Terminal auf dem Computer zurückgesetzt, auf dem sie läuft, im Ordner der App:

- `node dist/server/cli.js set-password` (`hydor set-password`)
- Mit Docker: `docker compose exec -it hydor node dist/server/cli.js set-password`

Alle Browser werden abgemeldet, und Adressen, die nach falschen Passwörtern pausiert wurden, können sich wieder anmelden.

## Diesen Browser abmelden

In einem Browser meldet [Einstellungen → App → Passwort → Dieser Browser → Diesen Browser abmelden](/settings?s=security&find=Sign%20out%20of%20this%20browser) → **Abmelden** diesen Browser ab, und nur diesen. Um zurückzukommen, brauchst du das Passwort. Die Desktop-App hat keine solche Zeile: Sie fragt nie nach dem Passwort, also gibt es nichts, wovon man sich abmelden müsste.

## Eigene Konten für andere Personen einrichten

Das Passwort oben gehört dir, dem Besitzer. Wenn auch andere dein Hydor nutzen sollen (eine Beraterin, Studierende, ein Kollege, die Familie), lege für jede Person ein eigenes Konto an unter [Einstellungen → App → Nutzer](/settings?s=users): ein Benutzername und ein Passwort, eine Rolle und was die Person tun darf.

![Einstellungen → App → Nutzer: zwei Konten, ein Mitglied und ein Betrachter, jeweils mit den Ausgaben im Verhältnis zum monatlichen Budget](images/app-users.webp)

Mit diesen Konten melden sich die Personen an. Sie sehen nur, was du ihnen gibst, und deine Einstellungen, das Memory deiner Agenten, deine Keys und die Sachen aller anderen bleiben für sie unerreichbar. Für Personen, die kein Konto brauchen, reicht ein [Freigabelink](/guide/projects#share-a-project-with-people). Freigabelinks können nur du und Admin-Konten erstellen.

### Jemanden hinzufügen

![Der Dialog „Nutzer hinzufügen“: Benutzername, Anzeigename, Passwort, Rolle und die Funktionen zum Ankreuzen](images/app-add-user.webp)

1. Öffne [Einstellungen → App → Nutzer](/settings?s=users) und klicke auf **Nutzer hinzufügen**.
2. Gib den **Benutzernamen** ein (2–32 Zeichen: a–z, 0–9, `.`, `_`, `-`; er lässt sich später nicht mehr ändern), den **Anzeigenamen** (was andere bei Kommentaren und Nachrichten sehen) und ein **Passwort** (mindestens 10 Zeichen). Teile der Person das Passwort selbst mit.
3. Wähle die **Rolle** (siehe unten).
4. Hake unter **Funktionen** an, was die Person tun darf. Eine Rolle füllt die üblichen Auswahlen vor, und du kannst sie ändern:
   - **Projekte erstellen**: neue Projekte in ihrem Arbeitsbereich anlegen.
   - **Agenten in der Sandbox nutzen**: Sitzungen mit dem eigenen Agenten der App starten (siehe [Was ihre Agenten tun können](#what-their-agents-can-do)).
   - **Befehle in der Sandbox ausführen**: diesen Agenten Shell-Befehle ausführen lassen, abgeschottet.
5. Lege das **Monatliche KI-Budget (USD)** fest: Das ist der Höchstbetrag, den ihre Agenten in einem Monat ausgeben dürfen; lass das Feld leer, wenn es kein Limit geben soll. Ein Mitglied startet mit 10 Dollar, ein Betrachter ohne Budget.
6. Klicke auf **Nutzer erstellen**.

| Rolle | Was sie darf |
| --- | --- |
| **Admin** | Alles, was du tun kannst, einschließlich dieser Seite. Vergib sie nur an jemanden, dem du die ganze App anvertraust |
| **Mitglied** | Nur das, was du ihr gibst, und einen eigenen Arbeitsbereich |
| **Betrachter** | Nur Lesezugriff auf das, was du ihr gibst; keine Projekte und keine Agenten |

Die Zeile jedes Kontos zeigt die Rolle, was es in diesem Monat im Verhältnis zum Budget ausgegeben hat, wann es sich zuletzt angemeldet hat und wie viele Dinge ihm freigegeben wurden. Unter **Mehr** (⋯) findest du:

- **Rolle und Funktionen bearbeiten**
- **Freigaben verwalten**
- **Passwort zurücksetzen**: ein neues Passwort für die Person; sie wird dadurch überall abgemeldet.
- **Konto deaktivieren** (oder **Konto aktivieren**): Solange das Konto deaktiviert ist, kann die Person sich nicht anmelden.
- **Nutzer löschen**: Das Konto, seine Anmeldungen und seine Freigaben werden gelöscht; Projekte und Dateien bleiben.

### Ihnen etwas zum Öffnen geben

Ein neues Konto sieht zunächst nichts. Gib ihm Dinge, jeweils mit einer Stufe: **Ansicht** (lesen), **Kommentar**, **Bearbeiten** oder **Verwalten** (auch ändern, mit wem es geteilt ist).

- **Ein Projekt, eine Seite, eine Datei oder ein Ordner**: im **Teilen**-Dialog unter **Hydor-Konten** (siehe [Einem Hydor-Konto Zugriff geben](/guide/projects#give-a-hydor-account-access) und für eine Datei oder einen Ordner [Eine Datei oder einen Ordner teilen](/guide/files-git#share-a-file-or-a-folder)).
  - Bei **Bearbeiten** wird ein Dokument, eine Tabelle, Folien oder ein Diagramm live zusammen mit allen anderen bearbeitet, die es geöffnet haben (siehe [Live zusammen bearbeiten](/guide/library#edit-together-live)).
  - Bei **Ansicht** folgt die Person den Änderungen live, kann aber selbst nichts ändern.
- **Eine Sitzung von dir (oder von einem Admin)**: Im Teilen-Dialog der Sitzung lässt **Mit Hydor-Nutzern teilen** ein Konto die Unterhaltung während des Ablaufs verfolgen (**Live ansehen**).
  - Die Person kann nur zusehen: In deinen Sitzungen schreibt niemand außer dir.
  - Chatten kann sie nur in einer Sitzung, die die Custom-Sitzung eines Kontos ist oder die dieses Konto mit ihr geteilt hat (**Zusammenarbeiten / chatten**); ihre Nachrichten tragen ihren Namen.
- **Alles, was ein Konto hat**: **Freigaben verwalten** im Menü des Kontos listet sie auf und fügt eine hinzu, und zwar über den **Ressourcentyp** (**Projekt**, **Seite**, **Datei**, **Ordner** oder **Sitzung**), die ID oder den Pfad und die **Berechtigungsstufe**. Apps sind nur für Admins: Ein Konto kann nie eine App öffnen oder ausführen.

Ein Admin sieht alles und braucht keine Freigabe.

### Wie sie sich anmelden

Sobald ein Konto existiert, hat die Anmeldeseite ein Feld **Benutzername**. Die Person gibt ihren Benutzernamen und ihr Passwort ein.

- Du kannst dich weiterhin nur mit deinem Passwort anmelden und das Feld leer lassen (dort steht „leave blank for owner“).
- Solange noch kein Konto existiert, zeigt der Link **Mit Benutzernamen anmelden** unter dem Passwort das Feld an.
- Nach zehn falschen Passwörtern wird eine Adresse pausiert, wie bei deinem (siehe [Von einem anderen Gerät auf die App zugreifen](/guide/devices#reach-the-app-from-another-device)).

### Was sie sehen

Wer kein Admin ist, findet eine kleinere App vor: die Projekte, Seiten, Dateien, Ordner und Sitzungen, die ihm gegeben wurden, und seinen eigenen Arbeitsbereich. Es gibt keine Host-Einstellungen, kein Terminal, kein Memory, keine Keys, keine Computer, keine Apps von dir und keine Sachen anderer Personen.

[Einstellungen](/settings) ist für sie die Seite **Mein Konto**:

- ihr Name, Benutzername und ihre Rolle sowie was sie tun dürfen (**Was du tun kannst**);
- was sie in diesem Monat von ihrem Budget ausgegeben haben;
- **Passwort ändern** (das eigene, mit Eingabe des aktuellen) und **Abmelden**;
- **Darstellung** und **Einstellungen** (Design und Sprache für ihren Browser).

Ein Admin-Konto sieht alles, was du auch siehst.

### Was ihre Agenten tun können

Ein Konto ohne Admin-Rolle mit **Agenten in der Sandbox nutzen** kann nur den eigenen Agenten von Hydor starten, Custom, streng abgeschottet: nicht deine Agenten und auch kein anderes Programm.

- Er nutzt nur Modelle, die über einen API-Key laufen (OpenRouter und ähnliche), den du unter Einstellungen → Modelle hinzufügst, abgerechnet gegen das monatliche Budget des Kontos. Deine Pläne für Claude, ChatGPT und Grok und die Modelle auf diesem Computer gehören nur dir; ist kein Modell mit API-Key eingerichtet, kann ihr Agent nicht starten.
- Er arbeitet im eigenen Arbeitsbereichsordner der Person oder in einem Projektordner, den sie bearbeiten darf, und sonst nirgends.
- Er bekommt nichts von deinem Memory, deinen Richtlinien, Tools, Verbundenen Apps oder Keys.
- Er führt Befehle nur aus, wenn das Konto **Befehle in der Sandbox ausführen** hat, und dann ohne Netzwerkzugriff und ohne deine Dateien zu sehen.
- Seine Ausgaben zählen gegen das **Monatliche KI-Budget (USD)** des Kontos; ist es aufgebraucht, stoppt ihr Agent mit „Monthly AI budget limit reached“, bis der nächste Monat beginnt oder du das Budget erhöhst.

Wenn mehrere Personen dieselbe Sitzung nutzen, zeigt jede Nachricht, wer sie geschrieben hat, als „[Name]: …“, damit der Agent weiß, wer fragt.

## Wo die App ihre Daten ablegt

Die App legt ihre eigenen Daten in einem Ordner ab, ihrem Datenordner: `~/.hydor` in deinem Home-Ordner (`~/.web-agent` bei Installationen vor Version 0.5, oder dort, wohin die Einstellung `DATA_DIR` zeigt). Dateien, die du auf der Dateien-Seite löschst, landen darin im Papierkorb; **Papierkorb** unter den Orten der Dateien-Seite zeigt, wo er liegt. Darin liegen:

- das Passwort für Browser als Hash (das Passwort selbst wird nie gespeichert), falls du eines gewählt hast;
- die Datenbank mit der Sitzungsliste, der Suche, den Einstellungen und den übrigen Datensätzen der App;
- Logs der Agenten, die gerade laufen;
- Anhänge, die noch gesendet werden müssen (die Kopien der App werden nach 14 Tagen gelöscht und insgesamt unter 2 GB gehalten);
- der Papierkorb der Dateien-Seite;
- Notebook-Kernel und der private Server, in dem die Terminals laufen;
- sobald die Bedeutungssuche aktiviert ist, ihre private Python-Umgebung;
- sobald [Wortvorschläge](/guide/documents-voice#word-suggestions-as-you-type) aktiviert sind, ihre private Python-Umgebung, llama.cpp und das Modell, das aus deinem Schreiben gelernt hat.

Die Unterhaltungen selbst bleiben dort, wo die Agenten sie schreiben, `~/.claude/projects` für Claude Code und `~/.codex/sessions` für Codex: Die App liest sie dort (das (i) neben der Version unter Einstellungen → Allgemein sagt das). Mit Docker liegt all das in `/home/node` des Containers, im Datenvolume.

### Was jeder Browser behält

Manche Einstellungen gehören zu dem Browser, in dem du sie vornimmst, sodass jedes Gerät anders sein kann:

- der Modus (Dunkel, Hell oder System) und welches dunkle und helle Design angezeigt wird;
- die Sprache;
- wie viel sich bewegt (**Bewegung**);
- wie groß der Text ist (**Textgröße**);
- was die Eingabetaste tut, während ein Agent arbeitet;
- der Schnellfrage-Kurzbefehl der Desktop-App;
- Terminal-Vorschläge, [Wortvorschläge](/guide/documents-voice#word-suggestions-as-you-type), der Benachrichtigungston und ob dieses Gerät Benachrichtigungen bekommt;
- der Ordner der Dateien-Seite, geöffnete Dateien, zuletzt verwendete Dateien und die Darstellung der Ordner (Liste oder Kacheln und ihre Reihenfolge); angeheftete Ordner liegen auf dem Server und sind auf jedem Gerät gleich;
- Dateien, die beim Prüfen eines Branches als **Gesehen** markiert wurden;
- ob der Hinweis „Neuigkeiten“ angezeigt wurde.

Der Rest wird von der App gespeichert und ist auf jedem Gerät gleich: von dir erstellte Designs, **Nach dem Zurücksetzen von Nutzungslimits fortsetzen**, **Inaktive Sitzungen löschen**, **Beim Start dieses Computers starten**, **Automatisch aktualisieren**, ob die Tour gemacht wurde und die Tipps (an oder aus und welche schon angezeigt wurden).

## Einen Agenten fragen

- Speichert Tauri beim Beenden meine Browser-Tabs und die Werbeblocker-Statistik?

- “Was kann ich tun, wenn Agentendaten in der Willkommenstour nicht laden?”
- „Was passiert mit meinen Tipps, wenn ich **Tour überspringen** wähle oder die Willkommenstour mit Esc schließe?“
- „Erstelle mir ein dunkles Design mit tiefgrünem Hintergrund und orangefarbenem Akzent.“
- „Lösche mein Design namens Test.“
- „Gibt es eine neuere Version von Hydor? Was hat sich darin geändert?“
- „Installiere jetzt die neue Version von Hydor, die bereitsteht.“
- „Schalte automatische Updates aus.“
- „Sorge dafür, dass die App startet, wenn dieser Computer startet.“
- „Wie beende ich Hydor auf meinem Mac, wenn ich das Fenster schon geschlossen habe?“
- „Halte meinen Computer nur wach, solange Agenten arbeiten, nicht schon vor Geplanten Aufgaben.“
- „Ändere den Schnellfrage-Kurzbefehl auf Alt+Space.“ oder „Schalte den Schnellfrage-Kurzbefehl aus.“
- „Warum öffnet sich die Schnellfrage nicht, wenn ich ihren Kurzbefehl drücke?“
- „Schalte das Fortsetzen von Sitzungen nach Nutzungslimits ein.“
- „Beginne meine Sitzungstitel immer mit dem Datum.“ oder „Benenne die Sitzungen in meinem Projekt Abschlussarbeit auf Griechisch.“
- „Schalte die Tipps wieder ein und zeige sie mir alle noch einmal von vorn.“
- „Ich habe das Passwort vergessen, das ich auf meinem Handy benutze. Wie lege ich ein neues fest?“
- „Welche Konten gibt es in diesem Hydor, und was hat jedes in diesem Monat ausgegeben?“
- „Ändere Marias monatliches KI-Budget auf 20 Dollar und erlaube ihr, Befehle auszuführen.“
- „Gib Marias Konto Bearbeitungszugriff auf mein Projekt Abschlussarbeit und Lesezugriff auf den Ordner Notizen.“
- „Deaktiviere Alex' Konto vorerst.“
- „Wie meldet sich jemand mit einem Konto an, und was können seine Agenten?“
- „Lass die Zeilen sich bewegen, wenn ich eine Tabelle sortiere, aber Tool-Ergebnisse sofort öffnen.“ oder „Schalte die Animationen auf diesem Gerät aus.“
- „Mach den Text auf diesem Gerät größer.“ oder „Stelle die Textgröße auf Größer.“
- "Welche Quick-ask-Prüfungen stehen beim Tauri-Kandidaten noch aus?"

- "Welche Mikrofon- und Kameraprüfungen stehen bei der Tauri-App noch aus?"

- „Wie öffne ich Hydor wieder, nachdem ich sein Tauri-Fenster geschlossen habe?“

- "Welche Einstellungen behält das Tauri-Backend beim Start bei?"

- "Wie erhält der Tauri-Fork Upstream-Fixes, ohne unsere Änderungen zu verlieren?"

- „Wie komme ich in den Einstellungen auf dem Handy direkt zur Textgröße?“
