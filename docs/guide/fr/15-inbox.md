# Boîte de réception et notifications

Les agents travaillent seuls, mais de temps en temps ils ont besoin de vous : une approbation, une réponse, un formulaire, une clé, ou votre accord avant qu’une action ne parte vers l’extérieur. Cette rubrique présente :

- la boîte de réception, qui rassemble tout ce qui attend votre réponse, depuis toutes les sessions et toutes les machines, pour que vous puissiez y répondre au même endroit ;
- sa Boîte d’envoi, où sont retenus les appels en attente de votre accord ;
- les notifications qui vous préviennent quand une session se termine, échoue ou a besoin de vous, dans l’app, sur votre ordinateur ou sur un téléphone, même app fermée.

La boîte de réception peut aussi afficher quelques **Suggestions** par jour sur ce qu’il y a à faire ensuite, établies à partir de votre propre travail.

![La boîte de réception : ce qui vous attend, depuis toutes les sessions](images/inbox.webp)

Dans la version candidate de Tauri, les notifications utilisent le Centre de notifications de macOS par le backend de l’app. Consulter leur état ne demande pas d’autorisation. Utilisez **Paramètres → App → Notifications → Envoyer un test** pour demander l’accord de macOS et confirmer la réception. Le nouvel avis d’une session remplace l’ancien ; cliquer dessus ouvre cette session, même après un redémarrage. Une session déjà affichée reste silencieuse, et un avis refusé par le système apparaît dans l’app. Les serveurs sans fenêtre utilisent les notifications du client web. Les tests automatiques simulent la réception et les réglages ; les demandes d’autorisation, les modes Concentration et la réception réelle restent à vérifier sur l’appareil avant installation.

## Ouvrir la boîte de réception

Sur ordinateur, repérez la vignette **Boîte de réception** à son icône en forme de bac. Elle reste juste sous les sections de la barre d’icônes, même si vous changez leur ordre. Un nombre sur son coin indique combien d’éléments vous attendent. [Ouvrir la boîte de réception](/inbox).

- **Sur un téléphone**, ouvrez d’abord la barre latérale avec **Menu** (≡) : le bouton se trouve en haut du panneau.
- **Depuis la zone de recherche** : saisissez « boîte de réception » (Ctrl+K, ⌘K sur Mac).

La rubrique **Votre intervention est requise** indique le nombre de demandes en attente. La liste s’actualise toutes les quelques secondes. Choisissez un projet dans **Projets**, puis un type de demande, par exemple **Questions**. Sélectionnez une demande pour la lire à côté de la liste et y répondre directement si la carte le permet. Sur téléphone, choisissez le projet dans **Filtres** et appuyez sur **Retour** pour revenir à la liste. L’**Historique** affiche uniquement les appels que vous avez envoyés ou abandonnés depuis la **Boîte d’envoi**.

