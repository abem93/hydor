# Recherche approfondie, seconds avis et plusieurs agents

Quand un agent qui travaille seul ne suffit pas, l’app peut en mobiliser plusieurs :

- La **Recherche approfondie** envoie des chercheurs explorer chaque partie d’une question et vous rend un rapport avec ses sources citées.
- Les **Sous-agents** soulagent un agent de certaines parties d’une tâche.
- Un **essaim** s’attaque à un problème difficile sous plusieurs angles à la fois.
- Une **campagne** réalise un grand changement en plusieurs parties.

Vous pouvez aussi faire vérifier le travail d’un tour par le modèle d’une autre entreprise, envoyer un même prompt à plusieurs modèles pour garder la meilleure réponse, et plafonner ce qu’une session peut dépenser pour que rien de tout cela ne fasse flamber votre facture.

| | À utiliser pour | Comment ça marche | Où l’activer |
| --- | --- | --- | --- |
| Recherche approfondie | Une question qui demande de nombreuses sources | Un responsable envoie des chercheurs sur chaque partie, vérifie les affirmations et rédige un rapport avec ses sources citées | Page de démarrage → **Options** → **Recherche** |
| Sous-agents | Une partie bien définie d’un travail | Un agent la confie à un sous-agent, qui travaille en parallèle et rend compte | Rien à activer : demandez-le simplement avec vos mots |
| Essaim | Un problème difficile avec de nombreuses pistes possibles | Les membres essaient différents angles et partagent un tableau de bord | Page de démarrage → **Options** → **Essaim** |
| Campagne | Un grand changement dans tout un code | Les membres réalisent les parties sur leurs propres branches, le responsable les fusionne | **Options** → **Essaim** → **Campagne** |
| Second avis | Vérifier le travail d’un tour | Le modèle d’une autre entreprise le relit | Menu de la session (⋯) → **Second avis** |
| Arène | Comparer des modèles sur un même prompt | Le même prompt part vers deux ou trois modèles | Page de démarrage → **Options** → **Arène** |
| Plafond de dépenses | Garder tout cela abordable | La session s’arrête au montant que vous fixez | **Options** → **Plafond de dépenses** |

![La recherche approfondie sur la page de démarrage : chercheurs à la fois, tours, total des recherches et rapport](images/research.webp)


Un sous-agent en cours de démarrage ne compte qu’une fois dans la limite de sa session parente, même pendant l’envoi de son premier message. Un modèle du forfait du programme parent reste sur ce programme lorsqu’il est nommé par son identifiant de forfait ou son libellé ; le programme reçoit son nom de modèle natif. Choisir un autre programme ou Custom nécessite toujours votre demande dans la conversation. Les tâches explicites de la barre latérale restent sous leur parent ; les assistants internes restent dans la conversation et le volet de travail.

## Lancer une recherche approfondie

Une recherche approfondie sert aux questions qui demandent de nombreuses sources : comparer des options, vérifier une affirmation, faire le tour d’un sujet, trouver ce que l’on sait de quelque chose. L’agent que vous démarrez la dirige. Il planifie les recherches, envoie des chercheurs sur chaque partie de la question, creuse ce qu’ils laissent en suspens, fait confirmer les affirmations clés par deux sources, et livre un rapport où chaque source est citée.

### L’activer

1. Sur la page d’accueil, ouvrez **Options** dans la zone de message et choisissez **Recherche**.
2. Choisissez **Recherche approfondie** (« Cherche largement, vérifie les sources, les cite »). Ses réglages apparaissent en dessous.
3. Réglez les nombres et le type de rapport souhaité (voir plus bas).
4. Saisissez votre question dans la zone de message et appuyez sur **Début**.

La ligne Recherche affiche alors « Approfondie · 60 recherches » (votre budget de recherches), et la pastille Options la nomme (« Recherche approfondie »). Choisissez **Désactivé** (« Un seul agent répond, en cherchant selon ses besoins ») pour revenir à un agent seul.

Sur téléphone, Options s’ouvre en feuille depuis le bas de l’écran, et Recherche s’ouvre par-dessus.

Une recherche approfondie et un essaim (ou une campagne) passent tous par une équipe de sous-agents Hydor : vous avez donc l’un ou l’autre, et activer l’un désactive l’autre.

La première fois que vous choisissez **Recherche approfondie**, une boîte de dialogue intitulée « Avant d’utiliser la recherche approfondie » explique ce qu’elle fait, dans quels cas elle vaut le coup, dans quels cas elle ne le vaut pas, et ce qu’elle coûte. Appuyez sur **Utiliser la recherche approfondie** pour continuer, ou sur **Annuler** pour laisser les choses en l’état.

Elle ne s’affiche qu’une fois pour vous, sur tous vos appareils, où que vous la choisissiez (la page de démarrage, les options d’une tâche planifiée ou la boîte de dialogue d’une session), que les conseils soient activés ou non ; demander à un agent d’afficher de nouveau les conseils la fait aussi revenir.

Vous n’avez pas à décider sur la page de démarrage. Dans une session déjà en cours, ouvrez son menu (⋯) → **Paramètres de la session** → **Recherche approfondie** ; son indication affiche « Désactivé », ou le nombre de recherches (« 60 recherches »).

- La boîte de dialogue propose **Désactivé** et **Recherche approfondie** avec les mêmes réglages que ci-dessus (**Chercheurs à la fois**, **Tours**, **Total des recherches**, **Le rapport**) ; appuyez sur **Enregistrer** quand vous avez terminé, ou sur **Annuler**.
- Le changement prend effet à partir de votre prochain message : l’agent de la session (Claude Code ou Codex) redémarre avec les nouvelles instructions et les nouveaux outils avant ce message, et la conversation reprend là où elle en était.
- Activer une recherche approfondie désactive l’essaim, et inversement.
- La pastille de la zone de message à côté du **+** (ses **Options**) contient la même ligne **Recherche approfondie**, sous **Autorisations**.

Cette entrée n’existe pas pour une session confidentielle, ni pour une session démarrée par une autre session (un membre d’un essaim, un chercheur, un sous-agent).

Une tâche planifiée peut lancer une recherche approfondie à chaque exécution : son éditeur propose le même réglage **Recherche** ([Tâches planifiées](/guide/tasks)).

### Ses réglages

