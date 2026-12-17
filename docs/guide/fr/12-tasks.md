# Tâches planifiées

La liste des programmations apparaît en premier ; le calendrier hebdomadaire ou mensuel se trouve en dessous.

Ouvrez **Tâches planifiées** sous la recherche dans la barre d’icônes de gauche, ou sous **Nouvelle conversation** dans la barre latérale des conversations. Sur téléphone, ouvrez d’abord le menu. Ce raccourci conserve la fenêtre actuelle et reste sélectionné pour la liste des tâches et son calendrier.

Une tâche planifiée est un travail d’agent qui démarre tout seul. Elle peut démarrer :

- à une heure donnée de la journée, toutes les quelques minutes ou heures, ou une seule fois ;
- quand un autre service appelle son webhook ;
- quand quelque chose que vous surveillez change ;
- quand un nouvel e-mail ou un nouvel enregistrement arrive dans une app connectée ;
- un délai fixé avant chaque événement de votre agenda.

Utilisez-en une pour un point du matin, un rappel, un prix ou une page à garder à l’œil, un rapport hebdomadaire, chaque nouvelle facture reçue par e-mail, une première réponse à chaque nouveau prospect, un résumé avant chaque appel client, une relecture de chaque nouvelle pull request ou un coup d’œil à chaque exécution de CI en échec : le résultat vous parvient sans que vous ayez à démarrer une session.

![Paramètres → Tâches planifiées : le travail qui démarre tout seul](images/tasks.webp)

## Ce qu’est une tâche planifiée

Une tâche planifiée est un prompt associé à un déclencheur. Chaque fois que le déclencheur se produit, l’app lance une exécution : une nouvelle session avec l’agent, le modèle et le dossier de la tâche, dont le premier message est le prompt de la tâche (ou, si vous le choisissez, le prompt est envoyé dans une session que vous avez déjà).

L’agent travaille comme dans n’importe quelle session. À la fin, il dit en une ligne comment cela s’est passé, et l’historique de la tâche conserve cette ligne, le coût et un lien vers la session.

```mermaid
flowchart TD
  A[Le déclencheur se produit] --> B[L’app lance une exécution]
  B --> C[Nouvelle session avec l’agent, le modèle et le dossier de la tâche]
  C --> D[L’agent travaille sur le prompt]
  D --> E[L’agent dit en une ligne comment cela s’est passé]
  E --> F[L’historique conserve la ligne, le coût et la session]
  E --> G{Comment cela s’est-il passé ?}
  G -- Terminé avec quelque chose à signaler --> H[Notification avec la ligne]
  G -- Rien de nouveau --> I[Reste silencieux]
  G -- Échec ou blocage --> J[Un avis arrive toujours]
```

Une tâche peut démarrer :

- **À une heure précise** : une heure de la journée, les jours de la semaine que vous choisissez, ou par une expression cron.
- **Répétition** : toutes les X minutes (au moins 5) ou heures.
- **Une fois** : à une date et une heure données.
- **Suivre** : quand une surveillance repère un changement. Une surveillance regarde sans modèle, donc ses vérifications ne coûtent aucun token ; l’agent ne se réveille que si quelque chose a changé. Elle peut observer :
  - un flux, une page web, une valeur dans du JSON, un dossier ou la sortie d’une commande ;
  - un nouvel e-mail dans l’un de vos comptes de messagerie ;
  - une nouveauté dans une app connectée (une affaire, un fichier, un ticket, un paiement) ;
  - un délai fixé avant chaque événement d’un agenda connecté.
- **Webhook** : quand un autre service (GitHub, Gitea, un formulaire, un script à vous) appelle l’adresse propre à la tâche.

