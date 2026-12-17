# Agenten, Konten und Modelle

Hydor führt mehrere KI-Agenten aus: Claude Code, Codex, Custom (der eigene Agent der App, für jedes Modell) und weitere Agenten mit ACP-Unterstützung, etwa Gemini CLI, OpenCode, Qwen Code, Goose, Grok Build oder Antigravity CLI (der Agent von Google für deinen Google-KI-Tarif).

Dieses Thema erklärt:

- wie sich die Agenten unterscheiden;
- wie ihre Programme installiert und aktuell gehalten werden;
- wie du sie anmeldest, auch mit mehr als einem Konto;
- woher die Modelle von Custom kommen: OpenRouter, Ollama, Hugging-Face-Modelle, die auf diesem Computer laufen, oder jeder OpenAI-kompatible Endpunkt.

![Den Agenten auf der Startseite auswählen: Claude Code, Codex oder Custom](images/agents-models.webp)

## Welchen Agenten sollte ich verwenden?

Ein Agent ist das Programm, das in einer Sitzung die Arbeit erledigt: Er liest deine Nachricht, nutzt Werkzeuge (Dateien, Befehle, das Web) und antwortet. Das Modell ist die KI dahinter. Jeder Agent hier bekommt von der App dieselbe Unterstützung (Websuche, den Browser, Memory, Skills, deine Verbindungen), aber sie unterscheiden sich darin, woher ihre Modelle kommen.

- **Claude Code** (Anthropic). Läuft mit deinem Claude-Tarif oder rechnet über ein Anthropic-API-Konto ab. Seine Modelle sind die von Anthropic (Opus, Sonnet, Haiku). Er hat eigene Nutzungslimits, die die [Seite „Nutzung“](/usage) zeigt.
- **Codex** (OpenAI). Läuft mit deinem ChatGPT-Tarif. Seine Modelle sind die von OpenAI. Auch er hat Nutzungslimits, die auf der Seite „Nutzung“ angezeigt werden. Codex wird mit der App geliefert.
- **Custom**, der eigene Agent der App. Er führt die Modelle deiner Claude-, ChatGPT- und Grok-Tarife aus (über die Anmeldungen von Claude Code, Codex und Grok Build) sowie jedes Modell, das du unter [Einstellungen → Agenten → Modelle](/settings?s=models) hinzufügst:
  - Modelle über OpenRouter;
  - Modelle auf diesem Computer (mit Ollama oder vLLM);
  - jeder OpenAI-kompatible Endpunkt.

  Nutze ihn für offene Modelle, günstigere Modelle oder Modelle, die deinen Computer nie verlassen. Siehe [Custom, der eigene Agent der App](/guide/custom).
