# Plugins

Un plugin apporte aux agents tout ce dont ils ont besoin pour un type de travail, en une seule fois : des compétences, des outils, quelques lignes d’instructions, des fichiers qui lui sont propres, et tout ce qu’il faut installer. Chaque agent que l’app démarre reçoit les plugins que vous activez : Claude Code, Codex, Custom et les autres, sans distinction.

Cette rubrique présente les plugins fournis avec l’app, l’ajout d’autres plugins depuis un lien, un fichier ou un dossier, la création et le partage de vos propres plugins, ainsi que les plugins propres à Claude Code et à Codex.

![Paramètres → Plugins : vos plugins, et ceux qui sont fournis avec l’app](images/plugins.webp)

## Ce qu’est un plugin

Un plugin est un dossier qui peut contenir :

- **Compétences** : des méthodes écrites que les agents chargent quand une tâche l’exige. Elles rejoignent la [bibliothèque de compétences](/guide/skills) tant que le plugin est activé.
- **Outils** : des serveurs d’outils (serveurs MCP) qui donnent de nouvelles capacités aux agents, comme lire le texte dans des images ou interroger une base de données. Un serveur s’exécute sur cet ordinateur, ou bien c’est un service accessible à une adresse.
- **Instructions** : quelques lignes ajoutées aux instructions propres à chaque agent tant que le plugin est activé.
- **Des fichiers qui lui sont propres** : données, modèles, images ou scripts utilisés par ses compétences et ses outils.
- **Ce dont il a besoin** : d’autres plugins, des paquets Python ou Node, des programmes installés sur cet ordinateur, des fichiers à télécharger et des clés de votre coffre.

Les plugins utilisent le format ouvert Agent Plugins, que d’autres outils (VS Code, Cursor, Codex, OpenHands…) lisent aussi. Les plugins conçus pour Claude Code peuvent aussi être ajoutés ici : leurs compétences et leurs outils sont accessibles à tous les agents.

## Ouvrir la page Plugins

Allez dans **Paramètres → Agents → Plugins** ([l’ouvrir](/settings?s=plugins)). Sur un téléphone, ouvrez les Paramètres, puis touchez **Plugins** sous Agents.

![Le menu Ajouter de la page Plugins : Créer un plugin, En créer un avec un agent, Depuis un lien, Depuis un fichier .zip et Depuis un dossier](images/plugins-add.webp)

En haut, trois onglets :

