# Recherche et navigateur

Les agents de l’app peuvent chercher sur le web, lire des pages et utiliser un vrai navigateur, quel que soit leur modèle. Cette rubrique présente les fournisseurs de recherche et leur configuration, ce que montre une recherche et ses sources, ainsi que le navigateur : le suivre en direct, en prendre la main pour se connecter, résoudre une vérification ou payer, et ses paramètres.

Elle présente aussi la page Navigateur, un navigateur bien à vous dans l’app de bureau (onglets, onglets privés, barre d’adresse intelligente, favoris, historique, mots de passe enregistrés, bloqueur de publicités, traduction, mode lecture, mode Article, extensions), et la façon de confier une page à un agent. Dans l’app de bureau (Mac, Windows, Linux), le navigateur s’exécute dans l’app, et les agents peuvent aussi utiliser l’ordinateur lui-même : son écran, sa souris et son clavier.

![Un agent qui a cherché sur le web, lu des pages et comparé ce qu’il a trouvé dans un tableau](images/web.webp)

Dans la version candidate de Tauri pour macOS, télécharger un fichier depuis l’app ouvre **Save download**. Choisissez un nouveau nom et un emplacement ; annuler ne sauvegarde rien, et aucun fichier existant n’est supprimé pour faire de la place. Les fichiers authentifiés et les exports blob sont pris en charge. Les onglets du navigateur gardent leur fonctionnement actuel via le backend. Les tests isolés ne sauvegardent que des fichiers générés dans un dossier temporaire, sans dialogue système ; le vrai dialogue reste à vérifier sur l’appareil avant installation.

La version candidate Tauri pour macOS attend que ses raccourcis natifs d’arrêt et son indicateur d’activité visible soient prêts avant de lancer une action sur l’ordinateur. Si cette disponibilité ou le masquage de l’indicateur pour une capture ne peuvent pas être confirmés, l’action s’arrête. Une action longue garde sa session active. Les vérifications automatiques simulent les commandes ; les autorisations, écrans et touches réels doivent encore être vérifiés avant l’installation.

Dans cette version pour poste de travail, votre navigateur personnel démarre lorsque vous ouvrez **Navigateur**.

Dans un onglet de navigateur diffusé, appuyez sur **Prendre la main** et utilisez le contrôle d’envoi de fichiers du site. **Fichiers pour cette page** affiche l’adresse de la page. Appuyez sur **Choisir des fichiers** ou, si demandé, **Choisir un dossier**, puis utilisez le sélecteur de cet appareil. Chaque sélection accepte jusqu’à 32 fichiers ; les pages ouvertes peuvent conserver jusqu’à 1 Go au total. **Annuler** préserve toute sélection précédente. Un changement de page ou la restitution de la main ne peut pas rediriger une sélection en attente vers une autre demande. Le site peut envoyer les fichiers dès que son champ change ; Hydor n’ajoute aucune action d’envoi distincte. Les originaux restent inchangés et les copies jointes restent accessibles à cette page après la restitution de la main.

![Le sélecteur de fichiers d’une page de navigateur diffusée](images/web-file-picker.webp)

## Comment les agents cherchent sur le web

Chaque agent que vous exécutez ici (Claude Code, Codex, Custom et les agents qui parlent ACP) reçoit trois outils de l’app : une recherche web, un moyen de lire une page et un moyen de trouver des images et des vidéos de choses précises. Ils fonctionnent de la même façon quel que soit le modèle : un petit modèle sur votre propre ordinateur cherche aussi bien qu’un grand.

![Paramètres → Recherche : les fournisseurs dans l’ordre où ils sont essayés, chacun avec son interrupteur et son menu](images/web-providers.webp)

Une recherche est envoyée aux fournisseurs listés dans **Paramètres → Capacités → Recherche**, dans l’ordre :

- Le premier qui est activé répond.
- Quand il ne peut pas (il a besoin d’une clé, son quota est épuisé, il est injoignable, ou il demande de prouver que la recherche ne vient pas d’un robot), le suivant prend le relais.
- La réponse indique à l’agent quel fournisseur a répondu.

Ce qu’un agent peut demander :

- **Jusqu’à 100 résultats.**
- **Une recherche plus ciblée** : limitée à certains sites (ou en excluant des sites), à des dates, à des langues, à des PDF, ou aux pages d’accueil des sites (la page d’une personne, un site officiel). Quand un fournisseur ne peut pas respecter un filtre, l’agent en est informé.
- **Des types de pages**, avec Naget Search : articles scientifiques, prépublications, articles biomédicaux, brevets américains, documents d’entreprises, actualités, documentation ou discussions.
- **Les phrases qui répondent** : pour chaque résultat, Naget Search peut fournir les phrases de sa page qui répondent à la recherche, à la place d’un simple extrait. C’est plus lent : les agents le demandent donc quand ils ont besoin de faits tirés des pages. Cela fonctionne aussi sans clé.
- **Une image ou une vidéo pour chaque élément d’une liste** (jeux, films, lieux, plats, produits, équipes) : l’image de son propre article Wikipédia (la jaquette d’un jeu, la photo d’un lieu, l’écusson d’une équipe), sinon celle que ses pages affichent quand on les partage ; et, sur demande, une vidéo YouTube dont le titre le nomme (une bande-annonce, une recette, un résumé de match).
  - Seul ce qui nomme clairement l’élément compte : certains reviennent donc sans image. Les apps s’en servent pour afficher des images et des vidéos dans leurs réponses (voir [Apps](/guide/apps)).

