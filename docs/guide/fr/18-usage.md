# Utilisation, limites et coûts

Dans **Utilisation**, vous pouvez voir combien coûteraient vos sessions aux tarifs de l’API et quelle part de chaque offre il vous reste. Vous pouvez aussi consulter les dates de réinitialisation des limites, configurer la reprise automatique des sessions et fixer vos propres prix par modèle.

![Utilisation avec un raccourci vers les limites de l’offre, le coût estimé de l’API sur sept jours et la répartition par programme](images/usage.webp)

## Ouvrir la page Utilisation

Ouvrez **Utilisation** dans la barre d’icônes (sur un téléphone, ouvrez d’abord la barre latérale). Une fine barre sous l’icône Utilisation montre d’un coup d’œil ce qu’il reste sur l’ensemble de vos abonnements payants à Claude Code, Codex, Grok Build et Antigravity CLI.

- Chaque abonnement est compté selon la limite dont il est le plus proche. Si vous n’avez que des abonnements gratuits, ce sont eux qui sont comptés, et si vous n’en avez aucun, la barre ne s’affiche pas.
- Elle devient rouge quand il ne reste plus rien.
- Survolez-la pour voir ce qu’il reste sur chaque abonnement. Antigravity CLI est compté tel qu’il a été lu la dernière fois.

La [page Utilisation](/usage) s’ouvre sur **7 jours**, aujourd’hui compris. Comme pour **30 jours**, chaque barre représente une journée dans votre fuseau horaire. Avec **24 heures**, chaque barre représente une heure, jusqu’à l’heure en cours incluse. Si cette option est indisponible sur un ordinateur équipé d’une ancienne version de Hydor, mettez l’app à jour sur cet ordinateur.

- Choisissez un total au-dessus du graphique pour en voir l’évolution. **Coût API (est.)** indique ce que coûteraient les jetons comptabilisés aux tarifs de l’API, en dollars américains. Les frais d’abonnement sont exclus. Votre facture peut être différente.
- **Total des jetons** regroupe les jetons d’entrée ordinaires, ceux en cache et les jetons de sortie. **Jetons de sortie** mesure ce que les modèles ont écrit. **Requêtes** inclut vos messages ainsi que ceux des apps et des tâches planifiées.
- Dans **Répartition**, choisissez **Programme**, **Modèle** ou **Projet**. Les couleurs des barres correspondent aux lignes du tableau. Chaque pourcentage indique la part de la ligne dans le total choisi. Les sessions sans projet figurent à la ligne **Aucun projet**. Sur un téléphone, le tableau affiche le coût et une autre valeur. Touchez un total pour changer cette valeur. Lorsqu’une conversation change de programme, la répartition par programme et Activité attribuent chaque partie au programme qui l’a exécutée. Une transcription ACP sans information sur le programme apparaît sous **Autres agents**.
- Sélectionnez une barre pour voir la répartition et le coût estimé de cette heure ou de cette journée. Les totaux en haut couvrent toujours toute la période. Pour annuler la sélection, sélectionnez à nouveau la barre, cliquez sur la **×** à côté de la date ou changez de période. Lorsque le graphique a le focus, déplacez-vous avec les flèches gauche et droite, sélectionnez avec Entrée et annulez avec Échap.

À côté de **Utilisation**, ouvrez **Activité** (`/stats`) pour suivre les lignes modifiées, les jetons et les sessions au fil du temps, ou **Arène** (`/arena`) pour comparer les modèles sur vos propres tâches. Depuis l’un ou l’autre onglet, choisissez **Limites** pour revenir au graphique et à la rubrique **Limites de l’offre**.

### À quelle fréquence les chiffres sont lus

Hydor consulte la consommation de vos offres à l’ouverture de la page, puis toutes les cinq minutes tant que l’app est ouverte. Cliquez sur **Actualiser** à côté de **Limites de l’offre** pour mettre à jour les limites et le graphique. Chaque carte reprend aussi les dernières informations reçues du fournisseur par les sessions du compte. Vous voyez ainsi immédiatement si une session a atteint une limite.

- **Grok Build** : son utilisation est lue auprès de son agent à quelques minutes d’intervalle, et **Actualiser** la lit aussi immédiatement.
- **Antigravity CLI** fait exception. Google demande aux apps d’éviter les vérifications automatiques. Hydor consulte l’offre à l’ouverture de **Utilisation** (les données de moins de deux minutes sont réutilisées), lorsque vous choisissez **Actualiser** et juste après la connexion. La carte indique depuis combien de temps les chiffres ont été relevés. Une fois l’heure de réinitialisation passée, la consommation correspondante s’affiche à zéro.
- **Deux comptes ou plus d’un agent** : l’app les lit aussi à son démarrage, et quand une session démarre ou reçoit un message alors que les chiffres sont anciens.

## Lire les limites d’une offre

Sur ordinateur comme sur téléphone, choisissez **Limites de l’offre** à côté de **Utilisation**, en haut de la page, pour accéder directement à vos comptes. Vous pouvez aussi faire défiler la page jusqu’en dessous de **Répartition**. La rubrique occupe toute la largeur de la page.

Dans **Rechercher des comptes**, filtrez la liste par programme, nom de compte, adresse e-mail ou offre. Si le message **Aucun compte ne correspond** s’affiche, effacez votre recherche pour revoir tous les comptes.

La liste comprend Claude Code et Codex. Grok Build et Antigravity CLI apparaissent dès que vous vous connectez depuis **Comptes** ou que vous les ajoutez dans [Paramètres → Agents → Plus d’agents](/settings?s=agents). Chaque compte ajouté dans [Paramètres → Agents → Comptes](/settings?s=accounts) a sa propre ligne. Si le compte du programme est déconnecté et que vous avez ajouté un autre compte, les sessions utilisent ce dernier et lui seul apparaît.

