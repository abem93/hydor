# Pages, documents et images

Les agents peuvent répondre avec une page plutôt qu’avec du texte brut : un rapport, un graphique, un tableau pour comparer des options, ou un petit outil comme un suivi ou une liste de contrôle. Ils créent aussi des diapositives, des documents, des feuilles de calcul, des documents LaTeX, des notebooks et des diagrammes que vous modifiez comme dans PowerPoint, Word, Excel, Overleaf, Jupyter ou draw.io.

Ce que vous gardez va dans les fichiers de son projet (les détails du projet → **Fichiers**), avec vos images, vidéos, sons et pages web conservés. Cette rubrique explique comment regarder une page pendant sa rédaction, la modifier et la garder, les images, les vidéos et les sons, créer les vôtres, les designs, les diagrammes, les tableaux de bord, les diapositives, l’exportation, la demande de modifications à un agent et la publication.

![L’onglet Fichiers d’un projet sur sa page : ses documents, ses présentations et ses images sous forme de vignettes parmi les fichiers du dossier](images/library.webp)

## Des pages dans la conversation

Quand une image en dit plus que des mots, un agent affiche une page : un rapport, un graphique, un tableau, un diagramme, une maquette, ou des options à choisir. N’importe quel agent de l’app peut le faire ; demandez-le simplement (« montre-moi ça sous forme de graphique », « compare les trois ordinateurs portables dans un tableau »). Un graphique, un diagramme ou une image isolé arrive en général directement dans la réponse (voir [Maths, diagrammes, figures et images dans les réponses](/guide/sessions#maths-diagrams-figures-and-pictures-in-replies)).

Sur un grand écran, la page s’ouvre à côté de la conversation dès que l’agent commence à l’écrire (voir [Regarder une page pendant sa rédaction](#watch-a-page-as-it-is-written)), et la conversation en garde une petite carte : son titre, sa nature (« Une page · 24 Ko », « Dans les fichiers de Thesis · version 2 ») et **Ouvrir**, ou **À côté** pour celle qui y est affichée. Cliquez sur une carte pour afficher sa page à côté de la conversation.

Quand un tour crée ou modifie plusieurs pages ou documents, aucun ne s’ouvre tout seul : chacun attend derrière sa carte.

Dans une fenêtre plus étroite, sur un téléphone, ou lorsque le panneau à côté de la conversation est fermé, la page s’affiche dans la réponse, aussi large que la conversation, et s’agrandit selon son contenu. Une page haute s’arrête à la moitié de la hauteur de la fenêtre, afin que la conversation autour reste visible, et affiche **Voir toute la page** sur son bord inférieur (les diapositives s’affichent toujours en entier). La barre au-dessus de la page contient :

- le titre de la page ;
- **Garder** : garde la page dans les fichiers d’un projet (voir [Garder une page](#keep-a-page)) ;
- **Modifier** (le crayon) : l’ouvre pour la modifier (voir [Modifier une page vous-même](#change-a-page-yourself)) ;
- **Enregistrer en tant que fichier** (l’icône de téléchargement) : enregistre la page sous forme de fichier `.html` que vous pouvez ouvrir dans n’importe quel navigateur, avec son apparence toute prête ;
- **Plein écran** (l’icône d’agrandissement) : ouvre la page par-dessus l’app. Appuyez sur Échap, touchez le bouton de fermeture (✕) ou cliquez à côté pour la fermer.

Une page s’exécute dans un cadre à part, isolé de l’app : elle ne peut pas accéder à l’app, à vos fichiers ni à votre connexion. Elle peut charger depuis le web des bibliothèques de graphiques et d’autres bibliothèques.

Les images qu’un agent crée pour une page (une image, un dessin, un tracé, une photo libre de droits) sont placées dans la page elle-même, réduites quand cet ordinateur le permet (une page peut peser jusqu’à 2 Mo en tout), de sorte qu’elles s’affichent partout où la page s’ouvre.

Une vidéo de votre appareil, une vidéo que vous avez gardée ou créée avec l’IA est conservée par l’app et lue dans la page partout où elle s’ouvre (à sa propre adresse, et aussi une fois publiée) ; une page affiche aussi les vidéos YouTube et Vimeo à partir de leur adresse.

Les pages s’intègrent à l’app : les agents les créent dans son thème, clair ou sombre comme l’app, avec les couleurs de votre thème (les vôtres aussi) et la police de l’app, et une page ouverte change avec elles quand vous passez d’un thème à l’autre. Une page écrite avec des aspects clair et sombre distincts affiche celui dans lequel se trouve l’app, quel que soit le réglage de votre appareil.

Demandez un autre aspect quand vous en voulez un : « aux couleurs de notre marque », « une page sombre avec des accents néon ».

Les diapositives qu’un agent crée s’affichent dans la conversation sous forme de diaporama : cliquez sur la diapositive ou sur ses flèches pour avancer, sur le bouton en grille pour voir toutes les diapositives, et sur le bouton plein écran pour la présenter ([Diapositives](#slides)).

Si vous partagez la session avec un lien en lecture seule, la personne voit aussi ses pages, mais ne peut ni les garder ni les modifier, et ce qu’elle y choisit ne va nulle part ([Partager un lien en lecture seule](/guide/sessions#share-a-read-only-link)).

## Regarder une page pendant sa rédaction

Pendant qu’un agent écrit une page, vous la voyez se construire : les titres, puis le texte, les tableaux et les cartes, au fur et à mesure. Tant qu’elle n’a rien à montrer (les styles d’une page viennent souvent en premier), la marque de l’app et « Rédaction de la page… » prennent sa place. Sur un grand écran (1 100 pixels ou plus), elle s’ouvre toute seule dans un panneau à côté de la conversation, pour la session affichée.

La ligne du haut du panneau indique **Écriture** avec la quantité reçue jusqu’ici ; le bouton de code à côté affiche à la place le HTML de la page à mesure qu’il arrive, et le bouton en forme d’œil revient à la page. Dans une fenêtre plus étroite, ou sur un téléphone, la page se construit dans sa carte dans la conversation. Ses scripts attendent que la page soit complète, puis elle s’exécute.

Le panneau s’ouvre aussi pour un fichier HTML qu’un agent écrit d’un seul coup (le `index.html` d’un site statique, par exemple), avec ses images et ses styles venant du dossier du fichier.

Un document, des diapositives, une feuille de calcul ou un document LaTeX se construit de la même façon pendant que l’agent l’écrit, dans le panneau (dans son propre éditeur) et, si vous l’avez ouvert sur sa propre page, là aussi ; sur un téléphone ou dans une fenêtre étroite, **Ouvrir** sur sa ligne dans la conversation l’affiche par-dessus tout.

Sous son titre, « Un agent rédige une nouvelle version » et un point indiquent que cela se produit ; pendant ce temps, il est en lecture seule (sa barre d’outils est grisée) et le curseur de l’agent, avec un petit drapeau **Agent**, montre où arrivent ses mots, gardé en vue sauf si vous faites défiler ailleurs.

Un long document réécrit reste tel quel et seul ce qui change bouge : les nouveaux mots remplacent les anciens à mesure qu’ils arrivent.

Dans des diapositives, la diapositive en cours d’écriture est affichée, avec un cadre autour de la partie écrite ; dans une feuille de calcul, la cellule en cours d’écriture est encadrée et ses formules sont calculées au fur et à mesure ; la source d’un document LaTeX se construit, et ses pages sont composées une fois qu’il est enregistré.

Quand l’enregistrement de l’agent est terminé, sa version prend la place de ce que vous regardiez ; s’il échoue ou si vous l’arrêtez, la page reste comme elle était. Vos modifications non enregistrées sont laissées telles quelles : une note indique qu’un agent rédige une nouvelle version, et elles restent à vous tant que vous ne les enregistrez pas.

Si vous êtes en train de saisir du texte quand cela commence (le texte d’une diapositive, une cellule, un commentaire), la version de l’agent attend que vous ayez fini, et ce que vous avez saisi compte comme une modification de votre part. Un agent qui travaille par étapes (une section, quelques diapositives ou quelques cellules à la fois) montre ici chaque étape à mesure qu’elle arrive.

Un document que l’agent crée sous forme de fichier s’ouvre aussi dans le panneau : un fichier Markdown, un fichier Word, Excel ou PowerPoint, un PDF, un fichier LaTeX, un tableau CSV ou TSV, un notebook ou un e-book, que l’agent l’ait écrit, qu’une de ses commandes l’ait créé ou qu’il vous l’ait remis.

Un fichier Markdown, LaTeX, CSV ou TSV que l’agent écrit d’un seul coup s’affiche à mesure que son texte arrive (le Markdown tel qu’il apparaîtra), sous **Écriture** et la quantité reçue jusqu’ici ; tout autre fichier s’affiche une fois qu’il est là.

À partir de là, le panneau affiche le fichier comme le fait la fenêtre de fichier, pour le lire, le modifier et l’enregistrer ([Prévisualiser un document dans la visionneuse de fichiers](/guide/documents-voice#preview-a-document-in-the-file-viewer)), et prend en compte chaque modification que l’agent y apporte dès qu’elle arrive. Un document existant sous plusieurs formes compte pour un seul : le `report.md` écrit par un agent et le `report.pdf` qu’il en a tiré, ou un document que l’app conserve et le PDF qui en est exporté.

Le panneau garde ce que vous avez regardé ; seul un fichier cède la place à une autre forme de lui-même que l’agent remet.

Demandez à l’agent de modifier une page ou un document ouvert, à côté de la conversation ou en plein écran, et vous voyez la modification se faire là, pendant ce tour ou un tour ultérieur, que les documents s’ouvrent ou non tout seuls :

- Un document, des diapositives, une feuille de calcul, un document LaTeX ou un diagramme que l’app conserve affiche sa nouvelle version à mesure qu’elle arrive, comme ci-dessus.
- Une page affichée ou enregistrée de nouveau montre sa nouvelle version pendant son écriture, à la place de l’ancienne.
- Dans un fichier Markdown, chaque modification s’affiche sur place pendant que l’agent l’écrit : la partie modifiée est éclairée à la couleur de l’agent avec son drapeau **Agent** (d’abord un cadre en pointillés autour des mots qu’il s’apprête à modifier), gardée en vue sauf si vous faites défiler ailleurs, et la lumière s’estompe une fois la modification dans le fichier.
  - La ligne du haut du fichier indique **Modification en cours** pendant ce temps. Une modification qui arrive d’un seul coup (d’un agent qui remet ses modifications en bloc, ou d’une commande) est éclairée un instant là où elle a été appliquée, sans le drapeau.
- Dans un fichier LaTeX, la source montre chaque modification pendant son écriture, avec le curseur de l’agent ; dans un fichier HTML, c’est la page qui la montre.
- Un fichier Word ou Excel, ou un tableau CSV, que l’agent modifie avec ses commandes affiche chaque modification une fois qu’elle est faite, là où vous lisiez.

Vos modifications non enregistrées sont laissées telles quelles. Un fichier ouvert dans la fenêtre par-dessus la conversation (**Ouvrir** sur sa carte) affiche de la même façon les modifications de l’agent.

Le panneau s’ouvre tout seul pour une seule page ou un seul document à la fois : le premier qu’un tour crée ou modifie, que vous l’ayez demandé ou que l’agent l’ait créé de lui-même.

Si l’agent en crée ou en modifie un deuxième dans le même tour, le panneau revient à ce qu’il affichait avant (ou se ferme), et plus rien ne s’ouvre tout seul pendant ce tour : chaque page et chaque document a sa carte dans la conversation, qui l’ouvre à côté.

Une page portant le même titre qu’une page déjà créée pendant le tour est cette même page, et non une seconde : un agent qui écrit une maquette dans un fichier HTML pour la vérifier, puis vous la montre, a créé une seule page, et le panneau passe à celle qu’il affiche.

Un panneau que vous fermez reste fermé jusqu’à la fin du tour, et ce qu’il affichait ne s’ouvre plus tout seul, pendant ce tour comme pendant un tour ultérieur, tant que l’agent n’a pas recommencé à l’écrire ou à la modifier. Un panneau qui contient des modifications de vous non enregistrées est laissé tel quel.

```mermaid
flowchart TD
  A[Un agent commence à écrire une page ou un document] --> B{Fenêtre de 1 100 pixels ou plus et panneau non fermé ?}
  B -- non --> C[Il se construit dans sa carte dans la conversation]
  B -- oui --> D{Le premier de ce tour ?}
  D -- oui --> E[Il s’ouvre à côté de la conversation pendant son écriture]
  D -- non --> F[Sa carte attend que vous l’ouvriez à côté]
  E --> G[Un deuxième dans le même tour : le panneau revient à ce qu’il affichait avant]
  G --> F
```

- Faites glisser le bord gauche du panneau pour l’élargir ou le rétrécir ; l’app mémorise la largeur sur cet appareil.
- Quand une conversation comporte plusieurs pages, cliquez sur le titre de la page dans le panneau pour passer à une autre.
- **Plein écran** (l’icône en flèches, à gauche de **Plus**) affiche la page ou le document par-dessus toute l’app ; **Afficher à côté de la conversation**, à sa place ici, la remet. Il s’ouvre à nouveau là où il va, donc vos modifications non enregistrées sont d’abord enregistrées quand vous le demandez (pour un fichier, on vous demande avant de les abandonner).
- **Plus** (⋯) dans le panneau propose **Ouvrir sur sa propre page** (une page enregistrée), **Afficher dans Fichiers** (un fichier HTML), **Afficher dans le Finder**, **Afficher dans l’Explorateur de fichiers** ou **Afficher dans le dossier** (dans l’app de bureau ; voir [Travailler avec des fichiers et des dossiers](/guide/files-git#work-with-files-and-folders))
  - **Enregistrer en tant que fichier** (ou, pour une page enregistrée ou des diapositives, **Télécharger au format** PDF, document Word, fichier PowerPoint ou page web)
  - **Ouvrir les documents ici au fur et à mesure de leur rédaction** : désactivez-le, et les pages et documents attendent que vous les ouvriez depuis leurs cartes.
  - Pour un fichier, **Plus** propose **Ouvrir dans Fichiers**, le même interrupteur, **Démarrer une session avec ce fichier**, l’ajout à un projet, **Garder une copie** et **Copier le chemin**.
- Les diapositives s’ouvrent dans le panneau, dans l’éditeur de diapositives ([Modifier des diapositives](#edit-slides)).
- ✕ ferme le panneau. **Détails** dans l’en-tête de la session ouvre à sa place les détails de la session.

## Modifier une page vous-même

Toute page qu’un agent affiche ou enregistre, toute page que vous avez gardée et tout fichier HTML qu’un agent écrit peuvent être modifiés, de trois façons. Choisissez-en une avec les boutons en haut de la page (dans le panneau à côté de la conversation, ce sont des icônes : l’œil, le crayon et le signe de code) :

![Une page ouverte en mode Modifier : un tableau sélectionné, avec sa barre au-dessus et l’onglet Part à droite](images/library-edit.webp)

- **Utiliser** : la page elle-même, en fonctionnement : saisissez dans ses champs, cochez ses cases, choisissez ses options.
- **Modifier** : modifiez-la en cliquant dessus. Ses scripts sont suspendus pendant ce temps, si bien que la page reste immobile.
- **Code** : son HTML, avec la page à côté (en dessous dans un panneau étroit) qui montre vos modifications un instant après votre saisie.

À côté, les boutons d’écran affichent la page comme sur un **Ordinateur**, une **Tablette** ou un **Téléphone** (dans le panneau et dans une fenêtre étroite, un seul bouton avec un menu), et le champ **Largeur** lui donne la largeur que vous saisissez, de 240 à 3 000 pixels.

Le bouton de zoom (**Ajuster**, ou **50 %** à **200 %**) agrandit ou réduit la page pour la regarder : **Ajuster** en affiche autant que la place le permet, et, si on zoome au-delà de la place disponible, la page défile latéralement. Dans **Modifier**, Ctrl+molette sur la page, Ctrl+= et Ctrl+- zooment et dézooment, et Ctrl+0 revient à **Ajuster**.

Une page s’ouvre aussi large que la place le permet ; la largeur d’une tablette ou d’un téléphone, une largeur de votre choix et le zoom restent tant que la page est ouverte. Dans **Modifier**, ce que vous changez avec une tablette ou un téléphone sélectionné vaut pour cette taille d’écran ([Adapter pour les téléphones et les tablettes](#change-it-for-phones-and-tablets)).

### Modifier en cliquant

1. Cliquez sur une partie de la page : un titre, un paragraphe, une image, une carte, un tableau. Elle reçoit un cadre portant son nom (« Titre 2 », « Image », « Carte ») et une petite barre à côté.
2. Cliquez dessus de nouveau (ou double-cliquez) pour y écrire : le curseur se place là où vous avez cliqué. Pendant que vous écrivez, un clic dans d’autres mots continue d’y écrire.
   - Sélectionnez des mots : une barre au-dessus indique le type de bloc où ils se trouvent (**Texte**, **Titre 1**, **Liste à puces**… pour le transformer en un autre), puis **Gras**, **Italique**, **Souligné**, **Barré**, **Code** (Ctrl+E), **Couleur et surlignage** (une couleur pour les mots, ou une derrière eux), **En faire un lien** (Ctrl+K), **Pas un lien**, **Mots simples** et **Terminé**.
   - Sur un téléphone, la barre s’affiche dès que vous écrivez. Esc arrête l’écriture et sélectionne le bloc.
   - Un lien que vous saisissez sous la forme `example.com` mène à ce site (`https://` est ajouté devant), une adresse e-mail devient un lien de courrier et un numéro de téléphone un lien d’appel ; une adresse qui exécuterait du code (`javascript:`) ou afficherait un fichier (`data:`) est refusée, et le champ l’indique.
3. La barre à côté d’une partie sélectionnée :
   - **Faites glisser sa poignée** (⠿) pour déplacer la partie ailleurs dans le flux de la page. Une ligne indique où elle atterrira : en travers quand les parties sont l’une sous l’autre, le long du côté de celle près de laquelle elle se place quand elles sont en rangée ou en grille. Maintenez Ctrl, ou ⌥ sur un Mac, pour déposer une copie.
   - **Cliquez dessus** pour ouvrir le menu de la partie (celui qu’ouvre un clic droit, et le ⋮⋮ à côté d’un bloc, plus bas). Il contient :
     - **Sélectionner la partie qui l’entoure** (Esc fait de même), **Modifier les mots**, **Monter** et **Descendre**, **Dupliquer** (Ctrl+D) et **Supprimer** (la touche Suppr).
     - **Modifier l’image** pour une image (**Modifier la vidéo** pour une vidéo de votre appareil, une vidéo conservée ou créée avec l’IA : [Modifier les images et les vidéos](#edit-pictures-and-videos)).
   - **Faites glisser les petites poignées** sur n’importe quel côté ou coin pour l’élargir ou l’agrandir en hauteur. Maj conserve sa forme. Ce que vous faites glisser, c’est le bord que vous voyez : la marge intérieure et la bordure restent comprises dans la taille, et une partie dans une rangée de parties voisines garde la taille que vous lui donnez.
   - **Ses bords s’aimantent** aux bords et aux tailles des parties voisines, avec des repères roses et sa taille sur une petite pastille. Maintenez Alt (⌘ sur un Mac) pour la redimensionner sans aimantation.

Les touches fonctionnent comme dans les autres éditeurs : Ctrl+C, Ctrl+X et Ctrl+V copient, coupent et collent la partie sélectionnée (y compris dans une autre page, tant que l’app est ouverte) ; Ctrl+G l’enveloppe dans un bloc et Ctrl+Maj+G en retire ce qu’il contient ; les flèches sélectionnent la partie au-dessus, en dessous, autour ou à l’intérieur ; Alt+↑ et Alt+↓ la déplacent.

Ctrl+C, Ctrl+X et Ctrl+V atteignent aussi le presse-papiers du système (la partie y est placée en HTML et en texte, de sorte qu’elle se colle dans d’autres apps, et de nouveau dans une page comme la même partie), Ctrl+A sélectionne toutes les parties de la page (Suppr les retire toutes, en une seule étape) et les flèches déplacent une partie placée au lieu de sélectionner sa voisine (voir plus bas).

Le bouton clavier à l’extrémité de la barre au-dessus de la page (ou Ctrl+Maj+/) liste toutes les touches, avec un champ pour en chercher une.

Faites un **clic droit** sur une partie pour la sélectionner et ouvrir son menu (Maj+clic droit laisse le menu propre au navigateur, pour l’orthographe ; la touche menu ou Maj+F10 l’ouvre sur la partie sélectionnée ; sur un téléphone, appuyez longuement sur la partie, ou touchez sa poignée).

C’est le menu du bloc, avec en haut ce qui se trouve sous le pointeur : pour un lien **Ouvrir le lien**, **Modifier le lien** et **Retirer le lien** ; pour une image **Remplacer l’image**, **Modifier l’image** et **Description**.

Pour toute partie : **Placer librement** (ou, une fois placée, **De retour dans le flux**, **Avancer d’un plan** et **Reculer d’un plan**) ; puis **Transformer en**, **Couleur**, **Dupliquer**, **Monter**, **Descendre**, **Couper**, **Copier**, **Coller**, **Supprimer**, **Commenter** et **Demander à l’agent**. Pendant que vous écrivez, il commence par les commandes propres aux mots : **Couper**, **Copier**, **Coller**, **Coller sans la mise en forme**, **Tout sélectionner**, **Lien**, **Gras** et **Italique**.

Sur la page elle-même, et non sur une partie, il propose **Coller** et **Sélectionner toutes les parties**.

**Placer librement**, dans ce menu ou sous **Placer** dans l’onglet **Partie** (**Placer librement, puis la faire glisser**), fait d’une partie un élément que l’on déplace depuis l’endroit où la page la met, sans aucun saut ; faites-la glisser par sa poignée, ou en appuyant dessus, et elle va là où va le pointeur.

Elle aimante ses bords et son milieu à ceux des parties voisines, de la boîte qui la contient et de la page, avec de fines lignes roses entre eux et les distances sur de petites pastilles, et prend le même écart que celui qui sépare les parties voisines.

Maj garde le déplacement droit, Alt (⌘ sur un Mac) désactive l’aimantation, et Ctrl (⌥ sur un Mac) fait glisser une copie et laisse la partie où elle était. Les flèches déplacent une partie placée d’un pixel, Maj de dix, et une série d’appuis forme une seule étape d’annulation.

Ce qu’elle écrit, ce sont les valeurs que **Placer** contient déjà (**Depuis le haut**, **Depuis la gauche**…), que vous pouvez toujours saisir ; **De retour dans le flux** les supprime.

Une partie qui **Colle au défilement** se fait glisser de la même manière jusqu’à l’endroit où elle doit se coller à l’écran : ce qui change, c’est son **Depuis le haut** (ou son **Depuis le bas**, quand c’est celui qu’elle a), et elle s’aimante au haut, au milieu et au bas de l’écran, et juste sous une partie qui reste à l’écran, comme un en-tête.

Tant que vous ne faites pas défiler, elle reste là où elle tombe dans la page, et un contour rose en pointillés montre où elle se collera. ↑ et ↓ déplacent l’endroit où elle se colle (← et → seulement dans une boîte qui défile latéralement), et **De retour dans le flux** l’empêche de se coller.

**Rechercher et remplacer** : Ctrl+F ouvre une barre au-dessus de la page pour chercher des mots (Entrée pour l’occurrence suivante, Maj+Entrée pour la précédente ; **Respecter la casse**, **Mots entiers** et **Expression régulière**) ; Ctrl+H ajoute **Remplacer par**, **Remplacer** et **Tout remplacer**. Chaque occurrence est teintée et celle qui est affichée l’est plus fortement. Seuls les mots changent : les balises, les classes et les adresses d’une partie ne changent jamais, et **Tout remplacer** s’annule en une seule étape.

Sur un téléphone, touchez une partie pour la sélectionner et touchez-la de nouveau pour y écrire. Les onglets sous la page (**Partie**, **Calques**, **Page**) ouvrent un tiroir avec ce que vous pouvez modifier ; la flèche le replie, et il se replie tout seul pendant que vous saisissez.

**Ajouter** place une nouvelle partie après celle qui est sélectionnée, à l’intérieur, ou à la fin de la page (choisissez où avec **Le placer** : **Après lui**, **À l’intérieur** ou **À la fin**). Il liste :

- **Bases** : un titre, du texte, un bouton, un lien, une image, une liste, une liste de tâches, un encadré, une citation, un séparateur, de l’espace vide.
- **Disposition** : une section, deux ou trois colonnes, une carte, des cartes, un tableau, des chiffres, un volet dépliable, une table des matières, un champ.
- **Sections**, toutes prêtes : une introduction, des fonctionnalités, des tarifs, des étapes, des questions, des éloges, un appel à l’action, un formulaire de contact, un pied de page.


Leurs mots sont prêts à être saisis quand cela convient. **Ajouter un bloc créé avec l’IA**, en dessous, demande à un agent d’en créer un parmi les types de blocs qu’il connaît (un tableau de tarifs, des questions et réponses, une équipe) là où **Le placer** l’indique ([Créé avec l’IA à partir d’un type](#made-with-ai-from-a-kind)).

**Annuler** (Ctrl+Z) et **Rétablir** (Ctrl+Maj+Z) parcourent vos modifications. Pendant que vous écrivez, Ctrl+Z annule d’abord les derniers mots saisis, puis chaque modification précédente, un bloc à la fois, et le curseur revient là où il était.

### Écrire comme dans Notion

Dès que vous écrivez dans un paragraphe, un titre ou une liste, les mots passent d’un bloc à l’autre comme dans Notion ou un traitement de texte :

- **Entrée** à la fin d’un bloc crée le suivant et y place le curseur : un paragraphe après un titre, l’élément suivant dans une liste. Entrée au milieu scinde le bloc en deux ; Entrée dans un élément vide quitte la liste. **Maj+Entrée** insère un saut de ligne dans le même bloc.
- **Retour arrière** au début d’un bloc le joint au bloc précédent (un bloc vide disparaît).
  - Au début d’un élément de liste, il le remonte d’abord d’un niveau, ou le sort de la liste.
  - Au début d’une citation, d’un encadré, d’un volet dépliable ou d’un code, il le transforme en paragraphe.
  - Au début d’un bloc placé après une image ou une ligne de séparation, il sélectionne cette partie, de sorte qu’un autre Retour arrière la supprime.
- **↑** et **↓** sur la première ou la dernière ligne passent au bloc au-dessus ou en dessous ; **Tab** et **Maj+Tab** imbriquent un élément de liste sous le précédent et le ressortent. Tab dans un paragraphe (ou n’importe quel bloc) juste après une liste le place sous le dernier élément de la liste, comme dans Notion ; Maj+Tab le ressort.
- Un bloc vide affiche une discrète indication (« Appuyez sur ‘espace’ pour l’IA, sur ‘/’ pour les commandes », « Titre 1 », « À faire », « Liste ») qui ne fait jamais partie de la page. **Espace** sur une ligne vide demande à l’IA d’y écrire ([Écrire avec l’IA](#write-with-ai)).
- Cliquez sous le dernier bloc pour commencer un nouveau paragraphe à la fin ; le **+** sous le dernier bloc fait de même et liste les blocs à ajouter.
- Les tâches à faire se cochent aussi dans **Modifier** (un clic sur la case), et la page garde la coche ; le triangle d’un volet dépliable l’ouvre ou le replie. Dans **Utiliser**, les tâches se cochent et les volets s’ouvrent et se replient comme partout.

Le Markdown fonctionne pendant que vous saisissez : « # », « ## » et « ### » au début d’un paragraphe créent des titres, « - » ou « * » une liste à puces, « 1. » une liste numérotée, « [] » une tâche à faire, « > » une citation, « ``` » un bloc de code et « --- » une ligne de séparation. \*\*gras\*\*, \*italique\*, \`code\` et \~\~barré\~\~ changent dès que vous saisissez la marque de fermeture. Ctrl+Z juste après annule la modification et rétablit ce que vous aviez saisi.

Coller plusieurs lignes crée un bloc pour chacune. Les mots copiés depuis une page web, un fichier Word ou Google Docs conservent leur **Gras**, leur **Italique**, leur souligné, leur barré, leur code, leurs liens, leurs titres et leurs listes quand vous les collez pendant que vous écrivez ; les scripts, les styles, les couleurs, les tailles et les gestionnaires n’arrivent jamais avec eux.

Ctrl+Maj+V (ou **Coller sans la mise en forme** dans le menu du clic droit) colle uniquement les mots, et une adresse web collée sur des mots sélectionnés en fait un lien.

### Écrire avec l’IA

Comme Notion AI, le modèle d’appoint (celui choisi dans [Paramètres → Modèles](/settings?s=models)) écrit avec vous sur votre page. Ouvrez-le de l’une de ces manières :

- **Espace** sur une ligne vide, ou **/ai** (**Demander à l’IA** dans la liste de **/**) : pour y écrire quelque chose de nouveau.
- **Ctrl+J** (⌘J sur un Mac) : à propos des mots sélectionnés, du bloc dans lequel vous écrivez ou des blocs sélectionnés, ou, sans sélection, de la page.
- **Demander à l’IA** dans le menu d’un bloc (⋮⋮), ou au début de la barre au-dessus des mots sélectionnés.

Une barre s’ouvre sous ce qu’elle concerne, avec un champ pour demander ce que vous voulez (« une liste de bagages pour une semaine de randonnée », « donne-lui le ton d’une lettre à un ami ») et une liste de ce qu’elle sait faire, qui se réduit à mesure que vous saisissez :

- À propos de mots ou de blocs sélectionnés : **Améliorer la rédaction**, **Corriger l’orthographe et la grammaire**, **Raccourcir**, **Allonger**, **Changer le ton** (**Professionnel**, **Décontracté**, **Direct**, **Confiant**, **Amical**), **Simplifier le langage**, **Traduire** (une langue de la liste, ou **Une autre langue**), **Expliquer ceci**, **Résumer**, **Trouver les actions à mener** (une liste de tâches indiquant qui fait quoi, pour quand), **En faire un tableau** et **Continuer à écrire**.
- Sur une ligne vide ou sans sélection : **Continuer à écrire** (à partir de la page jusque-là), **Écrire sur…**, **Trouver des idées sur…**, **Faire une liste de…** et **Faire un tableau de…** (dites quoi, après les mots qui s’affichent dans le champ), et à propos de la page elle-même **Résumer la page**, **Trouver les actions à mener**, **Expliquer la page** et **Traduire la page**.

Pendant qu’elle écrit, la barre l’indique, avec **Arrêter**. Sa réponse s’affiche sur place, sous forme de blocs (titres, listes, tâches à faire, tableaux, code), marqués comme venant de l’IA, et rien n’a encore changé dans la page.

En dessous : **Remplacer les mots sélectionnés** (ou **Remplacer la sélection**) et **L’insérer en dessous**, ou **Terminé** sur une ligne vide et **L’insérer à la fin** pour la page ; **Continuer à écrire** et **Allonger** poursuivent à partir de la réponse ; **Réessayer** redemande ; **Abandonner** la jette. Saisissez dans le champ pour faire modifier la réponse (« plus court, et en français »).

La conserver se fait en une seule étape : **Annuler** (Ctrl+Z) reprend tout. Tant que vous ne la conservez pas ou ne l’abandonnez pas, la page reste figée : un clic ailleurs vous le rappelle, et **Esc** deux fois la jette.

Le bas de la barre indique quel modèle l’a écrite, et ce qu’elle a coûté quand le modèle est payé à la requête (avec **Automatique**, Claude via Claude Code, cela ne coûte rien de plus). Une page enregistrée par une [session confidentielle](/guide/sessions) n’est écrite que par un modèle d’appoint qui s’exécute sur cet ordinateur.

### Ajouter des blocs

Tapez **/** dans un bloc vide, ou après une espace, et une liste de blocs s’ouvre sous le curseur. Continuez à taper pour la filtrer (« /to » trouve **Liste de tâches**), choisissez avec les flèches et Entrée (ou d’un clic), et Échap la ferme. Ce que vous avez tapé après le / disparaît. Dans un bloc vide, le bloc devient celui que vous avez choisi ; après quelques mots, le nouveau bloc se place en dessous.

![La liste de blocs qui s’ouvre sous le curseur quand vous tapez une barre oblique dans un bloc vide](images/library-add.webp)

- **Texte**, **Titre 1** à **Titre 3**, **Liste à puces**, **Liste numérotée**, **Liste de tâches**, **Liste dépliable** (un titre qui s’ouvre pour montrer ce qui se trouve dessous), **Devis**, **Encadré** (un emoji et du texte dans une boîte colorée : cliquez sur l’emoji pour le changer), **Séparateur** et **Code**.
- **Tableau**, **Bouton**, **Deux colonnes**, **Trois colonnes**, **Carte**, **Table des matières** (des liens vers les titres de la page, tenus à jour quand vous les modifiez) et **Base de données** (voir [Bases de données](#databases)).
- **Image** : **Une image depuis cet appareil**, **Créer avec l’IA**, **Un dessin (SVG)**, **Photos libres de droits**, ou l’adresse web d’une image (voir [Créer des images, des dessins, des graphiques et des vidéos avec l’IA](#make-pictures-drawings-plots-and-videos-with-ai)).
- **Vidéo** : une adresse YouTube ou Vimeo (la page affiche son aperçu, et un clic la lit), ou **Depuis cet appareil**, **Parmi vos vidéos enregistrées** ou **Créer avec l’IA** (la vidéo se lit dans la page, avec ses commandes).
- **Maths** (LaTeX, dessiné pendant que vous le tapez ; modifiable plus tard dans l’onglet **Partie**) et **Emoji** (choisi par son nom, ceux que vous avez utilisés récemment en premier).
- **Intégrer** : une carte Google Maps ou OpenStreetMap, un document, une feuille de calcul ou des diapositives Google, un fichier Figma, Spotify, CodePen, Loom, Miro, Airtable… ou toute page qui accepte d’être affichée dans d’autres. Collez son adresse ; une adresse YouTube ou Vimeo arrive comme une vidéo.
- **Ajouter aux favoris** : un lien affiché comme une carte avec son titre, sa description et son image, que l’app lit depuis sa page.
- **Fichier** (à télécharger, jusqu’à 50 Mo) et **Son** (un son depuis cet appareil, avec son lecteur).
- **PDF** : affiché dans la page, une page à la fois quand vous faites défiler, avec **Ouvrir**.
- **Diagramme (Mermaid)** : écrit en Mermaid, dessiné à côté pendant que vous le tapez, clair ou sombre selon la page.
- **Graphique** : des barres, une ligne, une aire ou un camembert, à partir d’une [base de données](#databases) de la page (ses lignes groupées par une colonne et ses nombres additionnés, moyennés ou comptés, redessinés quand ses lignes changent) ou d’un petit tableau que vous saisissez.
- **Fil d’Ariane** (où la page est rangée : son projet, à un clic) et **Onglets** (des blocs dans des panneaux, un onglet affiché à la fois).
  - Cliquez sur un onglet pour l’afficher, cliquez de nouveau dessus pour le renommer ; **Ajouter un onglet** et **Retirer l’onglet affiché** se trouvent dans son menu, ⋮⋮.
- **Lien vers une page**, ou **@** pendant que vous écrivez (au début d’un bloc ou après une espace) : les pages que vous avez gardées, les plus récentes d’abord.
  - Tapez quelques lettres du nom d’une page pour la trouver et appuyez sur Entrée : un lien vers elle s’insère, affiché avec l’icône et le nom de la page, et il suit quand vous renommez la page. Dans **Utiliser**, un clic dessus ouvre cette page.

Une image ou une vidéo créée ou trouvée ici prend sa place une fois prête, réduite pour tenir dans la page ; le crédit d’une photo libre de droits se place dessous quand sa licence en demande un. Chacun de ces blocs ouvre ce dont il a besoin à côté du curseur ; son menu (⋮⋮) permet de le modifier plus tard (**Modifier l’adresse**, **Modifier le diagramme**, **Réglages du graphique**, **Un autre fichier**). **Ajouter** les propose aussi, sous **Médias**.

Déposez des fichiers de votre ordinateur sur la page, ou collez une image, et ils se placent là où vous les avez déposés (une ligne montre où ; ou après le bloc dans lequel vous écrivez) : une image réduite pour tenir dans la page, un PDF comme **PDF**, une vidéo conservée par l’app et affichée avec ses commandes, un son avec son lecteur, et tout autre fichier comme un **Fichier** à télécharger (jusqu’à 50 Mo chacun, 200 Mo pour une vidéo).

Plusieurs fichiers gardent l’ordre dans lequel vous les avez déposés.

**Ajouter → Importer dans la page…** insère des blocs à partir d’un fichier, là où **Le placer** l’indique : du Markdown ou du texte (.md, .txt), une page web (.html, sans ses scripts), un fichier Word (.docx), un fichier CSV (comme une [base de données](#databases)), ou un export Notion (un .zip de **Markdown & CSV** : sa page, ses images, ses bases de données avec toutes leurs lignes et les pages propres de ces lignes, ses sous-pages comme des sections à la suite).

Un bloc **Code** colore son code pendant que vous l’écrivez (mots-clés, chaînes, nombres, commentaires, noms), selon l’aspect clair ou sombre de la page, dans **Utiliser** aussi.

Son langage s’affiche en haut à droite quand vous le survolez ou le sélectionnez : **Automatique** détermine le langage d’après le code ; cliquez dessus pour en choisir un autre (Bash, C, C++, C#, CSS, Diff, Go, HTML, Java, JavaScript, JSON, Kotlin, Lua, Markdown, PHP, Python, Ruby, Rust, SQL, Swift, TypeScript, YAML, ou **Texte brut** pour aucun). Le menu du bloc (⋮⋮) propose aussi **Langue**, tout comme l’onglet **Partie**.

La page conserve le code en texte brut, avec son langage, et le colore partout où elle s’ouvre, y compris une page enregistrée comme fichier.

Le code qu’un agent a écrit dans une page à sa façon est coloré lui aussi, avec l’aspect propre à la page : dans le langage que l’agent a indiqué ou, s’il n’en a indiqué aucun, seulement quand il s’agit clairement de code (la sortie d’une commande reste en texte brut), et il est conservé tel que l’agent l’a écrit.

### Bases de données

**Base de données**, depuis **/** ou **Ajouter**, place dans la page un tableau à vous, comme dans Notion : un titre, des colonnes qui contiennent chacune un type de valeur, et des lignes. Une nouvelle base a une colonne **Nom**, une colonne **Statut** (À faire, En cours, Terminé) et une colonne **Date**, et trois lignes vides.

- Écrivez dans une cellule directement.
  - Une cellule **Sélectionner** ou **Sélection multiple** ouvre ses options quand vous cliquez dessus (tapez-en une nouvelle et appuyez sur Entrée pour l’ajouter), une **Case à cocher** se coche, et une cellule **URL**, **E-mail** ou **Téléphone** s’ouvre avec la flèche à côté.
  - **Nouveau** sous le tableau ajoute une ligne ; la × au bout d’une ligne la retire.
- Cliquez sur le nom d’une colonne pour ouvrir son menu : renommez-la, changez son **Type**, changez les **Options** d’une sélection et leurs couleurs, **Tri croissant**, **Tri décroissant**, **Filtrer par ce critère**, **Déplacer vers la gauche**, **Déplacer vers la droite** ou **Supprimer la colonne**. Le + au bout de l’en-tête ajoute une colonne.
  - Les types : **Texte**, **Nombre**, **Sélectionner**, **Sélection multiple**, **Date**, **Case à cocher**, **URL**, **E-mail**, **Téléphone**, **Fichiers et images** (déposez des fichiers sur la cellule ou cliquez sur son + ; les images s’affichent en petit, un clic les montre en grand), **Formule**, **Date de création** et **Date de dernière modification** (quand une ligne a été créée et modifiée pour la dernière fois, tenues à jour automatiquement), et **Colonne IA** (ci-dessous).
  - Les valeurs d’une colonne sont conservées là où elles conviennent à son nouveau type.
- Une **Formule** calcule sa valeur à partir des autres colonnes de la ligne, telle que vous l’écrivez dans le menu de sa colonne (**Formule**), la valeur de la première ligne s’affichant dessous pendant que vous tapez : `prop("Price") * prop("Count")`, `if(prop("Done"), "✓", "to do")`, `dateBetween(prop("Due"), today(), "days")`, `concat(prop("First"), " ", prop("Last"))`, `round(prop("Cost") / 3, 2)`.
  - Elle dispose de + − × ÷, des comparaisons, de and, or, not, et de fonctions pour les nombres (round, floor, ceil, abs, min, max, sum, average, median), les mots (concat, lower, upper, length, contains, replace, slice, format) et les dates (now, today, dateAdd, dateSubtract, dateBetween, formatDate, year, month, day, week).
  - Une formule qui ne peut pas être calculée affiche ⚠, avec sa raison au survol.
- **Trier** et **Filtrer**, au-dessus du tableau, ordonnent ses lignes selon une colonne et n’affichent que les lignes qui correspondent (contient, est, est avant, est coché…).
  - **Groupe**, au même endroit, regroupe les lignes du tableau selon une colonne (les options d’une sélection, coché ou non, une date, les mêmes mots), chaque groupe avec son total, un pli et son propre **+**. La base de données les conserve pour la fois suivante.
- Sous chaque colonne, **Calculer** (qui s’affiche quand vous survolez le pied de colonne) résume ses lignes. Il compte les lignes affichées.
  - Toute colonne : **Tout compter**, **Compter les valeurs**, **Compter les vides**, **Compter les valeurs uniques**, **Pourcentage vide** et **Pourcentage non vide**.
  - Nombres et formules : **Somme**, **Moyenne**, **Médiane**, **Min**, **Max** et **Étendue**.
  - Cases à cocher : **Vérifié**, **Non coché** et **Pourcentage coché**.
  - Dates : **Date la plus ancienne**, **Date la plus récente** et **Plage de dates**.
- Chaque ligne s’ouvre comme une page à part entière : survolez sa première cellule et cliquez sur **Ouvrir comme page** (dans les autres vues, cliquez sur sa carte ou sa ligne).
  - Elle s’ouvre à côté de la base de données avec son titre, toutes ses colonnes, et de la place pour écrire ses propres blocs (Markdown pendant que vous tapez : « # », « - », « 1. », « [] », « > »). ↑ et ↓ passent à la ligne précédente ou suivante ; Échap la ferme.
- Les onglets au-dessus montrent ses lignes autrement, et la base de données garde celui sur lequel vous l’avez laissée :

| Vue | Ce qu’elle montre |
| --- | --- |
| **Tableau** | Les lignes sous forme de tableau. |
| **Vue tableau de bord** | Des cartes dans des colonnes, une colonne pour chaque option d’une colonne de sélection (**Grouper par** choisit laquelle). Faites glisser une carte vers une autre colonne pour changer son option (sur un téléphone, latéralement). Cliquez sur une carte pour la voir et la modifier en entier, ou **Ouvrir comme page**. **Nouveau** dans une colonne y ajoute une carte. |
| **Galerie** | Une carte pour chaque ligne, avec une image tirée d’une colonne **Fichiers et images** ou **URL** quand **Image de la carte** en désigne une. |
| **Liste** | Une ligne pour chaque ligne de données, son titre et quelques-unes de ses valeurs. |
| **Calendrier** | Les lignes sur les jours d’une colonne de date (**Par** choisit laquelle), un mois à la fois avec **Aujourd’hui**. Faites glisser une ligne vers un autre jour, ou cliquez sur le **+** d’un jour pour y en ajouter une. |
| **Chronologie** | Chaque ligne est une barre **De** une colonne de date **À** une autre. Faites glisser une barre pour la déplacer, son bord droit pour l’allonger ; aujourd’hui est la ligne rouge. |
- **Plus** (⋯) propose **Importer un CSV** (ses lignes ajoutées, ses colonnes associées à celles de la base de données par leur nom, les autres créées, du type de leurs valeurs : dans les lignes vides d’une nouvelle base de données, les colonnes du fichier prennent leur place) et **Exporter en CSV** (les lignes affichées, formules calculées, sous forme de fichier pour une feuille de calcul).
- Une **Colonne IA** est remplie par le modèle d’appoint à partir des autres colonnes de chaque ligne ([Paramètres → Modèles](/settings?s=models)).
  - Dans son menu, **Ce qu’elle remplit** propose **Un résumé de la ligne**, **Quelque chose extrait de la ligne** (dites quoi : « le nom de l’entreprise »), **Une option parmi quelques-unes** (donnez-les, séparées par des virgules), **Une traduction** (et la langue) ou **Ce que vous demandez** (vos propres mots). Puis **Remplir toutes les lignes** ou **Remplir les lignes vides**.
  - Le ✦ dans une cellule remplit cette ligne seule (ou la remplit de nouveau). Elle ne remplit que lorsque vous le demandez, jamais d’elle-même, une requête par ligne ; vous pouvez aussi écrire dans ses cellules.
  - Pendant qu’elle travaille, la base de données indique où elle en est, avec **Arrêter**, puis ce que cela a coûté quand le modèle est payé à la requête. Les colonnes IA se remplissent dans **Modifier**.

Ses lignes sont conservées avec les données de la page (voir [Les données que conserve une page](#the-data-a-page-keeps)), et non dans la page elle-même : tout ce que vous changez, dans **Utiliser** ou dans **Modifier**, est conservé aussitôt, sans **Enregistrer**, apparaît sur tous les appareils et reste dans les versions de la page. **Dupliquer** crée une base de données à part, avec les lignes telles qu’elles sont maintenant.

Là où rien ne pouvait conserver une modification (une page enregistrée comme fichier, un PDF, une image de la page, une copie publiée), une base de données affiche ses lignes telles quelles, pour les lire et les imprimer. Les agents voient les colonnes de chaque base de données (les formules et les colonnes IA avec ce qu’elles font), ses lignes et leurs propres pages, et ajoutent, modifient ou retirent des lignes, changent sa vue, et remplissent une colonne IA quand vous le demandez.

### Déplacer, transformer et colorer les blocs

Survolez un bloc et deux boutons apparaissent dans la marge à sa gauche :

- **+** ajoute un bloc en dessous et ouvre la liste des blocs (Alt+clic l’ajoute au-dessus).
- **⋮⋮** le déplace : faites-le glisser vers le haut ou le bas, et une ligne montre où il atterrit, entre des blocs ou dans une colonne vide.
  - Cliquez dessus pour ouvrir le menu du bloc :
    - **Transformer en** : n’importe quel type de bloc, en gardant son texte. Un élément d’une liste imbriquée transformé en texte, en titre, en devis ou en tâche reste où il était, sous son élément parent, et les éléments qui sont dessous restent dessous.
    - **Couleur** : une couleur pour son texte, ou une couleur derrière tout le bloc, parmi une palette adaptée aux pages claires et sombres.
    - **Ajouter un bloc en dessous**, **Dupliquer**, **Monter**, **Descendre**, **Copier** et **Supprimer**.
    - **Demander à l’agent**, dans une conversation : cela place une note dans votre zone de message indiquant de quel bloc vous parlez.

Sur un téléphone, touchez un bloc pour le sélectionner, puis touchez sa poignée (⠿) sur la barre à côté pour obtenir le même menu.

Raccourcis pour les blocs : Ctrl+/ ouvre **Transformer en** ; Ctrl+Alt+0 transforme un bloc en texte, Ctrl+Alt+1 à 3 en titre, Ctrl+Shift+7 en liste numérotée, Ctrl+Shift+8 en liste à puces et Ctrl+Shift+9 en liste de tâches (les mêmes touches transforment de nouveau une liste en texte) ; Ctrl+Shift+↑ et Ctrl+Shift+↓ déplacent le bloc ; Ctrl+D le duplique ; Ctrl+Entrée coche une tâche, ouvre ou replie une liste dépliable, et quitte un bloc de code.

Pour sélectionner plusieurs blocs, faites Maj+clic dessus (du bloc sélectionné à celui sur lequel vous cliquez, quand ils se suivent), ou faites glisser sur eux comme dans Notion : appuyez dans la marge de part et d’autre, entre les blocs, à côté du texte d’un bloc (ou sur le **+**) et faites glisser ; un cadre montre ce que vous sélectionnez, les éléments d’une liste un par un, et la page défile quand vous atteignez son haut ou son bas.

Un glissement qui commence sur le texte d’un bloc ne sélectionne qu’une fois sorti de ce bloc, si bien qu’un clic reste un clic. Supprimer, Dupliquer, Déplacer, Copier, **Transformer en** et **Couleur** agissent alors sur tous les blocs sélectionnés, tout comme les changements de l’onglet **Partie**.

### Commentaires sur les blocs

Comme dans Notion, une page gardée peut avoir des commentaires sur ses blocs : une note pour plus tard, ou une modification à demander à un agent. Choisissez un bloc (ou sélectionnez quelques mots dedans), puis **Commenter** dans son menu ⋮⋮ ou sur la barre au-dessus des mots, ou appuyez sur Ctrl+Alt+M.

L’onglet **Commentaires** à côté de la page s’ouvre avec une zone de saisie, les mots du bloc (ou ceux que vous avez choisis) au-dessus ; Ctrl+Entrée ou **Commenter** le garde. Un bloc qui a des commentaires affiche à sa droite un repère avec leur nombre : cliquez dessus pour les voir.

Chaque commentaire a **Réponse** et **Résoudre** (✓), et dans son menu ⋯ **Modifier** et **Supprimer** ; les commentaires résolus attendent sous « … résolus », où **Rouvrir** en ramène un. Cliquez sur un commentaire pour entourer son bloc sur la page.

Les commentaires sont gardés avec la page, pas dedans : ils ne changent ni son aspect ni son fonctionnement, ne s’affichent qu’ici dans **Modifier** (jamais à l’adresse propre de la page ni là où elle est publiée), et en ajouter un ne crée pas de nouvelle version. Ils restent sur leurs blocs quand vous modifiez la page : un bloc que vous déplacez, dans lequel vous écrivez ou que vous transformez en un autre type garde ses commentaires.

Un agent interrogé sur la page les lit, y répond ou les résout, et peut en laisser lui-même : **Résoudre avec l’IA** sur un commentaire, ou en haut de l’onglet **Commentaires** pour tous, lui fait apporter les modifications demandées et résoudre les commentaires ([Résoudre les commentaires avec l’IA](#resolve-comments-with-ai)).

### Une icône et une couverture

Comme dans Notion, une page peut avoir une icône (un emoji au-dessus de son titre) et une couverture (une bande de couleur ou une image sur toute sa largeur, en haut). Pointez le premier titre de la page et **Ajouter une icône** et **Ajouter une couverture** s’affichent au-dessus ; l’onglet **Page** les propose aussi, sous **Icône et couverture**. Une icône se choisit par son nom, comme un emoji.

Une couverture est l’un des quelques dégradés, **Une image depuis cet appareil**, une image créée pour elle (**Créer avec l’IA**, aussi large qu’une couverture), ou l’adresse web d’une image. Cliquez sur l’icône pour la changer ou **Retirer l’icône** ; pointez la couverture pour **Changer la couverture** et **Retirer**.

### Partie, Calques et Page

À côté de la page (en dessous dans un panneau étroit ou sur un téléphone), trois onglets montrent ce que vous pouvez modifier (et, pour une page gardée, un quatrième avec ses [commentaires](#comments-on-blocks)).

**Partie** est la partie choisie, avec les parties qui l’entourent au-dessus (cliquez sur l’une d’elles pour la choisir).

En haut : **Demander à l’agent** (dans une conversation : cela place dans votre zone de message une note indiquant la partie concernée, il vous suffit donc de dire ce qu’il faut changer ; les modifications pas encore enregistrées le sont d’abord, pour que l’agent les voie), **Copier**, **Coller**, et **Plus** (⋯) avec **Couper**, **Coller à l’intérieur**, **Envelopper dans un bloc**, **En sortir le contenu**, **Dupliquer**, **L’afficher sur la page** et **Supprimer**.

Quand plusieurs blocs sont choisis, une note l’indique, et ce que vous modifiez s’applique à tous. Viennent ensuite ses groupes, qui se replient ; ceux que la plupart des gens utilisent sont ouverts (**Contenu**, **Texte**, **Remplissage et bordure**), les autres attendent que vous les ouvriez, et chacun se souvient s’il était ouvert ou non :

- **Contenu** : ce que contient la partie, selon son type.
  - Un bloc de texte : ses mots, et son **Type** (texte, titre, liste, liste de tâches, liste dépliable, citation, encadré ou code : choisissez-en un autre pour le transformer en celui-ci, en gardant ses mots).
  - Un lien : où il **Mène à** et s’il s’ouvre dans un **Nouvel onglet**.
  - Une image : son adresse ou **Une image depuis cet appareil** (réduite pour tenir dans la page), la baguette (**Une image créée avec l’IA**, une nouvelle à sa place) et sa **Description**.
    - **Modifier** (**Modifier l’image** : la recadrer, la faire pivoter, changer sa lumière et ses couleurs, un filtre, des mots et des marques par-dessus : [Modifier des images et des vidéos](#edit-pictures-and-videos)).
    - **Avec l’IA** (**La modifier avec l’IA** : la changer avec des mots, en retirer l’arrière-plan ou en effacer une partie).
  - Des formules : leur LaTeX.
  - Une vidéo de votre appareil, de vos vidéos enregistrées ou créée avec l’IA : **Modifier la vidéo** et sa **Lecture** (**Avec commandes**, ou **En mouvement, sans son** : elle tourne en boucle toute seule, comme un arrière-plan animé).
- **Aspect de l’image** (une image) : un aspect (**Vif**, **Chaud**, **Froid**, **Noir et blanc**, **Sépia**, **Estompé**, **Noir**, **Vintage**, **Dramatique**), sa **Luminosité**, son **Contraste**, sa **Saturation** et son **Flou**, une **Forme** dans laquelle la découper (un cercle, une arche, une tache, une étoile, un cœur…), et **Dans sa boîte** : **Entière**, ou **Recadrée pour le remplir**, avec la partie qui s’affiche (**Horizontalement**, **Haut et bas**).
- Les parties concernées par les modifications ci-dessous : **Cette partie**, toutes les parties de son type (« Tous les Titre 2 ») ou toutes les parties ayant l’une de ses classes (« Toutes les .card ») ; et **Normal** ou **Survol**, l’aspect quand le pointeur est dessus (la page montre cet aspect pendant que vous le modifiez).
- **Texte** : **Couleur**, taille et graisse, **Style** (italique, souligné, barré, capitales), **Aligner**, **Police** et **Espacement** (la hauteur de ses lignes, l’espace entre ses lettres).
- **Remplissage et bordure** : **Remplir**, **Coins**, **Bordure**, **Ombre**, une **Image** derrière et **Transparent**.
- **Espace** : l’espace **Extérieur** à sa bordure et **À l’intérieur**, côte à côte comme la partie les a. Saisissez un nombre, ou faites-en glisser un vers le haut ou le bas.
- **Taille** : sa **Largeur** et sa largeur maximale, sa **Hauteur** et sa hauteur minimale, et comment une image s’**Ajuster** à sa taille.
- **Disposition** : comment les parties qu’elle contient s’**Afficher** (l’une sous l’autre, en ligne, en colonne, en grille, ou masquées), comment elles s’alignent et se répartissent, l’écart entre elles, et son **Placer** : où elle tombe, déplacée depuis cet endroit, sur son bloc, sur l’écran, ou fixe pendant que la page défile.
- **Classe, nom et CSS** : ses classes, son id, et ce qui est défini pour elle en CSS.

Le nom d’un réglage devient doré quand quelque chose y est défini ; la ✕ à côté l’efface. Faites glisser la lettre d’un nombre sur le côté pour le modifier, ou utilisez les flèches du clavier (avec Maj, de dix en dix). Les pastilles sont les couleurs propres à la page ; l’arc-en-ciel permet d’en choisir une autre.

**Calques** montre les parties de la page sous forme d’arbre, telles qu’elles sont imbriquées. Pointez-en une pour la voir dans la page ; cliquez dessus pour la choisir, même si elle est trop petite ou trop recouverte pour qu’on puisse cliquer dessus dans la page.

**Page** est la page entière :

- **La page** : son **Titre** (le nom dans l’onglet d’un navigateur), son **Arrière-plan**, sa **Largeur** (l’étendue de son contenu sur un grand écran, au centre : **Pleine**, **Large**, **Moyen** ou **Étroite**), son **Espace intérieur** et sa **Langue**.
- **Icône et couverture** : l’icône de la page (un emoji au-dessus de son titre) et sa couverture (un dégradé, ou une image de cet appareil ou du web), comme dans [Une icône et une couverture](#an-icon-and-a-cover).
- **Couleurs** : les couleurs que la page nomme (ses variables CSS ; pour une page créée avec l’aspect prêt à l’emploi de l’app, son **Arrière-plan**, ses **Cartes**, son **Texte**, son **Accent** et le reste). Elles partent des couleurs de votre thème. Modifiez-en une et tout ce qui l’utilise change avec elle, et cela reste ainsi quel que soit le thème.
- **Polices** : la police de son **Texte** et de ses **Titres** : celle de l’appareil, ou l’une de celles de Google, que la page charge alors.
- **Styles de texte** : l’aspect de **Texte**, de **Titre 1** à **Titre 3**, des **Liens** et des **Boutons** partout dans la page. Une partie que vous avez modifiée séparément garde sa modification.
- **Votre CSS** : vos propres règles pour toute la page, gardées telles quelles.

### La modifier pour les téléphones et les tablettes

Choisissez **Tablette** ou **Téléphone** en haut et la page s’affiche à cette largeur, avec **Pour les tablettes** ou **Pour les téléphones** dans la barre au-dessus.

Ce que vous modifiez alors vaut pour les écrans de cette largeur ou plus étroits (900 pixels pour les tablettes, 600 pour les téléphones), et la page reste comme elle était sur un ordinateur : un titre plus petit sur téléphone, deux colonnes qui passent l’une sous l’autre, une partie masquée sur téléphone (**Disposition** → **Afficher** → **Masqué**). Choisissez de nouveau **Ordinateur** pour modifier pour tous les écrans.

Les modifications au survol, pour une taille d’écran et pour toutes les parties d’un type vont dans une feuille de style que l’éditeur garde dans la page ; une modification d’une seule partie telle qu’elle est va dans le style propre de cette partie. Dans les deux cas, elle fait partie de la page que vous enregistrez, et un agent qui modifie la page plus tard la voit.

### Enregistrer ou abandonner

Dès que vous avez modifié quelque chose, une barre en bas indique **Pas encore enregistrée**, avec **Abandonner** et **Enregistrer** (Ctrl+S, y compris depuis l’intérieur de la page). Passer de **Utiliser** à **Modifier** et à **Code** conserve vos modifications.

- Une page gardée reçoit une nouvelle version : les versions de l’agent restent, et vous pouvez revenir à n’importe laquelle ([Revenir à une version antérieure](#go-back-to-an-earlier-version)). Si la page a été enregistrée de nouveau pendant que vous la modifiiez (par un agent, par exemple), l’app demande avant de mettre la vôtre par-dessus ; l’autre reste parmi les versions.
- Une page affichée dans la conversation et pas encore gardée indique **Garder avec les modifications** : elle est gardée, la page de l’agent comme version 1 et la vôtre comme version 2.
- Un fichier HTML est enregistré à sa place. S’il a changé sur le disque depuis que vous l’avez ouvert, l’app le signale au lieu de l’écraser.

### L’agent est informé de vos modifications

Quand vous enregistrez des modifications dans l’éditeur, l’agent qui a affiché la page (et, pour une page enregistrée, l’agent de la session qui l’a créée) apprend ce qui a changé avec votre message suivant. La conversation affiche une note, « Plan du voyage » (version 3) · l’agent la verra avec votre prochain message. Une fois le message envoyé, la note indique « l’agent l’a vue ». Cliquez sur la note pour rouvrir la page.

## Choisir une option ou remplir un formulaire sur une page

Certaines pages vous posent une question : lequel de trois forfaits vous préférez, les dates d’un voyage, quels éléments garder. Votre réponse va dans la zone de message, jamais directement à l’agent :

- **Cliquez sur une option**, et une ligne comme `Chose: B` ou `Color: Blue` apparaît dans la zone de message. Quand la page permet d’en choisir plusieurs, elles arrivent ensemble (`Color: Blue, Green`). Choisissez une autre option dans le même groupe et sa ligne prend la place de la première ; rien ne s’accumule.
- **Remplissez un formulaire et envoyez-le**, et ses réponses arrivent sous forme de courte liste sous le nom du formulaire, une ligne par champ.

Ajoutez ce que vous voulez au message, puis envoyez-le comme d’habitude. L’agent lit vos choix comme une partie de votre message.

Tant qu’une page est en plein écran, vos choix attendent et vont dans la zone de message quand vous la fermez (la zone de message est sous la page).

## Garder une page

Une page affichée dans la conversation dure autant que la conversation. Pour y revenir plus tard, gardez-la :

1. Cliquez sur **Garder** dans la barre au-dessus de la page. Quand vous avez des projets, un court menu demande où la mettre (**Le garder dans**) : d’abord le projet propre à la session, marqué **Pour cette session**, puis vos autres projets, et **Aucun projet**.
   - Pour un projet dont le dossier contient des dossiers, vous pouvez aussi en choisir un à l’intérieur (**Choisir un dossier qu’il contient** : voir [Ajouter des fichiers à un projet](/guide/files-git#add-files-to-a-project)).
2. « Gardée dans les fichiers de Thèse » le confirme (simplement « Gardée » sans projet, ou « Gardée dans brouillons » pour un dossier que vous avez choisi). Le bouton affiche maintenant **Gardée** ; cliquez dessus pour ouvrir la page.
   - Dans un projet, elle apparaît dans les **Fichiers** du projet (voir [Retrouver vos pages](#find-your-pages)), comme un fichier à part entière dans le dossier du projet (voir [Ce qui est gardé est aussi des fichiers](/guide/files-git#kept-things-are-files-too)).

Modifier une page affichée et l’enregistrer la garde aussi (**Garder avec les modifications**, voir [Enregistrer ou abandonner](#save-or-discard)).

```mermaid
flowchart TD
  A[Un agent affiche une page] --> B[Elle dure autant que la conversation]
  B --> C[Vous cliquez sur Garder]
  C --> D{Un projet pour la garder ?}
  D -- oui --> E[Un fichier dans les Fichiers du projet]
  D -- non --> F[Gardée sans projet]
  E --> G[La rouvrir plus tard depuis Fichiers]
  F --> G
  G --> H[Chaque enregistrement est une nouvelle version à laquelle revenir]
```

Ce que vous avez saisi sur la page pendant qu’elle était dans la conversation l’accompagne. Avant que vous la gardiez, une page ne se souvient de ce que vous saisissez que tant qu’elle est à l’écran ; une fois gardée, elle conserve ses données pour de bon (voir [Les données que garde une page](#the-data-a-page-keeps)).

Vous pouvez aussi demander à un agent quelque chose à garder dès le départ : « fais-moi un suivi d’habitudes que je peux utiliser sur mon téléphone », « une liste de contrôle pour le déménagement ». L’agent le garde lui-même (dans le projet de la session, quand la session est dans un projet : il apparaît dans les **Fichiers** du projet), et une carte s’affiche dans la conversation avec :

- le titre de la page et **Dans les fichiers de Thèse · version 2** (ou **Enregistrée · version 2** quand la session n’a pas de projet ; la version enregistrée par cette réponse : quand l’agent enregistre la page plusieurs fois dans une même réponse, la réponse a une seule carte, pour la dernière version, et les enregistrements précédents figurent parmi ses étapes).
- **Ouvrir**, qui l’ouvre sur sa propre page, **Modifier** (le crayon) et **Plein écran**.
- pour une feuille de calcul que la réponse a modifiée, **Voir ce qui a changé** : ce que cette réponse a changé, marqué dans la feuille ([Voir ce qui a changé dans une feuille de calcul](#see-what-changed-in-a-spreadsheet)).
- la page elle-même, en fonctionnement, avec ses données, directement dans la carte.

Sur un grand écran, tant que les pages s’affichent à côté de la conversation, la carte reste petite et sa page s’ouvre à côté.

Quand une version plus récente est enregistrée plus tard (dans une réponse ultérieure, ou par vous), l’ancienne carte se limite à sa ligne de titre et indique **une version plus récente existe** : **Ouvrir** affiche la plus récente. Tant que l’agent enregistre de nouveau la page dans la même réponse, sa carte continue d’afficher la version précédente, avec **enregistrement d’une nouvelle version…**. Si la page a été supprimée, la carte l’indique.

Les agents peuvent aussi modifier une page que vous avez gardée : demandez « ajoute une colonne de notes à mon suivi d’habitudes » et l’agent enregistre une nouvelle version. Vos données restent, et les versions plus anciennes restent telles qu’elles étaient.

## Trouver vos pages

Ce que vous gardez appartient à un projet, ou à aucun (voir [Classer par projet](#sort-it-by-project)).

**Dans un projet**, ouvrez ses détails depuis la barre latérale (cliquez sur le nom du projet dans la barre latérale) et choisissez **Fichiers** (voir [Ouvrir les détails d’un projet](/guide/projects#open-a-projects-details)). Ce qui a été gardé dans le projet s’y affiche comme des fichiers du dossier du projet, chacun dans le dossier où se trouve son fichier ; les tableaux de bord s’affichent en haut du dossier propre du projet, après les dossiers et avant les fichiers.

L’onglet **Vue d’ensemble** présente les plus récents dans sa carte **Fichiers**, avec **Tous les fichiers** pour aller plus loin (voir [L’onglet Fichiers d’un projet](/guide/projects#files)).

**En dehors d’un projet**, ce qu’une conversation a produit ou ce que vous y avez gardé reste avec cette conversation : sa carte l’ouvre. Vous pouvez aussi retrouver une page, une image ou une vidéo par son titre ou sa description dans la zone de recherche (Ctrl+K, ⌘K sur Mac) : les résultats des éléments gardés indiquent « Fichiers › Thesis », et la liste **Rechercher dans** y propose **Fichiers conservés** pour les consulter seuls.

Ouvrez-le, et sa propre page propose **Déplacer vers un projet** quand vous voulez le ranger dans un projet.

Dans **Fichiers**, le fichier d’un élément gardé porte un badge qui indique ce que c’est (**Page**, **Diapositives**, **Document**, **Page web**, **Feuille de calcul**, **LaTeX**, **Notebook**, **Diagramme**, **Image**, **Vidéo** ou **Audio**), le nom du fichier et la date de sa dernière modification. Cliquez dessus pour ouvrir l’élément ; son menu ⋯ est celui d’un fichier (voir [Les éléments gardés sont aussi des fichiers](/guide/files-git#kept-things-are-files-too)).

Sur la carte **Fichiers** de la **Vue d’ensemble**, et pour un tableau de bord dans **Fichiers**, un élément s’affiche comme une vignette avec un aperçu : une page telle qu’elle s’ouvre, avec ses données ; des diapositives par leur première diapositive ; un document, une feuille de calcul ou un document LaTeX par le haut de sa première page ou feuille ; une image ou une vidéo par une image fixe.

La vignette indique son titre et la date de sa dernière modification (pour une page web : **Enregistré il y a …** ; voir [Pages web depuis votre navigateur](#web-pages-from-your-browser)), avec des personnes lorsqu’elle est partagée avec des personnes, un globe lorsqu’elle est publiée et un cylindre lorsqu’elle conserve des données.

Maintenez le pointeur sur son nom pour lire sa description.

Son menu **Plus** (⋯) propose **Modifier** (**Présenter** pour des diapositives), **Renommer**, **Ouvrir la page d’origine** (une page web enregistrée), **Partager avec des personnes** (voir [Partager avec des personnes](#share-with-people)), **Déplacer vers un autre projet**, **Dupliquer** (une copie sans ses données), **Transformer en** (des diapositives, un document ou une page créés à partir de l’élément par un agent : voir [Créé avec l’IA à partir d’un type](#made-with-ai-from-a-kind)), **Télécharger au format** (voir [Exporter vers un fichier](#export-to-a-file)) et **Supprimer**.

Celui d’une image, d’une vidéo ou d’un son propose **Démarrer une session avec ce fichier**, **Partager avec des personnes**, **Déplacer vers un autre projet**, **Télécharger**, **Afficher dans le Finder**, **Afficher dans l’Explorateur de fichiers** ou **Afficher dans le dossier** (dans l’app de bureau), **Réécrire son titre et sa description** et **Supprimer**.

Dans la barre au-dessus des fichiers, **Rechercher dans « Thesis »** limite l’affichage aux noms qui correspondent à vos mots, tableaux de bord et fichiers confondus (pour un élément gardé, d’après le nom de son fichier) ; Entrée cherche aussi à l’intérieur des fichiers. Tout le reste de l’onglet Fichiers (le commutateur **En liste** et **En vignettes, avec images**, **Nouveau**, **Importer**, les dossiers) est décrit dans [Travailler avec des fichiers et des dossiers](/guide/files-git#work-with-files-and-folders).

Les sites que vous avez publiés ont leur propre page, [Publié](/published), accessible depuis la zone de recherche et depuis le menu **Part** d’une page (voir [Voir et dépublier ce que vous avez publié](#see-and-unpublish-what-you-published)).

## Pages web depuis votre navigateur

Dans l’app de bureau, **Enregistrer** dans [votre propre navigateur](/guide/web#your-own-browser) garde la page que vous consultez dans les fichiers d’un projet sous forme de copie de lecture, comme l’affiche le mode lecture d’un navigateur : le titre de l’article, une ligne indiquant l’auteur, le site et le jour de parution (lorsque la page le précise), une ligne avec l’adresse d’où elle a été enregistrée et la date, et ce que vous aviez sélectionné (si vous aviez sélectionné quelque chose), cité au-dessus de l’article.

Vient ensuite l’article lui-même, composé dans une colonne d’environ 720 pixels de large, dans une typographie confortable pour une lecture longue : ses titres, son texte, ses listes, ses tableaux, ses citations et son code, ses images centrées avec leurs légendes, et ses vidéos.

Les menus du site, les publicités, les commentaires, les scripts et l’aspect ne sont pas conservés ; l’adresse l’est, si bien que l’original peut toujours être ouvert.

Ses images sont téléchargées et conservées avec la page, jusqu’à 40 d’entre elles, 8 Mo chacune et 60 Mo au total, afin que la copie subsiste lorsque les images du site auront disparu ; une image qui n’a pas pu être récupérée (un site qui refuse, un fichier trop volumineux, une image au-delà de ces limites) s’affiche depuis le web tant qu’elle y est.

Une vidéo YouTube ou Vimeo s’affiche sous forme de son image, qui se lit par-dessus la page lorsque vous cliquez dessus ; une vidéo d’un autre site connu (Loom, Dailymotion…) est un lecteur dans la page, avec un lien en dessous pour ouvrir la vidéo sur son site ; un fichier vidéo se lit dans la page. Le thème clair ou sombre suit celui de l’app, comme pour toutes les pages.

Lorsque la page n’a pas d’article que le mode lecture puisse trouver (une app, une liste, un tableau de bord), la copie est le texte de la page, sous forme de document. Un message en bas indique qu’elle est gardée (« Enregistré dans les fichiers de Thesis »), avec **Ouvrir** pour y accéder.

Le **▾** à côté de **Enregistrer** (**Choisir un projet où enregistrer**) indique où elle est placée : chacun de vos projets (ou un dossier à l’intérieur), ou **Aucun projet** ; votre choix est repéré dans le menu, et **Enregistrer** utilise celui que vous avez choisi en dernier sur cet ordinateur.

Sans projet choisi, un message indique « Enregistré. Choisissez un projet à côté d’Enregistrer pour garder des copies dans ses fichiers. » Un clic droit sur une image dans une page propose **Enregistrer l’image dans Thesis** (ou **Enregistrer l’image**, sans projet choisi).

Une page web enregistrée est un élément gardé comme les autres. Elle s’affiche dans les **Fichiers** de son projet comme un fichier .html avec un badge **Page web**, et n’est pas comptée parmi les pages ni les documents. Enregistrée avec **Aucun projet**, elle reste sans projet : la zone de recherche (Ctrl+K) la trouve, et **Déplacer vers un projet** sur sa propre page la range dans un projet.

Ouvrez-la pour la lire, ou pour la modifier comme n’importe quelle page (voir [Modifier une page vous-même](#change-a-page-yourself)). **Ouvrir la page d’origine** dans le menu **Plus** (⋯) de la page ouverte ouvre l’adresse d’où elle a été enregistrée, dans votre propre navigateur dans l’app de bureau et dans un nouvel onglet ailleurs (la ligne d’adresse de la copie y mène aussi). **Dupliquer** conserve l’adresse avec la copie.

### Listes de ce que garde votre navigateur

Ce que votre propre navigateur garde pour vous a des panneaux dans la page **Navigateur** de l’app de bureau, sous son **Menu** (⋯) : **Historique**, **Téléchargements**, **Favoris**, **Lire plus tard** et **Points forts**. Chacun s’ouvre aussi par son adresse (`/browser?panel=bookmarks`, `later`, `downloads`, `history` ou `highlights`). Chacun a sa propre section dans [Recherche et navigateur](/guide/web) :

- **Favoris** : vos favoris et leurs dossiers, à ouvrir, organiser et retirer (voir [Favoris](/guide/web#bookmarks)).
- **Lire plus tard** : les pages que vous avez mises de côté, les plus récentes d’abord, chacune avec son site et la date d’ajout.
  - Cliquez sur l’une d’elles pour l’ouvrir dans votre propre navigateur ; **Marquer comme lu** la retire de la liste et **Retirer** l’oublie, et **Afficher les lus** ramène les pages que vous avez lues, où **Marquer comme non lu** la remet en attente (voir [Lire plus tard](/guide/web#read-later)).
- **Historique** : les pages que vous avez consultées, les plus récentes d’abord, regroupées par jour (**Aujourd’hui**, **Hier**, puis la date), avec **Retirer de l’historique** et **Afficher les plus anciens** (voir [Historique](/guide/web#history)).
- **Points forts** : les mots que vous avez marqués sur les pages avec **Surligner** dans le menu contextuel du navigateur, regroupés par page, chacun avec votre note et **Copier**, **Ajouter une note** (ou **Modifier la note**) et **Supprimer**.
  - **Créer des cartes**, sur une page, crée des cartes de révision à partir de ses points forts et de ses notes pour la page [Étude](/guide/web#study) (voir [M’interroger sur cette page](/guide/web#quiz-me-on-this-page)) ; **Interroger un agent à leur sujet**, sur une page, démarre une session avec l’adresse de la page et ses points forts cités (voir [Points forts](/guide/web#highlights)).
- **Téléchargements** : les fichiers que votre navigateur a téléchargés, les plus récents d’abord, regroupés par jour, chacun avec le dossier où il a été enregistré (**Enregistré dans** …) ou **Échec** ; **Ouvrir l’adresse d’origine** ouvre la page d’où il a été téléchargé ; **Retirer de la liste** le retire de cette liste seulement, le fichier reste où il est (voir [Téléchargements](/guide/web#downloads)).

### Qui peut les voir

Vos favoris, votre liste Lire plus tard, vos téléchargements, votre historique et vos points forts ne sont visibles que de vous. Ils ne sont jamais copiés parmi ce que vous gardez, ne sont pas comptés dans un projet, et les agents n’y ont pas accès. Une page web enregistrée est différente : c’est un élément gardé comme les autres, si bien que les agents peuvent la lire comme ils lisent le reste de ce que vous gardez, et la retrouver par son titre et sa description.

N’enregistrez une page que si cela ne vous dérange pas qu’un agent lise son texte. L’adresse d’où elle provient est conservée avec elle, sans aucune information de connexion dans l’adresse.

## Descriptions

Outre son titre, chaque élément que vous gardez a une description : deux ou trois phrases, 100 mots au plus, sur ce que c’est et à quoi cela sert. La zone de recherche et les agents trouvent les éléments par leur description autant que par leur titre ; vous pouvez donc chercher ce dont il s’agit plutôt que son nom.

- **Les agents en rédigent une** pour tout ce qu’ils enregistrent pour vous, et une nouvelle lorsque la nature de l’élément change.
- **Les pages que vous gardez** depuis une conversation, ainsi que les documents, feuilles de calcul, diapositives et autres que vous créez à partir d’un de vos fichiers (voir [Ajouter vos fichiers](#add-files-of-yours)), reçoivent une description du modèle d’appoint (voir [Paramètres → Modèles](/settings?s=models)), qui lit le début de chacun en arrière-plan, un à la fois.
  - Ce qu’une session confidentielle a enregistré n’est lu que par un modèle d’appoint exécuté sur cet ordinateur. Une page que vous créez vide avec **Nouveau** n’en a aucune tant que vous n’en écrivez pas une.
- **Les images, vidéos et sons** reçoivent la leur avec leur titre (voir [Titres et descriptions](#titles-and-descriptions)).
- **Écrivez-la ou modifiez-la vous-même** : **Renommer** dans le menu **Plus** (⋯) d’une vignette sur la **Vue d’ensemble** du projet, **Modifier le titre et la description** dans le menu **Plus** (⋯) d’une page ouverte, ou cliquez sur le titre de ce que vous avez ouvert.
  - Une vignette affiche sa description lorsque vous maintenez le pointeur sur son nom. La zone de recherche examine aussi les descriptions ; le champ **Rechercher dans « … »** dans Fichiers examine les noms.

## Classer par projet

Tout ce que vous gardez appartient à un projet, ou à aucun (voir [Projets et connaissances](/guide/projects)) :

- Ce qu’un agent enregistre (une page, des diapositives, un document, une feuille de calcul, un document LaTeX) va dans le projet de sa session, lorsque la session est dans un projet. Dans une session sans projet, cela reste avec la conversation.
- Ce que vous gardez vous-même (**Garder** sur une page, **Garder** sous une image, une vidéo ou un son) demande où le placer lorsque vous avez des projets, avec le projet de la session en premier ; sans projet, c’est gardé aussitôt.
- **Nouveau** dans les **Fichiers** d’un projet crée l’élément dans ce projet ; **Dans un projet** dans la fenêtre Nouveau en choisit un autre, ou **Aucun projet** (voir [Créer une page](#make-a-page)).
- Les fichiers que vous déposez sur les **Fichiers** d’un projet vont dans son dossier comme des fichiers (voir [Ajouter vos fichiers](#add-files-of-yours)).
- Pour déplacer un élément, ouvrez sa page puis **Plus** (⋯) → **Déplacer vers un projet** (**Déplacer vers un autre projet** sur une vignette), et choisissez un projet, un dossier à l’intérieur d’un projet ou **Aucun projet**. « Déplacé vers Thesis » le confirme.
  - Son fichier dans le dossier du projet suit (vers la Corbeille avec **Aucun projet**) ; ses versions, ses données et ses adresses restent. Déplacer le fichier lui-même dans **Fichiers** déplace aussi l’élément (voir [Les éléments gardés sont aussi des fichiers](/guide/files-git#kept-things-are-files-too)).

Les détails d’un projet montrent ce qu’il contient dans ses onglets **Vue d’ensemble** et **Fichiers** (voir [Les détails d’un projet](/guide/projects#a-projects-details)). Supprimer un projet conserve ce qu’il contenait, sans projet : la zone de recherche le trouve, et sa propre page peut le déplacer dans un autre projet. Les fichiers qu’ils avaient restent dans le dossier comme de simples fichiers.

Pour garder votre propre ordre, créez de vrais dossiers dans les **Fichiers** du projet (**Nouveau** → **Nouveau dossier**) et faites-y glisser des fichiers : ce sont des dossiers ordinaires du dossier du projet, comme partout dans [Travailler avec des fichiers et des dossiers](/guide/files-git#work-with-files-and-folders). Pour importer un dossier entier de cet ordinateur, importez-le (**Importer** → **Importer un dossier**) ou déposez-le sur l’onglet **Fichiers**.

## Images, vidéos et sons que vous gardez

Les images, vidéos et sons que les agents créent pour vous restent dans le dossier de la session (voir [Demander une image, ou en faire modifier une](/guide/documents-voice#ask-for-a-picture-or-have-one-changed), [Demander une vidéo](/guide/documents-voice#ask-for-a-video) et [Demander de la musique, une voix ou un son](/guide/documents-voice#ask-for-music-a-voice-or-a-sound)).

Pour en garder un, cliquez sur **Garder** en dessous dans la conversation (avec des projets, choisissez celui où il va) : une copie est conservée, qui reste après le nettoyage du dossier de la session, et un modèle en rédige le titre et la description (voir [Titres et descriptions](#titles-and-descriptions)).

Dans un projet, il reçoit aussi un fichier dans le dossier du projet, ou dans un dossier que vous choisissez à l’intérieur ; lorsque l’image était déjà un fichier de ce dossier, ce fichier est utilisé, sans copie (voir [Les éléments gardés sont aussi des fichiers](/guide/files-git#kept-things-are-files-too)).

« Enregistré ; un titre et une description sont en cours de rédaction » le confirme (« Enregistré dans les brouillons ; … » avec un dossier choisi), puis le bouton affiche **Gardée** et l’ouvre.

Vos propres images, vidéos et sons suivent le même chemin : importez-les dans les **Fichiers** d’un projet, où ce sont des fichiers comme les autres, ou utilisez **Importer des fichiers** dans la fenêtre Nouveau pour les faire garder avec un titre et une description rédigés pour eux (voir [Ajouter vos fichiers](#add-files-of-yours)).

Ce que vous avez gardé dans un projet s’affiche dans ses **Fichiers** sous la forme de son fichier, avec un badge **Image**, **Vidéo** ou **Audio** ; cliquez dessus pour l’ouvrir (voir [Ouvrir une image, une vidéo ou un son](#open-an-image-a-video-or-a-sound)).

Sur la **Vue d’ensemble** du projet, il s’affiche comme une vignette avec une image fixe et son nom (pendant la rédaction, « Rédaction de son titre… ») ; la vignette d’une vidéo indique sa durée sur l’image fixe, et celle d’un son montre sa forme d’onde.

Le menu **Plus** (⋯) de la vignette propose :

- **Démarrer une session avec ce fichier**, **Partager avec des personnes** (voir [Partager avec des personnes](#share-with-people)), **Déplacer vers un autre projet** et **Télécharger**.
- **Afficher dans le Finder**, **Afficher dans l’Explorateur de fichiers** ou **Afficher dans le dossier** (dans l’app de bureau).
- **Réécrire son titre et sa description** et **Supprimer**, qui le retire de ce que vous avez gardé (le fichier d’où il a été enregistré, s’il est toujours là, reste) et met son fichier du dossier du projet dans la Corbeille (jamais un fichier qui était déjà le vôtre).

L’app garde ainsi des images (PNG, JPEG, WebP, GIF, AVIF), des vidéos (MP4, WebM, MOV) et des sons (MP3, WAV, M4A, AAC, OGG, OPUS, FLAC), jusqu’à 1 Go chacun et 5 000 au total, dans le dossier de données de l’app. Les agents peuvent travailler à partir de ce que vous avez gardé : demandez « utilise l’image du bateau que j’ai gardée pour une carte d’anniversaire », et l’agent la retrouve.

## Titres et descriptions

Chaque image ou vidéo que vous gardez reçoit un titre et une description rédigés par un modèle qui voit les images : il regarde l’image, ou dix images de la vidéo réparties du début à la fin et réunies en une seule image, avec les mots à partir desquels elle a été créée comme indice.

Pour un son, qu’il ne peut pas entendre, le titre et la description sont rédigés à partir de ce qui a servi à le créer (ses mots, ses paroles ou son script, le modèle qui l’a créé), et rien du son lui-même n’est envoyé au modèle. Ils sont rédigés dans la langue de l’app.

Choisissez le modèle dans **[Paramètres → Capacités → Images, vidéo et audio → Légendes de ce que vous gardez](/settings?s=images&find=Captions%20for%20what%20you%20keep)** :

- **Où elle s’exécute** :
  - **Automatique** (un modèle économique via OpenRouter si vous avez une clé OpenRouter, Gemini Flash Lite de Google en premier ; sinon Claude Haiku via votre connexion à Claude Code si vous y êtes connecté, sinon l’un de vos modèles Custom qui voit les images)
  - **OpenRouter** (tout modèle de son catalogue qui voit les images : **Choisir un modèle** ouvre la liste pour la recherche), **Claude** (**Claude Haiku**, **Claude Sonnet** ou **Claude Opus**, via votre connexion à Claude Code), **Ollama** ou **vLLM** (un modèle sur cet ordinateur qui voit les images, depuis [Paramètres → Modèles](/settings?s=models))
  - **Vos points d’accès** (le modèle d’un point d’accès compatible OpenAI ; on ne sait pas s’il voit les images, il indique donc « peut-être sans vision »).
- **Modèle** : pour Claude, Ollama, vLLM et vos points d’accès, le modèle à utiliser.
- Sous ces réglages, « Rédigé par » et le modèle utilisé, ou la raison pour laquelle aucun modèle ne peut les rédiger pour le moment.

Leur rédaction coûte une fraction de centime via OpenRouter, et rien avec un modèle sur cet ordinateur. Les images d’une vidéo nécessitent ffmpeg sur l’ordinateur où l’app s’exécute ; sans lui, la section l’indique, et les vidéos reçoivent leur titre et leur description à partir des mots à partir desquels elles ont été créées, et s’affichent sans image fixe. ffmpeg donne aussi à un son sa durée et sa forme ; sans lui, la carte d’un son affiche une icône à la place.

Quand aucun modèle n’a pu les rédiger, ils proviennent des mots à partir desquels l’image, la vidéo ou le son a été créé (ou du nom de son fichier), et sa page l’indique, avec **Réessayer** et **Choisir le modèle**. Vous pouvez aussi rédiger les vôtres : **Modifier le titre et la description** sur sa page. Ce que vous écrivez reste, jusqu’à ce que vous choisissiez **Les réécrire**.

## Ouvrir une image, une vidéo ou un son

Une image, une vidéo ou un son s’ouvre sur une page qui lui est propre.

![Une image conservée sur sa propre page : l’image, son titre et sa description, les commentaires, et ce à partir de quoi elle a été créée](images/library-media.webp)

La barre du haut contient :

- la flèche de retour (**Vos images conservées**, **Vos vidéos conservées** ou **Vos sons conservés**), qui mène aux **Fichiers** de son projet, ou à la page de démarrage quand elle n’est dans aucun projet.
- son titre, avec « Une image », « Une vidéo » ou « Audio » et sa durée en dessous.
- **Démarrer une session avec ce fichier** : la page de démarrage s’ouvre avec lui dans la zone de message, si bien que la nouvelle session le reçoit avec votre premier message. Écrivez ce que vous voulez en faire, par exemple « fais une affiche à partir de cette image », et envoyez.
- **Modifier** : une image, une vidéo ou un son, dans son éditeur (voir [Modifier des images et des vidéos](#edit-pictures-and-videos)).
- **Part** : avec des personnes, chacune par un lien qui lui est propre, avec leur nombre à côté (voir [Partager avec d’autres personnes](#share-with-people)).
- **Télécharger**, et **Plus** (⋯), qui contient :
  - **Modifier son son** (celui d’une vidéo, dans l’[éditeur de son](#the-sound-editor), enregistré comme un nouveau son), **Modifier le titre et la description** et **Les réécrire**.
  - **Versions précédentes** (quand elle a été écrasée par un enregistrement : voir [Revenir à une version précédente](#go-back-to-an-earlier-version)) et **Ouvrir sa session** (la conversation à partir de laquelle elle a été enregistrée).
  - **Afficher dans le Finder**, **Afficher dans l’Explorateur de fichiers** ou **Afficher dans le dossier** (dans l’app de bureau), **Déplacer vers un projet** (le projet où elle se trouve s’affiche à côté) et **Supprimer**.

En dessous, l’image (cliquez dessus pour la voir en taille réelle), ou la vidéo ou le son, à lire (un son dans un grand lecteur, avec sa forme pour avancer, le temps et la vitesse), et à côté (en dessous sur un téléphone) :

- son titre et sa description, avec le crayon pour les modifier, et le modèle qui les a rédigés.
- **Commentaires** : sur un endroit de l’image (une épingle numérotée dessus), à un moment de la vidéo ou du son (un repère le long de sa durée), ou sur l’ensemble.
  - **Ajouter un commentaire**, puis cliquez sur l’image à l’endroit voulu (ou laissez-le sur toute l’image) ; le commentaire d’une vidéo ou d’un son se place au moment où elle en est (**Sur toute la vidéo à la place**, ou **Pour l’instant, il est en**).
  - Cliquez sur le moment d’un commentaire pour y aller, ou sur une épingle pour choisir son commentaire ; répondez, résolvez, modifiez ou supprimez comme dans un document. Les commentaires des personnes avec qui vous l’avez partagé apparaissent sous leur nom, et les agents les lisent et y répondent ;
- **Créé avec** (le modèle qui l’a créé), **À partir des mots** (ce à partir de quoi il a été créé), sa **Taille**, sa **Longueur** (une vidéo, un son), la taille de son **Fichier**, la date où il a été **Gardée**, et **Enregistré par** quand une personne avec qui vous l’avez partagé a enregistré cette version (avec **Versions précédentes**).
- pour une vidéo, **Les images à partir desquelles sa description a été rédigée** : les dix images vues par le modèle (cliquez pour les voir en taille réelle).
- pour un son, **Chanté ou parlé** : les paroles d’une chanson, ou les mots lus à voix haute.

## Créer une page

Dans les détails d’un projet, **Fichiers** → **Nouveau**, puis **Document**, **Diapositives**, **Feuille de calcul**, **Page**, **Design**, **LaTeX**, **Diagramme**, **Tableau de bord** ou **Image**, crée un élément de votre cru dans ce projet. Les actions **Nouvelle page**, **Nouveau document**, **Nouvelles diapositives**… de la zone de recherche (Ctrl+K) ouvrent la même fenêtre sur la page de démarrage ([Nouvelle page](/?new=1)).

![La fenêtre Nouveau sur son premier type, Page : une zone pour la décrire à un agent, et les modèles prêts à l’emploi en dessous](images/library-new.webp)

Ce qui s’ouvre liste les types sur son côté gauche (en haut sur un téléphone), pour que vous puissiez encore changer ce que vous voulez créer :

- **Page**.
- **Design** : une affiche, un flyer, une publication pour les réseaux sociaux ou une carte (voir [Designs : affiches, flyers et publications pour les réseaux sociaux](#designs-posters-flyers-and-social-posts)).
- **Diapositives** (voir [Créer des diapositives](#make-slides)).
- **Document**, **Feuille de calcul**, **LaTeX**, **Notebook** et **Diagramme** (voir [Documents](#documents), [Feuilles de calcul](#spreadsheets), [Documents LaTeX](#latex-documents), [Notebooks](#notebooks) et [Diagrammes](#diagrams)).
- **Tableau de bord** : un tableau de bord vide, où épingler des cartes de réponse (voir [Tableaux de bord](#boards)).
- **Image** : une image vierge. Choisissez sa taille et son arrière-plan, et l’éditeur d’images s’ouvre dessus.

Une ligne en haut dit ce qu’est chaque type, puis viennent deux manières de le créer : le décrire dans la zone sous cette ligne, pour qu’un agent le crée, ou choisir son point de départ sous **Ou partir de**, chacun dessiné tel qu’il sera. Pour une page :

1. Sous **Ou partir de**, choisissez le point de départ :
   - **Page vierge** : un titre et quelques mots, sur lesquels construire.
   - **Notes** : une page où écrire, enregistrée au fil de la frappe.
   - **Liste de tâches** : des choses à faire, cochées au fur et à mesure.
   - **Suivi** : un nombre par jour, avec les 30 derniers jours dessinés.
   - Des pages composées des blocs et des bases de données de l’éditeur, à modifier comme tout ce que vous créez :
     - **Notes de réunion** : l’ordre du jour, les décisions et les actions à mener.
     - **Plan de projet** : objectifs, jalons, et tâches sur un tableau et une frise chronologique.
     - **Wiki** : une table des matières, des personnes, des questions et réponses.
     - **Journal** : une entrée par jour sur un calendrier, chacune sur sa propre page.
     - **Liste de lecture** : une galerie de livres avec leur statut et leur note.
     - **Plan de voyage** : des jours sur un calendrier, ce qu’il faut emporter, un budget qui s’additionne.
     - **Suivi d’habitudes** : une ligne par jour, une case par habitude, un score calculé.
   - **Importer une page**, la dernière carte : une page créée à partir de Markdown, d’un export Notion (un .zip de **Markdown & CSV**, avec ses bases de données), d’un fichier Word ou d’une page web, qui s’ouvre dans **Modifier**.
2. Changez son **Nom**, en bas, si vous le souhaitez.
   - Avec des projets, **Dans un projet**, sous la liste de gauche (sous les cartes sur un téléphone), indique où elle ira (le projet des Fichiers où vous étiez, et le dossier ouvert à cet endroit, ou le projet choisi sur la page de démarrage, ou **Aucun projet**) : cliquez dessus pour en choisir un autre, ou un dossier à l’intérieur d’un projet.
   - Cliquez sur **La créer**, ou double-cliquez sur une carte pour la créer immédiatement. Une page vierge s’ouvre dans **Modifier** ; les autres s’ouvrent prêtes à l’emploi.

Les diapositives partent de l’aspect que vous choisissez, ou d’un fichier à vous avec **Ouvrir un fichier PowerPoint**, la dernière carte (.pptx ; voir [Créer des diapositives](#make-slides)).

Un document, une feuille de calcul ou un document LaTeX démarre vide, à part son nom (un document LaTeX à partir du modèle que vous choisissez, un article si vous n’en choisissez pas d’autre), ou à partir d’un fichier à vous : **Ouvrir un fichier Word, PDF ou texte** (.docx, .pdf, .md, .txt ou .html), **Ouvrir un fichier Excel ou CSV** (.xlsx, .ods, .csv ou .tsv) ou **Ouvrir un fichier .tex ou .zip** (un fichier LaTeX, ou un projet entier dans un .zip).

Un notebook démarre avec son nom en titre et une cellule de code vide, ou à partir de **Ouvrir un notebook (.ipynb)**. Un diagramme démarre comme une page vierge, ou à partir de **Ouvrir un fichier draw.io ou Mermaid** (voir [Créer un diagramme](#make-a-diagram)). Le fichier devient une page de son type ; le fichier lui-même reste tel qu’il était.

Pour modifier le fichier lui-même, ouvrez-le dans Fichiers : il s’ouvre dans le même éditeur et s’enregistre dans le fichier (voir [Modifier des fichiers Word, Excel, CSV et LaTeX](/guide/files-git#edit-word-excel-csv-and-latex-files)).

Ou décrivez ce que vous voulez dans la zone du haut, **Décrivez-le, et un agent le crée** (« une liste de bagages pour une semaine de randonnée », « un budget mensuel pour deux »), et cliquez sur **Créer avec l’IA** (ou appuyez sur Entrée) : une session démarre aussitôt, et son agent le crée et le garde sous le nom que vous avez donné, dans le projet choisi sous **Dans un projet**.

L’agent et le modèle sont ceux que vous avez choisis en dernier sur la page de démarrage.

Pour une page, un design, des diapositives, un document, une feuille de calcul ou un diagramme, la zone affiche en dessous les types que l’on demande le plus souvent aux agents (une liste de bagages, une présentation pour des investisseurs, une lettre de motivation, un budget, un organigramme…), et **Autres types** pour tous les types qu’un agent sait bien créer ([Créé avec l’IA à partir d’un type](#made-with-ai-from-a-kind)).

Le type que vous choisissez est marqué (cliquez de nouveau dessus pour le retirer), et la zone indique ce qu’il faut dire à son sujet : dites de quoi il s’agit si vous le souhaitez, puis **Créer avec l’IA**. Tant que la zone contient des mots ou un type, **Le créer vous-même**, à côté de **Créer avec l’IA**, crée à la place ce qui est choisi sous **Ou partir de**.

**Importer des fichiers**, en bas à gauche (le bouton d’importation en bas sur un téléphone), ajoute à la place des fichiers à vous, autant que vous en choisissez, chacun devenant ce qu’il est, dans le projet indiqué sous **Dans un projet** (voir [Ajouter vos propres fichiers](#add-files-of-yours)).

## Ajouter vos propres fichiers

Déposez des fichiers de votre ordinateur n’importe où dans les **Fichiers** d’un projet pour les ajouter : autant que vous voulez, ou des dossiers entiers (avec leurs fichiers et leurs dossiers vides). Tant qu’ils sont au-dessus de l’onglet, une ligne indique où ils iront : « Déposer pour ajouter à “Thèse” ».

Sans souris, utilisez **Importer** dans la barre au-dessus des fichiers : il ajoute des fichiers, et son ▾ (**Autres façons de téléverser**) propose **Importer des fichiers** et **Importer un dossier**, que **Nouveau** propose aussi. Sur un téléphone, le **+** rond en bas (**Ajouter à ce dossier**) offre les mêmes choix.

Ils sont importés comme le décrit [Importer des fichiers et des dossiers](/guide/files-git#upload-files-and-folders) : le panneau **Imports** en bas à droite montre chaque fichier au fil de l’envoi, et si un nom est déjà pris, il demande s’il faut **Remplacer**, **Ignorer les existants** ou **Annuler**.

- Les fichiers vont tels quels dans le dossier affiché, sans être transformés en documents : un PDF reste un PDF, un fichier Word reste un fichier Word. Un dossier arrive avec ses fichiers. Ils apparaissent sous forme de vignettes parmi les autres fichiers du projet, chacune avec sa première page ou l’image elle-même.
- Un fichier Word, Excel, CSV ou LaTeX dans **Fichiers** s’ouvre dans les éditeurs de l’app et s’enregistre dans le fichier lui-même (voir [Modifier des fichiers Word, Excel, CSV et LaTeX](/guide/files-git#edit-word-excel-csv-and-latex-files)).
- Pour garder votre propre ordre, créez des dossiers dans les **Fichiers** du projet (**Nouveau** → **Nouveau dossier**) et faites-y glisser des fichiers.

Pour qu’un de vos fichiers soit plutôt transformé en page de l’app, utilisez **Importer des fichiers** dans la fenêtre Nouveau (voir [Créer une page](#make-a-page)). Chaque fichier devient ce qu’il est, dans le projet, sous **Dans un projet** :

- Les documents et assimilés deviennent des pages de leur type, comme **Nouveau** les crée à partir d’un fichier (voir [Créer une page](#make-a-page)), jusqu’à 30 Mo :
  - Un fichier Word (.docx), Markdown, texte ou une page web (.html) devient un document.
  - Un fichier Excel, OpenDocument ou CSV devient une feuille de calcul, et un fichier PowerPoint (.pptx) des diapositives.
  - Un fichier .tex ou le .zip d’un projet LaTeX devient un document LaTeX, et un notebook Jupyter (.ipynb) un notebook.
  - Un fichier draw.io (.drawio, .drawio.svg ou .drawio.png) ou Mermaid (.mmd) devient un diagramme.
- Une image, une vidéo ou un son est gardé avec un titre et une description rédigés pour lui (voir [Titres et descriptions](#titles-and-descriptions)) : jusqu’à 1 Go. Un fichier que l’app a déjà, le même sous un autre nom, n’est pas gardé deux fois : elle indique « Déjà gardé ».
- Tout autre fichier (un PDF, un .zip qui n’est pas un projet LaTeX, un fichier trop volumineux pour devenir un document) n’est pas gardé ainsi : le panneau l’indique, et pour le garder, déposez-le dans les **Fichiers** d’un projet, où il ira dans le dossier du projet.

Un petit panneau en bas à droite montre chacun de ces fichiers au fil de l’envoi : la part déjà envoyée, puis ce qu’il est devenu et dans quel projet, ou la raison pour laquelle il n’a pas pu être ajouté, en termes simples. Cliquez sur un fichier pour ouvrir ce qu’il est devenu. **Annuler** arrête les fichiers pas encore ajoutés, et ✕ à côté de l’un d’eux arrête celui-là.

Quelques fichiers partent à la fois, les autres attendent leur tour, et un gros fichier part en morceaux, pour qu’une connexion lente ou coupée ne le perde pas.

Dans l’app de bureau, sur cet ordinateur, un fichier choisi ainsi est déplacé plutôt que copié : l’original d’un document créé à partir de lui va dans la Corbeille de l’app, où **Remettre** le ramène (voir [Supprimer et remettre](/guide/files-git#delete-and-put-back)).

L’exception est une page qui n’a pas pu garder tout le fichier (les notes de bas de page d’un fichier Word, les graphiques d’un fichier Excel, un fichier LaTeX qui lit d’autres fichiers de son dossier) : le fichier reste alors où il était, et le panneau indique ce qui manque à la page.

Un fichier se trouvant dans le dossier d’un projet, dans les dossiers de l’app ou dans ceux du système est copié, et son original reste en place. Dans un navigateur, et dans l’app de bureau sur les pages d’une autre machine (voir [Utiliser d’autres machines depuis une seule app](/guide/devices#use-other-machines-from-one-app)), les fichiers sont importés et les originaux restent où ils étaient.

## Ouvrir une page

Une page s’ouvre en plein écran dans l’app, sur une page à part. La barre du haut contient :

- la flèche de retour (**Retour aux fichiers de Thèse** pour une page dans un projet, qui ouvre les détails du projet sur **Fichiers** ; **Retour** pour une page sans projet, qui mène à la page de démarrage).
- le titre de la page, et dessous sa version, la date de sa dernière modification et la quantité de données qu’elle garde. Cliquez sur le titre pour modifier son titre et sa description.
- **Utiliser**, **Modifier** et **Code**, ainsi que les tailles **Ordinateur**, **Tablette** et **Téléphone** (voir [Modifier une page vous-même](#change-a-page-yourself)).
- **Versions** (l’horloge) : ses versions antérieures (voir [Revenir à une version antérieure](#go-back-to-an-earlier-version)).
- **Exporter** : la page en PDF, en document Word ou en page web (voir [Exporter vers un fichier](#export-to-a-file)).
- **Part** : **Partager avec des personnes** (chacune par son propre lien, pour commenter ou modifier), son adresse propre pour votre téléphone, et sa publication à un lien (voir [Partager avec des personnes](#share-with-people), [Utiliser une page sur votre téléphone](#use-a-page-on-your-phone) et [Publier une page](#publish-a-page)).
- **Demander** : un agent modifie la page sous vos yeux (voir [La modifier en demandant à un agent](#change-it-by-asking-an-agent)).
- **Plus** (⋯) :
  - **Ce qu’elle garde** (voir [Les données qu’une page garde](#the-data-a-page-keeps)), **Verrouiller la page** et **Lié depuis…** (voir [Verrouiller une page, et les pages qui y renvoient](#lock-a-page-and-the-pages-that-link-to-it)), **Modifier le titre et la description**, **Dupliquer**, **Transformer en**
  - **Déplacer vers un projet** (avec des projets ; le projet où elle se trouve s’affiche à côté), **Ouvrir la page d’origine** (une page web enregistrée), **Ouvrir dans un nouvel onglet** (ouvre la page à sa propre adresse) et **Supprimer**.
  - En bas, le nombre de mots de la page, ses caractères, et le temps de lecture approximatif.

Sur un téléphone, **Utiliser**, **Modifier** et **Code** sont des icônes, **Part** est l’icône de partage, **Demander** est l’icône d’étincelles, **Exporter** se trouve sous **Plus** (⋯) sous le nom **Télécharger au format**, et les tailles sont omises (le téléphone fait la taille).

Les présentations, documents, feuilles de calcul, documents LaTeX, notebooks, diagrammes et tableaux de bord s’ouvrent plutôt dans leurs propres éditeurs, avec la même barre (voir [Modifier des diapositives](#edit-slides), [Documents](#documents), [Feuilles de calcul](#spreadsheets), [Documents LaTeX](#latex-documents), [Notebooks](#notebooks) et [Diagrammes](#diagrams)).

Les pages créées avec l’apparence prête à l’emploi de l’app suivent son thème clair ou sombre.

## Exporter vers un fichier

**Exporter** en haut d’une page, de diapositives, d’un document, d’une feuille de calcul, d’un document LaTeX, d’un notebook ou d’un diagramme ouverts (sur un téléphone, **Plus** (⋯) → **Télécharger au format**), ou **Télécharger au format** dans le **Plus** (⋯) de sa vignette sur la **Vue d’ensemble** du projet, l’enregistre comme fichier dans vos téléchargements :

![Le menu Exporter d’une présentation, avec PowerPoint, PDF, images des diapositives et page web](images/library-export.webp)


| Ce que vous exportez | Les fichiers produits |
| --- | --- |
| Un design | **Image (.png)**, **Image (.jpg)**, **PDF à imprimer**, **Page web (.html)** |
| Une page | **PDF**, **Document Word (.docx)**, **Page web (.html)** |
| Des diapositives | **PowerPoint (.pptx)**, **PDF**, **Images des diapositives (.png)**, **Page web (.html)** |
| Un document | **Document Word (.docx)**, **OpenDocument (.odt)**, **PDF**, **Markdown (.md)**, **EPUB (.epub)**, **Texte brut (.txt)**, **Page web (.html)** |
| Une feuille de calcul | **Excel (.xlsx)**, **CSV (.csv)**, **PDF** |
| Un document LaTeX | **PDF**, **Source LaTeX (.tex)**, **Projet LaTeX (.zip)**, **Paquet arXiv (.zip)** |
| Un notebook | **Notebook Jupyter (.ipynb)**, **Script Python (.py)**, **PDF**, **Page web (.html)** |
| Un diagramme | **Image (.png)**, **Image SVG (.svg)**, **PDF**, **Fichier draw.io (.drawio)**, **Page web (.html)** |
| Un tableau de bord | **PDF**, **Markdown (.md)**, **Page web (.html)** |

### Ce que contient chaque fichier

**Un design** :

- **Image (.png)** ou **Image (.jpg)** : exactement sa taille, au double de ses pixels. Un design de plusieurs pages donne une image de chacune, dans un .zip.
- **PDF à imprimer** : chaque page à sa propre taille sur papier. **Page web (.html)**.
- **Télécharger** dans son éditeur propose aussi 1× et 3× et un fond transparent ([Redimensionner et télécharger](#resize-and-download)).

**Une page** :

- **PDF** : tel qu’elle s’affiche, sur papier A4, ou Letter là où c’est la taille habituelle, avec ses données et ses arrière-plans.
- **Document Word (.docx)** : ses titres, paragraphes, listes, tableaux et liens sous forme d’éléments Word natifs, ses graphiques et images sous forme d’images, les valeurs de ses champs sous forme de texte.
- **Page web (.html)** : un fichier que n’importe quel navigateur ouvre, avec son apparence prête à l’emploi.

**Des diapositives** :

- **PowerPoint (.pptx)**, pour PowerPoint, Keynote ou Google Slides. Il contient :
  - chaque diapositive avec ses zones de texte, formes, images (recadrées, aux couleurs modifiées), tableaux (cellules fusionnées comprises), graphiques et groupes toujours modifiables
  - les icônes sous forme d’images qui restent nettes, et les équations sous forme d’images
  - les vidéos de votre appareil sous forme de vidéos PowerPoint (celles de YouTube et de Vimeo sous forme de leur image reliée à la vidéo)
  - les numéros de diapositive et le pied de page, les couleurs et polices du thème, et les notes du présentateur
  - les commentaires (ceux de PowerPoint, les ouverts), les transitions (Morph sous forme de transition PowerPoint) et les animations.
- Il a dans PowerPoint le même aspect qu’ici :
  - Les polices utilisées par vos diapositives sont intégrées au fichier (compressées, comme PowerPoint conserve les polices), si bien qu’un ordinateur qui n’en a aucune les affiche quand même. Les mots passent à la ligne, s’espacent et s’ajustent comme ici.
  - Les graphiques sont mis en page comme ici, avec leurs chiffres dans un classeur à côté pour la commande **Modifier les données** de PowerPoint.
  - Chaque mise en page de l’éditeur est une mise en page de PowerPoint : **Nouvelle diapositive** les propose et **Rétablir la diapositive** remet les éléments d’une diapositive en place.
  - Le pied de page se trouve dans les zones de pied de page de PowerPoint (**Insertion → En-tête et pied de page** les active et les désactive), et vos repères sont ceux de PowerPoint.
  - Les parties interactives et les effets d’une présentation web deviennent des images ou l’équivalent le plus proche dans PowerPoint, et une note après le téléchargement indique ce qui a changé (voir [Des diapositives pour le web ou pour PowerPoint](#slides-for-the-web-or-for-powerpoint)).
- **PDF** : une diapositive par page.
- **Images des diapositives (.png)** : un zip avec une image par diapositive, au double de la taille de la diapositive. **Diapositive → Enregistrer cette diapositive comme image** dans l’éditeur enregistre celle où vous êtes.
- **Page web (.html)** : le diaporama en un seul petit fichier, à présenter depuis n’importe quel navigateur, avec ses polices, images, modèles 3D et vidéos de votre appareil intégrés (vidéos jusqu’à 40 Mo chacune), et ses quiz, son code et ses effets qui fonctionnent.

**Un document** :

- **Document Word (.docx)**, pour Word, Google Docs ou LibreOffice : mis en page comme l’éditeur le fait, si bien que les pages de Word se coupent là où les vôtres se coupent.
  - Ses polices sont intégrées au fichier, comme Word les conserve, si bien que Word sous Windows ou sur Mac les affiche même là où elles ne sont pas installées (Word sur le web affiche la police Office la plus proche de chacune, Arial pour Inter).
  - Ses styles, listes, listes de tâches, citations, code, encadrés, tableaux, images et légendes, équations, table des matières, en-tête et pied de page, liens, commentaires et suggestions arrivent sous forme d’éléments Word natifs.
- **OpenDocument (.odt)** : le fichier propre à LibreOffice, avec son papier, ses styles, listes, tableaux, images, notes de bas de page, en-tête et pied de page, et une table des matières que la commande **Mettre à jour** de LibreOffice remplit avec les numéros de page. Les équations arrivent sous forme de LaTeX.
- **PDF** : à son propre format de papier et avec ses marges, et ses sauts de page.
- **Markdown (.md)** : ses mots, titres, listes, tableaux et liens en texte brut.
- **EPUB (.epub)** : un livre numérique pour Apple Books, Kobo ou n’importe quelle liseuse, avec un chapitre à chaque Titre 1, sa table des matières tirée des titres, et ses images, équations et notes de bas de page à l’intérieur.
- **Texte brut (.txt)** : ses mots seuls, avec les listes et leurs marques, les cellules d’un tableau séparées par des tabulations et les notes de bas de page à la fin. **Page web (.html)**.
- Les modifications suggérées arrivent déjà appliquées, et les commentaires restent dans l’app.

**Une feuille de calcul** :

- **Excel (.xlsx)**, pour Excel, Google Sheets ou LibreOffice : chaque feuille, avec ses formules, formats, largeurs de colonnes et hauteurs de lignes comme ici, lignes figées, filtres, cellules fusionnées, notes, commentaires et graphiques.
  - Ses règles sur l’aspect des cellules et ce qu’elles acceptent suivent (les options colorées d’une liste dans leurs couleurs).
  - L’impression est celle de l’app : son nom en haut, sa ligne d’en-tête sur chaque page, sur la largeur de la page quand elle est large.
  - Excel ne peut pas transporter de polices : ses cellules sont donc en Arial, la police Office la plus proche de celle de l’app.
- **CSV (.csv)** : les valeurs de la première feuille telles qu’elles s’affichent. **PDF** : chaque feuille sous forme de tableau.

**Un document LaTeX** :

- **PDF** : composé par LaTeX, tel que l’aperçu le montre.
- **Source LaTeX (.tex)** : le fichier principal. **Projet LaTeX (.zip)** : chaque fichier et chaque image, à composer ailleurs, par exemple dans Overleaf.
- **Paquet arXiv (.zip)** : d’abord préparé pour arXiv (voir [Le paquet arXiv](/guide/researchers#the-arxiv-package)).

**Un notebook** :

- **Notebook Jupyter (.ipynb)** : ses cellules avec leurs sorties, pour Jupyter, VS Code ou Colab.
- **Script Python (.py)** : son code, son texte en commentaires, chaque cellule marquée `# %%`.
- **PDF** : ses cellules et sorties telles qu’elles s’affichent. **Page web (.html)**.

**Un diagramme** :

- **Image (.png)** : au double de sa taille, sur fond blanc. **Image SVG (.svg)** : nette à toute taille, pour des diapositives, des documents et des sites web, avec ses images à l’intérieur. Un diagramme de plusieurs pages donne une image ou un SVG de chacune, dans un .zip.
- **PDF** : chaque page sur papier à sa propre taille.
- **Fichier draw.io (.drawio)** : chaque page, ses formes, connecteurs et apparences, à ouvrir dans draw.io ou diagrams.net.
- **Page web (.html)** : le diagramme à faire glisser et zoomer, dans n’importe quel navigateur.

**Un tableau de bord** :

- **PDF**, **Markdown (.md)** ou **Page web (.html)**, chaque carte sous son titre avec ses données sous forme de texte et de tableaux. Les cartes elles-mêmes ne se dessinent que dans l’app ; le bouton image en haut du tableau de bord l’enregistre tel qu’il s’affiche (voir [Tableaux de bord](#boards)).

Une version antérieure affichée s’exporte telle quelle. Les PDF et fichiers Word des pages, les PDF des diapositives, documents et feuilles de calcul, et les images des diapositives, sont produits par le navigateur que l’app utilise pour prendre des images ; s’il n’y en a pas, l’app le signale et **Paramètres → Navigateur** permet d’en télécharger un ([Paramètres du navigateur](/settings?s=browser)).

Les diapositives peuvent alors toujours s’imprimer en PDF depuis votre propre navigateur : choisissez **Enregistrer au format PDF** dans sa fenêtre d’impression. Le PDF d’un document LaTeX est produit par LaTeX sur l’ordinateur où l’app s’exécute (voir [Documents LaTeX](#latex-documents)).

Les agents peuvent aussi exporter : demandez « envoie-moi la présentation au format PowerPoint », « fais un PDF de la page du rapport » ou « donne-moi le budget sous forme de fichier Excel », et l’agent vous remet le fichier dans la conversation.

## Designs : posters, flyers et publications pour les réseaux sociaux

Un design est une page composée d’un ou plusieurs plans de travail de taille fixe, comme dans Canva ou Adobe Express : un poster, un flyer, une publication ou une story Instagram, une miniature YouTube, une bannière, une invitation, une carte de visite, un certificat, un menu, une carte postale ou un logo.

Vous y placez où vous voulez du texte, des formes, des images, des icônes et des vidéos, puis vous le téléchargez sous forme d’image ou de PDF à imprimer. Il reste une page que vous conservez : il s’ouvre, s’enregistre, garde ses versions, s’exporte et se publie comme les pages, et son adresse propre l’affiche ajusté à l’écran.

### Créer un design

**Nouveau** dans les **Fichiers** d’un projet, puis **Design** ([ou Nouveau design depuis la zone de recherche](/?new=design)) :

![La fenêtre Nouveau d’un design : ses tailles (Publication Instagram au départ) et les designs prêts à l’emploi pour commencer](images/library-design-new.webp)

1. Choisissez sa taille :
   - le bouton sous **Ou partir de** l’affiche (**Publication Instagram** au départ), et un clic ouvre les tailles : **Réseaux sociaux** (**Publication Instagram**, 1080 × 1080, et **Publication Instagram (portrait)**, 1080 × 1350 ; **Story, Reel ou TikTok**, 1080 × 1920 ; **Publication Facebook** et **Couverture Facebook** ; **Publication X** ; **Bannière LinkedIn** ; **Miniature YouTube**, 1280 × 720, et **Bannière YouTube**)
   - **Imprimer** (**Poster** en A4, A3, US Letter ou 18 × 24 po ; **Flyer (A5)** ; **Invitation (5 × 7 po)** ; **Carte de visite** ; **Certificat** ; **Menu** ; **Carte postale (6 × 4 po)**) ou **Autre** (**Logo**).
   - **Taille personnalisée** prend une largeur et une hauteur en pixels, en millimètres ou en pouces.
2. Choisissez un design prêt à l’emploi pour cette taille (chacun s’affiche tel qu’il sera, avec des textes et des emplacements d’images à remplacer), ou **Partir de zéro**. Les couleurs à côté de la taille le font démarrer avec **Le sien** (ses propres couleurs), celles de **Votre thème**, celles de **Votre marque** (avec un [kit de marque](#your-brand-kit)) ou celles d’une palette (**Coucher de soleil**, **Océan**, **Forêt**…).
3. Changez son **Nom** si vous le souhaitez, puis **La créer** (ou double-cliquez sur le design) : il s’ouvre dans **Modifier**.

Vous pouvez aussi le décrire dans la zone en haut, **Décrivez-le, et un agent le crée** (« un poster pour notre fête de quartier du 14 juin »), ou choisir un type en dessous ou dans **Autres types** (un poster d’événement, un flyer de soldes, une publication avec citation, une miniature YouTube, une invitation de fête ou de mariage, une carte de visite, un certificat, un menu, un logo… : [Créé avec l’IA à partir d’un type](#made-with-ai-from-a-kind)).

L’agent le crée à la taille que vous avez choisie, avec les couleurs et les polices de votre kit de marque si vous en avez un.

### Modifier un design

**Modifier** affiche les pages du design sur un canevas gris, le panneau **Ajouter** à gauche, la sélection à droite, et une barre en haut avec **Annuler**, **Rétablir**, **Redimensionner**, **Télécharger**, **Raccourcis clavier** et le zoom (**Ajuster**, **Zoomer sur la sélection**, ou de 25 % à 400 % ; Ctrl+molette ou un pincement zoome là où se trouve le pointeur, Ctrl+0 ajuste de nouveau, Maj+2 zoome sur la sélection ; faites glisser le canevas en maintenant Espace ou avec le bouton du milieu pour vous déplacer).

![Un design ouvert dans Modifier : le panneau Ajouter à gauche, le plan de travail au milieu, et ses couleurs et ses polices à droite](images/library-design.webp)

- **Sélectionner et déplacer** : cliquez sur un élément pour le sélectionner, puis faites-le glisser où vous voulez. Pendant le déplacement, de fines guides roses montrent son alignement avec les bords et le milieu de la page et avec chaque autre élément de la page (ceux qui sont dans des groupes aussi), et il s’y aimante.
  - entre deux autres éléments d’une rangée, ou à un écart aussi large que le leur, les écarts s’affichent avec leur largeur ; et de petites étiquettes roses indiquent la distance à l’élément le plus proche de chaque côté.
  - Maintenez Alt (⌘ sur un Mac) pour le déplacer sans aimantation, Maj pour le garder sur une ligne droite, et Ctrl (⌥ sur un Mac) pour faire glisser une copie et laisser l’original où il était.
  - Si un élément verrouillé fait partie de la sélection, les autres se déplacent et les éléments verrouillés restent en place (une note l’indique). Les flèches du clavier le décalent d’un pixel (avec Maj, de dix).
- **Redimensionner et faire pivoter** : faites glisser un coin ou un bord ; les coins conservent la forme d’une image, d’une icône, d’un groupe et d’un texte (Maj conserve celle de n’importe quel élément : le bord que vous déplacez le plus mène et l’autre côté suit).
  - Les bords que vous déplacez s’aimantent aux bords et aux milieux des autres éléments et à ceux de la page, ou l’élément prend la même largeur ou la même hauteur qu’un autre (un **=** s’affiche sur les deux), et une étiquette indique sa largeur et sa hauteur ; Alt (⌘ sur un Mac) redimensionne sans aimantation.
  - Un texte redimensionné par un coin grandit avec lui ; par un côté, il se réorganise selon la nouvelle largeur. La poignée ronde en dessous le fait pivoter (Maj : par pas de 15° ; il s’arrête à 0° et par pas de 45°).
- **En choisir plusieurs** : Maj+clic sur chacun, ou faites glisser un cadre sur la page depuis un endroit vide. Déplacez-les ensemble, ou redimensionnez-les tous par un coin du cadre qui les entoure.
- **Calques** : le dernier onglet de **Ajouter** (ou **Calques** dans le menu du clic droit) liste ce qui se trouve sur la page, le premier plan en haut, et les groupes avec ce qu’ils contiennent.
  - Cliquez sur un calque pour le sélectionner (Maj+clic ou Ctrl+clic en sélectionne plusieurs), pointez-en un pour le voir entouré sur la page, et faites-en glisser un vers le haut ou le bas pour le mettre devant ou derrière ceux qui sont à côté (sur un téléphone, par la poignée à sa gauche).
  - L’œil le masque : il reste dans le design, mais il ne s’affiche pas, un clic sur la page ne le sélectionne pas, et les téléchargements l’omettent (Ctrl+Maj+H masque ou affiche la sélection). Le cadenas le garde en place.
  - Double-cliquez sur un nom (ou sur le crayon de l’élément sélectionné) pour lui donner un nom de votre choix ; un nom vide rend celui de son type.
- **La barre au-dessus de la sélection** :
  - **Modifier l’image** et **Recadrer** pour une image, **Modifier la vidéo** pour une vidéo, **Groupe** pour plusieurs éléments, **Dissocier** pour un groupe, **Dupliquer**, **Supprimer**
  - **Le verrouiller en place** (un élément verrouillé peut être sélectionné mais ni déplacé ni modifié avant **Déverrouiller**) et **Plus** (⋯, ou un clic droit, ou la touche menu, ou Maj+F10) : **Couper**, **Copier**, **Coller**, **Dupliquer**, **Supprimer**, **Ordre** (**Avancer d’un plan**, **Mettre au premier plan**, **Reculer d’un plan**, **Mettre à l’arrière-plan**)
  - **Aligner sur la page** et **Aligner entre eux** (bords gauches, centres, bords droits, hauts, milieux, bas ; avec trois éléments ou plus, **Répartir horizontalement** et **Répartir verticalement**), **Verrouiller** ou **Déverrouiller**, **Masquer**, **Groupe** et **Dissocier**
  - **Copier le style** et **Coller le style** (ses couleurs, sa police et ses effets sur un autre élément), **Tout sélectionner**, **Calques** et, dans une conversation, **Demander à l’agent**.
  - Un clic droit sur la page elle-même propose **Coller**, **Tout sélectionner**, **Calques** et **Ajouter une page**.
- **Mots** : double-cliquez dessus (ou appuyez sur Entrée) pour y écrire ; Entrée commence une nouvelle ligne, Échap arrête. Une fois sélectionné, le texte se modifie aussi dans la zone de l’inspecteur.
- **Groupes** : Ctrl+G groupe la sélection, Ctrl+Maj+G la dissocie ; double-cliquez sur un groupe pour sélectionner ce qu’il contient (Échap permet de ressortir).
- **Pages** : la ligne au-dessus de chaque page propose **Monter cette page**, **Descendre cette page**, **Dupliquer cette page** et **Supprimer cette page**, et **Ajouter une page** se trouve sous la dernière.

Le texte que vous copiez ailleurs et collez ici (Ctrl+V) devient une zone de texte dans la police du corps de texte du design.

Touches :

| Touches | Ce qu’elles font |
| --- | --- |
| Ctrl+Z, Ctrl+Maj+Z | Annuler et rétablir |
| Ctrl+D | Duplique |
| Ctrl+C, Ctrl+X, Ctrl+V | Copier, couper et coller (dans un autre design aussi, tant que l’app est ouverte) |
| Ctrl+Alt+C, Ctrl+Alt+V | Copier et coller le style |
| Ctrl+], Ctrl+[ | Avancer d’un plan et reculer d’un plan (avec Maj, au premier plan et à l’arrière-plan) |
| Alt+Maj+L | Verrouille |
| Ctrl+Maj+H | Masque |
| Ctrl+A | Sélectionne tout sur la page |
| Suppr | Supprime |
| Ctrl+S | Enregistre |
| Maj+2 | Zoome sur la sélection |
| Espace avec un glissement | Fait défiler le canevas |
| Ctrl+/ | Liste toutes les touches (ou **Raccourcis clavier** dans la barre) |

### Que peut-on ajouter ?

**Ajouter** (à gauche ; dans une fenêtre étroite, le bouton **Ajouter**) :

- **Texte** : **Ajouter un titre**, **Ajouter un sous-titre**, **Ajouter un peu de texte courant**, **Ajouter un peu de texte**, et **Associations de polices** (un titre avec une ligne dessous, dans deux polices qui vont bien ensemble : **Audacieux et moderne**, **Classique**, **Amical**…). Ils arrivent dans les polices de votre marque, ou dans celles du design.
- **Éléments** :
  - **Formes** (rectangles, arrondis, cercles, triangles, étoiles, une étincelle, une explosion, des cœurs, des flèches, des bulles, une arche, des blobs, des vagues, un ruban, un sceau…), **Lignes** (pleines, en tirets, en pointillés, une flèche)
  - **Cadres pour images** (un rectangle, arrondi, un cercle, une arche, des blobs, une fleur, une étoile, un cœur, un hexagone… : déposez une image sur un cadre pour le remplir), **Autocollants** (une explosion de soldes, un sceau « nouveau », un ruban, une bulle, des étincelles, une flèche)
  - **Icônes** et **Emoji**, et un **QR code** (un lien ou n’importe quel texte, dans les couleurs que vous choisissez).
- **Images** : **Depuis cet appareil** (ou déposez-les sur la page : sur un cadre ou une image, elles y entrent), **Parmi vos images enregistrées**, **Photos libres de droits**, **Créer avec l’IA**, **Un dessin (SVG)**, et **Collages** (deux, trois, quatre ou six emplacements d’images côte à côte).
  - **Vidéos** : **Depuis cet appareil**, **Parmi vos vidéos enregistrées** ou **Créer avec l’IA** : une vidéo se lit dans le design, en mouvement et sans son ou avec ses commandes.
- **Arrière-plan** : une couleur, un dégradé, un motif (points, grille, rayures, carreaux, lignes, vagues), une image **Depuis cet appareil**, ou une image que **Créer avec l’IA** dessine à la forme de la page.
- **Marque** : les couleurs, les polices et les logos de votre kit de marque, **Appliquer ma marque à ce design** et **Modifier le kit de marque**.
- **Calques** : ce qui se trouve sur la page, le premier plan en haut, pour sélectionner, réordonner, masquer, verrouiller et nommer ([Modifier un design](#edit-a-design)).

Ce que vous ajoutez se place au milieu de la partie visible de la page, sélectionné.

### Modifier la sélection

L’inspecteur à droite affiche la sélection (sans sélection, il affiche la page : sa taille, son arrière-plan, **Couleurs de ce design**, où un clic sur une couleur la change partout où elle est utilisée, **Nouvelles couleurs** pour tout le design (une palette toute prête, une palette lue **À partir d’une image** sur cet ordinateur, ou une palette que **Suggérer** trouve pour une ambiance avec le modèle d’appoint), **Polices** pour tout le design, et **Appliquer ma marque**).

- **Texte** : ses mots (et **Reformuler** ou **Écrire pour moi**, qui écrit de nouveaux mots avec le [modèle d’appoint](/settings?s=models&find=Helper%20model)), **Police** (les polices de Google, celles de votre marque en premier), taille et graisse, **Gras**, **Italique**, **Souligné**, **Barré**, **Majuscules**, **Couleur**, **Aligner**, **Interligne** et **Espacement des lettres**.
  - **Effets** : **Ombre**, **Surélevé**, **Creux**, **Contour**, **Lueur**, **Néon**, **Écho**, **Raccord** ou **Dégradé**, dans une couleur de votre choix ; **Surligner**, une couleur derrière les mots ; et **Courbe**, qui les incurve vers le haut ou vers le bas le long d’un arc.
- **Images** :
  - **Modifier l’image** (l’[éditeur d’images](#edit-pictures-and-videos), dans un onglet : **Enregistrer** place la nouvelle image dans son cadre, avec une étape pour annuler), **Recadrer** (ou un double-clic : faites glisser l’image dans son cadre, ses coins pour la redimensionner ; Entrée une fois terminé)
  - **Remplacer** (depuis cet appareil, vos images enregistrées, des photos libres de droits ou créées avec l’IA), **Modifier avec l’IA**, **Retirer l’arrière-plan** et **En effacer une partie**
  - son **Image** (une forme dans laquelle elle est découpée), **Coins**, **Bordure** et **Ombre** ; son **Style** (**Vif**, **Chaud**, **Froid**, **Noir et blanc**, **Sépia**, **Estompé**, **Noir**, **Vintage**, **Dramatique**) et sa **Luminosité**, son **Contraste**, sa **Saturation** et son **Flou** ; et sa **Description**.
- **Vidéos** : **Modifier la vidéo** (l’[éditeur de vidéos](#the-video-editor) : **Enregistrer** place la nouvelle vidéo et son image fixe à sa place), une nouvelle vidéo depuis cet appareil ou vos vidéos enregistrées, et sa **Lecture** : **En mouvement, sans son** (elle tourne en boucle toute seule, comme un arrière-plan animé) ou **Avec commandes**. Une image ou un PDF du design affiche son image fixe.
- **Formes et zones** : leur remplissage, leur contour ou leur bordure, leurs coins et leur ombre, et **Une autre forme**. **Icônes** : leur couleur, **Épaisseur du trait** et **Une autre icône**. **Lignes** : couleur, épaisseur, pleine, en tirets ou en pointillés, et une flèche à leur extrémité. **QR codes** : leur lien ou leur texte et leurs couleurs.
- **Position** : sa place (X et Y), sa taille (L et H) et sa rotation, où il s’aligne **Sur la page** (gauche, milieu horizontal, droite, haut, milieu vertical, bas), son **Ordre**, **Lancer** (images, formes et icônes) et son degré de **Transparent**.
  - Avec plusieurs éléments sélectionnés : **Aligner** (entre eux), **Sur la page** (chacun aligné sur la page), **Espacé** (écarts réguliers entre trois éléments ou plus), **Ordre** et **Les grouper**.

### Redimensionner et télécharger

**Redimensionner** crée une copie du design à une autre taille (comme le Magic resize de Canva) : choisissez une taille, puis **Faire une copie** (elle s’ouvre à côté, le design lui-même reste inchangé) ou **Redimensionner celui-ci**. Ses éléments sont mis à l’échelle et replacés là où ils étaient : ce qui traversait la page traverse la nouvelle, ce qui touchait un bord le touche toujours, ce qui se trouvait dans la marge d’un bord la conserve. Vérifiez la copie : les textes longs peuvent demander un petit ajustement.

**Télécharger** enregistre le design tel que vous le voyez (modifications non enregistrées comprises) : **PNG** (chaque pixel, et un **Arrière-plan transparent** si vous le souhaitez), **JPG** (fichiers plus légers) à 1×, 2× ou 3× sa taille, ou **PDF à imprimer** (chaque page à sa propre taille sur papier : un poster A4 s’imprime en A4, une carte de visite en 3,5 × 2 po).

Un design de plusieurs pages donne une image de chaque page dans un .zip, ou **Page** *n* seule. **Exporter** en haut d’un design enregistré propose les mêmes fichiers ([Exporter dans un fichier](#export-to-a-file)). Ils sont produits par le navigateur avec lequel l’app prend des captures : sans navigateur, l’app le signale et [Paramètres → Navigateur](/settings?s=browser) peut en télécharger un.

### Votre kit de marque

**Marque** dans le panneau **Ajouter**, **Modifier le kit de marque** (ou **Configurer votre kit de marque**) : le nom de votre marque, ses couleurs (choisies, ou **À partir d’une image**, lues sur cet ordinateur, ou suggérées à partir d’une ambiance avec **Suggérer**, par le modèle d’appoint), une **Police des titres** et une **Police du corps de texte**, et vos logos. L’app le conserve pour tous les designs, sur tous les appareils :

- les champs de couleur et la liste des polices les proposent en premier, et **Marque** dans **Ajouter** place vos logos, vos polices et vos couleurs sur la page en un clic.
- **Appliquer ma marque** (dans **Marque**, ou dans l’inspecteur de la page) remplace les couleurs principales du design par les vôtres et applique vos polices à ses textes, avec une étape pour annuler.
- **Nouveau** → **Design** propose les couleurs de **Votre marque** pour les modèles, et les agents qui vous créent un design connaissent votre kit de marque.

## Diapositives

Les diapositives sont conservées comme des pages, avec des versions, une image parmi les fichiers du projet et une adresse qui leur est propre. Vous les modifiez comme dans PowerPoint, Google Slides, Keynote ou Canva, avec des quiz, de la 3D, du code qui s’exécute et les effets du web (ou seulement ce que PowerPoint propose), des images créées et modifiées avec l’IA, des idées de design et de la narration.

![L’éditeur de diapositives : les diapositives à gauche, la diapositive au milieu avec un titre sélectionné, et son panneau Format à droite](images/library-slides.webp)

Présentez-les en plein écran ou avec une vue du présentateur, votre téléphone servant de télécommande ; enregistrez-les sous la forme d’une petite page web, d’un fichier PowerPoint ou d’un PDF ; et ouvrez vos fichiers PowerPoint comme des diapositives.

### Créer des diapositives

- **Demander à un agent** : « fais-moi 8 diapositives sur notre première année, avec un graphique des ventes », « transforme ce rapport en court exposé avec des notes du présentateur ». L’agent crée la présentation et la conserve (dans les **Fichiers** du projet), et elle apparaît dans la conversation sous forme de diaporama ; à côté, vous la voyez se construire, diapositive par diapositive.
- **Nouveau** dans les **Fichiers** d’un projet, puis **Diapositives** ([ou Nouvelles diapositives depuis la zone de recherche](/?new=slides)) : choisissez un style (**Jour**, **Minuit**, **Braise**, **Forêt**, **Océan**, **Noir**, **Floraison** ou **Ardoise**, puis les thèmes que vous avez enregistrés : voir [Mes thèmes et un logo](#charts-from-a-spreadsheet-slides-from-another-deck-and-my-themes)), **Large (16:9)** ou **Standard (4:3)**, un nom, puis **La créer**.
  - Décrivez l’exposé dans la zone en haut, **Décrivez-le, et un agent le crée**, ou choisissez un type en dessous ou dans **Autres types** (une présentation pour investisseurs, un cours, une soutenance de thèse…) : [Créées avec l’IA à partir d’un type](#made-with-ai-from-a-kind).
  - Une nouvelle présentation est créée pour le web ([Diapositives pour le web ou pour PowerPoint](#slides-for-the-web-or-for-powerpoint)).
- **À partir d’un fichier PowerPoint** : **Nouveau** → **Diapositives** → **Ouvrir un fichier PowerPoint** (un .pptx, ou aussi .ppsx, .potx ou .pptm), ou **Garder une copie** dans le menu ⋯ d’un tel fichier remis par un agent dans une conversation (les diapositives sont conservées dans le projet de la session).
  - Ses diapositives deviennent des diapositives que vous modifiez ici :
    - Chaque élément à sa place : zones de texte et formes avec leur texte tel qu’il apparaît (polices, tailles, couleurs, puces, numéros et espacement, tels que leur mise en page et leur masque les définissent), images (rognées, avec leurs couleurs modifiées) et tableaux.
    - Graphiques (à partir des chiffres qu’ils contiennent), groupes, connecteurs, vidéos intégrées au fichier et équations PowerPoint (en LaTeX).
    - Arrière-plans, notes du présentateur, commentaires avec leurs réponses, pied de page, transitions et animations simples.
  - les couleurs et les polices du fichier deviennent le thème des diapositives.
  - Ce qui n’a pas pu être repris est indiqué à l’ouverture : les formes que l’éditeur ne connaît pas arrivent sous forme de zones, les dessins à main levée sous forme d’images, les SmartArt et les objets incorporés sont laissés de côté, et les polices fournies par le fichier ne s’affichent que si votre ordinateur les possède.
  - Les fichiers créés ici ressortent tels qu’ils étaient (celui d’une présentation web comme son fichier PowerPoint les contient). Les fichiers PowerPoint 97-2003 (.ppt) ne peuvent pas être ouverts : enregistrez-les d’abord en .pptx dans PowerPoint ou LibreOffice. Une présentation ouverte à partir d’un fichier PowerPoint est créée pour PowerPoint.

### Modifier des diapositives

L’éditeur de diapositives affiche les diapositives à gauche (en travers sous la diapositive sur téléphone ou dans une fenêtre étroite), la diapositive en cours de modification au milieu, les menus et une barre d’outils au-dessus, le panneau latéral à droite (un tiroir sous la diapositive sur téléphone), et les **Notes du présentateur** sous la diapositive.

- **Les menus** : **Modifier**, **Affichage**, **Insérer**, **Format**, **Organiser**, **Diapositive** et **Outils**, à côté du nom de la présentation (sur téléphone ou dans une fenêtre étroite, un seul bouton **Menus** les réunit). Chaque action a ses touches à côté, et ce qui ne convient pas à votre sélection est grisé.
  - **Rechercher dans les menus** (la loupe à leur extrémité, ou Alt+/) trouve n’importe quelle action à partir de ses mots : saisissez « rogner » ou « pied de page » et appuyez sur Entrée.
- **Les diapositives** : cliquez sur l’une pour la modifier ; faites-en glisser une pour la déplacer dans l’ordre.
  - Son menu **Plus** (⋯, un clic droit, ou la touche menu) propose **Nouvelle diapositive** (une mise en page après elle), **Diapositive créée avec l’IA** ([Créées avec l’IA à partir d’un type](#made-with-ai-from-a-kind)), **Dupliquer la diapositive**, **Couper**, **Copier**, **Coller après**, **Supprimer la diapositive**, **Passer cette diapositive** (une diapositive passée est estompée, avec un œil barré), **Monter**, **Descendre**, **Arrière-plan…** et **Transition…**.
  - **Une diapositive** sous la liste en ajoute une à la fin. Ctrl-clic ou Shift-clic sur des diapositives de la liste pour en sélectionner plusieurs, puis faites-les glisser, dupliquez-les, copiez-les, coupez-les, supprimez-les, passez-les ou déplacez-les ensemble.
- **La barre d’outils** : **Annuler** et **Rétablir**.
  - **Nouvelle diapositive** (**Diapositive créée avec l’IA** en haut, puis une mise en page : **Titre**, **Titre et texte**, **Deux colonnes**, **Section**, **Texte et image**, **Image**, **Grands chiffres**, **Cartes**, **Étapes**, **Devis**, **Graphique**, **Tableau**, **Titre seul**, **Conclusion** ou **Vide**, et en bas **Diapositives d’une autre présentation**) ;
  - puis **Zone de texte**, **Forme** (vingt, des rectangles aux flèches, étoiles et bulles de dialogue), **Image** (**Depuis cet appareil**, **À partir d’une adresse web**, **Photos libres de droits**, **Créer avec l’IA**, **Dessin (SVG)** ou **QR code**), **Ligne ou flèche** (et connecteurs), **Tableau** et **Graphique**, **Reproduire la mise en forme**, et **Idées de design** (l’ampoule : [Idées de design et autres aides pour les diapositives](#design-ideas-and-other-helpers-for-slides)).
  - Quand du texte est sélectionné, elle propose aussi **Reformuler**, sa police, sa taille, **Gras**, **Italique**, **Souligné**, **Barré**, la couleur, l’alignement, **Liste à puces**, **Liste numérotée**, le retrait et **Lien**. **Format → Texte** propose le reste : **Exposant**, **Indice**, **Texte plus grand** et **Texte plus petit** (Ctrl+Shift+. et Ctrl+Shift+,), **Effacer la mise en forme**.
- **Choisir** un élément en cliquant dessus ; Shift-clic en ajoute un, et un glissement sur la diapositive sélectionne tout ce qu’il touche.
  - Faites glisser un élément pour le déplacer : il s’aligne sur le milieu et les bords de la diapositive, sur les autres éléments et sur les repères, avec des lignes roses qui montrent ce sur quoi il s’aligne ([Aligner les éléments](#line-things-up) ; maintenez Alt pour le déplacer librement, Shift pour garder le mouvement droit, Ctrl pour faire glisser une copie).
  - Faites glisser ses poignées pour le redimensionner (une image, une icône, une équation ou un groupe garde ses proportions ; Shift fait l’inverse) et la poignée ronde au-dessus pour le faire pivoter (Shift : par pas de 15°). Une ligne a une poignée à chaque extrémité.
  - Quand plusieurs éléments sont sélectionnés, un cadre unique les entoure : faites glisser ses poignées pour les redimensionner ensemble (un coin garde la forme qu’ils occupent ; Shift la libère) et la poignée ronde au-dessus pour les faire pivoter ensemble.
  - **Zone de texte**, **Forme** et **Ligne ou flèche** (Insérer, ou la barre d’outils) transforment le pointeur en croix : faites glisser sur la diapositive pour dessiner l’élément à cette taille (il s’aligne comme un élément déplacé), ou cliquez pour le placer à sa taille par défaut ; Échap arrête.
- **Groupes** : sélectionnez au moins deux éléments et appuyez sur Ctrl+G (**Organiser → Les grouper**, la même chose dans le panneau latéral, ou un clic droit) ; ils sont sélectionnés, déplacés, redimensionnés, pivotés, copiés et animés comme un seul.
  - Double-cliquez sur un groupe pour sélectionner un seul de ses éléments (pour changer son texte ou sa couleur séparément) ; Échap, ou un clic en dehors, quitte le groupe. Ctrl+Shift+G (**Organiser → Dissocier**) en refait des éléments indépendants.
- **Changer le texte** en double-cliquant dessus (ou sélectionnez l’élément et appuyez sur Entrée). Tab et Shift+Tab font descendre ou remonter une puce d’un niveau ; Échap ou un clic ailleurs termine.
  - Double-cliquez sur une image pour la rogner, sur une cellule de tableau pour y saisir du texte (Entrée descend, Tab passe à la cellule suivante), sur un graphique pour changer ses chiffres, sur une équation pour changer son LaTeX, sur une icône pour en choisir une autre.
- **Rechercher et remplacer** : Ctrl+F cherche du texte dans toutes les diapositives (zones de texte, formes, groupes, tableaux, titres, étiquettes et noms de séries des graphiques, LaTeX des équations, quiz, scores des quiz et code) et dans les notes du présentateur, en repérant chaque occurrence et en allant à sa diapositive (un graphique ou une équation est sélectionné, ses chiffres ou son LaTeX dans le panneau latéral).
  - Entrée et Shift+Entrée vont à la suivante et à la précédente. **Respecter la casse**, **Mots entiers** et **Expression régulière** sont à côté du texte recherché.
  - Ctrl+H (**Modifier → Rechercher et remplacer**) ajoute **Remplacer** et **Tout remplacer** ; un remplacement prend la mise en forme du texte qu’il remplace, et Annuler défait d’un coup tout un **Tout remplacer**.
- **Reproduire la mise en forme** (le pinceau de la barre d’outils, ou **Format → Reproduire la mise en forme**) copie le style de l’élément sélectionné (son remplissage, sa bordure, ses coins, son ombre et le style de son texte) sur le prochain élément sur lequel vous cliquez ; double-cliquez sur le pinceau pour l’appliquer à plusieurs, et appuyez sur Échap une fois terminé.
  - **Modifier → Copier le style** (Ctrl+Shift+C) et **Coller le style** (Ctrl+Shift+V) font la même chose au clavier.
- **Zoom** : **Affichage → Zoom** (**Ajuster la diapositive**, ou de 50 % à 400 %), Ctrl+Alt+= et Ctrl+Alt+-, Ctrl+molette (ou le pincement d’un pavé tactile) à l’endroit du pointeur, ou deux doigts sur un écran tactile. Une diapositive plus grande que son espace défile ; le pourcentage en bas à droite ajuste de nouveau la diapositive.
- **Clés** : Ctrl+C, Ctrl+X, Ctrl+V et Ctrl+D copient, coupent, collent et dupliquent des éléments (aussi dans une autre présentation tant que l’app est ouverte ; une copie place aussi le texte des éléments dans le presse-papiers du système, et Ctrl+V ne colle les éléments que tant que cette copie est encore ce que contient le presse-papiers, sinon ce qui s’y trouve : une image, ou du texte sous forme de nouvelle zone de texte).
  - Suppr les supprime ; les flèches les déplacent d’un cran (avec Shift, de dix) ; Ctrl+↑ et Ctrl+↓ les avancent ou les reculent d’un plan (avec Shift, jusqu’au premier plan ou à l’arrière-plan) ; Ctrl+A les sélectionne tous ; Ctrl+M ajoute une diapositive ;
  - quand rien n’est sélectionné, les flèches passent à la diapositive suivante ou précédente. Une image collée ou déposée sur la diapositive devient un élément de celle-ci, de même qu’un fichier vidéo déposé dessus, et une adresse YouTube ou Vimeo collée devient une vidéo.
  - Un clic droit (ou la touche menu, Shift+F10, sur la sélection) ouvre un menu composé des mêmes actions que les menus ci-dessus : sur un élément, **Couper**, **Copier**, **Coller**, **Dupliquer**, **Supprimer**, **Ordre**, **Sur la diapositive** (**Les aligner** pour plusieurs), **Les grouper**, **Verrouiller en place**
    - **Lien…**, **Description (texte alternatif)…**, **Copier le style**, ce que l’élément propose (les outils d’une image, **Commenter**, **Interroger l’agent à ce sujet**)
  - sur la diapositive vide, **Coller**, **Tout sélectionner**, **Nouvelle diapositive**, **Arrière-plan…**, les règles, la grille et l’alignement, **Commenter** et **Présenter depuis cette diapositive** ; sur une cellule de tableau, ses lignes, ses colonnes, la fusion et le remplissage. Ctrl+/ (**Outils → Raccourcis clavier**) liste toutes les touches.
- **Toutes les diapositives** (le bouton en grille à côté de **Présenter**) affiche toutes les diapositives à la fois, pour les faire glisser dans l’ordre ; cliquez sur l’une pour la modifier.

Tout s’enregistre automatiquement pendant que vous modifiez, et une ligne en bas indique **Enregistré** ou **Enregistrement…** (voir [Modifier à plusieurs, en direct](#edit-together-live)) ; **Enregistrer** (Ctrl+S) conserve une version tout de suite.

### Aligner les éléments

- **Repères intelligents** : quand vous faites glisser un élément, des lignes roses montrent sur quoi il s’aligne : ses bords ou son milieu avec ceux d’un autre élément (une ligne entre les deux, avec de petits traits là où ils se rejoignent), ou avec le milieu et les bords de la diapositive et vos repères (une ligne sur toute la diapositive), et il s’y aligne quand il est à quelques pixels.
  - La ligne s’affiche dès que l’alignement est atteint, y compris quand vous tombez exactement dessus. Les **distances** s’affichent aussi : l’espace, en pixels de diapositive, jusqu’à l’élément voisin de chaque côté, et jusqu’au bord de la diapositive là où il n’y a rien entre les deux.
  - Une petite étiquette près du pointeur indique où se trouve l’élément (x, y) pendant que vous le déplacez, sa largeur × sa hauteur pendant que vous le redimensionnez, et son angle pendant que vous le faites pivoter.
  - Le redimensionnement s’aligne aussi, depuis n’importe quelle poignée : le coin d’une image (qui garde sa forme) aligne le bord qui bouge le plus, un élément pivoté s’aligne sur le cadre qu’il montre, et une largeur ou une hauteur identique à celle d’un autre élément reçoit un **=** sur les deux.
  - Maintenez **Alt** (**⌘** sur Mac) pour déplacer ou redimensionner sans alignement, **Shift** pour garder un déplacement droit, une taille proportionnelle (ou libre, pour une image) et une rotation par pas de 15°, et **Ctrl** (**⌥** sur Mac) pour faire glisser une copie et laisser l’original où il était.
  - **Affichage → Aligner sur les éléments et les repères** active ou désactive tout cela (activé au départ, mémorisé sur cet appareil).
- **Repères** : **Affichage → Règles et repères** affiche des règles en haut et à gauche de la diapositive (en zoom avant, elles restent en haut et à gauche de la vue pendant le défilement).
  - Faites glisser un repère hors d’une règle (vers le bas depuis celle du haut, en travers depuis celle de gauche) ; les éléments s’y alignent quand ils bougent.
  - Faites glisser un repère pour le déplacer, ou de nouveau sur sa règle pour le retirer ; **Affichage → Repères** en ajoute un au milieu, en travers ou de haut en bas, ou les retire tous. Les repères sont conservés avec la présentation.
- **Connecteurs** : **Insérer → Ligne ou flèche → Connecteur droit** ou **Connecteur en angle** (aussi sous le bouton de ligne de la barre d’outils) : avec deux éléments sélectionnés, il les relie, sinon il apparaît libre au milieu de la diapositive.
  - Faites glisser une extrémité près d’un élément pour voir le milieu de ses côtés, et déposez-la sur l’un d’eux pour l’y fixer ; une extrémité fixée suit son élément quand il est déplacé, redimensionné ou pivoté, et un connecteur en angle garde ses angles droits.
  - Faites glisser une extrémité loin pour la libérer (Alt : sans fixation) ; un connecteur déplacé seul se détache des éléments qui restent. La **Trajectoire** du panneau latéral rend n’importe quelle ligne **Droit** ou **Coude**. Dans PowerPoint, ce sont ses propres connecteurs, toujours reliés à leurs formes.
- **La grille** : **Affichage → Afficher la grille** la dessine, **Aligner sur la grille** fait s’aligner les éléments sur ses lignes, et **Taille de la grille** règle leur écartement (de 10 à 80 pixels).
- **Espaces égaux** : quand vous faites glisser un élément à côté d’autres alignés (en ligne ou en colonne), il s’aligne là où l’espace est aussi large que celui entre les autres, ou à mi-chemin entre deux, et des marques roses montrent les espaces avec leur largeur.
- **Organiser** : **Les grouper** et **Dissocier** ; **Ordre** (**Mettre au premier plan**, **Avancer d’un plan**, **Reculer d’un plan**, **Mettre à l’arrière-plan**).
  - **Sur la diapositive** (jusqu’à un bord ou au milieu ; dans un groupe, à l’intérieur du groupe) ou, avec plusieurs éléments sélectionnés, **Les aligner** entre eux (ou sur la diapositive quand vous cochez **Aligner sur la diapositive**, ici et dans le panneau latéral) et les répartir uniformément ;
  - un élément pivoté s’aligne sur le cadre qu’il montre ; **Tourner** à droite ou à gauche de 90°, et retourner une image ; **Verrouiller en place** (pour chaque élément sélectionné).

### Images, icônes, équations et vidéos

- **Recadrer une image** : double-cliquez dessus (ou **Recadrer** dans le panneau latéral, **Format → Recadrer l’image**, ou un clic droit).
  - L’image entière s’affiche, assombrie en dehors du cadre : faites glisser les bords et les coins du cadre, ou faites glisser l’image sous le cadre ; Entrée valide le recadrage, Échap laisse l’image telle qu’elle était. **Annuler le recadrage** dans le panneau latéral affiche de nouveau l’image entière.
- **Les couleurs d’une image** : les **Couleurs** du panneau latéral proposent **Luminosité**, **Contraste**, **Saturation**, **Flou**, **Transparent** et **Noir et blanc** ; **Réinitialiser** les remet à zéro.
- **Modifier l’image** (dans le menu **Format**, par un clic droit ou dans le panneau latéral) ouvre l’image dans l’éditeur d’images, et ce que vous y enregistrez la remplace ([Modifier des images et des vidéos](#edit-pictures-and-videos)) ; **La modifier avec l’IA** la change à partir de vos mots, en retire l’arrière-plan ou en efface une partie ([Créer des images, des dessins, des tracés et des vidéos avec l’IA](#make-pictures-drawings-plots-and-videos-with-ai)).
- **La forme et le cadre d’une image** : dans la section **Image** du panneau latéral, **Forme** place l’image dans une forme (**Rectangle**, **Coins arrondis**, **Cercle**, **Ellipse**, **Arche**, **Forme organique**, **Fleur**, **Hexagone**, **Étoile**, **Cœur**, **Triangle**, **Losange**, **Pentagone** ou **Octogone**), et **Image** dans un cadre (**Photo instantanée**, **Téléphone**, **Ordinateur portable** ou **Fenêtre de navigateur**, pour une capture d’écran présentée dans un appareil), l’image étant ajustée à l’intérieur.
  - PowerPoint conserve la forme comme contour de l’image et le cadre comme des formes autour d’elle.
- **Insérer → Image → Photos libres de droits** : des photos sous licence ouverte (Openverse : Flickr, Wikimedia Commons, musées et bien d’autres), libres d’utilisation et de modification.
  - Lancez une recherche (uniquement des photos **Large**, **Haut** ou **Carré (1:1)** si vous le souhaitez), choisissez-en une puis **L’utiliser** (ou double-cliquez dessus) : elle se place sur la diapositive avec son titre comme description et son crédit dans les notes du présentateur, et, lorsque sa licence exige une mention, avec une petite légende (**Crédit photo**, un élément que vous pouvez déplacer).
  - Les documents et les pages en proposent aussi.
- **Insérer → Image → QR code** : un lien (ou n’importe quel texte) sous forme de QR code que l’appareil photo d’un téléphone peut lire, dans les couleurs de votre choix (**Ses carrés**, **Son fond**, qui peut être transparent) ; son panneau latéral permet de les modifier ensuite. Dans PowerPoint, il devient une image.
- **Insérer → Icône ou emoji** : environ deux mille icônes, que l’on trouve par leur nom (« arrow », « chart », « user », « rocket »), et, dans son autre onglet, des emoji, placés sur la diapositive comme du texte.
  - Une icône reste nette à toutes les tailles ; le panneau latéral lui donne une couleur (celle du thème aussi, qui change donc avec le thème) et une **Épaisseur du trait**, et **Une autre icône** en met une différente à sa place.
- **Insérer → Équation** : une équation écrite en LaTeX (`\frac{a}{b}`, `x^{2}`, `\sum_{i=1}^{n}`), dessinée aussi grande que son cadre le permet, dans la couleur de texte du thème. Modifiez-la dans le champ **Équation** du panneau latéral (les boutons en dessous insèrent une fraction, une racine, une somme, une intégrale, une matrice ou un symbole), avec sa couleur et son alignement.
- **Insérer → Vidéo** :
  - **Depuis YouTube ou Vimeo** (l’adresse de la vidéo ; son image s’affiche sur la diapositive, conservée avec la présentation)
  - **Depuis cet appareil** (un fichier MP4, MOV ou WebM de 200 Mo maximum, conservé avec la présentation, sa première image sur la diapositive ; vous pouvez aussi déposer le fichier sur la diapositive) ou **Créer avec l’IA** ([Créer des images, des dessins, des tracés et des vidéos avec l’IA](#make-pictures-drawings-plots-and-videos-with-ai)).
  - Elle se lance au clic dans le diaporama, la vue du présentateur et la fenêtre du public ; le panneau latéral règle l’endroit où elle **Commence à** et **Se termine à** (le lecteur de Vimeo va jusqu’au bout), et si elle **Se joue à l’affichage de la diapositive**, se joue **Sans le son** ou **Repart du début**.
  - **Modifier la vidéo** (menu **Format**, clic droit ou panneau latéral) ouvre une vidéo de votre appareil dans l’éditeur de vidéos ([Modifier des images et des vidéos](#edit-pictures-and-videos)).
  - Dans la page propre d’une présentation, à son adresse ou publiée, une vidéo de votre appareil se lit aussi, et une vidéo YouTube ou Vimeo s’ouvre sur son site.
- **Tables** : double-cliquez sur une cellule, puis cliquez sur une autre en maintenant Maj pour sélectionner les cellules situées entre les deux.
  - le panneau latéral propose alors **Fusionner les cellules** (leur texte est réuni dans la première), **Séparer les cellules** et **Remplissage de la cellule**, ainsi que des boutons pour ajouter une ligne ou une colonne à côté de la cellule sélectionnée (**Insérer une ligne au-dessus**, **Insérer une ligne en dessous**, **Insérer une colonne à gauche**, **Insérer une colonne à droite**) ou retirer sa ligne ou sa colonne (**Supprimer la ligne**, **Supprimer la colonne**) ;
  - un clic droit sur une cellule les propose aussi. **Une ligne de plus** et **Une colonne de plus** ajoutent à la fin.
- **Diapositive → Numéros de diapositive et pied de page** (ou **Pied de page** dans l’onglet **Diapositive**) : le **Numéro de diapositive**, la **Date** (**Le jour où elle est présentée**, ou **Écrite ainsi** : vous la saisissez) et le texte du **Pied de page** au bas de chaque diapositive, **Pas sur la diapositive de titre** si vous le souhaitez ; **Ne pas l’afficher sur cette diapositive** (aussi dans l’onglet **Diapositive**) pour une seule diapositive.

### Graphiques à partir d’une feuille de calcul, diapositives d’une autre présentation et Mes thèmes

- **Insérer → Graphique → À partir d’une feuille de calcul** : choisissez une feuille de calcul enregistrée (**Rechercher par nom**), sa **Feuille**, l’un de **Ses tableaux** ou les **Cellules** (« A1:D7 »), les **Séries** (**Selon les colonnes** ou **Selon les lignes**) et le **Type** (colonnes, barres, courbe, aire, secteurs ou anneau), puis **Insérer le graphique**.
  - Le graphique garde la trace de son origine : lorsque la feuille de calcul change, **Mettre à jour depuis la feuille de calcul**, dans son panneau latéral, le redessine (chaque série conservant sa couleur). Jusqu’à 80 libellés et 12 séries.
- **Diapositives d’une autre présentation** (**Insérer → Nouvelle diapositive**, ou le bas du bouton **Nouvelle diapositive** de la barre d’outils) : choisissez une présentation enregistrée, cochez ses diapositives (**Tout sélectionner** ou **Tout désélectionner**), puis **Insérer des diapositives** : elles se placent après la diapositive affichée, avec leurs images, leurs vidéos et leurs notes du présentateur (leurs commentaires restent dans leur présentation), ajustées au format de cette présentation.
  - Lorsque l’apparence des deux présentations diffère, choisissez **Conserver leur apparence** ou **Utiliser le thème de cette présentation** ; une diapositive qui a gardé son apparence l’indique en haut de l’onglet **Thème**, avec **Utiliser le thème de cette présentation**.
- **Mes thèmes** (l’onglet **Thème**) : **Enregistrer comme mon thème** conserve sous un nom les couleurs et les polices de cette présentation (et son logo). Ils se trouvent sous **Mes thèmes** dans l’onglet **Thème** de chaque présentation (cliquez sur l’un d’eux pour l’utiliser ; son menu **Plus** propose **Renommer** et **Supprimer**) et parmi les apparences de **Nouveau → Diapositives**. Jusqu’à 60.
- **Un logo sur chaque diapositive** (le **Logo** de l’onglet **Thème**) : une image de votre appareil placée dans un **Coin** de chaque diapositive, à la **Taille** que vous définissez, **Pas sur la diapositive de titre** si vous le souhaitez ; dans le diaporama comme dans le fichier PowerPoint.

### Commentaires sur les diapositives

Sélectionnez un élément d’une diapositive (ou rien, pour toute la diapositive), puis **Insérer → Commenter** (Ctrl+Alt+M, ou **Commenter** dans un clic droit), rédigez votre commentaire et appuyez sur **Commenter** (ou Ctrl+Entrée). Une petite marque s’affiche au coin supérieur droit de l’élément (dans l’éditeur uniquement : jamais dans le diaporama, la page propre de la présentation ni ses fichiers) ; cliquez dessus pour lire le commentaire.

Les **Commentaires** du panneau latéral (la bulle après **Thème**, avec le nombre de commentaires ouverts) listent dans l’ordre les commentaires de toutes les diapositives, chacun sous l’élément concerné : cliquez sur l’un d’eux pour aller à sa diapositive et sélectionner son élément. Chacun propose **Réponse**, **Résoudre** (la coche) et, dans son menu **Plus** (⋯), **Modifier** et **Supprimer** ; **Afficher les commentaires résolus** fait revenir les commentaires résolus, avec **Rouvrir**.

Les commentaires sont enregistrés avec les diapositives (**Enregistrer**) ; si un élément est supprimé, ses commentaires restent sur sa diapositive.

Les agents lisent aussi les commentaires, ainsi que l’élément auquel chacun se rapporte. **Résoudre avec l’IA**, sur un commentaire ou en haut des commentaires pour les traiter tous, demande à un agent d’apporter les modifications demandées, de répondre à chaque commentaire et de le résoudre ([Résoudre des commentaires avec l’IA](#resolve-comments-with-ai)) ; ses réponses s’affichent sous le nom **Agent**. Dans le fichier PowerPoint, les commentaires ouverts sont des commentaires PowerPoint à part entière, réponses comprises.

### Format, Animer, Diapositive et Thème

Les quatre onglets du panneau latéral :

- **Format** : l’élément sélectionné. Son nom, **Le verrouiller en place**, **Supprimer** et **Interroger l’agent à ce sujet**.
  - pour du texte, sa **Police**, sa **Taille**, sa couleur, sa position **Haut et bas**, son **Interligne** (et l’espace après un paragraphe), l’espace **À l’intérieur**, et **Texte plus petit lorsqu’il ne tient pas** ; son **Remplir** (une couleur, aucun, ou un dégradé vers une autre), sa **Bordure** (couleur, épaisseur, tirets, coins) et son **Ombre** ; le type d’une forme ;
  - pour une image, son **Ajuster** (**Remplir**, **Entière** ou **Étirer**), **Recadrer**, **Forme**, **Image**, coins, retournements, bordure, description et **Couleurs**, avec **Modifier l’image** et **La modifier avec l’IA** ;
  - pour une ligne, sa couleur, son épaisseur, son style et ce qui la **Commence par** et la **Finit par** (une flèche ou un point) ; pour une table, ses lignes, ses colonnes, sa ligne d’en-tête, ses lignes ombrées, ses couleurs et ses cellules fusionnées ;
  - pour un graphique, son **Type** (colonnes, barres, courbe, aire, secteurs ou anneau), son titre, sa légende, ses valeurs, son empilement, sa grille et ses **Données**, une ligne par libellé et une colonne par série, avec **En faire un tracé** (n’importe quel type de tracé de ses nombres, dessiné par du code qu’écrit un agent, à sa place) et, pour un graphique issu d’une feuille de calcul, **Mettre à jour depuis la feuille de calcul** ;
  - pour une icône, sa couleur et l’épaisseur de son trait ; pour une équation, son LaTeX ; pour une vidéo, son adresse et sa lecture ; pour un QR code, son texte et ses couleurs ; pour un élément interactif, ses propres réglages ([Éléments interactifs](#interactive-parts)) ; pour un groupe, **Dissocier**.
  - Dans une présentation web, le texte a aussi un **Effet de texte**, les remplissages un **Verre dépoli**, et chaque élément **Quand le pointeur est dessus** ([Effets pour le web](#effects-for-the-web)). Chaque sélecteur de couleur propose les couleurs du thème, **Une autre couleur** et, lorsque le navigateur en dispose (Chrome et Edge), **Prélever une couleur à l’écran**.
  - Puis **Position et taille** (en pixels de la diapositive, 1 280 de large ; un élément dans un groupe indique où il se trouve sur la diapositive, et une position ou une rotation saisie là le déplace sur la diapositive), la rotation et sa transparence
    - **Sur la diapositive** (jusqu’à un bord ou au milieu) et l’ordre de l’avant vers l’arrière, et un **Lien** (une adresse, ou #3 pour la diapositive 3).
  - Avec plusieurs éléments sélectionnés : **Les grouper**, les aligner, les répartir uniformément ou les supprimer.
- **Animer** : **Animer toutes les diapositives**, en haut, anime toute la présentation d’un coup ([Idées de design et autres aides pour les diapositives](#design-ideas-and-other-helpers-for-slides)).
  - Sélectionnez un élément, puis un effet sous **Apparaît** (**Apparition**, **Fondu**, **Envol**, **Flottement**, **Zoom**, **Balayage**, **Rebond**), **Se détache** (**Pulsation**, **Faire tourner**, **Agrandir la sélection**, **Secousse**) ou **Sort** ; une présentation web en propose davantage, ainsi que des animations qui démarrent au clic sur un élément ([Effets pour le web](#effects-for-the-web)).
  - **Dans l’ordre** liste les animations de la diapositive avec le clic sur lequel chacune démarre ;
  - ouvrez-en une pour modifier son effet, le côté d’où elle arrive **De** ou vers lequel elle sort **À**, son déclenchement **Début** (**Au clic**, **Avec la précédente** ou **Après la précédente**), sa durée et son délai d’attente, et, pour du texte, **Un paragraphe à la fois**.
  - Les flèches la placent plus tôt ou plus tard ; **Lecture** montre la diapositive telle qu’elle sera jouée. Un groupe est animé comme un seul élément.
- **Diapositive** : son **Arrière-plan** (celui du thème, une couleur, une couleur qui passe progressivement à une autre, ou **Une image**, assombrie derrière le texte, ou une image créée pour elle avec **Créer avec l’IA** ; dans une présentation web, aussi un **Arrière-plan animé** ou **Une vidéo en arrière-plan**), et **Utiliser sur chaque diapositive**.
  - sa **Transition** à l’arrivée (**Fondu**, **Poussée**, **Balayage**, **Couverture**, **Zoom**, **Diviser** ou **Morphing**, et, dans une présentation web, **Cube**, **Retourner**, **Dissolution**, **Cercle**, **Stores** et **Glitch** ; de quel côté, pendant combien de temps), le moment où elle **Démarre** : **Au clic** ou **De lui-même** après quelques secondes, et **Utiliser sur chaque diapositive** ;
  - sa **Narration** ([Narrer, répéter et enregistrer un diaporama](#narrate-rehearse-and-record-a-slideshow)) ; **Passer cette diapositive** ; et le **Pied de page**.
  - **Morphing** fait glisser ce que cette diapositive partage avec la précédente de sa position d’origine à sa position actuelle, en l’agrandissant, la faisant tourner et changeant sa couleur en chemin, tandis que le reste s’estompe : dupliquez une diapositive, déplacez, redimensionnez, faites tourner ou recolorez ses éléments, puis appliquez **Morphing** à la copie.
  - Les éléments se correspondent lorsque l’un a été copié de l’autre, ou par leur nom, leur texte ou leur image.
- **Thème** : un aspect **Prête à l’emploi**, l’un de **Mes thèmes**, ou les **Couleurs** propres à la présentation (arrière-plan, texte, titres, texte discret, accent, sur l’accent, remplissage doux, et six pour les graphiques) et les **Polices** des titres et du corps du texte ; un **Logo** ; le **Format de la diapositive**.
  - et **Conçu pour** (**Le web** ou **PowerPoint** : [Des diapositives pour le web ou pour PowerPoint](#slides-for-the-web-or-for-powerpoint)), avec, dans une présentation web, **Barre de progression dans le diaporama**. Les éléments colorés avec les couleurs du thème changent avec lui.

### Présenter

**Présenter** lance le diaporama à partir de la diapositive où vous vous trouvez, en plein écran ; sa flèche propose **Depuis le début**, **À partir de cette diapositive** et **Vue présentateur, avec les notes** (aussi dans le menu **Diapositive**), ainsi que **Lire la narration**, **Répéter avec le coach** et **Enregistrer une vidéo** (aussi dans **Diapositive → Autres façons de présenter** : voir [Narrer, répéter et enregistrer un diaporama](#narrate-rehearse-and-record-a-slideshow)). Dans le diaporama :

- un clic, →, ↓, Espace, N ou Page suivante passe à la suite (l’animation suivante, puis la diapositive suivante) ; ←, ↑, Retour arrière ou Page précédente revient en arrière ; sur un écran tactile, balayez ou touchez.
- le numéro d’une diapositive suivi de Entrée y mène ; Origine et Fin mènent à la première et à la dernière.
- **B** (ou .) rend l’écran noir et **W** (ou ,) blanc (appuyez de nouveau pour revenir) ; **G** affiche toutes les diapositives, pour passer directement à l’une d’elles.
- **L** transforme le pointeur en pointeur laser ; **P** active un stylo pour dessiner sur la diapositive, dans l’une de quelques couleurs, et **E** efface ce qu’il a dessiné (les dessins disparaissent au changement de diapositive) ; **C** affiche en bas de la diapositive des sous-titres en direct de ce que vous dites, là où le navigateur transforme la parole en texte (Chrome et Edge le font).
- **V** vous montre, grâce à votre caméra, dans une bulle ronde au-dessus des diapositives : faites-la glisser où vous voulez, rendez-la **Plus petit** ou **Plus grand**, affichez-la en miroir ou non, et V de nouveau la masque (ce navigateur se souvient de son emplacement) ; **K** met en pause et relance une narration ([Narrer, répéter et enregistrer un diaporama](#narrate-rehearse-and-record-a-slideshow)).
- une vidéo se lance quand vous cliquez dessus ; le code personnalisé, les pages web et la 3D s’exécutent, et les quiz reçoivent vos réponses ([Parties interactives](#interactive-parts)).
- les commandes en bas à gauche s’affichent quand le pointeur bouge, avec des boutons pour le laser, le stylo et les sous-titres, **Votre caméra (V)**, **Télécommande sur téléphone** (votre téléphone sert de télécommande : [Narrer, répéter et enregistrer un diaporama](#narrate-rehearse-and-record-a-slideshow)) et, dans un diaporama narré, **Mettre la narration en pause (K)** ; Échap y met fin (ou range d’abord le laser ou le stylo).

La **Vue présentateur** affiche la diapositive, la suivante (ou l’indication qu’il reste des éléments à venir sur celle-ci), les notes du présentateur (plus grandes ou plus petites avec − et +), un minuteur que vous pouvez mettre en pause et relancer, l’heure, ainsi que **Retour** et **Suivant** ; sa diapositive dispose aussi des commandes du diaporama, de votre caméra et de la télécommande sur téléphone.

**Ouvrir la fenêtre du public** ouvre le diaporama dans une fenêtre à part : faites-la glisser vers l’autre écran ou le projecteur et double-cliquez dessus pour passer en plein écran. Elle suit la vue présentateur, et la vue présentateur la suit ; le laser, le stylo, les sous-titres et un écran noir ou blanc s’y affichent aussi, et elle montre votre caméra si vous l’activez dans cette fenêtre.

Les diapositives se présentent aussi depuis leur propre adresse sur un téléphone ou depuis un lien publié, et l’export **Page web** les lit dans n’importe quel navigateur ([Diapositives pour le web ou pour PowerPoint](#slides-for-the-web-or-for-powerpoint)) ; leurs équations s’affichent partout, même sans internet.

## Diapositives pour le web ou pour PowerPoint

Une présentation est conçue pour le web ou pour PowerPoint. Conçue pour le web, elle a tout ce que propose PowerPoint, plus ce que seul un navigateur sait faire : des [parties interactives](#interactive-parts) (code qui s’exécute, pages web, quiz et 3D) et des [effets](#effects-for-the-web) (animations lancées par un clic sur une partie, mots qui arrivent un à un, transitions en cube et en glitch, arrière-plans animés).

Conçue pour PowerPoint, elle se limite à ce que PowerPoint propose, si bien que son fichier PowerPoint s’ouvre à l’identique dans PowerPoint, Keynote et Google Slides. Une nouvelle présentation est conçue pour le web ; une présentation ouverte à partir d’un fichier PowerPoint est conçue pour PowerPoint.

- **Thème → Conçu pour** : **Le web** (tout : code personnalisé, quiz, 3D, effets du web) ou **PowerPoint** (seulement ce que propose PowerPoint). **Outils → Compatible PowerPoint**, une coche, fait la même chose.
- Rendre une présentation compatible avec PowerPoint demande d’abord confirmation
  - **Rendre compatible avec PowerPoint ?**, avec ce que PowerPoint ne peut pas conserver et ce que cela devient, diapositive par diapositive (« Le code personnalisé devient son image », « Un quiz devient des zones de texte, sa réponse dans les notes du présentateur », « Un effet devient le plus proche de ceux de PowerPoint », « L’arrière-plan animé est retiré »…), ou « Rien n’y change. » **Rendre compatible** s’en charge, et Annuler les rétablit
  - **Conçu pour → Le web** redonne ensuite le format web, sans eux.
  - Tant qu’une présentation est compatible avec PowerPoint, les parties et les effets du format web ne sont pas proposés, sauf pour **Insérer → Interactif**, qui demande d’abord, **Utiliser le format web ?** : la présentation cesse d’être compatible avec PowerPoint dès que la partie est insérée. **Insérer → Code** fonctionne dans les deux cas.
- **Une présentation web enregistrée en PowerPoint** (**Exporter → PowerPoint (.pptx)**) : seul le fichier change.
  - Une partie dynamique devient une image de son exécution (prise par le navigateur de l’app : [Paramètres → Navigateur](/settings?s=browser)) ou, à défaut, sa propre image.
  - Un quiz devient des zones de texte avec sa réponse dans les notes du présentateur, et un score de quiz devient du texte. Le code devient des mots colorés, et une vidéo en arrière-plan d’une diapositive devient une vidéo à l’arrière.
  - Chaque effet et chaque transition devient le plus proche de ceux de PowerPoint (un cube devient Push in, une machine à écrire devient Appear).
  - Les arrière-plans animés, les effets de texte, le verre dépoli, les effets du pointeur et la barre de progression sont retirés. Une note après le téléchargement indique ce qui a changé (« Conçu pour PowerPoint : … »). Une partie dynamique sans aucune image est retirée du fichier.
- **La présentation en page web** (**Exporter → Page web (.html)**) : un seul petit fichier qui se présente tout seul dans n’importe quel navigateur, avec ses polices, ses images, ses modèles 3D et ses vidéos provenant de votre appareil à l’intérieur (jusqu’à 40 Mo chacun ; un fichier plus grand affiche son image fixe).
  - Elle fonctionne sans internet, sauf pour la 3D (qui charge son code depuis le web), les pages web sur les diapositives, les vidéos YouTube et Vimeo, et ce que le code personnalisé charge.
  - Elle ne lit pas la narration. Les agents peuvent aussi la remettre (« envoie-moi la présentation en une seule page web »).

## Parties interactives

Une présentation web peut contenir des parties qui font quelque chose, depuis **Insérer → Interactif** (**Code personnalisé**, **Page web**, **Quiz**, **Score du quiz** et **3D**) et **Insérer → Code**. Chacune a ses réglages dans l’onglet **Format** du panneau latéral :

- **Code** (aussi dans une présentation pour PowerPoint) : du code affiché en couleurs, comme dans un éditeur : sa **Langue** (Python, JavaScript, SQL et bien d’autres, ou **Texte brut**), **Couleurs** (**Sombre**, **Clair** ou **Celles de la présentation**), **Taille**, **Numéros de ligne** et **Lignes en surbrillance** (« 2-4,7 » : elles ressortent, le reste est atténué). Dans PowerPoint, des mots colorés.
- **Code personnalisé** : une petite page web à part entière (HTML, avec son CSS et son JavaScript), exécutée dans un cadre qui n’accède à rien d’autre ; les couleurs et les polices de la présentation sont ses variables CSS.
  - Partez d’une **Prête à l’emploi** (**Un bouton qui compte**, **Un compte à rebours**, **Des balles qui rebondissent**, **Des barres qui grandissent**), écrivez-la dans le panneau, ou **Demander à un agent de l’écrire**.
  - **Reçoit les clics pendant la présentation** lui donne les clics et les touches à ce moment-là (sinon un clic dessus passe à la suite) ; **Son image** s’affiche là où il ne peut pas s’exécuter (dans PowerPoint, sur papier) et jusqu’à son démarrage. Il peut charger des bibliothèques depuis jsDelivr, unpkg ou cdnjs.
  - Un graphique créé dans une présentation web en devient un aussi, animé et réactif au pointeur ([Créer des images, des dessins, des graphiques et des vidéos avec l’IA](#make-pictures-drawings-plots-and-videos-with-ai)).
- **Page web** (**Une page web** : une adresse, ou le code d’intégration fourni par un site, puis **L’ajouter**) : un site sur la diapositive, qui reçoit les clics pendant la présentation ; ceux de YouTube et de Vimeo deviennent leurs lecteurs.
  - Seuls apparaissent les sites qui autorisent d’autres à les afficher dans un cadre (certains qui exigent que vous y soyez connecté peuvent ne pas fonctionner), et les adresses de cet ordinateur ou de votre réseau sont refusées. Elle a **Coins** et **Son image**.
- **Quiz** : une **Question** et ses choix (jusqu’à 8 ; **Un choix** en ajoute un), chacun avec ce qui est **Dit quand il est choisi**.
  - Marquez la bonne réponse, ou, avec **Plusieurs sont bonnes**, les bonnes réponses (les participants appuient alors sur **Vérifier les réponses**), ou aucune pour un sondage (ce que les gens choisissent s’affiche, et rien n’est noté) ; **Dit après la réponse** s’affiche une fois la réponse donnée.
  - Son aspect : **Choix** en colonne ou deux par deux, la police, la taille et les couleurs. Pendant la présentation, un choix s’affiche tout de suite comme bon ou mauvais.
- **Score du quiz** : du texte avec le score jusqu’ici, d’après les quiz de la présentation auxquels il a été répondu pendant le diaporama : {right}, {total} et {percent} deviennent les nombres (« Vous avez {right} bonnes réponses sur {total} »).
- **3D** :
  - une forme (**Cube**, **Boule**, **Anneau**, **Nœud**, **Cône**, **Cylindre**, **Gemme**, ou **Mots** de votre choix) ou un modèle à vous (un fichier .glb, ou un .gltf choisi avec ses fichiers, jusqu’à 12 Mo, issu d’une app 3D ou d’un site de modèles gratuits), sa **Matière** (**Le sien** pour un modèle, **Mat**, **Brillant**, **Métal**, **Verre**, **Fil de fer** ou **Dessin animé**)
  - **Couleur**, **Éclairage** (**Éclairage de studio**, **Lumière douce**, **Lumière dramatique** ou **Néons**) et ce qui est **Derrière**
  - sous **Rotation**, **De lui-même** (degrés par seconde), **Les spectateurs peuvent le faire pivoter et le zoomer**, **Vu de** et **Distance**.

Le code personnalisé, les pages web et la 3D s’exécutent dans le diaporama, la vue présentateur, la fenêtre du public et la page web de la présentation. Dans l’éditeur, ils affichent leur image : sélectionnez-en un et appuyez sur **Exécuter** en dessous (ou **Format → Exécuter ici**) pour l’essayer sur place, puis sur **Arrêter**.

Dans PowerPoint, sur papier et dans les images des diapositives, ils affichent aussi leur image. La 3D charge son code depuis jsDelivr, elle a donc besoin d’internet ; le diaporama d’une session confidentielle ne charge rien depuis le web : le code personnalisé qui n’a besoin de rien d’autre s’y exécute, mais pas les pages web ni la 3D.

## Effets pour le web

Une présentation web dispose de plus d’effets que PowerPoint (une présentation conçue pour PowerPoint ne les propose pas) :

- Onglet **Animer** : d’autres effets, après ceux de PowerPoint : à l’entrée, **Flou**, **Montée**, **Chute**, **Retourner**, **Balancement**, **Roulement**, **Surgissement**, **Machine à écrire** et **Compteur** (pour les mots), et **Tracé des lignes** (lignes, formes et icônes).
  - pour attirer l’attention, **Lueur**, **Frétillement**, **Battement de cœur**, **Tremblement gélatineux**, **Éclair**, **Balancement vertical** et **Explosion de confettis** ; à la sortie, **Flou**, **Chute**, **Retourner**, **Roulement** et **Surgissement**. Une animation a aussi :
  - **Début** → **Au clic sur une partie** : choisissez **La partie** dans la liste, ou **Choisir sur la diapositive** (Échap arrête). Pendant la présentation, chaque clic sur cette partie la rejoue, en plus des clics propres à la diapositive, et une partie qui arrive ainsi reste masquée jusque-là.
  - **Il bouge** : **En douceur**, **Avec un effet ressort**, **Avec un rebond**, **Régulièrement** ou **Avec vivacité**.
  - **Mots** (zones de texte et formes) : **Tout d’un coup**, **Mot par mot** ou **Lettre par lettre**.
  - **Continuer** (un effet qui attire l’attention) : il se poursuit sans fin (∞ dans la liste).
- Onglet **Diapositive** : les transitions **Cube**, **Retourner**, **Dissolution**, **Cercle**, **Stores** et **Glitch**.
  - un **Arrière-plan animé** (**Aurores boréales**, **Particules flottantes**, **Ciel étoilé**, **Vagues**, **Maillage de couleurs**, **Grille animée** ou **Lumières douces**, aux couleurs du thème, animé pendant le diaporama et fixe ici, plus lent là où votre appareil demande moins de mouvement) ;
  - et **Une vidéo en arrière-plan** (**Depuis cet appareil**, ou **Un dans cette présentation**), lue sans le son, en boucle, derrière la diapositive (**Plus sombre** l’assombrit).
- Onglet **Format** : un **Effet de texte** pour les mots (**Dégradé de couleurs**, **Lueur**, **Lettres contourées**, **Néon** ou **Ombre portée longue**), **Verre dépoli** pour un remplissage (ce qui se trouve sous la partie transparaît, flouté), et **Quand le pointeur est dessus** pour n’importe quelle partie (**Il s’élève**, **Il grandit**, **Il brille** ou **Il s’incline vers lui**, dans le diaporama sur un ordinateur).
- Onglet **Thème** : **Barre de progression dans le diaporama**, une fine ligne en haut dans la couleur d’accent.

Un fichier PowerPoint obtient à la place le plus proche de ses propres effets ([Diapositives pour le web ou pour PowerPoint](#slides-for-the-web-or-for-powerpoint)).

## Idées de design et autres aides pour les diapositives

- **Idées de design** (l’ampoule dans la barre d’outils, ou **Diapositive → Idées de design**) : trois façons de mettre en page la diapositive où vous vous trouvez, créées à partir de ses propres mots, images et chiffres (rien d’inventé, rien d’oublié), à la place du panneau latéral.
  - Ce sont celles qui conviennent à son contenu : **Image en arrière-plan**, **Grand chiffre**, **Moitié-moitié**, **Cartes**, **Étapes**, **Une seule affirmation**, **Bandeau latéral**, **En colonnes**, **Grille d’images**, **Graphique d’abord**, **Devis**, **Page de magazine** ou **Centré**.
  - Cliquez sur l’une pour la mettre sur la diapositive (« Sur la diapositive » la signale, et Annuler la retire) ; **Plus d’idées** en propose d’autres. Le [modèle d’appoint](/settings?s=models&find=Helper%20model) les crée (« Par Claude » quand l’app le choisit).
- **Reformuler** (en premier dans la barre d’outils du texte, avec une zone de texte ou une forme sélectionnée) : les mots sélectionnés (ou tous) **Plus court**, **Plus long**, **Plus simple**, **Plus formel**, **Plus amical**, avec **Corriger l’orthographe et la grammaire**, **Traduire en** (douze langues, ou **Une autre langue**) ou **Indiquer comment le réécrire**, par le modèle d’appoint, avec la même mise en forme.
  - Annuler le rétablit. Les documents l’ont aussi.
- **Animer toutes les diapositives** (en haut de l’onglet **Animer**) :
  - **Discret** (les éléments apparaissent en fondu, calmement et rapidement)
  - **Dynamique** (les éléments montent et glissent, les lignes se tracent, les chiffres s’incrémentent) ou **Marquant** (les éléments tombent, surgissent et se retournent, et les diapositives tournent en cube ; dans une présentation conçue pour PowerPoint, elles zooment), à la place des animations des diapositives, le titre de chaque diapositive en premier
  - un petit aperçu les joue (**Rejouer**). **Retirer toutes les animations** supprime les animations et les transitions. Annuler rétablit l’un comme l’autre.
- **Vérifier l’accessibilité** (**Outils**) :
  - le panneau **Vérification de l’accessibilité** liste ce qui peut empêcher quelqu’un de voir, de lire ou de suivre les diapositives, diapositive par diapositive, et se met à jour au fil de vos modifications : une diapositive sans titre (**En faire le titre**, quand l’une de ses lignes pourrait l’être)
  - un titre lu après d’autres mots (**Lire d’abord le titre**)
  - une image sans description (**Décrire avec l’IA** : le modèle qui décrit les images que vous conservez en écrit une, dans la langue de la diapositive)
  - des mots qui ressortent trop peu sur ce qu’il y a derrière (**Utiliser une couleur qui ressort**, ou, sur l’image d’arrière-plan de la diapositive, **Assombrir l’image et éclaircir les mots**)
  - des mots de moins de 18 px (**Les mettre à 18 px**)
  - une vidéo qui démarre toute seule avec son son (**Le lire sans le son**) et un tableau sans ligne d’en-tête (**Ajouter une ligne d’en-tête**).
  - **Aller à** sélectionne la partie ; quand plusieurs peuvent être corrigées, un seul bouton corrige tout ce qu’il peut (**Corriger les 3 possibles**). Les diapositives ignorées ne sont pas vérifiées.
- **Traduire les diapositives** (**Outils**) : choisissez une langue, ou **Une autre langue** (saisissez-la, puis **Demander à l’agent**), et le panneau **Demander** s’ouvre avec la demande rédigée pour chaque diapositive (leurs mots, graphiques, quiz et notes du présentateur, la mise en page conservée). Envoyez-la, et l’agent les traduit sous vos yeux.

## Narrer, répéter et enregistrer une présentation

- **Narration** (dans l’onglet **Diapositive**) : une voix pour la diapositive. **Enregistrer** lit à partir de vos notes de l’intervenant pendant que vous parlez (un indicateur montre que vous êtes bien entendu ; puis **Encore** ou **Garder**).
  - **Créer avec l’IA** demande à un modèle vocal de lire les notes (ou le texte de la diapositive, s’il n’y a pas de notes) via OpenRouter, avec une voix que vous choisissez ou décrivez, son prix étant affiché au préalable ; **Narrer toutes les diapositives avec l’IA** le fait pour toutes en une seule fois.
  - La narration se lit à cet endroit, et la corbeille la retire. Le modèle vocal est celui défini dans [Paramètres → Images, vidéo et audio](/settings?s=images&find=Voice%20and%20sound%20model) ; sans clé OpenRouter, la boîte de dialogue en demande une.
- **Lire la narration** (la flèche de **Présenter**, ou **Diapositive → Autres façons de présenter**) : la présentation depuis le début, avec la narration de chaque diapositive lue à son arrivée, ses animations réparties sur sa durée, et la diapositive suivante qui arrive à la fin (une diapositive sans narration attend que vous passiez à la suite).
  - **K** la met en pause et la relance. Un fichier PowerPoint conserve la narration de chaque diapositive, lue quand la diapositive apparaît.
- **Répéter avec le coach** : faites votre exposé comme vous le feriez, avec **La durée visée** si vous le souhaitez.
  - Le coach chronomètre chaque diapositive et, là où le navigateur transcrit la parole en texte (Chrome, Edge et Safari le font), il affiche votre débit en mots par minute avec une discrète indication quand vous allez trop vite ou trop lentement, compte vos mots de remplissage (il connaît ceux de l’anglais, du chinois, du grec, de l’espagnol, du français et de l’allemand) et signale quand vous lisez la diapositive à voix haute.
  - Vient ensuite le **Bilan de la répétition** : votre durée par rapport à la durée visée, votre débit, vos mots de remplissage, les diapositives que vous avez lues à voix haute, expédiées ou sur lesquelles vous vous êtes attardé, et la durée de chaque diapositive. **Utiliser ces durées** fait passer chaque diapositive à la suivante toute seule après sa durée répétée.
- **Enregistrer une vidéo** (sur un ordinateur) : la présentation en plein écran, enregistrée pendant que vous la présentez, avec votre voix, votre caméra dans une bulle ronde et, si vous le souhaitez, la narration.
  - Le navigateur demande ce qu’il faut partager (choisissez cet onglet), un compte à rebours lance l’enregistrement, et **Pause** et **Arrêter** se trouvent en haut. Ensuite, **Enregistrer la vidéo** ou **Télécharger** (en MP4 si le navigateur le permet, sinon en WebM).
- **Votre caméra** (**V**, ou **Votre caméra (V)** dans les commandes) : vous, dans une bulle ronde par-dessus les diapositives, dans la présentation, la vue de l’intervenant ou la fenêtre du public ([Présenter](#present)).
- **Télécommande sur téléphone** (dans les commandes de la présentation et de la vue de l’intervenant) : un code QR pour votre téléphone, qui ouvre la télécommande lorsqu’il est connecté à l’app : **Retour** et **Suivant** (avec l’image de la diapositive suivante), **Aller à une diapositive**, **Écran noir**, vos notes (**Notes plus petites**, **Notes plus grandes**) et un minuteur.
  - Le téléphone doit pouvoir joindre l’adresse de l’app : une adresse qu’il peut ouvrir, et non celle de cet ordinateur (localhost).

Les narrations sont conservées avec la présentation (jusqu’à 40 Mo chacune). La page web de la présentation ne les lit pas, et la narration d’un fichier PowerPoint n’est pas importée à son ouverture.

## Documents

Les documents sont conservés comme des pages, avec des versions, une image parmi les fichiers du projet et une adresse qui leur est propre. Vous les rédigez et les modifiez comme dans Word ou Google Docs, sur une page à la taille de leur papier, et vous les enregistrez en fichiers Word, OpenDocument, PDF, Markdown, EPUB, texte brut ou page web.

![Un document dans l’éditeur : le contour à gauche, la page au milieu et la barre d’outils au-dessus](images/library-doc.webp)

- **En créer un** :
  - demandez à un agent (« rédige-moi une lettre de motivation pour cette offre d’emploi », « transforme mes notes en un rapport de deux pages »)
  - **Nouveau** dans les **Fichiers** d’un projet, puis **Document** ([ou Nouveau document depuis la zone de recherche](/?new=doc)), pour démarrer :
    - à vide ;
    - à partir d’un de vos fichiers avec **Ouvrir un fichier Word, PDF ou texte** (un PDF arrive sous forme de texte : son titre, ses titres de section, ses paragraphes et ses listes, sans ses images ; un PDF numérisé n’a pas de texte à importer) ; Les grands titres gardent leur style même lorsqu’ils partagent une ligne avec du texte plus petit dans la colonne voisine.
    - à partir de l’un des types que l’agent produit bien (un CV, un compte rendu de réunion, un dossier de demande de subvention : [Créé avec l’IA à partir d’un type](#made-with-ai-from-a-kind)).
- **Les menus**, au-dessus de la page :
  - **Modifier** (**Annuler**, **Rétablir**, **Couper**, **Copier**, **Coller**, **Coller sans la mise en forme**, **Tout sélectionner**, **Trouver** et **Rechercher et remplacer**)
  - **Affichage** (**Contour**, **Commentaires**, **Afficher les commentaires résolus**, **Modifier ou suggérer**, **Zoom** de 50 % à 200 % ou **Ajuster à la largeur**, **Vérifier l’orthographe**, **Suggérer pendant la saisie**, **Poser une question sur ce document** et **Afficher le nombre de mots pendant la saisie**), **Insérer**
  - **Format** et **Outils** (**Nombre de mots**, **Raccourcis clavier**, **Dictée vocale**, **Lire à voix haute**, **Relire**, **Changer le ton**, **Traduire le document**, **Poser une question sur ce document**, **Accepter toutes les suggestions**, **Rejeter toutes les suggestions**, **Comparer avec une version**, **Reproduire la mise en forme** et **Imprimer**).
  - La loupe à leur extrémité, ou Alt+/, ouvre **Rechercher dans les menus** : saisissez ce que vous voulez (« nombre de mots », « fusionner ») et appuyez sur Entrée. Sur un téléphone, et dans une fenêtre étroite, les menus se trouvent derrière un seul bouton.
- **La barre d’outils** réunit ce que vous utilisez le plus : **Annuler** et **Rétablir** ; le style du paragraphe (**Texte normal**, **Titre**, **Sous-titre**, **Titre 1** à **Titre 4**, **Devis**, **Code** ou **Encadré**) ; la police et sa taille ; **Gras**, **Italique** et **Souligné** ; **Couleur du texte** et **Surligner**.
  - **Lien** (Ctrl+K) ; **Commenter** ; **Écrire avec l’IA** (l’étincelle) ; **Reformuler** ; **Reproduire la mise en forme** ; **Alignement** ; **Puces**, **Nombres** et **Liste de tâches** ; et **Tableau**, lorsque vous êtes dans un tableau. Sur un téléphone, elle défile latéralement.
- **Reformuler** (avec des mots sélectionnés) les fait réécrire par le [modèle d’appoint](/settings?s=models&find=Helper%20model) : **Plus court**, **Plus long**, **Plus simple**, **Plus formel**, **Plus amical**, **Corriger l’orthographe et la grammaire**, **Traduire en** (douze langues, ou **Une autre langue**) ou **Indiquer comment le réécrire** (« rends-le plus enthousiasmant »).
  - Les nouveaux mots gardent l’apparence des anciens, et Annuler les remplace par les précédents ; pendant que vous suggérez des modifications, il s’agit d’une suggestion. À côté, l’étincelle (**Écrire avec l’IA**) permet d’expliquer les mots sélectionnés, de les résumer ou d’en faire un tableau (voir [Écrire avec l’IA](#write-with-ai)).
- **Insérer** :
  - **Section créée avec l’IA** (un agent rédige l’un des types de section qu’il connaît, comme un résumé de direction : [Créé avec l’IA à partir d’un type](#made-with-ai-from-a-kind)), **Écrire avec l’IA** (le modèle d’appoint écrit à l’emplacement du curseur : [Écrire avec l’IA](#write-with-ai))
  - **Image** (**Une image depuis cet appareil**, **Une image du web**, **Photos libres de droits**, **Une image créée avec l’IA**, **Un dessin (SVG)** ou **Un graphique** : voir [Créer des images, des dessins, des graphiques et des vidéos avec l’IA](#make-pictures-drawings-plots-and-videos-with-ai))
  - **Signature** (l’une de vos signatures enregistrées, ou une que vous dessinez sur place : voir [Signatures](#signatures)), **Tableau** (choisissez sa taille), **Lien**, **Commenter**, **Équation** (sur sa propre ligne, ou **Maths au milieu du texte**), **Caractères spéciaux** (emoji et symboles, trouvés par leur nom)
  - **Encadré** (une boîte teintée avec un emoji : cliquez sur l’emoji pour le changer, et choisissez sa couleur dans **Format → Encadré**)
  - **Références** (**Note de bas de page** : [Notes de bas de page](#footnotes) ; **Citation** et **Bibliographie** : [Citations et bibliographie](#citations-and-a-bibliography) ; **Légende**, **Renvoi** et **Ajouter aux favoris** : [Légendes, renvois et favoris](#captions-cross-references-and-bookmarks) ; et **Table des matières**, créée à partir des titres et tenue à jour : cliquez sur une ligne pour aller à son titre)
  - **Un trait ou un saut de page** (**Une ligne horizontale** ou **Un saut de page**), **Date du jour**, **En-tête et pied de page**, et **Numéros de page**.
  - Quand le curseur est dans une cellule de tableau, une image, un tableau ou un trait se place juste après le tableau.
- **Saisissez « / »** au début d’une ligne, ou après une espace, pour obtenir une courte liste de ce que vous pouvez y mettre :
  - **Écrire avec l’IA**, des titres, des listes, une liste de tâches, une citation, du code, un encadré, un tableau, une image, une **Image créée avec l’IA**, un **Dessin (SVG)**, un **Graphique**, une signature, une équation, un trait horizontal, un saut de page, une table des matières ou la date du jour.
  - Continuez à saisir pour affiner la liste (« /tab »), puis appuyez sur Entrée (les touches fléchées s’y déplacent, ← et → d’une colonne à l’autre) ; Échap ou une espace la ferme.
- **Format** :
  - **Texte** (aussi **Barré**, **Exposant**, **Indice**, **Code**, et **MAJUSCULES**, **minuscules**, **Majuscule À Chaque Mot** ou **Majuscule en début de phrase**), **Styles de paragraphe**, **Alignement et retrait**, **Interligne et espacement des paragraphes** (**Simple**, **1.15**, **1.5** ou **Double**, avec ajout ou suppression de l’espace avant et après un paragraphe, et **Espacement personnalisé**), **Puces et numérotation**
  - **Tableau** lorsque vous êtes dans un tableau, **Style de citation** (**APA (7e édition)**, **MLA (9e édition)**, **Chicago (auteur-date)** ou **IEEE**), **Reproduire la mise en forme**, **Effacer la mise en forme** et **Mise en page**.
  - **Styles de paragraphe** comprend aussi **Mettre à jour « Titre 1 » pour correspondre** (au style du paragraphe où se trouve le curseur), **Modifier les styles** et **Réinitialiser les styles** ([Styles de paragraphe](#paragraph-styles)).
- **Rechercher et remplacer** (Ctrl+F, ou Ctrl+H pour remplacer) : chaque occurrence est signalée dans la page et celle où vous vous trouvez ressort ; **Respecter la casse**, **Mots entiers** et **Expression régulière** affinent la recherche. **Remplacer** modifie celle où vous vous trouvez, **Tout remplacer** toutes les occurrences, y compris dans les tableaux, et Ctrl+Z annule le tout en une fois.
- **Reproduire la mise en forme** (le rouleau de peinture) : cliquez dessus, puis sélectionnez des mots, et ils prennent l’apparence des mots où se trouvait votre curseur, ainsi que le style de leur paragraphe. Double-cliquez dessus pour le garder actif pour d’autres mots, jusqu’à ce que vous appuyiez sur Échap.
- **Clic droit** n’importe où sur la page pour un menu de ce que vous pouvez faire à l’endroit pointé (la touche menu ou Maj+F10 l’ouvre au niveau du curseur ; sur un téléphone, maintenez le doigt sur un mot : il est sélectionné, et le menu s’ouvre).
  - Sur du texte, il propose **Couper**, **Copier**, **Coller**, **Coller sans la mise en forme**, **Tout sélectionner**, **Lien**, **Commenter**, **Écrire avec l’IA**, **Styles de paragraphe** et **Effacer la mise en forme**, et, avec des mots sélectionnés, aussi **Gras**, **Italique**, **Souligné**, **Changer la casse**, **Reproduire la mise en forme**, **Réécrire avec l’IA** et **Interroger l’agent à ce sujet**.
  - Sur un lien : **Ouvrir le lien**, **Copier le lien**, **Modifier le lien** et **Retirer le lien**. Dans un tableau : ses lignes, colonnes et cellules, en comptant celles que vous avez sélectionnées (« Insérer 2 lignes au-dessus », « Supprimer 3 colonnes »), avec les autres actions sous **Texte**.
  - Sur une image : **Couper**, **Copier**, **Supprimer**, son alignement, **Légende**, **Description (texte alternatif)**, **Modifier l’image**, **Remplacer l’image**, **Modifier avec l’IA** et **Interroger l’agent à ce sujet**.
  - Sur des mots qui ont un commentaire : **Réponse**, **Résoudre**, **Modifier le commentaire**, **Résoudre avec l’IA** et **Supprimer le commentaire** ; sur une suggestion : **Accepter la suggestion** et **Rejeter la suggestion** ; sur une note de bas de page, une citation, un renvoi ou une équation : **Modifier** et **Supprimer**. Une version plus ancienne propose **Copier**, **Tout sélectionner** et **Trouver**.
  - Le curseur va là où vous cliquez, sauf si vous cliquez dans des mots déjà sélectionnés, qui le restent alors. Maj+clic droit ouvre à la place le menu du navigateur, avec ses suggestions d’orthographe (la dernière ligne du nôtre le signale tant que **Affichage → Vérifier l’orthographe** est activé).
  - Tout cela se trouve aussi dans les menus ci-dessus.
- **Pendant la saisie**, le document met en forme ce que vous écrivez, comme le fait Google Docs :
  - Une adresse web suivie d’une espace ou d’Entrée devient un lien.
  - " et ' deviennent des guillemets typographiques ; -- un tiret demi-cadratin et --- un tiret cadratin ; (c), (r) et (tm) leurs symboles ; -> et <- des flèches ; ... des points de suspension ; et 1/2, 1/4 et 3/4 leurs fractions quand le mot se termine.
  - Ctrl+Z juste après l’une d’elles annule seulement cette modification. Le code, les liens et les équations sont laissés tels quels, et rien ne se produit pendant que vous suggérez des modifications.
  - **Outils → Liens automatiques** et **Outils → Guillemets et symboles typographiques** les désactivent (ces réglages sont conservés sur cet ordinateur ou ce téléphone).
  - Une adresse web collée sur des mots sélectionnés en fait un lien vers cette adresse.
- **Glisser des mots** : sélectionnez des mots, puis faites-les glisser pour les déplacer ; maintenez Ctrl (⌥ sur Mac) pour les copier à la place. Déposés sur eux-mêmes, rien ne change, et Ctrl+Z annule un déplacement en une seule étape.
  - **Modifier → Coller** insère une image que vous avez copiée, comme le fait Ctrl+V ; un fichier qui n’est pas une image déposé sur la page indique quels types un document accepte.
- **La poignée à côté d’un bloc** (⋮⋮, affichée quand vous la pointez) : faites-la glisser pour déplacer le bloc, ou cliquez dessus pour **Transformer en**, **Dupliquer**, **Supprimer**, **Monter**, **Descendre**, **Commenter** et, sur un titre, **Copier le lien vers ce titre** (collé sur des mots sélectionnés dans le même document, il en fait un lien vers ce titre).
  - Sur un téléphone, **Modifier → Dupliquer le paragraphe**, **Monter le paragraphe** et **Descendre le paragraphe** font la même chose pour le paragraphe où vous vous trouvez.
- **Autres touches** : Ctrl+Maj+> et Ctrl+Maj+< (ou Ctrl+Maj+. et Ctrl+Maj+,) agrandissent ou réduisent le texte, d’un cran à la fois (**Format → Texte → Texte plus grand** et **Texte plus petit**).
  - Ctrl+] et Ctrl+[ augmentent ou diminuent le retrait.
  - Ctrl+Alt+C copie l’apparence des mots au niveau du curseur et Ctrl+Alt+V l’applique aux mots sélectionnés (**Format → Copier la mise en forme** et **Coller la mise en forme**).
  - Quand plusieurs lignes ou colonnes d’un tableau sont sélectionnées, l’ajout ou la suppression de lignes ou de colonnes agit sur toutes en une seule étape.
  - **Outils → Langue** indique la langue du texte : le navigateur vérifie l’orthographe en fonction d’elle, et le fichier Word l’indique aussi.
- **Listes numérotées** :
  - avec le curseur dans un élément numéroté
  - **Format → Puces et numérotation** (et un clic droit dessus) propose **Format des nombres** (**Nombres : 1. 2. 3.**, **Minuscules : a. b. c.**, **Chiffres romains minuscules : i. ii. iii.**, **Majuscules : A. B. C.** ou **Chiffres romains majuscules : I. II. III.**, pour toute la liste)
  - **Redémarrer la numérotation** (cet élément repart à 1), **Poursuivre la numérotation** (après d’autres paragraphes, la liste reprend à la suite de la liste précédente) et **Commencer à** (un nombre que vous indiquez).
  - Les pages, le PDF, l’impression et le fichier Word comptent de la même façon, et les formats de numérotation et les numéros de départ propres aux fichiers Word sont repris à l’ouverture.
- **Équations** : cliquez sur l’une d’elles pour la modifier. Vous l’écrivez en LaTeX (`\frac{a}{b}`, `x^2`, `\sqrt{x}`), avec des boutons pour les éléments courants, et vous la voyez dessinée au fil de la saisie.
- **Tables** : faites glisser la bordure entre deux colonnes pour les dimensionner.
  - Dans **Format → Tableau** (ou **Tableau** dans la barre d’outils) : ajout et suppression de lignes et de colonnes, **Fusionner les cellules** (faites d’abord glisser sur les cellules), **Séparer les cellules**, **Couleur de la cellule**, **Alignement vertical**, **Ligne d’en-tête** et **Créer un graphique de ce tableau** (un graphique de ses nombres, placé après lui).
  - Tab passe à la cellule suivante, avec une nouvelle ligne après la dernière.
- **Pages** : le document est mis en page sur des pages à la taille de son papier, comme dans Word : quand une page est pleine, la suite passe à la page suivante.
  - Un long paragraphe se poursuit en haut de la page suivante (deux lignes au moins sur chacune), un long tableau aussi, avec sa ligne d’en-tête répétée ; un titre reste avec le paragraphe qui le suit, et **Un saut de page** (Ctrl+Entrée) commence une nouvelle page.
  - Les notes de bas de page d’une page se trouvent en bas de celle-ci, le texte s’arrêtant au-dessus ; en deux ou trois colonnes, chaque paragraphe reste entier dans sa colonne. Les pages sortent comme celles du PDF et du fichier Word.
  - Sur un téléphone, et dans une fenêtre trop étroite pour le papier, le texte occupe tout l’écran à la place, sans pages.
- **En-tête et pied de page** : du texte en haut et en bas de chaque page, à gauche, au centre ou à droite, avec **Numéro de page** et **Nombre de pages** (« Page 3 sur 9 »), et **Première page différente** pour une page de titre.
  - **Insérer → Numéros de page** les met en place pour vous. Chaque page les affiche dans ses marges, avec son propre numéro ; il en va de même pour le PDF, le fichier Word et les pages imprimées. Cliquez sur l’un d’eux pour le modifier.
- **Images** : cliquez sur l’une d’elles pour la sélectionner et faites glisser un coin pour la dimensionner.
  - Sa barre la place **À gauche**, **Au centre** ou **À droite**, et lui donne une **Légende** et une **Description** (pour les personnes qui ne peuvent pas la voir).
  - Elle l’ouvre aussi dans l’éditeur d’images (**Modifier l’image** : [Modifier des images et des vidéos](#edit-pictures-and-videos)), met **Une autre image** à sa place, la modifie avec l’IA (la baguette, **La modifier avec l’IA** : **Modifier avec l’IA**, **Retirer l’arrière-plan** ou **En effacer une partie**), ou la supprime.
  - Une image collée ou déposée sur la page va là où vous la déposez. Le crédit d’une photo libre de droits devient sa légende lorsque sa licence en exige une.
- **Clés** : Ctrl+B, Ctrl+I et Ctrl+U ; Ctrl+Alt+1 à 4 pour un titre et Ctrl+Alt+0 pour le texte normal ; Ctrl+Maj+7, 8 et 9 pour les nombres, les puces et une liste de tâches ; Tab et Maj+Tab pour mettre une liste en retrait ; Ctrl+Entrée pour un saut de page.
  - Ctrl+Alt+M pour commenter ; Ctrl+Alt+F pour une note de bas de page ; Ctrl+J (ou Espace sur une ligne vide) pour écrire avec l’IA ; Ctrl+Maj+S pour la dictée vocale ; Ctrl+Alt+Maj+X pour suggérer des modifications ; Ctrl+Maj+C pour le nombre de mots ; Ctrl+P pour imprimer.
  - Au début d’une ligne, `# `, `- `, `1. `, `[] ` et `> ` créent un titre, une liste, une liste de tâches ou une citation. **Outils → Raccourcis clavier** (Ctrl+/) les répertorie tous.
- **Coller** depuis Word, Google Docs ou une page web : les titres, le gras, l’italique, les liens, les listes, les tableaux et les équations suivent, et le reste est écarté.
- En haut :
  - **Contour** (les titres, pour aller à l’un d’eux ; à côté de la page sur un grand écran) et **Mise en page** : **Format du papier** (**A4**, **US Letter**, **US Legal**, **A3** ou **A5**, dans une liste)
  - **Marges** (**Étroite**, **Moyen**, **Large**, ou en millimètres, pour chaque côté ; **Chaque côté** donne à chacun la sienne : **Marge du haut**, **Marge du bas**, **Marge de gauche** et **Marge de droite**), la **Police** et la **Taille** du document, **Orientation** (**Portrait** ou **Paysage**), **Colonnes** (1, 2 ou 3 sur chaque page)
  - **Couleur de la page**, un **Filigrane** (des mots tels que BROUILLON en travers de chaque page, ou une **Image**, en transparence ; **Aucun** le retire) et **En-tête et pied de page**.
  - Le PDF et le fichier Word sont configurés de la même façon, et un fichier Word que vous ouvrez conserve son papier et la marge de chaque côté.
  - Le nombre de mots s’affiche en bas à droite ; cliquez dessus pour le **Nombre de mots** : mots, caractères, paragraphes, pages et temps de lecture, des mots que vous avez sélectionnés le cas échéant (leurs pages, celles qu’ils couvrent).
- **Imprimer** (Ctrl+P, ou **Outils → Imprimer**) imprime le document tel que son PDF se présente, avec vos modifications, son en-tête et son pied de page et ses numéros de page, les notes de bas de page de chaque page en bas de celle-ci, ses colonnes, sa couleur et son filigrane.
- **Outils → Comparer avec une version** : choisissez l’une des versions du document, et il montre ce qui a changé depuis : les mots ajoutés en vert et soulignés, les mots supprimés en rouge et barrés, les paragraphes ajoutés ou supprimés, chaque modification étant listée à côté (cliquez sur l’une d’elles pour y aller).
  - **Restaurer cette version** rétablit cette version, comme **La rétablir** dans **Versions** ; **Retour au document** la quitte. Une version plus ancienne ouverte depuis **Versions** (l’horloge) montre de la même façon ce qui a changé depuis elle ; **Cette version telle qu’elle était** l’affiche telle quelle.

Sélectionnez des mots, et **Commenter** et **Interroger l’agent à ce sujet** s’affichent au-dessus. Le document s’enregistre tout seul pendant que vous le modifiez, et une ligne en bas indique **Enregistré** ou **Enregistrement…** (voir [Modifier à plusieurs, en direct](#edit-together-live)) ; **Enregistrer** (Ctrl+S) conserve une version tout de suite.

### Commentaires

Sélectionnez des mots, puis cliquez sur **Commenter** (au-dessus des mots, dans la barre d’outils, **Insérer → Commenter**, ou Ctrl+Alt+M), rédigez votre commentaire et appuyez sur **Commenter** (ou Ctrl+Entrée). Les mots reçoivent un marquage jaune ; ce que vous saisissez juste après eux (ou avant eux) reste en dehors du commentaire, comme dans Google Docs.

Sur un grand écran, les commentaires s’affichent à côté de la page, chacun au niveau de ses mots ; sur un écran plus étroit, et sur un téléphone, le bouton indiquant le nombre de commentaires ouverts, en haut, ouvre un panneau qui les réunit tous.

Chaque commentaire propose **Réponse**, **Résoudre** (la coche) et, dans son menu **Plus** (⋯), **Modifier** et **Supprimer**. Le marquage d’un commentaire résolu disparaît ; **Affichage → Afficher les commentaires résolus** les affiche de nouveau, avec **Rouvrir**. Cliquez sur un commentaire pour faire apparaître ses mots, ou cliquez sur les mots pour sélectionner leur commentaire.

Les agents lisent aussi les commentaires, ainsi que les mots sur lesquels chacun porte. **Résoudre avec l’IA**, sur un commentaire ou en haut des commentaires pour les traiter tous, demande à un agent d’apporter les changements demandés, de répondre à chacun et de le résoudre, sous forme de suggestions si vous êtes en mode suggestion ([Résoudre les commentaires avec l’IA](#resolve-comments-with-ai)) ; ses réponses apparaissent sous le nom **Agent**.

Les commentaires sont enregistrés dans le fichier Word comme des commentaires Word à part entière, réponses comprises, et reviennent des fichiers Word avec le nom de leur auteur : les commentaires d’un collègue affichent son nom et ses initiales (« Maria Lopez »), les vôtres apparaissent sous **Vous** et ceux d’un agent sous **Agent**.

### Suggérer des changements

**Affichage → Modifier ou suggérer → Suggérer des changements** (ou le crayon au bout de la barre d’outils, ou Ctrl+Alt+Maj+X) transforme vos changements en suggestions, comme le mode Suggestion de Google Docs et le suivi des modifications de Word : les mots que vous saisissez sont soulignés dans votre couleur, les mots que vous supprimez restent, barrés, jusqu’à ce que le changement soit accepté, une nouvelle mise en forme (gras, couleur) est soulignée en pointillés, et un paragraphe coupé en deux ou joint au précédent reçoit une barre sur le côté.

Les mots collés, un tableau ou une image que vous insérez, et ceux que vous supprimez sont aussi des suggestions ; le style, l’alignement et l’espacement d’un paragraphe changent comme en modification normale. Supprimer des mots que vous avez vous-même suggérés les retire aussitôt. **Modifier directement** (dans le même menu, ou en appuyant de nouveau sur le raccourci) revient à modifier le document.

Chaque suggestion s’affiche à côté de la page avec les commentaires (dans le panneau sur un écran étroit et sur un téléphone) : qui l’a faite, quand, et ce qu’elle fait (« Supprimer : “10 %”, Ajouter : “12 %” », « Mise en forme : Gras », « Un nouveau paragraphe »), avec **Accepter** (la coche), **Rejeter** (la croix) et **Réponse**. **Outils → Accepter toutes les suggestions** et **Rejeter toutes les suggestions** les traitent toutes d’un coup ; Ctrl+Z annule chacune de ces actions.

La recherche ignore les mots marqués pour être supprimés, **Remplacer** en mode suggestion suggère le changement, le nombre de mots les ignore, et **Copier** copie les mots tels que les suggestions les rendraient.

Les agents voient les suggestions et les acceptent, les rejettent ou y répondent, et peuvent suggérer leurs changements au lieu de les faire (« suggère tes modifications dans mon rapport »). Les fichiers Word les conservent comme des modifications suivies, dans les deux sens, avec l’auteur et la date de chacune ; le PDF et la page propre au document les montrent telles qu’elles apparaissent ici, et un fichier Markdown contient les mots tels qu’ils seraient une fois toutes les suggestions acceptées.

### Écrire avec l’IA

**Insérer → Écrire avec l’IA**, l’étincelle dans la barre d’outils, **Écrire avec l’IA** dans la liste « / », Ctrl+J, ou Espace sur une ligne vide ouvre une zone au niveau du curseur : dites ce qu’il faut écrire (« un paragraphe sur les risques du déménagement », « trois questions pour l’entretien ») et appuyez sur Entrée, ou choisissez **Continuer à écrire**, **Résumer le document ci-dessus**, **Rédiger une conclusion**, **Faire une liste de…** ou **Faire un tableau de…**.

Le [modèle d’appoint](/settings?s=models&find=Helper%20model) rédige à partir du document autour du curseur, dans sa langue et son ton, et n’invente aucun fait (là où il en faut un, il laisse un blanc tel que [date]). Ce qu’il écrit est inséré aussitôt après le paragraphe du curseur, teinté, avec **Garder**, **Réessayer** et **Abandonner** ; si vous suggérez des changements, le texte est inséré comme votre suggestion.

Lorsque des mots sont sélectionnés, la zone propose **Expliquer** (l’explication s’affiche dans la zone, pour **Ajouter comme commentaire** ou **Copier**), **Résumer** et **Faire un tableau avec ces mots** (les deux placent le résultat après les mots). La zone indique quel modèle a rédigé le texte, et ce qu’il a coûté lorsque le modèle d’appoint est facturé au mot.

**Affichage → Suggérer pendant la saisie** (désactivé tant que vous ne l’activez pas) affiche en gris, après une pause à la fin de ce que vous écrivez, la suite possible de la phrase : Tab l’accepte, Échap ou n’importe quelle autre touche l’abandonne. Chaque proposition est une question posée au modèle d’appoint ; elle arrive donc aussi vite que ce modèle répond.

Pour la fin du mot que vous saisissez, voir [Suggestions de mots pendant la saisie](/guide/documents-voice#word-suggestions-as-you-type) ; tant qu’une de ces suggestions s’affiche, celle-ci attend.

### Relire, changer le ton ou traduire

**Outils → Relire** demande au modèle d’appoint de lire tout le document, partie par partie (une barre indique où il en est ; **Arrêter** conserve ce qu’il a fait), pour l’orthographe, la grammaire, la ponctuation et la clarté. Chaque correction est insérée comme une suggestion de **IA**, à côté de la page, avec une réponse qui dit ce qu’elle corrige (Orthographe, Grammaire…) : acceptez ou rejetez chacune, ou utilisez **Outils → Accepter toutes les suggestions**. Les paragraphes qui ont déjà des suggestions en attente sont ignorés.

**Outils → Changer le ton** réécrit chaque paragraphe de façon **Plus formel**, **Plus amical**, **Plus assuré**, **Plus simple**, **Plus persuasif**, **Plus académique** ou **Plus concis**, **Sous forme de suggestions** ou directement (**Le modifier directement**). **Outils → Traduire le document** le traduit dans l’une des douze langues proposées (ou **Une autre langue**) : **Une copie comme nouveau document** (le document reste tel quel ; la copie s’ouvre), ou **Suggestions ici**.

### Poser une question sur ce document

**Affichage → Poser une question sur ce document** (ou **Outils**) ouvre un panneau à côté de la page : posez une question sur ce que dit le document (« Que décide-t-il pour le budget ? », « Qui s’occupe des tests ? ») et le modèle d’appoint répond à partir du seul document, chaque affirmation étant suivie de liens (¶3) vers les passages sur lesquels elle repose ; un clic mène au passage et le met en évidence. Posez d’autres questions pour poursuivre ; rien n’est conservé une fois le document fermé.

### Notes de bas de page

**Insérer → Références → Note de bas de page** (Ctrl+Alt+F) place une marque numérotée au niveau du curseur et ouvre une zone pour son texte (**Terminé**, ou Entrée ; Ctrl+B et Ctrl+I fonctionnent dans la zone). Les notes sont numérotées dans l’ordre de leurs marques et se placent en bas de la page où se trouve leur marque, sous un court filet ; sans pages (un téléphone, une fenêtre étroite), elles sont listées à la fin.

Cliquez sur une marque ou sur une note pour modifier son texte, ou **Supprimer la note de bas de page**. Le PDF et les pages imprimées les placent en bas de leurs pages, le fichier Word les conserve comme des notes de bas de page Word (et les notes de bas de page et notes de fin d’un fichier Word que vous ouvrez arrivent comme notes de bas de page), Markdown les écrit [^1].

### Citations et bibliographie

**Insérer → Références → Citation** ouvre une zone : **La trouver** par un DOI, un identifiant arXiv ou des mots de son titre ou de ses auteurs (recherchés dans Crossref, arXiv et doi.org ; seul ce que vous saisissez est envoyé), choisissez-en une **Dans ce document**, ou **La saisir à la main** (un livre, une page web…).

**Citer** place la citation au niveau du curseur, dans le style du document : **APA (7e édition)** « (Vaswani et al., 2017) », **MLA (9e édition)** « (Vaswani et al.) », **Chicago (auteur-date)** « (Vaswani, Shazeer, and Parmar 2017) » ou **IEEE** « [1] ». Cliquez sur une citation pour préciser quelle partie d’une source elle cite (« p. 4 »), en retirer une source, ajouter une **Autre source**, ou la supprimer.

**Insérer → Références → Bibliographie** place un titre et la liste des sources citées dans le document, dans l’ordre et la présentation du style, tenue à jour à mesure que vous citez. **Format → Style de citation** change d’un coup toutes les citations et la bibliographie. Le fichier Word les conserve comme des citations et une bibliographie Word (son onglet Références peut les modifier), et les citations d’un fichier Word arrivent comme celles du document.

### Légendes, renvois et favoris

La légende d’une image est numérotée lorsque vous activez **Numérotée** dans sa zone **Légende** (« Figure 1 : … ») ; **Insérer → Références → Légende** fait de même pour l’image sélectionnée, et donne à un tableau (curseur dans le tableau) une légende au-dessus, numérotée « Tableau 1 », ou à une équation un numéro à sa droite, « (1) ». Chaque type est numéroté séparément, dans l’ordre où ils apparaissent, et renuméroté quand vous les déplacez.

**Insérer → Références → Renvoi** liste ce vers quoi vous pouvez pointer : images, tableaux et équations numérotés, titres et favoris. Le renvoi affiche le nom de ce vers quoi il pointe (« voir Figure 2 », le texte d’un titre) et reste à jour quand il est renuméroté ou renommé ; cliquez dessus pour le faire pointer ailleurs.

**Insérer → Références → Ajouter aux favoris** nomme le paragraphe où se trouve le curseur (un ruban dans la marge l’indique), et **Lien** (Ctrl+K) peut mener à un titre ou à un favori du document au lieu d’une adresse (Ctrl+clic y accède). Les fichiers Word les conservent comme légendes numérotées, renvois et favoris.

### Styles de paragraphe

**Format → Styles de paragraphe → Modifier les styles** change l’aspect d’un style dans ce document : Texte normal, titre, sous-titre, titres, citations, code et encadrés, chacun avec sa **Police**, sa **Taille**, sa **Couleur**, son **Gras**, son **Italique**, son **Interligne**, son **Espace avant**, son **Espace après** et son **Alignement**, pour tous ses paragraphes à la fois.

**Mettre à jour « Titre 1 » d’après la sélection** prend l’aspect du paragraphe où se trouve le curseur pour son style ; **Réinitialiser ce style** et **Réinitialiser les styles** rétablissent l’aspect de l’app. Ils sont conservés dans le document, son PDF et son fichier Word (comme styles Word).

### Dictée vocale et lecture à voix haute

**Outils → Dictée vocale** (Ctrl+Maj+S) écoute avec la dictée propre à l’app (la reconnaissance vocale du navigateur, ou celle du serveur : [Paramètres → Voix](/settings?s=voice)) ; une barre au-dessus de la page montre ce qu’elle entend, et les mots sont insérés au niveau du curseur lorsque vous appuyez sur **Terminé**. **Outils → Lire à voix haute** lit le document à partir du curseur (ou les mots sélectionnés) avec la voix de votre navigateur (la voix et la vitesse de Paramètres → Voix), en marquant la phrase lue ; **Pause** et **Arrêter** se trouvent sur sa barre.

## Signatures

Dessinez votre signature (et vos initiales) une fois, puis placez-la dans ce que vous signez : vos documents ici, ainsi que les fichiers Word, PDF, images et documents qu’un agent signe pour vous, chaque fois seulement une fois que vous l’avez autorisé. Une signature ici est une image de votre signature, comme l’encre sur le papier : elle montre que vous avez signé, mais ce n’est pas une signature numérique cryptographique, qui prouve qui a signé un fichier et que rien n’y a changé depuis.

- **En créer un** : **Paramètres → App → Signatures → Nouvelle signature** (à côté du titre **Vos signatures** ; le (i) qui s’y trouve explique ce qu’est une signature ici, et ce qu’elle n’est pas).
  - Choisissez **Signature** ou **Initiales**, puis **Le dessiner** avec une souris, un doigt ou un stylet (le trait suit la pression d’un stylet, ou la vitesse de votre geste ; encre noire, bleue ou bleu foncé ; **Annuler** et **Effacer**, ou Ctrl+Z)
    - **Saisissez votre nom** et choisissez l’un des trois styles d’écriture manuscrite, ou **Importer une image** : une photo ou un scan de votre signature sur papier blanc, dont le fond est rendu transparent.
  - Donnez-lui un nom et cliquez sur **Enregistrer**. Elle est conservée comme une image rognée au plus près du tracé, transparente autour, et chiffrée sur l’ordinateur où l’app s’exécute.
- **Les modifier** se fait aussi là : le menu **⋯** de chacune propose **Renommer**, **La redessiner** et **Supprimer** (et **La garder pour plus tard**, pour une signature qu’un agent n’a reçue que pour une journée). Les documents et fichiers où elle figure déjà la conservent.
- **Signer un document** : placez le curseur à l’endroit voulu, puis **Insérer → Signature** (ou saisissez « /signature », ou trouvez-la avec Rechercher dans les menus). Choisissez l’une des vôtres, ou **En dessiner une nouvelle** là, en cochant **La garder pour plus tard** pour la conserver aussi.
  - Elle est insérée comme une image à gauche, dimensionnée pour une ligne de signature (les initiales plus petites) ; cliquez dessus pour la redimensionner ou la déplacer comme n’importe quelle image. Le fichier Word, le PDF et les autres exports la conservent.
- **Quand un agent la demande** : une carte dans la conversation, **Votre signature, s’il vous plaît**, propose le même cadre de dessin. Dessinez-la, saisissez-la ou importez-la, vérifiez son nom (**L’enregistrer sous**) et cliquez sur **Enregistrer** ; décochez **La garder pour plus tard** pour ne la conserver qu’une journée. L’agent apprend qu’elle est enregistrée, ainsi que son nom : il ne voit jamais l’image.
- **Quand un agent signe quelque chose pour vous** (un fichier Word, un PDF, une image PNG ou un document que vous avez conservé) : une carte vous demande d’abord : **Placer votre signature « … » ?**
  - Elle montre le fichier, l’endroit où elle ira (« Juste après « Signature : » », « À la place de « {{signature}} » », « Page 3 sur 4 · Au-dessus de « Signé par le locataire » ») et la page telle qu’elle sera, ou les mots autour de l’endroit.
  - **Autoriser** la place une fois ; **Autoriser pour cette session** permet à l’agent de cette session de placer de nouveau cette signature sans demander ; **Refuser** laisse tout tel quel.
  - Un fichier reçoit une copie signée à côté de lui (« Bail (signé).docx ») sauf si vous avez demandé qu’il soit signé sur place ; dans un fichier Word, une signature placée juste après des mots flotte devant le texte, comme signée sur la ligne, et ne déplace rien.
  - Un document que vous avez conservé reçoit une nouvelle version.

## Feuilles de calcul

Les feuilles de calcul sont conservées comme les pages, avec des versions, une image parmi les fichiers du projet et une adresse bien à elles. Vous y travaillez comme dans Excel, Google Sheets ou Airtable, avec des formules, des filtres, des règles sur l’apparence des cellules et sur ce qu’elles acceptent, des cases à cocher, des listes déroulantes, des graphiques, des tableaux croisés dynamiques, des cellules fusionnées, des notes et des commentaires, et un tableau Kanban, avec une IA qui écrit des formules, remplit des colonnes et répond à des questions sur vos données. Vous pouvez les enregistrer en fichiers Excel, CSV ou PDF.

![Une feuille de calcul avec un budget, ses totaux calculés par des formules et un graphique des mois à côté](images/library-sheet.webp)

- **En créer un** : demandez à un agent (« fais-moi un budget mensuel pour deux, avec les totaux », « mets ces chiffres dans une feuille de calcul et ajoute une colonne avec la part de chacun »), ou :
  - **Nouveau** dans les **Fichiers** d’un projet, puis **Feuille de calcul** ([ou Nouvelle feuille de calcul depuis la zone de recherche](/?new=sheet)) : vide, ou à partir d’un de vos fichiers avec **Ouvrir un fichier Excel ou CSV** (.xlsx, .ods, .csv ou .tsv).
  - Un de vos agents peut aussi ajouter une ligne à une feuille de calcul à chaque exécution, afin que ses chiffres s’accumulent avec le temps ([Une ligne dans une feuille de calcul](/guide/agents#a-row-in-a-spreadsheet)).
- **Cellules** : cliquez sur une cellule, ou faites glisser sur plusieurs (Maj+clic ajoute à la plage ; Ctrl+clic ou Ctrl+glisser sélectionne une autre plage à côté, pour un graphique de plusieurs plages ; cliquez sur la lettre d’une colonne ou le numéro d’une ligne pour la sélectionner en entier).
  - Tapez pour remplacer le contenu d’une cellule, ou double-cliquez dessus (ou F2) pour le modifier ; Entrée descend, Tab va à droite, Alt+Entrée commence une nouvelle ligne dans la cellule, Échap annule.
  - Une valeur qui commence par = est une formule : `=SUM(B2:B9)`, `=B2*C2`, `=IF(C2>100,"high","ok")`.
  - Les fonctions d’Excel sont là, près de trois cents (290) :
    - De SUM, AVERAGE et IF à VLOOKUP, XLOOKUP, SUMIFS, TEXT, SUBTOTAL, les dates, les prêts, l’amortissement et la loi normale.
    - Les plus récentes : LET et LAMBDA, MAP, REDUCE et SCAN, VSTACK, TAKE, CHOOSECOLS et les autres qui façonnent des tableaux de valeurs, TEXTSPLIT, TEXTBEFORE et TEXTAFTER, les expressions régulières avec REGEXMATCH, REGEXEXTRACT et REGEXREPLACE, TREND, LINEST, FORECAST et les autres fonctions statistiques.
    - Les fonctions SPLIT, JOIN, ARRAYFORMULA, COUNTUNIQUE, FLATTEN et SORTN de Google Sheets, qu’un fichier Excel conserve sous forme des valeurs qu’elles donnent.
  - HYPERLINK crée un lien, IMAGE place une image dans la cellule, et SPARKLINE un petit graphique : `=SPARKLINE(B2:M2, {"charttype","column"})`.
  - Pendant que vous en tapez une, cliquez sur des cellules pour les insérer ; les noms des fonctions correspondantes s’affichent dessous, et la fonction dans laquelle vous vous trouvez affiche ses arguments, celui où vous êtes en gras, avec une ligne sur ce qu’elle donne.
  - F4 fait passer la référence sous le curseur par ses signes $ ($A$1, A$1, $A1).
  - FILTER, SORT, UNIQUE, SEQUENCE et les autres fonctions qui donnent des tableaux de valeurs répandent leurs résultats dans les cellules en dessous et à côté (`=SORT(A2:C20,3,-1)`, `=UNIQUE(B2:B50)`, `=ARRAYFORMULA(LEFT(A2:A20, 3))`), qui doivent être vides : sélectionner l’une de ces cellules entoure le tableau et affiche sa formule, en grisé, dans la barre.
- **Toutes les fonctions** : **Insérer → Fonction** en liste quelques-unes parmi les plus courantes ; **Toutes les fonctions…** à la fin ouvre la liste de toutes les fonctions, chacune avec sa syntaxe et ce qu’elle donne, avec un champ pour en trouver une par son nom ou par ses mots ; en choisir une la commence dans la cellule.
- **La zone de nom**, en haut à gauche, affiche la cellule sélectionnée (ou son nom, quand c’est une [plage nommée](#named-ranges-protected-cells-and-groups)) ; tapez une cellule, une plage (C12, B2:D9) ou un nom et appuyez sur Entrée pour y aller.
  - À côté, la formule ou la valeur de la cellule, que vous pouvez aussi modifier là, et à son extrémité l’étincelle qui [écrit une formule](#ai-in-spreadsheets) pour vous. Un lecteur d’écran annonce la cellule où vous vous déplacez : son nom, ce qu’elle affiche et sa formule.
- **Les menus** : **Modifier**, **Affichage**, **Insérer**, **Format**, **Données** et **Outils** regroupent tout ce que fait l’éditeur, chacun avec ses raccourcis ; là où il n’y a pas de place pour eux (fenêtre étroite, téléphone), un seul bouton **Menus** les regroupe. **Rechercher dans les menus** (la loupe à côté, ou Alt+/) trouve une action par ses mots et l’exécute.
- **La barre d’outils** contient les actions les plus utilisées : **Annuler** et **Rétablir** ; **Affichage des nombres**, avec **Format as currency** ($), **Format as percent** (%), **Moins de décimales** et **Plus de décimales** ; **Taille du texte** ; **Gras**, **Italique**, **Barré** et **Couleur du texte**.
  - **Couleur de remplissage**, **Bordures** (où vont les lignes : toutes, intérieures, extérieures, un côté ou aucune ; et le type et la couleur de la ligne) et **Fusionner les cellules** ; **Alignement** (gauche, centre ou droite ; haut, milieu ou bas) et **Renvoyer les mots à la ligne dans la cellule** ;
  - **Reproduire la mise en forme** (le rouleau de peinture : cliquez dessus, puis sélectionnez les cellules à peindre avec l’apparence de la cellule sélectionnée ; double-cliquez pour peindre plusieurs endroits, et appuyez sur Échap pour arrêter ; aussi **Format → Reproduire la mise en forme**) ;
  - **AutoSum** (Σ : **Somme**, **Moyenne**, **Compter les nombres**, **Max** ou **Min** des nombres au-dessus de la cellule ou à sa gauche, ou sous chaque colonne sélectionnée) ; et **Créer un filtre**.
- **Colonnes et lignes** : faites glisser le bord de la lettre d’une colonne ou du numéro d’une ligne pour la redimensionner ; double-cliquez dessus pour l’ajuster à son contenu.
  - Faites un clic droit sur une lettre ou un numéro pour insérer, supprimer, masquer ou trier ; une ligne ou une colonne masquée se replie en une petite marque entre ses voisines, sur laquelle vous cliquez pour la réafficher (**Affichage → Afficher toutes les lignes masquées** et **Afficher toutes les colonnes masquées** aussi, ou **Format → Lignes et colonnes**).
  - **Affichage → Figer** garde les premières lignes ou colonnes en vue pendant le défilement (**Rows up to 12** et **Columns up to D** en figent autant que vous voulez ; la fenêtre garde toujours de la place pour défiler, donc un long gel n’affiche que ce qui tient).
  - Un clic droit sur une lettre ou un numéro (des colonnes ou lignes sélectionnées comptent ensemble) propose aussi **Redimensionner la colonne…** et **Redimensionner la ligne…** (une taille exacte en pixels), **Ajuster aux données**, **Freeze up to here**, **Grouper les lignes** (ou **Grouper les colonnes**) et **Dissocier les lignes** (ou **Dissocier les colonnes**), et **Déplacer vers la gauche**, **Déplacer vers la droite**, **Monter** et **Descendre** (comme en les faisant glisser).
  - Pour déplacer des lignes ou des colonnes, sélectionnez-les (cliquez sur le numéro ou la lettre) et faites glisser le numéro ou la lettre vers l’endroit voulu : une ligne indique où elles atterriront, et les formules qui les utilisaient suivent.
- **Feuilles** : les onglets en bas, avec **Ajouter une feuille** (+). Le menu d’un onglet propose **Renommer**, **Dupliquer**, **Couleur de l’onglet** (une barre colorée sous son nom), **Masquer cette feuille**, **Déplacer vers la gauche**, **Déplacer vers la droite**, **Ajouter une feuille à partir d’un fichier CSV** et **Supprimer cette feuille**.
  - Double-cliquez sur un onglet pour le renommer, et faites-le glisser pour le déplacer (sur un téléphone, **Déplacer vers la gauche** et **Déplacer vers la droite** font la même chose).
  - Une feuille masquée reste dans le classeur, ses formules continuant de fonctionner : le menu d’un onglet liste les feuilles masquées (**Show “Sheet 2”**), tout comme **Affichage → Afficher les feuilles masquées**. Les couleurs d’onglet et les feuilles masquées sont conservées dans les fichiers Excel, dans les deux sens.
  - Déposez un fichier .xlsx, .ods, .csv ou .tsv sur l’éditeur pour ajouter ses feuilles après celle où vous êtes (une seule étape à annuler).

### L’IA dans les feuilles de calcul

L’IA utilisée ici est le [modèle d’appoint](/settings?s=models&find=Helper%20model) que vous choisissez dans **Paramètres → Modèles**. Chaque outil indique sous son champ ce qu’il coûte : avec **Automatique**, Claude via Claude Code répond dans le cadre de votre abonnement, un modèle sur cet ordinateur répond gratuitement, et un autre modèle coûte ce que son fournisseur facture pour une courte question.

- **La fonction AI** : `=AI("Which country is this city in?", A2)` met la réponse du modèle d’appoint dans la cellule, comme la fonction IA de Google Sheets : une consigne, puis les cellules concernées.
  - La réponse est calculée une fois et conservée avec la feuille ; elle n’est redemandée que lorsque la consigne ou ces cellules changent, ou quand vous la demandez avec **Données → Actualiser les cellules IA** (ou clic droit → **Actualiser la réponse de l’IA**).
  - Recopiez-la vers le bas d’une colonne et les cellules sont interrogées ensemble, en une seule question plutôt qu’une par ligne. Une cellule IA porte une petite étincelle dans son coin, et affiche **Demande à l’IA…** pendant que sa réponse arrive.
  - L’ouverture d’une feuille ne demande jamais rien : les cellules IA qui attendent une réponse (un agent les a écrites, ou elles viennent d’un fichier) affichent **Pas encore demandé**, et **Demander maintenant** au bas de la feuille les interroge.
- **Écrire une formule** : l’étincelle au bout de la barre de formule (ou **Insérer → Formule avec l’IA**). Dites ce que vous voulez, comme « total de la colonne C où B vaut Payé », puis **Le rédiger** : la formule arrive avec une ligne sur ce qu’elle fait, et **Insert** la place dans la cellule sélectionnée.
- **Expliquer cette formule** : le point d’interrogation au bout de la barre de formule sur une cellule contenant une formule (ou clic droit → **Expliquer cette formule**, ou **Outils → Expliquer cette formule**) dit ce qu’elle fait en mots simples.
- **Remplir avec l’IA** (Ctrl+E, ou **Données → Remplir avec l’IA**) : tapez ce que vous voulez dans les premières cellules d’une colonne à côté de vos données, comme « J. Smith » à côté de « John Smith », puis appuyez sur Ctrl+E dans la colonne.
  - Le reste est rempli de la même façon. Un motif trouvé dans vos exemples le fait gratuitement (un mot ou une partie extraite, des mots joints, leur casse changée, des initiales, des chiffres) ; le modèle d’appoint fait ce qu’aucun motif n’explique.
- **Analyser les données** (**Données → Analyser les données**, ou **Outils**) : un panneau sur le tableau où vous êtes, avec ce que contient chaque colonne et des idées à insérer en un clic (des graphiques, et des tableaux croisés dynamiques faits de formules).
  - Posez-lui une question dans **Poser une question sur les données**, comme « Quel mois a le plus vendu ? », ou appuyez sur **Ce qui ressort, et d’autres idées avec l’IA** : la réponse arrive avec d’autres idées.
- **Nettoyer les données** (**Données → Nettoyer les données**) : un panneau qui repère ce qui est en désordre dans le tableau : des espaces en fin de mot, des nombres et des dates conservés comme du texte, des orthographes différentes d’une même chose dans une colonne (« payé », « Payé », « Recu »), des lignes en double et des lignes vides à l’intérieur du tableau.
  - **Corriger** en règle un, **Tout corriger** tous, en une seule étape que vous pouvez annuler ; **Afficher** sélectionne les cellules. Cela s’exécute sur votre ordinateur, gratuitement.
- **Tableau créé avec l’IA** (**Insérer → Tableau créé avec l’IA**) : dites à quoi il sert, comme « une liste de bagages pour une semaine en Islande, avec les quantités et des cases à cocher », puis **Créer le tableau**.
  - Vous le voyez avant son insertion : **Insérer ici** le place à la cellule sélectionnée, **Dans une nouvelle feuille** sur une feuille à part, avec ses cases à cocher, listes déroulantes, étoiles, dates et montants prêts.

Quand plusieurs nombres sont sélectionnés, la barre du bas affiche leur **Somme**, leur **Moyenne** et leur **Nombre** (de chaque plage sélectionnée, et de ce que les formules y ont répandu aussi). Sur un téléphone, touchez une cellule pour la sélectionner et touchez-la à nouveau pour taper ; un appui long ouvre le menu, la poignée ronde étire la sélection, les menus sont sous un seul bouton, et les panneaux montent du bas.

Elle s’enregistre toute seule pendant que vous modifiez, et une ligne en bas indique **Enregistré** ou **Enregistrement…** (voir [Modifier à plusieurs, en direct](#edit-together-live)) ; **Enregistrer** (Ctrl+S) conserve une version tout de suite.

### Copier, remplir et rechercher

- **Copier et coller** : Ctrl+C, Ctrl+X et Ctrl+V copient, coupent et collent, aussi vers et depuis Excel et Google Sheets (les formules collées suivent leurs cellules, et une valeur collée sur plusieurs cellules les remplit toutes).
  - **Collage spécial** (clic droit, ou **Modifier → Collage spécial**) colle **Valeurs uniquement** (Ctrl+Maj+V), **Formats uniquement**, **Formules uniquement** ou **Transposé** (les lignes en colonnes).
  - Les cellules que vous coupez se déplacent pour de bon, comme dans Excel et Google Sheets : avec leurs formats, notes et commentaires, et chaque formule, plage nommée, graphique, règle et liste déroulante qui les utilisait les suit là où elles atterrissent (même sur une autre feuille), de sorte que rien ne se transforme en zéro ou en référence cassée.
  - Pour déplacer des cellules à la souris, faites glisser la bordure des cellules sélectionnées (le pointeur devient un curseur de déplacement) vers l’endroit voulu ; maintenez Ctrl (⌥ sur un Mac) pour déposer une copie à la place. Le déplacement fonctionne comme un couper-coller : ce qui pointait vers les cellules les suit.
  - Un tableau copié depuis Excel, Google Sheets, LibreOffice ou une page web garde son apparence une fois collé : gras, italique, souligné, barré, couleurs du texte et de remplissage, alignement et formats de nombre (pourcentage, monétaire, dates, codes propres à Excel) viennent avec les valeurs.
  - Si ce que vous avez copié est une image, l’éditeur indique qu’elle ne peut pas être collée dans des cellules au lieu de ne rien faire.
- **Remplir avec l’IA** (Ctrl+E) : une colonne remplie de la façon dont vous l’avez commencée (voir [L’IA dans les feuilles de calcul](#ai-in-spreadsheets)).
- **La poignée de recopie** : le petit carré au coin de la sélection.
  - Faites-la glisser vers le bas ou sur le côté pour poursuivre une série (1, 2, 3 ; 5, 10, 15 ; des dates par jour, ou par mois ou année quand les cellules avancent ainsi ; lundi, mardi ; janvier, février ; Article 1, Article 2) ou pour copier les cellules (un nombre seul est copié ; maintenez Ctrl pour compter à partir de lui) ;
  - les formules suivent comme lorsqu’on les copie, et l’apparence de chaque cellule vient aussi. Double-cliquez dessus pour remplir vers le bas aussi loin que la colonne voisine contient des données. Ctrl+D et Ctrl+R remplissent vers le bas et vers la droite à partir de la première ligne ou colonne sélectionnée.
- **Rechercher et remplacer** (Ctrl+F, Ctrl+H, ou **Modifier → Rechercher et remplacer**) trouve des mots dans ce qu’affichent les cellules, ou dans leurs formules avec **Dans les formules**.
  - **Respecter la casse**, **Mots entiers**, **Expression régulière** (un motif comme `^\d{4}-` ou `colou?r`, avec `$1` dans le remplacement pour un groupe), **Cellule entière**
    - **Toutes les feuilles** et **Uniquement dans les cellules sélectionnées** (sélectionnez d’abord les cellules, puis cochez-la : la recherche et **Tout remplacer** restent à l’intérieur) restreignent ou élargissent la recherche, et les flèches (ou Entrée) passent d’une cellule trouvée à la suivante.
  - **Remplacer** modifie la cellule affichée, **Tout remplacer** toutes, en une seule étape que vous pouvez annuler.
- **Clés** : Ctrl+P ouvre la configuration d’impression ; Ctrl+B, Ctrl+I et Ctrl+U ; Alt+Maj+5 barre le texte ; Suppr efface ; Ctrl+Z annule et Ctrl+Maj+Z (ou Ctrl+Y) rétablit ; Ctrl et une flèche vont au bord des données ; Ctrl+Espace sélectionne la colonne, Maj+Espace la ligne.
  - Ctrl+; insère la date du jour et Ctrl+Maj+; l’heure ; Ctrl+\ efface la mise en forme ;
  - Ctrl+` affiche les formules dans les cellules ; Ctrl+Alt+M commente ; Ctrl+K insère un lien ; Ctrl+E remplit avec l’IA ; Alt+Maj+→ groupe les lignes et Alt+Maj+← les dissocie ; Ctrl+/ liste tous les raccourcis.
  - Un clic droit sur des cellules propose **Couper**, **Copier**, **Coller**, **Collage spécial**, l’insertion, la suppression et le masquage de lignes et de colonnes, le tri, **Insérer une note**, **Commenter**, **Développer la ligne**, **Effacer** et **Interroger l’agent à ce sujet**. Sur le numéro d’une ligne ou la lettre d’une colonne, il porte sur cette ligne ou cette colonne.
  - Formats de nombre rapides comme dans Excel : Ctrl+Maj+1 nombre, 2 heure, 3 date, 4 monétaire, 5 pourcentage et 6 scientifique. Alt+= est la somme automatique (aussi **Insérer → AutoSum**).

### Trier, filtrer et ranger les données

- **Filtres** : **Données → Créer un filtre** (le bouton de filtre de la barre d’outils, ou Ctrl+Shift+L) place un bouton sur chaque colonne de la ligne d’en-tête du tableau.
  - Le bouton d’une colonne propose **Trier de A à Z** et **Trier de Z à A**, **Filtrer par condition** (est vide, le texte contient, commence par, est exactement, supérieur à, entre, une date avant ou après, ou une formule personnalisée) et **Filtrer par valeurs** (chaque valeur avec le nombre de lignes qui l’ont, un champ pour en trouver une, **Tout sélectionner** et **Effacer**).
  - Les lignes qu’il masque sont cachées, non supprimées, et les formules les comptent toujours ; les numéros des lignes qu’il parcourt s’affichent en couleur, et une ligne saisie juste sous le tableau s’y ajoute. **Données → Retirer le filtre** le retire.
- **Tri** : **Données → Trier la plage** trie les cellules sélectionnées (ou le tableau autour de la cellule sélectionnée) selon plusieurs colonnes à la suite, chacune de A à Z ou de Z à A, avec ou sans **Les données ont une ligne d’en-tête** ; **Données → Trier la feuille par colonne** trie tout le tableau selon la colonne de la cellule active.
- **Données → Supprimer les doublons** retire les lignes dont les valeurs, dans les colonnes que vous choisissez, correspondent à celles d’une ligne située au-dessus, et indique combien ont disparu.
  - **Diviser le texte en colonnes** sépare les mots de chaque cellule à une virgule, un point-virgule, une espace, une tabulation ou ce que vous saisissez (il trouve seul le séparateur) dans les colonnes à sa droite ; **Supprimer les espaces superflus** retire les espaces autour des mots et réduit les suites d’espaces à une seule.
- **Données → Résumer par** résume un tableau comme le fait un tableau croisé dynamique, sur une nouvelle feuille : une ligne pour chaque valeur de la colonne choisie (et une colonne pour chaque valeur d’une seconde, si vous le souhaitez), chaque colonne de valeurs étant additionnée, comptée, moyennée, ou réduite à son minimum ou son maximum, ainsi que les totaux.
  - Il est fait de formules, donc il suit les changements des cellules du tableau.
- **Données → Tableau croisé dynamique** ouvre un panneau pour en créer un plus complet :
  - **Lignes** selon une colonne (ou deux), **Colonnes** selon une autre
  - **Valeurs** (chacune étant la **Somme**, le **Nombre**, la **Moyenne**, le **Minimum** ou le **Maximum** d’une colonne ; ajoutez-en autant que vous voulez) et **Filtres** (décochez les valeurs d’une colonne pour les exclure), puis **La créer** : une feuille à part, faite de formules qui suivent le tableau.
  - Sur cette feuille, **Données → Modifier le tableau croisé dynamique** rouvre le panneau pour le modifier, et **Mettre à jour** le recrée (une valeur nouvelle dans le tableau obtient sa ligne).
- **Données → Nettoyer les données** trouve et corrige ce qui est en désordre dans un tableau (voir [L’IA dans les feuilles de calcul](#ai-in-spreadsheets)).

### Mise en forme conditionnelle, cases à cocher et listes déroulantes

- **Mise en forme conditionnelle** (**Format → Mise en forme conditionnelle**) ouvre un panneau des règles de la feuille, dans l’ordre : la première dont la condition est vraie pour une cellule lui donne son aspect.
  - Une règle s’applique à une plage, en **Couleur unique** : une condition et l’aspect qu’elle donne.
    - La condition : supérieur à, entre, le texte contient, est vide, une date avant, après ou aujourd’hui, valeurs en double ou uniques, les 10 premières ou dernières valeurs ou les 10 %, au-dessus ou en dessous de la moyenne, ou une formule telle que `=$C2>100`.
    - L’aspect : gras, italique, souligné, barré, une couleur de texte ou un remplissage.
    - **Échelle de couleurs** (deux ou trois couleurs de la valeur la plus basse à la plus haute) ou **Barres de données** (une barre aussi longue que chaque valeur).
  - Les règles se déplacent vers le haut et vers le bas dans la liste.
- **Cases à cocher** : **Insérer → Case à cocher** place une case dans chaque cellule sélectionnée ; un clic ou la barre d’espace la coche, et elle contient TRUE ou FALSE pour les formules (`=COUNTIF(E2:E20,TRUE)`).
- **Listes déroulantes** : **Insérer → Liste déroulante** ouvre le panneau **Validation des données** avec les valeurs des cellules comme options, chacune avec la couleur de sa pastille. Une cellule affiche alors son option sous forme de pastille colorée ; un clic sur sa flèche (ou Alt+↓) ouvre la liste, et taper quelques lettres choisit l’option qui commence par elles.
- **Notes** : **Insérer → Note** donne cinq étoiles aux cellules ; cliquez sur une étoile pour noter.
- **Dates** : double-cliquez sur une date (ou appuyez sur Alt+↓ dessus, ou **Insérer → Date**) pour choisir un jour dans un calendrier.
- **Données → Validation des données** liste toutes les règles de la feuille : une liste déroulante d’options ou des valeurs d’une plage, une case à cocher, une note, un nombre ou une date dans une plage (entre, supérieur à…), un texte d’une certaine longueur, ou une formule personnalisée.
  - **Si les données ne sont pas autorisées** : **Afficher un avertissement** conserve ce que vous saisissez et marque la cellule d’un coin rouge, **Rejeter la saisie** la refuse et indique ce que la cellule accepte.

### Aspect, fusions, notes et commentaires

- **Format → Nombre** :
  - **Automatique**, **Texte brut**, **Nombre**, **Pourcentage**, **Scientifique**, **Comptabilité**, **Devise** (dollars, euros ou livres), **Date** (2026-11-05, 05/11/2026, 11/05/2026, 5 nov. 2026 ou jeudi 5 novembre 2026), **Heure**, **Date et heure**
  - **Durée** (heures au-delà d’une journée, 26:30:00) et **Format de nombre personnalisé** : un code Excel tel que `#,##0.00;[Red]-#,##0.00`, `0.0%` ou `d mmm yyyy`, avec ce que la cellule afficherait et des codes pour commencer.
  - **Format** propose aussi **Police**, **Taille du texte**, **Alignement**, **Rotation** (inclinée ou tournée vers le haut ou le bas), **Bordures** et **Effacer la mise en forme**.
- **Cellules fusionnées** : **Format → Fusionner les cellules** (ou le bouton de la barre d’outils) propose **Tout fusionner**, **Fusionner horizontalement**, **Fusionner verticalement** et **Annuler la fusion**. Une cellule fusionnée s’affiche comme une seule, en sélectionner une partie sélectionne tout, et ce que vous saisissez va dans sa première cellule (seule la valeur de celle-ci est conservée à la fusion).
- **Notes** : faites un clic droit sur une cellule puis **Insérer une note** (Shift+F2) pour y laisser une note : un petit coin orange marque la cellule, et la pointer (ou la sélectionner) affiche la note. **Modifier la note** la change ou la supprime.
- **Commentaires**, à côté des notes comme dans Sheets qui a les deux, sont des fils pour discuter d’une cellule : faites un clic droit dessus puis **Commenter** (ou **Insérer → Commenter**, ou Ctrl+Alt+M), écrivez le commentaire et appuyez sur **Commenter** (ou Ctrl+Entrée).
  - Un coin violet marque la cellule tant que le commentaire est ouvert, et la pointer (ou la sélectionner) en montre un aperçu ; cliquez dessus pour ouvrir **Commentaires**, le panneau qui contient tous les fils de la feuille (**Affichage → Commentaires** l’ouvre aussi), avec le fil de la cellule sélectionnée en haut, puis les fils ouverts en premier.
  - Chacun propose **Réponse**, **Résoudre** (la coche) ou **Rouvrir**, et dans son menu (⋯) **Modifier** et **Supprimer**, avec l’auteur de chaque message (**Vous** ou **Agent**) et sa date ; cliquez sur la cellule d’un fil pour y aller.
  - Les commentaires restent attachés à leurs cellules quand des lignes et des colonnes sont insérées ou supprimées, quand les lignes sont triées, et quand des cellules sont coupées et collées.
  - Les agents les lisent, y répondent, les résolvent et en ajoutent : **Résoudre avec l’IA**, sur un fil ou en haut de **Commentaires** pour tous ceux de la feuille, fait appliquer par un agent les modifications demandées ([Résoudre les commentaires avec l’IA](#resolve-comments-with-ai)).
- **Zoom** : **Affichage → Zoom**, de 50 % à 200 %, ou Ctrl+molette (le pincement d’un pavé tactile) sur la grille ; conservé sur cet appareil.

### Plages nommées, cellules protégées et groupes

- **Données → Plages nommées** liste les noms du classeur, chacun représentant une plage, une valeur ou une LAMBDA : **Ajouter un nom** avec sa plage (au départ, les cellules sélectionnées), pour **Tout le classeur** ou **Cette feuille**.
  - Les formules les utilisent par leur nom (`=SUM(Sales)`, `=B2*TaxRate`, `=Net(B2)` pour une LAMBDA nommée), la barre de formule les propose pendant la saisie, et la zone de nom y mène. Un nom suit ses cellules quand les lignes, colonnes et feuilles changent ; le renommer modifie les formules qui l’utilisent.
- **Données → Protéger les feuilles et les plages** : protégez **Une plage** ou **Toute la feuille** (avec des cellules laissées ouvertes), pour **Refuser les modifications** (elles attendent que vous retiriez la protection, dans le même panneau) ou **Afficher un avertissement** (une confirmation vous est demandée avant les modifications ; pas de nouvelle demande pendant cinq minutes).
- **Données → Grouper les lignes** (ou **Grouper les colonnes**, avec des colonnes entières sélectionnées ; Alt+Shift+→) place les lignes sélectionnées sous un crochet à côté de leurs numéros, avec − à son extrémité pour les replier et + pour les afficher de nouveau ; les groupes peuvent être imbriqués. **Dissocier les lignes** (Alt+Shift+←) retire un groupe.
- **Insérer → Lien** (Ctrl+K) donne un lien à une cellule : une adresse web, ou un emplacement du classeur (`Sheet2!A1`, une plage nommée). Les mots d’un lien s’affichent dans la couleur des liens ; sélectionnez la cellule et sa carte propose **Ouvrir** (ou **Y aller**).
- **Affichage → Quadrillage** affiche ou masque les lignes de la grille.

### Valeur cible et repérage des formules

- **Outils → Valeur cible** : la valeur d’une cellule qui fait donner à une formule le résultat voulu. **Cellule à définir** (celle de la formule), **À la valeur**, **En modifiant la cellule** (un nombre qu’elle utilise), puis **Se déplacer dans le son** : il indique ce qu’il a trouvé, et **Le mettre dans** le place dans la cellule.
- **Outils → Repérer les antécédents** entoure en bleu les cellules qu’utilise la formule sélectionnée ; **Repérer les dépendants** entoure en vert les cellules dont les formules utilisent la cellule sélectionnée (celles d’autres feuilles sont nommées dans une note). **Effacer les traces** retire les contours.

### Configuration de l’impression et du PDF

**Outils → Configuration de l’impression et du PDF** définit comment la feuille s’imprime et part en PDF : **Orientation** (**Selon sa largeur**, **Portrait** ou **Horizontalement**), **Taille** (**Ajuster à la largeur de la page**, **Tenir sur une page** ou **Taille réelle**), une **Zone d’impression** (**Les cellules sélectionnées**, ou toute la feuille), les **Lignes d’en-tête répétées sur chaque page** (ses lignes figées, ou une première ligne de texte, si vous laissez le champ vide) et le **Quadrillage**. Son fichier Excel les conserve comme la mise en page d’Excel.

### Graphiques

**Insérer → Graphique** dessine les cellules sélectionnées (ou le tableau autour de la cellule sélectionnée) sous forme de graphique à côté d’elles : un graphique en colonnes, en barres, en courbes, en aires, en secteurs, en anneau, en nuage de points, combiné (colonnes et une courbe), un histogramme, un graphique à bulles ou un radar.

Pour représenter des plages éloignées les unes des autres, sélectionnez la première et faites Ctrl+clic ou Ctrl+glisser sur les autres avant **Insérer → Graphique** : les libellés viennent de la première, les valeurs des autres (A1:A7 et F1:F7 dessinent la colonne F selon les noms de la colonne A, sans B à E).

Cliquez sur un graphique pour le sélectionner, faites-le glisser pour le déplacer, faites glisser ses poignées pour le redimensionner et appuyez sur Suppr pour le retirer. Double-cliquez dessus pour ouvrir son panneau :

- Son **Type**, sa **Plage de données** (une plage, ou plusieurs séparées par des virgules : `A1:A7,F1:F7`), les séries **En colonnes** ou **En lignes**, et la première ligne et la première colonne comme noms et libellés.
- **Empilé** ou **Empilé à 100 %**, **Étiquettes de données** (les valeurs sur le graphique) et les **Intervalles** d’un histogramme.
- **Chaque série** : dessinée en **Colonnes** ou en **Ligne**, sur l’**Axe de gauche** ou un second **Axe de droite**, avec une **Courbe de tendance linéaire** ou une **Courbe de tendance exponentielle**.
- Le **Minimum et maximum de l’axe**, son **Titre**, les **Titres des axes**, la **Légende** et les **Couleurs**.

Un graphique repose sur les cellules qui sont dessous, comme les graphiques d’Excel qui se déplacent et se redimensionnent avec les cellules : les lignes ou colonnes insérées au-dessus ou avant le déplacent, celles insérées en dessous l’étirent, de même qu’une ligne agrandie en hauteur ou une colonne élargie ; masquer les lignes ou colonnes situées dessous le replie avec elles, et sa plage suit aussi les cellules.

Il suit les cellules quand elles changent, exclut les lignes qu’un filtre masque, et apparaît dans la page du classeur, son PDF et son fichier Excel sous forme de graphique propre à Excel. Une plage qu’il ne peut pas dessiner (plages de longueurs différentes, sur deux feuilles, ou texte qui n’est pas une plage) en donne la raison, dans le graphique et sous sa **Plage de données**, au lieu de faire disparaître le graphique.

### Lignes en cartes et tableau kanban

Le bouton sur le numéro d’une ligne (ou la barre d’espace sur une ligne sélectionnée avec Shift+Espace, ou un clic droit → **Développer la ligne**, ou **Outils → Développer la ligne**) ouvre la ligne sous forme de carte, comme Airtable ouvre un enregistrement : ses cellules sous les en-têtes de leur colonne, à lire et à modifier, avec les cases à cocher, listes déroulantes et étoiles comme dans la grille ; les flèches en haut mènent à la ligne précédente et à la suivante.

**Affichage → Tableau kanban** montre un tableau qui a une colonne de liste déroulante sous forme de tableau de bord : une colonne de cartes pour chacune de ses options (et une pour les lignes sans option), chaque carte étant une ligne, sa première cellule comme titre et les champs que vous choisissez dessous.

Faites glisser une carte vers une autre colonne pour changer l’option de sa ligne, cliquez dessus pour ouvrir la ligne sous forme de carte, et **Ajouter une ligne** pour en placer une nouvelle sous le tableau. **Grouper par** choisit une autre colonne de liste déroulante, **Champs de la carte** les colonnes que les cartes affichent, et faire glisser une colonne de cartes par son nom change l’ordre des colonnes ; la × ramène à la grille.

Le tableau est conservé avec sa feuille tel que vous l’avez réglé, et **Affichage → Ouvrir la feuille sur son tableau de bord** fait ouvrir la feuille dessus.

Un fichier Excel que vous ouvrez ou enregistrez conserve tout cela :

- Ses filtres, mises en forme conditionnelles, listes déroulantes (avec les couleurs de leurs pastilles, et les options contenant des virgules ou des guillemets, ou plus nombreuses que ce qu’Excel admet dans une règle, sur une feuille de listes masquée), cases à cocher et autres règles.
- Les cellules fusionnées, les lignes et colonnes masquées, les groupes, les bordures et les formats de nombre.
- Les notes, les commentaires (comme les commentaires en fil d’Excel), les plages nommées, les liens et la protection d’une feuille entière.
- La configuration d’impression, et les graphiques sur leurs cellules (un histogramme sous forme de graphique en colonnes de ses intervalles).

Les fonctions plus récentes restent telles qu’Excel les écrit (celles propres à Google Sheets sous leur forme Excel : JOIN comme TEXTJOIN, REGEXMATCH comme REGEXTEST) ; les cellules IA et SPARKLINE, qu’Excel ne sait pas calculer, partent sous forme des valeurs qu’elles affichent. Un fichier OpenDocument (.ods) apporte ses cellules fusionnées, ses notes, ses listes et règles de validation, et la mise en forme conditionnelle que LibreOffice lui donne. La page du classeur et son PDF les montrent aussi.

### Voir ce qui a changé dans une feuille de calcul

Quand vous confiez une feuille de calcul à un agent (« ajoute les chiffres du mois dernier », « mets à jour le budget »), vous pouvez voir exactement ce qu’il a modifié, et rétablir ce que vous ne voulez pas.

- **Depuis la conversation** : la carte d’une feuille de calcul qu’un agent a modifiée dans cette réponse comporte **Voir ce qui a changé** (sur téléphone, son icône ; à côté de la conversation, une ligne sous la carte). Elle ouvre la feuille de calcul avec ce que cette réponse a modifié, par rapport à la version précédente.
- **Dans la feuille de calcul** : **Outils → Comparer avec la version précédente** compare la feuille de calcul avec sa version précédente ; **Outils → Comparer avec une version** vous permet de choisir n’importe laquelle de ses versions. Une version plus ancienne ouverte depuis **Versions** (l’horloge) se compare de la même façon, avec la version qui la précède.

La feuille affiche alors les changements directement sur place :

- les cellules dont la valeur ou la formule a changé sont en ambre ; un format de nombre ou une simple mise en forme (gras, couleur) apparaît en bleu ; les formules qui donnent un autre résultat uniquement parce que ce qu’elles utilisent a changé sont en ambre léger.
- les lignes et colonnes ajoutées sont en vert, et celles qui ont été supprimées s’affichent à leur ancien emplacement, en rouge et barrées.
- les onglets sous la feuille indiquent lesquels sont **nouveau**, **supprimé** ou renommés (**était Notes**), et combien de changements chacun comporte.

À côté, les changements sont listés onglet par onglet : chaque cellule avec ce qu’elle était et ce qu’elle est devenue (pour une formule, la formule et ce qu’elle affiche), chaque ligne ou colonne ajoutée ou supprimée avec ses premières cellules, les lignes déplacées (par un tri), et les autres éléments de l’onglet qui ont changé (graphiques, filtre, cellules fusionnées, etc.).

Cliquez sur un changement pour aller à sa cellule, ou sur une cellule colorée pour retrouver son changement dans la liste ; **Le résultat d’une formule a changé en conséquence** liste les formules dont le résultat a changé. Le haut indique quand cette version a été enregistrée et compte les changements : « 10 cellules modifiées sur 1 onglet · 1 ligne ajoutée · 1 onglet supprimé ».

Pour aligner les deux versions, les lignes sont mises en correspondance par une colonne clé quand le tableau en a une (une colonne de noms, d’identifiants ou de dates, entièrement remplie et sans doublon), ou sinon par le contenu de chaque ligne, et les formules sont comparées en suivant leurs références à travers les lignes et colonnes insérées ou retirées. Ainsi, une ligne insérée ne marque que cette ligne, et non toutes celles qui se trouvent en dessous.

Sous les changements de chaque onglet, une ligne indique comment ses lignes ont été alignées.

- **Rétablir la version 2**, en haut, restaure cette version en entier, sous forme de nouvelle version : celle que vous aviez reste parmi les versions, donc rien n’est perdu. Si vous avez des modifications non enregistrées, il vous demande d’abord confirmation, car elles seront abandonnées.
- **Rétablir ceci** (la flèche sur un changement) annule uniquement ce changement : une cellule revient comme elle était (sa formule écrite pour son emplacement actuel), une ligne ou colonne ajoutée est retirée, une supprimée est remise à sa place, un onglet ajouté est retiré, un supprimé est remis, un renommé retrouve son nom.
  - C’est un changement comme un autre : **Annuler** le reprend, et **Enregistrer** dans la barre du bas le conserve.
- **Une autre version** compare avec une autre version ; **Retour à la feuille de calcul** (ou Échap) permet de quitter.

Un agent peut aussi vous le dire : demandez « qu’as-tu modifié dans mon budget ? » et il liste les changements comme le fait la comparaison, cellule par cellule.

## Documents LaTeX

Un document LaTeX est constitué de son source (le fichier principal, main.tex, et tous les autres qu’il lit, comme un .bib de références) et de ses images, composés en pages par LaTeX sur l’ordinateur où tourne l’app. Vous modifiez le source à côté de ses pages composées, comme dans Overleaf, sous forme de code ou affiché comme un document, et vous enregistrez le PDF, le fichier .tex ou le projet entier.

![Un document LaTeX : son source à gauche et la page composée à droite](images/library-tex.webp)

- **En créer un** :
  - demandez à un agent (« rédige ces résultats sous forme d’un court article en LaTeX, avec les équations numérotées ») et regardez son source s’écrire
  - **Nouveau** dans les **Fichiers** d’un projet, puis **LaTeX** ([ou Nouveau document LaTeX depuis la zone de recherche](/?new=tex)), et choisissez le point de départ : **Article**, **Rapport**, **Livre ou thèse**, **Lettre**, **Diapositives Beamer**, **CV**, **Devoirs**
  - **Article de conférence** ou **Poster** (ceux que le TeX de l’ordinateur peut composer ; une ligne sous eux nomme les autres et ce qu’il faut installer pour eux).
  - Un article de conférence a son **Style d’article** sous les cartes : **Deux colonnes**, ou, pour **IEEE**, **ACM** ou **Springer LNCS**, chacun avec sa propre classe, son bloc de titre, son style de bibliographie et un refs.bib pour démarrer.
  - Ouvrez le vôtre avec **Ouvrir un fichier .tex ou .zip** (un seul fichier, ou le dossier d’un projet dans un .zip ; les images PDF qu’il contient deviennent des images PNG).
- **Le source** : un document d’un seul fichier a un onglet pour lui et un pour les **Images** (pour les ajouter, les renommer, les mettre dans une figure ou les retirer), et **+** à côté a **Nouveau fichier**, **Nouveau dossier**, **Ajouter des images** et **Ajouter un fichier depuis cet appareil**.
  - Un document de plus d’un fichier (un chapitre, une bibliographie, une image) a ses fichiers sous forme d’arborescence à gauche, et les onglets sont les fichiers que vous avez ouverts (voir [L’arborescence des fichiers](#the-files-tree)).
- **Code ou Visuel**, le sélecteur au-dessus du source : **Visuel** affiche le source comme un document pendant que vous saisissez, avec les titres, les mots en gras et en italique, les maths dessinées, les puces et les numéros dans les listes, les images, les figures et les tableaux encadrés avec leurs légendes, les citations, les références et les étiquettes sous forme de petites pastilles, les notes de bas de page repliées en une marque (pointez-la pour la lire) et les commentaires discrets.
  - Ce qui contient le curseur s’affiche de nouveau en source, de sorte que vous le modifiez tel quel : le texte est le même dans les deux cas. L’éditeur mémorise votre choix sur cet appareil.
- **Pendant la saisie**, l’éditeur propose ce qui convient : une barre oblique inverse propose des commandes LaTeX, chacune avec ce qu’elle fait (avec les `\newcommand` du document et ceux des packages qu’il charge) ; `\begin{` propose des environnements et ajoute le `\end{…}` correspondant.
  - `\usepackage{` propose des packages courants et indique lesquels manquent à cet ordinateur ;
  - `\cite{`, `\ref{` et `\includegraphics{` proposent les références, les étiquettes et les images du document : la clé d’une citation indique qui l’a écrite et ce que c’est (« Knuth 1984 — The TeXbook »), une étiquette indique de quel titre ou de quelle légende elle relève (« Figure : The model », « Section : Introduction »).
  - Sur un téléphone, la liste s’ouvre aussi pendant que vous saisissez ces commandes, en lignes assez grandes pour être touchées, chacune disant ce qu’elle fait ; touchez-en une pour la prendre (Entrée commence toujours une nouvelle ligne). Tab passe à l’endroit suivant à remplir.
  - Les parenthèses, accolades et le `$` se ferment tout seuls, et Entrée après un `\begin{…}` que vous avez saisi met son `\end{…}` en dessous. Quand le curseur est dans une formule (`$…$`, `\[…\]`, une équation, des équations alignées…), une carte au-dessus la montre dessinée, avec vos propres `\newcommand`.
- **Les menus** :
  - **Modifier** (annuler, **Rechercher et remplacer** avec Ctrl+F, **Rechercher dans tous les fichiers**, **Aller à la ligne**, **Aller à la définition**, **Commenter ou décommenter** avec Ctrl+/, **Ranger le source** et **Réécrire avec l’IA**)
  - **Insérer** (titres, listes, un tableau, une figure avec une image, des équations, un symbole, une référence, une citation, un renvoi, une note de bas de page, un commentaire, **Écrire avec l’IA**, **LaTeX à partir d’une image**, **Trouver une citation pour cela**, et sous **Plus** un lien, une citation en exergue, une preuve, une table des matières ou un saut de page)
  - **Format** (**Gras** avec Ctrl+B et **Italique** avec Ctrl+I, qui rendent aussi leur aspect normal aux mots, souligné, machine à écrire, petites capitales, exposant et indice, **Taille du texte**, **Alignement**, **Couleur du texte** et **Effacer la mise en forme**), **Affichage** et **Outils**, sous forme de mots dans la barre du haut.
  - **Rechercher dans les menus** (la loupe, ou Alt+/) trouve n’importe lequel d’entre eux par ses mots.
  - La barre d’outils garde **Gras**, **Italique**, **Symboles**, **Équation**, **Figure avec une image**, **Contour**, **Rechercher et remplacer**, **Afficher cette ligne dans le PDF**, **Demander à l’agent** et, quand des mots sont sélectionnés, **Reformuler** ; dans une fenêtre étroite, ce qui ne tient pas se replie dans les menus, les moins utilisés en premier, et **Demander à l’agent** est aussi dans **Outils**.
  - Sur un téléphone, les menus sont derrière un seul bouton. **Outils → Raccourcis clavier** liste les touches.
- **Clés** : **Affichage → Clés** propose **Normal**, **Vim** et **Emacs** ; l’éditeur mémorise votre choix sur cet appareil. Dans Vim, `:w` enregistre ; dans Emacs, C-x C-s le fait ; Ctrl+Entrée lance la composition dans les trois.
- **Menus contextuels** : faites un clic droit dans le source (ou appuyez sur la touche de menu, ou sur Maj+F10, pour le menu au niveau du curseur) pour **Couper**, **Copier**, **Coller**, **Commenter ou décommenter**, **Gras**, **Italique**, **Emphase**, **Réécrire avec l’IA**, **Aller à la définition**, **Afficher cette ligne dans le PDF** et **Insérer** (une figure, un tableau, une équation, une citation ou un renvoi).
  - Faites un clic droit sur une page dans les pages composées pour **Aller à cet endroit dans le source** et **Copier les mots** (les mots sélectionnés, ou celui sous le pointeur). Sur un téléphone, les mêmes actions sont dans les menus.
- **Aller à la définition** : Ctrl+clic (⌘+clic sur un Mac) sur le nom dans un `\ref`, `\eqref`, `\cref` ou `\autoref` (son `\label`), un `\cite` (son entrée dans la bibliographie, ou son `\bibitem`), un `\input` ou `\include` (le fichier) ou un `\includegraphics` (l’image), ou placez le curseur dessus et appuyez sur F12, ou choisissez **Modifier → Aller à la définition** (aussi dans le menu contextuel).
  - Le fichier s’ouvre avec le nom sélectionné ; une image s’ouvre à la place du source. Avec Ctrl enfoncé, un nom vers lequel on peut aller change le pointeur en main.
- **Rechercher dans tous les fichiers** (**Modifier → Rechercher dans tous les fichiers**, ou Ctrl+Maj+F) : un onglet **Recherche** à côté de **Fichiers** et de **Contour** (une feuille sur un écran étroit), lancé sur les mots sélectionnés.
  - Il liste chaque occurrence dans chaque fichier du document avec son fichier et sa ligne et les mots, et un clic y mène.
  - **Aa**, **ab** et **.\*** activent **Respecter la casse**, **Mots entiers** et **Expression régulière** (avec `$1` pour un groupe dans le remplacement) ; les choix sont mémorisés sur cet appareil. **Tout remplacer** met ce que vous avez saisi à chaque endroit en une fois ; décochez un fichier pour l’exclure.
  - L’éditeur de chaque fichier prend ses modifications en une seule étape, de sorte qu’Annuler dans ce fichier les annule.
- **Paramètres de l’éditeur** (**Affichage → Paramètres de l’éditeur**) : la **Taille du texte** du source, **Renvoyer les longues lignes à la ligne** et **Numéros de ligne**, mémorisés sur cet appareil.
- **Ranger le source** (**Modifier**) : les lignes sélectionnées, ou le fichier entier, indentées selon les environnements, les éléments de liste et les groupes `{ }` où elles se trouvent (comme le fait latexindent), et les cellules des lignes d’un tableau alignées sur leurs `&` et `\\`.
  - Seuls les espaces changent, jamais les mots d’une ligne, et le texte verbatim reste tel quel ; Annuler le rétablit.
- **Réécrire avec l’IA** : sélectionnez des mots et choisissez **Plus court**, **Plus clair**, **Plus académique**, **Corriger la grammaire**, **Traduire en** une langue, ou **Préciser comment** (le **Reformuler** de la barre d’outils, ou **Modifier → Réécrire avec l’IA**).
  - Le modèle d’appoint ne réécrit que les mots : chaque commande, les maths, les clés de `\cite`, `\ref` et `\label`, les adresses et les commentaires restent exactement tels quels.
  - La réécriture est vérifiée, et si elle a omis, modifié ou inventé l’un d’eux (une citation que personne n’a citée, une formule qui n’est pas la même), une carte au-dessus du source dit lequel et ne met rien en place.
  - Sinon, la carte montre les nouveaux mots au-dessus des anciens, mot par mot : **Accepter** les met en place (une seule étape pour annuler ; quand le suivi des modifications est activé, sous forme de modifications par l’IA à accepter ou à rejeter), **Réessayer** redemande.
- **Écrire avec l’IA** (Ctrl+K au niveau du curseur, ou **Insérer → Écrire avec l’IA**) : décrivez ce qui doit se trouver là, comme une équation, un tableau de résultats, un algorithme, une figure TikZ ou un paragraphe, et le modèle d’appoint écrit le LaTeX pour cet endroit, dans le style et avec les packages propres au document.
  - La carte le montre avant qu’il soit mis en place, dessiné quand c’est une équation, et indique d’abord quelles lignes `\usepackage` il ajoute au préambule ; **Insérer** met en place les deux.
- **LaTeX à partir d’une image** : collez une image dans le source (une capture d’écran d’une équation, une photo d’un tableau ou d’une écriture manuscrite), déposez-en une dessus, ou **Insérer → LaTeX à partir d’une image**, et choisissez **Son code LaTeX** (ou **Une figure** : l’image va dans le projet sous `figures/` avec une figure à l’endroit du curseur).
  - Un modèle qui lit les images l’écrit en LaTeX, affiché avant qu’il soit mis en place : le modèle d’appoint quand il voit les images, sinon un modèle via OpenRouter (la carte dit lequel, et environ ce que coûte une image : une fraction de centime), sinon Claude via Claude Code quand vous y êtes connecté, sinon l’un de vos modèles Custom qui voit les images.
- **Trouver une citation pour cela** (**Insérer**) : sélectionnez une affirmation, et des articles qui l’appuient sont trouvés dans OpenAlex et arXiv par des recherches que le modèle d’appoint écrit, puis jugés d’après leurs résumés.
  - Chacun montre dans quelle mesure il appuie l’affirmation et pourquoi, avec son résumé ; **Citer** ajoute son BibTeX à la bibliographie (l’entrée de doi.org ou d’arXiv elle-même) et le `\cite` après l’affirmation, **Ajouter** ne fait qu’ajouter.
- **Relire avec l’IA** (**Outils**) : les mots sélectionnés, ou le fichier entier, relus pour l’orthographe, la grammaire, la ponctuation et les mots erronés, jamais ses commandes, ses maths, ses clés ni ses commentaires.
  - Les corrections arrivent dans un panneau à côté du source au fur et à mesure qu’elles sont trouvées, chacune avec sa raison : cliquez sur l’une pour la voir dans le source, **Accepter** ou écartez-la, **Tout accepter**, ou **En modifications suivies** pour toutes les mettre en place comme des modifications par l’IA à examiner dans **Commentaires**.
- **Symboles** (Ω dans la barre d’outils, ou **Insérer → Symbole**) : les symboles mathématiques par groupe (lettres grecques, opérateurs, relations, flèches, délimiteurs, accents, grands opérateurs et plus), avec un champ pour en trouver un par son nom ; ceux utilisés récemment viennent en premier. Un clic met sa commande en place, dans `$…$` quand le curseur n’est pas dans des maths, et charge le package dont elle a besoin.
- **Tables** : **Insérer → Tableau** ouvre une grille où saisir les cellules : ajoutez et retirez des lignes et des colonnes, réglez l’alignement de chaque colonne, une ligne d’en-tête, les traits entre les lignes (**Booktabs**, **Avec filets**, **Chaque ligne** ou **Aucun trait**), les traits entre les colonnes, et une légende et une étiquette pour un tableau que LaTeX place.
  - Les lignes copiées d’une feuille de calcul se collent. Avec le curseur dans un tableau, **Insérer → Modifier ce tableau** le relit dans la grille (tableaux sans cellules fusionnées).
- **Références** : **Insérer → Référence du web**, ou **Trouver une référence par DOI, identifiant arXiv ou titre** dans l’onglet d’une bibliographie : collez un DOI, un identifiant arXiv ou son adresse, ou saisissez des mots du titre ou des auteurs.
  - L’app récupère le BibTeX auprès de doi.org, d’arXiv et de Crossref (seul ce que vous saisissez est envoyé) et liste ce qu’elle a trouvé, chacun avec son BibTeX à examiner.
  - **Citer** l’ajoute à la bibliographie sous une clé qu’aucune autre entrée n’a et le cite à l’endroit du curseur ; **Ajouter** ne fait qu’ajouter. Un document sans bibliographie reçoit un refs.bib, lu à sa fin.
- **Ranger la bibliographie** (**Ranger** dans l’onglet d’une bibliographie, ou **Outils**) :
  - cochez ce qu’il faut faire, **Trier les entrées par clé**, **Fusionner les doublons** (le même DOI, ou le même titre et la même année : l’une est gardée, avec les champs qui lui manquaient, et les citations des autres pointent vers elle)
  - **Corriger les clés** (caractères qui font trébucher BibTeX, une clé que deux entrées partagent, une citation dont la clé diffère de celle de son entrée par les majuscules), **Compléter les champs manquants à partir des DOI** (doi.org est interrogé pour chaque entrée qui n’a pas de lieu de publication, d’année, de pages…)
  - **Retirer les entrées que rien ne cite** et **Écrire chaque entrée de la même façon**, puis **Style** liste ce qui changerait
  - **Postuler** en fait une seule modification à annuler, les citations du document suivant les clés qui ont changé.
- **Affichage** :
  - **Code** ou **Visuel**, **Contour**, **Rechercher dans tous les fichiers**, **Vérifier l’orthographe** (la vérification orthographique du navigateur sur les mots, commandes et maths exclues), **Clés**, **Paramètres de l’éditeur**
  - **Tout replier** et **Tout déplier** (les environnements, les sections, le préambule et les longs groupes se replient aussi depuis les flèches à côté des numéros de ligne), **Afficher cette ligne dans le PDF**
  - **Pages sombres** (les pages affichées claires sur fond sombre, dans le thème sombre) et **Présenter les pages** (une à la fois sur tout l’écran : les flèches avancent et reculent, Échap quitte ; une présentation beamer s’affiche comme des diapositives).
- **Outils** :
  - **Recompiler maintenant**, **Recompiler pendant la saisie**, **Brouillon : images en boîtes**, **S’arrêter à la première erreur**, **Vider les fichiers en cache**, **Composer avec** (le moteur), **Relire avec l’IA**, **Ranger la bibliographie**
  - **Nombre de mots** (les mots du texte, les titres, et les légendes et notes de bas de page, avec les titres, figures, tableaux et formules, comptés comme le fait texcount, pour **Le document entier** ou un seul fichier), **Comparer les versions**, **Nommer cette version**, **Suivi des modifications**, **Accepter toutes les modifications**, **Refuser toutes les modifications**
  - **Afficher le journal**, **Ouvrir le PDF**, **Demander à l’agent de les corriger** (quand il y a des erreurs) et **Raccourcis clavier**.
- **Commentaires** : sélectionnez des mots dans le source et **Commenter** (il s’affiche sur les mots), **Insérer → Commenter** ou Ctrl+Alt+M pour en écrire un.
  - il s’affiche dans **Commentaires** à côté du source (**Affichage → Commentaires**, ou le bouton de commentaires de la barre d’outils avec le nombre de ceux qui sont ouverts ; une feuille sur un téléphone), avec ses mots marqués dans le source, et reste sur eux quand le texte change.
  - Chacun a **Réponse**, **Résoudre** et, dans son menu, **Modifier** et **Supprimer** ; les commentaires résolus sont à un clic.
  - Les commentaires sont enregistrés avec le document, et un agent interrogé à son sujet les lit, y répond et les résout, ou ajoute les siens : **Résoudre avec l’IA**, sur un commentaire ou en haut de **Commentaires** pour ceux de tous les fichiers, en fait demander à un agent d’apporter les modifications qu’ils demandent ([Résoudre les commentaires avec l’IA](#resolve-comments-with-ai)).
  - Un fichier .tex que vous ouvrez depuis les [Fichiers](/guide/files-git#edit-word-excel-csv-and-latex-files) a aussi des commentaires, que l’app garde à côté du fichier.
- **Suivi des modifications** (**Outils → Suivi des modifications**), comme dans Overleaf : tant qu’il est activé, ce que vous saisissez est marqué comme ajouté (souligné en vert) et ce que vous supprimez reste là où il était, barré en rouge, comme retiré ; pointez-en un pour voir qui l’a fait et quand.
  - Les modifications attendent dans **Commentaires** à côté du source, au-dessus des commentaires, chacune avec qui et quand : cliquez sur l’une pour y aller, **Accepter** la garde, **Rejeter** remet le texte comme il était, et **Tout accepter** et **Tout rejeter** (aussi **Outils → Accepter toutes les modifications** et **Refuser toutes les modifications**) les tranchent toutes ;
  - Annuler défait n’importe lequel de ces gestes. Les pages sont composées comme si chaque modification était acceptée.
  - Les modifications sont enregistrées avec le document, et tant que le suivi des modifications est activé, ce qu’un agent modifie quand il enregistre est marqué comme étant de l’agent, et ce que vous acceptez de l’IA dans l’éditeur (une réécriture, une correction, du LaTeX qu’elle a écrit, une relecture) comme étant de l’IA, pour que vous l’acceptiez ou le rejetiez ;
  - un agent à qui on le demande peut aussi les accepter ou les rejeter. Il est destiné aux documents que vous gardez comme propres à l’app : un fichier ouvert depuis les Fichiers ne garde que son texte.
- **Comparer les versions** (**Outils → Comparer les versions**) : choisissez une version antérieure pour voir les lignes ajoutées et retirées de chaque fichier depuis, **Côte à côte** ou **L’un sous l’autre**, par rapport à ce qui est dans l’éditeur maintenant. **La rétablir** remet un fichier tel qu’il était dans cette version (il reste non enregistré jusqu’à ce que vous enregistriez, et Annuler le rétablit).
- **Nommer cette version** (**Outils**) : donnez un nom à la dernière version, comme « Envoyé à ICML » (vos modifications sont d’abord enregistrées). Le crayon à côté d’une version dans **Comparer les versions** nomme n’importe laquelle, ou change ou efface son nom.
  - Les noms s’affichent dans **Comparer les versions** et dans **Versions**, et une version nommée est gardée au-delà des 40 plus récentes (voir [Revenir à une version antérieure](#go-back-to-an-earlier-version)).
- **Composition** : les pages suivent ce que vous saisissez, un instant après que vous vous arrêtez. Là où le source et les pages sont côte à côte, **Recompiler** (Ctrl+Entrée) et sa flèche se trouvent en haut des pages, à côté du zoom.
  - **Recompiler** compose tout de suite, et sa flèche propose :
    - **Composer avec** (ci-dessous) et **Recompiler pendant la saisie** (pour le désactiver)
    - **Brouillon : images en boîtes** (plus rapide : chaque image dessinée comme une boîte avec son nom), **S’arrêter à la première erreur** (TeX s’arrête là au lieu de continuer au-delà de ce dont il peut se remettre)
    - **Vider les fichiers en cache** (ce qui avait été gardé des compositions précédentes, comme les renvois et la bibliographie, est jeté et la composition repart de zéro), **Afficher le journal** et **Ouvrir le PDF**
  - en dessous, la durée de la dernière composition et le maximum autorisé (45 secondes). Brouillon et S’arrêter à la première erreur sont mémorisés sur cet appareil.
  - **Composer avec** est le moteur : **pdfLaTeX** (le moteur habituel), **XeLaTeX** (toutes les langues, et les polices de cet ordinateur) ou **LuaLaTeX** ; il se trouve aussi dans **Outils → Composer avec**.
  - Quand le côté des pages devient étroit, le nombre de pages, **Présenter les pages**, **Ouvrir le PDF** et **Rechercher dans les pages** cèdent la place en premier (chacun est aussi dans les menus, ou à une touche), puis le mot de Recompiler (son ▷ reste).
  - Les pages se zooment, se dézooment et s’**Ajuster à la largeur** ; la case de page au-dessus d’elles indique quelle page est visible et va à celle que vous saisissez ; **Présenter les pages** est à côté. Double-cliquez sur un endroit d’une page pour aller à sa ligne dans le source.
- **Les mots des pages composées** : **Rechercher dans les pages** (la loupe au-dessus d’elles, ou Ctrl+F après un clic sur elles) marque chaque occurrence sur les pages ; Entrée va à la suivante (Maj+Entrée à la précédente), et le source montre sa ligne. Les mots sélectionnés sur une page avec la souris vont à leur place dans le source, sélectionnés là aussi.
- **Erreurs et avertissements** s’affichent sous le source et à côté de leurs lignes : cliquez sur l’un pour y aller, ou **Demander à l’agent de les corriger**.
  - À côté de chacun, **Expliquer** dit en termes simples ce qu’il signifie et pourquoi il s’est produit là, et **Corriger** (pour une erreur) fait modifier par le modèle d’appoint les lignes d’où elle vient, affiché comme une modification à accepter, sans démarrer de session. **Journal** montre tout ce que TeX a dit.
- **Vérifié pendant la saisie** : avant que TeX ne s’exécute, ce qui est sûr d’échouer est marqué là où il se trouve : un `\begin` sans son `\end`, une accolade ou un `$` laissé ouvert, un `\ref` vers une étiquette qu’aucun fichier du document ne définit, et, quand les bibliographies sont toutes celles du document, un `\cite` d’une clé qu’aucune ne possède.
- **Vérifier avant la soumission** (**Outils**) : choisissez la conférence ou la revue, et il vérifie l’article comme le feraient le secrétariat et les relecteurs :
  - ses références (par rapport à sa bibliographie, et en ligne : existent-elles, leurs auteurs, années et lieux de publication sont-ils justes, une prépublication a-t-elle été publiée depuis)
  - s’il vous trahit, ses pages et ses polices, les parties qu’exige la conférence ou la revue, et les chiffres de ses tableaux.
  - Chaque constat montre sa ligne, avec **Corriger** là où une modification est sûre ou **Demander à l’agent**, et **Ajouter comme commentaires** les met sur leurs mots. Voir [Vérifier un article avant de le soumettre](/guide/researchers#check-a-paper-before-you-submit).
- **Outils → Votre article** : **Préparer la version définitive** et **Passer à un autre modèle** sollicitent l’agent à côté de l’éditeur, avec une demande écrite d’après les règles de la conférence ou de la revue ; **Le relire comme le feraient les relecteurs**, **Répondre aux évaluations** et **Créer une présentation orale, un poster et un fil** ouvrent ces apps avec l’article rempli. Voir [Version définitive, autre modèle, et votre article dans les apps](/guide/researchers#camera-ready-another-template-and-your-paper-in-the-apps).
- **Preuves** :
  - **Outils → Vérifier une preuve…** demande à l’agent à côté de l’éditeur de vérifier la preuve au niveau du curseur (ou les lignes sélectionnées) lacune par lacune, **Outils → Formaliser dans Lean…** d’énoncer ce théorème dans Lean et de s’accorder avec vous avant de le prouver
  - **Outils → Explorer une conjecture…** pour savoir si l’affirmation qui s’y trouve est fausse, connue ou ouverte.
  - Les trois ne font que remplir la zone de saisie pour que vous l’envoyiez. Voir [Preuves : les vérifier avec Lean](/guide/researchers#proofs-checking-them-with-lean).
- **Le paquet arXiv** : **Exporter → Paquet arXiv (.zip)** crée un .zip à téléverser sur arXiv, sans les commentaires, avec seulement les fichiers que l’article utilise et le .bbl, composé d’abord pour voir s’il se construit. Voir [Le paquet arXiv](/guide/researchers#the-arxiv-package).

Sur un téléphone, ou quand la fenêtre est trop étroite pour les deux côte à côte, **Source LaTeX** et **Aperçu** sont deux onglets au début de la barre d’outils, à côté de **Recompiler**, et le moteur se trouve dans la flèche de **Recompiler** et dans **Outils**. Le document s’enregistre tout seul pendant que vous le modifiez, et une ligne en bas indique **Enregistré** ou **Enregistrement…** (voir [Modifier ensemble, en direct](#edit-together-live)) ; **Enregistrer** (Ctrl+S) garde une version tout de suite.

LaTeX doit être installé sur l’ordinateur où tourne l’app (TeX Live ou MiKTeX). Sans moteur TeX, un document LaTeX est tout de même conservé et modifié, mais pas composé, et l’éditeur indique ce qu’il faut installer. Quand la composition signale une classe ou un package TeX manquant, Hydor essaie de l’installer puis réessaie dans le même bac à sable.

Sur Debian ou Ubuntu, il utilise des ensembles TeX connus et, quand il est disponible, l’index des fichiers TeX ; sur Fedora, il utilise DNF. Ces installations système exigent une autorisation d’installation non interactive déjà existante. Avec TeX Live natif sur macOS et Linux, BasicTeX compris, il utilise `tlmgr` en mode utilisateur. MiKTeX utilise son installateur automatique configuré.

Les articles IEEE, ACM et Springer LNCS ont besoin des classes des éditeurs (sur Debian ou Ubuntu, `texlive-publishers` ; l’article ACM a aussi besoin de `texlive-fonts-extra`) ; MacTeX les a. Un fichier de projet manquant ou une installation qui ne peut pas aboutir donne tout de même un diagnostic.

TeX travaille dans un dossier à lui : un document ne peut pas lire ni modifier d’autres fichiers ni exécuter de programmes, et là où bubblewrap est installé, TeX s’exécute aussi dans son bac à sable (LuaLaTeX ne s’exécute que là).

### L’arborescence des fichiers

Un document LaTeX de plus d’un fichier (chapitres, bibliographie, images) affiche ses fichiers sous forme d’arborescence à gauche de la source, sur un écran large. **Affichage → Fichiers** l’affiche et la masque, et l’app s’en souvient sur cet appareil. Le panneau comporte trois onglets, **Fichiers**, **Contour** et **Recherche** (**Affichage → Contour** l’ouvre sur le contour, **Modifier → Rechercher dans tous les fichiers** sur la recherche).

Sur un téléphone, ou dans une fenêtre étroite, **Fichiers**, au début de la rangée d’onglets au-dessus de la source, ouvre l’arborescence dans une feuille qui monte du bas de l’écran.

- **Ce qu’il montre** : le fichier principal en premier, marqué **main**, puis les dossiers et les fichiers que le document utilise, dans un ordre logique : dans chaque dossier, d’abord ses dossiers, puis ses sources (les chapitres dans l’ordre où le document les lit), sa bibliographie, ses styles et ses classes, ses images, ses données et le reste.
  - Il lit le document comme le fait TeX : ce que `\input`, `\include`, `\subfile` et `\import` insèrent, les bibliographies de `\bibliography` et `\addbibresource`, les images de `\includegraphics` (trouvées avec `\graphicspath` et les extensions que TeX essaie), les styles et les classes propres au document que chargent `\usepackage` et `\documentclass`, les listings et les données des graphiques.
  - Ce qui est commenté ne compte pas.
- **Non utilisé** : les fichiers que le document conserve mais ne lit pas apparaissent en grisé sous **Non utilisé**, après les autres. Ils restent dans le document (et dans son .zip), et ne sont composés que lorsqu’un élément les lit.
- **Ouvrir un fichier** : cliquez dessus.
  - Une source ou une bibliographie s’ouvre dans son éditeur, sous forme d’onglet ; une image s’affiche à la place de la source, avec sa taille, l’endroit où le document l’utilise (cliquez pour aller à cette ligne), **Insérer comme figure**, **Copier son nom**, **Renommer** et **Retirer**.
  - Le fichier affiché est repéré dans l’arborescence. Les onglets au-dessus de la source sont les fichiers que vous avez ouverts, chacun avec × pour le fermer.
- **Les modifier** : le **+** de l’arborescence propose **Nouveau fichier**, **Nouveau dossier**, **Ajouter des images** et **Ajouter un fichier depuis cet appareil**.
  - Le **⋯** d’un dossier propose les mêmes actions, dans ce dossier, ainsi que **Renommer** et **Supprimer** (avec les fichiers qu’il contient) ; le **⋯** d’un fichier, ou un clic droit dessus, propose **Renommer** et **Supprimer**. Un nom contenant une barre oblique place un fichier dans un dossier (`chapters/intro.tex`).
  - Renommer ou déplacer un fichier ou un dossier modifie aussi l’endroit où le document le désigne (`\input`, `\includegraphics`, `\bibliography`…), selon la façon dont il le désignait (à partir du dossier de `\graphicspath`, sans l’extension).
  - Sur un ordinateur, faites glisser des fichiers et des dossiers sur un dossier pour les y déplacer (sur **main.tex**, pour les remonter à la racine), et déposez des fichiers de votre ordinateur sur un dossier pour les y ajouter. Un nouveau dossier n’est conservé que lorsqu’il contient quelque chose.

Un fichier .tex ouvert depuis Fichiers affiche de la même façon les fichiers de son document, avec en grisé, à consulter seulement, ce que TeX prend tel quel dans son dossier (images, styles, classes, données) (voir [Modifier des fichiers Word, Excel, CSV et LaTeX](/guide/files-git#edit-word-excel-csv-and-latex-files)).

## Commenter un PDF LaTeX

Dans **Aperçu**, sélectionnez du texte et choisissez **Ajouter un commentaire au PDF**, ou choisissez **Ajouter un commentaire au PDF** dans la barre d’outils de l’aperçu, puis cliquez ou touchez un endroit de la page. Sur un ordinateur, le menu contextuel du PDF ajoute un commentaire à l’emplacement du pointeur ou sur le texte sélectionné. Rédigez-le dans **Commentaires**, puis choisissez **Résoudre avec l’IA** pour demander une révision.

L’agent voit la page du PDF, la position et les mots cités, ainsi que l’emplacement dans la source quand SyncTeX sait le faire correspondre ; l’enregistrement du LaTeX révisé recompile l’aperçu. Une épingle suit le texte sélectionné lorsqu’il n’y a qu’une seule correspondance dans le PDF révisé. Tous les fils de discussion restent dans **Commentaires**. Les commentaires sont conservés avec le projet LaTeX (un fichier .tex local utilise son stockage de commentaires existant) ; les épingles n’affectent pas le PDF exporté.

## Notebooks

Un notebook conservé est un notebook Jupyter que l’app garde pour vous : des cellules de texte et des cellules de code, chaque cellule de code avec ce qu’a affiché sa dernière exécution (texte, tableaux, graphiques, images, erreurs). Il s’ouvre dans la même vue qu’un notebook dans Fichiers (voir [Exécuter un notebook Jupyter](/guide/files-git#run-a-jupyter-notebook)), avec des versions, une image de lui parmi les fichiers du projet et une adresse propre, et s’enregistre en fichier .ipynb, en script Python, en PDF ou en page web.

![Un notebook avec une cellule de texte, une cellule de code avec sa sortie et une cellule de code pas encore exécutée](images/library-notebook.webp)

- **En créer un** : demandez-le à un agent (« fais-moi un notebook qui trace mes dépenses mensuelles à partir de ce CSV »), ou choisissez **Nouveau** dans les **Fichiers** d’un projet, puis **Nouveau notebook** ([ou Nouveau notebook depuis la zone de recherche](/?new=notebook)) : son nom en titre et une cellule de code vide, ou le vôtre avec **Ouvrir un notebook (.ipynb)**.
  - Un notebook qu’un agent a écrit et exécuté comme fichier est conservé avec ses sorties.
- **L’exécuter** : le bouton du noyau, en haut (**Aucun noyau** tant qu’aucun n’est exécuté), choisit l’environnement Python dans lequel son code s’exécute, parmi ceux de cet ordinateur, avec **Exécuter toutes les cellules**, **Interrompre**, **Redémarrer le noyau** et **Effacer toutes les sorties** à côté (sur un téléphone, dans une rangée sous la barre).
  - Un notebook conservé s’exécute dans un dossier qui lui est propre, dans le dossier de données de l’app : ce que son code y écrit (données téléchargées, modèles enregistrés) reste avec lui, et disparaît quand vous le supprimez.
- **Cellules** : comme dans Fichiers, cliquez sur une cellule de code pour la modifier, double-cliquez sur une cellule de texte, exécutez-en une avec Maj+Entrée ou Ctrl+Entrée, et déplacez, ajoutez ou supprimez des cellules avec leurs outils.
  - Les outils d’une cellule comprennent aussi **Interroger un agent sur cette cellule** et **Plus d’options pour cette cellule** (⋯), qui ouvre le menu de la cellule, comme le fait un clic droit : exécuter la cellule, celles au-dessus ou en dessous, copier, couper, coller, dupliquer, scinder, fusionner, changer son type, effacer ou replier sa sortie ([le menu de la cellule](/guide/files-git#write-and-run-cells)).
  - **Plus** (⋯) dans la barre propose **Exécuter tout ce qui est au-dessus**, **Exécuter celle-ci et les suivantes**, **Exécuter tout ce qui est en dessous**, **Contour** (les titres Markdown, pour y accéder) et **Raccourcis clavier**.

Ce que montre une exécution apparaît aussitôt mais reste non enregistré jusqu’à **Enregistrer** (Ctrl+S) dans la barre du bas ; **Abandonner** revient à la version conservée. Chaque enregistrement est une version, sorties comprises. Une version plus ancienne affichée apparaît telle qu’elle était, sans rien à modifier ni à exécuter.

## Diagrammes

Un diagramme peut être un organigramme de flux, un organigramme hiérarchique, une carte mentale, un processus en couloirs, une architecture réseau ou cloud, un diagramme UML ou de base de données (ER), un diagramme de séquence, une chronologie ou un tableau blanc de notes adhésives, dessiné comme dans draw.io, Lucidchart ou Visio : des formes que vous placez où vous voulez, et des connecteurs qui les relient et les suivent quand elles bougent.

![Un diagramme ouvert dans son éditeur : les formes à choisir à gauche, l’organigramme de flux au milieu, son aspect et sa disposition à droite](images/library-diagram.webp)

Il peut avoir plusieurs pages, chacune sous forme d’onglet en bas. Les agents les dessinent pour vous (ils disent ce qui est relié à quoi, et l’app les met en page), et vous les modifiez comme vous le voulez.

### Créer un diagramme

**Nouveau** dans les **Fichiers** d’un projet, puis **Diagramme** ([ou Nouveau diagramme depuis la zone de recherche](/?new=diagram)) : changez son **Nom** si vous le souhaitez, puis **La créer**, pour obtenir une page vierge sur laquelle dessiner. Ou bien **Ouvrir un fichier draw.io ou Mermaid** : un fichier .drawio (ou un .svg ou .png enregistré par draw.io avec son diagramme à l’intérieur), ou du texte Mermaid (.mmd).

Vous pouvez aussi le décrire dans la zone en haut, **Décrivez-le, et un agent le crée** (« un organigramme de flux de notre traitement des remboursements »), ou choisir un type en dessous ou dans **Autres types** (un organigramme de flux, un processus en couloirs, un arbre de décision, un organigramme hiérarchique, une carte mentale, une architecture système, un schéma de base de données, un diagramme de séquence, un automate à états, une chronologie…) : [Créé avec l’IA à partir d’un type](#made-with-ai-from-a-kind)).

L’agent dit ce qu’il y a dedans et ce qui est relié à quoi ; l’app ajuste chaque forme à son texte et les met en page, et vous le regardez se construire pendant que l’agent l’écrit.

### Dessiner et connecter

L’éditeur du diagramme affiche les formes à gauche, la page au milieu et le panneau de format à droite (**Panneau des formes** et **Panneau de format**, aux extrémités de la barre d’outils, les affichent et les masquent ; à côté d’une conversation et sur téléphone, ils s’ouvrent par-dessus la page).

- **Ajouter des formes** : cliquez sur l’une dans le panneau des formes pour la placer au milieu de la zone visible (à côté de la forme sélectionnée, s’il y en a une), ou faites-la glisser où vous voulez ; dans un conteneur (une boîte de regroupement ou un couloir), elle se place à l’intérieur.
  - Les groupes du panneau : **Général**, **Connecteurs**, **Organigramme de flux**, **Conteneurs**, **UML**, **Relation d’entité**, **BPMN**, **Réseau et cloud** (icônes de serveurs, de bases de données, de téléphones, de routeurs, d’utilisateurs…) et **Notes autocollantes**. **Rechercher des formes et des icônes** trouve n’importe laquelle, ainsi que toutes les icônes de la bibliothèque d’icônes de l’app.
  - Un double-clic sur un espace vide propose quelques formes à y ajouter ; la barre d’outils ajoute du **Texte**, une **Note adhésive**, une **Icône** et une **Image** provenant de cet appareil.
- **Connecter** : pointez une forme et quatre flèches bleues apparaissent autour d’elle.
  - Cliquez sur l’une pour ajouter une forme semblable dans cette direction, reliée à la première, prête à recevoir du texte ; faites-en glisser une sur une autre forme pour relier les deux (sur l’un de ses petits cercles, pour fixer le connecteur à ce point), ou dans un espace vide pour y créer une nouvelle forme.
  - Un connecteur relié à des formes les suit quand elles bougent.
- **Sélectionner et déplacer** : cliquez pour sélectionner (Maj+clic en sélectionne davantage ; un glissement sur un espace vide sélectionne ce qu’il contient), et faites glisser pour déplacer.
  - Pendant le déplacement, de fines lignes de repère roses l’alignent sur les autres formes, et elle s’y aimante, ainsi qu’aux écarts de même largeur que ceux qui les séparent, ou à la grille ; de petites étiquettes roses indiquent la distance de la forme la plus proche de chaque côté.
  - Ctrl+glisser (⌥ sur Mac) fait glisser une copie ; Alt+glisser (⌘ sur Mac) la déplace sans aimantation ; Maj la garde sur une ligne droite ; les touches fléchées la déplacent d’un pixel (avec Maj, d’un pas de grille). Ce qu’un conteneur renferme se déplace avec lui.
- **Redimensionner et tourner** : faites glisser une poignée : ses bords s’alignent sur ceux des autres formes (leurs bords et leurs milieux), ou elle prend la même largeur ou la même hauteur qu’une autre forme (un **=** s’affiche sur les deux), sinon elles vont à la grille, avec les mêmes repères roses, et une étiquette indique sa largeur et sa hauteur.
  - Alt (⌘ sur Mac) redimensionne sans aimantation, Maj conserve les proportions d’une forme (le bord que vous déplacez le plus mène). La poignée ronde au-dessus la fait tourner (elle s’arrête par pas de 15° ; Maj la fait tourner librement).
  - Quand plusieurs formes sont sélectionnées, un cadre en pointillés les entoure toutes : faites glisser ses poignées pour les redimensionner ensemble (avec les mêmes repères, et Maj pour conserver leurs proportions), et sa poignée ronde pour les faire tourner ensemble autour de leur centre (une étiquette indique l’angle).
- **Une forme après une forme** : avec une forme sélectionnée, **Tab** en ajoute une copie à sa droite, reliée à elle, sélectionnée et prête à recevoir du texte ; **Maj+Tab** l’ajoute en dessous. Continuez à appuyer sur Tab pour construire une chaîne.
- **Images depuis le bureau** : déposez des fichiers d’images sur la page et elles arrivent à l’endroit où vous les lâchez (plusieurs à la fois, une seule étape pour annuler).
- **Texte** : double-cliquez sur une forme ou un connecteur (ou appuyez sur Entrée) pour y écrire ; ou commencez simplement à taper avec une forme sélectionnée. Échap ou un clic ailleurs arrête la saisie. Dans une classe, une entité ou un tableau, un double-clic sur ses lignes permet de les écrire, une ligne par rangée (`---` trace une séparation entre les parties).
- **Connecteurs** : sélectionnez-en un pour voir ses extrémités (faites-en glisser une vers une autre forme ou un autre point), le milieu de chaque tronçon (faites-le glisser en travers pour déplacer ce tronçon ; il garde les coudes que vous faites) et la poignée de son texte (faites-la glisser le long du connecteur). Les connecteurs droits et courbes affichent plutôt leurs points : faites-en glisser un, ou le point entre deux pour en ajouter un.

### Style, texte et organisation

Le panneau de format affiche ce qui est sélectionné :

- **Style** : un aspect prêt à l’emploi (un remplissage et une ligne assortis, en seize couleurs), **Remplir** (avec un **Dégradé**), **Ligne** (sa couleur, son épaisseur et ses pointillés), **Coins**, **Opacité**, **Ombre** et **Dessiné à la main** (comme sur un tableau blanc).
- **Connecteur** : sa ligne, **Cours** (**Angles droits**, **Droit** ou **Courbe**), ses extrémités **Se termine** (une flèche, un triangle creux, des losanges, des points, des barres, et les pattes de corbeau des diagrammes ER), **Inverser les extrémités**, **Coudes arrondis**, **Fluide** (des pointillés qui défilent le long du connecteur), **Supprimer ses coudes**, et du texte **Près des extrémités** (« 1 », « 0..* »).
- **Texte** : **Police** (sans empattement, à empattement, à chasse fixe ou écriture manuscrite), sa taille, **Gras**, **Italique**, **Souligné**, sa couleur, **Aligner** horizontalement et verticalement, et l’endroit où vont les **Mots** (à l’intérieur, ou en dessous, au-dessus ou à côté de la forme).
- **Forme** : son **Type** (une boîte devient un losange, un cylindre, un nuage… en gardant son texte et son aspect), **Changer l’icône**, **Remplacer l’image**, les lignes d’une classe ou d’un tableau, un **Lien** qu’elle ouvre et une **Note** affichée quand on la pointe.
- **Organiser** :
  - sa place et sa taille, **Tourner**, **Retourner horizontalement** et **Retourner vers le bas**, **Mettre au premier plan**, **Avancer d’un plan**, **Reculer d’un plan**, **Mettre à l’arrière-plan**, **Groupe** et **Dissocier**, **Verrouiller**
  - **Copier le style** et **Coller le style** (l’aspect de la forme ou du connecteur sélectionné, appliqué à d’autres : le remplissage et l’ombre d’une forme ne vont qu’aux formes, les extrémités et le flux d’un connecteur qu’aux connecteurs, et la couleur, l’épaisseur et les pointillés de la ligne ainsi que l’aspect du texte vont aux deux)
  - quand plusieurs formes sont sélectionnées, l’alignement (**Aligner les bords gauches**, **Aligner les centres**… **Aligner les bas**), **Répartir horizontalement** et **Répartir verticalement**, et **Même taille**.

Quand rien n’est sélectionné, il affiche la page : son **Nom** et son **Arrière-plan**, **Afficher la grille**, **Aimanter à la grille et aux repères**, **Tout dessiner à la main**, la taille de la grille, la **Police** de tous les textes, **Toutes les formes** (un aspect prêt à l’emploi pour toutes) et **Disposition**.

### Mettre en page

**Disposition** (dans le panneau de format quand rien n’est sélectionné, ou **Organiser → Disposition**) replace chaque forme à partir de ce qui est relié à quoi, ses connecteurs étant retracés : **Flux vers le bas** et **Flux vers la droite** (un organigramme de flux, en couches, avec peu de croisements), **Arbre** et **Arbre horizontal** (un organigramme hiérarchique), **Carte mentale** (la première forme au milieu, ses branches autour), **Anneaux**, **Cercle** ou **Grille**. Les couloirs restent des couloirs, le flux les traversant, et un conteneur s’agrandit autour de ce qu’il renferme. **Annuler** remet tout comme avant.

### Pages, menus et touches

Les onglets en bas sont les pages du diagramme : **+** en ajoute une, un double-clic en renomme une, et un clic droit propose **Renommer**, **Dupliquer**, **Déplacer vers la gauche**, **Déplacer vers la droite** et **Supprimer**.

Les menus à côté du titre contiennent tout : **Modifier** (annuler, couper, copier, coller, dupliquer, supprimer, **Copier le style**, **Coller le style**, sélectionner, **Rechercher et remplacer**), **Affichage** (zoom, **Ajuster à la page**, la grille, les panneaux), **Insérer** (du texte, une note adhésive, une icône, une image, une boîte de regroupement, un tableau, **À partir de Mermaid…**, **À partir d’un fichier draw.io…**, une page), **Organiser** (ordre, aligner, espacer, grouper, verrouiller, **Connecteur**, **Disposition**) et **Fichier** (**Télécharger comme image…**, **Copier comme image**, **Raccourcis clavier**).

Un clic droit (ou la touche de menu, ou Maj+F10 ; sur téléphone, un appui long) sur une forme ou un connecteur propose les mêmes actions pour ce qui est sélectionné : **Couper**, **Copier**, **Coller**, **Dupliquer**, **Supprimer**, **Ordre**, **Aligner** et **Espacer** quand plusieurs formes sont sélectionnées, **Groupe**, **Dissocier**, **Verrouiller**, **Copier le style**, **Coller le style**, et pour un connecteur **Connecteur** (**Angles droits**, **Droit**, **Courbe**, **Inverser les extrémités**), **Ajouter une forme reliée** et **Interroger l’agent à ce sujet**.

Sur la page elle-même, il propose **Coller**, **Ajouter une forme ici**, **Tout sélectionner**, **Ajuster à la page** et **Mettre en page**.

Zoomez avec Ctrl+molette ou en pinçant, déplacez la vue avec la molette, en faisant glisser avec la barre d’espace maintenue ou le bouton du milieu, ou avec deux doigts. Le copier-coller fonctionne entre diagrammes et fenêtres, et coller des formes draw.io, du texte Mermaid, une image ou du texte crée ce que c’est.

Touches :

| Touches | Ce qu’elles font |
| --- | --- |
| Ctrl+Z, Ctrl+Shift+Z | Annuler et rétablir |
| Ctrl+C, Ctrl+X, Ctrl+V, Ctrl+D | Copier, couper, coller et dupliquer |
| Ctrl+G, Ctrl+Shift+G | Grouper et dissocier |
| Ctrl+], Ctrl+[ | Avancer et reculer (avec Maj, au premier plan et à l’arrière-plan) |
| Ctrl+Shift+L | Verrouille |
| Ctrl+Alt+C, Ctrl+Alt+V | Copier et coller un style |
| Tab, Shift+Tab | Ajouter une forme connectée |
| Ctrl+A | Sélectionne tout |
| Ctrl+F | Recherche |
| Ctrl+0 | La taille réelle |
| Ctrl+Shift+H | Ajuste à la page |
| Ctrl+S | Enregistre |
| Ctrl+/ | Les liste toutes |

Les modifications restent non enregistrées jusqu’à **Enregistrer** ; **Abandonner** revient à la version conservée.

### Importer depuis draw.io et Mermaid

**Insérer → À partir d’un fichier draw.io…** importe les pages d’un fichier draw.io comme nouvelles pages (ses formes, connecteurs, conteneurs, groupes, tableaux et aspects ; les stencils de draw.io, comme les icônes AWS, arrivent sous forme de boîtes portant leur nom, et une note l’indique). **Insérer → À partir de Mermaid…** transforme un organigramme de flux, une carte mentale, un diagramme de classes, ER, d’états ou de séquence Mermaid en formes et connecteurs modifiables, mis en page. **Exporter** le restitue sous forme de **Fichier draw.io (.drawio)** ([Exporter dans un fichier](#export-to-a-file)).

### Télécharger

**Fichier → Télécharger comme image…** enregistre la page (ou **Seulement la sélection**) en **PNG** (de 1× à 4× sa taille) ou en **SVG**, avec un **Arrière-plan transparent** ou **Sombre** si vous le souhaitez ; **Copier comme image** la place dans le presse-papiers, pour la coller dans un message ou un document.

**Exporter**, en haut, enregistre tout le diagramme sous forme d’image, de SVG, de PDF, de fichier draw.io ou de page web ([Exporter dans un fichier](#export-to-a-file)), et sa propre adresse permet de le parcourir et de zoomer.

## Tableaux de bord

Un tableau de bord réunit des cartes de réponse : les graphiques, chiffres clés, prévisions, tableaux, listes de contrôle et autres cartes avec lesquelles les agents répondent, épinglées depuis leurs réponses et disposées dans une grille que vous organisez. Gardez les ventes de la semaine à côté de votre série de lectures et de la météo, et revenez-y au lieu de poser de nouveau la question.

![Un tableau de bord de cartes épinglées : chiffres clés, graphique des ventes et prévisions météo](images/library-board.webp)

### Épingler une carte à un tableau de bord

Pointez une carte de réponse dans une réponse (sur un téléphone, appuyez dessus), ouvrez son menu **Plus** (…) en haut à droite, puis choisissez **Épingler à un tableau de bord** :

1. **Son titre sur le tableau de bord** est le titre de la carte elle-même : modifiez-le si vous le souhaitez.
2. Sous **L’épingler à**, cliquez sur l’un de vos tableaux de bord (le dernier modifié apparaît en premier), ou sur **Nouveau tableau de bord…**, saisissez son nom et cliquez sur **L’épingler** (ou appuyez sur Entrée).

Une note indique où la carte est allée, avec **Ouvrir**. Le tableau de bord garde une copie de la carte telle qu’elle est maintenant : ses données, son titre, ainsi que la conversation et la réponse d’où elle vient. L’épinglage fonctionne partout où des cartes de réponse s’affichent : dans une conversation, dans les suites d’une exécution d’app, dans l’**Historique** d’une tâche planifiée et dans la galerie des cartes de réponse. Un tableau de bord peut contenir jusqu’à 100 cartes.

### Organiser un tableau de bord

Un tableau de bord s’ouvre sur sa propre page, comme tout ce que vous conservez, avec ses cartes affichées telles qu’elles étaient dans la réponse, dans le thème clair ou sombre que vous utilisez. Sur un ordinateur, elles se placent dans une grille de douze colonnes ; dans une fenêtre plus étroite, de deux ; sur un téléphone, les unes sous les autres.

Au-dessus de chaque carte figurent son titre et une ligne du type « Épinglée il y a 2 jours · depuis Rapport hebdomadaire des ventes » : cliquez sur le nom de la conversation pour l’ouvrir à cette réponse. Lorsque la carte affiche le même titre que son propre intitulé, la ligne au-dessus omet le titre, pour que vous ne le lisiez qu’une fois.

Une carte qui se tient à jour indique plutôt quand elle a été actualisée pour la dernière fois ([Tenir les cartes à jour](#keep-cards-up-to-date)).

Pointez une carte (sur un téléphone, ses boutons sont toujours visibles) pour accéder à :

- **Taille** : **S** (un quart de la largeur), **M** (un tiers), **L** (la moitié) ou **Large** (toute la largeur).
- **Plein écran** : la carte seule, aussi large que possible.
- **Plus** (…) : **Actualiser maintenant** et **La tenir à jour…** ([Tenir les cartes à jour](#keep-cards-up-to-date)), **Renommer** (ou double-cliquez sur son titre), **Monter** et **Descendre**, **Enregistrer en tant qu’image**, **Ouvrir la conversation** (ou l’exécution de l’app, ou la tâche planifiée, d’où elle vient) et **Retirer** (une note propose **Annuler**).

Sur un ordinateur, faites glisser une carte par la poignée située à gauche de son titre pour la déplacer. Chaque modification est enregistrée aussitôt, comme une nouvelle version : **Versions**, en haut, les affiche toutes et permet de revenir à une version antérieure ([Revenir à une version antérieure](#go-back-to-an-earlier-version)).

**Enregistrer le tableau de bord en image**, le bouton image en haut, enregistre l’ensemble du tableau de bord au format PNG, tel qu’il s’affiche (sauf si une carte contient une carte géographique, une figure ou un lecteur).

Un tableau de bord encore sans carte explique comment le remplir.

### Créer un tableau de bord, ou en demander un à un agent

**Nouveau** dans les **Fichiers** d’un projet, puis **Tableau de bord** ([ou Nouveau tableau de bord depuis la zone de recherche](/?new=board)), crée un tableau de bord vide où épingler des cartes ; vous pouvez aussi épingler une carte à **Nouveau tableau de bord…**. Ou demandez à un agent : « fais-moi un tableau de bord avec mon utilisation du GPU, mes expériences et la météo », ou « épingle ceci à mon tableau de bord Boutique ».

L’agent crée les cartes et les place sur le tableau de bord, aux tailles qui leur conviennent ; les cartes qu’il ajoute indiquent qu’elles viennent de sa conversation. Les agents peuvent aussi modifier les cartes d’un tableau de bord à votre place : « mets à jour mon tableau de bord Boutique », « agrandis la carte météo en pleine largeur ».

Un tableau de bord se partage, s’exporte et se déplace comme tout ce que vous conservez : **Part** donne aux personnes un lien pour le consulter (elles voient ses cartes comme vous, sans rien pouvoir modifier : [Partager avec des personnes](#share-with-people)) ; **Exporter** enregistre les titres et les données de ses cartes sous forme de texte et de tableaux, en **PDF**, **Markdown (.md)** ou **Page web (.html)** ; **Plus** (⋯) propose **Dupliquer**, **Déplacer vers un projet** et **Supprimer**.

Sur un lien partagé, une carte qui lit ses chiffres dans l’une de vos feuilles de calcul ou l’un de vos fichiers de données les affiche aussi : l’app lit cette source pour la personne, et rien d’autre qui vous appartienne. Les cartes qui se tiennent à jour y montrent leurs dernières données, avec la date de mise à jour ; vous seul pouvez les actualiser.

### Tenir les cartes à jour

Une carte garde une copie de ce qu’elle affichait au moment où vous l’avez épinglée. Pour qu’elle soit mise à jour à votre place, un agent peut reposer sa question, selon un calendrier ou quand vous le demandez, et redessiner la carte avec ce qu’il trouve. (Une carte qui lit ses chiffres dans une feuille de calcul ou un fichier de données n’a besoin de rien de tout cela : elle les lit à chaque ouverture du tableau de bord.)

1. Ouvrez le menu **Plus** (…) de la carte et choisissez **La tenir à jour…**.
2. **La question** est ce que l’agent cherche à chaque fois. Pour une carte que vous avez épinglée, elle reprend d’abord la demande d’où elle vient : modifiez-la à votre guise (« Comment se passent les ventes de cette semaine, jour par jour ? »).
3. **Fréquence** : **Quand je demande** (uniquement avec **Actualiser maintenant**), **Toutes les heures**, **Tous les jours**, **Jours de semaine** ou **Toutes les semaines**, à une heure donnée (et, pour toutes les semaines, un jour donné) dans votre fuseau horaire.
4. **L’agent réfléchit avec** : **Rapide** (le moins cher, et suffisant pour la plupart des cartes), **Standard**, **Meilleur** ou **Max**.
5. Avant d’enregistrer, l’encadré sous ces réglages indique à peu près ce que coûte une actualisation et ce que cela représente par mois, d’après ce qu’ont coûté auparavant les actualisations de cette carte, ou à défaut celles de ce niveau. Cliquez sur **Enregistrer**, ou sur **Enregistrer et actualiser maintenant**.

Chaque actualisation exécute un agent dans une conversation à part, qui n’apparaît pas dans votre liste, et elle n’envoie rien : tout ce qu’il enverrait, publierait ou paierait est retenu, comme dans un test qui n’envoie rien. Sa réponse doit être une carte du même type, avec des données adaptées ; les données de la carte sont alors remplacées, sous la forme d’une nouvelle version du tableau de bord, et rien d’autre ne change sur le tableau de bord.

Sur le tableau de bord, une carte qui s’actualise l’indique dans la ligne au-dessus : « Mise à jour à 07:00 · ≈0,04 $ · tous les jours à 07:00 » (quand elle a été actualisée pour la dernière fois, ce que coûte à peu près une actualisation, la fréquence). Pendant une actualisation, la ligne affiche **Mise à jour…**. **Actualiser maintenant**, dans son menu **Plus** (…), en lance une immédiatement ; **Tout actualiser**, en haut du tableau de bord, actualise chaque carte qui se tient à jour.

**Arrêter l’actualisation** (dans **Plus**, ou dans ses réglages) la désactive ; la carte garde ce qu’elle affiche.

Lorsqu’une actualisation échoue (l’agent n’a pas trouvé ce dont la carte a besoin, ou a répondu par un autre type de carte), la carte conserve ses dernières bonnes données, et une ligne au-dessus indique « Échec de la mise à jour : » et la raison, avec **Réessayer**. Après trois échecs d’actualisation de suite, le calendrier de la carte se met en pause et l’indique, et vous recevez une seule notification ; un **Réessayer** qui réussit le réactive.

**Une copie démarre en pause** : un tableau de bord créé à partir de cartes qui s’actualisent (**Dupliquer**, ou un tableau de bord qu’un agent crée à partir des cartes d’un autre) en garde les réglages, mais ses cartes ne s’actualisent pas d’elles-mêmes : une copie ne commence jamais à dépenser toute seule.

Le tableau de bord l’indique en haut : « Les actualisations sont en pause sur cette copie : activez-les carte par carte, ou toutes à la fois. » **Tout activer** commence par les lister avec ce qu’elles représentent par mois, puis les active ; ou ouvrez **La tenir à jour…** d’une carte, où **Enregistrer** active celle-ci.

**Ce que cela coûte, et un plafond** : chaque tableau de bord a un plafond mensuel pour ses actualisations, 5 $ sauf si vous le modifiez. Le bouton en forme de pièce, en haut du tableau de bord, montre ce que ses actualisations ont dépensé ce mois-ci sur ce plafond (« 1,20 $ sur 5 $ ») : cliquez dessus pour modifier le plafond, ou choisissez **Aucun plafond**.

Lorsque le plafond est atteint, les actualisations s’arrêtent jusqu’à la fin du mois, le tableau de bord l’indique en haut (avec **Relever le plafond**), et vous recevez une seule notification. La conversation de chaque actualisation est aussi plafonnée à ce qui reste.

Les actualisations apparaissent dans [Agents → Planifications](/agents/schedules) avec tout ce qui s’exécute tout seul, comme celles du tableau de bord ([Voir la semaine](/guide/tasks#see-the-week-what-ran-and-what-runs-next)) : chaque exécution, la manière dont elle s’est passée et ce qu’elle a coûté. Son interrupteur, là-bas, met aussi en pause la planification d’une carte. Sur un téléphone, les mêmes boutons se trouvent sur la carte et en haut du tableau de bord.

## Créer des images, des dessins, des graphiques et des vidéos avec l’IA

Les diapositives, les documents et les pages créent des images avec l’IA à l’endroit même où vous en placez une : une image, un dessin (SVG), un graphique et, dans les diapositives, une vidéo. Chacun a sa boîte de dialogue (une feuille qui monte du bas sur un téléphone) qui indique ce que cela coûtera avant toute dépense, et montre ce qui a été créé avant que vous l’utilisiez. Où les trouver :

- **Diapositives** : **Insérer → Image → Créer avec l’IA** ou **Dessin (SVG)**, **Insérer → Graphique**, **Insérer → Vidéo → Créer avec l’IA**, l’onglet **Diapositive** avec son **Arrière-plan** (**Créer avec l’IA**), et pour un graphique choisi **En faire un tracé** (dans le menu **Format** et le panneau latéral).
  - Pour une image choisie, **Modifier avec l’IA**, **Retirer l’arrière-plan** et **En effacer une partie** se trouvent dans le menu **Format**, et sous **La modifier avec l’IA** dans un clic droit et dans le panneau latéral.
- **Documents** : **Insérer → Image → Une image créée avec l’IA**, **Un dessin (SVG)** ou **Un graphique**, ou « / » (**Image créée avec l’IA**, **Dessin (SVG)**, **Graphique**).
  - Le curseur dans un tableau, **Format → Tableau → Créer un graphique de ce tableau** (aussi dans le menu **Tableau** de la barre d’outils) représente le tableau, et le graphique se place après lui.
  - La baguette d’une image choisie (**La modifier avec l’IA**) propose **Modifier avec l’IA**, **Retirer l’arrière-plan** et **En effacer une partie**.
- **Pages** (dans **Modifier**) : **Créer avec l’IA** ou **Un dessin (SVG)** là où vous ajoutez une image, **Créer avec l’IA** pour la couverture et, là où vous ajoutez une vidéo, **Créer avec l’IA**, et dans l’onglet **Partie** d’une image choisie la baguette (**Une image créée avec l’IA**, une nouvelle à sa place) et **La modifier avec l’IA**.
- **Designs** : **Ajouter → Images** (**Créer avec l’IA**, **Un dessin (SVG)**, une vidéo **Créer avec l’IA**), **Ajouter → Arrière-plan** (**Créer avec l’IA**), et pour une image choisie **Remplacer**, **Modifier avec l’IA**, **Retirer l’arrière-plan** et **En effacer une partie** ([Designs : affiches, flyers et publications pour les réseaux sociaux](#designs-posters-flyers-and-social-posts)).

**Une image** (**Créer une image avec l’IA**) : décrivez-la (ou partez d’un exemple), puis choisissez :

- **Pour** : **Image**, **Photo**, **Illustration**, **Arrière-plan**, **Icône**, **Diagramme**, **Texture** ou **Logo** : chacun est demandé selon l’usage (un arrière-plan calme et vide sur ses bords, une icône avec une seule chose simple au centre, une texture qui se répète).
- **Style** : **N’importe quel style**, **Photographie**, **Aquarelle**, **Plat**, **Rendu 3D**, **Dessin au trait**, **Croquis au crayon** ou **Peinture à l’huile**.
- **Forme** : **Carré (1:1)**, **Paysage**, **Large**, **Portrait** ou **Haut**, ou la forme de l’endroit où elle ira.
- **Qualité** : **Automatique** (Rapide ou Meilleur, selon ce que vous demandez), **Rapide** (moins cher, plus vite : icônes, arrière-plans, textures) ou **Meilleur** (scènes, photos, mots dans une image, diagrammes), les deux modèles de [Paramètres → Images, vidéo et audio](/settings?s=images&find=For%20most%20pictures%20%28Best%29).
- **Combien** (1 à 4), **Arrière-plan transparent** pour une icône ou un logo, dans les diapositives **Dans ces couleurs** (les couleurs du thème de la présentation), et dans un document **Suit l’image choisie**, pour en créer une à sa suite.

La ligne située sous ces choix indique le modèle et ce que cela coûtera (« Environ 0,04 $ avec … »), et le bouton aussi. Les images s’affichent ensuite (cliquez sur l’une pour la choisir), avec « Créé avec » le modèle et ce que cela a coûté : **Modifier les mots**, **Recréer**, ou **Utiliser celle-ci**.

**Une modification d’image** (**Modifier une image**) comporte trois onglets :

- **Modifier avec l’IA** : dites ce qu’il faut changer (« fais du ciel un coucher de soleil », « enlève la tasse »), partout, ou avec **Seulement où je peins** uniquement là où vous peignez. Le modèle Meilleur s’en charge, son prix est sur le bouton.
- **Retirer l’arrière-plan** : sur cet ordinateur, gratuitement, une fois les [outils d’image](#the-picture-tools-on-this-computer) configurés (**Retirer l’arrière-plan (gratuit)** ; la première fois, il télécharge son modèle). Sans eux, la carte qui les configure, ou **Utiliser OpenRouter à la place**, avec son prix.
- **En effacer une partie** : peignez par-dessus ce qu’il faut enlever (**Pinceau**, **Annuler le dernier trait**, **Effacer la peinture**), puis **L’effacer (gratuit)** sur cet ordinateur, ou via OpenRouter comme ci-dessus.

Un curseur montre ensuite le résultat **Avant** et **Après** (faites-le glisser, ou appuyez sur ← et →), avec la manière dont il a été obtenu. **Garder** le met en place ; **Réessayer** ; **Modifier avec l’IA** poursuit à partir de lui ; et après un résultat obtenu sur cet ordinateur, **Le faire plutôt avec l’IA** demande au modèle d’image de le refaire (avec son prix).

**Un dessin** (**Un dessin (SVG)**) : des formes plutôt que des pixels, net à toutes les tailles et léger.

Décrivez-le, puis **Ce que c’est** (**Icône**, **Illustration**, **Diagramme**, **Motif**, **Logo** ou **Forme**), sa **Forme**, ses **Couleurs** (dans les diapositives, celles de la présentation ; cliquez sur l’une pour la changer, + en ajoute une, jusqu’à 6) et **Rapide** ou **Meilleur** : Rapide fait écrire le dessin par le [modèle d’appoint](/settings?s=models&find=Helper%20model) (en Automatique, Claude quand vous êtes connecté à Claude Code), sans modèle d’image à payer, en une minute au plus ;

- Meilleur fait dessiner par un modèle vectoriel (celui de Recraft) via OpenRouter, avec un prix. **Le dessiner**, puis **Tirer à nouveau** ou **L’utiliser**.

**Un graphique** (**Un graphique**) : un graphique tracé par du code, pour ce que le graphique d’une diapositive ne sait pas tracer (un nuage de points, un histogramme, des barres d’erreur, une fonction). Dites quoi tracer (« les ventes mensuelles en barres, 2025 contre 2026 »). Ses données viennent de l’endroit où il ira (le tableau d’un document, le graphique d’une diapositive : **Afficher les données** les montre), de **Un fichier** (CSV, TSV, JSON ou texte, jusqu’à 200 Ko) ou sont collées.

Dans les diapositives, **Aussi une version animée, pour le diaporama** ajoute un graphique qui réagit au pointeur, sous forme de code personnalisé avec l’image comme affiche ([Parties interactives](#interactive-parts)). Le modèle d’appoint écrit son code Python, qui s’exécute sur cet ordinateur : sans prix et sans clé, mais il faut Python avec matplotlib, que les outils d’image apportent.

**Créer le graphique** ; puis dites une modification (**Le modifier**), ou ouvrez **Le code (Python)**, changez le code et **Exécuter de nouveau** (Ctrl+Entrée) ; **L’utiliser**.

**Une vidéo** (**Une vidéo**, dans les diapositives) : dites ce qui s’y passe et comment la caméra bouge, sa **Longueur**, sa **Forme**, **Avec le son** (là où le modèle crée du son) et **Partir de l’image choisie** (là où le modèle le permet). La ligne indique ce que cela peut coûter (« Environ 0,40 $ à 0,80 $ pour 5 secondes avec …. Les vidéos coûtent bien plus cher que les images. »), le bouton aussi.

Cela prend quelques minutes : **Fermer : elle continue** vous laisse avancer sur la présentation, et une note, « La vidéo est prête », avec **Insérer**, la place quand elle est terminée. Ensuite **En créer une autre** ou **L’utiliser**. Le modèle vidéo est celui de [Paramètres → Images, vidéo et audio](/settings?s=images&find=Video%20model).

**Sans clé OpenRouter**, une boîte de dialogue la demande sur place : « Cela utilise un modèle via OpenRouter, qui a besoin de votre clé OpenRouter », avec un champ, **Enregistrer la clé** (elle va dans [Paramètres → Modèles](/settings?s=models&find=OpenRouter)) et **Passer** (rien n’est créé ni dépensé), et, quand c’est possible, une solution sans clé : **La dessiner à la place (SVG)** pour une image, **Le dessiner en mode Rapide** pour un dessin.

Les graphiques n’ont besoin d’aucune clé, pas plus que le retrait d’un arrière-plan et l’effacement une fois les outils d’image configurés.

Les diapositives et les documents gardent les images telles qu’elles sont créées (jusqu’à 12 Mo chacune) ; une page les garde en elle-même, réduites (au plus 1 600 pixels sur leur plus grand côté et environ 450 Ko). Les vidéos vont dans les diapositives, les pages et les designs, et sont conservées par l’app. Pour rogner une image, changer ses couleurs ou y ajouter vous-même des mots, voir [Modifier des images et des vidéos](#edit-pictures-and-videos).

## Les outils d’image sur cet ordinateur

Retirer l’arrière-plan d’une image, en effacer une partie et l’agrandir peuvent s’exécuter sur l’ordinateur où tourne l’app plutôt que via un modèle d’image : gratuit, privé (vos images restent sur cet ordinateur) et exact (un détourage garde les pixels propres au sujet).

Configurez-les une fois avec **Configuration** dans **[Paramètres → Capacités → Images, vidéo et audio → Outils d’image sur cet ordinateur](/settings?s=images&find=Picture%20tools%20on%20this%20computer)**, ou depuis la carte qu’un outil affiche là où ils seraient utiles (**Configuration (environ 145 Mo, une seule fois)**, ou environ 2,1 Go sur un ordinateur avec une carte graphique NVIDIA).

- **Ce qu’ils téléchargent** : un Python privé qui leur est propre, dans le dossier de données de l’app, avec ONNX Runtime, NumPy, Pillow, Matplotlib, pandas et ffmpeg (environ 145 Mo, une seule fois), puis le modèle de chaque outil la première fois que cet outil est utilisé : le retrait d’arrière-plan (BiRefNet-lite, 192 Mo), la gomme (LaMa, 208 Mo) et l’agrandisseur (Real-ESRGAN, 5 Mo).
  - Avec les trois, ils occupent environ 1,3 Go de disque.
  - Sur un ordinateur avec une carte graphique NVIDIA, ONNX Runtime arrive dans sa version pour cette carte, avec les bibliothèques CUDA et cuDNN de NVIDIA (environ 2,1 Go, une seule fois, et environ 4 Go de disque au total) ; là où cette version ne s’installe pas, la version habituelle la remplace.
  - Pendant la configuration ou les téléchargements, la ligne située en dessous dit ce qu’ils font (« Téléchargement du retrait d’arrière-plan (192 Mo, une seule fois) : 40 % ») ; puis elle indique qu’ils sont prêts, quels modèles sont téléchargés, lesquels sont en mémoire, et où ils s’exécutent.
- **Où ils s’exécutent** : sur la carte graphique quand cet ordinateur en a une qu’ils peuvent utiliser : une carte NVIDIA (via CUDA), ou celle d’un Mac avec puce Apple (via Core ML) ; sinon sur le processeur, de quelques secondes à une demi-minute par image.
  - La ligne située en dessous indique lequel (**Où ils s’exécutent : le GPU NVIDIA (CUDA).**). Un modèle que la carte graphique fait échouer (une erreur, ou plus de place dessus) est aussitôt réexécuté sur le processeur et y reste jusqu’au redémarrage de l’app ou jusqu’à une nouvelle configuration ;
  - la ligne le dit (**Le retrait d’arrière-plan s’exécute pour l’instant sur le CPU : le GPU a échoué.**), avec la raison en dessous.
- **Mémoire** : chaque modèle ne se charge que lorsque son outil est utilisé et quitte la mémoire après environ trois minutes d’inactivité, et le programme qui les exécute s’arrête peu après.
  - Pendant qu’il traite une image, le retrait d’arrière-plan a besoin d’environ 2 Go de mémoire au plus, la gomme d’environ 1 Go, et l’agrandisseur de quelques centaines de Mo (il traite l’image un carré à la fois) et d’environ 10 Mo par million de pixels de ce qu’il produit ;
  - quand cette quantité n’est pas libre, l’outil dit de combien il a besoin et propose OpenRouter à la place. Ils demandent cette quantité où qu’ils s’exécutent, puisqu’un modèle que la carte graphique fait échouer continue aussitôt sur le processeur (et que la carte graphique d’un Mac partage sa mémoire).
  - Sur le processeur, agrandir une grande image prend jusqu’à une ou deux minutes.
- **Quand ils ne suffisent pas** : un détourage de mauvaise qualité est refait par un modèle d’image, et une zone à effacer qui est grande (plus d’environ un huitième de l’image, ou s’étendant sur plus de deux cinquièmes de celle-ci) ou située parmi des éléments détaillés, comme des mots, est confiée à un modèle d’image, qui redessine l’image tout autour.
  - Un résultat indique de quelle manière il a été obtenu, et sous un résultat obtenu sur cet ordinateur, **Le faire plutôt avec l’IA** interroge le modèle d’image (son prix est affiché d’abord).
- **Agrandir une image** : deux ou quatre fois plus grande de chaque côté, avec ses détails redessinés nettement plutôt que flous (**IA → Agrandir** de l’éditeur d’images, et upscale_image pour les agents), jusqu’à 8 192 pixels de côté et 40 millions au total. Cela demande les outils d’image : il n’y a pas de solution via OpenRouter.
- **Lire le texte dans les images** : les [outils d’image](/guide/web#image-tools) du Navigateur lisent aussi les mots d’une image avec ces outils.
  - La première fois, ils ajoutent OpenCV et pyclipper au même Python (environ 64 Mo) et téléchargent le lecteur de texte PP-OCR de PaddlePaddle (environ 31 Mo ; les autres alphabets, 8 à 14 Mo chacun).
  - Lire une image demande quelques centaines de Mo de mémoire, jusqu’à environ 1 Go pour une très grande, et s’exécute sur le processeur.
- **Graphiques et vidéos** : les graphiques s’exécutent dans le même Python ([Créer des images, des dessins, des graphiques et des vidéos avec l’IA](#make-pictures-drawings-plots-and-videos-with-ai)), et l’éditeur vidéo utilise leur ffmpeg sur un ordinateur qui n’en a pas un à lui ([Modifier des images et des vidéos](#edit-pictures-and-videos)).
- **Retirer**, une fois qu’ils sont configurés, supprime leur Python et leurs modèles de cet ordinateur, après avoir demandé confirmation (« Retirer les outils d’image ? ») ; les arrière-plans et l’effacement passent alors par OpenRouter, avec un prix, et les images ne sont plus agrandies ici. Vous pouvez les configurer de nouveau.

Ils ont besoin de Python 3.10 ou plus récent sur cet ordinateur, ou de uv ; sans l’un ni l’autre, la section explique pourquoi ils ne peuvent pas être configurés. Les agents s’en servent aussi ([Détourer, effacer et modifier](/guide/documents-voice#cut-out-erase-and-edit)) ; un agent à qui vous demandez de les configurer vous le demande d’abord, à chaque fois.

## Modifier des images et des vidéos

Les images, les vidéos et les sons s’ouvrent dans des éditeurs dédiés, dans l’app : travaillez une image par calques comme dans Photoshop (sélectionner, peindre et retoucher, ajuster, recadrer et redimensionner, y ajouter du texte et des formes), ou supprimez son arrière-plan, effacez des éléments, modifiez-la ou agrandissez-la avec l’IA.

Montez une vidéo comme dans DaVinci Resolve ou Premiere (clips et images sur une timeline avec transitions, incrustations et fonds verts, texte et sous-titres, couleur, son, et export sur la carte graphique) ; coupez, nettoyez, mixez et enregistrez du son. Ils s’ouvrent depuis :

- **Une image affichée en grand** (dans une conversation, une réponse ou le résultat d’une app) : **Modifier** en haut. Ce que vous enregistrez est gardé comme une nouvelle image.
- **Une image, une vidéo ou un son gardé** : **Modifier** en haut de sa page, celle de l’image, de la vidéo ou du son, et **Modifier son son** dans le menu **Plus** (⋯) d’une vidéo.
  - **Enregistrer** met la version modifiée à la place de l’ancienne (son titre, sa description, son projet, son dossier et ses commentaires restent ; la version précédente est conservée, voir [Revenir à une version antérieure](#go-back-to-an-earlier-version)) ; **Enregistrer une copie** garde une nouvelle version à côté, « … (modifié) ».
- **Fichiers** : **Modifier** en haut d’une image, d’une vidéo ou d’un son ouvert, ou **Modifier l’image**, **Modifier la vidéo**, **Modifier le son** (ou **Modifier son son** pour une vidéo) dans le menu **Plus** (⋯) d’un fichier.
  - **Enregistrer** écrase le fichier, l’ancienne version allant dans la Corbeille ; **Enregistrer une copie** place « nom (modifié) » à côté.
  - Une image qui n’est pas en PNG, JPEG ou WebP, ou enregistrée sous un autre type de fichier, est enregistrée comme copie ; il en va de même pour un son qui n’est pas en MP3, WAV, M4A, OGG ou FLAC, et pour le son d’une vidéo.
- **Diapositives** : **Modifier l’image**, et **Modifier la vidéo** pour une vidéo de votre appareil, dans le menu **Format**, par un clic droit et dans le panneau latéral. **Un document** : **Modifier l’image** dans la barre d’une image sélectionnée.
  - **Une page** (dans **Modifier**) : **Modifier l’image** dans la barre d’une image sélectionnée et dans son onglet **Partie**, et **Modifier la vidéo** pour une vidéo de votre appareil, de vos vidéos enregistrées ou créée avec l’IA.
  - **Un design** : **Modifier l’image** et **Modifier la vidéo** dans la barre au-dessus de l’élément sélectionné et dans l’inspecteur. Là, **Enregistrer** la remet en place, en une seule étape que Annuler peut défaire, et **Enregistrer une copie** la garde comme une nouvelle image.
- **Une vidéo créée ou modifiée par un agent** : **Modifier** au-dessus. Ce que vous enregistrez est conservé.
- **Un son créé ou modifié par un agent** : **Modifier** à côté de son nom, dans son lecteur. Ce que vous enregistrez est conservé.

Dans l’éditeur d’images, la flèche à côté de **Enregistrer**, **Mode d’enregistrement**, indique où va chaque élément ; dans l’éditeur de vidéo, c’est l’espace de travail **Exporter** qui le fait.

### Éditeurs dans des onglets

Un éditeur s’ouvre dans son propre onglet : une bande en haut affiche d’abord la page d’où vous venez (la présentation, le document, la session, les Fichiers d’un projet…), puis un onglet pour chaque éditeur, « Image · son nom », « Vidéo · son nom » ou « Son · son nom ».

Cliquez sur un onglet pour y accéder : la page garde sa position et ses modifications, et un nouveau clic sur **Modifier** pour la même image ramène à son onglet. Un point à la place de la × d’un onglet signifie qu’il contient des modifications non enregistrées ; le fermer demande alors « Fermer « … » sans enregistrer ? » (**Fermer sans enregistrer** ou **Annuler**), et quitter l’app vous en avertit aussi.

Sur téléphone, un éditeur occupe tout l’écran, avec une flèche de retour vers la page et, à partir de deux éditeurs, **Éditeurs ouverts** pour passer de l’un à l’autre.

### L’éditeur d’images

Il est organisé comme Photoshop. En haut, les menus (**Fichier**, **Modifier**, **Image**, **Calque**, **Sélectionner**, **Filtrer**, **Affichage** et **IA**, chaque action avec ses touches à côté ; **Rechercher dans les menus**, Alt+/, permet de trouver n’importe laquelle), puis **Annuler**, **Rétablir**, **Maintenez pour comparer avec l’original**, **Enregistrer une copie** et **Enregistrer**. En dessous, les options de l’outil en cours ; sur la gauche, les outils, avec les couleurs en bas.

![L’éditeur d’images : les menus et les options en haut, les outils à gauche, l’image au milieu, et les réglages et les calques à droite](images/library-image-editor.webp)

À droite, les panneaux (**Histogramme** et **Couleur** ; **Réglages**, **Propriétés** et **IA** ; **Calques** et **Historique** : repliez un groupe avec sa flèche, faites glisser la ligne entre deux groupes ou le bord des panneaux pour les agrandir) ; en bas, le zoom, la taille de l’image, la position du pointeur et la couleur qui s’y trouve, et la façon dont elle sera enregistrée.

Cliquez sur le zoom en bas pour choisir **Ajuster à l’écran**, 25 %, 50 %, 100 %, 200 %, 400 % ou une taille que vous saisissez. Ctrl avec la molette (ou un pincement) zoome, la molette déplace l’image, tout comme un glisser avec Espace maintenu ; Ctrl+0 l’ajuste à l’écran et Ctrl+1 affiche sa taille réelle.

Sur un téléphone, l’éditeur occupe tout l’écran : les menus sont regroupés sous un seul bouton, les outils sont en bas à côté des couleurs et de **Panneaux**, qui ouvre les panneaux dans une feuille.

**Les outils**, chacun avec sa touche (une petite marque au coin d’un outil indique que d’autres se cachent derrière : faites un clic droit dessus, ou maintenez-le appuyé) :

- **Déplacer** (V) : faites glisser le calque choisi ; un clic sur du texte ou une forme le sélectionne, et avec **Sélection automatique**, n’importe quel calque situé sous le pointeur ; les touches fléchées le déplacent d’un pixel (avec Maj, de dix).
  - Pendant le glissement, il **s’aimante** aux bords et au milieu du canevas, aux repères et aux autres calques, ce que montrent de fines lignes roses et les écarts dans de petites pastilles roses.
    - Maj garde le déplacement droit ; Ctrl, ou ⌥ sur Mac, fait glisser une copie du calque ; Alt, ou ⌘ sur Mac, déplace sans magnétisme.
    - **Affichage → Magnétisme** désactive l’aimantation, et ce choix est mémorisé sur cet appareil.
  - **Calque → Aligner sur le canevas**, les boutons à côté de **Aligner** dans les options et le menu du clic droit du calque le placent à **Gauche**, au **Centre**, à **Juste**, en **Haut**, au **Milieu** ou en **Bas** du canevas.
  - **Transformation libre** (Ctrl+T, ou **Modifier → Transformation libre**) place des poignées autour du calque : faites glisser à l’intérieur pour le déplacer, un coin pour le redimensionner (en gardant sa forme ; avec Maj, librement), un côté pour l’étirer, l’extérieur d’un coin pour le faire pivoter (avec Maj, par pas de 15°) ; Entrée l’applique, Échap l’annule.
  - Dans un navigateur, Ctrl+T peut ouvrir un nouvel onglet à la place : utilisez alors le menu.
- **Sélection rectangulaire** et **Sélection elliptique** (M), **Lasso** et **Lasso polygonal** (L : cliquez sur chaque angle, puis de nouveau sur le premier, ou double-cliquez, ou appuyez sur Entrée), et **Baguette magique** (W) :
  - Un clic avec la baguette sélectionne une couleur et ce qui en est proche, selon sa **Tolérance**, uniquement ce qui lui est **Contigu** ou partout, sur le calque choisi ou sur **Tous les calques**. **Sélectionner le sujet** se trouve à côté.
  - Maj ajoute à la sélection, Alt retire, les deux ensemble ne gardent que l’intersection (ou choisissez **Nouveau**, **Ajouter**, **Retirer** ou **Croix**) ; **Contour progressif** adoucit le bord d’une nouvelle sélection. Ce qui est sélectionné apparaît avec ses fourmis marchantes.
  - Faites glisser à l’intérieur d’une sélection pour la déplacer (Maj la garde droite ; elle s’aimante comme un calque) ; **Sélectionner → Transformer la sélection** place les poignées d’une transformation libre autour de son contour pour la redimensionner, la déplacer et la faire pivoter.
- **Recadrer** (C) : faites glisser le cadre, ses côtés ou ses coins, choisissez sa **Forme** (**Toutes formes**, **Original**, **Carré (1:1)**, 4:3, 3:2, 16:9, 9:16 ou 4:5), **Redressez** l’image (jusqu’à 45° dans un sens ou l’autre), ou faites-la pivoter et retournez-la ; puis **Appliquer le recadrage** (Entrée) ou **Annuler** (Échap).
- **Pipette** (I) : un clic prend la couleur située dessous comme couleur de premier plan (Alt+clic : la couleur d’arrière-plan).
- **Pinceau correcteur localisé** (J) : peignez sur une poussière, une imperfection ou un petit élément à retirer, et la zone est remplie à partir de ce qui l’entoure ; une zone plus grande est confiée à la gomme sur cet ordinateur quand les [outils d’image](#the-picture-tools-on-this-computer) sont installés.
- **Pinceau** (B), **Tampon de duplication** (S : Alt+clic à l’endroit à copier, puis peignez là où cela doit aller) et **Gomme** (E), avec leur **Taille** ([ et ] la diminuent et l’augmentent), **Dureté** ({ et } l’adoucissent et la durcissent), **Opacité** (les touches numériques la règlent : 1 vaut 10 %, 0 vaut 100 %) et **Flux**.
  - Maj+clic trace une ligne droite depuis la fin du dernier trait ; Alt+clic avec le pinceau prélève la couleur située dessous ; et un stylet appuyé légèrement peint plus petit et plus pâle (**Pression du stylet**, activée par défaut).
- **Dégradé** et **Pot de peinture** (G) : faites glisser un dégradé **Linéaire** ou **Radial**, de la couleur de premier plan à la couleur d’arrière-plan ou **Vers la transparence** ; un clic avec le pot remplit une zone d’une seule couleur avec la couleur de premier plan (selon sa **Tolérance**).
- **Densité −** et **Densité +** (O) : peignez sur une partie pour l’éclaircir ou l’assombrir, selon leur **Exposition**.
- **Texte** (T) : cliquez et saisissez, avec une **Police**, une **Taille**, **Gras**, **Italique**, des lignes alignées à gauche, au milieu ou à droite, une couleur et ce qui se trouve **Derrière** les mots (**Rien**, **Sombre** ou **Clair**) ; un double-clic sur des mots permet de les réécrire.
  - La liste **Police** est classée par type (**Sans empattement**, **Avec empattement**, **Titrage**, **Manuscrite**, **Monospace**), chaque police étant écrite dans sa propre forme : celles fournies avec l’app et celles de Google, chargées au fur et à mesure que vous les regardez, et sous **Cet ordinateur** vos propres polices là où le navigateur le permet (il demande d’abord).
  - **Propriétés** regroupe tout cela pour les mots sélectionnés, et aussi l’**Interligne**, un **Contour** et une **Ombre** (leur couleur, leur largeur ou leur douceur, et la distance à laquelle elle tombe). Un agent peut demander la même chose lorsqu’il modifie une image.
- **Formes** (U) : **Rectangle**, **Ovale**, **Ligne droite**, **Flèche**, **Ligne à main levée**, **Surligneur** et **Emoji**, dans la couleur de premier plan, avec leur **Épaisseur** (un rectangle ou un ovale **Rempli** avec la couleur d’arrière-plan) ; et **Flouter une zone** et **Pixeliser une zone**, pour masquer un visage, une plaque d’immatriculation ou un nom.
- **Main** (H) et **Zoom** (Z : un clic zoome en avant, Alt+clic en arrière).

Les couleurs de premier plan et d’arrière-plan se trouvent au bas de la barre d’icônes : cliquez sur l’une ou l’autre pour choisir une couleur (un carré de nuances, une bande de teintes, son code, et la pipette d’écran lorsque le navigateur en propose une) ; X les échange, D les remet en noir et blanc.

**Calques** (le panneau **Calques**) : l’image s’ouvre en tant que calque **Arrière-plan**. Au-dessus viennent les calques de pixels (**Calque → Nouveau calque**, Ctrl+Maj+N ; une image ouverte avec **Fichier → Ouvrir une image comme calque…**, depuis vos images conservées, depuis le presse-papiers, ou déposée sur l’éditeur ; peinture), les textes et les formes (chacun dans un calque à part, que vous pouvez déplacer et modifier dans **Propriétés** jusqu’à l’enregistrement) et les calques de réglage.

Chaque calque a son œil (pour l’afficher ou le masquer), son image et son nom (double-cliquez dessus pour le renommer), un verrou, un **Mode de fusion** (**Normal**, **Obscurcir**, **Produit**, **Densité couleur +**, **Éclaircir**, **Superposition écran**, **Densité couleur −**, **Incrustation**, **Lumière douce**, **Lumière crue**, **Différence**, **Exclusion**, **Teinte**, **Saturation**, **Couleur** ou **Luminosité**) et une **Opacité** ; faites-le glisser vers le haut ou le bas pour changer l’ordre.

**Dupliquer le calque** (Ctrl+J ; avec une sélection, **Calque par copie**), **Calque par découpe** (Ctrl+Maj+J), **Fusionner avec le calque inférieur** (Ctrl+E), **Fusionner les calques visibles** (Ctrl+Maj+E), **Aplatir**, **Supprimer le calque** et **Organiser** (Ctrl+] et Ctrl+[ déplacent un calque vers le haut et vers le bas) se trouvent dans le menu **Calque**, et les plus utilisés au bas du panneau.

Faites un clic droit sur un calque (ou maintenez un doigt dessus, ou appuyez sur **Plus pour ce calque** au bas du panneau) pour son menu : **Dupliquer le calque**, **Fusionner avec le calque inférieur**, **Renommer…**, **Verrouiller le calque**, **Masquer le calque**, une liste **Mode de fusion**, **Sélectionner les pixels du calque**, **Aligner sur le canevas** et **Supprimer le calque**. Un calque masqué n’est pas fusionné : affichez d’abord les deux calques.

**Faites un clic droit sur l’image** pour obtenir un menu de ce que vous pouvez y faire : **Couper** et **Copier**, **Coller** (au niveau du pointeur) et **Coller sur place**, **Tout sélectionner**, **Désélectionner**, **Inverser la sélection**, **Transformation libre**, **Recadrer sur la sélection** (quand quelque chose est sélectionné), **Ajuster à l’écran**, et pour le calque choisi **Dupliquer le calque**, **Fusionner avec le calque inférieur** et une liste **Ce calque**.

Un clic droit qui ne bouge pas l’ouvre ; un glisser avec le bouton droit, un glisser avec Espace maintenu ou avec le bouton du milieu continue de déplacer l’image. Sur un écran tactile, maintenez un doigt immobile sur l’image (avec l’outil Déplacer, Main ou un outil de sélection) ; au clavier, la touche Menu ou Maj+F10.

**Les sélections** limitent ce que vous faites : la peinture, la gomme, le pot de peinture et le dégradé restent à l’intérieur ;

- **Modifier → Effacer** (Suppr) rend transparent ce qui est sélectionné, **Remplir** le remplit et **Contour de la sélection…** trace un trait autour.
- **Couper**, **Copier** et **Copier le contenu visible** (Ctrl+X, Ctrl+C, Ctrl+Maj+C) et **Coller** (Ctrl+V : un nouveau calque, à l’endroit d’où cela a été copié, y compris lorsque Copier l’a placé dans le presse-papiers ; une image copiée ailleurs arrive au milieu) et **Coller sur place** (Ctrl+Maj+V).
- **Image → Recadrer sur la sélection**.
- Un réglage effectué avec une sélection ne modifie que cette partie.
- Les outils d’IA **Effacer** et **Modifier avec l’IA** prennent la sélection à la place de la peinture. Le menu **Sélectionner** propose **Tout** (Ctrl+A), **Désélectionner** (Ctrl+D), **Resélectionner**, **Inverser** (Ctrl+Maj+I), **Objet** (ce que l’image représente, trouvé par l’IA), **Les pixels du calque**, **Contour progressif…**, **Agrandir la sélection…** et **Réduire…**.

**Réglages** (le panneau **Réglages**, et **Image → Réglages**) : bouger quoi que ce soit ici crée un calque de réglage au-dessus du calque choisi, qui modifie tout ce qui se trouve dessous (avec **Uniquement le calque du dessous**, ce calque seul), à l’intérieur de la sélection qui existait au moment de sa création ; masquez-le, baissez son **Opacité** ou modifiez-le quand vous voulez.

Ses parties :

- **Lumière et ombre** (**Exposition**, **Luminosité**, **Contraste**, **Points forts**, **Ombres**), **Couleur** (**Saturation**, **Éclat**, **Chaleur**, **Teinte**)
- **Courbes** (pour le RVB ou chaque canal, sur l’histogramme de l’image : faites glisser un point ; un clic sur la ligne en ajoute un, un double-clic le retire)
- **Niveaux** (le noir, le gris et le blanc sous l’histogramme, **Le plus sombre** et **Le plus clair** de la sortie, et **Automatique**)
- **Teinte, saturation et luminosité** (de **Tout** ou d’une seule couleur : rouges, oranges, jaunes, verts, cyans, bleus, violets ou magentas)
- **Balance des couleurs** (**Ombres**, **Tons moyens** et **Points forts**, chacun avec **Cyan – Rouge**, **Magenta – Vert** et **Jaune – Bleu**, avec **Conserver la luminosité**)
- **Détail** (**Clarté**, **Réduction de la brume**, **Netteté**, **Réduction du bruit**, **Flou**), **Effets** (**Vignettage**, **Grain**, **Inverser**, **Postériser**, **Seuil**) et **Styles** (chaque filtre présenté sur votre image, et son **Intensité**).

**Amélioration automatique** (Ctrl+Maj+B) fait tout en un clic, et **Tout rétablir** annule les réglages. Le menu **Filtrer** ouvre les mêmes parties, et **Image → Réglages** propose **Noir et blanc** et **Inverser**, ainsi que **Poster…** et **Seuil…**, qui ouvrent **Effets** sur ce réglage.

Le panneau **Histogramme** montre les couleurs de l’image au fil de leurs changements ; **Propriétés** montre ce qu’est le calque choisi (sa position et sa taille ; la couleur, le trait, les mots ou l’emoji d’un repère ; le degré de masquage d’une zone ; le masque d’un réglage) ; **Historique** liste chaque étape par son nom, et un clic y ramène.

**Une nouvelle image** : **Fichier → Nouveau…** dans l’éditeur d’images (Ctrl+Alt+N), ou **Nouveau → Image** dans les **Fichiers** d’un projet ([ou Nouvelle image depuis la zone de recherche](/?new=picture)), crée une image vierge dans un onglet à part.

Choisissez **Publication carrée** (1080 × 1080), **Story Instagram** (1080 × 1920), **HD** (1920 × 1080), **A4 à 300 dpi** (2480 × 3508) ou **Taille personnalisée** avec n’importe quelle largeur et hauteur, et un arrière-plan (**Blanc**, **Transparent** ou une **Couleur**) ; **Enregistrer** la conserve, dans le projet où vous l’avez créée.

**L’image** : **Image → Taille de l’image…** l’agrandit ou la réduit (en pixels ou en pourcentage, en gardant sa forme ou non) ; **Taille du canevas…** ajoute de la place autour, ou en retire, sur les côtés que vous choisissez (transparent, ou en couleur) ; **Pivoter à gauche**, **Pivoter à droite**, **Miroir** et **À l’envers** font pivoter tous les calques.

Dans **Affichage** : **Règles** (Ctrl+R : faites-en glisser un repère, et refaites-le glisser dessus pour le retirer), **Grille**, **Repères** et **Magnétisme** (un repère que vous faites glisser s’aligne aussi sur les bords et le milieu du canevas et sur les bords des calques ; avec Alt maintenu, non).

**IA** (le panneau **IA**, et le menu **IA**) : **Retirer l’arrière-plan** et **Effacer** agissent sur le calque de pixels choisi ;

- **Modifier avec l’IA** change ce qui est visible selon vos indications, partout, à l’intérieur de la sélection ou là où vous peignez, et place le résultat sur un nouveau calque.
- **Agrandir l’image** (en 16:9, 4:3, **Carré (1:1)**, 4:5, 9:16 ou **Tout autour**) agrandit le canevas et dessine la nouvelle partie sous vos calques.
- **Agrandir l’image** double ou quadruple la taille de toute l’image, avec un détail redessiné de façon nette.
- **Sélectionner le sujet** sélectionne ce que l’image représente.

Retirer l’arrière-plan, effacer, agrandir et sélectionner le sujet sont gratuits sur cet ordinateur une fois les [outils d’image](#the-picture-tools-on-this-computer) installés (**Retirer l’arrière-plan (gratuit)**, **L’effacer (gratuit)**, **Doubler la taille (gratuit)**, **Sélectionner le sujet (gratuit)**) ; sans eux, une carte propose de les installer, ou **Utiliser OpenRouter à la place**, avec un prix (l’agrandissement n’a pas d’autre solution).

Modifier et étendre passent par le Meilleur modèle d’image via OpenRouter, le prix étant indiqué sur le bouton. Chaque résultat indique comment il a été obtenu (« Fait sur cet ordinateur, gratuitement », ou « Créé avec » le modèle et son coût), et Annuler le défait ; après une opération gratuite, **Le faire plutôt avec l’IA** demande au modèle d’image de la réaliser.

Sans clé OpenRouter, l’éditeur en demande une sur place, comme le font les boîtes de dialogue ([Créer des images, des dessins, des graphiques et des vidéos avec l’IA](#make-pictures-drawings-plots-and-videos-with-ai)).

**Mode d’enregistrement** (la flèche à côté d’**Enregistrer**, ou la fin de la barre d’état) : **Taille, en pixels** (**Taille réelle**, 75 %, 50 %, 25 % ou n’importe quelle taille, jusqu’à 8 192 de côté), **Type de fichier** (**PNG** conserve chaque pixel et les parties transparentes ; **JPEG** convient aux photos et produit de petits fichiers, ses parties transparentes devenant blanches ; **WebP** produit de petits fichiers et conserve les parties transparentes) et **Qualité** pour JPEG et WebP.

Les calques sont fusionnés en une seule image lors de l’enregistrement ; l’éditeur les garde jusqu’à sa fermeture. **Fichier → Exporter en** télécharge l’image sur cet appareil en fichier PNG, JPEG ou WebP à la place. Ctrl+S enregistre ; Ctrl+Z et Ctrl+Maj+Z annulent et rétablissent (jusqu’à 60 étapes, moins avec une très grande image) ; **Modifier → Raccourcis clavier** (Ctrl+/) liste toutes les touches.

Une image de plus de 8 192 pixels de côté ou de 40 millions en tout (16 millions sur un écran tactile) est modifiée en plus petit, et l’éditeur le signale.

### L’éditeur vidéo

L’éditeur vidéo est organisé comme celui de DaVinci Resolve ou de Premiere : une barre de menus (**Fichier**, **Modifier**, **Clip**, **Chronologie**, **Affichage**, **Aide**, chaque commande avec ses touches, et **Rechercher dans les menus**), les espaces de travail **Modifier**, **Couleur**, **Audio** et **Exporter** (Alt+1 à Alt+4), puis **Annuler**, **Rétablir**, **Enregistrer une copie** et **Enregistrer** ; une ligne d’état en bas indique la taille de la vidéo, le nombre d’images par seconde, la durée et les clips.

![L’éditeur vidéo : les médias à gauche, le lecteur au milieu, l’inspecteur à droite et la chronologie avec ses pistes en dessous](images/library-video-editor.webp)

Faites glisser les lignes entre les panneaux pour les redimensionner : l’éditeur garde leurs tailles pour la prochaine fois. Tout s’affiche tel que ce sera rendu : la couleur exactement, le reste d’aussi près que possible pour un navigateur.

**Modifier** comporte quatre panneaux :

- **Médias** (en haut à gauche) : les vidéos, images et sons de ce montage, chacun avec sa durée. **Ajouter** permet d’en apporter d’autres **Depuis cet appareil…**, **Depuis ce que vous avez conservé…** ou **Depuis Fichiers…** ; **Enregistrer** enregistre une voix off avec le microphone (elle est placée sur la piste A3, à la tête de lecture).
  - Faites glisser un élément sur une piste de la chronologie, ou double-cliquez dessus pour le placer à la fin des clips (un son : sous la vidéo, comme musique).
  - Les fichiers de votre bureau peuvent être déposés sur le panneau (ils y sont ajoutés) ou sur une piste de la chronologie (ils sont ajoutés et placés là où vous les déposez : une vidéo ou une image sur V1 entre les clips, sur V2 ou V3 en incrustation, un son sur A2 ou A3) ;
  - un fichier de sous-titres (.srt ou .vtt) déposé là devient des sous-titres.
- **Le lecteur** : la vidéo à la tête de lecture.
  - En dessous : lecture et pause (Espace), une image en arrière ou en avant (← et →, avec Shift une seconde), le début et la fin (Home, End), le timecode, **Marquer In** et **Marquer Out** (I et O), **Zones de sécurité**, **Grille des tiers**, et **Ajuster** ou **100%**.
  - J, K et L lisent en arrière, arrêtent et lisent en avant, plus vite à chaque pression. Le texte sélectionné ou une incrustation peuvent y être déplacés, et redimensionnés par la poignée ronde à leur coin (autour de leur milieu).
  - Pendant le glissement, des lignes roses montrent où un bord ou le milieu s’aligne sur ceux de l’image, de la zone de sécurité ou d’un autre élément (l’élément s’y aimante), la distance aux éléments voisins, et une pastille indique la taille pendant le redimensionnement ;
  - maintenez **Shift** pour garder un déplacement droit, **Alt** (⌘ sur Mac) pour ne rien aimanter, et **Ctrl** (⌥ sur Mac) pour faire glisser une copie.
- **Inspecteur** (à droite) : ce qui peut être réglé pour la sélection, en sections repliables (décrites plus bas) ; sans sélection, la vidéo entière : sa **Forme** (**Celui du premier clip**, 16:9, 9:16, 1:1 ou 4:5), ses fondus depuis et vers le noir, **Ajouter du texte à la tête de lecture** et **Créer des sous-titres à partir de la parole**.
- **La chronologie**, en bas : une règle de timecode (le point d’entrée et le point de sortie grisés, les marqueurs signalés ; faites glisser le long de la règle pour déplacer la tête de lecture), puis les pistes : **T1** texte et sous-titres, **V3** et **V2** incrustations (V3 s’affiche au-dessus de V2), **V1** les clips les uns après les autres, **A1** leur propre son avec sa forme, **A2** la musique et **A3** la voix off.
  - L’en-tête de chaque piste l’affiche ou la masque (ou la coupe, **M**, et l’écoute seule, **S**, pour le son), la verrouille (rien sur une piste verrouillée n’est déplacé, coupé, supprimé, collé ni déposé) et l’agrandit.
  - La piste principale (V1) n’a pas de trous : supprimer ou rogner un clip fait remonter ceux qui suivent.

Les outils, au-dessus de la chronologie : **Sélectionner** (A, ou V) sélectionne, déplace (un clip vers un autre endroit de V1, tout le reste dans le temps ; un élément déplacé s’aligne sur son début ou sur sa fin, selon ce qui est le plus proche) et rogne par les extrémités ;

- **Lame** (B) coupe ce que vous cliquez à l’endroit du clic.
- **Rogner** (T) déplace la coupe entre deux clips (l’un s’allonge quand l’autre raccourcit).
- **Main** (H) déplace la vue. **Magnétisme** (N) attire vers la tête de lecture, les extrémités des éléments, les marqueurs, le point d’entrée et le point de sortie. Zoomez avec le curseur, + et −, Ctrl et la molette, ou **Ajuster le zoom** (Shift+Z).

S divise la sélection à la tête de lecture (sans sélection, le clip qui s’y trouve) ; **Q** et **W** (**Rogner le début à la tête de lecture**, **Rogner la fin à la tête de lecture**) suppriment ce qui précède ou suit la tête de lecture dans la sélection, et sur V1 les clips suivants se rapprochent ; **↑** et **↓** amènent la tête de lecture à la coupe précédente ou suivante (le début, chaque coupe entre clips, la fin).

Suppr supprime la sélection, et Shift+Suppr la supprime et fait remonter ce qui suit (**Supprimer et combler**). M ajoute un marqueur (cliquez sur un marqueur pour y aller ; clic droit dessus pour **Aller au marqueur**, **Marquer In ici**, **Marquer Out ici** et **Supprimer le marqueur**).

**Sélectionnez plusieurs éléments** avec Shift ou Ctrl (⌘ sur Mac) et un clic (sur un son, Ctrl et un clic : Shift et un glissement sélectionnent une partie du son), ou faites glisser un cadre sur un espace vide de la chronologie pour sélectionner ce qu’il croise (avec Shift ou Ctrl, pour l’ajouter à la sélection) ;

- **Tout sélectionner** (Ctrl+A) sélectionne chaque clip, incrustation, texte et son, et Échap ne sélectionne rien. Ensuite, faites glisser l’un d’eux et ils se déplacent ensemble (les clips en bloc sur V1, les incrustations, textes et sons ensemble dans le temps, alignés comme un seul), S coupe ceux sur lesquels se trouve la tête de lecture, Suppr les supprime tous, Shift+Suppr les supprime et comble, et chaque action compte pour une étape d’**Annuler**.

**Couper**, **Copier**, **Coller** et **Dupliquer** (menu **Modifier**, ou clic droit ; Ctrl+X, Ctrl+C, Ctrl+V et Ctrl+D) agissent sur la sélection. **Coller** place les clips à la coupe la plus proche de la tête de lecture, et les incrustations, textes et sons à partir de la tête de lecture, sur la piste de l’incrustation ou du son sélectionné, sinon sur la piste d’origine ; **Dupliquer** place la copie juste après la sélection.

**Coller les attributs** (Ctrl+Alt+V) applique aux clips sélectionnés l’aspect d’un clip copié (ajusté ou en remplissage, pivoté, en miroir, stabilisé), sa vitesse, sa couleur, son volume, ses canaux, ses corrections sonores et ses fondus ; de même pour la position, la taille, la transparence et les fondus d’une incrustation, la taille et le style du texte, et le niveau et les fondus d’un son. Sa propre partie, sa position dans le temps et son texte restent inchangés.

Un clic droit sur un clip donne accès aux commandes du presse-papiers, **Diviser à la tête de lecture**, **Rogner le début à la tête de lecture**, **Rogner la fin à la tête de lecture**, **Supprimer**, **Supprimer et combler**, sa vitesse, **La lire à l’envers**, **Figer cette image**, **Stabiliser**, **Dissocier le son**, **Modifier le son…**, **Remplir le cadre** et **Couleur…** ; la touche Menu ou Shift+F10 l’ouvre pour la sélection. **Aide → Raccourcis clavier** (Ctrl+/ ou ?) liste toutes les touches.

### Clips, transitions, incrustations et texte

Lorsque vous exportez des coupes et des transitions ensemble, chaque transition utilise la cadence de l’export, même après des coupes ou transitions précédentes. Cela évite que les transitions suivantes interrompent l’export.

Un clip sélectionné s’affiche dans l’inspecteur :

- sa partie (**Dans** et **Sortie**, dans sa propre vidéo ; ou faites glisser ses extrémités), sa **Vitesse** (0,25× à 4×), si **Son son garde sa hauteur**, **La lire à l’envers** (gardé entièrement en mémoire : au plus environ 13 secondes en 1080p), **Stabiliser** et **Maintenir cette image pendant 2 secondes** (le clip est divisé à la tête de lecture avec l’image maintenue entre les deux).
  - une image a sa **Longueur** et un **Zoom et panoramique** (**Image fixe**, **Zoom avant**, **Zoom arrière**, **Panoramique vers la gauche**, **Panoramique vers la droite**, **Panoramique vers le haut**, **Panoramique vers le bas**, et **Jusqu’où**) ;
- **Image** : **Ajusté** (tout s’affiche, avec des bandes là où sa forme diffère de celle de la vidéo) ou **Remplissage** (ses bords sont coupés), **Recadrer** selon une forme (**Tous**, 16:9, 9:16, 1:1, 4:5), **Recadrer dans le lecteur** pour déplacer le cadre, pivoté et en miroir, **Image complète**.
- **Couleur** : **Exposition**, **Contraste**, **Saturation** et **Température**, et la **Page couleur** pour le reste.
- **Son** :
  - **Sans son**, ses **Canaux** (**Stéréo**, **Gauche seulement**, **Droite seulement**, **Gauche des deux côtés**, **Droite des deux côtés**, **Mixer en mono**, **Inverser gauche et droite** : un micro-cravate enregistré sur un seul canal s’entend des deux côtés avec **Gauche des deux côtés**), son **Volume** en dB (jusqu’à +12)
  - **Fondu en entrée** et **Fondu en sortie**, sa ligne de volume (**L’aplatir**), les parties rendues muettes (**Le réécouter**), **Nettoyer la voix**, **Égaliser le volume** et **Normaliser** (son moment le plus fort ramené à -1 dB)
  - **Son son** (le sien, ou l’un des sons du montage à sa place, avec le même minutage)
  - **Modifier le son…** (il s’ouvre dans l’[éditeur de son](#the-sound-editor), pour les effets, une vue spectrale et des coupes selon les mots ; sa longueur est conservée, et ce que vous enregistrez là est lu à sa place) et **Dissocier le son** (sur A3, pour le déplacer, le rogner et le couper seul, pour une coupe en J ou en L ; **Le relier de nouveau à son clip** le remet en place)
- **Vers le clip suivant** : une coupe, ou une transition (**Fondu enchaîné**, **Fondu par le noir**, **Fondu par le blanc**, volets et glissements vers la gauche, la droite, le haut et le bas, **Ouverture en cercle**, **Fermeture en cercle**, **Zoom avant**) et sa **Longueur**.
  - Une transition chevauche les clips qu’elle relie (la vidéo raccourcit de sa longueur), au maximum la moitié du plus court. Un + sur une coupe de V1 (ou Ctrl+T, à la coupe la plus proche de la tête de lecture) ajoute un fondu enchaîné ; cliquez sur une transition pour la modifier.

Chaque son affiche sa forme sur la chronologie : celui d’un clip sur A1, la musique sur A2, une voix off ou un son dissocié sur A3. Faites glisser ses extrémités pour le rogner, coupez-le avec **Lame** (le son d’un clip avec son clip : dissociez-le pour le couper seul), et **Supprimer** ou **Supprimer et combler** (sur A1, Suppr retire le son du clip et garde son image).

Les petites poignées à ses coins supérieurs règlent ses fondus en entrée et en sortie, dessinés comme des rampes sur sa forme ; deux sons qui se chevauchent sur une piste s’enchaînent en fondu sur le chevauchement. La ligne qui le traverse est son volume : cliquez dessus pour ajouter un point, faites glisser une partie vers le haut ou le bas (ou un point n’importe où), double-cliquez sur un point pour l’enlever.

Shift et un glissement sur un son sélectionnent une partie de celui-ci, que Suppr rend muette, son image conservée ; **Silence du point d’entrée au point de sortie** dans son menu du clic droit fait de même entre le point d’entrée et le point de sortie (dans le menu **Chronologie**, pour le son de tous les clips). Un badge indique ses canaux (« L », « R », « LL »…).

Son menu du clic droit contient aussi les canaux, **Nettoyer la voix**, **Égaliser le volume**, **Normaliser**, **Aplatir la ligne de volume**, **Dissocier le son** ou **Le relier de nouveau à son clip**, et **Modifier le son…**. Vous entendez les canaux, les fondus, la ligne de volume et les parties muettes pendant la lecture ; le nettoyage et l’égalisation, dans la vidéo enregistrée.

Une incrustation (une image ou une vidéo sur V2 ou V3 : un logo, un filigrane, une vidéo dans un coin) a **X**, **Y** et **Largeur**, **Opacité**, son **Début** et sa **Longueur**, sa piste, des positions (**En haut à gauche**, **En haut à droite**, **Milieu**, **En bas à gauche**, **En bas à droite**, **Image entière**), **Écran vert** (**Retirer une couleur** : la couleur, **À quel point une couleur est proche** et **Bords adoucis**) et **Fondus**.

Le texte a ce qu’il dit, son **Style** (taille, couleur, **Rien derrière**, **Boîte sombre** ou **Boîte claire**, **Un contour autour des lettres**, **Gras**) et **Où et quand**.

**Créer des sous-titres à partir de la parole** (dans l’inspecteur sans sélection, ou le menu **Clip**) écoute le son des clips et la voix off avec la reconnaissance vocale de [Paramètres → Voix](/settings?s=voice) sur cet ordinateur (whisper.cpp), et place chaque ligne sur T1 comme un sous-titre que vous pouvez modifier, déplacer et caler.

Un sous-titre sélectionné affiche **Sous-titres** : un style pour tous (**Classique**, **Jaune vif**, **Contour blanc**, **Grand, au centre**, **Sombre sur clair**), **Enregistrer en .srt**, **Enregistrer en .vtt**, **Importer depuis un fichier…** et **Les supprimer**.

**Importer des sous-titres (.srt, .vtt)…** (le menu **Fichier**, l’inspecteur sans sélection, ou un fichier de sous-titres déposé sur le panneau des médias ou sur la chronologie) place les répliques d’un fichier de sous-titres sur T1 comme sous-titres, dans le style de ceux déjà présents. Recréer des sous-titres, ou en importer, remplace ceux de T1, y compris ceux que vous avez modifiés ; l’éditeur demande donc d’abord confirmation (**Annuler** les ramène).

### Couleur, son et export

**Couleur** fonctionne comme la page Color de Resolve, en plus simple. Choisissez le clip dans la bande en haut (ou sur la timeline). **Avant et après** divise le visualiseur par une ligne à faire glisser ; **Utiliser sur tous les clips** copie la couleur du clip sur tous les autres ; **Réinitialiser la couleur** la retire. Sous le visualiseur :

- **Roues** : **Lift (ombres)**, **Gamma (tons moyens)**, **Gain (hautes lumières)** et **Offset (tout)** : faites glisser le point vers une couleur (avec Maj, plus finement ; double-clic pour le recentrer), puis réglez son **Niveau**.
- **Primaires** : **Exposition**, **Température**, **Teinte**, **Contraste**, **Luminosité**, **Points forts**, **Ombres**, **Saturation** et **Éclat**.
- **Courbes** : **Tout**, **Rouge**, **Vert** et **Bleu** : cliquez pour ajouter un point, faites-le glisser, double-cliquez pour le retirer.
- **Styles**, chacun affiché sur l’image propre du clip (**Cinéma (bleu-vert et orange)**, **Chaud**, **Froid**, **Noir et blanc**, **Vintage**, **Bleach bypass**, **Pellicule délavée**, **Vif**, **Noir**, **Heure dorée**, **Mat**, **Nuit américaine**), avec leur **Intensité**.
- **Effets** : **Vignettage**, **Netteté**, **Réduction du bruit** et **Grain de pellicule**.

Les **Scopes** à droite analysent l’image du visualiseur : **Forme d’onde** (la luminosité sur toute l’image), **Vectorscope** (ses couleurs, avec la ligne sur laquelle tombent les teintes de peau) et **Histogramme**.

**Audio** comporte une table de mixage : pour **A1** (le son des clips), **A2** (la musique) et **A3** (la voix off), un indicateur de niveau pendant la lecture, un curseur de volume, son panoramique, **M** (muet) et **S** (solo), ainsi que l’indicateur de l’ensemble (**Mixage**).

**Corrections rapides** pour toute la vidéo : **Nettoyer les voix** (bruit et grondement retirés du son des clips et de la voix off), **Égaliser le volume** (**Web**, pour YouTube et les téléphones, ou **Diffusion**), **Baisser la musique pendant les paroles** et **Fondu d’entrée et de sortie de la musique**. Les corrections s’entendent dans la vidéo enregistrée. **Modifier le son…** ouvre le son du clip ou du son sélectionné dans l’éditeur de son.

**Exporter** propose :

- Des réglages prêts à l’emploi : **YouTube 1080p**, **YouTube 4K**, **Reels, TikTok et Shorts**, **Publication carrée** et **Post portrait (4:5)**. Chacun définit la forme et la taille.
- Le **Type de fichier** (MP4, MOV, WebM ou GIF) et le **Codec** (H.264 se lit partout ; H.265 et AV1, là où le ffmpeg de cet ordinateur les propose, donnent des fichiers plus petits que tous les lecteurs ne savent pas lire).
- **Réalisé sur** : **La carte graphique quand c’est possible**, en indiquant laquelle a été trouvée, ou **Le processeur**.
- La **Taille** (plus grande que les clips si vous le choisissez), **Images par seconde**, **Qualité** (**Fichier plus petit**, **Standard**, **Élevé**) et **Ce qui est produit** (**Tout**, ou **De l’entrée à la sortie**).

**Enregistrer** et **Enregistrer une copie** placent le fichier à l’endroit indiqué par l’éditeur juste en dessous ; pendant la création, une barre indique l’avancement et le temps restant, avec **Arrêter** (rien n’est enregistré). Ensuite, l’éditeur indique comment la vidéo a été réalisée (« Réalisé sur la carte graphique (NVIDIA NVENC) » ou « sur le processeur »).

Si la carte graphique échoue, le processeur refait aussitôt la vidéo, et la carte n’est plus utilisée jusqu’au prochain démarrage de l’app. Le fait d’utiliser ou non la carte graphique se règle dans [Paramètres → Images, vidéo et audio → Utiliser la carte graphique pour les vidéos](/settings?s=images&find=Use%20the%20graphics%20card%20for%20videos).

**Fichier** propose aussi **Capturer cette image**, **Enregistrer en GIF** (jusqu’à 60 secondes, sans son), **Utiliser cette image comme image fixe** (la vidéo d’une diapositive), **Importer des sous-titres (.srt, .vtt)…**, **Enregistrer les sous-titres en .srt** et **Enregistrer les sous-titres en .vtt** ; **Modifier** contient **Revenir à l’original**. Une image ou un GIF est placé à côté du fichier, ou bien conservé. Une vidéo montée peut durer jusqu’à une heure.

Sur un téléphone, l’éditeur affiche le visualiseur et la piste principale, et **Ajouter**, **Modifier**, **Couleur**, **Audio** et **Exporter** s’ouvrent chacun comme une feuille depuis le bas ; les menus tiennent en un seul bouton en haut, et les boutons **Diviser**, **Supprimer** (**Plus** contient **Supprimer et combler**), **Mots**, **Transition** et **Plus** (**Couper**, **Copier**, **Coller**, **Coller les attributs**, **Dupliquer**, les rognages et d’autres) de la feuille **Modifier** font ce que font les touches.

L’éditeur vidéo a besoin de ffmpeg sur l’ordinateur où l’app s’exécute : le sien, ou celui qu’apportent les [outils d’image](#the-picture-tools-on-this-computer). Sans ffmpeg, il affiche « Video editing needs ffmpeg », avec **Ouvrez Paramètres → Images, vidéo et audio**. Il ouvre les vidéos MP4, MOV, M4V et WebM, et accepte les images PNG, JPEG, WebP et GIF ainsi que les sons MP3, WAV, M4A, OGG, OPUS et FLAC.

### L’éditeur de sons

L’éditeur de sons est organisé comme les éditeurs de sons tels qu’Audition et Audacity. En haut, les menus (**Fichier**, **Modifier**, **Effets**, **Générer**, **Affichage**, **Aide**, chaque commande avec son raccourci), puis **Annuler**, **Rétablir**, **Enregistrer une copie** et **Enregistrer** (sa flèche ouvre **Mode d’enregistrement**).

Dessous, le transport : **Au début**, lecture et pause (Espace ; Maj+Espace lit la partie sélectionnée), **Arrêter** (retour à l’endroit où la lecture a commencé), **Enregistrer** (R), **Boucle** (Q), **À la fin**, le temps où se trouve la tête de lecture, la partie sélectionnée (**Début**, **Fin** et **Longueur** : saisissez un temps, ou faites glisser le mot pour le modifier), **Magnétisme** (sur les clips, les repères, la tête de lecture et la grille temporelle), le zoom, et le vumètre (le pic de chaque côté, maintenu un instant, et le volume sonore en LUFS).

En bas, une ligne indique la fréquence d’échantillonnage, mono ou stéréo, la durée et le mode d’enregistrement.

**Les pistes.** Chaque piste est une ligne avec un en-tête : son nom (double-cliquez pour le renommer), **M** (couper le son), **S** (solo : seules les pistes en solo sont audibles), le bouton rond **Enregistrer sur cette piste**, le commutateur entre forme d’onde et spectrogramme, son volume et son panoramique (faites glisser le mot, ou saisissez une valeur), et son menu (**Spectrogramme**, **Renommer**, **Supprimer la piste**). Une piste contient des clips, des parties de sons placées les unes après les autres ; les deux canaux d’un son stéréo s’affichent. Dans une ligne :

- faites glisser sur la forme d’onde pour sélectionner une partie (sur plusieurs lignes pour la sélectionner sur plusieurs pistes ; Maj+clic l’étend ; double-cliquez sur un clip pour le sélectionner en entier ; Ctrl+A sélectionne tout) ; les bords de la sélection se placent sur le passage par zéro le plus proche.
- cliquez pour y déplacer la tête de lecture (ou cliquez ou faites glisser sur la règle).
- faites glisser la barre de nom d’un clip pour le déplacer, ou vers une autre piste ; faites glisser ses extrémités pour le rogner ; faites glisser les petites poignées à ses coins supérieurs pour le faire apparaître et disparaître en fondu ; maintenez Ctrl (⌥ sur un Mac) en faisant glisser un clip pour en glisser une copie, et Alt (⌘ sur un Mac) pour le faire glisser sans magnétisme.
- faites un clic droit sur un clip, la partie sélectionnée, un endroit vide, la règle ou un repère pour ouvrir son menu (un appui long sur un téléphone).
- cliquez sur la ligne fine au-dessus du clip sélectionné pour ajouter un point à sa ligne de volume, et faites glisser un point pour le modifier.
- Ctrl et la molette zooment autour du pointeur, la molette latérale (ou avec Maj) fait défiler, et le bord inférieur d’une ligne en règle la hauteur.
  - **Affichage** propose **Zoom avant** (+), **Zoom arrière** (-), **Zoomer sur la partie sélectionnée** (Ctrl+E), **Ajuster le zoom** (Ctrl+F), **Formes d’onde plus hautes** (Alt+=) et **Formes d’onde plus basses** (Alt+-), **Pistes plus hautes** et **Pistes plus basses**, **Spectrogramme**, **Afficher les mots**, **Magnétisme**, **Aimanter aux passages par zéro**
    - **Grille** (**Désactivé**, **Secondes**, ou **Battements à un tempo** : ses lignes s’affichent sur les pistes et les éléments s’y aimantent), **Garder les pistes synchronisées** et **Boucle** (Q)
- **M** place un repère à la tête de lecture, sur la règle : cliquez dessus pour y aller, faites-le glisser, double-cliquez pour le renommer.

**Modifier** :

- **Couper** (Ctrl+X), **Copier** (Ctrl+C), **Coller** (Ctrl+V : à la tête de lecture, ou à la place de la partie sélectionnée ; cela colle aussi ce que vous avez copié dans l’éditeur d’un autre son)
- **Supprimer** (Suppr : ce qui suit recule pour combler le vide ; sans sélection, cela supprime le clip sélectionné)
- **Supprimer et combler** (Maj+Suppr : le temps disparaît de toutes les pistes et les repères reculent avec lui)
- **Silence** (Ctrl+L : le passage devient silencieux, rien ne bouge), **Dupliquer** (Ctrl+D), **Diviser à la tête de lecture** (S ou Ctrl+I)
- **Rogner sur la partie sélectionnée** (Ctrl+T), **Insérer du silence…**, **Tout sélectionner**
- **Tout désélectionner** (Échap), **Ajouter un marqueur**, **Repère ou bord de clip précédent** ([) et **Repère ou bord de clip suivant** (])
- **Supprimer les repères** et **Ajouter une piste**.

Une modification s’applique aux pistes de la partie sélectionnée, sinon à la piste sélectionnée, sinon à toutes. **Effets → Changer la vitesse…** lit une partie plus vite ou plus lentement en conservant sa hauteur, et **Effets → Raccourcir les pauses…** trouve sur la piste sélectionnée toutes les pauses plus longues que la durée indiquée et n’en garde qu’un peu.

**Menus du clic droit.** Faites un clic droit (sur un téléphone, appuyez longuement ; au clavier, la touche de menu ou Maj+F10) sur : un clip, pour **Couper**, **Copier**, **Coller après**, **Diviser à la tête de lecture**, **Dupliquer**, **Supprimer**, **Supprimer et combler**, **Fondu en entrée** et **Fondu en sortie** (chacun avec quelques durées), **Fondus doux**, **Réinitialiser la ligne de volume** et **Propriétés…**.

La partie sélectionnée, pour **Couper**, **Copier**, **Coller**, **Supprimer**, **Supprimer et combler**, **Silence**, **Rogner sur la partie sélectionnée**, **Effets appliqués** (la liste du menu **Effets**), **Zoomer sur la partie sélectionnée** et **Le mettre en boucle** ; un endroit vide d’une ligne, pour **Coller ici**, **Ajouter un marqueur ici** et **Ajouter une piste** ; la règle, pour **Ajouter un marqueur** et **Lire à partir d’ici** ; un repère, pour **Renommer** et **Supprimer**.

Un point d’une ligne de volume, pour **Retirer le point**. Ces menus utilisent les mêmes mots et affichent les mêmes touches que les menus du haut.

**Garder les pistes synchronisées.** Quand **Affichage → Garder les pistes synchronisées** est activé (il l’est au départ), une suppression, une coupe ou un collage sur certaines pistes ferme ou ouvre le même temps sur toutes les pistes et déplace les repères avec lui, si bien que ce que vous avez aligné reste aligné, comme le verrouillage de synchronisation d’Audacity. **Supprimer et combler** fait cela que la case soit cochée ou non ; case décochée, **Supprimer** ne comble le vide que sur les pistes sélectionnées.

**La ligne de volume.** Sélectionnez un clip et une ligne fine apparaît sur toute sa longueur. Cliquez sur la ligne pour ajouter un point, faites glisser un point vers le haut ou le bas (silence tout en bas, volume d’origine au milieu, deux fois plus fort tout en haut ; il s’aimante sur le volume d’origine et sur le silence) et le long du clip, et double-cliquez sur un point (ou choisissez **Retirer le point** dans son menu) pour le retirer.

Le clip est plus ou moins fort le long de la ligne, comme vous l’entendez et comme il est enregistré ; les points restent attachés au son quand vous divisez le clip, le rognez ou changez sa vitesse. Les fondus d’un clip sont **Droit** ou **Doux** (**Forme du fondu** dans **Propriétés**, ou **Fondus doux** dans le menu du clip).

**Magnétisme et grille.** Tant que **Magnétisme** est activé, ce que vous faites glisser s’aimante aux bords des clips, à la tête de lecture, aux repères, à la partie sélectionnée et aux lignes de la grille ; maintenez Alt (⌘ sur un Mac) pour faire glisser sans magnétisme.

Tant que **Aimanter aux passages par zéro** est activé (il l’est au départ), les bords d’une partie que vous sélectionnez et **Diviser à la tête de lecture** se placent à l’endroit le plus proche où l’onde passe par zéro, de sorte qu’une coupe ne produit pas de clic.

**Affichage → Grille** trace des lignes toutes les quelques secondes, ou à chaque battement d’un tempo (une ligne plus épaisse pour chaque mesure de quatre ; **Battements à un tempo** demande le tempo, **Tempo de la grille**).

**Clés.** J lit en arrière, L en avant (chaque nouvel appui double la vitesse, jusqu’à quatre fois, comme dans l’éditeur de vidéo) et K arrête ; **Boucle** est passée sur Q. [ et ] sautent au repère ou au bord de clip précédent et suivant. **Aide → Raccourcis clavier** (Ctrl+/ ou ?) liste toutes les touches, y compris celles qui ne figurent dans aucun menu.

**Importer des sons** : **Fichier → Ajouter un son conservé…** ou **Ajouter un son depuis cet appareil…** le place sur sa propre piste à la tête de lecture, avec son propre volume, son panoramique et ses fondus : de la musique sous une voix, un effet sonore à un instant précis.

Vous pouvez aussi déposer des sons, ou des vidéos pour leur son, depuis votre ordinateur sur l’éditeur : déposé sur une piste, un son se place à cet instant sur cette piste (après le clip qui s’y trouve, là où il ne tiendrait pas) ; déposé ailleurs, il obtient une nouvelle piste à la tête de lecture.

**Enregistrer** (R) enregistre depuis le microphone à la tête de lecture pendant que le reste est lu : sur la piste dont le bouton rond est activé (par-dessus ce qui s’y trouve), ou sur une nouvelle piste ; l’enregistrement s’allonge sur sa piste à mesure que vous parlez, et **Enregistrer** de nouveau (ou **Arrêter**) y met fin.

**Effets** : le panneau **Effets** est un rack. **Ajouter** (ou le menu **Effets**) applique un effet à la sélection : à la partie sélectionnée de ses pistes, sinon à la piste sélectionnée, sinon au son entier (toutes les pistes mixées) ; la ligne en haut du panneau indique lequel.

Chaque effet est une carte avec ses réglages (chacun avec sa valeur à saisir, et un double-clic pour le remettre à sa valeur d’origine), ses préréglages, ce sur quoi il s’applique (**Tout**, ou la partie sélectionnée : cliquez pour changer), un interrupteur pour l’activer ou le désactiver, et **Plus** (⋯ : **Monter**, **Descendre**, **Retirer**) ; faites glisser sa poignée pour le déplacer.

Les effets d’une piste passent avant ceux du son entier. Les effets :

- **Volume**, **Fondu en entrée** et **Fondu en sortie** (sur la partie sélectionnée, ou les premières ou dernières secondes ; **Droit** ou **Doux**), **Normaliser** (son pic le plus fort à un niveau donné) et **Volume sonore** (**Podcast (−16 LUFS)**, **Streaming (−14 LUFS)** ou **Diffusion (−23 LUFS)**, ses pics gardés sous −1 dB).
- **Réduction du bruit** (**Doux**, **Moyen** ou **Fort** : souffle, ronflement, ventilateur).
- **Égaliseur** (**Graves**, **Milieu**, **Aigus**, **Coupe-graves**, **Coupe-aigus** ; préréglages **Voix plus claire**, **Téléphone**, **Radio**, **Plus chaud**, **Plus brillant**, **Moins sourd**, **Plus de graves**), **Passe-haut** et **Passe-bas**.
- **Compresseur** (**Doux**, **Voix**, **Fort**, **Musique**, ou son seuil, son rapport, son attaque, sa libération et son gain de compensation) et **Limiteur**.
- **Hauteur** (plus aiguë ou plus grave à la même vitesse), **Inverser**, **Écho**, **Réverbération** (**Petite salle**, **Salle**, **Hall** ou **Cathédrale**) et **En mono**.

Vous les entendez pendant que vous modifiez, tels qu’ils seront, sauf la réduction du bruit, qui ne s’entend qu’une fois le son enregistré ; la normalisation, le volume sonore et le compresseur sont proches du résultat enregistré.

**Propriétés** affiche le clip sélectionné (où il commence, la partie de son son qu’il lit, sa **Vitesse (hauteur conservée)**, **Gain**, **Fondu en entrée** et **Fondu en sortie**, **Forme du fondu**, sa **ligne de volume** avec **Réinitialiser**, **Supprimer le clip**) ou la piste sélectionnée (**Volume**, **Panoramique**, **Couper le son**, **Solo**). **Historique** liste chaque étape : cliquez sur l’une d’elles pour y revenir (et pour avancer de nouveau, tant que vous ne changez rien).

**IA** : **Créer avec l’IA** crée de la **Musique**, **Une voix** (les mots à dire, sa sonorité, sa voix) ou **Un effet sonore**, avec les modèles de [Paramètres → Images, vidéo et audio](/settings?s=images), et le place sur une nouvelle piste à la tête de lecture.

Le modèle et son prix s’affichent avant toute création (« Lyria 3 Pro, environ 0,08 $ »), ainsi que le bouton ; sans clé OpenRouter, l’éditeur en demande une sur place, comme les autres éditeurs.

**Transcrire les paroles** fait lire par la reconnaissance vocale de cet ordinateur ([Reconnaissance vocale sur le serveur](/guide/documents-voice#speech-recognition-on-the-server), avec whisper.cpp) les mots de la piste sélectionnée, gratuitement : ils s’affichent sous sa forme d’onde (cliquez sur un mot pour le sélectionner, Maj+clic pour en sélectionner plusieurs, et Suppr les retire), et **Retirer les mots parasites** supprime d’un coup chaque « euh » et chaque « heu ».

**Enregistrer** crée le son avec ffmpeg, avec une ligne qui indique l’avancement, et **Arrêter**. **Mode d’enregistrement** : le **Type de fichier** (**MP3** se lit partout ; **M4A** est léger et adapté aux appareils Apple et à la vidéo ; **OGG** (Opus) est le plus petit ; **WAV** et **FLAC** conservent chaque échantillon), sa **Qualité** (kilobits par seconde) ou **Bits par échantillon**, **Canaux** (**Tel quel**, **Mono** ou **Stéréo**) et **Fréquence d’échantillonnage**.

Enregistré par-dessus un fichier, il garde son type. L’éditeur ouvre les sons MP3, WAV, M4A, AAC, OGG, Opus, FLAC et WebM, ainsi que le son d’une vidéo MP4, MOV, M4V, WebM ou MKV ; un son long est lu à une qualité allégée pendant que vous le modifiez (le son enregistré est créé à partir du fichier lui-même), et un son modifié peut durer jusqu’à 4 heures.

Il faut ffmpeg sur l’ordinateur où tourne l’app, comme pour l’éditeur de vidéo.

Le son d’une vidéo, ouvert depuis l’éditeur de vidéo, garde la durée de la vidéo : supprimer laisse du silence à l’endroit concerné, coller recouvre ce qui s’y trouve, et rien ne change de vitesse ; **Enregistrer** le remet dans la vidéo.

Sur un téléphone, les pistes occupent tout l’écran sans leurs en-têtes, le transport est en bas avec **Effets**, **Clip**, **Historique** et **IA** dessous (chacun s’ouvre en feuille), et les menus sont regroupés sous un seul bouton ; un appui long fait ce que fait un clic droit.

## Créé avec l’IA à partir d’un type

L’app sait bien créer 254 types d’éléments :

- des diapositives (une analyse SWOT, une frise chronologique, une question de quiz) et des présentations (une présentation pour investisseurs, un cours, une soutenance de thèse) ;
- des documents (une lettre de motivation, un compte rendu de réunion, un dossier de demande de subvention) et des sections de document (un résumé exécutif, un tableau des risques) ;
- des pages (un suivi d’habitudes, une page d’atterrissage, un calculateur de prêt) et des blocs de page (un tableau de tarifs, des questions et réponses) ;
- des feuilles de calcul (un budget, un échéancier de prêt) ;
- des designs (une affiche d’événement, un prospectus de soldes, une miniature YouTube, une carte de visite) ;
- des diagrammes (un organigramme de flux, un processus en couloirs, un organigramme hiérarchique, une carte mentale, une architecture système, un schéma de base de données).

Choisissez un type, précisez de quoi il s’agit si vous le souhaitez, et un agent le crée à partir de l’existant, dans le même style :

- **Diapositives** : **Insérer → Diapositive créée avec l’IA**, en haut du menu **Nouvelle diapositive** de la barre d’outils, ou **Une diapositive créée avec l’IA après elle** dans le menu **Plus** (⋯) d’une diapositive de la liste. Elle se place après la diapositive affichée (ou après celle-ci).
- **Un document** : **Insérer → Section créée avec l’IA**, à l’endroit du curseur.
- **Une page** (dans **Modifier**) : **Ajouter → Ajouter un bloc créé avec l’IA**, à l’endroit indiqué par **Le placer** (**Après lui**, **À l’intérieur** ou **À la fin**).
- **Quelque chose de nouveau** : dans **Nouveau**, les types sous **Décrivez-le, et un agent le crée**, ou **Autres types** pour les voir tous (pour une page, un design, des diapositives, un document, une feuille de calcul ou un diagramme : voir [Créer une page](#make-a-page)).
- **À partir de l’existant** : **Transformer en** dans le menu **Plus** (⋯) de la page ouverte, puis **Diapositives**, **Un document**, **Une page** ou **Un diagramme** (les types qu’elle n’est pas déjà) : un nouvel élément en est tiré, et l’original reste tel quel.

La galerie présente les types sous forme de cartes, avec **Rechercher par nom** et une pastille par groupe (pour les diapositives, par exemple, **Accroches**, **Contenu**, **Nombres**, **Étapes et durée**, **Entreprise**, **Enseignement**, **Images** et **Conclusions**). Choisissez un type pour afficher sa description, indiquez de quoi il s’agit sous **De quoi s’agit-il ? (facultatif)**, puis cliquez sur **La créer**.

Dans une présentation destinée à PowerPoint, les types qui nécessitent le format web (une question de quiz, un sondage, des fiches de révision, un modèle 3D, un élément interactif) sont marqués **Format web** et sont créés au plus près de ce que PowerPoint permet ([Diapositives pour le web ou pour PowerPoint](#slides-for-the-web-or-for-powerpoint)).

Ensuite :

- **Dans un éditeur**, son panneau **Demander** s’ouvre et l’agent démarre aussitôt (vos modifications sont d’abord enregistrées), avec l’agent et le modèle choisis en dernier sur la page de démarrage.
  - Votre demande s’affiche sur une ligne (« Ajouter une diapositive après la diapositive 3 : analyse SWOT — la première année de notre boulangerie »), et l’agent commence par lire comment l’app crée ce type (« Lecture de la méthode pour créer “analyse SWOT” »), puis il la crée sous vos yeux ([Modifier en demandant à un agent](#change-it-by-asking-an-agent)).
- **Depuis Nouveau avec un type, et depuis Transformer en**, une session démarre aussitôt (« Créer des diapositives : présentation pour investisseurs — … », « Transformer “Plan de la boulangerie” en diapositives »), avec l’agent et le modèle choisis en dernier, dans le projet où vous vous trouvez (son dossier et son agent) ou dans un nouveau dossier de tâche, et ce qui est créé est conservé dans ce projet.
- **À côté d’une conversation**, dans le panneau où s’ouvrent les pages et les diapositives, la demande est placée dans la zone de message de cette conversation, pour que vous l’envoyiez.

## Modifier en demandant à un agent

**Demander** en haut d’une page, de diapositives, d’un document, d’une feuille de calcul, d’un document LaTeX, d’un notebook ou d’un diagramme ouvre à côté un panneau (par-dessus sur un téléphone) où un agent le modifie pour vous :

![Un document avec Demander ouvert : une zone pour dire ce qui doit changer, et des exemples pour commencer](images/library-ask.webp)

1. Choisissez ce qui est concerné : pour des diapositives, **Cette diapositive**, **Toutes les diapositives** ou **Ce qui est sélectionné** (les éléments sélectionnés sur la diapositive) ; pour un document, **Le document entier**, **Cette section** (celle où vous êtes), **Les mots sélectionnés** ou **L’image sélectionnée** ;
   - pour une feuille de calcul, **Tout le classeur**, **Cette feuille** ou les cellules sélectionnées ; pour un document LaTeX, **Le document entier**, **Ce fichier**, **Cette section** ou les lignes sélectionnées ; pour un notebook, **Tout le notebook** ou la cellule sélectionnée (**Cellule 3**) ;
   - pour un diagramme, **Tout le diagramme**, **Cette page** ou les formes et connecteurs sélectionnés ; pour une page, **La page entière** ou **La partie sélectionnée** (après **Demander à l’agent** sur une partie dans **Modifier**).
2. Dites ce qui doit changer (« raccourcis les titres », « ajoute une diapositive avec un graphique de ces chiffres », « rends cette section plus chaleureuse », « ajoute une ligne de total sous les nombres », « corrige les erreurs pour que la compilation fonctionne ») et envoyez. Les modifications non enregistrées sont d’abord enregistrées, afin que l’agent travaille dessus.
3. L’agent démarre avec l’agent et le modèle choisis en dernier sur la page de démarrage ; le panneau montre son travail et sa réponse, et ce que vous avez ouvert affiche ses modifications à mesure qu’il les écrit, avec le curseur de l’agent là où arrivent ses mots ([Suivre l’écriture d’une page](#watch-a-page-as-it-is-written)).
   - Une grosse modification peut arriver par étapes, une section ou quelques diapositives à la fois, chacune s’affichant dès qu’elle est enregistrée. Chaque modification est une version, vous pouvez donc revenir en arrière ([Revenir à une version précédente](#go-back-to-an-earlier-version)).

Précisez votre demande dans la zone de message du panneau ; les boutons situés au-dessus indiquent dans votre message la diapositive ou la partie concernée. **Une nouvelle demande** repart de zéro, et **Ouvrir comme session** ouvre la conversation sur sa propre page (elle reste parmi vos sessions). Sur un téléphone, **Voir la page** replie le panneau pendant que l’agent travaille ; le bouton en bas le fait revenir.

**Interroger l’agent à ce sujet** ouvre le panneau avec ce que vous avez sélectionné : une partie de diapositive, une partie de page dans **Modifier**, des mots ou une image dans un document, des cellules dans une feuille de calcul (dans leur menu contextuel), des lignes dans un document LaTeX (**Demander à l’agent** dans sa barre d’outils), la cellule d’un notebook (**Interroger un agent sur cette cellule** dans ses outils), ou les formes d’un diagramme (**Interroger l’agent à ce sujet** dans leur menu contextuel, ou les étincelles dans sa barre d’outils).

L’agent d’un notebook peut aussi simplement répondre : « que fait la cellule 4 ? ». **Demander à l’agent de les corriger**, sous les erreurs d’un document LaTeX, demande de toutes les corriger.

L’agent à côté de la page sait exactement ce que vous avez sélectionné (une diapositive par son numéro et son titre, une partie et son image, les cellules, les lignes, la cellule d’un notebook) et ce que l’éditeur sait faire.

Outre modifier des mots, des parties et des cellules, un agent fait sur toute la page ce que l’éditeur fait en un clic, chaque action étant une version à part qui s’affiche aussitôt :

- Il anime toutes les diapositives, corrige ce que relève la vérification d’accessibilité, rend une présentation compatible avec PowerPoint ou lui applique un thème, et met à jour les graphiques issus d’une feuille de calcul.
- Il accepte ou refuse les modifications suggérées, trie une feuille ou supprime ses lignes en double, et résume un tableau sur une nouvelle feuille.
- Il déplace les fichiers d’un document LaTeX, efface les résultats d’un notebook, ou remet en page un diagramme et donne le même style à ses formes ([Faire faire à un agent ce que fait un éditeur](/guide/ask-agents#have-an-agent-do-what-an-editor-does)).

Il crée, modifie et retouche l’image sélectionnée avec ses propres outils d’image, et la remet à sa place.

## Résoudre les commentaires avec l’IA

Les commentaires permettent de demander des modifications exactement là où elles sont nécessaires. Sélectionnez des mots et commentez-les au fil de la lecture (dans un document, un document LaTeX, des diapositives, une feuille de calcul ou une page), puis laissez un agent les traiter, sans rien taper :

- **Résoudre avec l’IA**, l’étincelle sur un commentaire, envoie ce commentaire à un agent.
- **Résoudre 3 commentaires avec l’IA**, en haut des commentaires, envoie tous ceux qui sont ouverts : dans un document LaTeX ceux de tous les fichiers, dans une feuille de calcul ceux de la feuille.
- **Demander à l’IA**, à côté de **Commenter** quand vous écrivez un nouveau commentaire (ou Ctrl+Maj+Entrée), le conserve et l’envoie aussitôt.

L’agent fait la modification demandée par chaque commentaire et, en enregistrant, répond au commentaire en une phrase qui dit ce qu’il a changé, puis le résout ; sa réponse apparaît sous **Agent** parmi les commentaires résolus. Un commentaire qui pose seulement une question reçoit une réponse et reste ouvert pour que vous le lisiez, de même que celui qu’il ne peut pas traiter, avec la raison.

Pendant son travail, chaque commentaire concerné indique « L’IA travaille dessus », le haut des commentaires indique combien il y en a, et vous voyez arriver ses modifications ([Suivre l’écriture d’une page](#watch-a-page-as-it-is-written)).

Tout passe par le panneau **Demander** ([Modifier en demandant à un agent](#change-it-by-asking-an-agent)), avec l’agent et le modèle choisis en dernier sur la page de démarrage, et vos modifications non enregistrées sont d’abord enregistrées.

Quand une conversation est ouverte dans le panneau, la demande se poursuit dedans (après son tour, si l’agent est en train de travailler), ce qui vous permet d’envoyer les commentaires un par un à mesure que vous les écrivez ; lorsque le panneau recouvrirait la page, il se replie dans le bouton en bas.

À côté d’une conversation, la demande va dans cette conversation ; pour un fichier LaTeX ouvert depuis les [Fichiers](/guide/files-git#edit-word-excel-csv-and-latex-files), elle va dans le panneau **Demander** de cet endroit.

Pour vérifier chaque modification avant qu’elle soit appliquée, faites d’abord suggérer les modifications dans un document ([Suggérer des modifications](#suggest-changes)) : celles de l’agent arrivent alors sous forme de suggestions à accepter ou à refuser. Dans un document LaTeX, activez **Suivi des modifications**. Chaque enregistrement est une version, vous pouvez donc toujours revenir en arrière ([Revenir à une version précédente](#go-back-to-an-earlier-version)).

## Renommer une page

Cliquez sur le titre de la page en haut, ou utilisez **Plus** (⋯) → **Modifier le titre et la description** dans la page ouverte, ou **Renommer** dans le menu **Plus** (⋯) de sa vignette dans la **Vue d’ensemble** du projet. Saisissez le nouveau nom (120 caractères au plus), modifiez sa description si vous le souhaitez (voir [Descriptions](#descriptions)), puis cliquez sur **Enregistrer**. Le nom de la page est aussi celui qu’elle porte quand vous l’ajoutez à l’écran d’accueil d’un téléphone.

## Verrouiller une page, et les pages qui y renvoient

**Plus** (⋯) → **Verrouiller la page** l’empêche de changer par accident : elle s’ouvre uniquement pour être utilisée (sans **Modifier** ni **Code**), un bandeau indique qu’elle est verrouillée, et personne ne crée de nouvelle version, agent compris, tant que vous n’avez pas cliqué sur **Déverrouiller** à cet endroit (ou **Plus** → **Déverrouiller la page**). Ses bases de données acceptent toujours des lignes, et ce qu’elle conserve reste tel quel.

**Plus** → **Lié depuis…** liste les pages qui renvoient à celle-ci (avec **@**, ou **Lien vers une page**) : cliquez sur l’une d’elles pour l’ouvrir.

## Revenir à une version précédente

Chaque enregistrement d’une page est une version à part entière : la première (conservée ou créée par vous, ou enregistrée par un agent), chaque modification enregistrée par un agent, chaque modification que vous enregistrez dans l’éditeur, chaque modification enregistrée via l’API ou la CLI, chaque modification faite dans son fichier dans le dossier d’un projet, et chaque ancienne version que vous rétablissez. Rien n’est perdu quand une page change.

1. Ouvrez la page et cliquez sur **Versions**.
2. La liste montre chaque version (`v3`), son titre (**Le dernier** pour la version actuelle), le moment où elle a été créée, son origine (**par l’agent**, **conservées par vous**, **Modifié**, **Enregistré via l’API**, **créée par vous**, **modifié dans son fichier** ou **restaurée**) et sa taille.
3. Cliquez sur une version pour la consulter.
   - Un bandeau au-dessus de la page indique « Une ancienne version, telle qu’elle était il y a 2 jours. Ce que vous y modifiez n’est pas conservé. » L’ancienne version fonctionne avec les données de la page, mais tout ce que vous y changez est abandonné.
   - Un document s’ouvre avec ce qui a changé depuis cette version signalé dans son texte et listé à côté ([Comparer avec une version](#documents)) ; dans une feuille de calcul, **Outils → Comparer avec la version précédente** montre ce que cette version a changé ([Voir ce qui a changé dans une feuille de calcul](#see-what-changed-in-a-spreadsheet)).
4. Cliquez sur **La rétablir** pour qu’elle devienne la version actuelle, ou sur **Revenir à la dernière version** pour la quitter.

Rétablir une version l’ajoute comme nouvelle version au-dessus des autres (« La version 3 est de retour, en tant que version 6 »), de sorte que les versions qui la suivaient sont conservées aussi. Les données de la page ne sont pas touchées.

Lorsqu’un agent enregistre une page plusieurs fois de suite en répondant à un seul message (un document rédigé section par section, par exemple), il ne laisse qu’une version : la dernière, dont la ligne indique combien d’enregistrements elle regroupe (**4 enregistrements**). Une version que vous avez enregistrée ou rétablie n’est jamais remplacée de cette manière, et le message suivant que vous envoyez en commence une nouvelle.

Les enregistrements d’une même période d’édition en direct (un document, une feuille de calcul, des diapositives, un diagramme ou un document LaTeX que plusieurs personnes modifient comme dans [Modifier ensemble, en direct](#edit-together-live)) se regroupent de la même façon en une seule version, dont la ligne indique combien d’enregistrements elle regroupe, pendant 10 minutes au plus. **Enregistrer** (ou Ctrl+S) conserve la version tout de suite, et ce qui suit en commence une nouvelle ; une version que vous avez nommée n’est jamais regroupée avec d’autres.

Une page conserve ses 40 versions les plus récentes. Les plus anciennes disparaissent en premier, y compris lorsque l’ensemble des versions dépasse 24 Mo ; la version actuelle reste toujours. Une version que vous avez nommée (dans un document LaTeX, **Outils → Nommer cette version**) est conservée au-delà des 40 plus récentes, et son nom s’affiche dans la liste.

Une image, une vidéo ou un son conservés gardent chacun l’état qu’ils avaient à chaque fois qu’ils sont remplacés : par vous dans son éditeur, par un agent, via son fichier dans le dossier d’un projet, ou par une personne avec qui vous l’avez [partagé](#share-with-people).

Sur sa page, **Plus** (⋯) → **Versions précédentes** les liste, de la plus récente à la plus ancienne, chacune avec le moment où elle a été remplacée, sa taille et sa durée, et qui l’a créée quand il s’agit d’une personne avec qui vous l’avez partagé.

Cliquez sur l’une d’elles pour la voir en taille réelle, sur le bouton de téléchargement pour enregistrer son fichier, ou sur **Rétablir** pour l’afficher de nouveau : celle qui est affichée actuellement est conservée à son tour parmi les versions précédentes. Chacun garde ses cinq dernières, dans la limite de 2 Go au total ; les plus anciennes disparaissent en premier. Ses commentaires restent à travers ses versions.

## Les données que garde une page

Un petit outil a besoin de se souvenir : les séances que vous avez enregistrées, les cases que vous avez cochées, les entrées de votre budget. Une page conservée stocke ces données avec l’app, sur l’ordinateur où elle tourne, et non dans un seul navigateur. Elle affiche donc les mêmes données où que vous l’ouvriez : sur sa propre page, dans sa carte de la conversation et à sa propre adresse sur votre téléphone.

- La barre du haut de la page indique ce qu’elle garde (`keeps 14 KB`), et sa vignette dans la **Vue d’ensemble** du projet signale qu’elle garde des données.
- Une page peut garder environ 2 Mo au total, jusqu’à 512 Ko par entrée et jusqu’à 1 000 entrées. Au-delà, elle ne peut plus rien enregistrer.
- Les nouvelles versions et les versions restaurées gardent les mêmes données.
- Les agents peuvent lire les données d’une page, pour répondre à des questions à son sujet (« combien de sorties ai-je enregistrées ce mois-ci ? ») ou pour adapter la page à ces données.
- Les lignes d’une [base de données](#databases) sont aussi conservées ici, sous son nom (`n-db:` suivi du nom).
- Une copie publiée d’une page ne garde pas de données (voir [Publier une page](#publish-a-page)).

Pour voir ce que garde une page, ouvrez-la et utilisez **Plus** (⋯) → **Ce qu’elle garde**. Chaque valeur est listée sous son nom, avec sa taille et la date de sa dernière modification ; cliquez sur l’une d’elles pour la lire. Sa corbeille retire cette valeur seule ; **Télécharger** les enregistre toutes dans un fichier `.json`, et **Tout oublier** vide les données de la page (la page elle-même reste). Les deux demandent une confirmation et sont irréversibles.

## Modifier ensemble, en direct

Un document, une feuille de calcul, des diapositives, un diagramme ou un document LaTeX est modifié en même temps par tous ceux qui l’ont ouvert, en direct : vous, les personnes ayant un compte sur votre Hydor ([Donner un compte à d’autres personnes](/guide/app#give-other-people-accounts-of-their-own)) et les personnes qui ont ouvert un lien en **Modifier** (voir [Partager avec des personnes](#share-with-people)). Il n’y a rien à activer.

- **Qui est là** : une barre dans la barre du haut de l’éditeur affiche une marque colorée pour chaque personne qui a le même élément ouvert, avec son nom quand vous la pointez, et indique si la connexion en direct est active (**Synchronisation en direct connectée**, ou **Reconnexion…** pendant qu’elle revient). Si elles sont trop nombreuses pour tenir, la dernière marque compte les autres.
- **Un document LaTeX** est un texte dans lequel tout le monde tape en même temps, comme dans Overleaf : le curseur et les mots sélectionnés de chacun apparaissent dans sa couleur, avec son nom, et ce que l’un tape apparaît chez les autres dans la source au fur et à mesure.
  - Les pages de chacun sont composées pour lui comme avant. Il s’enregistre de la même façon (voir ci-dessous), et **Enregistrer** crée une version comme avant.
- **Un document, une feuille de calcul, des diapositives ou un diagramme** est modifié changement par changement, et non enregistré en bloc : chaque changement apparaît dans les éditeurs des autres au moment où il est fait, et rien n’attend que quelqu’un enregistre.
  - Deux personnes peuvent taper dans le même paragraphe ou la même zone de texte en même temps et chacune garde ce qu’elle a tapé ; quand deux personnes écrivent dans la même cellule d’une feuille de calcul, c’est la dernière saisie qui reste.
  - Le curseur et les mots sélectionnés de chacun (documents), les cellules sélectionnées (feuilles de calcul : son nom sur le cadre, et un point sur l’onglet de la feuille quand la personne est sur une autre feuille), les éléments sélectionnés (diapositives : entourés avec son nom) et les formes sélectionnées (diagrammes : entourées avec son nom) apparaissent dans sa couleur.
- **Annuler et Rétablir** (Ctrl+Z, Ctrl+Shift+Z) ne reprennent que vos propres modifications, jamais celles d’une autre personne.
- **L’enregistrement est automatique.** Une ligne en bas de l’éditeur indique **Enregistré**, **Enregistrement…**, **Hors ligne — les modifications sont conservées ici** ou **Lecture seule**. L’enregistrement a lieu environ 2 secondes après l’arrêt de la saisie (au plus toutes les 10 secondes tant que la saisie continue).
  - Hors ligne, vos modifications attendent dans l’éditeur et partent quand la connexion revient. **Lecture seule** concerne un compte qui ne peut que consulter : l’éditeur suit les autres en direct mais ne peut rien modifier.
  - **Enregistrer** (ou Ctrl+S) conserve la page tout de suite, comme une version à part entière (voir [Revenir à une version précédente](#go-back-to-an-earlier-version)).
- **L’enregistrement d’un agent** (ou celui passé par l’API) pendant que des personnes tapent est fusionné avec ce qu’elles ont tapé : rien de leur travail n’est perdu, et les changements de l’agent apparaissent en direct dans leurs éditeurs.
- Les **fichiers texte** de [Fichiers](/guide/files-git#open-and-edit-a-file) fonctionnent comme LaTeX, avec des curseurs, et les changements d’un agent dans un fichier apparaissent eux aussi en direct. Un fichier sur le disque ne change que lorsque quelqu’un appuie sur **Enregistrer** : il n’y a pas d’enregistrement automatique sur le disque, et les autres le voient alors enregistré, sans avertissement « modifié sur le disque ».

## Partager avec des personnes

Vous pouvez partager un élément que vous gardez seul (un document, des diapositives, une feuille de calcul, un document LaTeX, un notebook, un tableau de bord, une page, un design, une image, une vidéo ou un son) avec les personnes de votre choix, chacune avec son propre lien, ou avec un seul lien pour quiconque l’a, et avec un mot de passe si vous le souhaitez (seuls vous et les comptes administrateurs pouvez créer des liens de partage).

![Le menu Partager d’une présentation : partager avec des personnes, une adresse à part pour un téléphone, et la publication](images/library-share.webp)

Sans votre mot de passe, ces personnes ouvrent cet élément seul et, avec **Lecture seule**, se contentent de le regarder ; avec **Consulter et commenter**, elles le commentent sous leur propre nom ; et avec **Modifier**, elles le modifient. Elles n’accèdent jamais à vos agents, à vos fichiers, à vos paramètres ni à rien d’autre dans l’app.

```mermaid
flowchart TD
  A[Vous voulez que d’autres l’ouvrent] --> B{Qui ?}
  B -- des personnes de votre choix --> C[Partager avec des personnes : un lien à elles pour consulter, commenter ou modifier]
  B -- toute personne ayant un lien --> D[Publier à un lien que d’autres peuvent ouvrir]
  B -- vous, sur votre téléphone --> E[Sa propre adresse, ajoutée à l’écran d’accueil]
```

Pour partager plutôt un projet entier, voir [Partager un projet avec des personnes](/guide/projects#share-a-project-with-people) ; pour partager un fichier ou un dossier, voir [Partager un fichier ou un dossier](/guide/files-git#share-a-file-or-a-folder). Pour donner accès à un compte de votre Hydor au lieu d’un lien, voir [Donner accès à un compte Hydor](#give-a-hydor-account-access).

### Inviter quelqu’un

1. Ouvrez **Partager avec des personnes** : sur une page, un document, des diapositives, une feuille de calcul, un document LaTeX ou un design, cliquez sur **Part** en haut, puis sur **Partager avec des personnes** ; sur une image, une vidéo ou un son, cliquez sur **Part** en haut ; ou choisissez-le dans le menu **Plus** (⋯) de sa vignette dans la **Vue d’ensemble** du projet.
2. Sous **Créer un lien**, choisissez **Personne précise** ou **Toute personne ayant le lien**. Pour une personne précise, saisissez **Son nom** : ses commentaires et ses modifications apparaissent sous ce nom. Un lien pour toute personne qui l’a ne demande pas de nom : celui ou celle qui l’ouvre peut saisir un nom affiché de son choix (**Votre nom affiché**), et toute personne qui n’en saisit pas apparaît comme **Anonyme**.
3. Choisissez ce que la personne peut faire : **Lecture seule**, **Consulter et commenter** ou **Modifier**. Une ligne en dessous explique ce que cela signifie pour ce type d’élément.
4. Choisissez la durée de validité du lien : **Une semaine**, **Un mois** ou **Jusqu’à ce que vous l’arrêtiez**.
5. Pour demander un mot de passe à l’ouverture du lien, saisissez-en un dans **Mot de passe (facultatif)**.
6. Cliquez sur **Créer son lien** (**Créer le lien** pour toute personne ayant le lien). Copiez-le avec le bouton de copie et envoyez-le, ou cliquez sur le bouton du code QR pour l’afficher sous forme de code QR que l’appareil photo d’un téléphone peut lire.
   - Le lien n’est affiché que maintenant : l’app n’en garde qu’une empreinte, elle ne peut donc pas le réafficher. Vous pouvez toujours en créer un nouveau.

Un élément partagé indique sur sa vignette les personnes concernées et la date de sa dernière modification, ainsi que le nombre de personnes à côté de **Partager avec des personnes**. Un agent peut aussi partager un élément, avec votre accord à chaque fois : « Partage le chapitre 3 avec Maria pour qu’elle puisse le commenter, pendant un mois. »

### Ce qu’elles peuvent faire

Leur lien ouvre l’élément seul, dans l’apparence de l’app : son nom en haut, **Télécharger** (ses fichiers : un PDF, un document Word, l’image, la vidéo…) et, à droite, leur propre nom, dont le menu indique ce qu’elles peuvent faire, jusqu’à quand et qui l’a partagé avec elles, avec **Langue** et **Thème** pour leur navigateur.

- **Lecture seule** : elles l’ouvrent, le lisent et le téléchargent, sans rien de plus : pas de commentaires, pas de modification, et un document LaTeX n’est pas composé pour elles. Elles le voient tel qu’il était enregistré à l’ouverture ; l’ouvrir de nouveau affiche la version la plus récente.
- **Commentaires**, avec **Consulter et commenter** ou **Modifier**, sur :
  - les mots d’un document, d’un document LaTeX ou d’une page (elles collent les mots concernés, ou les omettent pour viser l’ensemble)
  - une diapositive (elles la choisissent) et une cellule de feuille de calcul (sa feuille, et la cellule comme B4)
  - un endroit d’une image (elles cliquent dessus : une épingle numérotée), ou un moment d’une vidéo ou d’un son (là où la lecture en est : une marque le long de sa durée).
  - Elles répondent à n’importe quel commentaire et le résolvent ou le rouvrent, mais ne modifient ou ne suppriment que les leurs. Un notebook est partagé en lecture : il ne s’exécute jamais via un lien, et n’accepte pas de commentaires.
  - Un tableau de bord est lui aussi partagé en lecture : ses cartes s’affichent comme pour vous, sans rien à modifier. Les commentaires apparaissent en direct dans les éditeurs des autres au moment où ils sont faits.
- **Modifier** : les documents, feuilles de calcul, diapositives, diagrammes et documents LaTeX s’ouvrent dans les éditeurs propres à l’app (LaTeX seulement là où cet ordinateur le compose dans un environnement isolé, sous Linux), comme avec les [documents modifiables d’un projet](/guide/projects#changes-under-their-name), et toutes les personnes qui en ont un ouvert, vous aussi, le modifient ensemble, en direct, avec une marque pour chacune (voir [Modifier ensemble, en direct](#edit-together-live)).
  - Une page ou un design s’ouvre aussi dans son éditeur : elles modifient ses textes, ses images et sa mise en page, mais jamais son code (ses scripts, et ce qui s’exécute quand on clique sur quelque chose), et une image vient de leur appareil, non d’une adresse web.
  - Une image, une vidéo ou un son comporte **Modifier** en haut, qui ouvre l’[éditeur d’images](#the-picture-editor), l’[éditeur vidéo](#the-video-editor) ou l’[éditeur de son](#the-sound-editor) ; son bouton **Enregistrer** met le nouvel élément à la place de l’ancien.
  - Via un lien, ces éditeurs n’ont ni outils d’IA ni rien de vous à ajouter (seulement ce qu’elles apportent depuis leur appareil), et une vidéo est produite par le processeur de cet ordinateur, jamais par sa carte graphique.

Ce qu’elles modifient est conservé comme une nouvelle version sous leur nom, et vous gardez la précédente : celle d’une page parmi ses **Versions**, celle d’une image, d’une vidéo ou d’un son parmi ses **Versions précédentes** (voir [Revenir à une version précédente](#go-back-to-an-earlier-version)). Un document, une feuille de calcul, des diapositives, un diagramme ou un document LaTeX s’enregistre tout seul pendant qu’elles le modifient en direct, et une période de modification équivaut à une version.

Si une page ou un design a changé pendant qu’elles l’avaient ouvert, une confirmation leur est demandée avant d’enregistrer leur version par-dessus.

### Ce que vous en voyez

Quand quelqu’un commente ou répond, vous recevez une notification (« Maria a commenté : … ») et une ligne dans votre [boîte de réception](/inbox), qui y reste jusqu’à ce que vous ou un agent y répondiez ou que le commentaire soit résolu. Leurs commentaires apparaissent sous leur nom partout où apparaissent les vôtres : dans l’éditeur d’un document, d’une présentation ou d’une feuille de calcul, sur les blocs d’une page, à côté d’une image, d’une vidéo ou d’un son sur sa page.

Les agents les lisent et y répondent comme aux vôtres (« Réponds aux commentaires de Maria sur l’image du bateau »), et ont pour consigne de les prendre comme des demandes concernant cet élément seul, jamais pour faire quoi que ce soit d’autre qu’une personne demanderait.

### Donner accès à un compte Hydor

Si vous avez créé des [comptes pour d’autres personnes](/guide/app#give-other-people-accounts-of-their-own), vous pouvez donner à l’un d’eux cette page, ce document, ces diapositives, cette feuille de calcul, ce document LaTeX ou ce design sans passer par un lien : dans **Partager avec des personnes**, cliquez sur **Comptes Hydor** (à côté de **Liens de partage** ; vous seul, en tant qu’administrateur, le voyez), choisissez un compte sous **Choisir un compte…**, sélectionnez **Affichage**, **Commenter**, **Modifier** ou **Gérer**, puis cliquez sur **Accorder l’accès**.

**Comptes ayant accès** les liste, pour les modifier ou les retirer avec **Révoquer l’accès**. Ces personnes se connectent avec leur propre nom d’utilisateur et leur mot de passe, et le retrouvent dans leur Bibliothèque. Une image, une vidéo ou un son ne peut être partagé que par des liens.

### Modifier ou arrêter le partage

**Partager avec des personnes** liste les personnes avec lesquelles l’élément est partagé, ce qu’elles peuvent faire, jusqu’à quand, et ce qu’elles ont fait en dernier. Un lien pour toute personne ayant le lien affiche **Toute personne ayant le lien**, et un lien avec mot de passe affiche **Protégé par mot de passe**.

Le menu **Plus** (⋯) de chaque personne propose **Lecture seule**, **Consulter et commenter** ou **Modifier**, **Définir le mot de passe** (ou **Changer le mot de passe** et **Supprimer le mot de passe**), la durée de validité de son lien (**Pendant une semaine à partir de maintenant**, **Pendant un mois à partir de maintenant** ou **Jusqu’à ce que vous l’arrêtiez**), **Créer un nouveau lien** (l’ancien cesse aussitôt de fonctionner) et **Arrêter le partage** (son lien cesse aussitôt de fonctionner ; ce qu’elle a écrit reste, sous son nom).

En bas, **Elle voit vos commentaires sous le nom** indique le nom sous lequel vos commentaires apparaissent (« Owner » tant que vous ne le changez pas ; il est le même pour tous les liens).

L’ouverture d’un lien protégé par un mot de passe le demande d’abord (**Mot de passe requis**). Supprimer l’élément arrête aussi ses liens. Un lien expiré, arrêté ou recréé l’indique à l’ouverture, et la personne peut vous en demander un nouveau.

Chaque lien est un long code aléatoire qui ouvre un seul élément pour une seule personne ; un code qui n’ouvre rien compte comme un mauvais mot de passe pour son origine (voir [Accéder à l’app depuis un autre appareil](/guide/devices#reach-the-app-from-another-device)).

## Utiliser une page sur votre téléphone

Chaque page conservée a sa propre adresse. Elle n’ouvre que la page, avec ses données, sur n’importe quel appareil, sans connexion à Hydor : pratique pour un suivi que vous remplissez sur votre téléphone.

1. Ouvrez la page et cliquez sur **Part**.
2. **Sur votre téléphone** affiche l’adresse. Cliquez sur le bouton de copie, ou sur le bouton d’ouverture à côté pour l’essayer.
3. Ouvrez l’adresse sur votre téléphone. Pour l’ajouter à l’écran d’accueil :
    - **iPhone** : ouvrez-la dans Safari, puis **Part** → **Ajouter à l’écran d’accueil**.
    - **Android** : ouvrez-la dans Chrome, puis **⋮** → **Ajouter à l’écran d’accueil**.

Depuis l’écran d’accueil, la page s’ouvre en plein écran, comme une app, sous son propre nom. À sa propre adresse, elle suit le réglage clair ou sombre du téléphone.

Toute personne qui a l’adresse peut ouvrir la page et modifier ce qu’elle garde ; ne la partagez donc qu’avec des personnes à qui vous faites confiance pour cela. Votre téléphone doit aussi pouvoir joindre l’adresse de l’app ([Accéder à l’app depuis un autre appareil](/guide/devices#reach-the-app-from-another-device)).

### Donner une nouvelle adresse à une page

Si une adresse est arrivée où elle ne devrait pas, remplacez-la :

1. Ouvrez la page, cliquez sur **Part**, puis sur **Lui donner une nouvelle adresse (l’ancienne cessera de fonctionner)**.
2. Confirmez **Nouvelle adresse**. L’ancienne adresse cesse aussitôt de fonctionner, y compris sur les écrans d’accueil où elle avait été ajoutée. « La page a une nouvelle adresse » le confirme.

Ajoutez de nouveau la nouvelle adresse à votre écran d’accueil là où vous le souhaitez.

## Supprimer une page

Utilisez **Plus** (⋯) → **Supprimer** sur sa vignette ou dans la page ouverte, puis confirmez. La page disparaît avec toutes ses versions, les données qu’elle conserve et toute copie publiée. Son adresse cesse de fonctionner, et son fichier dans le dossier du projet va dans la Corbeille. Supprimer ce fichier dans **Fichiers** retire seulement la page de son projet.

L’app garde jusqu’à 1 000 pages et présentations. Le HTML d’une page peut atteindre 2 Mo ; le texte des diapositives, 3 Mo, leurs images étant à part (jusqu’à 12 Mo chacune).

## Publier une page

Publier place une page à un lien que d’autres peuvent ouvrir sans le mot de passe de l’app. Utilisez-le pour montrer à quelqu’un un rapport ou un petit outil que vous avez créé.

1. Ouvrez la page, cliquez sur **Part**, puis sur **Publier à un lien que d’autres peuvent ouvrir**.
2. Vérifiez le **Nom** (60 caractères au maximum).
3. Vérifiez sa **Description, là où son lien est partagé** (par défaut, la description de la page) et son **Image de partage** : **La page telle qu’elle apparaît** (son image), **Une de vos images** (depuis cet appareil) ou **Aucun**. Elles s’affichent quand le lien est collé dans une discussion ou une publication (son og:image).
4. Choisissez le type de lien :
    - **Lien privé** : un lien impossible à deviner, que seules les personnes à qui vous le donnez peuvent ouvrir.
    - **Lien public** : un lien lisible construit à partir du nom (comme `/site/trip-plan/`), que tout le monde peut trouver et ouvrir.
5. Cliquez sur **Publier**. La boîte affiche le lien avec des boutons pour le copier et l’ouvrir. Cliquez sur **Terminé**.

Une copie publiée montre la page telle qu’elle est maintenant, et les versions ultérieures s’y affichent aussi. Elle ne conserve pas de données : ce que quelqu’un saisit disparaît au rechargement. Pour utiliser vous-même une page sur votre téléphone, avec ses données, ouvrez-la plutôt à sa propre adresse ([Utiliser une page sur votre téléphone](#use-a-page-on-your-phone)).

Le lien commence par l’adresse à laquelle vous accédez à l’app, donc les gens ne peuvent l’ouvrir que s’ils peuvent atteindre cette adresse. Si seuls vos propres appareils peuvent accéder à l’app (avec Tailscale, par exemple), seuls eux peuvent ouvrir le lien ([Accéder à l’app depuis un autre appareil](/guide/devices#reach-the-app-from-another-device)).

## Publier un site web à partir d’un dossier

Vous pouvez aussi publier un site web que construit un projet, comme une app réalisée avec Vite ou un générateur de site statique : le dossier où s’écrit son build, avec un `index.html` à l’intérieur.

1. Ouvrez [Publié](/published) (depuis la zone de recherche, ou **Voir tous les sites publiés** dans le menu **Part** d’une page) et cliquez sur **Publier un dossier**.
2. Choisissez **Le dossier** : un site construit avec un `index.html` (`dist/`, `build/` ou `out/` après le build).
3. Le **Nom** se remplit à partir du nom du dossier ; modifiez-le si vous le souhaitez.
4. Choisissez **Lien privé** ou **Lien public**, puis cliquez sur **Publier**.

Le site est servi depuis le dossier tel qu’il est sur le disque : un nouveau build apparaît aussitôt, sans republier. Ce qui peut être publié :

- le dossier doit contenir un `index.html`.
- pas votre dossier personnel, le dossier au-dessus, la racine du disque, les données propres à l’app, ni un dossier situé dans un dossier caché (dont le nom commence par un point).
- 5 000 fichiers et 300 Mo au maximum.
- les fichiers et dossiers dont le nom commence par un point (`.env`, `.git`) ne sont jamais servis.

Une adresse à l’intérieur du site sans fichier correspondant et sans extension de fichier (`/site/…/about`) renvoie le `index.html` du site, afin que les apps qui changent de page toutes seules continuent de fonctionner. Si le dossier est déplacé ou supprimé, le lien indique qu’il a disparu : publiez-le de nouveau.

### Ce que peut faire un site publié

Un site publié s’exécute dans un projet cloisonné qui lui est propre, à part de l’app : pas de cookies, rien de la connexion ni des données de l’app, et ce qu’il enregistre dans le navigateur est oublié au rechargement. Il n’a pas de code serveur à lui. Il peut charger des scripts depuis ses propres fichiers et depuis trois hébergeurs publics de scripts (jsDelivr, unpkg et cdnjs), et appeler des services extérieurs en HTTPS. Les liens privés sont tenus à l’écart des moteurs de recherche.

Les sites construits qui chargent leurs fichiers depuis la racine de l’adresse (`/assets/…`) ne les trouvent pas sous le lien du site. Construisez-les avec des chemins relatifs (dans Vite, `base: './'`). Un agent qui demande à publier un tel dossier est averti de le reconstruire d’abord.

## Quand un agent demande à publier

Les agents peuvent aussi publier, mais seulement avec votre accord. Demandez « publie mon site » ou « mets le plan du voyage en ligne », et l’agent affiche une carte dans la conversation :

- **Publier « Trip plan » ?**, avec ce qu’il publierait : la page enregistrée, ou le dossier avec son nombre de fichiers et sa taille.
- **Lien privé** ou **Lien public** à choisir, avec la signification de chacun : « Il s’ouvre dans un bac à sable, à part de cette app ; annulez la publication à tout moment sous Publié. ».
- **Publier** et **Pas maintenant**.

Rien n’est publié tant que vous n’avez pas cliqué sur **Publier**. L’agent reçoit alors un message avec le résultat et le lien. La carte devient **« Trip plan » publié** avec le lien à copier ou à ouvrir, **Non publié : « Trip plan »** si vous avez cliqué sur **Pas maintenant**, ou **« Trip plan » n’a pas été publié** avec la raison en cas d’échec.

Un agent peut avoir jusqu’à cinq demandes de publication en attente dans une même session.

## Voir et annuler ce que vous avez publié

[Publié](/published) liste tout ce qui est publié, du plus récent au plus ancien. Chaque élément indique son nom, **Lien privé** ou **Lien public**, ce qu’il sert (le titre d’une page ou le chemin d’un dossier) et la date de publication, avec le lien à copier ou à ouvrir.

Pour retirer un site :

1. Cliquez sur **Annuler la publication** à côté de lui.
2. Confirmez avec **Annuler la publication**. « Son lien cesse de fonctionner immédiatement. » « Publication annulée » le confirme.

Vous pouvez le publier de nouveau plus tard ; un lien privé est alors un nouveau lien. Supprimer une page conservée annule aussi sa publication. Jusqu’à 200 sites peuvent être publiés en même temps.

Quand rien n’est publié, la page indique « Rien n’est publié », avec **Publier un dossier**, qui se trouve aussi en haut à droite lorsque **Publié** est ouvert.

## Demander à un agent

Les agents peuvent lire et modifier ce que vous conservez, avec votre accord sur une carte. Quelques idées à essayer :

- « Fais-moi un journal d’entraînement que je peux utiliser sur mon téléphone, et garde-le dans mon projet Voyage. »
- « Rédige les résultats et enregistre le rapport dans le dossier des rapports de mon projet Thèse. »
- « Déplace ma liste de bagages dans le projet Voyage. »
- « J’ai enregistré de nouveaux titres sur la page du voyage. Utilise cette version et ajoute une carte en dessous. »
- « Partage mon document « Thèse, chapitre 3 » avec toute personne disposant du lien, en lecture seule, pour une semaine. »
- « Donne au compte de Maria un accès en modification à mon document « Demande de subvention », pour que nous le rédigions ensemble. »
- « Mon suivi de budget était mieux hier : rétablis la version d’avant ta dernière modification. »
- « Qu’as-tu modifié exactement dans ma feuille de calcul « Budget du foyer » à l’instant ? Liste les cellules, puis remets les courses d’octobre comme elles étaient. »
- « Qu’ai-je noté dans mon suivi d’habitudes cette semaine ? Fais-moi un résumé. »
- « Renomme la page « Liste de contrôle sans titre » en « Déménagement ». »
- « Retrouve la feuille de calcul où j’ai calculé ce que coûte le voyage à Lisbonne. »
- « Ajoute à ma page « Plan du jardin » une description indiquant qu’elle couvre les carrés surélevés et les jours d’arrosage. »
- « J’ai envoyé l’adresse de ma liste de bagages à la mauvaise personne : donne-lui une nouvelle adresse. »
- « Publie le plan du voyage sur un lien privé », ou « dépublie le site que nous avons fait la semaine dernière. »
- « Réduis la taille des titres de ma page d’atterrissage sur téléphone et arrondis davantage ses boutons. »
- « Sur ma page de voyage, transforme la liste de bagages en liste de tâches, mets les conseils dans un encadré et ajoute une table des matières en haut. »
- « Donne à ma page de liste de lectures une couverture et un livre comme icône. »
- « Réponds aux commentaires sur ma page de voyage, fais les modifications demandées et résous-les. »
- « Résous les commentaires de mon rapport du T3 sous forme de suggestions que je peux accepter ou rejeter. »
- « Partage mon document « Chapitre 3 » avec Maria pour qu’elle puisse le commenter, pendant un mois. »
- « Réponds aux commentaires de Maria sur l’image du bateau et rétablis la version d’avant qu’elle l’écrase en enregistrant. »
- « Sur ma page de notes, crée un lien du mot « budget » vers ma page Budget et mets ses blocs de code en Python. »
- « Ajoute une base de données de lectures à ma page de livres, avec un statut et une note, et mets-y les cinq livres que j’ai mentionnés. »
- « Marque comme En cours tout ce qui est à faire cette semaine dans la base de données de tâches de ma page de voyage. »
- « Ajoute à la base de données de ma page de budget une colonne de formule Total, Prix multiplié par Quantité, avec une somme en dessous, et affiche-la en galerie. »
- « Remplis la colonne IA « Pays » de la base de données de ma page « Clients ». »
- « Verrouille ma page « Plan du mariage » pour que rien ne la modifie par accident. »
- « Ajoute un calendrier des jours de ma page de voyage et un histogramme du budget par poste. »
- « Fais-moi 10 diapositives pour un exposé sur notre première année, avec un graphique des ventes et des notes de l’orateur. »
- « Dans mes diapositives « Plan de lancement », raccourcis tous les titres et ajoute une diapositive de conclusion. »
- « Dans mes diapositives « Plan de lancement », modifie uniquement les diapositives 3 et 5, et ajoute deux diapositives après la diapositive 7. »
- « Envoie-moi les diapositives « Plan de lancement » en fichier PowerPoint, et la page du rapport en PDF. »
- « Ouvre quarterly-review.pptx depuis mes Téléchargements comme des diapositives dans mon projet Travail, puis raccourcis ses titres. »
- « Dans mes diapositives « Plan de lancement », numérote toutes les diapositives sauf la diapositive de titre et mets « Acme · Confidentiel » en pied de chacune. »
- « Mets une icône à côté de chaque étape de la diapositive 3 et la formule des intérêts composés sur la diapositive 5. »
- « Fais de la diapositive 4 une copie de la diapositive 3 où le graphique se déplace vers la droite et grandit, avec Morph entre les deux. »
- « Réponds aux commentaires sur mes diapositives « Plan de lancement », fais les modifications demandées et résous-les. »
- « Dans mon document de thèse, cite ces trois DOI en APA là où c’est pertinent et ajoute une bibliographie à la fin. »
- « Ajoute une note de bas de page à chaque figure de mon rapport indiquant d’où viennent ses chiffres. »
- « Numérote les images et les tableaux de mon rapport, et transforme chaque « voir le graphique ci-dessous » en renvoi. »
- « Mets ma proposition en pages paysage sur deux colonnes, avec BROUILLON en filigrane sur chaque page. »
- « Mets les titres de mon rapport en Georgia bleu foncé et donne au texte normal un interligne de 1,5. »
- « Sur la diapositive 4 de mon « Plan de lancement », relie les étapes par des connecteurs coudés et mets ma vidéo demo.mp4 sur la diapositive 6. »
- « Ajoute un quiz sur les planètes après la diapositive 5 de mes diapositives « Espace », et une diapositive avec le score à la fin. »
- « Rends mes diapositives « Plan de lancement » compatibles avec PowerPoint, puis envoie-moi le fichier PowerPoint. »
- « Envoie-moi mes diapositives « Plan de lancement » sous forme d’une seule page web que je peux ouvrir n’importe où. »
- « Mets une image d’un phare à l’aube sur ma diapositive de titre et enlève l’arrière-plan du logo de la diapositive 2. »
- « Trace les totaux mensuels de ma feuille de calcul « Ventes » sur la diapositive 5 de mes diapositives « Bilan », sous forme de graphique animé dans le diaporama. »
- « Fais lire chaque diapositive de mon « Plan de lancement » à partir de ses notes de l’orateur, d’une voix calme. »
- « Ajoute une diapositive d’analyse SWOT après la diapositive 3 de mes diapositives « Plan de la boulangerie ». »
- « Transforme mon document « Plan de la boulangerie » en diapositives. »
- « Recadre la photo de la diapositive 2 de mes diapositives « Voyage » en carré et rends-la plus chaude. »
- « Nettoie interview.m4a : moins de bruit de fond, une voix plus claire, les longues pauses raccourcies et un volume sonore adapté au podcast. »
- « Mets ma musique « Matin » que j’ai conservée sous voiceover.mp3, à faible volume, avec un fondu à la fin. »
- « Agrandis deux fois l’ancienne photo du port que j’ai conservée, puis assombris son ciel avec des courbes et atténue les verts. »
- « Assemble tram.mp4, la photo du port et boat.mp4 en une seule vidéo verticale pour Reels, avec des fondus enchaînés, un rendu chaleureux et des sous-titres de ce qui est dit. »
- « Mets mon logo dans le coin supérieur droit de la vidéo du bateau, baisse la musique quand je parle et égalise le volume sonore pour YouTube. »
- « Trouve une photo libre de droits d’un lac de montagne pour la couverture de ma page de voyage, avec son crédit en dessous. »
- « Écris-moi une lettre de motivation pour cette offre d’emploi et garde-la : je la modifierai moi-même. »
- « Écris-moi un rapport de 20 pages sur notre première année, section par section, pour que je le voie arriver. »
- « Dans mon document « Rapport de terrain », réécris uniquement la section « Résultats » et ajoute un résumé à la fin. »
- « Réponds à mes commentaires dans le document « Rapport de terrain » et résous ceux que tu as traités. »
- « Propose tes modifications à mon document « Rapport de terrain » au lieu de les faire, pour que je puisse accepter ou rejeter chacune. »
- « Dans le document « Budget », accepte les suggestions de Maria et rejette celles de l’agent. »
- « Ajoute une table des matières et des numéros de page à mon document « Notes de thèse », et mets les formules sous forme d’équations. »
- « Signe ma lettre de motivation avec ma signature, sous « Cordialement ». »
- « Signe le bail qui se trouve dans mon dossier Téléchargements sur la ligne après « Signature du locataire », et mets mes initiales à côté de « Initiales : » à la page 2 du PDF. »
- « Dans ma feuille de calcul « Budget du foyer », ajoute une colonne avec la part de chaque poste dans le total. »
- « Remplis mars dans ma feuille de calcul « Budget du foyer » : uniquement ces cellules, sans toucher au reste. »
- « Transforme ces notes en un court article en LaTeX, avec les équations numérotées. »
- « Démarre-moi une thèse en LaTeX à partir du modèle de livre, avec des chapitres pour mes trois études. »
- « Transforme mes notes LaTeX en article de conférence IEEE, avec les travaux connexes dans une section à part. »
- « Combien de mots compte mon article LaTeX, sans les légendes ? »
- « Mon article LaTeX ne s’est pas compilé. Vérifie s’il manque un fichier du projet ou si un paquet TeX n’a pas pu être installé, et dis-moi quoi corriger. »
- « Réponds aux commentaires de l’aperçu PDF de mon article LaTeX, fais les modifications demandées et résous-les. »
- « Active Suivi des modifications dans mon article LaTeX et resserre l’introduction, pour que je puisse accepter ou rejeter chaque modification. »
- « Réécris la section de méthode de mon article LaTeX et ajoute une conclusion avant la bibliographie. »
- « Dans ma thèse LaTeX, mets chaque chapitre dans un dossier chapters et garde les lignes \include correctes. »
- « Mets de l’ordre dans la bibliographie de mon article LaTeX : trie-la, fusionne les doublons, complète ce que les DOI permettent de connaître et retire ce que rien ne cite. »
- « Mets de l’ordre dans la source de mon article LaTeX et aligne les colonnes des tableaux. »
- « Crée un dossier Chapitres dans mon projet Thèse et mets-y mes brouillons de chapitres. »
- « Enregistre cette revue de littérature dans mon projet Thèse. »
- « Qu’ai-je conservé cette semaine dans mon projet Thèse ? Liste les titres. »
- « Ouvre mon article LaTeX qui se trouve dans ~/papers/thesis comme document LaTeX dans mon projet Thèse. »
- « Envoie-moi la feuille de calcul « Budget du foyer » en fichier Excel. »
- « Réponds aux commentaires sur ma feuille de calcul « Budget du foyer », corrige ce qu’ils signalent et résous-les. »
- « Dans ma feuille de calcul « Ventes », trace la colonne F en fonction des mois de la colonne A, à côté du tableau. »
- « Dans ma feuille de calcul « Contacts », ajoute une colonne avec le pays de chaque ville, en utilisant la fonction IA. »
- « Fais un tableau croisé dynamique de ma feuille de calcul « Ventes » : les ventes par région et par mois, sans la région Ouest. »
- « Dans ma feuille de calcul « Prêt », quel taux d’intérêt donne une mensualité de 500 ? Mets-le. »
- « Dans ma feuille de calcul « Budget », nomme la cellule du taux de taxe TaxRate, protège la ligne des totaux et fais-la s’imprimer sur la largeur de la page. »
- « Fais-moi un notebook qui trace mes dépenses mensuelles à partir de ce CSV, exécute-le et garde-le dans mon projet Travail. »
- « Dans mon notebook « Classifieur d’images », explique ce que fait la cellule d’entraînement, puis fais-la s’entraîner sur 20 époques. »
- « Quelles images ai-je conservées ce mois-ci ? Liste leurs titres. »
- « Renomme la vidéo du bateau que j’ai conservée en « Test du lac » et réécris sa description. »
- « Fais une carte d’anniversaire avec l’image du tram que j’ai conservée. »
- « Fais-moi une affiche A3 pour notre fête de quartier du 14 juin, aux couleurs de ma marque. »
- « Fais une publication Instagram et une story annonçant nos nouveaux horaires d’ouverture, et envoie-moi les deux en fichiers PNG. »
- « Transforme aussi ma publication « Soldes du week-end » en miniature YouTube. »
- « Mets ma vidéo de produit sur ma page « Nouvelle collection », en lecture silencieuse derrière le titre. »
- « Quels sons ai-je conservés ? Liste leurs titres et leurs durées. »
- « Conserve les photos de ~/Downloads/Lisbon dans mon projet Voyage. »
- « Dessine un organigramme de la façon dont nous traitons un remboursement, avec les décisions en losanges, et garde-le dans mon projet Travail. »
- « Fais un organigramme de mon équipe à partir de cette liste de noms et de rôles. »
- « Dessine l’architecture de notre app : l’app mobile, l’API, les workers, Postgres et Redis, dans un cadre cloud. »
- « Dans mon diagramme « Remboursements », ajoute une étape de vérification du reçu après « Dans les 30 jours ? » et colorie les étapes par équipe. »
- « Transforme mon document « Intégration » en diagramme à couloirs, un couloir par rôle. »
- « Dispose mon diagramme « Parcours de paiement » de gauche à droite et envoie-le-moi en SVG et en fichier draw.io. »
- « Ouvre checkout.drawio depuis mes Téléchargements comme diagramme dans mon projet Travail. »
- « Fais-moi un tableau de bord de mon utilisation du GPU, de mes expériences et de la météo à Amherst. »
- « Épingle ce graphique à mon tableau de bord Boutique, en large. »
- « Mets à jour toutes les cartes de mon tableau de bord Boutique et place le graphique des ventes en premier. »
- « Garde la carte météo de mon tableau de bord Boutique à jour tous les matins à 7 h. »
- « Qu’est-ce qui s’actualise sur mon tableau de bord Boutique, quand, et combien cela coûte-t-il par mois ? »
- « Arrête d’actualiser la carte des visiteurs et fais actualiser le graphique des ventes en semaine avec Standard. »
- "Exportez ces clips avec des coupes et des fondus à 30 images par seconde."

- "Ouvrez ce PDF à deux colonnes comme document en conservant le style de son titre."
