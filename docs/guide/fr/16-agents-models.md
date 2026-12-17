# Agents, comptes et modèles

Hydor fait fonctionner plusieurs agents d’IA : Claude Code, Codex, Custom (l’agent propre à l’app, pour n’importe quel modèle) et d’autres agents compatibles ACP, comme Gemini CLI, OpenCode, Qwen Code, Goose, Grok Build ou Antigravity CLI (l’agent de Google pour votre forfait Google AI).

Cette rubrique explique :

- en quoi les agents diffèrent ;
- comment leurs programmes s’installent et restent à jour ;
- comment les connecter, avec plusieurs comptes si vous le souhaitez ;
- d’où viennent les modèles de Custom : OpenRouter, Ollama, modèles Hugging Face exécutés sur cet ordinateur, ou n’importe quel point d’accès compatible OpenAI.

![Choix de l’agent sur la page de démarrage : Claude Code, Codex ou Custom](images/agents-models.webp)

## Quel agent choisir ?

Un agent est le programme qui fait le travail dans une session : il lit votre message, utilise des outils (fichiers, commandes, web) et répond. Le modèle est l’IA qui se trouve derrière. Chaque agent reçoit ici la même aide de la part de l’app (recherche web, Navigateur, Mémoire, Compétences, vos connexions), mais ils diffèrent par l’origine de leurs modèles.

- **Claude Code** (Anthropic). Fonctionne avec votre forfait Claude, ou facture un compte d’API Anthropic. Ses modèles sont ceux d’Anthropic (Opus, Sonnet, Haiku). Il a ses propres limites d’utilisation, que la [page Utilisation](/usage) affiche.
- **Codex** (OpenAI). Fonctionne avec votre forfait ChatGPT. Ses modèles sont ceux d’OpenAI. Il a lui aussi des limites d’utilisation, affichées sur la page Utilisation. Codex est fourni avec l’app.
- **Custom**, l’agent propre à l’app. Il exécute les modèles de vos forfaits Claude, ChatGPT et Grok (via les connexions de Claude Code, de Codex et de Grok Build), ainsi que tout modèle que vous ajoutez dans [Paramètres → Agents → Modèles](/settings?s=models) :
  - des modèles via OpenRouter ;
  - des modèles sur cet ordinateur (avec Ollama ou vLLM) ;
  - tout point d’accès compatible OpenAI.

  Servez-vous-en pour des modèles ouverts, des modèles moins chers, ou des modèles qui ne quittent jamais votre ordinateur. Voir [Custom, l’agent propre à l’app](/guide/custom).