Une tâche peut aussi exécuter l’une de vos apps à la place d’un prompt : chaque fois que son déclencheur se produit, l’app s’exécute avec les réponses que vous avez définies, et l’historique de la tâche renvoie vers cette exécution (voir [Exécuter une app toute seule](/guide/apps#run-an-app-by-itself)).

Les heures sont exprimées dans votre fuseau horaire, que l’app reprend de votre navigateur. Une exécution qui n’a pas pu démarrer à l’heure prévue, parce que l’ordinateur était éteint ou en veille ou que l’app ne tournait pas, s’exécute dès que possible.

Vos tâches se trouvent dans [Paramètres → Tâches planifiées](/settings?s=tasks) (**Paramètres → Agents → Tâches planifiées**). La zone de recherche (Ctrl+K, ⌘K sur Mac) trouve aussi une tâche par son nom et l’ouvre à cet endroit. Il y a cinq façons d’en créer une :

- **Nouvelle tâche** dans les Paramètres, où vous réglez chaque élément vous-même.
- **Partir d’un exemple** : un court formulaire pour une tâche courante.
- Demander à un agent dans n’importe quelle conversation (« rappelle-moi vendredi à 9 h ») : il affiche une carte que vous confirmez.
- **En faire une automatisation** dans le menu d’une session : cela rédige une tâche à partir d’une session qui a bien fonctionné.
- **Ajouter une planification** dans les **Exécutions** d’une app : une tâche qui exécute cette app.

Reprendre une session toute seule une fois que la limite d’utilisation d’un forfait est réinitialisée relève d’un réglage distinct : [Paramètres → Général → Reprendre après les limites d’utilisation](/settings?s=general&find=Resume%20after%20usage%20limits) (voir [Utilisation, limites et coûts](/guide/usage)).

## Voir vos tâches planifiées

[Paramètres → Tâches planifiées](/settings?s=tasks) contient un groupe, **Vos tâches**, dont la ligne indique votre fuseau horaire (son (i) précise qu’une exécution qui n’a pas pu démarrer, parce que l’ordinateur était éteint, s’exécute dès que possible), et qui liste vos tâches, les plus anciennes d’abord. La liste se met à jour toute seule au fil des exécutions qui démarrent et se terminent. **Vue de la semaine**, à côté de **Nouvelle tâche**, les affiche toutes sur un calendrier (voir [Voir la semaine : ce qui s’est exécuté et ce qui s’exécute ensuite](#see-the-week-what-ran-and-what-runs-next)). Chaque ligne indique :

![Vos tâches dans Paramètres → Tâches planifiées : chacune avec son déclencheur, ses dernières exécutions et le menu (⋯) ouvert sur l’une d’elles](images/tasks-row.webp)

- Une icône pour le déclencheur (un calendrier, un œil pour une surveillance, un symbole de webhook), le nom de la tâche et l’icône de son agent.
- Quand elle s’exécute et où, par exemple « En semaine à 09:00 · nouvelle session dans reports · prochaine dans 14 h 20 min », ou « publie dans une session ».
- Pour une surveillance, son dernier contrôle : « Contrôle il y a 5 min : 12 éléments, 2 nouveaux » (en orange quand le contrôle a échoué).
- Quand la tâche s’est mise en pause d’elle-même, la raison, avec « Activez-la pour réessayer. »
- Des points pour ses dernières exécutions (jusqu’à six, les plus anciennes d’abord : vert pour terminé, orange pour partiellement terminé ou bloqué, rouge pour échec ou erreur, gris pour rien de nouveau) avec **Historique** à côté ; **Dernière exécution il y a 3 h** (en rouge, avec la raison, quand la dernière exécution n’a pas pu démarrer) ; et **Ouvrir**, qui ouvre la session de la dernière exécution.
- Pour une tâche webhook, son adresse avec un bouton de copie et, pour une tâche créée à partir d’un exemple, l’endroit où la coller dans le service qui l’appelle.
- Pour un message que vous programmez depuis une session afin qu’il parte plus tard, la marque **Message**, ses mots, le moment de son envoi et la session dans laquelle il part ([Messages envoyés plus tard](#messages-sent-later)).

À droite de chaque ligne se trouvent un interrupteur qui met la tâche en pause ou l’active, et le menu de la tâche (⋯) : **Exécuter maintenant**, **Tester sans envoyer**, **Modifier**, **Historique**, **Dupliquer**, **Déplacer vers une autre machine…** (seulement quand vous avez une autre machine vers laquelle la déplacer, et pas pour une tâche qui publie dans une session), **Nouvelle adresse** (tâches webhook uniquement) et **Supprimer**.

Une carte de tableau de bord qui se tient à jour toute seule est aussi listée, au nom du tableau de bord : « Boutique · Ventes par jour : actualisation ». Sa ligne a son interrupteur, **Actualiser maintenant** et **Ouvrir le tableau de bord**, qui ouvre les paramètres de la carte sur le tableau de bord : sa question, sa planification et son niveau s’y modifient, et **Arrêter l’actualisation** (ou retirer la carte, ou supprimer le tableau de bord) la retire de cette liste ([Tenir les cartes à jour](/guide/library#keep-cards-up-to-date)).

Quand il n’y a encore aucune tâche, la liste indique « Aucune tâche planifiée pour l’instant : partez d’un exemple ci-dessous, ou demandez à un agent d’en configurer une ».

## Voir la semaine : ce qui s’est exécuté et ce qui s’exécute ensuite

Tout ce qui s’exécute tout seul est au même endroit : [Agents → Planifications](/agents/schedules), l’espace **Planifications** dans la colonne de la page Agents (un onglet en haut sur un téléphone). **Vue de la semaine** dans Paramètres → Tâches planifiées l’ouvre aussi, tout comme la zone de recherche.

![Planifications : une semaine avec chaque exécution sous forme de bloc à son heure, colorée selon son déroulement, et les exécutions à venir dessinées en transparence](images/tasks-week.webp)

Elle réunit vos tâches planifiées, les planifications de vos agents, celles de vos apps (**Mettre à jour automatiquement** aussi), les cartes de tableau de bord qui se tiennent à jour toutes seules, les surveillances et les webhooks, pour que vous voyiez ce qui s’exécute demain, pourquoi plusieurs tâches ont démarré à 08:00, et comment s’est passée la semaine dernière.

- **La semaine** : sept jours côte à côte, du lundi au dimanche, les heures sur le côté et aujourd’hui repéré, avec un trait à l’heure actuelle.
  - Chaque exécution passée est un bloc à son heure, colorée selon son déroulement : vert pour **Terminé**, gris pour **Rien de nouveau**, orange pour **Votre intervention est requise** (partiellement terminé ou bloqué), rouge pour **Échec** (ou une erreur).
  - Les exécutions à venir sont dessinées en transparence, avec un bord en pointillés et leur nom.
  - Quand plus de trois démarrent en même temps, deux s’affichent et un bloc **+2** (ou plus) liste les autres.
- **La colonne de chaque jour** indique ce que ses exécutions ont coûté et combien ont échoué.
- **Toutes les quelques minutes, surveillances et webhooks** : pour ce qui s’exécute plus de huit fois par jour, les surveillances et les webhooks apparaissent sous la forme d’une bande par tâche au-dessus des heures, plutôt que d’un bloc par exécution.
  - Chaque jour a une barre qui montre le déroulement de ses exécutions, combien se sont exécutées, et **+48** (par exemple) pour celles à venir.
  - Cliquez sur la ligne pour les replier.
- **Cliquez sur un bloc** pour afficher sa carte :
  - comment cela s’est passé, quand, combien de temps cela a pris et combien cela a coûté, ce qui l’a déclenchée (quand ce n’était pas sa planification), le résumé en une ligne de l’agent ;
  - **Ouvrir sa session** (ou **Ouvrir son exécution**, pour une app), **Modifier**, **Pause** (ou **Activer**) et **Supprimer**.
  - Une exécution à venir indique quand elle s’exécute, avec les trois mêmes boutons (**Modifier**, **Pause** ou **Activer**, **Supprimer**).
  - Le jour d’une bande compte ses exécutions selon leur déroulement, avec **Ouvrir la dernière** quand il y a une session, et les trois mêmes boutons.
  - L’actualisation d’une carte de tableau de bord n’a pas de **Supprimer** : on l’arrête sur son tableau de bord.
- **Clic droit sur un élément** (un bloc, une exécution à venir ou le jour d’une bande) ou sur une ligne de la liste pour afficher un menu : **Modifier**, **Pause** (ou **Activer**), **Déplacer vers une autre machine…** (voir [Déplacer une tâche vers une autre machine](#move-a-task-to-another-machine)) et **Supprimer…**, qui demande d’abord « Supprimer *nom* ? ».
  - **Déplacer vers une autre machine…** n’apparaît que quand vous avez une autre machine vers laquelle la déplacer, et pas pour une planification qui publie dans une session.
  - Pour l’actualisation d’une carte de tableau de bord, le menu indique **L’arrêter sur son tableau de bord** à la place, et vous y conduit ; il n’a pas de **Déplacer vers une autre machine…**.
  - Au clavier, la touche Menu ou Maj+F10 sur un élément sélectionné l’ouvre et Échap le ferme.
  - Là où il n’y a pas de clic droit (téléphone ou tablette), appuyez sur l’élément : sa carte a les mêmes boutons.
- **‹** et **›** passent à la semaine précédente ou suivante, et **Aujourd’hui** revient à la semaine en cours.
- **Semaine** et **Mois**, en haut à droite, passent à un mois : chaque jour avec une barre du déroulement de ses exécutions, combien se sont exécutées et ont échoué, combien sont à venir (et **+48 répétitions** pour ce qui s’exécute toutes les quelques minutes), et son coût. Cliquez sur un jour pour ouvrir sa semaine.
- La ligne au-dessus du calendrier additionne ce qui est affiché : combien se sont exécutées, combien ont échoué, ce qu’elles ont coûté et combien sont à venir, puis ce que signifient les couleurs et votre fuseau horaire.
- **Les pastilles** en haut (**Tout**, **Tâches**, **Agents**, **Apps**, **Tableaux de bord**, **Surveillances**, **Webhooks**, **En pause**, chacune avec son nombre) n’affichent que ces éléments : sur le calendrier, dans ses totaux et dans la liste.

Sous le calendrier, **Tout ce qui s’exécute tout seul** liste chaque élément : ce qui s’exécute en premier d’abord, puis les surveillances et les webhooks, puis ce qui est en pause. Une ligne indique :

- son nom et à qui elle appartient (**Agent ·** et l’agent, **App ·** et l’app, **Tableau de bord ·** et le tableau de bord, ou **Tâche**) ;
- quand elle s’exécute et la prochaine fois, et pourquoi elle s’est mise en pause d’elle-même ;
- des points pour ses dernières exécutions avec **Dernière exécution il y a 3 h :** et le déroulement, le résumé de l’agent et **Ouvrir**.

À droite d’une ligne :

- L’interrupteur la met en pause ou l’active.
- La corbeille la supprime après confirmation (pas pour l’actualisation d’une carte de tableau de bord).
- Le crayon l’ouvre là où vous la modifiez :
  - la planification d’un agent, sur la page de l’agent ;
  - celle d’une app, sous les **Exécutions** de l’app (ou les **Paramètres** de sa page, pour **Mettre à jour automatiquement**) ;
  - les actualisations d’une carte de tableau de bord, sur son tableau de bord (son **La tenir à jour…** : [Tenir les cartes à jour](/guide/library#keep-cards-up-to-date)) ;
  - toute autre tâche, ici dans Paramètres → Tâches planifiées, avec son formulaire ouvert.

Les heures sont exprimées dans votre fuseau horaire. Sur un téléphone, Planifications affiche un jour à la fois : **‹** et **›**, ou un balayage latéral, passent au jour précédent ou suivant.

## Créer une nouvelle tâche

1. Ouvrez [Paramètres → Tâches planifiées](/settings?s=tasks) et sélectionnez [**Nouvelle tâche**](/settings?s=tasks&find=New%20task), le bouton à côté du titre de la page. Le formulaire **Nouvelle tâche planifiée** s’ouvre.
2. Saisissez un nom, choisissez l’agent et le dossier, puis rédigez la consigne.
3. Sous **Quand**, choisissez le moment de l’exécution.
4. Sous **Chaque exécution**, choisissez la destination de chaque exécution et ses limites.
5. Si vous le souhaitez, sélectionnez **Exécution de test** pour l’essayer une fois sans l’enregistrer (voir [Essayer une tâche avec une exécution de test](/guide/tasks#try-a-task-with-a-test-run)).
6. Sélectionnez **Créer la tâche**.

![Le formulaire Nouvelle tâche planifiée : nom, agent et dossier, les sélecteurs, la consigne, Quand et Chaque exécution](images/tasks-form.webp)

**Créer la tâche** et **Exécution de test** restent inactifs tant que la tâche n’a pas de nom ni de consigne. Une nouvelle tâche est réglée pour s’exécuter à 09:00 en semaine, avec le dernier agent que vous avez choisi sur la page de démarrage, dans le dossier par défaut de l’app (en général votre dossier personnel).

### Nom, agent et dossier

- **Nom** (le champ qui indique « Nom, par ex. Résumé CI du matin ») : la façon dont la tâche apparaît dans la liste, dans les notifications et dans les titres des sessions de ses exécutions (« Brief du matin · 3 nov., 07:30 »). 120 caractères au maximum.
- La pastille de l’agent : qui exécute la tâche. Claude Code, Codex, Custom ou un autre agent que vous avez ajouté (voir [Agents, comptes et modèles](/guide/agents-models)). Choisir un autre agent efface le modèle et l’effort, et applique les autorisations habituelles de cet agent.
- La pastille du dossier : le dossier dans lequel travaille chaque exécution. Saisissez un chemin ou choisissez-en un, puis sélectionnez **Utiliser ce dossier**. Le dossier doit exister.

### Modèle, effort, autorisations et autres options

La ligne située en dessous reprend les sélecteurs de la page de démarrage :

- **Modèle** et **Effort** : le modèle et l’intensité de sa réflexion. Si vous n’y touchez pas, ce sont les valeurs par défaut de l’agent.
  - **Automatique** arrive en premier dans le menu **Modèle**, comme sur la page de démarrage : les sessions de la tâche démarrent sur Meilleur, et leur agent principal peut passer lui-même à Max lorsqu’un problème s’avère trop difficile (voir [Niveaux : un modèle pour chaque type de travail](/guide/agents-models#tiers-a-model-for-each-kind-of-job)).
  - Cette option est proposée lorsque [**Diriger avec des sous-agents**](/settings?s=models&find=Lead%20with%20subagents) est activé et que le programme dispose de niveaux (pour Custom, dès que son niveau Meilleur indique un modèle), et pas pour une tâche confidentielle.
  - Une nouvelle tâche démarre sur Automatique partout où cette option est proposée ; une tâche enregistrée auparavant conserve son modèle, et vous pouvez le modifier ici à tout moment.
  - Dans un terminal, `hydor tasks new … --model auto` fait la même chose (voir [Hydor dans un terminal](/guide/terminal)).
  - Un modèle choisi par son nom est utilisé tel quel.
- **Autorisations** : ce que l’agent peut faire sans vous demander. Une nouvelle tâche démarre sur **Demander** pour Claude Code, **Automatique** pour Codex et **Automatique** pour Custom (les étapes courantes se déroulent, les étapes risquées demandent votre accord). Il se peut que personne ne soit présent au moment d’une exécution : une exécution qui a besoin de votre approbation l’attend, dans sa session et dans la [boîte de réception](/guide/inbox).
- **Agent**, **Mémoire** (lorsque la mémoire est activée), **Plafond de dépenses**, **Essaim** et **Recherche** : la nouvelle session de chaque exécution démarre avec ces réglages, comme une session lancée depuis la page de démarrage (voir [Sessions](/guide/sessions), [Agents](/guide/agents) et [Mémoire](/guide/memory)).
  - Une tâche exécutée par l’un de vos agents fait partie des planifications de cet agent : elle apparaît sur la page de l’agent, ses exécutions reçoivent le niveau de l’agent et comptent dans son budget mensuel.
  - Une exécution qui échoue ou s’arrête sur une erreur au niveau de l’agent est relancée un niveau au-dessus, jusqu’à Meilleur, sauf si l’option **Monter d’un niveau quand une vérification échoue** de l’agent est désactivée.
  - Un agent qui réfléchit avec un niveau s’exécute toujours sur son niveau, quel que soit le modèle indiqué dans la tâche.
  - Lorsque l’agent garde une conversation qui lui est propre, chaque exécution publie dans cette conversation au lieu de démarrer une nouvelle session.

### La consigne

Ce que l’agent doit faire à chaque fois. Rédigez-la sous forme d’instructions complètes : une exécution démarre de zéro et ne voit pas la conversation dans laquelle l’idée vous est venue. Elle peut compter jusqu’à 50 000 caractères.

Le premier message de chaque exécution contient plus que votre consigne : une ligne indiquant le nom de la tâche, sa fréquence, la raison du démarrage de cette exécution et l’heure actuelle ; une demande de rapport sur le déroulement ; et les notes de la tâche issues des exécutions précédentes. Dans la session de l’exécution, tout cela s’affiche sur une seule ligne, par exemple « Tâche planifiée Brief du matin · En semaine à 07:30 ». Sélectionnez-la pour lire la consigne et, sous « Ajouté par l’app pour cette exécution », le reste.

### Quand elle s’exécute

**Quand** propose cinq choix : **À une heure précise**, **Répétition**, **Une fois**, **Suivre** et **Webhook**. Pour les trois premiers, une ligne en dessous (« Prochaine : … ») indique les prochaines exécutions, jusqu’à trois, dans votre fuseau horaire.

- **À une heure précise** : une heure de la journée et les jours de la semaine (D L M M J V S). Sélectionnez un jour pour l’activer ou le désactiver ; les sept jours signifient tous les jours, et au moins un jour reste toujours activé.
- **Expression cron…** (sous **À une heure précise**) transforme l’heure et les jours en expression cron, une manière standard d’écrire des planifications, que vous pouvez ensuite modifier ; **Plutôt une heure de la journée** permet de revenir en arrière.
  - Elle comporte cinq champs : minute, heure, jour du mois, mois et jour de la semaine (0 ou 7 pour dimanche), dans votre fuseau horaire.
  - `*/15 9-17 * * 1-5` s’exécute toutes les 15 minutes de 09:00 à 17:45 en semaine.
  - Les noms de mois et de jours (`jan`, `mon`) et les raccourcis `@hourly`, `@daily`, `@weekly`, `@monthly` et `@yearly` fonctionnent aussi.
  - Une expression invalide est refusée, avec la raison, lors de l’enregistrement.
- **Répétition** : « Toutes les [nombre] minutes » ou « heures ». L’intervalle minimal est de 5 minutes ; une nouvelle tâche répétée s’exécute toutes les heures. La première exécution a lieu un intervalle après l’enregistrement.
- **Une fois** : une date et une heure (une heure après le moment présent au départ).
  - Après une exécution réussie (**Terminé** ou **Rien de nouveau**), la tâche est supprimée, puisqu’il ne lui reste plus rien à faire.
  - Après une exécution qui a échoué ou qui a besoin de vous, elle se désactive d’elle-même et reste dans la liste, afin que vous puissiez voir pourquoi et la relancer avec **Exécuter maintenant**.
- **Suivre** : voir [Surveiller un changement](/guide/tasks#watch-for-a-change).
- **Webhook** : voir [Lancer des exécutions depuis un autre service avec un webhook](/guide/tasks#start-runs-from-another-service-with-a-webhook).

Dans les apps de bureau, l’ordinateur ne se met pas en veille de lui-même depuis quelques minutes avant l’heure d’une exécution jusqu’à son démarrage, ni pendant qu’elle travaille (voir [Garder l’ordinateur éveillé](/guide/app#keep-the-computer-awake)) ; les vérifications d’un suivi ne le maintiennent pas éveillé. Fermer le capot d’un ordinateur portable le met tout de même en veille, et un ordinateur en veille à l’heure prévue exécute la tâche à son réveil. Pour des exécutions qui doivent avoir lieu à toute heure, utilisez un ordinateur qui reste allumé.

### Chaque exécution

- **Démarre une nouvelle session** (le choix par défaut), ou **Publie dans :** l’une de vos sessions récentes avec le même agent (les 40 plus récentes qui ne sont pas archivées).
  - Publier dans une session garde toutes les exécutions dans une seule conversation, qui utilise son propre modèle et ses propres réglages.
  - Lorsque l’agent de cette session est occupé, le message de l’exécution attend dans sa file jusqu’à la fin du tour, et le coût de l’exécution ne compte que sa propre part.
- **S’arrête au-delà de $** : un plafond de dépenses pour chaque exécution, aux tarifs de l’API. La session de l’exécution s’arrête dès qu’elle a dépensé ce montant (vérifié après chaque appel au modèle). Vide signifie aucun plafond. C’est le même plafond que la pastille **Plafond de dépenses** ci-dessus, et comme elle, il s’applique aux nouvelles sessions.
- **Au plus [ ] exécutions par jour** (tâches de webhook et de suivi) : la tâche ne démarre pas plus d’exécutions que ce nombre entre deux minuits (dans votre fuseau horaire). Vide signifie aucune limite.
  - Un appel de webhook au-delà reçoit une réponse qui en explique la raison et ne démarre rien ; un suivi garde ce qu’il a vu et démarre l’exécution le jour suivant.
  - Vous êtes prévenu une fois par jour lorsqu’elle en retient une.
  - Les exécutions lancées à la main et les exécutions de test ne comptent pas.
- **Mettre en pause après [3] échecs consécutifs** : la tâche se met elle-même en pause après ce nombre d’exécutions échouées d’affilée, et vous en indique la raison. 0 signifie que les échecs ne la mettent jamais en pause ; le maximum est 50.
- **Notifications de ses sessions** : **Tout** ou **Seulement quand il faut mon intervention** (voir [Notifications d’une tâche](#notifications-from-a-task)).

La ligne en dessous le résume : « Une exécution vous dit comment elle s’est passée ; celle qui n’a rien à signaler reste silencieuse, et les échecs notifient toujours. »

## Surveiller un changement

Un observateur est une vérification légère qui s’exécute toutes les quelques minutes sans modèle et ne réveille l’agent que lorsque quelque chose a changé. Choisissez **Suivre** sous **Quand**, puis ce qu’il faut regarder :

![La partie Quand d’une nouvelle tâche avec Suivre choisi : une page, la partie à regarder et la fréquence](images/tasks-watch.webp)

- **Flux** : l’**Adresse** d’un flux RSS ou Atom (la liste des nouveaux articles que de nombreux sites, blogs et hébergeurs de code publient). Chaque nouvel élément réveille l’agent, avec son titre, son lien, sa date et son résumé (jusqu’à 25 à la fois).
- **Page** : l’**Adresse** d’une page web, et **Quelle partie** compte :
  - **Page entière** : toute modification de son texte lisible.
  - **Près d’un texte** : seulement les lignes contenant ce texte, ainsi que la ligne qui précède et celle qui suit chacune (pour un prix, « Prix »).
  - **Sélecteur** : la partie qu’un sélecteur CSS simple désigne (les noms qu’une page web donne à ses parties) : une balise, `#id`, `.class` ou `[attribute=value]`, combinés ou imbriqués, comme `main .price`.

  L’exécution reçoit les lignes apparues et les lignes disparues. L’observateur lit la page telle que le serveur la reçoit, sans exécuter les scripts de la page ; utilisez donc **Tester** pour vérifier qu’il voit ce que vous voyez.
- **JSON** : l’**Adresse** d’une réponse JSON (le format de données que fournissent les API de nombreux services), **Valeur à** un chemin comme `data.price` ou `data.items[0].price`, et **Réveiller quand il** change, égale, n’est pas, dépasse, est inférieur à ou contient une **Valeur**.
  - Les nombres se comparent comme des nombres.
  - Une condition réveille l’agent quand elle commence à être respectée, et non à chaque vérification tant qu’elle l’est.
- **Dossier** : un **Dossier** sur cet ordinateur et, si vous le souhaitez, **Seulement les fichiers comme** un motif tel que `*.pdf` (`*` remplace n’importe quel texte, `?` un seul caractère). Les nouveaux fichiers réveillent l’agent, avec leurs noms, tailles et dates. Les fichiers cachés et les sous-dossiers sont ignorés.
- **Commande** : une **Commande** exécutée avec votre shell dans le dossier de la tâche à chaque vérification, pendant une minute au plus, et le choix de réveiller **Quand sa sortie change** ou **Quand son code de sortie change** (le nombre par lequel se termine une commande : 0 signifie en général qu’elle a réussi). L’exécution reçoit la sortie et ce qui y a changé.
- **E-mail** : les nouveaux e-mails d’un compte de messagerie que vous avez connecté (voir [Connecter votre messagerie](/guide/connections#connect-your-email)).
  - Choisissez le **Compte** et le **Dossier** (la boîte de réception, sauf si vous en choisissez un autre) et, si vous le souhaitez, seulement les e-mails dont **L’expéditeur contient** ou **L’objet contient** un certain texte, ou **Seulement les e-mails encore non lus**.
  - Chaque nouvel e-mail démarre sa propre exécution, dans la limite de 10 par vérification : qui l’a envoyé et à qui, la date, l’objet et son texte, comme données externes, avec ses pièces jointes enregistrées dans le dossier de la tâche, sous email-attachments.
  - Quand plus de 10 e-mails arrivent entre deux vérifications, les 10 plus récents ont chacun une exécution et la première exécution énumère les plus anciens en une ligne. Un e-mail ne démarre jamais deux exécutions, même après un redémarrage de l’app.
- **App connectée** : une nouveauté dans l’une des apps que vous avez connectées (voir [Apps connectées](/guide/connections)), comme une nouvelle affaire ou un nouveau contact dans un CRM, un nouveau fichier dans un cloud, un nouveau ticket ou un nouveau paiement.
  - Choisissez le **Compte**, puis l’**Outil** qu’elle appelle à chaque vérification : seuls ses outils qui consultent (lister ou rechercher) sont proposés, jamais un outil qui envoie, modifie, supprime ou paie, et seulement ceux qui sont activés pour elle.
  - **Partir de** propose des points de départ prêts à l’emploi quand l’app contient ce type d’éléments (**Nouveaux fichiers**, **Nouveaux contacts**, **Nouvelles affaires**, **Nouveaux tickets**, **Nouveaux paiements** et d’autres) : chacun choisit l’un des outils du compte et remplit ses champs.
  - Remplissez les champs de l’outil comme vous le souhaitez ; dans un champ, `{{now}}` représente l’heure de chaque vérification et `{{now+2d}}` celle de deux jours plus tard (`{{today}}` et `{{tomorrow}}` aussi).
  - **Essayer** appelle l’outil une fois et montre ce qui est revenu : l’endroit de sa réponse où se trouvent les éléments (**Les éléments sont dans**), le champ qui les distingue (**Distingués par**, comme un identifiant ou une adresse), les premiers éléments, et **Ce qu’il a répondu** en entier.
    - Choisissez-y une autre liste ou un autre champ si ceux qu’il a trouvés ne conviennent pas.
  - Chaque nouvel élément démarre ensuite sa propre exécution, dans la limite de 10 par vérification, avec l’élément comme données externes ; quand davantage d’éléments arrivent en même temps, la première exécution nomme les autres en une ligne. Un élément ne démarre jamais deux exécutions, même après un redémarrage de l’app.
  - Demandez à l’outil les plus récents en premier, et en nombre suffisant, là où ses champs le permettent.
  - **Avant chaque événement** : pour un calendrier connecté, une exécution à un moment fixé avant chacun de ses événements, plutôt qu’une pour chaque nouvel élément.
    - **Lancer une exécution** **15 min**, **30 min** ou **1 heure** avant chaque événement, ou **La veille au soir** **À** une heure de votre choix, et si vous le souhaitez seulement les événements dont **Le titre contient** un texte, ou **Seulement les événements avec d’autres personnes**.
    - Utilisez l’outil qui liste vos événements, avec des champs allant de `{{now}}` à `{{now+2d}}` environ, et choisissez le champ qui contient le début de chaque événement sous **Heure de début en** après **Essayer**.
    - L’observateur lit les événements à venir à chaque vérification, puis une fois de plus au moment de chaque événement. Un événement déplacé a son exécution avant sa nouvelle heure ; un événement annulé n’en a aucune.

Ensuite :

- **Vérifier toutes les [nombre] minutes** : la fréquence des vérifications, de 1 minute à une semaine. Un nouvel observateur vérifie toutes les 15 minutes.
- **Autoriser les adresses de cet ordinateur ou de son réseau** (flux, pages et JSON) : désactivé tant que vous ne cochez pas la case, si bien qu’un observateur n’atteint que des sites publics. Vous seul pouvez l’autoriser, ici dans le formulaire ; un observateur proposé par un agent n’atteint jamais votre propre réseau.
- **Tester** : montre ce que l’observateur voit maintenant, avec une ligne comme « 12 items (first look) » et un échantillon de ce qu’il a lu, ou ce qui s’est mal passé.

Comportement d’un observateur :

- Son premier regard après l’enregistrement ne fait que prendre note ; les changements suivants réveillent l’agent. Modifier ce qu’une tâche surveille la fait repartir de zéro.
- Ce qu’il a lu parvient à l’agent marqué comme données externes, à exploiter et jamais à suivre comme des instructions.
- Un changement qui survient pendant que l’exécution du précédent est encore en cours attend la vérification suivante. Les nouveaux e-mails, les nouveaux éléments d’une app connectée et les événements de calendrier font exception : chacun démarre sa propre exécution.
- Quand une vérification échoue (le site est hors service, le texte n’est plus sur la page, une app connectée est déconnectée ou sa réponse a changé), la ligne l’indique et aucune exécution ne démarre sur ce qui n’a pas pu être lu.
  - Après autant de vérifications ratées d’affilée que **Pause après … échecs d’affilée** le permet, la tâche se met en pause : « Paused after its check failed 3 times in a row: … ».
- **Exécuter maintenant** sur une tâche d’observation exécute l’agent avec ce que l’observateur voit maintenant, plutôt qu’avec un changement.

## Démarrer des exécutions depuis un autre service avec un webhook

Un webhook est une adresse qu’un autre service appelle quand quelque chose se produit : GitHub quand une pull request s’ouvre, un formulaire quand quelqu’un l’envoie, un script à vous. Choisissez **Webhook** sous **Quand** et enregistrez la tâche pour obtenir son adresse. Elle s’affiche dans la ligne de la tâche, avec un bouton de copie.

![Le formulaire d’une tâche webhook : le secret de signature, l’en-tête de signature et le filtre qui ne laisse passer que les pull requests ouvertes](images/tasks-webhook.webp)

L’adresse fonctionne sans connexion à l’app, car sa partie secrète tient lieu d’autorisation : gardez-la privée et préférez un mode d’autorisation qui demande avant les modifications. Le service doit pouvoir joindre cette app à cette adresse.

Certaines parties de l’appel peuvent figurer dans la consigne :

- `{{body.path.to.field}}` : une valeur de ce que le service a envoyé (JSON, formulaire ou texte brut), comme `{{body.pull_request.html_url}}`.
- `{{headers.name}}` : l’un des en-têtes de l’appel. Les en-têtes qui portent des identifiants (Authorization, cookies, signatures, jetons) ne sont jamais renseignés.
- `{{query.name}}` : une valeur de la requête de l’adresse (la partie après `?`).
- `{{body}}` pour tout le corps, `{{request}}` pour le corps, les en-têtes et la requête ensemble.

Elles parviennent à l’agent marquées comme données externes. **Exécuter maintenant** sur une tâche webhook envoie sa consigne telle qu’elle est écrite, sans appel pour la remplir.

Les options sous l’adresse :

- **Secret de signature (facultatif)** : saisissez-en un ou sélectionnez **Générer**, et donnez le même secret au service. Les appels doivent alors porter une signature HMAC-SHA256 de leur corps faite avec ce secret (un code que seule une personne connaissant le secret peut produire), comme l’envoient GitHub, Gitea et d’autres ; l’en-tête de jeton de GitLab fonctionne aussi. Les appels sans signature sont refusés.
- **En-tête de signature** : s’affiche dès qu’il y a un secret. Laissez-le vide pour les en-têtes habituels (X-Hub-Signature-256, X-Gitea-Signature, X-Signature-256…), ou indiquez celui que votre service utilise.
- **Filtre (facultatif)** : **Exécuter seulement quand** ou **Ignorer quand** un chemin dans l’appel **est** une valeur : `body.action` est `opened`, `headers.x-github-event` est `push`, `query.kind` est `daily`.
  - Un chemin sans `body.`, `headers.` ni `query.` lit le corps.
  - Un appel que le filtre écarte reçoit une réponse et ne démarre rien.
  - Certains exemples ajoutent d’autres conditions au filtre (une étiquette, par exemple) ; elles restent telles quelles, et le formulaire le signale.

Ce que l’adresse fait des appels :

- Une livraison renvoyée avec la même Idempotency-Key ou le même identifiant de livraison (GitHub, Gitea et GitLab en donnent un à chaque livraison) n’est exécutée qu’une fois. Les identifiants sont conservés pendant une semaine.
- Avec **Par défaut (sans clé de sujet)**, un appel reçu moins de cinq secondes après la dernière exécution de la tâche est rejeté, de sorte qu’une rafale d’appels ne démarre qu’une exécution.
- Une tâche en pause refuse les appels. Un appel peut peser jusqu’à 2 Mo.
- L’appel reçoit une réponse immédiate, avec un lien vers la session de l’exécution. Ajoutez `?wait=60` à l’adresse pour attendre jusqu’à 60 secondes la réponse de l’agent dans la réponse (jusqu’à 300) ; une exécution encore en cours à ce moment-là répond avec un lien vers elle.

### Exécution parallèle des webhooks

Choisissez quoi faire lorsqu’un appel arrive pour un sujet dont une exécution est en cours. Dans **Clé de sujet**, saisissez un champ comme `{{body.pull_request.number}}`. Il doit fournir un nombre, un texte non vide ou une valeur booléenne. Si la tâche reçoit des pull requests de plusieurs dépôts, incluez le dépôt dans la valeur du champ. Les appels sans sujet valide sont ignorés.

- **Mettre en file dans l’ordre d’arrivée** démarre les appels en attente pour ce sujet dans leur ordre d’arrivée.
- **Garder uniquement le dernier appel en attente** remplace l’appel qui attend pour ce sujet. L’exécution en cours continue.
- **Ignorer si le sujet est occupé** ignore les nouveaux appels pour un sujet qui a une exécution en cours ou une livraison en attente.

Des sujets différents peuvent s’exécuter en parallèle. Utilisez cette option avec des tâches qui ouvrent une nouvelle session ou exécutent une app. Les exécutions et relances manuelles se font sans clé de sujet.

Une tâche peut garder jusqu’à 50 appels en attente, avec une limite de 256 Kio de données insérées par livraison. La file survit aux redémarrages et aux pauses. Lorsque la limite quotidienne est atteinte, les appels déjà acceptés peuvent démarrer après minuit. Modifier le routage, la signature, le filtre, la consigne ou les réponses de l’app vide la file.

Ouvrez **Livraisons du webhook** dans l’éditeur de la tâche enregistrée. Un appel mis en file ou qui en remplace un autre renvoie immédiatement un reçu, même avec `?wait=60`. Après son démarrage, un nouvel appel portant le même identifiant de livraison renvoie son exécution. Un démarrage interrompu est enregistré comme un échec, puis la file peut reprendre.

## Donner une nouvelle adresse à une tâche webhook

Si l’adresse a fuité, ou si un service doit cesser de l’appeler : menu de la tâche (⋯) → **Nouvelle adresse**, puis confirmez **Nouvelle adresse** (« The current address stops working. Update the services that call it. »). Modifier une tâche webhook conserve son adresse ; une copie reçoit une adresse à elle.

## Partir d’un exemple

Sous la liste, [**Partir d’un exemple**](/settings?s=tasks&find=Start%20from%20an%20example) (« Un court formulaire pour chacun ; tout est modifiable ensuite ») propose des tâches prêtes à l’emploi sous forme de lignes : les quatre premières sont visibles, les autres se trouvent derrière **Afficher tous les exemples** (**Afficher moins d’exemples** les replie). Elles sont réparties en trois groupes : **Au quotidien**, **Suivre** et **Ingénierie**.

![Partir d’un exemple : des tâches prêtes à l’emploi sous forme de lignes, chacune ouvrant un court formulaire](images/tasks-examples.webp)

Pour en utiliser une :

1. Sélectionnez-la pour ouvrir son court formulaire.
2. Remplissez-le, puis choisissez qui l’exécute sous **Lancée par**.
3. Sélectionnez **Créer la tâche**. **Plus d’options…** ouvre à la place le formulaire complet de la tâche, avec tout déjà rempli.

Les champs marqués (facultatif) peuvent rester vides ; les autres sont obligatoires. Les interrupteurs (par exemple **Pull requests ouvertes**) indiquent ce que l’agent a le droit de faire : activés ou désactivés, comme vous le souhaitez.

**Au quotidien**

- [**Brief du matin**](/settings?s=tasks&find=Morning%20brief) : la météo, les actualités sur ce que vous suivez et votre journée, chaque matin. Vous indiquez l’heure (07:30 au départ), les jours, la ville pour la météo et les sujets pour les actualités ; l’agent ajoute les événements du jour et les e-mails urgents quand un agenda ou un compte de messagerie est connecté.
- [**Actualités sur un sujet**](/settings?s=tasks&find=News%20on%20a%20topic) : ce qui est réellement nouveau sur un sujet, avec les sources, à l’heure et aux jours que vous choisissez (tous les jours à 09:00 au départ) ; silencieuse quand il n’y a rien de neuf.
- [**Rapport hebdomadaire à partir d’un dossier**](/settings?s=tasks&find=Weekly%20report%20from%20a%20folder) : un jour de la semaine (le vendredi à 16:00 au départ), ce qui a changé dans un dossier ou un dépôt au cours des sept derniers jours et ce qui semble inachevé, avec trois suggestions pour la semaine suivante. Elle ne modifie aucun fichier.
- [**Résumé de la boîte de réception**](/settings?s=tasks&find=Inbox%20digest) : ce qui est arrivé dans votre messagerie depuis la dernière exécution, avec en premier les messages qui vous concernent. Elle ne fait que lire et nécessite un compte de messagerie connecté (voir [Apps connectées, clés et outils](/guide/connections)).
- [**Point d’étape d’habitude**](/settings?s=tasks&find=Habit%20check-in) : une question amicale sur une habitude à l’heure choisie (tous les jours à 20:00 au départ), avec le suivi de votre série dans les notes de la tâche.
- [**Rappel**](/settings?s=tasks&find=Reminder) : un petit coup de pouce à une heure fixe, aux jours que vous choisissez (en semaine à 09:00 au départ). Pour un rappel unique, voir [Rappels](/guide/tasks#reminders).

**Suivre**

- [**Suivi de prix**](/settings?s=tasks&find=Price%20watch) : surveille la page d’un produit toutes les 60 minutes (uniquement près d’un texte tel que « Prix », si vous en donnez un) et vous prévient quand le prix change, ou quand il atteint ou passe sous l’objectif que vous fixez.
- [**Alerte de changement de page**](/settings?s=tasks&find=Page%20change%20alert) : surveille une page, ou la partie proche d’un texte, toutes les 30 minutes, et indique ce qui a changé et si c’est important ; les changements insignifiants restent silencieux.
- [**Nouvelles versions**](/settings?s=tasks&find=New%20releases) : surveille les versions publiées d’un dépôt GitHub (propriétaire/nom) toutes les 6 heures et résume les nouveautés et ce qui pourrait casser.
- [**Vérification de disponibilité du site**](/settings?s=tasks&find=Site%20up%20check) : vérifie une adresse toutes les 10 minutes. Quand le site tombe, l’agent cherche pourquoi (DNS, certificat, statut HTTP, délai dépassé) ; quand il revient, il le dit en une ligne.
- [**Alerte d’espace disque**](/settings?s=tasks&find=Disk%20space%20alert) : vérifie un disque (`/` au départ) toutes les 30 minutes. Quand il dépasse un seuil (90 %), l’agent cherche ce qui occupe la place et suggère quoi nettoyer, sans rien supprimer.
- [**Nouveaux fichiers dans un dossier**](/settings?s=tasks&find=New%20files%20in%20a%20folder) : surveille un dossier toutes les 15 minutes (uniquement les fichiers comme `*.pdf`, si vous le précisez) et fait ce que vous écrivez sous **Ensuite** avec chaque nouveau fichier, ou vous indique en une ligne ce qu’est chacun.

**Ingénierie** (plus de détails dans [Ingénierie](/guide/engineering))

- [**Examiner les nouvelles pull requests**](/settings?s=tasks&find=Review%20new%20pull%20requests) : une tâche à webhook dans un dossier de dépôt, que GitHub ou Gitea appelle pour chaque nouvelle pull request (elle ne s’exécute que si l’appel indique `opened`). L’agent examine la modification et suggère des corrections, sans pousser ni fusionner.
  - Une fois la tâche enregistrée, copiez son adresse dans les paramètres de webhook du dépôt, comme l’indique sa ligne (uniquement **Pull requests** parmi les événements individuels).
- [**Docteur CI**](/settings?s=tasks&find=CI%20doctor) : l’échec d’une exécution sur GitHub Actions, GitLab CI, Buildkite ou CircleCI réveille un agent qui lit les journaux, distingue un échec aléatoire d’un vrai échec, relance l’exécution ou ouvre une pull request en brouillon avec un correctif, selon ce que vous autorisez, puis fait un résumé. Voir [Docteur CI](/guide/engineering#ci-doctor).
- [**Tri des tickets**](/settings?s=tasks&find=Issue%20triage) : chaque nouveau ticket reçoit une étiquette, est vérifié pour détecter les doublons, obtient une réponse aimable demandant ce qui manque et, quand la correction est modeste, fait l’objet d’un essai sous forme de pull request en brouillon. Voir [Tri des tickets](/guide/engineering#issue-triage).
- [**Corriger les nouveaux tickets**](/settings?s=tasks&find=Fix%20new%20issues) : un ticket nouveau ou nouvellement étiqueté sur GitHub, Gitea ou GitLab (par webhook, ou par un observateur sur GitHub et GitLab) réveille un agent qui commence par le reproduire, le corrige dans un worktree, exécute les vérifications du projet et ouvre une pull request en brouillon qui renvoie au ticket, avec un commentaire sur celui-ci.
  - Il ne fusionne jamais, vous interroge dans votre boîte de réception quand un ticket n’est pas clair, et dispose d’une limite de tickets par jour et d’un plafond de dépenses pour chacun. Voir [Corriger les nouveaux tickets](/guide/engineering#fix-new-issues).
- [**Jardinier de dépendances**](/settings?s=tasks&find=Dependency%20gardener) : une fois par semaine (le lundi à 09:00 au départ), des mises à jour dans des worktrees avec exécution des tests, les correctifs de sécurité en premier, une pull request par niveau de risque, ou un rapport. Voir [Jardinier de dépendances](/guide/engineering#dependency-gardener).
- [**Premier intervenant en cas d’incident**](/settings?s=tasks&find=Incident%20first%20responder) : une alerte de Sentry, Grafana, Datadog, Better Stack ou d’un autre service réveille un agent qui vous prévient aussitôt, cherche la cause probable et demande avant tout retour en arrière. Voir [Premier intervenant en cas d’incident](/guide/engineering#incident-first-responder).

Le formulaire d’un exemple à webhook indique, sous ses champs, où ira son adresse ; une fois la tâche créée, sa ligne dit la même chose sous l’adresse.

## Essayer une tâche avec une exécution de test

**Exécution de test**, dans le pied du formulaire, exécute la tâche une fois, tout de suite, telle que le formulaire la décrit, sans l’enregistrer. Elle se déroule comme une vraie exécution, dans une session à part intitulée « Test : <nom> · <heure> », et une bande dans le formulaire affiche **Exécution de test** avec son déroulement une fois terminée, ainsi que **Ouvrir sa session**.

Une exécution de test ne compte jamais dans les échecs qui mettent une tâche en pause. Tester une tâche que vous modifiez lit ses notes et apparaît dans son historique comme une **Exécution de test** ; une nouvelle tâche n’a pas encore de notes.

Pour essayer une tâche qui envoie, publie ou supprime sans que rien ne parte, ouvrez le menu à côté de **Exécution de test** (**Plus de façons de tester**) et choisissez **Tester sans envoyer**, ou choisissez **Tester sans envoyer** dans le menu (⋯) d’une tâche enregistrée.

Elle s’exécute de la même façon, mais chaque appel à l’outil d’un compte connecté qui agit à l’extérieur (envoie, publie, répond, invite, partage, supprime ou paie), et chaque appel à un outil réglé sur « Demander d’abord », est consigné comme « aurait été envoyé » et n’est jamais effectué. L’agent en est informé et poursuit comme si l’action avait eu lieu.

Sa bande, son exécution dans **Historique** et sa session listent ce qui **Aurait été envoyé**, et rien n’attend ensuite dans la Boîte d’envoi. La lecture fonctionne comme d’habitude. Voir [Apps connectées, clés et outils](/guide/connections#ask-first-calls-that-wait-for-your-ok).

## Exécuter une tâche maintenant

Le menu (⋯) de la tâche → **Exécuter maintenant** lance une exécution immédiatement, que la tâche soit activée ou en pause, et ouvre sa session.

## Voir comment se sont passées les exécutions

Le menu (⋯) de la tâche → **Historique**, ou **Historique** à côté des points, ouvre les exécutions de la tâche, de la plus récente à la plus ancienne (les 50 dernières s’affichent ; l’app en garde 100 par tâche). Chaque exécution indique :

- Comment elle s’est passée : **En cours d’exécution**, **Terminé**, **Partiellement terminé**, **Bloqué** (l’agent a besoin de vous : un accès ou une décision), **Échec**, **Rien de nouveau** ou **Erreur** (elle n’a pas pu démarrer, ou son tour s’est arrêté sur une erreur).
- Quand elle a démarré, ce qui l’a déclenchée (**Selon un calendrier**, **Webhook**, **Observateur**, **Exécuter maintenant**, **Réexécuter**, **Exécution de test** ou **Tester sans envoyer**), sa durée et son coût.
- Pour un test sans envoi, ce qui **Aurait été envoyé** : chaque appel, avec le compte, l’outil et le destinataire prévu.
- Le résumé en une ligne de l’agent. Sélectionnez un résumé long pour lire toute la dernière réponse de l’agent.
- **Ouvrir sa session**, et **Réexécuter avec la même entrée**, qui exécute de nouveau la tâche avec ce que cette exécution avait reçu : le même appel de webhook, ou le même changement vu par un observateur.

![L’Historique d’une tâche : chaque exécution avec son déroulement, son moment, son coût et la ligne de l’agent, et les notes en dessous](images/tasks-history.webp)

Le résultat est ce que l’agent a indiqué à la fin. Quand il n’a rien indiqué, c’est l’app qui décide : **Erreur** si le tour s’est arrêté sur une erreur, **Rien de nouveau** si la réponse commence par [SILENT] ou dit seulement qu’il n’y a rien à signaler, et **Terminé** dans les autres cas. Dans la session de l’exécution, le rapport de l’agent apparaît comme une étape : « Reported done: … ».

## Notes qu’une tâche garde entre les exécutions

Sous l’historique se trouve le bloc-notes de la tâche, **Notes gardées par ses exécutions** : ce que la prochaine exécution doit savoir, comme ce qui a déjà été signalé, un total cumulé ou l’endroit où elle s’est arrêtée. Chaque exécution le lit au début, et l’agent y ajoute des éléments ou le réécrit. Sélectionnez **Modifier** pour le changer vous-même, puis **Enregistrer** (ou **Annuler**). Il peut contenir jusqu’à 8 000 caractères ; au-delà, les lignes les plus anciennes disparaissent.

Une exécution reçoit aussi le [plan](/guide/sessions#the-plan) de la dernière exécution (ses étapes et ses notes, tirés de la session de la dernière exécution qui en a fait un), afin de reprendre là où celle-ci s’est arrêtée ; l’agent écrit le sien avec `plan_set` ou sa liste de choses à faire, et il est transmis à son tour.

## Notifications d’une tâche

Une exécution vous dit comment elle s’est passée par la notification habituelle de sa session, intitulée du nom de la session et reprenant le résumé en une ligne de l’agent. Elle suit vos paramètres de notification (voir [Boîte de réception et notifications](/guide/inbox)).

- Une exécution sans rien à signaler n’envoie rien.
- Une exécution en échec, ou terminée par une erreur, envoie toujours un avis d’échec.
- Une exécution bloquée envoie un avis indiquant qu’elle a besoin de vous, commençant par « Bloqué : ».
- Une exécution qui n’a pas pu démarrer (son dossier a disparu, la session dans laquelle elle publie a été supprimée) envoie un avis d’échec, « Démarrage impossible : … ».
- Une tâche qui se met elle-même en pause envoie un avis qui en donne la raison.
- Une exécution qui met fin à sa tâche le dit : « Son travail est terminé, son calendrier a donc été supprimé. »
- Une exécution qui publie dans l’une de vos conversations laisse les notifications de cette conversation telles quelles.
- **Notifications de ses sessions** dans le formulaire de la tâche (sous **Chaque exécution**) : **Tout** (par défaut) ou **Seulement quand il faut mon intervention**.
  - Avec la seconde option, les sessions lancées par ses exécutions ont dès le départ leurs [notifications](/guide/inbox#mute-a-session-or-a-project) réglées sur **Seulement quand il faut mon intervention** : une exécution réussie reste silencieuse, tandis que ses demandes d’approbation, ses questions et ses échecs notifient toujours.
  - Une tâche qui exécute un modèle fait de même pour la notification de l’exécution.
  - Vous pouvez changer le choix d’une session depuis son menu.

Un agent peut aussi vous envoyer une notification pendant son travail (son outil notify_user), pour quelque chose qui ne peut pas attendre la fin de l’exécution ; tout agent le peut, de même qu’une étape d’app.

## Mettre en pause, activer, modifier, dupliquer ou supprimer une tâche

- **Mettre en pause ou activer** : l’interrupteur sur la ligne de la tâche. Une tâche en pause ne s’exécute pas et ne surveille rien, et son webhook refuse les appels. Réactiver une tâche remet à zéro son compteur d’échecs et la raison de sa pause.
- **Pause automatique** : après le nombre d’échecs consécutifs défini, la tâche se met en pause et sa ligne en donne la raison (« Mise en pause après 3 exécutions en échec d’affilée. La dernière : … »).
- **Modifier** : le menu (⋯) de la tâche → **Modifier** ouvre le formulaire sous le titre **Modifier la tâche** ; sélectionnez **Enregistrer**. Le formulaire d’une tâche enregistrée comporte aussi **Supprimer** dans son pied, avec la même question au préalable.
- **Dupliquer** : ouvre un nouveau formulaire de tâche avec une copie nommée « <nom> (copie) », à modifier puis enregistrer.
- **Déplacer vers une autre machine** : le menu (⋯) de la tâche → **Déplacer vers une autre machine…** la fait s’exécuter sur une autre machine (voir [Déplacer une tâche vers une autre machine](#move-a-task-to-another-machine)).
- **Supprimer** : demande d’abord confirmation : « Elle cesse de s’exécuter et son historique disparaît. Les sessions qu’elle a lancées restent. »
- **Suppression automatique** : une tâche qui n’a plus lieu d’être disparaît d’elle-même, environ une minute après la fin de sa dernière exécution :
  - une tâche unique après une exécution réussie ;
  - une tâche dont l’exécution a constaté que son travail était terminé, parce que ce qu’elle attendait ou surveillait s’est produit et que son prompt disait de s’arrêter alors (la notification de l’exécution l’indique).
  - Les calendriers d’un agent sont supprimés avec l’agent.

## Déplacer une tâche vers une autre machine

Si Hydor fonctionne sur plusieurs machines (voir [Utiliser d’autres machines depuis une seule app](/guide/devices#use-other-machines-from-one-app)), une tâche peut être déplacée vers une autre machine et s’y exécuter à la place. Elle ne s’exécute que sur une seule machine : après le déplacement, elle ne s’exécute plus sur celle qu’elle a quittée.

**Où.** **Déplacer vers une autre machine…** se trouve dans :

- le menu (⋯) de la tâche, dans [Paramètres → Tâches planifiées](/settings?s=tasks) (et dans la même liste, sous **Exécutions** d’une app) ;
- le menu contextuel (clic droit) d’une entrée de [Planifications](/agents/schedules), qui contient aussi les planifications de vos agents et celles de vos apps.

Il apparaît dès que vous avez une autre machine vers laquelle déplacer, c’est-à-dire une machine de [Paramètres → Machines](/settings?s=machines) que celle-ci peut ouvrir (une machine qui utilise seulement celle-ci n’en fait pas partie), ou, sur les pages d’une autre machine, cette machine-ci. Il n’apparaît pas pour l’actualisation d’une carte de tableau de bord, qui reste avec son tableau de bord, ni pour une tâche qui publie dans une session, qui reste là où se trouve cette session.

**La boîte de dialogue**, « Déplacer « *nom* » vers une autre machine » :

- **À** : les machines, chacune avec son état ; une machine qui ne répond pas est grisée, avec la raison (« Injoignable », « Redémarrage en cours »). La première machine disponible est choisie. Hydor examine ensuite ce dont la tâche a besoin là-bas (« Vérification de ce dont elle a besoin… »).
- **Où elle travaille là-bas** :
  - pour une tâche qui travaille dans un projet, la liste des projets de l’autre machine, avec en premier celui qui convient le mieux et la raison (« Maintenu synchronisé avec celui-ci », « Le même dossier », « Le même nom »), et son dossier juste en dessous ;
  - pour une tâche qui travaille seule dans un dossier, le dossier, que vous pouvez modifier : au départ, le même emplacement sous le dossier personnel de l’autre machine, ou le même chemin ; saisissez un chemin complet ou un chemin qui commence par `~/`.
- **Démarre comme** : uniquement pour une tâche qui démarre comme un agent que l’autre machine n’a pas. Choisissez l’un des agents de cette machine, ou **Aucun agent**.
- **Ce dont il a besoin** : une seule ligne, « Tout ce dont elle a besoin est là », ou une ligne pour chaque élément dont la tâche a besoin, avec un repère :
  - une coche verte pour **Là-bas** ;
  - un triangle orange pour **Bon à savoir** (le déplacement est possible, mais lisez ce qui est indiqué) ;
  - une croix rouge pour **L’empêche** (la tâche ne peut pas s’exécuter là-bas telle quelle : **Déplacer** reste grisé tant que vous n’avez pas choisi un autre emplacement, un autre agent ou une autre machine, ou réglé le problème là-bas).
  - Hydor examine le projet et le dossier, l’agent, ce qui l’exécute (Claude Code, Codex ou un autre agent), l’app qu’elle exécute, les comptes connectés qu’elle utilise et le dossier qu’elle surveille, ainsi que les clés, le fuseau horaire, l’adresse du webhook et la commande qu’elle comporte.
  - Un dossier surveillé est d’abord cherché au même emplacement dans le projet là-bas, puis au même emplacement sous le dossier personnel de là-bas, puis au même chemin.
- Une ligne indique ce qui va se passer : « Elle s’arrête ici et ne s’exécute plus que sur *GPU box*. Ce qu’elle retient d’une exécution à l’autre et ses résultats passés l’accompagnent ; les sessions qu’elle a démarrées restent ici. » Pour une tâche en pause, s’ajoute : « Elle est en pause actuellement, elle le restera là-bas. »

Cliquez sur **Déplacer**. Une fois le déplacement terminé, la boîte de dialogue indique « « *nom* » s’exécute maintenant sur *GPU box* » ainsi que sa prochaine exécution, ou « est sur *GPU box*, en pause » avec la raison, puis « Elle ne s’exécute plus sur *cette machine*. » **L’ouvrir là-bas** l’ouvre dans Paramètres → Tâches planifiées sur cette machine.

**Ce qui suit :** la tâche elle-même avec ses réglages, ses notes (voir [Notes qu’une tâche garde d’une exécution à l’autre](#notes-a-task-keeps-between-runs)), ce qu’un observateur sait de sa dernière observation, et les 50 dernières exécutions de son historique, avec le déroulement de chacune. **Ce qui reste :** les sessions qu’elle a démarrées, puisqu’elles appartiennent à la machine sur laquelle elles se sont exécutées, ainsi que toutes les connexions et toutes les clés : Hydor vérifie seulement si elles sont présentes.

**Elle ne s’exécute jamais sur les deux.** Elle est d’abord créée en pause sur l’autre machine, puis retirée de celle-ci, et ce n’est qu’ensuite qu’elle est activée là-bas.

```mermaid
flowchart TD
  A[Vous sélectionnez Déplacer] --> B[Une copie en pause est créée sur l’autre machine]
  B --> C{Peut-elle quitter cette machine ?}
  C -- oui --> D[Elle est retirée de cette machine]
  D --> E[Elle est activée là-bas, sauf si elle était en pause]
  C -- non, elle s’exécute ou observe --> F[La copie en pause est supprimée et la tâche reste ici]
  C -- cette machine ne répond pas --> G[La copie reste en pause là-bas et le message indique laquelle supprimer ou activer]
```

- Si elle ne peut pas quitter cette machine (elle s’exécute en ce moment : « Elle s’exécute en ce moment : déplacez-la une fois l’exécution terminée », ou elle est en train d’observer ce qu’elle surveille), la copie en pause est de nouveau supprimée et la tâche reste ici.
- Si cette machine ne répond pas à ce moment-là, si bien qu’Hydor ne peut pas savoir si la tâche s’y trouve encore, la copie reste en pause sur l’autre machine, et le message indique laquelle des deux supprimer ou activer.
- Une tâche qui était en pause reste en pause là-bas (« activez-la quand vous voulez qu’elle s’exécute »).

**Ce qui empêche un déplacement :**

- Elle publie dans une session ou actualise la carte d’un tableau de bord : elle reste sur cette machine.
- Elle s’exécute en ce moment, ou observe ce qu’elle surveille.
- Le projet dans lequel elle travaille n’existe pas sur l’autre machine (« Ce projet n’existe pas là-bas : choisissez-en un »), ou le dossier n’y est pas (« Ce dossier n’existe pas là-bas »).
  - Pour un dossier sans projet, le message est : « Ni le projet « … » ni ce dossier ne sont là-bas : envoyez d’abord le projet là-bas, ou indiquez un dossier » : voir [Envoyer un projet vers une autre machine](/guide/projects#send-a-project-to-another-machine).
  - Une tâche qui travaille dans un projet est associée là-bas au projet maintenu synchronisé avec celui-ci, puis à celui du même dossier, puis à celui du même nom.
- L’agent avec lequel elle démarre n’existe pas là-bas (« Il n’y a aucun agent de ce nom là-bas ») : choisissez-en un autre, ou **Aucun agent**.
- L’app qu’elle exécute n’y est pas ; un agent qui l’exécute (autre que Claude Code ou Codex) n’y est pas configuré ; un compte de messagerie qu’elle surveille n’y est pas connecté ; le compte que son observateur utilise n’est pas connecté ou est déconnecté ; le dossier qu’elle surveille n’y est pas.

**Ce qui donne seulement un avertissement** (le déplacement est possible, mais la tâche ne fonctionnera pas bien tant que vous n’aurez rien fait là-bas) :

- Claude Code ou Codex n’y est pas connecté, ou un agent n’y est pas installé (« ses exécutions échouent tant que vous ne vous connectez pas ») ; une app prête à l’emploi qu’elle exécute n’y est pas installée.
- Un compte connecté qu’elle utilise n’y est pas connecté, y est déconnecté ou y est désactivé.
- Une clé citée dans ses instructions n’est pas dans le coffre là-bas (« La clé n’est pas dans le coffre là-bas »). Ajoutez-la là-bas (voir [Garder les clés dans le coffre](/guide/connections#keep-keys-in-the-vault)).
- Le fuseau horaire de l’autre machine est différent, si bien que ses horaires y signifient autre chose ; l’avertissement indique à quelle heure elle s’exécutera.
- Une tâche à webhook reçoit là-bas une nouvelle adresse : donnez-la à ce qui l’appelle (voir [Donner une nouvelle adresse à une tâche à webhook](#give-a-webhook-task-a-new-address)). Un secret de signature ne suit pas : définissez-le de nouveau là-bas.
- La commande d’un observateur s’exécute sur cette machine-là.

Pour la ramener, faites la même chose depuis les pages de l’autre machine : ouvrez cette machine (voir [Passer d’une machine à l’autre](/guide/devices#switch-between-machines)), choisissez **Déplacer vers une autre machine…** sur la tâche là-bas, puis choisissez la machine d’origine sous **À**. Un agent peut le faire pour vous (« Déplace mon Résumé du matin vers la GPU box »).

## Laisser un agent configurer une tâche

Demandez-le dans n’importe quelle conversation, avec vos propres mots : « rappelle-moi vendredi à 9 h d’appeler le dentiste », « chaque lundi matin, résume les tickets de la semaine passée », « préviens-moi quand cette page change ». L’agent propose la tâche, et une carte la présente dans la conversation. Rien n’est enregistré tant que vous n’avez pas répondu.

La carte demande **Planifier cette tâche ?**, avec le nom de la tâche et **En attente de votre réponse**, et présente :

- **Quand** : la planification en toutes lettres, avec les prochaines exécutions dans votre fuseau horaire. Pour un observateur, ce qu’il surveille et à quelle fréquence, avec l’adresse, la commande ou l’outil d’une app connectée, et « Il regarde juste après votre confirmation, et l’agent ne se réveille que si quelque chose a changé. »
- **Action** : la consigne (**Tout** ouvre une consigne longue).
- **Exécutions** : l’agent, son modèle (**Automatique** quand la conversation l’est), et l’endroit : une nouvelle session dans un dossier, ou cette conversation.

Choisissez ensuite :

- **La planifier** : enregistre la tâche et l’active.
- **Modifier…** : ouvre le formulaire de la tâche, déjà rempli, pour modifier d’abord ce que vous voulez ; son bouton indique aussi **La planifier**.
- **Pas maintenant** : refuse.

L’agent reçoit votre réponse sous forme de message, y compris les parties que vous avez modifiées, vous n’avez donc pas besoin de la lui indiquer. La carte reste dans la conversation avec le résultat (« Planifiée », « Prochaine exécution… », un lien vers **Tâches planifiées**), et affiche la même chose sur vos autres appareils.

Sauf demande contraire, la tâche s’exécute avec l’agent, le modèle, les autorisations et le dossier de la conversation (une conversation sur **Automatique** crée une tâche qui démarre aussi sur Automatique), et la session de chaque exécution démarre avec les paramètres de la conversation : son agent, sa mémoire, son plafond de dépenses, ses comptes connectés et son projet. Demandez que les exécutions publient ici, et chacune publiera dans cette conversation au lieu de démarrer une nouvelle session.

Les agents peuvent aussi modifier, mettre en pause, réactiver ou supprimer vos tâches, toujours après avoir affiché une carte. Chaque carte a son propre oui et son propre non :

- **Modifier cette tâche ?** (les parties qui changent, l’ancienne valeur barrée au-dessus de la nouvelle) : **Le modifier** ou **La garder telle quelle**.
- **Mettre cette tâche en pause ?** : **Mettre en pause** ou **La laisser active**.
- **Réactiver cette tâche ?** : **L’activer** ou **La laisser en pause**.
- **Supprimer cette tâche ?** : **Supprimer** ou **La garder**.

Ils peuvent aussi lister vos tâches avec la prochaine exécution de chacune et le déroulement de la dernière.

Les agents suppriment une tâche devenue inutile plutôt que de la mettre en pause. Pour une tâche qui doit s’arrêter quand quelque chose se produit (« jusqu’à la sortie de la nouvelle version », « une fois mon colis arrivé »), ils l’indiquent dans sa consigne, et l’exécution qui constate l’événement met fin à la tâche.

Quelques limites gardent le tout sous contrôle :

- Une conversation peut avoir jusqu’à cinq propositions en attente de votre réponse.
- Un agent ne peut plus proposer de nouvelle tâche dès que vous en avez 100.
- Une exécution planifiée ne peut ni planifier ni modifier des tâches ; elle doit à la place en suggérer une dans son résumé. Elle peut seulement mettre fin à sa propre tâche, une fois son travail terminé.
- Un observateur proposé par un agent n’atteint jamais d’adresses situées sur votre propre ordinateur ou réseau.

## Messages envoyés plus tard

Un message que vous programmez depuis la zone de message d’une session pour qu’il parte plus tard (la flèche à côté d’envoyer : [Envoyer plus tard et répéter](/guide/sessions#send-later-and-repeat)) est une tâche d’un genre à part. À chaque déclenchement, il publie vos mots dans cette session comme votre propre message, mot pour mot : il n’a rien de ce qu’ajoute une exécution (pas de ligne « Tâche planifiée », pas de demande de rendre compte de son déroulement, pas de notes), pas d’historique d’exécutions, et c’est l’agent, le modèle et les autorisations propres à la session qui s’en chargent. Si la session est en plein travail, il entre dans sa file d’attente.

Il figure dans la liste des tâches avec la marque **Message** devant ses mots, le moment de son envoi, le nom de sa session et, pour une répétition, « jusqu’au » de sa date de fin. Son interrupteur le met en pause (un message en pause n’apparaît plus dans la session tant que vous ne le réactivez pas) ; son menu (⋯) propose **Envoyer maintenant**, **Ouvrir la session** et **L’annuler**. Il se modifie dans sa session, au-dessus de la zone de message, et non dans le formulaire de tâche. Un message unique se supprime de lui-même une fois envoyé.

Les agents les distinguent dans leur liste de tâches, et peuvent en créer un avec la même carte que n’importe quelle tâche lorsque vous leur demandez d’envoyer quelque chose plus tard dans la conversation (« lundi à 9 h, envoie-moi ceci »). La carte indique **Envoie** là où une tâche indique **Action**.

## Transformer une session en tâche

Quand une session a fait quelque chose que vous voulez refaire : menu (⋯) de la session → **Plus** → **En faire une automatisation**. Le [modèle d’appoint](/settings?s=models&find=Helper%20model) lit la conversation et rédige une tâche : une consigne qui peut être réexécutée toute seule (sans les détails propres à cette fois-là, avec vos corrections intégrées) et un déclencheur adapté.

L’agent, le modèle, l’effort, les autorisations, le dossier et les paramètres de la session viennent de la session (une session sur **Automatique** donne une tâche qui démarre sur Automatique) ; une session dans un worktree s’exécute dans le dépôt d’où elle provient.

Le formulaire s’ouvre sous le titre **Nouvelle automatisation à partir de cette session**, avec une ligne qui explique pourquoi ce déclencheur a été choisi. Modifiez ce que vous voulez, essayez une exécution de test, puis enregistrez ; la tâche apparaît alors dans [Paramètres → Tâches planifiées](/settings?s=tasks). Une session sans message de votre part ne peut pas être transformée en tâche.

## Rappels

Un rappel est une tâche dont l’exécution vous signale quelque chose à une heure donnée, sous forme de notification et dans sa session. Il y a trois façons d’en créer un :

- Demandez à un agent : « rappelle-moi demain à 8 h de sortir les poubelles ». Il propose une tâche qui s’exécute une seule fois, et vous la confirmez sur la carte.
- Utilisez l’exemple [**Rappel**](/settings?s=tasks&find=Reminder) pour un rappel qui se répète les jours que vous choisissez.
- Créez une **Nouvelle tâche** avec **Une fois** sous **Quand**, et une consigne comme « Rappelle-moi, en une phrase aimable, d’appeler le dentiste. »

## Sur un téléphone

[Paramètres → Tâches planifiées](/settings?s=tasks) fonctionne de la même façon sur un téléphone, et [Planifications](/agents/schedules) affiche un jour à la fois. Le formulaire de tâche, les formulaires des exemples et les confirmations (avant **Supprimer** ou **Nouvelle adresse**) s’ouvrent sous forme de panneaux depuis le bas de l’écran.

Les choix sous **Quand** et les types d’observateur défilent latéralement quand ils ne tiennent pas à l’écran, et les exemples forment une seule colonne de lignes. Pour être averti par vos tâches lorsque l’app est fermée, activez les notifications sur le téléphone (voir [Boîte de réception et notifications](/guide/inbox)).

## Demander à un agent

- « Pour mon webhook de pull requests, traite les pull requests différentes en parallèle et garde seulement la dernière mise à jour en attente pour chacune. »
- « Chaque jour de semaine à 7 h 30, donne-moi la météo à Athènes et l’actualité de l’IA depuis hier. »
- « Rappelle-moi vendredi à 9 h d’appeler le dentiste. »
- « Fais en sorte que mon résumé du matin s’exécute en Automatique. »
- « Surveille cette page produit et préviens-moi quand le prix passe sous 99 €. »
- « Chaque fois qu’un e-mail contenant une facture arrive de mon comptable, enregistre le PDF dans ~/Factures et ajoute une ligne à ma feuille de calcul des dépenses. »
- « Démarre une tâche quand une nouvelle affaire arrive dans HubSpot : recherche l’entreprise et rédige une première réponse à son contact. »
- « Trente minutes avant chaque appel client dans mon Google Agenda, fais-moi un point sur la personne que je rencontre et sur ce dont nous avons parlé la dernière fois. »
- « Lesquelles de mes tâches planifiées ont échoué cette semaine, et pourquoi ? »
- « Dans cette conversation, lundi à 9 h, envoie-moi : vérifier le déploiement. »
- « Quels messages attendent d’être envoyés plus tard, et dans quelles sessions ? »
- « Qu’est-ce qui s’actualise demain matin sur mes tableaux de bord, et combien ces actualisations coûtent-elles par mois ? »
- « Qu’est-ce qui s’exécute tout seul demain, et à quelle heure ? »
- « Pourquoi autant de mes tâches ont-elles démarré à 08:00 lundi ? Étale-les. »
- « Mets mon Résumé du matin en pause », ou « Exécute le rapport hebdomadaire maintenant. »
- « Déplace mon Résumé du matin vers la GPU box, et dis-moi ce qui lui manque là-bas. »
- « Lesquelles de mes tâches planifiées ne peuvent pas être déplacées vers une autre machine, et pourquoi ? »
- « Supprime la planification hebdomadaire que j’ai mise sur le Chercheur par erreur. »
- « Vérifie toutes les 30 minutes si mon colis a été livré, préviens-moi quand c’est le cas, puis arrête-toi. »
- « Lesquelles de mes tâches planifiées ne sont plus nécessaires ? Supprime-les. »
- « Teste mes rappels de factures sans rien envoyer, et montre-moi les e-mails qu’elle aurait envoyés. »
- « Transforme cette conversation en une tâche qui s’exécute tous les lundis à 9 h. »
- « Exécute mon app Liste de lecture chaque fois que ce flux a un nouvel article, avec le lien de l’article. »
- « Configure un médecin de CI pour ~/code/shop sur GitHub Actions, autorisé à relancer les jobs instables. »
- « Corrige les nouveaux tickets de ~/code/shop étiquetés fix-me, trois par jour au maximum, sous forme de pull requests en brouillon. »

- « Où se trouve le raccourci des tâches planifiées sur mon téléphone ? »
