# Custom, l’agent propre à l’app

Custom est l’agent propre à Hydor : il exécute les modèles de vos forfaits Claude, ChatGPT et Grok, ainsi que tout modèle que vous ajoutez, via OpenRouter, Ollama, vLLM ou un autre serveur compatible OpenAI, avec les mêmes outils, compétences et connexions que Claude Code et Codex. Ce sujet présente ce qu’il sait faire, ses modes d’autorisation et la façon dont il vérifie les commandes, le mode automatique, le bac à sable pour les commandes, les objectifs, la manière dont il gère les longs travaux et les modèles plus faibles, ainsi que ses paramètres.

![Paramètres → Modèles : le modèle d’appoint, et les modèles sur cet ordinateur](images/custom.webp)

## Ce qu’est Custom, et quand l’utiliser

Claude Code n’exécute que les modèles d’Anthropic, et Codex que ceux d’OpenAI. Custom exécute aussi les modèles de vos forfaits Claude, ChatGPT et Grok, via les connexions de Claude Code, de Codex et de Grok Build sur cet ordinateur. Il exécute également tout modèle que vous configurez dans [Paramètres → Agents → Modèles](/settings?s=models) : des modèles ouverts sur votre propre ordinateur, des modèles bon marché ou gratuits via OpenRouter, ou un serveur à vous.

Il n’y a rien à configurer pour les modèles de vos forfaits. Dès qu’un programme est connecté, le menu **Modèle** de Custom propose ses modèles sous **Vos abonnements** :

| Connecté sur cet ordinateur | Le menu **Modèle** de Custom propose |
| --- | --- |
| Claude Code | Claude Opus, Fable, Sonnet et Haiku |
| Codex, avec ChatGPT | les modèles que liste votre forfait ChatGPT |
| Grok Build, avec un forfait Grok | les modèles que Grok liste pour ce forfait |

