# Expériences

Expériences exécute pour vous vos tâches d’entraînement et d’évaluation. Une tâche attend un GPU disposant d’assez de mémoire libre sur l’une de vos machines (ou passe à son tour dans la file d’attente d’un cluster), s’exécute toute seule et est conservée comme trace. Cette trace contient son code, ses hyperparamètres, son environnement, son journal et ses métriques, ainsi que ce qu’a fait l’agent d’astreinte quand quelque chose s’est mal passé.

Chaque expérience (les exécutions que vous comparez ensemble) a un titre, une description et une catégorie. Sa page présente les exécutions sous forme de tableau, leurs métriques sous forme de graphiques et les hyperparamètres qui comptent. Vous pouvez comparer des exécutions, ou produire un tableau de résultats avec des tests de significativité pour votre article.

Les agents s’en servent aussi : demandez à n’importe quel agent d’entraîner quelque chose sur un GPU libre, et il lance une exécution ici.

![La page Expériences : les expériences par catégorie à gauche, et l’onglet Graphiques d’un balayage : les courbes de ses six exécutions sur des graphiques partagés, chaque exécution dans sa propre couleur](images/experiments.webp)

## Ouvrir Expériences

Cliquez sur **Expériences** dans la barre d’icônes, ou rendez-vous sur [Expériences](/experiments).

![Vue d’ensemble des expériences avec les exécutions regroupées par statut, le filtre par projet à gauche et, sous Calcul, la file d’attente et les GPU](images/experiments-overview.webp)

### La visite

La première fois que vous ouvrez la page, une courte visite écrite pour les personnes qui découvrent les expériences vous guide. Elle se déclenche tant que les astuces sont activées, après la visite de bienvenue.

- Une carte en termes simples explique ce que sont une expérience et une exécution.
- Ensuite, chaque partie de la page s’illumine tour à tour avec sa propre carte : **Nouvelle exécution**, la file d’attente et les GPU, vos expériences par catégorie, le suivi d’une exécution en direct, la comparaison des exécutions et les tableaux de résultats, une notation toujours identique avec les évaluations, et le travail confié à un agent.
- Avancez avec **Suivant** et **Retour**. **Terminé** y met fin, et **Passer** ou Échap la ferme plus tôt.
- **Faire la visite** (le bouton en forme de boussole en haut à droite de la page) la relance à tout moment.

### La colonne

Sur ordinateur, la colonne de gauche reste visible quand vous ouvrez une expérience, une évaluation ou une exécution.