- **Agents compatibles ACP** : Gemini CLI, OpenCode, Qwen Code, Goose, Kimi CLI, Auggie, Grok Build (l’agent de code d’xAI, avec ses modèles Grok), Antigravity CLI (l’agent de code de Google, avec votre forfait Google AI) et d’autres, ou une commande de votre choix.
  - ACP (l’Agent Client Protocol) est une manière commune pour une app de dialoguer avec un programme d’agent.
  - Chacun se connecte une seule fois et utilise ses propres modèles. La plupart se connectent dans leur propre programme. Grok Build et Antigravity CLI se connectent dans [Paramètres → Agents → Comptes](/settings?s=accounts), où ils figurent dès le départ : **Se connecter** les configure.
  - Depuis le 18 juin 2026, Gemini CLI ne prend plus en charge Google AI Pro et Ultra (ni Gemini Code Assist for individuals) : pour ces forfaits, l’agent de terminal de Google est Antigravity CLI (voir [Antigravity CLI](#antigravity-cli)). Gemini CLI reste utilisable avec une clé d’API Gemini ou une licence Gemini Code Assist Standard ou Enterprise.

Ce que chacun peut faire dans l’app :

| Fonction | Agents concernés |
| --- | --- |
| Objectifs (l’app garde l’agent au travail, tour après tour, jusqu’à ce que les vérifications convenues soient respectées ; voir [Objectifs](/guide/goals)) | Tous les agents : Claude Code, Codex, Custom et les autres agents ACP |
| Forks (une copie de la session à partir d’une réponse antérieure) | Claude Code, Codex et Custom. Pas les autres agents ACP |
| **Continuer dans…** (confier la conversation à un autre agent), directement depuis le sélecteur **Modèle** de la session ou son menu (⋯) | De n’importe quel agent vers n’importe quel autre : Claude Code, Codex, Custom, Antigravity CLI, Grok Build ou un autre agent ajouté |
| Effort (à quel point le modèle réfléchit) | Claude Code, Codex, Grok Build et Antigravity CLI, et tout autre agent ACP dont les modèles le proposent |
| Plusieurs comptes, et changement de compte à une limite | Claude Code, Codex et Grok Build |
| Limites d’utilisation du forfait affichées sur la page Utilisation | Ces trois-là, et Antigravity CLI, dont les limites sont lues quand vous consultez la page |
| Niveaux, **Automatique** et un agent principal qui dirige des sous-agents sur des niveaux moins chers (voir [Niveaux : un modèle pour chaque type de tâche](#tiers-a-model-for-each-kind-of-job)) | Claude Code, Codex, Custom, Grok Build et Antigravity CLI. Une session d’un autre agent ACP garde son propre modèle |
| Réinitialisation des limites et crédit d’API à une limite | Claude Code et Codex uniquement |

Deux précisions :

- Un `/goal` saisi dans une conversation Claude Code ou Codex est l’objectif propre à ce programme, plus simple.
- Antigravity CLI n’a qu’une seule connexion, et ne fonctionne que dans les sessions que vous démarrez et comme sous-agent : voir [Antigravity CLI](#antigravity-cli).

## Choisir l’agent et le modèle d’une nouvelle session

Sur la page d’accueil (`/`), choisissez le programme dans les **Options** et le modèle directement dans la zone de message.

1. Ouvrez **Options → Fonctionne avec**. La liste affiche :
   - **Claude Code** (« Anthropic · forfait Claude ou clé d’API ») ;
   - **Codex** (« OpenAI · forfait ChatGPT ou clé d’API ») ;
   - **Custom** (« N’importe quel modèle : OpenRouter, Ollama, vLLM ») ;
   - chaque agent que vous avez ajouté dans Paramètres → Plus d’agents (« Agent ACP · » suivi de sa commande ; Grok Build indique « xAI · forfait Grok ou clé d’API » et Antigravity CLI « Google · forfait AI (Gemini) »).

   En bas, **Lier un abonnement** ouvre Paramètres → Comptes, **Modèles pour Custom** ouvre Paramètres → Modèles, et **Ajouter ou gérer des agents** ouvre Paramètres → Plus d’agents.

![Le menu Fonctionne avec sur la page de démarrage : Claude Code, Codex et Custom, où il fonctionne, et Lier un abonnement, Modèles pour Custom et Ajouter ou gérer des agents en bas](images/agents-models-runs-on.webp)

2. Cliquez sur **Modèle** et choisissez-en un.
   - **Automatique**, en haut et choisi au départ, laisse les niveaux décider : Meilleur, et Max si le problème se révèle trop difficile (voir [Niveaux : un modèle pour chaque type de tâche](#tiers-a-model-for-each-kind-of-job)).
   - En dessous, la liste n’affiche que les modèles propres à cet agent. Le modèle par défaut de l’agent est marqué « par défaut ».
   - Les anciennes versions d’un modèle se cachent derrière une ligne du type « 2 modèles plus anciens » ; cliquez dessus pour les voir.
   - Quand il y a plus de huit modèles, une zone **Rechercher des modèles** apparaît en haut : saisissez quelques lettres et appuyez sur Entrée pour prendre la première correspondance.
   - Quand l’agent n’a pas démarré comme l’app le demandait pour ses modèles, le menu le signale, avec les mots de l’agent sur la raison, et **Réessayer** refait la demande.
3. Sous **Options**, vous trouvez **Effort** (pour les agents et modèles qui le proposent : Par défaut, Bas, Moyen, Élevé, etc. ; pour Grok Build, voir [Effort pour Grok Build](#effort-for-grok-build)) et **Autorisations** (ce que l’agent peut faire sans vous demander). Maj+Tab dans la zone de message change aussi les autorisations.

La page de démarrage retient ce que vous avez choisi pour chaque endroit où vous travaillez (chaque projet, chaque dossier et **Nouveau dossier de tâche**), sur tous vos appareils : le modèle, l’effort et les autorisations de chaque programme reviennent tels que vous les avez laissés (voir [Ce que la page de démarrage retient](/guide/sessions#what-the-start-page-remembers)).

Un agent ACP autre que Custom n’affiche ses choix **Modèle** et **Autorisations** qu’après sa première session : ils listent ce que l’agent a proposé lors de sa dernière exécution. Grok Build et Antigravity CLI font exception : leurs modèles (avec les efforts que chacun accepte) et leurs modes d’autorisation s’affichent dès qu’ils sont configurés, car l’app demande les modèles à leurs programmes et connaît les modes.

Avec **Options** → **Confidentielle** activé, **Fonctionne avec** passe sur **Custom** et **Modèle** ne liste que les modèles présents sur cet ordinateur ou sur votre réseau privé, le meilleur d’entre eux étant choisi en premier : voir [Garder une session confidentielle](/guide/sessions#keep-a-session-confidential).

Sur un téléphone, chacun de ces menus s’ouvre sous forme de feuille depuis le bas de l’écran.

## Changer de modèle en cours de session

Dans une session, le modèle, l’effort et les autorisations se trouvent sous la zone de message. Ils forment une seule pastille qui se lit par exemple « Opus 5.5 · Élevé · Planifier » : cliquez dessus pour accéder à **Modèle**, **Effort** et **Autorisations**.

Choisissez un autre modèle et la session continue avec lui :

- Claude Code change immédiatement.
- Codex utilise le nouveau modèle dès son prochain tour.
- Custom l’utilise dès sa prochaine étape, même au milieu d’un tour.
- Un autre agent ACP change s’il propose un choix de modèles.

L’**Effort** de la session fonctionne de la même façon. Choisissez-en un et l’agent en cours l’utilise dès son prochain tour. Si le modèle vers lequel vous passez n’accepte pas l’effort que vous aviez, le sélecteur affiche la valeur par défaut de ce modèle, et le modèle fonctionne avec celle-ci.

Le menu des modèles commence par les modèles de l’agent propre à la session, ceux de tous ses comptes connectés réunis, car un forfait peut avoir un modèle qu’un autre n’a pas. Celui d’une session confidentielle ne liste que ceux présents sur cet ordinateur ou sur votre réseau privé.

Dans toute autre session (sauf une session réservée au navigateur), des onglets en haut du menu **Modèle**, et sa zone **Rechercher des modèles**, vous permettent de choisir aussi un modèle d’un autre programme :

- Les onglets sont **Claude Code**, **Codex**, **Custom**, **Antigravity CLI**, **Grok Build** ou tout autre agent ajouté, comme le menu (⋯) de la session → **Continuer dans**.
- Claude Code et Codex n’apparaissent que si vous y êtes connecté.
- Choisir un modèle d’un autre programme prépare un transfert : votre prochain message se poursuit dans ce programme, dans la même session, avec la conversation toujours visible.

Une session arrêtée reprend avec le dernier modèle utilisé, sauf si vous en choisissez un autre avant d’envoyer.

## Effort pour Grok Build

Les modèles de Grok acceptent un effort de raisonnement, le même choix que celui offert par Claude Code et Codex :

- Grok 4.6 (et les modèles plus récents qui offrent la même chose) : **xhigh**, **haut**, **moyen** ou **bas**. **Élevé** est la valeur par défaut.
- Grok 4.5 : **haut**, **moyen** ou **bas**.

Sur la page de démarrage, choisissez **Grok Build** sous **Options → Fonctionne avec**, puis **Options** → **Effort** : la liste affiche les efforts du modèle choisi, avec **Par défaut**. Ils s’affichent dès que Grok Build est ajouté, même avant sa première session.

Une session Grok Build en cours change son effort dans son propre sélecteur **Effort** (la pastille sous la zone de message), et une exécution d’une [app](/guide/apps) en accepte un aussi. Quand vous faites passer une session à un modèle qui n’accepte pas l’effort que vous aviez (xhigh sur Grok 4.5), le sélecteur affiche la valeur par défaut de ce modèle, et c’est avec celle-ci que le modèle fonctionne.

Cela ne concerne pas que Grok : tout autre agent compatible ACP dont les modèles offrent des efforts obtient le même choix **Effort**.

## Niveaux : un modèle pour chaque type de travail

Les agents choisissent leurs modèles par niveau plutôt que par nom :

- **Rapide** : petits travaux très clairs, dont le résultat peut être vérifié.
- **Standard** : tâches claires de taille moyenne.
- **Meilleur** : l’agent principal d’une session, qui planifie, dirige les sous-agents et vérifie leur travail.
- **Max** : les problèmes les plus difficiles.

L’essentiel d’un travail se compose de parties claires qu’un modèle moins coûteux réussit bien : une session coûte donc moins cher sans que le résultat en pâtisse, puisque le modèle le plus puissant de l’équipe planifie toujours le travail et le vérifie.

Sur la page de démarrage, **Modèle** s’ouvre sur **Automatique** : la session démarre sur Meilleur (le même **Automatique** démarre les sessions d’une [tâche planifiée](/guide/tasks#model-effort-permissions-and-other-options), et une [app](/guide/apps) peut réfléchir avec un niveau plutôt qu’avec un modèle désigné par son nom).

- Son agent principal confie les parties claires à des sous-agents sur Standard et Rapide.
- Il peut passer lui-même sur Max lorsqu’un problème se révèle plus difficile que ce que Meilleur peut traiter (une correction qui a échoué deux fois, une cause introuvable, une démonstration). Une ligne dans la conversation l’indique, avec la raison.
- Une demande n’est pas envoyée à Max d’après sa seule formulation : Meilleur résout la plupart de ce qui paraît difficile, pour moins cher.

Si vous choisissez plutôt un modèle par son nom, la session réfléchit avec celui-là ; ses sous-agents reçoivent toujours des niveaux. Un de vos agents peut aussi réfléchir avec un seul niveau (voir [Avec quoi réfléchit un agent : les niveaux](/guide/agents#what-an-agent-thinks-with-tiers)).

[Paramètres → Agents → Modèles → Niveaux](/settings?s=models&find=Tiers) indique ce que signifie chaque niveau pour chaque programme :

- Une ligne par niveau, avec un sélecteur à côté du titre du groupe pour choisir le programme : **Claude Code**, **Codex** ou **Custom**, ainsi que **Grok Build** et **Antigravity CLI** dès qu’ils font partie de vos agents. Au-delà de trois, le sélecteur occupe seul la première ligne du groupe.
- Dans chaque ligne, un modèle et, pour tous les programmes sauf Custom, un effort. L’icône (i) d’un niveau en dit plus à son sujet.
- Un Claude Code ou un Codex auquel vous n’êtes pas connecté apparaît grisé dans le sélecteur, avec une ligne indiquant **Non configuré** et un bouton **Configuration**.
  - La section s’ouvre sur le premier programme que vous pouvez utiliser.
  - Les niveaux enregistrés pour celui auquel vous n’êtes pas connecté restent inchangés, pour le jour où vous vous connecterez.
- Un niveau que vous ne modifiez pas suit le modèle le plus récent de ce type pour son programme.
- **Revenir aux valeurs par défaut**, dans le menu **⋯** à côté du titre, les rétablit, y compris les choix de Custom.

![Paramètres, Modèles, Niveaux : une ligne par niveau avec son modèle et son effort, un sélecteur pour choisir le programme, et les deux interrupteurs Niveaux dans les sessions](images/agents-models-tiers.webp)

Au départ, les niveaux de chaque programme sont les suivants :

| Programme | Rapide | Standard | Meilleur | Max |
| --- | --- | --- | --- | --- |
| Claude Code | Haiku | Sonnet | Opus | Le Fable le plus récent |
| Codex | Luna | Terra | Sol | Astra |
| Grok Build | Le Grok le plus récent, effort faible | Le Grok le plus récent, effort moyen | Le Grok le plus récent, effort élevé | Le Grok le plus récent, effort xhigh |
| Antigravity CLI | Gemini 4 Hydrogen, faible | Gemini 4 Neon, moyen | Gemini 4 Neon, élevé | Gemini 4 Carbon, élevé |

Ce que le tableau ne dit pas :

- **Codex** : avec un abonnement qui n’inclut pas l’un d’eux, le plus proche de ceux qu’il propose, avec plus d’effort pour le niveau supérieur lorsque deux niveaux partagent un modèle.
- **Grok Build** : les efforts vont aussi loin que le modèle le permet. Un modèle mini, lorsque l’abonnement en propose un, correspond à Rapide. Un modèle nommé Fast n’est jamais choisi, puisque c’est le même modèle au double du prix.
- **Antigravity CLI** : avec un abonnement qui n’inclut pas l’un d’eux, le plus proche de ceux qu’il propose, avec plus d’effort pour le niveau supérieur lorsque deux niveaux partagent un modèle ; et avec Hydrogen seul, les quatre niveaux, chacun avec plus d’effort.
- **Custom** : ses niveaux se remplissent d’eux-mêmes, comme l’explique la partie suivante.

### Les niveaux de Custom

Un niveau de Custom que vous ne modifiez pas prend le modèle le plus récent de son type parmi les modèles dont dispose Custom. Il cherche dans cet ordre et s’arrête à la première source qui en a :

1. Votre abonnement Claude : Haiku pour Rapide, Sonnet pour Standard, Opus pour Meilleur et le Fable le plus récent pour Max.
2. Votre abonnement ChatGPT : Luna, Terra, Sol et Astra.
3. Les modèles de votre abonnement Grok : son Grok le plus récent, et un modèle mini pour Rapide s’il y en a un.
4. Les modèles que vous avez ajoutés et qui ne sont pas sur cet ordinateur (OpenRouter, un point d’accès) dont les noms indiquent l’une de ces familles.

```mermaid
flowchart TD
  A[Un niveau de Custom laissé tel quel] --> B{Connecté à un abonnement Claude ?}
  B -- Oui --> B1[Haiku, Sonnet, Opus et le Fable le plus récent]
  B -- Non --> C{Connecté à un abonnement ChatGPT ?}
  C -- Oui --> C1[Luna, Terra, Sol et Astra]
  C -- Non --> D{Abonnement Grok associé ?}
  D -- Oui --> D1[Son Grok le plus récent, et un modèle mini pour Rapide]
  D -- Non --> E{Un modèle ajouté dans le cloud dont le nom indique une famille ?}
  E -- Oui --> E1[Le plus récent de ce type]
  E -- Non --> F[Le niveau reste vide jusqu’à ce que vous choisissiez]
```

- Un modèle présent sur cet ordinateur n’est jamais choisi à votre place, car son nom n’indique pas sa puissance.
- Un petit modèle (Haiku, Luna) ne devient jamais Meilleur.
- Avec seulement des modèles petits ou locaux, les niveaux restent vides jusqu’à ce que vous choisissiez, et une session Custom garde alors le modèle qu’elle a choisi.
- Dès que Meilleur désigne un modèle, la page de démarrage propose **Automatique** pour Custom, et ses sessions dirigent des sous-agents (des sous-agents Hydor, comme dans toutes les sessions).
- Dans l’onglet **Custom**, vous pouvez désigner n’importe lequel de ses modèles pour un niveau (voir [D’où viennent les modèles de Custom](#where-customs-models-come-from)).

### Niveaux dans les sessions

Deux interrupteurs du groupe **Niveaux dans les sessions**, sous les niveaux, déterminent la façon dont les sessions les utilisent :

- **Diriger avec des sous-agents** (activé au départ) : l’agent principal d’une session reçoit pour consigne de planifier, de confier les parties claires à des sous-agents de niveaux moins coûteux et de vérifier leur travail ; un sous-agent demandé sans niveau reçoit Standard. Désactivé, les agents travaillent seuls sauf s’ils en décident autrement, et la page de démarrage comme le formulaire de tâche n’ont plus d’Automatique.
- **Max pour les problèmes difficiles** (activé au départ) : un agent principal sur Automatique peut passer lui-même sur Max lorsqu’un problème se révèle trop difficile pour Meilleur. Désactivé, les sessions sur Automatique restent sur Meilleur.

## Les programmes d’agents s’installent et se mettent à jour tout seuls

Claude Code, Codex, Gemini CLI, Grok Build et les autres sont des programmes installés sur cet ordinateur. Vous n’avez pas à les installer à la main. Antigravity CLI vient de l’installateur propre à Google, que lance la connexion à ce programme (voir [Antigravity CLI](#antigravity-cli)). Il se met à jour tout seul.

Ouvrez [Paramètres → Agents → Comptes](/settings?s=accounts&find=Agent%20programs) et regardez le groupe **Programmes d’agents**. Il liste Claude Code, Codex, Gemini CLI, OpenCode, Qwen Code, Auggie, Grok Build et les agents qui ont besoin d’un adaptateur ACP, chacun avec la version qu’exécutent les sessions et sa provenance :

- **votre propre installation** : vous l’avez installé vous-même (pour Grok Build, éventuellement avec l’installateur de xAI, qui le place dans `~/.grok/bin`).
- **installé par l’app** : l’app l’a installé dans son propre dossier.
- **fourni avec l’app** : Codex est livré avec l’app.
- **Absent : s’installe tout seul à la première utilisation** : le programme est absent. Cliquez sur **Installer** pour l’obtenir tout de suite.

![Paramètres, Comptes, Programmes d’agents : chaque programme avec sa version et sa provenance, et en dessous Mettre à jour automatiquement avec Vérifier maintenant](images/agents-models-programs.webp)

Une ligne indique aussi « … est disponible » lorsqu’une version plus récente est sortie. La ligne de Codex ajoute « le vôtre dans le terminal : … » lorsque vous avez aussi votre propre Codex : les sessions exécutent celui de l’app, et un terminal exécute le vôtre.

Un programme absent s’installe aussi tout seul la première fois qu’il est nécessaire :

- Claude Code, lorsque vous vous y connectez ou démarrez une session Claude Code.
- Un agent ACP, lorsque vous l’ajoutez dans Paramètres → Agents → Autres agents ou démarrez une session avec lui.
- Grok Build, lorsque vous appuyez sur **Se connecter** pour lui.

L’app les installe avec npm dans son propre dossier : vous n’avez donc besoin d’aucun droit d’administrateur.

Goose, Kimi CLI et quelques autres agents ne figurent pas dans cette liste : installez-les vous-même (Paramètres → Agents → Autres agents indique où les obtenir). Antigravity CLI non plus : **Se connecter** sous Comptes l’installe. Un agent qui a besoin d’un adaptateur ACP s’installe en deux parties, l’adaptateur et l’agent lui-même ; la liste n’affiche qu’une ligne pour les deux.

## Garder les programmes d’agents à jour

Lorsque [**Mettre à jour automatiquement**](/settings?s=accounts&find=Update%20automatically) est activé, dernière ligne de **Programmes d’agents** (il l’est tant que vous ne le désactivez pas), l’app met chaque programme d’agent à jour vers sa version la plus récente une fois par jour. La première exécution a lieu une dizaine de minutes après le démarrage de l’app.

Voici comment chaque programme se met à jour :

- Les copies installées par l’app se mettent à jour avec npm, dans son propre dossier. Codex passe à une copie plus récente que celle fournie avec l’app.
- Vos propres installations se mettent à jour avec leur propre outil de mise à jour :
  - `claude update` pour Claude Code ;
  - `codex update` pour Codex (celui qu’exécute votre terminal) ;
  - `opencode upgrade` pour OpenCode ;
  - `grok update` pour Grok Build.
- Gemini CLI, Qwen Code, Auggie, Grok Build ou un agent avec adaptateur ACP que vous avez installé avec `npm install -g` se mettent à jour avec npm, lorsque votre utilisateur peut écrire dans ce dossier. Tout ce qui a été installé d’une autre façon est laissé à votre charge : mettez-le à jour comme vous l’avez installé.
- Claude Code suit sa propre ligne de versions : la ligne stable lorsque ses paramètres indiquent `"autoUpdatesChannel": "stable"`, sinon la dernière.
- Si vous avez désactivé les mises à jour propres à Claude Code avec `DISABLE_AUTOUPDATER=1` (c’est le cas de l’image Docker), l’app ne met pas non plus votre Claude Code à jour toute seule. **Mettre à jour maintenant** le fait quand même.

L’app ne garde une nouvelle version que lorsqu’elle fonctionne comme les sessions l’utilisent :

- Claude Code doit répondre au démarrage d’une session et lister ses modèles.
- Hydor vérifie la version de l’exécutable Codex qu’il va réellement lancer, puis vérifie qu’il démarre son serveur d’app et liste ses modèles.
- Les autres doivent démarrer et indiquer leur version.

Rien de tout cela ne demande de connexion ni n’utilise votre abonnement. Chacun dispose d’une minute pour répondre, et seul le temps où l’ordinateur est éveillé compte : un Mac qui se met en veille au milieu de la vérification ne consomme donc pas la minute.

Un programme lent à répondre la première fois (un Mac examine un nouveau programme avant de l’exécuter pour la première fois) est relancé avec deux minutes de plus, et n’échoue que s’il ne répond pas non plus dans ce délai.

Une version qui échoue est annulée :

- Une copie installée par l’app, ou l’une des vôtres qu’elle a mise à jour avec npm, revient à la version précédente.
- Pour votre propre Claude Code, les sessions continuent d’exécuter la version précédente, que l’installateur de Claude Code garde à côté de la nouvelle. La commande `claude` dans un terminal reste sur la nouvelle. La ligne indique « … n’a pas fonctionné ici ».
- Une version qui a échoué n’est pas réessayée automatiquement, mais la suivante l’est, et **Mettre à jour maintenant** la réessaie.

Sous cette ligne, un texte indique quand l’app a regardé pour la dernière fois, par exemple « À jour · vérifié il y a 2 h », avec **Vérifier maintenant** pour regarder à nouveau. Lorsque des versions plus récentes sont disponibles, il l’indique, avec **Mettre à jour maintenant** pour toutes les installer d’un coup (il n’y a pas de bouton par programme) ; il précise quel programme est en cours de mise à jour pendant l’opération. Les lignes en dessous indiquent ce que la dernière mise à jour a changé, par exemple « Claude Code 2.1.308 → 2.1.316 », ou pourquoi une version n’a pas pu être installée.

Les sessions en cours continuent avec la version avec laquelle elles ont démarré ; les nouvelles sessions utilisent la nouvelle. Lorsque **Mettre à jour automatiquement** est désactivé, l’app regarde quand même une fois par jour et affiche ce qui est disponible, mais n’installe rien tant que vous ne cliquez pas sur **Mettre à jour maintenant**.

## Connecter Claude Code, Codex et Grok Build

Claude Code et Codex ont besoin d’une connexion pour fonctionner, tout comme Grok Build et Antigravity CLI : ils figurent ici dès le départ, vous n’avez donc pas besoin de les ajouter d’abord dans More agents (voir [Ajouter Gemini CLI, OpenCode et d’autres agents ACP](#add-gemini-cli-opencode-and-other-acp-agents)).

Ouvrez [Paramètres → Agents → Comptes](/settings?s=accounts). Sur un téléphone, les Paramètres s’affichent sous forme de liste de sections : touchez **Comptes** sous Agents ; le titre en haut permet de revenir en arrière.

![Paramètres, Comptes : Claude Code, Codex, Grok Build et Antigravity CLI, chacun avec ses comptes connectés, son forfait et un bouton Se connecter ou Changer de compte](images/agents-models-accounts.webp)

Le groupe **Comptes** liste Claude Code, Codex, Grok Build et Antigravity CLI dans cet ordre, chacun avec tous ses comptes : le sien (celui auquel le programme est connecté dans un terminal) et ceux que vous avez ajoutés.

- Son (i) explique que chaque ligne correspond à la connexion d’un agent, que ses sessions utilisent ; que se connecter à l’un l’ajoute aux agents avec lesquels vous pouvez démarrer une session ; et que vous pouvez ajouter un autre abonnement, par exemple un professionnel et un personnel : chaque session démarre sur un compte qui a encore de l’utilisation disponible, ou sur celui que vous choisissez.
- Les comptes sont tous égaux ; ceux qui sont connectés apparaissent en premier.
- Chacun affiche son e-mail, son forfait et sa méthode de connexion, ou, en rouge, « Non connecté » ou ce qui a posé problème.
- Un Grok Build ou un Antigravity CLI qui n’est pas encore lié affiche « xAI · forfait Grok ou clé API » ou « Google · forfait IA (Gemini) », avec un bouton **Se connecter**.
- Le compte propre d’un programme qui est déconnecté alors qu’un autre de ses comptes est connecté affiche discrètement « Non connecté, et inutile : les sessions utilisent vos autres comptes ».

Pour vous connecter :

1. Cliquez sur **Se connecter** à côté de l’agent.
2. Choisissez la méthode :
   - Claude Code : **Abonnement Claude** (votre forfait Claude) ou **Console (facturation API)** (un compte API Anthropic).
   - Codex : **Code d’appareil** ou **Redirection du navigateur**.
   - Grok Build : rien à choisir, la connexion se fait toujours avec un code.
3. Cliquez sur **Obtenir le lien de connexion**.
4. Suivez les étapes affichées dans la boîte de dialogue :
   - Claude Code : ouvrez le lien (**Ouvrir la page de connexion**), approuvez l’accès dans votre navigateur, puis collez le code affiché sur la page dans **Collez le code affiché sur la page** et cliquez sur **Terminer la connexion**.
   - Codex, Code d’appareil : ouvrez le lien sur n’importe quel appareil, connectez-vous à ChatGPT et saisissez le code à usage unique affiché dans la boîte de dialogue. La boîte de dialogue détecte toute seule que vous avez terminé.
   - Codex, Redirection du navigateur : une fois connecté, votre navigateur tente d’ouvrir une page « localhost » et échoue. Copiez l’adresse de cette page, collez-la dans **Collez l’adresse localhost de votre navigateur** et cliquez sur **Terminer la connexion**.
   - Grok Build : vous recevez un lien et un code à usage unique. Ouvrez le lien sur n’importe quel appareil, connectez-vous avec votre compte Grok et confirmez le code (**2. Confirmez ce code**). Rien n’est à recoller : la boîte de dialogue détecte toute seule que vous avez terminé.
     - Quand Grok Build n’est pas installé sur cet ordinateur, la boîte de dialogue indique d’abord « Installation de Grok Build en premier : cela prend une minute ou deux. »

Quand tout fonctionne, vous voyez « Claude Code est connecté » (ou Codex, ou Grok Build). En cas d’échec, la boîte de dialogue en donne la raison ; cliquez sur **Réessayer**. Si vous vous êtes déjà connecté à Grok Build ou à Antigravity CLI depuis un terminal, **Se connecter** ne fait que les lier (« Déjà connecté »). Une connexion terminée ajoute l’agent à ceux avec lesquels vous pouvez démarrer une session.

Antigravity CLI, l’agent de Google pour votre forfait Google AI, a sa propre ligne **Antigravity CLI** dans le même groupe. Sa connexion fonctionne de la même façon, avec un code à recoller, et installe d’abord le programme de Google s’il n’est pas présent : voir [Antigravity CLI](#antigravity-cli).

Une fois connecté, le bouton devient **Changer de compte** : il lance la même connexion pour un autre compte (pour Grok Build, un nouveau code). **Se déconnecter** se trouve dans le menu **⋯** de la ligne : il déconnecte le programme sur cet ordinateur, pour tous les terminaux et éditeurs qui l’utilisent, après confirmation.

Si vous démarrez une session Grok Build alors qu’il est déconnecté, la page de la nouvelle session affiche « Grok Build n’est pas connecté. Connectez-vous, et la session démarre. » et ouvre la connexion ; une fois celle-ci terminée, la session démarre.

Quand Grok Build est déconnecté au milieu d’une session, un bandeau au-dessus de la zone de message vous invite à vous connecter, et la session reprend dès que c’est fait (voir [Quand un compte est déconnecté](#when-an-account-is-signed-out)). Une clé API xAI dans `XAI_API_KEY`, dans l’environnement des agents, fonctionne pour Grok Build à la place d’un abonnement.

La visite de bienvenue (depuis **Aide** dans la barre d’icônes) vous demande quels agents et modèles vous voulez utiliser (Claude, ChatGPT, Grok et Google AI (Gemini) entre autres) et vous guide aussi à travers ces connexions, en une seule étape.

## Ajouter un second compte (professionnel et personnel)

Vous pouvez connecter plusieurs comptes Claude Code, Codex ou Grok Build, par exemple un forfait professionnel et un forfait personnel. Hydor démarre chaque session sur celui qui a le plus d’utilisation restante, ou sur celui que vous choisissez.

1. Ouvrez [Paramètres → Agents → Comptes](/settings?s=accounts&find=Accounts).
2. Cliquez sur **Ajouter un compte**, à côté du titre du groupe **Comptes**.
3. Choisissez **Claude Code**, **Codex** ou **Grok Build** (Antigravity CLI n’est jamais proposé : il n’a qu’une seule connexion, voir [Antigravity CLI](#antigravity-cli)), saisissez un nom (40 caractères au maximum, comme « Travail » ou « Personnel ») et cliquez sur **Ajouter et se connecter**.
4. La boîte de dialogue de connexion s’ouvre pour le nouveau compte. Connectez-vous comme décrit plus haut.

Ce qu’un compte ajouté partage et garde séparé :

- Chaque compte ajouté se connecte séparément et garde son propre historique de sessions.
- Vos paramètres, vos instructions, vos compétences et vos plugins sont partagés avec le compte propre du programme : les modifications s’appliquent donc aux deux.
- Pour Claude Code, un dossier que vous avez approuvé avec son propre compte l’est aussi avec un compte ajouté ; les règles d’autorisation propres au dossier s’appliquent donc dans ses sessions.
- Ses sessions reçoivent aussi les serveurs MCP que vous avez ajoutés à Claude Code, pour tout votre travail et pour le dossier. Un serveur auquel vous vous connectez dans le navigateur exige toujours cette connexion pour chaque compte.
- Deux comptes d’un même agent ne peuvent pas porter le même nom.
- Un compte Grok Build ajouté a son propre dossier, avec sa connexion et l’historique de sessions propre à Grok. Il partage les réglages propres à Grok Build : sa configuration, ses règles (`AGENTS.md`), ses compétences, ses plugins et ses connexions MCP.

Chaque compte ajouté a sa propre ligne, avec **Se connecter** ou **Changer de compte** ; son menu **⋯** propose **Se déconnecter**, **Renommer** et **Retirer** :

- **Renommer** demande un nouveau nom.
- **Se déconnecter** déconnecte le compte. Une session qui fonctionne avec lui passe à un autre compte dès votre prochain message (si **Changer de compte à une limite** est activé), ou ne peut plus fonctionner tant que le compte n’est pas reconnecté.
- **Retirer** retire le compte de l’app. Ses sessions disparaissent de la liste, mais leur historique reste sur le disque, sauf si vous cochez aussi **Supprimer aussi sa connexion et l’historique de ses sessions**. Vous ne pouvez pas retirer un compte tant que des sessions fonctionnent avec lui : arrêtez-les d’abord.

La [page Utilisation](/usage) affiche une carte pour chaque compte Claude Code, Codex ou Grok Build ajouté, avec ses propres limites.

## Choisir le compte avec lequel une session fonctionne

Quand l’agent que vous avez choisi a deux comptes ou plus à proposer, les **Options** de la page de démarrage affichent une ligne **Compte** (le compte propre d’un programme, s’il est déconnecté, n’est plus proposé dès que vous en avez ajouté un autre). Cliquez dessus :

![La ligne Compte sur la page de démarrage : Automatique, puis chaque compte avec la part de son utilisation consommée, et Gérer les comptes](images/agents-models-account-pick.webp)

- **Automatique** (« Celui qui a le plus d’utilisation restante ») est la première ligne et le choix par défaut. Hydor démarre chaque session sur un compte connecté qui a encore de l’utilisation pour son modèle, le moins utilisé en premier.
  - Les sessions en cours comptent un peu, de sorte que les sessions que vous démarrez ensemble sont réparties sur vos comptes.
  - Les comptes avec forfait passent en premier, puis les forfaits gratuits, puis les comptes sans limites de forfait (facturés à l’usage).
  - Un compte déconnecté n’est jamais utilisé, pas plus qu’un compte dont le forfait a refusé le modèle.
  - Quand tous les comptes ont atteint leur limite, la session démarre sur celui qui se réinitialise en premier (une session Claude Code peut continuer avec du crédit API à la place, voir plus bas).
- Chaque compte a une ligne sous son nom : la part de son utilisation consommée (« 49 % utilisé »), « À sa limite · se réinitialise dans 2 jours », « Aucune limite de forfait » ou « Non connecté » (vous ne pouvez pas choisir celui-là).
  - Le compte propre d’un programme porte le nom de son e-mail, ou « Compte propre de Claude Code » tant que son e-mail n’est pas connu.
  - Les autres portent les noms que vous leur avez donnés.
- **Gérer les comptes** ouvre Paramètres → Agents → Comptes.

Choisissez un compte et les nouvelles sessions de cet agent démarrent dessus, tant qu’il peut les accepter ; la page de démarrage s’en souvient, de la même façon partout. Quand il est déconnecté ou épuisé, un autre prend le relais (avec **Changer de compte à une limite** activé, voir plus bas). Si ce réglage est désactivé, il n’y a pas d’option **Automatique** : une session démarre sur le compte que vous avez choisi, sinon sur le premier qui est connecté, et y reste.

Les sous-agents Hydor sont aussi en Automatique, de même que le travail qui démarre tout seul, comme les tâches planifiées. Quand vous avez choisi un compte pour une session, les sous-agents Hydor qu’elle démarre d’eux-mêmes sur son propre programme fonctionnent avec ce compte.

Dès que son agent a deux comptes ou plus, une session affiche le nom de son compte, avec une icône de personne, en haut de la session. Si ce compte atteint une limite d’utilisation, l’avis de limite au-dessus de la zone de message concerne ce compte. Sur la page de démarrage, l’avis ne s’affiche en mode Automatique que lorsque tous les comptes connectés ont atteint leur limite, et concerne celui qui revient en premier ; les comptes déconnectés ne comptent pas.

Pour déplacer vous-même une session vers un autre compte, cliquez sur la pastille **Compte** de la session et choisissez-en un (elle liste les comptes, sans Automatique). Cela fonctionne pour les sessions Claude Code, Codex et Grok Build, et prend effet dès votre prochain message. L’historique Grok d’une session Grok Build la suit ; si Grok ne peut pas la rouvrir sous l’autre compte, elle repart de zéro, avec une note.

## Donner des variables d’environnement à un compte (un proxy)

Un programme d’agent démarre avec l’environnement de votre shell de connexion, que Hydor lit une seule fois avec `bash -lic`. Certaines configurations demandent davantage : Codex derrière un proxy local a besoin que `https_proxy`, `http_proxy` et `all_proxy` soient définies, comme vous les `export` dans un terminal avant de lancer `codex`. Donnez ces variables au compte :

1. Ouvrez [Paramètres → Agents → Comptes](/settings?s=accounts&find=Accounts).
2. Sous la ligne du compte, cliquez sur **Variables d’environnement**. Chaque compte en a une : la connexion propre au programme et chaque compte ajouté. La zone est là dès que la page s’ouvre, pendant que les lignes affichent encore un indicateur de chargement pour la vérification de leur connexion : vous pouvez donc définir un proxy avant la fin de cette vérification (derrière un proxy, elle peut durer jusqu’à une minute).
3. Saisissez un `NAME=value` par ligne, par exemple `https_proxy=http://localhost:7890`. Les lignes vides et celles qui commencent par `#` sont ignorées, et un `export ` devant une ligne ou des guillemets autour d’une valeur ne posent pas de problème.
4. Cliquez sur **Enregistrer**. Une ligne qui n’est pas de la forme `NAME=value`, ou un nom que Hydor refuse, affiche son message sous la zone de saisie.

À savoir :

- **Elles s’appliquent aux sessions démarrées après l’enregistrement.** Une session en cours garde l’environnement avec lequel elle a commencé. Le programme inactif du compte (celui qui lit ses modèles et son utilisation) redémarre avec elles, et la connexion de la ligne est vérifiée de nouveau aussitôt (un indicateur de chargement s’affiche sur la ligne pendant ce temps).
- **Une erreur réseau ouvre la zone pour vous.** Quand la vérification de la connexion d’une ligne échoue comme le ferait l’absence de proxy (un délai dépassé, une connexion refusée, un nom qui ne se résout pas), la ligne indique « Le réseau est inaccessible. Derrière un proxy ? Indiquez-le plus bas, dans Variables d’environnement. » et sa zone est ouverte. Le message de Claude Code « Impossible de lire l’état de connexion de Claude Code » n’en donne pas la cause : la ligne se contente alors de demander « Derrière un proxy ? ».
- **Avant la première connexion**, la même zone se trouve dans la boîte de dialogue de connexion (**Se connecter** ou **Ajouter un compte**) : une section repliée **Derrière un proxy ?** qui enregistre les mêmes variables pour ce compte, avant que vous demandiez le lien de connexion.
- **Elles viennent après l’environnement de votre shell de connexion**, donc une variable définie ici l’emporte sur la même variable définie là. Les variables de dossier propres au compte (`CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `GROK_HOME`) ne sont jamais modifiées.
- **Limites.** 50 variables au maximum par compte, des noms composés de lettres, de chiffres et de `_` (sans commencer par un chiffre), des valeurs de 4 096 caractères au plus, sans saut de ligne. Les noms que Hydor définit lui-même sont refusés : `PATH`, `HOME`, `USER`, `SHELL`, `CODEX_HOME`, `CLAUDE_CONFIG_DIR`, `GROK_HOME`, `ANTHROPIC_API_KEY` (Hydor l’utilise pour le crédit d’API) et tout nom commençant par `HYDOR_`.
- **Un proxy en exclut cet ordinateur.** Lorsque `http_proxy`, `https_proxy` ou `all_proxy` (en minuscules ou en majuscules) se retrouve définie pour un compte, Hydor ajoute `localhost`, `127.0.0.1` et `::1` à `no_proxy` et `NO_PROXY` (après ce que vous avez écrit, sans doublon), afin que l’agent atteigne toujours les outils propres à Hydor.
- **Les requêtes propres à Hydor pour le compte passent aussi par le proxy** : les requêtes de Custom vers les modèles de votre forfait ChatGPT, la vérification d’une clé d’API Anthropic, la lecture des réinitialisations de limites de Claude Code. Elles passent par un proxy `http://` ou `https://` (avec un utilisateur et un mot de passe si l’adresse en contient), et ignorent les hôtes que nomme `no_proxy`. Un proxy `socks5://` fonctionne pour le programme d’agent lui-même, qui reçoit la variable telle que vous l’avez écrite, mais pas pour ces requêtes, qui passent alors en direct.
- **Un proxy pour tout ce que Hydor demande lui-même** (listes de modèles, OpenRouter, recherche web, lecture de pages…) se met dans `~/.config/hydor.env` (`%USERPROFILE%\.config\hydor.env` sous Windows), le fichier que lisent le service et les apps de bureau : `https_proxy=http://localhost:7890`, `http_proxy=…` et, pour les hôtes à joindre directement, `no_proxy=…`, un par ligne. Redémarrez ensuite Hydor (quittez et rouvrez l’app de bureau). Lancer Hydor depuis un shell qui les exporte fonctionne aussi. `localhost`, `127.0.0.1` et `::1` restent toujours en direct, le proxy d’un compte ou d’un point de terminaison passe en premier pour ses requêtes, et un proxy `socks5://` n’est pas utilisé pour ces requêtes. Les programmes des agents ne reçoivent pas ces variables : ils utilisent celles du compte, décrites plus haut.
- **Votre shell de connexion est lu avec bash.** Ce que vous `export` dans `.zshrc` ou dans la configuration de fish n’est pas pris en compte : mettez-le donc ici, ou dans `~/.bashrc` ou `~/.profile`.
- **Les valeurs s’affichent dans la zone de saisie** pour toute personne pouvant ouvrir les Paramètres, y compris le mot de passe d’un proxy.

## Utiliser tous vos comptes : changer à une limite

Avec au moins deux comptes pour le même agent, l’app les utilise tous : les nouvelles sessions démarrent sur un compte qui a encore de l’utilisation disponible, et quand un compte est épuisé, votre travail se poursuit avec un autre.

Ouvrez [Paramètres → Agents → Comptes](/settings?s=accounts&find=Switch%20accounts%20at%20a%20limit) et repérez **Changer de compte à une limite**, dans le groupe **À une limite d’utilisation** sous **Comptes**.

![Le groupe À une limite d’utilisation dans Paramètres, Comptes : les interrupteurs Changer de compte à une limite et Utiliser le crédit d’API à une limite](images/agents-models-limit.webp)

- Il s’affiche dès que vous avez ajouté un compte, y compris celui de Grok Build.
- Son (i) explique que les nouvelles sessions démarrent sur le compte qui a le plus d’utilisation restante, et que lorsque le compte d’une session est à court d’utilisation ou déconnecté, la session passe sur un autre compte de cet agent qui a encore de l’utilisation, puis continue.
- Il est activé dès le départ et fonctionne même quand aucun navigateur n’est ouvert.
- Désactivez-le ici si vous préférez choisir vous-même le compte : il n’y a alors plus d’option **Automatique**, et aucune session ne change de compte d’elle-même.

Voici ce qui se passe quand le compte d’une session atteint une limite :

```mermaid
flowchart TD
  A[Un tour s’arrête parce que le compte de la session a atteint sa limite d’utilisation] --> B{Changer de compte à une limite est-il activé ?}
  B -- Non --> Z[La session reste sur son compte]
  B -- Oui --> C{Un autre compte connecté de cet agent a-t-il encore de l’utilisation pour le modèle ?}
  C -- Oui --> D[La session passe sur le moins utilisé, avec tout son historique, et continue]
  C -- Non --> E{Claude Code, avec Utiliser le crédit d’API à une limite activé ?}
  E -- Oui --> F[La session continue, facturée sur une clé d’API]
  E -- Non --> G{Reprendre après les limites d’utilisation est-il activé ?}
  G -- Oui --> H[Elle continue sur le compte qui se réinitialise en premier]
  G -- Non --> I[Elle attend que vous la repreniez]
```

### Ce qui se passe quand un compte est épuisé

- Quand un tour s’arrête parce que le compte de la session a atteint sa limite d’utilisation, l’app choisit un autre compte connecté du même agent qui a encore de l’utilisation (le moins utilisé) et y déplace la session avec tout son historique.
  - Elle envoie « … reached its usage limit, so this session now runs on …. Continue where you left off. »
  - Une courte note en bas de l’écran indique sur quel compte la session est passée.
- Tous les comptes d’un programme comptent, le sien et ceux que vous avez ajoutés. Les comptes Claude Code relaient les comptes Claude Code, Codex relaie Codex, Grok Build relaie Grok Build. Antigravity CLI n’a pas d’autre compte vers lequel basculer, donc cela ne s’y applique jamais (voir [Antigravity CLI](#antigravity-cli)).
- Un objectif piloté par l’app appartient à l’app : il continue donc sur le nouveau compte. Un objectif saisi avec `/goal` dans Codex suit la session et continue.
- Les sessions ouvertes dans VS Code ou dans un terminal restent sur leur compte.
- Les réinitialisations de limite (crédits de réinitialisation Codex, octrois de réinitialisation Claude) et le crédit d’API restent réservés à Claude Code et à Codex.

Sous-agents :

- Les sous-agents qu’une session Claude Code exécute en arrière-plan continuent eux aussi. Ceux qui travaillent encore quand la limite est atteinte s’arrêtent à leur prochaine étape, leur travail étant gardé, et l’app les attend (deux minutes au plus) avant de déplacer la session. Le message les nomme alors, et l’agent reprend chacun là où il s’était arrêté.
- Si seuls les sous-agents atteignent une limite (celle de leur modèle uniquement), la session passe sur un autre compte une fois son tour terminé et quand plus aucun d’eux ne travaille.
- Les sous-agents Hydor (les sessions qu’un agent démarre pour faire une partie de son travail) sont des sessions à part entière : chacun change donc de compte de lui-même quand une limite arrête son tour. L’agent qui l’a démarré apprend qu’il continue, et non qu’il a échoué, et reçoit sa réponse quand il a terminé.

### Ce qui compte comme une limite

- Ce qui compte, c’est l’utilisation restante pour le modèle que la session exécute. Une limite propre à un seul modèle, comme une limite hebdomadaire pour Fable, ne retient que les sessions sur ce modèle : une session sur Sonnet ou Opus passe quand même sur un compte qui n’a épuisé que sa part Fable.
- Un compte dont l’abonnement n’inclut pas le modèle de la session est écarté pour cette session (Claude Code indique que le modèle « requires usage credits », comme Fable avec un abonnement Pro). La session passe sur un compte dont l’abonnement inclut le modèle, ou attend la première de ces réinitialisations, et la note indique « …'s plan does not include … ».
- Un compte Grok Build est à sa limite quand l’utilisation de son forfait pour la période (une semaine, en règle générale) est épuisée et qu’il n’a plus ni crédits prépayés ni paiement à l’usage.
  - La session passe alors sur un autre compte Grok connecté qui a encore de l’utilisation (le moins utilisé) et continue avec « … reached its usage limit, so this session now runs on … ».
  - Une brève limite de débit (une rafale de requêtes) ne déplace rien : elle passe d’elle-même.
  - L’avis de limite au-dessus de la zone de message s’affiche aussi pour les sessions Grok.

### Un problème de facturation de l’abonnement

Si Claude Code interrompt votre requête à cause d’un problème de facturation de l’abonnement (il ne peut pas utiliser l’abonnement du compte, en général parce qu’un paiement est en retard), le tour est marqué comme échoué et ce compte est écarté à partir de là, même après un redémarrage : aucune session n’y passe ni n’y démarre.

- Il est de nouveau utilisé dès que son utilisation affiche de nouveau les limites de son forfait (après paiement ou renouvellement), dès qu’un tour y aboutit, ou quand vous vous y reconnectez ou le choisissez pour une session. Sinon, il est réessayé au bout d’un jour au plus.
- Avec **Changer de compte à une limite** activé, Hydor poursuit votre dernière requête sur un autre abonnement Claude connecté dont l’utilisation montre de la marge pour le modèle.
- Quand aucun n’a de marge, la session continue d’elle-même sur le premier compte disponible, avec **Reprendre après les limites d’utilisation** activé, et son avis indique quand. L’agent qui a démarré un sous-agent Hydor apprend qu’il continue, et non qu’il a échoué.
- Si Hydor ne peut pas changer de compte, l’erreur de facturation reste visible dans la session.

### Quand tous les comptes sont à leur limite

Rien ne bouge (sauf si **Utiliser le crédit d’API à une limite** est activé, plus bas, pour Claude Code). Avec **Reprendre après les limites d’utilisation** activé, la session continue quand le premier compte se réinitialise, sur ce compte. L’avis de limite sur la page de démarrage nomme alors ce compte et indique quand il se réinitialise (« Work resets first, in 3 h 36 min »). Cela vaut aussi pour les sessions Grok Build. Plus de détails dans [Utilisation, limites et coûts](/guide/usage#continue-sessions-automatically-after-a-limit).

### Quand plusieurs sessions attendent

- Juste après la réinitialisation de la limite d’un compte, l’app relit son utilisation avant de décider où va une session en attente : la session y passe donc tout de suite, au lieu d’être renvoyée sur le compte dont elle est encore à la limite.
- Les sessions qui changent de compte d’elles-mêmes passent une par une : quand un compte a de nouveau de l’utilisation alors que plusieurs sessions attendent, chacune ne passe qu’une fois que le coût de la précédente apparaît dans l’utilisation de ce compte.
- Quand les sessions qui y sont passées ont consommé environ la moitié de la marge du compte au moment où la première est arrivée, il n’en accepte plus tant qu’elles travaillent, afin qu’elles aient de la place pour continuer.
  - Les autres attendent le prochain compte disponible, et leur avis en donne la raison (« Work 3 still has usage left, kept for the 4 sessions that moved there. »).
- Un message que vous envoyez à une session en attente, ou une nouvelle session que vous démarrez, n’est jamais retenu par ce mécanisme.

### Quand une session ne peut pas changer de compte, et nouveaux messages

- Si une session ne peut pas être déplacée, une courte note en bas de l’écran en donne la raison et la session reste sur son compte : avec **Reprendre après les limites d’utilisation** activé, elle continue quand ce compte se réinitialise.
- Une copie de l’historique de la session laissée dans l’autre compte par un déplacement précédent ne bloque pas le changement : l’historique remplace cette copie, et tout ce qui diffère dans la copie va dans la **Corbeille** de la page Fichiers.
- Une nouvelle session sur un compte que vous avez choisi, à sa limite ou déconnecté, démarre à la place sur un compte qui a de l’utilisation disponible (quand aucun n’en a, sur celui qui se réinitialise en premier, et son avis indique quand elle y continue).
- Un message que vous envoyez à une session dont le compte est à sa limite ou déconnecté déplace d’abord la session, afin que le message ne soit pas refusé ; il en va de même pour un fork.
  - Avec votre message, l’agent apprend qu’il s’exécute maintenant sur un compte qui a de l’utilisation disponible, et n’attend donc pas la réinitialisation de l’ancien compte.
  - Il apprend aussi lesquels de ses sous-agents peuvent continuer.

### Questions rapides

Les questions rapides de l’app à Claude Code ou à Codex (le modèle d’appoint sur **Automatique**, les étapes rapides de modèle d’une app, les messages de commit, les descriptions de pull request, les suggestions de commandes) sollicitent d’abord vos comptes connectés qui ont encore de l’utilisation, puis passent au suivant quand l’un ne peut pas répondre. Quand ni Claude Code ni Codex ne peuvent répondre, l’un de vos modèles Custom prend le relais (voir [Quand un compte est déconnecté](#when-an-account-is-signed-out)).

## Quand un compte est déconnecté

Un compte Claude Code, Codex ou Grok Build peut se retrouver déconnecté : sa connexion a pris fin ou a été révoquée, et le programme affiche « Not logged in · Please run /login » ou « 401 Unauthorized ». Hydor le lit dans le programme lui-même (son état et son utilisation) et le sait donc avant qu’un message ne soit refusé.

- Un compte déconnecté est ignoré jusqu’à ce qu’il soit de nouveau connecté, ici ou dans un terminal (l’app s’en aperçoit en quelques minutes tant qu’elle est ouverte).
- Une connexion révoquée peut encore sembler active au programme : lorsqu’elle est refusée, le compte est ignoré pendant 15 minutes, puis réessayé.
- L’app contourne le problème quand elle le peut, et ne vous demande de vous reconnecter que lorsque rien d’autre ne peut faire le travail.
- Pour un Claude Code ou un Codex auquel vous ne vous êtes jamais connecté ici, elle vous demande de vous connecter, sans « de nouveau », et Hydor ne démarre ni ses sessions ni ses sous-agents Hydor : elle en explique la raison à la place.

### Sessions Grok Build et Antigravity CLI

Lorsque l’une d’elles est refusée à cause de sa connexion en plein tour, la session s’arrête, et une bannière au-dessus de sa zone de message indique « <compte> est déconnecté » avec un bouton **Se connecter** ; une fois que vous êtes connecté, elle reprend toute seule.

- Une session Antigravity CLI ne le fait que si vous avez terminé vous-même la connexion, dans la boîte de dialogue de l’invite ou dans les Paramètres. Lorsque Hydor ne fait que constater une connexion, l’invite disparaît et la session indique « Antigravity CLI fonctionne de nouveau. Envoyez un message pour continuer. », car Hydor n’envoie à Antigravity CLI aucun message que vous n’avez pas envoyé.
- Antigravity CLI n’a aucun autre compte vers lequel basculer, et sa ligne dans **Comptes** le montre déconnecté. Une session Grok Build peut aussi passer à un autre compte connecté dès votre prochain message, lorsque **Changer de compte à une limite** est activé.
- Si vous démarrez une session alors que son compte est déconnecté, la page de la nouvelle session indique « Antigravity CLI n’est pas connecté. Connectez-vous, et la session démarre. » (ou Grok Build) et ouvre la même connexion ; une fois celle-ci terminée, la session démarre. Si vous fermez la connexion à la place, votre message reste dans la zone de la page de démarrage.

### Ce qui arrive à vos sessions et au travail en arrière-plan

- **Vos sessions.** Lorsque le compte d’une session est déconnecté et que [Changer de compte à une limite](/settings?s=accounts&find=Switch%20accounts%20at%20a%20limit) est activé (c’est le cas au départ), la session passe, avec tout son historique, à un autre compte connecté du même agent qui a encore de l’utilisation disponible.
  - Un message que vous envoyez, ou un fork, la fait passer d’abord, pour qu’elle ne soit pas refusée. Après un tour de Claude Code ou de Codex qui a été refusé, la session passe à l’autre compte et poursuit là-bas.
  - Une courte note en bas de l’écran indique « <session> : <compte> est déconnecté, la session continue donc sur <autre compte> », et l’agent reçoit « … est déconnecté, cette session s’exécute donc maintenant sur …. Continue là où tu t’étais arrêté. »
- **Quand une session ne peut pas passer à un autre compte.** Lorsque **Changer de compte à une limite** est désactivé, ou qu’aucun autre compte de cet agent n’a d’utilisation disponible, la session s’arrête.
  - Une bannière au-dessus de sa zone de message indique « <compte> est déconnecté » et « Cette session continue dès que vous vous reconnectez. », avec un bouton **Se connecter**.
  - Une fois que vous êtes de nouveau connecté, ici ou dans un terminal, la session reprend toute seule, et l’agent reçoit « Reconnecté. Continue là où tu t’étais arrêté. »
- **Travail en arrière-plan.** Les petites tâches du [modèle d’appoint](/settings?s=models&find=Helper%20model) réglé sur **Automatique** (titres de session, notes de mémoire, raccourcissement de [votre profil](/guide/memory#your-profile), étapes rapides d’une app avec modèle, messages de commit, descriptions de pull request…) ignorent un compte déconnecté.
  - Les comptes connectés de Claude Code sont sollicités en premier, ceux qui ont encore de l’utilisation avant ceux qui sont à une limite, puis ceux de Codex de la même manière. Un programme auquel vous n’êtes pas connecté n’est pas démarré du tout.
  - Lorsque ni Claude Code ni Codex ne peuvent répondre (déconnectés, à une limite ou non installés), un de vos modèles **Custom** fait le travail.
  - C’est celui que le niveau **Rapide** de Custom désigne dans [Paramètres → Agents → Modèles → Niveaux](/settings?s=models&find=Tiers) (puis **Standard**, et pour les rares tâches plus lourdes **Meilleur**, puis **Max**), ou sinon le modèle le moins cher que vous avez ajouté (un modèle sur cet ordinateur compte comme gratuit).
  - Les modèles d’un forfait Grok associé comptent aussi, car ils répondent par Grok Build, un autre programme que ces deux-là ; avec seulement un forfait Grok associé, ce travail s’exécute donc sur lui.
  - Deux modèles au plus sont essayés. Ce que cela coûte compte comme l’utilisation de n’importe quel modèle Custom.

### L’invite de connexion

Uniquement lorsque rien n’a pu faire le travail et qu’un compte était déconnecté, une carte s’affiche sur toutes les pages, en bas à droite (au-dessus de la zone de message sur un téléphone).

- Son titre est « Reconnectez-vous à Claude Code » (ou à Codex, Grok Build ou Antigravity CLI ; « Connectez-vous à Claude Code » lorsque vous ne vous y êtes jamais connecté ici).
- Dessous figure « <compte> est déconnecté. » (le nom ou l’e-mail du compte, ou « le compte propre de Claude Code »), et la raison de la demande : « Le travail en arrière-plan en a besoin (raccourcissement de votre profil), et aucun autre compte ni modèle Custom n’a pu le faire. » ou, pour une session qu’elle a arrêtée, « … continue dès que vous vous connectez. »
- **Se connecter** ouvre la même boîte de dialogue de connexion que [Paramètres → Agents → Comptes](/settings?s=accounts).
- **Pas maintenant** masque la carte pendant une heure ; une session qui s’arrête à cause de cela affiche de nouveau la carte, et la bannière de cette session reste. Tant qu’une session qu’elle a arrêtée est à l’écran, c’est la bannière au-dessus de sa zone de message qui fait la demande, et la carte s’efface.
- Deux cartes au plus s’affichent à la fois, puis « +N de plus » vous mène à Paramètres → Agents → Comptes.
- Une carte disparaît dès que le compte est de nouveau connecté, depuis la carte, depuis les Paramètres ou dans un terminal (l’app s’en aperçoit en quelques minutes tant qu’elle est ouverte).
  - Une connexion à Antigravity CLI faite dans un terminal n’est pas détectée de cette façon : utilisez **Se connecter** sur la carte.
  - Elle disparaît aussi dès que le travail en arrière-plan est de nouveau accompli autrement (un autre compte ou un modèle Custom répond).
- Lorsque Claude Code et Codex sont tous deux déconnectés, seul Claude Code, qui répond en premier, est signalé.

Votre profil l’indique aussi : lorsque son raccourcissement a échoué parce qu’un compte est déconnecté, la raison affichée dessous le dit (« Votre compte Claude Code « Work » est déconnecté, et aucun autre compte ni modèle Custom n’a pu le faire : reconnectez-vous (Paramètres → Agents → Comptes). », ou « Claude Code est déconnecté, et aucun autre compte ni modèle Custom n’a pu le faire : … » pour le compte propre du programme tant que son e-mail n’est pas connu) et la carte apparaît.

### Quand Google vous demande de vérifier le compte

Google peut exiger cette vérification avant qu’Antigravity CLI refonctionne. Ses sessions s’ouvrent toujours, mais un message ne reçoit en retour que « Verification Required ». Hydor lit alors une fois l’utilisation de votre forfait avec Antigravity CLI, d’où provient la page de Google, et vous le demande dans la session.

- Une bannière au-dessus de sa zone de message indique « Google vous demande de vérifier ce compte avant qu’Antigravity CLI refonctionne. » et « Cette session continue dès que c’est fait. », avec **Vérifier votre compte**, qui ouvre la page de Google, et **Vérifier à nouveau**.
- Sur les autres pages, une carte dit la même chose, avec en plus **Pas maintenant**.

- Une fois le compte vérifié, appuyez sur **Vérifier à nouveau** dans l’invite : lorsqu’Antigravity CLI refonctionne, l’invite disparaît et la session continue aussitôt, et l’agent reçoit « Compte vérifié. Continue là où tu t’étais arrêté. »
- Une vérification faite ailleurs (ouvrir la [page Utilisation](/usage), son bouton **Actualiser** ou **Vérifier à nouveau** sur sa carte) ne fait que retirer l’invite, et la session indique « Antigravity CLI fonctionne de nouveau. Envoyez un message pour continuer. »
- Tant que Google demande encore la vérification, une note indique « Google vous demande encore de vérifier ce compte ».
- Se reconnecter, avec un autre compte par exemple, retire aussi l’invite, et la session continue.

## Utiliser le crédit d’API quand tous les comptes sont à leur limite

Si vous avez une clé d’API Anthropic (depuis [console.anthropic.com](https://console.anthropic.com) → API keys), vos sessions Claude Code peuvent continuer avec elle lorsque tous les comptes Claude Code ont atteint leur limite d’utilisation, au lieu de s’arrêter. Cela coûte de l’argent : la session est facturée par Anthropic aux tarifs de l’API tant qu’elle fonctionne ainsi, hors de votre abonnement.

1. Ouvrez [Paramètres → Agents → Comptes](/settings?s=accounts&find=Use%20API%20credit%20at%20a%20limit). Sur la ligne d’un compte Claude Code dans **Comptes** (le compte propre du programme, ou un compte que vous avez ajouté), cliquez sur **⋯** puis sur **Ajouter une clé d’API…**.
2. Collez la clé dans **Clé d’API Anthropic** et cliquez sur **Enregistrer la clé**. L’app la vérifie auprès d’Anthropic et la conserve chiffrée sur cet ordinateur. La ligne affiche alors une étiquette **Crédit API**. **Modifier la clé d’API…** la remplace et **Retirer la clé d’API** la supprime.
3. Activez **Utiliser le crédit d’API à une limite**, dans le groupe **À une limite d’utilisation**. Il apparaît dès que Claude Code est connecté ou que vous avez ajouté un compte Claude Code.
   - Son (i) explique que, lorsque tous les comptes Claude Code ont atteint leur limite d’utilisation, les sessions continuent, facturées à la clé d’API Anthropic d’un compte, au lieu de s’arrêter.
   - Il précise aussi que le réglage est désactivé tant que vous ne l’activez pas.

Ce qui se passe ensuite :

- Lorsque le compte d’une session Claude Code atteint sa limite d’utilisation, l’app essaie d’abord ce que fait **Changer de compte à une limite** : un autre compte qui a encore de l’utilisation disponible. Ce n’est que lorsqu’aucun n’en a plus, et que le réglage est activé, que la session continue, facturée à la clé d’API.
- La session reste sur son propre compte, son historique ne bouge donc pas. Si ce compte n’a pas de clé, la clé d’un autre compte Claude Code est utilisée.
- La session affiche une étiquette **Crédit API** à côté de son compte, en haut. Survolez-la pour voir pourquoi.
- Lorsqu’un forfait dispose de nouveau d’utilisation, la session y revient après la fin de son prochain tour : vers son propre compte, ou vers un autre qui a de l’utilisation disponible. Vous n’avez rien à faire.
- Si l’app ne peut pas lire l’utilisation d’un compte, elle ne bascule jamais votre travail vers la facturation à l’API.
- Codex n’est pas concerné : il n’a pas de crédit d’API.

## Ajouter Gemini CLI, OpenCode et d’autres agents ACP

Ouvrez [Paramètres → Agents → Plus d’agents](/settings?s=agents&find=Agents%20that%20speak%20ACP).

![Paramètres, Plus d’agents : Vos agents (Custom et ceux que vous avez ajoutés) et les Agents compatibles ACP que vous pouvez ajouter](images/agents-models-more-agents.webp)

- **Vos agents** (ils apparaissent à côté de Claude Code et de Codex quand vous démarrez une session) liste Custom en premier, puis les agents que vous avez ajoutés. Chacun affiche une coche quand son programme est installé ici, ou une croix et « non installé ».
- **Agents compatibles ACP** (installez-en un, connectez-vous une fois dans sa propre CLI, puis ajoutez-le ici) liste les agents connus que vous n’avez pas encore ajoutés : Gemini CLI, OpenCode, Qwen Code, Goose, Kimi CLI, Auggie, Grok Build, Antigravity CLI et d’autres.
  - Les agents installés arrivent en premier.
  - Une ligne qui indique « Non installé » explique comment l’obtenir.
  - La liste affiche les quelques premiers agents non installés ; **Tout afficher** montre les autres.

Pour en ajouter un :

1. Cliquez sur **Ajouter** à la fin de sa ligne. Le bouton se détache visuellement quand le programme est déjà installé.
2. Si l’app sait l’installer (Gemini CLI, OpenCode, Qwen Code, Auggie, Grok Build et les agents qui ont besoin d’un adaptateur ACP), elle l’installe aussitôt, en arrière-plan. Goose, Kimi CLI et les autres, vous les installez vous-même, avec la commande ou l’adresse indiquée sur leur ligne. Antigravity CLI s’installe lorsque vous vous y connectez.
3. Connectez-vous une fois dans le programme propre à l’agent : ouvrez le [Terminal](/terminal), exécutez sa commande (par exemple `gemini`) et suivez sa procédure de connexion. Si vous sautez cette étape, une session vous le dit : « Gemini CLI n’est pas connecté. Exécutez gemini une fois dans un terminal et connectez-vous-y, puis réessayez. »
   - Grok Build et Antigravity CLI font exception : ils se connectent dans [Paramètres → Agents → Comptes](/settings?s=accounts).
   - Après **Ajouter** pour l’un ou l’autre, la note au bas de l’écran propose un bouton **Se connecter** qui mène à cet endroit.

Gemini CLI convient à une clé d’API Gemini ou à une licence Gemini Code Assist Standard ou Enterprise ; son préréglage ici le démarre avec `--acp`. Depuis le 18 juin 2026, il ne prend plus en charge Google AI Pro et Ultra (ni Gemini Code Assist pour les particuliers) : utilisez Antigravity CLI pour ces formules.

L’agent apparaît désormais dans la liste **Options → Fonctionne avec** de la page de démarrage.

Pour modifier un agent ajouté, cliquez sur **Modifier**. Pour le retirer, ouvrez son menu **⋯**, choisissez **Retirer** et confirmez : ses sessions restent listées, mais pour les poursuivre il faut configurer à nouveau l’agent. Custom est intégré : sa ligne indique « Intégré : modèles d’OpenRouter, d’Ollama et de vLLM, dans Paramètres → Modèles » et comporte un bouton **Modèles** au lieu de Modifier et Retirer.

### Grok Build

**Grok Build** est l’agent de code de xAI (le programme `grok`). Appuyez sur **Se connecter** sur sa ligne **Grok Build** dans [Paramètres → Agents → Comptes](/settings?s=accounts), et c’est tout (**Ajouter** sur sa ligne ici fonctionne aussi).

- L’app l’installe depuis npm (`@xai-official/grok`) la première fois qu’il est nécessaire, ou utilise un programme déjà présent, y compris celui de l’installeur de xAI dans `~/.grok/bin`.
- Il apparaît ensuite sous **Programmes d’agents** et il est tenu à jour avec les autres.
- Hydor l’exécute via ACP, avec les outils de l’app, les cartes d’approbation et les modèles de Grok.

**Autorisations.** Une session propose **Demander**, **Accepter les modifications** et **Contourner** sous **Options**, comme celle de Claude Code (voir [Ce que signifie chaque mode d’autorisation](/guide/sessions#what-each-permissions-mode-means)).

Il se connecte autrement que les autres agents ACP : pas dans le Terminal, mais dans [Paramètres → Agents → Comptes](/settings?s=accounts), où sa ligne **Grok Build** est présente dès le départ (voir [Connecter Claude Code, Codex et Grok Build](#sign-claude-code-codex-and-grok-build-in)). Vous pouvez aussi y ajouter d’autres comptes Grok.

### Antigravity CLI

**Antigravity CLI** est l’agent de code de Google pour le terminal (le programme `agy`), et celui qui fonctionne avec votre formule Google AI. Depuis le 18 juin 2026, Gemini CLI ne prend plus en charge Google AI Pro et Ultra (ni Gemini Code Assist pour les particuliers). Gemini CLI reste utilisable avec une clé d’API Gemini ou une licence Gemini Code Assist Standard ou Enterprise.

**Installation.**

Google demande que les autres apps n’intègrent ni ne modifient le programme, et qu’il soit installé avec l’installeur de Google. L’app est donc livrée sans lui, et quand `agy` n’est pas sur cet ordinateur, **Obtenir le lien de connexion** sur la ligne **Antigravity CLI** dans [Paramètres → Agents → Comptes](/settings?s=accounts) commence par exécuter l’installeur de Google, tel quel, en arrière-plan : « Installation d’Antigravity CLI d’abord, avec l’installeur de Google : cela prend une minute ou deux. »

- Il n’y a rien à ouvrir ni à saisir. Il place `agy` dans `~/.local/bin` (sous Windows dans `%LOCALAPPDATA%\agy\bin`), et fermer la boîte de dialogue le laisse terminer.
- Quand il n’y arrive pas, la boîte de dialogue en donne la raison et affiche la commande à exécuter vous-même ; **Page de Google**, dans la boîte de dialogue, en dit plus. Sa ligne dans [Paramètres → Agents → Plus d’agents](/settings?s=agents&find=Agents%20that%20speak%20ACP) affiche aussi la commande.

Sous macOS et Linux, la commande est :

```
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

Sous Windows, dans PowerShell :

```
irm https://antigravity.google/cli/install.ps1 | iex
```

Il se met à jour tout seul : il ne fait donc pas partie des **Programmes d’agents** que l’app tient à jour.

**Connexion.**

[Paramètres → Agents → Comptes](/settings?s=accounts) affiche dès le départ une ligne **Antigravity CLI**, avec une connexion qui lui est propre (si vous vous êtes déjà connecté à `agy` dans un terminal, **Se connecter** ne fait que le relier, et une connexion terminée l’ajoute aux agents avec lesquels vous pouvez démarrer une session) :

1. Cliquez sur **Se connecter**, puis sur **Obtenir le lien de connexion**. Si Antigravity CLI n’est pas encore installé, cela prend d’abord une minute ou deux.
2. Cliquez sur **1. Ouvrez ce lien** : c’est la page de connexion de Google. Connectez-vous avec votre compte Google, un compte personnel avec Google AI Pro, Ultra, Plus ou la formule gratuite d’Antigravity. La page affiche alors un code.
3. Collez le code dans **2. Collez le code de la page** (ou l’adresse complète de la page sur laquelle vous arrivez) et cliquez sur **Terminer la connexion**.

La ligne affiche ensuite l’e-mail, et la formule (Google AI Pro, par exemple) une fois qu’une session a été ouverte.

- **Se déconnecter**, dans le menu **⋯** de la ligne, déconnecte Antigravity CLI sur cet ordinateur, pour tous les programmes qui l’utilisent.
- Dans l’app de terminal, `hydor accounts sign-in antigravity` effectue la même connexion.
- Si vous démarrez une session alors qu’il est déconnecté, la page de la nouvelle session propose la connexion et démarre la session une fois celle-ci terminée ; si la déconnexion survient au milieu d’une session, elle vous demande de vous connecter sur place.
- Google peut aussi vous demander de vérifier le compte avant que le programme refonctionne (voir [Quand un compte est déconnecté](#when-an-account-is-signed-out)).

**Modèles et effort.**

Sur la page de démarrage et dans une session, **Modèle** liste les modèles propres à Antigravity CLI (modèles Gemini 4, modèles Claude et d’autres que votre formule propose) et **Effort** (dans **Options** sur la page de démarrage) les niveaux de réflexion du modèle choisi, comme low, medium, high et xhigh.

- Les Orchestrators de Google (un modèle qui planifie, associé à Hydrogen qui fait le travail) sont absents du menu : les [niveaux](#tiers-a-model-for-each-kind-of-job) font cela avec des sous-agents que vous pouvez voir, ouvrir et arrêter. Une session qui en utilise un le garde.
- **Autorisations** propose **Demander**, **Accepter les modifications**, **Automatique**, **Plan** et **Contourner**, comme celles de Claude Code : en **Contourner**, il ne demande jamais (voir [Ce que signifie chaque mode d’autorisation](/guide/sessions#what-each-permissions-mode-means)).
- Ses cartes d’approbation fonctionnent comme pour les autres agents ACP, et les outils de l’app (recherche, pages, sous-agents) s’exécutent sans demander, comme dans Claude Code et Codex.
- Antigravity CLI ne montre à son modèle qu’une partie d’une longue liste d’outils : Hydor lui donne donc directement les principaux (sous-agents, recherche web, navigateur et utilisation de l’ordinateur, entre autres) et un de plus, `call_tool`, qui atteint tous les autres.

**Automatique et sous-agents.**

**Modèle** s’ouvre sur **Automatique**, comme pour Claude Code et Codex : une session que vous démarrez réfléchit avec Meilleur (Gemini 4 Neon à high au départ), confie les parties bien délimitées à des sous-agents Hydor sur Standard (Gemini 4 Neon à medium) et Rapide (Gemini 4 Hydrogen à low), et peut passer elle-même à Max (Gemini 4 Carbon à high).

Ses sous-agents s’exécutent aussi sur Antigravity CLI, avec votre formule et dans le mode d’autorisation propre à la session : ils vous demandent avant les commandes quand elle le fait, et jamais en **Contourner**. Leurs réponses lui reviennent d’elles-mêmes. Quand la limite de la formule l’a arrêtée, ils attendent dans la file d’attente au-dessus de la zone de message jusqu’à ce que vous appuyiez sur **Reprendre**.

**Ce que les conditions de Google impliquent ici.**

Depuis le 30 novembre 2026, les [conditions de Google](https://antigravity.google/terms) (point 6) autorisent l’exécution d’Antigravity CLI non modifié dans l’interface d’une autre app (via ACP, comme le fait Hydor), comme sous-agent d’un autre agent, et sans interface. Elles n’autorisent pas sa connexion dans d’autres logiciels, le programme comme simple modèle derrière un autre agent, ni le partage ou la mise en commun d’une formule entre personnes : Google peut alors suspendre l’accès à Antigravity (vous pouvez faire appel, et le compte Google n’est pas touché).

Une fois configuré, l’app indique sous sa ligne : « Google autorise Antigravity CLI dans les sessions d’autres apps et comme sous-agent. Hydor le limite aux sessions que vous démarrez et à leurs sous-agents, avec une seule connexion : pas de planifications, rien d’autre qui démarre tout seul. » Dans Hydor, cela signifie :

- **Une seule connexion.** Google ne prend pas en charge le passage d’un compte à l’autre : vous ne pouvez donc pas ajouter d’autres comptes Antigravity CLI : **Ajouter un compte** ne le propose pas, et **Changer de compte à une limite** ne s’applique jamais à lui.
- **Les sessions que vous démarrez, et leurs sous-agents.**
  - La page de démarrage, l’app de terminal, une app de discussion (Telegram et similaires) et la voix en mains libres peuvent en démarrer une, et il peut être un autre modèle d’un match d’[arène](/guide/research#compare-models-in-the-arena) que vous lancez.
  - Une session Antigravity CLI dirige ses propres sous-agents ; une session sur un autre programme ne lui confie une partie du travail que si vous le demandez par son nom (« demande à Antigravity CLI de relire ceci »).
  - Une planification, une exécution d’[app](/guide/apps) ou tout ce qui démarre tout seul est refusé : « Antigravity CLI s’exécute dans les sessions que vous démarrez et comme sous-agent dans celles-ci, pas dans un travail qui démarre tout seul (planifications, apps) : Hydor limite votre formule Google AI à ce que les conditions de Google nomment. Choisissez un autre agent pour cela. »
- **Aucun message de l’app elle-même, sauf pour le travail de ses sous-agents.** Ce que l’agent d’une session a demandé là est envoyé tout seul : le brief et les messages que reçoivent ses sous-agents, les réponses qu’ils renvoient, et l’avis que les exécutions qu’il a lancées dans Expériences sont terminées, afin qu’il poursuive ce qu’il attendait.
  - Les conditions de Google citent comme autorisés les apps via ACP et les sous-agents ; avant leur réécriture, le personnel de Google avait jugé de telles réponses interdites sur une formule personnelle ([leur réponse sur GitHub](https://github.com/google-antigravity/antigravity-cli/issues/1993), 30 novembre 2026).
  - Si vous préférez ne pas les avoir, désactivez **Diriger avec des sous-agents** dans [Paramètres → Modèles → Niveaux](/settings?s=models&find=Lead%20with%20subagents) : ses sessions travaillent alors seules, sauf si vous demandez des sous-agents.
  - Ce que l’app enverrait d’autre (la réponse d’une app, un rappel) apparaît dans la session sous la forme d’une note suivie du texte.
  - La note dit : « Non envoyé : Hydor ne lance aucun tour de lui-même sur votre formule Google AI, donc Antigravity CLI ne reçoit que les messages que vous envoyez, les réponses de ses sous-agents et la fin de ses exécutions dans Expériences. Pour le lui transmettre, envoyez-le vous-même : »
  - Ce que vous faites vous-même (répondre à une carte, enregistrer une clé, votre voix) lui parvient toujours.
- **Reprendre après une limite.** Le seul tour qu’il prend de lui-même : une session que vous avez démarrée, arrêtée par la limite de sa formule, continue après la réinitialisation comme celle de chaque agent quand **Reprendre après les limites d’utilisation** est activé (un sous-agent aussi), ou à l’heure que vous fixez avec **Reprendre à la réinitialisation**. Voir [Utilisation, limites et coûts](/guide/usage#what-happens-when-you-hit-a-limit).
- **Non prêté à d’autres modèles.** Ses modèles ne sont proposés ni dans Custom ni au modèle d’appoint, car les conditions n’autorisent pas son programme à servir de simple modèle derrière un autre agent.

Pour le travail sans surveillance, comme les planifications et les apps, une clé d’API Gemini avec Gemini CLI est la solution.

Son utilisation s’affiche sous forme de carte sur la [page Utilisation](/usage), avec l’e-mail, la formule et un indicateur pour chaque limite, lus au moment où vous la consultez : voir [Lire les limites d’une formule](/guide/usage#read-a-plans-limits).

### Ajouter un agent de votre choix

Tout programme qui parle ACP peut fonctionner ici.

1. Cliquez sur **Ajouter le vôtre**, à côté du titre de **Vos agents**.
2. Renseignez :
   - **Nom** : comment il apparaît dans les listes, par exemple « Gemini CLI ».
   - **Commande** : le programme à démarrer, par exemple `gemini`, ou un chemin complet.
   - **Arguments** : ce qui le démarre en mode ACP, par exemple `--acp`.
   - **Environnement (facultatif, NOM=valeur par ligne)** : les réglages dont le programme a besoin, comme une variable de clé d’API.
3. Cliquez sur **Enregistrer**.

La commande doit démarrer l’agent en mode ACP, en communiquant par son entrée et sa sortie standard.

### Agents que vous configurez dans leur propre programme

Certains agents de la liste sont des programmes que vous configurez vous-même, et quelques points diffèrent de ceux que l’app installe pour vous :

- Leur ligne dans **Plus d’agents** affiche la commande ou l’adresse permettant de les installer. L’app n’exécute pas pour vous un script venu du web (seulement l’installeur de Google, quand vous vous connectez à Antigravity CLI) : installez-le vous-même, dans le [Terminal](/terminal) ou comme l’indique la ligne.
- Connectez-vous une fois dans le programme propre à l’agent, là aussi dans le Terminal (par exemple en exécutant sa commande et en suivant sa connexion, ou en y choisissant son modèle). L’app le démarre ensuite. Il garde ses propres sessions et sa mémoire dans son propre dossier, et ses cartes d’approbation sont celles qu’il propose.
- L’un d’eux se connecte à une passerelle qui lui est propre : configurez-la d’abord, avec la commande de configuration de l’agent, et laissez la passerelle active.
- Quand un agent ne parle pas ACP lui-même, il a besoin d’un adaptateur ACP. L’app installe l’adaptateur avec l’agent, tous deux avec npm dans son propre dossier, sans exécuter leurs scripts d’installation. Un agent que vous avez installé vous-même est utilisé lorsqu’il se trouve dans le PATH.
- Un agent qui n’accepte aucun serveur MCP fonctionne avec ses seuls outils : les outils de l’app (pages, recherche…) ne l’atteignent pas, et la session le dit au démarrage. Il reçoit tout de même les consignes de l’app, les notes de mémoire et les compétences avec le premier message.

### Ce que les agents ACP peuvent et ne peuvent pas faire ici

L’app ouvre une session dans le dossier que vous choisissez, affiche les messages et les étapes de l’agent, et vous demande son avis chaque fois que l’agent demande une autorisation. Certaines choses fonctionnent différemment de Claude Code et de Codex :

- Les messages que vous envoyez pendant qu’il travaille, et **Envoyer maintenant** sur un message en file d’attente, rejoignent le tour en cours. Custom, Antigravity CLI, Grok Build et Hermes orientent le tour sur place sans l’annuler, et les agents qui n’acceptent qu’une seule requête à la fois arrêtent l’étape en cours et continuent aussitôt avec votre message.
- Un agent qui ne peut pas rouvrir d’anciennes sessions repart de zéro quand vous en continuez une ancienne, sans la conversation qui précède. La session le signale. Il en va de même quand un agent pouvait rouvrir une session auparavant mais ne le peut plus : il continue de zéro, avec une note, au lieu d’échouer.
- Les images que vous joignez ne lui parviennent que s’il accepte les images.
- Les forks et les transferts ne sont pas disponibles (Custom a des forks). Les objectifs le sont : la boucle propre à l’app les pilote pour chaque agent.
- Antigravity CLI ne s’exécute que dans les sessions que vous démarrez et comme sous-agent, avec une seule connexion (voir [Antigravity CLI](#antigravity-cli)).
- Les outils de l’app (pages, recherche, mémoire…) parviennent à un agent comme un serveur MCP : par adresse quand l’agent l’accepte, sinon par un petit programme que l’app démarre pour lui.
  - Un agent qui les nomme comme l’app les connaît (Grok Build et Antigravity CLI le font) les utilise sans demander.
  - Un agent qui n’en accepte aucun fonctionne avec ses seuls outils, mais reçoit tout de même les consignes, les notes de mémoire et les compétences.

## Vérifier que vos agents fonctionnent comme Hydor l’attend

Les programmes d’agents sont souvent mis à jour, et une mise à jour peut retirer quelque chose sur lequel Hydor s’appuie (demander avant d’écrire un fichier, lire une image, reprendre une session) ou en ajouter que Hydor n’utilise pas encore. [Paramètres → Agents → Vérifier les agents](/settings?s=agentchecks) essaie chaque programme d’agent installé ici avec les mêmes vérifications courtes et signale chaque point où l’un d’eux diffère de ce que Hydor attend de lui.

![Paramètres, Vérifier les agents : ce que coûte une exécution avant son démarrage, les programmes à essayer, le bouton Exécuter les vérifications et la vérification hebdomadaire](images/agents-models-checks.webp)

Chaque programme passe ces vérifications dans une copie de travail jetable de Hydor qui lui est propre, où ne se trouvent ni vos sessions, ni vos projets, ni votre mémoire, avec son modèle le moins cher et son effort le plus bas. Custom s’exécute avec le modèle que vous avez choisi pour son niveau Rapide, lorsque ce modèle provient de votre abonnement Claude ou Codex. Ses modèles qui exigent une clé ne sont pas essayés, car les vérifications ne copient jamais vos clés ; la ligne l’indique.

Les vérifications :

- **Démarre et répond** : il démarre une session et répond à un court message.
- **Outil de Hydor** : il utilise l’un des outils de Hydor et indique ce qu’il a renvoyé.
- **Demande une approbation** : il demande avant d’écrire un fichier, et l’écrit une fois que vous l’autorisez.
  - La session est d’abord placée dans le mode qui demande, et la vérification attend que la session le confirme ; si ce mode ne peut pas être activé, la vérification n’est pas essayée et n’est pas comptée comme un échec.
  - Le message lui dit de demander une approbation quand il en a besoin ; un programme dont le modèle ne demande ni n’écrit (il a renoncé) n’est pas essayé non plus, et ce n’est pas une différence avec ce que Hydor attend.
- **Respecte un refus** : il laisse le fichier non écrit quand vous dites non, et poursuit. Il s’exécute dans le même mode.
- **Lit une image** : il regarde une petite image et en nomme la couleur.
- **S’arrête en plein tour** : il interrompt une longue réponse quand on le lui demande, et prend le message suivant.
- **Reprend après un redémarrage** : après le redémarrage de Hydor et du programme, il sait toujours ce qu’on lui a dit. La vérification attend d’abord que la session affiche de nouveau sa conversation précédente, et ne lit que la réponse à son propre message.
- **Forks** : une copie de la conversation sait ce qui s’est dit avant. Si la copie ne donne pas d’abord le mot de code, on le lui redemande une fois.
- **Indique l’utilisation** : il dit ce que ses tours ont consommé.
- **Change de modèle** et **Change d’effort** : il passe à un autre modèle, ou à un autre effort, au milieu d’une session et répond toujours.

Chaque vérification est jugée sur ce qui s’est passé, jamais sur ce que le programme dit de lui-même : le fichier est là ou il n’y est pas, la réponse nomme la couleur, l’outil apparaît dans la conversation.

### Voir ce que coûte une exécution, puis la lancer

1. Ouvrez [Paramètres → Agents → Vérifier les agents](/settings?s=agentchecks). **Ce que coûte cette exécution, avant son démarrage** indique combien d’appels de modèle fait l’exécution, les tokens lus et écrits, à peu près ce que cela représente aux tarifs de l’API, et la durée maximale possible (une exécution prend quelques minutes).
   - Les tokens lus comprennent ceux du cache : chaque appel relit les instructions propres au programme et les outils de Hydor, si bien que le chiffre est élevé.
   - Quand un programme a déjà été vérifié, les chiffres sont ceux que sa dernière exécution a réellement utilisés.
   - Claude Code, Codex, Grok Build et Antigravity CLI puisent dans leurs abonnements ; pour eux, les dollars correspondent à ce que coûteraient les mêmes tokens aux tarifs de l’API.
2. Décochez un programme pour l’exclure de l’exécution ; les chiffres suivent.
3. Cliquez sur **Exécuter les vérifications**. La page indique quel programme et quelle vérification sont en cours. **Arrêter** met fin à l’exécution et à chaque programme qu’elle a démarré.

Rien de l’exécution ne reste dans vos sessions ni dans les historiques propres aux programmes :

- Hydor exclut de votre liste les sessions d’une vérification pendant qu’elle s’exécute, et les retire quand elle se termine ou est arrêtée (sauf si vous gardez le dossier de travail avec `--keep`).
- Il attend d’abord que chaque programme de l’exécution soit réellement terminé, puisqu’un programme peut écrire son historique une dernière fois en cours de route, et l’exécution indique combien de fichiers et de dossiers il a retirés.
- Ce qu’une exécution interrompue brutalement a laissé est retiré au lancement de l’exécution suivante, et peu après le démarrage de l’app.

### Lire le résultat

**Résultat** est un tableau avec une ligne par programme et une colonne par vérification :

- ✓ cela fonctionne ;
- ✗ cela ne fonctionne pas ;
- – le programme ne sait pas le faire (ou Hydor ne le propose pas pour ce programme) ;
- · non essayé (une vérification précédente dont celle-ci dépend n’a pas réussi).

Une cellule entourée d’un cercle diffère de ce que le code de Hydor indique pour ce programme. Cliquez sur une cellule pour voir ce qui s’est passé et ce que Hydor en dit. Les différences sont listées sous le tableau, chacune de l’un des trois types suivants :

- **Ne fonctionne pas** : Hydor l’attend, et cela n’a pas fonctionné.
- **Absent** : Hydor l’attend, et le programme dit qu’il ne peut pas.
- **Fonctionne au-delà de ce que Hydor propose** : cela fonctionne, alors que Hydor ne le propose pas pour ce programme (un fork de Gemini CLI, par exemple).

Un programme qui n’est pas installé, pas connecté ou pas configuré le dit dans sa ligne. Après le tableau, la page indique ce que l’exécution a consommé. **Exécutions précédentes** garde la dizaine de dernières, chacune s’ouvrant sous forme de tableau.

### L’exécuter chaque semaine

Activez **Vérifier chaque semaine** pour lancer les vérifications d’elles-mêmes au **Jour et heure** que vous choisissez.

- Avec **Seulement après la mise à jour d’un programme** activé, une semaine où ni Hydor ni aucun programme n’a de nouvelle version est ignorée.
- Quand une exécution hebdomadaire trouve une différence que l’exécution précédente n’avait pas, ou une différence disparue, ou un programme mis à jour, elle dépose dans votre [Boîte de réception](/inbox) une note qui les liste, et **Ignorer** écarte la note.
- **Exclure** ignore les programmes que vous ne voulez pas essayer.
- L’exécution hebdomadaire utilise vos abonnements ; elle est donc désactivée tant que vous ne l’activez pas.

## D’où viennent les modèles de Custom

Custom exécute les modèles de vos abonnements Claude, ChatGPT et Grok, des modèles sur cet ordinateur et des modèles dans le cloud, avec les mêmes outils, compétences et serveurs MCP que les autres agents. Choisissez Custom sur la page de démarrage, puis le modèle. Ils viennent de trois endroits :

- **Vos abonnements** : les modèles de vos abonnements Claude, ChatGPT et Grok, via les connexions de Claude Code, de Codex et de Grok Build sur cet ordinateur.
  - Il n’y a rien à configurer en dehors de la connexion. Le menu **Modèle** de Custom propose alors :
    - Claude Opus, Fable, Sonnet et Haiku (toujours le plus récent de chacun), quand Claude Code est connecté ;
    - les modèles que liste votre abonnement ChatGPT (par exemple GPT-6 Luna), quand Codex est connecté avec ChatGPT ;
    - les modèles que Grok liste pour lui, quand Grok Build est connecté à un abonnement Grok.
  - Un programme sans compte connecté perd ses modèles dans le menu jusqu’à ce que vous en connectiez un. Codex connecté avec une clé d’API plutôt qu’avec ChatGPT n’en prête aucun, pas plus que Grok Build avec une clé d’API xAI.
  - Ils consomment l’utilisation de votre abonnement, pas une clé d’API ni de l’argent au token ; une session Custom qui en utilise un affiche donc 0 $ pour ces étapes (Grok Build fait aussi un petit appel pour un titre à chaque étape, sur votre abonnement).
  - Les modèles de Grok ne prennent pas les images : elles leur sont décrites. Google n’autorise pas cela pour les abonnements Google AI : utilisez Antigravity CLI dans une session.
  - Le menu **Effort** propose pour chacun les efforts que son programme liste pour lui ; tant que **Par défaut** est choisi, celui du programme est utilisé.
  - Les comptes connectés du programme qui ont encore de l’utilisation disponible sont sollicités en premier, comme pour les autres tâches ponctuelles : un compte à sa limite d’utilisation ou déconnecté confie l’étape à votre compte suivant (avec **Changer de compte à une limite** activé). Les modèles de Claude Code et de Codex sont ceux de tous leurs comptes connectés réunis.
  - Une [session confidentielle](/guide/sessions#keep-a-session-confidential) ne les utilise jamais, car ils s’exécutent sur les serveurs d’Anthropic, d’OpenAI ou de xAI.
  - Voir [Custom](/guide/custom#what-custom-is-and-when-to-use-it) pour savoir comment ils répondent.
- **Sur cet ordinateur** : les modèles installés ici (Ollama, vLLM) et les points de terminaison de votre réseau.
- **Dans le cloud** : OpenRouter, les points de terminaison ailleurs, et les modèles cloud d’Ollama.

Vous pouvez les choisir partout où l’on peut choisir les modèles de Custom : la page de démarrage, le menu de modèle d’une session, les niveaux de Custom, le modèle d’appoint, et le modèle d’un agent ou d’une app.

[Paramètres → Agents → Modèles](/settings?s=models) contient tout ce dont les modèles de Custom ont besoin. La page comporte sept parties, de haut en bas :

- **Modèle d’appoint** : le modèle pour les petites tâches de l’app.
- **Niveaux** : un modèle pour chaque type de tâche (voir [Niveaux : un modèle pour chaque type de tâche](#tiers-a-model-for-each-kind-of-job)).
- **Vos abonnements** : une ligne pour Claude Code, Codex et Grok Build, avec les modèles qu’il prête à Custom. Une ligne peut indiquer :
  - « Déconnecté : reconnectez-vous pour utiliser ces modèles », avec un lien vers **Comptes** ;
  - « Non installé sur cet ordinateur » ;
  - pour un Grok Build pas encore relié, « Pas encore relié : connectez-vous pour utiliser ses modèles », avec un bouton **Comptes**.
- **Sur cette machine** : ce dont dispose cet ordinateur, et les modèles installés ici.
- **Ajouter un modèle depuis Hugging Face** : rechercher, vérifier et installer des modèles ouverts.
- **OpenRouter** : des centaines de modèles avec une seule clé, en trois groupes : votre clé, les modèles que vous avez ajoutés, et une recherche pour en ajouter d’autres.
- **Environnements d’exécution et points de terminaison** : Ollama, vLLM, d’autres serveurs compatibles OpenAI, et un jeton Hugging Face.

Dans le menu **Modèle** de Custom, les modèles sont regroupés sous **Vos abonnements**, **Sur cet ordinateur** et **Dans le cloud**, et chaque ligne indique par quoi il passe : « Claude Code », « Codex », « Grok Build », « OpenRouter », « Ollama », « vLLM » ou le nom d’un point de terminaison. Survolez un modèle pour voir où il s’exécute et combien il lit à la fois, par exemple « OpenRouter · 128K context » ou « vLLM, on this machine · 32K context · starts when used ». Les listes s’actualisent d’elles-mêmes toutes les minutes.

## Choisir le modèle d’appoint

Le modèle d’appoint effectue de petites tâches à côté de vos sessions, en dehors de toute conversation :

- nommer chaque nouvelle session à partir de votre demande (son titre dans la barre latérale) ;
- vérifier les étapes dans le mode Auto de Custom, et juger les vérifications d’un objectif qu’un relecteur doit trouver respectées (un relecteur est un modèle qui n’a fait aucun du travail, et dans une session confidentielle c’est un modèle sur cet ordinateur) ;
- ranger la mémoire environ une fois par jour, en tirant des enseignements des conversations depuis, et titrer les notes de l’index avec lequel les agents démarrent ;
- répondre à une question sur une page web ouverte dans le navigateur ;
- lire les filtres (sites, dates, types de pages, langues) qu’énoncent les mots d’une recherche web, avant que Naget Search ne lance la recherche (voir [Comment les agents cherchent sur le web](/guide/web#how-agents-search-the-web)) ;
- décrire des images pour un modèle Custom qui ne peut pas les voir ;
- écrire un message de commit, la description d’une pull request et son guide de lecture, une commande de terminal à partir de vos mots, et le code des dessins et des graphiques ;
- résumer une longue réponse d’un sous-agent Hydor ;
- rédiger une app ou une tâche planifiée à partir d’une session ;
- le mode vocal mains libres.

Ouvrez [Paramètres → Agents → Modèles](/settings?s=models&find=Helper%20model) et cliquez sur le menu **Modèle** dans le groupe **Modèle d’appoint** (son (i) liste les petites tâches).

![Paramètres, Modèles, Modèle d’appoint : le menu Modèle, réglé sur Automatique](images/agents-models-helper.webp)

- **Automatique** (par défaut) : Claude Haiku via Claude Code, ou Codex quand Claude Code ne peut pas répondre. Le diagramme ci-dessous montre l’ordre.
- N’importe lequel des modèles de Custom, regroupés comme dans le menu **Modèle** de Custom (**Vos abonnements**, **Sur cet ordinateur** et **Dans le cloud**), avec ce par quoi il passe (Claude Code, Codex, OpenRouter, Ollama, vLLM ou le nom d’un point de terminaison) et « sees images » pour ceux qui peuvent voir.
  - Un modèle de votre abonnement Claude, ChatGPT ou Grok peut aussi être le modèle d’appoint : il répond via Claude Code, Codex ou Grok Build sur l’utilisation de votre abonnement.

Avec **Automatique**, une tâche se déroule ainsi :

```mermaid
flowchart TD
  A[Une petite tâche pour le modèle d’appoint] --> B[Comptes Claude Code : connectés, avec de l’utilisation disponible en premier]
  B -- ne peut pas répondre --> C[Comptes Codex, de la même façon]
  C -- ne peut pas répondre --> D[L’un de vos modèles Custom]
  D --> E[Le niveau Rapide de Custom, puis Standard, sinon le moins cher que vous avez ajouté]
  D -- aucun n’a pu --> F[Une carte vous demande de vous reconnecter, ou une erreur dit pourquoi pour chacun]
```

Comment cela fonctionne :

- Seuls les programmes auxquels vous êtes connecté sont sollicités : un programme auquel vous n’êtes pas connecté n’est jamais démarré.
- Les comptes connectés qui ont encore de l’utilisation disponible sont sollicités en premier ; un compte à sa limite d’utilisation confie la question au suivant (avec **Changer de compte à une limite** activé), et un compte déconnecté est écarté.
- Quand aucun des deux programmes ne peut répondre, ou que vous n’êtes connecté à aucun, l’un de vos modèles Custom fait la tâche (celui que nomme le niveau **Rapide** de Custom, puis **Standard**, sinon le moins cher que vous avez ajouté).
  - Les modèles de vos abonnements Claude et ChatGPT sont ignorés ici, puisqu’ils passent par les deux mêmes programmes.
  - Les modèles d’un abonnement Grok relié comptent, puisque Grok Build est un autre programme.
- Une longue question va d’abord à un modèle capable de la lire en entier.
- Ce n’est que lorsque rien n’a pu faire la tâche qu’une carte vous demande de vous reconnecter à un programme que vous avez utilisé ici (voir [Quand un compte est déconnecté](#when-an-account-is-signed-out)). Si vous n’avez configuré ni l’un ni l’autre et n’avez ajouté aucun modèle, l’erreur vous dit d’en ajouter un dans [Paramètres → Modèles](/settings?s=models) ou de configurer Claude Code ou Codex.
- Quand rien ne répond, l’erreur dit pourquoi pour chacun : « You've hit your weekly limit », un modèle que votre abonnement Codex ne propose pas…

Via Claude Code ou Codex, Automatique ne peut pas regarder les images ; quand vous n’êtes connecté à aucun des deux, il sollicite l’un de vos modèles Custom qui voit les images. Si vous utilisez Custom avec un modèle qui ne voit pas les images, choisissez un modèle d’appoint qui voit les images, faute de quoi Custom ne peut pas faire décrire vos images.

## Voir ce que cet ordinateur peut exécuter

La section **Sur cette machine** de [Paramètres → Agents → Modèles](/settings?s=models&find=On%20this%20machine) commence par un résumé de cet ordinateur :

- **Carte graphique** : les cartes graphiques (GPU) et leur mémoire ; sur un Mac avec puce Apple silicon, sa puce (« Apple M3 Max », dont la partie graphique partage la mémoire de l’ordinateur) ; ou « Aucun GPU » (les modèles tournent alors sur le processeur).
- **Mémoire et disque** : la mémoire de l’ordinateur, totale et libre, et l’espace libre du disque avec la place que prennent les modèles installés.
- **Tourne avec** : indique si **Ollama** et **vLLM** sont installés, avec leurs versions, ou un lien pour les installer.
- Avec une carte graphique, la taille de modèle qui tient : « Tient environ 30 milliards de paramètres en 4 bits sur un GPU » (sur un Mac : « Tient environ 40 milliards de paramètres en 4 bits »). Les paramètres mesurent la taille d’un modèle ; le 4 bits est une forme compressée courante qui demande environ quatre fois moins de mémoire.

En dessous :

- **Téléchargements en cours**, chacun avec une barre de progression, l’avancement, et s’il est destiné à Ollama ou à vLLM. **Annuler** en arrête un. Un téléchargement échoué ou annulé en indique la raison, avec **Ignorer**.
- **Modèles installés** (les premiers, puis **Tout afficher**), chacun avec son moteur d’exécution (Ollama ou vLLM), sa taille, des détails (comme sa taille et sa compression pour les modèles Ollama), « voit les images » quand c’est le cas, et s’il est en cours d’exécution.
  - Un modèle vLLM a **Début** et **Arrêter**. Il démarre tout seul quand une session l’utilise pour la première fois (le premier démarrage prend une ou deux minutes) :
    - sur la carte graphique qui a le plus de mémoire libre (en 8 bits s’il ne tient pas tel quel) ;
    - ou réparti sur 2, 4 ou 8 cartes quand aucune carte seule n’a assez de place (« tourne sur les GPU 1, 2 ») ;
    - sur un Mac, sur sa puce Apple silicon.
  - Il continue de tourner, même quand l’app redémarre, jusqu’à ce que vous cliquiez sur **Arrêter**. S’il ne peut pas démarrer, la raison s’affiche sous le modèle.
  - **Retirer**, dans le menu **⋯** du modèle, supprime les fichiers du modèle de cet ordinateur, après confirmation. Vous pourrez le réinstaller plus tard.

Quand il n’y en a pas encore : « Aucun modèle ici pour l’instant : ajoutez-en un depuis Hugging Face ci-dessous. »

## Ajouter un modèle depuis Hugging Face

Hugging Face est le principal site des modèles ouverts. Le groupe [Ajouter un modèle depuis Hugging Face](/settings?s=models&find=Add%20a%20model%20from%20Hugging%20Face) (suggestions pour cet ordinateur, ou recherche dans tout le site) en suggère quelques-uns, lance la recherche, et vous indique, avant tout téléchargement, comment chaque modèle tournerait sur cet ordinateur.

![Paramètres, Modèles, Ajouter un modèle depuis Hugging Face : les modèles suggérés pour cet ordinateur, chacun avec sa façon de tourner et un bouton Installer, et la zone de recherche](images/agents-models-huggingface.webp)

### Suggestions pour cet ordinateur

Avant toute recherche, le groupe liste les modèles que l’app recommande et qui tournent sur cet ordinateur, selon ce dont il dispose :

- **LFM3-VL 2B** (Liquid AI) : petit et rapide, il lit les images. Tourne sur presque tous les ordinateurs.
- **Gemma 4 12B** (Google) : un modèle polyvalent et capable qui lit les images, pour un ordinateur doté d’une bonne carte graphique.
- **Flint** (Recursive) : conçu pour les agents de code, pour un Mac avec Apple silicon et 32 Go ou plus.
- **GLM-5.3 Flash** (Z.ai) : parmi les modèles ouverts les plus puissants, pour un serveur avec plusieurs grosses cartes graphiques.

Chacun indique s’il tourne bien ou lentement ici, comment il tournerait (« vLLM en 8 bits, sur le GPU 0 », « vLLM, réparti sur 2 GPU », « vLLM, sur Apple silicon »), sa taille de téléchargement, et **Installer**. **Le meilleur ici** marque le plus puissant de ceux qui tournent bien.

- Ils tournent avec vLLM par défaut ; un ordinateur qui n’a ni carte graphique NVIDIA ni Apple silicon reçoit à la place la version du petit modèle pour Ollama.
- Un avertissement suit quand ce qui les fait tourner n’est pas encore configuré (« vLLM n’est pas configuré », « Ollama n’est pas en cours d’exécution ») : voir [Connecter Ollama, vLLM ou un autre point d’accès](#connect-ollama-vllm-or-another-endpoint).
- La ligne **2 autres pour des ordinateurs plus puissants** (ou le nombre correspondant) affiche les autres, avec ce dont chacun a besoin.
- La visite de bienvenue suggère les mêmes.

### Rechercher et filtrer

1. Saisissez dans **Cherchez sur Hugging Face, ou collez org/name** : un nom comme `qwen3`, ou le nom complet d’un modèle (`org/name`) ou son adresse huggingface.co. Avant que vous saisissiez quoi que ce soit, la zone suggère quelques noms, ou **voir les plus téléchargés**.
2. Affinez la liste avec les filtres (vous pouvez les combiner) :
   - **Tourne bien ici** : seulement les modèles qui tourneraient bien sur cet ordinateur.
   - **GGUF · Ollama** : les modèles au format GGUF, que fait tourner Ollama.
   - **vLLM** : les modèles au format safetensors, que vLLM fait tourner sur une carte graphique.
   - **Voit les images** : les modèles qui lisent aussi les images.
3. Changez l’ordre avec le menu à droite : **Les plus téléchargés**, **Tendances**, **Les plus aimés** ou **Plus récent**.

Vous obtenez jusqu’à 40 modèles, les huit premiers d’abord, puis **Tout afficher** pour le reste. Un modèle que vous avez nommé en entier s’affiche en premier, même si la recherche ne le liste pas, et appuyer sur Entrée le vérifie aussitôt.

Chaque ligne indique l’éditeur et le nom, sa forme (**GGUF** ou **vLLM**), **Images** s’il voit les images, **Restreint** si son éditeur demande d’accepter d’abord des conditions, sa taille en paramètres, les téléchargements des 30 derniers jours, les mentions « j’aime », et la date de sa dernière modification.

### Le premier verdict

Sous chaque modèle, une étiquette colorée donne une première estimation d’après sa seule taille :

- **Tourne bien avec vLLM** ou **Tourne bien avec Ollama**, avec une vitesse approximative (« environ 40 tokens/s » ; un token est un morceau de mot) : il tient dans la mémoire de votre carte graphique.
- **Sur le processeur, lentement** ou **Sur le processeur, très lentement** : il ne tient que dans la mémoire de l’ordinateur, donc il tourne sur le processeur. Seul Ollama peut le faire.
- **Trop volumineux pour cet ordinateur** : il ne tient pas, ou le téléchargement ne tient pas sur le disque.
- **En 4 bits avec Ollama : tourne bien…** : le modèle tel qu’il est stocké est trop gros, mais sa version compressée en 4 bits tournerait bien avec Ollama.

Survolez l’étiquette pour voir les chiffres qui la justifient.

### Vérifier avant de télécharger

Cliquez sur **Vérifier** pour un modèle afin de voir précisément comment il tournerait ici. Le panneau indique sa taille, la quantité qu’il lit d’un coup (son contexte), s’il voit les images, puis :

- Pour un modèle GGUF : « Tourne avec Ollama », et chaque taille disponible (les fichiers plus petits sacrifient un peu de qualité contre de la vitesse et de la mémoire), de la plus petite à la plus grande.
  - Chaque ligne donne son verdict, la mémoire nécessaire, la vitesse approximative, et la taille du téléchargement, avec un bouton **Installer**.
  - Installer est grisé tant qu’Ollama ne tourne pas ici, ou pour une taille trop grande.
- Pour un modèle vLLM : « Tourne avec vLLM, qui le démarre sur un GPU quand une session l’utilise », les mêmes chiffres, des remarques sur la carte graphique qu’il utiliserait, et un bouton **Télécharger**.
  - Si vLLM n’est pas installé, ou si votre vLLM ne peut pas encore exécuter ce type de modèle, le panneau le dit.
  - Quand une version GGUF existe, il propose **vérifier** pour celle-ci à la place.
- Pour tout le reste : « Aucun poids que cette app puisse exécuter (safetensors pour vLLM, GGUF pour Ollama). »

Les chiffres supposent une conversation d’environ 32 000 tokens au maximum, la longueur accordée à un modèle sur cet ordinateur. **Fermer** replie le panneau.

### Installer, et ce qui se passe ensuite

Cliquez sur **Installer** (Ollama) ou **Télécharger** (vLLM). Le téléchargement s’affiche dans **Sur cette machine** avec sa progression. Quand il se termine, le modèle apparaît dans le menu **Modèle** de Custom.

- Un téléchargement vLLM interrompu reprend là où il s’était arrêté quand vous réessayez.
- Un modèle vLLM trop gros pour une seule carte graphique est stocké en 8 bits (FP8) au démarrage, ce qui divise par deux la mémoire que prennent ses poids pour une perte minime (cartes NVIDIA de la série RTX 30 et A100 et suivantes).
- S’il ne tient toujours pas, il est réparti sur plusieurs cartes, si elles ont ensemble assez de place.

### Modèles restreints et privés

Certains éditeurs demandent d’accepter d’abord leurs conditions ; leurs modèles affichent **Restreint**. Acceptez les conditions sur la page du modèle sur huggingface.co, puis ajoutez un jeton Hugging Face (voir [Jeton Hugging Face](#hugging-face-token)). Les modèles privés demandent aussi le jeton.

## Utiliser des modèles via OpenRouter

OpenRouter (openrouter.ai) vous donne accès à des centaines de modèles de nombreux éditeurs avec une seule clé, payante à l’usage.

![Paramètres, Modèles, OpenRouter : votre clé, les modèles que vous avez ajoutés, et les modèles suggérés à ajouter](images/agents-models-openrouter.webp)

### Ajouter votre clé

1. Obtenez une clé sur openrouter.ai (la section y renvoie).
2. Dans [Paramètres → Agents → Modèles](/settings?s=models&find=OpenRouter), cliquez sur **Ajouter la clé** dans la ligne **Votre clé OpenRouter**, collez-la dans **Votre clé OpenRouter : sk-or-…** dans la boîte de dialogue et cliquez sur **Enregistrer**.

La ligne affiche alors **Connecté à OpenRouter** avec le début et la fin de votre clé. **Retirer la clé**, dans son menu **⋯**, oublie la clé. La clé reste sur le serveur et n’est plus jamais affichée.

Vous pouvez aussi l’ajouter au moment où elle devient nécessaire : un agent qui s’apprête à créer une image, un dessin, une vidéo ou un son sans clé la demande sur une carte dans la conversation ([Quand un agent a besoin de la clé OpenRouter](/guide/documents-voice#when-an-agent-needs-the-openrouter-key)), et les outils d’IA des éditeurs la demandent dans leur boîte de dialogue. Dans les deux cas, elle est conservée ici.

### Modèles suggérés

Avant toute recherche, **Suggéré**, dans le groupe **Ajouter des modèles OpenRouter**, liste quatre modèles pour Custom, chacun avec sa raison :

- **GPT-6 Luna** (Rapide et bon marché)
- **Grok 4.7** (Bon, avec moins de refus)
- **GPT-6.1 Sol** (Meilleur)
- **Claude Opus 5.5** (Le meilleur dans l’ensemble)

**Ajouter** en place un dans les sélecteurs. Pour les images, la musique, les voix et les vidéos, les choix de l’app sont Seedream 5.0 Pro (et Flash, plus rapide et moins cher), Lyria 3 Pro, Seed Audio 1.0 et Seedance 2.5 : voir [Paramètres → Capacités → Images, vidéo et audio](/settings?s=images).

### Chercher dans le catalogue

Dans le même groupe, saisissez dans **Chercher sur OpenRouter : deepseek, qwen, claude…**, ou cliquez sur l’un des noms suggérés, ou sur **voir les plus récents**. Filtres :

- **Appels d’outils** : les modèles qui appellent nativement les outils, comme Custom les utilise le mieux (Meilleure correspondance les place en premier).
- **Voit les images**
- **Raisonnement** : les modèles qui réfléchissent avant de répondre.
- **Libre**

Le menu à droite ordonne les résultats : **Meilleure correspondance** (pendant que vous cherchez par nom), **Plus récent**, **Le moins cher** ou **Contexte maximal**. Vous obtenez jusqu’à 50 modèles, les huit premiers d’abord, puis **Tout afficher** pour le reste.

Chaque modèle affiche son éditeur, son nom et des étiquettes :

- **Dernier** (toujours la version la plus récente de l’éditeur) ;
- **Nouveau** (listé au cours des trois dernières semaines) ;
- **Libre** ;
- **Raisonnement** ;
- **Images** ;
- **Pas d’outils natifs** (Custom décrit alors ses outils dans les instructions et lit ses appels dans son texte).

En dessous : la quantité qu’il lit d’un coup (« contexte de 128K »), sa réponse la plus longue (« 16K en sortie »), son prix par million de tokens en entrée et en sortie, le mois où il a été listé, une courte description et son nom OpenRouter.

### Ajouter des modèles aux sélecteurs

Cliquez sur **Ajouter** pour un modèle. Sa ligne affiche alors **Ajouté**, et le modèle apparaît dans le groupe **Vos modèles OpenRouter** (« Dans les sélecteurs de modèles ») au-dessus de la recherche et dans le menu **Modèle** de Custom. Cliquez sur la × d’un modèle pour le retirer des menus. Tant que vous n’en avez pas ajouté au moins un, OpenRouter ne propose aucun modèle (« Ajoutez au moins un modèle pour utiliser OpenRouter. »).

### Effort pour les modèles OpenRouter

Un modèle qui raisonne propose, dans le menu **Effort**, les efforts qu’OpenRouter indique pour lui, parmi **Aucun** (pas de raisonnement), **Minimal**, **Bas**, **Moyen**, **Élevé**, **Xhigh** et **Max**.

- Custom demande un effort moyen tant que **Par défaut** est choisi, et l’effort que vous choisissez sinon.
- Un modèle dont les efforts n’incluent pas le moyen garde son propre réglage par défaut.
- Un modèle qui n’en indique aucun n’a pas de réglage **Effort** et reçoit une demande d’effort moyen.

## Connecter Ollama, vLLM ou un autre point de terminaison

Le groupe **Environnements d’exécution et points de terminaison** relie les programmes qui exécutent les modèles. Ouvrez-le dans [Paramètres → Agents → Modèles](/settings?s=models&find=Runtimes%20and%20endpoints).

![Paramètres, Modèles, Environnements d’exécution et points de terminaison : Ollama et vLLM avec leurs versions et leurs adresses, le bouton Ajouter le point de terminaison et la ligne du jeton Hugging Face](images/agents-models-endpoints.webp)

### Ollama

Ollama est un programme gratuit qui exécute des modèles sur votre ordinateur, sur la carte graphique ou sur le processeur. Sa ligne indique « running » avec sa version, ou « not running at this address » avec un lien **Installer Ollama**. Son adresse est `http://127.0.0.1:11434`, sauf si vous la changez : saisissez-en une autre dans le champ, et **Enregistrer** apparaît à côté. Tous les modèles de cet Ollama figurent dans la liste des modèles de Custom, y compris ceux que vous avez récupérés en dehors de l’app.

### vLLM

vLLM est un serveur rapide pour les modèles sur les cartes graphiques NVIDIA, et c’est par défaut ainsi que les modèles de Hugging Face s’exécutent ici. Un modèle trop gros pour une seule carte y tourne en 8 bits, ou réparti sur 2, 4 ou 8 cartes. Sur un Mac, vLLM fonctionne sur Apple silicon avec son plugin Metal (vllm-metal).

L’app le trouve toute seule dans le PATH ou dans un environnement conda ou venv, et affiche sa version et son emplacement. Si elle indique « not found (pip install vllm), or give its command », installez-le, ou saisissez le chemin complet de sa commande `vllm` dans le champ et cliquez sur **Enregistrer** (le bouton apparaît dès que vous saisissez quelque chose). Laissez le champ vide pour que l’app cherche toute seule.

### Autres points de terminaison compatibles OpenAI

De nombreux programmes et services répondent comme l’API d’OpenAI : LM Studio, le serveur de llama.cpp, d’autres fournisseurs. Pour en ajouter un :

1. Cliquez sur **Ajouter le point de terminaison**, à côté du titre du groupe.
2. Dans la boîte de dialogue, saisissez un **Nom**, son adresse (par exemple `http://localhost:1234/v1`), une **Clé (facultatif)** et, lorsque le point de terminaison n’est accessible que par un proxy, un **Proxy (facultatif)** comme `http://localhost:7890`.
3. Cliquez sur **Ajouter**.

Le point de terminaison apparaît sous la forme d’une ligne avec son adresse et le nombre de modèles qu’il propose, et « via un proxy » lorsqu’il en a un. Ses modèles figurent dans la liste de Custom sous la forme « modèle (nom) ». Le crayon le modifie (laissez **Clé** vide pour garder la clé enregistrée) ; le × le retire. Ajouter un autre point de terminaison portant le même nom remplace le premier.

Le proxy est une adresse `http://` ou `https://`, avec un utilisateur et un mot de passe s’il en faut (`http://user:password@host:3128`). Hydor liste les modèles du point de terminaison et lui envoie à chaque fois les requêtes de Custom par ce proxy, quoi que dise `no_proxy`. Le mot de passe n’est plus affiché une fois enregistré. Un proxy `socks5://` n’est pas pris en charge ici.

Cliquez sur **Définir ce que peut faire chaque modèle** sous la ligne pour voir ses modèles, chacun avec deux choix : **Voit les images** et **Effort de raisonnement**. Chacun peut être **Automatique**, **Oui** ou **Non**. Un modèle qui raisonne en a un troisième, **Niveaux d’effort**.

- Un modèle qui voit les images reçoit les captures d’écran et les images en tant qu’images, alors qu’un modèle qui ne les voit pas en reçoit une description (voir [Images pour les modèles qui ne voient pas](/guide/custom#images-for-models-that-dont-see)).
- Un modèle qui raisonne propose ses niveaux dans le menu **Effort** (Low, Medium et High, sauf si vous en définissez d’autres), et Custom envoie celui que vous choisissez sous la forme `reasoning_effort`, le paramètre que prennent les serveurs compatibles OpenAI (rien n’est envoyé tant que **Par défaut** est sélectionné).
- **Automatique** suit ce que le point de terminaison indique du modèle, et le menu montre de quoi il s’agit : les serveurs qui décrivent leurs modèles (dans le style d’OpenRouter, de Mistral et d’autres) l’indiquent dans leur liste de modèles, et pour une passerelle LiteLLM, Hydor interroge aussi ses informations sur les modèles, avec la même clé.
- Un point de terminaison qui n’indique rien compte comme un non : choisissez **Oui** pour les modèles dont vous savez qu’ils voient les images ou qu’ils raisonnent. Ce que vous définissez est conservé quand vous ajoutez de nouveau le point de terminaison.

Pour changer les niveaux d’un modèle, cliquez sur **Niveaux d’effort** à côté de lui :

- Cochez ceux qu’il accepte parmi `none`, `minimal`, `low`, `medium`, `high`, `xhigh` et `max`, ou saisissez dans **Autre niveau** un autre niveau qu’accepte le point de terminaison et cliquez sur **Ajouter** (un seul mot ; au moins un niveau reste coché).
- **Utiliser low, medium et high** rétablit les trois niveaux habituels.
- Les niveaux qu’un modèle accepte, c’est à son serveur de le dire : s’il en refuse un, Custom renvoie la requête sans lui, et le modèle s’exécute avec son propre niveau par défaut.

Une [session confidentielle](/guide/sessions#keep-a-session-confidential) peut utiliser un point de terminaison dont l’adresse est celle de cet ordinateur ou de votre réseau privé : `localhost`, `127.0.0.1`, `::1`, `10.…`, `192.168.…`, `172.16.…` à `172.31.…`, ou un nom se terminant par `.local`. Toute autre adresse compte comme en ligne, même si elle mène à votre propre serveur : utilisez plutôt son adresse privée. Il en va de même pour l’adresse d’Ollama, et les modèles cloud d’Ollama (leurs noms se terminent par « cloud ») comptent toujours comme en ligne.

### Jeton Hugging Face

Un [jeton Hugging Face](/settings?s=models&find=Hugging%20Face%20token) permet à l’app de télécharger des modèles à accès restreint ou privés (la ligne indique « Only for gated or private models »). Créez-en un dans les paramètres de votre compte Hugging Face, cliquez sur **Ajouter le jeton**, collez-le dans la boîte de dialogue (il commence par `hf_`) et cliquez sur **Enregistrer**. La ligne affiche alors son début et sa fin, avec **Retirer le jeton** dans son menu **⋯**.

## Demander à un agent

- « Quels programmes d’agents sont installés ici ? Installe Gemini CLI. »
- « Claude Code et Codex sont-ils à jour ? Mets-les à jour maintenant. »
- « Ajoute OpenCode à mes agents. »
- « Où puis-je lier mon abonnement Grok à Hydor ? »
- « Montre-moi comment lier mon forfait Google AI Pro via Antigravity CLI. »
- « Antigravity CLI est-il installé ici, et suis-je connecté ? »
- « Pourquoi une tâche planifiée ne peut-elle pas utiliser Antigravity CLI ? »
- « Demande à Antigravity CLI de relire cette modification. »
- « Quels modèles correspondent à Rapide, Standard, Meilleur et Max pour Antigravity CLI et Grok Build ? »
- « Ajoute un second compte Grok pour le travail, et démarre ma prochaine session avec lui. »
- « Codex n’accède au réseau que par mon proxy à l’adresse http://localhost:7890 : configure cela pour mon compte Codex. »
- « Quelles variables d’environnement mon compte Claude Code professionnel a-t-il ? »
- « Envoie les requêtes du point de terminaison de ma passerelle par le proxy à l’adresse http://localhost:7890. »
- « Lequel de mes comptes Claude a le plus d’utilisation restante ? »
- « Laisse de nouveau Hydor choisir le compte pour mes nouvelles sessions Claude Code. »
- « Démarre ma prochaine session Grok avec l’effort xhigh. »
- « Propose les niveaux d’effort low, high et xhigh pour le modèle gpt du point de terminaison de ma passerelle. »
- « Que reste-t-il de mon forfait Grok cette semaine ? »
- « Utilise tous mes comptes Grok : quand l’un atteint sa limite, continue avec un autre. »
- « Ajoute Gemini CLI et Goose à mes agents, et dis-moi ce qu’il me reste à installer. »
- « Trouve sur Hugging Face un modèle qui tourne bien sur cet ordinateur et qui voit les images, vérifie-le, et installe la meilleure taille. »
- « Ajoute à mes modèles le tout dernier modèle DeepSeek d’OpenRouter. » (une fois votre clé OpenRouter définie)
- « Choisis comme modèle d’appoint un modèle qui voit les images. »
- « Utilise le Sonnet de mon forfait Claude dans une session Custom, et montre-moi ce que ça coûte. »
- « Lesquels de mes forfaits prêtent leurs modèles à Custom ? Choisis le modèle le plus récent de mon forfait Grok comme modèle d’appoint. »
- « Arrête le modèle vLLM en cours d’exécution, pour libérer la carte graphique. »
- « Utilise tous mes comptes Claude : quand l’un atteint sa limite, continue avec un autre. »
- « Quand tous mes comptes Claude sont épuisés, continue avec mon crédit d’API. »
- « Quel modèle chaque niveau utilise-t-il pour Claude Code et Codex ? Fais en sorte que Max signifie Opus pour Claude Code. »
- « Quels modèles les niveaux de Custom utilisent-ils, et pourquoi Meilleur est-il vide ? »
- « Pourquoi Hydor me demande-t-il de me connecter de nouveau à Claude Code ? »
- « Mon compte Claude Code est déconnecté : lesquelles de mes sessions l’attendent, et peuvent-elles continuer avec un autre compte ? »
- « Claude Code s’est arrêté avec une erreur de facturation. Cette session peut-elle continuer sur un autre de mes abonnements Claude ? »
- « Mets ma session Antigravity CLI en Bypass. »
- « Vérifie que chaque agent que j’ai installé fonctionne toujours comme Hydor s’y attend, et dis-moi d’abord ce que ça coûte. »
- « Lequel de mes programmes d’agents diffère de ce qu’Hydor attend, d’après la dernière vérification ? »
- « Exécute les vérifications des agents tous les lundis à 3 h du matin, seulement si quelque chose a été mis à jour. »
- « Laisse Goose de côté dans les vérifications des agents. »
