# Apps

Une app est une tâche que vous exécutez encore et encore : vous remplissez un court formulaire, vous appuyez sur Exécuter, puis un agent fait le travail et vous rend le résultat, dans une vue conçue pour cela (des pages sur lesquelles cliquer et agir, avec des cartes, des graphiques, des images et des vidéos) ou sous forme de fiche et de tableaux.

Cette rubrique couvre :

- les apps prêtes à l’emploi et l’exécution de l’une d’elles, avec les clés dont une app a besoin ;
- demander à un agent d’exécuter une app à votre place dans n’importe quelle session ;
- créer vos propres apps (étapes, vue, fichiers propres, données, mémoire, écran) ;
- partager une app (une clé d’API, d’autres agents, une page publique, des lignes d’un CSV) et la transmettre sous forme de fichier ;
- les apps web, qui ont leurs propres pages.

Les services auxquels les agents se connectent sont à part des apps : voir [Apps connectées, clés et outils](/guide/connections).

![Apps : les vôtres et les apps prêtes à l’emploi, qui sont déjà installées](images/apps.webp)

L’application Tauri complète pour macOS exécute aussi vos applications web et vos aperçus de développement sur ce Mac.

## Ce qu’est une app

Une app est un petit outil pour une seule tâche, qui vous aide à voir et à trouver des informations : vous répondez à quelques questions, ses étapes cherchent et calculent, et la réponse s’affiche dans une vue conçue pour elle (cartes, graphiques, tableaux, fiches). Les apps sont petites volontairement : chacune répond bien à un seul type de question, plutôt que d’être un gros programme.

Vous utilisez une app de deux façons :

- Ouvrez-la sur la page Apps et remplissez son formulaire.
- Demandez ce qu’elle fait dans n’importe quelle session, et l’agent l’exécute pour vous.

Une app contient tout ce dont une tâche a besoin, sauf les détails qui changent à chaque fois :

- **Le formulaire** : les questions auxquelles on répond avant chaque exécution (« Où allez-vous ? », « Combien de jours »).
- **La tâche** : ce qu’on demande à l’agent de faire, avec les réponses intégrées.
- **La réponse** : les champs du résultat (un résumé, une liste, un tableau) que l’agent remplit quand il a terminé. Une app sans champs de réponse donne à la place la réponse de l’agent.
- **Qui s’en charge** : l’agent, son modèle ou son niveau, son mode et les outils qu’il peut utiliser.

Chaque fois que vous envoyez le formulaire, Hydor lance une **exécution**. Elle peut porter sur une seule tâche ou se dérouler en plusieurs étapes. Certaines exécutions se mettent en pause pour vous demander une réponse ou une approbation. Une fois le résultat prêt, vous pouvez demander des modifications dans le cadre de la même exécution.

Ouvrez la page Apps depuis la vignette **Apps** de la barre d’icônes, ou allez sur [/apps](/apps). Sur un téléphone, la barre latérale est un tiroir : ouvrez-la d’abord. Vous pouvez aussi trouver n’importe quelle app, la vôtre ou une app prête à l’emploi, en tapant son nom dans la zone de recherche (Ctrl+K, ⌘K sur un Mac).

## Se repérer dans la page Apps

Sur ordinateur, la colonne **Bibliothèque** à côté de la barre d’icônes indique la rubrique ouverte et le nombre d’apps. En haut, **Nouvelle app** ouvre le menu de création. **Masquer la barre latérale** et **Afficher la barre latérale** (Ctrl+B) permettent de masquer ou de rétablir la colonne.

![La page Apps : la colonne des rubriques à gauche, la zone de recherche et vos propres apps à droite](images/apps-places.webp)

**Nouvelle app** ouvre un menu :

- **Choisir quoi créer**
- **La décrire à un agent**
- **Partir de zéro**
- **Installer depuis un fichier**

Les rubriques de la colonne :