- Sous **Projets**, choisissez un projet pour ne voir que ses exécutions dans la **Vue d’ensemble**. Choisissez **Tous les projets** pour retirer ce filtre. Quand vous changez de projet, la recherche d’exécutions s’efface et le filtre par statut revient à **Toutes les exécutions**.
- **Calcul** reste visible en bas de la barre latérale et indique le nombre d’exécutions actives et en attente. Cliquez sur **Calcul** pour replier ou déplier les indicateurs de mémoire des GPU.
  - Un indicateur prend la couleur d’accentuation quand l’une de vos exécutions l’occupe.
  - Pointez-en un pour voir son niveau d’occupation et l’exécution qui l’occupe ; cliquez dessus pour ouvrir cette exécution.
  - Lorsque vous [limitez les heures de GPU des agents](#what-agents-may-use-gpu-hours) et que plus des quatre cinquièmes de la limite sont utilisés, une ligne sous les GPU l’indique : « Agents : 92 heures de GPU sur 100 en sept jours ».
- En haut de la barre latérale, **Rechercher une expérience** parcourt le nom, le titre, la description, la catégorie, les modifications et les enseignements de chaque expérience, ainsi que le nom et la commande de ses exécutions. Si seules les exécutions correspondent, leur nombre s’affiche (« 3 exécutions correspondent »).
- Quand vous ouvrez une expérience, une exécution ou une évaluation, le lien **Vue d’ensemble** apparaît dans la colonne de gauche. Cliquez dessus pour revenir à la liste des exécutions.
- Cliquez sur **Évaluations** pour replier ou déplier la liste de vos évaluations et de leurs derniers scores (voir [Évaluations](#evaluations-keeping-score-the-same-way)).
- Cliquez sur une expérience dans la liste regroupée par catégorie pour l’ouvrir. Vous pouvez aussi y consulter les expériences archivées.

Les expériences de la colonne fonctionnent ainsi :

- Cliquez sur le nom d’une catégorie pour replier ou déplier ses expériences. La catégorie où a eu lieu l’exécution la plus récente apparaît en premier. Les expériences sans catégorie sont regroupées sous **Autres expériences** ou, si aucune n’a de catégorie, sous **Expériences**.
- Chaque expérience affiche son titre et, en dessous, le nombre de ses exécutions et combien sont en cours (« 6 exécutions · 1 en cours »), ou la date de sa dernière exécution (« 23 exécutions · il y a 2 h »).
- Dans une catégorie, l’expérience dont l’exécution est la plus récente vient en premier.
- Les expériences qui s’appuient sur une autre apparaissent sous celle-ci (voir [Expériences construites à partir d’autres](#experiments-built-on-others)). Toutes figurent dans l’arborescence, avec deux niveaux de retrait au maximum.
- **Exécutions sans expérience** est la dernière entrée, quand il existe de telles exécutions.

### La Vue d’ensemble

Par défaut, la **Vue d’ensemble** regroupe les exécutions **Par statut**. Les nombres indiqués pour chaque statut et pour **Toutes les exécutions** tiennent compte du filtre par projet et de votre recherche. Choisissez un statut pour ne voir que les exécutions correspondantes ou **Toutes les exécutions** pour retirer le filtre par statut.

- **En cours d’exécution** affiche les exécutions en cours avec, si ces informations sont disponibles, leur progression, le temps restant estimé, la métrique principale et les GPU utilisés.
- **Votre intervention est requise** regroupe les exécutions qui ont échoué, celles qui ont disparu et celles qui indiquent **Attend votre réponse**.
- **En file d’attente** comprend les exécutions qui attendent un GPU ou leur tour dans la file.
- **Terminées** comprend les exécutions qui sont allées jusqu’au bout et celles qui ont été arrêtées.

Choisissez **Par projet** pour voir les expériences de chaque projet. Cliquez sur le titre d’une expérience pour déplier ou replier la liste de ses exécutions.

**Rechercher une exécution** permet de chercher par projet, expérience, nom d’exécution, commande, métrique, tag, statut ou lieu d’exécution. Cliquez sur une ligne pour ouvrir l’exécution. Pour comparer plusieurs exécutions, cochez leurs cases et choisissez **Comparer**.

En bas de la page, dépliez **Expériences** pour voir une carte par expérience. Cliquez sur une carte pour ouvrir l’expérience.

Dépliez **Dernières exécutions** pour voir les exécutions filtrées dans un tableau. Le tableau et les exécutions regroupées partagent les filtres par projet et par statut ainsi que le champ **Rechercher une exécution** de la barre d’outils. Cliquez sur un en-tête de colonne pour trier le tableau, passez d’une page à l’autre ou dépliez une exécution pour voir ses tentatives précédentes.

Tant qu’il n’y a aucune exécution, la page explique ce qu’est Expériences, avec **Nouvelle exécution**, ou « demandez à n’importe quel agent : “entraîne ça sur un GPU libre et préviens-moi quand c’est terminé” ».

Quand un agent lance plusieurs exécutions distinctes dans une même réponse, le résumé **Exécutions d’expériences** indique combien sont en cours, en attente, terminées, en échec ou arrêtées. Dépliez-le pour voir le nom de chaque exécution, le temps écoulé pour celles en cours, les métriques communiquées et les raisons des attentes ou des échecs. Si plusieurs exécutions attendent pour la même raison, celle-ci ne s’affiche qu’une fois. Sélectionnez une ligne pour ouvrir l’exécution correspondante. Une exécution unique s’ouvre directement. Les balayages et les demandes d’approbation fonctionnent comme d’habitude.

![Le résumé « Exécutions d’expériences » déplié dans la réponse d’un agent, avec le nombre d’exécutions par statut et une ligne par exécution](images/experiments-session.webp)

## Page d’une expérience

Ouvrez une expérience dans la liste par catégorie à gauche ou depuis une carte de la section **Expériences** de la **Vue d’ensemble**.

- L’en-tête affiche la catégorie, le nom que vous avez saisi sous **Expérience**, le titre et la description. Sur ordinateur, il indique aussi quand a eu lieu la dernière exécution. Si la description dépasse deux lignes, cliquez sur **Plus** pour la lire en entier.
- Pour les expériences qui portent un nom, l’onglet **Résultats** présente leurs liens avec les autres expériences (voir [Expériences construites à partir d’autres](#experiments-built-on-others)). **Basé sur** ouvre l’expérience parente. **Modifications :** et **Enseignements :** reprennent les informations consignées. **Construit à partir de ceci :** donne accès aux expériences qui en découlent. Chaque élément s’affiche s’il y a quelque chose à montrer.
- Le même onglet rassemble les constats étayés par une exécution de l’expérience ou par un tableau de résultats établi à partir de ses exécutions.
  - Chaque constat affiche le texte intégral de l’énoncé et des enseignements, ainsi que son verdict (**Confirmé**, **Réfuté**, **Pas clair** ou **Ouvert**), comme dans la [Mémoire](/guide/memory) du projet.
  - Les trois constats les plus récents s’affichent en premier. Cliquez sur **N de plus** pour voir les autres. La liste écarte les constats qui ont été remplacés. Cliquez sur un constat pour l’ouvrir dans la Mémoire.
  - En l’absence de constat, le message « Aucun constat n’indique encore ce que cette expérience a montré » s’affiche. Si la Mémoire est activée et qu’au moins une exécution s’est terminée avec succès sans être archivée, **Demander à un agent de l’écrire** ouvre un brouillon que vous pouvez envoyer.
- Dans **Exécutions**, si un bouton affiche par exemple **+ 6 tentatives précédentes** au-dessus du tableau, cliquez dessus pour afficher les [tentatives précédentes](#the-runs-table) sur des lignes distinctes. Cliquez à nouveau pour les replier.
- Le bouton ⋯ à droite ouvre le menu **Cette expérience**.

Le menu ⋯ propose :

- **Modifier le titre et la description** et **Les réécrire** (voir [Titres, descriptions et catégories](#titles-descriptions-and-categories)).
- **Nouvelle exécution dans cette expérience** et **Nouveau balayage dans cette expérience**.
- **Créer un tableau** (de ses exécutions terminées : voir [Tableaux de résultats pour votre article](#results-tables-for-your-paper)).
- **Comparer les 6 dernières**, et **Tout sélectionner** (coche toutes les exécutions).
- **Archiver cette expérience** (impossible tant que des exécutions sont en cours).

Archiver une expérience la masque dans la liste et dans la **Vue d’ensemble** sans rien supprimer. Ouvrez **Archivées · N** dans la colonne (sur téléphone, sous **Expériences**) et choisissez **Rétablir** pour la retrouver. Démarrer une exécution dans cette expérience la rétablit aussi. Sur téléphone, la flèche à côté du titre permet de revenir en arrière.

Sous l’en-tête figurent **Exécutions** (avec leur nombre), **Résultats** (pour les expériences qui portent un nom), **Graphiques** et **Hyperparamètres** (dès qu’au moins deux exécutions diffèrent par un hyperparamètre). Sur cet appareil, le dernier onglet sélectionné s’ouvre à la prochaine visite.

### Le tableau des exécutions

Dans **Exécutions**, cliquez sur un nombre pour filtrer par statut. **En cours d’exécution** comprend celles qui démarrent et **En attente** celles qui sont en file d’attente. Les autres compteurs sont **Échouées ou perdues**, **Terminé** et **Arrêtées**. Cliquez sur **Toutes les exécutions** pour retirer le filtre par statut.

![L’onglet Exécutions : une ligne par exécution avec son statut, les colonnes de métriques, les hyperparamètres, le temps d’exécution et le début, et une exécution en favori placée en premier](images/experiments-runs.webp)

Choisissez **Liste** pour une vue compacte des métriques clés ou **Tableau** pour afficher les colonnes de métriques et d’hyperparamètres.

- Le statut s’affiche à côté de l’étoile et du nom de l’exécution. Lorsqu’ils sont connus, il indique aussi l’avancement, le temps restant estimé et le motif de l’attente ou de l’échec.
- Dans le **Tableau**, chaque colonne de métrique affiche la dernière valeur et met la meilleure en gras. Chaque hyperparamètre a aussi sa colonne.
- **Temps d’exécution** et **Démarrée** indiquent la durée de l’exécution et l’heure à laquelle elle a commencé.
- La colonne **Où** apparaît quand les exécutions de l’expérience se déroulent à plusieurs endroits.

Les exécutions marquées d’une étoile viennent en premier. Dans chaque groupe, les exécutions en cours précèdent celles en attente, puis viennent celles qui sont terminées, de la plus récente à la plus ancienne. Cliquez sur le nom d’une colonne pour trier les lignes. Pour une métrique, le premier clic place la meilleure valeur en premier. Le deuxième inverse l’ordre et le troisième rétablit le tri par défaut. Sur un écran large, le tableau défile horizontalement en gardant les noms et les cases à cocher visibles.

- **Tentatives.** Une exécution qui a échoué, a été perdue ou a été arrêtée, puis a été relancée, partage une seule ligne avec l’exécution suivante : la plus récente, avec une pastille telle que **4e tentative**.
  - Elle compte comme relancée quand vous avez utilisé **Exécuter de nouveau**, quand un agent a indiqué quelle exécution elle remplace, ou quand exactement la même commande, le même dossier, la même graine et les mêmes réglages ont été mis en file d’attente après sa fin. L’endroit où les exécutions écrivent et le point de contrôle à partir duquel elles reprennent ne comptent pas.
  - Touchez la pastille pour déplier les tentatives précédentes dessous, chacune avec son statut et la raison de sa fin en quelques mots ; touchez-la de nouveau pour les replier.
  - Exécuter de nouveau une exécution terminée est une répétition, pas une tentative : les deux gardent leur ligne.
- **Étoiles.** Touchez l’étoile à gauche d’une exécution pour marquer celles qui comptent. Les exécutions étoilées passent en premier, et sont les premières sur les graphiques. La page d’une exécution a la même étoile.
- **Notes.** Dépliez la note sous le nom d’une exécution pour lire le texte en entier. La mention **Agent :** indique qu’un agent en est l’auteur. Vous pouvez écrire ou modifier la note sur [la page de l’exécution](#a-runs-page).

Les compteurs tiennent compte de la recherche et des filtres **Où**, **Favoris**, **Les tentatives précédentes aussi** et **Archivées**. Chaque compteur indique le nombre de lignes principales qui correspondent à son statut. Les tentatives précédentes sont comptées séparément lorsqu’elles ont leur propre ligne.

- **Rechercher une exécution** cherche dans les noms, les notes, les commandes et les tags des exécutions (une correspondance dans une tentative précédente déplie sa ligne).
- Dans **Filtrer**, choisissez un **Statut**, par exemple **Toutes les exécutions** ou **En cours et en attente**. Utilisez **Où** pour filtrer par lieu lorsque les exécutions se déroulent à plusieurs endroits. Les autres filtres se trouvent sous **Afficher**.
  - **Favoris** ;
  - **Les tentatives précédentes aussi** (chaque exécution sur sa propre ligne, aussi dans les graphiques et les hyperparamètres) ;
  - **Archivées** (les exécutions mises de côté, chacune avec **Rétablir**).

  Tant qu’une recherche ou un filtre est actif, **× N affichées** l’efface.
- Dans **Tableau**, utilisez **Colonnes** pour choisir les métriques et les hyperparamètres à afficher. Utilisez le champ de recherche pour trouver une colonne. La mention **Différences** signale un hyperparamètre dont la valeur varie d’une exécution à l’autre. **Réinitialiser** rétablit les colonnes par défaut. Chaque expérience conserve son choix sur cet appareil.

Cliquez sur une ligne pour ouvrir l’exécution. Cochez les cases pour comparer des exécutions ou agir sur plusieurs à la fois (voir [Comparer des exécutions](#compare-runs)). Le tableau affiche 50 lignes ; **Afficher N de plus** affiche le reste.

Archiver une exécution la retire du tableau habituel, de ses compteurs, des graphiques et des statistiques des colonnes. Pour consulter les exécutions archivées, ouvrez **Filtrer** → **Archivées**. Pour archiver une exécution, utilisez son menu ⋯ ou la barre du bas.

- Une ligne archivée emporte ses tentatives précédentes avec elle.
- Une exécution qui n’est pas terminée ne peut pas être archivée : arrêtez-la d’abord.
- Les tableaux de résultats déjà créés continuent de compter les exécutions qu’ils comptaient, et un nouveau tableau de l’expérience laisse de côté les exécutions archivées.

### Graphiques

L’onglet **Graphiques** trace chaque métrique que les exécutions impriment au fil des étapes, un graphique chacune, avec une ligne par exécution.

À gauche (au-dessus des graphiques, sur un téléphone) se trouvent les exécutions des graphiques : **Sur les graphiques** avec leur nombre (« 6 sur 23 »), puis chaque exécution de l’expérience. Un point coloré signifie qu’elle est affichée, un anneau vide qu’elle ne l’est pas. Cliquez sur une exécution pour l’afficher ou la masquer.

- Jusqu’à 8 exécutions s’affichent à la fois (« Jusqu’à 8 exécutions s’affichent à la fois : masquez-en une d’abord »).
- Une exécution garde sa couleur tant qu’elle est affichée, quoi que vous masquiez ou affichiez d’autre, ce qui permet de suivre une exécution à travers vos changements. La même couleur la repère dans le tableau des exécutions.
- Le menu ⋯ (**Exécutions affichées**) propose **Afficher les 8 dernières**, **Afficher les 8 meilleures** (selon la métrique principale de l’expérience), **Afficher les exécutions choisies** (celles que vous avez cochées dans le tableau) et **Tout masquer**.
- Au départ, les exécutions étoilées s’affichent, puis les premières exécutions qui ont des courbes, 8 au total.
- Les exécutions archivées sont laissées de côté, ici et dans **Hyperparamètres**, de même que les tentatives précédentes, sauf si **Filtrer** → **Les tentatives précédentes aussi** est activé.
- Chaque expérience garde son choix sur cet appareil.

Les graphiques sont répartis en sections selon le début du nom d’une métrique :

- **dev** (ou val, validation, eval, test…) et **train** ;
- tout autre préfixe que deux métriques ou plus partagent avant une barre oblique (`eval/…`) ;
- **Métriques**, pour celles qui disent comment se comporte une exécution ;
- **Autre**, pour le reste (repliée jusqu’à ce que vous l’ouvriez).

Cliquez sur le nom d’une section pour la replier ou l’ouvrir. Au-dessus des graphiques :

- **Rechercher une métrique** n’affiche que les graphiques dont le nom contient ce que vous saisissez, dans toutes les sections.
- **Lissage** : un curseur de 0 (les courbes telles quelles) à 0,99, une moyenne mobile comme la tracent TensorBoard et Weights & Biases ; la courbe brute reste en transparence derrière.
- **Options du graphique** (le bouton à curseurs) : **Axe X** (**Étape**, ou une autre métrique qui ne fait que croître, comme les tokens ou le temps), **Échelle logarithmique** et **Ignorer les valeurs aberrantes** (l’étendue d’un graphique suit la plupart des valeurs plutôt qu’un seul pic). Elles sont conservées sur cet appareil, pour tous les graphiques.

Pointez un graphique pour lire la valeur de chaque exécution à cette étape. Avec une souris, faites glisser sur un graphique pour zoomer ; double-cliquez dessus (ou **Réinitialiser le zoom**) pour revenir en arrière. Sur un écran tactile, un toucher ou un glissement affiche les valeurs. **Agrandir**, en haut à droite d’un graphique, l’ouvre en grand, avec un tableau des valeurs **Dernier**, **Meilleur**, **Min** et **Max** de chaque exécution.

### Hyperparamètres

L’onglet **Hyperparamètres** montre comment les hyperparamètres des exécutions évoluent avec une métrique, ce qui permet de lire un balayage.

![L’onglet Hyperparamètres d’un balayage : la meilleure exécution, les coordonnées parallèles à travers les hyperparamètres, et une barre pour chaque hyperparamètre qui compte](images/experiments-hyperparameters.webp)

Choisissez la métrique (la principale au départ) et si chaque exécution compte par sa valeur **Dernier** ou **Meilleur** ; la page indique si une valeur plus basse ou plus haute est meilleure pour elle. Quand les exécutions forment un balayage, une ligne l’indique : « Un balayage de 12 exécutions · toutes les combinaisons · 9 terminées · 2 en cours · 1 arrêtée plus tôt · arrêtée plus tôt sur dev_loss ». Dessous :

- **Meilleur** exécution : « Meilleur dev_bpb », sa valeur, l’exécution et les valeurs des hyperparamètres qui diffèrent. Cliquez dessus pour ouvrir l’exécution.
- **Coordonnées parallèles** : une ligne pour chaque exécution à travers les hyperparamètres (ceux qui comptent le plus d’abord, jusqu’à 8) et, en dernier, la métrique. Plus la ligne est marquée, meilleure est l’exécution. Pointez une ligne pour voir de quelle exécution il s’agit ; cliquez dessus pour ouvrir l’exécution.
- **Les hyperparamètres qui comptent** : une barre pour chaque hyperparamètre qui diffère, le plus fort d’abord (détails plus bas).
- **Chaque hyperparamètre face à** la métrique : un graphique pour chacun, un point par exécution, le meilleur entouré (en échelle logarithmique quand les valeurs s’étendent beaucoup, comme les taux d’apprentissage).

À la fin, **Créer un tableau** et **Comparer les 6 meilleures**.

Les barres de **Les hyperparamètres qui comptent** se lisent ainsi :

| Type de valeur | Le nombre | Ce que cela dit |
| --- | --- | --- |
| Un nombre | ρ, de −1 à 1 | Comment son ordre évolue avec celui de la métrique. Une barre à gauche du milieu signifie qu’une valeur plus haute va avec une métrique plus basse ; les mots disent « plus haut est meilleur » ou « plus bas est meilleur ». |
| Autre chose (un nom, vrai ou faux) | η, de 0 à 1 | Dans quelle mesure les groupes diffèrent, avec « meilleur : » et la valeur dont les exécutions ont obtenu en moyenne les meilleurs résultats. |

- Sous les barres, la page indique à partir de combien d’exécutions elles ont été calculées.
- C’est une corrélation, pas la preuve d’une cause : d’autres hyperparamètres changent en même temps, et avec peu d’exécutions une barre peut apparaître par hasard.
- Un hyperparamètre identique dans toutes les exécutions, ou que moins de 3 exécutions possèdent, est laissé de côté.

## Démarrer une exécution

1. Cliquez sur [**Nouvelle exécution**](/experiments?new=1) en haut à droite.
2. Saisissez la **Commande**, comme vous le feriez dans son dossier : `python train.py --lr 3e-4`.
3. Choisissez le **Dossier** dans lequel elle s’exécute, et **Où elle s’exécute** : **Cet ordinateur**, une de vos autres machines, un cluster, ou Hugging Face Jobs (voir [Où vont les exécutions](#where-runs-go)).
4. Réglez les **GPUs** dont elle a besoin (0 l’exécute sans GPU) et **Mémoire libre chacun (Go)**.
   - Si vous laissez vide, elle attend un GPU que personne n’utilise.
   - Si vous le remplissez, elle peut partager un GPU avec d’autres de vos exécutions quand sa mémoire le permet (voir [Comment la file choisit](#how-the-queue-chooses)).
   - Sur Hugging Face Jobs, vous choisissez à la place son **Flavor** et sa **Limite de durée (heures)**, et l’app indique ce que l’exécution peut coûter (voir [Hugging Face Jobs](#hugging-face-jobs)).
5. Donnez-lui un **Nom** si vous le souhaitez (sinon, le nom de son script) et une **Expérience** : les exécutions d’une même expérience sont listées, tracées et comparées ensemble (la zone propose celles que vous avez).
6. **Début** indique quand elle démarre : **Quand un GPU est libre**, ou **Ce soir** (voir [Exécutions qui attendent la nuit](#runs-that-wait-for-the-night)). Cliquez ensuite sur **Début** (ou [essayez d’abord](#try-it-first)).

![La fenêtre Nouvelle exécution : la commande, le dossier, où elle s’exécute, les GPUs, quand elle démarre, un nom et une expérience, avec Plus d’options repliée en bas](images/experiments-new-run.webp)

**Plus d’options** contient le reste :

- **Hyperparamètres** : des lignes nom=valeur (`lr=3e-4`), conservées avec l’exécution, affichées en colonnes dans le tableau des exécutions de son expérience et comparées dans les tableaux.
  - Les hyperparamètres présents dans la commande elle-même sont lus automatiquement : `--name value`, `--name=value`, et les mots `name=value` après le programme (comme Hydra les prend).
  - Un indicateur qui dit seulement où la commande écrit ou à partir de quel point de contrôle elle reprend (`--out outputs/a`, `--resume last.pt`) n’est pas lu comme tel.
  - `{name}` dans la commande prend la valeur d’un hyperparamètre.
- **Graine** (`{seed}` dans la commande la prend ; `--seed` dans la commande est lu aussi), **Priorité** (la plus haute passe en premier) et **Limite de durée (heures)** (elle est arrêtée après ce délai).
- **Pour reprendre après un arrêt** : la commande qui reprend à partir du dernier point de contrôle de l’exécution, comme `python train.py --resume outputs/a/last.pt`, et dessous **La prévenir ce nombre de secondes avant un arrêt** (30 sauf modification, de 5 à 600). Voir [Arrêter et reprendre](#stopping-and-carrying-on).
- **Un GPU rien que pour elle** (pour une exécution qui a besoin de GPUs) : aucune autre de vos exécutions ne passe sur ses GPUs tant qu’elle tourne, quelle que soit la mémoire demandée. Utile quand vous mesurez la vitesse.
- **Fichier de métriques** : un fichier dans lequel l’exécution écrit des métriques en lignes JSON, en plus de ce qu’elle imprime.
- **Scores par exemple** : un fichier de scores par exemple (voir [Tableaux de résultats pour votre article](#results-tables-for-your-paper)).
- **Me prévenir** : **Quand c’est terminé** et **En cas d’échec** (tous deux activés sauf si vous les décochez), et **Quand une métrique franchit une valeur** (« val_acc > 0.9 »).
- **Agent d’astreinte** : voir [L’agent d’astreinte](#the-agent-on-call).
- Sur un cluster SLURM : **Processeurs**, **Mémoire (Go)** et **Partition**.

La nouvelle exécution s’ouvre, pour que vous puissiez la voir démarrer. Pour ajouter une exécution à une expérience que vous consultez, utilisez **Nouvelle exécution dans cette expérience** dans son menu ⋯ : **Expérience** est déjà renseignée. Peu après la première exécution d’une expérience, le modèle d’appoint lui donne un titre, une description et une catégorie (voir [Titres, descriptions et catégories](#titles-descriptions-and-categories)).

## L’essayer d’abord

Avant une longue exécution, **L’essayer d’abord** (à côté de **Début** dans Nouvelle exécution, pour une commande sur cet ordinateur) exécute la même commande, dans le même dossier et avec le même environnement, pendant 90 secondes, puis l’arrête. Pour un balayage, elle essaie la première combinaison. Elle attend son tour pour un GPU comme le ferait l’exécution réelle ; **Arrêter** la termine plus tôt, et fermer la fenêtre aussi.

La fenêtre indique ensuite en quelques lignes :

- si la commande s’exécute (un essai qui échoue montre où cela a d’abord mal tourné) ;
- la mémoire GPU utilisée au maximum, et ce que cela implique pour **Mémoire libre chacun (Go)** (un dixième de plus, arrondi au Go supérieur) ;
- la durée que devrait prendre l’exécution entière, lorsque la sortie indique où elle en est (une barre de progression, ou « step 40/5000 ») ; un essai qui est allé jusqu’au bout a duré à peu près autant que l’exécution entière.

**Utiliser ces valeurs** place cette mémoire et une limite de durée (l’estimation plus un quart) dans les champs.

Pendant l’essai, la commande trouve `HYDOR_TRY=1` et `HYDOR_TRY_SECONDS` dans son environnement. Un script qui les lit peut sauter ce qui est long ou s’arrêter plus tôt (l’exécution entière dure alors plus longtemps qu’un essai qui est allé jusqu’au bout).

- Un essai exécute la vraie commande dans le vrai dossier ; il écrit donc les vrais fichiers de sortie et de points de contrôle de la commande.
- Un essai n’est pas un résultat : il reste en dehors des listes et des tableaux des expériences et de la notification du matin, et il ne prévient personne. Sa page existe quand même, avec son journal.

Ce qui a été appris est retenu : la prochaine fois que vous démarrez la même commande dans le même dossier (les nombres qu’elle contient peuvent différer), **Mémoire libre chacun (Go)** affiche ce qu’elle a utilisé au maximum la fois précédente, et un agent qui la démarre en est informé.

## Comment la file choisit

Une exécution passe par ces états, de la file d’attente à sa fin :

```mermaid
flowchart TD
  A[Vous ou un agent mettez une exécution en file] --> B{Qu’attend-elle ?}
  B -- un GPU libre --> C[En attente d’un GPU]
  B -- la nuit --> D[Attend la nuit]
  B -- les agents ont atteint leur limite --> E[Vous attend]
  C --> F[En cours]
  D --> F
  E -- La laisser s’exécuter ou de la place à nouveau --> F
  F --> G{Comment se termine-t-elle ?}
  G -- code de sortie 0 --> H[Terminée]
  G -- une erreur --> I[Échouée]
  G -- vous ou une règle l’arrêtez --> J[Arrêtée]
  G -- son processus a disparu --> K[Disparu]
  K -- elle a un moyen de reprendre --> A
  J -- Exécuter de nouveau --> A
  I -- Exécuter de nouveau --> A
```

Chaque état est décrit ci-dessous, avec ce qui décide du moment où une exécution quitte la file.

### Ce qui décide de l’ordre

- **Priorité et ancienneté.** Les tâches passent par priorité, puis par ancienneté. Une tâche qui a besoin de GPU prend ceux qui ont assez de mémoire libre : d’abord un GPU vide, puis celui qui a le plus de place.
- **Attente.** Tant qu’il n’y a pas assez de GPU libres, une tâche attend et dit pourquoi : « En attente d’1 GPU avec 20 Go libres : le plus de mémoire libre est 12 Go, sur le GPU 2 ; vos autres exécutions occupent le GPU 0 ».
  - Quand un autre programme occupe de la mémoire sur un GPU, la raison le nomme : « un autre programme (ollama) occupe 9 Go sur le GPU 2 ».
  - Une tâche plus petite derrière elle peut démarrer en premier, quand ce dont elle a besoin est libre.
- **Les tâches sans GPU** démarrent aussitôt, quelques-unes à la fois. Leur nombre se règle dans [Où vont les exécutions](#where-runs-go) (au début la moitié des threads de l’ordinateur, de 1 à 16).
- **Trop de GPU.** Une tâche qui demande plus de GPU que l’ordinateur n’en a, ou un GPU sur un ordinateur sans GPU NVIDIA, échoue aussitôt et le dit.

### Partager un GPU

Une tâche qui indique la mémoire dont elle a besoin (**Mémoire libre chacun (Go)**) peut aller sur un GPU où se trouvent déjà vos autres exécutions, si la mémoire suffit. Ce qui compte :

- la mémoire de la carte,
- moins ce qui est utilisé ou ce que ces exécutions ont demandé (le plus élevé des deux, car une exécution qui vient de démarrer n’a pas encore pris sa mémoire),
- moins une marge de 1 Go ou de 5 % de la carte (le plus élevé des deux).

Trois exécutions qui ont besoin de 7 Go chacune vont sur une carte de 24 Go, et une quatrième attend.

- Une tâche qui n’indique pas ce dont elle a besoin obtient un GPU rien qu’à elle, et rien ne s’y ajoute. Il en va de même pour une tâche avec **Un GPU rien que pour elle** activé.
- Désactivez le partage dans [Où vont les exécutions](#where-runs-go) pour donner à chaque GPU une seule exécution à la fois.
- Les exécutions sur un cluster ou par simple SSH ne sont pas partagées. Une exécution envoyée vers une autre de vos machines suit le réglage de cette machine.

### Une longue attente

Une tâche qui attend des GPU depuis 20 minutes passe en priorité. Tant qu’elle n’a pas démarré, aucune tâche derrière elle ne prend un GPU qu’elle pourrait utiliser, sauf si cette tâche a une **Limite de durée (heures)** qui se termine avant le premier moment où les GPU qu’elle attend pourraient tous être libres.

- Les autres indiquent « En attente derrière “big training”, qui a besoin de 4 GPU et attend depuis 2 h ».
- Une tâche de priorité supérieure passe toujours en premier, et les tâches sans GPU ne sont pas retenues.
- Rien n’est gardé pour une tâche pour laquelle d’autres programmes laissent trop peu de GPU.
- Après 6 heures d’attente, vous recevez une notification, par exemple « “big training” attend depuis 6 heures 4 GPU », qui ouvre l’exécution (une seule pour tout un balayage).

### Vers quelle heure elle démarre

La raison d’attente d’une tâche se termine par une heure de votre propre horloge, « Vers 14:20, quand “trainer” devrait se terminer ». Elle est calculée d’après l’avancement des exécutions qui occupent ce dont elle a besoin (tel qu’elles l’affichent) ou leurs limites de durée.

- Quand c’est une limite de durée qui donne l’heure, elle le dit, « Vers 14:20 au plus tard, quand “trainer” atteint sa limite de durée », car l’exécution peut très bien se terminer plus tôt.
- Quand elles n’indiquent ni l’un ni l’autre, elle dit « Impossible à prévoir : ces exécutions n’indiquent pas où elles doivent aller ».
- Elle est recalculée environ une fois par minute, et c’est une estimation : une exécution peut durer plus longtemps.

### Ce que voit une exécution

- Elle ne voit que ses propres GPU (CUDA_VISIBLE_DEVICES) ; une exécution sans GPU n’en voit aucun.
- Elle reçoit HYDOR_RUN (son identifiant), HYDOR_RUN_DIR (son dossier), HYDOR_SEED et HYDOR_GRACE_SECONDS (les secondes dont elle dispose entre l’avertissement et un arrêt brutal).
- Sur cet ordinateur et sur vos autres machines, elle reçoit aussi HYDOR_NOTIFY_FILE : un fichier dans lequel elle peut écrire des lignes pour prévenir la session qui l’a démarrée (voir [Notifications](#notifications)).
- Python affiche aussitôt (PYTHONUNBUFFERED), si bien que son journal suit en direct.

### Au redémarrage de l’app

Les exécutions continuent dans tmux (ou en arrière-plan, là où il n’y a pas tmux) quand l’app redémarre ou se met à jour. Quand l’app revient, elle les retrouve, lit ce qu’elles ont affiché entre-temps et voit lesquelles se sont terminées. Une exécution dont le processus a disparu est marquée **Disparu** (et, quand elle indique comment reprendre, elle est redémarrée : voir [Arrêt et reprise](#stopping-and-carrying-on)).

Si vous arrêtez une exécution locale pendant son démarrage, Hydor attend brièvement que son propre shell soit prêt. Si le démarrage est toujours en attente, vous pouvez réessayer de l’arrêter.

Les exécutions locales dans des dossiers de données Hydor distincts restent indépendantes, même avec de longs chemins, et restent suivies après un redémarrage du serveur.

## Exécutions qui attendent la nuit

Quand vos GPU servent aussi à votre propre travail le jour, ou à des services qui doivent rester rapides, envoyez à la nuit ce qui peut attendre (témoins, balayages plus larges, idées qui valent un essai).

Une exécution de nuit ne démarre que pendant les heures de nuit de l’ordinateur sur lequel elle s’exécute, et seulement quand aucune de vos autres exécutions n’attend là pour la même chose (un GPU, ou une place parmi les exécutions sans GPU) : celles-ci passent toujours en premier, quelles que soient les priorités. D’ici là, elle indique **Attend la nuit (à partir de 23:00)**, et la ligne de la file compte ces exécutions à part.

### Les heures

Dans [Où vont les exécutions](#where-runs-go), **Nuit de** une heure **À** une autre, de 23:00 à 07:00 sauf si vous les changez (une nuit peut franchir minuit).

- Elles sont dans votre propre fuseau horaire, tel que votre navigateur l’a indiqué (l’horloge de cet ordinateur à défaut).
- Une exécution envoyée vers une autre de vos machines attend la nuit de cette machine.
- Avec la même heure aux deux endroits, il n’y a pas de nuit, et les exécutions de nuit attendent que vous en définissiez une.
- Un cluster a sa propre file, donc une exécution de nuit ne peut pas lui être envoyée.

### Quand la nuit se termine

**Quand la nuit se termine** vaut **Laisser finir les exécutions en cours** (la valeur de départ), ou **Les arrêter et les redémarrer la nuit suivante**. Une exécution arrêtée est d’abord prévenue (voir [Arrêt et reprise](#stopping-and-carrying-on)).

- Sauf si elle indique comment reprendre, elle redémarre depuis le début (le journal qu’elle avait est gardé dans son dossier) et affiche « La nuit s’est terminée : elle redémarre ce soir » jusque-là.
- Quand elle indique comment reprendre, elle repart de son point de contrôle la nuit suivante, avec le même code et en gardant ses courbes, et affiche « Arrêtée à la fin de la nuit : elle reprend ce soir depuis son point de contrôle ».
- Modifier les heures pour qu’il ne fasse plus nuit met aussi fin à la nuit.

### En démarrer une

Dans Nouvelle exécution, pour une exécution ou un balayage, réglez **Début** sur **Ce soir** ; les heures de la nuit sont écrites à côté. La boîte de dialogue s’ouvre chaque fois sur **Quand un GPU est libre**, y compris pour **Exécuter de nouveau**.

Avec **Ce soir** choisi pour un dossier sous Git sur cet ordinateur, une ligne en dessous indique « Elle exécute le code tel qu’il est maintenant, même si le dossier change avant ce soir. » (voir [Ce qu’enregistre une exécution](#what-a-run-records)), de sorte que vous, ou un agent, pouvez continuer à modifier le dossier.

### Le matin

- Une notification, par exemple « Cette nuit : 5 exécutions terminées, 1 échouée, 2 attendent encore ce soir », ouvre Expériences avec les exécutions de cette nuit en premier.
- Une exécution de nuit qui se termine pendant la nuit n’envoie pas de notification « terminée » à elle seule (un échec est signalé comme toujours, et une session qui l’avait demandé apprend comment cela s’est passé). Celle qui se termine après la notification du matin est signalée seule.
- Une exécution de nuit retenue à votre [limite d’heures GPU des agents](#what-agents-may-use-gpu-hours) est comptée à part (« 3 vous attendent »).
- Il n’y a pas de notification quand aucune exécution de nuit ne s’est terminée ni n’attend.

### Une recherche la nuit, et les agents

- [Evolve](#evolve-searching-for-a-better-version) démarré **Ce soir** ne travaille que pendant ces heures. Ses scores ne sont pas comptés parmi les exécutions de la nuit : la notification indique dans une phrase à part combien de versions de plus il a essayées et la meilleure (et quand seules des recherches ont travaillé, ouvre la première).
- Les **Agents** y envoient aussi des exécutions exploratoires ; leur carte d’approbation indique quand une exécution démarrera.

## Arrêt et reprise

Une exécution est d’abord prévenue quand l’app elle-même l’arrête. Cela arrive quand elle a atteint sa **Limite de durée (heures)**, quand la nuit s’est terminée, ou quand l’arrêt anticipé d’un balayage l’a trouvée perdante.

1. Elle reçoit Ctrl-C (le signal SIGINT, que Python transforme en `KeyboardInterrupt`).
2. Elle dispose ensuite de 30 secondes, ou du nombre indiqué sous **La prévenir ce nombre de secondes avant un arrêt**, pour enregistrer un point de contrôle et partir.
3. Une exécution qui part dans ce délai est **Arrêtées** avec la même raison, quel que soit son code de sortie.
4. Celle qui ne part pas est arrêtée brutalement (TERM, puis KILL 10 secondes plus tard), et **Ce qui s’est passé** le dit.

Un script lit ce nombre dans `HYDOR_GRACE_SECONDS`. Quand vous arrêtez une exécution vous-même (ou qu’un agent le fait), elle reçoit Ctrl-C et 10 secondes comme toujours, sauf si l’exécution a demandé un nombre de secondes : elle dispose alors de celles-ci. Sous Windows, il n’y a pas d’avertissement : elle est arrêtée aussitôt.

### Pour reprendre après un arrêt

**Pour reprendre après un arrêt** est la commande qui repart du dernier point de contrôle de l’exécution, souvent la même commande avec une option. Les espaces réservés `{name}` sont remplis comme dans la commande. Avec elle :

- Une exécution de nuit arrêtée à la fin de la nuit repart de son point de contrôle la nuit suivante, au lieu de recommencer.
- Une exécution **Disparu** (son processus a disparu sans code de sortie : l’ordinateur a redémarré, ou tmux est mort) est redémarrée avec cette commande, comme une nouvelle exécution en file comme les autres, présentée comme la tentative suivante de la même chose.
  - Deux fois de suite au plus ; ensuite elle reste disparue et vous en êtes informé.
  - Cela fonctionne sur cet ordinateur, sur vos autres machines et sur les machines en simple SSH.
- Une exécution qu’un cluster SLURM reprend (préemption) est renvoyée de la même manière, deux fois au plus.
- **Exécuter de nouveau** sur une exécution arrêtée ou échouée propose **Reprendre là où elle s’est arrêtée** à côté de **Recommencer** (la première est choisie pour une exécution arrêtée, la seconde pour une exécution échouée).

Une exécution qui a atteint sa limite de durée n’est pas redémarrée d’elle-même : **Exécuter de nouveau** propose de reprendre.

### Le même code

Une exécution qui reprend, de l’une de ces façons, exécute **le même code** que l’exécution qu’elle poursuit, conservé comme l’explique [Ce qu’enregistre une exécution](#what-a-run-records), même si vous avez modifié le dossier depuis : un entraînement ne change jamais son code entre deux points de contrôle.

- **Exécuter de nouveau** ne demande aucun **Code** tant que **Reprendre là où elle s’est arrêtée** est choisi.
- Quand ce code ne peut pas être rétabli (il était trop gros pour être conservé), elle ne reprend pas, et le dit.
- L’exécution d’un cluster, et celle hors de Git, exécute ce que contient son dossier.
- Pour reprendre volontairement avec un code modifié, démarrez une nouvelle exécution dont la commande est celle qui reprend.

Une exécution que l’app redémarre d’elle-même est présentée comme la tentative suivante, compte comme celle du même agent ou la vôtre pour la [limite d’heures GPU des agents](#what-agents-may-use-gpu-hours) (retenue quand la limite est atteinte, comme le serait n’importe quelle exécution de cet agent), et une exécution que vous aviez laissée aller au-delà de la limite reste autorisée.

Une nouvelle exécution a son propre dossier : gardez donc les points de contrôle dans un endroit qui reste le même d’une exécution à l’autre (le dossier du projet, pas `$HYDOR_RUN_DIR`), et faites en sorte que la commande s’en sorte quand il n’y a pas encore de point de contrôle. La page d’une exécution indique quelle commande elle a exécutée (« Elle a repris depuis un point de contrôle »).

## Règles qui arrêtent une exécution ou vous préviennent

Un agent (ou un appel à l’API) peut donner des **règles** à une exécution quand il la met en file, afin qu’une exécution manifestement perdante s’arrête d’elle-même et libère ses GPU. Hydor les vérifie au fil des chiffres que l’exécution affiche, sans modèle : rien n’est demandé à un agent et rien n’est deviné.

La page d’une exécution les liste sous **Vue d’ensemble** → **Détails**, en langage clair (« S’arrête quand val_loss > 2.5 à partir de l’étape 2 000 »), et **Exécuter de nouveau** les conserve. Nouvelle exécution n’a pas d’éditeur pour elles : demandez à un agent, ou utilisez l’API.

Une règle est de l’un de ces types :

| Règle | Elle se déclenche quand |
| --- | --- |
| **Une valeur** | Une métrique est au-dessus ou en dessous d’une valeur, à partir d’une étape si vous le souhaitez (« val_loss > 2.5 à partir de l’étape 2 000 »). La dernière mesure est celle qui compte. |
| **Pas de nouveau meilleur résultat** | Une métrique n’a pas battu son meilleur résultat depuis un certain nombre d’étapes. Plus bas est meilleur pour une perte (loss), une erreur ou une perplexité d’après son nom, plus haut pour le reste, sauf si l’exécution indique le sens. |
| **En retard sur une autre exécution** | Une métrique est moins bonne que dans une exécution que vous nommez, à la même étape, de plus d’une marge que vous donnez (une fraction de la valeur de cette exécution, 0 si vous n’en dites rien). Cela doit se vérifier sur 3 mesures de suite ou sur le nombre que vous indiquez, à partir d’une étape si vous le souhaitez. Elle compare avec la mesure de cette exécution à l’étape ou avant, une fois que cette exécution y est arrivée. |
| **Un blocage** | Aucune nouvelle sortie depuis un certain nombre de minutes. |
| **Trop tard** | Au rythme actuel, l’exécution ne se terminera pas dans sa **Limite de durée (heures)**. Elle est jugée une fois 5 % effectués ou 10 minutes écoulées, d’après la progression que sa sortie montre (« step 120/1000 », une barre de progression) ; une exécution qui n’en montre aucune n’est pas jugée. |
| **NaN** | Une métrique (n’importe laquelle, si aucune n’est nommée) devient NaN ou infinie. |

Chaque règle soit arrête l’exécution, soit ne fait que prévenir :

- Un arrêt est celui de l’app elle-même : l’exécution reçoit Ctrl-C et les quelques secondes dont elle dispose pour enregistrer un point de contrôle et se terminer, comme dans [Arrêter et reprendre](#stopping-and-carrying-on), et se termine en **Arrêtées** avec la règle pour motif (« Arrêtée par sa règle : val_loss valait 3.12 à l’étape 2 000, au-dessus de 2.5 »).
- Une règle qui prévient ajoute un événement à **Ce qui s’est passé**, envoie une notification et prévient la session qui a lancé l’exécution, sous la forme **Expériences · Une exécution demande un coup d’œil** ; l’exécution continue.
- Chaque règle n’agit qu’une fois à chaque démarrage de l’exécution, une exécution en a 8 au plus, et les étapes sont celles que donne sa sortie (une métrique affichée sans étapes compte ses mesures).

Elles fonctionnent partout où Hydor suit la sortie d’une exécution : sur cet ordinateur, sur un cluster et sur Hugging Face Jobs (où un arrêt annule le job). Une exécution envoyée vers une autre de vos machines est jugée par cette machine, qui doit avoir un Hydor connaissant les règles (sinon l’exécution y est arrêtée et vous en êtes informé), et une règle qui compare avec une autre exécution ne peut nommer qu’une exécution de cette machine.

## Ce que les agents peuvent utiliser : les heures de GPU

Les **Heures de GPU** d’une exécution sont ses GPU multipliés par les heures d’exécution : 4 GPU pendant 6 heures font 24. Une exécution sans GPU n’en compte aucune.

### Avant le démarrage d’une exécution

La carte par laquelle un agent vous interroge indique ce que l’exécution peut utiliser :

- « Au plus 24 heures de GPU (4 GPU × 6 h) » quand l’exécution a une limite de durée (pour un balayage : « Au plus 24 heures de GPU (12 exécutions × 1 GPU × 2 h) ») ;
- sinon « Environ 3 heures de GPU, d’après sa dernière exécution », selon la durée de la dernière exécution terminée de la même commande dans le même dossier ;
- sinon « Pas de limite de durée : elle s’exécute jusqu’à sa fin ».

Une limite de durée compte partout où l’exécution va, y compris sur un ordinateur joint par simple SSH.

### Un budget pour un plan

Au lieu d’une carte pour chaque exécution, un agent peut demander une seule fois les heures de GPU dont son plan a besoin : « Autoriser 36 heures de GPU d’exécutions ? », avec le motif et « Les exécutions de cette session qui restent dans cette limite démarrent sans vous redemander. », et **Autoriser** ou **Ne pas autoriser**. Rien ne démarre pour autant.

- Une fois que vous l’avez autorisé, les exécutions de cette session démarrent sans carte tant que ce qui suit reste dans le budget : ce que ses exécutions ont utilisé depuis, plus les limites de durée de celles qui attendent ou s’exécutent, plus celle de la nouvelle.
- Avec un budget, toute exécution sur un GPU a besoin d’une limite de durée.
- Une exécution qui dépasserait le budget demande sur la carte ordinaire, qui indique aussi « Le budget de 36 heures de GPU de cette session en a encore 4 ».
- Un nouveau budget remplace l’ancien, et il prend fin quand la session est supprimée.
- Une recherche ([Évolution](#evolve-searching-for-a-better-version)) fait toujours l’objet d’une demande à part.

### Une limite pour tous les agents

Dans [Où vont les exécutions](/experiments?places=1), **Exécutions des agents : au plus N heures de GPU en sept jours** fixe ce que les exécutions des agents sur les GPU de cet ordinateur peuvent utiliser sur n’importe quelle période de sept jours (vide : pas de limite, comme au départ). Elle s’applique aussi dans les sessions en accès complet.

- **Sont comptées** les exécutions des agents : celles lancées par une session (y compris l’agent d’une tâche planifiée et l’[agent d’astreinte](#the-agent-on-call)), par une étape d’une app, par le score d’un objectif ou par une évolution lancée par un agent.
- **Ne sont jamais comptées ni retenues** les exécutions que vous lancez vous-même. Les exécutions sur un cluster ou sur une autre machine ne sont pas non plus comptées ici (une autre machine a sa propre limite), ni celles sur Hugging Face Jobs, qui coûtent de l’argent à la place (voir [Hugging Face Jobs](#hugging-face-jobs)).

Une fois la limite atteinte, la nouvelle exécution d’un agent sur un GPU est prise en compte mais **respectée** en attente : elle indique **Attend votre réponse**, avec « Attend votre réponse : les agents ont utilisé 100 heures de GPU sur 100 au cours des sept derniers jours », ne démarre pas et ne retient aucune autre exécution. Vous recevez une notification par jour, et l’agent est prévenu, afin qu’il puisse vous en parler au lieu d’en démarrer d’autres. Sur la page de l’exécution :

- **La laisser s’exécuter** démarre cette exécution quand son tour vient, au-delà de la limite.
- **Modifier la limite…** ouvre Où vont les exécutions.

Les exécutions retenues démarrent d’elles-mêmes, la plus ancienne d’abord, quand les sept jours laissent de nouveau de la place, ou quand vous relevez ou videz la limite. Le fait qu’une exécution soit retenue se décide au moment où elle va démarrer, d’après ce que les exécutions des agents ont utilisé à ce moment : avec 99 heures utilisées sur 100, les exécutions qui trouvent un GPU libre peuvent démarrer, et celles encore en file une fois 100 dépassées sont retenues.

Un nouveau score ou une nouvelle recherche d’un agent est refusé tant que la limite est atteinte. Un score ou une recherche déjà en cours s’arrête aussi à la limite :

- Les exécutions qui le calculent (pour une recherche lancée par un agent, ou pour un objectif) sont retenues comme les autres, et la recherche attend son score.
- Sa page en donne la raison, dans les mêmes mots, avec le nombre d’essais déjà faits, et **La laisser s’exécuter** y permet de poursuivre toute la recherche au-delà de la limite.
- Vos propres scores et recherches ne sont jamais retenus.
- Un objectif ne décompte pas le temps pendant lequel son score est retenu de celui dont il dispose pour donner un score.

## Ce qu’enregistre une exécution

Chaque exécution garde une trace de ce qu’elle était et de ce qu’elle a fait :

![Détails et Code d’une exécution : son expérience, son statut, son début et sa fin, où elle s’est exécutée, sa graine, le commit et la branche de son code, et si quelque chose a changé depuis](images/experiments-run-record.webp)

- **Son code** : le commit et la branche du dépôt Git de son dossier, et s’il y avait des modifications non validées. Si c’est le cas, un patch de ces modifications (fichiers binaires exclus, 2 Mo au maximum), et le nombre de fichiers que Git ne suit pas. Voir [Son code](#its-code), plus bas.
- **Son environnement** : l’ordinateur ; le Python avec lequel la commande s’exécute et les versions de PyTorch, Transformers, JAX, TensorFlow et NumPy qui s’y trouvent (lues depuis les paquets, rien n’est importé) ; avec des GPU, les versions de CUDA et du pilote, ainsi que les noms des GPU.
- **Ses hyperparamètres et sa graine**, son **journal**, son **code de sortie**, et son propre dossier dans les **données** de l’app (son journal, son patch, son code de sortie et ses métriques).
- **Ce qu’elle a utilisé** (exécutions sur cet ordinateur) : pendant l’exécution, toutes les 10 secondes (toutes les 30 secondes après dix minutes), la mémoire GPU que ses propres programmes occupent sur chacun de ses GPU et le degré d’occupation de ces GPU, ainsi que le processeur et la mémoire de ses programmes (sous Linux).
  - Sa trace conserve le maximum utilisé, ainsi que ce que d’autres programmes occupaient sur ses GPU au démarrage et à la fin.
- **Ses métriques**, lues dans sa sortie au fur et à mesure (voir plus bas).
- **Où elle en est**, lorsque sa sortie l’indique : une barre de progression (celle de tqdm, telle que le Trainer de Hugging Face la dessine, ou une barre nommée d’après l’entraînement ou les étapes), « step 120/1000 », ou un total d’étapes qu’elle affiche (`total_steps`, `max_steps`, `num_training_steps`…) à côté de ses étapes.

### Ses métriques

Les métriques d’une exécution sont lues dans sa sortie au fur et à mesure, sous ces formes :

- des paires `key=value` (`loss=0.42`, comme les affichent les barres de progression de Lightning) ;
- un objet JSON sur une ligne (`{"step": 100, "loss": 0.42}`) ;
- les dictionnaires affichés par Python (comme les affiche le Trainer de Hugging Face) ;
- le format de Keras « loss: 0.41 - accuracy: 0.87 » ;
- le fichier de métriques.

L’étape provient de `step`, `global_step`, `iter` ou `epoch`. Pour chaque métrique, l’app garde la dernière valeur, la meilleure (plus basse est meilleure pour les pertes, les erreurs, la perplexité et les métriques semblables, d’après leur nom ; plus haute pour les autres) et une série pour les graphiques.

Une métrique affichée de nombreuses fois forme une courbe. Un nombre affiché une seule fois est une valeur (ses hyperparamètres au début, ses résultats à la fin). L’app garde jusqu’à 100 métriques : lorsqu’une exécution en affiche davantage, ses courbes sont gardées avant les nombres affichés une seule fois.

**Nombres dans les réponses d’un agent.** Un agent a pour consigne de ne rapporter que des nombres qu’il a lus dans l’enregistrement d’une exécution ou d’un score. Dans les réponses d’une session, vous pouvez voir lesquels il a lus :

- Un nombre que l’agent a lu dans l’enregistrement (avec `experiment_get`, `experiment_list`, `experiment_table`, `evaluation_score`, `evaluation_get` ou `experiment_try`) est affiché avec un **soulignement en pointillés**, dans une phrase ou dans une cellule de tableau. Pointez-le (ou touchez-le) pour afficher « nDCG@10 sur exécution bm25-base · exp-1 » : à qui il appartient, avec un lien vers la page de cette exécution, le score d’une évaluation ou le tableau des résultats.
  - Il est pris en compte lorsque c’est la même valeur à la précision donnée par la réponse : le 0.41234 de l’enregistrement correspond à 0.41, 0.412 et 0.4123 dans la réponse, et 41.2 % correspond à 0.412. Une seule décimale (0.4) ne correspond qu’à un enregistrement qui vaut exactement cela.
  - Les nombres entiers ne sont pris en compte que si l’enregistrement contient le même nombre entier sous le nom d’une métrique ; ni un nombre d’exécutions, ni une étape, ni une graine (seed), ni une année ne comptent donc.
  - La dernière valeur et la meilleure valeur d’une exécution, la moyenne, la dispersion et les graines d’un score, les moyennes et dispersions d’un tableau, ainsi que le gain par rapport au parent et à la référence sont tous pris en compte. Seul compte ce que la session avait lu avant cette réponse.
- Dans un tour où des enregistrements ont été lus, une valeur décimale ou un pourcentage qu’**aucun enregistrement ne contient**, dans la même phrase ou la même ligne de tableau qu’une métrique que les enregistrements contiennent, reçoit un petit **?** discret. Sa carte indique « Introuvable dans les exécutions lues par cette session » : il peut s’agir d’un nombre calculé à partir d’autres, ou d’un nombre que l’agent n’a pas lu. Les versions, les dates, les sommes d’argent, les tailles, les durées, les variations (« +0.031 », « improved par 12% »), les réglages (un taux d’apprentissage, p = 0.03), les numéros de section et les nombres entiers ne sont jamais marqués.
- Les nombres dans le code, les liens, les formules mathématiques et les cartes de réponse restent tels quels.

### Son code

Sur cet ordinateur (et sur vos autres machines), le code est lu **lorsque l’exécution est mise en file d’attente**, et c’est ce code qui s’exécute, même si le dossier change pendant l’attente (voir [Le code exécuté](#the-code-it-runs), plus bas). Pour une exécution sur un **cluster**, un essai ou une exécution qui évalue un score, le code est lu au démarrage.

Sur cet ordinateur, certains fichiers sont conservés avec l’exécution pour que vous puissiez l’exécuter de nouveau plus tard :

- Les fichiers que nomme sa commande et que Git ne suit pas ou ignore (un script non validé, un petit fichier de paramètres) sont copiés dans son dossier, sous `untracked/`. Ce que la commande écrit (les résultats d’une exécution précédente) et ses checkpoints (`--ckpt`, `--resume`) ne le sont pas.
- Les fichiers qui vous appartiennent, situés hors du dossier de l’exécution et nommés par la commande (par un chemin complet, un chemin avec `..` ou `~`), sont aussi copiés, sous `untracked/outside/` d’après leur nom, et listés comme la commande les a écrits : un script de votre dépôt principal exécuté depuis un worktree Git, par exemple.
- Ne sont pas copiés : les fichiers qu’un autre dépôt cloné ou worktree du même dépôt a validés sans changement au commit de l’exécution, les fichiers du système ou des paquets (sous `/usr`, `/opt`, `node_modules`, `site-packages`, les programmes d’un environnement virtuel…), et les données propres de l’app.
- Au total, 1 Mo au maximum par fichier et 5 Mo par exécution, et jamais un fichier qui semble contenir une clé ou un mot de passe.

Sa trace indique « Not in git, kept with the run » et précise lesquels étaient trop gros pour être conservés.

### Le code exécuté

Cela concerne une exécution sur cet ordinateur ou sur vos autres machines, dans un dépôt Git, sous Linux et macOS.

Une exécution peut attendre des heures un GPU, ou la nuit, pendant que le même dossier est modifié pour l’expérience suivante. Aussi, lorsqu’une exécution est mise en file d’attente, l’app garde également les autres fichiers du dossier que Git ne suit pas (et n’ignore pas) et qui sont du code ou des paramètres, dans les mêmes limites. Ce sont les fichiers `.py`, `.sh`, `.bash`, `.yaml`, `.yml`, `.toml`, `.cfg`, `.ini`, `.conf`, `.jinja`, `.j2`, `.sql`, `.r`, `.jl`, `.lua`, `.js`, `.ts` et `.mjs`.

Au démarrage de l’exécution, le code du dossier est comparé à cette copie :

```mermaid
flowchart TD
  A[L’exécution est mise en file d’attente : son code est conservé] --> B[L’exécution démarre : le dossier est comparé à ce code]
  B --> C{Le code a-t-il changé ?}
  C -- non --> D[Elle s’exécute dans son dossier comme d’habitude]
  C -- oui --> E[Elle s’exécute depuis une copie du code tel qu’il était en file d’attente]
  E --> F[À la fin, ce qu’elle a produit est déplacé dans votre dossier là où il n’y a encore rien]
```

- **Identique** : elle s’exécute dans son dossier, comme d’habitude.
- **Modifiée** (un fichier modifié, supprimé ou validé avec un autre contenu ; un fichier apparu depuis ne compte pas) : elle s’exécute depuis **une copie du code tel qu’il était en file d’attente**, faite dans le dossier propre de l’exécution.

#### Code ou données

Chaque fichier est classé comme **code** ou comme **données** lorsque l’exécution est mise en file d’attente. Les **données** ne sont jamais comparées, et dans une copie elles sont un lien vers votre propre fichier, si bien que ce qui est écrit atterrit dans votre dossier. Sont des données :

- tout ce que Git ne suit pas et qui n’est pas du code ;
- ce que la commande écrit : une redirection telle que `> log.txt` ou `| tee`, et la valeur d’une option dont le nom commence par `-o`, `--out`, `--save`, `--log`, `--result`, `--dump`, `--report`, `--write`, `--pred`, `--export`, `--checkpoint` ou `--ckpt` (dans un dossier ainsi nommé, tout sauf les sources des programmes), ainsi que ses fichiers de métriques et de scores ;
- tout fichier, suivi ou non, se terminant par `.csv`, `.tsv`, `.jsonl`, `.ndjson`, `.log`, `.out`, `.parquet`, `.feather`, `.pkl`, `.pickle`, `.pt`, `.pth`, `.ckpt`, `.safetensors`, `.npy`, `.npz`, `.h5`, `.hdf5`, `.db`, `.sqlite` ou `.sqlite3`.

Le **code**, c’est le reste : les fichiers que Git suit, les fichiers que nomme la commande et les autres fichiers non suivis dont l’extension est celle d’un code.

Ainsi, une série d’exécutions dont chacune réécrit un fichier de résultats s’exécute sur place. Une exécution qui réécrit du code ou des paramètres suivis (un `.json` suivi, par exemple) conduit bien les exécutions mises en file d’attente ensuite à utiliser une copie : écrivez les résultats dans des fichiers que Git ne suit pas ou ignore, ou nommez-les avec une option de sortie.

#### Dans la copie

- Les chemins de la commande qui désignent votre dossier mènent à la copie (la page de l’exécution affiche alors la commande sous **Run as**). `$HYDOR_CODE_DIR` est la copie et `$HYDOR_PROJECT_DIR` votre dossier (les deux désignent votre dossier dans les autres cas).
- La copie a son propre historique Git, qui emprunte celui de votre dépôt, si bien que `git rev-parse HEAD` y donne le commit mis en file d’attente ; rien ne change dans votre dépôt.
- À la fin de l’exécution, ce qu’elle a produit dans la copie (un nouveau dossier `results`, un nouveau fichier) est déplacé au même endroit dans votre dossier, mais seulement là où il n’y a rien : rien de ce qui vous appartient n’est jamais écrasé.
- Ce qui n’a pas pu être déplacé (il y a déjà quelque chose à cet endroit, l’exécution a mis un fichier à la place d’un lien, ou a modifié un fichier du code) reste dans la copie, et la page de l’exécution le liste. Le reste de la copie est supprimé. Les caches (`__pycache__`, `.pyc`) ne sont pas déplacés.
- Si le code était trop gros pour être conservé (un patch de plus de 2 Mo, ou du code et des paramètres au-delà des limites) et que le dossier a changé, l’exécution ne démarre pas sur un code que personne n’a choisi : elle échoue avec « Its code changed while it waited and was too large to keep as queued: run it again ».
  - Les gros fichiers de données et les checkpoints sont liés, pas conservés, et ne comptent pas.
- Un agent peut demander à la place le dossier tel qu’il est au démarrage de l’exécution (`code: "now"`) ; l’exécution l’indique alors. Un agent qui exécute de nouveau une exécution après un changement du code doit préciser lequel il veut, comme le demande **Exécuter de nouveau** : le code propre de l’exécution, ou le dossier tel qu’il est maintenant.
- Une exécution sur un **cluster** n’est pas concernée : son code est ce que son dossier y contient au démarrage.

## La page d’une exécution

Cliquez sur la ligne d’une exécution dans la **Vue d’ensemble** ou dans un tableau, ou sur l’indicateur du GPU qu’elle utilise. Sur ordinateur, la colonne reste visible à gauche. Sur un écran étroit, l’exécution occupe tout l’écran et une flèche permet de revenir en arrière. Le lien en haut à gauche ouvre l’expérience à laquelle appartient l’exécution ou, si elle n’en a pas, la **Vue d’ensemble**.

![La page d’une exécution : son nom avec une étoile et Exécuter de nouveau, la ligne d’état, les onglets Vue d’ensemble, Graphiques et Journal, puis ses métriques clés, ses hyperparamètres et ses détails](images/experiments-run.webp)

Sous le nom :

- où en est l’exécution parmi les tentatives (« La 4ᵉ tentative : la 3ᵉ a manqué de mémoire », avec un lien vers celle-ci ; sur une tentative plus ancienne, « Relancée sous le nom de » avec un lien vers l’exécution plus récente) ;
- **Ajouter une note**, une ligne de 500 caractères au plus sur l’exécution, pour qui la lira plus tard, modifiable sur place d’un simple appui (une note vide la supprime).

### L’en-tête et la ligne d’état

L’en-tête comprend :

- le nom de l’exécution et une étoile ;
- **Arrêter** tant qu’elle s’exécute ou attend (« Arrêt en cours » pendant l’arrêt) ;
- **Exécuter de nouveau**, qui ouvre Nouvelle exécution préremplie avec ses hyperparamètres, à modifier avant de la démarrer. Sur téléphone, **Exécuter de nouveau** se trouve dans le menu ⋯ ;
- **Plus** (⋯).

**Exécuter de nouveau** pose aussi des questions, lorsque c’est utile :

- **Code**, quand le code du dossier a changé depuis : **Son propre code**, choisi en premier, ou **Le dossier tel qu’il est maintenant** ;
- **Point de reprise**, pour une exécution interrompue qui indique comment la reprendre : **Reprendre là où elle s’est arrêtée** ou **Recommencer**.

**Plus** (⋯) propose **Archiver** ou **Rétablir** (une fois l’exécution terminée), **Copier la commande**, **Son dossier dans Fichiers**, **Afficher dans le Finder**, **Afficher dans l’Explorateur de fichiers** ou **Afficher dans le dossier** (dans l’app de bureau ; voir [Travailler avec des fichiers et des dossiers](/guide/files-git#work-with-files-and-folders)) et, une fois l’exécution terminée, **Supprimer la trace** (voir plus bas).

La ligne d’état indique :

- son état, avec sa durée une fois l’exécution terminée, son code de sortie lorsqu’il n’est pas 0, l’endroit où elle s’exécute, ses GPU et son heure de démarrage ;
- pendant l’exécution, si la sortie indique l’avancement : une barre, les étapes accomplies sur le total (« 9 120 sur 10 878 · 84 % ») et le temps restant approximatif, calculé d’après la durée écoulée jusqu’ici ;
- la raison de l’attente ou de l’échec ;
- pour une exécution retenue par la [limite d’heures de GPU des agents](#what-agents-may-use-gpu-hours), **La laisser s’exécuter** et **Modifier la limite…**.

Dessous se trouvent trois onglets : **Vue d’ensemble**, **Graphiques** (avec le nombre de courbes) et **Journal**.

### Vue d’ensemble

Dans la **Vue d’ensemble**, dépliez **Reproductibilité** pour consulter le code, la commande et l’environnement. Cette section est repliée à l’ouverture de la page.

- **Là où le problème est apparu en premier**, en tête, pour une exécution qui a échoué ou disparu, quand son journal le montre : la première trace d’appels Python (avec sa dernière ligne) ou la première ligne d’erreur, quelques lignes autour, et **Ouvrir le journal à la ligne N**, qui affiche le journal à partir de là.
  - Le manque de mémoire n’est donné comme raison que si le journal ou l’ordinateur le dit : « Elle a manqué de mémoire sur le GPU 2 : elle avait atteint 21,8 Go sur 24, et un autre programme y occupait 9,1 Go au démarrage ».
  - Une exécution tuée sans ce signe indique « Elle a été tuée (code de sortie 137) ».
- **Comment elle s’est terminée** : les dernières lignes de son journal, et **Ouvrir le journal** (omis lorsque ce sont les mêmes lignes).
- **Derniers résultats** présente jusqu’à six métriques de performance. Chaque tuile indique la dernière valeur, la meilleure si elle diffère et, si elle est disponible, une courbe. Cliquez sur une tuile avec une courbe pour ouvrir cette métrique dans l’onglet **Graphiques**.
  - Une exécution terminée d’une expérience construite sur une autre indique aussi, sous chaque nombre que la meilleure exécution du parent a également, l’écart au-dessus ou au-dessous de celui-ci (**+0,012 au-dessus de son parent**, ou **0,5 au-dessous de son parent** : en vert quand c’est mieux, en rouge quand c’est moins bien).
  - Un clic dessus ouvre cette exécution.
- **Hyperparamètres** : ceux qui lui ont été donnés ou qui ont été lus dans sa commande (une zone de recherche permet d’en trouver un quand ils sont nombreux).
- **Valeurs** : les nombres qu’elle a affichés une seule fois, par nom : ses hyperparamètres au début, ses résultats à la fin. **Tout afficher (N)** en montre plus de douze, avec une zone pour en trouver un.
- **Détails** : son expérience (un lien vers elle), son état, ses heures de début et de fin, sa durée, l’endroit où elle s’exécute, ses GPU, ce qu’elle a utilisé au maximum, la graine, la priorité, ses **Règles** (voir [Règles qui arrêtent une exécution ou vous préviennent](#rules-that-stop-a-run-or-tell-you) ; celles qui sont intervenues l’indiquent), la session qui l’a démarrée et l’exécution dont elle est une nouvelle exécution.
- **Code** : le commit et la branche, **Voir les modifications** pour le patch (ou « Rien n’a changé depuis » ; « Tout est commité » lorsque le dossier avait changé pendant l’attente), le nombre de fichiers que Git ne suit pas, et les noms de ceux que la commande utilise qui ont été conservés avec l’exécution ou qui étaient trop volumineux pour l’être (détails plus bas).
- **Commande** : la commande et le dossier, avec **Son dossier dans Fichiers**. Pour une exécution issue d’une copie dont la commande ou les variables pointaient vers la copie, **Exécutée comme** figure en dessous. La commande **Pour reprendre après un arrêt** s’affiche quand il y en a une, avec « Elle a repris à partir d’un point de reprise » au-dessus lorsque c’est le cas.
- **Environnement** : l’ordinateur, Python, les paquets et les GPU.
- **Ce qui s’est passé** : ses événements, avec leur heure : quand elle a attendu, démarré et terminé, ce que l’agent d’astreinte a vu et fait, avec **Ouvrir sa session**, celles de ses règles qui sont intervenues, et les lignes qu’elle a écrites dans `$HYDOR_NOTIFY_FILE` (**L’exécution a indiqué**).

Ce que **Code** indique en plus :

- Lorsque le dossier avait changé entre la mise en file et le démarrage, une phrase précise quel code a été exécuté (« Elle a exécuté le code tel qu’il était lors de la mise en file. Le dossier avait changé depuis : train.py, config.yaml et 2 autres. »), et, tant qu’elle s’exécute depuis une copie, que ce qu’elle écrit dans de nouveaux dossiers apparaît dans votre dossier à la fin.
- **Ouvrir son code** (pour une exécution de cet ordinateur qui a démarré) affiche le code dans **Fichiers** : tant qu’une exécution tourne depuis une copie, cette copie ; sinon le code tel qu’il a été conservé, reconstitué à ce moment-là (à côté de ce qui reste de sa copie, laissée dans l’état où l’exécution l’a quittée, pour que vous puissiez comparer les deux).
- Une exécution qui a laissé des fichiers dans sa copie les énumère, avec leur emplacement.

### Graphiques et Journal

**Graphiques** trace les courbes de l’exécution comme le fait l’onglet d’une expérience (voir [Graphiques](#charts)), pour cette exécution seule, et les relit toutes les quelques secondes pendant qu’elle s’exécute.

Dessous, **Système** montre ce qu’elle a utilisé au fil du temps, en minutes depuis son démarrage : mémoire GPU et utilisation du GPU pour chacun de ses GPU, processeur (100 % correspond à un cœur, donc quatre cœurs occupés font 400 %) et mémoire (repliée sur téléphone jusqu’à ce que vous l’ouvriez).

**Journal** affiche sa sortie, la plus récente en bas.

- Pendant l’exécution, **Suivre** garde les lignes les plus récentes à l’écran ; faites défiler vers le haut pour lire, et le suivi s’arrête.
- **Rechercher dans le journal** n’affiche que les lignes correspondantes (« 12 lignes correspondent »), et le suivi est suspendu pendant ce temps.

### Quand une exécution échoue

Une exécution qui a échoué, ou qui a disparu, affiche **Demander pourquoi à un agent** en haut (dans le menu ⋯ sur téléphone) : une nouvelle session dans le dossier de l’exécution lit sa trace et son journal, donne la cause en deux phrases et propose la plus petite correction. Elle ne modifie ni ne démarre rien avant votre accord.

### Arrêter une exécution

**Arrêter** envoie Ctrl-C aux programmes de l’exécution, puis les arrête plus brutalement s’ils ne sont pas terminés au bout de 10 secondes, ou du nombre de secondes demandé par l’exécution (voir [Arrêter et reprendre](#stopping-and-carrying-on)). Une exécution qui ne faisait qu’attendre est retirée de la file aussitôt.

### Supprimer la trace d’une exécution

**Supprimer la trace** demande d’abord confirmation et indique ce qui disparaît :

- la trace de l’exécution et son journal ;
- les fichiers qu’elle a écrits dans son propre dossier d’exécution (celui qu’elle trouve sous `$HYDOR_RUN_DIR`, comme les points de reprise et les scores par exemple), avec leur nombre, leur taille et les noms de trois d’entre eux au plus, les plus volumineux d’abord ;
- les copies de son code, sans les compter, sauf ce que l’exécution a laissé dans l’une d’elles. Les liens d’une copie sont supprimés, jamais ce vers quoi ils mènent.

Ce qu’elle a écrit dans le dossier du projet reste en place.

- Lorsque ces fichiers dépassent 100 Mo, **Conserver ces fichiers** apparaît aussi : la trace est quand même supprimée, les fichiers sont déplacés vers `kept-runs/` et l’identifiant de l’exécution dans le dossier de données de Hydor, à côté de son dossier d’expériences, et la fenêtre indique où ils sont allés.
- Supprimer la copie d’une exécution que garde une autre de vos machines ne retire que la copie, et l’exécution d’un cluster laisse sur le cluster ce qu’elle a écrit.

## L’agent d’astreinte

Sous **Plus d’options** → **Agent d’astreinte**, vous choisissez ce qui se passe quand quelque chose tourne mal :

| Choix | Ce qui se passe |
| --- | --- |
| **Désactivé** (par défaut) | Ce qui tourne mal est tout de même noté sur la page de l’exécution. |
| **Me prévenir** | Une notification à ce moment-là. |
| **Un agent s’en occupe** | Un agent démarre une session dans le dossier de l’exécution avec ce qui s’est passé, la fin du journal, la trace de l’exécution et **Ce que l’agent peut faire**, vos règles pour lui. Il agit dans ce cadre, puis vous dit en quelques lignes ce qui s’est passé et ce qu’il a fait. La page de l’exécution renvoie vers sa session. |

Il surveille les cas suivants (tous, sauf si vous en décochez) :

- **NaN** : une métrique qui devient NaN ou infinie, ou une perte NaN dans le journal.
- **Mémoire insuffisante** : les messages de CUDA et `OutOfMemoryError`, ou le programme tué avec le code de sortie 137 pour cause de mémoire.
- **Un blocage** : aucune nouvelle sortie pendant 30 minutes, ou le nombre de minutes que vous fixez.
- **Un plantage** : un code de sortie autre que 0, ou un processus qui est mort.
- **Divergence** : une perte plus de deux fois supérieure à la meilleure, cinq mesures de suite.

Si elles sont laissées vides, les règles sont : « Lis le journal et le code. Si une correction est claire et sûre, relance l’exécution avec experiment_run (depuis le dernier point de reprise s’il y en a un), en changeant le moins de choses possible. Ne supprime jamais de fichiers ni de points de reprise. Puis dis à l’utilisateur en quelques lignes ce qui s’est passé et ce que tu as fait. »

L’agent est celui qui a démarré l’exécution (lorsqu’un agent l’a fait), sinon l’agent et le modèle que vous avez choisis en dernier sur la page de démarrage. Un seul agent s’occupe d’une exécution à la fois, et trois au plus entrent en astreinte en une heure : au-delà, vous en êtes simplement informé.

## Notifications

Vous êtes prévenu quand une exécution se termine ou échoue (sauf si vous décochez ces cas), quand une métrique franchit la valeur que vous avez fixée, et par l’agent d’astreinte. Une notification ouvre la page de l’exécution.

- Un balayage ne vous prévient qu’une fois, quand toutes ses exécutions sont terminées, avec son meilleur réglage (ses graines moyennées), ou le nombre que toutes ses exécutions ont donné lorsqu’elles ont donné le même. Sa notification ouvre l’expérience du balayage sur son onglet **Hyperparamètres**.
- Huit notifications au plus sur des exécutions arrivent en dix minutes ; au-delà, une seule vous dit combien d’autres il y a eu.

Sans l’agent d’astreinte, vous êtes tout de même prévenu, une fois par exécution, lorsqu’une exécution n’a rien affiché pendant 30 minutes ou que sa perte est devenue NaN. Une session qui a demandé à être informée de l’exécution (report) est prévenue aussitôt d’un NaN, d’un blocage ou d’une perte qui monte, sous la forme **Experiments · A run needs a look**.

### Ce que dit une exécution en cours de route

Une longue exécution sur cet ordinateur ou sur l’une de vos autres machines peut aussi dire des choses en cours de route. Chaque ligne qu’elle ajoute au fichier désigné par `$HYDOR_NOTIFY_FILE` (une évaluation en cours d’exécution, un point de reprise enregistré) est :

- un événement dans **Ce qui s’est passé** (les 100 premiers ; les autres sont comptés) ;
- un message envoyé à la session qui l’a démarrée, qu’elle ait demandé ou non à être informée de la fin de l’exécution, sous la forme **Experiments · A run says**.

Les règles pour ces lignes :

- Une ligne est une ligne complète, sans espaces superflus, de 500 caractères au plus.
- Un message au plus arrive par exécution toutes les 10 minutes : les lignes intermédiaires sont regroupées, les 10 dernières sont envoyées avec le nombre de lignes précédentes laissées de côté.
- Le message précise que le programme de l’exécution les a écrites, pas vous, et qu’il s’agit de données, pas d’instructions.
- Une exécution qu’aucune session n’a démarrée vous prévient plutôt avec une notification.
- Un essai et une exécution qui note une évaluation n’ont pas ce fichier, et l’exécution d’un cluster non plus ; sur une autre machine, les lignes et les notifications sont celles de cette machine.

### Quand une exécution se termine

Une exécution qu’un agent a démarrée avec « préviens-moi quand elle se termine » (report) envoie aussi un message à cette session à sa fin, afin que son agent puisse continuer à partir de là.

- Les exécutions d’une même session qui se terminent à peu d’intervalle, ou pendant que son agent travaille, sont annoncées en un seul message, sous le nom de leurs expériences, avec les nombres les plus importants.
- Les exécutions qui ne diffèrent que par leur graine tiennent en une ligne, avec la moyenne et la dispersion de chaque nombre sur l’ensemble, et une graine échouée ou arrêtée y est signalée.
- Lorsque l’expérience de l’exécution est construite sur une autre, le premier nombre indique l’écart au-dessus ou au-dessous de la meilleure exécution terminée du parent (`nDCG@10 0.431 (+0.012 over its parent “BM25 base”)` ; pour des graines, leur moyenne par rapport à celle-ci).
- La durée d’une exécution est indiquée lorsqu’elle a duré une minute ou plus, ou qu’elle a échoué ; au-delà de 20 lignes, le message compte ce qui reste dans chaque expérience.
- Le message arrive après le tour de l’agent lorsqu’il est au travail, et une exécution que l’agent a lue depuis sa fin est omise.
- Dans la conversation, il apparaît sous la forme d’une seule ligne, **Experiments · Runs ended**, qui s’ouvre d’un clic. C’est une notification propre à l’app, pas un message de vous : rien de la mémoire ni du wiki ne s’y ajoute (ni aux messages d’un objectif).

## Titres, descriptions et catégories

Chaque expérience a un titre (quelques mots simples : ce qui est entraîné ou évalué, sur quoi, et ce qui varie), une description (une à trois phrases) et une catégorie (un à trois mots qui désignent le domaine ou la tâche, comme « Modélisation du langage »). Ils s’affichent sur sa page et dans la liste des expériences, si bien qu’un nom comme `e7-pretrain` devient une ligne compréhensible, et que la zone de recherche (Ctrl+K) et **Rechercher une expérience** retrouvent une expérience grâce à eux.

Qui les écrit :

- **Le modèle d’appoint** ([Paramètres → Agents → Modèles](/settings?s=models&find=Helper%20model)) les écrit pour une expérience qui n’en a pas, peu après sa première exécution (et pour vos anciennes expériences, un peu après le démarrage de l’app).
  - Il lit les noms, les commandes, les hyperparamètres et les noms de métriques de certaines de ses exécutions.
  - Lorsqu’il les a écrits et que l’expérience a doublé son nombre d’exécutions (au moins 4), il les réécrit, au plus une fois toutes les six heures.
- **Un agent** qui lance des exécutions donne à l’expérience un titre, une description et une catégorie quand il lance les premières exécutions, puis à nouveau quand ce qu’elle teste change (l’outil experiment_describe).
- **Vous** : **Modifier le titre et la description** dans le menu ⋯ de l’expérience ouvre une fenêtre avec **Titre**, **Description** et **Catégorie** (elle suggère les catégories déjà utilisées), ainsi que **Expérience parente**, **Modifications** et **Enseignements** (voir plus bas). **Les réécrire** demande une nouvelle version au modèle d’appoint, qui remplace l’existante.

Ce que vous ou un agent avez écrit n’est jamais remplacé automatiquement ; seul **Les réécrire** le fait. Les exécutions d’une [session confidentielle](/guide/sessions#keep-a-session-confidential) ne sont lues que par un modèle d’appoint qui tourne sur cet ordinateur ; s’il n’y en a pas, leur expérience reste telle quelle.

## Expériences construites sur d’autres

Un travail se lit comme un arbre d’expériences, chacune construite sur une autre en changeant une seule chose. Une expérience peut indiquer :

- sur quelle expérience elle est construite (son **parent**) ;
- l’unique chose qu’elle **modifie** par rapport à elle (200 caractères au plus) ;
- ce qu’elle a **enseigné** (400 au plus, écrit une fois que ses exécutions ont répondu à sa question, chiffres à l’appui).

Une expérience qui s’appuie sur une autre apparaît sous celle-ci dans la barre latérale. Retrouvez **Basé sur**, **Modifications :**, **Enseignements :** et **Construit à partir de ceci :** dans l’onglet **Résultats**.

Le parent doit être une expérience existante, et la chaîne des parents ne doit pas revenir à l’expérience elle-même : on vous le signale si c’est le cas. Qui les définit :

- **Un agent** renseigne **parent** et **modifications** quand il lance les premières exécutions d’une expérience qui s’appuie sur une autre, et **enseignements** une fois que ses exécutions ont répondu à la question (l’outil experiment_describe). Le modèle d’appoint ne les écrit jamais.
- **Vous** : **Modifier le titre et la description** dans le menu ⋯ de l’expérience propose **Expérience parente** (une liste de vos autres expériences ; **Aucun** la retire), **Modifications** et **Enseignements**.

Le gain par rapport au parent est calculé par l’app, pas par un modèle.

- La référence du parent est sa meilleure exécution terminée sur la métrique (une exécution que vous avez archivée ne compte pas).
- Le sens du mieux est décidé comme partout dans Expériences : d’après l’indication de l’exécution elle-même, sinon d’après le nom de la métrique (une perte plus basse est meilleure).
- Sur la page de l’exécution, l’écart figure sous **Derniers résultats**. Le message que reçoit la session à la fin de l’exécution l’indique à côté de la première valeur.
- Les réponses destinées aux agents (experiment_get et experiment_list) comportent le parent, ce qu’elle modifie et ce qu’elle a enseigné, les expériences construites dessus, et le gain avec l’exécution de référence.
- Les expériences qui n’ont jamais eu de parent fonctionnent comme avant.

## Comparer des exécutions

Cochez les cases des exécutions voulues dans la **Vue d’ensemble** ou dans un tableau d’exécutions. La case de l’en-tête du tableau sélectionne toutes les exécutions affichées. La barre du bas indique le nombre d’exécutions choisies (« 3 sélectionnées ») et les actions possibles.

- **Comparer** (à partir de 2 exécutions, jusqu’à 8) ;
- **Étoile** (ou **Retirer l’étoile**) ;
- **Archiver** (ou **Rétablir**) ;
- **Arrêter** (quand certaines sont en cours ou en attente ; la demande de confirmation indique leur nombre) ;
- **Supprimer** (celles qui sont terminées, par la même fenêtre que **Supprimer la trace** pour une seule exécution) ;
- **Créer un tableau** ;
- × pour tout décocher.

Sur un téléphone, ces actions se trouvent derrière **Actions**, dans une feuille qui monte du bas. Les exécutions cochées le restent quand vous passez d’une expérience à l’autre, ce qui permet de comparer des exécutions d’expériences différentes. **Comparer** ouvre une fenêtre, « Comparer 3 exécutions », avec :

![La fenêtre Comparer pour trois exécutions : chaque exécution avec la couleur de sa courbe, et un tableau de leurs métriques où la meilleure valeur de chaque ligne est en gras](images/experiments-compare.webp)

- Les exécutions, chacune avec la couleur de sa courbe.
- **Métriques** : toutes les métriques que possède l’une d’elles, une colonne par exécution, la meilleure valeur de chaque ligne en gras. Les 15 premières s’affichent ; **Tout (N)** affiche le reste.
- **Hyperparamètres** : l’expérience, la commande, le dossier, le lieu d’exécution, le commit, la graine et les GPU, et chaque hyperparamètre, côte à côte. **Uniquement les différences** (activé au départ) masque les lignes identiques dans toutes les exécutions ; une différence est signalée.
- **Graphiques** : les courbes des exécutions, un graphique par métrique, une ligne par exécution.

Le menu ⋯ d’une expérience propose aussi **Comparer les 6 dernières**, et son onglet **Hyperparamètres** **Comparer les 6 meilleures**.

### Essayer de le réfuter

Avant de compter sur un gain, **Essayer de le réfuter**, en bas de cette fenêtre, confie à un agent qui n’a fait aucun du travail la tâche de l’expliquer autrement.

1. Vérifiez **Le résultat à tester** (une phrase, préremplie à partir des exécutions choisies : modifiez-la pour dire ce que vous voulez).
2. Choisissez la **Référence** et qui la lance (**Lancée par**).
3. Cliquez sur **Début**.

L’agent cherche d’autres explications (graines favorables, référence non réglée, fuite de données, bug de métrique), exécute des contrôles dans une expérience à part, sur une copie de votre code et en demandant avant d’utiliser beaucoup de temps GPU, ne corrige rien, et conclut par « Elle tient », « Elle tient en partie » ou « Elle ne tient pas », avec ce qu’il a essayé (les exécutions sur d’autres machines sont écartées).

## Évaluations : noter toujours de la même façon

Une évaluation est la façon dont un projet tient ses scores : une commande et un nombre, scellés, afin que chaque exécution et chaque agent soient notés de la même manière.

- Les fichiers qui forment le calcul du score et les données sur lesquelles il porte sont scellés, et aucun score n’est donné tant qu’ils diffèrent.
- Chaque score est calculé par l’app à partir de sa propre exécution de la commande scellée, si bien que deux nombres peuvent être comparés sans se demander comment chacun a été obtenu.

Sur un ordinateur, la colonne liste les évaluations sous **Évaluations**, au-dessus des expériences, chacune avec :

- son dernier score et sa position par rapport à la référence (« 0.431 · meilleur de 0.019 »), ou
- « Aucun score pour l’instant », « Calcul du score… » pendant qu’un score est calculé, « Évolution · 37 sur 200 » pendant que [Faire évoluer](#evolve-searching-for-a-better-version) travaille dessus, ou « modifiée » avec une marque ambre quand ses fichiers diffèrent.

Sur téléphone, ouvrez les évaluations depuis la **Vue d’ensemble**.

### La configurer

Cliquez sur **Plus** (⋯) en haut, puis sur [**Nouvelle évaluation**](/experiments?new=evaluation). La fenêtre comporte quatre parties :

- **Ce qu’elle note** :
  - son **Nom** et le **Dossier** (un projet, en général un dépôt git) ;
  - la **Commande qui calcule le score** (par exemple `python eval.py --split dev --seed {seed}` : écrivez `{seed}` à l’endroit de la graine, pour noter avec plusieurs graines) ;
  - **Le nombre qui compte**, tel que la commande l’affiche (`ndcg@10` pour `ndcg@10=0.412`) ;
  - **Plus c’est élevé, mieux c’est** ou **Plus c’est bas, mieux c’est**.
- **Ce qui ne doit pas changer** : les fichiers et dossiers qui forment le calcul du score et ses données. Saisissez-en un et cliquez sur **Ajouter**, ou touchez ceux des **Suggestions tirées de votre commande**. Avec `{seed}` dans la commande, **Graines** indique lesquelles (1, 2, 3 si vous ne les changez pas).
- **Test final** (facultatif) : sa propre commande, et un **Dossier réservé** en dehors du projet, auquel seul le test final accède : les agents qui travaillent dans le projet ne l’y voient pas. La commande le trouve sous `$HYDOR_HELD_OUT`.
- **Où elle s’exécute** : les GPU dont chaque exécution a besoin, leur mémoire libre et une limite de temps. Ses exécutions attendent leur tour sur cet ordinateur comme les autres.

**Créer et sceller** scelle les fichiers (les gros dossiers prennent un moment) et ouvre la page de l’évaluation. Vous ne savez pas quoi renseigner ? **La configurer avec un agent**, en haut de la fenêtre, lance une demande dans ce dossier : l’agent lit comment vous entraînez et évaluez, et propose l’évaluation, qui n’est créée que si vous acceptez.

### La page de l’évaluation

Sous son nom figurent le nombre, le sens du mieux, les graines et la commande (touchez-la pour la voir en entier), puis « Scellée le 24 nov. : 4 fichiers, tous inchangés ».

![La page d’une évaluation : la commande scellée, les tuiles de la référence, du dernier score et du test final, et un graphique de ses scores dans le temps avec la référence en pointillés](images/experiments-evaluation.webp)

Trois tuiles suivent :

- **Référence** : le score auquel les autres sont comparés. Au début, elle indique « Pas encore mesurée » : cliquez sur **Mesurer la référence**. **Mesurer à nouveau** se trouve dans son menu.
- **Dernier score** : son nombre, sa branche et sa position par rapport à la référence (« meilleur de 0.019 que la référence » ; « Identique à la référence, dans la marge de bruit » quand la différence pourrait facilement être due au hasard), avec la fréquence à laquelle le hasard seul donnerait une telle différence.
- **Test final** : **En ajouter un**, **Exécuter le test final…**, ou son nombre et le nombre de fois où il a été exécuté depuis le scellement.

À partir de deux scores, un graphique montre chacun dans le temps, avec sa dispersion selon les graines et la référence en ligne pointillée. **Faire évoluer…** dans le menu ⋯ de la page lance la recherche d’une meilleure version ([Faire évoluer](#evolve-searching-for-a-better-version)), et dès qu’il y en a une, **Faire évoluer** les liste entre le graphique et les scores.

**Scores** les liste, du plus récent au plus ancien : quand, où (branche et commit, « avec des modifications non validées » le cas échéant), qui l’a demandé, le score et la comparaison. Le menu d’un score propose :

- **Utiliser comme référence** ;
- d’ouvrir ses exécutions ;
- de l’arrêter ou de le supprimer.

Supprimer un score, ou l’évaluation (**Supprimer…** dans le menu ⋯ de la page), supprime aussi ses exécutions, et indique ce qu’elles ont écrit dans leurs propres dossiers d’exécution, avec **Conserver ces fichiers** quand cela dépasse 100 Mo, comme pour la suppression d’une exécution. Quand un score a échoué parce que la commande n’a pas affiché le nombre, les noms qu’elle a affichés sont indiqués : touchez-en un pour l’utiliser à la place (cela scelle à nouveau).

**Calculer le score maintenant** note le dossier. Quand le dépôt a des worktrees git, l’app demande « Noter le contenu de quel dossier ? » : le dossier lui-même ou l’un des worktrees, désigné par sa branche. Une évaluation peut noter son propre dossier, un dossier qu’il contient, ou un worktree git du même dépôt.

### Quand les fichiers scellés changent

Si un fichier scellé diffère, un avis ambre indique lequel, et les scores attendent qu’ils soient rétablis. Vous avez trois choix :

- **Voir ce qui a changé** : chaque fichier marqué Modifié, Manquant ou Nouveau fichier, avec ce qui a changé dedans.
- **Les rétablir** : écrit les copies scellées par-dessus, et indique ce qu’il n’a pas pu rétablir et pourquoi (les fichiers ajoutés depuis restent).
- **Sceller à nouveau…** : accepte les fichiers tels qu’ils sont maintenant.
  - Les scores précédents ne sont plus comparés aux nouveaux (ils restent, repliés sous **Avant le nouveau scellement**), et la référence doit être mesurée à nouveau.
  - Modifier la commande, le nombre ou les fichiers scellés avec **Modifier…** scelle aussi à nouveau.

### Le test final

**Exécuter le test final…** (sur sa tuile ou dans le menu de la page) indique les performances réelles de votre travail sur des données sur lesquelles rien n’a été réglé. Chaque consultation vous apprend un peu moins, alors exécutez-le quand vous pensez avoir terminé ; la fenêtre indique combien de fois il a été exécuté depuis le scellement. Quand il y a des worktrees git, elle demande aussi sur lequel l’exécuter (**Sur le contenu de**).

### Ce que les agents peuvent faire

Les agents peuvent :

- lire les évaluations ;
- demander un score de leur dossier (l’app exécute elle-même la commande scellée ; ils rapportent ce nombre, pas le leur). Sans référence pour l’instant, la réponse donne aussi les derniers scores d’autres dossiers et branches, pour qu’ils puissent comparer sans tout réexécuter ;
- proposer une nouvelle évaluation (vous en voyez chaque partie sur une carte, et elle n’est créée que si vous acceptez) ;
- rétablir des fichiers scellés.

Ils ne peuvent pas en créer ou en sceller une eux-mêmes, définir la référence, ni exécuter ou lire le test final. Tant que votre [limite d’heures GPU pour les agents](#what-agents-may-use-gpu-hours) est atteinte, leurs scores d’une évaluation qui utilise un GPU sont refusés.

Les exécutions lancées dans le dossier d’une évaluation indiquent sur leur page si ses fichiers étaient tels que scellés au moment du lancement, et un tableau d’exécutions marque d’un signe ambre celles où ce n’était pas le cas. Une exécution qui a noté une évaluation renvoie vers elle.

## Faire évoluer : chercher une meilleure version

**Faire évoluer** essaie de nombreuses petites modifications sur les fichiers que vous indiquez, évalue chacune avec l’évaluation et garde la meilleure. Vos propres fichiers ne sont pas touchés : chaque modification est essayée dans une copie propre à l’app, créée à partir de votre dernier commit. Elle utilise le [modèle d’appoint](/guide/agents-models#choose-the-helper-model) de l’app pour écrire les modifications, chacune étant construite sur l’une des meilleures versions trouvées jusque-là.

```mermaid
flowchart TD
  A[Votre version est évaluée sur chaque graine] --> B[Le modèle écrit une modification d’une des meilleures versions]
  B --> C[La modification est essayée dans une copie et évaluée sur une graine]
  C --> D{Fait-elle mieux que sa lignée de travail ?}
  D -- non --> E[Elle reste dans la liste avec son score]
  D -- oui --> F[Elle est évaluée sur toutes les graines]
  F --> G{Serait-ce un nouveau meilleur résultat ?}
  G -- non --> E
  G -- oui --> H[Un relecteur lit la modification]
  H --> I{Le gain est-il réel ?}
  I -- non --> J[Non compté]
  I -- oui --> K[Nouveau meilleur résultat]
  E --> L{Faut-il s’arrêter ?}
  J --> L
  K --> L
  L -- non --> B
  L -- oui --> M[Retenir la meilleure version sous forme de branche]
```

Cela vaut la peine pour un fichier dont l’évaluation sait bien mesurer la qualité : une heuristique, une fonction de score, un prompt, une routine lente. Ce n’est pas le cas quand l’évaluation est faible (peu d’exemples, un nombre facile à manipuler) : une recherche trouve les failles de ce qui la note, donc définissez un [test final](#the-final-test) sur des données que la recherche ne voit jamais.

### En lancer une

Ouvrez la page de l’évaluation, cliquez sur ⋯ puis sur **Faire évoluer…**. La fenêtre demande :

- **Que peut-elle modifier ?** Saisissez un fichier et cliquez sur **Ajouter**, ou touchez ceux proposés sous **Suggéré** : jusqu’à 8 fichiers texte qui sont committés et n’ont pas été modifiés depuis. Un fichier que l’évaluation protège ne peut pas être modifié : vous en êtes averti.
- **Que doit-elle essayer ?** (facultatif) : quelques lignes, par exemple « Rendre le reranker plus rapide sans perdre en nDCG@10 ».
- **Combien d’essais** : 50, 100, 200, ou **Autre** pour un nombre de votre choix (de 10 à 2 000).
- **Début** : **Quand un GPU est libre**, ou **Ce soir**.
  - **Ce soir** ne fonctionne que pendant vos heures de nuit (voir [Exécutions qui attendent la nuit](#runs-that-wait-for-the-night)), sur autant de nuits que nécessaire.
  - En journée, il affiche **Attend la nuit (à partir de 23 h 00)** et ne sollicite pas le modèle ; **Arrêter au bout de (heures)** ne compte que les nuits, et la notification du matin indique où elle en est arrivée.
- Sous **Plus** : **Arrêter au bout de (heures)**, **Combien à la fois** (de 1 à 4) et **Arrêter quand ce nombre d’essais d’affilée n’a rien apporté de mieux** (40 sauf modification).

Cliquez sur **Début**. Elle évalue d’abord votre point de départ, avec toutes les graines de l’évaluation, puis commence. Une évaluation sans référence affiche **Mesurer la référence** au lieu de **Début**.

### Lire sa page

Sa ligne sous **Faire évoluer** sur la page de l’évaluation indique « En cours · 37 essais sur 200 », « Terminée · 0,035 de mieux qu’au départ » ou « Arrêtée » ; cliquez dessus pour l’ouvrir.

![La page d’une évolution : les tuiles du départ, du meilleur résultat jusqu’ici et des essais, un graphique de chaque essai avec le meilleur résultat jusqu’ici en escalier, et la liste de ce qu’elle a essayé](images/experiments-evolve.webp)

En haut figurent son objet, son état (par exemple « Terminée : aucun nouveau meilleur résultat sur les 40 derniers ») et :

- **Pause** ou **Reprendre** ;
- **Arrêter** (elle ne peut plus être reprise ensuite) ;
- ⋯ avec **Supprimer…** : ses essais, leurs scores et ses copies de travail disparaissent ; une branche que vous avez retenue reste ; il indique ce que leurs exécutions ont écrit dans leurs propres dossiers d’exécution, avec **Conserver ces fichiers** quand cela dépasse 100 Mo.

Trois tuiles suivent :

- **Début** : le score de votre version.
- **Meilleur résultat jusqu’ici** : le meilleur score, de combien il dépasse le départ, une ligne sur ce qui a changé et **Voir la modification**.
- **Essayé** : combien sur combien, combien ont échoué et combien de fois un modèle a été sollicité.

Un graphique montre chaque essai dans l’ordre. Un premier score rapide (**Première graine seulement**) est plus léger qu’un score vérifié avec **Toutes les graines** ; les essais ratés sont des marques en bas, le **Meilleur résultat jusqu’ici** est une ligne en escalier et le **Début** une ligne en pointillés. Cliquez sur un point pour ouvrir cet essai.

#### Ce qu’elle a essayé

**Ce qu’elle a essayé** liste les essais, du plus récent au plus ancien. Chacun indique ce qu’il a modifié, son score (ou la raison de son échec), sa position par rapport au départ, la version sur laquelle il est **Basé sur** et le **Modèle** qui l’a écrit (**Rapide**, ou de temps à autre **Fort**).

- Un essai reçoit d’abord un score rapide, sur une graine. Seul celui qui dépasse le meilleur de sa lignée de travail est vérifié avec toutes les graines, et seul ce score complet peut en faire le meilleur.
- **Nouveau meilleur résultat** marque ceux qui étaient les meilleurs au moment où ils ont été évalués, **Meilleur** le meilleur actuel.
- Ouvrez un essai pour voir sa modification, fichier par fichier, et **Retenir celui-ci**.

#### La relecture

**Chaque nouveau meilleur résultat est relu avant d’être compté.** Un essai dont le score complet ferait le meilleur de sa lignée de travail affiche **Relecture en cours…** pendant qu’un modèle qui n’a écrit aucune des modifications lit ce qui a changé, la fin de son journal et la façon dont ses exécutions se comparent à celles du départ (leur durée, la mémoire GPU utilisée, le fait qu’elles affichent le nombre plus souvent).

Il cherche un score obtenu sans amélioration réelle :

- les fichiers modifiés qui affichent ou écrivent eux-mêmes le nombre,
- la lecture des données de l’évaluation,
- l’ajustement aux exemples évalués,
- ou le fait de faire moins de travail en le dissimulant.

La relecture donne l’une de ces marques :

| Marque | Signification |
| --- | --- |
| **Non compté** | Le relecteur a trouvé une telle astuce. L’essai reste dans la liste avec son score et la raison du relecteur, mais il ne devient jamais le meilleur et aucun essai suivant n’est construit dessus. |
| **Douteux** | Le relecteur a eu un doute, et l’essai compte quand même. |
| **Non relu** | Le relecteur n’a pas pu le relire (le modèle était injoignable, ou la recherche s’est arrêtée avant). |

Ouvrez un essai pour lire sa **Relecture**. Quand vous estimez que le relecteur s’est trompé sur un essai qu’il n’a pas compté, **Compter quand même** le compte, et il peut alors devenir le meilleur.

#### Ce qu’elle a trouvé

**Ce qu’elle a trouvé est ajouté aux résultats du projet.** Quand une recherche est terminée, ou arrêtée après avoir trouvé une meilleure version, l’app enregistre un [résultat](/guide/memory#findings-what-was-tried-and-what-came-of-it) pour le projet. Il indique :

- si une version a dépassé le départ,
- la modification de la meilleure,
- son score par rapport à celui du départ sur les graines,
- combien d’essais ont été faits,
- et qu’un meilleur résultat choisi parmi de nombreux essais obtiendra probablement un score plus faible sur de nouvelles données.

Les agents consultent les résultats avant d’essayer quelque chose, afin de ne pas refaire la même recherche à l’aveugle. Rien n’est enregistré tant que la mémoire est désactivée.

### Retenir la meilleure version

**Retenir la meilleure version** (et **Retenir celui-ci**) demande d’abord confirmation, puis crée une branche dans votre dépôt avec cette version : les fichiers que vous avez extraits ne sont pas touchés. La page conserve « Retenue comme <branche> », qui l’ouvre sur la [page Git](/git). Retenir à nouveau ajoute un commit à la même branche. Quand le relecteur a eu un doute sur cette version, ou n’a pas pu la relire, la question le précise.

Le test final n’a pas vu la version que vous avez retenue. Pour la vérifier dessus, basculez votre dossier sur la branche (ou créez-en un worktree Git) et cliquez sur **Exécuter le test final…** sur la page de l’évaluation.

### Ce que cela coûte

Chaque essai exécute l’évaluation (une graine, puis toutes quand il est prometteur) et sollicite un modèle une fois, ou deux quand sa première réponse est inutilisable. Un essai qui deviendrait un nouveau meilleur résultat est aussi lu une fois par le modèle fort, le relecteur. Avec des GPU, ses exécutions font la queue comme toutes les autres.

**Pause** arrête les nouveaux essais, et **Arrêter au bout de (heures)** ainsi que « aucun mieux d’affilée » l’empêchent de continuer pour rien.

Les agents peuvent en lancer une avec votre accord sur une carte (qui indique le maximum d’heures de GPU qu’elle peut utiliser quand l’évaluation a une limite de temps), et suivre son déroulement.

Ils ne peuvent ni en supprimer une ni compter un essai que le relecteur n’a pas compté, et ne peuvent ni démarrer ni reprendre une évolution qui occupe un GPU quand votre [limite d’heures de GPU pour les agents](#what-agents-may-use-gpu-hours) est atteinte. Une évolution déjà en cours attend à la limite, sans que son temps soit compté : sa page en donne la raison et propose **La laisser s’exécuter**.

## Tableaux de résultats pour votre article

**Créer un tableau** (à partir d’exécutions cochées, du menu ⋯ d’une expérience ou de son onglet **Hyperparamètres**) affiche le tableau selon vos choix.

![La fenêtre Créer un tableau pour un balayage : les métriques en colonnes, une ligne par taux d’apprentissage, la référence et le test par rapport à elle, puis le tableau avec ses meilleures valeurs en gras et une dague](images/experiments-table.webp)

- **Colonnes** : les métriques. Cliquez sur l’une pour l’ajouter ou la retirer, et sur sa flèche pour inverser le sens du « mieux ».
- **Lignes** : ce que représente une ligne (voir ci-dessous).
- **Référence** : la ligne à laquelle les autres sont comparées (la première ligne sauf si vous en choisissez une autre).
- **Test par rapport à la référence** : la façon de comparer les lignes (voir ci-dessous).
- **Légende**.

Les **Lignes** peuvent être :

- **Une ligne par expérience** ;
- **Une ligne par commande**, qui distingue les exécutions de scripts ou d’options différents même quand leurs hyperparamètres sont identiques.
  - La graine est retirée de chaque commande, tout comme ce qui indique seulement où elle écrit ou de quel point de contrôle elle repart, de sorte que les graines d’une commande forment une seule ligne.
  - La ligne est nommée d’après son script, sinon d’après les options qui diffèrent, sinon d’après le début de la commande ;
- une ligne par valeur d’un hyperparamètre qui diffère entre les exécutions (**Une ligne par valeur de lr**).

Le **Test par rapport à la référence** peut être :

| Test | Ce qu’il fait |
| --- | --- |
| **Choisir pour moi** | Apparié sur les exemples quand les exécutions ont gardé des scores par exemple, sinon apparié sur les graines quand les exécutions des lignes partagent leurs graines, sinon test t de Welch sur les graines. |
| **Test t de Welch sur les graines** | Compare les graines des lignes comme deux groupes. |
| **Test t apparié (par graine ou par exemple)** | Apparie les exécutions par graine, ou par exemple. |
| **Bootstrap apparié sur les exemples** | Rééchantillonne les exemples, de façon appariée. |
| **Aucun test** | Affiche uniquement les nombres. |

### Lire le tableau

Chaque cellule est la moyenne ± l’écart type sur les exécutions de la ligne (ses graines). Le meilleur de chaque colonne est en gras.

- Une dague (†) marque une cellule meilleure que la référence avec p < 0,05, après la correction de Holm pour le test de plusieurs lignes, et une double dague (‡) une cellule moins bonne.
- Quand les graines changent à peine un nombre (il est identique, ou presque, pour chaque graine) et que les exécutions n’ont gardé aucun score par exemple, cette comparaison ne reçoit aucune marque : une note sous le tableau précise qu’un test sur les graines apporte peu, et qu’il faut comparer par exemple.
- Une ligne dont les scores par exemple sont ceux de la référence sur chaque exemple compte comme identique, et une note sous le tableau le précise (dans le Markdown que vous copiez, ces deux notes sont en petits caractères sous le tableau ; dans le LaTeX, un commentaire).
- Avec une ligne par valeur d’un hyperparamètre, les exécutions qui n’en ont pas forment une seule ligne, nommée en conséquence (**ranker non défini**).
- Survolez une cellule pour voir ses valeurs p.
- Une ligne sous le tableau indique quel test a été fait, et ce qui a été laissé de côté (exécutions non terminées ou non abouties, ou sans ces métriques, nommées avec ce qu’elles rapportent à la place).
- Des notes y indiquent aussi quand les exécutions des lignes n’ont pas toutes utilisé le même code, et quand les exécutions d’une ligne nomment des points de contrôle différents.

### Utiliser le tableau

- **Copier le LaTeX** : un `table` avec les filets de booktabs (ajoutez `\usepackage{booktabs}` à votre préambule), le meilleur en `\textbf`, `$\pm$`, des dagues et doubles dagues, et une légende qui explique comment lire les cellules.
- **Copier le Markdown** et **Télécharger le CSV** (pour chaque métrique : moyenne, écart type, nombre d’exécutions, valeurs p et verdict : meilleur que la référence, moins bon, ou identique, ce qui signifie que le test n’a trouvé aucune différence).
- **Le placer dans un document LaTeX** : choisissez l’un de vos documents LaTeX (conservés dans les fichiers d’un projet, ou avec sa conversation), puis l’un de ses fichiers.
  - Le tableau est placé avant `\end{document}` (ou à la fin d’un fichier qui n’en a pas), ou à la place du tableau qu’il y avait déjà créé, en gardant votre propre légende et votre étiquette.
  - Il est enregistré comme une nouvelle version du document, comme vos propres modifications.

Un tableau est conservé quand vous le copiez ou le placez dans un document.

Son LaTeX contient une ligne `% hydor:table <id>` juste au-dessus de son tabular : laissez-la, afin que la vérification avant votre soumission puisse recalculer les nombres à partir des exécutions et dire lesquels ont changé. **Tableaux de résultats**, dans le menu (⋯) en haut de la page, liste les tableaux conservés : ouvrez-en un pour le copier ou le replacer à nouveau, ou **Recalculer** à partir de ses exécutions telles qu’elles sont maintenant.

### Scores par exemple

Pour les tests appariés sur les exemples (requêtes en recherche d’information, phrases en traduction), une exécution écrit un fichier de scores par exemple et l’indique sous **Scores par exemple**.

- Le fichier est au format JSON lines avec un `id` (ou `qid`, `query`, `example`) et un nombre par métrique, par exemple `{"id": "q12", "ndcg@10": 0.53}`, ou les lignes de trec_eval -q.
- Il peut contenir des paramètres `{name}`, comme la commande (`{run}` est l’identifiant de l’exécution), et peut commencer par `$HYDOR_RUN_DIR/`, le dossier propre à l’exécution ; le fichier est conservé avec l’exécution quand elle se termine.
- Une exécution qui écrit `scores.jsonl` dans `$HYDOR_RUN_DIR` n’a pas besoin de le nommer, de sorte que les exécutions d’un balayage gardent chacune le leur.

## Balayages

Un balayage est une commande unique avec un espace réservé pour chaque hyperparamètre, exécutée une fois pour chaque combinaison de leurs valeurs. Cliquez sur **Plus** (⋯) en haut, puis sur [**Nouveau balayage**](/experiments?new=sweep) (ou **Nouveau balayage dans cette expérience** dans le menu d’une expérience, ou **Un balayage** dans Nouvelle exécution)&nbsp;:

1. Saisissez la commande avec `{name}` à l’endroit où va la valeur de chaque hyperparamètre&nbsp;: `python train.py --lr {lr} --batch {batch}`.
2. Sous **Hyperparamètres et leurs valeurs**, donnez à chaque hyperparamètre ses valeurs&nbsp;: `lr` et `0.001, 0.0003, 0.0001`. Cliquez sur **Ajouter un hyperparamètre** pour en ajouter un autre.
3. Choisissez **Toutes les combinaisons**, ou **Un échantillon aléatoire** d’entre elles (**au plus** N exécutions).
4. Pour arrêter les exécutions qui ne gagneront pas, réglez **Arrêter les exécutions plus tôt en cas de** sur une métrique et indiquez dans quel sens elle s’améliore.
   - Une exécution dont la métrique, à une étape donnée, est moins bonne que la médiane des autres exécutions à cette même étape est arrêtée (**Arrêtée en avance**), une fois que trois autres ont atteint cette étape.
   - Cela fonctionne aussi pour un balayage envoyé vers une autre de vos machines&nbsp;: cet ordinateur le juge en suivant les exécutions là-bas.
5. Donnez un nom à son **Expérience**, puis cliquez sur **Démarrer N exécutions**.

![La fenêtre Nouveau balayage : une commande avec des espaces réservés, les valeurs de chaque hyperparamètre, toutes les combinaisons et l’arrêt anticipé](images/experiments-sweep.webp)

Les exécutions du balayage forment une expérience comme les autres&nbsp;: son tableau d’exécutions a une colonne par hyperparamètre, et son onglet **Graphiques** trace les courbes. Son onglet **Hyperparamètres** montre comment le balayage s’est déroulé&nbsp;:

- sa meilleure exécution (selon la métrique que vous choisissez, la meilleure valeur ou la dernière de chaque exécution),
- les hyperparamètres qui comptent le plus,
- et chacun d’eux face à la métrique.

À partir de là, cliquez sur **Créer un tableau** ou **Comparer les 6 meilleures**. La notification qui annonce la fin d’un balayage ouvre cet onglet.

## Où vont les exécutions

**Plus** (⋯) en haut → [**Où vont les exécutions**](/experiments?places=1) comporte trois parties.

![La fenêtre Où vont les exécutions : les GPU et les limites de cet ordinateur, les heures de nuit, les autres machines et les clusters](images/experiments-places.webp)

### Cet ordinateur

- Ses GPU.
- **Jobs sans GPU : au plus N à la fois** (au départ la moitié de ses threads, de 1 à 16 ; un nombre que vous réglez est conservé).
- **Les exécutions partagent un GPU quand leur mémoire y tient** (activé sauf si vous le désactivez ; voir [Comment la file choisit](#how-the-queue-chooses)).
- **Exécutions des agents : au plus N heures de GPU en sept jours** (vide pour aucune limite ; voir [Ce que les agents peuvent utiliser](#what-agents-may-use-gpu-hours)).
- Sa nuit : **Nuit de** et **À**, et **Quand la nuit se termine** (voir [Exécutions qui attendent la nuit](#runs-that-wait-for-the-night)).

### Autres machines et clusters

- **Autres machines**&nbsp;: celles de [Paramètres → Machines](/settings?s=machines) qui sont connectées.
  - Une exécution envoyée vers l’une d’elles y est conservée et surveillée&nbsp;: son agent de garde et ses notifications sont ceux de cette machine (ses notifications arrivent chez vous ici, comme toutes celles de cette machine), et cette page la suit.
  - La liste affiche aussi les exécutions de chaque machine connectée, avec l’endroit où elles tournent&nbsp;; en ouvrir une la lit sur place, et Arrêter l’arrête sur place.
- **Clusters**&nbsp;: des ordinateurs que vous joignez par SSH, où rien n’est à installer, et [Hugging Face Jobs](#hugging-face-jobs), payés à l’heure depuis votre compte Hugging Face.

### Ajouter un cluster

Cliquez sur [**Ajouter un cluster**](/experiments?cluster=new) et renseignez&nbsp;:

- **Nom**, et **Hôte SSH**&nbsp;: tel que vous le saisiriez après `ssh`, une entrée de votre `~/.ssh/config` ou `me@login.cluster.edu`. Le serveur de l’app se connecte avec ses propres clés SSH et ne demande jamais de mot de passe&nbsp;: il lui faut donc une clé qui fonctionne sans mot de passe sur place (`ssh-copy-id`), et la clé d’hôte du cluster doit être connue (connectez-vous une fois avec `ssh` depuis un terminal).
- **SLURM** ou **SSH simple**.
- **Dossier sur place pour les journaux des exécutions** (`~/hydor-runs` pour commencer) et, pour SLURM, sa **Partition** et son **Compte**.
- **Lignes de configuration**, exécutées avant chaque job là-bas&nbsp;: `module load cuda/12.1`, `source ~/venvs/ml/bin/activate`.

**Vérifier** essaie `ssh host true`, puis `sinfo` (qui liste les partitions) pour SLURM, ou `nvidia-smi` et tmux pour SSH simple. **Ajouter** le conserve&nbsp;; dans la liste, chaque cluster a **Vérifier** et **Retirer**.

Un job pour un cluster s’exécute dans un dossier sur place (le code doit déjà s’y trouver&nbsp;: clonez-le là-bas).

#### SLURM

Avec **SLURM**, l’app écrit un script batch avec les besoins du job (ses GPU sous la forme `--gres=gpu:N`, les processeurs, la mémoire, les heures sous la forme `--time`, la partition et le compte), vos lignes de configuration et la commande.

- **Avant de le soumettre**, elle interroge le cluster à son sujet avec `sbatch --test-only`.
  - Une demande que le cluster refuse (aucun nœud n’a ce qui est demandé, partition inexistante, durée supérieure à ce que la partition autorise, problème de compte) échoue aussitôt, avec une explication en termes simples suivie de la ligne du cluster lui-même.
  - Si le sbatch d’un cluster n’a pas `--test-only`, ou met plus de 20 secondes à répondre, le job lui est envoyé sans ce contrôle.
- **Quand il est accepté**, l’estimation prudente du cluster pour son démarrage s’affiche dans son statut (« Dans la file d’attente du cluster. L’estimation prudente du cluster pour le démarrer est 02:15 lundi ; il démarre souvent bien plus tôt »). Sur un cluster chargé, cette estimation peut avoir des jours de retard pour un job qui démarre en quelques secondes&nbsp;: ne vous y fiez pas pour planifier.
- **Pendant qu’il attend**, son statut en donne la raison, avec le mot de SLURM et en termes simples (« d’autres jobs passent avant (Priority) »), et, dès que squeue en donne une, l’heure approximative de démarrage prévue, mise à jour quand elle change de plus de dix minutes.
- **Pendant qu’il s’exécute**, l’app le suit avec squeue et sacct, copie son journal ici à mesure qu’il grandit, et lit avec lui les nouvelles lignes de son **Fichier de métriques** (un fichier qui n’existe pas encore n’est pas une erreur). Elle rapatrie ses scores par exemple quand il se termine.
- **Arrêter** l’annule avec scancel (une exécution qui a demandé quelques secondes de préavis reçoit d’abord Ctrl-C, avec `scancel --signal=INT --full`).

Quand il se termine mal, le statut dit pourquoi et que faire&nbsp;:

- il a atteint la limite de durée du cluster (donnez-lui plus d’heures, ou un moyen de reprendre)&nbsp;;
- le cluster l’a arrêté pour manque de mémoire (et la quantité qu’il avait demandée&nbsp;; certains clusters laissent un job dépasser en utilisant le disque comme swap au lieu de l’arrêter)&nbsp;;
- le cluster a repris sa place (préempté)&nbsp;;
- ou il a été annulé là-bas.

La limite de durée propre à SLURM ne donne aucun préavis de la part de l’app.

#### SSH simple

Avec **SSH simple**, les GPU sont choisis là-bas comme ici (mais jamais partagés&nbsp;: une de vos exécutions par GPU), et l’exécution se déroule dans tmux sur place. L’app y applique aussi sa **Limite de durée (heures)**, avec le préavis, tant que l’app tourne, et lit le fichier de métriques et les scores de la même façon. Une connexion SSH par cluster reste ouverte, si bien que suivre les exécutions coûte peu.

### Hugging Face Jobs

[Hugging Face Jobs](https://huggingface.co/docs/huggingface_hub/guides/jobs) exécute une commande sur le matériel de Hugging Face, payée à la minute depuis votre compte Hugging Face (il faut un compte Pro, ou une organisation avec un moyen de paiement). Chaque exécution y est un job. Cliquez sur [**Ajouter un cluster**](/experiments?cluster=new), choisissez **Hugging Face Jobs** et renseignez&nbsp;:

- **Nom**, et **Espace de noms**&nbsp;: votre nom d’utilisateur Hugging Face, ou une de vos organisations qui paie les jobs.
- **Clé du jeton**&nbsp;: le nom de la clé du coffre qui contient votre jeton (`HF_TOKEN` sauf si vous le changez).
  - Quand elle n’y est pas, collez le jeton sous **Votre jeton Hugging Face** et cliquez sur **Enregistrer dans le coffre**&nbsp;: il va dans les [Clés](/apps/connected?tab=keys) pour huggingface.co et hf.co, et n’est plus jamais affiché.
  - Il doit avoir le droit d’écriture (créez-en un sur huggingface.co sous Settings → Access Tokens).
- **Flavor par défaut**&nbsp;: le matériel qu’obtient une exécution sauf si elle en indique un autre (`cpu-basic` pour commencer ; `t4-small`, `l4x1`, `a10g-small`, `a100-large`…).
- **Dépôt**&nbsp;: un jeu de données privé sur le Hub qui contient le code des exécutions et ce qu’elles renvoient (`<namespace>/hydor-runs` sauf si vous le changez ; il est créé s’il manque).
- **Image Docker**&nbsp;: une image avec Python (une image PyTorch avec CUDA sauf si vous la changez), et **Commande de préparation**, exécutée dans le dossier du code avant la commande de chaque exécution (elle installe `requirements.txt` si le dossier en contient un, sauf si vous la changez).

**Vérifier** demande à Hugging Face à qui appartient le jeton et s’il peut exécuter des jobs pour l’espace de noms, et liste les flavors avec leur prix à l’heure (cela renseigne **Espace de noms** s’il est vide).

#### Comment se déroule une exécution là-bas

Une exécution là-bas part d’un dossier **sur cet ordinateur** qui se trouve dans un dépôt Git.

1. Son code est empaqueté tel qu’il était à sa mise en file (le commit, les modifications non validées et les fichiers conservés avec lui, comme l’explique [Ce qu’une exécution enregistre](#what-a-run-records) ; 100 Mo au plus une fois empaqueté) et placé dans le dépôt sous `runs/<run>/code.tar.gz`.
2. Le job le récupère, puis exécute la préparation et la commande dans le dossier de l’exécution, à l’intérieur du code.
3. Il envoie ensuite ce que l’exécution a écrit dans `$HYDOR_RUN_DIR` vers `runs/<run>/out/` (chaque fichier jusqu’à 50 Mo, 200 Mo et 500 fichiers au total ; ce qui est laissé de côté est nommé sur la page de l’exécution).
4. À la fin, l’app rapatrie tout cela dans le dossier de l’exécution ici, si bien que ses scores par exemple et son **Fichier de métriques** sont lus comme ceux d’une exécution d’ici.

Son journal arrive ici pendant l’exécution, si bien que les métriques, la progression et l’agent de garde fonctionnent comme d’habitude. Le jeton n’est transmis au job que comme son secret `HF_TOKEN` (l’exécution peut aussi l’utiliser, pour lire des modèles à accès restreint ou publier sur le Hub), jamais dans sa commande ni dans ses variables. Une exécution enregistre son job, avec un lien vers sa page là-bas (**Son job sur Hugging Face**), son flavor et le prix à l’heure de ce flavor au moment de l’envoi.

#### Ce que coûte une exécution là-bas

Dans **Nouvelle exécution**, un emplacement Hugging Face Jobs demande le **Flavor** (ses GPU en font partie) et la **Limite de durée (heures)**, et indique ce que l’exécution peut coûter : « Au plus 2,00 $ (2 h à 1,00 $ de l’heure) ». Sans limite de durée, elle tourne jusqu’à sa fin, et Hugging Face l’arrête au bout de 7 jours.

La page d’une exécution affiche « Environ 1,00 $ de l’heure · environ 0,40 $ jusqu’ici » pendant qu’elle tourne et « Environ 0,40 $ » une fois terminée&nbsp;: le prix du flavor au moment de l’envoi, multiplié par la durée d’exécution là-bas. Il s’agit d’une estimation&nbsp;: ce que Hugging Face facture figure sur votre page de facturation là-bas.

#### Attente, arrêt, job perdu

- Elle attend avec « Hugging Face prépare a10g-small » jusqu’à ce que son job s’exécute.
- Peu avant sa limite de durée, l’exécution reçoit Ctrl-C et ses secondes de préavis, pour que ce qu’elle a écrit puisse encore être renvoyé.
- **Arrêter** annule le job&nbsp;: l’exécution reçoit aussi Ctrl-C, mais Hugging Face peut y mettre fin avant qu’elle ait enregistré.
- Quand Hugging Face est injoignable pendant un moment, l’exécution continue et le signale&nbsp;: elle n’est jamais terminée pour cette raison.
- Un job annulé depuis la page de Hugging Face met fin à l’exécution comme arrêtée, et le dit&nbsp;; un job que Hugging Face n’a plus (supprimé là-bas) la termine comme perdue.

#### Ce qu’elle ne fait pas

Pas sur Hugging Face Jobs, chacun refusé en termes simples&nbsp;:

- attendre la nuit (une exécution démarre dès que Hugging Face a le matériel)&nbsp;;
- reprendre depuis un point de contrôle (le disque du job disparaît à sa fin&nbsp;: enregistrez les points de contrôle sur le Hub dans votre commande si vous en avez besoin)&nbsp;;
- partager un GPU ou demander de la mémoire libre&nbsp;;
- les processeurs, la mémoire ou une partition (le flavor les détermine).

Les balayages fonctionnent&nbsp;: chaque exécution est un job. Les exécutions là-bas ne comptent pas dans les heures de GPU que les agents peuvent utiliser. Une exécution d’un agent là-bas vous interroge sur une carte qui indique plutôt l’argent en jeu (« Au plus 2,00 $ (2 h sur a10g-small à 1,00 $ de l’heure) », ou « Pas de limite de durée : environ 1,00 $ de l’heure jusqu’à sa fin »), même si sa session a un budget d’heures de GPU.

## Sur téléphone

Sur un écran étroit, le sélecteur de projet de la **Vue d’ensemble** remplace la colonne de gauche. Dépliez **Calcul** pour consulter la file d’attente et les GPU. En bas de la page, dépliez **Expériences** pour accéder à **Rechercher une expérience** et à **Archivées · N**. Depuis une expérience, une évaluation ou une exécution, touchez la flèche de retour pour revenir à l’écran précédent.

- Sur téléphone, les détails de chaque exécution s’affichent les uns sous les autres dans sa ligne.
- Les exécutions sur les graphiques forment une rangée de pastilles au-dessus, et **Lissage** se trouve dans le menu **Options du graphique**.
- Le journal d’une exécution passe à la ligne à la largeur de l’écran, et **Suivre** fonctionne comme sur un ordinateur.
- Nouvelle exécution, Comparer et les tableaux s’ouvrent depuis le bas de l’écran.

Sur macOS, un numéro de processus enregistré ne suffit pas à identifier une exécution. Hydor vérifie la commande de ce processus avant de le considérer comme actif ou de lui envoyer des signaux d’arrêt. Des métadonnées indisponibles n’autorisent aucun signal.

Si vous arrêtez une exécution sur cet ordinateur pendant son démarrage, Hydor attend jusqu’à cinq secondes l’identité du processus de cette tentative. Une tentative ultérieure reste intacte. Si cette identité reste indisponible, Hydor vous demande de réessayer l’arrêt.

Un hôte SSH simple a toujours besoin de Bash. Sans tmux, Hydor utilise setsid si cette commande est disponible ; sinon, le contrôle des tâches de Bash et nohup maintiennent l’exécution dans son propre groupe de processus. Les hôtes sans setsid peuvent donc aussi démarrer, arrêter et reprendre ces exécutions.

Après ce délai, la commande d’arrêt redevient disponible au lieu de rester désactivée.

## Demander à un agent

- "Que faire si une exécution en cours de démarrage me demande de réessayer l’arrêt ?"

- "Cet hôte SSH peut-il exécuter des expériences sans tmux ni setsid ?"

- "Comment Hydor évite-t-il d’arrêter un autre processus quand le PID enregistré d’une expérience est périmé ?"

- « Montre-moi les constats de cette expérience et dis-moi pourquoi ses exécutions sont en attente. »
- « Entraîne ce modèle sur un GPU gratuit et dis-moi quand c’est terminé. »
- « Exécute cet entraînement avec des règles : arrête-le si val_loss dépasse 2,5 après l’étape 2 000, ou s’il reste derrière l’exécution de référence pendant 3 relevés, et dis-moi quand il n’y a pas de nouveau meilleur résultat en 2 000 étapes. »
- « Exécute l’évaluation, et fais-lui écrire une ligne dans son fichier de notification chaque fois qu’un checkpoint est noté, pour que tu puisses me le dire pendant l’exécution. »
- « Exécute ces six évaluations, de 7 Go chacune, de façon qu’elles se partagent les GPU. »
- « Planifie les trois seeds de ces quatre configurations, demande-moi une seule fois les heures de GPU nécessaires, puis exécute-les. »
- « Pourquoi mon exécution attend-elle encore, et quand va-t-elle démarrer ? »
- « Exécute ces trois contrôles cette nuit et dis-moi demain matin ce qu’ils ont montré. »
- « Entraîne ce modèle cette nuit, enregistre un checkpoint à la fin de la nuit et reprends à partir de celui-ci la nuit suivante. »
- « Mets la référence en file d’attente pour cette nuit, puis continue à modifier le code pour la prochaine expérience. »
- « Exécute eval.py sur le cluster Unity avec 2 GPU pendant 4 heures. »
- « Exécute train.py sur Hugging Face Jobs avec un a10g-small pendant 2 heures, et dis-moi combien cela a coûté. »
- « Lance ces trois évaluations séparément dans une même réponse pour que je puisse les suivre ensemble. »
- « Fais varier le taux d’apprentissage sur 1e-4, 3e-4 et 1e-3 avec les seeds 1, 2 et 3, et arrête tôt les mauvaises exécutions. »
- « Pourquoi ma dernière exécution a-t-elle échoué ? Si la correction est évidente, relance-la. »
- « Note sur l’exécution de référence d’hier que le bug du tokenizer s’y trouvait encore. »
- « Lis les exécutions de l’expérience lora et enregistre ce qu’elle a montré, avec les exécutions comme preuves. »
- « Démarre la prochaine expérience à partir de la référence BM25 : ne change que la profondeur du reranker, et indique-le. »
- « Écris ce que l’expérience sur la profondeur du reranker a appris, avec les chiffres, une fois ses exécutions terminées. »
- « Essaie d’abord cette commande d’entraînement et dis-moi de quelle mémoire et de combien de temps elle a besoin. »
- « Mets un agent d’astreinte sur cet entraînement : s’il manque de mémoire, divise la taille de lot par deux et reprends au dernier checkpoint. »
- « Fais un tableau LaTeX des expériences lora : exactitude et F1 par rapport à la référence, avec la significativité, et mets-le dans mon article. »
- « Parmi mes exécutions de cette semaine, laquelle a eu la meilleure perte de validation, et quels étaient ses hyperparamètres ? »
- « Essaie de réfuter le résultat selon lequel la nouvelle fonction de perte bat la référence sur ndcg@10. »
- « Donne à mes expériences des titres et des descriptions plus clairs, et classe-les par catégories. »
- « Dans mon balayage du taux d’apprentissage, quels hyperparamètres comptent le plus pour la perte sur le jeu de développement ? »
- « Montre-moi les courbes des 5 meilleures exécutions de l’expérience lora. »
- « Mets en place une évaluation pour ce dépôt. »
- « Note ma branche par rapport à la référence. »
- « Pourquoi mon évaluation indique-t-elle que des fichiers ont changé ? »
- « Fais évoluer la fonction de notation dans rank.py par rapport à mon évaluation, 100 essais. »
- « Où en est l’évolution ? »
- « Quels essais de l’évolution le relecteur n’a-t-il pas comptés, et pourquoi ? »

- "Arrêtez l’exécution locale que je viens de lancer."

Une fois une exécution locale terminée, les signaux d’arrêt suivants ne peuvent pas interrompre l’enregistrement de son statut de sortie.