- **Agenten mit ACP-Unterstützung**: Gemini CLI, OpenCode, Qwen Code, Goose, Kimi CLI, Auggie, Grok Build (der Coding-Agent von xAI, mit seinen Grok-Modellen), Antigravity CLI (der Coding-Agent von Google, mit deinem Google-KI-Tarif) und weitere, oder ein eigener Befehl.
  - ACP (das Agent Client Protocol) ist ein gemeinsamer Weg, wie eine App mit einem Agentenprogramm spricht.
  - Jeder meldet sich einmal an und nutzt seine eigenen Modelle. Die meisten melden sich in ihrem eigenen Programm an. Grok Build und Antigravity CLI melden sich unter [Einstellungen → Agenten → Konten](/settings?s=accounts) an, wo sie von Anfang an aufgeführt sind: Mit **Anmelden** richtest du sie ein.
  - Seit dem 18. Juni 2026 bedient Gemini CLI Google AI Pro und Ultra (oder Gemini Code Assist for individuals) nicht mehr: Für diese Tarife ist der Terminal-Agent von Google Antigravity CLI (siehe [Antigravity CLI](#antigravity-cli)). Gemini CLI bleibt für einen Gemini-API-Key oder eine Gemini-Code-Assist-Standard- oder -Enterprise-Lizenz.

Was jeder in der App kann:

| Was | Welche Agenten |
| --- | --- |
| Ziele (die App hält den Agenten Runde um Runde bei der Arbeit, bis Prüfungen erfüllt sind, auf die ihr euch geeinigt habt; siehe [Ziele](/guide/goals)) | Jeder Agent: Claude Code, Codex, Custom und die anderen ACP-Agenten |
| Forks (eine Kopie der Sitzung ab einer früheren Antwort) | Claude Code, Codex und Custom. Nicht die anderen ACP-Agenten |
| **Fortsetzen in…** (die Unterhaltung an einen anderen Agenten übergeben), direkt in der Auswahl **Modell** der Sitzung oder in ihrem Menü (⋯) | Von jedem Agenten zu jedem anderen: Claude Code, Codex, Custom, Antigravity CLI, Grok Build oder ein anderer hinzugefügter Agent |
| Aufwand (wie intensiv das Modell nachdenkt) | Claude Code, Codex, Grok Build und Antigravity CLI sowie jeder andere ACP-Agent, dessen Modelle ihn anbieten |
| Mehr als ein Konto und Kontowechsel bei einem Limit | Claude Code, Codex und Grok Build |
| Nutzungslimits des Tarifs, angezeigt auf der Seite „Nutzung“ | Diese drei sowie Antigravity CLI, dessen Limits beim Hinsehen gelesen werden |
| Leistungsstufen, **Automatisch** und ein Haupt-Agent, der Subagenten auf günstigeren Stufen leitet (siehe [Leistungsstufen: ein Modell für jede Art von Aufgabe](#tiers-a-model-for-each-kind-of-job)) | Claude Code, Codex, Custom, Grok Build und Antigravity CLI. Eine Sitzung eines anderen ACP-Agenten behält ihr eigenes Modell |
| Zurücksetzen von Limits und API-Guthaben bei einem Limit | Nur Claude Code und Codex |

Zwei weitere Punkte:

- Ein `/goal`, das du in einem Chat mit Claude Code oder Codex eingibst, ist das eigene, einfachere Ziel dieses Programms.
- Antigravity CLI hat nur eine Anmeldung und läuft nur in Sitzungen, die du startest, und als Subagent: siehe [Antigravity CLI](#antigravity-cli).

## Agent und Modell für eine neue Sitzung auswählen

Auf der Startseite (`/`) wählst du das Programm unter **Optionen** und das Modell direkt im Nachrichtenfeld.

1. Öffne **Optionen → Ausführungsumgebung**. Die Liste zeigt:
   - **Claude Code** („Anthropic · Claude-Tarif oder API-Key“);
   - **Codex** („OpenAI · ChatGPT-Tarif oder API-Key“);
   - **Custom** („Beliebiges Modell: OpenRouter, Ollama, vLLM“);
   - jeden Agenten, den du in Einstellungen → Weitere Agenten hinzugefügt hast („ACP-Agent · “ und sein Befehl; Grok Build zeigt „xAI · Grok-Tarif oder API-Key“ und Antigravity CLI „Google · KI-Tarif (Gemini)“).

   Ganz unten öffnet **Abo verknüpfen** Einstellungen → Konten, **Modelle für Custom** öffnet Einstellungen → Modelle und **Agenten hinzufügen oder verwalten** öffnet Einstellungen → Weitere Agenten.

![Das Menü „Ausführungsumgebung“ auf der Startseite: Claude Code, Codex und Custom, wo er läuft, und unten Abo verknüpfen, Modelle für Custom und Agenten hinzufügen oder verwalten](images/agents-models-runs-on.webp)

2. Klicke auf **Modell** und wähle eines aus.
   - **Automatisch**, ganz oben und zu Beginn ausgewählt, lässt die Leistungsstufen entscheiden: Am besten und Max, falls sich das Problem als zu schwer erweist (siehe [Leistungsstufen: ein Modell für jede Art von Aufgabe](#tiers-a-model-for-each-kind-of-job)).
   - Darunter zeigt die Liste nur die eigenen Modelle dieses Agenten. Der Standard des Agenten ist mit „default“ markiert.
   - Ältere Versionen eines Modells verbergen sich hinter einer Zeile wie „2 ältere Modelle“; klicke darauf, um sie zu sehen.
   - Gibt es mehr als acht Modelle, steht oben ein Feld **Modelle suchen**: Tippe ein paar Buchstaben und drücke die Eingabetaste, um den ersten Treffer zu übernehmen.
   - Wenn der Agent nicht so gestartet ist, wie die App es für seine Modelle verlangt hat, sagt das Menü es mit den eigenen Worten des Agenten zur Ursache, und **Erneut versuchen** fragt noch einmal an.
3. Unter **Optionen** findest du **Aufwand** (für Agenten und Modelle, die ihn haben: Standard, Niedrig, Mittel, Hoch usw.; für Grok Build siehe [Aufwand bei Grok Build](#effort-for-grok-build)) und **Berechtigungen** (was der Agent tun darf, ohne dich zu fragen). Auch Umschalt+Tab im Nachrichtenfeld wechselt die Berechtigungen.

Die Startseite merkt sich, was du für jeden Ort, an dem du arbeitest, ausgewählt hast (jedes Projekt, jeden Ordner und **Neuer Aufgabenordner**), auf allen Geräten: Modell, Aufwand und Berechtigungen jedes Programms kommen dort so zurück, wie du sie verlassen hast (siehe [Was sich die Startseite merkt](/guide/sessions#what-the-start-page-remembers)).

Ein anderer ACP-Agent als Custom zeigt seine Auswahl bei **Modell** und **Berechtigungen** erst nach seiner ersten Sitzung: Sie listet auf, was der Agent bei seinem letzten Lauf angeboten hat. Ausnahmen sind Grok Build und Antigravity CLI: Ihre Modelle (mit den Aufwandsstufen, die jedes kennt) und ihre Berechtigungsmodi erscheinen, sobald sie eingerichtet sind, weil die App ihre Programme nach den Modellen fragt und die Modi kennt.

Ist unter **Optionen** → **Vertraulich** eingeschaltet, ist **Ausführungsumgebung** auf **Custom** gestellt, und **Modell** listet nur die Modelle auf diesem Computer oder in deinem privaten Netzwerk, die besten zuerst ausgewählt: siehe [Eine Sitzung vertraulich halten](/guide/sessions#keep-a-session-confidential).

Auf einem Smartphone öffnet sich jedes dieser Menüs als Sheet am unteren Bildschirmrand.

## Das Modell mitten in einer Sitzung wechseln

In einer Sitzung stehen Modell, Aufwand und Berechtigungen unter dem Nachrichtenfeld. Sie bilden einen einzigen Chip, der etwa „Opus 5.5 · Hoch · Plan“ lautet: Klicke darauf für **Modell**, **Aufwand** und **Berechtigungen**.

Wähle ein anderes Modell, und die Sitzung macht damit weiter:

- Claude Code wechselt sofort.
- Codex nutzt das neue Modell ab seinem nächsten Zug.
- Custom nutzt es ab seinem nächsten Schritt, auch mitten in einem Zug.
- Ein anderer ACP-Agent wechselt, wenn er eine Auswahl an Modellen anbietet.

Der **Aufwand** der Sitzung funktioniert genauso. Wähle einen, und der laufende Agent nutzt ihn ab seinem nächsten Zug. Kennt das Modell, zu dem du wechselst, den bisherigen Aufwand nicht, zeigt die Auswahl den Standard dieses Modells, und das Modell läuft damit.

Das Modellmenü beginnt mit den Modellen des Agenten der Sitzung, und zwar denen aller seiner angemeldeten Konten zusammen, da ein Tarif ein Modell haben kann, das ein anderer nicht hat. Bei einer vertraulichen Sitzung listet es nur die auf diesem Computer oder in deinem privaten Netzwerk.

In jeder anderen Sitzung (außer einer reinen Browser-Sitzung) kannst du mit Tabs oben im Menü **Modell** und dem Feld **Modelle suchen** auch ein Modell eines anderen Programms auswählen:

- Die Tabs sind **Claude Code**, **Codex**, **Custom**, **Antigravity CLI**, **Grok Build** oder jeder andere hinzugefügte Agent, genau wie im Menü (⋯) der Sitzung → **Fortsetzen in**.
- Claude Code und Codex erscheinen nur, wenn du bei ihnen angemeldet bist.
- Wählst du ein Modell eines anderen Programms, wird eine Übergabe vorbereitet: Deine nächste Nachricht wird in diesem Programm in derselben Sitzung fortgesetzt, und die Unterhaltung bleibt sichtbar.

Eine gestoppte Sitzung wird mit dem Modell fortgesetzt, das sie zuletzt genutzt hat, es sei denn, du wählst vor dem Senden ein anderes.

## Aufwand bei Grok Build

Die Modelle von Grok kennen einen Denkaufwand, dieselbe Auswahl, die dir auch Claude Code und Codex bieten:

- Grok 4.6 (und neuere Modelle, die dasselbe anbieten): **xhigh**, **hoch**, **mittel** oder **niedrig**. **Hoch** ist der Standard.
- Grok 4.5: **hoch**, **mittel** oder **niedrig**.

Wähle auf der Startseite unter **Optionen → Ausführungsumgebung** **Grok Build**, dann **Optionen** → **Aufwand**: Er listet die Aufwandsstufen des gewählten Modells auf, mit **Standard**. Sie erscheinen, sobald Grok Build hinzugefügt ist, noch vor seiner ersten Sitzung.

Eine laufende Grok-Build-Sitzung ändert ihren Aufwand in ihrer eigenen Auswahl **Aufwand** (dem Chip unter dem Nachrichtenfeld), und auch ein Lauf einer [App](/guide/apps) nimmt einen an. Wechselst du eine Sitzung zu einem Modell, das den bisherigen Aufwand nicht kennt (xhigh bei Grok 4.5), zeigt die Auswahl den Standard dieses Modells, und damit läuft das Modell.

Das gilt nicht nur für Grok: Jeder andere Agent mit ACP-Unterstützung, dessen Modelle Aufwandsstufen anbieten, bekommt dieselbe Auswahl **Aufwand**.

## Leistungsstufen: ein Modell für jede Art von Aufgabe

Agenten wählen Modelle nach Leistungsstufe statt nach Name:

- **Schnell**: kleine, sehr klare Aufgaben, deren Ergebnis sich prüfen lässt.
- **Standard**: klare Aufgaben mittlerer Größe.
- **Am besten**: der Haupt-Agent einer Sitzung, der plant, Subagenten leitet und ihre Arbeit prüft.
- **Max**: die schwierigsten Probleme.

Der größte Teil einer Aufgabe besteht aus klaren Teilen, die ein günstigeres Modell gut erledigt. So kostet eine Sitzung weniger, ohne dass das Ergebnis schlechter wird: Das stärkste Modell im Raum plant die Arbeit trotzdem und prüft sie.

Auf der Startseite steht **Modell** auf **Automatisch**: Die Sitzung startet mit „Am besten“ (dasselbe **Automatisch** startet auch die Sitzungen einer [Geplanten Aufgabe](/guide/tasks#model-effort-permissions-and-other-options), und eine [App](/guide/apps) kann mit einer Leistungsstufe statt mit einem Modell nach Namen denken).

- Ihr Haupt-Agent gibt klare Teile an Subagenten auf „Standard“ und „Schnell“ ab.
- Er kann selbst auf „Max“ wechseln, wenn sich ein Problem als schwieriger erweist, als „Am besten“ bewältigen kann (ein Fix, der zweimal gescheitert ist, eine Ursache, die er nicht findet, ein Beweis). Eine Zeile in der Unterhaltung sagt das und nennt den Grund.
- Eine Anfrage geht nicht allein wegen ihres Wortlauts an „Max“: „Am besten“ löst das meiste, was schwierig klingt, und das günstiger.

Wählst du stattdessen ein Modell nach Namen, denkt die Sitzung mit diesem; ihre Subagenten bekommen trotzdem Leistungsstufen. Ein Agent von dir kann stattdessen mit einer Leistungsstufe denken (siehe [Womit ein Agent denkt: Leistungsstufen](/guide/agents#what-an-agent-thinks-with-tiers)).

[Einstellungen → Agents → Modelle → Leistungsstufen](/settings?s=models&find=Tiers) zeigt, was jede Leistungsstufe für jedes Programm bedeutet:

- Eine Zeile für jede Leistungsstufe, mit einem Schalter neben dem Titel der Gruppe, um das Programm zu wählen: **Claude Code**, **Codex** oder **Custom**, sowie **Grok Build** und **Antigravity CLI**, sobald sie zu deinen Agenten gehören. Bei mehr als drei hat der Schalter die erste Zeile der Gruppe für sich allein.
- In jeder Zeile ein Modell und, bei jedem Programm außer Custom, ein Aufwand. Das (i) einer Leistungsstufe erklärt mehr dazu.
- Ein Claude Code oder Codex, bei dem du nicht angemeldet bist, ist im Schalter ausgegraut, mit einer Zeile, die sagt, dass es **Nicht eingerichtet** ist, und einer Schaltfläche **Einrichten**.
  - Der Abschnitt öffnet sich beim ersten Programm, das du nutzen kannst.
  - Die gespeicherten Leistungsstufen für ein Programm, bei dem du nicht angemeldet bist, bleiben unverändert, bis du dich anmeldest.
- Eine Leistungsstufe, die du unverändert lässt, folgt dem neuesten Modell dieser Art des jeweiligen Programms.
- **Zurück zu den Standardeinstellungen** im Menü **⋯** neben dem Titel setzt sie zurück, einschließlich der Auswahl bei Custom.

![Einstellungen, Modelle, Leistungsstufen: eine Zeile für jede Leistungsstufe mit Modell und Aufwand, ein Schalter zur Wahl des Programms und die beiden Schalter unter Modellstufen in Sitzungen](images/agents-models-tiers.webp)

Zu Beginn sind die Leistungsstufen der Programme:

| Programm | Schnell | Standard | Am besten | Max |
| --- | --- | --- | --- | --- |
| Claude Code | Haiku | Sonnet | Opus | Der neueste Fable |
| Codex | Luna | Terra | Sol | Astra |
| Grok Build | Der neueste Grok, niedriger Aufwand | Der neueste Grok, mittlerer Aufwand | Der neueste Grok, hoher Aufwand | Der neueste Grok, xhigh-Aufwand |
| Antigravity CLI | Gemini 4 Hydrogen, niedrig | Gemini 4 Neon, mittel | Gemini 4 Neon, hoch | Gemini 4 Carbon, hoch |

Was die Tabelle auslässt:

- **Codex**: Bei einem Tarif ohne eines davon das nächstliegende Modell, das er anbietet, mit mehr Aufwand für die höhere Leistungsstufe, wo sich zwei ein Modell teilen.
- **Grok Build**: Die Aufwandsstufen reichen so weit, wie das Modell sie mitmacht. Ein Mini-Modell, wo der Tarif eines hat, ist „Schnell“. Eines mit dem Namen Fast wird nie gewählt, denn es ist dasselbe Modell zum doppelten Preis.
- **Antigravity CLI**: Bei einem Tarif ohne eines davon das nächstliegende Modell, das er anbietet, mit mehr Aufwand für die höhere Leistungsstufe, wo sich zwei ein Modell teilen, und bei Hydrogen allein alle vier mit jeweils mehr Aufwand.
- **Custom**: Seine Leistungsstufen füllen sich selbst, wie der nächste Abschnitt erklärt.

### Die Leistungsstufen von Custom

Eine Leistungsstufe von Custom, die du unverändert lässt, nimmt das neueste Modell ihrer Art aus den Modellen, die Custom hat. Sie sucht in dieser Reihenfolge und hört bei der ersten Quelle auf, die welche hat:

1. Dein Claude-Tarif: Haiku für „Schnell“, Sonnet für „Standard“, Opus für „Am besten“ und der neueste Fable für „Max“.
2. Dein ChatGPT-Tarif: Luna, Terra, Sol und Astra.
3. Die Modelle deines Grok-Tarifs: sein neuester Grok und, wo es eines gibt, ein Mini-Modell für „Schnell“.
4. Die Modelle, die du hinzugefügt hast und die nicht auf diesem Computer liegen (OpenRouter, ein Endpunkt), deren Namen eine dieser Familien nennen.

```mermaid
flowchart TD
  A[Eine Custom-Leistungsstufe, die du unverändert gelassen hast] --> B{Claude-Tarif angemeldet?}
  B -- Ja --> B1[Haiku, Sonnet, Opus und der neueste Fable]
  B -- Nein --> C{ChatGPT-Tarif angemeldet?}
  C -- Ja --> C1[Luna, Terra, Sol und Astra]
  C -- Nein --> D{Grok-Tarif verknüpft?}
  D -- Ja --> D1[Sein neuester Grok und ein Mini-Modell für Schnell]
  D -- Nein --> E{Ein hinzugefügtes Modell in der Cloud, dessen Name eine Familie nennt?}
  E -- Ja --> E1[Das neueste dieser Art]
  E -- Nein --> F[Die Leistungsstufe bleibt leer, bis du wählst]
```

- Ein Modell auf diesem Computer wird nie für dich gewählt, weil sein Name nicht sagt, wie stark es ist.
- Ein kleines Modell (Haiku, Luna) wird nie zu „Am besten“.
- Bei nur kleinen oder lokalen Modellen bleiben die Leistungsstufen leer, bis du wählst, und eine Custom-Sitzung behält dann das Modell, das sie gewählt hat.
- Sobald „Am besten“ ein Modell nennt, bietet die Startseite **Automatisch** für Custom an, und seine Sitzungen koordinieren Subagenten (Hydor-Subagenten, wie in jeder Sitzung).
- Im Tab **Custom** kannst du für eine Leistungsstufe jedes seiner Modelle angeben (siehe [Woher die Modelle von Custom kommen](#where-customs-models-come-from)).

### Modellstufen in Sitzungen

Zwei Schalter in der Gruppe **Modellstufen in Sitzungen** unter den Leistungsstufen legen fest, wie Sitzungen sie nutzen:

- **Subagenten koordinieren** (zu Beginn an): Der Haupt-Agent einer Sitzung soll planen, klare Teile an Subagenten auf günstigeren Leistungsstufen abgeben und ihre Arbeit prüfen, und ein Subagent, der ohne Leistungsstufe angefordert wird, bekommt „Standard“. Ist der Schalter aus, arbeiten Agenten allein, sofern sie sich nicht anders entscheiden, und die Startseite und das Aufgabenformular haben kein „Automatisch“.
- **Max für schwierige Probleme** (zu Beginn an): Ein Haupt-Agent auf „Automatisch“ kann selbst auf „Max“ wechseln, wenn ein Problem für „Am besten“ zu schwierig wird. Ist der Schalter aus, bleiben Sitzungen auf „Automatisch“ bei „Am besten“.

## Agentenprogramme installieren und aktualisieren sich selbst

Claude Code, Codex, Gemini CLI, Grok Build und die anderen sind Programme auf diesem Computer. Du musst sie nicht von Hand installieren. Antigravity CLI kommt vom Installer von Google, den die Anmeldung dort ausführt (siehe [Antigravity CLI](#antigravity-cli)). Es aktualisiert sich selbst.

Öffne [Einstellungen → Agents → Konten](/settings?s=accounts&find=Agent%20programs) und sieh dir die Gruppe **Agentenprogramme** an. Sie listet Claude Code, Codex, Gemini CLI, OpenCode, Qwen Code, Auggie, Grok Build und die Agenten auf, die einen ACP-Adapter brauchen, jeweils mit der Version, die die Sitzungen ausführen, und der Herkunft:

- **deine eigene Installation**: Du hast es selbst installiert (bei Grok Build auch mit dem Installer von xAI, der es in `~/.grok/bin` ablegt).
- **von der App installiert**: Die App hat es in ihrem eigenen Ordner installiert.
- **In der App enthalten**: Codex wird mit der App ausgeliefert.
- **Nicht installiert: Wird bei der ersten Nutzung automatisch installiert**: fehlt. Klicke auf **Installieren**, um es jetzt zu holen.

![Einstellungen, Konten, Agentenprogramme: jedes Programm mit seiner Version und seiner Herkunft, darunter Automatisch aktualisieren mit Jetzt prüfen](images/agents-models-programs.webp)

Eine Zeile sagt außerdem „… ist erschienen“, wenn eine neuere Version erschienen ist. Die Zeile von Codex ergänzt „deine im Terminal: …“, wenn du auch ein eigenes Codex hast: Die Sitzungen führen das der App aus, ein Terminal führt deins aus.

Ein fehlendes Programm installiert sich außerdem beim ersten Bedarf von selbst:

- Claude Code, wenn du dich dort anmeldest oder eine Claude-Code-Sitzung startest.
- Ein ACP-Agent, wenn du ihn unter Einstellungen → Agents → Weitere Agents hinzufügst oder eine Sitzung mit ihm startest.
- Grok Build, wenn du dafür auf **Anmelden** drückst.

Die App installiert sie mit npm in ihrem eigenen Ordner, du brauchst also keine Administratorrechte.

Goose, Kimi CLI und einige andere Agenten stehen nicht in dieser Liste: Installiere sie selbst (Einstellungen → Agents → Weitere Agents zeigt, wo du sie bekommst). Antigravity CLI auch nicht: **Anmelden** unter „Konten“ installiert es. Ein Agent, der einen ACP-Adapter braucht, installiert sich in zwei Teilen, dem Adapter und dem Agenten selbst; die Liste zeigt dafür eine Zeile.

## Agentenprogramme aktuell halten

Ist [**Automatisch aktualisieren**](/settings?s=accounts&find=Update%20automatically) an, die letzte Zeile von **Agentenprogramme** (es ist an, solange du es nicht ausschaltest), bringt die App jedes Agentenprogramm einmal am Tag auf die neueste Version. Der erste Durchlauf folgt etwa zehn Minuten nach dem Start der App.

So aktualisiert sich jedes Programm:

- Die Kopien, die die App installiert hat, werden mit npm in ihrem eigenen Ordner aktualisiert. Codex wechselt zu einer Kopie, die neuer ist als die, mit der die App ausgeliefert wurde.
- Deine eigenen Installationen werden mit ihrem eigenen Updater aktualisiert:
  - `claude update` für Claude Code;
  - `codex update` für Codex (das, das dein Terminal ausführt);
  - `opencode upgrade` für OpenCode;
  - `grok update` für Grok Build.
- Gemini CLI, Qwen Code, Auggie, Grok Build oder ein Agent mit ACP-Adapter, die du mit `npm install -g` installiert hast, werden mit npm aktualisiert, wenn dein Benutzer in diesen Ordner schreiben darf. Alles, was auf andere Weise installiert wurde, überlässt die App dir: Aktualisiere es so, wie du es installiert hast.
- Claude Code folgt seiner eigenen Release-Linie: der stabilen, wenn seine Einstellungen `"autoUpdatesChannel": "stable"` sagen, sonst der neuesten.
- Hast du die eigenen Updates von Claude Code mit `DISABLE_AUTOUPDATER=1` ausgeschaltet (das Docker-Image tut das), aktualisiert die App dein Claude Code auch nicht von selbst. **Jetzt aktualisieren** tut es trotzdem.

Die App behält eine neue Version erst, wenn sie so funktioniert, wie die Sitzungen sie nutzen:

- Claude Code muss beim Start einer Sitzung antworten und seine Modelle auflisten.
- Hydor prüft die Version der Codex-Datei, die tatsächlich ausgeführt wird, und verifiziert, dass sie ihren App-Server startet und ihre Modelle auflistet.
- Die anderen müssen starten und ihre Version nennen.

Nichts davon braucht eine Anmeldung oder verbraucht etwas von deinem Tarif. Jedes Programm bekommt eine Minute zum Antworten, und nur die Zeit, in der der Computer wach ist, zählt, sodass ein Mac, der mitten in der Prüfung in den Ruhezustand geht, die Minute nicht aufbraucht.

Ein Programm, das beim ersten Mal langsam antwortet (ein Mac sieht sich ein neues Programm an, bevor es zum ersten Mal läuft), wird mit zwei weiteren Minuten erneut gestartet und scheitert erst, wenn es auch dann nicht antwortet.

Eine Version, die scheitert, wird rückgängig gemacht:

- Eine Kopie, die die App installiert hat, oder eine von dir, die sie mit npm aktualisiert hat, geht auf die vorherige Version zurück.
- Bei deinem eigenen Claude Code führen die Sitzungen weiter die vorherige Version aus, die der Installer von Claude Code neben der neuen aufbewahrt. Der Befehl `claude` im Terminal bleibt auf der neuen. Die Zeile sagt „… hat hier nicht funktioniert“.
- Eine Version, die gescheitert ist, wird nicht von selbst erneut versucht, die nächste aber schon, und **Jetzt aktualisieren** versucht sie erneut.

Unter dieser Zeile steht, wann die App zuletzt nachgesehen hat, etwa „Aktuell · vor 2 Std. geprüft“, mit **Jetzt prüfen**, um erneut nachzusehen. Sind neuere Versionen erschienen, steht das dort, mit **Jetzt aktualisieren**, um alle auf einmal zu installieren (es gibt keine Schaltfläche pro Programm); während der Arbeit zeigt sie, welches Programm gerade aktualisiert wird. Die Zeilen darunter sagen, was das letzte Update geändert hat, etwa „Claude Code 2.1.308 → 2.1.316“, oder warum eine Version nicht installiert werden konnte.

Laufende Sitzungen machen mit der Version weiter, mit der sie gestartet sind; neue Sitzungen nutzen die neue. Ist **Automatisch aktualisieren** aus, sieht die App weiterhin einmal am Tag nach und zeigt, was erschienen ist, installiert aber nichts, bis du auf **Jetzt aktualisieren** klickst.

## Claude Code, Codex und Grok Build anmelden

Claude Code und Codex brauchen eine Anmeldung, bevor sie arbeiten können, ebenso Grok Build und Antigravity CLI: Sie stehen von Anfang an hier in der Liste, du musst sie also nicht erst unter „Weitere Agenten“ hinzufügen (siehe [Gemini CLI, OpenCode und andere ACP-Agenten hinzufügen](#add-gemini-cli-opencode-and-other-acp-agents)).

Öffne [Einstellungen → Agenten → Konten](/settings?s=accounts). Auf dem Smartphone sind die Einstellungen eine Liste von Bereichen: Tippe unter „Agenten“ auf **Konten**; mit dem Titel oben kommst du zurück.

![Einstellungen, Konten: Claude Code, Codex, Grok Build und Antigravity CLI, jeweils mit ihren angemeldeten Konten, dem Tarif und einer Schaltfläche „Anmelden“ oder „Konto wechseln“](images/agents-models-accounts.webp)

Die Gruppe **Konten** listet Claude Code, Codex, Grok Build und Antigravity CLI in dieser Reihenfolge auf, jeweils mit allen ihren Konten: dem eigenen (bei dem das Programm im Terminal angemeldet ist) und denen, die du hinzugefügt hast.

- Das (i) erklärt: Jede Zeile ist die Anmeldung eines Agenten, die seine Sitzungen verwenden; wenn du dich bei einem anmeldest, wird er zu den Agenten hinzugefügt, mit denen du eine Sitzung starten kannst; und du kannst ein weiteres Abonnement hinzufügen, zum Beispiel ein berufliches und ein privates: Jede Sitzung startet auf einem Konto mit verbleibender Nutzung oder auf dem, das du auswählst.
- Alle Konten sind gleichberechtigt; die angemeldeten stehen zuerst.
- Jedes zeigt seine E-Mail-Adresse, den Tarif und die Anmeldemethode, oder in Rot „Nicht angemeldet“ bzw. was schiefgelaufen ist.
- Ein Grok Build oder Antigravity CLI, das noch nicht verknüpft ist, zeigt „xAI · Grok-Tarif oder API-Key“ bzw. „Google · KI-Tarif (Gemini)“, mit einer Schaltfläche **Anmelden**.
- Das eigene Konto eines Programms, das abgemeldet ist, während ein anderes seiner Konten angemeldet ist, zeigt dezent: „Nicht angemeldet, und nicht nötig: Sitzungen nutzen deine anderen Konten“.

So meldest du dich an:

1. Klicke neben dem Agenten auf **Anmelden**.
2. Wähle die Art:
   - Claude Code: **Claude-Abonnement** (dein Claude-Tarif) oder **Konsole (API-Abrechnung)** (ein Anthropic-API-Konto).
   - Codex: **Gerätecode** oder **Browserumleitung**.
   - Grok Build: Es gibt nichts auszuwählen, die Anmeldung läuft immer mit einem Code.
3. Klicke auf **Anmeldelink abrufen**.
4. Folge den Schritten, die der Dialog zeigt:
   - Claude Code: Öffne den Link (**Anmeldeseite öffnen**), genehmige den Zugriff in deinem Browser, füge dann den Code, den die Seite zeigt, in **Code von der Seite einfügen** ein und klicke auf **Anmeldung abschließen**.
   - Codex, Gerätecode: Öffne den Link auf einem beliebigen Gerät, melde dich bei ChatGPT an und gib den einmaligen Code ein, der im Dialog steht. Der Dialog erkennt von selbst, wenn du fertig bist.
   - Codex, Browserumleitung: Nach der Anmeldung versucht dein Browser, eine „localhost“-Seite zu öffnen, und scheitert. Kopiere die Adresse dieser Seite, füge sie in **localhost-Adresse aus deinem Browser einfügen** ein und klicke auf **Anmeldung abschließen**.
   - Grok Build: Du bekommst einen Link und einen einmaligen Code. Öffne den Link auf einem beliebigen Gerät, melde dich mit deinem Grok-Konto an und bestätige den Code (**2. Bestätige diesen Code**). Es wird nichts zurückgefügt: Der Dialog erkennt von selbst, wenn du fertig bist.
     - Wenn Grok Build nicht auf diesem Computer ist, steht im Dialog zuerst: „Grok Build wird zuerst installiert: Das dauert ein bis zwei Minuten.“

Wenn es klappt, siehst du „Claude Code ist angemeldet“ (oder Codex bzw. Grok Build). Wenn es fehlschlägt, nennt der Dialog den Grund; klicke auf **Erneut versuchen**. Wenn du dich bei Grok Build oder Antigravity CLI schon früher im Terminal angemeldet hast, verknüpft **Anmelden** es nur („Bereits angemeldet“). Eine abgeschlossene Anmeldung fügt den Agenten zu denen hinzu, mit denen du eine Sitzung starten kannst.

Antigravity CLI, Googles Agent für deinen Google-KI-Tarif, hat in derselben Gruppe eine eigene Zeile **Antigravity CLI**. Die Anmeldung funktioniert genauso, mit einem Code, den du zurückfügst, und installiert zuerst Googles Programm, falls es nicht vorhanden ist: siehe [Antigravity CLI](#antigravity-cli).

Nach der Anmeldung steht auf der Schaltfläche **Konto wechseln**: Sie startet dieselbe Anmeldung für ein anderes Konto (bei Grok Build mit einem neuen Code). **Abmelden** findest du im **⋯**-Menü der Zeile: Es meldet das Programm auf diesem Computer ab, für jedes Terminal und jeden Editor, der es nutzt, nachdem du bestätigt hast.

Wenn du eine Grok-Build-Sitzung startest, während es abgemeldet ist, sagt die Seite der neuen Sitzung: „Grok Build ist nicht angemeldet. Melde dich an, dann startet die Sitzung.“ und öffnet die Anmeldung; sobald du sie abgeschlossen hast, startet die Sitzung.

Wird Grok Build mitten in einer Sitzung abgemeldet, bittet dich ein Banner über dem Nachrichtenfeld, dich anzumelden, und die Sitzung läuft weiter, sobald du es getan hast (siehe [Wenn ein Konto abgemeldet ist](#when-an-account-is-signed-out)). Ein xAI-API-Key in `XAI_API_KEY` in der Umgebung der Agenten funktioniert für Grok Build anstelle eines Abonnements.

Die Willkommenstour (über **Hilfe** in der Leiste) fragt, welche Agenten und Modelle du nutzen möchtest (darunter Claude, ChatGPT, Grok und Google KI (Gemini)), und führt dich ebenfalls in einem Schritt durch diese Anmeldungen.

## Ein zweites Konto hinzufügen (beruflich und privat)

Du kannst dich bei mehr als einem Claude-Code-, Codex- oder Grok-Build-Konto anmelden, zum Beispiel mit einem beruflichen und einem privaten Tarif. Hydor startet jede Sitzung auf dem Konto mit der meisten verbleibenden Nutzung oder auf dem, das du auswählst.

1. Öffne [Einstellungen → Agenten → Konten](/settings?s=accounts&find=Accounts).
2. Klicke neben dem Titel der Gruppe **Konten** auf **Konto hinzufügen**.
3. Wähle **Claude Code**, **Codex** oder **Grok Build** (Antigravity CLI wird nie angeboten: Es hat nur eine Anmeldung, siehe [Antigravity CLI](#antigravity-cli)), gib einen Namen ein (bis zu 40 Zeichen, etwa „Beruflich“ oder „Privat“) und klicke auf **Hinzufügen und anmelden**.
4. Der Anmeldedialog öffnet sich für das neue Konto. Melde dich an, wie oben beschrieben.

Was ein hinzugefügtes Konto teilt und was getrennt bleibt:

- Jedes hinzugefügte Konto meldet sich für sich an und behält seinen eigenen Sitzungsverlauf.
- Deine Einstellungen, Anweisungen, Skills und Plugins werden mit dem eigenen Konto des Programms geteilt, Änderungen gelten also für beide.
- Bei Claude Code gilt ein Ordner, dem du mit dem eigenen Konto vertraut hast, auch für ein hinzugefügtes Konto als vertrauenswürdig, sodass die eigenen Berechtigungsregeln des Ordners in seinen Sitzungen gelten.
- Seine Sitzungen erhalten außerdem die MCP-Server, die du zu Claude Code hinzugefügt hast, für deine gesamte Arbeit und für den Ordner. Bei einem Server, bei dem du dich im Browser anmeldest, ist diese Anmeldung weiterhin für jedes Konto nötig.
- Zwei Konten desselben Agenten können nicht denselben Namen haben.
- Ein hinzugefügtes Grok-Build-Konto hat einen eigenen Ordner mit seiner Anmeldung und dem eigenen Sitzungsverlauf von Grok. Es teilt die eigenen Einstellungen von Grok Build: seine Konfiguration, Regeln (`AGENTS.md`), Skills, Plugins und MCP-Anmeldungen.

Jedes hinzugefügte Konto hat eine eigene Zeile mit **Anmelden** oder **Konto wechseln**; sein **⋯**-Menü enthält **Abmelden**, **Umbenennen** und **Entfernen**:

- **Umbenennen** fragt nach einem neuen Namen.
- **Abmelden** meldet das Konto ab. Eine Sitzung, die als dieses Konto läuft, wechselt mit deiner nächsten Nachricht zu einem anderen Konto (wenn **Bei erreichtem Limit das Konto wechseln** aktiviert ist) oder kann nicht arbeiten, bis das Konto wieder angemeldet ist.
- **Entfernen** nimmt das Konto aus der App. Seine Sitzungen verschwinden aus der Liste, aber ihr Verlauf bleibt auf dem Datenträger, es sei denn, du setzt zusätzlich das Häkchen bei **Auch die Anmeldung und den Verlauf seiner Sitzungen löschen**. Du kannst ein Konto nicht entfernen, solange Sitzungen als dieses Konto laufen: Stoppe sie zuerst.

Die [Seite „Nutzung“](/usage) zeigt für jedes hinzugefügte Claude-Code-, Codex- oder Grok-Build-Konto eine Karte mit seinen eigenen Limits.

## Das Konto wählen, mit dem eine Sitzung läuft

Wenn der gewählte Agent zwei oder mehr Konten zur Auswahl hat, zeigt die **Optionen** der Startseite eine Zeile **Konto** (das eigene Konto eines Programms, das abgemeldet ist, entfällt, sobald du ein weiteres hinzugefügt hast). Klicke darauf:

![Die Zeile „Konto“ auf der Startseite: Automatisch, dann jedes Konto mit dem Anteil seiner genutzten Nutzung, und Konten verwalten](images/agents-models-account-pick.webp)

- **Automatisch** („Das Konto mit der meisten verbleibenden Nutzung“) ist die erste Zeile und die Voreinstellung. Hydor startet jede Sitzung auf einem angemeldeten Konto mit verbleibender Nutzung für sein Modell, das am wenigsten genutzte zuerst.
  - Laufende Sitzungen zählen ein wenig mit, sodass Sitzungen, die du zusammen startest, auf deine Konten verteilt werden.
  - Konten mit einem Tarif kommen zuerst, dann kostenlose Tarife, dann Konten ohne Tariflimits (Abrechnung nach Verbrauch).
  - Ein abgemeldetes Konto wird nie verwendet, ebenso keines, dessen Tarif das Modell abgelehnt hat.
  - Wenn jedes Konto sein Limit erreicht hat, startet die Sitzung auf dem, das als Erstes zurückgesetzt wird (eine Claude-Code-Sitzung kann stattdessen mit API-Guthaben weiterlaufen, siehe unten).
- Jedes Konto hat unter seinem Namen eine Zeile: wie viel seiner Nutzung verbraucht ist („49 % genutzt“), „Am Limit · wird in 2 Tagen zurückgesetzt“, „Keine Tariflimits“ oder „Nicht angemeldet“ (dieses kannst du nicht auswählen).
  - Das eigene Konto eines Programms trägt den Namen seiner E-Mail-Adresse oder „Eigenes Konto von Claude Code“, solange seine E-Mail-Adresse nicht bekannt ist.
  - Die anderen tragen die Namen, die du ihnen gegeben hast.
- **Konten verwalten** öffnet Einstellungen → Agenten → Konten.

Wähle ein Konto, und neue Sitzungen dieses Agenten starten dort, solange es sie aufnehmen kann; die Startseite merkt sich das, überall gleich. Wenn es abgemeldet oder aufgebraucht ist, übernimmt ein anderes (mit aktiviertem **Bei erreichtem Limit das Konto wechseln**, siehe unten). Ist diese Einstellung aus, gibt es kein **Automatisch**: Eine Sitzung startet auf dem Konto, das du gewählt hast, sonst auf dem ersten angemeldeten, und bleibt dort.

Hydor-Subagenten laufen ebenfalls auf Automatisch, ebenso Arbeit, die von selbst startet, etwa Geplante Aufgaben. Wenn du für eine Sitzung ein Konto gewählt hast, laufen die Hydor-Subagenten, die sie auf ihrem eigenen Programm startet, auf diesem.

Sobald sein Agent zwei oder mehr Konten hat, zeigt eine Sitzung oben den Namen ihres Kontos mit einem Personensymbol. Erreicht dieses Konto ein Nutzungslimit, betrifft der Limit-Hinweis über dem Nachrichtenfeld dieses Konto. Auf der Startseite erscheint der Hinweis bei Automatisch nur, wenn jedes angemeldete Konto am Limit ist, und betrifft das Konto, das als Erstes wieder verfügbar ist; abgemeldete Konten zählen nicht.

Um eine Sitzung selbst zu einem anderen Konto zu verschieben, klicke auf den **Konto**-Chip der Sitzung und wähle eines (er listet die Konten ohne Automatisch). Das funktioniert für Sitzungen von Claude Code, Codex und Grok Build und gilt ab deiner nächsten Nachricht. Der Grok-Verlauf einer Grok-Build-Sitzung zieht mit um; wenn Grok ihn unter dem anderen Konto nicht wieder öffnen kann, beginnt die Sitzung dort neu, mit einem Hinweis.

## Einem Konto Umgebungsvariablen geben (einen Proxy)

Ein Agentenprogramm startet mit der Umgebung deiner Login-Shell, die Hydor einmal mit `bash -lic` ausliest. Manche Setups brauchen mehr: Codex hinter einem lokalen Proxy braucht `https_proxy`, `http_proxy` und `all_proxy`, so wie du sie in einem Terminal mit `export` setzen würdest, bevor du `codex` startest. Gib dem Konto diese Variablen:

1. Öffne [Einstellungen → Agenten → Konten](/settings?s=accounts&find=Accounts).
2. Klicke unter der Zeile des Kontos auf **Umgebungsvariablen**. Jedes Konto hat diese Option: die eigene Anmeldung des Programms und jedes hinzugefügte Konto. Das Feld ist da, sobald die Seite offen ist, während die Zeilen für ihre Anmeldeprüfung noch einen Ladekreis zeigen. So kannst du einen Proxy einstellen, bevor die Prüfung endet (hinter einem Proxy kann sie bis zu einer Minute dauern).
3. Gib pro Zeile ein `NAME=value` ein, zum Beispiel `https_proxy=http://localhost:7890`. Leere Zeilen und Zeilen, die mit `#` beginnen, werden ignoriert, und ein vorangestelltes `export ` oder Anführungszeichen um einen Wert sind in Ordnung.
4. Klicke auf **Speichern**. Eine Zeile, die nicht `NAME=value` ist, oder ein Name, den Hydor ablehnt, zeigt ihre Meldung unter dem Feld.

Das solltest du wissen:

- **Sie gelten für Sitzungen, die du nach dem Speichern startest.** Eine laufende Sitzung behält die Umgebung, mit der sie begonnen hat. Das Leerlaufprogramm des Kontos (das, das seine Modelle und seine Nutzung ausliest) startet mit den Variablen neu, und die Anmeldung der Zeile wird sofort erneut geprüft (solange das läuft, zeigt die Zeile einen Ladekreis).
- **Ein Netzwerkfehler öffnet das Feld für dich.** Schlägt die Anmeldeprüfung einer Zeile so fehl, wie es ein fehlender Proxy verursacht (Zeitüberschreitung, abgelehnte Verbindung, ein Name, der sich nicht auflösen lässt), steht in der Zeile „Das Netzwerk ist nicht erreichbar. Hinter einem Proxy? Stelle ihn unten unter ‚Umgebungsvariablen‘ ein.“ und ihr Feld ist geöffnet. Bei Claude Codes „Der Anmeldestatus von Claude Code konnte nicht gelesen werden“ ist der Grund nicht erkennbar, deshalb fragt die Zeile dort nur „Hinter einem Proxy?“.
- **Vor der ersten Anmeldung** gibt es dasselbe Feld im Anmeldedialog (**Anmelden** oder **Konto hinzufügen**): ein eingeklappter Abschnitt **Hinter einem Proxy?**, der dieselben Variablen für dieses Konto speichert, bevor du den Anmeldelink abrufst.
- **Sie kommen nach der Umgebung deiner Login-Shell**, daher hat eine Variable hier Vorrang vor derselben Variable dort. Die Ordnervariablen des Kontos (`CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `GROK_HOME`) werden nie geändert.
- **Limits.** Höchstens 50 Variablen pro Konto, Namen aus Buchstaben, Ziffern und `_` (nicht mit einer Ziffer am Anfang), Werte bis zu 4.096 Zeichen ohne Zeilenumbruch. Namen, die Hydor selbst setzt, werden abgelehnt: `PATH`, `HOME`, `USER`, `SHELL`, `CODEX_HOME`, `CLAUDE_CONFIG_DIR`, `GROK_HOME`, `ANTHROPIC_API_KEY` (Hydor nutzt ihn für API-Guthaben) und alles, was mit `HYDOR_` beginnt.
- **Ein Proxy lässt diesen Computer aus.** Wenn für ein Konto `http_proxy`, `https_proxy` oder `all_proxy` (in Klein- oder Großbuchstaben) gesetzt ist, fügt Hydor `localhost`, `127.0.0.1` und `::1` zu `no_proxy` und `NO_PROXY` hinzu (nach dem, was du geschrieben hast, keinen doppelt), damit der Agent die eigenen Tools von Hydor weiterhin erreicht.
- **Auch Hydors eigene Anfragen für das Konto nutzen den Proxy**: die Anfragen von Custom an die Modelle deines ChatGPT-Tarifs, die Prüfung eines Anthropic-API-Keys, das Auslesen der Limit-Zurücksetzungen von Claude Code. Sie laufen über einen `http://`- oder `https://`-Proxy (mit Benutzer und Passwort, wenn die Adresse sie enthält) und überspringen Hosts, die `no_proxy` nennt. Ein `socks5://`-Proxy funktioniert für das Agentenprogramm selbst, das die Variable so bekommt, wie du sie geschrieben hast, aber nicht für diese Anfragen, die dann direkt gehen.
- **Ein Proxy für alles, was Hydor selbst anfragt** (Modelllisten, OpenRouter, Websuche, Seiten lesen …) kommt in `~/.config/hydor.env` (unter Windows `%USERPROFILE%\.config\hydor.env`), die Datei, die der Dienst und die Desktop-Apps lesen: `https_proxy=http://localhost:7890`, `http_proxy=…` und, für Hosts, die direkt erreicht werden sollen, `no_proxy=…`, je eine pro Zeile. Starte Hydor danach neu (die Desktop-App beenden und wieder öffnen). Es funktioniert auch, Hydor aus einer Shell zu starten, die sie exportiert. `localhost`, `127.0.0.1` und `::1` bleiben immer direkt, der Proxy eines Kontos oder Endpunkts hat für dessen Anfragen Vorrang, und ein `socks5://`-Proxy wird für diese Anfragen nicht verwendet. Agentenprogramme bekommen diese Variablen nicht: Sie nutzen die oben beschriebenen Variablen des Kontos.
- **Deine Login-Shell wird mit bash ausgelesen.** Was du in `.zshrc` oder in der Konfiguration von fish mit `export` setzt, wird nicht gesehen. Trage es also hier ein oder in `~/.bashrc` oder `~/.profile`.
- **Die Werte stehen im Feld** für alle, die die Einstellungen öffnen können, also auch das Passwort eines Proxys.

## Alle deine Konten nutzen: bei einem Limit wechseln

Hast du zwei oder mehr Konten für denselben Agent, nutzt die App sie alle: Neue Sitzungen starten auf einem Konto mit verbleibender Nutzung, und wenn ein Konto aufgebraucht ist, läuft deine Arbeit auf einem anderen weiter.

Öffne [Einstellungen → Agenten → Konten](/settings?s=accounts&find=Switch%20accounts%20at%20a%20limit) und such **Bei erreichtem Limit das Konto wechseln** in der Gruppe **Nutzungslimit erreicht** unter **Konten**.

![Die Gruppe „Nutzungslimit erreicht“ in den Einstellungen unter Konten: die Schalter „Bei erreichtem Limit das Konto wechseln“ und „Bei erreichtem Limit API-Guthaben verwenden“](images/agents-models-limit.webp)

- Die Einstellung erscheint, sobald du ein Konto hinzugefügt hast, auch eines für Grok Build.
- Das (i) daneben erklärt: Neue Sitzungen starten auf dem Konto mit der meisten verbleibenden Nutzung. Ist das Konto einer Sitzung aufgebraucht oder abgemeldet, wechselt die Sitzung zu einem anderen Konto dieses Agents mit verbleibender Nutzung und läuft dort weiter.
- Sie ist von Anfang an eingeschaltet und funktioniert auch, wenn kein Browser geöffnet ist.
- Schalte sie dort aus, wenn du das Konto lieber selbst auswählst: Dann gibt es kein **Automatisch**, und keine Sitzung wechselt von selbst das Konto.

So läuft es ab, wenn das Konto einer Sitzung ein Limit erreicht:

```mermaid
flowchart TD
  A[Ein Zug endet, weil das Konto der Sitzung sein Nutzungslimit erreicht hat] --> B{Ist Bei erreichtem Limit das Konto wechseln eingeschaltet?}
  B -- Nein --> Z[Die Sitzung bleibt auf ihrem Konto]
  B -- Ja --> C{Hat ein anderes angemeldetes Konto dieses Agents noch Nutzung für das Modell?}
  C -- Ja --> D[Die Sitzung wechselt mit ihrem gesamten Verlauf zum am wenigsten genutzten Konto und läuft weiter]
  C -- Nein --> E{Claude Code, mit eingeschaltetem Bei erreichtem Limit API-Guthaben verwenden?}
  E -- Ja --> F[Die Sitzung läuft weiter und wird über einen API-Key abgerechnet]
  E -- Nein --> G{Ist Nach dem Zurücksetzen von Nutzungslimits fortsetzen eingeschaltet?}
  G -- Ja --> H[Sie läuft auf dem Konto weiter, das zuerst zurückgesetzt wird]
  G -- Nein --> I[Sie wartet, bis du sie fortsetzt]
```

### Was passiert, wenn ein Konto aufgebraucht ist

- Endet ein Zug, weil das Konto der Sitzung sein Nutzungslimit erreicht hat, wählt die App ein anderes angemeldetes Konto desselben Agents, das noch Nutzung hat (das am wenigsten genutzte), und verschiebt die Sitzung mit ihrem gesamten Verlauf dorthin.
  - Sie sendet „… hat sein Nutzungslimit erreicht, deshalb läuft diese Sitzung jetzt auf …. Mach dort weiter, wo du aufgehört hast.“
  - Ein kurzer Hinweis am unteren Bildschirmrand nennt das Konto, zu dem gewechselt wurde.
- Alle Konten eines Programms zählen, die eigenen und die, die du hinzugefügt hast. Claude-Code-Konten werden von Claude-Code-Konten abgelöst, Codex von Codex, Grok Build von Grok Build. Antigravity CLI hat keine anderen Konten, zu denen es wechseln könnte, deshalb gilt das dort nie (siehe [Antigravity CLI](#antigravity-cli)).
- Ein Ziel, das die App steuert, gehört der App und läuft deshalb auf dem neuen Konto weiter. Ein Ziel, das in Codex als `/goal` eingegeben wurde, wechselt mit der Sitzung und läuft weiter.
- Sitzungen, die in VS Code oder einem Terminal geöffnet sind, bleiben auf ihrem Konto.
- Zurücksetzen von Limits (Codex-Reset-Guthaben, Claude-Reset-Gutschriften) und API-Guthaben gibt es weiterhin nur für Claude Code und Codex.

Subagenten:

- Auch die Subagenten, die eine Claude-Code-Sitzung im Hintergrund ausführt, laufen weiter. Die, die beim Erreichen des Limits noch arbeiten, halten bei ihrem nächsten Schritt an, ihre Arbeit bleibt erhalten, und die App wartet auf sie (höchstens zwei Minuten), bevor sie die Sitzung verschiebt. Die Nachricht nennt sie dann, und der Agent setzt jeden dort fort, wo er aufgehört hat.
- Erreichen nur die Subagenten ein Limit (eines allein für ihr Modell), wechselt die Sitzung, sobald ihr Zug beendet ist und keiner von ihnen mehr arbeitet.
- Hydor-Subagenten (die Sitzungen, die ein Agent startet, um einen Teil seiner Arbeit zu erledigen) sind eigene Sitzungen und wechseln deshalb jeweils selbst, wenn ein Limit ihren Zug stoppt. Der Agent, der sie gestartet hat, erfährt, dass sie weiterlaufen und nicht gescheitert sind, und erhält ihre Antwort, sobald sie fertig sind.

### Was als Limit zählt

- Es zählt die verbleibende Nutzung für das Modell, auf dem die Sitzung läuft. Ein Limit allein für ein Modell, etwa ein Wochenlimit für Fable, hält nur Sitzungen mit diesem Modell auf: Eine Sitzung mit Sonnet oder Opus wechselt trotzdem zu einem Konto, das nur seinen Fable-Anteil aufgebraucht hat.
- Ein Konto, dessen Tarif das Modell der Sitzung nicht enthält, wird dafür übergangen (Claude Code sagt, das Modell „requires usage credits“, wie es bei Fable in einem Pro-Tarif der Fall ist). Die Sitzung wechselt zu einem Konto, dessen Tarif das Modell enthält, oder wartet auf das erste Zurücksetzen eines solchen Kontos, und der Hinweis lautet „…'s plan does not include …“.
- Ein Grok-Build-Konto hat sein Limit erreicht, wenn die Nutzung seines Tarifs für den Zeitraum (in der Regel eine Woche) aufgebraucht ist und weder Prepaid-Guthaben noch Pay-as-you-go übrig sind.
  - Die Sitzung wechselt dann zu einem anderen angemeldeten Grok-Konto mit verbleibender Nutzung (dem am wenigsten genutzten) und macht weiter mit „… hat sein Nutzungslimit erreicht, deshalb läuft diese Sitzung jetzt auf …“.
  - Ein kurzes Ratenlimit (eine Welle von Anfragen) verschiebt nichts: Es geht von selbst vorbei.
  - Der Limit-Hinweis über dem Nachrichtenfeld erscheint auch bei Grok-Sitzungen.

### Ein Abrechnungsproblem beim Abo

Stoppt Claude Code deine Anfrage wegen eines Abrechnungsproblems beim Abo (es kann das Abo des Kontos nicht nutzen, meist weil eine Zahlung überfällig ist), wird der Zug als fehlgeschlagen markiert, und dieses Konto wird von da an übergangen, auch nach einem Neustart: Keine Sitzung wechselt dorthin oder startet darauf.

- Es wird wieder verwendet, sobald seine Nutzung wieder die Limits seines Tarifs zeigt (nach Zahlung oder Verlängerung), sobald ein Zug darauf durchkommt oder wenn du dich erneut anmeldest oder es für eine Sitzung auswählst. Andernfalls wird es spätestens nach einem Tag erneut versucht.
- Ist **Bei erreichtem Limit das Konto wechseln** eingeschaltet, setzt Hydor deine letzte Anfrage auf einem anderen angemeldeten Claude-Abo fort, dessen Nutzung noch Spielraum für das Modell zeigt.
- Hat keines Spielraum, läuft die Sitzung bei eingeschaltetem **Nach dem Zurücksetzen von Nutzungslimits fortsetzen** von selbst auf dem ersten wieder verfügbaren Konto weiter, und ihr Hinweis nennt, wann. Der Agent, der einen Hydor-Subagenten gestartet hat, erfährt, dass er weiterläuft und nicht gescheitert ist.
- Kann Hydor nicht wechseln, bleibt der Abrechnungsfehler in der Sitzung sichtbar.

### Wenn jedes Konto sein Limit erreicht hat

Nichts wechselt (außer **Bei erreichtem Limit API-Guthaben verwenden** ist eingeschaltet, siehe unten, für Claude Code). Ist **Nach dem Zurücksetzen von Nutzungslimits fortsetzen** eingeschaltet, läuft die Sitzung weiter, sobald das erste Konto zurückgesetzt wird, und zwar auf diesem Konto. Der Limit-Hinweis auf der Startseite nennt dann dieses Konto und wann es zurückgesetzt wird („Work resets first, in 3 h 36 min“). Das gilt auch für Grok-Build-Sitzungen. Mehr dazu unter [Nutzung, Limits und Kosten](/guide/usage#continue-sessions-automatically-after-a-limit).

### Wenn mehrere Sitzungen warten

- Direkt nachdem das Limit eines Kontos zurückgesetzt wurde, liest die App dessen Nutzung erneut, bevor sie entscheidet, wohin eine wartende Sitzung geht. So wechselt die Sitzung sofort dorthin, statt zu dem Konto geschickt zu werden, dessen Limit sie gerade erreicht hat.
- Sitzungen, die von selbst wechseln, gehen nacheinander: Hat ein Konto wieder Nutzung, während mehrere Sitzungen warten, wechselt jede erst, wenn sich in der Nutzung dieses Kontos zeigt, was die vorherige gekostet hat.
- Haben die dorthin gewechselten Sitzungen etwa die Hälfte des Spielraums verbraucht, den das Konto hatte, als die erste von ihnen kam, nimmt es keine weiteren auf, solange sie arbeiten, damit sie Platz zum Weitermachen haben.
  - Die anderen warten auf das nächste wieder verfügbare Konto, und ihr Hinweis nennt den Grund („Work 3 still has usage left, kept for the 4 sessions that moved there.“).
- Eine Nachricht, die du an eine wartende Sitzung sendest, oder eine neue Sitzung, die du startest, wird dadurch nie aufgehalten.

### Wenn eine Sitzung nicht wechseln kann, und neue Nachrichten

- Kann eine Sitzung nicht verschoben werden, nennt ein kurzer Hinweis am unteren Bildschirmrand den Grund, und die Sitzung bleibt auf ihrem Konto: Ist **Nach dem Zurücksetzen von Nutzungslimits fortsetzen** eingeschaltet, läuft sie weiter, sobald dieses Konto zurückgesetzt wird.
- Eine Kopie des Sitzungsverlaufs, die ein früherer Wechsel im anderen Konto hinterlassen hat, blockiert den Wechsel nicht: Der Verlauf ersetzt diese Kopie, und alles, was in der Kopie abweicht, kommt in den **Papierkorb** auf der Seite „Dateien“.
- Eine neue Sitzung auf einem von dir gewählten Konto, das sein Limit erreicht hat oder abgemeldet ist, startet stattdessen auf einem Konto mit verbleibender Nutzung (hat keines mehr welche, auf dem, das zuerst zurückgesetzt wird, sodass ihr Hinweis nennt, wann sie dort weiterläuft).
- Eine Nachricht, die du an eine Sitzung sendest, deren Konto sein Limit erreicht hat oder abgemeldet ist, verschiebt zuerst die Sitzung, damit die Nachricht nicht abgewiesen wird; ein Fork ebenso.
  - Mit deiner Nachricht erfährt der Agent, dass er jetzt auf einem Konto mit verbleibender Nutzung läuft, und wartet deshalb nicht auf das Zurücksetzen des alten Kontos.
  - Er erfährt auch, welche seiner Subagenten weitermachen können.

### Schnelle Fragen

Die eigenen schnellen Fragen der App an Claude Code oder Codex (das Hilfsmodell auf **Automatisch**, die schnellen Modellschritte einer App, Commit-Nachrichten, Pull-Request-Beschreibungen, Befehlsvorschläge) gehen zuerst an deine angemeldeten Konten mit verbleibender Nutzung und dann an das nächste, wenn eines nicht antworten kann. Kann weder Claude Code noch Codex antworten, springt eines deiner Custom-Modelle ein (siehe [Wenn ein Konto abgemeldet ist](#when-an-account-is-signed-out)).

## Wenn ein Konto abgemeldet ist

Ein Konto von Claude Code, Codex oder Grok Build kann abgemeldet werden: Die Anmeldung ist abgelaufen oder wurde widerrufen, und das Programm meldet „Not logged in · Please run /login“ oder „401 Unauthorized“. Hydor liest das vom Programm selbst ab (aus dessen Status und dessen Nutzung) und weiß es daher, bevor eine Nachricht abgewiesen wird.

- Ein abgemeldetes Konto wird übergangen, bis es wieder angemeldet ist, hier oder in einem Terminal (die App bemerkt das innerhalb weniger Minuten, solange sie geöffnet ist).
- Eine widerrufene Anmeldung kann für das Programm noch angemeldet aussehen: Wird sie abgewiesen, wird das Konto 15 Minuten lang übergangen und danach erneut versucht.
- Die App umgeht das Problem, wo es geht, und bittet dich nur dann, dich erneut anzumelden, wenn sonst nichts die Aufgabe übernehmen könnte.
- Bei einem Claude Code oder Codex, bei dem du dich hier nie angemeldet hast, fordert sie dich zum Anmelden auf (ohne „erneut“), und Hydor startet dessen Sitzungen oder Hydor-Subagenten nicht: Stattdessen nennt es den Grund.

### Sitzungen mit Grok Build und Antigravity CLI

Wird eine dieser Sitzungen mitten in einer Runde wegen ihrer Anmeldung abgewiesen, hält die Sitzung an, und ein Banner über ihrem Nachrichtenfeld sagt „<Konto> ist abgemeldet“ mit einer Schaltfläche **Anmelden**. Sobald du angemeldet bist, geht es von selbst weiter.

- Eine Antigravity-CLI-Sitzung tut das nur, wenn du die Anmeldung selbst abgeschlossen hast, im Dialog der Aufforderung oder in den Einstellungen. Bemerkt Hydor eine Anmeldung nur, verschwindet die Aufforderung, und die Sitzung sagt „Antigravity CLI funktioniert wieder. Sende eine Nachricht, um fortzufahren.“, da Hydor an Antigravity CLI keine Nachricht sendet, die du nicht selbst gesendet hast.
- Antigravity CLI hat kein anderes Konto, zu dem gewechselt werden könnte, und seine Zeile unter **Konten** zeigt es als abgemeldet. Eine Grok-Build-Sitzung kann mit deiner nächsten Nachricht auch zu einem anderen angemeldeten Konto wechseln, wenn **Bei erreichtem Limit das Konto wechseln** aktiviert ist.
- Startest du eine Sitzung, während ihr Konto abgemeldet ist, sagt die Seite der neuen Sitzung „Antigravity CLI ist nicht angemeldet. Melde dich an, dann startet die Sitzung.“ (oder Grok Build) und öffnet dieselbe Anmeldung. Sobald du sie abschließt, startet die Sitzung. Schließt du stattdessen die Anmeldung, wartet deine Nachricht im Feld der Startseite.

### Was mit deinen Sitzungen und der Hintergrundarbeit passiert

- **Deine Sitzungen.** Ist das Konto einer Sitzung abgemeldet und ist [Bei erreichtem Limit das Konto wechseln](/settings?s=accounts&find=Switch%20accounts%20at%20a%20limit) aktiviert (am Anfang ist es das), wechselt die Sitzung mit ihrem gesamten Verlauf zu einem anderen angemeldeten Konto desselben Agenten, das noch Nutzung übrig hat.
  - Eine Nachricht von dir oder ein Fork bewirkt den Wechsel zuerst, damit die Sitzung nicht abgewiesen wird. Nach einer abgewiesenen Runde von Claude Code oder Codex wechselt die Sitzung und macht dort weiter.
  - Ein kurzer Hinweis am unteren Bildschirmrand sagt „<Sitzung>: <Konto> ist abgemeldet, daher geht es auf <anderes Konto> weiter“, und dem Agenten wird mitgeteilt: „… ist abgemeldet, daher läuft diese Sitzung jetzt auf …. Mach da weiter, wo du aufgehört hast.“
- **Wenn eine Sitzung nicht wechseln kann.** Ist **Bei erreichtem Limit das Konto wechseln** deaktiviert oder hat kein anderes Konto dieses Agenten noch Nutzung übrig, hält die Sitzung an.
  - Ein Banner über ihrem Nachrichtenfeld sagt „<Konto> ist abgemeldet“ und „Diese Sitzung geht weiter, sobald du dich erneut anmeldest.“, mit einer Schaltfläche **Anmelden**.
  - Sobald du wieder angemeldet bist, hier oder in einem Terminal, geht die Sitzung von selbst weiter, und dem Agenten wird mitgeteilt: „Wieder angemeldet. Mach da weiter, wo du aufgehört hast.“
- **Hintergrundarbeit.** Die kleinen Aufgaben des [Hilfsmodells](/settings?s=models&find=Helper%20model) auf **Automatisch** (Sitzungstitel, Memory-Notizen, Kürzen von [deinem Profil](/guide/memory#your-profile), die schnellen Modellschritte einer App, Commit-Nachrichten, Pull-Request-Beschreibungen …) übergehen ein abgemeldetes Konto.
  - Zuerst werden die angemeldeten Konten von Claude Code gefragt, erst die mit übriger Nutzung, dann die am Limit, danach auf dieselbe Weise die von Codex. Ein Programm, bei dem du nicht angemeldet bist, wird gar nicht gestartet.
  - Kann weder Claude Code noch Codex antworten (abgemeldet, am Limit oder nicht installiert), übernimmt eines deiner **Custom**-Modelle die Arbeit.
  - Es ist das Modell, das die Stufe **Schnell** von Custom unter [Einstellungen → Agenten → Modelle → Leistungsstufen](/settings?s=models&find=Tiers) nennt (danach **Standard**, und für die seltenen größeren Aufgaben **Am besten**, dann **Max**), oder sonst das günstigste Modell, das du hinzugefügt hast (ein Modell auf diesem Computer gilt als kostenlos).
  - Auch die Modelle eines verknüpften Grok-Plans zählen, da sie über Grok Build antworten, ein anderes Programm als diese beiden. Ist nur ein Grok-Plan verknüpft, läuft diese Arbeit also darauf.
  - Es werden höchstens zwei versucht. Die Kosten zählen wie die Nutzung jedes Custom-Modells.

### Die Aufforderung zur Anmeldung

Nur wenn nichts die Arbeit übernehmen konnte und ein Konto abgemeldet war, erscheint auf jeder Seite unten rechts eine Karte (auf dem Smartphone über dem Nachrichtenfeld).

- Ihr Titel lautet „Melde dich erneut bei Claude Code an“ (oder bei Codex, Grok Build oder Antigravity CLI; „Melde dich bei Claude Code an“, wenn du dich hier nie angemeldet hast).
- Darunter steht „<Konto> ist abgemeldet.“ (der Name oder die E-Mail-Adresse des Kontos oder „das eigene Konto von Claude Code“) und warum sie fragt: „Hintergrundarbeit braucht es (Kürzen deines Profils), und kein anderes Konto und kein Custom-Modell konnte sie übernehmen.“ oder, bei einer Sitzung, die sie angehalten hat, „… geht weiter, sobald du dich anmeldest.“
- **Anmelden** öffnet denselben Anmeldedialog wie [Einstellungen → Agenten → Konten](/settings?s=accounts).
- **Nicht jetzt** blendet die Karte für eine Stunde aus. Eine Sitzung, die deswegen anhält, zeigt die Karte wieder, und das Banner in dieser Sitzung bleibt. Solange eine von ihr angehaltene Sitzung auf dem Bildschirm ist, fragt stattdessen das Banner über ihrem Nachrichtenfeld, und die Karte bleibt aus dem Weg.
- Es werden höchstens zwei Karten gleichzeitig angezeigt, danach führt „+N weitere“ zu Einstellungen → Agenten → Konten.
- Eine Karte verschwindet, sobald das Konto wieder angemeldet ist, über die Karte, in den Einstellungen oder in einem Terminal (die App bemerkt das innerhalb weniger Minuten, solange sie geöffnet ist).
  - Eine Anmeldung bei Antigravity CLI, die in einem Terminal erfolgt ist, wird auf diese Weise nicht bemerkt: Nutze **Anmelden** auf der Karte.
  - Sie verschwindet auch, sobald die Hintergrundarbeit wieder auf anderem Weg erledigt wird (ein anderes Konto oder ein Custom-Modell antwortet).
- Sind sowohl Claude Code als auch Codex abgemeldet, wird nur zu Claude Code gefragt, das als Erstes antwortet.

Auch dein Profil zeigt es: Ist das Kürzen fehlgeschlagen, weil ein Konto abgemeldet ist, steht es im Grund darunter („Dein Claude-Code-Konto „Work“ ist abgemeldet, und kein anderes Konto und kein Custom-Modell konnte das übernehmen: Melde dich erneut an (Einstellungen → Agenten → Konten).“ oder „Claude Code ist abgemeldet, und kein anderes Konto und kein Custom-Modell konnte das übernehmen: …“ für das eigene Konto des Programms, solange seine E-Mail-Adresse nicht bekannt ist), und die Karte erscheint.

### Wenn Google dich bittet, das Konto zu bestätigen

Google kann das verlangen, bevor Antigravity CLI wieder funktioniert. Die Sitzungen lassen sich weiterhin öffnen, aber eine Nachricht bekommt nur „Verification Required“ zurück. Hydor liest dann einmal die Nutzung deines Plans mit Antigravity CLI aus, woher auch die Seite von Google kommt, und fragt dich in der Sitzung.

- Ein Banner über ihrem Nachrichtenfeld sagt „Google bittet dich, dieses Konto zu bestätigen, bevor Antigravity CLI wieder funktioniert.“ und „Diese Sitzung geht weiter, sobald du es getan hast.“, mit **Konto bestätigen**, das die Seite von Google öffnet, und **Erneut prüfen**.
- Auf anderen Seiten sagt eine Karte dasselbe, zusätzlich mit **Nicht jetzt**.

- Hast du das Konto bestätigt, drücke in der Aufforderung auf **Erneut prüfen**: Funktioniert Antigravity CLI wieder, verschwindet die Aufforderung, und die Sitzung geht sofort weiter, und dem Agenten wird mitgeteilt: „Konto bestätigt. Mach da weiter, wo du aufgehört hast.“
- Eine Prüfung an anderer Stelle (das Öffnen der [Nutzungsseite](/usage), ihr **Aktualisieren** oder das **Erneut prüfen** auf ihrer Karte) löscht nur die Aufforderung, und die Sitzung sagt „Antigravity CLI funktioniert wieder. Sende eine Nachricht, um fortzufahren.“
- Solange Google noch fragt, steht ein Hinweis da: „Google bittet dich weiterhin, dieses Konto zu bestätigen“.
- Auch eine erneute Anmeldung, zum Beispiel mit einem anderen Konto, löscht die Aufforderung, und die Sitzung geht weiter.

## API-Guthaben verwenden, wenn jedes Konto am Limit ist

Wenn du einen Anthropic-API-Key hast (von [console.anthropic.com](https://console.anthropic.com) → API keys), können deine Claude-Code-Sitzungen damit weitermachen, wenn jedes Claude-Code-Konto sein Nutzungslimit erreicht hat, statt anzuhalten. Das kostet Geld: Die Sitzung wird von Anthropic zu API-Preisen abgerechnet, solange sie so läuft, und ist nicht durch dein Abo gedeckt.

1. Öffne [Einstellungen → Agenten → Konten](/settings?s=accounts&find=Use%20API%20credit%20at%20a%20limit). Klicke in der Zeile eines Claude-Code-Kontos unter **Konten** (das eigene Konto des Programms oder eines, das du hinzugefügt hast) auf **⋯** und dann auf **API-Key hinzufügen…**.
2. Füge den Key unter **Anthropic-API-Key** ein und klicke auf **Key speichern**. Die App prüft ihn bei Anthropic und speichert ihn verschlüsselt auf diesem Computer. Die Zeile zeigt dann das Etikett **API-Guthaben**. **API-Key ändern…** ersetzt ihn, und **API-Key entfernen** löscht ihn.
3. Aktiviere **Bei erreichtem Limit API-Guthaben verwenden** in der Gruppe **Nutzungslimit erreicht**. Sie wird angezeigt, sobald Claude Code angemeldet ist oder du ein Claude-Code-Konto hinzugefügt hast.
   - Das (i) daneben sagt, dass Sitzungen, wenn jedes Claude-Code-Konto sein Nutzungslimit erreicht hat, über den Anthropic-API-Key eines Kontos abgerechnet weitermachen, statt anzuhalten.
   - Es sagt auch, dass die Einstellung aus ist, bis du sie einschaltest.

Was dann passiert:

- Erreicht das Konto einer Claude-Code-Sitzung sein Nutzungslimit, versucht die App zuerst, was **Bei erreichtem Limit das Konto wechseln** tut: ein anderes Konto mit übriger Nutzung. Nur wenn keines mehr etwas übrig hat und die Einstellung aktiviert ist, macht die Sitzung weiter und wird über den API-Key abgerechnet.
- Die Sitzung bleibt bei ihrem eigenen Konto, ihr Verlauf wird also nicht verschoben. Hat dieses Konto keinen Key, wird der Key eines anderen Claude-Code-Kontos verwendet.
- Die Sitzung zeigt oben neben ihrem Konto ein Etikett **API-Guthaben**. Fahre mit der Maus darüber, um den Grund zu sehen.
- Hat ein Plan wieder Nutzung, geht die Sitzung nach dem Ende ihrer nächsten Runde dorthin zurück: zu ihrem eigenen Konto oder zu einem anderen mit übriger Nutzung. Du musst nichts tun.
- Kann die App die Nutzung eines Kontos nicht auslesen, verlagert sie deine Arbeit nie auf die API-Abrechnung.
- Codex ist nicht betroffen: Es hat kein API-Guthaben.

## Gemini CLI, OpenCode und andere ACP-Agenten hinzufügen

Öffne [Einstellungen → Agenten → Weitere Agenten](/settings?s=agents&find=Agents%20that%20speak%20ACP).

![Einstellungen, Weitere Agenten: Deine Agenten (Custom und die, die du hinzugefügt hast) und die Agenten mit ACP-Unterstützung, die du hinzufügen kannst](images/agents-models-more-agents.webp)

- **Deine Agenten** (sie erscheinen neben Claude Code und Codex, wenn du eine Sitzung startest) listet zuerst Custom auf, dann die Agenten, die du hinzugefügt hast. Bei jedem steht ein Häkchen, wenn sein Programm hier installiert ist, oder ein Kreuz und „nicht installiert“.
- **Agenten mit ACP-Unterstützung** (einen installieren, einmal in seiner eigenen CLI anmelden, dann hier hinzufügen) listet die bekannten Agenten auf, die du noch nicht hinzugefügt hast: Gemini CLI, OpenCode, Qwen Code, Goose, Kimi CLI, Auggie, Grok Build, Antigravity CLI und weitere.
  - Die installierten stehen zuerst.
  - Bei einer Zeile mit „Nicht installiert“ steht, wie du den Agenten bekommst.
  - Die Liste zeigt die ersten nicht installierten Agenten; mit **Alle anzeigen** siehst du den Rest.

So fügst du einen hinzu:

1. Klicke am Ende seiner Zeile auf **Hinzufügen**. Die Schaltfläche ist hervorgehoben, wenn das Programm schon installiert ist.
2. Wenn die App weiß, wie sie ihn installiert (Gemini CLI, OpenCode, Qwen Code, Auggie, Grok Build und die Agenten, die einen ACP-Adapter brauchen), installiert sie ihn jetzt im Hintergrund. Goose, Kimi CLI und die übrigen installierst du selbst, mit dem Befehl oder der Adresse in ihrer Zeile. Antigravity CLI wird installiert, wenn du dich dort anmeldest.
3. Melde dich einmal im eigenen Programm des Agenten an: Öffne das [Terminal](/terminal), führe seinen Befehl aus (zum Beispiel `gemini`) und folge seiner Anmeldung. Wenn du das überspringst, sagt dir eine Sitzung: „Gemini CLI is not signed in. Run gemini once in a terminal and sign in there, then try again.“
   - Grok Build und Antigravity CLI sind die Ausnahmen: Sie melden sich unter [Einstellungen → Agenten → Konten](/settings?s=accounts) an.
   - Nach **Hinzufügen** bei einem von beiden hat der Hinweis am unteren Bildschirmrand eine Schaltfläche **Anmelden**, die dorthin führt.

Gemini CLI ist für einen Gemini-API-Key oder eine Gemini-Code-Assist-Standard- oder -Enterprise-Lizenz gedacht; seine Voreinstellung startet es hier mit `--acp`. Seit dem 18. Juni 2026 bedient es Google AI Pro und Ultra (oder Gemini Code Assist for individuals) nicht mehr: Nutze für diese Tarife die Antigravity CLI.

Der Agent erscheint jetzt in der Liste **Optionen → Ausführungsumgebung** auf der Startseite.

Um einen hinzugefügten Agenten zu ändern, klicke auf **Bearbeiten**. Um ihn zu entfernen, öffne sein **⋯**-Menü, wähle **Entfernen** und bestätige: Seine Sitzungen bleiben aufgelistet, aber um sie fortzusetzen, muss der Agent wieder eingerichtet sein. Custom ist fest eingebaut: In seiner Zeile steht „Built in: models from OpenRouter, Ollama and vLLM, in Settings → Models“, und sie hat statt Bearbeiten und Entfernen eine Schaltfläche **Modelle**.

### Grok Build

**Grok Build** ist der Coding-Agent von xAI (das Programm `grok`). Klicke in der Zeile **Grok Build** unter [Einstellungen → Agenten → Konten](/settings?s=accounts) auf **Anmelden**, und das war es schon (**Hinzufügen** in seiner Zeile hier funktioniert auch).

- Die App installiert es beim ersten Bedarf von npm (`@xai-official/grok`) oder nutzt eines, das schon vorhanden ist, auch eines aus dem eigenen Installer von xAI in `~/.grok/bin`.
- Danach erscheint es unter **Agentenprogramme** und wird zusammen mit den anderen aktuell gehalten.
- Hydor führt es über ACP aus, mit den eigenen Tools der App, Genehmigungskarten und den Modellen von Grok.

**Berechtigungen.** Eine Sitzung hat unter **Optionen** die Einträge **Fragen**, **Änderungen akzeptieren** und **Bypass**, genau wie bei Claude Code (siehe [Was jeder Berechtigungsmodus bedeutet](/guide/sessions#what-each-permissions-mode-means)).

Die Anmeldung läuft anders als bei den anderen ACP-Agenten: nicht im Terminal, sondern unter [Einstellungen → Agenten → Konten](/settings?s=accounts), wo seine Zeile **Grok Build** von Anfang an vorhanden ist (siehe [Claude Code, Codex und Grok Build anmelden](#sign-claude-code-codex-and-grok-build-in)). Dort kannst du auch weitere Grok-Konten hinzufügen.

### Antigravity CLI

**Antigravity CLI** ist der Coding-Agent von Google für das Terminal (das Programm `agy`) und der, der mit deinem Google-AI-Tarif funktioniert. Seit dem 18. Juni 2026 bedient Gemini CLI Google AI Pro und Ultra (oder Gemini Code Assist for individuals) nicht mehr. Gemini CLI bleibt für einen Gemini-API-Key oder eine Gemini-Code-Assist-Standard- oder -Enterprise-Lizenz.

**Installation.**

Google bittet darum, dass andere Apps das Programm nicht bündeln oder verändern und dass es mit dem eigenen Installer von Google installiert wird. Deshalb wird die App ohne es ausgeliefert, und wenn `agy` nicht auf diesem Computer ist, führt **Anmeldelink abrufen** in der Zeile **Antigravity CLI** unter [Einstellungen → Agenten → Konten](/settings?s=accounts) zuerst den Installer von Google unverändert im Hintergrund aus: „Installing Antigravity CLI first, with Google’s installer: this takes a minute or two.“

- Du musst nichts öffnen oder eintippen. Er legt `agy` in `~/.local/bin` ab (unter Windows in `%LOCALAPPDATA%\agy\bin`), und wenn du den Dialog schließt, wird die Installation trotzdem beendet.
- Wenn es nicht klappt, nennt der Dialog den Grund und zeigt den Befehl, den du selbst ausführen kannst; die **Seite von Google** im Dialog erklärt mehr. Auch seine Zeile unter [Einstellungen → Agenten → Weitere Agenten](/settings?s=agents&find=Agents%20that%20speak%20ACP) zeigt den Befehl.

Unter macOS und Linux lautet der Befehl:

```
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

Unter Windows in PowerShell:

```
irm https://antigravity.google/cli/install.ps1 | iex
```

Es aktualisiert sich selbst und gehört deshalb nicht zu den **Agentenprogrammen**, die die App aktuell hält.

**Anmeldung.**

Unter [Einstellungen → Agenten → Konten](/settings?s=accounts) gibt es von Anfang an eine Zeile **Antigravity CLI** mit einer eigenen Anmeldung (wenn du dich bereits in einem Terminal bei `agy` angemeldet hast, verknüpft **Anmelden** sie nur, und eine abgeschlossene Anmeldung fügt es zu den Agenten hinzu, mit denen du eine Sitzung starten kannst):

1. Klicke auf **Anmelden** und dann auf **Anmeldelink abrufen**. Wenn Antigravity CLI noch nicht installiert ist, dauert das zuerst ein bis zwei Minuten.
2. Klicke auf **1. Öffne diesen Link**: Das ist die Anmeldeseite von Google. Melde dich mit deinem Google-Konto an, einem privaten mit Google AI Pro, Ultra, Plus oder dem kostenlosen Tarif von Antigravity. Die Seite zeigt dann einen Code.
3. Füge den Code in **2. Paste the code from the page** ein (oder die ganze Adresse der Seite, auf der du landest) und klicke auf **Anmeldung abschließen**.

Die Zeile zeigt dann die E-Mail-Adresse und den Tarif (zum Beispiel Google AI Pro), sobald eine Sitzung geöffnet wurde.

- **Abmelden** im **⋯**-Menü der Zeile meldet Antigravity CLI auf diesem Computer ab, für jedes Programm, das es nutzt.
- In der Terminal-App erledigt `hydor accounts sign-in antigravity` dieselbe Anmeldung.
- Wenn du eine Sitzung startest, während du abgemeldet bist, bietet die Seite der neuen Sitzung die Anmeldung an und startet die Sitzung, sobald du sie abgeschlossen hast; wirst du mitten in einer Sitzung abgemeldet, wirst du dort zur Anmeldung aufgefordert.
- Google kann auch verlangen, dass du das Konto bestätigst, bevor das Programm wieder funktioniert (siehe [Wenn ein Konto abgemeldet ist](#when-an-account-is-signed-out)).

**Modelle und Aufwand.**

Auf der Startseite und in einer Sitzung listet **Modell** die eigenen Modelle von Antigravity CLI auf (Gemini-4-Modelle, Claude-Modelle und weitere, die dein Tarif bietet), und **Aufwand** (unter **Optionen** auf der Startseite) die Denkstufen des gewählten Modells, etwa low, medium, high und xhigh.

- Die Orchestrators von Google (ein Modell, das plant, gepaart mit Hydrogen, das die Arbeit erledigt) fehlen im Menü: Das übernehmen die [Leistungsstufen](#tiers-a-model-for-each-kind-of-job) mit Subagenten, die du sehen, öffnen und stoppen kannst. Eine Sitzung, die auf einem läuft, behält ihn.
- **Berechtigungen** hat **Fragen**, **Änderungen akzeptieren**, **Automatisch**, **Plan** und **Bypass**, wie bei Claude Code: Im Modus **Bypass** fragt es nie (siehe [Was jeder Berechtigungsmodus bedeutet](/guide/sessions#what-each-permissions-mode-means)).
- Seine Genehmigungskarten funktionieren wie bei anderen ACP-Agenten, und die eigenen Tools der App (Suche, Seiten, Subagenten) laufen ohne Nachfrage, wie bei Claude Code und Codex.
- Antigravity CLI zeigt seinem Modell nur einen Teil einer langen Werkzeugliste, deshalb gibt Hydor ihm die wichtigsten direkt (darunter Subagenten, Websuche, den Browser und die Computernutzung) und dazu eines, `call_tool`, das alle anderen erreicht.

**Automatisch und Subagenten.**

**Modell** steht zunächst auf **Automatisch**, wie bei Claude Code und Codex: Eine Sitzung, die du startest, denkt mit Am besten (zu Beginn Gemini 4 Neon auf high), übergibt klar abgegrenzte Teile an Hydor-Subagenten auf Standard (Gemini 4 Neon auf medium) und Schnell (Gemini 4 Hydrogen auf low) und kann selbst zu Max wechseln (Gemini 4 Carbon auf high).

Seine Subagenten laufen ebenfalls auf Antigravity CLI, mit deinem Tarif und im Berechtigungsmodus der Sitzung: Sie fragen dich vor Befehlen, wenn die Sitzung das tut, und nie im Modus **Bypass**. Ihre Antworten kommen von selbst zu ihm zurück. Wenn das Limit des Tarifs ihn gestoppt hat, warten sie in der Warteschlange über dem Nachrichtenfeld, bis du auf **Fortsetzen** drückst.

**Was die Bedingungen von Google hier bedeuten.**

Seit dem 30. November 2026 erlauben die [Bedingungen von Google](https://antigravity.google/terms) (Punkt 6), die unveränderte Antigravity CLI in der Oberfläche einer anderen App auszuführen (über ACP, wie Hydor es tut), als Subagent eines anderen Agenten und headless. Nicht erlaubt sind ihre Anmeldung in anderer Software, das Programm als reines Modell hinter einem anderen Agenten oder das Teilen oder Bündeln eines Tarifs unter mehreren Personen: Google kann dann den Zugang zu Antigravity sperren (du kannst Einspruch einlegen, und das Google-Konto ist nicht betroffen).

Sobald es eingerichtet ist, steht unter seiner Zeile: „Google allows Antigravity CLI in other apps’ sessions and as a subagent. Hydor keeps it to sessions you start and their subagents, on one sign-in: no schedules, nothing else that starts by itself.“ In Hydor bedeutet das:

- **Nur eine Anmeldung.** Google unterstützt das Wechseln zwischen Konten nicht, deshalb kannst du keine weiteren Antigravity-CLI-Konten hinzufügen: **Konto hinzufügen** bietet es nicht an, und **Bei erreichtem Limit das Konto wechseln** gilt nie für es.
- **Sitzungen, die du startest, und ihre Subagenten.**
  - Die Startseite, die Terminal-App, eine Chat-App (Telegram und ähnliche) und freihändige Sprache können eine starten, und es kann ein weiteres Modell in einem [Arena](/guide/research#compare-models-in-the-arena)-Vergleich sein, den du startest.
  - Eine Antigravity-CLI-Sitzung koordiniert eigene Subagenten; eine Sitzung auf einem anderen Programm übergibt ihm einen Teil nur, wenn du ausdrücklich danach fragst („lass die Antigravity CLI das prüfen“).
  - Ein Zeitplan, ein Lauf einer [App](/guide/apps) oder alles andere, was von selbst startet, wird abgelehnt: „Antigravity CLI runs in sessions you start and as a subagent in them, not in work that starts by itself (schedules, apps): Hydor keeps your Google AI plan to what Google’s terms name. Pick another agent for this.“
- **Keine eigenen Nachrichten der App, außer für die Arbeit seiner Subagenten.** Was der Agent einer Sitzung dort angefordert hat, wird von selbst gesendet: der Auftrag und die Nachrichten, die seine Subagenten bekommen, die Antworten, die sie zurücksenden, und der Hinweis, dass in Experimente gestartete Läufe beendet sind, damit er mit dem weitermacht, worauf er gewartet hat.
  - Die Bedingungen von Google nennen sowohl Apps über ACP als auch Subagenten als erlaubt; bevor sie umgeschrieben wurden, hatten Mitarbeiter von Google solche Antworten bei einem privaten Tarif als unzulässig bezeichnet ([ihre Antwort auf GitHub](https://github.com/google-antigravity/antigravity-cli/issues/1993), 30. November 2026).
  - Wenn du sie lieber nicht möchtest, schalte **Subagenten koordinieren** unter [Einstellungen → Modelle → Leistungsstufen](/settings?s=models&find=Lead%20with%20subagents) aus: Seine Sitzungen arbeiten dann allein, es sei denn, du bittest um Subagenten.
  - Was die App sonst senden würde (die Antwort einer App, eine Erinnerung), erscheint in der Sitzung als Hinweis, gefolgt vom Text.
  - Der Hinweis lautet: „Not sent: Hydor starts no turns of its own on your Google AI plan, so Antigravity CLI gets only the messages you send, its subagents’ replies and the end of its runs in Experiments. To pass it on, send it yourself:“
  - Was du selbst tust (eine Karte beantworten, einen Key speichern, deine Stimme), erreicht es weiterhin.
- **Weitermachen nach einem Limit.** Der einzige Zug, den es von selbst macht: Eine Sitzung, die du gestartet hast und die das Limit ihres Tarifs gestoppt hat, geht nach dem Zurücksetzen weiter, wie bei jedem Agenten, wenn **Nach dem Zurücksetzen von Nutzungslimits fortsetzen** eingeschaltet ist (ein Subagent darauf ebenso), oder zu der Zeit, die du mit **Beim Zurücksetzen fortsetzen** festlegst. Siehe [Nutzung, Limits und Kosten](/guide/usage#what-happens-when-you-hit-a-limit).
- **Nicht an andere Modelle verliehen.** Seine Modelle werden weder in Custom noch dem Hilfsmodell angeboten, weil die Bedingungen nicht erlauben, dass sein Programm als reines Modell hinter einem anderen Agenten dient.

Für Arbeit ohne Aufsicht, etwa Zeitpläne und Apps, ist ein Gemini-API-Key mit Gemini CLI der richtige Weg.

Seine Nutzung erscheint als Karte auf der [Nutzungsseite](/usage), mit E-Mail-Adresse, Tarif und einer Anzeige für jedes Limit, die beim Ansehen ausgelesen wird: siehe [Die Limits eines Tarifs ablesen](/guide/usage#read-a-plans-limits).

### Einen eigenen Agenten hinzufügen

Jedes Programm, das ACP spricht, kann hier laufen.

1. Klicke neben dem Titel von **Deine Agenten** auf **Eigenen Agenten hinzufügen**.
2. Fülle aus:
   - **Name**: wie er in den Listen erscheint, zum Beispiel „Gemini CLI“.
   - **Befehl**: das Programm, das gestartet werden soll, zum Beispiel `gemini`, oder ein vollständiger Pfad.
   - **Argumente**: was es im ACP-Modus startet, zum Beispiel `--acp`.
   - **Umgebung (optional, NAME=value pro Zeile)**: Einstellungen, die das Programm braucht, etwa eine Variable für einen API-Key.
3. Klicke auf **Speichern**.

Der Befehl muss den Agenten im ACP-Modus starten, wobei er über Standardein- und -ausgabe kommuniziert.

### Agenten, die du in ihrem eigenen Programm einrichtest

Manche Agenten in der Liste sind Programme, die du selbst einrichtest, und einiges unterscheidet sich von denen, die die App für dich installiert:

- Ihre Zeile unter **Weitere Agenten** zeigt den Befehl oder die Adresse, mit der du sie installierst. Die App führt kein Skript aus dem Web für dich aus (nur den Installer von Google, wenn du dich bei Antigravity CLI anmeldest): Installiere ihn selbst, im [Terminal](/terminal) oder so, wie es die Zeile sagt.
- Melde dich einmal im eigenen Programm des Agenten an, ebenfalls im Terminal (führe zum Beispiel seinen Befehl aus und folge seiner Anmeldung, oder wähle dort sein Modell). Die App startet ihn von da an. Er behält seine eigenen Sitzungen und sein Memory in seinem eigenen Ordner, und seine Genehmigungskarten sind die, die er selbst anbietet.
- Einer von ihnen verbindet sich mit einem eigenen Gateway: Richte es zuerst mit dem eigenen Einrichtungsbefehl des Agenten ein und lass das Gateway laufen.
- Wenn ein Agent nicht selbst ACP spricht, braucht er einen ACP-Adapter. Die App installiert den Adapter zusammen mit dem Agenten, beide mit npm in ihrem eigenen Ordner, ohne ihre Installationsskripte auszuführen. Ein Agent, den du selbst installiert hast, wird verwendet, wenn er im PATH liegt.
- Ein Agent, der keine MCP-Server annimmt, arbeitet nur mit seinen eigenen Tools: Die Tools der App (Seiten, Suche …) erreichen ihn nicht, und die Sitzung sagt das beim Start. Mit der ersten Nachricht bekommt er trotzdem die Richtlinien der App, Memory-Notizen und Skills.

### Was ACP-Agenten hier können und was nicht

Die App öffnet eine Sitzung im gewählten Ordner, zeigt die Nachrichten und Schritte des Agenten und fragt dich, wann immer der Agent um Erlaubnis bittet. Einiges funktioniert anders als bei Claude Code und Codex:

- Nachrichten, die du während der Arbeit sendest, und **Jetzt senden** bei einer Nachricht in der Warteschlange werden Teil des laufenden Zugs. Custom, Antigravity CLI, Grok Build und Hermes steuern den Zug direkt um, ohne ihn abzubrechen, und Agenten, die nur einen Prompt auf einmal erlauben, stoppen den aktuellen Schritt und machen sofort mit deiner Nachricht weiter.
- Ein Agent, der frühere Sitzungen nicht wieder öffnen kann, beginnt neu, wenn du eine alte fortsetzt, ohne die Unterhaltung davor. Die Sitzung sagt das. Dasselbe passiert, wenn ein Agent eine Sitzung früher öffnen konnte, es aber nicht mehr kann: Er macht mit einem Hinweis neu weiter, statt zu scheitern.
- Bilder, die du anhängst, erreichen ihn nur, wenn er Bilder akzeptiert.
- Forks und Übergaben sind nicht verfügbar (Custom hat Forks). Ziele gibt es: Die eigene Schleife der App steuert sie für jeden Agenten.
- Antigravity CLI läuft nur in Sitzungen, die du startest, und als Subagent, mit einer Anmeldung (siehe [Antigravity CLI](#antigravity-cli)).
- Die Tools der App (Seiten, Suche, Memory …) erreichen einen Agenten als MCP-Server: per Adresse, wenn der Agent das akzeptiert, sonst über ein kleines Programm, das die App für ihn startet.
  - Ein Agent, der sie so nennt, wie die App sie kennt (Grok Build und Antigravity CLI tun das), nutzt sie ohne Nachfrage.
  - Ein Agent, der keines davon annimmt, arbeitet nur mit seinen eigenen Tools, bekommt aber trotzdem die Richtlinien, Memory-Notizen und Skills.

## Prüfen, ob deine Agenten so arbeiten, wie Hydor es erwartet

Agentenprogramme werden oft aktualisiert, und ein Update kann etwas wegnehmen, worauf sich Hydor verlässt (vor dem Schreiben einer Datei fragen, ein Bild lesen, eine Sitzung wieder aufnehmen), oder etwas hinzufügen, das Hydor noch nicht nutzt. [Einstellungen → Agents → Agents prüfen](/settings?s=agentchecks) probiert jedes hier installierte Agentenprogramm mit denselben kurzen Prüfungen aus und markiert jede Stelle, an der eines von dem abweicht, was Hydor von ihm erwartet.

![Einstellungen, Agents prüfen: was ein Lauf vor dem Start kostet, die zu prüfenden Programme, die Schaltfläche „Prüfungen ausführen“ und die wöchentliche Prüfung](images/agents-models-checks.webp)

Jedes Programm durchläuft diese Prüfungen in einer eigenen Scratch-Kopie von Hydor, in der keine deiner Sitzungen, Projekte oder Memory liegen, mit seinem günstigsten Modell und dem niedrigsten Aufwand. Custom läuft mit dem Modell, das du für seine Leistungsstufe „Schnell“ gewählt hast, wenn dieses Modell aus deinem Claude- oder Codex-Abo kommt. Seine Modelle, die einen Key brauchen, werden nicht ausprobiert, weil die Prüfungen deine Keys nie kopieren; die Zeile sagt das.

Die Prüfungen:

- **Startet und antwortet**: Es startet eine Sitzung und antwortet auf eine kurze Nachricht.
- **Tool von Hydor**: Es benutzt eines von Hydors eigenen Tools und meldet, was es zurückgegeben hat.
- **Fragt um Genehmigung**: Es fragt, bevor es eine Datei schreibt, und schreibt sie, sobald du es erlaubst.
  - Die Sitzung wird zuerst in den Modus versetzt, der nachfragt, und die Prüfung wartet, bis die Sitzung das bestätigt; lässt sich dieser Modus nicht einstellen, wird die Prüfung nicht ausprobiert und nicht als Fehlschlag gezählt.
  - Die Nachricht sagt ihm, dass es um Genehmigung fragen soll, wenn es sie braucht; auch ein Programm, dessen Modell weder fragt noch schreibt (es hat aufgegeben), wird nicht ausprobiert, und das ist keine Abweichung von dem, was Hydor erwartet.
- **Respektiert eine Ablehnung**: Es lässt die Datei ungeschrieben, wenn du Nein sagst, und macht weiter. Es läuft im selben Modus.
- **Liest ein Bild**: Es betrachtet ein kleines Bild und nennt seine Farbe.
- **Stoppt mitten in der Runde**: Es beendet eine lange Antwort, wenn du es verlangst, und nimmt die nächste Nachricht an.
- **Macht nach einem Neustart weiter**: Nach einem Neustart von Hydor und dem Programm weiß es noch, was ihm gesagt wurde. Die Prüfung wartet zuerst, bis die Sitzung ihre frühere Unterhaltung wieder zeigt, und liest nur die Antwort auf ihre eigene Nachricht.
- **Forks**: Eine Kopie der Unterhaltung weiß, was vorher kam. Nennt die Kopie das Codewort zunächst nicht, wird sie noch einmal gefragt.
- **Meldet die Nutzung**: Es sagt, was seine Runden verbraucht haben.
- **Wechselt das Modell** und **Wechselt den Aufwand**: Es wechselt mitten in einer Sitzung zu einem anderen Modell oder einem anderen Aufwand und antwortet trotzdem.

Jede Prüfung wird danach beurteilt, was geschehen ist, nie danach, was das Programm über sich selbst sagt: Die Datei ist da oder nicht, die Antwort nennt die Farbe, das Tool erscheint in der Unterhaltung.

### Sehen, was ein Lauf kostet, und ihn ausführen

1. Öffne [Einstellungen → Agents → Agents prüfen](/settings?s=agentchecks). **Was dieser Lauf kostet, vor dem Start** zeigt, wie viele Modellaufrufe der Lauf macht, wie viele Tokens er liest und schreibt, was das etwa zu API-Preisen ergibt und wie lange er höchstens dauern darf (ein Lauf dauert ein paar Minuten).
   - Die gelesenen Tokens schließen die zwischengespeicherten ein: Jeder Aufruf liest die eigenen Anweisungen des Programms und Hydors Tools erneut, deshalb ist die Zahl groß.
   - Wurde ein Programm schon einmal geprüft, sind die Zahlen das, was sein letzter Lauf wirklich verbraucht hat.
   - Claude Code, Codex, Grok Build und Antigravity CLI laufen über ihre Abos, daher sind die Dollarbeträge für sie das, was dieselben Tokens zu API-Preisen kosten würden.
2. Entferne bei einem Programm das Häkchen, um es vom Lauf auszunehmen; die Zahlen passen sich an.
3. Klicke auf **Prüfungen ausführen**. Die Seite zeigt, bei welchem Programm und welcher Prüfung der Lauf gerade ist. **Stoppen** beendet den Lauf und jedes Programm, das er gestartet hat.

Nichts von dem Lauf bleibt in deinen Sitzungen oder in den eigenen Verläufen der Programme:

- Hydor lässt die Sitzungen einer Prüfung während des Laufs aus deiner Liste weg und entfernt sie, wenn er endet oder gestoppt wird (außer du behältst den Scratch-Ordner mit `--keep`).
- Es wartet zuerst, bis wirklich jedes Programm des Laufs beendet ist, da ein Programm unterwegs seinen Verlauf noch einmal schreiben kann, und der Lauf meldet, wie viele Dateien und Ordner er entfernt hat.
- Was ein abgebrochener Lauf hinterlassen hat, wird beim Start des nächsten Laufs und kurz nach dem Start der App entfernt.

### Das Ergebnis lesen

**Ergebnis** ist eine Tabelle mit einer Zeile für jedes Programm und einer Spalte für jede Prüfung:

- ✓ es funktioniert;
- ✗ es funktioniert nicht;
- – das Programm kann es nicht (oder Hydor bietet es für dieses Programm nicht an);
- · nicht ausprobiert (eine frühere Prüfung, die es braucht, wurde nicht bestanden).

Eine Zelle mit einem Ring weicht von dem ab, was Hydors Code über dieses Programm sagt. Klicke auf eine Zelle, um zu sehen, was geschehen ist und was Hydor sagt. Die Abweichungen stehen unter der Tabelle, jede von einer von drei Arten:

- **Funktioniert nicht**: Hydor erwartet es, und es hat nicht funktioniert.
- **Nicht vorhanden**: Hydor erwartet es, und das Programm sagt, dass es das nicht kann.
- **Funktioniert über das hinaus, was Hydor anbietet**: Es funktioniert, obwohl Hydor es für dieses Programm nicht anbietet (zum Beispiel ein Fork von Gemini CLI).

Ein Programm, das nicht installiert, nicht angemeldet oder nicht eingerichtet ist, sagt das in seiner Zeile. Nach der Tabelle zeigt die Seite, was der Lauf verbraucht hat. **Frühere Läufe** behält die letzten zwölf, jeder als Tabelle zu öffnen.

### Jede Woche prüfen

Schalte **Jede Woche prüfen** ein, damit die Prüfungen am gewählten **Tag und Uhrzeit** von selbst laufen.

- Ist **Nur nach einem Update eines Programms** eingeschaltet, wird eine Woche übersprungen, in der weder Hydor noch ein Programm eine neue Version hat.
- Findet ein wöchentlicher Lauf eine Abweichung, die der Lauf davor nicht hatte, oder eine, die verschwunden ist, oder ein Programm, das sich aktualisiert hat, legt er eine Notiz in deinen [Posteingang](/inbox), die sie auflistet, und mit **Schließen** legst du die Notiz weg.
- Mit **Weglassen** werden Programme übersprungen, die du nicht prüfen lassen möchtest.
- Der wöchentliche Lauf nutzt deine Abos, deshalb ist er aus, bis du ihn einschaltest.

## Woher die Modelle von Custom kommen

Custom führt die Modelle deiner Claude-, ChatGPT- und Grok-Abos aus, Modelle auf diesem Computer und Modelle in der Cloud, mit denselben Tools, Skills und MCP-Servern wie die anderen Agents. Wähle Custom auf der Startseite und dann das Modell. Sie kommen aus drei Quellen:

- **Deine Abos**: die Modelle deiner Claude-, ChatGPT- und Grok-Abos, über die Anmeldungen von Claude Code, Codex und Grok Build auf diesem Computer.
  - Du musst nichts einrichten außer der Anmeldung. Das Menü **Modell** von Custom bietet dann:
    - Claude Opus, Fable, Sonnet und Haiku (jeweils immer das neueste), wenn Claude Code angemeldet ist;
    - die Modelle, die dein ChatGPT-Abo auflistet (zum Beispiel GPT-6 Luna), wenn Codex mit ChatGPT angemeldet ist;
    - die Modelle, die Grok dafür auflistet, wenn Grok Build bei einem Grok-Abo angemeldet ist.
  - Ein Programm ohne angemeldetes Konto verliert seine Modelle im Menü, bis du eines anmeldest. Ist Codex statt mit ChatGPT mit einem API-Key angemeldet, stellt es keine bereit, ebenso wenig Grok Build mit einem xAI-API-Key.
  - Sie verbrauchen die Nutzung deines Abos, keinen API-Key und kein Geld pro Token, daher zeigt eine Custom-Sitzung auf einem von ihnen für diese Schritte 0 $ (Grok Build macht außerdem mit jedem Schritt einen kleinen Aufruf für einen Titel, über dein Abo).
  - Die Modelle von Grok nehmen keine Bilder an: Sie werden ihnen beschrieben. Google erlaubt das bei Google-AI-Abos nicht: Nutze Antigravity CLI in einer Sitzung.
  - Das Menü **Aufwand** bietet jedem die Aufwandsstufen, die sein Programm dafür auflistet; solange **Standard** gewählt ist, gilt der eigene Wert des Programms.
  - Zuerst werden die angemeldeten Konten des Programms mit verbleibender Nutzung gefragt, wie bei anderer einmaliger Arbeit: Ein Konto am Nutzungslimit oder abgemeldet gibt den Schritt an dein nächstes Konto weiter (bei eingeschaltetem **Bei erreichtem Limit das Konto wechseln**). Die Modelle von Claude Code und Codex sind die aller ihrer angemeldeten Konten zusammen.
  - Eine [vertrauliche Sitzung](/guide/sessions#keep-a-session-confidential) nutzt sie nie, weil sie auf den Servern von Anthropic, OpenAI oder xAI laufen.
  - Wie sie antworten, steht unter [Custom](/guide/custom#what-custom-is-and-when-to-use-it).
- **Auf diesem Computer**: hier installierte Modelle (Ollama, vLLM) und Endpunkte in deinem Netzwerk.
- **In der Cloud**: OpenRouter, Endpunkte anderswo und die Cloud-Modelle von Ollama.

Du kannst sie überall wählen, wo sich Modelle von Custom wählen lassen: auf der Startseite, im Modellmenü einer Sitzung, bei den Leistungsstufen von Custom, beim Hilfsmodell und beim Modell eines Agents oder einer App.

[Einstellungen → Agents → Modelle](/settings?s=models) enthält alles, was die Modelle von Custom brauchen. Die Seite hat sieben Teile, von oben nach unten:

- **Hilfsmodell**: das Modell für die kleinen Aufgaben der App.
- **Leistungsstufen**: ein Modell für jede Art von Aufgabe (siehe [Leistungsstufen: ein Modell für jede Art von Aufgabe](#tiers-a-model-for-each-kind-of-job)).
- **Deine Abos**: je eine Zeile für Claude Code, Codex und Grok Build, mit den Modellen, die es Custom leiht. Eine Zeile kann sagen:
  - „Abgemeldet: Melde dich erneut an, um diese Modelle zu nutzen“, mit einem Link zu **Konten**;
  - „Nicht auf diesem Computer installiert“;
  - bei einem noch nicht verknüpften Grok Build „Noch nicht verknüpft: Melde dich an, um seine Modelle zu nutzen“, mit einer Schaltfläche **Konten**.
- **Auf diesem Computer**: was dieser Computer hat, und die hier installierten Modelle.
- **Modell von Hugging Face hinzufügen**: offene Modelle suchen, prüfen und installieren.
- **OpenRouter**: Hunderte Modelle über einen Key, in drei Gruppen: dein Key, die Modelle, die du hinzugefügt hast, und eine Suche, um weitere hinzuzufügen.
- **Modelllaufzeitumgebungen und Endpunkte**: Ollama, vLLM, andere OpenAI-kompatible Server und ein Hugging-Face-Token.

Im Menü **Modell** von Custom sind die Modelle unter **Deine Abos**, **Auf diesem Computer** und **In der Cloud** gruppiert, und jede Zeile sagt, worüber es läuft: „Claude Code“, „Codex“, „Grok Build“, „OpenRouter“, „Ollama“, „vLLM“ oder der Name eines Endpunkts. Bewege den Mauszeiger über ein Modell, um zu sehen, wo es läuft und wie viel es auf einmal liest, zum Beispiel „OpenRouter · 128K context“ oder „vLLM, on this machine · 32K context · starts when used“. Die Listen aktualisieren sich jede Minute von selbst.

## Das Hilfsmodell wählen

Das Hilfsmodell erledigt kleine Aufgaben neben deinen Sitzungen, außerhalb jeder Unterhaltung:

- jede neue Sitzung aus deiner Anfrage benennen (ihr Titel in der Seitenleiste);
- Schritte im Auto-Modus von Custom prüfen und die Prüfungen eines Ziels beurteilen, die ein Prüfer als erfüllt finden muss (ein Prüfer ist ein Modell, das nichts von der Arbeit gemacht hat, und in einer vertraulichen Sitzung ist es ein Modell auf diesem Computer);
- den Memory etwa einmal am Tag aufräumen, aus den Unterhaltungen seither lernen und Notizen für den Index betiteln, mit dem Agents starten;
- eine Frage zu einer Webseite beantworten, die der Browser geöffnet hat;
- die Filter (Websites, Daten, Seitenarten, Sprachen) lesen, die die Wörter einer Websuche angeben, bevor Naget Search sucht (siehe [Wie Agents im Web suchen](/guide/web#how-agents-search-the-web));
- Bilder für ein Custom-Modell beschreiben, das sie nicht sehen kann;
- eine Commit-Nachricht, die Beschreibung eines Pull-Requests samt Leseanleitung, einen Terminal-Befehl aus deinen Worten und den Code von Zeichnungen und Plots schreiben;
- eine lange Antwort eines Hydor-Subagents zusammenfassen;
- aus einer Sitzung eine App oder eine Geplante Aufgabe entwerfen;
- den freihändigen Sprachmodus.

Öffne [Einstellungen → Agents → Modelle](/settings?s=models&find=Helper%20model) und klicke im Bereich **Hilfsmodell** auf das Menü **Modell** (sein (i) listet die kleinen Aufgaben auf).

![Einstellungen, Modelle, Hilfsmodell: das Menü Modell, auf Automatisch gestellt](images/agents-models-helper.webp)

- **Automatisch** (der Standard): Claude Haiku über Claude Code oder Codex, wenn Claude Code nicht antworten kann. Das Diagramm unten zeigt die Reihenfolge.
- Jedes der Modelle von Custom, gruppiert wie im Menü **Modell** von Custom (**Deine Abos**, **Auf diesem Computer** und **In der Cloud**), mit dem, worüber es läuft (Claude Code, Codex, OpenRouter, Ollama, vLLM oder der Name eines Endpunkts), und „sees images“ bei denen, die Bilder sehen können.
  - Auch ein Modell deines Claude-, ChatGPT- oder Grok-Abos kann das Hilfsmodell sein: Es antwortet über Claude Code, Codex oder Grok Build mit der Nutzung deines Abos.

Bei **Automatisch** läuft eine Aufgabe so ab:

```mermaid
flowchart TD
  A[Eine kleine Aufgabe für das Hilfsmodell] --> B[Claude-Code-Konten: angemeldet, zuerst mit verbleibender Nutzung]
  B -- kann nicht antworten --> C[Codex-Konten, genauso]
  C -- kann nicht antworten --> D[Eines deiner Custom-Modelle]
  D --> E[Die Leistungsstufe Schnell von Custom, dann Standard, sonst das günstigste, das du hinzugefügt hast]
  D -- keines konnte --> F[Eine Karte bittet dich, dich erneut anzumelden, oder ein Fehler sagt für jedes den Grund]
```

So funktioniert es:

- Es werden nur die Programme gefragt, bei denen du angemeldet bist: Eines, bei dem du nicht angemeldet bist, wird nie gestartet.
- Zuerst werden die angemeldeten Konten mit verbleibender Nutzung gefragt; ein Konto am Nutzungslimit gibt die Frage an das nächste weiter (bei eingeschaltetem **Bei erreichtem Limit das Konto wechseln**), und ein abgemeldetes Konto wird übergangen.
- Kann keines der beiden Programme antworten oder bist du bei keinem angemeldet, übernimmt eines deiner Custom-Modelle die Aufgabe (das, das die Leistungsstufe **Schnell** von Custom nennt, dann **Standard**, sonst das günstigste, das du hinzugefügt hast).
  - Die Modelle deiner Claude- und ChatGPT-Abos werden hier übersprungen, da sie über dieselben beiden Programme laufen.
  - Die Modelle eines verknüpften Grok-Abos zählen, da Grok Build ein anderes Programm ist.
- Eine lange Frage geht zuerst an ein Modell, das sie ganz lesen kann.
- Erst wenn nichts die Aufgabe erledigen konnte, bittet dich eine Karte, dich bei einem Programm, das du hier genutzt hast, erneut anzumelden (siehe [Wenn ein Konto abgemeldet ist](#when-an-account-is-signed-out)). Hast du nie eines von beiden eingerichtet und kein Modell hinzugefügt, sagt der Fehler, dass du in [Einstellungen → Modelle](/settings?s=models) eines hinzufügen oder Claude Code oder Codex einrichten sollst.
- Antwortet nichts, nennt der Fehler für jedes den Grund: „You've hit your weekly limit“, ein Modell, das dein Codex-Abo nicht anbietet …

Über Claude Code oder Codex kann Automatisch keine Bilder ansehen; bist du bei keinem von beiden angemeldet, fragt es eines deiner Custom-Modelle, das Bilder sieht. Wenn du Custom mit einem Modell nutzt, das keine Bilder sieht, wähle ein Hilfsmodell, das Bilder sieht, sonst kann Custom deine Bilder nicht beschreiben lassen.

## Sieh dir an, was dieser Computer ausführen kann

Der Bereich **Auf diesem Computer** in [Einstellungen → Agents → Modelle](/settings?s=models&find=On%20this%20machine) beginnt mit einer Zusammenfassung dieses Computers:

- **Grafik**: die Grafikkarten (GPUs) und ihr Speicher; bei einem Mac mit Apple Silicon sein Chip („Apple M3 Max“, dessen Grafik sich den Speicher mit dem Computer teilt); oder „Keine GPU“ (Modelle laufen dann auf dem Prozessor).
- **Arbeitsspeicher und Speicherplatz**: der Arbeitsspeicher des Computers, gesamt und frei, sowie der freie Speicherplatz auf der Festplatte und wie viel die installierten Modelle belegen.
- **Läuft mit**: ob **Ollama** und **vLLM** installiert sind, mit ihren Versionen, oder ein Link zur Installation.
- Bei einer Grafikkarte: wie groß ein Modell sein darf, damit es passt: „Passt etwa 30B Parameter bei 4 Bit auf einer GPU“ (bei einem Mac: „Passt etwa 40B Parameter bei 4 Bit“). Parameter sind ein Maß für die Größe eines Modells; 4 Bit ist eine gängige komprimierte Form, die etwa ein Viertel des Speichers braucht.

Darunter:

- **Laufende Downloads**, jeweils mit Fortschrittsbalken, dem erledigten Anteil und der Angabe, ob sie für Ollama oder vLLM sind. Mit **Abbrechen** stoppst du einen. Bei einem fehlgeschlagenen oder abgebrochenen steht der Grund, dazu **Schließen**.
- **Installierte Modelle** (die ersten paar, dann **Alle anzeigen**), jeweils mit ihrer Laufzeitumgebung (Ollama oder vLLM), Größe, Details (etwa Größe und Komprimierung bei Ollama-Modellen), „Verarbeitet Bilder“, wo das möglich ist, und der Angabe, ob es läuft.
  - Ein vLLM-Modell hat **Starten** und **Stoppen**. Es startet von selbst, wenn eine Sitzung es zum ersten Mal verwendet (der erste Start dauert ein bis zwei Minuten):
    - auf der Grafikkarte mit dem meisten freien Speicher (mit 8 Bit, wenn es dort sonst nicht passen würde);
    - oder auf 2, 4 oder 8 Karten verteilt, wenn keine einzelne Karte genug Platz hat („läuft auf GPUs 1, 2“);
    - auf einem Mac auf seinem Apple Silicon.
  - Es läuft weiter, auch wenn die App neu startet, bis du auf **Stoppen** klickst. Wenn es nicht starten kann, steht der Grund darunter.
  - **Entfernen** im **⋯**-Menü des Modells löscht nach deiner Bestätigung die Dateien des Modells von diesem Computer. Du kannst es später wieder installieren.

Wenn es noch keine gibt: „Noch keine Modelle hier: Füge unten eines von Hugging Face hinzu.“

## Ein Modell von Hugging Face hinzufügen

Hugging Face ist die wichtigste Website für offene Modelle. Die Gruppe [Ein Modell von Hugging Face hinzufügen](/settings?s=models&find=Add%20a%20model%20from%20Hugging%20Face) (für diesen Computer vorgeschlagen oder mit Suche im gesamten Angebot) schlägt einige vor, durchsucht Hugging Face und sagt dir, bevor etwas heruntergeladen wird, wie jedes Modell auf diesem Computer laufen würde.

![Einstellungen, Modelle, Ein Modell von Hugging Face hinzufügen: die für diesen Computer vorgeschlagenen Modelle, jeweils mit der Angabe, wie es laufen würde, und einer Schaltfläche „Installieren“, sowie das Suchfeld](images/agents-models-huggingface.webp)

### Für diesen Computer vorgeschlagen

Bevor du suchst, listet die Gruppe die Modelle auf, die die App empfiehlt und die auf diesem Computer laufen, abhängig von seiner Ausstattung:

- **LFM3-VL 2B** (Liquid AI): klein und schnell, und es liest Bilder. Läuft auf fast jedem Computer.
- **Gemma 4 12B** (Google): ein leistungsfähiger Allrounder, der Bilder liest, für einen Computer mit guter Grafikkarte.
- **Flint** (Recursive): gemacht für Coding-Agents, für einen Mac mit Apple Silicon und 32 GB oder mehr.
- **GLM-5.3 Flash** (Z.ai): eines der stärksten offenen Modelle, für einen Server mit mehreren großen Grafikkarten.

Jedes zeigt, ob es hier gut oder langsam läuft, wie es laufen würde („vLLM mit 8 Bit, auf GPU 0“, „vLLM, auf 2 GPUs verteilt“, „vLLM, auf Apple Silicon“), seine Downloadgröße und **Installieren**. **Hier am besten geeignet** markiert das stärkste Modell, das gut läuft.

- Sie laufen standardmäßig mit vLLM; ein Computer weder mit NVIDIA-Grafikkarte noch mit Apple Silicon bekommt stattdessen die Ollama-Version des kleinen Modells.
- Eine Warnung folgt, wenn das, womit sie laufen, noch nicht eingerichtet ist („vLLM ist nicht eingerichtet“, „Ollama läuft nicht“): siehe [Ollama, vLLM oder einen anderen Endpunkt verbinden](#connect-ollama-vllm-or-another-endpoint).
- Die Zeile **2 weitere für größere Computer** (oder wie viele es eben sind) zeigt die übrigen, mit dem, was jedes braucht.
- Die Willkommenstour schlägt dieselben vor.

### Suchen und filtern

1. Tippe in **Hugging Face durchsuchen oder org/name einfügen** einen Namen wie `qwen3`, den vollständigen Namen eines Modells (`org/name`) oder seine huggingface.co-Adresse. Bevor du tippst, schlägt das Feld ein paar Namen vor oder **Am häufigsten heruntergeladene ansehen**.
2. Grenze die Liste mit den Filtern ein (du kannst sie kombinieren):
   - **Läuft hier gut**: nur Modelle, die auf diesem Computer gut laufen würden.
   - **GGUF · Ollama**: Modelle im GGUF-Format, die Ollama ausführt.
   - **vLLM**: Modelle im Safetensors-Format, die vLLM auf einer Grafikkarte ausführt.
   - **Verarbeitet Bilder**: Modelle, die auch Bilder lesen.
3. Ändere die Reihenfolge mit dem Menü rechts: **Am häufigsten heruntergeladen**, **Im Trend**, **Am häufigsten positiv bewertet** oder **Neueste**.

Du erhältst bis zu 40 Modelle, zunächst die ersten acht und **Alle anzeigen** für den Rest. Ein Modell, das du mit vollständigem Namen angegeben hast, steht zuerst, auch wenn die Suche es nicht auflistet, und mit der Eingabetaste wird es sofort überprüft.

Jede Zeile zeigt Hersteller und Name, die Form (**GGUF** oder **vLLM**), **Bilder**, wenn es Bilder verarbeitet, **Zugriffsbeschränkt**, wenn sein Hersteller verlangt, dass du zuerst Bedingungen akzeptierst, die Größe in Parametern, die Downloads der letzten 30 Tage, die Likes und wann es zuletzt geändert wurde.

### Die erste Einschätzung

Unter jedem Modell gibt ein farbiges Label eine erste Schätzung allein anhand der Größe:

- **Läuft gut mit vLLM** oder **Läuft gut mit Ollama**, mit grober Geschwindigkeit („etwa 40 Tokens/s“; ein Token ist ein Wortstück): Es passt in den Speicher deiner Grafikkarte.
- **Auf dem Prozessor, langsam** oder **Auf dem Prozessor sehr langsam**: Es passt nur in den Arbeitsspeicher des Computers und läuft daher auf dem Prozessor. Das kann nur Ollama.
- **Zu groß für diesen Computer**: Es passt nicht, oder der Download passt nicht auf die Festplatte.
- **Mit 4 Bit bei Ollama: läuft gut …**: Das Modell in der gespeicherten Form ist zu groß, aber seine komprimierte 4-Bit-Version würde mit Ollama gut laufen.

Fahre mit der Maus über das Label, um die Zahlen dahinter zu sehen.

### Vor dem Download überprüfen

Klicke bei einem Modell auf **Überprüfen**, um genau zu sehen, wie es hier laufen würde. Das Fenster zeigt seine Größe, wie viel es auf einmal liest (sein Kontext), ob es Bilder verarbeitet, und dann:

- Bei einem GGUF-Modell: „Läuft mit Ollama“ und jede verfügbare Größe (kleinere Dateien tauschen etwas Qualität gegen Geschwindigkeit und Speicher), die kleinste zuerst.
  - Jede Zeile zeigt ihre Einschätzung, den benötigten Speicher, etwa wie schnell es laufen würde, und die Downloadgröße, mit einer Schaltfläche **Installieren**.
  - „Installieren“ ist ausgegraut, solange Ollama hier nicht läuft oder wenn eine Größe zu groß ist.
- Bei einem vLLM-Modell: „Läuft mit vLLM, das es auf einer GPU startet, wenn eine Sitzung es verwendet“, dieselben Angaben, Hinweise dazu, welche Grafikkarte es verwenden würde, und eine Schaltfläche **Herunterladen**.
  - Wenn vLLM nicht installiert ist oder dein vLLM diese Art von Modell noch nicht ausführen kann, steht das dort.
  - Wenn es eine GGUF-Version gibt, bietet es stattdessen **überprüfen** für diese an.
- Bei allem anderen: „Keine Gewichte, die diese App ausführen kann (Safetensors für vLLM, GGUF für Ollama).“

Die Angaben gehen von einer Unterhaltung mit bis zu etwa 32.000 Tokens aus, der Länge, die ein Modell auf diesem Computer bekommt. **Schließen** klappt das Fenster zu.

### Installieren und was dann passiert

Klicke auf **Installieren** (Ollama) oder **Herunterladen** (vLLM). Der Download erscheint mit seinem Fortschritt unter **Auf diesem Computer**. Wenn er fertig ist, erscheint das Modell im **Modell**-Menü von Custom.

- Ein abgebrochener vLLM-Download wird dort fortgesetzt, wo er aufgehört hat, wenn du es erneut versuchst.
- Ein vLLM-Modell, das für keine einzelne Grafikkarte groß genug ist, wird beim Start mit 8 Bit (FP8) gespeichert, was den Speicher für seine Gewichte bei geringem Verlust halbiert (Karten ab NVIDIAs RTX-30-Serie und A100).
- Wenn es dann immer noch nicht passt, wird es auf mehrere Karten verteilt, sofern sie zusammen genug Platz haben.

### Zugriffsbeschränkte und private Modelle

Manche Hersteller verlangen, dass du zuerst ihre Bedingungen akzeptierst; ihre Modelle zeigen **Zugriffsbeschränkt**. Akzeptiere die Bedingungen auf der Seite des Modells auf huggingface.co und füge dann ein Hugging-Face-Token hinzu (siehe [Hugging-Face-Token](#hugging-face-token)). Auch private Modelle brauchen das Token.

## Modelle über OpenRouter verwenden

OpenRouter (openrouter.ai) gibt dir mit einem Key Zugang zu Hunderten Modellen vieler Hersteller, bezahlt pro Nutzung.

![Einstellungen, Modelle, OpenRouter: dein Key, die von dir hinzugefügten Modelle und die vorgeschlagenen Modelle zum Hinzufügen](images/agents-models-openrouter.webp)

### Deinen Key hinzufügen

1. Hole dir einen Key auf openrouter.ai (der Abschnitt verlinkt dorthin).
2. Klicke in [Einstellungen → Agents → Modelle](/settings?s=models&find=OpenRouter) in der Zeile **Dein OpenRouter-Key** auf **Key hinzufügen**, füge ihn im Dialog in **Dein OpenRouter-Key: sk-or-…** ein und klicke auf **Speichern**.

Die Zeile zeigt dann **Verbunden mit OpenRouter** mit Anfang und Ende deines Keys. **Key entfernen** im **⋯**-Menü der Zeile vergisst den Key. Der Key bleibt auf dem Server und wird nie wieder angezeigt.

Du kannst ihn auch dann hinzufügen, wenn er zum ersten Mal gebraucht wird: Ein Agent, der ohne Key ein Bild, eine Zeichnung, ein Video oder einen Sound erstellen will, fragt in einer Karte in der Unterhaltung danach ([Wenn ein Agent den OpenRouter-Key braucht](/guide/documents-voice#when-an-agent-needs-the-openrouter-key)), und die KI-Tools der Editoren fragen in ihrem Dialog danach. In beiden Fällen wird er hier gespeichert.

### Vorgeschlagene Modelle

Bevor du suchst, listet **Vorgeschlagen** in der Gruppe **OpenRouter-Modelle hinzufügen** vier Modelle für Custom auf, jeweils mit einer Begründung:

- **GPT-6 Luna** (Schnell und günstig)
- **Grok 4.7** (Gut, mit weniger Ablehnungen)
- **GPT-6.1 Sol** (Besser)
- **Claude Opus 5.5** (Insgesamt am besten)

Mit **Hinzufügen** kommt eines in die Auswahlmenüs. Für Bilder, Musik, Stimmen und Videos wählt die App Seedream 5.0 Pro (und Flash, schneller und günstiger), Lyria 3 Pro, Seed Audio 1.0 und Seedance 2.5: siehe [Einstellungen → Funktionen → Bilder, Video und Audio](/settings?s=images).

### Den Katalog durchsuchen

Tippe in derselben Gruppe in **OpenRouter durchsuchen: deepseek, qwen, claude…**, klicke auf einen der vorgeschlagenen Namen oder auf **Neueste ansehen**. Filter:

- **Tool-Aufrufe**: Modelle, die Tools nativ aufrufen, so wie Custom sie am besten nutzt (**Beste Übereinstimmung** zeigt diese zuerst).
- **Verarbeitet Bilder**
- **Schlussfolgern**: Modelle, die nachdenken, bevor sie antworten.
- **Kostenlos**

Das Menü rechts sortiert die Ergebnisse: **Beste Übereinstimmung** (während du nach Namen suchst), **Neueste**, **Günstigstes** oder **Größter Kontext**. Du erhältst bis zu 50 Modelle, zunächst die ersten acht und **Alle anzeigen** für den Rest.

Jedes Modell zeigt seinen Hersteller, seinen Namen und Labels:

- **Neueste** (immer die neueste Version des Herstellers);
- **Neu** (in den letzten drei Wochen aufgelistet);
- **Kostenlos**;
- **Schlussfolgern**;
- **Bilder**;
- **Keine nativen Tools** (Custom beschreibt seine Tools dann in den Anweisungen und liest seine Aufrufe aus dem Text).

Darunter: wie viel es auf einmal liest („128K Kontext“), seine längste Antwort („16K Ausgabe“), sein Preis pro Million Tokens Eingabe und Ausgabe, der Monat der Aufnahme, eine kurze Beschreibung und sein OpenRouter-Name.

### Modelle zu den Auswahlmenüs hinzufügen

Klicke bei einem Modell auf **Hinzufügen**. Seine Zeile zeigt dann **Hinzugefügt**, und das Modell erscheint in der Gruppe **Deine OpenRouter-Modelle** („In den Modell-Auswahlmenüs“) über der Suche und im **Modell**-Menü von Custom. Klicke auf das × bei einem davon, um es aus den Menüs zu entfernen. Solange du nicht mindestens eines hinzugefügt hast, bietet OpenRouter keine Modelle an („Füge mindestens ein Modell hinzu, um OpenRouter zu verwenden.“).

### Aufwand bei OpenRouter-Modellen

Ein Modell, das schlussfolgert, bietet im Menü **Aufwand** die Aufwandsstufen an, die OpenRouter dafür auflistet, aus **Keine** (kein Schlussfolgern), **Minimal**, **Niedrig**, **Mittel**, **Hoch**, **Xhigh** und **Max**.

- Custom fragt nach „Mittel“, solange **Standard** gewählt ist, und sonst nach dem Aufwand, den du wählst.
- Ein Modell, dessen Aufwandsstufen „Mittel“ auslassen, behält seinen eigenen Standard.
- Ein Modell, das keine auflistet, hat keine **Aufwand**-Einstellung und wird mit „Mittel“ angefragt.

## Ollama, vLLM oder einen anderen Endpunkt verbinden

Die Gruppe **Modelllaufzeitumgebungen und Endpunkte** verbindet die Programme, auf denen Modelle laufen. Du öffnest sie unter [Einstellungen → Agenten → Modelle](/settings?s=models&find=Runtimes%20and%20endpoints).

![Einstellungen, Modelle, Modelllaufzeitumgebungen und Endpunkte: Ollama und vLLM mit ihren Versionen und Adressen, die Schaltfläche „Endpunkt hinzufügen“ und die Zeile für das Hugging-Face-Token](images/agents-models-endpoints.webp)

### Ollama

Ollama ist ein kostenloses Programm, das Modelle auf deinem Computer ausführt, auf der Grafikkarte oder dem Prozessor. In seiner Zeile steht „running“ mit der Version oder „not running at this address“ mit einem Link **Ollama installieren**. Die Adresse ist `http://127.0.0.1:11434`, solange du sie nicht änderst: Gib im Feld eine andere ein, dann erscheint daneben **Speichern**. Jedes Modell dieses Ollama erscheint in der Modellliste von Custom, auch solche, die du außerhalb der App geladen hast.

### vLLM

vLLM ist ein schneller Server für Modelle auf NVIDIA-Grafikkarten und der Weg, auf dem Modelle von Hugging Face hier standardmäßig laufen. Ein Modell, das für eine Karte zu groß ist, läuft damit in 8-Bit oder verteilt auf 2, 4 oder 8 Karten. Auf einem Mac läuft vLLM auf Apple Silicon mit seinem Metal-Plugin (vllm-metal).

Die App findet es von selbst im PATH oder in einer conda- oder venv-Umgebung und zeigt seine Version und seinen Speicherort an. Steht dort „not found (pip install vllm), or give its command“, installiere es oder gib den vollständigen Pfad seines Befehls `vllm` im Feld ein und klicke auf **Speichern** (die Schaltfläche erscheint, sobald du etwas eingibst). Lass das Feld leer, damit die App selbst sucht.

### Andere OpenAI-kompatible Endpunkte

Viele Programme und Dienste antworten genauso wie die API von OpenAI: LM Studio, der Server von llama.cpp, andere Anbieter. So fügst du einen hinzu:

1. Klicke auf **Endpunkt hinzufügen**, neben dem Titel der Gruppe.
2. Gib im Dialog einen **Name**n, die Adresse (zum Beispiel `http://localhost:1234/v1`), einen **Key (optional)** und, wenn der Endpunkt nur über einen Proxy erreichbar ist, einen **Proxy (optional)** wie `http://localhost:7890` ein.
3. Klicke auf **Hinzufügen**.

Der Endpunkt erscheint als Zeile mit seiner Adresse und der Zahl der Modelle, die er anbietet, und mit „über einen Proxy“, wenn er einen hat. Seine Modelle erscheinen in der Liste von Custom als „Modell (Name)“. Mit dem Stift änderst du ihn (lass **Key** leer, um den gespeicherten Key zu behalten); mit dem × entfernst du ihn. Wenn du einen weiteren Endpunkt mit demselben Namen hinzufügst, ersetzt er den ersten.

Der Proxy ist eine `http://`- oder `https://`-Adresse, mit Benutzer und Passwort, falls er sie braucht (`http://user:password@host:3128`). Hydor listet die Modelle des Endpunkts auf und schickt die Anfragen von Custom jedes Mal über diesen Proxy an ihn, egal was `no_proxy` sagt. Das Passwort wird nach dem Speichern nicht mehr angezeigt. Ein `socks5://`-Proxy wird hier nicht unterstützt.

Klicke unter der Zeile auf **Funktionen der Modelle festlegen**, um seine Modelle zu sehen, jeweils mit zwei Auswahlmöglichkeiten: **Verarbeitet Bilder** und **Denkaufwand**. Jede steht auf **Automatisch**, **Ja** oder **Nein**. Ein Modell, das nachdenkt, hat eine dritte: **Aufwandsstufen**.

- Ein Modell, das Bilder verarbeitet, bekommt Screenshots und Bilder als Bilder, während ein Modell, das das nicht kann, eine Beschreibung davon bekommt (siehe [Bilder für Modelle, die keine Bilder verarbeiten](/guide/custom#images-for-models-that-dont-see)).
- Ein Modell, das nachdenkt, bietet seine Stufen im Menü **Aufwand** an (Low, Medium und High, sofern du keine anderen festlegst), und Custom sendet die gewählte als `reasoning_effort`, die Einstellung, die OpenAI-kompatible Server annehmen (solange **Standard** gewählt ist, wird nichts gesendet).
- **Automatisch** richtet sich danach, was der Endpunkt über das Modell angibt, und das Menü zeigt, was das ist: Server, die ihre Modelle beschreiben (im Stil von OpenRouter, Mistral und andere), teilen es mit ihrer Modellliste mit, und bei einem LiteLLM-Gateway fragt Hydor zusätzlich dessen Modellinformationen ab, mit demselben Key.
- Ein Endpunkt, der nichts dazu angibt, zählt als Nein: Stelle **Ja** ein für die Modelle, von denen du weißt, dass sie Bilder verarbeiten oder nachdenken. Was du festlegst, bleibt erhalten, wenn du den Endpunkt erneut hinzufügst.

Um die Stufen eines Modells zu ändern, klicke daneben auf **Aufwandsstufen**:

- Hake die Stufen an, die es annimmt, unter `none`, `minimal`, `low`, `medium`, `high`, `xhigh` und `max`, oder gib eine andere Stufe, die der Endpunkt annimmt, unter **Weitere Stufe** ein und klicke auf **Hinzufügen** (ein Wort; mindestens eine Stufe bleibt angehakt).
- **low, medium und high verwenden** stellt die üblichen drei wieder her.
- Welche Stufen ein Modell annimmt, bestimmt sein Server: Lehnt er eine ab, sendet Custom die Anfrage noch einmal ohne sie, und das Modell läuft mit seinem eigenen Standard.

Eine [vertrauliche Sitzung](/guide/sessions#keep-a-session-confidential) darf einen Endpunkt verwenden, dessen Adresse dieser Computer oder dein privates Netzwerk ist: `localhost`, `127.0.0.1`, `::1`, `10.…`, `192.168.…`, `172.16.…` bis `172.31.…` oder ein Name, der auf `.local` endet. Jede andere Adresse gilt als online, auch eine, die zu deinem eigenen Server führt: Verwende stattdessen dessen private Adresse. Dasselbe gilt für die Adresse von Ollama, und die Cloud-Modelle von Ollama (ihre Namen enden auf „cloud“) gelten immer als online.

### Hugging-Face-Token

Mit einem [Hugging-Face-Token](/settings?s=models&find=Hugging%20Face%20token) kann die App geschützte oder private Modelle herunterladen (die Zeile sagt „Only for gated or private models“). Erstelle eines in den Einstellungen deines Hugging-Face-Kontos, klicke auf **Token hinzufügen**, füge es in den Dialog ein (es beginnt mit `hf_`) und klicke auf **Speichern**. Die Zeile zeigt dann seinen Anfang und sein Ende, mit **Token entfernen** in ihrem Menü **⋯**.

## Einen Agenten fragen

- „Welche Agentenprogramme sind hier installiert? Installiere Gemini CLI.“
- „Sind Claude Code und Codex aktuell? Aktualisiere sie jetzt.“
- „Füge OpenCode zu meinen Agenten hinzu.“
- „Wo verknüpfe ich mein Grok-Abo mit Hydor?“
- „Zeig mir, wie ich meinen Google-AI-Pro-Tarif über Antigravity CLI verknüpfe.“
- „Ist Antigravity CLI hier installiert, und bin ich dort angemeldet?“
- „Warum kann eine Geplante Aufgabe Antigravity CLI nicht verwenden?“
- „Lass Antigravity CLI diese Änderung prüfen.“
- „Welche Modelle bedeuten Schnell, Standard, Am besten und Max bei Antigravity CLI und Grok Build?“
- „Füge ein zweites Grok-Konto für die Arbeit hinzu und starte meine nächste Sitzung damit.“
- „Codex erreicht das Netzwerk nur über meinen Proxy unter http://localhost:7890: Richte das für mein Codex-Konto ein.“
- „Welche Umgebungsvariablen hat mein Claude-Code-Konto für die Arbeit?“
- „Schick die Anfragen meines Gateway-Endpunkts über den Proxy unter http://localhost:7890.“
- „Welches meiner Claude-Konten hat noch die meiste Nutzung übrig?“
- „Lass Hydor das Konto für meine neuen Claude-Code-Sitzungen wieder selbst auswählen.“
- „Starte meine nächste Grok-Sitzung mit dem Aufwand xhigh.“
- „Biete für das gpt-Modell meines Gateway-Endpunkts die Aufwandsstufen low, high und xhigh an.“
- „Wie viel von meinem Grok-Tarif ist diese Woche noch übrig?“
- „Verwende alle meine Grok-Konten: Wenn eines sein Limit erreicht, mach mit einem anderen weiter.“
- „Füge Gemini CLI und Goose zu meinen Agenten hinzu und sag mir, was ich noch installieren muss.“
- „Finde auf Hugging Face ein Modell, das auf diesem Computer gut läuft und Bilder verarbeitet, prüfe es und installiere die beste Größe.“
- „Füge das neueste DeepSeek-Modell von OpenRouter zu meinen Modellen hinzu.“ (sobald dein OpenRouter-Key eingerichtet ist)
- „Mach das Hilfsmodell zu einem, das Bilder verarbeitet.“
- „Verwende das Sonnet aus meinem Claude-Tarif in einer Custom-Sitzung und zeig mir, was es kostet.“
- „Welche meiner Tarife stellen ihre Modelle für Custom bereit? Mach das neueste Modell meines Grok-Tarifs zum Hilfsmodell.“
- „Stoppe das laufende vLLM-Modell, um die Grafikkarte freizugeben.“
- „Verwende alle meine Claude-Konten: Wenn eines sein Limit erreicht, mach mit einem anderen weiter.“
- „Wenn alle meine Claude-Konten aufgebraucht sind, mach mit meinem API-Guthaben weiter.“
- „Welches Modell verwendet jede Leistungsstufe bei Claude Code und Codex? Lass Max bei Claude Code Opus bedeuten.“
- „Welche Modelle verwenden die Leistungsstufen von Custom, und warum ist Am besten leer?“
- „Warum bittet mich Hydor, mich erneut bei Claude Code anzumelden?“
- „Mein Claude-Code-Konto ist abgemeldet: Welche meiner Sitzungen warten darauf, und können sie mit einem anderen Konto weitermachen?“
- „Claude Code ist mit einem Abrechnungsfehler stehen geblieben. Kann diese Sitzung mit einem anderen meiner Claude-Abos weitermachen?“
- „Setze meine Antigravity-CLI-Sitzung auf Bypass.“
- „Prüfe, ob jeder installierte Agent noch so funktioniert, wie Hydor es erwartet, und sag mir vorher, was das kostet.“
- „Welches meiner Agentenprogramme weicht laut der letzten Prüfung von dem ab, was Hydor erwartet?“
- „Führe die Agentenprüfungen jeden Montag um 3 Uhr morgens aus, nur wenn etwas aktualisiert wurde.“
- „Lass Goose bei den Agentenprüfungen aus.“
