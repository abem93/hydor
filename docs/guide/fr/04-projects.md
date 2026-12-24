# Projets et connaissances

Un projet réunit un même travail : ses sessions, un dossier pour ses fichiers (et d’autres dossiers à vous avec lesquels il travaille), ce dont les agents se souviennent à son sujet (des notes, un wiki et des documents qui lui sont propres), les consignes que suit chaque agent du projet, ses propres compétences, l’agent avec lequel démarrent ses sessions, et ses propres agents.

Les Connaissances partagées rassemblent les documents et les dossiers que vous ajoutez une seule fois pour que chaque session puisse les consulter et citer le fichier et la page qu’elle a lus.

Cette rubrique traite de la page Projets, des détails d’un projet, de la création et de l’utilisation des projets et des groupes, de leurs compétences propres, du partage d’un projet avec des personnes, de son envoi vers une autre machine, et des documents que les agents recherchent.

![La page d’un projet : ses sessions, ses fichiers les plus récents et ce que reçoit chaque session, sous ses onglets](images/projects.webp)

Les listes de sessions du projet regroupent les tâches enfants sous leur session parente, avec un compteur dépliable. Les revues internes, les assistants de commandes et les sous-agents du programme restent dans la conversation parente et le volet des tâches. La limite des sessions récentes porte sur les parents ; les exécutions planifiées restent dans l’historique du projet.

## Ce qu’est un projet

Un projet est un travail avec tout ce qui lui appartient, comme les projets dans ChatGPT ou Claude. Une déclaration d’impôts, une thèse, un jardin, un site web : chacun peut être un projet. Sur la page de démarrage, vous choisissez un projet par son nom plutôt qu’un dossier, et chaque session que vous y démarrez :

- **travaille dans le dossier du projet**. L’agent sait que ce dossier contient les fichiers du projet et que tout ce qu’il produit pour le projet doit y être conservé ; avec votre premier message, il reçoit aussi le contenu actuel du dossier (les fichiers modifiés le plus récemment d’abord).
  - Elle travaille aussi avec les autres dossiers du projet, là où ils se trouvent : Claude Code y travaille comme dans son propre dossier, et les autres agents savent où ils sont ;
