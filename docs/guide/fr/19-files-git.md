# Fichiers, Git, Terminal et Aperçu

Avec **Fichiers**, **Git** et **Système** dans la barre d’icônes, vous pouvez parcourir, trouver, ouvrir et modifier les fichiers de cet ordinateur, les ajouter à des projets et à de nouvelles sessions et rechercher du texte dans leur contenu. Vous pouvez aussi exécuter des notebooks Jupyter, faire des commits et des push avec Git, ouvrir des pull requests et examiner les modifications d’une branche.

Des terminaux, des aperçus des apps web qui tournent ici, des captures d’écran avant et après les modifications d’un agent, et une vue en direct de l’état de l’ordinateur (Moniteur) sont aussi à votre disposition, pour que vous puissiez vérifier et terminer le travail d’un agent sans quitter l’app.

![La page Git : les modifications d’un dépôt à côté du diff d’un fichier, la zone de commit et Sync](images/files-git.webp)

Dans Tauri, déposer des fichiers dans une zone d’envoi les copie. Vos originaux restent à leur emplacement.

Les fichiers déposés conservent leur contenu, y compris ceux créés en mémoire. Les dossiers déposés conservent leurs chemins imbriqués et leurs dossiers vides.

## Ouvrir Système

Cliquez sur **Système** dans la barre d’icônes, ou allez à [Système](/system). Une rangée d’onglets sous son titre vous mène à chaque partie, et chacune a sa propre adresse :

