# Recherche : articles, écriture et labo

Hydor vous aide dans le travail qui entoure la recherche : suivre l’actualité de votre domaine, lire et organiser des articles, vérifier un article avant sa soumission, répondre aux relectures et présenter vos travaux, ainsi que gérer les expériences et les rapports de votre labo.

L’essentiel se présente sous forme d’apps prêtes à l’emploi dans **Recherche**, **Écriture**, **Labo** et **Travail**, sur la page [Apps](/apps) ; les agents peuvent aussi les exécuter pour vous quand vous le demandez. Les vérifications d’un article se trouvent dans l’[éditeur LaTeX](/guide/library), et vos entraînements s’exécutent dans [Expériences](/guide/experiments). Vous relisez la soumission de quelqu’un d’autre ? Utilisez une [session confidentielle](/guide/sessions#keep-a-session-confidential).

![Les apps pour la recherche sur la page Apps](images/researchers.webp)

| Vous voulez | Aller à |
| --- | --- |
| Suivre les nouveaux articles, les citations, les modèles et les échéances | [Suivre l’actualité de votre domaine](#keep-up-with-your-field) |
| Conserver les articles que vous lisez, les comparer, vérifier leurs chiffres | [Lire et organiser des articles](#read-and-organise-papers) |
| Vérifier votre article avant sa soumission | [Vérifier un article avant de le soumettre](#check-a-paper-before-you-submit) |
| Vérifier une preuve ou une conjecture | [Preuves : les vérifier avec Lean](#proofs-checking-them-with-lean) |
| Simuler les relectures, y répondre, présenter l’article | [Relire, répondre et présenter votre article](#review-answer-and-present-your-paper) |
| Annoter des données, tester une idée, ajuster un modèle | [Mener le travail de votre labo](#run-your-labs-work) |
| Rédiger le bilan de votre semaine | [Rapports : votre semaine et votre cahier de labo](#reports-your-week-and-your-lab-notebook) |

## Suivre l’actualité de votre domaine

Six apps prêtes à l’emploi vous tiennent au courant de votre domaine. Elles se trouvent dans la page Apps, sous **Recherche** (ouvrez [Apps](/apps) et choisissez la pastille **Recherche**).

| App | Ce qu’elle vous apporte | Fonctionnement |
| --- | --- | --- |
| [Radar des articles](#paper-radar) | Les nouveaux articles de votre domaine, classés pour vous | Sa propre page, peut se mettre à jour chaque jour |
| [Alertes de citations](#citation-alerts) | Qui a cité vos articles | Sa propre page, peut se mettre à jour chaque jour |
| [Veille des nouveaux modèles](#new-model-watch) | Les nouveaux modèles Hugging Face qui battent le vôtre | Sa propre page, peut se mettre à jour chaque jour |
| [Radar des échéances](#deadline-radar) | Les échéances de vos conférences et revues sur une seule chronologie | Sa propre page, peut se mettre à jour chaque jour |
| [Travaux connexes évolutifs](#living-related-work) | Une page par sujet, qui s’enrichit à mesure que paraissent des articles | Sa propre page, peut se mettre à jour chaque jour |
| [Détecteur de lacunes](#gap-finder) | Des idées de projets, vérifiées par rapport aux travaux existants | S’exécute à la demande, avec un formulaire ; les agents peuvent l’exécuter pour vous dans n’importe quelle session |

### Où elles lisent, et les clés qui aident

Elles lisent des services ouverts, avec ménagement : arXiv, OpenAlex, Semantic Scholar, Hugging Face, ainsi que les listes d’échéances ccfddl et ai-deadlines sur GitHub.

- Hydor espace les appels à chaque service (trois secondes pour arXiv, une seconde pour Semantic Scholar) et réessaie quelques fois lorsqu’un service est momentanément occupé.
- Ce qui reste inaccessible apparaît sous l’exécution sous la forme d’une ligne que vous pouvez ouvrir (voir [Quand le web fait défaut à une étape](/guide/apps#when-the-web-lets-a-step-down)).

Aucune clé n’est nécessaire, mais deux sont utiles :

- **Clé d’API OpenAlex** : gratuite. Sans elle, OpenAlex n’est interrogé que deux fois au plus par mise à jour, sur un petit budget que partage tout votre réseau.
- **Clé d’API Semantic Scholar** : gratuite sur demande. Sans elle, Semantic Scholar est souvent occupé, et c’est OpenAlex qui répond à sa place, sans les phrases qui vous citent.

Saisissez-les dans les paramètres de l’app, les curseurs en haut de sa page, sous **Clés dont elle a besoin** : elles vont dans votre coffre, et seulement vers ces services.

### Ce que remplit « À propos de vous »

Ce que vous renseignez dans [À propos de vous](/settings?s=apps&find=About%20you) remplit à votre place les questions de ces apps, de sorte que vous ne le dites qu’une fois :

- **Vos domaines**, **Sujets que vous suivez**, **Conférences et revues que vous lisez**, **Vous en tant qu’auteur** et **Ce sur quoi vous pouvez exécuter**.
- Sur un formulaire, cela apparaît sous la forme d’une ligne discrète avec **Modifier**, et une app qui s’ouvre sur sa propre page y puise ses paramètres de départ (voir [Ce que les apps savent de vous](/guide/apps#what-apps-know-about-you)).

Ce que vous réglez dans la page propre d’une app y reste. Pour les autres apps, ce pour quoi « À propos de vous » n’a pas de place repart de votre dernière réponse : la conférence d’un formulaire de relecture, la limite et le ton d’une réponse aux relecteurs, les colonnes d’une matrice de littérature, un dépôt ou un dossier.

Lorsque les mots ne sont destinés qu’à vous, l’app les écrit dans votre langue :

- La ligne de **Radar des articles** sur chaque article, le résumé de chaque phrase citante dans **Alertes de citations**, les résumés de **Veille des nouveaux modèles** et les notes de **Radar des échéances** sur chaque appel.
- Les idées de **Détecteur de lacunes**, le magazine d’[Explorer](/guide/apps#explore) et les entrées du **Cahier de laboratoire**.
- Les types de citation, les verdicts, les tailles, les recherches et les noms d’articles et de conférences restent tels qu’ils sont écrits, afin que rien de ce qui les lit ne se casse.

Tout ce qui part vers d’autres personnes ou dans un article reste dans la langue de l’article : relectures, réponses aux relecteurs, sections de travaux connexes, matrices de littérature, diapositives, posters, fils de discussion, figures et rapport hebdomadaire.

### La page propre d’une app

Sur la page propre d’une app, **Mettre à jour** en haut en produit une nouvelle tout de suite, et les curseurs contiennent ses paramètres : **Mettre à jour automatiquement** (désactivé tant que vous ne l’activez pas), l’heure, et ses questions.

- Sous la page, **Plus tôt** liste les précédentes, chacune s’ouvrant telle qu’elle était.
- Avant la première, la page ne demande que ce dont l’app ne peut se passer (votre nom d’auteur, vos conférences et revues). **Créer la première** garde vos réponses comme paramètres.
- Dès qu’elle se met à jour chaque jour, Paramètres → Tâches planifiées la liste aussi (voir [Tâches planifiées](/guide/tasks)).

### Radar des articles

[Radar des articles](/apps/t/paper-radar) vous apporte chaque matin les nouveaux articles de votre domaine, classés selon ce sur quoi vous travaillez, chacun avec une ligne sur ce qu’il fait et sur ce qu’il vous apporte.

![La page Aujourd’hui de Radar des articles : les articles du jour sous le projet ou le sujet auquel chacun convient, avec Enregistrer, Citer, PDF, Approfondir et L’essayer sur mon code](images/researchers-radar.webp)

- **Ce qu’il lit** : les nouveaux articles d’arXiv dans les catégories que vous suivez (quelques centaines au plus, envoyés ces trois derniers jours, davantage après une interruption), ceux sur vos sujets, quel que soit le domaine, et ceux des personnes que vous suivez ; ceux d’OpenAlex sur vos sujets aussi (revues et actes de conférences).
  - Un article montré par une mise à jour précédente ne revient jamais ; un article trouvé mais classé sous le seuil peut revenir un autre jour.
- **Comment il classe** : par rapport à vos projets (leurs noms, descriptions et dernières sessions), à vos sujets et à votre profil.
  - Par le sens, avec le modèle d’embedding de votre ordinateur lorsque la [Recherche par le sens](/settings?s=memory&find=Search%20by%20meaning) est activée, sinon d’après leurs mots.
  - Les articles que vous enregistrez attirent le classement vers eux ; ceux que vous mettez de côté l’en éloignent. Les articles des personnes que vous suivez passent toujours en premier.
- **La page** : **Aujourd’hui**, les articles du jour sous le projet ou le sujet auquel chacun convient le mieux (choisissez-en un en haut, ou **Tout**).
  - Chaque carte indique où et quand l’article est paru, son titre (un lien vers lui), ses auteurs, ce qu’il fait en une phrase et pourquoi il vous concerne.
  - Ses boutons sont **☆ Enregistrer**, **Citer** (copie son BibTeX), **PDF**, **Approfondir** (un [rapport de recherche approfondie](/apps/t/deep-research) à son sujet, de quelques minutes), **L’essayer sur mon code** et **Pas pour moi** (il se replie, avec **Annuler**).
  - **Articles enregistrés** liste ce que vous avez enregistré, du plus récent au plus ancien, avec **Tout copier en BibTeX** et, pour chacun, **Citer**, **Ajouter à la liste de lecture**, **Approfondir**, **L’essayer sur mon code** et **Retirer**.
- **L’essayer sur mon code** confie à un agent la tâche d’essayer l’idée de l’article sur votre propre code et de mesurer si elle aide.
  - La page de démarrage s’ouvre avec la demande rédigée, mais non envoyée, dans le dossier que Research sprint ou Sweep planner a reçu en dernier : vous vérifiez le dossier et l’agent, vous relisez la demande et vous l’envoyez.
  - L’agent lit l’article (et son code) et regarde ce que votre projet a déjà essayé.
  - Il vous montre son plan et le nombre approximatif d’heures de GPU (ou précise qu’il s’exécute sur le CPU) et vous demande quelle voie suivre avant toute exécution.
  - Il compare avec votre code tel qu’il est sur la branche de départ (et avec le meilleur résultat de votre projet jusqu’ici).
  - Il tente d’expliquer un gain par autre chose avant de le tenir pour un gain, et vérifie qu’un changement sans gain a bien pris effet.
  - Il consigne ce qui en est sorti, y compris lorsque cela n’a pas aidé.
- **Ses paramètres** : **Domaines à suivre**, **Sujets**, **Personnes à suivre** et **Combien d’articles**. Laissés vides, il déduit les domaines et les sujets de votre profil et de vos projets.
  - **Domaines à suivre** : les catégories d’arXiv, par nom ou par code (Information Retrieval ou cs.IR, Computation and Language ou cs.CL). Un domaine qui n’est pas une catégorie est pris comme un sujet. Ils partent de **Vos domaines** dans « À propos de vous ».
  - **Sujets** : un par ligne ; depuis **Sujets que vous suivez**.
  - **Personnes à suivre** : une par ligne, telles que leurs articles impriment leurs noms.
  - **Combien d’articles** : 15 si vous ne changez rien, entre 5 et 40.

Une mise à jour pose au modèle d’appoint une ou deux questions rapides (ce que chaque article signifie pour vous) et prend une minute ou deux.

### Alertes de citations

[Alertes de citations](/apps/t/citation-alerts) vous dit qui a cité vos articles depuis son dernier passage, avec la phrase qui vous cite et si elle s’appuie sur votre travail, le compare ou le conteste.

- **La page** : **Nouveau**, les nouvelles citations, par article. Chacune indique :
  - comment elle vous cite : **s’appuie sur**, **compare avec**, **conteste** ou **mentionne**, déterminé d’après la phrase par le modèle d’appoint (affichez un seul type en haut) ;
  - la phrase, avec la mention de votre article repérée, et un mot sur ce qu’elle dit de votre travail ;
  - l’article citant (un lien), ses auteurs, où et quand, avec **Copier la phrase**.
- **Vos articles** liste vos articles avec leurs citations et le nombre de nouvelles.
- **Comment elle les trouve** : elle vous trouve sur Semantic Scholar (ou sur OpenAlex lorsque celui-ci est indisponible).
  - Elle utilise l’identifiant de « À propos de vous » si vous en avez donné un (un identifiant OpenAlex ou un ORCID), qui vous trouve exactement, là où un nom peut tomber sur un homonyme.
  - Elle prend vos articles qui ont des citations (les plus cités et les plus récents, trente par mise à jour) et demande qui a cité chacun récemment.
  - Les citations déjà vues sont conservées, de sorte que chaque mise à jour ne montre que les nouvelles ; la première fois, seules celles du dernier mois comptent comme nouvelles.
  - Un article citant sans phrase est un article que le service n’a pas lu en entier.
- **Lorsque Semantic Scholar est trop occupé** pour donner les phrases, OpenAlex dit qui vous a cité.
  - La page indique clairement au-dessus de la liste que les phrases n’ont pas pu être lues cette fois et qu’elles seront retentées à la prochaine mise à jour.
  - Ces citations restent à lire : la mise à jour suivante montre de nouveau chacune avec sa phrase dès que Semantic Scholar répond.
- **Ses paramètres** : **Vous, en tant qu’auteur** et **Seulement ces articles**.
  - **Vous, en tant qu’auteur** : votre nom tel que vos articles l’impriment, ou votre identifiant Semantic Scholar (des chiffres), votre identifiant OpenAlex (A et des chiffres) ou votre ORCID. Il part de **Vous en tant qu’auteur** dans « À propos de vous », et son identifiant est utilisé tant que le nom est toujours le vôtre.
  - **Seulement ces articles** : titres, DOI ou identifiants arXiv, un par ligne ; vide signifie tous les vôtres.

Une fois par semaine suffit à la plupart des gens : activez **Mettre à jour automatiquement**, ou demandez à un agent de la rendre hebdomadaire.

### Veille des nouveaux modèles

[Veille des nouveaux modèles](/apps/t/new-model-watch) surveille Hugging Face à la recherche de nouveaux modèles d’un type donné (rerankers, embedders et autres), les confronte à vos limites et exécute votre propre évaluation sur chacun, afin que vous n’entendiez parler que de ceux qui battent le vôtre.

- **Ce qu’elle examine** : les modèles les plus récents du type (avec les mots que vous donnez dans leurs noms), une fois qu’ils ont l’âge que vous avez indiqué (7 jours si vous ne changez rien) et assez de téléchargements à ce moment-là ; les huit plus téléchargés par mise à jour (les autres attendent la suivante).
  - Les copies d’un modèle dans un autre format (GGUF, ONNX, quantifié) sont écartées, sauf si vos mots les demandent.
  - Elle lit la page et la fiche de chaque modèle pour sa licence, sa taille et sa nature, et écarte ceux que vos licences ou votre taille excluent.
- **Votre évaluation** : donnez une commande avec `{model}` à l’endroit où va le nom du modèle (`python eval.py --model {model}`), son dossier, le score qu’elle affiche (`ndcg@10`), si plus haut ou plus bas est meilleur, et votre meilleur résultat jusqu’ici.
  - Chaque nouveau modèle qui vaut la peine d’être essayé s’exécute alors dans [Expériences](/experiments) (groupe « New-model watch », un GPU chacun, dans sa file), qui vous prévient lorsque l’un fait mieux que votre meilleur ; la mise à jour suivante lit le score de chaque exécution.
  - Sans commande, elle ne fait que lister les nouveaux modèles.
- **La page** : **Modèles**, chacun avec son état, ce que dit sa fiche, sa taille, sa licence, ses téléchargements et ses mentions « j’aime », et son score ; ceux qui battent votre meilleur passent en premier. **Votre évaluation** indique ce qui s’exécute, avec **Ouvrir Expériences**.

L’état d’un modèle est l’un de **nouveau**, **en cours d’évaluation**, **évalué**, **dépasse** votre meilleur, **non exécuté**, **ignoré** ou **trop récent**.

### Radar des échéances

[Radar des échéances](/apps/t/deadline-radar) place les échéances de vos conférences et revues sur une seule chronologie, dans votre fuseau horaire, vous rappelle avant chacune, et renvoie vers l’appel à communications, sa limite de pages et son modèle.

- **D’où viennent les dates** : de deux listes ouvertes sur GitHub, celles de ccfddl et d’ai-deadlines, réunies.
  - Une conférence qu’aucune des deux listes ne contient est cherchée sur le web : l’app recherche la prochaine échéance de la conférence, lit la meilleure page et fait noter au modèle d’appoint la date, son fuseau horaire, ainsi que le nom et l’année de la conférence.
  - Cette échéance indique qu’elle a été prise sur son site web, avec un lien vers la page, afin que vous puissiez la vérifier.
  - Seule une conférence que le web ne donne pas non plus est listée sous **Conférences** comme introuvable.
  - Chaque échéance est convertie du fuseau horaire que donne son appel (la plupart disent AoE, Anywhere on Earth, soit UTC−12) vers le vôtre, que l’app prend dans votre navigateur.
- **La page** : **Chronologie**, chaque échéance à venir avec :
  - son jour et son heure chez vous, ce qui est dû (tel que l’appel le donne) et le lieu de la conférence ;
  - la page de l’**Appel à communications** (celle qui a été trouvée, conservée d’une mise à jour à l’autre, sinon le site de la conférence), les liens du **Modèle** et sa limite de pages ;
  - le temps qu’il reste (au moment où vous regardez).
  - La prochaine échéance de résumé ou d’article de chaque conférence ressort.
  - Affichez une seule conférence en haut ; **Copier les échéances** les copie sous forme de lignes ; **Afficher les échéances passées** déplie celles des derniers mois.
  - **Conférences** montre chaque conférence en détail, son rang, sa prochaine échéance et son site, ainsi que les noms qu’aucune liste ne connaît.
- **Rappels** : chaque mise à jour vous envoie une notification pour les échéances aux jours que vous avez indiqués (14, 3 et 1 si vous ne changez rien), chaque rappel une seule fois, tous dans une seule notification. Activez **Mettre à jour automatiquement** pour qu’ils arrivent à temps.
- **Ses paramètres** : **Vos conférences et revues** et **Me le rappeler**.
  - **Vos conférences et revues** : telles que vous les dites, séparées par des virgules (SIGIR, ACL, EMNLP, NeurIPS, The Web Conference, KDD…). Elles partent de **Conférences et revues que vous lisez** dans « À propos de vous ».
  - **Me le rappeler** : les jours avant, séparés par des virgules ; vide signifie aucun rappel.
  - Pour trouver la limite de pages et le modèle de chaque appel, elle recherche l’appel une fois par conférence et le lit (le modèle d’appoint les note).

### Travaux connexes évolutifs

[Travaux connexes évolutifs](/apps/t/living-related-work) tient une page pour chacun de vos sujets, qui s’enrichit à mesure que paraissent des articles : chaque article est résumé, situé par rapport au sujet, regroupé par thèmes, les nouveaux étant signalés.

- **Comment il progresse** : la première fois, il prend les meilleurs articles d’arXiv sur chaque sujet et les plus récents de l’année écoulée, ainsi que les plus cités d’OpenAlex ; ensuite, ce qui est paru depuis.
  - Les articles qui citent vos articles de départ arrivent pour chaque sujet.
  - Le modèle d’appoint garde ceux qu’une section de travaux connexes devrait citer, résume chacun en une phrase, dit comment il se rattache (au sujet et à vos articles de départ) et le range dans un thème.
- **La page** : **Travaux connexes**, chaque sujet avec ses articles thème par thème, du plus récent au plus ancien, ceux que la dernière mise à jour a ajoutés étant marqués **Nouveau** (choisissez un sujet en haut).
  - Chaque article a sa clé de citation, **BibTeX** (copie son entrée), **L’essayer sur mon code** (comme dans Radar des articles) et **Sans rapport** (il quitte définitivement le sujet).
  - **Exporter le BibTeX** rassemble toutes les entrées du sujet à copier. **Nouveau cette fois** liste ce que la dernière mise à jour a ajouté.
- **Rédiger les travaux connexes** fait écrire au modèle d’appoint la section du sujet en LaTeX, un paragraphe par thème.
  - Il utilise jusqu’à environ 60 000 caractères de vos articles (les plus récents ; il indique combien il en a laissé de côté), avec des clés `\cite` tirées de vos articles (une clé qui n’en est aucune est retirée, et la page le signale).
  - Le résultat s’affiche avec **Copier le LaTeX** et **Copier le .bib** une fois terminé (quelques minutes ; cela continue si vous partez).
- **Ses paramètres** : **Sujets** (un par ligne), **Articles de départ** (titres, identifiants arXiv ou DOI, un par ligne) et **Le plus d’articles par sujet** (80 si vous ne changez rien).

### Détecteur de lacunes

[Détecteur de lacunes](/apps/t/gap-finder) croise vos articles avec ceux du mois dans un domaine pour proposer des idées de projets, vérifie pour chacune les travaux existants et la dimensionne selon la puissance de calcul dont vous disposez. Il s’exécute depuis son formulaire, ou un agent l’exécute pour vous dans une session.

![Le formulaire de Détecteur de lacunes : vos articles, le domaine, la puissance de calcul dont vous disposez et le nombre d’idées](images/researchers-gap.webp)

- **Ce que vous donnez** :
  - **Vos articles** : votre nom d’auteur, qui ramène vos articles les plus récents et les plus cités, ou leurs titres ou identifiants arXiv, un par ligne. Votre nom part de **Vous en tant qu’auteur** dans « À propos de vous », et l’ORCID ou l’identifiant OpenAlex qui l’accompagne vous trouve exactement tant que le nom est celui-là.
  - **Le domaine** : en mots, ou une catégorie arXiv (conversational search, cs.IR) ; plusieurs, séparés par des virgules, sont cherchés ensemble. Il part de **Vos domaines**.
  - **La puissance de calcul dont vous disposez** : un GPU de 24 Go si vous ne précisez rien ; elle part de **Ce sur quoi vous pouvez exécuter**.
  - **Combien d’idées** : 5.
- **Ce qu’elle fait** : elle lit vos articles et ceux du dernier mois dans le domaine, classe ceux du mois par rapport aux vôtres, et fait proposer par le modèle d’appoint des idées qui les croisent.
  - Chaque idée, trois à la fois, est ensuite vérifiée par rapport aux travaux existants : plusieurs recherches qui la trouveraient sous d’autres noms s’exécutent sur arXiv, OpenAlex et Semantic Scholar, et les travaux qui citent les articles les plus proches ou s’y rapportent sont ajoutés.
  - Le modèle d’appoint (le plus puissant) compare les plus proches à l’idée : **nouveau**, **en partie fait** ou **déjà fait**, avec l’article le plus proche. Une idée que la vérification n’a pas pu juger indique **non vérifié**, jamais nouveau.
  - Viennent ensuite la première expérience à mener, ce qu’elle demande sur votre puissance de calcul, et si elle **tient**, est **juste** ou est **trop grosse**.
- **La vue** : **Idées de recherche**, les nouvelles d’abord (affichez un seul verdict en haut), chacune avec **Ce qu’elle a croisé**, la raison de son verdict, le travail le plus proche (un lien), la première expérience et son coût.
  - **Le planifier** ouvre l’app Research sprint avec l’idée comme question ; **Approfondir** est un rapport de recherche approfondie sur les travaux proches ; **Copier** la copie.
  - **Ce qu’il a croisé** liste vos articles et ceux du mois qu’il a utilisés.
- **La même vérification dans n’importe quelle session** : les agents l’utilisent sur toute idée ou tout résultat avant de la poursuivre ou de la déclarer nouvelle.
  - Elle prend jusqu’à deux minutes et s’affiche sous forme de carte, **Est-ce nouveau ?**, qui indique **Semble nouveau**, **En partie connu**, **Déjà connu** ou **Non évalué**, avec les articles les plus proches (chacun un lien vers sa source) et ce qui est pareil et ce qui diffère.
  - La carte repliée affiche l’idée évaluée avec son verdict. Ouvrez-la pour voir l’idée complète, le résumé et les articles.
  - Ne rien trouver n’est pas la preuve que c’est nouveau.
  - Les recherches vont vers ces trois services, donc les sessions confidentielles ne l’ont pas.

## Lire et organiser des articles

Trois apps prêtes à l’emploi, sous **Recherche** sur [la page Apps](/apps), vous aident avec les articles que vous lisez :

- La **Liste de lecture** les conserve.
- La **Matrice de littérature** en compare plusieurs dans une feuille de calcul.
- **Reproduire un article** vérifie que les chiffres d’un article tiennent en exécutant son code.

Ouvrez-les à cet endroit, ou demandez ce qu’elles font dans n’importe quelle session (« Ajoute 1706.03762 à ma liste de lecture »), et l’agent les exécute pour vous ([Faire exécuter une app par un agent](/guide/apps#have-an-agent-run-an-app-for-you)).

Elles trouvent un article quelle que soit la manière dont vous le donnez : un DOI, un identifiant arXiv, un lien (arXiv, celui d’un DOI, l’ACL Anthology, OpenReview, la page d’un éditeur ou un PDF), son titre, ou un PDF présent sur cet ordinateur. Elles ne lisent les articles qu’à partir de copies en accès libre (arXiv, les copies ouvertes que connaît OpenAlex, la page de l’article lui-même), jamais au-delà d’un accès payant : un article qui n’en a pas est lu à partir de son résumé, et l’app le signale.

### Liste de lecture

[La Liste de lecture](/apps/t/reading-list) s’ouvre sur vos articles plutôt que sur un formulaire : c’est un endroit où l’on travaille.

![La Liste de lecture : le nombre d’articles à lire, en cours de lecture et lus, la zone de recherche, et les articles avec leur statut](images/researchers-reading-list.webp)

- **Ajouter un article** : **+ Ajouter**, puis **L’article** (un DOI, un identifiant arXiv, un lien ou son titre) et, si vous le souhaitez, son **Projet**, ses **Étiquettes** (séparées par des virgules) et son **Statut**. **L’ajouter** le recherche et le conserve avec ses auteurs, son année, son lieu de publication, son résumé, des liens vers lui et vers un PDF en accès libre, et son entrée BibTeX.
  - Sur la page d’un article dans votre propre navigateur, la pastille **Article** l’ajoute aussi, avec son PDF (voir [Mode Article](/guide/web#paper-mode)).
  - Un article que vous avez déjà n’est pas ajouté une seconde fois (même DOI, même identifiant arXiv ou même titre) : ce qui lui manquait est complété, et vos notes, étiquettes et statut restent tels quels.
  - Un article que rien ne retrouve est conservé avec le titre que vous avez donné et une entrée construite à partir de celui-ci : vérifiez-le.
- **Trouver vos articles** : le haut de la page indique combien vous en avez à lire, en cours de lecture et lus (cliquez sur un nombre pour n’afficher que ceux-là), et dans combien de projets.
  - **Rechercher dans vos articles** les trouve par n’importe lequel de leurs mots, et **Tout**, **À lire**, **Lecture en cours** et **Lecture terminée** n’affichent qu’un seul statut.
  - Chaque article indique ses auteurs, son lieu de publication et son année, son projet et ses étiquettes (cliquez sur une étiquette pour n’afficher que ses articles ; son **✕** les affiche de nouveau tous), ainsi que **À lire**, **Lecture en cours** et **Lecture terminée**, pour changer son état : **Lecture terminée** note la date du jour.
- **La page propre à un article** : cliquez sur son titre.
  - Elle propose **Sa page** et **Le PDF** (ou **Ouvrir le PDF**, pour un PDF présent sur cet ordinateur), son état, son résumé, son projet et ses étiquettes (chacun avec **Enregistrer**), vos **Notes** (**Enregistrer les notes**), son BibTeX (**Copier le BibTeX**) et **Le retirer de la liste**.
  - **Le reproduire** ouvre [Reproduire un article](#reproduce-a-paper) avec l’article déjà renseigné.
- **Par projet** : chaque projet avec le nombre d’articles qu’il contient et le nombre que vous avez lus ; cliquez sur l’un d’eux pour afficher ses articles. Donnez le nom d’un de vos [projets](/guide/projects) et ses articles lui sont rattachés (ils le suivent quand vous le renommez), ou utilisez le nom que vous voulez.
- **Plus** propose trois choses :
  - **Importer un .bib** : collez-le, ou indiquez le chemin d’un fichier .bib sur cet ordinateur, avec un projet et des étiquettes pour les articles qu’il ajoute. Ceux que vous avez déjà sont complétés, les vôtres étant conservés.
  - **Exporter un .bib** : **Ceux affichés**, tels que votre recherche et vos filtres les montrent, ou **Tous** ; un fichier à télécharger, ou **Le copier**.
  - **Synchroniser avec Zotero** (ci-dessous).
- **Créer une matrice de littérature** : cochez des articles (la case à leur gauche), et une barre indique combien vous en avez choisi, avec **Créer une matrice de littérature**, qui démarre la [Matrice de littérature](#literature-matrix) avec eux, et **Effacer**.

Quand un agent ajoute un article pour vous, sa carte affiche **L’article** : l’article tel que la liste le contient maintenant, s’il était nouveau, **Ouvrir votre liste de lecture**, et son BibTeX à copier.

### Garder la liste synchronisée avec Zotero

**Plus** → **Synchroniser avec Zotero** → **Synchroniser maintenant** garde la liste et votre bibliothèque Zotero en phase.

1. La première fois, la page demande votre **Clé d’API Zotero** : **En obtenir une** ouvre la page des clés de Zotero, où vous en créez une qui peut lire votre bibliothèque (et y écrire, pour que des articles puissent aussi y aller).
   - Collez-la et appuyez sur **Enregistrer** : elle va dans votre coffre, pour Zotero uniquement ([Garder les clés dans le coffre](/guide/connections#keep-keys-in-the-vault)).
   - L’**ID utilisateur Zotero** peut rester vide : il est déduit de la clé (pour la bibliothèque d’un groupe, indiquez `groups/` suivi du numéro du groupe).
   - Appuyez ensuite de nouveau sur **Synchroniser maintenant**.
2. Ce qui se trouve dans Zotero est importé : les nouveaux articles sont ajoutés, et ceux que vous avez déjà sont complétés, rapprochés par DOI, identifiant arXiv ou titre. Les informations de Zotero l’emportent là où elles diffèrent, et votre statut, vos notes et votre projet restent les vôtres.
3. Les articles présents seulement ici vont dans Zotero, comme nouveaux éléments.

Chaque synchronisation après la première ne déplace que ce qui a changé depuis la précédente. Un article que vous supprimez dans Zotero reste ici, sans plus de lien, et n’y est jamais renvoyé. Une ligne en haut de vos articles indique quand la dernière synchronisation a eu lieu et ce qu’elle a fait (« 12 nouveaux depuis Zotero, 3 envoyés vers Zotero »), avec **Synchroniser à nouveau**.

### Matrice de littérature

[La Matrice de littérature](/apps/t/literature-matrix) lit plusieurs articles côte à côte et remplit une feuille de calcul : une ligne par article, une colonne par élément comparé, et dans chaque cellule ce que dit l’article, avec l’endroit où il le dit (sa page ou sa section).

- **Les articles** : un par ligne (trente au maximum), chacun étant un DOI, un identifiant arXiv, un lien, un titre ou un PDF présent sur cet ordinateur.
  - Ou depuis votre liste de lecture : une ligne telle que « ma liste de lecture, étiquette : dense » (ou un projet, ou un statut : « ma liste de lecture, à lire »).
  - **Créer une matrice de littérature** dans la Liste de lecture la remplit avec les articles que vous avez choisis.
- **Les colonnes** : une par ligne ; **Tâche**, **Données**, **Méthode**, **Métriques**, **Résultats** et **Limites** tant que vous ne les changez pas, puis celles que vous avez utilisées en dernier.
- **Projet** : le projet à vous dans lequel va sa feuille de calcul. Une ligne « ma liste de lecture » sans rien après prend alors les articles de ce projet.

Elle lit trois articles à la fois (l’article entier à partir d’une copie en accès libre, ou son résumé s’il n’y en a pas), fait remplir chaque ligne par un modèle rapide, rédige ce que disent les articles ensemble, et conserve la matrice sous forme de [feuille de calcul](/guide/library#spreadsheets) dans les fichiers du projet, avec une seconde feuille qui liste les articles.

Sa vue comporte trois pages :

- **La matrice** : combien d’articles elle a lus, **Ouvrir la feuille de calcul**, **Copier sous forme de tableau**, la matrice elle-même, et les articles qu’elle n’a pas pu lire et pourquoi.
  - **Une autre colonne** : nommez-en une, et **Le refaire avec** relance la matrice avec cette colonne en plus.
- **Articles** : chacun avec ce qu’il fait en une phrase, et la source à partir de laquelle il a été lu.
- **Entre les articles** : où ils s’accordent et divergent et ce qui reste ouvert, avec **Le copier**.

### Des articles pour appuyer une affirmation

En écrivant dans l’[éditeur LaTeX](/guide/library#latex-documents), sélectionnez une phrase qui nécessite une citation et choisissez **Insérer → Trouver une citation pour cela**. Le modèle d’appoint transforme l’affirmation en recherches dans OpenAlex et arXiv et lit les résumés de ce qu’elles trouvent.

- La boîte de dialogue liste les articles qui appuient l’affirmation, fortement ou en partie, chacun avec la raison en une ligne, ses auteurs, son année et son lieu de publication, et son résumé.
- **Citer** ajoute le BibTeX de l’article à votre bibliographie (l’entrée de doi.org ou d’arXiv, sous une clé qu’elle n’a pas déjà) et place le `\cite` après l’affirmation, un second `\cite` se joignant au premier.
- **Ajouter** se contente de l’ajouter.
- Seules l’affirmation et les mots qui l’entourent sont envoyés, jamais le reste de l’article.

Le même éditeur fait davantage pour votre article (voir [Documents LaTeX](/guide/library#latex-documents)) :

- Il relit votre article (**Outils → Relire avec l’IA**).
- Il réécrit les mots que vous sélectionnez en conservant chaque commande, formule, `\cite` et `\ref` (**Modifier → Réécrire avec l’IA**).
- Il écrit une équation, un tableau ou un algorithme que vous décrivez (Ctrl+K), et en lit un à partir d’une image.
- Il explique et corrige les erreurs de TeX, et met la bibliographie en ordre.

### Reproduire un article

[Reproduire un article](/apps/t/reproduce-paper) exécute le code propre à un article pour voir si ses chiffres tiennent : il trouve le code, construit son environnement, récupère ses données et ses checkpoints, exécute son évaluation, compare les chiffres avec le tableau de l’article, et indique ce qu’il a fallu.

Les **Limites** partent de celles que vous avez données en dernier, et ce que vous indiquez dans À propos de vous comme **Ce sur quoi vous pouvez exécuter** est aussi transmis à l’agent, afin qu’il choisisse des exécutions adaptées à votre machine.

- **L’article** (ou **Ou l’importer**).
- **Son code** : un lien ou un dossier sur cet ordinateur ; laissé vide, il est recherché.
- **Ce qu’il faut reproduire** : comme l’article le nomme (« Tableau 2, la ligne BM25 + monoT5 sur MS MARCO dev »).
- **Limites** : le temps, le disque et les GPU qu’il peut utiliser (« Au plus 4 heures, 100 Go de disque et 1 GPU » tant que vous ne le changez pas).
- **Où travailler** : un dossier ; un nouveau à chaque exécution s’il est vide.

Il lit l’article et y cherche son code ; quand l’article n’en nomme aucun, il cherche sur GitHub et sur le web en parallèle et choisit le dépôt le plus probable.

```mermaid
flowchart TD
  A[Article et son code] --> B[Configuration exacte et chiffres à retrouver]
  B --> C[Environnement propre, données et checkpoints]
  C --> D[Exécution sur un petit échantillon]
  D --> E[L’exécution réelle]
  E --> F{Faut-il un GPU ou des heures ?}
  F -- oui --> G[Expériences l’exécute et attend]
  F -- non --> H[Comparer avec le tableau de l’article]
  G --> H
  H --> I[Rapport : REPRODUCTION.md]
```

1. Un modèle rapide détermine la configuration exacte (les données et leur découpage, le modèle et le checkpoint, les réglages) et les chiffres à retrouver, tels qu’ils sont imprimés.
2. Un agent fait ensuite le travail comme le dit la compétence **reproduce-paper** : un environnement propre selon les indications du dépôt (venv, conda ou Docker), les données et les checkpoints, une exécution sur un petit échantillon d’abord, puis l’exécution réelle.
   - Chaque modification qu’il fait est consignée, avec sa raison, dans un rapport, `REPRODUCTION.md`, dans le dossier de travail.
3. Une exécution réelle qui demande un GPU ou des heures est confiée à [Expériences](/guide/experiments), qui attend des GPU libres et conserve l’enregistrement et le journal de l’exécution. L’app attend la fin de ses exécutions sans occuper une session, puis un agent lit leurs chiffres et termine le rapport.
4. Enfin, chaque chiffre est placé à côté de celui de l’article : à moins d’un demi-point sur une échelle de 0 à 100 (0,005 sur une échelle de 0 à 1), il compte comme reproduit.

Sa vue comporte trois pages :

- **Est-ce reproductible ?** : le verdict, combien de chiffres sont proches, les heures qu’il a fallu et les corrections apportées, son dépôt, **Ouvrir le dossier**, ses exécutions dans Expériences, et **Réessayer** quand l’article n’a pas été reproduit.
  - Viennent ensuite les chiffres de l’article à côté des nôtres avec l’écart, les proches en vert, et la configuration telle que l’article la donne.
- **Ce qu’il a fallu** : chaque étape avec ses minutes, et chaque modification et correction.
- **Rapport** : avec **Copier le rapport**.

Il exécute du code sur cet ordinateur et peut prendre des heures : il reste dans vos limites, et quand l’une d’elles serait dépassée, il s’arrête et indique ce qu’il a obtenu. Un code qu’il ne peut pas obtenir, ou des données qui ne sont pas publiques, il le dit clairement.

### Surligner des articles pendant la lecture

Ouvrez le PDF d’un article dans Fichiers et appuyez sur **Surligner** : sélectionnez un passage, ou tracez un cadre autour d’une équation ou d’une figure, pour le surligner dans l’une des quatre couleurs et y écrire une note.

- **Demander** pose une question à un agent sur cette seule partie (« Que dit cette équation ? »).
- **Notes** liste tout ce que vous avez marqué, page par page.
- **Garder dans un projet** place vos surlignages et vos notes dans les connaissances d’un projet, sous forme d’un seul document portant le nom de l’article, tenu à jour, afin que les sessions du projet les trouvent.
- **Enregistrer dans le PDF** les écrit dans le fichier pour d’autres apps.

Voir [Lire et surligner un PDF](/guide/files-git#read-and-highlight-a-pdf).

## Vérifier un article avant de le soumettre

Avant qu’un article soit envoyé, l’éditeur LaTeX le vérifie comme le feraient le bureau de la conférence et ses relecteurs : ses références, s’il révèle votre identité, ses pages et ses polices, les parties que la conférence demande, et les nombres de ses tableaux. Ouvrez votre article (un document LaTeX, parmi les fichiers de son projet : les détails du projet → **Fichiers**) et choisissez **Outils → Vérifier avant la soumission**.

![La fenêtre Vérifier avant la soumission : la conférence choisie, et les constats en groupes, chacun marqué À corriger, Vérifier ou À titre d’information](images/researchers-check.webp)

1. Choisissez où il est envoyé : **ACL Rolling Review** (un article long ou court ; **EMNLP** et **NAACL** reçoivent les articles par ce biais), **SIGIR** (long ou court), **CIKM**, **WSDM**, **TheWebConf**, **KDD**, **NeurIPS**, **ICLR**, **ICML**, **AAAI**, **Une revue IEEE**, **Une revue ACM**, ou **Autre**, avec une limite de pages et un choix **Relu de façon anonyme** de votre cru.
   - Une ligne en dessous indique ce que la conférence demande : sa limite de pages, ce qui n’y compte pas, si la relecture est anonyme et les parties requises.
   - Les conférences changent leurs règles chaque année : la ligne renvoie donc aussi vers l’appel à contributions.
   - La vérification retient la conférence pour chaque article, et, la première fois, choisit celle vers laquelle pointe le style de l’article.
2. **Vérifier** compose l’article, lit son PDF, recherche ses références en ligne et affiche au fur et à mesure ce qu’elle trouve.
   - Seuls les titres, les DOI et les identifiants arXiv des références sont envoyés, à Crossref, arXiv, OpenAlex, Semantic Scholar et DBLP. Ce que les services ont répondu est gardé quelques jours, et un service qui n’a pas répondu est nommé sous les constats.
   - OpenAlex et Semantic Scholar répondent plus volontiers aux programmes avec une clé gratuite qui vous est propre : ajoutez-la dans [Clés](/apps/connected?tab=keys) sous le nom OPENALEX_API_KEY (pour api.openalex.org) ou SEMANTIC_SCHOLAR_API_KEY (pour api.semanticscholar.org), et la vérification l’utilisera.

Ce qu’elle trouve se répartit en cinq groupes, chaque constat étant marqué **À corriger**, **Vérifier** ou **À titre d’information** :

- **Références** : clés citées mais absentes de toute entrée de la bibliographie (ou citées avec d’autres majuscules que leur entrée), entrées jamais citées, un même article sous deux clés, et entrées sans ce que leur type exige (la revue d’un article, les actes d’un article de conférence, une année).
  - Chaque entrée citée est recherchée par son DOI, son identifiant arXiv ou, à défaut, son titre, puis comparée à ce que listent les services : son titre, ses auteurs, son année et l’endroit où il a paru.
  - Un preprint est recherché dans une version publiée, que les relecteurs s’attendent à vous voir citer.
  - Un article introuvable est signalé comme n’existant peut-être pas : vérifiez-le vous-même, car les services peuvent aussi passer à côté de certains articles.
- **Anonymat**, lorsque la relecture est anonyme :
  - vos noms, quand le modèle est en version finale (ceux d’ACL, de NeurIPS, d’ICML, d’ICLR et d’acmart ont une version anonyme) ;
  - les notes **\thanks** et une section de remerciements ;
  - les liens qui peuvent vous nommer, vous ou votre laboratoire (votre propre dépôt, une page personnelle), et « nos travaux précédents » à côté d’une citation ;
  - les champs Author et Title du PDF lui-même.
- **Format** : les pages qui comptent dans la limite (jusqu’à l’endroit où commencent les références, ou les parties que la conférence ne compte pas, comme les Limitations d’ACL), les pages des références et le total des pages lorsque la conférence le plafonne.
  - Les polices Type 3 et les polices non incorporées.
  - Les modifications des marges, des polices et des espacements du modèle, et les **\vspace** négatifs (à titre d’indice : certains sont permis).
  - Les références et citations qui s’affichent en ?? ; les marques **TODO**, **XXX** et **\todo** ; les lignes qui débordent loin dans la marge ; et les erreurs, lorsque l’article ne se compose pas.
- **Parties requises** : un résumé, et ce que la conférence demande : la section Limitations d’ACL, la Paper Checklist de NeurIPS (et ses réponses encore à **\answerTODO**), l’Impact Statement d’ICML, la déclaration d’usage de l’IA d’ICLR, la déclaration GenAI de CIKM, les Index Terms d’IEEE, les concepts CCS et les mots-clés d’ACM.
- **Nombres** : voir [Des nombres qui correspondent à vos exécutions](#numbers-that-match-your-runs).

Le bouton portant le fichier et la ligne d’un constat l’affiche dans la source. Lorsqu’une modification est sûre, **Corriger** l’effectue :

- l’entrée telle que les services la listent, sous la même clé, de sorte que vos citations restent telles quelles (**L’entrée** l’affiche d’abord) ;
- la version publiée d’un preprint, et le modèle basculé vers sa version anonyme ;
- les remerciements mis en commentaire, le champ Author du PDF vidé, et une note **\todo** retirée ;
- le gras déplacé, et un tableau mis à jour.

Une correction est une modification de l’éditeur comme une autre : **Annuler** la défait, et **Enregistrer** la garde comme nouvelle version. Lorsqu’aucune modification n’est sûre, **Demander à l’agent** sollicite l’agent à côté de l’éditeur, avec le constat dans la demande ; **Demander à l’agent de les corriger** les lui demande tous à la fois.

**Ajouter comme commentaires** place les constats ouverts sur leurs mots comme commentaires du document (voir [Documents LaTeX](/guide/library#latex-documents)), afin que vous, les personnes avec qui vous partagez l’article et les agents voyiez chacun où il se trouve ; un agent à qui l’on demande de répondre aux commentaires les corrige et les résout. Relancez la vérification : elle indique combien ont été corrigés depuis la précédente, combien restent et combien sont nouveaux ; **Ajouter comme commentaires** résout alors les commentaires de ceux qui sont corrigés.

Les agents lancent la même vérification sur un article que vous avez gardé ou sur un projet LaTeX de vous : « vérifie mon article pour ACL avant que je le soumette ».

### Des nombres qui correspondent à vos exécutions

La vérification lit chaque tableau de l’article, nombre par nombre :

- **Gras sur la meilleure valeur.** Dans chaque colonne, le gras doit marquer la meilleure valeur.
  - Le sens du mieux vient de l’en-tête de la colonne : perte, erreur, latence ou perplexité plus basses ; exactitude, F1, nDCG ou BLEU plus hauts ; une flèche (↓ ou ↑) le dit sans détour.
  - Quand l’en-tête ne le dit pas, le plus haut est tenu pour le meilleur, et le constat le précise.
  - Le gras sur la meilleure valeur de chaque bloc de lignes (entre deux filets), les égalités et les tableaux dont les métriques sont en lignes sont acceptés. **Déplacer le gras** le place sur la meilleure valeur.
- **Tableaux produits par Expériences.** Un tableau que vous placez dans l’article depuis [Expériences](/experiments) (**Créer un tableau**, puis **Le placer dans un document LaTeX**) a au-dessus de lui une ligne `% hydor:table …`.
  - La vérification le recalcule à partir de ses exécutions telles qu’elles sont maintenant, et signale chaque nombre qui a changé depuis, ainsi que les marques de significativité apparues ou disparues.
  - **Mettre à jour le tableau** insère le nouveau.
- **Les autres tableaux.** Leurs nombres sont recherchés dans les exécutions terminées du projet de l’article (ou de son dossier), arrondis comme le tableau les arrondit, et en pourcentages. Le nombre de ceux qui ont été trouvés est donné à titre d’information, jamais comme un problème : un nombre peut venir d’un autre article, ou d’une exécution faite ailleurs.
- **Dans les réponses d’un agent.** Les chiffres qu’un agent rapporte sur vos exécutions sont vérifiés de la même manière que vous les lisez : chacun de ceux qu’il a lus dans l’enregistrement d’une exécution ou d’un score est souligné et renvoie vers cette exécution, et une valeur décimale absente de tout enregistrement, à côté d’une métrique qui en a, est signalée par un **?** estompé. La rubrique Expériences explique comment.

### Le paquet arXiv

**Exporter → Paquet arXiv (.zip)**, en haut d’un document LaTeX ouvert (sur un téléphone, **Plus** (⋯) → **Télécharger au format**), crée un .zip de l’article enregistré à envoyer à arXiv, qui publie la source telle que vous l’envoyez. Ce qu’il fera est coché :

- **Retirer les commentaires**, sans risque : `\%` reste, tout comme ce que TeX prend tel quel (texte verbatim, listings, **\verb**, les adresses de **\url** et **\href**). Les blocs `\begin{comment}` disparaissent, et avec **Retirer aussi les blocs \iffalse … \fi**, ceux-ci aussi.
- **Seulement les fichiers utilisés par l’article** : les images qu’affiche **\includegraphics**, les fichiers qu’il lit, ses propres styles et classes.
- **Ajouter le .bbl et laisser de côté le .bib** : la bibliographie telle qu’elle a été composée ici, ce qu’arXiv utilise. Décochez cette option pour envoyer le .bib et laisser arXiv exécuter BibTeX.
- **Insérer les fichiers \input et \include dans main.tex** et **Mettre \pdfoutput=1 en premier** (l’ancienne façon qu’a arXiv de demander pdfLaTeX), lorsque vous les cochez.

Les noms contenant des espaces reçoivent des tirets, et la source suit. **Créer le paquet** compose le paquet tel quel, dans le même bac à sable que n’importe quel document, pour vérifier qu’il se construit, puis le télécharge.

La boîte de dialogue indique ce qu’il contient, ce qui a été laissé de côté ou renommé, comment il a été composé, sa taille par rapport à la limite d’arXiv de 50 Mo, et quel processeur choisir sur arXiv. Elle retient vos choix.

### Version définitive, autre modèle et votre article dans les apps

**Outils → Votre article** propose le reste :

- **Préparer la version définitive** demande à l’agent à côté de l’éditeur la version finale, rédigée d’après les règles de la conférence : la version finale du modèle, les auteurs et leurs affiliations rétablis, les remerciements rétablis, le bloc de droits d’auteur ou de droits, ce que la version finale ajoute, et sa limite de pages.
  - Donnez-lui les auteurs, leurs affiliations et les remerciements s’ils ne figurent pas dans la source.
- **Passer à un autre modèle** demande à l’agent de faire passer l’article au modèle d’une autre conférence (ou à LNCS de Springer, à celui d’Elsevier, à un article simple), en version pour relecture ou en version définitive, en conservant ses mots, ses figures, ses tableaux et ses références.
- **Paquet arXiv (.zip)**, comme ci-dessus.
- **Le relire comme le feraient les relecteurs**, **Répondre aux évaluations** et **Créer une présentation orale, un poster et un fil** ouvrent ces apps avec votre article déjà renseigné (son PDF, ou, pour la présentation orale, le dossier de ses sources) : voir [Relire, répondre et présenter votre article](#review-answer-and-present-your-paper).

Ce qui n’est pas encore enregistré l’est d’abord, afin que chacun reçoive l’article tel que vous le voyez.

## Preuves : les vérifier avec Lean

[Lean](https://lean-lang.org) est un vérificateur de preuves : un programme qui lit une preuve écrite dans son propre langage et ne l’accepte que si chaque étape s’enchaîne, de sorte qu’une preuve qu’il accepte est correcte. Les agents écrivent des preuves en langage courant qui se lisent bien et sont fausses ; avec Lean, ils peuvent les vérifier.

![Paramètres → Général → Lean (vérificateur de preuves) : ce qu’il fait, sa taille et le bouton La configurer](images/researchers-lean.webp)

### La configurer

**La configurer** une seule fois, dans [Paramètres → Général → Lean (vérificateur de preuves)](/settings?s=general&find=Lean%20%28proof%20checker%29) :

| Étape | Téléchargement | Sur votre ordinateur | Remarques |
| --- | --- | --- | --- |
| **Configuration** | environ 620 Mo | environ 3 Go | Si vous avez votre propre Lean, c’est le vôtre qui est utilisé, et il n’est jamais modifié. |
| **Ajouter Mathlib** | environ 600 Mo | environ 8 Go une fois décompressé (environ 11 Go avec Lean lui-même) | 10 Go doivent être libres ; cela prend quelques minutes et nécessite git. |

La plupart des mathématiques réelles ont besoin de **Mathlib**, la grande bibliothèque de Lean.

- Vérifier un fichier qui importe tout Mathlib prend quelques secondes (environ une demi-minute la première fois après le démarrage de votre ordinateur), et un verdict environ trois fois plus.
  - Pendant l’exécution, il utilise 6 à 8 Go de mémoire, en grande partie les propres fichiers de Mathlib.
  - Un fichier qui n’importe que les parties dont il a besoin est beaucoup plus léger.
- **Retirer**, dans le menu de la ligne, supprime ce que l’app a ajouté.
- Un projet Lean à vous qui utilise Mathlib garde sa propre copie, comme d’habitude : celle qu’ajoute l’app sert pour les fichiers isolés et les extraits.
  - Récupérez la copie d’un projet une seule fois, avec `lake exe cache get` dans son dossier (environ 8 Go de plus par projet).
  - D’ici là, l’app n’y exécute rien et le dit, plutôt que de la télécharger sans qu’on le lui demande ou de compiler Mathlib depuis les sources pendant des heures.
- Un agent qui constate que Lean est absent vous le demande sur une carte, avec la taille, avant de télécharger quoi que ce soit.
- Un projet qui demande une autre version de Lean télécharge cette version la première fois.

### Ce que les agents en font

Les agents vérifient une preuve au fur et à mesure qu’ils l’écrivent, cherchent dans les bibliothèques de Lean ce qui est déjà démontré, et rendent un verdict.

- **La recherche** passe par [Loogle](https://loogle.lean-lang.org), pour les noms et les motifs, et [LeanSearch](https://leansearch.net), pour les mots courants. Ce sont deux services publics : ce que les agents cherchent quitte donc votre ordinateur ; une [session confidentielle](/guide/sessions#keep-a-session-confidential) vérifie les preuves mais ne fait pas de recherche.
- **Chaque résultat** renvoie vers la page du lemme dans la documentation de Mathlib.
- **Avant de s’appuyer sur un lemme**, un agent peut vérifier que son nom existe dans le Lean et le Mathlib de votre ordinateur (cela prend quelques secondes et nécessite Mathlib), puisque les services connaissent un Mathlib récent.
- **Vérifier un fichier Lean exécute le code qui y est écrit** : cela n’est donc jamais fait en mode Planifier.
  - Là où l’agent vous demanderait avant d’exécuter une commande, la vérification s’exécute dans un bac à sable qui la limite au dossier de la session, sans réseau.
  - Sur un ordinateur qui n’en a pas, on vous le demande d’abord.

### L’énoncé est d’abord validé

Lean peut seulement dire qu’une preuve correspond à l’énoncé tel qu’il est écrit, et un énoncé écrit en Lean peut différer de ce que vous aviez en tête (un entier là où vous pensiez à un réel, « strictement inférieur » pour « inférieur ou égal », une hypothèse qui ne peut jamais être satisfaite).

```mermaid
flowchart TD
  A[Vous demandez une preuve] --> B[L’agent écrit l’énoncé en Lean]
  B --> C[Il le reformule en mathématiques courantes et liste les différences]
  C --> D{Votre réponse}
  D -- Pas tout à fait --> B
  D -- Cela dit ce que je veux --> E[L’agent note l’empreinte de l’énoncé]
  E --> F[Il écrit la preuve et Lean la vérifie]
  F --> G{Verdict}
  G -- Démontré --> H[Terminé : rien n’est omis]
  G -- Lacunes nommées --> F
```

Avant de démontrer, un agent fait donc quatre choses :

1. Il écrit l’énoncé en Lean.
2. Il vous le reformule en mathématiques courantes, à partir du seul texte Lean.
3. Il liste en quoi il diffère de ce que vous aviez demandé.
4. Il attend que vous répondiez **Cela dit ce que je veux** ou **Pas tout à fait**.

Il ne modifie pas un énoncé validé sans redemander.

### Le verdict et son empreinte

**Le verdict** est l’un des deux suivants :

- **Démontré** : le fichier se compile sans erreur, rien n’est omis, chaque théorème repose uniquement sur les trois axiomes standard de Lean, et le vérificateur de base de Lean accepte chaque étape.
- **Démontré, sauf lacunes nommées.** Un **sorry** est le mot de Lean pour « preuve omise » : un fichier qui en contient un peut quand même se compiler, mais rien n’y est encore démontré.

**Ce qui a été démontré, et son empreinte.** Le verdict montre aussi ce que chaque théorème énonce, tel que Lean le lit (chaque nombre avec son type, pour qu’un entier ne puisse pas passer pour un réel), ainsi que les définitions qui vous sont propres et sur lesquelles repose l’énoncé.

Il s’accompagne d’une **empreinte** (**épingler**) : douze lettres et chiffres calculés à partir de l’énoncé.

- L’empreinte reste la même quelle que soit la façon dont la preuve est écrite, la mise en page du fichier et le nom des variables.
- Elle change quand l’énoncé change (une hypothèse ajoutée, une borne relâchée, une conclusion affaiblie) ou quand l’une de ces définitions dit autre chose.
- Une fois un énoncé validé, l’agent note son empreinte et vérifie la preuve par rapport à elle : un énoncé modifié ensuite échoue, même si le nouveau est démontré.
- Le verdict ne peut toujours pas dire si l’énoncé est bien celui que vous aviez en tête : c’est ce que vous validez.
- Un Lean ou un Mathlib plus récent peut lire le même texte un peu différemment et donner une autre empreinte.

### Comme vérification d’un objectif

Chaque session dispose d’une commande pour obtenir le même verdict, **leancheck**. Fixez un [objectif](/guide/goals) dont la vérification par commande est `leancheck Proofs/Main.lean --theorem main_theorem@3fa2c1d9ab12` (le nom du théorème, puis **@** et l’empreinte de l’énoncé que vous avez validé) et l’agent continue de travailler jusqu’à ce que cet énoncé soit démontré.

- Avec un nom seul (`--theorem main_theorem`), le théorème de ce nom est vérifié quel que soit son énoncé, et sans `--theorem`, tous les théorèmes du fichier le sont.
- Avec `--allow-sorry`, qui laisse passer une preuve inachevée, un théorème qui comporte encore une lacune est indiqué **espacement**, jamais **ok**.

La commande se termine par un code :

| Code | Signification |
| --- | --- |
| 0 | Vérifié |
| 1 | Non vérifié |
| 2 | La question est erronée : fichier ou théorème introuvable, empreinte mal écrite |
| 3 | Un énoncé n’est plus celui qui était épinglé |

### Dans l’éditeur LaTeX

Trois entrées du menu **Outils** confient une tâche à l’agent placé à côté de l’éditeur. Toutes trois se contentent de placer la demande dans la zone de saisie : vous la lisez et vous l’envoyez.

- **Outils → Vérifier une preuve…** lui demande de passer en revue la preuve située au curseur (ou les lignes sélectionnées) et de la commenter lacune par lacune, avec les numéros de ligne : elle tient telle qu’elle est écrite, tient une fois les lacunes comblées, ou échoue.
- **Outils → Formaliser dans Lean…** lui demande d’énoncer ce théorème en Lean et de valider l’énoncé avec vous avant de le démontrer.
- **Outils → Explorer une conjecture…** lui demande d’examiner l’affirmation qui s’y trouve (voir ci-dessous).

Vérifier une preuve en langage courant ne nécessite pas Lean.

### Explorer une conjecture

Quand vous avez une intuition, une régularité ou une affirmation en mathématiques et que vous voulez savoir si elle mérite votre temps, utilisez **Outils → Explorer une conjecture…** ou demandez dans n’importe quelle session. L’agent :

1. Énonce précisément l’affirmation.
2. Cherche un contre-exemple : les cas limites, puis une recherche informatique sur un intervalle donné, en arithmétique exacte.
3. Calcule les petits cas, cherche les nombres obtenus et vérifie si cela a déjà été fait.

Il termine par l’une de ces trois réponses : fausse, avec un contre-exemple ; connue, avec la source ; ou ouverte pour autant qu’il puisse en juger, avec l’intervalle sur lequel elle se vérifie. Les petits cas ne prouvent jamais rien, et il le dit.

Les suites d’entiers, il les cherche dans l’[OEIS](https://oeis.org), l’encyclopédie en ligne des suites d’entiers, avec l’outil oeis_lookup. Ce qui est cherché est envoyé à oeis.org (une session confidentielle n’a pas cet outil), et une correspondance sur quelques termes n’est qu’une piste. Cela ne nécessite pas Lean.

### Un tableau de bord de lemmes

Pour une chaîne de résultats, comme les lemmes d’une section d’article, l’agent valide d’abord chaque énoncé avec vous et épingle chacun, les écrit tous en Lean en omettant les preuves, et tient un tableau de bord dans le projet : chaque résultat, son empreinte, ce sur quoi il repose et où il en est.

Il les démontre ensuite en commençant par ceux qui ne reposent sur aucun autre ou, si vous voulez qu’ils avancent en parallèle, les répartit dans une [Campagne](/guide/engineering#campaigns-a-big-change-in-many-parts), un résultat par partie. L’ensemble n’est considéré comme démontré que lorsque chacun l’est, sans aucune lacune.

## Relire, répondre et présenter votre article

Quatre apps prêtes à l’emploi, sous **Écriture** sur [la page Apps](/apps), vous aident pour votre propre article :

- Le **Simulateur de relecteurs** relit votre brouillon comme le feraient les relecteurs d’un lieu de publication.
- L’**Atelier de réponse aux relecteurs** rédige votre réponse aux avis que vous avez reçus.
- **De l’article à l’exposé, au poster et au fil** produit de quoi présenter votre article.
- Le **Docteur des figures** rend ses graphiques prêts pour l’impression.

Les trois premières lisent votre article à partir d’un PDF, d’un fichier .tex ou du dossier d’un projet LaTeX sur cet ordinateur, d’un lien, ou d’un document LaTeX que vous avez gardé (collez son adresse) ; **Ou l’importer** prend un PDF à la place.

### Simulateur de relecteurs

[Le Simulateur de relecteurs](/apps/t/reviewer-simulator) relit votre brouillon avant les vrais relecteurs, sur le formulaire d’évaluation et les notes propres au lieu de publication, et dresse la liste de ce qu’ils risquent de demander, le plus dangereux d’abord.

![Le formulaire du Simulateur de relecteurs : votre article, le lieu de publication, le nombre de relecteurs et ce sur quoi se concentrer](images/researchers-reviewer.webp)

- **Votre article**.
- **Le lieu de publication** : **ACL Rolling Review**, **SIGIR**, **NeurIPS**, **ICLR**, **ICML**, **KDD**, **CIKM**, **WSDM**, **TheWebConf**, **Une revue** ou **Autre**, chacun avec son formulaire tel qu’il était en 2025.
- **Nombre de relecteurs** : de 1 à 5 ; 3 si vous ne changez rien.
- **Tout ce sur quoi se concentrer**.

Votre lieu de publication, tel que vous l’avez choisi la dernière fois, est de nouveau là la fois suivante. Un article impossible à lire (pas de copie ouverte, un PDF sans texte) arrête l’exécution aussitôt et vous le dit, en indiquant comment le fournir autrement : son PDF avec **Ou l’importer**, le chemin de son fichier .tex ou de son dossier LaTeX, ou son identifiant arXiv ou un lien.

Il réunit les relecteurs, chacun avec son propre angle, et chacun remplit le formulaire du lieu de publication, en parallèle :

1. L’expert de la méthode.
2. L’expert du domaine.
3. Un empiriste sceptique.
4. Un lecteur attentif d’un domaine voisin.
5. Un relecteur de la reproductibilité.

Ensuite, un area chair rédige la méta-relecture avec le résultat probable, et les faiblesses sont classées selon la probabilité qu’elles fassent échouer l’article. Les avis viennent d’un modèle : ils font repérer les points faibles avant les vrais relecteurs, et ne prédisent pas la décision.

Sa vue comporte quatre pages :

- **Les relectures** : le lieu de publication, le résultat probable, la note globale moyenne, puis chaque avis avec son relecteur et son angle, les notes, le résumé, les points forts, les points faibles et les questions.
- **Méta-relecture** : avec **Le copier** et **Copier tous les avis** ; puis **Ce qui pourrait le faire échouer, le plus dangereux d’abord**, chaque faiblesse avec sa raison, sa probabilité et ce qui la corrige.
- **Références et ablations** : ce que les relecteurs vont demander, pourquoi, et le travail que cela représente.
  - **Exécuter celles-ci…** sous la liste ouvre la page de démarrage avec une demande à un agent pour les exécuter ; vous choisissez le dossier du code de votre article et l’agent, relisez la demande et l’envoyez.
- **Avant de soumettre** : une liste à cocher, et **Répondre à ces avis**, qui lance l’Atelier de réponse aux relecteurs avec eux, pour répéter votre réponse.

### Atelier de réponse aux relecteurs

[L’Atelier de réponse aux relecteurs](/apps/t/rebuttal-workbench) rédige votre réponse aux avis que vous avez reçus, point par point, dans la limite fixée par le lieu de publication.

- **Les relectures** : collez-les toutes, chacune sous son relecteur (« Reviewer 1 », « R2 », le « Reviewer xYz1 » d’OpenReview…).
- **Votre article** (ou **Ou l’importer**) : facultatif, pour que les réponses renvoient à ses sections.
- **La limite** : telle que le lieu de publication la fixe, en caractères ou en mots, par relecteur, par point ou au total (« 2 500 caractères par relecteur » tant que vous ne changez rien).
- **Tonalité** : **Courtois et ferme**, **Chaleureux et reconnaissant** ou **Bref et direct**.
- La limite et la tonalité reprennent celles que vous avez données la dernière fois.

Il procède par étapes :

1. Il découpe les avis par relecteur, extrait en parallèle les points de chacun et fusionne un même point soulevé par plusieurs relecteurs.
2. Il trie les points : mal lu (votre article y répond déjà), nécessite une expérience, nécessite des mots (une clarification, une justification, une citation), ou mineur.
3. Il trouve ce que dit votre article sur chacun, rédige chaque réponse dans sa part de la limite, et assemble la réfutation, décomptée par rapport à la limite.

Une réponse qui exige un nouveau résultat laisse des [espaces réservés] à remplir : il n’invente jamais de résultats.

Sa vue comporte trois pages :

- **Points soulevés** : la réfutation en une ligne ; **Tous les points**, **Mal lu**, **Nécessitent une expérience**, **Nécessitent des mots** et **Mineur** montrent chacun un type de point. Chaque point indique qui l’a soulevé, dans ses mots, sa réponse rédigée, sa longueur par rapport à sa part, et **Copier**.
- **À faire** : les expériences à exécuter et les modifications à apporter à l’article, à cocher. **Exécuter celles-ci…** sous les expériences ouvre la page de démarrage avec une demande à un agent pour les exécuter, que vous envoyez une fois le dossier du code de votre article choisi.
- **Réponse entière** : la réponse à chaque relecteur par rapport à la limite, et **Copier toute la réfutation**.

### De l’article à l’exposé, au poster et au fil

[De l’article à l’exposé, au poster et au fil](/apps/t/paper-to-talk) produit de quoi présenter votre article : des diapositives avec ses vraies figures et équations, minutées, avec ce qu’il faut dire ; un poster A0 ; des publications pour X, Bluesky et LinkedIn ; et une page de projet.

- **Votre article** : le dossier de son projet LaTeX est le mieux, pour ses figures ; depuis arXiv, sa source est récupérée pour les obtenir.
- **Durée de l’exposé, en minutes** : 15 si vous ne changez rien.
- **Public** : **Chercheurs du domaine**, **Chercheurs d’autres domaines** ou **Un public général**.
- Ce qu’il faut produire : **Diapositives**, **Un poster A0**, **Un fil (X, Bluesky, LinkedIn)** et **Une page de projet**.
- **Projet** : votre projet dans lequel va ce qui est produit.

Un article impossible à lire arrête l’exécution de la même façon, en indiquant comment le fournir autrement. Il planifie l’exposé (environ une diapositive par minute, une idée chacune, du problème à ce qu’il faut retenir), et un programme répartit les minutes pour qu’elles correspondent à la durée.

Ensuite, il produit en parallèle ce que vous avez demandé :

- Les diapositives, que vous modifiez et présentez à partir des fichiers du projet ([Diapositives](/guide/library#slides)).
- Le poster sous forme de document LaTeX ([Documents LaTeX](/guide/library#latex-documents)).
- Les publications.
- La page de projet, prête à publier ([Publier une page](/guide/library#publish-a-page)).

Sa vue comporte trois pages :

- **Ce qui a été fait** : le message de l’exposé et une phrase d’ouverture, puis chaque élément produit, avec **L’ouvrir**.
- **La présentation orale** : l’exposé en une seule bande, chaque diapositive aussi large que ses minutes, puis chaque diapositive avec ses minutes, son titre, ses points, sa figure, son équation et ce qu’il faut dire.
- **Fil de discussion** : **X**, **Bluesky** et **LinkedIn** montrent chacun leurs publications, numérotées, chacune avec **Copier**, et **Copier le fil** ; l’unique publication de LinkedIn a **Copier la publication**.

### Docteur des figures

[Le Docteur des figures](/apps/t/figure-doctor) rend les graphiques de votre article prêts pour l’impression : aussi larges que la colonne, dans la police de l’article, dans des couleurs que les lecteurs daltoniens distinguent, enregistrés en PDF vectoriels avec leurs polices incorporées, le tout avec un seul fichier de style.

- **Votre code de tracé** : un script, un notebook ou un dossier de ceux-ci sur cet ordinateur, réalisés avec matplotlib ou seaborn.
- **Le modèle du lieu de publication** : **ACL, EMNLP, NAACL**, **ACM (SIGIR, KDD, CIKM, WSDM, TheWebConf)**, **IEEE**, **ICML**, **NeurIPS, ICLR**, **Springer LNCS** ou **Autre (indiquez la largeur)**. Il, **Ou la largeur en pouces** et **La police de l’article** reprennent vos dernières réponses.
- **Largeur** : **Une colonne** ou **Les deux colonnes**.
- **Ou la largeur en pouces** : pour un autre modèle.
- **La police de l’article** : **Comme le modèle**, **Times New Roman**, **Computer Modern**, **Linux Libertine** ou **Helvetica**.

Un programme détermine le style (la largeur en pouces, la police et ses tailles, une palette pour les lecteurs daltoniens), et un agent modifie vos scripts sur place, après avoir copié chacun à côté de lui (name.orig.py) et gardé une image de chaque figure telle qu’elle était.

Chaque script utilise ensuite un seul fichier de style, `paper.mplstyle`, à côté d’eux ; chaque figure est enregistrée en PDF vectoriel, et ses polices sont vérifiées : toutes incorporées, aucune de Type 3, que beaucoup de lieux de publication refusent. Il exécute vos scripts, donc il lui faut ce dont ils ont besoin sur cet ordinateur (Python, matplotlib et leurs données).

Sa vue comporte trois pages :

- **Avant et après** : la taille, la police et les couleurs utilisées, puis chaque figure telle qu’elle était et telle qu’elle est maintenant, avec **Ouvrir le PDF** et **Ce qui a changé**.
- **Fichier de style** : `paper.mplstyle`, avec **Le copier** et la manière de l’utiliser.
- **Ce qui a changé** : chaque modification, et ce qu’a révélé la vérification des polices.

Les agents de vos sessions connaissent aussi ces savoir-faire, grâce aux compétences livrées avec Hydor (**peer-review**, **reproduce-paper** et **figures-for-papers** : voir [Compétences](/guide/skills)) : demandez à l’un d’eux de relire un article avec vous, de répondre à un relecteur ou de corriger une seule figure, et il procède de la même façon.

## Gérer le travail de votre laboratoire

Trois apps prêtes à l’emploi, sous **Labo** dans la page [Apps](/apps), vous aident dans le travail quotidien d’un laboratoire :

- **Atelier d’annotation** : étiqueter des données et vérifier un modèle par rapport à vos étiquettes.
- **Sprint de recherche** : tester une idée sur votre propre code, des hypothèses jusqu’au rapport.
- **Planificateur de balayage** : régler les paramètres d’un modèle.

Le sprint et le balayage exécutent leurs tâches dans [Expériences](/guide/experiments) ; il leur faut donc un ordinateur (ou un cluster) équipé de GPU. L’onglet **Recherche** d’un projet est l’endroit où vous voyez ce qu’ils ont fait, comme vos autres agents, pendant la nuit, ce qui demande votre attention et comment le score a évolué (voir [Recherche](/guide/projects#research)).

### Atelier d’annotation

**Atelier d’annotation** vous fait étiqueter, vous et un modèle, le même échantillon de textes, afin que vous voyiez où vous n’êtes pas d’accord et jusqu’où l’on peut faire confiance au modèle pour le reste. Ouvrez-le depuis **Apps** et renseignez :

- **Les libellés**, séparés par des virgules : neuf au maximum, un pour chaque touche de 1 à 9.
- **Comment étiqueter** : vos consignes, avec vos propres mots ; le modèle étiquette lui aussi avec elles.
- Les textes, de l’une des trois façons suivantes :
  - **un fichier CSV ou Lignes JSON** ;
  - **un jeu de données Hugging Face** par son nom (comme stanfordnlp/imdb) ou son adresse, avec **Son découpage** lorsqu’il en compte plusieurs (et sa configuration avant une barre oblique, comme plain_text/test) ;
  - des textes collés, un par ligne.
- **La colonne contenant le texte** est trouvée automatiquement (une colonne nommée text, review ou sentence, sinon celle qui contient les textes les plus longs) : indiquez-la lorsque la détection se trompe.
- **Nombre à étiqueter** : tirés au hasard, 100 par défaut, 1 000 au maximum.

L’app lit les textes (pour un jeu de données, via le serveur de datasets de Hugging Face, quelques pages de lignes prises à des endroits aléatoires), prélève l’échantillon dans un ordre aléatoire et fait étiqueter les textes par le modèle d’appoint, vingt à la fois, chacun avec une courte justification. La page de l’exécution est ensuite l’endroit où vous travaillez :

- **Étiquetage** : un texte à la fois, avec un grand bouton pour chaque étiquette.
  - Appuyez sur l’un d’eux, ou sur sa touche (**1** à **9**) : c’est seulement alors que l’étiquette du modèle s’affiche, sur une ligne au-dessus du texte suivant (avec sa justification quand vous n’êtes pas d’accord), de sorte qu’elle ne vous influence jamais.
  - **Ignorer pour l’instant** (**S**) envoie un texte à la fin, **Modifier** (**Z**) annule la dernière étiquette, et une note (**N** pour en commencer une) reste attachée à son texte.
  - La barre indique votre avancement.
- **Désaccords** : chaque texte que vous et le modèle avez étiqueté différemment, avec votre étiquette et vos notes à côté de l’étiquette et de la justification du modèle. **Le réétiqueter** le renvoie dans **Étiquetage**.
- **Accord** : la fréquence à laquelle vous avez donné la même étiquette, le κ de Cohen et ce que donnerait le hasard seul, ainsi que la matrice de confusion : vos étiquettes en lignes, celles du modèle en colonnes.
  - Le κ est l’accord au-delà de ce que donnerait le hasard seul : 1 est parfait, 0 n’est pas meilleur que le hasard, au-dessus de 0,6 est substantiel.
- **Exporter** : **CSV** ou **Lignes JSON** télécharge les textes que vous avez étiquetés, chacun avec votre étiquette, celle du modèle et sa justification, ainsi que vos notes. **Retirer ses textes** supprime les textes et les étiquettes d’un ensemble.
  - **Publier sur Hugging Face** y crée un jeu de données à part entière (privé, sauf si vous choisissez **Tout le monde**), avec les données et une fiche qui explique comment l’étiquetage a été fait, avec vos consignes et le degré d’accord entre vous et le modèle.
  - Il faut un jeton Hugging Face autorisé à écrire : l’app s’en passe sinon, donc la première fois que vous publiez, elle vous le dit. Ajoutez-le sous le formulaire de l’app (**Jeton Hugging Face**, indiqué comme facultatif) ou dans **Apps → Apps connectées → Clés** sous le nom HF_TOKEN.

Chaque ensemble est une exécution à part entière et conserve ses textes et vos étiquettes comme enregistrements de l’app : la page de l’app liste vos ensembles parmi ses dernières exécutions, et chacun s’ouvre là où vous vous étiez arrêté.

### Sprint de recherche

**Sprint de recherche** fait passer une question de recherche par un court sprint sur votre propre code, avec votre approbation à chaque étape.

![Le formulaire du Sprint de recherche : la question, le dépôt, ce qu’il doit savoir, les heures de GPU et le nombre d’hypothèses](images/researchers-sprint.webp)

Renseignez :

- **Votre question de recherche**.
- **Le dépôt** : un dépôt Git sur cet ordinateur ; il reprend le dernier que vous avez indiqué.
- **Ce qu’il doit savoir** : la métrique qui compte, la référence et ses chiffres, comment entraîner et évaluer, ce qu’il ne faut pas modifier.
- **Heures de GPU qu’elle peut utiliser** : 8 par défaut, pour toutes ses exécutions ensemble.
- **Nombre d’hypothèses** : de une à cinq.

Ce que vous conservez dans À propos de vous sous **Ce sur quoi vous pouvez exécuter** est transmis au modèle qui propose les hypothèses et à l’agent qui planifie les exécutions, afin qu’ils s’adaptent à votre machine. Ensuite :

1. Le modèle d’appoint propose des hypothèses à partir de votre question et du README du dépôt, chacune avec ce qui la soutiendrait et ce qui irait contre elle, et l’expérience qui la teste. Chacune est ensuite vérifiée par rapport aux travaux antérieurs, comme le Gap finder vérifie ses idées, et le travail antérieur le plus proche l’accompagne ; une hypothèse déjà connue le signale.
2. Avec **Me laisser approuver chaque étape** cochée (elle l’est par défaut, sauf si vous la décochez), l’exécution vous attend : gardez-les, ou écrivez à la place celles à tester, une par ligne. Sous chaque hypothèse figure le travail antérieur le plus proche trouvé. La question s’affiche sur la page de l’exécution, dans votre boîte de réception et sous forme de notification.
3. Un agent crée un worktree du dépôt sur une nouvelle branche (sprint/…), à côté de votre copie de travail, qu’il ne modifie jamais. Il y écrit le plan (SPRINT.md) et le code dont les exécutions ont besoin, les valide par commit et dresse la liste des exécutions : une de référence et une par hypothèse, avec des graines. Celles qui dépasseraient vos heures de GPU sont écartées, et nommées.
4. Il vous attend de nouveau, avant qu’aucun temps de GPU ne soit dépensé : lancez les exécutions, ou refusez, et le sprint s’arrête là (le plan et le code restent sur la branche).
5. Expériences les exécute, marquées du sprint, et le sprint attend qu’elles soient toutes terminées.
6. Un tableau de résultats compare chaque condition à la référence, avec la significativité. Un agent analyse les exécutions dans un notebook Jupyter, conservé dans les fichiers du projet, tranche pour chaque hypothèse (confirmée, non confirmée ou incertaine, avec ses preuves) et rédige un court rapport.
7. Chaque hypothèse est conservée comme l’un des [résultats](/guide/memory#findings-what-was-tried-and-what-came-of-it) du projet (confirmée, réfutée, incertaine, ou ouverte lorsqu’elle n’a pas été testée), avec ses exécutions et la branche du sprint comme preuves, afin que les sessions suivantes sachent ce qui a été essayé.

Sa vue comporte trois pages :

- **Le sprint** : la question, son déroulement, sa branche, et chaque hypothèse avec son verdict, ses preuves et le travail le plus proche.
- **Exécutions** : le tableau de résultats, et chaque exécution avec sa métrique.
- **Rapport** : à lire et à copier, avec **Ouvrir le notebook** et ce qu’il faut essayer ensuite.

Lorsqu’il est lancé depuis l’API ou une planification, personne n’est là pour approuver, donc il va jusqu’au bout directement.

### Planificateur de balayage

**Planificateur de balayage** planifie un balayage d’hyperparamètres d’un script d’entraînement dans les limites d’un budget, le lance, arrête tôt les mauvais essais et rédige ce qui a compté. Renseignez :

- **Le script ou la commande**.
- **Son dossier** : il reprend le dernier que vous avez indiqué ; ce que vous conservez dans À propos de vous sous **Ce sur quoi vous pouvez exécuter** est transmis à l’agent qui planifie le balayage.
- **La métrique** : telle que le script l’affiche ou l’écrit (lignes metric=value, ou JSON), et **Quel sens est le meilleur**.
- **Paramètres à régler** : un par ligne, avec les valeurs à essayer, comme lr: 1e-4, 3e-4, 1e-3. Laissez vide pour qu’ils soient trouvés à partir du script.
- **Budget** : des exécutions ou des heures de GPU (« 20 exécutions », « 10 heures de GPU »).
- **Arrêter tôt les mauvais essais**.

Ce qui se passe :

- Un agent lit le script, sans l’exécuter ni le modifier : ses arguments, la durée d’une exécution et le moment où une mauvaise exécution se détecte. Il propose les paramètres et les valeurs à essayer (les vôtres, si vous en avez donné), et un programme les adapte au budget : toutes les combinaisons quand elles tiennent, sinon autant de tirages aléatoires que le budget le permet.
- Avec **Me laisser vérifier le plan d’abord**, l’exécution vous attend : lancez-la telle quelle, ou écrivez des modifications, un paramètre par ligne (lr: 3e-4, 1e-3 pour d’autres valeurs, drop dropout pour en écarter un).
- Expériences exécute le balayage comme une seule expérience ; avec **Arrêter tôt les mauvais essais**, une exécution nettement moins bonne que la meilleure jusque-là est arrêtée, pour économiser son temps de GPU.
- Lorsque les exécutions sont terminées, un programme trouve la meilleure exécution et l’importance de chaque paramètre (la part de la dispersion de la métrique entre les exécutions que ses valeurs expliquent), et le modèle d’appoint dit ce que cela signifie et ce qu’il faut essayer ensuite.

Sa vue comporte trois pages :

- **Résultats** : les paramètres et la métrique de la meilleure exécution, ce qu’elle a trouvé, ce qu’il faut essayer ensuite, et une barre pour le poids de chaque paramètre.
- **Par paramètre** : la métrique pour chacune des valeurs d’un paramètre, sous forme de boîtes.
- **Toutes les exécutions**.

## Rapports : votre semaine et votre cahier de laboratoire

Deux apps prêtes à l’emploi, sous **Travail** dans la page [Apps](/apps), rédigent ce que vous avez fait à partir de ce que Hydor sait de votre travail :

- Vos sessions : celles d’ici, et les sessions Claude Code et Codex dans VS Code ou un terminal que Hydor lit.
- Vos commits dans les dépôts Git où elles ont travaillé, et vos exécutions d’Expériences.
- Ce que vous avez créé ou conservé, et les articles que vous avez marqués comme lus dans votre liste de lecture.

Les sessions dont la mémoire est désactivée et les sessions confidentielles sont exclues, de même que le travail des sessions que les agents démarrent pour des parties d’une tâche (il est compté avec celui de leur session parente). Les deux apps s’ouvrent sur une page qui leur est propre et peuvent se mettre à jour toutes seules.

Les rapports considèrent un dossier lié et son dossier réel comme le même projet, y compris les worktrees de ce dépôt. Les chemins d’origine des dossiers de travail restent visibles.

### Rapport d’avancement hebdomadaire

**Rapport d’avancement hebdomadaire** transforme votre semaine en un point d’étape pour votre directeur de recherche, votre équipe ou un responsable : ce qui a été fait, les résultats avec leurs chiffres, les problèmes et ce qui vous bloque, le plan de la semaine suivante, et les questions à poser.

![La page du Rapport d’avancement hebdomadaire : le résumé et les chiffres de la semaine, avec ce qui a été fait, les résultats, les problèmes et la semaine suivante](images/researchers-weekly.webp)

Il s’ouvre sur sa propre page avec le rapport de cette semaine (les sept jours jusqu’au jour de sa rédaction) : son titre et son résumé, la semaine en chiffres, puis **Fait cette semaine**, **Résultats**, **Problèmes et blocages**, **Semaine suivante** et **Questions**.

- **Copier en Markdown** et **Copier sous forme d’e-mail** (une ligne d’objet, puis une courte note qui commence et se termine comme le ferait la vôtre) le placent dans votre presse-papiers ; **Enregistrer comme document** le conserve comme document, à modifier et à exporter en Word ou en PDF.
- **Mettre à jour** rédige maintenant le rapport de cette semaine. **Plus tôt**, juste en dessous, liste les semaines précédentes, chacune à un clic.
- **Les chiffres sont vérifiés** : chaque chiffre du rapport doit figurer dans ce que l’app a lu de votre semaine (un résultat de 0,4312 peut s’écrire 0,431 ou 43,1 %, un gain comme la différence de deux nombres qu’elle a lus).
  - Lorsqu’un chiffre n’y figure pas, le modèle est sollicité une fois de plus, et ce qui reste introuvable s’affiche sous la carte d’état dans la ligne repliée, par exemple **1 élément n’a pas pu être obtenu**, avec **2 numbers not found in what it read: 0.83, 12%**.
  - Vérifiez-les par rapport à vos exécutions avant de l’envoyer. Les années, les dates et les nombres jusqu’à douze ne sont pas vérifiés.
- **Paramètres**, les curseurs en haut :
  - **Mettre à jour automatiquement** (désactivé tant que vous ne l’activez pas) rédige un nouveau rapport chaque vendredi à 16 h 00 ; sous l’interrupteur, choisissez d’autres jours (**Tous les jours**, **En semaine**, **Une fois par semaine le** jour de votre choix) et l’heure. C’est une [tâche planifiée](/guide/tasks), donc [Paramètres → Tâches planifiées](/settings?s=tasks) la liste aussi.
  - **À qui il s’adresse** : votre directeur de recherche, votre équipe ou un responsable ; il écrit pour eux.
  - **Projets** : tous, ou certains, par leur nom.
  - **Ce qu’il faut inclure** : « recherche uniquement, sans les coûts ».

### Cahier de laboratoire

**Cahier de laboratoire** conserve une entrée datée pour chaque jour où vous avez travaillé : ce qui a été essayé, ce qui a été trouvé et décidé, et ce qui reste ouvert, avec des liens vers les sessions, commits, exécutions, fichiers et éléments conservés de ce jour. Ses entrées sont les enregistrements propres à l’app, distincts de la [Mémoire](/guide/memory). Il s’ouvre sur sa propre page avec elles, les plus récentes en premier :

- **Rechercher dans le notebook** trouve des entrées par leurs mots et par leur sens (lorsque la [Recherche par le sens](/settings?s=memory&find=Search%20by%20meaning) est activée), les meilleures en premier ; **Toutes les entrées** les ramène toutes.
- **Copier son lien**, sous chaque entrée, copie l’adresse de sa propre page, qui montre l’entrée telle qu’elle a été écrite : pour la citer dans un article, un rapport ou une note.
- **Mettre à jour** rédige maintenant l’entrée du jour, et **Écrire un jour antérieur** celle d’un jour que vous avez manqué. Un jour réécrit remplace son entrée ; un jour où vous n’avez rien fait n’en a aucune.
- **Paramètres** : **Mettre à jour automatiquement** (désactivé tant que vous ne l’activez pas) rédige l’entrée du jour chaque soir à 21 h 00, les jours et à l’heure que vous choisissez ; **Projets** la limite à certains projets.
- **Les chiffres sont vérifiés**, comme dans le rapport hebdomadaire : un chiffre qui ne figure pas dans le journal de ce jour fait l’objet d’une nouvelle demande, et un chiffre toujours introuvable est signalé dans la ligne repliée sous la carte d’état de l’exécution qui a rédigé l’entrée.
- **Votre langue** : les entrées sont vos propres notes, elles sont donc rédigées dans la langue dans laquelle vous utilisez Hydor. Ce n’est pas le cas du rapport hebdomadaire : il est destiné à votre directeur de recherche ou à votre équipe, et reste dans la langue de votre travail.

## Demander à un agent

- « Configure Paper radar pour suivre cs.IR et cs.CL, avec la recherche dense et la prédiction de performance des requêtes comme sujets, et fais-le se mettre à jour tous les jours à 7 h 30. »
- « Qu’a trouvé Paper radar pour moi aujourd’hui ? Quels articles concernent mon projet Hydor ? »
- « Essaie l’idée de cet article sur mon retriever et dis-moi si elle aide : 2004.12832. »
- « Active Citation alerts pour mes articles (je publie sous le nom de Gerard Salton) et dis-moi qui a cité récemment « A vector space model for automatic indexing ». »
- « Ajoute SIGIR, ACL et EMNLP à Deadline radar et rappelle-moi 21, 7 et 2 jours avant chaque date limite. »
- « Surveille Hugging Face pour repérer de nouveaux rerankers de moins de 1 milliard de paramètres sous licence Apache ou MIT, et exécute mon évaluation sur chacun : python eval.py --model {model} dans ~/rerank-eval, ndcg@10, mon meilleur score est 0,512. »
- « Démarre un état de l’art évolutif sur la recherche parcimonieuse apprise, à partir de SPLADE et de ColBERT, et rédige sa section d’état de l’art. »
- « Trouve les lacunes entre mes articles et les travaux de ce mois-ci sur la recherche conversationnelle ; j’ai un seul GPU de 24 Go. »
- « Cette idée est-elle nouvelle : entraîner un retriever dense avec un curriculum qui va des requêtes courtes aux requêtes longues ? »
- « Ajoute 2104.08663 et l’article ColBERT à ma liste de lecture, dans le projet Dense retrieval. »
- « Importe ~/papers/refs.bib dans ma liste de lecture, avec l’étiquette survey. »
- « Synchronise ma liste de lecture avec Zotero. »
- « Quels articles de ma liste de lecture restent à lire pour le projet Dense retrieval ? »
- « Fais une matrice de littérature des articles étiquetés dense dans ma liste de lecture, avec une colonne indiquant si leur code est publié. »
- « Reproduis le tableau 2 de l’article BEIR, BM25 sur SciFact, en une heure au maximum et sans GPU. »
- « Ouvre Reproduce a paper rempli pour 2104.08663, mais ne l’exécute pas encore. »
- « Relis mon brouillon dans ~/papers/draft comme le feraient trois relecteurs de SIGIR, et dis-moi ce qui pourrait le faire rejeter. »
- « Voici mes évaluations ARR : rédige une réponse aux relecteurs (rebuttal) de 2 500 caractères au maximum par relecteur. »
- « Exécute les ablations demandées par les relecteurs et mets les chiffres dans un tableau. »
- « Fais un exposé de 12 minutes, un poster A0 et un fil de discussion à partir de mon article dans ~/papers/colbert, dans le projet ColBERT. »
- « Corrige les graphiques de ~/papers/colbert/plots pour un article ACL, sur une colonne de large, en Times. »
- « Vérifie mon article pour ACL avant que je le soumette, et corrige ce que tu peux sans risque. »
- « Vérifie la preuve du lemme 2 dans mon article. »
- « Énonce ce théorème en Lean et démontre-le. »
- « Est-il vrai que tout nombre de la forme n² + n + 41 est premier ? Cherche d’abord un contre-exemple. »
- « Formalise les trois lemmes de la section 4 sous forme de tableau de bord, et démontre-les dans l’ordre. »
- « Fixe un objectif : Proofs/Main.lean passe leancheck pour main_theorem, épinglé à l’énoncé dont nous sommes convenus. »
- « Toutes les références de mon article LaTeX sont-elles réelles, avec les bons auteurs et les bonnes années ? Corrige celles qui ne le sont pas. »
- « Fusionne les entrées en double dans la bibliographie de mon article et complète ce que leurs DOI permettent de retrouver. »
- « Un préprint cité par mon article a-t-il été publié depuis ? Cite les versions publiées. »
- « Rends mon article NeurIPS anonyme pour la relecture : noms, liens, remerciements, champs propres au PDF. »
- « Mon article respecte-t-il la limite de pages d’EMNLP ? S’il la dépasse, resserre-le pour qu’il tienne. »
- « Les chiffres de mes tableaux de résultats correspondent-ils toujours à mes exécutions ? »
- « Mon article SIGIR a été accepté : prépare la version finale (camera-ready). »
- « Fais passer mon article au modèle ICLR, en version pour la relecture. »
- « Charge 200 textes de la partie sentiment de tweet_eval sur Hugging Face dans l’Annotation workbench, avec les étiquettes positif, négatif et neutre et ces consignes : … »
- « À quel point suis-je d’accord avec le modèle sur mon dernier jeu d’annotations ? Quelles étiquettes confondons-nous le plus ? »
- « Lance un sprint de recherche pour savoir si un curriculum des requêtes courtes aux requêtes longues aide le retriever dans ~/code/retriever, avec 6 heures de GPU. »
- « Planifie un balayage du taux d’apprentissage et de la taille de lot de ~/code/model/train.py en 10 heures de GPU au maximum ; plus val_loss est bas, mieux c’est. »
- « Active mon rapport d’avancement hebdomadaire : pour mon directeur de thèse, le vendredi à 15 h 00, uniquement pour le projet Retriever. »
- « Qu’ai-je décidé à propos des négatifs difficiles la semaine dernière ? Cherche dans mon cahier de laboratoire. »
- « Rédige l’entrée de mon cahier de laboratoire pour mardi dernier. »
- "Incluez dans mon rapport hebdomadaire le travail du dossier lié de mon projet et de ses worktrees."

- “Où voir les articles derrière ce verdict ?”