![Limites de l’offre avec une ligne par compte, les barres de consommation et les heures de réinitialisation de Claude Code et de Codex](images/usage-limits.webp)

La carte de chaque compte tient sur une ligne compacte. Elle indique l’adresse e-mail, l’offre et le temps écoulé depuis la dernière mise à jour. Si la place le permet, les limites sont regroupées à côté des informations du compte.

Chaque limite fixe un plafond de consommation sur une période donnée. La barre de consommation indique en pourcentage ce que vous avez utilisé et ce qu’il vous reste. Vous voyez aussi le temps avant la réinitialisation (« se réinitialise dans 2 h 15 min »). Survolez le temps restant pour voir l’heure exacte. Un avertissement apparaît à partir de 90 %.

Les limites varient selon l’agent.

- **Claude Code** : **Session en cours (5 h)**, **Hebdomadaire · tous les modèles**, et des limites hebdomadaires pour un seul modèle, par exemple **Hebdomadaire · Sonnet uniquement**.
- **Codex** : **Fenêtre de 5 heures**, **Hebdomadaire**, ou des fenêtres d’autres durées. Si Codex indique plusieurs limites, chaque barre porte le nom de la limite correspondante. Après un changement d’offre, choisissez **Actualiser** pour voir le nom de l’offre que Codex indique avec vos limites.
- **Grok Build** : la part de l’utilisation de l’offre que la période a consommée, **Hebdomadaire** en règle générale (ou **Mensuel** ou **Quotidien**, selon la période de votre offre), avec le moment de la réinitialisation.
  - Les chiffres sont ceux de Grok. La carte indique aussi le nom de l’offre (SuperGrok Heavy, par exemple).
  - Le compte propre de Grok Build a sa carte, et chaque compte Grok que vous avez ajouté en a une.
- **Antigravity CLI** : **5 heures · modèles Gemini** et **Hebdomadaire · modèles Gemini**, et les deux mêmes pour les **modèles Claude et GPT**, qui ont leurs propres limites dans les offres de Google.
  - Ses offres Google AI Pro et Ultra se renouvellent toutes les cinq heures jusqu’à une limite hebdomadaire ; Free et Plus ont une limite hebdomadaire.
  - Les chiffres sont ceux de Google, issus de la commande `/usage` d’Antigravity CLI, qui n’exécute aucun tour et n’utilise rien de l’offre.
  - La carte indique aussi le nom de l’offre (Google AI Pro, par exemple) une fois qu’une session s’est ouverte.

### Plus d’informations sur une carte

Selon l’offre, la carte affiche aussi :

- **Utilisation supplémentaire** (Claude) : si l’utilisation payante au-delà des limites de l’offre est activée, et quelle part de sa limite mensuelle est dépensée.
- **Crédits** (Codex, Grok Build, Antigravity CLI) : votre solde de crédits, ou « Illimité ».
  - Pour Grok Build, c’est son solde prépayé en dollars ; pour Antigravity CLI, les crédits Google AI restants.
