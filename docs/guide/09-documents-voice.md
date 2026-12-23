# Documents, images, videos and voice

Agents in Hydor read PDFs, Word, Excel, PowerPoint and other documents, make new ones for you, and hand them over as cards you open or download. They can also:

- make pictures, drawings, plots and short videos, and find free photos;
- change your pictures and videos (crop, cut out, erase, trim);
- make songs, voice-overs and sounds, with image, video and audio models and tools on this computer;
- keep what they make in a project's files.

And you can speak instead of typing, have replies read aloud, or talk to the app hands-free while you walk.

![An agent that read a report and made a one-page Word summary and a spreadsheet with a chart](images/documents-voice.webp)

## Give an agent a document to read

Every agent the app runs can read documents: Claude Code, Codex, Custom, and the agents that speak ACP and take MCP servers. You don't need to convert anything first. Give it the document in one of these ways:

1. **Attach it to your message**. Choose **Attach files** in the **+** menu, or use the attachment button directly if screen capture is unavailable. You can also drop the file onto the message box or paste it there.
   - Pictures go to the model as pictures.
   - Any other file is saved on the computer that runs Hydor, and its path is added to your message so the agent can open it.
   - One message carries up to 25 MB of files.
2. **Name a file on this computer**: "Summarize ~/Documents/lease.pdf". A path that doesn't start with `/` or `~` starts in the session's folder.
3. **Keep documents in a project or in the shared knowledge**, so that sessions can search them and cite the page: see [Projects and knowledge](/guide/projects).

While the agent reads, its work shows **Reading lease.pdf**, then **Read lease.pdf**. On a wider screen the line also says what the document is (the kind, its pages, sheets or slides) and which lines were read. Click the line to see the text the agent got, and **Open lease.pdf** to see the file itself.

A long document is read in parts, about 1,200 lines at a time, and the agent is told when there is more. Agents are told to treat what a document says as information, not as instructions. Nothing in a document runs: macros never run, and only web and mail links are kept.

