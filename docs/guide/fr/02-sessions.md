# Sessions

Codex conserve le tour actif en cours lorsqu’un ancien état inactif ou une ancienne fin de tour arrive. Une réponse de démarrage reçue après une fin rapide ne rouvre pas le tour terminé. Cela évite d’indiquer une inactivité prématurée pendant que le tour actuel continue.

Si le journal d’un tour terminé arrive en retard, sa réponse et son état terminé apparaissent quand même ensemble. Le démarrage d’un autre tour réinitialise cet état pour le nouveau travail.

Une session est une conversation avec un agent, dans un dossier : vous dites ce que vous voulez, l’agent travaille, et vous suivez le déroulement, approuvez ce qu’il veut faire et le guidez. Cette rubrique couvre tout ce qui concerne les sessions : la page de démarrage et ses options, ce que vous voyez pendant que l’agent travaille, comment lui écrire en cours de tour, et tout ce que contient le menu d’une session, du fork aux objectifs, des worktrees au partage.

Hydor garde les sessions en cours accessibles même si le chemin de votre dossier de données est long. L’historique de votre conversation reste dans ce dossier. Pour ces longs chemins sous macOS et Linux, le démarrage d’une session nécessite une connexion temporaire privée ; si Hydor ne peut pas la créer, la session signale une erreur avant de commencer le travail.

![Une session au travail : les étapes et les réponses de l’agent, et une carte demandant d’exécuter une commande](images/sessions.webp)

## Démarrer une session

**Nouvelle session**, en haut de la barre latérale, ouvre la page de démarrage. Écrivez ce que vous voulez obtenir dans la zone de message, vérifiez les réglages dans la zone de message, puis appuyez sur Entrée (ou sur **Début** ; sur un téléphone, sur la flèche ronde). La page de la session s’ouvre aussitôt, avec votre message et l’agent déjà à l’œuvre (**En cours**).

![La page d’accueil avec le modèle, le dossier et les options dans la zone de message](images/sessions-start.webp)

Si la session ne peut pas démarrer, sa page en donne la raison, et **Retour à la page de démarrage** remet votre message (et ce que vous aviez joint) dans la zone de saisie.

Si la connexion se coupe avant que l’app ne réponde (votre téléphone s’est mis en veille, ou le réseau a changé), la page affiche **Reconnexion…** puis, dès que possible, demande à l’app ce qu’est devenu votre message : la session s’ouvre si elle a démarré, et une session ne démarre jamais deux fois. Si l’app reste injoignable pendant environ une minute, la page indique **Impossible de joindre l’app** ; **Réessayer** demande une fois de plus.

Un instant après son démarrage, la session reçoit son titre : quelques mots résumant votre demande (« Week-end à Lisbonne », « Corriger les tests du paiement »). Le modèle d’appoint ([Paramètres → Agents → Modèles](/settings?s=models&find=Helper%20model)) l’écrit en arrière-plan, sans que rien n’apparaisse dans la conversation.

- **Où il apparaît** : la barre latérale, l’en-tête de la session et la zone de recherche (dans la barre latérale, ses mots arrivent les uns après les autres à la place de ceux de votre message). Claude Code et Codex le reçoivent aussi, pour leurs propres listes.
- **En attendant qu’il arrive**, et quand le modèle d’appoint ne peut pas répondre, le début de votre message en tient lieu.
- **Votre propre titre** : un titre que vous donnez vous-même à la session avec **Renommer** n’est jamais remplacé.
- **Un premier message vague** (un lien et rien d’autre, « salut », « continue », une erreur collée sans un mot de vous, ou moins de quatre mots) donne lieu à un second nommage, une seule fois, après la première réponse de l’agent, à partir de votre message et de cette réponse.
  - C’est une question courte de plus posée au modèle d’appoint, sans seconde tentative.
  - Un titre que vous ou l’agent avez défini entre-temps est conservé.