Sur la page d’accueil, **Pendant votre absence**, dans l’en-tête **Sessions récentes**, indique ce qui attend votre réponse, ce qui a abouti et ce qui s’est exécuté automatiquement depuis votre dernière visite (voir [Pendant votre absence](/guide/start#while-you-were-away)).

## Ce qui apparaît dans la Boîte de réception

Tout ce qu’un agent attend de vous, depuis toutes les sessions de cette machine, y compris celles que démarrent les tâches planifiées et les apps, ainsi que depuis vos autres machines. Chaque élément indique dans quelle session il attend (avec l’icône de l’agent) et depuis combien de temps.

### Vous demander de décider

- **Les approbations** : une commande que l’agent veut exécuter, un fichier qu’il veut modifier, un outil qu’il veut utiliser.
- **Points de contrôle des dépenses** : « Dépensé : 3,00 $ sur 5,00 $ dans … », d’une session arrêtée à l’un des points de contrôle de son plafond, et une carte pour votre budget quotidien ou mensuel (« Dépensé : 10,00 $ sur le budget quotidien de 20,00 $ », « Le budget quotidien de 20,00 $ est épuisé »). Voir [Utilisation, limites et coûts](/guide/usage#ask-me-at-checkpoints).
- **Les questions** que l’agent vous pose, et les **plans** en attente de votre approbation.
- **Les formulaires** qu’un service vous demande de remplir en cours de route (« Notion vous demande de remplir un formulaire »), ou une page qu’il vous demande d’ouvrir.
- **Les appels retenus dans la Boîte d’envoi** : un agent a appelé l’outil d’un compte connecté que vous avez réglé sur Demander d’abord, par exemple un outil qui envoie un e-mail. Ils passent en premier, sous **Boîte d’envoi**.

### Avoir besoin de vous ailleurs

- **Un navigateur qui a besoin de vous** : « A besoin de vous dans le navigateur : … » (pour se connecter ou passer une vérification), « Arrêté avant de payer ou de commander : … », ou « Veut ouvrir …, sur cette machine ou son réseau ».
- **Une clé demandée par un agent** : « Demande une clé : OPENWEATHER_KEY », avec la raison pour laquelle il en a besoin.
- **Une compétence suggérée par un agent** : « Suggère une nouvelle compétence : … » ou « Suggère une modification de la compétence … », avec sa raison.
- **Une session qui vous attend ailleurs** : « Vous attend dans VS Code » (ou dans un terminal), pour les sessions exécutées hors de l’app.
- **Une question d’app** : une exécution de l’une de vos apps en attente à une étape **Interroger une personne**.

### Actualités

- **La vérification hebdomadaire des agents** : « Agent checks: a new difference », avec ce qui diffère de l’exécution précédente et les programmes qui se sont mis à jour. Elle reste jusqu’à ce que vous cliquiez sur **Ignorer**. Voir [Vérifier que vos agents fonctionnent comme Hydor s’y attend](/guide/agents-models#check-that-your-agents-work-as-hydor-expects).
- **Un commentaire de quelqu’un avec qui vous avez partagé un projet ou un élément** : « Maria a commenté « Thèse, chapitre 3 » », avec ce qu’elle a écrit, jusqu’à ce que vous ou un agent répondiez, ou que le commentaire soit résolu. **Ouvrir** ouvre le document, l’image, la vidéo ou le son.
- **Une surveillance de votre propre navigation qui s’est déclenchée** : une page dont vous avez demandé à [avoir des nouvelles](/guide/web#tell-me-when) a changé comme vous l’aviez indiqué (« Le prix est passé de 329 € à 289 € »). **Ouvrir** affiche la surveillance ; **Ignorer** fait disparaître la ligne. Les agents qui lisent votre boîte de réception ne voient pas ces lignes.

## Répondre aux approbations, questions et formulaires directement dans la Boîte de réception

Les approbations, les questions et les formulaires s’affichent sous la même carte que dans la session, vous pouvez donc y répondre sans l’ouvrir. Au-dessus de chaque carte figure le nom de la session ; cliquez dessus pour l’ouvrir. La première ligne de la carte indique ce qui est demandé et depuis combien de temps cela attend.

![Une approbation pour exécuter npm test et une question sur l’endroit où séjourner, chacune sous la forme de la carte que la session affiche, avec ses boutons](images/inbox-answer.webp)

| Carte | Ce qu’elle affiche | Comment répondre |
| --- | --- | --- |
| **Une approbation** | Ce que l’agent veut faire : la commande, la modification d’un fichier (sous forme de diff) ou les données d’entrée de l’outil. | Cliquez sur **Autoriser**, sur un choix « toujours » quand l’agent en propose un (comme **Autoriser toutes les modifications pour cette session** ou **Autoriser pour cette session**), ou sur **Refuser**. |
| **Un point de contrôle des dépenses** | Ce qui a été dépensé, et quatre boutons. | **Continuer**, **Relever le plafond à …**, **Passer à … (le modèle moins cher suivant)** ou **Arrêter**. |
| **Un plan** (de Claude Code) | Le plan. | **Approuver, accepter automatiquement les modifications**, **Approuver, demander avant les modifications** ou **Continuer à planifier**. |
| **Une question** | Ses choix. | Choisissez-en un (ou plusieurs, quand c’est permis), ou saisissez votre propre réponse sous **Autre — saisissez votre propre réponse** ; vous pouvez joindre un fichier à une réponse. Cliquez ensuite sur **Envoyer les réponses**, ou sur **Passer**. |
| **Un formulaire d’un service** | Le message du service et ses champs. | Remplissez-les et cliquez sur **Envoyer**, ou sur **Décliner**, ou sur **Pas maintenant**. |

- **Refuser…** ouvre d’abord une zone, « Facultatif : dites à l’agent quoi faire à la place » ; écrivez un mot à l’agent si vous le souhaitez, puis cliquez sur **Refuser**.
- **La carte d’un budget quotidien ou mensuel** a les mêmes quatre boutons qu’un point de contrôle, formulés pour le budget (**Relever le budget d’aujourd’hui à …**, **Passer les sessions aux modèles Rapide**, **Arrêter les nouveaux échanges**).
- **Un formulaire sans rien à remplir** propose **Autoriser** au lieu d’**Envoyer**. Quand le service vous demande d’ouvrir une page, **L’ouvrir** l’ouvre dans un nouvel onglet.

Une fois la réponse donnée, l’élément quitte la Boîte de réception et l’agent poursuit son travail. Le sens de chaque choix est expliqué dans [Approuver ou refuser ce que l’agent veut faire](/guide/sessions#approve-or-deny-what-the-agent-wants-to-do) et [Répondre aux questions et approuver les plans](/guide/sessions#answer-questions-and-approve-plans).

## La Boîte d’envoi : les appels en attente de votre accord

Quand un agent appelle l’outil d’un compte connecté que vous avez réglé sur **Demander d’abord** ([Apps connectées, clés et outils](/guide/connections#ask-first-calls-that-wait-for-your-ok)), l’appel n’est pas effectué. Il attend en haut de la Boîte de réception, sous **Boîte d’envoi**, avec une carte par appel, jusqu’à ce que vous l’envoyiez ou le supprimiez. L’agent ne vous a pas attendu : on lui a immédiatement indiqué que l’appel attend votre accord.

![Un appel retenu dans la Boîte d’envoi : un e-mail de Gmail avec À, Cc, Objet et Corps comme champs modifiables, et Envoyer et Supprimer](images/inbox-outbox.webp)

Chaque carte affiche :

- le compte et l’outil (« Gmail · send_email »), et depuis combien de temps l’appel attend ;
- **En attente de votre accord**, l’icône de l’agent et la session d’où vient l’appel (cliquez sur le nom de la session pour l’ouvrir), ainsi que la tâche planifiée, quand c’est l’exécution d’une tâche qui a fait l’appel ;
- ce que fait l’outil, dans les mots du service ;
- l’appel sous forme de formulaire modifiable :
  - un e-mail affiche **À**, **Cc**, **Objet** et **Corps** ;
  - un message de discussion indique où il va et son **Texte** ; une publication affiche son **Texte** ;
  - les autres outils affichent leurs propres champs, avec un * rouge sur ceux dont l’outil a besoin ;
  - plusieurs adresses se saisissent dans un seul champ, séparées par des virgules.

Ensuite :

- **Envoyer** effectue l’appel avec le contenu actuel du formulaire. Hydor l’effectue lui-même, même si l’agent a terminé depuis longtemps. La carte quitte la Boîte de réception et un message indique que l’appel a été envoyé.
- **Supprimer** jette l’appel : il n’est jamais effectué.
- **Tout envoyer**, au-dessus des cartes d’une session quand elle en contient plusieurs, les envoie toutes telles quelles, dans l’ordre où elles ont été retenues.

Si le service répond par une erreur, la carte reste, avec **Il n’est pas parti :** et la raison, ainsi que **Renvoyer**. Les appels retenus patientent à travers les redémarrages et sont conservés 30 jours.

### Dans la session

Dans la session, une ligne marque l’endroit où l’appel a été retenu : **Attend votre accord dans la Boîte d’envoi**, avec **Ouvrir la Boîte d’envoi**. Une fois votre décision prise, elle indique **Envoyé avec votre accord**, avec le début de la réponse du service, ou **Abandonné : non envoyé**. Quand vous écrivez de nouveau à la session, son agent apprend ce qu’il est advenu de ses appels.

Un appel retenu vous notifie comme une approbation, dans l’app, sur votre ordinateur et sur votre téléphone : « Attend votre accord dans la Boîte d’envoi : … ». Touchez la notification pour ouvrir la Boîte de réception, où vous pouvez lire le brouillon, le modifier et l’envoyer depuis le téléphone.

## Ouvrir le reste là où il attend

Les autres éléments se traitent là où ils attendent. Chacun a une icône, ce qui est demandé, une ligne de détail, la session et l’heure, ainsi que **Ouvrir**, qui vous y emmène.

![Deux lignes qui s’ouvrent là où elles attendent : un navigateur qui a besoin que vous vous connectiez, et une compétence à examiner, chacune avec Ouvrir](images/inbox-rest.webp)

- **Un navigateur qui a besoin de vous** ouvre la session, où son navigateur s’affiche au-dessus de la zone de message pour que vous en preniez le contrôle ([Recherche et navigateur](/guide/web)).
- **Une clé** ou **une connexion** ouvre la session avec la carte où vous la saisissez ([Apps connectées, clés et outils](/guide/connections)).
- **Une suggestion de compétence** ouvre la session avec sa carte à approuver ou à décliner, ou **Paramètres → Bibliothèque de compétences** quand cette session n’existe plus ([Compétences](/guide/skills)).
- **Une session en attente dans VS Code ou un terminal** s’ouvre ici pour que vous voyiez ce qu’elle attend ; répondez-y dans le programme où elle s’exécute.
- **Une question d’app** ouvre son exécution, où une carte la pose : **Oui** ou **Non**, ou son formulaire et **Envoyer la réponse** ([Apps](/guide/apps#apps-with-steps)).

## Ce qui attend sur vos autres machines

Si vous avez ajouté d’autres machines qui font tourner Hydor ([Utiliser d’autres machines depuis une seule app](/guide/devices#use-other-machines-from-one-app)), la boîte de réception interroge chacune de celles qui sont en ligne et liste aussi ce qui y attend.

- La liste est alors regroupée par machine, sous le nom de chacune ; **affichée maintenant** repère la machine que l’app montre en ce moment.
- Vous répondez ici même aux approbations, questions et formulaires d’une autre machine, comme pour celle-ci.
- Une machine qui ne peut pas envoyer sa liste (une machine sous une version plus ancienne, par exemple) s’affiche sur une seule ligne, « 2 sessions vous attendent là-bas », avec **Ouvrir** pour aller sur cette machine.

## Suggestions : quoi faire ensuite

En plus de ce qui attend votre réponse, la boîte de réception peut afficher quelques **Suggestions** par jour : des cartes sur ce que vous pourriez vouloir faire ensuite, déduites de votre propre travail. Elles n’attendent personne, donc elles ne comptent jamais dans le nombre affiché sur le bouton de la boîte de réception, dans les notifications ni dans ce que les agents lisent de la boîte de réception.

Elles sont désactivées tant que vous ne les activez pas : la boîte de réception vous les propose une fois, avec **Activer** et **Pas maintenant**, et l’interrupteur se trouve dans [Paramètres → Capacités → Boîte de réception](/settings?s=inbox).

![Tâches de la boîte de réception avec une source, une question et la possibilité d’examiner le message avant de déléguer](images/inbox-suggestions.webp)

### Les cartes

Chaque carte est de l’un de ces quatre types :

| Type | Sujet |
| --- | --- |
| **Reprendre** | Un travail inachevé, par exemple une session terminée sur une question ou en échec, une tâche à faire laissée de côté, ou une branche avec des modifications et sans pull request. |
| **Alerte** | Un changement concernant un travail en cours : une exécution dans Expériences ou un job a échoué ou s’est terminé, une tâche planifiée a échoué deux fois, les vérifications d’une pull request échouent, une limite d’utilisation se réinitialise. |
| **Associé** | Une nouveauté qui concerne un projet, trouvée avec la recherche de l’app, avec le lien et une ligne expliquant pourquoi elle compte. |
| **Rappel** | Ce que vous avez dit que vous feriez (« rappelle-moi vendredi », « je vérifierai ça après l’échéance ») et les projets datés présents dans vos notes de mémoire. |

Ouvrez une suggestion sous **À faire** pour voir pourquoi elle est apparue, sa source et sa date. **Ouvrir** mène à l’original. **Reporter** la masque jusqu’au lendemain matin ou au lundi suivant. **Pas utile** l’ignore, avec un motif facultatif. Une carte laissée sans réponse s’estompe au bout d’une semaine.

1. Répondez aux questions de la carte (jusqu’à trois), puis choisissez **Examiner et déléguer**. Vos réponses sont ajoutées à un message que vous pouvez modifier. L’ouverture du message laisse la carte dans **À faire**.
2. Sous **Marquer comme terminé**, choisissez comment terminer. Par défaut, vous examinez vous-même le résultat. Vous pouvez choisir à la place le premier e-mail envoyé par la boîte d’envoi, la pull request fusionnée, l’expérience réussie ou le travail en arrière-plan réussi dans la session démarrée. Choisissez la fin automatique uniquement si cet événement suffit à terminer la tâche. Les sessions confidentielles et cloud restent séparées.
3. Envoyez le message. La tâche passe à **En cours**. Ouvrez-la pour lire les messages récents. **À vérifier** signifie que l’agent a besoin de vous, s’est arrêté ou n’a pas encore confirmé. Le fait qu’un agent dise avoir terminé ne ferme pas la tâche.
4. **Marquer comme terminé** confirme vous-même la fin. **Terminées** affiche les 50 dernières tâches terminées avec leur preuve. **Rouvrir** renvoie une tâche dans **À faire** pour un nouveau départ.

### Comment fonctionne une passe

Une passe s’exécute les matins de semaine à l’heure que vous définissez (08:00 au départ), et à nouveau quand vous revenez après plus d’une journée d’absence.

1. L’essentiel est du simple code de programme qui lit ce que l’app conserve déjà : vos sessions récentes, exécutions, jobs, tâches planifiées, pull requests et notes de mémoire.
2. Ensuite, une seule question est envoyée au modèle d’appoint, ou à un autre modèle de votre choix, qui en tire au plus cinq cartes. Pour **Associé**, il peut lancer jusqu’à trois recherches.
3. Un jour sans rien à dire ne sollicite aucun modèle.

Ce qu’elle laisse de côté et ce qu’elle apprend :

- Les [sessions confidentielles](/guide/sessions#keep-a-session-confidential) ne sont jamais lues, le navigateur n’est pas lu du tout, et ce qui a déjà été suggéré n’est pas suggéré de nouveau.
- Ce que vous terminez et ce que vous marquez **Pas utile** (avec votre raison) est montré au modèle à la passe suivante, afin que les cartes vous correspondent de mieux en mieux.

Une passe a un plafond de coût, de 0,25 $ au départ. Elle réduit ce qu’elle envoie pour rester dessous, et saute la question quand même une courte n’y tiendrait pas. À côté de l’interrupteur, la section dit ce que coûte une passe avec votre modèle : rien pour un modèle sur cet ordinateur, et l’utilisation de votre forfait pour un modèle qui passe par un forfait.

### Paramètres des suggestions

[Paramètres → Capacités → Boîte de réception](/settings?s=inbox) a :

![Paramètres → Capacités → Boîte de réception : l’interrupteur Suggestions, la passe du matin, le modèle et le plafond de coût, Exécuter maintenant, un interrupteur pour chaque type, et la fréquence à laquelle vous avez donné suite à chacun](images/inbox-settings.webp)

- [**Suggestions**](/settings?s=inbox&find=Suggestions) : activées ou non.
- [**Passe du matin**](/settings?s=inbox&find=Morning%20pass) : l’heure.
- [**Rechercher une nouvelle activité**](/settings?s=inbox&find=Check%20for%20new%20activity) ajoute une passe pour les nouveaux travaux toutes les trois heures, y compris le week-end. Chaque passe a son propre plafond de coût.
- [**E-mails, calendrier et comptes rendus de réunion**](/settings?s=inbox&find=Mail%2C%20calendar%20and%20meeting%20notes) permet aux suggestions **Rappel** d’utiliser des extraits de ces sources. Le modèle choisi peut les recevoir. Les deux interrupteurs sont désactivés au départ.
- [**Modèle de suggestion**](/settings?s=inbox&find=Suggestion%20model) : le modèle d’appoint, ou l’un des modèles de Custom ([Choisir le modèle d’appoint](/guide/agents-models#choose-the-helper-model)).
- [**Coût maximal d’une passe**](/settings?s=inbox&find=Most%20a%20pass%20may%20cost) : le plafond.
- [**Exécuter maintenant**](/settings?s=inbox&find=Run%20now) : fait les cartes tout de suite, et dit ce que la dernière passe a trouvé et coûté.
- **Types** : un interrupteur pour chacun des quatre types.
- [**Suivies d’effet**](/settings?s=inbox&find=Acted%20on) : la fréquence à laquelle vous avez terminé une tâche de chaque type parmi toutes celles affichées, et le nombre de cartes marquées comme inutiles.

## Le nombre sur le bouton de la Boîte de réception

Un petit nombre sur le coin du bouton de la Boîte de réception compte les sessions qui attendent votre approbation ou votre réponse : sur cette machine, et sur vos autres machines en ligne. Au-delà de 99, il affiche **99+**. Pointez le bouton pour lire « Boîte de réception : 3 en attente de votre réponse ».

Le nombre compte des sessions, pas des éléments : une session avec deux approbations ne compte qu’une fois. Les appels retenus dans la Boîte d’envoi ajoutent chacun un. Certains éléments de la Boîte de réception ne s’y ajoutent pas : une clé demandée, un navigateur qui a besoin de vous, une compétence à examiner.

## Le nombre dans l’onglet du navigateur

Tant que des sessions de la machine affichée par l’app attendent votre approbation ou votre réponse, le titre de l’onglet du navigateur commence par leur nombre : « (2) Hydor ». Vous le voyez depuis d’autres onglets, sans avoir à revenir. Une session dont les notifications sont sur **Aucun** n’est pas comptée (voir [Mettre une session ou un projet en sourdine](#mute-a-session-or-a-project)).

## Mettre une session ou un projet en sourdine

Une session occupée pendant des heures n’a pas besoin de vous prévenir à chaque fois. Le menu d’une session (⋯, ou le menu de sa ligne dans la barre latérale) et le menu d’un projet (⋯ dans son en-tête, ou sur son titre dans la barre latérale) ont **Notifications**, avec trois choix :

![Le menu d’une session sur Notifications : Tout, Seulement quand il faut mon intervention et Aucun, avec Tout coché](images/inbox-mute.webp)

- **Tout** : toutes les notifications, comme avant.
- **Seulement quand il faut mon intervention** : les approbations, les questions et les échecs passent ; « Terminée », non.
- **Aucun** : rien n’est envoyé. Ce qui a besoin de vous attend toujours dans la boîte de réception.

**Seulement quand il faut mon intervention** et **Aucun** demandent pour combien de temps : **Pendant une heure**, **Jusqu’à demain** (le prochain 9 h du matin, au moins une heure plus tard) ou **Jusqu’à ce que je le change**. Quand le délai est écoulé, la session ou le projet revient tout seul sur **Tout**.

Le choix d’un projet s’applique à toutes ses sessions, et le choix propre à une session l’emporte sur celui de son projet : **Tout** sur une session la garde sur Tout à côté d’un projet en sourdine. Le choix d’un projet figure aussi dans son onglet **Paramètres**.

```mermaid
flowchart TD
  A[Une session a quelque chose à vous dire] --> B{La session a-t-elle un choix propre ?}
  B -- oui --> D[Le choix de la session est utilisé]
  B -- non --> C{Son projet a-t-il un choix ?}
  C -- oui --> E[Le choix du projet est utilisé]
  C -- non --> F[Tout]
  D --> G{Quel choix ?}
  E --> G
  F --> G
  G -- Tout --> H[Toutes les notifications]
  G -- Seulement quand il faut mon intervention --> I[Approbations, questions et échecs]
  G -- Aucun --> J[Rien n’est envoyé, et la boîte de réception liste toujours ce qui attend]
```

Une session qui n’est pas sur Tout affiche une petite cloche barrée à côté de son titre dans la barre latérale (et une à côté du nom d’un projet), et son menu coche le choix.

### Ce qu’une session en sourdine affiche encore

- **La boîte de réception** : ce qui attend de vous (approbations, questions, formulaires) reste listé, et le nombre sur le bouton de la boîte de réception le compte toujours. C’est ce que **Aucun** vous laisse : rien ne vous prévient, et la boîte de réception n’oublie rien.
- **La ligne de la session** : son point d’état et sa marque d’attente, et la session elle-même, comme avant.
- **Ses échecs, avec Seulement quand il faut mon intervention**, ainsi que ses questions et approbations.

### Ce qui n’est plus affiché ni envoyé

- **Le point de non-lu** à côté du titre, sur le titre du projet et sur la page Projets.
- **Le nombre dans l’onglet du navigateur** (« (2) Hydor ») et sur l’icône de l’app de bureau : une session sur **Aucun** n’est pas comptée (une sur **Seulement quand il faut mon intervention** l’est, tant qu’elle vous attend).
- **Les nombres du sélecteur de machine** pour les sessions terminées et pour celles qui attendent sur **Aucun**.
- **Toute façon de vous prévenir** : la carte dans l’app, le son, la notification de votre système, une notification push sur votre téléphone, la notification de l’app de bureau et les messages dans [Telegram, Discord et Slack](/guide/devices#talk-to-your-agents-from-telegram-discord-slack-and-matrix). Le chat qui mène une session, quand vous lui parlez là-bas, reçoit toujours ce que la session demande (une approbation), car c’est la conversation elle-même.
- **Une notification qu’un agent envoie avec son outil notify_user** depuis une session sur **Aucun** ; sur **Seulement quand il faut mon intervention** elle est aussi écartée, puisque ce n’est ni un échec ni une question.

Une tâche planifiée peut démarrer ses sessions sur **Seulement quand il faut mon intervention** : le formulaire de la tâche a **Notifications de ses sessions** (voir [Notifications d’une tâche](/guide/tasks#notifications-from-a-task)). Les avis venant d’une autre machine suivent les choix de cette machine.

## Comment l’app vous prévient

Quand une session se termine, échoue ou a besoin de vous, l’app vous prévient de la manière qui convient à l’endroit où vous êtes :

```mermaid
flowchart TD
  A[Une session se termine, échoue ou a besoin de vous] --> B{Regardez-vous cette session ?}
  B -- oui --> C[Aucun avis]
  B -- non --> D{Où est l’app ?}
  D -- à l’écran --> E[Une petite carte apparaît]
  D -- ouverte dans un onglet que vous ne regardez pas --> F[Une notification de votre système]
  D -- fermée ou téléphone dans la poche --> G[Une notification push]
  D -- une app de bureau --> H[La notification propre à votre ordinateur]
```

- **L’app est à l’écran** : une petite carte apparaît en bas de l’écran (en bas à droite sur un ordinateur).
  - Elle montre l’icône de l’agent avec un point de couleur (vert quand c’est terminé, ambre quand elle a besoin de vous, rouge en cas d’échec), le nom de la session, et l’état avec le début de la réponse.
  - Cliquez dessus pour ouvrir la session, ou sur ✕ pour la fermer.
  - Elle disparaît au bout de quelques secondes, mais reste tant que le pointeur est dessus. Un avis plus récent concernant la même session remplace l’ancienne carte.
- **L’app est ouverte dans un onglet que vous ne regardez pas** : une notification de votre système, une fois que vous avez activé **Notifier cet appareil**.
- **L’app est fermée**, ou le téléphone est dans votre poche : une notification push, une fois que vous avez activé **Notifier cet appareil** sur cet appareil.
- **Une app de bureau (Mac, Windows, Linux)** : la notification propre à votre ordinateur (sur un Mac, dans le Centre de notifications), que la fenêtre de l’app soit au premier plan, derrière d’autres fenêtres ou fermée (l’app reste dans la barre des menus, la zone de notification ou la barre d’état système), et aussi quand l’app a démarré à l’ouverture de session sans ouvrir sa fenêtre.
  - Cliquez dessus pour ouvrir cette session dans la fenêtre de l’app. Une notification plus récente concernant la même session remplace l’ancienne.
  - Les petites cartes à l’intérieur de la fenêtre ne s’affichent que lorsque votre système n’affiche pas les notifications de l’app.

### Le compteur de l’icône dans une app de bureau

Tant que la fenêtre est à l’écart (fermée, masquée, réduite ou derrière une autre app), l’icône de l’app compte aussi les sessions ayant de nouveaux avis, chacune une fois :

- un nombre sur l’icône du Dock sur un Mac ;
- un nombre sur le bouton de la barre des tâches sous Windows (tant que la fenêtre est ouverte : fermée dans la zone de notification, il n’y a pas de bouton dans la barre des tâches) ;
- un nombre sur le lanceur des bureaux Linux qui affichent des compteurs (comme le dock d’Ubuntu et KDE).

Il s’affiche même avec Ne pas déranger ou un mode Concentration activé, et disparaît dès que vous ramenez la fenêtre au premier plan. Sur un Mac, il s’affiche tant que Hydor est autorisé à placer une pastille sur son icône : **Réglages Système → Notifications → Hydor → Pastille sur l’icône de l’app** (activée par défaut une fois que vous autorisez les notifications de Hydor).

### Quand vous n’avez aucun avis

Vous ne recevez aucun avis pour la session que vous regardez en ce moment. Une session n’est terminée que lorsque plus rien de ce qu’elle a démarré ne tourne : tant que ses tâches d’arrière-plan (une commande comme un serveur de développement, un moniteur), ses sous-agents ou les jobs qu’elle a lancés (avec la commande `job`, ou une exécution d’Expériences) sont encore à l’œuvre, l’avis attend, et il arrive une fois qu’ils sont finis.

- Une session que vous avez reportée et qui a besoin de vous revient aussitôt de son report.
- En mode mains libres, l’app dit aussi à voix haute quand la session qu’elle suit se termine ou a besoin de vous ([Documents, images, vidéos et voix](/guide/documents-voice)).

## Ce que dit chaque notification

Le titre d’une notification est le nom de la session (abrégé s’il est long). Son texte dit ce qui s’est passé :

- **Terminées**, puis le début de la dernière réponse de l’agent. Elle arrive après un tour qui a duré au moins dix secondes, de sorte qu’un échange rapide reste silencieux.
- Quand la session a besoin de vous, ce dont elle a besoin :
  - pour une simple approbation par oui ou par non, ce que l’agent veut faire, avec sa première ligne (« Exécuter une commande : npm test ») ;
  - sinon « A besoin de votre approbation » ou « A une question pour vous » ;
  - pour son navigateur, ce dont le navigateur a besoin : « A besoin de vous dans le navigateur : … », « Arrêtée avant de payer : … », « Demande d’ouvrir … » ou « La page demande : … » ;
  - pour une session dans VS Code ou un terminal, « Vous attend dans VS Code », envoyée seulement si elle attend encore une minute plus tard (vous êtes probablement juste à côté) ;
  - pour un appel retenu dans la Boîte d’envoi, « Attend votre accord dans la Boîte d’envoi : », le compte et l’outil, et le destinataire. Toucher la notification ouvre la Boîte de réception.
- **Échec**, puis l’erreur.

### Les notifications d’un objectif

Une session qui travaille sur un objectif envoie une notification pour chaque chose qui a besoin de vous ou qui y met fin, à la place d’un « Terminé » après chaque tour ([Objectifs](/guide/goals)). Les notifications « Terminé » ne sont retenues que pendant que l’objectif est en cours de travail, pas pendant qu’il vous attend.

- « Les vérifications de l’objectif sont prêtes pour vous », quand l’agent a proposé les vérifications et attend votre **Début**, et « Une vérification n’a pas pu s’exécuter : … », avec laquelle et pourquoi, quand l’appui sur **Début** a révélé une vérification qui ne peut pas s’exécuter.
- La question de l’agent, quand il demande dans quelle direction continuer ; « L’objectif a besoin de vous : … », quand il est bloqué par quelque chose que vous seul pouvez fournir ; et « L’objectif a besoin de vous : « … » est-elle respectée ? », pour une vérification que vous seul pouvez confirmer.
- « L’objectif attend : la file d’attente de la session est en pause : appuyez sur Reprendre dans la session », quand des messages attendent dans une file suspendue.
- « Objectif arrêté à sa limite : … », avec la limite (« Il a utilisé ses 12 tours », « Il a dépensé 10,00 $ sur ses 10,00 $ »).
- « Objectif atteint : … », avec l’objectif.
- « L’objectif n’a pas été défini : … », quand une session que vous avez démarrée avec **Objectif** n’a pas pu en avoir un (un sous-agent Hydor, le mode Planifier, aucun message à prendre comme objectif).
- « Objectif en pause : … » avec la raison. Ces cas mettent en pause avec une notification :
  - son message n’a pas pu être envoyé ;
  - les fichiers n’ont pas pu être enregistrés (avant la mesure, avant les vérifications d’un tour, ou avant de les remettre en place : « …le tour 4 n’a donc pas été annulé. Reprenez pour le vérifier de nouveau. ») ;
  - la remise en place des fichiers d’un tour n’est pas allée jusqu’au bout (« La remise en place des fichiers du tour 4 n’est pas allée jusqu’au bout, les fichiers sont donc peut-être remis en place en partie. Tout ce qui était dans le dossier est enregistré : « Conserver quand même… » sur le tour 4 le ramène. « Reprendre » continue à partir des fichiers tels qu’ils sont. ») ;
  - un tour n’a pas pu être vérifié parce que la session a continué à travailler dans le dossier pendant l’exécution de ses vérifications, trois fois de suite (« Le tour 4 n’a pas pu être vérifié : … Reprenez pour le vérifier de nouveau. ») ;
  - une vérification respectée ne peut plus s’exécuter (« « Les tests passent » n’a pas pu s’exécuter : … ») ;
  - la vérification finale n’a pas pu s’exécuter (« Le relecteur n’a pas pu être joint, la vérification finale ne s’est donc pas exécutée. Reprenez pour réessayer. ») ;
  - l’agent s’est arrêté à la limite d’utilisation de son forfait et l’app ne le relancera pas d’elle-même ;
  - un redémarrage de l’app a interrompu le tour de l’agent une deuxième fois ;
  - l’app a redémarré au moment où un message de la boucle partait et un nouvel envoi n’a rien changé (« Le message de la boucle n’est pas parvenu à l’agent… »).
- Une pause que vous déclenchez vous-même, une après avoir arrêté l’agent (« Vous avez arrêté l’agent. ») et une après un tour en échec, s’affichent dans la barre sans notification.

### Autres notifications

Une [surveillance de votre propre navigation](/guide/web#tell-me-when) dit en une phrase ce qui a changé sur la page, sous le titre de la page ; appuyer dessus ouvre vos surveillances.

L’exécution d’une tâche planifiée dit comment elle s’est passée, en une ligne écrite par l’agent. Une exécution sans rien de nouveau à signaler reste silencieuse, une exécution en échec vous le dit toujours, une exécution bloquée affiche « Bloquée : … », et une tâche mise en pause après plusieurs échecs de suite le dit aussi ([Tâches planifiées](/guide/tasks)).

Les notifications de vos autres machines passent par celle-ci, si bien qu’un seul appareil vous prévient pour toutes : le texte de la notification commence par le nom de la machine, et la carte dans l’app indique « sur » cette machine.

## Activer les notifications pour cet appareil

[Paramètres → App → Notifications](/settings?s=notifications) contient, dans son groupe **Cet appareil**, deux interrupteurs, réglés sur chaque appareil (chaque navigateur) pour lui-même, et un test.

![Paramètres → App → Notifications : Notifier cet appareil et Son, dans le groupe Cet appareil](images/inbox-notifications.webp)

### Les deux interrupteurs et le test

- [**Notifier cet appareil**](/settings?s=notifications&find=Notify%20this%20device) : une notification quand une session se termine, échoue ou a besoin de votre réponse, même quand l’app est fermée.
  - L’activer demande au navigateur l’autorisation d’afficher des notifications. Chaque appareil l’active pour lui-même : votre téléphone et votre ordinateur séparément.
  - Dans une app de bureau (Mac, Windows, Linux), il est toujours activé : les notifications arrivent comme des notifications de Mac, de Windows ou de votre bureau tant que l’app tourne, même fenêtre fermée.
  - Sur un Mac, macOS demande une seule fois si Hydor peut envoyer des notifications : autorisez-le, puis utilisez **Réglages Système → Notifications → Hydor** pour choisir comment elles s’affichent.
  - Quand le système ne les affiche pas, la ligne le dit, et en attendant elles s’affichent dans l’app. Son **(i)** indique où les autoriser (sous Windows, **Paramètres → Système → Notifications**).
  - Activez l’interrupteur pour les autoriser : les réglages système s’ouvrent sur les notifications de Hydor (sous Windows, Paramètres → Système → Notifications), et à votre retour dans l’app, une notification de test montre qu’elles fonctionnent.
- [**Son**](/settings?s=notifications&find=Sound) : un court carillon à chaque notification pendant que l’app est ouverte, ascendant quand une session se termine et descendant quand elle a besoin de vous ou a échoué. Désactivé au départ ; l’activer joue le carillon une fois. Dans une app de bureau, le carillon ne retentit qu’avec les notifications que l’app affiche dans sa fenêtre ; les notifications du système font leur propre son.
- [**Envoyer un test**](/settings?s=notifications&find=Send%20a%20test) (la ligne **Essayer**, affichée une fois **Notifier cet appareil** activé) : envoie une notification à chaque appareil qui a activé les notifications.
  - Elle dit « Les notifications fonctionnent sur cet appareil. » et s’affiche quand l’app n’est pas à l’écran, il faut donc la quitter pour la voir.
  - Un message vous indique à combien d’appareils elle a été envoyée, ou « Aucun appareil ne l’a reçue. »
  - Dans une app de bureau, **Essayer** s’affiche d’emblée : **Envoyer un test** affiche aussitôt une notification sur cet ordinateur, même avec l’app au premier plan. Si le système ne l’affiche pas, un message dit « Elle ne s’est pas affichée. Autorisez les notifications pour Hydor dans les réglages du système. »

### Sur un téléphone

Pour le configurer sur un téléphone :

1. Ouvrez l’app sur le téléphone. Elle doit pour cela être servie en HTTPS : [Paramètres → App → Utiliser sur votre téléphone](/settings?s=phone) le fait de façon privée avec Tailscale, et son code QR ouvre l’app sur le téléphone pour les étapes ci-dessous ([Utiliser Hydor sur votre téléphone avec Tailscale](/guide/devices#use-it-on-your-phone-with-tailscale)).
2. Sur un iPhone ou un iPad, ajoutez d’abord l’app à votre écran d’accueil (**Part** → **Ajouter à l’écran d’accueil**) et ouvrez-la à partir de là. Tant que ce n’est pas fait, le réglage l’indique et ne peut pas être activé.
3. Ouvrez **Paramètres → App → Notifications** et activez **Notifier cet appareil**. Autorisez les notifications quand le téléphone le demande.
4. Touchez **Envoyer un test**, puis quittez l’app pour la voir arriver.

Si le réglage indique que les notifications sont « Bloquées pour ce site dans les paramètres du navigateur », autorisez-les d’abord pour l’adresse de l’app dans les paramètres du navigateur, puis activez-les. S’il indique « Ce navigateur ne peut pas recevoir de notifications ici », c’est que le navigateur ne peut pas les recevoir à cette adresse, souvent parce que l’app est ouverte en HTTP simple plutôt qu’en HTTPS.

Si l’interrupteur se désactive un jour, c’est que le service push du navigateur a abandonné cet appareil : réactivez-le. Quand un téléphone est éteint ou hors ligne, une notification l’attend pendant un jour au maximum. Une notification plus récente à propos de la même session remplace une plus ancienne sur l’appareil.

Pour les arrêter, désactivez **Notifier cet appareil** sur cet appareil.

## Approuver ou refuser depuis la notification

Quand une session attend une simple approbation par oui ou par non (une commande, une modification de fichier ou un outil ; pas une question, un formulaire ou un plan), sa notification comporte deux boutons avec les mots propres à la carte, par exemple **Autoriser** et **Refuser**, là où le navigateur affiche des boutons sur les notifications.

- La notification d’un point de contrôle des dépenses porte **Continuer** et **Arrêter** ; dans une app de discussion que vous avez liée, elle affiche les quatre boutons.
- Touchez-en un pour répondre sans ouvrir l’app. Une notification discrète le confirme, par exemple « Autoriser : Exécuter une commande ».
- Si la réponse ne peut pas aboutir (le navigateur a été déconnecté, ou vous avez déjà répondu ailleurs), la session s’ouvre pour que vous y répondiez.
- Touchez la notification elle-même pour ouvrir la session, dans une fenêtre de l’app déjà ouverte s’il y en a une.
- Les notifications d’une app de bureau n’ont pas de boutons : cliquez sur l’une d’elles pour ouvrir la session, et répondez-y.
- Un appel retenu dans la Boîte d’envoi n’a pas de boutons non plus, afin que vous lisiez d’abord ce qui partirait : touchez la notification et envoyez-le depuis la Boîte de réception.

Les approbations de vos autres machines peuvent être traitées de la même façon : la réponse part vers cette machine en passant par celle-ci.

## Demander à un agent

Les agents peuvent lire ce qui vous attend et envoyer une notification de test. Ils ne peuvent pas répondre à votre place aux approbations des autres sessions. Quelques idées à essayer :

- « Quelles questions et demandes d’approbation sont en attente dans mon projet Thèse ? »
- « Quelles sessions me demandent une clé, et pour quoi faire ? »
- « Qu’y a-t-il dans ma Boîte d’envoi ? Lis-moi les e-mails avant que je les envoie. »
- « Résume ce que chaque session en attente me demande, en une ligne chacune. »
- « Envoie une notification de test pour que je vérifie que mon téléphone les reçoit. »
- « Mets cette session en sourdine pendant une heure, mais préviens-moi quand elle a besoin de moi. » ou « Désactive les notifications de mon projet Thèse jusqu’à demain. »
- « Lesquelles de mes sessions et de mes projets ont leurs notifications réduites ? »
- « Active les suggestions dans ma Boîte de réception et lance une passe maintenant. »
- « Quelles tâches suggérées ai-je terminées cette semaine, et lesquelles ont encore besoin de moi ? »
- « Une session est-elle en pause à un point de contrôle des dépenses ? »

- "Vérifiez l’état des notifications de Tauri sans demander d’autorisation et expliquez comment envoyer moi-même un test."

Un iPad utilisant le mode site web pour ordinateur reçoit les mêmes instructions d’installation sur l’écran d’accueil. L’app installée est reconnue par le mode d’affichage autonome ou l’indicateur d’écran d’accueil de Safari.

- Pourquoi mon iPad a-t-il besoin de l’app de l’écran d’accueil pour les notifications ?
