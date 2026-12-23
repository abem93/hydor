# Forschung: Paper, Schreiben und das Labor

Hydor unterstützt dich bei allem rund um die Forschung: Du bleibst in deinem Fachgebiet auf dem Laufenden, liest und ordnest Paper, prüfst ein Paper, bevor es rausgeht, beantwortest Gutachten und präsentierst deine Arbeit. Auch die Experimente und Berichte deines Labors gehören dazu.

Das meiste gibt es als fertige Apps unter **Forschung**, **Schreiben**, **Labor** und **Arbeit** auf der Seite [Apps](/apps). Agenten führen sie auch für dich aus, wenn du sie darum bittest. Die Prüfungen für ein Paper findest du im [LaTeX-Editor](/guide/library), und deine Trainingsläufe laufen unter [Experimente](/guide/experiments). Du begutachtest die Einreichung von jemand anderem? Dann nutze eine [vertrauliche Sitzung](/guide/sessions#keep-a-session-confidential).

![Die Apps für die Forschung auf der Seite „Apps“](images/researchers.webp)

| Du möchtest | Weiter zu |
| --- | --- |
| Neue Paper, Zitationen, Modelle und Fristen verfolgen | [Im Fachgebiet auf dem Laufenden bleiben](#keep-up-with-your-field) |
| Gelesene Paper aufbewahren, vergleichen und ihre Zahlen prüfen | [Paper lesen und ordnen](#read-and-organise-papers) |
| Dein Paper prüfen, bevor es rausgeht | [Ein Paper vor der Einreichung prüfen](#check-a-paper-before-you-submit) |
| Einen Beweis oder eine Vermutung prüfen | [Beweise: Prüfung mit Lean](#proofs-checking-them-with-lean) |
| Gutachten durchspielen, beantworten und das Paper präsentieren | [Dein Paper begutachten, beantworten und präsentieren](#review-answer-and-present-your-paper) |
| Daten labeln, eine Idee testen, ein Modell optimieren | [Die Arbeit deines Labors erledigen](#run-your-labs-work) |
| Deine Woche zusammenfassen | [Berichte: deine Woche und dein Laborbuch](#reports-your-week-and-your-lab-notebook) |

## Mit deinem Fachgebiet auf dem Laufenden bleiben

Sechs fertige Apps halten dich in deinem Fachgebiet auf dem Laufenden: Du findest sie auf der Seite „Apps“ unter **Forschung** (öffne [Apps](/apps) und wähle den Chip **Forschung**).

| App | Was sie dir bringt | Wie sie läuft |
| --- | --- | --- |
| [Paper-Radar](#paper-radar) | Die neuen Papers deines Fachgebiets, für dich sortiert | Eigene Seite, kann sich täglich aktualisieren |
| [Benachrichtigungen über Zitierungen](#citation-alerts) | Wer deine Papers zitiert hat | Eigene Seite, kann sich täglich aktualisieren |
| [Neue Modelle beobachten](#new-model-watch) | Neue Hugging-Face-Modelle, die dein bestes schlagen | Eigene Seite, kann sich täglich aktualisieren |
| [Deadline-Radar](#deadline-radar) | Die Fristen deiner Konferenzen und Fachzeitschriften auf einer Zeitleiste | Eigene Seite, kann sich täglich aktualisieren |
| [Living related work](#living-related-work) | Eine Seite pro Thema, die wächst, sobald neue Papers erscheinen | Eigene Seite, kann sich täglich aktualisieren |
| [Lückenfinder](#gap-finder) | Projektideen, auf bestehende Arbeiten geprüft | Läuft auf Anfrage über ein Formular; Agenten können ihn in jeder Sitzung für dich ausführen |

### Woher sie lesen und welche Keys helfen

Sie lesen offene Dienste und gehen dabei schonend vor: arXiv, OpenAlex, Semantic Scholar, Hugging Face und die Deadline-Listen ccfddl und ai-deadlines auf GitHub.

- Hydor hält die Abfragen an jeden Dienst auseinander (bei arXiv drei Sekunden, bei Semantic Scholar eine Sekunde) und fragt einige Male erneut nach, wenn ein Dienst kurz ausgelastet ist.
- Was sich trotzdem nicht abrufen lässt, erscheint unter dem Durchlauf als Zeile, die du öffnen kannst (siehe [Wenn das Web einen Schritt ausbremst](/guide/apps#when-the-web-lets-a-step-down)).

Keiner der Dienste braucht einen Key, aber zwei helfen:

- **OpenAlex-API-Key**: kostenlos. Ohne ihn wird OpenAlex pro Aktualisierung höchstens zweimal gefragt, und zwar aus einem kleinen Budget, das sich alle in deinem Netzwerk teilen.
- **Semantic Scholar-API-Key**: kostenlos auf Anfrage. Ohne ihn ist Semantic Scholar oft ausgelastet, und stattdessen antwortet OpenAlex, allerdings ohne die Sätze, die dich zitieren.

Du gibst sie in den Einstellungen der App ein, über die Regler oben auf ihrer Seite, unter **Erforderliche Keys**: Sie gehen in deinen Tresor und nur an diese Dienste.

### Was „Über dich“ ausfüllt

Was du unter [Über dich](/settings?s=apps&find=About%20you) einträgst, füllt die Fragen dieser Apps für dich aus, sodass du es nur einmal sagen musst:

- **Deine Forschungsgebiete**, **Themen, denen du folgst**, **Konferenzen und Fachzeitschriften, die du liest**, **Du als Autor** und **Worauf du etwas ausführen kannst**.
- In einem Formular erscheint das als eine dezente Zeile mit **Ändern**, und eine App, die sich auf einer eigenen Seite öffnet, übernimmt ihre Einstellungen davon (siehe [Was Apps über dich wissen](/guide/apps#what-apps-know-about-you)).

Was du auf der eigenen Seite einer App einstellst, bleibt dort. Bei den anderen Apps beginnt das, wofür „Über dich“ keinen Platz hat, mit deiner letzten Antwort: die Konferenz oder Fachzeitschrift eines Review-Formulars, Limit und Ton einer Rebuttal, die Spalten einer Literaturmatrix, ein Repository oder ein Ordner.

Wo die Texte nur für dich bestimmt sind, schreibt die App sie in deiner Sprache:

- die Zeile zu jedem Paper im **Paper-Radar**, die Kurzfassung jedes zitierenden Satzes in den **Benachrichtigungen über Zitierungen**, die Zusammenfassungen von **Neue Modelle beobachten** und die Notizen zu jedem Call im **Deadline-Radar**.
- die Ideen des **Lückenfinders**, das Magazin von [Explore](/guide/apps#explore) und die Einträge im **Laborbuch**.
- Die Arten der Zitierung, die Urteile, die Größen, die Suchanfragen und die Namen von Papers und Konferenzen bleiben so, wie sie geschrieben sind, damit nichts, was sie liest, kaputtgeht.

Alles, was an andere geht oder in ein Paper gehört, bleibt in der Sprache des Papers: Reviews, Rebuttals, Abschnitte zu verwandten Arbeiten, Literaturmatrizen, Folien, Poster, Threads, Abbildungen und der Wochenbericht.

### Die eigene Seite einer App

Auf der eigenen Seite einer App erstellt **Aktualisieren** oben sofort ein neues Ergebnis, und die Regler enthalten ihre Einstellungen: **Automatisch aktualisieren** (aus, bis du es einschaltest), die Uhrzeit und ihre Fragen.

- Unter der Seite listet **Früher** die vorherigen Ergebnisse auf, die sich jeweils so öffnen, wie sie waren.
- Vor dem ersten Ergebnis fragt die Seite nur nach dem, ohne das die App nicht auskommt (dein Name als Autor, deine Konferenzen und Fachzeitschriften). **Erstes Ergebnis erstellen** übernimmt deine Antworten als Einstellungen.
- Sobald sie sich täglich aktualisiert, listet auch Einstellungen → Geplante Aufgaben sie auf (siehe [Geplante Aufgaben](/guide/tasks)).

### Paper-Radar

[Paper-Radar](/apps/t/paper-radar) bringt dir jeden Morgen die neuen Papers deines Fachgebiets, danach sortiert, woran du arbeitest, jeweils mit einer Zeile dazu, was es tut und warum es für dich wichtig ist.

![Die Heute-Seite des Paper-Radars: die Papers des Tages unter dem Projekt oder Thema, zu dem jedes passt, mit Speichern, Zitieren, PDF, Vertiefen und An meinem Code ausprobieren](images/researchers-radar.webp)

- **Was gelesen wird**: die neuen Papers von arXiv in den Kategorien, denen du folgst (höchstens einige hundert, in den letzten drei Tagen veröffentlicht, nach einer Pause mehr), die zu deinen Themen aus jedem Fachgebiet und die der Autoren, denen du folgst; dazu die von OpenAlex zu deinen Themen (Fachzeitschriften und Tagungsbände).
  - Ein Paper, das ein früheres Update gezeigt hat, kommt nie wieder; eines, das gefunden, aber unter der Schwelle eingestuft wurde, kann an einem anderen Tag wiederkommen.
- **Wie sortiert wird**: nach deinen Projekten (ihren Namen, Beschreibungen und letzten Sitzungen), deinen Themen und deinem Profil.
  - Nach Bedeutung mit dem Embedding-Modell auf deinem Computer, wenn die [Bedeutungssuche](/settings?s=memory&find=Search%20by%20meaning) eingeschaltet ist, sonst nach den Wörtern.
  - Die Papers, die du speicherst, ziehen die Sortierung zu sich hin; die, die du beiseitelegst, stoßen sie ab. Papers von Autoren, denen du folgst, kommen immer zuerst.
- **Die Seite**: **Heute**, die Papers des Tages unter dem Projekt oder Thema, zu dem jedes am besten passt (oben eines auswählen oder **Alle**).
  - Jede Karte zeigt, wo und wann das Paper erschienen ist, seinen Titel (als Link), seine Autoren, in einem Satz, was es tut, und warum es für dich ist.
  - Die Schaltflächen sind **☆ Speichern**, **Zitieren** (kopiert das BibTeX), **PDF**, **Vertiefen** (ein [Deep-Research-Bericht](/apps/t/deep-research) dazu, der einige Minuten dauert), **An meinem Code ausprobieren** und **Nicht für mich** (das Paper klappt zu, mit **Rückgängig machen**).
  - **Gespeicherte Papers** listet auf, was du gespeichert hast, das Neueste zuerst, mit **Alles als BibTeX kopieren** und für jedes Paper **Zitieren**, **Zur Leseliste hinzufügen**, **Vertiefen**, **An meinem Code ausprobieren** und **Entfernen**.
- **An meinem Code ausprobieren** gibt einem Agenten den Auftrag, die Idee des Papers an deinem eigenen Code auszuprobieren und zu messen, ob sie hilft.
  - Die Startseite öffnet sich mit der geschriebenen, aber nicht gesendeten Anfrage im Ordner, der dem Research Sprint oder dem Sweep-Planer zuletzt gegeben wurde: Du prüfst Ordner und Agent, liest die Anfrage und sendest sie ab.
  - Der Agent liest das Paper (und seinen Code) und schaut nach, was dein Projekt schon ausprobiert hat.
  - Er zeigt dir seinen Plan und die ungefähren GPU-Stunden (oder dass es auf der CPU läuft) und fragt, welchen Weg er einschlagen soll, bevor etwas läuft.
  - Er vergleicht mit deinem Code, so wie er auf dem Branch ist, von dem er ausgeht (und mit dem bisher besten Stand deines Projekts).
  - Er versucht, einen Gewinn wegzuerklären, bevor er ihn so nennt, und prüft, dass eine Änderung ohne Gewinn tatsächlich wirksam war.
  - Er hält fest, was dabei herauskam, auch wenn es nicht geholfen hat.
- **Die Einstellungen**: **Zu beobachtende Forschungsgebiete**, **Themen**, **Autoren beobachten** und **Anzahl der Paper**. Bleiben sie leer, ermittelt die App Fachgebiete und Themen aus deinem Profil und deinen Projekten.
  - **Zu beobachtende Forschungsgebiete**: die Kategorien von arXiv, mit Namen oder Code (Information Retrieval oder cs.IR, Computation and Language oder cs.CL). Ein Gebiet, das keine Kategorie ist, wird als Thema genommen. Sie beginnen bei **Deine Forschungsgebiete** in „Über dich“.
  - **Themen**: eines pro Zeile; aus **Themen, denen du folgst**.
  - **Autoren beobachten**: einer pro Zeile, so wie ihre Papers die Namen drucken.
  - **Anzahl der Paper**: 15, wenn du es nicht änderst, zwischen 5 und 40.

Ein Update stellt dem Hilfsmodell ein bis zwei kurze Fragen (was jedes Paper für dich bedeutet) und dauert ein bis zwei Minuten.

### Benachrichtigungen über Zitierungen

[Benachrichtigungen über Zitierungen](/apps/t/citation-alerts) sagt dir, wer deine Papers seit dem letzten Blick zitiert hat, mit dem Satz, der dich zitiert, und ob er auf deiner Arbeit aufbaut, sie vergleicht oder ihr widerspricht.

- **Die Seite**: **Neu**, die neuen Zitierungen nach deinem Paper. Jede zeigt:
  - wie sie dich zitiert: **builds on**, **compares with**, **disputes** oder **mentions**, vom Hilfsmodell aus dem Satz bestimmt (oben lässt sich eine Art auswählen);
  - den Satz mit der markierten Erwähnung deines Papers und ein Wort dazu, was er über deine Arbeit sagt;
  - das zitierende Paper (als Link), seine Autoren, wo und wann es erschienen ist, mit **Satz kopieren**.
- **Deine Papers** listet deine Papers mit ihren Zitierungen auf und wie viele davon neu sind.
- **Wie sie gefunden werden**: Die App findet dich bei Semantic Scholar (oder bei OpenAlex, wenn Semantic Scholar nicht erreichbar ist).
  - Sie nutzt die ID aus „Über dich“, wenn du eine angegeben hast (eine OpenAlex-ID oder eine ORCID), die dich genau findet, wo ein Name einen Namensvetter finden kann.
  - Sie nimmt deine Papers, die Zitierungen haben (die meistzitierten und die neuesten, dreißig pro Update), und fragt, wer jedes zuletzt zitiert hat.
  - Die Zitierungen, die sie gesehen hat, werden behalten, sodass jedes Update nur zeigt, was neu ist; beim ersten Mal zählen nur die des letzten Monats als neu.
  - Ein zitierendes Paper ohne Satz ist eines, das der Dienst nicht vollständig gelesen hat.
- **Wenn Semantic Scholar zu ausgelastet ist**, um die Sätze zu liefern, sagt OpenAlex, wer dich zitiert hat.
  - Die Seite sagt über der Liste deutlich, dass die Sätze diesmal nicht gelesen werden konnten und beim nächsten Update erneut versucht werden.
  - Diese Zitierungen bleiben zum Lesen übrig: Das nächste Update zeigt jede wieder mit ihrem Satz, sobald Semantic Scholar antwortet.
- **Die Einstellungen**: **Du als Autor** und **Nur diese Papers**.
  - **Du als Autor**: dein Name, wie ihn deine Papers drucken, oder deine Semantic-Scholar-ID (Ziffern), OpenAlex-ID (A und Ziffern) oder ORCID. Sie beginnt bei **Du als Autor** in „Über dich“, und seine ID wird verwendet, solange der Name noch deiner ist.
  - **Nur diese Papers**: Titel, DOIs oder arXiv-IDs, eine pro Zeile; leer heißt alle deine.

Einmal pro Woche reicht den meisten: Schalte **Automatisch aktualisieren** ein oder bitte einen Agenten, es wöchentlich zu machen.

### Neue Modelle beobachten

[Neue Modelle beobachten](/apps/t/new-model-watch) beobachtet Hugging Face auf neue Modelle einer Art (Reranker, Embedder und andere), prüft sie gegen deine Grenzen und führt auf jedem deine eigene Evaluation aus, sodass du nur von denen hörst, die dein bestes schlagen.

- **Was es ansieht**: die neuesten Modelle der Art (mit den Wörtern, die du in ihren Namen angibst), sobald sie so alt sind, wie du gesagt hast (7 Tage, wenn du es nicht änderst), und bis dahin genug Downloads haben; die acht am häufigsten heruntergeladenen pro Update (der Rest wartet auf das nächste).
  - Kopien eines Modells in einem anderen Format (GGUF, ONNX, quantisiert) bleiben außen vor, es sei denn, deine Wörter verlangen sie.
  - Die App liest von jedem die Seite und die Model Card für Lizenz, Größe und Art und lässt die weg, die deine Lizenzen oder Größe ausschließen.
- **Deine Evaluation**: Gib einen Befehl an mit `{model}` an der Stelle, wo der Name des Modells hingehört (`python eval.py --model {model}`), seinen Ordner, den Score, den er ausgibt (`ndcg@10`), ob höher oder niedriger besser ist, und dein bisher bestes Ergebnis.
  - Jedes neue Modell, das einen Versuch wert ist, läuft dann in den [Experimenten](/experiments) (Gruppe „New-model watch“, je eine GPU, in der Warteschlange), die dir Bescheid geben, wenn eines besser ist als dein bestes; das nächste Update liest den Score jedes Durchlaufs.
  - Ohne Befehl listet es nur die neuen Modelle auf.
- **Die Seite**: **Modelle**, jedes mit seinem Stand, dem, was seine Karte sagt, seiner Größe, Lizenz, seinen Downloads und Likes und seinem Score; die, die dein bestes schlagen, stehen zuerst. **Deine Evaluation** sagt, was läuft, mit **Experimente öffnen**.

Der Stand eines Modells ist einer von **neu**, **evaluating**, **evaluated**, **beats** dein bestes, **not run**, **Übersprungen** oder **too new**.

### Deadline-Radar

[Deadline-Radar](/apps/t/deadline-radar) legt die Fristen deiner Konferenzen und Fachzeitschriften auf eine Zeitleiste in deiner Zeitzone, erinnert dich vor jeder und verlinkt den Call for Papers, sein Seitenlimit und seine Vorlage.

- **Woher die Daten kommen**: aus zwei offenen Listen auf GitHub, ccfddl und ai-deadlines, zusammengeführt.
  - Eine Konferenz, die keine der Listen hat, wird im Web nachgeschlagen: Die App sucht nach der nächsten Frist der Konferenz, liest die beste Seite und lässt das Hilfsmodell das Datum, seine Zeitzone sowie Namen und Jahr der Konferenz notieren.
  - Diese Frist sagt, dass sie von der Website stammt, mit einem Link zur Seite, damit du sie dort prüfen kannst.
  - Nur eine Konferenz, die auch das Web nicht hergibt, wird unter **Konferenzen** als nicht gefunden aufgeführt.
  - Jede Frist wird aus der Zeitzone, die ihr Call angibt (die meisten sagen AoE, Anywhere on Earth, das ist UTC−12), in deine umgerechnet, die die App aus deinem Browser nimmt.
- **Die Seite**: **Zeitleiste**, jede Frist, die noch bevorsteht, mit:
  - ihrem Tag und ihrer Uhrzeit bei dir, was fällig ist (wie der Call es angibt) und wo die Konferenz stattfindet;
  - der Seite des **Call for Papers** (der gefundenen, von Update zu Update behalten, sonst der Website der Konferenz), den Links zur **Vorlage** und ihrem Seitenlimit;
  - wie viel Zeit noch bleibt (zum Zeitpunkt deines Blicks).
  - Die nächste Abstract- oder Paper-Frist jeder Konferenz hebt sich ab.
  - Oben lässt sich eine Konferenz anzeigen; **Fristen kopieren** kopiert sie als Zeilen; **Vergangene anzeigen** klappt die der letzten Monate auf.
  - **Konferenzen** zeigt jede Konferenz vollständig, ihren Rang, ihre nächste Frist und ihre Website sowie die Namen, die keine Liste kennt.
- **Erinnerungen**: Jedes Update schickt dir eine Benachrichtigung für die Fristen an den Tagen, die du angegeben hast (14, 3 und 1, wenn du sie nicht änderst), jede Erinnerung einmal, alle in einer Benachrichtigung. Schalte **Automatisch aktualisieren** ein, damit sie rechtzeitig kommen.
- **Die Einstellungen**: **Deine Konferenzen und Fachzeitschriften** und **Erinnere mich daran**.
  - **Deine Konferenzen und Fachzeitschriften**: so, wie du sie nennst, durch Kommas getrennt (SIGIR, ACL, EMNLP, NeurIPS, The Web Conference, KDD …). Sie beginnen bei **Konferenzen und Fachzeitschriften, die du liest** in „Über dich“.
  - **Erinnere mich daran**: Tage vorher, durch Kommas getrennt; leer heißt keine Erinnerungen.
  - Um Seitenlimit und Vorlage jedes Calls zu finden, sucht die App einmal pro Konferenz nach dem Call und liest ihn (das Hilfsmodell notiert sie).

### Living related work

[Living related work](/apps/t/living-related-work) führt für jedes deiner Themen eine Seite, die wächst, sobald Papers erscheinen: jedes Paper zusammengefasst, mit Angabe, wie es sich bezieht, in Themenblöcke gruppiert, die neuen markiert.

- **Wie es wächst**: Beim ersten Mal nimmt die App die besten Papers von arXiv zu jedem Thema und die neuesten des vergangenen Jahres sowie die meistzitierten von OpenAlex; danach das, was seitdem erschienen ist.
  - Die Papers, die deine Seed-Papers zitieren, kommen für jedes Thema hinzu.
  - Das Hilfsmodell behält die, die ein Abschnitt zu verwandten Arbeiten zitieren sollte, fasst jedes in einem Satz zusammen, sagt, wie es sich bezieht (auf das Thema und deine Seeds), und ordnet es einem Themenblock zu.
- **Die Seite**: **Verwandte Arbeiten**, jedes Thema mit seinen Papers Themenblock für Themenblock, das Neueste zuerst, die, die das letzte Update hinzugefügt hat, mit **Neu** markiert (oben ein Thema auswählen).
  - Jedes Paper hat seinen Cite-Key, **BibTeX** (kopiert seinen Eintrag), **An meinem Code ausprobieren** (wie im Paper-Radar) und **Kein inhaltlicher Bezug** (es verlässt das Thema für immer).
  - **BibTeX exportieren** sammelt alle Einträge des Themas zum Kopieren. **Diesmal neu** listet auf, was das letzte Update hinzugefügt hat.
- **Abschnitt zu verwandten Arbeiten entwerfen** lässt das Hilfsmodell den Abschnitt des Themas in LaTeX schreiben, einen Absatz pro Themenblock.
  - Es nutzt bis zu etwa 60.000 Zeichen deiner Papers (die neuesten; es sagt, wie viele es weggelassen hat), mit `\cite`-Keys aus deinen Papers (ein Key, der keinem davon entspricht, wird entfernt, und die Seite sagt das).
  - Mit **LaTeX kopieren** und **.bib kopieren** erscheint es, wenn es fertig ist (einige Minuten; es läuft weiter, wenn du gehst).
- **Die Einstellungen**: **Themen** (eines pro Zeile), **Seed-Paperen** (Titel, arXiv-IDs oder DOIs, eines pro Zeile) und **Maximale Papers pro Thema** (80, wenn du es nicht änderst).

### Lückenfinder

[Lückenfinder](/apps/t/gap-finder) kreuzt deine Papers mit denen dieses Monats in einem Fachgebiet für Projektideen, prüft jede auf bestehende Arbeiten und passt sie an die Rechenleistung an, die du hast. Er läuft über sein Formular, oder ein Agent führt ihn in einer Sitzung für dich aus.

![Das Formular des Lückenfinders: deine Papers, das Fachgebiet, die verfügbare Rechenleistung und wie viele Ideen](images/researchers-gap.webp)

- **Was du angibst**:
  - **Deine Papers**: dein Name als Autor, womit deine neuesten und meistzitierten Papers geholt werden, oder ihre Titel oder arXiv-IDs, eine pro Zeile. Dein Name beginnt bei **Du als Autor** in „Über dich“, und die ORCID oder OpenAlex-ID, die dazu gespeichert ist, findet dich genau, solange der Name derselbe ist.
  - **Fachgebiet**: in Worten oder als arXiv-Kategorie (conversational search, cs.IR); mehrere, durch Kommas getrennt, werden gemeinsam durchsucht. Es beginnt bei **Deine Forschungsgebiete**.
  - **Deine verfügbare Rechenleistung**: eine 24-GB-GPU, wenn du nichts anderes sagst; es beginnt bei **Worauf du etwas ausführen kannst**.
  - **Wie viele Ideen**: 5.
- **Was die App macht**: Sie liest deine Papers und die des vergangenen Monats im Fachgebiet, sortiert die des Monats gegen deine und lässt das Hilfsmodell Ideen vorschlagen, die beide kreuzen.
  - Jede Idee wird dann, drei auf einmal, auf bestehende Arbeiten geprüft: Mehrere Suchen, die sie unter anderen Namen finden würden, laufen auf arXiv, OpenAlex und Semantic Scholar, und die Arbeiten, die die nächsten Papers zitieren oder die mit ihnen verwandt sind, werden hinzugefügt.
  - Das Hilfsmodell (sein stärkeres) vergleicht die nächsten davon mit der Idee: **neu**, **teilweise erledigt** oder **bereits erledigt**, mit dem nächstliegenden Paper. Eine Idee, die die Prüfung nicht beurteilen konnte, sagt **nicht geprüft**, nie neu.
  - Dann folgen das erste Experiment, das man ausführen sollte, was es auf deiner Rechenleistung braucht und ob es **passt**, **knapp** ist oder **zu groß** ist.
- **Die Ansicht**: **Forschungsideen**, neue zuerst (oben lässt sich ein Urteil auswählen), jede mit dem, was sie kreuzt, warum ihr Urteil so ausfällt, der nächstliegenden Arbeit (als Link), dem ersten Experiment und seinen Kosten.
  - **Planen** öffnet die Research-Sprint-App mit der Idee als Frage; **Vertiefen** ist ein Deep-Research-Bericht zu den Arbeiten in ihrer Nähe; **Kopieren** kopiert sie.
  - **Zum Abgleich verwendete Arbeiten** listet deine Papers und die des Monats auf, die genutzt wurden.
- **Dieselbe Prüfung in jeder Sitzung**: Agenten nutzen sie bei jeder Idee oder jedem Ergebnis, bevor sie ihnen nachgehen oder sie neu nennen.
  - Sie dauert bis zu zwei Minuten und erscheint als Karte, **Ist das neu?**, die **Scheint neu**, **Teilweise bekannt**, **Bereits bekannt** oder **Nicht beurteilt** sagt, mit den nächstliegenden Papers (jedes ein Link zu seiner Quelle) und dem, was gleich ist und was sich unterscheidet.
  - Die eingeklappte Karte **Ist das neu?** zeigt neben dem Ergebnis die geprüfte Idee. Öffne sie, um die vollständige Idee, die Zusammenfassung und die Paper zu sehen.
  - Dass nichts gefunden wird, ist kein Beweis, dass es neu ist.
  - Die Suchen gehen an diese drei Dienste, daher haben vertrauliche Sitzungen sie nicht.

## Paper lesen und organisieren

Drei vorgefertigte Apps unter **Forschung** auf [der Apps-Seite](/apps) helfen dir bei den Papers, die du liest:

- Die **Leseliste** bewahrt sie auf.
- Die **Literaturmatrix** vergleicht mehrere in einer Tabelle.
- **Ergebnisse eines Papers reproduzieren** prüft, ob die Zahlen eines Papers stimmen, indem es dessen Code ausführt.

Öffne sie dort oder bitte in einer beliebigen Sitzung um das, was sie tun („Füge 1706.03762 zu meiner Leseliste hinzu“), dann führt der Agent sie für dich aus ([Einen Agenten eine App für dich ausführen lassen](/guide/apps#have-an-agent-run-an-app-for-you)).

Sie finden ein Paper, egal wie du es angibst: per DOI, arXiv-ID, Link (arXiv, der eines DOI, die ACL Anthology, OpenReview, die Seite eines Verlags oder ein PDF), Titel oder als PDF auf diesem Computer. Sie lesen Papers nur aus offenen Kopien (arXiv, die offenen Kopien, die OpenAlex kennt, die eigene Seite des Papers) und nie hinter einer Paywall: Ein Paper ohne offene Kopie wird anhand seiner Zusammenfassung gelesen, und die App sagt das auch.

### Leseliste

[Die Leseliste](/apps/t/reading-list) öffnet sich mit deinen Papers statt mit einem Formular: Sie ist ein Ort zum Arbeiten.

![Die Leseliste: wie viele Papers zu lesen sind, gerade gelesen werden und fertig sind, das Suchfeld und die Papers mit ihrem Status](images/researchers-reading-list.webp)

- **Paper hinzufügen**: **+ Hinzufügen**, dann **Das Paper** (ein DOI, eine arXiv-ID, ein Link oder sein Titel) und, wenn du möchtest, sein **Projekt**, **Schlagworte** (durch Kommas getrennt) und **Status**. **Hinzufügen** sucht es heraus und speichert es mit Autoren, Jahr, Veranstaltung, Zusammenfassung, Links dazu und zu einem offenen PDF sowie seinem BibTeX-Eintrag.
  - Auf der Seite eines Papers in deinem eigenen Browser fügt auch der Chip **Paper** es hinzu, samt PDF (siehe [Paper-Modus](/guide/web#paper-mode)).
  - Ein Paper, das du schon hast (derselbe DOI, dieselbe arXiv-ID oder derselbe Titel), wird nicht noch einmal hinzugefügt: Was fehlte, wird ergänzt, und deine Notizen, Schlagworte und dein Status bleiben, wie sie waren.
  - Ein Paper, das nichts findet, wird mit dem Titel gespeichert, den du angegeben hast, und mit einem daraus erstellten Eintrag: Prüfe dieses.
- **Deine Papers finden**: Oben steht, wie viele du noch lesen willst, gerade liest und gelesen hast (klicke auf eine Zahl, um nur diese zu zeigen), und in wie vielen Projekten.
  - **Deine Papers durchsuchen** findet sie anhand beliebiger Wörter, und **Alle**, **Zum Lesen**, **Wird gerade gelesen** und **Mit dem Lesen fertig** zeigen jeweils einen Status.
  - Jedes Paper zeigt seine Autoren, Veranstaltung und Jahr, sein Projekt und seine Schlagworte (klicke auf eines, um nur dessen Papers zu zeigen; mit **✕** werden wieder alle gezeigt) sowie **Zum Lesen**, **Wird gerade gelesen** und **Mit dem Lesen fertig**, um zu ändern, wo es steht: **Mit dem Lesen fertig** hält den Tag fest.
- **Die eigene Seite eines Papers**: Klicke auf seinen Titel.
  - Sie hat **Quellseite** und **Das PDF** (oder **PDF öffnen** für eines auf diesem Computer), zeigt, wo es steht, seine Zusammenfassung, sein Projekt und seine Schlagworte (jeweils mit **Speichern**), deine **Notizen** (**Notizen speichern**), sein BibTeX (**BibTeX kopieren**) und **Aus Liste entfernen**.
  - **Reproduzieren** öffnet [Ergebnisse eines Papers reproduzieren](#reproduce-a-paper) mit dem ausgefüllten Paper.
- **Nach Projekt**: jedes Projekt mit der Anzahl seiner Papers und wie viele du davon gelesen hast; klicke auf eines, um seine Papers zu zeigen. Nenne eines deiner [Projekte](/guide/projects), und seine Papers gehören zu diesem Projekt (sie folgen ihm, wenn du es umbenennst), oder verwende einen beliebigen Namen.
- **Mehr** enthält drei Dinge:
  - **.bib importieren**: Füge es ein oder gib den Pfad einer .bib-Datei auf diesem Computer an, mit einem Projekt und Schlagworten für die Papers, die dabei hinzukommen. Die, die du schon hast, werden ergänzt, deine Angaben bleiben erhalten.
  - **.bib exportieren**: **Die gezeigten**, so wie deine Suche und Filter sie zeigen, oder **Alle**; eine Datei zum Herunterladen oder **Kopieren**.
  - **Mit Zotero synchronisieren** (siehe unten).
- **Literaturmatrix erstellen**: Hake Papers an (das Kästchen links davon), dann zeigt eine Leiste, wie viele du ausgewählt hast, mit **Literaturmatrix erstellen**, was die [Literaturmatrix](#literature-matrix) mit ihnen startet, und **Leeren**.

Wenn ein Agent ein Paper für dich hinzufügt, zeigt seine Karte **Das Paper**: das Paper, wie die Liste es jetzt hat, ob es neu war, **Deine Leseliste öffnen** und sein BibTeX zum Kopieren.

### Mit Zotero abgleichen

**Mehr** → **Mit Zotero synchronisieren** → **Jetzt synchronisieren** hält die Liste und deine Zotero-Bibliothek auf demselben Stand.

1. Beim ersten Mal fragt die Seite nach deinem **Zotero-API-Key**: **Abrufen** öffnet die Key-Seite von Zotero, wo du einen erstellst, der deine Bibliothek lesen darf (und darin schreiben, damit auch Papers dorthin gelangen).
   - Füge ihn ein und drücke **Speichern**: Er kommt in deinen Tresor, nur für Zotero ([Keys im Tresor aufbewahren](/guide/connections#keep-keys-in-the-vault)).
   - Die **Zotero-Benutzer-ID** kann leer bleiben: Sie wird aus dem Key ermittelt (für die Bibliothek einer Gruppe gib `groups/` und die Nummer der Gruppe an).
   - Drücke dann noch einmal **Jetzt synchronisieren**.
2. Was in Zotero ist, kommt herein: Neue Papers werden hinzugefügt, und die, die du schon hast, werden ergänzt, zugeordnet per DOI, arXiv-ID oder Titel. Die Angaben aus Zotero haben Vorrang, wo sie abweichen, und dein Status, deine Notizen und dein Projekt bleiben deine.
3. Papers, die es nur hier gibt, gehen als neue Einträge an Zotero.

Jede Synchronisierung nach der ersten überträgt nur, was sich seit der letzten geändert hat. Ein Paper, das du in Zotero löschst, bleibt hier, nicht mehr verknüpft, und wird nie zurückgeschickt. Eine Zeile über deinen Papers sagt, wann zuletzt synchronisiert wurde und was dabei geschah („12 neu von Zotero, 3 dorthin gesendet“), mit **Erneut synchronisieren**.

### Literaturmatrix

[Die Literaturmatrix](/apps/t/literature-matrix) liest mehrere Papers nebeneinander und füllt eine Tabelle aus: eine Zeile für jedes Paper, eine Spalte für alles, was du vergleichst, und in jeder Zelle, was das Paper sagt, samt der Stelle, an der es das sagt (Seite oder Abschnitt).

- **Die Papers**: eines pro Zeile (höchstens dreißig), jeweils ein DOI, eine arXiv-ID, ein Link, ein Titel oder ein PDF auf diesem Computer.
  - Oder aus deiner Leseliste: eine Zeile wie „meine Leseliste, Schlagwort: dense“ (oder ein Projekt oder ein Status: „meine Leseliste, zum Lesen“).
  - **Literaturmatrix erstellen** in der Leseliste füllt das Feld mit den Papers, die du ausgewählt hast.
- **Die Spalten**: eine pro Zeile; **Aufgabe**, **Daten**, **Methode**, **Metriken**, **Ergebnisse** und **Grenzen**, bis du sie änderst, danach die, die du zuletzt verwendet hast.
- **Projekt**: das Projekt von dir, in das ihre Tabelle kommt. Eine Zeile „meine Leseliste“ ohne weiteren Zusatz nimmt dann die Papers dieses Projekts.

Sie liest drei Papers gleichzeitig (das ganze Paper aus einer offenen Kopie oder seine Zusammenfassung, wenn es keine gibt), lässt ein schnelles Modell jede Zeile ausfüllen, schreibt auf, was die Papers zusammen aussagen, und speichert die Matrix als [Tabelle](/guide/library#spreadsheets) in den Dateien des Projekts, mit einem zweiten Blatt, das die Papers auflistet.

Ihre Ansicht hat drei Seiten:

- **Die Matrix**: wie viele gelesen wurden, **Tabelle öffnen**, **Als Tabelle kopieren**, die Matrix selbst und die Papers, die nicht gelesen werden konnten, samt Grund.
  - **Eine weitere Spalte**: Nenne eine, und **Damit erneut erstellen** führt sie noch einmal aus, diesmal auch mit dieser Spalte.
- **Papers**: jedes mit einem Satz dazu, was es tut, und woraus es gelesen wurde.
- **Über die Papers hinweg**: wo sie übereinstimmen und sich widersprechen und was noch offen ist, mit **Kopieren**.

### Papers, die eine Aussage belegen

Wenn du im [LaTeX-Editor](/guide/library#latex-documents) schreibst, wähle einen Satz aus, der einen Beleg braucht, und wähle **Einfügen → Beleg für diese Aussage finden**. Das Hilfsmodell macht aus der Aussage Suchanfragen bei OpenAlex und arXiv und liest die Zusammenfassungen der Treffer.

- Der Dialog listet die Papers auf, die die Aussage stark oder teilweise belegen, jedes mit dem Grund in einer Zeile, seinen Autoren, Jahr und Veranstaltung sowie seiner Zusammenfassung.
- **Zitieren** fügt das BibTeX des Papers zu deinem Literaturverzeichnis hinzu (der Eintrag von doi.org oder arXiv selbst, unter einem Key, den es noch nicht gibt) und setzt das `\cite` hinter die Aussage, ein zweites schließt sich dem ersten an.
- **Hinzufügen** fügt es nur hinzu.
- Es werden nur die Aussage und die Wörter darum herum gesendet, nie der Rest des Papers.

Derselbe Editor kann noch mehr für dein Paper (siehe [LaTeX-Dokumente](/guide/library#latex-documents)):

- Er liest dein Paper Korrektur (**Werkzeuge → Korrekturlesen mit KI**).
- Er schreibt die Wörter, die du auswählst, neu und behält dabei jeden Befehl, jede Formel, jedes `\cite` und `\ref` bei (**Bearbeiten → Mit KI neu schreiben**).
- Er schreibt eine Gleichung, eine Tabelle oder einen Algorithmus, die du beschreibst (Ctrl+K), und liest eine aus einem Bild.
- Er erklärt und behebt TeX-Fehler und räumt das Literaturverzeichnis auf.

### Ergebnisse eines Papers reproduzieren

[Ergebnisse eines Papers reproduzieren](/apps/t/reproduce-paper) führt den eigenen Code eines Papers aus, um zu sehen, ob seine Zahlen stimmen: Es findet den Code, baut dessen Umgebung auf, besorgt die Daten und Checkpoints, führt die Auswertung aus, vergleicht die Zahlen mit der Tabelle des Papers und sagt, was dafür nötig war.

**Grenzen** beginnt mit den Angaben, die du zuletzt gemacht hast, und was du in „Über dich“ als **Worauf du etwas ausführen kannst** hinterlegst, geht ebenfalls an den Agenten, damit er Läufe wählt, die zu deinem Computer passen.

- **Das Paper** (oder **Oder hochladen**).
- **Sein Code**: ein Link oder ein Ordner auf diesem Computer; bleibt das Feld leer, wird danach gesucht.
- **Was soll reproduziert werden?**: so, wie das Paper es nennt („Tabelle 2, die Zeile BM25 + monoT5 auf MS MARCO dev“).
- **Grenzen**: die Zeit, der Speicherplatz und die GPUs, die es nutzen darf („Höchstens 4 Stunden, 100 GB Speicherplatz und 1 GPU“, bis du es änderst).
- **Wo arbeiten**: ein Ordner; bleibt er leer, wird für jeden Lauf ein neuer angelegt.

Es liest das Paper und sucht darin nach dessen Code; nennt das Paper keinen, durchsucht es GitHub und das Web parallel und wählt das wahrscheinlichste Repository.

```mermaid
flowchart TD
  A[Paper und sein Code] --> B[Genaue Einstellung und die zu erreichenden Zahlen]
  B --> C[Saubere Umgebung, Daten und Checkpoints]
  C --> D[Lauf auf einem kleinen Ausschnitt]
  D --> E[Der eigentliche Lauf]
  E --> F{Braucht eine GPU oder Stunden?}
  F -- ja --> G[Experimente führt ihn aus und wartet]
  F -- nein --> H[Mit der Tabelle des Papers vergleichen]
  G --> H
  H --> I[Bericht: REPRODUCTION.md]
```

1. Ein schnelles Modell ermittelt die genaue Einstellung (die Daten und den Split, das Modell und den Checkpoint, die Einstellungen) und die zu erreichenden Zahlen, wie sie gedruckt stehen.
2. Danach erledigt ein Agent die Arbeit so, wie es der Skill **reproduce-paper** vorgibt: eine saubere Umgebung, wie das Repository es vorsieht (venv, conda oder Docker), die Daten und Checkpoints, zuerst ein Lauf auf einem kleinen Ausschnitt, dann der eigentliche Lauf.
   - Jede Änderung, die er vornimmt, wird samt Begründung in einem Bericht festgehalten, `REPRODUCTION.md`, im Arbeitsordner.
3. Ein echter Lauf, der eine GPU oder Stunden braucht, geht an [Experimente](/guide/experiments), das auf freie GPUs wartet und das Protokoll und Log des Laufs aufbewahrt. Die App wartet auf das Ende ihrer Läufe, ohne eine Sitzung zu blockieren, dann liest ein Agent ihre Zahlen und schließt den Bericht ab.
4. Zuletzt wird jede Zahl neben die des Papers gestellt: Eine Abweichung von höchstens einem halben Punkt auf einer Skala von 0–100 (0,005 auf einer Skala von 0–1) gilt als reproduziert.

Ihre Ansicht hat drei Seiten:

- **War die Reproduktion erfolgreich?**: das Urteil, wie viele Zahlen nah dran waren, die benötigten Stunden und die vorgenommenen Korrekturen, das Repository, **Öffne den Ordner**, die Läufe in Experimente und **Erneut versuchen**, wenn es nicht reproduziert wurde.
  - Dann die Zahlen des Papers neben unseren mit der Differenz, die nahen in Grün, und die Einstellung, wie das Paper sie angibt.
- **Erforderlicher Aufwand**: jeder Schritt mit seinen Minuten sowie jede Änderung und Korrektur.
- **Bericht**: mit **Bericht kopieren**.

Es führt Code auf diesem Computer aus und kann Stunden dauern: Es hält sich an deine Grenzen, und wenn eine überschritten würde, hält es an und berichtet, was es hat. Code, den es nicht bekommt, oder Daten, die nicht öffentlich sind, benennt es offen.

### Papers beim Lesen hervorheben

Öffne das PDF eines Papers in Dateien und drücke **Hervorheben**: Wähle eine Passage aus oder ziehe einen Rahmen um eine Gleichung oder eine Abbildung, um sie in einer von vier Farben hervorzuheben und eine Notiz dazu zu schreiben.

- **Fragen** fragt einen Agenten nur zu diesem Teil („Was sagt diese Gleichung aus?“).
- **Notizen** listet alles auf, was du markiert hast, Seite für Seite.
- **In einem Projekt speichern** legt deine Hervorhebungen und Notizen als ein nach dem Paper benanntes Dokument im Wissen eines Projekts ab und hält es aktuell, damit die Sitzungen des Projekts sie finden.
- **Im PDF speichern** schreibt sie in die Datei, damit andere Apps sie nutzen können.

Siehe [PDFs lesen und hervorheben](/guide/files-git#read-and-highlight-a-pdf).

## Ein Paper vor dem Einreichen prüfen

Bevor ein Paper eingereicht wird, prüft der LaTeX-Editor es so, wie es das Büro der Konferenz und ihre Gutachter tun würden: die Referenzen, ob es dich verrät, die Seiten und Schriften, die Teile, die die Konferenz verlangt, und die Zahlen in den Tabellen. Öffne dein Paper (ein LaTeX-Dokument, unter den Dateien seines Projekts: die Details des Projekts → **Dateien**) und wähle **Werkzeuge → Vor dem Einreichen prüfen**.

![Das Fenster „Vor dem Einreichen prüfen“: die gewählte Konferenz und die Ergebnisse in Gruppen, jeweils markiert mit Erforderliche Korrektur, Prüfen oder Zu deiner Information](images/researchers-check.webp)

1. Wähle, wohin es geht: **ACL Rolling Review** (ein langes oder ein kurzes Paper; **EMNLP** und **NAACL** nehmen Paper darüber an), **SIGIR** (lang oder kurz), **CIKM**, **WSDM**, **TheWebConf**, **KDD**, **NeurIPS**, **ICLR**, **ICML**, **AAAI**, **Eine IEEE-Zeitschrift**, **Ein ACM-Journal** oder **Andere**, mit einem eigenen Seitenlimit und eigener **Anonyme Begutachtung**.
   - Eine Zeile darunter sagt, was die Konferenz verlangt: ihr Seitenlimit, was nicht darauf angerechnet wird, ob anonym begutachtet wird und welche Teile sie vorschreibt.
   - Konferenzen ändern ihre Regeln jedes Jahr, deshalb verweist die Zeile auch auf den Call for Papers.
   - Die Prüfung merkt sich die Konferenz für jedes Paper und wählt beim ersten Mal die, auf die der Stil des Papers selbst hindeutet.
2. **Überprüfen** setzt das Paper, liest sein PDF, schlägt seine Referenzen online nach und zeigt, was es findet, während es eintrifft.
   - Gesendet werden nur die Titel, DOIs und arXiv-IDs der Referenzen, und zwar an Crossref, arXiv, OpenAlex, Semantic Scholar und DBLP. Was die Dienste geantwortet haben, wird einige Tage gespeichert, und ein Dienst, der nicht geantwortet hat, wird unter den Ergebnissen genannt.
   - OpenAlex und Semantic Scholar beantworten Programme bereitwilliger mit einem eigenen kostenlosen Key: Füge ihn in [Keys](/apps/connected?tab=keys) als OPENALEX_API_KEY (für api.openalex.org) oder SEMANTIC_SCHOLAR_API_KEY (für api.semanticscholar.org) hinzu, dann verwendet die Prüfung ihn.

Die Ergebnisse kommen in fünf Gruppen, jedes Ergebnis ist markiert mit **Erforderliche Korrektur**, **Prüfen** oder **Zu deiner Information**:

- **Referenzen**: Keys, die zitiert werden, aber in keinem Eintrag des Literaturverzeichnisses stehen (oder mit anderer Groß- und Kleinschreibung als ihr Eintrag zitiert werden), Einträge, die nie zitiert werden, dasselbe Paper unter zwei Keys und Einträge ohne das, was ihre Art braucht (die Zeitschrift eines Artikels, der Tagungsband eines Papers, ein Jahr).
  - Jeder zitierte Eintrag wird über seine DOI, seine arXiv-ID oder sonst seinen Titel nachgeschlagen und mit dem verglichen, was die Dienste auflisten: sein Titel, seine Autoren, sein Jahr und wo er erschienen ist.
  - Für einen Preprint wird nach einer veröffentlichten Version gesucht, die Gutachter zu zitieren erwarten.
  - Bei einem Paper, das nirgends gefunden wird, heißt es, dass es vielleicht nicht existiert: Prüfe es selbst, denn auch die Dienste können etwas übersehen.
- **Anonymität**, wo anonym begutachtet wird:
  - deine Namen, wenn die Vorlage in ihrer endgültigen Version ist (die von ACL, NeurIPS, ICML, ICLR und acmart haben eine anonyme);
  - **\thanks**-Anmerkungen und ein Abschnitt mit Danksagungen;
  - Links, die dich oder dein Labor nennen könnten (dein eigenes Repository, eine persönliche Seite), und „unsere frühere Arbeit“ neben einem Zitat;
  - die Felder Author und Title des PDFs selbst.
- **Formatieren**: die Seiten, die auf das Limit angerechnet werden (bis dorthin, wo die Referenzen beginnen, oder ohne die Teile, die die Konferenz nicht zählt, wie ACLs Limitations), die Seiten der Referenzen und die Seiten insgesamt, wo die Konferenz sie begrenzt.
  - Type-3-Schriften und nicht eingebettete Schriften.
  - Änderungen an Rändern, Schriften und Abständen der Vorlage sowie negative **\vspace**s (als Hinweise: manche sind erlaubt).
  - Referenzen und Zitate, die als ?? erscheinen; Markierungen wie **TODO**, **XXX** und **\todo**; Zeilen, die weit in den Rand ragen; und die Fehler, wenn es sich nicht setzen lässt.
- **Benötigte Teile**: ein Abstract und das, was die Konferenz verlangt: ACLs Limitations-Abschnitt, die NeurIPS Paper Checklist (und ihre Antworten, die noch **\answerTODO** sind), ICMLs Impact Statement, ICLRs Erklärung zur KI-Nutzung, CIKMs GenAI-Offenlegung, IEEEs Index Terms, ACMs CCS concepts und Schlüsselwörter.
- **Zahlen**: siehe [Zahlen, die zu deinen Läufen passen](#numbers-that-match-your-runs).

Die Schaltfläche mit Datei und Zeile eines Ergebnisses zeigt es im Quelltext. Wo eine Änderung sicher ist, nimmt **Beheben** sie vor:

- **Der Eintrag**, wie ihn die Dienste auflisten, unter demselben Key, sodass deine Zitate unverändert bleiben (**Der Eintrag** zeigt ihn zuerst);
- die veröffentlichte Version eines Preprints und die auf ihre anonyme Version umgestellte Vorlage;
- die auskommentierten Danksagungen, das geleerte Author-Feld des PDFs und eine entfernte **\todo**-Notiz;
- die **Fettformatierung verschieben** und eine **Tabelle aktualisieren**.

Eine Korrektur ist eine Änderung im Editor wie jede andere: **Rückgängig machen** nimmt sie zurück, und **Speichern** behält sie als neue Version. Wo keine Änderung sicher ist, fragt **Agenten fragen** den Agenten neben dem Editor, mit dem Ergebnis in der Anfrage; **Agenten bitten, die Probleme zu beheben** bittet ihn um alle auf einmal.

**Als Kommentare hinzufügen** setzt die offenen Ergebnisse an ihre Textstellen als Kommentare des Dokuments (siehe [LaTeX-Dokumente](/guide/library#latex-documents)), sodass du, die Personen, mit denen du das Paper teilst, und Agenten jedes dort sehen, wo es hingehört; ein Agent, der die Kommentare beantworten soll, behebt sie und markiert sie als erledigt. Überprüfe erneut, und es sagt, wie viele seit der letzten Prüfung behoben sind, wie viele übrig sind und wie viele neu sind; **Als Kommentare hinzufügen** markiert dann die Kommentare der behobenen als erledigt.

Agenten führen dieselbe Prüfung für ein Paper aus, das du behalten hast, oder für ein LaTeX-Projekt von dir: „Prüfe mein Paper für ACL, bevor ich es einreiche.“

### Zahlen, die zu deinen Läufen passen

Die Prüfung liest jede Tabelle des Papers, Zahl für Zahl:

- **Fett beim besten Wert.** In jeder Spalte sollte Fettdruck den besten Wert markieren.
  - Welche Richtung besser ist, ergibt sich aus der Kopfzeile der Spalte: Loss, Fehler, Latenz oder Perplexity niedriger; Accuracy, F1, nDCG oder BLEU höher; ein Pfeil (↓ oder ↑) sagt es ausdrücklich.
  - Wo die Kopfzeile es nicht sagt, gilt höher als besser, und das Ergebnis weist darauf hin.
  - Fett beim besten Wert jedes Zeilenblocks (zwischen zwei Linien), Gleichstände und Tabellen mit ihren Metriken in Zeilen sind in Ordnung. **Fettformatierung verschieben** setzt es auf den besten Wert.
- **Tabellen aus Experimenten.** Eine Tabelle, die du aus [Experimenten](/experiments) in das Paper übernimmst (**Tabelle erstellen**, dann **In ein LaTeX-Dokument einfügen**), hat darüber eine Zeile `% hydor:table …`.
  - Die Prüfung berechnet sie aus ihren Läufen in ihrem heutigen Stand neu und meldet jede Zahl, die sich seitdem geändert hat, sowie Signifikanzmarkierungen, die hinzugekommen oder weggefallen sind.
  - **Tabelle aktualisieren** fügt die neue ein.
- **Die übrigen Tabellen.** Ihre Zahlen werden in den abgeschlossenen Läufen des Projekts des Papers (oder seines Ordners) gesucht, so gerundet, wie die Tabelle rundet, und als Prozentwerte. Wie viele gefunden wurden, wird zu deiner Information gesagt, nie als Problem: Eine Zahl kann aus einem anderen Paper stammen oder aus einem Lauf, der anderswo gemacht wurde.
- **In den Antworten eines Agenten.** Die Zahlen, die ein Agent zu deinen Läufen nennt, werden genauso geprüft, wie du sie liest: Jede Zahl, die er aus dem Eintrag eines Laufs oder eines Scores gelesen hat, ist unterstrichen und verlinkt auf diesen Lauf, und eine Dezimalzahl, die in keinem Eintrag steht, wird neben einer Metrik, die einen hat, mit einem blassen **?** markiert. Wie das funktioniert, steht im Thema Experimente.

### Das arXiv-Paket

**Exportieren → arXiv-Paket (.zip)** oben in einem geöffneten LaTeX-Dokument (auf dem Smartphone **Mehr** (⋯) → **Herunterladen als**) erstellt eine .zip-Datei des gespeicherten Papers zum Hochladen auf arXiv, das den Quelltext so veröffentlicht, wie du ihn sendest. Was es tun wird, ist angehakt:

- **Kommentare entfernen**, und zwar sicher: `\%` bleibt, ebenso das, was TeX unverändert übernimmt (verbatim-Text, Listings, **\verb**, die Adressen von **\url** und **\href**). `\begin{comment}`-Blöcke verschwinden, und mit **Auch \iffalse … \fi-Blöcke entfernen** auch diese.
- **Nur die Dateien, die das Paper verwendet**: die Bilder, die **\includegraphics** zeigt, die Dateien, die es einliest, seine eigenen Stile und Klassen.
- **.bbl hinzufügen und .bib weglassen**: das Literaturverzeichnis, wie es hier gesetzt wurde und wie arXiv es verwendet. Nimm den Haken heraus, um die .bib zu senden und arXiv BibTeX ausführen zu lassen.
- **Dateien aus \input und \include in main.tex einfügen** und **\pdfoutput=1 an den Anfang setzen** (arXivs alte Art, pdfLaTeX anzufordern), wenn du sie ankreuzt.

Namen mit Leerzeichen bekommen Bindestriche, und der Quelltext wird entsprechend angepasst. **Paket erstellen** setzt das Paket so, wie es ist, in derselben Sandbox wie jedes Dokument, um zu prüfen, dass es sich bauen lässt, und lädt es herunter.

Der Dialog sagt, was darin enthalten ist, was weggelassen oder umbenannt wurde, wie es sich gesetzt hat, seine Größe im Vergleich zu arXivs Limit von 50 MB und welchen Prozessor du auf arXiv wählen sollst. Er merkt sich deine Auswahl.

### Veröffentlichungsreif, eine andere Vorlage und dein Paper in den Apps

**Werkzeuge → Dein Paper** enthält den Rest:

- **Für die Veröffentlichung vorbereiten** bittet den Agenten neben dem Editor um die endgültige Version, geschrieben nach den Regeln der Konferenz: die endgültige Version der Vorlage, die Autoren und ihre Zugehörigkeiten wieder da, die Danksagungen wieder da, der Copyright- oder Rechteblock, was die endgültige Version hinzufügt, und ihr Seitenlimit.
  - Gib ihm die Autoren, ihre Zugehörigkeiten und die Danksagungen, falls sie nicht im Quelltext stehen.
- **Zu einer anderen Vorlage wechseln** bittet den Agenten, das Paper in die Vorlage einer anderen Konferenz zu übertragen (oder in Springers LNCS, die von Elsevier oder einen einfachen Artikel), als Version zur Begutachtung oder als endgültige Version, wobei Text, Abbildungen, Tabellen und Referenzen erhalten bleiben.
- **arXiv-Paket (.zip)**, wie oben.
- **Wie bei einer Begutachtung prüfen**, **Auf Gutachten antworten** und **Vortrag, Poster und Thread erstellen** öffnen diese Apps mit deinem ausgefüllten Paper (sein PDF, oder für den Vortrag der Ordner seiner Quellen): siehe [Dein Paper begutachten, beantworten und präsentieren](#review-answer-and-present-your-paper).

Was noch nicht gespeichert ist, wird zuerst gespeichert, sodass jede dieser Funktionen das Paper so erhält, wie du es siehst.

## Beweise: mit Lean prüfen

[Lean](https://lean-lang.org) ist ein Beweisprüfer: ein Programm, das einen in seiner eigenen Sprache geschriebenen Beweis liest und ihn nur akzeptiert, wenn jeder Schritt folgt. Ein Beweis, den es akzeptiert, ist also korrekt. Agenten schreiben Beweise in Worten, die sich gut lesen und trotzdem falsch sind; mit Lean können sie sie prüfen.

![Einstellungen → Allgemein → Lean (Beweisprüfer): was es tut, seine Größe und der Button „Einrichten“](images/researchers-lean.webp)

### Einrichten

**Einrichten** musst du nur einmal, unter [Einstellungen → Allgemein → Lean (Beweisprüfer)](/settings?s=general&find=Lean%20%28proof%20checker%29):

| Schritt | Download | Auf deinem Computer | Hinweise |
| --- | --- | --- | --- |
| **Einrichten** | ca. 620 MB | ca. 3 GB | Wenn du ein eigenes Lean hast, wird deins verwendet und nie verändert. |
| **Mathlib hinzufügen** | ca. 600 MB | ca. 8 GB entpackt (ca. 11 GB mit Lean selbst) | 10 GB müssen frei sein; es dauert einige Minuten und braucht Git. |

Die meiste echte Mathematik braucht **Mathlib**, die große Bibliothek von Lean.

- Eine Datei zu prüfen, die ganz Mathlib importiert, dauert einige Sekunden (beim ersten Mal nach dem Start deines Computers etwa eine halbe Minute), ein Urteil etwa dreimal so lange.
  - Während der Prüfung belegt sie 6 bis 8 GB Arbeitsspeicher, größtenteils für Mathlibs eigene Dateien.
  - Eine Datei, die nur die Teile importiert, die sie braucht, ist deutlich leichter.
- **Entfernen** im Menü der Zeile nimmt weg, was die App hinzugefügt hat.
- Ein eigenes Lean-Projekt, das Mathlib verwendet, behält wie üblich seine eigene Kopie: Die Kopie, die die App hinzufügt, ist für einzelne Dateien und Schnipsel gedacht.
  - Hole die Kopie eines Projekts einmal mit `lake exe cache get` in dessen Ordner (etwa 8 GB mehr pro Projekt).
  - Bis dahin führt die App darin nichts aus und sagt das auch, statt die Kopie ungefragt herunterzuladen oder Mathlib stundenlang aus dem Quellcode zu bauen.
- Ein Agent, der feststellt, dass Lean fehlt, fragt dich auf einer Karte und nennt dabei die Größe, bevor etwas heruntergeladen wird.
- Ein Projekt, das eine andere Version von Lean verlangt, lädt diese Version beim ersten Mal herunter.

### Was Agenten damit tun

Agenten prüfen einen Beweis, während sie ihn schreiben, durchsuchen die Bibliotheken von Lean nach bereits Bewiesenem und geben ein Urteil ab.

- **Die Suche** läuft über [Loogle](https://loogle.lean-lang.org) für Namen und Muster und [LeanSearch](https://leansearch.net) für gewöhnliche Wörter. Das sind zwei öffentliche Dienste, deshalb verlässt das, wonach Agenten suchen, deinen Computer; eine [vertrauliche Sitzung](/guide/sessions#keep-a-session-confidential) prüft Beweise, sucht aber nicht.
- **Jedes Ergebnis** verlinkt auf die Seite des Lemmas in der Dokumentation von Mathlib.
- **Bevor ein Agent auf einem Lemma aufbaut**, kann er prüfen, ob sein Name im Lean und Mathlib auf deinem Computer vorhanden ist (das dauert einige Sekunden und braucht Mathlib), denn die Dienste kennen ein neueres Mathlib.
- **Eine Lean-Datei zu prüfen führt den darin geschriebenen Code aus**, deshalb geschieht das nie im Plan-Modus.
  - Wo der Agent dich vor dem Ausführen eines Befehls fragen würde, läuft die Prüfung in einer Sandbox, die sie auf den Ordner der Sitzung und ohne Netzwerk beschränkt.
  - Auf einem Computer ohne Sandbox wirst du vorher gefragt.

### Zuerst wird die Aussage vereinbart

Lean kann nur sagen, dass ein Beweis zur Aussage passt, so wie sie geschrieben ist, und eine in Lean geschriebene Aussage kann von dem abweichen, was du gemeint hast (eine ganze Zahl, wo du eine reelle meintest, „kleiner als“ statt „höchstens“, eine Annahme, die nie erfüllt sein kann).

```mermaid
flowchart TD
  A[Du bittest um einen Beweis] --> B[Der Agent schreibt die Aussage in Lean]
  B --> C[Er sagt sie in gewöhnlicher Mathematik zurück und listet die Unterschiede auf]
  C --> D{Deine Antwort}
  D -- Nicht ganz --> B
  D -- Sie sagt, was ich meine --> E[Der Agent notiert den Pin der Aussage]
  E --> F[Er schreibt den Beweis und Lean prüft ihn]
  F --> G{Urteil}
  G -- Bewiesen --> H[Fertig: nichts ausgelassen]
  G -- Lücken benannt --> F
```

Bevor ein Agent etwas beweist, tut er also vier Dinge:

1. Er schreibt die Aussage in Lean.
2. Er sagt sie dir allein anhand des Lean-Textes in gewöhnlicher Mathematik zurück.
3. Er listet auf, wie sie von dem abweicht, worum du gebeten hast.
4. Er wartet, bis du mit **Sie sagt, was ich meine** oder **Nicht ganz** antwortest.

Eine vereinbarte Aussage ändert er nicht, ohne erneut zu fragen.

### Das Urteil und sein Pin

**Das Urteil** ist eines von zwei:

- **Bewiesen**: Die Datei lässt sich ohne Fehler bauen, nichts ist ausgelassen, jeder Satz stützt sich nur auf die drei Standardannahmen von Lean, und der Kernprüfer von Lean akzeptiert jeden Schritt.
- **Bewiesen bis auf benannte Lücken.** Ein **sorry** ist Leans Wort für „Beweis ausgelassen“: Eine Datei mit einem solchen kann trotzdem kompilieren, aber nichts davon ist bisher bewiesen.

**Was bewiesen wurde, und sein Pin.** Das Urteil zeigt außerdem, was jeder Satz aussagt, so wie Lean ihn liest (jede Zahl mit ihrem Typ, damit eine ganze Zahl nicht als reelle durchgeht), und die eigenen Definitionen von dir, auf denen die Aussage beruht.

Dazu gehört ein **Pin**: zwölf Buchstaben und Ziffern, die aus der Aussage berechnet werden.

- Der Pin bleibt gleich, egal wie der Beweis geschrieben ist, wie die Datei aufgebaut ist und wie die Variablen heißen.
- Er ändert sich, wenn sich die Aussage ändert (eine Annahme kommt hinzu, eine Schranke wird gelockert, eine Folgerung wird abgeschwächt) oder wenn eine dieser Definitionen etwas anderes besagt.
- Sobald du eine Aussage vereinbart hast, notiert der Agent ihren Pin und prüft den Beweis dagegen, sodass eine nachträglich geänderte Aussage durchfällt, auch wenn die neue bewiesen ist.
- Das Urteil kann trotzdem nicht sagen, ob die Aussage die ist, die du gemeint hast: Das vereinbarst du.
- Ein neueres Lean oder Mathlib liest denselben Text eventuell etwas anders und ergibt einen anderen Pin.

### Als Prüfung eines Ziels

Jede Sitzung hat einen Befehl für dasselbe Urteil: **leancheck**. Lege ein [Ziel](/guide/goals) fest, dessen Befehlsprüfung `leancheck Proofs/Main.lean --theorem main_theorem@3fa2c1d9ab12` lautet (der Name des Satzes, dann **@** und der Pin der vereinbarten Aussage), und der Agent arbeitet weiter, bis diese Aussage bewiesen ist.

- Bei einem Namen allein (`--theorem main_theorem`) wird der Satz dieses Namens geprüft, was auch immer er aussagt, und ohne `--theorem` jeder Satz der Datei.
- Mit `--allow-sorry`, das einen unfertigen Beweis durchlässt, wird ein Satz, der noch eine Lücke hat, als **Lücke** angezeigt, nie als **ok**.

Der Befehl endet mit einem Code:

| Code | Bedeutung |
| --- | --- |
| 0 | Verifiziert |
| 1 | Nicht verifiziert |
| 2 | Die Anfrage ist falsch: keine solche Datei oder kein solcher Satz, ein falsch geschriebener Pin |
| 3 | Eine Aussage ist nicht mehr die angeheftete |

### Im LaTeX-Editor

Drei Einträge unter **Werkzeuge** bitten den Agenten neben dem Editor um eine Aufgabe. Alle drei setzen die Anfrage nur ins Eingabefeld: Du liest sie und sendest sie ab.

- **Werkzeuge → Beweis prüfen…** bittet ihn, den Beweis an der Cursorposition (oder die markierten Zeilen) durchzugehen und Lücke für Lücke mit Zeilennummern zu berichten: ob er wie geschrieben gilt, gilt, sobald die Lücken gefüllt sind, oder scheitert.
- **Werkzeuge → In Lean formalisieren…** bittet ihn, diesen Satz in Lean zu formulieren und die Aussage mit dir zu vereinbaren, bevor er sie beweist.
- **Werkzeuge → Vermutung untersuchen…** bittet ihn, die dortige Behauptung zu untersuchen (siehe unten).

Einen Beweis in Worten zu prüfen braucht kein Lean.

### Eine Vermutung untersuchen

Wenn du in der Mathematik eine Vermutung, ein Muster oder eine Behauptung hast und wissen willst, ob sie deine Zeit wert ist, nutze **Werkzeuge → Vermutung untersuchen…** oder frage in einer beliebigen Sitzung. Der Agent:

1. Formuliert die Aussage exakt.
2. Sucht ein Gegenbeispiel: zuerst die Randfälle, dann eine Computersuche über einen genannten Bereich, in exakter Arithmetik.
3. Berechnet die kleinen Fälle, schlägt die Zahlen nach und prüft, ob es schon gemacht wurde.

Er endet mit einer von drei Antworten: falsch, mit einem Gegenbeispiel; bekannt, mit Fundstelle; oder soweit er das beurteilen kann offen, mit dem Bereich, in dem sie gilt. Kleine Fälle beweisen nie etwas, und er sagt das auch.

Folgen ganzer Zahlen schlägt er in der [OEIS](https://oeis.org) nach, der Online-Enzyklopädie der ganzzahligen Folgen, mit dem Werkzeug oeis_lookup. Was nachgeschlagen wird, wird an oeis.org gesendet (eine vertrauliche Sitzung hat dieses Werkzeug nicht), und eine Übereinstimmung bei einigen Gliedern ist nur ein Hinweis. Das braucht kein Lean.

### Ein Board mit Lemmata

Bei einer Kette von Ergebnissen, etwa den Lemmata eines Abschnitts in einem Paper, vereinbart der Agent zuerst jede Aussage mit dir und heftet jede an, schreibt alle in Lean mit ausgelassenen Beweisen und führt im Projekt ein Board: jedes Ergebnis, sein Pin, worauf es beruht und wo es steht.

Dann beweist er sie, beginnend mit denen, die auf keinem anderen beruhen, oder, wenn du sie nebeneinander erledigt haben willst, verteilt er sie als [Kampagne](/guide/engineering#campaigns-a-big-change-in-many-parts), ein Ergebnis pro Teil. Das Ganze gilt erst als bewiesen, wenn jedes bewiesen ist und keine Lücke bleibt.

## Dein Paper begutachten lassen, beantworten und präsentieren

Vier fertige Apps unter **Schreiben** auf [der Apps-Seite](/apps) helfen dir bei deinem eigenen Paper:

- Der **Begutachtung simulieren** begutachtet deinen Entwurf so, wie es die Gutachter einer Konferenz oder Zeitschrift tun würden.
- Der **Rebuttal erstellen** entwirft deine Antwort auf die Gutachten, die du bekommen hast.
- **Vortrag, Poster und Thread aus einem Paper** erstellt das, womit du dein Paper präsentierst.
- Der **Abbildungen optimieren** macht seine Plots druckreif.

Die ersten drei lesen dein Paper aus einem PDF, einer .tex-Datei oder dem Ordner eines LaTeX-Projekts auf diesem Computer, aus einem Link oder aus einem LaTeX-Dokument, das du behalten hast (füge dessen Adresse ein); mit **Oder hochladen** lädst du stattdessen ein PDF hoch.

### Begutachtung simulieren

[Die Begutachtung simulieren](/apps/t/reviewer-simulator) begutachtet deinen Entwurf, bevor es die echten Gutachter tun, auf dem Gutachtenformular und mit den Bewertungen der jeweiligen Konferenz oder Zeitschrift, und listet auf, was sie wahrscheinlich verlangen werden, die gefährlichsten Punkte zuerst.

![Das Formular der Begutachtungssimulation: dein Paper, die Konferenz oder Zeitschrift, die Anzahl der Gutachter und die gewünschten Schwerpunkte](images/researchers-reviewer.webp)

- **Dein Paper**.
- **Konferenz oder Zeitschrift**: **ACL Rolling Review**, **SIGIR**, **NeurIPS**, **ICLR**, **ICML**, **KDD**, **CIKM**, **WSDM**, **TheWebConf**, **Eine Fachzeitschrift** oder **Andere**, jeweils mit ihrem Formular, Stand 2025.
- **Anzahl der Gutachter**: 1 bis 5; 3, solange du es nicht änderst.
- **Gewünschte Schwerpunkte**.

Deine zuletzt gewählte Konferenz oder Zeitschrift ist beim nächsten Mal wieder voreingestellt. Ein Paper, das sich nicht lesen lässt (keine offene Kopie, ein PDF ohne Text), stoppt den Lauf sofort und sagt dir das, zusammen mit den anderen Wegen, es anzugeben: sein PDF mit **Oder hochladen**, den Pfad seiner .tex-Datei oder seines LaTeX-Ordners oder seine arXiv-ID oder einen Link.

Die App setzt die Gutachter ein, jeden mit einem eigenen Blickwinkel, und jeder füllt parallel das Formular der Konferenz oder Zeitschrift aus:

1. Der Experte für die Methode.
2. Der Experte für das Fachgebiet.
3. Ein skeptischer Empiriker.
4. Ein sorgfältiger Leser aus einem Nachbargebiet.
5. Ein Gutachter für Reproduzierbarkeit.

Dann schreibt ein Area Chair das Meta-Gutachten mit dem wahrscheinlichen Ergebnis, und die Schwächen werden danach geordnet, wie wahrscheinlich jede das Paper zu Fall bringt. Die Gutachten stammen von einem Modell: Sie finden Schwachstellen, bevor es echte Gutachter tun, und sind keine Prognose der Entscheidung.

Die Ansicht hat vier Seiten:

- **Die Gutachten**: die Konferenz oder Zeitschrift, das wahrscheinliche Ergebnis, die durchschnittliche Gesamtwertung, dann jedes Gutachten mit seinem Gutachter und Blickwinkel, den Bewertungen, der Zusammenfassung, den Stärken, den Schwächen und den Fragen.
- **Meta-Gutachten**: mit **Kopieren** und **Alle Gutachten kopieren**; dann **Mögliche Ursachen für ein Scheitern, die gefährlichsten zuerst**, jede Schwäche mit dem Grund, der Wahrscheinlichkeit und dem, was sie behebt.
- **Baselines und Ablationsstudien**: was Gutachter verlangen werden, warum und wie aufwendig es ist.
  - **Diese ausführen …** unter der Liste öffnet die Startseite mit einer Anfrage an einen Agenten, sie auszuführen. Dort wählst du den Ordner mit dem Code deines Papers und den Agenten, liest die Anfrage und sendest sie ab.
- **Vor dem Absenden**: eine Liste zum Abhaken und **Auf diese Gutachten antworten**, womit du den Rebuttal erstellen mit ihnen startest, um deine Erwiderung zu üben.

### Rebuttal erstellen

[Der Rebuttal erstellen](/apps/t/rebuttal-workbench) entwirft deine Antwort auf die Gutachten, die du bekommen hast, Punkt für Punkt und innerhalb der Grenze der Konferenz oder Zeitschrift.

- **Die Gutachten**: füge alle ein, jedes unter seinem Gutachter („Reviewer 1“, „R2“, bei OpenReview „Reviewer xYz1“ …).
- **Dein Paper** (oder **Oder hochladen**): optional, damit die Antworten auf seine Abschnitte verweisen können.
- **Die Grenze**: so, wie die Konferenz oder Zeitschrift sie festlegt, in Zeichen oder Wörtern, pro Gutachter, pro Punkt oder insgesamt („2.500 Zeichen pro Gutachter“, solange du es nicht änderst).
- **Ton**: **Höflich und bestimmt**, **Herzlich und dankbar** oder **Kurz und bündig**.
- Grenze und Ton beginnen mit dem, was du zuletzt angegeben hast.

Die App arbeitet in Schritten:

1. Sie teilt die Gutachten nach Gutachtern auf, zieht parallel die Punkte jedes Gutachtens heraus und fasst denselben Punkt zusammen, wenn mehrere Gutachter ihn angesprochen haben.
2. Sie ordnet die Punkte ein: falsch verstanden (dein Paper beantwortet es bereits), Experiment erforderlich, Erläuterung nötig (eine Klarstellung, eine Begründung, ein Literaturverweis) oder geringfügig.
3. Sie findet heraus, was dein Paper zu jedem Punkt sagt, entwirft jede Antwort innerhalb ihres Anteils an der Grenze und stellt die Erwiderung zusammen, gezählt gegen die Grenze.

Eine Antwort, die ein neues Ergebnis braucht, lässt [Platzhalter] zum Ausfüllen: Sie erfindet nie Ergebnisse.

Die Ansicht hat drei Seiten:

- **Angesprochene Punkte**: die Erwiderung in einer Zeile; **Alle Punkte**, **Falsch verstanden**, **Experiment erforderlich**, **Erläuterung nötig** und **Geringfügig** zeigen je eine Art. Jeder Punkt hat, wer ihn angesprochen hat, in dessen Worten, seine Entwurfsantwort, ihre Länge im Vergleich zu ihrem Anteil und **Kopieren**.
- **Zu tun**: die Experimente, die du ausführen musst, und die Änderungen, die du im Paper vornehmen musst, zum Abhaken. **Diese ausführen …** unter den Experimenten öffnet die Startseite mit einer Anfrage an einen Agenten, sie auszuführen. Du sendest sie ab, sobald du den Ordner mit dem Code deines Papers gewählt hast.
- **Vollständige Erwiderung**: die Antwort an jeden Gutachter im Vergleich zur Grenze und **Vollständige Erwiderung kopieren**.

### Vortrag, Poster und Thread aus einem Paper

[Vortrag, Poster und Thread aus einem Paper](/apps/t/paper-to-talk) erstellt das, womit du dein Paper präsentierst: Folien mit seinen echten Abbildungen und Gleichungen, mit Zeitangaben und dem, was du sagst; ein A0-Poster; Beiträge für X, Bluesky und LinkedIn; und eine Projektseite.

- **Dein Paper**: am besten der Ordner seines LaTeX-Projekts, wegen der Abbildungen; bei arXiv wird dafür der Quelltext geholt.
- **Länge des Vortrags in Minuten**: 15, solange du es nicht änderst.
- **Publikum**: **Forscher auf diesem Gebiet**, **Forscher in anderen Bereichen** oder **Ein allgemeines Publikum**.
- Was erstellt werden soll: **Folien**, **Ein A0-Poster**, **Ein Thread (X, Bluesky, LinkedIn)** und **Eine Projektseite**.
- **Projekt**: dein Projekt, in dem das Erstellte abgelegt wird.

Ein Paper, das sich nicht lesen lässt, stoppt den Lauf auf dieselbe Weise und sagt, wie du es anders angeben kannst. Die App plant den Vortrag (etwa eine Folie pro Minute, je eine Idee, vom Problem bis zur Kernaussage), und ein Programm verteilt die Minuten so, dass sie sich zur Länge des Vortrags summieren.

Dann erstellt sie parallel, was du angefragt hast:

- Die Folien, die du bearbeitest und aus den Dateien des Projekts präsentierst ([Folien](/guide/library#slides)).
- Das Poster als LaTeX-Dokument ([LaTeX-Dokumente](/guide/library#latex-documents)).
- Die Beiträge.
- Die Projektseite, fertig zum Veröffentlichen ([Eine Seite veröffentlichen](/guide/library#publish-a-page)).

Die Ansicht hat drei Seiten:

- **Was wurde gemacht**: die Kernaussage des Vortrags und ein Einstiegssatz, dann alles Erstellte, jeweils mit **Öffnen**.
- **Der Vortrag**: der Vortrag als ein Streifen, jede Folie so breit wie ihre Minuten, dann jede Folie mit ihren Minuten, ihrem Titel, ihren Punkten, ihrer Abbildung, ihrer Gleichung und dem, was du sagst.
- **Thread**: **X**, **Bluesky** und **LinkedIn** zeigen jeweils ihre nummerierten Beiträge, jeden mit **Kopieren**, und **Kopiere den Thread**; der eine Beitrag auf LinkedIn hat **Beitrag kopieren**.

### Abbildungen optimieren

[Der Abbildungen optimieren](/apps/t/figure-doctor) macht die Plots deines Papers druckreif: so breit wie die Spalte, in der Schrift des Papers, in Farben, die auch Farbenblinde unterscheiden können, gespeichert als Vektor-PDFs mit eingebetteten Schriften, alles mit einer einzigen Style-Datei.

- **Dein Plot-Code**: ein Skript, ein Notebook oder ein Ordner damit auf diesem Computer, erstellt mit matplotlib oder seaborn.
- **Die Vorlage der Konferenz oder Zeitschrift**: **ACL, EMNLP, NAACL**, **ACM (SIGIR, KDD, CIKM, WSDM, TheWebConf)**, **IEEE**, **ICML**, **NeurIPS, ICLR**, **Springer LNCS** oder **Sonstiges (Breite angeben)**. Sie, **Oder die Breite in Zoll** und **Die Schrift des Papers** beginnen mit deinen letzten Angaben.
- **Breite**: **Eine Spalte** oder **Beide Spalten**.
- **Oder die Breite in Zoll**: für eine andere Vorlage.
- **Die Schrift des Papers**: **Als Vorlage**, **Times New Roman**, **Computer Modern**, **Linux Libertine** oder **Helvetica**.

Ein Programm berechnet den Stil (die Breite in Zoll, die Schrift und ihre Größen, eine Palette für Farbenblinde), und ein Agent ändert deine Skripte an Ort und Stelle, nachdem er jedes davon daneben kopiert hat (name.orig.py) und ein Bild jeder Abbildung im bisherigen Zustand behalten hat.

Danach verwendet jedes Skript eine Style-Datei, `paper.mplstyle`, die daneben liegt; jede Abbildung wird als Vektor-PDF gespeichert und ihre Schriften werden geprüft: alle eingebettet, keine vom Typ Type 3, den viele Konferenzen und Zeitschriften ablehnen. Die App führt deine Skripte aus, daher braucht sie auf diesem Computer, was sie brauchen (Python, matplotlib und ihre Daten).

Die Ansicht hat drei Seiten:

- **Vorher und nachher**: die verwendete Größe, Schrift und Farben, dann jede Abbildung, wie sie war und wie sie jetzt ist, mit **PDF öffnen** und den Änderungen.
- **Style-Datei**: `paper.mplstyle`, mit **Kopieren** und der Anleitung, wie du sie verwendest.
- **Änderungen**: jede Änderung und was die Prüfung der Schriften ergeben hat.

Auch Agenten in deinen Sitzungen kennen diese Handwerke, durch Skills, die mit Hydor mitkommen (**peer-review**, **reproduce-paper** und **figures-for-papers**: siehe [Skills](/guide/skills)): Bitte einen von ihnen, ein Paper mit dir zu begutachten, einen einzelnen Gutachter zu beantworten oder eine einzelne Abbildung zu korrigieren, und er arbeitet auf dieselbe Weise.

## Die Arbeit deines Labors erledigen

Drei vorgefertigte Apps unter **Labor** auf der Seite [Apps](/apps) helfen bei der täglichen Arbeit eines Labors:

- **Anmerkungs-Workbench**: Daten annotieren und ein Modell anhand deiner Annotationen prüfen.
- **Forschungssprint**: eine Idee an deinem eigenen Code testen, von den Hypothesen bis zum Bericht.
- **Sweep-Planer**: die Einstellungen eines Modells optimieren.

Der Sprint und der Sweep führen ihre Jobs in [Experimente](/guide/experiments) aus. Dafür braucht es dort einen Computer (oder einen Cluster) mit GPUs. Im Tab **Forschung** eines Projekts siehst du, was sie und deine anderen Agenten über Nacht getan haben, was von dir gebraucht wird und wie sich der Score verändert hat (siehe [Forschung](/guide/projects#research)).

### Anmerkungs-Workbench

Bei der **Anmerkungs-Workbench** annotieren du und ein Modell dieselbe Stichprobe von Texten. So siehst du, wo ihr unterschiedlicher Meinung seid und wie weit man dem Modell bei den übrigen Texten vertrauen kann. Öffne sie unter **Apps** und fülle aus:

- **Die Labels**, durch Kommas getrennt: bis zu neun, jeweils eines für eine Taste von 1 bis 9.
- **Anweisungen zur Annotation**: deine Richtlinien in deinen eigenen Worten; das Modell annotiert ebenfalls danach.
- Die Texte, auf einem von drei Wegen:
  - **eine CSV- oder JSON-Zeilen-Datei**;
  - **Ein Hugging Face-Datensatz** über seinen Namen (wie stanfordnlp/imdb) oder seine Adresse, mit **Split**, wenn er mehrere hat (und seiner Konfiguration vor einem Schrägstrich, wie plain_text/test);
  - eingefügte Texte, einer pro Zeile.
- **Die Spalte mit dem Text** wird von selbst gefunden (eine namens text, review oder sentence, sonst die mit den längsten Texten): Nenne sie, wenn die Vermutung falsch ist.
- **Anzahl der zu annotierenden Texte**: zufällig ausgewählt, 100, wenn du nichts änderst, höchstens 1.000.

Die App liest die Texte (einen Datensatz über den Datasets-Server von Hugging Face, einige Seiten mit Zeilen von zufälligen Stellen), nimmt die Stichprobe in zufälliger Reihenfolge und lässt das Hilfsmodell sie jeweils zu zwanzig annotieren, jede mit einer kurzen Begründung. Auf der Seite des Laufs arbeitest du dann:

- **Beschriftung**: ein Text nach dem anderen, mit einer großen Schaltfläche für jedes Label.
  - Drücke eine davon oder ihre Taste (**1** bis **9**): Erst dann erscheint das Label des Modells in einer Zeile über dem nächsten Text (mit seiner Begründung, wenn ihr nicht einer Meinung seid), damit es dich nie beeinflusst.
  - **Vorerst überspringen** (**S**) schiebt einen Text ans Ende, **Ändern** (**Z**) nimmt den letzten zurück, und eine Notiz (**N**, um eine zu beginnen) bleibt bei ihrem Text.
  - Der Balken zeigt, wie weit du bist.
- **Meinungsverschiedenheiten**: jeder Text, den du und das Modell unterschiedlich annotiert habt, mit deinem Label und deinen Notizen neben dem Label und der Begründung des Modells. Mit **Erneut klassifizieren** schickst du ihn zurück zu **Beschriftung**.
- **Vereinbarung**: wie oft ihr dasselbe Label vergeben habt, Cohens κ und was der Zufall allein ergeben würde, und die Konfusionsmatrix: deine Labels an der Seite, die des Modells oben.
  - κ ist die Übereinstimmung über das hinaus, was der Zufall allein ergeben würde: 1 ist perfekt, 0 nicht besser als der Zufall, über 0,6 erheblich.
- **Exportieren**: **CSV** oder **JSON-Zeilen** lädt die Texte herunter, die du annotiert hast, jeweils mit deinem Label, dem des Modells und seiner Begründung sowie deinen Notizen. **Texte entfernen** löscht die Texte und Labels eines Satzes.
  - **Auf Hugging Face veröffentlichen** erstellt dort einen eigenen Datensatz (privat, außer du wählst **Jeder**), mit den Daten und einer Karte, die beschreibt, wie annotiert wurde, mit deinen Richtlinien und wie gut du und das Modell übereingestimmt habt.
  - Dafür braucht es einen Hugging Face-Token mit Schreibrechten: Die App kommt sonst ohne ihn aus, deshalb sagt sie es beim ersten Veröffentlichen. Trage ihn unter dem Formular der App ein (**Hugging Face-Token**, als optional markiert) oder unter **Apps → Verbundene Apps → Keys** als HF_TOKEN.

Jeder Satz ist ein eigener Lauf und behält seine Texte und deine Labels als Aufzeichnungen der App: Die Seite der App listet deine Sätze unter ihren neuesten Läufen auf, und jeder öffnet sich dort, wo du aufgehört hast.

### Forschungssprint

Der **Forschungssprint** führt eine Forschungsfrage durch einen kurzen Sprint an deinem eigenen Code, wobei du jeden Schritt genehmigst.

![Das Formular des Forschungssprints: die Frage, das Repository, was er wissen sollte, die GPU-Stunden und wie viele Hypothesen](images/researchers-sprint.webp)

Fülle aus:

- **Deine Forschungsfrage**.
- **Das Repository**: ein Git-Repository auf diesem Computer; es beginnt mit dem letzten, das du angegeben hast.
- **Was es wissen sollte**: die wichtige Metrik, die Baseline und ihre Zahlen, wie trainiert und ausgewertet wird, was nicht verändert werden darf.
- **Erlaubte GPU-Stunden**: 8, wenn du nichts änderst, für alle Ausführungen zusammen.
- **Wie viele Hypothesen**: eine bis fünf.

Was du unter „Über dich“ als **Worauf du etwas ausführen kannst** hinterlegt hast, geht an das Modell, das die Hypothesen vorschlägt, und an den Agenten, der die Ausführungen plant, damit sie zu deinem Computer passen. Dann:

1. Das Hilfsmodell schlägt aus deiner Frage und der README des Repositorys Hypothesen vor, jeweils mit dem, was sie stützen würde und was dagegen spräche, und dem Experiment, das sie testet. Jede wird dann auf frühere Arbeiten geprüft, so wie der Gap finder seine Ideen prüft, und die nächstliegende frühere Arbeit wird mitgegeben; eine, die schon bekannt ist, sagt das.
2. Wenn **Jeden Schritt genehmigen** angehakt ist (das ist es, solange du es nicht abwählst), wartet der Lauf auf dich: Behalte sie oder schreibe stattdessen die zu testenden, eine pro Zeile. Unter jeder Hypothese steht die nächstliegende gefundene frühere Arbeit. Die Frage erscheint auf der Seite des Laufs, in deinem Posteingang und als Benachrichtigung.
3. Ein Agent legt einen Worktree des Repositorys auf einem neuen Branch (sprint/…) neben deinem Checkout an, den er nie verändert. Dort schreibt er den Plan (SPRINT.md) und den Code, den die Ausführungen brauchen, committet sie und listet die Ausführungen auf: eine Baseline und die jeder Hypothese, mit Seeds. Solche, die über deine GPU-Stunden hinausgingen, werden weggelassen und genannt.
4. Er wartet noch einmal auf dich, bevor GPU-Zeit verbraucht wird: Starte die Ausführungen oder sage Nein, dann hält der Sprint dort an (der Plan und der Code bleiben auf dem Branch).
5. Experimente führt sie aus, mit dem Sprint markiert, und der Sprint wartet, bis alle beendet sind.
6. Eine Ergebnistabelle vergleicht jede Bedingung mit der Baseline, mit Signifikanz. Ein Agent analysiert die Ausführungen in einem Jupyter-Notebook, das in den Dateien des Projekts liegt, entscheidet jede Hypothese (gestützt, nicht gestützt oder unklar, mit ihrer Evidenz) und schreibt einen kurzen Bericht.
7. Jede Hypothese wird als eines der [Ergebnisse](/guide/memory#findings-what-was-tried-and-what-came-of-it) des Projekts behalten (gestützt, widerlegt, unklar oder offen, wenn sie nicht getestet wurde), mit ihren Ausführungen und dem Branch des Sprints als Beleg, damit spätere Sitzungen wissen, was versucht wurde.

Die Ansicht hat drei Seiten:

- **Der Sprint**: die Frage, wie es lief, sein Branch und jede Hypothese mit ihrem Urteil, ihrer Evidenz und der nächstliegenden Arbeit.
- **Ausführungen**: die Ergebnistabelle und jede Ausführung mit ihrer Metrik.
- **Bericht**: zum Lesen und Kopieren, mit **Notebook öffnen** und dem, was als Nächstes zu versuchen ist.

Wird er über die API oder einen Zeitplan ausgeführt, ist niemand da, der genehmigt, also läuft er ohne Pause durch.

### Sweep-Planer

Der **Sweep-Planer** plant einen Hyperparameter-Sweep eines Trainingsskripts innerhalb eines Budgets, startet ihn, stoppt schlechte Versuche frühzeitig und schreibt auf, was wichtig war. Fülle aus:

- **Das Skript oder der Befehl**.
- **App-Ordner**: er beginnt mit dem letzten, den du angegeben hast; was du unter „Über dich“ als **Worauf du etwas ausführen kannst** hinterlegt hast, geht an den Agenten, der den Sweep plant.
- **Die Metrik**: so, wie das Skript sie ausgibt oder schreibt (metric=value-Zeilen oder JSON), und **Optimierungsrichtung**.
- **Zu optimierende Parameter**: einer pro Zeile, mit den zu testenden Werten, etwa lr: 1e-4, 3e-4, 1e-3. Lass das Feld leer, damit sie aus dem Skript ermittelt werden.
- **Budget**: Ausführungen oder GPU-Stunden („20 Ausführungen“, „10 GPU-Stunden“).
- **Schlechte Versuche frühzeitig stoppen**.

Was geschieht:

- Ein Agent liest das Skript, ohne es auszuführen oder zu verändern: seine Argumente, wie lange ein Lauf dauert und wann sich ein schlechter Lauf zeigt. Er schlägt die zu testenden Einstellungen und Werte vor (deine, wenn du welche angegeben hast), und ein Programm passt sie dem Budget an: jede Kombination, wenn sie passen, sonst so viele Zufallsziehungen, wie es erlaubt.
- Mit **Plan zuerst prüfen** wartet der Lauf auf dich: Starte ihn so, wie er ist, oder schreibe Änderungen, eine Einstellung pro Zeile (lr: 3e-4, 1e-3 für andere Werte, drop dropout, um eine wegzulassen).
- Experimente führt den Sweep als ein Experiment aus; mit **Schlechte Versuche frühzeitig stoppen** wird ein Lauf, der deutlich schlechter ist als der bisher beste, gestoppt, um seine GPU-Zeit zu sparen.
- Wenn die Läufe beendet sind, ermittelt ein Programm den besten Lauf und wie viel jede Einstellung ausmachte (der Anteil an der Streuung der Metrik über die Läufe, den ihre Werte erklären), und das Hilfsmodell sagt, was das bedeutet und was als Nächstes zu versuchen ist.

Die Ansicht hat drei Seiten:

- **Ergebnisse**: die Einstellungen und die Metrik des besten Laufs, was gefunden wurde, was als Nächstes zu versuchen ist, und ein Balken für das Gewicht jeder Einstellung.
- **Nach Einstellung**: die Metrik für jeden Wert einer Einstellung, als Boxen.
- **Alle Läufe**.

## Berichte: deine Woche und dein Laborbuch

Zwei vorgefertigte Apps unter **Arbeit** auf der Seite [Apps](/apps) schreiben auf, was du getan hast, anhand dessen, was Hydor von deiner Arbeit weiß:

- Deine Sitzungen: die hier und die Claude-Code- und Codex-Sitzungen in VS Code oder einem Terminal, die Hydor liest.
- Deine Commits in den Git-Repositorys, in denen sie gearbeitet haben, und deine Läufe in Experimente.
- Was du erstellt oder behalten hast, und die Paper, die du in deiner Leseliste als gelesen markiert hast.

Sitzungen mit ausgeschaltetem Memory und vertrauliche Sitzungen bleiben außen vor, ebenso die Arbeit von Sitzungen, die Agenten für Teile einer Aufgabe starten (sie zählt zu ihrer übergeordneten Sitzung). Beide Apps öffnen sich auf einer eigenen Seite und können sich von selbst aktualisieren.

Berichte behandeln einen verlinkten Ordner und seinen tatsächlichen Ordner als dasselbe Projekt, einschließlich der Worktrees dieses Repositorys. Die ursprünglichen Arbeitsordnerpfade bleiben sichtbar.

### Wöchentlicher Fortschrittsbericht

Der **Wöchentlicher Fortschrittsbericht** macht aus deiner Woche ein Update für deine Betreuerin oder deinen Betreuer, dein Team oder eine Führungskraft: was erledigt wurde, Ergebnisse mit ihren Zahlen, Probleme und was dich blockiert, der Plan für nächste Woche und Fragen, die zu stellen sind.

![Die Seite des Wöchentlichen Fortschrittsberichts: die Zusammenfassung und die Zahlen der Woche, mit dem Erledigten, den Ergebnissen, Problemen und der nächsten Woche](images/researchers-weekly.webp)

Er öffnet sich auf einer eigenen Seite mit dem Bericht dieser Woche (die sieben Tage bis zu dem Tag, an dem er geschrieben wird): sein Titel und seine Zusammenfassung, die Woche in Zahlen, dann **Diese Woche erledigt**, **Ergebnisse**, **Probleme und Blocker**, **Nächste Woche** und **Fragen**.

- **Als Markdown kopieren** und **Als E-Mail kopieren** (eine Betreffzeile, dann eine kurze Nachricht, die so beginnt und endet, wie du es tun würdest) legen ihn in deine Zwischenablage; **Als Dokument speichern** behält ihn als Dokument, das du ändern und als Word oder PDF exportieren kannst.
- **Aktualisieren** schreibt den Bericht dieser Woche jetzt. **Früher** darunter listet die früheren Wochen auf, jede einen Klick entfernt.
- **Zahlen werden geprüft**: Jede Zahl im Bericht muss in dem stehen, was die App von deiner Woche gelesen hat (ein Ergebnis von 0,4312 kann als 0,431 oder 43,1 % geschrieben werden, ein Zuwachs als Differenz zweier gelesener Zahlen).
  - Steht eine Zahl nicht darin, wird das Modell noch einmal gefragt, und was dann immer noch nicht gefunden wird, erscheint unter der Statuskarte in der eingeklappten Zeile, etwa **1 Ding konnte nicht abgerufen werden**, mit **2 numbers not found in what it read: 0.83, 12%**.
  - Prüfe diese anhand deiner Läufe, bevor du ihn abschickst. Jahre, Daten und Zahlen bis zwölf werden nicht geprüft.
- **Einstellungen**, die Regler oben:
  - **Automatisch aktualisieren** (aus, bis du es einschaltest) schreibt jeden Freitag um 16:00 Uhr einen neuen; unter dem Schalter wählst du andere Tage (**Jeden Tag**, **An Wochentagen**, **Once a week on** einen Tag) und die Uhrzeit. Es ist eine [Geplante Aufgabe](/guide/tasks), daher listet sie auch [Einstellungen → Geplante Aufgaben](/settings?s=tasks) auf.
  - **Für wen es ist**: deine Betreuerin oder dein Betreuer, dein Team oder eine Führungskraft; er schreibt für sie.
  - **Projekte**: alle oder einige, nach Namen.
  - **Gewünschte Inhalte**: „nur Forschung, keine Kosten“.

### Laborbuch

Das **Laborbuch** führt für jeden Tag, an dem du gearbeitet hast, einen datierten Eintrag: was versucht wurde, was gefunden und entschieden wurde und was noch offen ist, mit Links zu den Sitzungen, Commits, Läufen, Dateien und behaltenen Elementen dieses Tages. Seine Einträge sind die eigenen Aufzeichnungen der App, getrennt vom [Memory](/guide/memory). Es öffnet sich auf einer eigenen Seite mit ihnen, die neuesten zuerst:

- **Notebook durchsuchen** findet Einträge anhand ihrer Wörter und dessen, was sie bedeuten (wenn die [Bedeutungssuche](/settings?s=memory&find=Search%20by%20meaning) eingeschaltet ist), die besten zuerst; **Alle Einträge** holt alle zurück.
- **Link kopieren** unter jedem Eintrag kopiert die Adresse seiner eigenen Seite, die den Eintrag so zeigt, wie er geschrieben wurde: zum Zitieren in einem Paper, einem Bericht oder einer Notiz.
- **Aktualisieren** schreibt den heutigen Eintrag jetzt, und **Früheren Tag nachtragen** einen Tag, den du verpasst hast. Ein erneut geschriebener Tag ersetzt seinen Eintrag; für einen Tag, an dem du nichts getan hast, gibt es keinen.
- **Einstellungen**: **Automatisch aktualisieren** (aus, bis du es einschaltest) schreibt den Eintrag des Tages jeden Abend um 21:00 Uhr, an den Tagen und zu der Uhrzeit, die du wählst; **Projekte** beschränkt ihn auf einige Projekte.
- **Zahlen werden geprüft**, wie im Wochenbericht: Zu einer Zahl, die nicht im Protokoll des Tages steht, wird noch einmal nachgefragt, und eine, die dann immer noch nicht gefunden wird, wird in der eingeklappten Zeile unter der Statuskarte des Laufs vermerkt, der den Eintrag geschrieben hat.
- **Deine Sprache**: Die Einträge sind deine eigenen Notizen, deshalb werden sie in der Sprache geschrieben, in der du Hydor benutzt. Der Wochenbericht nicht: Er geht an deine Betreuerin oder deinen Betreuer oder dein Team und bleibt in der Sprache deiner Arbeit.

## Einen Agenten fragen

- „Richte Paper radar so ein, dass es cs.IR und cs.CL verfolgt, mit Dense Retrieval und Query Performance Prediction als Themen, und lass es jeden Tag um 7:30 Uhr aktualisieren."
- „Was hat Paper radar heute für mich gefunden? Welche Paper betreffen mein Hydor-Projekt?"
- „Probiere die Idee dieses Papers an meinem Retriever aus und sag mir, ob sie hilft: 2004.12832."
- „Schalte Citation alerts für meine Paper ein (ich publiziere als Gerard Salton) und sag mir, wer „A vector space model for automatic indexing“ in letzter Zeit zitiert hat."
- „Füge SIGIR, ACL und EMNLP zu Deadline radar hinzu und erinnere mich 21, 7 und 2 Tage vor jeder Deadline."
- „Beobachte Hugging Face auf neue Reranker unter 1B Parametern mit Apache- oder MIT-Lizenz und führe auf jedem meine Auswertung aus: python eval.py --model {model} in ~/rerank-eval, ndcg@10, mein Bestwert ist 0,512."
- „Starte ein Living Related Work zu Learned Sparse Retrieval, ausgehend von SPLADE und ColBERT, und entwirf dessen Related-Work-Abschnitt."
- „Finde Lücken zwischen meinen Papern und den Arbeiten dieses Monats zu Conversational Search; ich habe eine GPU mit 24 GB."
- „Ist diese Idee neu: einen Dense Retriever mit einem Curriculum zu trainieren, das von kurzen zu langen Anfragen geht?"
- „Füge 2104.08663 und das ColBERT-Paper zu meiner Leseliste hinzu, im Projekt Dense retrieval."
- „Importiere ~/papers/refs.bib in meine Leseliste, mit dem Tag survey."
- „Synchronisiere meine Leseliste mit Zotero."
- „Welche Paper in meiner Leseliste sind für das Projekt Dense retrieval noch zu lesen?"
- „Erstelle eine Literaturmatrix der Paper mit dem Tag dense in meiner Leseliste, mit einer Spalte dafür, ob ihr Code veröffentlicht ist."
- „Reproduziere Tabelle 2 des BEIR-Papers, BM25 auf SciFact, in höchstens einer Stunde und ohne GPU."
- „Öffne Reproduce a paper, ausgefüllt für 2104.08663, aber führe es noch nicht aus."
- „Begutachte meinen Entwurf in ~/papers/draft so, wie es drei SIGIR-Gutachter tun würden, und sag mir, was ihn zu Fall bringen könnte."
- „Hier sind meine ARR-Gutachten: Entwirf eine Rebuttal-Antwort mit höchstens 2.500 Zeichen pro Gutachter."
- „Führe die Ablationen durch, die die Gutachter verlangt haben, und trage die Zahlen in eine Tabelle ein."
- „Erstelle aus meinem Paper in ~/papers/colbert einen 12-minütigen Vortrag, ein A0-Poster und einen Thread, im Projekt ColBERT."
- „Korrigiere die Diagramme in ~/papers/colbert/plots für ein ACL-Paper, eine Spalte breit, in Times."
- „Prüfe mein Paper für ACL, bevor ich es einreiche, und behebe, was sich gefahrlos beheben lässt."
- „Prüfe den Beweis von Lemma 2 in meinem Paper."
- „Formuliere diesen Satz in Lean und beweise ihn."
- „Stimmt das: Jede Zahl der Form n² + n + 41 ist eine Primzahl? Suche zuerst nach einem Gegenbeispiel."
- „Formalisiere die drei Lemmata aus Abschnitt 4 als Board und beweise sie der Reihe nach."
- „Setze ein Ziel: Proofs/Main.lean besteht leancheck für main_theorem, festgelegt auf die Aussage, auf die wir uns geeinigt haben."
- „Sind alle Referenzen in meinem LaTeX-Paper echt, mit den richtigen Autoren und Jahren? Korrigiere die, bei denen das nicht stimmt."
- „Führe die doppelten Einträge in der Bibliografie meines Papers zusammen und ergänze, was ihre DOIs hergeben."
- „Wurde ein Preprint, den mein Paper zitiert, inzwischen veröffentlicht? Zitiere die veröffentlichten Versionen."
- „Mache mein NeurIPS-Paper für das Review anonym: Namen, Links, Danksagungen, die eigenen Felder des PDFs."
- „Hält mein Paper das Seitenlimit von EMNLP ein? Wenn es darüber liegt, kürze es so, dass es passt."
- „Stimmen die Zahlen in meinen Ergebnistabellen noch mit meinen Läufen überein?"
- „Mein SIGIR-Paper wurde angenommen: Mache es camera-ready."
- „Übertrage mein Paper auf die ICLR-Vorlage, als Version für das Review."
- „Lade 200 Texte aus dem Sentiment-Teil von tweet_eval auf Hugging Face in die Annotation workbench, mit den Labels positiv, negativ und neutral und diesen Richtlinien: …"
- „Wie gut stimme ich mit dem Modell bei meinem neuesten Annotationsset überein? Welche Labels verwechseln wir am häufigsten?"
- „Führe einen Research Sprint dazu durch, ob ein Curriculum von kurzen zu langen Anfragen dem Retriever in ~/code/retriever hilft, mit 6 GPU-Stunden."
- „Plane einen Sweep über Lernrate und Batchgröße von ~/code/model/train.py innerhalb von 10 GPU-Stunden; ein niedrigerer val_loss ist besser."
- „Schalte meinen wöchentlichen Fortschrittsbericht ein: für meinen Betreuer, freitags um 15:00 Uhr, nur das Projekt Retriever."
- „Was habe ich letzte Woche zu Hard Negatives entschieden? Sieh in meinem Laborbuch nach."
- „Schreibe den Eintrag in meinem Laborbuch für letzten Dienstag."
- "Nimm die Arbeit im verlinkten Ordner meines Projekts und seinen Worktrees in meinen Wochenbericht auf."

- “Wo sehe ich die Paper hinter diesem Urteil?”