- **Toutes les apps** : la page entière, telle que décrite plus bas.
- **Favoris** regroupe les apps épinglées, **Récentes** celles que vous avez exécutées récemment et **Vos propres apps** celles que vous avez créées ou ajoutées. Les trois rubriques restent visibles même quand elles sont vides.
- Sous **Catégories**, le nombre d’apps figure à côté de chaque catégorie. Choisissez **Recherche**, **Planification** ou une autre catégorie pour voir vos apps et celles qui sont prêtes à l’emploi.
- **Apps web** : les apps web que vous avez créées ou ajoutées ([Une app web en termes simples](#a-web-app-in-plain-words)).
- **Apps connectées**, après un trait : les services que tous les agents peuvent utiliser, connectés une seule fois, avec les clés qu’ils utilisent ([Ouvrir Apps connectées](/guide/connections#open-connected-apps)). Sa ligne les compte.

La rubrique figure dans l’adresse, donc un lien l’ouvre :

- `/apps`, `/apps?place=pinned`, `/apps?place=recent`, `/apps?place=own`
- `/apps?kind=Research`
- `/apps?place=web`
- `/apps/connected`

Sur téléphone ou dans une fenêtre étroite, le menu sous **Apps** donne accès aux mêmes rubriques, dont **Apps web** et **Apps connectées**. **Nouvelle app** reste en haut.

**Toutes les apps**, de haut en bas (les autres rubriques montrent leur partie seule, sous la même ligne) :

- Dans la rubrique ouverte, recherchez une app par tâche, nom, catégorie, question, champ du résultat ou titre de page. Changer de rubrique efface la recherche. Dans **Toutes les apps**, la recherche porte sur toute la bibliothèque.
  - Chaque mot tapé doit correspondre quelque part, et un pluriel trouve son singulier : « recettes » trouve une app de recettes.
  - Elle cherche parmi les vôtres, les apps prêtes à l’emploi, celles que vous avez désinstallées et les blocs de construction, la meilleure correspondance en premier.
  - Entrée ouvre la première ; Échap vide la zone.
- **Favoris** apparaît en premier. **Utiliser** ouvre le formulaire ou la page d’une app. Sélectionnez l’épingle en haut à droite de sa fiche pour l’ajouter aux favoris ou l’en retirer.
  - **Épingler en haut**, dans le menu **Plus** (⋯) de la fiche d’une app ou dans le menu **Plus** de sa propre page, la place ici, et **Désépingler** au même endroit la retire.
  - Faites glisser une vignette pour la déplacer (sur un téléphone, appuyez d’abord longuement dessus), ou utilisez le menu **Plus** (⋯) de la vignette : **Désépingler**, **Déplacer vers la gauche** et **Déplacer vers la droite**.
  - Jusqu’à 12 apps ; l’app les garde, donc chaque appareil montre les mêmes.
- **Récentes** : les apps que vous avez exécutées dernièrement, chacune une seule fois, la plus récente en premier (jusqu’à 8).
  - Elle compte les exécutions lancées depuis leur formulaire, depuis leur propre page ou écran, ou exécutées pour vous par un agent dans une discussion.
  - Chaque fiche indique ce qui lui a été demandé en dernier, où en est cette exécution et quand.
  - Ses boutons : **Ouvrir le résultat** (une app avec sa propre vue s’ouvre sur sa page), **Y répondre** tant qu’elle attend votre intervention, **La suivre** pendant qu’elle travaille, ou **Ouvrir l’exécution** si elle a échoué ou s’est arrêtée ; et **Exécuter de nouveau**, qui ouvre son formulaire rempli avec les mêmes réponses.
  - **Dernières exécutions**, à côté du titre, déroule vos dernières exécutions (jusqu’à six) sous forme de liste. Avant d’avoir utilisé une app, elles forment la partie, sous ce nom.
  - Les exécutions lancées depuis des lignes d’un CSV et depuis des pages publiques restent hors de cette liste, sous leur propre app. Il en va de même de celles d’une app qui s’ouvre sur sa propre page (Explore), qui y montre ses dernières exécutions.
- **Commencer avec** propose jusqu’à quatre apps installées avant la première exécution, dont **Perspectives météo** et **Planificateur de voyage**. Les apps épinglées restent dans **Favoris**. **En savoir plus** ouvre [Ce qu’est une app](#what-an-app-is).
- La rubrique **Vos propres apps** regroupe les apps que vous avez créées ou installées depuis un fichier. Vous pouvez aussi [choisir quoi créer](#choose-what-to-make). Dès que vous avez quatre apps, le bouton à côté du titre permet de les trier selon trois critères : **Les plus utilisées**, **A à Z** ou **Plus récent**. Cet appareil mémorise votre choix.
- Les apps prêtes à l’emploi sont regroupées selon ce que vous voulez faire, par exemple **Planifier un voyage ou une sortie**. Utilisez les catégories de la bibliothèque pour filtrer la liste. Chaque fiche donne un aperçu des pages que vous pourrez ouvrir dans le résultat.

Chaque fiche, les vôtres aussi, a la même taille. Elle montre :

- son icône, son nom et ce qu’elle fait ;
- de petites marques (pointez-en une pour lire son texte) : sa réponse s’ouvre dans une vue à part, avec des cartes, des graphiques et des tableaux ; elle fonctionne dans les discussions, donc vous pouvez demander ce qu’elle fait dans n’importe quelle session et l’agent l’exécute là ; elle a besoin d’une clé que l’app n’a pas encore ; **Publique** quand sa page publique est ouverte ;
- **Non installée** ou **Bloc de construction** le cas échéant, et la date de sa dernière exécution.

Dans **Plus** (⋯), en bas à droite, vous trouverez les questions du formulaire et les commandes **Ouvrir**, **Épingler en haut** ou **Désépingler** et **Télécharger comme fichier**. Si vous ne trouvez rien dans **Toutes les apps**, **La décrire à un agent** ouvre le Créateur d’apps avec vos mots.

En dessous :

- **Apps prêtes à installer** : présentes dès que vous désinstallez une app prête à l’emploi. Chaque fiche montre son type, ce qu’elle fait et ce que vous en obtenez (les pages de sa vue, comme **Votre voyage**, **Jour par jour**, **Réserver à l’avance** et **Budget** pour le Planificateur de voyage), et **Installer** (voir [Installer ou désinstaller une app prête à l’emploi](#install-or-uninstall-a-ready-made-app)).
- **Blocs de construction** (repliés, avec leur nombre) : de petites apps faites pour servir d’étapes aux vôtres (résumer une page, traduire, répondre à partir du web, classer par types, extraire les faits), avec les blocs que vous avez créés vous-même ; **Ajouter une étape** les propose dans les étapes de chaque app.

L’état d’une exécution s’affiche sous forme de badge : **En attente** (dans la file), **Démarrage**, **En cours**, **Votre intervention est requise** (elle attend une approbation ou une réponse), **Terminé**, **Échec** ou **Arrêtées**.

Déposez le fichier d’une app (`.hydor-app` ou `.json`) n’importe où sur la page pour l’installer : la fiche qui dit de quoi il s’agit s’ouvre d’abord (voir [Partager une app sous forme de fichier](#share-an-app-as-a-file)).

Sur un téléphone, la page tient en une colonne, sans les rubriques (ses deux onglets et les pastilles de types les remplacent). Les apps épinglées et récemment utilisées sont des rangées qui défilent sur le côté, comme les pastilles de types, et les fiches se limitent à leur nom et à ce qu’elles font.

## Utiliser une app prête à l’emploi

Ces apps sont fournies avec Hydor, déjà installées : elles figurent parmi **Vos apps** dès le départ, et les agents peuvent les exécuter pour vous dans vos sessions (voir [Demander à un agent d’exécuter une app pour vous](#have-an-agent-run-an-app-for-you)).

- Chacune fonctionne par étapes : sa page affiche **Comment ça marche**, et **En graphe** (ou **La faire mienne**) les ouvre dans le créateur.
- Chacune rend sa réponse dans une vue qui lui est propre, avec des pages pour ses différentes parties et des boutons qui font des choses (voir [Sa vue](#its-view)).
- Leurs étapes d’agent s’exécutent avec le premier de Claude Code, Codex et Custom connecté ici, sauf si vous [en choisissez un autre](#pick-the-agent-model-effort-and-mode). Leurs étapes rapides interrogent le modèle d’appoint (Paramètres → Modèles).
- Celles qui comportent une question « Me laisser… » ne vous attendent en cours de route que si vous cochez la case et que quelqu’un est là pour répondre : depuis leur formulaire, ou par un agent dans l’une de vos sessions.

**Les apps de recherche et de travail**

- **Rapport de recherche approfondie** : un rapport sourcé sur n’importe quelle question, avec recherche sur le web, recoupement des faits et chaque affirmation citée.
  - Vous indiquez le sujet, ce sur quoi se concentrer, la profondeur et le public visé. **Profondeur**, **Écrit pour** et **Me laisser d’abord vérifier les questions** partent de votre dernière réponse.
  - L’app prépare les questions, les recherche trois à la fois, classe les sources, lit côte à côte les meilleures pages, relance une recherche là où une question manque de sources, puis rédige le rapport avec des citations numérotées. **Me laisser d’abord vérifier les questions** lui fait attendre que vous gardiez ou modifiiez les questions.
  - Sa vue comprend **Résumé** (la question, son degré de certitude et les principaux résultats, chacun avec **Approfondir**, qui lance un rapport à part sur ce point), **Rapport complet** (avec **Copier le rapport**) et **Sources**, que vous pouvez afficher par éditeur.
  - Le rapport est rédigé dans votre langue, ses titres et sa liste de sources aussi. L’app cherche dans la langue qui donne les meilleures sources, et considère comme sources établies les gouvernements, universités, médias publics et agences de presse d’autres pays, pas seulement anglophones.
- **Planificateur de voyage** : un plan jour par jour vérifié par rapport à vos dates (horaires d’ouverture, événements, temps de trajet), avec un budget et ce qu’il faut réserver à l’avance.
  - L’app établit les dates, puis recherche en parallèle les événements et jours fériés, la météo (les prévisions quand le voyage a lieu dans dix jours ou moins), ce qu’il y a à voir, où loger et comment se déplacer.
  - Elle planifie ensuite les journées et additionne le budget. **Me laisser choisir avant la planification** lui fait vous demander où loger et ce qui doit absolument figurer au programme.
  - Ce qu’elle trouve sur la météo, sur ce qui se passe et sur les déplacements est repris tel quel dans la réponse. La zone de chaque jour est recherchée (Open-Meteo, puis OpenStreetMap) pour la carte au lieu d’être devinée, de sorte qu’un road trip garde ses étapes.
  - Un budget dans une autre devise que celle du voyage est converti au taux de Frankfurter, et le budget indique le jour de ce taux.
  - Elle écrit dans votre langue : les jours de la semaine, les nombres et le total du budget sont écrits comme le fait votre langue, les températures sont dans vos unités, et un budget dans une autre devise est converti dans celle de [À propos de vous](/settings?s=apps&find=About%20you).
  - **Qui y va**, **Ce que vous aimez**, **Rythme** et **Me laisser choisir avant la planification** partent de votre dernière réponse.
  - Sa vue comprend ces pages :
    - **Votre voyage** : le voyage en chiffres, le plan, les jours d’un coup d’œil et des astuces. **Décontracté**, **Équilibré** ou **Chargé**, et **+ Un jour de plus**, le replanifient dans ce sens.
    - **Jour par jour** : une chronologie où vous cochez chaque matin, après-midi et soirée, chaque jour étant coiffé d’une image de sa principale curiosité, avec une carte de la zone de chaque jour.
    - Une page pour chaque jour : son image, avec **Copier la journée** et **Recherche** sur sa zone.
    - **Carte** : la zone de chaque jour sur une carte, numérotée et reliée dans l’ordre.
    - **Réserver à l’avance** : une liste à cocher au fil de vos réservations.
    - **Bon à savoir** : la météo pour vos dates et quoi emporter, ce qui se passe avec ses dates, les jours fériés et fermetures, comment arriver et se déplacer.
    - **Budget** : un graphique et chaque estimation.
- **Comparer des produits** : prix actuels, avis indépendants et problèmes connus, pesés selon ce qui compte pour vous, avec un choix clair.
  - Quand vous décrivez un besoin au lieu de nommer des produits, l’app trouve d’abord les options (**Me laisser choisir ceux à comparer**). Puis elle examine chacune, trois à la fois, les note et les classe selon ce qui compte pour vous.
  - Sa vue comprend **Le choix retenu** (le produit avec son image, son prix et ses raisons, et les autres qu’elle a pesés), **Côte à côte** (la note de chacun sur 100 dans un graphique, puis chacun avec son image, ses points forts et ses points faibles, le choix retenu étant marqué), une page pour chaque produit (avec **Rechercher sa solidité**) et **Attention**.
  - Sa réponse nomme aussi **Le choix retenu**, tel que la comparaison le liste, pour les programmes.
  - **Où vous achèterez** part de votre pays dans [À propos de vous](/settings?s=apps&find=About%20you), et les prix viennent d’abord des boutiques de ce pays.
  - L’app distingue les boutiques et les testeurs indépendants de nombreux pays (Grèce, Japon, Espagne, Italie, Pays-Bas, Pologne, Brésil, Allemagne, France et d’autres), de sorte qu’une boutique locale n’est jamais prise pour un avis. Elle écrit dans votre langue, jusqu’au tableau des notes.
- **Questions-réponses sur un document** : des réponses tirées d’un document que vous joignez, chacune avec le passage exact et son emplacement.
  - L’app lit le document, trouve les passages pour chaque question, répond trois à la fois avec un résumé à côté, et fait lire tout le document par un agent quand une question reste sans réponse.
  - Sa vue comprend **Réponses** (chacune avec son passage et son emplacement ; **Trouver une question** les filtre, et **Poser une autre question sur ce document** la relance avec de nouvelles questions et le même fichier) et **Le document**.
  - Elle trouve des passages dans un document de n’importe quelle écriture, japonais et chinois compris, et répond dans la langue de votre question ; une citation reste telle que le document l’écrit.
- **Des notes de réunion aux actions** : décisions, actions avec responsables et dates, questions ouvertes et e-mail de suivi, à partir de notes brutes ou d’une transcription.
  - L’app découpe les notes, en extrait ce qui a été décidé, calcule les échéances à partir d’aujourd’hui, et vous demande qui prend les actions que personne n’a prises (**Me demander qui prend ce que personne n’a pris**). **Qui était là** et cette question partent de la dernière fois.
  - Sa vue comprend **Vue d’ensemble** (qui était là, la réunion en chiffres, le résumé et ce qui a été décidé), **Actions** (cochez chacune une fois faite, ou affichez celles d’une personne), **E-mail de suivi** (avec **Copier l’e-mail**) et **Toujours ouvert**.
  - Elle rédige le résumé, les actions et l’e-mail de suivi dans la langue des notes, et lit chaque échéance qui s’y trouve dans n’importe quelle langue (le modèle la calcule à partir du jour de la réunion, et le programme lit les mots anglais pour le reste).
- **Lettre de motivation** : une lettre pour un poste précis, appuyée sur des éléments réels de votre parcours, avec les lacunes nommées honnêtement.
  - L’app lit l’annonce, détermine ce que le poste demande, se renseigne sur l’entreprise tout en associant vos éléments, rédige la lettre, puis la vérifie et la révise jusqu’à deux fois.
  - Sa vue comprend **La lettre** (sur une page à part, avec **Copier la lettre** ; **Chaud**, **Confiant** ou **Formel**, et **Court** ou **Standard**, la réécrivent dans ce sens), **Pourquoi vous convenez** (chaque exigence à côté de votre preuve) et **Lacunes à combler**, à cocher.
  - **Votre parcours**, **Tonalité** et **Longueur** partent de votre dernière réponse, vous ne collez donc votre CV qu’une fois.
  - La lettre est rédigée dans la langue de l’annonce, puisque l’entreprise la lit ; votre adéquation et les lacunes sont dans la vôtre. Une lettre en japonais, en chinois ou en thaï a ses mots comptés correctement, et l’entreprise peut y être nommée sous l’une ou l’autre forme de son nom.
- **Plan de cours** : un cours minuté, planifié à rebours à partir de ses objectifs, avec activités, vérifications de la compréhension, appui et approfondissement.
  - L’app vérifie les faits enseignés et répartit les minutes pour que le total tombe juste.
  - Sa vue comprend **Vue d’ensemble** (les objectifs, et le matériel à cocher au fur et à mesure que vous le préparez), **Chronologie** (le cours en une seule bande, chaque activité aussi large que ses minutes, puis chaque activité), **Appui et vérifications** et **Plan entier** (avec **Copier le plan**).
  - **Enseigné en** fixe la langue du cours, de ses documents et des titres du plan (laissé vide, c’est votre propre langue). **Apprenants**, **Durée en minutes**, **Paramètre**, **Ce dont vous disposez** et **Enseigné en** partent de votre dernière réponse.
- **Studio de podcast** : une conversation de podcast entre deux personnes autour de ce que disent les sources d’un projet. Elle dure de 2 à 15 minutes et vous pouvez l’écouter dans Hydor ou la télécharger en MP3.
  - Avec le module fourni **Podcast Studio**, Hydor extrait le texte des fichiers `.txt`, `.md` et `.html`, ainsi que des fichiers PDF, Office et OpenDocument, dans le dossier `podcast/` du projet sélectionné. Avant **Exécuter**, le formulaire estime le texte lisible sans appel à une IA. Si les sources et les instructions tiennent ensemble, le rédacteur reçoit le texte intégral. Sinon, le modèle auxiliaire de Hydor lit les documents longs par parties et les condense en notes par fichier centrées sur le sujet, ce qui peut demander plus de temps et d’utilisation du modèle. Il n’y a pas de limite fixe de caractères au total. Les limites de sécurité sur le nombre de fichiers et les octets restent en place. Seuls les fichiers illisibles ou impossibles à condenser sont ignorés, avec leur motif dans l’application. Hydor poursuit avec les autres fichiers. Si aucun fichier n’est lisible, le traitement s’arrête. Les connaissances indexées continuent d’utiliser des extraits sélectionnés et excluent les projets partagés et ceux des membres.
  - Vous choisissez la **Longueur** (2, 3, 5, 10 ou 15 minutes), le public sous **À qui il s’adresse** (des enfants de 6 à 9 ans jusqu’aux chercheurs), ainsi que l’**Expressivité (de 0 à 10)** (0 pour une conversation calme et sobre, 3 amicale et naturelle, 6 animée avec des désaccords cordiaux, 10 très animée). Vous choisissez le **nom** et la **voix** de chaque personne et décidez si vous souhaitez **Générer aussi l’audio**. Gemini TTS propose 30 voix avec une indication de genre. Si vous laissez un nom vide, l’app en choisit un au hasard qui correspond à la voix.
  - Vous relisez le script complet avant d’approuver l’audio. Avec votre accord, ou si **Approuver automatiquement le script** est activé, les répliques exactes, les voix et les indications de diction sont envoyées à Gemini TTS via OpenRouter, ce qui peut entraîner des frais. Les documents sources ne sont jamais transmis à TTS.
  - Les épisodes longs sont générés par sections d’environ 25 répliques puis réunis dans un seul MP3, toujours avec les mêmes deux voix.
  - La vue comprend **Écouter** (l’audio), **Script de la conversation** (chaque réplique avec la personne qui parle, la manière de la dire, sa source et la commande **Copier le script**) et **Sources utilisées**.
- **Synthèse hebdomadaire de l’actualité** : la semaine écoulée sur les sujets que vous suivez, tirée de reportages originaux, avec les doublons fusionnés et la raison pour laquelle chaque article compte.
  - L’app recherche la semaine de chaque sujet, trois à la fois, fusionne les articles identiques, lit les meilleurs et choisit lesquels garder, en laissant de la place pour au moins un article de chaque sujet qui en a un (douze au plus). Un sujet affiche « Aucune vraie actualité cette semaine » seulement quand il n’en avait aucune.
  - Sa vue comprend **Articles** (chacun avec l’image de sa propre page ; affichez ceux d’un sujet, marquez chacun comme lu, ou lancez une **Recherche** sur l’un d’eux) et **Le résumé** (avec **Copier le condensé**).
  - Elle écrit dans votre langue et, quand ce n’est pas l’anglais, cherche l’actualité dans cette langue et en anglais.
  - **Région ou langue** part de votre pays dans [À propos de vous](/settings?s=apps&find=About%20you) ; **Sujets**, **Exclure** et **Longueur** partent de votre dernière réponse. Les sites d’autres pays ne sont pas pris pour des agrégateurs, ni pour des sources non originales, car une liste de sites anglophones ne les inclut pas.
- **Expliquer un contrat** : ce que dit un accord, en mots simples : termes clés, dates, ce qui sort de l’ordinaire, et ce qu’il faut demander avant de signer. Joignez le fichier ou collez le texte.
  - L’app le découpe en clauses, lit les parties côte à côte, et fait jeter un second regard par un agent à tout ce qui est sérieux. **Votre côté** part de votre dernière réponse.
  - Sa vue comprend **En bref** (ce qu’il dit, les signaux d’alerte en chiffres, et les questions à poser, avec **Copier les questions**), **Signaux d’alerte** (par gravité, pour n’en afficher qu’un type), **Termes clés** et **Dates**.
  - Elle explique dans votre langue, quelle que soit la langue du contrat, en citant ses mots exacts.
  - Elle reconnaît les clauses écrites « Article 5 », « Artikel 5 », « Artículo 5 », « Άρθρο 5 », « § 5 » ou « 第5条 » aussi bien que les clauses numérotées. Quand le contrat était trop long pour être lu en entier, la première page de sa vue indique la part lue.
- **Créer une petite app web** : une app fonctionnelle à partir d’une description, en HTML, CSS et JavaScript simples, qui s’ouvre depuis un fichier, testée avant d’être remise.
  - L’app prépare le plan (**Me laisser vérifier le plan avant la création**), crée l’app, la teste et la corrige jusqu’à ce que les tests passent, deux fois au plus. **Pour qui**, **Aspect et ressenti** et la question sur le plan partent de votre dernière réponse.
  - Sa vue comprend **Ce qui a été créé** (comment l’ouvrir, ses fichiers, et **Le recréer avec une modification**) et **Prochaines étapes**, à cocher. Les textes de l’app sont dans votre langue.

**Les apps pour les choses du quotidien**

Elles sont plus petites et plus rapides. Elles obtiennent des données réelles auprès de services gratuits quand il y en a (Open-Meteo pour la météo, TheSportsDB, TheMealDB pour les recettes, TVmaze, CheapShark, Open Library, Wikipedia, Wikidata, OpenStreetMap), un programme calcule ce qui doit être exact, et un modèle rapide lit, choisit et le dit en mots simples. Aucune ne demande de clé.

Elles vous connaissent, et lisent et écrivent dans votre langue. Une question sur quelque chose que [À propos de vous](#what-apps-know-about-you) conserve part de cette information :

| Une question sur | Part de À propos de vous dans |
| --- | --- |
| Vos unités (**Métrique** ou **Impérial**) | **Perspectives météo**, **Meilleure période pour y aller** |
| Votre lieu de résidence | le lieu dans **Perspectives météo** et **Que faire** ; **Où vous achèterez** dans **Idées de cadeaux** |
| Votre devise | **Plan d’épargne** |
| Ce que vous mangez | **Cuisiner avec ce que vous avez**, **Plan de repas et liste de courses** |
| Les personnes à la maison | le plan de repas |
| Vos services de streaming et votre pays | **Quoi regarder** |
| Les équipes que vous suivez | **Suivi d’équipe** et **Aperçu du match** (avec plusieurs équipes, la première est recherchée, et vous pouvez en nommer une autre) |

Celles que vous n’avez pas besoin de voir se replient en une ligne sous le formulaire, avec **Modifier** ; le lieu reste dans le formulaire, rempli.

Ce pour quoi À propos de vous n’a pas de champ part de votre dernière réponse :

- jusqu’où regarder pour la météo, le temps de cuisson, les goûts et les aversions du plan de repas ;
- film ou série, la plateforme, le budget et les goûts de **Chercheur de jeux** ;
- la difficulté et le nombre de questions du quiz, la fiction ou la longueur pour **Chercheur de livres** ;
- ce que vous aimez dans **Que faire**, l’intérêt du plan d’épargne, la part d’une chronologie, et la distance autour d’un lieu.

Elles écrivent dans la langue que vous utilisez :

- le ciel en mots, les jours et les mois, les années avant notre ère ;
- l’argent : **Plan d’épargne** l’écrit comme le fait votre langue, « €20,000 » ou « 20.000 € » ;
- Wikipedia est interrogée d’abord dans votre langue, puis en anglais quand elle n’a pas de page.

**Cuisiner avec ce que vous avez** comprend une liste de frigo en grec, en japonais ou dans toute autre langue et montre ce que chaque recette utilise, dans vos propres mots.

- **Perspectives météo** : les jours à venir où que ce soit : maximales, minimales et risque de pluie sur des graphiques, les 48 prochaines heures, les meilleurs jours pour ce que vous prévoyez, quoi porter et à quoi faire attention.
  - Indiquez un lieu (une ville, ou une ville avec sa région, comme « Paris, Texas »).
  - Sa vue comprend **Prévisions** (la météo du moment, chaque jour sous forme de tuile qui ouvre ses heures, et les graphiques ; **En °F** ou **En °C**, et **Voir 14 jours à l’avance**, la relancent dans ce sens), **48 prochaines heures** et **Quoi porter** (avec **Copier les prévisions**, **Meilleurs mois pour partir**, et une carte du lieu).
- **Meilleure période pour y aller** : la météo mois par mois où que ce soit, en moyenne sur les cinq dernières années : températures, jours de pluie et heures de soleil sur des graphiques, chaque mois noté selon ce que vous voulez y faire (visite de ville, plage, randonnée, neige, fuir la chaleur).
  - Sa vue comprend **Mois par mois** (une photo du lieu en haut, les meilleurs mois, les douze mois colorés selon leur adéquation, les graphiques ; **Idéal pour** choisit un autre type de voyage), **Quand partir** (les meilleurs mois et pourquoi, les mois à éviter, des astuces) et **Les chiffres**.
- **Suivi d’équipe** : les prochains matchs de n’importe quelle équipe, ses derniers résultats et sa forme, son classement et les actualités de la semaine.
  - Sa vue comprend **L’équipe** (son écusson, sa forme en lettres colorées, le prochain match avec **Prévisualiser**), **Résultats** (buts marqués et encaissés sur un graphique), **Calendrier des matchs** (chacun avec **Aperçu**, qui lance un Aperçu du match) et **Actualités**.
- **Aperçu du match** : deux équipes avant leur rencontre : leur forme, leurs dernières confrontations, les nouvelles des équipes et ce que les experts attendent, avec les chances de chaque résultat.
  - Sa vue comprend **Aperçu** (les deux écussons, le résultat probable, les chances sous forme d’une seule barre), **Forme et réunions** (qui a gagné leurs dernières confrontations, sur un graphique) et **Actualités de l’équipe** (avec **Copier l’aperçu** et **Suivre** l’équipe).
- **Cuisiner avec ce que vous avez** : des recettes pour ce qui est dans votre frigo : ce que chacune utilise de vos provisions et ce qu’il vous faudrait, avec photos, étapes minutées et une vidéo quand il y en a une.
  - Indiquez votre régime et le temps dont vous disposez ; le sel, l’huile et les épices comptent comme disponibles sauf indication contraire (et **Pescétarien** fait partie des régimes).
  - Sa vue comprend **Recettes** (**Quelque chose de plus rapide** la relance), une page pour chaque recette (ses étapes en une seule bande de minutes, à cocher en cuisinant, ses ingrédients marqués quand vous les avez, **Copier les étapes**) et **Quoi acheter**.
- **Plan de repas et liste de courses** : des dîners pour une semaine (jusqu’à deux) choisis pour votre foyer, votre régime et vos goûts, chacun avec sa recette et sa photo, et une seule liste de courses pour tous.
  - La liste additionne les quantités et les ajuste au nombre de personnes (les recettes sont pour quatre, et la liste le dit), par rayon.
  - Ce que vous ne voulez pas (« pas de champignons ») est aussi compris dans votre langue. Un dîner qui ne convient pas au régime est remplacé par un autre parmi les choix qui convient ; seul un dîner que rien n’a pu remplacer est nommé sous la semaine.
  - Sa vue comprend **La semaine** (**Planifier une autre semaine**), une page pour chaque dîner (ses ingrédients, sa méthode et sa vidéo), **Liste de courses** (affichez un rayon, cochez au fil des achats, **Copier la liste**) et **Astuces**.
- **Idées de cadeaux** : des cadeaux bien pensés pour quelqu’un dans la limite de votre budget, objets et expériences, chacun avec la raison pour laquelle il lui convient, son prix habituel et un à acheter maintenant, avec son prix et sa boutique.
  - Sa vue comprend **Idées** (chacune avec une image de celui à acheter, par type ; **☆ Garder** ceux qui vous plaisent, **Plus comme celui-ci** la relance) et **Par prix** (les fourchettes de prix sur un graphique).
- **Quoi regarder** : des films et séries choisis selon votre humeur de ce soir, avec l’endroit où chacun est en streaming dans votre pays (vos services en premier), sa durée, sa bande-annonce et pourquoi il convient.
  - Sa vue comprend **Ce soir** (le choix pour ce soir, puis les autres ; un ▶ sur une image signale une bande-annonce), une page pour chacun (sa bande-annonce y est lue, avec **Déjà vu : choisir à nouveau**) et **Côte à côte**.
- **Chercheur de jeux** : des jeux choisis selon ce que vous aimez et l’endroit où vous jouez (Nintendo Switch 2 fait partie des choix), déjà sortis, à venir (avec la date de sortie de chacun) ou les deux, chacun avec son image et sa bande-annonce, pourquoi il convient et sa durée.
  - Pour PC, l’app affiche le meilleur prix du jour et son plus bas historique, seulement quand le titre de la boutique est bien celui du jeu (ou le même avec un mot d’édition : Deluxe, GOTY, Definitive…), jamais celui d’un autre jeu.
  - Les boutiques affichent les prix en dollars américains, qu’elle écrit « US$ ». Quand votre devise est une autre, elle ajoute ce que le prix représente dans cette devise, au taux du jour.
  - Sa vue comprend **Jeux** (un ▶ sur une image signale une bande-annonce, et un jeu pas encore sorti indique sa date), une page pour chacun (sa bande-annonce y est lue, avec son offre et **Plus comme celui-ci**), **Tarifs** (actuels et à leur plus bas, sur un graphique) et **Temps pour terminer**.
- **Quiz sur n’importe quel sujet** : un quiz à jouer sur sa page, dont les faits sont tirés de Wikipedia : choisissez une réponse et l’app montre si vous aviez raison et pourquoi, avec votre score en haut ; les réponses sont mélangées à chaque fois.
  - Sa vue comprend **Jouer au quiz** (**Recommencer**, **Un plus difficile**, **Nouvelles questions**), **Réponses** et **À propos du sujet** (avec **Copier le quiz**).
- **Chercheur de livres** : des livres que vous êtes susceptible d’aimer, à partir de ceux que vous avez aimés, chacun vérifié auprès d’Open Library pour sa couverture, son nombre de pages et sa note.
  - Sa vue comprend **Votre étagère** (une page pour chaque livre, avec **Plus comme celui-ci**) et **Liste de lecture** (**Marquer comme lu**).
- **Que faire** : des choses à faire dans une ville aux jours que vous choisissez (le prochain week-end sauf indication contraire) : concerts, marchés, expositions et sorties en famille trouvés sur le web, avec la météo de chaque jour.
  - Sa vue comprend **Par jour** (chaque événement avec l’image de sa propre page), **Carte** (chaque lieu numéroté) et **Par type** ; marquez ce à quoi vous allez (**Vous y allez ?**), ou **Copier la liste**.
- **Plan d’épargne** : comment atteindre un objectif d’épargne à une date donnée : ce qu’il faut mettre de côté chaque mois, intérêts compris, le solde qui grandit sur un graphique, et la date à laquelle vous y arriveriez en épargnant 20 % de plus ou de moins.
  - Indiquez la devise sous forme de symbole ou de code (EUR).
  - Sa vue comprend **Le plan** (**Économiser 50 de plus par mois** ou **Économiser 50 de moins**, quand vous avez indiqué un montant), **Mois par mois** (les étapes et chaque mois) et **Astuces**.
- L’app **Représenter mes données en graphiques** crée jusqu’à trois graphiques à partir d’une feuille de calcul, d’un fichier CSV ou de chiffres que vous collez. Elle explique en quelques phrases ce qu’ils montrent. Elle vous signale si l’analyse se limite aux 2 000 premières lignes ou si un graphique n’affiche que les 300 premiers points.
  - Les nombres sont lus comme leur colonne les écrit (« 12,5 », « 1.234,56 », « 1,234.56 ») et les dates dans votre langue.
  - Sa vue comprend **Graphiques**, **Ce que montrent les données** (chaque constat, à copier) et **Les données** (ses colonnes résumées, et **Poser une autre question sur ces données**).
- **Un sujet sous forme de frise chronologique** : n’importe quel sujet sous forme de frise chronologique, tirée de Wikipedia : ses moments clés avec leurs dates (jusqu’à trente **En profondeur**), ses époques et l’histoire en bref.
  - Sa vue comprend **La chronologie** (affichez un fil ; **Me faire passer un quiz dessus** lance un quiz sur le sujet) et **Sur un graphique** (les moments par année, les tournants en plus grand, et les époques).
- **Explorer un lieu** : ce qu’il y a autour de n’importe quel lieu (une ville, un quartier ou un monument), sur une carte.
  - L’app affiche d’abord les types de lieux que vous indiquez sous **Ce que vous aimez** (parcs à chiens, cafés, aires de jeux…), issus d’OpenStreetMap, puis les sites les plus connus d’après Wikipédia et Wikidata, et enfin les musées, parcs et monuments. Chaque lieu est accompagné d’une image et d’une courte description. Les arrêts que vous choisissez sont classés selon la distance à vol d’oiseau d’un arrêt au suivant. Si vous n’indiquez rien, l’app s’en tient aux sites à voir.
  - Dans **Arrêts**, les arrêts sont numérotés et reliés sur la carte. Vous pouvez cocher les lieux visités et consulter **La météo sur place**. Dans **Tout autour**, vous pouvez afficher un seul type de lieu.

**Les apps pour la recherche et le laboratoire**

Elles vous tiennent au courant de votre domaine, lisent et vérifient des articles, et s’occupent de vos expériences et de vos rapports. Plusieurs s’ouvrent sur leur propre page et peuvent se mettre à jour d’elles-mêmes, comme Explorer un lieu ; la rubrique [Recherche](/guide/researchers) explique comment elles s’articulent.

- **Radar des articles** : chaque matin, les nouveaux articles de votre domaine, classés selon vos projets, sujets et profil, chacun avec ce qu’il fait en une phrase et pourquoi il compte pour vous, rédigé dans votre langue.
  - Les articles viennent d’arXiv (dans les catégories, sur les sujets et par les personnes que vous suivez) et d’OpenAlex sur vos sujets. Ses champs et sujets partent de À propos de vous.
  - Elle s’ouvre sur sa propre page et peut se mettre à jour chaque jour.
  - Sa vue comprend **Aujourd’hui** (les articles sous le projet ou le sujet auquel chacun correspond, avec **☆ Enregistrer**, **Citer**, **PDF**, **Approfondir**, **L’essayer sur mon code** et **Pas pour moi**) et **Articles enregistrés** (avec **Tout copier en BibTeX**, **Ajouter à la liste de lecture** et **L’essayer sur mon code**).
  - Enregistrer un article et **Pas pour moi** orientent les choix des jours suivants. **L’essayer sur mon code** rédige pour un agent une demande d’essayer l’idée de l’article sur votre propre code, sur la page de démarrage, sans l’envoyer.
  - Voir [Rester au courant de votre domaine](/guide/researchers#keep-up-with-your-field).
- **Alertes de citations** : qui a cité vos articles depuis son dernier passage, avec la phrase qui vous cite (la mention de votre article en évidence) et si elle s’appuie sur votre travail, le compare, le conteste ou le mentionne.
  - Elle vous trouve grâce au nom, à l’ORCID ou à l’identifiant OpenAlex que vous gardez dans À propos de vous ; un nom que vous lui aviez donné auparavant continue de fonctionner.
  - Quand les phrases citantes ne peuvent pas être lues (Semantic Scholar limite les requêtes, même après que Hydor a réessayé), elle le dit au-dessus de la liste et les réessaie à la mise à jour suivante.
  - Elle s’ouvre sur sa propre page. Sa vue comprend **Nouveau** (les nouvelles citations par article ; affichez un type) et **Vos articles** (chacun avec ses citations et le nombre de nouvelles).
- **Veille des nouveaux modèles** : les nouveaux modèles d’un type donné sur Hugging Face (rerankers, embedders et autres), vérifiés selon vos licences, leur taille et leurs téléchargements, la fiche de chacun résumée dans votre langue.
  - Avec votre commande d’évaluation, chaque modèle est exécuté dans Expériences, qui ne vous prévient que lorsqu’un modèle bat votre meilleur.
  - Elle s’ouvre sur sa propre page. Sa vue comprend **Modèles** (où en est chacun, ce que dit sa fiche, son score) et **Votre évaluation**.
- **Radar des échéances** : les échéances de vos conférences issues des listes ouvertes ccfddl et ai-deadlines, converties de l’AoE (ou du fuseau que donne leur appel) vers le vôtre.
  - Elle envoie des rappels aux jours que vous indiquez (14, 3 et 1) dans une seule notification, et fournit les liens vers la limite de pages et le modèle de chaque appel.
  - Vos conférences partent de À propos de vous, et ses notes sur chaque appel sont dans votre langue. Une conférence qu’aucune des deux listes ne contient est recherchée sur son propre site web, et son échéance est marquée comme provenant de là.
  - Elle s’ouvre sur sa propre page. Sa vue comprend **Chronologie** (chaque échéance avec le temps restant, **Copier les échéances**, **Afficher les échéances passées**) et **Conférences**.
- **Travaux connexes vivants** : une page par sujet qui grandit à mesure que des articles paraissent (ceux d’arXiv et d’OpenAlex, et les articles qui citent vos articles de départ), chaque article résumé avec sa relation au sujet, regroupés par thèmes, les nouveaux étant marqués.
  - Elle s’ouvre sur sa propre page. Sa vue comprend **Travaux connexes** et **Nouveau cette fois**.
  - **Travaux connexes** affiche chaque sujet thème par thème. Elle propose **Rédiger les travaux connexes** (une section LaTeX avec des clés `\cite` écrites par le modèle d’appoint, toute clé qui ne correspond à aucun article du sujet étant retirée), **Exporter le BibTeX**, et sur un article **L’essayer sur mon code** et **Sans rapport**.
- **Détecteur de lacunes** : des idées de projets issues de vos articles croisés avec ceux de ce mois dans un domaine, chacune vérifiée par rapport aux travaux antérieurs et dimensionnée selon la puissance de calcul dont vous disposez, avec sa première expérience, trois idées vérifiées à la fois.
  - Chaque idée est marquée **nouveau**, **en partie fait**, **déjà fait** ou **non vérifié**, avec l’article le plus proche.
  - Vos articles (par votre nom, ou exactement par l’ORCID ou l’identifiant OpenAlex que À propos de vous conserve avec), le domaine (vos champs ; plusieurs, séparés par des virgules, sont recherchés ensemble) et la puissance de calcul partent de À propos de vous, et les idées sont rédigées dans votre langue.
  - Sa vue comprend **Idées de recherche** (chacune avec **Le planifier**, qui ouvre l’app Sprint de recherche avec elle, et **Approfondir**) et **Ce qu’il a croisé**.
- **Liste de lecture** : vos articles par projet, chacun avec son PDF, son BibTeX, ses étiquettes, son statut et ses notes, synchronisés avec Zotero.
  - Elle s’ouvre sur vos articles : **+ Ajouter** en recherche un par son DOI, son identifiant arXiv, son lien ou son titre et le remplit (un article que vous avez déjà est complété, pas ajouté une seconde fois). Recherchez-les, affichez un statut, une étiquette ou un projet, et marquez chacun **À lire**, **Lecture en cours** ou **Lecture terminée**.
  - La page propre d’un article contient ses liens, ses notes et son BibTeX, et **Le reproduire** ; **Par projet** compte les articles de chaque projet.
  - **Plus** propose **Importer un .bib**, **Exporter un .bib** et **Synchroniser avec Zotero** (sa clé est demandée la première fois), et les articles cochés forment une **Matrice de littérature**.
  - Voir [Lire et organiser des articles](/guide/researchers#read-and-organise-papers).
- **Matrice de littérature** : des articles lus côte à côte dans une feuille de calcul : une ligne pour chacun, une colonne pour chaque élément comparé, chaque cellule avec la page d’où elle vient.
  - Les colonnes sont tâche, données, méthode, métriques, résultats et limites jusqu’à ce que vous les changiez, puis celles que vous avez utilisées en dernier.
  - Donnez les articles un par ligne, ou « ma liste de lecture » avec une étiquette, un projet ou un statut. Elle en lit trois à la fois et conserve la matrice sous forme de feuille de calcul dans les fichiers du projet que vous nommez.
  - Sa vue comprend **La matrice** (**Ouvrir la feuille de calcul**, **Copier sous forme de tableau**, les articles qu’elle n’a pas pu lire et pourquoi, et **Une autre colonne**), **Articles** et **Entre les articles**.
- **Reproduire un article** : le code d’un article exécuté pour vérifier ses chiffres.
  - L’app trouve le code (dans l’article, ou sur GitHub et le web), construit un environnement propre, récupère les données et les checkpoints, exécute d’abord une petite tranche puis l’exécution complète (une exécution longue dans [Expériences](/guide/experiments), attendue).
  - Elle reste dans les limites que vous donnez (les dernières jusqu’à ce que vous les changiez) et dans ce que À propos de vous dit que vous pouvez exécuter, et compare chaque nombre à celui de l’article.
  - Sa vue comprend **Est-ce reproductible ?** (les chiffres de l’article à côté des nôtres, **Ouvrir le dossier**, **Réessayer**), **Ce qu’il a fallu** et **Rapport**.
- **Simulateur de relecteurs** : votre brouillon relu sur le formulaire et les notes propres à la conférence (ACL Rolling Review, SIGIR, NeurIPS, ICLR, ICML, KDD, CIKM, WSDM, TheWebConf ou une revue), par cinq relecteurs au plus, chacun selon un angle qui lui est propre, avec une méta-relecture d’un area chair.
  - La conférence est celle que vous avez choisie en dernier. Un article qui ne peut pas être lu (pas de copie ouverte, un PDF sans texte) arrête l’exécution tout de suite, en indiquant comment le fournir autrement.
  - Sa vue comprend **Les relectures**, **Méta-relecture** (avec ce qui pourrait le couler, le plus dangereux en premier), **Références et ablations** que les relecteurs demanderont, et **Avant de soumettre** (une liste à cocher, et **Répondre à ces avis**, qui lance l’Atelier de réponse aux relecteurs).
  - Voir [Relire, répondre et présenter votre article](/guide/researchers#review-answer-and-present-your-paper).
- **Atelier de réponse aux relecteurs** : les points des relectures regroupés entre relecteurs et classés (mal compris, demande une expérience, demande des mots, mineur), une réponse rédigée pour chacun dans la limite de la conférence, sur le ton que vous choisissez (les deux tels que vous les avez donnés en dernier), avec des espaces réservés là où un nouveau résultat est nécessaire.
  - Sa vue comprend **Points soulevés** (chacun avec son brouillon, sa longueur par rapport à sa part, et **Copier**), **À faire** (les expériences et modifications à cocher) et **Réponse entière** (avec **Copier toute la réfutation**).
- **De l’article à l’exposé, au poster et au fil** : à partir de votre article, ce que vous choisissez parmi : des diapositives minutées avec ses vraies figures et équations et ce qu’il faut dire, un poster A0 (un document LaTeX), un fil pour X et Bluesky et un post pour LinkedIn, et une page de projet, conservés dans les fichiers du projet que vous nommez.
  - Un article qui ne peut pas être lu arrête l’exécution tout de suite, en indiquant comment le fournir autrement.
  - Sa vue comprend **Ce qui a été fait** (chacun avec **L’ouvrir**), **La présentation orale** (ses diapositives en une seule bande de minutes) et **Fil de discussion** (les posts de chaque plateforme à copier).
- **Docteur des figures** : vos scripts de tracé rendus aptes à l’article : la largeur de colonne du modèle de la conférence, la police de l’article, des couleurs que les lecteurs daltoniens distinguent, des PDF vectoriels avec leurs polices intégrées (aucune de type 3), et un fichier de style pour tous, les originaux étant conservés à côté.
  - Le modèle, la largeur en pouces et la police partent de vos dernières réponses.
  - Sa vue comprend **Avant et après**, **Fichier de style** (avec **Le copier**) et **Ce qui a changé**.
- **Atelier d’annotation** : vous et un modèle étiquetez le même échantillon de textes.
  - Donnez-lui les étiquettes (neuf au plus), vos consignes, et les textes : un fichier CSV ou JSON lines, un jeu de données Hugging Face par son nom, ou des textes collés. Elle prend un échantillon au hasard et fait étiqueter celui-ci par le modèle d’appoint selon vos consignes.
  - Son exécution est l’endroit où vous étiquetez : **Étiquetage** (un texte à la fois, un gros bouton et une touche de 1 à 9 pour chaque étiquette, l’étiquette du modèle n’étant montrée qu’une fois la vôtre donnée), **Désaccords** côte à côte, **Accord** (à quelle fréquence vous êtes d’accord, le κ de Cohen et la matrice de confusion) et **Exporter**.
  - **Exporter** est un téléchargement en CSV ou JSON lines, ou **Publier sur Hugging Face** avec la fiche du jeu de données.
  - Voir [Mener le travail de votre laboratoire](/guide/researchers#run-your-labs-work).
- **Sprint de recherche** : une question de recherche menée en sprint sur votre propre code, qui attend que vous gardiez les hypothèses et que vous lanciez les exécutions.
  - Elle produit des hypothèses (chacune vérifiée par rapport aux travaux antérieurs, avec l’article le plus proche), un plan et du code sur une branche à part (dans un worktree qu’elle crée), des exécutions dans [Expériences](/guide/experiments) dans la limite de vos heures de GPU, un notebook d’analyse et un court rapport.
  - Le dépôt part du dernier que vous avez donné, et ce que À propos de vous dit que vous pouvez exécuter est transmis à sa planification.
  - Sa vue comprend **Le sprint** (chaque hypothèse avec son verdict et ses preuves), **Exécutions** (avec un tableau de résultats face à la référence) et **Rapport**.
- **Planificateur de balayage** : un balayage d’hyperparamètres d’un script d’entraînement dans la limite d’un budget d’exécutions ou d’heures de GPU.
  - Un agent lit les arguments du script et propose les paramètres et les valeurs uniquement quand vous laissez les paramètres vides ou donnez le budget en heures de GPU (sinon un programme construit le plan à partir de ce que vous avez écrit). Expériences les exécute et arrête tôt les essais mauvais, et un programme calcule l’importance de chaque paramètre.
  - Son dossier part du dernier que vous avez donné, et ce que À propos de vous dit que vous pouvez exécuter est transmis à l’agent qui le planifie.
  - Sa vue comprend **Résultats** (la meilleure exécution, ce qu’elle a trouvé, ce qu’il faut essayer ensuite), **Par paramètre** (un graphique pour chacun) et **Toutes les exécutions**.
- **Rapport d’avancement hebdomadaire** : votre semaine sous forme de point pour votre directeur de recherche, votre équipe ou un responsable (ce qui a été fait, résultats avec leurs chiffres, problèmes et blocages, plan de la semaine suivante, questions à poser).
  - Il est établi à partir de vos sessions (y compris celles de VS Code et du terminal), commits, exécutions et lectures, dans la langue de votre travail, puisqu’il part à d’autres personnes.
  - Il s’ouvre sur sa propre page avec celui de cette semaine, avec **Copier en Markdown**, **Copier sous forme d’e-mail** et **Enregistrer comme document**, et les semaines précédentes en dessous. Avec **Mettre à jour automatiquement** activé, un nouveau arrive chaque vendredi à 16 h 00.
  - Voir [Rapports : votre semaine et votre cahier de laboratoire](/guide/researchers#reports-your-week-and-your-lab-notebook).
- **Cahier de laboratoire** : une entrée datée pour chaque jour travaillé : ce qui a été essayé, trouvé et décidé, et ce qui reste ouvert, avec des liens vers les sessions, commits, exécutions et fichiers du jour, rédigée dans votre langue.
  - Il s’ouvre sur sa propre page avec les entrées, les plus récentes d’abord, une recherche par mots et par le sens, et le lien de chaque entrée à citer. Avec **Mettre à jour automatiquement** activé, il rédige l’entrée du jour chaque soir à 21 h 00.

Vous ne pouvez pas modifier une app prête à l’emploi elle-même. Pour en ajuster une, ouvrez-la et appuyez sur **La faire mienne** (sur un téléphone, **Modifier**) : le créateur s’ouvre avec une copie qui devient votre propre app quand vous la créez.

### Explorer

**Explorer** est un magazine fait pour vous : des articles et l’actualité récente sur ce sur quoi vous travaillez et ce qui vous intéresse. Ouvrez-le depuis **Explorer**, en haut à droite de la page d’accueil, ou depuis la page Apps. Il n’y a aucun formulaire à remplir à chaque fois : il s’ouvre sur sa propre page, sur sa dernière édition, et les agents ne l’exécutent pas dans vos sessions.

- **Comment il choisit** : il lit votre profil, les notes que la Mémoire garde sur vous et les titres de vos dernières sessions, puis demande au modèle d’appoint de choisir environ six sujets qui devraient vous plaire en ce moment.
  - Il exclut les sessions dont la mémoire est désactivée, les sessions que les agents lancent pour une partie de leur travail et les exécutions d’apps que personne n’a suivies.
  - Environ la moitié des sujets vient de votre travail et l’autre moitié du reste de votre vie, jamais rien de privé.
  - Pour chaque sujet, il cherche sur des sites d’actualités des articles des deux dernières semaines et des lectures de fond (explications, analyses, essais), lit les meilleures pages en parallèle, résume chacune d’elles et trouve son image. Un site qui refuse les programmes est résumé d’après ce que la recherche en a montré.
  - Un article déjà présenté dans une édition est exclu des suivantes pendant trois semaines, pour que les éditions quotidiennes ne se répètent pas.
  - Le magazine est rédigé dans votre langue (les articles gardent la leur). Une édition prend une minute ou deux.
- **Une édition** : sa date et sa phrase de couverture, un mot de la rédaction, les sujets (cliquez sur l’un d’eux pour n’afficher que ses articles, sur **Tout** pour tous les voir), l’article de une, puis une section par sujet.
  - Chaque article a son image, la mention **Actualités** ou **Lecture de fond**, sa source et sa date, ce qu’il dit et pourquoi il figure dans votre édition.
  - Cliquez sur son image ou son titre pour le lire sur son site : il est alors marqué **✓ Lu**, y compris dans les éditions suivantes. **Approfondir** lance un rapport de recherche approfondie à son sujet.
  - Sous l’édition, **Plus tôt** liste les précédentes, chacune s’ouvrant telle qu’elle était.
- **Mettre à jour**, en haut, crée une nouvelle édition tout de suite. Pendant le travail, une ligne indique ce qu’il fait, avec **La suivre**, et l’édition actuelle reste en place jusqu’à ce que la nouvelle soit prête. Avant la première, **Créer la première** fait la même chose.
- **Paramètres**, les curseurs à côté de **Mettre à jour** :
  - **Mettre à jour automatiquement** (désactivé tant que vous ne l’activez pas) prépare une nouvelle édition chaque matin. En dessous, choisissez les jours (**Tous les jours**, **En semaine**, ou **Une fois par semaine le** jour de votre choix) et l’heure (07:00 par défaut).
  - C’est une [tâche planifiée](/guide/tasks) : Paramètres → Tâches planifiées la liste donc aussi ; la désactiver la supprime.
  - Plus bas, **Sessions récentes à lire** (le nombre de titres de vos dernières sessions qu’il lit : 1 000 par défaut, 1 000 au maximum), **Couvrir aussi** (les sujets toujours présents, un par ligne) et **Exclure** (sujets ou sites à ignorer, séparés par des virgules). **Enregistrer** les conserve pour toutes les mises à jour, y compris les quotidiennes.
- **La faire mienne** et **Désinstaller** se trouvent dans son menu **Plus** (⋯).

Chaque édition pose environ vingt questions rapides au modèle d’appoint et effectue une douzaine de recherches sur le web ; avec Claude Code connecté, les questions sont prises sur votre forfait.

### Installer ou désinstaller une app prête à installer

Une app prête à installer que vous n’utilisez pas peut être retirée : ouvrez-la, puis **Plus** (⋯) → **Désinstaller**, et confirmez.

- Elle quitte **Vos apps**, les agents ne l’exécutent plus dans vos sessions, et elle attend sous **Apps prêtes à installer** sur la page Apps.
- Ses exécutions restent, tout comme ce qu’elle a conservé (par exemple les articles de la Liste de lecture) : sa page affiche **Still kept** avec le nombre d’enregistrements, leur liste et **Télécharger le CSV**.

Pour la retrouver, cliquez sur sa carte à cet endroit. Une carte montre ce qu’est l’app avant tout changement :

- ce qu’elle fait, **Ce qu’elle vous demande** (les questions facultatives sont signalées), **Ce que vous obtenez**, **Comment ça marche** en termes simples, et **Les agents peuvent l’utiliser**, avec un interrupteur ;
- **Installer**, qui la remet parmi vos apps et l’ouvre.

Sa page indique « Vous l’avez désinstallée », avec aussi **Installer**.

## Exécuter une app

1. Ouvrez une app. Commencez par les questions principales. **Plus d’options** affiche les autres réglages et résume vos choix.
2. Répondez aux questions marquées d’un **\*** rouge. Si des exemples sont proposés, choisissez-en un pour remplir les champs vides, puis modifiez les réponses. Le formulaire signale les sources manquantes, les dates inversées et les nombres hors des limites autorisées.
3. Vérifiez la ligne sous le formulaire : elle indique qui l’exécute, par exemple « Claude Code · Sonnet · effort élevé · Automatique ». Sur une app prête à l’emploi, **Modifier** affiche les sélecteurs (voir plus bas) ; sur la vôtre, modifiez-la avec **Modifier**.
4. Appuyez sur **Exécuter**. La page de l’exécution s’ouvre et suit le travail en direct.

![Une app prête à l’emploi avec un aperçu des pages du résultat, les questions principales et Plus d’options](images/apps-form.webp)

La page de l’app affiche aussi les informations suivantes au-dessus ou en dessous du formulaire.

- **Ce que vous obtenez** : les pages dans lesquelles sa réponse s’ouvre, ou ses champs de réponse.
- **Dans vos sessions** : si les agents peuvent l’exécuter pour vous (voir [Demander à un agent d’exécuter une app pour vous](#have-an-agent-run-an-app-for-you)).
- **Dernières exécutions** : chacune ouvre son exécution.
- **Comment ça marche**, pour une app à étapes : ses étapes dans l’ordre, chacune avec sa manière de s’exécuter (**pour chaque** élément, plusieurs **en même temps**, **côte à côte**), et **En graphe**, qui les ouvre dans le créateur.

Les questions vous concernant (vos unités, votre devise, votre lieu de vie) sont préremplies à partir de [À propos de vous](#what-apps-know-about-you). Celles qui ne sont pas obligatoires sont regroupées sur une ligne sous le formulaire, par exemple « Pour Thessalonique · métrique · EUR ». Un texte libre s’affiche avec sa question et son début (« La puissance de calcul dont vous disposez : Un portable et un 24 Go… » ; deux lignes au plus). **Modifier** les affiche, remplies, pour les modifier pour cette exécution.

S’il manque quelque chose, la page indique « Remplissez d’abord les questions marquées » et nomme le problème sous chaque question (« Obligatoire », « Un nombre, s’il vous plaît », « **Choisir un fichier** »).

Une app peut avoir besoin d’un [plugin](/guide/plugins). Lorsqu’un plugin requis n’est pas ajouté ou pas activé, sa page affiche **Nécessite le plugin …** au-dessus du formulaire, et sa carte sur la page Apps l’indique aussi.

- La page propose un bouton qui l’ajoute, l’active ou le configure (**Ajouter le plugin**, **Activer le plugin**, **Configurer le plugin**) et **Ouvrir Plugins**.
- Tant que ce n’est pas fait, aucune exécution ne démarre : depuis le formulaire, l’API, une planification ou un agent, elle est refusée avec le nom du plugin et la marche à suivre.

Une question vous concernant pour laquelle À propos de vous n’a encore rien affiche **Retenir pour toutes les apps** sous elle, cochée, dès que vous y répondez. Au démarrage de l’exécution, votre réponse est enregistrée dans À propos de vous, et chaque app qui pose cette question part de cette réponse. Décochez pour garder la réponse pour cette seule exécution. Certaines questions partent plutôt de votre dernière réponse dans cette app (c’est le créateur de l’app qui choisit lesquelles), sur tous vos appareils.

L’exécution écrit dans la langue de la page : une app conçue pour répondre dans votre langue le fait (voir [Ce que les apps savent de vous](#what-apps-know-about-you)).

Un lien peut remplir le formulaire à votre place : l’adresse d’une app suivie de `?in.`, du nom d’une question, de `=` et de la réponse ouvre sa page avec cette réponse dans le formulaire, prête à être modifiée. Rien ne s’exécute tant que vous n’appuyez pas sur **Exécuter**.

- [Celui-ci](/apps/t/reproduce-paper?in.paper=2104.08663) ouvre Reproduire un article avec un article déjà renseigné ; d’autres réponses suivent avec `&in.` (jamais pour les fichiers).
- Les agents vous donnent de tels liens, et les boutons des vues aussi (**Le reproduire** sur un article de la Liste de lecture).
- Une app qui s’ouvre sur une page qui lui est propre s’ouvre alors sur son formulaire.

### Les types de questions

- **Texte court** et **Texte long** : une ligne, ou une zone qui s’agrandit à mesure que vous écrivez.
- **Nombre** : des nombres simples ; « 1 250,50 $ » est lu comme 1250.5.
- **Date** : un sélecteur de date.
- **Choix** : quelques choix courts s’affichent sous forme de pastilles ; au-delà, sous forme de liste.
  - Cliquez de nouveau sur une pastille choisie pour effacer un choix facultatif.
  - Un choix qui en autorise plusieurs affiche des pastilles à cocher, chacune cochée avec une coche ; ce que vous cochez est conservé à raison d’un choix par ligne.
- **Oui / non** : un interrupteur.
- **Fichier** : un fichier à joindre.
- **Projet** : l’un de vos [projets](/guide/projects), choisi par son nom. L’exécution travaille dans ce projet : dans son dossier, avec les sessions de ses agents dans le projet, et ses recherches dans vos documents couvrent aussi les connaissances du projet.
  - Vous seul le choisissez : sur les pages de l’app, dans vos sessions, dans vos planifications et avec vos propres jetons.
  - Une exécution lancée par quelqu’un d’autre (avec la clé d’une app, donc aussi une app web et ses utilisateurs, ou par un webhook ou une surveillance qui l’omet ou le renseigne) utilise le projet que l’app définit sous **Rempli au départ**, ou aucun. En nommer un autre est refusé.
  - Une page publique ne le demande pas, et ses exécutions ne travaillent dans aucun projet.

Une question peut avoir une ligne d’aide en dessous, un exemple de réponse dans la zone de saisie et une valeur renseignée au départ.

### Choisir l’agent, le modèle, l’effort et le mode

Sur une app prête à l’emploi, **Modifier** à côté de la ligne sous le formulaire affiche les sélecteurs (et **Terminé** les replie) :

![Les sélecteurs sous le formulaire : le programme, le modèle, l’effort et le mode](images/apps-pickers.webp)

- Le programme : Claude Code, Codex, Custom (l’agent propre à Hydor, pour n’importe quel modèle) ou un autre agent que vous avez ajouté.
- **Modèle** : **Rapide**, **Standard**, **Meilleur** et **Max** viennent en premier, chacun avec le modèle qu’il désigne actuellement pour ce programme (voir [Niveaux : un modèle pour chaque type de tâche](/guide/agents-models#tiers-a-model-for-each-kind-of-job)) ; puis les modèles de l’agent par leur nom.
  - Un niveau suit [Paramètres → Modèles → Niveaux](/settings?s=models&find=Tiers) à mesure que les modèles changent.
  - Un modèle choisi par son nom l’emporte sur un niveau. Changer de programme conserve un niveau, mais pas un modèle choisi par son nom.
- **Effort** : l’intensité de réflexion du modèle, pour les modèles qui proposent des niveaux (pour Custom, uniquement un modèle de point d’accès qui raisonne ; pas pour les autres agents ajoutés).
- **Mode** : ce que l’agent peut faire sans vous demander. Il démarre sur **Automatique**, car personne ne surveille une exécution. Un mode qui demande avant chaque étape laisse l’exécution en attente de votre réponse.

Ce que vous choisissez ne vaut que pour cette exécution, comme l’indique la ligne sous les sélecteurs (**Pour cette exécution uniquement**, avec **Annuler**), jusqu’à ce que vous appuyiez sur **Conserver pour cette app**.

- Le programme, le modèle, l’effort et le mode appartiennent alors à cette app prête à l’emploi, sur tous vos appareils et pour chacune de ses exécutions : depuis sa page, une [tâche planifiée](#run-an-app-by-itself), un agent dans une session ou l’API.
- Ils s’affichent sous la forme **Conservé pour cette app**, et **Revenir au choix par défaut** les oublie.

Une app sans choix conservé s’exécute avec [Paramètres → Apps → Les apps prêtes à l’emploi s’exécutent avec](/settings?s=apps&find=Ready-made%20apps%20run%20with) : **Automatique** (le premier de Claude Code, Codex et Custom connecté ici), **Claude Code**, **Codex** ou **Custom** ; un programme non connecté ne peut pas y être choisi.

```mermaid
flowchart TD
  A[Une exécution démarre] --> B{Avez-vous choisi un programme ou un modèle pour cette exécution ?}
  B -- Oui --> C[Elle s’exécute avec votre choix]
  B -- Non --> D{Avez-vous conservé un choix pour cette app ?}
  D -- Oui --> E[Elle s’exécute avec le choix conservé]
  D -- Non --> F[Elle s’exécute avec Paramètres - Les apps prêtes à l’emploi s’exécutent avec]
  C & E & F --> G[Elle réfléchit avec le niveau propre à l’app]
```

Le niveau propre à l’app est celui que [Paramètres → Modèles → Niveaux](/settings?s=models&find=Tiers) désigne pour ce programme.

- Une exécution qui nécessite un Claude Code ou un Codex non connecté ici ne démarre pas : elle nomme le programme et indique où se connecter ou comment le changer, et aucun autre ne prend sa place.
- Les apps prêtes à l’emploi dont les étapes font appel à un agent ont leur propre niveau, affiché ici tant que vous n’en choisissez pas un autre :
  - **Meilleur** pour Rapport de recherche approfondie, Reproduire un article et Sprint de recherche ;
  - **Standard** pour le Planificateur de voyage, Expliquer un contrat, Petite app web, De l’article à la présentation, l’affiche et le fil, Docteur des figures et Planificateur de balayage ;
  - **Rapide** pour la lecture de tout le document dans Questions-réponses sur un document.
- Aucune étape ne définit son propre niveau : ce que vous choisissez ici est donc ce avec quoi tous les agents d’une app réfléchissent.

### Joindre des fichiers

Une question de type fichier affiche **Choisir un fichier**, ou vous pouvez y déposer un fichier (sur ordinateur). Chaque fichier peut peser jusqu’à 25 Mo. Le fichier est enregistré dans le dossier de l’exécution et l’agent en reçoit le chemin ; il peut donc lire des PDF, des documents Word, des feuilles de calcul et d’autres fichiers comme il lit n’importe quel fichier. Le **×** à côté d’un fichier choisi le retire.

### Lui donner les clés dont elle a besoin

Certaines apps fonctionnent avec un service qui demande une clé : une clé d’API ou un jeton (un service météo, un fournisseur de cartes, un compte à vous quelque part). Une app nomme les clés dont elle a besoin, jamais leurs valeurs : vous donnez chacune une seule fois, et elle est conservée dans votre coffre ([Garder les clés dans le coffre](/guide/connections#keep-keys-in-the-vault)), où les agents l’utilisent par son nom sans la voir.

- Sur la page de l’app, **Une clé dont elle a besoin** (ou **Clés dont elle a besoin**) sous le formulaire liste chacune d’elles : ce qu’elle est, son nom dans le coffre, une ligne expliquant comment l’obtenir, une zone où la coller, et **En obtenir une**, qui ouvre la page où l’obtenir.
  - Appuyez sur **Exécuter** : la clé va d’abord dans le coffre, puis l’exécution démarre.
  - Une clé que le coffre a déjà s’affiche comme **Enregistré**, avec ses derniers caractères et **Modifier** ; une clé dont l’app peut se passer est marquée **facultatif**.
- Lorsque vous installez une app à partir d’un fichier, sa carte demande aussi ses clés : donnez-les alors, ou à sa première exécution.
- Lorsqu’un agent l’exécute pour vous dans une session, sa carte demande là une clé manquante ; la clé va directement dans le coffre, jamais dans la conversation.
- Une clé dont une seule partie d’une app a besoin (la clé Zotero de la Liste de lecture, pour **Synchroniser avec Zotero**) n’est pas demandée dans son formulaire : sa page la demande la première fois que vous utilisez cette partie.

Une exécution sans une clé dont elle a besoin ne démarre pas. Dans son formulaire, on vous la demande (« Nécessaire pour l’exécuter »). Depuis l’API, une planification ou les lignes d’un CSV, l’exécution est refusée et indique quelle clé ajouter (sur sa page, ou dans **Apps → Apps connectées → Clés** sous ce nom). Lorsqu’une clé que vous avez enregistrée n’a pas encore l’autorisation d’aller vers un site auquel l’app l’envoie, sa ligne l’indique, avec **L’autoriser**.

Certaines apps utilisent un modèle via OpenRouter (un qui dessine des images, par exemple). Elles demandent votre **Clé d’API OpenRouter** de la même manière, avec **En obtenir une**.

- Elle est conservée dans [Paramètres → Modèles](/settings?s=models) plutôt que dans le coffre, pour vos autres apps et pour Custom aussi, et le modèle est ajouté de lui-même à vos modèles à la première exécution de l’app.
- Un modèle qui tourne sur Ollama, vLLM ou un point d’accès se configure à la main dans Paramètres → Modèles : tant que ce n’est pas fait, une exécution est refusée et indique quel modèle et comment.

### Où une exécution travaille

Chaque exécution reçoit un nouveau dossier à elle, dans un dossier `hydor-apps` de votre dossier personnel, nommé d’après l’app et l’heure.

- Une app peut nommer un dossier à la place (voir [Qui l’exécute](#who-does-it)) ; chaque exécution y travaille alors.
- Lorsque le formulaire demande un **Projet** et que vous en choisissez un, l’exécution travaille dans le dossier du projet ; les fichiers que vous joignez sont conservés à part, sans être mélangés à lui.

La session d’une exécution que vous lancez depuis le formulaire apparaît dans la liste des sessions de la barre latérale comme n’importe quelle autre, intitulée du nom de l’app et de vos premières réponses. Les exécutions lancées depuis l’API, par d’autres agents, depuis une page publique ou à partir des lignes d’un CSV sont archivées : elles restent donc hors de la liste et apparaissent sous leur app.

## Demander à un agent d’exécuter une app pour vous

Vous n’avez pas besoin d’ouvrir une app pour l’utiliser : demandez dans n’importe quelle session ce qu’elle fait (« Prépare un voyage de 4 jours à Lisbonne en mai pour nous deux »), et l’agent l’exécute à cet endroit.

![Une session où l’agent a exécuté le Planificateur de voyage : sa carte sous la réponse, avec l’état de l’exécution et sa vue](images/apps-agent-card.webp)

```mermaid
flowchart TD
  A[Vous demandez ce que fait une app] --> B[L’agent trouve l’app et y saisit ce que vous avez dit]
  B --> C{L’app figure-t-elle dans votre liste d’apps exécutées sans demander ?}
  C -- Oui --> E[L’app s’exécute]
  C -- Non --> D[Sa carte demande d’abord : L’exécuter, Toujours l’exécuter ou Ne pas exécuter]
  D -- L’exécuter ou Toujours l’exécuter --> E
  D -- Ne pas exécuter --> G[L’agent fait le travail autrement, ou vous interroge]
  E --> F[La carte suit l’exécution et affiche sa réponse]
  F --> H[L’agent indique en une ligne ce qui en est ressorti]
  H --> I[Vous demandez une modification et l’exécution de l’app met à jour sa carte]
```

1. **L’agent trouve l’app.** Il choisit l’app qui fait ce que vous avez demandé, et y saisit ce que vous avez dit : le lieu, les jours, qui part.
   - Quand votre message demande clairement ce que fait l’une de vos apps, l’agent reçoit avec votre message le nom de l’app à utiliser : il l’exécute au lieu de faire le travail lui-même.
   - Avec de nombreuses apps, il les recherche d’après ce qu’elles font (par les mots, et par le sens quand la recherche par le sens est activée) et choisit parmi les vingt qui correspondent le mieux.
2. **Sa carte demande d’abord**, sauf si l’app figure dans votre liste d’apps exécutées sans demander (voir plus bas). La carte indique « An agent wants to run this app for you. » et affiche :
   - l’icône et le nom de l’app, ce qu’elle fait, et **Ce qu’elle fait** (ses étapes dans l’ordre, six au maximum, puis « et 3 autres ») ;
   - **De votre message :** et ce que l’app en a retenu ;
   - **Dernière exécution:** (la durée de sa dernière exécution et son coût), et **À propos de cette app**, qui ouvre la page de l’app.
3. **Renseignez ce qui manque.** Quand l’app a besoin d’une information que vous n’avez pas donnée, les questions restantes figurent aussi sur la carte.
   - Une clé nécessaire que vous n’avez pas encore fournie y est demandée, et elle va dans votre coffre, pas dans la conversation.
   - Remplissez celles marquées d’un **\*** rouge, et laissez vides les questions facultatives si cela vous convient.
   - Les questions sur vous que votre message n’a pas abordées apparaissent déjà remplies à partir de **À propos de vous** (ou de votre dernière réponse) ; une app de votre liste les prend telles quelles.
   - Une question que l’app n’a pas pu prendre telle que vous l’avez dite (« en mai » pour une date) affiche vos mots en dessous.
4. **Appuyez sur un bouton.** **L’exécuter** exécute l’app une fois ; **Toujours l’exécuter** ajoute l’app à votre liste et l’exécute, si bien que sa carte ne demande plus rien ; **Ne pas exécuter** ferme la carte et n’exécute rien : l’agent fait le travail autrement, ou vous interroge.
   - Tant que la carte attend, la session affiche **Votre intervention est requise**, et la boîte de réception la signale.
   - Une app de votre liste affiche tout de même sa carte quand il lui faut des précisions que votre message n’a pas données ; les boutons sont alors **L’exécuter** et **Pas maintenant**.
   - La session propre à une tâche planifiée exécute les apps sans demander : vous avez configuré la tâche, et personne n’est là pour répondre.
5. **La carte suit l’exécution.** Elle reste dans la conversation, sous la réponse de l’agent : où en est l’exécution et les étapes qui défilent, puis sa réponse telle que l’app la présente (sa vue, avec ses pages et ses boutons ; **Réponse simple** affiche la carte et les tableaux).
   - Une question posée par l’une de ses étapes (une question du type « Let me… ») attend là aussi.
   - **Ouvrir** mène à la page de l’exécution, et le nom de l’app mène à l’app.
6. **L’agent vous dit ce qui en est ressorti**, en une ou deux lignes ; la réponse propre à l’exécution reste sur la page de l’exécution.
   - Quand la réponse de l’app s’avère ne pas correspondre à votre demande et que l’agent répond lui-même à la place, il retire la carte de l’app de la conversation : vous obtenez une seule réponse, pas deux ; l’exécution reste dans les exécutions de l’app.
   - Une longue exécution se poursuit après que l’agent a cessé d’attendre : sa carte continue de la suivre, et quand elle se termine, l’agent reçoit sa réponse (aucun message de votre part n’apparaît pour cela) et répond, la carte se déplaçant sous cette réponse.
   - Une réponse plus haute que l’écran s’affiche depuis son début, avec les mots de l’agent à son sujet au-dessus ; le reste est à faire défiler, et **Dernier** mène à la fin.
7. **Demandez une modification** de ce que l’app a produit (« Échange les jours 2 et 3 », « Plus court, et plus chaleureux », « Ajoute une colonne pour le prix »), et l’agent la demande à l’app au lieu de répondre à côté de la carte.
   - L’agent propre à l’exécution fait la modification (voir [Demander des modifications du résultat](#ask-for-changes-to-the-result)), la carte se déplace sous la réponse de l’agent avec la nouvelle réponse, et l’agent indique en une ligne ce qui a changé.
   - Une nouvelle question (une autre ville, d’autres dates) est une nouvelle exécution de l’app.

Ses exécutions apparaissent avec **D’une session** dans les exécutions de l’app.

La page de chaque app propose **Dans vos sessions** à côté de son formulaire, avec l’interrupteur **Les agents peuvent l’utiliser** (vos propres apps l’ont aussi sous **API et partage**).

- Désactivez-le, et les agents n’exécutent plus cette app ; réactivez-le quand vous voulez. Chaque app démarre avec l’interrupteur activé.
- Les briques de base, et les apps conçues pour être utilisées sur leur propre page (avec un écran, ou une vue de ce qu’elles conservent), l’indiquent à cet endroit, et les agents ne les exécutent pas.
- Quand une de vos apps fait la même chose qu’une app prête à l’emploi, les agents préfèrent la vôtre.

**Exécuter sans demander** dans [Paramètres → Apps](/settings?s=apps&find=Run%20without%20asking) liste les apps que les agents exécutent sans demander d’abord : le **×** à côté de l’une d’elles fait que les agents redemandent, et **Ajouter une app** en ajoute une avant même qu’on vous ait posé la question.

Chaque session est informée de vos apps : les quelques-unes que vous exécutez le plus, avec ce qu’elles font, et les autres par leur nom, dans la limite de 40 au total. Au-delà, les agents trouvent les autres quand une demande en nécessite une.

L’agent indique à l’app la langue dans laquelle vous lui écrivez, et l’app répond dans cette langue.

## Ce que les apps savent de vous

De nombreuses apps posent les mêmes questions à chaque fois : vos unités, votre devise, où vous habitez, ce que vous mangez, les services de streaming que vous payez, vos domaines de recherche. Vous les renseignez une seule fois dans **À propos de vous**, dans [Paramètres → Apps](/settings?s=apps&find=About%20you), et les apps remplissent ces questions à partir de là.

![Paramètres → Apps : À propos de vous, le programme qui exécute les apps prêtes à l’emploi, et les apps exécutées sans demander](images/apps-about-you.webp)

Une app qui s’ouvre sur sa propre page (Paper radar, Citation alerts, Deadline radar…) remplit aussi ses **Paramètres** et sa première page à partir de ces informations : une question nécessaire s’y affiche déjà remplie, les autres se replient en une seule ligne avec **Modifier**. Une réponse que vous y enregistrez et qui est identique à celle de À propos de vous continue de suivre À propos de vous quand vous la modifiez ; une réponse que vous changez devient celle de l’app.

- **Vous** : **Où vous habitez** (comme vous le saisiriez, « Thessalonique, Grèce »), **Pays**, **Langue**, **Unités** (métriques ou impériales) et **Devise**.
- **Vie à la maison** : **Ce que vous mangez**, **Personnes à la maison**, **Services de streaming** et **Équipes que vous suivez**.
- **Recherche** : **Vos domaines**, **Sujets que vous suivez**, **Conférences et revues que vous lisez**, **Vous en tant qu’auteur** (votre nom tel qu’il figure sur vos articles, avec votre identifiant ORCID ou OpenAlex si vous le souhaitez) et **Ce sur quoi vous pouvez exécuter** (« un portable et un GPU de 24 Go »).

**Vie à la maison** et **Recherche** restent repliés sur une ligne tant que vous ne les ouvrez pas. Chaque modification est enregistrée au fur et à mesure ; séparez les éléments d’une liste par des virgules.

Ce que vous laissez vide est déduit quand c’est possible, et s’affiche en grisé avec son origine : le pays d’après votre fuseau horaire, les unités et la devise d’après le pays, la langue d’après celle dans laquelle vous utilisez Hydor. Renseignez-en un vous-même et il l’emporte.

À propos de vous est une courte fiche qui ne s’enrichit jamais toute seule : vous seul la modifiez, ici ou avec **Retenir pour toutes les apps** dans un formulaire. Un agent qui veut la modifier vous le demande d’abord, à chaque fois. Les pages publiques n’y ont jamais accès : les exécutions de leurs visiteurs partent de rien qui vous appartienne.

Une exécution écrit aussi dans une langue. C’est la première de celles-ci qui s’applique :

1. celle de sa page, quand vous l’exécutez depuis un formulaire ou un test ;
2. celle dans laquelle vous écrivez à un agent, quand il exécute une app pour vous ;
3. celle d’un visiteur, sur une page publique ;
4. la **Langue** de À propos de vous, sinon l’anglais.

**Exécuter de nouveau à partir d’ici** et les boutons de sa vue conservent la même langue. Les apps conçues pour répondre dans votre langue (voir [Apps avec étapes](#apps-with-steps)) le font ; les autres répondent comme elles ont été écrites.

## Suivre une exécution et lire son résultat

La page de l’exécution affiche le nom de l’app, les réponses qu’elle a reçues sur une ligne (« Lisbonne · 2026-11-20 · 3 »), son origine (« Depuis le formulaire », « Exécution de test », « Depuis l’API », « Depuis un autre agent », « Page publique », « Ligne 3 ») et l’heure de son démarrage. Une fois l’exécution terminée, **Exécuter de nouveau** en haut ouvre le formulaire rempli de la même façon.

![Une exécution terminée : son origine, la carte d’état et le résultat dans la vue de l’app](images/apps-run.webp)

La ligne d’état indique où en est l’exécution. Si une mise à jour échoue, le dernier résultat reste visible avec un avertissement. Réessayez pour voir si le résultat a changé. Si l’app doit renvoyer des champs précis, l’exécution ne peut aboutir que si la réponse est valide.

- **En attente de son tour**, **Démarrage…** ou **En cours** avec le temps écoulé. Pendant qu’elle travaille, vous voyez ses dernières étapes (« A cherché sur le web », « A lu une page », « A mis à jour le plan ») et le début de la dernière chose dite par l’agent.
- **Elle a besoin de votre approbation dans la session** ou **Elle a une question pour vous dans la session**\u00a0: l’agent vous attend. Ouvrez la session pour répondre ; les approbations apparaissent aussi dans [la boîte de réception](/inbox).
- **Terminée en** le temps qu’elle a pris, avec son coût.
- **Arrêtées**, ou **Elle ne s’est pas terminée** avec la raison.

```mermaid
flowchart LR
  A[En attente de son tour] --> B[Démarrage]
  B --> C[En cours]
  C <--> D[Votre aide est requise]
  C --> E[Terminée]
  C --> F[Échec]
  C --> G[Arrêtée]
```

Lorsqu’une app à étapes n’a pas pu obtenir quelque chose qu’elle cherchait (un site qui refuse les programmes, un service qui limite les requêtes), une ligne discrète en dessous l’indique, par exemple **3 éléments n’ont pas pu être obtenus**, repliée : un clic ouvre la liste (voir [Quand le web fait défaut à une étape](#when-the-web-lets-a-step-down)).

Une fois l’exécution terminée, sa page s’ouvre sur le résultat. Si l’app dispose de [sa propre vue](#its-view), choisissez **Réponse simple** pour lire les champs et les tableaux, puis **Vue de l’app** pour revenir à cette vue. Si l’app n’a pas de vue, le résultat se présente sous les formes suivantes.

- Les champs de réponse courts (texte, nombres, dates, liens, oui ou non) sont regroupés dans une seule carte.
- Les textes longs, les listes et les tableaux ont chacun une carte sous leur titre. Un texte long a un bouton **Copier** ; les tableaux ont **Copier** et **CSV** (un téléchargement), et une colonne d’images les affiche en petit (un clic en ouvre une en grand).
- Images, vidéos, sons et fichiers : les images sont en grille (un clic en ouvre une en grand, et les flèches permettent de parcourir les autres), les vidéos et les sons se lisent, les autres fichiers se téléchargent. Un élément hébergé sur un autre site (une vidéo sur YouTube, une page) s’ouvre là-bas.
- Les cartes (une comparaison, un itinéraire, une recette, un graphique…) s’affichent sur toute la largeur, dessinées comme dans une conversation, sous leur titre, sauf si la carte a son propre titre.
  - Pointez-en une pour retrouver ce qu’offre une carte dans une conversation : **Afficher les données**, **Copier en tant que texte**, **Plein écran**, et sous **…** **Épingler à un tableau de bord** (la carte du tableau de bord indique alors qu’elle vient de cette exécution) et la carte en image.
- Sur un téléphone, un tableau trop large pour l’écran s’affiche sous forme d’une carte par ligne.

Dans une app à étapes, le résultat se remplit pendant que l’exécution travaille : à la fin de chaque étape, ce qu’elle a trouvé apparaît sous la carte d’état tel qu’il sera à la fin de l’exécution (la météo, les événements et la carte d’un voyage, par exemple, pendant que son agent planifie encore les journées), et la carte d’état reste en haut avec les étapes qui défilent.

- Dans une vue, une partie dont la réponse n’est pas encore là reste masquée jusqu’à son arrivée, et une page dont des parties sont encore à venir affiche **Travail en cours sur cette partie…**.
- La vue s’ouvre sur la première page qui a quelque chose à montrer, et les onglets des pages encore vides sont grisés (vous pouvez tout de même les ouvrir).
- Ce que vous cochez ou choisissez entre-temps est conservé, mais les boutons qui relanceraient l’exécution, démarreraient une autre app, demanderaient une modification ou changeraient ce qu’elle conserve restent grisés jusqu’à la fin de l’exécution. Une fois celle-ci terminée, la vue passe à sa première page, sauf si vous en avez choisi une vous-même.
- Les images du web s’affichent tout de suite ; les fichiers créés par les étapes sur cet ordinateur s’affichent à la fin de l’exécution.
- Il en va de même pour la carte de l’app dans une conversation et pour sa page publique.

La réponse propre de l’agent suit. Elle est ouverte, sous **Réponse**, lorsque l’app n’a pas de champs de réponse ; sinon elle est repliée sous **La réponse de l’agent**. **Ce qui a été demandé** (replié) liste les réponses reçues par l’exécution.

L’agent reçoit un rappel, une seule fois, s’il termine sans avoir transmis les champs de réponse. Une exécution qui se termine sans réponse ni résultat est considérée comme échouée (« L’agent s’est arrêté sans réponse »).

En bas, **Exécuter de nouveau avec ces réponses** ouvre le formulaire rempli de la même façon, prêt à être modifié puis exécuté. Les fichiers ne sont pas repris : choisissez-les de nouveau.

**Ouvrir la session** (sur un téléphone, **Session**) en haut ouvre la conversation complète de l’exécution.

### Sa vue

La vue d’une app est conçue pour sa réponse : des pages qui l’affichent dans des éléments adaptés (cartes, chronologies, graphiques, listes à cocher), et des boutons qui permettent d’en faire quelque chose.

![La page « Jour par jour » du Planificateur de voyage : une chronologie où chaque matin, après-midi et soir peut être coché](images/apps-view.webp)

- Les **Pages** s’ouvrent depuis les onglets en haut. Utilisez les touches fléchées pour changer d’onglet, Début pour aller au premier et Fin pour aller au dernier. En haut d’une page de détail, par exemple celle d’une journée de voyage, un bouton permet de revenir en arrière.
- **Cases cochées et choix** : ce que vous cochez (une réservation faite, une action accomplie) reste attaché à l’exécution, sur tous vos appareils ; les filtres et les choix (un sujet, un responsable) durent tant que la page est ouverte.
- **Boutons qui relancent l’exécution** : **Décontracté** ou **+ Un jour de plus** pour un voyage, **Formel** pour une lettre, une zone de nouvelles questions sur le même document. Chacun demande d’abord confirmation, puis démarre une nouvelle exécution avec vos autres réponses telles quelles (ses fichiers aussi) et l’ouvre.
- **Boutons qui démarrent une autre app** : **Recherche** sur un article d’actualité ou sur les environs d’un voyage, **Approfondir** sur une conclusion : chacun demande d’abord confirmation, puis démarre l’exécution de cette app et l’ouvre.
- **Copier** : une partie à coller ailleurs (un e-mail, une lettre, les questions à poser).
- **Cartes géographiques, graphiques, images et vidéos** :
  - une carte des lieux de sa réponse (faites-la glisser et zoomez ; un lieu affiche son nom, et un clic dessus peut ouvrir sa page) ;
  - un graphique ou un tracé 3D (pointez une barre ou un point pour le lire, zoomez, faites pivoter un tracé 3D) ;
  - des images qui s’ouvrent en grand (une entrée sans image, ou dont l’image ne peut pas se charger, s’affiche sans elle, son texte prenant la place) ;
  - des vidéos et des sons à lire, depuis un fichier ou depuis YouTube ou Vimeo.
- Sur une app qui est la vôtre, une vue peut aussi demander une modification du résultat (voir [Demander des modifications du résultat](#ask-for-changes-to-the-result)), exécuter l’un de ses autres flux, ou garder une trace dans ce qu’elle conserve.

Les cartes, les graphiques et les dessins propres à une vue chargent leurs bibliothèques depuis le web (et les cartes chargent le fond de carte lui-même, depuis OpenFreeMap, en clair ou en sombre selon l’app) : cet appareil doit donc être en ligne.

Une vue s’affiche sur la page de l’exécution, dans le **Résultat** de sa session et sur la page publique de l’app, où ses pages et ses cases à cocher fonctionnent mais où rien ne remonte vers l’app (pas de nouvelle exécution, pas de nouvelles exécutions lancées, rien de conservé).

Une vue ne peut pas encore placer un champ de carte parmi ses propres blocs : **Réponse simple** affiche les cartes. Pour une réponse qu’une carte dessine bien, un champ de carte est la solution la plus simple ; une vue sert à ce qu’aucune carte ne dessine.

## Demander des modifications du résultat

Une exécution n’est pas définitive. En bas de la page de l’exécution, une zone indique **Demander une modification du résultat…** (ou **Demander une modification…** lorsque l’app n’a pas de champs de réponse).

![La zone en bas de la page d’une exécution, avec une modification saisie](images/apps-followup.webp)

1. Saisissez la modification souhaitée, par exemple « Allégez le programme du deuxième jour ». Dans une app prête à l’emploi, vous pouvez aussi choisir une suggestion et la modifier avant de l’envoyer.
2. Appuyez sur Entrée, ou sur le bouton en forme de flèche. Maj+Entrée passe à la ligne. Sur un téléphone, Entrée passe à la ligne : touchez la flèche pour envoyer.

Le suivi est envoyé à la session de l’exécution. L’agent fait le travail et transmet ce qui a changé : les parties qu’il omet restent telles quelles, et le résultat sur la page se met à jour.

- Chaque suivi apparaît sous **Suivis** avec la réponse de l’agent, et **Résultat mis à jour** lorsque le résultat a changé.
- La carte d’état indique alors **Mis à jour en …**, ou **Répondu en …** lorsque le suivi ne demandait qu’une réponse (une question, un remerciement).
- Si vous envoyez un suivi alors que l’agent travaille encore, il attend avec la mention « en attente de son tour » et part vers l’agent à la fin du tour en cours.
- Un suivi peut contenir jusqu’à 20 000 caractères.

Une app à étapes accepte aussi les suivis, une fois son exécution terminée. Le premier démarre une session pour l’exécution avec l’agent propre à l’app (son niveau, ou **Standard** si elle n’en a pas), ses outils et le dossier de l’exécution, dans la limite de ce qui reste du maximum qu’une exécution peut dépenser.

- L’agent sait ce que fait l’app et connaît ses étapes dans l’ordre ; il trouve dans le dossier de l’exécution les réponses données au formulaire, le résultat tel qu’il est et ce que chaque étape a produit.
- La plupart des modifications n’ont besoin que de cela (un autre ordre, plus court, un élément retiré ou ajouté, un détail corrigé) ; certaines demandent une recherche avec ses outils.
- Lorsque votre demande est en réalité une autre question (une autre ville, d’autres dates), l’agent le dit et vous renvoie vers **Exécuter de nouveau** avec ces réponses.
- Les suivis suivants vont à la même session, et leur coût s’ajoute à celui de l’exécution.

Certaines exécutions n’acceptent aucun suivi :

- Les exécutions d’une page publique, une exécution dont la session a été supprimée, et celle dont la session est ouverte dans un autre programme (poursuivez-la là-bas).
- Une exécution à étapes n’en accepte aucun pendant qu’elle travaille, lorsqu’elle ne s’est pas terminée (exécutez-la de nouveau), ou lorsqu’elle a exécuté un autre des flux de l’app (le formulaire ou le bouton d’un écran). Si sa session de modifications a été supprimée, le suivi suivant en démarre une nouvelle.

## Travailler avec la session d’une exécution

Une exécution à étapes a une session dès que vous demandez sa première modification. Ouverte depuis la barre latérale, la session d’une exécution affiche d’abord **Résultat**, la même vue que la page de l’exécution, avec un sélecteur vers **Conversation** en haut. (**Ouvrir la session** sur la page de l’exécution mène directement à la conversation.)

La zone de message de la session indique alors **Demander une modification du résultat…** : tout ce que vous y envoyez est un suivi, exactement comme sur la page de l’exécution, et un brouillon commencé à un endroit se retrouve à l’autre.

- Dans la vue **Résultat**, les cartes d’approbation de l’agent s’affichent sous le résultat, ce qui vous permet d’approuver ou de refuser sur place. Lorsqu’il a plutôt une question, une carte indique **Elle a une question pour vous.** avec **Y répondre**, qui bascule vers la conversation.
- Dans la conversation, le moment où l’agent transmet son résultat apparaît sous la forme **Résultat transmis**, avec **Ouvrir le résultat**.
- Si ce qu’il a transmis ne correspondait pas aux champs de réponse, la mention **Le résultat ne correspondait pas encore aux champs de réponse** s’affiche avec ce qui n’allait pas ; l’agent corrige et le transmet de nouveau.

## Arrêter une exécution ou la retirer

- **Arrêter** (en haut pendant qu’une exécution est en cours) : une exécution en file d’attente se termine aussitôt ; une exécution en cours est interrompue et affiche **Arrêtées**.
- Une fois l’exécution terminée, le bouton en forme de corbeille (**Retirer de la liste**) demande « Retirer cette exécution ? » et la retire de la liste des exécutions de l’app. La session reste : supprimez-la depuis le menu de la session si vous voulez aussi la faire disparaître.

## Voir toutes les exécutions d’une app

La page de votre propre app comporte quatre onglets : **Exécuter**, **Exécutions**, **Pour chaque ligne** et **API et partage**. **Exécutions** indique combien d’exécutions ont eu lieu aujourd’hui et liste chacune d’elles, de la plus récente à la plus ancienne : les réponses reçues, son origine, il y a combien de temps, son coût et son état. **Afficher les exécutions plus anciennes** en charge davantage, 50 à la fois.

Les apps prêtes à l’emploi n’ont pas d’onglet Exécutions : retrouvez leurs exécutions sous **Dernières exécutions** sur la page Apps, ou sous forme de sessions dans la barre latérale.

## Choisir quoi créer

**Nouvelle app** → **Choisir quoi créer**, la vignette **Créer une app** ou [/apps/make](/apps/make) ouvre **Que voulez-vous créer ?** : une porte d’entrée unique pour une nouvelle app.

![Que voulez-vous créer ? : une grande zone de saisie, trois phrases pour démarrer et les types d’app sous forme de cartes avec un dessin de chacun](images/apps-make.webp)

- **Une grande zone de saisie.** Dites avec vos propres mots qui l’utilise et ce que ces personnes y font, ou touchez l’une des trois phrases en dessous, puis appuyez sur **Début**.
  - Début crée l’app (un dossier à elle, un projet et sa carte sur la page Apps) et ouvre une conversation avec le Créateur d’apps.
  - Rien d’autre n’est demandé au préalable : l’agent propose un nom, que vous pourrez changer plus tard.
- **Ou partez d’une idée** : de petites cartes avec un dessin du premier écran de chaque type (une page d’accueil avec liste d’attente, un outil interne, un SaaS, une app où des agents travaillent, un site de contenu, une app d’IA, un portfolio, un annuaire, une boutique, de la réservation, des cours, une place de marché, une communauté et une app en temps réel).
  - En toucher une l’ajoute à la zone de saisie. Ce sont des idées de départ, pas des modèles.
  - Un portfolio ou un site personnel qui ne conserve rien est créé sous forme de pages publiées à leur propre lien, sans serveur à louer ni clés à obtenir ; seul un formulaire de contact qui conserve les messages en ferait une app web.
- Avec **Détails techniques** activé, vous pouvez aussi indiquer le nom, et chaque idée précise à qui elle s’adresse et ce dont une telle app a **Nécessite généralement**.
- **Ou un petit outil, sans pages propres**, en dessous : une app d’agent (une seule tâche, un formulaire en entrée et une réponse en sortie, personne ne s’y connecte). **La décrire à un agent**, **Partir de zéro** et **Installer depuis un fichier** s’y trouvent ; voir [Créer votre propre app](#make-your-own-app).

**Les étapes.** L’agent vous y guide. Avec **Détails techniques** activé, la page de l’app indique où elle en est :

1. **Brief** : une esquisse de son utilité, de ses utilisateurs, de ce qu’elle conserve et de qui peut voir quoi, avant que quoi que ce soit ne soit créé.
2. **Design** : deux ou trois styles, chacun étant une petite page du premier écran de l’app, côte à côte sur une carte sous forme d’images (ordinateur et téléphone, sombre et clair). Choisissez-en un et dites ce qu’il faut reprendre d’un autre.
3. **Réalisation** : l’agent écrit l’app, avec une étape pour chaque fonction qui marche ; **Revenir à avant ceci** permet de revenir à une étape antérieure.
4. **Vérifier** : Hydor essaie ce que l’app dit faire et examine ses pages dans un navigateur, et l’agent l’essaie sur un écran de la taille d’un téléphone.
5. **Lancement** et **Exécuter** : [Lancer une app web et la garder en marche](#launch-a-web-app-and-keep-it-running).

**Pourquoi partir de zéro.** Un agent écrit chaque app avec ce qui lui convient ([Une app web créée de zéro](#a-web-app-built-from-scratch)), sans framework propre à Hydor : Hydor en a essayé un, et construire avec lui coûtait deux à trois fois plus d’utilisation du modèle, pour les mêmes vérifications réussies.

**Dans une conversation.** Quand vous demandez une app à un agent sans préciser de quel type, il peut afficher **What kind of app is it?** sur une carte avec les mêmes idées. Choisissez-en une et appuyez sur **Utiliser ce type**, ou sur **À vous de choisir** ; un type que l’agent juge adapté est marqué **Semble convenir**.

## Créer votre propre app

Il y a quatre façons de commencer :

- **De zéro** : **Nouvelle app** → **Partir de zéro** sur la page Apps, ou allez à [/apps/new](/apps/new).
- **En la décrivant** : sur la page Nouvelle app, choisissez **Décrivez-le**. Indiquez ce que vous fournirez à l’app et ce que vous souhaitez obtenir, ou modifiez un exemple. Appuyez sur **Démarrer une session**.
  - Entrée démarre la session. Maj+Entrée passe à la ligne. Si vous passez à **Créer manuellement**, votre description et le brouillon que vous créez à la main restent distincts.
  - Une session démarre aussitôt avec le **Créateur d’apps** ([Agents](/guide/agents)) et s’ouvre, avec vos mots comme premier message, sur le programme et les autorisations que vous avez choisis la dernière fois. Le Créateur d’apps réfléchit avec le niveau **Meilleur** (voir [Niveaux](/settings?s=models&find=Tiers)).
  - **Aucune app ne fait cela pour l’instant**, lorsqu’une recherche sur la page Apps ne donne rien, démarre une session de la même façon avec ce que vous avez cherché.
  - **Nouvelle app** → **La décrire à un agent** ouvre directement **Décrivez-le**.
  - Avant de créer quoi que ce soit, le Créateur d’apps lit les apps prêtes à l’emploi les plus proches de la vôtre et vous montre une ébauche de l’app (voir [L’ébauche](#the-sketch)). Dès que vous lui dites de la créer, il fabrique l’app, l’essaie et vous la remet.
- **À partir d’une app prête à l’emploi** : ouvrez-la et appuyez sur **La faire mienne** (sur un téléphone, **Modifier**).
- **À partir d’une session réussie** : sous la dernière réponse de l’agent dans un tour où il a utilisé un outil ou affiché une carte, appuyez sur **Refaire cela…** (les flèches circulaires, à côté de **Lire à voix haute**) → **En faire une app**. Ou, dans le menu de la session (⋯), **Plus** → **Enregistrer comme app**, qui part du dernier tour.
  - La page affiche « Rédaction d’une app à partir de la session… » pendant que le modèle d’appoint lit vos messages jusqu’à cette réponse, la réponse elle-même avec ses cartes, et les outils que l’agent a appelés.
  - Il retrouve le message par lequel le travail a commencé. Les parties qui changeraient d’une utilisation à l’autre deviennent des questions, et ce que vous avez dit ensuite (« en euros », « plus court », « pas celui-là ») va dans la tâche, comme ce que vous voulez à chaque fois.
  - Les cartes de la réponse deviennent des champs de carte de la réponse, et le texte qui les accompagne, s’il dépasse une ou deux lignes, devient un **Résumé**. Une réponse sans cartes devient des champs de réponse d’autres types.
  - Vos réponses dans la session deviennent son premier exemple, **Issu de la session**, avec des vérifications tirées de la réponse (chaque champ requis rempli, une carte respectant autant d’éléments que celle de la réponse).
  - Le brouillon garde le programme, le modèle, l’effort, le mode et l’agent de la session.
  - Quand l’agent a appelé des outils qu’une étape peut appeler seule (il a lu une page, cherché sur le web), le brouillon contient aussi des étapes : ces appels comme étapes d’outil, avec les réponses du formulaire là où elles vont, puis une étape de modèle ou d’agent pour le reste.
  - Les étapes qui ne tiennent pas la route sont écartées et la tâche pour un seul agent reste ; vérifiez les étapes et essayez l’app avant de l’enregistrer.
  - Si le modèle d’appoint ne parvient pas à la rédiger, vous obtenez la demande telle quelle, dans une seule question **Demande**, avec une note qui en explique la raison ; le modèle d’appoint se règle dans [Paramètres → Agents → Modèles](/settings?s=models&find=Helper%20model).

  En haut de la page, **Qu’est-ce qui change à chaque fois ?** affiche votre demande, avec en couleur les mots que chaque question remplace.

  - Cliquez sur l’un d’eux pour garder ces mots tels quels : sa question disparaît du formulaire et les mots retournent dans la tâche.
  - Sélectionnez d’autres mots, et **Demander cela à chaque fois** en fait une question à part entière, placée dans la tâche là où se trouvaient ces mots.
  - Les onglets en dessous fonctionnent comme pour n’importe quelle app.

  **Refaire cela…** → **L’exécuter toutes les…** ouvre à la place le formulaire d’une nouvelle [tâche planifiée](/guide/tasks) avec ce que vous avez demandé dans ce tour, pour l’exécuter telle quelle selon un calendrier. Aucune des deux options n’est proposée dans une session confidentielle.

Vous pouvez aussi demander à un agent, dans n’importe quelle session, de créer une app pour vous (voir [Demander à un agent](#ask-an-agent)). Les agents qui créent des apps les font réfléchir avec un niveau, le plus bas qui fait bien le travail :

| Niveau | Pour |
| --- | --- |
| **Rapide** | les tâches courtes et claires (un résumé, une mise en forme, une recherche ponctuelle) |
| **Standard** | la plupart des apps |
| **Meilleur** | la recherche et le raisonnement difficile |
| **Max** | rarement |

Vous pouvez le changer sous **Qui s’en charge** (voir [Qui s’en charge](#who-does-it)).

Dans **Créer manuellement**, cliquez sur le nom ou la description pour les modifier. Choisissez la section à modifier. Sur un écran large, chaque section affiche un résumé, par exemple le nombre de questions ou l’agent sélectionné.

![Le créateur sur une app enregistrée : les onglets Ce qu’elle fait, Forme, Réponse, Design, Exemples et Paramètres, et le formulaire avec son aperçu](images/apps-builder.webp)

- Les onglets sont d’abord **Ce qu’elle fait**, puis **Forme**, **Réponse**, **Design**, **Exemples** et **Paramètres**.
- **Paramètres** regroupe qui s’en charge, ses outils, ses limites, ce qu’elle garde, si elle répond dans la langue de la personne, si c’est un bloc et, une fois l’app enregistrée, son dossier et ses versions, chacun replié sur une ligne qui indique son réglage jusqu’à ce que vous l’ouvriez.
- Les sections apparaissent à gauche sur les écrans larges et au-dessus de l’éditeur dans les fenêtres étroites. Utilisez les boutons sous chaque section pour passer à la précédente ou à la suivante.
- Sur un grand écran, **Forme** et **Réponse** ont à côté d’eux un **Aperçu** qui change à mesure que vous écrivez : le formulaire tel que la page de l’app le pose, et une réponse fictive telle qu’une exécution la présente.

Remplissez-les, essayez l’app avec **Exécution de test**, puis appuyez sur **Créer**. La page de l’app s’ouvre, prête à être exécutée.

### L’ébauche

La première réponse du Créateur d’apps pour une nouvelle app est une carte dans la conversation, une ébauche de l’app avant que rien ne soit créé :

![L’ébauche d’une nouvelle app par le Créateur d’apps : ce qu’elle demande, ce qu’elle fait, ce que vous obtenez, ce qu’elle a supposé et ses questions, avec La créer](images/apps-sketch.webp)

- son icône, son nom et sa description, accompagnés de la mention « Une ébauche : rien n’est encore créé » ;
- **Ce qu’elle demande** : son formulaire, tel que la page de l’app le posera ;
- **Ce qu’elle fait** : ses étapes dans l’ordre, en mots, chacune avec l’icône de son type (**Utiliser un outil**, **Interroger un modèle**, **Demander à un agent**…), et une ligne du genre « Une exécution dure environ 1 à 3 min et coûte environ 0,10 à 0,40 $ », estimation approximative tirée de ces étapes (voir [Ce que coûte une exécution](#what-a-run-costs)) ;
- **Ce que vous obtenez** : une réponse fictive dans la vue qu’elle aura, ou sous forme de simple carte ;
- **Clés dont elle a besoin**, quand elle appelle un service qui en exige une : vous les fournissez avant sa première exécution ;
- **Ce qu’elle a supposé**, une ligne par hypothèse, et au plus trois questions dont les réponses changent la conception, chacune avec ses réponses probables sur lesquelles cliquer.

**La créer** envoie « La créer. » et les réponses sur lesquelles vous avez cliqué comme message, et le Créateur d’apps la fabrique ; ce que vous n’avez pas coché reste tel qu’il l’a supposé. **La modifier…** place le curseur dans la zone de message, pour dire ce qu’il faut changer : il refait une ébauche. Une fois que vous avez répondu, la carte reste dans la conversation sans ses boutons. Quand vous lui demandez de modifier une app que vous avez, ou simplement de la créer, il la crée sans ébauche.

### Nom, description et icône

- Cliquez sur l’icône pour choisir sa couleur (11 couleurs) et son image (32 icônes).
- **Nom** (requis, 60 caractères au plus), par exemple « Planificateur de voyage ».
- Une description : ce qu’elle fait, en une phrase (300 caractères au plus).

L’adresse de l’app est tirée de son nom lors de sa création (« Trip planner » devient `trip-planner`). La renommer ensuite conserve l’adresse, si bien que les liens, les clés et l’outil que d’autres agents appellent continuent de fonctionner.

### Le formulaire

Les questions auxquelles on répond avant chaque exécution. **Ajouter une question** ajoute une ligne avec :

- La question, telle que la personne la lit (« Où allez-vous ? »).
- Son type : **Texte court**, **Texte long**, **Nombre**, **Date**, **Choix**, **Oui / non**, **Fichier** ou **Projet**.
  - Pour une question **Projet**, **Rempli au départ** choisit l’un de vos projets : votre formulaire commence avec lui, et c’est le seul projet qu’une exécution lancée par quelqu’un d’autre peut utiliser. **Retenir la dernière réponse** fait partir votre formulaire du dernier projet choisi.
- **Requis** : l’exécution ne peut pas démarrer sans cette réponse.
- Pour **Choix** : les choix, un par ligne (laissé vide, il propose Oui et Non), et **Plusieurs choix possibles**, qui permet de cocher plus d’un choix (la réponse comporte alors un choix par ligne).
- **Texte d’aide, exemple, valeur par défaut…** ouvre trois zones de plus : **Aide sous la question**, **Un exemple de réponse** (affiché en grisé dans la zone vide) et **Rempli au départ**. Il propose aussi deux autres façons de préremplir la question, au lieu de la poser à chaque fois :
  - **Rempli à partir de** : un champ de [À propos de vous](#what-apps-know-about-you) (**À propos de vous : Unités**, **À propos de vous : Devise**…). La question part de ce que la personne y a enregistré. Un choix prend l’option qui correspond (Métrique pour métrique).
  - **Retenir la dernière réponse** : la question part de la dernière réponse de la personne dans cette app, pour ce qu’À propos de vous n’a pas de champ pour (un ton, une source favorite). L’un ou l’autre ; aucun des deux pour un fichier.

Là où **Rempli à partir de** s’applique :

- Sur la page de l’app, la question se replie sur une ligne sous le formulaire, sauf si elle est **Requis**.
- Les exécutions depuis l’API, les lignes d’un CSV, les planifications et les agents la prennent quand ils l’omettent.
- Une fois repliée, la ligne sous la question indique laquelle (« Depuis À propos de vous : Unités »).

Le menu **⋯** d’une question propose **Monter**, **Descendre** et **Retirer**. Sous chaque question, vous voyez son champ réservé, par exemple `{{destination}}` : c’est ainsi que la tâche fait référence à sa réponse, et le nom que les programmes utilisent pour elle. Le champ réservé d’une nouvelle question suit sa formulation tant que la tâche ne l’utilise pas. Une app peut comporter jusqu’à 30 questions.

### La tâche

Ce qu’on demande à l’agent de faire, avec les réponses insérées (jusqu’à 30 000 caractères ; requis). Rédigez-la comme vous le demanderiez vous-même à l’agent, et dites comment travailler, pas seulement quoi produire.

- **Ce qu’elle fait** présente le travail de l’app sous forme d’**Une seule tâche** (cette zone), d’une **Liste** d’étapes ou d’un **Graphe** d’étapes ; voir [Apps avec étapes](#apps-with-steps). Une ligne discrète indique à peu près ce qu’une exécution demande en temps et en coût (voir [Ce que coûte une exécution](#what-a-run-costs)).
- Les pastilles **Insérer** placent le champ réservé d’une question là où se trouve le curseur. Les questions que la tâche n’utilise pas encore sont en surbrillance.
  - **aujourd’hui**, **maintenant** et **jour de la semaine** insèrent la date, la date et l’heure, et le jour de la semaine là où vous êtes.
  - **À propos de vous…** insère **La langue d’écriture** (`{{language}}`) ou un champ de [À propos de vous](#what-apps-know-about-you), tel que `{{me.units}}` (une liste est insérée sur une seule ligne ; rien, dans une exécution depuis une page publique).
- `{{question}}` est remplacé par sa réponse.
- Le texte entre `{{#question}}` et `{{/question}}` n’est conservé que si la question a reçu une réponse (et pas Non). Le texte entre `{{^question}}` et `{{/question}}` n’est conservé que si elle est restée vide.
- **Aperçu**, au bout de la rangée de pastilles **Insérer**, montre la tâche avec, pour chaque question, sa valeur par défaut ou son nom entre crochets, **aujourd’hui**, **maintenant** et **jour de la semaine** tels qu’ils sont à présent, et les valeurs d’À propos de vous telles que vous les avez enregistrées. **Modifier** revient en arrière.

Des avertissements sous la zone vous préviennent quand un champ réservé ne désigne aucune question (il reste tel qu’il est écrit ; les valeurs intégrées `{{today}}`, `{{now}}`, `{{weekday}}` et `{{timezone}}` se remplissent d’elles-mêmes) et quand une question requise n’est jamais utilisée dans la tâche.

### La réponse

Les champs que l’agent remplit quand il a terminé. Ils s’affichent sous forme de carte ou de tableau, et les programmes les récupèrent en JSON. Sans champs de réponse, la réponse de l’agent est la réponse.

**Ajouter un champ de réponse** ajoute une ligne avec :

- Un intitulé (« Recommandation »).
- Son type : **Texte**, **Texte long** (texte mis en forme), **Nombre**, **Oui / non**, **Date**, **Lien**, **Liste**, **Tableau**, **Images, vidéos ou fichiers** ou **Une carte…**.
- **Requis** : l’agent doit le remplir.
- **Ce qui va ici, pour l’agent (facultatif)** : une indication pour l’agent.
- Pour un **Tableau** : ses **Colonnes**, chacune avec un nom et un type (**Texte**, **Nombre**, **Oui / non**, **Date**, **Lien** ou **Image**). **Ajouter une colonne** en ajoute une ; un tableau en garde au moins une.

Le menu **⋯** d’un champ de réponse propose **Monter**, **Descendre** et **Retirer**.

**Une carte…** ouvre **Choisir une carte** : les cartes dans lesquelles les agents présentent leurs réponses pendant une conversation (les [UI de réponse](/answers)), avec une zone pour en chercher une (« comparer », « recette », « carte ») et leurs groupes, chacune dessinée en petit avec un exemple.

- Choisissez-en une, et le champ affiche **Carte :** et son nom, avec **Modifier** pour en choisir une autre.
- Son agent remplit ensuite la carte quand il a terminé, après qu’on lui a dit ce que la carte accepte et montré un court exemple, et avec des images provenant uniquement d’adresses réelles (une recherche, une page lue, un fichier sur cet ordinateur).
- La carte s’affiche partout où la réponse s’affiche : la page de l’exécution, le **Résultat** de la session, la carte de l’app dans une conversation, la page publique et une exécution de test (voir [Suivre une exécution et lire son résultat](#follow-a-run-and-read-its-result)). L’**Aperçu** à côté de l’onglet la dessine avec son exemple.
- Une app composée uniquement de champs courts et de cartes est aussi agréable à lire qu’une réponse dans une conversation, sans vue qui lui soit propre.
- Les cartes qui lisent leurs nombres dans une feuille de calcul ou un fichier ne sont pas encore proposées dans les apps.

Un champ **Images, vidéos ou fichiers** (et une colonne **Image**) accepte ce que l’agent a trouvé ou produit : une adresse sur le web, ou un fichier sur cet ordinateur (une photo dans votre dossier Images, un graphique qu’il a dessiné, un enregistrement), chacun avec une légende.

Hydor conserve une copie d’un fichier sur cet ordinateur et d’une image sur le web (jusqu’à 15 Mo), afin de l’afficher partout où la réponse s’affiche ; les vidéos sur le web restent des liens. Les exécutions d’une page publique ne peuvent renvoyer que vers le web.

Hydor vérifie ce que l’agent remet : les nombres doivent être des nombres, les dates de vraies dates, les liens des adresses web complètes, et les données d’une carte ce que sa carte accepte. Quand quelque chose ne convient pas, on dit à l’agent ce qu’il doit corriger. Une app peut comporter jusqu’à 30 champs de réponse, et un tableau jusqu’à 16 colonnes. Un nouveau champ de réponse prend son nom pour les programmes à partir de son intitulé lors de l’enregistrement ; ensuite le nom reste, si bien que les programmes qui le lisent continuent de fonctionner.

### Exemples

Les exemples sont des réponses avec lesquelles essayer l’app, et des vérifications sur ce qu’une exécution renvoie, pour que vous puissiez tester un changement et remarquer quand l’app se dégrade. **Ajouter un exemple** en ajoute un : donnez-lui un nom si vous le souhaitez, remplissez ses réponses, puis **Ajouter une vérification** pour chaque chose que produit une bonne exécution.

Une vérification est une règle portant sur les valeurs de l’exécution, comme la règle d’une étape : `{{answer.unread}} > 0`, `{{find.count}} = 3`, `{{reply}} contains Lisbon`. Le bouton **{ }** insère une valeur : les réponses du formulaire, ce que les étapes ont produit, **Sa réponse** (`{{answer.field}}`) et **Sa réponse**.

Une app rédigée à partir d’une session commence avec un exemple, **Issu de la session** : les réponses de la demande dont elle provient, avec des vérifications tirées de la réponse.

**Les essayer** exécute chaque exemple comme une exécution de test, avec l’app telle qu’elle est à l’écran, enregistrée ou non ; le bouton en forme de fiole à côté d’un exemple n’essaie que celui-là. Chacun indique comment s’est passé son dernier essai, **Réussi**, combien de vérifications ont échoué ou **Non terminé**, avec sa durée et son coût ; un exemple ouvert indique ce qu’a vu chaque vérification échouée (« answer.unread vaut 2 »).

### Qui s’en charge

La section indique : « Les exécutions se déroulent sans que personne ne regarde, choisissez donc un mode qui ne s’arrête pas pour demander (Automatique, ou un mode qui autorise les modifications). »

- Le programme et les sélecteurs **Modèle**, **Effort** et **Mode**, comme sur une app prête à l’emploi. Le mode démarre sur **Automatique**.
  - Le menu **Modèle** liste d’abord les niveaux (**Rapide**, **Standard**, **Meilleur** et **Max**, chacun avec le modèle qu’il désigne actuellement pour ce programme), puis les modèles par leur nom.
  - Une app qui réfléchit avec un niveau suit [Paramètres → Modèles → Niveaux](/settings?s=models&find=Tiers) quand les modèles changent, et fonctionne quel que soit le programme qui l’exécute.
  - Choisissez le niveau le plus bas qui fait bien le travail : **Rapide** pour les tâches courtes et claires (un résumé, une mise en forme, une recherche ponctuelle), **Standard** pour la plupart, **Meilleur** pour la recherche et le raisonnement difficile, **Max** rarement.
  - Un modèle choisi par son nom l’emporte sur un niveau, et changer de programme conserve le niveau mais efface un modèle choisi par son nom.
  - Une nouvelle app démarre avec le premier de Claude Code, Codex et Custom qui est connecté ici, et la liste des programmes omet ceux qui ne le sont pas. Une app dont le programme n’est pas connecté ne s’exécute pas : elle le signale, et vous en choisissez un autre ici.
- **Agent** : **Aucun**, ou un agent sous lequel chaque exécution travaille (Chercheur, Rédacteur… ou l’un des vôtres), avec ses instructions, son niveau et son budget. Voir [Agents](/guide/agents).
- **Dossier** : **Un nouveau dossier pour chaque exécution** par défaut. **En choisir une** fait travailler chaque exécution dans un dossier que vous choisissez (il doit exister au démarrage d’une exécution) ; **En utiliser un nouveau à chaque fois** revient en arrière. Avec un dossier choisi, les fichiers joints sont conservés dans un dossier d’envois distinct plutôt que mélangés aux vôtres.

### Outils

Ce que les exécutions peuvent utiliser parmi les outils propres à Hydor : recherche web, navigateur, pages, mémoire et le reste. **Tout** est activé au départ. Désactivez-le pour voir une liste avec le nom de chaque outil et ce qu’il fait, et cochez ceux que les exécutions peuvent utiliser. Les outils de fichiers et de commandes de l’agent suivent son mode, pas cette liste.

### Clés dont elle a besoin

**Clés dont elle a besoin** (dans **Paramètres**) liste les clés que ses exécutions utilisent, par leur nom dans votre coffre. Chacune indique :

- ce que c’est, **Où elle peut aller (hôtes)**, **Où en obtenir une**, et une ligne sur la marche à suivre ;
- les interrupteurs **Elle peut s’exécuter sans** et **Des commandes sur cet ordinateur l’utilisent**.

**Ajouter une clé nécessaire** en ajoute une. Ses exécutions reçoivent le nom de chaque clé et la façon de l’utiliser ; la personne qui installe l’app fournit les valeurs (voir [Lui donner les clés dont elle a besoin](#give-it-the-keys-it-needs)), qui ne font jamais partie de l’app ni de son fichier.

### Limites

Les étapes de code nécessitent actuellement un serveur Linux avec bubblewrap. Si l’isolation stricte est indisponible, l’étape s’arrête. Les étapes Python ont une limite d’espace d’adressage de 2 Gio, appliquée aux limites souple et stricte du processus.

- **Exécutions par jour (de n’importe où)** : le nombre maximal d’exécutions que cette app peut effectuer en une journée, en comptant les exécutions depuis le formulaire, l’API, d’autres agents, les lignes d’un CSV et la page publique, ainsi que les conversations sur son écran, à partir de minuit. Au-delà, une exécution est refusée avec « Cette app a été exécutée … fois aujourd’hui, sa limite ». Vide : aucune limite.
- **Dépense maximale d’une exécution (US$)** : le plafond de dépenses de chaque exécution. L’exécution s’arrête quand elle l’atteint. Vide : aucun plafond. Voir [Utilisation, limites et coûts](/guide/usage).

### Tester avant d’enregistrer

**Exécution de test** (sur un téléphone, le bouton en forme de fiole) ouvre une boîte de dialogue avec le formulaire tel qu’il est à l’écran, enregistré ou non. Remplissez-le et appuyez sur **Lancer le test** : l’exécution se déroule dans la boîte de dialogue.

- **Ouvrir la session** affiche sa conversation, et **Tester de nouveau** revient au formulaire.
- Les exécutions de test d’une app enregistrée apparaissent dans son onglet **Exécutions** sous le nom « Exécution de test ».
- **Garder comme exemple** conserve les réponses d’une exécution de test terminée comme nouvel exemple, auquel donner des vérifications sous **Exemples**.

## Modifier, copier ou supprimer une app

Sur la page de votre app :

- **Modifier** ouvre le créateur, intitulé **Modifier** suivi du nom de l’app. Appuyez sur **Enregistrer** quand vous avez terminé ; d’ici là, **Pas encore enregistrée** s’affiche à côté. Les changements s’appliquent aux prochaines exécutions ; celles déjà en cours gardent la version avec laquelle elles ont démarré.
- **Plus** (⋯) → **Dupliquer** crée une copie dont le nom se termine par « copy », à une adresse qui lui est propre. Son écran vient avec elle sous la forme d’une page distincte ; sa page publique démarre fermée, et ses clés ainsi que les enregistrements qu’elle conserve ne sont pas copiés.
- **Plus** (⋯) → **Supprimer** demande « Supprimer … ? » : ses exécutions, ses clés et sa page publique disparaissent avec elle, et les exécutions en cours sont arrêtées. Les sessions qu’elle a démarrées restent. Une app que vous avez installée à partir d’un fichier affiche **Désinstaller** à la place : elle est supprimée complètement, de la même façon, et pour la retrouver il faut installer de nouveau son fichier.

Le menu **Plus** (⋯) d’une app prête à l’emploi propose **Désinstaller**, qui la garde sous **Apps prêtes à installer** (voir [Installer ou désinstaller une app prête à l’emploi](#install-or-uninstall-a-ready-made-app)).

### Versions

Chaque enregistrement qui change ce que fait une app est une version : **Versions**, vers la fin de son écran **Modifier**, les liste de la plus récente à la plus ancienne. Chacune indique :

- ce qui a changé (ou ce que l’agent a dit avoir fait) ;
- qui l’a enregistrée (**Vous**, **Un agent**, **Son dossier** ou **Installée**) et quand ;
- pour les versions dont les exemples ont été essayés tels qu’ils étaient enregistrés, combien ont réussi, ainsi que la durée et le coût d’une exécution, afin de voir si un changement l’a améliorée.

**La rétablir** affiche une version antérieure à l’écran, et **Enregistrer** en refait la version la plus récente. Déplacer ses étapes dans le graphe, ainsi que modifier ses écrans (qui ont leurs propres versions), ne crée pas de nouvelle version. Chaque exécution garde la version qu’elle a exécutée.

### Travailler dessus sous forme de fichiers

**Son dossier**, vers la fin de l’écran **Modifier** d’une app enregistrée, place l’app dans un dossier de fichiers (**Créer son dossier** ; par défaut dans Hydor/Apps, dans votre dossier personnel), pour la modifier dans n’importe quel éditeur ou avec un agent de programmation ouvert sur ce dossier.

- app.json est l’app (ce qu’elle demande, fait et renvoie).
- instructions/ contient les instructions de chaque étape en Markdown, steps/ chaque étape de code sous la forme de la fonction qu’elle exécute, screens/ ses écrans, et graph.json l’endroit où ses étapes se placent.
- .naget/ contient un schéma de app.json et les types d’une étape de code, pour que votre éditeur les complète et les vérifie.

Chaque modification que vous enregistrez là arrive ici comme une version issue de **Son dossier**, et l’app ouverte dans son écran **Modifier** change avec elle (ou affiche **Elle a changé dans son dossier pendant que vous la modifiiez ici.**) ; une erreur commise là-bas est signalée ici et ne change rien.

Un enregistrement fait ici réécrit le dossier, et **Arrêter de la synchroniser** laisse les fichiers là où ils sont. Ses données restent ici, pas dans le dossier. Dans l’app de bureau, un bouton à côté du chemin du dossier l’affiche dans le gestionnaire de fichiers du système (**Afficher dans le Finder**, **Afficher dans l’Explorateur de fichiers** ou **Afficher dans le dossier**).

Sur l’ordinateur où Hydor s’exécute, la ligne de commande fait la même chose, dans son dossier : `node dist/server/cli.js app new "Reading list"` crée une app et son dossier.

- `app folder <app>` crée le dossier d’une app.
- `app dev <app>` essaie ses exemples à chaque modification enregistrée là-bas, et `app try <app>` les essaie une seule fois (et échoue quand une vérification échoue).
- `app export` et `app import` la transportent vers un autre ordinateur sous forme d’un seul fichier, en indiquant ce qu’elle fera là-bas avant son installation.
- `app help` les liste ; elles utilisent une clé qui leur est propre, que **Paramètres → Machines** liste sous le nom « This computer’s command line ».

## Appeler une app depuis vos propres programmes

Des scripts, des raccourcis et d’autres programmes peuvent exécuter votre app avec une clé et récupérer sa réponse. Ouvrez votre app → **API et partage** → **API**.

![L’onglet API et partage d’une app : l’API avec son exemple d’appel, Dans vos sessions, Autres agents et la Page publique](images/apps-sharing.webp)

1. Appuyez sur **Nouvelle clé**, indiquez ce qui l’utilisera (pour distinguer les clés), puis appuyez sur **Créer la clé**.
2. Copiez la clé tout de suite : « Votre nouvelle clé. Copiez-la maintenant : elle ne sera plus affichée. »

Une clé ouvre cette app uniquement, et rien d’autre dans Hydor. La liste indique pour chaque clé son nom, ses premiers et derniers caractères, et la date de sa dernière utilisation. **Révoquer** met fin à une clé : les programmes qui l’utilisent cessent aussitôt de fonctionner.

L’onglet affiche un exemple d’appel avec l’adresse de votre app et des exemples de réponses. Pour une app à vous nommée Trip planner, il ressemble à ceci :

```bash
curl -X POST https://your-address/api/apps/trip-planner/run \
  -H "Authorization: Bearer napp_…" \
  -H "Content-Type: application/json" \
  -d '{"inputs": {"destination": "Lisbon", "start": "2026-11-20", "days": 4}, "wait": 300}'
```

- Envoyez les réponses du formulaire sous `inputs`, avec le nom de leur champ réservé. Pour une question de type fichier, donnez le chemin d’un fichier de cet ordinateur, ou envoyez le fichier sous `files` avec son `name` et son contenu en base64 dans `data`.
- `wait` est le nombre de secondes d’attente de la réponse, 900 au maximum. Sans lui (ou avec 0), l’appel répond aussitôt avec l’exécution dans son état du moment, et vous redemandez le reste. Une exécution encore en cours à la fin de l’attente est renvoyée telle quelle.
- Envoyez `flow` pour démarrer un autre des flux de l’app par son nom (une app à étapes peut en avoir plusieurs ; son formulaire est celui de ce flux). Si vous l’omettez, le flux principal de l’app s’exécute.

La réponse contient :

- l’`id` de l’exécution, son `flow`, et son `status` dans les termes propres à Hydor (`queued`, `starting`, `running`, `waiting`, `done`, `failed` ou `stopped`) ;
- son `state`, le même moment en termes plus simples, que tout nouveau programme devrait lire : `waiting` (pas encore démarrée), `working`, `needs-you` (elle s’est arrêtée sur une question destinée à une personne), `done`, `failed` ou `stopped` ;
- `result` (les champs de la réponse ; un champ de type carte sous forme des données de la carte, le JSON que contient un bloc ```ui), `reply` (les derniers mots de l’agent), `session` (un lien vers elle), `costUsd` ;
- l’heure de `createdAt`, `startedAt` et `endedAt` (en millisecondes depuis 1970) ;
- pour une app à étapes, `steps` : chaque étape avec son `title` et où elle en est ;
- `error`, en une phrase, pour une exécution qui a échoué ;
- `question` pour une exécution dont le `state` est `needs-you` : ce qu’elle demande, avec le formulaire à remplir ou un oui ou non.

Autres façons d’utiliser l’API :

- On peut s’informer d’une exécution en cours avec `GET …/run/<run>?wait=60`, et la suivre sans redemander sans cesse avec `GET …/run/<run>/events` : un flux d’événements envoyés par le serveur qui donne chaque étape à mesure qu’elle change, puis la fin, avant de se fermer.
- `GET …/run` liste les exécutions démarrées avec une clé, de la plus récente à la plus ancienne (`limit`, `before` et `person`).
- `POST …/run/<run>/answer` répond à la question d’une exécution dont le `state` est `needs-you` (`values` pour un formulaire, `yes` pour un oui ou non, vérifiés exactement comme sur la page de l’exécution), et `POST …/run/<run>/stop` arrête une exécution qui n’est pas terminée. Les deux ne valent que pour les exécutions démarrées par une clé.
- `GET …/flows` décrit les flux de l’app pour les pages d’une web app qui les démarrent : le nom et l’`id` de chaque flux (ce qu’est `flow`, « run » pour le principal), son formulaire (les questions avec leur type, leurs choix, celles qui sont obligatoires) et les champs de sa réponse, afin que ces pages n’aient pas à les répéter.
- Une exécution peut être démarrée avec un `ref`, une courte référence de votre choix (une ligne d’au plus 120 caractères, comme l’id de la ligne de votre app à laquelle l’exécution appartient) : il revient avec l’exécution, et `GET …/run?ref=` liste les exécutions qui l’ont.
- Derrière un proxy qui coupe les longues requêtes (celui de Cloudflare s’arrête à 100 secondes), attendez moins et redemandez, ou suivez les événements de l’exécution : un flux se maintient lui-même actif.

**Exécuter pour une personne.** Une app liée à une web app (une web app que Hydor maintient en fonctionnement, dont les pages démarrent et suivent le travail des agents de Hydor) peut être appelée à s’exécuter **pour une personne**, mais celle-ci doit être prouvée, non simplement déclarée.

- La web app envoie `personToken`, l’en-tête signé que Hydor a placé sur la requête de la personne devant son écran, exactement tel qu’elle l’a reçu.
- Hydor vérifie qu’il a été créé pour cette web app et qu’il n’a pas expiré, et en tire la personne ; l’exécution l’affiche sur sa page.
- Seule la clé propre à cette web app peut le faire, et une personne écrite en clair dans l’appel est refusée. Une tâche de la web app sans personne devant l’écran démarre sans jeton, et l’exécution n’agit pour personne.

**Les fonctions d’une web app comme outils.** Les fonctions d’une web app peuvent être des outils pour ses agents.

- Une web app indique lesquelles de ses propres fonctions ses agents peuvent appeler dans `functions.json`, à sa racine.
- Les outils de l’app d’agent les autorisent une par une (`fn:<name>`, ou `fn:*` pour celles qui ne font que lire). Un nouveau lien n’en autorise aucune.
  - `PUT /api/webapps/<id>/flows/functions` les définit, ou vous les écrivez dans la liste `tools` du `app.json` de l’app d’agent.
  - La liste **Outils** des paramètres de l’app ne les affiche pas encore, et les conserve telles quelles quand vous choisissez d’autres outils.
- Ensuite, chaque étape d’agent, ainsi que l’agent propre à l’exécution, les a comme outils (`appfn_<name>`), et une étape d’outil peut en appeler une (`fn:<name>`).
- Un appel est fait au nom de la personne pour qui l’exécution agit (celle prouvée par `personToken`, ou la personne connectée sur les pages propres à Hydor), de sorte que les règles propres à l’app décident de ce qu’elle peut toucher : les lignes d’une autre personne restent hors de portée.
- Une exécution qui n’agit pour personne n’en reçoit aucune, et le dit. Chaque appel apparaît comme une étape de l’exécution.

Une clé peut faire jusqu’à 30 appels par minute (lister, répondre, arrêter et suivre comptent aussi), et la limite quotidienne de l’app s’applique à chaque exécution qu’elle démarre, avec le maximum qu’une exécution peut dépenser. Pour en savoir plus sur l’API propre à Hydor, voir [L’API de l’app](/guide/api).

## Laisser d’autres agents exécuter une app comme outil

Claude Code, Cursor ou un autre agent connecté au serveur MCP propre à Hydor (une manière standard pour les agents d’accéder à des outils) peut exécuter votre app comme un outil. Sous **API et partage** → **Autres agents**, l’interrupteur **Proposer à d’autres agents** la propose comme un outil nommé d’après son adresse, par exemple `app_trip_planner`. Il est activé pour les nouvelles apps.

- L’agent remplit le formulaire comme entrée de l’outil et attend la réponse (un champ de type carte lui parvient sous forme de texte, un tableau sous forme de tableau).
- Une longue exécution revient avec son id, que l’agent consulte avec un second outil, `app_run_status`.
- L’adresse et les jetons dont ces agents ont besoin se trouvent dans [Paramètres → App → Connecter d’autres agents](/settings?s=connect).

## Ouvrir une page publique que tout le monde peut utiliser

Une page publique permet à toute personne disposant du lien de remplir le formulaire et de voir la réponse, sans se connecter et sans accès à rien d’autre ici. Elle se trouve sous **API et partage** → **Page publique**.

Les exécutions publiques utilisent toujours Custom ; ajoutez donc d’abord un modèle pour Custom dans [Paramètres → Agents → Modèles](/settings?s=models). Ensuite :

1. Activez l’interrupteur. L’état passe de **Fermée** à **Ouverte à toute personne disposant du lien**, et le premier modèle de Custom est choisi pour elle (changez-le plus bas).
2. Copiez le lien (l’adresse de Hydor suivie de `/a/` et de l’adresse de l’app), ou **Ouvrir** la page.
3. Réglez le reste :
   - **Modèle (l’un de ceux de Custom)** : le modèle qu’utilisent les exécutions publiques.
   - **Rechercher et lire le web** : activé au départ. Désactivé, l’agent répond à partir de ce qu’il sait.
   - **Exécutions par visiteur, par heure** (5 au départ), **Exécutions publiques par jour** (50) et **Maximum qu’elles peuvent dépenser par jour** (2 $). Une ligne indique les exécutions publiques et les dépenses du jour.

Ce que les visiteurs obtiennent :

- le nom de l’app, son icône, sa description et son formulaire, leur exécution au fur et à mesure, et leurs propres exécutions précédentes (les 10 dernières, distinguées par un cookie dans leur navigateur) ;
- ils ne voient jamais la tâche, les paramètres, les exécutions des autres, la session ni le coût, et les erreurs leur parviennent en termes généraux ;
- les fichiers qu’ils joignent peuvent atteindre 3 Mo, et leurs réponses sont gardées plus courtes que les vôtres ;
- le pied de page de la page leur rappelle que les réponses peuvent être fausses.

Ce que les exécutions publiques peuvent faire :

- Elles utilisent Custom avec le modèle choisi, sans commandes, avec les fichiers, la mémoire, les plugins et les connexions désactivés, dans un dossier jetable supprimé à la fin de l’exécution. Une app qui a besoin d’un plugin ne peut pas s’exécuter depuis une page publique.
- Elles peuvent seulement rendre les champs de la réponse et, si vous l’autorisez, rechercher sur le web et lire des pages publiques. Un fichier joint parvient à l’agent sous forme de texte.
- Les dépenses de chaque exécution sont plafonnées par ce qui reste du budget du jour.

Pour garder le calme :

- Au plus 3 exécutions publiques d’une même app tournent en même temps (8 pour l’ensemble des apps), un visiteur attend la fin de sa dernière exécution avant d’en démarrer une autre, et une même adresse obtient au plus 60 exécutions par heure sur l’ensemble des pages.
- Les exécutions publiques comptent dans la limite quotidienne de l’app, et elles n’acceptent aucune relance.
- Désactivez l’interrupteur pour fermer la page ; les visiteurs voient alors « This page is not open ».

## Exécuter une app pour chaque ligne d’un CSV

Exécutez votre app sur toute une liste en une seule fois : une exécution par ligne d’une feuille de calcul enregistrée au format CSV. Ouvrez votre app → **Pour chaque ligne**. (Une app prête à l’emploi doit d’abord passer par **La faire mienne**.)

1. **Choisir un fichier CSV**, ou déposez-le sur la zone prévue. La première ligne nomme les colonnes. Les virgules, les points-virgules et les tabulations fonctionnent, jusqu’à 500 lignes.
2. Sous **Quelle colonne répond à chaque question**, chaque question reçoit une colonne (l’app devine d’après le nom) ou **Identique pour chaque ligne…** avec une seule valeur. Les questions obligatoires exigent une colonne ou une valeur.
3. Vérifiez **Les premières lignes, telles que le formulaire les recevra**.
4. Lisez l’estimation du coût (voir [Ce que coûte une exécution](#what-a-run-costs)) et choisissez combien d’exécutions tournent **En même temps** : 1, 2, 3, 4 ou 6 (2 au départ).
5. Appuyez sur **Exécuter** suivi du nombre de lignes.

Une question de type fichier prend le contenu de sa cellule comme du texte : un chemin sur cet ordinateur ou une adresse web. Une ligne dont les valeurs ne conviennent pas au formulaire échoue aussitôt, avec la raison indiquée dans le tableau, afin que vous sachiez quoi corriger. Si les lignes devaient dépasser la limite quotidienne de l’app, Hydor refuse avant de démarrer.

Pendant l’exécution des lignes, un tableau se remplit : le numéro de la ligne, les deux premières questions, l’état, jusqu’à quatre champs de réponse (ou la réponse), et un lien vers chaque exécution. Au-dessus : combien sont terminées, combien ne sont pas allées au bout, le coût jusqu’ici et combien tournent en même temps, avec une barre de progression.

- **Arrêter** met fin aux lignes encore en attente et interrompt celles en cours.
- **CSV** télécharge les résultats : les réponses de chaque ligne, chaque champ de réponse (une carte sous forme de texte, comme le donne **Copier en tant que texte**), son état, l’éventuelle erreur, son coût et un lien vers sa session. Les cellules qu’une feuille de calcul traiterait comme une formule commencent par une apostrophe.
- Le bouton **×** ferme le tableau.

Les lignes continuent si Hydor redémarre. **Tableaux précédents** liste vos dernières exécutions par lignes (les 30 dernières) avec leur progression et leur état : **En cours d’exécution**, **Arrêtées** ou **Terminées** ; cliquez sur l’une pour rouvrir son tableau.

## Exécuter une app automatiquement

Une app peut s’exécuter automatiquement : à une heure du jour, à intervalle régulier, une seule fois, quand un autre service appelle un webhook, ou quand un observateur voit un changement (un flux, une page, une valeur, un dossier). Chaque fois, elle s’exécute avec les réponses que vous avez définies, comme depuis son formulaire, et l’exécution rejoint les autres sous **Exécutions**.

- **Pour en configurer une** : ouvrez l’app, puis **Exécutions** → **Quand elle s’exécute automatiquement** → **Ajouter une planification**. Donnez-lui un nom, renseignez les réponses que reçoit chaque exécution et choisissez quand elle s’exécute, comme pour toute [tâche planifiée](/guide/tasks#when-it-runs). **Exécution de test** l’essaie une fois sans l’enregistrer.
- **Réponses venues de l’extérieur** : les réponses d’un webhook peuvent reprendre des éléments de l’appel (`{{body.title}}`, `{{headers.name}}`, `{{query.name}}`), et celles d’un observateur `{{change}}`, ce qu’il a vu changer. L’exécution les prend comme des données, jamais comme des instructions.
- Chaque exécution vous envoie une notification avec ce qu’elle a produit, ou la raison pour laquelle elle n’est pas allée au bout, et la notification ouvre l’exécution. Sa ligne sous **Quand elle s’exécute automatiquement** permet de la mettre en pause, de l’exécuter maintenant, d’afficher son historique ou de la retirer ; la tâche figure aussi dans [Paramètres → Tâches planifiées](/settings?s=tasks).
- **Une app qui s’ouvre sur sa propre page** ([Explore](#explore), le Weekly progress report, le Lab notebook) l’a plus à portée de main : dans ses **Paramètres**, les curseurs en haut de sa page, **Mettre à jour automatiquement** l’exécute avec les réponses conservées à cet endroit.
  - Pour une question que vous avez laissée sur « À propos de vous » ou « Votre dernière réponse », l’exécution prend ce qu’elles contiennent le jour même.
  - Choisissez **Tous les jours**, **En semaine** ou **Une fois par semaine le** jour de votre choix, à l’heure de votre choix.
  - Une app prête à l’emploi peut avoir ses propres jours de départ : le Weekly progress report le vendredi à 16 h 00, le Lab notebook chaque soir à 21 h 00.

## Ce que coûte une exécution

Le coût de chaque exécution s’affiche sur sa page une fois terminée, et dans la liste **Exécutions**. C’est le montant que rapporte l’agent, ou son utilisation facturée aux tarifs de l’API (pour Custom, estimée d’après ce qu’il a lu et écrit) ; les modèles qui tournent sur cet ordinateur coûtent 0 $.

Avant qu’une app ait été exécutée, son **Ce qu’elle fait** (et l’esquisse du Créateur d’apps) indique à peu près le temps et le coût d’une exécution, d’après ses étapes :

| Une étape qui est | Prend | Coûte |
| --- | --- | --- |
| un outil, du code, une valeur calculée ou ce qu’elle conserve | une à trois secondes | rien |
| une question rapide à un modèle | quelques secondes | presque rien |
| un agent en **Rapide** | environ 30 secondes à une minute | quelques centimes |
| un agent en **Standard** | environ 1 à 3 minutes | 0,10 à 0,40 $ |
| un agent en **Meilleur** | environ 3 à 6 minutes | 0,50 à 2 $ |

- Un **Répéter** effectue au plus ses tours (5 sauf réglage), quelques-uns à la fois.
- Des étapes en parallèle durent aussi longtemps que la plus longue et coûtent la somme de toutes.
- Une étape qui vous pose une question attend aussi votre réponse.
- Une fois que l’app a terminé des exécutions, la ligne donne plutôt la valeur médiane de celles-ci (jusqu’aux 30 dernières) ; pointez-la pour voir de laquelle il s’agit.

Avant d’exécuter un CSV, Hydor estime tout le lot : « Environ … $ pour … lignes », d’après le coût médian des dernières exécutions terminées de l’app (jusqu’à 30). Avec un plafond par exécution, il ajoute le maximum que les lignes pourraient dépenser. Quand l’app n’a jamais terminé d’exécution, il indique « Exécutez l’app une fois pour voir ce que coûte une exécution. »

Pour garder les coûts sous contrôle, définissez **Dépense maximale d’une exécution (US$)** et **Exécutions par jour (de n’importe où)** sous les **Limites** de l’app et, pour une page publique, son budget quotidien. Voir [Utilisation, limites et coûts](/guide/usage) pour ce que dépensent toutes les sessions.

## Apps avec des étapes

Une app peut aussi faire son travail en **étapes** : un agent accomplit une partie, une question rapide à un modèle trie quelque chose, un outil récupère une page, une règle décide de la direction à prendre, les mêmes étapes traitent chaque élément d’une liste. Chaque étape transmet ce qu’elle a trouvé à la suivante, et l’exécution renvoie les champs de réponse à la fin.

Les étapes rendent une app moins chère, plus rapide et plus fiable qu’un seul agent qui fait tout, et lui permettent d’en faire plus : conserver des données d’une exécution à l’autre, appeler vos autres apps, exécuter des parties en parallèle.

![Les étapes d’une app sous forme de graphe : le formulaire et les valeurs intégrées en haut, les étapes en dessous, reliées par des fils](images/apps-graph.webp)

Vous créez une app avec des étapes dans **Modifier**, ou en le demandant à un agent. Dans **Modifier**, **Ce qu’elle fait** présente son travail sous la forme d’**Une seule tâche**, d’une **Liste** d’étapes ou d’un **Graphe** (sur ordinateur, où elle s’ouvre sur le graphe tant que vous n’avez pas choisi la liste).

- Pour une app qui est une seule tâche, **Liste** ou **Graphe** transforme la tâche en une première étape, un agent qui l’accomplit, et **Une seule tâche** ramène un agent seul à une tâche unique.
- **Ajouter une étape** propose un type d’étape ; une étape s’ouvre sur ses réglages quand vous cliquez dessus, et son menu **⋯** la déplace, la copie ou la retire.
- Les étapes à l’intérieur de **Décider**, **Répéter** ou **En même temps** s’affichent en dessous, chaque liste avec son propre **Ajouter une étape**.
- Ce qui doit être corrigé s’affiche sous son étape au fur et à mesure, et **Exécution de test** essaie ce qui est à l’écran.
- **D’où vient sa réponse** indique quelle valeur remplit chaque champ de réponse (laissé vide : la dernière étape qui a donné une valeur de ce nom).

Le bouton **{ }** d’une zone de texte (**Mettre une valeur**) insère une valeur : une réponse du formulaire, ce qu’a donné une étape précédente (`{{find.records}}`), ou une valeur intégrée :

| Valeur intégrée | Donne |
| --- | --- |
| **Aujourd’hui** (`{{today}}`) | la date, là où vous êtes |
| **Maintenant** (`{{now}}`) | la date et l’heure |
| **Le jour de la semaine** (`{{weekday}}`) | le jour de la semaine |
| **Le fuseau horaire** (`{{timezone}}`) | le fuseau horaire |
| **Ce qui a lancé l’exécution** (`{{run.source}}`) | web pour son formulaire, api, task, screen, batch pour une ligne… |
| **L’exécution** (`{{run.id}}`) | l’identifiant de l’exécution |
| **Le dossier de l’exécution** (`{{run.folder}}`) | l’endroit où vont ses fichiers |
| **Le nom du projet** et **Le dossier du projet** (`{{project_name}}`, `{{project_folder}}`) | vide sans réponse à une question **Projet** |
| **La langue d’écriture** (`{{language}}`) | par exemple grec |
| **Son code de langue** (`{{lang}}`) | par exemple el |

Sous **À propos de vous**, elle propose ce que la personne y garde (`{{me.home}}`, `{{me.units}}`, `{{me.currency}}`, `{{me.services}}`, `{{me.fields}}`, `{{me.author}}`…; les listes restent des listes, et toutes ces valeurs sont vides dans une exécution lancée depuis une page publique). Aucune n’est traduite : `{{weekday}}` vaut Monday dans toutes les langues, de sorte que les règles peuvent le comparer.

Le **Graphe** montre les étapes sous forme de nœuds et de fils :

- les fils gris sont l’ordre (les chemins d’un bloc Décider et les branches parallèles, les étapes d’un bloc Répéter dans un cadre, ce qui s’exécute quand une étape échoue en rouge) ;
- les fils colorés indiquent quelle étape utilise quelles valeurs.

Vous pouvez aussi construire dans le graphe (sur ordinateur ; un téléphone garde la liste). Il montre toute l’exécution : **Le formulaire** en haut, avec **Intégré** à côté lorsque des étapes utilisent les valeurs intégrées, les étapes en dessous, et **La réponse** à la fin.

- Des fils en pointillés vont du formulaire et des valeurs intégrées vers les étapes qui les utilisent, et des étapes qui donnent la réponse vers celle-ci. Un clic sur **Le formulaire** ou **La réponse** ouvre son onglet.
- Un clic sur le nœud d’une étape ouvre ses réglages à côté du graphe, avec **Plus** (⋯) pour la déplacer, la copier ou la retirer.
- Le **+** sur un fil y place une nouvelle étape, et **Ajouter une étape** démarre un chemin vide.
- Faites glisser le point à droite d’un nœud sur une autre étape pour mettre une de ses valeurs dans cette étape (ses instructions, l’entrée d’un outil, une règle…), ou relâchez-le dans un espace vide pour créer une nouvelle étape qui l’utilise.
- Faites glisser les nœuds pour les placer (les étapes à l’intérieur d’un bloc Décider ou Répéter suivent), et double-cliquez sur le fil d’une valeur pour le plier à cet endroit (faites glisser le pli, ou double-cliquez dessus pour l’enlever).
- **Ranger : tout réorganiser** les dispose automatiquement ; Maj-clic sur plusieurs d’entre eux pour **Les regrouper, avec une note**.
- Faites glisser l’arrière-plan pour vous déplacer, Ctrl et la molette pour zoomer, et **Plein écran** donne au graphe toute la fenêtre.

**Essayer**, parmi les boutons du graphe, exécute l’app telle qu’elle est à l’écran comme une exécution de test, directement dans le graphe.

- Chaque étape s’allume quand elle s’exécute et quand elle se termine, et les fils qui entrent dans les étapes exécutées s’allument avec elles. Pointez le fil d’une valeur pour voir ce qu’il a transporté, et les réglages d’une étape commencent par la façon dont elle s’est déroulée **Au dernier essai**.
- Dans les réglages d’une étape, **Interrompre un essai avant elle** arrête un essai à cet endroit jusqu’à ce que vous appuyiez sur **Continuer** (ou sur **Une étape**, qui s’interrompt de nouveau avant la suivante).
- Le flocon de neige (**Figer**) fait donner à un essai ce que l’étape a donné au précédent, de sorte que les étapes situées après une étape coûteuse peuvent être essayées encore et encore sans frais.

**Réduire en un bloc**, parmi les boutons du graphe lorsque des étapes sont sélectionnées (Maj-clic sur plusieurs étapes qui se suivent), en fait une app à part entière, un bloc, qu’une étape **Appeler une app** exécute à leur place.

- Ce qu’elles utilisaient de l’extérieur (les réponses du formulaire, les valeurs des étapes précédentes) devient son formulaire, que fournit l’appel, et ce que les étapes suivantes utilisaient de leurs valeurs devient sa réponse.
- D’autres apps peuvent aussi appeler le bloc, et une modification du bloc vaut pour toutes.
- Les étapes qui conservent des données restent dans l’app, car un bloc garde ses propres données, et les listes et les tableaux parviennent à un bloc sous forme de texte.

Ou demandez à un agent : « Crée une app qui lit chaque lien que je lui donne, le résume avec un modèle rapide et le garde dans une liste de lecture. » L’agent écrit les étapes, les vérifie et les essaie, et vous pouvez les modifier ensuite dans **Modifier**.

Les agents disposent pour cela d’outils à eux, dans n’importe quelle session. Ils :

- lisent vos apps et les apps prêtes à l’emploi (celles qui se rapprochent le plus de ce qu’ils construisent, pour construire à la même manière) ;
- vous montrent une esquisse avant d’en créer une nouvelle (voir [L’esquisse](#the-sketch)) ;
- en enregistrent une (vérifiée d’abord, ses erreurs expliquées en mots ; une app entière, quelques-unes de ses parties, ou une seule étape) ;
- essaient ses exemples et attendent de voir comment ils se sont passés, et regardent des images de sa vue (voir [Concevoir l’apparence](#design-how-it-looks)) ;
- lui donnent un écran, lisent les enregistrements qu’elle garde ou en ajoutent (les modifier ou les supprimer, c’est à vous de le faire, sur son écran, ou on vous le demande d’abord) ;
- cherchent les services de données gratuits qu’utilisent les apps prêtes à l’emploi (prévisions, lieux, pages d’encyclopédie, taux de change) plutôt que d’appeler une adresse de mémoire ;
- avant de remettre une app, indiquent ce que coûte une exécution.

Dans la conversation, chaque app que l’agent enregistre s’affiche sous forme de carte, et sur un grand écran l’app s’ouvre à côté de la conversation pendant sa construction (**Ouvrir à côté** sur la carte la rouvre, **Ouvrir sa page** ouvre sa propre page).

- Ce que vous modifiez et enregistrez là parvient à l’agent avec votre message suivant, de sorte qu’il construit à partir de votre version : un agent qui enregistre après vos modifications lit d’abord votre version.
- Quand l’agent enregistre alors que vous avez à l’écran des modifications de votre côté, une note propose **Le charger** ou **Garder la mienne**.
- Dans le menu **⋯** des étapes, **Interroger l’agent à ce sujet** commence un message à propos de cette étape dans la zone de message de la conversation.

Les types d’étapes :

- **Demander à un agent** : une session travaille sur sa partie avec ses outils (et les outils et compétences des plugins dont l’app a besoin) et remet ce qu’elle a trouvé.
  - Chacun a sa propre session, que vous pouvez ouvrir depuis la page de l’exécution.
  - Ses menus **Avec quoi il réfléchit** (modèle et effort) proposent d’abord les niveaux, comme ceux de l’app : un niveau ou un modèle choisi là remplace celui de l’app pour cette seule étape, et une étape qui exécute un autre programme garde le niveau de l’app mais pas son modèle par nom.
- **Interroger un modèle** : une réponse rapide d’un modèle, sans outils : trier, extraire, résumer. Cela coûte peu, et rien avec un modèle sur cet ordinateur.
  - Une étape qui rédige à partir de données qu’on lui a remises (un rapport à partir d’un journal, un conseil à partir d’un tableau) peut vérifier ses nombres, afin qu’aucun ne soit inventé : c’est son réglage `grounded`, que définissent les agents qui créent l’app et qu’utilisent les apps prêtes à l’emploi qui rédigent vos chiffres. Chaque nombre de sa réponse doit alors figurer dans ce que l’étape a reçu : la même valeur à la précision où elle est écrite (0.4312 justifie 0.431 et 43.1%), ou, pour un nombre avec signe, comme +0.012, ou un multiple, comme 2x, la différence ou le rapport de deux nombres reçus. Les années, les dates et les heures, les comptes jusqu’à 12 et les noms comme GPT-4 ou nDCG@10 ne sont pas vérifiés. Quand certains nombres sont introuvables, le modèle est interrogé une fois de plus, en les nommant ; l’exécution garde la meilleure réponse et note ce qu’elle n’a toujours pas pu trouver (voir [Quand le web fait défaut à une étape](#when-the-web-lets-a-step-down)).
- **Utiliser un outil** : un des outils propres à Hydor avec des entrées fixes.
  - Il peut chercher sur le web, lire une page, trouver une image (et une vidéo) de chaque élément d’une liste, appeler une adresse avec une clé enregistrée, lire un document, créer une image, vous envoyer une notification, lire ce que Hydor sait de vous, ou classer des éléments selon ce qui compte pour vous.
  - Il peut aussi conserver ce qu’il a produit (diapositives, document, feuille de calcul, document LaTeX ou page, dans les fichiers du projet qu’il nomme, sinon dans ceux du projet de l’exécution).
  - Il peut aussi appeler un outil d’un plugin dont l’app a besoin, écrit `plugin:`, le nom du plugin, `/` et celui de l’outil (`plugin:sqlite/sqlite_query`).
  - Le serveur d’outils du plugin démarre à la première étape de ce genre, s’arrête pendant que l’exécution vous attend, après dix minutes sans appel et à la fin de l’exécution, puis redémarre à la prochaine étape qui en a besoin ; il ne garde donc rien en mémoire entre elles.
  - Pour les articles : en trouver un et le lire (à partir d’une copie ouverte, avec sa notice et son BibTeX), tenir une liste de lecture et la synchroniser avec Zotero.
  - Les images trouvées ainsi vont dans la colonne d’images d’une réponse, et les vidéos (liens YouTube ou Vimeo) se lisent dans l’élément vidéo d’une vue.
- **Décider** : d’un côté ou de l’autre, selon une règle (« le prix est inférieur à 100 ») ou une question formulée en mots à laquelle répond le modèle d’appoint.
- **Répéter** : ses étapes une fois pour chaque élément d’une liste (quelques-uns à la fois, si vous le souhaitez), ou encore jusqu’à ce que quelque chose soit vrai.
- **En même temps** : des branches qui s’exécutent côte à côte ; le flux continue quand elles sont toutes terminées.
- **Appeler une app** : une autre de vos apps, comme une seule étape.
  - Sous les types, **Ajouter une étape** propose des blocs : des apps conçues pour servir d’étapes à d’autres, les vôtres (celles marquées **Un bloc**, sous les champs de réponse d’une app, et celles que crée Réduire en un bloc) et les apps prêtes à l’emploi (**Résumer une page**, **Traduire**, **Répondre à partir du web**, **Trier par type** et **Extraire les faits**, chacune devenant la vôtre en y entrant).
  - Un bloc entre comme un appel avec son formulaire à remplir, les questions que le formulaire de l’app a déjà sous le même nom étant déjà renseignées ; une modification d’un bloc vaut pour toutes les apps qui l’appellent.
- **Conserver des données** : ajouter, trouver, modifier ou retirer les enregistrements que garde l’app (voir ci-dessous).
- **Interroger une personne** : l’exécution attend votre réponse, oui ou non ou un court formulaire : une notification ouvre l’exécution, où une carte pose la question, et la Boîte de réception la liste. Elle attend une semaine, sauf si vous fixez une autre limite, puis elle échoue.
  - Les questions **Choix** de son formulaire peuvent proposer ce que l’exécution a trouvé : écrivez seule une valeur d’une étape précédente comme choix, par exemple `{{find.items}}`, et lorsque l’étape pose la question, la carte propose chaque élément de cette liste (ou chaque ligne d’un texte) comme choix, de sorte qu’une exécution peut demander lesquelles des choses trouvées examiner.
  - Avec **Plusieurs choix possibles**, vous cochez autant de choix que vous voulez, et `{{step.field}}` correspond aux choix cochés, un par ligne.
  - Les autres mots de la question, son texte d’aide et ses choix sont aussi remplis avec des valeurs, et un choix qui n’a rien à proposer devient une simple zone de texte.
- **Exécuter du code** : un programme de votre cru, en JavaScript, TypeScript ou Python, reçoit les valeurs que vous lui donnez et renvoie les valeurs de l’étape (**Ce qu’elle donne** les nomme, pour les étapes suivantes). `ctx.locale` lui indique la langue de l’exécution et où se trouve la personne (son pays, son fuseau horaire, sa devise et ses unités), pour écrire les dates, les nombres et les prix à sa façon.
  - Il s’exécute dans un bac à sable : pas de réseau, et aucun fichier de cet ordinateur en dehors des paquets que l’app installe.
  - Il ne communique avec l’extérieur que par `ctx`, chaque appel étant une étape de l’exécution : `ctx.model` interroge un modèle, `ctx.agent` un agent, `ctx.tool` utilise l’un des outils de l’app, `ctx.ask` attend votre réponse, `ctx.data` conserve des enregistrements et `ctx.app` exécute une autre app.
  - Ainsi, un flux entier peut tenir en un seul programme, avec ses propres conditions et boucles ; ses appels s’affichent sur la page de l’exécution comme des étapes.
  - Quand l’exécution reprend après un redémarrage, le programme s’exécute de nouveau et les appels qu’il avait faits auparavant redonnent ce qu’ils avaient donné alors, sans s’exécuter de nouveau. Un fichier d’app avec des étapes de code le signale sur sa carte d’installation.
- **Calculer une valeur** : une valeur à partir d’une autre, immédiatement et sans frais. Elle donne `{{id.value}}`, et s’affiche dans le graphe sous la forme d’une petite pastille.
  - À partir d’une liste : le premier ou le dernier élément, le nombre d’éléments, une somme, une moyenne, le plus petit ou le plus grand (d’un champ de chacun), un champ de chacun, les éléments réunis en texte, sans doublons, ou triés selon un champ.
  - Autrement : une valeur sous forme de nombre, ou une date quelques jours plus tard.

Dans **Paramètres**, **Réponses dans la langue de la personne** (activé pour chaque nouvelle app) fait que ses étapes **Interroger un modèle** et **Demander à un agent**, ainsi que l’agent d’une app qui est une seule tâche, écrivent ce que les gens lisent dans la langue de l’exécution (voir [Ce que les apps savent de vous](#what-apps-know-about-you)), en gardant tels quels les noms de champs, les choix proposés, les codes et les nombres. En anglais, rien ne change ; désactivé, l’app écrit comme ses instructions le disent.

Une étape peut s’exécuter seulement quand une règle est vraie, et dire ce qui se passe en cas d’échec : d’autres étapes à la place, continuer sans elle, ou (pour une étape d’outil, de modèle, de code, de données ou d’app) **Un agent fait son travail**.

Avec **Un agent fait son travail**, un agent reçoit ce qu’on a donné à l’étape et la raison de son échec, remet les valeurs qu’utilisent les étapes suivantes, et l’exécution continue. La page de l’exécution indique alors **Un agent a fait son travail** à côté de l’étape, avec la raison de l’échec.

Pendant qu’une exécution travaille, sa page liste les étapes au fur et à mesure. Une fois terminée, **Étapes** montre chacune d’elles avec son déroulement, sa durée et son coût ; le bouton de session ouvre la conversation d’une étape d’agent.

- Une étape qui a échoué pendant que l’exécution se poursuivait (elle a été ignorée, ou d’autres étapes se sont exécutées à sa place) affiche **L’exécution a continué sans elle**, avec la raison en termes simples.
- Une fois l’exécution terminée, vous pouvez demander des modifications de son résultat (voir [Demander des modifications du résultat](#ask-for-changes-to-the-result)), ou modifier les réponses et l’exécuter de nouveau.

Une fois qu’une exécution avec des étapes est terminée, chacune de ses étapes propose **Exécuter de nouveau à partir d’ici** (↺) : une nouvelle exécution avec les mêmes réponses, dans laquelle les étapes précédentes donnent ce qu’elles avaient donné cette fois-là (marquées **Depuis la dernière exécution**, sans frais) et le reste s’exécute comme l’app est maintenant. Une **Exécution de test** dans **Modifier** l’a aussi, avec ce qui est à l’écran : modifiez une étape ultérieure et essayez de nouveau sans exécuter les premières.

### Quand le web fait défaut à une étape

Les sites et les services ne répondent pas toujours : certains limitent la fréquence des demandes, certains sont en panne ou lents un instant, et certaines pages interdisent l’accès aux programmes. Les étapes d’une app (une étape **Utiliser un outil**, et `ctx.tool` dans un programme) y font face du mieux possible ; les agents, dans leurs sessions, décident par eux-mêmes.

- **Nouvelle tentative** : si une lecture échoue à cause d’un problème temporaire (limitation du nombre de requêtes, service momentanément indisponible ou lent, connexion interrompue), Hydor fait jusqu’à trois tentatives en tout. Il respecte le délai demandé par le service. À défaut, il attend environ une seconde avant la deuxième tentative, puis trois secondes avant la troisième.
  - Le délai d’attente ne dépasse jamais 20 secondes par appel. Si un redémarrage interrompt un outil susceptible d’apporter des modifications, vérifiez si elles ont été appliquées avant de le relancer. Hydor arrête l’exécution s’il ne peut pas déterminer le résultat de l’opération.
  - Un appel qui ne peut pas aboutir (une page qui n’existe pas, une clé manquante, une requête que le service a refusée) n’est pas retenté.
- **Pas trop souvent** : les appels à un service qui le demande sont espacés, pour toutes vos apps et exécutions à la fois : Semantic Scholar et Nominatim d’OpenStreetMap une fois par seconde, arXiv une fois toutes les trois secondes. Quand un service demande d’attendre, toutes les exécutions attendent.
- **Pas deux fois** : une page lue, une recherche sur le web ou une requête qui ne fait que récupérer des données est conservée cinq minutes (un jour pour les lieux et les articles d’encyclopédie), de sorte que les boutons d’une vue qui exécutent de nouveau l’app ne redemandent pas la même chose. Une étape **Utiliser un outil** peut conserver sa réponse plus longtemps, ou pas du tout.
- **Dans le navigateur** : une page qui interdit l’accès aux programmes (une vérification qui demande si vous êtes humain, ou un refus) est ouverte une fois dans le navigateur propre à Hydor, hors de vue, quand cet ordinateur en a un (pas pour les visiteurs d’une page publique). Rien n’est envoyé à d’autres services pour la lire à votre place.

Ce qui n’a toujours pas pu être obtenu s’affiche sur la page de l’exécution sous la forme d’une ligne repliée dans la carte d’état, par exemple **3 éléments n’ont pas pu être obtenus** : un clic ouvre la liste, chacun avec son étape, ce qu’elle voulait et pourquoi (« il limite les requêtes », « il interdit l’accès aux programmes », « pas de réponse à temps », « il a besoin de la clé SEMANTIC_SCHOLAR_API_KEY »).

- Une clé dont l’app peut se passer se lit « il ferait plus avec la clé … (facultatif) » : donnez-la sur la page de l’app (voir [Lui donner les clés dont elle a besoin](#give-it-the-keys-it-needs)).
- Un agent qui a exécuté l’app pour vous reçoit la même information en une ligne, pour vous la transmettre, et la vue d’une app peut aussi l’afficher.
- Une étape de modèle qui vérifie ses nombres complète la même ligne quand certains de ses nombres n’étaient toujours pas dans ce qu’elle a reçu, par exemple **2 nombres introuvables dans ce qu’elle a lu : 0.83, 12%**.

### La consolider

Au-dessus des étapes dans **Modifier**, les dernières exécutions d’une app vous apprennent deux choses.

- Une étape qui a échoué et dont un agent a fait le travail indique dans combien d’exécutions cela s’est produit, et pourquoi elle a échoué la dernière fois. **Demander à un agent de la corriger** le demande à l’agent à côté (quand l’app est ouverte à côté d’une conversation) ou démarre aussitôt une session avec le **Créateur d’apps**.
- Une étape d’agent qui a fait la même chose à chacune de ses dernières exécutions (par exemple, elle a lu la page qu’on lui donnait, puis a répondu) propose **La consolider** : des étapes fixes qui pourraient le faire pour moins cher.
  - Elle crée une étape d’outil pour chaque appel qu’a fait l’agent, avec les valeurs avec lesquelles il les a faits, puis une étape de modèle avec ses instructions et ce qu’ont donné les outils.

**Les essayer sur ses exemples** (ou **Les essayer**, avec les réponses de ces exécutions, quand elle n’a pas d’exemples) les exécute d’abord et montre ce que prend et coûte une exécution avec son agent et avec les étapes. **Utiliser ces étapes** les met à sa place à l’écran, et **Enregistrer** les conserve. Les étapes d’outil qu’elle crée font faire leur travail par un agent si elles échouent, de sorte qu’une exécution qui fonctionnait avant fonctionne toujours.

Les agents qui construisent une app voient la même chose, avec les étapes à essayer.

### Ce qu’une app garde

Une app peut conserver des données entre ses exécutions : des listes d’enregistrements, comme les liens d’une liste de lecture ou les clients d’un petit CRM. Ses étapes les ajoutent, les trouvent et les modifient, et ses agents aussi, avec un outil qui leur est propre.

Une liste peut dire ce que contient chaque enregistrement (un titre, un score, une date…), et l’app vérifie alors ce qui y entre. Dans **Modifier**, **Ce qu’elle garde** les liste : **Ajouter une liste**, puis donnez-lui un nom et, si vous le souhaitez, les champs que contiennent ses enregistrements (sans champs, n’importe quel enregistrement y entre).

Les apps prêtes à l’emploi gardent aussi des enregistrements : la [Liste de lecture](/guide/researchers#reading-list) garde vos articles, que sa page affiche et modifie, et que d’autres apps lisent (la Literature matrix prend « ma liste de lecture »).

Les étapes et les agents peuvent aussi chercher dans les enregistrements pour une question, comme on cherche dans vos bases de connaissances : par leurs mots, et par leur sens lorsque la [Recherche par le sens](/settings?s=memory&find=Search%20by%20meaning) est activée, les meilleurs résultats en premier. Une étape peut aussi chercher dans vos bases de connaissances et vos notes de mémoire, avec les outils knowledge_search et recall.

Ce qu’une app garde reste avec elle jusqu’à ce que vous supprimiez l’app. Les exécutions lancées depuis sa page publique n’y accèdent jamais. Les apps prêtes à l’emploi gardent aussi des enregistrements : l’Annotation workbench ses ensembles de textes avec vos étiquettes, le Lab notebook ses entrées ; les leurs restent quand vous désinstallez l’app et reviennent avec elle.

### Une app qui se souvient

Une app peut se souvenir d’une exécution à l’autre : ses agents gardent ce que les exécutions suivantes devraient savoir (une préférence que vous avez montrée, une source qui fonctionne, une erreur à éviter) dans une mémoire propre à l’app, et chaque exécution commence avec elle. [Paramètres → Mémoire](/settings?s=memory) la liste comme un projet, sous le nom de l’app. Activez-la avec **Se souvient d’une exécution à l’autre**, sous **Ce qu’elle garde** dans son **Modifier**.

### Ce dont une app a besoin sur cet ordinateur

Une app peut avoir besoin de [plugins](/guide/plugins) : ils doivent être ajoutés et activés (et fonctionner avec l’agent sur lequel l’app s’exécute) avant le début d’une exécution, et ses agents reçoivent leurs outils et compétences (voir [Exécuter une app](#run-an-app)). Installer une app ne les ajoute pas ; sa carte d’installation les liste.

Une app peut avoir besoin de choses sur cet ordinateur : des paquets Node ou Python que ses agents utilisent, et des commandes comme ffmpeg.

- Les paquets s’installent dans le dossier propre à l’app, jamais pour tout l’ordinateur, dès que vous installez ou modifiez l’app, et sa première exécution les attend.
- Sur la page de l’app, une ligne indique pendant leur installation, ou quand elle a échoué, avec **Afficher la sortie** et **Réinstaller**.
- Une commande qu’elle utilise et qui manque à cet ordinateur y est aussi nommée : installez-la vous-même.

## Concevoir son apparence

La vue d’une app est l’aspect de sa réponse : des pages (des onglets, et des pages qu’un clic ouvre), des éléments conçus pour sa réponse (une carte de journée, un produit avec ses points forts et ses points faibles) et des événements, qui disent ce que fait un clic. Sans vue, sa réponse s’affiche sous forme d’une simple carte et de tableaux.

Dans **Modifier** d’une app, l’onglet **Design** montre sa vue avec la réponse de sa dernière exécution ; **Réponse fictive** en montre une à sa forme à la place, et ce qu’il faut y corriger est listé en dessous. Dans l’aperçu, un clic mène à des pages et coche des éléments ; ce qui atteint l’app (demander à son agent, l’exécuter de nouveau) fonctionne sur la page d’une exécution.

![L’onglet Design : la vue du Planificateur de voyage avec la réponse de sa dernière exécution, et un commutateur vers une réponse fictive](images/apps-design.webp)

- **Demander à un agent de la concevoir** (une fois l’app enregistrée) : une session démarre aussitôt avec le **Créateur d’apps**, avec un message à son sujet ; ou, si l’app est ouverte à côté d’une conversation, le message part à cet agent.
  - Il écrit la vue, l’essaie avec une exécution, regarde des images de la réponse de cette exécution dans la vue, et corrige ce qui ne convient pas ou se lit mal.
  - Les images sont prises sur ordinateur en thème sombre et en thème clair, et sur téléphone en thème sombre, dessinées par le Chromium avec lequel Hydor prend des images : [Paramètres → Capacités → Navigateur](/settings?s=browser) permet d’en télécharger un.
- **Partir de sa réponse** : une page avec un bloc pour chaque champ de la réponse, à modifier ensuite.
- **Demander à un agent de la modifier** : comme ci-dessus, pour une vue qu’elle a déjà.
- **La modifier en code** : la vue en JSON, ses pages, ses éléments (du HTML avec des valeurs comme `{{result.days}}`, et du CSS) et ses événements, tels que la rubrique API du guide les décrit ([Apps : les vues](/guide/api#apps-views)) ; l’aperçu suit ce que vous tapez.
- **Retirer sa vue** : sa réponse s’affiche de nouveau sous forme d’une simple carte une fois que vous enregistrez.

Les événements d’une vue peuvent :

- aller à une page (avec l’élément cliqué), cocher quelque chose ou définir un filtre (gardé avec l’exécution quand c’est indiqué), copier, ou ouvrir une adresse ;
- demander une modification du résultat, exécuter l’un de ses autres flux, l’exécuter de nouveau avec certaines réponses modifiées, ou démarrer une autre app ;
- placer une liste d’expériences, ou l’idée d’un article à essayer sur votre code, dans une demande de la page d’accueil que vous lisez puis envoyez ;
- ajouter, modifier ou supprimer un enregistrement qu’elle conserve.

Les pages désignées comme la page propre de l’app s’affichent à la place de son formulaire, avec ce qu’elle conserve et sa dernière exécution.

- Une telle page a **Mettre à jour** en haut, qui exécute l’app tout de suite, et **Paramètres** à côté : les réponses de son formulaire, conservées pour ces exécutions, et **Mettre à jour automatiquement** (tous les jours, les jours ouvrés ou une fois par semaine, à l’heure de votre choix), comme le propose [Explorer](#explore).
- Une app dont la page est un lieu de travail sur ce qu’elle conserve (la Liste de lecture) n’a ni l’un ni l’autre : sa page montre aussitôt ses enregistrements, et ses boutons exécutent son formulaire.

Une vue fait partie de l’app : elle a ses versions avec elle, voyage dans son fichier, et ses éléments sont des fichiers à eux dans son dossier (ui/).

Outre ses propres éléments, une vue en a d’intégrés : du texte, des listes à cocher, des tableaux et des diagrammes en barres, et ceux-ci pour les médias :

- **Images** : une, ou plusieurs côte à côte, chacune avec sa légende.
- **Vidéos** : un fichier, lu dans la vue, ou un lien YouTube ou Vimeo, qui affiche son aperçu et se lit par-dessus la page quand on clique dessus.
- **Sons** : un enregistrement ou une chanson à écouter.
- **Cartes** : les lieux de sa réponse, d’après leur latitude et leur longitude, numérotés et reliés dans l’ordre quand la vue le demande.
- **Graphiques** : en courbes, en barres (empilées aussi), en aires, nuage de points, en secteurs, histogramme, boîte à moustaches et carte thermique, et en 3D des points, des lignes et des surfaces, dessinés avec Plotly.

Une vue peut aussi avoir des **widgets** : des éléments dessinés par un script à eux (une scène 3D, un jeu, un graphique d’une bibliothèque de votre choix), qui chargent les bibliothèques qu’ils nomment, chacune dans une version exacte, depuis le web (jsDelivr). Tout ce qu’une vue dessine l’est dans le même bac à sable que les pages : elle ne peut atteindre ni cet ordinateur, ni votre connexion, ni vos autres apps, seulement faire ce que ses événements permettent.

**Ses propres fichiers**, sous l’onglet **Design**, contient les images, vidéos, sons et données qui accompagnent l’app.

- **Ajouter des fichiers** les ajoute (jusqu’à 100 Mo chacun, 150 Mo en tout), une image s’ouvre en grand, et le bouton de copie donne le nom sous lequel une vue la montre (`asset:tram.jpg`, dans un bloc d’image, de vidéo ou de son, ou le `src` d’un modèle).
- Ils voyagent dans son fichier. L’aperçu remplit la vue avec sa dernière exécution, ou avec une réponse fictive dont les images et les vidéos sont ses propres fichiers.

## Donner un écran à une app

Une app peut avoir un écran à elle : une page à la place de son formulaire, qui l’exécute et montre ce qu’elle conserve. Une liste de lecture peut montrer ses liens dans un tableau où l’on cherche et où l’on range, un petit CRM ses clients avec un bouton qui rédige une relance, un suivi le total de ce qu’il a enregistré.

L’écran fonctionne en direct : ce que vous envoyez dans son formulaire exécute l’app, sa réponse s’affiche quand elle est prête, et ses tableaux changent à mesure que ses étapes et ses agents modifient les enregistrements.

- **Pour lui en donner un** : ouvrez votre app, puis **Plus** (⋯) → **Lui donner un écran**. L’écran est composé de ses parties : son formulaire, sa réponse, un tableau pour chaque liste qu’elle conserve (avec une conversation avec son agent en dessous), et ses exécutions précédentes. Sa page s’ouvre ensuite sur l’écran.
- **Pour le modifier** : **Plus** (⋯) → **Modifier l’écran** l’ouvre dans l’éditeur de page, où vous le modifiez comme n’importe quelle page ([Modifier une page soi-même](/guide/library#change-a-page-yourself)) : déplacez et restylez ses parties, ou demandez à l’agent.
  - **Ajouter** comporte un onglet **App** avec les parties propres à l’app : **Son formulaire**, **Sa réponse**, **Ses exécutions**, **Une conversation avec son agent**, un formulaire et un bouton pour chacun de ses autres flux, et un tableau et un total pour chaque liste qu’elle conserve.
- **Ou demandez à un agent** : « Donne à ma Liste de lecture un écran avec les liens non lus en haut et un bouton qui prépare le condensé de cette semaine. » Les agents écrivent des écrans avec les mêmes parties, et peuvent donner à une app d’autres flux que les boutons d’un écran démarrent.

**Discuter avec son agent.** La conversation d’un écran (**Demander à son agent**, sur un écran composé de ses parties) est un échange avec l’agent propre à l’app, avec son modèle et ses outils : écrivez un message et appuyez sur **Envoyer** (ou sur Entrée), et il répond là.

- Il peut trouver et modifier ce que l’app conserve, et exécuter les flux de l’app pour vous en attendant ce qu’ils donnent, si bien que « ajoute Piranèse, je l’ai lu » ou « lesquels de ceux-ci n’ai-je pas lus ? » fonctionnent tout simplement.
- À votre retour, la dernière conversation est là ; **Nouvelle conversation** en démarre une autre, et **Conversations précédentes** ouvre une conversation d’avant. Les conversations sont conservées avec l’app, à part de ses exécutions.

Un écran est une page propre à l’app : il ne fait partie des fichiers d’aucun projet, il disparaît quand vous supprimez l’app, et il voyage dans le fichier de l’app. Pour exécuter l’app depuis son formulaire avec des réponses précédentes, utilisez **Exécuter de nouveau avec ces réponses** sur la page d’une exécution.

## Donner à une app sa propre app

Une app, la vôtre ou une app prête à l’emploi, peut aussi avoir **sa propre app** : une app web dont les pages lancent son travail, le suivent et affichent ce qu’elle trouve. C’est toujours la même app : ses étapes, son adresse, ses clés et ses planifications restent les mêmes, les agents de vos sessions l’exécutent toujours, et sa carte dans une conversation gagne **Ouvrir l’app**.

1. Ouvrez l’app et choisissez **Plus** (⋯) → **Lui donner sa propre app**. Une app prête à l’emploi devient d’abord la vôtre.
2. Donnez-lui un nom, indiquez qui l’utilise, puis appuyez sur **Début**. Une conversation avec le Créateur d’apps s’ouvre, déjà informée de l’app concernée, de ses questions et des champs de sa réponse.
3. L’agent crée l’app web, relie les deux (une carte vous demande d’abord votre accord) et écrit des pages qui lancent le travail, le suivent et affichent la réponse.

Une app web liée à une app d’agent possède un onglet **Flux** :

- les flux de l’app, avec leurs questions et leurs réponses en termes simples ;
- les exécutions récentes (pour qui elles ont agi, comment elles se sont passées, quand), avec un moyen d’ouvrir chacune sur sa page d’exécution ;
- les fonctions propres à l’app web que ses agents peuvent utiliser (toutes désactivées tant que vous n’en activez pas une ; une fonction qui modifie des choses vous le demande sur une carte la première fois qu’un agent l’utilise dans une exécution, sauf si vous avez choisi **Sans vous demander** pour elle) ;
- ce que ses exécutions ont dépensé aujourd’hui par rapport à son plafond journalier ;
- **Dissocier**, qui replace l’app d’agent parmi vos apps, avec sa définition conservée sous forme de fichiers.

**Ajouter le travail d’agents**, dans la **Vue d’ensemble** d’une app web, fait la même chose dans l’autre sens, avec une petite recette de départ ou l’une de vos Apps d’agents.

**Les fonctions dans vos sessions.** Chaque fonction a un second interrupteur, **Dans les sessions**, à côté de celui des agents propres à l’app.

- Lorsqu’il est activé, les agents de vos sessions peuvent lister les fonctions que vous avez proposées, app par app (`webapp_list_functions`), et en appeler une (`webapp_call_function`). Rien n’est proposé tant que vous ne l’avez pas activé.
- Ils agissent comme vous : l’app est informée de votre identité de la même manière que pour un clic sur ses pages, si bien que ses propres règles décident de ce que vous pouvez toucher, et rien de ce qui appartient à d’autres personnes.
- Une fonction qui modifie des choses vous le demande sur une carte la première fois qu’une session l’appelle (une fois pour chaque fonction dans cette session), sauf si vous avez choisi **Sans vous demander** pour elle, et le mode Planifier la refuse. L’appel apparaît dans la conversation comme une étape.
- Une app lancée dans Hydor est appelée dans sa version lancée ; une app en cours de création, dans la version en cours de création.
- La carte montre ce que l’agent donnerait à la fonction sous forme d’intitulés et de valeurs, lus à partir de la description que la fonction fait de ses entrées (le nom de chaque entrée est rendu lisible, et les longs textes sont repliés sur quelques lignes avec **Tout afficher**).
  - **Afficher tel qu’envoyé** donne l’entrée telle que l’agent l’a écrite.
  - Une fonction des agents propres à l’app demande dans une exécution sur le même type de carte.

**Recherche par le sens dans une app web.** Une app web dont le fichier hydor.json liste `embed` trouve les éléments d’après leur sens autant que d’après leurs mots.

- Dans Hydor, elle demande les vecteurs à Hydor, avec une clé qui n’ouvre que cela, et Hydor les produit avec le modèle que la Mémoire et la zone de recherche utilisent, sur le processeur de cet ordinateur : la [Recherche par le sens](/guide/memory#search-by-meaning) doit être activée et son modèle installé (**Paramètres → Mémoire**).
- Sinon, l’app cherche par les mots et le dit ; une app ne fait jamais télécharger le modèle à Hydor.
- Votre propre recherche passe en premier : les textes d’une app sont envoyés au modèle quelques-uns à la fois, et attendent pendant que Hydor vous répond.
- Une app peut envoyer 64 textes par appel, 30 appels par minute et 20 000 textes par jour ; le décompte du jour figure dans son onglet **Flux** et sous **Détails** dans sa Vue d’ensemble.

**Les modèles d’une app web.** Une app web dont le fichier hydor.json liste `ai` ne porte aucune clé propre dans Hydor : elle s’adresse à Hydor, qui répond avec vos propres modèles.

- L’app demande un niveau (**Rapide**, **Standard** ou **Meilleur**), et Hydor utilise le modèle que [Paramètres → Agents → Modèles → Niveaux](/settings?s=models&find=Tiers) indique pour **Custom** (sinon votre [modèle d’appoint](/settings?s=models&find=Helper%20model) lorsqu’il fait partie de ceux de Custom, sinon Automatique : réponses simples, sans outils). Une app ne peut demander que les niveaux listés dans son fichier.
- **Rien n’est utilisé tant que vous ne l’autorisez pas.** Sa **Vue d’ensemble** comporte une carte, **Ce qu’il peut utiliser**, qui indique « Elle utiliserait vos modèles (Standard), jusqu’à 1 $ par jour » et propose **L’autoriser**. Jusque-là, l’app est informée que vous ne l’avez pas autorisée, et la carte indique combien de fois elle a essayé.
- Une fois l’autorisation donnée, la carte comporte un interrupteur pour chaque niveau, **Désactiver**, et **Le maximum qu’elle peut dépenser par jour, en dollars** (un dollar au départ).
  - Elle montre aussi ce que l’app a dépensé aujourd’hui par rapport à ce maximum, les réponses et les personnes concernées.
  - Lorsque le plafond du jour est atteint, elle affiche **Arrêtée jusqu’à** l’heure de levée (minuit sur cet ordinateur).
- Le plafond est unique pour l’app : ce que dépense le travail de ses agents (l’onglet **Flux**) y est aussi compté.
- Hydor compte pour chaque personne, prouvée par l’en-tête qu’il a signé, et ne garde que cela : qui, quel niveau, combien de jetons, combien cela a coûté, jamais un mot de ce que quelqu’un a demandé ou reçu en réponse.
- L’app reçoit la réponse d’un modèle et rien d’autre de Hydor : aucun de vos outils, aucune mémoire, aucun fichier. Une fonction que le modèle demande appartient à l’app : l’app l’exécute au nom de la personne, et Hydor n’appelle jamais l’app pour cela.
- Un modèle qui ne coûte rien en argent ici (un modèle sur cet ordinateur, ou celui de votre forfait) compte pour zéro dans le plafond, si bien qu’une limite journalière de cinq millions de jetons l’arrête aussi.
- Une app peut faire 60 appels par minute, 20 pour une même personne, et quatre à la fois.

**E-mails depuis une app web.** Dans Hydor, la seule personne connectée à une app est vous ; les e-mails servent donc à ce qu’une app envoie au-delà des comptes : l’avis d’un formulaire à votre intention et sa réponse à l’expéditeur, un message de bienvenue ou un rappel à une personne dont l’app a l’adresse, une lettre d’information.

- Une app web dont le fichier hydor.json liste `mail` ne porte aucun compte de messagerie : elle s’adresse à Hydor, qui envoie depuis un compte de messagerie que vous avez connecté dans [Apps → Apps connectées → E-mail](/apps/connected?tab=market). L’e-mail part en votre nom, à qui l’app le décide, donc **rien n’est envoyé tant que vous ne l’autorisez pas**.
- La **Vue d’ensemble** de l’app comporte une carte, **E-mails qu’elle peut envoyer** : elle indique ce qui se passerait (« Elle enverrait des e-mails depuis vous@exemple.com, jusqu’à 100 par jour »), vous laisse choisir le compte (**Envoyer depuis**) et **Nombre maximal d’e-mails par jour** (100 au départ), et propose **L’autoriser**.
- Une fois l’autorisation donnée, la carte montre le décompte du jour par rapport à ce nombre, combien d’e-mails ont été envoyés, sont en attente ou ne sont pas partis, et les dernières demandes ; vous pouvez changer le compte ou le nombre, ou **Désactiver**, ce qui supprime aussi tout ce qui est encore en attente.
- **Les liens de ces e-mails** ne s’ouvrent que pour une personne qui a ouvert l’app depuis Hydor : personne d’extérieur ne le peut, donc ne comptez pas sur un destinataire pour en suivre un. Sauf si `APPS_DOMAIN` donne aux apps une adresse propre, les liens pointent vers `<name>.localhost` et ne s’ouvrent que sur cet ordinateur. La carte le dit, avant que vous autorisiez et après.
- **Seule la version lancée envoie.** Tant que l’app est en cours de création (l’aperçu, et tout jusqu’à son lancement), Hydor garde ses e-mails dans l’app et n’en envoie aucun, si bien qu’un essai n’écrit jamais à une vraie personne.
  - Le second interrupteur de la carte, **Envoyer aussi pendant la création**, désactivé au départ, change cela, et se désactive de nouveau quand vous coupez l’envoi d’e-mails.
  - Chaque côté a son propre décompte pour la journée.
- Chaque personne à qui un e-mail est destiné reçoit un e-mail à elle, si bien que personne ne voit l’adresse d’une autre, et chacune compte pour un. La journée recommence à minuit UTC.
- Une app peut aussi envoyer au plus 60 e-mails par minute, à 50 personnes à la fois, avec un objet de 900 caractères et 200 000 caractères de texte.
- L’expéditeur est toujours le compte que vous avez choisi, avec le nom de l’app à côté ; l’app peut indiquer où vont les réponses. Hydor transmet tel quel le texte de l’app et les e-mails mis en forme, sans vérifier leurs liens ni les nettoyer.
- Pendant 30 jours, il garde la date, l’app, le nombre de personnes, la longueur de l’objet et l’issue, jamais une adresse ni un mot de l’e-mail. Il n’ajoute aucune copie à votre dossier Envoyés, mais certains fournisseurs (Gmail) en gardent une d’eux-mêmes.
- Tant que vous ne l’avez pas autorisé, ou que Hydor n’a aucun compte capable d’envoyer, l’app garde ses e-mails et indique qu’ils n’ont pas été remis ; ce qu’elle a gardé n’est pas envoyé plus tard. Un e-mail encore en attente d’une nouvelle tentative est perdu si Hydor redémarre.

## Une app web en termes simples

Les apps web sont présentées en termes simples, sauf si vous activez **Détails techniques** ([Paramètres → Général](/settings?s=general&find=Technical%20details), ou **Plus** sur la page d’une app). Chaque navigateur garde son propre choix, et l’agent s’exprime de la même façon.

**Dans la conversation**, cinq étapes au-dessus de la zone de message indiquent où l’on en est : **Décrivez-le**, **Choisir une apparence**, **Elle est construite**, **Essayer** et **Mettre en ligne**, avec une phrase sur ce qui se passe.

- Le travail de l’agent est replié en une seule ligne discrète, que **Afficher le travail** ouvre.
- L’agent pose une seule question à la fois, sur une carte, et chaque carte comporte **À vous de choisir**.
- Lorsqu’il demande une autorisation pour autre chose, il dit en une phrase pourquoi, avec **Afficher la commande** derrière ; les réponses **Toujours autoriser** n’apparaissent qu’une fois la commande ouverte.
- Les apparences proposées sont présentées côte à côte ; appuyez sur une image pour la voir en grand.

**La page d’une app** n’affiche que ce sur quoi vous agissez : une ligne sur son état, **Votre intervention est requise** lorsque c’est le cas (une clé à ajouter, un choix à faire, quelque chose à corriger, ou ce que la vérification hebdomadaire a trouvé), et l’app elle-même avec **Ouvrir**. À côté :

- **Essayer** : trois à cinq choses à essayer, écrites par l’agent. Appuyez sur **Ça marche** ou sur **Quelque chose ne va pas**, dites ce qui s’est passé, et **Désigner l’élément** si vous le souhaitez : cela part à l’agent. Une fois que tout fonctionne, la liste se replie sur leur nombre.
- Une zone : dites ce qui devrait changer, puis appuyez sur **Le modifier**.
- **Mettre en ligne** (ou **La partager**, une fois en ligne) et **Annuler le dernier changement** : avant d’annuler, l’app indique quel changement. Ce que les gens ont enregistré dans l’app reste.
- **Vérifiée : tout va bien**, ou le nombre de choses à corriger, avec **Les corriger**. Les vérifications s’exécutent d’elles-mêmes après chaque changement.
- **Plus** : **Ce qu’elle garde**, **Sauvegardes**, **Clés et services**, **Vérifications** et **Versions précédentes**.

**Mettre en ligne** demande une seule chose par écran. Il y a deux façons de commencer :

| Choix | Ce que c’est |
| --- | --- |
| **Seulement ici** | Gratuit et prêt en un instant : vous seul pouvez l’utiliser, sur cet ordinateur. |
| **Sur Internet** | Utilise un serveur que vous louez. Vous choisissez où. |

Pour **Sur Internet** :

1. Hydor vous donne un texte à coller dans **Startup scripts** lorsque vous créez le serveur chez l’hébergeur, en trois clics.
2. Collez ensuite l’adresse du serveur : Hydor ne se connecte que si la machine est celle créée avec votre texte, donc il n’y a rien à comparer, et le serveur se configure tout seul.
3. Choisissez ensuite une adresse web (la vôtre, une nouvelle, ou une adresse de test sslip.io), ajoutez les clés de l’app et appuyez sur **Mettre en ligne**.

Le texte est propre à ce serveur, et ce qu’il contient ne sert que pour la première connexion : dès que Hydor se connecte, le serveur se fabrique une nouvelle preuve de son identité, si bien que ce que l’entreprise garde du texte ne peut plus se faire passer pour votre serveur. Si cela ne peut pas se faire, Hydor ne prend pas le serveur et le dit. L’app sur le serveur ne peut pas atteindre l’adresse à laquelle l’entreprise répond au sujet de la machine.

**J’ai déjà un serveur**, sur le premier écran, est l’autre voie : vous y collez une ligne, vous comparez un code avec celui qui s’affiche là (**Ils correspondent** ou **Ils sont différents**), et vous laissez Hydor le configurer. Vous pouvez quitter à n’importe quel écran et revenir.

Une fois l’app en ligne, une copie de ce qu’elle garde est faite chaque nuit. Chaque semaine, Hydor la vérifie, et si elle a besoin de vous, il le dit en une phrase qui ouvre la page de l’app.

**Avec Détails techniques activé**, vous obtenez les onglets décrits plus bas, et dans la **Vue d’ensemble** son dossier dans **Fichiers**, dans l’éditeur et dans un terminal, **Télécharger le code**, son hydor.json à lire et à modifier, les noms avec lesquels chaque endroit est démarré, vos serveurs et leurs clés, et les changements de chaque étape.

## Lancer une app web et la garder en marche

Ce qui suit, c’est ce que vous voyez quand **Détails techniques** est activé. Quand il est désactivé, **Mettre en ligne** vous fait passer par les mêmes choses, un écran à la fois ([Une app web en mots simples](#a-web-app-in-plain-words)).

Une app web a deux dernières étapes, chacune dans un onglet de sa page : **Lancement**, puis **Exécuter** une fois qu’elle est lancée.

**Où elle peut aller.** **Lancement** commence par une carte des destinations, chacune indiquant ce qu’elle signifie, ce qu’elle demande de votre part et ce qu’elle coûte chaque mois.

- **Dans ce Hydor** est pour vous, sur cet ordinateur : vous êtes la seule personne connectée à une app à cet endroit.
- **Un serveur à vous** la place sur un serveur que vous louez, à une adresse qui lui est propre, pour d’autres personnes.
- Une app qui laisse Hydor indiquer qui est connecté ne peut pas aller sur un serveur, où il n’y a pas de Hydor pour le dire : la carte indique **Pas pour cette app**, et la solution est de demander à l’agent de lui donner des comptes à elle.

**Dans ce Hydor.** **Lancer dans Hydor** fait les choses suivantes, et ses étapes s’affichent à mesure qu’elles se terminent :

1. Il enregistre ce qui ne l’est pas encore comme une étape et prend la version validée par commit.
2. Il exécute sa réalisation et la vérifie. Une ligne en échec qui compte arrête le lancement, et une carte vous permet d’en laisser passer une, ce qui est consigné dans l’historique du lancement avec votre nom.
3. Il lui donne un dossier de données à elle, sauvegarde ce qu’a écrit la version précédente, la démarre et la regarde.

À partir de là, l’app a deux côtés, côte à côte : la **version lancée**, que vous utilisez (le commit lancé, avec ses propres données), et la **version en cours de modification**, qui est l’**Aperçu**, avec ses propres données.

- Modifier ne change jamais ce que les gens utilisent avant **Relancer**.
- **Revenir au lancement précédent** démarre le précédent sur les données telles qu’elles sont maintenant ; la sauvegarde faite juste avant est conservée.
- **Historique des lancements** liste chaque lancement.

**Ce qui arrête un lancement.** Toute ligne en échec sur ce que dit son hydor.json l’arrête. Parmi les pages, seul ce qui pourrait nuire à quelqu’un le fait :

- une clé dans une page, un formulaire où un autre site peut envoyer des données, un cookie de connexion sans ses protections, et une page qui répond par une erreur du serveur.

Le reste se trouve dans l’onglet **Vérifications** et n’arrête rien. Un fichier illisible, une réalisation qui échoue et une app qui n’indique jamais qu’elle est prête ne peuvent pas être laissés passer.

**Elle fonctionne sous n’importe quel chemin** liste, par fichier et par ligne, les adresses propres à l’app qui commencent par `/`, et qui cessent de fonctionner quand Hydor l’affiche sous un chemin ; c’est quelque chose à corriger, et cela n’arrête pas un lancement.

### Un serveur à vous

Il vous faut un serveur avec sa propre adresse (Debian ou Ubuntu est le plus simple ; un petit serveur suffit) et un nom qui pointe vers lui.

1. **Ajouter un serveur** (dans l’onglet **Lancement**) : donnez-lui un nom et indiquez où il se trouve, sous la forme `user@address`. **Créer la clé** crée une clé pour ce serveur, conservée dans le dossier propre à Hydor, jamais vos propres clés SSH, et affiche la ligne unique à placer sur le serveur.
2. **Se connecter et l’afficher**, puis comparez l’empreinte avec celle que votre hébergeur affiche pour le serveur. Appuyez sur **C’est la même** seulement si elles correspondent : à partir de là, une machine qui en présente une autre est refusée, et rien ne lui est envoyé.
3. **Vérifier le serveur** indique ce qui est présent et ce qui manque. **Préparer ce serveur** l’installe (Docker depuis son propre dépôt, et un pare-feu qui laisse passer SSH, 80 et 443), après une carte qui le précise.
4. Choisissez le serveur, écrivez l’adresse que l’app doit avoir (`https://app.example.com`) et appuyez sur **Lancer sur le serveur**. Si l’app a besoin de clés pour cet endroit, la [carte des clés](/guide/connections#several-keys-on-one-card-with-how-to-get-them) les demande d’abord. Une carte indique ensuite ce qui est envoyé, où, et quelles clés l’accompagnent.

Le lancement prend la version enregistrée, jamais le dossier que vous modifiez, la vérifie, l’envoie au serveur par SSH, la construit là-bas à côté de la version en cours, lui obtient un certificat, sauvegarde ses données, bascule vers elle, regarde son adresse et fait une sauvegarde qui est relue ; chaque étape s’affiche à mesure qu’elle se termine.

Si cela échoue après la bascule, la version précédente est remise d’elle-même, avec ses données quand la nouvelle les avait modifiées. Les clés de l’app vont au serveur et nulle part ailleurs ; Hydor se souvient de ce qu’il a mis où, et n’écrit rien dans le dossier de l’app.

Ce qui tourne sur un serveur est listé sous **Vos serveurs**, avec **L’ouvrir**, **Revenir au lancement précédent** (si la base de données a changé de forme depuis, il demande s’il faut aussi remettre les données) et **Retirer du serveur**, qui l’arrête et y laisse ses données, ses clés et ses sauvegardes. Un serveur ne contient qu’une app. Retirer un serveur ici, ou oublier l’app, laisse en marche ce qui tourne là-bas.

**Exécuter.** **Exécuter** indique, pour chaque endroit où l’app est lancée, si elle est en marche, affiche son journal (sur un serveur aussi ceux de Caddy et des sauvegardes), la redémarre et gère les sauvegardes : une par jour, **Sauvegarder maintenant**, la remise en place d’une sauvegarde, et **Télécharger**.

Une base de données SQLite que l’app nomme est copiée pendant qu’elle tourne ; sinon l’app est arrêtée pendant que son dossier est copié, et la liste le précise. Une fois par semaine, Hydor vérifie qu’elle est en marche et qu’elle a une sauvegarde récente, et ne vous prévient que lorsque quelque chose demande votre attention.

**Clés.** Une app nomme les clés dont elle a besoin, et Hydor les demande sur une seule carte, avec la façon d’obtenir chacune ([Plusieurs clés sur une seule carte](/guide/connections#several-keys-on-one-card-with-how-to-get-them)).

- Les clés d’une app web sont **les siennes** : une autre app a les siennes, et les agents ne peuvent pas les utiliser.
- La carte apparaît quand l’agent arrive à une étape qui en demande une, et avant un lancement auquel il en manque encore une (**Continuer vers le lancement** passe alors à la question propre au lancement).
- Quand une autre app ou votre coffre a une valeur de ce nom, la carte la propose (**Utiliser celle enregistrée pour** …) et en garde une copie ; elle n’en prend jamais une d’elle-même, et n’en propose aucune là où une clé de test et une clé réelle pourraient différer (les paiements entre autres). Dans Hydor, les paiements n’acceptent qu’une clé de test.
- **Aperçu** reçoit les mêmes clés que la version lancée et redémarre pour en prendre une nouvelle en compte.
- Les clés marquées comme générées (un secret de signature), Hydor les génère, une pour la version lancée et une autre pour l’Aperçu : elles ne sont jamais affichées ni demandées. Chaque endroit sur un serveur à vous a ses propres valeurs, et le serveur génère ses propres clés générées.
- L’onglet **Clés** liste chaque clé avec qui la fournit et ce qui est défini, **Comment l’obtenir**, **L’ajouter**, **Remplacer** et **Retirer**. **Oublier cette app** retire ses clés, après les avoir nommées.

**Services extérieurs.** Quand une app a besoin d’un service extérieur (une base de données, le courrier, la recherche web, des fichiers, un modèle, des paiements, la connexion avec un autre compte, des SMS, les visites et les erreurs, un domaine, des contrôles anti-robots, des cartes), l’agent les propose depuis le catalogue de Hydor sur une carte, ou vous en choisissez un dans la **Vue d’ensemble** de l’app sous **Services**.

- La carte en montre au plus trois côte à côte, le premier marqué **Recommandé** : la phrase unique qui sert à choisir chacun, ce que paie une petite app (**Libre**, puis la première étape payante, avec le jour où ces prix ont été relevés ; après quatre-vingt-dix jours, elle indique à la place **Vérifier le prix actuel**) et son inconvénient.
- **Pourquoi pas** liste ce que le catalogue laisse de côté et pourquoi ; un service qui n’est pas disponible pour l’instant y figure aussi, avec **Voir pourquoi** menant à la page qui l’explique.
- Quand les pages propres à un fournisseur n’ont pas confirmé une étape pour obtenir une clé, la carte le dit et renvoie à la page au lieu de l’expliquer.
- Quand un seul service est proposé, il n’y a pas de carte : l’agent dit lequel il utilise et continue. Quand une app peut s’en passer (SQLite sur son disque, son propre journal), cela est dit d’abord.
- Après un choix, l’agent écrit les lignes pour son hydor.json et ce qui les utilise, et la carte des clés demande les clés de ce service. **Modifier** en choisit un autre.

## Une app web construite de zéro

Chaque app web est écrite de zéro par un agent, dans la pile technique qui lui convient. Elle fonctionne dans Hydor parce qu’elle a un fichier à sa racine, **hydor.json**, qui indique :

- comment la construire (si elle a besoin de l’être) et la commande unique qui la démarre ;
- les variables d’environnement dont elle lit son port, son dossier de données, son adresse et son secret, et l’adresse sur laquelle elle écoute ;
- une adresse qui répond une fois qu’elle est prête, qui connecte les gens, et les clés dont elle a besoin ;
- lesquels de vos services elle appelle (modèles, vecteurs de recherche, courrier), et où se trouve son fichier de base de données ;
- si vous le souhaitez, comment l’essayer après un lancement et comment créer une personne de test pour les vérifications.

L’agent qui la construit écrit le fichier. Pour ajouter une app que vous avez déjà, choisissez **Nouvelle app** → **Ajouter une app web depuis un dossier** et sélectionnez son dossier ; si son fichier n’est pas encore utilisable, Hydor dit ce qui ne va pas, une phrase par problème.

**Sa page** (avec **Détails techniques** activé) :

- **Vue d’ensemble** indique où elle en est dans les étapes et comment Hydor l’exécute.
- **Aperçu** est la version en cours de modification, affichée comme sur un téléphone ou un ordinateur. Il propose **Point** (touchez une partie et une courte référence est placée dans la zone de message) et **Annoter**.
  - Avec **Annoter**, vous choisissez des parties, dessinez et écrivez des notes, puis envoyez à l’agent une image avec vos annotations et, pour chaque partie, son sélecteur, ses mots, son HTML, ainsi que le fichier et la ligne d’où elle vient ; voir [Annoter une page](/guide/web#mark-up-a-page).
- **Données** est là quand elle nomme une base de données SQLite.
- Viennent ensuite **Vérifications**, **Clés**, **Lancement**, et **Exécuter** une fois qu’elle est lancée.

**Qui se connecte.** Soit c’est Hydor, et vous l’utilisez sans second compte (Hydor indique à l’app qui est là à chaque requête, de façon signée pour que l’app puisse la vérifier), soit l’app a ses propres comptes. Aujourd’hui, seul vous êtes connecté à une app dans Hydor.

Par un tunnel qui ne donne à Hydor qu’une seule adresse, une app est affichée à l’adresse de Hydor sous un chemin qui lui est propre, dans son **Aperçu** aussi, séparée de Hydor ; Hydor garde pour elle ses cookies et ce qu’elle stocke dans le navigateur.

Là, une adresse que l’app écrit et qui commence par `/` sort de son chemin, donc les apps utilisent des adresses relatives, et la vérification **Elle fonctionne sous n’importe quel chemin** liste celles qui ne le sont pas. `APPS_DOMAIN` donne à la place à chaque app une adresse qui lui est propre.

**Les deux versions.** Celle qui est modifiée et celle qui est lancée ont chacune leur propre dossier de données. Celle qui est modifiée exécute la commande de développement quand le fichier en nomme une, sinon la commande de production (après **Réalisation**, quand il y a quelque chose à construire).

L’app s’exécute sur cet ordinateur dans un bac à sable : seul son dossier de données est conservé et écrit, rien de ce qui appartient à Hydor n’est dans son environnement, et elle doit écouter uniquement là où on le lui indique (cet ordinateur dans Hydor, toutes les adresses sur un serveur).

**Où s’exécute une réalisation.** **Réalisation**, et la réalisation d’un lancement, s’exécutent dans un bac à sable : elles lisent et écrivent seulement le dossier de l’app et un répertoire personnel à elles pour la réalisation, sans rien de Hydor dans leur environnement, et n’atteignent que le registre de paquets dont le dossier a besoin (npm, PyPI, Go, crates.io ou RubyGems).

- Une réalisation qui télécharge depuis ailleurs échoue, et la page de l’app indique alors où elle a essayé d’aller et ce que vous pouvez faire.
- La ligne sous **Réalisation** indique comment elle s’exécute sur cet ordinateur : là où le bac à sable ne peut pas limiter le réseau, une réalisation peut l’utiliser ; là où il n’y a aucun bac à sable, elle s’exécute avec vos propres accès, et la ligne le dit avant que vous ne lanciez la réalisation.
- Dans le bac à sable, l’historique git de l’app peut être lu mais pas modifié.

### Ce que regarde la vérification

**Vérifications** → **Exécuter les vérifications** copie l’app, la construit, démarre la copie avec de fausses clés et un substitut des services de Hydor, et essaie chaque chose que dit le fichier :

- elle répond quand elle est prête, et n’écoute que là où on le lui dit ;
- elle ne laisse entrer que les personnes que Hydor indique (quand Hydor les connecte), et garde les clés hors du navigateur ;
- elle demande les modèles, les vecteurs et le courrier comme Hydor les fournit ;
- elle réussit son propre test de fumée, et s’arrête quand on le lui demande ;
- elle conserve ses données après un redémarrage et n’écrit que dans son dossier de données.

Ensuite elle regarde les pages de cette copie dans un navigateur, en envoyant aussi ses formulaires, puisque rien n’y est réel :

- sur un téléphone (pages trop larges, petit texte, petits boutons, éléments masqués) ;
- la lecture (contraste, titres, intertitres, libellés, clavier) et le poids ;
- la sécurité (clés dans une page, formulaires où un autre site peut envoyer des données, cookie de connexion, en-têtes) ;
- ce qui est cassé (pages, liens, images, erreurs).

Les lignes arrivent en échec d’abord, celles qui arrêtent un lancement étant marquées ; les autres sont regroupées, et **Corriger** le demande à l’agent.

Les pages connectées sont regardées quand Hydor connecte les gens, ou quand le fichier indique comment créer une personne de test ; sinon l’onglet dit qu’elles n’ont pas été regardées. À la fin figure ce qu’aucun script ne peut juger, à vous de le regarder.

La vérification de ce que dit le fichier s’exécute aussi sans Hydor, dans le dossier de l’app, avec le seul script fourni avec la compétence que les agents utilisent pour construire des apps web (`node hydor-check.mjs`).

**Clés et services.** L’onglet **Clés** liste les clés que nomme le fichier, chacune avec qui la fournit, pourquoi et comment l’obtenir, demandée sur la [carte des clés](/guide/connections#several-keys-on-one-card-with-how-to-get-them). Vos modèles, vecteurs de recherche et courrier ne sont utilisés qu’une fois que vous les autorisez dans **Vue d’ensemble**, dans la limite de leurs plafonds.

## Partager une app sous forme de fichier

Une app peut voyager sous la forme d’un seul fichier, à conserver ou à installer sur un autre Hydor.

- **Pour en télécharger une** : ouvrez l’app, puis **Plus** (⋯) → **Télécharger comme fichier**, ou utilisez **Plus** (⋯) sur sa carte dans la page Apps. Les apps prêtes à l’emploi se téléchargent de la même façon.
  - Le fichier (`.hydor-app`) contient tout ce qu’elle fait et tout ce dont elle a besoin, ses propres fichiers (images, vidéos, données) et les apps que ses étapes appellent. Quand elle conserve des données, **Inclure les enregistrements qu’elle conserve** les ajoute aussi.
  - Son dossier, ses clés, sa page publique et les projets d’où partent ses questions restent ici : les clés dont elle a besoin voyagent uniquement par leur nom, et sont demandées là où elle est installée.
- **Pour en installer une** : appuyez sur **Nouvelle app** dans la page Apps, puis sur **Installer depuis un fichier**, et choisissez un fichier `.hydor-app`, `.zip` ou `.json` (jusqu’à 160 Mo) ; ou déposez le fichier sur la page Apps.

Avant que quoi que ce soit ne soit créé, une carte montre ce que c’est, en termes simples :

- son nom et ce qu’elle fait, **Ce qu’elle vous demande** (les questions facultatives sont signalées), **Ce que vous obtenez**, **Comment ça marche**, **Les agents peuvent l’utiliser**, avec un interrupteur pour empêcher les agents de l’exécuter, et **Une clé dont elle a besoin** (ou **Clés dont elle a besoin**), à donner tout de suite ou à sa première exécution ;
- **Ce qu’elle utilise ici** (repliée, et ouverte d’elle-même quand quelque chose mérite un coup d’œil) :
  - qui fait le travail, ses étapes, ses propres fichiers, les scripts de sa vue et les bibliothèques qu’ils chargent, ses écrans ;
  - les outils qu’elle peut utiliser, les modèles qu’elle utilise, les apps livrées avec elle, ce qu’elle installe et les commandes qu’elle utilise ;
  - ce qu’elle conserve, si elle a de la mémoire, et ses limites.

Chaque modèle est indiqué comme il est configuré ici, ici sous un autre nom, via OpenRouter (ajouté à vos modèles à sa première exécution, sa clé étant demandée avec les clés de l’app), ou non configuré ici : dans ces cas, choisissez un de vos modèles pour le remplacer, ou laissez le modèle par défaut de l’agent. Appuyez sur **Installer**.

Certaines choses changent à l’installation, et la carte l’indique :

- un dossier dans lequel elle travaillait ailleurs est laissé de côté (chaque exécution reçoit le sien) ;
- un mode qui autorise chaque étape sans demander démarre plutôt en **Automatique** ;
- un agent que cet ordinateur n’a pas est retiré ;
- une app livrée avec elle et identique à une que vous avez est réutilisée ; sinon, elle s’installe à côté des vôtres ;
- sa page publique démarre fermée, et elle n’a aucune clé d’API.

Le fichier d’une app prête à l’emploi indique de quelle app il s’agit : là où vous avez désinstallé cette app, installer le fichier la rétablit (**Réinstallée**) ; là où vous l’avez, le fichier s’installe comme une copie de la vôtre, à modifier comme vous voulez.

Le téléchargement du code d’une application web sur macOS et Linux préserve les noms de fichiers contenant des espaces ou des sauts de ligne. La liaison de ses flux refuse de déplacer le dossier d’une application d’agent à l’intérieur de lui-même, même lorsque plusieurs chemins désignent le même dossier.

Les modifications du fichier **hydor.json** d’une application web prennent effet à la prochaine ouverture de sa page ou consultation de son état, même si sa date ne change pas. Si vous corrigez un fichier invalide, son erreur disparaît à la prochaine lecture.

## Demander à un agent

- Quel serveur peut exécuter les étapes de code et quelle est la limite mémoire de Python ?

Les agents d’Hydor peuvent créer et exécuter des apps pour vous via son API, avec votre accord sur une carte. Par exemple :

- « Trouvez l’app qui permet de tracer sur une carte l’itinéraire d’un voyage de trois jours. Planifiez mon week-end à Lisbonne et regroupez les arrêts proches pour réduire le temps de trajet. »
- "Avec Podcast Studio, rédigez un script à partir de mon dossier podcast/ et montrez-moi les fichiers ignorés. Estimez le texte lisible avant de lancer l’exécution."
- « Crée une app appelée Rapport hebdomadaire qui demande un projet et une période, et répond avec un résumé et un tableau de ce qui a changé. »
- « Crée-moi une app qui m’indique les meilleurs jours de plage cette semaine près d’une ville que je nomme. » (le Créateur d’apps montre d’abord une esquisse, et la construit quand vous le dites)
- « Crée-moi une app web pour mon magasin de vélos où les clients réservent des réparations et versent un acompte. » (si vous ne dites pas de quel type, l’agent peut présenter les types sur une carte, puis une esquisse avant de créer quoi que ce soit)
- « Vérifie mon app de réservation et corrige ce que les vérifications trouvent sur ses pages. »
- « Active les détails techniques dans ce navigateur. »
- « Ajoute mon serveur deploy@203.0.113.7 et lance-y mon app de magasin de vélos sous https://bikes.example.com. » (il demande sur une carte avant chaque étape qui modifie quelque chose, et vous comparez vous-même l’empreinte)
- « Mon app de magasin de vélos sur le serveur est-elle en ligne ? Montre-moi ses dernières erreurs. »
- « Transforme cette session en une app que je peux réexécuter. »
- « Laisse l’assistant de mon app de support utiliser mes modèles, jusqu’à deux dollars par jour. » (la carte sur sa page vous demande d’abord)
- « Laisse mon app de magasin de vélos envoyer ses e-mails depuis mon compte, jusqu’à 50 par jour. » (elle vous demande d’abord sur une carte)
- « Affiche la réponse de mon app Comparateur de prix sous forme de carte comparative plutôt que de tableau. »
- « Épingle le Planificateur de voyage et mon Rapport hebdomadaire en haut de la page Apps, le rapport en premier. »
- « Quelles apps ai-je utilisées récemment, et comment se sont passées leurs dernières exécutions ? »
- « Exécute à nouveau mon Comparateur de prix avec les mêmes réponses que la dernière fois. »
- « Prépare un voyage de 4 jours à Lisbonne en mai pour nous deux. » (le Planificateur de voyage s’exécute ici et demande ce dont il a besoin)
- « Échange les jours 2 et 3, et allège le dernier jour. » (après l’exécution d’une app ici : la modification va sur sa carte, qui se met à jour)
- « Quel temps fera-t-il à Zermatt cette semaine ? Et que puis-je cuisiner avec des œufs, des épinards et des pommes de terre ? » (les apps Météo à venir et Cuisiner avec ce qu’on a s’exécutent ici, chacune affichant sa réponse dans sa vue)
- « Fais-moi un quiz sur l’Empire romain, dix questions difficiles. »
- « Trouve des parcs à chiens et des cafés près d’Alexanderplatz à Berlin. » (l’app Explorer un lieu s’exécute ici, en demandant d’abord, sauf si elle figure sur votre liste)
- « Exécute mon Planificateur de voyage sans me demander à chaque fois. » (l’agent la place sous **Exécuter sans demander**, comme le fait **Toujours l’exécuter** sur sa carte)
- « Exécute l’app Planificateur de voyage pour Lisbonne, quatre jours à partir du 20 novembre, et montre-moi le résultat quand c’est terminé. »
- « Exécute mon app Recherche d’entreprises pour chacune de ces 20 entreprises et donne-moi le tableau. »
- « Exécute mon Planificateur de voyage tous les vendredis à 18 h 00 pour Lisbonne, trois jours. »
- « Ouvre une page publique pour mon app Lettre de motivation, avec 1 $ par jour au maximum. »
- « Arrête toutes les exécutions de mon app Comparateur de prix, et révoque ses clés d’API. »
- « Désinstalle l’app Revue de presse hebdomadaire, et empêche les agents d’exécuter mon app Comparateur de prix dans les sessions. »
- « Crée une app avec des étapes qui lit chaque lien que j’envoie, le résume avec un modèle rapide et le garde dans une liste de lecture. »
- « Crée une app qui demande un de mes projets, trouve ce que ses documents disent d’un sujet, et rédige une note de deux pages. »
- « Crée une app qui a besoin du plugin Audio et vidéo et m’indique la durée d’un enregistrement. »
- « Fais réfléchir mon app Quiz avec Rapide. »
- « Exécute les apps prêtes à l’emploi avec Custom, mais garde Codex pour le Rapport de recherche approfondie. »
- « Renseigne À propos de vous : j’habite à Lyon, je suis végétarien, et nous avons Netflix et Canal+. » (l’agent demande votre accord avant de modifier À propos de vous)
- « Fais en sorte que mon app Idées de recettes ne demande le régime qu’une seule fois, depuis À propos de vous, et réponde dans ma langue. »
- « Ajoute à mon app Veille concurrentielle une étape qui me prévient uniquement quand quelque chose a changé. »
- « Dans mon app Éclaireur d’achats, une fois les produits trouvés, demande-moi lesquels comparer sous forme de choix à cocher, puis compare uniquement ceux-là. »
- « Installe l’app du fichier reading-list.hydor-app de mon dossier Téléchargements. »
- « Crée une app qui résume la météo d’une ville à partir d’OpenWeather. Elle a besoin de ma clé d’API OpenWeather. »
- « Ajoute à la vue de mon app Escapade en ville une carte des étapes et un graphique de ce que coûte chaque jour. »
- « Ajoute les photos de ~/Pictures/Lisbon à mon app Escapade en ville, et affiche-les sur sa première page. »
- « Donne à la vue de mon app Rapport hebdomadaire un graphique 3D des chiffres, sous forme de widget avec three.js. »
- « Donne à ma Liste de lecture un écran avec les liens non lus en haut et un bouton qui prépare la revue de la semaine. »
- « Conçois une vue pour mon app Rapport hebdomadaire : une page avec le résumé et les chiffres en haut, et une page qui montre chaque changement sous forme de carte que je peux cocher. »
- « Dans la vue de mon app Comparateur de prix, ajoute sur chaque boutique un bouton qui la réexécute pour cette boutique seulement. »
- « Consolide mon app Résumé de liens, et essaie-la d’abord sur ses exemples. »
- « Fais en sorte que l’étape Chercher son titre de mon app Résumé de liens confie son travail à un agent quand elle échoue. »
- « Ma dernière exécution de Alertes de citations est revenue presque vide : qu’est-ce qui a pu lui manquer, et pourquoi ? »
- « Fais générer à Explorer une nouvelle édition chaque matin à 6 h 30, toujours avec la Formule 1 dedans. »
- « Donne à mon Planificateur de voyage une app à lui, avec une liste de mes voyages. »
- « Laisse les agents de mes sessions consulter les résultats de mon app Bureau de recherche, mais pas en ajouter. » (l’agent active **Dans les sessions** pour celle qui ne fait que lire, sur une carte)
- « Trouve ce que mon Bureau de recherche dit du tram 28. » (un agent dans une session appelle la recherche propre de l’app en votre nom)
- « Lance mon app de magasin de vélos dans Hydor. » (l’agent demande d’abord sur une carte, et les étapes s’affichent à mesure qu’elles se terminent)
- « Mon app de magasin de vélos est-elle en ligne, et quand a eu lieu sa dernière sauvegarde ? »
- « Remets la sauvegarde de ce matin en place. »
- « De quelles clés mon app de magasin de vélos a-t-elle encore besoin avant de pouvoir se lancer ? Demande-les-moi. »
- « Ajoute à Hydor l’app qui est dans mon dossier notes, vérifie son hydor.json et corrige ce qui échoue. »
- « Quel service de messagerie mon app de magasin de vélos devrait-elle utiliser ? Laisse-moi choisir. » (l’agent met le choix sur une carte, puis demande ses clés)

- "Ouvrez mon application web et son aperçu de développement sur ce Mac."
- "Téléchargez le code de cette application web et vérifiez que les noms des fichiers sources sont préservés."

Les sources d’un dossier sont vérifiées par rapport au fichier ouvert et au dossier choisi avant et après la lecture. Un chemin modifié est ignoré avant de transmettre son contenu au rédacteur.

Le plugin autonome Podcast Studio applique les mêmes vérifications aux sources des dossiers.