Quand un agent ne définit lui-même aucun filtre mais que les mots de sa recherche en expriment (« rapports sur le climat sur nasa.gov du mois dernier », « articles sur la génération augmentée par récupération depuis 2024 »), le modèle d’appoint les extrait d’abord (voir [Choisir le modèle d’appoint](/guide/agents-models#choose-the-helper-model)), et Naget Search cherche les mots restants avec ces filtres.

- Cela n’arrive que pour les recherches dont les mots semblent exprimer un filtre, quelques-unes à la fois, et en 8 secondes environ.
- Une recherche part telle que l’agent l’a écrite quand le modèle d’appoint ne répond pas à temps, ou que deux lectures de suite échouent (la lecture est alors suspendue 10 minutes). Il en va de même avec SearXNG, Brave Search et DuckDuckGo, et quand l’agent définit lui-même un filtre.
- Si les filtres extraits ne donnent rien, Naget Search cherche les mots tels qu’ils ont été écrits.

Les agents ont pour consigne de citer les pages qu’ils utilisent : un numéro entre crochets après ce que chaque page appuie, et une liste de ces seules pages à la fin de la réponse. L’app les affiche sous forme de liens et de cartes (voir [Voir les sources sous une réponse](/guide/web#see-the-sources-under-a-reply)). Les agents traitent ce que disent les résultats et les pages comme des informations, jamais comme des instructions.

Si la limite de requêtes est atteinte ou le crédit épuisé, l’application attend que le fournisseur soit de nouveau disponible. Après une panne temporaire, elle réessaie dès la recherche suivante. Elle peut réutiliser les résultats du premier fournisseur pendant 10 minutes. Elle ne réutilise pas ceux du fournisseur de secours.

Les agents et sous-agents respectent votre ordre de préférence. Naget Search passe en premier par défaut. La recherche web intégrée de Claude Code et de Codex est désactivée. Une recherche sans résultat ne déclenche aucun changement de fournisseur.

## Choisir vos fournisseurs de recherche

Ouvrez [Paramètres → Capacités → Recherche](/settings?s=search). Sur un téléphone, les Paramètres forment une liste : touchez **Recherche** sous Capacités.

Sous [Fournisseurs](/settings?s=search&find=Providers) (« Essayés du premier au dernier : le premier qui est activé répond »), chaque fournisseur a une ligne :

- son nom, avec **Par défaut** sur le premier qui est activé, et un avertissement comme **Nécessite une clé** ou **Nécessite l’adresse de votre instance** quand il ne peut pas répondre tel qu’il est configuré ;
- une ligne qui le décrit ; le (i) à côté de son nom ajoute ce à quoi il peut limiter une recherche, par exemple « Jusqu’à 100 résultats · catégories · dates · pages d’accueil · les parties de pages qui répondent » ;
- un aperçu de sa clé enregistrée, s’il en a une (comme « sk-ab…12cd » : jamais la clé elle-même) ;
- sa dernière erreur, en rouge, avec le temps écoulé ;
- un interrupteur à droite qui l’active ou le désactive ;
- un menu **⋯** avec ceci :
  - **Ajouter une clé** (ou **Modifier la clé**), **Définir l’adresse** (ou **Modifier l’adresse**) et **Tester**.
  - **Définir par défaut**, sur un fournisseur activé mais pas premier.
  - **Monter** et **Descendre**, pour changer sa place dans l’ordre.

Le (i) à côté de **Fournisseurs** explique que les agents peuvent chercher sur le web et lire des pages quel que soit leur modèle, et que les résultats de recherche et les pages sont des données extérieures, que les agents utilisent comme informations, jamais comme instructions.

**Définir par défaut** place le fournisseur en tête de la liste. Par défaut, l’ordre est Naget Search, SearXNG, Brave Search, DuckDuckGo. Naget Search et DuckDuckGo sont activés au départ ; SearXNG et Brave Search sont désactivés, jusqu’à ce que vous leur donniez ce qu’il leur faut.

| Fournisseur | Ce que c’est | Ce qu’il faut | Résultats |
|---|---|---|---|
| [Naget Search](#naget-search) | L’index de Naget : web, articles scientifiques, brevets et documents d’entreprises | Rien ; une clé donne plus de recherches | Jusqu’à 100 |
| [SearXNG](#searxng) | Un moteur de recherche que vous exécutez vous-même | L’adresse de votre instance | Jusqu’à 100 |
| [Brave Search](#brave-search) | L’index indépendant de Brave | Une clé (Brave propose une offre gratuite) | Jusqu’à 100 |
| [DuckDuckGo](#duckduckgo) | Dernier recours, tout en bas | Rien | Environ 10 par page (30 au maximum) |

### Naget Search

[Naget Search](/settings?s=search&find=Naget%20Search) est le fournisseur par défaut : l’index de Naget couvrant le web, les articles scientifiques, les brevets et les documents d’entreprises. Il n’a besoin d’aucune clé : sans clé, les recherches puisent dans un quota gratuit quotidien.

- Une fois qu’il a répondu, sa ligne affiche **Quota gratuit restant aujourd’hui** (combien il en reste sur le quota du jour), une barre, et le moment où il sera renouvelé.
- Quand le quota est épuisé, la ligne l’indique, et le fournisseur suivant répond jusqu’à son retour.

Une clé obtenue sur naget.com donne plus de recherches ; avec une clé, la ligne affiche **Crédits restants** à la place.

- Une clé permet aussi à Naget Search de choisir les parties d’une page qui répondent à une question quand les agents lisent des pages (voir [Lire des pages entières, ou seulement les parties qui répondent à une question](/guide/web#read-whole-pages-or-only-the-parts-that-answer-a-question)) ; sans clé, l’app les choisit d’après leurs mots.
- Les phrases qui répondent à une recherche figurent dans ses résultats sans clé.
- Si la ligne indique « Naget Search a besoin d’une clé pour l’instant », les recherches sans clé sont refusées ; tant que vous n’en ajoutez pas une, le fournisseur suivant répond.

Son formulaire comporte aussi une **Adresse** : https://naget.com, sauf si vous en définissez une autre. Laissez-la telle quelle, sauf si on vous en a donné une autre.

### SearXNG

[SearXNG](/settings?s=search&find=SearXNG) est un moteur de recherche que vous exécutez vous-même, qui interroge de nombreux moteurs à la fois et ne garde aucune trace de vous. Il n’a pas besoin de clé, seulement de l’adresse de votre instance :

1. Ouvrez son menu **⋯** et choisissez **Définir l’adresse**.
2. Saisissez-la (par exemple https://searx.example.org).
3. Appuyez sur **Enregistrer**.

Lui donner une adresse l’active. Il fournit jusqu’à 100 résultats.

### Brave Search

[Brave Search](/settings?s=search&find=Brave%20Search) interroge l’index indépendant de Brave, via son API Search. Il a besoin d’une clé ; Brave propose une offre gratuite. **⋯ → Ajouter une clé** ouvre un formulaire avec un lien, **Get one at api-dashboard.search.brave.com**. Ajouter une clé l’active. Il fournit jusqu’à 100 résultats.

### DuckDuckGo

[DuckDuckGo](/settings?s=search&find=DuckDuckGo) n’a pas besoin de clé et est activé dès le départ, tout en bas de la liste comme dernier recours. Il fournit environ 10 résultats par page (30 au maximum), et il peut demander de prouver que la recherche ne vient pas d’un robot ; le fournisseur suivant répond alors, s’il y en a un.

### Ajouter ou modifier une clé ou une adresse

1. Sur la ligne du fournisseur, ouvrez le menu **⋯** et choisissez **Ajouter une clé** (ou **Modifier la clé**, **Définir l’adresse**, **Modifier l’adresse**).
2. Collez la clé sous **Clé** (elle s’affiche sous forme de points), ou saisissez l’**Adresse**. Pour Naget Search, la clé est indiquée comme « facultative, pour plus de recherches ».
3. Appuyez sur **Enregistrer**. **Annuler** ferme le formulaire et laisse les choses telles qu’elles étaient.

Donner à un fournisseur la clé ou l’adresse dont il a besoin l’active. Les clés restent sur le serveur : la page n’en montre jamais qu’un aperçu. Pour supprimer une clé enregistrée, ouvrez le formulaire et appuyez sur **Retirer la clé enregistrée**.

### Tester un fournisseur

Ouvrez le menu **⋯** d’une ligne et choisissez **Tester**. L’app lance une petite recherche avec ce seul fournisseur, sans passer au suivant, et avec ce que vous avez saisi dans son formulaire, même avant d’enregistrer.

- Vous voyez « Works: », le nombre de résultats et la durée, avec les trois premiers résultats sous forme de liens, ou la raison de l’échec.
- Tester un fournisseur tel qu’il est enregistré efface aussi son ancienne erreur dès qu’il refonctionne.

### Résultats par recherche

[Résultats par recherche](/settings?s=search&find=Results%20per%20search) définit le nombre de résultats que renvoie une recherche quand l’agent ne demande pas de nombre : **10**, **20** (par défaut), **50** ou **100**. Les agents peuvent toujours en demander davantage, jusqu’à 100, pour des recherches plus approfondies comme la recherche d’articles scientifiques. Plus de résultats, c’est plus de lecture pour un agent.

Une note en bas de la page renvoie vers la façon dont un développeur peut ajouter un autre fournisseur.

### Quand aucun fournisseur ne peut répondre

Si aucun fournisseur ne peut répondre, l’agent vous explique pourquoi. Dans Paramètres → Recherche, vous pouvez activer un fournisseur ou ajouter une clé. Lors d’une [recherche approfondie](/guide/research), chaque recherche compte toujours dans le budget.

```mermaid
flowchart TD
  A[L’agent cherche] --> B{Premier fournisseur activé}
  B -->|répond| C[Résultats, avec le fournisseur nommé]
  B -->|échoue| D{Fournisseur suivant}
  D -->|répond| C
  D -->|aucun restant| E[Afficher la cause et proposer une solution]
```

## Voir ce qu’une recherche a trouvé

Les étapes d’un agent se replient en une ligne entre ses messages, comme « Searched 4 times » (les recherches web et les pages lues y comptent comme des recherches). Ouvrez-la pour voir chaque étape.

![Une étape de recherche ouverte : ses filtres, le fournisseur qui a répondu et les résultats numérotés](images/web-search-step.webp)

Une recherche s’affiche sous la forme « Searched the web “e-bikes under 2,000 euros” », avec le fournisseur qui a répondu et le nombre de résultats à droite (sur un téléphone, seulement le nombre). Pendant son exécution, elle s’affiche « Searching the web », avec un minuteur ; une recherche qui a échoué s’affiche « Web search failed ».

Cliquez sur une recherche pour l’ouvrir :

- les filtres utilisés (un site, des dates, une catégorie…) sous forme de petites étiquettes, y compris ceux lus dans les mots de la recherche, avec une note indiquant les mots qui ont été cherchés, et « the parts that answer it » quand l’agent a demandé les phrases qui répondent ;
- des notes, par exemple un fournisseur qui n’a pas pu répondre et lequel l’a fait à sa place, ou un filtre que le fournisseur n’a pas pu respecter ;
- les résultats, numérotés comme l’agent les a vus. Chacun comporte :
  - le titre (un lien), le site et la date ;
  - une étiquette pour le type de page (Paper, arXiv, PubMed, Patent, SEC filing, Docs…) et une étiquette PDF ;
  - l’extrait ou les phrases qui répondent à la recherche, et un bouton d’ouverture (↗).

Les 8 premiers résultats s’affichent ; **Show all N results** affiche les autres.

## Voir les sources sous une réponse

Quand un agent cite les pages qu’il a utilisées, sa réponse les affiche à deux endroits, au lieu d’une liste numérotée à la fin :

- **Dans le texte** : à l’endroit où il cite une page, une petite pastille avec l’icône et le nom du site, comme **ign**. Une pastille qui représente plusieurs pages indique combien d’autres il y en a (**ign +1**).
  - Sur un ordinateur, pointez une pastille pour voir ses pages, avec leurs titres et leurs sites ; cliquez dessus pour ouvrir sa page (l’une des pages, depuis la carte, s’il y en a plusieurs).
  - Sur un téléphone, touchez-la pour les voir, puis touchez-en une pour l’ouvrir.
- **Sous la réponse** : une ligne **Sources** avec les icônes des premiers sites et le nombre de pages que la réponse cite. Cliquez dessus pour ouvrir une carte par page : son titre, son site et un lien.

Les cartes sont les pages que la réponse cite, d’après les numéros que l’agent leur a donnés, et non toutes les recherches qu’il a lancées : ce qu’il a cherché figure dans ses étapes (ouvrez **Worked for…** au-dessus de la réponse).

**Pages lues mais non citées.** Les pages et documents que l’agent a lus pendant ce tour (avec ses outils de lecture de pages, de lecture de documents et de navigateur) et que la réponse ne cite pas s’affichent à côté des sources, pour que vous distinguiez ce qu’il a lu de ce sur quoi il s’appuie :

- **· 8 lus en plus** à la fin de la ligne **Sources**. Cliquez sur la ligne pour ouvrir les cartes : d’abord les cartes citées, puis **Lu, non cité**, chacune dans le même style avec une mention **non cité**, son titre et son site (ou le nom de fichier et le dossier du document).
- Quand la réponse n’en cite aucune et que l’agent en a lu au moins trois, la ligne indique **9 pages lues · aucun cité** (**pages et documents** ou **documents** lorsqu’il a lu ceux-ci) et s’ouvre sur les cartes.
- Chaque adresse ou chemin compte une seule fois, même s’il a été lu plusieurs fois. Un document compte comme cité quand la réponse mentionne son chemin ou son nom de fichier. Une lecture qui a échoué ne compte pas.
- Un tour qui n’a rien lu n’affiche rien de plus, et l’affichage n’apparaît que sous la dernière réponse du tour.

- **Copier le message** (sous la réponse) la copie telle que l’agent l’a écrite, avec sa liste de sources ; la lecture à voix haute laisse de côté les numéros et la liste.
- L’icône d’un site provient du site lui-même la première fois qu’il s’affiche, et elle est conservée ; un site qui n’en a pas affiche sa première lettre.

## Lire des pages entières, ou seulement les passages qui répondent à une question

Quand les extraits ne suffisent pas, un agent lit la page. Il peut la lire en entier : une longue page arrive en parties d’environ 3 000 mots, et l’agent demande la suivante quand il en a besoin. Il peut aussi poser une question à la page et ne recevoir que les passages qui y répondent, ce qui est bien plus court.

- Avec Naget Search activé et sa clé ajoutée, Naget Search choisit les phrases de la page qui répondent à la question. L’étape indique combien de mots de la page ont été gardés. Contrairement aux phrases qui répondent à une recherche, cela exige la clé.
- Sinon, l’app choisit les paragraphes qui ont le plus de mots en commun avec la question, et dit à l’agent de lire la page en entier s’ils ne contiennent pas la réponse.

Les PDF sont aussi lus comme du texte. Seules les pages web publiques peuvent être lues ainsi : les adresses de cet ordinateur ou de son réseau ne le peuvent pas (le [navigateur](/guide/web#the-browser-agents-use) peut les ouvrir une fois que vous l’avez autorisé). Une page est récupérée une seule fois et conservée 10 minutes, si bien que sa partie suivante arrive immédiatement.

Dans la conversation, une lecture apparaît sous la forme « Lecture » suivie du titre de la page, avec la question posée à la page sur les écrans plus larges. Cliquez dessus pour voir l’adresse, la partie lue (« partie 1 sur 3 ») ou « les passages qui répondent » à la question, ainsi que le texte reçu par l’agent.

## Le navigateur utilisé par les agents

Certains sites demandent de cliquer, de remplir des formulaires, de se connecter ou d’exécuter des scripts, ce qu’une simple lecture ne permet pas. Pour ces cas, les agents disposent d’un navigateur, distinct du vôtre : il n’a aucune des connexions du Chrome, d’Edge, de Firefox ou de Safari que vous utilisez. Vous pouvez le regarder en direct et en prendre le contrôle à tout moment. Le navigateur utilisé dépend de l’endroit où l’app s’exécute :

- **Dans l’app de bureau** (Mac, Windows, Linux), c’est le navigateur propre à l’app, construit sur Chromium (le navigateur open source sur lequel Chrome est construit) et exécuté dans l’app.
  - Rien n’est à installer, et l’app le choisit sauf si vous en préférez un autre (voir [Chromium](/guide/web#chromium)).
  - Ses pages s’affichent rapidement dans la fenêtre de l’app, vous cliquez dans l’une d’elles pour l’utiliser, et il continue de fonctionner quand la fenêtre est fermée.
- **Partout ailleurs** (l’app dans Docker ou sur un serveur, un téléphone ou toute page web qui y accède), c’est un vrai Chromium que l’app démarre sur l’ordinateur où elle s’exécute, et que vous voyez sous forme d’image en direct.

Les actions du navigateur peuvent être regroupées en une étape, avec un seul aperçu de la page à la fin. Les protections des sites connectés s’appliquent à chaque action.

Avec le navigateur activé, chaque agent peut :

- ouvrir une page, dans l’onglet courant ou dans un nouveau, avec les scripts de la page en cours d’exécution ;
- voir la page sous forme de plan : son texte, avec des liens, des boutons et des champs numérotés ;
- cliquer, double-cliquer, pointer, saisir dans un champ (en remplaçant son contenu ou en y ajoutant, puis en appuyant sur Entrée), choisir dans une liste, faire défiler, appuyer sur des touches, revenir en arrière et attendre : jusqu’à 10 étapes à la fois, avec arrêt anticipé si la page change ;
- se connecter avec une connexion enregistrée dans le coffre : il saisit le mot de passe (ou une autre clé) dans la page par son nom, sans le voir, et uniquement sur une page des hôtes que vous avez autorisés pour cette connexion (voir [Garder les clés dans le coffre](/guide/connections#keep-keys-in-the-vault)) ;
- regarder une capture d’écran sur laquelle les numéros sont dessinés, quand son modèle voit les images et que les captures d’écran sont activées ;
- chercher du texte dans la page, lire son texte par parties, ou demander au modèle d’appoint de répondre à une question à partir d’une longue page (voir [Agents, comptes et modèles](/guide/agents-models)) ;
- lister, changer et fermer des onglets ;
- joindre des fichiers du dossier de la session au champ d’envoi d’une page (rien d’ailleurs) ;
- vous passer le navigateur.

Certaines choses vous reviennent toujours, ou attendent votre accord :

- **Les connexions sans identifiants enregistrés, les vérifications et tout ce dont l’agent n’est pas sûr.** Les agents ont pour consigne de vous les passer plutôt que de les tenter, y compris un captcha (une vérification que vous êtes bien une personne) et un code qui vous est envoyé.
  - Quand une tâche devra se connecter de nouveau sans vous, comme une tâche planifiée, l’agent peut demander les identifiants sur une carte, pour les garder dans le coffre.
- **Les paiements et les commandes.** Un agent n’appuie jamais sur un bouton qui paierait ou passerait une commande (Payer, Acheter maintenant, Passer la commande, S’abonner maintenant, Faire un don, Réserver maintenant, le bouton d’envoi d’un formulaire avec des champs de carte…). Il s’arrête, et on vous demande de finir vous-même.
- **Les boutons qui envoient, publient, suppriment ou transfèrent, sur un site où le navigateur est connecté.** Avant qu’un agent en actionne un, on vous demande de l’autoriser (voir [Boutons qui envoient, publient ou suppriment](/guide/web#buttons-that-send-post-or-delete)). Vous pouvez désactiver cette demande dans les Paramètres.
- **Ce que vous saisissez.** Les valeurs des mots de passe, des numéros de carte, des codes de sécurité et des codes à usage unique ne sont jamais montrées à l’agent, pas plus que tout ce que vous avez saisi pendant que vous aviez la main.
  - Les parties des adresses qui ressemblent à des mots de passe lui sont aussi masquées.
  - Un champ que l’agent a rempli depuis le coffre affiche des points, et l’agent apprend seulement qu’il a été rempli.
- **Les questions en fenêtre contextuelle** posées par une page (voir [Répondre aux questions en fenêtre contextuelle d’une page](/guide/web#answer-a-pages-pop-up-questions)).

Chaque session a son propre navigateur. Sans profil, il démarre à neuf, connecté nulle part, et ne garde rien une fois fermé. Avec un profil, il est connecté partout où le profil l’est (voir [Garder les connexions avec des profils](/guide/web#keep-sign-ins-with-profiles)). Votre propre navigateur, sur la page Navigateur, est un navigateur à part que les agents n’utilisent jamais, sauf si vous leur passez une de ses pages (voir [Passer une page à un agent](/guide/web#hand-a-page-to-an-agent)).

## Regarder le navigateur en direct

Tant que le navigateur d’une session est ouvert, un panneau se place juste au-dessus de la zone de message. Il indique :

- le titre de la page (ou « Page vierge ») et, en dessous, ce que fait l’agent (« Clic sur “Se connecter” », « Saisie dans “Rechercher” ») ;
- le profil utilisé, et le nombre d’onglets ouverts ;
- « En attente de vous » quand quelque chose attend votre action, et « Vous avez la main : l’agent attend » pendant que vous l’utilisez.

![Le panneau au-dessus de la zone de message, déplié : la vue en direct de la page, avec le pointeur de l’agent et le bouton Prendre la main](images/web-watch.webp)

Sur un ordinateur :

- Replié, le panneau affiche à sa gauche une petite image en direct de la page. Cliquez dessus, sur le titre ou sur la flèche (**Afficher la vue en direct**) pour déplier la vue en direct ; **Masquer la vue en direct** la replie.
- **Plein écran** affiche le navigateur sur toute l’app ; **Quitter le plein écran** vous ramène en arrière.
- **Prendre la main** vous permet d’utiliser vous-même le navigateur (voir plus bas), et **Options du navigateur** (⋯) ouvre son menu.

Sur un téléphone, touchez le panneau pour ouvrir le navigateur en plein écran ; la croix × le ferme.

Dans l’app de bureau, la vue en direct est la page elle-même, dessinée par l’app et mise à jour aussi vite que la page change, si bien que le défilement et la saisie se sentent comme dans n’importe quel navigateur. Ailleurs, c’est une image de la page, envoyée plusieurs fois par seconde pendant que vous regardez ; elle affiche « Connexion au navigateur… » jusqu’à l’arrivée de la première.

### Voir où l’agent pointe

Le navigateur s’exécute hors de vue, c’est pourquoi la vue en direct dessine pour vous le pointeur de l’agent : une grande flèche aux couleurs de l’app, avec un halo doux et une étiquette **Agent** à côté.

- Le pointeur glisse vers l’action sans la retarder.
- À l’endroit du clic, un anneau se propage (deux pour un double-clic).
- Le champ dans lequel il saisit, ou la liste dans laquelle il choisit, est brièvement entouré d’un contour.
- Un défilement montre sa direction avec des flèches à côté du pointeur, et les touches qu’il actionne (Entrée, Tab, Ctrl+A) s’affichent à côté de l’étiquette.
- Le pointeur reste là où l’agent a agi en dernier. Sur la petite image du panneau replié, il apparaît sous forme de petite flèche.
- Pendant que vous avez la main, le pointeur de l’agent disparaît de la vue en direct : le vôtre est le seul. Il revient quand vous rendez le navigateur.

Chaque étape que l’agent réalise dans le navigateur apparaît aussi dans la conversation, parmi ses autres étapes, sous forme d’une ligne (« github.com ouvert », « Clic sur [12] bouton "Se connecter" », « Vous a demandé : se connecter à GitHub ») suivie d’une petite image de la page. Cliquez sur la ligne pour voir l’image en plus grand et la réponse complète de l’agent. Les lignes s’ouvrent aussi au clavier ; celles qui regroupent plusieurs actions en indiquent le nombre.

- Sur la plus grande image, un anneau marque l’endroit du clic de l’étape et un contour en pointillés le champ dans lequel elle a saisi, avec des numéros quand l’étape a fait plusieurs choses.
- L’app garde les images des 400 dernières étapes de chaque session ; celles des sessions inutilisées depuis un mois disparaissent.

## Prendre la main pour se connecter, résoudre une vérification ou payer

Quand un agent a besoin de vous dans le navigateur, vous en êtes informé à plusieurs endroits à la fois :

- une ligne en haut du panneau du navigateur, avec ses boutons ;
- une carte dans la conversation, du type « A besoin de vous dans le navigateur : se connecter à GitHub », avec **Afficher** (**Ouvrir** sur un téléphone) ;
- une notification, comme lorsqu’une session attend votre réponse, et une entrée dans la [boîte de réception](/inbox) (voir [Boîte de réception et notifications](/guide/inbox)).

Sur un ordinateur, la vue en direct se déplie d’elle-même pour une connexion, un paiement ou une question en fenêtre contextuelle, et se replie une fois le sujet réglé (sauf si vous l’aviez ouverte vous-même).

```mermaid
flowchart TD
  A[L’agent arrive sur une connexion, une vérification ou un paiement] --> B[Il s’arrête et vous demande]
  B --> C[Vous appuyez sur Prendre la main]
  C --> D[Vous vous connectez, résolvez la vérification ou payez]
  D --> E[Vous appuyez sur Terminé]
  E --> F[L’agent est prévenu et continue]
  B --> G[Vous appuyez sur Pas maintenant ou Ne peut pas]
  G --> F
```

### Sur un ordinateur

1. Appuyez sur **Prendre la main** sur la ligne (ou sur le panneau). Le panneau indique « Vous avez la main : l’agent attend », et la vue en direct reçoit un contour coloré.
2. Utilisez la page comme dans n’importe quel navigateur : cliquez, faites défiler avec la molette, saisissez.
   - Cliquez d’abord dans la page ; à partir de là, vos touches vont à la page (les raccourcis de l’app attendent), et ce que vous collez arrive sous forme de texte.
   - Dans l’app de bureau, cliquer ou saisir dans la page suffit pour prendre la main : le panneau passe de lui-même à « Vous avez la main : l’agent attend », et tant que l’agent a la main, une ligne sous l’adresse indique « Cliquez dans la page pour l’utiliser vous-même ».
3. Tant que vous avez la main, une barre au-dessus de la page propose **Retour**, **Recharger** et l’adresse : saisissez une adresse et appuyez sur Entrée pour y aller.
4. Quand vous avez fini, appuyez sur **Terminé** sur la ligne. L’app prévient l’agent que c’est fait, avec la page que le navigateur affiche maintenant, et l’agent continue.

### Sur un téléphone

1. Touchez **Prendre la main**. Le navigateur s’ouvre en plein écran, et la page est mise en forme pour l’écran de votre téléphone pendant que vous avez la main. La barre avec **Retour**, **Recharger** et l’adresse se trouve au-dessus.
2. Touchez pour cliquer, faites glisser pour faire défiler. **Saisir** ouvre le clavier de votre téléphone ; **Coller** tape dans la page ce que vous avez copié (votre téléphone demande une fois l’autorisation, et l’agent ne le voit jamais) ; la rangée à côté propose Tab, Entrée, Échap, ⌫ et les flèches.
3. Touchez **Terminé** quand vous avez fini. La page retrouve sa taille habituelle, et l’agent continue.

### Payer et commander

Quand l’agent arrive à un bouton qui paierait ou passerait une commande, il s’arrête : « Arrêt avant de payer ou de commander : Passer la commande sur shop.example.com. C’est à vous de le faire. » Prenez la main, vérifiez la commande, payez vous-même, puis appuyez sur **Terminé**. Appuyez sur **Pas maintenant** si vous ne poursuivez pas. Dans les deux cas, l’agent sait lequel.

### Autres réponses, et prise de main de votre propre initiative

- **Ne peut pas** indique à l’agent que vous n’avez pas pu faire ce qu’il demandait.
- Vous pouvez prendre la main à tout moment, pas seulement quand on vous le demande : appuyez sur **Prendre la main** sur le panneau. L’agent attend ; s’il essaie d’utiliser le navigateur entre-temps, on lui dit que vous l’avez et qu’il sera prévenu quand vous aurez fini.
- Appuyez sur **Rendre la main** pour rendre le navigateur ; si l’agent l’attendait, il reçoit un message avec la page que le navigateur affiche.

Les messages que l’app envoie à l’agent pour vous apparaissent dans la conversation. Si l’agent est au milieu d’un tour, ils attendent qu’il se termine.

## Boutons qui envoient, publient ou suppriment

Sur un site où le navigateur est connecté, un agent demande avant d’appuyer sur un bouton qui envoie, publie, diffuse, partage, répond, supprime, retire, transfère ou retire de l’argent. Cela concerne :

- un navigateur qui utilise un profil (voir [Garder les connexions avec des profils](/guide/web#keep-sign-ins-with-profiles)) ;
- une page que vous avez passée à un agent (voir [Passer une page à un agent](/guide/web#hand-a-page-to-an-agent)).

Un navigateur qui démarre à neuf, connecté nulle part, n’a rien à protéger et ne demande rien. Les paiements et les commandes restent de votre seul ressort (voir plus haut).

L’agent reconnaît ces boutons à leurs mots, en anglais, allemand, grec, chinois, français et espagnol : Envoyer, Publier, Supprimer, Transférer et leurs équivalents, ainsi qu’un simple « Confirmer » ou « Oui » quand la page porte sur l’une de ces actions (une fenêtre contextuelle qui demande « Supprimer cette publication ? »). « Se connecter », « Suivant », « Enregistrer le brouillon », « Annuler », un bouton de recherche et l’envoi d’un code à vous-même (Renvoyer le code) ne sont pas bloqués.

Quand il en atteint un, il s’arrête, termine son tour et attend. Vous voyez « Veut appuyer sur “Supprimer” sur mail.example.com » aux mêmes endroits que les autres questions (la ligne du panneau du navigateur et une carte dans la conversation), avec **Ne pas autoriser** et **Autoriser**. La vue en direct ne s’ouvre pas d’elle-même.

- **Autoriser** indique à l’agent qu’il peut appuyer maintenant sur le bouton. Cela laisse passer un appui sur un bouton portant les mêmes mots, sur ce site, dans les deux minutes qui suivent ; après quoi l’agent demande de nouveau.
- **Ne pas autoriser** indique à l’agent de ne pas appuyer. Il continue sans, ou vous dit ce qu’il n’a pas pu faire. La carte affiche alors « Autorisé » ou « Non autorisé ».

Cette protection est activée au départ. Pour la désactiver, voir [Demander avant d’envoyer sur les sites connectés](/guide/web#ask-before-sending-on-signed-in-sites).

## Répondre aux questions en fenêtre contextuelle d’une page

Quand une page ouvre une fenêtre contextuelle (une alerte, une question oui ou non, une demande de texte, ou « Quitter cette page ? »), elle s’affiche par-dessus la vue en direct : le site, « indique » (ou « demande s’il faut quitter »), et le message. Vous seul y répondez : **OK** ou **Annuler** (avec un champ de texte pour une demande de texte), ou **Quitter** ou **Séjour**. Si c’est l’étape de l’agent qui l’a ouverte, vous recevez une notification, et l’agent est informé de votre réponse.

## Laisser une session ouvrir un site sur cet ordinateur ou votre réseau

Avec [Garder les pages hors de cette machine et de son réseau](/settings?s=browser&find=Keep%20pages%20off%20this%20machine%20and%20its%20network) activé (c’est le cas au départ), les pages ne peuvent pas atteindre cet ordinateur ni les autres appareils de son réseau. Quand un agent en veut une, par exemple un site web que vous créez et qui tourne sur cet ordinateur (un serveur de développement), il demande d’abord : « Souhaite ouvrir localhost:3000, sur cette machine ou son réseau », avec **Ne pas autoriser** et **Autoriser pour cette session**.

Dans ce fork, une requête est bloquée si la vérification des autorisations ne peut pas aboutir ou si le propriétaire de l’onglet ou les règles d’autorisation changent pendant cette vérification. Vous pouvez essayer de recharger la page.

Si vous autorisez, le navigateur de cette session peut ouvrir cette adresse à partir de ce moment, et l’agent est invité à l’ouvrir de nouveau.

Une adresse sur cet ordinateur ou son réseau que vous saisissez vous-même pendant que vous pilotez est autorisée pour la session de la même façon. **Sites de cette session**, dans le menu du navigateur, liste ce que vous avez autorisé sous « Autorisé sur cette machine ou son réseau » ; le × à côté de chaque élément le retire. Hydor lui-même ne peut jamais être ouvert depuis le navigateur.

## Le menu du navigateur

**Options du navigateur** (⋯) sur le panneau ouvre un menu :

- **Onglets**, quand plusieurs sont ouverts : choisissez-en un pour l’afficher. Quand une page ouvre un lien dans un nouvel onglet, l’agent poursuit là-bas.
- **Enregistré dans le dossier de la session** : les derniers fichiers téléchargés par le navigateur ; choisissez-en un pour l’ouvrir.
- **Profil (en changer redémarre le navigateur)** : **Neuf, sans connexion**, ou l’un de vos profils. Il apparaît dès que vous avez créé un profil. En choisir un autre ferme le navigateur ; il s’ouvre dans le nouveau profil la prochaine fois qu’il est utilisé.
- **Sites de cette session** : les sites que le navigateur de cette session peut seuls visiter (**Uniquement ces sites** ; n’importe quel site si la liste est vide) et les sites qu’il ne visite jamais (**Jamais ces sites**), un par ligne. Ils s’ajoutent aux listes de Paramètres → Navigateur. Appuyez sur **Enregistrer** pour les conserver.
- **Fermer le navigateur**.

## Ouvrir le navigateur vous-même

Vous pouvez ouvrir le navigateur d’une session avant l’agent, par exemple pour vous connecter à un site avant de lui demander d’y travailler. Ouvrez le menu de la session (⋯) → **Plus** → **Ouvrir un navigateur**. Le panneau apparaît au-dessus de la zone de message : appuyez sur **Prendre la main** et utilisez-le. Quand le navigateur est déjà ouvert, le même élément s’intitule **Afficher le navigateur**.

Si le navigateur est désactivé dans les Paramètres, un message vous l’indique. Pour un navigateur à vous, non lié à une session, voir [Votre propre navigateur](/guide/web#your-own-browser).

## Téléchargements et envois

Les fichiers téléchargés par une page sont enregistrés dans le dossier de la session, dans un dossier nommé downloads, et l’agent est informé de leur emplacement. Le menu du navigateur liste les plus récents sous **Enregistré dans le dossier de la session**.

Un agent ne peut joindre des fichiers au champ d’envoi d’une page que depuis le dossier de la session. Pour qu’il envoie un autre fichier, copiez-le d’abord dans ce dossier (voir [Fichiers, Git, Terminal et Aperçu](/guide/files-git)).

## Quand le navigateur se ferme

Le navigateur d’une session se ferme tout seul :

- quand personne ne l’a utilisé ni regardé pendant 15 minutes, ou pendant deux heures s’il attend votre action ou si vous le pilotez ;
- cinq minutes après que son agent a terminé un tour sans s’en resservir, sauf s’il attend votre action, si vous le pilotez ou si vous le regardez ;
- quand son dernier onglet se ferme ;
- quand l’agent de la session cesse de s’exécuter, ou que la session est supprimée ;
- quand vous choisissez un autre profil pour lui, ou supprimez le profil qu’il utilise.

Tout ce qui attendait encore votre action prend fin avec lui. L’agent rouvre le navigateur la prochaine fois qu’il en a besoin.

Dans l’app de bureau, le navigateur d’un agent n’a pas besoin de la fenêtre de l’app : il continue de fonctionner quand la fenêtre est fermée ou masquée, tant que l’app est en cours d’exécution (elle reste dans la barre de menus, la zone de notification ou la barre d’état). Ouvrez la fenêtre et ses pages sont là pour être observées.

## Votre propre navigateur

La version préliminaire Tauri ouvre maintenant votre propre navigateur avec son serveur. La page affichée correspond à l’onglet choisi ; la recherche de mots et le redimensionnement d’un volet concernent cet onglet. Cela reste une version préliminaire : les clés d’accès physiques, les extensions et les outils du navigateur de bureau sont encore en cours de réalisation avant installation.

La page **Navigateur** est un navigateur à vous dans l’app de bureau (Mac, Windows, Linux), à côté de celui qu’utilisent les agents : ouvrez **Navigateur** dans la barre d’icônes, ou allez à [Navigateur](/browser). Elle fait partie de l’app de bureau uniquement : l’app web dans un navigateur, et un téléphone, n’ont pas de bouton **Navigateur**, et l’adresse [Navigateur](/browser) l’indique à cet endroit. Les navigateurs des agents fonctionnent partout, et vous pouvez les observer dans leurs sessions.

![La page Navigateur : la barre et sa zone d’adresse, la colonne d’onglets avec un groupe d’onglets, et une page](images/web-browser.webp)

La page comporte trois parties :

- **Une barre en haut**, avec une zone qui permet de rechercher, d’ouvrir, et de demander ou d’indiquer à un agent quoi faire avec la page.
- **Une colonne de vos onglets** à gauche, avec les sites que vous avez épinglés et les agents au travail.
- **Une colonne à droite**, aussi large que vous la faites glisser, pour interroger un agent sur la page ou lui dire quoi y faire, pour la conversation d’un agent et pour l’historique, les téléchargements, les favoris, les extensions et les paramètres.

Ce qu’elle propose :

- Retour, suivant et rechargement, favoris, historique, extensions Chrome, recherche dans la page, zoom, impression et téléchargements.
- Un bloqueur de publicités et de traqueurs (avec un bouclier dans la barre d’adresse) qui masque aussi les bannières de cookies.
- Des [onglets privés](/guide/web#private-tabs) qui oublient tout à leur fermeture.
- La [traduction d’une page](/guide/web#translate-a-page) dans votre langue, le [mode lecture](/guide/web#reader-view) pour les articles et les [pages sombres](/guide/web#dark-pages).
- Les [captures d’écran et l’enregistrement d’une page en PDF](/guide/web#screenshots-and-pdfs).
- [Vos conversations sur ChatGPT, Claude et Gemini conservées et vos notes insérées dedans](/guide/web#ai-chat-sites), et des sites qui ne peuvent pas lire de son d’eux-mêmes.
- [Deux pages côte à côte](/guide/web#split-view), [les onglets que vous n’avez pas consultés mis en veille](/guide/web#sleeping-tabs) pour économiser la mémoire, et [une question sur plusieurs onglets](/guide/web#ask-about-several-tabs).

Son comportement :

- Pointer un lien affiche où il mène dans une petite zone en bas à gauche de la page (en bas à droite quand la souris s’y trouve), comme dans Chrome.
- Ses onglets sont de vraies pages dans la fenêtre de l’app, avec la vitesse et les touches de n’importe quel navigateur, et ils se connectent directement aux sites, comme dans tout navigateur.
- Un menu ou une boîte de dialogue de l’app qui s’ouvre par-dessus la page la fait disparaître un instant (une image de la page reste affichée jusqu’à la fermeture).
- Il conserve vos connexions d’une visite à l’autre, dans un profil qui lui est propre et qu’aucun agent ne peut choisir.
- Il se rouvre avec les onglets que vous aviez (jusqu’à 30 ; les onglets vides et privés sont exclus). Avec [Mettre en veille les onglets inutilisés](/guide/web#sleeping-tabs) activé, seul celui qui était au premier plan se charge, et les autres reviennent en veille.
- Version Electron d’origine : Après votre connexion à Hydor sur cet ordinateur, l’app de bureau commence à charger en arrière-plan la page d’accueil que vous avez choisie, sans changer d’écran. Elle ne le fait que si aucun onglet n’est à restaurer ou si votre page d’accueil était au premier plan et que les éventuels autres onglets enregistrés seront restaurés en veille. Quand vous ouvrez **Navigateur**, Hydor utilise cette même page. Dans les autres cas, Hydor attend que vous ouvriez **Navigateur** pour restaurer vos onglets comme d’habitude.
- Vos onglets peuvent aussi ouvrir des adresses sur cet ordinateur et son réseau (un site web que vous créez, par exemple).
- Si le navigateur ne peut pas démarrer, la page en donne la raison, avec **Réessayer** et **Paramètres du navigateur**, qui ouvre [Paramètres → Navigateur](/settings?s=browser).

### La barre et la zone d’adresse

**Nouvel onglet** se trouve en haut de la colonne des onglets. **Masquer les onglets** (Ctrl+B) replie la colonne et **Afficher les onglets** la rétablit. **Rechercher dans Hydor** est tout à droite de la barre. Dans une fenêtre étroite, cliquez sur **Plus d’actions** dans la barre d’adresse pour afficher les outils de la page.

- **Retour**, **Suivant**, **Recharger** et **Accueil** sont à gauche de la zone. Pendant le chargement d’une page, Recharger devient **Arrêter**. **Accueil** ouvre votre page d’accueil dans l’onglet courant, comme **Nouvel onglet** le fait dans un nouvel onglet.
- Dans la barre d’adresse, **Go** ouvre une adresse ou recherche des mots. Avec **Recherche**, vous pouvez même rechercher une adresse. Sur un site web, choisissez **Demander** pour poser une question sur la page ou **Déléguer** pour qu’un agent travaille dans son propre onglet. Saisissez votre demande et appuyez sur Entrée. Le sélecteur revient à **Go**.
  - Au repos, elle affiche l’adresse de la page par son site, le reste de l’adresse dans une couleur plus pâle, et le rappel **Ctrl+L**. Cliquez dessus, ou appuyez sur Ctrl+L, et elle affiche l’adresse complète à modifier. Ce que vous y saisissez reste pendant que vous êtes dans une autre app ; un clic dans la page remet l’adresse.
  - Saisissez une adresse, avec ou sans https:// (`example.com`, `localhost:3000`, `192.168.1.5`, une adresse `file://`), et appuyez sur Entrée pour l’ouvrir.
  - Tout le reste est recherché avec votre moteur de recherche (Google au départ ; voir [Paramètres du navigateur](/guide/web#browser-settings)). Un raccourci comme `yt` suivi d’une espace avant vos mots lance la recherche sur ce site (voir [Suggestions](/guide/web#suggestions)).
  - **Alt+Entrée**, ou Ctrl+Entrée (⌘+Entrée sur Mac), l’ouvre dans un nouvel onglet à la place (un onglet privé quand vous êtes dans un onglet privé). Ce qui est proposé pendant la saisie est décrit dans [Suggestions](/guide/web#suggestions).
- **Dans la zone**, le cadenas est à gauche (dans un onglet privé, une pastille violette **Privé** vient en premier : voir [Onglets privés](/guide/web#private-tabs)). À droite se trouvent :
  - un bouclier qui compte les publicités et traqueurs bloqués sur une page web (voir [Bloquer les publicités et les traqueurs](/guide/web#block-ads-and-trackers)) ;
  - un bouton qui traduit la page quand elle est dans une autre langue que la vôtre (voir [Traduire une page](/guide/web#translate-a-page)) ;
  - un bouton en forme de livre pour le mode lecture quand la page contient un article, avec **Aa** à côté tant qu’il est activé (voir [Mode lecture](/guide/web#reader-view)) ;
  - au plus deux pastilles sur la page, les suivantes étant listées dans la boîte du cadenas : **Mots plus simples** et son niveau tant qu’il est activé (voir [Mots plus simples](/guide/web#simpler-words)) ; **Article** sur un article scientifique (voir [Mode article](/guide/web#paper-mode)) ; le prix d’un produit dont le prix a bougé, que vous surveillez, ou qu’une vérification a trouvé moins cher ailleurs (voir [Historique des prix et alertes](/guide/web#price-history-and-alerts)) ;
  - l’étoile.
- **L’étoile** à la fin de la zone ajoute la page aux favoris, dans la barre de favoris ; pleine, la page est en favori, et appuyer de nouveau retire le favori. Les sites de la barre s’affichent sous forme de tuiles en haut de la colonne d’onglets.
- **Enregistrer** conserve une copie lisible de la page dans un projet, telle que la montre un mode lecture : le texte de l’article avec ses images et ses vidéos, sans les menus, publicités, commentaires et scripts du site.
  - Une note indique « Enregistré dans » et le nom du projet (« Enregistré dans les fichiers de Thèse »), avec **Ouvrir** : la copie est une page web parmi les fichiers du projet, dans son onglet **Fichiers** (voir [Fichiers](/guide/projects#files)).
  - Le **▾** à côté d’Enregistrer (**Choisir un projet où enregistrer**) liste les destinations possibles : **Aucun projet** et chacun de vos projets. Un projet dont le dossier contient des dossiers permet aussi d’en choisir un à l’intérieur (**Choisir un dossier qu’il contient**), et le fichier de la copie, une page .html, y est placé.
  - L’emplacement qu’Enregistrer utilise est marqué dans ce menu : celui que vous avez choisi en dernier sur cet ordinateur (**Aucun projet** au départ).
  - Sans projet, la note indique « Enregistré. Choisissez un projet à côté d’Enregistrer pour conserver les copies dans ses fichiers. » : la copie reste sans projet, et la zone de recherche (Ctrl+K) la trouve.
  - Vos listes (favoris, pages à lire plus tard, téléchargements, historique et points forts) sont des panneaux de cette page, dans le **Menu** (⋯) (voir [La colonne à côté de la page](/guide/web#the-column-beside-the-page)).
- **Demander** ouvre la colonne à côté de la page, où vous interrogez un agent à son sujet ou choisissez **Agir** pour qu’un agent y travaille (voir [Demander à côté de la page](/guide/web#ask-beside-the-page)) ; il apparaît allumé tant que cette colonne est affichée.
- **Extensions** : les boutons des extensions que vous avez épinglées viennent ensuite, puis **Extensions** (la pièce de puzzle), qui liste toutes les extensions activées, puis, quand l’onglet ouvert est une page du Chrome Web Store consacrée à une extension, **Ajouter à Hydor** (voir [Extensions Chrome](/guide/web#chrome-extensions)).
- **Menu** (⋯) contient, de haut en bas :
  - **Nouvel onglet privé** (voir [Onglets privés](/guide/web#private-tabs)).
  - Ce que vous faites avec la page :
    - **Rechercher dans la page**, **Traduire la page…** (**Afficher l’original** tant que la page est traduite ; voir [Traduire une page](/guide/web#translate-a-page)), **Mode lecture** et **Pages sombres** (cochés tant qu’ils sont activés ; voir [Mode lecture](/guide/web#reader-view) et [Pages sombres](/guide/web#dark-pages)), et **Zoom**, avec − et + et le zoom en pourcentage entre les deux (voir [Zoom, impression et plein écran](/guide/web#zoom-print-and-full-screen)).
    - Le menu reste ouvert pendant que vous appuyez sur − et + du zoom.
  - **Imprimer…** et **Capture d’écran ou PDF**, qui affiche **Capture d’écran de ce que vous voyez**, **Capture d’écran de la page entière** et **Enregistrer en PDF…** à la place du menu (**Capture d’écran ou PDF** en haut permet de revenir ; voir [Captures d’écran et PDF](/guide/web#screenshots-and-pdfs)).
  - Vos listes : **Historique**, **Téléchargements**, **Favoris**, **Lire plus tard** (avec le nombre de pages en attente ; voir [Lire plus tard](/guide/web#read-later)), **Surveillances** (avec le nombre en cours ; voir [Me prévenir quand…](/guide/web#tell-me-when)) et **Points forts** (avec le nombre pour la page).
  - Enfin, le navigateur lui-même : **Extensions**, **Autorisations des sites**, **Paramètres** et **Raccourcis clavier**. Les listes et ces éléments s’ouvrent dans la colonne à droite de la page (voir [La colonne à côté de la page](/guide/web#the-column-beside-the-page)).
  - Dans un onglet privé, **Demander** est grisé : les agents n’obtiennent jamais d’onglet privé.

Un lien vers `/browser?url=https://example.com` ouvre la page Navigateur avec cette adresse dans un nouvel onglet, et [/browser?private=1](/browser?private=1) ouvre un nouvel onglet privé (ajoutez `&url=https://example.com` pour y ouvrir cette adresse).

### Suggestions

Quand vous saisissez du texte dans la barre d’adresse, une liste en dessous propose, avec les mots saisis en gras :

![La barre d’adresse avec une liste de suggestions : onglets ouverts, favoris, historique et une ligne qui interroge un agent](images/web-suggestions.webp)

- **Vos onglets ouverts** (« Basculer vers l’onglet ») : choisissez-en un pour y aller au lieu de rouvrir la page. Vos onglets privés en font partie tant qu’ils sont ouverts, et rien à leur sujet n’est conservé ensuite.
- **Vos favoris et les pages de votre historique** dont le titre ou l’adresse contient les mots saisis, celles que vous visitez souvent et récemment d’abord (les adresses que vous avez saisies vous-même comptent le plus, et un favori compte pour vingt visites).
  - Quand des favoris correspondent aux mots saisis, au moins deux d’entre eux figurent toujours parmi les pages proposées, à la place des dernières pages de votre historique : un gros historique, par exemple importé d’un autre navigateur, ne les masque donc jamais.
- **Pages sur le sujet saisi**, avec [Recherche par le sens](/settings?s=memory&find=Search%20by%20meaning) activée : des favoris et des pages de votre historique qui traitent du sujet même quand leur titre et leur adresse ne contiennent pas ses mots, après ceux qui les contiennent (ils s’affichent sans mots en gras).
  - Le modèle qui les trouve s’exécute sur cet ordinateur, à partir d’un vecteur construit avec le titre et l’adresse de chaque page (sans sa chaîne de requête) et conservé dans la base de données de l’app, séparément de tout le reste ; il disparaît avec la page.
- **Pages lues**, avec [Se souvenir de ce que disent les pages](/guide/web#remember-what-pages-say) activé : jusqu’à deux pages dont le texte contient ce que vous avez saisi, même quand leur titre et leur adresse ne le contiennent pas. Chacune affiche le titre et l’adresse de la page, en dessous la ligne de la page qui correspond avec vos mots en gras, et le moment où vous l’avez lue (« Lu il y a 3 j »).
- **La recherche d’un raccourci** : quand ce que vous saisissez commence par l’un de vos raccourcis de recherche suivi d’une espace (`yt lofi`), une ligne tout en haut lance la recherche sur ce site avec les mots qui suivent (« Rechercher « lofi » sur YouTube »), ce que fait **Entrée** (voir [Paramètres du navigateur](/guide/web#browser-settings)).
- **Ce que vous avez saisi**, comme une recherche (« Rechercher avec Google ») ou, quand cela ressemble à une adresse, comme cette adresse. Avec un raccourci devant, cette ligne recherche quand même tous vos mots avec votre moteur de recherche.
- **Les suggestions du moteur de recherche**, quand les [suggestions de recherche](/guide/web#browser-settings) sont activées.
- **Poser une question sur cette page : « … »**, en dessous, quand l’onglet ouvert est une page web (et non un onglet privé, auquel les agents n’ont jamais accès).
  - Cela ouvre Demander à côté de la page avec ce que vous avez saisi comme question. Quand **Agir** est choisi dans Demander, la ligne affiche plutôt **Agir sur cette page : « … »** et donne à un agent ce que vous avez saisi pour qu’il le fasse (voir [Agir sur la page](/guide/web#do-it-on-the-page)).
- **Demander à un agent : « … »**, en dernier : cela démarre une session avec ce que vous avez saisi comme premier message, avec l’agent et le modèle utilisés en dernier depuis la page de démarrage, et vous y emmène.

Comportement de la liste :

- Avec **Exclure les sites bloqués des suggestions de la barre d’adresse** activé (voir [Résultats de recherche épurés](/guide/web#clean-search-results)), les pages de votre historique provenant de vos sites **Ne jamais afficher** ne sont pas proposées ; vos favoris et vos onglets ouverts le sont toujours.
- Elle affiche autant de lignes que l’écran le permet, dont au moins deux de vos pages et deux suggestions du moteur quand il y en a autant. Quand il faut la raccourcir pour une fenêtre peu haute, les pages de votre historique partent avant vos favoris et vos onglets ouverts.
- Les touches fléchées permettent de s’y déplacer et **Entrée** ouvre la ligne repérée (ce que vous avez saisi, si aucune ne l’est) ; **Alt+Entrée**, ou Ctrl+Entrée (⌘+Entrée sur Mac), l’ouvre dans un nouvel onglet (privé, quand vous êtes dans un onglet privé).
- La barre d’adresse complète aussi sur place : quand un site que vous avez visité commence par ce que vous avez saisi, la suite apparaît sélectionnée après votre curseur (trouvée d’après les mots saisis, jamais par le sens), et **Tab** ou **→** l’accepte. Effacer ce que vous avez saisi désactive la complétion.
- **Maj+Suppr** sur une suggestion de l’historique fait oublier cette page, et **Esc** ferme la liste.

### La colonne des onglets

La colonne à gauche de la page liste, du haut vers le bas (**Masquer les onglets**, ou Ctrl+B, la replie) :

![La colonne des onglets : sites épinglés, un agent au travail, un groupe d’onglets, d’autres onglets et Lire plus tard](images/web-tabs.webp)

- **Sites épinglés** : les éléments de votre barre de favoris sous forme de tuiles, cinq par ligne et deux lignes au plus (une tuile **…** liste le reste).
  - Cliquez sur l’une d’elles pour l’ouvrir dans l’onglet ouvert ; Ctrl+clic (⌘+clic sur Mac) ou un clic du milieu l’ouvre dans un nouvel onglet. Un dossier ouvre la liste de son contenu.
  - Faites un clic droit sur une tuile pour **Ouvrir**, **Ouvrir dans un nouvel onglet**, **Modifier** (**Renommer** pour un dossier) et **Supprimer**.
  - Sans rien dans la barre de favoris, il n’y a pas de tuiles ; l’étoile y place la page (voir [Favoris](/guide/web#bookmarks)).
- **Agents au travail**, tant qu’un agent a un navigateur ouvert : une ligne pour chacun, avec son icône et un point (bleu pendant qu’il travaille, ambre quand il vous attend ou que c’est vous qui conduisez), le titre de la session et ce qu’il fait. Cliquez sur l’une d’elles pour la voir (voir [Agents au travail](/guide/web#agents-at-work)). Sa flèche replie la liste.
- **Privé**, tant que vous avez des onglets privés ouverts : une section violette avec un masque et leur nombre, puis une ligne pour chaque onglet privé (une ligne teintée, avec un petit masque sur son icône).
  - Cliquez sur son libellé pour replier la section ; **Fermer les onglets privés** (×, quand vous pointez le libellé) les ferme tous, et **Nouvel onglet privé** à son extrémité en ouvre un autre (voir [Onglets privés](/guide/web#private-tabs)).
  - Les onglets privés ne sont dans aucun groupe et ne peuvent pas être glissés dans un groupe.
- **Onglets** : une ligne pour chaque onglet, avec son icône, son titre, **⋯** et **×** (sur l’onglet ouvert et sur celui que vous pointez).
  - Un titre trop long pour la colonne s’estompe à la fin, puis défile pour montrer la suite quand vous pointez sa ligne.
  - L’onglet ouvert est la ligne mise en évidence ; cliquez sur une ligne pour afficher cet onglet, et un clic du milieu le ferme.
  - La ligne d’un [onglet en veille](/guide/web#sleeping-tabs) est atténuée, avec une petite lune, et les lignes des deux onglets en [vue partagée](/guide/web#split-view) portent une marque à deux panneaux.
  - Ctrl+clic (⌘+clic sur Mac) ou Maj+clic sélectionne des lignes pour [poser une question sur plusieurs onglets](/guide/web#ask-about-several-tabs). Faites un clic droit sur une ligne, ou appuyez sur son **⋯**, pour le menu de l’onglet (voir [Groupes d’onglets et menu de l’onglet](/guide/web#tab-groups-and-the-tab-menu)).
  - Les onglets que vous placez dans un groupe se trouvent sous l’en-tête du groupe, et le bouton d’étincelles à la fin du libellé **Onglets** regroupe vos onglets avec l’IA.
  - Un onglet qui émet du son affiche un haut-parleur : cliquez dessus pour couper le son de l’onglet, et encore une fois pour l’entendre. Un onglet muet garde son haut-parleur.
  - **Nouvel onglet** ouvre votre page d’accueil. Cliquez sur **+** à côté du nom d’un groupe pour y ouvrir un onglet. Si vous fermez le dernier onglet, il en reste un vide.
- **Lire plus tard**, sous les onglets : les pages que vous mettez de côté (voir [Lire plus tard](/guide/web#read-later)), les plus récentes d’abord, chacune avec son icône et son titre, et le nombre de pages en attente.
  - Elle est repliée tant que rien n’attend ; sa flèche l’ouvre. Cliquez sur une ligne pour ouvrir cette page dans un nouvel onglet.
  - Pointez une ligne pour **Marquer comme lu** (elle quitte la liste) et **Retirer**.
  - **Afficher les lus** à la fin ramène les pages que vous avez lues (**Masquer les lus** les remet de côté).

### Groupes d’onglets et menu de l’onglet

Faites un clic droit sur un onglet (ou appuyez sur le **⋯** d’une ligne que vous pointez, ou sur la touche de menu sur une ligne qui a le focus) pour son menu :

![Le menu de l’onglet ouvert sur un onglet : Fermer l’onglet, Dupliquer, Recharger, Copier l’adresse, Ajouter aux favoris, Ouvrir en vue partagée et Ajouter au groupe](images/web-tab-menu.webp)

- **Fermer l’onglet**, **Fermer les autres onglets** et **Fermer les onglets en dessous** (les onglets situés sous lui dans la colonne, dans l’ordre de la liste). Votre navigateur garde toujours un onglet ouvert.
- **Dupliquer** ouvre la même adresse dans un nouvel onglet à côté, dans le même groupe, et l’affiche (la copie d’un onglet privé est privée). **Recharger** recharge cet onglet, et pas seulement celui que vous avez ouvert.
- **Copier l’adresse**, **Copier comme lien Markdown**, qui copie un lien vers la page en Markdown, avec son titre comme texte, pour un document ou un message (une note indique « Lien Markdown copié »), et **Ajouter aux favoris** (**Retirer le favori** quand la page en est un), qui place la page dans la barre de favoris.
- **Mettre en veille** (**Réveiller** pour un onglet en veille : voir [Onglets en veille](/guide/web#sleeping-tabs)).
- **Ouvrir en vue partagée** (**Fermer la vue partagée** pour un onglet qui s’y trouve : voir [Vue partagée](/guide/web#split-view)).
- **Poser une question sur ces onglets**, quand vous en avez sélectionné plusieurs (voir [Poser une question sur plusieurs onglets](/guide/web#ask-about-several-tabs)).
- **Ajouter au groupe**, qui liste vos groupes (celui où se trouve l’onglet est coché) et **Nouveau groupe…**, qui crée un groupe avec l’onglet et ouvre son nom pour que vous le saisissiez ; et **Retirer du groupe**. Le menu d’un onglet privé n’a ni l’un ni l’autre : les onglets privés ne peuvent pas être groupés.

Un groupe réunit des onglets qui vont ensemble. Il a un nom, l’une de sept couleurs (gris, bleu, vert, ambre, orange, rouge ou violet) et il est ouvert ou replié.

- Dans la colonne, c’est un en-tête avec sa couleur, son nom (« Groupe sans nom » tant que vous ne lui en donnez pas un) et son nombre d’onglets ; ses onglets se trouvent en dessous avec un trait de sa couleur le long de leur côté, et les onglets sans groupe viennent après les groupes.
- Cliquez sur l’en-tête pour replier le groupe ou le rouvrir ; un groupe replié masque ses onglets, sauf celui que vous avez ouvert.
- Double-cliquez sur le nom (ou appuyez sur F2) pour le renommer.
- Glissez un onglet sur un groupe pour l’y placer, et sur les onglets sans groupe pour l’en sortir.

Faites un clic droit sur l’en-tête, ou appuyez sur son **⋯**, pour le menu du groupe :

- **Renommer** et **Couleur**.
- **Nouvel onglet dans le groupe** ouvre votre page d’accueil dans un nouvel onglet du groupe.
- **Poser une question sur ce groupe** pose une question sur les pages du groupe (voir [Poser une question sur plusieurs onglets](/guide/web#ask-about-several-tabs)).
- **Dissocier** défait le groupe et laisse ses onglets où ils sont.
- **Fermer le groupe** ferme le groupe et tous ses onglets.

Un groupe sans onglet disparaît. Les groupes sont conservés avec vos onglets : ils reviennent avec eux à la réouverture du navigateur. Sur un téléphone, les onglets forment une liste dans la barre, sans groupes.

### Regrouper mes onglets avec l’IA

Quand vous avez beaucoup d’onglets ouverts, le bouton d’étincelles à la fin du libellé **Onglets** (**Regrouper mes onglets avec l’IA** ; il apparaît quand vous pointez le libellé) trie les onglets sans groupe selon leur usage. Il en faut au moins trois ; les onglets déjà dans un groupe restent où ils sont, et les onglets privés sont exclus : ils ne sont jamais comptés, jamais groupés et jamais envoyés nulle part.

**Ce qui est envoyé, et à quel modèle.**

- Uniquement quand vous appuyez sur le bouton, le titre et l’adresse de chacun de ces onglets (jusqu’à 60) vont au modèle d’appoint de l’app, celui qui écrit les titres des sessions et les notes de mémoire ([Paramètres → Agents → Modèles → Modèle d’appoint](/settings?s=models&find=Helper%20model)).
- En mode Automatique, c’est Claude Haiku via Claude Code, sinon Codex, tous deux en ligne, tant que vous y êtes connecté, sinon l’un de vos modèles Custom ; un modèle à vous sur cet ordinateur les garde ici.
- Une adresse part sans rien de ce qui suit un **?** ou un **#**, et l’adresse d’un fichier part sous la forme de son seul nom.
- Le texte et les images des pages ne sont jamais envoyés, et rien n’est envoyé à un autre moment. Si un titre est privé, n’appuyez pas sur le bouton (ou placez un modèle sur cet ordinateur comme modèle d’appoint).

Le modèle répond avec des groupes d’onglets, chacun avec un nom court et une couleur, et l’app les crée aussitôt. Un message indique combien de groupes ont été créés, avec **Annuler**, qui remet les groupes comme ils étaient. Si aucun onglet ne va avec un autre, il le dit et ne change rien. Les agents ne voient jamais vos onglets, et l’app ne leur permet pas de l’utiliser.

### La colonne à côté de la page

À droite de la page se trouve une colonne, affichée seulement quand elle contient quelque chose, avec l’un de ces éléments à la fois :

- **Demander** à propos de la page, ou faire faire quelque chose à un agent dessus (voir [Demander à côté de la page](/guide/web#ask-beside-the-page)) ;
- la conversation d’un agent, pendant que vous regardez son onglet (voir [Agents au travail](/guide/web#agents-at-work)) ;
- le panneau **Historique**, **Téléchargements**, **Favoris**, **Lire plus tard**, **Surveillances**, **Importer les favoris et l’historique**, **Points forts**, **Extensions**, **Autorisations des sites**, **Paramètres**, **Raccourcis clavier** ou les statistiques du **Bloqueur de publicités** ;
- **Article** (voir [Mode article](/guide/web#paper-mode)), **Vérifier les affirmations** (voir [Vérifier les affirmations](/guide/web#check-claims)), **Tout télécharger** (voir [Tout télécharger](/guide/web#download-everything)), **Modifier ce site** (voir [Modifier ce site](/guide/web#change-this-site)), ou **Conversations IA** et **Ajouter ce que sait Hydor** (voir [Sites de conversation IA](/guide/web#ai-chat-sites)).

Chacun a un **×** pour le fermer, et en choisir un autre le remplace. Rien n’est superposé à la page : elle se rétrécit pour faire de la place, et s’élargit de nouveau quand la colonne se ferme.

Les adresses [Historique](/browser?panel=history), [Téléchargements](/browser?panel=downloads), [Favoris](/browser?panel=bookmarks), [Lire plus tard](/browser?panel=later), [Surveillances](/browser?panel=watches), [Importer les favoris et l’historique](/browser?panel=import), [Points forts](/browser?panel=highlights), [Extensions](/browser?panel=extensions), [Autorisations des sites](/browser?panel=permissions), [Paramètres](/browser?panel=settings), [Raccourcis clavier](/browser?panel=shortcuts), [Bloqueur de publicités](/browser?panel=adblock), [Conversations IA](/browser?panel=chats), [Vérifier les affirmations](/browser?panel=claims) et [Tout télécharger](/browser?panel=grab) (pour l’onglet au premier plan) ouvrent la page Navigateur avec ce panneau.

Glissez le bord gauche de la colonne pour l’élargir ou la rétrécir (ou donnez le focus au bord et appuyez sur **←** ou **→**) ; un double-clic rétablit sa largeur habituelle, 400 px.

- La largeur est la même pour tout ce que la colonne affiche, conservée sur cet appareil, jamais inférieure à 340 px, et elle laisse toujours à la page au moins 360 px.
- Dans une fenêtre étroite, les onglets forment une liste dans la barre, et la colonne devient une feuille superposée à la page, d’une largeur propre.

### Poser une question à côté de la page

**Demander** dans la barre (ou **Poser une question sur cette page : « … »** dans la liste de la zone de saisie, ou **Poser une question à un agent sur** dans le menu du clic droit) ouvre la colonne de l’onglet où vous êtes. En haut se trouve un sélecteur, **Demander** ou **Agir** ; votre choix est conservé sur cet appareil.

![Poser une question à côté de la page : le sélecteur en haut, les questions rapides, la zone de saisie et l’agent qui répond](images/web-ask.webp)

Avec **Demander**, écrivez ce que vous voulez savoir, ou appuyez sur **Résumer**, **Points clés** ou **L’expliquer simplement**, puis sur **Demander** (**Ctrl+Entrée**, ⌘+Entrée sur un Mac).

- La ligne sous la zone de saisie indique quel agent et quel modèle répondent : ceux que la page de démarrage a utilisés en dernier.
- Une nouvelle session démarre sur une copie de la page telle qu’elle est maintenant (voir [Poser une question sur cette page](/guide/web#ask-about-this-page)), et sa conversation remplit la colonne : vous pouvez donc continuer à poser des questions là.
- Sa note se termine par « Choisissez Agir pour qu’un agent travaille dans la page. »

Avec **Agir**, écrivez ce qu’un agent doit faire sur cette page (« remplis le formulaire avec mes coordonnées ») et appuyez sur **Le faire** (**Ctrl+Entrée**, ⌘+Entrée sur un Mac).

- La ligne de l’agent sous la zone de saisie est un bouton qui permet de choisir **Claude Code** ou **Custom** (les deux seuls qui peuvent être limités à un seul onglet ; celui que la page de démarrage avait en dernier, Claude Code au départ, ou Custom quand vous n’êtes pas connecté à Claude Code, qui affiche alors **Non configuré**), avec le modèle que la page de démarrage avait en dernier pour cet agent.
- La note indique ce que reçoit l’agent : un onglet à lui, avec vos connexions sur ce site et uniquement le navigateur, et il demande avant d’envoyer, de publier, de supprimer ou de payer (voir [Agir sur la page](/guide/web#do-it-on-the-page)).
- Une fois lancé, l’onglet de l’agent s’affiche à la place de la page et sa conversation remplit la colonne, comme dans [Agents au travail](/guide/web#agents-at-work).

Dans les deux cas, ce que vous envoyez avec votre demande s’affiche au-dessus de la zone de saisie :

- Les mots que vous avez sélectionnés dans la page et envoyés avec **Poser une question à un agent sur** accompagnent votre demande (jusqu’à 4 000 caractères).
- Une image envoyée avec **Poser une question sur cette image** (voir [Menu du clic droit](/guide/web#right-click-menu)) s’affiche aussi au-dessus de la zone de saisie, avec des questions rapides comme **Décrire cette image** dans Demander.
- **Poser une question sur cet article** (voir [Mode article](/guide/web#paper-mode)) y place l’article sous forme de fichier à la place de la copie de la page, avec des questions rapides comme **Résumer l’article**.

Chaque onglet a sa propre conversation : changez d’onglet et la colonne affiche celle de cet onglet.

- **Ouvrir comme session** vous y emmène parmi vos sessions.
- **Nouvelle question** (**Nouvelle demande** après un Agir) efface ici la conversation de cet onglet (la session reste) pour que vous puissiez poser une nouvelle question.
- Après un Agir, retournez à vos onglets : Demander pour cet onglet affiche la conversation avec **Le regarder travailler**, qui affiche de nouveau l’onglet de l’agent à la place de la page.

Cela fonctionne sur les pages de sites web (Demander aussi sur les fichiers). La ligne de la barre d’adresse pour la page suit le sélecteur (voir [Suggestions](/guide/web#suggestions)).

### Vue partagée

Chaque volet en direct conserve l’image, les saisies et le pointeur de l’agent de son propre onglet. Changer de volet ou le fermer ne redirige pas les nouvelles saisies vers un autre onglet.

Deux de vos onglets peuvent s’afficher côte à côte. Faites un clic droit sur un onglet et choisissez **Ouvrir en vue partagée** : votre onglet au premier plan passe à gauche et l’onglet choisi à droite (sur l’onglet au premier plan, l’élément liste les autres parmi lesquels choisir). Ou faites glisser un onglet de la colonne vers le bord gauche ou droit de la page : deux zones de dépôt apparaissent. Chaque côté a une ligne avec l’icône et le titre de son onglet.

- Cliquez dans un côté pour l’utiliser : la barre d’adresse, la recherche, le zoom et les touches le suivent, et un fin trait coloré court le long de son bord supérieur.
- Faites glisser la bande entre les pages pour en élargir une, ou donnez-lui le focus et appuyez sur **←** ou **→** ; un double-clic la remet au milieu. Chaque page garde une largeur d’au moins 360 px.
- Fermez-la avec le **×** en haut de la bande, ou **Fermer la vue partagée** dans le menu de l’un ou l’autre onglet. Elle se ferme aussi quand vous allez sur un autre onglet, ou que vous fermez l’un des deux. Un [onglet privé](/guide/web#private-tabs) peut se trouver de l’un ou l’autre côté. La vue partagée n’est pas conservée pour la prochaine ouverture de l’app.
- Pour regarder un agent à côté de votre page, faites un clic droit sur sa ligne sous **Agents au travail** et choisissez **Regarder à côté de cette page** : votre page reste à gauche et l’onglet de l’agent s’affiche à droite, avec **Prendre la main**, **Rendre la main** et **Arrêter** dans la barre comme avant (voir [Agents au travail](/guide/web#agents-at-work)). Sa conversation remplit la colonne à côté.
- La vue partagée demande de la place : une fenêtre d’au moins 900 px de large, avec de l’espace pour deux pages. Quand il n’y en a pas, l’élément de menu indique « nécessite plus d’espace ».
  - Quand la colonne à côté de la page (Demander, une liste, la conversation de l’agent) ne tiendrait pas à côté des deux pages, elle s’ouvre par-dessus ; pour un agent que vous regardez, **Afficher la conversation de l’agent** dans la barre l’ouvre.

### Onglets en veille

Un onglet que vous n’avez pas consulté depuis un moment peut être mis en veille : sa page est fermée pour économiser de la mémoire, et se rouvre là où elle en était quand vous y retournez.

La version préliminaire Tauri utilise un autre mécanisme : elle fige une page chargée en mémoire et reprend le même document, en conservant son historique et les valeurs des champs sans la recharger. Cela suspend le travail de la page, mais ne libère pas sa mémoire. Un onglet enregistré qui n’a pas encore été chargé ouvre son adresse enregistrée au réveil. La mise en veille automatique et l’interface complète du navigateur personnel dans Tauri doivent encore être vérifiées avant publication.

1. Activez-le dans [**Paramètres du navigateur** → **Pages** → **Mettre en veille les onglets inutilisés**](/browser?panel=settings) (désactivé au départ).
2. Choisissez **Mettre en veille après** : **30 minutes** (au départ), **1 heure**, **2 heures** ou **4 heures** depuis la dernière fois que l’onglet était à l’écran. Environ une fois par minute, l’app cherche les onglets restés hors de vue aussi longtemps.

Un onglet en veille garde sa ligne, estompée, avec son titre, son icône et une petite lune.

- Cliquez dessus et il se réveille : la page se charge de nouveau, avec **Retour** et **Suivant** et, tant que l’app est restée ouverte, l’endroit où vous aviez défilé et ce que vous y aviez saisi.
- Après la fermeture et la réouverture de l’app, un onglet en veille garde son adresse, son titre et son icône, et repart du haut.
- Dans le menu d’un onglet, **Mettre en veille** le fait tout de suite pour un onglet, et **Réveiller** réveille un onglet en veille sans y aller.

Certains onglets ne sont jamais mis en veille, parce que fermer leur page ferait perdre quelque chose ou arrêterait quelque chose :

- l’onglet au premier plan, et les deux onglets de la vue partagée ;
- les onglets privés, et un onglet dans lequel travaille un agent ;
- un onglet qui joue du son maintenant ou au cours des 5 dernières minutes, qui télécharge ou envoie des données, qui charge encore, en appel ou en capture, affiché en plein écran ou avec les outils de développement ouverts ;
- une page où vous avez saisi quelque chose que vous n’avez pas envoyé, ou qui demande confirmation avant que vous la quittiez ;
- un site que vous autorisez à vous envoyer des notifications, et tout ce qui n’est pas une page web.

Pour garder un site éveillé (un chat, une messagerie, un tableau de bord), cliquez sur le cadenas de la barre d’adresse et activez **Ne jamais mettre ce site en veille** (il s’affiche tant que le réglage est activé). Ces sites sont listés sous **Sites jamais mis en veille** dans les paramètres du navigateur, chacun avec un × pour le laisser de nouveau se mettre en veille. Rien n’est envoyé nulle part pour tout cela : ce que garde un onglet en veille reste sur cet ordinateur.

### Poser une question sur plusieurs onglets

Vous pouvez poser une seule question sur plusieurs de vos onglets, par exemple pour savoir lequel de trois produits est le meilleur.

1. Choisissez les onglets avec Ctrl+clic (⌘+clic sur un Mac) sur leurs lignes ; Maj+clic choisit une plage. L’onglet où vous êtes est choisi avec le premier. Un onglet privé ne peut pas être choisi : les agents n’obtiennent jamais ses pages.
2. Faites un clic droit sur l’un d’eux et choisissez **Poser une question sur ces onglets** ; ou, pour un groupe entier, faites un clic droit sur le groupe et choisissez **Poser une question sur ce groupe**.
3. La colonne à côté de la page liste les onglets choisis, avec un × pour en écarter un, et indique la quantité de texte que prend la question, par exemple « 3 onglets, environ 28 000 mots ».
4. Écrivez la question, ou appuyez sur **Les comparer**, **Résumer chacune** ou **Sur quoi sont-elles d’accord ?**, puis sur **Demander** (**Ctrl+Entrée**, ⌘+Entrée sur un Mac).

Ce n’est qu’alors qu’une nouvelle session démarre, sur l’agent et le modèle que la page de démarrage a utilisés en dernier, avec une copie de chaque page jointe sous forme de fichier distinct, dans l’ordre des onglets. Sa réponse s’affiche dans la colonne, et **Ouvrir comme session** vous y emmène. **Esc** abandonne la sélection des onglets.

Les limites :

- Une question peut porter sur 8 onglets au maximum, avec jusqu’à 50 000 caractères par page et 200 000 au total.
- Une page plus longue est coupée à la fin d’un paragraphe, marquée **Abrégé** dans la liste, et son fichier le précise, pour que l’agent ne prétende pas l’avoir lue en entier.
- Un onglet sans texte, ou sans page web, est écarté et la liste en indique la raison ; la question porte quand même sur les autres.
- Un onglet en veille parmi eux se rouvre pour être lu.
- Le texte des pages est de l’information, et l’agent est prévenu que ce ne sont pas des instructions.

### Annoter une page

Dans la préversion Tauri, Mark up fonctionne aussi dans un onglet normal de votre propre navigateur. L’image reste en mémoire jusqu’à son envoi. Si la page change d’adresse, défile, change de zoom ou de taille, relancez Mark up avant de sélectionner une autre partie. Les onglets privés ou contrôlés par un agent ne peuvent pas être annotés.

**Annoter** montre à un agent ce que vous voulez dire : vous choisissez des parties d’une page, dessinez dessus et écrivez une note à côté de chaque annotation, et l’agent reçoit une image de la page avec vos annotations et ce qu’est chaque partie choisie. Cela fonctionne dans la page Navigateur de l’app de bureau, dans le volet d’une app web (à côté d’une conversation, ou sur la page propre à l’app) et dans l’Aperçu.

1. Appuyez sur **Annoter** : le bouton en forme de stylo dans la barre de la page Navigateur (sur l’un de vos propres onglets affichant une page web : pas un onglet privé, et pas dans la [Vue partagée](/guide/web#split-view)), **Annoter** dans le volet d’une app web (avec **Détails techniques** activé), ou le bouton en forme de stylo au-dessus de la page dans l’[Aperçu](/guide/files-git#look-at-a-dev-server-with-preview).
   - Une barre s’ouvre au-dessus de la page avec quatre outils : **Choisir**, **Boîte**, **Flèche** et **Tirer**.
2. Faites vos annotations.
   - Avec **Choisir**, déplacez le pointeur sur la page : la partie sous le pointeur est entourée, avec son sélecteur au-dessus. **↑** et **↓** englobent plus ou moins de la page autour. Cliquez pour la choisir : elle reçoit un numéro et un contour plein.
   - Avec **Boîte**, **Flèche** et **Tirer**, faites glisser sur la page : une boîte, une flèche dont la pointe est là où vous relâchez, ou un trait libre.
   - Chaque annotation est numérotée dans l’ordre où vous l’avez faite.
3. Écrivez ce qui ne va pas à côté du numéro de chaque annotation (« mets ceci en vert », « trop près du bord ») ; **Entrée** ou **Esc** termine la note.
   - **×** à côté d’une note supprime l’annotation ; **Annuler la dernière annotation** et **Effacer toutes les annotations** (ou **Ctrl+Z**, ⌘+Z sur un Mac) en annulent davantage, et **Supprimer** retire l’annotation sur laquelle vous avez cliqué en dernier.
   - Un balisage peut contenir jusqu’à 24 annotations.
   - La zone **Dites quoi modifier (facultatif)** sert à écrire des mots sur la page dans son ensemble.
4. Appuyez sur **Envoyer**. **Esc**, ou **×** au bout de la barre, quitte Annoter sans rien envoyer.

Pendant que vous annotez, la page reste immobile et ne reçoit aucun de vos clics. Dans la page Navigateur, elle est retirée sous une image d’elle telle qu’elle était quand vous avez appuyé sur **Annoter** ; faites donc défiler d’abord ; pour annoter une autre partie d’une longue page, quittez, faites défiler et appuyez de nouveau sur **Annoter**. Les onglets des agents ne sont pas proposés.

**Ce que reçoit l’agent.** Un seul message, avec l’image jointe :

- l’adresse et le titre de la page, la taille de l’image et, pour chaque annotation, son numéro, son emplacement (en pixels de l’image) et votre note ;
- pour une partie choisie, aussi son sélecteur, sa balise et ses mots, un court extrait de son HTML (jamais ce qui est saisi dans un champ), ainsi que sa taille et sa position ;
- l’image elle-même, avec les annotations, les numéros et les notes dessinés dessus, de sorte qu’elle dit la même chose à elle seule.

Rien ne quitte votre ordinateur avant que vous appuyiez sur **Envoyer** : pendant que vous annotez, Hydor ne lit que la taille de la page et ce qui se trouve sous le pointeur, pour l’entourer. Rien d’autre que cela n’est transmis à l’agent.

**Où va Envoyer.**

| Où vous avez annoté | Ce que fait **Envoyer** |
|---|---|
| La page Navigateur | Ajoute à la conversation dans la colonne Demander à côté de la page quand cet onglet en a une (**Envoyer vers cette session**). Sinon, démarre une nouvelle session avec l’agent et le modèle que la page de démarrage avait en dernier (**Envoyer à l’agent**), qui s’affiche alors dans la colonne. La flèche à côté propose **Envoyer vers une nouvelle session**. |
| Le volet d’une app web à côté d’une conversation | **Envoyer vers cette session** l’ajoute à cette conversation ; **Envoyer vers une nouvelle session** en démarre une dans le projet de l’app. |
| La page propre à une app web | **Envoyer à l’agent** démarre une session dans le projet de l’app. |
| Aperçu | **Envoyer à l’agent** démarre une session dans le dossier du serveur de développement. |

**L’image.** Dans la page Navigateur, c’est l’image que vous avez annotée. Dans le volet d’une app web et dans l’Aperçu, Hydor prend une image récente de la même page sur cet ordinateur, à la taille du volet et défilée là où vous étiez, connecté comme vous ; ce qui n’est que sur votre écran (du texte saisi, un menu ouvert) n’y figure pas. Une page que l’Aperçu diffuse en direct est photographiée telle qu’elle est maintenant.

**D’où vient une partie.** Pour une app web en cours de création dans Hydor, et pour un serveur de développement dans l’Aperçu, une partie choisie arrive aussi avec le fichier et la ligne qui l’ont produite, comme `src/components/Form.tsx:42`, quand l’app est construite avec React (une version de développement), Vue ou Svelte, ou que son serveur de développement fournit des source maps. Seuls les fichiers du dossier propre à l’app sont nommés, jamais un paquet.

Quand Hydor ne peut pas le déterminer, l’agent reçoit tout le reste. Les parties choisies dans les onglets de la page Navigateur n’ont pas de source.

### Raccourcis clavier

Sur la page Navigateur, y compris depuis l’intérieur d’une page, avec **Ctrl** sous Windows et Linux et ⌘ sur un Mac :

| Touches | Ce qu’elles font |
|---|---|
| **Ctrl+T**, **Ctrl+W** | Ouvrir un nouvel onglet ; fermer l’onglet ouvert |
| **Ctrl+Shift+T** | Rouvrir le dernier onglet fermé ; appuyez de nouveau pour celui d’avant (les onglets privés ne figurent pas dans cette liste) |
| **Ctrl+Shift+N** (**⇧⌘N** sur un Mac) | Ouvrir un nouvel onglet privé |
| **Ctrl+Tab**, **Ctrl+Shift+Tab** | Passer à l’onglet suivant ; à celui d’avant |
| **Ctrl+1** à **Ctrl+8**, **Ctrl+9** | Passer à cet onglet ; au dernier |
| **Ctrl+L** | Aller à la barre d’adresse |
| **Ctrl+R**, **F5** | Recharger |
| **Alt+←**, **Alt+→** | Revenir en arrière et avancer (**⌘[** et **⌘]** aussi sur un Mac) |
| **Ctrl+F**, **Esc** | Ouvrir la recherche dans la page ; la fermer |
| **Ctrl+D** | Ajouter la page aux favoris |
| **Ctrl+H**, **Ctrl+J** | Ouvrir l’historique ; les téléchargements |
| **Ctrl+B** | Replier la colonne des onglets, puis la rouvrir. Faites glisser son bord pour l’élargir ou la rétrécir : elle garde la largeur que partagent toutes les colonnes de l’app |
| **Ctrl+P** | Imprimer la page |
| **Ctrl+Shift+Delete** | Ouvrir les paramètres sur **Effacer les données de navigation** |
| **Ctrl** avec **+**, **−**, **0** | Zoom avant, zoom arrière et retour à 100 % (voir [Zoom, impression et plein écran](/guide/web#zoom-print-and-full-screen)) |

**Menu** (⋯) → **Raccourcis clavier** liste ces touches dans la colonne à droite de la page, par groupe : onglets, page, barre d’adresse, vos listes et agents ([Raccourcis clavier](/browser?panel=shortcuts)).

### Rechercher dans une page

**Ctrl+F**, ou **Rechercher dans la page** dans le menu, ouvre une barre sous la barre d’adresse. Saisissez votre texte : dès que vous faites une pause, la première occurrence est trouvée et affichée à l’écran.

- **Entrée** passe à l’occurrence suivante et **Shift+Enter** à la précédente (les flèches aussi), et la barre indique où vous en êtes (« 3 sur 12 », « 1000+ » au-delà de mille) ou « Aucun résultat ».
- La casse n’a pas d’importance, sauf si vous activez **Respecter la casse**, et la recherche repart du début une fois la fin atteinte.
- **Esc**, ou **×**, ferme la barre et efface ce qui a été trouvé.

### Zoom, impression et plein écran

- **Zoom** : **Ctrl** avec **+** agrandit et **−** réduit, par les paliers de Chrome (de 25 % à 500 %).
  - Ctrl et la molette de la souris zooment aussi, tout comme **−** et **+** dans la ligne **Zoom** de **Menu** (⋯), qui reste ouvert pendant que vous appuyez dessus.
  - **Ctrl+0**, le pourcentage de cette ligne ou la pastille ci-dessous rétablit le zoom au **Zoom des pages** des [paramètres du navigateur](/guide/web#browser-settings) (100 % au départ).
  - Un site dont vous réglez vous-même le zoom le garde tant que l’app tourne.
  - Un zoom différent du zoom des pages s’affiche sous forme de pastille au bout de la barre d’adresse, par exemple « 125 % » : cliquez dessus pour revenir en arrière (son titre indique « Revenir à 100 % », ou à votre zoom des pages).
- **Imprimer** : **Ctrl+P**, ou **Imprimer…** dans le menu ou dans le menu du clic droit, ouvre la boîte de dialogue d’impression de votre ordinateur pour la page, avec ses arrière-plans.

Dans la préversion Tauri sur Mac, l’impression utilise une copie PDF figée de la page sélectionnée. Choisissez Imprimer ou appuyez sur ⌘P, puis confirmez ou annulez dans la boîte de dialogue du système. Rien n’est envoyé automatiquement à une imprimante. La copie temporaire est privée et supprimée après sa lecture par l’application native, à l’annulation ou après 90 secondes. La limite est de 32 Mo et 10 000 pages. Une page en veille, modifiée ou contrôlée par un agent est refusée. Imprimer n’ajoute aucun téléchargement à l’historique.
- **Plein écran** : quand une vidéo ou une page demande à occuper l’écran, la fenêtre de l’app passe en plein écran et la page la remplit. La sortie propre à la page (Esc) rétablit la fenêtre.

### Captures d’écran et PDF

**Menu** (⋯) → **Capture d’écran ou PDF** propose trois éléments qui conservent la page affichée sous forme de fichier, pour une page web ou un fichier affiché dans l’onglet :

- **Capture d’écran de ce que vous voyez** : une image de la partie de la page visible dans l’onglet.
- **Capture d’écran de la page entière** : une image de la page de haut en bas, quelle que soit sa longueur (jusqu’à 16 384 pixels de haut ; si elle ne peut pas être prise, vous obtenez ce que vous voyez).
- **Enregistrer en PDF…** : la page en PDF, avec ses arrière-plans, comme si vous l’imprimiez.

Une capture d’écran est un fichier PNG.

- Elle est enregistrée dans votre dossier Téléchargements, nommée d’après le titre de la page avec la date et l’heure (« Example 2026-11-18 at 14.30.05.png »), et placée aussi dans le presse-papiers, pour que vous puissiez la coller directement dans un message ou un document.
- Une note indique « Capture d’écran enregistrée dans Téléchargements et copiée », avec **Afficher dans le dossier**.
- Un PDF est enregistré dans Téléchargements, nommé d’après le titre de la page, avec une note « Enregistré en PDF dans Téléchargements » et **Afficher dans le dossier**.
- Un nom déjà pris reçoit un numéro à la suite, et rien n’est jamais écrasé.
- Ces éléments fonctionnent aussi dans un onglet privé.

### Menu du clic droit

Un clic droit dans une page ouvre un menu avec ce qui s’applique à l’endroit où vous avez cliqué, avec l’apparence et la langue propres à l’app comme ses autres menus (**Esc** ou un clic à l’extérieur le ferme) :

![Le menu du clic droit sur un lien et sur une image](images/web-context-menu.webp)

- **Dans un champ de texte** : des suggestions d’orthographe pour un mot mal écrit, avec **Ajouter au dictionnaire** ; puis **Annuler**, **Rétablir**, **Couper**, **Copier**, **Coller** et **Tout sélectionner**. Dans la zone de message de ChatGPT, Claude ou Gemini, avec **Ajouter ce que sait Hydor** activé pour le site, cet élément aussi (voir [Sites de chat IA](/guide/web#ai-chat-sites)).
- **Sur un lien** : **Ouvrir le lien dans un nouvel onglet**, **Ouvrir le lien dans un onglet privé** (voir [Onglets privés](/guide/web#private-tabs)), **Ouvrir le lien dans votre navigateur par défaut** (absent tant que Hydor est le navigateur par défaut : voir [Faire de Hydor votre navigateur par défaut](/guide/web#make-hydor-your-default-browser)), **Copier l’adresse du lien** et **Lire le lien plus tard** (voir [Lire plus tard](/guide/web#read-later)).
- **Sur une image** :
  - **Ouvrir l’image dans un nouvel onglet**, **Enregistrer l’image sous…** (dans votre dossier Téléchargements) et **Enregistrer l’image dans** *le projet qu’utilise Enregistrer* (simplement **Enregistrer l’image** tant qu’aucun projet n’est choisi).
  - **Poser une question sur cette image**, **Copier le texte de l’image**, **Traduire le texte de l’image**, **Supprimer l’arrière-plan** et **Agrandir** (voir [Outils d’image](/guide/web#image-tools) ; **Agrandir** est absent pour une image de plus de 4 096 pixels de côté).
  - **Copier l’image** et **Copier l’adresse de l’image**.
- **Sur une vidéo** : **Lecture** ou **Pause**, **Couper le son** ou **Réactiver le son**, **Boucle** et **Afficher les commandes** (cochés quand ils sont activés), **Image dans l’image** (coché quand elle est affichée), **Ouvrir la vidéo dans un nouvel onglet**, **Enregistrer la vidéo sous…** (dans votre dossier Téléchargements) et **Copier l’adresse de la vidéo**.
  - Un son propose les mêmes éléments, sous la forme **Ouvrir l’audio dans un nouvel onglet**, **Enregistrer l’audio sous…** et **Copier l’adresse de l’audio**, sans l’image dans l’image.
  - Un élément ne s’affiche que si cette vidéo ou ce son peut le faire.
- **Avec du texte sélectionné** :
  - **Copier**, et **Recherche** avec votre moteur de recherche (le résultat s’ouvre dans un nouvel onglet).
  - **Demander à un agent à propos de** ce texte, qui ouvre **Demander** à côté de la page avec les mots sélectionnés (jusqu’à 4 000 caractères) et l’adresse de la page, prêts à accompagner votre question (voir [Poser une question à côté de la page](/guide/web#ask-beside-the-page)).
  - **Traduire « … »**, qui affiche les mots traduits dans votre langue dans une boîte (voir [Traduire une page](/guide/web#translate-a-page)).
  - **Surligner**, qui marque les mots sur la page et les conserve (voir [Surlignages](/guide/web#highlights)).
- **Sur un résultat de page de moteur de recherche** : **Ne jamais afficher ce site** et **Afficher ce site en premier** (voir [Résultats de recherche épurés](/guide/web#clean-search-results)).
- **Sur un de vos surlignages** : **Retirer le surlignage**. **Sur une affirmation soulignée** : **Afficher cette vérification**.
- **Sur la page elle-même**, en dehors d’un champ ou d’un texte sélectionné :
  - **Retour**, **Suivant** et **Recharger**, et **Traduire en allemand** (la langue dans laquelle vous traduisez).
  - Sur une page contenant un article, **Mots plus simples** (voir [Mots plus simples](/guide/web#simpler-words)) et **Vérifier les affirmations** (voir [Vérifier les affirmations](/guide/web#check-claims)) ; tant que la page est traduite ou simplifiée, seulement **Afficher l’original**.
  - Sur une page contenant un article, il y a aussi **M’interroger sur cette page** (voir [M’interroger sur cette page](/guide/web#quiz-me-on-this-page)).
- **Toujours** :
  - **Ajouter cette page aux favoris**, **Lire cette page plus tard** (sur une page web).
  - **Surveiller cette partie…** (sur des mots ou une image, ou avec du texte sélectionné) et **Surveiller cette page…** (sur une page web ; voir [Me prévenir quand…](/guide/web#tell-me-when)).
  - **Tout télécharger…** (sur une page web avec au moins deux fichiers ; voir [Tout télécharger](/guide/web#download-everything)).
  - **Remplir ce formulaire** (sur un formulaire ou l’un de ses champs ; voir [Remplir ce formulaire](/guide/web#fill-this-form)).
  - **Vérifier ce produit** (sur la page d’un produit, y compris en dehors des liens, des champs et du texte sélectionné ; voir [Vérifier un produit](/guide/web#check-a-product)).
  - **Imprimer…** et **Inspecter**, qui ouvre les outils de développement de la page.

Dans un onglet privé, le menu est plus réduit :

- Il n’a pas **Ouvrir le lien dans un onglet privé**, et **Ouvrir le lien dans un nouvel onglet** ainsi que les autres éléments « dans un nouvel onglet » ouvrent un onglet privé.
- Aucun des éléments **Demander** (**Demander à un agent à propos de**, **Poser une question sur cette image**) n’y figure, car les agents n’ont jamais accès à un onglet privé. **Mots plus simples**, **Vérifier les affirmations**, **M’interroger sur cette page** et **Remplir ce formulaire** non plus.
- Les deux éléments des résultats de recherche n’y sont pas non plus, car ils enregistreraient un site. Les [outils d’image](/guide/web#image-tools) n’y sont pas non plus.

**Enregistrer l’image dans** *un projet* lit l’image avec les connexions propres à l’onglet, si bien qu’une image protégée par une connexion fonctionne, et la conserve dans le projet (et le dossier) choisi à côté de **Enregistrer** (dans ses **Fichiers**, avec la page comme provenance), ou sans projet.

- Une note indique « Enregistré dans les fichiers de Thesis » (ou « Image enregistrée »), avec **Ouvrir** (ou « Cette image est déjà enregistrée » quand vous l’aviez déjà conservée).
- Il conserve les images PNG, JPEG, WebP, GIF et AVIF jusqu’à 50 Mo ; une image bitmap ou une icône devient un PNG, et les autres types, comme SVG, sont refusés. L’image doit avoir une adresse http, https, data ou blob.
- Les agents peuvent lire ce qu’un projet conserve : ne gardez donc une image à cet endroit que si cela vous convient.

**Poser une question sur cette image** lit l’image de la même façon et ouvre **Demander** à côté de la page avec l’image, prête à accompagner votre question, ainsi qu’une copie de la page.

Les éléments propres à une extension ne s’affichent jamais (voir [Ce qui peut ne pas fonctionner](/guide/web#what-may-not-work)).

### Outils d’image

Faites un clic droit sur une image pour copier les mots qu’elle contient, les traduire, retirer son arrière-plan ou l’agrandir, sur l’ordinateur où tourne l’app. La colonne à côté de la page s’ouvre avec l’image, une ligne indiquant ce qui se passe, puis le résultat. L’image est lue avec les connexions propres à l’onglet, si bien qu’une image protégée par une connexion fonctionne. Les images jusqu’à 20 Mo peuvent être utilisées.

- **Copier le texte de l’image** lit les mots et les copie. Ils s’affichent dans l’ordre de lecture, avec **Copier** et **Traduire**.
  - **Langue du texte** est sur **Automatique** au départ : l’alphabet est déduit des mots et de la langue de la page.
  - Si le choix est erroné, sélectionnez **Lettres latines, chinois, japonais**, **Grec**, **Cyrillique**, **Arabe** ou **Coréen**.
- **Traduire le texte de l’image** lit les mots de la même façon et place la traduction sous eux, dans la langue dans laquelle vous traduisez les pages. **Traduire en** en essaie une autre, et **Copier la traduction** la copie. Seuls les mots, jamais l’image, sont envoyés au [modèle d’appoint](/guide/agents-models#choose-the-helper-model), et la ligne sous la traduction indique lequel.
- **Supprimer l’arrière-plan** conserve le sujet de l’image sur un fond transparent.
- **Agrandir** agrandit l’image 2 ou 4 fois, avec des détails redessinés avec netteté (**Taux d’agrandissement**). Cette option n’est pas proposée pour les images de plus de 4 096 pixels de côté.

Sous une nouvelle image se trouvent **Copier**, **Enregistrer dans un projet** (le projet et le dossier choisis à côté de **Enregistrer**, avec la page comme provenance ; sans projet choisi, vos fichiers sans projet) et **Télécharger**.

**La première fois**, la colonne demande avant de télécharger quoi que ce soit.

- Ces outils fonctionnent avec les [outils d’image sur cet ordinateur](/guide/library#the-picture-tools-on-this-computer) : s’ils ne sont pas configurés, elle indique « La configuration des outils d’image télécharge environ 145 Mo, une seule fois » avec **Configuration**.
- La lecture du texte demande ensuite environ 95 Mo de plus, une seule fois (**Télécharger et lire**) : le lecteur de texte et ce qui le fait fonctionner. Le grec, le cyrillique et l’arabe ajoutent environ 8 Mo chacun, et le coréen environ 14 Mo, la première fois que chacun est nécessaire.
- Le retrait de l’arrière-plan et l’agrandissement téléchargent aussi leurs propres modèles la première fois.
- Ensuite, les quatre fonctionnent sans connexion, sauf la traduction.

**Qualité de la lecture du texte.**

- Les captures d’écran et les textes imprimés en anglais et en grec ressortent presque lettre pour lettre ; le japonais et le russe sont très bons, même si **Automatique** lit mieux le cyrillique sur une page qui se déclare dans cette langue, ou avec **Cyrillique** sélectionné.
- Les photos sont plus difficiles : des panneaux de biais, du lettrage à la main, de minuscules caractères et des logos entraînent des erreurs, donc vérifiez les mots en les comparant à l’image. L’arabe et le coréen ont été moins testés que les autres.
- Quand une lecture est faible ou ne trouve rien, la colonne le dit, et si vous avez un modèle qui voit les images, elle propose **Lire avec** ce modèle : cela lui envoie l’image elle-même, uniquement quand vous appuyez sur le bouton. La même proposition s’affiche tant que les outils d’image ne sont pas configurés.

**Ce qui reste privé.** La lecture du texte, le retrait de l’arrière-plan et l’agrandissement d’une image se font sur cet ordinateur, et aucun modèle d’image en ligne n’est jamais utilisé pour cela. L’image attend dans un dossier temporaire, qui est vidé quand vous fermez la colonne ou après dix minutes. Les onglets privés n’ont pas ces éléments, et les agents ne peuvent pas les utiliser.

### Remplir ce formulaire

Sur une page avec un formulaire, votre navigateur peut répondre à ses questions à partir de ce que vous avez déjà : votre profil ([Votre profil](/settings?s=memory&find=Your%20profile)), vos notes et les documents d’un projet, comme votre CV. Il saisit les réponses dans la page pour que vous les relisiez. **Il n’envoie jamais rien** : il n’appuie sur aucun bouton, aucun lien ni la touche Entrée, et pendant la saisie, le code propre à la page ne peut pas non plus envoyer le formulaire. L’envoi vous revient.

**Le démarrer** : faites un clic droit sur le formulaire ou sur l’un de ses champs et choisissez **Remplir ce formulaire**, ou utilisez la pastille **Remplir ce formulaire** dans la barre d’adresse. La pastille s’affiche sur une page avec un long formulaire (10 champs vides ou plus, une zone de réponse longue obligatoire comptant pour trois), et jamais sur un formulaire de connexion, de recherche ou de paiement. C’est l’une des pastilles de la page, à la fin de la zone d’adresse, dont deux au maximum s’affichent.

Une colonne s’ouvre à côté de la page avec les questions du formulaire. À son pied :

- **Sources** : cochez **Profil**, **Notes** et **Documents**, et choisissez de qui sont les documents (ceux d’un projet, ou **Documents partagés**). Les notes sont celles qui vous concernent, et celles du projet choisi.
- **Remplacer le contenu présent**, affiché quand certains champs contiennent déjà quelque chose : ils restent tels quels, sauf si vous activez cette option.
- Une ligne indiquant ce qui part et où, par exemple « Ces questions et les parties de votre profil, de vos notes et de vos documents qui leur correspondent sont envoyées à Claude Haiku (en ligne). Rien d’autre sur la page ne l’est. » Le modèle est le [modèle d’appoint](/guide/agents-models#choose-the-helper-model).
  - **Ce qui part** montre exactement ce qu’Hydor envoie : les instructions, les questions (leurs mots, titres et choix) et les parties de vos éléments choisies pour elles.
  - L’adresse de la page, ses autres mots et ce que ses champs contiennent déjà ne sont pas envoyés, et tout ce qui est gardé dans le coffre est retiré de vos éléments au préalable.
  - Le programme qui transmet l’appel (Claude Code, par exemple) ajoute ses propres détails, comme la date et l’adresse e-mail de votre compte.
- **Remplir** interroge le modèle une fois et saisit les réponses.

Chaque question affiche ensuite sa réponse et sa provenance, avec les mots sur lesquels elle repose (« D’après votre profil : … », « D’après CV.pdf, page 1 : … ») ; **Ouvrir** affiche cette source.

- **Modifier** (ou **Le rédiger**) saisit une réponse de votre cru, et le bouton à droite d’une question (**Afficher sur la page**) fait défiler la page jusqu’à son champ.
- Sur la page, chaque champ reçoit une petite marque. Cliquez sur une marque pour retrouver sa question.

| Marque | Signification |
|---|---|
| Un point bleu | Une réponse tirée de vos éléments |
| Un stylo | Une réponse rédigée à partir d’eux (à relire avec soin) |
| Un point gris | Une réponse que vous avez saisie dans la colonne |
| Un ? | Une réponse non vérifiée |
| Un contour en pointillés | Ce qui vous est laissé |

**Terminé** ferme la colonne et retire les marques ; relisez la page, puis envoyez-la vous-même.

- **Non vérifiée** : une réponse dont les mots ne se trouvent pas dans la source citée, ou qui contient un nombre, une date, une adresse e-mail, un numéro de téléphone ou une adresse web que la source n’a pas, n’est pas saisie. Elle s’affiche avec **L’utiliser**, si vous la voulez quand même.
- **Votre intervention est requise** : certaines questions ne sont jamais remplies à votre place, quoi que vous ayez écrit :
  - les cases d’accord, de consentement et de certification, les vérifications que vous êtes humain, les mots de passe, les codes et les questions de sécurité ;
  - les informations de paiement et de carte, les numéros d’identité et bancaires (passeport, pièce d’identité nationale, impôts, permis, assurance maladie, IBAN) ;
  - les questions sur qui vous êtes (genre, âge, date de naissance, nationalité, origine ethnique, religion, situation familiale, orientation sexuelle), l’autorisation de travail et le parrainage de visa, le handicap, le statut d’ancien combattant, les casiers judiciaires et les antécédents d’immigration, le salaire, le préavis et la date de début.
  - Les fichiers sont à joindre par vous, les champs dessinés par le code propre à un site sont à remplir par vous, et une question à laquelle vos éléments ne répondent pas reste vide.
- **Un long formulaire** (plus de 15 questions à traiter, ou une zone de réponse longue) demande une session d’agent pour y répondre en entier, ce qui n’est pas encore possible ici. **Use the quick model on the first 15 questions** y répond pour ces questions (le bouton indique leur nombre) et vous laisse le reste.
- Si la page change pendant que la colonne est ouverte, ou si vous changez d’onglet, elle le signale, avec **Relire le formulaire**.

**Désactiver la pastille pour un site** : utilisez **Pas sur ce site** au pied de la colonne, ou l’interrupteur **Proposer « Remplir ce formulaire » sur ce site** sous [le cadenas](/guide/web#the-padlock) ; [Paramètres du navigateur → Formulaires](/browser?panel=settings) liste ces sites. L’élément du menu contextuel reste disponible. Supprimer les cookies et les données d’un site fait oublier son interrupteur.

Il n’y a ni pastille ni élément de menu dans un [onglet privé](/guide/web#private-tabs). Cette fonction existe uniquement dans le navigateur propre à l’app de bureau, et les agents ne peuvent ni l’utiliser ni voir ce qu’elle lit.

### Vous avez déjà vu ça

Quand la page où vous êtes est proche d’un élément à vous (une note, un document d’un projet, une page ou un article enregistré, un article de wiki, un point fort), une petite pastille peut l’indiquer à la fin de la barre d’adresse : **2 notes · Projet X**, **une page enregistrée · Articles**, **1 point fort**. Elle est **désactivée au départ** : activez-la avec **Afficher « Vous avez déjà vu ça »** dans [Paramètres du navigateur → Pages](/browser?panel=settings).

**Quand elle s’affiche.**

- Environ dix secondes après l’ouverture d’une page dans l’onglet que vous regardez, et seulement quand la page est assez proche d’un élément à vous pour mériter presque sûrement un coup d’œil. Le seuil pour chaque type d’élément est strict au départ (et les paramètres le précisent), si bien que la plupart des pages n’affichent rien.
- Au plus une pastille s’affiche par page : quand deux types correspondent, le plus fort la nomme et la colonne liste les deux.
- La pastille ne s’affiche pas pendant que vous saisissez dans la zone d’adresse, et elle disparaît avec la page.

Elle ne s’affiche jamais :

- dans un [onglet privé](/guide/web#private-tabs) ;
- sur une page de résultats de recherche ou la page d’accueil d’un site, sur une page composée surtout de liens ou qui contient à peine du texte, ni sur une page avec un champ de mot de passe ;
- sur les sites qui ne sont jamais mémorisés (messagerie, banque, santé, impôts, conversations d’autres personnes et similaires ; c’est la liste que conserve [Mémoriser ce que disent les pages](/guide/web#remember-what-pages-say), avec les sites que vous y avez ajoutés), sauf si vous l’activez vous-même pour ce site, et jamais sur une adresse de cet ordinateur ou de votre réseau, ni sur un [site de chat IA](/guide/web#ai-chat-sites) ;
- pour la même adresse (une copie enregistrée de la page où vous êtes, ou ses propres points forts, ne feraient que dire que vous l’avez).

**La colonne.** Appuyez sur la pastille : une colonne s’ouvre à côté de la page avec les correspondances. Chacune a un titre, son origine, le passage qui correspond en deux lignes, **Ouvrir** et **Pas utile**.

- **Ouvrir** ouvre une note dans la [Mémoire](/settings?s=memory), une page enregistrée dans un onglet, un document ou un article de wiki dans les fichiers de son projet, et un point fort sur sa page.
- **Pas utile** retire la correspondance, qui ne s’affichera plus jamais sur ce site ; en marquer trois sur un même site en une semaine désactive la pastille à cet endroit.
- Au pied, **Pas sur ce site** désactive la pastille pour le site, et **Paramètres** mène aux [Paramètres du navigateur](/browser?panel=settings).

**La désactiver pour un site, ou changer la quantité affichée.**

- Sous [le cadenas](/guide/web#the-padlock), **Afficher les correspondances de mes éléments sur ce site** est un interrupteur tant que la pastille est activée.
- Dans **Paramètres du navigateur → Pages**, **Nombre de correspondances affichées** propose **En afficher moins**, **Version d’origine** et **Afficher plus**, qui déplacent un peu chaque seuil ; un type d’élément marqué **Pas utile** dans plus d’un quart des 40 dernières pastilles qu’il a affichées obtient de lui-même un seuil plus strict.
- **Ce qui s’est affiché** indique combien de fois la pastille s’est affichée, a été ouverte et a été marquée comme pas utile (des totaux seulement, aucune adresse).
- **Sites sans correspondances de mes éléments** liste les sites pour lesquels vous l’avez désactivée, avec une × pour la réafficher à cet endroit ; une seconde liste contient les sites pour lesquels vous l’avez activée malgré la liste des sites jamais mémorisés.
- Effacer votre historique fait oublier les marques **Pas utile** et les totaux de cette période, et effacer les cookies et les données de site fait oublier les interrupteurs des sites et toutes les marques (voir [Paramètres du navigateur](/guide/web#browser-settings)).

**Ce qui reste privé.** Tout est calculé sur cet ordinateur : le titre, la description et les premiers mots de la page sont transformés en vecteur par le modèle qui tourne ici (la recherche par le sens doit être activée, dans [Paramètres → Mémoire](/settings?s=memory)), puis comparés aux vecteurs de vos éléments. Aucun modèle n’est appelé, rien n’est envoyé nulle part, et les mots de la page ne sont pas conservés.

Une note qui correspond n’est pas une note qui a servi : voir la pastille, ou ouvrir la colonne, ne compte pas comme une utilisation par un agent. Cette fonction existe uniquement dans le navigateur propre à l’app de bureau, et les agents ne peuvent ni l’utiliser ni voir ce qu’elle trouve.

### Onglets privés

Un onglet privé est un onglet qui oublie. Ouvrez-en un avec :

- **Ctrl+Shift+N** (**⇧⌘N** sur Mac), **Menu** (⋯) → **Nouvel onglet privé**, ou **Nouvel onglet privé** à la fin de la section **Privé** dans la colonne des onglets ;
- [/browser?private=1](/browser?private=1) (ajoutez `&url=https://example.com` pour y ouvrir cette adresse) ;
- sur un lien, clic droit → **Ouvrir le lien dans un onglet privé**. Dans un onglet privé, cet élément n’existe pas, et **Ouvrir le lien dans un nouvel onglet** ouvre un onglet privé (comme les autres éléments « dans un nouvel onglet », **Recherche** pour des mots sélectionnés, et **Alt+Entrée** dans la barre d’adresse).

![Un onglet privé : la section violette Privé dans la colonne des onglets et la pastille Privé dans la barre d’adresse](images/web-private.webp)

Un onglet privé se reconnaît ainsi :

- Sa ligne se trouve dans la section violette **Privé** de la colonne des onglets, qui indique combien il y en a. **Fermer les onglets privés** (la × à la fin de l’étiquette) les ferme tous.
- Une pastille violette **Privé** se trouve au début de la barre d’adresse. Appuyez dessus pour voir ce qu’est un onglet privé et ce qu’il conserve, avec **Fermer les onglets privés**.

Ce qu’un onglet privé garde à part, et oublie :

- **Les connexions, les cookies, les données de site et les fichiers en cache** sont conservés en mémoire, séparément de vos autres onglets : un site où vous êtes connecté dans un onglet normal ne vous connaît pas dans un onglet privé, et inversement. Tout est oublié à la fermeture du dernier onglet privé, ou à la fermeture de l’app.
- **Ses pages ne sont pas conservées** dans votre [historique](/guide/web#history), dans la liste **Fermés récemment** (**Ctrl+Shift+T** les ignore), ni parmi les onglets qui se rouvrent au prochain démarrage du navigateur. Les onglets que vous fermez sont perdus définitivement.
- **Les extensions n’y fonctionnent pas.** Le bloqueur de publicités et le masquage des bandeaux de cookies fonctionnent comme dans n’importe quel onglet, de même que vos listes de sites à masquer dans les résultats de recherche (voir [Nettoyer les résultats de recherche](/guide/web#clean-search-results)) ; rien n’est enregistré.
- **Les autorisations** demandées par un site (caméra, position et autres) sont redemandées à chaque fois, et votre réponse est oubliée à la fermeture de l’onglet. Un site que vous avez bloqué dans vos onglets normaux reste bloqué.
- **Les téléchargements sont enregistrés** dans votre dossier Téléchargements, mais ils ne sont pas ajoutés à la liste des téléchargements que la zone de recherche (Ctrl+K) trouve.

Ce qui reste, parce que vous le demandez :

- Les **Favoris**, **Lire plus tard**, les **points forts** et **Enregistrer** (dans un projet). Ils restent après la disparition de l’onglet privé et montrent la page ; ne les demandez donc que si cela ne vous gêne pas.
- La **Traduction en cours** fonctionne dans un onglet privé comme dans n’importe quel onglet, si bien que les mots de la page vont au modèle d’appoint (voir [Traduire une page](/guide/web#translate-a-page)) ; ne traduisez pas une page privée si cela compte pour vous.

Ce qu’un onglet privé n’obtient pas :

- Un onglet privé ne peut pas être placé dans un groupe, et **Regrouper mes onglets avec l’IA** ne le compte ni ne l’envoie jamais.
- **Rien n’en est lu à votre place.** [Mots plus simples](/guide/web#simpler-words), **Expliquer les mots difficiles**, [Vérifier les affirmations](/guide/web#check-claims), [M’interroger sur cette page](/guide/web#quiz-me-on-this-page) et le [mode Article](/guide/web#paper-mode) n’y sont pas proposés, et [Vous avez déjà vu ça](/guide/web#youve-seen-this-before) n’examine jamais la page.
- Un onglet privé ne peut pas être [surveillé](/guide/web#tell-me-when) ni [vérifié comme un produit](/guide/web#check-a-product), et aucun prix n’en est enregistré.
- [Modifier ce site…](/guide/web#change-this-site) n’y est pas proposé, et aucun plan de ses pages n’est établi ; les ajustements que vous avez conservés s’appliquent toujours.
- [Tout télécharger](/guide/web#download-everything) n’y est pas proposé : cette fonction garde une trace de ce qu’elle télécharge.
- **Les agents n’obtiennent jamais d’onglet privé.** **Demander** est grisé, la ligne **Poser une question sur cette page** (ou **Agir sur cette page**) de la barre d’adresse et les éléments du menu contextuel **Demander à un agent à propos de**, **Poser une question sur cette image** et les [outils d’image](/guide/web#image-tools) n’y figurent pas, et le serveur refuse de copier sa page pour un agent (voir [Confier une page à un agent](/guide/web#hand-a-page-to-an-agent)).

Fermer le dernier onglet normal alors que des onglets privés sont ouverts ne laisse que les onglets privés ; sinon, votre navigateur garde toujours un onglet ouvert. Les onglets privés concernent la trace conservée sur cet ordinateur : les sites que vous visitez, votre fournisseur d’accès et votre réseau peuvent toujours voir où vous allez, et un site où vous vous connectez sait qui vous êtes.

### Traduire une page

Lorsqu’une page est dans une autre langue que celle que vous lisez, un bouton de traduction (une petite icône **Langues**) s’affiche à droite de la barre d’adresse. Il est allumé tant que la page est traduite, et il pulse pendant que la traduction est en cours. Appuyez dessus :

![La boîte de traduction sous la barre d’adresse : la langue détectée, Traduire en, et Traduire](images/web-translate.webp)

- Elle indique la langue dans laquelle la page a été reconnue (« Langue détectée : allemand »), que l’app détermine sur cet ordinateur à partir des mots de la page et de sa propre balise de langue.
- **Traduire en** est la langue vers laquelle traduire. C’est d’abord la langue de l’app ; en choisir une autre la conserve comme votre choix (c’est aussi **Traduire en** dans les [Paramètres du navigateur](/guide/web#browser-settings)), et une page déjà traduite est de nouveau traduite dans cette langue.
- **Traduire** lance la traduction.
  - Pendant qu’elle s’exécute, la ligne en dessous indique « Traduction… 12 parties sur 40 », et le bouton devient **Afficher l’original**, qui remet chaque mot de la page tel qu’il était.
  - Quand c’est terminé, la ligne indique de quelle langue la page a été traduite et avec quel modèle.
  - Si la traduction a échoué, la ligne en donne la raison et le bouton affiche **Réessayer**.
- **Toujours traduire l’allemand** (pour la langue détectée) traduit dès leur chargement les pages dans cette langue, à partir de maintenant. **Ne jamais traduire l’allemand** empêche le bouton de s’afficher pour cette langue. **Ne jamais traduire example.com** (le site de la page) fait de même pour ce site, quelle que soit sa langue.
- **Paramètres de traduction** ouvre les [Paramètres du navigateur](/guide/web#browser-settings) à la section **Traduction**.

Ce qui est à l’écran est traduit en premier, puis le reste de la page, puis tout ce qui arrive ensuite, quand vous faites défiler la page ou quand elle se modifie d’elle-même, afin qu’elle reste dans votre langue.

- La mise en page, les liens et les images de la page restent tels quels : seuls ses mots changent, sur place.
- Les champs de texte, le code et les parties qu’un site signale comme à ne pas traduire sont laissés de côté.
- Une page très longue est traduite jusqu’à environ 150 000 caractères au-delà de ce qui est à l’écran.

Autres moyens d’y accéder :

- **Menu** (⋯) → **Traduire la page…** (**Afficher l’original** tant qu’elle est traduite) ouvre la même boîte sous le menu quand le bouton n’est pas affiché, par exemple pour une page qui est déjà dans votre langue.
- Faites un clic droit sur la page, en dehors d’un lien, d’une image ou de mots sélectionnés, et choisissez **Traduire en allemand** (la langue dans laquelle vous traduisez) ou, tant qu’elle est traduite, **Afficher l’original**.
- Sélectionnez des mots, faites un clic droit et choisissez **Traduire « … »** pour traduire seulement ceux-ci (jusqu’à 5 000 caractères) : une boîte **Traduction** les affiche avec leur traduction, un choix **Traduire en** pour essayer une autre langue, et **Copier**.

Les noms des langues, dans le bouton et dans les listes, sont dans la langue de l’app, avec le nom propre de chaque langue à côté.

**Ce qui est envoyé, et à quel modèle.**

- La traduction envoie les mots de la page, par morceaux, au modèle d’appoint de l’app, celui qui écrit les titres des sessions et les notes de mémoire ([Paramètres → Agents → Modèles → Modèle d’appoint](/settings?s=models&find=Helper%20model)) ; les mots que vous sélectionnez pour les traduire y vont aussi.
- En mode Automatique, il s’agit de Claude Haiku via Claude Code, sinon de Codex, tous deux en ligne, dans la mesure où vous y êtes connecté, sinon de l’un de vos modèles Custom ; un modèle à vous installé sur cet ordinateur garde les mots ici.
- Les images et les connexions ne sont jamais envoyées.
- Cela se produit quand vous appuyez sur **Traduire** ou sur les éléments du menu, et, pour une langue que vous avez réglée sur **Toujours traduire**, automatiquement à chaque chargement de page : si une page contient des mots que vous voulez garder privés, ne la traduisez pas (ou mettez un modèle sur cet ordinateur comme modèle d’appoint).
- Les agents n’en voient rien, et leurs requêtes vers ces routes sont refusées.

Une page traduite s’affiche aussi traduite dans le [mode lecture](/guide/web#reader-view).

### Mots plus simples

**Mots plus simples** réécrit le texte d’une page avec des mots plus simples, dans la langue de la page, sur place : la mise en page, les liens et les images restent. Faites un clic droit sur une page d’article, en dehors d’un lien, d’une image ou de mots sélectionnés, et choisissez **Mots plus simples** : une boîte sous la barre d’adresse propose les niveaux. Ou, dans le [mode lecture](/guide/web#reader-view), appuyez sur **Aa** et choisissez-y un niveau.

| Niveau | Ce qu’il fait |
|---|---|
| **Simple** | Langage clair. Une idée par phrase, les phrases longues sont coupées, les mots sont ceux de tous les jours. Rien n’est omis. |
| **Simple** | Des phrases courtes avec des mots courants, sans expressions imagées, et les termes difficiles expliqués en quelques mots. |
| **Très simple** | Des phrases très courtes avec les mots les plus courants. Un détail peut être fusionné avec un autre. |
| **Désactivé**, ou **Afficher l’original** | Remet chaque mot tel qu’il était. |

Tant que la fonction est activée, une pastille de la barre d’adresse affiche **Mots plus simples** et le niveau (**Mots plus simples · Simple**) ; appuyez dessus pour voir les niveaux, **Afficher l’original**, l’avancement (« Réécriture… 12 parties sur 40 ») et le modèle qui a fait le travail. En cas d’échec, la boîte en donne la raison. Ce qui est à l’écran est réécrit en premier, puis le reste, comme pour la [traduction](/guide/web#translate-a-page). Une page est traduite ou simplifiée, pas les deux.

**Un texte simplifié peut omettre des détails : vérifiez ce qui compte.** Une partie réécrite est contrôlée avant d’être affichée : si elle perd un nombre, un nom, des mots cités, une adresse ou les mots d’un lien, ou si elle devient beaucoup plus courte ou plus longue, cette partie garde ses propres mots. Les éléments courts, comme les boutons et les libellés, sont laissés tels quels.

Ouvrir le mode lecture alors qu’une page est simplifiée y simplifie l’article. Quitter le mode lecture remet les mots de la page, sauf si vous aviez demandé la simplification avant de l’ouvrir.

**Ce qui est envoyé, et à quel modèle.** La simplification envoie les mots de la page (en mode lecture, ceux de l’article), par morceaux, au modèle d’appoint de l’app, comme pour la [traduction](/guide/web#translate-a-page) ([Paramètres → Agents → Modèles → Modèle d’appoint](/settings?s=models&find=Helper%20model)). Cela n’arrive que lorsque vous choisissez un niveau. Les images et les connexions ne sont jamais envoyées, les onglets privés n’y ont pas accès, et les requêtes des agents vers ces routes sont refusées.

### Mode lecture

Sur une page qui contient un article, comme un article d’actualité, un billet de blog ou une recette, un bouton en forme de livre (**Mode lecture**) s’affiche à droite de la barre d’adresse. Appuyez dessus : l’article s’affiche seul par-dessus la page, dans une colonne épurée : le site, le titre, l’auteur, le temps de lecture (« 5 min de lecture ») et la date, puis le texte avec ses images, sans les menus, les publicités ni les commentaires du site.

![Mode lecture : une colonne épurée avec le titre, l’auteur et le temps de lecture, et le panneau Aa ouvert](images/web-reader.webp)

- Appuyez de nouveau sur le bouton (**Quitter le mode lecture**) pour revenir à la page, ou choisissez **Menu** (⋯) → **Mode lecture**, qui est coché tant que le mode est activé.
- Ouvrir un lien depuis ce mode le quitte, comme le fait l’accès à n’importe quelle autre page.
- Une page sans article à afficher n’a pas de bouton (et l’élément de menu est grisé ; si une page s’avère n’en avoir aucun, une note indique « Cette page n’a pas d’article à afficher en mode lecture »).

Tant que le mode lecture est activé, **Aa** (**Style du mode lecture**) ouvre les réglages d’apparence de l’article :

- **Taille du texte**, avec **Texte plus petit** et **Texte plus grand** : de 14 à 28 (19 au départ).
- **Couleurs** : **Automatique** (suit l’apparence claire ou sombre de l’app), **Sombre**, **Clair** ou **Sépia**.
- **Police** : **Avec empattement** ou **Sans empattement**.
- **Mots plus simples** : **Désactivé**, **Simple**, **Simple** ou **Très simple**, pour l’article (voir [Mots plus simples](/guide/web#simpler-words)).
- En bas, **Vérifier les affirmations** (voir [Vérifier les affirmations](/guide/web#check-claims)).
- Sous **Texte** :
  - **Facile à lire** : des lettres un peu espacées et des mots plus éloignés, des lignes plus hautes, une colonne plus étroite, des paragraphes bien séparés, un alignement à gauche, et les italiques affichés en gras.
  - **Règle de lecture** (**Désactivé** ou **Bande**) : une bande d’une ligne de haut ; le reste de la colonne est atténué. Elle suit le pointeur, **↑** et **↓** la déplacent d’une ligne, et elle suit la fin d’une sélection, si bien que le curseur de texte du clavier la déplace aussi.
  - **M’interroger**, sous les autres : ouvre [M’interroger sur cette page](/guide/web#quiz-me-on-this-page) à côté de la page.
  - **Expliquer les mots difficiles** : le modèle d’appoint choisit jusqu’à 25 mots et expressions de l’article qui peuvent vous être inconnus, et chacun reçoit un soulignement en pointillés. Cliquez sur l’un d’eux, ou placez-vous dessus et appuyez sur **Entrée**, pour obtenir une phrase sur son sens ; **Esc** la ferme. Cela vaut pour l’onglet dans lequel vous l’activez.

**Taille du texte**, **Couleurs**, **Police**, **Facile à lire** et **Règle de lecture** s’appliquent immédiatement et sont conservés pour tous les articles. Les touches fléchées, **Page suivante** et **Espace** font défiler l’article (avec la règle activée, **↑** et **↓** déplacent la règle).

Rien ne quitte l’onglet, sauf si vous appuyez sur **Mots plus simples**, **Vérifier les affirmations** ou **M’interroger**, ou si vous activez **Expliquer les mots difficiles** : ces fonctions envoient le texte de l’article au modèle d’appoint (**Vérifier les affirmations** envoie aussi les mots de chaque affirmation à votre moteur de recherche) ; le reste est fait là où se trouve la page, sans agent ni modèle.

### Mode Article

Sur une page qui est un article scientifique, comme une page d’arXiv, de l’ACL Anthology, d’OpenReview, de bioRxiv ou de medRxiv, ou la page d’un éditeur ou d’une université qui donne les détails d’un article, une pastille **Article** s’affiche dans la barre d’adresse. L’app le détermine sur votre ordinateur, à partir de ce que la page dit d’elle-même ; rien n’est envoyé. Appuyez dessus pour ouvrir **Article** dans [la colonne à côté de la page](/guide/web#the-column-beside-the-page) :

- **L’enregistrement** : le titre, les auteurs, la revue ou la conférence et l’année, le DOI ou l’identifiant arXiv, et le **Résumé**, tels que la page les donne. Un champ que la page ne donne pas l’indique.
  - Appuyer ensuite sur la pastille recherche l’article pour compléter ce qui manque, et la première ligne indique ce qui a été envoyé et où, par exemple « Recherché par son DOI auprès de doi.org, Crossref et OpenAlex ».
  - Sur un autre onglet, où vous n’avez pas appuyé sur la pastille, le panneau affiche ce que dit la page et attend que vous choisissiez **La rechercher**.
- **Enregistrer dans un projet** : le conserve dans la [Liste de lecture](/apps/t/reading-list), dans le **Projet** que vous choisissez (ou aucun), avec son **PDF de l’article** quand l’option est activée.
  - Le PDF est lu avec votre connexion lorsqu’il se trouve sur le même site que la page (un article que votre bibliothèque vous fournit fonctionne donc), sinon depuis une copie libre, jusqu’à 50 Mo.
  - **Autoriser les agents de ce projet à le lire** place aussi le PDF dans les connaissances du projet.
  - Enregistrer deux fois un article ne garde qu’un seul enregistrement et le complète.
- **Copie gratuite** : l’endroit où se trouve une copie libre, quand on en connaît une (**Ouvrir**, ou **Enregistrer le PDF**).
- **Cité par** : le nombre d’ouvrages qui le citent, d’après OpenAlex ; appuyez dessus pour en voir dix, **Les plus cités** ou **Plus récent**, chacun avec **Ouvrir** et **Enregistrer**. OpenAlex limite le nombre de requêtes par jour ; quand cette limite est atteinte, le panneau l’indique.
- **Vous avez ceux-ci** : les articles de votre Liste de lecture dont le titre est proche de celui-ci, avec leur projet et leur statut. Cela est calculé sur votre ordinateur. Quand vous avez déjà cet article précis, le haut du panneau indique où.
- **Copier la citation** : **BibTeX** ou **APA**.
- **Poser une question sur cet article** : ouvre [Poser une question à côté de la page](/guide/web#ask-beside-the-page) avec l’article joint comme fichier : son enregistrement et le texte d’une copie libre, sinon ce qui se trouve sur la page. Rien ne démarre tant que vous n’envoyez pas votre question.
- **Jamais sur ce site** : plus de pastille **Article** sur ce site. Le menu du clic droit de la pastille le propose aussi. Pour annuler, retirez le site de **Sites sans la pastille Article** dans les [Paramètres du navigateur](/guide/web#browser-settings).

**Ce qui est envoyé.** Rien tant que vous n’appuyez pas sur la pastille (ou sur **La rechercher**). Une recherche envoie seulement l’identifiant arXiv ou le DOI de l’article, sinon son titre, aux services publics qui conservent les fiches d’articles (arXiv, doi.org, Crossref, OpenAlex). L’adresse de la page, son texte et vos connexions ne leur sont pas envoyés. Les onglets privés n’ont pas de pastille **Article**, et les requêtes des agents vers les routes du mode Article sont refusées.

### Vérifier les affirmations

Faites un clic droit sur un article et choisissez **Vérifier les affirmations**, ou appuyez sur **Vérifier les affirmations** au bas du panneau **Aa** de la vue lecture. La vérification ne s’exécute jamais d’elle-même. Elle concerne votre propre navigateur dans l’app de bureau, jamais un [onglet privé](/guide/web#private-tabs).

1. La première fois, une carte indique ce qui va se passer : quel modèle reçoit le texte de l’article, quel [fournisseur de recherche](/settings?s=search&find=Providers) est interrogé sur huit affirmations au plus, sans le site de la page elle-même, et environ combien d’appels et de recherches cela représente.
2. Appuyez sur **Vérifier les affirmations** sur la carte pour continuer.
3. Une colonne s’ouvre à côté de la page, avec une ligne pour l’étape (**Lecture…**, **Choix des affirmations…**, **Recherche 3 sur 8**, **Évaluation 2 sur 5**) et **Arrêter**.

Chaque affirmation est une carte :

- l’affirmation en une phrase à part (qui, quoi, quand), et **Dans l’article**, les mots mêmes de l’article à ce sujet ;
- les preuves : une citation de chaque autre site qui dit la même chose ou autre chose, avec le site, sa date et un lien fourni par la recherche ;
- enfin, une ligne : **Confirmé**, **Contestée** ou **Preuves insuffisantes**, avec la raison, et **Afficher dans la page**. Sous **Contestée**, la phrase du modèle sur les différences entre les sources est affichée comme note.

Les affirmations sont soulignées dans la page, y compris en vue lecture : trait plein pour **Confirmé**, trait ondulé pour **Contestée**, pointillés pour **Preuves insuffisantes**, de sorte que la couleur n’est pas le seul indice. Faites un clic droit sur l’une d’elles pour **Afficher cette vérification**. **Vérifier à nouveau**, en haut, relance la vérification ; **Arrêter** met fin à une vérification, et les soulignements disparaissent.

**Le verdict est fixé par le code, jamais par le modèle.**

- Une citation ne compte que si on la retrouve mot pour mot dans le résultat dont elle provient.
- **Confirmé** exige des citations qui disent la même chose sur au moins deux sites différents ; deux résultats d’un même site, ou deux sites qui reprennent la dépêche d’une même agence de presse, comptent pour un.
- **Contestée** exige une citation qui dit autre chose, et au moins deux résultats exploitables ; quand les sources disent les deux, les deux sont affichées.
- Tout le reste est **Preuves insuffisantes**, et c’est le résultat le plus courant.
- Les résultats qui reprennent l’article, ainsi que le site de la page elle-même, sont écartés.
- Le bas de la colonne le rappelle : il s’agit d’une recherche dans d’autres pages, pas d’un jugement. Il n’y a ni note ni classement d’aucun site.

**Approfondir** sur une affirmation la confie à l’app **Rapport de recherche approfondie** (elle indique « Plusieurs minutes, de nombreux appels au modèle ; envoie l’affirmation, le titre de la page et le site ») ; **Ouvrir le rapport** apparaît à la fin.

**Ce qui est envoyé, et seulement quand vous appuyez :**

- Le texte de l’article (jusqu’à 12 000 caractères) va au [modèle d’appoint](/settings?s=models&find=Helper%20model) lors du premier appel.
- Ensuite, seules chaque affirmation et ce qui a été trouvé pour elle suivent, et seuls les mots de l’affirmation (deux requêtes au plus) vont à votre fournisseur de recherche : avec Naget Search, cela représente environ 4 crédits par recherche, et environ 10 appels au modèle et 8 à 16 recherches pour une page.
- Si le quota du fournisseur est épuisé, la vérification s’arrête et la colonne nomme les affirmations restées sans vérification.
- Un modèle installé sur cet ordinateur garde la partie modèle en local ; les recherches vont tout de même à votre fournisseur.

Une vérification est conservée pour la page sur cet ordinateur pendant 30 jours (les 20 dernières pages), donc appuyer à nouveau sur les mêmes mots l’affiche sans payer deux fois. [Effacer votre historique](/guide/web#history) les supprime. Les agents n’y ont absolument pas accès.

### Pages sombres

**Menu** (⋯) → **Pages sombres** (coché quand c’est activé), ou **Pages sombres** dans les [paramètres du navigateur](/guide/web#browser-settings), affiche les pages web en sombre. Un site qui a son propre thème sombre l’utilise, comme lorsque votre ordinateur est réglé en sombre ; une page qui n’en a pas est assombrie par le mode sombre automatique du navigateur, si bien que ses fonds clairs deviennent sombres et son texte clair.

C’est désactivé au départ, cela s’applique à tous les onglets à la fois, et les navigateurs des agents ne sont pas concernés.

Certaines pages sont étranges une fois assombries (images, graphiques, couleurs qui avaient un sens). Pour afficher un site tel quel, cliquez sur son cadenas et désactivez **Pages sombres sur ce site** (l’interrupteur est là tant que Pages sombres est activé). Ces sites sont listés sous **Sites affichés tels quels** dans les paramètres du navigateur, où le × à côté de l’un d’eux l’affiche de nouveau en sombre.

### Lire plus tard

Mettez une page de côté pour quand vous aurez le temps. Seules les pages web (http et https) peuvent être mises de côté. Pour en ajouter une :

- Ouvrez **Menu** (⋯) → **Lire plus tard** et appuyez sur **Ajouter cette page** en haut du panneau.
- Faites un clic droit sur la page et choisissez **Lire cette page plus tard**, ou sur un lien et choisissez **Lire le lien plus tard**.

Une note indique « Ajoutée à Lire plus tard » ; une page déjà dans la liste repasse en attente, en haut. Tant que la page où vous êtes attend dans la liste, le bouton du panneau indique **Dans votre liste**.

La liste apparaît à deux endroits : dans la colonne des onglets, sous **Lire plus tard** (voir [La colonne des onglets](/guide/web#the-tab-column)), et dans un panneau à part dans la colonne à côté de la page : **Menu** (⋯) → **Lire plus tard** (le menu indique combien de pages attendent), ou allez à [Lire plus tard](/browser?panel=later).

- Sous son titre, le panneau a une zone, **Rechercher dans votre liste À lire plus tard**, qui réduit la liste aux pages dont le titre ou l’adresse contiennent vos mots.
- Les plus récentes d’abord, chaque ligne montre l’icône du site, le titre de la page, et dessous le site et le moment où vous l’avez ajoutée (« Ajoutée aujourd’hui ») ou marquée comme lue.
- Cliquez sur une ligne, ou sur **Ouvrir**, pour ouvrir la page dans un nouvel onglet.
- **Marquer comme lu** la retire de la liste ; **Afficher les lus** (visible dès que vous en avez lu une) ramène les pages lues, où **Marquer comme non lu** en remet une en attente, et **Masquer les lus** les range de nouveau.
- **Retirer** l’oublie.
- Quand rien n’est mis de côté, le panneau indique « Rien de mis de côté pour plus tard ».

Comme vos favoris, la liste n’est qu’à vous : les agents ne la voient jamais, et les routes qui la servent leur sont refusées.

### Historique

Appuyez sur **Ctrl+H**, ou sur **Menu** (⋯) → **Historique**, ou allez à [Historique](/browser?panel=history). Le panneau liste les pages que vous avez visitées dans votre propre navigateur, les plus récentes d’abord, par jour (« Aujourd’hui », « Hier », puis la date), chacune avec son heure, l’icône du site, son titre et son adresse.

- La zone de recherche, **Rechercher dans votre historique**, trouve des pages grâce aux mots de leurs titres et de leurs adresses.
- Cliquez sur une page pour l’ouvrir dans l’onglet actif, ou Ctrl+clic (⌘+clic sur Mac) pour un nouvel onglet. Le **×** à côté d’une page la retire de l’historique. **Afficher les plus anciens** en charge davantage.
- Une page dont les mots sont conservés (voir [Se souvenir de ce que disent les pages](/guide/web#remember-what-pages-say)) a un **⋯** à côté de son **×** : **Oublier le texte de cette page** supprime ce qui a été conservé de son contenu et ne le conserve plus jamais ; la ligne reste dans votre historique.
- **Fermés récemment** (quand vous ne faites pas de recherche) liste les onglets fermés récemment : cliquez sur l’un d’eux pour le rouvrir. **Ctrl+Maj+T** rouvre le plus récent.
- **Effacer les données de navigation…** ouvre les paramètres à cet endroit.

Votre historique reste sur cet ordinateur, dans la base de données propre à l’app, et seule votre navigation personnelle l’alimente.

- Il contient des pages web et des fichiers, la page où chaque onglet aboutit, avec son titre une fois stabilisé.
- Les pages des [onglets privés](/guide/web#private-tabs) ne sont jamais ajoutées, et un onglet privé que vous fermez n’apparaît pas dans **Fermés récemment**.
- Les 20 000 dernières pages sont conservées ; les plus anciennes partent en premier.
- Les agents ne le voient jamais.
- Les [suggestions](/guide/web#suggestions) de la barre d’adresse s’en servent.

Pour importer l’historique de vos autres navigateurs, utilisez **Importer** au bas du panneau (visible quand vous ne faites pas de recherche), comme dans le panneau des favoris.

1. Le panneau liste les navigateurs de cet ordinateur qui ont un historique, les mêmes que pour les [favoris](/guide/web#bring-in-bookmarks), une ligne par profil quand un navigateur en a plusieurs, chacune avec le nombre de pages qui seraient importées (« 8 931 pages »).
2. Appuyez sur **Importer** et ses 20 000 dernières pages arrivent : chacune garde son titre, la date de votre dernière visite, le nombre de visites et le nombre de fois où vous avez saisi son adresse, de sorte que les [suggestions](/guide/web#suggestions) de la barre d’adresse les classent comme le faisait ce navigateur.
3. Une note indique « 8 931 pages importées » quand c’est terminé (ou « Votre historique contient déjà tout »), et le panneau indique « Aucun autre navigateur avec un historique n’a été trouvé sur cet ordinateur. » quand il n’y a rien à importer.

Les pages que vous avez déjà gardent la visite la plus récente et les compteurs les plus élevés, donc importer de nouveau n’ajoute rien en double. Votre historique ne conserve toujours que les 20 000 dernières pages, les plus anciennes partant en premier, et tout reste sur cet ordinateur : les agents ne le voient jamais.

Certains navigateurs demandent une étape préalable :

- Un navigateur qui verrouille son historique tant qu’il est ouvert indique « Fermez Google Chrome, puis réessayez : il verrouille son historique tant qu’il est ouvert » ; fermez-le et appuyez de nouveau sur **Importer**. Firefox peut rester ouvert.
- Safari garde son historique là où macOS le protège, comme ses favoris. Tant que vous ne l’avez pas autorisé, sa ligne indique « Hydor ne peut pas lire l’historique de Safari : autorisez-le dans Réglages Système → Confidentialité et sécurité → Accès complet au disque ».
  - Sa ligne affiche **Ouvrir les Réglages Système** à la place de **Importer** : cela ouvre Réglages Système → Confidentialité et sécurité → Accès complet au disque, où vous activez Hydor (ajoutez-le avec **+** s’il n’est pas listé).
  - Quand vous revenez dans Hydor, il vérifie de nouveau, et le nombre de pages de Safari et **Importer** s’affichent.
  - S’il ne peut toujours pas lire Safari, la ligne ajoute « Autorisation donnée ? macOS peut demander de rouvrir Hydor d’abord : quittez Hydor et rouvrez-le. »

Les fichiers téléchargés par votre navigateur sont aussi conservés dans une liste : le nom de chacun, l’endroit où il a été enregistré et l’adresse d’où il vient, les 5 000 derniers.

- **Effacer les données de navigation** avec **Historique de navigation** coché efface aussi cette liste, les [prix enregistrés lors de vos visites](/guide/web#price-history-and-alerts), les [vérifications de produits](/guide/web#check-a-product) et les [vérifications d’affirmations](/guide/web#check-claims), pour la même période (les fichiers restent là où ils ont été enregistrés). Une page, un favori ou un téléchargement qui part disparaît aussi de la recherche par le sens.
- La zone de recherche (Ctrl+K) trouve votre historique, vos favoris, vos téléchargements, les [chats IA](/guide/web#ai-chat-sites) que vous conservez et, avec [Se souvenir de ce que disent les pages](/guide/web#remember-what-pages-say) activé, les **Pages lues**, par leurs mots et par leur sujet, sous **Navigateur** dans **Rechercher dans** (voir [Tout rechercher avec Ctrl+K](/guide/start#search-everything-with-ctrlk)).
- Les agents ne voient jamais votre historique, vos favoris ni vos téléchargements ; les chats IA que vous conservez, ils peuvent les consulter.

### Points forts

Marquez des mots sur une page et ils restent marqués. Sélectionnez des mots, faites un clic droit et choisissez **Surligner** : ils sont marqués aussitôt, en jaune doux qui se lit bien aussi sur les pages sombres, et conservés. Chaque fois que vous rouvrez cette page, les mots sont retrouvés et marqués, puis de nouveau un instant après pour une page qui construit son contenu après le chargement.

Faites un clic droit dans un surlignage et choisissez **Retirer le surlignage** pour l’enlever. Les mots de la page ne sont pas modifiés, seulement enveloppés, donc copier du texte d’une page donne les mêmes mots.

- Une page reste la même page quoi qu’il suive son adresse : un `#fragment` ou des paramètres de suivi (`utm_…`, `fbclid` et similaires) n’ont pas d’importance, et `http`, `https` et `www.` comptent pour un.
- Chaque surlignage garde ses mots, un peu du texte avant et après (pour retrouver le bon endroit quand les mêmes mots reviennent deux fois), le titre de la page, le moment où vous l’avez fait et, si vous en ajoutez une, une note.
- Une page qui a des surlignages affiche une petite marque jaune sur **Menu** (⋯), et **Menu** (⋯) → **Points forts** indique combien. Cela ouvre la colonne à côté de la page avec les surlignages de cette page, ou allez à [Points forts](/browser?panel=highlights). Chacun propose :
  - **Afficher sur la page**, qui fait défiler jusqu’à lui ;
  - **Copier**, qui copie ses mots ;
  - **Ajouter une note** (ou **Modifier la note**), qui écrit une note affichée quand vous pointez le surlignage sur la page ;
  - **Supprimer**, qui l’enlève.
- **Interroger un agent à leur sujet** démarre une session avec l’adresse de la page et ses surlignages cités, avec vos notes.
- Les mots introuvables (la page a changé) restent dans la liste et ne sont simplement pas marqués.
- Un surlignage contient jusqu’à 5 000 caractères et une page jusqu’à 500 surlignages.
- Les mots dans un champ de texte et les parties masquées d’une page ne sont pas marqués. Ceux d’un cadre dans la page (une autre page qui y est affichée) non plus : là, le menu n’a pas **Surligner**. Les mots à l’intérieur des composants propres à une page sont marqués comme les autres.

Vos surlignages restent sur cet ordinateur, dans la base de données propre à l’app, et les agents ne les voient jamais : les routes qui les servent leur sont refusées. Ils ne parviennent à un agent que lorsque vous appuyez sur **Interroger un agent à leur sujet**, et alors seuls l’adresse de cette page et ses surlignages sont envoyés.

### Me prévenir quand…

Surveillez une page, ou une partie de page, et recevez une alerte sur votre téléphone et votre ordinateur quand elle change comme vous l’avez indiqué : un prix sous un montant, un billet de nouveau en vente, des rendez-vous qui s’ouvrent, une note publiée. Dans votre navigateur, faites un clic droit sur une page et choisissez **Surveiller cette page…**, ou faites un clic droit sur quelques mots ou une image (ou sélectionnez d’abord des mots) et choisissez **Surveiller cette partie…**.

Le formulaire s’ouvre dans la colonne à côté de la page, avec un cercle autour de la partie choisie :

- **Partie surveillée** montre ce qui est surveillé, sous forme de texte ; **Élargir** et **Réduire** l’agrandissent ou la rétrécissent.
- **Me prévenir quand** accepte ce que vous écrivez avec vos propres mots : « prix inférieur à 300 € », « de retour en stock », « ne contient plus “épuisé” » ou « créneaux de janvier ouverts ». La ligne dessous indique comment il est interprété. Si vous le laissez vide, vous êtes prévenu de tout changement.
  - Les prix, le stock et les mots qui apparaissent ou disparaissent sont vérifiés sans modèle.
  - Pour tout le reste, le [modèle d’appoint](/settings?s=models&find=Helper%20model) de l’app lit l’ancien et le nouveau texte de la partie quand elle change, et décide (au plus 6 fois par jour pour une surveillance, 30 par jour en tout ; au-delà, vous êtes prévenu du changement sans jugement).
- **Fréquence** des vérifications va de **Toutes les 15 minutes** à **Une fois par jour**, et **Jusqu’à** indique quand la surveillance s’arrête : **Me prévenir une seule fois**, **Continuer la surveillance** ou **Une date**.
- L’encadré en bas indique où la page sera vérifiée, après une vérification d’essai. Quand les deux fonctionnent, vous pouvez choisir.
  - Une page **vérifiée sur le serveur de Hydor** est vérifiée même quand la fenêtre de l’app est fermée.
  - Une page que le serveur lit différemment, parce qu’elle est générée par des scripts ou qu’elle exige votre connexion, est **vérifiée uniquement pendant que cette app est ouverte** : elle est chargée dans l’app de bureau avec vos propres connexions, et attend quand l’app est fermée.

Appuyez sur **Démarrer la surveillance**. La première vérification sert de point de départ : vous n’êtes prévenu que de ce qui change après elle (un prix déjà inférieur à votre montant vous le signalera la prochaine fois qu’il y arrivera).

Une note arrive quand la condition commence à être remplie, avec une phrase sur ce qui a changé (« Le prix est passé de 329 € à 289 € ») : sous forme de notification sur les appareils pour lesquels vous avez activé les notifications, sur cet ordinateur, et dans votre [Boîte de réception](/inbox), où **Ignorer** la met de côté. Un prix doit repasser au-delà de votre montant de 1 % avant de pouvoir vous prévenir à nouveau.

**Menu** (⋯) → **Surveillances** (avec le nombre de celles en cours) les liste, ou allez à [Surveillances](/browser?panel=watches).

- Chacune montre ce qu’elle lit actuellement, sa condition, la date de sa dernière vérification et son état : **Surveillance active**, **En attente de l’app**, **En pause** ou **Terminé**. Cliquez sur l’une d’elles pour voir son journal de vérifications.
- Son menu **⋯** propose **Vérifier maintenant** (au plus une fois par minute), **Modifier**, **Pause** ou **Reprendre** (**Surveiller à nouveau** une fois terminée), **Ouvrir la page** et **Supprimer**, qui supprime aussi son journal.
- Sur votre téléphone, une note ouvre la liste de vos surveillances, où vous pouvez aussi les mettre en pause, les modifier et les supprimer.

Comment se déroulent les vérifications :

- Les vérifications sont des visites discrètes : jamais plus souvent que toutes les 15 minutes, une à la fois par site, avec une attente quand un site le demande, et un espacement après des échecs.
- Les horloges, compteurs et publicités qui changent à chaque chargement sont repérés et ignorés (la deuxième vérification, une minute après la première, aide à cela). Une surveillance qui change à chaque fois sans rien de stable le signale, avec **Restreindre la partie**.
- Une surveillance se met en pause après cinq échecs de vérification d’affilée, ou quand sa partie est introuvable trois fois de suite. Un site qui demande de prouver qu’une personne est présente n’est pas contourné : vérifiez cette surveillance dans l’app, avec vos propres connexions.
- Il peut y avoir 100 surveillances en cours, dont 20 sur un même site. Les onglets privés ne peuvent pas être surveillés.

Les surveillances sont à vous seul : elles ne font pas partie des [tâches planifiées](/guide/tasks), et les agents ne les voient jamais, ni leurs routes.

### Historique des prix et alertes

Sur une page qui renseigne les moteurs de recherche sur son produit, comme le font les pages de nombreuses boutiques, le prix et le stock sont mémorisés quand vous la visitez (jamais dans un [onglet privé](/guide/web#private-tabs)). Dès qu’il y a quelque chose à dire, une petite pastille apparaît au bout de la barre d’adresse :

- le prix avec son évolution (« 289 € », une flèche et « 40 € ») ;
- **Surveillance active** avec ce que vous avez demandé ;
- ou, quand une [vérification de produit](/guide/web#check-a-product) de la dernière semaine a trouvé le même article moins cher dans une autre boutique, ce prix (« 260 € ailleurs »).

C’est l’une des pastilles de la page : deux au plus s’affichent, les autres sont listées dans la boîte du cadenas, et dans une fenêtre étroite le prix y est listé. Appuyez dessus pour obtenir :

- les prix enregistrés, sous forme de courbe (pointez un point pour voir sa date et sa boutique), avec le **Prix le plus bas** et le **Prix le plus élevé**. Le même produit dans deux boutiques partage un seul historique. Le bas indique ce que c’est, par exemple « Enregistré par vous : 14 visites depuis le 2 oct. » : votre propre historique, pas tous les prix que le produit a eus.
- **Me prévenir quand le prix est inférieur à**, avec 5 % de moins que le prix du jour déjà indiqué, puis **Démarrer la surveillance**.
- **Me prévenir quand il est de retour en stock**, tant qu’il est en rupture de stock.
- **Vérifier ce produit**, qui le compare avec d’autres boutiques et rassemble ce que d’autres en disent (voir [Vérifier un produit](/guide/web#check-a-product)).
- **Oublier ce produit**, qui supprime ce qui a été enregistré à son sujet et sa vérification (ses surveillances restent dans la liste).

Ces alertes sont des surveillances, comme celles de [Me prévenir quand…](/guide/web#tell-me-when) : vérifiées toutes les heures, avec une seule notification, modifiées ou supprimées dans **Surveillances**. Leurs vérifications enrichissent l’historique, si bien qu’un produit surveillé s’en construit un sans visites.

Sur une page de produit sans pastille, **Surveiller cette page…** propose **Le prix**, **Le stock** ou **Le texte de la page** (et **Quel prix ?** quand la page en compte plusieurs, par exemple selon les tailles). Quand vous pointez un prix qui correspond aux données de la boutique, ce sont ces données qui sont surveillées ; quand il en diffère, le formulaire le dit et surveille ce que vous voyez.

Certaines boutiques ne publient aucune donnée produit (leurs pages n’ont pas de pastille) : **Surveiller cette partie…** y fonctionne. Les prix enregistrés restent sur cet ordinateur ; [effacer votre historique](/guide/web#history) efface ceux de vos visites.

### Vérifier un produit

Sur la page d’un produit, faites un clic droit et choisissez **Vérifier ce produit**, ou appuyez sur la pastille du prix puis sur **Vérifier ce produit**. Une colonne s’ouvre à côté de la page et se remplit de quatre parties au fur et à mesure de leur arrivée, chacune indiquant ce qu’elle fait. Elle est prévue pour votre propre navigateur dans l’app de bureau, jamais pour un [onglet privé](/guide/web#private-tabs).

- **Le même article ailleurs** : d’autres boutiques, chacune avec son prix, l’indication qu’elle a l’article ou non, et un lien simple, ou **prix non lu** quand une boutique ne fournit aucune donnée.
  - Une boutique qui publie le code-barres de la page (GTIN), ou sa référence et sa marque, vend le même article ; une boutique qui ne correspond que par la marque et les mots du modèle est signalée **Probablement le même article**.
  - Les articles qui ne font que ressembler sont écartés : un autre numéro de modèle, une autre taille, un Pro ou un Max, un étui ou une pièce détachée. Il en va de même de la boutique de la page elle-même (y compris sous l’adresse d’un autre pays) et d’un site nommé comme le fabricant à une lettre près.
  - Aucune devise n’est convertie, et la livraison n’est pas comptée.
- **Ce qu’en disent les utilisateurs** : quelques points tirés de discussions et d’avis indépendants, chacun avec une courte citation de sa source et un lien vers celle-ci. Un point dont la citation est introuvable dans sa source n’est pas affiché.
- **Défauts connus et rappels** : les rappels de la liste de la Consumer Product Safety Commission américaine dont la marque et les mots du modèle sont ceux du produit, et les défauts trouvés par la recherche, chacun avec sa citation (**cité d’après l’extrait de la recherche** signale une citation tirée du seul résultat de recherche).
  - Les rappels dans d’autres régions sont recherchés uniquement par la recherche. Ne rien trouver ne prouve pas qu’il n’y en a pas.
- **Les avis semblent-ils authentiques ?** : des chiffres, pas un verdict. Chacun dit ce qu’il peut et ne peut pas signifier, ou **Pas assez d’éléments pour conclure**. Cette partie montre :
  - les étoiles de la page à côté de celles d’autres boutiques et d’autres sources d’avis ;
  - la répartition des étoiles, et si de nombreux avis sont arrivés en quelques jours (quand les données de la page en listent au moins 30) ;
  - combien d’avis de la page indiquent avoir été offerts, rémunérés ou non vérifiés (quand au moins 20 sont affichés).

Il n’y a ni score ni note, et aucun vendeur n’est qualifié de faux. En bas : les liens sont les adresses propres des boutiques, sans suivi, Hydor n’y ajoute rien et n’en tire aucun revenu ; puis le nombre de points écartés, et ce qu’a utilisé la vérification.

**Ce qui est envoyé, et seulement quand vous appuyez :**

- Le nom du produit, sa marque, son code-barres et sa référence vont à votre [fournisseur de recherche](/settings?s=search&find=Providers) (4 ou 5 recherches ; avec Naget Search environ 3 crédits chacune, soit environ 15 par vérification), et certaines recherches mentionnent votre pays, d’après [À propos de vous](/settings?s=apps&find=About%20you).
- Le serveur de Hydor récupère jusqu’à 14 pages de boutiques et d’avis et envoie leurs passages au [modèle d’appoint](/settings?s=models&find=Helper%20model) (généralement une question, deux au plus).
- Le nom de la marque est envoyé à la liste américaine des rappels.
- L’adresse de la page, votre compte et votre historique ne sont pas envoyés.

Une vérification prend d’un quart de minute à quelques minutes, la plupart du temps pour la rédaction par le modèle. Son résultat est conservé 7 jours sur cet ordinateur : appuyer à nouveau l’affiche sans nouvelle recherche, **Vérifier à nouveau** en haut la relance, et [effacer votre historique](/guide/web#history) ou **Oublier ce produit** le supprime.

### M’interroger sur cette page

Sur une page qui contient un article (ou une vidéo YouTube, voir plus bas), faites un clic droit et choisissez **M’interroger sur cette page**, ou ouvrez **Aa** dans la [vue lecture](/guide/web#reader-view) et appuyez sur **M’interroger** en bas. Une colonne s’ouvre à côté de la page. Elle est prévue pour votre propre navigateur dans l’app de bureau, jamais pour un [onglet privé](/guide/web#private-tabs).

La première ligne indique où vont les mots : **Le texte de l’article est allé au** [modèle d’appoint](/settings?s=models&find=Helper%20model), par exemple Claude Haiku.

- Jusqu’à 12 000 caractères sont lus en un seul appel, et un article plus long en trois au plus (36 000 caractères en tout ; la colonne indique quand la fin d’une longue page a été laissée de côté).
- Le modèle crée jusqu’à 10 **cartes** (une question et sa réponse, ou une phrase à trous) et **5 questions** à quatre choix, chacune avec le passage dont elle vient.
- Un élément dont les mots cités ne figurent pas dans ce passage est écarté, et la colonne indique combien (« 1 écarté : sa citation ne figure pas sur la page »), si bien que rien dans la liste n’est une chose que la page n’a pas dite.

Ce que vous pouvez en faire :

- **Les cartes** : chacune est cochée. Décochez celle dont vous ne voulez pas, **Modifier** sa question ou sa réponse, ouvrez **Tiré de la page** pour lire le passage avec sa citation en gras, ou appuyez sur **Afficher dans la page**, qui marque le passage sur la page pendant quelques secondes (rien n’est conservé).
- **Ajouter au paquet** : choisissez un paquet, ou **Nouveau paquet**, nommé d’après la page et placé dans un **Projet** si vous en choisissez un.
  - Le paquet que vous avez utilisé en dernier pour un site est sélectionné la fois suivante. Une carte dont la question figure déjà dans un paquet n’est pas ajoutée deux fois.
  - Après votre premier paquet, une ligne sous les cartes propose **Me le rappeler**, qui active le rappel décrit plus bas. Ensuite, **Ouvrir Étude** mène à [Étude](/guide/web#study).
- **Faire le quiz** : les cinq questions, une à la fois, avec **Vérifier** et la raison après chacune. Une question manquée propose **Ajouter comme carte**, qui la place dans le paquet sous forme de carte.
- **Les recréer** interroge le modèle une fois de plus et jette ce que la colonne montrait.

**Une vidéo YouTube.** Sur une page de lecture YouTube, le même élément du clic droit lit les sous-titres de la vidéo à la place d’un article, et la première ligne indique **Les sous-titres de la vidéo sont allés au** modèle.

- Pour les lire, il appuie sur le bouton **Afficher la transcription** de la page elle-même, attend jusqu’à trois secondes, lit les lignes et referme le panneau ; rien d’autre n’est actionné sur la page.
- Les sous-titres sont découpés en fenêtres d’environ 45 secondes, et chaque carte et question indique le moment où sa fenêtre commence, à côté de **Tiré de la page** (1:23).
- Il n’y a pas d’**Afficher dans la page** pour une vidéo, et dans [Étude](/guide/web#study), **Ouvrir la page** ouvre la vidéo à cette seconde.
- Une vidéo sans transcription affiche « Cette vidéo n’a pas de sous-titres à lire ».

**Créer des cartes à partir des surlignages.** Dans la colonne [Surlignages](/guide/web#highlights), **Créer des cartes** crée des cartes à partir des surlignages de cette page, des mots que vous avez marqués et des notes que vous avez écrites (jusqu’à 40 surlignages et 12 000 caractères, en un seul appel) ; dans la liste de tous vos surlignages, le groupe de chaque page l’a aussi. Sous le bouton, une ligne indique quels mots vont à quel modèle avant que vous n’appuyiez. Le passage de la carte est le surlignage lui-même.

**Ce qui est envoyé, et seulement quand vous appuyez.** Le texte de l’article (ou les mots et les notes des surlignages que vous avez choisis) va au modèle d’appoint, et rien d’autre : ni l’adresse de la page, ni vos connexions, ni votre historique. Les cartes restent sur cet ordinateur. **Paramètres → Notifications → Étude** contient le rappel et le nombre de nouvelles cartes que la page affiche par jour. Les agents se voient refuser les routes de « M’interroger » et d’Étude.

### Étude

[Étude](/study) est l’endroit où attendent les cartes que vous avez conservées. Elle n’a pas de place dans la barre d’icônes : accédez-y depuis **Ouvrir Étude** dans la colonne Quiz, depuis la zone de recherche (Ctrl+K, tapez « Étude »), ou depuis le rappel. Sur un téléphone, c’est la même page, une carte par écran.

- **Paquets** : chacun affiche ses cartes et le nombre de cartes à réviser, avec **Relecture**, un crayon pour le renommer et une corbeille pour le supprimer avec ses cartes. Appuyez sur un paquet pour voir ses cartes, en trouver une grâce à ses mots, modifier sa question ou sa réponse, ou la supprimer. **Réviser N cartes** en haut permet de réviser tous les paquets.
- **Relecture** : la question ; **Afficher la réponse** (**Espace** ou **Entrée**) ; puis la réponse, le passage dont elle provient et **Ouvrir la page**, qui ouvre la page dans votre navigateur avec le passage surligné.
  - Indiquez ensuite à quel point vous la connaissiez : **Encore**, **Difficile**, **Bon** ou **Facile** (**1**, **2**, **3**, **4**).
  - La carte revient quand vous êtes sur le point de l’oublier : une nouvelle carte est revue au bout d’une minute ou de dix, puis après quelques jours, puis quelques semaines. Une carte que vous avez ratée revient dans la même séance.
  - **Arrêter pour l’instant** laisse le reste pour plus tard.
- **Comment c’est planifié.** La planification est FSRS-6, l’algorithme derrière le mode plus récent d’Anki, intégré à l’app et comparé à sa référence par un test ; il vise à vous faire retenir 90 % de ce qui arrive à échéance. Elle est calculée sur votre ordinateur, donc un ordinateur et un téléphone qui l’utilisent partagent la même planification.
- **Nouvelles cartes par jour** : 10 au départ, c’est le nombre maximal de nouvelles cartes que la page affiche chaque jour (**Paramètres → Notifications → Étude → Nouvelles cartes par jour**). Les cartes à échéance sont toujours affichées.

**Le rappel.** Désactivé au départ. Activez [**Cartes à réviser**](/settings?s=notifications&find=Cards%20to%20review) et l’app envoie une notification par jour, à l’heure que vous choisissez, quand au moins 5 cartes sont à réviser ou nouvelles, et aucune si vous avez déjà révisé ce jour-là. Elle indique un nombre, jamais les mots d’une carte, arrive sur votre téléphone et dans les notifications de l’app de bureau, et ouvre Étude.

Vos paquets, vos cartes et vos révisions se trouvent dans la base de données propre à l’app, sur cet ordinateur. Ce ne sont ni des notes de mémoire ni des documents de connaissances, **Effacer les données de navigation** ne les efface pas, et les agents se voient refuser l’accès à leurs routes : ce que vous étudiez reflète ce que vous lisez.

### Sites de conversation IA

Sur [ChatGPT](https://chatgpt.com), [Claude](https://claude.ai) et [Gemini](https://gemini.google.com), votre propre navigateur peut conserver vos conversations sur cet ordinateur et insérer dans un message ce que Hydor sait de vous. Les deux options sont désactivées tant que vous ne les activez pas pour le site concerné : dans le [cadenas](/guide/web#the-padlock) du site, ou dans les [paramètres du navigateur](/browser?panel=settings) → **Sites d’IA**. Aucune ne fonctionne dans un [onglet privé](/guide/web#private-tabs), et rien n’est jamais envoyé à votre place.

**Conserver mes conversations.** Quand cette option est activée, les conversations que vous avez ou ouvrez sur ce site sont conservées sous **Conversations IA**.

- Tant qu’une conversation est la page affichée, ses mots sont lus toutes les 15 secondes, une fois qu’une réponse est terminée : les vôtres et les réponses, sous forme de texte (pas les fichiers, les images ni ce que le code a affiché).
- Seules les pages que vous ouvrez sont lues, rien n’est récupéré depuis le site, et aucun modèle n’est sollicité.
- Les conversations temporaires (conversations temporaires de ChatGPT et de Gemini, conversations incognito de Claude) ne sont jamais conservées, pas plus que les liens partagés et les autres pages.
- Une longue conversation qui n’affiche qu’une partie d’elle-même est reconstituée à mesure que vous la faites défiler.

Ce que vous pouvez faire avec les conversations :

- **Les retrouver.** **Menu** (⋯) → **Conversations IA**, ou [Conversations IA](/browser?panel=chats) (le menu l’affiche dès qu’un site conserve des conversations, ou que certaines sont conservées), les liste par jour, chacune avec son site, son titre et sa première question.
  - **Rechercher dans vos conversations IA** les trouve grâce à leurs mots et, si la [recherche par le sens](/guide/memory#search-by-meaning) est activée, grâce à leur sujet. La zone de recherche (Ctrl+K) les trouve aussi, sous **Conversations IA**.
- **Lire et annoter.** Ouvrez-en une pour la lire.
  - **Mémoriser ceci** (le bouton sur un message) en fait une note : les mots que vous avez sélectionnés dans le message, ou tout le message, jusqu’à 500 caractères, que vous modifiez d’abord. Choisissez **Vos notes** ou un projet, puis **Enregistrer la note**.
  - L’historique de la note indique « D’une conversation Claude du 3 décembre ». Rien n’est noté automatiquement.
- **Ouvrir ou oublier.** **Ouvrir sur son site** rouvre la conversation. **Oublier cette conversation** la supprime de cet ordinateur et ne la conserve plus jamais, même si vous l’ouvrez ; la conversation sur le site reste telle quelle.
- **Les agents peuvent les rechercher.** Vos agents peuvent rechercher dans les conversations que vous conservez, chaque fois que c’est utile, sans demander : ils obtiennent les échanges correspondants, chacun avec son site, son titre et sa date. Rien d’autre de votre navigation ne leur est communiqué, et ce qui n’a jamais été conservé (onglets privés, conversations temporaires, sites dont l’option est désactivée) n’est pas à trouver.
- **Combien de temps elles restent.** Les conversations sont conservées deux ans, 5 000 au maximum, les plus anciennes partant en premier.
  - [Paramètres du navigateur](/browser?panel=settings) → **Effacer les données de navigation** → **Conversations IA** les supprime (celles qui ont changé dans la période que vous choisissez).
  - Désactiver une option arrête la conservation des conversations de ce site ; celles déjà conservées restent jusqu’à ce que vous les oubliiez ou les effaciez.
- **Les conversations passées** proviennent de l’export que ChatGPT ou Claude vous envoient par e-mail : cochez **Conserver aussi les conversations elles-mêmes** dans [Importer](/guide/memory#bring-in-from-other-assistants).

**Ajouter ce que sait Hydor.** Quand cette option est activée, une pastille **Ajouter ce que sait Hydor** s’affiche dans la barre d’adresse sur ce site, et un clic droit dans la zone de message la propose. L’une ou l’autre ouvre une colonne à côté de la page :

1. Elle lit ce qui se trouve dans la zone de message, puis affiche des lignes de [votre profil](/guide/memory#your-profile) et des notes qui correspondent à ce que vous avez tapé, les cinq premières étant cochées. Les notes d’un projet n’y figurent que si vous le choisissez dans **Notes d’un projet**. La correspondance se fait sur cet ordinateur ; aucun modèle n’est sollicité.
2. En dessous se trouve le texte qui sera inséré, que vous pouvez modifier, avec sa longueur. Il fait au plus 1 200 caractères au départ (**Nombre maximal de caractères insérés dans un message** dans **Sites d’IA** permet de choisir entre 600 et 4 000). Les clés, les mots de passe et tout ce qui se trouve dans votre coffre en sont retirés.
3. **Insérer dans la zone** le place avant vos mots, et **Copier** le copie à la place.
   - Rien n’est pressé ni cliqué sur la page : vous le lisez et vous l’envoyez vous-même, et la ligne sous le texte indique à quel site il part quand vous le faites.
   - Quand le texte ne peut pas être inséré, il est copié pour vous (« Impossible de l’insérer : copié à la place »).

**Relire la zone** (la flèche en haut de la colonne) relit la zone après que vous avez tapé davantage.

**Quand un site change.** Ce que Hydor sait des pages de chaque site est mis à jour depuis le dépôt public de l’app, sans attendre une nouvelle version (la requête ne contient rien de vous).

- Si la page d’une conversation ne donne aucun message trois fois de suite, **Conserver mes conversations** s’arrête là plutôt que de conserver une conversation à moitié.
- Le cadenas et les paramètres indiquent alors « Hydor ne peut pas lire ChatGPT pour le moment ; Ajouter ce que sait Hydor fonctionne toujours », avec **Copier les détails** à coller dans un signalement (sans adresse ni mots de vous).
- Désactiver puis réactiver l’option permet de réessayer.
- **Supprimer** sous **Cookies et données de sites** du cadenas, ou effacer les **Cookies et données de sites**, désactive les options du site.

### Se souvenir de ce que disent les pages

Désactivé au départ. Activez-le dans les [paramètres du navigateur](/browser?panel=settings) → **Pages** → **Se souvenir de ce que disent les pages**, et votre propre navigateur conserve les mots des pages que vous lisez, sur cet ordinateur, afin que vous puissiez retrouver une page grâce à ce qu’elle disait et pas seulement grâce à son titre : un nombre dans un tableau, le nom d’une bibliothèque, une phrase dont vous vous souvenez à moitié.

- **Ce qui compte comme lu.**
  - La page affichée, dans un onglet qui n’est pas [privé](/guide/web#private-tabs) et qui est visible, compte comme lue après 30 secondes passées dessus, ou dès que vous avez fait défiler un quart de sa hauteur.
  - En [mode lecture](/guide/web#reader-view), elle compte immédiatement, tout comme une page que vous surlignez, enregistrez (le bouton **Enregistrer**) ou ajoutez à [Lire plus tard](/guide/web#read-later).
  - La page de résultats d’un moteur de recherche, la page d’accueil d’un site et tout ce qui n’est pas une page web ne sont jamais lus. Une page avec très peu de texte, ou surtout des liens, ne conserve que son titre et son adresse.
- **Ce qui est gardé.**
  - Le texte de la page tel que votre navigateur l’affiche (l’article, quand la page en a un), jusqu’à 60 000 caractères, découpé en passages d’environ mille caractères, dans la base de données propre à l’app, à côté de votre historique.
  - Une page que vous relisez change de jour ; son texte n’est remplacé que si plus d’un dixième a changé.
  - Rien n’est récupéré depuis le site, aucun modèle n’est sollicité et rien ne quitte cet ordinateur.
  - Avec la [recherche par le sens](/guide/memory#search-by-meaning) activée, chaque passage reçoit aussi un vecteur, créé ici et conservé à part ; il suit la page.
- **Ce qui n’est jamais gardé.**
  - Les pages des onglets privés, les pages qui affichent un champ de mot de passe, de carte ou de code à usage unique, les pages qui ne se sont pas chargées, les adresses locales et d’intranet, et les sites de conversation IA (leurs conversations sont conservées à part, sous [Conserver mes conversations](/guide/web#ai-chat-sites)).
  - Les sites d’une liste fournie avec l’app : messagerie, banque et paiements, dossiers de santé, comptes d’impôts et d’administrations, apps de conversation d’autres personnes, gestionnaires de mots de passe, et pages de compte et de connexion. Un site de cette liste n’est conservé que si vous activez son propre interrupteur dans son cadenas.
  - Votre propre liste est **Sites jamais mémorisés** dans les paramètres : saisissez un site et appuyez sur **Ajouter** ; la croix × en retire un.
- **Où cela s’affiche.** Les [suggestions](/guide/web#suggestions) de la barre d’adresse montrent une page par la ligne qui correspond, et la zone de recherche (Ctrl+K) liste **Pages lues** sous **Navigateur** dans **Rechercher dans** ; tant que le réglage est désactivé, ce groupe l’indique et **Ouvrir** vous mène au réglage.
- **Chaque site.** Tant que le réglage est activé, le [cadenas](/guide/web#the-padlock) propose **Se souvenir ici de ce que disent les pages**, un interrupteur pour le site où vous vous trouvez, avec une ligne qui l’indique quand la liste retient le site.
  - Désactiver un site arrête la conservation de ses pages et masque celles déjà conservées : elles ne sont ni recherchées ni affichées. Elles ne sont pas supprimées pour autant ; **Oublier tout le texte des pages** s’en charge.
- **Oublier.**
  - **Oublier le texte de cette page** dans le menu **⋯** d’une ligne de l’[Historique](/guide/web#history) supprime les mots, les passages, les entrées de recherche et les vecteurs de cette page, et la page n’est plus conservée jusqu’à ce que vous effaciez tout l’historique.
  - **Oublier tout le texte des pages** dans les paramètres le fait pour toutes les pages, et indique d’abord ce qu’il supprime ; les paramètres montrent aussi combien de pages, de passages et quelle quantité de texte sont conservés.
  - Retirer une page de votre historique, effacer l’historique d’une période dans **Effacer les données de navigation**, et le nettoyage de l’historique lui-même (les pages les plus anciennes partent en premier) suppriment aussi le texte de ces pages. Rien d’une page supprimée ne reste dans le fichier de la base de données.
- **Vos agents peuvent le rechercher**, chaque fois que c’est utile, sans demander, avec le même outil `reading_search` qui trouve vos [conversations IA](/guide/web#ai-chat-sites) (son type **pages**) : chaque résultat est un passage avec le titre de la page, son adresse et le jour où vous l’avez lue, issu de la même recherche que la barre d’adresse.
  - Il leur est décrit comme votre propre lecture. Ils ne reçoivent rien des onglets privés, des sites de la liste ni des sites que vous avez désactivés, et les routes derrière les paramètres et le panneau Historique refusent les agents.

### Zoom et export de pages

Cliquez dans une page de la vue partagée Tauri pour que la barre d’adresse, la recherche et les raccourcis suivent ce volet. La recherche utilise immédiatement le volet ayant reçu le raccourci, même pendant la mise à jour de l’onglet sélectionné. Les changements rapides conservent le dernier volet actif ; fermer la vue partagée abandonne les changements de focus en attente.

Dans Tauri, **Zoom** et ⌘+/⌘−/⌘0 modifient la mise en page sans changer la taille du volet. Les pages d’un même site partagent votre choix tant que le navigateur reste ouvert. Les onglets privés gardent des valeurs distinctes, oubliées à la fermeture du dernier. **Réinitialiser le zoom** utilise votre valeur par défaut enregistrée dans les paramètres du navigateur. Le redimensionnement conserve le zoom et la position du pointeur, sans réécrire les styles du site.

Dans l’aperçu Tauri, **Menu → Capture d’écran ou PDF** enregistre dans Téléchargements un PNG de la zone visible, de la page entière ou un PDF. Les captures complètes sont limitées à 16 384 pixels CSS dans chaque direction et réduites à 32 millions de pixels au maximum ; chaque fichier est limité à 32 Mo. Ces exports ne sont pas copiés dans le presse-papiers. L’export s’arrête si l’onglet change de page ou est confié à un agent. Les exports explicites d’onglets privés créent des fichiers sans les ajouter à l’historique.

### Paramètres du navigateur

**Menu** (⋯) → **Paramètres**, ou [Paramètres → Navigateur → Votre propre navigation → Paramètres du navigateur](/settings?s=browser&find=Browser%20settings), ou [Paramètres du navigateur](/browser?panel=settings), ouvre un panneau composé des parties suivantes, de haut en bas :

![Le panneau Paramètres du navigateur : page d’accueil, moteur de recherche, raccourcis de recherche et premiers interrupteurs](images/web-settings.webp)

- **Page d’accueil** : l’adresse web qu’ouvrent le bouton Accueil et les nouveaux onglets (https://www.google.com/ au départ). **Utiliser la page actuelle** y place la page où vous vous trouvez.
- **Moteur de recherche** : le moteur qu’utilise la barre d’adresse : Google (au départ), DuckDuckGo, Bing, Brave, Ecosia, Startpage, ou **Custom**, une adresse de votre choix avec %s à l’endroit où vont vos mots, par exemple `https://example.com/search?q=%s`.
- **Raccourcis de recherche** : saisissez un raccourci, une espace et vos mots dans la barre d’adresse pour chercher sur ce site.
  - Les raccourcis habituels sont `yt` (YouTube), `wiki` (Wikipédia), `gh` (GitHub), `scholar` (Google Scholar), `arxiv` (arXiv) et `hf` (Hugging Face). Le × sur l’un d’eux le retire.
  - **Ajouter un raccourci** demande un **Raccourci** (un seul mot), un **Nom** et une **Adresse, avec %s à l’endroit où vont vos mots**, puis **Ajouter** (ou **Annuler**) ; il peut y en avoir 50. **Remettre les raccourcis habituels** apparaît dès que vous avez modifié la liste.
  - Dans la barre d’adresse, `yt lofi` propose d’abord « Rechercher « lofi » sur YouTube », et **Entrée** lance la recherche ; la ligne de ce que vous avez saisi (« Rechercher sur Google ») cherche toujours tous les mots avec votre moteur.
- **Suggestions de recherche** (activées au départ) : ce que vous saisissez dans la barre d’adresse est envoyé à votre moteur de recherche au fur et à mesure, comme dans tout navigateur, afin qu’il puisse suggérer des recherches. Startpage et une adresse personnalisée n’en donnent aucune. Désactivez cette option pour garder ce que vous saisissez sur cet ordinateur ; vos onglets ouverts, vos favoris et votre historique s’affichent toujours.
- **Résultats de recherche** (voir [Résultats de recherche épurés](/guide/web#clean-search-results)) :
  - **Masquer les aperçus IA** (désactivé au départ) : les recherches saisies dans la barre d’adresse sont envoyées à Google avec son filtre **Web**, qui affiche les résultats simples sans aperçu IA, et les encadrés IA des autres moteurs de recherche sont masqués. Search Assist de DuckDuckGo se désactive dans les paramètres de DuckDuckGo, pas ici.
  - **Masquer les résultats sponsorisés** (activé au départ) : masque les publicités en haut et en bas d’une page de résultats, y compris sur un site où vous avez autorisé les publicités.
  - **Ne jamais afficher ces sites** et **Afficher ces sites en premier** : vos deux listes de sites, chacune avec un × pour retirer un site, une zone pour en ajouter un (**Ajouter**), **Importer** (un site par ligne, ou un fichier ; une liste uBlacklist fonctionne telle quelle) et **Exporter**.
  - **Exclure les sites bloqués des recherches web des agents** (désactivé au départ) et **Exclure les sites bloqués des suggestions de la barre d’adresse** (désactivé au départ).
  - **Mises en page des moteurs de recherche** : la version de chaque moteur, **Peut-être obsolète** quand sa page de résultats ne correspond plus, et **Mettre à jour maintenant**.
- **Ajustements de site** : **Exécuter les ajustements de site** (activé au départ) désactive tout ce qui change l’apparence d’un site dans ses pages, y compris vos propres ajustements et le masquage des résultats de recherche. Dessous se trouvent les ajustements que vous avez créés avec [Modifier ce site…](/guide/web#change-this-site), chacun avec ses sites, son interrupteur et **Supprimer**.
- **Publicités** (voir [Bloquer les publicités et les traqueurs](/guide/web#block-ads-and-trackers)) :
  - **Bloquer les publicités et les traqueurs** (activé au départ).
  - **Masquer les bandeaux de cookies** (activé au départ ; il faut que **Bloquer les publicités et les traqueurs** soit activé, sinon l’option est grisée).
  - **Listes de filtres** : EasyList, EasyPrivacy, les listes d’uBlock Origin, la liste de Peter Lowe et l’Online Malicious URL Blocklist, tenues à jour. La ligne indique quand elles ont été mises à jour et combien de règles compte le bloqueur (« Mises à jour il y a 2 heures · 307 000 règles »), et **Mettre à jour maintenant** les récupère aussitôt.
  - **Listes pour les sites dans d’autres langues** : au départ, la liste de la langue de l’app (EasyList Germany quand l’app est en allemand, AdGuard Japanese en japonais ; aucune pour l’anglais). **Ajouter une langue** ajoute une autre liste, parmi environ 25 langues, et le × sur l’une d’elles la retire.
  - **Blocage renforcé** (désactivé au départ) : ajoute la liste de publicités d’AdGuard. Elle repère plus de publicités, mais quelques sites peuvent exiger que les publicités soient autorisées.
  - **Masquer les nuisances** (désactivé au départ) : ajoute la liste des nuisances d’uBlock Origin, qui masque les fenêtres surgissantes, les encadrés de newsletter, les widgets de chat et de réseaux sociaux et les bandeaux « ouvrir dans l’app ». Certains sites peuvent ne pas fonctionner correctement.
  - **Sites où les publicités sont autorisées** : les sites que vous avez autorisés depuis le bouclier, chacun avec un × pour bloquer à nouveau ses publicités. Cette liste n’apparaît que s’il y en a.
  - **Statistiques** : le nombre de publicités et de traqueurs bloqués et depuis quand, et **Afficher** ouvre les statistiques.
- **Traduction**, pour [traduire des pages](/guide/web#translate-a-page) :
  - **Traduire en** : la langue dans laquelle les pages sont traduites. C’est la langue de l’app tant que vous n’en choisissez pas une autre.
  - **Proposer de traduire les pages dans d’autres langues** (activé au départ) : affiche le bouton de traduction dans la barre d’adresse sur une page dans une autre langue. Désactivé, le bouton n’apparaît que sur une page déjà traduite ; **Menu** (⋯) → **Traduire la page…** fonctionne toujours.
  - **Toujours traduire** : les langues dont les pages sont traduites dès leur chargement. **Ajouter une langue** en choisit une ; le × sur une langue la retire.
  - **Ne jamais traduire** : les langues pour lesquelles le bouton n’est jamais affiché. Une langue figure dans l’une de ces deux listes au plus.
  - **Ne jamais traduire ces sites** : les sites pour lesquels le bouton n’est jamais affiché et qui ne sont jamais traduits automatiquement (« Aucun site » tant que vous n’en ajoutez pas un avec **Ne jamais traduire** dans la fenêtre de traduction) ; le × sur un site le retire.
  - Une note indique ce que la traduction envoie et à quel modèle.
- **Pages** :
  - **Afficher « Vous avez déjà vu ça »** (désactivé au départ) : une pastille quand la page ressemble à une de vos notes, à un de vos documents, à un article de wiki ou à un de vos passages surlignés (voir [Vous avez déjà vu ça](/guide/web#youve-seen-this-before)).
    - Une fois cette option activée, vous trouvez **Nombre de correspondances affichées** (**En afficher moins**, **Version d’origine** ou **Afficher plus**), **Ce qui s’est affiché**, **Sites sans correspondances de mes éléments** et, s’il y en a, **Sites activés malgré la liste des sites jamais mémorisés**, chaque site avec un × pour le remettre.
  - **Zoom des pages** (100 % au départ ; de 50 % à 200 %) : la taille des pages, sauf si vous zoomez vous-même sur un site.
    - Un site sur lequel vous zoomez vous-même (Ctrl avec + ou −, Ctrl et la molette, le **Zoom** du menu) garde son zoom tant que l’app tourne ; **Réinitialiser** (Ctrl+0, le pourcentage du menu, la pastille de la barre d’adresse) le ramène au zoom des pages (voir [Zoom, impression et plein écran](/guide/web#zoom-print-and-full-screen)).
  - **Vérifier l’orthographe** (activé au départ) : souligne les mots mal orthographiés pendant la saisie, avec des suggestions dans le menu du clic droit.
  - **Pages sombres** (désactivé au départ) : les pages sans apparence sombre propre s’affichent avec des couleurs sombres (voir [Pages sombres](/guide/web#dark-pages)).
  - **Sites affichés tels quels** : les sites pour lesquels vous avez désactivé **Pages sombres sur ce site**, avec un × pour les afficher de nouveau en sombre.
  - **Mettre en veille les onglets inutilisés** (désactivé au départ), avec **Mettre en veille après** (30 minutes, 1 heure, 2 heures ou 4 heures) et **Sites jamais mis en veille** (voir [Onglets en veille](/guide/web#sleeping-tabs)).
  - **Se souvenir de ce que disent les pages** (désactivé au départ) : conserve les mots des pages que vous lisez, afin que la barre d’adresse et la zone de recherche retrouvent une page d’après ce qu’elle disait (voir [Se souvenir de ce que disent les pages](/guide/web#remember-what-pages-say)).
    - Tant qu’elle est activée, vous trouvez dessous **Ce qui est gardé** (pages, passages et taille) avec **Oublier tout le texte des pages**, **Sites jamais mémorisés** (les types que l’app énumère, vos propres sites avec un × et une zone pour en ajouter un) et **Sites avec un interrupteur à part**, chacun avec un × pour revenir à ce que dit la liste.
  - **Sites sans la pastille Article** : les sites pour lesquels vous avez choisi **Jamais sur ce site**, avec un × pour y proposer de nouveau le [mode Article](/guide/web#paper-mode).
  - **Laisser les sites émettre du son d’eux-mêmes** (désactivé au départ) : désactivé, le son d’une page attend que vous cliquiez ou saisissiez quelque chose dedans, tandis que les vidéos sans son se lisent normalement ; activé, une page peut lancer son son immédiatement, comme dans les anciens navigateurs. Ce réglage s’applique aux onglets ouverts après la modification.
- **Formulaires** : **Sites sans la pastille « Remplir ce formulaire »**, les sites pour lesquels vous avez désactivé la pastille de [Remplir ce formulaire](/guide/web#fill-this-form), chacun avec un × pour la proposer de nouveau.
- **Sites d’IA** (voir [Sites de chat IA](/guide/web#ai-chat-sites)) : pour ChatGPT, Claude et Gemini, **Conserver mes conversations** et **Ajouter ce que sait Hydor** (désactivés au départ), et **Nombre maximal de caractères insérés dans un message** (1 200 au départ).
- **Effacer les données de navigation** : cochez **Historique de navigation**, **Cookies et données de sites** (vous êtes déconnecté des sites), **Fichiers en cache** et **Conversations IA** (non cochés au départ), choisissez une période (**Dernière heure**, **Dernières 24 heures**, **7 derniers jours** ou **Depuis toujours**) et appuyez sur **Effacer les données**.
  - La période s’applique à l’historique (et à la liste des téléchargements conservée avec lui) et aux conversations IA (celles qui ont changé pendant cette période) : les cookies, les données de sites et les fichiers en cache sont toujours effacés pour toute la durée.
  - Effacer les cookies et les données de sites fait aussi oublier les sites sans la pastille « Remplir ce formulaire ».
  - Cela fait oublier les interrupteurs de [Vous avez déjà vu ça](/guide/web#youve-seen-this-before) et ce que vous avez marqué comme non utile ; effacer l’historique fait oublier ces marques et ces compteurs pour la même période.

### Bloquer les publicités et les traqueurs

Dans la version préliminaire de Tauri pour macOS, ouvrir votre propre navigateur démarre le bloqueur de publicités avec vos réglages enregistrés. Le bouclier fonctionne dans les onglets normaux et privés : utilisez-le pour autoriser les publicités sur un site, les bloquer à nouveau ou consulter les statistiques. L’autorisation s’applique au nom d’hôte, y compris pour les aperçus de développement qui utilisent un port.

Dans la version Tauri, les styles de masquage initiaux sont appliqués avant l’exécution des scripts de la page, y compris dans les pages intégrées.

Votre propre navigateur bloque les publicités et les traqueurs, comme le fait un bloqueur de publicités. Il arrête les requêtes vers les serveurs de publicité et de suivi, masque les emplacements vides qu’elles laissent et les encadrés signalés comme sponsorisés (également avec les règles avancées d’uBlock Origin, celles qui repèrent une publicité d’après ses mots ou sa forme), et fournit à une page des substituts inoffensifs aux scripts publicitaires qu’il bloque, de sorte qu’une page qui vérifie leur présence continue de fonctionner.

![Le bouclier de la barre d’adresse ouvert : publicités et traqueurs bloqués sur cette page, les hôtes, et Bloquer les publicités sur ce site](images/web-shield.webp)

Il exécute aussi les petites corrections de pages d’uBlock Origin dans chaque cadre de la page, avant les scripts de la page elle-même : c’est ce qui supprime les publicités vidéo de YouTube et désamorce de nombreux messages du type « désactivez votre bloqueur de publicités ». Il ne bloque rien dans les navigateurs des agents, et fonctionne dans les onglets privés. **Bloquer les publicités et les traqueurs** dans les [paramètres du navigateur](/guide/web#browser-settings) le désactive.

Ses listes sont celles décrites sous **Listes de filtres** dans ces paramètres.

- L’app les récupère auprès de leurs auteurs au premier démarrage de votre navigateur et récupère chacune de nouveau à son expiration : les correctifs rapides d’uBlock Origin, où se trouvent ses correctifs YouTube, environ toutes les 8 heures, et les autres tous les quelques jours ; **Mettre à jour maintenant** le fait aussitôt.
- Quand une liste ne peut pas être récupérée, le bloqueur garde celle qu’il a.
- Seules les requêtes pour les listes sortent, et rien sur vous ni sur les pages que vous visitez ne les accompagne.
- Les listes supplémentaires (**Listes pour les sites dans d’autres langues**, **Blocage renforcé** et **Masquer les nuisances**) sont à activer par vous dans les mêmes paramètres.

**Le bouclier.** Sur une page web, un bouclier dans la barre d’adresse indique combien de publicités et de traqueurs y ont été bloqués. Cliquez dessus pour voir :

- le total, réparti entre publicités et traqueurs, et les hôtes qui ont été bloqués, chacun marqué **Publicité** ou **Suivi** (googleads.g.doubleclick.net, par exemple) ;
- ce qui a été bloqué en tout sur ce site, depuis que le bloqueur a commencé à compter ;
- **Bloquer les publicités sur ce site**, un interrupteur. Désactivé, il autorise les publicités sur ce site et ses sous-domaines, et la page se recharge ; réactivé, il les bloque de nouveau et recharge la page. Utilisez-le quand un site remarque encore le bloqueur, ou que quelque chose y est cassé ;
- **Statistiques**, qui ouvre les [statistiques du bloqueur de publicités](/browser?panel=adblock), et **Paramètres**, qui ouvre la partie **Publicités** des [paramètres du navigateur](/guide/web#browser-settings).

Quand le bloqueur est désactivé, l’encadré du bouclier indique **Le bloqueur de publicités est désactivé**, avec **Activer**, qui l’active et recharge la page.

**Statistiques.** [Bloqueur de publicités](/browser?panel=adblock) (depuis **Statistiques** dans le bouclier, ou **Paramètres du navigateur** → **Publicités** → **Statistiques** → **Afficher**) affiche :

- **Bloqué**, **Publicités**, **Suivis** et **Données économisées** (une estimation, d’après la taille habituelle de ce qui a été bloqué), et depuis quand il compte ;
- un graphique des 30 derniers jours, **Les plus bloqués** (les hôtes) et **Sites avec le plus d’éléments bloqués** ;
- **Réinitialiser les statistiques**, qui les oublie et recommence à compter.

Elles restent sur cet ordinateur, dans les données propres à l’app de bureau, et les agents ne peuvent pas les lire. Un onglet privé compte dans les totaux mais ne laisse ni hôte ni site, et **Effacer les données de navigation** avec **Historique de navigation** coché fait aussi oublier les sites aux statistiques.

Quand le bloqueur est activé, vos extensions Chrome voient toujours les requêtes de la page, mais une extension qui bloque ou modifie les requêtes (un bloqueur de publicités à vous) ne les bloque pas ; désactivez le bloqueur pour lui donner la page.

**Masquer les bandeaux de cookies** (activé au départ, dans les paramètres du navigateur, et seulement quand le bloqueur est activé) masque aussi les avis de cookies que de nombreux sites affichent, avec la liste d’EasyList pour ceux-ci ajoutée aux listes ci-dessus. Il masque un avis sans y répondre à votre place, si bien qu’un site qui attend votre réponse peut retenir une partie de son contenu : autorisez les publicités sur ce site depuis son bouclier pour revoir son avis.

### Résultats de recherche épurés

Sur une page de résultats de Google, Bing, DuckDuckGo, Brave, Ecosia ou Startpage, votre navigateur peut écarter les sites que vous ne voulez jamais voir, placer en premier ceux auxquels vous faites confiance, et masquer le bloc d’IA ainsi que les résultats sponsorisés. Il fait ce que fait une extension comme uBlacklist, sans rien à installer, et cela ne fonctionne que dans le navigateur propre à l’app de bureau, pas dans les navigateurs des agents.

- **Ne jamais afficher ce site.** Faites un clic droit sur un résultat : **Ne jamais afficher ce site** ou **Afficher ce site en premier**.
  - Une note indique de quel site il s’agit (« example.com n’apparaîtra plus dans les résultats de recherche »), avec **Annuler**.
  - Les autres pages du site et ses sous-domaines suivent (`example.com` couvre `blog.example.com`) ; une entrée plus précise l’emporte, donc `docs.example.com` dans **Afficher ces sites en premier** passe avant `example.com` dans **Ne jamais afficher ces sites**.
  - Un site figure dans une seule liste au plus : l’ajouter à l’autre le déplace.
- **La pastille.** Une pastille dans la barre d’adresse indique **3 masqués** lorsqu’une page de résultats en masque. Appuyez dessus pour les voir estompés à leur place, puis appuyez de nouveau pour les masquer.
  - Elle se relâche en même temps que la page. C’est l’une des pastilles de la page, à la fin de la zone d’adresse, dont deux au plus s’affichent ; dans une fenêtre étroite, seul son nombre apparaît.
- **Afficher en premier** place un résultat de confiance au-dessus des autres parmi les résultats, uniquement lorsque ceux-ci se trouvent tous dans une même liste sur la page ; sinon, la page reste telle quelle. Rien n’est dessiné sur la page.
- **Les listes** se trouvent dans [Paramètres du navigateur → Résultats de recherche](/settings?s=browser&find=Browser%20settings). Chacune contient jusqu’à 5 000 sites.
  - **Importer** lit un site par ligne (`example.com`, `*.example.com`) ou un motif de correspondance uBlacklist tel que `*://*.example.com/*`, qu’il lit comme son site ; les lignes qui ne nomment qu’une partie d’un site sont écartées, et il en indique le nombre.
  - **Exporter** restitue une liste, un site par ligne.
- **Masquer les aperçus IA** demande à Google son filtre **Web** (`udm=14`) dans les recherches saisies dans la barre d’adresse, puisque l’aide de Google indique que son aperçu IA ne peut pas être désactivé et renvoie vers ce filtre.
  - Une recherche saisie sur la page elle-même, ainsi que les autres moteurs, masquent leurs blocs d’IA d’après la mise en page.
  - Le filtre Web affiche toujours les publicités, donc **Masquer les résultats sponsorisés** reste utile.
  - DuckDuckGo a un réglage de compte, Search Assist, que vous réglez sur **Jamais** dans les paramètres de DuckDuckGo : l’app ne le modifie pas.
- **Exclure les sites bloqués des recherches web des agents** retire les résultats de vos sites **Ne jamais afficher ces sites** une fois que le fournisseur de recherche a répondu, et lui en demande quelques-uns de plus pour compléter le nombre.
  - La liste n’est pas incluse dans la recherche, et un agent est informé uniquement du nombre de résultats exclus (« 3 résultats exclus à cause de sites que l’utilisateur a choisi d’écarter des recherches »), jamais des sites eux-mêmes ; les agents ne peuvent lire ni vos listes ni ce commutateur.
  - **Exclure les sites bloqués des suggestions de la barre d’adresse** fait de même pour les pages de votre historique (vos favoris et vos onglets ouverts s’affichent toujours).
- **Mises en page.** L’app sait où chaque moteur place ses résultats grâce à un petit fichier propre au moteur, fourni avec l’app et récupéré de nouveau de temps en temps depuis le dépôt public de l’app (la requête ne contient ni recherche ni rien de personnel).
  - **Peut-être obsolète** s’affiche à côté d’un moteur lorsque des pages qui auraient dû avoir des résultats en ont été trouvées sans, trois fois de suite ; les résultats s’affichent alors tels que le moteur les a envoyés, jamais à moitié masqués.
  - **Mettre à jour maintenant** demande aussitôt des mises en page plus récentes.
- **Onglets privés.** Vos listes s’appliquent dans un onglet privé comme les filtres du bloqueur de publicités, et rien n’est enregistré : les deux éléments du clic droit n’y figurent pas, donc un onglet privé n’ajoute jamais de site.
- **Ce qu’elle garde.** Les listes et les mises en page restent sur cet ordinateur, dans la base de données et le dossier de données propres à l’app, et n’utilisent aucun modèle.
  - Les onglets comptent combien de résultats comptait une page et combien chaque règle en a masqué (des nombres uniquement, ni adresse ni mots, conservés pour vos huit dernières visites) afin de savoir quand une mise en page est devenue obsolète ; **Effacer les données de navigation** avec **Historique de navigation** coché oublie ces comptes.
  - Les agents ne peuvent rien en lire.

**Exécuter les ajustements de site** dans les paramètres du navigateur désactive tout cela, ainsi que toutes les autres modifications que les pages d’un site reçoivent de l’app ; sur le cadenas d’un site, **Ajustements sur ce site** les désactive pour ce seul site tant qu’il en a.

### Modifier un site

Vous pouvez modifier l’apparence de n’importe quel site dans votre propre navigateur, avec vos propres mots : masquer les parties que vous ne voulez jamais voir, ou agrandir son texte. La modification est conservée pour ce site et réappliquée chaque fois que vous l’ouvrez. Elle fonctionne dans le navigateur propre à l’app de bureau, sur une page web dans l’un de vos onglets, pas dans les onglets privés ni dans les navigateurs des agents.

**Modifier ce site…** sur le [cadenas](/guide/web#the-padlock) du site ouvre une colonne à côté de la page.

1. Écrivez ce qui doit changer dans la zone de texte (« masquer les vidéos à côté de celle que je regarde », « agrandir le texte de l’article »).
2. Appuyez sur **Faire la modification** (ou sur **Entrée**). Le modèle d’appoint écrit la modification, qui est appliquée aussitôt à cet onglet. La colonne indique ce qu’elle fait, par exemple **Masque 2 parties :** avec chacune nommée, ou **Change le style de :**, et **Afficher le code** montre les règles.
3. **Garder** l’enregistre : elle s’applique à chaque page de ce site à partir de maintenant. **Annuler** la retire de la page et laisse vos mots dans la zone de texte, pour la formuler autrement. Tant que vous ne l’avez pas gardée, la modification ne touche que cet onglet : fermer la colonne ou quitter la page la retire.

Une modification peut seulement masquer des parties d’une page et en changer le style. Elle ne peut pas exécuter de script, appuyer sur un bouton, ajouter quoi que ce soit à la page, vous envoyer vers une autre page ni charger quoi que ce soit depuis le web. Une partie qui masquerait plus de 60 % de la page n’est pas appliquée, et la colonne le signale. Lorsque le modèle ne trouve rien qu’il puisse modifier, il en donne la raison.

**Choisir ce qu’il faut masquer** fonctionne sans modèle.

- Déplacez le pointeur sur la page et la partie située dessous est entourée ; cliquez dessus, ou appuyez sur **↑** et **↓** (**Élargir** et **Réduire** dans la colonne) pour prendre plus ou moins de la page, puis sur **Entrée** (**L’utiliser**).
- **Esc** ou le bouton droit de la souris (**Annuler**) laisse la page telle qu’elle était. Les clics n’atteignent jamais la page, donc choisir un lien ne l’ouvre pas.
- Lorsque la zone de texte est vide, la partie choisie est masquée aussitôt sur cet onglet, pour que vous puissiez la **Garder** ou l’**Annuler**. Lorsqu’elle contient des mots, la partie part avec eux vers le modèle quand vous appuyez sur **Faire la modification**.

**Ce qui est envoyé, et à quel modèle.** **Faire la modification** envoie vos mots et une carte de la page au modèle d’appoint de l’app ([Paramètres → Agents → Modèles → Modèle d’appoint](/settings?s=models&find=Helper%20model)), et la ligne sous le bouton le nomme.

- La carte indique comment la page est construite, en 6 Ko au plus environ : ses parties, les noms que le code du site leur donne, la part de l’écran que chacune couvre, et la forme de ses liens (comme `/shorts/:id`), avec les libellés de ses parties principales et de quelques boutons, et, lorsque vous avez choisi une partie, cette partie et ce qui la contient.
- Elle ne contient jamais le texte de la page, ce qui a été saisi dans une zone, ni la partie d’une adresse située après un ?. **Afficher ce qui est envoyé** le montre.
- Si rien sur la page ne correspond à ce que le modèle a écrit, on le sollicite une fois de plus, avec un modèle plus puissant lorsque le modèle d’appoint est sur Automatique : deux appels au plus par appui.
- Rien n’est envoyé tant que vous n’appuyez pas, et une modification gardée s’exécute sans aucun modèle.

**Vos ajustements.** Sur le cadenas d’un site, chaque modification que vous avez gardée pour lui a un commutateur, et un menu avec **Modifier les mots**, **La réécrire** et **Supprimer**. [Paramètres du navigateur → Ajustements de site](/settings?s=browser&find=Browser%20settings) les liste tous, chacun avec son commutateur et **Supprimer**.

- Les sites changent : lorsqu’une partie masquée par un ajustement a été trouvée sur au moins trois des huit dernières pages du site que vous avez ouvertes, et sur aucune des trois dernières, le cadenas la signale par **Ne correspond plus** (ce qui peut aussi signifier simplement que vos dernières pages n’avaient pas cette partie).
- **La réécrire** montre ce que fait l’ajustement tel qu’il est maintenant ; appuyez sur **La réécrire** à cet endroit pour envoyer la carte de la page telle qu’elle est aujourd’hui, avec vos premiers mots et les anciennes règles, et **Garder** place la nouvelle modification à la place de l’ancienne.

**Onglets privés.** Les modifications que vous avez gardées s’appliquent dans un onglet privé comme les filtres du bloqueur de publicités, mais **Modifier ce site…** n’y figure pas, aucune carte n’est établie et rien n’est compté.

**Ce qu’elle garde.** Vos ajustements (leurs mots, leurs règles et leurs sites) restent dans la base de données propre à l’app sur cet ordinateur. Vos onglets comptent combien de parties chaque règle a trouvées (des nombres uniquement, ni adresse ni texte), afin de savoir quand l’une ne correspond plus ; **Effacer les données de navigation** avec **Historique de navigation** coché oublie ces comptes, et vos ajustements restent. Les agents ne peuvent rien en lire ni en modifier.

### Le cadenas

Le cadenas au début de la barre d’adresse indique si la connexion au site est sécurisée (« Non sécurisé », avec un cadenas ouvert, pour une page http). Cliquez dessus pour voir le site, si sa connexion est sécurisée, et ce que vous avez autorisé ou bloqué pour lui (chaque élément avec **Oublier**, afin que la question soit reposée).

Les publicités et traceurs bloqués sur la page se trouvent dans le bouclier à droite de la barre d’adresse (voir [Bloquer les publicités et les traceurs](/guide/web#block-ads-and-trackers)). Sur une page web, il comporte aussi :

- Des pastilles concernant la page qui ne tenaient pas à côté de l’adresse (comme **Article** ou **Mots de passe**), chacune s’ouvrant comme à cet endroit.
- **Pages sombres sur ce site**, un commutateur qui s’affiche tant que les [pages sombres](/guide/web#dark-pages) sont activées : désactivez-le pour afficher ce site tel qu’il est.
- **Modifier ce site…**, pour masquer ou restyler des parties des pages du site avec vos propres mots (voir [Modifier un site](/guide/web#change-this-site)), et en dessous, chaque modification que vous avez gardée pour le site, avec son commutateur et son menu.
- **Ajustements sur ce site**, un commutateur qui s’affiche tant que **Exécuter les ajustements de site** est activé et que le site a des modifications qui lui sont propres (les vôtres ou, sur le site d’un moteur de recherche, celles des [résultats de recherche épurés](/guide/web#clean-search-results) tant qu’ils y masquent ou déplacent quelque chose) : désactivez-le pour afficher le site tel qu’il l’envoie.
- **Ne jamais mettre ce site en veille**, un commutateur qui s’affiche tant que [Mettre les onglets inutilisés en veille](/guide/web#sleeping-tabs) est activé.
- **Proposer « Remplir ce formulaire » sur ce site**, un commutateur qui s’affiche sur une page avec un long formulaire, et sur un site pour lequel vous l’avez désactivé (voir [Remplir ce formulaire](/guide/web#fill-this-form)).
- **Afficher les correspondances de mes éléments sur ce site**, un commutateur qui s’affiche tant que [Vous avez déjà vu ceci](/guide/web#youve-seen-this-before) est activé.
- Sur ChatGPT, Claude et Gemini, les deux commutateurs du site, **Conserver mes conversations** et **Ajouter ce que sait Hydor** (voir [Sites de chat IA](/guide/web#ai-chat-sites)).
- **Se souvenir ici de ce que disent les pages**, un commutateur qui s’affiche sur un site web qui n’est pas dans un onglet privé tant que [Se souvenir de ce que disent les pages](/guide/web#remember-what-pages-say) est activé.
  - Un site figurant dans la liste des types jamais mémorisés (messagerie, banque…) l’a désactivé, avec une ligne qui l’indique, jusqu’à ce que vous l’activiez ; les adresses locales et les sites de chat IA, qui ne sont jamais mémorisés, ne l’ont pas.
- **Cookies et données de sites**, avec **Supprimer**. Une confirmation est demandée d’abord (« Supprimer les cookies et les données de site de example.com ? Vous en serez déconnecté. »).
  - Appuyer sur **Supprimer** retire les cookies et les données de site stockées de ce site, ainsi que de ses sous-domaines (pour `mail.example.com`, ceux de example.com), des connexions propres à cet onglet (celles d’un onglet privé lui sont propres), et recharge la page. Une note indique ce qui a été supprimé.
  - Les sites hébergés sous un suffixe commun restent séparés : supprimer les données de `alice.github.io` ne touche pas celles de `bob.github.io`. La suppression est indisponible pour un suffixe public lui-même, comme `github.io` ou `co.uk`.
  - Dans la version candidate Tauri, cette action utilise le navigateur personnel supervisé. Elle supprime les cookies du site, sous-domaines compris, et les données enregistrées pour l’origine de cette page et les origines HTTP/HTTPS standard de l’hôte et du site ; elle ne recense pas tous les autres sous-domaines stockés. La navigation normale et privée reste séparée. Une page modifiée ou contrôlée par un agent est refusée. Annuler conserve les données ; les mots de passe enregistrés et les services connectés ne sont pas supprimés.
  - Les fichiers en cache restent : **Effacer les données de navigation** dans les paramètres du navigateur les efface, ainsi que tout ce qui concerne tous les sites.

### Téléchargements

Un fichier téléchargé par une page est enregistré dans le dossier Téléchargements de l’ordinateur où l’app s’exécute, et figure sous **Menu** (⋯) → **Téléchargements** avec la mention « Téléchargement en cours… », « Terminé » ou « Échec », accompagné de son chemin.

- Un téléchargement depuis un onglet privé est enregistré de la même façon et s’affiche ici, mais il n’est pas ajouté à la liste que trouve la zone de recherche (Ctrl+K).
- Cliquez sur un fichier terminé pour le voir dans son dossier : l’app de bureau ouvre le gestionnaire de fichiers du système avec le fichier sélectionné (**Afficher dans le Finder**, **Afficher dans l’Explorateur de fichiers** ou **Afficher dans le dossier** ; voir [Travailler avec des fichiers et des dossiers](/guide/files-git#work-with-files-and-folders)).
- Pour télécharger d’un coup de nombreux fichiers d’une page, voir [Tout télécharger](/guide/web#download-everything).

### Tout télécharger

Téléchargez en une seule fois de nombreux fichiers de la page où vous vous trouvez : PDF, images, vidéos, sons, archives, documents et tous les autres. Faites un clic droit sur la page → **Tout télécharger…** (proposé quand la page contient au moins deux fichiers), ou **Menu** (⋯) → **Téléchargements** → **Télécharger depuis cette page…**. Un panneau s’ouvre dans la colonne à côté de la page ; [/browser?panel=grab](/browser?panel=grab) l’ouvre pour l’onglet au premier plan. Uniquement dans votre propre navigateur (l’app de bureau), et pas dans un onglet privé.

**Ce qui est listé.** Ce que la page contient à cet instant : les fichiers vers lesquels elle pointe, les images qu’elle affiche (et la plus grande version qu’elle propose de chacune), les images qu’elle n’a pas encore chargées, les vidéos, les sons et les PDF affichés dans la page.

- Chaque élément a son nom, son type, sa taille, la largeur et la hauteur pour une image, un petit aperçu pour les images, et son site lorsqu’il s’agit d’un autre site. Les tailles s’affichent à mesure que les sites répondent ; la demande ne porte que sur les 64 premiers Ko d’un fichier au maximum.
- Les liens vers d’autres pages ne sont jamais suivis, et les images définies comme arrière-plan, les dessins que la page produit elle-même et les vidéos de nombreux lecteurs vidéo ne sont pas listés.
- Sur une page qui en charge davantage au fil du défilement, faites d’abord défiler la page, puis appuyez sur **Analyser à nouveau** (les flèches en haut). Une liste contient jusqu’à 2 000 fichiers.

Les **Filtres** réduisent la liste :

- Les types en haut (**PDF**, **Images**, **Vidéos**, **Sons**, **Archives**, **Documents**, et chaque autre extension, comme .csv) : appuyez sur l’un pour l’exclure, et appuyez à nouveau pour le réintégrer.
- **Taille**, **Minimum** et **Maximum** : saisissez une taille comme 500 Ko, 2,5 Mo ou 1 Go (un nombre seul est compté en mégaoctets).
- **Largeur de l’image** et **Hauteur de l’image**, **Minimum** et **Maximum**, en pixels. Ils s’appliquent uniquement aux images.
- **Mots dans le nom** : chaque mot doit figurer dans le nom du fichier.
- **Ce site uniquement** exclut les fichiers provenant d’autres sites.
- **Inclure les tailles inconnues** : tant qu’un filtre de taille est défini, un fichier dont la taille (ou la taille d’image) est inconnue est exclu, et le nombre à côté indique combien ; activez cette option pour les conserver.

Les filtres sont mémorisés pour chaque site (les 500 utilisés en dernier). **Effacer les filtres** affiche à nouveau tout.

**Choisir et télécharger.**

1. Chaque fichier a une case : décochez-en une pour exclure le fichier, ou utilisez la case au-dessus de la liste pour cocher ou décocher tous les fichiers listés. Les fichiers de programme et les installateurs (.exe, .msi, .dmg, .apk, .sh, .bat, .jar et similaires) sont décochés au départ.
2. Le bas du panneau indique combien de fichiers correspondent et leur taille totale. **Enregistrer dans** choisit leur destination : le **Dossier Téléchargements**, ou un projet (ou un dossier à l’intérieur) dont le dossier se trouve sur cet ordinateur.
3. Appuyez sur **Télécharger** (le bouton indique le nombre de fichiers et leur taille). Au-delà de 5 Go au total, une confirmation vous est demandée au préalable.

**Le poste** obtient une ligne en haut de **Téléchargements**, qui indique combien de fichiers sont terminés, par exemple « 37 sur 148 · 210 Mo », avec **Pause**, **Reprendre**, **Arrêter** et, dès qu’un fichier est enregistré, **Afficher dans le dossier** (**Afficher dans le Finder** sur un Mac).

- Il se poursuit panneau fermé et pendant que vous naviguez.
- Il télécharge trois fichiers à la fois, deux au maximum depuis un même site, et laisse tranquille un site qui demande d’attendre, aussi longtemps qu’il le demande.
- Si l’app est fermée, le poste est **En pause** à sa réouverture : appuyez sur **Reprendre**. Un fichier reprend là où il s’était arrêté quand son site le permet ; sinon, il recommence, et la ligne l’indique. Un poste se met aussi en pause quand le disque est plein ou que son dossier a disparu.

**Rien n’est enregistré deux fois.** Une adresse n’est téléchargée qu’une fois ; deux fichiers au contenu identique ne sont conservés qu’une fois (la ligne indique combien de copies ont été écartées) ; et les fichiers qu’un poste précédent a enregistrés dans le même dossier sont ignorés. Aucun de vos fichiers n’est écrasé (un nom déjà pris reçoit un numéro).

Rien n’est ouvert à votre place, et si un site envoie un programme à la place d’un autre type de fichier, rien n’est enregistré. Le bouton **×** retire un poste terminé de la liste ; ses fichiers restent.

**Ce qui reste privé.** Les requêtes vont uniquement aux sites où se trouvent les fichiers, avec vos connexions à ces sites, comme le font celles de votre navigateur. Rien n’est envoyé à un modèle, et les agents ne voient jamais ces listes ni ces postes. Un poste terminé figure parmi les résultats de la zone de recherche (Ctrl+K) sous la forme d’un seul téléchargement, par exemple « 148 fichiers depuis example.com » ; **Effacer les données de navigation** avec l’historique coché l’oublie, ainsi que les filtres mémorisés, et les fichiers restent.

### Quand un site demande une autorisation

Quand une page de votre propre navigateur demande à utiliser votre caméra, votre microphone, votre position, les notifications, votre presse-papiers ou autre, une barre au-dessus de la page l’indique (« example.com souhaite utiliser votre caméra ») avec **Ne pas autoriser** et **Autoriser**.

- Votre réponse est mémorisée pour ce site, qui ne la demande donc qu’une fois ; pour voir ce que vous avez autorisé ou bloqué, ou pour qu’on vous le redemande, ouvrez le cadenas, ou **Menu** (⋯) → **Autorisations des sites**, puis appuyez sur **Oublier** à côté d’une réponse.
- Les navigateurs des agents refusent eux-mêmes toutes ces demandes, sauf pour remplir l’écran et pour copier dans votre presse-papiers.
- Dans un onglet privé, la barre demande à chaque fois : votre réponse est oubliée à la fermeture de l’onglet, et une autorisation donnée dans un onglet normal n’est pas reprise (un site que vous avez bloqué reste bloqué).
- La question d’une fenêtre contextuelle de page (une alerte, une question oui/non ou une saisie de texte) s’affiche au-dessus de la page, comme dans le navigateur de l’agent (voir [Répondre aux questions contextuelles d’une page](/guide/web#answer-a-pages-pop-up-questions)).

### Une seule question à la fois au-dessus de la page

La page **Navigateur** pose ses questions dans une barre au-dessus de la page, et jamais deux à la fois. Dans cet ordre :

1. La demande d’autorisation d’un site.
2. **Enregistrer le mot de passe ?** (voir [Mots de passe et passkeys](/guide/web#passwords-and-passkeys)).
3. La proposition d’enregistrer une clé de récupération pour le coffre.
4. La proposition de faire de Hydor votre navigateur par défaut.
5. La proposition d’importer vos favoris et votre historique.

Ce qui n’est pas encore affiché attend son tour et revient quand la barre précédente a reçu une réponse. Aucune barre n’apparaît pendant que vous regardez le navigateur d’un agent (voir [Regarder le navigateur en direct](/guide/web#watch-the-browser-live)) ni tant que la visite de bienvenue est ouverte.

### Définir Hydor comme navigateur par défaut

Dès que Hydor est votre navigateur par défaut, un lien sur lequel vous cliquez dans un e-mail, une conversation ou n’importe quelle autre app ramène la fenêtre de Hydor au premier plan, avec la page dans un nouvel onglet de la page **Navigateur**.

Dans **Hydor Tauri** sur un Mac, **Définir par défaut** demande à macOS de choisir cette copie de l’app. Confirmez votre choix dans la boîte de dialogue du système.

Les liens acceptés s’ouvrent un par un, dans leur ordre d’arrivée. Si une page ne peut pas s’ouvrir, les liens restants ne sont pas abandonnés.

- Ce n’est jamais un onglet privé, et seuls les adresses web (http et https) et vos propres fichiers .html s’ouvrent depuis l’extérieur : les autres types de liens, comme `javascript:` ou `data:`, sont ignorés.
- Cela fonctionne quand Hydor est en cours d’exécution, réduit dans la barre de menus ou la zone de notification, et quand il n’est pas lancé (le lien le démarre).
- Les liens des pages propres à Hydor qui pointent hors de l’app s’ouvrent de la même façon, si bien que rien ne fait l’aller-retour par le système.
- Une page ouverte depuis un fichier de votre ordinateur ne peut pas utiliser son propre code pour lire vos autres fichiers, comme dans Chrome : les images, les styles et les scripts qu’elle nomme se chargent quand même.

Il y a trois endroits pour le définir par défaut, tous dans l’app de bureau sur cet ordinateur :

- **Une barre au-dessus de la page.** Après que vous avez utilisé la page Navigateur sur trois jours différents au cours des 30 derniers, et tant qu’un autre navigateur est votre navigateur par défaut, une barre demande « Définir Hydor comme navigateur par défaut ? » avec **Définir par défaut**, **Pas maintenant** et **Ne plus demander**.
  - Elle s’affiche une fois par visite au maximum, et la fois suivante pas avant trois semaines (elle ne demande que trois fois au total ; **Pas maintenant** et ignorer la barre comptent de la même façon).
  - **Ne plus demander** y met fin définitivement. La barre disparaît d’elle-même dès que Hydor est le navigateur par défaut.
- **La visite de bienvenue**, à l’étape qui suit **Importer vos favoris et votre historique ?**, avec **Définir par défaut** et **Passer**. **Passer** à cet endroit ne déclenche pas les trois semaines : la barre au-dessus de la page tient son propre compte.
- **Une ligne dans les paramètres** : [Paramètres → Navigateur → Votre propre navigation → Navigateur par défaut](/settings?s=browser&find=Default%20browser) indique **Hydor est votre navigateur par défaut** ou **Un autre navigateur est votre navigateur par défaut**, avec **Définir par défaut**.

Ce que fait **Définir par défaut** dépend du système, car aucun ne laisse une app choisir à votre place sans que vous le sachiez :

- **Sur un Mac**, macOS vous le demande dans sa propre boîte de dialogue (il peut le demander pour http et pour https). Hydor relit la réponse.
- **Sous Windows**, aucun programme ne peut se définir lui-même comme navigateur par défaut ; **Définir par défaut** ouvre donc la page **Applications par défaut** de Windows à l’entrée de Hydor, et vous y appuyez sur **Définir par défaut**.
  - Hydor relit la réponse quand vous revenez à sa fenêtre ; tant que Windows ne l’a pas confirmée, la proposition reste et n’est pas comptée comme une réponse.
  - Sous Windows 10 et les premières versions de Windows 11, la page liste toutes les apps à la place : choisissez-y Hydor.
- **Sous Linux**, Hydor exécute `xdg-settings set default-web-browser hydor.desktop` et relit le réglage.
  - Le `.deb` contient déjà l’entrée ; un AppImage n’est pas installé, donc Hydor en écrit d’abord une, `hydor.desktop` dans `~/.local/share/applications`, qui lance l’AppImage que vous avez exécuté.
  - Une copie qui n’est ni l’un ni l’autre (un dossier décompressé) n’a rien à choisir, et le bouton l’indique.

Tant que Hydor est votre navigateur par défaut, **Ouvrir le lien dans votre navigateur par défaut** disparaît du menu du clic droit sur un lien (il ne ferait que ramener le lien ici), et **Ouvrir dans le Navigateur**, qui ouvre l’adresse propre de Hydor, quitte le menu de la zone de notification et le menu **Aide**. Pour utiliser à nouveau un autre navigateur, choisissez-le dans les paramètres du système ; Hydor s’en aperçoit quand sa fenêtre revient au premier plan.

Rien ne quitte votre ordinateur pour tout cela, et aucun modèle n’est appelé. Un lien qu’une autre app transmet à Hydor est une page que vous avez choisi d’ouvrir.

### Mots de passe et clés d’accès

Dans la version préliminaire Tauri, la pastille des mots de passe remplit une connexion enregistrée ou propose un mot de passe robuste pour une inscription. Après une connexion réussie, la barre propose **Afficher**, **Enregistrer**, **Pas maintenant** et **Jamais pour ce site**. Rien n’est enregistré automatiquement. Les questions sans réponse restent seulement en mémoire pendant 30 minutes au maximum et disparaissent à la fermeture de l’onglet ou lorsqu’un agent prend le contrôle. Les clés d’accès ne sont pas disponibles sans fenêtre de navigateur séparée. Les paramètres affichent la disponibilité des clés d’accès signalée par le navigateur ; pendant le chargement de la réponse, ils affichent **Vérification…**.

Activez **Afficher une fenêtre** dans [**Paramètres → Navigateur**](/settings?s=browser&find=Show%20a%20window) avant d’ouvrir votre navigateur personnel. S’il fonctionne déjà, appliquez ce choix au prochain redémarrage de l’app lorsqu’aucune tâche n’est en cours. Les sessions existantes continuent lorsque vous enregistrez l’option. Terminez la connexion par clé d’accès dans cette fenêtre ; le navigateur choisi détermine les méthodes disponibles. Les paramètres indiquent leur disponibilité uniquement si votre navigateur personnel complet est ouvert et que vous avez le contrôle. Hydor ne lit ni ne conserve ces clés d’accès.

Les champs de mot de passe sont vérifiés à nouveau après l’affichage ou le redimensionnement de la page ou d’un cadre intégré.

Hydor enregistre dans votre propre navigateur les mots de passe avec lesquels vous vous connectez, les remplit à nouveau et importe ceux qu’un autre navigateur ou gestionnaire de mots de passe a exportés. Tout se passe dans l’app de bureau, sur cet ordinateur ; un onglet privé n’enregistre et ne remplit rien.

- **Enregistrement.** Lorsque vous vous connectez à un site et que la page suivante n’a pas de champ de mot de passe (la connexion a abouti), une barre au-dessus de la page demande **Enregistrer le mot de passe pour name@mail.com sur shop.example ?**, avec **Afficher** (le mot de passe, jusqu’à ce que vous appuyiez de nouveau), **Jamais pour ce site**, **Pas maintenant** et **Enregistrer**.
  - Une connexion qui n’a pas abouti (le formulaire revient) ne demande rien.
  - Lorsque le mot de passe utilisé diffère de celui qui est enregistré, la barre demande **Mettre à jour le mot de passe pour … ?** à la place.
  - Un site pour lequel vous avez répondu **Jamais pour ce site** figure à la fin du panneau, sous **Jamais proposé pour** : appuyez sur **×** à côté pour qu’on vous le propose de nouveau.
  - Une connexion qui demande le nom d’utilisateur et le mot de passe sur deux pages est enregistrée comme une seule. Celle que la barre a manquée, vous l’ajoutez à la main dans le panneau.
- **Remplissage.** Sur une page avec un champ de mot de passe et une connexion enregistrée pour ce site, une pastille **Mots de passe** avec une clé s’affiche dans la barre d’adresse (lorsque deux autres pastilles concernant la page prennent la place, elle figure plutôt sous le [cadenas](/guide/web#the-padlock)).
  - Cliquez dessus et choisissez la connexion : le nom d’utilisateur et le mot de passe sont remplis, et c’est le bouton propre à la page qui les envoie (Hydor ne soumet jamais un formulaire).
  - Une connexion ne se remplit que sur le site pour lequel elle a été enregistrée, exactement (pas sur un autre site qui affiche un formulaire pour lui ; sur cet ordinateur, seulement sur le même port, de sorte que deux apps que vous exécutez ici n’en partagent jamais une), uniquement en https ou sur cet ordinateur, et dans un cadre seulement lorsque ce cadre appartient à ce site.
- **Un mot de passe robuste.** Sur un formulaire d’inscription, la pastille **Mots de passe** propose aussi **Suggérer un mot de passe robuste** : 20 caractères aléatoires (lettres, chiffres et quelques symboles, dans la limite de la longueur et des caractères que le champ accepte), remplis dans le champ du mot de passe et dans son champ de confirmation. Lorsque vous vous inscrivez, la barre propose de l’enregistrer.
- **Le panneau Mots de passe** : **Menu** (⋯) → **Mots de passe**, ou [Mots de passe](/browser?panel=passwords).
  - Recherchez, puis cliquez sur une connexion pour voir son nom d’utilisateur et son mot de passe (**Afficher le mot de passe** et **Copier le mot de passe** : un mot de passe copié quitte le presse-papiers au bout de 30 secondes), sa note, **Modifier**, **Supprimer** et **Les agents peuvent l’utiliser**.
  - **+** (**Ajouter un mot de passe**) en ajoute un à la main, avec un bouton en étincelles pour un mot de passe robuste. Une connexion repérée dans des fuites de données est marquée **Compromis**.
- **Rechercher des fuites de données** compare chaque mot de passe à la liste de [Have I Been Pwned](https://haveibeenpwned.com/Passwords) des mots de passe vus dans des fuites de données. Seuls les cinq premiers caractères de l’empreinte de chaque mot de passe quittent votre ordinateur, jamais le mot de passe, et la réponse est complétée pour que sa taille ne révèle rien non plus ; le reste est comparé ici. La vérification ne s’exécute que lorsque vous appuyez dessus.
- **Importer…** ouvre un sélecteur de fichier pour le fichier de mots de passe que vous avez exporté depuis Chrome, Edge, Firefox, Safari, Bitwarden ou 1Password (un fichier CSV).
  - Il indique d’abord ce qu’il a trouvé (nouveaux, déjà enregistrés, ignorés, et lignes avec un code à usage unique, qui ne sont pas importées), puis **Importer**. Un fichier d’export est en texte brut que tout le monde peut lire ; l’app propose donc ensuite **Mettre le fichier à la corbeille**.
  - Hydor conserve une copie privée en mémoire pendant 15 minutes au maximum. L’aperçu et l’importation utilisent cette même copie, même si vous modifiez le fichier exporté. Chaque copie est limitée à 20 Mo ; huit copies peuvent attendre, pour un total de 40 Mo. Choisissez de nouveau le fichier après expiration ou après un redémarrage du serveur.
- **Les agents peuvent l’utiliser** (désactivé au départ, pour chaque connexion) permet aux agents de se connecter à ce site avec elle : cela ajoute deux clés au [coffre](/guide/connections#keep-keys-in-the-vault), nommées par exemple `LOGIN_SHOP_EXAMPLE_USERNAME` et `LOGIN_SHOP_EXAMPLE_PASSWORD`, que les agents ne peuvent saisir que sur ce site, par leur nom, sans jamais les voir. Désactiver l’option les supprime, et un nouveau mot de passe les modifie.

Vos mots de passe sont conservés dans la base de données du coffre, chiffrés avec la clé du coffre, chaque valeur étant liée à sa propre connexion. Aucune route de l’app n’envoie jamais un mot de passe : ils circulent uniquement entre l’app de bureau et son serveur sur cet ordinateur, et vers la page lorsque vous appuyez sur **Afficher**, **Copier**, sur une connexion dans la liste de la pastille **Mots de passe** ou sur **Enregistrer**.

Les agents ne voient jamais vos mots de passe, vos noms d’utilisateur ni le panneau, sauf une connexion dont l’option **Les agents peuvent l’utiliser** est activée, et alors seulement par son nom. L’endroit où la clé du coffre est conservée, et la façon d’enregistrer une clé de récupération, sont décrits dans [Où la clé du coffre est conservée](/guide/connections#where-the-vaults-key-is-kept).

[Paramètres → Navigateur → Mots de passe](/settings?s=browser&find=Passwords) propose **Proposer d’enregistrer les mots de passe** (la barre), **Proposer un mot de passe robuste** (la suggestion de la pastille **Mots de passe** sur les formulaires d’inscription), **Clés d’accès**, l’interrupteur de la clé du coffre et la clé de récupération.

Les limites suivantes concernent le navigateur Electron intégré. Dans la fenêtre séparée de Tauri, le navigateur choisi gère ses propres méthodes de connexion.

Les **clés d’accès** fonctionnent comme Chromium les propose : un site qui vous connecte avec une clé d’accès peut utiliser une clé de sécurité (USB ou NFC) sur tous les ordinateurs, et Windows Hello sous Windows. Sur un Mac, Touch ID est désactivé : Apple n’autorise une app à l’utiliser que si Apple l’a signée avec un groupe de trousseau, et cet exemplaire de Hydor est signé par lui-même.

Les clés d’accès conservées sur votre téléphone, dans le Trousseau iCloud ou dans un autre gestionnaire de mots de passe ne sont pas accessibles ici, et Hydor ne conserve aucune clé d’accès qui lui soit propre.

## Favoris

Les sites de la barre de favoris sont épinglés en haut de la colonne d’onglets dès que vous avez un favori dessus (sur un téléphone, il n’y a pas de colonne d’onglets ; vos favoris sont dans le menu).

- Cliquez sur l’un d’eux pour l’ouvrir dans l’onglet actif ; Ctrl+clic (⌘+clic sur un Mac) ou un clic central l’ouvre dans un nouvel onglet.
- Un dossier ouvre la liste de son contenu, et dix vignettes au maximum s’affichent (une vignette **…** liste le reste).
- Faites un clic droit sur une vignette pour **Ouvrir**, **Ouvrir dans un nouvel onglet**, **Modifier** (**Renommer** pour un dossier) et **Supprimer**.

Pour les voir tous, appuyez sur **Menu** (⋯) → **Favoris**, ou allez sur [Favoris](/browser?panel=bookmarks). Le panneau comporte deux emplacements, **Barre de favoris** et **Autres favoris**, et les dossiers qu’ils contiennent s’ouvrent et se ferment ; chacun reste tel que vous l’avez laissé la prochaine fois que vous ouvrez le panneau.

![Le panneau Favoris : la zone de recherche, Nouveau dossier, Organiser avec l’IA, et les dossiers de la barre et des Autres favoris](images/web-bookmarks.webp)

- **Rechercher dans vos favoris** (la zone en haut) trouve un favori d’après ses mots (voir [Rechercher dans vos favoris](/guide/web#search-your-bookmarks)).
- **Nouveau dossier** (en haut) ajoute un dossier à la barre et en demande le nom.
- **Organiser avec l’IA** (le bouton en étincelles en haut, à côté de **Nouveau dossier**) classe vos favoris dans des dossiers par thème (voir [Organiser avec l’IA](/guide/web#organize-with-ai)).
- Pointez une ligne pour **Monter**, **Descendre**, **Modifier** (**Renommer** pour un dossier) et **Supprimer**.
  - Vous pouvez aussi faire glisser une ligne : sur le milieu d’un dossier pour la placer dedans, ou entre deux lignes pour la placer là. Un dossier ne peut pas être placé dans lui-même.
  - La suppression d’un dossier demande d’abord confirmation, et supprime ce qu’il contient.
- L’adresse d’un favori commence par http://, https://, file:// ou chrome-extension://. Vous pouvez en garder jusqu’à 20 000.

### Rechercher dans vos favoris

En haut du panneau, la zone **Rechercher dans vos favoris** trouve les favoris d’après chaque mot que vous saisissez, dans leurs noms et leurs adresses (les majuscules et les accents n’ont pas d’importance), et les dossiers d’après leurs noms. Tant que la zone contient des mots, le panneau affiche **Dossiers** (jusqu’à 20) et **Favoris** (jusqu’à 200) à la place des dossiers, et chaque favori indique son site et son emplacement, par exemple « Barre de favoris › Importé de Chrome › Recherche ».

- Cliquez sur un dossier pour le voir parmi vos dossiers : la recherche s’efface et le dossier s’ouvre.
- Cliquez sur un favori pour l’ouvrir ; Ctrl+clic (⌘+clic sur un Mac) l’ouvre dans un nouvel onglet.
- Pointez un favori pour **Afficher dans le dossier**, **Modifier** et **Supprimer**.
- **Entrée** ouvre le premier favori trouvé, et **Esc** efface la recherche.

### Organiser avec l’IA

Avec de nombreux favoris, le bouton en étincelles **Organiser avec l’IA** en haut du panneau, à côté de **Nouveau dossier**, les classe dans des dossiers par thème. Vous pouvez aussi chercher « Organiser les favoris avec l’IA » dans la zone de recherche (Ctrl+K), ou aller sur [Organiser avec l’IA](/browser?panel=bookmarks&organize=1). Cela ouvre **Organiser vos favoris avec l’IA**, où vous choisissez la méthode :

- **Garder mes dossiers** (choisi au départ) : vos dossiers, et les favoris qu’ils contiennent, restent tels quels. Les favoris en vrac vont dans le dossier qui convient : l’un des vôtres ou un nouveau.
  - En vrac signifie dans **Autres favoris** lui-même, ou dans un dossier qui ne fait que rassembler des favoris, comme « Importé de Chrome » après un import, et les dossiers « Autres favoris » ou « Favoris sur mobile » qu’il contient (le modèle d’appoint les distingue de vos propres dossiers, dans n’importe quelle langue).
  - Un dossier collecteur que le classement vide est retiré (un dossier déjà vide reste) ; aucun autre dossier n’est retiré, renommé ni déplacé.
  - Les nouveaux dossiers vont à la fin de **Autres favoris**, ou dans l’un de vos dossiers.
- **Recommencer** : chaque favori va dans de nouveaux dossiers par thème, dans **Autres favoris**, et vos anciens dossiers sont retirés. Les nouveaux dossiers viennent en premier dans **Autres favoris**, par nom, avec au plus un niveau de sous-dossiers ; un dossier qui contient encore un favori que le modèle n’a pas pu placer reste.

Dans les deux cas, les sites épinglés sur votre barre de favoris (les liens propres à la barre) restent où ils sont.

**Ce qui est envoyé, et à quel modèle.** Uniquement lorsque vous appuyez sur **Organiser**, les titres et les adresses de vos favoris (sans ce qui suit un **?** ou un **#**) et les noms de vos dossiers sont envoyés au modèle d’appoint de l’app, celui qui écrit les titres de session et les notes de mémoire ([Paramètres → Agents → Modèles → Modèle d’appoint](/settings?s=models&find=Helper%20model)).

- En Automatique, il s’agit de Claude Haiku via Claude Code, sinon de Codex, dans la mesure où vous y êtes connecté, sinon de l’un de vos modèles Custom ; un modèle à vous sur cet ordinateur les garde ici.
- Rien n’est envoyé à un autre moment. Si le titre d’un favori est privé, n’appuyez pas dessus (ou placez un modèle sur cet ordinateur comme modèle d’appoint).

Cela se fait en deux étapes : il détermine d’abord les dossiers, puis y classe les favoris, 150 à la fois ; quelques centaines de favoris prennent une minute ou deux.

- Pendant le travail, le haut du panneau indique « Détermination des dossiers… », puis « Classement de vos favoris… 150 sur 412 » avec une barre, et **Arrêter**, qui ne modifie rien.
- Lorsque c’est terminé, il indique ce qu’il a fait, par exemple « 412 favoris classés dans 14 nouveaux dossiers. 3 dossiers vides retirés. », et les dossiers s’affichent fermés pour que les nouveaux se lisent d’un coup d’œil.
- **Annuler** remet chaque favori comme il était, tant que vous n’avez pas modifié vos favoris depuis ; la croix ferme la note.
- En cas d’échec, rien n’est modifié, et **Réessayer** le relance.

Les agents ne peuvent pas organiser vos favoris à votre place : votre navigation vous appartient à vous seul. Demandez-le à l’un d’eux, et il vous dit où se trouve le bouton.

### Importer des favoris

Sous **Importer** dans le panneau, l’app liste les navigateurs de cet ordinateur qui ont des favoris, chacun avec leur nombre : Chrome (et Chrome Beta), Chromium, Edge, Brave, Vivaldi, Opera, Firefox, et, sur Mac uniquement, Arc et Safari. Un navigateur avec plusieurs profils est listé une fois pour chacun, avec le nom du profil.

Appuyez sur **Importer** pour l’un d’eux et ses favoris arrivent dans un nouveau dossier à la fin de la barre de favoris, appelé « Importé de Chrome » (« Importé de Chrome (Work) » lorsque le navigateur a plusieurs profils).

- Il conserve les dossiers propres au navigateur : d’abord ce qui se trouvait sur sa barre de favoris, puis ses autres favoris, ceux du mobile et le menu de Firefox, sous forme de dossiers nommés comme ce navigateur les nomme.
- Les liens qui ne sont pas des pages web, comme ceux en javascript:, et les dossiers vides sont laissés de côté.
- Firefox peut rester ouvert.
- Dans l’app de bureau, la visite de bienvenue le propose aussi, sur une page à part, **Importer vos favoris et votre historique ?**, lorsque Hydor trouve d’autres navigateurs sur cet ordinateur (voir [Faire la visite](/guide/app#take-the-tour)).

La première fois que vous ouvrez la page Navigateur, lorsque Hydor trouve d’autres navigateurs sur cet ordinateur et que l’import ne vous a pas encore été proposé (la page de la visite compte), une barre au-dessus de la page demande « Importer vos favoris et votre historique depuis Google Chrome et Firefox ? », en nommant les navigateurs trouvés.

- **Non merci** la ferme, et **Importer…** ouvre le panneau **Importer les favoris et l’historique** ([Importer les favoris et l’historique](/browser?panel=import)).
- La barre ne s’affiche que pour cette seule visite ; le panneau est disponible à tout moment à cette adresse, et la zone de recherche (Ctrl+K) le trouve. Les panneaux **Favoris** et **Historique** ont aussi **Importer** en bas.
- Le panneau contient une note, « Les favoris arrivent dans un nouveau dossier à la fin de la barre de favoris, et l’historique s’ajoute au vôtre. Tout reste sur cet ordinateur. », puis les interrupteurs **Favoris** et **Historique** (tous deux activés) et une ligne pour chaque navigateur (et profil) avec le nombre de favoris et de pages d’historique, et **Importer**, qui importe ce qui est activé, comme le fait la page de la visite.
- **Importé** s’affiche à côté de ce qui est arrivé, aux deux endroits. Si aucun navigateur n’est trouvé, il indique « Aucun autre navigateur n’a été trouvé sur cet ordinateur. »

Safari conserve ses favoris à un endroit que macOS protège.

- Tant que vous ne l’avez pas autorisé, sa ligne indique « Hydor n’est peut-être pas autorisé à lire les favoris de Safari : autorisez-le dans Réglages Système → Confidentialité et sécurité → Accès complet au disque ».
- Sa ligne affiche **Ouvrir les Réglages Système** à la place de **Importer** : cela ouvre Réglages Système → Confidentialité et sécurité → Accès complet au disque, où vous activez Hydor (ajoutez-le avec **+** s’il n’est pas listé).
- Lorsque vous revenez dans Hydor, il vérifie de nouveau, et le nombre de favoris de Safari et **Importer** s’affichent.
- S’il ne peut toujours pas lire Safari, la ligne ajoute « Autorisé ? macOS peut demander de rouvrir Hydor d’abord : quittez Hydor et rouvrez-le. »

Pour importer un fichier à la place, appuyez sur **Depuis un fichier** et choisissez un fichier de favoris exporté depuis n’importe quel navigateur (un fichier .html, jusqu’à 20 Mo). Il arrive dans un dossier appelé « Favoris importés ».

### Exporter vos favoris

**Exporter**, sous **Importer**, enregistre tous vos favoris sous `bookmarks.html`, que Chrome, Firefox et Safari peuvent importer.

## Extensions Chrome

Dans la version candidate de Tauri, **Hydor browser filters** est le composant fixe géré par Hydor. Il démarre avec le navigateur de l’app et conserve les pages auxiliaires privées dans leur propre contexte. Les extensions que vous installez gardent leurs règles de vérification et d’accès privé. Le cycle de vie du composant est connecté ; le filtrage intégré complet reste en cours de réalisation.

![Examinez les accès de l’extension avant d’autoriser les profils de tâches nommés](images/web-extension-review.webp)

Hydor vérifie les signatures des paquets CRX2 et CRX3 téléchargés avant de les installer. Une signature invalide, un téléchargement modifié ou un paquet endommagé laisse l’extension précédente en place. Un dossier que vous chargez vous-même contient du code source local, pas un paquet signé de la boutique.


Dans la préversion Tauri, vos extensions et préférences enregistrées sont conservées, mais les anciens interrupteurs ne permettent pas leur exécution. Dans **Extensions**, choisissez **Examiner les accès**, vérifiez les autorisations demandées, puis choisissez **Approuver la copie**. Sélectionnez **Aussi dans les navigateurs des agents** dans cet examen pour inclure les profils de tâches nommés. Seule la copie figée examinée s’exécute ; les modifications du dossier source nécessitent un nouvel examen. Une approbation limitée à votre navigateur personnel retire l’autorisation des tâches tout en conservant la préférence enregistrée. Désactiver l’accès des tâches retire la copie des profils de tâches en cours et conserve le consentement pour plus tard. Désactiver ou retirer l’extension révoque l’approbation partout. Lorsqu’un profil de navigateur se ferme, Hydor lui laisse le temps d’enregistrer son état. Un navigateur bloqué ou un échec de sécurité peut toujours nécessiter un arrêt immédiat. Les copies approuvées pour les tâches s’exécutent aussi lorsque le serveur autonome n’a pas de fenêtre de bureau. Les clients web continuent à se connecter normalement ; cela n’ouvre pas votre navigateur personnel et ne déverrouille pas le coffre.

Les extensions des tâches nécessitent un Chromium complet avec son bac à sable et utilisent le dossier existant du profil nommé. Les navigateurs sans profil et les onglets privés restent exclus. L’activation dans votre navigateur personnel attend toujours tant que des onglets confiés aux agents sont ouverts. Les examens expirent après cinq minutes. En navigation diffusée, les pages contextuelles s’ouvrent dans un onglet. Les extensions approuvées affichent le texte du badge et l’infobulle de l’onglet normal sélectionné. Les badges sont masqués pendant le chargement, dans les onglets en veille ou privés, ou lorsqu’un agent contrôle le navigateur. Lorsque vous sélectionnez un onglet, il devient également actif dans Chromium ; la lecture d’un badge ne sélectionne pas d’onglet et ne déclenche pas d’action de l’extension.

Votre propre navigateur peut exécuter des extensions Chrome : un gestionnaire de mots de passe, un mode sombre, un traducteur. Appuyez sur **Menu** (⋯) → **Extensions**, ou allez à [Extensions](/browser?panel=extensions). Les extensions s’exécutent dans le navigateur propre à l’app de bureau. Ailleurs, le panneau les conserve et l’indique (« Les extensions s’exécutent dans le navigateur propre à l’app de bureau. Elles sont conservées ici et s’exécutent là-bas. »). Une extension s’exécute avec vos connexions et peut lire les sites qu’elle demande ; n’ajoutez donc que celles auxquelles vous faites confiance.

### Ajouter une extension

- **Depuis le Chrome Web Store** : collez le lien de l’extension (une adresse chromewebstore.google.com ou chrome.google.com/webstore) ou son identifiant (32 lettres de a à p) sous **Depuis le Chrome Web Store**, puis appuyez sur **Ajouter**.
  - Vous pouvez aussi ouvrir la page de l’extension dans votre propre navigateur et appuyer sur **Ajouter à Hydor** dans la barre du haut.
  - L’app la télécharge depuis le Chrome Web Store (une requête adressée à Google) et conserve son identifiant du Web Store.
- **Depuis un dossier** : appuyez sur **Choisir un dossier** (dans l’app de bureau) ou saisissez le chemin du dossier (ailleurs : un dossier de l’ordinateur sur lequel l’app s’exécute), pour une extension non empaquetée qui contient un fichier manifest.json. Elle est utilisée sur place, sans être copiée, si bien que les modifications d’un développeur s’y retrouvent.
- **Depuis vos autres navigateurs** : les extensions installées dans Chrome, Edge, Brave et d’autres navigateurs basés sur Chromium sur cet ordinateur sont listées, chacune avec une case à cocher. Cochez celles que vous voulez et appuyez sur **Importer**. Celles qui sont déjà là indiquent « Déjà ici », et celles qui sont désactivées dans leur navigateur indiquent « Désactivée là-bas ».

Les extensions ne se mettent pas à jour toutes seules. Ajoutez-en une à nouveau depuis le Chrome Web Store pour obtenir sa version la plus récente ; elle remplace l’ancienne.

### Désactiver une extension ou la retirer

Chaque extension du panneau affiche son icône, son nom et sa version, ainsi qu’un interrupteur pour l’activer ou la désactiver. **Retirer** la supprime (les fichiers d’un dossier restent en place). **Options** ouvre sa page d’options dans un onglet.

Quand une extension a un bouton dans la barre d’outils, il s’affiche à droite de la barre d’adresse tant qu’elle est activée et épinglée : cliquez dessus pour ouvrir sa fenêtre contextuelle sous le bouton ; un badge, un nombre ou quelques lettres, indique ce que l’extension signale.

Les extensions que vous n’avez pas épinglées n’ont pas de bouton à elles ; elles se trouvent dans le bouton **Extensions** (la pièce de puzzle), après les autres. Il s’affiche tant qu’au moins une extension est activée.

- **Utiliser une extension depuis le menu** : appuyez sur **Extensions** et cliquez sur le nom d’une extension pour l’utiliser, comme vous cliqueriez sur son bouton. Une extension sans bouton propre dans la barre d’outils figure aussi dans la liste : son nom ouvre sa page d’options si elle en a une.
- **L’épingler ou la désépingler** : l’épingle à côté d’une extension dans ce menu (**Épingler à la barre d’outils**, ou **Désépingler de la barre d’outils** quand elle est épinglée) affiche ou masque son bouton dans la barre d’outils. L’épingle est allumée tant que l’extension est épinglée. L’épinglage ne change que la barre d’outils : l’extension continue de s’exécuter dans les deux cas.
- **Plus d’actions pour une extension** : le **⋮** à côté d’elle propose **Options** (quand elle a une page d’options), **Désactiver** et **Retirer**, qui demande confirmation.
- **Gérer les extensions**, au bas du menu, ouvre le panneau.
- **Faites un clic droit sur un bouton** de la barre d’outils pour obtenir un petit menu avec son nom, puis **Options** (quand elle a une page d’options), **Désépingler**, **Retirer** et **Gérer les extensions**.
- **Épingler à la barre d’outils** est aussi un interrupteur dans le panneau, sous chaque extension activée qui a un bouton.

Une nouvelle extension est épinglée au départ. Les extensions que vous importez depuis Chrome gardent les épingles qu’elles y avaient : celles que vous aviez épinglées dans Chrome sont épinglées ici, et les autres se trouvent dans le menu **Extensions**. Un clic sur une extension qui ne s’exécute pas dans ce navigateur le signale (« … ne s’exécute pas dans ce navigateur »).

**Aussi dans les navigateurs des agents** est désactivé au départ. Une fois activée, l’extension s’exécute aussi dans les navigateurs des agents qui conservent les connexions, ceux qui utilisent un profil (voir [Conserver les connexions avec des profils](/guide/web#keep-sign-ins-with-profiles)), et seulement ceux-là. Les navigateurs qui repartent de zéro n’obtiennent jamais d’extensions. (Sur un serveur, un Chromium ou un Chrome for Testing les charge ; Google Chrome ne le fait plus.)

### Ce qui peut ne pas fonctionner

Le navigateur de l’app de bureau offre la plupart de ce que Chrome donne aux extensions.

Ce qui fonctionne :

- Le contenu qu’une extension ajoute aux pages, les fenêtres contextuelles, les pages d’options, les paramètres enregistrés, les messages, les badges, les notifications (affichées comme celles du système) et les alarmes.
- Ce qu’une extension fait avec vos onglets : elle voit l’onglet où vous êtes, ainsi que l’adresse et le titre des pages qu’elle peut lire ; elle ouvre des onglets (au premier plan, comme dans Chrome), bascule vers eux et les ferme, et sait quand ils se chargent ou changent.
- Ses téléchargements sont enregistrés comme les vôtres, elle lit et définit les cookies des sites qu’elle peut utiliser, les pages d’arrière-plan qu’elle crée pour elle-même (hors écran) s’exécutent, et son panneau latéral s’ouvre sous son bouton, comme une fenêtre contextuelle.

Ce qui peut ne pas fonctionner : le blocage ou la modification des requêtes (dont dépendent de nombreux bloqueurs de publicités), la connexion avec un compte, l’historique et les favoris du navigateur, les groupes d’onglets, les raccourcis clavier d’une extension, et les éléments qu’une extension ajoute au menu du clic droit (acceptés, jamais affichés).

La ligne de l’extension indique ce qu’elle demande, sur une ligne comme « Certaines parties peuvent ne pas fonctionner ici : blocage ou modification des requêtes, connexion avec un compte ». Elle se fonde sur ce que l’extension demande, si bien qu’elle peut tout de même bien fonctionner.

## Confier une page à un agent

Un agent n’obtient jamais votre propre navigateur. Vous pouvez lui confier une seule de ses pages, de deux façons (un [onglet privé](/guide/web#private-tabs) ne peut pas être confié : **Demander** est grisé à cet endroit, et l’app refuse la copie de sa page) :

| | **Demander** | **Agir** |
|---|---|---|
| Ce que l’agent obtient | Une copie de la page à lire | Un onglet pour travailler |
| Peut-il toucher à la page ? | Non : il lit la copie | Oui, sur ce site uniquement |
| Vos connexions | Non visibles | Utilisées sur ce site |

Les deux se trouvent dans **Demander** dans la barre, qui ouvre la colonne à côté de la page avec un interrupteur, **Demander** ou **Agir** (voir [Poser une question à côté de la page](/guide/web#ask-beside-the-page)). Ils fonctionnent sur une page d’un site web. La zone de la barre fait les deux avec ce que vous saisissez, selon l’interrupteur : sa ligne **Poser une question sur cette page : « … »** devient **Le faire sur cette page : « … »** tant que **Agir** est sélectionné.

### Poser une question sur cette page

L’agent obtient une copie de la page, un fichier avec son titre, son adresse, ce que vous y aviez sélectionné et son texte lisible (jusqu’à 200 000 caractères), et une nouvelle session démarre avec votre question, sur l’agent et le modèle que la page de démarrage a utilisés en dernier. La réponse s’affiche dans la colonne à côté de la page, et **Ouvrir comme session** vous y conduit.

L’agent ne peut pas toucher à la page ni voir vos connexions : il lit la copie. Laissez d’abord la page finir de se charger, car la copie correspond à ce que l’onglet affiche à ce moment-là.

### Le faire sur la page

Avec **Agir** sélectionné dans Demander, la colonne demande « Que doit faire un agent sur cette page ? » et indique ce que l’agent obtient. Choisissez **Claude Code** ou **Custom** avec le bouton de l’agent (seuls ces deux-là peuvent être limités au navigateur ; l’app refuse les autres) et appuyez sur **Le faire**. Les mots que vous avez sélectionnés dans la page avec **Poser une question à un agent sur**, ou une image issue de **Poser une question sur cette image**, accompagnent la demande. L’agent obtient :

- **Un onglet à lui**, dans le navigateur qui conserve vos connexions, ouvert à l’adresse de votre page : il est connecté comme vous sur ce site. Votre propre onglet reste où il est.
- **Ce site uniquement** : les pages situées ailleurs ne s’ouvriront pas pour lui. Pour une page sur cet ordinateur, c’est cette adresse seulement.
- **Le navigateur uniquement** : pas de commandes, pas de fichiers, pas de recherche web, pas d’autres apps, pas de mémoire et pas de sous-agents. Une session de ce type ne peut pas être poursuivie dans un autre agent, et une bifurcation de celle-ci reste limitée au navigateur.
- **Un arrêt avant l’envoi** : il demande, comme plus haut, avant d’appuyer sur un bouton qui envoie, publie, supprime ou transfère quelque chose, et il a pour consigne de vous demander quand il hésite (voir [Les boutons qui envoient, publient ou suppriment](/guide/web#buttons-that-send-post-or-delete)). Le paiement reste de votre ressort, comme toujours.

Le premier message de l’agent lui indique que votre page est ouverte dans son navigateur et qu’il y travaille seul. Le navigateur doit être activé dans les Paramètres (**Un navigateur pour les agents**). Après avoir appuyé sur **Le faire**, l’onglet de l’agent s’affiche à la place de la page, avec sa conversation à côté (voir [Agents au travail](/guide/web#agents-at-work)).

De retour dans vos onglets, Demander pour cet onglet affiche la conversation, avec **Le regarder travailler** (l’onglet de l’agent s’affiche de nouveau), **Ouvrir comme session** et **Nouvelle demande**.

### Reprendre la page

Sur le navigateur d’un agent qui a reçu votre page, le panneau au-dessus de sa zone de message indique « Votre onglet de example.com » avec **Reprendre**, et la barre aussi pendant que vous le regardez. Appuyez dessus pour fermer l’onglet de l’agent et ouvrir la page comme nouvel onglet à vous, au premier plan. L’agent est prévenu : « J’ai repris la page : elle est de nouveau à moi ».

Son navigateur se ferme avec son dernier onglet, et sinon comme celui de n’importe quelle session quand la session se termine (voir [Quand le navigateur se ferme](/guide/web#when-the-browser-closes)).

## Agents au travail

Tant qu’un agent a un navigateur ouvert, la colonne des onglets le liste sous **Agents au travail**, une ligne pour chacun, avec le titre de la session et ce qu’il fait (« Clic sur « Se connecter » », « En attente de vous », « Vous avez la main : l’agent attend »). La liste est tenue à jour, et cette partie n’existe pas quand aucun agent n’a de navigateur ouvert.

Cliquez sur une ligne pour voir ce navigateur à la place de la page (ou faites un clic droit dessus et choisissez **Regarder à côté de cette page** pour garder votre propre page à côté : voir [Vue partagée](/guide/web#split-view)) :

- La page s’affiche avec les questions de l’agent au-dessus, comme dans [Prendre la main pour se connecter, résoudre une vérification ou payer](/guide/web#take-over-to-log-in-solve-a-check-or-pay), et un contour tout autour : ambre quand il vous attend, bleu quand c’est vous qui avez la main.
  - La zone affiche une pastille avec l’agent et le titre de la session (son **×**, **Retour à vos onglets**, permet de revenir) et l’adresse de l’onglet de l’agent.
- La barre propose **Arrêter** tant que l’agent travaille, **Prendre la main** (ou **Rendre la main**, quand c’est vous qui l’avez), **Reprendre** pour une page que vous lui avez confiée, et **Ouvrir la session**. Dans l’app de bureau, cliquez dans sa page pour l’utiliser vous-même ; l’agent attend.
- La colonne de droite affiche la conversation de la session, en direct, avec sa zone de message : regardez-le travailler, répondez-lui ou envoyez-lui un message. **Ouvrir la session** et **×** se trouvent en haut.

## Configurer le navigateur

Ouvrez [Paramètres → Capacités → Navigateur](/settings?s=browser) (« Un navigateur web que les agents utilisent, que vous pouvez observer et dont vous pouvez prendre le contrôle »).

![Paramètres → Navigateur : l’interrupteur du navigateur des agents, Chromium, les limites et les profils](images/web-agent-browser.webp)

### Un navigateur pour les agents

[Un navigateur pour les agents](/settings?s=browser&find=A%20browser%20for%20agents) est l’interrupteur placé à côté du titre de la section. Il active ou désactive le navigateur pour tous les agents. Il s’active tout seul dès qu’un Chromium est trouvé, et il est impossible de l’activer tant qu’aucun ne l’est. Lorsqu’il est désactivé, les agents n’ont pas les outils du navigateur. Chaque agent a aussi son propre interrupteur **Utiliser un navigateur**, sous [Ce qu’il peut utiliser](/guide/agents#what-it-may-use) : un agent pour lequel il est désactivé n’a pas les outils du navigateur, quel que soit le réglage ici.

### Chromium

[Chromium](/settings?s=browser&find=Chromium) indique celui qui est utilisé, avec sa version, et son emplacement dans son (i). L’app choisit, dans cet ordre :

1. Dans l’app de bureau, **le navigateur propre à l’app de bureau**.
2. Un Chrome ou un Chromium installé sur cet ordinateur.
3. Un Chromium qu’elle a téléchargé.
4. Un Chromium installé par Playwright (un outil de test de navigateurs).

Lorsqu’il en trouve plusieurs, un sélecteur vous permet de choisir : **Le meilleur trouvé**, ou un en particulier.

Le navigateur propre à l’app de bureau n’a pas besoin d’être téléchargé et n’a pas de chemin à afficher. Tant qu’il est utilisé, la ligne indique « Les pages s’affichent dans la fenêtre de l’app. », et **Télécharger Chrome** et **Afficher une fenêtre** n’apparaissent pas, car ils n’ont pas de sens pour lui. Choisissez un autre Chromium et ils reviennent. La page Navigateur (votre propre navigateur) utilise le même moteur.

Lorsqu’aucun n’est trouvé, la ligne l’indique et propose de télécharger Chrome for Testing (environ 170 Mo) dans le dossier de données de l’app : appuyez sur **Télécharger Chrome** ; une barre montre la progression et, en cas d’échec, la ligne en donne la raison. Le bouton reste tant qu’aucune copie téléchargée n’existe, même si un autre Chromium a été trouvé.

Si le bac à sable de Chrome (la barrière entre les pages et le reste de l’ordinateur) ne peut pas fonctionner sur cet ordinateur, une note l’indique. Les pages ne peuvent toujours pas accéder au réseau de cette machine, mais limitez les profils aux sites dont vous avez besoin.

### Afficher une fenêtre

[Afficher une fenêtre](/settings?s=browser&find=Show%20a%20window) est désactivé au départ : le navigateur fonctionne hors de vue et vous l’observez dans l’app. Activé, il ouvre aussi une fenêtre sur l’écran de cet ordinateur. Le headless shell de Playwright (un Chromium sans fenêtre) ne peut pas en afficher, donc l’interrupteur reste désactivé avec lui. Le changement s’applique au prochain démarrage du navigateur. Il n’apparaît pas tant que le navigateur propre à l’app de bureau est utilisé.

### Tenir les pages à l’écart de cette machine et de son réseau

[Tenir les pages à l’écart de cette machine et de son réseau](/settings?s=browser&find=Keep%20pages%20off%20this%20machine%20and%20its%20network) est activé au départ. Les pages ne peuvent pas accéder à cet ordinateur ni aux adresses privées de son réseau (routeurs, imprimantes, cette app), que ce soit par une connexion directe ou par un nom de site qui mène plus tard à une telle adresse : chaque connexion passe par un point de contrôle de l’app.

Une session peut quand même ouvrir son propre serveur de développement une fois que vous l’avez autorisé (voir [Laisser une session ouvrir un site sur cet ordinateur ou votre réseau](/guide/web#let-a-session-open-a-site-on-this-computer-or-your-network)). Désactivé, les pages peuvent accéder à votre réseau, mais Hydor lui-même reste interdit d’accès.

### Captures d’écran pour les modèles qui voient les images

[Captures d’écran pour les modèles qui voient les images](/settings?s=browser&find=Screenshots%20for%20models%20that%20see%20images) est activé au départ : les agents dont le modèle voit les images peuvent regarder la page avec des cadres numérotés dessinés dessus. Les modèles qui ne lisent que du texte reçoivent toujours la page sous forme de texte ; lorsque ce réglage est désactivé, tous les modèles la reçoivent ainsi.

### Demander avant d’envoyer sur les sites connectés

[Demander avant d’envoyer sur les sites connectés](/settings?s=browser&find=Ask%20before%20sending%20on%20signed-in%20sites) est activé au départ. Avant qu’un agent envoie, publie, supprime ou transfère quoi que ce soit sur un site où il est connecté, on vous demande votre accord (voir [Boutons qui envoient, publient ou suppriment](/guide/web#buttons-that-send-post-or-delete)). Désactivé, les agents appuient sur ces boutons sans demander, sur les sites où un profil est connecté et sur une page que vous leur avez confiée. Les paiements restent bloqués dans tous les cas.

### Sites : uniquement ceux-ci, jamais ceux-ci

Sous [Sites](/settings?s=browser&find=Sites), deux listes s’appliquent au navigateur de chaque session, un site par ligne, comme example.com (ses sous-domaines comptent aussi) :

- **Uniquement ces sites** : lorsqu’elle contient des sites, le navigateur n’ouvre des pages que sur ceux-ci. Vide, tous les sites sont permis.
- **Jamais ces sites** : rien ne se charge depuis ces sites.

**Enregistrer les sites** apparaît à côté du titre du groupe dès que vous les modifiez : appuyez dessus. Vous pouvez coller des adresses entières : l’app ne garde que le site (« https://www.example.com/page » devient example.com). Chaque session peut ajouter les siens dans le menu de son navigateur (**Sites de cette session**).

### Conserver les connexions avec des profils

Un profil est un dossier de navigateur à part qui conserve les connexions d’une session à l’autre, afin que les agents puissent travailler sur des sites où vous êtes connecté sans que votre mot de passe leur parvienne jamais. Votre propre profil Chrome n’est jamais utilisé. Sous [Profils](/settings?s=browser&find=Profiles) :

1. Appuyez sur **Nouveau profil**, donnez-lui un nom (comme Travail ou Achats), puis appuyez sur **Ajouter**.
2. Une fenêtre s’ouvre, « Se connecter à des sites · Travail ». Saisissez un site auquel vous connecter, comme github.com/login, puis appuyez sur **Ouvrir**.
3. Cliquez et saisissez dans la page comme dans n’importe quel navigateur (sur un téléphone, **Clavier** ouvre votre clavier), puis connectez-vous. Ouvrez d’autres sites de la même façon.
4. Fermez la fenêtre quand vous avez terminé. Les connexions restent dans le profil.

Pour l’utiliser, ouvrez le navigateur d’une session, puis **Options du navigateur** (⋯) → choisissez le profil sous **Profil**. Le choisir ferme le navigateur ; il se rouvre, connecté, la prochaine fois que l’agent ou vous l’ouvrez, et le panneau affiche le nom du profil. Les sessions qui utilisent le même profil partagent ses connexions.

Chaque profil de la liste a **Se connecter à des sites** (pour vous connecter à d’autres), et un menu **⋯** avec **Renommer** et **Supprimer**, qui supprime aussi ses connexions et tout ce que le navigateur a conservé pour lui, et ferme les navigateurs qui l’utilisent. Tant qu’il n’y a aucun profil, la liste indique que le navigateur de chaque session démarre à neuf, connecté nulle part.

### Votre propre navigation

Dans l’app de bureau, [Paramètres → Navigateur](/settings?s=browser) comporte aussi un groupe **Votre propre navigation** (« La page Navigateur : les pages que vous utilisez vous-même, auxquelles les agents n’ont jamais accès »). Ailleurs, le groupe n’est pas affiché. Il comprend :

- une ligne [Navigateur par défaut](/settings?s=browser&find=Default%20browser) (« Hydor est votre navigateur par défaut » ou « Un autre navigateur est votre navigateur par défaut », avec **Définir par défaut** : voir [Faire d’Hydor votre navigateur par défaut](/guide/web#make-hydor-your-default-browser)) ;
- trois lignes qui ouvrent les panneaux de la page Navigateur : [Favoris](/settings?s=browser&find=Bookmarks) (« Les vôtres, avec ceux des autres navigateurs de cet ordinateur »), [Extensions](/settings?s=browser&find=Extensions) (« Extensions Chrome, dans l’app de bureau ») et [Paramètres du navigateur](/settings?s=browser&find=Browser%20settings) (« Page d’accueil, moteur de recherche, traduction, pages sombres, bloqueur de publicités, historique et effacement de ce qu’il a conservé »).

Voir [Favoris](/guide/web#bookmarks), [Extensions Chrome](/guide/web#chrome-extensions) et [Paramètres du navigateur](/guide/web#browser-settings).

## Laisser les agents utiliser votre ordinateur

Dans l’app de bureau, sur Mac, sous Windows et sous Linux, les agents peuvent aussi utiliser l’ordinateur lui-même, comme une personne devant lui : ils voient son écran et utilisent sa souris et son clavier, dans n’importe quelle app (Notes ou Calendrier sur Mac, Bloc-notes ou Excel sous Windows, Fichiers sous Linux, une app que le navigateur ne peut pas atteindre). Pour les sites web, ils s’en tiennent au navigateur, qui est plus rapide et plus sûr.

L’utilisation de l’ordinateur est désactivée au départ. Chaque agent a aussi son propre interrupteur **Utiliser l’ordinateur**, sous [Ce qu’il peut utiliser](/guide/agents#what-it-may-use) : un agent pour lequel il est désactivé ne peut pas utiliser l’ordinateur, même si **Utilisation de l’ordinateur** est activée.

![Paramètres → Utilisation de l’ordinateur : l’interrupteur, les deux autorisations macOS et la note sur l’arrêt d’un agent](images/web-computer.webp)

Sous macOS, les demandes successives réutilisent le processus d’entrée auxiliaire, qui se termine proprement à la fermeture de la connexion. Arrêter interrompt toujours les actions en cours.

Chaque programme que l’app exécute peut l’utiliser : Claude Code, Codex, Custom, Antigravity CLI, Grok Build, et d’autres agents qui parlent ACP, dans la mesure où leur programme accepte les outils de l’app et montre leurs images à son modèle.

Un modèle Custom qui ne voit pas les images reçoit chaque capture d’écran sous forme de texte, rédigée par le modèle d’appoint, avec l’emplacement de chaque bouton, champ et lien, afin qu’il sache où cliquer (cela demande un modèle d’appoint qui voit les images : voir [Images pour les modèles qui ne voient pas](/guide/custom#images-for-models-that-dont-see)).

### Activer l’utilisation de l’ordinateur

Ouvrez [Paramètres → Capacités → Utilisation de l’ordinateur](/settings?s=computer) (« Les agents voient votre écran et utilisent la souris et le clavier, dans l’app de bureau ») et activez l’interrupteur [**Utilisation de l’ordinateur**](/settings?s=computer&find=Computer%20use) à côté du titre de la section. Ensuite, selon votre système :

- **Sur Mac**, donnez à Hydor les deux autorisations de macOS.
  - À côté de [**Accessibilité**](/settings?s=computer&find=Accessibility), l’autorisation de macOS pour utiliser la souris et le clavier, appuyez sur **Autoriser…**. macOS demande si Hydor peut contrôler cet ordinateur, et ses Réglages Système s’ouvrent sur **Confidentialité et sécurité → Accessibilité** : activez-y **Hydor**.
  - À côté de [**Enregistrement de l’écran**](/settings?s=computer&find=Screen%20Recording), l’autorisation de macOS pour voir l’écran, appuyez sur **Autoriser…**, puis activez **Hydor** sous **Enregistrement de l’écran** (**Enregistrement de l’écran et de l’audio système** sur macOS 15).
  - Si macOS demande de quitter et de rouvrir Hydor, faites-le : les agents en cours continuent.
  - Une autorisation accordée par macOS affiche **Autorisé**, et elle est conservée lors des mises à jour de l’app.
  - Si les Réglages Système montrent **Hydor** activé mais que les Paramètres affichent encore **Autoriser…**, cet interrupteur date d’une version antérieure (avant la 0.28.1, chaque mise à jour demandait de nouveau les autorisations) : appuyez sur **Autoriser…**, ce qui l’efface, et activez **Hydor** une nouvelle fois.
- **Sous Windows**, il n’y a rien à autoriser. Les programmes exécutés en tant qu’administrateur sont hors de portée de l’agent, de même que l’écran lorsqu’il est verrouillé.
- **Sous Linux**, cela fonctionne sur un bureau X11 (Xorg) avec Python 3, que presque tous les systèmes ont.
  - Un bureau sous Wayland, comme le sont GNOME et KDE sur la plupart des systèmes aujourd’hui, ne laisse aucune app voir l’écran ni utiliser la souris et le clavier des autres : la section l’indique, ainsi que la façon d’ouvrir plutôt une session X11 (sur Ubuntu, l’engrenage de l’écran de connexion → **Ubuntu on Xorg**).

Lorsque quelque chose empêche l’utilisation de l’ordinateur sur cette machine, la section indique quoi, dans un encadré jaune en haut (interrupteur désactivé, une note indique que les agents ne peuvent pas utiliser cet ordinateur). La section figure dans les Paramètres partout, mais seule l’app de bureau peut le faire : ailleurs, elle le précise.

### Ce que font les agents sur votre ordinateur

La première fois qu’un agent d’une session veut l’ordinateur, une carte dans la conversation demande : « Laisser l’agent utiliser votre Mac ? » (« votre PC » sous Windows, « votre ordinateur » sous Linux), avec **Autoriser pour cette session** et **Pas maintenant**. La session attend votre réponse, et vous recevez une notification. Une fois l’autorisation donnée, l’agent peut :

- regarder l’écran (l’écran principal, réduit ; les autres écrans ne sont pas montrés) ;
- cliquer, double-cliquer, faire un clic droit, faire glisser, faire défiler et déplacer le pointeur ;
- saisir du texte, dans n’importe quelle langue, et appuyer sur des touches et des raccourcis comme ⌘C sur Mac ou Ctrl+C sous Windows et Linux ;
- ouvrir une app par son nom, tel que le menu Démarrer ou le menu des applications l’affiche.

Pendant qu’un agent travaille, une lueur borde les bords de votre écran, sur chaque écran, et une note en bas indique « Un agent utilise votre Mac » (votre PC, votre ordinateur) et « Appuyez sur Échap pour arrêter ».

- Les clics la traversent, et elle ne prend jamais le clavier.
- Elle est pour vous seul : les captures d’écran de l’agent ne la montrent jamais (elle est masquée le temps d’une capture, puis revient).
- Sous Linux, il faut un bureau qui compose ses fenêtres, comme GNOME, KDE, Xfce, Cinnamon et MATE ; sans cela, il n’y a pas de lueur, et l’icône de la zone de notification indique toujours qu’un agent travaille.

### Voir où l’agent pointe sur votre écran

L’agent déplace votre propre pointeur de souris, qui est petit et facile à perdre. Aussi, pendant qu’il travaille, un grand anneau au halo doux, aux couleurs de la lueur, entoure le pointeur, avec une étiquette **Agent** à côté :

- Le pointeur glisse brièvement vers sa destination, accompagné de l’anneau.
- là où il clique, une onde se propage (en pointillés pour un clic droit, deux pour un double-clic), et pendant qu’il maintient le bouton enfoncé (un glisser-déposer), l’anneau se resserre et suit le mouvement ;
- les mots qu’il saisit et les touches qu’il presse (Ctrl+S, Entrée) s’affichent un instant à côté de l’étiquette, et un défilement montre son sens par des flèches.

L’anneau fait partie de la lueur : les clics le traversent, il ne prend jamais le clavier, les captures d’écran de l’agent ne le montrent jamais, et sous Linux il faut un bureau qui compose ses fenêtres.

Pour des actions prévisibles, comme cliquer dans un champ puis y saisir du texte, une seule capture à la fin suffit. Si Hydor ne peut pas confirmer quelle application s’est ouverte, il s’arrête avant l’action suivante.

Chaque étape apparaît dans la conversation sous forme de ligne accompagnée d’une petite image de l’écran qui la suit : cliquez sur l’image pour la voir en grand, et sur la ligne pour la réponse complète de l’agent. Les lignes s’ouvrent aussi au clavier ; celles qui regroupent plusieurs actions en indiquent le nombre.

- Ouverte, l’image marque l’endroit où l’étape a agi : un anneau là où elle a cliqué (deux pour un double-clic, en pointillés pour un clic droit), une ligne le long d’un glisser-déposer, une flèche là où elle a fait défiler, numérotés lorsque l’étape a fait plusieurs choses.
- L’app conserve les images des 200 dernières étapes de chaque session ; celles des sessions inactives depuis un mois disparaissent.

Les agents ont pour consigne de regarder avant d’agir, d’utiliser le navigateur pour les sites web, et de ne jamais saisir de mots de passe, de numéros de carte ou de codes, ni payer, acheter ou envoyer de l’argent : pour cela, ils s’arrêtent et vous demandent de le faire vous-même. Une seule session utilise l’ordinateur à la fois.

### Empêcher un agent d’utiliser votre ordinateur

Tant qu’un agent utilise l’ordinateur, la lueur et sa note s’affichent, l’icône de l’app l’indique (sur Mac, « Agent using your Mac » à côté dans la barre des menus), et sa session affiche « L’agent utilise votre Mac » (votre PC, votre ordinateur) au-dessus de la zone de message. Pour l’arrêter aussitôt :

- appuyez sur **Esc**, dans n’importe quelle app (sur Mac, **⌘⇧Esc** fonctionne aussi). Esc n’arrête l’agent que lorsqu’il est au travail, et si l’agent appuie lui-même sur Échap, par exemple pour fermer une boîte de dialogue, cela ne l’arrête pas ;
- choisissez **Arrêter** dans le menu de l’icône de l’app : dans la barre des menus sur Mac, la zone de notification sous Windows, la barre d’état système sous Linux ;
- ou appuyez sur **Arrêter** au-dessus de la zone de message de la session, ou dans Paramètres → Utilisation de l’ordinateur.

Arrêter met fin à ce que fait l’agent et retire l’autorisation de chaque session : un agent qui veut de nouveau l’ordinateur le redemande sur la carte (« Vous avez arrêté l’agent qui utilisait votre Mac. Le laisser continuer ? »). Désactiver **Utilisation de l’ordinateur** produit le même effet.

Dans la version candidate de Tauri, **Computer → Stop** utilise un canal privé vers le backend de l’app et attend la confirmation du retrait des autorisations des sessions. L’arrêt du backend les retire aussi. Le contrôle de l’ordinateur reste bloqué tant que la surcouche native, les vérifications des permissions et les essais des touches d’arrêt sur l’appareil ne sont pas terminés. Stop retire aussi les demandes d’accord en attente et annule les vérifications ou actions qui attendent leur tour ; une réponse tardive ne rétablit pas l’accès. Les terminaux de vos sessions continuent de fonctionner. Tauri exige aussi une confirmation native avant de libérer Échap ou de masquer sa surcouche ; sans confirmation, l’action sur l’ordinateur est refusée.

La version candidate de Tauri lit les autorisations macOS d’Accessibilité et d’Enregistrement de l’écran par le canal privé du backend. Consulter leur état ne demande jamais d’autorisation. Les boutons existants peuvent demander uniquement ces deux autorisations ; les serveurs sans fenêtre n’y ont pas accès. Si l’accès à l’écran ne peut pas être établi, il est indiqué comme inconnu, jamais comme accordé. Les invites système et le contrôle réel restent à vérifier sur l’appareil ; les tests isolés simulent les autorisations sans ouvrir d’invite.

Stop attend aussi le relâchement d’un bouton maintenu entre deux appels d’outils. Une autre session ne peut pas prendre le contrôle de la saisie avant la fin du nettoyage. S’il échoue, Stop signale l’échec et les touches d’arrêt natives restent actives pour vous permettre de réessayer. Le nettoyage d’une ancienne action ne peut pas relâcher les entrées d’une session plus récente. La fin d’un tour, la suppression d’une session ou la désactivation du contrôle de l’ordinateur déclenche aussi le nettoyage.

## Demander à un agent

- Pourquoi Tauri attend-il l’application des styles de masquage initiaux avant de laisser une page exécuter ses scripts ?

- Comment autoriser les publicités dans un aperçu de développement dans Tauri, puis les bloquer à nouveau ?

- Comment me connecter avec une clé d’accès dans la fenêtre du navigateur de Tauri ?

- Pourquoi la barre d’adresse et la recherche suivent-elles le volet choisi dans la vue partagée Tauri ?

- Comment modifier le zoom ou exporter un PNG ou un PDF dans Tauri ?

- Comment enregistrer ou ignorer une connexion depuis la barre des mots de passe dans Tauri ?
- Où ouvrir mon navigateur dans la version préliminaire Tauri, et quels outils restent à terminer ?
- Comment Tauri suspend-il un onglet sans recharger sa page ?
- "Comment saisir du texte dans un volet en direct sans modifier un autre volet ?" (Lorsque vous avez le contrôle, chaque volet envoie les saisies uniquement à son propre onglet.)

- “Gardez Naget Search en premier et utilisez DuckDuckGo uniquement si Naget Search échoue.”
- « Active SearXNG sur https://searx.example.org, place-le en premier parmi les moteurs de recherche, et teste-le. »
- « Quelles pages as-tu lues pour cette réponse sans les citer ? » (la ligne **Sources** l’indique : **· 8 lus en plus**, ou **9 pages lues · aucun cité**)
- « Désactive DuckDuckGo pour la recherche web. »
- « Donne 50 résultats de recherche par défaut aux agents. »
- « Ne laisse jamais le navigateur ouvrir facebook.com ou tiktok.com. »
- « Affiche le navigateur dans une fenêtre sur cet ordinateur, et désactive ses captures d’écran. »
- « Crée un profil de navigateur appelé Achats. » (Se connecter aux sites dans ce profil, c’est à vous de le faire, dans Paramètres → Navigateur.)
- « Comment importer les mots de passe que j’ai enregistrés dans Chrome ? » (exportez-les depuis le **Gestionnaire de mots de passe** de Chrome sous forme de fichier, puis **Importer…** dans le panneau **Mots de passe** ; il propose ensuite de mettre le fichier à la corbeille)
- « Les agents peuvent-ils utiliser mon mot de passe enregistré pour mon compte de bibliothèque ? » (seulement si vous activez **Les agents peuvent l’utiliser** pour cet identifiant dans le panneau **Mots de passe** ; ils le saisissent alors sur ce site par son nom, sans jamais le voir)
- « Comment vérifier si mes mots de passe enregistrés figuraient dans une fuite de données ? » (**Rechercher des fuites de données** dans le panneau **Mots de passe** ; les agents ne voient jamais vos mots de passe, donc c’est à vous d’appuyer dessus)
- « Arrête de me demander confirmation avant que les agents appuient sur Envoyer ou Supprimer sur les sites où ils sont connectés. » (c’est Paramètres → Navigateur → Demander avant d’envoyer sur les sites connectés ; réactivez-le de la même façon)
- « Le navigateur de mes agents est-il celui de l’app de bureau ou un Chromium ? »
- « Comment poser une question sur la page sans permettre à un agent de l’utiliser ? » (Choisissez **Demander** dans la barre d’adresse et saisissez votre question. L’agent reçoit une copie de la page. Avec **Déléguer**, il dispose de son propre onglet.)
- « Demande à un agent de remplir le formulaire de cette page à ma place. » (**Demander** dans la barre, puis **Agir** ; il obtient un onglet à lui, connecté comme vous sur ce site, et demande avant d’envoyer)
- « Comment faire une recherche sur YouTube ou Wikipédia directement depuis la barre d’adresse ? » (un raccourci de recherche : tapez `yt` ou `wiki`, un espace et vos mots ; **Paramètres du navigateur** → **Raccourcis de recherche** permet d’ajouter les vôtres)
- « Agrandis les pages web par défaut et désactive le correcteur orthographique. » (**Paramètres du navigateur** → **Pages** → **Zoom des pages** et **Vérifier l’orthographe**)
- « Élargis la colonne à côté de la page. » (faites glisser son bord gauche ; un double-clic rétablit sa largeur)
- « À quelles touches mon navigateur répond-il ? » (**Menu** → **Raccourcis clavier**)
- « Ajoute example.org/reports à ma barre de favoris, dans un dossier appelé Travail. »
- « Comment changer la page d’accueil que Hydor charge parfois en arrière-plan après ma connexion ? » (Dans **Navigateur**, ouvrez **Menu** → **Paramètres** pour changer votre page d’accueil ou votre moteur de recherche. Les agents ne peuvent modifier ni l’un ni l’autre.)
- « Comment autoriser les publicités sur un seul site dans mon navigateur ? » (le commutateur **Bloquer les publicités sur ce site** du bouclier, désactivé)
- « Comment effacer mon historique de navigation et mes cookies ? » (**Paramètres du navigateur** → **Effacer les données de navigation** ; la période compte pour l’historique, la liste des téléchargements conservée avec lui et les conversations IA, mais pas pour les cookies ni les fichiers en cache)
- « Pourquoi la barre d’adresse me suggère-t-elle une page que j’ai visitée et qui ne contient aucun des mots que j’ai tapés ? » (avec la recherche par le sens activée, elle propose aussi des pages qui parlent de ce que vous avez tapé)
- « Comment ranger mes onglets en groupes, et qu’envoie Grouper mes onglets avec l’IA ? » (clic droit sur un onglet → **Ajouter au groupe** ; le bouton IA envoie les titres et adresses des onglets, sans ce qui suit un ? ou un #, au modèle d’appoint, uniquement quand vous appuyez dessus)
- « Comment rouvrir un onglet que j’ai fermé ? » (**Ctrl+Shift+T**, ou **Fermés récemment** dans l’historique)
- « Comment surligner des mots sur une page et les retrouver ? » (sélectionnez-les, clic droit, **Surligner** ; **Menu** → **Points forts** les rassemble)
- « Préviens-moi quand des rendez-vous s’ouvrent sur cette page. » (c’est à vous de le configurer : clic droit sur la page ou sur ses mots → **Surveiller cette partie…**, écrivez la condition, **Démarrer la surveillance** ; les agents ne voient jamais vos surveillances)
- « Comment être prévenu quand ce prix baisse ? » (clic droit sur le prix → **Surveiller cette partie…** et écrivez « prix inférieur à 300 € » ; sur la page d’une boutique, la pastille de prix dans la barre d’adresse le fait en un clic)
- « Où sont mes surveillances, et pourquoi l’une d’elles est-elle en attente ? » (**Menu** → **Surveillances** ; celle qui nécessite votre connexion n’est vérifiée que lorsque l’app de bureau est ouverte)
- « N’affiche jamais pinterest.com dans mes résultats de recherche, et mets wikipedia.org en premier. » (clic droit sur un résultat → **Ne jamais afficher ce site** ou **Afficher ce site en premier**, ou ajoutez-les dans **Paramètres du navigateur** → **Résultats de recherche** ; les listes sont à vous de les modifier, les agents ne le peuvent pas)
- « Pourquoi la barre d’adresse affichait-elle 2 notes · Projet X ? » (la page est proche de deux notes de ce projet ; appuyez sur la pastille pour voir lesquelles, avec **Ouvrir** et **Pas utile** ; c’est [Vous avez déjà vu ça](/guide/web#youve-seen-this-before))
- « Active la pastille qui m’indique quand une page correspond à mes notes. » (**Paramètres du navigateur** → **Pages** → **Afficher « Vous avez déjà vu ça »** ; elle est désactivée au départ et c’est à vous de l’activer, les agents ne le peuvent pas)
- « Arrête d’afficher les correspondances de mes notes sur mail.example.com. » (le cadenas **Afficher les correspondances de mes éléments sur ce site**, ou **Pas sur ce site** dans la colonne ; **Paramètres du navigateur** liste ces sites)
- « Pourquoi la barre d’adresse affiche-t-elle 3 masqués ? » (une page de résultats masque 3 résultats de sites que vous avez choisi de ne jamais afficher ; appuyez sur la pastille pour les voir en grisé)
- « Puis-je masquer les réponses IA de Google ? » (**Paramètres du navigateur** → **Résultats de recherche** → **Masquer les aperçus IA** ; les recherches depuis la barre d’adresse utilisent alors le filtre Web de Google)
- « Les agents voient-ils les sites que je masque ? » (non : avec **Exclure les sites bloqués des recherches web des agents** activé, les résultats de ces sites sont écartés et l’agent est seulement informé de leur nombre ; il ne peut pas lire la liste)
- « Importe ma liste uBlacklist. » (**Paramètres du navigateur** → **Résultats de recherche** → **Importer**, un site par ligne ou un motif de correspondance comme `*://*.example.com/*`)
- « Mon navigateur bloque-t-il les publicités YouTube ? » (oui, avec **Bloquer les publicités et les traqueurs** activé : les correctifs de page qu’il exécute, ceux d’uBlock Origin, suppriment les publicités vidéo de YouTube, et ils sont tenus à jour environ toutes les 8 heures)
- « D’où viennent les listes du bloqueur de publicités, et à quelle fréquence sont-elles mises à jour ? » (de leurs auteurs, chacune récupérée de nouveau à son expiration : les correctifs rapides d’uBlock Origin environ toutes les 8 heures, les autres tous les quelques jours ; **Mettre à jour maintenant** sous **Paramètres du navigateur** → **Publicités** les récupère immédiatement)
- « Pourquoi un site dit-il que j’utilise un bloqueur de publicités, et que puis-je faire ? » (certains sites le détectent ; autorisez ses publicités avec le commutateur **Bloquer les publicités sur ce site** du bouclier, désactivé, et la page se recharge)
- « Fais de Hydor mon navigateur par défaut. » (c’est le système qui décide : un Mac vous interroge dans une boîte de dialogue, Windows ouvre sa page Applications par défaut, Linux se règle avec xdg-settings ; c’est à vous de confirmer, dans Paramètres → Navigateur → Votre propre navigation → Navigateur par défaut)
- « Hydor est-il mon navigateur par défaut ? » (la même ligne le dit)
- « Pourquoi un lien de ma messagerie s’est-il ouvert dans Hydor ? » (Hydor est le navigateur par défaut : les liens s’ouvrent dans un nouvel onglet de la page Navigateur, et jamais dans un onglet privé)
- « Comment ne plus me faire proposer de faire de Hydor mon navigateur par défaut ? » (**Ne plus demander** dans la barre ; il le demande de toute façon trois fois au plus)
- « Comment voir combien de publicités mon navigateur a bloquées ? » (le nombre sur le bouclier concerne cette page ; cliquez dessus pour voir ce qui a été bloqué sur le site au total, ou **Statistiques** pour ouvrir le panneau **Bloqueur de publicités** avec les 30 derniers jours)
- « Qu’ai-je demandé à ChatGPT sur mon levain le mois dernier ? » (il cherche dans les conversations IA que vous conservez ; **Conserver mes conversations** pour ce site doit avoir été activé, ou les conversations importées)
- « Garde mes conversations Claude sur cet ordinateur. » (c’est à vous de l’activer : le cadenas sur claude.ai, ou **Paramètres du navigateur** → **Sites d’IA**)
- « Comment mettre mes notes dans un message sur Gemini ? » (activez **Ajouter ce que sait Hydor** pour ce site, appuyez sur sa pastille à côté de l’adresse, cochez des lignes et appuyez sur **Insérer dans la zone** ; vous l’envoyez vous-même)
- « Que garde un onglet privé, et que oublie-t-il ? » (les connexions, cookies et données de sites sont conservés à part et oubliés quand le dernier onglet privé se ferme ; ses pages ne figurent pas dans l’historique ; les téléchargements, les favoris et ce que vous enregistrez sont en revanche conservés)
- « Traduis cette page en anglais, et traduis toujours les pages en japonais. » (le bouton de traduction dans la barre d’adresse ; **Toujours traduire** se trouve dans **Paramètres du navigateur** → **Traduction** ; les mots de la page sont envoyés au modèle d’appoint)
- « Comment lire un article sans le superflu, avec une police plus grande ? » (le bouton en forme de livre dans la barre d’adresse, puis **Aa**)
- « Rends cet article plus facile à lire, avec des mots plus simples. » (clic droit sur la page → **Mots plus simples**, ou **Aa** dans la vue lecture ; **Facile à lire**, **Règle de lecture** et **Expliquer les mots difficiles** s’y trouvent aussi ; **Afficher l’original** rétablit les mots d’origine)
- « Enregistre cet article avec son PDF dans mon projet Thèse, et montre ce qui le cite. » (la pastille **Article** dans la barre d’adresse : **Enregistrer dans un projet**, **Cité par**)
- « Vérifie les affirmations de cet article. » (clic droit sur la page → **Vérifier les affirmations** ; c’est à vous d’appuyer, car cela envoie le texte de l’article au modèle d’appoint et les mots de chaque affirmation à votre moteur de recherche)
- « Pourquoi une affirmation indique-t-elle Preuves insuffisantes ? » (une affirmation n’est Confirmée qu’avec des citations mot pour mot de deux sites différents ; un seul site, des copies de l’article ou aucune citation la laissent à Preuves insuffisantes)
- « Arrête de proposer le mode Article sur ce site. » (clic droit sur la pastille **Article** → **Jamais sur ce site** ; **Paramètres du navigateur** → **Pages** retire un site de cette liste)
- « Mets en veille les onglets que je n’ai pas regardés depuis une heure, mais jamais ma messagerie. » (**Paramètres du navigateur** → **Pages** → **Mettre en veille les onglets inutilisés** et **Mettre en veille après** ; le cadenas du site de messagerie → **Ne jamais mettre ce site en veille**)
- « Comment afficher deux onglets côte à côte ? » (clic droit sur un onglet → **Ouvrir en vue partagée**, ou faites-le glisser vers le bord de la page)
- « Comment poser une seule question sur tous les onglets que j’ai ouverts sur les vélos électriques ? » (Ctrl+clic sur leurs lignes, ou utilisez le menu du groupe : **Poser une question sur ces onglets** ou **Poser une question sur ce groupe** ; les copies ne vont à un agent que lorsque vous le demandez)
- « Comment copier le texte d’une image sur une page web ? » (clic droit dessus → **Copier le texte de l’image** ; il est lu sur cet ordinateur)
- « Peux-tu supprimer l’arrière-plan d’une image que je vois sur un site ? » (clic droit dessus → **Supprimer l’arrière-plan**, à vous de le faire dans votre navigateur ; un agent peut le faire pour un fichier de sa session)
- « Comment voir si ce produit est moins cher ailleurs, et ce qu’en disent ses propriétaires ? » (clic droit sur la page du produit → **Vérifier ce produit**, à vous d’appuyer dans votre navigateur ; les agents ne peuvent pas l’exécuter, et cela envoie le nom et les chiffres du produit à votre moteur de recherche et des passages au modèle d’appoint)
- « Crée des cartes et un quiz à partir de cet article pour que je le retienne. » (clic droit sur la page → **M’interroger sur cette page**, à vous d’appuyer dans votre navigateur ; les agents ne peuvent pas l’exécuter, et cela envoie le texte de l’article au modèle d’appoint)
- « Crée des cartes de révision à partir de mes passages surlignés sur cette page. » (**Créer des cartes** dans la colonne **Points forts** ; les mots et les notes des passages surlignés sont envoyés au modèle d’appoint)
- « Où réviser mes cartes, et à quelle fréquence reviendront-elles ? » ([Étude](/study) : **Relecture** ; FSRS ramène chaque carte quand vous êtes sur le point de l’oublier)
- « Rappelle-moi quand j’ai des cartes à réviser. » (**Paramètres → Notifications → Étude → Cartes à réviser**, puis l’heure ; une notification par jour au plus, et seulement avec 5 cartes ou plus en attente)
- « Affiche les pages web en sombre, sauf un site. » (**Menu** → **Pages sombres**, puis le cadenas de ce site → **Pages sombres sur ce site**)
- « Peux-tu remplir cette candidature à partir de mon CV ? » (clic droit sur le formulaire → **Remplir ce formulaire** ; il répond à partir de votre profil, de vos notes et de vos documents, n’envoie jamais, et vous laisse le consentement, les numéros d’identité, le salaire et ce genre de choses)
- « Qu’envoie Remplir ce formulaire, et à quel modèle ? » (**Ce qui part** dans sa colonne le montre exactement)
- « Arrête de proposer Remplir ce formulaire sur ce site. » (**Pas sur ce site** dans sa colonne, ou le cadenas → **Proposer « Remplir ce formulaire » sur ce site**)
- « Comment télécharger d’un coup tous les PDF liés sur cette page ? » (clic droit sur la page → **Tout télécharger…**, laissez seulement **PDF** activé, puis **Télécharger**)
- « Comment obtenir uniquement les grandes photos d’une page de galerie ? » (**Tout télécharger**, puis **Minimum** sous **Largeur de l’image** et **Hauteur de l’image** ; **Inclure les tailles inconnues** garde celles qui n’ont pas été mesurées)
- « Comment enregistrer une page web entière sous forme d’image ou de PDF ? » (**Menu** → **Capture d’écran ou PDF** → **Capture d’écran de la page entière** ou **Enregistrer en PDF…** ; les deux vont dans Téléchargements)
- « Comment ranger mes favoris dans des dossiers avec l’IA, et qu’est-ce que cela envoie ? » (**Organiser avec l’IA** dans le panneau Favoris ; les titres et adresses de vos favoris, sans ce qui suit un ? ou un #, et les noms de vos dossiers sont envoyés au modèle d’appoint, uniquement quand vous appuyez sur **Organiser** ; **Annuler** les remet en place)
- « Comment retrouver un favori ? » (**Rechercher dans vos favoris** en haut du panneau Favoris)
- « Comment montrer à un agent exactement quelle partie d’une page modifier ? » (**Annoter** sur la page : choisissez des parties, dessinez, écrivez une note à côté de chacune, puis **Envoyer** ; l’agent reçoit une image avec vos marques ainsi que le sélecteur, les mots et le HTML de chaque partie choisie)
- « Où l’agent a-t-il trouvé le fichier et la ligne de la partie que j’ai marquée ? » (dans les source maps du serveur de développement de l’app web, uniquement pour les fichiers du dossier de l’app ; **Annoter une page** indique quand c’est possible)
- « Masque pour moi les vidéos recommandées sur ce site de vidéos. » (c’est à vous de le faire dans votre propre navigateur : cadenas → **Modifier ce site…**, écrivez-le, **Faire la modification**, puis **Garder** ; les agents ne peuvent pas modifier vos onglets)
- « Comment me débarrasser d’un encadré sur une page sans modèle ? » (cadenas → **Modifier ce site…** → **Choisir ce qu’il faut masquer**, cliquez dessus, **Garder**)
- « Un site que j’ai modifié ressemble de nouveau à ce qu’il était. » (il a peut-être changé ses pages : son cadenas marque la modification comme **Ne correspond plus** ; **La réécrire**, puis **Garder**)
- « Comment garder une page à lire plus tard, et où trouver la liste ? » (**Menu** → **Lire plus tard** → **Ajouter cette page**, ou clic droit → **Lire cette page plus tard** ; la liste se trouve dans ce panneau et sous les onglets)
- « Enregistre cette page dans mon projet Thèse. » (**Enregistrer**, avec **Thèse** choisi dans le **▾** à côté ; la copie se trouve dans les **Fichiers** du projet)
- « Importe mes favoris Chrome et Firefox dans la page Navigateur. » (ou : « Pourquoi ne puis-je pas importer mes favoris Safari ? »)
- « Retrouve la page où j’ai lu quelque chose sur la carrière de granit de Lindos. » (avec [Se souvenir de ce que disent les pages](/guide/web#remember-what-pages-say) activé, ils cherchent dans les mots des pages que vous lisez avec `reading_search`)
- « Active la mémorisation du contenu des pages, mais jamais pour example.com. » (ils vous disent où : **Paramètres** → **Pages** ; ce réglage est à vous de l’activer)
- « Importe mon historique Chrome dans la page Navigateur. » (ou : « Pourquoi ne puis-je pas importer mon historique Safari ? »)
- « Quelles extensions Chrome sont dans mon navigateur, et lesquelles fonctionnent aussi dans les navigateurs des agents ? »
- « Ajoute l’extension à l’adresse https://chromewebstore.google.com/detail/… à mon navigateur. » (l’app vous le demande d’abord, à chaque fois)
- « Garde seulement mon gestionnaire de mots de passe dans la barre d’outils, et les autres extensions dans le menu Extensions. » (l’épingle à côté de chaque extension dans le menu du bouton **Extensions**)
- « Remplis pour moi le formulaire de carte de bibliothèque sur riverside.example.org ; je regarde. » (son pointeur s’affiche dans la vue en direct à l’endroit où il clique et saisit)
- « Ouvre Notes sur mon Mac et commence une note avec la liste de courses du jour. »
- « Ouvre le Bloc-notes et note la liste de courses du jour. » (sous Windows ; la lueur autour de l’écran s’affiche pendant qu’il travaille, son anneau montre où il pointe, et Échap l’arrête)
- "Expliquez-moi comment arrêter le contrôle de l’ordinateur dans Tauri et pourquoi une session arrêtée doit demander à nouveau mon accord."

- "Vérifiez les autorisations de Tauri sans les demander et expliquez les vérifications sur l’appareil encore nécessaires."

- "Expliquez où Tauri sauvegarde un export de l’app et la différence avec un téléchargement dans le navigateur d’une session."

- « Pourquoi l’aperçu d’importation affiche-t-il encore l’ancien contenu ? » (il utilise la copie prise lors du choix du fichier ; choisissez-le de nouveau pour utiliser la version modifiée, sans envoyer son contenu à un agent)

- Comment annoter une page dans Tauri et quand faut-il recommencer ?
- Pourquoi une extension téléchargée a-t-elle été refusée, et ma version précédente est-elle toujours présente ?
- « Supprimer les données de alice.github.io me déconnecte-t-il de bob.github.io ? » (Non : les sites hébergés restent séparés.)

- Que deviennent mes extensions enregistrées lorsque j’ouvre la version préliminaire de Tauri ?

- "Comment imprimer une page dans Tauri sans conserver de copies temporaires ?"

Lorsque vous contrôlez une page diffusée, le clic droit ouvre le menu de Hydor. Les liens et images ouvrent de nouveaux onglets ; les liens privés restent privés. Dans un champ de texte actif, vous pouvez copier, couper, coller, tout sélectionner, annuler et rétablir. La préparation ne lit aucune valeur de champ. Copier et couper lisent uniquement le texte sélectionné à votre demande et refusent mots de passe, paiements, codes à usage unique et champs masqués. Coller demande au client au maximum 16 000 caractères ; un accès vide ou refusé ne change rien. Couper supprime seulement après confirmation de l’écriture dans le presse-papiers par le client ; l’annulation conserve le texte et le découpage peut être annulé. Le serveur ne peut pas vérifier le presse-papiers système du client. Les autorisations à usage unique expirent sous 30 secondes et refusent les changements de champ, sélection, document, défilement, vue ou contrôle. Pour une vidéo ou un son, utilisez **Lecture**/**Pause**, **Couper le son**/**Réactiver le son**, **Boucle** et **Afficher les commandes** dans l’onglet Navigateur d’une session ou dans le navigateur personnel de Tauri, tant que vous avez le contrôle. Si le lecteur, la source ou l’état de lecture change, rouvrez le menu. L’incrustation vidéo, les actions sur les fichiers multimédias et les autres actions d’IA restent en attente dans l’aperçu Tauri.

- Comment ouvrir un lien depuis le menu contextuel du navigateur diffusé ?

Relâcher un appui long après l’ouverture du menu ne clique pas sur la page en dessous.


- Que se passe-t-il si l’accès au presse-papiers est refusé lorsque je coupe du texte ?

Les éditeurs de texte enrichi proposent les mêmes actions, y compris avec une mise en forme imbriquée et dans les composants de la page. Si leur texte ou leur structure change, vous devez rouvrir le menu. Le texte que vous saisissez reste masqué dans la vue de l’agent, y compris dans le nom de l’éditeur tiré de son contenu.

- Comment modifier du texte enrichi dans le navigateur diffusé sans partager le texte collé avec l’agent ?

La même règle de confidentialité s’applique aux éditeurs du document entier, pour la saisie directe comme pour les actions du menu.

Les champs actifs des cadres de même origine ou de processus distincts proposent le menu de modification. Le déplacement, la navigation, le remplacement ou la perte de contrôle du cadre invalide son menu. La saisie et les actions du menu utilisent des marqueurs de confidentialité propres au cadre. Les cadres imbriqués utilisent les mêmes règles de modification et de confidentialité. Les tests de l’application empaquetée restent à effectuer.

- Pourquoi faut-il rouvrir le menu lorsqu’un cadre intégré change ?

Les liens intégrés utilisent leur adresse de base, y compris dans les cadres autonomes.

Dans les vues en direct, interagir avec un volet active son propre onglet de navigateur pour que les champs intégrés reçoivent vos clics et votre saisie.

Lorsque vous passez à un volet de navigateur diffusé, Hydor attend brièvement son affichage avant d’envoyer votre premier clic. Si la page change ou si l’agent reprend le contrôle, la saisie s’arrête. Si la page n’est pas prête, réessayez.

- Pourquoi dois-je réessayer mon premier clic après avoir changé de volet de navigateur ?

Si vous saisissez une autre adresse après le chargement d’une page, la page chargée reste dans votre historique même si son affichage attendait encore une mise à jour. Les onglets privés ne conservent toujours aucun historique.

- La page précédente disparaît-elle de l’historique si je saisis rapidement une autre adresse ?

- « Remplissez le formulaire de la bibliothèque en une étape groupée ; je regarde. »

- Comment mettre une vidéo en pause ou couper son son dans l’onglet Navigateur de ma session ?

Dans votre navigateur personnel, le menu de la page diffusée propose aussi **Ajouter cette page aux favoris** et **Lire cette page plus tard**, avec vos listes existantes. Avec du texte ordinaire sélectionné, **Demander** ouvre le panneau avec jusqu’à 4 000 caractères sélectionnés ; rien n’est envoyé avant l’envoi de votre question. La traduction démarre au clic dans le menu et utilise jusqu’à 5 000 caractères sélectionnés. Les onglets privés n’affichent pas Demander ; vous pouvez toujours ajouter explicitement un favori, garder la page pour plus tard ou traduire les mots sélectionnés. L’action reste liée à l’onglet capturé et s’arrête si la page se recharge, si le contrôle change ou si vous fermez la page Navigateur.

- Comment citer les mots sélectionnés dans Demander sans encore envoyer de question ?

Les panneaux de Navigateur et Fichiers s’ouvrent sans glissement lorsque l’app est masquée, afin d’être prêts à votre retour. Votre choix d’animation reste appliqué au premier plan.

- Pourquoi le panneau Demander s’ouvre-t-il sans animation quand je reviens dans l’app ?
- “Le navigateur de cette version démarre-t-il avant que je l’ouvre ?”
- « Aidez-moi à faire de Hydor Tauri le navigateur par défaut de mon Mac. » (confirmez vous-même la boîte de dialogue du système)

- “Ouvrez le navigateur de cette session pour que je puisse prendre la main et choisir un fichier ; attendez que je vous rende la main.”

- "Comment approuver une extension pour les profils de tâches nommés ?"

- « Les extensions approuvées pour les tâches fonctionnent-elles aussi sans fenêtre de bureau sur le serveur ? »

- "Pourquoi le badge de l’extension est-il masqué dans cet onglet ?"

- Pourquoi ma requête a-t-elle été bloquée après un échec de vérification des autorisations ou un changement de propriétaire de l’onglet ?

- Pourquoi l’app gère-t-elle Hydor browser filters et quels éléments sont déjà connectés dans la version candidate de Tauri ?