| Réglage | Plage | Valeur de départ | Ce qu’il définit |
| --- | --- | --- | --- |
| **Chercheurs à la fois** | 1 à 8 | 4 | Combien de chercheurs cherchent en même temps à chaque tour, c’est-à-dire l’ampleur de chaque tour |
| **Tours** | 1 à 5 | 2 | Combien de tours de recherche, chacun explorant ce que le précédent a laissé en suspens ; un tour de vérification les suit |
| **Total des recherches** | 10 à 500, par pas de 10 | 60 | Les recherches web que l’ensemble de la recherche peut utiliser, celles du responsable et des chercheurs confondues |
| **Le rapport** | **Page** ou **Word** | **Page** | La forme que prend le rapport (voir [Le rapport](#the-report)) |

Ce navigateur retient les nombres pour votre prochaine recherche approfondie. Le mode lui-même n’est pas conservé : chaque nouvelle session démarre avec la recherche désactivée, car une recherche approfondie coûte plusieurs fois le prix d’une réponse.

```mermaid
flowchart TD
  A[Vous posez une question] --> B[Le responsable planifie des sous-questions et des recherches]
  B --> C[Les chercheurs cherchent, un par sous-question]
  C --> D[Le responsable lit les rapports]
  D --> E{Reste-t-il des lacunes ou des affirmations à source unique, et des tours ?}
  E -- Oui --> C
  E -- Non --> F[Vérifier les affirmations clés auprès de deux sources]
  F --> G[Le rapport, avec chaque source citée]
```

### Ce qui se passe, étape par étape

1. **Plan.** Le responsable détermine ce que la question demande vraiment et ce qu’une réponse complète doit couvrir.
   - Il la découpe en sous-questions et rédige quelques recherches pour chacune, formulées de façons variées, dans d’autres langues quand c’est utile, et visant les sources qui tranchent (données officielles, articles, documents primaires, presse réputée).
   - Si un point crucial n’est pas clair, il vous interroge une fois, brièvement ; sinon il énonce ses hypothèses et poursuit.
2. **Premier tour.** Il démarre jusqu’à votre nombre de chercheurs, un par sous-question.
   - Chaque chercheur est un sous-agent Hydor avec sa propre consigne : la question entière, sa partie, les recherches de départ, à peu près combien de recherches lui reviennent, et ce qu’il doit rapporter.
   - Le responsable attend ensuite ; le rapport de chaque chercheur lui revient sous forme de message.
3. **Plus de tours.** Le responsable lit les rapports et envoie de nouveaux chercheurs sur les lacunes, les contradictions et les affirmations qui reposent sur une seule source. Il saute un tour quand rien d’important ne reste en suspens. Après chaque tour, il vous dit en une ligne ce qui a été trouvé et ce qui suit.
4. **Vérifier.** Il dresse la liste des affirmations sur lesquelles repose la réponse. Chacune exige deux sources indépendantes, ou est signalée comme reposant sur une seule, ou comme contestée. Un chercheur (ou le responsable lui-même) ouvre les pages citées pour confirmer que chaque affirmation et chaque chiffre clés y figurent bien ; ce qui échoue est corrigé ou écarté.
5. **Rapport.** Il rédige le rapport : un titre clair, d’abord la réponse en quelques phrases, puis des sections, une citation numérotée après chaque affirmation, et les sources à la fin (titre, site, date et lien). Il indique ce qui est incertain ou contesté et pourquoi, et vous donne un court résumé dans la conversation.

Les chercheurs cherchent avec la recherche web propre à l’app et lisent les pages avec son lecteur de pages ([Recherche et navigateur](/guide/web)). Pour que chaque recherche compte dans le budget, la recherche web intégrée de Claude Code et de Codex est désactivée pendant une recherche approfondie.

Quand le budget est épuisé, une recherche est refusée et l’agent reçoit la consigne de rédiger son rapport avec ce qu’il a. De la même façon, une fois terminés les tours que vous avez fixés et le tour de vérification, le responsable ne peut plus démarrer de chercheurs.

### La suivre dans la session

Une barre au-dessus de la zone de message de la session du responsable indique ce que fait la recherche et quelle part du budget est utilisée (« 12 recherches sur 60 »).

![Une recherche approfondie en cours : la carte des chercheurs dans la conversation du responsable, et la barre au-dessus de la zone de message indiquant Tour 1 sur 2 avec 12 recherches sur 60 utilisées](images/research-bar.webp)

Elle commence par **Recherche approfondie** puis affiche :

- « Planification » au début.
- « Tour 1 sur 2 · 4 chercheurs à l’œuvre » pendant un tour.
- « Lecture des rapports » entre les tours.
- « Vérification des sources » pendant que des chercheurs contrôlent les affirmations clés.
- « Rédaction du rapport », et à la fin « Rapport prêt ».

Une fois le rapport disponible, **Ouvrir le rapport**, à droite de la barre, l’ouvre : la page, ou le document Word. Pointez la barre pour voir les réglages de la recherche et la forme que prendra le rapport.

Chaque chercheur a une ligne dans l’unique carte que les chercheurs partagent dans la conversation du responsable (« 4 chercheurs ») et apparaît sous le responsable dans la barre latérale, comme tout [sous-agent Hydor](/guide/research#follow-subagents).

- Ce que chacun rapporte s’affiche sur une ligne, « Réponse de » suivie de son titre, avec le début de ce qu’il a trouvé : cliquez sur la ligne pour le lire.
- Ouvrez un chercheur pour le voir travailler : sa barre indique « Recherche pour » et le titre du responsable, avec **Responsable** pour revenir.

### Le rapport

- **Page** : le rapport est enregistré comme une page que vous conservez. Il s’affiche dans la conversation et est conservé dans les fichiers du projet de la session (ses détails → **Fichiers**), ou reste avec la conversation quand la session n’a pas de projet ([Pages, documents et images](/guide/library)).
- **Word** : le rapport est un document Word (.docx) dans le dossier de la session, créé avec la compétence **word-documents** de l’app, et s’affiche sous forme de carte de fichier que vous pouvez ouvrir ou télécharger ([Documents, images, vidéos et voix](/guide/documents-voice#open-or-download-the-files-an-agent-made)).

Une recherche approfondie fait travailler de nombreux agents à la fois. Fixez un plafond de dépenses dans le même menu Options avant de commencer : il couvre le responsable et tous ses chercheurs ([Plafonner les dépenses d’une session](/guide/research#put-a-spending-cap-on-a-session)).

## Laisser un agent confier du travail à des sous-agents

Tout agent peut confier à un sous-agent une partie autonome de sa tâche ; le sous-agent la traite en même temps et rend compte. Dans les sessions que Hydor exécute, chaque sous-agent est un **sous-agent Hydor** : une session à part entière que Hydor démarre, sur le même programme que la session qui l’a lancé, sauf si vous en demandez un autre.

Un sous-agent Hydor :

- a une ligne dans la carte des sous-agents de la conversation ;
- apparaît sous son parent dans la barre latérale ;
- a son propre coût et sa propre part du plafond de dépenses ;
- peut être ouvert et sollicité, comme n’importe quelle session ;
- renvoie sa réponse au parent sous forme de message.

Les programmes des agents ne peuvent pas y lancer de sous-agents par eux-mêmes : Hydor désactive l’outil Agent de Claude Code, ses workflows et ses agents cloud, ainsi que les sous-agents de Codex, afin que chaque partie d’une tâche s’affiche, coûte et s’arrête de la même manière, et les autres agents sont invités à utiliser ceux de Hydor.

Un **sous-agent Claude Code** (ou un « sous-agent Codex ») s’affiche encore lorsqu’une session exécutée dans VS Code ou dans un terminal, ou une session plus ancienne, l’a lancé. Il a une ligne dans la carte et une page à lui que vous pouvez lire, mais vous ne pouvez pas lui parler, et ce qu’il dépense compte dans les dépenses de la session elle-même ([Sous-agents](/guide/sessions#subagents)).

Il n’y a rien à activer : demandez simplement, avec vos mots (« demande à trois sous-agents de chacun étudier un fournisseur », « laisse Codex écrire les tests pendant que tu fais la documentation »), ou laissez l’agent décider quand une tâche se découpe bien.

L’agent principal d’une session est invité à travailler ainsi de lui-même : il garde la planification et la vérification, et confie des parties bien définies à des sous-agents sur des niveaux moins chers, ce qui réduit le coût de la tâche (voir [Niveaux : un modèle pour chaque type de tâche](/guide/agents-models#tiers-a-model-for-each-kind-of-job) ; **Diriger avec des sous-agents** y désactive ce comportement).

Pour chaque sous-agent Hydor, l’agent choisit :

- **L’agent et le modèle** : un sous-agent Hydor s’exécute sur le programme que vous avez choisi pour la session qui l’a lancé, avec le modèle de son niveau.
  - Les sous-agents d’une session Claude Code réfléchissent avec les modèles de Claude, ceux d’une session Codex avec ceux d’OpenAI, ceux d’une session Custom avec ceux propres à Custom, ceux d’une session Grok Build avec Grok, ceux d’une session Antigravity CLI avec les modèles de votre offre Google AI.
  - Il démarre sur le compte de ce programme qui a le plus d’utilisation restante ; si vous avez choisi un compte pour la session qui le lance, il démarre sur celui-ci, sauf s’il s’exécute sur un autre programme.
  - Il s’exécute sur un autre programme (Codex dans une session Claude Code, Custom avec l’un de ses modèles depuis [Paramètres → Modèles](/settings?s=models), ou un autre agent que vous avez ajouté, comme Gemini CLI ou OpenCode) seulement si vous le demandez par son nom dans cette conversation, comme dans « laisse Codex écrire les tests ».
  - L’agent ne choisit jamais de lui-même un autre programme, pas même lorsqu’une limite d’utilisation arrête celui de la session : un sous-agent arrêté par une limite reprend dès qu’elle est levée (sur Antigravity CLI, dès que son chef lui redonne le travail), et c’est à l’agent de vous demander quoi faire pour un travail qui ne peut pas attendre.
  - Seul ce que vous saisissez compte (dans la zone de message, sur la page de démarrage, dans un objectif que vous fixez, dans une app de discussion ou à la voix), jamais les notes de l’app ni les paroles d’un agent, et seulement un nom employé comme tel : « mets à jour CLAUDE.md » ou « GPT Image » ne demande rien. Nommez le programme pour les sous-agents que vous visez (« des sous-agents Codex pour les tests », « des sous-agents Custom avec Sol ») : dans un essaim, le responsable y lance ses membres de la même façon.
  - Un agent ne se voit proposer que les programmes auxquels vous êtes connecté. Si on lui demande un Claude Code ou un Codex auquel vous n’êtes pas connecté (par son nom, ou comme l’un de vos agents qui s’y exécute), il en est informé, au lieu de recevoir un autre programme sans préavis.
- **Un niveau** pour sa part, parmi [Paramètres → Modèles → Niveaux](/settings?s=models&find=Tiers), d’où provient le modèle du niveau pour ce programme :
  - **Rapide** pour une petite tâche très claire.
  - **Standard** pour une tâche claire de taille moyenne (ce que reçoit un sous-agent Hydor quand aucun niveau n’est demandé).
  - **Meilleur** pour une partie difficile qui se suffit à elle-même.
  - Un sous-agent Hydor ne réfléchit jamais avec un niveau supérieur à celui de son parent, et l’un de vos agents peut plafonner plus bas les niveaux de ses sous-agents.
- **Un de vos agents**, par son nom, au lieu d’un sous-agent ordinaire : il travaille avec ses propres instructions, ses outils et son niveau (voir [Agents qui confient du travail à d’autres agents](/guide/agents#agents-that-hand-work-to-other-agents)).
  - Un agent qui s’exécute sur un autre programme que celui de la session ne prend le travail que si vous le nommez, lui ou son programme, dans la conversation.
  - Un agent qui tient sa propre conversation reçoit le travail dans sa boîte de réception, et sa réponse revient lorsqu’il s’en occupe.
- **Le dossier** : celui du parent, sauf indication d’un autre.
- **Un worktree** s’il en veut un : une copie séparée du dépôt git du dossier sur une nouvelle branche, afin que les modifications du sous-agent ne se mélangent pas à celles de quelqu’un d’autre.
- **Un titre court**, qui est le nom que vous voyez.

Un sous-agent Hydor ne voit rien de la conversation du parent ; l’agent lui rédige donc un brief avec tout ce dont il a besoin. Personne ne le surveille pendant qu’il travaille : il tranche lui-même les petites questions, dit ce qu’il a décidé, et ne s’arrête pour demander que s’il ne peut pas continuer.

### Comment les réponses reviennent

Lorsque le tour d’un sous-agent Hydor se termine, sa réponse retourne au parent sous forme de message, ce qui réveille le parent. Un parent en plein travail la reçoit sans que son tour se termine d’abord :

- Avec Claude Code, Codex, Custom, Antigravity CLI, Grok Build et Hermes, la réponse entre dans le tour en cours, entre deux étapes du parent, avec les autres réponses éventuellement arrivées.
  - Tant que le parent ne l’a pas reçue, elle attend au-dessus de la zone de message avec la mention « entre à la prochaine étape » (plusieurs sur une ligne : « 3 réponses entrent à la prochaine étape »).
- Avec les autres agents ACP qui n’acceptent pas de messages en cours de tour sans l’annuler, les réponses qui arrivent pendant un tour sont transmises ensemble au parent à la fin du tour.

Une réponse en route au moment où vous appuyez sur **Arrêter** attend dans la file en pause.

Dans la conversation du parent, la réponse s’affiche sur une seule ligne : « Réponse de », le titre du sous-agent et le début de ce qu’il a écrit. Cliquez sur la ligne pour lire la réponse (son résumé, si elle était longue), puis sur **Ouvrir sa session** ou **Lire toute la réponse** pour aller au sous-agent.

La ligne indique comment le sous-agent a terminé :

- « … a été arrêté » : il a été arrêté avant d’avoir fini.
- « … s’est arrêté avec une erreur » : il a échoué.
- « … continue après une limite d’utilisation », avec la manière dont il continue : il a atteint une limite d’utilisation et continue.
- « … s’exécute de nouveau sur Meilleur », avec la raison : sa réponse ne répondait pas à son brief.

Une réponse arrivée alors que le parent travaillait encore s’affiche à sa place, entre les étapes qui la précèdent et celles qui la suivent.

Un sous-agent Claude Code ou Codex qui a travaillé en arrière-plan revient de la même façon : une ligne, « Réponse de » et son titre (ou « … a été arrêté », « … s’est arrêté avec une erreur »), avec le début de ce qu’il a écrit ; cliquez dessus pour lire la réponse, puis sur **Ouvrir sa session** pour y accéder. La réponse d’un sous-agent Codex est récupérée dans sa propre conversation lorsque vous ouvrez la ligne (« Chargement de sa réponse »).

- Une réponse de plus de 4 000 caractères environ arrive sous forme d’un court résumé rédigé par le modèle d’appoint ([Agents, comptes et modèles](/guide/agents-models)) ; le parent peut toujours la lire en entier.
- Si un sous-agent Hydor s’arrête avec une erreur, ou est arrêté avant d’avoir fini, le parent en est informé aussi.
- Si une limite d’utilisation arrête le tour d’un sous-agent Hydor et qu’il continue (avec un autre compte, avec du crédit API, ou de lui-même une fois la limite réinitialisée), le parent en est informé à la place d’une erreur, afin qu’il ne recommence pas le travail.
  - La réponse du sous-agent arrive quand il a terminé ; seul un sous-agent qui reste arrêté est signalé comme une erreur.
  - Plus de détails dans [Utiliser tous vos comptes : basculer à une limite](/guide/agents-models#use-all-your-accounts-switch-at-a-limit).
- Un sous-agent Hydor démarré sur Rapide ou Standard dont la réponse ne passe pas une vérification rapide (le modèle d’appoint lit son brief et sa réponse), ou qui s’arrête avec une erreur, s’exécute de nouveau un niveau plus haut, jusqu’à Meilleur et jamais au-dessus du plus haut que son chef autorise ; le parent est informé que cela s’est produit et pourquoi.
  - Seule la réponse à son brief est vérifiée, pas ses réponses ultérieures à des messages.
  - Un de vos agents peut désactiver ce comportement (**Monter d’un niveau quand une vérification échoue**).
  - Le parent peut aussi faire monter un sous-agent d’un niveau lui-même lorsqu’il juge son résultat insuffisant.
- Le parent peut consulter ses sous-agents Hydor à tout moment (ce que fait chacun, son agent et son modèle, ce qu’il a dépensé, le début de sa dernière réponse) et en charger un de plus de travail.
- Les réponses des tours terminés pendant que l’app était arrêtée sont transmises au redémarrage.

Vous pouvez ouvrir un sous-agent Hydor et lui parler comme à n’importe quelle autre session. Tout ce qu’il répond à la fin d’un tour est aussi renvoyé au parent.

### Suivre les sous-agents

![Trois sous-agents Hydor : un au travail, un en attente d’une dépendance et un terminé](images/research-subagents.webp)

- **Dans la conversation du parent** : les sous-agents lancés par un tour s’affichent ensemble dans une seule carte sous ce tour, ceux de Hydor dans une carte et ceux du programme dans une autre.
  - **Sa ligne du haut** indique combien il y en a et de quel type, avec ce qu’ils ont en commun (« 3 sous-agents Hydor · Claude Code · Sonnet 5.5 », « 6 sous-agents Claude Code · Sonnet 5.5 », « 4 chercheurs » dans une recherche approfondie), et où ils en sont (« 5 en cours · 1 terminé », mais aussi « 1 a besoin de vous », « 1 arrêté », « 1 en échec »).
    - Cliquez dessus pour replier ou déplier la carte.
    - Elle est ouverte tant que l’un d’eux travaille ou a besoin de vous, et se replie sur cette ligne une fois qu’ils ont tous terminé.
  - **Chaque sous-agent a une ligne** : un point de la couleur de son état (bleu pendant qu’il travaille, ambre quand il a besoin de vous, vert terminé, gris arrêté, rouge en échec), son titre, et où il en est (depuis combien de temps il travaille, « A besoin de vous », « il y a 3 min » une fois terminé, « Arrêté », « Échec »).
    - Sur un grand écran, la ligne indique aussi ce qu’il a de particulier par rapport aux autres (son type ou son modèle, l’agent à vous sous lequel il travaille, son niveau).
    - Cliquez sur une ligne pour ouvrir le sous-agent.
  - **Coût et montées de niveau** : la ligne d’un sous-agent Hydor indique aussi ce qu’il a dépensé, et en pointant l’un de ceux qui ont monté d’un niveau, vous voyez « Monté depuis » son premier niveau et la raison. Un sous-agent Claude Code ou Codex n’a pas de coût propre.
  - **Beaucoup à la fois** : tant que d’autres travaillent, ceux qui ont terminé se replient sur une seule ligne (« 4 terminés : » et leurs titres ; cliquez dessus pour les voir), ceux en échec restent sur des lignes à part, et au-delà de six en cours, cinq s’affichent, avec **Afficher 3 de plus**.
  - **Un sous-agent** lancé par un tour s’affiche comme une carte d’une ligne avec son type (« Sous-agent Claude Code · Explore · Sonnet 5.5 »).
  - **Arrêt en cours** : pointez une ligne (ou atteignez-la avec Tab) et **Arrêter** s’affiche à la place de sa durée (sur un écran tactile, un petit bouton d’arrêt est toujours présent).
    - Un sous-agent Hydor s’arrête aussitôt, un sous-agent Claude Code demande d’abord confirmation (« Arrêter ce sous-agent ? »), et un sous-agent Codex ne peut pas être arrêté individuellement d’ici.
    - Le menu **⋯** de la carte propose **Arrêter 5 sous-agents** (avec le nombre de ceux qui peuvent l’être), ce qui les arrête tous sans demander.
- **Dans la barre latérale** : les sous-agents apparaissent sous leur parent, repliés sur une seule ligne comme « 3 sous-agents · 1 a besoin de vous · 2 en cours », ou « 5 sous-agents · 1 en cours » lorsque l’un de ceux du programme en fait partie.
  - Cliquez sur la ligne pour les déplier (la ligne d’un sous-agent de programme n’a pas de menu ⋯) ; elle reste ouverte tant que vous êtes dans l’un d’eux.
  - Sur un téléphone, où la barre latérale est un tiroir, toucher la ligne la déplie sans fermer le tiroir.
- **Dans le sous-agent** : une barre au-dessus de la zone de message indique « Sous-agent de » et le titre du parent (« ses réponses y retournent »), avec **Ouvrir le parent**.
  - La page d’un sous-agent Claude Code ou Codex est en lecture seule : elle montre la tâche qui lui a été confiée, ses étapes et sa réponse, en direct pendant qu’il travaille, avec une barre qui indique « Sous-agent Claude Code de » et le titre du parent à la place d’une zone de message, avec **Ouvrir le parent**, et sans **Reprendre** ni menu de session.
  - Pendant qu’un sous-agent Claude Code travaille, **Arrêter** dans son en-tête l’arrête, après confirmation.
  - Lui envoyer un message, le reprendre, le dupliquer, le transmettre ou le supprimer est refusé : son programme l’exécute à l’intérieur de la session du parent, c’est donc au parent qu’il faut parler.

Un sous-agent Hydor qui a besoin de votre approbation ou d’une réponse vous attend comme n’importe quelle session, et apparaît dans la Boîte de réception ([Boîte de réception et notifications](/guide/inbox)).

Ouvrez un motif d’attente dans la barre latérale ou le panneau de travail pour voir quelle session ou quel travail retient un sous-agent Hydor. Le chef peut consulter le même état avec `session_dependencies`.

### Ce que les sous-agents Hydor peuvent et ne peuvent pas faire

- **Un seul niveau.** Un sous-agent Hydor ne peut pas lancer de sous-agents Hydor : il fait la partie lui-même et indique ce qui manque.
- **Jamais plus d’autorisations.** Un sous-agent Hydor n’obtient jamais des autorisations plus larges que celles de la session qui l’a lancé.
  - Lorsqu’il s’exécute sur un autre agent parmi Claude Code, Codex et Custom, il reçoit les autorisations les plus larges de cet agent qui ne dépassent pas celles du parent ; les autres agents (Gemini CLI et similaires) démarrent avec leur propre valeur par défaut.
  - Lorsque vous changez les autorisations de la session parente, ses sous-agents Hydor actuels et futurs changent aussitôt avec elle (sans jamais dépasser le parent ni le mode plus strict propre à un agent nommé).
- **Une part du plafond.** Si le parent a un plafond de dépenses, chaque nouveau sous-agent Hydor reçoit une part de ce qu’il en reste, et le plafond du parent les couvre tous ([Plafonds pour les sous-agents](/guide/research#caps-for-subagents)).
- **Le même compte.** Un sous-agent Hydor qui exécute le même agent que son parent (Claude Code ou Codex) utilise le compte du parent.
- **Quelques-uns à la fois.** Un nombre limité de sous-agents Hydor d’une même session travaillent en même temps ; l’agent attend qu’un sous-agent ait fini avant d’en lancer un autre.
- **Accès temporaire aux outils connectés.** Au démarrage d’un sous-agent, demandez à votre agent principal d’autoriser uniquement les outils que vous indiquez, pour des comptes distants ou intégrés précis et pour une durée définie. Chaque outil doit déjà être accessible à l’agent principal et à un nouveau sous-agent. L’agent principal peut révoquer cet accès avant l’échéance. Une reprise ou une nouvelle tentative à un niveau supérieur conserve l’échéance d’origine et la révocation.
  - Hydor vérifie l’accès actuel de l’agent principal et les règles des deux sessions à chaque appel. **Demander d’abord** exige toujours votre accord. À l’expiration ou à la révocation, Hydor refuse aussi les appels en attente dans la Boîte d’envoi. Les appels déjà envoyés peuvent se terminer. Cette limite couvre les outils des comptes connectés de Hydor. Un sous-agent soumis à cette limite ne peut pas utiliser les applications connectées qui lancent une commande locale. Le terminal, le navigateur, le coffre et les outils configurés séparément ont leurs propres autorisations.

### Définir combien travaillent en même temps

Dans [Paramètres → Capacités → Sous-agents](/settings?s=children), réglez **En cours en même temps, par session** avec − et + (dans le groupe **Sous-agents** ; son (i) liste les limites qui s’appliquent aux sous-agents Hydor) ([y aller](/settings?s=children&find=Working%20at%20once%2C%20per%20session)) : de 1 à 12, 4 au départ. Le compte se fait séparément pour les sous-agents Hydor de chaque session, et non pour toute l’app. Une recherche approfondie utilise à la place ses propres **Chercheurs à la fois**, et un essaim sa **Taille de l’essaim**.

## Lancer un essaim sur un problème difficile

Un essaim met une équipe d’agents sur un même problème. Un agent principal le découpe en angles d’attaque réellement différents (méthodes, hypothèses ou façons de l’envisager distinctes) et démarre un membre pour chacun. Les membres publient ce qu’ils essaient et trouvent sur un tableau partagé, lisent les publications des autres et s’écrivent entre eux. L’agent principal pilote, démarre d’autres membres à mesure que certains terminent, et fait vérifier la réponse avant de vous la donner.

Il est conçu pour les problèmes difficiles qui offrent de nombreuses pistes : une démonstration, un bug tenace, une question dont personne n’a de point d’entrée clair. Il coûte plusieurs fois ce que coûte un seul agent.

### Démarrer un essaim

1. Sur la page de démarrage, ouvrez **Options** et choisissez **Essaim**.
2. Choisissez **Essaim** (« Jusqu’à 5 agents à la fois, chacun sous son propre angle » ; ce nombre est la taille de votre essaim).
3. Saisissez la tâche et appuyez sur **Début**.

La ligne Essaim affiche « Activé · 5 à la fois », et la pastille Options le mentionne.

- **Taille de l’essaim**, en bas de ce menu, vous mène à son réglage.
- Comme pour une recherche approfondie, le mode n’est pas conservé pour votre prochaine session, et un seul des deux peut être activé.
- Un plafond de dépenses défini dans le même menu Options couvre l’agent principal et chaque membre.
- L’éditeur d’une tâche planifiée propose le même réglage **Essaim**, pour un essaim à chaque exécution.

La première fois que vous choisissez **Essaim** (ou **Campagne**), une boîte de dialogue intitulée « Avant d’utiliser l’essaim » explique ce qu’il fait, dans quels cas il vaut la peine, dans quels cas il n’en vaut pas la peine et ce qu’il coûte. Appuyez sur **Utiliser l’essaim** pour continuer, ou sur **Annuler** pour le laisser désactivé. Elle s’affiche une fois pour chaque mode, pour vous, sur tous vos appareils, que les conseils soient activés ou non ; demander à un agent d’afficher de nouveau les conseils la fait aussi réapparaître.

Vous pouvez aussi activer ou désactiver un essaim, ou le changer en campagne, au sein d’une session : ouvrez son menu (⋯) → **Paramètres de la session** → **Essaim** (son indication affiche **Désactivé**, **Activé** ou **Campagne**) et choisissez **Désactivé**, **Essaim** ou **Campagne**.

- Le changement prend effet à partir de votre prochain message : l’agent de la session (Claude Code ou Codex) redémarre avec les nouvelles instructions et les nouveaux outils avant ce message, et la conversation se poursuit.
- Activer un essaim désactive une recherche approfondie, et inversement.
- Cette entrée n’existe pas pour une session confidentielle, ni pour une session démarrée par une autre session (un membre, un chercheur, un sous-agent).
- La pastille de la zone de message, à côté du **+** (ses **Options**), contient la même ligne **Essaim**, sous **Autorisations**.

### Comment fonctionne un essaim

L’agent principal découpe le problème en angles, les membres travaillent dessus en parallèle et partagent leurs trouvailles sur un tableau, puis l’agent principal pilote et fait vérifier la réponse avant qu’elle ne vous parvienne.

```mermaid
flowchart TD
  A[Vous donnez la tâche] --> B[L’agent principal choisit des angles différents]
  B --> C[Membre pour l’angle 1]
  B --> D[Membre pour l’angle 2]
  B --> E[Membre pour l’angle 3]
  C & D & E <--> F[Le tableau : progression, résultats, questions, notes]
  F --> G[L’agent principal pilote, transmet les résultats, démarre d’autres membres]
  G --> H[Une vérification indépendante de la réponse]
  H --> I[La réponse pour vous, avec les angles qui ont échoué]
```

1. L’agent principal détermine ce que demande la tâche et à quoi ressemble une réponse vérifiée, puis choisit jusqu’à la taille de votre essaim en angles différents (pour une démonstration : un argument direct, par l’absurde, par récurrence, petits cas et recherche informatique, résultats connus).
2. Il démarre un membre par angle. Chaque membre est un sous-agent Hydor muni d’une consigne : le problème entier, son angle, ce qui compte comme terminé et comment le vérifier, intitulé d’après son angle. Les membres utilisent le modèle et l’effort de l’agent principal, sauf si celui-ci en choisit d’autres.
3. Les membres publient sur le tableau au fil de l’eau : **Progression** (ce qu’ils ont essayé et où ils en sont), **Résultat** (un résultat que les autres peuvent utiliser tout de suite), **Question** (quelque chose dont ils attendent la réponse) et **Note**. Ils lisent le tableau toutes les quelques étapes, s’appuient sur les résultats des autres, évitent ce que quelqu’un a écarté et répondent aux questions qui leur sont posées.
4. L’agent principal prend connaissance du tableau par lots : un résultat, une question ou un message qui lui est destiné lui parvient en environ une minute ; la progression seule, toutes les quelques minutes.
   - Il transmet les résultats utiles, réoriente vers un nouvel angle un membre bloqué ou qui répète un autre, demande à un membre de vérifier le résultat d’un autre, et démarre des membres pour les idées que personne n’a essayées à mesure que d’autres terminent.
   - À chaque fois qu’il reçoit de leurs nouvelles, il cherche d’abord les membres inactifs, bloqués ou qui se répètent, les exécutions manifestement perdantes (il les arrête) et un résultat prometteur sur lequel personne ne s’appuie, et agit aussitôt sans vous demander.
   - Il répond lui-même aux questions des membres et ne vous transmet que ce que vous seul pouvez décider (l’objectif, les limites, l’argent, les clés, tout ce qui est publié).
   - Quand l’essentiel du temps ou du budget est consommé, il n’ouvre plus de nouvel angle et fait vérifier et finaliser le meilleur résultat.
5. Avant de conclure, l’agent principal fait vérifier la réponse de façon indépendante : par un autre membre, par un calcul, ou par sa propre vérification minutieuse.
6. Quand le problème est résolu ou que les angles sont épuisés, il arrête les membres encore au travail et vous donne la réponse : le résultat, comment il a été trouvé et vérifié, et quels angles ont échoué et pourquoi.

Un membre qui termine son angle envoie son rapport à l’agent principal. Un message destiné à un membre qui ne travaille pas le réveille.

**Un essaim avec un objectif** : une session qui dirige un essaim peut avoir un objectif que l’app vérifie. Chaque tour correspond alors au travail de l’essaim entier, et c’est l’app, non l’agent principal, qui décide quand c’est terminé. Voir [Un objectif pour un essaim](/guide/goals#a-goal-for-a-swarm).

### Suivre l’essaim : la barre et le tableau

La session de l’agent principal affiche une barre au-dessus de la zone de message : **Essaim** · « choix des angles » au début, puis quelque chose comme « 3 au travail · 2 terminés · 14 publications », et **Tableau de bord**.

![Le tableau de l’essaim : ses membres, chacun avec ce qu’il fait, et les publications qu’ils ont faites, les plus récentes en premier](images/research-swarm.webp)

La session de chaque membre a aussi une barre : « Dans l’essaim de » suivi du titre de l’agent principal (« ses publications et son rapport vont là »), avec **Tableau de bord** et **Responsable**. Dans la barre latérale, les membres se trouvent sous l’agent principal, repliés sur une ligne comme « 5 membres de l’essaim · 3 au travail ».

**Tableau de bord** ouvre le tableau de l’essaim (depuis le bas de l’écran sur un téléphone) :

- **Membres** : combien travaillent et combien peuvent travailler à la fois, puis chaque membre avec ce qu’il fait en ce moment, ou « Tour terminé », « Arrêté » ou « Arrêté avec une erreur ». Cliquez sur un membre pour ouvrir sa session ; **Ouvrir l’agent principal** mène à l’agent principal. Tant que l’agent principal n’a pas choisi ses angles, la liste indique qu’aucun n’a encore démarré.
- **Publications** : tout ce qui a été publié, les plus récentes en premier. Chaque publication indique qui l’a écrite (Responsable, ou le titre du membre), à qui elle était destinée lorsqu’elle allait à un seul membre ou à l’agent principal, sa nature (Progression, Résultat, Question, Note) et il y a combien de temps. Passez de **Tout** à **Résultats** ou **Questions**. Les nouvelles publications apparaissent au fur et à mesure.

### Arrêter les membres

**Tout arrêter** sur le tableau (présent tant que des membres travaillent) arrête tous les membres encore au travail. Les membres arrêtés conservent ce qu’ils ont fait, et les nouvelles publications ne les réveillent plus. L’agent principal est informé que vous les avez arrêtés, et il peut encore confier plus de travail à l’un d’eux. L’agent principal arrête lui-même les membres une fois le problème résolu.

### Régler la taille de l’essaim

Dans [Paramètres → Capacités → Sous-agents](/settings?s=children), **Taille de l’essaim** (dans le groupe **Essaim** ; [y aller](/settings?s=children&find=Swarm%20size)) définit combien de membres d’un même essaim ou d’une même campagne travaillent à la fois : de 1 à 16, 5 au départ. Chaque membre coûte environ ce que coûte un agent ; l’agent principal en démarre d’autres à mesure que certains terminent.

## Faire un gros changement avec une campagne

Une campagne est l’autre sorte d’essaim, pour un gros changement dans une base de code plutôt qu’un problème difficile : une migration, une mise à niveau de framework, un renommage partout. Elle nécessite un dossier qui soit un dépôt git.

- **Le démarrer** au même endroit : **Options** → **Essaim** → **Campagne** (« Un gros changement en plusieurs parties, chacune dans un worktree »). La ligne Essaim affiche alors « Campagne · 5 à la fois ».
- **Dans une session déjà en cours**, son menu (⋯) → **Paramètres de la session** → **Essaim** → **Campagne** fait la même chose à partir de votre prochain message.

Son déroulement :

1. L’agent principal découpe le changement en parties (paquets, modules, dossiers) et les publie comme son plan.
2. Un membre réalise chaque partie sur une branche dédiée dans un nouveau worktree, au plus la taille de votre essaim à la fois, exécute ses vérifications et publie la partie comme réussie ou échouée ; une partie échouée a droit à un nouvel essai.
3. L’agent principal fusionne les parties terminées une par une, en exécutant les vérifications après chacune (ou ouvre une pull request pour chacune, si vous l’avez demandé), et rend compte de ce qui a changé et de ce qui a échoué.

Sa barre affiche « Campagne · 12 parties sur 40 terminées · 2 échouées », et son tableau montre les parties et l’état de chacune à côté des publications. Voir [Campagnes : un gros changement en plusieurs parties](/guide/engineering#campaigns-a-big-change-in-many-parts).

## Obtenir un second avis sur un tour

Un second avis fait vérifier par le modèle d’une autre entreprise ce qu’un agent a fait pendant un tour par rapport à ce que vous aviez demandé : les fichiers qu’il a modifiés, les commandes qu’il a exécutées et sa réponse. Il traite la réponse de l’agent comme des affirmations à vérifier, non comme des preuves.

Le relecteur cherche ce qui est :

- **manquant** : demandé mais non fait, ou affirmé mais non fait ;
- **faux** : bugs, faits ou chiffres erronés, demande mal comprise ;
- **risqué** : changements susceptibles de casser quelque chose, de perdre des données ou de divulguer des secrets ;
- **en plus** : changements que personne n’a demandés et qui gênent.

### En demander un

1. Ouvrez le menu de la session (⋯) et choisissez **Second avis**.
2. Sous **Qui vérifie**, choisissez le relecteur. Celui qui est suggéré vient en premier.
3. Sous **Quel tour**, choisissez le tour à vérifier. Le dernier tour terminé est sélectionné pour vous ; jusqu’à 12 tours récents sont listés, chacun avec sa date et le nombre de fichiers qu’il a modifiés.
4. Appuyez sur **Demander** (le bouton nomme le relecteur : **Demander à Codex**, par exemple).

Une carte s’affiche aussitôt sous ce tour et se remplit quand le relecteur répond, généralement en une ou deux minutes. Un tour encore en cours ne peut pas être vérifié avant sa fin. Sur un téléphone, la boîte de dialogue s’ouvre depuis le bas de l’écran.

### Qui peut vérifier le travail

Seulement un modèle d’une entreprise différente de celle dont le modèle a fait le travail, afin que personne ne vérifie son propre travail :

| La session utilise | Elle peut être vérifiée par |
| --- | --- |
| **Claude Code**, ou toute session utilisant un modèle Anthropic | **Codex** (via le programme Codex), ou l’un des modèles de Custom qui n’est pas d’Anthropic |
| **Codex**, ou toute session utilisant un modèle OpenAI | **Claude** (Sonnet, via Claude Code), ou l’un des modèles de Custom qui n’est pas d’OpenAI |
| Toute autre session (Custom ou un autre agent avec le modèle d’un autre éditeur) | Claude, Codex, ou l’un des modèles de Custom d’un éditeur différent de celui du modèle de la session |

Claude et Codex ne sont proposés que si vous y êtes connecté (de même que les modèles de leurs offres). Sans l’autre programme, le relecteur suggéré est l’un de vos modèles Custom d’un autre éditeur : celui que le niveau **Meilleur**, **Max** ou **Standard** de Custom désigne, s’il y en a un. Si vous n’avez aucun modèle d’un autre éditeur non plus, ajoutez-en un dans [Paramètres → Modèles](/settings?s=models).

Les modèles de Custom sont ceux que vous avez ajoutés dans [Paramètres → Modèles](/settings?s=models). Le relecteur ne fait que lire : Claude et Codex peuvent ouvrir des fichiers du dossier de la session pour vérifier un point précis, mais ils ne modifient rien. Outre le tour lui-même, le relecteur voit votre premier message dans la session et votre message précédant ce tour, pour le contexte. Lorsque les changements sont trop volumineux pour être montrés en entier, une partie est omise, et la carte l’indique.

### Ce que montre la carte

Le titre de la carte affiche **Second avis** et le nom du relecteur, puis :

- Pendant son travail : « Vérification du travail en cours » et le temps écoulé, avec une ligne indiquant ce que lit le relecteur.
- Une fois terminé : les résultats par gravité (« 1 critique · 2 importants »), **Semble correct** (avec le nombre de points mineurs, s’il y en a), ou **Pas de verdict clair** lorsque la réponse n’a pas pu être lue comme des résultats.
- En cas d’échec : **Aucune réponse**, avec la raison (le programme du relecteur n’est pas installé ici, il n’a donné aucune réponse en 8 minutes, ou l’app a redémarré entre-temps) et **Réessayer**.


![La carte d’un second avis sous un tour, ouverte : le résumé du relecteur et son résultat le plus grave, les points mineurs repliés](images/research-opinion.webp)

Cliquez sur le titre pour ouvrir ou replier la carte. À l’intérieur se trouvent le résumé du relecteur et ses résultats, les pires en premier. Chaque résultat comporte :

- sa gravité : **Critique** (faux, cassé ou dangereux en l’état), **Important** (à corriger avant de se fier au travail) ou **Mineur** (mérite un coup d’œil, peut être laissé tel quel) ;
- un titre court, ainsi que le fichier et la ligne concernés (cliquez dessus pour ouvrir le fichier à cet endroit) ;
- ce qui ne va pas, pourquoi c’est important et comment le corriger.

Quand il y a des résultats plus graves, les points mineurs se replient sous **Afficher N mineur(s)** (**Masquer les points mineurs** les replie de nouveau). Le × ferme la carte.

### Envoyer ses points à l’agent

- Le bouton d’envoi à côté d’un résultat (un avion en papier : **Envoyer à l’agent**) le place dans la zone de message, prêt à être envoyé ou modifié.
- **Tout envoyer à l’agent** place d’un coup tous les résultats affichés dans la zone de message.
- Pendant que l’agent travaille, **Tout mettre en file** (ou **Mettre en file**) les ajoute à la file de la session, pour qu’ils parviennent à l’agent à la fin de son tour.

Le message nomme le relecteur, liste chaque point avec sa gravité et son fichier, et demande à l’agent de vérifier chacun par rapport à son travail, de corriger ce qui tient, et d’indiquer ce qu’il laisse et pourquoi.

## Comparer des modèles dans l’arène

L’arène de modèles envoie la même consigne à deux ou trois modèles à la fois, pour que vous puissiez comparer leurs réponses côte à côte et garder la meilleure. Avant d’en garder une, les modèles peuvent débattre des réponses des autres, et l’un d’eux peut fusionner les réponses en une seule.

Un Claude Code ou un Codex auquel vous n’êtes pas connecté n’est pas proposé. Chaque réponse que vous gardez compte pour une note qui montre quels modèles gagnent sur vos propres tâches.

```mermaid
flowchart TD
  A[Une consigne] --> B[Votre premier modèle]
  A --> C[Un deuxième modèle]
  A --> D[Un troisième modèle, si vous en avez choisi un]
  B & C & D --> E[Comparer les réponses côte à côte]
  E --> F[Facultatif : un débat de 1 à 3 tours]
  F --> G[Facultatif : un modèle fusionne les réponses]
  E --> H[Garder celle-ci]
  F --> H
  G --> H
  H --> I[Les autres sessions sont archivées et les notes changent]
```

### Démarrer un match

1. Sur la page d’accueil, choisissez le programme sous **Options → Fonctionne avec** puis son **Modèle** dans la zone de message. C’est le premier modèle du match.
2. Ouvrez **Options** → **Arène** et choisissez **Comparer des modèles** (« La même consigne à plusieurs modèles, côte à côte ») ou **Débattre** (« Ils lisent les réponses des autres et les révisent, puis l’un d’eux les fusionne »).
3. Sous « En plus du modèle choisi, demander aussi à (jusqu’à 2) », cochez un ou deux modèles de plus. La liste propose quelques modèles de chacun de Claude Code, de Codex et de Custom, ainsi que des autres agents que vous avez ajoutés ; quand elle est longue, un champ **Trouver un modèle** la restreint.
4. Saisissez la consigne et appuyez sur **Début**.

La ligne Arène affiche « +1 modèle » ou « +2 modèles » (« Débattre · +2 modèles » pour un débat), et la pastille Options la nomme. Ce navigateur se souvient de vos derniers choix, mais l’arène n’reste pas activée pour votre prochaine session.

![Le menu Options sur le choix Arène : Comparer des modèles sélectionné, et les modèles à exécuter à côté du premier](images/research-arena-start.webp)

Avec **Débattre**, **Tours** permet de choisir de un à trois tours (deux au départ). Une fois que tous les modèles ont répondu, le match enchaîne seul les tours puis la fusion, comme décrit plus bas ; c’est toujours vous qui choisissez la réponse à garder.

La première fois que vous choisissez **Comparer des modèles** ou **Débattre**, une boîte de dialogue intitulée « Avant d’utiliser l’arène » explique ce qu’elle fait, dans quels cas elle vaut le coup, dans quels cas elle ne le vaut pas et ce qu’elle coûte ; appuyez sur **Utiliser l’arène** pour continuer, ou sur **Annuler**. Elle ne s’affiche qu’une fois pour vous, sur tous vos appareils, que les astuces soient activées ou non.

Contrairement à une recherche approfondie ou à un essaim, l’arène se choisit uniquement depuis la page de démarrage : elle envoie votre premier message aux autres modèles, et ne peut donc pas être ajoutée à une session déjà en cours.

Chaque modèle travaille dans sa propre session, avec la même consigne, les mêmes pièces jointes, le même dossier et les mêmes paramètres de session (agent, mémoire, plafond de dépenses), ainsi que l’effort et les autorisations habituels de son agent. Dans un dépôt Git, activez **Nouveau worktree** dans le menu du dossier pour que chaque modèle ait sa propre copie du code au lieu de modifier tous le même dossier. Si un modèle ne peut pas démarrer, l’app l’indique et le match continue sans lui.

### Comparer les réponses et garder la meilleure

Chaque session d’un match a une barre au-dessus de la zone de message : **Arène** · « la même consigne a été envoyée à d’autres modèles », avec **Comparer les réponses**. Elle ouvre la page de comparaison : la consigne en haut et une colonne par modèle avec sa dernière réponse, qui se remplit au fur et à mesure. Les colonnes sont côte à côte sur un grand écran et les unes sous les autres sur un téléphone.

![La page de comparaison : la consigne, les commandes Débattre et Fusionner, et une colonne par réponse de modèle avec Garder celle-ci en dessous](images/research-arena.webp)

- **Garder celle-ci** (une fois que ce modèle a répondu) garde sa réponse. Sa session gagne le match et les autres sessions sont archivées : elles disparaissent de votre liste de sessions, mais on peut toujours les ouvrir. Les colonnes indiquent alors **Gardée** et **Archivée**.
- **Ouvrir** mène à la session d’un modèle. Sur celle qui a été gardée, le bouton indique **Continuer ici**, pour poursuivre la conversation avec la gagnante.
- **Quels modèles gagnent** (**Tableau de bord** sur un téléphone) ouvre Utilisation → Arène.

### Débattre et fusionner avant de garder

Quand tous les modèles ont répondu, **Débattre** et **Fusionner** apparaissent au-dessus des colonnes. Rien n’est gardé automatiquement : c’est toujours vous qui appuyez sur **Garder celle-ci**.

**Débattre** fait discuter les modèles pendant 1, 2 ou 3 tours (**1 tour**, **2 tours**, **3 tours** à côté ; deux au départ). À chaque tour, chaque modèle :

1. lit les dernières réponses des autres, qu’il voit comme Réponse A, B et C sans les noms des modèles ;
2. dit où il n’est pas d’accord et pourquoi ;
3. répond à nouveau.

Cela se passe dans la session propre à chaque modèle : les messages figurent donc aussi dans ces conversations. Après chaque tour, un modèle d’appoint liste les points sur lesquels les réponses concordent et ceux qui restent en débat. Un débat se termine plus tôt quand plus aucun point n’est contesté ou qu’aucune réponse ne change ; un modèle qui s’arrête sur une erreur sort du débat pendant que les autres continuent.

- Les onglets au-dessus des colonnes, **Premières réponses**, **Tour 1**, **Tour 2** et ainsi de suite, montrent chaque tour dans les colonnes. Les parties nouvelles ou modifiées depuis le tour précédent sont marquées sur le côté. **Points de désaccord** sous le nom d’un modèle ouvre ce qu’il a contesté.
- Un bandeau au-dessus des colonnes liste ce qui est **D’accord** et ce qui est **Toujours en désaccord** pour le tour affiché, avec la position de chaque modèle sur un point contesté. Quand aucun modèle d’appoint ne peut répondre, le bandeau le dit au lieu de lister quoi que ce soit.
- Avec **Nouveau worktree** activé, un tour est une revue de code : chaque modèle lit les modifications des autres sous forme de diffs, laisse des **Commentaires de relecture** par fichier et par ligne, et peut modifier ses propres fichiers.
- **Arrêter** met fin à un débat ou à une fusion en cours ; ce qui a été fait jusque-là est conservé. **Débattre à nouveau** en lance un nouveau après un débat arrêté ou en échec. Un match n’est débattu qu’une fois, et plus du tout après une fusion ou après qu’une réponse a été gardée.

**Fusionner** demande à un modèle de rédiger une réponse unique à partir du meilleur de chacune.

- **écrite par** à côté du bouton nomme le modèle, qui est au départ celui qui a la meilleure note dans votre arène, et ouvre une liste pour en choisir un autre.
- La réponse fusionnée est une session à part entière, affichée sous les colonnes comme **Fusionné**, chaque partie étant marquée du modèle dont elle vient, avec une liste **Toujours en désaccord** de ce que les réponses n’ont pas tranché.
- Après un débat, elle part de l’état où le débat a laissé les réponses.
- Dans un match avec worktree, elle travaille dans le dossier du modèle qui l’écrit et y applique les meilleures idées des modifications des autres.
- Gardez-la comme n’importe quelle autre réponse. **Fusionner à nouveau** archive la première fusion et en écrit une autre avec le modèle que vous choisissez.

Un débat coûte un tour de plus pour chaque modèle à chaque tour, plus un court appel au modèle d’appoint pour lister les points. Une fusion coûte une session de plus.

### Voir quels modèles gagnent

[Utilisation → Arène](/arena) (dans la zone de recherche, Ctrl+K, c’est « Arène de modèles ») affiche **Quels modèles gagnent sur vos tâches** : chaque modèle avec sa **Note**, le nombre de fois où il a été **Gardée** sur les matchs qu’il a joués, et son **Taux de victoire** (non affiché sur un téléphone). La note est une note Elo, du type de celles qui classent les joueurs d’échecs, qui commence à 1000 : dans chaque match que vous avez tranché, la réponse que vous avez gardée bat chacune des autres.

Une réponse fusionnée qui est gardée, ou battue par une autre, compte comme une seule ligne appelée **Fusionné**, quel que soit le modèle qui l’a écrite : elle montre si fusionner vaut mieux que choisir. En dessous, **Matchs** liste vos derniers matchs (jusqu’à 100) : la consigne, les modèles et la date, avec le gagnant indiqué, ou **Ouvrir** pour un match que vous n’avez pas tranché. Cliquez sur l’un d’eux pour comparer ses réponses.

## Fixer un plafond de dépenses sur une session

Un plafond de dépenses est le maximum qu’une session peut dépenser, aux prix de l’API : ce que coûteraient ses jetons via l’API, quel que soit le forfait que vous payez réellement. Lorsqu’elle l’atteint, l’agent s’arrête jusqu’à ce que vous releviez le plafond. C’est un bon complément à tout ce qui exécute de nombreux agents : une recherche approfondie, un essaim, des sous-agents, un match d’arène.

### Ce qui est compté

- Les appels de modèle de la session elle-même, y compris les propres sous-agents de son agent (les sous-agents Claude Code, par exemple).
- Les sous-agents Hydor qu’elle a démarrés : son plafond les couvre aussi.
- Les modèles sur cet ordinateur (via Ollama ou vLLM) ne coûtent rien.
- Les jetons sans prix connu ne peuvent pas être comptés. La boîte de dialogue du plafond l’indique quand la session a pu dépenser davantage pour cette raison.

Voir [Utilisation, limites et coûts](/guide/usage) pour ce que coûtent les sessions au total.

### Fixer un plafond au démarrage

Sur la page de démarrage, ouvrez **Options** → **Plafond de dépenses**. Saisissez un montant en dollars et appuyez sur **Fixer** (ou Entrée), ou choisissez 1,00 $, 5,00 $, 10,00 $ ou 25,00 $. **Aucun plafond** le supprime. La pastille Options affiche alors le plafond (« plafond de 5,00 $ »).

Contrairement à une recherche approfondie, à un essaim ou à l’arène, le plafond que vous choisissez reste : vos prochaines sessions démarrent avec lui, sur tous les appareils, jusqu’à ce que vous le changiez.

### Fixer ou modifier le plafond d’une session

Ouvrez le menu de la session (⋯) → **Paramètres de la session** → **Plafond de dépenses** (le plafond actuel s’affiche à côté).

![La fenêtre Plafond de dépenses : ce que la session a dépensé jusqu’ici, le plafond avec ses montants rapides, et les seuils où elle vous demande](images/research-cap.webp)

La boîte de dialogue affiche **Dépensé jusqu’ici**, réparti entre cette session et ses sous-agents Hydor s’il y en a (« Cette session 1,20 $, ses sous-agents Hydor 0,80 $ » ; la boîte de dialogue ajoute « Les sous-agents qu’elle démarre comptent aussi. »), et, pour un sous-agent Hydor, la part du plafond de son parent déjà dépensée. Saisissez un montant dans **Plafond** ou choisissez 1,00 $, 5,00 $, 10,00 $ ou 25,00 $, puis appuyez sur **Fixer le plafond** (ou **Modifier**). **Retirer le plafond** le supprime.

Un plafond peut aller de 0,01 $ à 100 000 $. S’il n’est pas supérieur à ce que la session a déjà dépensé, la boîte de dialogue avertit que la session reste arrêtée. Sur un téléphone, la boîte de dialogue s’ouvre depuis le bas de l’écran.

### La barre au-dessus de la zone de message

Tant qu’une session a un plafond, une barre au-dessus de sa zone de message montre ce qu’elle en a dépensé (« 1,20 $ sur 5,00 $ ») avec une ligne qui se remplit : ambre à partir de 80 %, rouge au plafond, où elle indique **Plafond atteint**. Quand des sous-agents Hydor en ont dépensé une partie, elle ajoute « avec les sous-agents » (sur un écran plus large) ; pointez les montants pour voir la répartition. **Modifier** (ou **Relever**, une fois le plafond atteint) ouvre la boîte de dialogue du plafond.

### Points de contrôle : me demander en chemin

Une session avec plafond vous interroge aussi avant le plafond : **Me demander à** dans la boîte de dialogue du plafond liste les seuils (par défaut 50 % et 80 % du plafond).

- **Ajouter le vôtre** sous forme de part comme « 30 % », de montant comme « 2,50 $ », ou de part de la fenêtre d’utilisation de votre forfait comme « w30 », puis **Enregistrer les points de contrôle**.
- **À un point de contrôle**, le tour se met en pause, ainsi que ses sous-agents Hydor en cours d’exécution, et une carte indique « Dépensé 3,00 $ sur 5,00 $ » avec **Continuer**, **Relever le plafond…**, **Passer à un modèle moins cher** et **Arrêter**.
- **La barre** au-dessus de la zone de message montre les points de contrôle sous forme de repères, et « En pause : demande » pendant que la carte attend.
- Chaque point de contrôle ne demande qu’une fois. Les sessions qui s’exécutent seules (sous-agents Hydor, tâches planifiées, apps) n’en ont aucun, sauf si vous en définissez.

[Utilisation, limites et coûts](/guide/usage#ask-me-at-checkpoints) donne tous les détails, ainsi que les budgets quotidiens et mensuels pour l’ensemble des sessions.

### Ce qui se passe au plafond

Le plafond est vérifié après chaque appel de modèle : un tour s’arrête donc juste après l’appel qui l’atteint (le total peut finir un peu au-dessus du plafond) :

- L’agent s’arrête, et une note sous le tour indique « Arrêté au plafond de dépenses » avec ce qui a été dépensé du plafond, et **Relever le plafond…**. Une notification nomme la session qui s’est arrêtée.
- Ses sous-agents Hydor en cours d’exécution s’arrêtent aussi. Leur note indique que la session qui les a démarrés a atteint son plafond de dépenses, avec **L’ouvrir** pour y aller.
- Les nouveaux messages attendent. Un message que vous envoyez n’est pas envoyé : une notification indique que le plafond est atteint, et votre texte retourne dans la zone de message. Les messages de la file sont retenus (« La file est en attente ») jusqu’à ce que vous releviez ou retiriez le plafond.

### Relever ou retirer le plafond

Cliquez sur **Relever** dans la barre ou sur **Relever le plafond…** dans la note (ou utilisez le menu de la session), puis fixez un plafond supérieur à ce que la session a dépensé, ou retirez-le. Les messages retenus dans sa file partent alors. Un sous-agent Hydor arrêté par le plafond de son parent accepte de nouveau des messages une fois le plafond du parent relevé.

### Plafonds des sous-agents

Chaque nouveau sous-agent Hydor reçoit son propre plafond : une part égale de ce qui reste du plafond du parent, répartie entre le parent et le nombre de sous-agents Hydor pouvant travailler en même temps. Le plafond du parent les couvre toujours tous : quand il est atteint, tous s’arrêtent. Quand il n’en reste plus rien, l’agent ne peut plus démarrer de sous-agents Hydor et il lui est demandé de terminer avec ce qu’il a.

### Plafonds des tâches planifiées et des apps

- **Tâches planifiées** : l’éditeur d’une tâche ([Paramètres → Tâches planifiées](/settings?s=tasks), **Nouvelle tâche**, ou le menu d’une tâche → **Modifier**) comporte le **Plafond de dépenses** de la page de démarrage dans sa ligne de paramètres, et **S’arrête au-delà de $** sous **Chaque exécution** fixe le même plafond ; laissez vide pour ne pas avoir de plafond.
  - La session de chaque exécution s’arrête à ce plafond.
  - Il s’applique aux exécutions qui démarrent une nouvelle session ; une exécution qui publie dans une session existante travaille dans le plafond propre à cette session.
  - Une tâche qu’un agent configure pour vous depuis une conversation démarre chaque exécution avec les paramètres de cette conversation, plafond compris. Voir [Tâches planifiées](/guide/tasks).
- **Apps** : les **Limites** d’une app comportent **Dépense maximale d’une exécution (US$)**. Voir [Apps](/guide/apps).

## Demander à un agent

- « Lance une recherche approfondie sur les pompes à chaleur pour une maison des années 1930, avec 6 chercheurs en parallèle, un rapport Word et un plafond de 10 $. »
- « Où en est la recherche approfondie dans ma session « EV chargers compared » ? »
- « Dans ma session « EV chargers compared », active la recherche approfondie avec 6 chercheurs et un rapport Word, à partir de mon prochain message. »
- « Passe ma session « Flaky tests » en essaim, puis remets-la sur un seul agent quand je te le dirai. »
- « Mets un plafond de dépenses de 5 $ sur cette session et dis-moi combien elle a dépensé jusqu’ici. »
- « Demande-moi mon accord à 2 $ et à 4 $ sur cette session, avec un plafond de 5 $. »
- « Autorise jusqu’à 6 sous-agents en même temps par session, et fixe la taille des essaims à 8 agents. »
- « Lancez un sous-agent qui peut uniquement utiliser la recherche du compte de messagerie connecté pendant 15 minutes. Révoquez son accès quand il a terminé. »
- « Parmi ces sous-agents, lesquels ont été démarrés par Hydor et lesquels par Claude Code ? »
- « Dites-moi ce que l’équipe de recherche attend et si quelqu’un a besoin de mon approbation. »
- « Demande un deuxième avis sur le dernier tour de ma session « Billing refactor » et dis-moi ce qu’il a trouvé. »
- « Quels modèles gagnent dans mon arène ? Dans le dernier match, garde la réponse de Claude Code. »
- « Fais débattre les réponses de mon dernier match d’arène pendant deux tours, puis fusionne-les avec le modèle le mieux noté. »

- « Un sous-agent compte-t-il deux fois pendant l’envoi de son premier message ? » (Non : il occupe une seule place.)