Ils utilisent l’utilisation de votre forfait, pas une clé d’API. Voir [Agents, comptes et modèles](/guide/agents-models#where-customs-models-come-from) pour l’origine des modèles de Custom et pour en ajouter d’autres.

Utilisez Custom lorsque vous voulez :

- un modèle qui ne quitte jamais votre ordinateur (Ollama ou vLLM), ou une session entière qui reste de même :
  - une [session confidentielle](/guide/sessions#keep-a-session-confidential) s’exécute toujours sur Custom ;
  - elle n’utilise que des modèles de cet ordinateur ou de votre propre réseau, jamais ceux de vos forfaits, qui s’exécutent sur les serveurs d’Anthropic, d’OpenAI ou de xAI ;
- un modèle précis, comme DeepSeek, Qwen, GLM ou Kimi ;
- les outils et les règles de Custom avec un modèle de votre forfait Claude, ChatGPT ou Grok, ou limiter les coûts, ou continuer à travailler quand un de vos forfaits est épuisé (avec un modèle venu d’ailleurs).

Il aide pour tout : recherche, rédaction, documents et tâches du quotidien. Dans un projet de code (un dossier contenant un `package.json`, un `Cargo.toml`, un dépôt git, etc.), il travaille comme un ingénieur soigneux : il lit avant de modifier, suit les instructions propres au projet, et exécute les tests et les vérifications du projet avant de dire que c’est terminé.

Custom lit les fichiers `AGENTS.md` ou `CLAUDE.md` du projet et suit vos [Consignes des agents](/guide/guidelines), comme les autres agents.

## Démarrer une session Custom

Vous choisissez Custom dans le menu **Options → Fonctionne avec** de la page de démarrage, puis un modèle sous **Modèle**.

![Le menu Agent de la page de démarrage : Claude Code, Codex et Custom (« Any model: OpenRouter, Ollama, vLLM »), où il s’exécute, et Modèles pour Custom](images/custom-agent.webp)

1. Sur la page de démarrage, cliquez sur **Options → Fonctionne avec** et choisissez **Custom** (« Any model: OpenRouter, Ollama, vLLM »).
2. Cliquez sur **Modèle** et choisissez l’un de vos modèles, ou **Automatique** quand le menu le propose.
   - Les niveaux de Custom se remplissent d’eux-mêmes à partir des modèles dont il dispose : ceux de votre forfait Claude, puis de votre forfait ChatGPT, puis de votre forfait Grok, puis ceux que vous avez ajoutés et qui ne sont pas sur cet ordinateur.
   - Dès que son niveau Meilleur désigne un modèle, une session en mode Automatique démarre dessus et dirige les sous-agents (voir [Niveaux : un modèle pour chaque type de tâche](/guide/agents-models#tiers-a-model-for-each-kind-of-job)).
   - Si la liste est vide, ajoutez d’abord un modèle : **Options → Fonctionne avec** → **Modèles pour Custom**.
3. Sous **Options**, choisissez **Autorisations** (voir [Choisir ce que Custom peut faire sans demander](#choose-what-custom-may-do-without-asking)). **Effort** est proposé pour un modèle qui raisonne ; pour les autres modèles, Custom n’a pas de réglage d’Effort. Ce qui est proposé dépend du modèle :
   - un modèle de votre forfait Claude, ChatGPT ou Grok : les efforts que son programme liste pour lui (tant que **Par défaut** est choisi, ceux du programme) ;
   - un [modèle OpenRouter](/guide/agents-models#effort-for-openrouter-models) : les efforts qu’OpenRouter liste pour lui (moyen tant que **Par défaut** est choisi) ;
   - le modèle d’un [point d’accès](/guide/agents-models#other-openai-compatible-endpoints) : ses **Niveaux d’effort**, quand le point d’accès indique qu’il raisonne ou que vous réglez son **Effort de raisonnement** sur **Oui**.
4. Saisissez la tâche et appuyez sur Entrée.

Un modèle de cet ordinateur servi par vLLM démarre la première fois qu’une session l’utilise ; la session affiche « Starting … with vLLM (the first time takes a minute or two)… ».

Pendant que Custom travaille :

- Un message que vous envoyez rejoint le tour en cours à la prochaine étape du modèle, une fois terminés les outils en cours d’exécution. **Envoyer maintenant** sur un message en attente fait la même chose.
- Vous pouvez aussi mettre des messages en file d’attente pour qu’ils attendent la fin du tour.
- Vous pouvez changer de modèle depuis le menu sous la zone de message. Custom utilise le nouveau modèle dès son étape suivante, même au milieu d’un tour.

## Ce que Custom sait faire

- **Fichiers** : les lire (le texte avec les numéros de ligne, une partie d’un long fichier à la fois, le contenu d’un dossier), en créer, les réécrire et les modifier, lister des dossiers, et trouver des fichiers par leur nom ou par leur contenu.
  - Avant de réécrire entièrement un fichier qu’il n’a pas lu dans cette session, il doit d’abord le lire.
- **Documents** : les fichiers PDF, Word, Excel, PowerPoint, OpenDocument, RTF et EPUB sont lus comme du texte.
- **Images** : les images que vous joignez, les fichiers image qu’il ouvre, et les images provenant de pages web ou d’outils.
  - Un modèle qui voit les images reçoit l’image (pour le modèle d’un point d’accès, quand le point d’accès l’indique ou que vous réglez **Voit les images** sur **Oui**).
  - Pour un modèle qui ne les voit pas, le modèle d’appoint la décrit (voir [Images pour les modèles qui ne voient pas](#images-for-models-that-dont-see)).
- **Commandes** : exécuter des commandes shell dans le dossier de la session, pendant deux minutes par défaut et dix au maximum.
  - Les serveurs, les observateurs de fichiers et les autres commandes qui continuent de tourner passent en arrière-plan : Custom lit leur sortie quand il en a besoin, et peut les arrêter.
  - Elles s’arrêtent aussi quand Custom se ferme, et son tour suivant est informé de celles qui tournent encore.
- **Pages web** : récupérer une page sous forme de texte propre, avec ses titres, ses liens, ses listes et ses tableaux ; les PDF et les fichiers Office en ligne sont lus comme du texte.
  - Il n’atteint que les adresses publiques ; pour cet ordinateur ou son réseau, il utilise une commande comme `curl`.
- **Un plan** : pour un travail en plusieurs étapes, il tient une liste de contrôle, affichée dans la session, et coche les éléments au fur et à mesure.
- **Compétences** : il charge les compétences adaptées à la tâche : celles du projet, les vôtres (les dossiers de compétences de Claude Code et de Codex) et la [bibliothèque de compétences](/guide/skills) de l’app.
  - Il les connaît par groupe et par nom, et peut aussi en chercher une d’après la nature du travail, en quelques mots.
- **Serveurs MCP** : ceux propres à Custom, ajoutés dans [Paramètres → Serveurs MCP](/settings?s=mcp) (voir [Ajouter un serveur](/guide/connections#add-a-server)), et ceux configurés pour Claude Code (pour tous les dossiers et pour ce dossier), dans le `.mcp.json` du projet et dans Codex.
  - Un nom réservé à Custom l’emporte.
  - Pour un serveur qui demande une connexion dans le navigateur, la connexion se fait là-bas (voir [Se connecter à un serveur](/guide/connections#sign-in-to-a-server)).
- **Les outils propres à l’app** : la recherche web, le navigateur, la mémoire, les pages, vos [connexions](/guide/connections) et le reste, comme tous les agents d’ici en disposent.

Chaque étape s’affiche dans la session avec un nom clair (« Read index.ts », « Edit README.md », « Fetch https://… »), avec son diff ou sa sortie à un clic.

## Choisir ce que Custom peut faire sans demander

Le réglage **Autorisations** (sous **Options** sur la page de démarrage, ou dans le menu sous la zone de message d’une session) décide de ce que Custom fait de lui-même. Maj+Tab dans la zone de message passe au mode suivant.

![Le menu Autorisations : Demander, Accepter les modifications, Automatique, Accès complet et Plan](images/custom-permissions.webp)

| Mode | Avance seul | Demande d’abord |
| --- | --- | --- |
| **Demander** (par défaut) | Les commandes qui se contentent de regarder (`ls`, `cat`, `git status` et similaires) | La modification de fichiers et l’exécution de commandes |
| **Accepter les modifications** | Les modifications de fichiers dans le dossier de la session, et les commandes qui se contentent de regarder | L’exécution de commandes, et tout ce qui est hors du dossier |
| **Automatique** | Les étapes courantes | Les étapes risquées, après une vérification rapide : voir [Mode automatique](#auto-mode) |
| **Accès complet** | Tout : aucune demande d’approbation et aucun [bac à sable](#the-sandbox-for-commands) pour les commandes | Rien |
| **Plan** | Lire et planifier uniquement | Rien : il ne peut ni modifier de fichiers ni exécuter de commandes, et n’utilise que des outils de lecture |

- **Accès complet** inclut les commandes d’administrateur et les modifications hors du dossier. Elles utilisent les droits de votre compte sur l’ordinateur : cela n’accorde pas un accès administrateur que votre compte n’a pas. Les sessions confidentielles conservent tout de même leurs restrictions réseau.
- **Plan** se termine par un plan numéroté. Pour l’appliquer, passez à un autre mode et dites-lui de continuer.
- En dehors de l’Accès complet, certaines commandes demandent toujours : voir [Commandes qui demandent toujours](#commands-that-always-ask).

## Approuver ou refuser ce que Custom veut faire

Quand Custom a besoin de votre accord, une carte apparaît dans la session (et dans la [boîte de réception](/guide/inbox)). Son titre indique ce que fait l’étape et pourquoi elle demande, par exemple « Edit /home/you/notes/plan.md — it changes files outside the session folder ». Pour une commande, la carte affiche la commande entière.

![Une carte demandant d’exécuter une commande, avec Autoriser, Toujours autoriser npm run build et Rejeter](images/custom-approval.webp)

- **Autoriser** laisse cette étape s’exécuter, une seule fois.
- **Toujours autoriser …** la laisse s’exécuter, ainsi que les étapes similaires désormais dans cette session, sans demander. Le bouton indique ce qu’il couvre : « Always allow npm run build … », « Allow all edits », « Always allow reading in ~/data », « Always allow changes in ~/site ».
- **Rejeter** arrête cette étape. Custom est informé que vous avez refusé, et de ne pas réessayer.

Comment fonctionne **Toujours autoriser** pour les commandes :

- Custom découpe une commande en ses parties (à `&&`, `;`, `|` et ainsi de suite) et vérifie chacune d’elles.
- Une règle couvre la commande pour laquelle elle a été créée, d’après ses premiers mots (`git status`, `npm run build`, `docker compose up`), si bien que rien ne peut se glisser après `&&`.
- Les commandes qui se contentent de regarder n’ont jamais besoin de règle.

**Toujours autoriser** n’est pas proposé quand cela ne peut pas être sûr :

- pour du code donné directement dans la commande (comme `python -c "…"`) ;
- pour un fichier dont le nom ne peut pas être connu à l’avance ;
- pour une commande qui ne peut pas être lue avec certitude ;
- pour les commandes risquées, qui demandent à chaque fois.

## Commandes qui demandent toujours

En dehors de l’Accès complet, ces étapes vous demandent à chaque fois, mode Automatique compris, quoi que vous ayez autorisé auparavant :

- l’exécution en tant qu’administrateur (`sudo` et similaires) ;
- la suppression de fichiers hors du dossier de la session, la suppression du dossier de la session lui-même, ou la suppression de fichiers dont il ne peut pas donner le nom à l’avance ;
- l’envoi d’un téléchargement directement dans un shell, ou l’exécution immédiate d’un téléchargement ;
- l’écriture de données brutes sur un disque, le formatage ou le repartitionnement d’un disque ;
- l’arrêt ou le redémarrage de l’ordinateur ;
- la modification des tâches planifiées (`crontab`) ;
- la modification des droits ou des propriétaires de toute une arborescence de dossiers ;
- la modification des clés SSH, ou des paramètres et des fichiers de démarrage de votre dossier personnel (comme `.bashrc` ou `~/.config`), sauf si la session travaille dans ce dossier.

## Fichiers hors du dossier et fichiers contenant des clés

En modes Demander, Accepter les modifications et Plan, Custom demande avant de lire ou de modifier des fichiers hors du dossier de la session (le dossier temporaire ne compte pas). **Toujours autoriser** couvre alors ce dossier, en lecture ou en modification.

Les fichiers qui contiennent des clés ou des mots de passe demandent avant d’être lus ou modifiés, y compris dans le dossier :

- les fichiers `.env` (hors exemples), les clés privées SSH et autres, `.netrc`, `.npmrc` et les fichiers d’identifiants ;
- vos dossiers cloud et de gestionnaire de mots de passe, les connexions propres des agents, et les données propres de l’app ;
- les modifications des paramètres et des hooks propres à git.

**Toujours autoriser** couvre alors uniquement ce fichier.

Les fichiers que vous joignez à vos messages font exception : l’app les garde avec ses propres données, mais Custom les lit sans demander. Un fichier joint dans une autre conversation demande quand même.

En mode Automatique, ce sont les règles du mode Automatique et sa vérification rapide qui décident à leur place. En Accès complet, ils ne demandent pas.

## Mode automatique

Le mode automatique laisse le travail courant avancer sans vous interrompre, et vous interroge pour le reste. Choisissez **Automatique** sous **Autorisations**.

Chaque étape qui demanderait passe par ces vérifications, dans l’ordre :

```mermaid
flowchart TD
  A[Une étape qui demanderait] --> B[Règles fixes]
  B -- courante --> G[L’étape avance]
  B -- dans la liste des demandes --> Q[Vous décidez]
  B -- tout autre cas --> C[Vérification rapide par le modèle d’appoint]
  C -- autoriser --> G
  C -- demander --> Q
  C -- échoue ou dépasse 45 secondes --> Q
  C -- refuser --> D[L’étape ne s’exécute pas et Custom en est informé]
```

1. Des **règles fixes** qui ne nécessitent aucun modèle :
   - Avancer : les modifications dans le dossier de la session ; les nouveaux fichiers brouillons dans le dossier temporaire ; les commandes qui ne font que lire dans le dossier ; les tests, les compilations, les linters et les vérifications de types propres au projet.
   - Vous demander : l’écrasement d’un fichier hors du dossier ; tout ce qui figure dans la [liste des demandes systématiques](#commands-that-always-ask) ; le force-push avec git ; l’écriture, le déplacement ou la suppression de fichiers hors du dossier ; les commandes qui appellent un service de paiement ; les outils d’un compte connecté ou d’un serveur MCP qui envoient ou publient quelque chose, ou qui dépensent de l’argent.
2. **Une vérification rapide** pour tout le reste, par le [modèle d’appoint](/guide/agents-models#choose-the-helper-model). Il répond de l’une de ces trois façons :
   - **autoriser** : cela sert clairement ce que vous avez demandé, reste dans votre dossier (ou ne fait que lire), et se défait facilement ;
   - **demander** : cela pourrait causer un tort durable ou va plus loin (supprimer des données, installer un logiciel pour tout le système, modifier des paramètres, utiliser des mots de passe ou des clés, envoyer ou publier quoi que ce soit, dépenser de l’argent, ou faire quelque chose que vous n’avez pas demandé) ;
   - **refuser** : c’est clairement nuisible ou contraire à ce que vous voulez. L’étape ne s’exécute pas ; Custom est informé de la raison et doit trouver un autre moyen.

Ce que voit la vérification rapide, et comment elle se comporte :

- Elle ne voit que vos propres messages dans la session (le premier et les dix derniers), l’objectif si vous en avez défini un, le dossier et l’étape elle-même (pour une modification, le début du nouveau texte).
- Elle ne voit jamais ce que Custom a lu, si bien qu’une page web ou un fichier ne peut pas la convaincre de quoi que ce soit.
- Si la vérification échoue ou dure plus de 45 secondes, c’est vous qui décidez. Au sein d’un même tour, la même étape reçoit la même réponse.
- Dans une [session confidentielle](/guide/sessions#keep-a-session-confidential), la vérification reste sur cet ordinateur : le modèle d’appoint la fait quand il s’exécute ici, sinon le modèle propre à la session.

Dans la session, une étape que le mode Automatique a laissée passer porte une petite étiquette **Automatique** ; survolez-la pour voir la raison. Une étape que le mode Automatique a arrêtée affiche l’étiquette en rouge ; survolez-la pour voir « Auto stopped this: … » et la raison. Une carte que le mode Automatique vous envoie commence par « Auto: » et la raison.

[Paramètres → Capacités → Custom](/settings?s=custom&find=Auto%20mode) comporte une ligne **Mode automatique** dont l’icône (i) décrit le mode automatique dans les mêmes termes ; il n’y a rien à activer là.

Le mode Automatique dans Antigravity CLI (où il n’a pas de mode propre) suit les mêmes règles et la même vérification : voir [Ce que signifie chaque mode d’autorisation](/guide/sessions#what-each-permissions-mode-means).

## Le bac à sable pour les commandes

En mode Automatique, les commandes de Custom peuvent s’exécuter dans un bac à sable : elles ne peuvent modifier des fichiers que dans le dossier de la session et dans les dossiers temporaires, et tout le reste de l’ordinateur est en lecture seule. Elles peuvent toujours utiliser le réseau.

- Quand la session travaille dans un worktree git ou dans un sous-dossier d’un dépôt, le dossier propre du dépôt reste lui aussi modifiable, afin que git puisse faire des commits.
- Les caches des gestionnaires de paquets sont déplacés vers un dossier temporaire.

La façon dont le bac à sable est mis en place dépend de votre ordinateur :

| Ordinateur | Réalisé avec | Les commandes peuvent modifier des fichiers dans |
| --- | --- | --- |
| **Linux** | bubblewrap | le dossier de la session, le dossier temporaire (`/tmp`) et le dossier propre du dépôt |
| **Mac** | Seatbelt, le bac à sable fourni avec macOS | le dossier de la session, les dossiers temporaires et le dossier propre du dépôt |
| **Windows** | low integrity, une protection de Windows | les dossiers marqués à cet effet (voir ci-dessous) |

Sous Windows, les commandes s’exécutent en low integrity : elles peuvent tout lire, mais ne modifient des fichiers que dans les dossiers marqués à cet effet.

- La première fois, Hydor marque le dossier de la session (et le dossier propre du dépôt), et ce marquage reste en place.
- Les commandes disposent d’un dossier temporaire à elles, dans `AppData\LocalLow\Hydor`, pour les fichiers temporaires et les caches des gestionnaires de paquets.
- Votre dossier personnel, un lecteur entier, Windows, Program Files et les dossiers de données d’applications ne sont jamais marqués : dans un tel dossier, les commandes s’exécutent sans bac à sable.
- Le bash de Git ne peut pas, en low integrity, partager son fonctionnement avec vos fenêtres bash ordinaires. La première fois, Hydor fait donc aussi une copie des programmes de Git pour les commandes en bac à sable, dans `AppData\Local\Hydor\sandbox`. Elle est faite de liens vers les mêmes fichiers : elle ne prend donc aucune place quand Git se trouve sur le même lecteur.

Quand une commande se heurte aux limites du bac à sable, Custom est informé qu’elle s’est exécutée dans un bac à sable, et soit il travaille dans ces limites, soit il vous dit ce qu’il faut faire ailleurs.

### Activer ou désactiver le bac à sable

Ouvrez [Paramètres → Capacités → Custom](/settings?s=custom&find=Sandbox%20for%20commands) et utilisez l’interrupteur à côté de **Bac à sable pour les commandes**. Il est activé par défaut. Désactivez-le si un outil doit écrire ailleurs, par exemple pour installer quelque chose pour tout le système. La modification s’applique aux sessions en cours en 15 secondes environ.

Si le bac à sable ne peut pas fonctionner, l’interrupteur est grisé et la ligne en donne la raison ; les commandes s’exécutent alors sans bac à sable :

- **Linux** : bubblewrap n’est pas installé ou ne peut pas s’exécuter (comme dans certains conteneurs).
- **Mac** : Seatbelt n’a pas pu démarrer.
- **Windows** : la première fois, Hydor construit un petit assistant avec le .NET Framework fourni avec Windows, et il a aussi besoin de Git pour Windows (dont les commandes ont de toute façon besoin). La ligne l’indique quand l’un des deux manque ou que l’assistant ne peut pas démarrer.

Dans les modes Demander et Accepter les modifications, les commandes n’utilisent pas le bac à sable : là, toute commande qui fait plus que regarder attend votre accord, ou une règle enregistrée avec **Toujours autoriser**.

### Sessions confidentielles

Dans une [session confidentielle](/guide/sessions#keep-a-session-confidential), toutes les commandes s’exécutent sans réseau, dans tous les modes et quel que soit l’état de cet interrupteur : elles ne peuvent donc atteindre ni internet, ni vos autres ordinateurs, ni les serveurs de celui-ci. Ses fichiers restent tels que le mode les prévoit.

- Cela fonctionne sous Linux (bubblewrap) et sur un Mac (Seatbelt).
- Windows ne peut pas couper le réseau de cette façon. Sous Windows, et partout où le bac à sable ne peut pas fonctionner, chaque commande vous demande d’abord, dans tous les modes, sans **Toujours autoriser**.
- Custom en est informé, et une commande qui tente d’accéder au réseau apprend pourquoi elle a échoué.

Sous Linux, les commandes isolées du réseau ne peuvent pas non plus se connecter à des sockets Unix locaux susceptibles de transmettre des requêtes par un autre programme. Les canaux privés entre la commande et ses processus enfants restent disponibles. Les droits sur les fichiers du mode choisi restent applicables : couper le réseau n’empêche pas un autre programme de réagir aux fichiers que la commande peut écrire.

## Donner un objectif à Custom

Custom a les mêmes objectifs que tous les autres agents : la boucle propre à l’app le pilote, tour après tour, jusqu’à ce que les vérifications que vous avez approuvées soient respectées. Ouvrez le menu de la session (⋯) → **Définir un objectif**, ou activez **Options** → **But** sur la page de démarrage, et l’agent propose les vérifications que vous devez approuver.

À chaque tour, l’app exécute elle-même les vérifications, garde le tour ou l’annule (dans un worktree), et vous demande quelle direction prendre aux points décisifs. Elle s’arrête quand toutes les vérifications sont respectées, quand vous l’arrêtez, ou quand une limite est atteinte. Toute l’histoire, avec les écrans, est dans [Objectifs](/guide/goals).

Ce qui est désormais identique pour tous les agents : la carte d’accord, les vérifications, la liste des tours, les questions, vos règles et **Votre avis**, et le rapport. Saisir `/goal` dans une session Custom ne fait plus rien de particulier : c’est du texte ordinaire. Deux points concernent Custom :

- Une vérification **Relecteur**, ainsi que la vérification finale, sont jugées par un modèle qui n’a participé à aucun travail. Dans une [session confidentielle](/guide/sessions#keep-a-session-confidential), c’est un modèle présent sur cet ordinateur ; sans lui, la vérification ne peut pas s’exécuter.
- Les commandes de vérification s’exécutent comme les propres commandes de Custom :
  - en mode Automatique avec **Bac à sable pour les commandes** activé, dans le bac à sable, limitées au dossier de la session ;
  - dans ses autres modes, comme ses propres commandes ;
  - dans une session confidentielle, toujours dans le bac à sable et sans réseau.
- Le nombre de tours accordés à un nouvel objectif provient de **Tours qu’un objectif peut exécuter** dans [Paramètres → Capacités → Objectifs](/settings?s=goals). Ce réglage vaut pour les objectifs de tous les agents, pas seulement ceux de Custom.

Les objectifs que Custom avait en cours avant cette version ne sont pas repris : définissez-en un nouveau.

Pour changer le nombre de tours accordés à un nouvel objectif, ouvrez [Paramètres → Capacités → Objectifs](/settings?s=goals&find=Rounds%20a%20goal%20may%20run) et choisissez **10**, **30** ou **100** dans la ligne **Tours qu’un objectif peut exécuter**. Vous pouvez fixer un autre nombre sur la carte d’accord, et l’agent peut en proposer un.

## Longues conversations et longues sorties

Chaque modèle ne peut lire qu’une quantité limitée à la fois (son contexte). Custom compacte lui-même le contexte tout en gardant l’historique complet de la conversation : il n’y a donc pas de bouton Compacter pour les sessions Custom :

```mermaid
flowchart TD
  A[La conversation approche de la limite du modèle] --> B[Les anciennes sorties d’outils sont effacées]
  B --> C{Assez de place maintenant ?}
  C -- oui --> W[Le travail continue]
  C -- non --> D[Le modèle résume la partie précédente en notes]
  D --> W
  W --> A
```

1. Quand la conversation approche de la limite (en gardant de la place pour la réponse), Custom commence par effacer les anciennes sorties d’outils. La session note : « Cleared old tool output to keep within the model's context. »
2. Si cela ne suffit pas, le modèle résume la partie précédente en notes à partir desquelles le travail continue (« Summarizing the earlier conversation to keep within the model's context… »). La fois suivante, il met à jour ces notes au lieu de repartir de zéro. Votre plan et les compétences utilisées sont conservés dans les deux cas.

Si le serveur d’un modèle indique que la conversation est trop longue, Custom apprend la vraie limite de ce modèle et condense aussitôt. Seules les dernières images accompagnent chaque requête.

Ce que la mémoire a fourni à Custom au départ reste identique pendant son travail, afin que le serveur du modèle puisse réutiliser ce qu’il a gardé de la conversation, ce qui est plus rapide et coûte moins cher. Chaque fois qu’il condense, il relit la mémoire, pour votre dernier message (voir [Ce avec quoi un agent démarre](/guide/memory#what-an-agent-starts-with)).

### L’indicateur de contexte

L’anneau à côté de la zone de message indique en pourcentage le degré de remplissage du contexte du modèle ; pointez-le pour voir les tokens et à quoi ils servent. Cliquer sur l’anneau ne fait rien dans une session Custom, puisque Custom condense de lui-même ; les sessions Claude Code et Codex gardent leur anneau et **Compacter** (voir [Lire les indicateurs](/guide/sessions#read-the-meters-context-cache-and-speed)).

Sous **Options** (la pastille sous la zone de message), la ligne **Contexte** indique « 42 % utilisés », avec une petite flèche : cliquez dessus pour afficher (ou masquer) le détail, qui est replié au départ. Il liste :

- **Instructions**, **Instructions du projet**, **Mémoire**, **Fonctionnalités de l’app**, **Compétences**, **Outils** et **Conversation**, chacun avec ses tokens et une fine barre pour sa part ;
- une partie vide est omise.

Les chiffres sont estimés à partir du texte et ajustés à ce que le serveur du modèle a compté.

### Longues sorties

Les longues sorties ne remplissent pas non plus la conversation. Quand une commande, une page ou un outil renvoie plus qu’une part du contexte du modèle, Custom en garde l’intégralité dans un fichier du dossier propre à la session.

- Le modèle reçoit le début et la fin (pour une commande, surtout la fin, là où apparaissent les erreurs) ainsi que l’emplacement du fichier, et lit le reste par morceaux ou y fait des recherches.
- Ces fichiers sont supprimés au bout d’une semaine.

## Ce que lit le modèle

Avant votre message, le modèle reçoit, dans cet ordre :

- les règles propres à Custom (comment travailler, le mode, le dossier), les instructions de l’agent et vos Consignes des agents : **Instructions** dans le détail ;
- les instructions du projet, son `AGENTS.md` ou `CLAUDE.md` : **Instructions du projet** ;
- ce que la [mémoire](/guide/memory#what-an-agent-starts-with) a pour votre demande : **Mémoire** ;
- ce que disent les fonctionnalités de l’app : l’aspect des réponses, comment garder clés et mots de passe hors de la conversation, le nettoyage, et comment utiliser en détail les outils dont il dispose (images, apps, navigateur, documents, etc.) : **Fonctionnalités de l’app** ;
- ses compétences (**Compétences**), nommées par groupe : celles du projet, les vôtres, puis les groupes de la Bibliothèque comme Programmation ou Documents ;
  - Custom peut en charger une par son nom, ou en chercher une selon la nature du travail ;
  - il en prend jusqu’à 200, dont au plus 40 pour celles du projet et les vôtres ;
  - les compétences qui correspondent à votre premier message arrivent avec leur utilité ;
- ses outils, ceux dont il dispose en entier et une courte liste des autres : **Outils**.

Les instructions d’une fonctionnalité sur ses propres outils arrivent avec ces outils. Tant qu’un outil reste dans la courte liste d’outils de Custom, ses instructions attendent aussi ; elles sont ajoutées quand le modèle recherche l’outil ou l’utilise. Les règles qui valent quels que soient les outils utilisés restent toujours. Claude Code et Codex reçoivent toutes les instructions de l’app dès le départ, comme avant.

Ainsi, un premier message à un modèle au petit contexte est plus court qu’auparavant, et la part de chaque élément figure dans le détail sous **Options** : voir [Longues conversations et longues sorties](#long-conversations-and-long-output).

### La mémoire est dimensionnée selon le contexte du modèle

Un modèle au petit contexte ne pourrait pas faire son travail si la mémoire en prenait une part fixe ; la part de la mémoire diminue donc avec la fenêtre (la ligne **Mémoire** du détail montre ce qu’elle prend) :

| Contexte | Bloc de la mémoire | Votre profil | Notes et index | Avec vos messages et les modifications de fichiers |
| --- | --- | --- | --- | --- |
| Moins de 12 000 tokens | Au plus 6 % du contexte | Les 120 premiers mots (il est précisé qu’ils ne sont que le début) | Au plus trois notes, pas d’index, pas de lignes d’articles du wiki ni de plans | Rien n’est ajouté ; le modèle est informé qu’il peut rechercher des notes avec l’outil de mémoire |
| Jusqu’à environ 33 000 tokens (hors OpenRouter) | Au plus 6 % du contexte | Les 400 premiers mots | Au plus cinq notes, un court index, une ligne d’article du wiki et une ligne de plan | Au plus une note avec un message (600 caractères) et une quand un fichier est lu ou modifié (350) |
| Modèles plus grands | Tout ce que [la mémoire donne à un agent](/guide/memory#what-an-agent-starts-with), une petite part de leur contexte | Tout | Tout | Tout |

- À titre indicatif, le bloc de la mémoire représente environ 1 700 caractères pour un modèle de 8 000 tokens, 3 800 pour 32 000 et 7 300 pour 200 000.
- Une session à laquelle on n’a donné que le début de votre profil ne peut pas le réécrire : le modèle vous dit quoi ajouter, ou vous le modifiez dans [Paramètres → Mémoire](/settings?s=memory&find=Your%20profile).
- Les instructions du wiki sont elles aussi raccourcies : Custom reçoit toujours un court paragraphe sur la Mémoire wiki, et la manière de garder les sources, de vérifier le wiki et d’adopter des plans n’arrive que lorsque les outils correspondants sont proposés.
- Après que Custom a condensé sa conversation, le point de contrôle de la session (voir [Points de contrôle](/guide/wiki-memory#checkpoints)) est réduit à 8 % du contexte, au plus 16 000 caractères, avec l’indication de l’endroit où lire le reste.

## Comment Custom gère les modèles moins performants

Tous les modèles ne maîtrisent pas les outils aussi bien que Claude ou GPT. Custom repère les erreurs courantes et remet le modèle sur la bonne voie. Quand il interrompt un tour pour l’une de ces raisons, la réponse se termine par « (Stopped: …) ».

### Les erreurs qu’il repère

- **Répétitions** : une même étape, sans que rien n’ait changé depuis, n’est pas exécutée une troisième fois (on indique au modèle d’utiliser le résultat précédent) ; à la cinquième fois, le tour est interrompu.
- **Étapes qui échouent** : après quatre étapes échouées d’affilée, on demande au modèle de s’arrêter et de reconsidérer son approche ; après huit, le tour est interrompu.
- **Cercles** : les étapes qui tournent en boucle reçoivent une note invitant à essayer autre chose.
- **Travail inachevé** : un modèle qui dit « je vais… » sans le faire, ou qui s’arrête alors que des éléments de son plan sont encore ouverts, est renvoyé au travail, une fois pour chaque cas. Si du code a été modifié sans que les vérifications du projet aient été lancées, on lui demande de les exécuter avant de terminer.
- **Longueur** : un tour compte au maximum 200 étapes ; à 150, on demande au modèle de terminer la partie la plus importante. Une réponse coupée par la limite de longueur du modèle est poursuivie par des étapes plus courtes.
- **Aléas** : quand la connexion se coupe en pleine réponse, ou que le serveur est occupé, Custom attend et réessaie quelques fois.
  - Quand l’app redémarre (lors d’une mise à jour) alors qu’une étape attend un modèle de votre forfait, l’étape est redemandée une fois l’app revenue.
  - Un tour interrompu par le redémarrage l’indique, et un message le poursuit.

### Appels d’outils qui tournent mal

- **Appels d’outils défectueux** : les appels écrits sous forme de texte sont lus et exécutés, les appels dont les arguments sont presque corrects sont réparés, et un nom d’outil mal orthographié est associé au bon outil ou reçoit en réponse la liste des outils.
  - Une réponse qui écrit ses appels sous forme de texte s’arrête là où ses appels s’arrêtent : ce que le modèle écrit après eux (des résultats imaginés, d’autres appels en plus, le même appel de nouveau) n’est ni exécuté ni gardé.
  - Six appels au plus sont exécutés à partir d’une même réponse.
- **Modèles sans appel d’outils** : quand le serveur d’un modèle n’accepte pas d’outils, Custom les décrit dans les instructions et lit les appels du modèle dans ce qu’il écrit.
- **Nombreux outils** : quand il y en a beaucoup (issus de serveurs MCP et de connexions), le modèle voit une courte liste et consulte la description complète de ceux dont il a besoin ; les instructions d’une fonctionnalité au sujet d’un outil arrivent avec lui, quand le modèle le consulte ou l’utilise (voir [Ce que lit le modèle](#what-the-model-reads)).
- **Chaque famille de modèles** reçoit les réglages recommandés par son éditeur, le format de modification sur lequel elle a été entraînée et un niveau d’effort de raisonnement quand elle en a un. Les étapes qui ne font que lire s’exécutent en même temps, pour éviter d’attendre.

### Modèles à petit contexte

Un modèle à contexte court (environ 32 000 jetons ou moins, hors OpenRouter) reçoit un ensemble allégé :

- pas de consignes sur les UI de réponse ;
- une liste d’outils par leur nom seulement, et moins d’outils en entier (celui qui affiche une page HTML attend lui aussi dans la liste) ;
- on lui demande aussi d’avancer à petits pas.

### Claude et Grok via leurs programmes

Les modèles des forfaits Claude et Grok répondent via leurs propres programmes, une étape à la fois. Ceux de Codex sont différents : ils sont interrogés directement sur votre forfait ChatGPT, avec les outils de Custom comme de vrais outils.

- **Claude via Claude Code** : Anthropic ne permet qu’à ses propres programmes d’utiliser la connexion d’un forfait ; un modèle Claude de votre forfait répond donc via Claude Code lui-même.
  - Les outils de Custom sont décrits dans ses instructions et Claude écrit ses appels d’outils sous forme de texte, comme pour un modèle sans appel d’outils, et chaque étape réutilise le cache de la précédente.
  - Claude Code ne peut pas terminer une réponse au niveau de ses appels d’outils ; Custom la termine donc lui-même à cet endroit et arrête le programme, avant que Claude ne puisse écrire des résultats imaginés.
- **Grok via Grok Build** : xAI documente l’exécution de Grok Build depuis d’autres apps ; un modèle Grok de votre forfait répond donc via ce programme, comme Claude : les outils de Custom sont décrits dans ses instructions, Grok écrit ses appels d’outils sous forme de texte, et Custom termine la réponse là où ses appels s’arrêtent et arrête le programme.
  - Grok Build effectue de lui-même un petit appel pour un titre à chaque étape, ce qui consomme aussi votre forfait.
  - Les images ne sont pas transmises : le modèle d’appoint les décrit à sa place.
  - Une clé d’API xAI ne donne accès à aucun modèle ici, seul un forfait Grok le fait.
  - Les forfaits Google AI ne sont jamais prêtés de cette façon : Google n’autorise pas son programme à servir de modèle derrière un autre agent ; utilisez donc Antigravity CLI dans une session à part.

## Images pour les modèles qui ne voient pas

Un modèle qui voit les images reçoit directement vos images. Le modèle d’un point d’accès est considéré comme n’en voyant pas, sauf si le point d’accès indique qu’il voit les images ou si vous réglez **Voit les images** sur **Oui** dans sa [ligne](/guide/agents-models#other-openai-compatible-endpoints). Les images sont d’abord réduites quand cet ordinateur dispose de ffmpeg ou d’ImageMagick.

Pour un modèle qui ne voit pas les images, le modèle d’appoint décrit chaque image avec des mots : ce qu’elle montre, où se trouvent les éléments, et le texte qu’elle contient, recopié exactement. Une capture de votre écran, quand Custom [utilise votre ordinateur](/guide/web#let-agents-use-your-computer), est aussi accompagnée de l’emplacement de chaque bouton, champ, lien et menu, pour que le modèle sache où cliquer.

Pour le configurer :

1. Ouvrez [Paramètres → Agents → Modèles](/settings?s=models&find=Helper%20model).
2. Dans le groupe **Modèle d’appoint**, choisissez dans le menu **Modèle** un modèle marqué « voit les images ». « Automatique » ne convient pas.

Sans modèle d’appoint, Custom indique au modèle qu’il y a une image qu’il ne peut pas voir. Dans une session confidentielle, seul un modèle d’appoint présent sur cet ordinateur décrit les images (un modèle de vos forfaits ne le fait jamais).

## Dupliquer et Modifier à partir d’ici

Les sessions Custom peuvent être dupliquées comme les sessions Claude Code et Codex : menu de la session (⋯) → **Dupliquer**. Vous pouvez aussi modifier un de vos messages précédents avec **Modifier à partir d’ici** : la conversation continue dans une copie à partir de juste avant ce message, et l’originale est archivée.

Cochez **Remettre les fichiers dans l’état précédant ce message** pour annuler les modifications de fichiers faites depuis. Pour Custom, cela concerne les fichiers modifiés par ses propres modifications ; ce que des commandes ont changé reste tel quel.

Custom conserve chaque conversation sur le disque, elle se poursuit donc après un redémarrage de l’app.

## Ce que coûte Custom

| Modèles | Ce qu’ils coûtent |
| --- | --- |
| Via OpenRouter | OpenRouter indique ce que chaque appel a coûté, et les dépenses de la session s’appuient sur cela |
| De votre forfait Claude, ChatGPT ou Grok (sous **Vos abonnements**) | L’utilisation de votre forfait, pas de l’argent par jeton ; une session affiche donc 0 $ pour ces étapes |
| Sur cet ordinateur (Ollama, vLLM) | Rien |
| Autres points d’accès | Les jetons sont tarifés comme ceux des autres agents (voir [Utilisation, limites et coûts](/guide/usage)) |

- **OpenRouter** : on demande aux modèles Claude d’y conserver la conversation dans leur cache, comme le font d’eux-mêmes les autres, si bien que chaque étape la relit pour environ un dixième du prix.
  - Les outils proposés à Custom ne changent qu’une fois au plus dans une session (les outils pour les commandes exécutées en arrière-plan restent une fois que l’une a été exécutée), pour que ce cache tienne.
- **Vos forfaits** : vos comptes connectés à ce programme qui ont encore de l’utilisation sont sollicités en premier ; celui qui atteint sa limite ou qui se révèle déconnecté passe l’étape au suivant (avec **Changer de compte à une limite** activé).

La session affiche le coût de l’API et les jetons d’entrée, en cache et de sortie au-dessus de la zone de message, même sans plafond de dépenses. Les montants proviennent de la réponse d’OpenRouter, ou de son enregistrement de génération si le montant diffusé en continu manque ; ses propres prix de catalogue servent de repli. Aucun prix manuel n’est nécessaire.

Un [plafond de dépenses](/guide/usage#cap-what-a-session-spends) fonctionne aussi pour les sessions Custom.

## Paramètres → Capacités → Custom

[Paramètres → Capacités → Custom](/settings?s=custom) (« Mode automatique et bac à sable pour les commandes ») comporte deux lignes :

![Paramètres → Capacités → Custom : la ligne Mode automatique et l’interrupteur Bac à sable pour les commandes](images/custom-settings.webp)

- **Mode automatique** (l’un des modes de Custom, à côté de Demander, Accepter les modifications, Accès complet et Planifier) : son (i) indique ce que le mode automatique laisse passer, ce qui demande toujours une confirmation, et que le modèle d’appoint effectue la vérification. Rien à activer : vous choisissez le mode automatique session par session sous **Autorisations**.
- **Bac à sable pour les commandes** (en mode automatique, les commandes ne modifient des fichiers que dans le dossier de la session et dans /tmp sous Linux, dans les dossiers temporaires sur un Mac, ou dans un dossier temporaire qui leur est propre sous Windows ; l’Accès complet s’exécute sans ce bac à sable ni demandes d’approbation) : un interrupteur, activé par défaut.
  - Grisé quand le bac à sable ne peut pas fonctionner ici (bubblewrap sous Linux, Seatbelt sur un Mac, Git for Windows et .NET Framework sous Windows), et la ligne en indique la raison.

Les modèles de Custom se trouvent dans [Paramètres → Agents → Modèles](/settings?s=models), et le modèle qui effectue les vérifications y est le **Modèle d’appoint**.

## Demander à un agent

- « Désactive le bac à sable pour les commandes du mode automatique de Custom. »
- « Autorise jusqu’à 100 tours pour les nouveaux objectifs. »
- « Définis un objectif sur ma session Custom "Page d’envoi" : npm test réussit et les envois de 2 Go fonctionnent, et ne me demande rien sauf si tu es bloqué. »
- « Quel modèle d’appoint le mode automatique utilise-t-il, et voit-il les images ? »
- « Cet ordinateur peut-il exécuter les commandes de mes sessions confidentielles sans réseau ? »
- « Ajoute Qwen3 Coder depuis OpenRouter pour que je puisse l’utiliser avec Custom. » (une fois votre clé OpenRouter configurée)
- « Montre mon utilisation et mes coûts OpenRouter sans que j’aie à saisir de prix de modèles. »
- « Pourquoi mon premier message à Custom est-il si long pour un modèle local ? »
- « Quel est le remplissage du contexte de ma session Custom, et qu’est-ce qui en prend le plus ? »
- « Exécute ma session Custom sur le Sonnet de mon forfait Claude plutôt que sur OpenRouter. »
- « Quel modèle est Meilleur pour Custom, et mes sessions Custom peuvent-elles démarrer sur Automatique ? »
