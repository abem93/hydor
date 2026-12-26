# Apparence, langue et mises à jour

Lorsque vous quittez Tauri normalement, l’app enregistre vos onglets normaux et les statistiques en attente du bloqueur de publicités, puis ferme ses navigateurs. Si un navigateur doit être arrêté de force, les compteurs en attente sont enregistrés avant cet arrêt. Fermer la fenêtre laisse le backend en cours d’exécution.

L’aperçu Tauri pour macOS possède une icône dans la barre des menus avec **Open Hydor**, **Quick Ask**, **Open in Browser**, **Settings…**, **Check for Updates…** et **Quit Hydor**. **Stop** est activé lorsqu’un agent contrôle l’ordinateur. Fermer la fenêtre laisse le backend fonctionner ; quitter arrête le backend de l’application. Dans cet aperçu, l’option de mise à jour ouvre Général ; les mises à jour automatiques de Tauri ne sont pas encore disponibles. Vous pouvez activer le démarrage à la connexion dans Général ; il utilise une entrée propre à Tauri et n’est pas activé automatiquement dans les versions d’aperçu.

Le fork Tauri reçoit les changements par des mises à jour du code relues et ses propres compilations. Les mises à jour Electron d’origine ne doivent pas le remplacer. Les changements du serveur et de l’interface partagés restent à examiner ; les corrections propres à Electron nécessitent une vérification distincte pour Tauri. Cette préversion ne dispose pas de mise à jour automatique du fork.

Dans **Paramètres → Général**, la préversion Tauri affiche **Les mises à jour proviennent de compilations relues du fork**. Les mises à jour automatiques d’origine restent désactivées dans la fenêtre comme dans le serveur sans interface.

![Tauri](images/app-tauri-updates.webp)

Au démarrage normal de Tauri, son serveur privé charge les paramètres de votre shell de connexion et les fichiers d’environnement de Hydor. Il conserve les chemins des agents, les profils, les variables de connexion et les proxys personnalisés. Les vérifications isolées ignorent ces paramètres. Le dossier de données approuvé, le serveur local et l’interface fournie restent fixés ; un dossier de données différent empêche le démarrage.

Comment l’app s’affiche et se comporte pour vous, et comment elle se met à jour toute seule. Cette rubrique couvre :

- le mode sombre ou clair, les thèmes intégrés et les vôtres ;
- la langue, la part de mouvement dans l’app et la taille du texte ;
- ce que fait Entrée pendant qu’un agent travaille, le démarrage avec l’ordinateur et le maintien de l’ordinateur éveillé pendant que les agents travaillent ;
- poser une question à un agent depuis n’importe quelle app avec Quick ask ;
- les mises à jour et les notes de version ;
- le mot de passe pour les navigateurs et les téléphones, la déconnexion, les comptes pour d’autres personnes et l’endroit où l’app conserve ses données.

![Paramètres → Général : les thèmes](images/app.webp)

## Choisir le mode sombre, clair ou celui de votre appareil

Dans **Paramètres**, recherchez une section ou une option par son nom. Sous le champ de recherche, **Apparence**, **Langue**, **Animations** et **Taille du texte** indiquent les valeurs actuelles sur cet appareil. Sélectionnez-en une pour accéder directement au réglage.

Ouvrez [Paramètres → App → Général](/settings?s=general&find=Appearance). Le groupe **Apparence** a un sélecteur à côté de son titre :

- **Sombre** : toujours un thème sombre.
- **Clair** : toujours un thème clair.
- **Système** : suit votre appareil, avec un thème sombre quand il est réglé sur sombre (la nuit, par exemple) et un thème clair sinon.

Le mode est conservé dans ce navigateur : votre téléphone et votre ordinateur peuvent donc différer. La zone de recherche (Ctrl+K, ⌘K sur un Mac) propose **Basculer entre clair et sombre**, qui passe aussitôt le mode sur clair ou sur sombre.

## Choisir un thème

Les aperçus **Sombre** et **Clair** montrent le thème choisi pour chaque mode. Sélectionnez un aperçu pour changer de mode. Sous chaque aperçu, une coche indique le thème sélectionné. Chaque thème a son propre menu (⋯).

![Les images des thèmes, avec le menu de l’une d’elles ouvert : Créer une copie à modifier et Copier pour partager](images/app-theme-menu.webp)

Quatre thèmes sont fournis avec l’app :

- **Hydor Sombre** : un noir pur derrière vos sessions, des panneaux d’un noir bleuté froid et un accent pervenche. C’est le thème sombre au départ.
- **Minuit** : un noir pur derrière vos sessions, des panneaux d’un presque-noir chaud et un accent doré.
- **Hydor Clair** : un blanc cassé chaud avec un accent doré profond. C’est le thème clair au départ.
- **Sauge** : un papier gris-vert froid avec un accent bleu canard profond.

Cliquez sur un thème pour l’utiliser. Il devient le thème de son mode, et le mode passe sur celui-ci (sauf si le mode est **Système** : le thème s’affiche alors chaque fois que votre appareil est dans ce mode).

- Chaque mode garde son propre choix : vous pouvez avoir Minuit la nuit et Sauge le jour.
- En mode **Système**, l’aperçu actif indique quel thème est affiché.
- Pour changer de thème par son nom, appuyez sur Ctrl+K (⌘K sur Mac), saisissez le nom et choisissez le thème.

Ouvrez ⋯ à côté d’un thème pour afficher les options suivantes.

- **Créer une copie à modifier** : ouvre l’éditeur de thème avec une copie du thème.
- **Copier pour partager** : copie le thème sous forme de texte, à importer ailleurs.
- **Modifier** et **Supprimer** : uniquement pour les thèmes que vous avez créés. La suppression demande d’abord confirmation, et les appareils qui l’utilisaient reviennent au thème Hydor.

Le thème affiché se choisit dans chaque navigateur. Les thèmes que vous créez sont conservés par l’app et proposés sur chaque appareil que vous utilisez.

## Créer votre propre thème

L’éditeur de thème est un panneau à droite sur un ordinateur, et une feuille qui monte du bas sur un téléphone. Pendant que vous modifiez, toute l’app affiche vos changements : vous voyez chaque couleur là où elle est utilisée.

![L’éditeur de thème ouvert à côté de la page des paramètres, avec l’accent réglé sur un vert et l’app qui le porte déjà](images/app-editor.webp)

1. Cliquez sur [**Nouveau thème**](/settings?s=general&find=New%20theme) sous les images. L’éditeur s’ouvre avec une copie du thème affiché, nommée « Mon thème » (ou utilisez **Créer une copie à modifier** sur n’importe quel thème).
2. Donnez-lui un nom et choisissez **Sombre** ou **Clair** comme base. La base définit les couleurs du code et les couleurs affichées par les programmes dans le terminal, et complète toute couleur que le thème omet.
3. Modifiez les couleurs de votre choix : cliquez sur un échantillon pour en choisir une, ou saisissez un code hexadécimal comme `#1e3a2f`.
4. Cliquez sur **Enregistrer le thème**. L’app l’utilise aussitôt.

Rien n’est conservé tant que vous n’enregistrez pas : **Annuler**, ✕ (**Fermer sans enregistrer**) ou Échap rétablissent le thème que vous aviez. **Copier** copie le thème sous forme de texte, comme **Copier pour partager**.

Vous pouvez avoir jusqu’à 40 thèmes à vous ; **Nouveau thème** et **Importer** deviennent grisés à ce stade.

### Les couleurs que vous pouvez régler

- **Arrière-plans** : Page (derrière tout), Barre latérale, Cartes (la zone de message, les cartes de paramètres, les panneaux), Menus et boîtes de dialogue, Champs (zones de saisie et remplissages discrets), Survol (lignes sous le pointeur, pastilles), Sélection (la ligne ouverte, les boutons secondaires).
- **Texte** : Texte, Texte secondaire, Texte atténué (indications, heures, libellés).
- **Bordures** : Bordures, Bordures marquées (zones de saisie et boutons à contour).
- **Accent** : Accent (boutons principaux, liens, focus, sélection), Texte sur l’accent.
- **Statut** : En cours ; Besoin de vous, avertissements ; Terminé, lignes ajoutées ; Échec, lignes retirées ; Information.
- **Agents** : Claude, Codex.
- **Code et terminal** : Blocs de code, Arrière-plan du terminal, Texte du terminal.

Une couleur de texte devenue difficile à lire sur les arrière-plans où elle s’affiche déclenche un avertissement, « difficile à lire », avec son contraste (par exemple 2,8:1). 4,5:1 se lit bien, ou 3:1 pour le texte atténué.

## Partager un thème ou en importer un

Pour donner un thème à quelqu’un, ou à un autre de vos Hydor :

1. Dans le menu du thème (⋯), choisissez **Copier pour partager** (ou **Copier** dans l’éditeur). Le thème est copié sous la forme d’un court texte.
2. Envoyez ce texte.

Pour ajouter un thème qu’on vous a donné :

1. Cliquez sur [**Importer**](/settings?s=general&find=Import) sous les images des thèmes.
2. Collez le texte dans **Importer un thème** et cliquez sur **Ajouter un thème**.

Le thème est ajouté aux vôtres et utilisé aussitôt. Si le texte n’est pas un thème, l’app affiche « Ce n’est pas un thème » et demande ce que **Copier pour partager** vous a donné.

## Changer de langue

[Paramètres → App → Général → Préférences → Langue](/settings?s=general&find=Language) est un menu qui propose les langues dans lesquelles l’app est affichée.

