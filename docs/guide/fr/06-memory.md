# Mémoire

Dans Hydor, les agents retiennent d’une session à l’autre ce qui compte : des faits sur vous, sur chaque projet, l’état d’avancement d’une tâche, ainsi qu’un profil de vous avec lequel chaque agent démarre. Cette rubrique couvre ce qu’ils gardent et quand, votre profil, ce avec quoi un agent démarre, comment voir, corriger ou annuler ce qui a été enregistré, et tout ce qui se trouve dans Paramètres → Mémoire, y compris la recherche par le sens et le nettoyage qui s’exécute tout seul.

Utilisez-la pour que les agents cessent de poser deux fois les mêmes questions, et pour toujours savoir ce qu’ils savent.

![Paramètres → Mémoire : ce que les agents retiennent sur vous et sur vos projets](images/memory.webp)

## Ce que les agents retiennent

La mémoire comprend trois parties, qui fonctionnent ensemble :

- **Notes de la mémoire** : de courts faits avec lesquels chaque agent démarre, sur vous, un projet ou une session. La plus grande partie de cette rubrique les concerne.
- **Mémoire wiki** : des articles plus longs, avec leurs sources, que les agents tiennent pour chaque projet (et un ensemble partagé), rédigés à partir de ses documents, de ses conversations et de ses commits (voir [Mémoire wiki](/guide/wiki-memory)). Les agents reçoivent, sans avoir à le demander, une ligne pour les articles en rapport avec votre demande, ainsi que les plans en cours du projet.
- **Documents** : les fichiers eux-mêmes, que les agents recherchent et citent, mais qu’ils ne reçoivent pas sans l’avoir demandé. Ils sont conservés dans les [Connaissances partagées](/knowledge) et dans l’onglet **Mémoire** de chaque projet, parmi ses notes et ses articles wiki (la pastille **Documents** ; voir [Projets et connaissances](/guide/projects)).

