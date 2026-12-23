# Jobs

**Jobs** présente dans une seule liste où l’on peut chercher tout le travail long que vos sessions exécutent en arrière-plan : entraînements, indexations, téléchargements et sous-agents. Pour chacun, vous voyez depuis combien de temps il tourne, où il en est et combien de temps il lui reste à peu près, ce qui attend de démarrer et ce qu’il attend, ainsi que la manière dont les tâches terminées se sont achevées.

Vous pouvez y lire la sortie d’un job et l’arrêter, et vous pouvez demander à un agent d’exécuter une chose après l’autre.

![La page Jobs avec les filtres de statut et leurs compteurs à côté des groupes de jobs en cours, de jobs en attente et de serveurs](images/jobs.webp)

## Ce que montre Jobs

Cliquez sur **Jobs** dans la barre d’icônes, ou allez à [Jobs](/jobs). Sur un téléphone, il se trouve parmi les outils en bas du tiroir. Le nombre sur l’icône indique combien de jobs sont en cours d’exécution, hors serveurs.

Un job est l’un des éléments suivants :

- une tâche d’arrière-plan de l’une de vos sessions : une commande, un moniteur (une surveillance d’un journal ou d’un programme) ou un sous-agent du programme propre à l’agent, comme celui de Claude Code. Les sessions que vous exécutez en dehors de Hydor, dans VS Code ou un terminal, affichent aussi les leurs ;
- un travail qu’un agent a lancé comme job, ou laissé tourner de lui-même (voir [Comment les agents placent du travail ici](#how-agents-put-work-here)) ;
- un [job SLURM](#slurm-jobs) soumis par un agent, sur cet ordinateur ou sur un cluster joint par ssh ;
- une exécution d’[Expériences](/guide/experiments) en cours ou en attente dans sa file ;
- un sous-agent Hydor, une session qu’une autre session a démarrée pour une partie de son travail, pendant qu’il s’exécute (voir [Sous-agents](/guide/sessions#subagents)).

Saisissez du texte dans **Rechercher des tâches** pour trouver un travail par son nom, sa session, son projet, son étiquette, sa commande, son identifiant de job ou son cluster. Vous pouvez aussi chercher un état, un motif d’attente, une progression ou la dernière ligne de sortie.

Chaque mot peut provenir d’une partie différente du job. Par exemple, `unity evaluation` peut trouver une évaluation d’après le cluster sur lequel elle tourne.

Les filtres de statut et le nombre de jobs par filtre restent visibles à gauche. Sur un écran plus petit, faites défiler les filtres horizontalement au-dessus de la liste.

- **Actives** est le filtre par défaut. Il affiche les jobs en cours d’exécution, les jobs en file d’attente et les serveurs.
- Choisissez **En cours d’exécution**, **En file d’attente** ou **Serveurs** pour voir l’une de ces catégories seule.
- Choisissez **Terminés** pour consulter l’historique récent, **Échec** pour voir uniquement les échecs ou **Tous les traitements** pour voir les jobs actifs et les jobs passés.
- Si vous lancez une recherche avant de choisir un statut, le filtre **Tous les traitements** s’applique.

Utilisez **Tous les projets** et **Toutes les étiquettes** pour affiner n’importe quelle vue. La page se met à jour toute seule.

## En cours de travail

La vue par défaut, **Par statut**, sépare les groupes **En cours d’exécution**, **En file d’attente** et **Serveurs**. Elle regroupe les jobs terminés par jour.

Choisissez **Par projet** pour regrouper les mêmes jobs par projet. Chaque titre indique le nombre de jobs en cours ou en attente. Cliquez dessus pour réduire ou développer le groupe. Les jobs sans projet apparaissent sous **Aucun projet**.

Une ligne de job indique son nom et son état et, si possible, sa session. Pour un job dont la session n’a pas de titre, un aperçu de la commande peut vous dire ce qu’il exécute. Cliquez sur la ligne pour ouvrir [le panneau du job](#a-jobs-panel-and-stop), où vous pouvez lire le titre complet de la session, la commande et la sortie.

Le menu **⋯** d’une ligne propose :

- **Détails et sortie** ;
- **Ouvrir la session** (**Ouvrir l’exécution** pour une exécution d’Expériences) ;
- **Modifier les étiquettes…** ;
- **Déplacer vers Serveurs** ou **Déplacer vers En cours d’exécution** (voir [Serveurs](#servers)) ;
- **Arrêter**, quand vous pouvez arrêter le job.

## En cours d’exécution

Un job en cours d’exécution indique depuis combien de temps il tourne (« en cours depuis 12 min 05 s »). Quand le job indique où il en est, une barre de progression s’affiche avec un pourcentage. Pointez la barre pour voir le décompte propre au job, par exemple « étape 120/500 ». Quand il n’y a pas de temps restant à afficher, ce décompte figure sous la barre.

![Jobs en cours d’exécution avec le temps écoulé, les barres de progression, les pourcentages et le temps restant estimé](images/jobs-running.webp)

### Temps restant

Quand il y a de quoi s’appuyer, la ligne indique « environ 1 h 12 min restantes ». L’app retient la première de ces sources dont elle dispose :

1. le temps restant que le job a lui-même affiché, comme le font de nombreuses barres de progression ;
2. la vitesse à laquelle sa progression a avancé jusqu’ici ;
3. l’estimation donnée par l’agent au démarrage du job ;
4. le temps que la même commande a pris dans le même dossier auparavant, si elle s’est bien terminée au cours de la dernière semaine.

Pointez le temps pour voir de laquelle il s’agit ; le panneau du job l’indique aussi.

- **(une supposition)** à côté du temps signifie qu’il est approximatif : une seule mesure de progression, l’estimation de l’agent ou une exécution antérieure.
- **estimation dépassée** remplace le temps quand un job a duré plus longtemps que prévu.
- Sans rien sur quoi s’appuyer, aucun temps n’est affiché.

## En file d’attente

Un job en file d’attente n’a pas encore démarré. Sa ligne en donne la raison :

![Jobs en attente avec les jobs dont ils dépendent, leur place dans la file et l’heure de démarrage prévue](images/jobs-queued.webp)

- **Attend** suivi des noms d’autres jobs : il démarre quand ils se sont tous bien terminés. Cliquez sur un nom pour ouvrir ce job. Le panneau d’un job que d’autres attendent affiche **Ensuite** et qui vient après.
- **Prochaine dans la file** et le nom de la file, ou sa place, par exemple « 3e dans la file gpu » : une file exécute un seul job à la fois, dans l’ordre d’arrivée, pour toutes vos sessions. Le premier de la file peut encore attendre un autre job, et ceux qui le suivent attendent aussi.
- **En attente d’un GPU libre** ou **En attente d’un emplacement libre** : une exécution d’Expériences attend qu’il y ait de la place (voir [Comment la file choisit](/guide/experiments#how-the-queue-chooses)).
- Un [job SLURM](#slurm-jobs) indique pourquoi son cluster le retient, par exemple « Dans la file du cluster : d’autres jobs passent avant (Priority) ».

Quand les jobs qui le précèdent ont des estimations, la ligne indique aussi quand il devrait démarrer, par exemple « démarre dans environ 40 min ».

**Arrêter** sur un job en file d’attente signifie qu’il ne démarre jamais, et les jobs qui l’attendent non plus. Si un job qu’un autre attend échoue ou est arrêté, celui qui attend ne démarre jamais non plus.

La vie d’un job, de son ajout à sa fin :

```mermaid
flowchart TD
  A[Job ajouté] --> B{Attend-il d’autres jobs ou une file ?}
  B -- non --> D[En cours d’exécution]
  B -- oui --> C[En file d’attente]
  C -- les jobs attendus se sont bien terminés et son tour est venu --> D
  C -- un job attendu a échoué ou a été arrêté --> F[Jamais démarré]
  C -- vous l’arrêtez --> F
  D -- code de sortie 0 --> G[Terminé]
  D -- tout autre code de sortie --> H[Échec]
  D -- vous ou un agent l’arrêtez --> I[Arrêtées]
  D -- personne n’a vu comment cela s’est passé --> J[Terminée]
```

## Serveurs

Certaines commandes ne se terminent jamais d’elles-mêmes : un serveur de développement, un serveur web ou d’API, un notebook ou un serveur de modèle qu’une session a laissé tourner en arrière-plan. Jobs les reconnaît à leur commande et les affiche avec leur projet.

- Choisissez **Serveurs** pour ne voir que les serveurs.
- Ils tournent jusqu’à ce que vous les arrêtiez, avec **Arrêter** comme pour toute autre commande.
- Les serveurs ne sont pas comptés parmi les jobs en cours d’exécution et ne figurent pas sur le graphique de la vue **Chronologie**.
- Quand l’un d’eux se termine, il passe dans **Terminés**.

Un travail qu’un agent a [laissé tourner de lui-même](#how-agents-put-work-here) arrive aussi ici quand sa commande ressemble à un serveur ou à un worker : un serveur de développement, `http.server`, une commande avec `--port`, ou une commande contenant le mot serve, server, worker ou daemon. Un tel job ne maintient pas sa session au travail : la session peut se terminer pendant que le serveur continue de tourner.

Sous Linux, Hydor détecte aussi les serveurs d’après ce sur quoi ils écoutent. Un processus qui survit à son parent et n’accepte des connexions TCP que sur cet ordinateur (loopback), comme un proxy d’aperçu, apparaît sous **Serveurs**.

### Déplacer un job vers Serveurs, ou l’en ressortir

Vous pouvez déplacer vous-même un job entre les jobs en cours d’exécution et les serveurs. Cela fonctionne pour un job en cours d’exécution : un job trouvé par Hydor, un job qu’un agent a ajouté avec `job adopt`, un job démarré avec `job`, ou un job SLURM.

- **Déplacer vers Serveurs**, dans son menu **⋯** ou dans son panneau : il reste listé ici mais ne maintient plus sa session au travail.
- **Déplacer vers En cours d’exécution** le remet parmi les jobs en cours d’exécution, et il est de nouveau compté.

Aucune confirmation n’est demandée, puisque vous pouvez l’annuler d’un clic.

## Terminées

**Terminés** affiche jusqu’à 500 jobs terminés au cours des 7 derniers jours, du plus récent au plus ancien, sous **Aujourd’hui**, **Hier** ou la date correspondante. Dans la vue **Par projet**, chaque projet a son propre historique. Choisissez **Afficher plus de tâches** pour voir les entrées plus anciennes. Chaque ligne indique quand et comment le job s’est terminé. Ouvrez-le pour voir combien de temps il a pris.

![Jobs terminés regroupés par jour, avec le code de sortie et la cause d’un échec ainsi que la raison pour laquelle un autre job n’a jamais démarré](images/jobs-finished.webp)

| Libellé | Ce qui s’est passé |
| --- | --- |
| **Terminé** | Il s’est bien terminé. |
| **Échec** | Il a échoué, avec son code de sortie quand il y en a un (le nombre par lequel un programme se termine ; tout autre nombre que 0 signifie qu’un problème est survenu). |
| **Arrêtées** | Vous ou un agent l’avez arrêté. |
| **Jamais démarré** | Il ne s’est jamais exécuté, et la raison dit pourquoi, par exemple l’échec d’un job qu’il attendait. |
| **Terminée** | Un travail qui tournait déjà quand il a été ajouté à Jobs, ou que Hydor a trouvé en cours d’exécution de lui-même, s’est achevé, et personne n’a vu s’il s’était bien passé. |

Choisissez **Échec** pour ne voir que les échecs. **Retirer de cette liste**, dans le menu **⋯** d’une ligne, retire un seul job. **Effacer l’historique** demande confirmation avant de retirer tous les jobs terminés, y compris ceux que vos filtres masquent. Vos sessions et les exécutions d’Expériences sont conservées.

## Étiquettes

Une étiquette indique de quel genre de travail il s’agit, par exemple `experiments` ou `data-collection`, afin que vous voyiez d’un coup d’œil ce qui tourne et puissiez examiner un seul genre de travail à la fois. Les étiquettes ne nomment jamais un projet ni un sujet ; vos sessions et vos projets sont déjà affichés à côté de chaque job.

Un job a jusqu’à 3 étiquettes, en minuscules, avec des traits d’union entre les mots : « Collecte de données » est conservé sous la forme `data-collection`. Le menu **Toutes les étiquettes** filtre d’après la première.

Il existe neuf grands genres de travail, et presque tout entre dans l’un d’eux :

| Étiquette | Le travail |
| --- | --- |
| `experiments` | entraînement, évaluation, balayages de paramètres et benchmarks |
| `data-collection` | exploration, extraction, téléchargement, interrogation de services, annotation ou génération de données |
| `data-processing` | nettoyage, conversion, indexation et plongement de données |
| `development` | écriture ou modification de code, de documents ou de traductions, et leur relecture |
| `builds` | construction, compilation et empaquetage |
| `tests` | suites de tests, vérifications de types et analyse statique |
| `deployment` | livraison, publication et exécution de serveurs |
| `analysis` | recherche, rapports, graphiques et statistiques |
| `maintenance` | sauvegardes, nettoyage et mises à jour |

Chaque travail est étiqueté indépendamment : il ne reprend jamais l’étiquette de sa session, si bien que la construction, les tests et le téléchargement d’une même session se rangent chacun sous leur propre genre. Les grandes étiquettes ont leurs propres couleurs, identiques partout où elles s’affichent.

Vous n’avez rien à étiqueter vous-même :

- **L’agent qui démarre un job** l’étiquette, et réutilise une étiquette déjà en usage chaque fois que le travail y correspond, afin que le même genre de travail reste sous un seul nom. Dites quelle étiquette vous voulez et l’agent l’utilisera.
- **Une exécution d’[Expériences](/guide/experiments)** est toujours étiquetée `experiments`.
- **Tout autre travail sans étiquette** (les commandes d’arrière-plan d’une session, ses sous-agents et ses serveurs, un job démarré sans étiquette) est étiqueté par le [modèle d’appoint](/settings?s=models&find=Helper%20model).
  - Il examine le nom, le genre et la commande propres à ce travail et choisit parmi les mêmes étiquettes.
  - Il le fait en arrière-plan, de sorte qu’une telle étiquette peut apparaître un instant après le travail lui-même.
  - Il n’est jamais sollicité pour une [session confidentielle](/guide/sessions#keep-a-session-confidential), et la variable d’environnement `HYDOR_JOBS_TAGGER=0` le désactive.

### Modifier les étiquettes

Vous pouvez modifier les étiquettes de n’importe quel job, quel que soit celui qui l’a étiqueté. Choisissez **Modifier les étiquettes…** dans le menu **⋯** du job, ou cliquez sur le crayon à côté des étiquettes dans son panneau.

![La boîte de dialogue de modification des étiquettes : le nom du job, le champ avec ses étiquettes, les étiquettes au choix et qui l’a étiqueté](images/jobs-tags.webp)

Saisissez les étiquettes en les séparant par des virgules, ou cliquez sur celles qui figurent sous **Tags au choix** (les étiquettes en usage, puis les grandes), puis sur **Enregistrer**. La boîte de dialogue indique qui a étiqueté le job jusqu’ici :

- « L’agent qui l’a démarré l’a étiqueté. »
- « Vous l’avez étiqueté. »
- « Le modèle d’appoint l’a étiqueté. Modifiez-le s’il se trompe. »
- Pour une exécution d’Expériences, « Les exécutions d’Expériences sont étiquetées experiments. »

Enregistrez un champ vide pour supprimer ce que vous avez défini. Le job n’a alors plus d’étiquette propre, et le modèle d’appoint peut l’étiqueter de nouveau, comme ci-dessus.

### Voir une seule étiquette

Ouvrez **Toutes les étiquettes** et choisissez une étiquette pour filtrer la liste et la chronologie. **Sans étiquette** montre [le travail sans étiquette](/jobs?untagged=1). Choisissez **Toutes les étiquettes** pour retirer le filtre d’étiquette.

L’étiquette que vous choisissez fait partie de l’adresse de la page, ce qui vous permet de l’ajouter aux favoris ou de l’envoyer sur votre téléphone. Pour trouver un job d’après n’importe laquelle de ses étiquettes, saisissez l’étiquette dans **Rechercher des tâches**.

## Voir les jobs d’un projet

Sur un écran large, choisissez un projet sous **Projets**, à gauche. Sur un écran plus petit, ouvrez **Tous les projets** pour en choisir un. Choisissez **Aucun projet** pour voir les jobs sans projet. Choisir un projet réinitialise le filtre d’étiquette. Vous pouvez ensuite choisir une étiquette que ce projet utilise.

Le projet que vous choisissez fait aussi partie de l’adresse de la page (`?project=` suivi de son identifiant, ou `?project=none`), ce qui vous permet de l’ajouter aux favoris. Les jobs d’un [groupe](/guide/projects#bring-projects-together-in-a-group) comprennent ceux des projets qu’il rassemble. Tant qu’un projet a des jobs en cours ou en attente, ou des serveurs laissés en marche, sa propre page les affiche sous [Vue d’ensemble](/guide/projects#overview).

Un job appartient au projet de sa session. Quand il n’y en a pas, il appartient au projet dans le dossier duquel il s’exécute. Cela arrive quand sa session n’est dans aucun projet, ou qu’il n’a pas de session, comme un job que vous avez démarré depuis votre propre terminal ou une exécution lancée depuis la page Expériences.

- Quand le dossier d’un projet se trouve à l’intérieur de celui d’un autre, c’est le projet intérieur qui l’obtient.
- Un groupe, et un projet dont le dossier est votre dossier personnel ou un disque entier, ne reçoivent jamais de jobs de cette façon.
- Le panneau d’un job indique son **Projet**.

## La vue Chronologie

Choisissez **Chronologie** pour voir quand les jobs s’exécutent et quand ceux qui sont en attente devraient démarrer. Chaque job a sa propre barre et un point de la couleur de son étiquette à côté de son nom. Utilisez **Rechercher des tâches**, **Tous les projets** et **Toutes les étiquettes** comme dans la liste. Pour revenir à la liste, choisissez **Par statut** ou **Par projet**. Le navigateur mémorise votre choix.

![Chronologie avec des barres pleines pour le temps écoulé, des hachures pour les estimations, des contours en pointillés pour les jobs en attente et une ligne qui marque l’heure actuelle](images/jobs-timeline.webp)

- **Exécution jusqu’ici** est pleine, et **Estimation** est la partie rayée qui la prolonge.
- Les tâches **En file d’attente** sont en pointillés, là où elles devraient démarrer.
- Une barre **Aucune estimation** s’estompe.
- La ligne marquée **Maintenant** est le présent, et de fines lignes relient une tâche à celles qui l’attendent.

Une tâche qui dépasse son estimation devient ambre. Pointez une barre pour lire son état et ses horaires, et cliquez dessus pour ouvrir le panneau de la tâche. Sur un écran étroit, le graphique défile latéralement et les noms restent en place. Les serveurs et les jobs terminés qui correspondent à vos filtres figurent sous le graphique.

## Le panneau d’une tâche et Arrêter

Cliquez sur un job ou suivez un lien vers ce job pour voir ses détails. Sur un écran large, le panneau s’ouvre à côté de la liste. Sur un écran plus étroit, il se superpose à la liste. Choisissez **Fermer** ou appuyez sur **Esc** pour le fermer.

Le panneau indique le nom, le statut et les étiquettes du job, ainsi que sa progression si elle est disponible. Utilisez **Ouvrir la session** ou **Ouvrir l’exécution** pour consulter la session ou l’exécution de l’expérience. Cliquez sur le nom du projet pour l’ouvrir. **Arrêter** apparaît si vous pouvez arrêter le job.

![Détails du job avec la progression, le temps restant estimé, les liens vers la session et le projet, les boutons de contrôle, la commande et les dernières lignes de sortie](images/jobs-panel.webp)

Plus bas figure ce que l’on sait de la tâche, comme sa session, son projet et son dossier, son heure de démarrage, le temps qui lui reste et la raison de cette estimation, ce qu’elle attend et comment elle s’est terminée. Sous **Commande**, vous pouvez copier la commande qu’elle exécute.

**Sortie** affiche la fin de ce que la tâche a écrit, actualisée toutes les quelques secondes pendant son exécution ; les lignes les plus récentes restent visibles, sauf si vous remontez.

- Pour un sous-agent, elle liste ses étapes.
- Pour une [tâche SLURM](#slurm-jobs), c’est la fin de son fichier de sortie, lu depuis son cluster.
- Certaines tâches, comme les sous-agents Hydor, les tâches d’arrière-plan de Codex et les tâches de tableau SLURM, n’ont pas de sortie ici : utilisez **Ouvrir la session**.

Une tâche en cours d’exécution propose aussi **Déplacer vers Serveurs** (**Déplacer vers En cours d’exécution** lorsqu’elle se trouve sous **Serveurs** ; voir [Serveurs](#servers)). Pour un travail qu’Hydor a trouvé en cours d’exécution de lui-même, le panneau indique « Found running on its own: its session’s agent left it running ».

**Arrêter** demande d’abord confirmation, puis met fin à la tâche :

- une tâche ou une commande s’arrête ;
- une tâche SLURM est annulée sur son cluster ;
- une exécution d’Expériences est arrêtée comme sur sa propre page ;
- la session d’un sous-agent Hydor est arrêtée ;
- un travail trouvé en cours d’exécution de lui-même met fin à tout son groupe de processus lorsqu’il en dirige un (comme un travail lancé avec `setsid`), et sinon à ce seul processus. S’il n’est pas terminé au bout de 10 secondes, il est arrêté de force.

Ce que la tâche a déjà fait est conservé. Un travail qui s’exécute dans une session hors d’Hydor, ainsi que les tâches d’arrière-plan de Codex, ne peuvent pas être arrêtés d’ici ; ils n’ont donc pas de bouton **Arrêter**.

## Comment les agents placent leur travail ici

Vous n’avez rien à configurer. Une tâche d’arrière-plan lancée par une session s’affiche ici d’elle-même.

Chaque session démarrée par l’app dispose aussi d’une commande appelée `job`, et les agents ont pour consigne de l’utiliser pour les longs travaux (au-delà d’une dizaine de minutes), afin qu’ils apparaissent ici avec un nom, une étiquette pour leur type de travail, leur progression et leur temps restant (voir [Quatre commandes que tout agent possède](/guide/agents#four-commands-every-agent-has)).

Dites ce que vous voulez avec vos mots, et l’agent s’occupe du reste :

- **L’une après l’autre** : « lance l’évaluation après la fin de la construction de l’index ». La seconde tâche attend la première, et ne démarre jamais si la première échoue.
- **Une à la fois** : « mets ces balayages dans une file d’attente ». Les tâches qui portent le même nom de file passent chacune à leur tour.
- **Durée prévue** : un agent peut donner sa propre estimation, utilisée jusqu’à ce que la progression de la tâche en dise davantage.
- **Type de travail** : « étiquette l’exploration web comme data-collection ». Les agents peuvent aussi lister les étiquettes utilisées et les étiquettes générales pas encore utilisées, et modifier ensuite les étiquettes de n’importe quelle tâche.
- **Travail déjà en cours** : « montre dans Tâches l’entraînement que tu as lancé tout à l’heure ». L’agent l’ajoute sans le redémarrer (`job adopt`) ; ce n’est pas disponible sous Windows. Lorsqu’il se termine, il indique **Terminée**, car personne ne peut savoir comment il s’est déroulé.

Sur macOS et Linux, une tâche Claude Code en arrière-plan ajoutée aux jobs apparaît une seule fois, sans tâche en double. Sa sortie indique toujours la progression et le job reste disponible une fois la tâche terminée.

### Le travail qu’un agent laisse tourner de lui-même

Le travail qu’un agent laisse tourner de lui-même n’exige rien de vous ni de l’agent, car Hydor le repère. Les agents en sont informés : ils savent qu’un tel travail s’affiche ici tout seul.

- Chaque processus lancé par un agent est marqué comme appartenant à sa session.
- Lorsqu’un processus survit à la commande de l’agent et quitte son arbre de processus (lancé avec `setsid`, `nohup` ou un `&` final, y compris dans des commandes qui utilisent vos clés enregistrées), Hydor ajoute le plus haut placé aux Tâches comme tâche de cette session.
- Il porte le nom de sa commande, avec son dossier et, lorsqu’il écrit dans un fichier ordinaire, sa sortie.
- Lorsqu’il se termine, il indique **Terminée**, car personne ne peut savoir comment il s’est déroulé, et un processus qui se termine moins d’une minute après avoir été repéré ne laisse aucune ligne dans **Terminées**.
- Un serveur ou un worker repéré ainsi est placé sous [Serveurs](#servers).

Cela fonctionne sous Linux et macOS. Ne sont pas repérés :

- le travail lancé sur un autre ordinateur par ssh (les tâches SLURM sont repérées autrement, plus bas) ;
- le travail dans un conteneur ou en tant que service systemd ;
- le travail lancé avant l’ajout de cette fonction ;
- les programmes d’aide qui restent en place par conception, comme gpg-agent, ssh-agent, l’entretien en arrière-plan propre à git et les connexions partagées de ssh.

### Les sessions qui attendent leurs tâches

Tant qu’une tâche lancée par une session attend ou s’exécute, cette session n’est pas terminée. C’est vrai pour une tâche lancée avec `job`, un travail laissé tourner de lui-même, une tâche SLURM qu’elle a soumise, ou une exécution d’Expériences qu’elle a démarrée.

- Son point continue de « respirer » en bleu et son statut indique « Working · 1 in background », même après l’arrêt de son agent.
- Sa notification **Terminées** n’arrive qu’une fois la tâche achevée.
- Les serveurs placés sous **Serveurs** ne la maintiennent pas en activité.
- Un sous-agent Hydor dont la tâche s’exécute compte comme un sous-agent en cours pour son responsable.
- Le bouton Arrêter près de sa zone de message laisse ces tâches en cours : arrêtez-les ici.

Si l’app est injoignable lorsqu’un agent démarre une tâche, la commande s’exécute quand même ; elle ne s’affiche simplement pas ici.

### Tâches SLURM

SLURM est le programme que de nombreux clusters de calcul utilisent pour mettre le travail en file, et `sbatch` est la commande qui lui envoie une tâche. Lorsqu’un agent soumet une tâche avec `sbatch`, sur cet ordinateur ou sur un cluster joint par ssh, Hydor la repère dans ce que l’agent a exécuté et la suit comme une tâche de cette session. Ni vous ni l’agent n’avez rien à faire.

- Il relève le numéro de la tâche dans ce que la commande a affiché, et le vérifie sur le cluster.
  - Lorsque la commande n’a affiché aucun numéro, il retient vos tâches arrivées dans la file de ce cluster pendant l’exécution de la commande ; une tâche que vous y auriez envoyée vous-même dans ces mêmes minutes serait donc listée aussi.
  - Un script que l’agent écrit dans la même commande puis exécute, ici ou après l’avoir copié sur le cluster, est lu lui aussi : les tâches qu’il soumet sont trouvées.
  - Un essai à blanc (`sbatch --test-only`), ou une commande qui ne fait que lire un fichier dont le nom se termine par `.sbatch`, n’est pas une tâche.
- Elle est listée sous le nom que SLURM lui donne. Sa ligne, et **Où** dans son panneau, indiquent son numéro et son cluster, par exemple « SLURM 4815162 on hpc ».
  - Tant qu’elle attend, le panneau en donne la raison, et l’heure à laquelle SLURM prévoit de la démarrer, si SLURM l’indique.
  - Une tâche n’a un temps restant que si l’agent a donné une estimation.
- Hydor interroge le cluster environ une fois par minute, par ssh avec les clés de cet ordinateur et son `~/.ssh/config`, et ne demande jamais de mot de passe.
  - Le cluster doit donc être de ceux que ssh joint depuis cet ordinateur sans rien saisir.
  - Parmi les options de la commande ssh de l’agent, seuls le port et le nom d’utilisateur sont conservés.
- Elle se termine par **Terminé**, **Échec** ou **Arrêtées**, avec la raison, par exemple la limite de temps du cluster ou une mémoire insuffisante. Lorsque le cluster ne dit plus comment elle s’est déroulée, elle se termine par **Terminée**.
- Lorsque le cluster est injoignable, la tâche reste dans son dernier état connu, et sa ligne et son panneau l’indiquent avec la raison (« Cannot reach hpc to check it: »).
  - Hydor réessaie, à intervalles allant jusqu’à cinq minutes, et abandonne au bout de 3 jours : la tâche indique alors **Terminée**.
- Une tâche de tableau (`--array`) est une seule tâche : elle s’exécute tant que l’une de ses sous-tâches s’exécute, et échoue dès que l’une d’elles échoue, en indiquant combien.
- **Arrêter** l’annule sur le cluster, comme le fait `scancel`.
- Les exécutions que [Expériences](/guide/experiments) envoie à un cluster y sont suivies, et ne sont pas listées deux fois.

Certaines tâches sont envoyées hors de la vue d’Hydor, par exemple par un script qui n’affiche aucun numéro après son retour, ou depuis votre propre terminal. Un agent les ajoute avec `job slurm` et leurs numéros, après avoir vérifié qu’elles sont sur le cluster : dites « ajoute la tâche 4815162 du cluster hpc aux Tâches ».

## Demander à un agent

- « Lance l’évaluation comme tâche après la fin de la construction de l’index. »
- « Étiquette l’exploration web comme data-collection. »
- « Montre-moi seulement les expériences en cours d’exécution. »
- « Regroupe mes jobs actifs par projet et dis-moi lesquels sont en attente. »
- « Trouve l’évaluation sur unity et dis-moi ce qu’elle attend. »
- « Soumets l’entraînement au cluster et préviens-moi quand il est terminé. »
- « Ajoute les tâches 4815162 et 4815163 du cluster hpc aux Tâches. »
- « Lance ces trois balayages un à la fois dans une file d’attente. »
- « Qu’est-ce qui tourne encore, et quand sera-ce terminé ? »
- « Arrête le téléchargement et lance plutôt les tests comme tâche. »
- « Pourquoi la dernière construction a-t-elle échoué ? Regarde la sortie de sa tâche. »
- « Laquelle de mes sessions a laissé quelque chose en cours d’exécution ? »
- « Pourquoi cette session indique-t-elle encore Working après la réponse de l’agent ? »
- "Affichez cette tâche Claude Code en cours une seule fois comme job et suivez sa sortie."
