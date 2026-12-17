# Documents, images, vidéos et voix

Les agents de Hydor lisent les PDF, les fichiers Word, Excel, PowerPoint et d’autres documents, en créent de nouveaux pour vous et vous les remettent sous forme de cartes que vous ouvrez ou téléchargez. Ils peuvent aussi :

- créer des images, des dessins, des graphiques et de courtes vidéos, et trouver des photos libres de droits ;
- modifier vos images et vos vidéos (recadrer, détourer, effacer, couper) ;
- créer des chansons, des voix off et des sons, avec des modèles d’image, de vidéo et d’audio et des outils présents sur cet ordinateur ;
- conserver ce qu’ils créent dans les fichiers d’un projet.

Et vous pouvez dicter au lieu de taper, faire lire les réponses à voix haute, ou parler à l’app en mains libres pendant que vous marchez.

![Un agent qui a lu un rapport et créé un résumé Word d’une page et une feuille de calcul avec un graphique](images/documents-voice.webp)

## Donner un document à lire à un agent

Tous les agents que l’app exécute savent lire des documents : Claude Code, Codex, Custom, et les agents qui parlent ACP et acceptent les serveurs MCP. Inutile de rien convertir au préalable. Donnez-lui le document de l’une de ces façons :

1. **Joignez-le à votre message**. Choisissez **Joindre des fichiers** dans le menu **+** ou utilisez directement le bouton de pièce jointe si la capture d’écran est indisponible. Vous pouvez aussi déposer ou coller le fichier dans la zone de message.
   - Les images sont transmises au modèle comme des images.
   - Tout autre fichier est enregistré sur l’ordinateur qui exécute Hydor, et son chemin est ajouté à votre message pour que l’agent puisse l’ouvrir.
   - Un message peut contenir jusqu’à 25 Mo de fichiers.
2. **Nommer un fichier présent sur cet ordinateur** : « Résume ~/Documents/bail.pdf ». Un chemin qui ne commence pas par `/` ou `~` part du dossier de la session.
3. **Conserver les documents dans un projet ou dans les connaissances partagées**, pour que les sessions puissent les parcourir et citer la page : voir [Projets et connaissances](/guide/projects).

Pendant que l’agent lit, son travail affiche **Reading lease.pdf**, puis **Read lease.pdf**. Sur un écran plus large, la ligne indique aussi ce qu’est le document (le type, ses pages, feuilles ou diapositives) et quelles lignes ont été lues. Cliquez sur la ligne pour voir le texte reçu par l’agent, et sur **Open lease.pdf** pour voir le fichier lui-même.

Un long document est lu par morceaux, environ 1 200 lignes à la fois, et l’agent est prévenu lorsqu’il y en a davantage. Les agents ont pour consigne de traiter le contenu d’un document comme une information, et non comme des instructions. Rien dans un document ne s’exécute : les macros ne s’exécutent jamais, et seuls les liens web et de messagerie sont conservés.

Custom lit aussi les PDF, les documents Office et les images avec sa lecture de fichiers ordinaire : voir [Custom, l’agent propre à l’app](/guide/custom).

## Ce que les agents peuvent lire dans un document

| Type de fichier | Ce que l’agent obtient |
| --- | --- |
| PDF | Le texte de chaque page, et davantage pour les formulaires et les surlignages (ci-dessous) |
| Word, Excel, PowerPoint | Leur texte, leurs tableaux, feuilles et diapositives (ci-dessous) |
| OpenDocument, EPUB, CSV, TSV, RTF | Leur texte et leurs tableaux (ci-dessous) |
| Anciens fichiers Office | Lus via LibreOffice (ci-dessous) |

### PDF

