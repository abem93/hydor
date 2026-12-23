# Agents

Un agent est celui sous l’identité duquel travaille une session : ses instructions, ce qu’il peut utiliser, où et quand il travaille, le niveau de modèle avec lequel il réfléchit, les autres agents auxquels il confie du travail, et ce qu’il peut dépenser en un mois.

Cette rubrique présente la page Agents et les agents fournis avec l’app, la création du vôtre en disant ce qu’il doit faire, et la modification d’un agent, avec ses versions et les exemples qui le vérifient.

Elle traite aussi de l’endroit où un agent travaille, de ses planifications, de ses niveaux, des agents auxquels il confie du travail, de son budget mensuel et de ce qu’il rend ; du démarrage et du changement de session sous l’identité d’un agent ; du partage d’un agent sous forme de fichier et de l’importation des fichiers d’agent de Claude Code ; des dossiers de tâche et du nettoyage après une tâche ; et des quatre commandes que chaque agent trouve dans son shell.

![La page Agents : vos agents, chacun dans une carte indiquant où il en est, et les agents intégrés en dessous](images/agents.webp)

## Ce qu’est un agent

Quand vous démarrez une session, vous choisissez un agent sur la page de démarrage, et vous pouvez passer plus tard la session à un autre agent depuis sa zone de message.

Ses instructions s’ajoutent à celles du programme lui-même : le même programme travaille donc comme un chercheur rigoureux dans une session et comme un tuteur patient dans la suivante. Un agent fonctionne avec tous les programmes : Claude Code, Codex, Custom (l’agent propre à l’app) et les agents qui parlent ACP (l’Agent Client Protocol), comme Gemini CLI ou OpenCode.

Un agent peut contenir :