- **Tous les agents** : les plugins de cette app, pour tous les agents.
- **Claude Code** et **Codex** : les plugins propres à chaque agent (voir [Les plugins propres à Claude Code et à Codex](#claude-codes-and-codexs-own-plugins)).

Sous **Tous les agents** :

- Une zone de recherche, et le bouton **Ajouter** à côté du titre de la section, avec **Créer un plugin**, **En créer un avec un agent**, **Depuis un lien**, **Depuis un fichier .zip** et **Depuis un dossier**.
- Pendant qu’un plugin est ajouté ou configuré, ses étapes, au fur et à mesure.
- **Vos plugins** : ceux que vous avez ajoutés, chacun avec son interrupteur et un menu **⋯** (**Détails**, et **Le modifier** pour un plugin que vous avez créé ou que vous utilisez depuis un dossier).
  - Le (i) à côté du titre indique que ces plugins fonctionnent avec tous les agents.
  - Un plugin que vous avez créé affiche **Les vôtres** ; un plugin ajouté depuis un lien, un fichier ou le dossier de quelqu’un affiche **Ajoutés par vous**.
- **Fournis avec l’app** : les plugins intégrés pas encore ajoutés, chacun avec **Ajouter**.

Chaque plugin affiche son nom et sa version, son utilité, ce qu’il apporte (« 1 compétence · 1 serveur d’outils ») et tout ce qui l’empêche de fonctionner pleinement : échec de la configuration, programme requis manquant, clé non enregistrée. Cliquez sur le nom d’un plugin (ou sur **⋯ → Détails**) pour l’ouvrir.

Vous pouvez aussi trouver des plugins depuis la zone de recherche (Ctrl+K, ⌘K sur un Mac) : ils apparaissent sous **Plugins**.

## Ajouter un plugin fourni avec l’app

1. Sous **Fournis avec l’app**, cliquez sur **Ajouter** sur sa ligne, ou ouvrez-le et cliquez sur **Ajouter**.
2. Ses étapes s’affichent en haut de la page : l’ajout, puis la configuration (ses paquets et ses téléchargements). Il est activé dès qu’il est prêt.

Un plugin qui a besoin d’autres plugins les emmène avec lui : ils sont ajoutés en premier, et la page du plugin indique lesquels avant l’ajout.

## Les plugins fournis avec l’app

| Plugin | Ce qu’il fait | Ce dont il a besoin ou ce qu’il configure |
| --- | --- | --- |
| **Audio et vidéo** | Convertit, découpe, assemble, compresse et inspecte l’audio et la vidéo, extrait le son, uniformise le volume d’un podcast, raccourcit les longues pauses, coupe un enregistrement à partir d’une liste des parties à garder, crée des clips verticaux, des GIF et des miniatures, ajoute des sous-titres et télécharge les médias auxquels vous avez droit. | ffmpeg sur cet ordinateur (sa page explique comment l’obtenir). Il installe yt-dlp dans son propre environnement. |
| **Livres numériques** | Lit les informations, la table des matières et le texte d’un EPUB, crée un EPUB valide avec une couverture et une table des matières à partir d’un manuscrit en Markdown ou en HTML, et le vérifie ou le répare avant son envoi vers Kindle, Apple Books ou Kobo. | Il installe les paquets Python dont il a besoin dans son propre environnement. Avec EPUBCheck sur cet ordinateur, il exécute aussi la vérification utilisée par les boutiques, et avec pandoc il accepte aussi les fichiers Word. |
| **Game development** | Vérifie, teste et compile des projets de jeu locaux. Exporte des planches de sprites avec Aseprite et des cartes avec Tiled. | Python 3.9 ou ultérieur. Pour exécuter les outils natifs, il faut Linux ou macOS et la commande correspondant à l’outil utilisé. |
| **Documentation de bibliothèques** | La documentation à jour et des exemples de code pour les bibliothèques et les frameworks de programmation, grâce au service de Context7, pour que les agents écrivent du code adapté à la version que vous utilisez. | Rien n’est installé ; les questions sont envoyées à Context7. |
| **Enregistrements de réunions** | Transforme l’enregistrement d’une réunion, d’un appel ou d’un entretien en notes : un résumé, les décisions, les actions avec leurs responsables et leurs dates, les questions ouvertes et un e-mail de suivi, chacun avec l’heure à laquelle cela a été dit. | Il emmène **Reconnaissance vocale** avec lui. |
| **Python pour les données** | Un Python à part avec pandas, NumPy, SciPy, Matplotlib, openpyxl et PyArrow, pour analyser des tableaux et créer des graphiques sans rien installer dans votre propre Python. | Son propre environnement Python. |
| **Reconnaissance vocale** | Transforme des enregistrements, des notes vocales et des vidéos en texte et en sous-titres sur cet ordinateur, avec Whisper, dans une centaine de langues. | Il emmène **Audio et vidéo** avec lui ; ses modèles se téléchargent une fois, à la première utilisation de chacun. Voir plus bas pour la carte graphique. |
| **Bases de données SQLite** | Des outils pour explorer les bases de données SQLite, les interroger en toute sécurité, les modifier en une seule fois et transférer des données depuis et vers des fichiers CSV. | Uniquement Python 3. |
| **Texte à partir d’images** | Lit le texte des images, des photos de documents, des captures d’écran, des tickets de caisse et des PDF numérisés, sur cet ordinateur. | Voir plus bas pour la carte graphique. |

Le plugin **Game development** est activé par défaut. Ses compétences sont automatiquement à la disposition des agents. Au démarrage de l’agent, Hydor charge les outils MCP du plugin si vous avez demandé à l’agent de créer un jeu ou si Hydor reconnaît le projet en cours comme un projet de jeu. Si vous désactivez ou supprimez le plugin dans **Plugins**, Hydor conserve votre choix. La connexion à un éditeur ou à un service payant est une étape distincte et facultative.

**Reconnaissance vocale** et **Texte à partir d’images** utilisent la carte graphique quand il y en a une, et le processeur sinon :

- **Reconnaissance vocale** : avec une carte graphique NVIDIA, sa configuration ajoute les bibliothèques CUDA de NVIDIA (environ 1,3 Go). Un Mac transcrit avec son processeur : ce Whisper ne prend pas en charge le GPU d’Apple.
- **Texte à partir d’images** : avec une carte NVIDIA, sa configuration ajoute la version GPU d’ONNX Runtime avec les bibliothèques CUDA de NVIDIA (environ 2 Go), ou bien il utilise la carte d’un Mac via Core ML.
- Les deux fonctionnent aussi sur le processeur quand la carte échoue, en indiquant pourquoi.

## Ouvrir un plugin

Cliquez sur un plugin. Sa fenêtre affiche :

![La fenêtre d’un plugin : son origine, son utilité, ce qu’il apporte aux agents et ce dont il a besoin](images/plugins-window.webp)

- son origine (**Fourni avec l’app**, un lien, un fichier, **Créé ici** ou un dossier), son auteur, sa licence et son site web ;
- son interrupteur, une fois ajouté : **Activé pour tous les agents** ou **Désactivé** ;
- son utilité ;
- **Ce qu’il apporte aux agents** : ses compétences (avec le moment où chacune est utilisée), ses serveurs d’outils (ce que chacun exécute, ou où il se trouve) et ses instructions ; et quels agents le reçoivent ;
- **Ce dont il a besoin**, chaque élément avec une coche ou une croix : d’autres plugins, des paquets Python et Node, des fichiers à télécharger, des programmes sur cet ordinateur (avec la façon d’obtenir celui qui manque) et des clés (avec **L’ajouter** pour une clé pas encore enregistrée) ;
- ses propres fichiers, les problèmes éventuels dans son dossier, et **À propos** : sa propre description ;
- pour un plugin que vous avez ajouté, son dossier et son dossier de données.

Un plugin que vous avez ajouté dispose d’un menu **⋯** en bas :

- **Le modifier**, pour les plugins que vous avez créés ou que vous utilisez depuis un dossier.
- **Obtenir la dernière version**, pour un plugin venant d’un lien.
- **Le configurer à nouveau**.
- **Empaqueter dans un .zip**.
- **Afficher son dossier**, **Afficher dans le Finder**, **Afficher dans l’Explorateur de fichiers** ou **Afficher dans le dossier** (dans l’app de bureau ; voir [Travailler avec des fichiers et des dossiers](/guide/files-git#work-with-files-and-folders)).
- **Retirer**.

## Ce dont un plugin a besoin, et sa configuration

Quand un plugin a besoin de paquets ou de téléchargements, son ajout les configure dans un dossier de données qui lui est propre, jamais pour tout l’ordinateur :

- Les **paquets Python** vont dans un environnement Python à part (créé avec uv quand cet ordinateur l’a, sinon avec les outils de Python). Sur un ordinateur doté d’un GPU NVIDIA, un plugin peut ajouter les paquets nécessaires pour s’y exécuter, comme les bibliothèques CUDA de NVIDIA ; si leur installation échoue, il fonctionne sur le processeur.
- Les **paquets Node** vont dans un dossier à part, installés sans exécuter leurs scripts d’installation.
- Les **fichiers** sont téléchargés dans son dossier de données et vérifiés d’après leur empreinte quand le plugin en fournit une.

Les agents savent où se trouvent son Python, ses paquets et ses fichiers, et ses serveurs d’outils les trouvent en premier. Les outils d’un plugin n’atteignent les agents qu’une fois sa configuration terminée.

```mermaid
flowchart TD
  A[Vous ajoutez le plugin] --> B[Les plugins dont il a besoin sont ajoutés en premier]
  B --> C[Ses paquets et ses téléchargements sont configurés dans son propre dossier de données]
  C -- cela a fonctionné --> D[Activé : ses compétences et ses outils parviennent aux agents]
  C -- cela a échoué --> E[La ligne l’indique et la fenêtre propose Réessayer]
  E --> C
  D -- l’app ou le plugin modifie ce dont il a besoin --> F[Configuré à nouveau]
  F --> C
```

Si la configuration échoue, la ligne du plugin l’indique. Sa fenêtre en donne la raison, avec **Réessayer**, et **Afficher ce qui a été imprimé** montre la sortie complète.

Quand les besoins d’un plugin changent (mise à jour de l’app ou du plugin), il est configuré à nouveau : automatiquement pour les plugins intégrés, et pour les autres quand vous cliquez sur **Le configurer à nouveau**.

Les programmes dont il a besoin (comme ffmpeg) ne sont pas installés à votre place : un programme manquant s’affiche avec la façon de l’obtenir. Une clé dont il a besoin provient de votre coffre, d’après son nom : ajoutez-la dans [Apps → Apps connectées → Clés](/apps/connected?tab=keys). Ses serveurs d’outils reçoivent la clé ; les agents ne la voient jamais.

## Activer ou désactiver un plugin

Utilisez l’interrupteur sur sa ligne ou dans sa fenêtre. Désactivé, il cesse de fournir ses compétences, ses outils et ses instructions aux agents à partir de leur prochaine session ; il reste ajouté, avec sa configuration, pour être réactivé plus tard.

- Désactiver un plugin dont d’autres ont besoin les désactive aussi : l’app demande d’abord confirmation et les nomme.
- Activer un plugin active les plugins dont il a besoin.

## Ajouter un plugin depuis un lien, un fichier ou un dossier

Les plugins venant d’ailleurs arrivent par le menu **Ajouter**. Vous examinez ce qu’un plugin apporte et ce dont il a besoin avant que quoi que ce soit soit installé.

![La boîte de dialogue Ajouter un plugin sur l’onglet Depuis un lien, avec un dépôt saisi et le champ pour une branche ou un dossier](images/plugins-link.webp)

1. Cliquez sur **Ajouter**, puis sur **Depuis un lien**, **Depuis un fichier .zip** ou **Depuis un dossier**.
2. Indiquez-le :
   - **Depuis un lien** : un dépôt Git contenant un plugin, sous la forme propriétaire/dépôt (pour GitHub) ou son adresse, ou un lien vers le dossier du plugin sur GitHub. **Une branche, ou un dossier dans le dépôt…** accepte une branche ou une étiquette, et un dossier.
   - **Depuis un fichier .zip** : un plugin empaqueté dans un .zip, ici ou ailleurs. Choisissez-le ou déposez-le sur la zone.
   - **Depuis un dossier** : un dossier sur cet ordinateur. Le plugin est utilisé là où il se trouve : les modifications faites dans son dossier parviennent aux nouvelles sessions, ce qui convient à un plugin en cours de création.
3. Cliquez sur **Le consulter**. Vous voyez ce que le plugin apporte aux agents et ce dont il a besoin, quels plugins intégrés il emmène avec lui, et ceux dont il a besoin que l’app n’a pas (il ne peut alors pas être ajouté tant que vous ne les avez pas ajoutés).
4. Cliquez sur **Ajouter** (ou sur **La remplacer**, quand un plugin du même nom existe déjà ; ses données restent).

Ses étapes s’affichent pendant sa configuration. Un plugin portant le nom d’un plugin intégré ne peut pas être ajouté : renommez-le dans son plugin.json.

## Créer votre propre plugin

Votre propre plugin se crée dans l’app, en quelques onglets, sans fichiers à écrire à la main.

![L’éditeur d’un plugin créé ici, sur l’onglet Compétences : une compétence, et les boutons Rédiger une compétence et Copier l’une des vôtres](images/plugins-make.webp)

1. Cliquez sur **Ajouter**, puis sur **Créer un plugin**.
2. Donnez-lui un **Nom** et son utilité, puis cliquez sur **La créer**. Il est ajouté, activé, et son éditeur s’ouvre.
3. Remplissez ses onglets, puis cliquez sur **Enregistrer** :
   - **À propos** : le nom que voient les gens, sa version (augmentez-la quand vous partagez une nouvelle version), son utilité, son groupe et son image.
   - **Compétences** : **Rédiger une compétence** (son nom, son groupe, quand l’utiliser et ses instructions), ou **Copier l’une des vôtres** parmi vos compétences. Cliquez sur une compétence pour la modifier.
   - **Outils** : **Ajouter un serveur d’outils**, soit **Un programme d’ici**, soit **Une adresse**.
     - **Un programme d’ici** : le programme à démarrer, ses arguments un par ligne, et son environnement sous forme de lignes NOM=valeur.
     - **Une adresse** : l’adresse d’un serveur MCP, et des en-têtes.
     - Utilisez `${PLUGIN_ROOT}` pour le dossier du plugin et `${PLUGIN_DATA}` pour son dossier de données : l’argument d’un serveur devient par exemple `${PLUGIN_ROOT}/files/server.py`.
   - **Besoins** : paquets Python, paquets Node, programmes, clés, autres plugins et fichiers à télécharger, un par ligne.
   - **Fichiers** : **Ajouter des fichiers** y place des fichiers (50 Mo chacun au maximum, 200 Mo au total) ; la corbeille en retire un. Les fichiers sont ajoutés et retirés immédiatement, sans **Enregistrer**.
   - **Instructions** : quelques lignes que reçoit chaque agent tant que le plugin est activé.

L’enregistrement vérifie d’abord tout : une compétence doit indiquer quand l’utiliser, le programme d’un serveur d’outils est un seul programme (et non une ligne de shell), et ainsi de suite ; l’app indique ce qu’il faut corriger. Quand ses paquets ont changé, il est configuré à nouveau.

Les plugins que vous créez sont conservés dans le dossier de données de l’app (plugins/mine). Pour en modifier un plus tard, ouvrez-le et choisissez **Le modifier** dans son menu **⋯**.

**En créer un avec un agent** ouvre une nouvelle session avec le début d’une demande (« Aide-moi à créer un plugin pour Hydor qui… ») : dites ce qu’il doit faire, et l’agent l’écrit, le vérifie et l’ajoute depuis son dossier avec votre accord.

## Partager un plugin

- **Sous forme de fichier**&nbsp;: ouvrez le plugin, puis **⋯ → Empaqueter dans un .zip** (ou **Empaqueter dans un .zip** dans son éditeur). Chacun l’ajoute avec **Ajouter → Depuis un fichier .zip**. Sa configuration n’est pas incluse dans le paquet&nbsp;: elle est refaite à l’endroit où il est ajouté.
- **Sous forme de lien**&nbsp;: placez son dossier dans un dépôt Git (sur GitHub, par exemple). Chacun l’ajoute avec **Ajouter → Depuis un lien** et obtient vos nouvelles versions avec **Obtenir la dernière version**.
- **Vers vos autres machines**&nbsp;: les plugins que vous choisissez sont gardés identiques sur une autre machine de [Paramètres → Machines](/settings?s=machines). L’activation de chacun et sa configuration restent propres à chaque machine (voir [Garder compétences, plugins et connexions synchronisés](/guide/devices#keep-skills-plugins-and-connections-in-step)).

D’autres outils qui lisent le format Agent Plugins peuvent aussi utiliser ses compétences et ses serveurs d’outils. Les parties que seule cette app lit (ce dont il a besoin, ses consignes) sont conservées dans sa partie `com.naget.agent`, qu’ils ignorent.

## Mettre à jour ou retirer un plugin

| Plugin provenant de | Comment il est mis à jour |
| --- | --- |
| L’app | Les plugins intégrés se mettent à jour avec l’app. |
| Un lien | **⋯ → Obtenir la dernière version** le télécharge à nouveau et le configure de nouveau si ses besoins ont changé. |
| Un fichier .zip | Ajoutez le fichier plus récent&nbsp;; il remplace l’ancien. |
| Un dossier | Les modifications apportées au dossier arrivent d’elles-mêmes dans les nouvelles sessions. |

Pour en retirer un&nbsp;: **⋯ → Retirer**, puis confirmez.

- Les plugins qui en ont besoin sont retirés aussi (l’app les nomme d’abord).
- Ses paquets et ses téléchargements sont supprimés.
- Un plugin créé ici est supprimé avec son dossier&nbsp;: empaquetez-le d’abord dans un .zip pour en garder une copie.
- Un plugin utilisé depuis un de vos dossiers reste dans ce dossier.

## Quels agents reçoivent un plugin

Chaque session que l’app démarre reçoit les plugins qui sont activés, configurés, et dont les plugins requis sont eux aussi activés&nbsp;:

- leurs **compétences** via la bibliothèque de compétences, comme les autres (voir [Quels agents reçoivent quelles compétences](/guide/skills#which-agents-get-which-skills)). Une compétence dont le nom existe déjà dans la bibliothèque est écartée&nbsp;: la fenêtre de son plugin indique quelle compétence les agents reçoivent à la place&nbsp;;
- leurs **serveurs d’outils** sous forme de serveurs MCP, démarrés dans le dossier du plugin avec ses propres paquets&nbsp;;
- leurs **consignes**, avec une ligne indiquant où se trouvent leurs paquets et leurs fichiers.

Un plugin peut être réservé à certains agents&nbsp;; sa fenêtre l’indique. Les sessions déjà en cours reçoivent les modifications d’un plugin à leur prochain démarrage.

Une [app](/guide/apps#what-an-app-needs-on-this-computer) peut avoir besoin d’un plugin&nbsp;: elle ne s’exécute que tant que ce plugin est activé, ses agents reçoivent les compétences et les outils du plugin, et ses étapes peuvent appeler les outils du plugin.

## Les plugins propres à Claude Code et à Codex

Claude Code et Codex ont leurs propres plugins, issus de leurs places de marché, que seuls eux utilisent. Chacun a un onglet sur la page Plugins&nbsp;:

- **Claude Code**&nbsp;:
  - **Installée**&nbsp;: chacun avec son interrupteur et **Désinstaller**.
  - **Parcourir**&nbsp;: recherchez dans les places de marché, les plus installés d’abord, **Installer**.
  - **Places de marché**&nbsp;: ajoutez-en une par propriétaire/dépôt, par adresse Git ou par dossier&nbsp;; retirez-en une.
- **Codex**&nbsp;:
  - **Ajouté à Codex**&nbsp;: chacun avec **Retirer**.
  - **En trouver d’autres**&nbsp;: recherchez dans les places de marché de Codex, **Ajouter**.
  - **Places de marché**&nbsp;: ajoutez-en une, **Actualiser** ou retirez-en une.

Leurs compétences apparaissent sur la page Compétences, sous les compétences propres à l’agent. Pour utiliser un plugin Claude Code avec tous les agents, ajoutez-le aux plugins de cette app avec **Ajouter → Depuis un lien**.

## Plugins et sécurité

Les serveurs d’outils d’un plugin exécutent des programmes sur cet ordinateur sous votre identité, et chaque agent reçoit ses consignes. N’ajoutez que des plugins venant de personnes de confiance.

Regardez ce qu’un plugin apporte et ce dont il a besoin avant de l’ajouter&nbsp;: l’app l’affiche avant toute installation. Les plugins fournis avec l’app sont conçus et vérifiés avec elle.

Les clés ne sont jamais placées dans un plugin&nbsp;: un plugin nomme les clés dont il a besoin, et ses serveurs les obtiennent de votre coffre pendant qu’ils s’exécutent.

## Demander à un agent

- « Lance la scène principale de mon projet Godot avec Game development et dis-moi si elle démarre. »
- « Quels plugins ai-je, et qu’apporte chacun aux agents ? »
- « Ajoute le plugin Speech to text et transcris ~/Recordings/standup.m4a. »
- « Désactive le plugin Library docs. »
- « Crée un plugin avec les trois compétences de rédaction de notre équipe et empaquette-le dans un .zip. »
- « Ajoute le plugin à l’adresse github.com/acme/agent-tools/tree/main/plugins/invoices. »
- « Pourquoi le plugin Text from pictures indique-t-il que sa configuration a échoué ? »