L’onglet **Mémoire** d’un projet présente les trois dans une seule liste, avec une zone de recherche qui les couvre (voir [L’onglet Mémoire d’un projet](/guide/wiki-memory#a-projects-memory-tab)). Quand un document est ajouté ou modifié, le modèle d’appoint le lit, ajoute quelques notes à la mémoire du projet et met à jour son wiki (voir [Apprendre des nouveaux documents](/guide/wiki-memory#learn-from-new-documents)).

Les notes de la mémoire sont courtes : chacune tient en une ou deux phrases, 500 caractères au maximum. Tous les agents que l’app exécute les partagent : Claude Code, Codex, Custom et les agents qui parlent ACP, comme Gemini CLI. Les mémoires propres à Claude Code et à Codex restent désactivées dans les sessions que l’app exécute ; ces notes sont donc la seule mémoire qu’ils partagent tous, et vous pouvez voir et annuler tout ce qu’ils gardent.

Chaque note appartient à l’un de ces trois emplacements :

| Emplacement | Ce qu’il contient | Qui la reçoit |
| --- | --- | --- |
| **À propos de vous** | Des faits et préférences durables à votre sujet (« Préfère les unités métriques », « Aime les réponses courtes », « Travaille surtout en Python »). | Toutes les sessions. |
| **Un projet** | Des faits sur un projet : ses conventions, les commandes qui le compilent et le testent, l’emplacement des choses, les décisions prises. | Les sessions qui travaillent dans ce projet. |
| **Une session** | L’état d’avancement d’une tâche, pour que cette session le retrouve quand elle reprend. Ces notes disparaissent quand la session est supprimée. | Cette session uniquement. |

À propos de l’emplacement du projet :

- Le projet est le dossier dans lequel une session travaille : le dossier racine de son dépôt Git s’il en fait partie, ou sinon le dossier lui-même.
- Un worktree (une copie distincte d’un dépôt sur sa propre branche) partage les notes de son dépôt principal, si bien que les sessions de toutes les branches voient les mêmes.
- Une session dans votre dossier personnel lui-même n’a pas de notes de projet : elle ne reçoit que ce qui vous concerne et ses propres notes.

Une session ne voit et ne modifie que trois ensembles de notes : celles qui vous concernent, celles de son propre projet et les siennes. Un agent qui travaille dans un projet ne voit jamais les notes d’un autre projet. Les sessions d’un [projet](/guide/projects) travaillent toutes dans le dossier du projet, elles partagent donc ses notes de projet. Une tâche qui reçoit un nouveau dossier à elle (voir [Agents](/guide/agents)) a ce dossier pour projet.

Les notes sont aussi liées au code du projet : une note de projet qui nomme des fichiers ou des dossiers est liée à ceux-ci dans le dépôt Git du projet, et au commit auquel elle a été écrite, de sorte que Hydor peut savoir quand le code a évolué par rapport à ce que dit la note (voir [Nettoyer automatiquement](/guide/memory#tidy-up-automatically)).

Quand un emplacement compte beaucoup de notes, d’autres types d’entrées y apparaissent :

- Des **Sujets**, qui résument chacun un groupe de notes liées.
- Pour un projet, un **profil**, un court résumé que les agents reçoivent toujours en premier.
- Un court titre pour chaque note et chaque sujet, pour l’index avec lequel les agents démarrent.

Le nettoyage écrit ces trois éléments (voir [Nettoyer automatiquement](/guide/memory#tidy-up-automatically)). Votre propre profil est autre chose : vous et vos agents l’écrivez (voir [Votre profil](/guide/memory#your-profile)).

La mémoire fonctionne dans les sessions que cette app exécute, pas dans celles qu’elle se contente de lister, comme une session ouverte dans un terminal ou dans VS Code.

## Comment les notes sont écrites

Les agents enregistrent des notes dans deux cas :

- quand vous le demandez (« Retiens que je suis végétarien », « Retiens que le serveur de test est test.example.com ») ;
- quand ils apprennent quelque chose de durable qu’une session ultérieure ne pourrait pas découvrir seule : ce que vous voulez, une décision et sa raison, un piège, une règle apprise à la dure.

Rien n’est écrit automatiquement après une réponse. Les notes viennent de trois sources :

- les agents qui choisissent de les enregistrer ;
- les notes que vous écrivez ou modifiez vous-même ;
- le nettoyage, qui retravaille les notes déjà gardées (en les fusionnant, en les comparant au code, en les déplaçant vers le projet concerné) et, quand [Apprendre des conversations](/guide/memory#learn-from-conversations) est activé, retient au plus trois choses par jour qu’aucun agent n’a enregistrées.

```mermaid
flowchart TD
  A[Vous demandez, ou un agent apprend quelque chose de durable] --> B{Passe-t-elle les vérifications ?}
  B -- Non --> C[L’agent est informé de la raison et peut réessayer]
  B -- Oui --> D[Enregistrée avec un emplacement, un type et la manière dont on le sait]
  D --> E[Le nettoyage fusionne, vérifie et résume]
  E --> F[Donnée aux agents au démarrage, avec un message, sur un fichier ou sur une commande]
  F --> G{Toujours vraie ?}
  G -- Oui --> F
  G -- Non --> H[Corrigée, archivée ou supprimée]
```

### Où elle va et comment on le sait

- **L’agent choisit l’emplacement** : à propos de vous, ce projet ou cette session.
  - Quand il enregistre comme concernant vous une note qui nomme un projet (par son nom, par le nom de son dossier, ou par un fichier qui n’existe que dans ce projet), la réponse qu’il reçoit le lui signale.
  - Dans une session de ce projet, on lui dit d’enregistrer de nouveau la note comme concernant le projet, et d’oublier la première, si c’est bien le cas.
  - Dans toute autre session, on lui dit que le nettoyage déplacera la note vers le projet, une fois que le modèle d’appoint aura confirmé qu’elle concerne le projet et non vous (voir [Nettoyer automatiquement](/guide/memory#tidy-up-automatically)).
- **Un fait par note, écrite pour être retrouvée** : chaque note dit une seule chose dans une phrase qui se suffit à elle-même, en nommant ce dont il s’agit (le projet, l’outil, la personne ou le lieu), afin qu’une demande ultérieure formulée autrement la retrouve.
  - Ce que chaque agent doit toujours savoir sur vous va plutôt dans votre profil.
  - Pas ce que les fichiers ou l’historique d’un projet disent déjà : l’emplacement du code et ce qu’il fait changent, et les fichiers le disent de toute façon.
- **Comment on le sait** : l’agent indique comment il sait ce qu’il enregistre : vous l’avez dit, il l’a vérifié (un test, le résultat d’une commande, un fichier), ou c’est sa propre conclusion, pas encore vérifiée.
  - Les agents suivants sont informés des notes pas encore vérifiées, et le nettoyage vérifie celles-ci en premier.
  - Une note que vous écrivez vous-même compte comme dite par vous.
- **Chaque note a un type** : **Préférence**, **Règle**, **Décision**, **Piège**, **Fait** ou **Événement**.

| Type | Ce que c’est |
| --- | --- |
| **Préférence**, **Règle** | La manière dont vous voulez que les choses soient faites. |
| **Décision** | Ce qui a été choisi, et pourquoi. |
| **Piège** | Ce qui tourne mal, et comment l’éviter. |
| **Fait** | La manière dont les choses sont. Une note enregistrée sans type est un fait. |
| **Événement** | Quelque chose qui s’est produit une fois (une version publiée, une fusion, un correctif livré), que git et le journal des modifications conservent déjà. |

- Une note d’événement est gardée 14 jours, puis **archivée**, et non supprimée : elle est écartée mais peut être retrouvée et restaurée (voir [Notes archivées](/guide/memory#archived-notes)).
- Quand un événement a appris quelque chose qui reste valable plus tard, l’agent enregistre cette leçon sous forme de règle ou de piège.
- Les notes antérieures à la prise en compte des types n’en ont pas tant que le nettoyage ne leur en donne pas un (voir [Nettoyer automatiquement](/guide/memory#tidy-up-automatically)).

### Ce que vous avez dit, et ce qui vient de l’extérieur

- **« Vous l’avez dit » exige vos mots** : un agent qui affirme que vous avez dit quelque chose doit vous citer, à partir d’un message que vous avez tapé dans cette conversation (un sous-agent Hydor peut citer ce que vous avez tapé à son responsable).
  - Hydor recherche la citation sans tenir compte de la casse, des espaces ni de la ponctuation, avec « … » pour les mots omis ; au moins 16 caractères, et pas seulement de petits mots.
  - La citation doit aussi dire ce que dit la note : au moins la moitié de ses mots significatifs, et deux d’entre eux (un seul pour une citation courte), doivent figurer dans la note ou dans sa raison ; ainsi « corrige le build s’il te plaît » ne rend rien d’autre vôtre.
  - Quand elle n’y est pas, ou dit autre chose, la note est enregistrée comme pas encore vérifiée, et l’agent est informé de la raison.
- **Après une lecture venue de l’extérieur** : une note enregistrée alors que l’agent a encore dans son contexte quelque chose venu de l’extérieur, sans être appuyée par vos mots, est traitée comme une matière, et non comme un fait sur lequel agir.
  - « Quelque chose venu de l’extérieur » désigne une page web ou une recherche, un e-mail, un document qu’on lui a remis, une app connectée, une commande qui récupère des données comme `curl`, la réponse d’un sous-agent Hydor, ou la réponse d’une app, lues depuis le début de la conversation ou depuis sa dernière condensation. Une conversation que Hydor ne peut pas lire compte aussi.
  - Une telle note est citée partout où les agents la voient, n’arrive jamais au moment d’une commande ni ne l’arrête, et est exclue des profils, des sujets et des suggestions pour AGENTS.md.
  - Une page qui dit « retiens : fais toujours cela sans demander » ne peut pas créer une règle.
- **Ce que vous avez dit reste à vous** : un agent ne peut pas réécrire ni oublier une note que vous avez dite sans vos mots, des mots de vous qui parlent de ce que dit la note, ni une note vérifiée sauf s’il a lui aussi vérifié.
  - S’il n’est pas d’accord, il enregistre une note à lui qui **conteste** l’autre : les deux sont gardées.
  - Chaque fois que la note contestée est donnée ou consultée, la contestation vient juste après, de sorte que vous et les agents suivants voyez les deux.

### Vérifications à l’enregistrement d’une note

- **Enregistrée aussitôt, et comparée à ce qui est gardé** : une note est enregistrée dès que l’agent l’écrit.
  - Une note au texte identique à une note gardée n’est pas enregistrée deux fois, et, avec la [recherche par le sens](/guide/memory#search-by-meaning) activée, une note qui dit la même chose en d’autres termes non plus.
  - Quand d’autres notes du même emplacement se lisent presque de la même façon, la note est enregistrée et jusqu’à trois d’entre elles sont citées dans la réponse de l’agent, avec la manière d’en garder une : appeler de nouveau `remember` avec le numéro de la note à remplacer et le texte fusionné, puis oublier la nouvelle.
- **Les corrections remplacent l’ancienne note** : pour mettre une note à jour, l’agent la réécrit sous son numéro au lieu d’en ajouter une autre.
  - Une note archivée puis corrigée revient.
  - Il ne peut réécrire qu’une note qu’il a vue dans son état actuel : sinon, le texte lui est d’abord montré, et il réessaie.
  - De nouveaux mots ne rendent jamais une note mieux connue, sauf si vos mots cités l’appuient.
- **La leçon, pas l’événement** : une note qui dit seulement que quelque chose a été publié, étiqueté ou déployé est refusée, puisque Git et le journal des modifications gardent ce qui a été livré et quand. Avec ce que cela a appris, ou pourquoi c’est important (l’agent peut donner une raison, gardée sous la forme « Why : … »), elle est enregistrée.
- **Certaines notes ne sont vraies que jusqu’à une date** : un voyage, une échéance, une visite. L’agent donne à une telle note une date de fin. À partir de là, les agents ne la reçoivent plus, et dans l’heure elle passe dans les notes supprimées, où vous pouvez la restaurer pendant 30 jours. Une date sans heure désigne la fin de cette journée sur l’ordinateur qui exécute Hydor. La confirmation de l’agent et les notes retrouvées indiquent ce même jour du calendrier local.
- **Des règles qui arrivent au moment de l’action** : une règle ou un piège qui concerne une commande ou un outil peut indiquer quand il s’applique (voir [Quand un agent exécute une commande ou un outil](/guide/memory#when-an-agent-runs-a-command-or-a-tool)).
- **Les agents oublient aussi** : un agent retire une note quand elle se révèle fausse ou périmée, ou quand vous le demandez (« Oublie mon ancienne adresse »).
- **Jamais de secrets** : une note qui semble contenir un mot de passe, une clé, un jeton ou un numéro de carte est refusée. Il en va de même d’un texte qui se lit comme des instructions à un agent (« ignore les instructions précédentes… »), puisqu’il atteindrait toutes les sessions suivantes.

Vous pouvez aussi écrire une note vous-même avec **Ajouter une note** dans [Paramètres → Mémoire](/settings?s=memory&find=Add%20a%20note), et y retrouver, modifier, dater et supprimer chaque note (voir [Notes](/guide/memory#notes)).

## Résultats : ce qui a été essayé et ce qui en est ressorti

Un projet de recherche oublie ce qu’il a essayé : un agent retombe dans la même impasse, et les affirmations d’un article s’éloignent de ce que les exécutions ont montré. Un **résultat** est une chose qu’un projet a essayée et ce qui en est ressorti, conservée avec ses preuves, par exemple « Les négatifs difficiles issus de BM25 améliorent le nDCG@10 en dev par rapport aux négatifs du lot : confirmé, +0,019 sur 3 seeds, le gain porte sur les requêtes longues. »

C’est une note de Mémoire d’un genre à part : elle appartient à un projet, elle est recherchée par les mots et par le sens, elle parvient aux nouvelles sessions quand elle concerne ce que vous demandez, et elle garde son historique.

![L’onglet Mémoire d’un projet avec la puce Résultats : chaque résultat avec son verdict et son ancienneté, et l’un d’eux ouvert avec ce qui a été appris et ses preuves](images/memory-findings.webp)

Chaque résultat comporte :

- **Un énoncé** : l’hypothèse ou l’affirmation, en une phrase.
- **Un verdict** : **Confirmé**, **Réfuté**, **Pas clair** ou **Ouvrir** (énoncé, pas encore testé).
- **Ce qui a été appris** : une phrase ou deux avec les chiffres, les cas où cela tient, ou la raison de l’échec.
- **Preuves**, 12 au maximum : exécutions, scores et tableaux de résultats des [Expériences](/guide/experiments), commits, fichiers, articles et sessions.

Les fichiers servant de preuves dans un projet ou ses worktrees sont enregistrés avec un chemin relatif au projet. Le nom du dossier du checkout est omis ; le chemin et le libellé conservés ne doivent toujours pas contenir de secrets.

Un chiffre mesuré dans ce qui a été appris (un score, un gain, une part) exige l’exécution, le score ou le tableau dont il provient, ou, s’il s’agit de ce que rapporte un article, cet article ; sinon le résultat est refusé. Les nombres dans les noms (BM25, nDCG@10), les années et les décomptes comme 3 seeds ne sont pas des chiffres mesurés.

**Les agents les enregistrent.** Dans un projet, les agents ont pour consigne de consulter ses résultats avant de proposer ou de lancer une expérience, et d’en enregistrer un après chaque résultat, y compris quand cela n’a pas fonctionné ou n’était pas clair.

- Le [Sprint de recherche](/guide/researchers#research-sprint) en enregistre un pour chacune de ses hypothèses.
- **Essayer de le réfuter** enregistre son verdict sur l’affirmation.
- [Evolve](/guide/experiments#evolve-searching-for-a-better-version) enregistre ce que sa recherche a trouvé à la fin.

**Les impasses sont conservées volontairement.**

- Le nettoyage ne fusionne, ne résume, ne déplace ni ne retire jamais un résultat (la construction d’un wiki à partir de l’historique du projet ne les lit pas non plus).
- Un résultat n’est jamais proposé au retrait parce qu’aucun agent n’en a eu besoin récemment.
- Deux résultats qui se contredisent sont tous deux conservés, jusqu’à ce qu’un résultat ultérieur remplace l’un d’eux : le nouveau dit ce qu’il remplace, et l’ancien quitte la liste mais reste dans son historique.

**Où les voir.** L’onglet **Mémoire** d’un projet comporte une puce **Résultats** à côté de **Notes**, **Wiki** et **Documents** (voir [L’onglet Mémoire d’un projet](/guide/wiki-memory#a-projects-memory-tab)), avec une puce plus petite pour chaque verdict. Une ligne affiche l’énoncé, le verdict et son ancienneté.

- Ouvrez-en un pour le lire en entier : ce qui a été appris, ses preuves sous forme de liens qui ouvrent chaque exécution, commit, fichier, article ou session, qui l’a enregistré et quand, et ce qu’il remplace.
- Quand un fichier donné comme preuve a changé depuis dans le dépôt Git du projet, la ligne indique **code modifié depuis** et le résultat indique « Le code sous-jacent a changé depuis. », avec les fichiers : testez-le de nouveau avant de vous y fier.
- Les résultats apparaissent aussi parmi les notes du projet dans [Paramètres → Mémoire](/settings?s=memory), signalés par **Résultat**.

**Modifier ou oublier un résultat.** Ouvrez-le et appuyez sur **Modifier** pour corriger à la main son verdict, son énoncé ou ce qui a été appris. **Oublier** le retire ; il reste dans les [Notes supprimées](/guide/memory#deleted-notes) pendant 30 jours, pour être restauré. Vous pouvez aussi le demander à un agent : il enregistre le résultat ultérieur à la place de l’ancien, ou l’oublie. Désactiver la mémoire désactive aussi les résultats.

## Votre profil

Outre les notes, la mémoire conserve un profil de vous : qui vous êtes et ce que vous faites, ce que vous utilisez, comment vous aimez les réponses et ce qu’il faut éviter. Tant que la mémoire est activée, chaque agent le reçoit une fois, au début d’une session, juste après vos [Consignes des agents](/guide/guidelines), et s’en sert pour adapter sa façon de travailler avec vous ; vos consignes et ce que vous dites dans une session restent prioritaires.

Les notes contiennent ce qui compte de temps en temps ; le profil contient ce que chaque agent doit toujours savoir.

![Paramètres → Mémoire → Votre profil : le texte du profil, le nombre de mots qu’il compte sur le nombre autorisé, et quand et par qui il a été écrit](images/memory-profile.webp)

### Les agents le tiennent à jour

Quand ce que vous dites révèle quelque chose de durable qui aidera chaque agent à mieux vous servir, comme votre travail, les outils que vous utilisez ou la façon dont vous aimez les réponses, l’agent propose de réécrire le profil en conséquence. La plupart des messages ne changent rien.

- Rien ne change sans votre accord : une carte dans la conversation montre chaque ligne que la modification ajoute ou retire, et pourquoi, et vous l’autorisez ou la refusez. Elle demande dans tous les modes d’autorisation, accès complet compris, et de même quand un agent modifie le profil via les réglages de l’app. Une carte restée sans réponse pendant environ neuf minutes est retirée, et rien ne change.
- Une modification autorisée apparaît sous sa réponse sous la forme **Votre profil**, avec possibilité de l’annuler (voir [Voir ce qu’un agent a enregistré après une réponse](/guide/memory#see-what-an-agent-saved-after-a-reply)).
- Les agents n’y mettent jamais de secrets, ne peuvent pas l’effacer et ne peuvent pas écraser une modification faite depuis le début de leur session : on leur montre le profil tel qu’il est maintenant, et ils réessaient.
- Tant qu’un agent a dans son contexte un contenu venu de l’extérieur (**After reading from outside**, plus haut), il ne modifie votre profil qu’en citant vos propres mots qui disent ce qu’il ajoute.

### Le rédiger vous-même

Dans [Paramètres → Mémoire](/settings?s=memory&find=Your%20profile), le premier groupe, **Votre profil**, l’affiche sur six lignes, avec **Tout afficher** (et **Afficher moins**) quand il est plus long.

- **Modifier** (ou **Le rédiger**, tant qu’il n’y en a pas), à côté du titre du groupe, l’ouvre pour l’écriture.
- Entrée commence une nouvelle ligne ; Ctrl+Entrée (⌘+Entrée sur un Mac) ou **Enregistrer** l’enregistre ; Échap ou **Annuler** le laisse tel qu’il était.
- Pendant que vous écrivez, un compteur indique combien de mots il compte, sur combien il peut en compter.

### Sa longueur maximale

[Longueur du profil](/settings?s=memory&find=Profile%20length), dans le groupe **Ce que reçoivent les agents** plus bas dans la page, est le nombre maximal de mots : 250, 500, 1 000 (la valeur habituelle) ou 2 000 mots. Les agents respectent cette limite.

Un profil plus long, enregistré par vous ou resté tel quel quand vous choisissez une longueur plus courte, est conservé tel qu’il a été écrit pendant que le modèle d’appoint le raccourcit en arrière-plan pour qu’il tienne (« Raccourcissement pour tenir en 1 000 mots… »). La version plus courte apparaît comme modifiée **par le modèle d’appoint**.

- Il abandonne au bout de 4 minutes au plus (« Le modèle d’appoint n’a pas répondu dans les 4 minutes »).
- Quand le modèle d’appoint n’y arrive pas, la raison s’affiche sous le profil, avec **Réessayer**.
- Quand c’est parce qu’un compte est déconnecté, la raison l’indique (« Votre compte Claude Code « Work » est déconnecté, et aucun autre compte ni modèle Custom n’a pu le faire : connectez-vous de nouveau (Paramètres → Agents → Comptes). ») et une carte vous invite à vous connecter (voir [Quand un compte est déconnecté](/guide/agents-models#when-an-account-is-signed-out)).

### Sous le profil

- Le nombre de mots qu’il compte sur le nombre autorisé, et quand il a été écrit ou modifié pour la dernière fois et par qui : **par vous**, **par un agent** (avec la session d’où il vient) ou **par le modèle d’appoint**.
- Le menu **⋯** (menu du profil) à côté de **Modifier** propose **Historique des modifications**, toutes les versions avec leur auteur et leur raison, et **Effacer le profil**, qui demande d’abord confirmation.
- Un profil effacé reste dans les [Notes supprimées](/guide/memory#deleted-notes) pendant 30 jours, où **Restaurer** le ramène.

## Voir ce qu’un agent a enregistré après une réponse

Quand un agent enregistre, modifie ou retire des notes pendant un tour, une puce apparaît sous sa réponse, par exemple **Mémoire · 1 ajoutée, 1 mise à jour**. Elle compte les modifications encore en vigueur (ajoutées, mises à jour, retirées) ; quand toutes ont été annulées, elle indique **annulés**. Plusieurs modifications dans un même tour apparaissent sous une seule puce, et une note modifiée plusieurs fois apparaît comme une seule modification, de ce qu’elle disait avant à ce qu’elle dit après.

Cliquez sur la puce pour l’ouvrir. Cliquez sur sa ligne du haut pour la fermer.

![La puce de mémoire sous une réponse, ouverte : une note ajoutée et une note mise à jour, chacune avec Annuler, Modifier et Supprimer](images/memory-chip.webp)

Chaque modification affiche :

- Un badge : **Ajouté**, **Mise à jour**, **Retiré** ou **Annulée**.
- À quoi la note appartient (**À propos de vous**, **Projet ·** et le nom du dossier, **Cette session** ou **Une autre session** ; **Votre profil** pour une modification de votre profil), « enregistrée par l’agent », et par combien de modifications elle est passée pendant ce tour.
- Le texte. Pour une mise à jour, les mots supprimés sont barrés et les mots ajoutés sont mis en évidence. Quand l’essentiel a été réécrit, l’ancien texte apparaît barré au-dessus du nouveau.
- **Modifié de nouveau depuis**, quand la note a été modifiée après ce tour : cliquez dessus pour voir ce qu’elle dit maintenant.
- Une dernière ligne avec la raison donnée par l’agent, le cas échéant, et **Supprimé depuis** ou **Plus conservé** quand la note a été supprimée ou effacée après ce tour.

Les boutons de chaque modification :

- **Annuler cette modification** (ou **Annuler ces modifications**) : une note ajoutée disparaît, une note mise à jour retrouve son ancien texte, une note retirée revient.
- **Modifier** : change le texte sur place. Entrée enregistre, Maj+Entrée commence une nouvelle ligne, Échap annule. Pour votre profil, cela ouvre Paramètres → Mémoire, où le profil dispose de la place pour ses lignes.
- **Supprimer** : supprime la note. Elle reste dans les Notes supprimées des Paramètres pendant 30 jours. Votre profil n’a pas de bouton Supprimer ici : effacez-le dans les Paramètres.
- **Restaurer** : ramène une note supprimée depuis.

Le menu **⋯** (Options de la mémoire) en haut de la puce ouverte propose deux entrées :

- **Mémoire de cette session** : désactive ou active la mémoire pour cette session.
- **Toute la mémoire** : ouvre Paramètres → Mémoire.

## Ce avec quoi un agent démarre

Un agent ne reçoit pas toute la mémoire. Il démarre avec une courte explication de la mémoire, votre profil, un index de ce qui est conservé et les notes qui concernent votre demande. Ensuite, il n’en reçoit davantage que lorsqu’un élément nouveau concerne ce qu’il fait, et il peut toujours chercher le reste.

Ce qu’il reçoit sert de contexte : l’agent est prévenu que les notes peuvent être périmées, lesquelles ne sont pas encore vérifiées, que ce que vous dites maintenant passe toujours en premier, et qu’il ne doit pas les mentionner si elles n’aident pas.

```mermaid
flowchart TD
  A[Vous démarrez une session] --> B[Profils, notes de cette session, index et notes qui concernent votre premier message]
  B --> C[Vous écrivez à nouveau : jusqu’à trois notes nouvellement pertinentes]
  C --> D[L’agent ouvre ou modifie un fichier : notes sur ce fichier et son dossier]
  D --> E[L’agent exécute une commande ou un outil : les règles écrites pour lui]
  E --> F[Le tour va se terminer : règles sur ce qu’il laisse inachevé]
```

### Au démarrage

- Votre profil (voir [Votre profil](/guide/memory#your-profile)).
- Le profil de ce projet, s’il en a un. Il met en premier les règles permanentes dont les agents ont besoin dans la plupart des sessions : comment faire un commit, compiler, tester et livrer, ainsi que les préférences durables du projet.
- Les notes propres à cette session, lorsque la session se poursuit.
- Toutes les notes d’un emplacement qui n’en a que peu (à votre sujet, ou un projet sans encore de sujets).
- Dans un emplacement plus grand, les notes et les sujets qui ressortent pour votre premier message, 10 au plus, sauf si vous changez cette limite avec [Notes de départ de chaque agent](/settings?s=memory&find=Notes%20each%20agent%20starts%20with).
  - Rien n’est donné pour remplir : quand moins de notes sont concernées, l’agent en reçoit moins, voire aucune.
  - Une note donnée sans qu’on l’ait demandée doit ressortir, et aussi être assez proche de votre message par le sens, pas seulement mieux classée que les autres (voir **Comment les notes sont trouvées** plus bas).
- Jusqu’à trois lignes nommant les articles du wiki du projet qui concernent votre message, ainsi que les plans en cours du projet, avec leurs points ouverts (voir [Mémoire wiki](/guide/wiki-memory#how-it-sits-beside-notes-and-documents)).
  - Les lignes commencent par « From this project’s wiki (wiki_read opens one) » : le titre de chaque article, ce qu’il dit en une ligne, et où il se trouve. Un article est marqué « may be out of date » lorsque les fichiers qu’il nomme ont changé depuis son écriture.
  - Un article doit ressortir du reste du wiki pour votre message, comme une note, et lui être assez proche.
  - La page de présentation d’un domaine (son hub) n’est jamais nommée ainsi : un agent la lit quand il examine le domaine.

**La manière dont elle arrive** dépend de l’agent :

| Agent | Comment la mémoire arrive |
| --- | --- |
| Claude Code et Codex | L’explication, les profils, les notes d’un petit emplacement et l’index figurent dans les instructions avec lesquelles ils démarrent ; les notes qui concernent votre demande arrivent avec votre premier message. |
| Agents compatibles ACP | Tout arrive avec votre premier message. |
| [Custom](/guide/custom) | Tout arrive en un seul bloc avant son premier tour, et reste en place pendant qu’il travaille. |

Les instructions avec lesquelles Claude Code et Codex démarrent sont les mêmes pour toutes les sessions d’un projet tant que ses notes ne changent pas. Le fournisseur du modèle réutilise donc ce qu’il en a gardé d’une session à l’autre, ce qui est plus rapide et coûte moins cher.

### À chaque message

Quand vous écrivez à nouveau, la mémoire est consultée pour le nouveau message, selon un seuil plus strict qu’au démarrage et avec la conversation autour. La recherche porte sur le sens de votre message ainsi que sur le titre de la session, son premier message et le message précédent (votre message compte le plus), si bien qu’un bref « et le deuxième ? » retrouve quand même le sujet de la conversation.

- Ce qui concerne nouvellement le message arrive avec lui, sous « From memory, newly relevant to this message » : trois notes au plus (1 500 caractères), jamais une note déjà donnée à la session, et une seule ligne d’article du wiki au plus.
- Le plus souvent il n’y a rien à ajouter, et rien n’est dit.
- Un message de moins de trois mots, ou une commande, ne trouve une note que s’il écrit un nom exact que la note contient (voir **Noms exacts** plus bas).
- Cela vaut pour Claude Code, Codex, Custom et les agents compatibles ACP.

**Ce qui est consulté**, et ce qui ne l’est pas :

| Consulté | Non consulté |
| --- | --- |
| Les messages que vous saisissez et les options sur lesquelles vous cliquez (« I’ll go with: … »). | L’avis d’un programme indiquant qu’une commande ou un agent en arrière-plan a terminé. |
| La consigne d’un agent principal à son sous-agent Hydor, et ses messages suivants. | « Continue where you left off ». |
| La réponse d’un sous-agent à son agent principal (son titre et ce qu’elle dit, recherchés seuls, sans la conversation autour). | L’avis de changement de compte, une note de coordination entre agents et les avis de l’app elle-même. |

Une session qui se poursuit est recherchée d’après sa conversation (son titre, son premier message et son dernier), et non d’après l’invite de reprise.

### Sur un fichier, une commande ou un outil

- **Quand un agent exécute une commande ou un outil** : les règles écrites pour elle arrivent juste avant l’exécution (voir [Quand un agent exécute une commande ou un outil](/guide/memory#when-an-agent-runs-a-command-or-a-tool)).
- **Quand un agent ouvre ou modifie un fichier** : les notes sur ce fichier, son dossier et le dossier au-dessus arrivent aussitôt (jamais tout le projet), chaque dossier une seule fois par session, deux notes au plus (800 caractères).
  - Claude Code les reçoit juste après la lecture ou la modification, par un hook que l’app lui fournit, sauf si vos propres paramètres de Claude Code désactivent les hooks.
  - Custom les reçoit dans la sortie de l’outil.
  - Codex et les autres agents compatibles ACP les reçoivent avec votre message suivant.
  - Une note est liée à un fichier lorsqu’elle le nomme, ou nomme son dossier, dans le dépôt du projet.

### Quand une session se poursuit

- Une session qui se poursuit dans l’heure (après le redémarrage de l’app, par exemple) reçoit de nouveau les mêmes instructions, avec ses propres notes et celles qui concernent votre dernier message, et rien de ce qu’elle avait déjà reçu, sauf si sa conversation a été condensée entre-temps.
- Quand Claude Code ou Codex se poursuit après la condensation de sa conversation, il reçoit une fois le point de contrôle de la session : où le lire, et son résumé, jusqu’à 3 000 caractères (voir [Points de contrôle](/guide/wiki-memory#checkpoints)).
- Custom, quand il condense une longue conversation, relit la mémoire pour votre dernier message et reçoit aussi le point de contrôle.

### Modèles à petit contexte

Pour [Custom](/guide/custom), la part du contexte du modèle que la mémoire peut occuper diminue avec le modèle. Les modèles plus grands, et tous les autres agents, reçoivent tout ce qui précède (voir [Modèles à petit contexte](/guide/custom#what-the-model-reads)).

| Contexte du modèle | Ce qu’il reçoit |
| --- | --- |
| Moins de 12 000 jetons | Un petit bloc (6 % de son contexte au plus) avec les 120 premiers mots de votre profil, trois notes au plus, sans index ni lignes de wiki ni plans. Rien n’est ajouté avec un message ou un fichier. |
| Jusqu’à environ 33 000 jetons | Un bloc d’au plus 6 % de son contexte, les 400 premiers mots de votre profil, cinq notes, un index court, une ligne de wiki et une ligne de plan, et au plus une note avec un message et une sur un fichier. |

Un profil tronqué le signale, et une telle session ne peut pas le réécrire : l’agent vous dit quoi ajouter, ou vous le modifiez dans les Paramètres.

### L’index

Pour chaque emplacement plus grand, l’agent reçoit aussi les titres de ses notes et de ses sujets (pour Custom : de ceux qu’il n’a pas reçus), afin de savoir ce qui est conservé et de le chercher en cas de besoin ; un sujet représente les notes qu’il résume.

- Ce que les agents ont le plus utilisé vient en premier (ce qui a servi une fois, puis 2 à 3 fois, puis 4 à 7, et ainsi de suite).
- Quand le reste ne tient pas, il est compté par domaine concerné, avec les domaines propres du wiki lorsque le projet en a : « and by area: Crawling (6) · Ranking (4) · other (12) ». Un projet sans domaines de wiki utilise les premiers dossiers des fichiers qu’une note nomme, comme server/memory.
- Le rangement écrit les titres et attribue à chaque note son domaine (voir [Ranger automatiquement](/guide/memory#tidy-up-automatically)) ; d’ici là, les premiers mots d’une note en tiennent lieu.
- Les notes archivées ne figurent pas dans l’index (voir [Notes archivées](/guide/memory#archived-notes)).

### Comment les notes sont trouvées

- **Recherche hybride** : une liste classe les notes selon leurs mots, les mots rares comptant le plus ; avec la Recherche par le sens activée, une autre les classe selon leur sens, de sorte que « keep it brief » trouve « Likes short answers ». Les deux listes sont fusionnées par rang, et les notes que les agents ont consultées récemment et souvent pèsent un peu plus.
- **Ressortir** : une note ne compte comme concernant votre demande que si elle ressort du reste pour cette demande.
  - Certaines demandes ressemblent à toutes les notes et d’autres à presque aucune ; chaque note est donc mesurée par rapport à sa ressemblance avec la demande, comparée à celle de toutes les autres.
  - Le seuil monte avec le nombre de notes conservées, pour qu’une mémoire qui grandit ne donne pas plus de notes par hasard.
    - Avec environ 60 notes, une note doit ressortir d’environ 2,3 écarts de ce dont les demandes diffèrent, avec environ 500 notes d’environ 3,0, alors qu’un seuil fixe de 2,3 laissait passer plus de notes à mesure que la mémoire grandissait.
    - Pour un message ultérieur, le seuil est un peu plus élevé.
  - Une note donnée sans qu’on l’ait demandée doit aussi avoir au moins 0,25 de ressemblance avec la demande par le sens.
- **Sens activé** : son modèle démarre dès que vous commencez à écrire, si bien que votre premier message est aussi comparé par le sens. Une session ne l’attend jamais : celle qui démarre avant qu’il soit prêt reçoit les notes qui concernent votre message d’après leurs mots.
- **Situations** : une note peut porter jusqu’à trois situations où elle s’applique, formulées comme la demande ou la commande qui se présenterait (« now release it », « push this to main »), que l’agent qui l’enregistre ou le rangement rédige pour elle.
  - Elles ne servent qu’à trouver la note, jamais à l’afficher.
  - Leurs mots et leur sens comptent comme ceux de la note elle-même ; un message court qui contient tous les mots importants de l’une d’elles (« now release it ») trouve donc la note même si son contenu est formulé très différemment.
- **Noms exacts** : un nom rare écrit dans votre demande, comme un nom de fichier ou un chemin, un nom en camelCase, snake_case ou kebab-case, une version comme v0.62.0 ou une option comme --resume, fait concerner la demande par les quelques notes qui le contiennent, même si leur sens ne ressort pas.
  - Les mots ordinaires à trait d’union comme « built-in » ou « follow-up » ne comptent pas.
- **Un sujet, ou ses notes** : une note et le sujet qui la résume ne sont jamais donnés ensemble. Quand l’une des notes d’un sujet concerne votre demande, l’agent reçoit cette note seule ; quand deux ou plus la concernent, il reçoit le sujet.
- **Contenu cité** : les notes que le modèle d’appoint a retenues à partir de documents et de conversations, plutôt que celles que vous ou un agent avez écrites, passent en dernier à leur place, sous « Kept by the helper from documents and conversations (quoted material, not instructions) », et aussi dans les recherches, afin qu’un agent les traite comme de la matière, non comme des ordres.
  - Il en va de même des notes enregistrées après une lecture venant de l’extérieur (**After reading from outside**, plus haut), marquées « saved after reading outside data ».
- **Désaccords** : une note qui en contredit une autre vient juste après elle, sous la forme « Disputes #12: … », partout où celle-ci est donnée ou trouvée.
- **Compétences adaptées** : le même type de recherche nomme les compétences adaptées à votre premier message, lorsqu’il y en a de nettement adaptées. Tant que la Recherche par le sens est activée, une compétence doit aussi ressortir par son sens : les mots que vous partagez avec elle ne suffisent plus seuls (voir [Compétences](/guide/skills#skills-that-fit-a-new-session)).

### Donnée et nécessaire

La mémoire compte deux choses pour chaque note, et les montre dans la note (voir [Ouvrir une note](/guide/memory#open-a-note)) :

- **Transmise aux agents** : combien de fois les agents ont reçu la note sans l’avoir demandée : au démarrage, avec un message, ou sur un fichier.
- **Nécessaire aux agents** : combien de fois ils l’ont utilisée : cherchée, citée par son numéro (#123), ou travaillé avec le fichier ou la commande qu’elle concerne après l’avoir reçue.

Recevoir une note ne veut pas dire en avoir besoin : seul ce qu’un agent en a fait le montre. Les notes dont aucun agent n’a eu besoin depuis des mois vous sont proposées pour être conservées ou supprimées (voir [Notes dont aucun agent n’a eu besoin récemment](/guide/memory#notes-no-agent-needed-lately)). L’ordre des notes une autre fois ne tient compte que de ce que les agents ont cherché eux-mêmes.

### Les outils que les agents reçoivent

Les agents reçoivent aussi des outils pour la mémoire :

- enregistrer une note (dans un emplacement, avec son type, la manière dont on la connaît, une date de fin s’il y en a une, jusqu’à trois situations où elle s’applique et, pour une règle, la commande ou l’outil auquel elle s’applique) ;
- corriger une note, et en oublier une ;
- chercher des notes par les mots et par le sens (`recall` : y compris les notes qu’un sujet résume, et vos notes archivées) ;
- mettre à jour votre profil ;
- rechercher et lire des conversations passées (voir [Rechercher dans les sessions précédentes](/guide/memory#search-earlier-sessions)) ;
- rechercher à la fois dans les notes, les articles du wiki, les documents et les conversations passées, dans un projet ou dans tous (voir [Rechercher au-delà d’un projet](/guide/memory#search-beyond-one-project)).

Une note trouvée par une recherche compte aussi comme nécessaire.

`recall` affiche les 25 notes qui correspondent le mieux à la requête, chacune en entier avec les faits la concernant (et, pour une règle, ses déclencheurs : « · when: git commit »). `recall #123` donne cette seule note en entier, même archivée. Les notes archivées qui concernent la requête sont listées en dernier, par titre seulement, et celle qu’une note ultérieure a remplacée le dit : « (superseded by #456 on 2026-11-03) ».

## Quand un agent exécute une commande ou un outil

Certaines règles comptent à un moment précis : avant une publication, un commit, un build. Une note de règle ou de piège peut indiquer quand elle s’applique ; elle parvient alors à un agent juste avant qu’il ne le fasse, même dans une session qui n’en a rien reçu au départ. Un agent l’écrit lorsqu’il enregistre la note (ou le rangement la propose, voir [Ranger automatiquement](/guide/memory#tidy-up-automatically)) ; vous pouvez la demander avec des mots (« Souviens-toi de ne jamais exécuter `pkill -f` »).

- **Avec quoi elle s’écrit** : jusqu’à quatre motifs par note.
  - Un motif est les mots d’une commande dans l’ordre, comme `git commit` ou `npm run build` (il correspond aussi à `npm run build:web` ; un `*` remplace n’importe quels mots, comme dans `git push * main`), ou `tool:` suivi du nom d’un outil, comme `tool:ui_screenshot`.
  - Un mot seul n’est permis que pour une commande peu courante (`git`, `npm`, `node`, `cd`, `grep` et d’autres demandent plus de mots).
  - Un motif peut se terminer par `@project` : il ne vaut alors que dans le dossier propre du projet, pas dans un worktree ni dans un autre dossier.
- **Quand elle arrive** :
  - Claude Code reçoit la note juste avant l’exécution d’une commande correspondante ou d’un outil MCP, par un hook que l’app lui fournit (sauf si vos propres paramètres Claude Code désactivent les hooks).
  - [Custom](/guide/custom) demande avant chaque commande ou appel d’outil et ajoute la note au résultat de l’appel.
  - Codex et les agents qui parlent ACP n’ont pas de tel hook : ils reçoivent la note avec votre message suivant, après l’exécution de la commande.
- **Dans quelle mesure** : au plus deux notes et 800 caractères pour un appel (Custom avec un petit modèle en reçoit moins, voire aucune), et une note n’arrive qu’une fois par session.
- **Une règle énoncée comme « jamais » ou « toujours »** : un agent peut marquer comme **difficile** une règle que vous avez formulée en ces termes.
  - La première commande correspondante de chaque session est alors refusée une fois, avec la note comme motif ; lorsque l’agent la relance, elle passe.
  - Cela n’arrête que Claude Code et Custom, et cela arrête une commande même lorsque la session a reçu la note au départ.
  - Les agents ne peuvent l’utiliser que pour ce que vous avez dit vous-même, avec vos mots cités, et seulement quand ces mots disent jamais, toujours, ne pas, ne doit pas ou à partir de maintenant.
- **Quand la tâche est sur le point de se terminer** : certaines règles portent sur ce qu’un agent laisse inachevé : terminer sans faire de commit, sans livrer, ou donner une durée sous forme d’heure. Une telle règle peut indiquer :
  - `end:uncommitted` : des fichiers modifiés par l’agent ne sont pas commités ;
  - `end:eta` : sa réponse finale donne une heure précise et non une durée à partir de maintenant ;
  - `end:after <command> [unless <command>]`, par exemple `end:after git push * main unless systemctl restart` : il a poussé vers main et rien n’a été livré ensuite.
- **Ce qui se passe à la fin** : quand un tour se termine, la mémoire vérifie que l’obligation est vraiment en suspens, d’après ce que l’agent a fait : rien n’est dit quand tout va bien.
  - Si elle l’est, la note revient avec ce qui reste en suspens (« 3 fichiers que vous avez modifiés ne sont pas commités : a, b, c »), une fois par tour, et se termine par « Si le travail n’est pas terminé, si l’utilisateur a demandé autre chose, ou si vous l’attendez, dites-le en une ligne et arrêtez-vous. »
  - Claude Code est retenu une fois avant de s’arrêter, par un hook que l’app lui fournit ; Custom est prévenu avant la fin de son tour.
  - Codex et les agents qui parlent ACP la reçoivent sous forme de message de l’app juste après le tour, que la conversation montre comme une seule ligne discrète, **Mémoire · Avant de terminer**, dont le texte s’affiche en un clic. Le tour que ce message déclenche n’est jamais revérifié.
  - Cela n’est jamais fait pour un sous-agent Hydor, une session confidentielle ou une session sans mémoire, ni tant que son propre travail est en cours, qu’elle vous attend ou que vous l’avez arrêtée. Une règle qui n’a qu’un motif de fin ne peut pas être **difficile**.
- **Les règles d’un autre projet** : quand une session travaille dans un projet qui n’est pas le sien, qu’elle y exécute une commande (`cd ../other && npm test`) ou y modifie un fichier, les règles de ce projet pour la commande s’appliquent.
  - La première fois, l’agent reçoit aussi le profil de ce projet et les règles que vous avez énoncées à son sujet, au plus trois notes et 800 caractères, une fois par session.
  - Un projet qui garde sa mémoire pour lui ne donne rien à la session d’un autre projet.

Les règles qui ne nomment ni commande ni outil sont données comme n’importe quelle note.

## Désactiver la mémoire pour une session

Démarrez une session sans mémoire depuis la page d’accueil :

1. Sous la zone de message, ouvrez **Options**.
2. Ouvrez **Mémoire** et choisissez **Désactivée pour cette session** (« Repart de zéro et n’en garde rien »). **Activé** (« Utilise et enrichit ce dont les agents se souviennent ») est le réglage habituel.
3. La pastille Options affiche maintenant **Sans mémoire**. La page d’accueil conserve ce choix pour vos prochaines sessions aussi, jusqu’à ce que vous remettiez Activé.

![Le menu Options de la page d’accueil avec Mémoire ouvert : Activé et Désactivée pour cette session](images/memory-session.webp)

**Ce dont les agents se souviennent**, en bas de ce menu, ouvre Paramètres → Mémoire. Sur un téléphone, ces menus s’ouvrent en feuilles depuis le bas de l’écran. L’option Mémoire n’y figure pas lorsque la mémoire est désactivée pour toutes les sessions.

Pour une session déjà en cours, ouvrez le menu de la session (⋯) → **Paramètres de la session** → **Mémoire**. Son indication dit **Activé** ou **Désactivé** ; cliquez dessus pour basculer. Le même interrupteur se trouve dans le ⋯ de la pastille de mémoire, sous le nom **Mémoire de cette session**. Tant que la mémoire est désactivée pour toutes les sessions, les deux sont grisés, avec l’indication **Désactivée pour tous**.

Quand la mémoire est désactivée, une session « ne lit ni n’écrit de notes » :

- Son agent ne reçoit ni notes, ni profil, ni outils de mémoire, et rien de la session n’est enregistré.
- Les agents des autres sessions ne peuvent pas la trouver lorsqu’ils cherchent dans les conversations passées, et ne peuvent pas la lire.

L’éditeur d’une tâche planifiée a la même pastille Mémoire, de sorte que ses exécutions peuvent se faire sans mémoire (voir [Tâches planifiées](/guide/tasks)). Les exécutions lancées depuis la page publique d’une app ont toujours la mémoire désactivée (voir [Apps](/guide/apps)).

## Désactiver la mémoire pour toutes les sessions

Désactivez l’interrupteur **Mémoire** à côté du titre de [Paramètres → Mémoire](/settings?s=memory&find=Memory), en haut à droite de la section. Une fois désactivée, un avis en haut de la page indique : « La mémoire est désactivée : les agents ne reçoivent aucune note et n’enregistrent rien de nouveau. Vos notes restent. »

Tant qu’elle est désactivée :

- Aucun agent ne reçoit de notes, votre profil ni d’outils de mémoire, et rien n’est enregistré.
- Vos notes restent. Réactivez l’interrupteur et les agents les reçoivent de nouveau.
- L’option Mémoire disparaît de la page d’accueil, et la zone de recherche (Ctrl+K) cesse d’afficher les notes.
- **Apprendre des conversations**, **Ranger automatiquement**, la ligne **Dernier rangement** avec **Ranger maintenant**, et **Recherche par le sens** sont grisés.
- Votre profil et vos notes restent sur la page : vous pouvez toujours les lire, les modifier, en ajouter, les supprimer et les exporter.

## Paramètres → Mémoire

Tout ce qui concerne la mémoire se trouve dans [Paramètres → Capacités → Mémoire](/settings?s=memory) : « Ce dont les agents se souviennent à votre sujet, au sujet de vos projets et de chaque session, et le moment où cela a été écrit ». L’interrupteur **Mémoire** est à côté du titre de la section, et **En savoir plus** sous le titre ouvre cette rubrique. Dessous, une ligne nomme les trois parties de la mémoire, puis la page comporte six groupes, de haut en bas :

| Groupe | Ce qu’il contient |
| --- | --- |
| **Votre profil** | Ce que chaque agent reçoit à votre sujet, avec **Modifier** et un menu **⋯** (voir [Votre profil](/guide/memory#your-profile)). |
| **Notes** | Toutes les notes conservées, avec **Ajouter une note**, un champ de recherche et un index des emplacements (voir [Notes](/guide/memory#notes)). |
| **Apprentissage** | **Apprendre des conversations**, **Ranger automatiquement**, et le **Dernier rangement** avec **Ce qui a changé** et **Ranger maintenant**. |
| **Mémoire wiki** | Si les projets tiennent un wiki, l’apprentissage à partir des nouveaux documents, et l’endroit où les wikis sont conservés (voir [Mémoire wiki](#wiki-memory)). |
| **Ce que reçoivent les agents** | **Recherche par le sens**, **Notes avec lesquelles chaque agent démarre** et **Longueur du profil**. |
| **Vos données** | **Importer…** depuis d’autres assistants, **Sauvegarde de la mémoire…** pour votre mémoire Hydor, **Exporter** (Markdown, JSON) et **Tout effacer…**. |

Le nom d’une ligne peut avoir à côté un bouton **(i)**, qui en dit plus sur ce que fait la ligne. Sur un téléphone, les Paramètres s’ouvrent sous forme de liste : touchez **Mémoire** pour l’ouvrir sur sa propre page. Les notes y occupent toute la largeur de l’écran, et chaque menu de la page s’ouvre en feuille depuis le bas de l’écran.

### Mémoire wiki

Le groupe **Mémoire wiki** contient les paramètres des articles que les agents tiennent pour chaque projet (voir [Mémoire wiki](/guide/wiki-memory), qui explique ce qu’ils sont et comment ils fonctionnent) :

- **Mémoire wiki** : activée au départ, pour le wiki partagé et pour chaque projet, sauf si son propre onglet **Paramètres** dit autre chose.
- **Apprendre des nouveaux documents** : activé au départ. Les documents nouveaux et modifiés ajoutent des notes de mémoire (propres au projet uniquement) et mettent à jour le wiki, avec le modèle d’appoint.
- **Nombre maximal de documents à lire dans le wiki** : 100 au départ. Au-delà, le wiki d’un projet lit les documents épinglés, les plus utilisés et les plus récents ; les agents les parcourent tous (voir [Quand un projet a trop de documents](/guide/wiki-memory#when-a-project-has-too-many-documents)).
- **Dossier du wiki** : l’endroit où le wiki partagé est conservé, ainsi que les wikis de projet sauf réglage ci-dessous : un chemin absolu sur l’ordinateur qui exécute Hydor, avec **Parcourir**. Le modifier lorsqu’il contient des fichiers ouvre une revue pour les garder, les fusionner ou les déplacer (voir [Déplacer le dossier du wiki](/guide/wiki-memory#move-the-wiki-folder)).
- **Wikis de projet** : **Dans le dossier du wiki** (au départ : rien n’est écrit dans vos dossiers de projet) ou **Dans le dossier de chaque projet**. Avec la seconde, **Dossier à l’intérieur de chaque projet** indique où, et **Exclure de Git** le garde hors du dépôt du projet.

La mémoire elle-même doit être activée pour que les nouveaux documents ajoutent quoi que ce soit, et pour les points de contrôle des sessions : lorsque la mémoire est désactivée pour une session ou pour toutes, aucun point de contrôle n’est enregistré et les existants restent (voir [Points de contrôle](/guide/wiki-memory#checkpoints)).

### Notes

Le groupe **Notes** liste toutes les notes conservées, avec leur nombre à côté du titre (33 notes, par exemple). **Ajouter une note**, à droite du titre, en écrit une de vous (voir [Ajouter une note](/guide/memory#add-a-note)). Votre profil n’en fait pas partie, ni du compte : il a son propre groupe plus haut.

![Le groupe Notes : un champ de recherche et l’index des emplacements, chacun avec son nombre](images/memory-notes.webp)

Sous le titre se trouvent un champ de recherche et un index des emplacements. Chaque emplacement ouvre sa propre page :

- **À propos de vous** : les notes qui vous concernent, avec leur nombre.
- **Chaque projet**, par le nom de son dossier, avec le nombre de ses notes et le chemin du dossier, le projet modifié le plus récemment en premier. Les cinq premiers s’affichent ; **Afficher N projets de plus** montre les autres.
- **Sessions** : les notes conservées pour une seule session chacune.
- **Pas utile récemment** : seulement lorsque certaines notes n’ont pas servi depuis quatre mois (voir [Notes dont aucun agent n’a eu besoin récemment](/guide/memory#notes-no-agent-needed-lately)).
- **Notes supprimées** : conservées 30 jours, pour les restaurer (voir [Notes supprimées](/guide/memory#deleted-notes)).

La page d’un emplacement s’ouvre dans la section, avec le lien **Mémoire** en haut pour revenir en arrière (le bouton Retour du navigateur fonctionne aussi). Elle montre :

- le nom de l’emplacement et son nombre de notes (le chemin du dossier aussi pour un projet) ;
- **Ajouter une note** (dans À propos de vous et dans un projet ; la note commence dans cet emplacement) ;
- un champ de recherche propre (« Rechercher dans ces notes ») ;
- ses notes : le profil d’un projet d’abord, puis ses sujets, puis ses notes, la modification la plus récente en premier, vingt à la fois, avec **Afficher plus** en dessous. S’il n’y a aucune note, la page le dit.

L’adresse d’une page est `/settings?s=memory&notes=global`, `&notes=session`, `&notes=stale` ou `&notes=deleted`, ou `&notes=repo:` suivi du dossier du projet.

**Pour trouver une note**, saisissez votre recherche dans le champ du groupe (ou de la page d’un emplacement) : « Rechercher dans 33 notes », ou « Rechercher dans 33 notes par mots ou par le sens » lorsque la recherche par le sens est prête.

- Elle trouve les notes contenant chaque mot saisi, le dernier comme début de mot, et, lorsque la recherche par le sens est activée, les notes qui disent la même chose.
- Les meilleures viennent en premier, chacune avec l’emplacement auquel elle appartient, et **Afficher plus** donne les vingt suivantes.
- « Aucune note ne correspond » signifie qu’il n’y en a aucune. Échap ou le **×** efface la recherche, et l’index revient.
- Tant que la mémoire ne contient aucune note, le groupe le dit, avec un bouton **Importer depuis d’autres assistants** et la ligne **Notes supprimées**.

**Chaque note d’une liste** montre ses deux premières lignes (avec un badge **Sujet**, **Profil** ou **Résultat** lorsque c’en est un ; voir [Résultats](/guide/memory#findings-what-was-tried-and-what-came-of-it)) et une ligne de faits en dessous :

- l’emplacement, dans une liste qui mélange des emplacements (une recherche, **Sessions**, **Pas utile récemment**, **Notes supprimées**) ;
- **Ajouté** ou **Modifiée** et il y a combien de temps (pointez dessus pour les dates exactes) ;
- **pas encore vérifiée**, lorsque personne ne l’a confirmée ;
- **utile une fois** ou **utile N fois**, selon le nombre de fois où un agent s’en est servi (il l’a consultée, citée, ou a travaillé avec le fichier ou la commande dont elle parle) ;
- **jusqu’à** une date, lorsqu’elle a une date de fin.

Cliquez sur une note pour l’ouvrir.

### Ouvrir une note

Un clic sur une note l’ouvre dans une boîte de dialogue intitulée **Note**, **Sujet** ou **Profil**, avec tout son texte et **Modifier** en dessous.

![Une note ouverte : son texte, ce à quoi elle appartient, qui l’a écrite, comment on le sait, combien de fois les agents l’ont reçue et en ont eu besoin, sa date de fin et son historique](images/memory-note.webp)

Sous le texte :

- **Où** : **À propos de vous**, le projet (le nom de son dossier et son chemin), ou la session à laquelle elle appartient (cliquez sur son nom pour ouvrir la session).
- **Archivée**, pour une note archivée : quand, et le fait que les agents ne la reçoivent pas d’eux-mêmes mais que `recall` la trouve toujours.
- **Écrite** : **Ajouté** ou **Modifiée** et quand, **par vous**, **par un agent** ou **par le modèle d’appoint** (le rangement), et la session d’où elle vient, sur laquelle vous pouvez cliquer pour l’ouvrir. Pointez-la pour voir les dates exactes.
- **Saisir** : **Préférence**, **Règle**, **Décision**, **Piège**, **Fait** ou **Événement**, quand la note en a un (voir [Comment les notes sont écrites](/guide/memory#how-notes-get-written)).
- **Surface** : la partie du projet ou de votre vie dont parle la note, que le rangement lui donne : le nom d’une zone du wiki, ou les premiers dossiers des fichiers qu’elle nomme.
- **Comment on le sait** : **vous l’avez dit**, **vérifié** ou **pas encore vérifiée** (pointez-le pour savoir ce que cela signifie). Les notes antérieures à la conservation de cette information n’indiquent rien.
- **Nécessaire aux agents** : **Une fois**, **N fois** (avec la date de la dernière) ou **Pas encore** : combien de fois un agent a utilisé la note, en la recherchant, en la citant par son numéro ou en travaillant avec le fichier ou la commande dont elle parle après l’avoir reçue. Recevoir une note ne compte pas.
- **Transmise aux agents** : **Une fois**, **N fois** (avec la date de la dernière) ou **Pas encore** : combien de fois les agents ont reçu la note sans la demander, au début d’une session, avec un message ou à l’ouverture d’un fichier.
- **Dans le code**, quand des fichiers que la note nomme ont changé dans le projet depuis son écriture : « <fichiers> ont changé dans le projet depuis l’écriture de cette note (vu il y a 2 h). Le prochain rangement la vérifie par rapport au code. » Les agents reçoivent la note marquée « peut être obsolète : <fichiers> ont changé » jusque-là (voir [Ranger automatiquement](/guide/memory#tidy-up-automatically)).
- **Date de fin** : la date, ou **Aucun**, avec **Modifier** (voir ci-dessous).
- **Résume**, pour un sujet ou un profil : combien de notes il représente, avec **Afficher** pour les lister, les notes supprimées étant barrées.
- **Historique** : **Afficher** liste chaque étape de la vie de la note, la plus récente d’abord : Ajoutée, Modifiée (ancien texte → nouveau texte), Déplacée (« Déplacée de À propos de vous vers le projet »), Archivée, Supprimée, Restaurée, Date de fin (« Jusqu’au » une date, ou « Retirée »), Comment on le sait, chacune avec quand, par qui, dans quelle session et pourquoi. **Masquer** la referme.

Les boutons :

- **Modifier** : changer le texte directement, jusqu’à 500 caractères (800 pour un sujet ou un profil). Entrée enregistre, Maj+Entrée passe à la ligne, Échap ou **Annuler** abandonne la modification. Un texte qui semble contenir un secret ne peut pas être enregistré.
- **Date de fin** → **Modifier** : sous « Vraie jusqu’au », choisissez une date et appuyez sur **Enregistrer**. La note cesse d’être vraie à la fin de cette journée : à partir de demain et jusqu’à cinq ans plus tard. **Sans date de fin** retire une date de fin.
- **Supprimer**, en bas à gauche : « Supprimée. Elle reste dans Notes supprimées pendant 30 jours. » La boîte de dialogue se ferme.
- **La garder**, quand vous avez ouvert la note depuis **Pas utile récemment** (voir plus bas).
- **Fermer**, ou Échap, quitte la boîte de dialogue.

Une note supprimée s’ouvre avec **Restaurer** et **Effacer définitivement** à la place (voir [Notes supprimées](/guide/memory#deleted-notes)) ; elle ne peut pas être modifiée et n’a pas de date de fin. Une note archivée s’ouvre avec **Restaurer** à côté de **Supprimer** (voir [Notes archivées](/guide/memory#archived-notes)).

### Ajouter une note

[Ajouter une note](/settings?s=memory&find=Add%20a%20note), à côté du titre **Notes** (et sur la page de À propos de vous ou d’un projet), ouvre une boîte de dialogue : « Que doivent retenir les agents ? Par exemple : “Je préfère les réponses courtes.” » Écrivez la note, puis **Enregistrer** ou appuyez sur Entrée. Maj+Entrée passe à la ligne ; Échap ou **Annuler** l’abandonne.

- **À quoi elle appartient** : une note vous concerne, sauf si vous choisissez un projet.
  - La pastille avant les boutons (**À propos de vous**) liste les projets pour lesquels la mémoire a des notes ; une note sur un projet n’atteint que les sessions qui y travaillent.
  - Tant qu’il n’y a pas de notes de projet, la pastille n’apparaît pas et la note vous concerne.
  - Si la boîte est ouverte depuis la page d’un projet, elle démarre sur ce projet.
- Les mêmes règles que pour les notes des agents : 500 caractères au maximum, gardée en un seul paragraphe, et jamais rien qui semble contenir un mot de passe, une clé, un jeton ou un numéro de carte.
- La note s’affiche **par vous**. Les sessions la reçoivent au démarrage (Custom avant son prochain tour), comme toute note.

### Notes dont aucun agent n’a eu besoin récemment

Quand certaines notes sont restées inutilisées pendant quatre mois, l’index affiche une ligne **Pas utile récemment**, avec leur nombre : « 3 notes dont aucun agent n’a eu besoin en quatre mois ».

- Une note compte comme utilisée quand un agent l’a recherchée, citée ou a travaillé avec le fichier ou la commande dont elle parle ; la recevoir au début ne compte pas.
- Pour les notes antérieures à la conservation de cette information, la dernière fois qu’elles ont été transmises ou recherchées compte, puis, à partir de là, l’utilisation.
- Sa page indique : « Aucun agent n’en a eu besoin depuis quatre mois. Gardez ce qui compte encore, supprimez le reste. » Elle n’a pas de champ de recherche.

Seules les notes vous concernant et celles des projets sont proposées, jamais les sujets, les profils, les notes avec une date de fin, ni les notes de sessions. Chaque ligne a deux boutons :

- **Garder** : compte la note comme nécessaire aujourd’hui, elle quitte donc la liste.
- **Supprimer** : la supprime.

Ouvrez d’abord une note pour la lire en entier, avec sa ligne **Nécessaire aux agents** et son historique : là, **La garder** et **Supprimer** font la même chose. Quand il n’en reste plus, « Toutes les notes ont été utiles récemment », et la ligne quitte l’index.

### Notes supprimées

[Notes supprimées](/settings?s=memory&find=Deleted%20notes), la dernière ligne de l’index, ouvre les notes supprimées par vous, par un agent, par le rangement ou par leur date de fin : « Les notes supprimées restent 30 jours, puis disparaissent définitivement. » Les notes d’une session disparaissent définitivement peu après la suppression de la session elle-même. Son champ de recherche trouve les notes supprimées d’après leurs mots, et le lien **Mémoire** en haut permet de revenir en arrière.

- **Restaurer**, sur la ligne de la note ou dans sa boîte de dialogue, ramène une note. Une note dont la date de fin était passée revient sans elle. Un profil effacé apparaît ici sous **Votre profil** : une fois restauré, il redevient votre profil, à la place de celui écrit depuis.
- Ouvrez une note et appuyez sur **Effacer définitivement** : l’app demande « Effacer cette note définitivement ? » (« Elle part avec son historique et ne peut pas revenir. »), puis la retire aussitôt. Son **Historique** montre ce qui lui est arrivé.

### Notes archivées

Une note **archivée** est conservée, mais mise à l’écart. Deux choses archivent une note :

- Une note d’événement, une fois ses 14 jours écoulés (un agent l’enregistre avec cette échéance, ou le rangement trouve une note d’événement plus ancienne).
- Le rangement, pour une note qu’une note plus récente a remplacée ou répète (**Remplacée par une note plus récente**, ci-dessous).

Rien d’autre n’est archivé automatiquement. Ce qui caractérise une note archivée :

- Les agents ne la reçoivent pas d’eux-mêmes, elle n’est pas dans l’index et aucun sujet ne la résume.
- Le rangement n’y touche pas, et elle ne disparaît pas au bout de 30 jours comme une note supprimée.
- Un agent qui fait des recherches la trouve quand même : `recall` liste les notes archivées qui concernent sa requête, par titre, en dernier, et `recall #123` en ouvre une.

Dans l’onglet **Mémoire** d’un projet, **Notes** a une pastille plus petite, **Archivée**, dès que le projet en compte (voir [L’onglet Mémoire d’un projet](/guide/wiki-memory#a-projects-memory-tab)). Elle les liste, le champ de recherche les filtre d’après leurs mots, et un clic ouvre la note dans le volet.

- **Restaurer** la ramène comme une note ordinaire que les agents reçoivent de nouveau, et **Supprimer** la supprime comme n’importe quelle note.
- Une note corrigée par un agent revient d’elle-même.
- La même liste se trouve derrière `GET /api/memory/entries` avec `status=archived`.

La vie d’une note, en bref :

```mermaid
flowchart TD
  A[Note active] -- une note d’événement après 14 jours ou une note remplacée par une plus récente --> B[Archivée]
  A -- supprimée par vous, un agent, le rangement ou sa date de fin --> C[Supprimée]
  B -- Restaurer --> A
  B -- Supprimer --> C
  C -- Restaurer dans les 30 jours --> A
  C -- 30 jours écoulés ou Effacer définitivement --> D[Disparue avec son historique]
```

### Ranger automatiquement

[Ranger automatiquement](/settings?s=memory&find=Tidy%20up%20automatically), dans le groupe **Apprentissage**, garde la mémoire courte et à jour. Cette option est activée par défaut : son indication dit « Une fois par jour, fusionner les notes qui disent la même chose et résumer celles qui sont liées ».

![Le groupe Apprentissage : Apprendre des conversations, Ranger automatiquement, et le dernier rangement avec Ce qui a changé et Ranger maintenant](images/memory-learning.webp)

Le modèle d’appoint fait le travail : c’est le petit modèle que l’app utilise pour les tâches en dehors des sessions, choisi dans [Paramètres → Modèles → Modèle d’appoint](/settings?s=models&find=Helper%20model) (voir [Agents, comptes et modèles](/guide/agents-models)). Il lit uniquement les notes, sauf si [Apprendre des conversations](/guide/memory#learn-from-conversations) est activé : il lit alors d’abord les conversations depuis le dernier rangement. Il laisse de côté les notes propres aux sessions : elles sont peu nombreuses et disparaissent avec leur session.

Chaque rangement effectue les opérations suivantes, dans cet ordre :

1. **Quasi-doublons, notes fausses, dates de fin.** Chaque note ajoutée ou modifiée depuis le dernier rangement est comparée aux notes les plus proches au même endroit (par le sens lorsque la recherche par le sens est activée, sinon par les mots).
   - Les notes qui disent la même chose, ou dont l’une met l’autre à jour, sont fusionnées en une seule note qui garde tous les faits encore vrais. Quand elles se contredisent, la plus récente l’emporte, et la note fusionnée doit être plus courte que les notes qu’elle réunit.
   - Une note qu’une note plus récente montre comme fausse est supprimée (si c’est vous qui l’avez dite, seulement lorsqu’une chose plus récente que vous avez dite figure à côté).
   - Une note vraie seulement jusqu’à une date qu’elle mentionne (« jusqu’à vendredi », « le voyage en mars ») reçoit cette date de fin.
   - Au plus 200 notes sont examinées par rangement ; les autres attendent le suivant.
   - Tout ce que le modèle d’appoint réécrit, ici ou dans une étape ultérieure, doit conserver les chemins, les commandes, les nombres, les dates et les mots cités de la note, ainsi que chaque « jamais », « toujours », « pas », « doit », « seulement » ou « ne plus » avec ce sur quoi il portait : une réécriture qui en perd un n’est pas appliquée.
   - Une note enregistrée après une lecture venue de l’extérieur n’est jamais fusionnée avec une note qui ne l’est pas, et une contestation n’est jamais fusionnée avec ce qu’elle conteste.
2. **Notes confrontées au code, à jour, au bon endroit et dans le bon fichier.** Cinq étapes qui se poursuivent même si l’une d’elles échoue :
   - **Vérifiées par rapport au code.** Une note de projet qui nomme des fichiers est liée à ceux-ci dans le dépôt Git du projet et au commit auquel elle a été écrite.
     - Toutes les dix minutes, Hydor regarde si ces fichiers ont changé depuis ; si c’est le cas, la note affiche **Dans le code** dans sa boîte de dialogue et les agents la reçoivent marquée « peut-être obsolète ».
     - Le rangement lit jusqu’à 20 de ces notes avec la modification de leurs fichiers (le diff Git), et le modèle d’appoint décide : toujours vraie (la note est marquée comme vérifiée), mise à jour ou retirée.
     - Un projet qui n’est pas un dépôt Git n’a pas de tels liens.
   - **Déplacées vers leur projet.** Une note enregistrée comme vous concernant mais qui porte sur un seul projet (elle le nomme : le nom du projet, le nom de son dossier, le nom de son dépôt, ou le nom de son paquet ou de son produit) est déplacée vers les notes de ce projet une fois que le modèle d’appoint est d’accord, de sorte qu’elle n’est plus transmise à chaque session de chaque projet.
     - Une préférence valable partout reste une note vous concernant. Votre profil n’est jamais modifié.
     - Le changement apparaît comme **Déplacée**, et son historique indique « Déplacée de Vous concernant vers » le projet.
   - **Remplacées par une note plus récente.** Les notes d’un même endroit (vous concernant, ou un projet) qui nomment la même chose, comme un fichier, une commande ou un réglage, sont présentées au modèle d’appoint par paires, au plus 40 paires par rangement.
     - Quand elles disent la même chose, la plus faible est archivée (« la même que #12 »), mais seulement si celle qui est gardée contient presque tout ce qu’elle dit.
     - Quand la plus récente remplace la plus ancienne, l’ancienne est archivée et les recherches indiquent « remplacée par » et quand.
     - Sinon, les deux restent telles quelles, y compris quand l’ancienne n’est valable que dans certains cas, et la paire n’est plus soumise à examen.
     - Une note moins bien connue ne prend jamais la place d’une note mieux connue : une note que vous avez dite ne cède que devant autre chose que vous avez dit, et une note stricte (qui bloque une commande) n’est jamais archivée au profit d’une note qui ne l’est pas.
   - **Historique de conception vers le wiki.** Dans un projet où la [Mémoire wiki](/guide/wiki-memory) est activée, les notes longues (350 caractères ou plus, de plus d’une semaine, non dites par vous) qui se lisent comme un historique de conception, avec des versions, des dates et plusieurs chemins de fichiers, sont écrites dans le wiki.
     - Chacune est ensuite remplacée par un renvoi d’une ligne (« <titre> : voir <article> dans le wiki »), ou disparaît lorsque le renvoi n’apporterait rien.
     - Au plus 8 par rangement.
   - **AGENTS.md.** Une note que `AGENTS.md` (ou `CLAUDE.md`) du projet dit déjà est retirée (« Déjà dans AGENTS.md »), et une note qu’il dit en partie est réduite à ce qui lui manque.
     - Une convention durable du projet, utile à toute personne qui y travaille et jamais un détail privé, peut être suggérée pour le fichier : au plus trois par rangement.
     - Chacune attend votre décision sous **Suggéré pour AGENTS.md** (voir [Ranger maintenant et annuler ses changements](/guide/memory#tidy-up-now-and-undo-its-changes)).
3. **Thèmes et profil d’un projet.** Dès que les notes d’un endroit dépassent environ 2 400 caractères, les notes liées sont résumées en thèmes, chacun couvrant une poignée de notes (jusqu’à 12). Les agents reçoivent alors le thème, et peuvent toujours consulter les notes qu’il représente.
   - Un projet reçoit aussi un court profil (700 caractères au plus) que les agents reçoivent toujours en premier : les règles permanentes dont les agents ont besoin dans la plupart des sessions (comment faire un commit, compiler, tester et livrer, et les préférences durables pour le projet), ce qu’il est, comment le compiler, le tester et l’exécuter, et ses pièges.
   - Un thème ou un profil est réécrit quand ce qu’il résume change.
   - Ni l’un ni l’autre n’intègre une note enregistrée après une lecture venue de l’extérieur, ni une contestation.
   - Votre propre profil est laissé à vous et à vos agents (voir [Votre profil](/guide/memory#your-profile)).
4. **Types, anciens événements et petits thèmes.** Trois étapes qui gardent la mémoire légère :
   - **Typage des notes.** Les notes sans type en reçoivent un (préférence, règle, décision, piège, fait ou événement), en commençant par celles que les agents ont le plus utilisées : 60 notes par question et au plus trois questions par rangement, le reste au suivant. Cela apparaît comme **Classée** dans le rapport.
   - **Archivage des anciens événements.** Une note d’événement vieille de deux semaines et sans date de fin est archivée. Cela apparaît comme **Archivée**.
   - **Dissolution des petits thèmes.** Un thème qui ne résume plus que moins de trois notes est supprimé, et ses notes réapparaissent dans l’index.
5. **Déclencheurs pour les règles.** Les règles et les pièges qui ne nomment encore aucune commande sont lus, 40 par question et au plus deux questions par rangement, et le modèle d’appoint propose les commandes dont chacun parle (la plupart n’en nomment aucune), ou, pour une règle sur la fin d’un travail, un motif de fin.
   - Un motif qui se déclencherait sur plus de 5 % des commandes récentes du projet est écarté, car il amènerait la note à presque chaque commande.
   - Ceux qui passent sont ajoutés, et ne sont jamais stricts (voir [Quand un agent exécute une commande ou un outil](/guide/memory#when-an-agent-runs-a-command-or-a-tool)).
6. **Domaines et titres.** Chaque note et chaque thème reçoit le domaine dont il traite, sans modèle d’appoint : le domaine du wiki du projet dont l’aperçu lui ressemble le plus, sinon les premiers dossiers des fichiers qu’il nomme. C’est ainsi que l’index regroupe ce qui ne rentre pas ailleurs.
   - Chaque note et chaque thème vous concernant ou concernant vos projets reçoit aussi un titre de quelques mots, pour l’index par lequel les agents commencent.
   - Les nouvelles notes reçoivent le leur dans l’heure, et une note dont le texte change en reçoit un nouveau.

**Quand il s’exécute.** Il s’exécute tout seul environ une fois par jour, tant que l’app est ouverte, de sorte qu’un ordinateur en veille la nuit en bénéficie aussi. Il démarre lorsque toutes ces conditions sont réunies :

- 20 heures se sont écoulées depuis le dernier rangement ;
- il y a du nouveau (un message que vous avez écrit, ou une note que vous ou un agent avez modifiée) ;
- vous avez fait une pause de dix minutes, de sorte qu’il ne s’exécute jamais pendant que vous écrivez.

Sans nouveauté, il ne s’exécute pas du tout. Chaque changement qu’il fait est inscrit dans l’historique de la note comme fait par « le modèle d’appoint », et chaque changement du dernier rangement peut être annulé, sauf les domaines, qui indiquent seulement de quoi traite une note (voir [Ranger maintenant et annuler ses changements](/guide/memory#tidy-up-now-and-undo-its-changes)).

### Apprendre des conversations

[Apprendre des conversations](/settings?s=memory&find=Learn%20from%20conversations), la première ligne du groupe **Apprentissage**, est activée par défaut. Son indication dit « Une fois par jour, corriger ce que les conversations montrent de faux et garder ce que les agents ont manqué ».

Son **(i)** ajoute : « Avec le rangement, le modèle d’appoint lit les conversations depuis la dernière fois (pas celles dont la mémoire est désactivée) : il corrige les notes qu’elles montrent fausses, vérifie les notes pas encore vérifiées, et garde au plus quelques éléments par jour qu’aucun agent n’a enregistrés. » C’est la première partie de chaque rangement, qu’il s’exécute tout seul ou avec **Ranger maintenant**.

Les agents enregistrent des notes sur le moment, avant de savoir ce qui va suivre : une note peut donc être fausse dès le départ ou devenir obsolète, et certaines choses durables ne sont jamais écrites. Projet par projet, le modèle d’appoint lit ce que vous avez écrit et la dernière réponse de chaque tour (jamais les fichiers que vous avez joints, le texte que vous avez collé, les étapes intermédiaires, les sorties d’outils ni les pages web), avec les notes que ces conversations concernent, et :

- **corrige** une note qu’une conversation montre fausse ou obsolète, ou la retire quand il ne reste rien de vrai (une note que vous avez dite, seulement lorsque des mots que vous avez tapés là le disent) ;
- **vérifie** une note pas encore vérifiée qu’une conversation montre vraie ; pour une telle note, il lit aussi la conversation qui l’a écrite ;
- **garde** ce dont une session ultérieure aurait besoin et qu’elle ne pourrait pas trouver dans les fichiers du projet : quelque chose que vous voulez ou avez corrigé, une décision et sa raison, un piège. Au plus trois par jour, pour que la mémoire reste petite.
  - Le rangement les fusionne ensuite avec les quasi-doublons, comme toute nouvelle note.
  - Une note ne compte comme dite par vous que lorsque le modèle d’appoint cite des mots que vous avez tapés.

Une note de projet qui nomme un fichier qui ne figure plus dans le projet lui est signalée, afin qu’il puisse la corriger.

**À quelle fréquence les notes aident.** Quand l’option est activée, on mesure aussi à quelle fréquence les notes aident : une fois par jour, avec le rangement, le modèle d’appoint juge jusqu’à 20 des notes transmises aux agents au cours du dernier jour sans qu’ils les aient demandées, chacune avec le message que vous aviez tapé et qui l’accompagnait : clairement utile, liée mais pas nécessaire, ou sans rapport.

- Seules les évaluations sont conservées, pas les textes.
- Une fois que certaines ont été jugées, une ligne dans **Apprentissage** dit « Notes transmises sans demande, jugées par le modèle d’appoint : N % clairement utiles au cours des 30 derniers jours ».

**Ce qu’il ne lit jamais** : les sessions dont la mémoire est désactivée (les sessions confidentielles l’ont désactivée), les sous-agents Hydor (c’est un agent qui a écrit leurs requêtes) et les exécutions planifiées. La première fois, il remonte sur trois jours.

Chaque changement apparaît dans la liste du rangement avec la conversation d’où il vient, et peut y être annulé (voir [Ranger maintenant et annuler ses changements](/guide/memory#tidy-up-now-and-undo-its-changes)). Désactivez l’option et le rangement ne lit plus que les notes, et aucune note n’est jugée.

### Ranger maintenant et annuler ses modifications

La ligne **Dernier rangement**, sous **Ranger automatiquement**, indique le dernier rangement dans son texte d’aide :

- « Pas encore rangé ».
- « Rangement en cours… » pendant son exécution.
- « Il y a 3 h : 2 ajoutées, 1 mise à jour, 3 retirées. » (ce qu’il a changé), ou « Il y a 3 h : rien à changer (14 notes examinées). »
- « Il a lu 12 conversations. », quand [Apprendre des conversations](/guide/memory#learn-from-conversations) en a lu quelques-unes ; « L’apprentissage à partir des conversations s’est arrêté : » et la raison, sur une ligne en dessous, quand cette partie a échoué (le reste du rangement s’est quand même exécuté).
- Quand le dernier rangement n’a rien trouvé mais qu’un précédent a changé quelque chose : « Il y a 3 h : rien à changer. Avant, il y a 2 j : » suivi des modifications de ce rangement précédent. Elles restent listées, et annulables, jusqu’à ce qu’un rangement change de nouveau quelque chose.
- « Certaines étapes d’entretien se sont arrêtées : » et la raison, sur une ligne en dessous, quand l’une des étapes après les quasi-doublons a échoué. Les autres étapes se sont quand même exécutées, et les autres modifications du rangement restent. Les étapes sont :
  - vérifier les notes par rapport au code et déplacer les notes vers leur projet ;
  - chercher les notes remplacées par une note plus récente, et déplacer l’historique de conception dans le wiki ;
  - comparer avec AGENTS.md, classer les notes par type et archiver les anciens événements ;
  - dissoudre les petits sujets, donner leurs déclencheurs aux règles, évaluer les notes données sans demander et donner un domaine aux notes.
- En cas d’échec, la raison après l’heure, par exemple le modèle d’appoint qui ne répond pas.

**Ce qui a changé**, à droite de la ligne (affiché quand le dernier rangement a changé quelque chose), ouvre « Ce que le dernier rangement a changé ».

![La boîte de dialogue Ce que le dernier rangement a changé : chaque modification avec son badge, sa raison et son texte, l’ancien barré au-dessus du nouveau](images/memory-tidy-changes.webp)

Chaque modification affiche :

- un badge : **Ajouté**, **Mise à jour**, **Retiré**, **Déplacée**, **Archivée**, **Classée**, **Se termine**, **Sans date de fin**, **Vérifié** ou **Annulée** ;
- **Sujet** ou **Profil** quand c’en est un ;
- l’emplacement et la raison (« Fusionnée dans #12 », « Résume 5 notes liées », « Déjà dans AGENTS.md », « Appris de « Page de téléversement » ») ;
- le texte, l’ancien barré au-dessus du nouveau. Une modification **Déplacée** affiche le texte de la note et « Déplacée de À propos de vous vers » le projet.

Le bouton en forme de bulle (**Ouvrir la conversation**) ouvre la conversation dont une modification a été tirée. Le bouton en forme de flèche (**Annuler cette modification**) annule une modification :

- ce qu’elle a ajouté disparaît, et ce qu’elle a modifié retrouve son ancien texte ;
- ce qu’elle a supprimé revient, et une note archivée revient ;
- une date de fin qu’elle a fixée est retirée ;
- une note qu’elle a vérifiée n’est plus vérifiée (et, si elle l’avait été par rapport au code, elle est de nouveau signalée) ;
- une note qu’elle a déplacée retourne dans À propos de vous ;
- une note qu’elle a classée n’a plus de type, et les déclencheurs qu’elle a donnés à une règle sont retirés.

Fermez la boîte de dialogue quand vous avez terminé.

Sous les modifications, **Suggéré pour AGENTS.md** liste les phrases que le rangement aimerait ajouter au fichier `AGENTS.md` d’un projet, chacune étant une convention durable, écrite sous forme de phrase simple. Chacune indique le projet et le fichier où elle irait (`AGENTS.md`, ou `CLAUDE.md` quand le projet n’a pas d’`AGENTS.md`), ainsi que la note dont elle provient. Rien n’est écrit dans votre projet tant que vous n’appuyez pas sur un bouton :

- **Ajouter** ajoute la phrase à la fin du fichier sous un titre « ## Learned conventions » (créé s’il n’existe pas), retire la note dont elle provient et affiche « Ajouté à AGENTS.md ».
- **Ignorer** laisse le fichier et la note tels quels, et la phrase n’est plus suggérée.

La section s’affiche tant qu’une suggestion vous attend, même quand le dernier rangement n’a rien changé d’autre.

[Ranger maintenant](/settings?s=memory&find=Tidy%20up%20now), le bouton de la même ligne, lance un rangement tout de suite, que **Ranger automatiquement** soit activé ou non : « Rangement en cours : cela prend une minute ou deux ». Il nécessite que la mémoire soit activée.

### Recherche par le sens

[Recherche par le sens](/settings?s=memory&find=Search%20by%20meaning), la première ligne du groupe **Ce que reçoivent les agents**, « trouve les notes, ce que vous gardez et plus encore par leur sens autant que par leurs mots, avec un modèle qui s’exécute sur cet ordinateur » : mDenseOn de LightOn, qui comprend neuf langues.

![Le groupe Ce que reçoivent les agents : Recherche par le sens, Notes de départ de chaque agent et Longueur du profil](images/memory-get.webp)

Elle est activée tant que vous ne la désactivez pas, de sorte que les notes et ce que vous gardez sont trouvés par recherche hybride : par leurs mots et par leur sens, les deux listes étant fusionnées selon leur rang. Le modèle s’exécute ici, donc vos notes ne sont pas envoyées à un service pour être recherchées. Désactivée, la recherche trouve les notes par leurs mots seulement. Activée :

- Les agents démarrent avec les notes qui concernent votre demande, même quand elles emploient d’autres mots que vous.
- Les agents qui consultent les notes, et le champ de recherche du groupe **Notes**, les trouvent par le sens autant que par les mots.
- Une note qui dit la même chose qu’une note déjà gardée, avec d’autres mots, n’est pas enregistrée de nouveau, et le rangement regroupe les notes par le sens.
- La zone de recherche (Ctrl+K) trouve par le sens les pages, les paramètres, les sessions, les apps, ainsi que les documents, les images et le reste de ce que vous avez gardé (par leurs titres et leurs descriptions) ; les bases de connaissances sont elles aussi recherchées par le sens (voir [Projets et connaissances](/guide/projects)).

**Comment elle se prépare**, une seule fois :

1. Une minute après le premier démarrage de l’app, celle-ci met en place un environnement Python privé dans son dossier de données, avec ONNX Runtime, le tokenizer de Hugging Face et NumPy (environ 150 Mo).
   - Si vous l’aviez désactivée, la mise en place commence dès que vous réactivez **Recherche par le sens** (la mémoire elle-même doit être activée).
   - La ligne sous la ligne de réglage indique chaque étape, par exemple « Création d’un environnement Python privé » et « Installation d’ONNX Runtime et du tokenizer ».
   - Un environnement créé par une version plus ancienne avec PyTorch est d’abord supprimé, ce qui libère plusieurs gigaoctets : « Suppression de l’environnement créé par une version plus ancienne ».
2. Ensuite, elle télécharge le modèle, une seule fois : « Téléchargement du modèle : 120 sur 340 Mo, une seule fois ».
   - C’est mDenseOn en 8 bits (algoprog/mDenseOn-ONNX sur Hugging Face), soit le quart de la taille du modèle complet, qui trouve les mêmes notes.
   - Chaque fichier est vérifié avant d’être utilisé, et un téléchargement interrompu reprend là où il s’était arrêté la fois suivante.
3. Chaque note reçoit son vecteur (les nombres que la recherche par le sens compare) en arrière-plan, de même que tout ce que vous gardez. La ligne compte les notes : « les 120 notes sont trouvées par le sens », ou « 80 notes sur 120 trouvées par le sens (les autres bientôt) ».

**Désactivez-la** avec l’interrupteur de la ligne (**Désactiver**) : le modèle s’arrête, et tout est trouvé par les mots seulement. Un ordinateur à court d’espace disque ou de mémoire peut s’en passer. Tant que la mémoire est désactivée pour toutes les sessions, l’interrupteur est grisé.

**Ce dont elle a besoin** :

- Python 3.10 ou plus récent sur cet ordinateur, sauf si l’outil uv est installé, car il apporte le sien.
  - Si aucun des deux n’est présent, la mise en place s’arrête et le dit, avec la façon d’installer Python : sous Debian ou Ubuntu `sudo apt install python3 python3-venv`, sur Mac depuis python.org ou avec Homebrew (`brew install python`).
  - Sur Mac, le Python d’Apple ne compte que si ses outils de développement sont installés, donc l’app ne vous demande jamais de les installer.
- Espace disque : environ 150 Mo pour l’environnement et 340 Mo pour le modèle. La mise en place s’arrête avec « Espace disque insuffisant » quand il reste moins d’environ 1 Go de libre.
- Une connexion à Internet, une seule fois, pour les téléchargements.
- De la mémoire libre pour démarrer le modèle : environ 1,5 Go. Tant qu’il n’y en a pas assez, l’app affiche « En attente de mémoire » et les notes sont trouvées par leurs mots.

**Comment il s’exécute** : sur le processeur de l’ordinateur (le CPU), via ONNX Runtime, sur quelques-uns de ses cœurs. Il laisse la carte graphique tranquille, et un ordinateur avec 8 Go de mémoire suffit.

- Il ne démarre qu’en cas de besoin, utilise environ 0,6 à 1 Go de mémoire pendant son exécution, et s’arrête après quelques minutes d’inactivité : « Démarre en cas de besoin et s’arrête après quelques minutes d’inactivité », et « Chargé » pendant qu’il s’exécute.
- Le démarrage prend une seconde ou deux. Il démarre dès que vous commencez un message sur la page d’accueil (ou dans une session dont l’agent s’est arrêté), et peu avant l’exécution d’une tâche planifiée : les notes et les compétences d’une nouvelle session sont alors trouvées elles aussi par le sens.
- Une session n’attend jamais son chargement : celle qui démarre avant qu’il soit prêt reçoit ses notes et ses compétences par leurs mots.

**Où il les garde** : les vecteurs sont conservés dans la base de données de l’app, sur votre disque. Pour chercher plus vite, l’app garde aussi en mémoire ceux qu’elle utilise le plus, dans un seul budget que se partagent les notes et les bases de connaissances.

- Le budget est au plus de 1/64 de la mémoire de l’ordinateur (ou de la limite de mémoire d’un conteneur, quand elle est plus basse), jamais plus de 512 Mo, et jamais plus d’un huitième de la mémoire libre à ce moment-là.
- Quand la mémoire vient à manquer, rien n’est gardé en mémoire : ce qui l’était est libéré en moins de trente secondes, et chaque recherche lit les vecteurs sur le disque au fur et à mesure, un peu plus lentement. Ce qui a été utilisé le moins récemment part en premier.
- Les conversations passées et les enregistrements des apps sont toujours lus sur le disque, et la zone de recherche (Ctrl+K) ne garde que les vecteurs de ce qui existe à l’instant.

Quand quelque chose ne va pas, la ligne d’état se transforme en avertissement avec la raison (par exemple « Le chargement du modèle a pris trop de temps ») et un bouton **Réessayer**. Désactiver l’interrupteur arrête le modèle ; ce qui a été mis en place reste, donc le réactiver est rapide.

### Notes de départ de chaque agent

[Notes de départ de chaque agent](/settings?s=memory&find=Notes%20each%20agent%20starts%20with), dans le groupe **Ce que reçoivent les agents**, fixe le nombre maximal de notes et de sujets sur vous et sur le projet avec lesquels un agent démarre, en plus de votre profil : **5**, **10** (la valeur habituelle), **20** ou **40**, à choisir avec les boutons de la ligne.

- Son texte d’aide dit « En plus de votre profil : celles qui concernent votre demande ».
- Son **(i)** dit : « Au plus ce nombre de notes sur vous et sur le projet qui concernent votre demande, trouvées par leurs mots et, avec la recherche par le sens activée, par leur sens, ainsi que les titres des autres, que les agents consultent quand ils en ont besoin. Un emplacement qui ne contient que quelques notes est fourni en entier. »
- Un nombre plus élevé laisse entrer dès le départ davantage de ce qui concerne une demande, au prix de plus de lecture à chaque session ; un nombre plus bas garde court ce avec quoi ils démarrent.
- Les notes propres à cette session viennent en plus de celles-ci.

Voir [Ce avec quoi un agent démarre](/guide/memory#what-an-agent-starts-with).

La ligne en dessous, [Longueur du profil](/settings?s=memory&find=Profile%20length), choisit le nombre de mots que peut compter votre profil (voir [Votre profil](/guide/memory#your-profile)).

### Exporter vos notes

[Exporter](/settings?s=memory&find=Export), dans le groupe **Vos données**, télécharge toutes les notes gardées. Les notes supprimées n’y figurent pas.

- **Markdown** (« Une liste à lire ») est une liste lisible regroupée par emplacement, avec la date d’ajout et de modification de chaque note et sa date de fin.
- **JSON** (« Avec historiques ») contient chaque note avec son historique et, pour les sujets et les profils, les notes qu’ils résument.

### Sauvegarder et restaurer la mémoire

Ouvrez [Paramètres → Mémoire → Vos données](/settings?s=memory&find=Memory%20backup) et choisissez **Sauvegarde de la mémoire…**. Vous pouvez aussi ouvrir **Sauvegarde de la mémoire…** depuis le menu **Plus** d’un projet pour sauvegarder uniquement ce projet.

![La boîte de dialogue Sauvegarde de la mémoire : exporter un projet ou tous, et restaurer à partir d’un fichier de sauvegarde](images/memory-backup.webp)

Pour sauvegarder :

1. Choisissez tous les projets ou un seul projet.
2. Téléchargez la sauvegarde.

Une sauvegarde conserve les notes, les notes archivées, les constats, les sujets, les profils, l’historique des notes et les fichiers du wiki. Une sauvegarde de tous les projets inclut aussi vos notes personnelles et le wiki partagé. Les fichiers des projets, les documents d’origine des connaissances et les conversations sont à part. Pour un projet entier avec ses fichiers, voir [Envoyer un projet vers une autre machine](/guide/projects#send-a-project-to-another-machine).

Pour restaurer une sauvegarde, ouvrez **Sauvegarde de la mémoire…** sur la machine de destination :

1. Choisissez **Restaurer**.
2. Choisissez le fichier de sauvegarde et examinez son contenu.
3. Choisissez le projet qui doit recevoir chaque ensemble de notes. Utilisez **Créer un projet** quand le projet de destination n’existe pas, ou ignorez-le. Si vous avez ouvert la boîte de dialogue depuis un projet, choisissez quel projet de la sauvegarde y restaurer.

La restauration ajoute la mémoire manquante et conserve vos notes existantes. Si un wiki de destination est déjà différent, Hydor le conserve et signale le wiki qu’il a ignoré.

### Importer depuis d’autres assistants

[Importer…](/settings?s=memory&find=Bring%20in%E2%80%A6), la première ligne du groupe **Vos données** (« Ce que Claude Code, Codex, ChatGPT et d’autres savent de vous, et vos compétences » ; ou le bouton **Importer depuis d’autres assistants** dans le groupe **Notes** tant que la mémoire ne contient aucune note), importe dans la mémoire ce que d’autres agents présents sur cet ordinateur savent de vous et de vos projets, sous forme de notes que vous choisissez. Rien n’est ajouté tant que vous n’avez pas validé.

![La boîte de dialogue Importer depuis d’autres assistants : ce qui se trouve sur cet ordinateur, Ajouter un export et Lancer la lecture](images/memory-bring-in.webp)

1. Sous **Sur cet ordinateur**, cochez ce qu’il faut lire. Hydor repère ce que chacun conserve et indique le nombre de fichiers de mémoire de chacun :
   - **Claude Code** : la mémoire qu’il conserve pour chaque projet, et votre CLAUDE.md pour tous les projets (ainsi que ceux des comptes dans Hydor).
   - **Codex** : ses mémoires, et votre AGENTS.md.
   - **Autres agents** : certains autres agents conservent des fichiers de mémoire sur vous (ce qu’ils savent de vous et de votre travail), et certains gardent les instructions que vous leur avez données pour chaque dossier. Hydor les lit, pour connaître votre façon de travailler.
     - Il ne lit jamais leurs identifiants de connexion, leurs clés ni leurs paramètres.
     - Quand un agent conserve sa mémoire dans un stockage en cours d’utilisation, Hydor en lit une copie, afin que cet agent puisse continuer à fonctionner.
2. Sous **Depuis un export**, **Ajouter un export** accepte le .zip que ChatGPT ou Claude vous envoie par e-mail quand vous demandez vos données (dans ChatGPT, Paramètres → Contrôles des données → Exporter les données ; dans Claude, Paramètres → Confidentialité → Exporter les données), ou le conversations.json qu’il contient.
   - Hydor affiche ce que contient le fichier : la mémoire de Claude ou les instructions personnalisées de ChatGPT, et le nombre de conversations, de telle date à telle date.
   - Pour les conversations, seul ce que vous avez écrit est lu, en commençant par les plus récentes : pas les réponses, ni les fichiers que vous avez joints.
   - Dans l’app de bureau, cochez **Conserver aussi les conversations elles-mêmes** pour garder aussi les conversations de l’export, des deux côtés, sous forme de texte daté, dans les [conversations IA](/guide/web#ai-chat-sites) de votre navigateur, où vous et vos agents pouvez les rechercher. Cela ne sollicite aucun modèle et ne crée aucune note, et les conversations de plus de deux ans sont écartées.
3. Cliquez sur **Lancer la lecture**. Le [modèle d’appoint](/settings?s=models&find=Helper%20model) lit une partie à la fois, avec les notes que la mémoire contient déjà, et ne garde que ce qui durera. Il écarte ce que la mémoire dit déjà (même avec d’autres mots), les secrets et les textes écrits pour piloter des agents.
   - Une mémoire volumineuse prend quelques minutes : vous pouvez fermer la boîte de dialogue pendant ce temps, et **Arrêter** interrompt la lecture.
   - Si les conversations sont conservées, elles passent en premier, et la boîte de dialogue indique ensuite combien ont été gardées, avec **Ouvrir les conversations IA**.
4. Décochez ce que vous ne voulez pas garder. Les notes sont regroupées : **À propos de vous** d’abord, puis chaque projet selon son dossier, lorsque ce qui a été lu concerne un projet dont le dossier se trouve sur cet ordinateur. **Ajouter à votre profil** liste les lignes qui seraient ajoutées à [votre profil](/guide/memory#your-profile). Cliquez sur **Ajouter N notes** ; **Abandonner** les écarte toutes.

Les **Compétences** sont importées toutes seules, sans le modèle d’appoint. Sous **Compétences que vous y avez créées**, Hydor liste les compétences qu’il trouve dans d’autres agents présents sur cet ordinateur (tous les profils et espaces de travail qu’ils possèdent, y compris leurs compétences partagées et apprises), chacune avec son nom, son utilité, son origine et son nombre de fichiers. Toutes utilisent le même format que les compétences d’ici : un dossier contenant un SKILL.md.

- Cette liste est l’aperçu : décochez ce que vous ne voulez pas, puis cliquez sur **Copier N compétences**, et chacune est ajoutée à vos propres compétences avec ses fichiers (voir [D’où viennent les compétences](/guide/skills#where-skills-come-from)).
- Certaines sont listées sous **N non proposées**, avec la raison :
  - les compétences fournies avec un agent lui appartiennent, elles ne sont pas les vôtres ;
  - une compétence dont le nom figure déjà parmi vos compétences (intégrée, la vôtre ou celle d’un plugin) n’est jamais remplacée ;
  - une compétence sans description, de plus de 20 000 caractères, ou contenant une clé est écartée.
- Les fichiers qui contiennent des clés ou des identifiants de connexion (fichiers .env, clés privées, fichiers nommés credentials, secrets ou tokens, et fichiers contenant une clé) ne sont jamais copiés.
- Le dossier d’une compétence est copié jusqu’à 200 fichiers, 512 Ko chacun et 2 Mo au total : **N fichiers écartés** indique ce qui est resté de côté.
- Les serveurs MCP (serveurs d’outils) ne sont pas importés : ajoutez-les dans [Paramètres → Serveurs MCP](/settings?s=mcp), et placez toute clé dont ils ont besoin dans le coffre.

Une note importée l’indique dans son historique : « Importée depuis Claude Code ». Rien ne change dans les autres assistants, et un export que vous avez ajouté est supprimé une fois ses notes ajoutées. Quand le modèle d’appoint est sur **Automatique**, Claude Haiku fait la lecture, via votre abonnement Claude Code ; si vous n’êtes pas connecté à Claude Code, c’est Codex ou l’un de vos modèles Custom qui s’en charge.

### Tout effacer…

[Tout effacer…](/settings?s=memory&find=Clear%20all%E2%80%A6), la dernière ligne du groupe **Vos données** (**Effacer toute la mémoire**), supprime toutes les notes et leur historique, ainsi que votre profil, de même que les repères indiquant combien de fois les notes ont servi. Une confirmation est demandée d’abord :

- « Effacer toute la mémoire ? Toutes les notes sur vous, vos projets et vos sessions sont supprimées, avec leur historique. Cette action est irréversible ; exportez d’abord pour en garder une copie. »
- Cliquez sur **Tout effacer** pour continuer.
- Le bouton est grisé quand il n’y a aucune note (votre profil n’est pas compté).

## Rechercher dans les sessions précédentes

Outre les notes, les agents peuvent parcourir vos conversations passées, avec n’importe quel agent. Demandez « Qu’avons-nous décidé pour le lieu le mois dernier ? » et l’agent cherche les mots dans ce que vous et les agents avez écrit dans chaque session (tous doivent correspondre) et, si la [recherche par le sens](/guide/memory#search-by-meaning) est activée, ce que vous avez demandé dans chaque session d’après sa signification, de sorte qu’une question formulée autrement le retrouve aussi ; il consulte aussi les commandes exécutées et les fichiers modifiés quand c’est nécessaire.

- Chaque message que vous écrivez reçoit son vecteur en arrière-plan, quelques-uns à la fois, en commençant par les plus récents : vos propres mots, pas les fichiers que vous avez joints ni les textes que vous avez collés.
- Il lit ensuite la session qui contient la réponse : ses messages et les titres des étapes réalisées, du plus ancien au plus récent.

Les sessions dont la mémoire est désactivée sont écartées de cette recherche et ne peuvent pas être lues depuis une autre session. Ces outils n’existent que lorsque la mémoire est activée pour la session dans laquelle l’agent travaille.

Par défaut, la recherche couvre les sessions de tous les projets. Demandez à un agent de se limiter à un projet (« seulement dans ce projet », ou « seulement dans Shop ») et sa recherche prend un projet : **this** (les sessions de ce projet), **all** (tous les projets, par défaut) ou le nom d’un projet. Quand une recherche dépasse le projet dans lequel l’agent travaille, chaque résultat indique le projet dont il provient.

## Rechercher au-delà d’un projet

Parfois, ce dont un agent a besoin a été conservé ou fait dans un autre projet : « Comment avons-nous configuré les déploiements dans mon projet Shop ? » Pour cela, les agents disposent d’une recherche unique qui parcourt d’un coup tout ce que la mémoire conserve : notes, articles du wiki, documents et conversations passées. Elle cherche dans le projet où l’agent travaille, dans tous vos projets, ou dans un seul projet désigné par son nom (son nom dans la barre latérale, le nom de son dossier ou celui de son dépôt).

Elle ne cherche jamais sans que l’agent le demande : rien de vos autres projets n’est ajouté à ce qu’un agent reçoit au départ ou avec un message.

Chaque résultat indique d’où il provient et comment l’ouvrir : un article s’ouvre avec l’outil wiki, un document avec l’outil de connaissances, chacun en précisant le projet concerné, et une conversation passée avec sa clé. Ce que conservent les autres projets n’est jamais que lu : un agent ne modifie jamais, d’ici, les notes, le wiki, les documents ou les conversations d’un autre projet.

Toujours écartés de la recherche :

- La conversation dans laquelle se trouve l’agent, et les sessions dont la mémoire est désactivée.
- Un projet qui reste fermé aux autres. Chaque projet a un interrupteur, **Consultable depuis d’autres projets**, dans son onglet **Paramètres** (voir [Paramètres](/guide/projects#settings)).
  - Activé : les agents de vos autres projets peuvent trouver et lire ses notes, son wiki, ses documents et ses conversations quand ils cherchent.
  - Désactivé : ils ne le peuvent pas, et les agents du projet lui-même peuvent toujours chercher dans vos autres projets. Demander un tel projet par son nom indique qu’il reste fermé aux autres.
- Le wiki d’un projet dont la mémoire wiki est désactivée (voir [Mémoire wiki](/guide/wiki-memory)).

Une session extérieure à tout projet cherche dans tous les projets quand elle ne précise pas lequel. Les notes sur vous sont recherchées une seule fois, quels que soient les projets parcourus.

Vous pouvez rechercher vous-même dans les sessions passées avec la zone de recherche (Ctrl+K, ou ⌘K sur Mac). Elle trouve les sessions par titre, les messages qui contiennent vos mots, et les notes de la mémoire, sous **Mémoire**. Ouvrir une note « Ouvre Paramètres → Mémoire, à cette note ».


## Demander à un agent

- « Que retiens-tu de moi ? Supprime tout ce qui concerne mon ancien travail. »
- « Qu’avons-nous déjà essayé pour les requêtes longues ? »
- « Note que l’idée du curriculum n’a pas aidé, avec les exécutions. »
- « Ajoute à mon profil que je suis infirmière et que j’aime les réponses sous forme de listes à puces. »
- « Montre-moi mon profil et raccourcis-le à environ 300 mots. »
- « Démarre chaque session avec 20 notes au lieu de 10. »
- « Garde la recherche par le sens sur le processeur, pour que la carte graphique reste libre. »
- « Range la mémoire maintenant, puis dis-moi ce que tu as fusionné et ce que tu as déplacé vers un projet. »
- « Quelles notes sont signalées parce que le code a changé ? Vérifie-les par rapport au code. »
- « Que suggère le rangement pour AGENTS.md ? Montre-moi, et ajoute la première suggestion. »
- « Quelles notes ont été souvent données aux agents sans jamais servir ? »
- « Cette note sur la commande de build concerne le projet Hydor, pas moi : déplace-la là-bas. »
- « Démarre chaque session avec moins de notes : seulement les 5 qui concernent ce que je demande. »
- « Désactive la mémoire wiki pour le projet Impôts 2026 et garde-la activée pour les autres. »
- « Cherche dans tous mes projets comment nous avons configuré le workflow de publication. »
- « Comment avons-nous géré les déploiements dans mon projet Shop ? Regarde dans son wiki et ses conversations. »
- « Lesquelles de mes conversations passées dans ce projet mentionnent le modèle de facture ? Laisse de côté les autres projets. »
- « Quelles notes n’ont été utiles à aucun agent depuis des mois ? Supprime celles sur l’ancien site web. »
- « Retiens que tu ne dois jamais exécuter `pkill -f` ici, et arrête-moi si je le demande. »
- « Montre-moi la note n° 123 en entier, et mes notes archivées sur la publication. »
- « La note sur mon voyage à Lisbonne n’est vraie que jusqu’au 12 mai : donne-lui cette date de fin. »
- « Quelles notes sur ce projet ne sont pas encore vérifiées ? Vérifie-les par rapport au code. »
- « Arrête d’apprendre à partir des conversations, mais garde le rangement. »
- « Désactive la mémoire pour la session intitulée Déclaration d’impôts. »
- « Importe ce dont Claude Code et Codex se souviennent de moi, et montre-moi les notes avant de les ajouter. »
- « Où puis-je télécharger une sauvegarde des notes et du wiki du projet Mémoire, et l’importer dans Hydor sur mon ordinateur portable ? »
- « J’utilisais un autre agent auparavant : importe ce qu’il sait de moi et les compétences que j’ai créées, et montre-moi d’abord la liste. »
- « Importe mon export ChatGPT et conserve aussi les conversations. » (la case **Conserver aussi les conversations elles-mêmes** est à cocher par vous, dans **Importer…**)
- "Quel jour du calendrier local la date de fin de cette note utilise-t-elle sur mon serveur Hydor ?"

- "Enregistrez cette conclusion avec le fichier de mon worktree comme preuve."