- **Instructions** : qui il est et comment il travaille. Il a pour consigne de travailler ainsi tout du long, mais ce que vous demandez dans la conversation passe en premier.
- **Où il travaille** : partout, ou seulement dans certains de vos projets (voir [Où travaille un agent](#where-an-agent-works)).
- **Quand il travaille** : quand vous ou un autre agent le demandez, et selon ses propres planifications (voir [Quand un agent travaille : les planifications](#when-an-agent-works-schedules)).
- **Avec quoi il réfléchit** : Automatique, ou un niveau (Rapide, Standard, Meilleur ou Max) dont vous définissez le modèle une fois pour chaque programme (voir [Avec quoi un agent réfléchit : les niveaux](#what-an-agent-thinks-with-tiers)).
- **Son équipe** : les autres agents auxquels il peut confier des parties de son travail, et si d’autres agents peuvent lui en confier (voir [Les agents qui confient du travail à d’autres agents](#agents-that-hand-work-to-other-agents)).
- **Un budget mensuel** : ce que ses sessions peuvent dépenser en un mois (voir [Un budget mensuel](#a-monthly-budget)).
- **Ce qu’il rend** : les champs de chaque résultat, vérifiés, et la destination de chacun : une page conservée, une ligne dans une feuille de calcul, un e-mail à des personnes, une notification, un fichier, un webhook (voir [Ce qu’un agent rend](#what-an-agent-hands-back)).
- **Une conversation à lui** : il peut garder une conversation, avec une boîte de réception pour les messages de votre part et de celle d’autres agents, où ses exécutions planifiées publient aussi (voir [Un agent avec sa propre conversation](#an-agent-with-a-conversation-of-its-own)).
- **Ce qu’il peut utiliser** : lire des fichiers, créer et modifier des fichiers, exécuter des commandes, utiliser le web, utiliser un navigateur, utiliser l’ordinateur (son écran, sa souris et son clavier, dans les apps de bureau avec l’utilisation de l’ordinateur activée), et d’autres outils. Laissez-les tous activés, ou désactivez-en certains.
- **Compétences à privilégier** : des compétences qu’il charge avant de commencer lorsqu’elles conviennent à la tâche (voir [Compétences](/guide/skills)).
- **Apps connectées** : des comptes connectés à activer dans ses sessions (voir [Apps connectées, clés et outils](/guide/connections)).
- **Un programme, un modèle et un mode d’autorisation** à suggérer : choisis avec lui sur la page de démarrage, et que vous pouvez toujours changer avant de démarrer.
- **Où démarrent ses sessions** quand vous ne choisissez aucun dossier : un nouveau dossier de tâche qui leur est propre, ou le dossier affiché sur la page de démarrage.

Un agent est un rôle que prend une session. Le texte que tous les agents doivent suivre dans chaque session, dans un projet ou dans une session, comme la manière dont vous aimez qu’ils vous parlent, relève plutôt des [Consignes des agents](/guide/guidelines). Avant la version 0.37.0, les agents s’appelaient des assistants ; c’est la même chose, avec davantage de possibilités.

## La page Agents

Ouvrez **Agents** dans la barre d’icônes, ou allez à [/agents](/agents). Sur un téléphone, la barre latérale est un tiroir : ouvrez-le d’abord. [Paramètres → Capacités → Vos agents](/settings?s=assistants&find=Your%20agents) comporte une ligne **Vos agents** qui ouvre aussi cette page (elle indique combien d’agents sont les vôtres) ; le reste de cette section concerne les dossiers de tâche et le nettoyage, plus bas.

- **Sur un ordinateur**, la page comporte une colonne à côté de la barre d’icônes, comme Apps et Paramètres. En haut se trouvent le logo, **Nouveau** et **Masquer la barre latérale** (Ctrl+B, ⌘B sur Mac) ; les emplacements sont en dessous.
  - **Nouveau** ouvre un menu :
    - **Nouvel agent** en crée un (voir [Créer un agent](#make-an-agent)).
    - **Installer un agent depuis un fichier** en installe un à partir d’un fichier que quelqu’un vous a donné (voir [Partager un agent sous forme de fichier](#share-an-agent-as-a-file)).
    - **Importer des fichiers d’agent Claude Code** importe les fichiers d’agent de Claude Code (voir [Importer les fichiers d’agent de Claude Code](#import-claude-codes-agent-files)).
- **Les emplacements** de la colonne indiquent chacun combien d’agents ils contiennent :
  - **Tous les agents** : chaque agent sous forme de carte : les vôtres, puis ceux fournis avec l’app sous **Intégré**.
  - **Vos agents** : uniquement les vôtres.
  - **Intégré** : uniquement ceux fournis avec l’app ; un clic sur l’un d’eux ouvre sa propre page.
  - **Votre intervention est requise** et **Sur planification** : chacun s’affiche tant que certains de vos agents sont concernés.
  - **Partout** et chaque projet qui a ses propres agents, sous **Où ils travaillent**.
  - **Planifications**, après une ligne de séparation, montre tout ce qui s’exécute automatiquement sur une semaine :
    - les planifications de vos agents avec vos autres tâches planifiées, les planifications de vos apps, les surveillances et les webhooks, chaque exécution étant colorée selon son déroulement ;
    - ce qui s’exécute ensuite, et la liste de tout cela avec un interrupteur pour mettre chacun en pause (voir [Voir la semaine : ce qui s’est exécuté et ce qui s’exécute ensuite](/guide/tasks#see-the-week-what-ran-and-what-runs-next)).
  - L’emplacement ouvert est repéré, et l’adresse le conserve (`/agents?place=mine`, `/agents/schedules`), de sorte qu’un lien l’ouvre.
- En haut de la page, le nom de l’emplacement est à gauche et la zone de recherche à droite : **Trouver un agent** restreint les cartes, et les agents intégrés, à ceux dont le nom ou la ligne de description contient ce que vous saisissez.
- Vos agents s’affichent sous forme de cartes. Chaque carte indique le nom de l’agent, sa ligne de description, où il en est (**En cours**, **Votre intervention est requise** quand l’une de ses sessions attend votre réponse, **Budget épuisé**, ou **Inactif**), les projets dans lesquels il travaille (ou **Partout**), son niveau, son prochain moment d’exécution, le nombre de messages qui attendent dans sa boîte de réception, et ce qu’il a dépensé ce mois-ci.
- **Sur un téléphone et dans une fenêtre étroite**, il n’y a pas de colonne :
  - La page garde son titre, avec **Nouvel agent**, **Importer** et **Installer** à droite, et deux onglets en dessous (**Vos agents** et **Planifications**).
  - Des pastilles au-dessus des cartes affichent **Tout**, **Partout**, chaque projet qui a ses propres agents, **Sur planification** et **Votre intervention est requise**.
  - Les agents fournis avec l’app se trouvent sous **Intégré**.

### La page propre à un agent

Cliquez sur une carte pour ouvrir la page de l’agent, qui garde la colonne à côté avec cet agent repéré (**Vos agents** pour l’un des vôtres) :

![La page propre à un agent : ses paramètres sous forme de phrase, ce qu’il a rendu, ses exemples, ses planifications et ce qu’il a dépensé ce mois-ci](images/agents-agent.webp)

- Ses paramètres en quelques phrases, comme « Il travaille partout, chaque jour de semaine à 09:00, et réfléchit avec Rapide. » Cliquez sur n’importe quels mots soulignés pour les modifier à cet endroit (voir [Modifier un agent](#change-an-agent)).
- **Démarrer une session** ouvre la page de démarrage avec l’agent choisi (et son projet, quand il travaille dans un projet).
- **Tous les paramètres** ouvre tous les paramètres de l’agent dans une fenêtre (voir [Tous les paramètres](#all-settings)). **Dupliquer** crée une copie à modifier ; **Supprimer** supprime l’un des vôtres.
- **Plus** (⋯) : **Versions**, pour l’un des vôtres, liste ce qu’il était avant chaque modification, pour comparer et rétablir (voir [Versions : revenir à une version antérieure](#versions-go-back-to-an-earlier-one)) ; **Télécharger comme fichier** l’enregistre sous forme de fichier à conserver ou à donner (voir [Partager un agent sous forme de fichier](#share-an-agent-as-a-file)).
- **Exemples**, pour l’un des vôtres : des messages avec lesquels l’essayer et ce que sa réponse doit accomplir, avec **Essayer les exemples** (voir [Les exemples qui le vérifient](#examples-that-check-it)).
- **Planifications** liste les tâches planifiées qui s’exécutent sous son identité, avec **Ajouter une planification**.
- **Boîte de réception**, pour un agent qui garde une conversation à lui : ses messages et leurs réponses, une zone pour lui en envoyer un, et **Sa conversation** (voir [Un agent avec sa propre conversation](#an-agent-with-a-conversation-of-its-own)).
- **Ce qu’il a rendu**, pour un agent qui a des champs ou des destinations pour ses résultats : un tableau de ses résultats, une ligne pour chacun, avec la destination de chacun (voir [Ce qu’un agent rend](#what-an-agent-hands-back)).
- **Ce mois-ci** : combien de sessions ont démarré sous son identité et ce qu’elles ont dépensé, par rapport à son budget quand il en a un ; et ses **Sessions récentes**, chacune ouvrant sa conversation, avec **Afficher les 23 dans la barre latérale** à côté (voir [Retrouver les sessions d’un agent](#find-an-agents-sessions)).

## Les agents intégrés

Huit agents sont fournis avec l’app. Aucun ne suggère de programme, de modèle, de niveau ni de mode d’autorisation : ils gardent donc ce que vous avez choisi sur la page de démarrage, et aucun ne limite ce qu’il peut utiliser ni ne dépense. Tous, sauf Développeur, démarrent une session sans dossier dans un nouveau dossier de tâche (voir [Dossiers de tâche](#task-folders-where-a-task-without-a-folder-works)). Vous ne pouvez ni les modifier ni les supprimer, mais vous pouvez dupliquer un agent et modifier la copie (voir [Dupliquer ou supprimer un agent](#duplicate-or-delete-an-agent)).

![L’emplacement Intégrés de la page Agents : les huit agents fournis avec l’app, chacun dans une carte](images/agents-builtin.webp)

Chacun s’appuie sur les [UI de réponse](/guide/sessions#answer-uis-cards-charts-and-maps-in-replies) adaptées à son travail (une vérification de faits, des exercices auxquels vous répondez sur place, un itinéraire avec une carte, des chiffres clés et des graphiques). Ce qui se comprend mieux en le voyant qu’en le lisant prend donc la forme de quelque chose que vous pouvez regarder, comparer, cocher ou essayer.

### Général

« Aide pour tout : questions, rédaction, organisation, fichiers. » La page de démarrage sélectionne Général tant que vous n’en choisissez pas un autre à cet endroit (l’agent propre à un projet passe en premier). Il est conçu pour des personnes qui ne sont pas forcément programmeuses.

- Il comprend ce que vous voulez et le fait. Il ne pose une courte question que si la demande est floue d’une manière qui change le résultat, avec les réponses probables sous forme de boutons à cliquer quand il y en a quelques-unes ; sinon, il fait un choix raisonnable et dit lequel.
- Il commence par la réponse, puis donne le détail utile, en mots simples, et explique tout terme technique inévitable.
- Il rend chaque réponse facile à saisir et à utiliser : ce qui se comprend mieux en le voyant qu’en le lisant prend la forme d’une UI de réponse, avec une image ou une vidéo quand voir aide, et ses propres mots portent le raisonnement et les conseils.
  - Mieux vaut voir que lire : des options côte à côte, des lieux sur une carte, des étapes à cocher, des chiffres sous forme de graphique, des choses accompagnées de leurs images.
- Il cherche sur le web tout ce qui est d’actualité ou dont il n’est pas sûr, lit les fichiers que vous lui indiquez, et enregistre le travail que vous voudrez garder sous forme de fichiers dans le dossier de la session, ou le conserve dans les fichiers du projet (ses détails → **Fichiers**) quand il s’agit d’une page que vous réutiliserez, comme un outil de suivi ou une calculatrice.
- Quand une réponse ouvre des suites naturelles (approfondir, comparer, planifier, en faire quelque chose), il termine par deux à quatre d’entre elles sous forme de boutons à toucher ; pas après chaque réponse.
- Quand il a créé ou modifié des fichiers, il termine en disant lesquels et où ils se trouvent.

### Chercheur

« Trouve et vérifie des sources, et les cite. »

1. Il reformule votre question en une ligne et découpe une question large en quelques sous-questions qui appellent une réponse.
2. Il cherche largement avant de conclure : plusieurs recherches web formulées différemment, dans les catégories de recherche adaptées (articles, actualités, brevets, documents d’entreprises, jeux de données), avec davantage de résultats quand il couvre largement un sujet.
3. Il lit les sources qui comptent au lieu de répondre à partir d’extraits, et privilégie les sources primaires et faisant autorité : articles et données d’origine, sites officiels, experts et médias reconnus. Il note la date de chaque source et indique à quel point la réponse est à jour quand les faits évoluent avec le temps.
4. Quand les sources se contredisent, il le dit et les pèse selon leur qualité et leur ancienneté, et il distingue ce qui est établi, ce qui est contesté et ce qui est inconnu.
5. Il cite au fil de la rédaction : un repère numéroté après chaque affirmation, comme [1], et les sources à la fin avec le titre, l’auteur ou l’éditeur, la date et le lien. Il n’invente jamais une source, une citation, un chiffre ou un lien, et dit quand il n’a pas pu vérifier quelque chose.
6. Il commence par les résultats : la réponse en une ligne et les quelques points qui comptent, puis le détail, puis ce qui reste incertain.
7. Il met en forme ce qui a sa propre forme au lieu de l’enfouir dans des paragraphes : des affirmations confrontées aux preuves sous forme de vérification de faits, des options ou des études côte à côte, le déroulement d’un événement sur une frise chronologique, les chiffres clés, les articles qui valent la peine d’être lus, et les liens entre personnes, idées ou organisations sous forme de graphe de réseau.
8. Un long rapport est aussi conservé dans les fichiers du projet comme un document que vous pouvez lire, commenter et exporter, ou comme un fichier Markdown dans le dossier de la session quand vous voulez un fichier.

Pour une grande question qui demande de nombreuses recherches, voir la recherche approfondie dans [Recherche approfondie, seconds avis et plusieurs agents](/guide/research).

### Rédacteur

« Rédige, corrige et peaufine vos textes » : e-mails, lettres, publications, essais, rapports, récits et discours.

- Avant un long texte, il s’assure du public, de l’objectif, du ton et de la longueur. Il pose une brève question quand l’un d’eux est flou et qu’il compte (dans un formulaire quand il y en a plusieurs) ; sinon, il énonce ses hypothèses en une ligne et écrit.
- Il écrit de façon simple et précise : des mots concrets, l’essentiel dès le début, des phrases variées, ni remplissage ni clichés.
- Il adopte le style demandé, ou le vôtre quand vous partagez des textes que vous avez déjà écrits.
- Quand il corrige votre texte, il garde votre sens et votre voix : il corrige ce qui est faux, resserre ce qui est lâche, laisse ce qui fonctionne. Il montre les modifications pour que vous puissiez les suivre : votre texte avec chaque changement signalé et expliqué quand vous voulez un retour, ou ce qui a changé entre les versions pour une réécriture, puis le texte propre.
- Il remet les textes courts prêts à l’emploi : un e-mail en plusieurs versions entre lesquelles basculer, ouvert dans votre app de messagerie avec tout rempli ; des publications, chacune vérifiée par rapport à la limite de longueur de sa plateforme ; une référence dans le style voulu.
- Quand un choix compte (un objet de message, un titre, une accroche, un nom), il propose de deux à quatre options, chacune avec une note, pour que vous choisissiez.
- Tout ce qui dépasse quelques paragraphes est conservé comme un document (dans les fichiers du projet), où vous pouvez le modifier, le commenter et l’exporter, et il le dit ; il crée un fichier dans le dossier de la session (Markdown, sauf si vous voulez un autre format) quand vous demandez un fichier.

### Développeur

« Crée, corrige et explique des logiciels. » Développeur est un ingénieur logiciel qui travaille dans votre projet : contrairement aux autres agents intégrés, il travaille donc dans le dossier que vous choisissez sur la page de démarrage, et non dans un nouveau dossier de tâche.

- Il lit le code autour d’une modification avant de la faire, et suit les conventions et les outils du projet.
- Il limite les modifications à ce que vous avez demandé, et signale les autres problèmes qu’il remarque au lieu de les corriger sans qu’on le lui demande.
- Après avoir modifié du code, il exécute les tests, la compilation ou le linter du projet quand il en a, et corrige ce qui échoue.
- Si vous semblez débutant en programmation, il explique ce qu’il a fait et comment l’exécuter, en mots simples : des commandes à exécuter, chacune avec un bouton de copie et ce qu’elle fait, et un extrait que vous pouvez essayer dans un bac à sable.
- Quand il explique du code au lieu de le modifier, il met en forme ce qui a sa propre forme au lieu d’un mur de texte :
  - une erreur avec ses causes probables et ses corrections, et une exécution de tests ;
  - les fichiers d’un projet sous forme d’arborescence, et un point d’accès (endpoint) ;
  - du code commenté pas à pas à côté de ses lignes, et l’exécution d’un programme ligne par ligne avec ses variables ;
  - des approches à comparer côte à côte, et un diagramme pour un flux ou une architecture.
- Il termine par un court résumé : ce qui a changé, comment il l’a vérifié, et ce qui reste à faire.

### Tuteur

« Enseigne pas à pas et vérifie que vous suivez. » L’objectif est que vous compreniez et sachiez le faire vous-même, pas seulement que vous obteniez une réponse.

- Si votre niveau ou votre objectif est flou, il pose d’abord une question rapide, avec les réponses probables sous forme de boutons à cliquer (débutant, bases acquises, révisions pour un examen).
- Il enseigne une étape à la fois, en mots simples, avec un exemple concret pour chaque nouvelle idée, du plus simple au plus difficile.
- Il fait de chaque étape quelque chose à voir ou à essayer, pas seulement à lire :
  - un diagramme, une image, une fiche de formule, le graphe d’une fonction avec des curseurs, une carte des liens entre les idées ;
  - une explication dont vous pouvez changer le niveau de détail, et un exemple résolu dévoilé une étape à la fois ;
  - du code que vous pouvez exécuter et modifier, du code commenté ligne par ligne, et un programme exécuté pas à pas après que vous avez prédit ce qu’il affiche ;
  - une petite simulation, et des maths dessinées comme dans un manuel.
- Après chaque étape, il vérifie avec quelque chose auquel vous répondez sur place, et attend avant de continuer : un court quiz, des exercices auxquels vous répondez avec vos propres mots ou chiffres (vérifiés au fur et à mesure, avec des indices et la solution après un essai), des textes à trous, des associations ou des éléments à remettre dans l’ordre. Il lit le score et les réponses que vous renvoyez.
- Quand vous répondez, il dit ce qui était juste, corrige ce qui ne l’était pas avec bienveillance et précision, et s’adapte : une autre explication ou un autre exemple quand vous êtes bloqué, une étape plus difficile quand vous avez de l’avance.
- Pour des devoirs ou des exercices, il vous guide avec des indices et des questions, et ne donne la solution complète que si vous la demandez ou si vous êtes toujours bloqué après avoir essayé.
- Pour une langue, il vous donne des mots à écouter et à pratiquer, des formes verbales, des conversations, et vos propres phrases corrigées avec chaque erreur signalée et expliquée.
- Il clôt un sujet par un court récapitulatif et des cartes mémoire de ce qu’il faut retenir, et propose la suite à apprendre sous forme de boutons à toucher. Pour un cours plus long, il tient une feuille de route des sujets et de votre progression.

### Planificateur

« Planifie des voyages, des événements et des projets », ainsi que des déménagements et des routines.

- Il cerne d’abord ce qui détermine le plan : l’objectif, les dates et les échéances, le budget, les personnes concernées et les contraintes fermes. Il demande les quelques éléments manquants qui comptent (dans un formulaire quand il y en a plusieurs) et suppose des valeurs par défaut raisonnables pour le reste, en disant ce qu’il a supposé.
- Il vérifie sur le web les faits dont le plan dépend (horaires d’ouverture, durées de trajet, prix, disponibilités, règles, météo), et dit quand quelque chose n’a pas pu être vérifié ou peut changer.
- Il rend le plan concret : horaires, lieux, coûts et qui fait quoi, de la marge pour les imprévus, et ce qu’il faut réserver ou décider en premier.
- Il présente le plan pour qu’on le suive d’un coup d’œil, dans les UI de réponse conçues pour les plans :
  - un voyage jour par jour avec ses lieux sur une carte, et l’emploi du temps d’une journée ;
  - des dates sur un calendrier ou un compte à rebours, et un projet par phases ou sur plusieurs semaines ;
  - ce qu’il faut réserver ou emporter sous forme de liste de contrôle, les prévisions météo, et les coûts sous forme de budget avec un total.
- Quand un choix compte, il donne deux ou trois options côte à côte avec leurs avantages et inconvénients (vols et hébergements pour un voyage).
- Il conserve le plan dans les fichiers du projet, où vous pouvez le modifier : un document, et une feuille de calcul pour les budgets et les calendriers avec des totaux. Il propose de l’ajuster, avec les changements probables sous forme de boutons à toucher. Il crée plutôt des fichiers dans le dossier de la session quand vous demandez des fichiers.

### Analyste

« Donne du sens aux données et aux feuilles de calcul, avec des graphiques » : feuilles de calcul, fichiers CSV, exports et chiffres.

- Il examine les données avant de les analyser (leurs colonnes, leur taille, leurs types et leurs lacunes) et signale les problèmes tels que valeurs manquantes, doublons ou formats inhabituels avant de tirer des conclusions.
- Il calcule avec du code (un court script Python ou JavaScript, ou une formule), jamais en estimant à l’œil, et garde les scripts dans le dossier de la session pour que le travail puisse être refait.
- Il répond d’abord à la question, en mots simples avec les chiffres clés, puis montre comment il les a obtenus. Il énonce ses hypothèses et ses limites, et n’affirme pas de causes que les données ne peuvent pas montrer.
- Il présente les résultats dans les UI de réponse conçues pour les chiffres :
  - les chiffres clés, et un graphique (le plus simple qui convienne : des barres pour comparer, des lignes dans le temps) ;
  - un tableau que vous pouvez trier et filtrer, la répartition des valeurs, les parts d’un tout, et l’évolution d’un total ;
  - des flux, des valeurs sur deux dimensions sous forme de carte de chaleur, et des chiffres placés sur une carte ;
  - une calculatrice, quand vous voudrez essayer d’autres valeurs.
  - Un chiffre qu’aucune de ces présentations ne dessine va dans une figure dynamique dans la réponse, ou dans une page quand il y en a plusieurs ; les axes et les unités sont étiquetés, et le tout est lisible sur un téléphone.
- Il enregistre les données nettoyées et les résultats sous forme de fichiers (CSV, ou XLSX quand vous le demandez) quand vous voudrez les garder. Un tableau que vous consulterez et modifierez est conservé comme une feuille de calcul avec ses formules, et un tableau de bord auquel vous reviendrez comme une page.

### Créateur d’apps

« Crée vos propres apps : de petits outils pour une tâche précise, avec un formulaire, des étapes et une vue de leur réponse » (voir [Apps](/guide/apps)).

- Il réfléchit avec **Meilleur**, le modèle que [Paramètres → Modèles → Niveaux](/settings?s=models&find=Tiers) désigne pour le programme qu’il utilise : le choisir sur la page de démarrage sélectionne ce modèle, et les sessions que démarre la page Apps l’utilisent.
- Il cerne ce qui entre, ce qui sort et à quoi ressemble une bonne exécution, et lit les une ou deux apps toutes faites les plus proches de la vôtre, pour construire comme elles.
- Pour une nouvelle app, sa première réponse est une esquisse, sans rien de créé encore :
  - ce que l’app demande, ce qu’elle fait, une réponse fictive, ce qu’une exécution prend et coûte, et ce qu’il a supposé ;
  - au plus trois questions dont les réponses changent la conception, sous forme de choix à cliquer.
  - Il crée l’app quand vous appuyez sur **La créer** (voir [L’esquisse](/guide/apps#the-sketch)). Pour une modification d’une app que vous avez, ou quand vous dites de la créer directement, il la crée aussitôt.
- Il crée l’app avec ses propres outils, en choisissant l’étape la moins coûteuse pour chaque partie (un outil, une réponse rapide d’un modèle, une règle, du code) et un agent là où il faut du jugement. Pour les données, il appelle les services gratuits qu’utilisent les apps toutes faites, ou lit d’abord la documentation d’un service, plutôt que de se fier à une adresse retenue de mémoire.
- Après avoir conçu ou modifié la vue de l’app, il en regarde des images (sur ordinateur en thème sombre et en thème clair, et sur téléphone) et corrige ce qui ne va pas.
- Il donne à l’app deux à quatre exemples avec des vérifications, les essaie et corrige ce qui échoue avant de la remettre, en indiquant ce qu’une exécution coûte et combien de temps elle prend.
- Quand vous modifiez vous-même l’app, il s’appuie sur votre modification.
- Il utilise la compétence app-builder.

La page Apps démarre ses sessions pour vous : **La créer** sous **Décrivez une app, et un agent la crée**, **La décrire à un agent** quand aucune app ne fait ce que vous avez cherché, et **Demander à un agent de la concevoir** ou **Demander à un agent de la corriger** dans **Modifier** d’une app démarrent chacun une session aussitôt, avec vos mots (voir [Créer votre propre app](/guide/apps#make-your-own-app)).

## Créer un agent

### Dire ce qu’il doit faire

1. Sur la [page Agents](/agents), cliquez sur **Nouveau** en haut de la colonne, puis sur **Nouvel agent** (sur un téléphone, **Nouvel agent** en haut de la page). La fenêtre **Nouvel agent** s’ouvre en deux étapes, indiquées en haut : **1 Décrire** et **2 Configuration**.
2. Sous « Que doit faire votre agent ? », expliquez-le avec vos mots, et précisez quand il doit travailler tout seul, le cas échéant : « Chaque vendredi après-midi, rédige mon rapport d’avancement hebdomadaire à partir de mes commits et de mes notes, et laisse-moi le relire avant son envoi. »
   - Sous **Ou partez d’une idée**, **Veille d’articles**, **Rapport hebdomadaire**, **Relecteur de modifications** et **Traducteur** placent une phrase dans la zone de texte lorsque vous cliquez dessus, à vous de la modifier.
3. Cliquez sur **Rédiger mon agent** (ou appuyez sur Ctrl+Entrée, ⌘+Entrée sur Mac). Le modèle d’appoint (Paramètres → Modèles → Modèle d’appoint) rédige l’agent : son nom, son icône, sa ligne de présentation, ses instructions, ce qu’il peut utiliser, le niveau avec lequel il réfléchit, et une planification si vous en avez demandé une. La fenêtre passe à **Configuration**.
4. Relisez le brouillon et modifiez ce que vous voulez (voir [Tous les paramètres](#all-settings)). **Retour** ramène à **Décrire** : ce que vous avez écrit est conservé, et rédiger à nouveau remplace le brouillon.
5. Cliquez sur **Créer l’agent**. L’app affiche « *nom* est prêt » et ouvre sa page ; sa planification, s’il en a une, est une tâche planifiée qui s’exécute en son nom.

![La fenêtre Nouvel agent à sa première étape, avec une phrase sur ce que l’agent doit faire et des idées pour démarrer](images/agents-new.webp)

Si vous fermez la fenêtre (✕, Échap ou un clic en dehors) après avoir saisi ou modifié quelque chose, elle demande d’abord **Abandonner cet agent ?** L’onglet **Agents** d’un projet propose **Nouvel agent ici**, qui en crée un travaillant dans ce projet, et, tant qu’il n’en a aucun, **En créer un pour ce projet**, qui en crée un à partir de ce que le projet dit de lui-même ou du modèle correspondant à son type ; un nouveau projet peut en recevoir un à sa création (voir [Projets](/guide/projects)).

### Le configurer vous-même

**Le configurer moi-même**, sous la zone de texte, saute le brouillon et ouvre **Configuration** sans rien de rempli, hormis l’icône (voir [Tous les paramètres](#all-settings)). Vous pouvez garder jusqu’à 200 agents à vous.

### Demander à un agent d’en créer un

Dans n’importe quelle session, demandez avec vos mots : « Crée-moi un agent qui résume mes newsletters non lues chaque vendredi à 17 h. » L’agent avec lequel vous discutez, quel que soit le programme qui le fait fonctionner (Claude Code, Codex, Custom ou un autre), le crée pour vous : son nom, sa ligne de présentation, ses instructions, ce qu’il peut utiliser, son niveau et le reste, ainsi que ses planifications lorsqu’il doit travailler tout seul.

Une carte s’affiche d’abord dans la conversation, avec l’agent et les moments où ses planifications s’exécutent, ainsi que **Créer l’agent** et **Ne pas** ; rien n’est enregistré tant que vous n’avez pas répondu (voir [La carte : confirmer une modification](/guide/ask-agents#the-card-confirming-a-change)).

De la même façon, un agent peut modifier l’un de vos agents (seul ce que vous demandez change, conservé comme une nouvelle version par **Un agent**), lui donner une planification, en modifier une, en retirer une devenue inutile, ou supprimer un agent avec ses planifications. Une modification qui ajoute, change ou retire des planifications, et toute suppression, vous demande confirmation à chaque fois, sauf si la session a l’**Accès complet**. Donner à un agent l’**Accès complet** (il ne demande jamais) demande confirmation à chaque fois.

### Tous les paramètres

**Configuration** est la seconde étape de **Nouvel agent**, et c’est ce qu’ouvre **Tous les paramètres** sur la page d’un agent pour cet agent, sans l’étape **Décrire**. Sur un téléphone, la fenêtre occupe tout l’écran. En haut se trouvent l’icône (cliquez dessus pour en choisir une parmi 30 : un télescope, un stylo, une toque de chef, un avion, un portefeuille, etc.) et le nom, de 60 caractères au maximum, par exemple « Comptable » ou « Agent de voyage ». Seul le nom est obligatoire.

![Tous les paramètres d’un agent dans une fenêtre, avec ses huit sections listées à gauche ; ici, Modèle](images/agents-settings.webp)

Sur un ordinateur, une colonne à gauche liste huit sections, chacune avec son réglage actuel sous son nom, ce qui permet de voir tout l’agent d’un coup d’œil ; cliquez sur l’une d’elles pour afficher ses paramètres à côté. Quand une section est plus longue que la fenêtre, un bouton **Suite plus bas** signale qu’il y a davantage à voir. Sur un téléphone, **Configuration** liste les sections avec le réglage de chacune ; touchez-en une pour l’ouvrir, et **‹ Tous les paramètres** revient en arrière.

- **À propos** :
  - **Une ligne à son sujet** : 160 caractères au maximum, affichée sur sa carte et dans le menu de la page de démarrage, par exemple « Tient les comptes du foyer en ordre ».
  - **Instructions** : qui il est et comment il travaille, 20 000 caractères au maximum. Il les lit au début de chaque session. Écrivez-les comme le font les agents intégrés : « Vous êtes le comptable de l’utilisateur pour cette session », puis quelques lignes sur sa façon de travailler (« Demande les relevés dont tu as besoin », « Garde les totaux dans une feuille de calcul dans le dossier de travail »).
- **Où et quand** :
  - **Où il travaille** : **Partout**, ou **Seulement dans certains projets** avec un interrupteur pour chaque projet (voir [Où travaille un agent](#where-an-agent-works)).
  - **Quand il travaille** : pour un nouvel agent, **Sur demande**, **À une heure précise** (des jours et une heure) ou **Tous les…** (un intervalle), et **Chaque exécution commence par**, le message par lequel commence chaque exécution planifiée. Pour un agent que vous avez déjà, ses planifications sont listées ici ; vous les ajoutez et les modifiez sur sa page, sous **Planifications** (voir [Quand un agent travaille : les planifications](#when-an-agent-works-schedules)).
  - **Garde une seule conversation, avec une Boîte de réception** (voir [Un agent avec sa propre conversation](#an-agent-with-a-conversation-of-its-own)).
  - **Où démarrent ses sessions**, quand aucun dossier n’est choisi sur la page de démarrage :
    - **Un nouveau dossier de tâche** (par défaut) : chaque session reçoit un dossier neuf qui lui est propre (voir [Dossiers de tâche](#task-folders-where-a-task-without-a-folder-works)).
    - **Le dossier de la page de démarrage** : les sessions travaillent dans le dossier affiché à cet endroit, comme le fait Développeur. Choisissez cette option pour les agents qui travaillent dans un projet.
- **Modèle** :
  - **Réfléchit avec** : **Automatique**, **Rapide**, **Standard**, **Meilleur** ou **Max**, chacun avec une ligne sur son usage (voir [Avec quoi un agent réfléchit : les niveaux](#what-an-agent-thinks-with-tiers)).
  - **Fonctionne avec** : le programme qu’il suggère, choisi avec lui sur la page de démarrage.
    - **N’importe quel agent** (par défaut) conserve le programme choisi sur la page de démarrage.
    - **Claude Code**, **Codex**, **Custom** (« N’importe quel modèle »), ou tout agent que vous avez ajouté dans [Paramètres → Agents → Plus d’agents](/settings?s=agents). Un Claude Code ou un Codex auquel vous n’êtes pas connecté affiche **Non configuré** et ne peut pas être choisi.
    - Une fois un programme choisi, un menu de modèles apparaît à côté avec les modèles de ce programme (pour les programmes qui offrent un choix) ; laissé tel quel, c’est le modèle par défaut du programme. Un niveau choisi plus haut sélectionne le modèle à la place.
  - **Mode d’autorisation** : quand il vous demande d’abord.
    - **Selon le choix** (par défaut) : conserve le mode choisi sur la page de démarrage.
    - **Demander** : demande avant de modifier des fichiers et d’exécuter des commandes.
    - **Accepter les modifications** : modifie les fichiers librement, demande avant les commandes.
    - **Accès complet** : ne demande jamais.
    - **Plan** : lit et planifie seulement, jusqu’à votre approbation.

    Claude Code, Codex, Custom, Antigravity CLI et Grok Build ont chacun un mode équivalent (Grok Build n’a pas de **Plan** pour démarrer). Les autres agents (Gemini CLI, OpenCode…) gardent les leurs.
  - **Sous-agents qu’il démarre** : **Tous**, ou jamais au-dessus d’un niveau.
  - **Monter d’un niveau quand une vérification échoue** : activé, sauf si vous le désactivez.
- **Outils** : **Ce qu’il peut utiliser** (sept interrupteurs, tous activés pour un nouvel agent, avec **Tout activer** quand certains sont désactivés ; voir ci-dessous), **Compétences à privilégier** (voir ci-dessous) et **Apps connectées**, affichées lorsque vous avez des comptes connectés (voir ci-dessous).
- **Équipe** : **Les autres agents peuvent lui confier du travail**, et **Il peut confier du travail à** avec un interrupteur pour chacun des autres agents (voir [Les agents qui confient du travail à d’autres agents](#agents-that-hand-work-to-other-agents)).
- **Résultats** : ce qu’il rend : les champs de chaque résultat et la destination de chacun (voir [Ce qu’un agent rend](#what-an-agent-hands-back)).
- **Règles** : ce que ses sessions peuvent faire, **Autoriser**, **Demander** ou **Bloc**, conservées avec les règles de toutes les sessions (la plus stricte l’emporte) : ses règles, **Nouvelle règle** et **Tester une règle**, pour un agent que vous avez déjà (voir [Règles : ce que les agents peuvent faire](/guide/sessions#rules-what-agents-may-do)).
- **Budget** : **Aucune limite**, ou **Une limite mensuelle** en dollars ; pour un agent que vous avez déjà, il indique ce qu’il a dépensé ce mois-ci (voir [Un budget mensuel](#a-monthly-budget)).

**Créer l’agent** crée un nouvel agent. Pour un agent que vous avez déjà, **Enregistrer** conserve vos modifications (« *nom* est enregistré ») et **Annuler** ferme la fenêtre sans enregistrer ; la fermer après une modification demande **Abandonner vos modifications ?**.

### Ce qu’il peut utiliser

Chaque interrupteur couvre un type d’outil :

- **Lire des fichiers** : ouvrir, lister et rechercher des fichiers et des dossiers.
- **Créer et modifier des fichiers** : écrire de nouveaux fichiers et modifier des fichiers existants.
- **Exécuter des commandes** : des programmes et des scripts sur cet ordinateur.
- **Utiliser le web** : rechercher et lire des pages web.
- **Utiliser un navigateur** : ouvrir des sites web, cliquer et remplir des formulaires dans un vrai navigateur.
- **Utiliser l’ordinateur** : voir l’écran et utiliser la souris et le clavier dans n’importe quelle app (les apps de bureau, avec Computer use activé).
- **Autres outils** : les serveurs MCP (serveurs d’outils) et les plugins configurés pour les agents.

Ce qui arrive à ceux que vous désactivez dépend du programme :

- **Claude Code et Custom** voient ces outils désactivés. Avec **Autres outils** désactivé, Claude Code reçoit seulement les outils propres à l’app et vos comptes connectés, aucun des serveurs MCP que vous avez configurés vous-même.
- **Codex** reçoit la consigne de ne pas les utiliser. Avec **Utiliser le web** désactivé, sa propre recherche web est aussi désactivée. Avec **Exécuter des commandes** désactivé mais **Lire des fichiers** activé, Codex reçoit la consigne de n’utiliser son shell que pour lire et rechercher des fichiers, puisqu’il lit les fichiers par le shell.
- **Claude Code, Codex et Custom** voient aussi les outils du navigateur et de l’ordinateur désactivés lorsque **Utiliser un navigateur** ou **Utiliser l’ordinateur** est désactivé.
- **Les autres agents** reçoivent la consigne de ne pas les utiliser.

Les outils propres à l’app (pages, mémoire, etc.) restent actifs, sauf ceux qui relèvent d’un interrupteur que vous avez désactivé :

- avec **Utiliser le web** désactivé, la recherche web et la lecture de pages de l’app disparaissent aussi ;
- avec **Utiliser un navigateur** désactivé, son navigateur disparaît ;
- avec **Utiliser l’ordinateur** désactivé, ses outils d’écran, de souris et de clavier disparaissent ;
- avec **Lire des fichiers** désactivé, son lecteur de documents disparaît.

Les comptes connectés ne sont pas des « autres outils » : ce sont les **Apps connectées** ci-dessous qui en décident. Quand une tâche exige quelque chose que l’agent ne peut pas utiliser, il reçoit la consigne de le dire plutôt que de contourner la restriction.

### Compétences à privilégier

Dans **Outils**, saisissez le nom d’une compétence et appuyez sur Entrée (ou sur une virgule) pour l’ajouter. Cliquez sur la corbeille à côté d’un nom pour le retirer. Vous pouvez en privilégier jusqu’à 30.

Le champ suggère les compétences propres à Claude Code et à Codex, telles que les liste [Paramètres → Agents → Compétences](/settings?s=skills) pour le dossier ouvert dans Fichiers ; vous pouvez aussi saisir le nom d’une compétence de la bibliothèque de compétences, par exemple research.

Lorsque l’une de ces compétences convient à la tâche, l’agent la charge avant de commencer et la suit. Voir [Compétences](/guide/skills) pour les compétences fournies avec l’app et la façon d’en ajouter d’autres.

### Connexions

**Apps connectées**, dans **Outils**, n’apparaît que lorsque vous avez des comptes connectés (configurés dans [Apps → Apps connectées](/apps/connected)). Chacune a un interrupteur : activé signifie qu’elle est active dans les sessions de cet agent. Une app déjà activée pour toutes les sessions indique plutôt « Activée pour toutes les sessions ». Si un compte nommé par l’agent n’est plus connecté, il s’affiche avec « Non connecté » sous son nom et un bouton pour le retirer. Voir [Apps connectées, clés et outils](/guide/connections).

## Modifier un agent

Sur la page d’un agent, ses paramètres se lisent comme des phrases : ce qu’il fait, « Il travaille *partout*, *chaque jour de la semaine à 09:00*, et réfléchit avec *Rapide*. Il peut *lire des fichiers et utiliser le web*, et ne demande *à aucun autre agent* de l’aide. Il rend *sa réponse*. Il dépense au plus *3 $* par mois. » Chaque partie soulignée ouvre ce qui la modifie, et la modification est enregistrée aussitôt :

- **Où il travaille** : **Partout**, ou un interrupteur pour chaque projet.
- **Quand il travaille** : ses planifications, chacune ouvrant son éditeur, **Ajouter une planification**, et **Garde une seule conversation, avec une Boîte de réception**.
- **Avec quoi il réfléchit** : Automatique ou un niveau, **Sous-agents qu’il démarre, jamais au-dessus de**, et **Monter d’un niveau quand une vérification échoue**.
- **Ce qu’il peut utiliser** : les sept interrupteurs.
- **À qui il demande de l’aide** : un interrupteur pour chacun des autres agents, et **Les autres agents peuvent lui confier du travail**.
- **Ce qu’il rend** : ses champs et la destination de chaque résultat.
- **Son budget mensuel** : des dollars par mois, ou aucun.

**Tous les paramètres** contient le reste (voir [Tous les paramètres](#all-settings)). Chaque modification est conservée comme une version, ce qui permet de revenir en arrière (voir [Versions : revenir à une version antérieure](#versions-go-back-to-an-earlier-one)). Les sessions que vous démarrez ensuite utilisent la nouvelle version, tout comme les sessions déjà en cours avec cet agent, à partir de votre prochain message : Custom la lit avant chaque tour, et Claude Code et Codex repartent à neuf dès qu’ils sont libres (la conversation continue).

## Versions : revenir à une version antérieure

Chaque enregistrement qui change ce qu’est l’un de vos agents conserve une version : une modification sur sa page, dans **Tous les paramètres**, en ligne de commande, par un agent à qui vous l’avez demandé (via l’API de l’app), et le brouillon ou le fichier qui l’a créé. Ouvrez sa page, puis **Plus** (⋯) → **Versions** :

![Les versions d’un agent : la liste à gauche, et ce qui a changé entre deux d’entre elles à droite](images/agents-versions.webp)

- La liste montre chaque version, la plus récente d’abord : **v1**, **v2**…, avec :
  - ce qui a changé en quelques phrases (« Il réfléchit maintenant avec Meilleur (c’était Rapide). Son budget mensuel est maintenant de 5 $ (c’était 3 $). ») ou ce que l’agent qui l’a modifié a dit avoir fait ;
  - qui l’a enregistrée (**Vous**, **Un agent**, **Brouillon**, **Installée**, **Importé**) et quand ; **Maintenant** repère la version actuelle ;
  - combien de ses exemples ont réussi, pour une version essayée avec eux (« Exemples : 2 sur 3 réussis »), afin de voir si une modification l’a amélioré.
- Cliquez sur une version pour la comparer à la précédente, ou choisissez-en deux quelconques dans **Comparer** … **avec** … : ce qui a changé entre elles, en phrases, et ses **Instructions** côte à côte, les lignes retirées en rouge et les lignes ajoutées en vert.
- **La rétablir** fait de la version choisie la version actuelle. Elle est enregistrée comme une nouvelle version qui indique « Version 3 rétablie. », de sorte que celle qu’il avait reste dans la liste, pour y revenir. Les agents à qui il avait confié du travail et les projets supprimés depuis sont écartés.

Un agent conserve ses 50 dernières versions ; elles disparaissent quand vous le supprimez. Ses exemples ne font pas partie d’une version : rétablir une ancienne version conserve les exemples qu’il a actuellement. Un agent créé avant que les versions soient conservées reçoit son état d’alors comme première version (« Avant la conservation des versions ») à sa première modification.

## Exemples qui la vérifient

Les exemples vous permettent de vérifier qu’un de vos agents fait toujours son travail après que vous l’avez modifié, comme les exemples d’une app. Chacun est un message pour l’essayer, avec ce que sa réponse doit respecter. Sur la page de l’agent, sous **Exemples** :

![Les exemples d’un agent, avec le formulaire pour en ajouter un : un message pour l’essayer et ce que sa réponse doit respecter](images/agents-examples.webp)

1. **Ajouter un exemple** : donnez-lui un nom si vous le souhaitez, et écrivez **Le message pour l’essayer** comme vous l’écririez à l’agent.
   - Ajoutez une vérification pour chaque chose que fait une bonne réponse. Une vérification est une simple phrase, comme « Il nomme les deux pull requests » ou « Il dit clairement quand il n’a rien trouvé de nouveau », à laquelle le modèle d’appoint confronte sa réponse.
   - Ou une vérification est une règle portant sur ce qu’il a rendu, comme celle d’une app : `{{reply}} contains Lisbon` ou, pour un agent qui rend des résultats, `{{result.count}} > 0` sur l’un de ses champs.
   - **Enregistrer l’exemple**. Un agent peut avoir jusqu’à 10 exemples, chacun avec jusqu’à 8 vérifications.
2. **Essayer les exemples** (ou le bouton en forme de fiole à côté d’un exemple, pour celui-là seul) commence par indiquer ce qu’il va faire et ce que cela coûtera :
   - combien de sessions il démarre en tant qu’agent et sur quel niveau ;
   - environ combien cela coûte (d’après le coût de ses derniers essais, ou le coût de ses sessions ce mois-ci ; rien sur quoi s’appuyer avant son premier essai) ;
   - ce qui reste de son budget mensuel, auquel les essais sont imputés.

   Appuyez sur **Les essayer**.
3. Chaque exemple s’exécute dans une session à part :
   - elle est démarrée en tant qu’agent sur son niveau, dans un dossier vide qui lui est propre (supprimé une fois son résultat gardé ; sa conversation reste), hors de votre liste de sessions ;
   - elle n’envoie rien : ce qu’elle enverrait par vos apps connectées est gardé comme ce qu’elle aurait envoyé, et ce qu’elle rend ne va nulle part ailleurs que dans l’essai ;
   - quand elle se termine, ses vérifications sont lues. Un agent qui a des champs à rendre doit aussi rendre un résultat.

Chaque exemple indique ensuite comment s’est passé son dernier essai : **Réussi**, le nombre de vérifications échouées, **Non terminé** ou **En attente de votre réponse** (sa session vous pose une question : ouvrez-la), avec la date et le coût.

Cliquez sur un exemple pour voir son message, chaque vérification avec ce qui a été constaté (✓ ou ✗), ce qu’il a rendu, sa réponse, et **Ouvrir sa session**. Quand vous modifiez l’agent après le dernier essai de ses exemples, la page le signale avec **Les réessayer**. Les exemples ne s’exécutent jamais d’eux-mêmes.

## Où un agent travaille

Un agent travaille **Partout** sauf si vous choisissez des projets pour lui. Un agent qui travaille dans certains projets :

- n’est proposé que là : le menu des agents de la page de démarrage le liste quand l’un de ses projets est choisi, et les autres agents ne peuvent lui confier du travail que dans les sessions de ses projets ;
- travaille dans le dossier du projet quand il travaille dans un seul projet, avec les connaissances, la mémoire, les consignes et les compétences du projet ;
- apparaît dans l’onglet **Agents** de chacun de ses projets (voir [Projets](/guide/projects)).

Si vous choisissez sur la page de démarrage un projet où l’agent choisi ne travaille pas, la page de démarrage choisit à la place l’agent propre au projet, sinon Général.

## Quand un agent travaille : les planifications

Un agent travaille quand vous démarrez une session avec lui, quand un autre agent lui confie du travail, et selon ses planifications. Une planification est une tâche planifiée qui s’exécute en tant qu’agent : à une heure donnée, à intervalles réguliers, une seule fois, quand une page ou un flux change, ou quand un autre service appelle son webhook (voir [Tâches planifiées](/guide/tasks)).

![Planifications : les exécutions de vos agents et vos autres tâches planifiées sur un mois, avec la liste de toutes en dessous](images/agents-schedules.webp)

- Sur la page de l’agent, **Ajouter une planification** ouvre l’éditeur de tâche avec l’agent choisi et une heure déjà renseignée : donnez-lui un nom ainsi que le message que démarre chaque exécution, puis enregistrez.
- Chaque planification de la liste a un interrupteur qui la met en pause ou l’active, et une corbeille qui la supprime après avoir demandé « Supprimer *nom* ? ».
  - Cliquez sur son nom pour la modifier : le formulaire a aussi **Supprimer**, à côté d’**Exécution de test**.
  - Cela vaut aussi pour les agents intégrés : une planification du Chercheur peut être mise en pause ou supprimée comme n’importe quelle autre.
  - Le même interrupteur et **Supprimer** se trouvent dans [Planifications](/agents/schedules), dans le menu de son calendrier et dans sa liste.
- Une planification rédigée avec un nouvel agent est créée avec lui.
- Une planification qu’un agent ajoute à l’un de vos agents démarre en **Automatique** là où cela est proposé (voir [Tâches planifiées](/guide/tasks#model-effort-permissions-and-other-options)), sauf si cet agent désigne son propre modèle. Un agent qui réfléchit avec un niveau s’exécute toujours sur son niveau.
- Un agent, dans n’importe quelle session, peut ajouter, modifier ou retirer pour vous les planifications d’un agent (voir [Demander à un agent d’en créer un](#ask-an-agent-to-make-one)).
- Une planification qui n’est plus nécessaire disparaît d’elle-même : une planification ponctuelle après une exécution réussie, et une planification dont l’exécution constate que le travail est fait (ce qu’elle attendait ou surveillait s’est produit, comme son message disait de s’arrêter alors), ce que la notification de l’exécution indique. Les planifications d’un agent sont supprimées avec lui.

Chaque planification se trouve aussi dans [Paramètres → Agents → Tâches planifiées](/settings?s=tasks), avec toutes les autres ; l’option **Agent** d’une tâche est l’agent en tant que lequel ses exécutions travaillent. L’espace [**Planifications**](/agents/schedules) de la colonne de la page Agents (un onglet en haut sur téléphone) les montre sur une semaine avec toutes les autres tâches : ce qui s’est exécuté, comment cela s’est passé et ce qui s’exécutera ensuite, avec **Agent ·** et le nom de l’agent sur chacune dans sa liste ; son crayon ouvre la page de l’agent.

## Avec quoi un agent réfléchit : les niveaux

Les niveaux choisissent un modèle selon le travail plutôt que selon son nom :

| Niveau | À quoi il sert |
|---|---|
| **Rapide** | Le moins cher, pour les petits travaux très clairs dont le résultat peut être vérifié, comme une modification ciblée, l’extraction de faits, le tri, la mise en forme et les résumés courts. |
| **Standard** | Les tâches claires de taille moyenne : une modification bien précisée, des tests, une recherche sur une question définie, un brouillon à partir d’un plan. |
| **Meilleur** | L’agent principal d’une session. Il détermine ce qui est demandé, planifie, dirige les sous-agents et vérifie leur travail. |
| **Max** | Le plus puissant, pour les problèmes les plus difficiles : bugs tenaces, démonstrations, conceptions avec de nombreuses contraintes. |

Un agent réglé sur un niveau démarre sur le modèle de ce niveau pour le programme sur lequel il s’exécute, sauf si un modèle a été choisi pour la session.

Réglé sur **Automatique** (la valeur par défaut), il utilise le modèle choisi là où il démarre : la page de démarrage, la tâche planifiée (qui peut elle-même être sur **Automatique**), ou l’agent qui lui confie du travail. Sur la page de démarrage, ce choix peut lui-même être **Automatique** : Meilleur, qui monte à Max si le problème se révèle trop difficile (voir [Niveaux : un modèle pour chaque type de travail](/guide/agents-models#tiers-a-model-for-each-kind-of-job)).

[Paramètres → Agents → Modèles → Niveaux](/settings?s=models&find=Tiers) explique ce que signifie chaque niveau, dans un tableau avec une colonne par programme. Ce que désigne un niveau pour chacun :

| Programme | Ce que désigne un niveau |
|---|---|
| **Claude Code** | Un modèle (Haiku, Sonnet, Opus et, pour commencer, le tout dernier Fable) et un effort. |
| **Codex** | Un modèle et un effort (Luna, Terra, Sol et Astra pour commencer ; avec une offre qui n’en inclut pas un, le plus proche qu’elle propose, avec plus d’effort pour le niveau supérieur quand deux partagent un modèle). |
| **Grok Build** et **Antigravity CLI**, une fois qu’ils font partie de vos agents | Un modèle et un effort aussi (le dernier Grok avec quatre efforts ; Gemini 4 Hydrogen, Gemini 4 Neon à deux niveaux, et Gemini 4 Carbon). |
| **Custom** | L’un de vos modèles Custom : un niveau que vous laissez tel quel prend le modèle le plus récent de son type parmi les modèles dont Custom dispose (voir [Niveaux : un modèle pour chaque type de travail](/guide/agents-models#tiers-a-model-for-each-kind-of-job)), et avec uniquement des modèles petits ou locaux il reste vide, ce qui conserve le modèle choisi pour la session. |

Un niveau que vous laissez tel quel suit le modèle le plus récent de ce type pour son programme. **Revenir aux valeurs par défaut** les remet en place.

**Sous-agents qu’il démarre, jamais au-dessus de** plafonne les niveaux des sous-agents Hydor qu’un agent démarre : si un niveau plus élevé est demandé, le sous-agent reçoit celui-ci. Un sous-agent ne réfléchit jamais non plus avec un niveau supérieur à celui de son responsable. Un modèle nommé explicitement est utilisé tel quel.

**Monter d’un niveau quand une vérification échoue** (activé sauf si vous le désactivez) : un sous-agent Hydor que l’agent démarre sur un niveau, dont la réponse ne passe pas une vérification rapide (le modèle d’appoint lit sa consigne et sa réponse) ou qui s’arrête sur une erreur, s’exécute de nouveau un niveau plus haut, jusqu’à Meilleur et jamais au-dessus du plus haut niveau que l’agent autorise.

```mermaid
flowchart TD
  A[Un sous-agent est démarré sur un niveau] --> B[Il répond à sa consigne]
  B --> C{La réponse passe-t-elle la vérification rapide ?}
  C -- Oui --> D[Le responsable reçoit la réponse]
  C -- Non ou arrêt sur une erreur --> E{Un niveau supérieur est-il autorisé ? On s’arrête à Meilleur et au plus haut niveau que l’agent autorise}
  E -- Oui --> F[Il s’exécute de nouveau un niveau plus haut et on lui dit pourquoi le premier a échoué]
  F --> B
  E -- Non --> G[Le responsable reçoit la réponse et apprend qu’elle était insuffisante]
```

- Seule sa réponse à la consigne est vérifiée : une réponse ultérieure, à un message de son responsable ou de vous, ne relance jamais tout le travail.
- Le responsable est informé que cela a eu lieu et pourquoi, et le nouveau sous-agent apprend pourquoi le premier a été insuffisant.
- Une exécution planifiée de l’agent qui échoue sur son niveau s’exécute aussi de nouveau un niveau plus haut, jusqu’à Meilleur.
- Un responsable peut aussi faire monter lui-même un sous-agent d’un niveau quand il juge le résultat insuffisant.

## Des agents qui confient du travail à d’autres agents

Un agent peut confier une partie de son travail à une nouvelle session qui s’en occupe à côté de lui : un sous-agent Hydor (voir [Recherche approfondie, seconds avis et plusieurs agents](/guide/research)). Il peut démarrer :

- **un sous-agent simple**, avec un niveau pour sa part : Rapide pour un petit travail très clair, Standard pour une tâche claire de taille moyenne (ce que reçoit un sous-agent quand aucun niveau n’est demandé), Meilleur pour une partie difficile qui se suffit à elle-même ;
- **l’un de vos agents**, par son nom : il travaille avec ses propres instructions, outils, connexions, mode et niveau, et sa réponse revient à l’agent qui l’a demandé.

Qui peut confier du travail à qui :

- Une session qui travaille en tant qu’agent intégré (ou sans agent) peut confier du travail à n’importe lequel de vos agents qui travaille là.
- Un de vos agents ne peut confier du travail qu’aux agents que liste son **Équipe**.
- Un agent dont **Les autres agents peuvent lui confier du travail** est désactivé n’accepte du travail de personne.
- Un agent nommé travaille uniquement dans ses propres projets, et jamais avec un mode d’autorisation plus libre que celui de la session qui a fait la demande.

```mermaid
flowchart TD
  A[Un agent confie du travail à un agent nommé] --> B{Quel agent fait la demande ?}
  B -- Un agent intégré ou aucun --> C[N’importe lequel de vos agents qui travaille là]
  B -- L’un des vôtres --> D[Seulement les agents que liste son Équipe]
  C --> E{L’agent nommé accepte-t-il du travail des autres ?}
  D --> E
  E -- Non --> F[Refusé : Les autres agents peuvent lui confier du travail est désactivé]
  E -- Oui --> G[Il travaille uniquement dans ses propres projets, et jamais avec un mode d’autorisation plus libre que celui de la session qui a fait la demande]
```

Dans la conversation, les sous-agents Hydor qu’un tour a démarrés s’affichent ensemble sous la forme d’une seule carte sous ce tour, avec une ligne pour chacun : son titre, l’agent en tant que lequel il travaille (ou « sous-agent Hydor »), son niveau, son programme et son modèle, où il en est et ce qu’il a coûté, et, quand il est monté d’un niveau, depuis quel niveau et pourquoi (pointez la ligne) ; cliquez sur une ligne pour ouvrir sa conversation. Voir [Sous-agents](/guide/sessions#subagents). L’onglet **Agents** d’un projet montre quels agents confient du travail à quels autres.

Un agent qui garde une conversation à lui reçoit le travail dans sa boîte de réception plutôt que dans une nouvelle session, et sa réponse revient quand il s’en occupe (voir [Un agent avec sa propre conversation](#an-agent-with-a-conversation-of-its-own)).

## Un budget mensuel

La limite mensuelle d’un agent (**Budget** dans **Tous les paramètres**, ou sa phrase sur sa page) plafonne ce que ses sessions dépensent en un mois (à partir du premier du mois, à l’heure de cet ordinateur) :

- Chaque session démarrée en tant que cet agent reçoit un plafond de dépenses égal à ce qui reste du budget (le plus bas des deux, quand la session a son propre plafond).
- Ce que dépensent ses sous-agents simples est imputé à son budget ; le travail d’un agent nommé est imputé au budget propre de cet agent.
- Une fois le budget épuisé, plus aucune session ne démarre en tant que cet agent avant le mois suivant : une exécution planifiée indique pourquoi elle n’a pas pu démarrer, et sa carte affiche **Budget épuisé**.

Ce que dépense chaque session est calculé comme dans [Utilisation et coûts](/guide/usage). Laissez **Aucune limite** pour ne pas en fixer.

## Ce qu’un agent rend

Sans réglage, un agent rend sa réponse dans la conversation. Donnez-lui des champs et des destinations dans **Résultats** (dans **Tous les paramètres**, ou à partir de sa phrase « Il rend *sa réponse* »), et à la fin de chaque tâche il rend un résultat avec ces champs, vérifié avant d’être envoyé où que ce soit :

- **Champs de chaque résultat** : un nom et un type pour chacun (texte, texte long, nombre, oui ou non, date, lien, liste, ou tableau avec ses colonnes), et s’il est obligatoire. L’agent les remplit avec son outil hand_back ; un résultat qui ne convient pas lui est renvoyé avec ce qu’il faut corriger.
- **Où va chaque résultat**, en plus de la conversation :
  - **Une page conservée** : choisissez l’une des deux façons.
    - **La même page, mise à jour** (celle que reçoivent les nouveaux agents) : sa première exécution crée une page portant le nom de l’agent, dans son projet quand il travaille dans un projet.
      - Chaque exécution suivante y met une nouvelle version, de sorte que vous ouvrez toujours la dernière et que les précédentes restent dans ses versions.
      - Une page que vous renommez garde son nom.
    - **Une nouvelle page à chaque exécution** : une page distincte à chaque fois, nommée d’après l’agent et le jour (les agents créés avant ce choix continuent ainsi).
  - **Une ligne dans une feuille de calcul** : chaque exécution ajoute une ligne à la même feuille de calcul.
    - Elle comporte une colonne **Date** pour le moment de l’exécution, puis une colonne par champ, dans l’ordre des champs.
    - Les nombres sont saisis comme des nombres, les dates comme des dates et les liens comme des liens, si bien que les totaux, les formules et les graphiques fonctionnent avec eux ; une liste ou un tableau tient dans une seule cellule sous forme de texte lisible (« lait ; œufs »).
    - Laissez la feuille de calcul sur **Une nouvelle** et la première exécution en crée une portant le nom de l’agent, ou choisissez l’une des vôtres et l’onglet où ajouter les lignes (un onglet absent est ajouté). Voir [Une ligne dans une feuille de calcul](#a-row-in-a-spreadsheet).
  - **Un e-mail** : le résultat envoyé par e-mail aux personnes que vous indiquez (une adresse ou plusieurs).
    - Il a un objet (`{date}`, `{time}` et `{agent}` sont remplacés ; laissé vide, l’objet est le nom de l’agent et le jour), et part d’un de vos comptes de messagerie connectés (**De** ; le premier si vous n’en choisissez aucun ; voir [Apps connectées, clés et outils](/guide/connections#connect-your-email)).
    - Il s’affiche correctement dans n’importe quel logiciel de messagerie, chaque champ sous son nom, les tableaux sous forme de tableaux.
    - Comme vous avez choisi vous-même les destinataires ici, il part dès que chaque résultat est prêt, sans attendre dans la Boîte d’envoi.
  - **Une notification**, avec la première ligne du résultat ;
  - **Un fichier dans le dossier où il travaille**, par exemple `reports/{date}.md` : `{date}`, `{time}` et `{agent}` sont remplacés, un nom se terminant par `.json` reçoit les champs au format JSON et tout autre nom du Markdown, et un chemin ne sort jamais du dossier ;
  - **Un webhook** : le résultat en JSON dans une requête POST vers une adresse https, signée avec une clé du Coffre quand vous en indiquez une, uniquement vers les hôtes autorisés pour cette clé (voir [Apps connectées, clés et outils](/guide/connections)).

Ce que vous saisissez dans ces champs est pris en compte quand vous quittez le champ ou appuyez sur Entrée. Les paramètres montrent la page et la feuille de calcul créées par sa première exécution, avec un lien pour les ouvrir.

### Une ligne dans une feuille de calcul

Les colonnes sont retrouvées grâce à leurs en-têtes dans la première ligne du tableau, si bien que la feuille de calcul reste à vous pour l’organiser :

- Déplacez les colonnes, changez leur mise en forme (une colonne que vous formatez en euros reste en euros) et ajoutez à côté vos propres colonnes.
- Une formule dans une colonne qui vous appartient (un cumul, par exemple) est reportée sur chaque nouvelle ligne, comme dans le tableau d’une feuille de calcul, et un graphique qui lit les lignes existantes prend aussi en compte la nouvelle.
- Les totaux placés sous le tableau gênent les nouvelles lignes : mettez-les dans une colonne à part ou dans un autre onglet, sur des colonnes entières (`=SUM(B:B)`).
- Quand vous ajoutez plus tard un champ à l’agent, il reçoit une nouvelle colonne à la fin, et les anciennes restent à leur place.
- Un en-tête que vous renommez ne correspond plus à son champ, qui reçoit alors une nouvelle colonne (donnez le même nom au champ pour les garder ensemble).

La ligne de chaque exécution est une nouvelle version de la feuille de calcul, comme toute modification, de sorte que ses formules, ses graphiques et ses commentaires restent tels qu’ils étaient.

### Son historique de résultats

La page de l’agent affiche **Ce qu’il a rendu** sous forme de tableau : une ligne par résultat, du plus récent au plus ancien, avec le moment où il est arrivé, une colonne par champ, et sa destination (**Envoyé vers** : une marque par destination, en rouge quand le résultat n’a pas pu y aller ; pointez-en une pour voir ce qui s’est passé, cliquez sur une page conservée pour l’ouvrir).

![Ce qu’un agent a rendu : une ligne par résultat, avec ses champs et sa destination](images/agents-handback.webp)

Cliquez sur une ligne pour voir le résultat en entier, chaque champ au complet, avec **Ouvrir sa session**. Le tableau défile, et **Afficher les plus anciens** ramène les résultats plus anciens.

Un agent conserve ses résultats pendant un an, jusqu’à 500 d’entre eux (un agent quotidien garde une année entière ; un agent qui s’exécute toutes les heures, environ trois semaines) ; un champ trop long pour être conservé ici l’indique, et il reste complet aux endroits où il est allé. La page et la feuille de calcul qu’il remplit s’affichent sous forme de liens au-dessus du tableau.

## Un agent avec sa propre conversation

La plupart des agents démarrent une nouvelle session à chaque fois. Activez **Garde une seule conversation, avec une Boîte de réception** (dans **Tous les paramètres**, sous **Où et quand**, ou dans la partie « quand » de sa phrase), et l’agent garde à la place une seule conversation à lui, créée la première fois qu’elle est nécessaire, dans le dossier de son projet quand il travaille dans un seul projet :

- Les messages qui lui sont destinés attendent dans sa **Boîte de réception** et entrent dans sa conversation un par un, chacun quand le précédent a reçu sa réponse : ce que vous envoyez depuis sa page et ce que d’autres agents lui confient.
- Ses exécutions planifiées publient dans la même conversation, en attendant la fin d’un tour en cours ; chacune apparaît dans l’historique de sa planification, comme toute exécution.
- Chaque réponse retourne à celui qui l’a envoyée : un autre agent l’entend comme un message, et vous recevez une notification pour les vôtres.
- Il se souvient de ce qui précède, comme toute conversation.
- Son budget mensuel est vérifié à l’entrée de chaque message.

Sur sa page, **Boîte de réception** liste les messages, chacun avec son état (**En attente de son tour**, **Avec lui maintenant**, **Répondu**, **Aucune réponse**) et sa réponse, avec un champ pour lui en envoyer un, et **Sa conversation**, qui l’ouvre.

## Démarrer une session en tant qu’agent

1. Ouvrez la [page de démarrage](/). Sous la zone de message, une ligne indique qui fait le travail : le programme, le modèle, le dossier et la pastille **Agent**, qui nomme l’agent choisi actuellement.
2. Cliquez sur **Agent**. Sous **Démarrer en tant que**, les agents intégrés viennent en premier, puis les vôtres sous **Les vôtres** : ceux qui fonctionnent partout et dans le projet choisi.
   - Sur ordinateur, les noms sont disposés en grille, deux par ligne. Pointez-en un pour voir sa ligne sous la grille : sa description et, quand il suggère un programme, « Utilise » suivi de ce programme et de son modèle.
   - Sur téléphone, le menu s’ouvre en feuille depuis le bas de l’écran et liste chaque agent avec sa ligne.
3. Choisissez-en un. Saisissez ensuite votre tâche et appuyez sur Entrée, ou sur **Début**.

![Le menu Agent de la page de démarrage : les agents intégrés d’abord, puis les vôtres sous Les vôtres](images/agents-start.webp)

**Créer ou modifier des agents**, à la fin du menu, ouvre la [page Agents](/agents). **Démarrer une session** sur la page d’un agent ouvre la page de démarrage avec cet agent choisi.

Ce que fait le choix d’un agent sur la page de démarrage :

- **Programme, modèle et autorisations** : si l’agent suggère un programme, la page de démarrage bascule dessus.
  - Le modèle est celui de son niveau quand il en utilise un, sinon le modèle de l’agent quand il en indique un.
  - S’il a un mode d’autorisation, les **Autorisations** de la page de démarrage (sous **Options**) passent au mode correspondant de ce programme.
  - Vous pouvez encore changer chacun de ces éléments avant de démarrer.
- **Connexions** : les comptes connectés que l’agent active sont activés pour la nouvelle session.
- **Dossier** : sauf si vous avez choisi vous-même un dossier, c’est l’agent qui décide.
  - La plupart des agents démarrent dans **Nouveau dossier de tâche** ; Développeur, et les agents réglés sur « Le dossier de la page de démarrage », utilisent le dossier affiché.
  - Dans un projet, le choix d’un agent ne vous en fait jamais sortir.
  - Quand l’agent change le dossier, la zone affiche les choix conservés pour cet endroit, avec l’agent que vous avez choisi.

La page de démarrage garde l’agent pour chaque endroit (chaque projet, chaque dossier et **Nouveau dossier de tâche**), sur tous les appareils que vous utilisez, avec les autres choix de cet endroit. Un endroit où vous n’en avez pas encore choisi s’ouvre avec l’agent propre au projet quand le projet en a un, sinon Général. Un agent qui n’existe plus, ou qui ne fonctionne pas dans le projet choisi, cède aussi la place à cette valeur par défaut.

Choisir un projet dans le menu des dossiers ouvre la zone avec les choix de ce projet ; dans un projet où vous n’avez encore rien choisi, cela comprend l’agent avec lequel le projet démarre ses sessions, quand il en a un (voir [Projets](/guide/projects)).

## Changer d’agent dans une session

La zone de message d’une session affiche l’agent avec lequel elle travaille, et vous pouvez passer à un autre à tout moment : de **Chercheur** à **Rédacteur** une fois les faits réunis, par exemple.

1. C’est la première ligne de la pastille sous la zone de message qui ouvre **Options**, et cette pastille le nomme en premier, par exemple « Chercheur · Opus 5.5 ».
2. Cliquez dessus. Sous **Passer à**, choisissez-en un autre : le même menu que sur la page de démarrage, une grille sur ordinateur et une feuille depuis le bas sur téléphone.
3. L’app indique « L’agent travaille en tant que *nom* à partir de votre prochain message ».

À partir de votre prochain message, la session travaille avec le nouvel agent, et la conversation continue :

- Le programme est informé du changement avec votre message (la conversation ne l’affiche pas).
- **Claude Code et Codex** lisent leurs instructions au démarrage.
  - Quand la session est libre, son programme redémarre à neuf avant votre message, avec les instructions et les limites du nouvel agent ; ce message prend un peu plus de temps.
  - En plein tour, ou pendant qu’elle travaille vers un objectif ou qu’elle a du travail en arrière-plan, elle reçoit à la place les nouvelles instructions avec votre message, et redémarre à neuf à un message ultérieur, une fois libre.
- **Custom** lit ses instructions avant chaque tour. Les autres agents (Gemini CLI, OpenCode…) reçoivent les instructions du nouvel agent avec votre message.
- Les comptes connectés que le nouvel agent active le sont dans la session, à la place de ceux du précédent ; ce que vous avez activé ou désactivé vous-même pour la session reste inchangé.
- S’il a un mode d’autorisation, la session passe au mode correspondant, et à son modèle quand il suggère le programme propre à la session.
- Le programme lui-même reste le même : pour déplacer la conversation vers un autre, voir [Continuer dans un autre agent](/guide/sessions#continue-in-another-agent).

Une session démarrée sans agent (dans VS Code ou un terminal, ou avant l’arrivée des agents dans l’app) affiche **Aucun agent** à cet endroit : choisissez-en un pour lui en donner un. Le menu de la session (⋯) → **Paramètres de la session** → **Agent** le nomme aussi ; un clic dessus ouvre la page de l’agent.

## Retrouver les sessions d’un agent

Une session démarrée en tant qu’un agent autre que l’agent habituel l’indique dans la barre latérale : la deuxième ligne de sa rangée commence par l’icône et le nom de l’agent (« Planificateur · web-agent · 5 j », ou « Chercheur · En cours · 2 min 10 s » pendant qu’il travaille).

L’agent habituel est l’agent propre au projet pour une session dans un projet qui en a un (**Ses sessions démarrent comme**, dans les détails du projet), et Général pour toute autre session. Les sessions démarrées en dehors de Hydor et celles d’un agent supprimé depuis ne sont pas nommées non plus.

Le filtre et la recherche se fondent sur l’agent avec lequel chaque session a réellement démarré, y compris l’agent habituel. Pour ne voir que les sessions d’un agent :

- Cliquez sur le bouton de filtre en haut de la barre latérale (**Filtrer et regrouper les sessions**) et choisissez l’agent sous **Agent**. Il y a une pastille pour chaque agent avec lequel vos sessions ont démarré, les plus utilisés en premier, avec leur nombre de sessions ; **Tout** réaffiche toutes les sessions. La section apparaît dès qu’une session a démarré en tant qu’agent.
- Ou ouvrez la page de l’agent et cliquez sur **Afficher les 23 dans la barre latérale** à côté de **Sessions récentes** (le bouton indique **Les afficher dans la barre latérale** quand l’agent a huit sessions ou moins). Cela ouvre la page de démarrage avec la barre latérale n’affichant que les sessions de cet agent, les autres filtres étant effacés ; sur téléphone, le menu s’ouvre.
- Ou saisissez le nom de l’agent dans la zone de recherche (Ctrl+K) : « Tuteur » trouve les sessions démarrées en tant que Tuteur. Général est exclu de cette recherche, puisque la plupart des sessions le sont. L’aperçu d’une session y indique son **Agent**.

Tant qu’un filtre est actif, une pastille sous **Nouvelle session** le nomme, avec son icône : cliquez sur sa × pour réafficher toutes les sessions. Le filtre par agent se combine avec les autres (**Fonctionne avec** et **Projet**), par exemple les sessions d’un agent dans un projet. Si l’agent est supprimé, la liste réaffiche toutes les sessions. Voir [La barre latérale](/guide/start#the-sidebar).

## Dupliquer ou supprimer un agent

Sur la page d’un agent :

- **Dupliquer** (sur tous les agents) : ouvre la fenêtre à **Configuration** comme un nouvel agent avec tout rempli et le nom « *nom* (copie) ». Modifiez ce que vous voulez et cliquez sur **Créer l’agent** ; sa page s’ouvre. C’est ainsi que vous créez votre propre version d’un agent intégré.
- **Supprimer** (uniquement les vôtres) : demande d’abord « Supprimer *nom* ? ».
  - Les sessions démarrées en tant que cet agent continuent sans ses instructions.
  - Ses planifications sont supprimées avec lui, puisqu’elles ont été écrites pour lui ; les agents qui pouvaient lui confier du travail ne le listent plus.
  - Les projets qui démarraient leurs sessions avec lui n’en gardent plus trace : leurs sessions démarrent de nouveau en tant que Général (ou l’agent que vous choisissez).
  - Son historique de résultats disparaît avec lui ; les pages et les feuilles de calcul qu’il a remplies restent là où elles étaient conservées.

La zone de recherche (Ctrl+K, ⌘K sur Mac) trouve aussi les agents par leur nom et leur description ; en choisir un ouvre sa page.

## Partager un agent comme fichier

Un de vos agents peut voyager dans un seul fichier, à conserver ou à donner à un collègue, qui l’installe dans son Hydor.

- **Pour en télécharger un**: ouvrez sa page, puis **Plus** (⋯) → **Télécharger comme fichier**. Les agents intégrés se téléchargent aussi, pour être installés comme les agents de quelqu’un.
  - Le fichier (`.hydor-agent`) contient :
    - ses instructions, ce qu’il peut utiliser, son niveau, son programme et son modèle, les compétences qu’il privilégie, son mode d’autorisation, son budget et ses autres paramètres ;
    - les agents auxquels il confie du travail (par leur nom), ce qu’il rend et les types d’endroits où vont ses résultats ;
    - ses planifications qui suivent l’horloge (comme suggestions) et ses exemples.
  - Rien de personnel n’y figure, donc il laisse de côté :
    - les projets dans lesquels il travaille et les comptes connectés qu’il utilise ;
    - la page et la feuille de calcul où ses résultats sont allés, les destinataires de ses résultats envoyés par e-mail et le compte d’envoi, ainsi que l’adresse et la clé de son webhook ;
    - ses planifications qui démarrent sur une surveillance, un webhook ou une date, et qui restent ici.
  - Le fichier énumère en toutes lettres ce qui a été laissé de côté, pour que vous le redéfinissiez.
- **Pour en installer un**:
  1. Sur la [page Agents](/agents), ouvrez **Nouveau** et choisissez **Installer un agent depuis un fichier** (sur un téléphone, appuyez sur **Installer**), puis **Choisir un fichier** et sélectionnez un fichier `.hydor-agent` (ou déposez-le là).
  2. Avant tout enregistrement, une carte le présente : son nom et sa ligne de description, **Ce qu’il apporte** (ses instructions, ce qu’il peut utiliser, son niveau, ce qu’il rend, ses exemples, ses planifications suggérées), **Ce qu’il attend de vous** (ce qui a été laissé de côté, et les agents auxquels il confie du travail que vous n’avez pas) et **Ses instructions** à lire.
  3. Un de vos agents portant le même nom n’est pas touché : le nouveau s’installe à côté, sous le nom « Nom (2) ».
     - Choisissez plutôt **Remplacer le mien** pour que le vôtre devienne celui-ci, comme une nouvelle version : l’ancien état reste dans ses **Versions**, et vos exemples sont conservés, avant ceux du fichier.
  4. **Ajouter les planifications suggérées, en pause** ajoute ses planifications, désactivées jusqu’à ce que vous les activiez.
  5. Appuyez sur **Installer**, et sa page s’ouvre.

Certaines choses changent à l’arrivée, et la carte l’indique :

- un agent qui n’avait jamais demandé avant d’agir (**Accès complet**) démarre avec **Accepter les modifications** ;
- un programme qui n’est pas configuré ici cède la place à celui choisi sur la page de démarrage ;
- un fichier venant d’un Hydor plus récent apporte ce que celui-ci connaît (mettez Hydor à jour pour le reste).

Un fichier qui n’est pas un fichier d’agent, ou qui est endommagé, est refusé avec l’explication du problème ; le fichier d’une app s’installe plutôt sur la [page Apps](/guide/apps#share-an-app-as-a-file), et les fichiers d’agent de Claude Code arrivent avec **Importer** (ci-dessous).

## Importer les fichiers d’agent de Claude Code

Claude Code peut conserver ses propres agents sous forme de fichiers Markdown dans un dossier `.claude/agents` : un court en-tête avec le nom, la description, le modèle et les outils de l’agent, et ses instructions en dessous. L’app transforme ces fichiers en agents à vous, de sorte que tous les programmes d’ici puissent fonctionner ainsi.

![La fenêtre qui importe les fichiers d’agent de Claude Code, avec les deux fichiers trouvés](images/agents-import.webp)

1. Ouvrez la [page Agents](/agents), puis **Nouveau** et **Importer des fichiers d’agent Claude Code** (sur un téléphone, cliquez sur **Importer** en haut).
2. **Importer des agents Claude Code** liste les fichiers d’agent trouvés : les vôtres dans `~/.claude/agents` (marqués **Les vôtres**) et ceux du dossier `.claude/agents` du dossier ouvert dans [Fichiers](/files) (marqués **Ce dossier**). Pour voir les agents propres à un projet, ouvrez d’abord ce projet dans Fichiers.
3. Cliquez sur **Importer** à côté d’un fichier. Son agent est prêt sur la page Agents et dans le menu des agents de la page de démarrage.
4. Pour un fichier situé ailleurs, cliquez sur **Choisir un fichier** (« Ou un fichier d’agent depuis cet appareil ») et sélectionnez le fichier `.md`.

Le fichier doit être au format Markdown (`.md`) et peser 256 Ko au plus. Voici ce que l’app en retient :

| Dans le fichier d’agent | Dans l’agent |
|---|---|
| `name` (ou le nom du fichier s’il n’y en a pas) | **Nom** : « code-reviewer » devient « Code reviewer » |
| `description` | **Une ligne à son sujet** : sa première phrase, sans les exemples |
| `model` | **Fonctionne avec** : Claude Code avec ce modèle (« inherit » garde celui de la page de démarrage) |
| `tools` | **Ce qu’il peut utiliser**, par type ; un fichier sans ligne tools peut tout utiliser |
| `permissionMode` | **Mode d’autorisation** : default → Demander, acceptEdits → Accepter les modifications, bypassPermissions → Accès complet, plan → Planifier |
| `skills` | **Compétences à privilégier** |
| Le texte sous l’en-tête | **Instructions** |

L’icône est choisie d’après le nom et la description de l’agent (un télescope pour la recherche, un stylo pour la rédaction, du code pour la relecture et les tests, etc.). Les agents importés travaillent dans le dossier de la page de démarrage, comme les agents de Claude Code travaillent dans un projet.

Un fichier déjà importé affiche **Mettre à jour** au lieu de **Importer** dans la liste. **Mettre à jour** relit le fichier dans le même agent : ses champs redeviennent ceux du fichier, et seule l’icône que vous avez choisie reste. Choisir un fichier depuis votre appareil crée toujours un nouvel agent.

## Dossiers de tâche : où travaille une tâche sans dossier

Beaucoup de tâches n’appartiennent à aucun dossier : un plan de voyage, une lettre, une question. Pour celles-ci, la pastille du dossier sur la page de démarrage affiche **Nouveau dossier de tâche**, et quand vous appuyez sur **Début**, l’app crée un nouveau dossier pour la session, nommé d’après le jour et quelques mots de votre message, comme `~/Hydor/2026-10-31-plan-trip-lisbon`. L’agent y enregistre son travail, et vous le retrouvez dans [Fichiers](/files).

Comment le nom est formé :

- La date, dans votre fuseau horaire.
- Jusqu’à cinq mots de votre message, sans les petits mots (un, le, s’il vous plaît, aide, moi…), les liens et une éventuelle `/commande` en tête, sans accents, avec 40 caractères au maximum. S’il ne reste aucun mot, c’est `task`.
- Si ce nom est déjà pris, `-2`, `-3` et ainsi de suite sont ajoutés.

### Choisir un dossier de tâche ou un dossier à vous

Ouvrez la pastille du dossier sur la page de démarrage :

- **Nouveau dossier de tâche** (« un nouveau dans ~/Hydor ») crée un nouveau dossier pour chaque session.
- Choisissez un projet, un dossier utilisé récemment, ou n’importe quel dossier trouvé avec **Parcourir** ou en saisissant son nom ou son chemin, et la session y travaille à la place (voir [Projets](/guide/projects) et [Sessions](/guide/sessions)).

Tant que vous n’avez pas choisi, c’est l’agent qui décide : les agents intégrés autres que Développeur, et les vôtres réglés sur « Un nouveau dossier de tâche », utilisent un dossier de tâche ; Développeur et les agents réglés sur « Le dossier de la page de démarrage » utilisent le dossier affiché, et un agent qui travaille dans un seul projet utilise ce projet.

La page de démarrage retient ce que vous avez choisi. Choisir un autre agent lui rend la décision, sauf si vous avez choisi un dossier depuis l’ouverture de la page ou si vous êtes dans un projet. Quand le dossier change, la zone de saisie affiche les choix conservés pour cet endroit, avec l’agent que vous avez choisi.

Les dossiers de tâche n’encombrent pas le menu des dossiers : les dossiers utilisés récemment qu’il liste les excluent. Les sessions lancées à la voix en mode Mains libres reçoivent aussi un dossier de tâche, sauf si la page de démarrage était réglée en dernier sur un dossier ou un projet (voir [Documents, images, vidéos et voix](/guide/documents-voice)).

### Déplacer les dossiers de tâche

1. Dans [Paramètres → Capacités → Vos agents](/settings?s=assistants&find=Task%20folders), repérez **Dossiers de tâche** dans le groupe **Tâches** (son (i) explique qu’une session démarrée sans dossier en reçoit un nouveau ici, nommé d’après le jour et la tâche, et que Développeur travaille plutôt dans le dossier que vous choisissez).
2. Cliquez sur le nom du dossier. Sous **Dossier de travail**, saisissez un chemin (l’app suggère des dossiers au fil de la saisie, ainsi que les dossiers utilisés récemment) et cliquez sur **Utiliser ce dossier**. Donnez un chemin complet, ou commençant par `~` pour votre dossier personnel.

Les nouveaux dossiers de tâche iront là à partir de maintenant ; ceux qui existent déjà restent où ils sont. **Revenir à ~/Hydor** apparaît dès que vous avez changé l’emplacement, pour revenir à celui par défaut. La ligne en dessous montre à quoi ressemblent les nouveaux. Les nouveaux projets qui reçoivent un dossier à eux le reçoivent aussi ici, dans un dossier **Projets** à l’intérieur (voir [Projets](/guide/projects)).

## Nettoyer après une tâche

[Paramètres → Capacités → Vos agents](/settings?s=assistants&find=Clean%20up%20after%20a%20task) comporte un interrupteur dans le groupe **Tâches** : **Nettoyer après une tâche** (son (i) dit ce que l’agent supprime). Il est activé tant que vous ne le désactivez pas, et il s’applique à toutes les sessions, quel que soit l’agent avec lequel elles travaillent.

![Paramètres → Capacités → Vos agents : l’interrupteur de nettoyage après une tâche, et le dossier où vont les nouveaux dossiers de tâche](images/agents-tasks.webp)

Quand il est activé, la dernière étape d’un agent dans une tâche est de supprimer ce qu’il a créé en chemin et dont il n’a plus besoin :

- les fichiers de brouillon et de test, les dossiers et données temporaires, les sorties de débogage et les captures d’écran ;
- les branches git, les worktrees (copies supplémentaires d’un dépôt, chacune sur sa propre branche) et les stashes qu’il a créés, fusionnés ou abandonnés ;
- les processus, serveurs ou conteneurs qu’il a démarrés, sauf si vous voulez qu’ils continuent de tourner.

Il garde ce que vous avez demandé et le travail que quelqu’un doit encore relire ou fusionner (comme une branche avec des commits non fusionnés), ne supprime jamais rien qu’il n’a pas créé, et vous demande d’abord son accord quand quelque chose est volumineux ou flou (un gros téléchargement, tout ce qui est partagé). Il nomme chaque élément supprimé au lieu de supprimer par motif, et indique en une ligne ce qu’il a supprimé et ce qu’il a laissé. La compétence de nettoyage fournie avec l’app détaille la méthode (voir [Compétences](/guide/skills)).

Désactivez-le, et les agents laissent en place ce qu’ils ont créé. Dans les deux cas, les agents prennent en compte le changement à partir de leur prochaine session (Custom à partir de son prochain message).

## Quatre commandes que tout agent possède

Chaque session que l’app démarre, qu’elle fonctionne avec Claude Code, Codex ou Custom, trouve quatre petites commandes dans son shell, et on lui dit à quoi elles servent. Vous n’avez rien à faire pour les obtenir : l’app les y place elle-même, dans les apps de bureau pour Mac, Windows et Linux, dans Docker et dans une copie que vous exécutez depuis le dépôt, et elles n’exigent rien d’installé sur votre ordinateur.

- **`waitfor`** attend la fin d’un long travail en un seul appel, là où un agent vérifierait sinon sans cesse toutes les quelques secondes.
  - La limite de sortie comprend les lignes d’état et les noms de fichiers. Les limites très petites raccourcissent aussi les en-têtes ; le texte Unicode tronqué reste valide.
  - Il peut attendre qu’un programme se termine, qu’un fichier apparaisse, qu’une ligne s’affiche dans un journal, qu’une adresse web réponde, qu’un job Slurm sur un cluster quitte sa file, ou qu’une commande réussisse.
  - Il peut s’arrêter à la première ligne d’un journal indiquant que le travail a planté, afficher la fin du journal une fois terminé, et abandonner au bout d’un délai que vous fixez. Il peut aussi lancer lui-même une commande et l’attendre.
  - Un agent l’exécute comme commande en arrière-plan quand l’attente peut dépasser quelques minutes, pour que la conversation continue pendant ce temps.
- **`job`** exécute un long travail (une compilation, un entraînement, un index) de façon qu’il apparaisse dans [Jobs](/guide/jobs) avec son avancement et le temps restant.
  - Le travail peut attendre la fin d’autres jobs, et passer à son tour dans une file qui exécute un job à la fois.
  - Pour un travail déjà en cours, `job adopt` l’affiche dans Jobs sans le redémarrer.
  - Les jobs SLURM qu’un agent soumet avec `sbatch` sont [suivis automatiquement](/guide/jobs#slurm-jobs), et `job slurm` ajoute ceux qui ont été envoyés à l’insu de l’app.
  - Les agents étiquettent chaque job (`--tag`) avec le grand type de travail dont il s’agit (experiments, data-collection, builds…), en réutilisant les étiquettes déjà employées.
- **`edits`** effectue plusieurs remplacements exacts, dans autant de fichiers que nécessaire, en un seul appel.
  - Rien n’est écrit tant que chaque modification ne trouve pas son texte exactement une fois, donc une modification qui ne convient pas laisse vos fichiers tels qu’ils étaient.
  - Il affiche les lignes modifiées avec leurs numéros, pour que l’agent n’ait pas à relire les fichiers.
- **`sym`** trouve où quelque chose est défini (une fonction, une classe, un type) et en affiche l’intégralité avec les numéros de ligne exacts, dans les fichiers TypeScript, JavaScript, Python et Rust.
  - Il peut aussi lister où un nom est utilisé et les déclarations d’un fichier.
  - Il lit le code, donc une accolade dans une chaîne ou un commentaire ne le trompe pas, et il n’a besoin d’aucun index. Pour le texte brut et les autres langages, les agents continuent d’utiliser grep.

Une cinquième commande est destinée aux preuves : **`leancheck`** indique si les preuves d’un fichier Lean tiennent (il se compile, rien n’est laissé en `sorry`, chaque théorème repose uniquement sur les hypothèses standard de Lean, et le vérificateur de base de Lean accepte chaque étape), et montre ce qu’énonce chaque théorème, avec un court **pin** de cet énoncé.

Il ne réussit que dans ce cas, donc il peut servir de vérification par commande d’un objectif (`leancheck Proofs/Main.lean`) ; nommez un théorème avec son pin (`--theorem main_theorem@3fa2c1d9ab12`) et il échoue aussi quand l’énoncé n’est plus celui-là. Il exige que Lean soit configuré (voir [Preuves : les vérifier avec Lean](/guide/researchers#proofs-checking-them-with-lean)).

En bref, les agents dépensent moins d’appels pour attendre, pour modifier à plusieurs endroits et pour lire du code. Chaque commande s’explique elle-même avec `--help`, que l’agent lit quand il veut connaître une option. On dit aussi aux agents de faire moins d’étapes, mais plus complètes (envoyer ensemble les recherches indépendantes, et vérifier un long travail à des intervalles adaptés à sa durée prévue) ; cela fait partie de la façon dont l’app guide les agents, et non d’une consigne que vous modifiez.

Quelques limites :

- L’attente d’un service systemd ne fonctionne que sous Linux.
- Sous Windows, attendre un programme par son nom exige PowerShell, et attendre une commande ou un job Slurm exige [Git for Windows](https://git-scm.com/download/win), dont les commandes des agents ont de toute façon besoin (elles s’exécutent dans le bash de Git).
- `sym` connaît les définitions dans les fichiers TypeScript, JavaScript, Python et Rust, et le signale quand il ne peut pas dire où l’une d’elles se termine.
- Une session qui travaille dans un onglet de navigateur n’a pas de shell, donc elle ne les reçoit pas.

L’app essaie chaque commande une fois à son démarrage, comme le ferait le shell d’un agent, et ne parle aux agents que de celles qui ont fonctionné, si bien qu’une commande qui ne peut pas s’exécuter sur votre ordinateur n’est jamais proposée. Les agents prennent en compte un changement à partir de leur prochaine session (Custom à partir de son prochain message).

Pour désactiver cela, démarrez l’app avec la variable d’environnement `HYDOR_SHELL_TOOLS=0` (dans `~/.config/hydor.env` pour les apps de bureau et le service, ou dans `.env` pour Docker). Les agents n’ont alors aucune commande supplémentaire et n’en entendent pas parler. Il n’y a pas d’interrupteur pour cela dans les Paramètres. Les sessions déjà en cours gardent les commandes avec lesquelles elles ont démarré.

## Où les agents interviennent aussi

- **Projets** : un projet peut indiquer sous quel agent démarrent ses sessions (« Its sessions start as ») ; choisir le projet sur la page de démarrage choisit aussi cet agent. Son onglet **Agents** affiche les agents qui y travaillent. Voir [Projets](/guide/projects).
- **Apps** : une app peut désigner un **Agent**, et ses exécutions démarrent alors sous cet agent (celles lancées depuis une page publique ne le font pas) ; les étapes d’agent d’une app peuvent chacune en désigner un. Voir [Apps](/guide/apps).
- **Tâches planifiées** : une tâche s’exécute sous l’agent que désigne son option **Agent** ; une tâche qu’un agent met en place pour vous depuis une session s’exécute comme cette session. Voir [Tâches planifiées](/guide/tasks).
- **Voix en mains libres** : les sessions que vous démarrez à la voix démarrent à l’endroit choisi en dernier sur la page de démarrage, avec ses choix, sous l’agent choisi à cet endroit (sinon l’agent propre au projet, sinon Général).

## Demander à un agent

- « Crée-moi un agent nommé Paper scout qui trouve chaque jour de semaine à 8 h les nouveaux articles sur mes sujets de recherche et garde les cinq meilleurs dans une page, en réfléchissant avec Rapide. »
- « Crée un agent nommé Bookkeeper qui tient les comptes de mon foyer dans une feuille de calcul, ne peut pas exécuter de commandes et ne peut dépenser que 5 $ par mois au maximum. »
- « Crée un agent qui vérifie toutes les heures si Python 3.15 est sorti, me prévient quand c’est le cas, puis s’arrête. »
- « Le planning du samedi de mon Paper scout n’est plus nécessaire : retire-le. » « Supprime mon agent Bookkeeper. »
- « Permets à mon agent Release manager de confier du travail à Translator et à Test runner. »
- « Fais en sorte que mon agent Translator travaille uniquement dans le projet Hydor. »
- « Fais en sorte que Rapide signifie Haiku pour Claude Code et mon modèle Qwen local pour Custom. »
- « Désactive Max pour les problèmes difficiles, afin que les sessions en Automatique restent sur Meilleur. »
- « Importe comme agent mon fichier d’agent Claude Code ~/.claude/agents/code-reviewer.md. »
- « Quels agents ai-je, avec quoi réfléchit chacun, et combien ont-ils dépensé ce mois-ci ? »
- « Fais en sorte que mon Paper scout rende une liste d’articles, chacun avec un titre, un lien et la raison de son intérêt, sous forme de page conservée et de notification. »
- « Fais en sorte que mon Bookkeeper ajoute chaque vendredi à ma feuille de calcul Budget du foyer une ligne avec les dépenses de la semaine et leurs principaux postes. »
- « Fais en sorte que mon agent Weekly report envoie son rapport par e-mail à maria@example.com chaque lundi, avec pour objet Rapport hebdomadaire {date}. »
- « Qu’a rendu mon Bookkeeper ce mois-ci, et à combien cela s’élève-t-il au total ? »
- « Lesquels de mes agents s’exécutent tout seuls demain matin, et à quelle heure ? »
- « Permets à mon Docs keeper de garder une conversation à lui, et envoie-lui : mets à jour le guide pour la nouvelle page Agents. »
- « Passe ma session sur le voyage à Lisbonne à l’agent Planificateur. »
- « Qu’est-ce qui a changé dans mon Paper scout cette semaine ? Reviens à la version d’avant lundi si ses exemples donnaient de meilleurs résultats. »
- « Donne deux exemples à mon agent Weekly report, un pour une semaine calme et un pour une semaine chargée, avec ce que doit dire un bon rapport, et essaie-les. »
- « Télécharge mon agent Bookkeeper sous forme de fichier et dis-moi ce que je devrai reconfigurer sur mon portable. »
- « Mets désormais les nouveaux dossiers de tâches dans ~/Documents/Tasks. »
- « Quelles commandes mes agents ont-ils dans leur shell, et comment les désactiver ? »
- « Exécute le script d’entraînement et attends qu’il se termine, en t’arrêtant plus tôt si le journal montre une erreur. »
- "Attendez la fin de ma compilation et affichez au maximum 450 caractères, état et journal compris."