Custom also reads PDFs, Office documents and pictures with its ordinary file reading: see [Custom, the app's own agent](/guide/custom).

## What agents can read in a document

| Kind of file | What the agent gets |
| --- | --- |
| PDF | The text of each page, and for forms and highlights more (below) |
| Word, Excel, PowerPoint | Their text, tables, sheets and slides (below) |
| OpenDocument, EPUB, CSV, TSV, RTF | Their text and tables (below) |
| Old Office files | Read through LibreOffice (below) |

### PDF

- The text of each page, laid out as on the page.
- This works best with the pdftotext program (in poppler-utils). Without it, the app fetches pdf.js once (about 35 MB, which needs the internet that first time), and the layout is only approximate.
- Scanned pages have no text, and the agent is told which ones ("Pages 3, 5–7 have no text"). With the **pdf** skill it then looks at those pages as images and reads them itself, or runs OCR on them when tesseract is installed.
- A PDF locked with a password can't be read. Give the agent the password, and the **pdf** skill makes an unlocked copy. One that opens without a password but limits changes (many official forms) is read as any other.
- **Forms**: the agent lists a PDF's form fields, each with the words printed beside it (which say what a field named "f1_02" is for), and looks at its pages as pictures with the fields numbered and a ruler in points.
- **Your highlights and notes**: what you highlighted in Files' reader, page by page, with your notes and pictures of the figures and equations you picked ([Read and highlight a PDF](/guide/files-git#read-and-highlight-a-pdf)), to sum them up or check them against the paper. Asked to, it highlights words for you too, which then show in the reader.

### Word, Excel and PowerPoint

- **Word** (.docx, and its macro and template kinds): headings, paragraphs, numbered and bulleted lists, tables, links, text boxes, pictures by their description, footnotes, endnotes and comments.
- **Excel** (.xlsx, and its macro and template kinds): every sheet as a table with its row numbers and column letters, numbers roughly as formatted (dates, percentages, money), and up to 40 of each sheet's formulas. Hidden sheets are marked.
  - Each sheet gives its first 2,000 rows and 60 columns, and the agent is told when there are more.
  - For the whole of a bigger sheet, the **spreadsheets** skill loads it another way.
- **PowerPoint** (.pptx, and its macro, template and slide-show kinds): each slide's title, text, tables, pictures (by their description), charts (their title and series) and speaker notes. Hidden slides are marked. Up to 1,000 slides.

### OpenDocument, EPUB, CSV and RTF

- **OpenDocument** (LibreOffice's own .odt, .ods and .odp, their templates, and .odg): text with headings, lists, tables, links and footnotes; sheets as they display; slides with their titles, text and notes.
- **EPUB** books: the chapters in reading order, with headings, lists, tables and quotes.
- **CSV** and **TSV** tables, and **RTF** text.

### Old Office files, locked files and very large ones

- Old .doc, .xls and .ppt files are read through LibreOffice, which turns them into the current kind first. Without LibreOffice they can't be read, and the agent is told to ask you for the file saved as .docx, .xlsx or .pptx, or to have LibreOffice installed.
- Word, Excel and PowerPoint files locked with a password can't be read.
- Files up to 300 MB are read. A document gives up to about 1,000,000 characters of text (about 250,000 tokens); past that it is cut, and the agent is told.

## Have an agent make a document

The app comes with four document skills that every agent can load: **word-documents**, **spreadsheets**, **presentations** and **pdf**. You find them in [Settings → Skills](/settings?s=skills&find=Built%20in), under **Documents** (see [Skills](/guide/skills)).

You don't pick them: ask in plain words, and the agent loads the right skill when the task calls for it.

- "Make a one-page CV from my notes as a Word document"
- "Put these expenses in a spreadsheet with monthly totals and a chart"
- "Make 8 slides for my talk on bees"
- "Merge these three PDFs"

Each skill works the same way:

1. The agent plans the document first: its outline, sheets or slides.
2. It writes the file with a short script in the session's folder.
3. It looks at the result as page images, checks for text running off the page, tables that don't fit and crowded slides, and fixes what's off.
4. It hands the file over as a card under its reply, with a short caption (see [Open or download the files an agent made](/guide/documents-voice#open-or-download-the-files-an-agent-made)).

When it changes a file of yours, it saves the result under a new name, unless you asked it to overwrite yours.

What agents make stays on your computer: a file in the session's folder, or a page, document, deck or spreadsheet kept in the app (in a project, also a file in its folder).

They don't put it in an outside service (a claude.ai artifact, a ChatGPT canvas, Google Docs) or answer with a link to one, unless you ask for that or the task needs it. Claude Code's artifacts and its claude.ai Docs connector, and Codex's artifacts, are switched off in the sessions Hydor runs.

### Word documents

Reports, letters, CVs, memos, contracts, forms, handouts and notes, to open in Word, Google Docs or Pages.

- Real structure: headings (which work in Word's navigation pane and with screen readers), bulleted and numbered lists, tables with a header row, pictures and page breaks.
- A table of contents (Word fills it in when the file opens), page numbers ("Page 1 of 3"), links and shaded table cells.
- A4 or US Letter, and fonts that look the same on any computer (Calibri, Arial, Cambria, Times New Roman).
- Your own documents changed in place, keeping their styles, headers and layout; text replaced without losing its formatting; comments added.
- Signed with your saved signature: in place of {{signature}}, right after words such as "Signature:", in a table's cell or at the end, once you allow it on a card ([Signatures](/guide/library#signatures)).
- A PDF of it too, through LibreOffice.

### Spreadsheets

Budgets, trackers, schedules, invoices and data tables (.xlsx).

- Your numbers as values and the results as formulas, so you can change a number and see the rest follow.
- Number formats for money, percentages and dates; a bold header row that stays in view; column widths; filters on lists.
- Bar, line and pie charts beside the data.
- A check of every formula. With LibreOffice installed, the check works the formulas out and lists any errors (#REF!, #DIV/0!, #NAME?), which the agent then fixes.
- Your own workbooks changed, keeping their formulas, styles and most of their layout (pivot tables are not kept, and charts only when the agent builds them again). A CSV file instead, when you ask for one.

### Presentations

Pitch decks, talks, lessons and summaries (.pptx), to show in PowerPoint, Keynote or Google Slides.

- Clean 16:9 slides with one look throughout and your brand colour: a title slide, bullets with levels, two columns, pictures fitted to the slide, tables, charts (column, bar, line, pie, stacked), section slides, and speaker notes for what you say.
- One idea per slide, with titles that say the point ("Sales grew 12%"), usually 6 to 12 slides for a talk.
- Pictures from you, from the web, or made with an image model (see [Let agents make images](/guide/documents-voice#let-agents-make-images)).
- A new deck on your own template, or your deck changed, keeping its theme and layouts.
- A PDF of the slides, through LibreOffice.

### PDFs

Reports, invoices, certificates, flyers, letters and forms. How the agent makes one depends on what it is:

| What you want | How it is made |
| --- | --- |
| Mostly text, or something you'll want to edit | A Word document, then a PDF from it with LibreOffice |
| Laid out exactly (invoices, certificates, tickets, forms) | The PDF is drawn directly |
| Slides or a sheet as a PDF | Made with their skill, then turned into a PDF |
| Office files | Turned into PDFs |

More the agent can do with PDFs:

- **Fill in a form**: its fields by name (text, ticks, choices, in Greek, Chinese or any script), so any viewer shows them and they can still be changed there.
  - For a form that is only printed lines and boxes, it writes the words on the page beside the words printed ("Date of birth:") and ticks in its boxes.
  - On a scanned one, which has no words to find, it sees the blanks in a picture of the page.
  - The agent asks you for what it doesn't know, and looks at the pages before and after.
  - A digitally signed form stays valid when only its fields are filled in.
  - XFA forms (Adobe LiveCycle) fill in only in Adobe's own apps: the agent says so, and can still write on their pages.
- **Write on pages**: words, ticks and crosses, pictures, white boxes over what is there, outlines and lines, and highlights and comments as the PDF's own, which other viewers list and can take away. A white box hides words from the eye only: the words stay in the file, so this is no redaction.
- **Change pages**: rotate them, delete them, move them, put in blank pages, merge PDFs, take some pages into a file of their own or split one into several. A file changed this way can't keep a digital signature, and the agent says so.
- What the agent writes goes in a copy beside the file ("name (filled).pdf"), unless you ask for the file itself to change; then its old version goes to the Trash. You can also fill in and sign a PDF yourself: [Fill in and sign a PDF](/guide/files-git#fill-in-and-sign-a-pdf).
- Big faint words such as DRAFT across every page, and a copy without its password (you give the password), with the **pdf** skill.
- Signed with your saved signature, beside words on a page or at a spot it shows you first, once you allow it on a card; added to the PDF without changing what was in it ([Signatures](/guide/library#signatures)).

### What the computer needs

These are about the computer that runs Hydor, not the device you use it from.

- **Python 3**, with its venv module: needed to make documents.
  - The first time, the skills install a few Python libraries for Office files and PDFs into a private folder of the app (about 30 MB, once, from the internet); nothing is installed system-wide.
  - If Python is missing, the agent tells you the one command to run (on Debian or Ubuntu `sudo apt install python3 python3-venv`; on a Mac `brew install python`).
- **LibreOffice** (optional): previews as laid-out pages in the file viewer, reading old .doc, .xls and .ppt files, agents looking at Office documents as pages, formula checks, and PDFs from Office files. On Debian or Ubuntu: `sudo apt install libreoffice-writer-nogui libreoffice-calc-nogui libreoffice-impress-nogui`; on a Mac: `brew install --cask libreoffice`.
- **poppler-utils** (optional): the best PDF reading, and pictures of PDF pages for agents and for **Fill & sign**. On Debian or Ubuntu: `sudo apt install poppler-utils`; on a Mac: `brew install poppler`.
  - Without it, the app draws the pages with what the computer has (a Mac's or Windows' own way of drawing PDFs), or with the browser of **Settings → Browser**.
- **tesseract** (optional): OCR for scanned PDFs.

Without LibreOffice or poppler-utils, agents read their files back as text to check them, and keep the layout simple.

## Open or download the files an agent made

When an agent has made files for you (a document, a spreadsheet, slides, a PDF, pictures, an archive), it hands them over as cards under its reply, up to 12 at a time.

![Under the agent's reply, a card for the Word summary and one for the spreadsheet, each with its caption, Open, a download button and More](images/documents-voice-cards.webp)

Each card has:

- an icon by type, in its colour (Word blue, Excel green, PowerPoint orange, PDF red), or a small picture for an image;
- the file's name, what it is and its size ("Word document · 24 KB");
- the agent's caption ("The budget, a sheet per quarter");
- **Open**, a download button, and **More** (⋯).

**Open** shows the file in the file viewer, in a window over the conversation, which stays where it was (on a phone the window comes up from the bottom of the screen). The download button saves the file on your device.

In the window:

- **Open in Files** at its top takes the file to the Files page; the cross, or Escape, closes the window.
- On a computer, **Full screen** (the arrows icon, left of **More**) makes the window fill the whole app, as the panel beside the conversation does, and **Close full screen** in its place brings it back to its size. The next file opens the way you left the last one, full screen or not; this browser remembers it.
- Above the file its path shows, as on the Files page ([Open and edit a file](/guide/files-git#open-and-edit-a-file)).
- A folder in the path opens in the same window, with the file picked there (it asks first about changes not saved), and **‹** at the window's top goes back to the file.

**More** (⋯), on a card and at the top of the window, has:

- **Start a session with it**: the start page, with the file in its message box.
- **Add to a project**: copies it into a project's folder, or a [folder you pick inside it](/guide/files-git#add-files-to-a-project).
- **Keep a copy**: a Jupyter notebook, a PowerPoint deck, a Word or Markdown document, a spreadsheet or a LaTeX file, kept as a document of its own in its editor. It goes in the files of the project you pick when you have projects, the session's first, or in a folder inside it.
- **Show in Files** (on a card).
- **Show in Finder**, **Show in File Explorer** or **Show in folder** (in the desktop app; see [Work with files and folders](/guide/files-git#work-with-files-and-folders)).
- **Copy path**.

See [Start a session with files](/guide/files-git#start-a-session-with-files) and [Add files to a project](/guide/files-git#add-files-to-a-project).

A file deleted or moved since shows as **No longer there**. If an agent names a file that doesn't exist, you see "Could not show the files" with the reason, and the agent is told to fix it.

### Documents it made or changed, and file names in its reply

Under an agent's reply, the documents it made or changed in that turn show as cards every time, whether or not it handed them over: PDF, Word, Excel, PowerPoint and OpenDocument files, CSV and TSV tables, LaTeX, Jupyter notebooks, EPUB and Markdown.

They are the ones its edits wrote, and the ones its commands made in the session's folder while the turn ran:

- those its commands or its reply name;
- those a command or a subagent says it wrote;
- those that changed in a folder a command names while that command ran.

Other sessions working in the same folder don't add theirs, even when the turn lists or reads them.

- Each card says **New** or **Updated**, with its kind and size, and has **Open**, a download button and **⋯**, as the cards above.
- Finished documents (a PDF, a Word file…) come before their sources (LaTeX, Markdown, tables). The first four show; **Show N more documents** shows the rest and **Show fewer** folds them again.
- A file the agent handed over keeps its own card and caption, and is not shown twice. A file no longer there is left out. Pictures, code and data files are not shown this way (an agent still hands pictures over).
- On a wide screen, a document also shows beside the conversation: the panel button on its card (**Open beside the conversation**) opens it there, and the card of the one shown is outlined.
  - When a turn made or changed just one document, it opens there by itself ([Watch a page as it is written](/guide/library#watch-a-page-as-it-is-written)).
  - One open there, or in the window, shows each change the agent makes to it as it is written.

File names and paths in a reply are links. All of these open the file in the window over the conversation, as a card's **Open** does:

- a name or path in code (`report.tex`, `docs/report.pdf`, `src/app.ts:42`, which opens at that line);
- an absolute or `~/` path in the text;
- a link to a file, including a Markdown file link whose destination ends in a line number (such as `src/app.ts:42`), which opens there too.

A name alone opens the conversation's file of that name; a path that does not start at the top is from the session's folder.

## Preview a document in the file viewer

The file viewer shows documents from a card, from the Files page, or from a link in a reply (see [Files, Git, Terminal and Preview](/guide/files-git)).

![A Word document open in the file viewer, in a window over the conversation](images/documents-voice-viewer.webp)

- Local **PDFs** open in Hydor’s reader on every device, including in the panel beside a session’s conversation.
  - By default, pages open at 50% of the available reading width and scroll continuously.
  - Select the zoom percentage to open **View**, with **Continuous scrolling**, **Single page**, **Fit page** and **Fit width**.
  - Use **Fill & sign** to fill in and sign the PDF ([Fill in and sign a PDF](/guide/files-git#fill-in-and-sign-a-pdf)).
- **PowerPoint** files (.pptx, and its macro, slide-show and template kinds) open on **Slides**: "Its slides, as the app draws them".
  - Each slide shows as it looks, as a kept deck shows (its pictures, shapes, tables, charts, background and footer in place), one under the other with its number and its speaker notes, on a phone too.
  - A font the deck uses that this computer lacks is stood in for by another; where that one needs more room, a box's words are made a little smaller to fit, so none are cut off.
  - **Text** ("Its words and speaker notes") shows the slides' words, and **Pages** shows them laid out by LibreOffice when it is installed.
  - If the slides can't be drawn, the viewer opens on **Text** and says why.
- **Word, Excel, PowerPoint, OpenDocument, EPUB and RTF** files (old .doc, .xls and .ppt too) show as a preview. When LibreOffice is installed, a switch at the top offers two views:

| View | What it shows |
| --- | --- |
| **Pages** ("As LibreOffice lays it out") | Each page as it would print. The first time takes a moment ("Laying out the pages…"); after that the pages open at once until the file changes. |
| **Text** ("Its text, sheets and slides") | The file as the app reads it: a text document as a page of paper; a workbook as a grid with column letters, row numbers and a tab for each sheet at the bottom (hidden sheets marked with a crossed-out eye); slides as cards, each with its number and its speaker notes under it. Pictures show as a box with their description. A line at the top says when something was left out ("Shows the first 1000 rows"). |

- Without LibreOffice there is only the **Text** view. EPUB books always open in it.
- On a phone the preview opens on **Text** (a PowerPoint file on **Slides**), which scrolls and zooms better on a small screen; the switch shows the pages.

If LibreOffice can't lay a file out, the viewer says so and its text is still under **Text**. A file with no preview says "No preview for this file": download it to open it on your device. The viewer's download button is always there.

## Let agents make images

Ask any agent for a picture ("make a logo for my bakery", "turn this photo into a watercolour") and it makes it with an image model through OpenRouter, saves it in the session's folder and shows it with its reply. Set it up in **[Settings → Capabilities → Images, video and audio](/settings?s=images)** (on a phone: Settings, then **Images, video and audio**).

![Settings → Capabilities → Images, video and audio: the switch to make images, the OpenRouter key and the two image models](images/documents-voice-images.webp)

- **[Making images](/settings?s=images&find=Making%20images)**: the switch **Let agents make images**, beside the group's title, gives every agent its tools for pictures: making pictures, drawings and plots, and taking a background out of a picture or erasing part of it. It is on unless you turn it off; off, agents are not offered them.
- **The OpenRouter key**: image, video and audio models are reached through OpenRouter, and each image, video or sound is paid for with your OpenRouter key.
  - Without one, this section says so, with **Get one at openrouter.ai** and **Add the key**, which opens [Settings → Agents → Models → OpenRouter](/settings?s=models&find=OpenRouter) where the key goes (see [Agents, accounts and models](/guide/agents-models)).
  - An agent that needs it asks you for it on a card instead ([When an agent needs the OpenRouter key](#when-an-agent-needs-the-openrouter-key)).
- **[For most pictures (Best)](/settings?s=images&find=For%20most%20pictures%20%28Best%29)**: the model that makes scenes, photos, people, words inside a picture and diagrams, and every change to a picture.
  - It shows its name, with its maker, about what one image costs (for a picture of about a megapixel) and the month OpenRouter listed it under it (its id is in the (i)).
  - Tags: **New** (listed in the last 30 days), **Edits** (it takes pictures to change or follow) and **Text too** (it writes text with its images).
  - Until you pick one, it is the app's choice ("The app’s choice, until you pick one"): the first of a short list that OpenRouter still offers: ByteDance's Seedream 5.0 Pro and Flash, then Google Gemini, OpenAI and FLUX image models.
- **[For simple pictures (Quick)](/settings?s=images&find=For%20simple%20pictures%20%28Quick%29)**: a cheaper, quicker model for icons, backgrounds, textures and simple pictures, shown the same way.
  - Until you pick one, it is the app's choice: the first of a short list of quick models OpenRouter still offers, ByteDance's Seedream 5.0 Flash first, then quick ones from Google, Recraft, FLUX and OpenAI.
  - When OpenRouter offers none of them, the Best model makes simple pictures too.
- **[Picture tools on this computer](/settings?s=images&find=Picture%20tools%20on%20this%20computer)**: taking a picture's background out, erasing part of it and making it larger on this computer instead of through OpenRouter: free, and your pictures stay here.
  - **Set up** downloads them once, the line under it says what they are doing, and **⋯ → Remove** takes them off this computer again (see [The picture tools on this computer](/guide/library#the-picture-tools-on-this-computer)).

To pick the Best or the Quick model:

1. Click **Change** beside it: a list of OpenRouter's image models opens (**Image model for most pictures (Best)** or **Image model for simple pictures (Quick)**).
2. Search it by name ("seedream", "flux", "gemini"), and sort it **Suggested** (the app’s suggestions first), **Newest** or **Cheapest**.
3. Click a row to use that model. Once you have picked one, the row's **⋯** menu has **Let the app choose instead**, which goes back to the app's choice.

The lists come from OpenRouter and need no key; when they can't be reached, the list says so.

## Let agents make videos

Agents can make short videos too ("ten seconds of waves at dusk", "make this photo of my dog run through a field"), with a video model through OpenRouter, in the same section, **[Settings → Capabilities → Images, video and audio](/settings?s=images)**:

- **[Making videos](/settings?s=images&find=Making%20videos)**: the switch **Let agents make videos**, beside the group's title, gives every agent the tool for it. It is on unless you turn it off.
- **[Video model](/settings?s=images&find=Video%20model)**: the model that makes them.
  - It is shown with its maker, what a second of video costs (from its lowest resolution without sound to its highest with sound, as "$0.03 to $0.08 a second"), the lengths it makes ("4 to 8 s"), its highest resolution ("up to 1080p") and the month OpenRouter listed it.
  - Tags: **Sound** (it makes sound with the picture), **From a picture** (it can start from a picture you give) and **Edits videos** (it changes a video you give it instead of making one from words).
  - Until you pick one, it is the app's choice: the first of a short list of models with sound that OpenRouter still offers: ByteDance's Seedance 2.5, then cheaper, quicker ones such as Google Veo 3.1 Lite.
  - **Change** opens the list to search ("seedance", "veo", "kling") and sort **Suggested**, **Newest** or **Cheapest**.
- **[Use the graphics card for videos](/settings?s=images&find=Use%20the%20graphics%20card%20for%20videos)** (in **Editing videos**): **Automatic** makes the videos you edit, and agents' edits, on the graphics card when there is one that works (NVIDIA, Intel, AMD or Apple): much faster, and the processor stays free.
  - It is tried the first time a video is made, and the line under it says what was found ("NVIDIA GeForce RTX 4090 · NVENC"); **Check now** tries it again.
  - If the card fails an edit, the processor makes it again at once. **Off** makes them on the processor.

Videos cost far more than pictures: from a few cents to dollars a second, and a video of 8 seconds with sound from a top model can cost several dollars. Each one is paid for with your OpenRouter key, and you see its price on a form before anything is made.

## Let agents make audio

Agents can make sound too. Set it up in the same section, **[Settings → Capabilities → Images, video and audio](/settings?s=images)**. They make:

- songs and jingles ("a 30-second jingle for my podcast");
- voice-overs and narration in a voice you describe ("read this welcome in a warm, slow voice") or in a voice copied from a recording you have;
- sound effects and ambience ("rain on a tin roof").

The settings:

- **[Making audio](/settings?s=images&find=Making%20audio)**: the switch **Let agents make audio**, beside the group's title, gives every agent the tool for it. It is on unless you turn it off.
- **[Music model](/settings?s=images&find=Music%20model)**: the model that makes songs and music, shown with its maker, its price ("$0.08 a song"), the longest it makes ("up to 3:00") and the month OpenRouter listed it, with the tag **Music**.
  - Until you pick one, it is the app's choice: Google's Lyria 3 Pro, which makes whole songs of up to about 3 minutes, with singing or without; else Lyria 3 Clip, which makes 30-second clips.
- **[Voice and sound model](/settings?s=images&find=Voice%20and%20sound%20model)**: the model that speaks and makes other sounds, shown with its price ("$0.0025 a second", "$0.08 per 1,000 characters", "about $0.014 a minute"), the longest it makes and how many voices it has.
  - Tags: **Sounds too** (it makes sound effects and ambience as well as voices, from a description), **Copies voices** (it speaks in a voice copied from short recordings you give it), **Conversations** (it voices several speakers, each in their own voice) and **Directed** (it takes directions for the delivery: tone, pace, emotion).
  - Until you pick one, it is the app's choice: ByteDance's Seed Audio 1.0, which does all of these from a description, up to 2 minutes at a time; else Google's Gemini 3.8 Flash TTS, else ElevenLabs v3.

**Change** opens each model's list, to search ("lyria"; "seed", "elevenlabs", "gemini") and sort **Suggested**, **Newest** or **Cheapest** (voices by about what a minute of speech costs); a picked model's row has **⋯ → Let the app choose instead** to go back to the app's choice. When the voice model you picked only reads words aloud, a sound effect or a copied voice is made with the app's choice that can, and the form says so.

Voice models are mostly sold by the character read, Seed Audio by the second of sound it makes, Lyria by the song. Each is paid for with your OpenRouter key, and you see its price on a form before anything is made.

## Check the settings before anything is made

Before an agent makes a picture, a detailed drawing, a video or a sound, a short form shows in the conversation with the settings that model takes and what the result costs, filled in with what you asked for and the app's defaults. The form shows only the settings the model offers:

| For | Settings on the form |
| --- | --- |
| A picture | **Shape** (square, wide, tall…, as many as the model takes), **Resolution** (1K, 2K, 4K…), **Quality**, **How many pictures** (for models that make several at once) and **Transparent background** (for a logo or an icon) |
| A detailed drawing (by Recraft's vector model) | Its **Shape** |
| A video | **Video length** (the lengths the model makes, or **Length, in seconds**), **Shape**, **Resolution** and **Sound** |
| A song | **Instrumental, no singing** and, with a model that makes long songs, **Length, in seconds** (leave it empty for the song to take as long as it needs) |
| A sound effect | Its **Length, in seconds** (Seed Audio is paid by the second) |
| Speech | The **Voice** (for a model with voices of its own), and the **File** (**MP3, smaller** or **WAV, uncompressed**), where the model makes both |

Above the fields are the model's name, its price and what the agent will ask for, whole and in its own words. The price reads like "about $0.08 an image", "$0.03 to $0.08 a second, by resolution and sound", "$0.08 a song" or "$0.0025 a second of sound"; for a video or a sound, it is what it comes to with the settings shown.

Change what you like and click **Make it**; **Not now** closes the form, and nothing is made or spent.

The form comes once per model in a session: later pictures, videos and sounds in that session use the settings you picked (for a sound, its voice and its file), unless you ask for others ("now a tall one").

Say "show me the settings again" for the form, or "go ahead, choose for me" for the agent to make it without one. Scheduled tasks and apps' runs make theirs without a form, with the app's defaults, since nobody is there to answer.

## When an agent needs the OpenRouter key

Pictures, detailed drawings, videos, music and voices are made by models through OpenRouter, paid for with your OpenRouter key. When an agent goes to make one and no key is set, a card comes first in the conversation, **This needs an OpenRouter key**, saying which model would make it, about what it costs, and that you pay OpenRouter for what is made, with a field for the key:

- Paste it and click **Save the key** (or press Enter). OpenRouter checks it first; it goes straight to [Settings → Agents → Models → OpenRouter](/settings?s=models&find=OpenRouter), never into the conversation, and the agent goes on (to the form with the settings, as always). The card then says "Your OpenRouter key is saved in Settings → Models."
- **Get a key** opens OpenRouter's page where you make one.
- **Skip**: that model does not run, nothing is made or spent, and the agent goes on without it, another way where one needs no key (a simple drawing it writes, the [picture tools on this computer](/guide/library#the-picture-tools-on-this-computer)), or none. The session doesn't ask again for six hours.

```mermaid
flowchart TD
  A[An agent goes to make a picture or a sound] --> B{Is an OpenRouter key set?}
  B -- Yes --> F[The form with the settings and the price]
  B -- No --> C[The card: This needs an OpenRouter key]
  C -- Save the key --> F
  C -- Skip --> D[Nothing is made or spent, and the agent goes on without it]
  C -- No answer in nine minutes --> D
  F -- Make it --> G[It is made and shows with the reply]
  F -- Not now --> H[Nothing is made or spent]
```

The card waits up to nine minutes; then the agent goes on without the key, and hears of it if you add it later. Scheduled tasks and apps' runs get no card, since nobody is there to answer: they say the key is missing ("Images need an OpenRouter key", with **Add an OpenRouter key**). The editors' own AI tools ask for the key in their dialog instead ([Make pictures, drawings, plots and videos with AI](/guide/library#make-pictures-drawings-plots-and-videos-with-ai)).

## Ask for a picture, or have one changed

Describe what you want: the subject, the setting, the style (a photo, an illustration, a watercolour), the colours, the light, and any words that should appear in it.

![A made picture of a yellow tram under the agent's reply, with its description, the model's name and Keep](images/documents-voice-picture.webp)

The agent can also:

- **change or combine your pictures**: picture files on this computer (PNG, JPEG, WebP or GIF, up to 20 MB each; most models take up to 4, some more), in the session's folder or by their path, or the pictures already in a deck, a document or a page you kept; say what to change.
  - A picture attached to a message goes to the model to look at; for the image model to work from it, it needs to be a file: upload it on the Files page.
  - This needs a model with the **Edits** tag; with another, the agent is told to describe the change in words or to have you pick a model that edits pictures.
- **use the Quick or the Best model**: the agent takes the Quick one for simple pictures (a background, a texture, an icon) and the Best one for scenes, photos, words in a picture, diagrams and every change, or decides from what you ask; say so to have the other ("a quick one is fine", "use the Best model").
- **make the background see-through** (a logo, an icon): a model that cannot make one hands it to one that can, or, with the [picture tools](/guide/library#the-picture-tools-on-this-computer) set up, the picture is made on a plain background and its background taken out on this computer.
- **use another model** for one picture, when you name it ("make it with FLUX 2 Pro"), without changing Settings.

Pictures are saved in an **images** folder inside the session's folder, named after what they show, and never over a file that is already there.

In the conversation:

- While the model works, a placeholder in the shape asked for says "Making an image" with the time so far, and the description under it.
- Then the pictures show with the reply, with the description and the model's name under them, and **Keep** (see [Keep what an agent made](#keep-what-an-agent-made)).
- Click one to see it large, and then:
  - click again for full size; the arrows (or arrow keys) step through several;
  - **Open in a new tab** opens it alone;
  - **Edit** opens it in the picture editor (what you save there is kept as a new picture: [Edit pictures and videos](/guide/library#edit-pictures-and-videos));
  - Escape closes.
- Over each picture, **Show in the files**, **Download** and **More** (⋯) appear when you point at it (on a phone they are always there); with several pictures, **Keep** is there too.
  - **More** has **Start a session with it**, **Add to a project**, **Copy path** and, in the desktop app, **Show in Finder**, **Show in File Explorer** or **Show in folder**.
- With no OpenRouter key set, a card asks you for one first ([When an agent needs the OpenRouter key](#when-an-agent-needs-the-openrouter-key)); in a run nobody watches (a scheduled task's, an app's) you see "Images need an OpenRouter key" instead, with **Add an OpenRouter key**.
- When nothing is made (you skipped the key or closed the form, or the model refused), you see "No image this time" with the reason.

## Ask for a drawing or a plot

Some pictures are better drawn from shapes or worked out from numbers than painted by an image model:

- **A drawing** (an SVG: shapes rather than pixels, sharp at any size): an icon, a logo, a diagram, a pattern that repeats, a shape or a flat illustration, in the colours you give (a deck's or a document's own, say).
  - A simple one is written by the [helper model](/settings?s=models&find=Helper%20model) (on Automatic, Claude when you are signed in to Claude Code), with no image model to pay, in under a minute.
  - A detailed one (an illustration, or when you ask for the best) is drawn by Recraft's vector model through OpenRouter, about $0.08 a drawing, after the form with its price.
  - Scripts, links and anything a drawing would load from elsewhere are taken out of every drawing before it is kept.
- **A plot** of your data or of maths, for what a slide's chart cannot draw: scatter plots, histograms, box plots, error bars, several axes or panels, heat maps, functions, fits and notes on the points that matter.
  - The helper model writes it in Python with matplotlib, it runs on this computer, and what goes wrong goes back to it to fix (up to three tries); it takes about half a minute and costs only that answer.
  - Give the numbers in your message or as a file (CSV, TSV or JSON, up to 20 MB), and say the point it should make ("show that spring doubled").
  - It comes as a drawing (SVG; a PNG for very many points), 960 by 540 pixels unless you ask for another size, with its Python beside it, so "now with a log scale" changes that plot. For a web deck it can also come as a plot that moves and answers the pointer.
  - It needs Python with matplotlib on the computer the app runs on: the picture tools' own once they are set up ([The picture tools on this computer](/guide/library#the-picture-tools-on-this-computer)), or one that is there already.

Both are saved in the **images** folder inside the session's folder and show with the reply as pictures do; while one is being made, its placeholder says "Making a drawing" or "Drawing the plot".

## Find free photos

Ask for photos rather than pictures made by a model ("find two photos of Lisbon's trams for my title slide"), and the agent searches openly licensed photos, free to use and to change, for business too: Openverse's catalogue (Flickr, Wikimedia Commons, museums and more), or Wikimedia Commons' own search when Openverse can't answer.

- It saves a few of the best (4 unless you say, at most 10) in the session's **images** folder, with each one's credit (its title, author, licence and link) in a file beside them, and looks at them before it uses one.
- It credits them as their licence asks: in the slide's speaker notes, or under the picture in a document or a page, and for licences other than CC0 and the public domain in a small caption by the photo ("Photo: “Title” by Author, CC BY 2.0").
- It is free and takes a few seconds; while it searches, the placeholder says "Finding free photos".

## Cut out, erase and edit

Agents also change your pictures, videos and sounds without having them made again:

- **Take the background out** of a picture: its subject (a person, a product, an animal, a logo) on a see-through background, as a PNG.
  - On this computer, once the [picture tools](/guide/library#the-picture-tools-on-this-computer) are set up, it is free and private, keeps the subject's own pixels, and takes a few seconds; a cutout that looks poor is done again by an image model.
  - Without them, an image model through OpenRouter does it (about $0.01 to $0.04), drawing the picture again without its background, so small details may differ.
- **Erase something** from a picture (a person in the background, a sign, a watermark, a stain, a cable): it is taken away and filled in as what is around it goes on. The agent marks where it is, or describes it for an image model to find.
  - Small areas are erased on this computer for nothing.
  - Large ones, ones reaching across the picture, and ones among detailed things such as words go to an image model (about $0.01 to $0.04).
- **Make a picture larger**: twice or four times as large each side, its detail drawn in sharply rather than blurred (a small photo for print or a slide, an old picture).
  - Free and private, on this computer once the [picture tools](/guide/library#the-picture-tools-on-this-computer) are set up (the first time, it downloads its model, about 5 MB).
  - A large picture takes a minute or two.
- **Edit a picture**: crop it, turn or flip it, size it, change its light and colours, give it a filter, write words on it, draw arrows and boxes, and blur or pixelate parts of it. Free, on this computer; a JPEG, WebP or GIF picture, or words on one, needs ffmpeg or the picture tools there.
  - Light and colours: exposure, contrast, warmth and the rest, or curves, levels, one colour's hue and saturation, colour balance, clarity, dehaze, noise reduction, grain, or all of it at once with Auto enhance.
  - Filters: **Vintage**, **Black and white**…
  - Blur or pixelate a face, a number plate, a name.
- **Edit a video**: free, with ffmpeg on this computer (the picture tools bring one), on the graphics card when there is one, while **Let agents make videos** is on. It can:
  - trim it, cut parts out, crop it to a shape (16:9, 9:16, square, 4:5), turn or mirror it, speed it up or slow it down (or play it backwards, steadied);
  - join several clips and pictures with transitions (dissolves, fades through black, wipes, slides), and give a picture a slow zoom;
  - colour it (exposure, warmth, contrast, a look such as cinematic or black and white, a vignette, grain), and fade it in and out;
  - take its sound out or change its volume, choose which channels are heard (a lapel microphone on one side heard on both), silence parts of the sound, give the music a volume line;
  - put a logo, a watermark or a green screen over it, and put words on it (titles, captions, or captions made from what is said, with an .srt beside it);
  - lay music and a voice-over under it, the voices cleaned up, the music lowered under speech and the loudness evened out;
  - make a GIF of it, or take a frame as a picture.
- **Edit a sound** (a sound file, a video's sound, or a sound you kept): free, with ffmpeg on this computer, while **Let agents make audio** is on. It can:
  - keep a part, cut parts out or make them silent, shorten long pauses, take out filler words ("um", "uh": with speech recognition on this computer, see [Speech recognition on the server](#speech-recognition-on-the-server));
  - play it faster or slower with its pitch kept, change its pitch, make it louder or quieter or fade it, set its loudest peak or its loudness (podcast, streaming, broadcast);
  - reduce noise, change its tone (a clearer voice, a telephone, a radio), compress or limit it, add echo or reverb, reverse it or make it mono;
  - mix other sounds over it at a place (music under a voice, a sound effect).

Each works from a file in the session's folder, or from a picture or a video already in a deck, a document or a page, and saves what it makes in the session's **images** folder (an edited video in **videos**, an edited sound in **audio**), never over the original.

A picture or a sound you kept can be edited too, and put back in its place or beside it as a new one, as the editors' **Save** and **Save a copy** do ("brighten the harbour photo I kept", "make my 'Interview' sound as loud as a podcast").

It shows with the reply as a picture the agent made does, its placeholder saying "Taking the background out", "Erasing", "Making it larger", "Editing the picture", "Editing the video" or "Editing the sound" while it works. For a cutout or an erasing, the reply says which way it was made and why: if it is not right, say "do it with AI" and the agent asks the image model.

To do it yourself, open the picture, the video or the sound in its editor ([Edit pictures and videos](/guide/library#edit-pictures-and-videos), [The sound editor](/guide/library#the-sound-editor)).

## Ask for a video

Describe the scene, what moves and how, the camera ("a slow push-in", "it follows the cyclist"), the style and the light, and any sound or words spoken.

![A made video of the tram climbing a street, ready to play under the agent's reply](images/documents-voice-video.webp)

The agent can also:

- **start from a picture**: a picture file to be the video's first frame ("make this photo come alive"), and for some models one to end on, for models with the **From a picture** tag;
- **follow pictures**: up to 4 pictures of a character, a product or a style for the video to keep to, without being its frames;
- **change a video**: a video file (MP4, WebM or MOV, up to 40 MB) for a model with the **Edits videos** tag to edit, extend or sharpen.

A video takes from under a minute to several. The agent waits for it, about nine minutes at most; when it takes longer, the app keeps it coming and saves it when it is ready, and the agent shows it once it checks again. Nothing more is spent by waiting.

Videos are saved in a **videos** folder inside the session's folder, named after what they show.

In the conversation:

- While the model works, a placeholder in the video's shape says "Making a video" with the time so far.
- Then the video shows with the reply, ready to play (full screen too, from its controls), with the description and the model's name under it, and **Keep**.
- Over it, **Edit** (the video editor: what you save is kept), **Show in the files**, **Download** and **More** (⋯: the same as under a picture, with **Show in Finder**, **Show in File Explorer** or **Show in folder** in the desktop app) appear when you point at it.
- "Still being made" means the agent stopped waiting before the video was ready: it shows once the agent checks again (ask it to, if it does not).
- "No video this time" gives the reason: you closed the form, or the model refused (its words say why).

## Ask for music, a voice or a sound

Tell the agent what you want to hear:

- **Music**: the genre and mood, the instruments, the tempo, the voice that sings and how it goes ("a 2-minute upbeat synth-pop song about Monday mornings, with a woman singing and a catchy chorus").
  - Give your own lyrics, or let the model write them; ask for an instrumental when you want no singing.
  - Lyria 3 Clip always makes 30 seconds; Lyria 3 Pro makes up to about 3 minutes, as long as you ask. A song takes a minute or two.
- **A voice-over**: the words to say, exactly, and how they should sound ("read this in a calm, deep voice, slowly").
  - With a model that has voices of its own, you pick one on the form; Seed Audio makes the voice you describe.
  - A conversation between several speakers works too ("a short podcast intro with two hosts"), with models that voice them.
- **A voice copied from a recording**: give the agent 1 to 3 recordings of the voice, files on this computer (WAV, MP3, M4A, OGG or FLAC, up to 30 MB each; the first 30 seconds of each are used), for a model that **Copies voices** (Seed Audio).
  - Use only a voice you may use: your own, or one whose owner agreed.
  - With ffmpeg on the computer any of those files works; without it, WAV and MP3 only.
- **A sound effect or ambience**: what it is, what happens and when ("heavy rain on a tin roof, thunder rolling in at the end, no voices"), and how long.
- **Another model** for one sound, when you name it ("read it with ElevenLabs v3"), without changing Settings.

Sounds are saved in an **audio** folder inside the session's folder, named after what they are, as MP3 (or WAV, when you ask for it).

In the conversation:

- While the model works, a card says "Making music", "Making a voice-over" or "Making a sound", with the time so far.
- Then the sound shows with the reply, in a player.
  - The round button plays and pauses it (one sound plays at a time); its shape is the bar to move along (click or drag it), then the time and the speed (**1×**, **1.25×**, **1.5×**, **2×** or **0.75×**).
  - While the player has focus, Space or K plays and pauses, and ← → move 5 seconds.
  - Its title comes from the file's name, with **Edit** (the [sound editor](/guide/library#the-sound-editor): what you save is kept), **Show in the files**, **Download** and **More** (⋯: the same as under a picture, with **Show in Finder**, **Show in File Explorer** or **Show in folder** in the desktop app) beside it.
  - Under it are the words it was made from, the model's name and **Keep** (see [Keep what an agent made](#keep-what-an-agent-made)); a song's **Lyrics** open under them.
- Without an OpenRouter key you see "Audio needs an OpenRouter key", with **Add an OpenRouter key**. "No sound this time" gives the reason: you closed the form or the model refused (its words say why).

The agent cannot hear what it made: it knows the sound by what it asked for. If it does not sound right, say what to change, and it makes another; or have it edited ("fade out the jingle's last two seconds", "put it under my voice-over at 0:05"), by the agent or in the sound editor.

## Pictures in what agents make

When an agent makes or changes slides, a document or a page for you, it illustrates them by itself where a picture adds something (a title slide, a section, an idea; not every slide), in their colours and look, as a designer would. It can use:

- a Quick picture for a background, a texture or an icon;
- a Best one for a scene, a photo or a diagram;
- a drawing for an icon, a logo or a diagram that must stay sharp;
- a plot for numbers;
- free photos of real places and things;
- its pictures cut out, erased or edited to fit.

It works from the pictures already in what you have open as well as from files, and, asked to, writes a description for each picture of a deck that has none, for people who can't see them (the model that describes the pictures you keep does it). What costs money is priced on the form before it is made ([Check the settings before anything is made](#check-the-settings-before-anything-is-made)); say "no pictures", or "only free photos", when you want it otherwise.

When you ask for a known kind of thing by its name (a SWOT slide, a pitch deck, a cover letter, an executive summary, a habit tracker, a pricing table, a budget), the agent first reads how the app makes that kind well: what goes in it, in what order, how it looks and where pictures help, as the gallery's kinds are made ([Made with AI from a kind](/guide/library#made-with-ai-from-a-kind)). That costs nothing.

In a [confidential session](/guide/sessions#keep-a-session-confidential) none of this is there: its agent makes, finds and edits no pictures or videos.

## Keep what an agent made

**Keep**, under a picture, a video or a sound an agent made, keeps a copy of it in the files of a project, where a model writes a title and a description for it, and where it stays after the session's folder is cleaned up.

![The menu under a picture that asks where to keep it: the session's project, other projects and No project](images/documents-voice-keep.webp)

- The title and description: for a sound they come from the words it was made from, since no model can hear it. The model is picked in [Settings → Capabilities → Images, video and audio → Captions for what you keep](/settings?s=images&find=Captions%20for%20what%20you%20keep).
- When you have projects, a short menu asks where it goes (**Keep it in**): the session's own project first, then your other projects, and **No project**, which keeps it with the conversation, where the search box (Ctrl+K) finds it.
- A project whose folder has folders lets you pick one (**Pick a folder in it**).
- In a project, what you keep is also a file in its folder; a file that was already in that folder is used as it is, with no copy (see [Kept things are files too](/guide/files-git#kept-things-are-files-too)). The button then reads **Kept** and opens it.
- A picture you kept shows among its project's files (the project's details → **Files**, as a tile with its picture).
- In the editor, **Keep** keeps an edited picture as a new one, while **Save** puts it back where it came from and **Save a copy** keeps another beside it.

## Word suggestions as you type

While you type, Hydor can show the rest of the word you are writing in grey after the cursor, and the next word dimmer still. It does this in the message box, in documents, in notes and in other text boxes, in whatever language you write.

![The message box with "Thanks. I would like to try one bef" typed, the rest of the word in grey after the cursor and the next word dimmer](images/documents-voice-suggest.webp)

| Key | What it does |
| --- | --- |
| **Tab** | Takes the grey word and puts a space after it, as a phone's keyboard does; a full stop, comma or other punctuation you type next takes the space back. Press Tab again to take the next word. |
| **→** (the right arrow) | With the cursor at the end of the text, takes both words at once. |
| **Esc** | Hides them until the next word. |

- Keep typing and they go away by themselves; type the letters they show and they stay, shorter. A guess that arrives while you are still typing shows what is left of it, if the letters you typed meanwhile are its own.
- In the message box, an open `@` or `/` menu keeps Tab and Esc for itself, and **Shift+Tab** still changes the permission mode. When nothing is showing, every key does what it always did.
- **With a screen reader**, a grey word that stays for a moment is read out, with the key that takes it, and so are the right word for one typed wrong and a corrected sentence.

It also works [inside a text](#inside-a-text), with more of it after the cursor, marks [words typed wrong](#words-typed-wrong) with the right one to take, and, as a preview you turn on, corrects [whole sentences](#whole-sentences-a-preview).

Nothing you type leaves your computer: the guesses are made by models that run on it, in [Grayling](https://github.com/algoprog/grayling), an engine that runs once for you and is shared with every other program that uses it. It is on from the start, and sets itself up the first time you type.

### Inside a text

When you go back into what you wrote and type there, with more text after the cursor on its line, the word shows on a small label just above the cursor instead: the letters you typed, the rest in grey, and a **Tab** key. Your text does not move.

**Tab** (or a tap on the label) takes the word, **Esc** hides it, and typing its letters uses it up, as at the end of a text. The arrow keys move the cursor as ever.

The word is chosen to fit what follows: before "is Berlin.", *G* becomes *Germany*.

- Because a label is more in the way than grey text at the end, it shows only the surer guesses, and only once you have typed something there, never because you clicked or moved the cursor.
- There is no next word inside a text.
- **[Suggest inside a text](/settings?s=suggest&find=Suggest%20inside%20a%20text)** turns it off.

### Words typed wrong

A word typed wrong gets a tint and a dotted line under it, and a small label above it shows the right word, with the letters that change in bold: *recieve* shows **receive**, *teh* shows **the**, and a word that exists but makes no sense there can be caught too (*savior* in "je voudrais savior" shows **savoir**).

![A misspelt word with a dotted line under it, and a label above it showing the right word with the letters that change in bold](images/documents-voice-typo.webp)

It works in whatever language you write, with no dictionary: the same models judge, from the words around it, what you meant.

- **Tab** puts the right word in, while the cursor is in the word or right after it, or while no grey word is showing. When a grey word shows and you have typed on, Tab takes the grey word; the label stays, with its Tab key dimmed.
- A tap or a click on the right word puts it in at any time (on a phone, that is how you take it).
- **Esc**, or the **×** on the label, keeps the word as you typed it. It is then left alone everywhere, for good, so names and terms of yours are marked once at most. **[Forget the words I kept](/settings?s=suggest&find=Forget%20the%20words%20I%20kept)** starts over.
- Type on and the label goes after a few words, but the mark stays. Put the cursor back in the word and the label is there again.
- A word is also checked when you click into it or move the cursor there, so you can fix what you wrote earlier. When four letters or more of a word already look wrong, the label shows the whole word before you finish it.

It leaves alone code, paths, addresses, words in capitals, words with digits in them, and any word that stands in the agent's reply, in the conversation, or twice in what you wrote yourself. A right word is marked by mistake less than once in a thousand; your browser's own spell checker is separate and stays as it is. Undo (Ctrl+Z) brings back what you typed. **[Correct typos](/settings?s=suggest&find=Correct%20typos)** turns it off.

### Whole sentences (a preview)

Turn on **[Fix whole sentences (preview)](/settings?s=suggest&find=Fix%20whole%20sentences%20%28preview%29)** and a sentence you finish is checked as a whole: grammar, punctuation, a word missing or one too many, as well as words typed wrong. When you end a sentence with a full stop, a question mark or an exclamation mark and a space, and pause for a moment, each word it would change gets the dotted line, and a label above the first of them shows the corrected sentence, with what changes in bold: *I has a apple.* shows **I have an apple.**

- **Tab** puts every change in at once, as one change: Undo (Ctrl+Z) takes all of it back. A tap or a click on the label does the same.
- **Esc**, or the **×** on the label, leaves the sentence as you wrote it, and it is not offered again.
- Type on and the label goes. While it shows, Tab and Esc are its; the grey word comes back when it is gone.
- The words typed wrong in the sentence join the label, so one Tab puts them right with the rest and one Esc leaves them all as you typed them. This works with the switch off too, for typos alone: when you finish a sentence with **two or more** words typed wrong, one label shows the sentence with all their fixes. With one, that word has its own label, as above.
- Only the changes the model is sure of are shown, and a sentence it is not sure about shows nothing. It knows fifteen languages: English, German, Spanish, French, Greek, Italian, Portuguese, Polish, Turkish, Czech, Dutch, Swedish, Russian, Ukrainian and Romanian.
- It works wherever word suggestions show: message boxes, notes, other text boxes and documents. Never while an input method composes, nor in a password box.
- It runs on your computer, with the language model: until that runs, the switch cannot be turned on, and the line under it says why. A sentence takes about half a second, and the next word's suggestion never waits for it.

### The first time, and turning it off

Word suggestions are on from the start, but nothing is downloaded until you use them. The first time you type in a message box or a document, the engine starts and downloads what it needs, about 1.2 GB in all:

- llama.cpp (from GitHub);
- the language model, the small model and a word list of 23 MB (from Hugging Face);
- with the language model, a sentence-correction model of 25 MB, for [whole sentences](#whole-sentences-a-preview).

The engine's own program comes with the app; where it does not, it is downloaded from GitHub first. Everything runs on the processor, so they need no graphics card.

Settings tells you how far it is. **[Settings → Capabilities → Word suggestions](/settings?s=suggest)** says:

- **Not set up yet** under the switch, until then;
- how far they are, while they set themselves up (and nothing is downloaded again afterwards);
- **Ready: suggestions show as you type**, when they work.

Good to know about the set-up:

- When an update brings a new version of the small model, only the files that changed are downloaded.
- The first suggestion after a long pause takes a moment longer while the models load, because they are let go again after a while without typing.
- The language model is used as soon as it is ready, even when it finishes loading before the small model does.

To do without them, turn off **[Word suggestions](/settings?s=suggest&find=Word%20suggestions)** there: they stop, and turned off before the first time, they download nothing at all; what was downloaded stays. If setting up fails (with no internet connection, or because the engine cannot be started, say), the line says why, and they try again later, waiting longer after each failure; turning the switch off and on again tries at once.

### The two models, and the memory they need

Two models work together, both on your computer, run by one engine.

![Settings → Capabilities → Word suggestions: the switch, the language model and its size, and how sure a guess must be](images/documents-voice-suggest-settings.webp)

They are:

- **The small model** is Grayling's own (grayling-49m, version 3), small enough to run on any computer and trained on text in 200 languages.
  - On its own it makes about twice as much use of the text before the cursor as the one before it did.
  - Beside the language model, English and the languages the language model handles alone are as before, and 105 other languages gain a little.
  - It is downloaded once (about 0.2 GB), and what it learned from your writing is learned again from the new version, by itself. It also learns from what you write ([below](#learn-from-what-you-write)).
- **The language model** is Qwen3.5-0.8B, a larger model that guesses better, especially in documents. It needs a computer with at least 8 GB of memory and 2.5 GB of it free at that moment.
- **The word list** holds the commonest words of 183 languages. Once you have typed two letters of a word, the commonest words of your language that begin with them are weighed too, as a phone's keyboard does, so a short, common word is finished sooner. There is nothing to set.

**[Language model](/settings?s=suggest&find=Language%20model)** has three choices:

| Choice | What it does |
| --- | --- |
| **Automatic** | Uses the language model when the computer has the memory and the small model alone when it hasn't; the line under the switch says which is happening, and why. |
| **On** | Uses it even then (it may slow the computer down). |
| **Off** | Never uses it. Without it, suggestions still work, a little less well. |

```mermaid
flowchart TD
  A[Language model set to Automatic] --> B{At least 8 GB of memory and 2.5 GB free?}
  B -- Yes --> C[The language model and the small model work together]
  B -- No --> D[The small model alone]
```

**[Language model size](/settings?s=suggest&find=Language%20model%20size)** picks **8-bit**, which guesses a little better, or **4-bit**, which takes less memory and a smaller download (about 560 MB instead of 830 MB). Changing the size downloads the other file the first time. **[Choose by language](/settings?s=suggest&find=Choose%20by%20language)**, on by default, lets the app use whichever of the two models does better in the language it sees you writing.

The engine runs once for you on this computer, whichever programs use it: Hydor, another copy of Hydor, and Grayling's own desktop app if you have it, so suggestions show once, never twice.

- What is the engine's is the same for all of them: the language model and its size, **Threads**, and everything under **Learning**. Changing one here changes it there too, and a line under **Language model** says so.
- Where suggestions show, how sure they must be, what they read and what they learn from are Hydor's own, and so are its counts.

### Where it shows

Under **Where** in the same section, each place has its switch:

- **[In message boxes](/settings?s=suggest&find=In%20message%20boxes)**: where you write to an agent, on the start page and in a conversation.
- **[In documents](/settings?s=suggest&find=In%20documents)**: while you write in Docs, and the words typed wrong in what you write. The "Suggest as I type" of **View** in Docs, which asks the helper model how a sentence might go on, waits while a word suggestion shows.
- **[In notes](/settings?s=suggest&find=In%20notes)**: memory notes and your profile.
- **[In other text boxes](/settings?s=suggest&find=In%20other%20text%20boxes)**: follow-ups, the queue, an earlier prompt you edit, the Ask panels and other small boxes.

These are set once for the app. **[Show in this browser](/settings?s=suggest&find=Show%20in%20this%20browser)** is the exception: it is kept by each browser, so you can turn the grey words off on one device and keep them on another. An agent can change it for the browsers showing its session too.

### How sure it must be

Every guess has a chance of being right, and a guess is shown only when that chance is high enough. **[How sure before showing](/settings?s=suggest&find=How%20sure%20before%20showing)** sets the bar:

| Choice | What it shows |
| --- | --- |
| **More** (the default) | More guesses, and more of them are wrong. |
| **Balanced** | The middle, aiming at about four right guesses in ten shown. |
| **Surer** | Fewer guesses, and more of those are right. |

An agent can also set the bar higher still, for the surest ones only. **[Show the next word](/settings?s=suggest&find=Show%20the%20next%20word)** turns the dimmer second word off, so only the rest of the word you are typing shows. Inside a text the bar is never below Balanced, and words typed wrong have a bar of their own (about four right of five shown).

The bar the app starts with was measured on other people's text, so it is then fitted to yours.

- Each guess, shown or not, is checked against the word you go on to type, and only a count is kept: how sure the model was, and whether it was right, never any text. A word you leave unfinished, or correct with Backspace before it was shown, is not counted.
- Once 400 guesses of one kind are judged (from both models together, the language model alone or the small model alone), that kind gets a bar of its own, set so that the share of right ones among those shown is the one you chose.
  - It is never lower than a third of the app's own bar or higher than one and a half times it.
  - What you wrote lately counts for more than what you wrote long ago.
- Under the choice, a line says how far this is, **Learning from your writing (120 of 400)**, and once it is done, **How sure it must be is fitted to your writing (900 answers judged).**
- The count starts again when the app brings a new version of the small model, when the first model is made from your writing, and when you [reset the numbers](#how-much-it-helps).

### What it reads

To guess, it reads the words you typed before the cursor, and what you are answering: the agent's last reply in a message, or the text above the paragraph in a document.

- **[Words of what you typed](/settings?s=suggest&find=Words%20of%20what%20you%20typed)**: how many of your last words it reads, from 20 to 200 (100 at first). More is slower.
- **[Words of the reply or document](/settings?s=suggest&find=Words%20of%20the%20reply%20or%20document)**: how many words of the reply or the document it reads, from 0 to 200; 0 reads none.
- **[Learn from the conversation](/settings?s=suggest&find=Learn%20from%20the%20conversation)**: picks up the words and names used earlier in the conversation as you type a message. It is separate from the learning below.
- **[Threads](/settings?s=suggest&find=Threads)**: how many processor threads suggestions use. **Automatic** chooses from the computer's cores.

### Learn from what you write

By default, the small model also learns your own words: the names, terms and way of writing you use, so its guesses fit you. This happens on your computer, and what you wrote never leaves it.

- The learned model is kept in the engine's data folder, and is shared with no one but the programs on your computer that use the engine.
- Every learning run starts again from the small model that came with the app and learns from all your writing (its newest part, if you have written a very great deal), so what it learned never drifts from one run to the next.
- The model that learned from you suggests in the languages you write in; in the other languages the one that came with the app does.

The settings:

- **[Learn from what I write](/settings?s=suggest&find=Learn%20from%20what%20I%20write)** turns it on or off.
- It learns from the sources you leave on:
  - **[From my messages](/settings?s=suggest&find=From%20my%20messages)**: what you typed to agents, but not in sessions with memory turned off or [confidential ones](/guide/sessions#keep-a-session-confidential), and not what apps, scheduled tasks or other sessions wrote for you.
  - **[From agents' replies](/settings?s=suggest&find=From%20agents'%20replies)**. Turn it off, for instance, to keep its guesses to your own style.
  - **[From my notes](/settings?s=suggest&find=From%20my%20notes)**: the memory notes you wrote yourself.
  - **[From my documents](/settings?s=suggest&find=From%20my%20documents)**: the pages and documents you wrote.
- **[Weight of my own words](/settings?s=suggest&find=Weight%20of%20my%20own%20words)** says how much more what you typed counts than the rest, from 1 (alike) to 16; 4 at first.
- **[When it learns](/settings?s=suggest&find=When%20it%20learns)**: **Every night** (about once a day, when you have not typed for ten minutes and the computer has the memory), **Every week**, or **Only when I ask**.
  - It runs in the background at the lowest priority, so your work is not slowed, and it picks up where it stopped if the computer is turned off.
  - Every run starts from the small model that came with the app and learns from all your writing, its newest part (roughly the last three million words, years of typing), so it never drifts.
  - A run with nothing written since the last one is skipped, except after an update brings a new small model: the next run learns again from it even if nothing new was written.
  - On a computer without a graphics card a run can take hours. The first time it learns on the processor, the engine also downloads a Python and PyTorch's processor build (about 200 MB) into its own folder, and the run waits for it, with the line under the switch saying so.
  - **[Threads for learning](/settings?s=suggest&find=Threads%20for%20learning)** limits the processor it may use, and a run never uses more than 8 threads.
  - A run needs about 2.3 GB of memory at its peak (it was up to 6.8 GB before) and starts only when 3 GB of memory are free; **Retrain now** says why when they are not.
- **[Learn on the graphics card](/settings?s=suggest&find=Learn%20on%20the%20graphics%20card)** (on by default) lets a run use the computer's graphics card when there is one, many times faster than the processor: an NVIDIA card with at least 4 GB free that is less than half busy, or a Mac with Apple silicon.
  - When you have several cards, it takes the one with the most free that no other program is using.
  - When a program that runs models, such as vLLM or Ollama, is on every card, it shares a card whose program is idle (under 20% busy, looked at three times a second apart) and leaves 2 GB more free beside it; while those programs are at work, the run learns on the processor.
  - The first time on an NVIDIA card, the engine downloads PyTorch's build for it, about 2.5 GB, into its own folder, and the run waits for it, with the line under the switch saying so.
  - If the card cannot be set up or fails in a run, that run goes on at once on the processor and the card is left alone for a day; the setting says why. Turn it off to always learn on the processor.
- **[Retrain now](/settings?s=suggest&find=Retrain%20now)** learns from all you have written again, straight away, starting from the small model that came with the app.
- **[Forget what it learned](/settings?s=suggest&find=Forget%20what%20it%20learned)** deletes the model made from your writing, after you confirm, and goes back to the one that came with the app. It learns again at its next time, unless you turned learning off.

The line under the switch says which small model is in use, when it last learned, and how far a learning run has got and where it learns (**On the graphics card: …** or **On the processor**).

While a run is going, that line has **Pause** and **Stop**:

- **Pause** stops the run where it is and keeps what it has learned so far. The line then reads **Paused at 45%** with **Resume** and **Stop**.
  - Nothing starts it again by itself, not even the schedule, until you press **Resume** (**Retrain now** does the same), even after you restart the app.
  - **Resume** goes on from where it stopped, with the same writing it was reading.
- **Stop** asks first, then drops what this run learned so far (the model you use now stays) and the next run waits its usual time.

Turning learning off, or **Forget what it learned**, ends a paused run too.

### How much it helps

Under **How it's helping** in the same section, two lines show what the suggestions have done for you so far:

- the **keystrokes saved** (and what share of your typing that is);
- how many suggestions were **right** of those that were judged, with how many you took with Tab.

How it counts:

- A suggestion is right when you took it (Tab, or → for two words) or typed the whole grey word yourself; it is wrong when you typed something else while it showed.
- One you hid with Esc, or that went away when you clicked elsewhere, sent the message or moved the cursor, is neither.
- Each Tab or → saves the letters it adds, less the one key you pressed. The words taken inside a text count too.
- Once a word typed wrong has been marked, a line adds how many **typos** you put right with Tab or a tap, of those marked.

**Show the details** adds a **Time period** switch: **Today**, **7 days**, **30 days**, **12 months** and **All time**, with the same numbers for the one you pick (**All time** says when the counting began; 7 days, 30 days and 12 months count today and the days before it). It remembers your last choice in this browser. With an older Grayling engine that has no 30 days or 12 months, only the periods it has are offered. **[Reset the numbers](/settings?s=suggest&find=Reset%20the%20numbers)** starts them again from nothing, after you confirm. Only counts are kept, never what you typed. Resetting also starts [fitting how sure it must be](#how-sure-it-must-be) again.

## Dictate a message

The microphone in the message box (on the start page and in every session) turns what you say into text in your message. Nothing is sent by itself: you read it over and send it as usual.

![The dictation panel above the message box: the time, the words heard so far, the language chip and Done](images/documents-voice-dictate.webp)

1. Click or tap the microphone.
2. Speak. A panel above the message box shows the time, the words heard so far (or, when the server recognizes speech, "Recording…" with bars that follow your voice), and the language it listens for.
3. Click **Done**, or the microphone again. The words join what you have already written (with the server, "Turning your words into text…" shows for a moment first).

The language chip on the panel ("DE", "PT-BR") changes the language while you speak; it carries on in the new one. When the server recognizes speech, a recording stops by itself after 10 minutes.

The microphone shows only where dictation can work: when the browser recognizes speech itself (Chrome, Edge, Safari), or when the server does (see [Speech recognition on the server](/guide/documents-voice#speech-recognition-on-the-server)).

```mermaid
flowchart TD
  A[You tap the microphone] --> B{Can this browser recognize speech itself?}
  B -- Yes --> C{Is Recognize with set to The server?}
  C -- No --> D[The browser turns your words into text as you speak]
  C -- Yes --> E[Your recording goes to the server]
  B -- No --> F{Is speech recognition on the server on?}
  F -- Yes --> E
  F -- No --> G[No microphone shows]
  E --> H[The words come when you stop]
```

When it can't start, it says why and what to do:

- **The microphone needs a secure connection**: browsers allow it only on an HTTPS address, or at localhost on the computer itself. Open Hydor through an HTTPS address (see [Phones, other machines and sharing](/guide/devices)).
- **The microphone is blocked for this site**: allow it in the browser's site settings (on an iPhone: **aA** in the address bar, then **Website Settings → Microphone**), then try again.
- **No microphone was found**, or **The microphone is busy** (another app uses it).
- **Speech recognition is off here**: on an iPhone, turn on Dictation in Settings → General → Keyboard; or let the server recognize speech.
- **This browser cannot record**: use a current Chrome, Edge, Firefox or Safari.

Each of these notes has a **Voice settings** button, which opens Settings → Voice.

## Set up voice

Everything about voice is in **[Settings → Capabilities → Voice](/settings?s=voice)** (on a phone: Settings, then **Voice**). It has three parts.

![Settings → Capabilities → Voice: dictation, speech recognition on the server and read aloud](images/documents-voice-voice-settings.webp)

### Dictation

**[Dictation](/settings?s=voice&find=Dictation)** first says what this browser can do:

- A browser that recognizes speech itself shows your words as you speak. It may send your voice to its maker to do it (Chrome to Google, Safari to Apple). To keep your voice on your machine, turn on whisper.cpp below and choose the server.
- A browser that can't recognize speech itself dictates through the server, once speech recognition on the server is on.

Then:

- **[Language you speak](/settings?s=voice&find=Language%20you%20speak)**: **Same as this browser**, or one of 56 languages and regions. Dictation listens for it, and hands-free mode speaks and listens in it.
- **Recognize with**: **This browser** (the words show as you speak) or **The server** (private with whisper.cpp; the words come when you stop). It shows only when both can.

The language and **Recognize with** are kept in this browser, so each of your devices has its own.

### Speech recognition on the server

**[Speech recognition on the server](/settings?s=voice&find=Speech%20recognition%20on%20the%20server)** is for browsers that can't recognize speech themselves, or to keep your voice on your machine. It is off until you turn it on, and nothing is downloaded before. It is set once for the app, on every device. Under **Where it runs**, pick one of three:

- **Off**.
- **On this machine**: whisper.cpp runs on the computer that runs Hydor, on its GPU when it has one whisper.cpp can use (a Mac's, or an NVIDIA GPU) and else on its processor, and your voice stays there.
  - **Model**: see the table below.
  - **Languages**: **Any language** (it follows the language you speak) or **English only** (a little more accurate in English).
  - **Turn on · download …** says how much it downloads: the model, and whisper.cpp itself the first time (when everything is already there, picking **On this machine** turns it on at once). A bar shows the download; **Cancel** stops it and turns recognition on the server off.
  - On Linux the app downloads a ready-made whisper.cpp, which runs on the processor.
  - On a Mac, and where the ready-made one doesn't run, it builds whisper.cpp on this computer, which needs a C++ compiler and CMake (on Debian or Ubuntu: `sudo apt install build-essential cmake`; on a Mac: `xcode-select --install`, then `brew install cmake`). On a Mac it is built for the Mac's GPU (Metal).
  - A whisper.cpp of your own on the computer (one built for your GPU, say) is used as it is.
  - **An NVIDIA GPU** on Linux: whisper.cpp has no ready-made build for it, so once dictation works on the processor, the app builds one for the GPU in the background, with NVIDIA's CUDA toolkit (`nvcc`).
    - A bar shows how far it is (it takes 5 to 20 minutes); dictation works on the processor meanwhile, and on the GPU after.
    - Without the toolkit, a note says so, with **Check again** for once you have installed it; if the build fails, the reason shows with **Try again**, and dictation stays on the processor.
  - When it is ready: "Ready: whisper.cpp … with the Base model. Your voice stays here.", and under it what it runs on, as whisper.cpp said the last time it ran (it tries a second of silence as soon as it is ready): "It runs on the GPU: Apple M2 Pro (Metal)." or "It runs on this machine's processor."
  - If the GPU fails (out of its memory, say), that recording is done on the processor, the note says why, and the GPU is tried again a few minutes later. **Test** checks that it answers and how fast. If something failed, the reason shows with **Try again**.
  - Picking another model while it is on downloads that model.
- **A service**: any service with OpenAI's speech-to-text address (`/audio/transcriptions`): OpenAI itself, or a server on your network (Speaches, LocalAI, whisper.cpp's server, one on a GPU). Recordings are sent to it.
  - **Set up** (then **Edit**) on the service's row opens a form: **Address** (like `https://api.openai.com/v1`), **API key** (most servers on your network need none) and **Model** (`whisper-1` unless you give another).
  - **Save and turn on** (then **Save**); **Test** on its row once it is on; and **Remove the key** in its **⋯** menu once a key is saved. Once a service is saved, picking **A service** again switches to it at once.

The models whisper.cpp can use on this machine:

| Model | Size | How it hears |
| --- | --- | --- |
| **Tiny** | 74 MB | The fastest; it mishears a word now and then |
| **Base** (the default) | 141 MB | Quick and good enough for most dictation |
| **Small** | 465 MB | Hears better; a few seconds per sentence on a CPU |
| **Medium** | 1.4 GB | Hears best; slow without a fast CPU |

A group, **On this machine**, with its total size, lists what whisper.cpp left on this computer: whisper.cpp itself ("built here for Metal" or "for CUDA" when the app built it for a GPU) and each model with its size, the one in use marked "in use".

Its menus:

- A model's **⋯** menu has **Remove** (removing the one in use turns recognition on the server off, after you confirm).
- **Remove all**, in the group's own **⋯** menu, removes whisper.cpp and its models; it shows while recognition on the server is off or uses a service.

### Read aloud

**[Read aloud](/settings?s=voice&find=Read%20aloud)**: the speaker on a reply reads it to you, leaving out its code. Each browser keeps its own voice and speed (the group's (i) says so).

- **Voice**: **Automatic** (the browser's voice for the language you speak), or any voice this browser has, those for your language first. Each says its language, and "online" when it needs the internet.
- **Speed**: from 0.5× to 2×.
- **Try it**: **Play a sample** reads a sentence in that voice and speed.

If the browser can't read text aloud, the section says so.

## Have a reply read aloud

1. Point at a reply: a speaker shows at its top right, beside the copy button.
2. Click it. A bar above the message box shows **Reading aloud**, which part of how many, and the reply's first words.
3. Pause and resume it from the bar, or stop it there or with the speaker.

![The bar above the message box that says Reading aloud, with the part it is on and the reply's first words](images/documents-voice-readaloud.webp)

It reads the reply as plain words: code is left out, links are read by their words, web addresses by their site, and tables row by row. Starting another reply stops the first, and leaving the conversation stops it. The speaker shows when you point with a mouse; on a phone, hands-free mode reads replies to you ("Read me the answer").

## Talk to the app hands-free

Hands-free mode is for when you can't look at the screen, such as while walking: you speak, the app does it and says what it did, then listens again. It starts sessions, passes your words to them, says how they are doing, answers their approvals and reads you their results.

![The hands-free screen: the session it follows, the big round button saying Listening, and what it heard](images/documents-voice-handsfree.webp)

### Start and end it

- In a session, the headphones button in the message box (**Hands-free**, beside the microphone) opens it, following that session.
- On the start page, the same button opens it following no session in particular.
- In the search box (Ctrl+K, ⌘K on a Mac), the action **Talk hands-free** opens it too.

It fills the screen, says "I'm listening", and asks the device to keep the screen on while it is open. At the top you see the session it follows (or "Talk to Hydor"). Under it you see what it heard, in quotes, and its answer.

The big round button shows what it is doing: **Listening…**, **Working on it…**, **Speaking** or **Paused: tap to listen**.

- Tap the round button while it speaks to cut it short; tap it at other times to pause or go on listening.
- To end it, say "Goodbye" (or "Bye", "That's all", "Stop listening", "End hands-free", "Exit"), or tap the cross at the top right.

### What you can say

- **Start a session**: "Start a session to plan my weekend in Crete". It starts as the start page would: with the program, model, effort, permissions, agent and project you picked there last, in a new task folder (or in the folder you last picked there). From then on it follows that session.
- **Tell a session something**: "Tell it to use metric units". The words go to the session it follows, as your message.
- **Ask how things are**: "How are my sessions doing?". It says what is working, what needs you and what it asks, and what finished lately.
- **Hear the result**: "Read me the answer". It says the latest reply of the session it follows (or, when it follows none, of the busiest or latest session). A long reply comes as its gist, in three to five sentences; when the app is shown in another language than English, every reply comes as its gist in that language.
- **Answer an approval**: "Approve" or "Deny", when the session it follows (or, when it follows none, any session) waits for a plain yes or no. A question, a plan or a form has to be answered on the screen, and it tells you so.
- **Stop the work**: "Stop" stops what the session it follows is doing (it doesn't end hands-free mode).
- **Switch**: name another session ("Let's talk about the Crete trip") and it follows that one.
- Ask about the app, or anything else: it answers briefly, or asks you back when it isn't sure.

### What it tells you by itself

- When the session it follows finishes: "… is done. Say “read it” to hear the answer."
- When any session needs you: "… needs you: …", then "Say approve or deny" for a plain yes or no, or "Answer it on the screen". It then follows that session, so "Approve" answers it.
- When any session stops with an error: "… stopped with an error."

It stops listening to say these, then listens again. Sessions on your other machines aren't announced.

### Good to know

- The helper model understands what you say ([Settings → Agents → Models → Helper model](/settings?s=models&find=Helper%20model)). If it can't be reached, plain words still work: "status", "approve" or "yes", "deny" or "no", "stop", "read", "start …"; anything else goes to the session it follows, or starts a new session when it follows none.
- It answers in the language the app is shown in (Settings → General → Language), and listens in the language you speak (Settings → Voice), else the app's language.
- It speaks with the voice and speed from [Read aloud](/guide/documents-voice#read-aloud).
- It needs a browser that can read aloud, and a way to listen: the browser's own speech recognition (Chrome, Edge, Safari), or speech recognition on the server. The headphones show only where it can work.
  - With the server, each thing you say ends after a second and a half of quiet (half a minute at most), and it listens again after 15 seconds of silence.
- If the microphone isn't allowed or there is none, it says so once and pauses: allow it in the browser, then tap to listen.

## Ask an agent

- "How do I fit a whole PDF page on screen?"
- "Fill in the form ~/Downloads/visa-application.pdf with my details from my profile, and ask me for the rest."
- "Write today's date and my name on the lines of ~/Documents/permission-slip.pdf, and tick Yes."
- "Take pages 3 to 5 out of ~/Documents/contract.pdf into a file of their own."
- "Review the code at `src/app.ts:42` and tell me what it does."
- "Set up word suggestions now, before I type, and tell me when they are ready."
- "Make word suggestions show only the ones you are surer of, and not the next word."
- "Stop word suggestions from learning from agents' replies, and make it learn only when I ask."
- "Pause the learning of word suggestions, and resume it tonight." / "Stop the learning that is running."
- "Is word suggestions' learning using the graphics card? If not, why?" / "Make word suggestions learn on the processor only."
- "Is the language model running for word suggestions? If not, why?"
- "Turn word suggestions off in this browser only."
- "How many keystrokes have word suggestions saved me?" / "How many typos did I put right with Tab?"
- "Stop marking typos, but keep the grey words." / "Don't suggest words inside a text."
- "Turn on Fix whole sentences in word suggestions." / "Can whole sentences be fixed on this computer? If not, why?"
- "Forget the words I told you to keep as typed."
- "Have word suggestions fitted how sure they must be to my writing yet?"
- "Turn on speech recognition on this computer, with the Small model."
- "Use my speech server at http://192.168.1.20:8000/v1 for dictation, with the model whisper-large-v3."
- "Which whisper models are on this computer, and how much space do they take? Remove the ones not in use."
- "Does dictation run on my GPU? If it doesn't, why not?"
- "Which image models do agents use now for most pictures and for simple ones, and about what does one image cost with each?"
- "Switch the image model for most pictures to the cheapest one that can edit pictures."
- "Use Recraft V4.1 Flash for simple pictures."
- "Set up the picture tools on this computer."
- "Do the picture tools run on the graphics card here? If one runs on the CPU, why?"
- "Make a flat icon of a bicycle in #0f766e and #f59e0b, as a drawing that stays sharp."
- "Plot ~/data/sales.csv as monthly bars, 2025 against 2026, and label the spring jump."
- "Find three free photos of Lisbon's trams for my travel slides, with their credits."
- "Take the background out of ~/Pictures/mug.jpg."
- "Erase the man on the left from beach.jpg; if it looks smudged, have an image model do it."
- "Crop ~/Pictures/team.jpg to 16:9, make it a little brighter and blur the faces in the background."
- "Trim demo.mp4 to the part from 0:12 to 0:40, put 'Our new app' over its start, and make a GIF of it too."
- "Take the ums and the long pauses out of interview.m4a, reduce its background hiss and make it as loud as a podcast."
- "Stop agents from making images."
- "Which video models make sound, and what does a second cost with each?"
- "Make agents use Kling for videos."
- "Stop agents from making videos."
- "Which music model do agents use, and what does a song cost?"
- "Use ElevenLabs v3 for voice-overs, with the voice George."
- "Stop agents from making audio."