![Le menu Langue ouvert, avec les huit langues dans lesquelles l’app est affichée](images/app-language.webp)

- **English** (anglais)
- **Deutsch** (allemand)
- **Español** (espagnol)
- **Français**
- **Português (Brasil)** (portugais, Brésil)
- **Ελληνικά** (grec)
- **日本語** (japonais)
- **中文（简体）** (chinois simplifié)

En choisir une recharge la page dans cette langue. Le choix est conservé dans ce navigateur ; au départ, l’app suit la langue de votre navigateur quand elle la propose, et l’anglais sinon.

### Ce qui change

Seuls les mots propres à l’app changent, et les dates et les heures sont écrites comme le fait cette langue. Ce que les personnes et les agents ont écrit reste tel quel : conversations, notes de mémoire, noms et descriptions que vous avez donnés aux éléments, fichiers, code et terminaux.

### Ce que font les agents

Les agents vous écrivent dans la langue que vous choisissez : on le leur demande, sauf si vous leur écrivez dans une autre langue ou en demandez une, et le code, les commandes et les noms de fichiers restent tels quels.

- Cela parvient à chaque agent quand il démarre ou reprend.
- Les notifications arrivent aussi dans cette langue, y compris sur votre téléphone.
- L’app indique sa langue aux agents à chaque ouverture : si vos appareils sont réglés sur des langues différentes, les agents et les notifications suivent la dernière ouverte.

## Choisir la part de mouvement

[Paramètres → App → Général → Préférences → Animations](/settings?s=general&find=Motion) détermine la part de l’app qui bouge sur cet appareil.

![Les lignes Langue, Animations et Taille du texte du groupe Préférences](images/app-motion.webp)

Quelques exemples de ce qui bouge :

- Quand vous triez un tableau dans une réponse, les lignes glissent vers leur nouvel ordre en **Pleine** et en **Calme**.
- Sur un ordinateur en mouvement **Pleine**, une épingle voyage jusqu’à la confirmation qui nomme le tableau de bord que vous avez choisi.
- Ouvrir ou fermer un résultat d’outil ou un projet dans la liste des sessions déplie ou replie son contenu sous son titre.

| Choix | Ce qui bouge |
| --- | --- |
| **Pleine** (au départ) | Tout, comme indiqué plus bas |
| **Calme** | Tout cela sauf les cinq choses qui bougent quand vous ouvrez quelque chose (plus bas) : rien ne glisse ni ne s’estompe quand vous ouvrez une page ou une fenêtre |
| **Désactivé** | Rien de tout cela. Seul le travail en cours continue de bouger : le filet d’eau qui traverse le Ω pendant un chargement, et les points des sessions au travail |

### Ce qui bouge en mode Pleine

- **Petites touches** : un bouton s’enfonce un peu pendant que vous appuyez et revient, une copie se transforme en coche qui se dessine, et un interrupteur rebondit.
- **Où vous êtes** : la barre de la barre d’icônes glisse vers la page que vous avez ouverte, et le point d’une session change selon son statut (un anneau s’étend quand le travail se termine, deux pulsations quand elle a besoin de vous).
- **Listes et nombres** : les listes glissent vers leurs nouvelles places et se referment là où un élément a disparu, les nombres comptent jusqu’à leurs nouvelles valeurs, et le badge de la Boîte de réception apparaît d’un bond.
- **Attente et fin** : l’eau du logo monte une fois quand une session se termine, les images scintillent jusqu’à leur arrivée, et une étape qui se termine dessine sa coche.

### Les cinq qui bougent quand vous ouvrez quelque chose

Le mode **Calme** les écarte :

- La barre latérale glisse quand vous la masquez ou l’affichez.
- La colonne à côté d’une page (la colonne de droite du Navigateur, le panneau **Demander à un agent** de la page Fichiers) glisse pour entrer et sortir.
- Les pages se fondent l’une dans l’autre quand vous passez de l’une à l’autre (pas vers le Navigateur ni depuis lui).
- Les aspects clair et sombre se fondent quand vous changez de thème.
- Les fenêtres apparaissent à l’ouverture, au-dessus d’une page qui s’assombrit derrière elles.

Une boîte de dialogue ou une fenêtre (les détails d’un projet, la fenêtre d’un fichier, une page ouverte par-dessus l’app, l’éditeur d’agent) monte un peu en grandissant jusqu’à sa taille. Sur un téléphone, où ces fenêtres se tiennent en bas de l’écran, elle monte depuis le bord inférieur comme une feuille.

Un panneau latéral (les détails d’une session sur un écran étroit, le panneau d’une tâche en arrière-plan) glisse depuis la droite. La zone de recherche (Ctrl+K) et la visionneuse d’images et de vidéos apparaissent en fondu rapide. Elles se ferment aussitôt.

### Règles qui valent toujours

- Chacune de ces interactions dure moins d’une demi-seconde, ne retarde jamais ce que vous ouvrez et ne se répète jamais, sauf pour le travail en cours.
- Le réglage **Réduire les animations** de votre appareil l’emporte toujours : s’il est activé, l’app se comporte comme si **Désactivé** était choisi, quoi qu’indique le réglage ici.
- Le choix est conservé dans ce navigateur.
- Sur un téléphone, les glissements de la barre latérale et des colonnes et les fondus entre pages ne sont pas joués, mais les fenêtres montent toujours depuis le bas.

## Agrandir le texte

Si le texte est petit à lire, par exemple sur un téléphone, [Paramètres → App → Général → Préférences → Taille du texte](/settings?s=general&find=Text%20size) l’agrandit sur cet appareil :

| Choix | Taille |
| --- | --- |
| **Par défaut** | Comme l’app est fournie |
| **Grand** | Environ 15 % plus grand |
| **Plus grand** | Environ 30 % plus grand |

Cela agrandit ce que vous lisez et écrivez : les messages d’une conversation (les réponses de l’agent et les vôtres), les pages d’Aide et la zone où vous saisissez. Les menus, la barre latérale, les éditeurs et les cartes qu’un agent affiche gardent leur taille. Le choix est conservé dans ce navigateur : votre téléphone et votre ordinateur peuvent donc différer.

## Décider de ce que fait Entrée pendant qu’un agent travaille

Dans le groupe **Sessions**, [**Envoi pendant qu’un agent travaille**](/settings?s=general&find=Sending%20while%20an%20agent%20works) détermine ce qui se passe quand vous envoyez un message alors que l’agent est en plein tour.

![Le groupe Sessions de Paramètres → Général : Envoi pendant qu’un agent travaille, Reprendre après les limites d’utilisation et Règles de titre](images/app-sessions.webp)

| Choix | Entrée | Ctrl+Entrée (⌘Entrée sur un Mac) |
| --- | --- | --- |
| **Rejoindre le tour** (au départ) | Ajoute votre message au tour en cours, afin que l’agent en tienne compte tout de suite | Attend la fin du tour à la place |
| **Attendre qu’il se termine** | Place votre message dans la file, et il part à la fin du tour | L’ajoute au tour en cours à la place |

Le choix est conservé dans ce navigateur. Pour en savoir plus sur la file, voir [Sessions](/guide/sessions).

## Activer ou désactiver les suggestions du terminal