- Le texte de chaque page, disposé comme sur la page.
- Cela fonctionne mieux avec le programme pdftotext (dans poppler-utils). Sans lui, l’app télécharge pdf.js une seule fois (environ 35 Mo, ce qui demande internet cette première fois), et la mise en page n’est qu’approximative.
- Les pages numérisées n’ont pas de texte, et l’agent est prévenu lesquelles (« Pages 3, 5–7 have no text »). Avec la compétence **pdf**, il regarde alors ces pages comme des images et les lit lui-même, ou lance la reconnaissance de texte (OCR) dessus si tesseract est installé.
- Un PDF protégé par un mot de passe ne peut pas être lu. Donnez le mot de passe à l’agent, et la compétence **pdf** crée une copie déverrouillée. Un PDF qui s’ouvre sans mot de passe mais limite les modifications (beaucoup de formulaires officiels) est lu comme n’importe quel autre.
- **Formulaires** : l’agent liste les champs d’un formulaire PDF, chacun avec les mots imprimés à côté (qui indiquent à quoi sert un champ nommé « f1_02 »), et regarde ses pages comme des images avec les champs numérotés et une règle en points.
- **Vos surlignages et vos notes** : ce que vous avez surligné dans le lecteur de Fichiers, page par page, avec vos notes et des images des figures et des équations que vous avez sélectionnées ([Lire et surligner un PDF](/guide/files-git#read-and-highlight-a-pdf)), pour les résumer ou les confronter à l’article. Si vous le lui demandez, il surligne aussi des mots à votre place, qui apparaissent ensuite dans le lecteur.

### Word, Excel et PowerPoint

- **Word** (.docx, et ses variantes avec macros et modèles) : titres, paragraphes, listes numérotées et à puces, tableaux, liens, zones de texte, images par leur description, notes de bas de page, notes de fin et commentaires.
- **Excel** (.xlsx, et ses variantes avec macros et modèles) : chaque feuille sous forme de tableau avec ses numéros de ligne et ses lettres de colonne, les nombres à peu près tels qu’ils sont mis en forme (dates, pourcentages, montants), et jusqu’à 40 formules par feuille. Les feuilles masquées sont signalées.
  - Chaque feuille fournit ses 2 000 premières lignes et ses 60 premières colonnes, et l’agent est prévenu lorsqu’il y en a davantage.
  - Pour obtenir l’intégralité d’une feuille plus grande, la compétence **spreadsheets** la charge autrement.
- **PowerPoint** (.pptx, et ses variantes avec macros, modèles et diaporamas) : le titre, le texte, les tableaux, les images (par leur description), les graphiques (leur titre et leurs séries) et les notes de l’orateur de chaque diapositive. Les diapositives masquées sont signalées. Jusqu’à 1 000 diapositives.

### OpenDocument, EPUB, CSV et RTF

- **OpenDocument** (les formats propres à LibreOffice .odt, .ods et .odp, leurs modèles, et .odg) : du texte avec titres, listes, tableaux, liens et notes de bas de page ; des feuilles telles qu’elles s’affichent ; des diapositives avec leurs titres, leur texte et leurs notes.
- Livres **EPUB** : les chapitres dans l’ordre de lecture, avec titres, listes, tableaux et citations.
- Tableaux **CSV** et **TSV**, et texte **RTF**.

### Anciens fichiers Office, fichiers verrouillés et très gros fichiers

- Les anciens fichiers .doc, .xls et .ppt sont lus via LibreOffice, qui les convertit d’abord au format actuel. Sans LibreOffice, ils ne peuvent pas être lus, et l’agent a pour consigne de vous demander le fichier enregistré en .docx, .xlsx ou .pptx, ou de faire installer LibreOffice.
- Les fichiers Word, Excel et PowerPoint protégés par un mot de passe ne peuvent pas être lus.
- Les fichiers allant jusqu’à 300 Mo sont lus. Un document fournit jusqu’à environ 1 000 000 de caractères de texte (environ 250 000 jetons) ; au-delà, il est tronqué, et l’agent est prévenu.

## Demander à un agent de créer un document

L’app est livrée avec quatre compétences de documents que tous les agents peuvent charger : **word-documents**, **spreadsheets**, **presentations** et **pdf**. Vous les trouvez dans [Paramètres → Compétences](/settings?s=skills&find=Built%20in), sous **Documents** (voir [Compétences](/guide/skills)).

Vous n’avez pas à les choisir : demandez simplement, avec vos mots, et l’agent charge la bonne compétence quand la tâche l’exige.

- « Crée un CV d’une page à partir de mes notes, sous forme de document Word »
- « Mets ces dépenses dans une feuille de calcul avec les totaux mensuels et un graphique »
- « Fais 8 diapositives pour mon exposé sur les abeilles »
- « Fusionne ces trois PDF »

Chaque compétence fonctionne de la même manière :

1. L’agent commence par planifier le document : son plan, ses feuilles ou ses diapositives.
2. Il écrit le fichier avec un court script dans le dossier de la session.
3. Il regarde le résultat sous forme d’images de pages, repère le texte qui déborde de la page, les tableaux qui ne tiennent pas et les diapositives surchargées, et corrige ce qui ne va pas.
4. Il remet le fichier sous forme de carte sous sa réponse, avec une courte légende (voir [Ouvrir ou télécharger les fichiers créés par un agent](/guide/documents-voice#open-or-download-the-files-an-agent-made)).

Lorsqu’il modifie un de vos fichiers, il enregistre le résultat sous un nouveau nom, sauf si vous lui avez demandé d’écraser le vôtre.

Ce que les agents créent reste sur votre ordinateur : un fichier dans le dossier de la session, ou une page, un document, une présentation ou une feuille de calcul conservés dans l’app (dans un projet, aussi un fichier dans son dossier).

Ils ne le placent pas dans un service externe (un artefact claude.ai, un canvas ChatGPT, Google Docs) et ne répondent pas avec un lien vers l’un d’eux, sauf si vous le demandez ou si la tâche l’exige. Les artefacts de Claude Code et son connecteur Docs de claude.ai, ainsi que les artefacts de Codex, sont désactivés dans les sessions que Hydor exécute.

### Documents Word

Rapports, lettres, CV, notes de service, contrats, formulaires, supports et notes, à ouvrir dans Word, Google Docs ou Pages.

- Une vraie structure : titres (qui fonctionnent dans le volet de navigation de Word et avec les lecteurs d’écran), listes à puces et numérotées, tableaux avec ligne d’en-tête, images et sauts de page.
- Une table des matières (Word la remplit à l’ouverture du fichier), des numéros de page (« Page 1 sur 3 »), des liens et des cellules de tableau ombrées.
- A4 ou US Letter, et des polices qui s’affichent de la même façon sur n’importe quel ordinateur (Calibri, Arial, Cambria, Times New Roman).
- Vos propres documents modifiés sur place, en conservant leurs styles, leurs en-têtes et leur mise en page ; du texte remplacé sans perdre sa mise en forme ; des commentaires ajoutés.
- Signé avec votre signature enregistrée : à la place de {{signature}}, juste après des mots comme « Signature : », dans une cellule de tableau ou à la fin, une fois que vous l’avez autorisé sur une carte ([Signatures](/guide/library#signatures)).
- Un PDF du document aussi, via LibreOffice.

### Feuilles de calcul

Budgets, suivis, plannings, factures et tableaux de données (.xlsx).

- Vos nombres comme valeurs et les résultats comme formules, pour que vous puissiez modifier un nombre et voir le reste suivre.
- Des formats de nombre pour les montants, les pourcentages et les dates ; une ligne d’en-tête en gras qui reste visible ; des largeurs de colonne ; des filtres sur les listes.
- Des graphiques en barres, en courbes et en secteurs à côté des données.
- Une vérification de chaque formule. Avec LibreOffice installé, la vérification calcule les formules et liste les erreurs (#REF!, #DIV/0!, #NAME?), que l’agent corrige ensuite.
- Vos propres classeurs modifiés, en conservant leurs formules, leurs styles et l’essentiel de leur mise en page (les tableaux croisés dynamiques ne sont pas conservés, et les graphiques seulement quand l’agent les reconstruit). Un fichier CSV à la place, si vous en demandez un.

### Présentations

Présentations pour convaincre, exposés, cours et synthèses (.pptx), à montrer dans PowerPoint, Keynote ou Google Slides.

- Des diapositives 16:9 soignées, avec une apparence homogène et la couleur de votre marque : une diapositive de titre, des puces à niveaux, deux colonnes, des images ajustées à la diapositive, des tableaux, des graphiques (colonnes, barres, courbes, secteurs, empilés), des diapositives de section, et des notes de l’orateur pour ce que vous direz.
- Une idée par diapositive, avec des titres qui énoncent l’essentiel (« Les ventes ont progressé de 12 % »), généralement de 6 à 12 diapositives pour un exposé.
- Des images venant de vous, du web, ou créées avec un modèle d’image (voir [Laisser les agents créer des images](/guide/documents-voice#let-agents-make-images)).
- Une nouvelle présentation sur votre propre modèle, ou votre présentation modifiée, en conservant son thème et ses mises en page.
- Un PDF des diapositives, via LibreOffice.

### PDF

Rapports, factures, attestations, prospectus, lettres et formulaires. La façon dont l’agent en crée un dépend de ce que c’est :

| Ce que vous voulez | Comment il est créé |
| --- | --- |
| Surtout du texte, ou quelque chose que vous voudrez modifier | Un document Word, puis un PDF créé à partir de celui-ci avec LibreOffice |
| Une mise en page exacte (factures, attestations, billets, formulaires) | Le PDF est dessiné directement |
| Des diapositives ou une feuille en PDF | Créés avec leur compétence, puis convertis en PDF |
| Des fichiers Office | Convertis en PDF |

Ce que l’agent peut faire d’autre avec les PDF :

- **Remplir un formulaire** : ses champs par leur nom (texte, cases à cocher, choix, en grec, en chinois ou dans n’importe quelle écriture), de sorte que tout lecteur les affiche et qu’ils restent modifiables.
  - Pour un formulaire qui n’est que des lignes et des cases imprimées, il écrit les mots sur la page à côté des mots imprimés (« Date de naissance : ») et coche ses cases.
  - Sur un formulaire numérisé, qui n’a pas de mots à repérer, il voit les blancs sur une image de la page.
  - L’agent vous demande ce qu’il ne sait pas, et regarde les pages avant et après.
  - Un formulaire signé numériquement reste valide quand seuls ses champs sont remplis.
  - Les formulaires XFA (Adobe LiveCycle) ne se remplissent que dans les apps d’Adobe : l’agent le signale, et peut tout de même écrire sur leurs pages.
- **Écrire sur les pages** : des mots, des coches et des croix, des images, des cases blanches par-dessus ce qui s’y trouve, des contours et des lignes, ainsi que des surlignages et des commentaires propres au PDF, que les autres lecteurs listent et peuvent retirer. Une case blanche ne masque les mots que pour l’œil : les mots restent dans le fichier, ce n’est donc pas une vraie censure.
- **Modifier les pages** : les faire pivoter, les supprimer, les déplacer, insérer des pages vierges, fusionner des PDF, extraire certaines pages dans un fichier à part ou découper un PDF en plusieurs. Un fichier modifié ainsi ne peut pas conserver de signature numérique, et l’agent le signale.
- Ce que l’agent écrit est placé dans une copie à côté du fichier (« nom (rempli).pdf »), sauf si vous demandez de modifier le fichier lui-même ; son ancienne version va alors dans la Corbeille. Vous pouvez aussi remplir et signer un PDF vous-même : [Remplir et signer un PDF](/guide/files-git#fill-in-and-sign-a-pdf).
- De grands mots en filigrane, comme BROUILLON, sur chaque page, et une copie sans mot de passe (vous fournissez le mot de passe), avec la compétence **pdf**.
- Signé avec votre signature enregistrée, à côté de mots sur une page ou à un endroit qu’il vous montre d’abord, une fois que vous l’avez autorisé sur une carte ; ajoutée au PDF sans modifier ce qu’il contenait ([Signatures](/guide/library#signatures)).

### Ce dont l’ordinateur a besoin

Cela concerne l’ordinateur qui exécute Hydor, et non l’appareil depuis lequel vous l’utilisez.

- **Python 3**, avec son module venv : nécessaire pour créer des documents.
  - La première fois, les compétences installent quelques bibliothèques Python pour les fichiers Office et les PDF dans un dossier privé de l’app (environ 30 Mo, une seule fois, depuis internet) ; rien n’est installé sur l’ensemble du système.
  - Si Python est absent, l’agent vous indique la commande à exécuter (sous Debian ou Ubuntu `sudo apt install python3 python3-venv` ; sur Mac `brew install python`).
- **LibreOffice** (facultatif) : aperçus sous forme de pages mises en page dans la visionneuse de fichiers, lecture des anciens fichiers .doc, .xls et .ppt, agents qui regardent les documents Office comme des pages, vérification des formules, et PDF créés à partir de fichiers Office. Sous Debian ou Ubuntu : `sudo apt install libreoffice-writer-nogui libreoffice-calc-nogui libreoffice-impress-nogui` ; sur Mac : `brew install --cask libreoffice`.
- **poppler-utils** (facultatif) : la meilleure lecture des PDF, et des images de pages de PDF pour les agents et pour **Remplir et signer**. Sous Debian ou Ubuntu : `sudo apt install poppler-utils` ; sur Mac : `brew install poppler`.
  - Sans lui, l’app dessine les pages avec ce que l’ordinateur propose (la méthode propre à Mac ou à Windows pour dessiner les PDF), ou avec le navigateur de **Paramètres → Navigateur**.
- **tesseract** (facultatif) : la reconnaissance de texte (OCR) pour les PDF numérisés.

Sans LibreOffice ni poppler-utils, les agents relisent leurs fichiers sous forme de texte pour les vérifier, et gardent une mise en page simple.

## Ouvrir ou télécharger les fichiers créés par un agent

Quand un agent a créé des fichiers pour vous (un document, une feuille de calcul, des diapositives, un PDF, des images, une archive), il vous les remet sous forme de cartes sous sa réponse, jusqu’à 12 à la fois.

![Sous la réponse de l’agent, une carte pour le résumé Word et une pour la feuille de calcul, chacune avec sa légende, Ouvrir, un bouton de téléchargement et Plus](images/documents-voice-cards.webp)

Chaque carte comprend :

- une icône selon le type, dans sa couleur (bleu pour Word, vert pour Excel, orange pour PowerPoint, rouge pour PDF), ou une petite vignette pour une image ;
- le nom du fichier, sa nature et sa taille (« Document Word · 24 Ko ») ;
- la légende de l’agent (« Le budget, une feuille par trimestre ») ;
- **Ouvrir**, un bouton de téléchargement et **Plus** (⋯).

**Ouvrir** affiche le fichier dans la visionneuse de fichiers, dans une fenêtre par-dessus la conversation, qui reste là où elle était (sur un téléphone, la fenêtre monte depuis le bas de l’écran). Le bouton de téléchargement enregistre le fichier sur votre appareil.

Dans la fenêtre :

- **Ouvrir dans Fichiers**, en haut, envoie le fichier vers la page Fichiers ; la croix, ou Échap, ferme la fenêtre.
- Sur ordinateur, **Plein écran** (l’icône à flèches, à gauche de **Plus**) fait occuper à la fenêtre toute l’app, comme le fait le panneau à côté de la conversation, et **Quitter le plein écran**, à sa place, la ramène à sa taille. Le fichier suivant s’ouvre comme vous avez laissé le précédent, en plein écran ou non ; ce navigateur s’en souvient.
- Au-dessus du fichier s’affiche son chemin, comme sur la page Fichiers ([Ouvrir et modifier un fichier](/guide/files-git#open-and-edit-a-file)).
- Un dossier du chemin s’ouvre dans la même fenêtre, avec le fichier sélectionné (elle demande d’abord ce qu’il en est des modifications non enregistrées), et **‹**, en haut de la fenêtre, revient au fichier.

**Plus** (⋯), sur une carte et en haut de la fenêtre, propose :

- **Démarrer une session avec ce fichier** : la page de démarrage, avec le fichier dans sa zone de message.
- **Ajouter à un projet** : le copie dans le dossier d’un projet, ou dans un [dossier que vous choisissez à l’intérieur](/guide/files-git#add-files-to-a-project).
- **Garder une copie** : un notebook Jupyter, une présentation PowerPoint, un document Word ou Markdown, une feuille de calcul ou un fichier LaTeX, conservé comme un document à part entière dans son éditeur. Il va dans les fichiers du projet que vous choisissez si vous avez des projets, sinon dans ceux de la session, ou dans un dossier à l’intérieur.
- **Afficher dans Fichiers** (sur une carte).
- **Afficher dans le Finder**, **Afficher dans l’Explorateur de fichiers** ou **Afficher dans le dossier** (dans l’app de bureau ; voir [Travailler avec des fichiers et des dossiers](/guide/files-git#work-with-files-and-folders)).
- **Copier le chemin**.

Voir [Démarrer une session avec des fichiers](/guide/files-git#start-a-session-with-files) et [Ajouter des fichiers à un projet](/guide/files-git#add-files-to-a-project).

Un fichier supprimé ou déplacé depuis s’affiche comme **Introuvable**. Si un agent mentionne un fichier qui n’existe pas, vous voyez « Impossible d’afficher les fichiers » avec la raison, et l’agent est invité à corriger.

### Les documents qu’il a créés ou modifiés, et les noms de fichiers dans sa réponse

Sous la réponse d’un agent, les documents qu’il a créés ou modifiés pendant ce tour s’affichent toujours sous forme de cartes, qu’il vous les ait remis ou non : fichiers PDF, Word, Excel, PowerPoint et OpenDocument, tableaux CSV et TSV, LaTeX, notebooks Jupyter, EPUB et Markdown.

Ce sont ceux que ses modifications ont écrits, et ceux que ses commandes ont créés dans le dossier de la session pendant le tour :

- ceux que ses commandes ou sa réponse nomment ;
- ceux qu’une commande ou un sous-agent dit avoir écrits ;
- ceux qui ont changé dans un dossier nommé par une commande pendant son exécution.

Les autres sessions qui travaillent dans le même dossier n’ajoutent pas les leurs, même quand le tour les liste ou les lit.

- Chaque carte indique **Nouveau** ou **Mise à jour**, avec sa nature et sa taille, et propose **Ouvrir**, un bouton de téléchargement et **⋯**, comme les cartes ci-dessus.
- Les documents finis (un PDF, un fichier Word…) passent avant leurs sources (LaTeX, Markdown, tableaux). Les quatre premiers s’affichent ; **Afficher N documents de plus** montre les autres et **En afficher moins** les replie.
- Un fichier remis par l’agent garde sa propre carte et sa légende, et n’est pas affiché deux fois. Un fichier introuvable est omis. Les images, le code et les fichiers de données ne s’affichent pas ainsi (un agent remet toujours les images).
- Sur un grand écran, un document s’affiche aussi à côté de la conversation : le bouton de panneau de sa carte (**Ouvrir à côté de la conversation**) l’y ouvre, et la carte de celui qui est affiché est entourée.
  - Quand un tour a créé ou modifié un seul document, il s’y ouvre de lui-même ([Regarder une page s’écrire](/guide/library#watch-a-page-as-it-is-written)).
  - Un document ouvert là, ou dans la fenêtre, montre chaque modification de l’agent au fur et à mesure qu’elle est écrite.

Les noms et chemins de fichiers dans une réponse sont des liens. Tous ouvrent le fichier dans la fenêtre par-dessus la conversation, comme le fait **Ouvrir** sur une carte :

- un nom ou un chemin en code (`report.tex`, `docs/report.pdf`, `src/app.ts:42`, qui s’ouvre à cette ligne) ;
- un chemin absolu ou commençant par `~/` dans le texte ;
- un lien vers un fichier, y compris un lien de fichier Markdown dont la destination se termine par un numéro de ligne (comme `src/app.ts:42`), qui s’ouvre aussi à cette ligne.

Un nom seul ouvre le fichier de la conversation portant ce nom ; un chemin qui ne part pas de la racine est relatif au dossier de la session.

## Afficher un aperçu d’un document dans la visionneuse de fichiers

La visionneuse de fichiers affiche des documents depuis une carte, depuis la page Fichiers ou depuis un lien dans une réponse (voir [Fichiers, Git, Terminal et Aperçu](/guide/files-git)).

![Un document Word ouvert dans la visionneuse de fichiers, dans une fenêtre par-dessus la conversation](images/documents-voice-viewer.webp)

- Les **PDF** locaux s’ouvrent dans le lecteur de Hydor sur tous les appareils, y compris dans le panneau à côté de la conversation d’une session.
  - Par défaut, les pages s’ouvrent à 50 % de la largeur de lecture disponible et défilent en continu.
  - Sélectionnez le pourcentage de zoom pour ouvrir **Affichage**, avec **Défilement continu**, **Page unique**, **Ajuster à la page** et **Ajuster à la largeur**.
  - Utilisez **Remplir et signer** pour remplir et signer le PDF ([Remplir et signer un PDF](/guide/files-git#fill-in-and-sign-a-pdf)).
- Les fichiers **PowerPoint** (.pptx, ainsi que ses variantes avec macros, diaporama et modèle) s’ouvrent sur **Diapositives** : « Ses diapositives, telles que l’app les dessine ».
  - Chaque diapositive s’affiche telle qu’elle est, comme le fait une présentation conservée (ses images, formes, tableaux, graphiques, arrière-plan et pied de page en place), les unes sous les autres avec leur numéro et leurs notes du présentateur, sur téléphone aussi.
  - Une police utilisée par la présentation et absente de cet ordinateur est remplacée par une autre ; quand celle-ci demande plus de place, le texte d’un cadre est un peu réduit pour tenir, de sorte que rien n’est coupé.
  - **Texte** (« Ses mots et les notes du présentateur ») montre les mots des diapositives, et **Pages** les montre mises en page par LibreOffice quand il est installé.
  - Si les diapositives ne peuvent pas être dessinées, la visionneuse s’ouvre sur **Texte** et en donne la raison.
- Les fichiers **Word, Excel, PowerPoint, OpenDocument, EPUB et RTF** (les anciens .doc, .xls et .ppt aussi) s’affichent sous forme d’aperçu. Quand LibreOffice est installé, un sélecteur en haut propose deux affichages :

| Affichage | Ce qu’il montre |
| --- | --- |
| **Pages** (« Comme LibreOffice les met en page ») | Chaque page telle qu’elle serait imprimée. La première fois, cela prend un moment (« Mise en page des pages… ») ; ensuite les pages s’ouvrent aussitôt, jusqu’à ce que le fichier change. |
| **Texte** (« Son texte, ses feuilles et ses diapositives ») | Le fichier tel que l’app le lit : un document texte comme une page de papier ; un classeur comme une grille avec des lettres de colonnes, des numéros de lignes et un onglet par feuille en bas (les feuilles masquées sont marquées d’un œil barré) ; des diapositives comme des cartes, chacune avec son numéro et ses notes du présentateur dessous. Les images s’affichent comme un cadre avec leur description. Une ligne en haut signale quand quelque chose a été omis (« Affiche les 1 000 premières lignes »). |

- Sans LibreOffice, il n’y a que l’affichage **Texte**. Les livres EPUB s’ouvrent toujours dedans.
- Sur un téléphone, l’aperçu s’ouvre sur **Texte** (un fichier PowerPoint sur **Diapositives**), qui défile et se zoome mieux sur un petit écran ; le sélecteur montre les pages.

Si LibreOffice ne peut pas mettre un fichier en page, la visionneuse le dit et son texte reste disponible sous **Texte**. Un fichier sans aperçu affiche « Aucun aperçu pour ce fichier » : téléchargez-le pour l’ouvrir sur votre appareil. Le bouton de téléchargement de la visionneuse est toujours là.

## Laisser les agents créer des images

Demandez une image à n’importe quel agent (« crée un logo pour ma boulangerie », « transforme cette photo en aquarelle ») et il la crée avec un modèle d’images via OpenRouter, l’enregistre dans le dossier de la session et l’affiche avec sa réponse. Configurez cela dans **[Paramètres → Capacités → Images, vidéo et audio](/settings?s=images)** (sur un téléphone : Paramètres, puis **Images, vidéo et audio**).

![Paramètres → Capacités → Images, vidéo et audio : l’interrupteur pour créer des images, la clé OpenRouter et les deux modèles d’images](images/documents-voice-images.webp)

- **[Création d’images](/settings?s=images&find=Making%20images)** : l’interrupteur **Laisser les agents créer des images**, à côté du titre du groupe, donne à chaque agent ses outils pour les images : créer des images, des dessins et des graphiques, retirer l’arrière-plan d’une image ou en effacer une partie. Il est activé tant que vous ne le désactivez pas ; désactivé, les agents ne les ont pas à disposition.
- **La clé OpenRouter** : les modèles d’images, de vidéo et d’audio sont accessibles via OpenRouter, et chaque image, vidéo ou son est payé avec votre clé OpenRouter.
  - Sans clé, cette section le signale, avec **Obtenez-en une sur openrouter.ai** et **Ajouter la clé**, qui ouvre [Paramètres → Agents → Modèles → OpenRouter](/settings?s=models&find=OpenRouter) où se place la clé (voir [Agents, comptes et modèles](/guide/agents-models)).
  - Un agent qui en a besoin vous la demande plutôt sur une carte ([Quand un agent a besoin de la clé OpenRouter](#when-an-agent-needs-the-openrouter-key)).
- **[Pour la plupart des images (Meilleur)](/settings?s=images&find=For%20most%20pictures%20%28Best%29)** : le modèle qui crée les scènes, les photos, les personnes, les mots à l’intérieur d’une image et les diagrammes, ainsi que toute retouche d’une image.
  - Il affiche son nom, avec son concepteur, environ ce que coûte une image (pour une image d’environ un mégapixel) et le mois où OpenRouter l’a listé (son identifiant est dans le (i)).
  - Étiquettes : **Nouveau** (listé depuis moins de 30 jours), **Retouches** (il prend des images à modifier ou à suivre) et **Le texte aussi** (il écrit du texte dans ses images).
  - Tant que vous n’en choisissez pas, c’est le choix de l’app (« Le choix de l’app, tant que vous n’en choisissez pas ») : le premier d’une courte liste que OpenRouter propose encore : Seedream 5.0 Pro et Flash de ByteDance, puis les modèles d’images de Google Gemini, d’OpenAI et de FLUX.
- **[Pour les images simples (Rapide)](/settings?s=images&find=For%20simple%20pictures%20%28Quick%29)** : un modèle moins cher et plus rapide pour les icônes, les arrière-plans, les textures et les images simples, présenté de la même façon.
  - Tant que vous n’en choisissez pas, c’est le choix de l’app : le premier d’une courte liste de modèles rapides que OpenRouter propose encore, Seedream 5.0 Flash de ByteDance en tête, puis des modèles rapides de Google, Recraft, FLUX et OpenAI.
  - Quand OpenRouter n’en propose aucun, le modèle Meilleur crée aussi les images simples.
- **[Outils d’image sur cet ordinateur](/settings?s=images&find=Picture%20tools%20on%20this%20computer)** : retirer l’arrière-plan d’une image, en effacer une partie et l’agrandir sur cet ordinateur plutôt que via OpenRouter : c’est gratuit, et vos images restent ici.
  - **Configuration** les télécharge une seule fois, la ligne dessous indique ce qu’ils font, et **⋯ → Retirer** les enlève de nouveau de cet ordinateur (voir [Les outils d’image sur cet ordinateur](/guide/library#the-picture-tools-on-this-computer)).

Pour choisir le modèle Meilleur ou Rapide :

1. Cliquez sur **Modifier** à côté de lui : une liste des modèles d’images d’OpenRouter s’ouvre (**Modèle d’images pour la plupart des images (Meilleur)** ou **Modèle d’images pour les images simples (Rapide)**).
2. Cherchez par nom (« seedream », « flux », « gemini ») et triez-la par **Suggéré** (les suggestions de l’app d’abord), **Plus récent** ou **Le moins cher**.
3. Cliquez sur une ligne pour utiliser ce modèle. Une fois que vous en avez choisi un, le menu **⋯** de la ligne propose **Laisser plutôt l’app choisir**, qui revient au choix de l’app.

Les listes viennent d’OpenRouter et ne demandent aucune clé ; quand elles sont inaccessibles, la liste le signale.

## Laisser les agents créer des vidéos

Les agents peuvent aussi créer de courtes vidéos (« dix secondes de vagues au crépuscule », « fais courir mon chien dans un champ à partir de cette photo »), avec un modèle vidéo via OpenRouter, dans la même section, **[Paramètres → Capacités → Images, vidéo et audio](/settings?s=images)** :

- **[Création de vidéos](/settings?s=images&find=Making%20videos)** : l’interrupteur **Laisser les agents créer des vidéos**, à côté du titre du groupe, donne à chaque agent l’outil correspondant. Il est activé tant que vous ne le désactivez pas.
- **[Modèle vidéo](/settings?s=images&find=Video%20model)** : le modèle qui les crée.
  - Il est présenté avec son concepteur, ce que coûte une seconde de vidéo (de sa plus basse résolution sans son à sa plus haute avec son, par exemple « 0,03 $ à 0,08 $ la seconde »), les durées qu’il produit (« 4 à 8 s »), sa résolution maximale (« jusqu’à 1080p ») et le mois où OpenRouter l’a listé.
  - Étiquettes : **Son** (il crée du son avec l’image), **À partir d’une image** (il peut partir d’une image que vous fournissez) et **Modifie des vidéos** (il modifie une vidéo que vous lui donnez au lieu d’en créer une à partir de mots).
  - Tant que vous n’en choisissez pas, c’est le choix de l’app : le premier d’une courte liste de modèles avec son que OpenRouter propose encore : Seedance 2.5 de ByteDance, puis des modèles moins chers et plus rapides comme Google Veo 3.1 Lite.
  - **Modifier** ouvre la liste pour chercher (« seedance », « veo », « kling ») et trier par **Suggéré**, **Plus récent** ou **Le moins cher**.
- **[Utiliser la carte graphique pour les vidéos](/settings?s=images&find=Use%20the%20graphics%20card%20for%20videos)** (dans **Montage de vidéos**) : **Automatique** crée les vidéos que vous montez, et les montages des agents, sur la carte graphique quand il y en a une qui fonctionne (NVIDIA, Intel, AMD ou Apple) : bien plus rapide, et le processeur reste libre.
  - Elle est essayée la première fois qu’une vidéo est créée, et la ligne dessous indique ce qui a été trouvé (« NVIDIA GeForce RTX 4090 · NVENC ») ; **Vérifier maintenant** l’essaie de nouveau.
  - Si la carte échoue sur un montage, le processeur le refait aussitôt. **Désactivé** les fait sur le processeur.

Les vidéos coûtent bien plus cher que les images : de quelques centimes à plusieurs dollars la seconde, et une vidéo de 8 secondes avec son d’un modèle haut de gamme peut coûter plusieurs dollars. Chacune est payée avec votre clé OpenRouter, et vous voyez son prix dans un formulaire avant que quoi que ce soit ne soit créé.

## Laisser les agents créer de l’audio

Les agents peuvent aussi créer du son. Configurez-le dans la même section, **[Paramètres → Capacités → Images, vidéo et audio](/settings?s=images)**. Ils créent :

- des chansons et des jingles (« un jingle de 30 secondes pour mon podcast ») ;
- des voix off et des narrations dans une voix que vous décrivez (« lis ce message de bienvenue d’une voix chaleureuse et lente ») ou dans une voix copiée à partir d’un enregistrement que vous avez ;
- des effets sonores et des ambiances (« de la pluie sur un toit en tôle »).

Les paramètres :

- **[Création d’audio](/settings?s=images&find=Making%20audio)** : l’interrupteur **Laisser les agents créer de l’audio**, à côté du titre du groupe, donne à chaque agent l’outil correspondant. Il est activé tant que vous ne le désactivez pas.
- **[Modèle de musique](/settings?s=images&find=Music%20model)** : le modèle qui crée les chansons et la musique, affiché avec son concepteur, son prix (« 0,08 $ la chanson »), la durée maximale qu’il produit (« jusqu’à 3:00 ») et le mois où OpenRouter l’a référencé, avec l’étiquette **Musique**.
  - Tant que vous n’en choisissez pas un, c’est le choix de l’app : Lyria 3 Pro de Google, qui crée des chansons entières d’environ 3 minutes maximum, chantées ou non ; à défaut, Lyria 3 Clip, qui crée des extraits de 30 secondes.
- **[Modèle de voix et de sons](/settings?s=images&find=Voice%20and%20sound%20model)** : le modèle qui parle et crée d’autres sons, affiché avec son prix (« 0,0025 $ la seconde », « 0,08 $ pour 1 000 caractères », « environ 0,014 $ la minute »), la durée maximale qu’il produit et le nombre de voix dont il dispose.
  - Étiquettes : **Les sons aussi** (il crée des effets sonores et des ambiances en plus des voix, à partir d’une description), **Copie des voix** (il parle avec une voix copiée à partir de courts enregistrements que vous lui donnez), **Conversations** (il fait parler plusieurs intervenants, chacun avec sa propre voix) et **Dirigé** (il accepte des indications d’interprétation : ton, rythme, émotion).
  - Tant que vous n’en choisissez pas un, c’est le choix de l’app : Seed Audio 1.0 de ByteDance, qui fait tout cela à partir d’une description, jusqu’à 2 minutes à la fois ; à défaut, Gemini 3.8 Flash TTS de Google, puis ElevenLabs v3.

**Modifier** ouvre la liste de chaque modèle, pour rechercher (« lyria » ; « seed », « elevenlabs », « gemini ») et trier par **Suggéré**, **Plus récent** ou **Le moins cher** (les voix selon le coût approximatif d’une minute de parole) ; la ligne d’un modèle choisi propose **⋯ → Laisser l’app choisir à la place** pour revenir au choix de l’app. Quand le modèle de voix que vous avez choisi ne fait que lire des mots à voix haute, un effet sonore ou une voix copiée est créé avec le choix de l’app qui en est capable, et le formulaire l’indique.

Les modèles de voix sont surtout facturés au caractère lu, Seed Audio à la seconde de son créé, Lyria à la chanson. Chacun est payé avec votre clé OpenRouter, et vous voyez son prix dans un formulaire avant que quoi que ce soit ne soit créé.

## Vérifier les paramètres avant toute création

Avant qu’un agent crée une image, un dessin détaillé, une vidéo ou un son, un court formulaire s’affiche dans la conversation avec les paramètres que ce modèle accepte et le coût du résultat, remplis avec ce que vous avez demandé et les valeurs par défaut de l’app. Le formulaire n’affiche que les paramètres proposés par le modèle :

| Pour | Paramètres du formulaire |
| --- | --- |
| Une image | **Forme** (carré, large, haut…, autant que le modèle en accepte), **Résolution** (1K, 2K, 4K…), **Qualité**, **Nombre d’images** (pour les modèles qui en créent plusieurs à la fois) et **Fond transparent** (pour un logo ou une icône) |
| Un dessin détaillé (par le modèle vectoriel de Recraft) | Sa **Forme** |
| Une vidéo | **Durée de la vidéo** (les durées que le modèle produit, ou **Durée, en secondes**), **Forme**, **Résolution** et **Son** |
| Une chanson | **Instrumental, sans chant** et, avec un modèle qui crée de longues chansons, **Durée, en secondes** (laissez vide pour que la chanson dure le temps qu’il lui faut) |
| Un effet sonore | Sa **Durée, en secondes** (Seed Audio est facturé à la seconde) |
| De la parole | La **Voix** (pour un modèle doté de voix propres) et le **Fichier** (**MP3, plus léger** ou **WAV, non compressé**), quand le modèle propose les deux |

Au-dessus des champs figurent le nom du modèle, son prix et ce que l’agent va demander, en entier et dans ses propres mots. Le prix se présente ainsi : « environ 0,08 $ l’image », « de 0,03 $ à 0,08 $ la seconde, selon la résolution et le son », « 0,08 $ la chanson » ou « 0,0025 $ la seconde de son » ; pour une vidéo ou un son, c’est le total obtenu avec les paramètres affichés.

Modifiez ce que vous voulez et cliquez sur **La créer** ; **Pas maintenant** ferme le formulaire, et rien n’est créé ni dépensé.

Le formulaire s’affiche une fois par modèle dans une session : les images, vidéos et sons suivants de cette session utilisent les paramètres que vous avez choisis (pour un son, sa voix et son fichier), sauf si vous en demandez d’autres (« maintenant une image en hauteur »).

Dites « montre-moi à nouveau les paramètres » pour faire réapparaître le formulaire, ou « vas-y, choisis pour moi » pour que l’agent crée sans formulaire. Les tâches planifiées et les exécutions des apps créent sans formulaire, avec les valeurs par défaut de l’app, puisque personne n’est là pour répondre.

## Quand un agent a besoin de la clé OpenRouter

Les images, les dessins détaillés, les vidéos, la musique et les voix sont créés par des modèles via OpenRouter, payés avec votre clé OpenRouter. Quand un agent s’apprête à en créer un et qu’aucune clé n’est définie, une carte s’affiche d’abord dans la conversation, **Une clé OpenRouter est nécessaire**, indiquant quel modèle le créerait, environ ce que cela coûte, et que vous payez OpenRouter pour ce qui est créé, avec un champ pour la clé :

- Collez-la et cliquez sur **Enregistrer la clé** (ou appuyez sur Entrée). OpenRouter la vérifie d’abord ; elle va directement dans [Paramètres → Agents → Modèles → OpenRouter](/settings?s=models&find=OpenRouter), jamais dans la conversation, et l’agent poursuit (vers le formulaire des paramètres, comme toujours). La carte indique alors « Votre clé OpenRouter est enregistrée dans Paramètres → Modèles. »
- **Obtenir une clé** ouvre la page d’OpenRouter où vous en créez une.
- **Passer** : ce modèle ne s’exécute pas, rien n’est créé ni dépensé, et l’agent poursuit sans lui, par une autre voie quand elle ne demande pas de clé (un dessin simple qu’il écrit lui-même, les [outils d’image sur cet ordinateur](/guide/library#the-picture-tools-on-this-computer)), ou sans rien. La session ne redemande pas avant six heures.

```mermaid
flowchart TD
  A[Un agent s’apprête à créer une image ou un son] --> B{Une clé OpenRouter est-elle définie ?}
  B -- Oui --> F[Le formulaire avec les paramètres et le prix]
  B -- Non --> C[La carte : Une clé OpenRouter est nécessaire]
  C -- Enregistrer la clé --> F
  C -- Passer --> D[Rien n’est créé ni dépensé, et l’agent poursuit sans]
  C -- Pas de réponse en neuf minutes --> D
  F -- La créer --> G[Il est créé et s’affiche avec la réponse]
  F -- Pas maintenant --> H[Rien n’est créé ni dépensé]
```

La carte attend jusqu’à neuf minutes ; ensuite l’agent poursuit sans la clé, et il en est informé si vous l’ajoutez plus tard. Les tâches planifiées et les exécutions des apps n’affichent aucune carte, puisque personne n’est là pour répondre : elles signalent que la clé manque (« Les images nécessitent une clé OpenRouter », avec **Ajouter une clé OpenRouter**). Les outils d’IA propres aux éditeurs demandent la clé dans leur boîte de dialogue ([Créer des images, des dessins, des graphiques et des vidéos avec l’IA](/guide/library#make-pictures-drawings-plots-and-videos-with-ai)).

## Demander une image, ou la faire modifier

Décrivez ce que vous voulez : le sujet, le décor, le style (une photo, une illustration, une aquarelle), les couleurs, la lumière, et les mots qui doivent y figurer.

![Une image créée d’un tramway jaune sous la réponse de l’agent, avec sa description, le nom du modèle et Garder](images/documents-voice-picture.webp)

L’agent peut aussi :

- **modifier ou combiner vos images** : des fichiers d’image sur cet ordinateur (PNG, JPEG, WebP ou GIF, jusqu’à 20 Mo chacun ; la plupart des modèles en acceptent jusqu’à 4, certains davantage), dans le dossier de la session ou par leur chemin, ou les images déjà présentes dans une présentation, un document ou une page que vous avez gardés ; dites ce qu’il faut changer.
  - Une image jointe à un message est transmise au modèle pour qu’il la regarde ; pour que le modèle d’image travaille à partir d’elle, il faut que ce soit un fichier : importez-la sur la page Fichiers.
  - Cela demande un modèle portant l’étiquette **Retouches** ; avec un autre, l’agent est invité à décrire la modification avec des mots ou à vous faire choisir un modèle qui retouche les images.
- **utiliser le modèle Rapide ou le modèle Meilleur** : l’agent prend le Rapide pour les images simples (un arrière-plan, une texture, une icône) et le Meilleur pour les scènes, les photos, les mots dans une image, les diagrammes et toutes les modifications, ou décide d’après votre demande ; dites-le pour obtenir l’autre (« un modèle rapide suffit », « utilise le modèle Meilleur »).
- **rendre l’arrière-plan transparent** (un logo, une icône) : un modèle qui ne sait pas le faire passe la main à un modèle qui le sait ou, si les [outils d’image](/guide/library#the-picture-tools-on-this-computer) sont installés, l’image est créée sur un fond uni et son arrière-plan est retiré sur cet ordinateur.
- **utiliser un autre modèle** pour une seule image, quand vous le nommez (« crée-la avec FLUX 2 Pro »), sans modifier les Paramètres.

Les images sont enregistrées dans un dossier **images** à l’intérieur du dossier de la session, nommées d’après ce qu’elles montrent, et jamais par-dessus un fichier déjà présent.

Dans la conversation :

- Pendant que le modèle travaille, un espace réservé à la forme demandée affiche « Création d’une image » avec le temps écoulé, et la description en dessous.
- Puis les images s’affichent avec la réponse, avec la description et le nom du modèle en dessous, et **Garder** (voir [Garder ce qu’un agent a créé](#keep-what-an-agent-made)).
- Cliquez sur l’une d’elles pour la voir en grand, puis :
  - cliquez à nouveau pour la taille réelle ; les flèches (ou les touches fléchées) permettent de passer de l’une à l’autre quand il y en a plusieurs ;
  - **Ouvrir dans un nouvel onglet** l’ouvre seule ;
  - **Modifier** l’ouvre dans l’éditeur d’images (ce que vous y enregistrez est gardé comme une nouvelle image : [Modifier des images et des vidéos](/guide/library#edit-pictures-and-videos)) ;
  - Échap ferme la vue.
- Sur chaque image, **Afficher dans les fichiers**, **Télécharger** et **Plus** (⋯) apparaissent quand vous la survolez (sur téléphone, ils sont toujours visibles) ; avec plusieurs images, **Garder** s’y trouve aussi.
  - **Plus** propose **Démarrer une session avec ce fichier**, **Ajouter à un projet**, **Copier le chemin** et, dans l’app de bureau, **Afficher dans le Finder**, **Afficher dans l’Explorateur de fichiers** ou **Afficher dans le dossier**.
- Si aucune clé OpenRouter n’est définie, une carte vous en demande une d’abord ([Quand un agent a besoin de la clé OpenRouter](#when-an-agent-needs-the-openrouter-key)) ; dans une exécution que personne ne surveille (celle d’une tâche planifiée ou d’une app), vous voyez à la place « Les images nécessitent une clé OpenRouter », avec **Ajouter une clé OpenRouter**.
- Quand rien n’est créé (vous avez passé la clé, fermé le formulaire, ou le modèle a refusé), vous voyez « Pas d’image cette fois » avec la raison.

## Demander un dessin ou un graphique

Certaines images sont mieux dessinées à partir de formes, ou calculées à partir de chiffres, que peintes par un modèle d’image :

- **Un dessin** (un SVG : des formes plutôt que des pixels, net à toutes les tailles) : une icône, un logo, un diagramme, un motif répétitif, une forme ou une illustration à plat, dans les couleurs que vous donnez (celles d’une présentation ou d’un document, par exemple).
  - Un dessin simple est écrit par le [modèle d’appoint](/settings?s=models&find=Helper%20model) (sur Automatique, Claude quand vous êtes connecté à Claude Code), sans modèle d’image à payer, en moins d’une minute.
  - Un dessin détaillé (une illustration, ou quand vous demandez le meilleur) est dessiné par le modèle vectoriel de Recraft via OpenRouter, environ 0,08 $ le dessin, après le formulaire indiquant son prix.
  - Les scripts, les liens et tout ce qu’un dessin chargerait depuis ailleurs sont retirés de chaque dessin avant qu’il soit gardé.
- **Un graphique** de vos données ou de maths, pour ce que le graphique d’une diapositive ne sait pas tracer : nuages de points, histogrammes, boîtes à moustaches, barres d’erreur, plusieurs axes ou panneaux, cartes de chaleur, fonctions, ajustements et annotations sur les points importants.
  - Le modèle d’appoint l’écrit en Python avec matplotlib, il s’exécute sur cet ordinateur, et ce qui ne va pas lui est renvoyé pour qu’il le corrige (jusqu’à trois essais) ; cela prend environ une demi-minute et ne coûte que cette réponse.
  - Donnez les chiffres dans votre message ou sous forme de fichier (CSV, TSV ou JSON, jusqu’à 20 Mo), et dites ce que le graphique doit montrer (« montre que le printemps a doublé »).
  - Il arrive sous forme de dessin (SVG ; un PNG pour de très nombreux points), de 960 par 540 pixels sauf si vous demandez une autre taille, avec son code Python à côté, de sorte que « maintenant avec une échelle logarithmique » modifie ce graphique. Pour une présentation web, il peut aussi arriver sous forme de graphique animé qui réagit au pointeur.
  - Il nécessite Python avec matplotlib sur l’ordinateur où tourne l’app : celui des outils d’image une fois installés ([Les outils d’image sur cet ordinateur](/guide/library#the-picture-tools-on-this-computer)), ou un Python déjà présent.

Les deux sont enregistrés dans le dossier **images** à l’intérieur du dossier de la session et s’affichent avec la réponse comme les images ; pendant la création, l’espace réservé indique « Création d’un dessin » ou « Tracé du graphique ».

## Trouver des photos libres

Demandez des photos plutôt que des images créées par un modèle (« trouve deux photos des tramways de Lisbonne pour ma diapositive de titre »), et l’agent recherche des photos sous licence libre, utilisables et modifiables gratuitement, y compris pour un usage professionnel : le catalogue d’Openverse (Flickr, Wikimedia Commons, musées et plus), ou la recherche propre à Wikimedia Commons quand Openverse ne peut pas répondre.

- Il enregistre quelques-unes des meilleures (4 sauf indication contraire, 10 au maximum) dans le dossier **images** de la session, avec le crédit de chacune (son titre, son auteur, sa licence et son lien) dans un fichier à côté, et les examine avant d’en utiliser une.
- Il les crédite comme l’exige leur licence : dans les notes du présentateur de la diapositive, ou sous l’image dans un document ou une page, et, pour les licences autres que CC0 et le domaine public, dans une petite légende près de la photo (« Photo : « Titre » par Auteur, CC BY 2.0 »).
- C’est gratuit et cela prend quelques secondes ; pendant la recherche, l’espace réservé indique « Recherche de photos libres ».

## Découper, effacer et retoucher

Les agents modifient aussi vos images, vidéos et sons sans devoir les refaire :

- **Retirer l’arrière-plan** d’une image : son sujet (une personne, un produit, un animal, un logo) sur un fond transparent, au format PNG.
  - Sur cet ordinateur, une fois les [outils d’image](/guide/library#the-picture-tools-on-this-computer) installés, c’est gratuit et privé, les pixels du sujet sont conservés tels quels, et cela prend quelques secondes ; un détourage qui paraît médiocre est refait par un modèle d’image.
  - Sans eux, c’est un modèle d’image via OpenRouter qui s’en charge (environ 0,01 à 0,04 $), en redessinant l’image sans son arrière-plan ; de petits détails peuvent donc différer.
- **Effacer un élément** d’une image (une personne à l’arrière-plan, un panneau, un filigrane, une tache, un câble) : il est retiré et le vide est comblé dans la continuité de ce qui l’entoure. L’agent indique l’endroit, ou le décrit pour qu’un modèle d’image le repère.
  - Les petites zones sont effacées gratuitement sur cet ordinateur.
  - Les grandes zones, celles qui traversent l’image et celles situées au milieu de détails fins, comme du texte, sont confiées à un modèle d’image (environ 0,01 à 0,04 $).
- **Agrandir une image** : deux ou quatre fois plus grande de chaque côté, avec des détails redessinés nettement plutôt que flous (une petite photo pour l’impression ou une diapositive, une image ancienne).
  - Gratuit et privé, sur cet ordinateur une fois les [outils d’image](/guide/library#the-picture-tools-on-this-computer) installés (la première fois, il télécharge son modèle, environ 5 Mo).
  - Une grande image prend une à deux minutes.
- **Modifier une image** : la recadrer, la faire pivoter ou la retourner, la redimensionner, changer sa lumière et ses couleurs, lui appliquer un filtre, y écrire du texte, y dessiner des flèches et des cadres, et flouter ou pixelliser certaines parties. Gratuit, sur cet ordinateur ; une image JPEG, WebP ou GIF, ou du texte sur une image, demande ffmpeg ou les outils d’image.
  - Lumière et couleurs : exposition, contraste, chaleur et le reste, ou courbes, niveaux, teinte et saturation d’une couleur, balance des couleurs, clarté, correction de la brume, réduction du bruit, grain, ou tout cela d’un coup avec l’amélioration automatique.
  - Filtres : **Vintage**, **Noir et blanc**…
  - Flouter ou pixelliser un visage, une plaque d’immatriculation, un nom.
- **Modifier une vidéo** : gratuit, avec ffmpeg sur cet ordinateur (les outils d’image en apportent un), sur la carte graphique quand il y en a une, tant que **Laisser les agents créer des vidéos** est activé. Il est possible de :
  - la couper au début et à la fin, en retirer des passages, la recadrer à un format (16:9, 9:16, carré, 4:5), la faire pivoter ou la retourner en miroir, l’accélérer ou la ralentir (ou la lire à l’envers, stabilisée) ;
  - assembler plusieurs clips et images avec des transitions (fondus enchaînés, fondus par le noir, volets, glissements), et appliquer à une image un lent zoom ;
  - l’étalonner (exposition, chaleur, contraste, un rendu comme cinéma ou noir et blanc, une vignette, du grain), et l’ouvrir et la fermer en fondu ;
  - retirer son son ou changer son volume, choisir les canaux entendus (un micro-cravate d’un seul côté entendu des deux), rendre certains passages silencieux, donner à la musique une courbe de volume ;
  - y superposer un logo, un filigrane ou un fond vert, et y ajouter du texte (titres, sous-titres, ou sous-titres générés à partir de ce qui est dit, avec un fichier .srt à côté) ;
  - y ajouter en dessous de la musique et une voix off, avec les voix nettoyées, la musique baissée sous la parole et le volume sonore uniformisé ;
  - en faire un GIF, ou en extraire une image fixe.
- **Modifier un son** (un fichier son, le son d’une vidéo ou un son que vous avez gardé) : gratuit, avec ffmpeg sur cet ordinateur, tant que **Laisser les agents créer de l’audio** est activé. Il est possible de :
  - garder un passage, en retirer ou les rendre silencieux, raccourcir les longues pauses, retirer les mots de remplissage (« euh », « hum » : avec la reconnaissance vocale sur cet ordinateur, voir [Reconnaissance vocale sur le serveur](#speech-recognition-on-the-server)) ;
  - le lire plus vite ou plus lentement en gardant sa hauteur, changer sa hauteur, le rendre plus fort ou plus faible ou l’atténuer en fondu, régler son pic le plus fort ou son volume sonore (podcast, streaming, radiodiffusion) ;
  - réduire le bruit, changer son timbre (une voix plus claire, un téléphone, une radio), le compresser ou le limiter, ajouter de l’écho ou de la réverbération, l’inverser ou le passer en mono ;
  - mélanger d’autres sons par-dessus à un endroit précis (de la musique sous une voix, un effet sonore).

Chaque opération part d’un fichier du dossier de la session, ou d’une image ou d’une vidéo déjà présente dans une présentation, un document ou une page, et enregistre son résultat dans le dossier **images** de la session (une vidéo modifiée dans **vidéos**, un son modifié dans **audio**), sans jamais écraser l’original.

Une image ou un son que vous avez gardé peut aussi être modifié, puis remis à sa place ou à côté comme un nouvel élément, comme le font **Enregistrer** et **Enregistrer une copie** des éditeurs (« éclaircis la photo du port que j’ai gardée », « mets mon son “Interview” au volume d’un podcast »).

Le résultat s’affiche avec la réponse, comme une image créée par l’agent, avec un espace réservé qui indique « Détourage en cours », « Effacement en cours », « Agrandissement en cours », « Retouche de l’image en cours », « Montage de la vidéo en cours » ou « Retouche du son en cours » pendant le travail. Pour un détourage ou un effacement, la réponse précise comment il a été fait et pourquoi : s’il ne convient pas, dites « fais-le avec l’IA » et l’agent sollicite le modèle d’image.

Pour le faire vous-même, ouvrez l’image, la vidéo ou le son dans son éditeur ([Modifier des images et des vidéos](/guide/library#edit-pictures-and-videos), [L’éditeur de son](/guide/library#the-sound-editor)).

## Demander une vidéo

Décrivez la scène, ce qui bouge et comment, la caméra (« un lent travelling avant », « elle suit le cycliste »), le style et la lumière, ainsi que les sons ou les paroles éventuels.

![Une vidéo créée d’un tramway qui monte une rue, prête à être lue sous la réponse de l’agent](images/documents-voice-video.webp)

L’agent peut aussi :

- **partir d’une image** : un fichier image qui servira de première image à la vidéo (« donne vie à cette photo »), et pour certains modèles une image sur laquelle terminer, pour les modèles portant l’étiquette **À partir d’une image** ;
- **suivre des images** : jusqu’à 4 images d’un personnage, d’un produit ou d’un style que la vidéo doit respecter, sans qu’elles en soient les images de départ ;
- **modifier une vidéo** : un fichier vidéo (MP4, WebM ou MOV, jusqu’à 40 Mo) qu’un modèle portant l’étiquette **Modifie des vidéos** peut modifier, prolonger ou rendre plus nette.

Une vidéo prend de moins d’une minute à plusieurs minutes. L’agent attend, environ neuf minutes au maximum ; si cela dure plus longtemps, l’app continue de la récupérer et l’enregistre quand elle est prête, et l’agent l’affiche à sa prochaine vérification. Attendre ne coûte rien de plus.

Les vidéos sont enregistrées dans un dossier **vidéos** à l’intérieur du dossier de la session, nommées d’après ce qu’elles montrent.

Dans la conversation :

- Pendant que le modèle travaille, un espace réservé à la forme de la vidéo indique « Création d’une vidéo » avec le temps écoulé.
- Ensuite la vidéo s’affiche avec la réponse, prête à être lue (en plein écran aussi, depuis ses commandes), avec la description et le nom du modèle en dessous, ainsi que **Garder**.
- Au-dessus, **Modifier** (l’éditeur de vidéo : ce que vous enregistrez est gardé), **Afficher dans les fichiers**, **Télécharger** et **Plus** (⋯ : les mêmes que sous une image, avec **Afficher dans le Finder**, **Afficher dans l’Explorateur de fichiers** ou **Afficher dans le dossier** dans l’app de bureau) apparaissent quand vous pointez dessus.
- « Toujours en cours de création » signifie que l’agent a cessé d’attendre avant que la vidéo soit prête : elle s’affichera à la prochaine vérification de l’agent (demandez-lui de la faire, si ce n’est pas le cas).
- « Pas de vidéo cette fois » donne la raison : vous avez fermé le formulaire, ou le modèle a refusé (ses mots expliquent pourquoi).

## Demander de la musique, une voix ou un son

Dites à l’agent ce que vous voulez entendre :

- **Musique** : le genre et l’ambiance, les instruments, le tempo, la voix qui chante et le déroulement (« une chanson synth-pop entraînante de 2 minutes sur les lundis matin, chantée par une femme, avec un refrain accrocheur »).
  - Donnez vos propres paroles, ou laissez le modèle les écrire ; demandez un morceau instrumental si vous ne voulez pas de chant.
  - Lyria 3 Clip dure toujours 30 secondes ; Lyria 3 Pro peut aller jusqu’à environ 3 minutes, si vous le demandez. Une chanson prend une à deux minutes.
- **Une voix off** : les mots à dire, exactement, et la façon dont ils doivent sonner (« lis ce texte d’une voix calme et grave, lentement »).
  - Avec un modèle qui a ses propres voix, vous en choisissez une dans le formulaire ; Seed Audio crée la voix que vous décrivez.
  - Une conversation entre plusieurs intervenants fonctionne aussi (« une courte introduction de podcast avec deux animateurs »), avec les modèles qui les font parler.
- **Une voix copiée d’après un enregistrement** : donnez à l’agent 1 à 3 enregistrements de la voix, des fichiers sur cet ordinateur (WAV, MP3, M4A, OGG ou FLAC, jusqu’à 30 Mo chacun ; les 30 premières secondes de chacun sont utilisées), pour un modèle qui **Copie des voix** (Seed Audio).
  - N’utilisez qu’une voix que vous avez le droit d’utiliser : la vôtre, ou celle d’une personne qui est d’accord.
  - Avec ffmpeg sur l’ordinateur, n’importe lequel de ces fichiers convient ; sans lui, seulement WAV et MP3.
- **Un effet sonore ou une ambiance** : ce que c’est, ce qui se passe et quand (« forte pluie sur un toit de tôle, tonnerre qui roule à la fin, pas de voix »), et la durée.
- **Un autre modèle** pour un seul son, quand vous le nommez (« lis-le avec ElevenLabs v3 »), sans modifier les Paramètres.

Les sons sont enregistrés dans un dossier **audio** à l’intérieur du dossier de la session, nommés d’après ce qu’ils sont, au format MP3 (ou WAV, si vous le demandez).

Dans la conversation :

- Pendant que le modèle travaille, une carte indique « Création de musique », « Création d’une voix off » ou « Création d’un son », avec le temps écoulé.
- Ensuite le son s’affiche avec la réponse, dans un lecteur.
  - Le bouton rond lance et met en pause la lecture (un seul son à la fois) ; sa forme est la barre pour se déplacer (cliquez ou faites glisser), puis viennent la durée et la vitesse (**1×**, **1,25×**, **1,5×**, **2×** ou **0,75×**).
  - Tant que le lecteur a le focus, Espace ou K lance et met en pause, et ← → avancent ou reculent de 5 secondes.
  - Son titre vient du nom du fichier, avec à côté **Modifier** (l’[éditeur de son](/guide/library#the-sound-editor) : ce que vous enregistrez est gardé), **Afficher dans les fichiers**, **Télécharger** et **Plus** (⋯ : les mêmes que sous une image, avec **Afficher dans le Finder**, **Afficher dans l’Explorateur de fichiers** ou **Afficher dans le dossier** dans l’app de bureau).
  - En dessous se trouvent les mots à partir desquels il a été créé, le nom du modèle et **Garder** (voir [Garder ce qu’un agent a créé](#keep-what-an-agent-made)) ; les **Paroles** d’une chanson s’ouvrent sous eux.
- Sans clé OpenRouter, vous voyez « L’audio nécessite une clé OpenRouter », avec **Ajouter une clé OpenRouter**. « Pas de son cette fois » donne la raison : vous avez fermé le formulaire ou le modèle a refusé (ses mots expliquent pourquoi).

L’agent ne peut pas entendre ce qu’il a créé : il connaît le son d’après ce qu’il a demandé. Si le résultat ne sonne pas bien, dites ce qu’il faut changer et il en crée un autre ; ou faites-le retoucher (« fais disparaître en fondu les deux dernières secondes du jingle », « place-le sous ma voix off à 0:05 »), par l’agent ou dans l’éditeur de son.

## Des images dans ce que créent les agents

Quand un agent crée ou modifie pour vous des diapositives, un document ou une page, il les illustre de lui-même là où une image apporte quelque chose (une diapositive de titre, une section, une idée ; pas chaque diapositive), dans leurs couleurs et leur style, comme le ferait un designer. Il peut utiliser :

- une image Rapide pour un arrière-plan, une texture ou une icône ;
- une image Meilleur pour une scène, une photo ou un diagramme ;
- un dessin pour une icône, un logo ou un diagramme qui doit rester net ;
- un graphique pour des chiffres ;
- des photos libres de lieux et d’objets réels ;
- ses images détourées, effacées ou retouchées pour s’adapter.

Il travaille à partir des images déjà présentes dans ce que vous avez ouvert comme à partir de fichiers et, si vous le lui demandez, rédige une description pour chaque image d’une présentation qui n’en a pas, à l’intention des personnes qui ne peuvent pas les voir (le modèle qui décrit les images que vous gardez s’en charge). Ce qui coûte de l’argent est chiffré dans le formulaire avant d’être créé ([Vérifier les réglages avant toute création](#check-the-settings-before-anything-is-made)) ; dites « pas d’images », ou « seulement des photos libres », si vous voulez autre chose.

Quand vous demandez un type d’élément connu par son nom (une diapositive SWOT, une présentation de pitch, une lettre de motivation, un résumé exécutif, un suivi d’habitudes, un tableau de tarifs, un budget), l’agent commence par lire comment l’app réalise bien ce type d’élément : ce qu’il contient, dans quel ordre, son aspect et où les images aident, comme pour les types de la galerie ([Créé avec l’IA à partir d’un type](/guide/library#made-with-ai-from-a-kind)). Cela ne coûte rien.

Dans une [session confidentielle](/guide/sessions#keep-a-session-confidential), rien de tout cela n’existe : son agent ne crée, ne cherche et ne modifie ni images ni vidéos.

## Garder ce qu’un agent a créé

**Garder**, sous une image, une vidéo ou un son créé par un agent, en conserve une copie dans les fichiers d’un projet, où un modèle rédige un titre et une description, et où elle reste après le nettoyage du dossier de la session.

![Le menu sous une image qui demande où la garder : le projet de la session, d’autres projets et Aucun projet](images/documents-voice-keep.webp)

- Le titre et la description : pour un son, ils viennent des mots à partir desquels il a été créé, puisqu’aucun modèle ne peut l’entendre. Le modèle se choisit dans [Paramètres → Capacités → Images, vidéo et audio → Légendes de ce que vous gardez](/settings?s=images&find=Captions%20for%20what%20you%20keep).
- Quand vous avez des projets, un petit menu demande où la placer (**Le garder dans**) : d’abord le projet propre à la session, puis vos autres projets, et **Aucun projet**, qui la garde avec la conversation, où la zone de recherche (Ctrl+K) la trouve.
- Un projet dont le dossier contient des dossiers permet d’en choisir un (**Choisir un dossier qu’il contient**).
- Dans un projet, ce que vous gardez est aussi un fichier dans son dossier ; un fichier déjà présent dans ce dossier est utilisé tel quel, sans copie (voir [Les éléments gardés sont aussi des fichiers](/guide/files-git#kept-things-are-files-too)). Le bouton affiche alors **Gardée** et l’ouvre.
- Une image que vous avez gardée apparaît parmi les fichiers de son projet (les détails du projet → **Fichiers**, sous forme d’une vignette avec son image).
- Dans l’éditeur, **Garder** conserve une image retouchée comme une nouvelle image, tandis que **Enregistrer** la remet là où elle était et **Enregistrer une copie** en garde une autre à côté.

## Suggestions de mots pendant la saisie

Pendant que vous écrivez, Hydor peut afficher en gris, après le curseur, la fin du mot que vous êtes en train de taper, et le mot suivant en encore plus pâle. Il le fait dans la zone de message, dans les documents, dans les notes et dans d’autres zones de texte, quelle que soit la langue dans laquelle vous écrivez.

![La zone de message avec « Merci. J’aimerais en essayer un av » saisi, la fin du mot en gris après le curseur et le mot suivant plus pâle](images/documents-voice-suggest.webp)

| Touche | Ce qu’elle fait |
| --- | --- |
| **Tab** | Prend le mot en gris et ajoute une espace après lui, comme le clavier d’un téléphone ; un point, une virgule ou une autre ponctuation que vous tapez ensuite reprend l’espace. Appuyez de nouveau sur Tab pour prendre le mot suivant. |
| **→** (la flèche droite) | Avec le curseur à la fin du texte, prend les deux mots à la fois. |
| **Esc** | Les masque jusqu’au mot suivant. |

- Continuez à taper et ils disparaissent d’eux-mêmes ; tapez les lettres qu’ils affichent et ils restent, plus courts. Une suggestion qui arrive pendant que vous tapez encore n’affiche que ce qu’il en reste, si les lettres tapées entre-temps sont bien les siennes.
- Dans la zone de message, un menu `@` ou `/` ouvert garde Tab et Esc pour lui, et **Shift+Tab** change toujours le mode d’autorisation. Quand rien n’est affiché, chaque touche fait ce qu’elle a toujours fait.
- **Avec un lecteur d’écran**, un mot en gris qui reste un instant est lu à voix haute, avec la touche qui permet de le prendre, de même que le mot **juste** pour un mot mal tapé et une phrase corrigée.

Cela fonctionne aussi [à l’intérieur d’un texte](#inside-a-text), avec davantage de texte après le curseur, signale les [mots mal tapés](#words-typed-wrong) avec le mot juste à prendre et, sous forme d’aperçu que vous activez, corrige des [phrases entières](#whole-sentences-a-preview).

Rien de ce que vous tapez ne quitte votre ordinateur : les suggestions sont produites par des modèles qui s’exécutent sur celui-ci, dans [Grayling](https://github.com/algoprog/grayling), un moteur qui ne s’exécute qu’une fois pour vous et qui est partagé avec tous les autres programmes qui l’utilisent. Il est activé dès le départ et se configure tout seul la première fois que vous tapez.

### À l’intérieur d’un texte

Quand vous revenez dans ce que vous avez écrit et que vous tapez à cet endroit, avec du texte après le curseur sur sa ligne, le mot s’affiche plutôt sur une petite étiquette juste au-dessus du curseur : les lettres que vous avez tapées, le reste en gris, et une touche **Tab**. Votre texte ne bouge pas.

**Tab** (ou un appui sur l’étiquette) prend le mot, **Esc** le masque, et taper ses lettres le consomme, comme à la fin d’un texte. Les touches fléchées déplacent le curseur comme d’habitude.

Le mot est choisi pour s’accorder avec ce qui suit : devant « est Berlin. », *G* devient *Germany*.

- Comme une étiquette gêne plus qu’un texte gris en fin de texte, elle n’affiche que les suggestions les plus sûres, et seulement une fois que vous avez tapé quelque chose à cet endroit, jamais parce que vous avez cliqué ou déplacé le curseur.
- Il n’y a pas de mot suivant à l’intérieur d’un texte.
- **[Suggérer à l’intérieur d’un texte](/settings?s=suggest&find=Suggest%20inside%20a%20text)** le désactive.

### Mots mal tapés

Un mot mal tapé reçoit une teinte et un soulignement en pointillés, et une petite étiquette au-dessus affiche le mot juste, avec les lettres qui changent en gras : *recieve* affiche **receive**, *teh* affiche **the**, et un mot qui existe mais n’a aucun sens à cet endroit peut aussi être repéré (*savior* dans « je voudrais savior » affiche **savoir**).

![Un mot mal orthographié avec un soulignement en pointillés, et une étiquette au-dessus affichant le mot juste avec les lettres qui changent en gras](images/documents-voice-typo.webp)

Cela fonctionne dans toutes les langues, sans dictionnaire : ce sont les mêmes modèles qui jugent, d’après les mots alentour, ce que vous vouliez dire.

- **Tab** insère le mot juste, tant que le curseur est dans le mot ou juste après, ou tant qu’aucun mot en gris n’est affiché. Quand un mot en gris est affiché et que vous avez continué à taper, Tab prend le mot en gris ; l’étiquette reste, avec sa touche Tab atténuée.
- Un appui ou un clic sur le mot juste l’insère à tout moment (sur un téléphone, c’est ainsi que vous le prenez).
- **Esc**, ou la **×** de l’étiquette, garde le mot tel que vous l’avez tapé. Il est alors laissé tranquille partout, définitivement, si bien que vos noms et vos termes ne sont signalés qu’une fois au plus. **[Oublier les mots conservés](/settings?s=suggest&find=Forget%20the%20words%20I%20kept)** repart de zéro.
- Continuez à taper et l’étiquette disparaît après quelques mots, mais le repère reste. Remettez le curseur dans le mot et l’étiquette réapparaît.
- Un mot est aussi vérifié quand vous cliquez dedans ou y déplacez le curseur, ce qui vous permet de corriger ce que vous avez écrit plus tôt. Quand quatre lettres ou plus d’un mot paraissent déjà fausses, l’étiquette affiche le mot entier avant que vous ne l’ayez fini.

Il laisse de côté le code, les chemins, les adresses, les mots en majuscules, les mots contenant des chiffres, ainsi que tout mot présent dans la réponse de l’agent, dans la conversation, ou deux fois dans ce que vous avez écrit vous-même. Un mot juste est signalé par erreur moins d’une fois sur mille ; le correcteur orthographique de votre navigateur est distinct et reste tel quel. Annuler (Ctrl+Z) rétablit ce que vous aviez tapé. **[Corriger les fautes de frappe](/settings?s=suggest&find=Correct%20typos)** le désactive.

### Phrases entières (aperçu)

Activez **[Corriger les phrases entières (aperçu)](/settings?s=suggest&find=Fix%20whole%20sentences%20%28preview%29)** : une phrase que vous terminez est alors vérifiée dans son ensemble : grammaire, ponctuation, mot manquant ou en trop, ainsi que mots mal tapés. Lorsque vous terminez une phrase par un point, un point d’interrogation ou un point d’exclamation suivi d’une espace, puis que vous marquez une courte pause, chaque mot qui serait modifié reçoit un soulignement en pointillés, et une étiquette au-dessus du premier d’entre eux affiche la phrase corrigée, les modifications étant en gras : *I has a apple.* affiche **I have an apple.**

- **Tab** applique toutes les modifications d’un coup, comme une seule modification : Annuler (Ctrl+Z) les annule toutes. Un toucher ou un clic sur l’étiquette produit le même effet.
- **Esc**, ou la croix **×** de l’étiquette, laisse la phrase telle que vous l’avez écrite, et elle n’est plus proposée.
- Continuez à écrire et l’étiquette disparaît. Tant qu’elle est affichée, Tab et Esc lui sont réservées ; le mot grisé revient quand elle a disparu.
- Les mots mal tapés de la phrase sont ajoutés à l’étiquette : une seule pression sur Tab les corrige avec le reste, et une seule pression sur Esc les laisse tous tels que vous les avez tapés. Cela fonctionne aussi lorsque l’option est désactivée, pour les fautes de frappe uniquement : quand vous terminez une phrase contenant **au moins deux** mots mal tapés, une seule étiquette affiche la phrase avec toutes leurs corrections. S’il n’y en a qu’un, ce mot a sa propre étiquette, comme décrit plus haut.
- Seules les modifications dont le modèle est sûr sont affichées, et une phrase dont il n’est pas sûr n’affiche rien. Il connaît quinze langues : anglais, allemand, espagnol, français, grec, italien, portugais, polonais, turc, tchèque, néerlandais, suédois, russe, ukrainien et roumain.
- Cela fonctionne partout où les suggestions de mots s’affichent : zones de message, notes, autres zones de texte et documents. Jamais pendant qu’une méthode de saisie compose du texte, ni dans un champ de mot de passe.
- Le traitement s’exécute sur votre ordinateur, avec le modèle de langage : tant qu’il n’est pas en marche, l’option ne peut pas être activée, et la ligne située en dessous en donne la raison. Une phrase prend environ une demi-seconde, et la suggestion du mot suivant n’attend jamais cette correction.

### La première fois, et la désactivation

Les suggestions de mots sont activées dès le départ, mais rien n’est téléchargé tant que vous ne les utilisez pas. La première fois que vous tapez dans une zone de message ou un document, le moteur démarre et télécharge ce dont il a besoin, environ 1,2 Go en tout :

- llama.cpp (depuis GitHub) ;
- le modèle de langage, le petit modèle et une liste de mots de 23 Mo (depuis Hugging Face) ;
- avec le modèle de langage, un modèle de correction de phrases de 25 Mo, pour les [phrases entières](#whole-sentences-a-preview).

Le programme du moteur est fourni avec l’app ; s’il ne l’est pas, il est d’abord téléchargé depuis GitHub. Tout s’exécute sur le processeur, aucune carte graphique n’est donc nécessaire.

Les Paramètres vous indiquent où on en est. **[Paramètres → Capacités → Suggestions de mots](/settings?s=suggest)** affiche :

- **Pas encore configuré** sous l’interrupteur, jusque-là ;
- l’avancement, pendant la configuration (et rien n’est téléchargé de nouveau ensuite) ;
- **Prêt : les suggestions s’affichent pendant la saisie**, quand tout fonctionne.

À savoir sur la configuration :

- Quand une mise à jour apporte une nouvelle version du petit modèle, seuls les fichiers qui ont changé sont téléchargés.
- La première suggestion après une longue pause prend un peu plus de temps, le temps que les modèles se chargent, car ils sont libérés au bout d’un moment sans saisie.
- Le modèle de langage est utilisé dès qu’il est prêt, même s’il finit de se charger avant le petit modèle.

Pour vous en passer, désactivez **[Suggestions de mots](/settings?s=suggest&find=Word%20suggestions)** à cet endroit : elles s’arrêtent, et si vous les désactivez avant la première utilisation, rien n’est téléchargé du tout ; ce qui a déjà été téléchargé reste. Si la configuration échoue (par exemple sans connexion internet, ou parce que le moteur ne peut pas démarrer), la ligne en donne la raison et une nouvelle tentative a lieu plus tard, en attendant plus longtemps après chaque échec ; désactiver puis réactiver l’interrupteur réessaie aussitôt.

### Les deux modèles et la mémoire dont ils ont besoin

Deux modèles travaillent ensemble, tous deux sur votre ordinateur, pilotés par un seul moteur.

![Paramètres → Capacités → Suggestions de mots : l’interrupteur, le modèle de langage et sa taille, et le degré de certitude exigé d’une suggestion](images/documents-voice-suggest-settings.webp)

Ce sont :

- **Le petit modèle** est celui de Grayling (grayling-49m, version 3), assez petit pour fonctionner sur n’importe quel ordinateur et entraîné sur du texte en 200 langues.
  - Seul, il exploite environ deux fois plus le texte situé avant le curseur que celui qui le précédait.
  - Avec le modèle de langage, l’anglais et les langues que le modèle de langage gère seul restent comme avant, et 105 autres langues progressent un peu.
  - Il est téléchargé une seule fois (environ 0,2 Go), et ce qu’il a appris de vos écrits est réappris tout seul avec la nouvelle version. Il apprend aussi de ce que vous écrivez ([plus bas](#learn-from-what-you-write)).
- **Le modèle de langage** est Qwen3.5-0.8B, un modèle plus grand qui devine mieux, surtout dans les documents. Il exige un ordinateur disposant d’au moins 8 Go de mémoire, dont 2,5 Go libres à ce moment-là.
- **La liste de mots** contient les mots les plus courants de 183 langues. Dès que vous avez tapé deux lettres d’un mot, les mots les plus courants de votre langue qui commencent par ces lettres sont aussi pris en compte, comme le fait le clavier d’un téléphone, si bien qu’un mot court et courant est terminé plus vite. Il n’y a rien à régler.

**[Modèle de langage](/settings?s=suggest&find=Language%20model)** propose trois choix :

| Choix | Ce qu’il fait |
| --- | --- |
| **Automatique** | Utilise le modèle de langage quand l’ordinateur a la mémoire nécessaire et le petit modèle seul sinon ; la ligne sous l’interrupteur indique ce qui se passe, et pourquoi. |
| **Activé** | L’utilise même dans ce cas (il peut ralentir l’ordinateur). |
| **Désactivé** | Ne l’utilise jamais. Sans lui, les suggestions fonctionnent encore, un peu moins bien. |

```mermaid
flowchart TD
  A[Modèle de langage réglé sur Automatique] --> B{Au moins 8 Go de mémoire et 2,5 Go libres ?}
  B -- Oui --> C[Le modèle de langage et le petit modèle travaillent ensemble]
  B -- Non --> D[Le petit modèle seul]
```

**[Taille du modèle de langage](/settings?s=suggest&find=Language%20model%20size)** permet de choisir **8 bits**, qui devine un peu mieux, ou **4 bits**, qui prend moins de mémoire et demande un téléchargement plus petit (environ 560 Mo au lieu de 830 Mo). Changer de taille télécharge l’autre fichier la première fois. **[Choisir selon la langue](/settings?s=suggest&find=Choose%20by%20language)**, activé par défaut, laisse l’app utiliser celui des deux modèles qui réussit le mieux dans la langue qu’il vous voit écrire.

Le moteur ne s’exécute qu’une fois pour vous sur cet ordinateur, quels que soient les programmes qui l’utilisent : Hydor, une autre copie d’Hydor et l’app de bureau de Grayling si vous l’avez, si bien que les suggestions ne s’affichent qu’une fois, jamais deux.

- Ce qui appartient au moteur est le même pour tous : le modèle de langage et sa taille, **Threads**, et tout ce qui se trouve sous **Apprentissage**. En changer un ici le change aussi là-bas, et une ligne sous **Modèle de langage** l’indique.
- Où les suggestions s’affichent, le degré de certitude exigé, ce qu’elles lisent et ce dont elles apprennent sont propres à Hydor, tout comme ses compteurs.

### Où elles s’affichent

Sous **Où** dans la même section, chaque endroit a son interrupteur :

- **[Dans les zones de message](/settings?s=suggest&find=In%20message%20boxes)** : là où vous écrivez à un agent, sur la page d’accueil et dans une conversation.
- **[Dans les documents](/settings?s=suggest&find=In%20documents)** : pendant que vous écrivez dans Docs, et les mots mal tapés dans ce que vous écrivez. L’option « Suggérer pendant la saisie » du menu **Affichage** de Docs, qui demande au modèle d’appoint comment une phrase pourrait continuer, attend tant qu’une suggestion de mot est affichée.
- **[Dans les notes](/settings?s=suggest&find=In%20notes)** : les notes de mémoire et votre profil.
- **[Dans les autres zones de texte](/settings?s=suggest&find=In%20other%20text%20boxes)** : les relances, la file d’attente, une demande précédente que vous modifiez, les panneaux Demander et d’autres petites zones.

Ces réglages valent une fois pour toute l’app. **[Afficher dans ce navigateur](/settings?s=suggest&find=Show%20in%20this%20browser)** fait exception : il est conservé par chaque navigateur, ce qui vous permet de désactiver les mots en gris sur un appareil et de les garder sur un autre. Un agent peut aussi le modifier pour les navigateurs qui affichent sa session.

### Le degré de certitude exigé

Chaque suggestion a une chance d’être juste, et elle n’est affichée que si cette chance est assez élevée. **[Certitude avant affichage](/settings?s=suggest&find=How%20sure%20before%20showing)** fixe le seuil :

| Choix | Ce qu’il affiche |
| --- | --- |
| **Plus** (par défaut) | Plus de suggestions, dont davantage sont fausses. |
| **Équilibré** | Le juste milieu, visant environ quatre suggestions justes sur dix affichées. |
| **Plus sûr** | Moins de suggestions, dont davantage sont justes. |

Un agent peut aussi placer le seuil encore plus haut, pour ne garder que les plus sûres. **[Afficher le mot suivant](/settings?s=suggest&find=Show%20the%20next%20word)** désactive le deuxième mot plus pâle, de sorte que seule la fin du mot que vous tapez s’affiche. À l’intérieur d’un texte, le seuil n’est jamais inférieur à Équilibré, et les mots mal tapés ont leur propre seuil (environ quatre justes sur cinq affichés).

Le seuil de départ de l’app a été mesuré sur les textes d’autres personnes, puis il est ajusté aux vôtres.

- Chaque suggestion, affichée ou non, est comparée au mot que vous tapez ensuite, et seul un décompte est conservé : le degré de certitude du modèle et s’il avait raison, jamais de texte. Un mot que vous laissez inachevé, ou que vous corrigez avec Retour arrière avant qu’il ait été affiché, n’est pas compté.
- Dès que 400 suggestions d’un même type sont jugées (des deux modèles ensemble, du modèle de langage seul ou du petit modèle seul), ce type reçoit son propre seuil, réglé pour que la part de suggestions justes parmi celles affichées soit celle que vous avez choisie.
  - Il n’est jamais inférieur à un tiers du seuil propre à l’app ni supérieur à une fois et demie ce seuil.
  - Ce que vous avez écrit récemment compte plus que ce que vous avez écrit il y a longtemps.
- Sous le choix, une ligne indique l’avancement, **Apprentissage à partir de vos écrits (120 sur 400)**, et une fois terminé, **La certitude exigée est ajustée à vos écrits (900 réponses jugées).**
- Le décompte repart de zéro quand l’app apporte une nouvelle version du petit modèle, quand le premier modèle est fait à partir de vos écrits, et quand vous [réinitialisez les compteurs](#how-much-it-helps).

### Ce qu’elles lisent

Pour deviner, elles lisent les mots que vous avez tapés avant le curseur, et ce à quoi vous répondez : la dernière réponse de l’agent dans un message, ou le texte situé au-dessus du paragraphe dans un document.

- **[Mots de ce que vous avez tapé](/settings?s=suggest&find=Words%20of%20what%20you%20typed)** : combien de vos derniers mots sont lus, de 20 à 200 (100 au départ). Plus, c’est plus lent.
- **[Mots de la réponse ou du document](/settings?s=suggest&find=Words%20of%20the%20reply%20or%20document)** : combien de mots de la réponse ou du document sont lus, de 0 à 200 ; 0 n’en lit aucun.
- **[Apprendre de la conversation](/settings?s=suggest&find=Learn%20from%20the%20conversation)** : retient les mots et les noms employés plus tôt dans la conversation pendant que vous tapez un message. C’est distinct de l’apprentissage décrit plus bas.
- **[Threads](/settings?s=suggest&find=Threads)** : combien de threads du processeur les suggestions utilisent. **Automatique** choisit selon les cœurs de l’ordinateur.

### Apprendre de ce que vous écrivez

Par défaut, le petit modèle apprend aussi vos propres mots : les noms, les termes et la façon d’écrire que vous employez, pour que ses suggestions vous correspondent. Cela se passe sur votre ordinateur, et ce que vous avez écrit ne le quitte jamais.

- Le modèle appris est conservé dans le dossier de données du moteur, et n’est partagé qu’avec les programmes de votre ordinateur qui utilisent le moteur.
- Chaque exécution d’apprentissage repart du petit modèle fourni avec l’app et apprend de tout ce que vous avez écrit (sa partie la plus récente, si vous avez écrit énormément), si bien que ce qu’il a appris ne dérive pas d’une exécution à l’autre.
- Le modèle qui a appris de vous suggère dans les langues que vous écrivez ; dans les autres langues, c’est celui fourni avec l’app.

Les réglages :

- **[Apprendre de ce que j’écris](/settings?s=suggest&find=Learn%20from%20what%20I%20write)** l’active ou le désactive.
- Il apprend des sources que vous laissez activées :
  - **[De mes messages](/settings?s=suggest&find=From%20my%20messages)** : ce que vous avez tapé à l’intention des agents, mais pas dans les sessions dont la mémoire est désactivée ni dans les [sessions confidentielles](/guide/sessions#keep-a-session-confidential), et pas ce que des apps, des tâches planifiées ou d’autres sessions ont écrit pour vous.
  - **[Des réponses des agents](/settings?s=suggest&find=From%20agents'%20replies)**. Désactivez-le, par exemple, pour que ses suggestions restent dans votre propre style.
  - **[De mes notes](/settings?s=suggest&find=From%20my%20notes)** : les notes de mémoire que vous avez écrites vous-même.
  - **[De mes documents](/settings?s=suggest&find=From%20my%20documents)** : les pages et les documents que vous avez écrits.
- **[Poids de mes propres mots](/settings?s=suggest&find=Weight%20of%20my%20own%20words)** indique combien ce que vous avez tapé compte de plus que le reste, de 1 (à égalité) à 16 ; 4 au départ.
- **[Quand il apprend](/settings?s=suggest&find=When%20it%20learns)** : **Chaque nuit** (environ une fois par jour, quand vous n’avez rien tapé depuis dix minutes et que l’ordinateur a la mémoire nécessaire), **Toutes les semaines**, ou **Seulement à ma demande**.
  - Il s’exécute en arrière-plan, à la priorité la plus basse, si bien que votre travail n’est pas ralenti, et il reprend là où il s’était arrêté si l’ordinateur est éteint.
  - Chaque exécution part du petit modèle fourni avec l’app et apprend de tout ce que vous avez écrit, sa partie la plus récente (environ les trois derniers millions de mots, des années de saisie), si bien qu’il ne dérive jamais.
  - Une exécution sans rien d’écrit depuis la précédente est ignorée, sauf après une mise à jour qui apporte un nouveau petit modèle : l’exécution suivante apprend de nouveau à partir de lui même si rien de nouveau n’a été écrit.
  - Sur un ordinateur sans carte graphique, une exécution peut durer des heures. La première fois qu’il apprend sur le processeur, le moteur télécharge aussi un Python et la version processeur de PyTorch (environ 200 Mo) dans son propre dossier, et l’exécution les attend, la ligne sous l’interrupteur l’indiquant.
  - **[Threads pour l’apprentissage](/settings?s=suggest&find=Threads%20for%20learning)** limite le processeur qu’il peut utiliser, et une exécution n’utilise jamais plus de 8 threads.
  - Une exécution a besoin d’environ 2,3 Go de mémoire à son maximum (jusqu’à 6,8 Go auparavant) et ne démarre que lorsque 3 Go de mémoire sont libres ; **Réentraîner maintenant** en donne la raison quand ce n’est pas le cas.
- **[Apprendre sur la carte graphique](/settings?s=suggest&find=Learn%20on%20the%20graphics%20card)** (activé par défaut) permet à une exécution d’utiliser la carte graphique de l’ordinateur quand il y en a une, bien plus rapide que le processeur : une carte NVIDIA avec au moins 4 Go libres et occupée à moins de la moitié, ou un Mac avec puce Apple.
  - Quand vous avez plusieurs cartes, il prend celle qui a le plus de mémoire libre et qu’aucun autre programme n’utilise.
  - Quand un programme qui exécute des modèles, comme vLLM ou Ollama, occupe chaque carte, il partage une carte dont le programme est inactif (occupé à moins de 20 %, mesuré trois fois à une seconde d’intervalle) et laisse 2 Go de plus de libres à côté ; tant que ces programmes travaillent, l’exécution apprend sur le processeur.
  - La première fois sur une carte NVIDIA, le moteur télécharge dans son propre dossier la version de PyTorch qui lui correspond, environ 2,5 Go, et l’exécution l’attend, la ligne sous l’interrupteur l’indiquant.
  - Si la carte ne peut pas être configurée ou échoue pendant une exécution, celle-ci se poursuit aussitôt sur le processeur et la carte est laissée de côté pendant un jour ; le réglage en donne la raison. Désactivez-le pour toujours apprendre sur le processeur.
- **[Réentraîner maintenant](/settings?s=suggest&find=Retrain%20now)** apprend de nouveau, tout de suite, de tout ce que vous avez écrit, en partant du petit modèle fourni avec l’app.
- **[Oublier ce qu’il a appris](/settings?s=suggest&find=Forget%20what%20it%20learned)** supprime le modèle fait à partir de vos écrits, après confirmation, et revient à celui fourni avec l’app. Il réapprend à sa prochaine échéance, sauf si vous avez désactivé l’apprentissage.

La ligne sous l’interrupteur indique quel petit modèle est utilisé, quand il a appris pour la dernière fois, où en est une exécution d’apprentissage et où elle apprend (**Sur la carte graphique : …** ou **Sur le processeur**).

Pendant qu’une exécution est en cours, cette ligne propose **Pause** et **Arrêter** :

- **Pause** arrête l’exécution là où elle en est et garde ce qu’elle a appris jusque-là. La ligne indique alors **En pause à 45 %** avec **Reprendre** et **Arrêter**.
  - Rien ne la relance toute seule, pas même le calendrier, tant que vous n’avez pas appuyé sur **Reprendre** (**Réentraîner maintenant** fait de même), même après un redémarrage de l’app.
  - **Reprendre** continue là où elle s’était arrêtée, avec les mêmes écrits que ceux qu’elle lisait.
- **Arrêter** demande d’abord confirmation, puis abandonne ce que cette exécution a appris jusque-là (le modèle que vous utilisez actuellement reste) et la prochaine exécution attend son délai habituel.

Désactiver l’apprentissage, ou **Oublier ce qu’il a appris**, met aussi fin à une exécution en pause.

### Ce que ça vous apporte

Sous **Comment ça vous aide** dans la même section, deux lignes montrent ce que les suggestions ont fait pour vous jusqu’ici :

- les **frappes économisées** (et la part de votre saisie que cela représente) ;
- combien de suggestions étaient **justes** parmi celles qui ont été jugées, avec combien vous en avez prises avec Tab.

Comment c’est compté :

- Une suggestion est juste quand vous l’avez prise (Tab, ou → pour deux mots) ou que vous avez tapé vous-même le mot gris en entier ; elle est fausse quand vous avez tapé autre chose pendant qu’elle s’affichait.
- Celle que vous avez masquée avec Esc, ou qui a disparu quand vous avez cliqué ailleurs, envoyé le message ou déplacé le curseur, n’est ni l’un ni l’autre.
- Chaque Tab ou → économise les lettres qu’il ajoute, moins la touche que vous avez pressée. Les mots pris à l’intérieur d’un texte comptent aussi.
- Dès qu’un mot mal tapé a été signalé, une ligne ajoute combien de **fautes de frappe** vous avez corrigées avec Tab ou un appui, parmi celles signalées.

**Afficher les détails** ajoute un sélecteur de **Période** : **Aujourd’hui**, **7 jours**, **30 jours**, **12 mois** et **Depuis toujours**, avec les mêmes chiffres pour celle que vous choisissez (**Depuis toujours** dit depuis quand on compte ; les 7 jours, les 30 jours et les 12 mois comptent aujourd’hui et les jours d’avant). Ce navigateur retient votre dernier choix. Avec un ancien moteur Grayling, qui n’a ni 30 jours ni 12 mois, seules les périodes qu’il a sont proposées. **[Réinitialiser les compteurs](/settings?s=suggest&find=Reset%20the%20numbers)** les remet à zéro, après confirmation. Seuls des décomptes sont conservés, jamais ce que vous avez tapé. La réinitialisation relance aussi [l’ajustement de la certitude exigée](#how-sure-it-must-be).

## Dicter un message

Le microphone de la zone de message (sur la page de démarrage et dans chaque session) transforme ce que vous dites en texte dans votre message. Rien n’est envoyé automatiquement : vous relisez, puis vous envoyez comme d’habitude.

![Le panneau de dictée au-dessus de la zone de message : l’heure, les mots entendus jusqu’ici, la pastille de langue et Terminé](images/documents-voice-dictate.webp)

1. Cliquez sur le microphone ou touchez-le.
2. Parlez. Un panneau au-dessus de la zone de message affiche l’heure, les mots entendus jusqu’ici (ou, lorsque c’est le serveur qui reconnaît la parole, « Enregistrement… » avec des barres qui suivent votre voix), et la langue écoutée.
3. Cliquez sur **Terminé**, ou de nouveau sur le microphone. Les mots s’ajoutent à ce que vous avez déjà écrit (avec le serveur, « Transformation de votre voix en texte… » s’affiche un court instant avant).

La pastille de langue du panneau (« DE », « PT-BR ») change la langue pendant que vous parlez ; la dictée se poursuit dans la nouvelle langue. Lorsque c’est le serveur qui reconnaît la parole, un enregistrement s’arrête de lui-même au bout de 10 minutes.

Le microphone n’apparaît que là où la dictée peut fonctionner : lorsque le navigateur reconnaît lui-même la parole (Chrome, Edge, Safari), ou lorsque le serveur le fait (voir [Reconnaissance vocale sur le serveur](/guide/documents-voice#speech-recognition-on-the-server)).

```mermaid
flowchart TD
  A[Vous touchez le microphone] --> B{Ce navigateur peut-il reconnaître la parole lui-même ?}
  B -- Oui --> C{Reconnaître avec est-il réglé sur Le serveur ?}
  C -- Non --> D[Le navigateur transforme vos mots en texte pendant que vous parlez]
  C -- Oui --> E[Votre enregistrement part vers le serveur]
  B -- Non --> F{La reconnaissance vocale sur le serveur est-elle activée ?}
  F -- Oui --> E
  F -- Non --> G[Aucun microphone ne s’affiche]
  E --> H[Les mots arrivent quand vous arrêtez]
```

Lorsque la dictée ne peut pas démarrer, l’app indique pourquoi et que faire :

- **Le microphone nécessite une connexion sécurisée** : les navigateurs ne l’autorisent que sur une adresse HTTPS, ou sur localhost sur l’ordinateur lui-même. Ouvrez Hydor via une adresse HTTPS (voir [Téléphones, autres machines et partage](/guide/devices)).
- **Le microphone est bloqué pour ce site** : autorisez-le dans les paramètres du site du navigateur (sur un iPhone : **aA** dans la barre d’adresse, puis **Réglages du site Web → Microphone**), puis réessayez.
- **Aucun microphone trouvé**, ou **Le microphone est occupé** (une autre app l’utilise).
- **La reconnaissance vocale est désactivée ici** : sur un iPhone, activez la dictée dans Réglages → Général → Clavier ; ou laissez le serveur reconnaître la parole.
- **Ce navigateur ne peut pas enregistrer** : utilisez une version récente de Chrome, Edge, Firefox ou Safari.

Chacune de ces notes comporte un bouton **Paramètres vocaux**, qui ouvre Paramètres → Voix.

## Configurer la voix

Tout ce qui concerne la voix se trouve dans **[Paramètres → Capacités → Voix](/settings?s=voice)** (sur un téléphone : Paramètres, puis **Voix**). Cette section comporte trois parties.

![Paramètres → Capacités → Voix : dictée, reconnaissance vocale sur le serveur et lecture à voix haute](images/documents-voice-voice-settings.webp)

### Dictée

**[Dictée](/settings?s=voice&find=Dictation)** indique d’abord ce que ce navigateur sait faire :

- Un navigateur qui reconnaît lui-même la parole affiche vos mots pendant que vous parlez. Il peut envoyer votre voix à son éditeur pour cela (Chrome à Google, Safari à Apple). Pour garder votre voix sur votre machine, activez whisper.cpp plus bas et choisissez le serveur.
- Un navigateur qui ne sait pas reconnaître la parole lui-même dicte par le serveur, une fois la reconnaissance vocale sur le serveur activée.

Ensuite :

- **[Langue que vous parlez](/settings?s=voice&find=Language%20you%20speak)** : **Comme ce navigateur**, ou l’une des 56 langues et régions. La dictée l’écoute, et le mode mains libres parle et écoute dans cette langue.
- **Reconnaître avec** : **Ce navigateur** (les mots s’affichent pendant que vous parlez) ou **Le serveur** (privé avec whisper.cpp ; les mots arrivent quand vous arrêtez). Ce choix n’apparaît que lorsque les deux sont possibles.

La langue et **Reconnaître avec** sont conservés dans ce navigateur : chacun de vos appareils a donc les siens.

### Reconnaissance vocale sur le serveur

**[Reconnaissance vocale sur le serveur](/settings?s=voice&find=Speech%20recognition%20on%20the%20server)** s’adresse aux navigateurs qui ne savent pas reconnaître la parole eux-mêmes, ou à ceux qui veulent garder leur voix sur leur machine. Elle est désactivée tant que vous ne l’activez pas, et rien n’est téléchargé avant. Elle se règle une fois pour toute l’app, sur tous les appareils. Sous **Où elle s’exécute**, choisissez l’une des trois options :

- **Désactivé**.
- **Sur cette machine** : whisper.cpp s’exécute sur l’ordinateur qui fait tourner Hydor, sur son GPU s’il en a un que whisper.cpp peut utiliser (celui d’un Mac, ou un GPU NVIDIA) et sinon sur son processeur ; votre voix y reste.
  - **Modèle** : voir le tableau ci-dessous.
  - **Langues** : **Toutes les langues** (suit la langue que vous parlez) ou **Anglais uniquement** (un peu plus précis en anglais).
  - **Activer · télécharger …** indique ce qui sera téléchargé : le modèle, et whisper.cpp lui-même la première fois (lorsque tout est déjà là, choisir **Sur cette machine** l’active aussitôt). Une barre montre le téléchargement ; **Annuler** l’arrête et désactive la reconnaissance vocale sur le serveur.
  - Sous Linux, l’app télécharge une version de whisper.cpp déjà compilée, qui s’exécute sur le processeur.
  - Sur un Mac, et là où la version déjà compilée ne fonctionne pas, l’app compile whisper.cpp sur cet ordinateur, ce qui demande un compilateur C++ et CMake (sous Debian ou Ubuntu : `sudo apt install build-essential cmake` ; sur un Mac : `xcode-select --install`, puis `brew install cmake`). Sur un Mac, la compilation vise le GPU du Mac (Metal).
  - Un whisper.cpp que vous avez vous-même sur l’ordinateur (compilé pour votre GPU, par exemple) est utilisé tel quel.
  - **Un GPU NVIDIA** sous Linux : whisper.cpp n’a pas de version déjà compilée pour lui ; une fois la dictée en marche sur le processeur, l’app en compile donc une pour le GPU en arrière-plan, avec le kit CUDA de NVIDIA (`nvcc`).
    - Une barre montre l’avancement (compter de 5 à 20 minutes) ; entre-temps la dictée fonctionne sur le processeur, puis sur le GPU ensuite.
    - Sans ce kit, une note le signale, avec **Vérifier à nouveau** pour quand vous l’aurez installé ; si la compilation échoue, la raison s’affiche avec **Réessayer**, et la dictée reste sur le processeur.
  - Quand tout est prêt : « Prêt : whisper.cpp … avec le modèle Base. Votre voix reste ici. », et dessous ce sur quoi il s’exécute, selon ce que whisper.cpp a indiqué la dernière fois (il essaie une seconde de silence dès qu’il est prêt) : « Il s’exécute sur le GPU : Apple M2 Pro (Metal). » ou « Il s’exécute sur le processeur de cette machine. »
  - Si le GPU échoue (mémoire saturée, par exemple), cet enregistrement est traité sur le processeur, la note en donne la raison, et le GPU est réessayé quelques minutes plus tard. **Tester** vérifie qu’il répond et à quelle vitesse. Si quelque chose a échoué, la raison s’affiche avec **Réessayer**.
  - Choisir un autre modèle pendant que la reconnaissance est activée télécharge ce modèle.
- **Un service** : tout service doté de l’adresse de transcription vocale d’OpenAI (`/audio/transcriptions`) : OpenAI lui-même, ou un serveur de votre réseau (Speaches, LocalAI, le serveur de whisper.cpp, un serveur sur GPU). Les enregistrements lui sont envoyés.
  - **Configuration** (puis **Modifier**) sur la ligne du service ouvre un formulaire : **Adresse** (comme `https://api.openai.com/v1`), **Clé d’API** (la plupart des serveurs de votre réseau n’en demandent aucune) et **Modèle** (`whisper-1` sauf si vous en indiquez un autre).
  - **Enregistrer et activer** (puis **Enregistrer**) ; **Tester** sur sa ligne une fois activé ; et **Retirer la clé** dans son menu **⋯** une fois une clé enregistrée. Une fois un service enregistré, choisir de nouveau **Un service** y bascule aussitôt.

Les modèles que whisper.cpp peut utiliser sur cette machine :

| Modèle | Taille | Qualité d’écoute |
| --- | --- | --- |
| **Minuscule** | 74 Mo | Le plus rapide ; il comprend de travers un mot de temps en temps |
| **Base** (par défaut) | 141 Mo | Rapide et suffisant pour la plupart des dictées |
| **Petit** | 465 Mo | Entend mieux ; quelques secondes par phrase sur un processeur |
| **Moyen** | 1,4 Go | Entend le mieux ; lent sans processeur rapide |

Un groupe, **Sur cette machine**, avec sa taille totale, liste ce que whisper.cpp a laissé sur cet ordinateur : whisper.cpp lui-même (« compilé ici pour Metal » ou « pour CUDA » lorsque l’app l’a compilé pour un GPU) et chaque modèle avec sa taille, celui qui est utilisé étant marqué « utilisé ».

Ses menus :

- Le menu **⋯** d’un modèle propose **Retirer** (retirer celui qui est utilisé désactive la reconnaissance vocale sur le serveur, après confirmation).
- **Tout retirer**, dans le menu **⋯** du groupe, retire whisper.cpp et ses modèles ; il s’affiche tant que la reconnaissance vocale sur le serveur est désactivée ou utilise un service.

### Lecture à voix haute

**[Lecture à voix haute](/settings?s=voice&find=Read%20aloud)** : le haut-parleur d’une réponse vous la lit, sans son code. Chaque navigateur garde sa propre voix et sa propre vitesse (le (i) du groupe le précise).

- **Voix** : **Automatique** (la voix du navigateur pour la langue que vous parlez), ou n’importe quelle voix de ce navigateur, celles de votre langue en premier. Chacune indique sa langue, et « en ligne » lorsqu’elle a besoin d’internet.
- **Vitesse** : de 0,5× à 2×.
- **Essayer** : **Écouter un échantillon** lit une phrase avec cette voix et cette vitesse.

Si le navigateur ne sait pas lire du texte à voix haute, la section l’indique.

## Faire lire une réponse à voix haute

1. Pointez une réponse : un haut-parleur apparaît en haut à droite, à côté du bouton de copie.
2. Cliquez dessus. Une barre au-dessus de la zone de message affiche **Lecture à voix haute**, la partie en cours sur combien, et les premiers mots de la réponse.
3. Mettez en pause et reprenez depuis la barre, ou arrêtez-la à cet endroit ou avec le haut-parleur.

![La barre au-dessus de la zone de message qui indique Lecture à voix haute, avec la partie en cours et les premiers mots de la réponse](images/documents-voice-readaloud.webp)

La lecture se fait en mots simples : le code est omis, les liens sont lus par leur texte, les adresses web par leur site, et les tableaux ligne par ligne. Lancer la lecture d’une autre réponse arrête la première, et quitter la conversation l’arrête. Le haut-parleur s’affiche lorsque vous pointez avec une souris ; sur un téléphone, le mode mains libres vous lit les réponses (« Lis-moi la réponse »).

## Parler à l’app en mains libres

Le mode mains libres sert lorsque vous ne pouvez pas regarder l’écran, par exemple en marchant : vous parlez, l’app agit et dit ce qu’elle a fait, puis elle écoute de nouveau. Elle démarre des sessions, leur transmet vos mots, dit où elles en sont, répond à leurs demandes d’approbation et vous lit leurs résultats.

![L’écran mains libres : la session suivie, le grand bouton rond indiquant Écoute, et ce qui a été entendu](images/documents-voice-handsfree.webp)

### Le démarrer et y mettre fin

- Dans une session, le bouton casque de la zone de message (**Mains libres**, à côté du microphone) l’ouvre en suivant cette session.
- Sur la page de démarrage, le même bouton l’ouvre sans suivre de session en particulier.
- Dans la zone de recherche (Ctrl+K, ⌘K sur un Mac), l’action **Parler en mains libres** l’ouvre aussi.

Il occupe tout l’écran, dit « Je vous écoute », et demande à l’appareil de garder l’écran allumé tant qu’il est ouvert. En haut, vous voyez la session suivie (ou « Parler à Hydor »). Dessous, vous voyez ce qu’il a entendu, entre guillemets, et sa réponse.

Le grand bouton rond indique ce qu’il fait : **Écoute…**, **Travail en cours…**, **Parole** ou **En pause : touchez pour écouter**.

- Touchez le bouton rond pendant qu’il parle pour l’interrompre ; touchez-le à d’autres moments pour mettre en pause ou continuer à écouter.
- Pour y mettre fin, dites « Au revoir » (ou « Salut », « C’est tout », « Arrête d’écouter », « Fin des mains libres », « Quitter »), ou touchez la croix en haut à droite.

### Ce que vous pouvez dire

- **Démarrer une session** : « Démarre une session pour planifier mon week-end en Crète ». Elle démarre comme depuis la page de démarrage : avec le programme, le modèle, l’effort, les autorisations, l’agent et le projet que vous y avez choisis en dernier, dans un nouveau dossier de tâche (ou dans le dossier que vous y avez choisi en dernier). Dès lors, il suit cette session.
- **Dire quelque chose à une session** : « Dis-lui d’utiliser les unités métriques ». Les mots sont transmis à la session suivie, comme votre message.
- **Demander où en sont les choses** : « Où en sont mes sessions ? ». Il dit ce qui travaille, ce qui a besoin de vous et ce qu’il demande, et ce qui s’est terminé récemment.
- **Entendre le résultat** : « Lis-moi la réponse ». Il énonce la dernière réponse de la session suivie (ou, s’il n’en suit aucune, de la session la plus active ou la plus récente). Une longue réponse est donnée en résumé, en trois à cinq phrases ; lorsque l’app est affichée dans une autre langue que l’anglais, chaque réponse est donnée en résumé dans cette langue.
- **Répondre à une demande d’approbation** : « Approuve » ou « Refuse », lorsque la session suivie (ou, s’il n’en suit aucune, n’importe quelle session) attend un simple oui ou non. Une question, un plan ou un formulaire doit recevoir sa réponse à l’écran, et il vous le dit.
- **Arrêter le travail** : « Stop » arrête ce que fait la session suivie (cela ne met pas fin au mode mains libres).
- **Basculer** : nommez une autre session (« Parlons du voyage en Crète ») et il suit celle-là.
- Poser une question sur l’app, ou sur n’importe quoi d’autre : il répond brièvement, ou vous interroge lorsqu’il n’est pas sûr.

### Ce qu’il vous dit de lui-même

- Lorsque la session suivie se termine : « … est terminée. Dites “lis-la” pour entendre la réponse. »
- Lorsqu’une session a besoin de vous : « … a besoin de vous : … », puis « Dites approuve ou refuse » pour un simple oui ou non, ou « Répondez à l’écran ». Il suit ensuite cette session, de sorte que « Approuve » y répond.
- Lorsqu’une session s’arrête sur une erreur : « … s’est arrêtée sur une erreur. »

Il cesse d’écouter pour dire cela, puis écoute de nouveau. Les sessions de vos autres machines ne sont pas annoncées.

### Bon à savoir

- Le modèle d’appoint comprend ce que vous dites ([Paramètres → Agents → Modèles → Modèle d’appoint](/settings?s=models&find=Helper%20model)). S’il est inaccessible, les mots simples fonctionnent encore : « état », « approuve » ou « oui », « refuse » ou « non », « stop », « lis », « démarre … » ; tout le reste est transmis à la session suivie, ou démarre une nouvelle session s’il n’en suit aucune.
- Il répond dans la langue d’affichage de l’app (Paramètres → Général → Langue), et écoute dans la langue que vous parlez (Paramètres → Voix), sinon dans celle de l’app.
- Il parle avec la voix et la vitesse réglées dans [Lecture à voix haute](/guide/documents-voice#read-aloud).
- Il lui faut un navigateur capable de lire à voix haute, et un moyen d’écouter : la reconnaissance vocale du navigateur lui-même (Chrome, Edge, Safari), ou la reconnaissance vocale sur le serveur. Le casque n’apparaît que là où cela peut fonctionner.
  - Avec le serveur, chaque phrase se termine après une seconde et demie de silence (une demi-minute au maximum), et il se remet à écouter après 15 secondes de silence.
- Si le microphone n’est pas autorisé ou s’il n’y en a pas, il le dit une seule fois et se met en pause : autorisez-le dans le navigateur, puis touchez pour écouter.

## Demander à un agent

- « Comment afficher toute une page de PDF à l’écran ? »
- « Remplis le formulaire ~/Downloads/visa-application.pdf avec mes informations de mon profil, et demande-moi le reste. »
- « Écris la date du jour et mon nom sur les lignes de ~/Documents/permission-slip.pdf, et coche Oui. »
- « Extrais les pages 3 à 5 de ~/Documents/contract.pdf dans un fichier à part. »
- « Relis le code de `src/app.ts:42` et dis-moi ce qu’il fait. »
- « Prépare dès maintenant les suggestions de mots, avant que je tape, et préviens-moi quand elles sont prêtes. »
- « Fais en sorte que les suggestions de mots n’affichent que celles dont tu es le plus sûr, et pas le mot suivant. »
- « Empêche les suggestions de mots d’apprendre des réponses des agents, et fais-les apprendre seulement quand je le demande. »
- « Mets en pause l’apprentissage des suggestions de mots, et reprends-le ce soir. » / « Arrête l’apprentissage en cours. »
- « L’apprentissage des suggestions de mots utilise-t-il la carte graphique ? Sinon, pourquoi ? » / « Fais apprendre les suggestions de mots uniquement sur le processeur. »
- « Le modèle de langage tourne-t-il pour les suggestions de mots ? Sinon, pourquoi ? »
- « Désactive les suggestions de mots dans ce navigateur uniquement. »
- « Combien de frappes les suggestions de mots m’ont-elles fait économiser ? » / « Combien de fautes de frappe ai-je corrigées avec Tab ? »
- « Arrête de signaler les fautes de frappe, mais garde les mots en gris. » / « Ne suggère pas de mots à l’intérieur d’un texte. »
- « Active la correction des phrases entières dans les suggestions de mots. » / « Peut-on corriger des phrases entières sur cet ordinateur ? Sinon, pourquoi ? »
- « Oublie les mots que je t’ai demandé de laisser tels que je les ai tapés. »
- « Les suggestions de mots ont-elles déjà ajusté à mon écriture le degré de certitude requis ? »
- « Active la reconnaissance vocale sur cet ordinateur, avec le modèle Small. »
- « Utilise mon serveur de reconnaissance vocale à l’adresse http://192.168.1.20:8000/v1 pour la dictée, avec le modèle whisper-large-v3. »
- « Quels modèles whisper y a-t-il sur cet ordinateur, et quelle place occupent-ils ? Retire ceux qui ne sont pas utilisés. »
- « La dictée fonctionne-t-elle sur mon GPU ? Si ce n’est pas le cas, pourquoi ? »
- « Quels modèles d’image les agents utilisent-ils actuellement pour la plupart des images et pour les images simples, et combien coûte environ une image avec chacun ? »
- « Remplace le modèle d’image pour la plupart des images par le moins cher qui sache modifier des images. »
- « Utilise Recraft V4.1 Flash pour les images simples. »
- « Installe les outils d’image sur cet ordinateur. »
- « Les outils d’image fonctionnent-ils ici sur la carte graphique ? Si l’un d’eux tourne sur le CPU, pourquoi ? »
- « Crée une icône plate représentant un vélo en #0f766e et #f59e0b, sous forme de dessin qui reste net. »
- « Trace ~/data/sales.csv en barres mensuelles, 2025 contre 2026, et annote le bond du printemps. »
- « Trouve trois photos libres de droits des tramways de Lisbonne pour mes diapositives de voyage, avec leurs crédits. »
- « Supprime l’arrière-plan de ~/Pictures/mug.jpg. »
- « Efface l’homme à gauche dans beach.jpg ; si le résultat paraît baveux, fais-le faire par un modèle d’image. »
- « Recadre ~/Pictures/team.jpg en 16:9, éclaircis-la un peu et floute les visages à l’arrière-plan. »
- « Coupe demo.mp4 pour ne garder que la partie de 0:12 à 0:40, ajoute « Our new app » par-dessus le début, et fais-en aussi un GIF. »
- « Retire les euh et les longues pauses de interview.m4a, réduis son souffle de fond et mets-le au même volume qu’un podcast. »
- « Empêche les agents de créer des images. »
- « Quels modèles vidéo produisent du son, et combien coûte une seconde avec chacun ? »
- « Fais utiliser Kling aux agents pour les vidéos. »
- « Empêche les agents de créer des vidéos. »
- « Quel modèle de musique les agents utilisent-ils, et combien coûte une chanson ? »
- « Utilise ElevenLabs v3 pour les voix off, avec la voix George. »
- « Empêche les agents de créer de l’audio. »