- **Paiement à l’usage** (Grok Build) : quand l’offre l’a activé, ce que vous y avez dépensé ce mois-ci par rapport à son plafond (« 12,00 $ sur 50,00 $ ce mois-ci »).
- **Réinitialisations de limite** : les réinitialisations que vous pouvez utiliser maintenant (voir [Utiliser une réinitialisation de limite](#use-a-limit-reset)).

Si des graphiques sont disponibles pour un compte, dépliez **Détails** sur la ligne du compte pour les voir.

- **Cette semaine par surface** (Claude) : comment l’utilisation de cette semaine se répartit entre les endroits où vous utilisez Claude.
- **Jetons par jour** (Codex) : un graphique des 30 derniers jours, avec votre total cumulé. Un jeton est un morceau de mot ; les modèles comptent leur lecture et leur écriture en jetons.

### Quand quelque chose ne va pas

La carte vous le dit :

- « Non connecté. » avec **Se connecter dans les Paramètres**, quand le compte est déconnecté.
- « Aucune limite d’utilisation signalée pour cette offre ».
- Une erreur avec **Vérifiez la connexion dans les Paramètres**.
- « Derniers chiffres connus affichés : … » quand la dernière lecture a échoué.
- Pour Antigravity CLI, « Google vous demande de vérifier ce compte avant qu’Antigravity CLI fonctionne de nouveau. » avec **Vérifier votre compte**, qui ouvre la page de Google pour le vérifier, et **Vérifier à nouveau**, qui relit l’offre une fois que vous l’avez fait.

## Ce qui se passe quand vous atteignez une limite

Quand l’utilisation d’une offre est épuisée, le tour de l’agent s’arrête. Un avis indique de qui est la limite atteinte, de quelle limite il s’agit et quand elle se réinitialise.

Pour Grok Build, cela signifie que la limite de son offre est épuisée sans qu’il reste de crédits prépayés ni de paiement à l’usage (l’avis indique « Limite hebdomadaire », ou « Plafond de dépenses » quand c’est ce plafond qui est épuisé). Une courte limite de débit (une rafale de requêtes) n’en est pas une, et passe d’elle-même.

![L’avis sur la page de démarrage : vous avez atteint la limite d’utilisation de Claude Code, de quelle limite il s’agit, quand elle se réinitialise, et Utiliser une réinitialisation](images/usage-limit-hit.webp)

Ce que dit l’avis dépend de vos comptes de cet agent (les comptes déconnectés ne comptent pas) :

| Vos comptes | Ce que dit l’avis |
| --- | --- |
| Un compte connecté | « Vous avez atteint la limite d’utilisation de Claude Code » (ou de Codex, Grok Build ou Antigravity CLI) |
| Plusieurs, aucun n’a d’utilisation restante | « Tous vos comptes Claude Code ont atteint leur limite d’utilisation » |
| Plusieurs, un autre en a encore | Le compte par son nom ou son e-mail : « Travail a atteint sa limite d’utilisation » |

L’avis s’affiche :

- sur la page de démarrage, au-dessus de la zone de message, pour l’agent (et le compte) que vous avez choisi ; avec **Automatique**, seulement quand tous les comptes connectés ont atteint leur limite, et à propos de celui qui revient en premier ;
- dans une session, au-dessus de la zone de message ;
- sur la carte de cette offre dans la page Utilisation.

L’avis propose ce que vous pouvez faire :

- **Reprendre à la réinitialisation** (dans une session, tant que **Reprendre après les limites d’utilisation** est désactivé) : la session continue toute seule une minute après la réinitialisation de la limite, avec le message « Continue where you left off. » L’avis indique alors « Cette session continue toute seule à la réinitialisation », avec **Annuler**.
- **Utiliser une réinitialisation**, quand le compte détient une réinitialisation de limite utilisable maintenant (« 2 réinitialisations disponibles »).

Une fois l’utilisation revenue, mais qu’une session doit encore continuer, l’avis indique « Continue toute seule dans … », avec **Annuler**.

### Antigravity CLI à sa limite

Antigravity CLI signale sa limite de la même façon. Quand son quota est épuisé (« Individual quota reached… Resets in 2h39m52s »), le tour s’arrête, et l’avis indique qu’il a atteint sa limite d’utilisation et quand elle se réinitialise.

- Comme les autres, il continue tout seul après la réinitialisation quand **Reprendre après les limites d’utilisation** est activé, ou à l’heure que vous fixez avec **Reprendre à la réinitialisation**.
- Il n’a qu’une seule connexion, donc **Changer de compte à une limite** ne le déplace jamais.
- L’avis vous prévient aussi quand les crédits Google AI deviennent trop bas (« crédits AI »).

### Ce que l’app essaie, dans l’ordre

Ce qui se produit dépend des réglages de la section suivante :

```mermaid
flowchart TD
  A[Une offre n’a plus d’utilisation] --> B[Le tour s’arrête et un avis apparaît]
  B --> C{Changement de compte activé et utilisation disponible dans une autre offre compatible ?}
  C -- oui --> D[La session continue avec ce compte]
  C -- non --> E{Crédit d’API activé et clé enregistrée pour cette session Claude Code ou Codex ?}
  E -- oui --> F[La session continue, facturée à votre clé d’API]
  E -- non --> G{Reprendre après les limites d’utilisation activé, ou Reprendre à la réinitialisation pressé ?}
  G -- oui --> H[La session continue une minute après la réinitialisation]
  G -- non --> I[La session vous attend : Utiliser une réinitialisation, ou envoyez un message]
```

## Continuer les sessions automatiquement après une limite

Pour que chaque session qui atteint une limite continue toute seule, ouvrez [Paramètres → App → Général](/settings?s=general&find=Resume%20after%20usage%20limits) et activez **Reprendre après les limites d’utilisation** (quand un tour s’arrête parce que l’utilisation d’une offre est épuisée, la session continue toute seule une minute après la réinitialisation de la limite). Ce réglage est désactivé tant que vous ne l’activez pas. Il fonctionne même quand aucun navigateur n’est ouvert, et il s’applique à chaque agent avec une offre : Claude Code, Codex, Grok Build et Antigravity CLI.

Quand il est activé, une session n’affiche aucun avertissement quand une limite l’arrête. Une ligne au-dessus de la zone de message indique de qui est la limite atteinte (comme le fait l’avis), laquelle, et « Continue toute seule dans … », avec **Utiliser une réinitialisation** quand le compte en détient une, et **Annuler**.

![Une session arrêtée par la limite : de qui est la limite atteinte, laquelle, et Continue toute seule dans 1 h 32 min, avec Utiliser une réinitialisation et Annuler](images/usage-resume.webp)

### Comment fonctionne le délai

Cela vaut avec le réglage activé ou avec **Reprendre à la réinitialisation**.

- **Quand elle continue.** La session est prévue une minute après la réinitialisation de la limite, telle que le fournisseur l’a signalée en dernier.
  - L’app lit l’utilisation de temps à autre pendant qu’une session attend, plus souvent à l’approche de la réinitialisation, et décale l’heure si le fournisseur déplace la réinitialisation.
- **Si la limite se lève plus tôt** (vous avez utilisé une réinitialisation, ou vous vous êtes connecté avec un autre compte), la session continue immédiatement.
  - Si elle a été relancée ainsi au cours des 15 dernières minutes et a de nouveau atteint la limite, elle réessaie une fois ces 15 minutes écoulées (ou à la réinitialisation, si elle arrive d’abord), et l’avis indique quand.
  - Utiliser une réinitialisation de limite la fait continuer tout de suite.
- **Seul un tour que la limite a vraiment arrêté** est relancé, pas un tour qui s’est terminé juste au moment où l’utilisation de l’offre atteignait 100 %.
- **Une reprise prévue est abandonnée** quand la session continue sans elle : vous envoyez un message ou appuyez sur **Arrêter**, ou un tour passe normalement.
  - Un tour que l’agent démarre de lui-même pendant qu’il attend (quand une tâche en arrière-plan ou un sous-agent à lui s’arrête à la même limite) ne l’abandonne pas.
  - Une session que vous avez arrêtée avec **Arrêter** n’est jamais relancée toute seule, même si l’erreur de limite est survenue avant, tant que vous ne lui envoyez pas de message.
- **Annuler** sur l’avis arrête une reprise prévue.

### Continuer plutôt avec un autre compte

Pour Claude Code, Codex et Grok Build, [**Changer de compte à une limite**](/settings?s=accounts&find=Switch%20accounts%20at%20a%20limit) essaie d’abord un autre compte compatible qui a encore de l’utilisation disponible (voir [Agents, comptes et modèles](/guide/agents-models#use-all-your-accounts-switch-at-a-limit)).

Si aucun compte compatible n’est disponible ou que le changement de compte est désactivé, Claude Code et Codex peuvent continuer avec [**Utiliser le crédit d’API à une limite**](/settings?s=accounts&find=Use%20API%20credit%20at%20a%20limit), avec facturation sur une clé enregistrée pour le même programme (voir [Utiliser le crédit d’API quand tous les comptes ont atteint leur limite](/guide/agents-models#use-api-credit-when-every-account-is-at-its-limit)). L’API OpenAI est facturée séparément de votre abonnement et de vos crédits ChatGPT.

## Utiliser une réinitialisation de limite

Certaines offres vous donnent des réinitialisations de limite : les crédits de réinitialisation de Codex et les octrois de réinitialisation de Claude (Grok Build n’en a pas). En utiliser une efface tout de suite les limites d’utilisation de l’offre au lieu d’attendre qu’elles se réinitialisent.

Chaque carte les énumère sous **Réinitialisations de limite**, avec leur nombre. Chaque réinitialisation indique :

- son nom (et combien d’utilisations il lui reste) ;
- « Expire dans … » (en couleur d’avertissement quand il reste moins d’un jour) ou « N’expire pas » ;
- des remarques comme « Fonctionne une fois la limite atteinte » ou « Pas encore utilisable ».

Une réinitialisation retenue par une autre limite indique laquelle, et quand elle se lève : « Bloquée tant que votre limite hebdomadaire est épuisée (utilisable dans …) ». Certaines réinitialisations de Claude n’effacent qu’une partie de votre allocation, elles ne peuvent donc pas être utilisées tant que votre limite hebdomadaire est épuisée ; elles deviennent utilisables une fois celle-ci réinitialisée. Quand il n’y en a aucune : « Aucune réinitialisation de limite pour le moment », avec la date de la prochaine, si l’offre l’indique.

L’app vérifie les réinitialisations d’un compte Claude environ toutes les dix minutes, car Anthropic refuse les vérifications plus fréquentes, et affiche entre-temps la dernière liste lue, même après un redémarrage de l’app. Une réinitialisation peut donc mettre quelques minutes à apparaître comme utilisable. Celle que vous utilisez disparaît aussitôt de la liste.

1. Cliquez sur **Utiliser** à côté d’une réinitialisation, ou sur **Utiliser une réinitialisation** dans un avis de limite (elle prend la première réinitialisation de la liste qui fonctionne maintenant).
2. Lisez la confirmation. Elle indique quelle réinitialisation est utilisée, quand elle expire, et combien il en restera. Si vous n’êtes pas à une limite, elle vous avertit (« Vous n’êtes pas à une limite pour le moment »).
3. Cliquez sur **Utiliser la réinitialisation**.

![La question avant l’utilisation d’une réinitialisation : Utiliser une réinitialisation de limite Claude Code ?, laquelle est utilisée, quand elle expire et combien il en restera](images/usage-reset.webp)

L’app indique comment cela s’est passé, par exemple « Les limites d’utilisation de Codex sont réinitialisées. », « Claude n’est pas à une limite d’utilisation pour le moment, donc rien n’a été réinitialisé. », « Les réinitialisations sont en cours de refroidissement. Réessayez plus tard. » ou « Cette réinitialisation a déjà été utilisée. » Quand cela réussit, une session qui attend la limite continue immédiatement.

Les réinitialisations de Claude exigent que Claude Code soit connecté avec un abonnement Claude (pas une facturation à l’API).

## Voir ce que les agents ont fait au fil du temps

L’onglet **Activité** (`/stats`) compte ce que les agents ont fait, à partir des sessions que l’app connaît sur cet ordinateur.

![L’onglet Activité : les sélecteurs de période et d’agent, les tuiles avec leurs totaux et le premier graphique](images/usage-activity.webp)

### Le haut de la page

- **Quotidien**, **Hebdomadaire**, **Mensuel** ou **Annuel** : la période que les chiffres comptent, et une barre par jour, semaine, mois ou année dans les graphiques. La page mémorise votre choix.
- **Tout**, ou un agent : **Claude**, **Codex**, **Custom**, et tout autre agent qui a fait quelque chose ici (Gemini CLI, OpenCode…).
- La pastille d’un modèle, lorsque vous avez choisi un seul modèle dans **Par modèle** plus bas : la page compte alors ce modèle seul. Cliquez sur la pastille (son **✕**) pour revoir tous les modèles.
- La pastille d’un projet, lorsque vous affichez un seul projet (avec **Afficher uniquement ce projet** dans **Par projet** plus bas, ou **Voir dans Activité** sur la page d’un projet) : la page compte alors uniquement les sessions de ce projet. Cliquez sur la pastille (son **✕**) pour revoir tous les projets.
- **Graphiques** ou **Tableau**.

La ligne à côté indique la plage couverte par les graphiques et le tableau (les 30 derniers jours, les 26 dernières semaines, les 12 derniers mois ou depuis le début de votre historique, ou chaque année) ainsi que votre fuseau horaire. Les jours, les semaines et les mois suivent votre fuseau horaire, et une semaine commence le lundi.

### Les tuiles

En dessous se trouve la période en cours, **Aujourd’hui**, **Cette semaine**, **Ce mois-ci** ou **Cette année**, avec ses dates. Les tuiles en affichent les totaux :

- **Temps des agents** : les heures pendant lesquelles les agents ont travaillé sur la période, du début de chaque tour à sa dernière étape. Les agents qui travaillent en même temps s’additionnent, et les sous-agents Hydor d’une session sont comptés avec elle.
- **Travail par prompt** : le temps de l’agent pour chaque message que vous avez saisi, avec le nombre de requêtes saisies en dessous. La tâche d’une exécution planifiée, l’exécution d’une app, un message d’une autre session, la réponse d’un sous-agent et les notifications de l’app ne sont pas des requêtes que vous avez saisies : elles sortent donc de ce décompte, mais le temps que les agents y ont passé compte dans **Temps des agents**. Le premier message d’une session démarrée par un sous-agent, une app ou une tâche planifiée est également le leur.
- **Lignes ajoutées** et **Lignes retirées**
- **Jetons d’entrée** (ce que les modèles ont lu : neuf et en cache) et **Jetons de sortie** (ce qu’ils ont écrit)
- **Vitesse de sortie** : jetons par seconde, pendant la rédaction des réponses
- **Coût API (est.)** : ce que les mêmes jetons coûteraient via l’API
- **Requêtes** (avec le nombre de tours), **Sessions**, **Commandes** (avec le nombre d’appels d’outils) et **Modifications de fichiers**

**Temps des agents** et les requêtes saisies sont comptés à partir du jour où l’app les a lus pour la première fois : les sessions lues avant ont leurs requêtes, leurs lignes et leurs jetons, mais pas de temps de l’agent, et une courte ligne sous les tuiles indique à partir de quand il est compté. Rien n’est calculé pour les jours précédents.

La petite flèche sur une tuile compare avec la période précédente, jusqu’au même point : un mercredi à 15 h 00, cette semaine avec la semaine dernière du lundi jusqu’au mercredi 15 h 00 ; aujourd’hui avec hier jusqu’à la même heure. La ligne à côté du nom de la période le précise (« par rapport à la semaine dernière jusqu’au même jour et à la même heure »). Elle est neutre : plus n’est ni mieux ni pire.

### Pull requests

Lorsque l’app connaît des pull requests (celles que vous avez ouvertes depuis une session, dans **Gestion de versions**), une ligne **Pull requests** suit les tuiles pour la même période : les tuiles **Pull requests ouvertes** et **Pull requests fusionnées**, le **Taux de fusion** (la part de celles fermées dans la période qui ont été fusionnées) et le **Délai médian avant fusion** (de l’ouverture à la fusion, pour celles fusionnées dans la période). Chacun a la flèche de comparaison avec la période précédente. La ligne est omise lorsque l’app n’en connaît aucune. Elle utilise les dates fournies par l’hébergeur (ouverture, fusion, fermeture), que l’app conserve depuis la première lecture de chaque pull request ; une plus ancienne reçoit ses dates à la prochaine vérification de l’app. L’agent, le modèle et le projet que vous choisissez s’y appliquent aussi.

### Graphiques et tableau

**Graphiques** affiche les lignes modifiées (ajoutées vers le haut, retirées vers le bas), **Temps des agents**, **Travail par prompt**, les jetons d’entrée (neufs et en cache), les jetons de sortie, la vitesse de sortie, et de petits graphiques pour les requêtes, les sessions, les commandes et les modifications de fichiers, une barre par jour, semaine, mois ou année sur la plage ; la dernière barre est la période en cours. **Tableau** liste les mêmes chiffres par période, les plus récentes d’abord, avec le total pour toute la plage.

### Par agent, par projet, par modèle

Plus bas, dans les deux vues, la période en cours à nouveau, comptée comme les tuiles :

- **Par agent** : chaque agent par son nom (Claude Code, Codex, Custom, Gemini CLI et les autres qui ont fait quelque chose), avec les sessions, les requêtes, le temps de l’agent, les lignes, l’entrée et la sortie.
- **Par projet** : les sessions, le temps de l’agent, les lignes, l’entrée, la sortie et le coût API de chaque projet, du plus coûteux au moins coûteux, et **Hors projet** en dernier, pour les sessions qui n’appartiennent à aucun.
  - Une session compte pour le projet dans lequel elle se trouve, et un sous-agent pour celui de son agent principal.
  - Cliquez sur un projet pour voir ses modèles en dessous, chacun avec ses sessions, son entrée, sa sortie et son coût API. **Afficher uniquement ce projet** en dessous fait compter à toute la page ce seul projet (**Afficher uniquement ces sessions** pour les sessions sans projet).
  - Au-delà de douze projets, **Tout afficher** liste les autres.
- **Par modèle** : les sessions, les requêtes, l’entrée, l’entrée en cache, la sortie et le coût API de chaque modèle.
  - Elle liste les modèles de Custom (OpenRouter, Ollama, vLLM…) comme ceux de Claude et de Codex, ainsi que ceux de Grok Build et d’Antigravity CLI, qui indiquent ce que chaque tour a utilisé à sa fin.
  - Cliquez sur un modèle pour voir toute la page pour lui seul.
  - Sauf pour OpenRouter, la mention **définir un prix** apparaît à côté des modèles dont le prix est inconnu. Survolez un modèle pour voir son prix par million de jetons et sa provenance (« votre prix » ou « table de prix publique »).

Sur un téléphone, les tuiles sont placées deux par ligne, et certaines colonnes du tableau sont omises.

### Aujourd’hui sur la page d’accueil

La page d’accueil résume la journée en une ligne sous les sessions récentes dès que les agents ont fait quelque chose aujourd’hui : « Aujourd’hui · 7 sessions · 12 modifications de fichiers · 0,84 $ », en omettant une partie qui vaut zéro. L’argent est le **Coût API (est.)** du jour : avec un abonnement (Claude Code, Codex), vous payez plutôt le prix de votre abonnement, comme l’indique l’info-bulle.

Survolez la ligne pour voir les lignes ajoutées et retirées, les jetons d’entrée et de sortie, et les requêtes ; cliquez dessus pour ouvrir Activité.

## Comment les coûts sont estimés

Les abonnements Claude et ChatGPT sont forfaitaires. Pour voir ce que coûterait le même travail via l’API, dépliez **Tarifs des modèles** sous le graphique. Vous y trouverez les tarifs de chaque modèle en dollars américains par million de jetons pour **Entrée**, **En cache** et **Sortie**, ainsi que le nombre de jetons de chaque catégorie sur toute la période.

La même estimation apparaît à plusieurs endroits :

- sur la ligne de chaque tour terminé dans une session (« ≈ 0,12 $ », avec ses composantes sous **Durée et coût**) ;
- dans la ligne **Aujourd’hui** de la page d’accueil (avec un abonnement, les deux l’indiquent quand vous les survolez) ;
- pour chaque projet : sur sa carte de la page Projets, pour ses quatre dernières semaines, et dans la carte **Utilisation** de sa Vue d’ensemble (voir [Vue d’ensemble](/guide/projects#overview)).

Comment les prix sont calculés :

- Les prix viennent d’une table de prix publique (celle de LiteLLM), que l’app récupère au plus une fois par jour et conserve pour quand elle est hors ligne.
- Les prix que vous définissez vous-même l’emportent sur la table.
- Les jetons de chaque session sont facturés au prix de son modèle ; une session qui a changé de modèle est facturée au prix du dernier utilisé.
- L’entrée en cache (le texte que le modèle a déjà lu, servi depuis son cache) est facturée au prix en cache, ou au prix d’entrée s’il n’y en a pas.
- Les jetons d’un modèle dont le prix est inconnu restent comptabilisés. Un tiret dans la colonne du coût indique qu’aucune estimation n’est disponible. Un astérisque signale une estimation partielle. Sous le graphique, une note précise combien de jetons ont été exclus du calcul du coût. Un prix connu de zéro correspond à une utilisation gratuite.

Les modèles OpenRouter utilisent des prix récupérés automatiquement depuis OpenRouter, y compris les prix de l’entrée en cache. Vous n’avez pas besoin de les saisir. Si OpenRouter n’a aucun prix disponible, **Par modèle** affiche un tiret plutôt que de vous demander d’en définir un.

Les plafonds de dépenses utilisent les mêmes prix, mais reprennent le chiffre propre à un agent lorsqu’il en fournit un : le coût de Claude Code, ou ce qu’OpenRouter indique pour chaque appel de Custom. Un modèle exécuté sur cet ordinateur ne coûte rien ici.

## Définir votre propre prix pour un modèle

1. Dans **Utilisation**, dépliez **Tarifs des modèles** sous le graphique et cliquez sur **Prix des modèles** au-dessus du tableau. Vous pouvez aussi ouvrir **Activité** et cliquer sur **Prix des modèles** en haut de **Par modèle** ou sur **définir un prix** à côté d’un modèle.
2. La fenêtre **Prix des modèles** affiche les modèles utilisés au cours des 30 derniers jours si vous l’ouvrez depuis **Utilisation**, ou ceux de la vue en cours depuis **Activité**. Elle inclut aussi tous les modèles dont vous avez déjà fixé le prix. Les prix sont en dollars américains par million de jetons. Laissez toute la ligne vide pour utiliser le tarif public s’il est disponible.
3. Renseignez les prix **Entrée** et **Sortie**. Si vous laissez **En cache** vide, le prix d’entrée s’applique aussi aux jetons en cache.
4. Pour fixer le prix d’un modèle qui n’est pas listé, saisissez son ID dans **Autre ID de modèle** et cliquez sur **Ajouter**.
5. Cliquez sur **Enregistrer les prix**.

![La boîte de dialogue Prix des modèles : un modèle avec ses prix Entrée, En cache et Sortie en dollars par million de jetons, Autre ID de modèle et Enregistrer les prix](images/usage-prices.webp)

L’icône de corbeille sur une ligne (**Utiliser le prix de la table**) efface votre prix pour ce modèle. Pour compter un modèle exécuté sur cet ordinateur comme gratuit, indiquez 0 pour l’entrée et la sortie.

## Chaque session est conservée

L’app conserve chaque session et ses chiffres, quoi que fasse le programme propre à l’agent. Claude Code supprime ses conversations après 30 jours sauf instruction contraire : l’app lui demande donc de les garder (dans chaque compte Claude Code dont les paramètres n’indiquent pas de durée).

L’app conserve aussi son propre lien vers chaque fichier de conversation de Claude Code et de Codex : une conversation que le programme de l’agent (ou quiconque) supprime revient, listée et ouvrable comme avant. Le lien est le même fichier sous un second nom, il ne prend donc aucun espace disque supplémentaire.

Ce qui part, c’est ce que personne n’utilise : les sessions inactives depuis un an sont supprimées, sauf si vous modifiez ce réglage dans [Paramètres → Général → Supprimer les sessions inactives](/settings?s=general&find=Delete%20inactive%20sessions) (voir [Supprimer les sessions inactives](/guide/app#delete-inactive-sessions)). Leurs chiffres restent dans Activité.

Les conversations que Claude Code a supprimées avant cela, lorsque l’app ne les conservait pas, ne peuvent pas revenir ; l’historique d’Activité commence là où l’app les a comptées pour la première fois.

## Plafonner ce qu’une session dépense

Un plafond de dépenses arrête une session dès qu’elle a dépensé un montant donné aux prix de l’API, quel que soit l’abonnement que vous payez. Les sous-agents qu’elle démarre comptent aussi.

- **Pour une nouvelle session** : sur la page d’accueil, **Options** → **Plafond de dépenses**. Choisissez 1 $, 5 $, 10 $ ou 25 $, ou saisissez un montant et cliquez sur **Fixer**. **Aucun plafond** le retire.
- **Pour une session en cours** : le menu de la session (⋯) → **Paramètres de la session** → **Plafond de dépenses**. La boîte de dialogue indique ce qu’elle a dépensé jusqu’ici. Saisissez un plafond (à partir de 0,01 $) et cliquez sur **Fixer le plafond** ou **Modifier** ; **Retirer le plafond** le retire.

![La boîte de dialogue Plafond de dépenses d’une session : ce qu’elle a dépensé jusqu’ici, le plafond avec les raccourcis de 1,00 $ à 25,00 $ et les points de contrôle Me demander à](images/usage-cap.webp)

Tant qu’un plafond est fixé, une barre au-dessus de la zone de message affiche « 1,20 $ sur 5,00 $ », avec **Modifier**. Lorsque le plafond est atteint, l’agent s’arrête juste après l’appel au modèle qui l’a atteint, une note sous le tour indique « Arrêté au plafond de dépenses », et les nouveaux messages attendent que vous releviez le plafond (**Relever le plafond…**) ou le retiriez. Voir [Sessions](/guide/sessions) pour en savoir plus.

### Me demander aux points de contrôle

Un plafond qui n’arrête qu’à la fin est un outil grossier : une session avec un plafond vous interroge donc aussi en cours de route. La boîte de dialogue **Plafond de dépenses** de la session propose **Me demander à** : les points où le tour se met en pause et vous interroge, par défaut à 50 % et 80 % du plafond.

- Cliquez sur un point pour le retirer, ou ajoutez le vôtre : une part (« 30 % ») ou un montant (« 2,50 $ »).
- Vous pouvez en avoir jusqu’à huit, ou aucun si vous ne voulez pas être interrogé.
- **Enregistrer les points de contrôle** les conserve.

Lorsque la session franchit un point de contrôle, elle se met en pause (ainsi que ses sous-agents Hydor en cours) et une carte nomme la session et indique « 3,00 $ dépensés sur 5,00 $ », avec quatre réponses :

- **Continuer** : l’agent reprend là où il s’était arrêté.
- **Relever le plafond à 10,00 $** : double le plafond, puis continue.
- **Passer à Standard (…)** : fait passer la session au [niveau](/guide/agents-models#tiers-a-model-for-each-kind-of-job) moins cher suivant et continue. Elle est omise lorsqu’il n’y en a pas, ou lorsque l’agent garde son propre modèle.
- **Arrêter** : la session reste arrêtée, et les nouveaux messages attendent que vous releviez le plafond ou le retiriez.

```mermaid
flowchart TD
  A[La session franchit un point de contrôle] --> B[Le tour se met en pause et une carte vous interroge]
  B --> C[Continuer]
  B --> D[Doubler le plafond]
  B --> E[Passer au niveau moins cher suivant]
  B --> F[Arrêter]
  C --> G[L’agent continue]
  D --> G
  E --> G
  F --> H[La session reste arrêtée jusqu’à ce que vous releviez ou retiriez le plafond]
```

Répondez sur la carte dans la conversation, dans la [Boîte de réception](/guide/inbox), sur les boutons de la notification, ou dans une app de messagerie que vous avez liée (Telegram, Discord et Slack affichent les quatre boutons ; une notification push sur téléphone affiche **Continuer** et **Arrêter**, et les autres attendent dans l’app). Un message que vous envoyez à la session à la place compte comme **Continuer**, et la carte disparaît.

Chaque point de contrôle ne demande qu’une fois. Si un seul bond franchit deux points de contrôle, vous recevez une seule carte. Si vous modifiez ensuite le plafond ou les points de contrôle, ceux qui sont déjà derrière ce qui a été dépensé ne redemandent pas. La barre au-dessus de la zone de message affiche les points de contrôle sous forme de repères, et « En pause : question en attente » tant qu’une carte attend.

Les sessions qui s’exécutent seules (sous-agents Hydor, tâches planifiées, apps) n’ont pas de points de contrôle sauf si vous en définissez, car personne ne serait là pour répondre ; elles s’arrêtent au plafond lui-même, comme avant.

### Une part de la fenêtre de votre abonnement

Avec un abonnement (Claude, ChatGPT, Grok ou Google), un point de contrôle peut aussi être une part de la fenêtre d’utilisation de l’abonnement : saisissez « w30 » et la session vous interroge une fois qu’elle a utilisé 30 % de, par exemple, votre fenêtre de 5 heures.

- La boîte de dialogue indique la part que cette session en a utilisée, et où en est la fenêtre entière.
- Hydor compte la hausse pendant que la session travaille, mais la fenêtre est un seul chiffre pour tout votre compte : les autres sessions qui s’exécutent en même temps s’y ajoutent donc.
- Lorsque l’utilisation de l’abonnement ne peut pas être lue, le point de contrôle s’affiche comme non mesuré et ne demande jamais.

## Budgets quotidien et mensuel

Un budget est un plafond qui couvre toutes vos sessions : [Paramètres → Utilisation → Budgets](/settings?s=usage) propose un **Budget quotidien** (il repart de zéro à minuit) et un **Budget mensuel** (il repart de zéro le premier du mois), tous deux selon le fuseau horaire de votre ordinateur et aux tarifs de l’API, en comptant chaque session et chaque sous-agent. Laissez un champ vide pour ne fixer aucun budget.

![Paramètres → Utilisation → Budgets : le budget quotidien et le budget mensuel avec ce qui est déjà dépensé, les points de contrôle et ce qui se passe à la limite](images/usage-budgets.webp)

Chaque budget comprend :

- **Points de contrôle** (**Points de contrôle quotidiens**, **Points de contrôle mensuels**) : des parts ou des montants du budget, par défaut 50 % et 80 %. Un point de contrôle place une carte dans la [Boîte de réception](/guide/inbox) et envoie une notification ; il n’interrompt jamais un tour en cours.
  - Les réponses de la carte sont **Continuer**, **Porter le budget du jour à …** (pour cette période seulement : il double), **Passer les sessions aux modèles Rapide** (ou au niveau que vous avez choisi) et **Arrêter les nouveaux échanges**.
- **À la limite quotidienne** / **À la limite mensuelle** : ce qui se passe une fois le budget épuisé.
  - **Arrêter les nouveaux échanges** : les tours déjà en cours se terminent ; les nouveaux messages attendent la fin de la période, ou que vous augmentiez le budget.
  - **Demander** : une carte dans la Boîte de réception vous demande quoi faire, et les nouveaux messages attendent votre réponse.
  - **Passer à un modèle moins cher** : chaque session continue, à son prochain message, sur un niveau moins cher. **Modèle moins cher pour la limite quotidienne** (et **…limite mensuelle**) choisit le niveau : Rapide par défaut.
- La page indique ce qui a été dépensé jusqu’ici dans la période, et ce qui reste.

**Continuer** laisse chaque session poursuivre jusqu’à la fin de la période. Quand un nouveau jour ou un nouveau mois commence, les dépenses repartent de zéro et le budget est de nouveau ouvert. Modifier le montant, les points de contrôle ou l’action d’un budget le rouvre aussi pour la période en cours.

## L’onglet Arène

L’onglet **Arène** (`/arena`) montre quels modèles l’emportent sur vos propres tâches. Sur la page de démarrage, **Options** → **Arène** envoie aussi votre prompt à un ou deux autres modèles ; vous gardez la meilleure réponse.

L’onglet classe les modèles selon une cote (une cote Elo, qui démarre à 1000) calculée sur les duels que vous avez tranchés, avec la fréquence à laquelle chacun a été gardé et son taux de victoire, et liste les duels récents, tranchés ou encore ouverts. Voir [Recherche approfondie, seconds avis et plusieurs agents](/guide/research).

## Puis-je réinitialiser les chiffres ?

Les données restent intactes lorsque vous annulez la sélection d’une heure ou d’une journée. Il n’existe aucun bouton pour effacer toute l’activité. Si vous supprimez une session depuis son menu avec **Supprimer la session**, ses chiffres disparaissent des pages **Utilisation** et **Activité**. Les sessions supprimées pour cause d’inactivité conservent leurs chiffres. Votre fournisseur réinitialise les limites de votre offre selon son calendrier. Vous pouvez aussi utiliser une [réinitialisation de limite](#use-a-limit-reset).

## Demander à un agent

- « Comment retrouver mon compte Codex professionnel et voir combien de jetons j’ai utilisés chaque jour ? »
- « J’ai changé d’offre Codex. Comment l’actualiser dans Hydor ? »
- « Combien reste-t-il de mon forfait Grok cette semaine ? »
- « Combien reste-t-il de mon forfait Antigravity CLI, et quand se réinitialise-t-il ? »
- « Active la reprise des sessions après les limites d’utilisation. »
- « Reprends ma session “Refactor auth” quand la limite de Codex se réinitialisera. »
- « Mes crédits ChatGPT couvrent-ils une session Codex qui continue avec une clé d’API OpenAI ? »
- « J’ai remplacé Codex par Antigravity CLI en cours de conversation. Combien chaque programme a-t-il consommé aujourd’hui ? »
- « Sur les 7 derniers jours, quelle journée a coûté le plus cher aux tarifs de l’API ? Détaille le coût par projet. »
- « Pour les 30 derniers jours, indique le nombre de jetons d’entrée en cache par modèle et signale les modèles dont le prix est inconnu. »
- « Combien le travail du mois dernier aurait-il coûté aux tarifs de l’API, par modèle ? »
- « Combien a coûté chacun de mes projets aux tarifs de l’API ce mois-ci, et avec quels modèles ? »
- « Comment cette semaine se compare-t-elle à la précédente, jusqu’ici ? »
- « Combien d’heures les agents ont-ils travaillé cette semaine, et combien de travail chacun de mes prompts a-t-il produit ? »
- « Quel projet a pris le plus de temps d’agent ce mois-ci ? »
- « Combien de pull requests ont été fusionnées ce mois-ci, et combien de temps ont-elles pris ? »
- « Pourquoi la ligne Aujourd’hui de ma page de démarrage affiche-t-elle 3,10 $ alors que je suis sur un forfait ? »
- « Compte mes modèles Ollama comme gratuits dans les estimations de coût. »
- « Combien Custom a-t-il produit ce mois-ci, et avec quels modèles ? »
- « Supprime les sessions après deux ans d’inactivité au lieu d’un. »
- « Affiche mon utilisation et mes coûts OpenRouter sans saisir de prix de modèles. »
- « Mets un plafond de dépenses de 5 $ sur cette session, et demande-moi à 30 %, 60 % et 90 %. »
- « Demande-moi quand cette session a utilisé 30 % de ma fenêtre de 5 heures Claude. »
- « Fixe un budget quotidien de 20 $ pour toutes mes sessions, et passe-les en Rapide quand il est épuisé. »
- « Fixe un budget mensuel de 300 $ qui me demande à 50 % et à 80 %. »
- « Combien ai-je dépensé du budget d’aujourd’hui ? »