- **suit les consignes du projet** : ce que chaque agent du projet doit savoir, comme pour qui le travail est fait, comment travailler et ce qu’il faut garder en tête (voir [Consignes des agents](/guide/guidelines)) ;
- **reçoit les compétences propres du projet** avec votre bibliothèque de compétences : des méthodes écrites pour la façon dont son travail se fait, que les agents chargent quand une tâche l’exige (voir [Donner des compétences propres à un projet](#give-a-project-skills-of-its-own)) ;
- **démarre avec l’agent du projet**, quand le projet en a un (voir [Agents](/guide/agents)) ;
- **se souvient de ce que les sessions précédentes du projet ont appris** : les agents gardent des notes sur un projet d’après son dossier, si bien que les sessions d’un projet les partagent (voir [Mémoire](/guide/memory)) ;
- **recherche les documents propres au projet**, ainsi que les connaissances partagées, sauf si le projet désactive cette option (voir [Quelles sessions recherchent quelles connaissances](#which-sessions-search-which-knowledge)).

Les sessions appartiennent à un projet selon l’endroit où elles travaillent. Toute session qui travaille dans le dossier du projet, ou dans un dossier à l’intérieur, fait partie du projet, où qu’elle ait été démarrée : dans Hydor, dans Claude Code ou dans Codex.

- Quand le dossier d’un projet se trouve à l’intérieur de celui d’un autre, c’est le projet intérieur qui la reçoit.
- Une session dans un worktree compte pour le dossier à partir duquel le worktree a été créé.
- Un projet dont le dossier est votre dossier personnel ne reçoit que les sessions situées dans le dossier personnel lui-même.

Ainsi, créer un projet pour un dossier dans lequel vous travaillez déjà y fait entrer aussitôt ses sessions antérieures (la barre latérale les affiche sous le projet, et non comme un groupe de dossier).

Une session que Hydor démarre dans le dossier d’un projet (depuis la page de démarrage, une tâche planifiée, une app ou l’API) démarre dans le projet, avec ses consignes, ses compétences et ses connaissances dès le premier tour. Vous pouvez aussi placer vous-même une session dans un autre projet, sans changer l’endroit où elle travaille : voir [Déplacer une session vers un autre projet](#move-a-session-to-another-project).

Un projet peut aussi réunir d’autres projets. C’est un **groupe** : voir [Réunir des projets dans un groupe](#bring-projects-together-in-a-group).

## Ouvrir les détails d’un projet

L’endroit où s’affichent les détails d’un projet dépend de l’endroit où vous vous trouvez. Dans la section **Projets** (la page Projets ou la page d’un projet), ils forment la page propre du projet. Depuis n’importe où ailleurs (une session, les Paramètres…), ils s’ouvrent dans une fenêtre au-dessus de la page où vous êtes, qui reste derrière, assombrie. Il y a plusieurs moyens d’y accéder :

- **Depuis la page Projets** : cliquez sur la carte d’un projet (voir [Retrouver tous vos projets](#find-all-your-projects)). La page du projet s’ouvre.
- **Depuis la barre latérale** : dans la liste des sessions, cliquez sur le nom du projet dans son en-tête. Son menu ⋯ propose aussi **Détails du projet**, en premier élément.
  - Sur un téléphone, ouvrez d’abord la barre latérale, puisque c’est un tiroir, puis touchez le nom : le tiroir se ferme et les détails occupent l’écran.
  - La petite flèche à côté du nom replie ou déplie les sessions du projet.
- **Depuis la zone de recherche** : saisissez le nom du projet dans la zone de recherche (Ctrl+K, ou ⌘K sur un Mac) et choisissez-le. Dans la section Projets, sa page s’ouvre ; ailleurs, la fenêtre.
  - Un projet sans session n’a pas encore d’en-tête dans la barre latérale : cette méthode et la page Projets sont donc les moyens d’y accéder (un projet que vous venez de créer s’ouvre tout seul).
- **Depuis un lien** : un lien vers un projet dans une notification ou dans la réponse d’un agent, suivi depuis une autre page, ouvre lui aussi la fenêtre au-dessus de cette page.
- **Par son adresse** : saisir ou recharger `/projects/<id>`, suivi si vous le souhaitez d’un onglet, ouvre la page du projet.

La page et la fenêtre montrent les mêmes éléments :

- **L’en-tête**, à la couleur du projet : sa marque et son nom, et en dessous ce dont il s’agit (son dossier quand il n’a pas de description ; un groupe indique « Réunit » et les noms de ses projets).
  - Sur la page du projet, une flèche en haut à gauche (**Tous les projets**) vient en premier.
  - À droite, **Nouvelle session** démarre une session dans le projet (sur un téléphone, le stylo) et **Plus** (⋯) ouvre le menu du projet (voir [Le menu du projet](#the-projects-menu)).
  - La fenêtre comporte aussi ✕, qui la ferme.
- **Ses onglets** : **Vue d’ensemble**, **Fichiers**, **Jeu** (pour les projets individuels), **Mémoire**, **Compétences**, **Agents**, **Règles** et **Paramètres** (voir [Les détails d’un projet](#a-projects-details)).

**Sur la page du projet**, la flèche revient à la page Projets, tout comme le bouton Précédent du navigateur ; il n’y a pas de ✕. L’onglet affiché figure dans l’adresse de la page (`/projects/<id>/files`, `/projects/<id>/memory`…), de sorte qu’un rechargement ou un lien le conserve.

Un dossier que vous ouvrez dans l’onglet **Fichiers** figure aussi dans l’adresse, et le bouton Précédent permet d’en sortir. Un lien vers un autre projet à cet endroit (un projet qu’un groupe réunit) ouvre la page de ce projet. Supprimer le projet vous ramène à la page Projets.

**La fenêtre** se ferme avec ✕, avec Échap, ou en cliquant sur la page assombrie à l’extérieur. Aller sur une autre page la ferme aussi : par exemple en ouvrant un document depuis l’onglet **Fichiers**, ou en suivant un lien. Sur un téléphone, la fenêtre occupe tout l’écran. Échap ferme d’abord un menu ou une boîte de dialogue au-dessus de la fenêtre, puis la fenêtre.

## Retrouver tous vos projets

Ouvrez **Projets** dans la barre d’icônes ou accédez à [/projects](/projects). Sur téléphone, l’icône figure parmi les outils de la barre latérale. Sur un écran large, la liste reste visible à côté du projet ouvert. Sélectionnez son nom pour afficher la **Vue d’ensemble** ou **Tous les projets** pour retrouver les cartes et les **Sessions récentes**. Le nombre à côté de chaque nom indique le nombre de sessions.

![La page Projets : une carte par projet, avec ses sessions, ses fichiers, son travail récent et ce que ses dernières semaines ont coûté](images/projects-list.webp)

- **Nouveau projet** en crée un (voir [Créer un projet](#make-a-project)). Son ▾ propose **Nouveau projet** et **Nouveau groupe de projets…**, qui exige deux projets à réunir (voir [Créer un groupe](#make-a-group)).
- **Rechercher un projet** filtre les cartes pendant la saisie, par nom, description et dossier.
- Le bouton à côté les trie : **Activité récente** (le projet le plus récemment actif en premier, l’ordre habituel), **Nom** ou **Plus de sessions**. Ce navigateur conserve votre choix.

Chaque carte affiche :

- **Groupe** pour un groupe, et **Depuis Claude Code** ou **Depuis Codex** pour un projet que Hydor a trouvé (voir [Projets trouvés dans Claude Code et Codex](#projects-found-in-claude-code-and-codex)) ;
- son nom, ce dont il s’agit (un groupe indique « Réunit » et les noms de ses projets), et son dossier ;
- **Sessions**, **Fichiers conservés** et **Documents** avec leur nombre. Sélectionnez un nombre pour ouvrir la liste des sessions, **Fichiers** ou **Mémoire** filtrée sur les documents. La carte indique aussi les compétences propres au projet et le nombre de personnes avec qui vous le partagez.
- « 2 en cours » pendant que ses sessions travaillent, et un point quand une session s’est terminée depuis votre dernier passage ;
- le moment de sa dernière activité, de petites barres pour les messages de ses quatre dernières semaines, et ce que les tokens de ces semaines coûteraient aux tarifs de l’API, par exemple « 12,40 $ » (pointez dessus pour voir combien de tokens cela représente ; voir [Comment les coûts sont estimés](/guide/usage#how-costs-are-estimated)).

Le crayon démarre une session dans le projet. **Plus** (⋯) ouvre le menu du projet.

- **Ouvrir son dossier dans Fichiers**, et, dans l’app de bureau, **Afficher dans le Finder**, **Afficher dans l’Explorateur de fichiers** ou **Afficher dans le dossier**.
- **Seulement ses sessions dans la barre latérale**.
- **Partager avec des personnes**.
- **Envoyer vers une autre machine…**, dès que vous avez une autre machine (voir [Envoyer un projet vers une autre machine](#send-a-project-to-another-machine)).
- **Supprimer le projet** (voir [Le menu du projet](#the-projects-menu)).

Un projet synchronisé avec une copie sur une autre machine affiche son état sur sa carte, dans une ligne comme « Synchronisé avec GPU box · il y a 2 min ».

Cliquez n’importe où ailleurs sur une carte pour ouvrir la page propre du projet, avec une flèche de retour vers tous les projets (voir [Ouvrir les détails d’un projet](#open-a-projects-details)). Déposez des fichiers de votre ordinateur sur une carte pour les placer dans le dossier du projet.

Sous les cartes, **Dossiers dans lesquels vous travaillez** liste les dossiers où vos sessions ont travaillé récemment et qu’aucun projet ne couvre encore (voir [Dossiers dans lesquels vous travaillez, pas encore dans un projet](#folders-you-work-in-not-in-a-project-yet)). **Créer un projet** sur l’un d’eux ouvre la fenêtre **Nouveau projet** avec ce dossier choisi ; ✕ (**Pas un projet : ne plus le suggérer**) le retire définitivement de la liste. La liste est masquée pendant une recherche.

Tant qu’il n’y a aucun projet, la page explique ce qu’est un projet et propose **Nouveau projet**. Une recherche sans résultat l’indique.

## Créer un projet

La fenêtre **Nouveau projet** demande un nom et l’endroit où vont les fichiers du projet ; le reste est facultatif.

![La fenêtre Nouveau projet : son nom et sa couleur, où vont ses fichiers, et Plus d’options](images/projects-new.webp)

1. Ouvrez la fenêtre depuis l’un de ces endroits :
   - Sur la page Projets, cliquez sur **Nouveau projet** (voir [Retrouver tous vos projets](#find-all-your-projects)).
   - Dans la barre latérale, cliquez sur le **+** au bout du titre **Projets** (il apparaît quand vous pointez le titre, et il est toujours visible sur un écran tactile) et choisissez **Nouveau projet…**.
   - Le bouton de filtre de la barre latérale (**Filtrer et regrouper les sessions**) propose aussi **Nouveau projet…**, tout comme le menu des dossiers de la page de démarrage, à côté de son titre **Projets** (voir [Démarrer une session dans un projet](#start-a-session-in-a-project)).
   - Le titre d’un dossier dans la barre latérale propose **En faire un projet**, tout comme chaque dossier sous **Dossiers dans lesquels vous travaillez** sur la page Projets (voir [Dossiers dans lesquels vous travaillez, pas encore dans un projet](#folders-you-work-in-not-in-a-project-yet)).
2. Remplissez la fenêtre :
   - **Nom** : le nom que vous donnez au projet, par exemple « Taxes 2026 », « Le jardin » ou « Thèse ». 60 caractères au maximum. C’est le seul champ obligatoire.
     - Le carré à côté est la marque du projet, de la couleur qu’il aura : cliquez dessus pour choisir une autre des huit couleurs (ambre, bleu, vert, rose, violet, sarcelle, orange, ardoise). Si vous n’en choisissez aucune, les projets prennent les couleurs à tour de rôle.
   - **Où vont ses fichiers** : choisissez l’une des deux options.
     - **Dans un nouveau dossier** (le choix habituel) : l’app donne au projet un dossier à lui, portant son nom.
     - **Dans un dossier existant** : un projet ou un dossier de documents sur cet ordinateur, qui reste où il est.
       - En dessous, **Utilisés récemment, dans aucun projet** affiche les dossiers dans lesquels vos sessions ont travaillé récemment, à choisir d’un seul geste ; ou cliquez sur **Choisir un dossier…** et trouvez-en un par son nom ou saisissez son chemin.
       - Si vous le choisissez alors que le nom est encore vide, le nom du dossier devient celui du projet. **Modifier** permet d’en choisir un autre.
3. Si vous le souhaitez, cliquez sur **Plus d’options** pour le reste (un point à côté signifie que quelque chose y est renseigné) :
   - **De quoi il s’agit** : une ligne affichée sous le nom. 300 caractères au maximum.
   - **Consignes des agents** : ce que chaque agent du projet doit suivre, par exemple pour qui est le travail, comment travailler et ce qu’il faut garder en tête : « Montants en EUR. Je suis indépendant en Grèce. » 20 000 caractères au maximum. Voir [Consignes des agents](/guide/guidelines).
   - **Autres dossiers qu’il utilise** : d’autres dossiers à vous avec lesquels ses agents travaillent, là où ils se trouvent ; rien n’est copié. **Ajouter un dossier** en ajoute un, jusqu’à 12 ; ✕ en retire un.
4. Activez **Un agent pour lui** pour qu’un agent soit créé pour le projet (voir [Agents](#agents)) ; c’est désactivé au départ.
5. Cliquez sur **Créer le projet**, ou appuyez sur Entrée dans le champ du nom.

Un nouveau dossier est placé dans un dossier **Projets**, là où vont les dossiers de tâche : « Taxes 2026 » obtient `~/Hydor/Projects/taxes-2026`, sauf si vous avez déplacé les dossiers de tâche ailleurs (voir [Déplacer les dossiers de tâche](/guide/agents#move-task-folders)). Si ce nom est déjà pris, l’app ajoute `-2`, `-3`, et ainsi de suite.

Quand vous le créez depuis la page Projets, la page du nouveau projet s’ouvre. Depuis la barre latérale, ses détails s’ouvrent dans une fenêtre au-dessus de la page où vous êtes. Depuis la page de démarrage, le nouveau projet est choisi pour la session que vous allez démarrer.

Deux autres choses se règlent ensuite dans l’onglet **Paramètres** du projet : l’agent avec lequel ses sessions démarrent, et les projets qu’il rassemble. Ses notes, son wiki et ses documents se trouvent dans son onglet **Mémoire**, ses compétences dans son onglet **Compétences**, et d’autres dossiers dans son onglet **Fichiers** (voir [Les détails d’un projet](#a-projects-details)).

### Un projet pour un dossier existant

Dans la fenêtre **Nouveau projet**, choisissez **Dans un dossier existant** sous **Où vont ses fichiers**, puis le dossier : le projet y travaille, et aucun nouveau dossier n’est créé. Un agent peut aussi le faire : « Crée un projet nommé Shop pour ~/code/shop ».

- Les sessions qui ont déjà travaillé dans ce dossier rejoignent aussitôt le projet.
- Le dossier propre d’un projet ne peut plus être changé une fois le projet créé, mais les dossiers avec lesquels il travaille le peuvent : voir [Fichiers](#files).
- Si Hydor a déjà fait de ce dossier un projet (voir [Projets trouvés dans Claude Code et Codex](#projects-found-in-claude-code-and-codex)), en créer un vous-même en fait votre projet tel que vous le définissez maintenant, avec votre nom, votre couleur, votre description et vos consignes. C’est le même projet, avec ses sessions, et il n’indique plus où il a été trouvé.

### Projets trouvés dans Claude Code et Codex

Hydor liste les sessions que vous avez eues dans Claude Code et Codex en dehors de Hydor : dans un terminal, dans VS Code, dans l’app de bureau de Claude ou dans l’app Codex (voir [La liste des sessions](/guide/start#the-session-list)). Les dossiers dans lesquels vous travaillez avec eux deviennent désormais d’eux-mêmes des projets Hydor : votre travail vous y attend sous forme de projet, avec ses sessions.

- **Quand un dossier devient un projet** : dès qu’au moins deux sessions que vous avez démarrées vous-même dans Claude Code ou Codex y ont travaillé, dans un terminal, VS Code, l’app de bureau de Claude ou l’app Codex.
  - Les sessions exécutées par un script ou un autre programme (comme `codex exec` ou l’Agent SDK), les sessions qu’un agent a démarrées pour une partie de son travail (sous-agents) et les sessions propres à Hydor ne comptent pas.
  - Une session dans un sous-dossier d’un dépôt Git compte pour tout le dépôt.
- **Les projets propres à Codex** : les projets que vous gardez dans l’app Codex, y compris les dossiers qu’elle conserve pour vos projets ChatGPT, deviennent des projets dès qu’une session a travaillé dans l’un de leurs dossiers. Le projet prend le nom que lui donne Codex, son premier dossier comme dossier propre du projet, et ses autres dossiers comme dossiers avec lesquels le projet travaille.
- **Ce qui est écarté** : votre dossier personnel ; les dossiers cachés (hormis les dossiers des projets propres à Codex) ; les dossiers temporaires ; les dossiers que l’app crée pour elle-même (dossiers de tâche, exécutions des apps, worktrees et ses données) ; les dossiers que vous avez marqués **Pas un projet** ; et les dossiers qu’un projet a déjà : son dossier propre, un dossier avec lequel il travaille, ou un dossier situé dans l’un d’eux.
- **Quand** : une fois que Hydor a lu vos sessions après son démarrage, puis dans la minute environ qui suit de nouvelles sessions.
- **Son nom** : le nom que vous avez donné au dossier dans la barre latérale (**Renommer**), sinon le nom du projet Codex, sinon le nom du dossier lui-même. Si un projet porte déjà ce nom, le nom du dossier parent est placé devant (« client/app »), puis un numéro.
- **Dans la barre latérale** : son groupe est celui du projet, avec sa marque et son nom et, après le nom, les marques des programmes où il a été trouvé.
  - Pointez le nom, ou ouvrez le **⋯** du titre, pour voir d’où viennent ses sessions (**Démarrée en dehors de Hydor**), comme pour le groupe d’un dossier.
  - Ses détails s’ouvrent comme ceux de n’importe quel projet (voir [Ouvrir les détails d’un projet](#open-a-projects-details)) ; ils n’indiquent pas où le projet a été trouvé.
- **Un projet comme les autres** : son dossier propre est le dossier où ces sessions se sont exécutées, et rien n’est déplacé ni copié.
  - Il a des documents, des compétences, des consignes, un agent, des fichiers et du partage comme n’importe quel projet, et vous pouvez le renommer, le décrire ou le supprimer.
  - Les compétences propres à Claude Code dans le `.claude/skills` du dossier s’affichent dans son onglet **Compétences** comme avant, et le CLAUDE.md ou l’AGENTS.md du dossier est toujours lu par les agents comme avant.
- **Si vous le supprimez**, Hydor ne le recrée pas, et vous pouvez toujours créer vous-même un projet pour ce dossier (voir [Supprimer un projet](#delete-a-project)).

Pour voir quels projets sont venus de cette façon, cherchez les marques de programme après le nom d’un projet dans la barre latérale, ou demandez à un agent.

### Dossiers dans lesquels vous travaillez, pas encore dans un projet

Un dossier dans lequel travaillent au moins deux de vos sessions, et qu’aucun projet n’a encore, a son propre groupe dans la barre latérale, sous **Projets**, portant le nom du dossier. Pointez son titre et ouvrez son **⋯** pour trouver **En faire un projet** : la fenêtre **Nouveau projet** s’ouvre avec ce dossier choisi et son nom déjà saisi. Le même menu propose **Renommer**, **Utiliser le nom du dossier** (une fois que vous l’avez renommé) et **Ouvrir dans Fichiers**.

Quand vous créez vous-même un projet pour un dossier (ou depuis la fenêtre **Nouveau projet**), les dossiers dans lesquels vos sessions ont travaillé récemment, au cours des 90 derniers jours, ou dont elles ont modifié des fichiers en travaillant ailleurs, et qu’aucun projet n’a encore, apparaissent sous **Utilisés récemment, dans aucun projet**, de sorte qu’un seul geste suffit pour en choisir un (voir [Créer un projet](#make-a-project)).

La page Projets liste les mêmes dossiers sous ses cartes, sous **Dossiers dans lesquels vous travaillez**, chacun avec **Créer un projet** (voir [Retrouver tous vos projets](#find-all-your-projects)). Les plus utilisés, et les plus récents, viennent en premier. Un dossier situé dans un projet géré avec Git compte pour tout le projet.

Les dossiers dans lesquels vous travaillez avec Claude Code et Codex deviennent d’eux-mêmes des projets : ceux-ci sont donc surtout des dossiers dans lesquels vous avez travaillé depuis Hydor. Votre dossier personnel, les dossiers cachés, les dossiers temporaires et les dossiers que l’app crée pour elle-même (dossiers de tâche, exécutions des apps, worktrees) ne sont jamais suggérés.

Dès qu’un projet a un dossier, comme dossier propre ou comme l’un des dossiers avec lesquels il travaille, ce dossier disparaît de la liste. Pour empêcher Hydor de faire de lui-même un projet d’un dossier, demandez à un agent : il tient une liste des dossiers qui ne sont pas des projets, et supprimer un projet y ajoute son dossier (voir [Supprimer un projet](#delete-a-project)).

## Démarrer une session dans un projet

Vous démarrez une session dans un projet depuis le projet lui-même, ou en le choisissant sur la page de démarrage.

![Le menu des dossiers de la page de démarrage : les projets les plus récemment actifs, puis les dossiers et un nouveau dossier de tâche](images/projects-start.webp)

Il y a deux façons de faire :

- **Depuis le projet** : cliquez sur le crayon au bout de son titre dans la barre latérale, ou sur **Nouvelle session** en haut de ses détails (sur un téléphone, le crayon). La page de démarrage s’ouvre avec le projet choisi et avec ce que vous y aviez choisi auparavant ; si vous n’y avez encore rien choisi, avec son agent s’il en a un.
- **Depuis la page d’accueil**, ouvrez **Dossier** ou le projet actuel dans la zone de message. Le menu contient deux courtes listes et un dernier élément.
  - **Projets** : les cinq les plus récemment actifs (et celui qui est choisi, s’il n’en fait pas partie), chacun avec sa marque, son nom et son dossier. **Nouveau**, à côté du titre, crée un projet et le choisit.
  - **Dossiers** : le dossier en cours d’utilisation et ceux que vous avez utilisés en dernier.
  - **Nouveau dossier de tâche**.
  - Saisissez une partie d’un nom dans le champ en haut pour trouver n’importe quel projet, ou n’importe quel dossier.
  - Le dossier propre d’un projet n’est jamais listé comme un dossier : trouvé par son nom ou son chemin, ou choisi auparavant sur la page de démarrage comme un dossier, c’est le projet, et la session travaille dans le projet.

Quand vous choisissez un projet, la pastille affiche sa marque et son nom à la place d’un dossier, et la session travaillera dans le dossier du projet.

Si vous n’avez encore rien choisi pour ce projet, **Options → Agent** affiche l’agent du projet s’il en a un, ou **Général**. L’agent du projet peut suggérer un programme, un modèle et des autorisations. Si vous avez déjà fait un choix pour ce projet, il s’affiche. Vous pouvez modifier ces réglages avant de saisir votre message et de cliquer sur **Début**.

Chaque projet garde ses propres choix sur la page de démarrage : son programme, son modèle, son effort, ses autorisations, son agent, sa mémoire, son plafond de dépenses, **Confidentielle** et **Nouveau worktree** (voir [Ce dont se souvient la page de démarrage](/guide/sessions#what-the-start-page-remembers)). La page de démarrage retient le projet pour votre prochaine session, sur tout appareil que vous utilisez. Pour retravailler en dehors de lui, choisissez un dossier ou **Nouveau dossier de tâche** dans le même menu. Si un projet que vous aviez choisi est supprimé, la page de démarrage garde son dossier mais plus le projet.

Sur un téléphone, le menu s’ouvre comme une feuille depuis le bas de l’écran, intitulée « Projet ou dossier dans lequel travailler », et le clavier attend que vous touchiez le champ.

Quand le dossier du projet est un dépôt Git, la fin du menu propose **Nouveau worktree**, comme pour tout dossier d’un dépôt : la session travaille alors sur une branche à elle, dans une copie séparée du dépôt (voir [Sessions](/guide/sessions)). Les sessions que vous démarrez à la voix en mode mains libres démarrent à l’endroit choisi en dernier sur la page de démarrage, avec ses choix (voir [Documents, images, vidéos et voix](/guide/documents-voice)).

## Déplacer une session vers un autre projet

Une session que vous avez démarrée dans un projet, ou dans aucun, peut appartenir à un autre. Dans la barre latérale, ouvrez le menu de la session (**⋯** ou clic droit) → **Déplacer vers un projet**, puis choisissez le projet (une zone de recherche apparaît au-delà de huit projets ; celui où elle se trouve est coché), ou **Aucun projet**. Vous pouvez aussi faire glisser sa ligne sur le titre d’un projet dans la liste. Une ligne du menu indique : « Elle continue de travailler dans son dossier : seul son projet change. »

![Le menu d’une session avec Déplacer vers un projet ouvert : les projets au choix, et Aucun projet](images/projects-move.webp)

Ce qui change, et ce qui ne change pas :

- **Son projet change** : dès son prochain message, la session suit donc les consignes du nouveau projet et reçoit ses documents, ses compétences et ce que les sessions précédentes du projet ont appris. L’historique propre de la session reste tel qu’il était.
- **Son dossier de travail ne change pas** : les fichiers qu’elle crée vont toujours là où elle travaillait. Pour travailler dans le dossier du nouveau projet, démarrez plutôt une session dans ce projet.
- **Elle quitte son dossier de la barre latérale**, car un dossier appartient au projet dans lequel il a été créé. Placez-la ensuite dans l’un des dossiers du nouveau projet, si vous le souhaitez (voir [Ranger les sessions dans des dossiers](/guide/start#sort-sessions-into-folders)).
- **Ses sessions de sous-agents Hydor la suivent**, quelle que soit leur profondeur.

Un message indique où elle est allée, avec **Annuler**. Pour déplacer beaucoup de sessions à la fois, sélectionnez-les d’abord (voir [Sélectionner plusieurs sessions](/guide/start#select-several-sessions)) : **Déplacer vers un projet** dans la barre fait la même chose pour toutes. Depuis un terminal, `hydor sessions move` le fait aussi (voir [Le terminal](/guide/terminal)).

## Les détails d’un projet

Ouvrez-les comme décrit dans [Ouvrir les détails d’un projet](#open-a-projects-details). Leurs onglets sont **Vue d’ensemble**, **Fichiers**, **Jeu** (pour les projets individuels), **Mémoire**, **Recherche** (uniquement dans un projet qui contient des recherches : voir plus bas), **Compétences**, **Agents**, **Règles** et **Paramètres**. Sur la page du projet, **Sessions** affiche les conversations les plus récentes en premier. **Fichiers** compte une seule fois chaque élément conservé et chaque fichier situé à la racine du dossier du projet.

**Mémoire** et **Compétences** affichent un compteur, sauf sur un téléphone, où les onglets omettent leurs compteurs. Sur un téléphone (ou dans une fenêtre étroite), les onglets qui ne tiennent pas sont sous **Plus**, au bout de la rangée : touchez-le pour afficher un menu qui les regroupe. Quand l’un d’eux est ouvert, son nom s’affiche à la place de **Plus**. Chaque onglet s’affiche immédiatement.

### Le menu du projet

**Plus** (⋯) dans l’en-tête propose :

- **Ouvrir son dossier dans Fichiers** : le dossier du projet sur la page Fichiers.
- **Afficher dans le Finder**, **Afficher dans l’Explorateur de fichiers** ou **Afficher dans le dossier** : dans l’app de bureau, le dossier du projet sélectionné dans le gestionnaire de fichiers du système (voir [Travailler avec des fichiers et des dossiers](/guide/files-git#work-with-files-and-folders)).
- **Seulement ses sessions dans la barre latérale** : la liste des sessions n’affiche que les sessions du projet, comme le filtre de la barre latérale (voir [Afficher les sessions d’un seul projet dans la barre latérale](#show-one-projects-sessions-in-the-sidebar)). Choisissez-le de nouveau pour revoir toutes les sessions.
- **Notifications** : **Tout**, **Seulement quand il faut mon intervention** ou **Aucun** pour toutes les sessions du projet, pendant une heure, jusqu’à demain matin ou jusqu’à ce que vous le changiez (voir [Mettre une session ou un projet en sourdine](/guide/inbox#mute-a-session-or-a-project)). Le même menu se trouve sur le titre du projet dans la barre latérale.
- **Partager avec des personnes** : invitez quelqu’un (un directeur de thèse, un étudiant) à voir le projet et à commenter ses documents via un lien qui lui est propre (voir [Partager un projet avec des personnes](#share-a-project-with-people)).
- **Envoyer vers une autre machine…** : copiez le projet vers une autre machine qui exécute Hydor, déplacez-le là-bas, gardez-le synchronisé avec une copie qui s’y trouve, ou liez-le au projet du même dossier qui s’y trouve quand les deux machines ont déjà ce dossier (voir [Envoyer un projet vers une autre machine](#send-a-project-to-another-machine)).
  - Cette entrée apparaît dès que vous avez une autre machine dans [Paramètres → Machines](/settings?s=machines) ou, sur les pages de cette machine, tant qu’une machine qui utilise celle-ci est connectée (voir [Envoyer vers une machine qui utilise celle-ci](#send-to-a-machine-that-uses-this-one)), et pas pour un groupe.
- **Sauvegarde de la mémoire…** ouvre la boîte de dialogue de sauvegarde et de restauration de ce projet.
- **Ajouter une machine à synchroniser…** ajoute une autre machine à partir de l’Hydor qui assure la synchronisation. Pour plusieurs copies, utilisez l’état de la synchronisation pour gérer chaque machine.
- **Synchroniser maintenant** et **Arrêter la synchronisation** : uniquement pour un projet synchronisé avec une copie, ou lié par un dossier partagé. **Synchroniser maintenant** apparaît sur la machine qui garde le lien (**Synchroniser quand même** à la place quand un tour est retenu), et **Arrêter la synchronisation** sur les deux (voir [Garder deux copies synchronisées](#keep-two-copies-in-sync)).
- **Supprimer le projet** (voir [Supprimer un projet](#delete-a-project)).

### Vue d’ensemble

Le projet en un coup d’œil, sous forme de cartes :

- **Jobs**, en haut, seulement tant que le projet a des [jobs](/guide/jobs) en cours ou en attente, ou des serveurs laissés en marche : jusqu’à six (trois sur téléphone), avec leur progression, le temps restant et ce qu’ils attendent.
  - Cliquez sur l’un d’eux pour ouvrir son panneau, avec ses détails et sa sortie ; son menu ⋯ propose **Détails et sortie**, **Ouvrir la session** (**Ouvrir l’exécution** pour une exécution d’Expériences), **Modifier les étiquettes…**, et, pour un job en cours, **Déplacer vers Serveurs** (ou **Déplacer vers En cours d’exécution**) et **Arrêter**.
  - **Tous les traitements** (**Tout** et leur nombre, quand il y en a plus que la carte n’en montre) ouvre Jobs avec seulement les jobs de ce projet (voir [Voir les jobs d’un projet](/guide/jobs#see-one-projects-jobs)).
  - La carte d’un groupe reprend aussi les jobs de ses projets.
- **Sessions** : les sessions du projet (démarrées dans le projet, ou travaillant dans son dossier, dans Hydor, Claude Code ou Codex), celle qui a travaillé le plus récemment en premier.
  - Chacune a l’icône de son agent, son titre, ce qu’elle fait pendant son exécution (**En cours**, **Votre intervention est requise**, **Prêt** ; pas sur téléphone) et depuis combien de temps elle a travaillé. Cliquez sur l’une d’elles pour l’ouvrir.
  - Au-delà de six, **Tout** affiche le reste.
  - S’il n’y en a encore aucune, la carte indique qu’une nouvelle session travaille dans le dossier du projet, avec ses consignes, ses documents et ses compétences, et propose **Nouvelle session**.
- **Fichiers** : les fichiers les plus récents du projet, jusqu’à six, sous forme de vignettes avec leurs images : ce qui a été gardé dans le projet (pages, documents, diapositives, images…) et les fichiers en haut de son dossier, le dernier modifié en premier (le fichier propre d’un élément gardé n’apparaît qu’une fois, comme élément).
  - Cliquez sur l’un d’eux pour l’ouvrir. **Tous les fichiers** ouvre l’onglet **Fichiers**.
  - La carte n’apparaît que si le projet a des fichiers.
- **Utilisation** (à côté, en haut ; en dessous sur téléphone), dès que le projet a des sessions : ce que coûteraient les tokens de ses sessions aux tarifs de l’API (**Coût API (est.)**), combien de tokens elles ont lus et écrits, et jusqu’à cinq de ses modèles, le plus coûteux en premier, chacun avec son coût, une barre pour sa part et ses tokens.
  - **30 jours** ou **Depuis toujours** choisit la période, et ce navigateur garde votre choix.
  - **Voir dans Activité** ouvre la page Activité pour ce projet seul (voir [Voir ce que les agents ont fait au fil du temps](/guide/usage#see-what-the-agents-did-over-time)).
- **Partagé avec** (à côté, en dessous sur téléphone), dès que vous partagez le projet avec quelqu’un : chaque personne, avec ses initiales et sa dernière action (« A commenté « Chapitre 3 » · il y a 2 h », « Pas encore ouvert »). Cliquez sur l’une d’elles, ou sur **Part**, pour voir et modifier les personnes avec qui il est partagé (voir [Partager un projet avec des personnes](#share-a-project-with-people)).
- **Toutes les sessions d’ici** (à côté, en dessous sur téléphone) : ce que reçoit chaque session du projet.
  - **Dossier** : son dossier, et combien d’autres dossiers elle utilise (cliquez pour l’onglet **Fichiers**).
  - **Consignes** : le début de ses consignes (cliquez pour **Paramètres**).
  - **Mémoire** : ce qu’il retient, en une ligne : « 12 notes · 8 articles · 5 documents », les articles n’apparaissant que si sa mémoire wiki est activée (cliquez pour l’onglet **Mémoire**).
  - **Compétences** : combien il en a en propre.
  - **Démarre comme** : son agent.
- **Les projets qu’il réunit**, pour un groupe : chacun de ses projets, avec son nombre de sessions. Cliquez sur l’un d’eux pour l’ouvrir.
- **D’où il vient**, sous son dossier dans **Toutes les sessions d’ici**, pour un projet envoyé depuis une autre machine : « Copié depuis laptop · 27 nov. » ou « Déplacé depuis laptop · 27 nov. ». Un projet synchronisé, ou lié par un dossier partagé, l’indique sous son nom à la place (voir [Voir et contrôler la synchronisation](#see-and-control-the-syncing)).

### Fichiers

Les fichiers du projet : ce qui y est gardé, son dossier et les autres dossiers avec lesquels il travaille. L’onglet affiche un dossier comme le fait la [page Fichiers](/guide/files-git#browse-a-folder) : ouvrir, sélectionner plusieurs éléments, glisser, et le menu de chaque vignette ou ligne. Un fichier s’ouvre dans une fenêtre au-dessus de la page.

![L’onglet Fichiers d’un projet : les dossiers avec lesquels il travaille, ce qu’il a gardé et les fichiers de son dossier sous forme de vignettes avec leurs images](images/projects-files.webp)

- Au-dessus du dossier, une pastille pour chacun : le dossier propre du projet, portant le nom du projet, et chaque dossier avec lequel il travaille, portant son nom. Cliquez sur l’une d’elles pour l’afficher.
- **Joindre un dossier** ajoute un de vos dossiers pour que le projet travaille avec, là où il se trouve : cherchez-le par son nom ou saisissez son chemin. Rien n’est copié. Jusqu’à 12.
- ✕ sur la pastille d’un dossier l’écarte du projet ; le dossier lui-même reste tel quel. Le message propose **Annuler**.
- **Ouvrir dans Fichiers** ouvre le dossier sur la page Fichiers. Dans l’app de bureau, **Afficher dans le Finder**, **Afficher dans l’Explorateur de fichiers** ou **Afficher dans le dossier** (dans le menu du projet) l’affiche dans le gestionnaire de fichiers du système.

**Vignettes et liste.** Les fichiers s’affichent sous forme de vignettes avec images, sauf si vous avez choisi vous-même **En liste** (le commutateur à la fin de la barre garde votre choix sur ce navigateur). Chaque vignette a une image en haut, un petit badge indiquant son type pour les documents et assimilés (PDF, Word, Sheet, Slides, Notebook…), son nom et la date de sa modification (« Modifié il y a 2 h ») ; son menu ⋯ apparaît quand vous la pointez.

L’image de la vignette dépend du fichier :

| Fichier | Son image |
|---|---|
| Images | l’image elle-même |
| Vidéos | une image extraite |
| PDF | la première page |
| Fichiers Word, PowerPoint, Excel et OpenDocument | la première page, diapositive ou les premières cellules |
| Pages web et notebooks | son aspect à l’ouverture |
| Fichiers texte, Markdown, code, CSV et JSON | les premières lignes |
| Tout le reste | l’icône de son type |

La liste affiche les images sous forme de petites miniatures à la place des icônes (voir [Parcourir un dossier](/guide/files-git#browse-a-folder)).

**Ce que le projet garde.** Chaque élément gardé dans le projet est aussi un fichier à part entière dans le dossier du projet, portant le nom de son titre : les pages, designs, présentations, documents, feuilles de calcul, documents LaTeX, notebooks et diagrammes que les agents ont créés et que vous avez gardés, les pages web enregistrées, ainsi que les images, vidéos et sons que vous avez gardés.

Il apparaît dans la grille parmi les autres fichiers, dans le dossier où se trouve son fichier, avec un badge indiquant ce que c’est, et un clic l’ouvre dans son propre éditeur ou visionneuse (voir [Les éléments gardés sont aussi des fichiers](/guide/files-git#kept-things-are-files-too)).

Les tableaux de bord, dont les cartes sont dynamiques, et tout ce qui n’a pas de fichier propre apparaissent en haut du dossier propre du projet (pas dans ses sous-dossiers, ni dans les dossiers avec lesquels il travaille), après les dossiers et avant les fichiers, le plus récent en premier :

- Chacun affiche son image et son type dessus.
- Son menu ⋯ propose ce qui lui convient, comme **Modifier**, **Renommer**, **Partager avec des personnes**, **Déplacer vers un autre projet**, **Dupliquer** et **Supprimer**.
- Le champ **Find in** au-dessus les filtre avec les fichiers.

Ce que vous gardez dans une session sans projet reste avec cette conversation (voir [Garder une page](/guide/library#keep-a-page)).

**Ajouter des fichiers.**

- **Importer** dans la barre importe des fichiers tels quels dans le dossier affiché ; sa flèche (**Autres façons de téléverser**) propose **Importer des fichiers** et **Importer un dossier**, qui apporte le dossier avec ses fichiers. Un fichier Word, une feuille de calcul ou un fichier LaTeX s’ouvre dans les éditeurs de l’app, comme sur la page Fichiers.
- Déposez des fichiers ou des dossiers depuis votre ordinateur n’importe où sur l’onglet : « Déposez pour ajouter à « Thèse » » s’affiche pendant qu’ils le survolent. Sur téléphone, le **+** rond en bas (**Ajouter à ce dossier**) propose les mêmes entrées.
- **Nouveau** propose **Nouveau dossier**, **Nouveau fichier** et **Nouveau notebook**, **Importer des fichiers** et **Importer un dossier**.
  - En dessous se trouvent les éléments que crée l’app : **Document**, **Diapositives**, **Feuille de calcul**, **Page**, **Design**, **LaTeX**, **Diagramme**, **Tableau de bord** et **Image**. Chacun ouvre la boîte de dialogue Nouveau pour ce type, avec ce projet sélectionné (voir [Créer une page](/guide/library#make-a-page)).
  - Quand un dossier situé dans le dossier du projet est ouvert, le nouvel élément est créé dans ce dossier.

Pour ajouter des fichiers depuis un autre endroit de l’app, utilisez **Ajouter à un projet** sur la page Fichiers, dans la fenêtre d’un fichier ou sur les cartes de fichiers d’un agent : un fichier est copié dans le dossier du projet (ou dans un dossier que vous choisissez à l’intérieur), un dossier rejoint ceux avec lesquels il travaille (voir [Ajouter des fichiers à un projet](/guide/files-git#add-files-to-a-project)).

### Jeu

Dans un projet individuel, ouvrez **Jeu**. Hydor recherche dans les fichiers du projet les moteurs de jeu et les versions jouables dans un navigateur. Vous pouvez connecter un éditeur dans **Outils**. Si vous souhaitez utiliser un service payant, vous pouvez le configurer séparément.

Le plugin **Game development** est activé par défaut. Ses compétences sont automatiquement à la disposition des agents. Au démarrage de l’agent, Hydor charge les outils MCP du plugin si vous avez demandé à l’agent de créer un jeu ou si Hydor reconnaît le projet en cours comme un projet de jeu. Si vous désactivez ou supprimez le plugin dans **Plugins**, Hydor conserve votre choix.

- Dans **Lecture**, ouvrez une version pour navigateur ou créez un jeu de départ en HTML avec Phaser (2D) ou Three.js (3D). Ces jeux chargent leur moteur depuis le CDN de jsDelivr. Utilisez **Enregistrer les modifications** pour conserver la vitesse et la graine du jeu de départ. Vous pouvez annuler la modification tant que l’aperçu reste ouvert.
- Si le jeu communique son état, vous pouvez le mettre en pause et avancer image par image. Cliquez sur **Enregistrer** pour enregistrer vos actions, jouez, puis cliquez sur **Arrêter l’enregistrement** et **Enregistrer le test**. Restaurer un point de contrôle rétablit uniquement l’état du jeu en cours.
- Dans **Tests**, rejouez un test enregistré avec sa version d’origine du jeu pour voir si les objets de la scène correspondent à ceux de l’enregistrement à la dernière image.
- Dans **Ressources**, prévisualisez des modèles glTF ou GLB dont les ressources sont intégrées, découpez une planche de sprites en images et superposez l’image précédente en transparence. Vous pouvez aussi essayer des shaders de fragments et lire des fichiers audio ou vidéo. Pour les scènes et les prefabs de Godot et Unity au format texte, sélectionnez un objet pour voir ses propriétés.
- Dans **Design**, créez ou ouvrez `GAME.md` pour y consigner les commandes, les références visuelles et les objectifs des tests de jeu.

### Mémoire

Ce dont le projet se souvient, dans une seule liste : ses notes, les articles de son wiki, ses documents et ses résultats. Une zone de recherche en haut les parcourt tous à la fois, **Ajouter** permet d’ajouter une note, des fichiers ou un dossier à tenir à jour, et les pastilles **Tout**, **Notes**, **Wiki**, **Documents** et **Résultats** restreignent la liste.

Cliquez sur une ligne pour l’ouvrir à droite (sur téléphone, elle prend la place de la liste). Un lien vers une pastille ouvre le projet sur celle-ci, de même que les anciennes adresses des onglets Knowledge et LLM Wiki.

![L’onglet Mémoire d’un projet : ses notes, articles de wiki, documents et résultats dans une seule liste](images/projects-memory.webp)

- **Notes** : les notes de mémoire que les agents ont gardées sur le projet, telles que les liste [Paramètres → Mémoire](/settings?s=memory), avec le profil du projet en premier. Ce sont les courts faits avec lesquels démarre chaque session du projet (voir [Mémoire](/guide/memory)).
- **Wiki** : les articles et les sources de la mémoire wiki du projet, à lire. Les agents l’écrivent ; vous la lisez ici. Le menu **⋯** propose ses jobs et **Mises à jour du wiki…** (voir [Mémoire wiki](/guide/wiki-memory#a-projects-memory-tab)).
- **Documents** : les documents propres au projet, que seules ses sessions consultent, et les dossiers qu’il tient à jour. Voir [Donner à un projet ses propres documents](#give-a-project-documents-of-its-own).
  - Les documents nouveaux et modifiés mettent aussi à jour les notes et le wiki du projet tant que la Mémoire wiki et **Apprendre des nouveaux documents** sont activés (voir [Apprendre des nouveaux documents](/guide/wiki-memory#learn-from-new-documents)).
  - Pour un projet qui a plus de documents que son wiki n’en lit (100 au départ), le wiki lit les documents épinglés, ceux que les agents ont le plus utilisés et les plus récents, jusqu’à ce nombre, et la pastille l’indique : « Son wiki lit 100 de ses 240 documents : les épinglés, les plus utilisés et les plus récents. Les agents les parcourent tous. »
  - Cliquez sur un document et activez **Lire dans la mémoire wiki** pour l’épingler (voir [Quand un projet a trop de documents](/guide/wiki-memory#when-a-project-has-too-many-documents)).
- **Résultats** : ce que le projet a essayé et ce qui en est sorti, impasses comprises, chacun avec son verdict et ses preuves (voir [Résultats](/guide/memory#findings-what-was-tried-and-what-came-of-it)).

### Recherche

Un projet qui comporte des travaux de recherche affiche cet onglet, après **Mémoire**, dès qu’il en a (les essais d’une commande ne comptent pas) :

- des exécutions d’[Expériences](/guide/experiments) lancées dans son dossier ou en dessous,
- un [résultat](/guide/memory#findings-what-was-tried-and-what-came-of-it) du projet, ou
- une [évaluation](/guide/experiments#evaluations-keeping-score-the-same-way) dans son dossier (une évolution appartient à son évaluation).

L’onglet est un point du matin, de haut en bas, sur ce qu’ont fait vos agents et sur ce qui a besoin de vous. Il se met à jour tout seul pendant que vous le regardez, quand des exécutions changent et toutes les demi-minutes.

![L’onglet Recherche d’un projet : ce qui vous attend, ce qui s’est passé récemment et où en est chaque évaluation](images/projects-research.webp)

- **En attente de votre réponse** : des cartes, trois au maximum, puis **N de plus** ; s’il n’y a rien, « Rien ne vous attend. » Ce qui retient des exécutions (exécutions retenues à votre limite d’heures de GPU pour les agents, puis fichiers scellés qui diffèrent) vient en premier, puis le reste, du plus récent au plus ancien.
  - **Exécutions retenues à votre [limite d’heures de GPU pour les agents](/guide/experiments#what-agents-may-use-gpu-hours)** : « 3 exécutions attendent : les agents ont utilisé les 100 heures de GPU que vous autorisez sur sept jours », avec **Les laisser s’exécuter** (ces exécutions, au-delà de la limite) et **Modifier la limite…**. Une recherche retenue à cette limite a sa propre carte, avec **La laisser s’exécuter** (toute la recherche) et **L’ouvrir**.
  - Une question, une approbation ou un formulaire qu’un agent du projet a demandé : la question, le moment où elle a été posée et dans quelle session. Une question avec quelques choix uniques les affiche sous forme de boutons qui y répondent aussitôt ; **Répondre dans la session** ouvre la session pour tout le reste.
  - Un objectif qui attend votre réponse (ses vérifications à valider, quelque chose que vous seul pouvez donner, une pause, une question) : **Répondre dans la session** ou **Ouvrir la session**.
  - **Les fichiers scellés d’une évaluation diffèrent** : le nombre de fichiers, avec **Voir ce qui a changé** (la liste des changements de l’évaluation elle-même, où vous pouvez les remettre en place ou sceller de nouveau).
  - **Mesurer la référence d’une évaluation** qui n’en a pas : **Mesurer la référence** met ses exécutions en file, comme sur la page de l’évaluation ; **L’ouvrir** affiche l’évaluation.
  - **Exécuter le test final ?** quand un objectif a atteint son score et que le test final de l’évaluation n’a pas été exécuté depuis : **Exécuter le test final…** demande confirmation, comme la page de l’évaluation, avant que quoi que ce soit ne démarre ; **Pas encore** masque la carte jusqu’à ce que l’évaluation ait un nouveau meilleur score. Les agents n’exécutent jamais le test final et ne voient jamais ses chiffres.
  - **Une recherche que l’app a mise en pause** (une évolution, avec sa raison) : **Reprendre** la poursuit, **L’ouvrir** affiche la recherche.
- **Depuis votre dernière visite**, avec à droite le moment de cette visite ; à la première visite, **Les sept derniers jours**. Du plus récent au plus ancien, six lignes, puis **Afficher N de plus**, sous le nom des jours quand la période couvre plus d’un jour.
  - Les résultats enregistrés depuis (avec leur verdict comme dans la Mémoire ; cliquez sur l’un d’eux pour le lire là-bas).
  - Les exécutions terminées depuis : une ligne par expérience, nommée par son titre quand elle en a un ; et une de plus, avec **Voir les exécutions**, quand plusieurs ont échoué pour la même raison : « 4 exécutions ont manqué de mémoire avec des lots de 4096, le même réglage à chaque fois ».
  - Les recherches qui ont essayé d’autres versions, les tours qu’un objectif a terminés et un nouveau meilleur score.
  - Une exécution échouée qui a été relancée par une tentative ensuite terminée n’a pas besoin d’être examinée : la ligne de son expérience indique « 2 ont échoué et ont été relancées », et elle ne figure pas parmi les échecs.
  - Les exécutions archivées sont laissées de côté ici et dans le reste de l’onglet.
  - Ce qui est nouveau reste marqué pendant cette visite ; votre prochaine visite repart de maintenant.
- **Où en est-on**, pour chaque évaluation du projet (des pastilles permettent de passer de l’une à l’autre, celle notée en dernier d’abord) : où en est son meilleur score par rapport à la référence, dans les propres mots de l’évaluation, et si le test final a été exécuté, puis un graphique de tous les scores dans le temps.
  - Le graphique a un point par score, le meilleur jusqu’ici en ligne en escalier, la référence en pointillés, les scores échoués en petites marques rouges en bas, chaque palier portant le nom de ce qui a été mesuré (le titre du commit, sinon la branche ; sur téléphone, seulement le meilleur actuel).
  - Cliquez sur un point pour voir ce score. Un palier n’est nommé que si son nom tient dans la place disponible, et un nom long est coupé.
  - En dessous : **Meilleur**, **Référence**, **Scores** et **Résultats** (cliquez dessus pour les ouvrir dans la Mémoire).
  - Un projet sans évaluation affiche « Ce projet n’a pas encore de moyen de tenir les scores », avec **Nouvelle évaluation…** (l’éditeur d’évaluation, pour ce dossier) et **Demander à un agent d’en mettre une en place** (une nouvelle session dans le projet avec la demande écrite, mais non envoyée).
- **En cours et en attente**, avec un lien vers **Expériences** : les exécutions du projet qui tournent (où elles en sont, et le temps restant approximatif quand l’app le connaît) et celles qui attendent (un GPU, une place libre, la file du cluster ou la nuit ; « démarre vers 14:20 » quand l’app peut le dire), les recherches et les objectifs en cours.
  - Au-delà de quatre lignes, elles sont regroupées en décomptes tels que « 9 exécutions attendent un GPU ».
- **Cette semaine** : les heures de GPU des exécutions du projet sur les sept derniers jours (GPU multipliés par heures d’exécution), et ce que les modèles de ses sessions auraient coûté aux tarifs de l’API, avec le nombre de sessions.
  - Quand vous [limitez les heures de GPU des agents](/guide/experiments#what-agents-may-use-gpu-hours), les heures affichées sont à la place celles que les exécutions de tous les agents sur cet ordinateur ont utilisées sur cette limite (« 61 heures de GPU sur 100 »), avec une fine barre.

### Compétences

Toutes les compétences dont disposent les sessions du projet : les siennes, celles de votre bibliothèque de compétences, et celles propres à Claude Code et à Codex, chacune avec un interrupteur pour ce projet seul. Voir [Donner à un projet ses propres compétences](#give-a-project-skills-of-its-own).

### Agents

Les agents qui travaillent uniquement dans ce projet, en équipe : pour chacun, ce qui le déclenche (**Vous demandez**, et ses planifications avec la date de leur prochaine exécution) et, en dessous, les agents auxquels il confie du travail, reliés par des lignes.

- Cliquez sur un agent pour le voir à côté du tableau : où il travaille, avec quoi il réfléchit, ce qu’il peut faire, qui le sollicite et ce qu’il a dépensé ce mois-ci, avec **Démarrer une session** (dans ce projet) et **Ouvrir** (sa page).
- Sous le tableau, **Également proposés ici, depuis Partout** liste les agents qui travaillent partout.
- **Nouvel agent ici** en crée un qui travaille dans ce projet (voir [Agents](/guide/agents)).

Un projet peut avoir un agent conçu pour lui, avec **Un agent pour lui** quand vous créez le projet, ou **En créer un pour ce projet** sur cet onglet tant qu’il n’en a pas :

- Quand le projet en dit assez sur lui-même (de quoi il s’agit et ses consignes, ou un README ou des notes d’agent dans son dossier), le modèle d’appoint rédige un agent adapté, à partir du modèle de son type.
- Quand il en dit peu, l’agent est le modèle de son type, d’après ce que contient son dossier ou les mots avec lesquels il a été décrit (le tableau ci-dessous).
- Sans rien pour se guider, c’est l’agent de projet par défaut.

| Le projet porte sur | Son agent |
|---|---|
| Un logiciel | un ingénieur |
| Un site web | un développeur web |
| Des expériences d’apprentissage automatique | un chercheur en apprentissage automatique |
| Des données | un analyste |
| Un article en LaTeX | un rédacteur d’articles |
| Des articles et des rapports à lire | un chercheur |
| Des documents | un rédacteur |
| Des images et des vidéos | un designer |
| Des diapositives | un présentateur |

L’agent porte le nom du projet (« Ingénieur de la boutique ») et travaille uniquement dans ce projet et son dossier. Les nouvelles sessions utilisent cet agent, sauf si le projet en désigne un autre. Vous pouvez le modifier comme vos autres agents. Lorsque vous créez un projet depuis la page d’accueil, **Options → Agent** sélectionne l’agent du projet dès qu’il est prêt, sauf si vous en avez sélectionné un autre entre-temps.

### Règles

Ce que toute session du projet a le droit de faire : ses propres règles, conservées avec les règles de toutes les sessions (la plus stricte l’emporte), sous **Règles**. Écrivez-en une nouvelle sous **Nouvelle règle** et appuyez sur **Créer la règle** : Hydor vous la présente avec des étapes qu’elle couvrirait et d’autres qu’elle ne couvrirait pas, avant que vous l’enregistriez. **Tester une règle** montre ce que feraient les règles pour une étape dans ce projet. Voir [Règles : ce que les agents peuvent faire](/guide/sessions#rules-what-agents-may-do).

### Paramètres

Tout ce qui concerne le projet lui-même, en huit parties, chacune avec une ligne sur son rôle :

![L’onglet Paramètres d’un projet : son nom et sa couleur, ses consignes, les notifications, le démarrage de ses sessions et la mémoire wiki](images/projects-settings.webp)

- **Le projet** : son **Nom** (à côté de sa marque, dans la couleur choisie), **De quoi il s’agit** et **Sa couleur**.
- **Ce que suivent tous ses agents** : ses **Consignes des agents**, comme lors de sa création.
- **Titres de ses sessions** : des règles écrites en toutes lettres sur la façon de nommer ses sessions (« Commencer par le numéro du ticket, comme PAY-123. », « Écrire les titres en grec. »), ajoutées aux règles de [Paramètres → Général → Règles de titre](/settings?s=general&find=Title%20rules) quand le modèle d’appoint nomme une session du projet (voir [Le titre d’une nouvelle session](/guide/sessions#start-a-session)). Elles s’enregistrent avec le reste du formulaire.
- **Notifications** : **Tout**, **Seulement quand il faut mon intervention** ou **Aucun** pour ses sessions, et pour combien de temps (**Pendant une heure**, **Jusqu’à demain**, **Jusqu’à ce que je le change**). Le choix s’enregistre aussitôt. Le choix propre à une session l’emporte (voir [Mettre une session ou un projet en sourdine](/guide/inbox#mute-a-session-or-a-project)).
- **Comment ses sessions démarrent** : sous **Ses sessions démarrent comme**, un choix à toucher :
  - **L’agent choisi sur la page de démarrage** (par défaut) : la page de démarrage garde l’agent que vous avez choisi dans le projet, Général tant que vous n’en choisissez pas un autre.
  - L’un de vos agents, intégré ou à vous. Un projet où vous n’avez encore rien choisi s’ouvre alors sur la page de démarrage avec cet agent.
- **Mémoire wiki** : si le projet tient un wiki d’articles tirés de ses documents et de son travail : **Comme dans les Paramètres (Activé)** (ou **(Désactivé)**, selon la valeur par défaut actuelle), **Activé** ou **Désactivé**. Le choix s’enregistre aussitôt.
  - [Paramètres → Mémoire](/settings?s=memory&find=Wiki%20memory) contient la valeur par défaut pour chaque projet (voir [Mémoire wiki](/guide/wiki-memory#turn-it-on-or-off)).
  - En dessous, **Documents les plus lus pour sa mémoire wiki** vaut **Comme dans les Paramètres (100)** ou **Un nombre propre** : pour un projet qui a plus de documents que ce nombre, son wiki ne lit que ce nombre de documents (les épinglés, les plus utilisés et les plus récents), et les agents les parcourent tous (voir [Quand un projet a trop de documents](/guide/wiki-memory#when-a-project-has-too-many-documents)).
- **Consultable depuis d’autres projets** : un interrupteur, activé par défaut, affiché pour un projet, pas pour un groupe.
  - Activé, les agents de vos autres projets peuvent trouver et lire les notes, le wiki, les documents et les conversations de ce projet quand ils les cherchent (sans jamais les modifier).
  - Désactivé, le projet reste pour lui-même, et ils ne le peuvent pas. Ses propres sessions ne sont pas touchées et peuvent toujours consulter vos autres projets.
  - Le choix s’enregistre aussitôt (voir [Chercher au-delà d’un seul projet](/guide/memory#search-beyond-one-project)).
- **Les projets qu’il réunit** : choisissez ici des projets pour transformer ce projet en groupe (voir [Réunir des projets dans un groupe](#bring-projects-together-in-a-group)).

Dès que vous changez quelque chose, une barre indique **Modifications non enregistrées**, avec **Annuler les modifications** et **Enregistrer** ; elle reste visible pendant le défilement. En bas, **Supprimer le projet** indique ce qui reste, avec son bouton.

## Donner à un projet ses propres compétences

Les compétences sont des méthodes écrites que les agents chargent quand une tâche l’exige (voir [Compétences](/guide/skills)). Votre bibliothèque de compétences est accessible à toutes les sessions ; un projet peut aussi avoir ses propres compétences, que seules ses sessions reçoivent : la manière dont son travail se fait, étape par étape. Par exemple « Citer en APA 7 et vérifier chaque DOI » pour une thèse, ou « ingrédients en grammes, puis étapes numérotées » pour un livre de cuisine familial.

Un projet peut aussi activer ou désactiver n’importe quelle compétence pour ses propres sessions. Les deux se font dans l’onglet **Compétences** du projet.

![L’onglet Compétences d’un projet : ses propres compétences d’abord, puis celles de la bibliothèque, chacune avec un interrupteur pour ce projet](images/projects-skills.webp)

L’onglet liste toutes les compétences que reçoivent les sessions du projet, en groupes comme dans [Paramètres → Compétences](/settings?s=skills), avec une zone de recherche, **Nouvelle compétence**, le menu **⋯**, et des filtres : **Tout**, **Le sien**, **Intégré**, **Les vôtres**, **Des plugins**, **Claude Code et Codex** et **Modifiée ici**. Les compétences propres au projet viennent en premier, sous **Le sien** ; tant qu’il n’y en a aucune, ce groupe explique à quoi elles servent, avec **Nouvelle compétence**.

**Nouvelle compétence** ouvre une fenêtre avec trois champs, puis **Ajouter la compétence** :

- **Nom** : des mots en minuscules séparés par des tirets, par exemple `citation-style`. Les espaces et les majuscules sont convertis ainsi quand vous quittez le champ. Les agents connaissent la compétence par ce nom.
- **Quand l’utiliser** : une ligne, par exemple « À utiliser pour citer une source dans la thèse ». Les agents la voient dans chaque session du projet et ne lisent le reste de la compétence que lorsqu’une tâche correspond.
- **La compétence** : les étapes dans l’ordre, les vérifications et les erreurs à éviter, en Markdown.

Pour modifier une compétence de votre bibliothèque pour ce projet seulement, ouvrez-la dans l’onglet et cliquez sur **Modifier pour ce projet** : elle est copiée dans le projet avec ses autres fichiers (exemples, scripts), et la fenêtre pour la modifier s’ouvre. Celle de la bibliothèque reste telle quelle pour toutes les autres sessions.

Une compétence demande un nom de 2 à 64 caractères, une ligne sur le moment de l’utiliser d’au moins 10 caractères, et des étapes de plus de quelques mots ; la compétence entière compte au plus 20 000 caractères. Une compétence qui semble contenir un mot de passe, une clé ou un jeton est refusée : indiquez plutôt où le secret est conservé.

### Activer ou désactiver une compétence pour ce projet

Chaque compétence de l’onglet a un interrupteur au bout de sa ligne : celles de votre bibliothèque (intégrées, les vôtres et celles de vos plugins), celles du projet, et celles propres à Claude Code et à Codex. Un interrupteur ici ne vaut que pour les sessions de ce projet ; les interrupteurs de [Paramètres → Compétences](/settings?s=skills) valent pour toutes les autres sessions.

- Une compétence réglée à l’inverse des Paramètres indique **Activée ici** ou **Désactivée ici**, et le filtre **Modifiée ici** n’affiche que celles-là. Une compétence désactivée dans les Paramètres apparaît comme **Désactivé** : activez-la pour l’avoir dans ce projet seulement.
- Dans sa fenêtre, une compétence réglée ici indique ce que les Paramètres prévoient pour toutes les autres sessions, et **Suivre les Paramètres** revient à ce réglage. La remettre à la main revient au même.
- Dans le menu **⋯** :
  - **Activer toutes les compétences** et **Désactiver toutes les compétences** activent ou désactivent toutes les compétences que l’onglet liste pour ce projet, après confirmation.
  - **Suivre les réglages par défaut pour toutes les compétences** remet chaque compétence selon les Paramètres, après confirmation.
  - **Modifier les réglages par défaut des compétences pour tous les projets** ouvre Paramètres → Compétences.
  - Tout activer ou désactiver concerne toutes les compétences de l’onglet, y compris celles que les filtres masquent ; les compétences ajoutées plus tard suivent leur réglage habituel, et les sessions déjà en cours gardent le leur jusqu’à leur prochain démarrage.
  - Si les compétences propres à Codex n’ont pas pu être lues, la confirmation le signale, et elles restent telles quelles.

Une nouvelle session du projet reçoit les interrupteurs tels qu’ils sont à son démarrage ; une session déjà en cours garde ce avec quoi elle a démarré, bien que Custom suive un changement des compétences de la bibliothèque et de celles du projet dès son tour suivant.

Les compétences propres à Claude Code et à Codex sont activées ou désactivées pour les sessions du projet sans modifier les réglages de ces agents, et Custom suit aussi ces interrupteurs pour elles. Dans Paramètres → Compétences, une compétence qu’un projet règle à l’inverse l’indique sur sa ligne (« Désactivée dans Thèse »).

### La liste des compétences d’un projet

Chaque compétence propre au projet s’affiche sur une ligne : son nom, quand l’utiliser, et combien de fois les agents du projet (et des groupes qui l’intègrent) l’ont utilisée. Une compétence qui porte le nom d’une compétence de votre bibliothèque a le badge **À la place de celle de la bibliothèque** : les sessions du projet reçoivent celle-ci au lieu de celle de la bibliothèque.

- Cliquez dessus pour lire la compétence et son **Historique** de modifications. **Modifier**, en bas de cette fenêtre, modifie son nom, quand l’utiliser et son texte : un nouveau nom conserve ses autres fichiers, son historique et son interrupteur.
- **Retirer**, dans la même fenêtre, la retire après confirmation. Les sessions du projet ne la voient plus, ou reviennent à la compétence de la bibliothèque du même nom. Les compétences retirées sont listées sous la liste, après **Retirée :** : cliquez sur l’une d’elles pour la rétablir telle qu’elle était.

Dans un groupe, les compétences propres à chaque projet qu’il réunit suivent, sous le nom de ce projet : les sessions du groupe les reçoivent aussi. Modifiez-les dans les détails de ce projet. Les compétences propres à Claude Code et à Codex sont listées pour le dossier du projet : les vôtres, et celles qui se trouvent dans ce dossier (pour Claude Code, dans son `.claude/skills`).

### Comment les agents les reçoivent

Chaque session Claude Code, Codex et Custom démarrée dans le projet reçoit ses compétences avec votre bibliothèque de compétences, selon les interrupteurs du projet :

- **Claude Code** : dans le même plugin nommé « hydor » (hydor:citation-style).
- **Codex** : dans le même dossier supplémentaire de compétences.
- **Custom** : dans sa liste de compétences.

L’agent est aussi informé de celles qui sont propres au projet, et de l’utiliser quand elle convient à la tâche. Custom prend en compte une compétence que vous ajoutez ou modifiez dès son tour suivant ; Claude Code et Codex dès leur prochaine session.

Les compétences sont conservées dans le dossier de données de l’app, et non dans le dossier du projet : vos fichiers restent donc tels quels. Les sessions d’un groupe reçoivent aussi les compétences des projets qu’il réunit (voir [Ce que reçoivent les sessions d’un groupe](#what-sessions-in-a-group-get)).

### Compétences proposées par les agents dans un projet

Après une tâche qui a demandé un réel effort, un agent peut proposer de garder sa méthode comme compétence, ou d’améliorer une compétence qu’il a suivie, et vous l’approuvez, la modifiez ou l’écartez (voir [Approuver, modifier ou écarter une compétence proposée](/guide/skills#approve-edit-or-dismiss-a-proposed-skill)). Quand la session se déroule dans un projet, la carte demande où la conserver, sous **La garder pour** :

- **Toutes les sessions** : dans votre bibliothèque de compétences, comme en dehors d’un projet ;
- le nom du projet : dans les compétences du projet seulement. Pour une amélioration d’une compétence de la bibliothèque, le projet obtient sa propre version avec la modification, et celle de la bibliothèque reste telle qu’elle était.

L’agent suggère l’une des deux ; vous choisissez avant d’approuver. Une amélioration d’une compétence propre au projet ne laisse pas le choix : elle reste au projet.

## Modifier un projet

Ouvrez les détails du projet, allez dans son onglet **Paramètres**, modifiez ce que vous voulez et cliquez sur **Enregistrer**. Les sessions que vous démarrez ensuite dans le projet reçoivent le nouveau nom, la nouvelle description et les nouvelles consignes. Un nouvel agent les applique la prochaine fois que vous choisissez le projet sur la page de démarrage, ou que vous cliquez sur **Nouvelle session** dans ses détails. Le dossier du projet ne change pas : il ne peut pas être déplacé vers un autre dossier.

## Supprimer un projet

1. Ouvrez les détails du projet, et cliquez sur **Plus** (⋯) en haut, ou allez dans son onglet **Paramètres**.
2. Cliquez sur **Supprimer le projet**.
3. L’app demande « Supprimer le projet *nom* ? » Cliquez sur **Supprimer**. Pour un projet trouvé par Hydor, elle ajoute « Hydor l’a trouvé dans les sessions de Claude Code et ne le recréera pas. » (ou de Codex, ou de Claude Code et de Codex).

Supprimer un projet conserve tout ce qu’il contenait :

- **Son dossier** et les fichiers qu’il contient restent là où ils sont, tout comme les dossiers avec lesquels il travaillait.
- **Son dossier est ajouté à la liste Pas un projet** : Hydor ne le proposera plus et n’en refera pas un projet de lui-même. Vous pouvez toujours créer vous-même un projet pour ce dossier (**Nouveau projet** → **Dans un dossier existant**).
- **Ses sessions** restent, et n’appartiennent plus à un projet.
- **Ce qu’il a produit** (pages, designs, documents, images…) reste, sans projet : avec la conversation qui l’a créé, et la zone de recherche (Ctrl+K) le trouve toujours. Sa propre page propose **Déplacer vers un projet** pour le ranger dans un autre. Les fichiers que ces éléments avaient dans le dossier du projet y restent comme de simples fichiers.
- **Ses documents** passent dans les connaissances partagées, si bien que toutes les sessions peuvent désormais les consulter. Pour les garder à part, déplacez leur base de connaissances vers un autre projet (voir [Renommer, déplacer, relire ou supprimer une base de connaissances](#rename-move-read-again-or-delete-a-knowledge-base)).
- **Ses compétences** passent dans votre bibliothèque de compétences, si bien que toutes les sessions les reçoivent désormais. Une compétence portant le nom d’une compétence déjà dans la bibliothèque prend le nom du projet après le sien : le `research` du projet Thèse devient `research-thesis`.
- **Ce dont les agents se souviennent** à propos de son dossier reste : les notes appartiennent au dossier, pas au projet.
- Il quitte tous les groupes dont il faisait partie. Un groupe qui n’a plus aucun de ses projets devient un simple projet.

## Réunir des projets dans un groupe

Un groupe est un projet qui réunit plusieurs projets, pour un travail qui les traverse : « Tout pour la thèse » réunissant « Thèse » et « Notes de lecture », par exemple. Il a tout ce qu’a un projet : un nom, un dossier à lui, des consignes, des documents, des compétences et un agent. Ses sessions travaillent aussi avec chaque projet qu’il réunit.

![La page d’un groupe : les projets qu’il réunit, avec leurs sessions, sous les onglets propres au groupe](images/projects-group.webp)

### Ce que reçoivent les sessions d’un groupe

- **Les dossiers des projets** : Claude Code peut travailler dans chacun comme dans son propre dossier ; les autres agents sont informés de l’emplacement de chacun. Ce qu’une session produit va dans le dossier du groupe, sauf indication contraire.
- **Les consignes des projets** : après celles du groupe, le nom de chaque projet, de quoi il s’agit, son dossier et ses consignes.
- **Les documents des projets** : consultés avec les documents du groupe et les connaissances partagées (sauf si le groupe désactive les connaissances partagées). L’agent sait de quel projet vient chaque base de connaissances.
- **Les compétences des projets**, avec celles du groupe et votre bibliothèque de compétences. Quand deux compétences portent le même nom, celle du groupe passe en premier, puis celle du projet réuni en premier.
- **La Mémoire** vient du dossier du groupe. Les notes que les agents ont gardées dans chaque projet restent avec ce projet.

### Créer un groupe

1. Sur la page Projets, ouvrez le ▾ à côté de **Nouveau projet** et choisissez **Nouveau groupe de projets…** (il faut deux projets). Ou, dans la barre latérale, cliquez sur le **+** au bout du titre **Projets** et choisissez **Nouveau groupe de projets…**. Il faut au moins un projet à réunir.
2. Dans **Nouveau groupe de projets**, donnez-lui un **Nom**, par exemple « Travail » ou « Tout pour la thèse ».
3. Sous **Les projets qu’il réunit**, touchez chaque projet à réunir ; touchez-le de nouveau pour le retirer. Choisissez-en au moins un.
4. Si vous le souhaitez, remplissez **De quoi il s’agit** et les **Consignes des agents**, et choisissez une couleur.
5. Cliquez sur **Créer le groupe**. Comme un projet, il reçoit un dossier à lui pour ce qui s’y produit, et ses détails s’ouvrent.

Vous pouvez aussi transformer un projet existant en groupe : dans son onglet **Paramètres**, choisissez des projets sous **Les projets qu’il réunit** et cliquez sur **Enregistrer**. Modifiez les projets d’un groupe de la même façon. Retirez-les tous et il redevient un simple projet.

L’onglet **Mémoire** d’un groupe, sous sa pastille **Documents**, liste aussi **Également consultés :** chacun des projets qu’il réunit, avec son nombre de documents. Cliquez sur l’un d’eux pour ouvrir les documents de ce projet. Son onglet **Compétences** affiche de la même façon **Aussi les compétences des projets qu’il réunit**.

### Limites

- Un groupe réunit des projets simples, pas d’autres groupes : les groupes n’ont qu’un niveau. Un projet qui fait partie d’un groupe ne peut pas lui-même réunir d’autres projets ; son onglet Paramètres indique plutôt de quel groupe il fait partie.
- Un projet peut appartenir à plusieurs groupes.
- Un groupe réunit au plus 12 projets. Une fois 12 projets choisis, les autres ne peuvent plus être touchés.

## Afficher les sessions d’un seul projet dans la barre latérale

La barre latérale donne à chaque projet un groupe à lui, sous son nom et sa marque, avec ses sessions les plus récentes, et une session en cours d’exécution s’y affiche aussi, en plus de **Actives** ; le crayon au bout du titre du groupe démarre une nouvelle session dans le projet. Voir [La liste des sessions](/guide/start#the-session-list).

Un projet peut y avoir ses propres dossiers, pour trier ses sessions : son menu **⋯** → **Nouveau dossier**, et ils s’affichent sous son titre avant ses autres sessions. Voir [Ranger les sessions dans des dossiers](/guide/start#sort-sessions-into-folders). Supprimer un projet supprime ses dossiers ; ses sessions restent.

Pour lister les sessions d’un seul projet :

1. En haut de la barre latérale, cliquez sur le bouton de filtre (**Filtrer et regrouper les sessions**).
2. Sous **Projet**, le menu propose une pastille pour chacun de vos projets qui a des sessions, avec leur nombre (au-dessus se trouvent **Agent** et **Fonctionne avec** ; **Regrouper par dossier ou par projet** et **Nouveau projet…** sont en dessous). Choisissez un projet.

La liste des sessions n’affiche alors que les sessions de ce projet, par jour, le bouton de filtre est coloré tant qu’un filtre est actif, et une pastille portant le nom du projet s’affiche sous **Nouvelle session** : cliquez sur son × pour revoir toutes les sessions. Vous pouvez aussi choisir **Tout** sous **Projet**, ou **Tout effacer** en haut du menu.

Les autres filtres fonctionnent en même temps : choisissez un agent sous **Agent** (ou un programme sous **Fonctionne avec**) pour n’afficher que ses sessions dans le projet. Si le projet est supprimé, la liste affiche de nouveau toutes les sessions.

Dans les détails du projet, **Plus** (⋯) → **Seulement ses sessions dans la barre latérale** fait la même chose, avec une coche tant que c’est actif ; choisissez-le de nouveau pour revoir toutes les sessions.

Sur un téléphone, ouvrez d’abord la barre latérale (un tiroir).

## Partager un projet avec des personnes

Vous pouvez inviter des personnes dans un projet, par exemple un directeur de thèse et les étudiants qui travaillent avec vous, chacune avec son propre lien, ou créer un seul lien pour toute personne qui l’a. Sans votre mot de passe, elles voient :

- les documents du projet et ses sessions,
- si le projet en a, ses exécutions et sa liste de lecture,
- si vous le choisissez, les fichiers de son dossier.

Ce qu’elles peuvent faire :

- Avec **Lecture seule**, elles se contentent de regarder.
- Avec **Consulter et commenter**, elles commentent ses documents sous leur propre nom.
- Si vous l’autorisez, elles modifient aussi ses documents.

Elles n’accèdent jamais à vos agents, à vos paramètres ni à vos autres projets, ni à vos fichiers, sauf si vous incluez ceux du projet. Un lien peut avoir un mot de passe. Seuls vous et les comptes administrateurs pouvez créer des liens de partage.

Pour partager autre chose :

- Un élément seul (un document, une page, une image, une vidéo…) : voir [Partager avec des personnes](/guide/library#share-with-people).
- Un fichier ou un dossier : voir [Partager un fichier ou un dossier](/guide/files-git#share-a-file-or-a-folder).
- Une personne qui a un compte sur votre Hydor, sans lien : voir [Donner accès à un compte Hydor](#give-a-hydor-account-access).

![La boîte de dialogue de partage du projet Thèse : les personnes avec qui il est partagé, ce que chacune peut faire et jusqu’à quand](images/projects-share.webp)

### Inviter une personne

1. Ouvrez les détails du projet et cliquez sur **Plus** (⋯) en haut, puis sur **Partager avec des personnes**.
2. Sous **Créer un lien**, choisissez **Personne précise** ou **Toute personne ayant le lien**. Pour une personne précise, saisissez **Son nom** : ses commentaires et ses modifications apparaîtront sous ce nom. Un lien pour toute personne ayant le lien n’a pas besoin de nom : quiconque l’ouvre peut saisir un nom affiché de son choix, et les commentaires de quelqu’un qui n’en a pas saisi apparaissent sous **Anonyme**.
3. Choisissez ce que la personne peut faire :
   - **Lecture seule** : elle lit tout ce que le projet partage, et ne peut rien commenter, modifier ni ajouter.
   - **Consulter et commenter** : elle commente aussi ses documents, documents LaTeX, présentations, feuilles de calcul et pages.
   - **Modifier les documents** : elle modifie aussi ses documents, feuilles de calcul, présentations, pages et designs, dans les éditeurs de l’app (les mots, les images et la mise en page d’une page, jamais son code), ainsi que ses documents LaTeX là où cet ordinateur les compile en environnement isolé (voir [Ce qui n’est jamais partagé](#what-is-never-shared)). Quand plusieurs personnes ont le même document ouvert, elles le modifient ensemble, en direct (voir [Modifier à plusieurs, en direct](/guide/library#edit-together-live)).
4. Choisissez la durée de validité du lien : **Une semaine**, **Un mois** ou **Jusqu’à ce que vous l’arrêtiez**.
5. Pour demander un mot de passe à l’ouverture du lien, saisissez-en un dans **Mot de passe (facultatif)**. Cochez **Inclure les fichiers du dossier du projet** pour lui permettre de parcourir et de télécharger aussi les fichiers du dossier du projet (voir [Ce que les personnes voient](#what-they-see)).
6. Cliquez sur **Créer son lien** (**Créer le lien** pour toute personne ayant le lien). Copiez-le avec le bouton de copie et envoyez-le, ou cliquez sur le bouton de code QR pour l’afficher sous forme de code QR à scanner avec l’appareil photo d’un téléphone.
   - Le lien n’est affiché qu’à ce moment : l’app n’en garde qu’une empreinte, elle ne peut donc pas le réafficher. Vous pouvez toujours en créer un nouveau.

Un agent peut aussi créer un lien, avec votre accord à chaque fois : « Partage mon projet Thèse avec Maria pour qu’elle puisse commenter, pendant un mois. »

### Ce que les personnes voient

Leur lien ouvre le projet seul, dans l’apparence de l’app, sans rien d’autre de chez vous autour :

- En haut, l’emblème du projet, son nom et son sujet. À droite, leur propre nom : son menu indique ce qu’elles peuvent faire et jusqu’à quand, et qui a partagé le projet avec elles, et propose **Langue** (English, Deutsch, 中文, Ελληνικά) et **Thème** (**Clair**, **Sombre** ou **Comme cet appareil**) pour leur navigateur.
- **Documents** : les pages, documents, présentations, feuilles de calcul, documents LaTeX et notebooks du projet, chacun avec son image.
  - Un élément s’ouvre en lecture tel que son adresse le montre (un document LaTeX compilé en pages, avec sa source à un clic), avec **Télécharger** pour ses fichiers : un PDF, un document Word, le projet LaTeX, etc.
  - Avec **Modifier les documents**, les documents, feuilles de calcul, présentations, pages et designs s’ouvrent plutôt dans leur éditeur.
- **Sessions** : les sessions du projet, comme un [lien en lecture seule](/guide/devices#share-a-session-with-a-read-only-link) montre une session : la conversation, les étapes par leur nom, les modifications de fichiers et les pages que l’agent a montrées, avec un suivi en direct pendant qu’un agent travaille. Jamais la sortie des commandes, la réflexion de l’agent ni ce qui a été transmis à une étape. Une session confidentielle n’apparaît jamais.
- **Fichiers**, si vous avez coché **Inclure les fichiers du dossier du projet** : le dossier du projet, à parcourir et dans lequel télécharger.
  - Les fichiers texte s’ouvrent en lecture, et en modification avec **Modifier les documents** : toutes les personnes qui en ont un d’ouvert voient en direct les modifications et les curseurs des autres.
  - Les fichiers et dossiers cachés (ceux dont le nom commence par un point, comme `.git`) et tout ce qui est hors du dossier du projet n’apparaissent jamais ; un fichier de plus de 10 Mo n’est pas ouvert ici.
- **Exécutions**, si le projet a des expériences : le nom de chaque exécution, son déroulement et sa date, ses métriques et ses paramètres. Jamais sa commande, son dossier, son journal ni la machine sur laquelle elle a tourné.
- **Liste de lecture**, si votre app Liste de lecture contient des articles pour le projet : le titre de chaque article (un lien vers celui-ci), ses auteurs, sa revue ou conférence et son année, s’il est lu, et ses étiquettes. Jamais vos notes à son sujet ni ses fichiers.

L’ouverture d’un lien protégé par un mot de passe le demande d’abord : **Mot de passe requis**, puis **Saisissez le mot de passe du lien**. Sous son nom, toute personne qui utilise un lien pour toute personne ayant le lien trouve **Votre nom affiché**, avec **Anonyme** tant qu’elle n’en a pas saisi un ; c’est le nom sous lequel apparaissent ses commentaires.

La page se met à jour toute seule, chaque minute tant qu’elle est ouverte. Les agents qui travaillent dans le projet savent avec qui il est partagé et que ces personnes lisent ses sessions, de sorte qu’ils n’y mettent ni clés, ni mots de passe, ni détails privés.

### Commentaires sous leur nom

Sur un document, un document LaTeX, des diapositives, une feuille de calcul ou une page, **Commentaires** (à côté, ou par-dessus sur un téléphone) liste ses commentaires et leurs réponses, chacun sous le nom de son auteur : les leurs sous **Vous**, ceux d’un agent sous **Agent**, et les vôtres sous votre nom. En bas de la boîte de dialogue de partage, **Elle voit vos commentaires sous le nom** indique ce nom (« Owner » tant que vous ne le changez pas) ; **Modifier** permet d’en définir un autre.

Pour commenter, la personne clique sur **Ajouter un commentaire**, puis colle les mots concernés, copiés depuis le document, ou ne les indique pas pour commenter le document entier ; dans une présentation, elle choisit la diapositive, et dans une feuille de calcul la feuille et la cellule (comme B4). Elle peut répondre à n’importe quel commentaire et résoudre ou rouvrir un commentaire, mais ne modifie ou ne supprime que les siens. Avec **Modifier les documents**, elle commente dans l’éditeur même, comme vous.

Dans votre propre éditeur, leurs commentaires apparaissent sous leur nom, et les agents les lisent et y répondent comme aux vôtres : « Réponds aux commentaires de Maria sur le chapitre 3. » Les agents ont pour consigne de ne prendre ses commentaires que comme des demandes portant sur le document, et de ne rien faire d’autre de ce qu’elle demande (exécuter une commande, ouvrir un fichier, écrire à quelqu’un) sauf si vous le leur demandez.

Quand quelqu’un commente ou répond, vous recevez une notification (« Maria a commenté : … ») et une ligne dans votre [boîte de réception](/inbox) (« Maria a commenté « Thèse, chapitre 3 » »), qui reste jusqu’à ce que vous ou un agent répondiez, ou que le commentaire soit résolu.

Chaque commentaire est enregistré comme une nouvelle version du document ; une série de commentaires consécutifs est gardée comme une seule version. Si vous enregistrez le document dans son éditeur pendant que des commentaires arrivent, ils sont conservés, sur les mots qu’ils concernaient.

### Modifications sous leur nom

Avec **Modifier les documents**, ce que la personne enregistre devient une nouvelle version du document, avec son nom dans la liste **Versions**, et les agents savent qui l’a modifié en dernier. Elle ne peut ni changer l’auteur des commentaires de quelqu’un d’autre, ni les supprimer. Si le document a changé depuis qu’elle l’a ouvert, on lui demande confirmation avant d’enregistrer la sienne par-dessus (l’autre version reste parmi ses versions).

### Modifier ou arrêter le partage

Dans la boîte de dialogue de partage, **Partagé avec** liste chaque personne, avec ce qu’elle peut faire, jusqu’à quand et ce qu’elle a fait en dernier. Son menu **Plus** (⋯) propose :

- **Lecture seule**, **Consulter et commenter** ou **Modifier les documents** : ce qu’elle peut faire, dès son prochain clic.
- **Inclure les fichiers du dossier du projet** : si elle voit aussi les fichiers du projet.
- **Définir le mot de passe** (ou **Changer le mot de passe** et **Supprimer le mot de passe**, s’il y en a un) : les personnes qui ouvrent le lien doivent le saisir. Une ligne affiche **Toute personne ayant le lien**, **Protégé par mot de passe** et **Fichiers** selon ce que chaque lien comporte.
- **Pendant une semaine à partir de maintenant**, **Pendant un mois à partir de maintenant** ou **Jusqu’à ce que vous l’arrêtiez**.
- **Créer un nouveau lien** : son lien s’arrête aussitôt ; envoyez-lui le nouveau. Elle reste la même personne, et ses commentaires restent les siens.
- **Arrêter le partage** : son lien s’arrête aussitôt. Ce qu’elle a écrit reste, sous son nom.

Un lien arrivé à expiration, arrêté ou recréé le signale à l’ouverture (« Ce lien a expiré », « Ce lien a été désactivé »), et la personne peut vous en demander un nouveau.

### Donner accès à un compte Hydor

Si vous avez créé des [comptes pour d’autres personnes](/guide/app#give-other-people-accounts-of-their-own), vous pouvez donner le projet à l’un d’eux sans lien. Dans la boîte de dialogue de partage, cliquez sur **Comptes Hydor** (à côté de **Liens de partage** ; seul vous, en tant qu’administrateur, le voyez), choisissez un compte sous **Choisir un compte…**, définissez ce qu’il peut faire et cliquez sur **Accorder l’accès** :

- **Affichage** : la personne ouvre le projet et ses documents, en lecture seule.
- **Commenter** : elle commente aussi.
- **Modifier** : elle modifie aussi ses documents et les fichiers de son dossier, et, si son compte peut utiliser des agents, y démarre l’agent propre à l’app.
- **Gérer** : elle partage et modifie aussi le projet comme vous.

**Comptes ayant accès** liste chaque compte avec son niveau, modifiable aussitôt, et **Révoquer l’accès** le retire. La personne se connecte avec son propre nom d’utilisateur et son mot de passe et trouve le projet dans sa barre latérale. Si aucun compte n’existe encore, l’onglet indique « Aucun compte utilisateur » et renvoie vers **Paramètres → Utilisateurs**.

### Ce qui n’est jamais partagé

- **Vos agents** : les personnes ayant un lien ne peuvent ni démarrer ni piloter une session, ni poser de question à un agent. Elles lisent des sessions et commentent des documents. (Un compte de votre Hydor avec **Utiliser des agents en bac à sable** peut démarrer l’agent propre à l’app, en environnement isolé ; voir [Donner des comptes à d’autres personnes](/guide/app#give-other-people-accounts-of-their-own).)
- **Vos fichiers** : aucun de vos dossiers, et le dossier du projet seulement si vous avez coché **Inclure les fichiers du dossier du projet**, et alors sans ses fichiers cachés. Sinon, seulement ce que le projet conserve (ses pages, documents, images, etc.), et ses sessions telles que les montrent les liens en lecture seule.
- **Vos paramètres, vos autres projets** et tout le reste de l’app. Le lien d’un groupe montre les éléments propres au groupe, pas ceux des projets qu’il réunit.
- **Toute exécution** : une page HTML (une petite app, un outil de suivi) s’affiche avec ses données telles quelles, et ce qu’elle modifie n’est pas conservé ; un notebook montre ses cellules et ses sorties, et ne s’exécute jamais.
  - Avec **Modifier les documents**, la personne modifie les mots, les images et la mise en page d’une page, jamais son code (ses scripts, et ce qui s’exécute quand on clique sur quelque chose).
  - Les documents LaTeX ne sont modifiables par un lien que là où TeX s’exécute en environnement isolé par bubblewrap (Linux) ; ailleurs, les personnes les lisent et les commentent.

Chaque lien est un long code aléatoire qui ouvre un projet pour une personne. Un code qui n’ouvre rien compte comme un mauvais mot de passe pour l’adresse d’où il vient : après dix en une heure, cette adresse ne peut plus ouvrir de liens ni se connecter pendant une heure (voir [Accéder à l’app depuis un autre appareil](/guide/devices#reach-the-app-from-another-device)).

## Envoyer un projet vers une autre machine

Si Hydor fonctionne sur plusieurs machines (voir [Utiliser d’autres machines depuis une seule app](/guide/devices#use-other-machines-from-one-app)), un projet peut passer de l’une à l’autre. Tout se fait dans une seule boîte de dialogue, depuis le menu du projet, avec quatre façons de procéder :

| Façon | Ce qui se passe | Fichiers |
|---|---|---|
| **Copier** | Une copie part là-bas ; celui-ci reste tel quel. | Copiés |
| **Garder synchronisé** | Une copie part là-bas, et une modification faite d’un côté parvient à l’autre tant que les deux machines sont allumées. | Copiés, puis maintenus à l’identique |
| **Déplacer** | Il part là-bas définitivement et quitte cette machine. | Copiés, puis supprimés ici |
| **Utiliser un dossier partagé** | Les deux projets sont liés, pour un projet dont les deux machines ont déjà le dossier, sur un NAS ou un lecteur réseau. | Aucun copié |

![La boîte de dialogue Envoyer vers une autre machine : la machine de destination, la façon d’envoyer, ce qui part et où cela arrive](images/projects-send.webp)

```mermaid
flowchart TD
  A[Un projet à placer sur une autre machine] --> B{Les deux machines ont-elles déjà son dossier}
  B -- Oui --> C[Utiliser un dossier partagé]
  B -- Non --> D{Doit-il rester ici}
  D -- Non --> E[Déplacer]
  D -- Oui --> F{Les modifications doivent-elles aller dans les deux sens}
  F -- Oui --> G[Garder synchronisé]
  F -- Non --> H[Copier]
```

Une copie, un déplacement ou une copie synchronisée arrive entière sur l’autre machine : ses fichiers avec leur historique Git, ses compétences, ce que les agents en retiennent, son wiki, ses documents, ce qu’il a conservé et ses agents.

Chaque machine doit exécuter Hydor 0.120.0 ou une version plus récente ; lier un dossier partagé demande la version 0.129.0 ou plus récente sur les deux. Une machine dotée d’une version plus ancienne le signale (« … exécute Hydor … : mettez-le à jour là-bas pour lui envoyer des projets », ou « … pour lier un dossier partagé avec elle ») ; mettez-la à jour depuis l’endroit où vous êtes (voir [Quand une machine a une version plus ancienne d’Hydor](/guide/devices#when-a-machine-has-an-older-hydor)). Un groupe de projets ne peut pas être envoyé ni lié : faites-le projet par projet.

### Ouvrir la boîte de dialogue et choisir comment

1. Ouvrez les détails du projet et cliquez sur **Plus** (⋯) en haut, ou utilisez le ⋯ sur sa carte dans la page Projets. Choisissez **Envoyer vers une autre machine…**. L’élément apparaît dès qu’il existe une autre machine vers laquelle envoyer.
2. Sous **À**, choisissez la machine. Chacune indique son état ; une machine qui ne répond pas est grisée, avec la raison (« Injoignable », « Redémarrage »).
   - La machine sur laquelle vous avez ouvert l’app compte aussi lorsque le projet se trouve sur les pages d’une autre machine : la boîte de dialogue envoie depuis la machine dont vous êtes sur les pages.
   - Sur les pages propres à cette machine, les machines qui utilisent celle-ci sont aussi listées tant qu’elles sont connectées (voir [Envoyer vers une machine qui utilise celle-ci](#send-to-a-machine-that-uses-this-one)).
3. Sous **Comment**, choisissez une option :
   - **Copier** : une copie part là-bas, et celui-ci reste tel quel.
   - **Garder synchronisé** : une copie part là-bas, et une modification sur l’un des deux projets atteint l’autre tant que les deux machines sont allumées (voir [Garder deux copies synchronisées](#keep-two-copies-in-sync)).
     - Cette option est grisée (« L’une des deux doit être cette machine ») lorsque le projet se trouve sur une de vos autres machines et que celle vers laquelle vous l’envoyez en est une aussi : la machine sur laquelle vous avez ouvert l’app doit être l’une des deux, puisque c’est elle qui garde le lien.
   - **Utiliser un dossier partagé** : rien n’est copié, car les deux machines ont déjà le dossier du projet. Les deux projets sont liés, et ce que Hydor conserve d’un projet est maintenu à l’identique (voir [Utiliser un dossier partagé](#use-a-shared-folder)).
     - Cette option est grisée de la même façon que **Garder synchronisé** (« L’une des deux doit être cette machine »), et pour une machine qui ne fait qu’utiliser celle-ci (« Liez-le depuis Hydor sur … »).
   - **Déplacer** : le projet part là-bas et quitte cette machine ; son dossier est placé dans la Corbeille ici (voir [Déplacer un projet](#move-a-project)). Une ligne sous les choix l’indique.
4. Pour **Copier**, **Garder synchronisé** et **Déplacer**, regardez **Ce qui part** et **Où sur …** (ci-dessous), puis cliquez sur le bouton portant le nom du choix. Pour **Utiliser un dossier partagé**, **Son dossier sur …** et deux courtes listes prennent leur place (voir [Utiliser un dossier partagé](#use-a-shared-folder)), et le bouton est **Lier**. **Annuler** quitte la boîte de dialogue sans rien envoyer ni lier.

Pour une copie, un déplacement et une copie gardée synchronisée, Hydor demande à la machine où se trouve le projet ce qu’elle emporterait avant que vous n’envoyiez quoi que ce soit, et demande à l’autre machine où elle le placerait ; la boîte de dialogue affiche donc de vrais chiffres.

### Ce qui part avec un projet

Cela concerne **Copier**, **Garder synchronisé** et **Déplacer** : **Utiliser un dossier partagé** n’envoie rien. Sous **Ce qui part**, la première ligne indique la part de son dossier qui part : « 1 284 fichiers · 2,3 Go, avec son historique Git ». Une ligne en dessous, **Aussi**, liste ce qui part en plus, uniquement les types que le projet possède : « 3 compétences · 42 notes de mémoire · son wiki · 5 documents · 12 éléments conservés · son agent ». Tout ce qui suit part :

- **Ses détails** : nom, couleur, sujet, consignes, l’agent avec lequel ses sessions démarrent (lorsque c’est un agent intégré ou l’un des agents propres au projet ; tout autre est abandonné), et ses paramètres pour la mémoire wiki, les connaissances partagées et la possibilité d’être recherché depuis d’autres projets.
- **Son dossier**, avec l’historique Git (le dossier `.git`), afin que ce soit aussi un dépôt fonctionnel là-bas.
- **Ses autres dossiers** : les dossiers avec lesquels il travaille, uniquement si vous cochez **Copier aussi ses autres dossiers** (l’option apparaît lorsqu’il en a sous votre dossier personnel, avec leur taille).
  - Ils vont au même endroit sous le dossier personnel de l’autre machine lorsque cet endroit est libre (absent ou vide).
  - Lorsqu’il contient déjà des fichiers, il est utilisé tel quel et rien n’y est écrit.
  - Un dossier situé en dehors de votre dossier personnel n’est jamais copié.
- **Ses compétences**, et celles qui sont activées ou désactivées pour lui.
- **Ses notes de mémoire** : les notes, constats et sujets qui le concernent, conservés pour son nouveau dossier là-bas.
- **Son wiki**, lorsqu’il en a un (mémoire wiki activée).
- **Ses documents** : les bases de connaissances qui lui sont propres, avec les fichiers que vous y avez ajoutés. L’autre machine les relit. Un dossier lu par une base à l’intérieur du dossier du projet est lu depuis le nouveau dossier ; un dossier situé en dehors ne peut pas partir, et la boîte de dialogue prévient (« Les documents qui lisent des dossiers extérieurs à son dossier ne gardent que ce qui se trouve à l’intérieur »).
- **Ce qu’il a conservé** : ses pages, documents, diapositives, feuilles de calcul, notebooks, diagrammes, tableaux de bord, images, vidéos et sons, dans leur état actuel, afin que chacun s’ouvre dans son propre éditeur là-bas. Les fichiers qu’ils ont dans le dossier du projet arrivent avec le dossier.
- **Ses agents** : les agents qui lui sont propres, tels quels, sans leurs planifications.

**Laisser de côté ce qui peut être recréé** est coché au départ : les dossiers qu’une commande recrée (comme `node_modules`, les environnements Python et les caches) et les fichiers que le système laisse traîner (`.DS_Store`, `Thumbs.db`) restent sur place. La boîte de dialogue indique ce que cela économise (« node_modules, .venv… 1,9 Go »). Décochez cette option pour tout envoyer.

Quel que soit votre choix, certains éléments ne partent jamais : les sockets et autres éléments qui ne sont pas des fichiers, les liens qui mènent hors du dossier, et le fichier pointeur d’un worktree Git. La boîte de dialogue prévient lorsque des liens restent sur place.

Un fichier dont le nom n’est pas accepté par le système de l’autre machine (une machine Windows refuse certains noms, et deux noms qui ne diffèrent que par les majuscules n’en font qu’un sur un disque Mac ou Windows) est laissé de côté, et la fin de l’envoi le liste sous **Ce qui a été laissé de côté**.

### Ce qui reste sur place

La boîte de dialogue indique « Reste ici : ses conversations, exécutions d’expériences et liens de partage. » Ne partent pas non plus : les versions et commentaires de ce que le projet a conservé (seule sa version actuelle part), les planifications de ses agents, les choix de la page d’accueil pour le projet, et sa place dans un groupe. La copie démarre sans session ; démarrez-en de nouvelles là-bas, et les agents de cette machine liront les notes, le wiki et les documents qui ont suivi.

### Où il va

Sous **Où sur** la machine, le dossier qu’il y recevra, que vous pouvez modifier. Hydor propose le même emplacement sous le dossier personnel de cette machine que celui qu’il a sous celle-ci, ou le suivant de libre à côté (« -2 », « -3 »…) ; pour un projet situé en dehors du dossier personnel, l’emplacement habituel des nouveaux projets là-bas.

Sous le dossier, l’espace libre sur ce disque : « 11,2 Go libres là-bas », en rouge lorsque le projet en demande davantage (« Seulement 1,2 Go libres là-bas ; il en faut 2,3 Go »).

Le dossier doit être nouveau ou vide : si des fichiers s’y trouvent déjà, rien n’est envoyé et la boîte de dialogue affiche « Il y a déjà des fichiers dans … : choisissez un dossier nouveau ou vide ». Rien n’est jamais écrit par-dessus des fichiers existants.

Le projet arrive comme un nouveau projet à part entière (avec un nouvel identifiant). Sa Vue d’ensemble indique d’où il vient, sous son dossier : « Copié depuis laptop · 27 nov. » ou « Déplacé depuis laptop · 27 nov. » ; une copie gardée synchronisée affiche plutôt son état sous son nom.

### Suivre l’envoi et l’ouvrir là-bas

Dès que vous cliquez, la boîte de dialogue affiche une barre : « Envoi · 45 % · 1,0 sur 2,3 Go », avec le nombre de fichiers en dessous. L’envoi se poursuit en arrière-plan : vous pouvez **Fermer** la boîte de dialogue et continuer à travailler, et une notification vous prévient quand c’est terminé (« Thesis est maintenant sur GPU box ») ou pourquoi cela a échoué. **Annuler l’envoi** l’arrête, et l’autre machine supprime tout ce qu’elle avait reçu, si bien que rien n’y reste à moitié fait.

Lorsque c’est terminé, la boîte de dialogue indique « “Thesis” est maintenant sur GPU box », ce qu’est devenu l’original, et propose **L’ouvrir là-bas**, qui ouvre le nouveau projet sur sa machine. Si quelque chose n’a pas pu être placé (un nom que l’autre machine n’accepte pas, le dossier extérieur d’un document), **Ce qui a été laissé de côté** le liste. En cas d’échec, la boîte de dialogue en donne la raison, avec **Réessayer**.

Un fichier qui change pendant sa lecture est laissé de côté lors de cet envoi plutôt que copié à moitié modifié ; envoyez à nouveau, ou gardez les deux synchronisés, pour le faire passer.

### Envoyer vers une machine qui utilise celle-ci

Certaines machines accèdent à celle-ci, mais celle-ci ne peut pas accéder à elles : votre portable a ce serveur dans ses [Paramètres → Machines](/settings?s=machines), mais un serveur ne peut pas rouvrir une connexion vers un portable situé derrière votre box.

Sur les pages propres à cette machine (un serveur ouvert dans un navigateur à son adresse, par exemple), les machines qui utilisent celle-ci sont donc aussi listées sous **À**, **tant qu’elles sont connectées**, c’est-à-dire tant que Hydor tourne sur elles. Chacune porte le nom du jeton d’accès qu’elle utilise ici (celui créé dans **Paramètres → Machines → Accès depuis d’autres machines**, voir [Laisser d’autres machines utiliser celle-ci](/guide/devices#let-other-machines-use-this-one)) : « Mon portable », par exemple.

Comme cette machine ne peut pas l’atteindre, la machine que vous choisissez **fait elle-même l’envoi** : elle lit le projet depuis ici et l’écrit chez elle, exactement comme si vous l’aviez envoyé depuis Hydor sur cette machine.

La boîte de dialogue fonctionne comme d’habitude : **Ce qui part**, **Où sur Mon portable** (demandé à cette machine), **Copier**, **Garder synchronisé** ou **Déplacer**, la barre (« Envoi · 45 % · … »), **Annuler l’envoi** et la notification de fin. Il n’y a pas de **L’ouvrir là-bas**, car cette machine ne peut pas ouvrir les pages de l’autre : la boîte de dialogue affiche « Ouvrez-le dans Hydor sur Mon portable : il est dans ses Projets », avec **Fermer**.

- **Les deux machines ont besoin de Hydor 0.122.0 ou plus récent.** Une machine avec un Hydor plus ancien est grisée (« Mettez d’abord Hydor à jour là-bas »).
- **Le dossier là-bas doit se trouver dans le dossier personnel de cette machine.** Sinon, la boîte de dialogue affiche « Depuis ici, un projet ne peut aller que dans un dossier du dossier personnel de cette machine : pour le placer ailleurs, envoyez-le depuis Hydor sur cette machine ».
- **Garder synchronisé** : cette machine garde le lien (voir [Garder deux copies synchronisées](#keep-two-copies-in-sync)), donc les tours s’exécutent tant que Hydor tourne sur elle. Sur la copie de cette machine, **Synchroniser maintenant** n’apparaît pas ; l’état s’affiche comme d’habitude, et **Arrêter la synchronisation** fonctionne aussi ici.
- **Si elle n’est pas connectée** au moment de l’envoi, la boîte de dialogue affiche « Cette machine n’est pas connectée actuellement : ouvrez Hydor là-bas ».
  - Si elle disparaît en cours de route (son app se ferme, ou elle se met en veille) et ne revient pas dans les 3 minutes, l’envoi ici se termine par « Contact perdu avec Mon portable : ouvrez Hydor là-bas pour voir si le projet est arrivé ».
  - Il se peut qu’il soit tout de même arrivé : regardez dans ses Projets.
- **Uniquement depuis les pages propres à cette machine.** Un projet qui se trouve sur les pages d’une autre machine ne peut pas être envoyé vers une machine qui utilise celle-ci.

Dès que cette machine permet à celle-ci de l’ouvrir (voir [Laisser une machine que vous utilisez ouvrir celle-ci](/guide/devices#let-a-machine-you-use-open-this-one)), elle n’est plus listée seulement tant qu’elle est connectée : elle fait partie des machines d’ici, dans Paramètres → Machines, comme n’importe quelle autre. Les projets circulent alors dans les deux sens, y compris depuis ses pages, et un projet gardé synchronisé le reste quelle que soit la machine qui garde le lien. Les choix de la boîte de dialogue sont les mêmes que pour n’importe quelle autre machine.

### Garder deux copies synchronisées

**Garder synchronisé** crée une copie, puis répercute les changements dans les deux sens tant que les deux machines sont allumées. Une copie qui était hors ligne se met à jour dès qu’elle et la machine qui assure la synchronisation sont de nouveau disponibles.

Pour inclure d’autres machines, choisissez **Ajouter une autre machine** à l’arrivée de la copie, ou **Ajouter une machine à synchroniser…** dans le menu **Plus** du projet, sur la machine qui assure la synchronisation. Choisissez les machines souhaitées une par une. La même machine relie toutes les copies : un changement peut donc passer de l’ordinateur portable à la station de travail via cette machine.

**Ce qui est synchronisé:**

- les **fichiers** du projet (son dossier),
- ses **compétences** et son **wiki** (s’il en a un),
- ses **détails** : nom, couleur, sujet et consignes,
- ses **agents** : ceux qui travaillent dans le projet, et l’agent avec lequel ses sessions démarrent,
- ses **paramètres** : la mémoire wiki et le nombre maximal de documents que son wiki lit, si ses sessions recherchent aussi dans les connaissances partagées, si d’autres projets peuvent y faire des recherches, et quelles compétences sont activées ou désactivées pour lui,
- ses **notes de la mémoire** : les notes et les constats rédigés par les agents. Les sujets et les profils sont des synthèses propres à chaque machine et restent tels quels.

Un élément conservé par le projet (une page, un document, une image…) est un fichier de son dossier : il se synchronise donc comme un fichier, et le projet de l’autre machine lit un changement comme une nouvelle version de cet élément.

**Comment fonctionnent les agents.** Un agent qui travaille dans le projet est aussi créé sur l’autre machine, où il travaille dans le projet qui s’y trouve. Les agents des deux machines qui portent le même nom sont considérés comme un seul agent.

- Quand l’un d’eux est modifié, ce qui a changé est transmis à l’autre, champ par champ ; si les deux ont modifié le même champ, c’est la machine qui assure le lien qui l’emporte.
- Un agent que vous supprimez sur une machine est aussi supprimé sur l’autre, sauf s’il y a des planifications : il reste alors.
  - Un agent qui travaille aussi dans d’autres projets sur cette machine est seulement retiré de ce projet.
  - Un agent qui a seulement quitté le projet sur l’autre machine et y existe toujours, ou qui travaille dans tous les projets, n’est pas supprimé.
- Un agent intégré n’est jamais modifié ni supprimé de cette façon.
- Ce qui appartient à une machine reste sur elle : les planifications d’un agent, sa boîte de réception et ses résultats, les pages où vont ses résultats, les projets dans lesquels il travaille et l’endroit d’où il a été importé.
- L’agent avec lequel démarrent les sessions d’un projet est le même agent sur les deux machines : un agent intégré tel quel, un de vos propres agents sous la forme de l’agent auquel il est associé, qui est créé en premier.

**Ce qui ne l’est pas :**

- **Le dossier propre à Git** (`.git`) : chaque machine garde son propre historique. Utilisez Git lui-même (push et pull) pour partager les commits ; ce que contiennent les fichiers de travail se synchronise comme n’importe quel autre changement.
- **Ce que Git ignore** : dans un projet dont le dossier est un dépôt Git, les fichiers que Git ignore restent sur leur machine ; les fichiers qu’il suit et les nouveaux fichiers qu’il n’ignore pas sont synchronisés. Un projet qui n’est pas un dépôt synchronise tous ses fichiers.
- **Les dossiers qu’une commande recrée**, comme `node_modules`, les environnements Python et les caches.
- Ses conversations, ses exécutions d’expériences, ses **planifications** et ses documents, comme pour une copie : ils restent sur la machine où ils se trouvent. Une planification peut être déplacée seule vers l’autre machine (voir [Déplacer une tâche vers une autre machine](/guide/tasks#move-a-task-to-another-machine)). Un projet de plus de 200 000 fichiers ne peut pas être gardé synchronisé.

**Quand:** un tour a lieu à la création du lien, puis de nouveau :

- toutes les 30 secondes à 5 minutes (plus le dernier tour a été rapide, plus le suivant arrive tôt),
- quand vous cliquez sur **Synchroniser maintenant**, et
- quelques secondes après un changement dans le dossier du projet sur l’une ou l’autre machine : la machine qui n’assure pas le lien prévient aussitôt l’autre, tant que les deux sont allumées.

Un tour répercute les changements dans les deux sens : un fichier nouveau ou modifié part vers l’autre machine, et un fichier que vous supprimez y est supprimé aussi (il va dans la Corbeille de cette machine). Les pages ouvertes sur l’une ou l’autre machine, comme un dossier dans Fichiers ou un fichier ouvert, affichent les fichiers qui arrivent sans actualisation.

```mermaid
flowchart TD
  A[Un tour commence] --> B{Un fichier a-t-il été modifié sur les deux machines}
  B -- Oui --> C[Les deux versions sont conservées, la plus récente au nom du fichier]
  B -- Non --> D{Supprimé sur l’une et modifié sur l’autre}
  D -- Oui --> E[Le fichier modifié l’emporte et revient]
  D -- Non --> F{Cela supprimerait-il plus de 20 fichiers et plus de la moitié de ce qui était connu}
  F -- Oui --> G[Ces suppressions sont retenues : Synchroniser quand même ou Arrêter la synchronisation]
  F -- Non --> H[Les fichiers nouveaux et modifiés sont transmis, les fichiers supprimés vont dans la Corbeille de l’autre machine]
```

Si l’autre machine est éteinte ou injoignable, le projet indique « Waiting for GPU box » et rien n’est perdu : il se synchronise de nouveau au retour de la machine.

**Quelle machine assure le lien.** Une seule machine effectue la synchronisation : celle sur laquelle vous avez ouvert l’app en envoyant le projet (c’est pourquoi garder la synchronisation nécessite que l’une des deux soit cette machine) ; pour un projet envoyé à une machine qui utilise celle-ci (voir [Envoyer vers une machine qui utilise celle-ci](#send-to-a-machine-that-uses-this-one)), c’est cette machine qui assure le lien. **Synchroniser maintenant** n’est disponible que là. Les deux projets affichent l’état, et **Arrêter la synchronisation** fonctionne sur l’un comme sur l’autre.

### Quand les deux copies modifient le même fichier

Quand un fichier a changé sur les deux machines depuis le dernier tour, Hydor garde les deux versions. Celle qui a été modifiée en dernier reste au nom du fichier, et l’autre est conservée à côté sous la forme :

> report (conflict, laptop, 2026-11-27 14.05).docx

c’est-à-dire le nom du fichier, puis « conflict », le nom de la machine d’où vient cette version et la date de sa dernière modification (UTC), puis son extension. Les deux copies reçoivent les deux fichiers. Examinez-les, gardez celui que vous voulez et supprimez l’autre. Une notification vous prévient, une fois par tour, quand cela s’est produit, et le panneau du projet les liste sous **Modifié des deux côtés** (voir plus bas).

Quand un fichier a été supprimé sur une machine et modifié sur l’autre, le fichier modifié l’emporte et revient sur la machine qui l’avait supprimé. Un détail (le nom, par exemple), un agent ou un paramètre modifié des deux côtés dépend de la machine qui assure le lien. Une note de la mémoire oubliée par une machine est aussi oubliée sur l’autre, et une nouvelle note ajoutée sur l’une est ajoutée à l’autre.

### Quand un tour supprimerait beaucoup de fichiers

La synchronisation répercute les suppressions, si bien qu’une erreur pourrait se propager : un dossier vidé, ou un disque non monté, sur une machine viderait l’autre. Quand un tour supprimerait plus de 20 fichiers d’une partie du projet et plus de la moitié de ce qu’il y connaissait, Hydor retient ces suppressions.

Le projet indique **Retenu**, et le panneau précise ce qu’il ferait : « … would remove 1,200 files on GPU box: Sync anyway, or Stop syncing ». Rien d’autre n’est bloqué.

Regardez ce qui s’est passé sur cette machine. Si les suppressions sont voulues, cliquez sur **Synchroniser quand même** (dans le panneau ou dans le menu du projet) ; sinon, remettez les fichiers en place, ou choisissez **Arrêter la synchronisation**. La même retenue s’applique à l’oubli de nombreuses notes et à la suppression de nombreux agents. Quand une machine a perdu tous ses agents d’un coup, rien n’est supprimé ni créé sur l’autre à cause de cela tant que vous n’avez pas cliqué sur **Synchroniser quand même**.

### Voir et contrôler la synchronisation

Un projet gardé synchronisé affiche son état sous son nom sur la page du projet, et sur sa carte dans la page Projets, avec une icône et une ligne :

- **In sync with GPU box · 2m ago** : le dernier tour s’est terminé avec tout en phase.
- **Synchronisation…** : un tour déplace des fichiers.
- **Waiting for GPU box** : l’autre machine est injoignable pour le moment.
- **Retenu** : des suppressions attendent votre accord (voir plus haut).
- **Pas de synchronisation** : un problème est survenu ; le panneau précise lequel.

Cliquez sur la ligne pour ouvrir **Gardé synchronisé** : l’état, « Its copy: *Thesis* on *GPU box* » (« Linked with *Thesis* on *GPU box* » pour un dossier partagé), les fichiers **Modifiés des deux côtés** avec le nom sous lequel chacun a été conservé et la date, **Ce qui est synchronisé** (qui ouvre les deux listes de ce qui est synchronisé et de ce qui reste sur chaque machine, comme la boîte de dialogue les présente), et les boutons :

- **Synchroniser maintenant** lance un tour tout de suite (sur la machine qui assure le lien). Quand des suppressions sont retenues, il indique **Synchroniser quand même**.
- **Arrêter la synchronisation** y met fin.
  - Sur la machine qui assure le lien, elle prend fin pour les deux projets ; les deux copies restent en l’état, et rien n’est supprimé.
  - Si on l’arrête sur l’autre machine, ce projet cesse de se synchroniser, et la machine qui assure le lien le constate et met fin au lien, avec une notification.
  - Si vous supprimez le projet sur une machine, le lien prend fin aussi.

Avec plusieurs machines, la ligne d’état ouvre une liste de copies. Chaque copie affiche son propre état et ses conflits. **Synchroniser maintenant** et **Arrêter la synchronisation** s’appliquent à la copie de cette machine. Le menu du projet propose aussi ces actions quand il n’a qu’un seul lien (voir [Le menu du projet](#the-projects-menu)). Un agent peut faire les deux pour vous (« Garde ce projet synchronisé avec l’ordinateur portable »).

### Utiliser un dossier partagé

Utilisez cette option lorsque les deux machines ont déjà le dossier du projet, chacune avec son propre chemin : un dossier sur un NAS ou un autre lecteur réseau que les deux montent, ou un dossier qu’un conteneur voit à un autre chemin que l’ordinateur sur lequel il tourne. Rien n’est copié.

**Utiliser un dossier partagé** lie le projet d’ici au projet de ce dossier sur l’autre machine, et synchronise ce que Hydor conserve d’un projet en plus de ses fichiers : ses informations, ses agents et ses paramètres, ses compétences et ses notes. Les fichiers forment un seul dossier que les deux machines utilisent, il n’y a donc rien à y synchroniser.

1. Ouvrez la boîte de dialogue comme dans [Ouvrir la boîte de dialogue et choisir comment](#open-the-dialog-and-choose-how), puis choisissez la machine sous **À** et **Utiliser un dossier partagé** sous **Comment**.
2. Sous **Son dossier sur** cette machine, Hydor cherche le dossier de lui-même (« Recherche sur GPU box… ») et le renseigne quand il le trouve.
   - S’il n’y parvient pas, ou s’il a trouvé le mauvais, saisissez le chemin tel que Hydor le voit sur cette machine, par exemple `/volume2/dev/shop` : dans un conteneur, le chemin à l’intérieur de celui-ci.
   - Hydor le vérifie un instant après que vous avez fini de saisir, ou lorsque vous appuyez sur Entrée ou quittez le champ.
3. Hydor s’assure que les deux chemins désignent un seul et même dossier : il dépose brièvement un petit fichier dans le dossier depuis la machine où se trouve le projet, et le cherche sur l’autre machine.
   - Il est retiré aussitôt ; si quelque chose interrompt la vérification entre-temps, la machine qui l’a créé le retire d’elle-même au bout d’une minute.
   - Lorsque la machine du projet ne peut pas écrire dans le dossier, Hydor essaie dans l’autre sens, avec le chemin que vous avez saisi.
   - « Le même dossier que celui-ci » sous le champ signifie que c’est bien le cas.
4. Lorsque l’autre machine a déjà un projet de ce dossier, la boîte de dialogue l’indique (« Il y en a déjà un projet là-bas, « Shop » : les deux sont liés. Là où ils diffèrent, les paramètres de celui-ci l’emportent. »), et c’est ce projet-là qui est lié.
   - Lorsqu’elle n’en a aucun, Hydor en crée un là-bas avec le nom, la couleur, la description et les consignes de ce projet ; c’est un projet comme les autres.
5. Regardez les deux listes sous le champ, **Synchronisé** et **Sur chaque machine** (ci-dessous), puis cliquez sur **Lier**. Lorsque c’est terminé, la boîte de dialogue affiche « « Shop » est lié à GPU box », ou « Il est lié au projet qui s’y trouvait. » si elle en a trouvé un. Une notification vous le signale aussi.

**Ce qui est synchronisé.** Ses informations (nom, couleur, description et consignes), ses agents, l’agent avec lequel ses sessions démarrent et ses paramètres, ses compétences et celles qui sont activées ou désactivées pour lui, ainsi que ses notes, ses constatations et son wiki. La façon dont les agents et les paramètres sont traités est décrite dans [Garder deux copies synchronisées](#keep-two-copies-in-sync).

**Ce qui reste sur chaque machine :** ses conversations et ses exécutions d’expériences, ses planifications (vous pouvez les déplacer une par une), les documents ajoutés à sa **Mémoire** et ses liens de partage, les autres dossiers avec lesquels il travaille, ainsi que les programmes, les connexions et les clés.

**Rien n’est écrit, renommé ou retiré dans le dossier** par la liaison : le petit fichier de vérification, qui disparaît aussitôt, est tout ce que Hydor y dépose. Le dossier n’est ni listé, ni surveillé, ni touché par un tour.

**Qui l’emporte.** La première fois, lorsque les deux projets ont une valeur et qu’elles diffèrent (un nom, une consigne, un paramètre, un champ d’agent), le projet depuis lequel vous avez fait la liaison l’emporte ; ce que l’un seulement possède est transmis à l’autre. Ensuite, une modification faite d’un côté est transmise à l’autre, et ce qui a changé des deux côtés est tranché par la machine qui garde la liaison (voir [Garder deux copies synchronisées](#keep-two-copies-in-sync)).

Les tours se déroulent comme pour une copie synchronisée : à la création de la liaison, toutes les quelques minutes, et lorsque vous cliquez sur **Synchroniser maintenant**. Un dossier partagé n’est pas surveillé : une modification qui y est faite n’en déclenche donc pas.

**Lorsque la liaison est impossible,** la boîte de dialogue en donne la raison, en toutes lettres, et **Lier** reste grisé :

- « Ce n’est pas le même dossier : un fichier déposé dans l’un n’est pas apparu dans l’autre » : les deux chemins désignent deux dossiers.
- « Il n’y a aucun dossier à … sur GPU box ».
- « « Shop » est déjà synchronisé avec … : arrêtez d’abord cette synchronisation » (ou « …déjà là-bas : arrêtez-la d’abord là-bas », lorsqu’il s’agit du projet de l’autre machine) : un projet n’est lié ou synchronisé qu’avec une seule machine à la fois.
- « Aucune des deux machines ne peut écrire dans ce dossier, Hydor ne peut donc pas savoir si c’est le même » : un dossier en lecture seule des deux côtés.
- « Le dossier de « Shop » n’est pas là pour le moment » : un lecteur qui n’est pas connecté. Connectez-le et réessayez. Une liaison déjà établie attend de la même façon : tant que le lecteur est absent, les notes attendent.
- « Elle est déjà sur cette machine : choisissez-en une autre » : la machine choisie est celle-ci sous un autre nom.

Les deux machines ont besoin d’une version de Hydor qui sait lier des dossiers partagés : pour une machine qui ne le sait pas, la boîte de dialogue indique « … exécute Hydor … : mettez-le à jour là-bas pour lier un dossier partagé avec elle » (voir [Quand une machine a une ancienne version de Hydor](/guide/devices#when-a-machine-has-an-older-hydor)).

Une machine qui ne fait qu’utiliser celle-ci (voir [Envoyer vers une machine qui utilise celle-ci](#send-to-a-machine-that-uses-this-one)) n’est jamais liée depuis ici, car ce qu’elle a du dossier (notes, agents, compétences) arriverait ici sans l’accord de la personne concernée : le choix est grisé avec « À lier depuis Hydor sur … ».

Faites la liaison depuis Hydor sur cette machine, où celle-ci est une machine comme les autres dès lors qu’elle l’autorise à l’ouvrir (voir [Laisser une machine que vous utilisez ouvrir celle-ci](/guide/devices#let-a-machine-you-use-open-this-one)).

**Arrêt.** **Arrêter la synchronisation** met fin à la liaison comme pour une copie synchronisée (voir [Voir et contrôler la synchronisation](#see-and-control-the-syncing)) : les deux projets et le dossier restent tels quels, et rien n’est supprimé.

Un projet lié par un dossier partagé **ne peut pas être déplacé** (« Son dossier est partagé avec … : arrêtez d’abord cela »), car le déplacer mettrait les fichiers de l’autre machine à la Corbeille. Son état s’affiche comme pour une copie, et son panneau ajoute « Un seul dossier, vu par les deux machines : ses fichiers ne sont pas copiés. »

### Déplacer un projet

**Déplacer** envoie le projet et, une fois qu’il est arrivé entier et vérifié, le retire d’ici, avec ce qu’il contenait, puisque tout cela se trouve désormais sur l’autre machine. Contrairement à **Supprimer le projet** (voir [Supprimer un projet](#delete-a-project)), rien n’en subsiste pour le reste de votre travail sur cette machine :

- Son dossier, ses compétences et les fichiers déposés dans ses documents vont à la Corbeille (vous pouvez les y récupérer).
- Ses documents, ce qu’il a conservé et les agents qui lui sont propres sont retirés (un agent qui travaille aussi dans d’autres projets reste pour eux).
- Ses notes de mémoire sont oubliées, ce que vous pouvez encore voir dans l’historique de la mémoire.
- Ses conversations restent sur cette machine, sans projet ; un projet déplacé démarre sans aucune.
- Si la Corbeille est sur un autre disque et ne peut pas accueillir le dossier, le dossier reste où il était et la boîte de dialogue l’indique.

Rien n’est retiré tant que la copie de l’autre côté n’est pas complète : si l’envoi échoue ou si vous l’annulez, le projet est toujours ici. La page d’un projet déplacé se ferme après que vous avez fermé la boîte de dialogue, puisqu’il n’est plus ici. Pour continuer à travailler sur les deux, utilisez **Copier** ou **Garder synchronisé**. Un projet dont le dossier est partagé avec une autre machine ne peut pas être déplacé, car les fichiers de l’autre machine iraient à la Corbeille : arrêtez d’abord la liaison (voir [Utiliser un dossier partagé](#use-a-shared-folder)).

## Connaissances partagées : des documents que toutes les sessions peuvent consulter

Les agents peuvent chercher dans les documents que vous ajoutez une seule fois : contrats, manuels, notes, articles, un dossier entier. Ils trouvent des passages d’après leurs mots ou leur sens, et citent le fichier et la page qu’ils ont lus. Les documents sont conservés dans des **bases de connaissances** : des collections nommées de fichiers que vous avez déposés et de dossiers de cet ordinateur.

![La page Connaissances partagées : une base de connaissances avec ses documents, ses dossiers et la zone pour essayer une recherche](images/projects-knowledge.webp)

- **Connaissances partagées** ([la page Connaissances partagées](/knowledge)) : toutes les sessions y cherchent, y compris dans un projet, sauf si le projet le désactive.
- **Les connaissances propres à un projet**, dans son onglet **Mémoire** (la pastille **Documents**) : seules les sessions de ce projet y cherchent, ainsi que celles d’un groupe qui intègre le projet.

Les Connaissances partagées forment une page à part, sans colonne de projets à côté. Pour l’ouvrir, cliquez sur **Connaissances partagées** dans le texte en haut de [Paramètres → Mémoire](/settings?s=memory), ou saisissez « connaissances partagées » dans la zone de recherche (Ctrl+K).

## Ajouter des documents

Tant qu’il n’y a pas de connaissances partagées, la page affiche « Ajoutez vos documents une fois pour toutes » au-dessus d’une grande zone où déposer des documents. Déposez-y des fichiers ou un dossier, et une base de connaissances appelée « Mes documents » est créée pour eux. **Commencer plutôt par un dossier de cet ordinateur** crée une base « Mes documents » vide, à laquelle vous ajoutez ensuite un dossier.

Chaque base de connaissances a sa propre zone de dépôt et son propre bouton **Ajouter un dossier de cet ordinateur**. Pour créer une autre base, cliquez sur **Nouvelle base de connaissances** en haut de la page (**Nouveau** sur un téléphone). Des bases séparées permettent de tenir les choses à part, et un agent peut chercher dans une base à partir de son nom, mais une seule suffit pour commencer.

### Déposer ou choisir des fichiers

Faites glisser des documents ou un dossier sur la zone d’une base de connaissances (« Déposez des documents ou un dossier ici »), ou cliquez sur **choisir des fichiers**, ou sur **dossier** pour sélectionner un dossier entier. Les fichiers sont copiés dans le dossier de données de l’app et lus dès qu’ils y sont, de sorte que les modifications apportées plus tard à vos originaux n’arrivent pas jusqu’à la base. Un petit panneau affiche l’envoi.

Si un fichier du même nom se trouve déjà dans la base, le panneau vous demande si vous voulez le **Remplacer**, **Ignorer les existants** ou **Annuler**.

Les fichiers viennent de l’appareil que vous utilisez. Sur un téléphone, **choisir des fichiers** ouvre le sélecteur de fichiers du téléphone ; la sélection d’un dossier entier n’est proposée que sur un ordinateur.

### Ajouter un dossier de cet ordinateur

1. Sur une base de connaissances, cliquez sur **Ajouter un dossier de cet ordinateur**.
2. Dans le menu qui s’ouvre (« Un dossier à lire et à tenir à jour »), saisissez le nom d’un dossier pour le trouver parmi les dossiers utilisés récemment et ceux de votre dossier personnel, ou saisissez son chemin, par exemple `~/Documents/Manuals`. Sélectionnez-le.

Le dossier est lu là où il se trouve : rien n’est copié. Il apparaît comme une pastille sur la base, et la base le suit.

- Une minute après le démarrage de l’app, puis toutes les heures, l’app lit ce qui est nouveau ou modifié dans le dossier et retire ce qui a été supprimé.
- Après un démarrage, elle réessaie aussi les documents qui n’ont pas pu être lus, qu’une version plus récente peut savoir lire.
- Pour le lire tout de suite, choisissez **Relire maintenant** dans le menu de la base.

« Cet ordinateur » est celui sur lequel Hydor tourne, qui n’est pas forcément l’appareil que vous avez sous les yeux.

Pour cesser de lire un dossier, cliquez sur le × de sa pastille. Ses documents quittent la base ; le dossier et ses fichiers ne sont pas touchés.

### Ce qui peut être lu

- **Documents** : PDF, Word, Excel, PowerPoint, OpenDocument, EPUB, CSV et RTF ; les anciens fichiers .doc, .xls et .ppt aussi lorsque LibreOffice est installé sur cet ordinateur.
- **Texte** : texte brut et Markdown, pages web (leur texte, sans le balisage), ainsi que fichiers de code et de données tels que JSON, YAML, Python ou JavaScript.

Sont exclus : les images ; les fichiers et dossiers dont le nom commence par un point (les cachés) ; et les dossiers créés par des outils, tels que `node_modules`, `.git`, `dist`, `build`, `target` et `venv`.

Limites :

- Un dossier est lu jusqu’à 20 000 fichiers et 12 niveaux de profondeur.
- D’un fichier texte de plus de 4 Mo, comme un gros journal ou un gros fichier de données, les 4 premiers Mo sont lus, et son dernier passage indique où il a été coupé.
- Les documents de plus de 300 Mo ne sont pas lus.
- Un PDF numérisé sans couche de texte n’a aucun texte à chercher.

Chaque document est découpé en passages d’environ 1 400 caractères au maximum, chacun gardant la page, la diapositive, la feuille ou le titre dont il provient, afin que les agents puissent le citer.

## Voir ce que contient une base de connaissances

Chaque base de connaissances est une carte. Sous son nom, une ligne indique ce qu’elle contient : ses documents et ses passages, la part qui est prête pour la recherche par le sens (lorsqu’elle est activée : « prête pour la recherche par le sens », ou un pourcentage pendant la préparation, qui augmente au fur et à mesure), et depuis combien de temps elle a été lue pour la dernière fois (« lue il y a 25 min »). Pendant la lecture, la ligne commence par « Lecture de 12 sur 40… ».

Tant que la recherche par le sens est activée mais ne peut pas préparer les passages pour le moment, une ligne au-dessus des bases de connaissances en donne la raison, et les agents trouvent les passages d’après leurs mots en attendant :

- **La recherche par le sens se met en place sur cet ordinateur**, avec ce qu’elle est en train de faire (installer PyTorch, par exemple) : une seule fois, la première fois.
- **La recherche par le sens démarre** : chargement de son modèle (téléchargement, la première fois).
- **La recherche par le sens attend de la mémoire**, avec la quantité disponible et celle dont elle a besoin. Elle réessaie toutes les quelques minutes ; fermer quelques programmes aide.
- **La recherche par le sens s’est arrêtée**, avec la raison. Cliquez sur **Réessayer** une fois le problème réglé (Python installé, par exemple), ou réessayez dans [Paramètres → Mémoire](/settings?s=memory&find=Search%20by%20meaning).

- **Afficher les documents** liste chaque document : son nom ou son chemin, puis le nombre de passages qu’il contient et sa taille. Cliquez sur un document pour l’ouvrir. **Masquer les documents** replie la liste.
  - Une épingle signale un document que vous avez épinglé pour la mémoire wiki et, tant que la mémoire wiki est activée, le menu **Plus** de sa ligne propose **Lire dans la mémoire wiki** (l’épingler) ou **Ne pas lire dans la mémoire wiki** (voir [Quand un projet a trop de documents](/guide/wiki-memory#when-a-project-has-too-many-documents)).
  - **aucun texte** signale un document dans lequel il n’y a rien à lire, et **lecture impossible** un document qui a échoué ; pointez-le pour en voir la raison.
- Lorsque certains documents n’ont pas pu être lus, une ligne rouge indique combien, avec les premiers et la raison de chacun.
- Un fichier que vous avez déposé peut être retiré avec le × à la fin de sa ligne (sur un ordinateur, il apparaît lorsque vous pointez la ligne). Cela supprime la copie de la base. Un document issu d’un dossier de cet ordinateur n’a pas de × : retirez-le du dossier lui-même, ou cessez de lire le dossier.

## Renommer, déplacer, relire ou supprimer une base de connaissances

Le bouton ⋯ (**Plus**) en haut à droite d’une base de connaissances ouvre son menu :

- **Relire maintenant** : relit tout de suite ses fichiers et ses dossiers, pour des fichiers qui viennent d’être ajoutés ou un dossier qui a changé, et réessaie les documents qui n’ont pas pu être lus.
- **Renommer** : ouvre **Renommer la base de connaissances**. Saisissez le nouveau nom (60 caractères au maximum) et cliquez sur **Enregistrer**.
- **Déplacer vers** : **Connaissances partagées**, ou l’un de vos projets ; une coche indique où se trouve la base actuellement. Dans un projet, seules les sessions de ce projet la consultent ; dans les connaissances partagées, toutes les sessions la consultent. Cet élément apparaît dès que vous avez des projets.
- **Supprimer** : demande « Supprimer *nom* ? » Ses passages disparaissent, ainsi que les fichiers qu’on y a déposés ; les dossiers présents sur cet ordinateur restent inchangés. Cliquez sur **Supprimer** pour confirmer.

## Donner à un projet ses propres documents

Ouvrez les détails du projet, allez dans son onglet **Mémoire** et choisissez la pastille **Documents**.

- Ajoutez des documents avec **Ajouter** → **Fichiers…**, ou déposez des fichiers ou un dossier n’importe où sur l’onglet : une base de connaissances portant le nom du projet est créée pour eux, et les documents rejoignent la liste.
  - **Ajouter** → **Un dossier à garder à jour…** (ou **Ajouter un dossier** sous la pastille) lit un dossier de cet ordinateur à son emplacement, comme dans [Ajouter un dossier de cet ordinateur](#add-a-folder-on-this-computer) ; une × à côté d’un dossier arrête sa lecture, après confirmation.
  - Tant qu’il n’y a aucun document, la pastille est une zone de dépôt, avec **Ajouter un dossier à garder à jour** en dessous.
- Chaque document est une ligne (« Document · 12 passages · 2,1 Mo · lu hier »). Cliquez dessus pour voir d’où il vient, son format, sa taille et ses passages, la date de sa lecture, **Ouvrir**, **Retirer** et **Lire dans la mémoire wiki**.
  - **Retirer** s’applique à un fichier que vous avez ajouté : cela supprime la copie conservée par Hydor.
  - **Relire les documents**, dans le menu **⋯**, relit tout de suite les fichiers et les dossiers.
- La zone de recherche au-dessus de la liste explore les documents ainsi que les notes et le wiki du projet (voir [Essayer une recherche vous-même](#try-a-search-yourself)).
- Que les sessions du projet recherchent aussi dans les connaissances partagées se règle par un interrupteur de l’onglet **Paramètres** du projet, **Rechercher aussi dans les connaissances partagées**, activé tant que vous ne le désactivez pas.
  - Désactivé, elles ne recherchent que dans les documents propres au projet (et, dans un groupe, dans ceux de ses projets).
  - La ligne en dessous indique combien de documents partagés existent, avec un lien **Connaissances partagées**.

Une base de connaissances peut être déplacée dans un projet depuis son menu sur la page Connaissances partagées (**Déplacer vers**), et revenir. L’index de recherche du wiki, une base appelée « Project wiki », ne figure pas parmi les documents d’un projet.

## Comment les agents recherchent dans vos documents

Dès qu’il existe au moins une base de connaissances, les agents disposent d’outils pour rechercher dans les documents que leur session peut consulter, lire davantage d’un document autour d’un passage et lister le contenu des bases de connaissances. Claude Code, Codex, Custom et les agents qui parlent ACP et acceptent les serveurs MCP (serveurs d’outils) les ont tous.

Au début d’une session, l’agent est informé des bases de connaissances dans lesquelles il peut chercher et du nombre de documents de chacune ; dans un projet, il sait aussi si chacune est propre au projet, partagée, ou issue d’un projet que son groupe réunit.

On lui demande de chercher d’abord dans ces bases, avant le web ou la mémoire, lorsqu’une question peut y trouver sa réponse ; de répondre d’après ce que disent les passages ; de citer chaque passage utilisé avec son fichier, sa page ou sa partie, et son chemin ; et de le dire quand les documents ne répondent pas à la question.

Dans la conversation, une recherche apparaît comme une étape : **Documents explorés**, ce qui a été cherché, et le nombre de passages trouvés, ou « aucun résultat ». Cliquez dessus pour voir les passages, chacun avec son fichier, sa page et sa base de connaissances. Cliquez sur un passage pour ouvrir le fichier.

### Par les mots, par le sens ou le texte exact

Les agents recherchent de trois façons :

- **Par les mots** : les passages qui contiennent les mots de la question, les meilleures correspondances d’abord. Toujours disponible.
- **Par le sens** : les passages qui veulent dire ce que demande la question, même avec d’autres mots ou dans une autre langue. Cela requiert la **Recherche par le sens**, activée tant que vous ne la désactivez pas dans [Paramètres → Mémoire](/settings?s=memory&find=Search%20by%20meaning).
  - Elle s’exécute sur cet ordinateur, et tant qu’elle est activée, chaque base se prépare en arrière-plan (voir [Mémoire](/guide/memory#search-by-meaning)).
  - Tant qu’elle est désactivée, la page Connaissances partagées et l’onglet Connaissances de chaque projet indiquent où l’activer, et les agents trouvent les passages par leurs mots.
- **Le texte exact** : une expression entre guillemets (« délai de préavis ») ou un motif entre barres obliques (une expression régulière, comme `/INV-\d+/`), trouvés comme le ferait la commande grep : pour les noms, les nombres et les codes. Ces passages arrivent dans l’ordre où ils figurent dans les documents.

Un agent recherche par les mots et par le sens ensemble, sauf s’il demande l’un des deux, et une question entre guillemets ou entre barres obliques est recherchée à l’identique. Il reçoit 8 passages à la fois, sauf s’il en demande davantage (jusqu’à 25), et il peut chercher dans une seule base de connaissances grâce à son nom.

### Essayer une recherche vous-même

Sur la page Connaissances partagées, au-dessus des bases de connaissances, un champ affiche « Essayez une recherche, comme les agents : une question, ou « mots exacts » entre guillemets ». Saisissez votre texte et appuyez sur Entrée. Jusqu’à 10 passages reviennent, chacun avec son fichier et sa page, sa base de connaissances et la manière dont il a été trouvé : **par les mots**, **par le sens**, ou les deux, ou **par le texte exact** pour un texte exact. Cliquez sur l’un d’eux pour ouvrir le fichier.

Sur la page Connaissances partagées, ce champ recherche ce que recherche une session hors de tout projet. Dans un projet, la zone de recherche de son onglet **Mémoire** recherche ensemble les notes, le wiki et les documents du projet, et jamais les connaissances partagées.

## Quelles sessions recherchent dans quelles connaissances

| Une session… | recherche |
|---|---|
| hors de tout projet | les connaissances partagées |
| dans un projet | les documents propres au projet, et les connaissances partagées sauf si le projet les désactive |
| dans un groupe | les documents propres au groupe, les documents de chaque projet qu’il réunit, et les connaissances partagées sauf si le groupe les désactive |
| démarrée par une autre session (un sous-agent Hydor) | ce que recherche la session qui l’a démarrée |

Les outils de connaissances ne font jamais remonter les documents d’un autre projet, pas même lorsqu’un agent demande un fichier par son chemin. Une base de connaissances dont le projet a été supprimé devient partagée.

## Demander à un agent

- « Rejoue mon test enregistré et dis-moi quels objets de la scène ont changé à la dernière image. »
- « Crée un projet appelé Impôts 2026 pour mes justificatifs et ma déclaration de revenus. Ses sessions doivent démarrer avec le Chercheur, et chaque agent doit savoir que les montants sont en EUR. »
- « Crée un projet appelé Boutique pour mon code dans ~/code/shop. »
- « Que contient mon projet Thèse dans ses fichiers ? Déplace-y le suivi de lectures. »
- « Enregistre ce rapport dans mon projet Thèse, dans son dossier reports. »
- « Dans quels dossiers ai-je travaillé qui ne sont pas encore dans un projet ? Crée des projets pour les deux que j’utilise le plus. »
- « Lesquels de mes projets viennent de Claude Code ou de Codex ? »
- « Déplace ma session sur les formulaires d’impôts dans le projet Impôts 2026. »
- « Sors ces trois sessions de leur projet. »
- « Ouvre Projets et montre-moi les sessions les plus récentes de mon projet Thèse. »
- « Lequel de mes projets n’a eu aucune session depuis un mois ? »
- « Partage mon projet Thèse avec toute personne disposant du lien, en lecture seule, pendant une semaine. »
- « Donne au compte de Maria un accès en modification à mon projet Thèse. »
- « Qu’est-ce qui attend ma réponse dans mon projet Dense retriever ? »
- « Que s’est-il passé dans mon projet Dense retriever depuis ma dernière visite ? »
- « Ne crée pas de projet pour ~/code/scratch de ta propre initiative. »
- « Copie ~/Downloads/contract.pdf dans mon projet Impôts 2026, et fais-le aussi travailler avec ~/Documents/Receipts. »
- « Regroupe mes projets Thèse et Notes de lecture en un seul appelé Tout pour la thèse. »
- « Donne une compétence à mon projet Thèse : citer en APA 7 et vérifier que chaque DOI fonctionne avant que je rende un chapitre. »
- « Copie la compétence de rédaction dans mon projet Jardin, et modifie-la là-bas pour employer des mots simples destinés aux enfants. »
- « Dans mon projet Site de la boutique, active la compétence docker et désactive la compétence deploy de Claude Code, pour ce projet uniquement. »
- « Ajoute le dossier ~/Documents/Manuals à mes connaissances partagées. »
- « Rends mon projet Impôts 2026 privé : les autres projets ne doivent pas pouvoir y faire de recherche. »
- « Déplace la base de connaissances Contrats dans le projet Impôts 2026, et empêche ce projet de rechercher dans les connaissances partagées. »
- « Quelles bases de connaissances ai-je, et quels documents n’ont pas pu être lus ? »
- « Partage mon projet Thèse avec Maria pour qu’elle puisse commenter, pendant un mois, et avec Nikos pour qu’il puisse modifier les documents. »
- « Avec qui mon projet Thèse est-il partagé, et qu’a fait chacun en dernier ? »
- « Réponds aux commentaires de Maria sur le chapitre 3, puis résous ceux que tu as traités. »
- « Arrête de partager mon projet Thèse avec Nikos. »
- « Copie mon projet Thèse sur ma machine GPU, sans node_modules, et dis-moi quand c’est fait. »
- « Garde ce projet synchronisé avec l’ordinateur portable et la station de travail. »
- « Mon dossier NAS ~/nas/shop est le même dossier que /volume2/dev/shop sur le NAS. Lie mon projet Boutique à celui qui s’y trouve. »
- « Lesquels de mes projets partagent leur dossier avec une autre machine ? »
- « Mon ordinateur portable autorise ce serveur à s’y connecter. Envoie mon projet Thèse d’ici vers l’ordinateur portable et garde-le synchronisé. »
- « Déplace mon projet Impôts 2026 vers l’ordinateur de bureau à la maison. »
- « Envoie le projet Thèse sur mon ordinateur portable. »
- « Lesquels de mes projets sont synchronisés avec une autre machine, et lesquels sont en attente ou bloqués ? »
- « Synchronise maintenant mon projet Thèse avec l’ordinateur portable, et dis-moi si un fichier a été modifié des deux côtés. »
- « Arrête de synchroniser mon projet Thèse avec la machine GPU. »
- « Combien le projet Thèse a-t-il coûté aux tarifs de l’API au cours des 30 derniers jours, et quels modèles a-t-il utilisés ? »