Dans le groupe **Terminaux**, [**Suggestions du terminal**](/settings?s=general&find=Terminal%20suggestions) (activé au départ) affiche du texte grisé après le curseur dans les terminaux de l’app, avec la suite la plus probable de la commande ; → l’accepte. Le désactiver masque seulement le texte grisé : Ctrl+Espace affiche toujours la liste des suggestions. Le réglage est conservé dans ce navigateur. Voir [Suggestions grisées](/guide/files-git#grey-suggestions).

## Reprendre les sessions après une limite d’utilisation

[**Reprendre après les limites d’utilisation**](/settings?s=general&find=Resume%20after%20usage%20limits) (désactivé au départ) : quand un tour s’arrête parce que l’utilisation d’un forfait est épuisée, la session continue d’elle-même une minute après la réinitialisation de la limite. Le réglage est conservé par l’app, il fonctionne donc sans qu’aucun navigateur soit ouvert. Plus de détails dans [Utilisation, limites et coûts](/guide/usage).

## Nommer les nouvelles sessions à votre façon

Les [**Règles de titre**](/settings?s=general&find=Title%20rules) sont des règles écrites en toutes lettres sur la façon de nommer les nouvelles sessions : « Commence par la date du jour, comme 2026-12-08. », « Écris les titres en grec. », « Mets d’abord le numéro du ticket. »

- Elles sont transmises au modèle d’appoint avec son prompt, accompagnées de la date du jour, chaque fois qu’il nomme une session.
- Un projet peut ajouter ses propres règles dans son onglet **Paramètres**, et le modèle reçoit les deux.
- La réponse reste un titre court sur une seule ligne.
- Les règles sont conservées par l’app, elles fonctionnent donc sans qu’aucun navigateur soit ouvert, et jusqu’à 600 caractères y tiennent.

Une session dont le premier message est trop vague pour la nommer (un lien et rien d’autre, « salut », « continue », une erreur collée sans mots de votre part, moins de quatre mots) est nommée de nouveau une seule fois, après la première réponse de l’agent : une question courte de plus au modèle d’appoint, avec les mêmes règles. Un titre que vous ou l’agent avez défini n’est jamais remplacé. Les sessions confidentielles ne sont jamais nommées une seconde fois. Voir [Le titre d’une nouvelle session](/guide/sessions#start-a-session).

## Supprimer les sessions inactives

L’app conserve chaque session, quoi que fasse le programme propre à l’agent (voir [Chaque session est conservée](/guide/usage#every-session-is-kept)), jusqu’à ce que personne ne s’en soit servi pendant longtemps. [**Supprimer les sessions inactives**](/settings?s=general&find=Delete%20inactive%20sessions) (activé au départ) supprime les sessions inactives depuis **1 an**, quelques centaines par jour au plus.

- Choisissez la durée d’inactivité autorisée dans le menu à côté de l’interrupteur sur sa ligne : **Après 3 mois**, **Après 6 mois**, **Après 1 an**, **Après 2 ans** ou **Après 5 ans**.
- Désactivez l’interrupteur pour conserver toutes les sessions pour toujours.
- Une session est inactive à partir de la dernière fois où il s’y est passé quelque chose.
- Certaines sessions restent toujours : celles qui sont épinglées, et celles qui sont au travail, qui vous attendent, qui ont des messages en file, qui sont en veille, qui doivent reprendre après une limite, qui s’exécutent dans VS Code ou dans un terminal, ou qui ont une pull request ouverte.
- Une session supprimée quitte la liste et sa conversation disparaît, mais ses chiffres restent dans l’[Activité](/stats).

Le réglage est conservé par l’app, il fonctionne donc sans qu’aucun navigateur soit ouvert.

## Limiter chaque session

[**Limiter chaque session**](/settings?s=general&find=Limit%20each%20session) plafonne ce qu’une session peut utiliser : le programme de son agent et tout ce qu’il exécute (commandes, serveurs qu’il démarre). Choisissez la mémoire (de **2 Go de mémoire** à **16 Go de mémoire**, ou **Aucune limite de mémoire**) et les processeurs (de **1 processeur** à **8 processeurs**, ou **Aucune limite de processeur**).

- Les limites s’appliquent à partir du prochain démarrage de l’agent d’une session ; les sessions déjà en cours gardent celles avec lesquelles elles ont démarré.
- Si la mémoire est dépassée, c’est le programme qui en a demandé davantage qui est arrêté, pas l’app ni une autre session : l’agent voit sa commande se terminer et peut poursuivre. Les Infos de la session et Système → Monitor l’indiquent : « un programme arrêté à sa limite de mémoire ».
- Lorsque les processeurs sont atteints, les programmes de la session s’exécutent plus lentement, et le reste de l’ordinateur reste disponible.
- Les limites fonctionnent sous Linux, via le systemd de votre utilisateur : chaque session s’exécute dans un scope qui lui est propre.
- Ailleurs, ou sans systemd utilisateur en cours d’exécution, les menus sont désactivés et le (i) de la ligne en donne la raison. Ce que chaque session utilise reste visible dans [Monitor](/system/monitor).

## Démarrer l’app au démarrage de l’ordinateur

Dans le groupe **Démarrage et mises à jour**, [**Démarrer au démarrage de cet ordinateur**](/settings?s=general&find=Start%20when%20this%20computer%20starts) relance l’app après un redémarrage de l’ordinateur, et après un plantage. Cette option est activée au départ : le programme d’installation configure l’app comme un service, et une copie lancée à la main depuis un clone git en configure un à sa première exécution.

Ce que l’interrupteur peut faire dépend de la manière dont l’app s’exécute, et la ligne placée dessous (ainsi que son (i)) l’indique :

| Manière d’exécuter l’app | Ce que fait l’interrupteur |
| --- | --- |
| **En tant que service de votre utilisateur** (l’installation habituelle) | Il l’active ou la désactive. L’app démarre au démarrage de l’ordinateur, avant même que quelqu’un se connecte ; si la ligne indique qu’elle ne démarre qu’une fois que vous vous êtes connecté, exécutez une fois `sudo loginctl enable-linger $USER` sur l’ordinateur pour changer cela |
| **En tant que service système** | La modification nécessite des droits d’administrateur sur l’ordinateur |
| **Dans Docker** | Sa politique de redémarrage la relance (`restart: unless-stopped`), et l’interrupteur ne peut pas la modifier |
| **Dans une app de bureau** | Elle s’ouvre en arrière-plan quand vous vous connectez, avec son icône dans la barre des menus (sous Windows dans la zone de notification de la barre des tâches, sous Linux dans la zone de notification du système) et sa fenêtre fermée. Elle est activée dès la première ouverture (l’app Mac depuis le dossier Applications) |
| **Lancée d’une autre manière** | L’activer la configure comme un service de votre utilisateur. Quand ce n’est pas possible (pas de systemd pour votre utilisateur), la ligne l’indique |

Sur Mac, quand vous fermez la fenêtre, Hydor continue de fonctionner et son icône reste dans le Dock et la barre des menus. Cliquez sur l’icône du Dock pour rouvrir la fenêtre. Pour quitter Hydor, faites un clic droit sur cette icône et choisissez **Quitter**. Quand Hydor démarre en arrière-plan à l’ouverture de session, la fenêtre reste masquée.

Pendant le chargement de l’app, dans un navigateur ou au démarrage d’une app de bureau, son logo s’affiche avec un filet d’eau vive qui traverse le Ω. Dès que l’app est prête, elle apparaît sous le logo, qui s’efface tandis que le Ω s’illumine entièrement et que l’écran autour se dégage. Vous pouvez cliquer et saisir du texte immédiatement. Si votre appareil demande de réduire les animations, le logo disparaît simplement.

## Garder l’ordinateur éveillé

Dans les apps de bureau (Mac, Windows et Linux), [**Garder l’ordinateur éveillé**](/settings?s=general&find=Keep%20the%20computer%20awake), sous **Démarrer au démarrage de cet ordinateur**, empêche l’ordinateur de se mettre en veille tout seul tant qu’il y a du travail à faire : une longue exécution n’est pas interrompue en route, et une tâche prévue à 7 h 00 s’exécute à 7 h 00 plutôt qu’à la prochaine ouverture de l’écran. Il propose trois choix :

- **Pendant que les agents travaillent et avant les tâches planifiées** (par défaut) : tant qu’un agent travaille sur cet ordinateur, et de quelques minutes avant l’échéance d’une tâche planifiée jusqu’au début de son exécution.
  - Les exécutions planifiées, les exécutions d’apps, les sous-agents et les expériences en cours comptent comme des agents au travail.
  - La tâche peut être l’une de vos tâches planifiées, l’un des plannings de vos agents ou le planning d’une app.
- **Pendant que les agents travaillent** : uniquement tant que des agents travaillent. Une tâche planifiée s’exécute quand l’ordinateur est éveillé.
- **Jamais** : l’ordinateur se met en veille selon ses propres réglages.

### Ce qui compte comme du travail

- Une session qui attend votre réponse ne compte pas comme étant au travail.
- Les veilles qui vérifient toutes les quelques minutes (voir [Surveiller un changement](/guide/tasks#watch-for-a-change)) ne gardent pas l’ordinateur éveillé à elles seules : seule l’exécution déclenchée par un changement le fait, tant qu’elle travaille.
- Seul ce qui s’exécute sur cet ordinateur compte, pas ce qui s’exécute sur vos autres machines.
- La ligne sous l’option indique quand l’ordinateur est gardé éveillé en ce moment, et pourquoi (« Éveillé maintenant : des agents travaillent »). Quelques secondes après la fin du travail, il peut se remettre en veille.

### Ce qu’elle ne peut pas faire

Seul l’ordinateur est maintenu en fonctionnement : l’écran peut toujours s’éteindre comme d’habitude. Fermer le capot d’un portable le met toujours en veille, et choisir vous-même la mise en veille aussi : c’est le système d’exploitation qui décide, pas l’app.

Un ordinateur déjà en veille ne se réveille pas pour une tâche ; l’exécution démarre dès qu’il est de nouveau éveillé. Pour un travail qui doit s’exécuter à toute heure, utilisez un ordinateur qui reste allumé, comme un ordinateur de bureau ou un serveur, et accédez-y depuis votre portable ou votre téléphone (voir [Utiliser d’autres machines depuis une seule app](/guide/devices#use-other-machines-from-one-app) et [Accéder à l’app depuis un autre appareil](/guide/devices#reach-the-app-from-another-device)).

L’option n’apparaît que dans les apps de bureau. L’app installée comme service (ou dans Docker) laisse la mise en veille de l’ordinateur telle quelle.

## Poser une question de n’importe où avec Demande rapide

La version candidate Tauri pour macOS utilise cette page Quick ask dans une fenêtre flottante distincte aux autorisations natives limitées et restaure votre raccourci enregistré dans un nouveau profil WebKit. Seule cette fenêtre peut lire sa copie du presse-papiers, les fichiers sélectionnés ou les choix de capture. Les captures d’écrans et de fenêtres utilisent désormais un fournisseur natif. Quick ask se masque avant la capture ; sa fermeture annule les résultats en attente. Les vérifications automatiques utilisent des images générées et des réponses simulées. Les autorisations, pixels réels, anciennes versions de macOS et écrans multiples doivent encore être vérifiés sur appareil. Si une session ne démarre pas, Quick ask revient et envoie un avis d’échec sans demander l’autorisation de notification. Si la remise est impossible, Hydor affiche cet avis dans l’application. Un raccourci déjà utilisé déclenche un avertissement au démarrage une seule fois pour ce raccourci et ce motif. Choisissez-en un autre dans **Paramètres → Général → Quick ask**. Les conflits réels et la remise par le système restent à vérifier sur appareil. Quick ask peut renouveler sa connexion locale après expiration, sans mot de passe ni intervention de la fenêtre principale.

La version candidate de Tauri explique pourquoi elle a besoin du microphone et de la caméra. Les nouvelles demandes de ses fenêtres principales et de question rapide passent par l’invite de permission de WebKit ; les autres fenêtres et les vérifications isolées les refusent. Les restrictions existantes sur la caméra restent applicables. L’enregistrement réel et les invites de permission macOS doivent encore être vérifiés sur l’appareil.

Dans les apps de bureau (Mac, Windows et Linux), un raccourci qui fonctionne dans n’importe quelle app ouvre une petite fenêtre par-dessus ce qui est au premier plan, pour que vous puissiez interroger un agent sans ouvrir Hydor. Il fonctionne fenêtre principale fermée, tant que l’app tourne dans la barre des menus (sous Windows la zone de notification, sous Linux la zone de notification du système).

- Le raccourci est **⇧⌘Space** sur Mac et **Ctrl+Shift+Space** ailleurs.
- [Paramètres → App → Général → Demande rapide](/settings?s=general&find=Quick%20ask%20shortcut) permet de le modifier.
- Le menu de l’icône Hydor propose aussi **Demande rapide**.

Lorsque la dictée est disponible, appuyez sur le microphone, parlez, appuyez de nouveau dessus, puis relisez le texte avant de l’envoyer. Masquer ou fermer la fenêtre annule la dictée inachevée, y compris les résultats qui arrivent plus tard. La dictée n’envoie jamais de demande toute seule.

La fenêtre comporte une zone de message, l’agent et le projet à utiliser (ceux que vous avez utilisés en dernier ; modifiez-les dans la fenêtre), et des pastilles pour ce qui peut être joint. Rien n’est joint tant que vous n’activez pas sa pastille :

- **Presse-papiers** : le texte ou l’image que vous avez copiés, affiché seulement quand le presse-papiers contient quelque chose. Un texte long est joint sous forme de fichier.
- **Capture d’écran** : une liste de petites images de vos écrans et de vos fenêtres parmi lesquelles choisir. La fenêtre d’Hydor s’efface pour la capture. Sur Mac, macOS demande une fois d’autoriser Hydor à enregistrer l’écran.
- **Fichier sélectionné** : les fichiers sélectionnés dans le Finder ou l’Explorateur de fichiers (sur Mac, macOS demande une fois d’autoriser Hydor à contrôler le Finder).
  - Les gestionnaires de fichiers de Linux ne peuvent pas indiquer ce qui est sélectionné ; la pastille prend donc les fichiers que vous avez copiés avec Ctrl+C.
  - Si rien n’est sélectionné, la pastille ouvre une boîte de dialogue pour choisir un fichier.

Ce que font les touches :

- **Entrée** démarre une session en arrière-plan et la fenêtre se ferme.
  - Une notification vous prévient quand elle est terminée, même si l’exécution a été courte, et un clic dessus ouvre la session.
  - Si la session ne peut pas démarrer (l’agent est déconnecté, par exemple), la fenêtre revient avec ce que vous avez écrit et en explique la raison.
- **Alt+Entrée** (⌥Entrée sur Mac), ou **Demander**, donne une réponse rapide dans la fenêtre à partir du [modèle d’appoint](/settings?s=models&find=Helper%20model) : un seul appel à un petit modèle, sans session, sans outils et sans fichiers à lui, donc il ne peut ni lire vos fichiers ni rien exécuter.
  - Le texte du presse-papiers, les fichiers texte et les images peuvent être joints (une image seulement si le modèle d’appoint voit les images).
  - **Ouvrir comme session** démarre alors une session avec votre question et la réponse obtenue jusque-là, et l’ouvre.
- **Maj+Entrée** insère un retour à la ligne.
- **Esc** ferme la fenêtre, tout comme un nouvel appui sur le raccourci ou un clic dans une autre app.

### Choisir le raccourci

Dans le groupe **Demande rapide** de [Paramètres → App → Général](/settings?s=general&find=Quick%20ask%20shortcut) :

- **Modifier le raccourci** attend les touches que vous appuyez (Esc annule).
- **Désactiver** supprime le raccourci.
- **Utiliser ⇧⌘Space** (ou **Ctrl+Shift+Space**) revient au raccourci d’origine.
- **Essayer maintenant** ouvre la fenêtre.

Un raccourci a besoin d’une touche en plus de Maj, comme Ctrl ou Alt, afin de ne jamais prendre une simple touche à vos autres apps. Chaque ordinateur garde son propre raccourci.

Si une autre app utilise déjà le raccourci, la ligne indique « … est utilisé par une autre app » et en propose un de libre (« Utiliser Ctrl+Alt+Space »). Quand l’app ne peut pas obtenir son raccourci au démarrage, une notification vous le signale une seule fois.

- Sous Linux avec X11, le raccourci fonctionne dans toutes les apps.
- Sous Wayland, le bureau peut refuser les raccourcis globaux (ou ne les laisser fonctionner que lorsqu’une fenêtre Hydor a le focus clavier). La ligne l’indique alors, et Demande rapide reste à un clic dans le menu de l’icône Hydor, dans la zone de notification du système.

## Maintenir l’app à jour

Une copie installée depuis git (celle de l’installateur ou celle de Docker) cherche une version plus récente quelques minutes après son démarrage, puis une fois par jour. Les apps de bureau vérifient une minute après leur ouverture, puis toutes les 4 heures. La ligne de version, dernière ligne de **Démarrage et mises à jour** dans [Paramètres → App → Général](/settings?s=general&find=Check%20now), porte le nom de la version que vous utilisez (**Hydor…**) et indique où en sont les choses.

![Le groupe Démarrage et mises à jour : lancement avec l’ordinateur et la ligne de version, avec Vérifier maintenant et Notes de version](images/app-updates.webp)

```mermaid
flowchart TD
  A[L’app cherche une version plus récente] --> B{Y en a-t-il une ?}
  B -- Non --> C[À jour et vérifié il y a un moment]
  B -- Oui --> D[Un point sur Paramètres et Mettre à jour maintenant dans la ligne de version]
  D --> E[Récupération de la nouvelle version]
  E --> F[Installation des paquets seulement si la nouvelle version les a modifiés]
  F --> G[Compilation]
  G --> H[Redémarrage pendant que les agents en cours continuent]
  H --> I[Cet onglet se recharge tout seul dans la nouvelle version]
```

La ligne indique :

- « À jour · vérifié il y a … », avec **Vérifier maintenant** pour revérifier aussitôt.
- Quand une version plus récente est disponible : « … mises à jour disponibles », le titre de la dernière modification et **Mettre à jour maintenant**.
  - L’app récupère la nouvelle version, la compile et redémarre ; les agents en cours continuent pendant le redémarrage, et cet onglet se recharge tout seul dans la nouvelle version.
  - Si l’app ne peut pas redémarrer toute seule, elle récupère et compile la nouvelle version, et c’est à vous de la redémarrer pour l’utiliser.
- Pendant la mise à jour d’une copie installée depuis git : l’étape en cours, avec un pourcentage, une barre qui se remplit d’eau et une petite ligne en dessous (voir plus bas).
- Pendant une semaine ensuite, le déroulement de la dernière mise à jour : quand elle a eu lieu (et de quelle version à quelle version), ou la raison de son échec.

Quand une version plus récente est disponible, un point apparaît sur **Paramètres** dans la barre d’icônes. Une copie non installée depuis git ne peut pas vérifier : **Vérifier maintenant** l’indique. Le (i) de la ligne précise où s’exécutent les sessions et d’où vient leur historique.

### Où en est une mise à jour

Pendant la mise à jour d’une copie installée depuis git, la ligne affiche l’étape en cours (« Récupération de la nouvelle version », « Installation des paquets », « Compilation ») avec un pourcentage, et une ligne du type « Étape 2 sur 3 · environ 2 min restantes » (ou « moins d’une minute restante »). Vient ensuite « Redémarrage, cette page se reconnecte toute seule… », qui garde ses mots. Une mise à jour lancée avec **Mettre à jour maintenant** apparaît aussi dans une note dans le coin de toutes les autres pages.

- L’installation des paquets n’est une étape que si la nouvelle version les a modifiés.
- Le pourcentage reflète l’avancement réel de chaque étape : le pourcentage de téléchargement propre à Git, les paquets déjà récupérés par rapport au nombre de la dernière installation, et les fichiers compilés par rapport au total de la dernière compilation.
- Une étape qui n’affiche rien est mesurée à l’horloge, selon une courbe qui continue d’avancer et n’annonce jamais la fin avant qu’elle soit atteinte.
- Les étapes sont pondérées selon la durée qu’elles ont prise la dernière fois sur cet ordinateur (la première fois, selon des estimations raisonnables), et le pourcentage ne recule jamais.
- Quand une telle étape dure une fois et demie plus longtemps que prévu, la ligne affiche « plus long que d’habitude » à la place du temps restant.

### Mettre à jour automatiquement

[**Mettre à jour automatiquement**](/settings?s=general&find=Update%20automatically) (activé au départ, ligne située au-dessus de la version) installe tout seul une version plus récente :

- **Une copie installée depuis git** : après 5 heures sans message de votre part, au plus une fois par jour.
- **Les apps de bureau** : dès qu’une version est disponible, après une minute de préavis (le .deb Linux demande d’abord votre mot de passe).

Les agents en cours continuent. Il faut une app capable de redémarrer toute seule (le service de l’installateur, Docker, ou une app de bureau capable de se remplacer, comme l’app Mac placée dans le dossier Applications) ; sinon l’interrupteur est désactivé et en indique la raison.

### Quand une page est périmée

Les autres pages ouvertes sur vos appareils remarquent quand l’app a une version plus récente que la leur et proposent **Recharger** (« Hydor a été mis à jour »). Une page qui n’arrive pas à s’afficher montre « Cette page a cessé de fonctionner », ce qui s’est passé et **Recharger**, au lieu d’une fenêtre vide ; la barre latérale reste, et passer à une autre page réessaie.

### Mettre à jour une ancienne copie à la main

L’historique de Hydor sur GitHub a été réécrit dans la version 0.78.0, et une copie installée depuis git ou Docker avant cette version ne peut pas se mettre à jour toute seule au-delà. **Mettre à jour maintenant** s’arrête avec « Not possible to fast-forward, aborting. », et il en va de même quand on met à jour cette machine depuis l’app d’une autre machine (voir [Utiliser d’autres machines depuis une seule app](/guide/devices#use-other-machines-from-one-app)), dont la page indique alors quoi faire. Mettez-la à jour une fois sur cette machine même, de la manière dont elle a été installée ; ensuite, elle se met de nouveau à jour toute seule.

- **Avec l’installateur** : relancez-le sur place. Il déplace la copie vers le nouvel historique (les fichiers que vous y avez modifiés sont conservés), la compile et redémarre le service, et les agents en cours continuent : `curl -fsSL https://raw.githubusercontent.com/algoprog/hydor/main/install.sh | bash`.
  - Si vous l’avez installé dans un dossier de votre choix, indiquez ce dossier : `curl -fsSL https://raw.githubusercontent.com/algoprog/hydor/main/install.sh | HYDOR_DIR=/that/folder bash`.
- **Dans Docker** : récupérez la nouvelle image et relancez le conteneur à partir d’elle, dans le dossier contenant votre `compose.yaml` : `docker compose pull && docker compose up -d` (ou `docker pull algoprog/hydor` puis lancez-la comme auparavant).
  - Ce que l’app conserve se trouve dans son volume, donc rien n’est perdu.
  - Si vous construisez vous-même l’image, mettez d’abord à jour votre clone comme dans le point suivant, puis `docker compose up -d --build`.
- **Depuis un clone git personnel** : dans son dossier, `git fetch && git reset --keep @{u} && npm ci && npm run build`, puis redémarrez l’app.
  - `git reset --keep` conserve les fichiers que vous avez modifiés et s’arrête avant d’en écraser un.
  - Si vous avez fait vos propres commits, déplacez-les plutôt sur le nouvel historique avec `git rebase --onto`.

Les copies plus récentes gèrent seules un historique réécrit : quand la copie n’a aucun commit à elle, **Mettre à jour maintenant** la déplace vers le nouvel historique en conservant les fichiers que vous avez modifiés ; quand elle en a, elle le signale et les laisse tels quels.

### Mises à jour des apps de bureau

Les apps de bureau (Mac, Windows et Linux) fonctionnent par versions publiées.

```mermaid
flowchart TD
  A[Une nouvelle version est publiée] --> B{Mettre à jour automatiquement est-il activé ?}
  B -- Oui --> C[Elle la télécharge et vérifie que c’est bien la version nommée par la publication]
  C --> D[Une notification et une note dans le coin décomptent une minute]
  D --> E{Appuyez-vous sur Plus tard ?}
  E -- Oui --> F[Les deux reviennent après 4 heures]
  F --> D
  E -- Non --> G[L’app redémarre dans la nouvelle version et sa fenêtre revient]
  B -- Non --> H[La ligne de version indique qu’une version est disponible]
  H --> I[Vous appuyez sur Mettre à jour maintenant]
  I --> J[Elle la télécharge et la vérifie]
  J --> G
```

Avec [**Mettre à jour automatiquement**](/settings?s=general&find=Update%20automatically) activé, l’app télécharge une nouvelle version dès qu’elle est disponible et vérifie que c’est bien la version nommée par la publication, sans attendre que vous soyez absent. Puis elle vous prévient à deux endroits :

- Une notification : « Hydor … est prêt », qui redémarre dans une minute pour l’installer. Un clic dessus ouvre l’app ; son bouton **Redémarrer maintenant** installe aussitôt la nouvelle version.
- Une note dans le coin de chaque page ouverte de l’app, qui décompte les secondes (« Redémarrage dans 42 s pour l’installer »), avec **Redémarrer maintenant** et **Plus tard**.

Quand la minute est écoulée, l’app redémarre dans la nouvelle version : les agents en cours continuent, et sa fenêtre revient toute seule.

Pendant l’installation, la fenêtre n’affiche que le logo Hydor, un filet d’eau qui traverse son Ω, et « Mise à jour vers Hydor … », jusqu’à ce qu’elle se ferme puis se rouvre dans la nouvelle version, sur le même logo (le .deb Linux demande entre-temps votre mot de passe). Si la nouvelle version ne peut pas être mise en place, le logo laisse place à l’app telle qu’elle était, avec une note qui en donne la raison.

**Plus tard** reporte l’installation de 4 heures, après quoi la notification et la note reviennent. D’ici là, **Redémarrer pour mettre à jour vers …** l’installe quand vous le souhaitez. Vous le trouvez dans le menu de l’icône de l’app (dans la barre de menus, la zone de notification ou la barre d’état système, et dans le menu propre à l’app), et **Redémarrer maintenant** dans la ligne de version fait la même chose : la ligne indique « La version … est prête à être installée » et quand elle redemandera.

### Apps de bureau avec Mettre à jour automatiquement désactivé

Rien ne se télécharge tout seul : la ligne de version indique « La version … est disponible », et **Mettre à jour maintenant** la télécharge, la vérifie et l’ouvre à la place de celle que vous utilisez.

- Pendant le téléchargement, la ligne de version montre l’avancement (« Téléchargement de Hydor … 40 % », une barre qui se remplit d’eau et « 38 sur 94 Mo »), puis « Vérification de la nouvelle version… ».
- Sur les autres pages, une note dans le coin affiche la même chose, puisque l’app redémarre dans la nouvelle version dès qu’elle est en place.
- Un téléchargement lancé par l’app elle-même n’affiche sa progression que dans la ligne de version.

### Téléchargements de bureau interrompus

Un téléchargement interrompu reprend là où il s’était arrêté : quand l’ordinateur se met en veille, ou que la connexion tombe ou reste muette pendant une minute, il reprend dès que possible. S’il n’avance toujours pas après quelques minutes, il garde ce qu’il a, la ligne sous la ligne de version indique jusqu’où il est allé, et il réessaie une heure plus tard en reprenant à partir de là ; **Mettre à jour maintenant** fait de même.

### Mises à jour de bureau selon le système

- **Windows** : l’installateur de la nouvelle version s’exécute sans fenêtre, s’installe par-dessus l’app et la rouvre.
- **.deb Linux** : demande votre mot de passe pour installer. Une version téléchargée toute seule attend, et **Redémarrer pour mettre à jour** (ou **Redémarrer maintenant**) demande le mot de passe et ouvre la nouvelle version.
- **App Mac et AppImage** : si la nouvelle version ne démarre pas, la version précédente revient toute seule et la ligne sous la ligne de version en donne la raison ; cette version ne s’installe alors que lorsque vous appuyez sur **Mettre à jour maintenant**.
  - L’app Mac ne peut se mettre à jour que depuis le dossier Applications (ou un autre dossier où vous pouvez écrire) : ouverte depuis l’image disque, elle indique de la déplacer là.
  - Une AppImage a aussi besoin d’un dossier où vous pouvez écrire, comme votre dossier personnel.

Une app de bureau n’a jamais besoin que vous soyez connecté pour se mettre à jour : même une app restée sur une page de connexion se met à jour toute seule (le serveur télécharge et installe selon son propre minuteur, ou **Redémarrer pour mettre à jour** dans le menu de l’icône de l’app), et après la mise à jour, elle s’ouvre connectée, avec toutes ses données.

## Lire les notes de version

Chaque version a ses notes de version : ce qui a changé pour les personnes qui l’utilisent.

![Les notes de version : chaque version avec sa date, la plus récente en premier, celle que vous utilisez marquée Cette version](images/app-releases.webp)

- Dans la ligne de version, en bas de **Démarrage et mises à jour** dans [Paramètres → App → Général](/settings?s=general), cliquez sur **Notes de version**.
- Ou tapez « notes de version » ou « nouveautés » dans la zone de recherche.

Les notes listent chaque version, la plus récente en premier, chacune avec sa date ; celle que vous utilisez est marquée « Cette version », et les Paramètres ouvrent les notes à cet endroit.

Une fois après la mise à jour de l’app, une note dans le coin affiche « Mise à jour vers Hydor … » avec **Nouveautés**, qui ouvre les notes à cette version. Chaque navigateur ne l’affiche qu’une fois, et la première visite d’un navigateur ne la déclenche pas.

## Faire la visite

À chaque nouvelle installation, **Bienvenue dans Hydor** s’ouvre, juste après le choix du mot de passe sur le web. Un Ω en verre contient de l’eau en mouvement. Touchez le Ω pour mettre l’animation en pause ou la reprendre. L’eau est immobile au départ si **Réduire les animations** est activé sur votre appareil ou si le réglage **Animations** est sur **Désactivé** dans Hydor. Vous pouvez aussi lancer la visite depuis l’Aide. Les comptes, modèles et autres détails des agents se chargent en arrière-plan ; en cas d’échec, **Réessayer** relance le chargement sur place et conserve vos choix d’agents.

![Bienvenue dans Hydor, avec un Ω en verre rempli d’eau](images/app-tour.webp)

Sur les petits écrans, la visite réduit les espacements pour garder les choix et la navigation visibles.

**Commencer** ouvre **Choisissez vos agents**, avec **Claude**, **ChatGPT**, **Google AI (Gemini)** et **Grok** dans une seule liste. **Plus d’options** affiche **Paiement à l’usage**, **Gratuit, sur cet ordinateur** et **Autres agents**. Les options supplémentaires déjà sélectionnées restent visibles.

### Configurer ce que vous avez choisi

La visite configure chaque option choisie sur des pages qui occupent tout l’écran :

- la connexion ;
- l’ajout de votre clé OpenRouter et le choix des modèles pour votre agent, puis des modèles qui créent des images, de la musique, des voix et des vidéos ;
- l’installation en un clic de l’un des modèles suggérés pour cet ordinateur.

Les points en bas indiquent où vous en êtes et s’adaptent à vos étapes.

### Importer ce que vous avez déjà

**Vous venez de ChatGPT ou de Claude ?** permet d’importer un export de ChatGPT ou de Claude. **Importez ce qu’ils savent** ouvre [Importer](/guide/memory#bring-in-from-other-assistants) par-dessus la visite pour que vous puissiez vérifier les notes et choisir celles à conserver.

Pour demander le fichier .zip par e-mail, allez dans Paramètres → Contrôle des données → Exporter les données dans ChatGPT, ou dans Paramètres → Confidentialité → Exporter les données dans Claude.

Si Hydor trouve un autre agent sur cet ordinateur, comme Claude Code ou Codex, la page s’intitule **Vous venez d’un autre agent ?**. Elle liste les agents trouvés et propose aussi d’importer leur mémoire et leurs compétences. Choisissez **Suivant** pour continuer sans importer.

### Importer vos favoris et votre historique

Dans l’app de bureau, lorsque Hydor trouve d’autres navigateurs sur cet ordinateur, la page suivante est **Importer vos favoris et votre historique ?**. Elle dit : « Hydor a son propre navigateur. Importez ce que savent les navigateurs de cet ordinateur, pour que vos sites soient à portée de clic et que la barre d’adresse vous les suggère. Tout reste sur cet ordinateur. » Si aucun autre navigateur n’est trouvé, ou en dehors de l’app de bureau, cette page n’apparaît pas.

- Elle comporte deux interrupteurs, **Favoris** et **Historique** (tous deux activés), puis chaque navigateur (et chacun de ses profils) avec le nombre de favoris et de pages d’historique, et **Importer** à côté, qui importe ce qui est activé.
- Les favoris vont dans un nouveau dossier à la fin de la barre de favoris, « Importé de Chrome », comme dans [Importer des favoris](/guide/web#bring-in-bookmarks), et l’historique comme dans [Historique](/guide/web#history).
- Elle affiche **Importé** une fois l’opération terminée, et un problème (autorisation de Safari, fichier verrouillé) sur la ligne de ce navigateur, avec **Importer** pour réessayer.
- Sur un Mac, tant que macOS empêche Hydor de lire Safari, la ligne de Safari affiche **Ouvrir les Réglages Système** au lieu de **Importer**. Ce bouton ouvre Réglages Système → Confidentialité et sécurité → Accès complet au disque, où vous activez Hydor, et à votre retour la ligne se vérifie à nouveau. Si Hydor doit d’abord se rouvrir, la visite revient à cette page.
- **Suivant** continue sans importer.

### Faire de Hydor votre navigateur par défaut

Tant qu’un autre navigateur est celui par défaut de votre ordinateur, la page suivante demande **Faire de Hydor votre navigateur par défaut ?**, avec **Définir par défaut** et **Passer**, qui ne vous le redemandera plus ensuite (voir [Faire de Hydor votre navigateur par défaut](/guide/web#make-hydor-your-default-browser)).

- **Mac** : votre Mac vous le demande dans sa propre boîte de dialogue.
- **Windows** : ouvre sa page Apps par défaut, où vous choisissez Hydor.
- **Linux** : le définit aussitôt.

### Autour de l’app

Ensuite, la visite vous fait découvrir l’app partie par partie, avec quelque chose à essayer en chemin : une première tâche que vous pouvez placer d’un clic dans la zone de message.

- **La zone de message** : saisissez une demande ou choisissez un exemple. Déposez des fichiers ou des images, appuyez sur Tab pour accepter une suggestion et sur Entrée pour envoyer.
- **Repérez-vous** présente **Projets**, **Fichiers**, **Boîte de réception** et **Recherche** en une seule étape, ainsi que **Navigateur** dans l’app de bureau.
- **Apps** : l’étape suivante met **Apps** en lumière dans la barre latérale et propose trois demandes à essayer, comme « Planifie 4 jours à Lisbonne en mai ».
  - Elle explique ce qu’est une app : une tâche que vous refaites sans cesse, qui pose quelques questions et répond dans une vue à elle, que les agents exécutent pour vous dans n’importe quelle conversation et que vous pouvez créer en la décrivant.
- **Être prévenu à la fin** : active les notifications pour cet appareil. Dans une app de bureau, **Activer les notifications** affiche une notification de test ou, si votre système n’affiche pas encore les notifications de Hydor, ouvre ses réglages où vous les autorisez (sur un Mac, Réglages Système, section des notifications de Hydor) et vérifie à nouveau à votre retour.
- **L’utiliser aussi sur votre téléphone ?** : dans une app de bureau, **La configurer** termine la visite sur [Paramètres → App → Utiliser sur votre téléphone](/settings?s=phone), pour accéder à l’app depuis votre téléphone de façon privée avec Tailscale, et **Pas maintenant** continue.
- **Tout est prêt** : la dernière page propose les mêmes premières tâches pour commencer et **Voir ce que Hydor sait faire**, qui termine la visite et ouvre [Aide → Ce que Hydor sait faire](/guide#what-hydor-can-do).

### Refaire la visite

Pour la refaire : [Paramètres → App → Général → Aide → Visite de bienvenue → **Faire la visite**](/settings?s=general&find=Take%20the%20tour), **Faire la visite** dans la zone de recherche, ou **Faire la visite** en haut de **Aide** dans la barre d’icônes. Plus de détails dans [Bien démarrer](/guide/start).

![Le groupe Aide de Paramètres → Général : Visite de bienvenue avec Faire la visite, Astuces et Idées pour commencer](images/app-help.webp)

### Astuces après la visite

Après la visite, des astuces vous présentent le reste de l’app au fur et à mesure. La première fois qu’une partie de l’app est à l’écran (la boîte de réception, le menu d’une session, **Paramètres → Mémoire**…), une petite carte à côté explique à quoi elle sert, et **En savoir plus** ouvre ce guide là où il en dit davantage. Les astuces arrivent une par une et espacées, jamais pendant que vous écrivez ou qu’un menu est ouvert.

Elles signalent aussi des fonctions qui n’apparaissent qu’à l’usage :

- les **suggestions de mots** grisées, la première fois que l’une s’affiche dans une zone de message (une supposition faite sur cet ordinateur ; Tab accepte le mot, → accepte les deux, continuer à écrire l’ignore) ;
- une **carte de réponse** dans une réponse (elles s’ouvrent en plein écran, s’enregistrent en image et s’épinglent à un tableau de bord) ;
- la **carte d’une app** dans une conversation (demandez une modification sur place, ou ouvrez l’app) ;
- **Créer une app** sur la page Apps ;
- le panneau **à côté de la conversation** où les pages et les documents s’ouvrent pendant qu’un agent les écrit.

Les pages Git et Expériences affichent à la place une courte visite la première fois, que **Faire la visite** en haut à droite de la page relance (voir [Voir vos dépôts sur la page Git](/guide/files-git#see-your-repositories-on-the-git-page) et [Ouvrir Expériences](/guide/experiments#open-experiments)).

- **Compris**, ou l’utilisation de la partie qu’elle désigne, range une astuce pour de bon, sur tous les appareils.
- **Ignorer les conseils** les arrête toutes, sur tous les appareils. **Passer la visite** sur les premiers écrans demande une confirmation et désactive aussi les astuces. Fermer la visite avec ✕ ou Échap conserve le réglage des astuces.
- Par ailleurs, la première fois que vous choisissez un mode qui coûte plusieurs fois ce que coûte un seul agent (**Essaim**, **Campagne**, **Recherche approfondie** ou **Arène**), une boîte de dialogue explique à quoi il sert et ce qu’il coûte avant son activation.
  - Elle s’affiche une seule fois pour chaque mode, sur tous les appareils, que les astuces soient activées ou non.
  - Demandez à un agent d’afficher à nouveau les astuces, et elle revient aussi.
- Pour les activer ou les désactiver à nouveau : [Paramètres → App → Général → Aide → **Astuces**](/settings?s=general&find=Tips).

## Changer votre mot de passe

Le mot de passe sert uniquement à ouvrir Hydor depuis une adresse web : un navigateur sur cet ordinateur ou un autre, ou votre téléphone (voir [Utiliser Hydor sur votre téléphone avec Tailscale](/guide/devices#use-it-on-your-phone-with-tailscale)).

![Paramètres → App → Mot de passe : Changer le mot de passe, et Se déconnecter de ce navigateur](images/app-password.webp)

**Les apps de bureau (Mac, Windows et Linux) ne le demandent jamais.** L’app connecte elle-même sa propre fenêtre, par un canal privé entre l’app et son serveur ; une nouvelle installation de bureau n’a donc aucune étape de mot de passe : sa fenêtre s’ouvre directement sur la visite de bienvenue, et les mauvais mots de passe ne la bloquent jamais. Dans l’app de bureau, il n’y a pas de mot de passe tant que vous n’en choisissez pas un.

Les copies installées depuis git, par le service de l’installateur ou avec Docker sont différentes : leur première page est celle où vous choisissez le mot de passe, avec le lien de configuration que l’installateur affiche.

### Dans l’app de bureau

Ouvrez [Paramètres → App → Mot de passe](/settings?s=security&find=Choose%20a%20password). Le groupe indique : « Uniquement pour ouvrir Hydor dans un navigateur ou sur un autre appareil, comme votre téléphone. Cette app ne le demande jamais. »

- Tant qu’il n’y a pas de mot de passe, la ligne s’intitule **Choisissez un mot de passe**. Cliquez sur **Choisir…** : une boîte de dialogue demande le **Nouveau mot de passe** (au moins 10 caractères) et **Répéter le nouveau mot de passe**, et **Enregistrer le mot de passe** l’enregistre. Faites-le avant d’ouvrir Hydor sur votre téléphone : la page du téléphone le dit quand il n’y en a pas.
- Une fois qu’il y en a un, la ligne est [**Changer le mot de passe**](/settings?s=security&find=Change%20password) avec **Changer…**. La boîte de dialogue ne demande pas le mot de passe actuel, seulement le nouveau deux fois, et son bouton est **Changer le mot de passe**.

L’enregistrer ou le changer déconnecte tous les navigateurs et lève la pause qui suit les mauvais mots de passe ; l’app de bureau elle-même reste connectée. Ce mot de passe est celui du propriétaire. Les comptes des autres personnes ont le leur, défini dans [Paramètres → App → Utilisateurs](#give-other-people-accounts-of-their-own).

Si vous avez oublié le mot de passe, voici la solution : définissez-en un nouveau ici. Rien d’autre n’est perdu : vos sessions, vos paramètres et vos données restent tels quels. L’app de bureau n’a pas de ligne **Se déconnecter de ce navigateur**, puisqu’elle ne se déconnecte jamais.

Un navigateur qui atteint le serveur d’une app de bureau avant qu’un mot de passe soit choisi voit « Pas encore de mot de passe » et « Choisissez d’abord un mot de passe dans l’app … Paramètres → Mot de passe … Connectez-vous ensuite ici. » Faites-le dans l’app, puis appuyez sur **Vérifier à nouveau**.

### Dans un navigateur

Ouvrez [Paramètres → App → Mot de passe](/settings?s=security&find=Change%20password) et cliquez sur **Changer…** dans la ligne **Changer le mot de passe**. Une boîte de dialogue s’ouvre :

1. Saisissez votre **Mot de passe actuel**.
2. Saisissez le **Nouveau mot de passe** (au moins 10 caractères) et **Répéter le nouveau mot de passe**.
3. Cliquez sur **Changer le mot de passe** (le bouton reste grisé tant que le mot de passe actuel n’est pas saisi et que le nouveau n’a pas 10 caractères).

Le changer déconnecte tous les autres navigateurs : téléphones et autres ordinateurs, partout sauf celui-ci (l’app de bureau reste connectée). Si le mot de passe actuel est faux, ou si les deux nouveaux diffèrent, rien ne change et l’app en donne la raison.

### Si vous l’oubliez

```mermaid
flowchart TD
  A[Vous avez oublié le mot de passe] --> B{L’app de bureau est-elle sur cet ordinateur ?}
  B -- Oui --> C[Ouvrez Paramètres puis App puis Mot de passe et choisissez-en un nouveau]
  B -- Non --> D[Exécutez hydor set-password dans un terminal sur cet ordinateur]
  C --> E[Tous les navigateurs sont déconnectés]
  D --> E
  E --> F[Vos sessions et vos données restent telles quelles]
```

Si vous l’avez oublié, ouvrez l’app de bureau sur cet ordinateur et choisissez-en un nouveau comme ci-dessus. Une copie sans app de bureau (un serveur, Docker) se réinitialise depuis un terminal sur l’ordinateur où elle s’exécute, dans le dossier de l’app :

- `node dist/server/cli.js set-password` (`hydor set-password`)
- Avec Docker : `docker compose exec -it hydor node dist/server/cli.js set-password`

Tous les navigateurs sont déconnectés, et les adresses mises en pause après de mauvais mots de passe peuvent de nouveau se connecter.

## Se déconnecter de ce navigateur

Dans un navigateur, [Paramètres → App → Mot de passe → Ce navigateur → Se déconnecter de ce navigateur](/settings?s=security&find=Sign%20out%20of%20this%20browser) → **Se déconnecter** déconnecte ce navigateur, et lui seul. Vous avez besoin du mot de passe pour revenir. L’app de bureau n’a pas une telle ligne : elle ne demande jamais le mot de passe, il n’y a donc rien dont se déconnecter.

## Donner à d’autres personnes leurs propres comptes

Le mot de passe ci-dessus est le vôtre, celui du propriétaire. Si vous voulez que d’autres personnes utilisent aussi votre Hydor (un conseiller, des étudiants, un collègue, la famille), créez à chacune un compte à part dans [Paramètres → App → Utilisateurs](/settings?s=users) : un nom d’utilisateur et un mot de passe, un rôle, et ce qu’elle a le droit de faire.

![Paramètres → App → Utilisateurs : deux comptes, un membre et un lecteur, chacun avec ce qu’il a dépensé sur son budget mensuel](images/app-users.webp)

Ces personnes se connectent avec ces identifiants, ne voient que ce que vous leur donnez, et vos paramètres, la mémoire de vos agents, vos clés et les affaires de tous les autres restent hors de leur portée. Pour les personnes qui n’ont pas besoin d’un compte, un [lien de partage](/guide/projects#share-a-project-with-people) suffit. Seuls vous et les comptes admin peuvent créer des liens de partage.

### Ajouter quelqu’un

![La boîte de dialogue Ajouter un utilisateur : nom d’utilisateur, nom affiché, mot de passe, rôle et les capacités à cocher](images/app-add-user.webp)

1. Ouvrez [Paramètres → App → Utilisateurs](/settings?s=users) et cliquez sur **Ajouter un utilisateur**.
2. Saisissez son **Nom d’utilisateur** (2 à 32 caractères : a–z, 0–9, `.`, `_`, `-` ; il ne peut plus être modifié ensuite), son **Nom affiché** (ce que les autres voient sur ses commentaires et ses messages) et un **Mot de passe** (au moins 10 caractères). Communiquez-lui vous-même le mot de passe.
3. Choisissez son **Rôle** (voir ci-dessous).
4. Sous **Capacités**, cochez ce qu’il peut faire. Un rôle remplit les choix habituels, que vous pouvez modifier :
   - **Créer des projets** : créer de nouveaux projets dans son espace de travail.
   - **Utiliser des agents en bac à sable** : démarrer des sessions avec l’agent propre à l’app (voir [Ce que leurs agents peuvent faire](#what-their-agents-can-do)).
   - **Exécuter des commandes en bac à sable** : permettre à cet agent d’exécuter des commandes shell, en vase clos.
5. Renseignez **Budget IA mensuel (USD)** : le maximum que ses agents peuvent dépenser en un mois ; laissez vide pour ne fixer aucune limite. Un membre commence avec 10 dollars, un lecteur avec rien.
6. Cliquez sur **Créer l’utilisateur**.

| Rôle | Ce qu’il peut faire |
| --- | --- |
| **Admin** | Tout ce que vous pouvez faire, y compris cette page. À donner uniquement à quelqu’un en qui vous avez confiance pour toute l’app |
| **Membre** | Uniquement ce que vous lui donnez, et un espace de travail à lui |
| **Lecteur** | Accès en lecture seule à ce que vous lui donnez ; ni projets ni agents |

La ligne de chaque compte indique son rôle, ce qu’il a dépensé ce mois-ci sur son budget, sa dernière connexion et le nombre d’éléments qui lui ont été donnés. Son menu **Plus** (⋯) propose :

- **Modifier le rôle et les capacités**
- **Gérer les droits d’accès**
- **Réinitialiser le mot de passe** : un nouveau mot de passe pour la personne ; elle est déconnectée partout.
- **Désactiver le compte** (ou **Activer le compte**) : la personne ne peut pas se connecter tant qu’il est désactivé.
- **Supprimer l’utilisateur** : le compte, ses connexions et ses droits d’accès disparaissent ; les projets et les fichiers restent.

### Leur donner quelque chose à ouvrir

Un nouveau compte ne voit encore rien. Donnez-lui des éléments, chacun avec un niveau : **Affichage** (le lire), **Commenter**, **Modifier** ou **Gérer** (changer aussi les personnes avec qui il est partagé).

- **Un projet, une page, un fichier ou un dossier** : dans sa boîte de dialogue **Part**, **Comptes Hydor** (voir [Donner l’accès à un compte Hydor](/guide/projects#give-a-hydor-account-access) et, pour un fichier ou un dossier, [Partager un fichier ou un dossier](/guide/files-git#share-a-file-or-a-folder)).
  - Au niveau **Modifier**, un document, une feuille de calcul, une présentation ou un diagramme est modifié en direct avec toutes les autres personnes qui l’ont ouvert (voir [Modifier à plusieurs, en direct](/guide/library#edit-together-live)).
  - Au niveau **Affichage**, l’élément suit leurs modifications en direct mais ne peut pas être modifié.
- **Une de vos sessions (ou celle d’un admin)** : dans la boîte de dialogue de partage de la session, **Partager avec des utilisateurs Hydor** permet à un compte de suivre la conversation pendant qu’elle se déroule (**Voir en direct**).
  - Il ne peut que regarder : personne d’autre que vous n’écrit dans vos sessions.
  - Il ne peut discuter dans une session que s’il s’agit de la session Custom propre à ce compte, ou d’une session que ce compte a partagée avec lui (**Collaborer / discuter**) ; ses messages portent son nom.
- **Tout ce qu’un compte possède** : **Gérer les droits d’accès** dans le menu du compte les liste, et en ajoute un par **Type de ressource** (**Projet**, **Page**, **Fichier**, **Dossier** ou **Session**), l’identifiant ou le chemin, et le **Niveau d’autorisation**. Les apps sont réservées aux admins : un compte ne peut jamais en ouvrir ni en exécuter une.

Un admin voit tout et n’a besoin d’aucun droit d’accès.

### Comment ils se connectent

Dès qu’un compte existe, la page de connexion comporte un champ **Nom d’utilisateur**. La personne saisit son nom d’utilisateur et son mot de passe.

- Vous pouvez toujours vous connecter avec votre seul mot de passe, en laissant ce champ vide (il indique « laisser vide pour le propriétaire »).
- Tant qu’aucun compte n’existe, un lien **Se connecter avec un nom d’utilisateur** sous le mot de passe affiche ce champ.
- Après dix mots de passe erronés, une adresse est mise en pause, comme pour le vôtre (voir [Accéder à l’app depuis un autre appareil](/guide/devices#reach-the-app-from-another-device)).

### Ce qu’ils voient

Une personne qui n’est pas admin trouve une app plus réduite : les projets, pages, fichiers, dossiers et sessions qui lui ont été donnés, et son propre espace de travail. Elle n’a accès ni aux paramètres de l’hôte, ni au terminal, à la mémoire, aux clés, aux machines, ni à vos apps ou aux affaires des autres.

[Paramètres](/settings) est pour elle la page **Mon compte** :

- son nom, son nom d’utilisateur et son rôle, et ce qu’elle peut faire (**Ce que vous pouvez faire**) ;
- ce qu’elle a dépensé ce mois-ci sur son budget ;
- **Changer le mot de passe** (le sien, avec l’actuel) et **Se déconnecter** ;
- **Apparence** et **Préférences** (thème et langue pour son navigateur).

Un compte admin voit tout ce que vous voyez.

### Ce que leurs agents peuvent faire

Un compte non admin disposant de **Utiliser des agents en bac à sable** ne peut démarrer que l’agent propre à Hydor, Custom, étroitement confiné : pas le vôtre, ni aucun autre programme.

- Il n’utilise que des modèles qui fonctionnent avec une clé d’API (OpenRouter et autres), que vous ajoutez dans Paramètres → Modèles, facturés sur le budget mensuel du compte. Vos abonnements Claude, ChatGPT et Grok et les modèles de cet ordinateur sont à vous seul ; sans modèle à clé d’API configuré, leur agent ne peut pas démarrer.
- Il travaille dans leur propre dossier d’espace de travail, ou dans un dossier de projet qu’ils peuvent modifier, et nulle part ailleurs.
- Il n’a accès à rien de votre mémoire, de vos consignes, de vos outils, de vos apps connectées ni de vos clés.
- Il n’exécute des commandes que si le compte a **Exécuter des commandes en bac à sable**, et alors sans accès au réseau et sans voir vos fichiers.
- Ses dépenses sont comptées sur le **Budget IA mensuel (USD)** du compte ; quand il est épuisé, leur agent s’arrête avec « Monthly AI budget limit reached » jusqu’au mois suivant, ou jusqu’à ce que vous le relevez.

Quand plusieurs personnes utilisent la même session, chaque message indique qui l’a écrit, sous la forme « [Nom] : … », afin que l’agent sache qui le sollicite.

## Où l’app conserve ses données

L’app conserve ses propres données dans un seul dossier, son dossier de données : `~/.hydor` dans votre dossier personnel (`~/.web-agent` pour les installations antérieures à la version 0.5, ou l’endroit où pointe le paramètre `DATA_DIR`). Les fichiers que vous supprimez dans la page Fichiers vont dans la corbeille de ce dossier ; **Corbeille**, parmi les emplacements de la page Fichiers, indique où elle se trouve. Il contient :

- le mot de passe pour les navigateurs, sous forme de hash (le mot de passe lui-même n’est jamais stocké), si vous en avez choisi un ;
- la base de données avec la liste des sessions, la recherche, les paramètres et les autres enregistrements de l’app ;
- les journaux des agents en cours d’exécution ;
- les pièces jointes en attente d’envoi (les copies de l’app sont supprimées au bout de 14 jours, et limitées à 2 Go au total) ;
- la corbeille de la page Fichiers ;
- les noyaux des notebooks et le serveur privé dans lequel s’exécutent les terminaux ;
- une fois la recherche par le sens activée, son environnement Python privé ;
- une fois les [suggestions de mots](/guide/documents-voice#word-suggestions-as-you-type) activées, leur environnement Python privé, llama.cpp et le modèle qui a appris de votre écriture.

Les conversations elles-mêmes restent là où les agents les écrivent, `~/.claude/projects` pour Claude Code et `~/.codex/sessions` pour Codex : l’app les lit à cet endroit (le (i) à côté de la version dans Paramètres → Général l’indique). Avec Docker, tout cela se trouve dans le `/home/node` du conteneur, conservé dans son volume de données.

### Ce que conserve chaque navigateur

Certains choix appartiennent au navigateur dans lequel vous les faites, de sorte que chaque appareil peut différer :

- le mode (sombre, clair ou système) et les thèmes sombre et clair affichés ;
- la langue ;
- l’importance des mouvements (**Animations**) ;
- la taille du texte (**Taille du texte**) ;
- ce que fait la touche Entrée pendant qu’un agent travaille ;
- le raccourci Quick ask de l’app de bureau ;
- les suggestions du terminal, les [suggestions de mots](/guide/documents-voice#word-suggestions-as-you-type), le son de notification, et le fait que cet appareil reçoive ou non des notifications ;
- le dossier de la page Fichiers, les fichiers ouverts, les fichiers récents, et l’affichage des dossiers (liste ou vignettes, et leur ordre) ; les dossiers épinglés sont conservés sur le serveur, identiques sur tous les appareils ;
- les fichiers marqués **Vu** lors de la relecture d’une branche ;
- le fait que la note « Nouveautés » ait été affichée ou non.

Le reste est conservé par l’app et est identique sur tous les appareils : les thèmes que vous avez créés, **Reprendre après les limites d’utilisation**, **Supprimer les sessions inactives**, **Démarrer au démarrage de cet ordinateur**, **Mettre à jour automatiquement**, le fait que la visite guidée ait été suivie, et les astuces (activées ou non, et lesquelles ont été affichées).

## Demander à un agent

- Quitter Tauri enregistre-t-il mes onglets et les statistiques du bloqueur ?

- “Que faire si les détails des agents ne se chargent pas pendant la visite de bienvenue ?”
- « Qu’arrive-t-il à mes astuces si je choisis **Passer la visite** ou si je ferme la visite de bienvenue avec Échap ? »
- « Crée-moi un thème sombre avec un fond vert profond et un accent orange. »
- « Supprime mon thème nommé Test. »
- « Existe-t-il une version plus récente de Hydor ? Qu’est-ce qui a changé ? »
- « Installe maintenant la nouvelle version de Hydor qui est en attente. »
- « Désactive les mises à jour automatiques. »
- « Assure-toi que l’app démarre au démarrage de cet ordinateur. »
- « Comment quitter Hydor sur mon Mac après avoir fermé sa fenêtre ? »
- « Garde mon ordinateur éveillé uniquement pendant que les agents travaillent, pas avant les tâches planifiées. »
- « Change le raccourci Quick ask en Alt+Espace. » ou « Désactive le raccourci Quick ask. »
- « Pourquoi Quick ask ne s’ouvre-t-il pas quand j’appuie sur son raccourci ? »
- « Active la reprise des sessions après les limites d’utilisation. »
- « Commence toujours les titres de mes sessions par la date. » ou « Nomme les sessions de mon projet Thèse en grec. »
- « Réactive les astuces, et affiche-les toutes à nouveau depuis le début. »
- « J’ai oublié le mot de passe que j’utilise sur mon téléphone. Comment en définir un nouveau ? »
- « Quels comptes y a-t-il sur ce Hydor, et combien chacun a-t-il dépensé ce mois-ci ? »
- « Change le budget IA mensuel de Maria à 20 dollars, et autorise-la à exécuter des commandes. »
- « Donne au compte de Maria un accès en modification à mon projet Thèse, et un accès en affichage au dossier Notes. »
- « Désactive le compte d’Alex pour le moment. »
- « Comment une personne qui a un compte se connecte-t-elle, et que peuvent faire ses agents ? »
- « Garde les lignes animées quand je trie un tableau, mais ouvre les résultats d’outils instantanément. » ou « Désactive les animations sur cet appareil. »
- « Agrandis le texte sur cet appareil. » ou « Règle la Taille du texte sur Plus grand. »
- "Quelles vérifications de Quick ask restent à faire pour la version candidate Tauri ?"

- "Quelles vérifications du microphone et de la caméra restent à faire dans l’application Tauri ?"

- « Comment rouvrir Hydor après avoir fermé sa fenêtre Tauri ? »

- "Quels paramètres le serveur de Tauri conserve-t-il au démarrage ?"

- "Comment le fork Tauri reçoit-il les corrections du projet d’origine sans perdre nos changements ?"

- « Comment accéder directement à Taille du texte depuis la liste des paramètres sur mon téléphone ? »
