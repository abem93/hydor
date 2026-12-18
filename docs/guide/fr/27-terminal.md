# Hydor dans un terminal

La commande `hydor` fait dans un terminal ce que vous faites dans les pages de l’app. Elle utilise le même Hydor que l’app : une session démarrée dans le terminal apparaît dans l’app, et une session démarrée dans l’app peut se poursuivre dans le terminal.

Avec elle, vous pouvez :

- Discuter avec un agent et suivre son travail en direct.
- Approuver ce qu’il demande et répondre à ses questions.
- Exécuter une requête depuis un script et récupérer la réponse.
- Gérer tout ce que l’app conserve : vos sessions, projets, agents, mémoire, compétences, plugins, clés, tâches planifiées, utilisation et tous les paramètres.

Quand seule une page peut le faire (tracer une signature, les éditeurs de diapositives et de diagrammes), la commande vous donne l’adresse de la page. Votre shell la complète pendant que vous tapez.

![La commande hydor : sa boîte de bienvenue, et le menu qui s’ouvre quand vous tapez une barre oblique](images/terminal.webp)

## Obtenir la commande

- **Installée avec l’installateur** (`./install.sh`) : l’installateur crée un lien `hydor` dans `~/.local/bin` lorsque ce dossier figure dans votre PATH, et vous l’indique.
  - Sinon, il vous dit où se trouve la commande : `bin/hydor.mjs` dans le dossier de Hydor, que vous pouvez exécuter telle quelle ou lier à l’endroit où vous rangez vos commandes.
- **Avec Docker** : l’image la contient. Exécutez `docker exec -it hydor hydor` pour discuter avec un agent dans le conteneur.
- **L’app Mac** place la commande dans votre PATH toute seule, à chaque démarrage.
  - Elle crée un lien `hydor` dans `~/.local/bin`, `~/bin`, `/usr/local/bin` ou `/opt/homebrew/bin`, le premier de ces dossiers qui figure dans votre PATH et dans lequel vous pouvez écrire.
  - Si aucun ne convient, elle utilise `~/.local/bin` et ajoute une ligne, signalée comme venant de Hydor, au fichier de démarrage de votre shell (`~/.zprofile` pour zsh) afin que ce dossier soit dans votre PATH. Ouvrez ensuite une nouvelle fenêtre du Terminal.
  - La commande exécute le Node.js propre à l’app, et quand l’app est fermée, `hydor` l’ouvre.
  - Elle ne fait rien depuis l’image disque, ni avant que vous ayez déplacé l’app dans **Applications**.
  - Dans l’app, `hydor update`, `hydor service install` et `hydor serve` indiquent seulement que l’app s’en charge elle-même.