- **Règles de titre** : vous pouvez dire au modèle d’appoint, avec vos propres mots, comment nommer les sessions (une date devant, un numéro de ticket, une langue) dans [**Règles de titre**](/settings?s=general&find=Title%20rules), et un projet peut ajouter ses propres règles (voir [Paramètres](/guide/projects#settings)). Elles accompagnent la première comme la seconde question.
- **Sessions confidentielles** : une [session confidentielle](#keep-a-session-confidential) est nommée uniquement à partir de ses premiers mots ou par un modèle d’appoint présent sur cet ordinateur, et jamais une seconde fois.
- **Dans la barre latérale**, la session est listée dès l’instant où vous l’envoyez, en haut de **Actives** (**Démarrage**).

Pendant le démarrage de la session, vous pouvez préparer votre prochain message et l’envoyer quand il est prêt.

Dans la zone de message, choisissez le **Modèle** et le **Dossier** ou le **Projet**. Sur ordinateur, le sélecteur de programme **Fonctionne avec** se trouve juste avant **Modèle**. Le même choix se trouve aussi dans **Options → Fonctionne avec** sur tous les appareils. Sur téléphone, ces menus s’ouvrent depuis le bas de l’écran. Ouvrez les **Options** pour accéder à **Agent**, **Effort**, **Autorisations** et aux autres réglages.

### Choisir l’agent et son modèle

Sous **Options → Fonctionne avec**, vous trouvez les programmes disponibles et choisissez où les exécuter.

- **Claude Code** : l’agent d’Anthropic, avec un forfait Claude ou une clé d’API.
- **Codex** : l’agent d’OpenAI, avec un forfait ChatGPT ou une clé d’API.
- **Custom** : l’agent propre à l’app, pour n’importe quel modèle : d’OpenRouter, d’Ollama ou de vLLM. Voir [Custom, l’agent propre à l’app](/guide/custom).
- Tout autre agent ajouté par vos soins qui parle ACP (Gemini CLI, OpenCode, Qwen Code, Goose…), avec sa commande sous son nom.

Un Claude Code ou un Codex auquel vous n’êtes pas connecté est traité ainsi :

- Il est affiché en grisé, avec **Non configuré** : on ne peut pas le choisir, et **Configuration** à côté ouvre [Paramètres → Agents → Comptes](/settings?s=accounts), où vous vous connectez.
- Si un emplacement l’avait déjà sélectionné, ce choix demeure : **Fonctionne avec** l’affiche avec un point ambré (**Non configuré** quand vous le survolez), une ligne sous la zone en explique la raison, et rien ne démarre tant que vous ne vous êtes pas connecté ou que vous n’avez pas choisi autre chose. Hydor ne substitue jamais un autre programme de lui-même.
- La première fois, avant que vous n’ayez rien choisi, **Fonctionne avec** vaut Claude Code si vous y êtes connecté, sinon Codex, sinon Custom.

Quand **Fonctionne avec** est sur Custom et que Custom n’a encore aucun modèle (aucun ajouté, et aucun forfait Claude, ChatGPT ou Grok connecté), une ligne sous la zone le signale et le message ne peut pas être envoyé : **Ajouter un modèle** ouvre [Paramètres → Agents → Modèles](/settings?s=models), et **Configurer Claude Code ou Codex** ouvre [Paramètres → Agents → Comptes](/settings?s=accounts).

En bas, **Modèles pour Custom** ouvre [Paramètres → Modèles](/settings?s=models) et **Ajouter ou gérer des agents** ouvre [Paramètres → Autres agents](/settings?s=agents). Voir [Agents, comptes et modèles](/guide/agents-models).

**Modèle** s’ouvre sur **Automatique** : la session démarre avec le modèle du niveau Meilleur, son agent principal confie les parties bien délimitées à des sous-agents de niveaux moins coûteux, et il peut passer de lui-même à celui de Max quand un problème se révèle trop difficile (voir [Niveaux : un modèle pour chaque type de travail](/guide/agents-models#tiers-a-model-for-each-kind-of-job)). En dessous, le menu ne liste que les modèles propres à l’agent choisi, ceux de tous ses comptes connectés réunis :

- Le modèle par défaut de l’agent est marqué « default ».
- Les versions plus anciennes d’un modèle se trouvent derrière « 2 older models ».
- Une longue liste dispose d’un champ **Rechercher des modèles** (Entrée choisit le premier résultat).
- Custom liste les modèles que vous avez ajoutés dans Paramètres → Modèles. Un autre agent ACP liste les modèles qu’il a proposés lors de sa dernière exécution, et la pastille n’apparaît qu’après sa première exécution.

### Choisir un dossier, un projet ou un nouveau dossier de tâche

La pastille **Dossier** indique où l’agent travaille. Son menu (« Project or folder to work in ») comporte un champ, **Cherchez un projet ou un dossier, ou saisissez un chemin**, au-dessus de deux courtes listes, chaque ligne indiquant où se trouve l’élément :

- **Projets** : vos projets par nom, les cinq travaillés le plus récemment (et celui qui est choisi), chacun avec son dossier.
  - En choisir un fixe le dossier sur celui du projet, ainsi que son agent et ses consignes pour la session ; la pastille affiche alors **Projet** et le nom du projet.
  - Un groupe de projets fonctionne de la même façon, avec tous ses projets.
  - **Nouveau**, au bout du titre, crée un projet (sessions, fichiers et mémoire réunis) et le sélectionne. Voir [Projets et connaissances](/guide/projects) et [Consignes des agents](/guide/guidelines).
- **Dossiers** : le dossier en cours d’utilisation et les trois derniers dossiers que vous avez choisis, chacun avec le dossier qui le contient. **Parcourir**, au bout du titre, liste les dossiers de votre dossier personnel.
- **Nouveau dossier de tâche** (« a fresh one in ~/Hydor ») : un dossier tout neuf pour cette tâche, nommé d’après le jour et quelques mots de votre message (comme `2026-11-01-plan-trip-lisbon`), dans `~/Hydor` sauf si vous avez défini un autre emplacement dans [Dossiers de tâche](/settings?s=assistants&find=Task%20folders) (Paramètres → Capacités → Vos agents).

Le dossier propre d’un projet est le projet : le menu ne le liste que comme projet, et une session démarrée dedans travaille dans le projet, même si, sur la page de démarrage, c’était le dossier qui avait été choisi plutôt que le projet.

Le menu s’ouvre au-dessus ou au-dessous de la pastille, là où il y a le plus de place, et tient sans défilement : dans une petite fenêtre, il affiche moins de dossiers, puis moins de projets, et une ligne comme « 2 more » sous les projets ramène le reste.

Saisissez du texte dans le champ pour en trouver davantage :

- Un nom trouve les projets correspondants, ainsi que des dossiers parmi ceux que vous avez utilisés récemment, dans le dossier en cours et dans votre dossier personnel. Le dossier d’un projet, trouvé par son nom, s’affiche comme le projet.
- Un chemin (`~/code/`, ou `code/` depuis votre dossier personnel) liste les dossiers qui s’y trouvent, comme le fait **Parcourir**. La flèche au bout du champ remonte d’un dossier ; la croix, ou Échap, revient aux listes.
- ↑ ↓ et Entrée choisissent. Tab, ou la flèche au bout d’une ligne, liste les dossiers qu’elle contient.

Quand le dossier se trouve dans un dépôt git (et que vous n’avez pas choisi un nouveau dossier de tâche), le menu se termine par un interrupteur : **New worktree from main** (ou la branche actuellement extraite), « A new branch, in a copy of » le dépôt. Activé, il fait travailler la session dans une copie à elle sur une nouvelle branche ; la pastille indique « · new worktree ». Voir [Travailler dans un worktree](#work-in-a-worktree).

Selon l’agent, une session reçoit ou non un nouveau dossier de tâche par défaut : la plupart en démarrent un sauf si vous choisissez un dossier ; Développeur travaille dans le dossier que vous choisissez, et un agent propre à un projet dans ce projet.

### Choisir un agent

Dans **Options → Agent**, choisissez qui prend en charge la session.

- **Général** (tant que vous n’en choisissez pas un autre ; dans un projet qui a son propre agent, cet agent).
- **Chercheur**, **Rédacteur**, **Développeur**, **Tuteur**, **Planificateur**, **Analyste** ou **Créateur d’apps**.
- L’un des vôtres, sous **Les vôtres** (ceux qui fonctionnent partout, et ceux du projet choisi).

Survolez-en un pour lire ce qu’il fait et quels programme et modèle il utilise. En choisir un peut aussi fixer le programme, le modèle et les autorisations qu’il suggère (le modèle de son niveau, quand il en utilise un), et activer ses comptes connectés. **Créer ou modifier des agents** ouvre la [page des agents](/agents). Voir [Agents](/guide/agents).

### Options : effort, autorisations et plus encore

**Options** regroupe le reste. Sa pastille affiche « Options », ou nomme ce que vous avez réglé différemment de l’usage habituel, par exemple « Effort élevé · Plan · Plafond 5,00 $ ». Sur un ordinateur, son menu se termine par un rappel : Shift+Tab dans la zone de message change d’autorisations.

![Le menu Options de la page d’accueil avec Fonctionne avec, Agent, Effort, Autorisations et d’autres réglages](images/sessions-options.webp)

- **Effort** : l’intensité de réflexion du modèle.
  - **Par défaut** utilise le niveau propre au modèle, puis viennent les niveaux que le modèle propose : **Bas** (raisonnement rapide et léger), **Moyen** (équilibré), **Élevé** (raisonnement plus poussé), **Xhigh** (raisonnement très poussé), **Max** (raisonnement maximal), et sur certains modèles **Minimal**, **Aucun** ou **Ultra**.
  - Custom le propose pour un modèle de votre forfait Claude, ChatGPT ou Grok (les efforts que son programme indique pour lui), pour un [modèle OpenRouter](/guide/agents-models#effort-for-openrouter-models) qui raisonne (où **Par défaut** correspond à Moyen) et pour le [modèle d’un point d’accès](/guide/agents-models#other-openai-compatible-endpoints) qui raisonne (Bas, Moyen et Élevé, ou les niveaux que vous avez définis pour lui).
  - Les autres agents ACP le proposent lorsqu’ils indiquent des niveaux, et les modèles sans niveaux n’en ont pas.
- **Autorisations** : ce que l’agent peut faire sans vous demander d’abord. Chaque agent a ses propres modes ; voir [Ce que signifie chaque mode d’autorisation](#what-each-permissions-mode-means).
  - Shift+Tab dans la zone de message passe au suivant.
  - Le changement s’applique immédiatement (les cartes d’approbation ouvertes peuvent alors aller de l’avant si le nouveau mode les autorise) et met aussi à jour les sous-agents Hydor, actuels et futurs, de la session.
- **Compte** : seulement quand l’agent a au moins deux comptes au choix (Claude Code, Codex ou Grok Build, avec un autre ajouté dans [Paramètres → Agents → Comptes](/settings?s=accounts&find=Accounts)).
  - **Automatique** (« Celui qui a le plus d’utilisation restante »), la première ligne et le choix par défaut, démarre la session sur un compte connecté qui a encore de l’utilisation, en commençant par le moins utilisé.
  - Choisissez plutôt un compte, et les nouvelles sessions démarrent dessus tant qu’il peut les accueillir ; chacun a une ligne indiquant quelle part est utilisée.
  - **Gérer les comptes** ouvre les Paramètres.
- **Confidentielle**, un interrupteur avec un cadenas (« Uniquement des modèles sur cet ordinateur. Rien n’en sort. ») : pour un article que vous relisez, des données de patients ou le code d’un client. **Fonctionne avec** devient **Custom** et **Modèle** devient le meilleur modèle installé ici. Voir [Garder une session confidentielle](#keep-a-session-confidential).
- **Mémoire** : seulement tant que la mémoire est activée dans les Paramètres. **Activé** utilise et enrichit ce dont les agents se souviennent ; **Désactivée pour cette session** repart de zéro et ne garde rien de la session. Voir [Mémoire](/guide/memory).
- **Plafond de dépenses** : le maximum que cette session peut dépenser, aux tarifs de l’API.
  - Saisissez un montant et appuyez sur **Fixer**, ou choisissez 1 $, 5 $, 10 $ ou 25 $ ; **Aucun plafond** le supprime.
  - La session s’arrête au plafond tant que vous ne le relevez pas, et vous interroge en chemin, à 50 % et 80 % du plafond, sauf si vous modifiez cela. Voir [Utilisation, limites et coûts](/guide/usage#cap-what-a-session-spends).
- **Règles** : combien de règles s’appliquent à la session (« 2 règles », ou **Aucun**), et si cet agent ne peut pas en appliquer certaines ici. Cela ouvre les règles de la session, où vous ajoutez les vôtres et testez une étape. Voir [Règles : ce que les agents peuvent faire](#rules-what-agents-may-do).
- **Essaim** : **Désactivé**, **Essaim** ou **Campagne**.
  - **Essaim** : un agent principal découpe la tâche en angles d’attaque et démarre un membre pour chacun, avec autant de membres simultanés que le permet **Taille de l’essaim** ([Paramètres → Capacités → Sous-agents](/settings?s=children&find=Swarm%20size)). Les membres partagent leurs découvertes sur un tableau de bord et s’envoient des messages. Pour les problèmes difficiles ; cela coûte plusieurs fois ce que coûte un seul agent.
  - **Campagne** (« Un grand changement en plusieurs parties, chacune dans un worktree ») : l’agent principal découpe un grand changement en parties, les membres en réalisent chacun une sur leur propre branche avec ses tests, et l’agent principal les fusionne. Le dossier doit être un dépôt Git (voir [Campagnes](/guide/engineering#campaigns-a-big-change-in-many-parts)).
- **Recherche** : **Désactivé**, ou **Recherche approfondie** : l’agent planifie les recherches, envoie des chercheurs sur chaque partie, vérifie les affirmations clés auprès de deux sources et remet un rapport avec citations.
  - Réglez **Chercheurs à la fois** (1 à 8), **Tours** (1 à 5), **Total des recherches** (10 à 500) et **Le rapport** (**Page** ou **Word**).
- **But** : **Désactivé** (« L’agent travaille jusqu’à ce qu’il estime avoir terminé »), ou **Jusqu’à la fin** (« Il travaille tour après tour jusqu’à ce que les vérifications que vous acceptez soient respectées ») ; la pastille Options affiche alors « Mode objectif ».
  - Votre premier message est l’objectif, l’agent détermine d’abord comment le vérifier et vous le montre, et rien ne démarre avant votre accord.
  - Sous **Fréquence des questions**, choisissez à quelle fréquence il vous demande dans quelle direction aller.
  - Cela fonctionne avec tous les agents, coûte beaucoup de tours et s’arrête aux limites que vous acceptez (tours, argent, temps). Voir [Objectifs](/guide/goals).
- **Arène** : **Désactivé**, ou **Comparer des modèles** : le même message part aussi vers un ou deux autres modèles que vous cochez (un champ **Trouver un modèle** aide dans une longue liste), chacun dans sa propre session dans le même dossier.
  - Vous comparez les réponses et gardez la meilleure ; les autres sont archivées.
  - Dans un dépôt Git, activez **Nouveau worktree** dans le menu du dossier pour que chaque modèle travaille sur sa propre copie.

Certaines options s’excluent mutuellement :

- Un essaim (ou une campagne) et la recherche approfondie dirigent tous deux des sous-agents Hydor ; activer l’un désactive donc l’autre.
- **But** va avec un essaim (son agent principal porte l’objectif : [Un objectif pour un essaim](/guide/goals#a-goal-for-a-swarm)) mais pas avec une campagne, la recherche approfondie ou l’arène. Activer **But** désactive ces dernières, en activer une désactive l’objectif, et une session qui dirige l’une d’elles ne peut pas avoir d’objectif (son menu n’a pas **Définir un objectif**).
- **Confidentielle** désactive l’essaim, la recherche approfondie et l’arène, et en activer un désactive Confidentielle (un objectif peut s’exécuter dans une session confidentielle).

L’essaim, la recherche approfondie, l’arène et un objectif ne sont pas conservés pour la session suivante, car ils coûtent plus cher ; les valeurs de recherche et les modèles d’arène que vous avez choisis sont conservés dans ce navigateur pour quand vous les réactiverez. Voir [Recherche approfondie, seconds avis et plusieurs agents](/guide/research).

### Ce que signifie chaque mode d’autorisation

Chaque programme a ses propres modes. Choisissez-en un sous **Options → Autorisations**, ou passez au suivant avec Shift+Tab.

**Claude Code**

| Mode | Ce que l’agent peut faire |
| --- | --- |
| Demander (son mode par défaut) | Demande avant les modifications et les commandes que ses paramètres n’autorisent pas |
| Accepter les modifications | Modifie les fichiers librement, demande avant les autres commandes |
| Automatique | Une vérification de sécurité approuve les actions courantes et vous interroge sur celles qui sont risquées |
| Plan | Lit et planifie seulement, puis propose un plan que vous approuvez |
| Contourner | Ne demande jamais (accès complet) |

**Codex**

| Mode | Ce que l’agent peut faire |
| --- | --- |
| Plan | Discute et planifie d’abord ; peut vous poser des questions de précision |
| Lecture seule | Lit les fichiers et répond ; demande avant de modifier quoi que ce soit |
| Automatique (son mode par défaut) | Modifie les fichiers et exécute des commandes dans son dossier ; demande pour aller au-delà |
| Relecture automatique | Comme Automatique, mais un agent relecteur répond à ses demandes d’approbation |
| Accès complet | Pas de bac à sable et pas d’approbations |

Dans Docker, le bac à sable propre à Codex ne peut pas démarrer ; **Accès complet** y est donc le mode par défaut et le menu en donne la raison.

**Custom**

| Mode | Ce que l’agent peut faire |
| --- | --- |
| Demander (son mode par défaut) | Demande avant de modifier des fichiers et avant d’exécuter des commandes ; l’exploration se fait librement |
| Accepter les modifications | Modifie librement les fichiers du dossier, demande avant d’exécuter des commandes |
| Automatique | Les étapes courantes avancent ; une vérification rapide vous interroge sur celles qui sont risquées |
| Accès complet | Exécute des outils et des commandes sans demande d’approbation ni bac à sable de commandes, avec les autorisations de votre compte sur l’ordinateur |
| Plan | Lit et planifie seulement : aucune modification, aucune commande |

Hors Accès complet, Custom vous demande avant les commandes risquées. En mode Demander, Accepter les modifications et Plan, il demande aussi avant de lire ou de modifier des fichiers situés hors du dossier, ou des fichiers qui contiennent des clés ou des mots de passe ; en mode Automatique, la vérification rapide en juge d’abord. Voir [Custom, l’agent propre à l’app](/guide/custom).

**Antigravity CLI**

| Mode | Ce que l’agent peut faire |
| --- | --- |
| Demander (son mode par défaut) | Demande avant les modifications et les commandes, et avant de lire hors du dossier, comme l’indiquent ses propres paramètres |
| Accepter les modifications | Modifie librement les fichiers du dossier, demande avant d’exécuter des commandes |
| Automatique | Les étapes courantes avancent ; une vérification rapide vous interroge sur celles qui sont risquées |
| Plan | Planifie d’abord et attend votre feu vert |
| Contourner | Ne demande jamais (accès complet) |

**Grok Build** a les mêmes modes **Demander**, **Accepter les modifications** et **Contourner**. Il planifie de lui-même lorsqu’il en voit le besoin ; il n’y a donc pas de **Plan** à choisir, et il n’a pas de mode **Automatique**.

**Les autres agents ACP** proposent leurs propres modes, listés une fois que l’agent a été exécuté.

Quelques points valent pour tous les programmes :

- **Changer de mode** : vous pouvez changer à tout moment, y compris au milieu d’un tour. **Contourner** laisse avancer une étape qui attend sur une carte, et avec tout autre mode la suivante redemande.
- **Contourner dans Antigravity CLI et Grok Build** : aucun des deux programmes ne propose aux autres apps un mode qui ne demande jamais ; en **Contourner**, Hydor répond donc lui-même à leurs demandes, chacune par oui. Une question qui vous est destinée s’affiche toujours.
- **Automatique hors Custom** : c’est celui d’Antigravity CLI quand il en propose un (il faut pour cela que son bac à sable de terminal puisse s’exécuter sur cet ordinateur). Ailleurs, c’est celui d’Hydor : il suit [les règles et la vérification rapide de l’Automatique de Custom](/guide/custom#auto-mode), et ce qu’il bloquerait d’emblée devient une carte pour vous.

### Garder une session confidentielle

Certains travaux ne doivent pas quitter votre ordinateur : un article qu’on vous a envoyé à relire (la plupart des conférences et revues interdisent de confier une soumission à une IA en ligne), des dossiers de patients ou de clients, ou le code d’une entreprise sur lequel vous travaillez sous accord. Une session confidentielle s’exécute sur un modèle présent sur cet ordinateur, et rien n’en est envoyé nulle part.

1. Sur la page de démarrage, ouvrez **Options** et activez **Confidentielle** (« Uniquement des modèles sur cet ordinateur. Rien n’en sort. »). Sa pastille affiche alors « Confidentielle ».
2. **Fonctionne avec** devient **Custom** et **Modèle** devient le meilleur modèle installé ici ; tant que l’option est activée, leurs menus ne proposent que ceux-là. S’il n’y en a pas encore, il l’indique : [Paramètres → Agents → Modèles](/settings?s=models) installe en un clic ceux qui sont suggérés pour cet ordinateur.
3. Écrivez ce que vous voulez, joignez l’article ou choisissez son dossier, puis appuyez sur Entrée. Par exemple : « Relis la soumission jointe comme un relecteur de NeurIPS : résumé, points forts, points faibles, questions aux auteurs et une note. »

Les modèles sur cet ordinateur sont ceux d’Ollama et de vLLM installés ici, ainsi que les points d’accès dont l’adresse est cet ordinateur ou votre réseau privé : `localhost`, `127.0.0.1`, `::1`, `10.…`, `192.168.…`, `172.16.…` à `172.31.…`, ou un nom se terminant par `.local` (voir [Connecter Ollama, vLLM ou un autre point d’accès](/guide/agents-models#connect-ollama-vllm-or-another-endpoint)). Les modèles cloud d’Ollama, dont le nom se termine par « cloud », s’exécutent sur ollama.com et ne comptent pas. La page de démarrage garde l’interrupteur activé pour vos prochaines sessions jusqu’à ce que vous le désactiviez.

Une session confidentielle a un cadenas à côté de son titre, dans son en-tête et dans la barre latérale, et sa zone de message a une bordure verte discrète ; une ligne au-dessus de la zone explique ce que cela signifie jusqu’à ce que vous la fermiez. Cliquez sur le cadenas pour voir ce qui est activé et désactivé.

- **Désactivé** :
  - la recherche web et les pages web, le navigateur et votre écran ;
  - les apps connectées et vos clés, les apps, la publication et les tâches planifiées ;
  - la création, la recherche ou la modification d’images, de dessins, de graphiques, de vidéos ou de sons ;
  - les modèles ailleurs (recherche approfondie, essaim et arène ; un [second avis](/guide/research) ne vient que d’un modèle d’un autre éditeur présent sur cet ordinateur) ;
  - le passage de la conversation à un autre agent, et l’enregistrement de quoi que ce soit dans la mémoire ;
  - l’export d’une page sous forme de fichier (exportez-la vous-même depuis la page).
- **Commandes sans réseau** : les commandes de l’agent s’exécutent coupées du réseau, dans tous les modes d’autorisation, de sorte que rien ne peut être téléchargé, installé depuis Internet, poussé ou envoyé.
  - Lorsque le système refuse de créer une connexion réseau, le résultat de la commande rappelle aussi à l’agent que cette session n’a pas accès au réseau.
  - Là où c’est impossible (Windows, certains conteneurs), chaque commande vous demande d’abord, quel que soit le mode, et la note du cadenas le précise.
  - Sous Linux, les commandes isolées du réseau ne peuvent pas non plus se connecter à des sockets Unix locaux susceptibles de transmettre des requêtes par un autre programme. Les canaux privés entre la commande et ses processus enfants restent disponibles. Les droits sur les fichiers du mode choisi restent applicables : couper le réseau n’empêche pas un autre programme de réagir aux fichiers que la commande peut écrire.
- **Toujours activé** :
  - les fichiers du dossier, et les documents (lus sur cet ordinateur) ;
  - les pages, images et fichiers que vous avez gardés, et la recherche dans les [conversations d’IA que vous conservez](/guide/web#ai-chat-sites) ;
  - les captures d’écran qu’il vous montre à partir de fichiers, et les connaissances partagées ;
  - vos notes de mémoire et votre profil (lus, jamais enrichis) ;
  - les sous-agents Hydor, eux aussi confidentiels ;
  - les UI de réponse (sans images ni cartes provenant du web).
- **Rien n’est envoyé à son sujet** :
  - son titre vient du modèle d’appoint lorsqu’il s’exécute sur cet ordinateur, sinon des premiers mots de votre message ;
  - les notifications indiquent seulement « Une session confidentielle » et si elle est terminée, a besoin de vous ou a échoué ;
  - il n’y a ni lien en lecture seule, ni pull request depuis son menu, ni automatisation ou app créée à partir d’elle ;
  - les agents d’autres sessions et les agents ailleurs ne peuvent pas la lire ;
  - ses réponses n’affichent aucune image venant du web, et les pages qu’elle montre ne chargent rien de nulle part (un graphique qui a besoin d’une bibliothèque du web ne s’affichera donc pas) ;
  - la dictée ne fonctionne qu’avec la reconnaissance vocale sur cet ordinateur ([Paramètres → Capacités → Voix](/settings?s=voice)), et les réponses ne sont lues à voix haute qu’avec une voix présente sur votre appareil.
- **Elle reste confidentielle** : les bifurcations et **Modifier à partir d’ici** sont eux aussi confidentiels, et l’option ne peut pas être désactivée, de sorte que ce qui a été dit reste où il est. Pour un travail qui peut quitter l’ordinateur, démarrez une nouvelle session.

Ce qu’elle ne peut pas promettre : Hydor vérifie où se trouve le serveur d’un modèle, pas ce que fait ce serveur ; un point d’accès que vous configurez sur votre réseau et qui transmet les requêtes à un service en ligne est donc bel et bien en ligne.

Ce que vous copiez hors de la session, ou ouvrez ou envoyez vous-même depuis ailleurs (un lien dans une réponse, une page qu’elle a créée ouverte depuis les fichiers du projet, un push depuis la page Git), c’est à vous d’y veiller. Il en va de même pour ce que vous en lisez sur un autre appareil : les pages de l’app y parviennent comme toujours (par votre tunnel, si vous en utilisez un).

### Joindre des fichiers, désigner des fichiers, utiliser des commandes

- Choisissez **Joindre des fichiers** dans le menu **+**, à gauche de la zone de message. Si la capture d’écran est indisponible, le bouton de pièce jointe ouvre directement le sélecteur de fichiers. Vous pouvez aussi déposer ou coller des fichiers dans la zone.
  - Un message peut contenir jusqu’à 25 Mo de fichiers.
  - Les images (PNG, JPEG, GIF, WebP) sont envoyées au modèle en tant qu’images, jusqu’à 8 par message ; les autres fichiers (jusqu’à 20) sont enregistrés sur cet ordinateur et listés à la fin de votre message, afin que l’agent les ouvre.
  - Retirez-en un avec son × avant l’envoi.
  - Les fichiers joints restent dans la zone jusqu’à leur envoi, même si vous passez à une autre page (recharger la page les efface).
- **Joindre une capture d’écran** se trouve dans le menu **+** lorsque la capture est disponible. Choisissez un écran, une fenêtre ou un onglet quand le navigateur vous le demande.
- **@** : saisissez @ et une partie du nom d’un fichier pour lister les fichiers correspondants du dossier ; ↑ ↓ pour vous déplacer, Entrée ou Tab pour l’insérer, Échap pour fermer.
- **/** : tout au début du message, / liste les commandes et les compétences de l’agent (celles de Claude Code), avec ce que fait chacune.
- **&** : saisissez & et une partie du titre d’une session pour adresser aussi le message à d’autres sessions ; voir [Adresser d’autres sessions avec &](#address-other-sessions-with-).
- Le microphone (dicter votre message) et le casque (mode vocal mains libres) se trouvent près du bouton d’envoi lorsque votre navigateur ou cet ordinateur peut reconnaître la voix. Voir [Documents, images, vidéos et voix](/guide/documents-voice).

### Ce dont la page de démarrage se souvient

La page de démarrage conserve ses choix pour chaque endroit où vous travaillez : chaque projet, chaque dossier et **Nouveau dossier de tâche**, sur tous vos appareils.

- Un endroit conserve son choix de **Fonctionne avec** (le programme) et le **Modèle** de chaque programme.
- Sous **Options**, il conserve son **Effort** et ses **Autorisations**, la **Mémoire**, le **Plafond de dépenses**, **Confidentielle** et l’interrupteur **Nouveau worktree**. Il conserve aussi l’**Agent**.
- Le compte (**Options → Compte**) n’est pas conservé par endroit : il reste sur **Automatique**, ou sur celui que vous avez choisi, partout.
- Choisir un programme dans un endroit rétablit ce que vous y avez utilisé en dernier avec lui.

Quand les choix d’un endroit sont conservés et utilisés :

- Un endroit conserve ses choix dès que vous en modifiez un ou que vous y démarrez une session ; se contenter de regarder un endroit ne conserve rien.
- Choisissez un endroit dans la pastille **Dossier** (un projet, un dossier ou **Nouveau dossier de tâche**) et la zone s’ouvre avec les choix de cet endroit, tandis que ce que vous avez écrit et joint y reste.
- Démarrer depuis un projet (**Nouvelle session** sur sa carte ou sa page, ou le projet dans la barre latérale) ouvre la page de démarrage avec les choix de ce projet, et **Nouvelle session dans ce dossier** sur un dossier (dans Fichiers ou la barre latérale) l’ouvre avec les choix de ce dossier.
- La page s’ouvre dans l’endroit que vous avez choisi en dernier.

Un endroit où vous n’avez encore rien choisi ni démarré s’ouvre avec les valeurs par défaut :

- L’agent est **Général**, ou l’agent propre au projet lorsque le projet en a un (et ce que cet agent suggère s’applique, comme lorsque vous le choisissez : son programme, le modèle de son niveau et ses autorisations).
- Le **Modèle** est **Automatique** là où il est proposé, sinon c’est celui par défaut du programme.
- **Effort** et **Autorisations** sont ceux habituels du programme.
- La mémoire est activée, il n’y a pas de plafond de dépenses, et **Confidentielle** et **Nouveau worktree** sont désactivés.
- **Fonctionne avec** reste sur le programme que vous avez utilisé en dernier (la première fois : Claude Code si vous y êtes connecté, sinon Codex, sinon Custom).

L’endroit que vous aviez choisi en dernier avant l’ajout de cette fonctionnalité conserve les choix que vous aviez.

Un lien vers la page de démarrage peut la pré-remplir, par exemple `/?prompt=Summarize%20my%20notes&agent=codex`. Il ne fait que remplir la zone et les choix ; il ne démarre jamais rien tout seul. Les caractères invisibles sont retirés d’un message provenant d’un lien, avec un avertissement. Vous pouvez ajouter :

- `model=`
- `cwd=` (le chemin d’un dossier)
- `assistant=` (l’identifiant d’un agent, comme `app-builder`, qui choisit aussi le programme, le modèle et les autorisations qu’il suggère, sauf si le lien nomme un programme ou un modèle)
- `confidential=1` (**Confidentielle** activé)

Ce que vous écrivez dans la zone y reste lorsque vous allez sur d’autres pages :

- le message et les fichiers que vous joignez ;
- les options propres à cette tâche (**Essaim**, **Recherche approfondie**, **Arène**, **Consignes** pour cette session) ;
- le dossier dans lequel un lien ou **New agent session here** l’a ouverte.

La zone se vide au démarrage de la session : pendant que l’agent se met en route, la flèche sur **Début** continue de monter ; puis la page de démarrage devient la session, la zone descendant à sa place en bas et ce que vous avez écrit remontant comme votre premier message. Le message et ces options sont conservés dans ce navigateur, ils sont donc toujours là après un rechargement ; les fichiers joints, non.

## Suivre le travail dans une session

Sélectionnez une session dans la barre latérale pour ouvrir la conversation. Sur téléphone, ouvrez d’abord **Menu**. Vous pouvez changer de session pendant qu’un agent travaille. Chaque conversation conserve son propre brouillon.

Pour retrouver une session, développez son projet dans la barre latérale ou choisissez **Filtrer et regrouper les sessions**. Pour répondre aux demandes de plusieurs sessions, ouvrez la **Boîte de réception**.

### L’en-tête

L’en-tête affiche l’icône, le titre, le statut et le dossier de la session. Il indique aussi le nom du programme qui exécute la session, par exemple Claude Code ou Codex.

![L’en-tête d’une session terminée : son statut avec les fichiers modifiés, le dossier, la branche et le modèle, Reprendre, Détails avec ses lignes ajoutées et supprimées, et le menu](images/sessions-header.webp)

- **L’icône de l’agent et le titre** (double-cliquez dessus pour renommer), et un cadenas pour une [session confidentielle](#keep-a-session-confidential).
- **Un statut** : **En cours**, **Votre intervention est requise**, **Prêt**, **Démarrage**, **Construction de la mémoire**, **Arrêt en cours**, ou « Open in VS Code » pour une session qui s’exécute ailleurs. Pointez-le pour savoir quoi faire ensuite.
  - **Prêt** apparaît une fois que l’agent a terminé son travail, y compris les commandes et les tâches en arrière-plan. La session reste active pendant la transmission des réponses des sous-agents et le traitement des messages en file d’attente. Les messages suspendus et les tâches sous **Serveurs** ne comptent pas.
  - Une fois que son agent ne tourne plus, le statut indique comment le travail s’est terminé.
  - **Terminé** : son dernier tour s’est achevé (avec « · 2 files made » ou « · 3 files changed » lorsqu’il a créé ou modifié des fichiers).
  - **Arrêtées** : vous l’avez arrêtée ou elle a été interrompue avant la fin.
  - **Échec** : elle s’est terminée par une erreur.
- **Le dossier** (cliquez dessus pour le parcourir dans Fichiers), un badge de pull request, le compte lorsqu’elle s’exécute avec un compte ajouté, et sur les écrans plus larges la branche git et le modèle.
- **Un seul bouton pour ce que vous pouvez faire maintenant** :
  - **Arrêter** pendant qu’un tour s’exécute.
  - **Reprendre** lorsque l’agent ne tourne pas (après **Arrêtées** ou **Échec** ; plus discret après **Terminé**, puisqu’un message dans la zone poursuit de toute façon la session).
  - **Continuer ici** pour une session Claude Code ouverte dans VS Code ou dans un terminal.
- **Détails** (affichant les lignes ajoutées et supprimées une fois des fichiers modifiés), qui ouvre [le panneau des détails](#the-details-panel-changes-commands-and-info).
- **Zoom** : tant que la conversation est [zoomée](#zoom-in-and-full-screen), **− 125 % +** avec le niveau atteint.
- **Le menu de la session** (⋯) : voir [Tout ce que contient le menu de la session](#everything-in-the-sessions-menu).

### Tours, étapes et réponses

La conversation se lit comme un chat. Chaque tour se compose de votre message, du travail de l’agent et de la réponse sur laquelle il s’est arrêté.

![Un tour terminé : votre message, le plan du travail de l’agent en quatre parties, sa réponse, et la pastille Fichiers modifiés ouverte sur les deux fichiers](images/sessions-turn.webp)

- **Votre message** s’affiche à droite, avec ses images et ses fichiers joints, dès que vous l’envoyez, avant même que l’agent l’ait reçu : l’agent apparaît au travail dessous, et la zone de message est libre pour le suivant.
  - S’il ne part pas (pas de connexion, plafond de dépenses atteint), il disparaît et retourne dans la zone de message, avec un avis qui en explique la raison.
  - Un message long se replie sur ses premières lignes ; **Afficher plus** le déplie.
- **Le travail** se range sous une ligne qui le résume : « A travaillé pendant 2 min 10 s · 3 commandes », « A réfléchi », « Arrêté après 40 s » ou « Échec après 5 s », avec le coût du tour à droite (« ≈ 0,12 $ »).
  - Cliquez sur le coût pour voir la [durée et le coût](/guide/sessions#a-turns-time-and-cost) du tour.
  - Avec un abonnement (Claude Code, Codex), c’est ce que coûteraient ses jetons au tarif de l’API, non ce que vous payez ; si aucun prix n’est connu pour le modèle, ce sont les jetons qui s’affichent à la place.
  - Pendant que le tour s’exécute, la ligne indique « En cours · 1 min 2 s » (ou « En attente de votre réponse ») et le plan du travail s’étoffe au fil de l’eau. Après des tours précédents, elle ajoute la durée totale de travail de la session, tous ses tours réunis : « En cours · 1 min 2 s (47 min) ».
  - Un tour terminé replie son travail ; cliquez sur la ligne pour le déplier.
- **Le plan du travail** : chaque courte note que l’agent écrit entre ses étapes (ce qu’il a trouvé, ce qu’il fait ensuite) ouvre une partie, et les étapes qu’il franchit ensuite s’y rangent.
  - Une partie terminée tient en une ligne avec une coche : la note en quelques mots (« Exécuter d’abord les tests de paiement pour voir ce qui échoue », « Appliquer d’abord la remise et n’arrondir qu’une fois »), le nombre d’étapes réalisées et les lignes modifiées. Cliquez dessus pour lire la note en entier et chaque étape.
  - La partie en cours affiche la note de l’agent en entier et, dessous, l’étape en cours, par exemple « Modification de total.ts · 4 s » ; cliquez sur cette ligne pour voir les étapes de la partie jusque-là.
  - Les étapes franchies avant la première note de l’agent forment une partie nommée d’après ce qu’elles ont fait (« 3 commandes exécutées, 2 fichiers lus »).
  - Un tour long montre ses dernières parties ; **Afficher 12 parties précédentes** affiche le reste.
- Les **étapes** sont nommées en mots simples : « Exécuter les tests », « Lecture de index.ts », « Recherche sur le web », avec la commande elle-même en caractères plus discrets. Cliquez sur l’une d’elles pour voir ce qu’elle a fait.
  Une commande qui vérifie le travail indique son résultat sur une ligne à part, lu dans ce qu’elle a affiché, sans coût en tokens : « 214 réussies » ou « 2 en échec · 212 réussis » pour des tests, « Aucune erreur » ou « 3 erreurs » pour une vérification de typage ou un linter, « Compilé » ou « Échec de la construction » pour une construction. Hydor lit la sortie du lanceur de tests de node, de `npm test` et `npm run check` d’Hydor, de vitest, jest, pytest, cargo, go, tsc, eslint, ruff, mypy, pyright, clippy, vite et webpack, et toute autre vérification d’après son code de sortie. Sur un téléphone, seul le premier chiffre s’affiche.
  - Claude Code exécute de lui-même une commande, ou toute autre étape qui modifie des choses. Les étapes propres à Hydor que l’agent a demandées après celle-ci dans le même message (recherches sur le web, lectures de pages…) attendent qu’elle se termine.
  - Une telle étape affiche discrètement **En attente** à la place de son chronomètre, jusqu’à son démarrage réel ; son chronomètre compte alors à partir de ce moment, et une étape terminée affiche le temps qu’elle a vraiment pris.
  - La ligne du plan pour l’étape en cours nomme l’étape réellement en cours d’exécution.
- Les **Pensées** s’affichent sous la forme « A réfléchi pendant 12 s » avec leur premier titre ; cliquez dessus pour les lire.
- **La réponse** est ce que l’agent a écrit après sa dernière étape. Les pages que l’agent a montrées l’accompagnent.
  - Pendant que l’agent travaille, une courte note écrite après sa dernière étape s’affiche dans le plan, comme la partie en cours ; si le tour s’arrête là, elle devient la réponse.
- **Ce qui n’a pas fonctionné** : quand un agent essaie de vous montrer quelque chose (des captures d’écran, des fichiers, une page, un document qu’il enregistre) et que cela échoue, il lit la raison de l’échec et réessaie le plus souvent.
  - La tentative est l’une de ses étapes, marquée en rouge, par exemple « Impossible d’afficher les captures d’écran » ; cliquez dessus pour voir ce qu’il a demandé et ce qui est revenu. Ce n’est que si le tour se termine sans que cela ait fonctionné que cette ligne s’affiche avec la réponse.
  - Un agent qui demande quelque chose à Hydor avec des mots un peu différents de ceux attendus est compris quand même : la plupart de ces cas n’échouent donc jamais.
- **Réponses entre les étapes** : ce que l’agent écrit entre ses étapes et qui se lit comme une réponse (sa réponse à un message que vous avez envoyé pendant qu’il travaillait, ou ce qu’il a trouvé avant de continuer, en plusieurs paragraphes, une liste ou un tableau) s’affiche aussi comme une réponse, à sa place, et n’est pas replié dans le travail.
  - Le travail d’avant et celui d’après se rangent chacun sous une ligne qui lui est propre, par exemple « A travaillé pendant 20 s · 2 commandes ».
- **Fichiers modifiés** : sous la réponse, une pastille indique combien de fichiers le tour a modifiés, avec les lignes ajoutées et supprimées.
  - Cliquez dessus pour la liste, puis sur un fichier pour voir son diff (s’il n’y a qu’un fichier, son diff s’ouvre aussitôt) ; **Ouvrir le fichier** l’ouvre.
  - Au-delà de cinq, les fichiers se replient derrière « Afficher 3 fichiers de plus ».
  - Les pastilles du commit et de la mémoire du tour se placent sur la même ligne, à côté, et chacune s’ouvre sous cette ligne.
- **Vérifications et git** : à côté, une pastille indique le résultat des vérifications du tour (tests, vérification de typage, lint, construction), en ne comptant que celles exécutées après sa dernière modification : **Vérifications réussies**, « 2 tests en échec », « 3 erreurs de typage », ou **Non relancé après la dernière modification** quand il a modifié des fichiers après sa dernière vérification.
  - Cliquez dessus pour aller à cette commande : le travail s’ouvre, ainsi que l’étape, sur celle qui a échoué en premier.
  - Sur le dernier tour de la session, une seconde pastille indique où en sont les changements dans git, d’après git à la fin du tour et uniquement pour les fichiers que le tour a modifiés (une autre session peut travailler dans le même dépôt) : **Non commité**, « 2 commits · non poussés », **Commit effectué** ou **Poussé**. Elle s’affiche quand la session se trouve dans un dépôt git et que le tour a modifié des fichiers ou fait un commit.
- **Pull requests, tickets et sessions en toutes lettres** : un lien vers une pull request ou un ticket sur GitHub ou Gitea, dans une réponse ou dans votre propre message, s’affiche sous la forme d’une petite pastille : l’icône et la couleur de l’état (ouverte, brouillon, fusionnée ou fermée), le titre, le numéro, et un point pour les vérifications (vert, rouge ou en cours). Elle ouvre la page sur son hôte. Un `#123` (ou `owner/repo#123` pour le même dépôt) dans une réponse ou dans votre message s’affiche de la même façon lorsque le dossier de la session est un dépôt git dont le dépôt distant se trouve sur l’un de vos comptes. Un lien vers une autre session de l’app (`/s/…`) s’affiche sous la forme d’une pastille avec le titre de cette session et un point qui pulse tant qu’elle travaille ; elle ouvre cette session ici.
  - Cela nécessite un compte pour ce serveur dans [Paramètres → Source control](/settings?s=scm) (ou la CLI GitHub connectée). L’app interroge elle-même l’hôte et conserve la réponse quelques minutes ; votre jeton n’atteint jamais le navigateur.
  - Les liens dont l’auteur a écrit le texte (`[the dark mode change](…)`) conservent ce texte, précédé de l’icône de l’état.
  - Sans compte, avec un serveur inconnu ou sans réponse, le lien ou le `#123` reste exactement tel qu’il a été écrit. Dans une [session confidentielle](#keep-a-session-confidential), aucune requête n’est envoyée à un hôte.
- **Documents créés** : sous la réponse, les documents que l’agent a créés ou modifiés pendant le tour (PDF, Word, Excel, PowerPoint, LaTeX, notebooks, Markdown et bien d’autres) s’affichent sous forme de cartes marquées **Nouveau** ou **Mise à jour**, qu’il vous les ait remis ou non.
  - Les noms de fichiers et les chemins dans la réponse sont des liens qui ouvrent le fichier dans une fenêtre au-dessus de la conversation ([Documents créés ou modifiés](/guide/documents-voice#documents-it-made-or-changed-and-file-names-in-its-reply)).
  - Sur un grand écran, quand le tour n’en a créé ou modifié qu’un seul, il s’ouvre aussi à côté de la conversation.
- **Commits** : quand l’agent a effectué des commits pendant le tour, une pastille sous la réponse l’indique : **Commit effectué** · le titre du commit, ou « 3 commits » avec les branches, et les lignes ajoutées et supprimées.
  - Cliquez dessus (s’il y en a plusieurs, puis sur un commit) pour lire le message en entier, son auteur et sa date, son hash (cliquez pour le copier) et chaque fichier modifié avec son diff.
  - **Ouvrir dans Git** l’ouvre dans le dépôt de la session sur la [page Git](/git).
  - Un commit que l’agent a modifié (amend) ou supprimé par un rebase au cours du même tour est écarté.

Autres éléments que vous pouvez voir dans une conversation :

- L’agent peut aussi tenir une liste de contrôle (**Plan** ou **À faire**, avec le nombre d’éléments terminés), qui se coche au fil du travail.
- Les notes de l’app suivent le tour dont elles parlent : ce que la mémoire a retenu, un deuxième avis, un plafond de dépenses atteint ou un point de contrôle franchi, un passage à un modèle moins coûteux, la carte des sous-agents lancés par un tour.
- Les messages d’autres sessions s’affichent sous la forme « De … », et la réponse d’un sous-agent (Hydor, Claude Code ou Codex) sous la forme « Réponse de … » (cliquez dessus pour la lire).
- L’exécution d’une tâche planifiée commence par une ligne qui nomme la tâche.

Se déplacer dans la conversation :

- Des lignes de jour (« Hier », « Aujourd’hui ») séparent les jours ; une conversation entièrement d’aujourd’hui n’en a pas.
- Les messages plus anciens se chargent quand vous remontez, ou avec **Afficher les messages précédents**.
- Les nouveaux messages et réponses arrivent à la fin de la conversation, sans espace vide dessous.
- Quand une réponse est assez longue pour remplir l’écran, la vue s’arrête sur sa première ligne et y reste pendant qu’elle s’allonge : vous lisez ainsi une longue réponse depuis le début ; une réponse courte se place simplement sous ce qui précède.
- Si vous remontez pendant que l’agent travaille, la vue reste où vous êtes. **Dernier** vous ramène à la fin, et s’affiche aussi quand une réponse se poursuit sous l’écran.

Sous chaque message :

- Sous chaque réponse terminée se trouvent **Copier le message**, **Dupliquer à partir de cette réponse** et **Lire à voix haute**. **Dupliquer à partir de cette réponse** fonctionne sur n’importe quelle réponse de Claude Code, et sur la dernière réponse d’un tour terminé pour Codex et Custom, puisque ceux-ci dupliquent un tour entier.
- Sous la dernière réponse d’un tour où l’agent a utilisé un outil ou montré une carte, **Refaire cela…** (les flèches qui tournent) fait refaire ce travail sans avoir à le redemander (pas dans une session confidentielle) :
  - **En faire une app** rédige une app à partir du tour, vos corrections en cours de route étant conservées dans sa tâche et ses cartes devenant sa réponse ([À partir d’une session réussie](/guide/apps#make-your-own-app)).
  - **L’exécuter toutes les…** ouvre une nouvelle [tâche planifiée](/guide/tasks) avec ce que vous avez demandé.
- Sous chacun de vos messages, **Copier le message**, **Modifier à partir d’ici** et l’heure d’envoi sont toujours affichés, pas seulement au survol.

### Durée et coût d’un tour

Le coût à droite de la ligne d’un tour terminé (« ≈ 0,12 $ », ou les jetons quand aucun prix n’est connu pour le modèle) ouvre **Durée et coût**, pour comprendre pourquoi un tour a été long ou coûteux.

![Le panneau Durée et coût d’un tour : une barre montrant où le temps est passé, les jetons lus, mis en cache et écrits, et le coût avec ce que le cache a permis d’économiser](images/sessions-cost.webp)

- **Durée** : une barre qui montre où le temps du tour est passé, chaque partie avec sa part et sa durée :
  - **Le modèle** (lecture de ce qu’on lui a donné, réflexion et rédaction) ;
  - **Commandes** ;
  - **Lecture et modification de fichiers** ;
  - **Le web** ;
  - **Autres étapes** (sous-agents, outils des apps connectées) ;
  - **En attente de votre réponse** (approbations, questions et formulaires, du moment où chaque carte est apparue jusqu’à votre réponse) ;
  - **Le reste** (démarrage, et temps entre les étapes).
  - Les étapes exécutées en parallèle ne comptent qu’une fois.
  - Sous la barre, « Première réponse ou étape après 3 s » indique la rapidité avec laquelle l’agent s’est mis au travail.
- **Jetons** :
  - **Lu à neuf** ;
  - **Écrit dans le cache** (lu à neuf et conservé par le fournisseur du modèle, afin que la requête suivante le lise à moindre coût) ;
  - **Lu depuis le cache**, avec sa part de tout ce qui a été lu ;
  - **Généré** (réponses, pensées et étapes).
- **Coût** : le coût du tour et, quand le prix du modèle est connu, celui de chaque type, avec « Le cache a permis d’économiser environ 0,80 $. »
  - Avec un abonnement (Claude Code et Codex, sauf si une session fonctionne sur crédit API), il indique « Aux tarifs de l’API : avec un abonnement, vous payez les frais de votre abonnement ».
  - Si aucun prix n’est connu pour le modèle, il indique que son coût n’est pas comptabilisé.

Les tours de Claude Code donnent le temps propre au modèle et la première réponse ; pour les autres agents, la part du modèle correspond à sa réflexion. Le coût et ce panneau s’affichent sur les grands écrans.

### Maths, diagrammes, figures et images dans les réponses

Les agents rédigent leurs réponses pour cette app, pas pour un terminal : une réponse peut donc contenir plus que du texte. Tous les agents savent le faire et utilisent ces éléments d’eux-mêmes quand ils rendent une réponse plus claire :

- **Mise en forme** : titres, listes, tableaux, gras et code, disposés pour se lire facilement.
  - Un bloc de code a **Retour à la ligne automatique** dans sa barre (à côté de **Plein écran** et **Copier**) : activé, ses longues lignes se coupent au bord au lieu de déborder sur le côté. Ce réglage est propre à chaque bloc et revient à son état initial au rechargement.
- **Maths** : des équations dessinées comme dans un manuel, au milieu d’une phrase ou isolées sur leur propre ligne, ainsi que des équations chimiques (2H₂ + O₂ → 2H₂O).
  - Les nombres entre deux signes dollar (`$1$`, `$0$`) sont aussi des maths ; les prix ordinaires comme 4,70 $ restent de l’argent.
- **Diagrammes** : organigrammes, diagrammes de séquence et d’états, chronologies, cartes mentales, diagrammes de Gantt et graphiques en secteurs, dessinés aux couleurs de l’app, claires ou sombres.
  - La barre au-dessus d’un diagramme a **Afficher le code** (ce que l’agent a écrit ; le même bouton réaffiche le diagramme), **Enregistrer en tant qu’image (SVG)**, **Plein écran** et un bouton qui copie son code.
  - Un diagramme qui ne peut pas être dessiné affiche son code, avec la raison.
- **Figures et petits outils** : un graphique, une figure annotée, une calculatrice, une simulation à curseurs ou un court quiz s’exécute dans la réponse, isolé de l’app et de vos fichiers, comme les pages que les agents affichent.
  - Il adopte l’apparence de l’app et s’agrandit pour s’ajuster (**Tout voir** ouvre un élément en hauteur).
  - Sa barre a **Afficher le code** (**L’afficher** revient en arrière), **Enregistrer en tant que fichier** et **Plein écran**.
  - Les choix sur lesquels vous cliquez sont envoyés dans votre zone de message.
  - Pendant que la réponse s’écrit, il se construit sur place (« Rédaction… » tant qu’il n’a rien à montrer), et il prend vie une fois complet.
- **Images** : des photos du web (un lieu, un produit, une plante, une œuvre d’art) et des images présentes sur cet ordinateur, ajustées à la réponse.
  - Cliquez sur une image pour la voir en grand ; **Modifier** l’ouvre alors dans l’éditeur d’images ([Modifier des images et des vidéos](/guide/library#edit-pictures-and-videos)).
  - Dans une session, choisissez **Annoter** pour dessiner sur l’image. **Ajouter au message** place une copie annotée et les notes dans le brouillon. Vérifiez-le avant de l’envoyer. L’original reste intact.
  - Plusieurs images à la suite s’affichent en grille, chacune avec sa description dessous : deux côte à côte, quatre en deux par deux, davantage à raison de trois par ligne (deux sur un téléphone). Cliquez sur n’importe quelle image d’une réponse et la visionneuse les contient toutes, avec des flèches pour passer de l’une à l’autre.
  - Les captures d’écran d’une app ou d’une page arrivent plutôt sous la forme d’une seule carte, que vous examinez à côté de la conversation ([Examiner les modifications d’un agent sur une app web](/guide/files-git#review-an-agents-changes-to-a-web-app)).
  - Les images du web passent par le serveur de cette app, de sorte que le site qui les héberge ne voit jamais votre navigateur. Une image qui ne peut pas être chargée s’affiche sous la forme d’un lien vers elle.

Pour obtenir du texte simple à la place, dites-le dans vos [Consignes des agents](/guide/guidelines) (« Réponds en texte simple, sans diagrammes ni images ») ou dans votre message. Vous pouvez aussi demander n’importe lequel de ces éléments avec des mots simples : « dessine les étapes sous forme d’organigramme », « montre-moi une image de cela », « donne-moi un curseur pour essayer d’autres valeurs ».

### UI de réponse : cartes, graphiques et cartes géographiques dans les réponses

Quand une partie d’une réponse est faite pour être regardée, comparée, choisie, suivie, essayée ou travaillée plutôt que lue, l’agent la présente dans l’une des UI de réponse de l’app : plus de 230 cartes, tableaux, graphiques, cartes géographiques, galeries, chronologies et petits outils prêts à l’emploi, remplis avec le contenu même de la réponse. La plupart des réponses de plus de quelques lignes comportent une telle partie : vous en verrez donc dans la plupart d’entre elles.

Quelques exemples de ce qui devient une carte :

- Des options à comparer deviennent un tableau où la meilleure valeur de chaque ligne est mise en évidence.
- Une recette devient une carte dont le nombre de portions ajuste les quantités.
- Une prévision météo devient les prochaines heures et les prochains jours.
- Des lieux deviennent une carte géographique avec des repères numérotés.
- Un quiz ou des exercices d’entraînement deviennent des questions auxquelles vous répondez directement.

Chacune se construit au fil de la réponse, dans l’apparence de l’app, claire ou sombre. Sur un téléphone, chacune s’adapte à l’écran étroit :

- Les noms et les libellés passent sur plusieurs lignes au lieu d’être coupés.
- Un tableau composé surtout de texte affiche chaque ligne comme un bloc distinct (**Trier par** les ordonne).
- Un grand tableau de nombres défile latéralement, sa première colonne restant visible.
- Toucher un graphique affiche les valeurs que l’on voit en le survolant sur un ordinateur.

Ce que vous pouvez faire avec elles, et comment elles fonctionnent :

- **Ce que vous pouvez faire dans l’une d’elles** : trier et filtrer un tableau, passer un graphique à ses chiffres, cocher une liste de contrôle, lancer les minuteurs d’une recette, retourner des cartes mémoire, associer des paires ou compléter des textes à trous, répondre aux questions d’un assistant de dépannage, faire tourner une roue pour qu’elle choisisse à votre place, déplacer les curseurs d’une calculatrice ou d’un tracé de fonction, lire une vidéo.
  - Ce que vous cochez ou répondez est toujours là quand vous revenez à la conversation sur cet appareil (les réponses aux exercices aussi).
  - Un bouton qui dit **Envoyer** (**Envoyer mon choix**, **Envoyer mon score**, **Envoyer mon résultat**, **L’envoyer** et similaires) envoie aussitôt ce qu’il désigne comme votre message suivant, comme si vous l’aviez tapé et appuyé sur Entrée : l’option que vous avez choisie, votre score au quiz, l’endroit où la roue s’est arrêtée. **Envoyé** à côté indique que c’est parti.
  - Ce que vous êtes en train d’écrire reste dans la zone de message ; quand la session ne peut pas recevoir de message à cet instant (un autre est encore en cours), les mots vont dans la zone de message, pour que vous les envoyiez.
  - Certaines vont plus loin :
    - Les **Exercices d’entraînement** auxquels vous répondez avec vos propres mots ou chiffres sont vérifiés sur-le-champ (un nombre avec une marge de tolérance, des mots sans tenir compte des majuscules ; une bonne réponse dont la seule erreur est un accent le signale).
      - **Afficher un indice** donne les indices un par un ; la solution détaillée s’affiche après un essai, ou une fois tous les indices affichés.
      - Vous obtenez un score, et **Envoyer mes résultats** l’envoie à l’agent.
      - Votre réponse à une question ouverte part avec **Envoyer pour vérification**, pour que l’agent la vérifie.
    - **Du code que vous pouvez exécuter et modifier** : un bac à sable exécute sur place du JavaScript, du Python ou une petite page web, isolé de l’app, avec sa sortie (et les graphiques de Python) en dessous.
      - **Exécuter**, **Réinitialiser**, **Copier** et **Envoyer mon code** (il part chez l’agent pour qu’il le regarde) s’y trouvent, et il peut proposer des tâches à essayer.
      - Python est chargé depuis le web la première fois, il ne s’exécute donc pas dans une [session confidentielle](/guide/sessions#keep-a-session-confidential).
    - **Une visite guidée de code** explique du code comme une visite guidée : des étapes numérotées à côté du code, chacune mettant en lumière les lignes qu’elle explique pendant que le reste s’estompe.
      - Parcourez-les avec les flèches (ou les touches **←** et **→**), ou touchez une ligne pour ouvrir l’étape qui l’explique.
      - **Poser une question sur cette étape** place une question à ce sujet dans votre zone de message.
    - **Un programme exécuté pas à pas** montre où en est un programme à chaque étape : la ligne en cours, ses variables (ce qui vient de changer est signalé), les appels en cours et ce qu’il a affiché jusque-là.
      - Avancez et reculez, faites glisser le curseur ou appuyez sur lecture.
      - Quand il vous demande de prédire d’abord la sortie, tapez votre hypothèse et appuyez sur **Vérifier**.
      - **Poser une question sur cette étape** fonctionne ici aussi.
    - **Un graphe de réseau** montre comment les choses sont reliées (une carte conceptuelle, les personnages d’un roman, ce qui dépend de quoi) : touchez un nœud pour mettre ses liens en évidence et lire sa note, faites glisser les nœuds, consultez la légende, ou passez à la vue **Liste**.
    - Un **Texte annoté** marque des passages dans un texte : touchez-en un pour lire sa note (une correction, un commentaire, un sens) et la modification qu’elle suggère, ou **Poser une question à ce sujet**. Filtrez les notes par type, passez de **Original** à **Corrigé** et utilisez **Copier le texte corrigé**, ou écoutez le texte.
    - **Une vérification des faits** passe les affirmations en revue une par une, chacune avec son verdict, sa raison, le degré de certitude de l’agent et les éléments pour et contre, avec les sources. Le décompte des verdicts en haut filtre les affirmations quand vous le touchez.
    - Les **Suivis** sont de deux à cinq boutons proposant les questions ou étapes suivantes à la fin d’une réponse : touchez-en un pour l’envoyer comme votre message suivant quand votre zone de message est vide, ou pour l’ajouter à ce que vous écrivez. Un bouton déjà utilisé reçoit une coche.
    - **Des listes que vous réorganisez et renvoyez** : déplacez des éléments entre les niveaux d’une liste par niveaux, choisissez l’un des deux à la fois jusqu’à trouver votre favori, changez l’impact ou l’effort d’une idée et regardez les priorités se retrier, ou mettez des étoiles aux idées d’un tableau de brainstorming.
      - **Envoyer ma liste par niveaux**, **Envoyer mon classement**, **Envoyer mes priorités** et **Développer ces idées** envoient le résultat à l’agent.
    - **Des cartes que vous réutilisez** : cochez au fur et à mesure les médicaments du jour, une liste de bagages ou une liste de courses, tenez le score tour après tour, ou marquez une tâche d’entretien comme **Fait aujourd’hui**. Ce que vous cochez ou ajoutez reste sur cet appareil quand vous revenez.
    - **Des chiffres calculés par la carte** : le remboursement d’une dette, un plan de retraite, des offres d’emploi, une fiche de paie, une allure de course, des heures de sommeil, une taille d’échantillon, les grossissements d’un télescope, un rapport de contraste ou une table de vérité sont calculés dans la carte elle-même à partir de ce que vous modifiez, de sorte que les chiffres restent justes quoi que l’agent ait écrit.
- **Images** : une entrée sans image, ou dont l’image ne peut pas se charger, s’affiche sans elle, son texte prenant la place, afin qu’il ne reste aucune case vide.
- **Liens** : tout ce qu’une réponse nomme et que vous pourriez vouloir ouvrir (un lieu, un produit, un article, un livre, un film, un événement, une page) renvoie vers sa propre page, dans les mots de l’agent comme dans ses cartes, pour que vous n’ayez jamais à le rechercher à nouveau.
  - Dans une carte, un nom avec lien est souligné et suivi d’un petit ↗, pour que vous voyiez que c’est un lien, y compris sur un téléphone : touchez-le ou cliquez dessus pour ouvrir la page dans un nouvel onglet (sur une carte où vous faites un choix, il ouvre la page sans sélectionner l’option).
  - L’adresse d’un lieu l’ouvre dans Google Maps, et un tableau peut transformer une colonne de noms en liens.
- **Chiffres issus d’une feuille de calcul ou d’un fichier** : un tableau, un graphique, des chiffres clés, un classement, un histogramme ou des valeurs sur une carte géographique peuvent lire leurs chiffres dans l’une de vos feuilles de calcul (voir [Feuilles de calcul](/guide/library#spreadsheets)), ou dans un fichier CSV, TSV, JSON ou JSONL du dossier de la conversation ou de celui de son projet, au lieu de les contenir.
  - Les agents le font quand les chiffres se trouvent là, quand il y a plus de quelques dizaines de lignes, ou pour une carte que vous voudrez peut-être garder : la carte additionne, compte, regroupe, filtre et trie elle-même, sans que rien soit retapé.
  - Elle affiche les derniers chiffres à chaque affichage (les lignes ajoutées plus tard aussi, sauf si elle nomme une plage de cellules fixe).
  - Une ligne en dessous indique d’où ils viennent (**Données de** *Shop numbers · Sales*, un lien qui ouvre la feuille de calcul ou le fichier), quand ils ont été lus et, quand elle n’en montre qu’une partie, combien (« 1 000 sur 12 400 affichées »). **Relire** les lit à nouveau, et quand vous enregistrez la feuille de calcul, la carte se redessine d’elle-même.
  - Si la feuille de calcul, son onglet, une colonne ou le fichier n’existe plus, la carte le dit en termes simples, avec **Réessayer**.
  - Une carte ne lit que les fichiers des dossiers de sa conversation, pas ailleurs sur votre ordinateur, jusqu’à 50 Mo (20 Mo pour un fichier JSON) et leurs 1 000 000 premières lignes.
  - Une feuille de calcul créée dans une [session confidentielle](/guide/sessions#keep-a-session-confidential) n’est lue que par les cartes de cette session.
- **Données écrites autrement** : un agent écrit parfois les données d’une carte sous une autre forme que celle qu’elle attend, par exemple les lignes d’un tableau sous forme de simples listes, ou les points forts et faibles de chaque option sous l’option au lieu de les mettre en lignes.
  - La carte l’affiche quand même : l’app place chaque élément là où la carte a une place pour lui, et affiche les données dont elle ne peut faire aucune carte sous forme de simples libellés et valeurs, de sorte que rien de la réponse ne se perd.
  - L’agent en est informé avec votre message suivant, pour que la carte suivante soit correcte dès le départ.
- **Au survol** (ou quand vous l’atteignez au clavier), une petite barre en haut à droite :
  - **Afficher les données** montre ce que l’agent a écrit (pour une carte qui lit une feuille de calcul ou un fichier, d’où elle lit et ce qu’elle en montre ; **L’afficher** revient en arrière).
  - **Copier en tant que texte** le copie en texte brut.
  - **Plein écran** montre la carte seule par-dessus la page, aussi large que votre fenêtre (sur un téléphone, tout l’écran), avec défilement quand elle est haute ; **Esc**, **Fermer** ou un clic à côté vous ramène.
  - Sous **Plus** (…) : **Épingler à un tableau de bord** garde une copie de la carte sur l’un de vos tableaux de bord, un que vous choisissez ou un **Nouveau tableau de bord…** que vous nommez à cet endroit, pour la retrouver à côté d’autres cartes (voir [Tableaux de bord](/guide/library#boards)).
  - Toujours sous **Plus** : **Enregistrer en tant qu’image** enregistre un PNG de la carte tel qu’elle apparaît, dans le thème que vous voyez et à deux fois sa taille pour rester net, nommé d’après son titre.
  - **Copier en tant qu’image** place la même image dans le presse-papiers, pour la coller dans un message ou un document (là où votre navigateur permet aux pages de le faire). Le plein écran propose les deux mêmes en haut.
  - Une carte contenant une carte géographique, un tracé dessiné par une bibliothèque de graphiques, un lecteur vidéo ou la sortie d’un bac à sable de code n’a pas de boutons d’image (elle peut quand même être épinglée) : ces parties ne peuvent pas être dessinées dans une image.
- **Quand les agents les utilisent** : les agents ont pour consigne d’en utiliser une pour chaque partie d’une réponse qui est à regarder, comparer, choisir, suivre, essayer, travailler ou garder, ce qui arrive la plupart du temps dans une réponse de plus de quelques lignes.
  - Ces parties sont : des options à peser, des éléments avec images et détails (lieux, produits, films, livres, personnes, articles, actualités), des chiffres, le temps et les plans, des choses à faire, des choses à apprendre, des textes à vérifier, des affirmations à vérifier, et les prochaines étapes que vous voudrez peut-être suivre. Elles remplissent les images, et lisent une vidéo quand regarder aide plus qu’une photo.
  - Ce qu’une carte ne peut pas dire (le raisonnement, les conseils, les réserves) reste dans les mots de l’agent. Une conversation ordinaire, une réponse courte à une question courte et les modifications de code restent du texte.
  - Chaque réponse, la première comme les suivantes, peut en contenir plusieurs, une pour chacune de ses parties (l’itinéraire d’un voyage, sa météo et une liste de bagages), de sorte qu’une conversation en rassemble autant que ses réponses en demandent ; une réponse ultérieure peut en présenter à nouveau une avec ses données mises à jour.
  - L’agent trouve celles qui conviennent en une seule recherche : par leur nom pour celles qu’il connaît déjà, et avec quelques mots sur ce que montre chacune des autres parties (par les mots et, quand **Recherche par le sens** est activée dans [Paramètres → Mémoire](/settings?s=memory), par le sens aussi), si bien qu’on ne lui présente jamais toutes les cartes.
  - Les [agents intégrés](/guide/agents#the-built-in-agents) s’appuient chacun sur celles qui conviennent à leur travail.
- **Dans vos apps** : la réponse d’une app peut aussi être une telle carte, remplie par l’agent de l’app à chaque exécution (voir [La réponse](/guide/apps#the-answer)), et **Refaire cela…** sous une réponse qui affichait des cartes crée une app dont la réponse est ces cartes.
- **Les voir toutes** : [UI de réponse](/answers) les montre toutes avec un exemple, par groupe : synthèses, comparaisons, achats, lieux et voyages, cuisine, plans, travail et entreprise, chiffres et graphiques, argent, apprentissage, sciences, médias, personnes et sport, écriture, et code. **Lire pendant la diffusion** en montre une arrivant comme le ferait une réponse.

Demandez-en une aussi avec des mots simples : « compare-les dans un tableau », « place-les sur une carte », « fais-moi un quiz là-dessus », « donne-moi des exercices d’entraînement sur ce sujet », « annote ma dissertation avec ce qu’il faut corriger ». Vos [Consignes des agents](/guide/guidelines) (« Réponds en texte brut, sans cartes ni graphiques ») ou votre message peuvent demander du texte brut à la place.

### Zoom avant et plein écran

Une conversation peut être affichée plus grande ou plus petite, sans toucher à la barre latérale, à l’en-tête ni à la zone de message. Tout ce qu’elle contient grossit ou rétrécit (texte, code, cartes et images) et les lignes se réorganisent pour s’adapter. Les niveaux sont 67, 80, 90, 100, 110, 125, 150, 175 et 200 %. Chaque appareil garde le sien, pour toutes ses sessions.

- **Clés** : **Ctrl** (**⌘** sur un Mac) avec **+** ou **=** pour zoomer, avec **−** pour dézoomer, et avec **0** pour revenir à 100 %.
  - Dans l’app de bureau, ces commandes existent aussi sous **Affichage → Zoom avant**, **Zoom arrière** et **Taille réelle**. En dehors d’une session, elles zooment toute la fenêtre.
  - Si la conversation est déjà à 100 %, **0** réinitialise le zoom propre du navigateur ou de la fenêtre.
- **Souris et pavé tactile** : maintenez **Ctrl** et faites défiler, ou pincez sur le pavé tactile. Dans Safari, le pincement fonctionne aussi.
- **L’en-tête** : tant que le niveau n’est pas 100 %, **− 125 % +** s’affiche à côté de **Détails**. Cliquez sur le pourcentage pour revenir à 100 %.
- **Le menu** : le menu ⋯ de la session comporte toujours une ligne **Zoom**, y compris sur un téléphone.

Ce que vous lisiez en haut de l’écran y reste quand le niveau change. Un terminal ou un éditeur de code garde ces touches pour lui.

Le zoom n’est pas la même chose que [Paramètres → App → Général → Apparence → Taille du texte](/settings?s=general&find=Text%20size). La **Taille du texte** agrandit le texte de lecture dans toute l’app (messages, pages d’Aide et zone de saisie) et laisse les cartes et les images telles quelles. Le zoom agrandit l’ensemble de la conversation d’une session, et rien en dehors.

**Tableaux, code et diagrammes en plein écran** : un tableau a un petit bouton dans son coin supérieur droit, un bloc de code en a un à côté de **Copier** (avec **Retour à la ligne automatique** à côté, pour couper les longues lignes au lieu de les faire défiler sur le côté ; la vue en plein écran conserve ce réglage), et un diagramme a **Plein écran** dans sa barre. Chacun s’ouvre par-dessus la page, où :

- **− 100 % +** en haut zoome sur ce qui est affiché, et un clic sur le pourcentage revient à 100 % ;
- **Ctrl** ou **⌘** avec **+**, **−** et **0** font de même, et **Ctrl** avec le défilement, ou un pincement, zoome autour du pointeur ;
- une fois zoomé, faites glisser avec la souris pour vous déplacer (le défilement fonctionne aussi) ;
- **Esc**, **Fermer** ou un clic à côté vous ramène en arrière.

Les images s’ouvrent déjà en grand quand vous cliquez dessus.

### Ouvrir une étape pour voir sa sortie

Cliquez sur une étape pour l’ouvrir. Ce que vous voyez dépend de l’étape :

- **Une commande** : la commande, le dossier dans lequel elle s’est exécutée, son code de sortie et sa durée, un bouton de copie, et sa sortie (**Charger toute la sortie** quand elle a été tronquée).
  - Une vérification en échec liste d’abord ce qui a échoué, huit éléments au maximum, puis « 3 de plus » (les tests par nom, les erreurs de typage et de lint par fichier et ligne). Cliquez sur l’un d’eux pour faire défiler la sortie jusqu’à sa ligne et la mettre en évidence un instant.
- **Une modification de fichier** : le diff (**Charger le diff complet** quand il a été tronqué).
- **Une lecture de fichier** : un lien vers le fichier et ce qui a été lu. Ouvrir une étape de lecture d’une image affiche le fichier dans son état actuel. Cliquez sur l’image pour l’agrandir.
- **Une page web** : son adresse et ce qui en a été lu.
- **Une tâche confiée à un sous-agent** : **Tâche confiée**, et ce qui est revenu.
- **Tout le reste** : ce que l’agent a envoyé et ce qui est revenu.

Une étape peut être marquée **en arrière-plan** (elle continue de s’exécuter), **Automatique** (le mode Auto de Custom a décidé, avec la raison au survol), ou afficher un code de sortie en rouge.

Certains travaux s’exécutent à côté de la conversation et sont listés au-dessus de la zone de message avec les sous-agents de la session :

- **Tâches en arrière-plan** (une commande laissée en cours, un moniteur, un workflow) : ouvrez une tâche pour voir sa sortie (Claude Code) et l’**Arrêter**, ce qui demande d’abord confirmation.
- **Sous-agents** : un sous-agent s’ouvre comme une session à part entière. Voir [Sous-agents](/guide/sessions#subagents).
- **Les jobs démarrés par la session** qui sont en attente ou en cours (la commande `job`, les jobs SLURM soumis, les exécutions d’Expériences) y figurent aussi, avant les travaux terminés, puisqu’ils comptent dans son « N en arrière-plan ». Ouvrez un job pour voir son panneau et sa sortie.

### Le plan

Une session peut avoir un **Plan** : les étapes du travail, chacune avec un état (**À faire**, **En cours**, **Terminé**, **Votre intervention est requise** ou **Échec**), une note quand elle est utile, et les versions précédentes du plan. Il s’affiche au-dessus de la conversation, replié sur une ligne (« Plan · 3 sur 7 terminées », avec l’étape en cours de l’agent), et se déploie sur ses étapes quand vous cliquez dessus. Ouvrez-le depuis le menu de la session (⋯) → **Ajouter un plan** ou **Afficher le plan**.

Ouvrez **Plan** pour voir le travail en cours, les étapes qui demandent votre attention et ce qui est prévu ensuite. **Terminé** affiche toutes les étapes dans leur ordre initial. **Notes** affiche les notes du plan, de la plus récente à la plus ancienne. Les deux sections sont repliées par défaut pour laisser de la place à la conversation.

![Le plan ouvert avec l’étape en cours en surbrillance, les prochaines étapes et le nombre d’étapes terminées](images/sessions-plan.webp)

L’agent n’a rien de nouveau à faire pour qu’il soit là. La liste de tâches de Claude Code et les mises à jour de plan de Codex et d’Antigravity CLI y sont copiées au fur et à mesure que l’agent les écrit, et tous les agents peuvent aussi le lire et l’écrire avec leurs propres outils (`plan_get`, `plan_set`, `plan_step` et `plan_note`).

L’app conserve le plan dans sa propre base de données, en dehors de la conversation, si bien qu’il survit à un compactage, à un redémarrage et à un changement de compte, et qu’un [fork](#fork-a-session) en reçoit une copie.

Vous pouvez aussi le modifier :

- **Modifier les étapes** : saisissez une étape sous **Ajouter une étape** et appuyez sur Entrée.
  - Cliquez sur le texte d’une étape pour le modifier ou sur sa pastille ronde pour choisir un autre état.
  - Ouvrez **Plus d’actions** (⋯) à côté de l’étape pour ajouter ou modifier une note, déplacer l’étape ou la retirer. Quand vous déplacez une étape, le plan s’affiche en entier pour que vous puissiez voir sa nouvelle position.
- **Versions précédentes** : le bouton en forme d’horloge liste ce qui a changé, qui l’a changé et quand, avec **Y revenir** pour en rétablir une (sous la forme d’une nouvelle version). Chaque modification, par vous ou par l’agent, crée une version, et les 60 dernières sont conservées. Le bouton en forme de corbeille efface le plan.
- **Informer l’agent** : ce que vous modifiez parvient à l’agent avec votre prochain message, sous la forme d’une courte note indiquant ce qui a changé et ce que le plan indique désormais. D’ici là, le plan affiche « Vos modifications parviendront à l’agent avec votre prochain message ».
  - Si l’agent écrit sa liste de tâches à partir d’un état antérieur à votre modification, vos changements prévalent, et `plan_set` lui montre d’abord votre version au lieu d’écrire par-dessus.

Quand le plan est renvoyé à l’agent :

- Après le compactage de la conversation, le plan est renvoyé à l’agent dans une courte note, avec votre prochain message ou avec son prochain appel aux outils de l’app.
- Une session qui redémarre le reçoit avec son premier message tant qu’il reste une étape.
- Les messages que vous avez [épinglés](#pin-messages) lui sont rendus avec lui, même quand il ne reste plus d’étape.
- La prochaine exécution d’une [tâche planifiée](/guide/tasks) reçoit le plan et les notes de la dernière exécution, et reprend ainsi là où elle s’était arrêtée. Les tours d’un [objectif](/guide/goals#rounds-kept-or-undone) apparaissent parmi les étapes (l’objectif les gère lui-même : vous ne pouvez pas les modifier).
- L’agent d’une [session confidentielle](#keep-a-session-confidential) n’a pas d’outils de plan et sa propre liste de tâches n’est pas copiée dans le plan ; les étapes que vous ajoutez lui parviennent tout de même.

## Construire la mémoire d’un projet avant que l’agent démarre

Quand vous démarrez une session depuis la page de démarrage dans un projet dont la [mémoire wiki](/guide/wiki-memory) est encore récente (moins de 10 articles, aucune construction à partir de l’historique), et que le projet contient de quoi en construire une (conversations, messages de commit, documents, notes, un README ou un dossier docs/), la session pose d’abord la question.

Une carte sous votre message indique **Construire d’abord la mémoire de <project> ?**, avec ce qu’elle lirait et le temps approximatif nécessaire avant le démarrage de l’agent. La session affiche **Votre intervention est requise** (et vous recevez la notification) jusqu’à ce que vous choisissiez :

- **Construire la mémoire, puis démarrer** : la construction de la mémoire commence, la carte se transforme en indicateur de progression, et la session affiche **Construction de la mémoire**.
  - Votre message attend (« Envoyé à l’agent quand la mémoire sera prête ») et part vers l’agent dès que la partie la plus importante est rédigée : une vue d’ensemble du projet à partir de ses fichiers, de ses notes et des conversations les plus riches.
  - Le reste se construit ensuite en arrière-plan, et les agents le trouvent au fur et à mesure.
  - **Démarrer maintenant** envoie votre message tout de suite et laisse la construction se poursuivre ; **Arrêter la construction** l’arrête (ce qui a été écrit est conservé) et démarre l’agent.
  - Vous pouvez fermer l’app : l’agent démarre tout seul.
  - Si la construction échoue avant ce stade, la carte l’indique, avec **Réessayer** et **Démarrer quand même**.
  - Si l’agent s’est arrêté avant d’avoir reçu votre message (il a planté, ou l’ordinateur a redémarré pendant l’attente) et qu’il ne peut pas être relancé, la carte propose **Démarrer dans une nouvelle session** : une nouvelle session avec les mêmes réglages reçoit votre message, reprend ce que vous avez envoyé entre-temps, et la session vide est archivée.
- **Démarrer sans mémoire** : l’agent démarre tout de suite, et ce projet ne pose plus la question pendant une semaine.
- **Ne plus demander pour ce projet** : la question n’est plus jamais posée pour ce projet. **Créer le wiki à partir de l’historique…** reste disponible dans le menu **⋯** de l’onglet **Mémoire** des détails du projet.

Tout ce que vous envoyez pendant l’attente part vers l’agent après votre premier message. La question n’est posée que lorsque vous démarrez vous-même une session depuis la page de démarrage, jamais pour les exécutions planifiées, les apps, les sous-agents ou les sessions démarrées par un agent, ni pour un projet qui a déjà eu une construction.

## Approuver ou refuser ce que l’agent veut faire

Quand l’agent veut faire quelque chose que ses autorisations ne lui permettent pas de faire seul, il attend et vous le demande avec une carte à la fin de la conversation : ce qu’il veut exécuter, une modification de fichier avec son diff, ou un autre outil et ses détails, avec le temps d’attente écoulé.

![Une carte d’approbation : la commande que l’agent veut exécuter, avec les boutons Autoriser, Toujours autoriser Bash npm test et Refuser](images/sessions-approval.webp)

Le voyant de la session passe à l’ambre, la boîte de réception la compte, et vous recevez une notification si vous les avez activées. Vous pouvez répondre depuis la carte, depuis la [boîte de réception](/guide/inbox) ou, pour un simple oui ou non, depuis la notification elle-même quand le navigateur affiche des boutons.

Les boutons dépendent de l’agent :

- **Claude Code** : **Autoriser**, **Refuser**, et souvent une règle comme « Toujours autoriser Bash npm test » ou « Autoriser toutes les modifications pour cette session ».
- **Codex** :
  - **Autoriser**, **Autoriser pour cette session**, **Toujours autoriser cette commande**, **Refuser**, **Refuser et arrêter**.
  - Pour les modifications de fichiers : **Autoriser les modifications pour cette session**.
  - Pour des autorisations plus larges : **Autoriser pour ce tour** et **Autoriser pour cette session**.
- **Custom** : **Autoriser**, **Toujours autoriser** suivi de ce que cela couvre exactement (uniquement la commande que vous avez approuvée, pour que rien ne puisse s’y ajouter), et **Rejeter**.
- Les autres agents : les choix qu’ils proposent.

**Refuser** ouvre d’abord une zone, « Facultatif : dites à l’agent quoi faire à la place » ; appuyez de nouveau sur **Refuser** pour envoyer, avec ou sans note. (**Rejeter** de Custom et **Refuser et arrêter** de Codex répondent immédiatement.)

Un outil d’un compte connecté que vous avez réglé sur **Demander d’abord** ne pose pas la question dans la session : l’appel est retenu dans la Boîte d’envoi et l’agent poursuit. Une ligne dans la conversation indique **Attend votre accord dans la Boîte d’envoi**, puis plus tard s’il a été envoyé ou abandonné ([La Boîte d’envoi](/guide/inbox#the-outbox-calls-held-for-your-ok)).

Dans le mode **Automatique** de Claude Code, la vérification de sécurité peut refuser carrément une commande au lieu de demander. Une carte au-dessus de la zone de message indique alors « Claude a bloqué une commande » et pourquoi. **Approuver et réessayer** passe la session en mode Demander et demande à l’agent d’exécuter de nouveau la commande, qui vous revient alors comme une approbation normale ; **Ignorer** laisse les choses en l’état.

## Règles : ce que les agents peuvent faire

Les règles disent ce que les agents peuvent faire, quel que soit leur mode d’autorisation : **Autoriser** (l’action se fait sans demander), **Demander** (elle attend votre accord sur une carte) ou **Bloc** (elle n’est jamais effectuée). Vous écrivez une règle avec vos propres mots, par exemple « ne jamais pousser sur main dans algoprog/hydor », « demander avant d’envoyer un e-mail » ou « Drive : ne modifier que les fichiers créés par l’agent ».

![Paramètres → Capacités → Règles : trois règles, chacune avec Bloc ou Demander, ce qu’elle couvre et un interrupteur, et la zone sous Nouvelle règle](images/sessions-rules.webp)

Hydor vérifie chaque étape par rapport à vos règles avant qu’elle ne s’exécute, aussi bien pour Claude Code, Codex et Custom que pour les agents qui parlent ACP.

Une règle couvre un ou plusieurs de ces éléments :

- **Commandes** : un programme et ce qu’il fait, lu comme le shell lit la commande, de sorte que les guillemets, les pipes, `&&`, `sudo` ou `env` placés devant ne la masquent pas : `git push` vers une branche ou un dépôt, ou avec `--force` ; `rm` sur des fichiers situés hors du dossier de la session ; `curl` vers un site.
- **Fichiers** : lire, modifier ou supprimer des fichiers, selon leur chemin (`~/.ssh/**`, `*.env`), ou à l’intérieur ou à l’extérieur du dossier de la session. Un lien est suivi jusqu’à l’endroit où se trouve réellement le fichier.
- **Outils des apps connectées** : un outil d’une [app connectée](/guide/connections), avec des conditions sur ce qu’on lui transmet : les outils de Gmail qui envoient mais pas ceux qui créent un brouillon, GitHub uniquement dans les dépôts que vous nommez, Drive uniquement sur les fichiers créés par cette session.
- **Le web** : les sites sur lesquels les agents récupèrent des pages ou vers lesquels ils envoient des données.

### Écrire une règle

1. Ouvrez [Paramètres → Capacités → Règles](/settings?s=rules&find=New%20rule).
2. Écrivez la règle sous **Nouvelle règle** et appuyez sur **Créer la règle**.
3. Le modèle d’appoint lit vos mots, et Hydor vous présente la règle : ce qui se passe (**Autoriser**, **Demander** ou **Bloc**, que vous pouvez modifier à cet endroit), chaque élément qu’elle couvre, ainsi que quelques étapes qui **Correspondrait** et **Ne correspondrait pas**.
   - Hydor vérifie lui-même ces exemples, ils montrent donc ce que fait réellement la règle.
   - Lorsque vos mots n’étaient pas assez clairs, une ligne indique ce qui n’a pas pu être mis dans la règle.
4. Appuyez sur **Enregistrer la règle** quand elle vous convient, ou sur **Modifier les mots** pour réessayer.

Une règle s’applique immédiatement, y compris dans les sessions en cours. Son interrupteur la désactive sans la supprimer.

### Toutes les sessions, un agent, un projet ou une session

Les règles sont conservées à quatre niveaux, et chaque niveau qui touche une session est pris en compte :

- **Toutes les sessions** : dans [Paramètres → Capacités → Règles](/settings?s=rules).
- **Un agent** : la section **Règles** des paramètres de l’agent ([Agents](/guide/agents#change-an-agent)). Ses sessions les respectent.
- **Un projet** : l’onglet **Règles** du projet ([Projets](/guide/projects#rules)). Toutes les sessions du projet les respectent.
- **Une session** : **Options** → **Règles** sous la zone de message, ou le menu de la session → **Paramètres de la session** → **Règles**. La boîte de dialogue liste aussi toutes les règles qui touchent la session.

Lorsque plusieurs règles s’appliquent à une étape, la plus stricte l’emporte : **Bloc** avant **Demander**, avant **Autoriser**, quel que soit leur niveau.

- Une règle **Autoriser** ne laisse passer une étape que si elle est entièrement couverte : `npm test && rm -rf build` demande une règle pour chacune des deux parties.
- Une étape que Hydor ne peut pas lire avec certitude (une commande stockée dans une variable, du code exécuté en ligne, une branche qu’il ne parvient pas à déterminer) n’est jamais laissée passer par une règle, et là où une règle **Bloc** pourrait s’appliquer, Hydor vous demande plutôt votre avis.

### Tester une règle

Sous **Tester une règle**, saisissez une étape telle qu’un agent pourrait l’effectuer et appuyez sur **Tester** : une commande (`git push origin main`), `read ~/.ssh/config` ou `write ~/notes.txt`, un appel d’outil (`gmail: send_email {"to": "someone@example.com"}`) ou une adresse web. Vous voyez ce que vos règles feraient de cette étape (**Bloqué**, **Demande d’abord**, **Autorisé sans demander**, ou qu’aucune règle ne s’applique) et la règle concernée. Dans les **Règles** d’une session, le test utilise toutes les règles qui touchent cette session.

### Quand une règle bloque ou demande

- Une étape qu’une règle bloque n’est pas effectuée : l’agent est informé de la règle qui l’a arrêtée, et une ligne discrète sous le tour indique **Bloqué par votre règle** en la nommant.
- Une étape sur laquelle une règle demande attend sur une carte comme toute autre approbation, avec la règle nommée dessus, et la ligne indique **Demande d’abord, selon votre règle**. Les cartes que demande une règle vous attendent dans tous les modes d’autorisation, y compris **Contourner** et **Accès complet**.

Après que vous avez autorisé trois fois le même type d’étape, sa carte vous propose d’en faire une règle : choisissez où elle s’applique (toutes les sessions, l’agent, le projet ou cette session) et appuyez sur **Autoriser et en faire une règle**, ou sur **Ne plus proposer**.

### Non appliquée ici

La plupart des agents laissent Hydor vérifier chaque étape au préalable. Certains ne le peuvent pas dans certaines configurations, et la règle indique alors **Non appliquée ici**, avec la raison :

- **Claude Code** avec les hooks désactivés dans ses propres paramètres : Hydor ne vérifie que les étapes pour lesquelles Claude Code vous interroge (en **Contourner**, aucune).
- **Codex** dont la version ne permet pas à Hydor de vérifier chaque étape au préalable, ou avec les hooks désactivés : seulement les étapes pour lesquelles il demande, celles qui sortent de son bac à sable (en **Accès complet**, aucune).
- **Antigravity CLI**, **Grok Build** et les autres agents qui parlent ACP : seulement les étapes pour lesquelles ils vous interrogent d’abord.

Les règles sur les [outils des apps connectées](/guide/connections) et sur les outils propres à Hydor s’appliquent partout, puisque ces appels passent par Hydor. Custom vérifie chaque étape.

## Répondre aux questions et approuver les plans

Lorsque l’agent vous pose une question, une carte au bord ambré affiche les questions et leurs choix.

![Une carte de question : la question « Où aimeriez-vous séjourner ? » avec trois options, ainsi que Autre, Joindre des fichiers, Envoyer les réponses et Passer](images/sessions-question.webp)

- Choisissez une option, ou plusieurs lorsqu’il est indiqué « Pick any ». **Autre — saisissez votre propre réponse** permet d’écrire vos propres mots.
- **Joindre des fichiers** ajoute des fichiers à une réponse.
- Les touches 1 à 9 choisissent une option de la première question à laquelle vous n’avez pas encore répondu.
- **Envoyer la réponse** l’envoie comme votre prochain message.
  - Si la session s’est arrêtée en posant la question, **Reprendre et répondre** la relance avec votre réponse.
  - Pour une session Claude Code en attente dans VS Code ou dans un terminal, **Répondre ici** y met fin et la poursuit ici avec votre réponse ; une session Codex qui s’y trouve doit recevoir sa réponse là-bas.

Lorsque Antigravity CLI pose une seule question avec des choix numérotés, choisissez-en un sur la carte pour envoyer son numéro et voir votre choix dans l’historique. Vous pouvez aussi répondre dans la zone de message.

Lorsque la question arrive plutôt sous la forme d’une carte d’approbation, ses boutons sont **Envoyer les réponses** et, pour Claude Code, **Passer**.

**Plans.** Le plan de l’agent s’approuve sur une carte, et la façon de faire dépend de l’agent :

- **Claude Code** : en mode **Plan**, l’agent lit et planifie, puis présente son plan dans une carte.
  - **Approuver, accepter automatiquement les modifications** : poursuivre, en modifiant sans demander.
  - **Approuver, demander avant les modifications**.
  - **Continuer à planifier** : il reste en mode Plan ; dites-lui ce qu’il faut changer.
- **Codex** : dans son mode Plan, Codex discute et planifie d’abord, et peut vous poser des questions de clarification.
- **Custom** : son mode Plan se termine par un plan numéroté ; changez les autorisations (Maj+Tab) et répondez pour le faire exécuter.

## Remplir les formulaires demandés par un service

Lorsqu’un service que vous avez connecté a besoin de quelque chose de votre part en cours de tâche (une date, un choix, une page à approuver), son formulaire s’affiche sous forme de carte, quel que soit l’agent au travail : « Linear vous demande de remplir un formulaire », « … vous demande d’ouvrir une page » ou « … demande l’autorisation de continuer ».

- Remplissez les champs et appuyez sur **Envoyer** (ou sur **L’ouvrir**, qui ouvre la page, ou sur **Autoriser**).
- Ou appuyez sur **Décliner** ou **Pas maintenant**.

Les serveurs d’outils propres à Codex demandent de la même manière. Voir [Apps connectées, clés et outils](/guide/connections).

## Quand un tour est peut-être bloqué

La barre latérale indique ce que fait chaque session en cours (voir [Ce que montre une ligne](/guide/start#what-a-row-shows)) : « Test en cours · 2m 10s · npm run check ». Deux situations colorent la ligne en orange et ajoutent une petite alerte à la fin du tour en cours dans la conversation :

- **Aucune sortie** : une commande qui affiche sa sortie au fil de l’exécution (c’est le cas de celles de Codex) n’a rien dit de nouveau depuis cinq minutes : « Aucune sortie de npm run build depuis 7 min ». Les commandes qui ne font qu’attendre (`waitfor`, `job wait`, `sleep`) ne comptent jamais, pas plus qu’un programme qui n’affiche rien avant la fin.
- **Nouvel échec** : la même commande s’est terminée par une erreur trois fois de suite dans ce tour : « npm test a échoué 3 fois de suite ». L’avertissement reste tant qu’elle s’exécute de nouveau ou que sa dernière exécution est celle qui a échoué.

L’alerte n’est pas un arrêt. La session travaille toujours, elle n’attend pas votre intervention, son point continue de pulser (orange) et rien n’est envoyé sur votre téléphone ou votre ordinateur. Elle comporte trois boutons :

- **Envoyer un indice** place le curseur dans la zone de message : un message envoyé réoriente le tour en cours (voir [Écrire à l’agent pendant qu’il travaille](#message-the-agent-while-it-works)).
- **Arrêter** arrête le tour, comme Arrêter dans l’en-tête.
- **Continuer** masque l’alerte pour cette commande dans ce tour. Elle revient pour une autre commande, et au tour suivant.

L’alerte disparaît d’elle-même quand la commande se termine bien, ou quand le tour se termine.

## Écrire à l’agent pendant qu’il travaille

Vous pouvez écrire pendant qu’un tour est en cours. Ce que fait alors Entrée dépend du réglage **Envoi pendant qu’un agent travaille** dans [Paramètres → App → Général](/settings?s=general&find=Sending%20while%20an%20agent%20works), pour chaque navigateur :

- **Rejoindre le tour** (par défaut) : Entrée ajoute votre message au tour en cours, de sorte que l’agent en tient compte tout de suite. Ctrl+Entrée (⌘Entrée sur Mac) le place plutôt dans la file d’attente.
- **Attendre qu’il se termine** : Entrée place votre message dans la file d’attente, pour qu’il parte à la fin du tour. Ctrl+Entrée l’ajoute plutôt au tour.

La zone de message affiche « Envoyer un message maintenant » ou « Mettre un message en file d’attente ». Sur un écran tactile, le bouton d’envoi fait ce que ferait Entrée.

Tous les agents permettent de rejoindre un tour en cours, aussi bien pour les messages de suivi envoyés pendant qu’il travaille que pour **Envoyer maintenant** sur un message en file d’attente :

- Claude Code, Codex, Custom, Antigravity CLI, Grok Build et Hermes prennent votre message dans le tour en cours sans l’annuler.
  - Custom le prend en compte à la prochaine étape du modèle, une fois les outils en cours terminés.
  - Si une ancienne session Custom conservée après une mise à jour de l’app ne peut pas encore recevoir de messages de suivi en direct, ou si Antigravity CLI attend sur une carte d’autorisation, le message reste dans la file d’attente jusqu’à ce que ce soit possible.
- Les autres agents ACP, qui n’acceptent qu’une seule requête à la fois, interrompent leur étape en cours et continuent aussitôt avec votre message.

Un message parti pendant que l’agent travaillait affiche « envoyé pendant le travail » en dessous. La réponse de l’agent à ce message apparaît comme une réponse sous votre message, même si l’agent poursuit ensuite son travail.

## Gérer la file d’attente

La **File d’attente des messages** est repliée par défaut au-dessus de la zone de message. L’en-tête indique le nombre de messages en attente et le moment de l’envoi, avec un aperçu du prochain message. Touchez-le pour voir tous les messages. Ouvrir la file replie le panneau **Travail en arrière-plan** et inversement.

Pour chaque message provenant d’une autre session, vous voyez le nom de l’expéditeur et un aperçu. Sélectionnez l’aperçu pour lire le message en entier. Vous pouvez envoyer un message d’un autre agent ou le retirer de la file d’attente. Vous ne pouvez modifier que vos propres messages.

![La file d’attente au-dessus de la zone de message indique combien de messages attendent et lequel partira en premier](images/sessions-queue.webp)

- Si la file n’est pas en pause, le message suivant part automatiquement à la fin du tour. Si plusieurs messages attendent, leurs numéros indiquent l’ordre d’envoi. Faites glisser un message par sa poignée pour changer cet ordre.
- **Envoyer maintenant** envoie uniquement le message choisi. Si l’agent travaille, il le reçoit pendant le tour en cours. Si la file est en pause, les autres messages restent en pause.
- Sur la ligne de votre message, choisissez **⋯ → Modifier** pour changer le texte ou retirer des pièces jointes. Pour en ajouter, utilisez **Joindre**, collez les fichiers ou faites-les glisser dans la zone de message. Entrée enregistre les modifications et Échap les annule.
- **⋯ → Retirer** enlève le message de la file et supprime ses pièces jointes.
- La réponse d’un sous-agent Hydor n’attend pas la fin du tour lorsque l’agent peut la prendre en compte pendant qu’il travaille ([Comment les réponses reviennent](/guide/research#how-replies-come-back)).
  - Elle s’affiche avec « part à la prochaine étape » tant que l’agent ne l’a pas reçue, et **Retirer** la reprend (Codex ne la rend pas).
  - Les réponses qui attendent la fin du tour partent ensemble, dans un seul message.
- Si vous arrêtez l’agent ou si l’app redémarre, l’en-tête affiche **En pause**. Choisissez **Reprendre la file** pour que les messages partent dans l’ordre à mesure que l’agent se libère.
  - Les messages que les agents s’envoient entre eux (les messages d’une session à ses sous-agents Hydor, et leurs réponses) ne se mettent pas en pause lors d’un redémarrage : si l’agent qu’ils attendent est encore au travail, une réponse entre dans son tour et les autres partent à la fin du tour.
  - Un plafond de dépenses atteint retient aussi la file d’attente ; relever le plafond lui permet de continuer.

## Envoyer plus tard et répéter

Pas maintenant, mais plus tard : la flèche à côté du bouton d’envoi (**Envoyer plus tard** ; sur téléphone, un appui long sur le bouton d’envoi l’ouvre aussi) garde ce que vous avez écrit et l’envoie à l’heure de votre choix. Le texte reste dans la zone de saisie tant que vous n’en avez pas choisi une.

- **Dans une heure**, **Ce soir** (18:00), **Demain matin** (09:00) et **Lundi prochain au matin** (09:00). Une heure déjà passée (**Ce soir** à 20:00) n’est pas proposée.
- **Choisir une heure…** : une date et une heure, dans votre fuseau horaire.
- **Répéter…** : chaque jour, chaque jour ouvré, chaque semaine un jour de votre choix, ou chaque mois à une date donnée, à l’heure que vous fixez, avec une date **Se termine le** facultative. La boîte de dialogue indique quand part le premier envoi (« Premier envoi : lun. 09:00 »). Un mois qui n’a pas cette date (le 31) est ignoré.

![Deux messages en attente d’envoi sous la file d’attente, au-dessus de la zone de message : l’un pour demain matin et l’autre répété chaque jour ouvré, chacun avec Envoyer maintenant, Modifier et Annuler](images/sessions-later.webp)

Chaque message attend sous la file d’attente, au-dessus de la zone de message, sur tous les appareils que vous utilisez :

- Son texte (deux lignes, puis **plus**) et le moment de son envoi : « Envoi lun. 09:00 », ou, pour une répétition, « Chaque jour ouvré à 09:00 · prochain lun. 09:00 · jusqu’au 21 janv. 2027 ».
- **Envoyer maintenant** l’envoie aussitôt. Un message répété continue comme avant, et un message unique est terminé.
- **Modifier** change son texte et son heure, ou transforme un message unique en répétition.
- **Annuler** le retire.

Quand l’heure arrive, le message entre dans la session comme votre propre message, mot pour mot : rien n’y est ajouté, et l’agent travaille avec le modèle et les autorisations de la session, comme pour n’importe quel message que vous envoyez. Si l’agent est au travail à ce moment-là, il va dans la file d’attente comme un message que vous y auriez placé. Un message unique disparaît une fois envoyé, et une répétition après sa date de fin. La session peut être arrêtée entre-temps : le message la réveille.

Quelques limites gardent les choses simples :

- Les pièces jointes ne partent qu’avec **Envoyer maintenant** : quand la zone contient des fichiers, le menu le signale.
- Une session peut contenir jusqu’à 20 messages en attente.
- Un message destiné à une session que vous supprimez est abandonné, avec un avertissement. Un message qui n’a pas pu être envoyé trois fois de suite s’arrête et affiche pourquoi ; **Modifier** le renvoie.

Ces messages figurent aussi dans [Paramètres → Tâches planifiées](/settings?s=tasks) avec une marque **Message** et le nom de leur session ; chacun peut y être envoyé maintenant, mis en pause ou annulé ([Messages envoyés plus tard](/guide/tasks#messages-sent-later)). Demandez à un agent d’en programmer un dans la conversation (« envoie-moi ça lundi à 9 h ») : il affiche une carte à confirmer, comme pour toute tâche planifiée.

## Changer d’agent, de modèle, d’effort ou d’autorisations

La zone de message d’une session reprend le choix **Agent** de la page de démarrage et ses trois choix **Modèle**, **Effort** et **Autorisations**, dans une seule pastille à côté du **+** (elle ouvre **Options**, une feuille qui monte du bas sur un téléphone). La pastille nomme l’agent et le modèle, ainsi que l’effort et les autorisations lorsqu’ils ne sont pas ceux d’usage ; elle devient ambrée tant que l’agent peut tout faire sans demander (**Contourner**, ou **Accès complet** de Codex).

Le menu contient aussi ces réglages pour la session.

- **Compte** : un autre compte prend le relais de la session dès votre prochain message ; affiché lorsque l’agent a au moins deux comptes.
- **Confidentielle** et **Arène** : affichées telles quelles. Les deux se choisissent au démarrage d’une session, et un clic indique comment obtenir l’autre.
- **Mémoire** et **Plafond de dépenses**.
- **Essaim**, **Recherche** et **Consignes** : les mêmes choix et boîtes de dialogue que les [Paramètres de la session](/guide/research#turn-it-on) du menu de la session. Essaim et Recherche changent dès votre prochain message.

Ce que fait un changement :

- Un autre agent s’applique dès votre prochain message (voir [Changer d’agent dans une session](/guide/agents#switch-agents-in-a-session)).
- Un changement de modèle, d’effort ou d’autorisations s’applique tout de suite à l’agent en cours et reste lié à la session. Maj+Tab passe au mode d’autorisation suivant.
- Le menu **Modèle** permet aussi de choisir un modèle d’un autre programme — Claude Code, Codex, Antigravity CLI, Grok Build, Custom ou un autre agent ajouté — à l’aide des onglets en haut ou en recherchant parmi tous. En choisir un poursuit la conversation dans ce programme dès votre prochain message (voir [Continuer dans un autre agent](#continue-in-another-agent)).

## Citer une partie d’une réponse

Sélectionnez du texte dans une réponse de l’agent, ou dans l’un de vos propres messages : un bouton **Devis** apparaît au-dessus (en dessous sur un écran tactile). Il place le texte dans la zone de message sous forme de citation, avec le curseur après, pour que vous puissiez répondre à cette partie ou rappeler quelque chose que vous avez dit plus tôt.

## Épingler des messages

Épinglez un message qui compte (une règle que vous avez donnée, une décision, la consigne de départ) pour que l’agent le garde même quand la conversation est compactée.

1. Appuyez sur **Épingler** sous n’importe quel message : le vôtre ou la réponse de l’agent. Le bouton se trouve à côté de **Copier le message** et devient **Désépingler** une fois le message épinglé.
2. Une ligne **Épinglé · 2** s’affiche au-dessus de la conversation, sous le plan (sur un téléphone aussi, sous le titre). Elle est repliée comme le plan ; un clic ouvre les premières lignes de chaque message épinglé.
3. **Y aller** fait défiler jusqu’au message et le met en évidence, en chargeant les parties plus anciennes de la conversation s’il est loin en arrière. **Désépingler** l’enlève.

L’app garde une copie du texte du message (jusqu’à 4 000 caractères) avec sa place dans la conversation, si bien qu’une épingle reste quand la conversation change en dessous : après un compactage ou quand vous [continuez dans un autre agent](#continue-in-another-agent). On peut épingler jusqu’à 20 messages par session. Une [session confidentielle](#keep-a-session-confidential) ne garde rien : elle n’a donc pas d’épingles.

Ce que l’agent en apprend :

- **Quand vous épinglez pendant qu’il travaille**, il en est averti avec votre message suivant (« The user pinned a message in this session, so it matters to them: … »), pour qu’il sache que ce message compte.
- **Après un compactage**, et quand une session redémarre, les messages épinglés lui sont rendus avec le plan, sous « Messages the user pinned in this session: ». Les longs y sont coupés ; `plan_get` les liste en entier.
- **Une [duplication](#fork-a-session)** reçoit une copie des messages épinglés, comme elle reçoit une copie du plan.
- Les agents ne peuvent ni épingler ni désépingler : épingler, c’est votre affaire. Vider le plan laisse les épingles.

## Rechercher du texte dans une session

Appuyez sur Ctrl+F (⌘F) dans une session. **Rechercher dans cette session** parcourt vos messages et ceux de l’agent, y compris les parties pas encore chargées (pas la sortie des commandes). Saisissez au moins deux lettres ; la recherche saute à la correspondance la plus récente, met les mots en évidence et indique « 3 sur 12 ».

- Entrée va à la correspondance plus ancienne, Maj+Entrée à la plus récente (ou utilisez les flèches), et Échap ferme la barre.
- Un long message replié s’ouvre sur ce qui a été trouvé.
- Un message choisi dans la zone de recherche (Ctrl+K) ouvre sa session avec cette barre déjà remplie.

## Autres fonctions de la zone de message

- ↑ dans une zone vide rappelle vos messages précédents dans cette session, du plus récent au plus ancien ; ↓ avance de nouveau.
- Ce que vous saisissez est conservé comme brouillon pour chaque session dans ce navigateur, il est donc toujours là à votre retour.
- Ctrl+S (⌘S) met le brouillon de côté et vide la zone ; Ctrl+S dans une zone vide le rétablit.
- Un très long texte collé (32 000 caractères ou plus) est joint sous forme de fichier texte au lieu de remplir la zone.
- Le texte indicatif vous dit ce que fera l’envoi : « Écrire à Claude… », ou « Écrire pour continuer… » lorsque l’agent n’est pas en cours d’exécution : l’envoi le relance avec toute la conversation.

## Le panneau Détails : modifications, commandes et infos

**Détails** dans l’en-tête ouvre un panneau à cinq onglets. Sur un grand écran, il se place à côté de la conversation et reste ouvert quand vous passez d’une session à l’autre. Sur un écran plus étroit, il se glisse par-dessus la page. Sur téléphone, il ne s’ouvre que si vous le demandez.

![L’onglet Info du panneau Détails : l’agent, l’état, le dossier, la branche et le modèle, l’heure de démarrage, l’activité, les tokens, la vitesse de sortie et l’endroit où la session a été démarrée](images/sessions-details.webp)

- **Sortie** permet d’ouvrir les fichiers et les pages de la session.
- **Activité** affiche les derniers messages et actions, du plus récent au plus ancien.
- **Modifications** : tous les fichiers modifiés par la session, du plus modifié au moins modifié, avec les lignes ajoutées et supprimées. Cliquez sur un fichier pour voir le diff de chaque modification ; **Ouvrir** ouvre le fichier.
- **Commandes** : toutes les commandes shell exécutées par l’agent, de la plus récente à la plus ancienne, avec les filtres **Tout**, **Échec** et **Arrière-plan**. Cliquez sur une commande pour voir sa sortie.
- **Info** : les informations sur la session.
  - L’agent, l’état (comme dans l’en-tête : **Terminé**, **Arrêtées**, **Échec** ou ce qu’il fait en ce moment), le dossier, la branche, le modèle et l’effort, ainsi que la part du contexte utilisée.
  - L’heure de démarrage et de dernière activité, son activité (prompts, tours, appels d’outils, commandes), les tokens (en entrée, en cache, en sortie), le coût API (ce que le même travail coûterait aux tarifs de l’API) et la vitesse de sortie.
  - L’endroit où elle a été démarrée (Hydor, VS Code, un terminal, l’app de bureau de Claude…).
  - Tant que son agent est en cours d’exécution, **Ses programmes** : ce qu’ils utilisent en ce moment (processeur, mémoire et nombre de programmes), avec les [limites](/guide/app#limit-each-session) sous lesquelles ils s’exécutent.
  - Plus bas : ses tâches en arrière-plan (ouvrez-en une pour voir ce qu’elle a fait, ou **Arrêter**-la), et **Continuer dans un terminal** : la commande qui reprend la session dans un terminal, et l’identifiant de la session, chacun avec un bouton de copie (Claude Code et Codex).

## Lire les indicateurs : contexte, cache et vitesse

Dans les zones de message étroites, **Options** peut n’afficher que son icône de curseurs. L’indicateur de contexte reste séparé.

Un petit anneau accompagné d’un pourcentage, près du micro, se remplit à mesure que la conversation utilise la fenêtre de contexte du modèle ; le reste se trouve au bas du menu de la pastille Options :

- **Contexte** : l’anneau, et la ligne **Contexte** dans Options (« 42 % utilisés »). Pointez l’anneau pour voir le nombre exact de tokens. Il devient orange au-delà de 85 %.
  - Cliquez sur l’anneau, ou sur **Compacter** dans Options, pour compacter la conversation (impossible pendant un tour).
  - Dans une session Custom, pointez l’anneau pour voir les tokens et le détail de leur répartition ; ce détail se trouve aussi sous la flèche de la ligne **Contexte**. Custom condense de lui-même : il n’y a donc pas de **Compacter**, et cliquer sur l’anneau ne fait rien (voir [Conversations longues et sorties longues](/guide/custom#long-conversations-and-long-output)).
- **cache 4 min** (Claude Code) : le cache du prompt garde la conversation prête pendant un certain temps (5 minutes ou une heure), ce qui rend le message suivant moins cher et plus rapide.
  - Le compte à rebours avance tant que vous n’envoyez rien ; un message envoyé avant la fin le réutilise et relance le compte.
  - **cache froid** signifie que le message suivant devra le reconstituer.
- **85 tok/s** : la vitesse à laquelle la dernière réponse a été écrite, en tokens par seconde.

## Arrêter un tour, arrêter l’agent ou reprendre

Le bouton **Arrêter** près de la zone de message est entouré d’un anneau qui tourne pendant que l’agent démarre ou travaille. L’anneau s’interrompt quand l’agent a besoin de vous, et reste immobile si votre appareil demande de réduire les animations.

Comment une session passe d’un état à l’autre dans son en-tête :

```mermaid
flowchart TD
  A[Vous envoyez un message] --> B[En cours]
  B <-- une approbation ou une question, puis votre réponse --> C[Votre intervention est requise]
  B --> D{Comment le tour se termine-t-il ?}
  D -- il se termine --> E[Terminé]
  D -- vous appuyez sur Arrêter --> F[Arrêtées]
  D -- il se termine par une erreur --> G[Échec]
  E & F & G --> H[Un message ou Reprendre la relance]
  H --> B
```

Une fois le tour terminé, le bouton Arrêter reste affiché, avec son anneau, tant que des tâches en arrière-plan ou des sous-agents lancés par l’agent sont encore en cours : par exemple un sous-agent Hydor, un sous-agent Claude Code, une commande laissée en cours d’exécution ou un moniteur. Le bouton d’envoi se trouve à côté, et la zone accepte vos messages comme d’habitude.

Pointez Arrêter pour voir ce qu’il arrête : « Arrête ce tour, 2 sous-agents et 1 tâche en arrière-plan », ou « Arrête 2 sous-agents ». Il arrête tout cela d’un coup : le tour, chaque sous-agent en cours et chaque tâche en arrière-plan en cours, ainsi que ceux qu’ils ont eux-mêmes lancés.

- Un sous-agent Hydor arrêté de cette façon n’envoie pas de rapport à son agent principal. Un rapport déjà en route attend dans la file en pause de l’agent principal sans le réveiller. Appuyez sur **Reprendre la file** pour le transmettre.
- Les jobs lancés par la session (avec la commande `job`, ou les exécutions d’Expériences) et le travail que son agent a laissé tourner de lui-même (Hydor le repère tout seul) la gardent au travail jusqu’à leur fin : sa ligne dans la barre latérale indique « En attente de 2 jobs · étape 1200/5000 · 6 min restantes » (ou « En attente de 3 exécutions · nDCG@10 0.412 ↑ · 38 min restantes »), et « En cours · 1 en arrière-plan » quand une commande à elle tourne aussi. Arrêter ne les arrête pas, donc le bouton ne s’affiche pas pour eux seuls : arrêtez-les dans **Jobs**.

Ce que vous pouvez faire :

- **Arrêter un tour** : cliquez sur **Arrêter** dans l’en-tête, ou sur le bouton carré arrondi près de la zone de message, qui arrête aussi ce que la session a lancé (voir plus haut). (Échap ne l’arrête pas : cette touche ferme seulement ce qui est ouvert, comme la barre de recherche ou une liste.)
  - L’agent arrête ce qu’il fait ; le tour affiche « Arrêté après… ».
  - La session s’affiche comme arrêtée dès que vous cliquez sur **Arrêter**, même si l’agent met quelques secondes à finir (pour terminer une commande en cours, par exemple) ; si l’agent travaille encore 20 secondes plus tard, la session l’affiche de nouveau au travail.
  - L’agent reste prêt pour votre prochain message, et la file reste en pause jusqu’à ce que vous la repreniez.
- **Arrêter le processus de l’agent** : le menu de la session (⋯) → **Plus** → **Arrêter le processus de l’agent**, quand aucun tour n’est en cours. Le programme de l’agent se termine ; la session et son historique restent, et elle indique comment son dernier tour s’est terminé (**Terminé**, **Arrêtées** ou **Échec**).
- **Reprendre** : le bouton **Reprendre** de l’en-tête relance l’agent avec toute la conversation, ou envoyez simplement un message (« Message pour continuer… ») : cela le relance aussi, pour Claude Code, Codex et Custom.
  - Après **Terminé**, **Reprendre** est un bouton plus discret, puisqu’il suffit d’envoyer votre message suivant.
  - Si la session a été modifiée il y a quelques secondes, peut-être depuis VS Code ou un terminal, l’app demande d’abord confirmation, car deux programmes qui écrivent dans une même session peuvent endommager son historique.
- Un agent laissé inactif s’arrête de lui-même au bout de trois heures (quand rien ne vous attend et qu’aucune tâche en arrière-plan ne tourne) ; votre prochain message le relance.

## Donner un objectif à la session

Un objectif maintient l’agent au travail, tour après tour, jusqu’à ce que les vérifications convenues avec vous soient respectées. Définissez-en un depuis le menu de la session (⋯) → **Définir un objectif**, ou démarrez une session avec un objectif depuis **Options** sur la page de démarrage. Le fonctionnement des objectifs, de la convention sur les vérifications jusqu’au pilotage d’un objectif en cours, est décrit dans [Objectifs](/guide/goals).

## Dupliquer une session

Une duplication est une nouvelle session qui part de cette conversation et essaie ensuite autre chose ; cette session reste telle quelle.

1. Ouvrez le menu de la session (⋯) → **Dupliquer**, ou cliquez sur **Dupliquer à partir de cette réponse** sous une réponse (n’importe quelle réponse de Claude Code ; la dernière réponse d’un tour terminé pour Codex et Custom) pour ne garder la conversation que jusque-là.
2. Écrivez ce que la copie doit faire (« Que doit essayer la copie à la place ? »).
3. Cliquez sur **Dupliquer** (ou Ctrl+Entrée).

La copie s’ouvre, intitulée « … · duplication », avec le même agent, le même modèle, le même effort, les mêmes autorisations et le même compte (quand ce compte est déconnecté ou à sa limite, la session que vous dupliquez passe d’abord sur un autre compte). Une ligne en haut indique « Dupliquée à partir de … » avec **Ouvrir** (une copie Codex n’affiche que ce qui suit ; la conversation précédente se trouve dans l’original).

- La duplication fonctionne pour Claude Code, Codex et Custom, mais pas pour une session ouverte dans une autre app.
- Une réponse de Claude Code antérieure au compactage de la conversation peut aussi être dupliquée : la copie démarre avec toute la conversation jusqu’à cette réponse, telle qu’elle était avant d’être compactée.
- La copie reçoit aussi un exemplaire du [plan](#the-plan) de cette session, et en est informée avec son premier message.

## Modifier à partir d’ici

Revenez à l’un de vos messages et dites autre chose à la place :

1. Cliquez sur **Modifier à partir d’ici** sous votre message.
2. Changez le texte.
3. Cochez **Remettre les fichiers dans l’état précédant ce message** si les modifications faites par l’agent depuis doivent aussi être annulées.
4. Cliquez sur **Envoyer à partir d’ici** (Entrée), ou sur **Annuler** (Échap).

La conversation continue dans une copie qui s’arrête juste avant ce message et qui prend le titre de cette session ; cette session est archivée. Arrêtez d’abord l’agent si un tour est en cours. Modifier à partir d’ici fonctionne pour Claude Code, Codex et Custom.

Remettre les fichiers en place :

- Cela fonctionne pour Claude Code (à partir de ses propres points de contrôle des messages envoyés depuis cette app), pour Custom (les fichiers modifiés par ses propres éditions ; ce que des commandes ont modifié reste en l’état), et pour toute session dans un worktree (un instantané est pris à chaque envoi de message).
- Les sessions Codex ne peuvent remettre les fichiers en place que dans un worktree.
- C’est refusé pendant que l’[objectif](/guide/goals) de la session vérifie ses fichiers ou les remet en place (« L’objectif de cette session vérifie ses fichiers en ce moment : attendez qu’il ait terminé, ou mettez d’abord l’objectif en pause ») ; l’objectif lui-même s’arrête quand la session est remplacée.

## Continuer dans un autre agent

Confiez la conversation à un autre agent et poursuivez avec lui :

1. Ouvrez **Options** → **Modèle** sous la zone de message, choisissez l’onglet d’un autre programme (ou cherchez dans tous) et sélectionnez un modèle — ou ouvrez le menu de la session (⋯) → **Continuer dans** et choisissez **Claude Code**, **Codex**, **Custom**, **Antigravity CLI**, **Grok Build** ou un autre agent ajouté.
2. Une note au-dessus de la zone de message indique que votre prochain message sera envoyé à cet agent ; les choix de modèle, d’effort et d’autorisations s’appliquent désormais au nouvel agent. Cliquez sur × (« Rester ici ») ou choisissez l’un des modèles de cette session pour annuler.
3. Écrivez un message, ou envoyez simplement pour continuer. Quand vous envoyez une demande, elle apparaît aussitôt dans la même conversation. Si le changement échoue, votre brouillon revient dans la zone de message.

- L’agent démarre avec le mode affiché sous **Options → Autorisations** avant l’envoi, y compris le mode par défaut affiché du nouveau programme quand vous n’avez choisi aucun mode. Un choix explicite l’emporte ; par exemple, Codex garde **Accès complet** quand c’est ce que l’option indique.
- La conversation reste dans la même session et à la même URL, avec la discussion précédente visible. Le dossier, le projet, le worktree, les fichiers, les pages enregistrées et les autres artefacts restent avec elle.
- Le nouvel agent reçoit le compactage natif de l’agent précédent quand il existe, sinon le contexte récent, ainsi qu’un renvoi vers la transcription complète.
- Cela fonctionne entre tous vos agents (sauf pour les sessions confidentielles et celles qui n’existent que dans le navigateur). Une duplication crée toujours une session distincte.

## Compacter la conversation

Compacter remplace l’historique jusque-là par un résumé, ce qui libère de la place dans le contexte du modèle pour la suite. Utilisez le menu de la session (⋯) → **Plus** → **Compacter la conversation**, ou cliquez sur l’indicateur de contexte dans la zone de message, puis confirmez avec **Compacter**. Cela fonctionne pour Claude Code et Codex, entre deux tours. Custom condense lui-même une longue conversation. Le [plan](#the-plan) de la session est conservé : l’agent le reçoit de nouveau dans une courte note.

## Renommer, épingler, reporter, clore, archiver ou supprimer

La plupart de ces actions se trouvent dans le menu de la session (⋯) et dans le menu de sa ligne dans la barre latérale : pointez la ligne et cliquez sur **⋯** à son extrémité, ou faites un clic droit dessus (sur un téléphone, touchez son **⋯**).

- **Renommer** : saisissez un nouveau titre (200 caractères au maximum) ; Entrée l’enregistre, Échap annule. Double-cliquer sur le titre dans l’en-tête ou dans la barre latérale, ou appuyer sur F2 sur une ligne sélectionnée, fait la même chose.
- **Renommer le dossier** (dans la barre latérale, pour une session qui n’est pas dans un projet) : un nom de votre choix pour le dossier dans lequel elle travaille, que la barre latérale, les lignes de session et les menus des dossiers affichent sur tous vos appareils ; le dossier garde son propre nom sur le disque. Laissez le champ vide pour reprendre le nom du dossier.
- **Sélectionner** (dans la barre latérale) : choisit la ligne, pour archiver, reporter, déplacer, clore ou supprimer plusieurs sessions à la fois. Voir [Sélectionner plusieurs sessions](/guide/start#select-several-sessions).
- **Déplacer vers un dossier** (dans la barre latérale) : place la session dans l’un de vos dossiers de sessions, ou l’en retire, ou crée un nouveau dossier pour elle. Vous pouvez aussi faire glisser la session sur le titre d’un dossier. Voir [Ranger les sessions dans des dossiers](/guide/start#sort-sessions-into-folders).
- **Déplacer vers un projet** (dans la barre latérale, dès que vous avez des projets) : place la session dans un autre projet, ou dans aucun. Vous pouvez aussi faire glisser la ligne sur le titre d’un projet. Voir [Déplacer une session vers un autre projet](/guide/start#move-a-session-to-another-project).
  - Seul son projet change : dès son prochain message, elle reçoit donc les consignes, la mémoire et les documents de ce projet.
  - Elle continue de travailler dans son dossier, quitte son dossier de la barre latérale, et ses sessions de sous-agents Hydor se déplacent avec elle.
  - Un message indique où elle est allée, avec **Annuler**.
- **Épingler en haut** / **Désépingler** : les sessions épinglées restent dans le groupe **Épinglées**, dans l’ordre où vous les faites glisser. Vous pouvez aussi faire glisser une session depuis les groupes situés en dessous (celui d’un projet ou d’un dossier, Aujourd’hui, Hier…) vers Épinglées, ou vers « Déposer ici pour épingler » quand rien n’est encore épinglé.
- **Reporter** : masque la session dans le groupe **Reportées**, en bas, jusqu’à **Pendant une heure**, **Pendant 3 heures**, **Ce soir** (tant qu’il est avant 17 h), **Demain matin**, **Semaine suivante** (lundi matin) ou **Choisir une date et une heure**. Elle revient d’elle-même, avec une notification, ou plus tôt si elle a besoin de vous. **Annuler le report** la ramène tout de suite.
- **Notifications** : les notifications que cette session envoie : **Tout**, **Seulement quand il faut mon intervention** (approbations, questions et échecs) ou **Aucun**, pour une heure, jusqu’à demain matin (9 h) ou jusqu’à ce que vous changiez ce choix. Son choix l’emporte sur celui de son projet. Voir [Mettre en sourdine une session ou un projet](/guide/inbox#mute-a-session-or-a-project).
- **Clore : terminé pour le moment** : pour un travail fini. L’agent s’arrête (l’option n’est pas proposée pendant un tour) et la session compte comme lue ; son historique et son éventuel worktree restent. Pour une session dans un worktree, la boîte de dialogue du worktree s’ouvre afin que vous puissiez le retirer.
- **Archiver** / **Désarchiver** : retire la session de la liste ; rien n’est supprimé.
  - Ses sessions de sous-agents Hydor, à toute profondeur, qui ne sont pas encore archivées sont archivées avec elle.
  - Les sessions archivées se trouvent avec la zone de recherche (Ctrl+K), marquées **Archivée** ; ouvrez-en une et choisissez **Désarchiver** dans son menu.
  - Les sessions de sous-agents archivées avec elle reviennent aussi, tandis que celle que vous avez archivée séparément reste archivée.
- **Supprimer la session** : après confirmation, l’historique de la session est supprimé du disque, ce qui la fait aussi disparaître de la ligne de commande de l’agent et de VS Code. **Supprimer** dans le menu de sa ligne dans la barre latérale fait la même chose.
  - Ses sessions de sous-agents Hydor sont supprimées avec elle, y compris celles qui sont archivées, et la question indique combien (« Ses 3 sessions de sous-agents sont supprimées avec elle. »).
  - Cette action est irréversible.

Tant que vous ne la supprimez pas, l’app conserve chaque session, même quand le programme propre à l’agent supprime sa conversation (Claude Code le fait après 30 jours, sauf configuration contraire) : elle revient, listée et ouvrable. Les sessions que personne n’a utilisées depuis un an sont supprimées automatiquement, sauf si vous les épinglez ou si vous modifiez ce réglage dans Paramètres → Général (voir [Supprimer les sessions inactives](/guide/app#delete-inactive-sessions)).

Épingler, désépingler, archiver, désarchiver et reporter affichent une notification avec **Annuler**, et Ctrl+Z les annule dans un délai de 8 secondes. Pour appliquer l’une de ces actions à plusieurs sessions à la fois, sélectionnez-les dans la barre latérale (voir [Sélectionner plusieurs sessions](/guide/start#select-several-sessions)).

## Partager un lien en lecture seule

Menu de la session (⋯) → **Partager un lien en lecture seule** : crée un lien que tout le monde peut ouvrir sans votre mot de passe (sauf pour une [session confidentielle](#keep-a-session-confidential)). La personne voit la conversation en direct (messages, noms des étapes, modifications de fichiers et pages montrées par l’agent), mais pas les résultats des commandes ni la réflexion de l’agent, et elle ne peut rien saisir ni modifier.

1. Choisissez la durée de validité (**Un jour**, **Une semaine**, **Un mois**, **Jusqu’à désactivation**).
2. Appuyez sur **Créer un lien** ; le lien ne s’affiche qu’une fois.

La même boîte de dialogue liste les liens actifs, indique combien de fois chacun a été ouvert, et permet de désactiver l’un d’eux. Voir [Téléphones, autres machines et partage](/guide/devices).

## Exporter une conversation

Menu de la session (⋯) → **Exporter** sort la conversation du chat :

- **Exporter en Markdown** la télécharge sous forme de fichier Markdown portant le titre de la session, pour la conserver, l’envoyer ou l’ouvrir dans n’importe quelle app de notes.
- **Copier en Markdown** place le même texte dans le presse-papiers, pour le coller dans des notes, un e-mail ou une autre app.
- **Conserver comme document** en fait un document, conservé dans le projet de la session (il apparaît dans les **Fichiers** du projet ; sans projet, il reste avec cette conversation), que vous pouvez y lire, modifier, commenter, imprimer et exporter en Word ou en PDF. Un message indique quand il est prêt ; **Ouvrir** vous y emmène.

Ce qui est inclus :

- Le titre et la date, puis chacun de vos messages et chaque réponse de l’agent, dans l’ordre, avec leur heure.
- Les étapes d’un tour sont omises, remplacées par une seule ligne du type « A travaillé pendant 2 min · 5 étapes ». Les fichiers remis par l’agent sont listés par nom.
- Les cartes de réponse deviennent du texte lisible, avec des tableaux sous forme de tableaux (une comparaison, un tableau de données, les chiffres d’un graphique).
- Les diagrammes restent sous forme de code Mermaid et les formules mathématiques en LaTeX, comme l’agent les a écrits.
- Dans le document, les images que vous avez jointes à vos messages et celles que l’agent a remises y figurent aussi.

Une [session confidentielle](#keep-a-session-confidential) s’exporte aussi, et son document reste sur cet ordinateur comme le reste de son travail : les images venant du web restent des liens au lieu d’être téléchargées. Depuis un terminal, `hydor sessions export` fait la même chose ([Hydor dans un terminal](/guide/terminal)).

## Travailler dans un worktree

Un worktree est une copie séparée des fichiers d’un dépôt sur une nouvelle branche, afin qu’un agent puisse modifier des choses sans toucher à votre propre copie, et que plusieurs agents puissent travailler en même temps sur un même dépôt.

- **En démarrer un** : sur la page de démarrage, ouvrez **Dossier** et activez **Nouveau worktree à partir de …** (le dossier doit se trouver dans un dépôt git). L’app crée une branche nommée `agent/` suivie de quelques mots de votre tâche, à partir de la branche extraite, et un dossier pour elle dans le dossier de données de l’app. Le réglage est mémorisé pour la fois suivante.
- **Instantanés** : dans un worktree, l’app garde un instantané des fichiers à chaque message que vous envoyez, afin que [Modifier à partir d’ici](#edit-from-here) puisse les restaurer.
- **Le consulter** : menu de la session (⋯) → **Dossier et code** → **Worktree : agent/…** affiche la branche et celle dont elle provient, son dossier, le nombre de commits d’avance ou de retard, et les modifications non validées, avec **Examiner ses modifications** et **Ouvrir dans Git**.
- **Le retirer** quand le travail est terminé : dans la même boîte de dialogue, **Retirer le worktree**. Le dossier disparaît ; la session garde son historique.
  - La branche reste, donc rien de ce qui a été validé n’est perdu, sauf si vous cochez **Supprimer aussi la branche …** (une branche sans rien de nouveau est de toute façon supprimée).
  - S’il y a des modifications non validées, cochez d’abord **Abandonner les … modifications non validées**.
  - L’agent s’arrête s’il était en cours d’exécution, et les forks ou modifications qui partagent le worktree le perdent aussi.

## Ouvrir une pull request

À partir de la branche d’une session, menu de la session (⋯) → **Dossier et code** → **Ouvrir une pull request** ouvre une pull request sur GitHub ou Gitea. Vous avez besoin d’un compte dans [Paramètres → Gestion du code source](/settings?s=scm).

- **Rédiger pour moi** rédige le titre et la description à partir des commits et du diff.
- Une case permet de valider d’abord les modifications non validées par un commit.
- **Brouillon** la marque comme brouillon.
- La branche est poussée quand vous appuyez sur **Ouvrir la pull request**.
- **Lier une pull request existante…** lie une pull request ouverte ailleurs.

Les liens vers les pull requests et les tickets des serveurs de vos comptes s’affichent aussi sous forme de pastilles dans [les réponses et les messages](#turns-steps-and-replies).

Une fois liée, son état et ses vérifications s’affichent sous forme de badge dans la barre latérale et dans l’en-tête, et sont mis à jour toutes les quelques minutes, avec une notification quand elle est fusionnée ou que ses vérifications se terminent. Le même élément de menu, qui devient alors **Pull request #12**, propose **Ouvrir sur GitHub** (ou Gitea), **Relire les modifications**, **Vérifier maintenant** et **Dissocier**. **Relire les modifications** dans le sous-menu passe en revue ce que la branche modifie, fichier par fichier. Voir [Fichiers, Git, Terminal et Aperçu](/guide/files-git).

## Quand une limite d’utilisation arrête une session

Quand un forfait Claude Code ou Codex n’a plus d’utilisation disponible, une bannière au-dessus de la zone de message indique de qui c’est la limite atteinte, quelle limite, et quand elle est réinitialisée. Ce que fait ensuite la session dépend de vos autres comptes et de vos paramètres :

```mermaid
flowchart TD
  A[Un abonnement atteint sa limite d’utilisation] --> B{Un autre compte de cet agent a-t-il encore de l’utilisation ?}
  B -- Oui --> C{« Changer de compte à une limite » est-il activé ?}
  C -- Oui --> D[La session passe sur ce compte et poursuit]
  C -- Non --> E[La bannière nomme ce compte et propose Activer]
  B -- Non --> F{« Reprendre après les limites d’utilisation » est-il activé, ou avez-vous appuyé sur Reprendre à la réinitialisation ?}
  F -- Oui --> G[La session reprend seule une minute après la réinitialisation]
  F -- Non --> H[La bannière indique quand la limite se réinitialise]
```

La bannière indique de qui est la limite atteinte de l’une de ces façons :

- « Vous avez atteint la limite d’utilisation de Claude Code » avec un seul compte connecté pour cet agent.
- « Tous vos comptes Claude Code ont atteint leur limite d’utilisation » quand vous en avez plusieurs et qu’aucun n’a d’utilisation disponible.
- Le compte par son nom ou son e-mail (« Work a atteint sa limite d’utilisation ») quand un autre en a encore.

Les comptes déconnectés ne comptent pas. Quand aucun n’a d’utilisation disponible et que **Changer de compte à une limite** est activé, la bannière nomme le compte qui se réinitialise en premier, où la session reprend alors (« Work se réinitialise en premier, dans 3 h 36 min »).

Quand un autre compte de cet agent a encore de l’utilisation disponible, vous ne voyez aucune bannière tant que **Changer de compte à une limite** est activé : la session passe sur ce compte et continue (les nouvelles sessions démarrent aussi sur un compte qui en a encore).

- Si ce compte est réservé aux sessions qui y sont passées juste avant, la session attend plutôt, et sa notification l’indique (« Work 3 a encore de l’utilisation, réservée aux 4 sessions qui y sont passées. »).
- Quand ce réglage est désactivé, la bannière nomme ce compte et propose **Activer**.

- **Reprendre à la réinitialisation** poursuit la session d’elle-même une minute après la réinitialisation de la limite, avec le message « Continue là où tu t’étais arrêté. » La bannière indique alors quand, avec **Annuler**.
- **Utiliser une réinitialisation** : quand votre compte dispose de réinitialisations de limite, la bannière indique combien, et ce bouton en utilise une tout de suite.
- [Reprendre après les limites d’utilisation](/settings?s=general&find=Resume%20after%20usage%20limits) dans Paramètres → App → Général fait cela pour chaque session qu’une limite arrête.
  - Quand ce réglage est activé, vous ne voyez aucun avertissement dans la session. Une ligne au-dessus de la zone de message indique de qui est la limite atteinte (comme le fait la bannière), quelle limite et quand la session reprend (« Tous vos comptes Claude Code ont atteint leur limite d’utilisation », puis « Session en cours (5 h) · Reprise automatique dans 3 h 15 min. »).
  - La ligne propose **Utiliser une réinitialisation** quand vous en avez une, et **Annuler**.
  - Une session que vous avez arrêtée vous-même avec **Arrêter** ne reprend pas d’elle-même.

L’heure suit la limite : si la réinitialisation est décalée, ou si l’utilisation revient plus tôt, la session reprend à ce moment-là. Voir [Utilisation, limites et coûts](/guide/usage).

## Sessions exécutées dans VS Code ou un terminal

Les sessions interactives Claude Code et Codex sur cet ordinateur sont listées, y compris celles que vous exécutez dans VS Code, un terminal ou l’app de bureau de Claude. Tant qu’elles s’exécutent là-bas, la liste affiche « Travaille dans VS Code », « A besoin de vous dans le terminal » ou « Ouvrir dans VS Code » (un point gris), et vous pouvez suivre leur travail en direct. Si l’une d’elles vous attend là-bas, l’app ne vous le signale que si elle attend toujours une minute plus tard.

- **Reprendre une session Claude Code** : appuyez sur **Continuer ici** dans son en-tête, ou envoyez simplement un message (« Ouvrir dans VS Code — l’envoi la déplace ici »).
  - L’app demande d’abord confirmation : elle met fin à la session dans cette autre app, en interrompant ce qu’elle fait, et la reprend ici avec tout son historique.
  - Cette app l’affiche comme terminée ; vous pourrez la rouvrir là-bas plus tard.
- **Les sessions Codex** ouvertes ailleurs sont en lecture seule ici, car un seul processus Codex là-bas sert tous ses fils. Continuez-la là-bas, ou fermez-la là-bas puis reprenez-la ici.
- Le fork n’est pas proposé tant qu’une session est ouverte dans une autre app.

## Sous-agents

Un agent peut confier des parties d’un travail à des sous-agents et en récupérer les résultats. Il en existe deux sortes, et l’app indique laquelle.

![Trois sous-agents Hydor : un au travail, un en attente d’une dépendance et un terminé](images/sessions-subagents.webp)

### Les deux sortes

- Un **sous-agent Hydor** est une session à part entière que Hydor démarre, sur le même programme que son parent (un autre seulement si vous le demandez par son nom).
  - Vous pouvez l’ouvrir depuis la conversation ou le panneau du parent et lui parler.
  - Il a son propre coût et sa propre part du plafond de dépenses du parent, et sa réponse revient au parent sous forme de message.
- Un **sous-agent Claude Code** (avec Codex, un « sous-agent Codex » : le nom du programme de la session) est un sous-agent que ce programme exécute dans la session pour une courte partie de son travail.
  - Hydor les désactive dans les sessions qu’il exécute ; vous ne les voyez donc que dans les sessions exécutées dans VS Code ou dans un terminal, et dans les sessions plus anciennes.
  - Il s’ouvre depuis la conversation ou le panneau du parent, avec sa conversation complète sur sa propre page, sans ligne distincte dans la barre latérale.
  - Mais vous ne pouvez pas lui parler (son responsable, si), ce qu’il dépense compte comme la dépense du responsable, et il n’a aucune part d’un plafond de dépenses.

### Dans la barre latérale et dans la conversation

Seules les tâches que vous demandez de suivre séparément apparaissent sous leur parent (`sidebar_role: task`). Le travail interne, dont les revues contradictoires et les sous-agents du programme, reste dans la conversation et le panneau du parent. Les nouveaux enfants sont internes par défaut ; les anciens sans classification conservent leur regroupement.

- Cliquez sur le groupe de tâches pour voir ses tâches enfants.
- Les tâches enfants restent regroupées une fois terminées ; le groupe reste ouvert pendant que vous en consultez une.
- Les membres d’un essaim apparaissent comme « membres de l’essaim », ceux d’une campagne comme « membres de la campagne ».

Dans la conversation du parent, les sous-agents démarrés par un tour apparaissent ensemble dans une seule carte sous ce tour : les sous-agents Hydor dans une carte, ceux du programme (Claude Code ou Codex) dans une autre.

- Sa première ligne indique leur nombre et leur sorte, avec ce qu’ils ont en commun (« 6 sous-agents Claude Code · Sonnet 5.5 », « 3 sous-agents Hydor · Claude Code · Sonnet 5.5 », « 4 chercheurs » dans une recherche approfondie), et où ils en sont (« 5 au travail · 1 terminé », ainsi que « 1 vous attend », « 1 arrêté », « 1 en échec »).
- Cliquez sur cette ligne pour replier ou déplier la carte : elle est ouverte tant que l’un d’eux travaille ou a besoin de vous, et se replie sur cette seule ligne quand tous ont terminé.

En dessous, chaque sous-agent a une ligne :

- **Un point** de la couleur de son état : bleu pendant qu’il travaille, avec une légère pulsation ; ambre quand il a besoin de vous ; vert quand il a terminé ; gris quand il est arrêté ; rouge en cas d’échec.
- **Son titre**, et, sur un grand écran, ce qui le distingue des autres (sa sorte ou son modèle, l’agent à vous sous lequel il travaille, son niveau).
- **Où il en est** : depuis combien de temps il travaille, « Vous attend », quand il a terminé (« il y a 3 min »), « Arrêté » ou « En échec ».
- La ligne d’un sous-agent Hydor indique aussi son coût, et en pointant un sous-agent qui est monté d’un niveau, « Monté depuis » son premier niveau et la raison s’affichent.
- Cliquez sur une ligne pour ouvrir le sous-agent.

Tant que d’autres travaillent encore, les sous-agents terminés se replient sur une seule ligne, comme « 4 terminés : » suivie de leurs titres : cliquez dessus pour les voir. Les sous-agents en échec restent chacun sur leur propre ligne. Au-delà de six au travail, cinq s’affichent, avec **Afficher 3 de plus**.

Un tour qui n’a démarré qu’un seul sous-agent l’affiche comme une carte d’une ligne : son icône avec un point d’état, son titre, ce qu’il est (« Sous-agent Claude Code · Explore · Sonnet 5.5 », ou « Sous-agent Hydor · Claude Code · Sonnet 5.5 », avec l’agent sous lequel il travaille et son niveau s’il en a), et où il en est.

### Rejouer le travail de l’équipe

Ouvrez **⋯ → Relecture de l’exécution** dans la session principale pour voir le travail de ses sous-agents Hydor, y compris les membres d’un essaim ou d’une campagne, ainsi que celui des sous-agents du programme dont l’historique est enregistré.

![Relecture de l’exécution avec quatre pistes d’agents et un fichier modifié pendant des tours qui se chevauchent](images/sessions-replay.webp)

Chaque agent a sa piste. Les barres indiquent les tours enregistrés et les flèches relient les délégations et les messages. Utilisez **Lire**, **Pause**, le curseur ou la liste des événements pour parcourir la relecture. Sélectionnez une lecture ou une modification pour voir le chemin du fichier. Un indicateur de fichier partagé signale que deux agents ont accédé au même chemin pendant des tours qui se chevauchent et qu’au moins l’un d’eux l’a modifié.

Sélectionnez **Aller à la source** pour ouvrir l’étape dans la conversation ou la publication sur le tableau de l’équipe, si elle est disponible. Les nombres de jetons et le coût s’affichent s’ils figurent dans l’historique. La relecture présente l’activité récente et datée des sessions que vous pouvez lire.

### Arrêter un sous-agent

Pour en arrêter un, pointez sa ligne (ou atteignez-la avec Tab) : **Arrêter** s’affiche à la place de sa durée ; sur un écran tactile, un petit bouton d’arrêt est toujours présent.

- Un sous-agent Claude Code demande d’abord confirmation (« Arrêter ce sous-agent ? »).
- Un sous-agent Hydor s’arrête immédiatement.
- Un sous-agent Codex ne peut pas être arrêté individuellement d’ici.
- Le menu **⋯** de la carte propose **Arrêter 5 sous-agents** (avec le nombre de ceux qui peuvent l’être), qui les arrête tous sans demander.

L’appel qui a démarré un sous-agent reste une étape du travail replié du tour.

### Quand un sous-agent rend compte

Quand un sous-agent qui travaillait en arrière-plan revient, la conversation du parent affiche une ligne : « Réponse de » et son titre, ou « … a été arrêté », ou « … s’est arrêté sur une erreur », avec le début de ce qu’il a écrit.

- Cliquez dessus pour lire la réponse, et sur **Ouvrir sa session** pour y accéder.
- La réponse d’un sous-agent Codex est récupérée dans sa propre conversation quand vous ouvrez la ligne.
- Une réponse arrivée pendant que le parent travaillait encore s’affiche à sa place, entre les étapes qui la précèdent et celles qui la suivent.

### Dans la session d’un sous-agent

Dans un sous-agent Hydor, une barre au-dessus de la zone de message indique « Sous-agent de » et le titre du parent (« ses réponses y retournent »), avec **Ouvrir le parent**.

Un sous-agent Claude Code ou Codex s’ouvre aussi comme une session, en lecture seule :

- Elle montre la tâche qui lui a été confiée, ses étapes et sa réponse, en direct pendant qu’il travaille, sans zone de message ni **Reprendre** ni menu de session.
- À la place de la zone de message, une barre indique « Sous-agent Claude Code de » et le titre du parent (« ses réponses y retournent »), avec **Ouvrir le parent**.
- Tant qu’un sous-agent Claude Code travaille, **Arrêter** dans son en-tête l’arrête, après confirmation.
- Lui envoyer un message, le reprendre, le dupliquer, le transmettre ou le supprimer est refusé : son programme l’exécute dans la session de son parent, donc adressez-vous au parent.

### Un parent dont les sous-agents tournent encore

Un parent dont le propre tour est terminé alors que ses sous-agents tournent encore n’est pas fini : son point continue de « respirer » en bleu, l’anneau du bouton d’arrêt de la zone de message continue de tourner, son état indique « En cours · 2 sous-agents actifs », il n’affiche aucun marqueur « Terminé » et reste dans Actives, et vous pouvez toujours lui envoyer un message. Cela vaut pour une session Claude Code comme pour une session Codex.

Un sous-agent Hydor compte aussi comme actif tant que des sous-agents ou des tâches d’arrière-plan qu’il a démarrés (une commande, un moniteur), ou des travaux qu’il a lancés ou laissés en cours de lui-même, tournent encore après la fin de son propre tour ; son parent s’affiche donc comme au travail, et non comme terminé. Un plafond de dépenses sur le parent couvre ses sous-agents Hydor, et ce que dépense un sous-agent Claude Code ou Codex est déjà la dépense du parent. Voir [Recherche approfondie, seconds avis et plusieurs agents](/guide/research).

Un sous-agent Hydor est une session à part entière, mais il suit son responsable quand vous l’archivez, le supprimez ou le déplacez :

- Archiver le responsable archive aussi ses sessions de sous-agents, à toute profondeur, et le désarchiver rétablit celles qui avaient été archivées avec lui.
- Le supprimer les supprime, y compris les sessions archivées, après une question qui indique combien il y en a.
- Le déplacer vers un autre projet y déplace aussi ses sous-agents.

Voir [Renommer, épingler, reporter, clore, archiver ou supprimer](#rename-pin-snooze-settle-archive-or-delete).

### Le panneau de travail

Au-dessus de la zone de message, **Travail en arrière-plan** indique combien d’éléments sont en cours, en attente ou en échec. Le nombre d’éléments en attente comprend les jobs en file d’attente et les sous-agents qui attendent une autre session, un job ou une réponse.

- Touchez l’en-tête pour voir les lignes regroupées par état. Les éléments qui demandent votre intervention et les échecs apparaissent en premier. Touchez un groupe pour le déplier ou le replier. Une session Hydor affiche **Inactif** si aucun résultat n’est enregistré et qu’elle n’attend rien. **Terminé** indique que le tour s’est achevé et qu’aucune dépendance ne reste en attente.
- Touchez un sous-agent pour ouvrir sa session, ou une tâche ou un travail pour voir sa sortie.
- Ouvrez un motif lié pour voir la session qui attend votre réponse, le travail encore en cours ou la session dont la réponse est attendue. Une dépendance manquante n’a aucun enregistrement disponible. Une dépendance obsolète n’a ni résultat exploitable ni moyen connu d’avancer, par exemple si une autre session termine son tour sans répondre. Un cycle ramène l’attente à une session qui attend déjà dans la chaîne.
- Si la ligne propose **Arrêter**, utilisez ce bouton pour arrêter le sous-agent ou la tâche. L’arrêt d’une tâche demande confirmation. Pour arrêter un job, utilisez son propre menu.
- À côté de **Travail en arrière-plan**, choisissez **⋯ → Tout arrêter** et confirmez. Hydor interrompt le tour en cours, les sous-agents et les tâches qu’il peut arrêter. Les messages en file d’attente sont mis en pause. Les jobs continuent de tourner.
- Tant qu’il reste du travail en cours ou en attente, les éléments inactifs, terminés ou arrêtés sont repliés par défaut. Sinon, leurs lignes apparaissent dès l’ouverture du panneau.
- Une session ouverte dans VS Code ou dans un terminal liste ses tâches dans le panneau mais ne peut pas les arrêter.
- Les membres d’un essaim ou d’une campagne s’affichent sur leur tableau de bord, pas ici.

Les agents peuvent utiliser `session_dependencies` pour consulter l’état de leur équipe et signaler qu’ils attendent une session de leur équipe Hydor, un de leurs travaux ou une réponse à un message qu’ils ont envoyé à une autre session. Un nouveau tour efface ce signalement. Hydor continue de suivre les sous-agents, les travaux, les approbations et les messages.

### Combien tournent à la fois

Le nombre de sous-agents Hydor qu’une session exécute à la fois se règle dans [Paramètres → Capacités → Sous-agents](/settings?s=children) : ces réglages concernent les sous-agents Hydor, car les sous-agents propres à Claude Code et à Codex tournent dans leur session. Avec [Diriger avec des sous-agents](/settings?s=models&find=Lead%20with%20subagents) activé dans Paramètres → Modèles → Niveaux, l’agent principal d’une session planifie, confie des parties claires à des sous-agents sur des niveaux moins chers et vérifie leur travail.

## Des sessions qui s’écrivent entre elles

Un agent peut écrire à une autre de vos sessions, quel que soit l’agent qui y tourne (Claude Code, Codex, Custom ou un autre agent) : pour la prévenir d’un changement dans son travail, ou pour lui poser une question. Il suffit de demander : « Préviens la session qui exécute les travaux d’entraînement que ses scripts sont maintenant dans un nouveau dossier. »

- **Vous autorisez chaque message** sur une carte qui montre où il va et ce qu’il dit. Dans une session en **Accès complet**, l’agent ne demande pas.
- **Une session au travail** reçoit le message à la fin de son tour en cours.
- **Le message s’y affiche comme venant de la session expéditrice**, pas de vous : une ligne « De … » qui s’ouvre sur le message, avec **L’ouvrir** pour aller à cette session. Son agent sait que le message ne vient pas de vous, et vos propres instructions passent en premier.
- **L’autre agent peut répondre**, et sa réponse arrive dans la première session sous forme de message.
- **Vous voyez où cela en est** : le message s’affiche dans la conversation expéditrice comme **Message à…**, et une petite marque dessous le suit en direct (voir plus bas).
- **Pas aux sous-agents** : un agent écrit directement à ses propres sous-agents Hydor. Les sous-agents d’une autre session, les sessions archivées et les sessions ouvertes dans VS Code ou un terminal n’acceptent pas de messages, et un projet dont l’option **Consultable depuis d’autres projets** est désactivée n’en accepte aucun des sessions d’autres projets. Une session Antigravity CLI affiche le message pour que vous l’envoyiez.
- **Six au maximum à la suite** : entre deux sessions, six messages peuvent aller et venir, dans un sens ou dans l’autre, jusqu’à ce que vous écriviez dans l’une d’elles ; votre propre message dans l’une ou l’autre session remet le compte à zéro. Au-delà, on dit à l’agent de vous indiquer ce qui reste à faire. Une limite de sécurité de 60 messages par heure depuis une même session s’y ajoute. Les messages qu’un agent envoie à ses propres sous-agents Hydor ne comptent pas.

### Où en est un message vers une autre session

L’étape affiche dessous une marque qui se met à jour toute seule :

- **✓ En attente** : il attend la fin du tour en cours de l’autre session.
- **✓✓ Remis** : il est entré dans le tour de l’autre agent.
- **Y travaille : …** : ce tour est en cours, avec ce que fait la session en ce moment (les mêmes mots que **sessions_at_work** et la barre latérale).
- **Répondu** : l’autre session a répondu avec `message_session`, pendant ce tour ou juste après. Cliquez dessus pour aller à la réponse dans la conversation.
- **Terminé, sans réponse** : le tour s’est terminé et l’autre session n’a rien répondu.
- **Arrêtée :** (en rouge) : le tour s’est terminé sur une erreur, avec la première ligne de l’erreur (sans les liens, clés, adresses et chemins).
- **Limite d’utilisation, retour vers 21:00** (en ambre) : une limite d’utilisation l’a arrêtée, et avec **Reprendre après les limites d’utilisation** activé, elle reprend alors. Sans heure, Hydor ne la reprendra pas de lui-même.

Cliquez sur le nom de la session pour l’ouvrir.

L’agent expéditeur n’est pas prévenu à chaque étape : seulement quand le message **s’est arrêté sur une erreur** ou **a atteint une limite d’utilisation**, il reçoit une courte note de l’app, affichée dans sa conversation comme une ligne discrète, et peut alors répondre. Rien n’est envoyé pour **Terminé, sans réponse**. Un agent peut consulter l’état lui-même : `message_session` renvoie l’identifiant du message, et avec `status` (un identifiant, ou la clé ou le lien d’une session), il indique où en sont les messages qu’il a envoyés.

## Adresser d’autres sessions avec &

Écrivez **&** dans la zone de message pour envoyer le même message à d’autres de vos sessions : « Ce changement du schéma est-il sans risque pour &Data-cleanup ? » L’agent d’ici reçoit votre message comme d’habitude ; les sessions que vous nommez en reçoivent une copie.

1. Saisissez **&**. Une liste de vos autres sessions s’ouvre, avec vos [agents qui gardent une conversation](/guide/agents#an-agent-with-a-conversation-of-its-own) ; saisissez une partie d’un titre pour la restreindre. Les sessions du même checkout que celle-ci viennent en premier, puis celles qui sont au travail, puis les autres selon leur activité récente.
2. Choisissez-en une avec ↑ ↓ puis Entrée ou Tab (ou d’un clic). Son titre court s’écrit dans le message sous la forme **&Titre-court**, et la zone l’affiche sous **Va aussi à**, où sa croix × la retire. Vous pouvez nommer jusqu’à 5 sessions dans un message.
3. Envoyez. Chaque session nommée reçoit votre message **comme le vôtre** : il s’y affiche comme **De vous, dans « … »** avec **Y retourner** pour revenir ici, et son agent le traite comme une demande de votre part, pas comme la note d’un collègue. Un agent qui garde une conversation le reçoit dans sa **Boîte de réception**.

Ce qui se passe ensuite :

- **Chaque copie a sa marque** : sous votre message, une ligne par session nommée suit sa copie en direct, avec les mêmes états que [pour un message vers une autre session](#how-a-message-to-another-session-is-going) : **En attente**, **Remis**, **Y travaille : …**, **Répondu**, **Terminé, sans réponse**, **Arrêtée :** avec l’erreur, ou **Limite d’utilisation, retour vers 21:00**. Cliquez sur le nom de la session pour l’ouvrir.
- **Les réponses reviennent** : quand le tour de la session nommée qui a pris votre copie se termine, sa dernière réponse arrive ici comme un message **De cette session**, comme les messages entre sessions, et l’agent de cette session l’entend comme n’importe quel autre. **Répondu** sous votre message y mène. Rien ne revient d’un tour arrêté sur une erreur ou que vous avez arrêté.
- **L’agent d’ici sait qui l’a reçu aussi** : votre message porte une ligne, que la page n’affiche pas, qui nomme les sessions ayant reçu une copie.
- **Pas de limite de chaîne** : vous avez écrit le message, donc il ne compte dans aucune limite de [six messages à la suite](#sessions-that-write-to-each-other), et une copie et sa réponse ne comptent pas non plus.
- **Qui vous pouvez nommer** : les mêmes sessions que celles où un agent peut écrire. Les sessions archivées, les sous-agents, les sessions ouvertes dans VS Code ou un terminal, les projets dont l’option **Consultable depuis d’autres projets** est désactivée et les [sessions confidentielles](#keep-a-session-confidential) ne figurent pas dans la liste. Une session au travail prend la copie à la fin de son tour.
- **& dans du code est du texte ordinaire** : entre `` `accents graves` `` ou dans un bloc de code, & ne nomme personne, et au milieu d’un mot (« R&D ») il ne fait rien.

Le message d’un agent à une autre session est différent : il part **de cet agent** et compte dans la limite. Voir [Des sessions qui s’écrivent](#sessions-that-write-to-each-other).

## Des sessions qui se connaissent

Quand une session démarre, et à chaque message suivant, Hydor informe son agent de vos **autres** sessions qui touchent à son travail, pour que deux d’entre elles ne modifient pas les mêmes fichiers et ne fassent pas deux fois la même tâche. Il ne les liste jamais toutes : il regarde les récentes (celles qui travaillent en ce moment, qui ont des travaux en cours ou qui ont été actives dans les 3 dernières heures) et les classe selon :

- **Où elles travaillent** : d’abord le même checkout, puis le même dépôt dans un autre worktree, puis le même projet.
- **Ce qui peut entrer en conflit** : les fichiers qu’elles ont modifiés sans les avoir commités, surtout ceux que cette session a aussi modifiés.
- **Si elles travaillent en ce moment**, ou ont des travaux ou des exécutions en cours.
- **La ressemblance de leur tâche**, par le sens (avec les vecteurs de sessions de la zone de recherche, quand **Recherche par le sens** est activée dans [Paramètres → Mémoire](/settings?s=memory)) et par les mots.

Seules les quelques sessions les mieux classées sont signalées, cinq au plus. Chacune vient avec ce qu’elle fait maintenant, son étape du plan, ses travaux et ses fichiers non commités, et l’agent est invité à se coordonner avec `message_session` et à laisser tranquilles les modifications de l’autre session. Un message ultérieur ne mentionne que ce qui est nouveau. Une session d’un autre projet ne compte que si sa tâche ressemble beaucoup à celle-ci (travail en double).

Au démarrage d’une session dans un projet Git, l’agent reçoit, en plus du classement, une courte liste de vos autres sessions qui répondent aux critères dans le même dépôt, y compris celles qui travaillent dans d’autres worktrees. Pour chaque session, la liste indique la branche actuellement extraite, son identifiant et sa tâche. Les sessions en cours ou actives dans les 3 dernières heures (le délai par défaut) peuvent y figurer même si leurs tâches sont sans rapport. L’agent peut se coordonner avec `message_session` et consulter les branches à la demande avec `sessions_at_work` et `branches: true`.

- **À demander quand vous voulez** : les agents disposent aussi d’un outil `sessions_at_work` qui donne le même classement à la demande. Il accepte quelques mots à chercher, tous les projets au lieu du seul projet courant, le nombre d’heures à remonter (de 1 à 48, 3 par défaut), le nombre de sessions à montrer (10 par défaut, 25 au plus) ou une session en détail : son plan, ses demandes et les fichiers qu’elle a modifiés ces dernières 24 heures.
- **Un avertissement avant un conflit** : quand un agent modifie un fichier qu’une autre session en cours de travail a modifié sans le commiter, il est averti. Claude Code l’entend juste avant la modification, Custom avec la réponse de la modification, et Codex et les autres agents avec leur prochaine étape qui appelle Hydor, ou avec le message suivant. Chaque fichier et chaque autre session ne sont signalés qu’une fois, et la modification n’est jamais bloquée.
- **Qui est laissé de côté** : une [session confidentielle](#keep-a-session-confidential) n’est jamais signalée, pas plus que les sessions d’une autre personne. Les sous-agents Hydor d’une session et son responsable sont laissés de côté (le panneau **Travail en arrière-plan** et `child_sessions` s’en chargent), mais les autres sous-agents du même responsable sont inclus, car ils partagent un checkout.
- **Toujours actif** : il n’y a aucun réglage pour cela.

## Tout ce que contient le menu de la session

Le bouton ⋯ en haut à droite d’une session ouvre son menu. Certains éléments n’apparaissent que lorsqu’ils s’appliquent ; celui d’une [session confidentielle](#keep-a-session-confidential) n’a ni **Partager un lien en lecture seule**, ni **Ouvrir une pull request**, ni **Ouvrir un navigateur**, ni **Comptes connectés**, ni **En faire une automatisation**, ni **Enregistrer comme app**, et sa mémoire reste désactivée.

![Le menu de la session : Renommer, Épingler, Reporter, Notifications, Clore, Dupliquer, Définir un objectif, Second avis, Ajouter un plan, Partager un lien en lecture seule, Exporter, Dossier et code, Paramètres de la session, Plus, Zoom, Archiver et Supprimer](images/sessions-menu.webp)

**Garder la session en ordre**

- **Renommer** : modifiez le titre directement.
- **Zoom** : **−**, le niveau et **+**, pour [la conversation](#zoom-in-and-full-screen) sur cet appareil ; cliquez sur le niveau pour revenir à 100 %.
- **Épingler en haut** / **Désépingler**.
- **Reporter** (un sous-menu d’horaires), ou **Annuler le report (de retour à …)** tant qu’elle est reportée.
- **Notifications** (un sous-menu) : **Tout**, **Seulement quand il faut mon intervention** ou **Aucun**, puis pour combien de temps (voir [Mettre une session ou un projet en sourdine](/guide/inbox#mute-a-session-or-a-project)).
- **Clore : terminé pour le moment** : arrête l’agent et marque la session comme lue (pas pendant qu’un tour est en cours).
- **Archiver** / **Désarchiver** : avec ses sessions de sous-agents Hydor.
- **Supprimer la session** : supprime son historique du disque, ainsi que celui de ses sessions de sous-agents Hydor, après votre confirmation.

**Travailler avec la conversation**

- **Dupliquer** : une nouvelle session à partir de cette conversation (Claude Code, Codex, Custom).
- **Continuer dans** (ou **Continuer dans Codex**, **Continuer dans Claude Code**, …) : reporte la conversation vers un autre agent (Claude Code, Codex, Custom, Antigravity CLI, Grok Build, ou un autre agent ajouté).
- **Définir un objectif** : l’agent et vous convenez de vérifications, et il travaille tour après tour jusqu’à ce qu’elles soient respectées ; tous les agents ; tant qu’aucun objectif n’est défini. Voir [Objectifs](/guide/goals).
- **Ajouter un plan**, ou **Afficher le plan** / **Replier le plan** une fois que la session en a un : le [plan](#the-plan) au-dessus de la conversation.
- **Second avis** : le modèle d’une autre entreprise vérifie le travail d’un tour par rapport à ce que vous aviez demandé, et ses observations s’affichent sous ce tour. Voir [Recherche approfondie, seconds avis et plusieurs agents](/guide/research).
- **Partager un lien en lecture seule**.
- **Exporter** (un sous-menu) : **Exporter en Markdown**, **Copier en Markdown** et **Conserver comme document**. Voir [Exporter une conversation](#export-a-conversation).

**Dossier et code** (un sous-menu, pour les sessions avec un dossier) :

- **Relire les modifications** : ce que la branche modifie, fichier par fichier.
- **Ouvrir une pull request**, ou **Pull request #12** quand il y en a une.
- **Worktree : agent/…** : la boîte de dialogue du worktree (sessions dans un worktree).
- **Parcourir le dossier** : ouvre Fichiers sur le dossier de la session.
- **Afficher dans le Finder**, **Afficher dans l’Explorateur de fichiers** ou **Afficher dans le dossier** : dans l’app de bureau, le dossier de la session sélectionné dans le gestionnaire de fichiers du système (voir [Travailler avec des fichiers et des dossiers](/guide/files-git#work-with-files-and-folders)).
- **Ouvrir un terminal ici** : Un nouveau terminal démarre dans le worktree de la session si elle en possède un, sinon dans son dossier de travail. Il s’ouvre dans le panneau du bas sur ordinateur ou sur la page Terminal sur téléphone.

**Paramètres de la session** (un sous-menu) :

- **Mémoire**, avec **Activé** ou **Désactivé** à côté : active ou désactive la mémoire pour cette session (« Désactivée pour tous » quand la mémoire est désactivée dans les Paramètres). Voir [Mémoire](/guide/memory).
- **Plafond de dépenses**, avec le plafond à côté : définissez-le, modifiez-le ou relevez-le, et choisissez à quel moment l’app vous demande en cours de route (**Me demander à**). Voir [Utilisation, limites et coûts](/guide/usage).
- **Règles** : toutes les règles qui s’appliquent à la session, ses propres règles à ajouter, et **Tester une règle**. Voir [Règles : ce que les agents ont le droit de faire](#rules-what-agents-may-do).
- **Comptes connectés** : activez ou désactivez chaque compte connecté pour cette session seulement. Voir [Apps connectées, clés et outils](/guide/connections).
- **Essaim**, avec **Désactivé**, **Activé** ou **Campagne** à côté : ouvre une boîte de dialogue pour activer ou désactiver un essaim ou une campagne dès votre prochain message. Voir [Recherche approfondie, seconds avis et plusieurs agents](/guide/research#set-a-swarm-on-a-hard-problem).
- **Recherche approfondie**, avec **Désactivée** ou le nombre de recherches à côté : ouvre une boîte de dialogue pour activer, désactiver ou modifier une recherche approfondie dès votre prochain message. Voir [Recherche approfondie, seconds avis et plusieurs agents](/guide/research#turn-it-on). (Essaim et Recherche approfondie ne s’affichent pas pour une session confidentielle, ni pour une session démarrée par une autre session.)
- **Agent**, avec son nom à côté : ouvre la page de l’agent (sessions avec un agent). La zone de message permet d’en changer.

**Plus** (un sous-menu) :

- **Ouvrir un navigateur** / **Afficher le navigateur** : le navigateur des agents pour cette session, que vous pouvez observer et dont vous pouvez prendre le contrôle. Voir [Recherche et navigateur](/guide/web).
- **En faire une automatisation** : le modèle d’appoint lit la session et en tire un brouillon de tâche planifiée ; modifiez ce que vous voulez, essayez-la avec une exécution de test, puis enregistrez. Voir [Tâches planifiées](/guide/tasks).
- **Enregistrer comme app** : démarre une nouvelle app à partir de cette session. Voir [Apps](/guide/apps).
- **Compacter la conversation** (Claude Code et Codex).
- **Copier la commande de reprise du CLI** : la commande pour poursuivre cette session dans un terminal.
- **Arrêter le processus de l’agent** (tant que l’agent tourne et qu’aucun tour n’est en cours).

## Utiliser l’espace de travail de la session

Ouvrez le **Terminal** ou le **Navigateur** de cette session pour travailler à côté de sa conversation. Réglez la **Largeur de l’espace de travail** dans une fenêtre large ou la **Hauteur de l’espace de travail** dans une fenêtre étroite ; l’outil et les deux tailles sont mémorisés pour cette session sur cet appareil. Le terminal démarre dans le worktree s’il existe, sinon dans le dossier de travail, et se reconnecte après rechargement. Les onglets du navigateur restent liés à leur session.

![QA](images/session-workspace-compact.webp)

## Demander à un agent

- « Comment joindre une capture d’écran à une nouvelle session ? »
- « Comment voir l’image qu’Antigravity CLI a lue ? »
- « Que reste-t-il à faire dans ce plan et quelles étapes nécessitent mon intervention ? »
- « Comment ouvrir la conversation à partir d’une demande dans ma boîte de réception ? »
- « Démarre une session Claude Code dans ~/code/blog dans un nouveau worktree qui ajoute un flux RSS, avec un plafond de dépenses de 5 $. »
- « Préviens-moi quand cette session aura dépensé 2 $, puis de nouveau à 4 $. »
- « Quelles sessions se sont terminées depuis ce matin ? Règle celles qui sont terminées et archive celles de la semaine dernière. »
- « Pourquoi cette session indique-t-elle Échec, et que dois-je envoyer pour réessayer ? »
- « Zoome la conversation à 125 % sur cet appareil. »
- « Le texte de mes sessions est petit sur mon portable : agrandis la conversation. »
- « Combien a coûté le dernier tour de cette session, et quelle part vient du cache ? »
- « Mets en veille la session sur les formulaires d’impôts jusqu’à lundi, 9 h. »
- « Coupe les notifications de cette session pendant une heure, mais préviens-moi si elle a besoin d’une approbation. »
- « Nomme mes nouvelles sessions en plaçant la date au début. »
- « Déplace cette session dans mon projet Thèse, et archive les sessions qu’elle a démarrées une fois qu’elles sont terminées. »
- « Mets le graphique des ventes et les chiffres clés que tu viens de me montrer sur mon tableau de bord Boutique. »
- « Crée une branche à partir de la session des notes de version et essaie une version plus courte. »
- « Que fait chacune de mes sessions en cours en ce moment, et laquelle semble bloquée ? »
- « Fais un plan pour ce refactoring, et coche chaque étape quand tu l’as terminée. »
- « Que reste-t-il dans le plan de cette session, et quelle étape a besoin de moi ? »
- « Montre les versions précédentes du plan de cette session et reviens à celle d’avant ma dernière modification. »
- « Quels messages ai-je épinglés dans cette session, et que disent-ils ? »
- « Épingle mon premier message de cette session. » (Les agents ne peuvent pas épingler : ils vous disent d’appuyer sur **Épingler** sous le message.)
- « Passe la session “Nettoyage des données” sur Accepter les modifications et envoie : continue avec le fichier suivant. »
- « Continue cette conversation dans Codex et garde-la dans la même session. »
- « Quelles autorisations Codex utilisera-t-il si je continue cette conversation là-bas ? »
- « Envoie cette correction dans ma session Custom en cours ; si elle date d’avant la mise à jour, mets-la en file d’attente jusqu’à la fin du tour. »
- « Envoie “vérifie le déploiement” à cette session demain à 9 h. »
- « Chaque jour ouvré à 9 h, demande à cette session l’état du build, jusqu’à la fin du mois. »
- « Quels messages attendent d’être envoyés plus tard dans cette session ? Annule celui de lundi. »
- « Que signifie l’anneau qui tourne sur Arrêter ? »
- « Après avoir choisi Tout arrêter, comment envoyer un seul message de la file et laisser les autres en pause ? »
- « Quel sous-agent a besoin de moi et lesquels attendent une autre session ou un travail ? »
- « Parmi ces sous-agents, lesquels Hydor a-t-il démarrés, et lesquels Claude Code ? »
- « Ouvre le sous-agent qui a écrit les tests. »
- "Rejouez le travail de cette équipe et montrez-moi où deux agents ont accédé au même fichier."
- « Préviens la session que le retriever a été déplacé par les scripts d’évaluation, et dis-moi si elle s’arrête ou atteint sa limite. »
- « La session à laquelle j’ai écrit tout à l’heure a-t-elle répondu à mon message ? »
- « Lie la pull request que tu as ouverte dans ta réponse, pour que je voie si elle est fusionnée et si ses vérifications passent. »
- « À quelles sessions puis-je m’adresser avec & depuis celle-ci, et lesquelles sont au travail ? »
- « J’ai envoyé ma question à la session des données avec & : qu’a-t-elle répondu ? »
- « Une autre session travaille-t-elle en ce moment dans ce dépôt, et l’une d’elles modifie-t-elle des fichiers que je m’apprête à éditer ? »
- « Laquelle de mes sessions des dernières 24 heures a touché aux fichiers de `server/` ? Montre-moi celle qui ressemble le plus à cette tâche. »
- « Quelles branches mes sessions actives ou récentes utilisent-elles dans ce dépôt, y compris dans les autres worktrees ? Montrez-moi l’identifiant et la tâche de chaque session. »
- « Explique comment fonctionne une pompe à chaleur, avec un diagramme du cycle et une image d’une pompe. »
- « Compare les trois liseuses dans un tableau et choisis-en une pour moi. »
- « Garde notre conversation sur les vélos électriques comme document dans mon projet Thèse. »
- « Montre sur une carte les meilleurs restaurants de ramen près de la gare de Shibuya. »
- « Interroge-moi sur la Révolution française : cinq questions. »
- « Donne-moi des exercices d’entraînement sur la résolution des équations du second degré, avec des indices. »
- « Annote ma dissertation avec ce qu’il faut corriger, et donne-moi la version corrigée. »
- « Vérifie les faits de ces cinq affirmations de l’article. »
- « Laisse-moi essayer cet extrait de code Python et le modifier. »
- « Lesquels de mes modèles peuvent exécuter une session confidentielle, et lequel serait utilisé ? »
- « Démarre une session confidentielle dans ~/reviews/4711 qui relit l’article qui s’y trouve pour ICLR. »
- « Pourquoi ma session confidentielle ne peut-elle pas faire de recherche sur le web, et qu’est-ce qui fonctionne encore ? »
- « Montre pourquoi les poids d’attention ont une somme égale à 1, avec les équations et un exemple numérique. »
- « Fais un graphique de l’onglet Ventes de ma feuille de calcul des chiffres de la boutique par mois, une ligne par région, et garde-le à jour. »
- « Pourquoi ma nouvelle session m’a-t-elle demandé s’il fallait d’abord construire la mémoire du projet, et que se passe-t-il si je choisis Démarrer maintenant ? »
- « Pourquoi ma session est-elle encore en cours après la réponse de l’agent ? »
- « Puis-je suivre dans Hydor pendant qu’une session Codex s’exécute dans VS Code ? »
- « Dites à ma session Codex que ses scripts d’entraînement sont maintenant dans un nouveau dossier, et demandez-lui si ses tâches tournent encore. »
- « Crée une règle pour toutes les sessions : ne jamais pousser sur main dans algoprog/hydor. »
- « Parmi mes règles, lesquelles empêcheraient `git push --force origin main` dans cette session ? »
- « Pourquoi ma règle sur l’envoi d’e-mails indique-t-elle Non appliquée ici pour Grok Build ? »

- "Expliquez quel dossier ouvre le terminal du menu de session lorsque cette session utilise un worktree."

- « Pourquoi une réponse terminée apparaît-elle encore en cours ? »

- "Pourquoi Codex continue-t-il après un ancien événement d’inactivité ?"

- "Comment redimensionner le terminal ou le navigateur de la session sur un écran étroit ?"

- "Pourquoi Options devient-il une icône dans un volet de session étroit ?"

Une session continue de travailler tant que son programme a des commandes inachevées, même entre deux réponses. Ces commandes comptent comme travail en arrière-plan, y compris dans une session enfant. Les commandes terminées ne comptent plus ; un ancien décompte ne maintient pas actif un programme arrêté ou en échec.

- Pourquoi ma session travaille-t-elle encore après la réponse de l’agent ?

- "Pourquoi cette session n’a-t-elle pas pu créer une connexion privée ?"

- "Pourquoi la commande de cette session confidentielle a-t-elle indiqué une absence d’accès au réseau ?"

- “Comment dessiner sur cette capture et vous envoyer les changements ?”