- La **Vue d’ensemble** ([l’ouvrir](/system)) affiche l’utilisation des ressources, les sessions actives, les terminaux et les aperçus. Voir [La vue d’ensemble](#the-overview).
- **Terminal** ([l’ouvrir](/terminal)) : les shells de cet ordinateur (voir [Utiliser le terminal](#use-the-terminal)).
- **Aperçu** ([l’ouvrir](/preview)) : les apps web qui tournent ici (voir [Regarder un serveur de développement avec Aperçu](#look-at-a-dev-server-with-preview)). Il n’apparaît que sur les pages de cette machine, pas quand vous regardez une autre machine.
- Le **Moniteur** ([l’ouvrir](/system/monitor)) affiche des graphiques détaillés et indique quelles sessions et quels processus utilisent les ressources de l’ordinateur. Voir [Surveiller cet ordinateur dans Moniteur](#watch-this-computer-in-monitor).

Sur un téléphone, le titre indique la partie où vous êtes (**Système / Moniteur**) : touchez-le pour afficher toutes les parties de Système, quatre par rangée, puis touchez-en une pour y aller. Les boutons propres à un onglet (comme l’actualisation d’Aperçu) se trouvent à droite du titre.

Ouvrez **Fichiers** ou **Git** dans la barre d’icônes. Sur téléphone, les deux se trouvent dans le tiroir. Vous pouvez aussi accéder à [Fichiers](/files) (voir [Ouvrir la page Fichiers](#open-the-files-page)) ou à [Git](/git) (voir [Voir vos dépôts sur la page Git](#see-your-repositories-on-the-git-page)). Expériences a aussi sa propre icône (voir [Expériences](/guide/experiments)).

## La vue d’ensemble

La **Vue d’ensemble** indique le nom de l’ordinateur, son système d’exploitation et depuis combien de temps il fonctionne.

Vous pouvez suivre l’utilisation du **Processeur** (CPU) et de la **Mémoire**, le trafic entrant et sortant sur le **Réseau** et, si la mesure est disponible, l’utilisation de la **Carte graphique**. De petits graphiques montrent l’évolution récente de ces valeurs. La jauge **Disque** indique l’espace occupé et l’espace libre sur le disque principal. Cliquez sur une valeur pour ouvrir la section correspondante du **Moniteur**.

![Vue d’ensemble du système avec l’évolution récente de l’utilisation des ressources, la consommation de CPU et de mémoire par session, les terminaux ouverts et les aperçus des apps web](images/files-git-overview.webp)

Vous pouvez filtrer les listes de sessions, de terminaux et d’aperçus par nom, dossier ou port. Cliquez sur le titre d’une liste pour ouvrir la vue complète.

- Quand les données sont disponibles, **Sessions** indique en temps réel la consommation de CPU et de mémoire de chaque session active. Cliquez sur une session pour l’ouvrir.
- Cliquez sur un terminal pour retrouver son shell ou choisissez **Nouveau terminal** pour en ouvrir un autre.
- **Aperçu** liste les apps web qui s’exécutent ici et leurs ports. Cliquez sur une app pour la voir. Quand vous passez à un ordinateur distant, **Aperçu** disparaît.

## Ouvrir la page Fichiers

Sur ordinateur, ouvrez [Fichiers](/files) dans la barre d’icônes à gauche, juste sous **Sessions**. Sur téléphone, ouvrez la page depuis le tiroir. La page s’ouvre là où vous l’aviez laissée. Sur ordinateur, vous pouvez garder plusieurs dossiers et fichiers ouverts à la fois.

- À gauche, **Emplacements** regroupe les fichiers récents, les dossiers et la corbeille (voir [Emplacements](/guide/files-git#places)).
- Le dossier actuel et son contenu (voir [Parcourir un dossier](/guide/files-git#browse-a-folder)). Cliquez sur **+** pour ouvrir un autre onglet au même endroit. Tant que l’app reste ouverte, chaque onglet de dossier conserve son historique, son filtre, sa sélection et sa position de défilement.

![La page Fichiers avec les emplacements à côté du dossier ouvert](images/files-git-files.webp)

Les boutons aux extrémités de la barre d’onglets affichent ou masquent les **Emplacements** à gauche et l’inspecteur à droite. Dans une fenêtre étroite, ils s’ouvrent par-dessus le dossier.

Sur un téléphone, le dossier occupe tout l’écran. Son nom en haut à droite ouvre les endroits, depuis le bas de l’écran ; **‹** avec le nom du dossier parent, sous le titre, remonte d’un dossier, et le bouton Retour de votre téléphone ramène au dossier précédent. Un fichier s’ouvre sur une page à part, avec **Retour**.

Autres chemins d’accès :

- Cliquez sur le dossier sous le titre d’une session, ou utilisez le menu de la session (⋯) → **Dossier et code** → **Parcourir le dossier** : Fichiers s’ouvre sur ce dossier.
- Un fichier qu’un agent a modifié ou vous a remis, ou un lien vers un fichier dans sa réponse, s’ouvre dans une fenêtre par-dessus la conversation, pour que vous ne perdiez pas votre place.
  - **Ouvrir dans Fichiers** le déplace vers la page Fichiers.
  - **Plein écran** (l’icône des flèches) fait occuper toute l’app à la fenêtre, et **Quitter le plein écran** la ramène (le fichier suivant s’ouvre comme vous avez laissé le précédent, dans ce navigateur).
  - ✕ ou Échap la ferme (si vous avez modifié le fichier sans l’enregistrer, une question « Abandonner vos modifications ? » s’affiche d’abord).
  - Le chemin du fichier s’affiche au-dessus, comme sur la page Fichiers. Un dossier du chemin s’ouvre dans la même fenêtre, avec le fichier sélectionné (l’app demande d’abord pour les modifications non enregistrées), et **‹** en haut de la fenêtre revient au fichier.
  - Voir [Les documents qu’il a créés ou modifiés](/guide/documents-voice#documents-it-made-or-changed-and-file-names-in-its-reply).
- L’onglet **Fichiers** d’un projet affiche les dossiers propres au projet (voir [Projets et connaissances](/guide/projects)).

## Emplacements

- **Aller à un dossier** : trouvez un dossier par son nom, ou saisissez son chemin (`~/code/shop`) ; les projets et les dossiers épinglés viennent en premier. La touche Tab, ou la flèche au bout d’une ligne, liste les dossiers qu’il contient.
- **Fichiers récents** : les fichiers ouverts récemment dans ce navigateur, le dernier en premier, chacun avec son dossier. Ceux qui n’existent plus l’indiquent ; **Effacer ceux qui n’existent plus** les retire de la liste.
- **Dossier personnel** : votre propre dossier, où se trouvent vos fichiers. Le dossier dans lequel démarrent les nouvelles sessions s’affiche en dessous quand ce n’est pas votre dossier personnel.
- **Épinglées** : les dossiers que vous avez épinglés, les mêmes sur tous vos appareils. Pour en épingler un, utilisez son menu ou le ⋯ du dossier → **Épingler aux Emplacements** ; pour le désépingler, pointez-le et cliquez sur ✕, ou utilisez **Désépingler des Emplacements**.
- **Projets** : le dossier propre à chaque projet.
- **Sessions travaillées dans** : les dossiers où des sessions ont travaillé récemment.
- **Corbeille** : ce que vous avez supprimé (voir [Supprimer et remettre en place](/guide/files-git#delete-and-put-back)).

Dans **Emplacements**, dépliez un dossier avec sa flèche. Utilisez Ctrl+clic (⌘+clic sur Mac) ou le bouton du milieu pour l’ouvrir dans un nouvel onglet. Déposez des fichiers sur un dossier de cette liste ou sur son onglet.

## Parcourir un dossier

Utilisez **Retour** et **Suivant** pour parcourir l’historique de l’onglet actif. La barre du dossier propose aussi les commandes suivantes.

- **Le dossier parent** (la flèche vers le haut).
- Le chemin du dossier, par étapes : une maison pour votre dossier personnel, puis **code › shop** ; un dossier extérieur à votre dossier personnel part de **Ordinateur** (`/`).
  - Cliquez sur une étape pour y aller, ou déposez des lignes dessus pour les y déplacer.
  - Un long chemin replie son milieu en **…**, qui liste les dossiers intermédiaires.
  - Cliquez sur le dernier dossier ou sur le crayon, saisissez un chemin comme `~/code` ou `../notes`, puis appuyez sur Entrée. La petite flèche ouvre **Aller à un dossier**.
- Le champ **Filtrer** restreint la liste par nom à mesure que vous tapez. Appuyez sur Entrée pour rechercher aussi dans les noms et le contenu des fichiers des sous-dossiers (voir [Rechercher des fichiers](/guide/files-git#search-files)).
- **Importer des fichiers** ajoute des fichiers à ce dossier (voir [Importer des fichiers et des dossiers](#upload-files-and-folders)). La flèche à côté de **Nouveau dossier** ouvre **Nouveau**.
- **Nouveau** : **Nouveau dossier**, **Nouveau fichier**, **Nouveau notebook**, **Importer des fichiers** et **Importer un dossier**. Dans l’onglet **Fichiers** d’un projet, il crée aussi ce que l’app sait créer, dans le projet (voir [Fichiers](/guide/projects#files)).
- Choisissez **En liste** ou **En vignettes, avec images**. Sur ordinateur, la page **Fichiers** affiche d’abord une liste. Le navigateur retient votre choix.
- **Plus** (⋯) : **Trier par** (**Nom**, **Date de modification**, **Taille** ou **Type**, et **Dans l’autre sens**), **Afficher les fichiers masqués**, **Épingler aux Emplacements**, **Nouvelle session dans ce dossier**, **Ouvrir un terminal ici**, **Copier le chemin**, **Afficher dans le Finder**, **Afficher dans l’Explorateur de fichiers** ou **Afficher dans le dossier** (dans l’app de bureau ; voir [Travailler avec des fichiers et des dossiers](/guide/files-git#work-with-files-and-folders)), **Télécharger en .zip** et **Actualiser**.

![Un dossier en liste, avec la barre au-dessus, deux dossiers ouverts sur place, et les lettres que git place à côté des fichiers : U pour un nouveau fichier, M pour un fichier modifié](images/files-git-folder.webp)

Les **vignettes** affichent le nom, une image et parfois une étiquette comme PDF ou CSV. Survolez une vignette pour voir son menu ⋯. L’image dépend du type de fichier.

- pour les images, l’image elle-même ; pour les vidéos, une image extraite de la vidéo ;
- pour les PDF, la première page ; pour les fichiers Word, PowerPoint, Excel et OpenDocument, leur première page, diapositive ou cellules (ou l’image que porte le fichier) ;
- pour les fichiers HTML et les notebooks Jupyter, leur aspect à l’ouverture ;
- pour les fichiers texte, Markdown, de code, CSV et JSON, leurs premières lignes sur une vignette qui ressemble à du papier ;
- pour tout le reste, l’icône de son type.

L’app dessine ces images sur cet ordinateur avec ce dont elle dispose : ffmpeg pour les vidéos et les images, poppler pour les PDF, son propre navigateur pour les documents et les pages, et Quick Look sur un Mac.

Un fichier qu’elle ne sait pas dessiner (un type inconnu, aucun outil pour le traiter ici, un fichier trop volumineux ou un échec) affiche l’icône de son type, ou ses premières lignes. Les images sont conservées 30 jours dans le dossier de données de l’app, de sorte qu’un dossier où vous revenez les affiche aussitôt ; un fichier modifié en reçoit une nouvelle.

**La liste** place les dossiers en premier. Dans la liste, les images affichent une petite miniature à la place de leur icône. Pour chaque élément, elle indique son nom, la date de sa modification (« à l’instant », « il y a 5 min », l’heure pour aujourd’hui, « Hier », ou la date) et sa taille. Cliquez sur le titre d’une colonne pour trier selon elle, et de nouveau pour trier dans l’autre sens.

Sur la page **Fichiers**, un clic sélectionne un fichier ou un dossier. L’inspecteur affiche un aperçu. Pour une page enregistrée, il propose aussi un lien vers la session qui l’a créée si elle est disponible.

- Double-cliquez ou appuyez sur Entrée pour ouvrir l’élément. Sur un écran tactile, touchez-le une fois. Dans l’onglet **Fichiers** d’un projet, un clic suffit aussi. La flèche d’un dossier le déplie sur place.
- Appuyez sur Espace pour ouvrir l’**Aperçu rapide** en lecture seule. Parcourez les éléments avec les flèches, ouvrez-en un avec Entrée et fermez l’aperçu avec Échap. Il affiche jusqu’à 400 éléments d’un dossier et les fichiers texte ou de code de moins de 1 Mo. Il lit aussi les sons et les vidéos. Les autres fichiers peuvent s’afficher sous forme de vignette ou d’icône.
- La barre du bas indique le nombre d’éléments et la taille des fichiers sélectionnés.
- La liste s’actualise toutes les 5 secondes pendant que vous la regardez, de sorte que les fichiers créés par les agents apparaissent d’eux-mêmes.

Sur un téléphone, chaque ligne affiche la taille et la date sous le nom ; le bouton de recherche ouvre le champ, **Plus** contient aussi **En liste**, **En vignettes, avec images** et **En choisir plusieurs**, et le bouton **+** en bas à droite ajoute un dossier, un fichier ou importe des fichiers.

Chaque dossier a sa propre adresse, de sorte que le bouton Retour du navigateur ramène au dossier où vous étiez. Le dossier affiché est aussi celui que désignent les autres parties de l’app par « le dossier ouvert dans Fichiers ». Il est conservé dans ce navigateur, séparément pour chaque machine que vous utilisez (voir [Autres machines](/guide/devices#use-other-machines-from-one-app)).

### Ce que signifient les lettres à côté des fichiers

Dans un dépôt git (un dossier dont git garde l’historique), les fichiers modifiés depuis le dernier commit portent une lettre et une couleur :

- **M** : modifié.
- **A** : nouveau, et déjà ajouté à git.
- **U** : nouveau, et pas encore dans git.
- **D** : supprimé.
- **R** : renommé.
- **C** : un conflit à résoudre.
- **•** sur un dossier : quelque chose a changé à l’intérieur.

## Travailler avec des fichiers et des dossiers

Chaque ligne a un menu. Pointez la ligne et cliquez sur **Plus** (⋯) à son extrémité, ou faites un clic droit dessus ; sur un téléphone, touchez son ⋯. Il contient :

- **Ouvrir**. Sur ordinateur, vous pouvez aussi choisir **Ouvrir dans un nouvel onglet** pour un dossier.
- **Modifier l’image** ou **Modifier la vidéo** (une image ou une vidéo) : elle s’ouvre dans l’éditeur d’images ou de vidéos, où **Enregistrer** écrase le fichier (son ancienne version va dans la Corbeille) et **Enregistrer une copie** place « nom (modifié) » à côté (voir [Modifier des images et des vidéos](/guide/library#edit-pictures-and-videos)).
- **Démarrer une session avec ce fichier** (un fichier ; voir [Démarrer une session avec des fichiers](/guide/files-git#start-a-session-with-files)), ou **Nouvelle session dans ce dossier** (un dossier : la page de démarrage, avec ce dossier choisi).
- **Ajouter à un projet** (voir [Ajouter des fichiers à un projet](/guide/files-git#add-files-to-a-project)).
- **Épingler aux Emplacements** ou **Désépingler des Emplacements** (un dossier).
- **Renommer** (F2), **Dupliquer**, **Déplacer vers** et **Copier vers**.
- **Ouvrir un terminal ici** (un dossier) : un nouveau shell dans ce dossier, dans le panneau du bas sur un ordinateur ou sur la page Terminal sur un téléphone.
- **Copier le chemin** : le chemin complet, à coller où vous voulez.
- **Afficher dans le Finder** (Mac), **Afficher dans l’Explorateur de fichiers** (Windows) ou **Afficher dans le dossier** (Linux) : dans l’app de bureau, pour un fichier ou un dossier de cet ordinateur, cela ouvre le gestionnaire de fichiers du système avec l’élément sélectionné. Son nom indique celui de votre système. Cette option n’existe pas dans l’app web, ni pour les fichiers d’une autre machine.
- **Télécharger**, ou **Télécharger en .zip** pour un dossier.
- **Supprimer** (la touche Suppr).

### En choisir plusieurs

Pour agir sur plusieurs éléments à la fois, sélectionnez-les :

- Sur un ordinateur, cliquez sur la case au début d’une ligne (elle apparaît quand vous pointez la ligne), Ctrl+clic (⌘+clic sur un Mac) pour en ajouter une, Maj+clic pour sélectionner tout depuis le dernier élément choisi, ou appuyez sur Ctrl+A pour tout sélectionner.
- Sur un téléphone, appuyez longuement sur une ligne, puis touchez les autres ; ou **Plus** → **En choisir plusieurs**.

La barre indique le nombre d’éléments sélectionnés. Utilisez ⋯ pour les déplacer, les copier ou les supprimer ensemble. Sur un téléphone, les actions se trouvent au-dessus de la liste. ✕ annule la sélection.

### Utiliser le clavier

Cliquez d’abord dans un dossier de la page **Fichiers**. Sur Mac, utilisez ⌘ à la place de Ctrl et Option à la place d’Alt.

| Touches | Effet |
| --- | --- |
| ↑ ↓ | Aller à la ligne du dessus ou du dessous (avec Maj, on sélectionne au passage) |
| → ← | Ouvrir ou fermer un dossier sur place ; en mosaïque, la vignette voisine |
| Entrée | Ouvrir |
| Espace | **Aperçu rapide** |
| Alt+← / Alt+→ | **Retour** / **Suivant** |
| Ctrl+F / Ctrl+L | **Filtrer** / Modifier le chemin du dossier |
| Ctrl+Maj+N | **Nouveau dossier** |
| Ctrl+X / Ctrl+C / Ctrl+V | **Couper** / **Copier** / **Coller** |
| Maj+F10 | Ouvrir le menu de l’élément |
| Retour arrière / Alt+↑ | Remonter d’un dossier |
| Suppr | Supprimer |
| F2 | Renommer |
| Ctrl+A | Tout sélectionner |
| Échap | Vider le presse-papiers de fichiers, puis annuler la sélection et enfin effacer le filtre |

Tapez une lettre pour commencer à filtrer. Si votre navigateur utilise Ctrl+L, cliquez sur le crayon à côté du chemin.

### Créer un fichier ou un dossier

1. Cliquez sur **Nouveau** → **Nouveau dossier**, **Nouveau fichier** ou **Nouveau notebook** (sur un téléphone, le bouton **+**).
2. Saisissez le nom dans le champ qui apparaît dans la liste et appuyez sur Entrée. Échap annule.

Un nouveau fichier est vide et s’ouvre aussitôt dans l’éditeur. Un nouveau notebook s’appelle `Untitled.ipynb` (`Untitled 2.ipynb` si ce nom est pris) tant que vous n’en saisissez pas un autre ; il commence par une cellule de code vide et s’ouvre comme notebook. Un nouveau fichier dont le nom se termine par `.ipynb` démarre lui aussi comme un notebook vide. Si le nom est déjà pris, l’app vous le signale et ne crée rien.

### Renommer ou déplacer

- **Renommer** transforme le nom en champ. Entrée garde le nouveau nom, Échap le laisse tel qu’il était.
- **Déplacer vers** liste d’abord vos projets et vos dossiers épinglés, puis les dossiers utilisés récemment, avec un champ pour trouver n’importe quel dossier par son nom ou saisir son chemin. Choisissez-en un, et le fichier ou le dossier y est déplacé. Un message indique où il est allé, avec **Annuler**.
- Sur un ordinateur, faites glisser des lignes sur un dossier (dans la liste, sur une étape du chemin ou parmi les emplacements) pour les y déplacer ; les fichiers sélectionnés ensemble se déplacent ensemble. Maintenez Alt (Option sur un Mac) en déposant pour copier à la place.

Un dossier ne peut pas être placé dans lui-même, et un déplacement ne remplace rien : si la destination contient déjà un élément portant ce nom, le déplacement s’arrête.

### Dupliquer et copier

- **Dupliquer** crée une copie à côté, dont le nom comporte « copie » après le nom d’origine (`rapport copie.pdf`, puis `rapport copie 2.pdf`).
- **Copier vers** copie dans un autre dossier, choisi comme pour **Déplacer vers**. Si le nom est déjà pris à cet endroit, la copie est nommée de la même façon. **Afficher** dans le message ouvre ce dossier.

Sur la page **Fichiers**, choisissez **Couper** ou **Copier**, ouvrez le dossier de destination et choisissez **Coller**. Cela fonctionne entre les onglets d’une même fenêtre Hydor et laisse intact le presse-papiers du système. Enregistrez vos modifications avant de déplacer un fichier. Un fichier coupé ne change de place que lorsque vous le collez.

### Supprimer et remettre

**Supprimer** place aussitôt le fichier, ou le dossier avec tout son contenu, dans la corbeille, et un message l’indique avec **Annuler**. Rien n’est perdu tant que vous ne videz pas la corbeille.

**Corbeille**, parmi les emplacements, liste ce que vous avez supprimé, le plus récent en premier : chaque élément avec son emplacement d’origine, la date de suppression et sa taille.

- **Remettre** le replace là où il était. Si autre chose a pris sa place entre-temps, il revient à côté avec « copie » après son nom. Les éléments supprimés avant que l’app ne retienne leur origine demandent plutôt un dossier.
- Son menu **Plus** (⋯) propose **Le mettre dans un autre dossier** et **Supprimer définitivement**.
- **Vider la corbeille** supprime définitivement tout ce qu’elle contient, après votre confirmation.

La corbeille est un dossier du dossier de données de l’app (par exemple `~/.hydor/trash`) ; sa page indique où il se trouve. Votre dossier personnel et le dossier racine (`/`) ne peuvent pas être supprimés. Un élément situé sur un autre disque que le dossier de données de l’app ne peut pas aller dans la corbeille : l’app demande d’abord « Supprimer … définitivement ? ».

### Télécharger

Un fichier se télécharge tel quel. Un dossier, ou plusieurs éléments sélectionnés ensemble, se téléchargent en un seul fichier .zip, créé au fil du téléchargement. Un .zip exclut les dossiers `.git` et `node_modules`, et peut contenir jusqu’à 4 Go et 65 000 fichiers.

## Ajouter des fichiers à un projet

Un projet conserve ses fichiers dans son dossier, et peut travailler avec d’autres dossiers à vous là où ils se trouvent (voir [Projets et connaissances](/guide/projects)). Pour en ajouter :

1. Ouvrez le menu d’un fichier ou d’un dossier (ou sélectionnez-en plusieurs), puis cliquez sur **Ajouter à un projet**.
2. Choisissez le projet, ou **Nouveau projet** pour en créer d’abord un pour eux.

Un fichier est copié à la racine du dossier du projet, ou dans un dossier que vous choisissez à l’intérieur. Un dossier n’est pas copié : il rejoint les dossiers avec lesquels le projet travaille, là où il est. Un message indique ce qui a été ajouté, avec **Afficher**, qui ouvre l’onglet **Fichiers** du projet. Ce qui se trouve déjà dans le projet reste tel quel.

**Ajouter à un projet** figure aussi dans le menu **Plus** (⋯) d’un fichier dans l’éditeur, dans la fenêtre où un fichier s’ouvre au-dessus d’une session, sur les cartes des fichiers qu’un agent vous a remis et sur les images créées par un agent.

Les sessions que vous démarrez ensuite dans le projet y trouvent les fichiers : chacune sait ce que contient le dossier du projet et avec quels autres dossiers il travaille.

**Choisir un dossier dans le projet.** Un clic sur un projet place l’élément à la racine de son dossier.

Un projet dont le dossier contient des dossiers affiche aussi un bouton de dossier à l’extrémité de sa ligne (**Choisir un dossier qu’il contient**). Il liste ces dossiers :

- Cliquez sur l’un d’eux pour y placer l’élément, ou sur son › (**Afficher les dossiers qu’il contient**) pour y entrer.
- La première ligne, **Racine de** *projet* (**Ce dossier** une fois que vous êtes dans l’un d’eux), choisit le dossier où vous vous trouvez, et la ligne au-dessus remonte d’un niveau.

Vous retrouvez le même choix dans **Garder** (son menu **Le garder dans**), **Garder une copie**, **Déplacer vers un projet** et **Déplacer vers un autre projet**, le menu **Enregistrer** (▾) du Navigateur et le projet de la fenêtre **Nouveau**. Choisir un dossier du projet où se trouve déjà un élément y déplace son fichier. Le message nomme alors le dossier (« notes.pdf ajouté à drafts », « Déplacé vers drafts »).

## Les éléments gardés sont aussi des fichiers

Ce que vous ou un agent gardez dans un projet (voir [Garder une page](/guide/library#keep-a-page)) a aussi son propre fichier dans le dossier du projet, nommé d’après son titre. Il apparaît donc dans **Fichiers**, dans le Finder ou l’Explorateur de fichiers, et pour les agents qui travaillent dans ce dossier. Hydor réécrit le fichier après chaque enregistrement, le vôtre comme celui d’un agent.

- Un document est un fichier Word (.docx), une feuille de calcul un fichier Excel (.xlsx), un notebook un fichier .ipynb et un diagramme un fichier draw.io (.drawio).
- Les diapositives conçues pour le web, le type courant, sont une page web (.html) ; les diapositives compatibles PowerPoint sont un fichier PowerPoint (.pptx).
- Une page, un design ou une page web enregistrée est un fichier .html.
- Un document LaTeX est un fichier .tex, ou un dossier du même nom lorsqu’il contient des images ou d’autres fichiers.
- Une image, une vidéo ou un son est un fichier de son propre type.

Cela couvre aussi ce que les agents enregistrent dans les sessions d’un projet. Les tableaux de bord n’ont pas de fichier, car leurs cartes sont dynamiques, et rien de ce qu’une session marquée **Confidentielle** a gardé n’est placé dans le dossier.

Les éléments que vous aviez gardés dans un projet avant que Hydor ne fasse cela reçoivent leurs fichiers peu après son démarrage. Un agent peut indiquer le dossier du projet où va un fichier, et un agent qui travaille dans un tel dossier y enregistre. Les agents ont pour consigne de modifier un élément gardé avec les outils qui l’enregistrent plutôt qu’en modifiant son fichier.

**Ouvrir un élément.** Dans **Fichiers** et dans l’onglet **Fichiers** d’un projet, le fichier porte un badge indiquant ce que c’est (**Document**, **Diapositives**, **Image**…).

- Ouvrez le fichier dans l’éditeur d’Hydor ou sur la page de l’image, de la vidéo ou du son pour voir les versions, les commentaires et les options de partage.
- Son menu ⋯ est celui d’un fichier (voir [Travailler avec des fichiers et des dossiers](/guide/files-git#work-with-files-and-folders)) ; ce qui concerne l’élément lui-même, comme le partager, l’exporter ou le déplacer vers **Aucun projet**, se trouve sur la page qui s’ouvre.
- Si le dossier porte l’étiquette **LaTeX**, ouvrez-le puis ouvrez main.tex pour modifier le document.

**Modifications faites hors de Hydor.** Quand vous, un autre programme (comme Word) ou le script d’un agent modifiez le fichier, la modification revient sous la forme d’une nouvelle version, que les versions de l’élément indiquent comme **modifié dans son fichier**. Une image, une vidéo ou un son conserve celle qu’il était parmi ses **Versions précédentes**.

- Si vous l’avez aussi modifié dans Hydor entre-temps, les deux sont conservées comme versions, et celle de Hydor reste la version actuelle.
- Avant que Hydor n’écrase un fichier modifié à l’extérieur, une copie de celui-ci va dans la Corbeille.
- Un fichier que Hydor ne peut pas relire (le .html de diapositives conçues pour le web, ou un fichier endommagé), ou le fichier d’une page verrouillée, est conservé à côté sous le nom « *nom* (modifié hors de Hydor) », et un nouveau fichier est écrit.
- Un fichier supprimé hors de Hydor est réécrit à la prochaine modification de l’élément. Renommer ou déplacer le fichier hors de Hydor revient à le supprimer : le fichier que vous avez déplacé reste un simple fichier.

**Renommer, déplacer et supprimer.** Le lien suit le fichier :

- Renommez ou déplacez le fichier dans **Fichiers** de Hydor et il reste lié. Quand le titre de l’élément change, Hydor renomme aussi le fichier, sauf si vous l’avez renommé vous-même. Une nouvelle extension (de .docx à .txt, par exemple) en fait un simple fichier, et l’élément en reçoit un nouveau à sa prochaine modification.
- Déplacez le fichier dans le dossier d’un autre projet et l’élément passe dans ce projet. Déplacez-le hors du dossier de tous les projets et l’élément quitte son projet.
- Supprimez le fichier dans **Fichiers** et l’élément quitte son projet. L’élément lui-même reste, et la zone de recherche le retrouve.
- Supprimez l’élément dans Hydor, ou déplacez-le vers **Aucun projet**, et son fichier va dans la Corbeille. Déplacez-le vers un autre projet et son fichier passe dans le dossier de ce projet.
- Supprimez le projet et les fichiers restent où ils sont, comme de simples fichiers.

**Une image que vous aviez déjà.** Quand vous gardez une image, une vidéo ou un son à partir d’un fichier déjà présent dans le dossier du projet, ce fichier est utilisé tel quel, sans copie. Hydor ne le déplace jamais et ne le met jamais dans la Corbeille. Ce que vous modifiez dans Hydor y est enregistré, et ses versions précédentes sont conservées comme pour toute image.

## Démarrer une session avec des fichiers

Pour qu’une nouvelle session démarre avec certains fichiers :

1. Sur ordinateur, sélectionnez jusqu’à 20 fichiers ou dossiers et choisissez **Nouvelle session** dans l’inspecteur ou la barre du bas. Le menu d’un seul fichier propose aussi **Démarrer une session avec ce fichier**. Sur un téléphone, sélectionnez les fichiers et touchez **Démarrer une session**.
2. La page d’accueil s’ouvre avec les fichiers dans la zone de message, tous marqués « sur cet ordinateur ». Retirez un fichier avec son ✕ ou utilisez **Joindre des fichiers** pour en ajouter un depuis votre appareil. Choisissez le dossier dans la zone de message et l’agent sous **Options → Agent**.
3. Saisissez ce qu’il faut en faire et appuyez sur **Début**.

Le message indique à l’agent les chemins sur cet ordinateur. Aucun import n’est nécessaire. Les images (PNG, JPEG, GIF et WebP jusqu’à 5 Mo) sont aussi transmises au modèle.

Pour travailler dans le dossier actuel, annulez la sélection et choisissez **Utiliser le dossier**. Vous pouvez aussi choisir **Nouvelle session dans ce dossier** dans le menu d’un dossier.

**Démarrer une session avec ce fichier** figure aussi dans le menu **Plus** (⋯) d’un fichier dans l’éditeur, dans la fenêtre où un fichier s’ouvre au-dessus d’une session, sur les cartes des fichiers qu’un agent vous a remis et sur les images créées par un agent.

## Importer des fichiers et des dossiers

- Choisissez **Importer des fichiers** ou **Nouveau** → **Importer un dossier**. Sur un téléphone, touchez **+** → **Importer des fichiers** pour choisir des fichiers ou des photos.
- Sur un ordinateur, faites glisser des fichiers ou des dossiers entiers depuis votre bureau sur le dossier, sur un dossier qu’il contient ou sur un emplacement (« Déposez des fichiers ici pour les importer »). Les dossiers vides suivent aussi.

Les imports s’affichent dans le panneau **Imports** en bas à droite : la progression, fichier par fichier. **Annuler** en arrête un, et ✕ retire du panneau un import terminé. Les gros fichiers sont envoyés par morceaux de 32 Mo.

Avant tout envoi, l’app vérifie s’il existe des fichiers de mêmes noms dans ce dossier. S’il y en a, le panneau les liste (« 3 existent déjà ») avec trois choix :

- **Remplacer** : les importer par-dessus les fichiers existants.
- **Ignorer les existants** : importer uniquement les nouveaux.
- **Annuler** : ne rien importer.

## Ouvrir et modifier un fichier

Sur ordinateur, chaque fichier s’ouvre dans son propre onglet. Choisissez un onglet de dossier pour reprendre la navigation. Les 12 derniers fichiers restent ouverts dans des onglets. Fermez un onglet avec ✕ ou le bouton du milieu. **Fichiers récents** liste les fichiers ouverts récemment.

![Un fichier ouvert dans l’éditeur : son chemin et ses outils au-dessus du texte, et le curseur, le langage, l’indentation et les fins de ligne en dessous](images/files-git-editor.webp)

Au-dessus du fichier s’affiche son chemin : une maison pour votre dossier personnel (ou **Ordinateur**, pour un fichier situé en dehors), puis les dossiers, puis le nom du fichier.

- Chaque dossier mène à ce dossier dans la page Fichiers, avec l’étape suivante du chemin sélectionnée.
- « … » liste les dossiers intermédiaires quand le chemin est long (**Les dossiers intermédiaires**).
- Le nom du fichier l’affiche dans son dossier, sélectionné (**Afficher dans son dossier**).
- Sur un téléphone, la ligne du dossier sous le nom du fichier ouvre **Aller à un dossier** : chaque dossier du chemin, puis **Afficher dans son dossier**.

Le même chemin s’affiche au-dessus des fichiers dans les éditeurs de [fichiers Word, Excel, CSV et LaTeX](#edit-word-excel-csv-and-latex-files).

L’éditeur numérote les lignes, colore le texte selon le langage du fichier, repère les parenthèses et crochets correspondants et, sur ordinateur, replie les blocs et propose des complétions pendant la saisie. La touche Tab indente.

Pour enregistrer, cliquez sur **Enregistrer** (le bouton s’allume dès que vous modifiez quelque chose) ou appuyez sur Ctrl+S (⌘S sur Mac). Un point à côté du nom du fichier signale des modifications non enregistrées.

- L’app les conserve tant qu’elle est ouverte : passez à l’onglet d’un autre fichier puis revenez, et le fichier est tel que vous l’avez laissé, avec son historique d’annulation, son curseur et sa position.
- Un point sur l’onglet du fichier signale des modifications non enregistrées. Fermer un tel onglet (son ✕ ou un clic central), ou quitter le fichier avec **Retour** sur un téléphone, affiche **Enregistrer les modifications ?** : **Enregistrer**, **Ne pas enregistrer** ou **Annuler**.
- Recharger ou fermer la page fait perdre ce qui n’est pas enregistré, et le navigateur demande d’abord confirmation.
- Un fichier dont les lignes se terminent à la façon de Windows (CRLF) est enregistré de la même façon, sans être converti à l’autre.

### Les outils de l’éditeur

Sur ordinateur, la barre au-dessus du fichier affiche son chemin et ces boutons :

- **Aperçu** (fichiers Markdown) : le fichier tel qu’on le lit, avec les titres, les tableaux, ses propres images (situées à côté du fichier) et les liens vers d’autres fichiers. Cliquez de nouveau dessus pour modifier. Les fichiers Markdown s’ouvrent d’abord en aperçu.
- **Afficher comme une page** (fichiers HTML) : exécute la page dans un cadre isolé de l’app, capable de charger les fichiers voisins. Les fichiers HTML s’ouvrent d’abord comme une page. Le lien de la page reste valable une heure ; ensuite, rouvrez le fichier.
- **Modifications depuis le dernier commit** : les différences du fichier par rapport à son dernier commit, les lignes ajoutées en vert et les lignes supprimées en rouge. Il indique « Aucune modification » quand le fichier correspond à son dernier commit ou n’est pas dans un dépôt git. Passer à **Aperçu** ou à **Modifications** puis revenir laisse le texte tel qu’il était, avec son historique d’annulation, son curseur et sa position.
- **Retour à la ligne automatique** : renvoie à la ligne les lignes longues au lieu de les faire défiler horizontalement. Votre choix est mémorisé.
- **Demander** : demande à un agent de modifier le fichier, ou de répondre à une question à son sujet ([ci-dessous](#ask-an-agent-about-the-file)).
- **Terminal dans ce dossier** : un nouveau shell dans le dossier du fichier.
- **Télécharger**.
- **Plus** (⋯) : **Trouver**, **Remplacer**, **Aller à la ligne**, **Poser une question sur la sélection** et **Raccourcis clavier**, puis **Démarrer une session avec ce fichier**, **Ajouter à un projet**, **Afficher dans son dossier**, **Afficher dans le Finder**, **Afficher dans l’Explorateur de fichiers** ou **Afficher dans le dossier** (dans l’app de bureau) et **Copier le chemin**.
- **Enregistrer**.

Pour chercher du texte dans le fichier, appuyez sur Ctrl+F (⌘F sur Mac) quand le curseur est dans le texte : une barre de recherche s’ouvre en haut, avec le remplacement (Ctrl+H, ou ⌘⌥F sur Mac). Ctrl+G (⌘⌥G sur Mac) permet d’aller à une ligne.

Faites un clic droit dans le texte (ou appuyez sur la touche de menu ou sur Maj+F10 pour afficher le menu au niveau du curseur) pour accéder à **Couper**, **Copier**, **Coller**, **Tout sélectionner**, **Trouver**, **Remplacer**, **Aller à la ligne** et **Poser une question sur la sélection**, qui ouvre [Demander](#ask-an-agent-about-the-file) avec les lignes sélectionnées citées. **Plus** → **Raccourcis clavier** liste toutes les touches.

La bande sous le texte indique où se trouve le curseur (**Ln 12, Col 5**, avec le nombre de caractères sélectionnés ; cliquez dessus pour aller à une ligne), le langage du fichier, son indentation (**Spaces: 2**, **Spaces: 4**, **Tabs** : lue dans le fichier ; cliquez pour en choisir une autre pour ce que vous saisirez ensuite), **LF** ou **CRLF** (la fin des lignes du fichier ; cliquez pour l’enregistrer avec l’autre) et **Retour à la ligne** ou **Sans retour à la ligne** (cliquez pour basculer).

Sur un téléphone, la barre affiche **Retour**, le nom du fichier au-dessus de son dossier, **Aperçu** ou **Afficher comme une page**, **Demander à un agent** (✨), **Enregistrer** (dès que vous modifiez quelque chose) et **Plus** (⋯).

**Plus** contient **Trouver**, **Aller à la ligne**, **Poser une question sur la sélection**, **Retour à la ligne automatique**, **Modifications depuis le dernier commit**, **Terminal dans ce dossier**, **Télécharger**, **Démarrer une session avec ce fichier**, **Ajouter à un projet**, **Afficher dans son dossier**, **Afficher dans le Finder**, **Afficher dans l’Explorateur de fichiers** ou **Afficher dans le dossier** (dans l’app de bureau) et **Copier le chemin**.

Les téléphones renvoient les lignes longues à la ligne, sauf si vous désactivez **Retour à la ligne automatique**.

### Interroger un agent sur le fichier

Cliquez sur **Demander** dans la barre de l’éditeur (✨ sur un téléphone) et dites ce qui doit changer (« Trouve et corrige les bugs », « Ajoute un résumé en haut »), ou posez une question sur le fichier. Le panneau s’ouvre à côté du fichier (par-dessus sur un écran étroit), avec des exemples pour commencer, et affiche l’agent et le modèle que vous avez choisis en dernier sur la page de démarrage.

- Les modifications non enregistrées sont d’abord enregistrées, afin que l’agent travaille dessus.
- L’agent démarre dans le dossier du fichier, sait de quel fichier vous parlez et modifie lui-même ce fichier. Vous voyez chaque modification arriver dans l’éditeur dès qu’elle est écrite, les lignes modifiées étant teintées un instant, et votre position dans le fichier est conservée.
- La conversation continue dans le panneau : répondez pour demander autre chose. **Une nouvelle demande** repart de zéro, et **Ouvrir comme session** l’ouvre en grand ; elle figure aussi dans vos sessions. Sur un téléphone, **Voir le fichier** replie le panneau pour regarder le fichier, et la barre en bas le fait revenir.
- Le panneau reste ouvert quand vous passez d’un onglet de fichier à un autre, chacun avec sa propre conversation.
  - Il fonctionne de la même façon dans les éditeurs Word, Excel, CSV et LaTeX, et dans les notebooks, où l’agent modifie les cellules et conserve les sorties des autres.
  - Sur un PDF, l’agent le lit et répond, et vous pouvez poser une question sur un passage, une équation ou une figure que vous y avez sélectionnés ([Poser une question sur une partie d’un PDF](#ask-about-a-part-of-a-pdf)).
  - Comme pour [une demande faite depuis un éditeur](/guide/library#change-it-by-asking-an-agent), le modèle et les autorisations mémorisés de l’agent restent inchangés.

### Modifier un fichier à plusieurs, en direct

Un fichier texte est modifié en direct par toutes les personnes qui l’ont ouvert en même temps :

- vous ;
- les personnes qui ont un compte sur votre Hydor (voir [Donner un compte à d’autres personnes](/guide/app#give-other-people-accounts-of-their-own)) ;
- les personnes qui ont ouvert un lien de modification du fichier ou de son dossier (voir [Partager un fichier ou un dossier](#share-a-file-or-a-folder)).

Le curseur et les mots sélectionnés de chaque personne s’affichent dans sa couleur, avec son nom, et ce que l’une tape apparaît dans les éditeurs des autres au fur et à mesure. Une barre dans la barre supérieure indique qui est présent, avec **Synchronisation en direct connectée** tant que la connexion est établie et **Reconnexion…** pendant qu’elle se rétablit. Ce qu’un agent écrit dans le fichier s’affiche aussi en direct.

Le fichier sur le disque ne change que lorsque quelqu’un appuie sur **Enregistrer** (il n’y a pas d’enregistrement automatique sur le disque), et les autres le voient alors enregistré, sans avertissement « modifié sur le disque ». Les documents [LaTeX](/guide/library#edit-together-live), les documents, les feuilles de calcul, les présentations et les diagrammes de la Bibliothèque sont modifiés en direct de la même façon, mais s’enregistrent tout seuls.

### Partager un fichier ou un dossier

Pour laisser quelqu’un lire, ou modifier, un fichier ou un dossier à vous, sans lui donner accès à rien d’autre : dans l’éditeur d’un fichier, cliquez sur **Partager avec des personnes** (le bouton de partage dans la barre supérieure, ou dans son menu **Plus**), ou choisissez **Partager…** dans le menu du fichier ou du dossier, dans le dossier.

La boîte de dialogue de partage est la même que pour [un projet](/guide/projects#share-a-project-with-people) : créez un lien pour une **Personne précise** (son nom) ou **Toute personne ayant le lien**, choisissez sa durée de validité et, si vous le souhaitez, un **Mot de passe (facultatif)**.

- **Lecture seule** : la personne parcourt (un dossier), consulte et télécharge ce que vous avez partagé. Elle ne peut rien modifier ni téléverser.
- **Modifier** : elle modifie aussi les fichiers texte qu’il contient (les fichiers texte d’un dossier, ou le fichier unique), en direct avec toute autre personne qui l’a ouvert.

Seuls vous et les comptes administrateurs pouvez partager des fichiers et des dossiers. Il n’y a pas de rôle de commentaire pour les fichiers.

Ce que reçoit un visiteur :

- Un visiteur ne voit que ce que vous avez partagé, jamais son dossier parent ni vos autres fichiers.
- Les fichiers et dossiers masqués (ceux qui commencent par un point, comme `.git`) restent exclus du lien d’un dossier.
- Un fichier de plus de 10 Mo n’est pas ouvert en modification.
- Si le fichier ou le dossier est supprimé, ses liens cessent de fonctionner.

En plus du rôle du lien, **Comptes Hydor** dans la boîte de dialogue donne à un compte de votre Hydor l’accès au fichier ou au dossier, comme pour un projet.

### Quand le fichier change alors qu’il est ouvert

Les agents et les terminaux modifient les fichiers en permanence. Toutes les quelques secondes (chaque seconde pendant qu’un agent travaille), l’éditeur vérifie le fichier :

- S’il n’y a aucune modification non enregistrée, il insère lui-même la nouvelle version, là où vous lisez : seules les lignes modifiées changent, teintées un instant.
- Si vous avez des modifications non enregistrées, une barre indique « Le fichier a changé sur le disque depuis que vous l’avez ouvert. » Choisissez **Recharger (abandonner ma version)** pour prendre la nouvelle version, ou **Écraser avec ma version** pour enregistrer la vôtre par-dessus.

```mermaid
flowchart TD
  A[L’éditeur vérifie le fichier toutes les quelques secondes] --> B{Des modifications non enregistrées de votre part ?}
  B -- Non --> C[La nouvelle version s’insère toute seule, lignes modifiées teintées]
  B -- Oui --> D[Une barre indique que le fichier a changé sur le disque]
  D --> E[Recharger et prendre la nouvelle version]
  D --> F[Écraser et enregistrer la vôtre par-dessus]
```

L’enregistrement n’écrase jamais une version plus récente sans cette question.

### Les fichiers que l’éditeur ne modifie pas

- Les fichiers de plus de 10 Mo : « Fichier trop volumineux pour être modifié ici ». Téléchargez-le, ou ouvrez-le dans un terminal. (Les notebooks peuvent aller jusqu’à 40 Mo.)
- Les fichiers binaires (tout ce qui n’est pas du texte) : « Fichier binaire ». Téléchargez-le pour l’ouvrir sur votre appareil.
- Les autres types s’ouvrent dans une visionneuse dédiée :
  - Les fichiers Word, Excel, CSV et LaTeX s’ouvrent dans des éditeurs dédiés (section suivante).
  - Les fichiers Parquet, Arrow, Feather et JSON Lines, ainsi que les fichiers CSV et TSV de plus de 1 Mo, s’ouvrent sous forme de tableaux ([Consulter des fichiers de données sous forme de tableaux](#look-at-data-files-as-tables)).
  - Les images, PDF, vidéos, fichiers audio et autres documents Office s’affichent en aperçu ([Voir des images, des PDF, des documents et des pages web](#see-images-pdfs-documents-and-web-pages)).

## Modifier des fichiers Word, Excel, CSV et LaTeX

Ces fichiers s’ouvrent dans les éditeurs propres à l’app (l’[éditeur de documents](/guide/library#documents) et ses semblables), et l’enregistrement écrit à nouveau le même fichier, dans son propre format :

- Les **documents Word** (.docx) s’ouvrent dans l’éditeur de documents, comme dans Word ou Google Docs, sur une feuille à leur format de papier.
- Les **fichiers Excel** (.xlsx), les fichiers **CSV** et **TSV** s’ouvrent dans l’éditeur de feuilles de calcul, avec leurs feuilles et leurs formules qui fonctionnent (et, pour un fichier Excel, ses filtres, sa mise en forme conditionnelle, ses listes déroulantes et cases à cocher, ses cellules fusionnées, ses notes et ses graphiques). Un fichier CSV ou TSV de plus de 1 Mo s’ouvre plutôt sous forme de [tableau](#look-at-data-files-as-tables).
- Les **fichiers LaTeX** (.tex) s’ouvrent dans l’éditeur LaTeX : la source à côté de ses pages composées.
  - Les fichiers que le document lit (les chapitres qu’il inclut avec `\input`, sa bibliographie) s’ouvrent avec lui, et il est composé avec le reste de son dossier (ses images, ses styles et ses données), que TeX lit mais ne modifie jamais.
  - Un chapitre ouvre le document auquel il appartient (celui qu’il désigne avec `% !TEX root = …` ou comme sous-fichier, sinon celui qui se trouve dans son dossier, ou un ou deux niveaux au-dessus, et qui le lit).
  - Quand le chapitre est ouvert, les fichiers du document apparaissent dans l’[arborescence des fichiers](/guide/library#the-files-tree) : les fichiers qu’il lit, dans leurs dossiers, et, en grisé, ce que TeX prend tel quel dans le dossier (ses images, ses styles et ses classes, ses données), à consulter seulement ; modifiez-les dans Fichiers.
  - Sur un écran étroit, **Fichiers** au-dessus de la source ouvre l’arborescence.
  - Les commentaires fonctionnent comme dans les [documents LaTeX](/guide/library#latex-documents) : un fichier ne conserve que son texte, donc l’app garde ses commentaires à côté, selon le chemin du fichier, et les enregistre avec **Enregistrer**.
  - Ils suivent le fichier (ou son dossier) quand vous le renommez ou le déplacez ici, et un agent [interrogé sur le fichier](#ask-an-agent-about-the-file) les lit, y répond et les résout, ses réponses s’affichant au fur et à mesure.
  - **Résoudre avec l’IA**, sur un commentaire ou en haut de **Commentaires**, les envoie aussitôt à cet agent ([Résoudre les commentaires avec l’IA](/guide/library#resolve-comments-with-ai)).
  - **Comparer les versions** concerne les documents LaTeX que l’app conserve (créés avec **Nouveau** → **LaTeX**, ou par un agent), pas un fichier .tex placé dans un dossier.

Modifiez-le comme dans [l’éditeur de documents](/guide/library#documents), puis cliquez sur **Enregistrer** dans la barre du bas, ou appuyez sur Ctrl+S (⌘S sur un Mac) ; **Abandonner** revient au fichier tel qu’il était.

La barre du haut contient le chemin du fichier, **Demander** ([interroger un agent](#ask-an-agent-about-the-file)), **Télécharger** et **Plus** (⋯) :

- **Modifier comme du texte** (fichiers CSV, TSV et LaTeX), **Afficher sous forme de tableau** (fichiers CSV et TSV) ou **Afficher comme un aperçu** (fichiers Word et Excel) affiche plutôt le fichier de cette façon, avec un bouton dans la barre pour revenir à l’éditeur.
- Les actions de la page Fichiers : **Démarrer une session avec ce fichier**, **Ajouter à un projet**, **Afficher dans son dossier**, **Afficher dans le Finder**, **Afficher dans l’Explorateur de fichiers** ou **Afficher dans le dossier** (dans l’app de bureau) et **Copier le chemin**.

Un fichier ouvert à une ligne donnée, depuis une recherche, s’ouvre comme du texte.

Ce que l’enregistrement conserve du fichier :

- **CSV et TSV** : les lignes et les cellules que vous n’avez pas modifiées gardent exactement leur texte, et le fichier garde son séparateur, ses guillemets et ses fins de ligne. Un fichier CSV ne contient que les valeurs d’une feuille : si vous avez ajouté des formules, des feuilles ou une mise en forme, le premier enregistrement demande d’abord confirmation, et les formules sont enregistrées sous forme des valeurs qu’elles donnent.
- **LaTeX** : seuls les fichiers que vous avez modifiés sont écrits, chacun avec ses propres fins de ligne. Un fichier que vous ajoutez dans l’éditeur est placé dans le dossier ; un fichier que vous supprimez va dans la [Corbeille](#delete-and-put-back).
- Les fichiers **Word et Excel** sont réécrits à partir de ce que contient l’éditeur.
  - Les commentaires, les modifications suivies, les équations, la table des matières, l’en-tête et le pied de page d’un fichier Word sont conservés, ainsi que les filtres, la mise en forme conditionnelle, les listes déroulantes et cases à cocher, les cellules fusionnées, les notes, les commentaires et les graphiques d’un fichier Excel.
  - Quand un fichier contient des éléments que l’éditeur ne conserve pas (les notes de bas de page, les graphiques ou un en-tête avec une image ou un tableau pour un fichier Word ; les images, les formes, les tableaux croisés dynamiques, les tableaux mis en forme, les liens hypertextes, les plages nommées, les macros ou les lignes groupées pour un fichier Excel), une barre au-dessus l’indique : « Saving replaces the file without what this editor does not keep », avec la liste de ces éléments.
  - Le premier enregistrement demande confirmation avant de remplacer le fichier, et **Enregistrer une copie**, dans cette barre, écrit plutôt vos modifications dans un nouveau fichier à côté (« report (edited).docx »).
  - La première fois que vous enregistrez un fichier Word ou Excel, le fichier tel qu’il était va dans la [Corbeille](#delete-and-put-back), où **Remettre** le ramène à côté du nouveau.
- Un fichier trop long pour l’éditeur affiche son début, en lecture seule : **Modifier comme du texte** ou **Afficher comme un aperçu** l’affiche en entier.

Quand un agent ou un terminal modifie le fichier alors qu’il est ouvert, l’éditeur prend la nouvelle version si vous n’avez rien changé, ou vous demande quoi faire, comme l’éditeur de texte : **Recharger (abandonner ma version)** ou **Écraser avec ma version**.

Les fichiers PowerPoint, les anciens fichiers Office (.doc, .xls, .ppt), les fichiers OpenDocument, RTF et EPUB s’affichent sous forme d’aperçu, comme l’explique la section suivante.

## Consulter des fichiers de données sous forme de tableaux

Les fichiers Parquet, Arrow et Feather, JSON Lines, CSV et TSV s’ouvrent sous forme de tableau dans la visionneuse de fichiers, sur la page Fichiers et dans la fenêtre où un fichier s’ouvre au-dessus d’une session : les fichiers dont le nom se termine par .parquet, .arrow, .arrows, .feather, .jsonl, .ndjson, .csv ou .tsv. Les fichiers de données des jeux de données Hugging Face s’ouvrent de la même façon.

![Un fichier JSON Lines sous forme de tableau : son type, ses lignes et sa taille au-dessus, la zone de recherche et Filtrer, et les commandes de page en dessous](images/files-git-table.webp)

Un fichier CSV ou TSV de 1 Mo au plus s’ouvre d’abord dans l’[éditeur de feuilles de calcul](#edit-word-excel-csv-and-latex-files), avec **Afficher sous forme de tableau** dans **Plus** (⋯). Un fichier plus gros s’ouvre sous forme de tableau, avec **Modifier comme une feuille de calcul** et **Modifier comme du texte** dans **Plus** (⋯).

- **Un gros fichier s’ouvre aussitôt.** Hydor lit une page de lignes à la fois, et seulement les colonnes affichées, jamais le fichier entier : un fichier Parquet de 1 Go affiche ses premières lignes en une fraction de seconde.
  - Un fichier JSON Lines, CSV ou TSV affiche lui aussi ses premières lignes tout de suite, et est compté en arrière-plan (« about 5,000,000 rows · counting… »).
  - La ligne au-dessus du tableau indique ce qu’est le fichier : son type, sa compression, ses lignes et ses colonnes, et sa taille.
  - Choisissez 50, 100 ou 250 lignes par page ; les flèches en dessous mènent à la première, à la précédente, à la suivante et à la dernière page, et **Aller à la ligne** saute à une ligne.
- **Trier** : cliquez sur le nom d’une colonne : ordre croissant, puis décroissant, puis plus de tri. Le ⋯ dans l’en-tête d’une colonne propose la même chose, ainsi que **Masquer cette colonne**.
- **Filtrer** avec la zone de recherche, qui garde les lignes dont une colonne quelconque contient vos mots, et avec **Filtrer** : choisissez une colonne, ce qu’on lui demande (pour les nombres « ≥ », pour les dates « is on or after », pour le texte « contains ») et une valeur.
  - Chaque filtre apparaît sous forme de pastille au-dessus du tableau, avec une ✕ pour le retirer, et une ligne doit satisfaire à tous les filtres.
  - Le tri et le filtrage lisent le fichier en entier en arrière-plan : une fine barre au-dessus du tableau et « Reading the file… 42% » indiquent où en est la lecture, et un filtre affiche ses lignes à mesure qu’elles sont trouvées (« ≥ 1,203 rows match » jusqu’à la fin).
  - Un tableau de plus d’un million de lignes n’affiche que ses 10 000 premières lignes dans l’ordre trié, et le signale.
- **Colonnes** ouvre un panneau avec le type de chaque colonne, le nombre de ses valeurs vides, le nombre de valeurs différentes, et un petit histogramme de ses nombres ou de ses dates, ou de ses valeurs les plus fréquentes quand elle contient du texte.
  - Ouvrez une colonne pour voir sa plus petite valeur, sa plus grande et sa moyenne.
  - Un fichier de plus de 3 000 000 de lignes est lu en partie (réparties dans un fichier Parquet ou Arrow, les premières lignes d’un fichier texte), et la colonne le signale.
  - **Colonnes affichées** choisit les colonnes du tableau ; au-delà de 40 colonnes, le tableau commence par les 40 premières.
- Les **valeurs imbriquées**, c’est-à-dire les listes et les enregistrements des fichiers Parquet, Arrow et JSON Lines, s’affichent repliées sur une ligne : `{3}` ou `[5]` pour le nombre d’éléments, puis le premier d’entre eux.
  - Cliquez sur une cellule pour la lire en entier : une valeur imbriquée s’ouvre sous forme d’arbre que vous repliez et dépliez, **Copier** la copie, et **Afficher uniquement cette valeur** ou **Masquer cette valeur** ajoute un filtre.
  - Un texte de plus de 1 000 caractères est tronqué dans le tableau.
- **Poser une question sur ces données** (au-dessus du tableau) démarre une session avec le fichier joint. Sa zone de message commence par les lignes et les colonnes du fichier, et les filtres que vous aviez activés, pour que vous poursuiviez à partir de là.

Le tableau suit le fichier : quand un agent ou un programme l’écrit, il est relu.

Les colonnes d’un fichier JSON Lines viennent de lignes prises au début et tout au long du fichier (une clé qui n’apparaît que plus tard n’est pas une colonne) ; pour un fichier CSV, les noms viennent de sa première ligne et les types de ses 500 premières lignes.

Les fichiers Feather version 1, un fichier Arrow conservé en un seul lot d’enregistrements de plus de 768 Mo, les fichiers texte compressés (.gz, .zst) et un fichier .json qui est un seul tableau ne s’ouvrent pas sous forme de tableau : le fichier s’ouvre comme avant, ou le tableau explique pourquoi il ne le peut pas.

## Voir des images, des PDF, des documents et des pages web

La visionneuse de fichiers affiche les fichiers tels qu’ils se présentent :

- **Images** (PNG, JPEG, GIF, WebP, SVG, ICO, BMP, AVIF) : affichées en entier, sur un damier là où elles sont transparentes. **Modifier** en haut en ouvre une dans l’éditeur d’images ([Modifier des images et des vidéos](/guide/library#edit-pictures-and-videos)).
- **PDF** : les PDF locaux s’ouvrent dans le lecteur de Hydor sur tous les appareils, y compris dans le panneau à côté de la conversation d’une session.
  - Par défaut, les pages s’ouvrent à 50 % de la largeur de lecture disponible et défilent en continu.
  - Saisissez un numéro de page pour y aller, ou utilisez **Page précédente** et **Page suivante** pour parcourir le PDF.
  - Sélectionnez le pourcentage de zoom pour ouvrir **Affichage**, avec **Défilement continu**, **Page unique**, **Ajuster à la page** et **Ajuster à la largeur**. Sur un téléphone ou une tablette, vous pouvez aussi pincer ou toucher deux fois pour zoomer.
  - Utilisez **Surligner** pour marquer des passages et prendre des notes (voir [Lire et surligner un PDF](#read-and-highlight-a-pdf)) ou **Remplir et signer** pour remplir et signer le PDF (voir [Remplir et signer un PDF](#fill-in-and-sign-a-pdf)).
  - Utilisez **Ouvrir le PDF** dans la barre de lecture pour ouvrir l’original dans un nouvel onglet, où vous pouvez suivre les liens du PDF ou l’imprimer.
- **Vidéo** (MP4, WebM, MOV et M4V ; MKV et OGV là où votre navigateur les lit) : dans le lecteur propre à l’app (voir [Regarder une vidéo](#watch-a-video) plus bas) ; **Modifier** en haut ouvre une vidéo MP4, MOV, M4V ou WebM dans l’éditeur vidéo. **Audio** (MP3, WAV, OGG) se lit sur place.
- **Documents Office** : PowerPoint (.pptx, .ppt), anciens fichiers Word et Excel (.doc, .xls et semblables), OpenDocument (.odt, .ods, .odp), RTF et EPUB ; ainsi que les fichiers Word (.docx) et Excel (.xlsx) depuis **Plus** (⋯) → **Afficher comme un aperçu** dans leurs éditeurs. Un sélecteur en haut choisit l’affichage :
  - **Diapositives** (fichiers PowerPoint : .pptx et ses variantes avec macros, diaporama et modèle) : chaque diapositive telle qu’elle se présente, dessinée comme l’éditeur de diapositives les dessine, avec ses images, ses formes, ses tableaux, ses graphiques et son arrière-plan en place, son numéro au-dessus et ses notes de l’intervenant en dessous.
    - Quand cet ordinateur n’a pas une police que la présentation utilise, le texte d’une zone qui aurait besoin de plus de place qu’elle n’en a est un peu réduit, afin que rien ne soit coupé.
  - **Pages** : le document tel que LibreOffice le met en page, page par page (« Laying out the pages… » la première fois). Cet affichage n’existe que si LibreOffice est installé sur cet ordinateur, et pas pour les livres EPUB.
  - **Texte** : son texte, ses feuilles et ses diapositives tels que l’app les lit.

  Un fichier PowerPoint s’ouvre sur **Diapositives**, sur un téléphone aussi. Les autres documents s’ouvrent sur **Pages** quand LibreOffice est installé, mais les téléphones commencent sur **Texte**, qui y défile et zoome mieux.

  Si les diapositives d’une présentation ne peuvent pas être dessinées, elle s’ouvre sur **Texte** et en indique la raison. Si un document ne peut pas être lu, l’app affiche « No preview for this file » : téléchargez-le plutôt.
- **Markdown** et **HTML** : voir **Aperçu** et **Afficher comme une page** ci-dessus.

**Télécharger** est toujours dans la barre.

### Regarder une vidéo

Une vidéo s’ouvre dans le lecteur propre à l’app, qui remplit la visionneuse :

- **Lecture et pause** : le bouton rond au milieu, le bouton en bas à gauche, un clic sur l’image, ou la barre d’espace (K fonctionne aussi). Un double-clic sur l’image passe en plein écran.
- **Se déplacer dans la vidéo** : faites glisser le long de la barre du bas, ou cliquez sur un point de celle-ci ; en laissant le pointeur sur la barre, vous voyez l’instant correspondant, et sa partie plus claire est ce qui est déjà chargé.
  - ← et → avancent ou reculent de 5 secondes, J et L de 10 secondes, Début et Fin vont au début et à la fin.
  - 0 à 9 sautent à ce dixième de la vidéo, et , et . avancent d’une image pendant la pause.
- **Son** : le haut-parleur coupe et rétablit le son (M). Sur un ordinateur, laissez le pointeur sur le haut-parleur pour afficher un curseur de volume ; ↑ et ↓ changent aussi le volume.
- **Vitesse** : le bouton **1×** propose de 0,5× à 2× (**Normal** correspond à 1×).
- **Boucle** relit la vidéo depuis le début chaque fois qu’elle se termine, **Image dans l’image** la garde en lecture dans une petite fenêtre au-dessus de tout le reste (là où votre navigateur le permet), **Télécharger** enregistre le fichier, et **Plein écran** (F) remplit l’écran ; le même bouton, ou Échap, permet de revenir.
- Les commandes s’estompent pendant la lecture et reviennent quand vous bougez le pointeur. Le lecteur se souvient de votre volume et de votre vitesse pour la vidéo suivante.
- **Sur un téléphone** : touchez l’image pour afficher ou masquer les commandes, et touchez deux fois son côté gauche ou droit pour reculer ou avancer de 10 secondes. Sur un iPhone, le plein écran utilise le lecteur vidéo propre au téléphone.
- Une vidéo que votre navigateur ne peut pas lire (les fichiers MKV et AVI utilisent souvent des codecs que les navigateurs ne prennent pas en charge) affiche « This video can’t play here », avec **Télécharger** pour la regarder dans une app vidéo.

## Remplir et signer un PDF

Ouvrez un PDF et appuyez sur **Remplir et signer** en haut (sur téléphone, le stylo à côté de son nom). Ses pages s’affichent comme du papier, avec les champs de son formulaire en bleu clair par-dessus :

- **Champs** : saisissez du texte dans une zone de texte, cochez une case, choisissez un bouton radio, le choix d’une liste déroulante ou les choix d’une liste. Un champ verrouillé par le formulaire (en lecture seule, ou verrouillé par une signature numérique déjà présente dans le fichier) ne peut pas être modifié.
- **Un clic sur une page** y place ce que contient la barre d’outils : **Texte** (une zone où écrire, le choix habituel), **Coche**, **Croix** ou **Date** (la date du jour, que vous pouvez modifier). Cliquez sur chaque blanc l’un après l’autre : chaque clic lance le suivant. C’est ainsi que vous remplissez un formulaire qui n’est fait que de lignes et de cases imprimées, ou un formulaire numérisé.
- **Signature** place sur la page l’une de vos signatures enregistrées d’une simple touche, ou une signature que vous dessinez, tapez ou importez à cet endroit (cochez **La garder pour plus tard** pour l’enregistrer ; voir [Signatures](/guide/library#signatures)). Le champ de signature propre à un formulaire indique **Signer ici** : touchez-le, et la signature se place dans sa case.
- **Déplacer et redimensionner** : faites glisser une coche, une croix ou une signature pour la déplacer, et son coin bleu pour la redimensionner. Une zone de texte se déplace par la poignée située à sa gauche, et **A−** et **A+** au-dessus rendent ses mots plus petits ou plus grands. La corbeille au-dessus de chacun, ou Suppr, l’enlève.
- **Zoom** : pincez l’écran sur un téléphone ou une tablette ; sur un ordinateur, Ctrl avec la molette de la souris, ou Ctrl+= et Ctrl+−. **Ajuster à la largeur** (ou Ctrl+0) revient à l’affichage d’origine.

**Enregistrer** écrit une copie à côté du fichier, « nom (rempli).pdf », et l’ouvre. La flèche à côté propose **Enregistrer une copie à côté** et **Remplacer le fichier**, dont l’ancienne version va dans la [Corbeille](#delete-and-put-back). **Fermer** quitte sans enregistrer, en demandant d’abord confirmation si vous avez modifié quelque chose.

Les champs conservent vos valeurs comme les propres champs d’un formulaire : n’importe quel lecteur de PDF les affiche et ils peuvent encore y être modifiés, dans des polices qui prennent en charge vos mots (grec et chinois compris). Ce que vous avez placé est dessiné sur les pages. Les octets d’origine du fichier restent tels quels, avec les modifications ajoutées à la suite, de sorte que :

- un PDF **signé numériquement** reste valide si vous ne faites que remplir ses champs. Le texte, les coches ou une signature placés sur ses pages apparaissent dans les autres lecteurs comme une modification faite après la signature ;
- un PDF **protégé** par son propriétaire (il s’ouvre sans mot de passe mais limite les modifications) n’est rempli que dans la mesure où il le permet. Un PDF qui demande un mot de passe pour s’ouvrir ne peut pas être rempli ici.

Ce qu’il ne peut pas faire :

- **Les formulaires XFA** (créés avec Adobe LiveCycle Designer, souvent par des administrations) : leurs champs ne se remplissent que dans Adobe Acrobat ou Reader. Vous pouvez tout de même écrire et signer sur leurs pages.
- **Les formulaires numérisés** n’ont ni champs ni mots à repérer : votre texte et vos coches se placent là où vous cliquez.
- Une signature dessinée est une image de votre signature, pas une signature numérique qui prouve qui a signé.
- Rien ici ne retire définitivement des mots d’un PDF. Les cadres blancs que les agents peuvent poser sur des mots ne les cachent qu’à la vue : les mots restent dans le fichier.

Les agents remplissent, annotent et modifient aussi les PDF, avec leurs propres outils : voir [Documents, images, vidéos et voix](/guide/documents-voice#pdfs).

## Lire et surligner un PDF

Dans le lecteur de PDF, appuyez sur **Surligner** en haut (l’icône de surligneur sur téléphone). Vous pouvez sélectionner des mots directement sur la page. Un PDF que vous avez déjà surligné dans Hydor s’ouvre avec **Surligner** activé : vos notes sont là quand vous revenez. **Fermer Surligner** vous ramène à la lecture.

- **Surligner des mots** : sélectionnez-les à la souris, ou, sur téléphone, appuyez longuement sur un mot et faites glisser les poignées. Une petite barre apparaît :
  - L’une de ses quatre couleurs (jaune, vert, bleu ou rose) les surligne.
  - **Note** les surligne et ouvre une note à rédiger.
  - **Demander** interroge un agent à leur sujet ([plus bas](#ask-about-a-part-of-a-pdf)).
  - **Copier** les copie, un mot coupé en fin de ligne étant reconstitué.
  - Une sélection passe d’une colonne d’un article à la suivante, dans l’ordre de lecture.
- **Surligner une figure ou une équation** : appuyez sur **Sélectionner une zone** et faites glisser un cadre autour ; sur ordinateur, maintenez Alt et faites glisser, sans utiliser le bouton. La même barre apparaît pour cette partie de la page, qui est conservée sous forme d’image.
  - **Copier** copie l’image, ou ses mots lorsque le navigateur ne permet pas de copier des images depuis une page.
- **Modifier un surlignage** : cliquez dessus pour afficher sa barre, afin de choisir une autre couleur, **Modifier la note**, **Demander**, **Copier** ou le supprimer (la corbeille, ou Suppr ; **Annuler** dans le message qui suit le rétablit). Poser le pointeur sur un surlignage affiche sa note, et un petit point signale ceux qui en ont une. Surligner à nouveau les mêmes mots en change la couleur.
- **Zoom** : pincez l’écran sur un téléphone ou une tablette ; sur un ordinateur, Ctrl avec la molette de la souris, ou Ctrl+= et Ctrl+−. Ouvrez **Affichage** à partir du pourcentage de zoom pour choisir **Ajuster à la page** ou **Ajuster à la largeur**. Ctrl+0 ajuste aussi à la largeur.
  - Les surlignages restent sur leurs mots, quelle que soit la taille.
  - Sur téléphone ou tablette, un double appui zoome à l’endroit touché, puis revient à la taille précédente.

Une page qui n’est qu’une image (un scan) n’a pas de mots à sélectionner : surlignez-en des parties avec **Sélectionner une zone**. Les mots qui courent de haut en bas ou de bas en haut sur une page (une page tournée de côté) ne peuvent pas non plus être sélectionnés. Les surlignages enregistrés dans un PDF par d’autres apps s’affichent sur ses pages, mais pas dans **Notes**.

### Vos notes

**Notes** liste vos surlignages à côté des pages (sous forme de feuille depuis le bas sur téléphone), page par page : les mots de chacun ou l’image de sa zone, sa note, que vous rédigez ou modifiez directement là, et sa couleur. Cliquez sur l’un d’eux pour aller à son emplacement sur la page ; la corbeille le supprime, et ✨ interroge un agent à son sujet.

L’app conserve vos surlignages et vos notes à côté du fichier, selon son chemin : le PDF lui-même ne change pas. Ils suivent quand vous renommez ou déplacez le fichier (ou son dossier) ici, et un fichier déplacé autrement (dans un terminal, par un agent) retrouve ses notes grâce à son contenu quand vous l’ouvrez.

Quand le fichier lui-même change (un article recomposé), chaque surlignage est retrouvé grâce à ses mots, y compris sur une autre page ; celui dont les mots n’y figurent plus reste où il était, avec la mention « Le fichier a changé, et ces mots n’y figurent plus ».

**Plus** (⋯) dans Notes propose :

- **Garder dans un projet** : vos surlignages et vos notes vont dans les [connaissances](/guide/projects#memory) d’un projet sous la forme d’un document portant le nom de l’article (« Sparse Retrieval with Learned Term Weights (notes).md », par exemple) : le titre de l’article, puis les mots de chaque surlignage (une ligne pour une zone) et votre note, page par page, afin que les sessions du projet les trouvent lorsqu’elles cherchent dans ses documents.
  - Le projet dont le dossier contient le PDF vient en premier.
  - Le document suit chaque modification que vous apportez aux notes ; **Ouvrir les connaissances du projet** l’y affiche, et **Ne plus les garder là** l’en retire.
- **Enregistrer dans le PDF** : écrit les surlignages dans le fichier comme les siens, chaque note devenant le commentaire de son surlignage, afin que d’autres apps PDF les affichent.
  - **Enregistrer une copie à côté** écrit « nom (surligné).pdf », qui conserve aussi vos notes ; **Remplacer le fichier** écrit par-dessus, son ancienne version allant dans la [Corbeille](#delete-and-put-back).
  - Enregistrer de nouveau y place les surlignages dans leur état du moment, à la place de ceux enregistrés auparavant.
  - Un fichier dont le propriétaire interdit les commentaires, ou un fichier certifié contre eux, ne peut pas les recevoir : ils restent à côté.
- **Tout copier** : les notes sous forme de texte, à coller ailleurs.

### Interroger un agent sur une partie d’un PDF

**Demander** dans la barre ouvre [Interroger un agent](#ask-an-agent-about-the-file) à côté du PDF (par-dessus sur un écran étroit) avec ce que vous avez choisi : les mots, ou une image de la zone, et sa page.

Choisissez un exemple (« Explique ce passage », « Que dit cette équation ? », « Comment cela se compare-t-il à mon approche ? », « Résume cette section ») ou écrivez votre propre question ; l’agent peut aussi lire tout le PDF. Pendant qu’une conversation sur le fichier est en cours, **Demander** place la partie dans sa zone de message, pour que vous posiez ensuite votre question à son sujet.

Les agents lisent aussi vos surlignages et vos notes d’un PDF lorsque vous le leur demandez (« résume mes surlignages de cet article »).

## Trouver un fichier par son nom

Appuyez sur Ctrl+P (⌘P sur un Mac) depuis n’importe quelle page. « Aller au fichier dans … » cherche par son nom dans le dossier ouvert dans Fichiers : saisissez quelques lettres du nom, dans l’ordre (`invq3` trouve `invoices/q3-report.xlsx`). Les fichiers dont le nom lui-même contient ce que vous avez saisi viennent en premier. Déplacez-vous avec ↑ et ↓, ouvrez avec Entrée ou d’un clic. La liste contient jusqu’à 60 fichiers, fichiers masqués compris.

La zone de recherche (Ctrl+K, ⌘K sur un Mac) trouve aussi des fichiers par leur nom, dans le même dossier, dès que vous saisissez deux lettres.

## Rechercher dans les fichiers

Pour rechercher dans les noms et le contenu des fichiers de tout un dossier, saisissez les mots dans **Filtrer** puis appuyez sur Entrée, ou allez à [Rechercher dans les fichiers](/search).

![Une recherche de « discount » dans un dossier : le fichier portant ce nom en premier, puis les lignes correspondantes de chaque fichier avec le mot mis en évidence](images/files-git-search.webp)

1. Saisissez ce que vous cherchez dans « Rechercher dans les noms et le texte des fichiers ». Les résultats arrivent au fil de la saisie.
2. Sous le champ, **Dans** indique où la recherche s’effectue : au départ, le dossier d’où vous venez. Cliquez dessus pour chercher ailleurs : le dossier d’un projet, un dossier épinglé, un dossier où des sessions ont travaillé, votre **Dossier personnel**, ou n’importe quel dossier que vous trouvez par son nom ou dont vous saisissez le chemin.
3. Affinez la recherche si vous le souhaitez :
   - **Tous les types de fichiers** permet de choisir le type : **Texte et notes**, **Code**, **Données et paramètres**, **Pages web** ou **Notebooks**. Vous pouvez aussi saisir des noms comme ceux-ci dans le même menu, séparés par des virgules (`*.md, *.py`) ; un `!` devant les exclut (`!dist/**`).
   - **Fichiers masqués inclus** cherche dans les fichiers et dossiers dont le nom commence par un point.
   - Dans le champ, **Respecter la casse** fait correspondre exactement les majuscules (sans cette option, une recherche en minuscules ignore la casse, et une recherche contenant une majuscule la respecte), et **Expression régulière** interprète ce que vous saisissez comme un motif (`colou?r`) plutôt que comme du texte simple.

Les résultats se présentent en deux parties :

- **Fichiers portant ce nom** : jusqu’à 30 fichiers dont le nom contient ce que vous avez saisi, chacun avec son dossier.
- **Dans les fichiers** : les lignes correspondantes, regroupées par fichier, chaque fichier avec son nombre de correspondances. Cliquez sur une ligne pour ouvrir le fichier à cette ligne, ou sur le nom d’un fichier pour l’ouvrir.

Le menu **Plus** (⋯) de chaque résultat propose **Afficher dans son dossier**, **Afficher dans le Finder**, **Afficher dans l’Explorateur de fichiers** ou **Afficher dans le dossier** (dans l’app de bureau), **Démarrer une session avec ce fichier**, **Ajouter à un projet** et le reste du menu d’un fichier.

La recherche figure dans l’adresse de la page, si bien que Retour et un rechargement la conservent. Elle ignore les fichiers que le `.gitignore` du dossier exclut et les fichiers de plus de 4 Mo. Elle s’arrête à 50 correspondances dans un fichier et 1 000 au total, ou après 15 secondes, et affiche les 30 premières lignes correspondantes de chaque fichier. Les PDF, documents Word et autres sont trouvés par leur nom, pas par le texte qu’ils contiennent ; pour que les agents puissent chercher à l’intérieur, ajoutez-les aux [connaissances](/guide/projects#shared-knowledge-documents-every-session-can-search).

## Exécuter un notebook Jupyter

Un notebook (`.ipynb`) s’ouvre comme un notebook : ses cellules, chacune avec sa sortie. La barre du haut contient le bouton du noyau, **Exécuter toutes les cellules**, **Interrompre (I, I)**, **Redémarrer le noyau (0, 0)**, **Effacer toutes les sorties**, **Voir le fichier du notebook (JSON)**, **Télécharger**, **Demander** (voir [Interroger un agent sur le fichier](#ask-an-agent-about-the-file)) et **Enregistrer**. Sur un téléphone, les moins utilisés se trouvent sous **Plus** : **Redémarrer le noyau**, **Redémarrer et tout exécuter**, **Effacer toutes les sorties**, **Voir le fichier (JSON)** et **Télécharger**.

![Un notebook : ses cellules avec leurs sorties, et la barre au-dessus avec le bouton du noyau, les boutons d’exécution et Enregistrer](images/files-git-notebook.webp)

Créez-en un avec **Nouveau** → **Nouveau notebook** dans un dossier (voir [Créer un fichier ou un dossier](/guide/files-git#make-a-file-or-folder)), ou demandez-en un à un agent : il écrit le notebook, l’exécute depuis le début pour que les sorties soient là, prépare un environnement pour l’exécuter si aucun ne convient, et vous le remet sous forme de carte qui l’ouvre ici.

### Choisir où le code s’exécute

Le bouton du noyau (un point et un nom, ou « Aucun noyau ») ouvre **Exécuter ce notebook avec** : les environnements Python de cet ordinateur. Il liste :

- les environnements virtuels nommés `.venv`, `venv` ou `env` dans le dossier du notebook ou dans les dossiers au-dessus ;
- les environnements conda ;
- le Python du système ;
- les noyaux Jupyter enregistrés ici (d’autres langages aussi).

Chacun affiche sa version, et celui que le notebook demande (ou un environnement virtuel à côté de lui) est marqué **suggéré**.

- Un environnement marqué « ipykernel requis » a un bouton **Installer** : il exécute `pip install ipykernel` dans cet environnement, après votre confirmation, et rien d’autre n’y change.
- Exécuter une cellule sans noyau démarre un noyau dans l’environnement suggéré. En cas d’échec, la liste s’ouvre pour que vous en choisissiez un autre.
- Quand un noyau tourne, le menu du bouton affiche son état (Démarrage, Inactif, En cours d’exécution, Redémarrage ou Arrêté), son heure de démarrage, ainsi que **Interrompre**, **Redémarrer** et **Arrêter**. Choisir un autre environnement demande d’abord confirmation, car les variables du noyau en cours sont perdues.

Les noyaux continuent de tourner après la fermeture du notebook, et même au redémarrage de l’app : rouvrez-le et les sorties de ce qui s’est exécuté entre-temps sont là. Arrêtez-en un depuis son menu, ou depuis la page [Système](/system), où les noyaux en cours sont listés.

### Écrire et exécuter des cellules

Une cellule est de type **Code**, **Texte** (Markdown) ou **Brute**. Cliquez sur une cellule de code pour la modifier, ou double-cliquez sur une cellule de texte. Pendant l’exécution d’une cellule, elle affiche `[*]` et un chronomètre ; ensuite, son numéro d’exécution, `[3]`.

- Placez le pointeur sur une cellule de code : un bouton d’exécution remplace son numéro (« Exécuter (Shift+Entrée) » : il exécute la cellule et passe à la suivante ; pendant l’exécution de la cellule, il interrompt le noyau).
  - Ses outils s’affichent dans le coin : **Modifier** (cellules de texte), le type de cellule, **Monter**, **Descendre**, **Ajouter une cellule en dessous**, **Supprimer la cellule** et **Plus d’options pour cette cellule** (⋯, le menu de la cellule, ci-dessous).
  - Sur un téléphone, touchez une cellule : ses outils s’affichent au-dessus, **Exécuter** compris.
- Sur un ordinateur, placer le pointeur entre deux cellules affiche **+ Code** et **+ Texte**. Les deux mêmes boutons se trouvent sous la dernière cellule.
- **Le menu de la cellule** : faites un clic droit sur une cellule (ou sur son ⋯ dans le coin, ce qui est la façon de l’ouvrir sur un téléphone). Il contient :
  - **Exécuter cette cellule**, **Exécuter tout ce qui est au-dessus**, **Exécuter celle-ci et les suivantes** et **Exécuter tout ce qui est en dessous** (seules les cellules de code s’exécutent) ;
  - **Couper**, **Copier**, **Coller en dessous**, **Coller au-dessus**, **Dupliquer**, **Scinder au curseur** (pendant que vous modifiez la cellule, avec le curseur là où elle doit être scindée) et **Fusionner avec la cellule suivante** ;
  - **Ajouter une cellule au-dessus** et **en dessous**, **Monter** et **bas** (Descendre), **Type de cellule**, **Effacer la sortie**, **Replier la sortie** ou **Afficher la sortie**, et **Supprimer la cellule** ;
  - chacune avec son raccourci.
  - Les cellules coupées, copiées et dupliquées gardent leurs sorties ; un collage peut se faire dans un autre notebook tant que l’app est ouverte. Scinder ou fusionner efface les sorties des cellules créées.
- **Plusieurs cellules à la fois** : Shift+↑ / Shift+↓ (ou Shift+clic) sélectionne les cellules entre votre point de départ et l’endroit où vous êtes, affichées teintées ; le menu, **Copier**, **Couper**, **Dupliquer**, **Fusionner** et D, D agissent alors sur toutes. Échap les relâche.
- **Replier une sortie** : les petites flèches près du numéro d’une cellule (ou **Replier la sortie** dans son menu) masquent sa sortie derrière « Sortie masquée » ; cliquez dessus pour l’afficher de nouveau. Cet état est conservé dans le fichier du notebook (comme le fait Jupyter), si bien que la sortie reste repliée quand vous le rouvrez.
- Quand le code demande une saisie (le `input()` de Python), un champ apparaît sous la cellule : « Saisissez, puis Entrée ». Les mots de passe restent masqués.
- Pendant que vous modifiez du code, Tab après un nom demande des complétions au noyau en cours.

Les sorties affichent du texte, des erreurs en couleur, des images et des graphiques, des tableaux, du HTML (dans un cadre isolé), du Markdown et des formules. « Les widgets interactifs ne s’exécutent pas ici », pas plus que les sorties JavaScript. Les barres de progression s’affichent dans leur dernier état, et le texte qu’une cellule imprime petit à petit s’affiche en un seul bloc, comme dans Jupyter.

### Raccourcis

Pendant que vous modifiez une cellule :

- Shift+Entrée : l’exécuter et passer à la cellule suivante (une nouvelle après la dernière).
- Ctrl+Entrée (⌘Entrée sur Mac) : l’exécuter et rester dessus.
- Alt+Entrée : l’exécuter et ajouter une cellule en dessous.
- Ctrl+Shift+Entrée : l’exécuter, ainsi que les cellules en dessous.
- Ctrl+Shift+- (⌘⇧-) : scinder la cellule au curseur.
- Échap : arrêter la modification.

Quand aucune cellule n’est en cours de modification :

- Entrée : modifier la cellule sélectionnée. ↑ / ↓ (ou K / J) : passer d’une cellule à l’autre. Shift+↑ / ↓ : en sélectionner plusieurs.
- A / B : ajouter une cellule au-dessus / en dessous. D, D : supprimer la cellule (ou les cellules sélectionnées). Z : rétablir les dernières cellules supprimées ; appuyez de nouveau pour celles d’avant.
- C / X : copier / couper la cellule (ou les cellules sélectionnées). V / Shift+V : coller en dessous / au-dessus. Shift+M : fusionner la cellule avec la suivante (ou les cellules sélectionnées ensemble). Ctrl+Shift+Entrée : exécuter cette cellule et celles en dessous.
- M, Y, R : passer la cellule en Texte, en Code ou en Brute.
- I, I : interrompre le noyau. 0, 0 : le redémarrer.

**Plus** (⋯) dans la barre au-dessus du notebook contient **Exécuter toutes les cellules**, **Exécuter tout ce qui est au-dessus**, **Exécuter celle-ci et les suivantes** et **Exécuter tout ce qui est en dessous** (ces trois derniers pour la cellule sélectionnée), **Redémarrer le noyau**, **Redémarrer et tout exécuter**, **Effacer toutes les sorties**, **Contour** et **Raccourcis clavier**.

**Contour** affiche les titres des cellules de texte (les lignes qui commencent par #) dans une liste à côté des cellules (une feuille sur un téléphone) : cliquez sur l’un d’eux pour aller à sa cellule. **Raccourcis clavier** liste toutes les touches.

Une cellule exécutée pendant que le noyau démarre encore attend qu’il soit prêt, puis s’exécute.

Ctrl+S (⌘S sur Mac) enregistre. Comme pour les autres fichiers, si le notebook change sur le disque alors que vous avez des modifications non enregistrées, une barre propose **Recharger (abandonner ma version)** ou **Écraser avec ma version**. **Voir le fichier du notebook (JSON)** affiche le fichier sous forme de texte dans l’éditeur ; **Ouvrir comme notebook** permet de revenir.

## Voir vos dépôts sur la page Git

Ouvrez **Git** dans la barre d’icônes ou allez sur [Git](/git). Cliquez sur le nom du dépôt dans la barre latérale pour voir vos dépôts, les plus récemment utilisés en premier.

- ceux dans lesquels vos sessions ont travaillé (le dossier d’une session, ou un fichier modifié par une session ; les emplacements temporaires comme `/tmp` sont exclus) ;
- ceux que vous avez ajoutés vous-même.

Saisissez un nom ou un dossier dans le champ de recherche pour filtrer la liste.

![La liste des dépôts, chacun avec sa branche et des repères pour les modifications et les commits à pousser, ainsi que le nom du dépôt ouvert, sa branche et ses onglets](images/files-git-repos.webp)

La première fois que vous ouvrez la page Git, une courte visite pensée pour les débutants avec Git vous guide. Elle se déclenche quand les astuces sont activées, après la visite de bienvenue.

Une carte en termes simples explique ce qu’est Git (des points de sauvegarde pour un dossier : les commits, dans un dépôt), puis chaque partie de la page s’illumine tour à tour avec sa propre carte : vos dépôts, **Modifications**, **Commit**, la conservation d’une copie en ligne (**Pousser** et **Tirer**), **Historique**, **Branches**, et le fait que vous pouvez simplement demander à un agent.

Avancez avec **Suivant** et **Retour** ; **Terminé** y met fin, et **Passer** ou Échap la ferme plus tôt. **Faire la visite** (le bouton en forme de boussole à côté du bouton d’actualisation) la relance à tout moment.

Chaque dépôt affiche son nom et sa branche, ainsi que de petits repères quand il y a quelque chose à faire :

- **● 3** : trois fichiers modifiés et pas encore enregistrés dans un commit.
- **↑ 2** : deux commits à pousser. **↓ 1** : un commit à tirer.
- **Fusion en cours** ou **Rebase en cours** : une fusion s’est arrêtée sur des fichiers en conflit (voir [Quand une fusion s’arrête sur des conflits](/guide/files-git#when-a-merge-stops-on-conflicts)).
- À droite, le temps écoulé depuis le dernier commit.

En haut de la page, **Récupérer les dépôts distants de tous les dépôts** (le nuage) demande à chaque dépôt distant ce qui est nouveau, et **Actualiser** relit la liste.

Choisissez un dépôt. Le bouton sous son nom permet de changer de branche. La barre latérale indique où en est votre branche par rapport au dépôt distant et regroupe **Synchroniser**, le menu ⋯, les fichiers modifiés et le message de commit. Ces éléments restent en place quand vous passez de **Modifications** à **Historique**, **Branches** ou **Remises**.

- Sur un ordinateur, le dépôt que vous avez utilisé en dernier s’ouvre quand vous arrivez sur la page.
- Dans une petite fenêtre ou sur téléphone, touchez la barre qui indique le dépôt et la branche pour ouvrir la barre latérale. Choisissez un fichier pour voir ses modifications ou fermez la barre latérale pour revenir.
- Sur téléphone, choisissez d’abord un dépôt dans la liste. La flèche de retour dans la barre latérale vous ramène à cette liste.

### Ajouter un dépôt

**Ajouter** en haut de la page propose deux façons de faire :

- **Ajouter un dossier de cet ordinateur** : saisissez ou choisissez le dossier d’un projet et cliquez sur **Ajouter**. Un dossier situé dans un dépôt ajoute ce dépôt. Un dossier que git ne suit pas encore peut devenir son propre dépôt : **Démarrer un dépôt ici** (le `git init` de git).
- **Cloner depuis un lien** : collez l’adresse d’un dépôt sur GitHub, GitLab ou un autre serveur git (`https://…`, `ssh://…` ou `git@host:owner/project`).
  - **Destination** suggère un dossier à part (dans `~/code` si vous en avez un) ; il ne doit pas exister encore, ou doit être vide.
  - **Cloner** montre l’avancement ; vous pouvez fermer la boîte de dialogue et l’opération continue. Le dépôt s’ouvre une fois terminé.

Ce que vous ajoutez reste dans la liste jusqu’à ce que vous le retiriez : ⋯ → **Retirer de la liste**. Son dossier reste tel quel.

## Synchroniser avec le dépôt distant

Le dépôt distant est l’endroit où le dépôt est partagé, par exemple GitHub. La ligne sous la branche indique où en est la vôtre : « 2 à pousser · 1 à tirer · récupéré il y a 5 min », **À jour**, **Pas encore sur le dépôt distant** ou **Aucun dépôt distant**.

![Synchroniser avec sa flèche pour le commit à pousser, et le menu derrière le bouton ⋯ : Récupérer, Tirer, Pousser, Ouvrir un terminal ici, Dépôts distants et Pousser les tags](images/files-git-sync.webp)

**Synchroniser** fait le nécessaire en un clic : il demande au dépôt distant ce qui est nouveau, intègre ces commits, puis envoie les vôtres. Ses flèches indiquent combien partent dans chaque sens (**Synchroniser ↑2 ↓1**). Une branche que le dépôt distant n’a pas encore affiche à la place **Publier la branche** : elle y met la branche et maintient ensuite les deux alignées.

Quand votre branche et celle du dépôt distant ont toutes deux évolué, Synchroniser ne change encore rien et demande comment les réunir :

- **Placer mes commits par-dessus** : vos commits passent après ceux du dépôt distant, comme si vous les aviez faits plus tard, si bien que l’historique reste une ligne droite (git appelle cela un rebase).
- **Fusionner** : un commit de fusion joint les deux lignes ; chaque commit reste tel quel.

Ensuite, Synchroniser envoie les vôtres. Si les deux côtés ont modifié les mêmes lignes, il s’arrête pour que vous les régliez (voir [Quand une fusion s’arrête sur des conflits](/guide/files-git#when-a-merge-stops-on-conflicts)). Si vos modifications non validées touchent des fichiers qui ont changé sur le dépôt distant, il vous le dit : faites-en d’abord un commit ou mettez-les de côté dans une remise.

```mermaid
flowchart TD
  A[Cliquer sur Synchroniser] --> B[Demander au dépôt distant ce qui est nouveau]
  B --> C{Les deux côtés ont-ils évolué ?}
  C -- Non --> D[Intégrer les nouveaux commits]
  C -- Oui --> E[Demander comment les réunir]
  E --> F[Placer mes commits par-dessus ou Fusionner]
  D --> G{Mêmes lignes modifiées des deux côtés ?}
  F --> G
  G -- Oui --> H[S’arrêter pour que vous régliez les fichiers]
  G -- Non --> I[Envoyer vos commits]
```

Le menu ⋯ propose les étapes une par une, et le reste :

- **Récupérer** demande au dépôt distant ce qui est nouveau sans rien changer ici. **Tirer** l’intègre (quand les deux côtés ont évolué, il pose la même question). **Pousser** envoie vos commits.
- **Ouvrir un terminal ici**, **Afficher dans Fichiers**, **Afficher dans le Finder**, **Afficher dans l’Explorateur de fichiers** ou **Afficher dans le dossier** (dans l’app de bureau) et **Copier le chemin**.
- **Dépôts distants** : les dépôts distants du dépôt et leurs adresses. Un dépôt qui n’en a pas indique **Aucun dépôt distant · En ajouter un** : collez une adresse et cliquez sur **Ajouter le dépôt distant** (il s’appelle origin), puis **Publier la branche**.
- **Pousser les tags**, quand le dépôt a des tags.

Quand quelque chose échoue, un encadré rouge explique ce qui s’est passé, en termes simples quand c’est possible, avec **Ce qu’a dit git** pour le message de git lui-même.

Le git de l’app ne demande jamais de mot de passe : pousser et tirer utilisent les clés SSH de cet ordinateur ou les identifiants git enregistrés, et le signalent quand ils ne fonctionnent pas sans invite.

## Commiter les modifications

**Modifications** liste tous les fichiers modifiés depuis le dernier commit, avec les lettres utilisées par la page Fichiers (voir [Ce que signifient les lettres à côté des fichiers](/guide/files-git#what-the-letters-beside-files-mean)), leur nom en gras suivi de leur dossier, et les lignes ajoutées et supprimées.

![L’onglet Modifications : chaque fichier modifié avec sa lettre et les lignes ajoutées et supprimées, la case qui l’inclut dans le commit, et en dessous le résumé, la description, Rédiger le message, Commit et Commiter et pousser](images/files-git-commit.webp)

Les flèches sous les différences permettent de passer d’un fichier à l’autre. Cliquez sur un fichier pour voir ses modifications à côté de la liste (sur un téléphone, sur une page à part). Quand la place le permet, **Unifié** et **Côte à côte** affichent les anciennes et les nouvelles lignes l’une sous l’autre ou l’une à côté de l’autre.

Tous les fichiers modifiés sont sélectionnés au départ. Les deux groupes indiquent les fichiers à inclure dans le prochain commit et ceux à laisser de côté. Cochez ou décochez un fichier, utilisez le bouton au-dessus des différences ou changez la sélection pour tout un groupe. Cette sélection laisse l’index Git intact jusqu’au commit.

- **Annuler cette partie**, en haut de chaque partie des modifications d’un fichier, remet uniquement ces lignes comme elles étaient dans le dernier commit (après une question).
- Le menu ⋯ d’un fichier :
  - **Ouvrir le fichier**, **Afficher dans Fichiers**, **Afficher dans le Finder**, **Afficher dans l’Explorateur de fichiers** ou **Afficher dans le dossier** (dans l’app de bureau).
  - **Annuler les modifications** (pour un nouveau fichier, **Supprimer le nouveau fichier** ; les deux demandent confirmation et sont irréversibles).
  - **L’ignorer** (un nouveau fichier) ou **Ne plus suivre et ignorer** (un fichier que git suit : le prochain commit le retire du dépôt, et il reste sur cet ordinateur). Les deux l’ajoutent à `.gitignore`.
- L’icône de boîte à côté du message de commit met toutes les modifications de côté dans une remise (voir [Mettre des modifications de côté avec une remise](/guide/files-git#put-changes-aside-with-a-stash)).

Pour commiter, en bas de la liste :

1. Écrivez un résumé de la modification, et une description si nécessaire. Ou cliquez sur **Rédiger le message** : le [modèle d’appoint](/settings?s=models&find=Helper%20model) lit les modifications que vous avez cochées et rédige les deux, dans le style des derniers commits du dépôt.
2. Cliquez sur **Commit**, ou sur **Commiter et pousser** pour l’envoyer tout de suite au serveur distant (cela publie la branche si le serveur distant ne l’a pas encore). Ctrl+Entrée commite aussi.

Seuls les fichiers cochés sont inclus, même si d’autres avaient été préparés ailleurs.

**Amender le dernier commit** s’affiche tant qu’aucun serveur distant n’a le dernier commit : cochez-le pour modifier ce commit au lieu d’en créer un nouveau. Son message se remplit pour que vous puissiez le modifier, les fichiers que vous cochez s’y ajoutent, et les boutons deviennent **Amender** et **Amender et pousser**.

Quand tout est commité, Modifications affiche **Rien à commiter** et montre le dernier commit : cliquez dessus pour l’ouvrir dans l’Historique.

## Quand une fusion s’arrête sur des conflits

Quand les deux côtés ont modifié les mêmes lignes (une synchronisation qui apporte des commits, la fusion d’une branche, l’inversion d’un commit), git s’arrête en cours de route, et le dépôt l’indique sous ses onglets : « La fusion de origin/main dans main s’est arrêtée : 1 fichier est en conflit ». Les fichiers en conflit y sont listés et marqués **C** dans Modifications ; cliquez sur l’un d’eux pour le voir.

Dans chacun de ces fichiers, git a placé les deux versions entre des marqueurs : `<<<<<<<` et la vôtre, `=======`, puis l’autre jusqu’à `>>>>>>>`. Ouvrez le fichier, gardez ce qui doit rester et supprimez les marqueurs. Un fichier apparaît comme réglé, avec une coche, dès qu’il ne reste plus de marqueurs. Ensuite :

- **Demander à un agent de les résoudre** ouvre la page de démarrage avec une consigne pour ce dépôt : un agent règle les fichiers, vérifie qu’ils fonctionnent toujours et vous dit ce qu’il a choisi. Rien ne démarre tant que vous ne l’envoyez pas.
- **Continuer**, une fois tous les fichiers réglés, termine ce qui s’était arrêté (le commit de la fusion, ou le reste de vos commits replacés par-dessus).
- **Arrêter la fusion** (ou **Arrêter le placement**, **Arrêter l’inversion**) remet tout comme avant le début de l’opération, après une question. Ce que vous avez modifié pour régler les fichiers est perdu.

D’ici là, la synchronisation et la zone de commit attendent : Continuer crée le commit.

## Parcourir l’historique

**Historique** liste les commits, du plus récent au plus ancien, avec à gauche un graphe montrant comment les branches se séparent et se rejoignent : chaque ligne est une branche et chaque point un commit ; un anneau est un commit que le serveur distant n’a pas encore. Des étiquettes indiquent les branches (les vôtres en contour), les branches du serveur distant (avec un nuage) et les tags de chaque commit, puis son message, son auteur et sa date.

![L’onglet Historique avec toutes les branches : le graphe à gauche, des étiquettes pour les branches et les tags, et à côté un commit ouvert avec son message, son auteur, son hash et les fichiers qu’il a modifiés](images/files-git-history.webp)

- **Cette branche** affiche l’historique qui mène à la branche sur laquelle vous êtes ; **Toutes les branches** affiche celui de toutes les branches, y compris celles du serveur distant.
- **Rechercher un commit** trouve des commits d’après des mots de leur message, le nom ou l’adresse de leur auteur, ou leur hash.
- **Trouver ce qui a cassé**, le bouton à côté, demande à un agent de trouver le commit qui a cassé quelque chose (voir [Trouver ce qui a cassé](#find-what-broke-it)).
- **Charger plus**, à la fin, affiche des commits plus anciens.

Cliquez sur un commit pour l’ouvrir à côté de la liste (sur un téléphone, sur une page à part) : son message complet, son auteur, sa date et son hash (cliquez sur le hash pour le copier), les branches et les tags qui le portent, et les fichiers qu’il a modifiés, chacun s’ouvrant sur son diff. Une fusion indique quels commits elle a réunis.

- **Expliquer** ouvre la page de démarrage avec une consigne qui demande à un agent d’expliquer le commit en termes simples.
- **Défaire ce commit** s’affiche sur le dernier commit tant qu’aucun serveur distant ne l’a : le commit disparaît, et ce qu’il a modifié retourne dans Modifications, prêt à être commité de nouveau.
- Le menu ⋯ propose aussi :
  - **Copier le hash**.
  - **Trouver ce qui a cassé** (à partir de ce commit, comme dernier point où cela fonctionnait).
  - **Nouvelle branche à partir d’ici** (une branche qui démarre à ce commit ; vous basculez dessus).
  - **Taguer ce commit** (un nom tel que `v1.2.0` et, si vous le souhaitez, un message ; **Pousser les tags** dans le menu ⋯ du dépôt envoie les tags au serveur distant).
  - **Inverser ce commit** : un nouveau commit qui annule ce que celui-ci a modifié, après une question. Le commit lui-même reste dans l’historique.

### Trouver ce qui a cassé

Quand quelque chose fonctionnait dans une version antérieure et est cassé maintenant, ouvrez le commit où cela fonctionnait pour la dernière fois et choisissez **Trouver ce qui a cassé** dans son menu ⋯, ou sélectionnez le bouton **Trouver ce qui a cassé** à côté de **Rechercher un commit**. Son formulaire demande :

- **Fonctionnait à** : ce commit (par son tag s’il en a un), ou sinon le dernier tag ; tout tag, toute branche ou tout commit convient, et le commit correspondant s’affiche en dessous.
- **Cassé à** : `HEAD` pour commencer.
- **Ce qui est cassé**, dans vos mots, et **Comment vérifier (facultatif)** : une commande qui échoue tant que c’est cassé.
- **Lancée par** : l’agent qui s’en charge.

**Début** ouvre une nouvelle session dans un worktree du dépôt, pour que votre propre copie reste telle quelle. Son agent écrit une vérification, l’essaie aux deux extrémités, exécute git bisect pour trouver le premier commit où cela a cassé, et explique ce qui, dans ce commit, a causé la panne et pourquoi, avec un correctif à suggérer. Voir [Trouver ce qui a cassé](/guide/engineering#find-what-broke-it).

## Travailler avec les branches

Cliquez sur le nom de la branche, sous celui du dépôt, pour basculer : les branches d’ici viennent en premier, de la plus récente à la plus ancienne, avec ↑↓ par rapport à leur branche sur le serveur distant, puis celles **Uniquement sur le serveur distant**. Tapez pour en chercher une ; un nom qui n’est pas encore une branche propose **Nouvelle branche « … » à partir d’ici**.

Si des modifications ne sont pas commitées, l’app demande d’abord : elles vous suivent, et si elles entrent en conflit avec cette branche, git refuse et rien ne change. Une branche qui n’existe que sur le serveur distant devient une branche locale qui la suit.

![L’onglet Branches : la branche sur laquelle vous êtes, les autres branches avec leurs marques et un bouton Basculer, et les branches du serveur distant sous Uniquement sur le serveur distant](images/files-git-branches.webp)

**Branches** affiche d’abord la branche sur laquelle vous êtes, puis les autres, chacune avec son dernier commit et des marques : **fusionnée** (son travail est déjà dans votre branche), **uniquement ici** (pas sur le serveur distant), **disparue du serveur distant**, et ↑↓ par rapport à sa branche sur le serveur distant. **Nouvelle branche** en crée une à partir de l’endroit où vous êtes et bascule dessus. Chaque branche a **Basculer** et un menu ⋯ :

- **Fusionner dans** *votre branche* : son travail rejoint le vôtre. Si les deux ont modifié les mêmes lignes, la fusion s’arrête pour que vous les régliez.
- **Comparer avec** *votre branche* : les commits que chacune a et que l’autre n’a pas. Cliquez sur l’un d’eux pour l’ouvrir.
- **Publier** met sur le serveur distant une branche qui n’existe qu’ici.
- **Renommer** : sa branche sur le serveur distant garde son nom.
- **Supprimer** : une branche fusionnée disparaît aussitôt, car rien n’est perdu. Pour une branche non fusionnée, la question liste les commits qu’aucune autre branche n’a, et **Supprimer quand même** la supprime avec eux.

Repliées sous **Uniquement sur le serveur distant** se trouvent les branches du serveur distant dont aucune n’existe ici : **Basculer sur** en crée une ici qui la suit, et bascule dessus.

## Mettre des modifications de côté avec une remise

Une remise met vos modifications non commitées de côté, pour que vous puissiez travailler sur autre chose et les récupérer plus tard. **Remiser les modifications** (dans l’onglet **Remises**, ou avec l’icône de boîte en haut de Modifications) demande ce que sont les modifications et s’il faut **Inclure aussi les nouveaux fichiers** ; les fichiers reviennent ensuite à leur état du dernier commit.

![L’onglet Remises : une remise avec son message, sa branche et son heure, et ce qu’elle contient, avec Appliquer et retirer, Postuler et la corbeille](images/files-git-stash.webp)

**Remises** les liste avec leur message, la branche sur laquelle elles ont été faites, leur date et le nombre de fichiers. Cliquez sur l’une d’elles pour voir ce qu’elle contient, fichier par fichier :

- **Appliquer et retirer** rapporte les modifications et retire la remise de la liste.
- **Postuler** les rapporte et garde la remise.
- La corbeille la supprime, après une question. Cette action est irréversible.

Si les modifications entrent en conflit avec le contenu actuel des fichiers, les fichiers concernés sont marqués **C** dans Modifications : réglez-les comme après une fusion, puis commitez.

## Ouvrir une pull request depuis une session

Une pull request demande aux personnes qui s’occupent d’un dépôt d’intégrer les modifications d’une branche. Vous pouvez en ouvrir une sur GitHub ou Gitea directement depuis la session qui a fait les modifications.

Ce qu’il faut :

- Un compte GitHub ou Gitea dans [Paramètres → App → Gestion de version](/settings?s=scm) pour le serveur où se trouve le dépôt (voir [Ajouter un compte GitHub ou Gitea](/guide/devices#add-a-github-or-gitea-account)).
- Le dossier de la session se trouve dans un dépôt git avec un serveur distant, sur une branche qui lui est propre. Une session qui travaille sur la branche principale elle-même ne peut pas en ouvrir une : démarrez la session dans un worktree (une copie séparée du dépôt sur une nouvelle branche), ou basculez d’abord sur une nouvelle branche.

Pour en ouvrir une :

1. Dans le menu de la session (⋯), choisissez **Dossier et code** → **Ouvrir une pull request**.
2. La boîte de dialogue affiche la branche et sa destination (`my-branch → main on owner/repo`), le nombre de commits et de fichiers qu’elle contient, et si la branche est poussée (« la branche sera poussée à l’ouverture » si ce n’est pas le cas).
3. S’il y a des modifications non commitées, cochez **Commiter d’abord les … modifications non commitées, avec le titre comme message** pour les inclure. Sinon elles restent à l’écart. (La case est cochée pour vous quand la branche n’a encore aucun commit.)
4. Écrivez un titre et une description (en Markdown), ou cliquez sur **Rédiger pour moi** : le [modèle d’appoint](/settings?s=models&find=Helper%20model) lit les commits, les modifications et la tâche confiée à la session, et écrit les deux. Il faut au moins un commit.
5. Cochez **Brouillon** pour l’ouvrir comme brouillon. (Gitea marque un brouillon avec « WIP: » avant le titre.)
6. Cliquez sur **Ouvrir la pull request**. L’app pousse la branche, ouvre la pull request, la lie à la session et l’ouvre dans un nouvel onglet.

Si la branche a déjà une pull request ouverte, la boîte de dialogue l’indique et propose **La lier à cette session**. Pour en lier une autre, cliquez sur **Lier une pull request existante…**, collez son adresse et cliquez sur **Lien**.

### Suivre une pull request

Une fois liée, le numéro de la pull request s’affiche à côté de la session dans la barre latérale et dans l’en-tête de la session, avec une icône pour son état (ouverte, brouillon, fusionnée ou fermée) et un point pour ses vérifications (les tests que le serveur exécute dessus : en cours, réussis ou échoués). L’app vérifie toutes les quelques minutes, et vous prévient quand elle est fusionnée ou que ses vérifications se terminent.

Cliquez sur le numéro dans l’en-tête (ou sur **Pull request #12** dans le menu de la session → **Dossier et code**) pour ouvrir sa boîte de dialogue :

- **Ouvrir sur GitHub** (ou Gitea).
- **Relire les modifications** : la page de relecture, ci-dessous.
- **Vérifier maintenant** : demande tout de suite son état et ses vérifications.
- **Dissocier** : la retire de la session (la pull request elle-même reste).

## Relire ce qu’une branche modifie

La page de relecture montre tout ce que la branche d’une session modifie depuis qu’elle a quitté sa branche de base, commité ou non, nouveaux fichiers compris. Ouvrez-la depuis le menu de la session (⋯) → **Dossier et code** → **Relire les modifications**, depuis la boîte de dialogue d’une pull request, ou depuis celle d’un worktree (**Examiner ses modifications**).

En haut : « Relecture : » et le titre de la session, la branche et sa base, le nombre de fichiers et combien sont « non commités », un lien vers la pull request s’il y en a une, et **Session** pour revenir.

Chaque fichier modifié affiche sa lettre d’état (A ajouté, M modifié, D supprimé, R renommé), son chemin, une étiquette « non commité » le cas échéant, les lignes ajoutées et supprimées, et ses modifications en dessous.

- Cochez **Vu** sur un fichier que vous avez lu : il se replie et compte dans « … sur … vus ». La marque dure jusqu’à ce que le fichier change de nouveau, et elle est conservée dans ce navigateur.
- Sur un grand écran, une liste des fichiers se trouve à gauche avec une barre de progression : cliquez sur un fichier pour y aller.
- **Guidez-moi** : le [modèle d’appoint](/settings?s=models&find=Helper%20model) lit les modifications et rédige un court résumé, un ordre facile à suivre (l’idée centrale d’abord, puis ce qui l’utilise, les tests et la documentation en dernier) et une note sur chaque fichier indiquant ce qui a changé et ce qu’il faut examiner de près.
  - Ensuite, **Ordre guidé** et **Par chemin** permettent de passer de cet ordre aux fichiers classés par nom.
  - Le guide est conservé pour exactement ces modifications : il est donc là la prochaine fois, tant que la branche ne change pas.
- **Recharger** relit les modifications.

Les nouveaux fichiers que git ne suit pas encore sont affichés lorsqu’il s’agit de petits fichiers texte. Les fichiers binaires indiquent « Fichier binaire : aucune modification de texte à afficher. »

## Utiliser le terminal

Cliquez sur **Système**, puis sur **Terminal**, ou accédez à [Terminal](/terminal) : de vrais shells sur cet ordinateur. Si aucun n’est ouvert, un shell démarre dans votre dossier personnel.

![La page Terminal avec deux onglets de shell et la sortie de commandes Git dans l’onglet sélectionné](images/files-git-terminal.webp)

Les onglets de terminal et leurs noms restent disponibles même si votre ordinateur n’utilise pas de paramètres régionaux UTF-8.

- Chaque terminal est un onglet, nommé d’après son dossier et le programme qui s’y exécute. **Nouveau terminal** (+) en ouvre un autre, également dans votre dossier personnel.
- Quand vous revenez à un onglet, vous retrouvez le dossier de travail du shell, son historique de commandes, sa sortie et la commande que vous aviez commencé à saisir. Si vous avez beaucoup d’onglets ouverts, faites défiler la barre d’onglets. **Nouveau terminal** reste accessible.
- Pour renommer un onglet, double-cliquez dessus ou placez le focus sur l’onglet et appuyez sur F2. Appuyez sur Entrée pour enregistrer le nom ou sur Échap pour annuler.
- Quand un onglet a le focus, utilisez les flèches gauche et droite pour changer d’onglet, Début (Home) et Fin (End) pour passer au premier ou au dernier, et Suppr (Delete) pour le fermer.
- ✕ ferme un terminal. Si un programme s’y exécute encore, l’app vous demande confirmation, car fermer le terminal met fin au shell et à tout ce qu’il exécute.
- Les liens de la sortie s’ouvrent dans un nouvel onglet. Un long lien qu’un programme a coupé sur plusieurs lignes, comme un lien de connexion, s’ouvre en entier depuis n’importe laquelle de ses lignes, et se copie en entier lorsque vous le sélectionnez en entier.

Les terminaux s’exécutent dans le propre serveur tmux privé de l’app : ils continuent donc de tourner quand vous quittez la page, la rechargez ou fermez le navigateur, et même après un redémarrage de l’app. Revenez, et vous les retrouvez comme vous les aviez laissés.

Les longs chemins du dossier de données conservent aussi une adresse privée de terminal pour retrouver les shells après un redémarrage du serveur. Une copie du dossier de données obtient son propre serveur de terminaux.

Pour en ouvrir un dans un autre dossier, lancez-le depuis ce dossier : sur la page Fichiers, le menu d’un dossier ou **Plus** (⋯) pour le dossier dans lequel vous êtes (**Ouvrir un terminal ici**), l’éditeur (**Terminal dans ce dossier**), un dépôt sur la page Git (**Ouvrir un terminal ici**), et le menu de la session → **Dossier et code** → **Ouvrir un terminal ici**.

### Le panneau du terminal

Sur un ordinateur, `` Ctrl+` `` (également sur Mac) affiche ou masque un panneau de terminal en bas de n’importe quelle page, avec les mêmes terminaux que la page Terminal. Faites glisser son bord supérieur pour l’agrandir ou le réduire, et cliquez sur **Masquer le panneau** pour le fermer. L’option **Afficher ou masquer le panneau du terminal** de la zone de recherche fait la même chose.

Les terminaux ouverts depuis d’autres pages apparaissent dans ce panneau. Un terminal que l’app ouvre pour vous permettre de vous connecter à un service (un serveur MCP, par exemple) agrandit le panneau jusqu’à ce que vous le redimensionniez ou le masquiez.

### Suggestions en gris

Pendant qu’un shell attend une commande, la suite la plus probable de ce que vous tapez s’affiche en gris après le curseur :

- → ou Fin la prend en entier ; Ctrl+→ (ou Alt+→) prend le mot suivant.
- Les suggestions viennent des commandes que vous avez déjà tapées (celles exécutées dans le même dossier d’abord, et les récentes et fréquentes avant les anciennes), de l’historique propre à votre shell et des commandes exécutées récemment par des agents.

Ctrl+Espace (également sur Mac), ou **Suggestions** dans la barre d’onglets, ouvre une liste plus complète :

- les commandes précédentes qui commencent par ce que vous avez tapé ;
- ce qui convient au mot que vous tapez : commandes et branches git, scripts du projet (`npm run …`), cibles make, hôtes SSH, dossiers et fichiers ;
- dès que vous avez tapé quelques lettres, **Écrire une commande pour « … »**, en bas.

↑ et ↓ permettent de choisir, Entrée ou un clic place la commande sur la ligne, et Échap ferme la liste. Rien ne s’exécute jamais tout seul : c’est vous qui appuyez sur Entrée dans le shell.

Les suggestions ne fonctionnent qu’à l’invite d’un shell, pas dans un programme comme un éditeur ou Python. Les commandes qui commencent par une espace, et celles qui semblent contenir un mot de passe ou une clé, ne sont pas mémorisées. Désactivez le texte en gris dans [Paramètres → App → Général → Suggestions du terminal](/settings?s=general&find=Terminal%20suggestions) ; la liste Ctrl+Espace fonctionne dans les deux cas.

### Demander une commande avec des mots

Tapez ce que vous voulez en langage courant à l’invite, par exemple `trouver les fichiers les plus gros ici`, appuyez sur Ctrl+Espace et choisissez **Écrire une commande pour « trouver les fichiers les plus gros ici »**. Le [modèle d’appoint](/settings?s=models&find=Helper%20model) écrit jusqu’à trois commandes adaptées à votre shell et à votre dossier, chacune avec une courte note expliquant ce qu’elle fait. Choisissez-en une pour la placer sur la ligne, lisez-la, puis appuyez vous-même sur Entrée pour l’exécuter.

### Sur un téléphone

La page Terminal ajoute une rangée de touches qui manquent aux téléphones : **Ctrl** et **Alt** (elles s’appliquent à la prochaine touche que vous tapez), **Suggestions**, ^C, ^D, ^Z, ^L, ^R, Échap, Tab, les flèches, `|`, `/`, `-`, `~`, Début et Fin. Il n’y a pas de panneau en bas sur un téléphone : les terminaux ouverts depuis d’autres pages s’ouvrent sur la page Terminal.

## Voir un serveur de développement avec Aperçu

Lorsque vous ou un agent exécutez ici le serveur de développement d’une app web (`npm run dev`, un serveur Python), Aperçu l’affiche, sur cet ordinateur ou sur tout autre appareil qui accède à l’app. Cliquez sur **Système**, puis sur **Aperçu**, ou accédez à [Aperçu](/preview).

![Aperçu : les apps web qui s’exécutent sur cet ordinateur à gauche, et l’une d’elles affichée en direct à droite, avec la barre d’adresse, les tailles d’écran et le bouton d’annotation au-dessus](images/files-git-preview.webp)

À gauche, **Apps web** liste les serveurs de cet ordinateur qui répondent par une page web : chacun avec le nom de son projet (celui de son package, sinon celui de son dossier), son port, le titre de la page, ce qui la sert quand l’app peut le déterminer (Vite, Next.js, Python…) et son dossier.

**Autres serveurs**, replié, liste le reste : API, bases de données et autres. **Un autre port** ouvre un serveur qui n’est pas listé. La liste s’actualise toutes les 5 secondes ; le bouton d’actualisation la lit immédiatement.

Cliquez sur une app web pour l’afficher à droite. Sur un ordinateur, la première s’affiche d’emblée ; sur un téléphone, elle occupe tout l’écran, avec **Tous les serveurs** pour revenir. Au-dessus :

- **Retour**, **Suivant** et **Recharger**, ainsi que la barre d’adresse avec le port et le chemin de la page. Elle suit les liens sur lesquels vous cliquez dans l’app ; tapez un autre chemin et appuyez sur Entrée pour y aller.
- **Ordinateur**, **Tablette** et **Téléphone** : l’app à la largeur de cet écran (390 pixels pour un téléphone), réduite pour tenir.
- **Annoter** (le bouton en forme de stylo) : sélectionnez des éléments de la page, dessinez des cadres, des flèches et des traits à main levée, et écrivez une note à côté de chacun.
  - **Envoyer à l’agent** démarre une session dans le dossier de l’app avec une image de la page portant vos annotations, ainsi que le sélecteur, le texte et le HTML de chaque élément choisi, et le fichier et la ligne dont il provient lorsque les source maps du serveur de développement l’indiquent.
  - Cette fonction est faite pour une page affichée en direct, pas sous forme d’image (voir [Annoter une page](/guide/web#mark-up-a-page)).
- **Plus** (⋯) : **Ouvrir dans un onglet séparé**, **Interroger un agent sur cet écran** (la page de démarrage s’ouvre avec une image de l’écran jointe, réglée pour travailler dans le dossier de l’app, et « À propos de cet écran de … » à compléter), **Enregistrer une image**, et **Afficher sous forme d’image** ou **Afficher en direct**.

### En direct ou sous forme d’images

Aperçu affiche un serveur de développement en direct via le port d’aperçu de l’app (8791, sauf si votre installation en a défini un autre), ce qui sépare le serveur de développement de l’app : votre connexion ne lui parvient jamais, et le rechargement à chaud fonctionne. Un navigateur n’affiche qu’un serveur à la fois : en afficher un autre déplace le port d’aperçu vers lui.

Lorsque votre navigateur n’atteint pas le port d’aperçu (par exemple si vous accédez à l’app via un tunnel ou un proxy avec un seul nom d’hôte), la page s’ouvre à la place dans un navigateur sur cet ordinateur, à la taille que vous avez choisie, et est diffusée en direct dans Aperçu : cliquez, saisissez, faites défiler et collez comme dans n’importe quelle page, et le rechargement à chaud s’y affiche aussi.

- Sur un téléphone, touchez et faites glisser ; **Saisir** sous la page fait apparaître le clavier, à côté de touches qui manquent aux téléphones (Tab, Entrée, Échap, les flèches).
- La page n’accède qu’à ce serveur de développement, pas aux autres serveurs de cet ordinateur.
- Quand vous revenez dans Aperçu, vous retrouvez la page là où vous l’aviez laissée ; après 15 minutes sans personne pour la regarder, elle se ferme, et se rouvre quand vous revenez.
- **Enregistrer une image** et **Interroger un agent sur cet écran** prennent la page telle qu’elle est à l’écran.

```mermaid
flowchart TD
  A[Choisir une app web dans Aperçu] --> B{Votre navigateur atteint-il le port d’aperçu ?}
  B -- Oui --> C[Le serveur de développement s’affiche en direct et le rechargement à chaud fonctionne]
  B -- Non --> D[Un navigateur sur cet ordinateur diffuse la page vers vous en direct]
```

Pour avoir la page elle-même dans votre navigateur plutôt que diffusée :

- derrière Cloudflare (un Cloudflare Tunnel, ou un nom que Cloudflare relaie vers Hydor en https), rien n’est à configurer : Aperçu affiche la page elle-même à votre nom Hydor sur le port 8443, que Cloudflare achemine aussi vers Hydor.
  - `PREVIEW_CF_PORT` choisit un autre des ports acheminés par Cloudflare (2053, 2083, 2087 et 2096), et `0` désactive cette fonction.
- sur le même réseau, ou via un VPN comme Tailscale ou WireGuard, ouvrez l’app à l’adresse propre de cet ordinateur : le port fonctionne directement ;
- derrière un tunnel ou un proxy, donnez au port d’aperçu un nom d’hôte distinct (preview.example.com → localhost:8791) et démarrez l’app avec `PREVIEW_ORIGIN` défini sur ce nom.

**Afficher sous forme d’image** dans **Plus** (⋯) affiche à la place des images fixes prises sur cet ordinateur ; **Recharger** en prend alors une nouvelle.

La diffusion et les images nécessitent un Chromium sur cet ordinateur : celui qu’utilise le navigateur ([Paramètres → Capacités → Navigateur](/settings?s=browser) peut en télécharger un). « Les aperçus sont désactivés » signifie que l’app a été démarrée avec `PREVIEW_PORT=0`. Aperçu n’existe que pour la machine sur laquelle vous avez ouvert l’app, pas pour les autres machines vers lesquelles vous basculez.

## Examiner les modifications d’un agent sur une app web

Lorsqu’un agent modifie l’apparence ou le fonctionnement d’une app web (un site ou une app avec un serveur de développement, ou des fichiers HTML), il vous présente des captures d’écran à examiner : avant sa première modification, une image de chaque écran qu’il va modifier, et une fois terminé, les mêmes écrans à nouveau. Il démarre d’abord le serveur de développement de l’app s’il n’est pas en cours d’exécution.

Un agent qui dispose de captures d’écran sous forme de fichiers (il les a prises avec un script, dans un autre navigateur, ou on les lui a fournies) les présente de la même manière, dans une seule carte plutôt que dans des images collées dans sa réponse. Cela ne nécessite aucun Chromium sur cet ordinateur, et fonctionne aussi dans une [session confidentielle](/guide/sessions#keep-a-session-confidential).

- Les captures d’écran d’une même réponse s’affichent ensemble, dans une seule carte de petites images, une par écran.
  - L’agent peut regrouper les écrans sous des titres de son choix (« Ajout d’un serveur », « Paramètres »).
  - Une carte **Avant** montre les écrans tels qu’ils étaient ; dans une carte **Avant et après**, la paire d’un écran est marquée **Avant → après**, son avant et son après séparés au milieu.
- Les autres versions d’un écran font partie de son image, ce ne sont pas des images supplémentaires :
  - Un symbole de téléphone indique un écran que l’agent a aussi pris à la taille d’un téléphone, et un symbole soleil-et-lune un écran qu’il a aussi pris dans les thèmes sombre et clair (lorsque seuls certains écrans ont les deux).
  - Lorsqu’une réponse contient plus d’écrans que n’en tient une rangée, la carte montre la première rangée avec **Tout afficher** en dessous (**En afficher moins** les replie).
- Cliquez sur une image pour l’examiner : sur un grand écran, elle s’ouvre à côté de la conversation, comme les pages ; dans une fenêtre plus étroite ou sur un téléphone, par-dessus l’app. Les flèches en haut permettent d’accéder aux autres écrans de la réponse. Si l’agent a écrit une note sur l’écran, elle s’affiche en haut.
- Les boutons ordinateur et téléphone permettent de passer d’une taille à l’autre, et les boutons lune et soleil d’un thème sombre à un thème clair, lorsque l’agent a pris les deux. **Les voir en grand** ouvre les images par-dessus l’app.
- Lorsque l’agent a fourni une image avant pour un écran, son avant et son après s’affichent l’un sur l’autre : faites glisser le curseur (ou appuyez sur ← et →) pour passer de l’un à l’autre, ou choisissez **Côte à côte**.
- Choisissez **Annoter** pour dessiner sur l’image **Après** dans la taille et le thème choisis, ou sur l’image seule. Pour annoter l’image **Avant**, ouvrez-la d’abord avec **Les voir en grand**.
  - Dessinez à main levée, ajoutez des flèches ou des cadres, ou annulez une annotation. Sur téléphone, pincez pour zoomer et faites glisser deux doigts pour vous déplacer.
  - Touchez un numéro pour modifier sa note ou **Global** pour commenter toute l’image. **Ajouter au message** place une copie annotée et vos commentaires dans le brouillon. Relisez-le avant de l’envoyer. L’original reste intact.
- **Semble correct** et **Modifier quelque chose** placent une ligne à propos de l’écran dans la zone de message, que vous complétez et envoyez.
- Sur un grand écran, l’après d’un écran s’ouvre de lui-même à côté de la conversation dès qu’il arrive.
- Une image après sans image avant s’affiche seule, avec « Aucune image avant à comparer » ; l’agent reçoit la consigne de prendre d’abord l’image avant la prochaine fois.

Vous pouvez aussi demander une capture d’écran à tout moment : « montre-moi la page des paramètres sur un téléphone », ou « dans le thème sombre » (un site qui suit le mode clair ou sombre de votre ordinateur s’affiche dans celui que vous nommez, et en clair sinon).

Une page qu’un agent a créée pour la conversation ou conservée dans un projet (une maquette, un rapport) est mise en image telle que l’app l’affiche, dans le thème sombre sauf si le thème clair est demandé, afin que l’agent voie ce qui se lirait mal avant vous.

Les images que l’app prend d’une app web sont prises sur cet ordinateur par un Chromium ([Paramètres → Capacités → Navigateur](/settings?s=browser)) ; celles qu’un agent présente à partir de fichiers sont copiées dans l’app. Dans les deux cas, elles sont conservées avec leur session : elles restent donc après que l’agent a rangé ses propres fichiers. Elles disparaissent quand la session est supprimée, et les plus anciennes sont supprimées en premier au-delà de 500 Mo au total.

## Surveiller cet ordinateur dans Moniteur

Cliquez sur **Système**, puis sur **Moniteur**, ou allez dans [Moniteur](/system/monitor). En haut figurent le nom de l’ordinateur et sa durée de fonctionnement. Si la fenêtre est assez large, vous y voyez aussi le système d’exploitation.

![Moniteur avec les mesures en temps réel, les six sections et les graphiques du processeur, de la mémoire, du réseau et du stockage](images/files-git-monitor.webp)

Les petits graphiques couvrent les deux dernières minutes. Cliquez sur une mesure pour en voir le détail.

- **CPU** indique l’utilisation du processeur et les charges moyennes. **Mémoire** indique la quantité de RAM utilisée sur le total.
- **GPU × n** indique l’utilisation moyenne des GPU NVIDIA et la mémoire graphique utilisée, si l’ordinateur en est équipé.
- **Réseau** indique le volume de données reçues et envoyées par seconde. **Stockage** indique le volume de données lues et écrites par seconde.

Utilisez la barre sous les mesures pour naviguer entre les six sections. Elle reste visible quand vous faites défiler la page.

- **Graphiques** s’ouvre en premier et montre l’activité du processeur, de la mémoire, du réseau et du stockage. Vous pouvez consulter la charge de chaque cœur, la température du processeur si elle est connue, la RAM utilisée et disponible, le cache, les tampons et l’espace d’échange. Choisissez **Détails** sur le graphique du réseau ou du stockage pour en savoir plus.
- **Sessions** indique sous Linux et sur Mac le nombre de programmes de chaque session active et leur consommation de CPU et de mémoire. Les sessions qui utilisent le plus de mémoire figurent en tête. Cliquez sur le nom d’une session pour l’ouvrir.
  - Cliquez sur les limites en haut pour les modifier, même si aucune session n’est active ([Limiter chaque session](/guide/app#limit-each-session)).
- **Processus** affiche jusqu’à 12 programmes parmi ceux qui utilisent le plus de **CPU** ou de **Mémoire**. Choisissez **GPU** si cette option est disponible pour trier par utilisation de la mémoire graphique (VRAM).
  - Recherchez un processus par nom, commande, utilisateur ou identifiant de processus (PID). La recherche porte sur l’ensemble de ces listes et classe les résultats selon la ressource choisie.
  - Cliquez sur le nom d’un processus pour voir sa commande, son PID et son utilisateur. Cliquez à nouveau pour masquer les détails. Vous pouvez aussi survoler une ligne pour voir la commande.
- **Réseau** montre l’évolution des débits de téléchargement et d’envoi et les débits actuels de chaque interface réseau.
- **Stockage** montre l’évolution des vitesses de lecture et d’écriture ainsi que le système de fichiers, la capacité et l’espace occupé et libre de chaque disque.
- **Matériel** indique le modèle du processeur, le nombre de threads, le système d’exploitation, le noyau et la mémoire graphique si elle est disponible.
  - **Capteurs** affiche les températures, y compris celles des GPU. Les valeurs à partir de 85 °C apparaissent en rouge.
  - Chaque **GPU** a son graphique d’utilisation. Vous voyez aussi la mémoire utilisée et la puissance consommée avec leurs limites, la température, la vitesse du ventilateur, l’état de performance et la fréquence d’horloge.

**Graphiques** et **Sessions** affichent aussi les **Noyaux de notebook** en cours d’exécution avec leur environnement, leur état et leur consommation de mémoire. Cliquez sur le nom d’un notebook pour l’ouvrir. Dans l’app de bureau, utilisez **Afficher dans le Finder**, **Afficher dans l’Explorateur de fichiers** ou **Afficher dans le dossier** pour le localiser. Pour mettre fin à l’exécution d’un noyau, choisissez **Arrêter**.

Tant que la page est ouverte, les graphiques se mettent à jour toutes les 2 secondes et montrent jusqu’à 10 minutes d’historique.

## Demander à un agent

- « Compare les deux fichiers joints et liste les différences sans modifier les fichiers. »
- « Dans le fichier que j’ai ouvert, ajoute au-dessus de chaque fonction un commentaire disant ce qu’elle fait. »
- « Partage mon dossier ~/Documents/Thesis avec toute personne disposant du lien, en lecture seule, pendant une semaine. »
- « Qui a accès au fichier notes.md que j’ai ouvert ? »
- « Copie les PDF de cette semaine de ~/Downloads dans mon projet Impôts 2026. »
- « Déplace le suivi de lectures de mon projet Thèse dans son dossier de notes. »
- « Comment lire un PDF page par page ? »
- « Remplis ~/Downloads/rental-application.pdf avec mes informations, et demande-moi tout ce que tu ne sais pas. »
- « Résume mes passages surlignés et mes notes dans ~/Papers/sparse-retrieval.pdf, avec le numéro de page du PDF pour chaque point. »
- « Parmi mes notes sur l’article que j’ai ouvert, lesquelles contredisent ce que dit l’article ? »
- « Garde mes notes sur ~/Papers/attention.pdf dans mon projet Thèse. »
- « Surligne en vert chaque phrase de ~/Papers/sparse-retrieval.pdf qui énonce un résultat, avec une note indiquant de quelle expérience il provient. »
- « Fusionne les PDF de ~/Documents/Scans en un seul fichier, la couverture en premier, et remets d’aplomb les pages couchées. »
- « Quels fichiers de ~/code/shop mentionnent le paiement, et que fait chacun avec ? »
- « Ajoute à ~/Documents/people.csv une colonne avec la part de chaque personne dans le total. »
- « Combien de commandes de ~/data/orders.parquet n’ont aucune remise, et qu’ont-elles en commun ? »
- « Parcours ~/data/events.jsonl et dis-moi pourquoi les erreurs ont augmenté vendredi. »
- « Crée dans ~/code/ml un notebook qui entraîne un petit classificateur d’images, exécute-le, et prépare un environnement dans lequel je pourrai l’exécuter. »
- « Ouvre une pull request pour la branche de cette session, avec un titre et une description rédigés à partir des commits. »
- « Associe https://github.com/acme/site/pull/42 à cette session. »
- « Les vérifications de la pull request de cette session sont-elles déjà passées ? »
- « Rédige un guide de lecture pour ce que change cette branche. »
- « Résous les conflits de fusion dans ~/code/shop-api : garde l’intention de chaque côté, puis dis-moi ce que tu as choisi. »
- « Comment examiner chaque modification dans ~/code/shop-api et laisser les fichiers de test en dehors du prochain commit ? »
- « La recherche est devenue lente après la v2.3 dans ~/code/shop-api : trouve le commit qui l’a ralentie. »
- « Quels serveurs de développement tournent actuellement sur cet ordinateur ? »
- « Agrandis le bouton de la page de paiement, et montre-moi l’avant et l’après sur un téléphone, avec le thème sombre. »
- « Exécute les tests Playwright qui prennent des captures d’écran de chaque page, puis montre-les-moi sous un titre pour chaque partie de l’app, avec celles du téléphone à côté de celles de l’ordinateur. »
- « Comment voir quelle session utilise le plus de mémoire ? Comment retrouver un processus par son PID dans le Moniteur ? »
- “Comment dessiner sur cette capture et vous envoyer les changements ?”

Les panneaux de Navigateur et Fichiers s’ouvrent sans glissement lorsque l’app est masquée, afin d’être prêts à votre retour. Votre choix d’animation reste appliqué au premier plan.

- Pourquoi le panneau Demander s’ouvre-t-il sans animation quand je reviens dans l’app ?