- **Les apps de bureau Linux et Windows** font de même à chaque démarrage, sans mot de passe et sans poser de question.
  - Sous **Linux** (l’AppImage ou le .deb), la commande est un petit fichier `hydor` placé dans `~/.local/bin`, `~/bin` ou `/usr/local/bin`, le premier de ces dossiers qui figure dans votre PATH et dans lequel vous pouvez écrire.
    - Si aucun ne convient, elle utilise `~/.local/bin` et ajoute une ligne, signalée comme venant de Hydor, au fichier de démarrage de votre shell.
    - Le `/usr/bin/hydor` du .deb ouvre la fenêtre de l’app : la commande doit donc se trouver avant lui dans votre PATH.
  - Sous **Windows**, elle place `hydor.cmd` dans votre dossier WindowsApps, que Windows parcourt déjà ; sinon dans `%LOCALAPPDATA%\Hydor\bin`, qu’elle ajoute à votre PATH. Ouvrez ensuite un nouveau terminal (Windows Terminal, PowerShell ou Invite de commandes).
  - Comme sur Mac, la commande exécute le Node.js propre à l’app, `hydor` ouvre l’app quand elle est fermée, et `hydor update`, `hydor service install` et `hydor serve` indiquent seulement que l’app s’en charge elle-même.
  - Si un autre `hydor` figure déjà dans votre PATH (le lien que crée l’installateur vers une copie issue de git), l’app ne touche à rien. Depuis une copie de Hydor sur un autre ordinateur, vous pouvez toujours utiliser celle de cet ordinateur : voir [Utiliser le Hydor d’un autre ordinateur](#use-another-computers-hydor).

### Aide

- `hydor help` liste tout ce qu’elle sait faire, par groupes, avec une ligne pour chaque commande.
- `hydor help <command>` donne l’usage d’une commande, ses options et des exemples, et `hydor help <command> <verb>` ceux d’un verbe.
- `hydor help options` liste toutes les options.
- Les commandes de maintenance fonctionnent sous le même nom : `hydor service status`, `hydor setup-token`, `hydor update` et les autres (`node dist/server/cli.js …` fonctionne toujours aussi).
- Si vous faites une faute de frappe dans une commande, une option ou un verbe, elle répond « Did you mean …? ». Les erreurs s’affichent en rouge.

Un message qui commence par le nom d’une commande se met entre guillemets (`hydor "find the bug in login"`), ou après `hydor chat`, pour ne pas être pris pour la commande.

### Démarrer Hydor

Vous n’avez pas besoin de démarrer Hydor d’abord. Quand rien ne répond sur cet ordinateur, la commande le démarre en arrière-plan, affiche **Starting Hydor…** et le laisse tourner quand elle se termine, afin que vos sessions continuent.

```mermaid
flowchart TD
  A[Vous exécutez hydor] --> B{Un Hydor répond-il sur cet ordinateur ?}
  B -->|Oui| C[La commande l’utilise]
  B -->|Non| D{L’app de bureau est-elle installée ?}
  D -->|Oui| E[L’app fermée est ouverte]
  D -->|Non| F[Hydor démarre en arrière-plan]
  E --> C
  F --> C
```

`hydor status` indique quel Hydor la commande utilise, sa version, s’il fonctionne comme service et ce qui marche. Sur un ordinateur doté de l’app de bureau, une app fermée est ouverte à la place : la commande ne démarre pas de serveur à elle.

## Complétion par Tab dans votre shell

Activez-la une fois :

```bash
hydor completion install
```

Elle se configure pour le shell que vous utilisez (bash, zsh ou fish) :

- Elle écrit le script à l’endroit où le shell le cherche.
- Pour zsh, et pour bash sans bash-completion, elle ajoute une ligne à votre `.zshrc` ou `.bashrc`.
- Ouvrez ensuite un nouveau terminal. La relancer ne change rien une seconde fois.
- `hydor completion bash` (ou `zsh`, `fish`) affiche plutôt le script, que vous placez où vous voulez : `source <(hydor completion bash)`.

Ensuite, Tab complète ce que vous tapez : les commandes, leurs verbes et leurs options, ainsi que les éléments qu’elles acceptent. La complétion Tab fonctionne aussi avec le Bash fourni dans macOS. Après une mise à jour, relancez `hydor completion install` pour actualiser un script installé.

- Après `hydor show ` ou `hydor send `, elle liste les clés de vos sessions, chacune avec son titre.
- Après `--model`, elle liste les modèles, après `--as` vos agents, après `--cwd` les dossiers.
- De la même façon, elle complète les projets, compétences, plugins, paramètres, sujets du guide et plus encore, tels qu’ils existent sur ce Hydor.

Si Hydor ne répond pas rapidement, la complétion propose ce qu’elle peut sans lui, et ne bloque jamais votre shell.

## Parler à un agent

Dans un dossier, exécutez `hydor`, ou `hydor` suivi de votre message (`hydor corrige le test qui échoue`). Le premier message démarre une session dans ce dossier.

![Une conversation affichée dans un terminal par hydor show : votre message après un ›, le travail replié sur une seule ligne, la réponse de l’agent et la fin du tour](images/terminal-chat.webp)

Le chat s’ouvre sur un panneau d’accueil, un cadre dont la bordure supérieure porte **HYDΩR** et sa version. À l’intérieur, une ligne chacun :

- Le dossier « sur » sa branche git (aucune branche n’est affichée quand git n’en a pas à nommer).
- Le programme qui vous répondra (**Claude Code**, **Codex** ou **Custom**), le modèle (**Automatique** quand le modèle dépend de la tâche, sur un Hydor avec des niveaux) et le mode d’autorisation, séparés par un ·. Le mode s’affiche en rouge quand l’agent agit sans demander, et dans la couleur d’accent pour Planifier.
- Une ligne d’astuces : `/ commandes · @ fichiers · ! shell · ↑ historique · Ctrl+R recherche · /help`.

Le cadre garde la même largeur quel que soit le nom du dossier.

Ce que vous voyez reste dans l’historique propre du terminal : vous pouvez donc remonter et copier depuis celui-ci, y compris en SSH et dans tmux :

- **Vos messages**, après un `›`.
- **Le texte de l’agent** au fur et à mesure, avec ses titres, listes, citations, tableaux, liens (l’adresse après les mots) et code (jamais remis en forme, pour que ce que vous copiez s’exécute).
- **Chaque étape** sur une ligne : ce qu’il a lu, cherché, modifié (avec les lignes ajoutées et supprimées), exécuté (avec le temps pris, et son code de sortie en cas d’échec, avec la première ligne de l’erreur dessous).
- **Pensées** sur une seule ligne atténuée, par exemple « Réflexion de 8 s ». Démarrez avec `--thinking` pour les voir en entier, et avec `-v` pour voir les premières lignes de la sortie de chaque étape.
- **Sous-agents** : « Sous-agent démarré » quand l’agent confie une partie de son travail à un [sous-agent Hydor](/guide/research#let-an-agent-hand-work-to-subagents), et « Sous-agent terminé » (ou « Sous-agent en échec ») quand sa réponse revient.
  - « Le sous-agent reprend après une limite d’utilisation » et « Le sous-agent s’exécute à nouveau sur Meilleur » (sa réponse était insuffisante) indiquent que sa réponse viendra plus tard.
  - Claude Code peut aussi exécuter ses propres sous-agents en arrière-plan et terminer son tour pendant qu’ils travaillent : les lignes du bas indiquent lesquels sont à l’œuvre en arrière-plan, « Terminé en arrière-plan » s’affiche à la fin de chacun, et l’agent poursuit de lui-même.
  - Une commande qu’il laisse tourner en arrière-plan, comme un serveur de développement, ne bloque rien.
  - `/subagents` les liste tous avec ce que fait chacun (et ce qu’un sous-agent a coûté).
- **La fin de chaque tour** : sa durée, son coût, le modèle, et le nombre de sous-agents qui ont travaillé (« 1 sous-agent », « 3 sous-agents »).

En bas, quelques lignes changent pendant que l’agent travaille : le texte en cours d’écriture, l’étape en cours, les sous-agents au travail, un indicateur d’activité en couleur avec le temps écoulé (un reflet parcourt « Travail en cours ») et votre ligne de saisie. Appuyez sur Esc ou Ctrl+C pour arrêter le tour.

### La ligne de saisie

Votre saisie se trouve entre deux fines lignes, avec une ligne d’état dessous : le dossier sur sa branche, le modèle et le mode, et le coût jusqu’ici, avec `/help` à droite.

- **Une suggestion grisée** tirée de vos messages précédents s’affiche après ce que vous tapez. **→** l’accepte, **Alt+→** en prend un mot. **Paramètres → App → Général → Suggestions du terminal** l’active ou la désactive ([Paramètres](/settings?s=general&find=Terminal%20suggestions)).
- **Ctrl+R** cherche dans vos messages précédents : tapez quelques-uns de ses mots, passez d’une correspondance à l’autre avec **↑** et **↓**, et **Entrée** la place dans la ligne sans l’envoyer, pour que vous puissiez d’abord la modifier. **Esc** abandonne.
- Un message peut comporter plusieurs lignes, et un collage arrive d’un seul bloc.

### Le menu de complétion

Un menu s’ouvre sous la ligne pendant que vous tapez, et suit chaque touche :

| Saisie | Le menu liste |
| --- | --- |
| `/` | Les commandes, chacune avec ce qu’elle fait : d’abord celles du chat, puis celles du programme (les commandes et compétences de Claude Code, par exemple). |
| `/model `, `/mode `, `/effort `, `/agent `, `/subagents `, `/open ` | Les valeurs de cette commande : les modèles, les modes, les niveaux d’effort, vos agents, les sous-agents, l’endroit où ouvrir. |
| `@` et quelques lettres | Les fichiers du dossier de la session, trouvés de façon approximative : `@clits` trouve `src/cli.ts`. Terminez par `/` pour parcourir ce dossier. |

- **↑** et **↓** déplacent la sélection, **Tab** complète la ligne en surbrillance, et **Entrée** la complète et l’exécute (une commande qui a besoin d’une valeur ouvre à la place les valeurs de cette commande).
- **Esc** ferme le menu.
- La correspondance est approximative, et les lettres d’une commande n’ont pas besoin d’être côte à côte : `mdl` trouve `/model`.

### Sélecteurs

`/sessions`, `/resume`, `/model`, `/effort`, `/mode` et `/agent`, saisis sans valeur, ouvrent un sélecteur : une liste avec une ligne en surbrillance.

- **↑** et **↓** déplacent la sélection, la saisie restreint la liste, **Entrée** choisit, **Esc** quitte.
- Un chiffre choisit toujours quand la liste compte neuf lignes ou moins.
- `hydor resume` sans clé ouvre le même sélecteur de vos sessions.

### Commandes shell avec `!`

Commencez une ligne par `!` et le reste s’exécute comme une commande shell dans le dossier de la session : `!git status`, `!npm test`.

- Le chat cède le terminal pendant l’exécution, si bien que les programmes interactifs fonctionnent (`!vim notes.md`, `!htop`), puis le reprend à la fin.
- L’invite devient jaune tant que la ligne commence par `!`.
- L’agent ne voit ni la commande ni ce qu’elle a affiché ; pour lui montrer quelque chose, dites-le dans un message.
- Cela ne fonctionne qu’avec le Hydor de cet ordinateur.

### Répondre à ce que demande l’agent

Quand l’agent a besoin de votre approbation, la demande s’affiche avec son objet (la commande, la modification d’un fichier, le plan), et ses choix dessous :

- Appuyez sur **y** pour le premier choix qui l’autorise, sur **n** pour la refuser, ou sur le **nombre** de n’importe quel choix (comme « Toujours autoriser »).
- Pour la refuser et dire à l’agent quoi faire à la place, tapez-le et appuyez sur Entrée.

Une question affiche ses choix numérotés :

- Appuyez sur un nombre pour en choisir un (plusieurs, pour une question qui en accepte plusieurs, puis Entrée), ou tapez votre propre réponse et appuyez sur Entrée. Esc l’ignore.
- Un formulaire pose ses champs un par un : tapez chaque réponse et appuyez sur Entrée, ou appuyez sur Entrée pour garder ce qui est affiché.
- Un fichier est demandé par son chemin sur cet ordinateur.

Certaines demandes ont besoin de l’app : une signature, ou une clé pour l’une de vos apps. Le terminal l’indique et donne l’adresse de la session dans l’app.

### Quand le navigateur de l’agent vous attend

Ce qu’attend le navigateur d’un agent s’affiche sous forme de carte dans le chat, après toute approbation qui la précède, avec les mots qu’utilise l’app (voir [Le navigateur des agents](/guide/web#the-browser-agents-use)) :

- « Besoin de vous dans le navigateur : … », pour une connexion, une vérification ou tout ce dont l’agent n’est pas sûr, avec l’adresse de la page dessous.
- « Arrêt avant de payer ou de commander : …. C’est à vous de le faire ».
- « Souhaite ouvrir localhost:3000, sur cette machine ou son réseau ».
- « Souhaite appuyer sur “Envoyer” sur mail.example.com », pour un bouton qui envoie, publie, supprime ou transfère sur un site où le navigateur est connecté (voir [Boutons qui envoient, publient ou suppriment](/guide/web#buttons-that-send-post-or-delete)) ; la carte précise qu’il n’appuie dessus que si vous l’autorisez.
- La question d’une fenêtre contextuelle d’une page : le site s’exprime (ou demande s’il faut quitter), avec son message.

La carte affiche ses touches, et une seule pression y répond :

| La carte concerne | Appuyez sur |
| --- | --- |
| Une adresse ou un bouton | **y** l’autorise (une adresse, pour cette session), **n** ne l’autorise pas. |
| Une connexion, une vérification ou un paiement, que vous seul pouvez faire dans la page | **o** ouvre la page de la session de l’app dans votre navigateur, pour que vous preniez la main là-bas. **d** indique que vous avez terminé, **n** que vous ne pouvez pas (ou pas maintenant, pour un paiement). |
| Une question de fenêtre contextuelle | **y** valide (Quitter, pour « Quitter cette page ? »), **n** annule (Rester). Une alerte n’a que OK. Pour une invite de texte, tapez votre réponse et appuyez sur Entrée, ou appuyez sur **y** pour garder ce qui est affiché, ou sur **n** pour annuler. |

Le terminal ne peut pas afficher la page elle-même : utilisez donc **o** pour prendre la main. Une fois la réponse donnée, la carte se réduit à une ligne : « Fait dans le navigateur », « Ignoré », « Autorisé » ou « Non autorisé ».

### Pendant qu’il travaille

Votre ligne de saisie reste à vous. Ce que fait Entrée avec un message envoyé pendant que l’agent travaille est défini par **Envoi pendant qu’un agent travaille** dans [Paramètres → App → Général](/settings?s=general&find=Sending%20while%20an%20agent%20works) :

- **Rejoindre le tour** (par défaut, comme dans l’app) l’intègre au tour en cours.
- **Attendre qu’il se termine** le met en file d’attente, pour partir à la fin du tour (il s’affiche comme **en file d’attente**).

Quel que soit le réglage, deux commandes tranchent pour un message :

- `/queue <message>` attend toujours la fin du tour.
- `/now <message>` rejoint toujours le tour en cours.

Les deux réglages de l’appareil, **Envoi pendant qu’un agent travaille** et **Suggestions du terminal**, sont propres au chat : définissez-les ici, avec `hydor settings set general.sending-while-an-agent-works wait`, ou demandez à l’agent d’en changer un (voir [Paramètres](#settings)), et le chat suit aussitôt.

### Touches

- **Entrée** envoie. **Alt+Entrée**, **Ctrl+J**, ou un `\` en fin de ligne avant Entrée, ajoute une ligne. Un collage arrive d’un seul bloc, avec ses sauts de ligne.
- **↑** et **↓** parcourent vos messages précédents (les 500 derniers sont gardés) ; dans un message de plusieurs lignes, elles se déplacent d’abord entre ses lignes. Avec le menu ouvert, elles s’y déplacent.
- **←**, **→**, **Début**, **Fin**, **Ctrl+A** et **Ctrl+E** déplacent le curseur ; **Alt+←** et **Alt+→** le déplacent d’un mot à la fois.
- **Ctrl+W** supprime le mot avant le curseur, **Ctrl+U** et **Ctrl+K** le reste de la ligne avant et après celui-ci.
- **Tab** ouvre le menu, et accepte la ligne en surbrillance. **Ctrl+R** cherche dans les messages précédents.
- **Esc** ferme le menu, ou arrête le tour.
- **Ctrl+C** arrête le tour quand il y en a un en cours, efface la ligne quand elle contient du texte, et sinon quitte quand vous appuyez deux fois.
- **Ctrl+D** sur une ligne vide quitte. **Ctrl+L** efface l’écran. **Ctrl+Z** suspend le chat (`fg` le ramène).

`/keys` les liste dans le chat. Quand vous quittez, la session continue : le terminal vous indique comment y revenir.

### Commandes

Saisissez-les dans la ligne de saisie (`/` les liste) :

| Commande | Ce qu’elle fait |
| --- | --- |
| `/help` | Les commandes, les touches, et quelques autres choses (`@`, `!`), en sections : **Commandes**, **Clés**, **Aussi**. |
| `/keys` | Seulement les touches. |
| `/new` (et un message) | Une nouvelle session dans le même dossier. |
| `/sessions` (ou `/resume`) | Choisir une autre session à poursuivre. |
| `/model`, `/effort`, `/mode` | Changer le modèle, l’intensité de sa réflexion, et ce qu’il peut faire sans demander. Sans nom, chacune ouvre un sélecteur. |
| `/agent` | Travailler avec l’un de [vos agents](/guide/agents), à partir du message suivant. |
| `/subagents` | Les sous-agents, y compris ceux en arrière-plan, avec ce que fait chacun (et ce qu’un sous-agent a coûté) ; `/subagents 2` affiche la conversation du deuxième sous-agent. |
| `/tiers`, `/usage`, `/cost` | Quel modèle correspond à chaque niveau, l’utilisation et les limites de vos forfaits, et ce que coûtent cette session et ses sous-agents. |
| `/copy`, `/clear` | Copier la dernière réponse de l’agent dans le presse-papiers (en SSH et dans tmux aussi), et effacer l’écran. |
| `/queue`, `/now` | Envoyer un message pour qu’il attende ou qu’il rejoigne le tour, selon le réglage ([Pendant qu’il travaille](#while-it-works)). |
| `/stop` | Arrêter le tour et les sous-agents en arrière-plan. |
| `/rename`, `/open`, `/quit` | Renommer la session, afficher son adresse dans l’app, quitter. |
| `/hydor <commande>` | Exécuter dans le chat n’importe quelle commande des sections suivantes ([Dans le chat](#inside-the-chat)). |

Toute autre `/commande` est transmise telle quelle à l’agent, pour les commandes et compétences propres au programme.

Les couleurs sont en vraies couleurs quand le terminal le permet. `NO_COLOR` et `--no-color` les désactivent, tout comme un tube (pipe).

## Reprendre une session

- `hydor -c` reprend la dernière session du dossier où vous êtes.
- `hydor resume` ouvre un sélecteur de vos dernières sessions ; `hydor resume 6f1e2a3b` reprend celle-ci.

![Le sélecteur qu’ouvre hydor resume : une liste numérotée de vos dernières sessions, chacune avec son dossier, et une ligne de saisie pour restreindre la liste](images/terminal-resume.webp)

Les derniers tours s’affichent d’abord, chacun avec son travail replié sur une ligne (« 3 commandes exécutées, 4 fichiers lus ») ; `hydor show` affiche tout.

## Choisir comment démarre une session

Ces options s’utilisent avec `hydor`, `hydor run` et `hydor resume` :

| Option | Ce qu’elle définit |
| --- | --- |
| `--agent claude`, `codex`, `custom`, ou le nom d’un [autre programme d’agent](/guide/agents-models) | Quel programme répond. |
| `--model` | Le nom d’un modèle, ou `auto` pour Automatique. |
| `--effort` | L’intensité de la réflexion du modèle. |
| `--mode ask`, `edits`, `plan` ou `full` | Ce que l’agent peut faire sans demander (ou le nom propre au programme pour un mode). |
| `--as Researcher` | Démarrer comme l’un de [vos agents](/guide/agents). |
| `--cwd` | Un dossier ; le dossier où vous êtes si vous l’omettez. |
| `--worktree` | Une branche et un dossier à part. |
| `--cap 2` | Dépenser 2 $ au maximum. |
| `--no-memory`, `--title` | Démarrer sans mémoire ; donner un titre à la session. |

Ce que vous omettez provient de ce que la page de démarrage de l’app a choisi en dernier, puis des valeurs par défaut de l’app.

## Une requête depuis un script

`hydor run "…"` (ou `hydor -p "…"`) démarre une session avec votre message, la suit jusqu’à la fin du travail, affiche la dernière réponse de l’agent, puis se termine. Sans rien après la commande, elle lit le message dans ce qui lui est transmis par un tube : `git diff | hydor run "relis cette modification"`.

Le travail est terminé lorsque :

- Le tour est terminé.
- Aucun sous-agent n’est encore au travail ni ne doit encore sa réponse (y compris les sous-agents propres à Claude Code en arrière-plan, ceux de l’agent ou d’un sous-agent).
- Rien n’attend dans la file d’attente.

Un agent qui termine son tour pour attendre ses sous-agents est réveillé par leurs réponses ou par leur fin, et l’exécution attend aussi ce tour. Une commande laissée en cours d’exécution en arrière-plan, comme un serveur de développement, ne la retient pas. Avec `--timeout` ou Ctrl+C, les sous-agents en arrière-plan sont arrêtés en même temps que le tour.

Lorsque `hydor run` est lancée par un agent dans l’une des sessions de Hydor, la nouvelle session devient le sous-agent Hydor de cette session :

- Elle s’affiche en dessous dans la barre latérale, et elle est archivée et supprimée avec elle.
- Elle travaille avec ses autorisations et dans la limite de son plafond de dépenses.
- Sa première réponse est celle qu’affiche la commande, si bien que l’agent ne la reçoit pas une seconde fois sous forme de message.

```mermaid
flowchart TD
  A[hydor run avec votre message] --> B[La session démarre et la commande la suit]
  B --> C{Qu’est-ce qui y met fin ?}
  C -->|Le travail est terminé| D[Code 0 et la dernière réponse est affichée]
  C -->|Une approbation ou une question| E[Code 3 et la session vous attend]
  C -->|Une erreur ou une limite d’utilisation| F[Code 1]
  C -->|Plus que --timeout| G[Code 124]
  C -->|Ctrl+C| H[Le tour est d’abord arrêté, puis code 130]
```

- Dans un terminal, de courtes lignes sur le côté indiquent ce qui se passe (chaque étape, les sous-agents qui démarrent et qui terminent) ; `-q` les désactive.
- Personne n’est là pour répondre : une approbation ou une question arrête donc l’exécution, indique ce qui a été demandé, et la session vous attend dans l’app ou avec `hydor resume`.
- Ce qu’attend le navigateur de l’agent produit le même effet (une connexion, un paiement, une adresse ou un bouton à autoriser, une question dans une fenêtre contextuelle), et l’exécution l’indique : « Le navigateur de l’agent : veut cliquer sur « Supprimer » sur mail.example.com ».
- Avec `--mode full` (ou `-y`), l’agent ne demande rien.
- `--timeout 300` arrête le tour au bout de 300 secondes.
- `--json` affiche un seul objet à la fin : `key`, `url`, `status`, `reply`, `model`, `costUsd` (avec celui de ses sous-agents), `tokens`, `durationMs`, `turns`, `children` et `error` en cas d’échec. Chaque enfant est un sous-agent Hydor, avec ses `title`, `label`, `tier`, `costUsd` et `status`.
- `--stream-json` affiche une ligne pour chaque changement au moment où il se produit (`item`, `live`, `note`), puis cet objet sur la dernière ligne.

Elle se termine par un code de sortie qu’un script peut vérifier :

| Code | Ce qui s’est passé |
| --- | --- |
| 0 | Terminé |
| 1 | La session a échoué (une erreur, ou la limite d’utilisation de l’abonnement, qu’elle nomme), ou Hydor a refusé |
| 2 | La commande n’a pas été bien utilisée |
| 3 | Une réponse de votre part est nécessaire |
| 124 | Elle a duré plus longtemps que `--timeout` |
| 130 | Vous avez appuyé sur Ctrl+C (le tour a d’abord été arrêté) |

## Tout ce que fait l’app, depuis le terminal

Chaque partie de l’app a sa propre commande, avec des verbes pour ce que fait sa page. Sans verbe, la commande affiche la liste : `hydor projects` équivaut à `hydor projects list`. `hydor help` les montre regroupées comme ci-dessous, et la touche Tab complète les verbes, les options et ce qu’ils prennent en argument.

Leur fonctionnement commun :

| | |
| --- | --- |
| **Désigner les éléments** | Partout où une commande prend un élément (une session, un projet, un agent, une compétence…), donnez son id ou le début de son id, ou bien son nom ou son titre (majuscules ou minuscules, tant qu’un seul correspond). S’il y a plusieurs correspondances, elle en liste jusqu’à cinq. Dans un terminal, omettez le nom et la commande propose une liste où choisir. |
| **Modifier les éléments** | Les champs sont des options (`--description`, `--name`). Un texte long vient de `--file <chemin>`, de ce que vous envoyez par un tube avec `-` ou, dans un terminal sans l’un ni l’autre, de votre éditeur (`$VISUAL`, `$EDITOR`) ouvert sur le texte actuel : l’enregistrer sans le modifier ne change rien. |
| **Retirer les éléments** | La commande demande `Remove “name”? [y/N]`. `-y` (ou `--yes`) répond oui. Sans terminal et sans `-y`, elle refuse plutôt que de deviner. |
| **`--json`** | Affiche ce que renvoie l’API de l’app, tel quel, pour les scripts. |
| **Codes de sortie** | 0 quand c’est fait, 1 quand Hydor a refusé ou échoué (il dit pourquoi), 2 quand la commande a été mal utilisée (il dit quoi taper). |
| **Hydor d’un autre ordinateur** | Chaque commande fonctionne avec `--server` et `--token`. |
| **Seule une page peut le faire** | La commande le dit et donne l’adresse de la page. `hydor open … --browser` l’ouvre. |

### Sessions

| Commande | Ce qu’elle fait |
| --- | --- |
| `hydor sessions` | Vos dernières sessions, chacune avec une marque : ● en cours, ● vous attend, ✓ terminée, ✗ erreur. Ses verbes font ce que fait le menu d’une session (ci-dessous). |
| `hydor inbox` | Ce qui vous attend (approbations, questions, une clé demandée par un agent, une compétence à examiner) : `list`, et `show` pour un élément, avec l’endroit où y répondre. |
| `hydor outbox` | Les appels retenus en attente de votre accord (les outils d’un compte connecté réglés sur Demander d’abord) : `list`, `show` pour l’un d’eux avec ses données d’entrée, `send` (tel quel, ou avec `--set NAME=value` pour modifier un champ) et `drop`. |
| `hydor away` | Ce qui s’est passé depuis votre dernière visite, comme le montre **Pendant votre absence** sur la page de démarrage : ce qui vous attend, les sessions terminées ou en échec, ce qui s’est exécuté tout seul avec son coût, et ce qui s’exécute ensuite aujourd’hui. `hydor away seen` marque tout comme vu. |

![La liste qu’affiche hydor sessions : chaque session avec sa clé, son titre, son programme et son modèle, son dossier et son ancienneté](images/terminal-sessions.webp)

`hydor show 6f1e2a3b` équivaut à `hydor sessions show 6f1e2a3b`, et il en va de même pour `send` et `stop` : les formes courtes restent.

Les verbes de `hydor sessions` :

| Verbe | Ce qu’il fait |
| --- | --- |
| `search` | Trouve des sessions d’après leurs mots. |
| `rename` | Donne un nouveau titre à une session. |
| `archive`, `unarchive` | Rangent une session et la ramènent. Les sessions de sous-agents Hydor d’une session suivent le mouvement, dans les deux sens. |
| `pin`, `unpin` | Épinglent une session en haut de la barre latérale, ou la désépinglent. |
| `read`, `snooze` | Marquent une session comme lue, ou la mettent en veille. |
| `move` | La déplace vers un projet (`hydor sessions move 6f1e thesis`), ou vers `none`. Seul son projet change : elle continue de travailler dans son dossier et quitte son dossier de la barre latérale, et ses sessions de sous-agents la suivent. |
| `fork` | Crée une branche de la session dans une nouvelle session. |
| `goal` | Affiche ou pilote l’objectif d’une session (les options sont plus bas). |
| `share` | Un lien en lecture seule. |
| `changes` | Les fichiers qu’elle a modifiés. |
| `commands` | Les commandes qu’elle a exécutées. |
| `queue` | Les messages en attente, ainsi que `queue clear` et `queue remove`. |
| `show`, `send`, `stop` | Affichent la conversation, envoient un message, arrêtent le tour. |
| `export` | La conversation sous forme de fichier Markdown, `-o -` pour l’afficher, ou `--library` pour un document dans le projet de la session. |
| `delete` | Demande d’abord confirmation, et nomme les sessions de sous-agents supprimées avec la session, s’il y en a. Elles ne peuvent pas être récupérées. |

`hydor sessions goal` sans mots affiche l’objectif : son état, le tour, chaque vérification, ce qu’il a dépensé et son éventuelle question. Avec des mots, il en définit un, et l’agent propose les vérifications. Rien ne démarre avant que vous n’appuyiez sur **Début**, ici ou dans l’app, et chaque appel fait une seule action :

| Option | Ce qu’elle fait |
| --- | --- |
| `--start` | Appuie sur **Début** pour les vérifications. |
| `--answer 1,3` | Répond à sa question par les numéros affichés (`--other "a way of your own"` et `--note` s’y ajoutent). |
| `--wait` | Garde la question en attente. |
| `--more rounds=8,usd=5,minutes=60` | Lui en donne davantage. |
| `--rule "…"` | Ajoute une règle. |
| `--pause`, `--resume`, `--clear` | Pilotent l’objectif. |

```bash
hydor sessions search login          # sessions à propos de login
hydor sessions rename 6f1e "Corriger le bogue de connexion"
hydor sessions move 6f1e thesis        # la placer dans le projet Thèse (none : hors de son projet)
hydor sessions fork 6f1e "essayer plutôt avec un cache"
hydor sessions export 6f1e -o notes.md  # la conversation en Markdown
hydor sessions goal 6f1e "tous les tests passent et la pull request est ouverte"  # définir un objectif : l’agent propose les vérifications
hydor sessions goal 6f1e                  # regarder : état, tour, vérifications, dépenses, sa question
hydor sessions goal 6f1e --start          # appuyer sur Début : les tours commencent
hydor sessions goal 6f1e --answer 1,3    # répondre à sa question : manières 1 et 3, dans cet ordre
hydor sessions goal 6f1e --more rounds=20,usd=10  # lui en donner davantage, même à une limite
hydor inbox
hydor away                           # ce qui s’est passé pendant votre absence
```

### Votre travail

| Commande | Ce qu’elle fait |
| --- | --- |
| `hydor projects` | Vos projets (verbes ci-dessous). |
| `hydor tasks` | Vos [tâches planifiées](/guide/tasks) et les autres travaux qui démarrent tout seuls (verbes et modes de démarrage ci-dessous). |
| `hydor apps` | Vos [apps](/guide/apps) et les apps prêtes à l’emploi : `list`, `show`, `run`, `runs`, `run-show` (une exécution) et `remove`. `run` prend les réponses du formulaire sous la forme `field=value`, ou du JSON avec `--input`, et affiche la réponse et ce qu’elle a coûté. |
| `hydor app` (sans le s) | Crée des apps sous forme de fichiers : `new`, `folder`, `dev`, `try`, `export`, `import`. |
| `hydor files` (aussi `hydor library`) | Ce que les agents ont fait pour vous et ce que vous avez gardé, comme le montrent les **Fichiers** des projets ([pages, images, vidéos et sites](/guide/library)). |
| `hydor experiments` | Les exécutions d’entraînement et d’évaluation : `list` (sans celles archivées, sauf avec `--archived`), `show` et `stop`. Démarrer une exécution revient aux agents et à la page. |

Les verbes de `hydor projects` :

| Verbe | Ce qu’il fait |
| --- | --- |
| `list`, `show`, `new`, `rename`, `remove` | Consulter, créer, renommer et retirer un projet. |
| `edit` | Modifie sa description, ses consignes, l’agent avec lequel il démarre et ses dossiers. |
| `sessions` | Ses sessions. |
| `files` | Les documents qu’il lit : `files add` et `files remove`. |

Les verbes de `hydor tasks` : `list`, `show`, `new`, `edit`, `pause`, `resume`, `run` (tout de suite, même en pause), `runs` (les dernières exécutions, `--reply` pour la dernière réponse) et `remove`. `new` dit quand la tâche s’exécute :

| Option | Quand la tâche démarre |
| --- | --- |
| `--every 2h` | De façon répétée. |
| `--at 09:00 --days weekdays` | À une heure, aux jours que vous indiquez. |
| `--cron`, `--once` | Selon une ligne cron, ou une seule fois. |
| `--webhook` | Quand quelque chose appelle son adresse. |
| `--watch-feed`, `--watch-page`, `--watch-folder` | Quand un flux, une page ou un dossier change. |
| `--watch-account` avec `--tool` | Pour les nouveaux éléments d’une app connectée. |
| `--before 30m` | Un certain temps avant chaque événement d’un calendrier. |

Surveiller une commande ou une adresse JSON se fait sur la page. Les actualisations d’une carte de tableau de bord sont listées comme celles du tableau de bord (« Shop · Sales by day: refresh ») : `pause`, `resume` et `run` fonctionnent sur elles, et `show` indique où les modifier, dans le tableau de bord.

Les verbes de `hydor files` :

| Verbe | Ce qu’il fait |
| --- | --- |
| `list` | Ce qui existe (`--kind`, `--project`). |
| `search`, `show` | Trouvent un élément ; affichent le texte d’un document, les cartes d’un tableau de bord, ou ce qu’est l’élément. |
| `export` | L’enregistre en `--to pdf`, `docx`, `pptx`…, avec `-o file`. |
| `open` | L’adresse de son éditeur. |
| `remove` | Le retire. |
| `refreshes` | Ce qui s’actualise dans vos tableaux de bord, quand, et ce que cela coûte. |
| `refresh` | Actualise maintenant une carte d’un tableau de bord, ou toutes. |

```bash
hydor projects new Thesis
hydor projects edit thesis --file guidelines.md
hydor tasks new --at 09:00 --days weekdays "Résume mes e-mails non lus"
hydor apps run trip-planner destination=Lisbonne days=5
hydor files export "Q3 report" --to pdf -o q3.pdf
```

### Agents et modèles

| Commande | Ce qu’elle fait |
| --- | --- |
| `hydor models` | Les modèles que propose chaque programme (ceux de Grok Build et d’Antigravity CLI une fois configurés). |
| `hydor tiers` | Quel modèle correspond à chaque [niveau](/guide/agents-models#tiers-a-model-for-each-kind-of-job) (ci-dessous). |
| `hydor usage` | L’utilisation et les limites de chaque compte, et leur réinitialisation. Celle d’Antigravity CLI est lue quand vous l’exécutez dans un terminal ; un script obtient la dernière lecture. |
| `hydor agents` | [Vos agents](/guide/agents) : `list`, `show`, `new`, `edit`, `results`, `export`, `install` et `remove` (les agents intégrés peuvent être copiés, pas modifiés). |
| `hydor accounts` | Les comptes de Claude Code, de Codex et de Grok Build (et celui d’Antigravity CLI), celui du programme et ceux que vous avez ajoutés, tous sur un pied d’égalité (ci-dessous). |

`hydor tiers set claude best opus --effort high` définit le modèle d’un niveau, et `hydor tiers reset` les remet comme avant. `hydor tiers team off` et `hydor tiers hard off` désactivent **Diriger avec des sous-agents** et **Max pour les problèmes difficiles**, et `on` les réactive.

**Agents** : l’endroit où vont les résultats d’un agent se règle avec `--results-to` sur `new` et `edit`, une fois par destination :

| Valeur | Où vont les résultats |
| --- | --- |
| `library` | La même page, mise à jour. |
| `library:new` | Une nouvelle page à chaque fois. |
| `sheet` | Une ligne dans une feuille de calcul qui lui est propre. |
| `sheet:<spreadsheet>#<tab>` | Une ligne dans cette feuille de calcul et cet onglet. |
| `email:<addresses>` | Un e-mail. |
| `notify` | Une notification. |
| `file:<path>` | Un fichier. |
| `webhook:<url>` | Une adresse web. |
| `none` | Nulle part. |

- Ses champs de sortie se règlent sur sa page (`hydor open agents`). `results` liste ce qu’il a rendu, une ligne par résultat.
- `export` l’enregistre dans un fichier `.hydor-agent` (`-o` pour le nommer) et dit ce qui a été laissé de côté.
- `install <file>` indique ce qu’apporte et exige un fichier, puis demande confirmation, et l’installe à côté de vos agents du même nom, sauf avec `--replace`. `--schedules` ajoute les planifications qu’il suggère, en pause. Voir [Partager un agent sous forme de fichier](/guide/agents#share-an-agent-as-a-file).

**Comptes** :

| Verbe | Ce qu’il fait |
| --- | --- |
| `list` | Les comptes. |
| `show` | Un compte : qui est connecté et l’offre, si les nouvelles sessions démarrent avec lui, son utilisation et ses limites, si une clé d’API est enregistrée (jamais la clé elle-même), et si une session bascule à une limite. |
| `add <program> <name>` | Un autre compte, connecté aussitôt. |
| `sign-in`, `sign-out`, `remove` | Connectent un compte, le déconnectent, ou le retirent. |
| `use <account>` | Choisit le compte sur lequel démarrent les nouvelles sessions. `use claude` choisit celui de Claude Code, et `use automatic [program]` laisse Hydor choisir de nouveau, celui qui a le plus d’utilisation restante. Les sessions que vous démarrez dans le terminal suivent ce choix. |

La clé d’API pour le crédit d’API et les bascules à une limite d’utilisation sont des paramètres (`accounts.*`).

```bash
hydor agents new Bookkeeper --tools read,edit --tier standard
hydor agents edit bookkeeper --results-to sheet --results-to email:sam@example.com
hydor agents export bookkeeper -o ~/Desktop/bookkeeper.hydor-agent
hydor agents install bookkeeper.hydor-agent --schedules
hydor tiers set claude best opus --effort high
hydor accounts add claude Work
hydor accounts use work
hydor accounts use automatic
```

### Ce que les agents savent et utilisent

| Commande | Ce qu’elle fait |
| --- | --- |
| `hydor memory` | Ce que les agents retiennent sur vous : `list`, `search`, `show`, `add`, `edit`, `forget` (récupérable pendant 30 jours) et `restore`, ainsi que `profile` et `profile edit` pour ce que chaque agent lit en premier. `--scope`, `--project` et `--session` précisent à qui appartiennent les notes. |
| `hydor guidelines` | `show` et `edit` ce que suivent tous les agents : pour toutes les sessions, pour un projet (`--project`) ou pour une session (`--session`). |
| `hydor skills` | Les compétences qu’utilisent les agents : `list`, `show`, `on`, `off`, `add` (depuis un `SKILL.md` ou un dossier) et `remove`. `--agent claude` ou `--agent codex` concerne les compétences propres à ces programmes. |
| `hydor plugins` | Les modules complémentaires avec compétences et outils : `list`, `show`, `on`, `off`, `add` (intégré, une adresse Git, un .zip ou un dossier) et `remove`. Créer votre propre plugin se fait sur sa page (`hydor open plugins`). |
| `hydor mcp` | Les serveurs d’outils (MCP) pour Claude Code et Codex : `list`, `show`, `status` (démarre chacun et dit lesquels fonctionnent), `add`, `edit` et `remove`. `show` donne le programme d’un serveur, sa portée, sa commande ou son adresse, les noms de ses variables d’environnement et de ses en-têtes avec leurs valeurs masquées, s’il est activé ou désactivé, et, avec `--tools`, combien d’outils il a. |
| `hydor connections` | Les [apps connectées](/guide/connections) (Notion, GitHub, Gmail…) : `list`, `show`, `services` (ce qui peut être connecté), `connect <service>` et `disconnect`. `connect` prend une clé saisie sans affichage, ou une connexion dans votre navigateur que la commande attend. Les outils activés d’une connexion se règlent sur sa page. |
| `hydor keys` | Le [coffre](/guide/connections) : `list` le nom de vos clés et où chacune peut aller, `set <NAME>` et `remove <NAME>`. |

La valeur d’une clé se demande en saisie masquée, ou se lit depuis ce que vous envoyez par un tube ; elle n’est jamais tapée en option (votre shell la garderait) et jamais affichée.

```bash
hydor memory add Je préfère les réponses courtes
hydor memory forget 42
hydor skills off research
hydor mcp add github --env GITHUB_TOKEN -- npx -y gh-mcp
hydor keys set GITHUB_TOKEN --domain github.com
hydor guidelines edit --project thesis
hydor connections connect notion --browser
```

### Paramètres

`hydor settings` donne accès à chaque option des [Paramètres](/settings), dans ses trois groupes (**App**, **Agents**, **Capacités**) et leurs sections. Chaque option a un id, comme `general.resume-after-usage-limits` : sa section, puis ses mots. Vous pouvez la désigner par cet id, par sa section et le début de ses mots (`general.resume`), ou par ses mots seuls quand un seul correspond ; Tab les complète.

Dans un terminal, `hydor settings` seul ouvre un navigateur : choisissez une section, puis une option.

![Le navigateur de paramètres qu’ouvre hydor settings, dans la section App → Général : chaque option avec sa valeur, et les touches en bas](images/terminal-settings.webp)

- **↑** et **↓** et la saisie permettent de les trouver.
- **Entrée** ouvre une section ou modifie une option : un interrupteur bascule, un choix propose ses valeurs, un nombre ou un texte se saisit, un bouton demande d’abord confirmation.
- **Esc** revient en arrière.

Avec un tube, il liste toutes les options. Pour les scripts et les changements rapides :

| Commande | Ce qu’elle fait |
| --- | --- |
| `hydor settings list [section]` | Chaque option avec sa valeur, ou celles d’une section. |
| `hydor settings get <option>` | La valeur d’une option et ce qu’elle accepte. |
| `hydor settings set <option> <value>` | La modifie : un interrupteur prend `on` ou `off`, un choix l’une de ses valeurs, un nombre un entier, une liste ses éléments séparés par des virgules (`none` la vide). Une clé ou un jeton se demande en saisie masquée, ou se lit depuis ce que vous envoyez par un tube. Un texte long vient de `--file` ou de votre éditeur. |
| `hydor settings run <option>` | Appuie sur un bouton de la page (**Envoyer un test**, **Vérifier maintenant**…), après confirmation quand cela supprime ou télécharge quelque chose. |
| `hydor settings open [section]` | L’adresse d’une section ou d’une option dans l’app. |

```bash
hydor settings list memory
hydor settings get general.resume-after-usage-limits
hydor settings set general.resume-after-usage-limits on
hydor settings set search.providers duckduckgo,naget
hydor settings run notifications.send-a-test
```

Ce que l’app garde dans chaque navigateur (le thème, la langue, le son des notifications) ne peut pas être modifié d’ici : une telle option le dit et donne l’adresse de la page. Une option que seule la page peut modifier fait de même. Les deux paramètres d’appareil propres à un terminal, **Envoi pendant qu’un agent travaille** et **Suggestions du terminal**, relèvent du chat lui-même, et `hydor settings set` les modifie.

### Trouver, se guider, ouvrir et api

| Commande | Ce qu’elle fait |
| --- | --- |
| `hydor find rate limit` | Cherche tout ce que cherche la zone de recherche (**Ctrl+K**) : pages, paramètres et leurs options, sessions, mémoire, compétences… `--in settings` ne cherche que là, `--urls` affiche l’adresse de chaque résultat en dessous, et `--open 2` ouvre le deuxième dans votre navigateur. |
| `hydor guide` | Liste les sujets du guide. `hydor guide projects` en lit un dans le terminal, et `hydor guide projects "what a project is"` une de ses sections. `--sections` liste les sections d’un sujet. |
| `hydor open` | Affiche l’adresse de l’app. `hydor open published`, `hydor open settings memory`, `hydor open project thesis`, `hydor open guide projects` ou `hydor open 6f1e2a3b` (une session) affichent celle de cette page. `--browser` l’ouvre aussi dans votre navigateur. |
| `hydor api GET /api/projects` | Appelle n’importe quel point d’accès de l’API de l’app et affiche son JSON (`hydor api POST /api/projects -d '{"name":"Thesis"}'` ; le corps peut venir de `@file` ou de `-`). Les points d’accès sont dans le [sujet API](/guide/api). |

`hydor open` est le moyen d’atteindre ce que seule une page permet : les éditeurs de diapositives, de feuilles de calcul, d’images et de diagrammes, une signature, les couleurs d’un thème, la connexion à un service.

### Dans le chat

`/hydor <command>` exécute n’importe quelle commande ci-dessus sans quitter la conversation : `/hydor sessions`, `/hydor memory search docker`, `/hydor settings get general.resume-after-usage-limits`. Elle figure dans le menu `/` et dans la partie **Aussi** de `/help`.

- Après `/hydor `, son menu liste les domaines, puis leurs verbes, puis ce que chacun prend en argument (vos projets, sessions, paramètres, dossiers… comme Tab les complète dans un shell) et ses options quand vous tapez un `-`.
- Ce que la commande affiche apparaît au-dessus de la ligne de saisie, et un mauvais usage ou une réponse que Hydor refuse s’affiche en rouge ; le chat continue.
- La commande pose ses questions comme dans un shell, mais dans le chat :
  - Une question (une suppression) ouvre un sélecteur dont la première ligne est **Non**.
  - Une clé ou un jeton se saisit sur la ligne de saisie, affiché sous forme de points et jamais gardé dans votre historique.
  - Un éditeur dont elle a besoin reçoit le terminal, comme avec `!`.
- Il n’y a pas d’entrée par tube dans le chat : donnez donc un texte long avec `--file <chemin>` (ou omettez-le pour l’écrire dans l’éditeur).
- Une commande qui a sa propre commande slash (`models` a `/model`, `tiers` a `/tiers`, `usage` a `/usage`) ou qui est faite pour un shell (`run`, `serve`) le dit, et indique laquelle utiliser.

## Prendre soin de ce Hydor

- `hydor status` indique si Hydor fonctionne, sa version et son adresse, où se trouvent ses données, s’il s’exécute comme un service, et quelles sessions travaillent ou ont besoin de vous (avec les mêmes marques que `hydor sessions`).
- `hydor serve` exécute Hydor ici, au premier plan, jusqu’à Ctrl+C.
- `hydor service install` le garde en marche comme service en arrière-plan, `hydor update` récupère le dernier code, le compile et redémarre, et `hydor set-password`, `hydor setup-token` et `hydor access-token` font ce que leur nom indique. Dans l’app Mac, `hydor update`, `hydor service install` et `hydor serve` indiquent que l’app s’en charge elle-même.
- `hydor open` affiche l’adresse de l’app ; `--browser` l’ouvre.
- `hydor machines phone` indique si Tailscale est installé et connecté ici, ainsi que l’adresse à laquelle l’app est servie sur votre tailnet, avec un QR code à scanner avec l’appareil photo de votre téléphone.
  - `hydor machines phone serve` publie l’app sur vos propres appareils (`--port 8443` lorsqu’autre chose occupe l’adresse habituelle) et `hydor machines phone stop` la retire, comme le fait [Paramètres → App → Utiliser sur votre téléphone](/settings?s=phone).

## Utiliser le Hydor d’un autre ordinateur

Créez un jeton d’accès sur cet ordinateur (dans ses [Paramètres → App → Machines](/settings?s=machines&find=Access%20from%20other%20machines) → **Nouveau jeton**, ou avec `hydor access-token "my laptop"` là-bas), puis désignez-le par son adresse :

```bash
hydor --server https://hydor.example.com --token acm_… sessions
```

ou définissez une fois pour toutes `HYDOR_URL` et `HYDOR_TOKEN`.

- Les dossiers sont ceux de cet ordinateur : une session démarre dans son dossier par défaut, sauf si vous donnez `--cwd` avec un dossier qui s’y trouve (une adresse sur cet ordinateur lui-même, comme `http://localhost:8790`, conserve le dossier dans lequel vous êtes).
- Les commandes `!` ne fonctionnent qu’avec le Hydor de cet ordinateur.
- Sur cet ordinateur, la commande crée un jeton qui lui est propre la première fois, que les [Paramètres → App → Machines](/settings?s=machines&find=Access%20from%20other%20machines) listent sous le nom « This computer's command line ».

Pour que ce Hydor affiche les sessions et les pages d’un autre ordinateur, ajoutez-le comme machine :

- `hydor machines` liste les machines que ce Hydor utilise et indique si elles répondent.
- `hydor machines add Lab --url https://lab.example.com` en ajoute une. Donnez `--ssh <host>` au lieu de `--url` pour l’atteindre par SSH ; son jeton d’accès se saisit sans s’afficher, ou provient de `--file -`.
- `hydor machines remove lab` cesse de l’utiliser.

## Couleurs et redirections

Les couleurs sont activées dans un terminal (en couleurs vraies lorsqu’il les gère) et désactivées lorsque la sortie va dans un fichier ou un autre programme, ainsi qu’avec `NO_COLOR` défini ou `--no-color` ; `FORCE_COLOR` les active.

- Lorsque ce que vous saisissez est redirigé en entrée (`echo "…" | hydor`), la commande fonctionne comme `hydor run`.
- Lorsque seule la sortie est redirigée, la conversation s’affiche sans couleurs ni lignes qui changent, et chaque ligne que vous saisissez est envoyée.
- Les listes comme `hydor sessions` affichent alors les mêmes colonnes, sans couleurs et sans couper ce qui est long, afin que les scripts puissent les lire.
- Sur un terminal étroit, une liste omet des colonnes entières (d’abord une description, puis d’autres comme une adresse ou une ancienneté) plutôt que de tronquer les noms et les titres.

Là où les symboles ne peuvent pas s’afficher (la console Linux, une locale qui n’est pas en UTF-8 et l’ancienne console Windows), la commande dessine avec des caractères simples : `+-|` pour le cadre, `>` pour l’invite, `*`, `+` et `x` pour les marques, et HYDOR pour le logo.

Les longs chemins sont raccourcis dans le cadre d’accueil tandis que la branche Git reste visible ; le cadre tient aussi avec les caractères ASCII simples.

- `HYDOR_ASCII=1` l’active partout et `HYDOR_ASCII=0` le désactive.
- Ce qui va dans un fichier ou un autre programme conserve ses symboles, sauf si `HYDOR_ASCII=1` est défini.

Les commandes des agents et du terminal n’héritent pas de `DATA_DIR`, `HYDOR_APPS_DIR`, `HOST` ni `PORT` du serveur. Les commandes du projet ne reçoivent donc ni son dossier de données ni son adresse d’écoute. Les emplacements de vos profils restent disponibles ; `HYDOR_DATA_DIR` et `HYDOR_SERVER_PORT` dirigent toujours `hydor` vers le backend de votre session.

## Demander à un agent

- "Pourquoi ma commande de projet n’hérite-t-elle pas de PORT ou DATA_DIR du serveur ?"

- « Comment parler à un agent depuis mon terminal ? »
- « Active la complétion par Tab de la commande hydor dans mon shell. »
- « Donne-moi un script qui lance une relecture de mes modifications indexées avec hydor run et fait échouer le commit s’il trouve un bug. »
- « Que signifie le code de sortie 3 de hydor run ? »
- « Le navigateur de l’agent veut appuyer sur Envoyer sur un site : sur quoi dois-je appuyer dans le terminal ? »
- « Mon hydor run s’est arrêté parce que le navigateur de l’agent attendait une connexion : comment continuer ? »
- « Configure la commande hydor de mon portable pour qu’elle utilise le Hydor de cet ordinateur. »
- « Quelle commande hydor liste mes tâches planifiées, et comment en désactiver une depuis le terminal ? »
- « Quelle commande hydor enregistre la conversation d’une session dans un fichier Markdown ? »
- « Fais attendre le terminal la fin d’un tour avant d’envoyer mon message. »
- « Désactive les suggestions grises dans le terminal. »
